import * as THREE from 'three';
import type { Level } from './Level';
import { surfaceOf } from './surfaceKind';

// Ночная карта света (07.12.2026). Просьба пользователя: «а освещение внутри зданий? и освещение
// улиц от этого (от света через стекло здания)».
//
// Плоская карта той же сетки, что объёмная SceneLight (шаг 0,5 м, вся арена), RGBA:
//   R — свет светильников в помещении 0…1: всё, что светится само под крышей выше 1,5 м над
//       полом (абажуры-зонтики, трековые споты, линейные лампы, подсвеченные панели и экраны,
//       светящиеся потолки), размыто в пятна ~1,5 м; где светильников нет — 0 (там темнее);
//   G — свет из окон на улице 0…1: от каждого стёклышка наружной стены (с одной стороны крыша,
//       с другой — улица) пятно перед окном на 4–7 м, шире к краю; ярче у окон светлых комнат
//       и у высоких витражей; стены, ограды и машины по пути (выше 1,2 м, толще 18 см) — тень;
//   B, A — направление от точки к окнам (x, z: 0…1 ↔ −1…1) — свет падает с их стороны.
// Шейдер (SceneLight: FRAG_SAMPLE / FRAG_LAMPS / FRAG_AO) читает её ночью одной выборкой: в
// помещении — свет сверху и пятна заливки, снаружи у земли — свет из окон. Строится один раз,
// вместе с объёмной картой (после первого кадра).

/** Сетка карты — как у объёмной (SceneLight.buildAmbientVolume). */
export interface NightGrid {
  x0: number;
  z0: number;
  nx: number;
  nz: number;
  vox: number;
  /** Под крышей — 1. */
  covered: Uint8Array;
  /** Высота пола или рельефа, м. */
  terr: Float32Array;
}

/** Окно, что светит наружу (для проверок): середина, сторона улицы, полуширина, низ и верх, сила. */
export interface LitWindow {
  x: number;
  z: number;
  ox: number;
  oz: number;
  hu: number;
  y0: number;
  y1: number;
  power: number;
}

export interface NightMap {
  data: Uint8Array<ArrayBuffer>;
  /** Для проверок: светящихся треугольников под крышей, стёклышек со светом наружу, всего стёклышек. */
  fixtures: number;
  windows: number;
  panes: number;
  lit: LitWindow[];
}

/** Светильник — свечение (яркость × сила) не меньше E_MIN, выше пола на FIX_ABOVE, м. */
const E_MIN = 0.3;
const FIX_ABOVE = 1.5;
/**
 * Пятна светильников: размытие ящиком (радиус в ячейках × проходов; ~0,7 м — пятно чуть шире
 * светильника), уровень насыщения. При радиусе 2 соседние абажуры зала сливались в ровный свет.
 */
const POOL_R = 1;
const POOL_PASSES = 3;
const POOL_LEVEL = 1.3;
/** Тень на свету из окна: коллайдеры толще SOLID_MIN, перекрывающие высоты SOLID_Y над землёй. */
const SOLID_MIN = 0.18;
const SOLID_Y0 = 1.2;
const SOLID_Y1 = 2.0;
/** Луч тени начинается снаружи стены (её толщина и сам коллайдер за стеклом), м. */
const WALL_SKIP = 0.7;
/** Насыщение света из окон (несколько окон рядом не пересвечивают). */
const WIN_LEVEL = 1.4;
/** Свет из окна вдвое слабее, чем у стекла, на таком расстоянии от него, м (при 1,7 — полоса ~2 м у стены). */
const FALL = 2.4;

const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _c = new THREE.Vector3();
const _e = new THREE.Vector3();
const _f = new THREE.Vector3();
const _g = new THREE.Vector3();
const _m = new THREE.Matrix4();

const lum = (r: number, g: number, b: number) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function cellOf(g: NightGrid, x: number, z: number): number {
  const ix = Math.floor((x - g.x0) / g.vox);
  const iz = Math.floor((z - g.z0) / g.vox);
  if (ix < 0 || iz < 0 || ix >= g.nx || iz >= g.nz) return -1;
  return ix + iz * g.nx;
}

/**
 * Свечение материала: яркость цвета свечения × сила (с картой свечения — вдвое меньше: в
 * среднем по рисунку). Яркий однотонный MeshBasicMaterial — лампочка.
 */
