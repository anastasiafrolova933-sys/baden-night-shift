import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { CONFIG } from '../core/config';
import { PoolWater, rimWithGaps, roundedRimGeometry, type PoolSpec, type RimGap, type RimSide } from './Water';
import { Steam } from './Steam';
import { Surfaces, applyWorldUV, type GlassKind, type SurfaceKind } from './Surfaces';
import {
  buildJets, buildLoungers, gazebo, geodesicDome, handrail,
  type JetStationSpec, type JetsResult, type LoungerSpot,
} from './Props';
import { Forest, type TreeSpot } from './Trees';
import { createSkyMaterial, makeEnvironmentMap } from './Environment';
import { FLOOR_Y, buildInterior } from './Interior';
import { SWIM, buildWing } from './Wing';
import { buildBath, type BathResult } from './Bath';
import { rectPoly, scanStrips } from './Kit';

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
  fogNear: 30,
  fogFar: 150,
  hemiSky: 0xc4d4ff,
  hemiGround: 0x6a5a48,
  hemiIntensity: 2.0,
  sun: 0xffe2bd,         // низкое вечернее солнце
  sunIntensity: 3.0,
  exposure: 1.4,
};

export interface AABB {
  minX: number; maxX: number;
  minY: number; maxY: number;
  minZ: number; maxZ: number;
}

/** Зона воды для замедления: прямоугольник (центр, размеры) с поворотом rot, как у PoolSpec. */
interface Rect { x: number; z: number; w: number; d: number; rot?: number; }

const STEP_UP = 0.3; // на такую высоту персонажи «заступают» без прыжка
const WATER_Y = 0.14; // зеркало воды (бортики 0.26 — перешагиваются)
/** Низкое вечернее солнце: и тени, и блики на воде считаются от него (смещение от цели). */
const SUN_POS = new THREE.Vector3(30, 38, 18);
/** Полуширина теневой камеры: она ездит за игроком, тени чёткие на всей большой арене. */
const SHADOW_HALF = 48;

