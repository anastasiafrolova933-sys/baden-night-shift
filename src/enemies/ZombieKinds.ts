// Три типа зомби (с 06.12.2026): «в халате» — обычный, «пловец с кругом» — быстрый и хлипкий,
// «после парной» — медленный, крепкий, бьёт больнее, от тела идёт пар.
//
// Одежда — своя геометрия поверх общей модели. Строится один раз по силуэту модели в позе
// привязки: сечения по высоте → выпуклая оболочка (ткань не проваливается в изгибы) →
// по высоте ткань натянута между выпуклостями и пояском, с бёдер падает вниз. Веса скелета
// переносятся с ближайших вершин кожи и одежды модели (полотенце — как шорты), подол
// халата — между тазом и бёдрами (сторона — по x), шапки и круг — жёстко на кости. Отдельный меш на том же скелете, что и тело: скелет
// обновляется раз за кадр, добавка — один вызов отрисовки.
// Внешность — обобщённые «гости терм», никого конкретного не изображают.
import * as THREE from 'three';
import type { CharacterAsset } from '../core/ModelLoader';

export type ZombieKind = 'robe' | 'swimmer' | 'steamed';

export interface KindSpec {
  /** Подпись (отладка). */
  label: string;
  speedMul: number;
  hpMul: number;
  dmgMul: number;
  /** Комплекция: разброс масштаба [от, до]. */
  scale: [number, number];
  /** Высота голоса — множитель частот стона. */
  pitch: number;
  /** Пар от тела 0…1 (разогрет после парной). */
  steam: number;
  /**
   * Скорость по пояс в воде, доля сухопутной (с 07.12.2026; мельче — замедление меньше).
   * Пловца держит круг — он бредёт почти как по суше: бассейн от него не укрытие.
   */
  waterMul: number;
}

export const KINDS: Record<ZombieKind, KindSpec> = {
  robe: { label: 'в халате', speedMul: 1, hpMul: 1, dmgMul: 1, scale: [0.95, 1.15], pitch: 1, steam: 0, waterMul: 0.55 },
  swimmer: { label: 'пловец с кругом', speedMul: 1.3, hpMul: 0.7, dmgMul: 0.85, scale: [0.9, 1.05], pitch: 1.16, steam: 0, waterMul: 0.8 },
  steamed: { label: 'после парной', speedMul: 0.72, hpMul: 1.7, dmgMul: 1.35, scale: [1.08, 1.28], pitch: 0.8, steam: 0.3, waterMul: 0.55 },
};

/** Состав волны: в первой — халаты и немного пловцов, «после парной» — со второй, доля растёт. */
export function pickKind(wave: number): ZombieKind {
  const steamed = wave < 2 ? 0 : Math.min(0.3, 0.1 + 0.05 * (wave - 2));
  const swimmer = Math.min(0.35, 0.25 + 0.03 * Math.max(0, wave - 1));
  const r = Math.random();
  return r < steamed ? 'steamed' : r < steamed + swimmer ? 'swimmer' : 'robe';
}

// ── цвета ────────────────────────────────────────────────────────────────────────────────

/** Халаты: белый, голубой, бежевый, шалфей, пыльная роза (оттенок — цвет материала). */
const ROBE_TINTS = [0xeeeae2, 0xc9d6ea, 0xdccdb4, 0xa9c2b0, 0xe6c8cf];
/** Пловцы: круг, шапочка, купальник (оттенок одежды модели). */
const SWIM = [
  { ring: 0xff6b9d, cap: 0xf2f2f2, suit: 0x3f6fd6 },
  { ring: 0xffa02e, cap: 0x2f6fd0, suit: 0x2f9e8f },
  { ring: 0x37c2a0, cap: 0xd84a5a, suit: 0xc8485a },
];
/** Полотенца «после парной»: полоски у края. */
const TOWEL_STRIPES = [0x3e6fb8, 0xb8433e];
const FELT = 0xd9c49e;
const FELT_BRIM = 0xcdb68b;
const FELT_BAND = 0x9e3a2c;

// ── исходные данные модели ───────────────────────────────────────────────────────────────

const TAU = Math.PI * 2;
/** Углов в профиле сечения. */
const SP = 48;
/** Ячейка сетки поиска ближайших вершин кожи (единицы модели). */
const CELL = 5;
const NEED = ['Hips', 'Spine', 'Spine1', 'Spine2', 'Neck', 'Head', 'LeftArm', 'LeftForeArm', 'LeftHand',
  'RightArm', 'RightForeArm', 'RightHand', 'LeftUpLeg', 'RightUpLeg', 'LeftLeg'];

const _v = new THREE.Vector3();
const _n = new THREE.Vector3();
const _m = new THREE.Matrix4();
const _c = new THREE.Color();
const _acc = new Float32Array(512);

/** 4 индекса костей + 4 веса. */
type W8 = number[];

interface Src {
  body: THREE.SkinnedMesh;
  bones: Map<string, { i: number; p: THREE.Vector3 }>;
  /** Единиц модели в метре (рост модели в игре до разброса комплекции — 1,62 м). */
  perM: number;
  /** Все вершины всех мешей в позе привязки, по возрастанию y. */
  X: Float32Array;
  Y: Float32Array;
  Z: Float32Array;
  /** Кожа и одежда модели: позиции, индексы (в скелете тела) и веса костей — откуда переносятся веса. */
  KP: Float32Array;
  KI: Uint16Array;
  KW: Float32Array;
  grid: Map<number, number[]>;
}

const smooth01 = (e0: number, e1: number, x: number): number => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};
const cellKey = (ix: number, iy: number, iz: number): number => ((ix + 400) * 800 + (iy + 400)) * 800 + (iz + 400);

