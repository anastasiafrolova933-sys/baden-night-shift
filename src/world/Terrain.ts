import * as THREE from 'three';
import type { P2 } from './Kit';
import { BEACH_RISE, BEACH_TOP_X, COURT_Y } from './ResidenceLayout';

// Рельеф (фото пользователя 04.12.2026): комплекс стоит на площадке (высота 0), а к дороге
// и парковке на западе земля уходит вниз. Западный торец БК со стороны дороги — высокая
// тёмная стена на цоколе, дверь на уровне дороги; терраса кафе АБК поднята на цоколе
// над нижним двором; дорога вдоль торца идёт под уклон.
//
// Модель: нижняя зона L — двор у западного торца БК, дорога и всё, что западнее и
// юго-западнее, — на высоте Y_LOW. Края L двух видов:
//   стена — уступ: подпорная стенка террасы и цоколь БК (высота меняется скачком);
//   склон — пандус шириной w: от 0 на краю до Y_LOW вглубь L (линейно, шаг клетки
//           поиска пути 0,5 м даёт перепад ≤ 0,2 м — зомби ходят по нему как по земле).

export const Y_LOW = -2.0;
/** Дорога за двором уходит на юг под уклон (фото): ниже на SOUTH_DROP м на метр, до z = DROP_Z1. */
const SOUTH_DROP = 0.045;
const DROP_Z0 = 4;
const DROP_Z1 = 60;

/** Тот же пересчёт листа 1 плана, что в Bath.ts (S1): углы западного торца БК. */
const S1 = (u: number, v: number): P2 => [u / 21 - 17.305, v / 21 - 6.595];
/** Северо-западный угол БК (P1 в Bath.ts) — сюда приходит подпорная стенка террасы. */
export const BK_NW = S1(158, 22);
/** Юго-западный угол БК (P9). */
export const BK_SW = S1(22, 358);
const BK_NE_FACADE = S1(540, 190); // P2: северный фасад P1→P2
const BK_SE_FACADE = S1(447, 403); // P8: южный фасад P8→P9

/** Линия края террасы (подпорной стенки): z = TERRACE_Z от TERRACE_X0 до угла БК. */
export const TERRACE_Z = BK_NW[1];
export const TERRACE_X0 = -22;
/** Юго-западный излом края нижней зоны (дальше на юг край идёт по x = SOUTH_X). */
const SW_BEND: P2 = [BK_SW[0] - 4, BK_SW[1] + 4];
const SOUTH_X = SW_BEND[0];
const FAR = 400;

/** Нижняя зона L (обход по контуру). */
const LOW_ZONE: P2[] = [[-FAR, TERRACE_Z], BK_NW, BK_SW, SW_BEND, [SOUTH_X, FAR], [-FAR, FAR]];

interface Slope { a: P2; b: P2; w: number; }
/** Края-склоны: пандус дороги с площади вниз (запад) и спуск со двора за БК (юг). */
const SLOPES: Slope[] = [
  { a: [-FAR, TERRACE_Z], b: [TERRACE_X0, TERRACE_Z], w: 10 },
  { a: BK_SW, b: SW_BEND, w: 6 },
  { a: SW_BEND, b: [SOUTH_X, FAR], w: 6 },
];

export function pointIn(x: number, z: number, poly: P2[]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i];
    const [xj, zj] = poly[j];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}

export function distSeg(x: number, z: number, a: P2, b: P2): number {
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz)));
  return Math.hypot(x - (a[0] + dx * t), z - (a[1] + dz * t));
}

