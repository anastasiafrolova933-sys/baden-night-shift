import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Buildings } from './Buildings';
import { CONFIG } from '../core/config';
import { PoolWater, rimWithGaps, roundedRimGeometry, type PoolSpec, type RimGap, type RimSide } from './Water';
import { Steam } from './Steam';
import { Surfaces, applyWorldUV, type GlassKind, type SurfaceKind } from './Surfaces';
import {
  buildJets, buildLoungers, gazebo, geodesicDome, handrail,
  type JetStationSpec, type JetsResult, type LoungerSpot,
} from './Props';
import { Forest, type TreeSpot } from './Trees';
import { understory } from './Understory';
import { createSkyMaterial, makeEnvironmentMap } from './Environment';
import { FLOOR_Y, buildInterior } from './Interior';
import { SWIM, buildWing } from './Wing';
import { buildBath, type BathResult } from './Bath';
import map from '../arena/map.json';
import { Resort } from './Resort';
import { pointInPoly, rectPoly, scanStrips } from './Kit';
import { BK_NW, TERRACE_X0, TERRACE_Z, Y_LOW, buildTerrainGeometry, terrainHeight } from './Terrain';
import { DoorSystem, type DoorSpec } from './Doors';
import type { Passage } from './FlowField';
import { mergeStatic } from './StaticMerge';
import { LooseProps } from './LooseProps';
import type { LooseSpot } from './LooseKinds';
import { SceneLamp, addLamp, makeHalos, type Halo } from './SceneLight';
import type { AtmosphereTargets } from './Night';

// Уровень «Термы Баден-Баден, Уктус» — светлый декабрьский вечер (до 03.12.2026 была тёмная ночь).
// Геометрия по референсам: главный корпус с вывеской на севере, лестница на террасу,
// большой бассейн + детский, деревянные настилы, шезлонги, купол-глэмпинг, сосны по периметру.
// С 04.12.2026 — крыло зон 5–10 (Wing.ts) к востоку от зала: раздевалки, душевые, кафе,
// детская и выплыв; из выплыва канал уходит под витраж в бассейн «9» по схеме комплекса.
// Арена стала «Г»: к старой площади добавлен северо-восток с крылом и бассейном выплыва.
// Бассейны перед главным входом убраны (по схеме их там нет): на их месте снежный газон
// с шезлонгами, детский бассейн — у основного, на месте «10» по схеме.
// Южнее — банный комплекс (Bath.ts): корпус от площади до зала аэро-гидро у основного
// бассейна, с крытыми бассейнами, саунами и барами; арена снова почти прямоугольная.
// Поверхности — CC0-текстуры (Surfaces.ts): снег по территории, плиты у воды и на площади,
// настил, обшивка корпуса доской, композитные панели башни входа, снег на крышах.
// Коллизии — AABB-боксы: этого достаточно для «серой коробки» с тематической обвязкой.

/**
 * Атмосфера сцены в одном месте: небо, туман, заливка, солнце, экспозиция.
 * Светлый вечер: небо ещё голубое, у горизонта тёплая полоса, фонари уже горят.
 * Темнее/светлее — крутить hemiIntensity, sunIntensity и exposure.
 */
export const ATMOSPHERE = {
  skyTop: 0x3f66b0,      // зенит
  skyMid: 0x8fa9d9,
  skyHorizon: 0xe6cfc0,  // тёплая полоса у горизонта
  fog: 0xd6cdd0,         // в тон горизонту: дальние сосны и забор тают в дымке
  fogNear: 18,
  fogFar: 113,
  hemiSky: 0xc4d4ff,
  hemiGround: 0x6a5a48,
  hemiIntensity: 2.0,
  sun: 0xffe2bd,         // низкое вечернее солнце
  sunIntensity: 3.0,
  exposure: 1.4,
};

export interface AABB {
  building?: number;
  fall?: number;
  minX: number; maxX: number;
  minY: number; maxY: number;
  minZ: number; maxZ: number;
  /** Выключен (распахнутая дверь): не мешает движению. */
  off?: boolean;
  /** Створка двери: поиск пути её не видит (зомби идут к двери и ломятся в неё). */
  door?: boolean;
  /** Подвижный предмет (шезлонг): поиск пути его не видит — зомби отпихивают его с дороги. */
  movable?: boolean;
  /**
   * Полки и печь сауны: для поиска пути — препятствие, но не пол. Игрок на них запрыгивает
   * (зомби — нет, шаг 0,3 м); если игрок залез на полок, зомби идут к полку по полу.
   */
  noFloor?: boolean;
  /** Кусок стены у проёма разбитого стекла (openPane): на новой игре убирается. */
  piece?: boolean;
}

/** Прямоугольник на плане (x, z). */
export interface PlanRect { minX: number; minZ: number; maxX: number; maxZ: number; }

/** Проём разбитого стекла: какие коллайдеры выключены, какие куски добавлены, где менялось. */
interface Opening { cut: AABB[]; pieces: AABB[]; passage: Passage | null; rect: PlanRect; }

/** Стена у стекла — не толще (лесенка косого витража выступает от стекла до 0,43 м). */
const WALL_T = 0.45;
/** Подоконник проёма выше — не залезть и прыжком (прыжок героя ~1,2 м). */
const OPEN_MAX_SILL = 1.1;

/** Зона воды для замедления: прямоугольник (центр, размеры) с поворотом rot, как у PoolSpec. */
interface Rect { x: number; z: number; w: number; d: number; rot?: number; }

const STEP_UP = 0.3; // на такую высоту персонажи «заступают» без прыжка
const WATER_Y = 0.14; // зеркало воды (бортики 0.26 — перешагиваются)
/**
 * Плавание (с 04.12.2026): в чаше ноги опускаются на WATER_Y − min(глубина, SWIM_SINK) —
 * над водой голова и плечи, тело скрывает непрозрачная вода. Из воды выбираются на бортик
 * или ступень до CLIMB_OUT над ногами (у края чаши, в полосе WET_MARGIN).
 */
const SWIM_SINK = 1.25;
const CLIMB_OUT = 1.75;
const WET_MARGIN = 0.9;
/** Радиус столкновения в узком проёме (дверь сауны ~1 м): гости и игрок протискиваются. */
const PASS_R = 0.3;
/** Низкое вечернее солнце: и тени, и блики на воде считаются от него (смещение от цели). */
const SUN_POS = new THREE.Vector3(30, 38, 18);
/** Полуширина теневой камеры: она ездит за игроком, тени чёткие на всей большой арене. */
const SHADOW_HALF = 48;

/** Контур общей территории для прогулки, смены и сетевого режима. */
export const FENCE = map.fence as Array<[number, number]>;
/** Бассейн у выплыва («9» на схеме): зеркало воды. Канал из здания входит в западную сторону. */
const POOL9 = { x0: 43.5, x1: 62.5, z0: -44.5, z1: -25.5, radius: 3.5, depth: 1.4 };
/**
 * Отрезки появления зомби: у забора и на задворках — не в зданиях и не в воде.
 * [x0, z0, x1, z1]; точку выбираем с упором на ~30 м от игрока (арена большая).
 */
const SPAWN_LINES: Array<[number, number, number, number]> = [
  [-29, 29, 65, 29],        // юг, за банным комплексом
  [-29, -40, -29, 29],      // запад
  [30, -13, 48, -13],       // между кафе и банным комплексом
  [64, -46, 67, -46],       // восток, до ограды у чаши
  [56, -19, 61.5, -19],     // у глухого витража со стороны основного бассейна
  [65.5, 0, 65.5, 24],      // восток, за банным комплексом
  [-15, -56, 64, -56], [-15, -74, 64, -74],
  [86, -4, 97, -4], [95, 17, 95, 25],
  [108, -4, 133, -4], [140, 0, 140, 14], [105, 31, 127, 31],
  [-29, -42.9, -23, -42.9], // задворки за западным блоком
  [6, -42.9, 23, -42.9],    // задворки за мужской раздевалкой
];

/**
 * Дорога вдоль западного забора: с площади по пандусу вниз и дальше на юг под уклон
 * (фото: укатанный снег, колеи). Осевая линия и полуширина.
 */
const ROAD: Array<[number, number]> = [[-28, -45], [-28, -9], [-27.6, 1], [-27.8, 12], [-28.2, 33]];
const ROAD_HALF = 3.1;
/** Нижний двор у западного торца БК: тоже укатан, чуть светлее дороги. */
const YARD: Array<[number, number]> = [[-23, -5.2], [-10.3, -5.2], [-16.5, 10.2], [-22.5, 12.5]];

/** Маска укатанного снега 0…1 (цвет вершин сетки земли). */
function roadMask(x: number, z: number): number {
  let d = Infinity;
  for (let i = 0; i + 1 < ROAD.length; i++) d = Math.min(d, distToSeg(x, z, ROAD[i], ROAD[i + 1]));
  let road = Math.min(1, Math.max(0, (ROAD_HALF + 0.8 - d) / 1.6));
  // колеи: две полосы темнее по ±0,85 м от оси
  if (d < ROAD_HALF) road = Math.min(1.25, road + 0.3 * Math.max(0, 1 - Math.abs(d - 0.85) / 0.45));
  let yard = 0;
  if (insidePoly(x, z, YARD)) {
    let e = Infinity;
    for (let i = 0; i < YARD.length; i++) e = Math.min(e, distToSeg(x, z, YARD[i], YARD[(i + 1) % YARD.length]));
    yard = Math.min(1, e / 1.5) * 0.7;
  }
  const path = Math.max(0, Math.min(1, 2 - Math.abs(x - 75.65), -z - 20, z + 52));
  return Math.max(road, yard, path * .6);
}

interface BoxOpts {
  yBase?: number;
  collide?: boolean;
  emissive?: number;
  emissiveIntensity?: number;
  rough?: number;
  metal?: number;
  shadow?: boolean;
  /** Текстурная поверхность (общий материал) вместо однотонного цвета. */
  surface?: SurfaceKind;
  /** Повернуть рисунок на 90° (доски горизонтально). */
  rotateTex?: boolean;
  /** Оттенок для текстурной поверхности (отдельный вариант материала). */
  tint?: number;
  /** Остекление с тёплым светом изнутри (рисунок на лицевой грани по ширине w). */
  glass?: GlassKind;
}

export class Level {
  readonly buildings = new Buildings(this);
  get obstacles(): readonly AABB[] { return this.colliders; }

