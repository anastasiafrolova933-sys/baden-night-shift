import * as THREE from 'three';
import { CONFIG } from '../core/config';
import { PoolWater, type PoolSpec } from './Water';
import { Steam } from './Steam';
import { Surfaces, applyWorldUV, type GlassKind, type SurfaceKind } from './Surfaces';

// Уровень «Термы Баден-Баден, Уктус» — светлый декабрьский вечер (до 03.12.2026 была тёмная ночь).
// Геометрия по референсам: главный корпус с вывеской на севере, лестница на террасу,
// большой бассейн + детский, деревянные настилы, шезлонги, купол-глэмпинг, сосны по периметру.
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

interface Rect { x: number; z: number; w: number; d: number; }

const STEP_UP = 0.3; // на такую высоту персонажи «заступают» без прыжка
const WATER_Y = 0.14; // зеркало воды (бортики 0.26 — перешагиваются)
/** Низкое вечернее солнце: и тени, и блики на воде считаются от него. */
const SUN_POS = new THREE.Vector3(30, 38, 18);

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
  private colliders: AABB[] = [];
  private waterZones: Rect[] = [];
  private poolSpecs: PoolSpec[] = [];
  private water: PoolWater | null = null;
  private steam: Steam | null = null;
  private bulbPositions: THREE.Vector3[] = [];
  private readonly surf = new Surfaces();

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
    // декабрь: по всей территории снег, поверх — мощение и настилы
    const groundGeo = new THREE.PlaneGeometry(70, 70).rotateX(-Math.PI / 2);
    applyWorldUV(groundGeo, new THREE.Vector3(), this.surf.scale('snow'));
    const ground = new THREE.Mesh(groundGeo, this.surf.material('snow'));
    ground.receiveShadow = true;
    this.group.add(ground);
    this.raycastTargets.push(ground);

    // площадь перед корпусом — серые плиты (как вокруг бассейна на фото)
    this.box(0, -14.5, 42, 0.04, 18, 0, { yBase: -0.02, collide: false, shadow: false, surface: 'tiles' });
    // деревянный настил вокруг бассейнов (зона шезлонгов)
    this.box(2, 8, 36, 0.04, 27, 0, { yBase: -0.02, collide: false, shadow: false, surface: 'planks' });
  }

  private buildPerimeter(): void {
    const half = CONFIG.arena.half;
    // деревянный забор: доски вертикально
    const fence: BoxOpts = { surface: 'planks' };
    this.box(0, -half, half * 2 + 2, 2.6, 1, 0, fence);
    this.box(0, half, half * 2 + 2, 2.6, 1, 0, fence);
    this.box(-half, 0, 1, 2.6, half * 2 + 2, 0, fence);
    this.box(half, 0, 1, 2.6, half * 2 + 2, 0, fence);
  }

  private buildBuilding(): void {
    // главный корпус вдоль северной стороны: обшивка тёплой доской горизонтально
    this.box(0, -27.5, 42, 6, 8, 0, { surface: 'cladding', rotateTex: true });
    // тёмная кровля с выносом, на ней снег
    this.box(0, -27.5, 44, 0.5, 10, 0x1a1c1f, { yBase: 6, collide: false });
    this.box(0, -27.5, 43.6, 0.12, 9.6, 0, { yBase: 6.5, collide: false, shadow: false, surface: 'snow' });
    // тёплое остекление первого этажа
    this.box(6, -23.3, 26, 3.2, 0.25, 0, { yBase: 0.9, collide: false, glass: 'facade' });

    // башня входа с вывеской: светло-серые композитные панели
    this.box(-10, -23.6, 6.5, 9.5, 1.8, 0, { surface: 'panels' });
    this.box(-10, -23.6, 6.3, 0.12, 1.6, 0, { yBase: 9.5, collide: false, shadow: false, surface: 'snow' });
    this.buildSign();

    // терраса перед входом + светящиеся двери
    this.box(-10, -21.5, 10, 1.05, 2.6, 0, { surface: 'tiles', tint: 0xa9adb2 });
    this.box(-10, -22.6, 2.6, 2.2, 0.15, 0, { yBase: 1.05, collide: false, glass: 'door' });

    // лестница на террасу (ступени по 0.21 — берутся шагом, без прыжка)
    const stepTops = [0.84, 0.63, 0.42, 0.21];
    for (let i = 0; i < stepTops.length; i++) {
      this.box(-10, -19.9 + i * 0.55, 7, stepTops[i], 0.55, 0, { surface: 'tiles', tint: 0x8c9096 });
    }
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
    sign.position.set(-10, 5.6, -22.68);
    this.group.add(sign);
  }

  private buildPools(): void {
    this.pool(-2, 6, 19, 13, 1.4);      // большой бассейн
    this.pool(11.5, 14.5, 7, 5, 0.6);   // детский
    // «массажные пушки» из нержавейки в большом бассейне
    this.box(1.5, 6, 2.6, 0.9, 0.7, 0x9aa2a8, { metal: 0.8, rough: 0.35 });
    this.box(-6, 3, 0.7, 0.9, 2.6, 0x9aa2a8, { metal: 0.8, rough: 0.35 });

    // вода — один меш на оба бассейна (отражение считается одним проходом)
    const A = ATMOSPHERE;
    this.water = new PoolWater({
      pools: this.poolSpecs,
      waterY: WATER_Y,
      lowSpec: this.lowSpec,
      sunDir: SUN_POS,
      sunColor: A.sun,
      sky: { top: A.skyTop, mid: A.skyMid, horizon: A.skyHorizon },
      jets: [{ x: 1.5, z: 6, r: 2 }, { x: -6, z: 3, r: 2 }],
    });
    this.group.add(this.water.mesh);
    this.raycastTargets.push(this.water.mesh);

    // пар над тёплой водой
    this.steam = new Steam(this.poolSpecs, WATER_Y, this.lowSpec);
    this.group.add(this.steam.mesh);
  }

  private pool(x: number, z: number, w: number, d: number, depth: number): void {
    // зеркало воды — по внутренний край бортиков
    this.poolSpecs.push({ x, z, w: w - 0.5, d: d - 0.5, depth });

    // бортики из светлого камня (0.26 — перешагиваются)
    const t = 0.5;
    const rim: BoxOpts = { surface: 'stone' };
    this.box(x, z - d / 2, w + t, 0.26, t, 0, rim);
    this.box(x, z + d / 2, w + t, 0.26, t, 0, rim);
    this.box(x - w / 2, z, t, 0.26, d + t, 0, rim);
    this.box(x + w / 2, z, t, 0.26, d + t, 0, rim);
    // обход вокруг чаши — серые плиты по 2 м (на фото — камень у воды, дальше настил)
    this.box(x, z, w + 4, 0.03, d + 4, 0, { collide: false, shadow: false, surface: 'tiles' });

    this.waterZones.push({ x, z, w: w - 1, d: d - 1 });
  }

  private buildFurniture(): void {
    // ряды белых шезлонгов вдоль восточного края (как на аэрофото)
    for (let i = 0; i < 7; i++) {
      this.box(19.5 + (i % 2) * 2.2, -3 + i * 2.3, 1.7, 0.45, 0.62, 0xe8e6e0, { rough: 0.7 });
    }
    for (let i = 0; i < 3; i++) {
      this.box(-16.5, 2 + i * 2.4, 1.7, 0.45, 0.62, 0xe8e6e0, { rough: 0.7 });
    }

    // белый купол-глэмпинг
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(3, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: 0xd8d5cf, roughness: 0.9 })
    );
    dome.position.set(-23, 0, -14);
    dome.castShadow = true;
    dome.receiveShadow = true;
    this.group.add(dome);
    this.raycastTargets.push(dome);
    this.colliders.push({ minX: -25.6, maxX: -20.4, minY: 0, maxY: 3, minZ: -16.6, maxZ: -11.4 });

    // синий шатёр у детского бассейна
    this.box(24, 14, 3.2, 0.18, 3.2, 0x2456a8, { yBase: 2.2, collide: false });
    this.box(24, 14, 0.16, 2.2, 0.16, 0x3a3f45);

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

    // бар-киоск на юго-востоке: обшивка как у корпуса, снег на крыше
    this.box(16, -17, 4, 2.6, 3, 0, { surface: 'cladding', rotateTex: true });
    this.box(16, -17, 3.9, 0.1, 2.9, 0, { yBase: 2.6, collide: false, shadow: false, surface: 'snow' });
    this.box(16, -15.4, 3.2, 1, 0.15, 0, { yBase: 0.9, collide: false, glass: 'facade' });

    // деревянные ящики — укрытия на площади между корпусом и бассейном
    const crate: BoxOpts = { surface: 'planks', tint: 0xd6c2a4 };
    this.box(-4, -10, 1.25, 1.25, 1.25, 0, crate);
    this.box(-2.6, -10.3, 1.25, 1.25, 1.25, 0, crate);
    this.box(7, -12, 1.25, 1.25, 1.25, 0, crate);
    this.box(-14, -6, 1.25, 1.25, 1.25, 0, crate);
    this.box(13, -8, 1.25, 1.25, 1.25, 0, crate);
  }

  private buildTrees(): void {
    // уральские сосны по периметру
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x3a2d22, roughness: 0.95 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x14251c, roughness: 0.95 });
    const trunkGeo = new THREE.CylinderGeometry(0.22, 0.3, 2.4, 7);
    const leafGeos = [
      new THREE.ConeGeometry(1.9, 2.6, 8),
      new THREE.ConeGeometry(1.5, 2.4, 8),
      new THREE.ConeGeometry(1.0, 2.0, 8),
    ];
    const spots: Array<[number, number]> = [
      [-29, 5], [-29, -8], [-28.5, 28], [-18, 29], [-5, 29.5], [8, 29],
      [20, 29.5], [29, 24], [29.5, 8], [29, -6], [26, -25], [-27, -25],
      [-29, 18], [16, 28.5],
    ];
    for (const [x, z] of spots) {
      const tree = new THREE.Group();
      const trunk = new THREE.Mesh(trunkGeo, trunkMat);
      trunk.position.y = 1.2;
      trunk.castShadow = true;
      tree.add(trunk);
      let y = 2.6;
      for (const g of leafGeos) {
        const cone = new THREE.Mesh(g, leafMat);
        cone.position.y = y + (g.parameters as { height: number }).height / 2 - 0.5;
        cone.castShadow = true;
        tree.add(cone);
        y += (g.parameters as { height: number }).height * 0.55;
      }
      tree.position.set(x, 0, z);
      const s = 0.85 + Math.random() * 0.5;
      tree.scale.setScalar(s);
      this.group.add(tree);
      this.colliders.push({
        minX: x - 0.35, maxX: x + 0.35, minY: 0, maxY: 2.4,
        minZ: z - 0.35, maxZ: z + 0.35,
      });
    }
  }

  /**
   * Купол неба с вертикальным градиентом (горизонт → зенит). Градиент считается
   * по направлению взгляда из камеры, поэтому горизонт не «ездит» при наклоне камеры.
   * Радиус 120 < дальней плоскости камеры (200) с запасом на размер уровня.
   */
  private buildSky(): void {
    const sky = new THREE.Mesh(
      new THREE.SphereGeometry(120, 32, 16),
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        uniforms: {
          top: { value: new THREE.Color(ATMOSPHERE.skyTop) },
          mid: { value: new THREE.Color(ATMOSPHERE.skyMid) },
          horizon: { value: new THREE.Color(ATMOSPHERE.skyHorizon) },
        },
        vertexShader: /* glsl */ `
          varying vec3 vDir;
          void main() {
            vec4 wp = modelMatrix * vec4(position, 1.0);
            vDir = wp.xyz - cameraPosition;
            gl_Position = projectionMatrix * viewMatrix * wp;
          }`,
        fragmentShader: /* glsl */ `
          uniform vec3 top;
          uniform vec3 mid;
          uniform vec3 horizon;
          varying vec3 vDir;
          void main() {
            float h = normalize(vDir).y;
            vec3 c = mix(horizon, mid, smoothstep(-0.02, 0.25, h));
            c = mix(c, top, smoothstep(0.25, 0.8, h));
            gl_FragColor = vec4(c, 1.0);
            #include <colorspace_fragment>
          }`,
      })
    );
    sky.renderOrder = -1;
    sky.frustumCulled = false;
    this.group.add(sky);
  }

  private buildLights(): void {
    const A = ATMOSPHERE;
    this.group.add(new THREE.HemisphereLight(A.hemiSky, A.hemiGround, A.hemiIntensity));

    const sun = new THREE.DirectionalLight(A.sun, A.sunIntensity);
    sun.position.copy(SUN_POS);
    sun.castShadow = true;
    // на телефонах тени вдвое легче
    const shadowRes = this.lowSpec ? 1024 : 2048;
    sun.shadow.mapSize.set(shadowRes, shadowRes);
    sun.shadow.camera.left = -42;
    sun.shadow.camera.right = 42;
    sun.shadow.camera.top = 42;
    sun.shadow.camera.bottom = -42;
    sun.shadow.camera.near = 5;
    sun.shadow.camera.far = 110;
    this.group.add(sun);

    // тёплые фонари на площади и настиле
    const lampSpots: Array<[number, number]> = [[-16, -12], [16, -13], [-14, 16], [18, 4]];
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

    // холодное свечение воды
    const poolGlow1 = new THREE.PointLight(0x2fc4d6, 26, 18, 2);
    poolGlow1.position.set(-2, 0.6, 6);
    this.group.add(poolGlow1);
    const poolGlow2 = new THREE.PointLight(0x2fc4d6, 14, 12, 2);
    poolGlow2.position.set(11.5, 0.5, 14.5);
    this.group.add(poolGlow2);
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
    addString(new THREE.Vector3(-20, 5.9, -23.4), new THREE.Vector3(20, 5.9, -23.4), 34, 0.25);
    addString(new THREE.Vector3(-21, 5.2, -23.5), new THREE.Vector3(-16, 4.45, -12.2), 14, 0.7);
    addString(new THREE.Vector3(21, 5.2, -23.5), new THREE.Vector3(16, 4.45, -13.2), 14, 0.7);
    addString(new THREE.Vector3(-16, 4.45, -12), new THREE.Vector3(16, 4.45, -13), 30, 1.1);

    const geo = new THREE.SphereGeometry(0.07, 6, 6);
    const warm = new THREE.MeshBasicMaterial({ color: 0xffb066 });
    const cold = new THREE.MeshBasicMaterial({ color: 0xcfe4ff });
    const inst = new THREE.InstancedMesh(geo, warm, this.bulbPositions.length);
    const coldInst = new THREE.InstancedMesh(geo, cold, 34);
    const m = new THREE.Matrix4();
    let warmI = 0;
    let coldI = 0;
    this.bulbPositions.forEach((p, idx) => {
      m.setPosition(p);
      if (idx < 34) coldInst.setMatrixAt(coldI++, m);
      else inst.setMatrixAt(warmI++, m);
    });
    inst.count = warmI;
    this.group.add(inst, coldInst);
  }

  // ---------- анимация ----------

  /** Каждый кадр: рябь, каустика и пар живут от общего времени. */
  update(time: number): void {
    this.water?.update(time);
    this.steam?.update(time);
  }

  /** Окно изменило размер — отражение в воде пересчитать под новый размер. */
  onResize(): void {
    this.water?.setSize();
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
    const lim = CONFIG.arena.half - 1;
    pos.x = Math.min(Math.max(pos.x, -lim), lim);
    pos.z = Math.min(Math.max(pos.z, -lim), lim);
  }

  /** Препятствия, непроходимые для наземного ходока (для поиска пути). */
  walkColliders(): ReadonlyArray<AABB> {
    return this.colliders.filter((c) => c.maxY > 0.35 && c.minY < 1.7);
  }

  /** Точка в воде бассейна? (для замедления) */
  isInWater(x: number, z: number): boolean {
    for (const r of this.waterZones) {
      if (Math.abs(x - r.x) < r.w / 2 && Math.abs(z - r.z) < r.d / 2) return true;
    }
    return false;
  }

  /** Точка спавна зомби: лес по периметру + проходы по бокам корпуса. */
  randomSpawnPoint(): THREE.Vector3 {
    if (Math.random() < 0.14) {
      const x = Math.random() < 0.5 ? -26 : 26;
      return new THREE.Vector3(x, 0, -27);
    }
    const r = CONFIG.waves.spawnRadius + Math.random() * 3;
    const side = Math.floor(Math.random() * 3); // юг, восток, запад
    const t = (Math.random() * 2 - 1) * r;
    if (side === 0) return new THREE.Vector3(t, 0, r);
    if (side === 1) return new THREE.Vector3(r, 0, t);
    return new THREE.Vector3(-r, 0, t);
  }
}
