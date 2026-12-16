import * as THREE from 'three';
import type { PoolSpec } from '../world/Water';
import { basinId, type PoolMotion, WAVE_GLSL } from '../world/PoolMotion';
import { MAIN_ONLY_LAYER } from '../world/layers';

// Круги на воде (с 05.12.2026): шаг вброд, плывущий герой, прыжок в бассейн и выход из
// него, пуля в воду, упавшая гильза. Каждый круг — горизонтальный квадрат чуть выше
// зеркала; кольца рисует фрагментный шейдер: пакет из 2–3 гребней бежит от центра,
// расплывается и гаснет. Цвет воды не подменяется — отражение умножается на 0,6…1,4
// (смешивание «2× умножение», как у следов на снегу): гребень светлее, впадина темнее.
// За краем зеркала (скруглённый прямоугольник чаши, как в PoolSpec) кольца обрезаются.

const CAP = 64;
const CAP_LOW = 32;
const LIFT = 0.004; // над зеркалом, м — без «мерцания» с водой

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uWaterY;
  attribute vec4 aR;   // центр x, z; рождение; сила
  attribute vec4 aB;   // чаша: центр x, z; половины зеркала по осям чаши
  attribute float aBase;
  attribute vec4 aC;   // cos и sin поворота чаши, скругление углов, радиус квадрата
  varying vec2 vRel;
  varying vec2 vPool;
  varying vec4 vR;
  varying vec3 vB;
  #include <common>
  #include <fog_pars_vertex>
  void main() {
    float t = uTime - aR.z;
    float life = 1.4 + 0.8 * aR.w;
    if (t <= 0.0 || t >= life) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0); // за кадром — отсекается целиком
      return;
    }
    vec2 rel = position.xz * aC.w;
    vec3 wp = vec3(aR.x + rel.x, uWaterY + aBase + ${LIFT}, aR.y + rel.y);
    vec2 dp = wp.xz - aB.xy;
    vPool = vec2(dp.x * aC.x + dp.y * aC.y, -dp.x * aC.y + dp.y * aC.x);
    vRel = rel;
    vR = vec4(t, aR.w, aC.w, life);
    vB = vec3(aB.zw, aC.z);
    vec4 mvPosition = viewMatrix * vec4(wp, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`;

const fragmentShader = /* glsl */ `
  ${WAVE_GLSL}
  varying vec2 vRel;
  varying vec2 vPool;
  varying vec4 vR;
  varying vec3 vB;
  #include <common>
  #include <fog_pars_fragment>
  void main() {
    // зеркало чаши — скруглённый прямоугольник; у самого бортика кольца гаснут
    vec2 q = abs(vPool) - (vB.xy - vB.z);
    float sdf = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - vB.z;
    float t = vR.x;
    float s = vR.y;
    float d = length(vRel);
    float R = waveRadius(t,s);
    float w = waveWidth(t);
    float lam = waveLength(t);
    float resolution = 1. - smoothstep(.32, .75, fwidth(d)/lam);
    if (sdf > -0.02 || resolution <= .001) discard;
    float x = d - R;
    float wave = sin(x / lam * 6.2832) * exp(-(x * x) / (w * w));
    float a = t / vR.w;
    float amp = resolution * s * pow(1.0 - a, 1.5) * 0.35 / (0.35 + R);
    amp = min(amp, 0.9) * (1.0 - smoothstep(0.8, 1.0, d / vR.z)) * smoothstep(0.02, 0.15, -sdf);
    // гребень — узкая светлая линия (в нём отражается небо), впадина — мягкая тень
    float m = 1.0 + amp * (1.1 * pow(max(wave, 0.0), 1.5) - 0.5 * max(-wave, 0.0));
    #ifdef USE_FOG
      #ifdef FOG_EXP2
        m = mix(m, 1.0, 1.0 - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth));
      #else
        m = mix(m, 1.0, smoothstep(fogNear, fogFar, vFogDepth));
      #endif
    #endif
    if (abs(m - 1.0) < 0.004) discard;
    gl_FragColor = vec4(vec3(0.5 * m), 1.0);
  }
