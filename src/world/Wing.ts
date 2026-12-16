import * as THREE from 'three';
import type { AABB } from './Level';
import { applyWorldUV, type Surfaces } from './Surfaces';
import { MAIN_ONLY_LAYER } from './layers';
import { handrail } from './Props';
import { tread } from './BathDetails';
import { Batch, FLOOR_Y, canvas, floorTexture, oakTexture, rng, tex } from './Interior';
import type { LooseSpot } from './LooseKinds';

// Крыло зон 5–10 «Баден-Баден Уктус» — по полному плану и фото пользователя.
// Его InteriorZones_5_10_v2 взят как черновик (шкафчики с замками, скамьи, шторки,
// вешалка у выплыва, кафе с бирюзовыми полотнами), но компоновка и размеры — по плану:
// масштаб снят с размерных линий кухни (4 500 и 2 900 мм ≈ 27 px/м).
//
// План повёрнут так же, как входная группа (Interior.ts): зоны 5–10 — к востоку от зала,
// за стеклянными дверями зоны 4. Мировые координаты: x — восток, z — юг.
//
//   зона 6  — женская раздевалка: шкафчики из светлого дуба, «П»-выгородка, скамьи
//   зона 5  — мужская: ряды шкафчиков поперёк стены, кабинки и зеркала, окна под потолком
//   зона 7  — душевые: два коридора с кабинками и шторками, санузлы по краям
//   зона 9  — выплыв: ступени вниз в воду, канал уходит под витраж наружу в большой
//             бассейн (8 на схеме комплекса), гроздь подвесных трубок под чёрным потолком
//   зона 10 — кафе: диагональный витраж, линия раздачи, бирюзовые полотна с золотыми рыбами
//   зона 8  — детская: стеклянная игровая, стойка «Ваши фото здесь», стулья у витража
//
// Пол крыла — 1,05 (как у входной группы), канал выплыва — на уровне земли: по ступеням
// спускаются в воду и проходят под притолокой с полосками-«шторкой» к бассейну.
// Всё склеено по материалам (как в Interior.ts): крыло — ~50 вызовов отрисовки.

const F = FLOOR_Y;     // пол крыла
const LOW = F + 3.6;   // потолок раздевалок и душевых
const HALL = F + 4.4;  // потолок кафе, выплыва и детской (высокие витражи)
const SHELL = 6;       // верх стен под кровлей
const LINTEL = 2.3;    // низ притолоки над каналом выплыва (по воде проходят пешком)
const LOCKER_H = 1.95;

type P2 = [number, number];

/** Канал выплыва (зеркало воды): от подножия ступеней на восток, под витражом — наружу. */
export const SWIM = { x0: 34.4, z0: -33.2, z1: -29.6 };

// ---------- контур крыла по плану ----------
const NORTH = -41.8;   // северная стена (как у входной группы)
const SOUTH6 = -26.95; // южная стена женской раздевалки — на линии стеклянной стены зала
const A: P2 = [24.69, -15.5];   // кафе: начало диагонального витража
const B: P2 = [39.51, -26.26];  // мыс кафе
const C: P2 = [38.18, -29.3];   // кафе | выплыв
const D: P2 = [34.95, -37.0];   // выплыв: дверь наружу
const E: P2 = [34.58, -38.19];
const G: P2 = [33.65, -40.15];  // выплыв | детская
const H: P2 = [39.95, -42.26];  // детская: угол витражей
const I: P2 = [36.06, -51.89];
const J: P2 = [26.06, -47.74];
const K: P2 = [26.06, NORTH];
const P1 = lerpZ(C, D, SWIM.z1); // витраж выплыва над краями канала
const P2 = lerpZ(C, D, SWIM.z0);

const OUTLINE: P2[] = [[4.95, SOUTH6], [16.62, SOUTH6], [16.62, -15.5], A, B, C, D, E, G, H, I, J, K, [4.95, NORTH]];
// плита пола — с вырезом под ступени и воду канала
const SLAB: P2[] = [[4.95, SOUTH6], [16.62, SOUTH6], [16.62, -15.5], A, B, C, P1, [SWIM.x0, SWIM.z1], [SWIM.x0, SWIM.z0], P2, D, E, G, H, I, J, K, [4.95, NORTH]];
// кровля стыкуется с кровлей входной группы (та заканчивается на x 5,15)
const ROOF: P2[] = OUTLINE.map(([x, z]) => [x === 4.95 ? 5.15 : x, z]);
const CEIL_LOW: P2[] = [[4.95, SOUTH6], [16.62, SOUTH6], [16.62, -25.74], [24.76, -25.74], [24.76, -29.04], [30.3, -29.04], [30.3, NORTH], [4.95, NORTH]];
const CEIL_DARK: P2[] = [[16.62, -15.5], A, B, C, D, E, G, [31.6, NORTH], [30.3, NORTH], [30.3, -29.04], [24.76, -29.04], [24.76, -25.74], [16.62, -25.74]];
const CEIL_KIDS: P2[] = [K, [31.6, NORTH], G, H, I, J];

function lerpZ(a: P2, b: P2, z: number): P2 {
  const t = (z - a[1]) / (b[1] - a[1]);
  return [a[0] + t * (b[0] - a[0]), z];
}

interface Opts {
  collide?: boolean;
  uv?: number;          // метров на тайл (UV по мировым координатам)
  rotateUV?: boolean;
  solid?: boolean;      // в цели лучей (камера, пули); по умолчанию = collide
  shadow?: boolean;
}

export interface WingResult {
  shell: THREE.Group;   // оболочка — видна и в отражении воды
  inside: THREE.Group;  // интерьер — только основная камера
  colliders: AABB[];
  raycastTargets: THREE.Object3D[];
  /** Подвижные предметы (с 06.12.2026, LooseProps.ts): стулья кафе и холла, табуреты, знак. */
  loose: LooseSpot[];
}