function glowOf(m: THREE.Material): number {
  const b = m as THREE.MeshBasicMaterial;
  if (b.isMeshBasicMaterial) {
    const l = lum(b.color.r, b.color.g, b.color.b) * (b.map ? 0.5 : 1);
    return l >= 0.6 ? l : 0;
  }
  const s = m as THREE.MeshStandardMaterial;
  if (!s.emissive) return 0;
  return lum(s.emissive.r, s.emissive.g, s.emissive.b) * (s.emissiveIntensity ?? 1) * (s.emissiveMap ? 0.5 : 1);
}

/**
 * Светильники → src: каждый светящийся треугольник под крышей выше FIX_ABOVE над полом даёт
 * свечение × √площади (мелкие споты не теряются рядом с большими панелями); крупный
 * (светящийся потолок) — точками по площади. У общего «крашеного» материала склейки статики
 * (StaticMerge) свечение — в атрибуте вершин emis.
 */
function splatFixtures(level: Level, g: NightGrid, src: Float32Array): number {
  let count = 0;
  const put = (p: THREE.Vector3, w: number) => {
    const c = cellOf(g, p.x, p.z);
    if (c < 0 || !g.covered[c] || p.y < g.terr[c] + FIX_ABOVE) return false;
    src[c] += w;
    return true;
  };
  level.group.updateMatrixWorld(true);
  level.group.traverseVisible((o) => {
    const mesh = o as THREE.Mesh & { isInstancedMesh?: boolean; isSkinnedMesh?: boolean };
    if (!mesh.isMesh || mesh.isSkinnedMesh || Array.isArray(mesh.material) || !mesh.geometry) return;
    const mat = mesh.material as THREE.Material;
    if (surfaceOf(mesh).kind === 'glass') return; // окна — отдельно (свет наружу)
    const painted = mat.userData.staticPainted === true;
    const e0 = painted ? 0 : glowOf(mat);
    if (!painted && e0 < E_MIN) return;
    const geo = mesh.geometry;
    const pos = geo.attributes.position as THREE.BufferAttribute | undefined;
    if (!pos) return;
    const emis = painted ? (geo.attributes.emis as THREE.BufferAttribute | undefined) : undefined;
    if (painted && !emis) return;
    if (mesh.isInstancedMesh) {
      // экземпляры (если светятся) — по центру каждого
      const im = mesh as unknown as THREE.InstancedMesh;
      if (!geo.boundingBox) geo.computeBoundingBox();
      geo.boundingBox!.getCenter(_e);
      for (let i = 0; i < im.count; i++) {
        im.getMatrixAt(i, _m);
        _f.copy(_e).applyMatrix4(_m).applyMatrix4(mesh.matrixWorld);
        if (put(_f, Math.min(e0, 3) * 0.3)) count++;
      }
      return;
    }
    const mw = mesh.matrixWorld;
    const idx = geo.index;
    const n = idx ? idx.count : pos.count;
    for (let i = 0; i + 2 < n; i += 3) {
      const ia = idx ? idx.getX(i) : i;
      const ib = idx ? idx.getX(i + 1) : i + 1;
      const ic = idx ? idx.getX(i + 2) : i + 2;
      let e = e0;
      if (emis) {
        e = (lum(emis.getX(ia), emis.getY(ia), emis.getZ(ia)) + lum(emis.getX(ib), emis.getY(ib), emis.getZ(ib))
          + lum(emis.getX(ic), emis.getY(ic), emis.getZ(ic))) / 3;
        if (e < E_MIN) continue;
      }
      _a.fromBufferAttribute(pos, ia).applyMatrix4(mw);
      _b.fromBufferAttribute(pos, ib).applyMatrix4(mw);
      _c.fromBufferAttribute(pos, ic).applyMatrix4(mw);
      _e.subVectors(_b, _a);
      _f.subVectors(_c, _a);
      const area = 0.5 * _g.crossVectors(_e, _f).length();
      if (area < 1e-7) continue;
      const w = Math.min(e, 3) * Math.sqrt(area);
      // точки треугольной решётки по площади: ~одна на 0,25 м² (до 78)
      const side = Math.min(12, Math.max(1, Math.ceil(Math.sqrt(8 * area))));
      const pts = (side * (side + 1)) / 2;
      let hit = false;
      for (let u = 0; u < side; u++) {
        for (let v = 0; v < side - u; v++) {
          const s = (u + 1 / 3) / side;
          const t = (v + 1 / 3) / side;
          _c.copy(_a).addScaledVector(_e, s).addScaledVector(_f, t);
          if (put(_c, w / pts)) hit = true;
        }
      }
      if (hit) count++;
    }
  });
  return count;
}