/** Высота земли (без построек) — для игрока, зомби, поиска пути и расстановки. */
export function terrainHeight(x: number, z: number): number {
  // Сосновый склон за шезлонгами, без строений и лестницы со стороны чаши.
  // Между бассейном и цоколем остаётся проход на нулевой отметке.
  let ridge = 0;
  if (x > 68.5 && z < -16 && z > -55) {
    const crest = 2.85 + .87 * Math.min(1, Math.max(0, (z + 51) / 29));
    const rise = Math.min(1, (x - 68.5) / 5.25, (-16 - z) / 4.4);
    ridge = crest * Math.max(0, Math.min(rise, (83 - x) / 5));
  }
  if (z < -48) {
    const cut = Math.min(1, Math.max(0, (x - 20) / 6), Math.max(0, (44 - x) / 5));
    const rise = Math.min(1, Math.max(0, (-z - 48 - 4.5 * cut) / (7 - 4.5 * cut)));
    return Math.max(ridge, 2.85 * rise) + 2.3 * Math.min(1, Math.max(0, (-z - 67) / 6));
  }
  // Выход из БК, площадь и вся дорожка вдоль ДК находятся на одной отметке.
  // Высота меняется только на лесном склоне и при подъёме вправо на пляж.
  if (x > 59 && x < 175) {
    const foot = 68.5 - 9.5 * Math.min(1, Math.max(0, (z - 7) / 17));
    const court = COURT_Y * Math.max(0, Math.min(1, (x - foot) / 7, (z + 48) / 9, (175 - x) / 10));
    const dx = Math.max(0, (BEACH_TOP_X - x) / 9, (x - 130) / 7);
    const dz = Math.max(0, (-0.3 - z) / 4.5, (z - 22) / 6);
    return Math.max(ridge, court) + BEACH_RISE * Math.max(0, 1 - Math.hypot(dx, dz));
  }
  if (z <= TERRACE_Z || !pointIn(x, z, LOW_ZONE)) return 0;
  let t = 1;
  for (const s of SLOPES) t = Math.min(t, distSeg(x, z, s.a, s.b) / s.w);
  const low = Y_LOW - SOUTH_DROP * (Math.min(DROP_Z1, Math.max(DROP_Z0, z)) - DROP_Z0);
  return low * t;
}

// --- западный фасад БК: для сетки земли под полом БК у торца ---
const FW_LEN = Math.hypot(BK_SW[0] - BK_NW[0], BK_SW[1] - BK_NW[1]);
const FW_U: P2 = [(BK_SW[0] - BK_NW[0]) / FW_LEN, (BK_SW[1] - BK_NW[1]) / FW_LEN];
/** Наружная нормаль западного фасада (на запад-северо-запад). */
export const FW_OUT: P2 = [FW_U[1], -FW_U[0]];

function lineSide(x: number, z: number, a: P2, b: P2): number {
  return (b[0] - a[0]) * (z - a[1]) - (b[1] - a[1]) * (x - a[0]);
}

/**
 * Высота сетки земли. Снаружи — как terrainHeight; под полом БК у западного торца
 * земля продолжает высоту двора (иначе треугольники сетки на линии фасада поднимались бы
 * к стене и закрывали низ цоколя и дверь). Под полом её не видно.
 */
export function terrainVisual(x: number, z: number): number {
  // под подпорной стенкой террасы (её толщина 0,4 м — на север от края) сетка уже внизу:
  // ступенька сетки спрятана внутри стенки, а не стоит белой полосой перед её лицом
  if (z > TERRACE_Z - 0.3 && z <= TERRACE_Z && x < BK_NW[0]) return terrainHeight(x, TERRACE_Z + 0.001);
  const h = terrainHeight(x, z);
  if (h < 0) return h;
  // внутрь БК от западного фасада (по нормали) не глубже 1,6 м
  const dx = x - BK_NW[0];
  const dz = z - BK_NW[1];
  const along = dx * FW_U[0] + dz * FW_U[1];
  const inward = -(dx * FW_OUT[0] + dz * FW_OUT[1]);
  if (inward <= 0 || inward > 1.6 || along < 0 || along > FW_LEN) return h;
  // не у северного и южного фасадов: там снаружи площадка (0)
  const sN = lineSide(x, z, BK_NW, BK_NE_FACADE);
  const sS = lineSide(x, z, BK_SE_FACADE, BK_SW);
  const nLen = Math.hypot(BK_NE_FACADE[0] - BK_NW[0], BK_NE_FACADE[1] - BK_NW[1]);
  const sLen = Math.hypot(BK_SW[0] - BK_SE_FACADE[0], BK_SW[1] - BK_SE_FACADE[1]);
  if (Math.abs(sN) / nLen < 0.3 || Math.abs(sS) / sLen < 0.3) return h;
  const px = BK_NW[0] + FW_U[0] * along + FW_OUT[0] * 0.3;
  const pz = BK_NW[1] + FW_U[1] * along + FW_OUT[1] * 0.3;
  return terrainHeight(px, pz);
}

