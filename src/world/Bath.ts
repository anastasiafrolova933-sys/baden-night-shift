import { BATH_REFLECTION_LAYER } from './layers';
import { COURT_Y } from './ResidenceLayout';
import * as THREE from 'three';
import type { AABB } from './Level';
import { resortSign } from './Resort';
import type { PoolSpec } from './Water';
import { applyWorldUV, type Surfaces } from './Surfaces';
import { Kit, inwardNormal, pointInPoly, rectPoly, scanStrips, type KitOpts, type P2 } from './Kit';
import { canvas, floorTexture, oakTexture, rng, tex } from './Interior';
import { buildGableRoof, clipHalf, roofHeight, type GableBay, type RoofMats } from './Roof';
import { terrainHeight } from './Terrain';
import type { DoorSpec } from './Doors';
import type { Passage } from './FlowField';
import { handrail } from './Props';
import { fittings, linen, runnerStrip, hangingLight, poolTrim, garland, ducts } from './BathDetails';

// Банный комплекс (БК) «Баден-Баден Уктус» — по двум листам поэтажного плана, схеме
// комплекса и фото пользователя (его InteriorBathWing — как список зон и предметов).
//
// Листы плана стыкуются по «линии разреза»: лист 1 (запад) лежит по осям мира,
// лист 2 (восток) повёрнут на 22,5° — корпус саун идёт на северо-восток, а зал
// аэро-гидро бассейнов стоит с севера на юг, как на схеме. Масштаб по размерам
// помещений: лист 1 — 21 px/м, лист 2 — 21,5 px/м. БК стоит на земле (пол 0),
// к югу от основного корпуса; зал аэро-гидро — у основного бассейна.
//
//   зона входа        — витраж с дверями, стена под дерево, сауны 7–8, облака из тюля
//   коридор пулбара   — реечная перегородка с сакурой, тёмные колонны
//   пулбар            — крытый бассейн, бирюзовый потолок в точках-светильниках, жилеты, лебедь
//   немецкий бар      — дощатый потолок с лампочками, стойка, полки с бутылками, ротанг
//   второй коридор    — сауны 12–16 за стеклянными дверями, «Баден Spa», халаты на крючках
//   конец коридора    — гранитная лестница на антресоль, морской бассейн, душевая
//   аэро-гидро        — двускатный стеклянный зал с фермами, длинная гидромассажная ванна, купели

const S1 = (u: number, v: number): P2 => [u / 21 - 17.305, v / 21 - 6.595];
const C22 = 0.9239;
const S22 = 0.3827;
/** Оси корпуса саун (лист 2): x — вдоль коридора на северо-восток, z — поперёк к югу; метры от линии разреза. */
const M = (x: number, z: number): P2 => [24.6 + C22 * x + S22 * z, 3.5 - S22 * x + C22 * z];
const S2 = (u: number, v: number): P2 => M((u - 192) / 21.5, (v - 228) / 21.5);
const ANG_M = Math.atan2(-S22, C22); // направление коридора саун по (x, z)

// контур по плану (мир: x — восток, z — юг)
const P1 = S1(158, 22);   // северо-запад пулбара
const P2 = S1(540, 190);
const P3 = S1(590, 212);
const P4 = S1(880, 212);  // линия разреза: стык листов
const Q2 = S2(735, 230);  // конец коридора саун
const A = S2(817, 256);   // зал аэро-гидро: юго-запад
const B = S2(922, 42);    // северо-запад
const C = S2(1116, 145);  // северо-восток
const D = S2(990, 346);   // юго-восток
const E = S2(875, 588);
const F = S2(745, 528);
const G = S2(110, 522);
const P5 = S1(905, 418);
const P6 = S1(427, 482);
const P8 = S1(447, 403);
const P9 = S1(22, 358);

export const BATH_OUTLINE: P2[] = [P1, P2, P3, P4, Q2, A, B, C, D, E, F, G, P5, P6, P8, P9];
/** Половины по линии разреза: запад — лист 1, восток — лист 2 (кровля востока — без зала аэро-гидро). */
const W_POLY: P2[] = [P1, P2, P3, P4, P5, P6, P8, P9];
const E_POLY: P2[] = [P4, Q2, A, B, C, D, E, F, G, P5];
const E_ROOF: P2[] = [P4, Q2, A, D, E, F, G, P5];

const FLOOR = 0.03;     // плитка поверх земли (площадь рядом — на 0,02)
const ROOF = 6.0;       // низ плоской кровли
export const AERO = COURT_Y; // общая площадка над морским бассейном
const HALL_TOP = AERO + 5.6;   // карниз зала аэро-гидро
const RIDGE = AERO + 8.2;      // конёк зала аэро-гидро
const POOLBAR_CEIL = 4.6;
const BAR_CEIL = 3.6;

// Единые координаты уличной лестницы, верхнего выхода и плоскости крыши.
const slope = Math.atan2(P1[0]-P9[0],P9[1]-P1[1]);
export const ladderPoint = (off: number): P2 => [
  P1[0] - 1.42*Math.sin(slope) - off*Math.cos(slope),
  P1[1] + 1.42*Math.cos(slope) - off*Math.sin(slope),
];
export function bathRoofAt(x: number,z: number) {
  for (const bay of [BAY_W1,BAY_W2,BAY_E])
    if (pointInPoly(x,z,bay.poly)) return roofHeight(bay,x,z);
  return -Infinity;
}
const SAUNA_CEIL = 2.7;
// сауны (с 05.12.2026 — с входом): стеклянный фасад по фото — створка ~1 м (открывается
// наружу, как положено у саун) и глухая стеклянная вставка; верх фасада — притолока
const SAUNA_DOOR_W = 1.0;
const SAUNA_FRONT_TOP = 2.15;

// граница коридора пулбара и зала с бассейном (по плану — край чаши)
const L34A = S1(120, 125);
const L34B = S1(460, 297);
// западный торец: на фото с дороги коридор пулбара закрыт глухой стеной с вывеской,
// зал с бассейном — стеклом до самого конька
const XW: P2 = [-11.77, -0.64];
const POOLHALL: P2[] = [XW, L34B, P8, P9];

// Кровли — пологие двускатные со снегом (фото снаружи), карнизы на ROOF, коньки вдоль корпусов.
// Над входом и вторым коридором вдоль северного ската идёт стеклянная полоса (фото изнутри).
const ROOF_T = 0.3;
const BAY_W1: GableBay = { poly: [P1, P2, P8, P9, XW], eaves: [[P1, P2], [P8, P9]], base: ROOF, pitch: 0.35, thick: ROOF_T, ceiling: true, glassGables: [3], over: 0.45 };
const BAY_W2: GableBay = { poly: [P2, P3, P4, P5, P6, P8], eaves: [[P3, P4], [P6, P5]], base: ROOF, pitch: 0.28, thick: ROOF_T, ceiling: true, glass: { eave: 0, d0: 0.6, d1: 3.2, step: 1.5 }, over: 0.45 };
const BAY_E: GableBay = { poly: E_ROOF, eaves: [[P4, Q2], [G, F]], base: ROOF, pitch: 0.25, thick: ROOF_T, ceiling: true, glass: { eave: 0, d0: 0.6, d1: 3.2, step: 1.5 }, over: 0.45, deepSkirt: [2] };

// Антресоль (по словам пользователя: «без комнат, просто пустое пространство на 2 этаже, шириной
// в половину БК — по конец саун, если снизу смотреть»): плита над саунами 7–8 и 12–16, немецким
// баром и узлом 10–11; фронт — по лицу стен саун. От саун 12–16 вдоль морского бассейна идёт
// галерея к верхней площадке второго марша лестницы в конце коридора.
const DECK_BOT = 3.62;   // низ плиты = верх стен саун и бара
const DECK_TOP = 3.92;   // пол антресоли: 10 + 4 подъёма по 0,28
const MZ_FRONT = 5.225;  // фронт на листе 2 (оси M) — лицо стен саун 12–16
const LEN_AD = Math.hypot(D[0] - A[0], D[1] - A[1]);
const U_AD: P2 = [(D[0] - A[0]) / LEN_AD, (D[1] - A[1]) / LEN_AD];
const N_AD: P2 = [-U_AD[1], U_AD[0]]; // к югу — в конец коридора
/** Точка у стены A→D (лестница): s — вдоль от угла A, off — поперёк, в конец коридора. */
const adAt = (s: number, off = 0): P2 => [A[0] + U_AD[0] * s + N_AD[0] * off, A[1] + U_AD[1] * s + N_AD[1] * off];
/** Пересечение прямых p1p2 и p3p4. */
function meet(p1: P2, p2: P2, p3: P2, p4: P2): P2 {
  const d1x = p2[0] - p1[0];
  const d1z = p2[1] - p1[1];
  const d2x = p4[0] - p3[0];
  const d2z = p4[1] - p3[1];
  const t = ((p3[0] - p1[0]) * d2z - (p3[1] - p1[1]) * d2x) / (d1x * d2z - d1z * d2x);
  return [p1[0] + d1x * t, p1[1] + d1z * t];
}
/** Линия стены контура a→b, сдвинутая внутрь на off (в толщу стены). */
function inset(a: P2, b: P2, off: number): [P2, P2] {
  const n = inwardNormal(a, b, BATH_OUTLINE);
  return [[a[0] + n[0] * off, a[1] + n[1] * off], [b[0] + n[0] * off, b[1] + n[1] * off]];
}
const MEZZ: P2[] = (() => {
  const xL = (x: number): [P2, P2] => [[x, -20], [x, 40]];
  const front: [P2, P2] = [M(-10, MZ_FRONT), M(40, MZ_FRONT)];
  const off1: [P2, P2] = [adAt(0, 2.65), adAt(10, 2.65)];
  const off2: [P2, P2] = [adAt(0, 5.05), adAt(10, 5.05)];
  const galS: [P2, P2] = [M(-10, 7.6), M(40, 7.6)];
  const endX: [P2, P2] = [M(22.8, -5), M(22.8, 20)];
  const wFG = inset(F, G, 0.2);
  const wGP = inset(G, P5, 0.2);
  const wP5 = inset(P5, P6, 0.2);
  return [
    [8.7, 8.85], [16.2, 8.85], [16.2, 7.6], [25.85, 7.6],   // фронт бара и саун 7–8
    meet(...xL(25.85), ...front),
    meet(...front, ...off1),                                 // фронт саун 12–16 и галереи
    adAt(5.4, 2.65), adAt(5.4, 5.05),                        // верхняя площадка лестницы
    meet(...off2, ...galS),
    meet(...galS, ...endX),                                  // южный край галереи
    meet(...endX, ...wFG),                                   // торец над саунами (у комнаты 18)
    meet(...wFG, ...wGP),
    meet(...wGP, ...wP5),
    meet(...wP5, ...xL(8.7)),                                // вдоль южного фасада
  ];
})();
/** Края антресоли над пустотой — с ограждением (индексы начала рёбер MEZZ и обрезка). */
const MEZZ_RAIL: Array<[P2, P2]> = [
  [MEZZ[0], MEZZ[1]], [MEZZ[1], MEZZ[2]], [MEZZ[2], MEZZ[3]], [MEZZ[3], MEZZ[4]],
  [MEZZ[4], MEZZ[5]], [MEZZ[5], MEZZ[6]], [MEZZ[7], MEZZ[8]], [MEZZ[8], MEZZ[9]],
  [MEZZ[9], M(22.8, 10.6)],                                  // дальше — стена комнаты 18
  [MEZZ[13], [8.7, 13.2]],                                   // южнее лестничной клетки 6
];

/** Высота потолка БК над точкой: плоский у пулбара, наклонный под скатами W2 и E. */
function ceilAt(x: number, z: number): number {
  if (pointInPoly(x, z, BAY_W1.poly)) return ROOF - 0.05;
  for (const bay of [BAY_W2, BAY_E]) if (pointInPoly(x, z, bay.poly)) return roofHeight(bay, x, z) - ROOF_T;
  return ROOF;
}

export interface BathResult {
  lights: Array<[x:number,y:number,z:number,color:number,intensity:number,range:number]>;
  foundation: THREE.Group;
  supports: AABB[];
  shell: THREE.Group;
  inside: THREE.Group;
  colliders: AABB[];
  raycastTargets: THREE.Object3D[];
  /** Чаши БК (зеркало воды) и их бортики (внутри — низкие, почти вровень с полом). */
  pools: Array<{ spec: PoolSpec; rimW: number; rimH: number }>;
  /** Бурление гидромассажа (круги пены для шейдера воды). */
  foam: Array<{ x: number; z: number; r: number }>;
  /** Пятна света от фонарей на земле снаружи: x, y (земля), z, радиус. */
  glows: Array<[number, number, number, number]>;
  /** Двери (Doors.ts): распахнуты по умолчанию, игрок закрывает. */
  doors: DoorSpec[];
  /** Узкие двери саун: поиск пути их прорезает, в проёме радиус меньше (FlowField, Level). */
  passages: Passage[];
  /**
   * Сауны для тёплого света: зоны (внутри и перед дверью), где стоит игрок, — туда
   * переезжает общий точечный источник интерьера (Level.updateRoomLight).
   */
  rooms: Array<{ zones: P2[][]; y: number; light: THREE.Vector3; color: number; intensity: number; distance: number }>;
}