export function buildWing(surf: Surfaces): WingResult {
  const shell = new THREE.Group();
  const inside = new THREE.Group();
  const colliders: AABB[] = [];
  const raycast: THREE.Object3D[] = [];
  const loose: LooseSpot[] = [];
  const S = new Batch();
  const IN = new Batch();
  const M = makeMaterials(surf);
  for (const m of [M.frameBlack, M.duct]) m.userData.fall = 2;
  for (const m of [M.roof, M.ceilDark, M.ceilWhite, M.led, M.fish, M.teal, M.glow, M.lantern]) m.userData.fall = 3;
  const r = rng(505);
  let nextLocker = 1;

  const addCol = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => {
    colliders.push({ minX: Math.min(x0, x1), maxX: Math.max(x0, x1), minY: y0, maxY: y1, minZ: Math.min(z0, z1), maxZ: Math.max(z0, z1) });
  };
  const box = (b: Batch, mat: THREE.Material, xa: number, xb: number, y0: number, y1: number, za: number, zb: number, o: Opts = {}) => {
    const x0 = Math.min(xa, xb);
    const x1 = Math.max(xa, xb);
    const z0 = Math.min(za, zb);
    const z1 = Math.max(za, zb);
    const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0);
    g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    if (o.uv) applyWorldUV(g, new THREE.Vector3(), o.uv, o.rotateUV);
    b.add(mat, g, o.solid ?? !!o.collide, o.shadow ?? true);
    if (o.collide) {
      addCol(x0, x1, y0, y1, z0, z1);
      if (mat.userData.hit === 'glass') colliders[colliders.length - 1].fall = 1;
    }
  };
  /** Брус по отрезку a→b (стена, стекло, рама): толщина th поперёк, высоты y0..y1. */
  const seg = (b: Batch, mat: THREE.Material, a: P2, c: P2, y0: number, y1: number, th: number, o: Opts = {}) => {
    const dx = c[0] - a[0];
    const dz = c[1] - a[1];
    const len = Math.hypot(dx, dz);
    if (len < 1e-4) return;
    const g = new THREE.BoxGeometry(len, y1 - y0, th);
    g.rotateY(-Math.atan2(dz, dx));
    g.translate((a[0] + c[0]) / 2, (y0 + y1) / 2, (a[1] + c[1]) / 2);
    if (o.uv) applyWorldUV(g, new THREE.Vector3(), o.uv, o.rotateUV);
    b.add(mat, g, o.solid ?? !!o.collide, o.shadow ?? true);
    if (o.collide) segCollide(a, c, y0, y1, th, mat.userData.hit === 'glass' ? 1 : undefined);
  };
  /** Коллайдер косой стены — полосками по 0,5 м (боксы осевые). */
  const segCollide = (a: P2, c: P2, y0: number, y1: number, th: number, fall?: number) => {
    const dx = c[0] - a[0];
    const dz = c[1] - a[1];
    const axis = Math.abs(dx) < 1e-3 || Math.abs(dz) < 1e-3;
    const n = axis ? 1 : Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.5));
    for (let i = 0; i < n; i++) {
      const p = [a[0] + (dx * i) / n, a[1] + (dz * i) / n];
      const q = [a[0] + (dx * (i + 1)) / n, a[1] + (dz * (i + 1)) / n];
      addCol(Math.min(p[0], q[0]) - th / 2, Math.max(p[0], q[0]) + th / 2, y0, y1, Math.min(p[1], q[1]) - th / 2, Math.max(p[1], q[1]) + th / 2);
      if (fall) colliders[colliders.length - 1].fall = fall;
    }
  };
  /** Плита по многоугольнику (x, z), низ y0, верх y1. */
  const prism = (b: Batch, mat: THREE.Material, poly: P2[], y0: number, y1: number, o: Opts = {}) => {
    const shape = new THREE.Shape(poly.map(([x, z]) => new THREE.Vector2(x, -z)));
    const g = new THREE.ExtrudeGeometry(shape, { depth: y1 - y0, bevelEnabled: false });
    g.rotateX(-Math.PI / 2);
    g.translate(0, y0, 0);
    if (o.uv) applyWorldUV(g, new THREE.Vector3(), o.uv, o.rotateUV);
    b.add(mat, g, o.solid ?? false, o.shadow ?? true);
  };
  /** Плоский многоугольник: пол (лицом вверх) или потолок (лицом вниз). */
  const flat = (b: Batch, mat: THREE.Material, poly: P2[], y: number, up: boolean, uv?: number) => {
    const shape = new THREE.Shape(poly.map(([x, z]) => new THREE.Vector2(x, up ? -z : z)));
    const g = new THREE.ShapeGeometry(shape);
    g.rotateX(up ? -Math.PI / 2 : Math.PI / 2);
    g.translate(0, y, 0);
    if (uv) applyWorldUV(g, new THREE.Vector3(), uv);
    b.add(mat, g, true, false);
  };
  /** Плоскость w×h лицом на сторону света (s = +z, n = −z, e = +x, w = −x) или под углом ang. */
  const plane = (b: Batch, mat: THREE.Material, w: number, h: number, cx: number, cy: number, cz: number, face: 's' | 'n' | 'e' | 'w' | number) => {
    const g = new THREE.PlaneGeometry(w, h);
    g.rotateY(typeof face === 'number' ? face : { s: 0, n: Math.PI, e: Math.PI / 2, w: -Math.PI / 2 }[face]);
    g.translate(cx, cy, cz);
    b.add(mat, g, false, false);
  };
  const cyl = (b: Batch, mat: THREE.Material, rad: number, h: number, x: number, y0: number, z: number, seg = 10) => {
    const g = new THREE.CylinderGeometry(rad, rad, h, seg);
    g.translate(x, y0 + h / 2, z);
    b.add(mat, g, false, true);
  };
  /** Окраска геометрии цветом вершин — мелкие разноцветные предметы одним материалом. */
  const paint = (g: THREE.BufferGeometry, color: number): THREE.BufferGeometry => {
    const c = new THREE.Color(color);
    const n = g.attributes.position.count;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) arr.set([c.r, c.g, c.b], i * 3);
    g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
    return g;
  };
  const pbox = (color: number, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => {
    const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0);
    g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    IN.add(M.painted, paint(g, color), false, false);
  };
  /**
   * Деталь в локальных осях предмета (вперёд = +z) с поворотом ang вокруг Y и центром (cx, cz).
   * Угол «лицом к (fx, fz)»: ang = atan2(fx, fz).
   */
  const part = (b: Batch, mat: THREE.Material, w: number, h: number, d: number, lx: number, ly: number, lz: number, cx: number, cz: number, ang: number, color?: number, geo?: THREE.BufferGeometry) => {
    const g = geo ?? new THREE.BoxGeometry(w, h, d);
    g.translate(lx, ly, lz);
    g.rotateY(ang);
    g.translate(cx, 0, cz);
    if (color !== undefined) paint(g, color);
    b.add(mat, g, false, false);
  };

  // =====================================================================
  // ОБОЛОЧКА: плита, наружные стены, витражи, кровля
  // =====================================================================
  prism(S, M.plinth, SLAB, 0, F, { uv: 3 });
  for (const c of scanStrips(SLAB, 0, F)) colliders.push(c);
  prism(S, M.roof, ROOF, SHELL, SHELL + 0.5);
  prism(S, M.snow, ROOF, SHELL + 0.5, SHELL + 0.62, { uv: 2, shadow: false });

  const clad: Opts = { uv: surf.scale('cladding'), rotateUV: true };
  // южная стена женской раздевалки: обшивка, полоса окон над шкафчиками
  box(S, M.clad, 4.95, 16.62, F, 3.35, -27.2, SOUTH6, clad);
  box(S, M.clad, 4.95, 16.62, 4.25, SHELL, -27.2, SOUTH6, clad);
  for (const [x0, x1] of [[4.95, 5.6], [8.6, 9.6], [12.6, 13.4], [16.0, 16.62]]) box(S, M.clad, x0, x1, 3.35, 4.25, -27.2, SOUTH6, clad);
  for (const [x0, x1] of [[5.6, 8.6], [9.6, 12.6], [13.4, 16.0]]) stripWindow(x0, x1, 3.35, 4.25, -27.075, 'x');
  addCol(4.95, 16.62, 0, SHELL, -27.2, SOUTH6);

  // кухня и моечная — глухой блок; из кафе видна линия раздачи (x 18,64…20,14)
  box(S, M.clad, 16.62, 18.64, F, SHELL, -23.37, -15.5, { ...clad, collide: true });
  box(S, M.clad, 16.62, 24.76, F, SHELL, -25.74, -23.37, { ...clad, collide: true });
  box(S, M.clad, 16.62, 16.87, F, SHELL, SOUTH6, -25.74, { ...clad, collide: true }); // запад выгородки раздевалки
  box(S, M.clad, 18.64, 24.69, F, SHELL, -15.75, -15.5, { ...clad, collide: true });  // южная стена кафе
  addCol(16.62, 24.76, 0, F, -25.74, -15.5);

  // северная стена: обшивка, полоса окон мужской раздевалки, две глухие двери
  const winN: Array<[number, number]> = [[7.2, 10.2], [11.4, 14.4], [15.6, 18.6], [19.8, 22.8]];
  box(S, M.clad, 4.95, 26.06, F, 3.15, NORTH, NORTH + 0.2, clad);
  box(S, M.clad, 4.95, 26.06, 3.95, SHELL, NORTH, NORTH + 0.2, clad);
  for (const [x0, x1] of [[4.95, 7.2], [10.2, 11.4], [14.4, 15.6], [18.6, 19.8], [22.8, 26.06]]) box(S, M.clad, x0, x1, 3.15, 3.95, NORTH, NORTH + 0.2, clad);
  for (const [x0, x1] of winN) stripWindow(x0, x1, 3.15, 3.95, NORTH + 0.1, 'x');
  addCol(4.95, 26.06, 0, SHELL, NORTH, NORTH + 0.2);
  for (const x0 of [5.4, 23.4]) shutDoor(S, M.doorDark, x0, x0 + 1.2, NORTH - 0.04, NORTH, 'x');

  // детская: глухие стены с запада и по диагонали с севера, дверь наружу
  box(S, M.clad, 26.06, 26.26, F, SHELL, J[1], NORTH, { ...clad, collide: true });
  shutDoor(S, M.doorDark, -43.7, -42.6, 26.02, 26.06, 'z');
  seg(S, M.clad, I, J, F, SHELL, 0.25, { ...clad, collide: true });

  // витражи: кафе (длинная диагональ с дверью), мыс, выплыв (над каналом — притолока),
  // детская. Двери — по плану, закрыты (в крыло заходят из зала и по воде канала)
  glazing(A, B, HALL, [[11.2, 12.7]]);
  glazing(B, C, HALL, [[0.9, 2.3]]);
  glazing(C, P1, HALL);
  glazing(P1, P2, HALL, [], true);
  glazing(P2, D, HALL);
  glazing(D, E, HALL, [[0.05, 1.2]]);
  glazing(E, G, HALL);
  glazing(G, H, HALL, [[1.76, 3.14]]);
  glazing(H, I, HALL);

  // =====================================================================
  // ИНТЕРЬЕР: полы, потолки
  // =====================================================================
  flat(IN, M.floor, SLAB, F + 0.004, true, 1.2);
  flat(IN, M.ceilDark, CEIL_LOW, LOW, false);
  flat(IN, M.ceilDark, CEIL_DARK, HALL, false);
  flat(IN, M.ceilWhite, CEIL_KIDS, HALL, false, 4);

  const brickWall: Opts = { collide: true, uv: 1.2, shadow: false };
  const lining: Opts = { uv: 1.2, shadow: false };

  // =====================================================================
  // ЗОНА 6 — женская раздевалка
  // =====================================================================
  // облицовка: белёный кирпич (как на фото раздевалок), окна над шкафчиками
  box(IN, M.brick, 4.95, 16.62, F, 3.35, -27.22, -27.2, lining);
  box(IN, M.brick, 4.95, 16.62, 4.25, LOW, -27.22, -27.2, lining);
  for (const [x0, x1] of [[4.95, 5.6], [8.6, 9.6], [12.6, 13.4], [16.0, 16.62]]) box(IN, M.brick, x0, x1, 3.35, 4.25, -27.22, -27.2, lining);
  box(IN, M.brick, 4.95, 4.97, F, LOW, -32.4, -27.2, lining);
  box(IN, M.brick, 4.95, 4.97, F + 2.6, LOW, -35.1, -32.4, lining);
  box(IN, M.brick, 4.95, 4.97, F, LOW, -41.6, -35.1, lining);
  box(IN, M.brick, 16.87, 16.89, F, LOW, SOUTH6, -25.76, lining);
  box(IN, M.brick, 16.87, 23.21, F, LOW, -25.76, -25.74, lining);
  // стена между раздевалками (проход у дверей из зала открыт) и «П»-выгородка
  box(IN, M.brick, 7.6, 24.95, F, LOW, -37.2, -37.0, brickWall);
  box(IN, M.brick, 10.51, 10.88, F, LOW, -37.0, -30.7, brickWall);
  box(IN, M.brick, 16.54, 16.8, F, F + 2.2, -36.6, -30.7, brickWall);
  box(IN, M.brick, 20.69, 21.06, F, LOW, -37.0, -30.52, brickWall);
  // лестничный блок (наверх, в хаммам) — глухой; со стороны кафе дверь и табличка
  box(IN, M.brick, 23.21, 24.76, F, SHELL, -30.7, -25.74, brickWall);
  // шкафчики
  lockers(5.5, 16.4, -27.75, -27.22, 'n');
  lockers(4.97, 5.52, -30.6, -27.75, 'e');
  lockers(7.54, 8.0, -35.1, -30.9, 'e');
  lockers(10.06, 10.51, -35.1, -30.9, 'w');
  lockers(10.88, 11.33, -36.8, -30.9, 'e');
  lockers(16.09, 16.54, -36.4, -30.9, 'w');
  lockers(16.8, 17.25, -36.4, -30.9, 'e');
  lockers(20.24, 20.69, -36.8, -30.9, 'w');
  lockers(21.06, 21.51, -33.4, -30.9, 'e');
  lockers(22.76, 23.21, -30.5, -26.0, 'w');
  lockers(17.0, 22.7, -26.31, -25.76, 'n');
  // скамьи: вдоль шкафчиков у окон и в проходах выгородки
  bench(6.7, 9.1, -29.15, -28.7);
  bench(12.5, 14.95, -29.15, -28.7);
  bench(17.6, 21.6, -28.0, -27.6);
  bench(12.6, 13.0, -35.8, -31.6);
  bench(14.4, 14.8, -35.8, -31.6);
  bench(18.55, 18.95, -35.8, -31.6);
  column(9.39, -35.6, LOW);
  // столик с фенами и зеркало (у прохода в душевые)
  box(IN, M.tableWhite, 21.06, 21.66, F, F + 0.85, -36.6, -33.9, { collide: true, shadow: false });
  box(IN, M.mirror, 21.06, 21.08, F + 1.15, F + 2.15, -36.5, -34.0, { shadow: false });
  for (const z of [-34.5, -35.3, -36.1]) box(IN, M.black, 21.25, 21.45, F + 0.85, F + 1.05, z - 0.08, z + 0.08, { shadow: false });
  ceilingKit(5.5, 23.0, -29.1, [8.3, 14.0, 19.6]);

  // =====================================================================
  // ЗОНА 5 — мужская раздевалка
  // =====================================================================
  box(IN, M.brick, 4.97, 24.95, F, 3.15, -41.6, -41.58, lining);
  box(IN, M.brick, 4.97, 24.95, 3.95, LOW, -41.6, -41.58, lining);
  for (const [x0, x1] of [[4.97, 7.2], [10.2, 11.4], [14.4, 15.6], [18.6, 19.8], [22.8, 24.95]]) box(IN, M.brick, x0, x1, 3.15, 3.95, -41.6, -41.58, lining);
  for (const x0 of [5.4, 23.4]) shutDoor(IN, M.doorDark, x0, x0 + 1.2, -41.58, -41.54, 'x');
  for (const xc of [6.6, 10.0, 13.4, 16.8, 20.2, 23.6]) lockers(xc - 0.45, xc + 0.45, -41.5, -38.6, 'ew');
  for (const xc of [8.3, 11.7, 15.1, 18.5, 21.9]) bench(xc - 0.2, xc + 0.2, -41.2, -38.9);
  // кабинки (дубовые дверцы) и зеркала на стене со стороны мужской раздевалки
  for (let x = 8.0; x + 2.4 < 24.7; x += 2.6) {
    box(IN, M.oak, x, x + 1.0, F, F + 2.1, -37.26, -37.2, { uv: 1.2, shadow: false });
    box(IN, M.black, x + 0.84, x + 0.9, F + 0.95, F + 1.15, -37.3, -37.26, { shadow: false });
    box(IN, M.mirror, x + 1.3, x + 2.3, F + 0.6, F + 2.0, -37.22, -37.2, { shadow: false });
  }
  ceilingKit(5.5, 24.5, -38.1, [10.0, 16.8, 23.6], 0.75);

  // =====================================================================
  // ЗОНА 7 — душевые и санузлы
  // =====================================================================
  // санузлы — глухие блоки с закрытыми дверями
  box(IN, M.concrete, 24.76, 30.3, F, HALL, -32.95, -29.04, { collide: true, shadow: false });
  box(IN, M.concrete, 25.15, 30.3, F, HALL, -41.6, -39.55, { collide: true, shadow: false });
  box(IN, M.brick, 24.74, 24.76, F, LOW, -32.95, -30.7, lining);
  shutDoor(IN, M.doorDark, -32.3, -31.4, 24.72, 24.74, 'z', M.wcSign, 'w');
  shutDoor(IN, M.doorDark, 26.0, 26.9, -29.04, -29.0, 'x', M.wcSign, 's');
  shutDoor(IN, M.doorDark, 28.2, 29.1, -29.04, -29.0, 'x', M.wcSign, 's');
  // стена со стороны раздевалок: проёмы в женский (z −33,8…−35,4) и мужской (−37,2…−38,75) коридоры
  for (const [z0, z1] of [[-33.8, -32.95], [-37.2, -35.4], [-41.6, -38.75]]) box(IN, M.brick, 24.95, 25.15, F, LOW, z0, z1, brickWall);
  for (const [z0, z1] of [[-35.4, -33.8], [-38.75, -37.2]]) box(IN, M.brick, 24.95, 25.15, F + 2.4, LOW, z0, z1, { shadow: false });
  // перегородка между рядами 2 и 3 — камень с обеих сторон
  box(IN, M.stoneTile, 25.15, 30.3, F, LOW, -36.4, -36.25, { collide: true, uv: 1.2, shadow: false });
  box(IN, M.stoneTile, 25.15, 29.65, F, F + 2.3, -32.97, -32.95, lining);
  box(IN, M.stoneTile, 25.15, 29.65, F, F + 2.3, -39.55, -39.53, lining);
  // ряды кабинок: [z ряда от, до, сторона прохода: −1 — проход севернее, +1 — южнее]
  const rows: Array<[number, number, 1 | -1]> = [[-33.8, -32.95, -1], [-36.25, -35.4, 1], [-37.2, -36.4, -1], [-39.55, -38.75, 1]];
  for (const [z0, z1, side] of rows) showerRow(z0, z1, side);
  // коврики-дорожки и свет коридоров
  box(IN, M.runner, 25.4, 30.1, F, F + 0.012, -35.0, -34.2, { shadow: false, uv: .59 });
  box(IN, M.runner, 25.4, 30.1, F, F + 0.012, -38.35, -37.6, { shadow: false, uv: .59 });
  for (const z of [-34.3, -34.9, -37.7, -38.25]) box(IN, M.led, 25.3, 30.0, LOW - 0.03, LOW, z - 0.025, z + 0.025, { shadow: false });
  for (const zc of [-34.6, -37.97]) for (const x of [26.0, 27.6, 29.2]) cyl(IN, M.white, 0.1, 0.012, x, LOW - 0.012, zc, 14);
  // матовые двери в конце коридоров — распахнуты в выплыв
  for (const zh of [-33.8, -37.2]) {
    box(IN, M.frosted, 30.5, 31.3, F + 0.05, F + 2.1, zh - 0.07, zh - 0.04, { shadow: false });
    box(IN, M.black, 30.5, 31.35, F + 2.1, F + 2.16, zh - 0.08, zh - 0.03, { shadow: false });
    box(IN, M.black, 31.3, 31.35, F, F + 2.1, zh - 0.08, zh - 0.03, { shadow: false });
  }

  // =====================================================================
  // ЗОНА 9 — выплыв
  // =====================================================================
  // западная стена (проёмы из душевых) и стенка у кафе
  for (const [z0, z1] of [[-33.8, -29.04], [-37.2, -35.4], [-41.6, -38.75]]) box(IN, M.concrete, 30.3, 30.5, F, HALL, z0, z1, { collide: true, shadow: false });
  for (const [z0, z1] of [[-35.4, -33.8], [-38.75, -37.2]]) box(IN, M.concrete, 30.3, 30.5, F + 2.4, HALL, z0, z1, { shadow: false });
  box(IN, M.concrete, 30.32, 30.5, F, HALL, -29.04, -26.07, { collide: true, shadow: false });
  shutDoor(IN, M.doorDark, -30.9, -30.0, 30.5, 30.54, 'z', M.wcSign, 'e');
  // стена к детской (проход ~2,5 м — у угла витражей)
  box(IN, M.concrete, 26.06, 31.6, F, HALL, NORTH, NORTH + 0.2, { collide: true, shadow: false });
  // ступени вниз в воду (4 по 0,21) и облицовка стенок приямка
  for (let k = 0; k < 4; k++) {
    box(IN, M.floor, SWIM.x0 + 0.5 * k, SWIM.x0 + 0.5 + 0.5 * k, 0, 0.84 - 0.21 * k, SWIM.z0, SWIM.z1, { collide: true, uv: 1.2, shadow: false });
  }
  box(IN, M.stoneTile, SWIM.x0, P1[0], 0, F, SWIM.z1 - 0.02, SWIM.z1, lining);
  box(IN, M.stoneTile, SWIM.x0, P2[0], 0, F, SWIM.z0, SWIM.z0 + 0.02, lining);
  // поручни: по краям и посередине (как на фото: «выход» и «вход» по разные стороны)
  for (const z of [-29.8, -31.4, -33.0]) {
    const top = (x: number, y: number) => new THREE.Vector3(x, y, z);
    const path = [top(33.95,F+.82),top(33.95,F+.902),top(34.0,F+.95),top(34.36,F+.95),
      top(34.44,F+.93),top(36.3,1.14),top(36.35,1.09),top(36.35,1.02)];
    IN.add(M.steel,handrail(path,[[top(33.95,F+.82),F],[top(35.15,1.68),.63],[top(36.35,1.02),.21]]),false,false);
    for(const [x,y] of [[33.95,F],[35.15,.63],[36.35,.21]]) {
      cyl(IN,M.steel,.082,.018,x,y+.002,z,16);
      cyl(IN,M.steel,.045,.045,x,y+.018,z,10);
    }
  }
  // таблички «ВЫХОД / ВХОД» и голубая волна на стекле над каналом (изнутри)
  const nIn = inwardNormal(C, D);
  const faceIn = Math.atan2(nIn[0], nIn[1]);
  for (const [t, mat] of [[0.72, M.exitSign], [0.28, M.entrySign]] as const) {
    const px = P1[0] + (P2[0] - P1[0]) * t + nIn[0] * 0.08;
    const pz = P1[1] + (P2[1] - P1[1]) * t + nIn[1] * 0.08;
    plane(IN, mat, 1.15, 0.52, px, LINTEL + 0.55, pz, faceIn);
  }
  {
    const len = Math.hypot(D[0] - C[0], D[1] - C[1]);
    plane(IN, M.wave, len, 0.22, (C[0] + D[0]) / 2 + nIn[0] * 0.07, LINTEL + 1.05, (C[1] + D[1]) / 2 + nIn[1] * 0.07, faceIn);
  }
  // гроздь подвесных трубок со светящимися концами
  for (let i = 0; i < 64; i++) {
    const cluster = i < 46;
    const a = r() * Math.PI * 2;
    const rad = cluster ? Math.sqrt(r()) * 2.0 : 0;
    const x = cluster ? 33.96 + Math.cos(a) * rad : 31.0 + r() * 3.2;
    const z = cluster ? -31.63 + Math.sin(a) * rad : -40.6 + r() * 11.6;
    if (!insideZone9(x, z)) continue;
    const len = cluster ? 0.4 + r() * 1.7 : 0.3 + r() * 0.6;
    cyl(IN,M.black,.007,len,x,HALL-len,z,5);
    cyl(IN,M.steel,.021,.085,x,HALL-len-.085,z,8);
    cyl(IN,M.glow,.017,.19,x,HALL-len-.275,z,8);
  }
  // вешалка с халатами и тапки
  // Slotted drainage either side of the mat, flush with the first step.
  for(const z of [-29.7,-33.1]) {
    box(IN,M.grille,31.76,34.4,F+.002,F+.008,z-.058,z+.058,{shadow:false});
    for(let i=0;i<60;i++) {
      const x=31.76+i*.044;
      box(IN,M.steel,x,x+.024,F+.008,F+.012,z-.056,z+.056,{shadow:false});
    }
  }
  const RX = 30.8; // ось вешалки
  for (const z of [-39.05, -41.25]) cyl(IN, M.steel, 0.025, 1.85, RX, F, z, 8);
  {
    const rail = new THREE.CylinderGeometry(0.02, 0.02, 2.3, 8).rotateX(Math.PI / 2);
    rail.translate(RX, F + 1.8, -40.15);
    IN.add(M.steel, rail, false, false);
  }
  box(IN, M.steel, RX - 0.25, RX + 0.25, F + 0.25, F + 0.28, -41.2, -39.1, { shadow: false });
  const robes = [0xe8b923, 0x1f8f8a, 0x2a5db0, 0xb8322e, 0x4a8f3a, 0xe8b923, 0x2a5db0, 0x1f8f8a];
  robes.forEach((col, k) => {
    const z = -39.3 - k * 0.26;
    const cloth=new THREE.PlaneGeometry(1,1,14,12),p=cloth.attributes.position,uv=cloth.attributes.uv;
    for(let i=0;i<p.count;i++) {
      const u=uv.getX(i)-.5,v=1-uv.getY(i);
      const fold=Math.cos(u*23+k+v*1.2);
      p.setXYZ(i,RX+u*(.04+Math.sqrt(v)*.36),F+1.81-v*(.86+.15*Math.sin(k))+.031*fold*v,
        z+.041*fold+.012*v*Math.cos(u*14));
    }
    cloth.computeVertexNormals();
    IN.add(M.linen,paint(cloth,col),false,false);
  });
  for (let k = 0; k < 7; k++) {
    const z = -39.25 - k * 0.28;
    const col = [0xf2f2f2, 0x3b74c4, 0xe66a2c, 0x2f2f33][k % 4];
    pbox(col, RX - 0.22, RX - 0.12, F + 0.28, F + 0.32, z - 0.13, z + 0.13);
    pbox(col, RX - 0.06, RX + 0.04, F + 0.28, F + 0.32, z - 0.13, z + 0.13);
  }
  addCol(RX - 0.3, RX + 0.3, F, F + 1.9, -41.35, -38.95);
  palm(33.9, -36.4);
  palm(31.25, -27.5);
  column(32.4, -32.6, HALL);
  column(33.2, -38.1, HALL);
  // спасательный круг на колонне и доски для плавания
  {
    const ring = paint(new THREE.TorusGeometry(0.3, 0.07, 8, 20).rotateY(Math.PI / 2), 0xd23a32);
    ring.translate(32.67, F + 1.5, -32.6);
    IN.add(M.painted, ring, false, false);
    for (let k = 0; k < 4; k++) pbox([0x2f8fd8, 0xf2c018, 0xe24b4b, 0x39b36b][k], 32.25 + k * 0.05, 32.29 + k * 0.05, F, F + 0.62, -32.05, -31.65);
  }
  // противоскользящие коврики
  box(IN, M.runner, 32.0, SWIM.x0, F, F + 0.012, -33.0, -29.8, { shadow: false, uv: .59 });
  box(IN, M.runner, 30.55, 33.2, F, F + 0.012, -35.25, -33.95, { shadow: false, uv: .59 });
  box(IN, M.runner, 30.55, 32.8, F, F + 0.012, -38.6, -37.35, { shadow: false, uv: .59 });

  // =====================================================================
  // ЗОНА 10 — кафе
  // =====================================================================
  // стеклянная перегородка к выплыву с распахнутой дверью
  {
    const a0: P2 = [30.32, -26.07];
    const len = Math.hypot(C[0] - a0[0], C[1] - a0[1]);
    const u: P2 = [(C[0] - a0[0]) / len, (C[1] - a0[1]) / len];
    const at = (s: number): P2 => [a0[0] + u[0] * s, a0[1] + u[1] * s];
    for (const [s0, s1] of [[0, 1.1], [3.1, len]]) {
      seg(IN, M.glassIn, at(s0), at(s1), F, HALL, 0.04, { collide: true, shadow: false });
      const n = Math.max(1, Math.round((s1 - s0) / 1.2));
      for (let k = 0; k <= n; k++) {
        const s = s0 + ((s1 - s0) * k) / n;
        seg(IN, M.frameBlack, at(s - 0.03), at(s + 0.03), F, HALL, 0.09, { shadow: false });
      }
      seg(IN, M.frameBlack, at(s0), at(s1), F + 2.5, F + 2.56, 0.08, { shadow: false });
    }
    seg(IN, M.frameBlack, at(1.1), at(3.1), F + 2.5, HALL, 0.09, { shadow: false });
    // створка распахнута в кафе
    const hinge = at(3.1);
    const tip: P2 = [hinge[0] + 0.38 * 1.4, hinge[1] + 0.925 * 1.4];
    seg(IN, M.glassIn, hinge, tip, F + 0.05, F + 2.45, 0.03, { shadow: false });
    seg(IN, M.frameBlack, hinge, tip, F + 2.42, F + 2.48, 0.05, { shadow: false });
    seg(IN, M.frameBlack, tip, [tip[0] + 0.04 * u[0], tip[1] + 0.04 * u[1]], F, F + 2.48, 0.06, { shadow: false });
  }
  // карман кафе у санузлов: бетонная стена с дверью «Хаммам» на лестницу
  box(IN, M.concrete, 24.76, 24.78, F, HALL, -29.04, -23.37, lining);
  shutDoor(IN, M.doorDark, -28.4, -27.3, 24.78, 24.82, 'z');
  plane(IN, M.hammam, 1.4, 0.7, 24.84, F + 2.85, -27.85, 'e');
  // линия раздачи и кухня за ней
  box(IN, M.black, 20.14, 20.74, F, F + 1.02, -22.9, -16.2, { collide: true, shadow: false });
  box(IN, M.tableWhite, 20.1, 20.8, F + 1.02, F + 1.08, -22.95, -16.15, { shadow: false });
  box(IN, M.glassIn, 20.4, 20.42, F + 1.08, F + 1.48, -22.7, -16.4, { shadow: false });
  box(IN, M.steel, 20.8, 20.86, F + 0.86, F + 0.9, -22.8, -16.3, { shadow: false });
  box(IN, M.kitchenTile, 18.64, 18.66, F, HALL, -23.37, -15.75, { uv: 1.2, shadow: false });
  box(IN, M.steel, 18.66, 19.35, F, F + 0.9, -22.0, -16.6, { collide: true, shadow: false });
  box(IN, M.black, 18.7, 19.3, F + 0.9, F + 0.94, -20.5, -18.5, { shadow: false });
  box(IN, M.steel, 18.66, 19.5, F + 2.05, F + 2.55, -20.7, -18.3, { shadow: false });
  box(IN, M.steel, 18.66, 19.4, F, F + 2.0, -23.2, -22.2, { collide: true, shadow: false });
  for (const z of [-17.8, -20.6]) plane(IN, M.tv, 1.3, 0.75, 18.68, F + 3.05, z, 'e');
  // холодильные витрины у моечной и зелень на стойке
  box(IN, M.black, 21.0, 22.4, F, F + 2.0, -23.37, -22.67, { collide: true, shadow: false });
  plane(IN, M.fridge, 1.3, 1.85, 21.7, F + 1.0, -22.665, 's');
  box(IN, M.pot, 20.2, 20.7, F + 1.08, F + 1.3, -17.6, -16.4, { shadow: false });
  for (let k = 0; k < 9; k++) {
    const g = new THREE.ConeGeometry(0.09, 0.45 + r() * 0.25, 5);
    g.translate(20.3 + r() * 0.3, F + 1.5, -17.5 + k * 0.13);
    IN.add(M.plant, g, false, false);
  }
  // колонны (бетон) — по плану
  for (const [x, z] of [[29.69, -19.67], [24.58, -21.7], [29.69, -23.48], [26.06, -23.48], [35.06, -23.48], [34.88, -26.7], [29.69, -26.63], [26.06, -26.63]]) {
    column(x, z, HALL, 0.225);
  }
  // столы: квадратные вдоль витража, круглые в зале, высокий в центре
  {
    const len = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const d: P2 = [(B[0] - A[0]) / len, (B[1] - A[1]) / len];
    const n = inwardNormal(A, B);
    for (const s of [2.0, 7.6, 10.4, 15.6]) {
      const cx = A[0] + d[0] * s + n[0] * 1.25;
      const cz = A[1] + d[1] * s + n[1] * 1.25;
      const ang = Math.atan2(n[0], n[1]);
      loose.push({kind:'cafeTable',x:cx,y:F,z:cz,yaw:ang});
      for (const sgn of [-1, 1]) {
        const px = cx + d[0] * 0.62 * sgn;
        const pz = cz + d[1] * 0.62 * sgn;
        chair(px, pz, Math.atan2(-d[0] * sgn, -d[1] * sgn));
      }
    }
    // у стола (37,0; −27,8) стулья — с открытой стороны: южный упирался спинкой в
    // перегородку выплыва (с 06.12.2026 стулья подвижные и в стенах стоять не могут)
    const rounds: Array<[number, number, number[]]> = [
      [22.5, -17.6, [0, 120, 240]], [22.5, -20.4, [0, 120, 240]], [28.0, -24.9, [30, 150, 270]],
      [37.0, -27.8, [30, 100, 170]], [27.2, -22.8, [30, 150, 270]],
    ];
    for (const [cx, cz, angles] of rounds) {
      loose.push({kind:'roundTable',x:cx,y:F,z:cz,yaw:0});
      for (const deg of angles) {
        const a = (deg * Math.PI) / 180;
        const px = cx + Math.cos(a) * 0.74;
        const pz = cz + Math.sin(a) * 0.74;
        chair(px, pz, Math.atan2(cx - px, cz - pz));
      }
    }
    // высокий стол с барными стульями
    loose.push({kind:'barTable',x:26.6,y:F,z:-20.4,yaw:0});
    // барные табуреты — подвижные (LooseProps.ts)
    for (const x of [25.7, 26.6, 27.5]) for (const z of [-19.6, -21.2]) loose.push({ kind: 'barStool', x, y: F, z, yaw: 0 });
    // бирюзовые полотна под потолком, золотые «рыбы» из проволоки, чёрные трубки-светильники
    for (const [cx, cz, w] of [[22.9, -19.0, 3.2], [26.2, -19.3, 4.2], [30.4, -22.5, 4.4], [34.6, -25.3, 3.8]] as Array<[number, number, number]>) {
      drape(cx, cz, w, Math.atan2(d[0], d[1]) + Math.PI / 2);
    }
    for (let k=0;k<8;k++) {
      const s=1.5+k*2.08, off=k%2 ? 3.78 : 2.45;
      const x=A[0]+d[0]*s+n[0]*off,z=A[1]+d[1]*s+n[1]*off;
      if(insideCafe(x,z)) wireFish(x,HALL-1.42-.37*r(),z,.8+r()*.36,
        (k%2 ? 1.65 : -.75)+.68*r(),k);
    }
    for (let k = 0; k < 16; k++) {
      const s = 1.0 + (k % 8) * 2.2 + (k >= 8 ? 1.1 : 0);
      const off = k >= 8 ? 6.3 : 3.9;
      const x = A[0] + d[0] * s + n[0] * off;
      const z = A[1] + d[1] * s + n[1] * off;
      if (!insideCafe(x, z)) continue;
      const len2 = 1.15 + r()*.72, socket = HALL-len2;
      cyl(IN,M.black,.009,len2-.32,x,socket+.32,z,6);
      cyl(IN,M.black,.059,.36,x,socket,z,14);
      cyl(IN,M.black,.072,.045,x,HALL-.045,z,12);
      cyl(IN,M.glow,.05,.016,x,socket-.01,z,14);
    }
    // вентиляционный короб вдоль витража
    const duct = new THREE.CylinderGeometry(0.32, 0.32, len - 1.5, 16).rotateZ(Math.PI / 2);
    duct.rotateY(-Math.atan2(d[1], d[0]));
    duct.translate(A[0] + d[0] * (len / 2) + n[0] * 0.95, HALL - 0.5, A[1] + d[1] * (len / 2) + n[1] * 0.95);
    IN.add(M.duct, duct, false, false);
  }

  // =====================================================================
  // ЗОНА 8 — детская
  // =====================================================================
  // стеклянная игровая у западной стены
  {
    const x0 = 26.26, x1 = 30.9, z0 = -47.6, z1 = -44.0;
    box(IN, M.kidsFloor, x0, x1, F + 0.004, F + 0.02, z0, z1, { uv: 2, shadow: false });
    plane(IN, M.mural, z1 - z0, 3.1, x0 + 0.03, F + 1.6, (z0 + z1) / 2, 'e');
    box(IN, M.white, x0, x1, F, F + 3.45, z0 - 0.1, z0, { collide: true, shadow: false });
    // Preserve the 3+2 bays and pane order. A broken lower panel leaves room to walk through.
    const glazing = (east: boolean, start: number, end: number, bays: number) => {
      const strip = (m:THREE.Material,a:number,b:number,lo:number,hi:number,t:number,collide=false) => {
        if(east) box(IN,m,x1-t,x1+t,F+lo,F+hi,a,b,{collide,shadow:false});
        else box(IN,m,a,b,F+lo,F+hi,z1-t,z1+t,{collide,shadow:false});
      };
      for(let j=0;j<bays;j++) {
        const a=start+(end-start)*j/bays, b=start+(end-start)*(j+1)/bays;
        strip(M.glassIn,a,b,0,2.31,.02,true);
        strip(M.glassIn,a,b,2.31,3.2,.02,true);
        strip(M.frameBlack,a-.033,a+.033,0,3.2,.052);
        strip(M.frameBlack,a,b,2.277,2.343,.052);
        strip(M.frameBlack,a,b,0,.048,.052);
      }
    };
    glazing(false,x0,x1,3);
    glazing(true,z0,z1,2);
    box(IN,M.frameBlack,x1-.052,x1+.052,F,F+3.2,z1-.052,z1+.052,{shadow:false});
    box(IN, M.black, x0, x1 + 0.05, F + 3.2, F + 3.45, z1 - 0.05, z1 + 0.05, { shadow: false });
    box(IN, M.black, x1 - 0.05, x1 + 0.05, F + 3.2, F + 3.45, z0, z1, { shadow: false });
    box(IN, M.ceilDark, x0, x1, F + 3.4, F + 3.45, z0, z1, { shadow: false });
    // Pulls attach to the central mullion rather than hanging on a destroyed pane.
    const seam = (z0+z1)/2;
    for (const z of [seam-.071,seam+.071]) {
      cyl(IN,M.steel,.014,.84,x1+.102,F+.85,z,10);
      for(const y of [.89,1.65]) box(IN,M.steel,x1+.046,x1+.11,F+y,F+y+.022,
        Math.min(z,seam)-.012,Math.max(z,seam)+.012,{shadow:false});
    }
    addCol(x0,26.65,F,F+1.25,-47.4,-46);
    for(const [x,z] of [[27.6,-45.3],[29.5,-46.4]]) addCol(x-.4,x+.4,F,F+.54,z-.3,z+.3);
    // столики, стульчики, стеллаж с игрушками, бумажные фонарики
    for (const [tx, tz, col] of [[27.6, -45.3, 0xf2c018], [29.5, -46.4, 0x39b36b]] as Array<[number, number, number]>) {
      pbox(col, tx - 0.4, tx + 0.4, F + 0.5, F + 0.54, tz - 0.3, tz + 0.3);
      pbox(0xf4f4f4, tx - 0.04, tx + 0.04, F, F + 0.5, tz - 0.04, tz + 0.04);
      for (const [dx, dz, cc] of [[-0.6, 0, 0xe24b4b], [0.6, 0, 0x2f8fd8], [0, 0.55, 0xe66a2c]] as Array<[number, number, number]>) {
        pbox(cc, tx + dx - 0.16, tx + dx + 0.16, F + 0.28, F + 0.32, tz + dz - 0.16, tz + dz + 0.16);
        pbox(cc, tx + dx - 0.03, tx + dx + 0.03, F, F + 0.28, tz + dz - 0.03, tz + dz + 0.03);
      }
    }
    for (let k = 0; k < 4; k++) pbox(0xf4f4f4, 26.3, 26.65, F + 0.4 * k, F + 0.4 * k + 0.03, -47.4, -46.0);
    for (let k = 0; k < 10; k++) {
      const col = [0xe24b4b, 0x2f8fd8, 0xf2c018, 0x39b36b, 0xa064d0][k % 5];
      pbox(col, 26.32, 26.6, F + 0.03 + 0.4 * (k % 3), F + 0.2 + 0.4 * (k % 3), -47.3 + (k % 4) * 0.33, -47.1 + (k % 4) * 0.33);
    }
    for (const [lx, lz] of [[27.4, -45.0], [28.9, -46.6], [29.9, -44.9], [27.8, -46.9]]) {
      const s = new THREE.SphereGeometry(.24,20,28);
      const points=s.attributes.position;
      for(let i=0;i<points.count;i++) {
        const radial=1+.026*Math.cos(s.attributes.uv.getY(i)*Math.PI*28);
        points.setXYZ(i,points.getX(i)*radial,points.getY(i),points.getZ(i)*radial);
      }
      s.computeVertexNormals();
      s.translate(lx,F+2.75,lz);
      IN.add(M.lantern, s, false, false);
      cyl(IN, M.black, 0.004, 0.45, lx, F + 2.97, lz, 4);
    }
  }
  box(IN, M.wallLight, 26.26, 26.28, F, F + 3.45, -44.0, NORTH, lining);
  box(IN, M.wallLight, 26.26, 26.28, F + 3.45, HALL, -47.7, NORTH, lining);
  {
    const n = inwardNormal(I, J);
    const off = 0.14;
    seg(IN, M.wallLight, [I[0] + n[0] * off, I[1] + n[1] * off], [J[0] + n[0] * off, J[1] + n[1] * off], F, HALL, 0.01, { shadow: false });
  }
  box(IN, M.wallLight, 26.06, 31.6, F, HALL, NORTH - 0.02, NORTH, lining);
  column(30.92,-43.98,HALL,.12);
  column(39.5, -42.6, HALL);
  column(37.7, -47.0, HALL);
  // стойка «Ваши фото здесь», белый шкаф за ней, табличка «Хаммам» на стене
  {
    const len = Math.hypot(I[0] - J[0], I[1] - J[1]);
    const d: P2 = [(I[0] - J[0]) / len, (I[1] - J[1]) / len];
    const n = inwardNormal(I, J);
    const ang = Math.atan2(n[0], n[1]);
    const q: P2 = [J[0] + d[0] * 6.5 + n[0] * 1.3, J[1] + d[1] * 6.5 + n[1] * 1.3];
    part(IN, M.blue, 2.6, 1.1, 0.6, 0, F + 0.55, 0, q[0], q[1], ang);
    part(IN, M.tableWhite, 2.72, 0.04, 0.7, 0, F + 1.12, 0, q[0], q[1], ang);
    plane(IN, M.photo, 2.5, 0.95, q[0] + n[0] * 0.305, F + 0.55, q[1] + n[1] * 0.305, ang);
    part(IN, M.white, 0.9, 1.4, 0.6, 0.6, F + 0.7, -0.8, q[0], q[1], ang);
    part(IN, M.black, 0.5, 0.03, 0.35, -0.6, F + 1.155, 0, q[0], q[1], ang);
    addCol(q[0] - 1.4, q[0] + 1.4, F, F + 1.14, q[1] - 0.85, q[1] + 0.85);
    const w0: P2 = [J[0] + d[0] * 6.4 + n[0] * 0.14, J[1] + d[1] * 6.4 + n[1] * 0.14];
    plane(IN, M.grayPanel, 4.2, 2.8, w0[0], F + 1.4, w0[1], ang);
    const w1: P2 = [J[0] + d[0] * 9.2 + n[0] * 0.15, J[1] + d[1] * 9.2 + n[1] * 0.15];
    plane(IN, M.hammam, 1.6, 0.8, w1[0], F + 2.1, w1[1], ang);
  }
  // белые стулья вдоль витража (как на фото холла детской), колонна витража — без стула;
  // с 06.12.2026 подвижные (LooseProps.ts) — сплошной коллайдер ряда убран
  {
    const len = Math.hypot(I[0] - H[0], I[1] - H[1]);
    const d: P2 = [(I[0] - H[0]) / len, (I[1] - H[1]) / len];
    const n = inwardNormal(H, I);
    const ang = Math.atan2(n[0], n[1]);
    // 0,75 м от стекла (было 0,55): коллайдер косого витража — «лесенка» боксов толщиной
    // 0,4 м и выступает внутрь до ~0,43 м, спинка подвижного стула оказывалась в нём
    for (let s = 0.9; s < 9.6; s += 0.62) {
      if (s > 4.6 && s < 5.9) continue;
      loose.push({ kind: 'whiteChair', x: H[0] + d[0] * s + n[0] * 0.75, y: F, z: H[1] + d[1] * s + n[1] * 0.75, yaw: ang });
    }
    seg(IN, M.grille, [H[0] + n[0] * 0.18, H[1] + n[1] * 0.18], [I[0] + n[0] * 0.18, I[1] + n[1] * 0.18], F, F + 0.006, 0.26, { shadow: false });
  }
  // белый стол у входа в холл и жёлтый знак «Осторожно, скользкий пол»
  // Leave a clear aisle between the playroom column and the reception table.
  box(IN,M.tableWhite,33.4,34.8,F+.72,F+.76,-44.6,-43.9,{shadow:false});
  for (const x of [33.45,34.75]) for(const z of [-44.55,-43.95])
    box(IN,M.black,x-.02,x+.02,F,F+.72,z-.02,z+.02,{shadow:false});
  addCol(33.4,34.8,F,F+.76,-44.6,-43.9);
  // знак — подвижный (LooseProps.ts) и «домиком»: раньше створки сходились внизу (буквой V)
  loose.push({ kind: 'wetSign', x: 35.2, y: F, z: -46.0, yaw: 0.35 });

  S.flush(shell, null, raycast, true);
  IN.flush(inside, MAIN_ONLY_LAYER, raycast, false);
  return { shell, inside, colliders, raycastTargets: raycast, loose };

  // ---------------------------------------------------------------------
  // составные элементы
  // ---------------------------------------------------------------------

  /**
   * Витраж по отрезку a→b: стекло F..top, импосты через ~1,5 м, ригель, фриз до кровли.
   * doors — участки [s0, s1] (м от a) с дверными рамами; open — проём над каналом выплыва:
   * ниже притолоки нет ни стекла, ни коллайдера (только полоски-«шторка»).
   */
  function glazing(a: P2, c: P2, top: number, doors: Array<[number, number]> = [], open = false): void {
    const len = Math.hypot(c[0] - a[0], c[1] - a[1]);
    const u: P2 = [(c[0] - a[0]) / len, (c[1] - a[1]) / len];
    const at = (s: number): P2 => [a[0] + u[0] * s, a[1] + u[1] * s];
    const bottom = open ? LINTEL + 0.22 : F;
    seg(S, M.glass, a, c, bottom, top, 0.04, { solid: true, shadow: false });
    const n = Math.max(1, Math.round(len / 1.5));
    for (let k = 0; k <= n; k++) {
      const s = (len * k) / n;
      seg(S, M.frameBlack, at(Math.max(0, s - 0.035)), at(Math.min(len, s + 0.035)), bottom, top, 0.14, { shadow: false });
    }
    seg(S, M.frameBlack, a, c, F + 3.0, F + 3.07, 0.12, { shadow: false });
    seg(S, M.frameBlack, a, c, top - 0.08, top, 0.12, { shadow: false });
    seg(S, M.fascia, a, c, top, SHELL, 0.3, { uv: 2 });
    if (open) {
      seg(S, M.fascia, a, c, LINTEL, LINTEL + 0.22, 0.34);
      // полоски ПВХ-шторки над водой: игрок и зомби проходят насквозь
      const strips = Math.round(len / 0.19);
      for (let k = 0; k < strips; k++) {
        const s0 = (len * k) / strips;
        seg(S, M.flaps, at(s0 + 0.01), at(s0 + len / strips + 0.02), 0.45, LINTEL, 0.01, { shadow: false });
      }
      segCollide(a, c, LINTEL, SHELL, 0.4);
    } else {
      seg(S, M.frameBlack, a, c, F, F + 0.08, 0.12);
      segCollide(a, c, 0, SHELL, 0.4, 1);
    }
    for (const [s0, s1] of doors) {
      for (const s of [s0, s1]) seg(S, M.frameBlack, at(s - 0.05), at(s + 0.05), F, F + 2.45, 0.16);
      seg(S, M.frameBlack, at(s0), at(s1), F + 2.4, F + 2.5, 0.16);
      const nIn2 = inwardNormal(a, c);
      for (const sgn of [-1, 1]) {
        const hp = at(s1 - 0.16);
        cyl(S, M.steelS, 0.016, 0.9, hp[0] + nIn2[0] * 0.07 * sgn, F + 0.75, hp[1] + nIn2[1] * 0.07 * sgn, 6);
      }
    }
  }

  /** Окно-полоса под потолком (вдоль x или z) со стеклом и рамой. */
  function stripWindow(a0: number, a1: number, y0: number, y1: number, c: number, axis: 'x' | 'z'): void {
    const bx = (p0: number, p1: number, q0: number, q1: number, ya: number, yb: number, mat: THREE.Material, solid = false) => {
      if (axis === 'x') box(S, mat, p0, p1, ya, yb, c + q0, c + q1, { solid, shadow: false });
      else box(S, mat, c + q0, c + q1, ya, yb, p0, p1, { solid, shadow: false });
    };
    bx(a0, a1, -0.02, 0.02, y0, y1, M.glass, true);
    bx(a0, a1, -0.06, 0.06, y0, y0 + 0.06, M.frameBlack);
    bx(a0, a1, -0.06, 0.06, y1 - 0.06, y1, M.frameBlack);
    const n = Math.max(1, Math.round((a1 - a0) / 1.0));
    for (let k = 0; k <= n; k++) {
      const p = a0 + ((a1 - a0) * k) / n;
      bx(p - 0.03, p + 0.03, -0.06, 0.06, y0, y1, M.frameBlack);
    }
  }

  /**
   * Закрытая дверь на стене: полотно p0..p1 вдоль оси axis, толщина q0..q1 (q0 < q1), ручка;
   * табличка над дверью (sign) — на стороне face.
   */
  function shutDoor(b: Batch, mat: THREE.Material, p0: number, p1: number, q0: number, q1: number, axis: 'x' | 'z', sign?: THREE.Material, face?: 's' | 'n' | 'e' | 'w'): void {
    const top = F + 2.3;
    if (axis === 'x') {
      box(b, mat, p0, p1, F, top, q0, q1, { shadow: false });
      box(b, M.steelS, p1 - 0.2, p1 - 0.12, F + 0.95, F + 1.0, q0 - 0.04, q1 + 0.04, { shadow: false });
    } else {
      box(b, mat, q0, q1, F, top, p0, p1, { shadow: false });
      box(b, M.steelS, q0 - 0.04, q1 + 0.04, F + 0.95, F + 1.0, p1 - 0.2, p1 - 0.12, { shadow: false });
    }
    if (sign && face) {
      const c = (p0 + p1) / 2;
      const off = face === 's' || face === 'e' ? q1 + 0.01 : q0 - 0.01;
      if (axis === 'x') plane(b, sign, 0.3, 0.3, c, top + 0.3, off, face);
      else plane(b, sign, 0.3, 0.3, off, top + 0.3, c, face);
    }
  }

  /**
   * Шкафчики из светлого дуба: дверцы 0,4 м в два яруса, чёрные замки; face — куда смотрят
   * дверцы (ns/ew — двусторонний ряд). UV: фасад — дверцы, торцы и крышка — гладкий дуб.
   */
  function lockers(x0: number, x1: number, z0: number, z1: number, face: 'n' | 's' | 'e' | 'w' | 'ns' | 'ew'): void {
    const alongX = face.includes('n') || face.includes('s');
    const length = alongX ? x1 - x0 : z1 - z0, depth = alongX ? z1 - z0 : x1 - x0;
    const count = Math.max(1, Math.round(length / .4)), pitch = length / count;
    const g = new THREE.BoxGeometry(x1 - x0, LOCKER_H, z1 - z0);
    g.translate((x0 + x1) / 2, F + LOCKER_H / 2, (z0 + z1) / 2);
    const pos = g.attributes.position;
    const nor = g.attributes.normal;
    const uv = g.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const nx = nor.getX(i);
      const ny = nor.getY(i);
      const nz = nor.getZ(i);
      const front =
        (nz < -0.5 && (face === 'n' || face === 'ns')) || (nz > 0.5 && (face === 's' || face === 'ns')) ||
        (nx > 0.5 && (face === 'e' || face === 'ew')) || (nx < -0.5 && (face === 'w' || face === 'ew'));
      const along = nx > .5 ? z1-pos.getZ(i) : nx < -.5 ? pos.getZ(i)-z0 :
        nz > .5 ? pos.getX(i)-x0 : x1-pos.getX(i);
      if (front && Math.abs(ny) < .5) uv.setXY(i, along / (4*pitch), .96*(pos.getY(i)-F)/LOCKER_H);
      else uv.setXY(i, along / 1.6, .985);
    }
    IN.add(M.locker, g, true, false);
    // Each face starts on a full door. Both banks share one transparent number atlas.
    for (const side of face) {
      const yaw = side === 'n' ? Math.PI : side === 's' ? 0 : side === 'e' ? Math.PI/2 : -Math.PI/2;
      const place = (part: THREE.BufferGeometry, u: number, y: number, offset: number) =>
        part.translate(u, y, depth/2 + offset).rotateY(yaw).translate((x0+x1)/2, 0, (z0+z1)/2);
      for (let col = 0; col < count; col++) for (let row = 0; row < 2; row++) {
        const id = nextLocker++, u = (col+.5)*pitch-length/2;
        const label = new THREE.PlaneGeometry(.097,.0485), uv = label.attributes.uv;
        for (let i=0; i<uv.count; i++) uv.setXY(i, (id%16+uv.getX(i))/16, 1-(Math.floor(id/16)+1-uv.getY(i))/32);
        IN.add(M.numbers, place(label, u+pitch*.28, F+LOCKER_H*(1-row*.5)-.063,.004), false, false);
        const y = F + LOCKER_H/2 + (row ? -.086 : .086);
        IN.add(M.black, place(new THREE.BoxGeometry(.046,.089,.018), u-pitch*.35,y,.009), false,false);
        IN.add(M.steel, place(new THREE.PlaneGeometry(.026,.012), u-pitch*.35,y+.017,.019), false,false);
      }
    }
    addCol(x0, x1, F, F + LOCKER_H, z0, z1);
  }

  /** Чёрная скамья с рейками на стальной раме (рейки поперёк длины). */
  function bench(x0: number, x1: number, z0: number, z1: number): void {
    const alongX = x1 - x0 >= z1 - z0;
    const length = alongX ? x1-x0 : z1-z0, slots = Math.round(length/.069);
    for (let i=0; i<slots; i++) {
      const lo = length*i/slots, hi = lo + length/slots - .014;
      if (alongX) box(IN,M.black,x0+lo,x0+hi,F+.4,F+.45,z0,z1,{shadow:false});
      else box(IN,M.black,x0,x1,F+.4,F+.45,z0+lo,z0+hi,{shadow:false});
    }
    for (const edge of alongX ? [z0+.04,z1-.04] : [x0+.04,x1-.04]) {
      if (alongX) box(IN,M.black,x0+.04,x1-.04,F+.36,F+.4,edge-.02,edge+.02,{shadow:false});
      else box(IN,M.black,edge-.02,edge+.02,F+.36,F+.4,z0+.04,z1-.04,{shadow:false});
    }
    const ends = alongX ? [x0 + 0.08, x1 - 0.08] : [z0 + 0.08, z1 - 0.08];
    for (const e of ends) {
      if (alongX) {
        box(IN, M.black, e - 0.025, e + 0.025, F, F + 0.4, z0 + 0.02, z0 + 0.06, { shadow: false });
        box(IN, M.black, e - 0.025, e + 0.025, F, F + 0.4, z1 - 0.06, z1 - 0.02, { shadow: false });
        box(IN, M.black, e - 0.025, e + 0.025, F + 0.02, F + 0.06, z0 + 0.02, z1 - 0.02, { shadow: false });
      } else {
        box(IN, M.black, x0 + 0.02, x0 + 0.06, F, F + 0.4, e - 0.025, e + 0.025, { shadow: false });
        box(IN, M.black, x1 - 0.06, x1 - 0.02, F, F + 0.4, e - 0.025, e + 0.025, { shadow: false });
        box(IN, M.black, x0 + 0.02, x1 - 0.02, F + 0.02, F + 0.06, e - 0.025, e + 0.025, { shadow: false });
      }
    }
    addCol(x0, x1, F, F + 0.45, z0, z1);
  }

  function column(x: number, z: number, top: number, half = 0.2): void {
    box(IN, M.concrete, x - half, x + half, F, top, z - half, z + half, { collide: true, shadow: false });
  }

  /** Потолок раздевалки: серебристый воздуховод вдоль x, светодиодные линии, таблички «нумерация шкафов». */
  function ceilingKit(x0: number, x1: number, zDuct: number, signsX: number[], ledOff = 1.3): void {
    const duct = new THREE.CylinderGeometry(0.22, 0.22, x1 - x0, 14).rotateZ(Math.PI / 2);
    duct.translate((x0 + x1) / 2, LOW - 0.38, zDuct);
    IN.add(M.duct, duct, false, false);
    for(let x=x0+.62;x<x1;x+=1.46) {
      const band=new THREE.CylinderGeometry(.229,.229,.042,14,1,true).rotateZ(Math.PI/2);
      IN.add(M.steel,band.translate(x,LOW-.38,zDuct),false,false);
      cyl(IN,M.black,.011,.16,x,LOW-.16,zDuct,6);
    }
    for (const dz of [-ledOff, ledOff]) box(IN, M.led, x0, x1, LOW - 0.03, LOW, zDuct + dz - 0.025, zDuct + dz + 0.025, { shadow: false });
    for (const sx of signsX) {
      box(IN, M.lockerSign, sx - 0.6, sx + 0.6, F + 2.42, F + 2.66, zDuct - 0.6 - 0.015, zDuct - 0.6 + 0.015, { shadow: false });
      for (const dx of [-0.5, 0.5]) cyl(IN, M.black, 0.004, LOW - (F + 2.66), sx + dx, F + 2.66, zDuct - 0.6, 4);
    }
  }

  /** Ряд душевых кабинок: перегородки, шторки, штанга, лейка, смеситель, дозатор. */
  function showerRow(z0: number, z1: number, side: 1 | -1): void {
    const openZ = side < 0 ? z0 : z1;          // край у прохода
    const backZ = side < 0 ? z1 : z0;          // задняя стена
    const inward = side;                       // знак по z: от задней стены к проходу
    for (let k = 0; k <= 5; k++) {
      const x = 25.15 + 0.9 * k;
      box(IN, M.partition, x - 0.025, x + 0.025, F, F + 2.05, z0, z1, { shadow: false });
    }
    box(IN, M.partition, 29.65, 30.3, F, F + 2.05, z0, z1, { shadow: false });
    addCol(25.15, 30.3, F, F + 2.05, z0, z1);
    const rail = new THREE.CylinderGeometry(0.015, 0.015, 4.5, 8).rotateZ(Math.PI / 2);
    rail.translate(27.4, F + 2.05, openZ - inward * 0.04);
    IN.add(M.steel, rail, false, false);
    for (let k = 0; k < 5; k++) {
      const xc = 25.6 + 0.9 * k;
      const w = .44 + .24 * (.5+.5*Math.sin(11*k+z0)), railZ = openZ-inward*.04;
      const cx = k % 2 ? xc+.405-w/2 : xc-.405+w/2;
      const g = new THREE.PlaneGeometry(w,1.9,40,8), p = g.attributes.position;
      for(let i=0; i<p.count; i++) {
        const u = g.attributes.uv.getX(i), v = 1-g.attributes.uv.getY(i);
        const fold = Math.sin(10*Math.PI*u+.49*v*Math.cos(u*6+k));
        p.setXYZ(i, (u-.5)*w*(.92+.11*v)+.012*v*Math.sin(k+4*v),
          2.013-1.91*v+(.013*fold+.008*Math.cos(u*13))*v*v,
          (.028+.018*v)*fold+.018*v*Math.sin(v*4+k));
      }
      g.computeVertexNormals();
      IN.add(M.curtain,g.translate(cx,F,railZ),false,false);
      for(let ring=0;ring<=5;ring++) {
        const hoop = new THREE.TorusGeometry(.04,.005,5,12).rotateY(Math.PI/2);
        IN.add(M.steel,hoop.translate(cx+(ring/5-.5)*w*.92,F+2.027,railZ),false,false);
      }
      const drainZ = backZ+inward*.12;
      box(IN,M.grille,xc-.35,xc+.35,F+.001,F+.007,drainZ-.028,drainZ+.028,{shadow:false});
      for(const dz of [-.025,.025]) box(IN,M.steel,xc-.35,xc+.35,F+.006,F+.009,
        drainZ+dz-.004,drainZ+dz+.004,{shadow:false});
      // лейка-«тропический душ», смеситель и дозатор на задней стене
      box(IN, M.steel, xc - 0.12, xc + 0.12, F + 2.12, F + 2.135, backZ + inward * 0.18, backZ + inward * 0.42, { shadow: false });
      box(IN, M.steel, xc - 0.012, xc + 0.012, F + 2.135, F + 2.2, backZ + inward * 0.02, backZ + inward * 0.3, { shadow: false });
      box(IN, M.steel, xc - 0.04, xc + 0.04, F + 1.06, F + 1.14, backZ + inward * 0.02, backZ + inward * 0.08, { shadow: false });
      box(IN, M.black, xc + 0.18, xc + 0.28, F + 1.35, F + 1.53, backZ + inward * 0.02, backZ + inward * 0.1, { shadow: false });
    }
  }

  /** Тёмный «пластиковый» стул в кафе; ang — куда смотрит сидящий. С 06.12.2026 подвижный (LooseProps.ts). */
  function chair(cx: number, cz: number, ang: number): void {
    loose.push({ kind: 'cafeChair', x: cx, y: F, z: cz, yaw: ang });
  }

  /** Пальма в кадке: ствол и веер листьев. */
  function palm(x: number, z: number): void {
    cyl(IN, M.pot, 0.28, 0.5, x, F, z, 14);
    cyl(IN, M.trunk, 0.045, 1.05, x, F + 0.5, z, 6);
    for (let k = 0; k < 10; k++) {
      const g = new THREE.PlaneGeometry(0.2, 1.05, 1, 4);
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) p.setZ(i, -Math.pow((p.getY(i) + 0.525) / 1.05, 2) * 0.35);
      g.translate(0, 0.525, 0);
      g.rotateX(0.75 + (k % 3) * 0.25);
      g.rotateY((k / 10) * Math.PI * 2 + r() * 0.3);
      g.translate(x, F + 1.5, z);
      IN.add(M.plant, g, false, false);
    }
    addCol(x - 0.3, x + 0.3, F, F + 1.5, z - 0.3, z + 0.3);
  }

  // Three pleated translucent ribbons share a material and are sewn to the ceiling.
  function drape(cx:number,cz:number,width:number,ang:number) {
    const ph = r()*6;
    for (let layer=-1;layer<=1;layer++) {
      const g=new THREE.PlaneGeometry(width,1,72,8);
      const pos=g.attributes.position,uv=g.attributes.uv;
      for(let i=0;i<pos.count;i++) {
        const u=uv.getX(i),v=1-uv.getY(i),x=width*(u-.5);
        const fold=Math.sin(u*115+v*.45), curl=Math.sin(x*1.65+ph+layer*.58);
        const drop=1.1+.25*Math.sin(x*2.2+ph)+.23*(1-Math.abs(layer))+.14*curl;
        pos.setXYZ(i,x,-v*drop,layer*.58+curl*(.37+v*.13)+fold*.025+v*v*.084);
      }
      g.computeVertexNormals();
      IN.add(M.teal,g.rotateY(ang).translate(cx,HALL-.006,cz),false,false);
    }
  }

  // Brass ribs curve around a hollow body. The trailing fins bend away from its axis.
  function wireFish(x:number,y:number,z:number,size:number,yaw:number,k:number) {
    const wire = (points: THREE.Vector3[], radius=.006, closed=false) => {
      const curve=new THREE.CatmullRomCurve3(points,closed);
      const geo=new THREE.TubeGeometry(curve,closed?14:12,radius,4,closed);
      geo.scale(size,size,size).rotateZ(.14*Math.sin(k*7.4)).rotateY(yaw).translate(x,y,z);
      IN.add(M.fish,geo,false,false);
    };
    const body = (u:number,theta:number) => {
      const r=.208*Math.pow(Math.sin(Math.PI*u),.8)*(1.36-u*.74);
      return new THREE.Vector3(u-.55,r*Math.cos(theta)+.061*u*u,r*Math.sin(theta)*.64+.092*Math.sin(u*4.4));
    };
    for(let i=0;i<10;i++)
      wire(Array.from({length:10},(_,j)=>body(j/9,i*Math.PI/5)));
    for(const t of [.18,.39,.61,.8])
      wire(Array.from({length:12},(_,j)=>body(t,j*Math.PI/6)),.005,true);
    for(const dir of [-1,1]) {
      const tail=new THREE.Vector3(.83,.054+dir*.27,-.015);
      wire([body(1,0),new THREE.Vector3(.62,.06+dir*.08,-.13),tail,
        new THREE.Vector3(.7,.058+dir*.065,-.076),body(1,0)]);
      wire([body(.29,dir*1.5),new THREE.Vector3(-.12,-.16,.22*dir),
        new THREE.Vector3(.2,-.26,.26*dir),body(.57,dir*2.25)]);
    }
    cyl(IN,M.black,.004,HALL-y,x,y,z,4);
  }
}