  private capture(id: number) {
    const start = this.group.children.length, first = this.colliders.length;
    return () => this.buildings.register(id, this.group.children.slice(start), this.colliders.slice(first));
  }
  readonly group = new THREE.Group();
  readonly raycastTargets: THREE.Object3D[] = [];
  /** Прямоугольник, в который вписан забор (сетка поиска пути, ограничение движения). */
  readonly bounds = {
    minX: -CONFIG.arena.west, maxX: CONFIG.arena.east,
    minZ: -CONFIG.arena.north, maxZ: CONFIG.arena.south,
  };
  private colliders: AABB[] = [];
  private waterZones: Rect[] = [];
  /** Чаши, где плавают: точный контур зеркала воды (со скруглением) и пол под водой. */
  private swimZones: Array<Rect & { r: number; depth: number; base: number }> = [];
  private poolSpecs: PoolSpec[] = [];
  private water: PoolWater | null = null;
  private steam: Steam | null = null;
  private jets: JetsResult | null = null;
  private bulbPositions: THREE.Vector3[] = [];
  private readonly surf = new Surfaces();
  private sun!: THREE.DirectionalLight;
  private hemi!: THREE.HemisphereLight;
  private skyDome!: THREE.Mesh;
  private resort!: Resort;
  private skyMat!: THREE.ShaderMaterial;
  private haloMat!: THREE.ShaderMaterial;
  private bathPools: BathResult['pools'] = [];
  private bathFoam: BathResult['foam'] = [];
  private readonly shadowFocus = new THREE.Vector3(1e9, 0, 1e9);
  /** Двери входов: открыты по умолчанию, E — закрыть/открыть (Doors.ts). */
  doors!: DoorSystem;
  private doorSpecs: DoorSpec[] = [];
  /** Узкие двери (сауны) и проёмы разбитых стёкол: поиск пути их «прорезает», в проёме радиус меньше. */
  readonly passages: Passage[] = [];
  /** Проёмы разбитых стёкол (openPane) — до новой игры. */
  private readonly openings: Opening[] = [];
  /** Где стены поменялись (проём открылся или закрылся): поле путей пересчитает эти клетки. */
  readonly pathDirty: PlanRect[] = [];
  /**
   * Растёт, когда стены поменялись (проём открылся или закрылся): копии списка стен — гильзы
   * (Shells), предметы (LooseProps), «глухо за стеной» (Occlusion) — пересобираются.
   */
  wallsVersion = 0;
  /**
   * Тёплый свет интерьера — одна лампа на все комнаты: по умолчанию в зале входной группы,
   * а когда игрок в сауне или у её двери — переезжает туда. С 07.12.2026 это лампа в
   * шейдере (SceneLight.ts), а не PointLight — тот стоил ~4 % кадра.
   */
  private roomLight!: SceneLamp;
  /** Ореолы фонарей и лампочек гирлянд (SceneLight.makeHalos) — одним мешем в конце. */
  private readonly halos: Halo[] = [];
  private roomSpots: BathResult['rooms'] = [];
  private hallSpot!: BathResult['rooms'][number];
  private roomAt = -1;
  private roomFade = 1;
  private roomTime = 0;
  /** Подвижные предметы (LooseProps.ts): стулья, табуреты, знак, конусы, урны. */
  loose!: LooseProps;
  private looseSpots: LooseSpot[] = [];

  private constructor(private lowSpec = false) {}

  static async create(lowSpec: boolean): Promise<Level> {
    const level = new Level(lowSpec);
    await level.build();
    return level;
  }

  private async stage(label: string, percent: number): Promise<void> {
    document.getElementById('boot-stage')!.textContent = label;
    document.getElementById('boot')!.style.setProperty('--progress', percent + '%');
    // Give the browser a chance to paint the next stage and process input.
    await new Promise<void>(resolve => setTimeout(resolve, 16));
  }

  private async build(): Promise<void> {
    await this.stage('Территория', 12);
    this.buildGround();
    this.buildPerimeter();
    await this.buildBuilding();
    await this.stage('Бассейны', 54);
    this.buildPools();
    this.buildFurniture();
    await this.stage('Барнхаусы и резиденция', 62);
    this.resort = new Resort(this.surf, this.halos, this.buildings);
    this.resort.build(this.group, this.raycastTargets, this.colliders);
    await this.stage('Зимний парк', 70);
    this.buildTrees();
    this.buildSky();
    this.buildLights();
    this.buildGarlands();
    this.buildRoadLamps();
    this.buildSnowbanks();
    // фургон у витража пулбара — вдоль западного фасада БК (направление P1→P9)
    this.buildCar(-16.2, 4.2, Math.atan2(0.927, -0.375));
    // подвижные предметы — одним модулем на все виды (стулья крыла и террасы, табуреты,
    // знак, конусы у фургона и контейнера, урны); физика — LooseProps.ts
    this.addStreetLoose();
    this.loose = new LooseProps(this.looseSpots, this.surf);
    this.group.add(this.loose.group);
    this.raycastTargets.push(...this.loose.meshes);
    // двери — последними: их коллайдеры в общем списке, выключены, пока створки открыты
    this.doors = new DoorSystem(this.doorSpecs, this.surf.clearGlass(), this.colliders);
    this.group.add(this.doors.group);
    this.doorSpecs.forEach((s, i) => {
      if (s.building !== undefined) this.buildings.register(s.building, [this.doors.group.children[i]], []);
    });
    this.raycastTargets.push(...this.doors.raycastTargets);
    // склейка неподвижного (StaticMerge.ts): сотни мешей → десятки вызовов отрисовки
    await this.stage('Освещение', 80);
    const st = mergeStatic(this.group, { onMerge: this.buildings.merged, skip: [this.doors.group], isShiny: (m) => this.surf.isShiny(m) });
    console.info(`[static] склеено: ${st.hidden} мешей → ${st.merged}`);
    // ореолы фонарей и гирлянд — один вызов отрисовки (вместо bloom)
    const halos = makeHalos(this.halos, ATMOSPHERE.fogNear, ATMOSPHERE.fogFar);
    this.haloMat = halos.material as THREE.ShaderMaterial;
    this.group.add(halos);
    this.buildings.bindLights(halos);
    await this.stage('Подготовка сцены', 92);
  }

  /** Что меняет ход ночи (Night.ts, с 07.12.2026): небо, заливка, солнце-луна, ореолы, вода, стекло. */
  get atmosphere(): AtmosphereTargets {
    const water = this.water ? (this.water.mesh.material as THREE.ShaderMaterial) : null;
    return { sky: this.skyMat, hemi: this.hemi, sun: this.sun, sunDir: SUN_POS, halos: this.haloMat, water, surf: this.surf };
  }

  reflectWindows(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera,
    sharp: boolean, photo = false) {
    const enabled = sharp && !this.lowSpec;
    const updated = this.surf.windows.update(renderer, scene, camera, this.buildings, this.water?.mesh, enabled, photo);
    // В обычном движении разносим пересчёт главного и бокового витражей по кадрам.
    this.surf.sides.update(renderer, scene, camera, this.buildings, this.water?.mesh, enabled, photo, updated);
  }

  // ---------- примитивы ----------