export function buildBath(surf: Surfaces): BathResult {
  const shell = new THREE.Group();
  const inside = new THREE.Group();
  const raycast: THREE.Object3D[] = [];
  const Mt = makeMaterials(surf);
  const detail=fittings();
  const lights:BathResult['lights']=[];
  for (const m of [Mt.truss, Mt.duct, Mt.frameBlack]) m.userData.fall = 2;
  for (const m of [Mt.roof, Mt.roofIn, Mt.snowRoof, Mt.deck, Mt.cladDouble, Mt.led, Mt.glowWarm]) m.userData.fall = 3;
  // две половины со своими склеенными мешами: БК длиной ~80 м одним мешем на материал
  // не отсекается по видимости (сфера охвата больше всей арены) — рисовался бы целиком
  const kW = new Kit(Mt.painted);
  const kE = new Kit(Mt.painted);
  // Основание чаш и нижний марш остаются проходимыми при обрушении корпуса.
  const fixed = new Kit(Mt.painted);
  let k = kW;
  let S = k.S;
  let IN = k.IN;
  const use = (kit: Kit) => {
    k = kit;
    S = kit.S;
    IN = kit.IN;
  };
  const r = rng(808);
  const pools: BathResult['pools'] = [];
  const foam: BathResult['foam'] = [];
  const glows: BathResult['glows'] = [];
  const doorSpecs: DoorSpec[] = [];
  const passages: Passage[] = [];
  const rooms: BathResult['rooms'] = [];
  const v3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
  const lerp = (a: P2, b: P2, t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

  // =====================================================================
  // ОБОЛОЧКА: пол, кровля, фасады
  // =====================================================================
  for (const [kit, floor] of [[kW, W_POLY], [kE, E_POLY]] as Array<[Kit, P2[]]>) {
    use(kit);
    k.flat(IN, Mt.floor, floor, FLOOR, true, 1.2);
  }
  {
    const roofMats: RoofMats = { snow: Mt.snowRoof, ceiling: Mt.deck, gable: Mt.cladDouble, glass: Mt.glass, frame: Mt.frameBlack, fascia: Mt.roof };
    const cladUV = surf.scale('siding');
    use(kW);
    buildGableRoof(BAY_W1, S, IN, roofMats, cladUV);
    // у пулбара под скатами — плоский тёмный потолок (фото коридора), у бассейна — бирюзовый ниже
    k.flat(IN, Mt.deck, BAY_W1.poly, ROOF - 0.05, false, 2.4);
    buildGableRoof(BAY_W2, S, IN, roofMats, cladUV);
    use(kE);
    buildGableRoof(BAY_E, S, IN, roofMats, cladUV);
  }
  // труба на кровле (как на фото с бассейна)
  {
    const [cx, cz] = M(12, 9);
    const top = roofHeight(BAY_E, cx, cz) + 1.5;
    k.box(S, Mt.roof, cx - 0.35, cx + 0.35, ROOF, top, cz - 0.35, cz + 0.35);
    k.box(S, Mt.snow, cx - 0.4, cx + 0.4, top, top + 0.1, cz - 0.4, cz + 0.4, { shadow: false });
  }

  // фасады: витражи пулбара и входа, обшивка, зал аэро-гидро со стеклом на три стороны
  use(kW);
  glazing(P1, P2, 5.4);
  cladWall(P2, P3, []);
  glazing(P3, P4, 5.4, [[3.2, 5.6, true]]);
  cladWall(P5, P6, [[10.8, 11.6], [12.8, 13.6], [14.8, 15.6]], [], 1.6, 2.2);
  cladWall(P6, P8, []);
  glazing(P8, P9, POOLBAR_CEIL);
  glazing(P9, XW, ROOF);
  cladWall(XW, P1, []);
  use(kE);
  glazing(P4, Q2, 5.4); // второй коридор: витраж во всю высоту (фото с северной стороны)
  cladWall(Q2, A, []);
  // Со стороны открытого бассейна сплошной цоколь и витраж без двери.
  use(fixed);
  k.prism(IN, Mt.floor, [A, B, C, D], 0, AERO, { solid: true, uv: 1.2, shadow: false });
  k.polyCollide([A, B, C, D], 0, AERO);
  use(kE);
  glazing(A, B, HALL_TOP, [], AERO);
  glazing(B, C, HALL_TOP, [], AERO);
  // Площадь РЗ лежит на отметке второго этажа. Дверь на длинной стороне витража
  // открывается на площадь, оставляя проход вдоль гидромассажной ванны.
  const mirror = surf.clearGlass(false, 'tinted');
  glazing(C, D, HALL_TOP, [[2.03, 4.35, true]], AERO, mirror, true);
  // Две независимые двери восточного фасада, на уровне моря и на верхней площадке.
  const de = (s: number) => lerp(D, E, s / Math.hypot(E[0] - D[0], E[1] - D[1]));
  cladWall(de(5.4), E, [], [[0.6, 3]]);
  glazing(D, de(5.4), HALL_TOP, [[0.48, 3.6, true]], AERO, surf.clearGlass(false, 'flank'));
  k.seg(S, Mt.frameBlack, C, D, 8.35, 8.62, .26);
  k.seg(S, Mt.frameBlack, D, de(5.4), 8.35, 8.62, .26);
  k.seg(S, Mt.snow, C, D, 8.62, 8.71, .29);
  k.seg(S, Mt.snow, D, de(5.4), 8.62, 8.71, .29);
  // Возврат витража над скатом кровли БК.
  const end = de(5.4);
  const back: P2 = [end[0] - 3.2, end[1] - .18];
  const corner: P2 = [D[0] - 3.2, D[1] - .18];
  k.seg(S, Mt.clad, end, back, 5.98, 8.61, .19);
  k.seg(S, Mt.clad, back, corner, 5.98, 8.61, .19);
  k.prism(S, Mt.snowRoof, [D, end, back, corner], 8.55, 8.69, {uv: 2});
  fixed.box(fixed.IN, Mt.granite, 59.65, 61.2, FLOOR, AERO, -5.35, -1.6, { collide: true });
  k.plane(IN, resortSign('ВЫХОД  •  РЕЗИДЕНЦИЯ'), 2.9, 0.43, 60.58, 5.55, -3.48, 'w');
  cladWall(E, F, [[1.5, 3.5], [4.2, 6.2]]);
  cladWall(F, G, []);
  cladWall(G, P5, []);
  aeroHydroRoof();
  use(kW);
  westEnd();
  // сосульки с карнизов (фото: длинные, вразнобой) — по свесам двускатных кровель
  for (const [kit, bay] of [[kW, BAY_W1], [kW, BAY_W2], [kE, BAY_E]] as Array<[Kit, GableBay]>) {
    use(kit);
    for (const [a, b] of bay.eaves) icicles(a, b, ROOF - (bay.over ?? 0) * bay.pitch - 0.2, (bay.over ?? 0) - 0.03);
  }
  use(kW);

  // =====================================================================
  // ЛИСТ 1: коридор пулбара, пулбар, зона входа, немецкий бар, сауны 7–8
  // =====================================================================
  // санузлы в северо-западном углу
  k.box(IN, Mt.darkPanel, -9.0, -7.4, FLOOR, 3.0, -3.6, -1.6, { collide: true, uv: 1.2, shadow: false });
  k.box(IN, Mt.darkPanel, -9.0, -7.4, 3.0, ROOF, -3.6, -1.6, { uv: 1.2, shadow: false });
  for (const z of [-3.3, -2.3]) closedDoor(IN, -7.4, z, z + 0.8, 'e', Mt.white, Mt.wcSign);

  // пулбар: чаша вдоль зала, бирюзовый потолок (в оболочке — его отражает вода)
  pools.push({ spec: { x: -6.2, z: 7.0, w: 13, d: 5.2, depth: 1.3, radius: 0.6, rot: 0.2793 }, rimW: 0.35, rimH: 0.18 });
  k.flat(S, Mt.turq, POOLHALL, POOLBAR_CEIL, false, 3);
  k.seg(S, Mt.darkPanel, L34A, L34B, POOLBAR_CEIL, ROOF, 0.16, { uv: 1.2, shadow: false });
  // реечная перегородка с сакурой между коридором и бассейном (проёмы — проходы к воде)
  {
    const len = Math.hypot(L34B[0] - L34A[0], L34B[1] - L34A[1]);
    const u: P2 = [(L34B[0] - L34A[0]) / len, (L34B[1] - L34A[1]) / len];
    const n = inwardNormal(L34A, L34B, [P1, P2, L34B, L34A]); // в сторону коридора
    const at = (s: number, off = 0): P2 => [L34A[0] + u[0] * s + n[0] * off, L34A[1] + u[1] * s + n[1] * off];
    for (const [s0, s1] of [[1.5, 6.0], [8.0, 12.5]]) {
      for (let s = s0; s < s1; s += 0.17) k.seg(IN, Mt.slat, at(s - 0.03), at(s + 0.03), FLOOR, 2.6, 0.12, { shadow: false });
      k.seg(IN, Mt.slat, at(s0), at(s1), 2.6, 2.7, 0.16, { shadow: false });
      const mid = at((s0 + s1) / 2, 0.09);
      k.plane(IN, Mt.blossom, s1 - s0 - 0.3, 1.9, mid[0], 1.45, mid[1], Math.atan2(n[0], n[1]));
      k.segCollide(at(s0), at(s1), FLOOR, 2.7, 0.2);
    }
    // тёмные колонны вдоль коридора
    for (const t of [0.2, 0.45, 0.7]) {
      const [cx, cz] = at(len * t, 0.55);
      k.box(IN, Mt.column, cx - 0.25, cx + 0.25, FLOOR, ROOF, cz - 0.25, cz + 0.25, { collide: true, shadow: false });
    }
    // кадки с растениями у витража коридора
    for (const t of [0.15, 0.4, 0.62]) {
      const p = lerp(P1, P2, t);
      const ni = inwardNormal(P1, P2, BATH_OUTLINE);
      plant(p[0] + ni[0] * 0.8, p[1] + ni[1] * 0.8, 0.9);
    }
  }
  // пул-бар у восточного торца чаши: стойка лицом к воде, полки с бутылками, лебедь, жилеты
  {
    const rot = 0.2793;
    const ux = Math.cos(rot);
    const uz = Math.sin(rot);
    const at = (lx: number, lz: number): P2 => [-6.2 + lx * ux - lz * uz, 7.0 + lx * uz + lz * ux];
    const [bx, bz] = at(7.6, 0);
    k.obox(IN, Mt.barFront, bx, bz, 0.7, 3.8, FLOOR, 1.1, rot, { collide: true, uv: 1.2, shadow: false });
    k.obox(IN, Mt.black, bx, bz, 0.85, 3.95, 1.1, 1.16, rot, { shadow: false });
    const [sx, sz] = at(8.7, 0);
    k.obox(IN, Mt.darkPanel, sx, sz, 0.35, 3.4, FLOOR, 2.6, rot, { collide: true, shadow: false });
    const [fx, fz] = at(8.51, 0);
    k.plane(IN, Mt.bottles, 3.2, 1.3, fx, 1.75, fz, Math.atan2(-ux, -uz));
    // надувной лебедь и стойка со спасательными жилетами
    const [wx, wz] = at(5.4, 3.6);
    k.pgeo(new THREE.SphereGeometry(0.42, 12, 8).scale(1.2, 0.6, 0.8).translate(wx, FLOOR + 0.26, wz), 0xf4f4f2);
    k.pgeo(new THREE.CylinderGeometry(0.07, 0.09, 0.75, 8).translate(wx + 0.38, FLOOR + 0.6, wz), 0xf4f4f2);
    k.pgeo(new THREE.ConeGeometry(0.06, 0.16, 8).rotateZ(-Math.PI / 2).translate(wx + 0.48, FLOOR + 0.95, wz), 0xe66a2c);
    const [rx, rz] = at(3.0, 3.9);
    k.box(IN, Mt.steel, rx - 0.45, rx + 0.45, 1.7, 1.75, rz - 0.04, rz + 0.04, { shadow: false });
    for (const dx of [-0.42, 0.42]) k.cyl(IN, Mt.steel, 0.02, 1.75, rx + dx, FLOOR, rz, 6);
    for (let i = 0; i < 6; i++) k.pbox([0xe66a2c, 0x2f8f5a, 0x2a5db0][i % 3], rx - 0.38 + i * 0.13, rx - 0.28 + i * 0.13, 0.75, 1.62, rz - 0.12, rz + 0.12);
    k.addCol(rx - 0.5, rx + 0.5, FLOOR, 1.75, rz - 0.2, rz + 0.2);
  }

  // лестничная клетка (6) — глухая, с дверью
  k.box(IN, Mt.darkPanel, 5.1, 8.7, FLOOR, ROOF, 8.0, 13.2, { collide: true, uv: 1.2, shadow: false });
  closedDoor(IN, 8.0, 6.2, 7.2, 'n', Mt.doorDark);

  // немецкий бар: тёмная стена с проёмом от зоны входа, дощатый потолок с лампочками
  {
    const zf = (x: number) => P6[1] + ((x - P6[0]) * (P5[1] - P6[1])) / (P5[0] - P6[0]) - 0.25;
    for (const [x0, x1] of [[8.7, 11.4], [13.6, 16.2]]) k.box(IN, Mt.darkPanel, x0, x1, FLOOR, DECK_BOT, 8.85, 9.05, { collide: true, uv: 1.2, shadow: false });
    k.box(IN, Mt.darkPanel, 11.4, 13.6, 2.6, DECK_BOT, 8.85, 9.05, { uv: 1.2, shadow: false });
    k.flat(IN, Mt.planks, [[8.7, 9.05], [16.2, 9.05], [16.2, zf(16.2)], [8.7, zf(8.7)]], BAR_CEIL, false, 2.4);
    // стойка вдоль западной стены, полки с бутылками, сакура над ними, ёлочка на стойке
    k.box(IN, Mt.barFront, 9.6, 10.3, FLOOR, 1.1, 9.8, 13.2, { collide: true, uv: 1.2, shadow: false });
    k.box(IN, Mt.black, 9.5, 10.4, 1.1, 1.16, 9.7, 13.3, { shadow: false });
    k.box(IN, Mt.wood, 8.7, 9.0, FLOOR, 1.0, 9.2, 13.1, { shadow: false });
    k.plane(IN, Mt.bottles, 3.8, 1.5, 8.72, 1.95, 11.1, 'e');
    k.plane(IN, Mt.blossom, 4.0, 0.7, 8.73, 3.2, 11.1, 'e');
    k.pgeo(new THREE.ConeGeometry(0.22, 0.6, 8).translate(9.95, 1.46, 12.95), 0x2f6e3a);
    for (const z of [10.3, 11.4, 12.5]) {
      k.cyl(IN, Mt.wood, 0.17, 0.05, 10.75, FLOOR + 0.72, z, 12);
      k.cyl(IN, Mt.black, 0.025, 0.72, 10.75, FLOOR, z, 6);
    }
    // круглые деревянные столы и ротанговые стулья, серый диван вдоль фасада
    for (const [tx, tz] of [[12.6, 11.2], [14.8, 11.2], [12.8, 13.1]] as P2[]) {
      k.cyl(IN, Mt.wood, 0.42, 0.04, tx, FLOOR + 0.72, tz, 20);
      k.cyl(IN, Mt.black, 0.04, 0.72, tx, FLOOR, tz, 6);
      k.addCol(tx - 0.42, tx + 0.42, FLOOR, 0.76, tz - 0.42, tz + 0.42);
      for (const a of [0.6, 2.7, 4.6]) {
        const px = tx + Math.cos(a) * 0.72;
        const pz = tz + Math.sin(a) * 0.72;
        rattanChair(px, pz, Math.atan2(tx - px, tz - pz));
      }
    }
    k.box(IN, Mt.sofa, 11.2, 15.6, FLOOR, 0.45, zf(15.6) - 0.6, zf(15.6) - 0.05, { collide: true, shadow: false });
    k.box(IN, Mt.sofa, 11.2, 15.6, 0.45, 0.9, zf(15.6) - 0.2, zf(15.6) - 0.05, { shadow: false });
  }

  // сауны 7 и 8 (лист 1, оси мира): фасад на север, к зоне входа; оси стен — середина толщины
  const W1 = (s: number, d: number): P2 => [s, d];
  saunaRoom(W1, 0, 16.275, 19.925, 7.675, 13.125, 0.75, 'sauna-7');
  saunaRoom(W1, 0, 20.375, 25.325, 7.675, 13.125, 0.75, 'sauna-8');
  k.box(IN, Mt.veneer, 20.0, 20.3, FLOOR, DECK_BOT, 7.6, 7.75, { collide: true, uv: 2.4, shadow: false }); // простенок
  k.box(IN, Mt.veneer, 25.4, 25.85, FLOOR, DECK_BOT, 7.6, 13.3, { collide: true, uv: 2.4, shadow: false });

  // зона входа: тепловые завесы у дверей, дорожки, «облака» из тюля, световой фонарь
  for (const x of [13.75, 16.65]) k.cyl(IN, Mt.steel, 0.22, 2.4, x, FLOOR, 4.0, 14);
  runner([15.2, 3.7], [15.2, 7.3], 1.4);
  runner([12.0, 5.6], [25.6, 5.6], 1.4);
  // коридор пулбара: точечные светильники в тёмном потолке (фото)
  {
    const ni = inwardNormal(P1, P2, BATH_OUTLINE);
    for (let i = 0; i < 9; i++) {
      const p = lerp(P1, P2, 0.08 + i * 0.105);
      for (const off of [1.6, 3.6]) k.cyl(IN, Mt.led, 0.07, 0.03, p[0] + ni[0] * off, ROOF - 0.08, p[1] + ni[1] * off, 10);
    }
  }
  plant(11.8, 4.6, 1.3);
  for (let i = 0; i < 4; i++) cloud(12.5 + i * 3.6, 5.6 + (i % 2) * 0.5, 4.6 + (i % 3) * 0.25);
  for (let i = 0; i < 3; i++) cloud(-6 + i * 4.8, -0.5 + i * 1.9, 4.7);

  // =====================================================================
  // ЛИСТ 2: второй коридор, сауны 12–16, конец коридора, морской бассейн, аэро-гидро
  // =====================================================================
  use(kE);
  // тёмный блок душевых вдоль северной стены коридора
  mblock(Mt.darkPanel, 7.4, 17.6, 0.15, 1.7, 3.0);
  // лестничный узел (10–11) у линии разреза и комната 18
  {
    const poly: P2[] = [M(-1.48, 5.3), M(-0.9, 5.3), M(-0.9, 13.6), M(-3.79, 13.6)];
    k.prism(IN, Mt.darkPanel, poly, FLOOR, DECK_BOT, { uv: 1.2, shadow: false });
    k.polyCollide(poly, FLOOR, DECK_BOT);
    mblock(Mt.darkPanel, 22.85, 24.3, 10.6, 13.5, ROOF);
  }
  // сауны 12–16 вдоль коридора (лист 2, оси M; 14 — «панорамная»: широкое стекло)
  const msaunas: Array<[number, number]> = [[-0.9, 3.0], [3.4, 7.6], [7.9, 13.5], [13.7, 18.8], [19.1, 22.8]];
  msaunas.forEach(([x0, x1], i) => saunaRoom(M, ANG_M, x0, x1, 5.3, 13.4, i === 2 ? 1.6 : 0.75, `sauna-${12 + i}`));
  // простенки между саунами по фасаду (зазоры между их стенами — не тёмные щели)
  for (let i = 0; i + 1 < msaunas.length; i++) {
    k.seg(IN, Mt.veneer, M(msaunas[i][1] + 0.075, 5.3), M(msaunas[i + 1][0] - 0.075, 5.3), FLOOR, DECK_BOT, 0.15, { collide: true, uv: 2.4, shadow: false });
  }
  // «Баден Spa» неоном над тёмным порталом, указатели, халаты на крючках
  {
    const [nx, nz] = M(16.25, 5.17);
    k.plane(IN, Mt.neon, 1.6, 0.75, nx, 3.15, nz, Math.atan2(-S22, -C22));
    const [px, pz] = M(9.2, 5.17);
    k.plane(IN, Mt.signs, 0.9, 0.42, px, 2.55, pz, Math.atan2(-S22, -C22));
  }
  runner(M(0.5, 2.6), M(25, 2.6), 1.5);
  for (let i = 0; i < 7; i++) {
    const [cx, cz] = M(1.5 + i * 3.4, 2.4 + (i % 2) * 0.7);
    cloud(cx, cz, 4.5 + (i % 3) * 0.3);
  }
  // линейные светильники вдоль коридора — под наклонным потолком, южнее стеклянной полосы
  for (let i = 0; i < 7; i++) {
    const [lx, lz] = M(1.0 + i * 3.5, 3.9);
    const y = ceilAt(lx, lz) - 0.05;
    hangingLight(k,detail,[lx,lz],ANG_M+Math.PI/2,1.72,y,4.23);
    if(i%2===0) lights.push([lx,3.98,lz,0xffd5a5,12.5,6.6]);

  }

  // конец коридора: стена к залу аэро-гидро с распахнутой стеклянной дверью,
  // гранитная лестница на антресоль, морской бассейн, душевая
  {
    const lenAD = Math.hypot(D[0] - A[0], D[1] - A[1]);
    const u: P2 = [(D[0] - A[0]) / lenAD, (D[1] - A[1]) / lenAD];
    const n: P2 = [-u[1], u[0]]; // к югу — в конец коридора
    const angAD = Math.atan2(u[1], u[0]);
    const at = (s: number, off = 0): P2 => [A[0] + u[0] * s + n[0] * off, A[1] + u[1] * s + n[1] * off];
    // Слева от лестницы — стеклянное ограждение, вход в зал с верхней площадки.
    k.seg(IN, Mt.veneer, A, D, FLOOR, AERO, 0.2, { collide: true, uv: 2.4, shadow: false });
    railSeg(A, at(7.23), AERO);
    k.seg(IN, Mt.frameBlack, at(7.24), D, 5.26, 5.38, 0.18);
    k.seg(IN, Mt.frameBlack, at(7.24), at(7.34), AERO, 5.3, 0.18);
    k.plane(IN, resortSign('АЭРО • ГИДРО'), 1.6, 0.32, 60, 5.43, -5.52, 's');
    const into: P2 = [-n[0], -n[1]];
    doorSpecs.push(
      { hinge: at(7.34), dir: u, openTo: into, w: 0.8, y0: AERO, h: 2.45, kind: 'glass', pair: 'bk-aero', frame: 0x1d2024 },
      { hinge: at(lenAD - 0.1), dir: [-u[0], -u[1]], openTo: into, w: 0.8, y0: AERO, h: 2.45, kind: 'glass', pair: 'bk-aero', frame: 0x1d2024 },
    );
    // лестница: 10 ступеней по 0,28 вдоль стены, площадка-антресоль с перилами.
    // Проступь 0,5 м = клетка поиска пути: соседние клетки — соседние ступени (перепад
    // 0,28 < 0,31), поэтому зомби поднимаются следом за игроком
    use(fixed);
    const steps = 10;
    const run = 0.5;
    const rise = 0.28;
    for (let i = 0; i < steps; i++) {
      const s0 = 2.4 + i * run;
      const top = rise * (i + 1); // от земли: 0,28 — ровно шаг, без «+пол» (0,31000…01 уже не шаг)
      const [cx, cz] = at(s0 + run / 2, 1.45);
      k.obox(IN, Mt.granite, cx, cz, run, 2.4, FLOOR, top, angAD, { collide: true, shadow: false });
      const [yx, yz] = at(s0 + 0.04, 1.45);
      k.part(IN, Mt.painted, 0.06, 0.01, 2.3, 0, top + 0.005, 0, yx, yz, -angAD, 0xe8b923);
    }
    const sTop = 2.4 + steps * run;
    const landTop = rise * steps;
    const landEnd = lenAD - 0.4;
    // площадка поворота — на ширину обоих маршей
    const [lx, lz] = at((sTop + landEnd) / 2, 2.65);
    k.obox(IN, Mt.granite, lx, lz, landEnd - sTop, 4.8, FLOOR, landTop, angAD, { collide: true, shadow: false });
    k.beam(IN, Mt.steel, v3(...xz3(at(2.4, 2.6), FLOOR + 0.95)), v3(...xz3(at(sTop, 2.6), landTop + 0.95)), 0.05, 0.05);
    use(kE);
    // второй марш — обратно вдоль первого: четыре ступени-плиты до антресоли (3,92)
    for (let i = 0; i < 4; i++) {
      const top = landTop + rise * (i + 1);
      const [cx, cz] = at(sTop - (i + 0.5) * run, 3.85);
      k.obox(IN, Mt.granite, cx, cz, run, 2.4, top - 0.25, top, angAD, { solid: true, shadow: false });
      k.polyCollide(rectPoly(cx, cz, run, 2.4, angAD), top - 0.25, top);
      const [yx, yz] = at(sTop - i * run - 0.04, 3.85);
      k.part(IN, Mt.painted, 0.06, 0.01, 2.3, 0, top + 0.005, 0, yx, yz, -angAD, 0xe8b923);
      // стеклянные ограждения марша с обеих сторон
      for (const off of [2.69, 5.0]) railSeg(at(sTop - (i + 1) * run, off), at(sTop - i * run, off), top);
    }
    railSeg(at(sTop, 5.0), at(landEnd, 5.0), landTop);
    fixed.obox(fixed.IN, Mt.granite, 60, -5.5, 1.85, 0.65, FLOOR, AERO, angAD, { collide: true, shadow: false });
  }
  // антресоль: плита двумя частями (по половинам БК — для отсечения по видимости), пол плиткой,
  // стеклянные ограждения по краям над пустотой, свет под галереей
  for (const [kit, poly] of [[kW, clipHalf(MEZZ, (p) => p[0] - 25)], [kE, clipHalf(MEZZ, (p) => 25 - p[0])]] as Array<[Kit, P2[]]>) {
    use(kit);
    k.prism(IN, Mt.darkPanel, poly, DECK_BOT, DECK_TOP, { uv: 1.2, solid: true, shadow: false });
    k.flat(IN, Mt.floor, poly, DECK_TOP + 0.004, true, 1.2);
    k.polyCollide(poly, DECK_BOT, DECK_TOP);
  }
  for (const [p, q] of MEZZ_RAIL) {
    use(p[0] < 25 && q[0] < 25 ? kW : kE);
    railSeg(...railIn(p, q), DECK_TOP);
  }
  use(kE);
  for (let i = 0; i < 4; i++) {
    const [lx, lz] = M(23.8 + i * 1.9, 6.4);
    k.cyl(IN, Mt.led, 0.07, 0.03, lx, DECK_BOT - 0.03, lz, 10);
  }
  // точечный свет в наклонном потолке над антресолью
  for (let x = 1; x < 22; x += 3.5) {
    for (const z of [8.2, 11.4]) {
      const [lx, lz] = M(x, z);
      k.cyl(IN, Mt.led, 0.08, 0.03, lx, ceilAt(lx, lz) - 0.08, lz, 10);
    }
  }
  use(kW);
  for (let x = 10.5; x < 25.5; x += 3.5) {
    for (const z of [10.6, 12.8]) k.cyl(IN, Mt.led, 0.08, 0.03, x, ceilAt(x, z) - 0.08, z, 10);
  }
  use(kE);

  // морской бассейн: на фото вода зеленоватая, оливковая (свой оттенок в шейдере воды, Water.ts),
  // у края со стороны коридора — поручни-«гусаки» спуска в воду из нержавейки
  {
    const sea: PoolSpec = { x: 56.4, z: 2.7, w: 4.8, d: 4.4, depth: 1.4, radius: 0.3, rot: -0.986, tint: 'sea' };
    pools.push({ spec: sea, rimW: 0.35, rimH: 0.18 });
    const cr = Math.cos(-0.986);
    const sr = Math.sin(-0.986);
    const at = (lx: number, y: number, lz: number) => v3(sea.x + lx * cr - lz * sr, y, sea.z + lx * sr + lz * cr);
    const ez = -sea.d / 2;
    for (const lx of [0.55, 1.15]) {
      IN.add(Mt.steel, handrail([at(lx, FLOOR, ez - 0.55), at(lx, 0.8, ez - 0.55), at(lx, 1.02, ez - 0.3), at(lx, 0.82, ez + 0.02), at(lx, 0.25, ez + 0.09), at(lx, -0.3, ez + 0.09)], []), false, false);
    }
  }
  k.box(IN, Mt.darkPanel, 51.6, 52.6, FLOOR, 2.3, -1.2, -0.2, { collide: true, uv: 1.2, shadow: false });
  k.plane(IN, Mt.showerSign, 0.5, 0.5, 52.61, 1.9, -0.7, 'e');
  runner([49.6, -1.8], [53.4, 5.2], 1.2);
  plant(50.6, 3.6, 1.2);
  for (let i = 0; i < 4; i++) {
    const y = ceilAt(51.25 + i * 2.6, 1.0) - 0.05;
    k.box(IN, Mt.led, 50.5 + i * 2.6, 52.0 + i * 2.6, y - 0.04, y, 1.0 - 0.03, 1.0 + 0.03, { shadow: false });
  }

  // зал аэро-гидро: длинная гидромассажная ванна, две купели, дорожка, тёмные пилоны
  {
    const e: P2 = norm([D[0] - A[0], D[1] - A[1]]);
    const nN: P2 = norm([B[0] - A[0], B[1] - A[1]]);
    const at = (across: number, along: number): P2 => [A[0] + e[0] * across + nN[0] * along, A[1] + e[1] * across + nN[1] * along];
    const rot = Math.atan2(e[1], e[0]);
    const [lx, lz] = at(7, 5.75);
    pools.push({ spec: { x: lx, z: lz, base: AERO, w: 2.6, d: 8.5, depth: 1.1, radius: 0.25, rot }, rimW: 0.3, rimH: 0.2 });
    for (const along of [3.2, 8.3]) {
      const [fx, fz] = at(7, along);
      foam.push({ x: fx, z: fz, r: 1.5 });
    }
    for (const along of [3.4, 6.6]) {
      const [px, pz] = at(2.2, along);
      pools.push({ spec: { x: px, z: pz, base: AERO, w: 2.2, d: 2.6, depth: 1.4, radius: 0.15, rot }, rimW: 0.45, rimH: 0.5 });
    }
    runnerStrip(k,detail.runner,at(4.6,.8),at(4.6,10.4),AERO,1.22);
    poolTrim(k,detail,Mt.steel,lx,lz,rot,AERO,true);
    for(const along of [3.4,6.6]) {
      const [x,z]=at(2.2,along);
      poolTrim(k,detail,Mt.steel,x,z,rot,AERO,false);
    }
    // Stainless towel rack at the end of the water circuit.
    const rack=at(7.05,10.37);
    for(const side of [-.87,.87]){
      const [x,z]=at(7.05+side,10.37);
      k.cyl(IN,Mt.steel,.025,1.48,x,AERO,z,12);
      k.cyl(IN,Mt.steel,.13,.025,x,AERO,z,16);
    }
    for(const h of [.21,1.42]) k.obox(IN,Mt.steel,...rack,1.78,.036,AERO+h,AERO+h+.036,rot,{shadow:false});
    for(const [i,tint] of [0xfce6b2,0xd95132,0x34666b,0x173b46].entries()){
      const transform=(g:THREE.BufferGeometry)=>g.rotateY(-rot).translate(rack[0],AERO-.19,rack[1]);
      linen(k,detail.towels,transform,-.53+i*.335,.075,tint);
    }
    for (const [ac, al] of [[0.45, 4.8], [9.2, 4.8]] as P2[]) {
      const [cx, cz] = at(ac, al);
      k.obox(IN, Mt.column, cx, cz, 0.6, 0.6, AERO, HALL_TOP, rot, { collide: true, shadow: false });
    }
    const [sx, sz] = at(0.78, 4.8);
    k.plane(IN, Mt.signs, 0.45, 0.9, sx, AERO + 1.7, sz, Math.atan2(e[0], e[1]));
    // фермы: стропила к коньку, нижний пояс, стойка и раскосы
    for (const f of [0.1, 0.35, 0.6, 0.85]) {
      const w = lerp(A, B, f);
      const ea = lerp(D, C, f);
      const ri = lerp(w, ea, 0.5);
      const W = v3(w[0], HALL_TOP, w[1]);
      const Ea = v3(ea[0], HALL_TOP, ea[1]);
      const R = v3(ri[0], RIDGE - 0.15, ri[1]);
      k.beam(IN, Mt.truss, W, R, 0.12, 0.18);
      k.beam(IN, Mt.truss, R, Ea, 0.12, 0.18);
      const chord = HALL_TOP - .28;
      k.beam(IN, Mt.truss, v3(w[0], chord, w[1]), v3(ea[0], chord, ea[1]), .105, .16);
      k.beam(IN, Mt.truss, v3(ri[0], chord, ri[1]), R, .088, .088);
      for (const side of [W, Ea]) {
        const lower = side.clone().lerp(R, .49);
        lower.y = chord;
        k.beam(IN, Mt.truss, lower, R, .084, .084);
        k.beam(IN, Mt.truss, lower, side.clone().lerp(R, .26), .075, .075);
        k.beam(IN, Mt.truss, lower, side.clone().lerp(R, .57), .075, .075);
      }
      // тёплые линейные светильники между фермами
      const lamp=lerp(w,ea,.685);
      hangingLight(k,detail,lamp,rot,2.32,HALL_TOP,HALL_TOP-.84);
      if(f===.35||f===.85) lights.push([lamp[0],HALL_TOP-1.09,lamp[1],0xffcf97,19,7.3]);
    }
    const fill=at(2.5,4.1);
    lights.push([fill[0],AERO+3.4,fill[1],0xcceaff,9,6.8]);
    for (const across of [2.4,8.52]) {
      ducts(k,detail,Mt.duct,at(across,.06),at(across,10.69),HALL_TOP-.4);
    }
    // Recessed corrugations on the inside of both roof slopes.
    for(let i=0;i<42;i++){
      const t=(i+.5)/42;
      const w=lerp(A,B,t),ea=lerp(D,C,t),ri=lerp(w,ea,.5);
      const top=v3(ri[0],RIDGE-.08,ri[1]);
      for(const side of [w,ea]) k.beam(IN,detail.graphite,v3(side[0],HALL_TOP-.12,side[1]),top,.053,.06);
    }
  }

  // =====================================================================
  // СНАРУЖИ: деревянная купель с оградой, кольца-качели, навесы, дорожка из травы
  // =====================================================================
  {
    const [tx, tz] = [40.0, -5.0];
    k.box(S, Mt.wood, tx - 0.9, tx + 0.9, 0, 0.85, tz - 1.3, tz + 1.3, { collide: true, uv: 1.2 });
    k.box(S, Mt.coldWater, tx - 0.75, tx + 0.75, 0.6, 0.7, tz - 1.15, tz + 1.15, { shadow: false });
    for (const [x0, x1, z0, z1] of [[tx - 0.95, tx + 0.95, tz - 1.4, tz - 1.33], [tx - 0.95, tx + 0.95, tz + 1.33, tz + 1.4], [tx - 0.98, tx - 0.92, tz - 1.4, tz + 1.4]]) {
      k.box(S, Mt.wood, x0, x1, 0.85, 1.75, z0, z1, { uv: 1.2 });
    }
    for (const [rx, rz] of [[29.5, -3.6], [33.5, -5.2]] as P2[]) {
      const g = new THREE.TorusGeometry(0.8, 0.13, 10, 28);
      g.translate(rx, 0.95, rz);
      S.add(Mt.white, g, true, true);
      k.box(S, Mt.white, rx - 0.35, rx + 0.35, 0, 0.12, rz - 0.2, rz + 0.2);
      k.addCol(rx - 0.9, rx + 0.9, 0, 1.8, rz - 0.15, rz + 0.15);
    }
    for (const [gx, gz] of [[43.0, -9.4], [45.6, -10.4]] as P2[]) {
      for (const [ddx, ddz] of [[-0.9, -1.1], [0.9, -1.1], [-0.9, 1.1], [0.9, 1.1]]) {
        k.box(S, Mt.frameBlack, gx + ddx - 0.05, gx + ddx + 0.05, 0, 2.5, gz + ddz - 0.05, gz + ddz + 0.05, { collide: true });
      }
      k.box(S, Mt.frameBlack, gx - 1.0, gx + 1.0, 2.5, 2.62, gz - 1.2, gz + 1.2);
      k.box(S, Mt.snow, gx - 1.0, gx + 1.0, 2.62, 2.72, gz - 1.2, gz + 1.2, { shadow: false });
    }
    k.box(S, Mt.turf, 14.5, 15.9, 0.0, 0.035, -5.4, 3.3, { shadow: false });
  }

  // Только крупные непрозрачные детали. Сам пол нельзя рисовать в его же отражение.
  const reflected = new Set<THREE.Material>([
    Mt.veneer, Mt.darkPanel, Mt.truss, Mt.duct, Mt.column, Mt.steel,
    Mt.neon, Mt.led, detail.diffuser, detail.graphite, detail.towels,
  ]);
  for (const kit of [kW, kE]) {
    const sh = new THREE.Group();
    const ins = new THREE.Group();
    kit.flush(sh, ins, raycast);
    for (const child of ins.children) {
      if (child instanceof THREE.Mesh && reflected.has(child.material)) child.layers.enable(BATH_REFLECTION_LAYER);
    }
    shell.add(sh);
    inside.add(ins);
  }
  const foundation = new THREE.Group();
  fixed.flush(foundation, foundation, raycast);
  return {
    lights, foundation, supports: fixed.colliders,
    shell, inside, colliders: [...kW.colliders, ...kE.colliders], raycastTargets: raycast,
    pools, foam, glows, doors: doorSpecs, passages, rooms,
  };

  // ---------------------------------------------------------------------
  // составные элементы
  // ---------------------------------------------------------------------

  function xz3(p: P2, y: number): [number, number, number] {
    return [p[0], y, p[1]];
  }

  /**
   * Витраж по отрезку a→b: стекло FLOOR..top, импосты через ~1,6 м, ригель, фриз до кровли.
   * doors: [s0, s1, open] — проём (open: распахнутые створки, прохода не закрывает) или
   * закрытая дверь в раме.
   */
  function glazing(a: P2, c: P2, top: number, doors: Array<[number, number, boolean]> = [], base = 0, glass = Mt.glass, outside = false): void {
    if (base > 0) k.seg(S, Mt.clad, a, c, 0, base, 0.25, { uv: surf.scale('siding'), collide: true });
    const len = Math.hypot(c[0] - a[0], c[1] - a[1]);
    const u: P2 = [(c[0] - a[0]) / len, (c[1] - a[1]) / len];
    const at = (s: number): P2 => [a[0] + u[0] * s, a[1] + u[1] * s];
    if (base === AERO && top === HALL_TOP) {
      const reflection = a === D ? surf.sides : surf.windows;
      reflection.add(2, at(len / 2), (base + top) / 2, [u[1], -u[0]], len, top - base);
    }
    const openings = doors.filter((d) => d[2]).map((d) => [d[0], d[1]] as P2).sort((p, q) => p[0] - q[0]);
    // стекло и коллайдер — кусками между проёмами
    let s = 0;
    for (const [o0, o1] of [...openings, [len, len] as P2]) {
      if (o0 > s + 0.02) {
        k.seg(S, glass, at(s), at(o0), base + FLOOR, top, 0.04, { solid: true, shadow: false });
        k.seg(S, Mt.frameBlack, at(s), at(o0), base + FLOOR, base + FLOOR + 0.08, 0.12, { shadow: false });
        k.segCollide(at(s), at(o0), base, Math.max(top, ROOF), 0.4, 1);
      }
      s = o1;
    }
    for (const [o0, o1] of openings) {
      k.seg(S, glass, at(o0), at(o1), base + 2.6, top, 0.04, { solid: true, shadow: false });
      k.seg(S, Mt.frameBlack, at(o0), at(o1), base + 2.5, base + 2.6, 0.16, { shadow: false });
      k.segCollide(at(o0), at(o1), base + 2.5, Math.max(top, ROOF), 0.4, 1);
      // Две створки с общей ручкой управления.
      const ni = inwardNormal(a, c, BATH_OUTLINE);
      if (outside) { ni[0] *= -1; ni[1] *= -1; }
      const w = (o1 - o0) / 2 - 0.04;
      const pair = `bk-${a[0].toFixed(1)}-${o0.toFixed(1)}`;
      doorSpecs.push(
        { hinge: at(o0 + 0.04), dir: u, openTo: ni, w, y0: base + FLOOR, h: 2.46, kind: 'glass', pair, frame: 0x1d2024 },
        { hinge: at(o1 - 0.04), dir: [-u[0], -u[1]], openTo: ni, w, y0: base + FLOOR, h: 2.46, kind: 'glass', pair, frame: 0x1d2024 },
      );
    }
    const n = Math.max(1, Math.round(len / 1.6));
    for (let i = 0; i <= n; i++) {
      const si = (len * i) / n;
      if (openings.some(([o0, o1]) => si > o0 + 0.05 && si < o1 - 0.05)) continue;
      k.seg(S, Mt.frameBlack, at(Math.max(0, si - 0.04)), at(Math.min(len, si + 0.04)), base + FLOOR, top, 0.14, { shadow: false });
    }
    // ригели — сетка ~1,8 м по высоте, как на фото; ниже 2,7 м — только между дверями
    const gaps = doors.map((d) => [d[0], d[1]] as P2).sort((p, q) => p[0] - q[0]);
    const rows = Math.max(1, Math.round((top - base) / 1.8));
    for (let i = 1; i < rows; i++) {
      const y = base + ((top - base) * i) / rows;
      if (y < base + 2.7) {
        let s0 = 0;
        for (const [o0, o1] of [...gaps, [len, len] as P2]) {
          if (o0 > s0 + 0.02) k.seg(S, Mt.frameBlack, at(s0), at(o0), y, y + 0.07, 0.12, { shadow: false });
          s0 = Math.max(s0, o1);
        }
      } else k.seg(S, Mt.frameBlack, a, c, y, y + 0.07, 0.12, { shadow: false });
    }
    k.seg(S, Mt.frameBlack, a, c, top - 0.08, top, 0.12, { shadow: false });
    if (top < ROOF - 0.01) k.seg(S, Mt.clad, a, c, top, ROOF, 0.3, { uv: surf.scale('siding'), rotateUV: true });
    for (const [d0, d1, open] of doors) {
      if (open) continue;
      for (const sd of [d0, d1]) k.seg(S, Mt.frameBlack, at(sd - 0.05), at(sd + 0.05), base + FLOOR, base + 2.5, 0.16, { shadow: false });
      k.seg(S, Mt.frameBlack, at(d0), at(d1), base + 2.4, base + 2.5, 0.16, { shadow: false });
    }
  }

  /**
   * Глухая стена с обшивкой (тёмная доска): окна-полосы [s0, s1] на высоте wy0..wy1,
   * проёмы-двери [s0, s1] (открыты — проход).
   */
  function cladWall(a: P2, c: P2, windows: Array<[number, number]>, openDoors: Array<[number, number]> = [], wy0 = 3.6, wy1 = 5.0): void {
    const len = Math.hypot(c[0] - a[0], c[1] - a[1]);
    const u: P2 = [(c[0] - a[0]) / len, (c[1] - a[1]) / len];
    const ni = inwardNormal(a, c, BATH_OUTLINE);
    // стена — внутрь от линии контура на 0,25 (снаружи — линия фасада)
    const at = (s: number, off = 0.125): P2 => [a[0] + u[0] * s + ni[0] * off, a[1] + u[1] * s + ni[1] * off];
    const cuts = [...windows.map(([s0, s1]) => [s0, s1, wy0, wy1]), ...openDoors.map(([s0, s1]) => [s0, s1, 0, 2.6])].sort((p, q) => p[0] - q[0]);
    // solid: стена — цель лучей (камера не выходит сквозь неё наружу, пули попадают)
    const clad: KitOpts = { uv: surf.scale('siding'), rotateUV: true, solid: true };
    let s = 0;
    for (const [s0, s1, y0, y1] of [...cuts, [len, len, 0, ROOF]]) {
      if (s0 > s + 0.01) k.seg(S, Mt.clad, at(s), at(s0), 0, ROOF, 0.25, clad);
      if (s1 > s0) {
        if (y0 > 0) k.seg(S, Mt.clad, at(s0), at(s1), 0, y0, 0.25, clad);
        k.seg(S, Mt.clad, at(s0), at(s1), y1, ROOF, 0.25, clad);
        if (y0 > 0) k.seg(S, Mt.glass, at(s0, 0.05), at(s1, 0.05), y0, y1, 0.04, { solid: true, shadow: false });
      }
      s = Math.max(s, s1);
    }
    // коллайдер: вся стена, кроме дверных проёмов
    let cs = 0;
    for (const [o0, o1] of [...openDoors.sort((p, q) => p[0] - q[0]), [len, len] as P2]) {
      if (o0 > cs + 0.01) k.segCollide(at(cs), at(o0), 0, ROOF, 0.3);
      cs = o1;
    }
    for (const [o0, o1] of openDoors) {
      k.segCollide(at(o0), at(o1), 2.6, ROOF, 0.3);
      // глухая двустворчатая дверь, распахнута наружу (Doors.ts: игрок может закрыть)
      const no: P2 = [-ni[0], -ni[1]];
      const w = (o1 - o0) / 2 - 0.05;
      const pair = `bk-${a[0].toFixed(1)}-${o0.toFixed(1)}`;
      doorSpecs.push(
        { hinge: at(o0 + 0.05, 0.02), dir: u, openTo: no, w, y0: FLOOR, h: 2.55, kind: 'solid', pair, frame: 0x2b2e33 },
        { hinge: at(o1 - 0.05, 0.02), dir: [-u[0], -u[1]], openTo: no, w, y0: FLOOR, h: 2.55, kind: 'solid', pair, frame: 0x2b2e33 },
      );
    }
  }

  /** Двускатная кровля зала аэро-гидро: скаты со снегом, стеклянный фронтон на север, глухой на юг. */
  function aeroHydroRoof(): void {
    const rN = lerp(B, C, 0.5);
    const rS = lerp(A, D, 0.5);
    const over = 0.35;
    const ext = (p: P2, q: P2, t: number): P2 => [p[0] + (p[0] - q[0]) * t, p[1] + (p[1] - q[1]) * t];
    const quad = (mat: THREE.Material, p: THREE.Vector3[], b = S, solid = true) => {
      const g = new THREE.BufferGeometry();
      const pos = [p[0], p[1], p[2], p[0], p[2], p[3]].flatMap((v) => [v.x, v.y, v.z]);
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1], 2));
      g.computeVertexNormals();
      applyWorldUV(g, new THREE.Vector3(), 2);
      b.add(mat, g, solid, true);
    };
    const lift = 0.12;
    // западный и восточный скаты (с выносом за стены)
    for (const [w0, w1] of [[A, B], [D, C]] as Array<[P2, P2]>) {
      const r0 = rS;
      const r1 = rN;
      const e0 = ext(w0, r0, over / 5);
      const e1 = ext(w1, r1, over / 5);
      const y0 = HALL_TOP - 0.25;
      const corners = [v3(e0[0], y0, e0[1]), v3(e1[0], y0, e1[1]), v3(r1[0], RIDGE, r1[1]), v3(r0[0], RIDGE, r0[1])];
      quad(Mt.roofIn, corners);
      quad(Mt.snowRoof, corners.map((p) => p.clone().setY(p.y + lift)), S, false);
    }
    // фронтоны: северный — стекло с импостами, южный — обшивка
    const tri = (mat: THREE.Material, p: P2, q: P2, ridge: P2, b = S) => {
      const g = new THREE.BufferGeometry();
      const pos = [p[0], HALL_TOP, p[1], q[0], HALL_TOP, q[1], ridge[0], RIDGE, ridge[1]];
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0.5, 1], 2));
      g.computeVertexNormals();
      applyWorldUV(g, new THREE.Vector3(), surf.scale('siding'), true);
      b.add(mat, g, false, false);
    };
    tri(Mt.glass, B, C, rN);
    tri(Mt.cladDouble, A, D, rS);
    for (const t of [0.2, 0.35, 0.5, 0.65, 0.8]) {
      const p = lerp(B, C, t);
      const h = HALL_TOP + (RIDGE - HALL_TOP) * (1 - Math.abs(t - 0.5) * 2);
      k.box(S, Mt.frameBlack, p[0] - 0.04, p[0] + 0.04, HALL_TOP, h, p[1] - 0.06, p[1] + 0.06);
    }
    k.beam(S, Mt.frameBlack, v3(B[0], HALL_TOP, B[1]), v3(rN[0], RIDGE, rN[1]), 0.1, 0.12);
    k.beam(S, Mt.frameBlack, v3(rN[0], RIDGE, rN[1]), v3(C[0], HALL_TOP, C[1]), 0.1, 0.12);
  }

  /** Повёрнутый по коридору саун глухой блок (оси M: x вдоль, z поперёк). */
  function mblock(mat: THREE.Material, x0: number, x1: number, z0: number, z1: number, top: number): void {
    const poly: P2[] = [M(x0, z0), M(x1, z0), M(x1, z1), M(x0, z1)];
    k.prism(IN, mat, poly, FLOOR, top, { uv: 1.2, shadow: false });
    k.polyCollide(poly, FLOOR, top);
  }

  /**
   * Сауна с входом (с 05.12.2026). P(s, d) — точка в осях блока саун: s вдоль фасада, d вглубь
   * (от фасада к задней стене); ang — направление оси s по (x, z). sA..sB и dF..dB — оси стен
   * (середина толщины). Фасад по фото: стеклянная створка ~1 м на петлях слева — открывается
   * наружу, по умолчанию распахнута, E закрывает (Doors.ts) — и глухое тонированное стекло до
   * правого косяка (half — полуширина остекления), над ними притолока. Внутри — вагонка, полки
   * в два яруса с подсветкой под кромкой, каменка в углу у фасада, шайка с ковшом, термометр,
   * бра. Полки и печь — препятствия «без пола» (FlowField, noFloor): с полка игрок достижим.
   */
  function saunaRoom(P: (s: number, d: number) => P2, ang: number, sA: number, sB: number, dF: number, dB: number, half: number, key: string): void {
    const t = 0.15;
    const ux = Math.cos(ang);
    const uz = Math.sin(ang);
    const [ox, oz] = P(0, 0);
    // коллайдер косой стены — полосы-боксы, они шире стены: у проёма их концы подрезаем
    const trim = (th: number) => (th / 2) * (Math.abs(ux) + Math.abs(uz));
    const c = (sA + sB) / 2;
    const g0 = c - half;              // косяк петель
    const gm = g0 + SAUNA_DOOR_W;     // импост: створка | глухое стекло
    const g1 = c + half;
    const dG = dF - t / 2 + 0.04;     // плоскость остекления — у наружной грани фасада
    const sI0 = sA + t / 2;           // внутренние грани стен
    const sI1 = sB - t / 2;
    const dI0 = dF + t / 2;
    const dI1 = dB - t / 2;
    const L = 0.02;                   // вагонка поверх стен
    /** Геометрия в осях сауны (x = s, y, z = d) — в мир. */
    const place = (g: THREE.BufferGeometry): THREE.BufferGeometry => g.rotateY(-ang).translate(ox, 0, oz);
    /**
     * Брус в осях сауны; tile — UV по граням в осях сауны (доски идут вдоль s, alongD — сверху
     * вдоль d: боковой полок), solid — в цели лучей.
     */
    const sbox = (mat: THREE.Material, s0: number, s1: number, d0: number, d1: number, y0: number, y1: number, tile = 0, solid = false, alongD = false): void => {
      const g = new THREE.BoxGeometry(s1 - s0, y1 - y0, d1 - d0).translate((s0 + s1) / 2, (y0 + y1) / 2, (d0 + d1) / 2);
      if (tile) localUV(g, tile, alongD);
      IN.add(mat, place(g), solid, false);
    };
    const rect = (s0: number, s1: number, d0: number, d1: number): P2[] => [P(s0, d0), P(s1, d0), P(s1, d1), P(s0, d1)];
    /** Полок или печь: препятствие, на которое запрыгивают, но не «пол» для поиска пути. */
    const perch = (s0: number, s1: number, d0: number, d1: number, top: number): void => {
      for (const col of scanStrips(rect(s0, s1, d0, d1), FLOOR, top, 0.25)) {
        col.noFloor = true;
        k.colliders.push(col);
      }
    };

    // --- стены: задняя, боковые между фасадом и задней (без наложений граней), фасад по краям
    const wall = { uv: 2.4, shadow: false };
    k.seg(IN, Mt.veneer, P(sA - t / 2, dB), P(sB + t / 2, dB), FLOOR, DECK_BOT, t, { ...wall, collide: true });
    for (const s of [sA, sB]) k.seg(IN, Mt.veneer, P(s, dF + t / 2), P(s, dB - t / 2), FLOOR, DECK_BOT, t, { ...wall, collide: true });
    k.seg(IN, Mt.veneer, P(sA - t / 2, dF), P(g0, dF), FLOOR, DECK_BOT, t, wall);
    k.segCollide(P(sA - t / 2, dF), P(g0 - trim(t), dF), FLOOR, DECK_BOT, t);
    k.seg(IN, Mt.veneer, P(g1, dF), P(sB + t / 2, dF), FLOOR, DECK_BOT, t, { ...wall, collide: true });
    k.seg(IN, Mt.veneer, P(g0, dF), P(g1, dF), SAUNA_FRONT_TOP, DECK_BOT, t, wall); // притолока

    // --- остекление: стальной профиль, глухое бронзовое стекло; створка — в Doors.ts
    const bar = (s0: number, s1: number, y0: number, y1: number) => sbox(Mt.steel, s0, s1, dG - 0.03, dG + 0.03, y0, y1);
    bar(g0, g0 + 0.03, FLOOR, SAUNA_FRONT_TOP);
    bar(gm, gm + 0.05, FLOOR, SAUNA_FRONT_TOP);
    bar(g1 - 0.03, g1, FLOOR, SAUNA_FRONT_TOP);
    bar(g0, g1, SAUNA_FRONT_TOP - 0.04, SAUNA_FRONT_TOP);
    sbox(Mt.glassBronze, gm + 0.05, g1 - 0.03, dG - 0.01, dG + 0.01, FLOOR + 0.02, SAUNA_FRONT_TOP - 0.04, 0, true);
    k.segCollide(P(gm + trim(0.1), dG), P(g1, dG), FLOOR, SAUNA_FRONT_TOP, 0.1, 1);
    doorSpecs.push({
      hinge: P(g0 + 0.02, dG), dir: [ux, uz], openTo: [uz, -ux],
      w: SAUNA_DOOR_W - 0.04, y0: FLOOR + 0.01, h: SAUNA_FRONT_TOP - 0.06 - FLOOR,
      kind: 'glass', pair: key, frame: 0xc4c9cf, glass: Mt.glassBronze, frameless: true, interior: true,
    });
    // проём ~1 м уже правила поиска пути (2,4 м): поле прорезается по оси двери
    const clear = gm - g0 - 0.03;
    const [px, pz] = P(g0 + 0.03 + clear / 2, dF);
    passages.push({ x: px, z: pz, ux, uz, half: clear / 2 - 0.015, depth: t / 2 + 0.8, y: FLOOR });

    // --- внутри: вагонка по стенам и потолку
    sbox(Mt.lining, sI0, sI1, dI1 - L, dI1, FLOOR, SAUNA_CEIL, 1.2, true);
    sbox(Mt.lining, sI0, sI0 + L, dI0, dI1 - L, FLOOR, SAUNA_CEIL, 1.2, true);
    sbox(Mt.lining, sI1 - L, sI1, dI0, dI1 - L, FLOOR, SAUNA_CEIL, 1.2, true);
    sbox(Mt.lining, sI0 + L, g0, dI0, dI0 + L, FLOOR, SAUNA_CEIL, 1.2, true);
    sbox(Mt.lining, g1, sI1 - L, dI0, dI0 + L, FLOOR, SAUNA_CEIL, 1.2, true);
    sbox(Mt.lining, g0, g1, dI0, dI0 + L, SAUNA_FRONT_TOP, SAUNA_CEIL, 1.2, true);
    sbox(Mt.lining, sI0, sI1, dI0, dI1, SAUNA_CEIL, SAUNA_CEIL + 0.03, 1.2, true);

    // --- полки в два яруса вдоль задней стены: доски с зазорами, подступенки с отступом,
    //     тёплая подсветка под кромками, спинка из двух досок
    const lowD = dI1 - 1.35;          // кромка нижнего полка
    const upD = dI1 - 0.75;           // кромка верхнего
    sbox(Mt.benchWood, sI0 + L, sI1 - L, lowD, upD, 0.45, 0.5, 0.6, true);
    sbox(Mt.benchWood, sI0 + L, sI1 - L, upD, dI1 - L, 0.9, 0.95, 0.6, true);
    sbox(Mt.lining, sI0 + L, sI1 - L, lowD + 0.05, lowD + 0.07, FLOOR, 0.45, 1.2, true);
    sbox(Mt.lining, sI0 + L, sI1 - L, upD + 0.05, upD + 0.07, 0.5, 0.9, 1.2, true);
    sbox(Mt.glowWarm, sI0 + 0.06, sI1 - 0.06, lowD + 0.03, lowD + 0.05, 0.42, 0.44);
    sbox(Mt.glowWarm, sI0 + 0.06, sI1 - 0.06, upD + 0.03, upD + 0.05, 0.87, 0.89);
    for (const y of [1.3, 1.5]) sbox(Mt.benchWood, sI0 + 0.1, sI1 - 0.1, dI1 - L - 0.035, dI1 - L, y, y + 0.09, 0.6, true);
    perch(sI0, sI1, lowD, dI1, 0.5);
    perch(sI0, sI1, upD, dI1, 0.95);
    // глубокие сауны корпуса 12–16 (~8 м): полки буквой Г — ещё вдоль стены у петель двери,
    // от 2,2 м за фасадом (вход и печь свободны)
    const deep = dI1 - dI0 > 6;
    if (deep) {
      const dS = dI0 + 2.2;
      sbox(Mt.benchWood, sI0 + L, sI0 + 0.6, dS, upD, 0.9, 0.95, 0.6, true, true);
      sbox(Mt.benchWood, sI0 + 0.6, sI0 + 1.2, dS, lowD, 0.45, 0.5, 0.6, true, true);
      sbox(Mt.lining, sI0 + 0.53, sI0 + 0.55, dS, upD, 0.5, 0.9, 1.2, true);
      sbox(Mt.lining, sI0 + 1.13, sI0 + 1.15, dS, lowD, FLOOR, 0.45, 1.2, true);
      sbox(Mt.lining, sI0 + L, sI0 + 1.2, dS, dS + 0.02, FLOOR, 0.45, 1.2, true);
      sbox(Mt.lining, sI0 + L, sI0 + 0.6, dS, dS + 0.02, 0.5, 0.9, 1.2, true);
      sbox(Mt.glowWarm, sI0 + 0.55, sI0 + 0.57, dS + 0.05, upD - 0.05, 0.87, 0.89);
      sbox(Mt.glowWarm, sI0 + 1.15, sI0 + 1.17, dS + 0.05, lowD - 0.05, 0.42, 0.44);
      perch(sI0, sI0 + 1.2, dS, lowD, 0.5);
      perch(sI0, sI0 + 0.6, dS, upD, 0.95);
    }
    // решётка-трап на полу перед полками
    sbox(Mt.benchWood, sI0 + (deep ? 1.35 : 0.2), sI1 - 0.2, lowD - 0.75, lowD - 0.05, FLOOR, FLOOR + 0.025, 0.6);

    // --- каменка в углу у фасада: чёрный корпус, камни в стальной сетке, ограждение из реек
    const k0 = sI1 - 0.75;
    const k1 = sI1 - 0.15;
    const e0 = dI0 + 0.35;
    const e1 = dI0 + 0.95;
    sbox(Mt.black, k0, k1, e0, e1, FLOOR, 0.72, 0, true);
    for (const [s, d] of [[k0, e0], [k1, e0], [k0, e1], [k1, e1]]) sbox(Mt.steel, s - 0.012, s + 0.012, d - 0.012, d + 0.012, 0.72, 1.0);
    for (const y of [0.86, 0.99]) {
      for (const d of [e0, e1]) sbox(Mt.steel, k0, k1, d - 0.008, d + 0.008, y - 0.008, y + 0.008);
      for (const s of [k0, k1]) sbox(Mt.steel, s - 0.008, s + 0.008, e0, e1, y - 0.008, y + 0.008);
    }
    const rr = rng(Math.round(sA * 100) + 1207);
    for (let i = 0; i < 16; i++) {
      const g = new THREE.IcosahedronGeometry(0.065 + rr() * 0.04, 0);
      g.scale(1, 0.7 + rr() * 0.3, 1);
      g.rotateY(rr() * 6.28);
      g.translate(k0 + 0.07 + rr() * (k1 - k0 - 0.14), 0.76 + rr() * 0.18, e0 + 0.07 + rr() * (e1 - e0 - 0.14));
      k.pgeo(place(g), [0x5d5a56, 0x6f6b66, 0x4a4845, 0x807b75][i % 4]);
    }
    const gs = k0 - 0.13;             // ограждение: к залу (по d) и к двери (по s)
    const gd = e1 + 0.13;
    const slat = (s0: number, s1: number, d0: number, d1: number) =>
      k.pgeo(place(new THREE.BoxGeometry(s1 - s0, 0.86, d1 - d0).translate((s0 + s1) / 2, FLOOR + 0.12 + 0.43, (d0 + d1) / 2)), 0xd6a468);
    for (let s = gs; s < sI1 - 0.06; s += 0.12) slat(s, s + 0.05, gd - 0.03, gd);
    for (let d = dI0 + 0.08; d < gd - 0.06; d += 0.12) slat(gs, gs + 0.03, d, d + 0.05);
    for (const y of [0.15, 0.95]) {
      sbox(Mt.benchWood, gs, sI1 - L, gd - 0.035, gd, y, y + 0.05, 0.6);
      sbox(Mt.benchWood, gs, gs + 0.035, dI0 + L, gd, y, y + 0.05, 0.6);
    }
    perch(gs - 0.02, sI1, dI0, gd + 0.02, 1.0);

    // --- шайка с ковшом на нижнем полке, термометр на стене у двери
    const bs = sI1 - 0.45;
    const bd = lowD + 0.3;
    k.pgeo(place(new THREE.CylinderGeometry(0.16, 0.13, 0.2, 14).translate(bs, 0.6, bd)), 0xa8763f);
    k.pgeo(place(new THREE.TorusGeometry(0.158, 0.01, 6, 18).rotateX(Math.PI / 2).translate(bs, 0.66, bd)), 0x9a9ea3);
    k.pgeo(place(new THREE.CylinderGeometry(0.05, 0.04, 0.06, 10).translate(bs - 0.32, 0.53, bd)), 0xa8763f);
    k.pgeo(place(new THREE.BoxGeometry(0.025, 0.02, 0.34).translate(bs - 0.32, 0.535, bd - 0.2)), 0x8a5a2c);
    k.pgeo(place(new THREE.BoxGeometry(0.02, 0.26, 0.09).translate(sI0 + L + 0.01, 1.6, dI0 + 0.7)), 0xb07a45);
    k.pgeo(place(new THREE.BoxGeometry(0.006, 0.17, 0.012).translate(sI0 + L + 0.022, 1.6, dI0 + 0.7)), 0xc0302a);

    // --- бра за деревянной решёткой над верхним полком, светящаяся полоса под карнизом
    sbox(Mt.glowWarm, c - 0.22, c + 0.22, dI1 - L - 0.03, dI1 - L, 2.08, 2.32);
    for (let i = 0; i < 5; i++) sbox(Mt.benchWood, c - 0.25 + i * 0.115, c - 0.21 + i * 0.115, dI1 - L - 0.1, dI1 - L - 0.06, 2.03, 2.37, 0.6);
    for (const y of [2.0, 2.37]) sbox(Mt.benchWood, c - 0.27, c + 0.27, dI1 - L - 0.1, dI1 - L, y, y + 0.03, 0.6);
    sbox(Mt.glowWarm, sI0 + 0.15, sI1 - 0.15, dI1 - L - 0.02, dI1 - L, SAUNA_CEIL - 0.08, SAUNA_CEIL - 0.05);
    sbox(Mt.benchWood, sI0 + L, sI1 - L, dI1 - L - 0.1, dI1 - L - 0.08, SAUNA_CEIL - 0.13, SAUNA_CEIL - 0.03, 0.6);

    // --- халаты на крючках справа от остекления (снаружи)
    const robes = [0xf5efe4,0x4a8298,0xb34642,0x285953,0xc0ad99,0x354754,0xc9834b];
    const front=dF-t/2;
    for(const [s0,s1] of [[sA,g0],[g1,sB]]) {
      sbox(Mt.darkPanel,s0,s1,front-.016,front,.04,.113,1.2);
      sbox(Mt.steel,s0,s1,front-.018,front,.113,.121);
    }
    // Slim jambs, shadow strip and recessed threshold at the sauna entrance.
    for(const s of [g0-.032,g1+.032]) sbox(Mt.darkPanel,s-.032,s+.032,front-.022,front,.04,2.216,1.2);
    sbox(Mt.darkPanel,g0,g1,front-.022,front,2.15,2.216,1.2);
    sbox(Mt.steel,g0,g1,front-.046,dF+.065,.033,.052);
    let hung = 0;
    for (; hung < 3; hung++) {
      const s = g1 + 0.35 + hung * 0.32;
      if (s > sB - 0.2) break;
      sbox(Mt.steel,s-.012,s+.012,front-.098,front,1.599,1.622);
      sbox(Mt.steel,s-.012,s+.012,front-.098,front-.078,1.615,1.651);
      linen(k,detail.towels,place,s,front,robes[(hung+Math.round(sA+1))%robes.length]);
    }
    if (hung > 0) sbox(Mt.steel, g1 + 0.2, g1 + 0.52 + (hung - 1) * 0.32, dF - t / 2 - 0.02, dF - t / 2, 1.62, 1.65);

    // --- тёплый свет: общий точечный источник интерьера переезжает сюда, когда игрок внутри
    //     или у двери (Level.updateRoomLight) — лишних источников (и перекомпиляции) нет
    const [lx, lz] = P(c, dI0 + (dI1 - dI0) * 0.55);
    rooms.push({
      zones: [rect(sI0, sI1, dI0, dI1), rect(g0 - 0.6, g1 + 0.6, dF - t / 2 - 1.8, dF)],
      y: FLOOR, light: v3(lx, 1.75, lz), color: 0xffb070, intensity: deep ? 7 : 5.5, distance: deep ? 8 : 6.5,
    });
  }

  /** Закрытая дверь на стене (по осям мира): along — полотно вдоль оси, face — сторона. */
  function closedDoor(b: typeof IN, q: number, p0: number, p1: number, face: 'n' | 's' | 'e' | 'w', mat: THREE.Material, sign?: THREE.Material): void {
    const sgn = face === 's' || face === 'e' ? 1 : -1;
    if (face === 'n' || face === 's') {
      k.box(b, mat, p0, p1, FLOOR, 2.2, q, q + sgn * 0.04, { shadow: false });
      k.box(b, Mt.steel, p1 - 0.18, p1 - 0.1, 0.95, 1.0, q + sgn * 0.04, q + sgn * 0.08, { shadow: false });
      if (sign) k.plane(b, sign, 0.3, 0.3, (p0 + p1) / 2, 2.55, q + sgn * 0.01, face);
    } else {
      k.box(b, mat, q, q + sgn * 0.04, FLOOR, 2.2, p0, p1, { shadow: false });
      k.box(b, Mt.steel, q + sgn * 0.04, q + sgn * 0.08, 0.95, 1.0, p1 - 0.18, p1 - 0.1, { shadow: false });
      if (sign) k.plane(b, sign, 0.3, 0.3, q + sgn * 0.05, 2.55, (p0 + p1) / 2, face);
    }
  }

  /**
   * Западный торец у дороги (рельеф, фото 04.12.2026): двор на 2 м ниже пола БК.
   * Цоколь в том же сайдинге до земли, дверь на уровне дороги под козырьком с фонарём,
   * лестница с ограждением на кровлю у северного угла, светящаяся вывеска «Баден Баден».
   */
  function westEnd(): void {
    const len = Math.hypot(P9[0] - P1[0], P9[1] - P1[1]);
    const u: P2 = [(P9[0] - P1[0]) / len, (P9[1] - P1[1]) / len];
    const ni = inwardNormal(P1, P9, BATH_OUTLINE);
    const out: P2 = [-ni[0], -ni[1]];
    const at = (s: number, off = 0): P2 => [P1[0] + u[0] * s + out[0] * off, P1[1] + u[1] * s + out[1] * off];
    const ground = (s: number) => terrainHeight(...at(s, 0.6));
    const faceAng = Math.atan2(out[0], out[1]); // поворот плоскости лицом наружу
    const xw = Math.hypot(XW[0] - P1[0], XW[1] - P1[1]); // где кончается обшивка и начинается витраж
    const sidingUV: KitOpts = { uv: surf.scale('siding'), rotateUV: true, solid: true };

    // цоколь: куски по 0,5 м с низом по земле двора (у юго-западного угла он сходит на нет)
    const T = 0.3;
    let a = 0;
    while (a < len - 1e-3) {
      const b = Math.min(len, a + 0.5);
      const low = Math.min(ground(a), ground(b)) - 0.2;
      if (low < FLOOR - 0.25) {
        k.seg(S, Mt.clad, at(a, T / 2), at(b, T / 2), low, FLOOR + 0.07, T, sidingUV);
        k.segCollide(at(a, T / 2), at(b, T / 2), low, FLOOR + 0.07, T + 0.05);
      }
      a = b;
    }
    // отлив по верху цоколя
    k.seg(S, Mt.frameBlack, at(0, T / 2 + 0.02), at(len, T / 2 + 0.02), FLOOR + 0.07, FLOOR + 0.1, T + 0.06, { shadow: false });

    // дверь на уровне дороги (служебная, закрыта), рама, ручка
    const d0 = xw - 2.3;
    const d1 = xw - 1.3;
    const g = ground((d0 + d1) / 2);
    k.seg(S, Mt.doorDark, at(d0, T + 0.01), at(d1, T + 0.01), g, g + 2.08, 0.04, { shadow: false });
    for (const sd of [d0, d1]) k.seg(S, Mt.frameBlack, at(sd - 0.04, T + 0.02), at(sd + 0.04, T + 0.02), g, g + 2.12, 0.06, { shadow: false });
    k.seg(S, Mt.frameBlack, at(d0, T + 0.02), at(d1, T + 0.02), g + 2.08, g + 2.14, 0.06, { shadow: false });
    k.seg(S, Mt.steel, at(d1 - 0.16, T + 0.05), at(d1 - 0.1, T + 0.05), g + 1.0, g + 1.04, 0.05, { shadow: false });
    // козырёк на двух стойках, снег сверху; фонарь над дверью
    const c0 = d0 - 0.35;
    const c1 = d1 + 0.35;
    const cy = g + 2.6;
    k.seg(S, Mt.frameBlack, at(c0, 0.65), at(c1, 0.65), cy, cy + 0.12, 1.3);
    k.seg(S, Mt.snow, at(c0, 0.65), at(c1, 0.65), cy + 0.12, cy + 0.2, 1.24, { shadow: false });
    for (const sc of [c0 + 0.06, c1 - 0.06]) {
      const [px, pz] = at(sc, 1.24);
      k.box(S, Mt.frameBlack, px - 0.04, px + 0.04, g, cy, pz - 0.04, pz + 0.04);
      k.addCol(px - 0.06, px + 0.06, g, cy, pz - 0.06, pz + 0.06);
    }
    const [lx, lz] = at((d0 + d1) / 2, T + 0.08);
    k.box(S, Mt.led, lx - 0.09, lx + 0.09, g + 2.3, g + 2.44, lz - 0.06, lz + 0.06, { shadow: false });
    const [gx, gz] = at((d0 + d1) / 2, 1.6);
    glows.push([gx, g, gz, 3.2]);

    // Выход через разрыв верхнего обруча на заснеженный скат.
    const ls = 1.42, lo = .54;
    const y0 = terrainHeight(...ladderPoint(.96));
    const top = bathRoofAt(...ladderPoint(-.8));
    const y1 = top + 1.04;
    const ladder = Mt.frameBlack.clone();
    ladder.userData.fall = 3;
    const p3 = (s: number, off: number, y: number) => {
      const [x, z] = at(s, off);
      return v3(x, y, z);
    };
    // Folded metal returns, snow lip, icicles and warm service light at the western canopy.
    k.beam(S,Mt.frameBlack,p3(c0,1.308,cy+.061),p3(c1,1.308,cy+.061),.065,.124);
    k.beam(S,Mt.snow,p3(c0,1.314,cy+.156),p3(c1,1.314,cy+.156),.103,.083);
    const frost=rng(219);
    for(let j=0;j<20;j++) {
      const length=.05+frost()**3*.291, radius=.011+length*.042;
      const t=p3(c0+.02+j*(c1-c0-.04)/20,1.35,cy+.126-length*.5);
      S.add(Mt.ice,new THREE.ConeGeometry(radius,length,6).rotateX(Math.PI)
        .translate(t.x,t.y,t.z),false,false);
    }
    const porchLight=new THREE.MeshBasicMaterial({color:0xffda8c});
    porchLight.userData.fall=1;
    const light=p3((d0+d1)/2,T+.168,g+2.36);
    S.add(porchLight,new THREE.SphereGeometry(.089,12,8).translate(light.x,light.y,light.z),false,false);
    for (const rs of [ls - 0.37, ls + 0.37]) {
      k.beam(S, ladder, p3(rs, lo, y0), p3(rs, lo, y1), 0.05, 0.05);
      for (const y of [y0 + 0.4, (y0 + y1) / 2, y1 - 1.3]) k.beam(S, ladder, p3(rs, 0.02, y), p3(rs, lo, y), 0.04, 0.04);
    }
    for (let y = y0 + 0.25; y < top + .13; y += 0.3) k.beam(S, ladder, p3(ls - 0.37, lo, y), p3(ls + 0.37, lo, y), 0.025, 0.025);
    const hoop = (y: number) => {
      let prev = p3(ls - 0.37, lo, y);
      for (let i = 0; i <= 8; i++) {
        const th = Math.PI * (i / 8);
        const pt = p3(ls - 0.46 * Math.cos(th), lo + 0.79 * Math.sin(th), y);
        k.beam(S, ladder, prev, pt, 0.03, 0.03);
        prev = pt;
      }
      k.beam(S, ladder, prev, p3(ls + 0.37, lo, y), 0.03, 0.03);
    };
    for (let y = y0+2.6; y < y1 - 0.05; y += 0.75) hoop(y);
    hoop(y1);
    for (const th of [0.35, 0.95, 1.57, 2.2, 2.8]) {
      const s = ls - 0.46 * Math.cos(th);
      const off = lo + 0.79 * Math.sin(th);
      k.beam(S, ladder, p3(s, off, y0+2.6), p3(s, off, y1), 0.025, 0.025);
    }

    for (const rs of [ls-.37,ls+.37]) {
      k.beam(S,ladder,p3(rs,lo,y1),p3(rs,-.8,y1),.065,.065);
      k.beam(S,ladder,p3(rs,-.8,y1),p3(rs,-.8,top),.065,.065);
    }
    const safety = new THREE.MeshStandardMaterial({color:0xfbb74e, emissive:0x613209});
    safety.userData.fall = 3;
    for (const ry of [y0+.6,y0+.9,top])
      k.beam(S,safety,p3(ls-.36,lo,ry),p3(ls+.36,lo,ry),.044,.045);

    // вывеска на обшивке между лестницей и витражом (как на фото с дороги)
    const [sx, sz] = at(3.1, 0.03);
    k.plane(S, Mt.bkSign, 3.9, 2.65, sx, 2.9, sz, faceAng);
  }

  /** Сосульки вдоль свеса a→b: высота кромки y, вынос от фасада off. Длина и шаг — случайные. */
  function icicles(a: P2, b: P2, y: number, off: number): void {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const ni = inwardNormal(a, b, BATH_OUTLINE);
    let s = 0.3 + r() * 0.4;
    while (s < len - 0.2) {
      const t = s / len;
      const x = a[0] + (b[0] - a[0]) * t - ni[0] * off;
      const z = a[1] + (b[1] - a[1]) * t - ni[1] * off;
      const l = 0.08 + Math.pow(r(), 2.2) * 0.85;
      const rad = 0.018 + l * 0.035;
      const g = new THREE.ConeGeometry(rad, l, 5);
      g.rotateX(Math.PI);
      g.translate(x, y - l / 2, z);
      S.add(Mt.ice, g, false, false);
      s += 0.18 + r() * 0.55;
    }
  }

  /** Стеклянное ограждение с поручнем по отрезку p→q; y — уровень пола. */
  function railSeg(p: P2, q: P2, y: number): void {
    k.seg(IN, Mt.glassIn, p, q, y + 0.06, y + 1.0, 0.025, { shadow: false });
    k.seg(IN, Mt.frameBlack, p, q, y, y + 0.06, 0.06, { shadow: false });
    k.seg(IN, Mt.steel, p, q, y + 1.0, y + 1.05, 0.06, { shadow: false });
    k.segCollide(p, q, y, y + 1.05, 0.1);
  }

  /** Край антресоли p→q, сдвинутый на 6 см внутрь плиты (там стоит ограждение). */
  function railIn(p: P2, q: P2): [P2, P2] {
    const len = Math.hypot(q[0] - p[0], q[1] - p[1]);
    let nx = -(q[1] - p[1]) / len;
    let nz = (q[0] - p[0]) / len;
    if (!pointInPoly((p[0] + q[0]) / 2 + nx * 0.2, (p[1] + q[1]) / 2 + nz * 0.2, MEZZ)) {
      nx = -nx;
      nz = -nz;
    }
    return [[p[0] + nx * 0.06, p[1] + nz * 0.06], [q[0] + nx * 0.06, q[1] + nz * 0.06]];
  }

  /** Противоскользящая дорожка-ковёр от p до q шириной w. */
  function runner(p: P2, q: P2, w: number): void {
    runnerStrip(k,detail.runner,p,q,FLOOR,w);
  }

  /** «Облако» из тюля с плющом — подвесной декор коридоров. */
  function cloud(x: number, z: number, y: number): void {
    garland(k,detail,x,y,z,x>24?ANG_M:0,Math.round(x*445+z*98));
    const top=ceilAt(x,z);
    if(top>y) k.cyl(IN,Mt.black,.006,top-y,x,y,z,4);
  }

  /** Растение в кадке (фикус): ствол и крона. */
  function plant(x: number, z: number, h: number): void {
    k.cyl(IN, Mt.pot, 0.28, 0.5, x, FLOOR, z, 12);
    k.cyl(IN, Mt.trunk, 0.04, h, x, FLOOR + 0.5, z, 6);
    const g = new THREE.IcosahedronGeometry(0.55, 1);
    g.scale(1, 1.25, 1);
    g.translate(x, FLOOR + 0.5 + h + 0.3, z);
    IN.add(Mt.leaves, g, false, false);
    k.addCol(x - 0.3, x + 0.3, FLOOR, 1.2, z - 0.3, z + 0.3);
  }

  /** Ротанговый стул немецкого бара; ang — куда смотрит сидящий. */
  function rattanChair(cx: number, cz: number, ang: number): void {
    k.part(IN, Mt.rattan, 0.46, 0.05, 0.44, 0, FLOOR + 0.45, 0, cx, cz, ang);
    k.part(IN, Mt.rattan, 0.44, 0.32, 0.04, 0, FLOOR + 0.72, -0.21, cx, cz, ang);
    for (const [lx, lz] of [[-0.2, -0.19], [0.2, -0.19], [-0.2, 0.19], [0.2, 0.19]]) {
      k.part(IN, Mt.wood, 0.04, 0.45, 0.04, lx, FLOOR + 0.225, lz, cx, cz, ang);
    }
    k.part(IN, Mt.wood, 0.04, 0.04, 0.44, -0.22, FLOOR + 0.62, 0, cx, cz, ang);
    k.part(IN, Mt.wood, 0.04, 0.04, 0.44, 0.22, FLOOR + 0.62, 0, cx, cz, ang);
  }
}

