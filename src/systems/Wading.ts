import * as THREE from 'three';
import type { Sound } from '../core/Sound';
import type { Zombie } from '../enemies/Zombie';
import type { Level } from '../world/Level';
import { MAIN_ONLY_LAYER } from '../world/layers';
import { SKY_LIGHT } from '../world/SkyLight';
import { poolUnder, type Ripples } from './Ripples';

// Вброд (с 07.12.2026). Зомби в чаше бредут по пояс (Zombie: ноги на 0,5 роста под зеркалом), герой
// плывёт по плечи; здесь — что видно и слышно на воде:
//  • бурун: рваная пена у пояса, вал перед грудью, «усы» расходящихся волн и пенный след
//    за спиной. У каждого бредущего — квадрат на зеркале воды, узор рисует фрагментный
//    шейдер (как круги Ripples); все квадраты — один вызов отрисовки. Пена — по шуму в
//    мировых координатах: остаётся на воде, а не едет за телом. Слои смешиваются
//    предумноженной альфой: впадина темнит воду, гребень и пена светлят;
//  • брызги — капли одним InstancedMesh (и шаги вброд из Footsteps): раньше каждая капля
//    была отдельным мешем Effects — толпа в бассейне давала десятки вызовов отрисовки;
//  • плюх: зомби спрыгнул с бортика в воду, выбрался на бортик, упал в воду замертво
//    (когда голова дошла до воды) — брызги, круг и всплеск из точки (объёмный звук).

const CAP = 24;        // бурунов разом (телефон — 12): ближние к герою
const CAP_LOW = 12;
const DROPS = 160;     // капель разом (телефон — 80)
const DROPS_LOW = 80;
const SEE = 45;        // м — дальше бурун и брызги не рисуем
const HEAR = 18;       // м — дальше всплеск не слышно
const LIFT = 0.006;    // над зеркалом, м (круги Ripples — 0,004: бурун поверх них)
const IN = 0.2;        // ноги глубже — вошёл в воду; мельче OUT — вышел
const OUT = 0.05;
const R_BODY = 0.2;    // полуширина тела у воды (по пояс) при комплекции 1, м
const R_HERO = 0.24;   // у героя вода по плечи
const SPD_FULL = 1.3;  // м/с — бурун и усы в полную силу
// квадрат бурна в осях бредущего, в полуширинах тела R: вбок ±SIDE, вперёд FRONT, назад BACK
const SIDE = 5.5;
const FRONT = 4.5;
const BACK = 13;