/** Нормаль к отрезку контура a→b, смотрящая внутрь крыла. */
function inwardNormal(a: P2, b: P2): P2 {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const n: P2 = [-(b[1] - a[1]) / len, (b[0] - a[0]) / len];
  const mx = (a[0] + b[0]) / 2;
  const mz = (a[1] + b[1]) / 2;
  return pointInPoly(mx + n[0] * 0.3, mz + n[1] * 0.3, OUTLINE) ? n : [-n[0], -n[1]];
}

function pointInPoly(x: number, z: number, poly: P2[]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i];
    const [xj, zj] = poly[j];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}

const ZONE9: P2[] = [[30.5, -26.15], C, D, E, G, [31.6, NORTH + 0.2], [30.5, NORTH + 0.2]];
const CAFE: P2[] = [[20.8, -15.75], A, B, C, [30.32, -26.07], [30.32, -29.04], [24.78, -29.04], [24.78, -23.37], [20.8, -23.37]];
function insideZone9(x: number, z: number): boolean {
  return pointInPoly(x, z, ZONE9);
}
function insideCafe(x: number, z: number): boolean {
  return pointInPoly(x, z, CAFE);
}

/**
 * Пол по многоугольнику — коллайдерами-полосами (сканирование по z с шагом step);
 * соседние полосы с одинаковыми границами склеиваются в один бокс.
 */