function collect(asset: CharacterAsset): Src | null {
  const meshes: THREE.SkinnedMesh[] = [];
  asset.scene.traverse((o) => {
    if ((o as THREE.SkinnedMesh).isSkinnedMesh) meshes.push(o as THREE.SkinnedMesh);
  });
  if (!meshes.length) return null;
  const body = meshes.reduce((a, b) =>
    b.geometry.attributes.position.count > a.geometry.attributes.position.count ? b : a);
  const sk = body.skeleton;
  const bones = new Map<string, { i: number; p: THREE.Vector3 }>();
  sk.bones.forEach((b, i) => {
    _m.copy(sk.boneInverses[i]).invert();
    bones.set(b.name.replace(/^mixamorig:?/, ''), { i, p: new THREE.Vector3().setFromMatrixPosition(_m) });
  });
  for (const n of NEED) {
    if (!bones.has(n)) {
      console.warn(`[zombie] одежда: в скелете нет кости ${n}`);
      return null;
    }
  }

  let total = 0;
  for (const m of meshes) total += m.geometry.attributes.position.count;
  const xs = new Float32Array(total);
  const ys = new Float32Array(total);
  const zs = new Float32Array(total);
  let k = 0;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const m of meshes) {
    const pa = m.geometry.attributes.position;
    for (let i = 0; i < pa.count; i++, k++) {
      _v.fromBufferAttribute(pa, i).applyMatrix4(m.bindMatrix);
      xs[k] = _v.x;
      ys[k] = _v.y;
      zs[k] = _v.z;
      if (_v.y < minY) minY = _v.y;
      if (_v.y > maxY) maxY = _v.y;
    }
  }
  const order = new Uint32Array(total).map((_, i) => i).sort((a, b) => ys[a] - ys[b]);
  const X = new Float32Array(total);
  const Y = new Float32Array(total);
  const Z = new Float32Array(total);
  order.forEach((o, i) => {
    X[i] = xs[o];
    Y[i] = ys[o];
    Z[i] = zs[o];
  });

  // откуда переносить веса: кожа и одежда модели (верхний слой — штаны, топ: их веса и
  // повторяем, иначе в приседе они проступают сквозь полотенце). Прозрачные группы
  // (волосы, глаза, рваные края) — нет. Кости чужих скелетов — по имени в индексы тела.
  const bodyIdx = new Map<string, number>();
  sk.bones.forEach((b, i) => bodyIdx.set(b.name, i));
  const KPa: number[] = [];
  const KIa: number[] = [];
  const KWa: number[] = [];
  // вершины без индекса повторяются в каждом треугольнике — берём каждую точку один раз
  const seen = new Set<string>();
  for (const m of meshes) {
    const g = m.geometry;
    const pa = g.attributes.position;
    const si = g.attributes.skinIndex;
    const sw = g.attributes.skinWeight;
    if (!si || !sw) continue;
    const remap = m.skeleton.bones.map((b) => bodyIdx.get(b.name) ?? 0);
    const mm = Array.isArray(m.material) ? m.material : [m.material];
    const opaque = g.groups.filter((gr) => !mm[gr.materialIndex ?? 0]?.transparent);
    const take = (i: number): void => {
      _v.fromBufferAttribute(pa, i).applyMatrix4(m.bindMatrix);
      const k = `${Math.round(_v.x * 10)},${Math.round(_v.y * 10)},${Math.round(_v.z * 10)}`;
      if (seen.has(k)) return;
      seen.add(k);
      KPa.push(_v.x, _v.y, _v.z);
      for (let q = 0; q < 4; q++) {
        KIa.push(remap[si.getComponent(i, q)] ?? 0);
        KWa.push(sw.getComponent(i, q));
      }
    };
    if (!g.index && opaque.length) {
      for (const gr of opaque) for (let i = gr.start; i < gr.start + gr.count && i < pa.count; i++) take(i);
    } else {
      for (let i = 0; i < pa.count; i++) take(i);
    }
  }
  const KP = new Float32Array(KPa);
  const KI = new Uint16Array(KIa);
  const KW = new Float32Array(KWa);
  const grid = new Map<number, number[]>();
  for (let j = 0; j < KP.length / 3; j++) {
    const key = cellKey(Math.floor(KP[j * 3] / CELL), Math.floor(KP[j * 3 + 1] / CELL), Math.floor(KP[j * 3 + 2] / CELL));
    let l = grid.get(key);
    if (!l) grid.set(key, (l = []));
    l.push(j);
  }

  return { body, bones, perM: (maxY - minY) / 1.62, X, Y, Z, KP, KI, KW, grid };
}

const bone = (s: Src, n: string): THREE.Vector3 => s.bones.get(n)!.p;

// ── веса ─────────────────────────────────────────────────────────────────────────────────

/** Выбрать 4 самые весомые кости из накопителя _acc (touched — какие трогали), нормировать. */
function top4(touched: number[], out: W8): void {
  touched.sort((a, b) => _acc[b] - _acc[a]);
  let sum = 0;
  for (let q = 0; q < 4; q++) sum += q < touched.length ? _acc[touched[q]] : 0;
  for (let q = 0; q < 4; q++) {
    const has = q < touched.length && sum > 0;
    out[q] = has ? touched[q] : 0;
    out[q + 4] = has ? _acc[touched[q]] / sum : 0;
  }
  if (sum <= 0) out[4] = 1;
  for (const b of touched) _acc[b] = 0;
}

/** Веса 4 ближайших вершин кожи (обратно квадрату расстояния) — в накопитель с множителем k. */
function addTransfer(s: Src, x: number, y: number, z: number, k: number, touched: number[]): void {
  const cx = Math.floor(x / CELL);
  const cy = Math.floor(y / CELL);
  const cz = Math.floor(z / CELL);
  const bi = [-1, -1, -1, -1];
  const bd = [Infinity, Infinity, Infinity, Infinity];
  for (let r = 1; r <= 12; r++) {
    for (let ix = cx - r; ix <= cx + r; ix++) {
      for (let iy = cy - r; iy <= cy + r; iy++) {
        for (let iz = cz - r; iz <= cz + r; iz++) {
          if (r > 1 && Math.max(Math.abs(ix - cx), Math.abs(iy - cy), Math.abs(iz - cz)) < r) continue;
          const list = s.grid.get(cellKey(ix, iy, iz));
          if (!list) continue;
          for (const v of list) {
            const dx = s.KP[v * 3] - x;
            const dy = s.KP[v * 3 + 1] - y;
            const dz = s.KP[v * 3 + 2] - z;
            const d2 = dx * dx + dy * dy + dz * dz;
            if (d2 >= bd[3]) continue;
            let q = 3;
            while (q > 0 && bd[q - 1] > d2) {
              bd[q] = bd[q - 1];
              bi[q] = bi[q - 1];
              q--;
            }
            bd[q] = d2;
            bi[q] = v;
          }
        }
      }
    }
    // всё, что дальше просмотренного куба, — не ближе r ячеек
    if (bi[3] >= 0 && bd[3] <= (r * CELL) ** 2) break;
  }
  let wsum = 0;
  for (let q = 0; q < 4; q++) if (bi[q] >= 0) wsum += 1 / (bd[q] + 1);
  if (wsum <= 0) return;
  for (let q = 0; q < 4; q++) {
    const v = bi[q];
    if (v < 0) continue;
    const w = (k / (bd[q] + 1)) / wsum;
    for (let j = 0; j < 4; j++) {
      const b = s.KI[v * 4 + j];
      const ww = s.KW[v * 4 + j] * w;
      if (ww <= 0) continue;
      if (_acc[b] === 0) touched.push(b);
      _acc[b] += ww;
    }
  }
}

function addBone(s: Src, name: string, w: number, touched: number[]): void {
  const b = s.bones.get(name)!.i;
  if (w <= 0) return;
  if (_acc[b] === 0) touched.push(b);
  _acc[b] += w;
}

/** Жёстко на костях: [[имя, вес], …]. */
function rigid(s: Src, list: [string, number][]): W8 {
  const touched: number[] = [];
  for (const [n, w] of list) addBone(s, n, w, touched);
  const out: W8 = new Array(8).fill(0);
  top4(touched, out);
  return out;
}

/** Веса по ближайшей коже. */
function transfer(s: Src, x: number, y: number, z: number, out: W8): void {
  const touched: number[] = [];
  addTransfer(s, x, y, z, 1, touched);
  top4(touched, out);
}

/**
 * Одежда ниже пояса: выше таза — веса кожи, ниже — подол между тазом и бёдрами (к краю
 * до 80 % — бедро своей стороны, середина — пополам), переход плавный.
 * front (0…1) — насколько точка на передней поле: такая пола идёт за бедром СВОЕЙ полы
 * (panel: 1 — полы со стороны левого бедра, 0 — правого) почти целиком. Тогда на шаге и в
 * присяде халат распахивается спереди, а колено не протыкает полу.
 */