/** Размытие ящиком (2r + 1 ячеек) по обеим осям, passes раз; края — повтором крайней ячейки. */
function blur2(a: Float32Array, nx: number, nz: number, r: number, passes: number): void {
  const tmp = new Float32Array(Math.max(nx, nz));
  const line = (start: number, stride: number, n: number) => {
    for (let i = 0; i < n; i++) tmp[i] = a[start + i * stride];
    const k = 2 * r + 1;
    let sum = 0;
    for (let j = -r; j <= r; j++) sum += tmp[Math.min(n - 1, Math.max(0, j))];
    for (let i = 0; i < n; i++) {
      a[start + i * stride] = sum / k;
      sum += tmp[Math.min(n - 1, i + r + 1)] - tmp[Math.max(0, i - r)];
    }
  };
  for (let p = 0; p < passes; p++) {
    for (let iz = 0; iz < nz; iz++) line(iz * nx, 1, nx);
    for (let ix = 0; ix < nx; ix++) line(ix, nx, nz);
  }
}

/** Где свет из окна не проходит: стены, ограды, машины — выше SOLID_Y0 над землёй, толще SOLID_MIN. */
function solidMap(level: Level, g: NightGrid): Uint8Array {
  const s = new Uint8Array(g.nx * g.nz);
  for (const c of level.allColliders()) {
    if (c.off || c.movable) continue;
    if (Math.min(c.maxX - c.minX, c.maxZ - c.minZ) < SOLID_MIN) continue; // перила, столбы, стойки
    const ix0 = Math.max(0, Math.floor((c.minX - g.x0) / g.vox));
    const ix1 = Math.min(g.nx - 1, Math.floor((c.maxX - g.x0) / g.vox));
    const iz0 = Math.max(0, Math.floor((c.minZ - g.z0) / g.vox));
    const iz1 = Math.min(g.nz - 1, Math.floor((c.maxZ - g.z0) / g.vox));
    for (let iz = iz0; iz <= iz1; iz++) {
      for (let ix = ix0; ix <= ix1; ix++) {
        const k = ix + iz * g.nx;
        const t = g.terr[k];
        if (c.maxY < t + SOLID_Y0 || c.minY > t + SOLID_Y1) continue;
        s[k] = 1;
      }
    }
  }
  return s;
}

/** Стёклышко в мировых координатах: середина, горизонтальная нормаль и ось ширины, полуширина, низ и верх. */
interface WinPane {
  cx: number;
  cz: number;
  ylo: number;
  yhi: number;
  nx: number;
  nz: number;
  ux: number;
  uz: number;
  hu: number;
}

/**
 * Стёклышки уровня — как у Glass.collect: меш со стеклом среди целей лучей, у склеенных
 * витражей диапазоны вершин в userData.panes. Вертикальные (кровля и козырьки — не окна),
 * не меньше 0,08 м²; витрины с нарисованным интерьером — тоже (ночью светятся).
 */
function collectPanes(level: Level): WinPane[] {
  const out: WinPane[] = [];
  for (const o of level.raycastTargets) {
    const mesh = o as THREE.Mesh & { isInstancedMesh?: boolean };
    if (!mesh.isMesh || mesh.isInstancedMesh || !mesh.geometry) continue;
    if (surfaceOf(mesh).kind !== 'glass' || mesh.userData.tempered) continue; // фургон — не окно
    const pos = mesh.geometry.attributes.position as THREE.BufferAttribute | undefined;
    if (!pos) continue;
    mesh.updateWorldMatrix(true, false);
    const ranges = mesh.userData.panes as number[] | undefined;
    if (ranges && !mesh.geometry.index) {
      for (let i = 0; i < ranges.length; i += 2) addPane(out, mesh, pos, null, ranges[i], ranges[i + 1]);
    } else {
      addPane(out, mesh, pos, mesh.geometry.index, 0, pos.count);
    }
  }
  return out;
}