/** Координаты сетки: крупно вдали, мелко у торца БК, пандуса и спуска. */
function axis(ranges: Array<[number, number, number]>, extra: number[] = []): number[] {
  const out: number[] = [];
  for (const [a, b, step] of ranges) for (let v = a; v < b - 1e-6; v += step) out.push(+v.toFixed(4));
  out.push(ranges[ranges.length - 1][1]);
  out.push(...extra);
  return [...new Set(out)].sort((p, q) => p - q);
}

/**
 * Сетка земли с рельефом. Цвет вершин: укатанный снег дороги и двора
 * темнее чистого снега (маска road(x, z) ∈ [0, 1]).
 */
export function buildTerrainGeometry(road: (x: number, z: number) => number, uvScale: number): THREE.BufferGeometry {
  const xs = axis([
    [-160, -44, 8], [-44, -30, 2], [-30, -17.5, 0.5], [-17.5, -8.5, 0.25], [-8.5, -6, 0.5], [-6, 20, 4], [20, 45, 1], [45, 65, 4], [65, 83, 0.5], [83, 95, 3], [95, 140, 1], [140, 260, 6],
  ]);
  const zs = axis([
    [-180, -74, 6], [-74, -48, 0.5], [-48, -10, 1], [-10, 22, 0.5], [22, 40, 1], [40, 170, 6],
  ], [TERRACE_Z - 0.32, TERRACE_Z - 0.28, -16.55]);
  const nx = xs.length;
  const nz = zs.length;
  const pos = new Float32Array(nx * nz * 3);
  const col = new Float32Array(nx * nz * 3);
  const uv = new Float32Array(nx * nz * 2);
  for (let j = 0; j < nz; j++) {
    for (let i = 0; i < nx; i++) {
      const k = (j * nx + i) * 3;
      const x = xs[i];
      const z = zs[j];
      pos[k] = x;
      pos[k + 1] = terrainVisual(x, z);
      pos[k + 2] = z;
      uv[(j * nx + i) * 2] = x / uvScale;
      uv[(j * nx + i) * 2 + 1] = z / uvScale;
      // укатанный снег: серее, с тёплой примесью песка; у края дороги — переход.
      // Цвет вершин линейный, а снег пережимается тонмаппингом — множитель нужен сильный
      const m = road(x, z);
      col[k] = Math.max(0.12, 1 - 0.6 * m);
      col[k + 1] = Math.max(0.12, 1 - 0.62 * m);
      col[k + 2] = Math.max(0.12, 1 - 0.65 * m);
    }
  }
  const idx: number[] = [];
  for (let j = 0; j < nz - 1; j++) {
    for (let i = 0; i < nx - 1; i++) {
      const a = j * nx + i;
      const b = a + 1;
      const c = a + nx;
      const d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  // у подпорной стенки сетка делает почти вертикальную ступеньку — нормали там вверх,
  // иначе вдоль подножия стенки ложилась бы тёмная полоса
  const nrm = g.attributes.normal as THREE.BufferAttribute;
  for (let j = 0; j < nz; j++) {
    if (Math.abs(zs[j] - (TERRACE_Z - 0.3)) > 0.03) continue;
    for (let i = 0; i < nx; i++) nrm.setXYZ(j * nx + i, 0, 1, 0);
  }
  g.computeBoundingSphere();
  return g;
}