function clothWeights(
  s: Src, x: number, y: number, z: number, yHem: number, out: W8, front = 0, panel = 0.5,
): void {
  const H = bone(s, 'Hips');
  const L = bone(s, 'LeftUpLeg');
  const t = smooth01(H.y - 10, H.y + 4, y); // 1 — веса кожи, 0 — подол
  const touched: number[] = [];
  if (t > 0) addTransfer(s, x, y, z, t, touched);
  if (t < 1) {
    // сзади доля бедра растёт до подола, спереди — уже к трети бедра (иначе согнутое бедро
    // уходит вперёд быстрее полы и протыкает её)
    const yA = H.y - 2 - (H.y - 2 - yHem) * (1 - 0.65 * front);
    const a = (0.8 + 0.15 * front) * smooth01(H.y - 2, yA, y);
    const side = Math.abs(L.x) * 0.45;
    const byX = smooth01(-side, side, L.x >= 0 ? x : -x); // левое бедро — со стороны L.x
    const sl = byX * (1 - front) + panel * front;
    // у колена передняя пола отчасти идёт за голенью — ложится на согнутое колено
    const kn = 0.35 * front * smooth01(bone(s, 'LeftLeg').y + 0.08 * s.perM, yHem, y);
    addBone(s, 'Hips', (1 - t) * (1 - a), touched);
    addBone(s, 'LeftUpLeg', (1 - t) * a * sl * (1 - kn), touched);
    addBone(s, 'RightUpLeg', (1 - t) * a * (1 - sl) * (1 - kn), touched);
    if (kn > 0 && s.bones.has('RightLeg')) {
      addBone(s, 'LeftLeg', (1 - t) * a * sl * kn, touched);
      addBone(s, 'RightLeg', (1 - t) * a * (1 - sl) * kn, touched);
    }
  }
  top4(touched, out);
}

// ── сечения ──────────────────────────────────────────────────────────────────────────────

/** Выпуклая оболочка (монотонная цепь) плоских точек [x0,z0, x1,z1, …]. */
function hull2(p: number[]): number[] {
  const n = p.length / 2;
  if (n < 3) return p.slice();
  const idx = Array.from({ length: n }, (_, i) => i)
    .sort((a, b) => p[2 * a] - p[2 * b] || p[2 * a + 1] - p[2 * b + 1]);
  const cross = (o: number, a: number, b: number): number =>
    (p[2 * a] - p[2 * o]) * (p[2 * b + 1] - p[2 * o + 1]) - (p[2 * a + 1] - p[2 * o + 1]) * (p[2 * b] - p[2 * o]);
  const lower: number[] = [];
  for (const i of idx) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], i) <= 0) lower.pop();
    lower.push(i);
  }
  const upper: number[] = [];
  for (let k = idx.length - 1; k >= 0; k--) {
    const i = idx[k];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], i) <= 0) upper.pop();
    upper.push(i);
  }
  upper.pop();
  lower.pop();
  const out: number[] = [];
  for (const i of lower.concat(upper)) out.push(p[2 * i], p[2 * i + 1]);
  return out;
}

/** Расстояние от (cx, cz) по лучу (dx, dz) до границы выпуклой оболочки; мимо — опорная функция. */
function rayHull(h: number[], cx: number, cz: number, dx: number, dz: number): number {
  const n = h.length / 2;
  let best = 0;
  let sup = 0;
  for (let i = 0; i < n; i++) {
    const ax = h[2 * i] - cx;
    const az = h[2 * i + 1] - cz;
    sup = Math.max(sup, ax * dx + az * dz);
    const j = (i + 1) % n;
    const ex = h[2 * j] - cx - ax;
    const ez = h[2 * j + 1] - cz - az;
    const den = dx * ez - dz * ex;
    if (Math.abs(den) < 1e-9) continue;
    const t = (ax * ez - az * ex) / den;
    const u = (ax * dz - az * dx) / den;
    if (t > best && u >= -1e-6 && u <= 1 + 1e-6) best = t;
  }
  return best > 0 ? best : sup;
}

type Keep = (x: number, y: number, z: number) => boolean;

/** Точки (x, z) вершин слоя [y−h, y+h]. */
function slab(s: Src, y: number, h: number, keep?: Keep): number[] {
  let lo = 0;
  let hi = s.Y.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (s.Y[mid] < y - h) lo = mid + 1;
    else hi = mid;
  }
  const pts: number[] = [];
  for (let i = lo; i < s.Y.length && s.Y[i] <= y + h; i++) {
    if (keep && !keep(s.X[i], s.Y[i], s.Z[i])) continue;
    pts.push(s.X[i], s.Z[i]);
  }
  return pts;
}

/** Середина по z (перед-зад) слоёв на высотах ys. */
function centerZ(s: Src, ys: number[], keep?: Keep): number {
  let sum = 0;
  let n = 0;
  for (const y of ys) {
    const p = slab(s, y, 2, keep);
    let lo = Infinity;
    let hi = -Infinity;
    for (let i = 1; i < p.length; i += 2) {
      lo = Math.min(lo, p[i]);
      hi = Math.max(hi, p[i]);
    }
    if (lo <= hi) {
      sum += (lo + hi) / 2;
      n++;
    }
  }
  return n ? sum / n : 0;
}

/** Профиль: для каждой высоты — радиусы оболочки сечения по SP углам от оси (0, cz). */
function profile(s: Src, ys: number[], h: number, cz: number, keep?: Keep): Float32Array[] {
  const R = ys.map((y) => {
    const hull = hull2(slab(s, y, h, keep));
    const r = new Float32Array(SP);
    if (hull.length >= 6) {
      for (let j = 0; j < SP; j++) {
        const a = (j / SP) * TAU;
        r[j] = rayHull(hull, 0, cz, Math.sin(a), Math.cos(a));
      }
    }
    return r;
  });
  // пустые сечения — как соседние
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 0; i < R.length; i++) {
      if (R[i].some((v) => v > 0)) continue;
      const src = R[i - 1]?.some((v) => v > 0) ? R[i - 1] : R[i + 1]?.some((v) => v > 0) ? R[i + 1] : null;
      if (src) R[i].set(src);
    }
  }
  // сглаживание по кругу без «вдавливания»
  for (const r of R) {
    const t = Float32Array.from(r);
    for (let j = 0; j < SP; j++) r[j] = Math.max(t[j], (t[(j + SP - 1) % SP] + 2 * t[j] + t[(j + 1) % SP]) / 4);
  }
  return R;
}

/** Радиус профиля под углом a (линейно между отсчётами). */
function rAt(r: Float32Array, a: number): number {
  let f = (a / TAU) * SP;
  f = ((f % SP) + SP) % SP;
  const i = Math.floor(f);
  const t = f - i;
  return r[i] * (1 - t) + r[(i + 1) % SP] * t;
}

/**
 * Ткань натянута по высоте: верхняя выпуклая огибающая точек (y, r) на отрезке строк
 * [i0, i1] (ys убывают с ростом i) — под грудью и в пояснице ткань не проваливается.
 */