function norm(p: P2): P2 {
  const l = Math.hypot(p[0], p[1]);
  return [p[0] / l, p[1] / l];
}

/** Высота плитки на этаже, где находится камера. Снаружи и на крыше возвращаем null. */
export function bathFloorView(eye:THREE.Vector3):number|null {
  if(eye.y<.2 || eye.x< -17 || eye.x>63 || eye.z>17 || eye.z< -18 || !insideBath(eye.x,eye.z)) return null;
  if(pointInPoly(eye.x,eye.z,[A,B,C,D])) return eye.y<HALL_TOP && eye.y>AERO ? AERO : null;
  return eye.y<DECK_BOT ? FLOOR : null;
}

/** Точка внутри БК (для проверок расстановки). */
export function insideBath(x: number, z: number): boolean {
  return pointInPoly(x, z, BATH_OUTLINE);
}

// =====================================================================
// материалы и рисованные текстуры
// =====================================================================

function makeMaterials(surf: Surfaces) {
  const std = (color: number, roughness = 0.8, extra: THREE.MeshStandardMaterialParameters = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness, ...extra });
  const mapped = (t: THREE.Texture, emissive: number, roughness = 0.8, extra: THREE.MeshStandardMaterialParameters = {}) =>
    new THREE.MeshStandardMaterial({ map: t, emissive, roughness, ...extra });
  const lit = (t: THREE.Texture, k = 1, extra: THREE.MeshStandardMaterialParameters = {}) =>
    new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: k, roughness: 0.5, ...extra });
  const woodLit = (t: THREE.Texture, k: number) => {
    const m = new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffc890, emissiveIntensity: k, roughness: 0.8 });
    m.userData.hit = 'wood';
    m.userData.dust = 0xc99a64;
    return m;
  };
  // металлосайдинг: тёмный графит с лёгким блеском (как на фото), не доска
  const clad = surf.material('siding');
  return {
    // оболочка
    clad,
    cladDouble: (() => {
      const m = surf.shine(clad.clone());
      m.side = THREE.DoubleSide;
      return m;
    })(),
    roof: std(0x1a1c1f, 0.9),
    roofIn: std(0x303338, 0.75, { side: THREE.DoubleSide, emissive:0x101115 }),
    snow: surf.material('snow'),
    snowRoof: (() => {
      const m = surf.material('snow').clone();
      m.side = THREE.DoubleSide;
      return m;
    })(),
    glass: surf.clearGlass(),
    glassIn: surf.clearGlass(true),
    frameBlack: std(0x17191c, 0.5, { metalness: 0.3 }),
    steel: surf.steel(),
    doorDark: std(0x2b2e33, 0.6),
    white: std(0xeeece6, 0.55, { emissive: 0x24201a }),
    wood: mapped(oakTexture(), 0x1e1209, 0.7),
    coldWater: std(0x1e4d4a, 0.15, { metalness: 0.1 }),
    turf: std(0x3f7a3a, 0.95),
    // интерьер (внутри солнца нет — тёплую «подсветку» даёт слабая собственная яркость)
    floor: surf.bath.porcelain(floorTexture()),
    veneer: mapped(veneerTexture(), 0x2a1a0e, 0.65),
    darkPanel: mapped(darkPanelTexture(), 0x121315, 0.7),
    deck: mapped(deckTexture(), 0x0e0f11, 0.8),
    turq: lit(turqCeilingTexture(), 0.75, { roughness: 0.8 }),
    planks: lit(plankCeilingTexture(), 0.8, { roughness: 0.8 }),
    skylight: std(0xdfeaf2, 0.4, { emissive: 0xcfe0ee, emissiveIntensity: 1.0 }),
    truss: std(0x41444a, 0.6, { metalness: 0.22, emissive: 0x1c1c1d }),
    column: std(0x2c2f33, 0.75, { emissive: 0x0c0d0e }),
    slat: std(0x1e1f22, 0.7, { emissive: 0x060607 }),
    blossom: (() => {
      const t = blossomTexture();
      return new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: 0.55, alphaTest: 0.35, side: THREE.DoubleSide, roughness: 0.8 });
    })(),
    bottles: lit(bottlesTexture(), 0.85),
    neon: (() => {
      const t = neonTexture();
      return new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: 1.6, alphaTest: 0.3, roughness: 0.5 });
    })(),
    signs: lit(signTexture(), 0.8),
    showerSign: lit(showerSignTexture(), 0.8),
    wcSign: lit(wcTexture(), 0.7),
    barFront: mapped(oakTexture(), 0x1e1209, 0.7),
    black: std(0x111317, 0.6),
    sofa: std(0x585b60, 0.95, { emissive: 0x0d0d0e }),
    rattan: std(0xc9a36b, 0.9, { emissive: 0x1c140a }),
    // сауны: вагонка и доски полков светятся сами (тёплый тон, как под лампами сауны) —
    // в коридоре их видно сквозь стекло, пока свет не переехал внутрь
    lining: woodLit(liningTexture(), 0.3),
    benchWood: woodLit(benchTexture(), 0.36),
    // тонированное бронзой стекло фасадов и дверей саун: блестит отражением, сквозь него видно полки.
    // Одностороннее: стекло — тонкая коробка, ближняя грань есть с любой стороны; двустороннее
    // прозрачное three.js рисует в два прохода (вдвое больше вызовов и заливки). Плотность тона
    // прежняя: две грани по 0,3 ≈ одна 0,51
    glassBronze: (() => {
      const m = surf.shine(new THREE.MeshStandardMaterial({ color: 0x9b7a55, transparent: true, opacity: 0.51, roughness: 0.06, metalness: 0.35, depthWrite: false }));
      m.userData.hit = 'glass';
      return m;
    })(),
    granite: std(0x75787c, 0.6, { emissive: 0x0e0e0f }),
    led: std(0xfff6e8, 0.5, { emissive: 0xfff0d8, emissiveIntensity: 2.2 }),
    ice: surf.shine(new THREE.MeshStandardMaterial({ color: 0xe4f3ff, roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.82, emissive: 0x1a2630 })),
    bkSign: new THREE.MeshBasicMaterial({ map: bkSignTexture(), transparent: true, depthWrite: false, toneMapped: false }),
    glowWarm: std(0xffe2b0, 0.5, { emissive: 0xffb860, emissiveIntensity: 2.0 }),
    leaves: std(0x3d6f36, 0.9, { emissive: 0x081407, flatShading: true }),
    pot: std(0x2b2d31, 0.8),
    trunk: std(0x6b5137, 0.9),
    duct: std(0x67696a, 0.51, { emissive: 0x171719, metalness:.26 }),
    painted: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, emissive: 0x1a1612 }),
  };
}