const vertexShader = /* glsl */ `
  uniform float uWaterY;
  attribute vec4 aA;   // центр x, z; куда идёт (единичный вектор x, z)
  attribute vec4 aP;   // скорость 0…1; полуширина тела у воды R, м; пройдено, м; проявленность 0…1
  attribute vec4 aB;   // чаша: центр x, z; половины зеркала по осям чаши
  attribute vec4 aC;   // cos и sin поворота чаши, скругление углов
  varying vec2 vL;     // точка в осях бредущего, м: x — вбок, y — вперёд по ходу
  varying vec2 vW;     // мировые x, z
  varying vec2 vPool;
  varying vec3 vB;
  varying vec4 vP;
  #include <common>
  #include <fog_pars_vertex>
  void main() {
    float R = aP.y;
    vec2 q = position.xz + 0.5;
    vec2 L = vec2((q.x - 0.5) * ${(2 * SIDE).toFixed(1)} * R, mix(-${BACK.toFixed(1)} * R, ${FRONT.toFixed(1)} * R, q.y));
    vec2 f = aA.zw;
    vec2 w = aA.xy + vec2(-f.y, f.x) * L.x + f * L.y;
    vec2 dp = w - aB.xy;
    vPool = vec2(dp.x * aC.x + dp.y * aC.y, -dp.x * aC.y + dp.y * aC.x);
    vB = vec3(aB.zw, aC.z);
    vL = L;
    vW = w;
    vP = aP;
    vec4 mvPosition = viewMatrix * vec4(w.x, uWaterY + aC.w + ${LIFT}, w.y, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec3 uFoam;    // пена — как у массажных пушек (Water.ts)
  uniform vec3 uCrest;   // гребень — светлее воды (в нём отражается небо)
  uniform float uSkyLight; // ночью пена тускнеет вместе с небом (Night.ts)
  varying vec2 vL;
  varying vec2 vW;
  varying vec2 vPool;
  varying vec3 vB;
  varying vec4 vP;
  #include <common>
  #include <fog_pars_fragment>

  float hash12(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x),
               mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x), u.y);
  }

  void main() {
    // за краем зеркала чаши — не рисуем, у бортика гаснет
    vec2 q = abs(vPool) - (vB.xy - vB.z);
    float sdf = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - vB.z;
    if (sdf > -0.02) discard;
    float spd = vP.x;
    float R = vP.y;
    vec2 L = vL;
    float len = length(L);
    // тело у воды — эллипс R × 0,72R (вширь больше, чем вглубь); dE — расстояние от его края, м
    float el = length(L / vec2(R, 0.72 * R));
    float dE = len * (1.0 - 1.0 / max(el, 1e-3));
    float front = max(L.y / max(len, 1e-4), 0.0);
    float back = max(-L.y, 0.0);

    // шум пены — по воде (не едет за телом) и рябит со временем
    float nz = vnoise(vW * 9.0 + vec2(uTime * 0.9, -uTime * 0.7)) * 0.65;
    #ifdef LOW_SPEC
      nz += 0.175;
    #else
      nz += vnoise(vW * 23.0 - vec2(uTime * 1.6, uTime * 1.2)) * 0.35;
    #endif

    // рваное кольцо пены у пояса: спереди толще — вода набегает на грудь
    float wC = 0.03 + 0.05 * spd + 0.08 * spd * front;
    float ring = (1.0 - smoothstep(0.0, wC, dE)) * smoothstep(-0.05, 0.0, dE);
    float foam = ring * smoothstep(0.3, 0.62, nz + 0.3 * (1.0 - clamp(dE / wC, 0.0, 1.0)));

    // вал перед грудью: светлый гребень дугой, за ним впадина
    float c0 = 0.05 + 0.12 * spd;
    float bw = 0.035 + 0.03 * spd;
    float bow = pow(front, 1.5) * (0.3 + 0.7 * spd);
    float xb = (dE - c0) / bw;
    float crest = exp(-xb * xb) * bow;
    float xt = (dE - c0 - 1.7 * bw) / (1.3 * bw);
    float trough = exp(-xt * xt) * bow * 0.8;

    // усы: два гребня под ~20° к ходу от плеч назад, из коротких поперечных волн
    float arm = abs(L.x) - (0.85 * R + 0.36 * back);
    float aw = 0.03 + 0.03 * back;
    float decay = exp(-back / (0.6 + 1.6 * spd)) * smoothstep(0.0, 0.3, back) * spd;
    float feather = 0.6 + 0.4 * sin(back * 24.0);
    float xa = arm / aw;
    crest += exp(-xa * xa) * decay * feather;
    float xi = (arm + 1.8 * aw) / (1.4 * aw);
    trough += exp(-xi * xi) * decay * 0.6;

    // пенный след за спиной: полоса в ширину тела, тает за полметра-метр
    float trail = exp(-back / (0.35 + 0.6 * spd)) * step(0.001, back) * spd
      * (1.0 - smoothstep(0.6 * R, 1.3 * R + 0.15 * back, abs(L.x)));
    foam = max(foam, trail * smoothstep(0.42, 0.78, nz));

    float fade = vP.w * smoothstep(0.02, 0.15, -sdf);
    float aF = min(foam * 0.9, 0.92) * fade;
    float aCr = min(crest * 0.5, 0.6) * fade;
    float aT = min(trough * 0.32, 0.4) * fade;
    // слои снизу вверх, альфа предумножена: впадина (тень), гребень, пена
    float a = aCr + aT * (1.0 - aCr);
    vec3 col = uCrest * aCr;
    col = uFoam * aF + col * (1.0 - aF);
    a = aF + a * (1.0 - aF);
    if (a < 0.004) discard;
    vec3 c = col / a * uSkyLight;
    // в дымке бурун тает вместе с водой
    #ifdef USE_FOG
      #ifdef FOG_EXP2
        a *= exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
      #else
        a *= 1.0 - smoothstep(fogNear, fogFar, vFogDepth);
      #endif
    #endif
    gl_FragColor = vec4(c, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    gl_FragColor = vec4(gl_FragColor.rgb * a, a);
  }
`;