function scanStrips(poly: P2[], y0: number, y1: number, step = 0.4): AABB[] {
  let zmin = Infinity;
  let zmax = -Infinity;
  for (const [, z] of poly) {
    zmin = Math.min(zmin, z);
    zmax = Math.max(zmax, z);
  }
  const out: AABB[] = [];
  let prev: AABB[] = [];
  const n = Math.ceil((zmax - zmin) / step);
  for (let k = 0; k < n; k++) {
    const z0 = zmin + k * step;
    const z1 = Math.min(zmin + (k + 1) * step, zmax);
    const zc = (z0 + z1) / 2;
    const xs: number[] = [];
    for (let i = 0; i < poly.length; i++) {
      const [ax, az] = poly[i];
      const [bx, bz] = poly[(i + 1) % poly.length];
      if ((az <= zc && bz > zc) || (bz <= zc && az > zc)) xs.push(ax + ((zc - az) / (bz - az)) * (bx - ax));
    }
    xs.sort((p, q) => p - q);
    const cur: AABB[] = [];
    for (let i = 0; i + 1 < xs.length; i += 2) {
      const x0 = xs[i];
      const x1 = xs[i + 1];
      const same = prev.find((p) => Math.abs(p.minX - x0) < 1e-3 && Math.abs(p.maxX - x1) < 1e-3);
      if (same) {
        same.maxZ = z1;
        cur.push(same);
      } else {
        const c: AABB = { minX: x0, maxX: x1, minY: y0, maxY: y1, minZ: z0, maxZ: z1 };
        out.push(c);
        cur.push(c);
      }
    }
    prev = cur;
  }
  return out;
}