function envelope(ys: number[], r: number[], i0: number, i1: number): void {
  const h: number[] = [];
  for (let i = i1; i >= i0; i--) {
    while (h.length >= 2) {
      const a = h[h.length - 2];
      const b = h[h.length - 1];
      const cr = (ys[b] - ys[a]) * (r[i] - r[a]) - (r[b] - r[a]) * (ys[i] - ys[a]);
      if (cr >= 0) h.pop();
      else break;
    }
    h.push(i);
  }
  for (let k = 0; k < h.length - 1; k++) {
    const a = h[k];
    const b = h[k + 1];
    for (let i = a; i >= b; i--) {
      const t = (ys[i] - ys[a]) / (ys[b] - ys[a] || 1);
      r[i] = Math.max(r[i], r[a] + (r[b] - r[a]) * t);
    }
  }
}

/**
 * Ткань по столбцам профиля: от верха до пояска и от пояска до бёдер — натянута,
 * ниже yFall — падает вниз (радиус не уменьшается).
 */
function drape(R: Float32Array[], ys: number[], cuts: number[], iFall: number): void {
  const col = new Array<number>(ys.length);
  for (let j = 0; j < SP; j++) {
    for (let i = 0; i < ys.length; i++) col[i] = R[i][j];
    for (let k = 0; k < cuts.length - 1; k++) envelope(ys, col, cuts[k], cuts[k + 1]);
    for (let i = iFall + 1; i < ys.length; i++) col[i] = Math.max(col[i], col[i - 1]);
    for (let i = 0; i < ys.length; i++) R[i][j] = col[i];
  }
}

// ── сборщик геометрии ────────────────────────────────────────────────────────────────────

class Builder {
  readonly P: number[] = [];
  readonly C: number[] = [];
  readonly SI: number[] = [];
  readonly SW: number[] = [];
  readonly I: number[] = [];

  get count(): number {
    return this.P.length / 3;
  }

  add(x: number, y: number, z: number, col: THREE.Color, w: W8): number {
    this.P.push(x, y, z);
    this.C.push(col.r, col.g, col.b);
    this.SI.push(w[0], w[1], w[2], w[3]);
    this.SW.push(w[4], w[5], w[6], w[7]);
    return this.count - 1;
  }

  /** Сетка rows × cols (вершины по строкам с base); wrapC/wrapR — замкнуть по столбцам/строкам. */
  grid(base: number, rows: number, cols: number, wrapC: boolean, wrapR = false): void {
    const rs = wrapR ? rows : rows - 1;
    const cs = wrapC ? cols : cols - 1;
    for (let i = 0; i < rs; i++) {
      const i2 = (i + 1) % rows;
      for (let j = 0; j < cs; j++) {
        const j2 = (j + 1) % cols;
        const a = base + i * cols + j;
        const b = base + i * cols + j2;
        const c = base + i2 * cols + j;
        const d = base + i2 * cols + j2;
        this.I.push(a, c, b, b, c, d);
      }
    }
  }

  /** Веер от вершины center к кольцу ring (cols вершин, замкнуто) — согласован с grid. */
  fan(center: number, ring: number, cols: number): void {
    for (let j = 0; j < cols; j++) this.I.push(center, ring + j, ring + ((j + 1) % cols));
  }

  /** Эллипсоид: центр c, полуоси по осям t/u/n (единичные), радиусы rt/ru/rn. */
  blob(c: THREE.Vector3, t: THREE.Vector3, u: THREE.Vector3, n: THREE.Vector3,
    rt: number, ru: number, rn: number, col: THREE.Color, w: W8): void {
    const rows = 6;
    const cols = 10;
    const top = this.add(c.x + u.x * ru, c.y + u.y * ru, c.z + u.z * ru, col, w);
    const base = this.count;
    for (let i = 1; i < rows; i++) {
      const b = (i / rows) * Math.PI;
      const sb = Math.sin(b);
      const cb = Math.cos(b);
      for (let j = 0; j < cols; j++) {
        const a = (j / cols) * TAU;
        const kt = Math.cos(a) * sb * rt;
        const kn = Math.sin(a) * sb * rn;
        const ku = cb * ru;
        this.add(c.x + t.x * kt + u.x * ku + n.x * kn, c.y + t.y * kt + u.y * ku + n.y * kn,
          c.z + t.z * kt + u.z * ku + n.z * kn, col, w);
      }
    }
    const bottom = this.add(c.x - u.x * ru, c.y - u.y * ru, c.z - u.z * ru, col, w);
    this.fan(top, base, cols);
    this.grid(base, rows - 1, cols, true);
    const last = base + (rows - 2) * cols;
    for (let j = 0; j < cols; j++) this.I.push(bottom, last + ((j + 1) % cols), last + j);
  }

  build(body: THREE.SkinnedMesh): THREE.BufferGeometry {
    const n = this.count;
    const pos = new Float32Array(this.P);
    // в пространство привязки тела (у этой модели — единичное)
    _m.copy(body.bindMatrix).invert();
    for (let i = 0; i < n; i++) _v.fromArray(pos, i * 3).applyMatrix4(_m).toArray(pos, i * 3);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.C, 3));
    g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(this.SI, 4));
    g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(this.SW, 4));
    g.setIndex(this.I);
    g.computeVertexNormals();
    weldNormals(g);
    g.computeBoundingSphere();
    return g;
  }
}

/** Совпадающие вершины (шов, края полосок) — общая нормаль, без светлой линии на стыке. */
function weldNormals(g: THREE.BufferGeometry): void {
  const p = g.attributes.position;
  const nr = g.attributes.normal;
  const map = new Map<string, number[]>();
  for (let i = 0; i < p.count; i++) {
    const k = `${Math.round(p.getX(i) * 20)},${Math.round(p.getY(i) * 20)},${Math.round(p.getZ(i) * 20)}`;
    let l = map.get(k);
    if (!l) map.set(k, (l = []));
    l.push(i);
  }
  for (const l of map.values()) {
    if (l.length < 2) continue;
    _v.set(0, 0, 0);
    for (const i of l) _v.add(_n.fromBufferAttribute(nr, i));
    if (_v.lengthSq() < 1e-10) continue;
    _v.normalize();
    for (const i of l) nr.setXYZ(i, _v.x, _v.y, _v.z);
  }
}

/** Строки по высоте от yTop до yHem с шагом ≤ step; полоски — двойные строки на краях (чёткий цвет). */
function rows(yTop: number, yHem: number, step: number, stripes: [number, number][] = []): { y: number; s: number }[] {
  const inStripe = (y: number): number => (stripes.some(([a, b]) => y >= Math.min(a, b) && y <= Math.max(a, b)) ? 1 : 0);
  const edges = stripes.flat();
  const n = Math.max(1, Math.ceil((yTop - yHem) / step));
  const ys: number[] = [];
  for (let i = 0; i <= n; i++) {
    const y = yTop - ((yTop - yHem) * i) / n;
    if (i > 0 && i < n && edges.some((e) => Math.abs(e - y) < 0.8)) continue;
    ys.push(y);
  }
  ys.push(...edges);
  ys.sort((a, b) => b - a);
  const out: { y: number; s: number }[] = [];
  for (const y of ys) {
    if (edges.includes(y)) {
      out.push({ y, s: inStripe(y + 0.01) }, { y, s: inStripe(y - 0.01) });
    } else {
      out.push({ y, s: inStripe(y) });
    }
  }
  return out;
}