interface Wader {
  /** Где был в прошлом кадре. */
  x: number;
  z: number;
  /** Куда идёт (сглажено, единичный вектор) и как быстро, м/с. */
  hx: number;
  hz: number;
  spd: number;
  /** Пройдено, м. */
  travel: number;
  /** Бурун проявился 0…1 (входит в воду — нарастает, вышел — гаснет). */
  fade: number;
  inWater: boolean;
  /** Упал замертво в воде: секунд с гибели до плюха (−1 — ждать нечего). */
  fall: number;
}

interface Slot { w: Wader; x: number; z: number; r: number; far: number; }

export class Wading {
  private readonly cap: number;
  private readonly geo: THREE.InstancedBufferGeometry;
  private readonly mat: THREE.ShaderMaterial;
  private readonly mesh: THREE.Mesh;
  private readonly aA: THREE.InstancedBufferAttribute;
  private readonly aP: THREE.InstancedBufferAttribute;
  private readonly aB: THREE.InstancedBufferAttribute;
  private readonly aC: THREE.InstancedBufferAttribute;
  private waders = new WeakMap<object, Wader>();
  private readonly slots: Slot[] = [];
  private nSlots = 0;
  private time = 0;

  // капли: положение, скорость, возраст, срок, размер
  private readonly drops: THREE.InstancedMesh;
  private readonly dropCap: number;
  private readonly dPos: Float32Array;
  private readonly dVel: Float32Array;
  private readonly dAge: Float32Array;
  private readonly dTtl: Float32Array;
  private readonly dSize: Float32Array;
  private nextDrop = 0;
  private liveDrops = 0;

  private readonly tmp = new THREE.Vector3();
  private readonly at = new THREE.Vector3();