function addPane(out: WinPane[], mesh: THREE.Mesh, pos: THREE.BufferAttribute, index: THREE.BufferAttribute | null, s0: number, n: number): void {
  if (n < 3) return;
  const mw = mesh.matrixWorld;
  let cx = 0;
  let cz = 0;
  for (let i = s0; i < s0 + n; i++) {
    _a.fromBufferAttribute(pos, i).applyMatrix4(mw);
    cx += _a.x;
    cz += _a.z;
  }
  cx /= n;
  cz /= n;
  // нормаль — по самому большому треугольнику (у бруса — лицевая грань)
  let best = 0;
  let nx = 0;
  let ny = 0;
  let nz = 0;
  const tri = (ia: number, ib: number, ic: number) => {
    _a.fromBufferAttribute(pos, ia).applyMatrix4(mw);
    _b.fromBufferAttribute(pos, ib).applyMatrix4(mw).sub(_a);
    _c.fromBufferAttribute(pos, ic).applyMatrix4(mw).sub(_a);
    _e.crossVectors(_b, _c);
    const l = _e.length();
    if (l > best) {
      best = l;
      nx = _e.x / l;
      ny = _e.y / l;
      nz = _e.z / l;
    }
  };
  if (index) for (let i = 0; i + 2 < index.count; i += 3) tri(index.getX(i), index.getX(i + 1), index.getX(i + 2));
  else for (let i = s0; i + 2 < s0 + n; i += 3) tri(i, i + 1, i + 2);
  if (best === 0 || Math.abs(ny) > 0.5) return;
  const hl = Math.hypot(nx, nz);
  nx /= hl;
  nz /= hl;
  const ux = -nz;
  const uz = nx;
  let hu = 0;
  let ylo = Infinity;
  let yhi = -Infinity;
  for (let i = s0; i < s0 + n; i++) {
    _a.fromBufferAttribute(pos, i).applyMatrix4(mw);
    hu = Math.max(hu, Math.abs((_a.x - cx) * ux + (_a.z - cz) * uz));
    ylo = Math.min(ylo, _a.y);
    yhi = Math.max(yhi, _a.y);
  }
  if (2 * hu * (yhi - ylo) < 0.08) return;
  out.push({ cx, cz, ylo, yhi, nx, nz, ux, uz, hu });
}

/**
 * Свет из окон → G, DX, DZ. Сторона улицы — где нет крыши (пробы на 1,2 и 2 м от стекла).
 * Пятно: от стекла наружу на L = 3,2 + 1,1 × высота верха окна над землёй (4–7 м), ярче у
 * стекла, к краю шире; окно выше земли светит дальше от стены. Сила — по свету в комнате за
 * стеклом (R) и высоте окна.
 */