// ── халат ────────────────────────────────────────────────────────────────────────────────

/**
 * Махровый халат до колена: V-вырез с отворотом, пояс с узлом и хвостами, рукава ¾ с
 * широкой манжетой, складки и расширение книзу. Цвет — у материала (вершины — светотень).
 */
function buildRobe(s: Src): THREE.BufferGeometry {
  const b = new Builder();
  const M = s.perM;
  const H = bone(s, 'Hips');
  const N = bone(s, 'Neck');
  const A = bone(s, 'LeftArm');
  const S0 = bone(s, 'Spine');
  const S1 = bone(s, 'Spine1');
  const S2 = bone(s, 'Spine2');
  const K = bone(s, 'LeftLeg');
  // руки в T-позе: выше подмышки и дальше плеча — это рука, не туловище
  const armY = A.y - 0.07 * M;
  const armX = 0.95 * Math.abs(A.x);
  const keep: Keep = (x, y) => !(y > armY && Math.abs(x) > armX);
  const yTop = N.y + 0.008 * M;
  const yHem = K.y - 0.04 * M;
  const cz = centerZ(s, [S0.y, S1.y, H.y], keep);
  const rs = rows(yTop, yHem, 3);
  const ys = rs.map((r) => r.y);
  const R = profile(s, ys, 1.6, cz, keep);
  // пояс — самое узкое место талии
  let iBelt = 0;
  let best = Infinity;
  ys.forEach((y, i) => {
    if (y < S0.y || y > S1.y + 4) return;
    let m = 0;
    for (const v of R[i]) m += v;
    if (m < best) {
      best = m;
      iBelt = i;
    }
  });
  const yBelt = ys[iBelt];
  const yFall = H.y - 0.1 * M;
  let iFall = ys.findIndex((y) => y < yFall);
  if (iFall < 0) iFall = ys.length - 1;
  drape(R, ys, [0, iBelt, iFall], iFall);

  const S = 32;
  const yV = S2.y + 0.015 * M;
  const V = (y: number): number => (y > yV ? 0.9 * Math.pow((y - yV) / (yTop - yV), 0.85) : 0);
  const marg = 0.018 * M;
  const lap = 0.012 * M;
  const flare = 0.05 * M;
  const fold = 0.01 * M;
  const below = (y: number): number => (y < yFall ? (yFall - y) / (yFall - yHem) : 0);
  /** Радиус халата (без отворотов) под углом a на высоте y. */
  const robeR = (a: number, y: number): number => {
    let i = 0;
    while (i < ys.length - 2 && ys[i + 1] > y) i++;
    const t = THREE.MathUtils.clamp((ys[i] - y) / (ys[i] - ys[i + 1] || 1), 0, 1);
    const bl = below(y);
    return rAt(R[i], a) * (1 - t) + rAt(R[i + 1], a) * t + marg + flare * Math.pow(bl, 1.5)
      + fold * bl * Math.sin(a * 6 + 0.7);
  };
  const w = new Array(8).fill(0);
  const base = b.count;
  for (let i = 0; i < ys.length; i++) {
    const y0 = ys[i];
    const th0 = V(y0);
    for (let j = 0; j <= S; j++) {
      const a = th0 + ((TAU - 2 * th0) * j) / S;
      let r = robeR(a, y0);
      let y = y0;
      const edge = j === 0 || j === S ? 1 : j === 1 || j === S - 1 ? 0.45 : 0;
      const open = th0 > 0.02;
      // отворот по краю выреза; ниже — рубчик запаха спереди
      r += open ? lap * edge : edge === 1 ? lap * 0.4 : 0;
      if (i === 0) {
        r += lap * 0.6;
        y += 0.008 * M;
      }
      if (i === ys.length - 1) y += 0.6 * Math.sin(a * 5 + 1.3);
      const x = r * Math.sin(a);
      const z = cz + r * Math.cos(a);
      // полы: j ≤ S/2 — сторона +x; спереди каждая пола идёт за своим бедром
      const front = smooth01(-0.2, 0.6, Math.cos(a));
      const panel = (j <= S / 2) === (bone(s, 'LeftUpLeg').x >= 0) ? 1 : 0;
      clothWeights(s, x, y, z, yHem, w, front, panel);
      b.add(x, y, z, _c.setScalar((open && edge > 0) || i === 0 ? 1 : 0.9), w);
    }
  }
  b.grid(base, ys.length, S + 1, false);

  // пояс: три строки вокруг талии поверх халата
  const SB = 32;
  const belt = b.count;
  const bh = 0.023 * M;
  // пояс заметно темнее полотна (тот же оттенок); цвет вершин линейный: 0,3 ≈ 58 % яркости на экране
  const shade = 0.3;
  for (const [dy, dr] of [[bh, 0.008], [0, 0.016], [-bh, 0.008]] as const) {
    for (let j = 0; j < SB; j++) {
      const a = (j / SB) * TAU;
      const r = robeR(a, yBelt + dy) + dr * M;
      const x = r * Math.sin(a);
      const z = cz + r * Math.cos(a);
      transfer(s, x, yBelt + dy, z, w);
      b.add(x, yBelt + dy, z, _c.setScalar(shade), w);
    }
  }
  b.grid(belt, 3, SB, true);
  // узел слева спереди и два хвоста по халату
  const ak = 0.42;
  const nk = new THREE.Vector3(Math.sin(ak), 0, Math.cos(ak));
  const tk = new THREE.Vector3(Math.cos(ak), 0, -Math.sin(ak));
  const up = new THREE.Vector3(0, 1, 0);
  const rk = robeR(ak, yBelt) + 0.024 * M;
  const knot = new THREE.Vector3(rk * nk.x, yBelt - 0.5, cz + rk * nk.z);
  const wk = new Array(8).fill(0);
  transfer(s, knot.x, knot.y, knot.z, wk);
  b.blob(knot, tk, up, nk, 0.028 * M, 0.023 * M, 0.017 * M, _c.setScalar(shade), wk);
  for (const [a0, a1, len] of [[-0.05, -0.13, 0.2], [0.05, 0.17, 0.165]] as const) {
    const tail = b.count;
    const steps = 6;
    for (let i = 0; i <= steps; i++) {
      const f = i / steps;
      const y = yBelt - 1 - f * len * M;
      const ac = ak + a0 + (a1 - a0) * f;
      const half = (0.013 * M) / Math.max(1, robeR(ac, y));
      for (const da of [-half, half]) {
        const r = robeR(ac + da, y) + 0.012 * M;
        b.add(r * Math.sin(ac + da), y, cz + r * Math.cos(ac + da), _c.setScalar(shade), wk);
      }
    }
    b.grid(tail, steps + 1, 2, false);
  }

  for (const side of ['Left', 'Right']) sleeve(s, b, side, M);
  return b.build(s.body);
}