/** UV по граням бруса в его собственных осях (до поворота): доски вагонки и полков идут вдоль x (alongZ — сверху вдоль z). */
function localUV(g: THREE.BufferGeometry, tile: number, alongZ = false): void {
  const p = g.attributes.position;
  const nr = g.attributes.normal;
  const uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) / tile;
    const y = p.getY(i) / tile;
    const z = p.getZ(i) / tile;
    if (Math.abs(nr.getY(i)) > 0.5) uv.setXY(i, alongZ ? z : x, alongZ ? x : z);
    else if (Math.abs(nr.getX(i)) > 0.5) uv.setXY(i, z, y);
    else uv.setXY(i, x, y);
  }
  uv.needsUpdate = true;
}

/** Вагонка сауны: горизонтальные доски ~9 см светлой липы со шпунтом, стыками и сучками (тайл 1,2 м). */
function liningTexture(): THREE.CanvasTexture {
  const S = 512;
  const [c, g] = canvas(S, S);
  const r = rng(97);
  const n = 13;
  const bh = S / n;
  for (let i = 0; i < n; i++) {
    const y0 = i * bh;
    const l = 0.86 + r() * 0.14;
    g.fillStyle = `rgb(${Math.round(222 * l)},${Math.round(176 * l)},${Math.round(118 * l)})`;
    g.fillRect(0, y0, S, bh);
    for (let k = 0; k < 7; k++) {
      g.strokeStyle = r() < 0.7 ? `rgba(150,98,52,${0.05 + r() * 0.09})` : `rgba(255,232,190,${0.05 + r() * 0.08})`;
      g.lineWidth = 1 + r() * 1.5;
      const y = y0 + 3 + r() * (bh - 6);
      g.beginPath();
      g.moveTo(0, y);
      for (let x = 0; x <= S; x += 32) g.lineTo(x, y + Math.sin(x * 0.015 + k * 1.7 + i) * 1.6);
      g.stroke();
    }
    if (r() < 0.4) {
      g.fillStyle = 'rgba(118,70,32,0.55)';
      g.beginPath();
      g.ellipse(r() * S, y0 + bh * (0.3 + r() * 0.4), 3 + r() * 4, 2 + r() * 1.5, 0, 0, Math.PI * 2);
      g.fill();
    }
    g.fillStyle = 'rgba(86,52,24,0.6)';
    g.fillRect(0, y0, S, 2);
    g.fillStyle = 'rgba(255,236,200,0.3)';
    g.fillRect(0, y0 + 2, S, 1);
    g.fillStyle = 'rgba(86,52,24,0.45)';
    g.fillRect(r() * S, y0, 2, bh);
  }
  return tex(c, true);
}