// =====================================================================
// материалы и рисованные текстуры
// =====================================================================

function makeMaterials(surf: Surfaces) {
  const std = (color: number, roughness = 0.8, extra: THREE.MeshStandardMaterialParameters = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness, ...extra });
  const screen = (t: THREE.Texture, k = 1) =>
    new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: k, roughness: 0.4 });
  const mapped = (t: THREE.Texture, emissive: number, roughness = 0.8, extra: THREE.MeshStandardMaterialParameters = {}) =>
    new THREE.MeshStandardMaterial({ map: t, emissive, roughness, ...extra });
  return {
    // оболочка
    plinth: surf.material('tiles', 0x7c8087),
    clad: surf.material('cladding'),
    roof: std(0x1a1c1f, 0.9),
    snow: surf.material('snow'),
    glass: surf.clearGlass(),
    steelS: surf.steel(),
    frameBlack: std(0x17191c, 0.5, { metalness: 0.3 }),
    fascia: std(0x2a2e35, 0.85),
    flaps: new THREE.MeshStandardMaterial({ color: 0xdce9f0, transparent: true, opacity: 0.32, roughness: 0.2, side: THREE.DoubleSide, depthWrite: false }),
    doorDark: std(0x2b2e33, 0.6),
    // интерьер (внутри солнца нет — тёплую «подсветку» даёт слабая собственная яркость)
    floor: mapped(floorTexture(), 0x2a2016, 0.3),
    brick: mapped(brickTexture(), 0x26221d, 0.9),
    ceilDark: std(0x15171b, 0.95),
    ceilWhite: (() => {
      const t = ceilingTexture();
      return new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: 0.62, roughness: 0.9 });
    })(),
    wallLight: std(0xd9d8d4, 0.85, { emissive: 0x3a3936 }),
    locker: mapped(lockerTexture(), 0x382913, .59),
    oak: mapped(oakTexture(), 0x1e1209, 0.72),
    numbers: std(0x191510, .78, { map: lockerNumbers(), alphaTest:.34 }),
    concrete: std(0xd5d3cd, 0.9, { emissive: 0x1c1a16 }),
    partition: std(0xebe4d4, 0.6, { emissive: 0x26221a }),
    stoneTile: mapped(stoneTexture(), 0x1a1510, 0.55),
    curtain: mapped(curtainTexture(), 0x2a2116, 0.95, { side: THREE.DoubleSide }),
    runner: mapped(tread(), 0x121210, .91),
    steel: surf.steel(),
    mirror: surf.mirror(),
    black: std(0x22242a, .52, {emissive:0x070709}),
    white: std(0xeeece6, 0.55, { emissive: 0x24201a }),
    led: std(0xfff6e8, 0.5, { emissive: 0xfff0d8, emissiveIntensity: 2.2 }),
    glow: std(0xffe2b0, 0.5, { emissive: 0xffc070, emissiveIntensity: 2.4 }),
    lantern: std(0xfff4e2, 0.8, { emissive: 0xffe2b8, emissiveIntensity: 0.9 }),
    tableWhite: std(0xf4f2ee, 0.35, { emissive: 0x24201a }),
    teal: std(0x27898e,.83,{side:THREE.DoubleSide,transparent:true,opacity:.62,
      depthWrite:false,emissive:0x0e393b}),
    fish: std(0xffc45b,.3,{emissive:0xffa442,emissiveIntensity:.72,metalness:.63}),
    plant: std(0x3f7a3a, 0.9, { side: THREE.DoubleSide, emissive: 0x0a1a08 }),
    pot: std(0x2b2d31, 0.8),
    trunk: std(0x6b5137, 0.9),
    duct: std(0xa9aeb3, 0.45, { emissive: 0x15161a }),
    linen: std(0xffffff,.91,{vertexColors:true,side:THREE.DoubleSide,emissive:0x130e09}),
    painted: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, emissive: 0x1a1612 }),
    frosted: new THREE.MeshStandardMaterial({ color: 0xdfe8ee, transparent: true, opacity: 0.6, roughness: 0.6, depthWrite: false }),
    glassIn: surf.clearGlass(true),
    grille: std(0x3a3d42, 0.7),
    blue: std(0x6f9fd8, 0.6, { emissive: 0x0c1626 }),
    grayPanel: std(0x8b9096, 0.8, { emissive: 0x16171a }),
    kitchenTile: mapped(kitchenTileTexture(), 0x22201c, 0.4),
    kidsFloor: mapped(kidsFloorTexture(), 0x14140c, 0.8),
    mural: screen(muralTexture(), 0.55),
    photo: screen(photoTexture(), 0.65),
    hammam: screen(hammamTexture(), 0.6),
    exitSign: screen(stairSignTexture('ВЫХОД', 'EXIT', '↑'), 0.9),
    entrySign: screen(stairSignTexture('ВХОД', 'entrance', '↓'), 0.9),
    lockerSign: screen(lockerSignTexture(), 0.9),
    wave: new THREE.MeshStandardMaterial({ map: waveTexture(), emissive: 0x0d4f7a, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.5 }),
    tv: screen(tvTexture(), 1.0),
    fridge: screen(fridgeTexture(), 0.9),
    wcSign: screen(wcTexture(), 0.7),
  };
}