`;

export class Ripples {
  readonly mesh: THREE.Mesh;
  private readonly cap: number;
  private readonly mat: THREE.ShaderMaterial;
  private readonly aR: THREE.InstancedBufferAttribute;
  private readonly aB: THREE.InstancedBufferAttribute;
  private readonly aBase: THREE.InstancedBufferAttribute;
  private readonly aC: THREE.InstancedBufferAttribute;
  private next = 0;
  private dirty = false;
  private time = 0;

  private readonly ids: Int32Array;
  private expires = 0;

  constructor(scene: THREE.Scene, private readonly pools: ReadonlyArray<PoolSpec>, waterY: number,
    lowSpec: boolean, private readonly motion?: PoolMotion) {
    this.cap = lowSpec ? CAP_LOW : CAP;
    this.ids = new Int32Array(this.cap);
    const base = new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2);
    const geo = new THREE.InstancedBufferGeometry();
    geo.index = base.index;
    geo.setAttribute('position', base.attributes.position);
    const mk = () => {
      const a = new THREE.InstancedBufferAttribute(new Float32Array(this.cap * 4), 4);
      a.setUsage(THREE.DynamicDrawUsage);
      return a;
    };
    this.aR = mk();
    this.aB = mk();
    this.aC = mk();
    this.aBase = new THREE.InstancedBufferAttribute(new Float32Array(this.cap), 1);
    geo.setAttribute('aBase', this.aBase);
    for (let i = 0; i < this.cap; i++) this.aR.setZ(i, -1e6);
    geo.setAttribute('aR', this.aR);
    geo.setAttribute('aB', this.aB);
    geo.setAttribute('aC', this.aC);
    geo.instanceCount = this.cap;

    this.mat = new THREE.ShaderMaterial({
      name: 'Ripples',
      uniforms: THREE.UniformsUtils.merge([
        THREE.UniformsLib.fog,
        { uTime: { value: 0 }, uWaterY: { value: waterY } },
      ]),
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      fog: true,
      blending: THREE.CustomBlending,
      blendEquation: THREE.AddEquation,
      blendSrc: THREE.DstColorFactor,
      blendDst: THREE.SrcColorFactor,
    });

    this.mesh = new THREE.Mesh(geo, this.mat);
    this.mesh.frustumCulled = false;
    this.mesh.layers.set(MAIN_ONLY_LAYER); // в отражении воды не рисуем
    this.mesh.renderOrder = 1; // раньше пара над водой
    scene.add(this.mesh);
  }

  /**
   * Круг в точке (x, z) зеркала воды. s — сила: гильза 0,35; шаг вброд 0,5–0,8; пуля и
   * выход из воды 0,8; прыжок в бассейн 1,5. Не над водой — ничего.
   */
  add(x: number, z: number, s: number): void {
    const p = this.poolAt(x, z);
    if (!p) return;
    const life = 1.4 + 0.8 * s;
    const maxR = 0.03 + (0.3 + 0.12 * s) * life + 0.25;
    const rot = p.rot ?? 0;
    const i = this.next;
    this.next = (i + 1) % this.cap;
    this.ids[i] = basinId(this.pools,p);
    this.expires = Math.max(this.expires, this.time+life);
    this.aR.setXYZW(i, x, z, this.time, s);
    this.aB.setXYZW(i, p.x, p.z, p.w / 2, p.d / 2);
    this.aBase.setX(i, p.base ?? 0);
    this.aC.setXYZW(i, Math.cos(rot), Math.sin(rot), Math.min(p.radius, p.w / 2, p.d / 2), maxR);
    this.dirty = true;
  }

  update(dt: number, eye?: THREE.Vector3): void {
    this.time += dt;
    if (this.motion) {
      if (this.time < this.expires) this.motion.select(this.aR,this.ids,this.time,eye);
      else this.motion.count.value = 0;
    }
    this.mat.uniforms.uTime.value = this.time;
    if (this.dirty) {
      this.aR.needsUpdate = true;
      this.aB.needsUpdate = true;
      this.aBase.needsUpdate = true;
      this.aC.needsUpdate = true;
      this.dirty = false;
    }
  }

  clear(): void {
    this.expires = 0;
    if(this.motion) this.motion.count.value = 0;
    for (let i = 0; i < this.cap; i++) this.aR.setZ(i, -1e6);
    this.dirty = true;
  }

  /** Чаша, над зеркалом которой точка (с запасом 5 см на край). */
  private poolAt(x: number, z: number): PoolSpec | null {
    return poolUnder(this.pools, x, z);
  }
}

/** Чаша, над зеркалом которой точка (с запасом margin на край), или null. Круги и бурун (Wading). */
export function poolUnder(pools: ReadonlyArray<PoolSpec>, x: number, z: number, margin = 0.05): PoolSpec | null {
  for (const p of pools) {
    const rot = p.rot ?? 0;
    const c = Math.cos(rot);
    const s = Math.sin(rot);
    const dx = x - p.x;
    const dz = z - p.z;
    const r = Math.min(p.radius, p.w / 2, p.d / 2);
    const qx = Math.abs(dx * c + dz * s) - (p.w / 2 - r);
    const qz = Math.abs(-dx * s + dz * c) - (p.d / 2 - r);
    if (Math.hypot(Math.max(qx, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qz), 0) - r < margin) return p;
  }
  return null;
}