  private box(x: number, z: number, w: number, h: number, d: number, color: number, opts: BoxOpts = {}): THREE.Mesh {
    const { yBase = 0, collide = true, shadow = true } = opts;
    const geo = new THREE.BoxGeometry(w, h, d);
    let mat: THREE.MeshStandardMaterial;
    if (opts.glass) {
      mat = this.surf.glass(opts.glass, w);
    } else if (opts.surface) {
      mat = this.surf.material(opts.surface, opts.tint);
      applyWorldUV(geo, new THREE.Vector3(x, yBase + h / 2, z), this.surf.scale(opts.surface), opts.rotateTex);
    } else {
      mat = new THREE.MeshStandardMaterial({
        color,
        roughness: opts.rough ?? 0.85,
        metalness: opts.metal ?? 0,
      });
      if (opts.emissive !== undefined) {
        mat.emissive = new THREE.Color(opts.emissive);
        mat.emissiveIntensity = opts.emissiveIntensity ?? 1;
      }
    }
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, yBase + h / 2, z);
    if (!collide && yBase >= 2.6 && h <= 0.5) mesh.userData.fall = 3;
    mesh.castShadow = shadow;
    mesh.receiveShadow = true;
    this.group.add(mesh);
    this.raycastTargets.push(mesh);
    if (collide) {
      this.colliders.push({
        minX: x - w / 2, maxX: x + w / 2,
        minY: yBase, maxY: yBase + h,
        minZ: z - d / 2, maxZ: z + d / 2,
      });
    }
    return mesh;
  }

  // ---------- зоны ----------

  private buildGround(): void {
    // декабрь: снег по территории и в лесу за забором (край тонет в дымке), поверх — мощение и настилы.
    // С 04.12.2026 — рельеф (Terrain.ts): к дороге на западе земля уходит на 2 м вниз;
    // дорога и нижний двор — укатанный снег (цвет вершин сетки)
    const snow = this.surf.material('snow').clone();
    snow.vertexColors = true;
    const ground = new THREE.Mesh(buildTerrainGeometry(roadMask, this.surf.scale('snow')), snow);
    ground.receiveShadow = true;
    this.group.add(ground);
    this.raycastTargets.push(ground);

    // площадь перед корпусом — серые плиты (как вокруг бассейна на фото); южнее — снежный газон.
    // Западнее угла БК плиты кончаются у края террасы (дальше — подпорная стенка и двор внизу)
    const tiles: BoxOpts = { yBase: -0.02, collide: false, shadow: false, surface: 'tiles' };
    const xc = BK_NW[0] - 0.02;
    this.box((-21 + xc) / 2, (-23.5 + TERRACE_Z - 0.4) / 2, xc + 21, 0.04, TERRACE_Z - 0.4 + 23.5, 0, tiles);
    this.box((xc + 21) / 2, -14.5, 21 - xc, 0.04, 18, 0, tiles);
    this.buildTerrace();
  }

  /**
   * Терраса кафе АБК над нижним двором (фото): край площади — подпорная стенка в том же
   * металлосайдинге, что БК, сверху перила (деревянные стойки, стальные прутья).
   * Стенка идёт от пандуса дороги до северо-западного угла БК; у пандуса она ниже.
   */
  private buildTerrace(): void {
    const x0 = TERRACE_X0;
    const x1 = BK_NW[0];
    const z = TERRACE_Z;
    const top = 0.05;
    // куски по 1 м с низом по земле двора; одинаковые подряд — одним боксом
    const pieces: Array<[number, number, number]> = [];
    for (let x = x0; x < x1 - 1e-3; x += 1) {
      const xb = Math.min(x + 1, x1);
      const low = Math.min(terrainHeight(x + 0.01, z + 0.02), terrainHeight(xb - 0.01, z + 0.02)) - 0.15;
      const last = pieces[pieces.length - 1];
      if (last && Math.abs(last[2] - low) < 0.01) last[1] = xb;
      else pieces.push([x, xb, low]);
    }
    for (const [a, b, low] of pieces) {
      this.box((a + b) / 2, z - 0.2, b - a, top - low, 0.4, 0, { yBase: low, surface: 'siding', rotateTex: true });
    }
    // перила: стойки и поручень из дерева, четыре стальных прутка, снег на поручне
    const wood: THREE.BufferGeometry[] = [];
    const bars: THREE.BufferGeometry[] = [];
    const snowCap: THREE.BufferGeometry[] = [];
    const rz = z - 0.2;
    const len = x1 - x0 - 0.3;
    const cx = x0 + 0.15 + len / 2;
    const n = Math.max(2, Math.round(len / 1.7));
    for (let i = 0; i <= n; i++) {
      wood.push(new THREE.BoxGeometry(0.1, 1.1, 0.1).translate(x0 + 0.15 + (len * i) / n, top + 0.55, rz));
    }
    wood.push(new THREE.BoxGeometry(len + 0.1, 0.06, 0.14).translate(cx, top + 1.13, rz));
    snowCap.push(new THREE.BoxGeometry(len + 0.1, 0.05, 0.16).translate(cx, top + 1.185, rz));
    for (const y of [0.22, 0.44, 0.66, 0.88]) bars.push(new THREE.BoxGeometry(len, 0.025, 0.025).translate(cx, top + y, rz + 0.06));
    const woodMesh = new THREE.Mesh(mergeGeometries(wood)!, new THREE.MeshStandardMaterial({ color: 0x5a3b26, roughness: 0.8 }));
    const barMesh = new THREE.Mesh(mergeGeometries(bars)!, this.surf.steel());
    const snowMesh = new THREE.Mesh(mergeGeometries(snowCap)!, this.surf.material('snow'));
    woodMesh.castShadow = barMesh.castShadow = true;
    this.group.add(woodMesh, barMesh, snowMesh);
    this.raycastTargets.push(woodMesh);
    this.colliders.push({ minX: x0, maxX: x1, minY: top, maxY: top + 1.2, minZ: rz - 0.1, maxZ: rz + 0.1 });

    // столики летнего кафе под снегом (как на фото террасы); стулья с 06.12.2026 подвижные
    // (LooseProps.ts: опрокидываются, снег с сиденья слетает), коллайдер — только у стола
    const tableMat = new THREE.MeshStandardMaterial({ color: 0x3b3f45, roughness: 0.6, metalness: 0.4 });
    const parts: THREE.BufferGeometry[] = [];
    const caps: THREE.BufferGeometry[] = [];
    for (const [tx, tz] of [[-19.2, -8.0], [-16.4, -7.6], [-13.6, -8.1]]) {
      parts.push(new THREE.BoxGeometry(0.9, 0.04, 0.9).translate(tx, 0.74, tz));
      parts.push(new THREE.CylinderGeometry(0.04, 0.04, 0.72, 6).translate(tx, 0.36, tz));
      parts.push(new THREE.CylinderGeometry(0.28, 0.28, 0.03, 10).translate(tx, 0.015, tz));
      caps.push(new THREE.BoxGeometry(0.86, 0.07, 0.86).translate(tx, 0.795, tz));
      // спинка — от стола (на запад у левого стула, на восток у правого)
      for (const dx of [-0.75, 0.75]) this.looseSpots.push({ kind: 'terraceChair', x: tx + dx, y: 0, z: tz, yaw: dx < 0 ? Math.PI / 2 : -Math.PI / 2 });
      this.colliders.push({ minX: tx - 0.47, maxX: tx + 0.47, minY: 0, maxY: 0.82, minZ: tz - 0.47, maxZ: tz + 0.47 });
    }
    const tableMesh = new THREE.Mesh(mergeGeometries(parts)!, tableMat);
    tableMesh.castShadow = true;
    const capMesh = new THREE.Mesh(mergeGeometries(caps)!, this.surf.material('snow'));
    this.group.add(tableMesh, capMesh);
    this.raycastTargets.push(tableMesh);
  }

  private buildPerimeter(): void {
    // По границе терм, посёлка и резиденции. Все участки параллельны осям.
    // по рельефу — ступенями по 1 м там, где земля идёт под уклон (пандус дороги, спуск на юге)
    const fence: BoxOpts = { surface: 'planks' };
    for (let i = 0; i < FENCE.length; i++) {
      const [ax, az] = FENCE[i];
      const [bx, bz] = FENCE[(i + 1) % FENCE.length];
      const len = Math.hypot(bx - ax, bz - az);
      const pieces: Array<[number, number, number, number]> = []; // t0, t1, низ, верх
      const n = Math.ceil(len);
      for (let k = 0; k < n; k++) {
        const t0 = k / n;
        const t1 = (k + 1) / n;
        const h0 = terrainHeight(ax + (bx - ax) * t0, az + (bz - az) * t0);
        const h1 = terrainHeight(ax + (bx - ax) * t1, az + (bz - az) * t1);
        const lo = Math.min(h0, h1) - (h0 === h1 ? 0 : 0.15);
        const hi = Math.max(h0, h1) + 2.6;
        const last = pieces[pieces.length - 1];
        if (last && Math.abs(last[2] - lo) < 0.01 && Math.abs(last[3] - hi) < 0.01) last[1] = t1;
        else pieces.push([t0, t1, lo, hi]);
      }
      for (const [t0, t1, lo, hi] of pieces) {
        // крайние куски — с нахлёстом 0,5 м на угол (как раньше: забор без щелей в углах)
        const e0 = t0 === 0 ? -0.5 / len : 0;
        const e1 = t1 === 1 ? 0.5 / len : 0;
        const x0 = ax + (bx - ax) * (t0 + e0);
        const z0 = az + (bz - az) * (t0 + e0);
        const x1 = ax + (bx - ax) * (t1 + e1);
        const z1 = az + (bz - az) * (t1 + e1);
        const w = Math.max(Math.abs(x1 - x0), 1);
        const d = Math.max(Math.abs(z1 - z0), 1);
        this.box((x0 + x1) / 2, (z0 + z1) / 2, w, hi - lo, d, 0, { ...fence, yBase: lo });
      }
    }
  }

  private async buildBuilding(): Promise<void> {
    await this.stage('Главный корпус', 23);
    // Корпус: сплошные блоки по краям (обшивка тёплой доской горизонтально) и входная
    // группа внутри (Interior.ts) — тамбур за башней, холл, зал, коридор, гардероб.
    // Корпус удлинён на север до z −41,8: интерьер по плану глубже прежних 8 м.
    const main = this.capture(0);
    const clad: BoxOpts = { surface: 'cladding', rotateTex: true };
    this.box(-16.875, -27.5, 8.25, 6, 8, 0, clad);    // западный блок: x −21…−12,75
    this.box(-5.225, -25.25, 4.55, 6, 3.5, 0, clad);  // блок туалетов: x −7,5…−2,95 (по плану)
    // восточнее зала — крыло зон 5–10 по плану (Wing.ts) вместо прежнего глухого блока
    // кровля над блоками (над входной группой — в Interior), на ней снег
    const roof = (x0: number, x1: number, z0: number, z1: number) => {
      const cx = (x0 + x1) / 2;
      const cz = (z0 + z1) / 2;
      this.box(cx, cz, x1 - x0, 0.5, z1 - z0, 0x1a1c1f, { yBase: 6, collide: false });
      this.box(cx, cz, x1 - x0 - 0.4, 0.12, z1 - z0 - 0.4, 0, { yBase: 6.5, collide: false, shadow: false, surface: 'snow' });
    };
    roof(-21.5, -2.95, -31.7, -23.0);

    // башня входа с вывеской: пилоны и верх над дверным проёмом — через неё входят в тамбур
    const panels: BoxOpts = { surface: 'panels' };
    const doorTop = FLOOR_Y + 2.6;
    this.box(-12.275, -23.1, 1.95, 9.5, 0.8, 0, panels);  // левый пилон
    this.box(-7.725, -23.1, 1.95, 9.5, 0.8, 0, panels);   // правый пилон
    this.box(-10, -23.1, 2.6, 9.5 - doorTop, 0.8, 0, { ...panels, yBase: doorTop });
    this.box(-10, -23.1, 6.3, 0.12, 0.7, 0, { yBase: 9.5, collide: false, shadow: false, surface: 'snow' });
    this.buildSign();
    main();

    // терраса перед входом (уровень пола здания) и плитка в нише перед стеклянной стеной зала
    // и окнами женской раздевалки
    this.box(-10, -21.5, 10, FLOOR_Y, 2.6, 0, { surface: 'tiles', tint: 0xa9adb2 });
    this.box(6.835, -25.225, 19.57, 0.04, 3.45, 0, { yBase: -0.02, collide: false, shadow: false, surface: 'tiles' });

    // входная группа по плану и фото: оболочка, полы, стены, мебель
    const interior = buildInterior(this.surf);
    this.group.add(interior.shell, interior.inside);
    this.colliders.push(...interior.colliders);
    this.raycastTargets.push(...interior.raycastTargets);
    this.buildings.register(0, [interior.shell, interior.inside], interior.colliders);
    this.doorSpecs.push(...interior.doors.map(d => ({ ...d, building: 0 })));

    // крыло зон 5–10: раздевалки, душевые, выплыв, кафе, детская
    await this.stage('Галерея', 32);
    const wing = buildWing(this.surf);
    this.group.add(wing.shell, wing.inside);
    this.colliders.push(...wing.colliders);
    this.raycastTargets.push(...wing.raycastTargets);
    this.looseSpots.push(...wing.loose);
    this.buildings.register(1, [wing.shell, wing.inside], wing.colliders);

    // банный комплекс к югу: сауны, пулбар, немецкий бар, морской и аэро-гидро бассейны
    await this.stage('Банный комплекс', 43);
    const bath = buildBath(this.surf);
    this.group.add(bath.shell, bath.inside);
    this.colliders.push(...bath.colliders);
    this.raycastTargets.push(...bath.raycastTargets);
    this.group.add(bath.foundation);
    this.colliders.push(...bath.supports);
    this.buildings.register(2, [bath.shell, bath.inside], bath.colliders);
    this.doorSpecs.push(...bath.doors.map(d => ({ ...d, building: 2 })));
    this.passages.push(...bath.passages);
    this.roomSpots = bath.rooms;
    this.bathPools = bath.pools;
    this.bathFoam = bath.foam;
    for (const [x, y, z, r] of bath.glows) this.lightPool(x, y, z, r);

    // лестница на террасу (ступени по 0.21 — берутся шагом, без прыжка)
    const stepTops = [0.84, 0.63, 0.42, 0.21];
    for (let i = 0; i < stepTops.length; i++) {
      this.box(-10, -19.9 + i * 0.55, 7, stepTops[i], 0.55, 0, { surface: 'tiles', tint: 0x8c9096 });
    }

    // поручни из нержавейки по краям лестницы (как на фото входа)
    const rails: THREE.BufferGeometry[] = [];
    for (const xr of [-13.3, -6.7]) {
      const p = [
        new THREE.Vector3(xr, 1.95, -21.6),
        new THREE.Vector3(xr, 1.95, -20.2),
        new THREE.Vector3(xr, 1.11, -18.25),
        new THREE.Vector3(xr, 0.9, -17.6),
      ];
      const mid = new THREE.Vector3(xr, 1.58, -19.35);
      rails.push(handrail(p, [[p[0], 1.05], [p[1], 1.05], [mid, 0.63], [p[3], 0]]));
    }
    const railMesh = new THREE.Mesh(mergeGeometries(rails)!, this.surf.steel());
    railMesh.castShadow = true;
    this.group.add(railMesh);
    this.raycastTargets.push(railMesh);
  }

  private buildSign(): void {
    // вывеска «БАДЕН БАДЕН · термы» — рисуем на canvas-текстуре
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#2e3238';
    ctx.fillRect(0, 0, 512, 512);
    ctx.fillStyle = '#f5f7fa';
    ctx.font = 'bold 92px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('БАДЕН', 256, 180);
    ctx.fillText('БАДЕН', 256, 290);
    ctx.fillStyle = '#0f1114';
    ctx.fillRect(146, 340, 220, 64);
    ctx.fillStyle = '#ffb066';
    ctx.font = '46px Arial';
    ctx.fillText('термы', 256, 388);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(5.2, 5.2),
      new THREE.MeshBasicMaterial({ map: tex })
    );
    sign.position.set(-10, 6.4, -22.68); // выше дверного проёма
    this.group.add(sign);
  }

  private buildPools(): void {
    // бассейны — по схеме комплекса: основной у выплыва (с каналом из здания)
    // и маленький детский рядом с ним («10»); перед главным входом бассейнов нет
    this.buildSwimPool();
    this.pool(43.5, -18.8, 7, 4.5, 0.6, 1.0);
    // крытые бассейны банного комплекса (в т.ч. повёрнутые по осям его залов)
    for (const b of this.bathPools) this.addPool(b.spec, b.rimW, b.rimH);

    // массажные «гусаки» из нержавейки на каменных площадках (как на фото):
    // вода падает из загнутых труб, у места падения — пена и бурление
    const stations: JetStationSpec[] = [
      // островок с «гусаками» посередине и ряд у западной стенки
      { x: 55.5, z: -35, along: 'x', out: 1, count: 5, spacing: 0.8, topY: 0.42 },
      { x: 48.5, z: -39, along: 'z', out: 1, count: 4, spacing: 0.8, topY: 0.42 },
    ];
    for (const s of stations) {
      const len = (s.count - 1) * s.spacing + 0.9;
      const [w, d] = s.along === 'x' ? [len, 0.7] : [0.7, len];
      this.box(s.x, s.z, w, 0.62, d, 0, { yBase: -0.2, surface: 'stone' });
    }
    this.jets = buildJets(stations, this.surf.steel(), WATER_Y);
    this.group.add(this.jets.pipes, this.jets.streams, this.jets.splashes);
    this.raycastTargets.push(this.jets.pipes);

    // вода — один меш на все бассейны (отражение считается одним проходом)
    const A = ATMOSPHERE;
    this.water = new PoolWater({
      pools: this.poolSpecs,
      waterY: WATER_Y,
      lowSpec: this.lowSpec,
      sunDir: SUN_POS,
      sunColor: A.sun,
      sky: { top: A.skyTop, mid: A.skyMid, horizon: A.skyHorizon },
      jets: [...this.jets.foam, ...this.bathFoam],
    });
    this.group.add(this.water.mesh);
    this.raycastTargets.push(this.water.mesh);

    // пар над тёплой водой
    this.steam = new Steam(this.poolSpecs, WATER_Y, this.lowSpec);
    this.group.add(this.steam.mesh);
  }

  /**
   * Бассейн у выплыва («9» на схеме) и канал из здания («8»): одна вода, у бассейна в западном
   * бортике разрыв под канал, у канала бортики только по бокам. Шейдер воды знает про стыки
   * (open) — на месте стыка не рисует стенку чаши.
   */
  private buildSwimPool(): void {
    const P = POOL9;
    const t = 0.5;
    const h = 0.26;
    const gap: RimGap = { side: 'w', from: SWIM.z0, to: SWIM.z1 };
    this.poolSpecs.push({
      x: (P.x0 + P.x1) / 2, z: (P.z0 + P.z1) / 2, w: P.x1 - P.x0, d: P.z1 - P.z0,
      depth: P.depth, radius: P.radius, open: { side: 'w', from: SWIM.z0, to: SWIM.z1 },
    });
    // канал: от подножия ступеней в здании до бассейна (под витражом — притолока и шторка)
    this.poolSpecs.push({
      x: (SWIM.x0 + P.x0) / 2, z: (SWIM.z0 + SWIM.z1) / 2, w: P.x0 - SWIM.x0, d: SWIM.z1 - SWIM.z0,
      depth: P.depth, radius: 0, open: { side: 'e', from: SWIM.z0, to: SWIM.z1 },
    });
    const rims = [
      rimWithGaps(P.x0, P.x1, P.z0, P.z1, P.radius, t, h, [gap]),
      // бортики канала снаружи: от фасада выплыва (он косой) до бортика бассейна
      rimWithGaps(36.6, P.x0 - t, SWIM.z0, SWIM.z1, 0, t, h, [], ['n']),
      rimWithGaps(38.3, P.x0 - t, SWIM.z0, SWIM.z1, 0, t, h, [], ['s']),
    ];
    const geo = mergeGeometries(rims.map((r) => r.geometry))!;
    applyWorldUV(geo, new THREE.Vector3(), this.surf.scale('stone'));
    const rim = new THREE.Mesh(geo, this.surf.material('stone'));
    rim.castShadow = true;
    rim.receiveShadow = true;
    this.group.add(rim);
    this.raycastTargets.push(rim);
    for (const r of rims) {
      for (const a of r.straight) this.colliders.push({ minX: a.x0, maxX: a.x1, minY: 0, maxY: h, minZ: a.z0, maxZ: a.z1 });
    }
    // плиты у воды и настил под шезлонги вокруг
    const cx = (P.x0 + P.x1) / 2;
    const cz = (P.z0 + P.z1) / 2;
    this.box(cx, cz, P.x1 - P.x0 + 4.5, 0.03, P.z1 - P.z0 + 4.5, 0, { collide: false, shadow: false, surface: 'tiles' });
    this.box(40.6, (SWIM.z0 + SWIM.z1) / 2, 5.2, 0.03, SWIM.z1 - SWIM.z0 + 2.4, 0, { collide: false, shadow: false, surface: 'tiles' });
    this.box(54, -35, 27, 0.04, 28, 0, { yBase: -0.02, collide: false, shadow: false, surface: 'planks' });
    this.waterZones.push(
      { x: cx, z: cz, w: P.x1 - P.x0 - 0.5, d: P.z1 - P.z0 - 0.5 },
      { x: (SWIM.x0 + P.x0) / 2, z: (SWIM.z0 + SWIM.z1) / 2, w: P.x0 - SWIM.x0, d: SWIM.z1 - SWIM.z0 - 0.4 },
    );
    // канал заходит в бассейн на 0,6 м — на стыке нет «ступеньки» между зонами
    this.addSwimZone(cx, cz, P.x1 - P.x0, P.z1 - P.z0, P.depth, P.radius);
    this.addSwimZone((SWIM.x0 + P.x0 + 0.6) / 2, (SWIM.z0 + SWIM.z1) / 2, P.x0 + 0.6 - SWIM.x0, SWIM.z1 - SWIM.z0, P.depth, 0);
  }

  /**
   * Чаша по PoolSpec (в т.ч. повёрнутая): зеркало воды, каменный бортик, зона замедления.
   * Низкий бортик перешагивают; высокий (купели) — препятствие.
   */
  private addPool(spec: PoolSpec, rimW: number, rimH: number): void {
    this.poolSpecs.push(spec);
    const rot = spec.rot ?? 0;
    const rim = rimWithGaps(-spec.w / 2, spec.w / 2, -spec.d / 2, spec.d / 2, spec.radius, rimW, rimH);
    rim.geometry.rotateY(-rot);
    const base = spec.base ?? 0;
    rim.geometry.translate(spec.x, base, spec.z);
    applyWorldUV(rim.geometry, new THREE.Vector3(), this.surf.scale('stone'));
    const mesh = new THREE.Mesh(rim.geometry, this.surf.material('stone'));
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.group.add(mesh);
    this.raycastTargets.push(mesh);
    if (rimH > STEP_UP) {
      for (const c of scanStrips(rectPoly(spec.x, spec.z, spec.w + 2 * rimW, spec.d + 2 * rimW, rot), base, base + rimH, 0.25)) this.colliders.push(c);
    }
    this.waterZones.push({ x: spec.x, z: spec.z, w: spec.w - 0.4, d: spec.d - 0.4, rot });
    // купели с высоким бортиком — препятствие (в них не заходят); в остальных плавают
    if (rimH <= STEP_UP) this.addSwimZone(spec.x, spec.z, spec.w, spec.d, spec.depth, spec.radius, rot, base);
  }

  private addSwimZone(x: number, z: number, w: number, d: number, depth: number, radius: number, rot = 0, base = 0): void {
    this.swimZones.push({ x, z, w, d, rot, base, r: Math.min(radius, w / 2, d / 2), depth });
  }

  private pool(x: number, z: number, w: number, d: number, depth: number, radius: number): void {
    // зеркало воды — по внутренний край бортиков, углы скруглены
    const W = w - 0.5;
    const D = d - 0.5;
    this.poolSpecs.push({ x, z, w: W, d: D, depth, radius });

    // бортик-кольцо из светлого камня с фаской (0.26 — перешагивается)
    const t = 0.5;
    const h = 0.26;
    const rimGeo = roundedRimGeometry(x, z, W, D, radius, t, h);
    applyWorldUV(rimGeo, new THREE.Vector3(), this.surf.scale('stone'));
    const rim = new THREE.Mesh(rimGeo, this.surf.material('stone'));
    rim.castShadow = true;
    rim.receiveShadow = true;
    this.group.add(rim);
    this.raycastTargets.push(rim);
    // коллизии — прямые участки бортика; на скруглённых углах просто проходят
    const x0 = x - W / 2 + radius;
    const x1 = x + W / 2 - radius;
    const z0 = z - D / 2 + radius;
    const z1 = z + D / 2 - radius;
    this.colliders.push(
      { minX: x0, maxX: x1, minY: 0, maxY: h, minZ: z - D / 2 - t, maxZ: z - D / 2 },
      { minX: x0, maxX: x1, minY: 0, maxY: h, minZ: z + D / 2, maxZ: z + D / 2 + t },
      { minX: x - W / 2 - t, maxX: x - W / 2, minY: 0, maxY: h, minZ: z0, maxZ: z1 },
      { minX: x + W / 2, maxX: x + W / 2 + t, minY: 0, maxY: h, minZ: z0, maxZ: z1 },
    );
    // обход вокруг чаши — серые плиты по 2 м (на фото — камень у воды, дальше настил)
    this.box(x, z, w + 4, 0.03, d + 4, 0, { collide: false, shadow: false, surface: 'tiles' });

    this.waterZones.push({ x, z, w: w - 1, d: d - 1 });
    this.addSwimZone(x, z, W, D, depth, radius);
  }

  private buildFurniture(): void {
    // белые шезлонги группами по три вдоль краёв настила, ногами к воде (как на аэрофото);
    // между группами проходы — зомби и игрок не упираются в сплошную стену
    const loungers: LoungerSpot[] = [];
    // газон между кафе и банным комплексом (как на схеме): две группы по три
    for (const x0 of [26, 30]) for (let k = 0; k < 3; k++) loungers.push({ x: x0 + k, z: -9, head: 'n' });
    // Шезлонги у основного бассейна. Зимой аквапарк законсервирован.
    for (const z0 of [-42, -37, -32]) for (let k = 0; k < 3; k++) loungers.push({ x: 65.0, z: z0 + k, head: 'e' });
    for (const x0 of [47, 53, 59]) for (let k = 0; k < 3; k++) loungers.push({ x: x0 + k, z: -23.0, head: 's' });
    const lo = buildLoungers(loungers);
    this.group.add(lo.mesh);
    this.raycastTargets.push(lo.mesh);
    this.colliders.push(...lo.colliders);

    // геодезический купол-глэмпинг (треугольные панели, снег на пологих)
    const endDome = this.capture(3);
    const dome = geodesicDome(3);
    dome.position.set(-23, 0, -14);
    this.group.add(dome);
    this.raycastTargets.push(dome);
    this.colliders.push({ minX: -25.6, maxX: -20.4, minY: 0, maxY: 3, minZ: -16.6, maxZ: -11.4 });

    endDome();

    // синий шатёр на газоне: стойки, подзор, пирамидальная крыша
    const endTent = this.capture(4);
    const tent = gazebo(3.2, 2.3, this.surf.steel());
    const [tx, tz] = [40, 24];
    tent.position.set(tx, 0, tz);
    this.group.add(tent);
    for (const [dx, dz] of [[-1.6, -1.6], [1.6, -1.6], [-1.6, 1.6], [1.6, 1.6]]) {
      this.colliders.push({ minX: tx + dx - 0.06, maxX: tx + dx + 0.06, minY: 0, maxY: 2.3, minZ: tz + dz - 0.06, maxZ: tz + dz + 0.06 });
    }

    endTent();

    // оранжевый зонт на южном настиле
    const umbrella = new THREE.Mesh(
      new THREE.ConeGeometry(1.8, 0.9, 10),
      new THREE.MeshStandardMaterial({ color: 0xd86a2a, roughness: 0.8 })
    );
    umbrella.position.set(6, 2.6, 19);
    umbrella.castShadow = true;
    this.group.add(umbrella);
    this.box(6, 19, 0.12, 2.4, 0.12, 0x44484e);

    // бревенчатая сауна во дворе за БК (с юго-запада её вытеснила дорога под уклон):
    // брёвна горизонтально, на крыше снег, дверь — на север, к БК
    const endSauna = this.capture(5);
    this.box(-12.5, 23.2, 7, 3.4, 5.5, 0, { surface: 'planks', rotateTex: true, tint: 0xc9a882 });
    this.box(-12.5, 23.2, 8, 0.4, 6.5, 0x241a10, { yBase: 3.4, collide: false });
    this.box(-12.5, 23.2, 7.6, 0.12, 6.1, 0, { yBase: 3.8, collide: false, shadow: false, surface: 'snow' });
    this.box(-12.5, 20.38, 1.2, 2, 0.14, 0, { collide: false, glass: 'door' });

    endSauna();

    // бар-киоск на площади: обшивка как у корпуса, снег на крыше (место у кухни занял её блок)
    const endBar = this.capture(6);
    this.box(10, -18, 4, 2.6, 3, 0, { surface: 'cladding', rotateTex: true });
    this.box(10, -18, 3.9, 0.1, 2.9, 0, { yBase: 2.6, collide: false, shadow: false, surface: 'snow' });
    this.box(10, -16.4, 3.2, 1, 0.15, 0, { yBase: 0.9, collide: false, glass: 'facade' });
    endBar();

  }

  addCover(bounds: AABB, mesh: THREE.Mesh): void {
    this.colliders.push(bounds);
    this.raycastTargets.push(mesh);
  }

  private buildTrees(): void {
    // ели по периметру внутри забора (как раньше — с коллизией ствола)
    // западные ели отодвинуты с дороги (рельеф 04.12.2026); у пандуса и во дворе — внизу
    const inside: Array<[number, number]> = [
      [-23.0, 16.5], [-23.6, -20.5], [-23.0, 27.5], [-18, 29], [-5, 29.5], [8, 29],
      [20, 29.5], [29, 24], [29, -6], [-24.3, -27],
      [-22.5, 22.5], [16, 28.5],
      // у банного комплекса и во дворе за ним
      [-18.6, 13.8], [-1, 19.5], [14, 16.2], [34, 24], [44, 20.5], [52, 27], [60, 20], [64.5, 12], [30, 28.5],
      // задворки за корпусом
      [-24.3, -38], [-17, -36.5],
      // северо-восток: у забора вокруг бассейна выплыва и перед кафе
      [36, -10.8], [49.5, -13.5], ...this.resort.trees,
    ];
    const spots: TreeSpot[] = inside.map(([x, z], i) => ({ x, z, y: terrainHeight(x, z), kind: 'spruce', scale: 0.62 + ((i * 37) % 10) / 36 }));
    for (const [x, z] of inside) {
      const y = terrainHeight(x, z);
      this.colliders.push({ minX: x - 0.35, maxX: x + 0.35, minY: y, maxY: y + 2.4, minZ: z - 0.35, maxZ: z + 0.35 });
    }

    for (const [x, z, y, scale] of this.resort.pines) {
      spots.push({ x, z, y, kind: 'pine', scale });
      this.colliders.push({ minX: x - .24, maxX: x + .24, minZ: z - .24, maxZ: z + .24, minY: y, maxY: y + 6 });
    }

    // лес за забором: гуще у забора, реже вдали; сосны выше елей. Дальние тонут в дымке
    let s = 0x5eed1234;
    const rnd = () => {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    };
    const want = this.lowSpec ? 100 : 255;
    const pts: Array<[number, number, number]> = [];
    const gap = 3.5; // от забора до первых деревьев
    const edges = FENCE.map((a, i) => {
      const b = FENCE[(i + 1) % FENCE.length];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const n: [number, number] = [-(b[1] - a[1]) / len, (b[0] - a[0]) / len];
      const mx = (a[0] + b[0]) / 2 + n[0] * 0.5;
      const mz = (a[1] + b[1]) / 2 + n[1] * 0.5;
      const out: [number, number] = insidePoly(mx, mz, FENCE) ? [-n[0], -n[1]] : n;
      return { a, b, len, out };
    });
    const total = edges.reduce((acc, e) => acc + e.len, 0);
    for (let guard = 0; pts.length < want && guard < 9000; guard++) {
      let pick = rnd() * total;
      const e = edges.find((ed) => (pick -= ed.len) < 0) ?? edges[0];
      const t = rnd() * 1.3 - 0.15;                     // и чуть за концами отрезка — углы тоже в лесу
      const off = gap + 42 * Math.pow(rnd(), 1.7);       // насколько дальше забора
      const x = e.a[0] + (e.b[0] - e.a[0]) * t + e.out[0] * off;
      const z = e.a[1] + (e.b[1] - e.a[1]) * t + e.out[1] * off;
      if (insidePoly(x, z, FENCE) || edges.some((ed) => distToSeg(x, z, ed.a, ed.b) < gap)) continue;
      if (pts.some(([px, pz]) => (px - x) ** 2 + (pz - z) ** 2 < 14)) continue;
      pts.push([x, z, off]);
    }
    for (const [x, z, off] of pts) {
      const pine = rnd() < 0.55;
      const far = off > 14; // вдали от забора — без теней (теневая камера ездит за игроком)
      spots.push({ x, z, y: terrainHeight(x, z), kind: pine ? 'pine' : 'spruce', scale: pine ? 0.8 + rnd() * 0.4 : 0.85 + rnd() * 0.55, far });
    }
    // Второй план за верхним рядом домов. Высокие сосны с просветами между группами.
    for (let i = 0; i < (this.lowSpec ? 42 : 85); i++) {
      const x = -24 + rnd() * 107, z = -93 - rnd() * 24;
      const pine = rnd() < .61;
      spots.push({ x, z, y: terrainHeight(x, z) - .2, far: true, kind: pine ? 'pine' : 'spruce',
        scale: (pine ? 1.1 : .98) + .57 * rnd() });
    }
    this.group.add(new Forest(spots, this.lowSpec).group, understory(this.lowSpec));
  }

  /**
   * Купол неба с вертикальным градиентом (горизонт → зенит). Градиент считается
   * по направлению взгляда из камеры, поэтому горизонт не «ездит» при наклоне камеры.
   * Радиус 120 < дальней плоскости камеры (200) с запасом на размер уровня.
   */
  private buildSky(): void {
    this.skyMat = createSkyMaterial({ top: ATMOSPHERE.skyTop, mid: ATMOSPHERE.skyMid, horizon: ATMOSPHERE.skyHorizon });
    const sky = new THREE.Mesh(new THREE.SphereGeometry(120, 32, 16), this.skyMat);
    this.skyDome = sky;
    sky.renderOrder = -1;
    sky.frustumCulled = false;
    this.group.add(sky);
  }

  private buildLights(): void {
    const A = ATMOSPHERE;
    this.hemi = new THREE.HemisphereLight(A.hemiSky, A.hemiGround, A.hemiIntensity);
    this.group.add(this.hemi);

    const sun = new THREE.DirectionalLight(A.sun, A.sunIntensity);
    sun.castShadow = true;
    // на телефонах тени вдвое легче
    const shadowRes = this.lowSpec ? 1024 : 2048;
    sun.shadow.mapSize.set(shadowRes, shadowRes);
    // теневая камера ±48 м едет за игроком (арена ~100 м — целиком в карту теней не влезает)
    sun.shadow.camera.left = -SHADOW_HALF;
    sun.shadow.camera.right = SHADOW_HALF;
    sun.shadow.camera.top = SHADOW_HALF;
    sun.shadow.camera.bottom = -SHADOW_HALF;
    sun.shadow.camera.near = 5;
    sun.shadow.camera.far = 120;
    this.group.add(sun, sun.target);
    this.sun = sun;
    this.followShadow(new THREE.Vector3(-10, 0, -16)); // старт игрока у лестницы

    // тёплые фонари на площади и настиле
    const lampSpots: Array<[number, number]> = [[-16, -12], [16, -13], [-14, 16], [22, -8], [64.5, -24]];
    for (const [x, z] of lampSpots) {
      this.box(x, z, 0.16, 4.6, 0.16, 0x26282c);
      const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.22, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xffc078 })
      );
      bulb.position.set(x, 4.5, z);
      this.group.add(bulb);
      // свет фонаря — лампа в шейдере (SceneLight.ts): тот же спад, что у PointLight(34, 22, 2)
      addLamp(new SceneLamp(0xffa04d, 34, 22)).position.set(x, 4.4, z);
      this.halos.push({ x, y: 4.5, z, size: 1.7, color: 0xffb46e, strength: 0.55 });
    }

    // свечение воды теперь рисует сам шейдер воды (подводные фонари) — отдельные
    // точечные источники над бассейнами убраны: каждый стоил ~4 % кадра на всех поверхностях

    // тёплый свет в зале входной группы — одна лампа, остальное освещение интерьера —
    // светящиеся светильники и полки
    const hall = addLamp(new SceneLamp(0xffd9b0, 30, 16));
    hall.position.set(-4.5, FLOOR_Y + 3.0, -31.0); // между залом и гардеробной стойкой
    // та же лампа переезжает в сауну, где игрок (updateRoomLight)
    this.roomLight = hall;
    this.hallSpot = { zones: [], y: FLOOR_Y, light: hall.position.clone(), color: 0xffd9b0, intensity: 30, distance: 16 };
  }

  /** Тёплый свет — в сауну, где игрок (или у её двери); иначе — в зал входной группы. */
  private updateRoomLight(time: number, focus: THREE.Vector3): void {
    const dt = Math.min(0.1, Math.max(0, time - this.roomTime));
    this.roomTime = time;
    let want = -1;
    for (let i = 0; i < this.roomSpots.length && want < 0; i++) {
      const r = this.roomSpots[i];
      if (Math.abs(focus.y - r.y) < 1.6 && r.zones.some((z) => pointInPoly(focus.x, focus.z, z))) want = i;
    }
    const L = this.roomLight;
    if (want !== this.roomAt) {
      // гаснет на старом месте, загорается на новом
      this.roomFade = Math.max(0, this.roomFade - dt / 0.12);
      if (this.roomFade === 0) {
        this.roomAt = want;
        const s = want < 0 ? this.hallSpot : this.roomSpots[want];
        L.position.copy(s.light);
        L.color.setHex(s.color);
        L.distance = s.distance;
      }
    } else this.roomFade = Math.min(1, this.roomFade + dt / 0.3);
    const s = this.roomAt < 0 ? this.hallSpot : this.roomSpots[this.roomAt];
    const part = this.buildings.parts[this.roomAt < 0 ? 0 : 2];
    L.intensity = part.hp === part.spec.hp ? s.intensity * this.roomFade : 0;
  }

  private buildGarlands(): void {
    // гирлянды: холодная — по фасаду (как на зимнем фото), тёплые — над площадью
    const addString = (from: THREE.Vector3, to: THREE.Vector3, count: number, sag: number) => {
      for (let i = 0; i < count; i++) {
        const t = i / (count - 1);
        const p = from.clone().lerp(to, t);
        p.y -= Math.sin(t * Math.PI) * sag;
        this.bulbPositions.push(p);
      }
    };
    // холодная по фасаду — двумя кусками, над нишей со стеклянной стеной зала разрыв
    addString(new THREE.Vector3(-20, 5.9, -23.4), new THREE.Vector3(-3.3, 5.9, -23.4), 15, 0.2);
    addString(new THREE.Vector3(5.1, 5.9, -26.85), new THREE.Vector3(16.5, 5.9, -26.85), 11, 0.2);
    const coldCount = this.bulbPositions.length;
    addString(new THREE.Vector3(-21, 5.2, -23.5), new THREE.Vector3(-16, 4.45, -12.2), 14, 0.7);
    addString(new THREE.Vector3(24.6, 5.0, -15.4), new THREE.Vector3(16, 4.45, -13.2), 12, 0.6);
    addString(new THREE.Vector3(-16, 4.45, -12), new THREE.Vector3(16, 4.45, -13), 30, 1.1);

    const geo = new THREE.SphereGeometry(0.07, 6, 6);
    const warm = new THREE.MeshBasicMaterial({ color: 0xffb066 });
    const cold = new THREE.MeshBasicMaterial({ color: 0xcfe4ff });
    const inst = new THREE.InstancedMesh(geo, warm, this.bulbPositions.length);
    const coldInst = new THREE.InstancedMesh(geo, cold, coldCount);
    const m = new THREE.Matrix4();
    let warmI = 0;
    let coldI = 0;
    this.bulbPositions.forEach((p, idx) => {
      m.setPosition(p);
      const isCold = idx < coldCount;
      const mesh = isCold ? coldInst : inst;
      const i = isCold ? coldI++ : warmI++;
      mesh.setMatrixAt(i, m);
      const owner = isCold ? (p.x < 0 ? 0 : 1) : idx < coldCount + 14 ? 0 : idx < coldCount + 26 ? 1 : -1;
      if (owner >= 0) {
        this.buildings.fixture(owner, mesh, i);
        this.buildings.parts[owner].lights.push(this.halos.length);
      }
      this.halos.push({ x: p.x, y: p.y, z: p.z, size: 0.42, color: isCold ? 0xcfe4ff : 0xffb066, strength: isCold ? 0.5 : 0.6 });
    });
    inst.count = warmI;
    this.group.add(inst, coldInst);
  }

  /**
   * Тёплое пятно света от фонаря на земле: прозрачная плоскость с радиальным градиентом,
   * аддитивно. Настоящий точечный свет стоит ~4 % кадра на все поверхности — пятно бесплатно.
   */
  private lightPool(x: number, y: number, z: number, r: number): void {
    if (!Level.poolTex) {
      const c = document.createElement('canvas');
      c.width = c.height = 128;
      const g = c.getContext('2d')!;
      const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
      grad.addColorStop(0, 'rgba(255, 196, 120, 0.55)');
      grad.addColorStop(0.45, 'rgba(255, 170, 90, 0.22)');
      grad.addColorStop(1, 'rgba(255, 150, 70, 0)');
      g.fillStyle = grad;
      g.fillRect(0, 0, 128, 128);
      Level.poolTex = new THREE.CanvasTexture(c);
      Level.poolTex.colorSpace = THREE.SRGBColorSpace;
    }
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(r * 2, r * 2).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ map: Level.poolTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })
    );
    m.position.set(x, y + 0.03, z);
    m.renderOrder = 1;
    this.group.add(m);
  }
  private static poolTex: THREE.CanvasTexture | null = null;

  /**
   * Белый служебный фургон у витража западного торца (как на фото с дороги): кузов,
   * кабина с тёмными стёклами, колёса, фары, снег на крыше. Местные координаты: x — вдоль.
   * С 07.12.2026 стёкла бьются (Glass.ts): по три окна с боков, лобовое и заднее — каждое
   * своим брусом (userData.panes). Кузов над поясом — рамка (пояс, крыша, стойки, торцы), внутри салон:
   * пол, потолок, спинки кресел — в разбитое боковое окно видно глубину; за лобовым и задним — тёмная панель.
   * Стекло закалённое (userData.tempered): рассыпается крошкой, зубцов в раме не остаётся.
   */
  private buildCar(cx: number, cz: number, ang: number): void {
    const y = terrainHeight(cx, cz);
    const L = 4.45;
    const W = 1.75;
    const paint: THREE.BufferGeometry[] = [];
    const glass: THREE.BufferGeometry[] = [];
    const cabin: THREE.BufferGeometry[] = [];
    const dark: THREE.BufferGeometry[] = [];
    const lamps: THREE.BufferGeometry[] = [];
    const red: THREE.BufferGeometry[] = [];
    const snowG: THREE.BufferGeometry[] = [];
    const box = (list: THREE.BufferGeometry[], w: number, h: number, d: number, x: number, yy: number, z: number) =>
      list.push(new THREE.BoxGeometry(w, h, d).translate(x, yy, z));
    box(paint, L, 0.6, W, 0, 0.66, 0);                       // нижний кузов
    // кабина и фургон (капот спереди) x −2,175…1,275, бок — z ±0,835: пояс под окнами, крыша, стойки,
    // торцы; полость между ними — салон
    const X0 = -2.175;
    const X1 = 1.275;
    const ZB = 0.835;
    box(paint, X1 - X0, 0.1, 2 * ZB, (X0 + X1) / 2, 1.01, 0);   // пояс 0,96…1,06
    box(paint, X1 - X0, 0.1, 2 * ZB, (X0 + X1) / 2, 1.53, 0);   // крыша 1,48…1,58
    for (const [a, b] of [[X0, -2.1], [-0.85, -0.75], [0.25, 0.35], [1.2, X1]]) {
      for (const s of [-1, 1]) box(paint, b - a, 0.42, 0.06, (a + b) / 2, 1.27, s * (ZB - 0.03));
    }
    box(paint, 0.04, 0.42, 2 * ZB, X0 + 0.02, 1.27, 0);          // задний торец
    box(paint, 0.04, 0.42, 2 * ZB, X1 - 0.02, 1.27, 0);          // передний — за лобовым
    // салон: пол, потолок, кресла (спинки с подголовниками) и диван второго ряда
    const seats: THREE.BufferGeometry[] = [];
    box(cabin, X1 - X0 - 0.1, 0.01, 2 * ZB - 0.1, (X0 + X1) / 2, 1.066, 0);
    box(cabin, X1 - X0 - 0.1, 0.01, 2 * ZB - 0.1, (X0 + X1) / 2, 1.474, 0);
    for (const sz of [-0.4, 0.4]) {
      box(seats, 0.12, 0.3, 0.5, 0.62, 1.21, sz);
      box(seats, 0.1, 0.1, 0.26, 0.6, 1.41, sz);
    }
    box(seats, 0.12, 0.28, 1.5, -0.35, 1.2, 0);
    for (const sz of [-0.5, 0, 0.5]) box(seats, 0.1, 0.09, 0.24, -0.37, 1.39, sz);
    // боковые окна: заднее, среднее, дверь кабины; между ними — стойки
    for (const [x0, x1] of [[-2.1, -0.85], [-0.75, 0.25], [0.35, 1.2]]) {
      for (const s of [-1, 1]) box(glass, x1 - x0, 0.42, 0.016, (x0 + x1) / 2, 1.27, s * 0.85);
    }
    // лобовое — с наклоном; салон — сразу за ним
    const tilt = (g: THREE.BufferGeometry, inset: number) => {
      g.rotateZ(-0.55);
      g.translate(L / 2 - 0.88 - Math.cos(0.55) * inset, 1.24 + Math.sin(0.55) * inset, 0);
      return g;
    };
    glass.push(tilt(new THREE.BoxGeometry(0.03, 0.5, W - 0.16), 0));
    cabin.push(tilt(new THREE.BoxGeometry(0.004, 0.48, W - 0.2), 0.022));
    box(glass, 0.03, 0.4, W - 0.3, -L / 2 + 0.025, 1.3, 0);   // заднее стекло; торец кузова — x −2,175
    box(cabin, 0.002, 0.38, W - 0.34, -L / 2 + 0.046, 1.3, 0);
    box(dark, 0.14, 0.24, W + 0.02, L / 2 - 0.02, 0.48, 0);  // бамперы
    box(dark, 0.14, 0.24, W + 0.02, -L / 2 + 0.02, 0.48, 0);
    for (const sx of [1.38, -1.32]) {
      for (const sz of [-1, 1]) {
        const wheel = new THREE.CylinderGeometry(0.31, 0.31, 0.2, 14);
        wheel.rotateX(Math.PI / 2);
        wheel.translate(sx, 0.31, sz * (W / 2 - 0.08));
        dark.push(wheel);
      }
    }
    for (const sz of [-0.62, 0.62]) {
      box(lamps, 0.04, 0.12, 0.3, L / 2 + 0.01, 0.78, sz);
      box(red, 0.04, 0.3, 0.1, -L / 2 - 0.01, 0.95, sz * 1.18);
    }
    box(snowG, L - 1.1, 0.1, W - 0.2, -0.5, 1.63, 0);
    box(snowG, 0.85, 0.05, W - 0.15, L / 2 - 0.45, 0.98, 0);  // на капоте
    const place = (list: THREE.BufferGeometry[], mat: THREE.Material, shadow: boolean, hit = shadow): THREE.Mesh => {
      const g = mergeGeometries(list)!;
      g.rotateY(-ang);
      g.translate(cx, y, cz);
      const m = new THREE.Mesh(g, mat);
      m.castShadow = shadow;
      m.receiveShadow = true;
      this.group.add(m);
      if (hit) this.raycastTargets.push(m);
      return m;
    };
    place(paint, new THREE.MeshStandardMaterial({ color: 0xe9e9e4, roughness: 0.32, metalness: 0.25 }), true);
    // стёкла — без индекса, по 36 вершин на окно: каждое бьётся отдельно (Glass.ts)
    const glassMat = this.surf.shine(new THREE.MeshStandardMaterial({ color: 0x1b222b, roughness: 0.08, metalness: 0.6 }));
    glassMat.userData.hit = 'glass';
    const windows = place(glass.map((g) => g.toNonIndexed()), glassMat, false, true);
    windows.userData.panes = glass.flatMap((_, i) => [i * 36, 36]);
    windows.userData.tempered = true;
    // салон — без износа (SceneLight.markWear): снег и грязь «в углах» внутри машины ни к чему; и почти
    // без отражений неба — карта окружения крышей не заслоняется, пол под скользящим взглядом светлел бы.
    // Не в склейку статики (noMerge): там общий крашеный материал — с износом и полными отражениями
    const inside = (list: THREE.BufferGeometry[], color: number, roughness: number) => {
      const m = new THREE.MeshStandardMaterial({ color, roughness, envMapIntensity: 0.3 });
      m.userData.noWear = true;
      place(list, m, false, true).userData.noMerge = true;
    };
    inside(cabin, 0x0d0f12, 0.85);
    inside(seats, 0x3a3d42, 0.8);
    place(dark, new THREE.MeshStandardMaterial({ color: 0x1c1d20, roughness: 0.7 }), true);
    place(lamps, new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff2d6, emissiveIntensity: 1.2 }), false);
    place(red, new THREE.MeshStandardMaterial({ color: 0x8a1010, emissive: 0x6a0808, emissiveIntensity: 1.0 }), false);
    place(snowG, this.surf.material('snow'), false);
    for (const c of scanStrips(rectPoly(cx, cz, L, W, ang), y, y + 1.6, 0.3)) this.colliders.push(c);
  }

  /**
   * Снежные отвалы по краям дороги после чистки (фото с дороги) и мусорный контейнер
   * во дворе у подпорной стенки. Отвалы — сплюснутые эллипсоиды, без коллизий (низкие).
   */
  private buildSnowbanks(): void {
    let seed = 77;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    const banks: THREE.BufferGeometry[] = [];
    for (let i = 0; i + 1 < ROAD.length; i++) {
      const [ax, az] = ROAD[i];
      const [bx, bz] = ROAD[i + 1];
      const len = Math.hypot(bx - ax, bz - az);
      const ux = (bx - ax) / len;
      const uz = (bz - az) / len;
      for (const side of [-1, 1]) {
        for (let s = 1.5; s < len - 1; s += 2.6 + rnd() * 2.2) {
          const off = (ROAD_HALF + 0.55) * side;
          const x = ax + ux * s - uz * off;
          const z = az + uz * s + ux * off;
          if (side === 1 && z > -7 && z < 13.5) continue; // въезд во двор
          if (x < -31.2 || insidePoly(x, z, YARD)) continue;
          const lx = 1.3 + rnd() * 1.4;
          const g = new THREE.SphereGeometry(1, 12, 8);
          g.scale(lx, 0.55 + rnd() * 0.25, 0.75 + rnd() * 0.3);
          g.rotateY(-Math.atan2(uz, ux) + (rnd() - 0.5) * 0.3);
          // на склоне дороги — ниже по низкому концу, чтобы не висел
          const h = Math.min(terrainHeight(x - ux * lx, z - uz * lx), terrainHeight(x + ux * lx, z + uz * lx));
          g.translate(x, h - 0.3, z);
          banks.push(g);
        }
      }
    }
    const geo = mergeGeometries(banks)!;
    applyWorldUV(geo, new THREE.Vector3(), this.surf.scale('snow'));
    const mesh = new THREE.Mesh(geo, this.surf.material('snow'));
    mesh.receiveShadow = true;
    this.group.add(mesh);

    // контейнер для мусора: зелёный, крышка под снегом
    const [cx, cz] = [-20.3, -3.7];
    const y = terrainHeight(cx, cz);
    this.box(cx, cz, 1.9, 1.15, 1.2, 0x2f5e3a, { yBase: y, rough: 0.6, metal: 0.3 });
    this.box(cx, cz, 1.95, 0.08, 1.26, 0x284f31, { yBase: y + 1.15, collide: false, rough: 0.6, metal: 0.3 });
    this.box(cx, cz, 1.9, 0.12, 1.2, 0, { yBase: y + 1.23, collide: false, shadow: false, surface: 'snow' });
  }

  /**
   * Уличные подвижные предметы (LooseProps.ts): дорожные конусы вдоль фургона со стороны
   * дороги и у въезда во двор, урны на террасе кафе и у газона с шезлонгами. Низ — по
   * рельефу; места — на ровном (на склоне пандуса квадратное основание конуса не ляжет).
   */
  private addStreetLoose(): void {
    // двор у фургона и въезд — на склонах (пандус, спуск за БК): основание — по нормали земли
    const e = 0.25;
    const put = (kind: LooseSpot['kind'], x: number, z: number, yaw: number) => {
      const gx = (terrainHeight(x + e, z) - terrainHeight(x - e, z)) / (2 * e);
      const gz = (terrainHeight(x, z + e) - terrainHeight(x, z - e)) / (2 * e);
      const l = Math.hypot(gx, 1, gz);
      this.looseSpots.push({ kind, x, y: terrainHeight(x, z), z, yaw, nx: -gx / l, nz: -gz / l });
    };
    put('cone', -17.78, 4.1, 1.1);
    put('cone', -18.19, 5.12, 0.3);
    put('cone', -18.86, 6.79, 0.7);
    put('cone', -24.8, 9.2, 0.5);
    put('cone', -24.9, 11.0, 0.2);
    put('urn', -11.6, -6.6, 0);
    put('urn', 24.6, -10.4, 0);
    for (const [x,z] of [[-5,-10.2],[-13.2,-11.7],[10,-15.9],[26,-10.6],[45,-23],[53,-21.5]]) {
      put('pail',x,z,x*.76);
      put('flask',x+.31,z+.19,.4);
    }
    for (const [x,z] of [[-7.5,-17.5],[7,-13.1],[12.9,-9.2],[32.6,-9],[29.5,-10.5],[59,-21.5]]) put('flask',x,z,0);
  }

  /** Уличные фонари вдоль дороги (фото: высокие опоры с LED-головами) — без точечного света. */
  private buildRoadLamps(): void {
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x8d949c, roughness: 0.45, metalness: 0.6 });
    const headMat = new THREE.MeshStandardMaterial({ color: 0xfff4e0, emissive: 0xfff0d8, emissiveIntensity: 2.4 });
    const poles: THREE.BufferGeometry[] = [];
    const heads: THREE.BufferGeometry[] = [];
    for (const [x, z, dir] of [[-31.2, -14, 1], [-31.2, 3, 1], [-31.0, 20, 1]] as Array<[number, number, number]>) {
      const y = terrainHeight(x, z);
      poles.push(new THREE.CylinderGeometry(0.07, 0.11, 7.5, 8).translate(x, y + 3.75, z));
      poles.push(new THREE.BoxGeometry(1.3, 0.07, 0.07).translate(x + dir * 0.6, y + 7.35, z));
      heads.push(new THREE.BoxGeometry(0.55, 0.08, 0.22).translate(x + dir * 1.15, y + 7.3, z));
      this.colliders.push({ minX: x - 0.15, maxX: x + 0.15, minY: y, maxY: y + 7.5, minZ: z - 0.15, maxZ: z + 0.15 });
      // свет — лампа в шейдере (с 07.12.2026; раньше — пятно-наклейка на снегу): светит и на
      // проходящих зомби, и на забор
      addLamp(new SceneLamp(0xfff0d8, 80, 12)).position.set(x + dir * 1.15, y + 7.15, z);
      this.halos.push({ x: x + dir * 1.15, y: y + 7.22, z, size: 1.9, color: 0xfff2dc, strength: 0.42 });
    }
    const poleMesh = new THREE.Mesh(mergeGeometries(poles)!, poleMat);
    poleMesh.castShadow = true;
    this.group.add(poleMesh, new THREE.Mesh(mergeGeometries(heads)!, headMat));
    this.raycastTargets.push(poleMesh);
  }

  // ---------- анимация ----------

  /** Каждый кадр: рябь, каустика и пар живут от общего времени; тени — вокруг игрока. */
  update(time: number, focus?: THREE.Vector3): void {
    if (focus) this.skyDome.position.copy(focus);
    this.resort.update(time);
    this.water?.update(time);
    this.steam?.update(time);
    this.jets?.update(time);
    if (focus) {
      this.followShadow(focus);
      this.updateRoomLight(time, focus);
    }
  }

  /**
   * Теневая камера солнца — над игроком, со сдвигом кратно текселю карты теней:
   * так тени не «дрожат», когда камера едет.
   */
  private followShadow(p: THREE.Vector3): void {
    if (this.shadowFocus.distanceToSquared(p) < 0.25) return;
    this.shadowFocus.copy(p);
    const texel = (2 * SHADOW_HALF) / this.sun.shadow.mapSize.x;
    const dir = _sunDir.copy(SUN_POS).normalize();
    const right = _right.crossVectors(_upY, dir).normalize();
    const up = _upCam.crossVectors(dir, right);
    const u = Math.round(p.dot(right) / texel) * texel;
    const v = Math.round(p.dot(up) / texel) * texel;
    const c = _focus.copy(right).multiplyScalar(u).addScaledVector(up, v).addScaledVector(dir, p.dot(dir));
    this.sun.target.position.copy(c);
    this.sun.position.copy(c).add(SUN_POS);
  }

  /** Отражения неба для стали и стекла — нужен рендерер, поэтому после создания уровня. */
  applyEnvironment(renderer: THREE.WebGLRenderer): void {
    const A = ATMOSPHERE;
    this.surf.setEnvMap(makeEnvironmentMap(renderer, { top: A.skyTop, mid: A.skyMid, horizon: A.skyHorizon }));
  }

  /** Окно или разрешение изменились — отражение в воде пересчитать под новый размер. */
  onResize(pixelRatio: number): void {
    this.water?.setSize(pixelRatio);
  }

  // ---------- запросы от геймплея ----------

  /** Высота земли (рельеф) под точкой — без построек. */
  baseHeightAt(x: number, z: number): number {
    return terrainHeight(x, z);
  }

  /**
   * Высота опоры под точкой (пол, ступени, ящики). feetY — текущая высота ног. sink — на
   * сколько ноги уходят под зеркало в чаше: герой плывёт (SWIM_SINK), зомби бредут по пояс
   * (своя глубина, с 07.12.2026); в мелкой чаше и те и другие стоят на дне.
   */
  groundHeightAt(x: number, z: number, feetY: number, sink = SWIM_SINK, permanentOnly = false): number {
    // в чаше — «пол» под водой (плывём); у края в воде — выбираемся на бортик
    const sf = this.swimFloorAt(x, z, 0, sink);
    // На верхнем этаже пол под чашей не должен выталкивать пловца.
    if (sf !== null && sf > 0 && feetY < this.waterYAt(x, z) + 1.8) return sf;
    let h = sf ?? this.baseHeightAt(x, z);
    const step = this.climbStep(x, z, feetY);
    for (const c of this.colliders) {
      // Обломки должны приземлиться одинаково и после восстановления сетевого матча.
      if (c.off || (permanentOnly && (c.building !== undefined || c.movable || c.door))) continue;
      if (x >= c.minX - 0.05 && x <= c.maxX + 0.05 && z >= c.minZ - 0.05 && z <= c.maxZ + 0.05) {
        if (c.maxY <= feetY + step && c.maxY > h) h = c.maxY;
      }
    }
    return h;
  }

  /**
   * Пол под водой в точке (ноги плывущего) или null — точка не в чаше. margin расширяет
   * контур чаши (полоса у бортика, откуда выбираются из воды); sink — как глубоко уходят
   * ноги (см. groundHeightAt), но не ниже дна.
   */
  swimFloorAt(x: number, z: number, margin = 0, sink = SWIM_SINK): number | null {
    for (const r of this.swimZones) {
      const c = Math.cos(r.rot ?? 0);
      const s = Math.sin(r.rot ?? 0);
      const dx = x - r.x;
      const dz = z - r.z;
      const qx = Math.abs(dx * c + dz * s) - (r.w / 2 - r.r);
      const qz = Math.abs(-dx * s + dz * c) - (r.d / 2 - r.r);
      // скруглённый прямоугольник (как зеркало воды), расширенный на margin
      if (Math.hypot(Math.max(qx, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qz), 0) < r.r + margin) return WATER_Y + r.base - Math.min(r.depth, sink);
    }
    return null;
  }

  /** Плывёт ли персонаж (ноги под водой в чаше) — для брызг и звука. */
  isSwimming(pos: THREE.Vector3): boolean {
    return pos.y < this.waterYAt(pos.x, pos.z) - 0.25 && this.swimFloorAt(pos.x, pos.z) !== null;
  }

  waterYAt(x: number, z: number): number {
    for (const p of this.poolSpecs) {
      if (!p.base) continue;
      const a = p.rot ?? 0, c = Math.cos(a), s = Math.sin(a);
      const dx = x - p.x, dz = z - p.z;
      if (Math.abs(dx * c + dz * s) <= p.w / 2 + WET_MARGIN && Math.abs(dz * c - dx * s) <= p.d / 2 + WET_MARGIN) return WATER_Y + p.base;
    }
    return WATER_Y;
  }

  private climbStep(x: number, z: number, feetY: number) {
    return feetY < this.waterYAt(x, z) - 0.3 && this.swimFloorAt(x, z, WET_MARGIN) !== null ? CLIMB_OUT : STEP_UP;
  }

  /** Высота зеркала воды на первом этаже. */
  get waterY(): number {
    return WATER_Y;
  }

  /** Зеркала воды всех чаш (центр, размеры, скругление, поворот) — для кругов на воде. */
  get pools(): ReadonlyArray<PoolSpec> {
    return this.poolSpecs;
  }

  /** Створки всех дверей (петля, ширина, куда открываются) — слякоть у входов (SceneLight.ts). */
  get doorList(): ReadonlyArray<DoorSpec> {
    return this.doorSpecs;
  }

  /** Где падает вода «гусаков» и бурлят массажные струи (пена на воде) — звук фона (Ambience.ts). */
  get jetSpots(): ReadonlyArray<{ x: number; z: number; r: number }> {
    return [...(this.jets?.foam ?? []), ...this.bathFoam];
  }

  /** В какой сауне игрок (номер в roomSpots), −1 — не в сауне (туда переехал свет зала). */
  get roomIndex(): number {
    return this.roomAt;
  }

  /**
   * Разбитое стекло (Glass.ts) — проём в стене: коллайдер напротив стёклышка вырезан, ниже
   * остаётся подоконник, выше — перемычка, по бокам — стена. Подоконник в пределах шага —
   * проход для всех: поле путей прорезает проём, радиус в нём меньше (Passage), зомби
   * подруливают на ось; выше — только герою, прыжком. c — центр стёклышка, u — вдоль него по
   * горизонтали, n — нормаль, hu — полуширина, bottom / top — низ и верх стекла.
   * false — проёма нет: ниже роста героя, высоко, узко или за стеклом нет стены.
   */
  openPane(c: THREE.Vector3, u: THREE.Vector3, n: THREE.Vector3, hu: number, bottom: number, top: number): boolean {
    const ul = Math.hypot(u.x, u.z);
    const nl = Math.hypot(n.x, n.z);
    if (ul < 0.9 || nl < 0.9 || hu < 0.45) return false;
    const ux = u.x / ul;
    const uz = u.z / ul;
    const nx = n.x / nl;
    const nz = n.z / nl;
    const floor = Math.max(
      this.groundHeightAt(c.x + nx * 0.7, c.z + nz * 0.7, bottom + 0.05),
      this.groundHeightAt(c.x - nx * 0.7, c.z - nz * 0.7, bottom + 0.05),
    );
    const sill = Math.max(0, bottom - floor);
    if (sill > OPEN_MAX_SILL || top - (floor + sill) < CONFIG.player.height) return false;
    const half = hu - 0.05; // импосты по краям стёклышка
    const cut: AABB[] = [];
    const pieces: AABB[] = [];
    let building: number | undefined, fall: number | undefined;
    const piece = (minX: number, maxX: number, minY: number, maxY: number, minZ: number, maxZ: number): void => {
      if (maxX - minX > 0.01 && maxY - minY > 0.01 && maxZ - minZ > 0.01) pieces.push({ minX, maxX, minY, maxY, minZ, maxZ, piece: true, building, fall });
    };
    for (const col of this.colliders) {
      if (col.off || col.door || col.movable || col.noFloor) continue;
      building = col.building;
      fall = col.fall;
      // стена — на всю высоту проёма (мебель у стекла не режем)
      if (col.minY > floor + sill + 0.2 || col.maxY < top - 0.2) continue;
      const ex = (col.maxX - col.minX) / 2;
      const ez = (col.maxZ - col.minZ) / 2;
      const dx = (col.minX + col.maxX) / 2 - c.x;
      const dz = (col.minZ + col.maxZ) / 2 - c.z;
      const a = dx * ux + dz * uz; // центр бокса вдоль стекла
      const ra = ex * Math.abs(ux) + ez * Math.abs(uz);
      const rd = ex * Math.abs(nx) + ez * Math.abs(nz);
      if (rd > WALL_T) continue; // поперечная стена, стойка — не та стена
      if (Math.abs(a) > half + ra || Math.abs(dx * nx + dz * nz) > WALL_T + rd) continue;
      if (Math.abs(ux) > 0.97 && ex > half) {
        // длинный брус вдоль x: по бокам — стена, в проёме — подоконник и перемычка
        const o0 = Math.max(col.minX, c.x - half);
        const o1 = Math.min(col.maxX, c.x + half);
        piece(col.minX, o0, col.minY, col.maxY, col.minZ, col.maxZ);
        piece(o1, col.maxX, col.minY, col.maxY, col.minZ, col.maxZ);
        piece(o0, o1, col.minY, bottom, col.minZ, col.maxZ);
        piece(o0, o1, top, col.maxY, col.minZ, col.maxZ);
      } else if (Math.abs(uz) > 0.97 && ez > half) {
        const o0 = Math.max(col.minZ, c.z - half);
        const o1 = Math.min(col.maxZ, c.z + half);
        piece(col.minX, col.maxX, col.minY, col.maxY, col.minZ, o0);
        piece(col.minX, col.maxX, col.minY, col.maxY, o1, col.maxZ);
        piece(col.minX, col.maxX, col.minY, bottom, o0, o1);
        piece(col.minX, col.maxX, top, col.maxY, o0, o1);
      } else if (ra < 0.6 && Math.abs(a) <= half - 0.12) {
        // «ступенька» лесенки косой стены внутри проёма: остаются подоконник и перемычка
        piece(col.minX, col.maxX, col.minY, bottom, col.minZ, col.maxZ);
        piece(col.minX, col.maxX, top, col.maxY, col.minZ, col.maxZ);
      } else {
        continue; // косяк — стена у края стёклышка
      }
      col.off = true;
      cut.push(col);
    }
    if (!cut.length) return false;
    const passage: Passage | null = sill <= STEP_UP
      ? { x: c.x, z: c.z, ux, uz, half: Math.max(0.3, half - 0.3), depth: WALL_T + 0.6, y: floor }
      : null;
    const rx = Math.abs(ux) * (hu + 1.5) + Math.abs(nx) * (WALL_T + 1.5);
    const rz = Math.abs(uz) * (hu + 1.5) + Math.abs(nz) * (WALL_T + 1.5);
    const rect = { minX: c.x - rx, maxX: c.x + rx, minZ: c.z - rz, maxZ: c.z + rz };
    this.colliders.push(...pieces);
    if (passage) this.passages.push(passage);
    this.openings.push({ cut, pieces, passage, rect });
    this.pathDirty.push(rect);
    this.wallsVersion++;
    return true;
  }

  /** Новая игра: стены снова целые (Glass.reset), поле путей пересчитает их клетки. */
  closeOpenings(): void {
    if (!this.openings.length) return;
    for (const o of this.openings) {
      for (const col of o.cut) col.off = false;
      if (o.passage) {
        const i = this.passages.indexOf(o.passage);
        if (i >= 0) this.passages.splice(i, 1);
      }
      this.pathDirty.push(o.rect);
    }
    // куски — вон; массив общий с дверями (Doors.ts держит ссылку) — правим на месте
    let w = 0;
    for (const col of this.colliders) if (!col.piece) this.colliders[w++] = col;
    this.colliders.length = w;
    this.openings.length = 0;
    this.wallsVersion++;
  }

  /** Горизонтальное выталкивание капсулы из препятствий + границы арены. */
  resolveCapsule(pos: THREE.Vector3, radius: number, height: number): void {
    // в воде у края чаши бортик не держит — на него выбираются (см. groundHeightAt)
    const step = this.climbStep(pos.x, pos.z, pos.y);
    // в узкой двери (сауна) — протиснуться: косяки не ловят ни игрока, ни толпу
    for (const p of this.passages) {
      if (Math.abs(pos.y - p.y) > 0.5) continue;
      const dx = pos.x - p.x;
      const dz = pos.z - p.z;
      if (Math.abs(dx * p.ux + dz * p.uz) < p.half + 0.5 && Math.abs(dz * p.ux - dx * p.uz) < p.depth + 0.2) {
        radius = Math.min(radius, PASS_R);
        break;
      }
    }
    for (const c of this.colliders) {
      if (c.off) continue;
      if (pos.y + step >= c.maxY) continue; // стоим сверху или можем заступить
      if (pos.y + height <= c.minY) continue;  // препятствие целиком выше
      const cx = Math.min(Math.max(pos.x, c.minX), c.maxX);
      const cz = Math.min(Math.max(pos.z, c.minZ), c.maxZ);
      const dx = pos.x - cx;
      const dz = pos.z - cz;
      const d2 = dx * dx + dz * dz;
      if (d2 >= radius * radius) continue;
      if (d2 > 1e-8) {
        const d = Math.sqrt(d2);
        pos.x = cx + (dx / d) * radius;
        pos.z = cz + (dz / d) * radius;
      } else {
        // центр внутри бокса — выталкиваем по минимальному проникновению
        const pl = pos.x - (c.minX - radius);
        const pr = (c.maxX + radius) - pos.x;
        const pb = pos.z - (c.minZ - radius);
        const pf = (c.maxZ + radius) - pos.z;
        const m = Math.min(pl, pr, pb, pf);
        if (m === pl) pos.x = c.minX - radius;
        else if (m === pr) pos.x = c.maxX + radius;
        else if (m === pb) pos.z = c.minZ - radius;
        else pos.z = c.maxZ + radius;
      }
    }
    const b = this.bounds;
    pos.x = Math.min(Math.max(pos.x, b.minX + 1), b.maxX - 1);
    pos.z = Math.min(Math.max(pos.z, b.minZ + 1), b.maxZ - 1);
  }

  /**
   * Коллайдеры для поиска пути (он сам решает, где пол, а где препятствие, по высотам).
   * Без створок дверей: путь идёт через дверь, закрытую зомби выбивают. Без шезлонгов:
   * они подвижные — зомби идут напрямик и отпихивают их (раньше путь обходил места, где
   * шезлонги стояли в начале игры, даже когда их уже растолкали).
   */
  allColliders(): ReadonlyArray<AABB> {
    return this.colliders.filter((c) => !c.door && !c.movable);
  }

  /** Между точками закрытая дверь? (зомби не достаёт игрока сквозь створку) */
  doorBetween(a: THREE.Vector3, b: THREE.Vector3): boolean {
    return this.doors.blocks(a.x, a.z, b.x, b.z, Math.max(a.y, b.y) + 1);
  }

  /** Точка в воде бассейна? (для замедления) */
  isInWater(x: number, z: number): boolean {
    for (const r of this.waterZones) {
      const c = Math.cos(r.rot ?? 0);
      const s = Math.sin(r.rot ?? 0);
      const dx = x - r.x;
      const dz = z - r.z;
      if (Math.abs(dx * c + dz * s) < r.w / 2 && Math.abs(-dx * s + dz * c) < r.d / 2) return true;
    }
    return false;
  }

  /**
   * Точка появления зомби — на отрезке у забора или на задворках. Если известен игрок,
   * из нескольких случайных берём ту, что ближе к ~spawnRadius от него: арена большая,
   * зомби не должны появляться ни вплотную, ни на другом её конце.
   * С 07.12.2026 «расстояние» — длина пути (pathLen, м; −1 — пути нет, 0 — неизвестна):
   * по прямой 28 м сквозь корпус оборачивались обходом в 80–90 м, и зомби шёл минуту-две.
   * Ближе 14 м по прямой по-прежнему не появляются (за тонкой стеной их было бы видно).
   */
  randomSpawnPoint(near?: THREE.Vector3, pathLen?: (p: THREE.Vector3) => number): THREE.Vector3 {
    const total = SPAWN_LINES.reduce((acc, [x0, z0, x1, z1]) => acc + Math.hypot(x1 - x0, z1 - z0), 0);
    const pick = (): THREE.Vector3 => {
      let k = Math.random() * total;
      for (const [x0, z0, x1, z1] of SPAWN_LINES) {
        const len = Math.hypot(x1 - x0, z1 - z0);
        if ((k -= len) <= 0 || len === 0) {
          const t = Math.random();
          const x = x0 + (x1 - x0) * t;
          const z = z0 + (z1 - z0) * t;
          return new THREE.Vector3(x, terrainHeight(x, z), z);
        }
      }
      return new THREE.Vector3(0, 0, 29);
    };
    if (!near) return pick();
    const want = CONFIG.waves.spawnRadius;
    let best = pick();
    let bestScore = Infinity;
    for (let i = 0, tries = pathLen ? 10 : 4; i < tries; i++) {
      const p = i === 0 ? best : pick();
      const d = Math.hypot(p.x - near.x, p.z - near.z);
      let score: number;
      if (d < 14) score = 1000 - d;
      else {
        const len = pathLen ? pathLen(p) : 0;
        // путь не короче прямой; оттуда пути нет — только если иначе никак (зомби не дойдёт)
        score = len < 0 ? 500 + d : Math.abs(Math.max(len, d) - want);
      }
      if (score < bestScore) {
        bestScore = score;
        best = p;
      }
    }
    return best;
  }
}

const _sunDir = new THREE.Vector3();
const _right = new THREE.Vector3();
const _upCam = new THREE.Vector3();
const _upY = new THREE.Vector3(0, 1, 0);
const _focus = new THREE.Vector3();

function insidePoly(x: number, z: number, poly: Array<[number, number]>): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i];
    const [xj, zj] = poly[j];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}

function distToSeg(x: number, z: number, a: [number, number], b: [number, number]): number {
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz)));
  return Math.hypot(x - (a[0] + dx * t), z - (a[1] + dz * t));
}