/** Белёный кирпич (тайл 1,2 × 1,2 м: кирпич 0,3 × 0,075). */
function brickTexture(): THREE.CanvasTexture {
  const S = 512;
  const [c, g] = canvas(S, S);
  const r = rng(41);
  g.fillStyle = '#cbc7bf';
  g.fillRect(0, 0, S, S);
  const rows = 16;
  const bw = S / 4;
  const bh = S / rows;
  for (let j = 0; j < rows; j++) {
    const off = (j % 2) * (bw / 2);
    for (let i = -1; i < 5; i++) {
      const x = i * bw + off;
      const y = j * bh;
      const l = 232 + Math.floor(r() * 16);
      g.fillStyle = `rgb(${l},${l - 2},${l - 7})`;
      g.fillRect(x + 3, y + 3, bw - 6, bh - 5);
      for (let k = 0; k < 5; k++) {
        g.fillStyle = `rgba(110,100,90,${0.03 + r() * 0.05})`;
        g.fillRect(x + 4 + r() * (bw - 14), y + 4 + r() * (bh - 10), 4 + r() * 16, 2 + r() * 3);
      }
    }
  }
  return tex(c, true);
}

/** Фасад шкафчиков: светлый дуб, 4 дверцы × 2 яруса на 1,6 м, замки и номерки; верх — гладкая планка. */
function lockerTexture(): THREE.CanvasTexture {
  const W = 512;
  const H = 624;
  const [c, g] = canvas(W, H);
  const r = rng(23);
  g.fillStyle = '#d4b17f';
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < 240; i++) {
    const x = r() * W;
    g.strokeStyle = r() < 0.55 ? `rgba(150,105,55,${0.07 + r() * 0.12})` : `rgba(246,226,188,${0.06 + r() * 0.1})`;
    g.lineWidth = 0.6 + r() * 1.8;
    g.beginPath();
    g.moveTo(x, 0);
    for (let y = 0; y <= H; y += 24) g.lineTo(x + Math.sin(y * 0.015 + i) * 3 + (r() - 0.5) * 2, y);
    g.stroke();
  }
  const top = Math.round(H * 0.04);
  const dw = W / 4;
  const th = (H - top) / 2;
  // Door joints only. Labels and locks are positioned per face.
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 2; j++) {
      const x = i * dw;
      const y = top + j * th;
      g.strokeStyle = 'rgba(70,45,22,0.85)';
      g.lineWidth = 1;
      g.strokeRect(x+.5,y+.5,dw-1,th-1);
      g.fillStyle = 'rgba(255,235,184,.48)';
      g.fillRect(x+1,y+1,1,th-2);
    }
  }
  return tex(c, true);
}