function splatWindows(panes: WinPane[], g: NightGrid, room: Float32Array, solid: Uint8Array,
  G: Float32Array, DX: Float32Array, DZ: Float32Array, lit: LitWindow[]): number {
  let used = 0;
  const coveredAt = (x: number, z: number) => {
    const c = cellOf(g, x, z);
    return c < 0 ? -1 : g.covered[c];
  };
  const blocked = (ax: number, az: number, bx: number, bz: number) => {
    const dx = bx - ax;
    const dz = bz - az;
    const len = Math.hypot(dx, dz);
    const steps = Math.floor((len - 0.3) / 0.35);
    for (let i = 1; i <= steps; i++) {
      const t = (i * 0.35) / len;
      const c = cellOf(g, ax + dx * t, az + dz * t);
      if (c >= 0 && solid[c]) return true;
    }
    return false;
  };
  for (const p of panes) {
    let o = 0;
    for (const k of [1.2, 2.0]) {
      const a = coveredAt(p.cx + p.nx * k, p.cz + p.nz * k);
      const b = coveredAt(p.cx - p.nx * k, p.cz - p.nz * k);
      if (a >= 0 && b >= 0 && a !== b) {
        o = a ? -1 : 1;
        break;
      }
    }
    if (!o) continue; // перегородка, зеркало (крыша с обеих сторон) или стеклянная ограда (нигде)
    const ox = p.nx * o;
    const oz = p.nz * o;
    const cOut = cellOf(g, p.cx + ox * 1.2, p.cz + oz * 1.2);
    const cIn = cellOf(g, p.cx - ox * 1.5, p.cz - oz * 1.5);
    if (cOut < 0) continue;
    const gOut = g.terr[cOut];
    if (p.ylo - gOut > 3.2) continue; // второй этаж — свет уходит выше голов
    // комната без найденных светильников (бассейн, где светит вода) ночью тоже освещена заливкой
    const rin = cIn >= 0 ? room[cIn] : 0;
    const tall = THREE.MathUtils.clamp((p.yhi - Math.max(p.ylo, gOut)) / 2.2, 0.35, 1.25);
    const power = (0.6 + 0.4 * rin) * tall;
    const L = 3.2 + 1.1 * THREE.MathUtils.clamp(p.yhi - gOut, 0.5, 3.5);
    const d0 = Math.max(0, p.ylo - gOut - 0.3) * 0.5;
    const spread = p.hu + L * 0.45 + 0.6;
    // клетки в прямоугольнике пятна
    let x0 = Infinity;
    let x1 = -Infinity;
    let z0 = Infinity;
    let z1 = -Infinity;
    for (const [d, s] of [[0, -spread], [0, spread], [L, -spread], [L, spread]]) {
      const x = p.cx + ox * d + p.ux * s;
      const z = p.cz + oz * d + p.uz * s;
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      z0 = Math.min(z0, z);
      z1 = Math.max(z1, z);
    }
    const ix0 = Math.max(0, Math.floor((x0 - g.x0) / g.vox));
    const ix1 = Math.min(g.nx - 1, Math.floor((x1 - g.x0) / g.vox));
    const iz0 = Math.max(0, Math.floor((z0 - g.z0) / g.vox));
    const iz1 = Math.min(g.nz - 1, Math.floor((z1 - g.z0) / g.vox));
    let any = false;
    for (let iz = iz0; iz <= iz1; iz++) {
      const wz = g.z0 + (iz + 0.5) * g.vox;
      for (let ix = ix0; ix <= ix1; ix++) {
        const c = ix + iz * g.nx;
        if (g.covered[c]) continue; // свет из окон — только на улице
        const wx = g.x0 + (ix + 0.5) * g.vox;
        const rx = wx - p.cx;
        const rz = wz - p.cz;
        const d = rx * ox + rz * oz;
        if (d < 0.05 || d > L) continue;
        const s = rx * p.ux + rz * p.uz;
        const w = p.hu + 0.1 + d * 0.3;
        const soft = 0.3 + d * 0.12;
        const fs = 1 - smooth(w - soft, w + soft, Math.abs(s));
        if (fs <= 0) continue;
        const fd = (d < d0 ? smooth(d0 - 0.8, d0, d) : 1) / (1 + ((Math.max(d - d0, 0)) / FALL) ** 2) * (1 - smooth(0.55 * L, L, d));
        const val = power * fd * fs;
        if (val < 0.004) continue;
        // тень: от ближайшей точки окна (снаружи стены) до клетки
        const sc = Math.min(p.hu, Math.max(-p.hu, s));
        const fx = p.cx + p.ux * sc + ox * WALL_SKIP;
        const fz = p.cz + p.uz * sc + oz * WALL_SKIP;
        if (d > WALL_SKIP + 0.3 && blocked(fx, fz, wx, wz)) continue;
        const dl = Math.hypot(fx - wx, fz - wz) || 1;
        G[c] += val;
        DX[c] += (val * (fx - wx)) / dl;
        DZ[c] += (val * (fz - wz)) / dl;
        any = true;
      }
    }
    if (any) {
      used++;
      lit.push({ x: p.cx, z: p.cz, ox, oz, hu: p.hu, y0: p.ylo, y1: p.yhi, power });
    }
  }
  return used;
}

/** Построить ночную карту (на ПК — десятки мс). */
export function buildNightMap(level: Level, g: NightGrid): NightMap {
  const N = g.nx * g.nz;
  // светильники → пятна в помещениях
  const room = new Float32Array(N);
  const fixtures = splatFixtures(level, g, room);
  blur2(room, g.nx, g.nz, POOL_R, POOL_PASSES);
  const vals: number[] = [];
  for (let c = 0; c < N; c++) if (g.covered[c] && room[c] > 1e-6) vals.push(room[c]);
  vals.sort((a, b) => a - b);
  const p85 = vals.length ? vals[Math.floor(vals.length * 0.85)] : 1;
  const k = POOL_LEVEL / Math.max(p85, 1e-6);
  for (let c = 0; c < N; c++) room[c] = 1 - Math.exp(-k * room[c]);

  // окна → свет на улицу
  const panes = collectPanes(level);
  const solid = solidMap(level, g);
  const G = new Float32Array(N);
  const DX = new Float32Array(N);
  const DZ = new Float32Array(N);
  const lit: LitWindow[] = [];
  const windows = splatWindows(panes, g, room, solid, G, DX, DZ, lit);

  const data = new Uint8Array(N * 4);
  for (let c = 0; c < N; c++) {
    const o = 4 * c;
    data[o] = Math.round(room[c] * 255);
    const w = G[c];
    data[o + 1] = Math.round((1 - Math.exp(-WIN_LEVEL * w)) * 255);
    const dl = Math.hypot(DX[c], DZ[c]);
    data[o + 2] = dl > 1e-6 ? Math.round((DX[c] / dl * 0.5 + 0.5) * 255) : 128;
    data[o + 3] = dl > 1e-6 ? Math.round((DZ[c] / dl * 0.5 + 0.5) * 255) : 128;
  }
  return { data, fixtures, windows, panes: panes.length, lit };
}