/** Рукав ¾ от плеча за локоть: сечения руки + запас, к манжете шире. */
function sleeve(s: Src, b: Builder, side: string, M: number): void {
  const A = bone(s, `${side}Arm`);
  const F = bone(s, `${side}ForeArm`);
  const Hn = bone(s, `${side}Hand`);
  const dirAF = F.clone().sub(A).normalize();
  const root = A.clone().addScaledVector(dirAF, -0.045 * M);
  const cuff = F.clone().lerp(Hn, 0.42);
  const pts = [root, A, F, cuff];
  const seg = [root.distanceTo(A), A.distanceTo(F), F.distanceTo(cuff)];
  const total = seg[0] + seg[1] + seg[2];
  const NR = 9;
  const K = 14;
  const up = new THREE.Vector3(0, 1, 0);
  const rings: { P: THREE.Vector3; N1: THREE.Vector3; N2: THREE.Vector3; r: Float32Array; u: number }[] = [];
  const reach2 = (0.13 * M) ** 2;
  for (let i = 0; i < NR; i++) {
    const u = i / (NR - 1);
    let d = u * total;
    let k = 0;
    while (k < 2 && d > seg[k]) {
      d -= seg[k];
      k++;
    }
    const P = pts[k].clone().lerp(pts[k + 1], Math.min(1, d / (seg[k] || 1)));
    const T = pts[k + 1].clone().sub(pts[k]).normalize();
    const N1 = up.clone().addScaledVector(T, -up.dot(T)).normalize();
    const N2 = new THREE.Vector3().crossVectors(T, N1);
    const pl: number[] = [];
    // корень рукава внутри туловища: сечение берём у плечевого сустава
    const Pq = u * total < seg[0] ? A : P;
    const Tq = u * total < seg[0] ? dirAF : T;
    for (let q = 0; q < s.X.length; q++) {
      const dx = s.X[q] - Pq.x;
      const dy = s.Y[q] - Pq.y;
      const dz = s.Z[q] - Pq.z;
      const along = dx * Tq.x + dy * Tq.y + dz * Tq.z;
      if (Math.abs(along) > 2.4) continue;
      const a = dx * N1.x + dy * N1.y + dz * N1.z;
      const c = dx * N2.x + dy * N2.y + dz * N2.z;
      if (a * a + c * c > reach2) continue;
      pl.push(a, c);
    }
    const h = hull2(pl);
    const r = new Float32Array(K);
    for (let j = 0; j < K; j++) {
      const f = (j / K) * TAU;
      r[j] = h.length >= 6 ? rayHull(h, 0, 0, Math.cos(f), Math.sin(f)) : 0.05 * M;
    }
    rings.push({ P, N1, N2, r, u });
  }
  // сглаживание вдоль рукава без «вдавливания»
  for (let i = 1; i < NR - 1; i++) {
    for (let j = 0; j < K; j++) {
      rings[i].r[j] = Math.max(rings[i].r[j], (rings[i - 1].r[j] + rings[i + 1].r[j]) / 2);
    }
  }
  const marg = 0.015 * M;
  const w = new Array(8).fill(0);
  const base = b.count;
  for (let i = 0; i < NR; i++) {
    const { P, N1, N2, r, u } = rings[i];
    for (let j = 0; j < K; j++) {
      const f = (j / K) * TAU;
      const rr = (r[j] + marg) * (1.08 + 0.42 * u * u);
      const x = P.x + (N1.x * Math.cos(f) + N2.x * Math.sin(f)) * rr;
      const y = P.y + (N1.y * Math.cos(f) + N2.y * Math.sin(f)) * rr;
      const z = P.z + (N1.z * Math.cos(f) + N2.z * Math.sin(f)) * rr;
      transfer(s, x, y, z, w);
      b.add(x, y, z, _c.setScalar(i === NR - 1 ? 1 : 0.9), w);
    }
  }
  b.grid(base, NR, K, true);
}

// ── пловец ───────────────────────────────────────────────────────────────────────────────

/** Надувной круг на талии (полосатый) и силиконовая шапочка с очками на лбу. */
function buildSwimmer(s: Src, v: (typeof SWIM)[number]): THREE.BufferGeometry {
  const b = new Builder();
  const M = s.perM;
  const H = bone(s, 'Hips');
  // круг: эллиптический тор вокруг бёдер чуть выше сустава (руки в анимациях — выше и впереди)
  const rho = 0.075 * M;
  const yR = H.y + 0.02 * M;
  const p = slab(s, yR, rho);
  let xMax = 0;
  let zMin = Infinity;
  let zMax = -Infinity;
  for (let i = 0; i < p.length; i += 2) {
    xMax = Math.max(xMax, Math.abs(p[i]));
    zMin = Math.min(zMin, p[i + 1]);
    zMax = Math.max(zMax, p[i + 1]);
  }
  const gap = 0.01 * M;
  const ax = xMax + rho + gap;
  const bz = (zMax - zMin) / 2 + rho + gap;
  const zc = (zMax + zMin) / 2;
  const tilt = -0.08; // перед чуть ниже
  const wr = rigid(s, [['Hips', 0.75], ['Spine', 0.25]]);
  const STR = 8;
  const PER = 4;
  const VT = 10;
  const ring = new THREE.Color(v.ring);
  const white = new THREE.Color(0xf4f4f4);
  for (let st = 0; st < STR; st++) {
    const base = b.count;
    const col = st % 2 === 0 ? ring : white;
    for (let m = 0; m <= PER; m++) {
      const u = ((st + m / PER) / STR) * TAU;
      const cx = ax * Math.sin(u);
      const czz = bz * Math.cos(u);
      let nx = Math.sin(u) / ax;
      let nz = Math.cos(u) / bz;
      const nl = Math.hypot(nx, nz);
      nx /= nl;
      nz /= nl;
      for (let k = 0; k < VT; k++) {
        const f = (k / VT) * TAU;
        const px = cx + rho * Math.cos(f) * nx;
        const pz = czz + rho * Math.cos(f) * nz;
        const py = rho * Math.sin(f);
        b.add(px, yR + py * Math.cos(tilt) + pz * Math.sin(tilt), zc + pz * Math.cos(tilt) - py * Math.sin(tilt), col, wr);
      }
    }
    b.grid(base, PER + 1, VT, true);
  }
  // клапан сверху сбоку
  const av = 1.1;
  const vp = new THREE.Vector3(ax * Math.sin(av), yR + rho * 0.95, zc + bz * Math.cos(av));
  b.blob(vp, new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1),
    0.009 * M, 0.008 * M, 0.009 * M, white, wr);

  capAndGoggles(s, b, new THREE.Color(v.cap));
  return b.build(s.body);
}

/** Голова: профиль сечений от затылка до макушки (с волосами), ткань по высоте натянута. */
function headProfile(s: Src, yLo: number): { hs: number[]; RH: Float32Array[]; cz: number; yMax: number } {
  const M = s.perM;
  const N = bone(s, 'Neck');
  const keep: Keep = (x, y) => y > N.y + 2 && Math.abs(x) < 0.16 * M;
  const yMax = s.Y[s.Y.length - 1];
  const Hd = bone(s, 'Head');
  const cz = centerZ(s, [Hd.y + 4, Hd.y + 10], keep);
  const hs: number[] = [];
  for (let y = yMax - 0.6; y >= yLo; y -= 1.5) hs.push(y);
  const RH = profile(s, hs, 1.0, cz, keep);
  drape(RH, hs, [0, hs.length - 1], hs.length - 1);
  return { hs, RH, cz, yMax };
}