/** Доски полков: светлый абаш с тёмными зазорами (тайл 0,6 м — 6 досок). */
function benchTexture(): THREE.CanvasTexture {
  const S = 256;
  const [c, g] = canvas(S, S);
  const r = rng(131);
  const n = 6;
  const bh = S / n;
  g.fillStyle = '#3b2615';
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < n; i++) {
    const y0 = i * bh + bh * 0.13;
    const h = bh * 0.87;
    const l = 0.9 + r() * 0.1;
    g.fillStyle = `rgb(${Math.round(232 * l)},${Math.round(194 * l)},${Math.round(138 * l)})`;
    g.fillRect(0, y0, S, h);
    for (let k = 0; k < 4; k++) {
      g.strokeStyle = `rgba(160,112,62,${0.06 + r() * 0.08})`;
      g.lineWidth = 1;
      const y = y0 + 2 + r() * (h - 4);
      g.beginPath();
      g.moveTo(0, y);
      for (let x = 0; x <= S; x += 32) g.lineTo(x, y + Math.sin(x * 0.02 + k + i) * 1.2);
      g.stroke();
    }
    g.fillStyle = 'rgba(255,240,210,0.35)';
    g.fillRect(0, y0, S, 1);
  }
  return tex(c, true);
}

/** Стена под дерево: панели 1,2 м светлого ореха с вертикальными волокнами (тайл 2,4 м). */
function veneerTexture(): THREE.CanvasTexture {
  const S = 512;
  const [c, g] = canvas(S, S);
  const r = rng(61);
  g.fillStyle = '#b98a5e';
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 160; i++) {
    const x = r() * S;
    g.strokeStyle = r() < 0.6 ? `rgba(120,80,45,${0.06 + r() * 0.1})` : `rgba(235,205,160,${0.05 + r() * 0.08})`;
    g.lineWidth = 1 + r() * 3;
    g.beginPath();
    g.moveTo(x, 0);
    for (let y = 0; y <= S; y += 32) g.lineTo(x + Math.sin(y * 0.01 + i) * 6, y);
    g.stroke();
  }
  g.fillStyle = 'rgba(70,45,25,0.5)';
  g.fillRect(0, 0, 2, S);
  g.fillRect(S / 2 - 1, 0, 2, S);
  g.fillRect(0, 0, S, 2);
  return tex(c, true);
}