function lockerNumbers(): THREE.CanvasTexture {
  const [c,g] = canvas(1024,1024);
  g.fillStyle = '#fff';
  g.font = 'bold 29px Arial';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  for(let id=1; id<512; id++) g.fillText(String(id), (id%16)*64+32, Math.floor(id/16)*32+16);
  return tex(c);
}

/** Шторка душевой: бежевая ткань со складками. */
function curtainTexture(): THREE.CanvasTexture {
  const [c, g] = canvas(256, 256);
  for (let x = 0; x < 256; x++) {
    const l = 0.94 + 0.06 * Math.sin((x / 256) * Math.PI * 2 * 5);
    g.fillStyle = `rgb(${Math.round(206 * l)},${Math.round(186 * l)},${Math.round(156 * l)})`;
    g.fillRect(x, 0, 1, 256);
  }
  g.fillStyle = 'rgba(90,70,45,0.25)';
  g.fillRect(0, 236, 256, 20);
  return tex(c, true);
}

/** Керамогранит «под камень» душевых: коричнево-бежевый, плиты 0,6 × 1,2 (тайл 1,2 м). */
function stoneTexture(): THREE.CanvasTexture {
  const S = 512;
  const [c, g] = canvas(S, S);
  const r = rng(77);
  g.fillStyle = '#8e7f6f';
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 2600; i++) {
    g.fillStyle = r() < 0.5 ? `rgba(60,50,40,${0.05 + r() * 0.08})` : `rgba(200,185,165,${0.05 + r() * 0.08})`;
    g.fillRect(r() * S, r() * S, 1 + r() * 3, 1 + r() * 3);
  }
  g.fillStyle = '#b8ab9b';
  g.fillRect(0, 0, 3, S);
  g.fillRect(S / 2 - 1, 0, 3, S);
  g.fillRect(0, 0, S, 3);
  return tex(c, true);
}