function headR(hp: { hs: number[]; RH: Float32Array[]; yMax: number }, a: number, y: number): number {
  const { hs, RH, yMax } = hp;
  if (y >= hs[0]) return rAt(RH[0], a) * THREE.MathUtils.clamp((yMax - y) / (yMax - hs[0] || 1), 0, 1);
  let i = 0;
  while (i < hs.length - 2 && hs[i + 1] > y) i++;
  const t = THREE.MathUtils.clamp((hs[i] - y) / (hs[i] - hs[i + 1] || 1), 0, 1);
  return rAt(RH[i], a) * (1 - t) + rAt(RH[i + 1], a) * t;
}

function capAndGoggles(s: Src, b: Builder, capCol: THREE.Color): void {
  const M = s.perM;
  const Hd = bone(s, 'Head');
  const eyeY = s.bones.get('LeftEye')?.p.y ?? Hd.y + 0.055 * M;
  const yFront = eyeY + 0.035 * M;
  const yBack = Hd.y - 0.03 * M;
  const yMid = (yFront + yBack) / 2;
  const amp = (yFront - yBack) / 2;
  const rimY = (a: number): number => yMid + amp * Math.cos(a);
  const hp = headProfile(s, yBack - 0.02 * M);
  const marg = 0.006 * M;
  const wh = rigid(s, [['Head', 1]]);
  const yTop = hp.yMax + marg;
  const RC = 8;
  const KC = 28;
  const pole = b.add(0, yTop, hp.cz, capCol, wh);
  const base = b.count;
  for (let i = 1; i <= RC; i++) {
    const f = i / RC;
    for (let j = 0; j < KC; j++) {
      const a = (j / KC) * TAU;
      const y = yTop - (yTop - rimY(a)) * (1 - Math.cos((f * Math.PI) / 2));
      const r = headR(hp, a, y) + marg * (0.4 + 0.6 * f);
      b.add(r * Math.sin(a), y, hp.cz + r * Math.cos(a), capCol, wh);
    }
  }
  b.fan(pole, base, KC);
  b.grid(base, RC, KC, true);

  // очки на лбу: ремешок по шапочке и два стекла
  const strap = new THREE.Color(0x262626);
  const lens = new THREE.Color(0x1d2b45);
  const lift = 0.03 * M;
  const sb = b.count;
  for (const dy of [0.008 * M, -0.008 * M]) {
    for (let j = 0; j < KC; j++) {
      const a = (j / KC) * TAU;
      const y = rimY(a) + lift + dy;
      const r = headR(hp, a, y) + marg + 0.004 * M;
      b.add(r * Math.sin(a), y, hp.cz + r * Math.cos(a), strap, wh);
    }
  }
  b.grid(sb, 2, KC, true);
  const up = new THREE.Vector3(0, 1, 0);
  for (const a of [0.36, -0.36]) {
    const y = rimY(a) + lift;
    const r = headR(hp, a, y) + marg + 0.012 * M;
    const n = new THREE.Vector3(Math.sin(a), 0, Math.cos(a));
    const t = new THREE.Vector3(Math.cos(a), 0, -Math.sin(a));
    const c = new THREE.Vector3(r * n.x, y, hp.cz + r * n.z);
    b.blob(c, t, up, n, 0.024 * M, 0.018 * M, 0.009 * M, lens, wh);
  }
}

// ── после парной ─────────────────────────────────────────────────────────────────────────

/** Полотенце на бёдрах (полоски у края, заправленный конец) и войлочная банная шапка. */
function buildSteamed(s: Src, stripe: number): THREE.BufferGeometry {
  const b = new Builder();
  const M = s.perM;
  const H = bone(s, 'Hips');
  const K = bone(s, 'LeftLeg');
  const yTop = H.y + 0.065 * M;
  const yHem = K.y + 0.1 * M;
  const cz = centerZ(s, [H.y, H.y - 6]);
  const st: [number, number][] = [
    [yHem + 0.028 * M, yHem + 0.048 * M],
    [yHem + 0.062 * M, yHem + 0.074 * M],
  ];
  const rs = rows(yTop, yHem, 3, st);
  const ys = rs.map((r) => r.y);
  const R = profile(s, ys, 1.6, cz);
  const yFall = H.y - 0.1 * M;
  let iFall = ys.findIndex((y) => y < yFall);
  if (iFall < 0) iFall = ys.length - 1;
  drape(R, ys, [0, iFall], iFall);
  const marg = 0.024 * M; // махровое полотенце толстое — и запас от штанов в приседе
  const flare = 0.02 * M;
  const white = new THREE.Color(0xf1f0ea);
  const stripeCol = new THREE.Color(stripe);
  const edge = new THREE.Color().setScalar(0.86);
  const towelR = (i: number, a: number): number => {
    const bl = ys[i] < yFall ? (yFall - ys[i]) / (yFall - yHem) : 0;
    return rAt(R[i], a) + marg + flare * Math.pow(bl, 1.5) + 0.006 * M * bl * Math.sin(a * 5 + 2.1);
  };
  const w = new Array(8).fill(0);
  const S = 32;
  const put = (i: number, a: number, extra: number): void => {
    let r = towelR(i, a) + extra;
    let y = ys[i];
    if (i === 0) r += 0.007 * M; // подвёрнутый край
    if (i === ys.length - 1) y += 0.5 * Math.sin(a * 4 + 0.4);
    const x = r * Math.sin(a);
    const z = cz + r * Math.cos(a);
    // полотенце обтягивает бёдра: веса кожи (как шорты) — в приседе бёдра его не протыкают
    transfer(s, x, y, z, w);
    b.add(x, y, z, i === 0 ? edge : rs[i].s ? stripeCol : white, w);
  };
  const base = b.count;
  for (let i = 0; i < ys.length; i++) for (let j = 0; j < S; j++) put(i, (j / S) * TAU, 0);
  b.grid(base, ys.length, S, true);
  // конец полотенца, заправленный спереди слева — второй слой поверх
  const FL = 6;
  const flap = b.count;
  for (let i = 0; i < ys.length; i++) {
    for (let j = 0; j < FL; j++) put(i, 0.12 + (0.78 * j) / (FL - 1), 0.008 * M);
  }
  b.grid(flap, ys.length, FL, false);

  feltHat(s, b);
  return b.build(s.body);
}