/** Тёмные панели (керамогранит 1,2 × 0,6): графит с лёгким разводом. */
function darkPanelTexture(): THREE.CanvasTexture {
  const S = 256;
  const [c, g] = canvas(S, S);
  const r = rng(29);
  g.fillStyle = '#2f3236';
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 600; i++) {
    g.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '0,0,0'},${0.02 + r() * 0.03})`;
    g.fillRect(r() * S, r() * S, 2 + r() * 6, 1 + r() * 3);
  }
  g.fillStyle = '#1d1f22';
  g.fillRect(0, 0, S, 2);
  g.fillRect(0, S / 2, S, 2);
  g.fillRect(0, 0, 2, S);
  return tex(c, true);
}

/** Профнастил кровли изнутри: тёмные волны по 0,2 м (тайл 2,4 м). */
function deckTexture(): THREE.CanvasTexture {
  const S = 256;
  const [c, g] = canvas(S, S);
  for (let x = 0; x < S; x++) {
    const l = 0.75 + 0.25 * Math.sin((x / S) * Math.PI * 2 * 12);
    g.fillStyle = `rgb(${Math.round(52 * l)},${Math.round(55 * l)},${Math.round(60 * l)})`;
    g.fillRect(x, 0, 1, S);
  }
  return tex(c, true);
}

/** Бирюзовый потолок пулбара с точечными светильниками (тайл 3 м). */
function turqCeilingTexture(): THREE.CanvasTexture {
  const S = 256;
  const [c, g] = canvas(S, S);
  g.fillStyle = '#9fd2cf';
  g.fillRect(0, 0, S, S);
  for (const [x, y] of [[64, 64], [192, 64], [64, 192], [192, 192]]) {
    const gr = g.createRadialGradient(x, y, 2, x, y, 26);
    gr.addColorStop(0, 'rgba(255,248,225,1)');
    gr.addColorStop(0.35, 'rgba(255,236,190,0.7)');
    gr.addColorStop(1, 'rgba(255,236,190,0)');
    g.fillStyle = gr;
    g.fillRect(x - 28, y - 28, 56, 56);
  }
  return tex(c, true);
}

/** Дощатый потолок немецкого бара с рядами лампочек (тайл 2,4 м). */
function plankCeilingTexture(): THREE.CanvasTexture {
  const S = 512;
  const [c, g] = canvas(S, S);
  const r = rng(47);
  const pw = S / 16;
  for (let i = 0; i < 16; i++) {
    const l = 0.75 + r() * 0.2;
    g.fillStyle = `rgb(${Math.round(120 * l)},${Math.round(78 * l)},${Math.round(45 * l)})`;
    g.fillRect(0, i * pw, S, pw);
    g.fillStyle = 'rgba(40,24,12,0.6)';
    g.fillRect(0, i * pw, S, 1.5);
  }
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      const x = 64 + i * 128;
      const y = 64 + j * 128 + (i % 2) * 32;
      const gr = g.createRadialGradient(x, y, 1, x, y, 20);
      gr.addColorStop(0, 'rgba(255,245,215,1)');
      gr.addColorStop(0.3, 'rgba(255,210,140,0.85)');
      gr.addColorStop(1, 'rgba(255,190,110,0)');
      g.fillStyle = gr;
      g.fillRect(x - 22, y - 22, 44, 44);
    }
  }
  return tex(c, true);
}

/** Ветки сакуры: розовые и белые цветы на прозрачном фоне. */
function blossomTexture(): THREE.CanvasTexture {
  const [c, g] = canvas(512, 256);
  const r = rng(71);
  g.clearRect(0, 0, 512, 256);
  g.strokeStyle = 'rgba(70,45,35,0.9)';
  g.lineWidth = 3;
  for (let k = 0; k < 4; k++) {
    g.beginPath();
    let x = r() * 512;
    let y = 256;
    g.moveTo(x, y);
    for (let s = 0; s < 6; s++) {
      x += (r() - 0.5) * 120;
      y -= 30 + r() * 20;
      g.lineTo(x, y);
    }
    g.stroke();
  }
  for (let i = 0; i < 150; i++) {
    const x = r() * 512;
    const y = r() * 240;
    g.fillStyle = r() < 0.65 ? `rgba(244,${150 + Math.round(r() * 40)},${190 + Math.round(r() * 30)},0.95)` : 'rgba(255,245,248,0.95)';
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      g.beginPath();
      g.arc(x + Math.cos(a) * 4, y + Math.sin(a) * 4, 3.5, 0, Math.PI * 2);
      g.fill();
    }
  }
  return tex(c);
}

/** Полки бара с бутылками и подсветкой. */
function bottlesTexture(): THREE.CanvasTexture {
  const [c, g] = canvas(512, 224);
  const r = rng(83);
  g.fillStyle = '#2a1d14';
  g.fillRect(0, 0, 512, 224);
  for (let s = 0; s < 3; s++) {
    const y = 20 + s * 70;
    const gr = g.createLinearGradient(0, y, 0, y + 60);
    gr.addColorStop(0, 'rgba(255,200,120,0.35)');
    gr.addColorStop(1, 'rgba(255,200,120,0.05)');
    g.fillStyle = gr;
    g.fillRect(0, y, 512, 60);
    g.fillStyle = '#5a3d25';
    g.fillRect(0, y + 58, 512, 6);
    for (let i = 0; i < 18; i++) {
      const x = 10 + i * 28 + r() * 6;
      const h = 30 + r() * 22;
      g.fillStyle = ['#6b3d1e', '#2f5d3a', '#c9a24a', '#e8e3d8', '#7a1f25', '#1f3e5a'][Math.floor(r() * 6)];
      g.fillRect(x, y + 58 - h, 12, h);
      g.fillRect(x + 4, y + 58 - h - 10, 4, 10);
    }
  }
  return tex(c);
}

/** Неоновая вывеска «Баден Spa». */
function neonTexture(): THREE.CanvasTexture {
  const [c, g] = canvas(512, 256);
  g.clearRect(0, 0, 512, 256);
  g.shadowColor = 'rgba(255,255,255,0.9)';
  g.shadowBlur = 14;
  g.fillStyle = '#ffffff';
  g.font = 'bold 110px Arial';
  g.textAlign = 'center';
  g.fillText('БАДЕН', 256, 120);
  g.font = 'italic 84px Georgia';
  g.fillText('Spa', 300, 215);
  return tex(c);
}

/** Указатели на тёмных табличках. */
function signTexture(): THREE.CanvasTexture {
  const [c, g] = canvas(256, 128);
  g.fillStyle = '#16181b';
  g.fillRect(0, 0, 256, 128);
  g.fillStyle = '#f2f2f2';
  g.font = '20px Arial';
  g.fillText('← Киносауна', 16, 34);
  g.fillText('← Панорамная сауна', 16, 68);
  g.fillText('← Зона отдыха', 16, 102);
  return tex(c);
}

function showerSignTexture(): THREE.CanvasTexture {
  const [c, g] = canvas(128, 128);
  g.fillStyle = '#16181b';
  g.fillRect(0, 0, 128, 128);
  g.fillStyle = '#f2f2f2';
  g.font = 'bold 18px Arial';
  g.textAlign = 'center';
  g.fillText('Душевая', 64, 112);
  g.beginPath();
  g.arc(64, 44, 18, Math.PI, 0);
  g.fill();
  for (let i = 0; i < 5; i++) g.fillRect(48 + i * 8, 60, 2, 20);
  return tex(c);
}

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

/**
 * Вывеска на западном торце (фото): знак — круг с ростком, «БАДЕН» прописными,
 * ниже «Baden» рукописным, подпись «термальные курорты». Белым свечением на прозрачном.
 */
function bkSignTexture(): THREE.CanvasTexture {
  const [c, g] = canvas(1024, 700);
  g.clearRect(0, 0, 1024, 700);
  g.shadowColor = 'rgba(255, 236, 205, 0.95)';
  g.shadowBlur = 22;
  g.strokeStyle = '#fffaf0';
  g.fillStyle = '#fffaf0';
  // знак: круг и росток с тремя парами листьев
  g.lineWidth = 11;
  g.beginPath();
  g.arc(512, 118, 86, 0, Math.PI * 2);
  g.stroke();
  g.lineWidth = 8;
  g.beginPath();
  g.moveTo(512, 186);
  g.lineTo(512, 58);
  g.stroke();
  for (const [y, s] of [[160, 1], [125, 0.85], [92, 0.7]] as Array<[number, number]>) {
    for (const dir of [-1, 1]) {
      g.save();
      g.translate(512 + dir * 4, y);
      g.rotate(dir * -0.75);
      g.beginPath();
      g.ellipse(dir * 26 * s, -6, 30 * s, 11 * s, 0, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }
  }
  // «БАДЕН»
  g.textAlign = 'center';
  g.textBaseline = 'alphabetic';
  g.font = 'bold 190px "Arial Narrow", Arial, sans-serif';
  g.fillText('БАДЕН', 512, 410);
  // «Baden» рукописным поверх нижней части
  g.font = 'italic 168px "Segoe Script", "Brush Script MT", "Lucida Handwriting", cursive';
  g.fillText('Baden', 560, 560);
  g.shadowBlur = 10;
  g.font = '600 44px Arial, sans-serif';
  g.fillText('ТЕРМАЛЬНЫЕ КУРОРТЫ', 512, 650);
  return tex(c);
}