/** Забор арены (обход по контуру): вся площадка с БК, северо-восток с крылом и бассейном выплыва. */
const FENCE: Array<[number, number]> = [[-32, 32], [68, 32], [68, -58], [24, -58], [24, -44], [-32, -44]];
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
  [65.5, -55, 65.5, -46],   // восток, севернее шезлонгов
  [65.5, -21, 65.5, -11],   // восток, у зала аэро-гидро
  [65.5, 0, 65.5, 27],      // восток, за банным комплексом
  [27, -55.5, 65, -55.5],   // север за детской и бассейном
  [-29, -42.9, -23, -42.9], // задворки за западным блоком
  [6, -42.9, 23, -42.9],    // задворки за мужской раздевалкой
];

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
  readonly group = new THREE.Group();
  readonly raycastTargets: THREE.Object3D[] = [];
  /** Прямоугольник, в который вписан забор-«Г» (сетка поиска пути, ограничение движения). */
  readonly bounds = {
    minX: -CONFIG.arena.west, maxX: CONFIG.arena.east,
    minZ: -CONFIG.arena.north, maxZ: CONFIG.arena.south,
  };
  private colliders: AABB[] = [];
  private waterZones: Rect[] = [];
  private poolSpecs: PoolSpec[] = [];
  private water: PoolWater | null = null;
  private steam: Steam | null = null;
  private jets: JetsResult | null = null;
  private bulbPositions: THREE.Vector3[] = [];
  private readonly surf = new Surfaces();
  private sun!: THREE.DirectionalLight;
  private bathPools: BathResult['pools'] = [];
  private bathFoam: BathResult['foam'] = [];
  private readonly shadowFocus = new THREE.Vector3(1e9, 0, 1e9);

  constructor(private lowSpec = false) {
    this.buildGround();
    this.buildPerimeter();
    this.buildBuilding();
    this.buildPools();
    this.buildFurniture();
    this.buildTrees();
    this.buildSky();
    this.buildLights();
    this.buildGarlands();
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
    // декабрь: снег по территории и в лесу за забором (край тонет в дымке), поверх — мощение и настилы
    const groundGeo = new THREE.PlaneGeometry(320, 320).rotateX(-Math.PI / 2);
    applyWorldUV(groundGeo, new THREE.Vector3(), this.surf.scale('snow'));
    const ground = new THREE.Mesh(groundGeo, this.surf.material('snow'));
    ground.receiveShadow = true;
    this.group.add(ground);
    this.raycastTargets.push(ground);

    // площадь перед корпусом — серые плиты (как вокруг бассейна на фото); южнее — снежный газон
    this.box(0, -14.5, 42, 0.04, 18, 0, { yBase: -0.02, collide: false, shadow: false, surface: 'tiles' });
  }

  private buildPerimeter(): void {
    // деревянный забор: доски вертикально; контур «Г» — старая площадь и северо-восток
    const fence: BoxOpts = { surface: 'planks' };
    for (let i = 0; i < FENCE.length; i++) {
      const [ax, az] = FENCE[i];
      const [bx, bz] = FENCE[(i + 1) % FENCE.length];
      const w = Math.abs(bx - ax) + 1;
      const d = Math.abs(bz - az) + 1;
      this.box((ax + bx) / 2, (az + bz) / 2, w, 2.6, d, 0, fence);
    }
  }

  private buildBuilding(): void {
    // Корпус: сплошные блоки по краям (обшивка тёплой доской горизонтально) и входная
    // группа внутри (Interior.ts) — тамбур за башней, холл, зал, коридор, гардероб.
    // Корпус удлинён на север до z −41,8: интерьер по плану глубже прежних 8 м.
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

    // терраса перед входом (уровень пола здания) и плитка в нише перед стеклянной стеной зала
    // и окнами женской раздевалки
    this.box(-10, -21.5, 10, FLOOR_Y, 2.6, 0, { surface: 'tiles', tint: 0xa9adb2 });
    this.box(6.835, -25.225, 19.57, 0.04, 3.45, 0, { yBase: -0.02, collide: false, shadow: false, surface: 'tiles' });

    // входная группа по плану и фото: оболочка, полы, стены, мебель
    const interior = buildInterior(this.surf);
    this.group.add(interior.shell, interior.inside);
    this.colliders.push(...interior.colliders);
    this.raycastTargets.push(...interior.raycastTargets);

    // крыло зон 5–10: раздевалки, душевые, выплыв, кафе, детская
    const wing = buildWing(this.surf);
    this.group.add(wing.shell, wing.inside);
    this.colliders.push(...wing.colliders);
    this.raycastTargets.push(...wing.raycastTargets);

    // банный комплекс к югу: сауны, пулбар, немецкий бар, морской и аэро-гидро бассейны
    const bath = buildBath(this.surf);
    this.group.add(bath.shell, bath.inside);
    this.colliders.push(...bath.colliders);
    this.raycastTargets.push(...bath.raycastTargets);
    this.bathPools = bath.pools;
    this.bathFoam = bath.foam;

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
    rim.geometry.translate(spec.x, 0, spec.z);
    applyWorldUV(rim.geometry, new THREE.Vector3(), this.surf.scale('stone'));
    const mesh = new THREE.Mesh(rim.geometry, this.surf.material('stone'));
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.group.add(mesh);
    this.raycastTargets.push(mesh);
    if (rimH > STEP_UP) {
      for (const c of scanStrips(rectPoly(spec.x, spec.z, spec.w + 2 * rimW, spec.d + 2 * rimW, rot), 0, rimH, 0.25)) this.colliders.push(c);
    }
    this.waterZones.push({ x: spec.x, z: spec.z, w: spec.w - 0.4, d: spec.d - 0.4, rot });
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
  }

  private buildFurniture(): void {
    // белые шезлонги группами по три вдоль краёв настила, ногами к воде (как на аэрофото);
    // между группами проходы — зомби и игрок не упираются в сплошную стену
    const loungers: LoungerSpot[] = [];
    // газон между кафе и банным комплексом (как на схеме): две группы по три
    for (const x0 of [26, 30]) for (let k = 0; k < 3; k++) loungers.push({ x: x0 + k, z: -9, head: 'n' });
    // бассейн у выплыва: ряды по трём сторонам (как на фото — вдоль дальнего края)
    for (const z0 of [-42, -37, -32]) for (let k = 0; k < 3; k++) loungers.push({ x: 65.0, z: z0 + k, head: 'e' });
    for (const x0 of [46, 51, 56]) for (let k = 0; k < 3; k++) loungers.push({ x: x0 + k, z: -47.0, head: 'n' });
    for (const x0 of [47, 53, 59]) for (let k = 0; k < 3; k++) loungers.push({ x: x0 + k, z: -23.0, head: 's' });
    const lo = buildLoungers(loungers);
    this.group.add(lo.mesh);
    this.raycastTargets.push(lo.mesh);
    this.colliders.push(...lo.colliders);

    // геодезический купол-глэмпинг (треугольные панели, снег на пологих)
    const dome = geodesicDome(3);
    dome.position.set(-23, 0, -14);
    this.group.add(dome);
    this.raycastTargets.push(dome);
    this.colliders.push({ minX: -25.6, maxX: -20.4, minY: 0, maxY: 3, minZ: -16.6, maxZ: -11.4 });

    // синий шатёр на газоне: стойки, подзор, пирамидальная крыша
    const tent = gazebo(3.2, 2.3, this.surf.steel());
    const [tx, tz] = [40, 24];
    tent.position.set(tx, 0, tz);
    this.group.add(tent);
    for (const [dx, dz] of [[-1.6, -1.6], [1.6, -1.6], [-1.6, 1.6], [1.6, 1.6]]) {
      this.colliders.push({ minX: tx + dx - 0.06, maxX: tx + dx + 0.06, minY: 0, maxY: 2.3, minZ: tz + dz - 0.06, maxZ: tz + dz + 0.06 });
    }

    // оранжевый зонт на южном настиле
    const umbrella = new THREE.Mesh(
      new THREE.ConeGeometry(1.8, 0.9, 10),
      new THREE.MeshStandardMaterial({ color: 0xd86a2a, roughness: 0.8 })
    );
    umbrella.position.set(6, 2.6, 19);
    umbrella.castShadow = true;
    this.group.add(umbrella);
    this.box(6, 19, 0.12, 2.4, 0.12, 0x44484e);

    // бревенчатая сауна на юго-западе: брёвна горизонтально, на крыше снег
    this.box(-23, 17, 7, 3.4, 5.5, 0, { surface: 'planks', rotateTex: true, tint: 0xc9a882 });
    this.box(-23, 17, 8, 0.4, 6.5, 0x241a10, { yBase: 3.4, collide: false });
    this.box(-23, 17, 7.6, 0.12, 6.1, 0, { yBase: 3.8, collide: false, shadow: false, surface: 'snow' });
    this.box(-23, 19.85, 1.2, 2, 0.14, 0, { collide: false, glass: 'door' });

    // бар-киоск на площади: обшивка как у корпуса, снег на крыше (место у кухни занял её блок)
    this.box(10, -18, 4, 2.6, 3, 0, { surface: 'cladding', rotateTex: true });
    this.box(10, -18, 3.9, 0.1, 2.9, 0, { yBase: 2.6, collide: false, shadow: false, surface: 'snow' });
    this.box(10, -16.4, 3.2, 1, 0.15, 0, { yBase: 0.9, collide: false, glass: 'facade' });

    // деревянные ящики — укрытия на площади между корпусом и бассейном
    const crate: BoxOpts = { surface: 'planks', tint: 0xd6c2a4 };
    this.box(-4, -10, 1.25, 1.25, 1.25, 0, crate);
    this.box(-2.6, -10.3, 1.25, 1.25, 1.25, 0, crate);
    this.box(7, -12, 1.25, 1.25, 1.25, 0, crate);
    this.box(-14, -6, 1.25, 1.25, 1.25, 0, crate);
    this.box(13, -8, 1.25, 1.25, 1.25, 0, crate);
  }

  private buildTrees(): void {
    // ели по периметру внутри забора (как раньше — с коллизией ствола)
    const inside: Array<[number, number]> = [
      [-29, 5], [-29, -8], [-28.5, 28], [-18, 29], [-5, 29.5], [8, 29],
      [20, 29.5], [29, 24], [29, -6], [-27, -25],
      [-29, 18], [16, 28.5],
      // у банного комплекса и во дворе за ним
      [-19.5, 3.5], [-1, 19.5], [14, 16.2], [34, 24], [44, 20.5], [52, 27], [60, 20], [64.5, 12], [30, 28.5],
      // задворки за корпусом
      [-28.5, -37], [-17, -36.5],
      // северо-восток: у забора вокруг бассейна выплыва и перед кафе
      [66, -13], [66, -52], [45, -55.5], [58, -55.8], [36, -10.8], [49.5, -13.5], [41.5, -54],
    ];
    const spots: TreeSpot[] = inside.map(([x, z], i) => ({ x, z, kind: 'spruce', scale: 0.62 + ((i * 37) % 10) / 36 }));
    for (const [x, z] of inside) {
      this.colliders.push({ minX: x - 0.35, maxX: x + 0.35, minY: 0, maxY: 2.4, minZ: z - 0.35, maxZ: z + 0.35 });
    }

    // лес за забором «Г»: гуще у забора, реже вдали; сосны выше елей. Дальние тонут в дымке
    let s = 0x5eed1234;
    const rnd = () => {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    };
    const want = this.lowSpec ? 65 : 175;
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
      spots.push({ x, z, kind: pine ? 'pine' : 'spruce', scale: pine ? 0.8 + rnd() * 0.4 : 0.85 + rnd() * 0.55, far });
    }
    this.group.add(new Forest(spots, this.lowSpec).group);
  }

  /**
   * Купол неба с вертикальным градиентом (горизонт → зенит). Градиент считается
   * по направлению взгляда из камеры, поэтому горизонт не «ездит» при наклоне камеры.
   * Радиус 120 < дальней плоскости камеры (200) с запасом на размер уровня.
   */
  private buildSky(): void {
    const sky = new THREE.Mesh(
      new THREE.SphereGeometry(120, 32, 16),
      createSkyMaterial({ top: ATMOSPHERE.skyTop, mid: ATMOSPHERE.skyMid, horizon: ATMOSPHERE.skyHorizon })
    );
    // центр купола — в центре арены: с любого угла дальний край неба ближе плоскости отсечения
    sky.position.set((this.bounds.minX + this.bounds.maxX) / 2, 0, (this.bounds.minZ + this.bounds.maxZ) / 2);
    sky.renderOrder = -1;
    sky.frustumCulled = false;
    this.group.add(sky);
  }

  private buildLights(): void {
    const A = ATMOSPHERE;
    this.group.add(new THREE.HemisphereLight(A.hemiSky, A.hemiGround, A.hemiIntensity));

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
      const light = new THREE.PointLight(0xffa04d, 34, 22, 2);
      light.position.set(x, 4.4, z);
      this.group.add(light);
    }

    // свечение воды теперь рисует сам шейдер воды (подводные фонари) — отдельные
    // точечные источники над бассейнами убраны: каждый стоил ~4 % кадра на всех поверхностях

    // тёплый свет в зале входной группы — один источник (каждый стоит ~4 % кадра),
    // остальное освещение интерьера — светящиеся светильники и полки
    const hall = new THREE.PointLight(0xffd9b0, 30, 16, 2);
    hall.position.set(-4.5, FLOOR_Y + 3.0, -31.0); // между залом и гардеробной стойкой
    this.group.add(hall);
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
      if (idx < coldCount) coldInst.setMatrixAt(coldI++, m);
      else inst.setMatrixAt(warmI++, m);
    });
    inst.count = warmI;
    this.group.add(inst, coldInst);
  }

  // ---------- анимация ----------

  /** Каждый кадр: рябь, каустика и пар живут от общего времени; тени — вокруг игрока. */
  update(time: number, focus?: THREE.Vector3): void {
    this.water?.update(time);
    this.steam?.update(time);
    this.jets?.update(time);
    if (focus) this.followShadow(focus);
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

  /** Высота опоры под точкой (пол, ступени, ящики). feetY — текущая высота ног. */
  groundHeightAt(x: number, z: number, feetY: number): number {
    let h = 0;
    for (const c of this.colliders) {
      if (x >= c.minX - 0.05 && x <= c.maxX + 0.05 && z >= c.minZ - 0.05 && z <= c.maxZ + 0.05) {
        if (c.maxY <= feetY + STEP_UP && c.maxY > h) h = c.maxY;
      }
    }
    return h;
  }

  /** Горизонтальное выталкивание капсулы из препятствий + границы арены. */
  resolveCapsule(pos: THREE.Vector3, radius: number, height: number): void {
    for (const c of this.colliders) {
      if (pos.y + STEP_UP >= c.maxY) continue; // стоим сверху или можем заступить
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

  /** Все коллайдеры (поиск пути сам решает, где пол, а где препятствие, по высотам). */
  allColliders(): ReadonlyArray<AABB> {
    return this.colliders;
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
   */
  randomSpawnPoint(near?: THREE.Vector3): THREE.Vector3 {
    const total = SPAWN_LINES.reduce((acc, [x0, z0, x1, z1]) => acc + Math.hypot(x1 - x0, z1 - z0), 0);
    const pick = (): THREE.Vector3 => {
      let k = Math.random() * total;
      for (const [x0, z0, x1, z1] of SPAWN_LINES) {
        const len = Math.hypot(x1 - x0, z1 - z0);
        if ((k -= len) <= 0 || len === 0) {
          const t = Math.random();
          return new THREE.Vector3(x0 + (x1 - x0) * t, 0, z0 + (z1 - z0) * t);
        }
      }
      return new THREE.Vector3(0, 0, 29);
    };
    if (!near) return pick();
    const want = CONFIG.waves.spawnRadius;
    let best = pick();
    let bestScore = Infinity;
    for (let i = 0; i < 4; i++) {
      const p = i === 0 ? best : pick();
      const d = Math.hypot(p.x - near.x, p.z - near.z);
      const score = d < 14 ? 1000 - d : Math.abs(d - want);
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