/** Войлочная банная шапка: колокол с мягкими полями и красной тесьмой, чуть сдвинута назад. */
function feltHat(s: Src, b: Builder): void {
  const M = s.perM;
  const Hd = bone(s, 'Head');
  const eyeY = s.bones.get('LeftEye')?.p.y ?? Hd.y + 0.055 * M;
  const N = bone(s, 'Neck');
  const keep: Keep = (x, y) => y > N.y + 2 && Math.abs(x) < 0.16 * M;
  const yB0 = eyeY + 0.02 * M;
  const p = slab(s, yB0, 3, keep);
  let xMax = 0;
  let zMin = Infinity;
  let zMax = -Infinity;
  for (let i = 0; i < p.length; i += 2) {
    xMax = Math.max(xMax, Math.abs(p[i]));
    zMin = Math.min(zMin, p[i + 1]);
    zMax = Math.max(zMax, p[i + 1]);
  }
  const fit = 0.014 * M;
  const ax = xMax + fit;
  const cz = (zMax + zMin) / 2;
  const bz = (zMax - zMin) / 2 + fit;
  const ell = (a: number): number => 1 / Math.sqrt((Math.sin(a) / ax) ** 2 + (Math.cos(a) / bz) ** 2);
  const yBase = (a: number): number => yB0 + 0.012 * M * Math.cos(a);
  const felt = new THREE.Color(FELT);
  const brim = new THREE.Color(FELT_BRIM);
  const band = new THREE.Color(FELT_BAND);
  // профиль (доля радиуса основания, высота над основанием в м, цвет)
  const prof: [number, number, THREE.Color][] = [
    [1.5, -0.032, brim], [1.38, -0.02, brim], [1.23, -0.009, brim], [1.1, -0.002, brim], [1.0, 0, felt],
    [0.996, 0.01, felt], [0.996, 0.01, band], [0.992, 0.025, band], [0.992, 0.025, felt],
    [0.975, 0.053, felt], [0.95, 0.083, felt], [0.9, 0.114, felt], [0.81, 0.14, felt],
    [0.66, 0.161, felt], [0.42, 0.174, felt], [0.2, 0.18, felt],
  ];
  const wh = rigid(s, [['Head', 1]]);
  const KH = 28;
  const base = b.count;
  for (const [rho, h, col] of prof) {
    for (let j = 0; j < KH; j++) {
      const a = (j / KH) * TAU;
      const r = rho * ell(a);
      b.add(r * Math.sin(a), yBase(a) + h * M, cz + r * Math.cos(a), col, wh);
    }
  }
  b.grid(base, prof.length, KH, true);
  const pole = b.add(0, yB0 + 0.183 * M, cz, felt, wh);
  const last = base + (prof.length - 1) * KH;
  for (let j = 0; j < KH; j++) b.I.push(pole, last + ((j + 1) % KH), last + j);
}

// ── гардероб ─────────────────────────────────────────────────────────────────────────────

interface Wardrobe {
  bodyName: string;
  robe: THREE.BufferGeometry;
  swim: THREE.BufferGeometry[];
  steam: THREE.BufferGeometry[];
}

const wardrobes = new WeakMap<CharacterAsset, Wardrobe | null>();

function wardrobe(asset: CharacterAsset): Wardrobe | null {
  if (wardrobes.has(asset)) return wardrobes.get(asset)!;
  let w: Wardrobe | null = null;
  try {
    const t0 = performance.now();
    const s = collect(asset);
    if (s) {
      w = {
        bodyName: s.body.name,
        robe: buildRobe(s),
        swim: SWIM.map((v) => buildSwimmer(s, v)),
        steam: TOWEL_STRIPES.map((c) => buildSteamed(s, c)),
      };
      const verts = [w.robe, ...w.swim, ...w.steam].map((g) => g.attributes.position.count).join('/');
      console.info(`[zombie] одежда: ${Math.round(performance.now() - t0)} мс, вершин ${verts}`);
    }
  } catch (e) {
    console.warn('[zombie] одежда не собралась — зомби без неё', e);
    w = null;
  }
  wardrobes.set(asset, w);
  return w;
}

function outfitMaterial(color: number, shiny: boolean): THREE.MeshPhongMaterial {
  return new THREE.MeshPhongMaterial({
    name: 'Outfit',
    vertexColors: true,
    side: THREE.DoubleSide,
    color,
    specular: shiny ? 0x5a5a5a : 0x101010,
    shininess: shiny ? 48 : 6,
  });
}

/**
 * Собрать одежду заранее (при загрузке модели); вернёт объект для прогрева шейдера — у всех
 * нарядов одна программа. Материал прогревочного меша не освобождать: программа живёт,
 * пока ею пользуется хоть один материал.
 */
export function prepareOutfits(asset: CharacterAsset): THREE.Object3D | null {
  const w = wardrobe(asset);
  if (!w) return null;
  let body: THREE.SkinnedMesh | null = null;
  asset.scene.traverse((o) => {
    if ((o as THREE.SkinnedMesh).isSkinnedMesh && o.name === w.bodyName) body = o as THREE.SkinnedMesh;
  });
  if (!body) return null;
  const b = body as THREE.SkinnedMesh;
  const g = new THREE.Group();
  const sm = new THREE.SkinnedMesh(w.robe, outfitMaterial(0xffffff, false));
  sm.bind(b.skeleton, b.bindMatrix);
  sm.frustumCulled = false;
  sm.castShadow = b.castShadow;
  g.add(sm);
  return g;
}

const mats = (o: THREE.Mesh): THREE.Material[] => (Array.isArray(o.material) ? o.material : [o.material]);

/**
 * Одеть клон модели (после того как материалы клонированы под этот экземпляр) и
 * подкрасить тело: «после парной» — распаренная красная кожа, пловец — купальник.
 */
export function dressZombie(model: THREE.Object3D, asset: CharacterAsset, kind: ZombieKind): void {
  const w = wardrobe(asset);
  if (!w) return;
  let body: THREE.SkinnedMesh | null = null;
  const clothes: THREE.SkinnedMesh[] = [];
  model.traverse((o) => {
    const sm = o as THREE.SkinnedMesh;
    if (!sm.isSkinnedMesh || sm.userData.outfit) return;
    if (sm.name === w.bodyName) body = sm;
    else clothes.push(sm);
  });
  if (!body) return;
  const bm = body as THREE.SkinnedMesh;
  const pick = <T>(a: T[]): T => a[Math.floor(Math.random() * a.length)];
  let geo: THREE.BufferGeometry;
  let mat: THREE.MeshPhongMaterial;
  if (kind === 'robe') {
    geo = w.robe;
    mat = outfitMaterial(pick(ROBE_TINTS), false);
  } else if (kind === 'swimmer') {
    const v = Math.floor(Math.random() * SWIM.length);
    geo = w.swim[v];
    mat = outfitMaterial(0xffffff, true);
    _c.set(SWIM[v].suit);
    for (const c of clothes) for (const m of mats(c)) (m as THREE.MeshPhongMaterial).color?.multiply(_c).multiplyScalar(1.3);
  } else {
    geo = pick(w.steam);
    mat = outfitMaterial(0xffffff, false);
    for (const m of mats(bm)) {
      const p = m as THREE.MeshPhongMaterial;
      if (p.transparent || !p.color) continue;
      p.color.multiply(_c.setRGB(1.32, 0.68, 0.58));
      p.emissive?.setRGB(0.1, 0.022, 0.014);
    }
  }
  const sm = new THREE.SkinnedMesh(geo, mat);
  sm.name = 'outfit';
  sm.userData.outfit = true;
  sm.bind(bm.skeleton, bm.bindMatrix);
  sm.frustumCulled = bm.frustumCulled;
  sm.castShadow = bm.castShadow;
  sm.receiveShadow = bm.receiveShadow;
  sm.layers.mask = bm.layers.mask;
  (bm.parent ?? model).add(sm);
}