/** Белый потолок холла детской: кабели петлями и точечные светильники (тайл 4 м). */
function ceilingTexture(): THREE.CanvasTexture {
  const S = 512;
  const [c, g] = canvas(S, S);
  const r = rng(9);
  g.fillStyle = '#ecebe7';
  g.fillRect(0, 0, S, S);
  g.strokeStyle = '#bdbab3';
  g.lineWidth = 3;
  for (let k = 0; k < 9; k++) {
    g.beginPath();
    let x = r() * S;
    let y = r() * S;
    g.moveTo(x, y);
    for (let s = 0; s < 6; s++) {
      const nx = x + (r() - 0.5) * 260;
      const ny = y + (r() - 0.5) * 260;
      g.quadraticCurveTo(x + (r() - 0.5) * 120, y + (r() - 0.5) * 120, nx, ny);
      x = nx;
      y = ny;
    }
    g.stroke();
  }
  for (let k = 0; k < 7; k++) {
    const x = 30 + r() * (S - 60);
    const y = 30 + r() * (S - 60);
    g.fillStyle = '#d8d5cf';
    g.beginPath();
    g.arc(x, y, 11, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#fffaf0';
    g.beginPath();
    g.arc(x, y, 6, 0, Math.PI * 2);
    g.fill();
  }
  return tex(c, true);
}

/** Белая кафельная плитка кухни 10 × 10 см (тайл 1,2 м). */
function kitchenTileTexture(): THREE.CanvasTexture {
  const S = 512;
  const [c, g] = canvas(S, S);
  g.fillStyle = '#f1f1ee';
  g.fillRect(0, 0, S, S);
  g.fillStyle = '#c9c9c4';
  const step = S / 12;
  for (let k = 0; k < 12; k++) {
    g.fillRect(k * step, 0, 2, S);
    g.fillRect(0, k * step, S, 2);
  }
  return tex(c, true);
}

/** Мягкие пазлы игровой: зелёный, жёлтый, голубой квадраты по 0,5 м (тайл 2 м). */
function kidsFloorTexture(): THREE.CanvasTexture {
  const S = 256;
  const [c, g] = canvas(S, S);
  const cols = ['#7cc242', '#f6d23a', '#3da0de', '#f08a3c'];
  const q = S / 4;
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    g.fillStyle = cols[(i + j * 2) % 4];
    g.fillRect(i * q, j * q, q, q);
    g.strokeStyle = 'rgba(0,0,0,0.15)';
    g.strokeRect(i * q + 1, j * q + 1, q - 2, q - 2);
  }
  return tex(c, true);
}

/** Роспись стены игровой: море, кит, солнце, разноцветные круги. */
function muralTexture(): THREE.CanvasTexture {
  const [c, g] = canvas(512, 448);
  const sky = g.createLinearGradient(0, 0, 0, 448);
  sky.addColorStop(0, '#9fd6f2');
  sky.addColorStop(0.62, '#d9f1fb');
  sky.addColorStop(0.62, '#2f9fd0');
  sky.addColorStop(1, '#1d6fa8');
  g.fillStyle = sky;
  g.fillRect(0, 0, 512, 448);
  g.fillStyle = '#ffb83a';
  g.beginPath();
  g.arc(410, 90, 52, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#5a6fb8';
  g.beginPath();
  g.ellipse(210, 330, 120, 52, 0, 0, Math.PI * 2);
  g.fill();
  g.beginPath();
  g.moveTo(320, 320);
  g.lineTo(390, 270);
  g.lineTo(385, 360);
  g.fill();
  g.fillStyle = '#ffffff';
  g.beginPath();
  g.arc(150, 315, 9, 0, Math.PI * 2);
  g.fill();
  const r = rng(5);
  for (let k = 0; k < 14; k++) {
    g.fillStyle = ['#e24b4b', '#f2c018', '#39b36b', '#a064d0', '#ff8ab3'][k % 5];
    g.beginPath();
    g.arc(30 + r() * 452, 30 + r() * 220, 10 + r() * 22, 0, Math.PI * 2);
    g.fill();
  }
  return tex(c);
}

/** Лицевая панель стойки фото: голубая с узором, «ВАШИ ФОТО ЗДЕСЬ». */
function photoTexture(): THREE.CanvasTexture {
  const [c, g] = canvas(1024, 384);
  g.fillStyle = '#6f9fd8';
  g.fillRect(0, 0, 1024, 384);
  const r = rng(13);
  g.strokeStyle = 'rgba(255,255,255,0.35)';
  g.lineWidth = 3;
  for (let k = 0; k < 40; k++) {
    g.beginPath();
    g.arc(r() * 1024, r() * 384, 10 + r() * 26, 0, Math.PI * 2);
    g.stroke();
  }
  g.fillStyle = '#16233a';
  g.font = 'bold 92px Arial';
  g.textAlign = 'center';
  g.fillText('ВАШИ ФОТО ЗДЕСЬ', 512, 160);
  g.font = 'bold 64px Arial';
  g.fillText('moodstore.ai', 512, 262);
  return tex(c);
}

/** Табличка «ХАММАМ» со ступеньками. */
function hammamTexture(): THREE.CanvasTexture {
  const [c, g] = canvas(512, 256);
  g.fillStyle = '#8b9096';
  g.fillRect(0, 0, 512, 256);
  g.strokeStyle = '#16181b';
  g.lineWidth = 8;
  g.beginPath();
  g.moveTo(40, 200);
  for (let k = 0; k < 4; k++) {
    g.lineTo(40 + (k + 1) * 34, 200 - k * 30);
    g.lineTo(40 + (k + 1) * 34, 200 - (k + 1) * 30);
  }
  g.stroke();
  g.fillStyle = '#16181b';
  g.font = 'bold 76px Arial';
  g.fillText('ХАММАМ', 210, 160);
  return tex(c);
}

/** Табличка над водой выплыва: «ВЫХОД / EXIT» и «ВХОД / entrance» с предупреждением. */
function stairSignTexture(title: string, sub: string, arrow: string): THREE.CanvasTexture {
  const [c, g] = canvas(512, 232);
  g.fillStyle = '#20242a';
  g.fillRect(0, 0, 512, 232);
  g.fillStyle = '#f2f2f2';
  g.font = 'bold 20px Arial';
  g.textAlign = 'center';
  g.fillText('ОСТОРОЖНО: СКОЛЬЗКИЕ СТУПЕНИ', 256, 34);
  g.fillText('ДЕРЖИТЕСЬ ЗА ПОРУЧНИ', 256, 60);
  g.fillStyle = '#ffffff';
  g.font = 'bold 74px Arial';
  g.fillText(`${arrow} ${title}`, 256, 150);
  g.font = '36px Arial';
  g.fillText(sub, 256, 200);
  return tex(c);
}

/** Подвесная табличка «нумерация шкафов». */
function lockerSignTexture(): THREE.CanvasTexture {
  const [c, g] = canvas(512, 104);
  g.fillStyle = '#16181b';
  g.fillRect(0, 0, 512, 104);
  g.fillStyle = '#f4f4f4';
  g.font = 'bold 34px Arial';
  g.textAlign = 'center';
  g.fillText('нумерация шкафов', 256, 64);
  g.font = 'bold 26px Arial';
  g.fillText('← 121', 52, 64);
  g.fillText('176 →', 460, 64);
  return tex(c);
}

/** Голубая волна по стеклу выплыва (прозрачный фон). */
function waveTexture(): THREE.CanvasTexture {
  const [c, g] = canvas(1024, 64);
  g.clearRect(0, 0, 1024, 64);
  g.strokeStyle = '#1f8fd0';
  g.lineWidth = 9;
  g.beginPath();
  for (let x = 0; x <= 1024; x += 4) {
    const y = 32 + Math.sin((x / 1024) * Math.PI * 2 * 9) * 14;
    if (x === 0) g.moveTo(x, y);
    else g.lineTo(x, y);
  }
  g.stroke();
  return tex(c);
}

/** Экран меню над раздачей: тёмный фон, «блюда» и строки. */
function tvTexture(): THREE.CanvasTexture {
  const [c, g] = canvas(512, 296);
  g.fillStyle = '#14161a';
  g.fillRect(0, 0, 512, 296);
  const r = rng(31);
  for (let k = 0; k < 3; k++) {
    const x = 90 + k * 165;
    const grad = g.createRadialGradient(x, 120, 8, x, 120, 70);
    grad.addColorStop(0, ['#ffcf6b', '#ff8b4a', '#9fe07a'][k]);
    grad.addColorStop(1, '#3a2316');
    g.fillStyle = grad;
    g.beginPath();
    g.ellipse(x, 120, 66, 50, 0, 0, Math.PI * 2);
    g.fill();
  }
  g.fillStyle = '#ffffff';
  g.font = 'bold 34px Arial';
  g.fillText('МЕНЮ', 22, 44);
  for (let k = 0; k < 3; k++) {
    g.fillStyle = 'rgba(235,235,235,0.85)';
    g.fillRect(40 + k * 165, 200, 90 + r() * 30, 12);
    g.fillStyle = 'rgba(255,200,110,0.9)';
    g.fillRect(40 + k * 165, 226, 50, 12);
  }
  return tex(c);
}

/** Холодильник со стеклянной дверью: полки с бутылками. */
function fridgeTexture(): THREE.CanvasTexture {
  const [c, g] = canvas(256, 384);
  g.fillStyle = '#d7ecf5';
  g.fillRect(0, 0, 256, 384);
  const r = rng(19);
  for (let s = 0; s < 5; s++) {
    const y = 20 + s * 72;
    g.fillStyle = '#9aa7ad';
    g.fillRect(10, y + 60, 236, 4);
    for (let k = 0; k < 9; k++) {
      g.fillStyle = ['#e24b4b', '#f2c018', '#39b36b', '#2f8fd8', '#f08a3c', '#ffffff'][Math.floor(r() * 6)];
      g.fillRect(16 + k * 26, y + 12 + r() * 10, 16, 48);
    }
  }
  g.strokeStyle = '#2a2d31';
  g.lineWidth = 12;
  g.strokeRect(0, 0, 256, 384);
  return tex(c);
}

/** Табличка санузла. */
function wcTexture(): THREE.CanvasTexture {
  const [c, g] = canvas(128, 128);
  g.fillStyle = '#f4f4f2';
  g.fillRect(0, 0, 128, 128);
  g.fillStyle = '#1b1d21';
  g.font = 'bold 54px Arial';
  g.textAlign = 'center';
  g.fillText('WC', 64, 84);
  return tex(c);
}