  constructor(scene: THREE.Scene, private level: Level, private sound: Sound, private ripples: Ripples, lowSpec: boolean) {
    this.cap = lowSpec ? CAP_LOW : CAP;
    const base = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
    this.geo = new THREE.InstancedBufferGeometry();
    this.geo.index = base.index;
    this.geo.setAttribute('position', base.attributes.position);
    const mk = () => {
      const a = new THREE.InstancedBufferAttribute(new Float32Array(this.cap * 4), 4);
      a.setUsage(THREE.DynamicDrawUsage);
      return a;
    };
    this.aA = mk();
    this.aP = mk();
    this.aB = mk();
    this.aC = mk();
    this.geo.setAttribute('aA', this.aA);
    this.geo.setAttribute('aP', this.aP);
    this.geo.setAttribute('aB', this.aB);
    this.geo.setAttribute('aC', this.aC);
    this.geo.instanceCount = 0;

    this.mat = new THREE.ShaderMaterial({
      name: 'Wading',
      uniforms: {
        ...THREE.UniformsUtils.merge([
          THREE.UniformsLib.fog,
          {
            uTime: { value: 0 },
            uWaterY: { value: level.waterY },
            // = пена массажных пушек: (0,9; 0,96; 1) × (окружающий свет воды + 0,35)
            uFoam: { value: new THREE.Color(0.6, 0.68, 0.77) },
            uCrest: { value: new THREE.Color(0.4, 0.5, 0.58) },
          },
        ]),
        ...SKY_LIGHT.uniforms, // свет неба ночью (Night.ts, по ссылке)
      },
      vertexShader,
      fragmentShader,
      defines: lowSpec ? { LOW_SPEC: '' } : {},
      transparent: true,
      depthWrite: false,
      fog: true,
      side: THREE.DoubleSide,
      blending: THREE.CustomBlending,
      blendEquation: THREE.AddEquation,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
    });
    this.mesh = new THREE.Mesh(this.geo, this.mat);
    this.mesh.frustumCulled = false;
    this.mesh.layers.set(MAIN_ONLY_LAYER); // в отражении воды не рисуем
    this.mesh.renderOrder = 1;
    this.mesh.visible = false;
    scene.add(this.mesh);

    // капли — крошечные кубики цвета брызг Effects, гаснут уменьшением
    this.dropCap = lowSpec ? DROPS_LOW : DROPS;
    this.dPos = new Float32Array(this.dropCap * 3);
    this.dVel = new Float32Array(this.dropCap * 3);
    this.dAge = new Float32Array(this.dropCap).fill(1);
    this.dTtl = new Float32Array(this.dropCap);
    this.dSize = new Float32Array(this.dropCap);
    this.drops = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: 0x9fe8f2 }), this.dropCap);
    this.drops.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    const arr = this.drops.instanceMatrix.array as Float32Array;
    arr.fill(0);
    for (let k = 0; k < this.dropCap; k++) arr[k * 16 + 15] = 1; // масштаб 0 — капли нет
    this.drops.frustumCulled = false;
    this.drops.layers.set(MAIN_ONLY_LAYER);
    this.drops.visible = false;
    scene.add(this.drops);
  }

  /**
   * zombies — все (и мёртвые: тело плюхается в воду); hero — позиция героя, heroSwim — он
   * в воде (у него бурун у плеч; всплески героя рисует Game.updateSwim); listener — уши.
   */
  update(dt: number, zombies: ReadonlyArray<Zombie>, hero: THREE.Vector3 | null, heroSwim: boolean, listener: THREE.Vector3): void {
    this.time += dt;
    this.mat.uniforms.uTime.value = this.time;
    (this.drops.material as THREE.MeshBasicMaterial).color.setHex(0x9fe8f2).multiplyScalar(SKY_LIGHT.uniforms.uSkyLight.value);
    this.nSlots = 0;
    for (const z of zombies) {
      const p = z.position;
      const sub = z.wadeDepth;
      let w = this.waders.get(z);
      if (!w) {
        w = { x: p.x, z: p.z, hx: 0, hz: -1, spd: 0, travel: 0, fade: 0, inWater: sub > IN, fall: -1 };
        this.waders.set(z, w);
      }
      this.track(w, p.x, p.z, dt);
      const far = Math.hypot(p.x - listener.x, p.z - listener.z);
      if (z.isDead) {
        // упал замертво вброд — плюх, когда голова дошла до воды. В клипе смерти голова ~1,5 с
        // держится высоко (подгибаются колени), до воды — к 1,7–1,9 с; лёжа на воде тело держит
        // её на 0,19–0,27 м над зеркалом. Рухнул на бортик — без плюха
        if (w.inWater) {
          w.inWater = false;
          w.fall = 0;
        }
        if (w.fall >= 0) {
          w.fall += dt;
          const h = z.headWorld(this.tmp);
          if (h.y < this.level.waterYAt(h.x, h.z) + 0.3 || w.fall > 2.2) {
            w.fall = -1;
            if (far < SEE && this.level.swimFloorAt(h.x, h.z) !== null) this.plunk(h.x, h.z, 1.5, far);
          }
        }
        w.fade = Math.max(0, w.fade - dt * 2.5);
      } else {
        if (!w.inWater && sub > IN) {
          w.inWater = true;
          if (far < SEE) this.plunk(p.x, p.z, 1, far); // спрыгнул с бортика
        } else if (w.inWater && sub < OUT) {
          w.inWater = false;
          if (far < SEE) this.plunk(p.x, p.z, 0.45, far); // выбрался — с него течёт
        }
        w.fade = sub > 0.1 ? Math.min(1, w.fade + dt * 5) : Math.max(0, w.fade - dt * 5);
      }
      if (w.fade > 0 && far < SEE) this.slot(w, p.x, p.z, R_BODY * z.bodyScale, far);
    }
    if (hero) {
      let w = this.waders.get(hero);
      if (!w) {
        w = { x: hero.x, z: hero.z, hx: 0, hz: -1, spd: 0, travel: 0, fade: 0, inWater: false, fall: -1 };
        this.waders.set(hero, w);
      }
      this.track(w, hero.x, hero.z, dt);
      w.fade = heroSwim ? Math.min(1, w.fade + dt * 5) : Math.max(0, w.fade - dt * 5);
      if (w.fade > 0) this.slot(w, hero.x, hero.z, R_HERO, 0);
    }
    this.flush();
    this.updateDrops(dt);
  }

  /**
   * Брызги: n капель из точки на воде — шаг вброд, всплеск. power — сила (0,6 — шаг,
   * 1 — спрыгнул в воду, 1,5 — упал плашмя).
   */
  spray(x: number, y: number, z: number, n: number, power = 1): void {
    const cap = this.dropCap;
    const up = Math.sqrt(power);
    for (let i = 0; i < n; i++) {
      const k = this.nextDrop;
      this.nextDrop = (k + 1) % cap;
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * 0.1 * power;
      const h = (0.2 + Math.random() * 0.7) * power;
      const j = k * 3;
      this.dPos[j] = x + Math.cos(a) * r;
      this.dPos[j + 1] = y;
      this.dPos[j + 2] = z + Math.sin(a) * r;
      this.dVel[j] = Math.cos(a) * h;
      this.dVel[j + 1] = (0.9 + Math.random() * 1.5) * up;
      this.dVel[j + 2] = Math.sin(a) * h;
      this.dAge[k] = 0;
      this.dTtl[k] = 0.3 + Math.random() * 0.45;
      this.dSize[k] = (0.016 + Math.random() * 0.022) * (0.8 + 0.3 * Math.min(power, 1.5));
    }
    this.liveDrops = cap; // какие живы — посчитает updateDrops
    this.drops.visible = true;
  }

  clear(): void {
    this.waders = new WeakMap();
    this.nSlots = 0;
    this.geo.instanceCount = 0;
    this.mesh.visible = false;
    this.dAge.fill(1);
    this.dTtl.fill(0);
    this.liveDrops = this.dropCap; // updateDrops обнулит матрицы и спрячет меш
  }

  /** Скорость и направление хода — по сдвигу за кадр (сглажено). */
  private track(w: Wader, x: number, z: number, dt: number): void {
    const dx = x - w.x;
    const dz = z - w.z;
    w.x = x;
    w.z = z;
    const d = Math.hypot(dx, dz);
    if (d > 1.5) return; // телепорт (рестарт, появление)
    w.spd += (d / Math.max(dt, 1e-3) - w.spd) * Math.min(1, dt * 5);
    if (d < 1e-4) return;
    const k = Math.min(1, dt * 7);
    w.hx += (dx / d - w.hx) * k;
    w.hz += (dz / d - w.hz) * k;
    const l = Math.hypot(w.hx, w.hz);
    if (l > 1e-4) {
      w.hx /= l;
      w.hz /= l;
    } else {
      w.hx = dx / d;
      w.hz = dz / d;
    }
    w.travel += d;
  }

  private slot(w: Wader, x: number, z: number, r: number, far: number): void {
    const s = this.slots[this.nSlots];
    if (s) {
      s.w = w;
      s.x = x;
      s.z = z;
      s.r = r;
      s.far = far;
    } else {
      this.slots.push({ w, x, z, r, far });
    }
    this.nSlots++;
  }

  /** Буруны в атрибуты: ближние к герою (не больше cap), каждый — в своей чаше. */
  private flush(): void {
    let list = this.slots;
    let n = this.nSlots;
    if (n > this.cap) {
      list = this.slots.slice(0, n).sort((a, b) => a.far - b.far);
      n = this.cap;
    }
    let k = 0;
    for (let i = 0; i < n; i++) {
      const s = list[i];
      const pool = poolUnder(this.level.pools, s.x, s.z, 0.3);
      if (!pool) continue;
      const w = s.w;
      const rot = pool.rot ?? 0;
      this.aA.setXYZW(k, s.x, s.z, w.hx, w.hz);
      this.aP.setXYZW(k, Math.min(w.spd / SPD_FULL, 1), s.r, w.travel, w.fade);
      this.aB.setXYZW(k, pool.x, pool.z, pool.w / 2, pool.d / 2);
      this.aC.setXYZW(k, Math.cos(rot), Math.sin(rot), Math.min(pool.radius, pool.w / 2, pool.d / 2), pool.base ?? 0);
      k++;
    }
    this.geo.instanceCount = k;
    this.mesh.visible = k > 0;
    if (k > 0) {
      this.aA.needsUpdate = true;
      this.aP.needsUpdate = true;
      this.aB.needsUpdate = true;
      this.aC.needsUpdate = true;
    }
  }

  /** Капли летят по баллистике и гаснут уменьшением; упавшая в воду — исчезает. */
  private updateDrops(dt: number): void {
    if (this.liveDrops === 0) return;
    const arr = this.drops.instanceMatrix.array as Float32Array;
    const wy = this.level.waterY;
    let live = 0;
    for (let k = 0; k < this.dropCap; k++) {
      const o = k * 16;
      if (this.dAge[k] >= this.dTtl[k]) {
        if (arr[o] !== 0) arr[o] = arr[o + 5] = arr[o + 10] = 0;
        continue;
      }
      const j = k * 3;
      this.dAge[k] += dt;
      this.dVel[j + 1] -= 9.8 * dt;
      this.dPos[j] += this.dVel[j] * dt;
      this.dPos[j + 1] += this.dVel[j + 1] * dt;
      this.dPos[j + 2] += this.dVel[j + 2] * dt;
      if (this.dPos[j + 1] < wy && this.dVel[j + 1] < 0) this.dAge[k] = this.dTtl[k];
      const left = 1 - this.dAge[k] / this.dTtl[k];
      const s = left > 0 ? this.dSize[k] * (0.35 + 0.65 * left) : 0;
      arr[o] = arr[o + 5] = arr[o + 10] = s;
      arr[o + 12] = this.dPos[j];
      arr[o + 13] = this.dPos[j + 1];
      arr[o + 14] = this.dPos[j + 2];
      if (s > 0) live++;
    }
    this.liveDrops = live;
    this.drops.instanceMatrix.needsUpdate = true;
    if (live === 0) this.drops.visible = false;
  }

  /** Плюх: зомби спрыгнул в воду (k = 1), выбрался (≈0,5), упал замертво (1,5). */
  private plunk(x: number, z: number, k: number, far: number): void {
    const wy = this.level.waterYAt(x, z);
    this.spray(x, wy + 0.02, z, Math.round(6 + 8 * k), k);
    this.ripples.add(x, z, Math.min(1.5, 0.5 + 0.7 * k));
    if (far < HEAR) this.sound.splash(k > 1.2, this.at.set(x, wy + 0.1, z), (k > 0.8 ? 0.85 : 0.5) * (1 - far / HEAR));
  }
}
