import * as THREE from 'three';
import { CONFIG } from '../core/config';

// Уровень «Термы Баден-Баден, Уктус» — светлый вечер (до 03.12.2026 была тёмная ночь).
// Геометрия по референсам: главный корпус с вывеской на севере, лестница на террасу,
// большой бассейн + детский, деревянные настилы, шезлонги, купол-глэмпинг, сосны по периметру.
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

interface BoxOpts {
  yBase?: number;
  collide?: boolean;
  emissive?: number;
  emissiveIntensity?: number;
  rough?: number;
  metal?: number;
  shadow?: boolean;
}

export class Level {
  readonly group = new THREE.Group();
  readonly raycastTargets: THREE.Object3D[] = [];
  private colliders: AABB[] = [];
  private waterZones: Rect[] = [];
  private bulbPositions: THREE.Vector3[] = [];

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
    const mat = new THREE.MeshStandardMaterial({
      color,
      roughness: opts.rough ?? 0.85,
      metalness: opts.metal ?? 0,
    });
    if (opts.emissive !== undefined) {
      mat.emissive = new THREE.Color(opts.emissive);
      mat.emissiveIntensity = opts.emissiveIntensity ?? 1;
    }
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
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
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(70, 70),
      new THREE.MeshStandardMaterial({ color: 0x26282c, roughness: 0.95 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    this.group.add(ground);
    this.raycastTargets.push(ground);

    // деревянный настил вокруг бассейнов
    this.box(2, 8, 36, 0.04, 27, 0x4a3526, { yBase: -0.02, collide: false, rough: 0.9, shadow: false });
    // дорожка от лестницы к бассейну
    this.box(-10, -14, 6, 0.04, 13, 0x34383d, { yBase: -0.02, collide: false, shadow: false });
  }

  private buildPerimeter(): void {
    const half = CONFIG.arena.half;
    const c = 0x201d19; // тёмный деревянный забор
    this.box(0, -half, half * 2 + 2, 2.6, 1, c);
    this.box(0, half, half * 2 + 2, 2.6, 1, c);
    this.box(-half, 0, 1, 2.6, half * 2 + 2, c);
    this.box(half, 0, 1, 2.6, half * 2 + 2, c);
  }

  private buildBuilding(): void {
    // главный корпус вдоль северной стороны
    this.box(0, -27.5, 42, 6, 8, 0x2b2e33, { rough: 0.7 });
    // тёмная кровля с выносом
    this.box(0, -27.5, 44, 0.5, 10, 0x1a1c1f, { yBase: 6, collide: false });
    // тёплое остекление первого этажа
    this.box(6, -23.3, 26, 3.2, 0.25, 0x3a2c1a, {
      yBase: 0.9, collide: false, emissive: 0xffa04d, emissiveIntensity: 0.7,
    });

    // башня входа с вывеской
    this.box(-10, -23.6, 6.5, 9.5, 1.8, 0x33373d, { rough: 0.6 });
    this.buildSign();

    // терраса перед входом + светящиеся двери
    this.box(-10, -21.5, 10, 1.05, 2.6, 0x35393f);
    this.box(-10, -22.6, 2.6, 2.2, 0.15, 0x3a2a18, {
      yBase: 1.05, collide: false, emissive: 0xffc078, emissiveIntensity: 1.1,
    });

    // лестница на террасу (ступени по 0.21 — берутся шагом, без прыжка)
    const stepTops = [0.84, 0.63, 0.42, 0.21];
    for (let i = 0; i < stepTops.length; i++) {
      this.box(-10, -19.9 + i * 0.55, 7, stepTops[i], 0.55, 0x3c4046);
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
    this.pool(-2, 6, 19, 13);      // большой бассейн
    this.pool(11.5, 14.5, 7, 5);   // детский
    // «массажные пушки» из нержавейки в большом бассейне
    this.box(1.5, 6, 2.6, 0.9, 0.7, 0x9aa2a8, { metal: 0.8, rough: 0.35 });
    this.box(-6, 3, 0.7, 0.9, 2.6, 0x9aa2a8, { metal: 0.8, rough: 0.35 });
  }

  private pool(x: number, z: number, w: number, d: number): void {
    // светящаяся вода
    const water = new THREE.Mesh(
      new THREE.PlaneGeometry(w - 0.5, d - 0.5),
      new THREE.MeshStandardMaterial({
        color: 0x0e6570,
        emissive: 0x2fc4d6,
        emissiveIntensity: 0.65,
        roughness: 0.25,
      })
    );
    water.rotation.x = -Math.PI / 2;
    water.position.set(x, 0.14, z);
    water.userData.water = true;
    this.group.add(water);
    this.raycastTargets.push(water);

    // бортики (0.26 — перешагиваются)
    const c = 0xb9bcc0;
    const t = 0.5;
    this.box(x, z - d / 2, w + t, 0.26, t, c, { rough: 0.6 });
    this.box(x, z + d / 2, w + t, 0.26, t, c, { rough: 0.6 });
    this.box(x - w / 2, z, t, 0.26, d + t, c, { rough: 0.6 });
    this.box(x + w / 2, z, t, 0.26, d + t, c, { rough: 0.6 });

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

    // бревенчатая сауна на юго-западе
    this.box(-23, 17, 7, 3.4, 5.5, 0x52381f, { rough: 0.9 });
    this.box(-23, 17, 8, 0.4, 6.5, 0x241a10, { yBase: 3.4, collide: false });
    this.box(-23, 19.85, 1.2, 2, 0.14, 0x2a1c10, {
      collide: false, emissive: 0xffaa55, emissiveIntensity: 0.8,
    });

    // бар-киоск на юго-востоке
    this.box(16, -17, 4, 2.6, 3, 0x3b3f45, { rough: 0.7 });
    this.box(16, -15.4, 3.2, 1, 0.15, 0x3a2c1a, {
      yBase: 0.9, collide: false, emissive: 0xff9a44, emissiveIntensity: 0.9,
    });

    // деревянные ящики — укрытия на площади между корпусом и бассейном
    const crate = 0x584a38;
    this.box(-4, -10, 1.25, 1.25, 1.25, crate);
    this.box(-2.6, -10.3, 1.25, 1.25, 1.25, crate);
    this.box(7, -12, 1.25, 1.25, 1.25, crate);
    this.box(-14, -6, 1.25, 1.25, 1.25, crate);
    this.box(13, -8, 1.25, 1.25, 1.25, crate);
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
    sun.position.set(30, 38, 18);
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
