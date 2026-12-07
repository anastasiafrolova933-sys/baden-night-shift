import * as THREE from 'three';
import { puffAtlas } from '../world/Steam';
import { WIND, WIND_GLSL } from '../world/Wind';
import { SKY_LIGHT } from '../world/SkyLight';
import { MAIN_ONLY_LAYER } from '../world/layers';

// Пар изо рта и от тела (с 05.12.2026). Декабрьский вечер: на морозе у героя и у зомби
// видно дыхание — короткий выдох из 2–3 клубков раз в 2–4 с (бегущий и бьющий — чаще),
// а у вышедшего из горячего бассейна ~20 с парит тело. В помещениях тепло — там пара нет
// (это решает Game по SurfaceMap.roofed).
//
// Клубы — плоскости к камере, как у пара бассейнов (общий атлас puffAtlas). Траекторию
// считает видеокарта по времени: начальная скорость (выдох + скорость самого персонажа)
// гаснет сопротивлением воздуха, дальше клуб сносит ветер (Wind.ts) и тёплый воздух
// чуть поднимает. Процессор только дописывает новые клубы в кольцевой буфер; клуб может
// родиться «в будущем» (born > time) — так один выдох сразу пишет все свои клубки.

const CAP = 192;
const CAP_LOW = 96;
/** Сопротивление воздуха: скорость выдоха гаснет как exp(−K·t). */
const DRAG = 3.2;

const vertexShader = /* glsl */ `
  uniform float uTime;
  ${WIND_GLSL}
  attribute vec4 aP;   // рождение: x, y, z, время
  attribute vec4 aV;   // начальная скорость x, y, z; жизнь, с
  attribute vec4 aS;   // размер в начале и в конце, непрозрачность, подъём, м/с
  varying vec2 vUv;
  varying float vAlpha;
  #include <common>
  #include <fog_pars_vertex>
  void main() {
    float t = uTime - aP.w;
    float age = t / aV.w;
    if (age <= 0.0 || age >= 1.0) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0); // за кадром — отсекается целиком
      vUv = vec2(0.0);
      vAlpha = 0.0;
      return;
    }
    float rnd = fract(sin(float(gl_InstanceID) * 12.9898 + aP.w * 78.233) * 43758.5453);
    vec3 c = aP.xyz + aV.xyz * ((1.0 - exp(-${DRAG.toFixed(1)} * t)) / ${DRAG.toFixed(1)});
    c.xz += uWindDir * (uWindSpeed * (windTravelAt(aP.xz, uWindTime) - windTravelAt(aP.xz, uWindTime - t)));
    c.y += aS.w * t;
    c.xz += vec2(sin(t * 2.1 + rnd * 6.28), cos(t * 1.7 + rnd * 4.1)) * (0.05 * t);
    float size = mix(aS.x, aS.y, sqrt(age));

    vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
    vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
    float a = rnd * 6.28 + t * (rnd - 0.5) * 0.9;
    vec2 q = mat2(cos(a), sin(a), -sin(a), cos(a)) * position.xy;
    vec3 wp = c + (right * q.x + up * q.y) * size;

    float cell = floor(rnd * 3.999);
    vUv = (position.xy + 0.5) * 0.5 + vec2(mod(cell, 2.0), floor(cell / 2.0)) * 0.5;
    // быстро проявляется, долго тает; у самой камеры гаснет — не залепляет обзор
    vAlpha = aS.z * smoothstep(0.0, 0.07, age) * (1.0 - smoothstep(0.25, 1.0, age))
           * smoothstep(0.35, 1.1, distance(c, cameraPosition));

    vec4 mvPosition = viewMatrix * vec4(wp, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D tPuff;
  uniform vec3 uColor;
  uniform float uSkyLight;
  varying vec2 vUv;
  varying float vAlpha;
  #include <common>
  #include <fog_pars_fragment>
  void main() {
    float a = texture2D(tPuff, vUv).a * vAlpha;
    if (a < 0.003) discard;
    // ночью пар не светится: свет неба (Night.ts)
    gl_FragColor = vec4(uColor * uSkyLight, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;

export class Vapor {
  readonly mesh: THREE.Mesh;
  private readonly cap: number;
  private readonly mat: THREE.ShaderMaterial;
  private readonly aP: THREE.InstancedBufferAttribute;
  private readonly aV: THREE.InstancedBufferAttribute;
  private readonly aS: THREE.InstancedBufferAttribute;
  private next = 0;
  private dirty = false;
  private time = 0;
  /** Когда следующий выдох (с до него) — у каждого дышащего свой таймер. */
  private readonly timers = new WeakMap<object, number>();
  /** Накопитель клубов пара от тела (дробная часть переходит в следующий кадр). */
  private bodyAcc = 0;

  constructor(scene: THREE.Scene, private readonly lowSpec: boolean) {
    this.cap = lowSpec ? CAP_LOW : CAP;
    const base = new THREE.PlaneGeometry(1, 1);
    const geo = new THREE.InstancedBufferGeometry();
    geo.index = base.index;
    geo.setAttribute('position', base.attributes.position);
    const mk = (fill: number) => {
      const a = new THREE.InstancedBufferAttribute(new Float32Array(this.cap * 4).fill(fill), 4);
      a.setUsage(THREE.DynamicDrawUsage);
      return a;
    };
    this.aP = mk(0);
    this.aV = mk(1);
    this.aS = mk(0);
    for (let i = 0; i < this.cap; i++) this.aP.setW(i, -1e6); // все клубы «давно растаяли»
    geo.setAttribute('aP', this.aP);
    geo.setAttribute('aV', this.aV);
    geo.setAttribute('aS', this.aS);
    geo.instanceCount = this.cap;

    this.mat = new THREE.ShaderMaterial({
      name: 'Vapor',
      uniforms: {
        ...THREE.UniformsUtils.merge([
          THREE.UniformsLib.fog,
          {
            tPuff: { value: null },
            uTime: { value: 0 },
            uColor: { value: new THREE.Color(0.9, 0.92, 0.96) },
          },
        ]),
        // общие с деревьями и паром бассейнов — обновляет updateWind (по ссылке)
        ...WIND.uniforms,
        ...SKY_LIGHT.uniforms, // свет неба ночью (Night.ts, по ссылке)
      },
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      fog: true,
    });
    this.mat.uniforms.tPuff.value = puffAtlas();

    this.mesh = new THREE.Mesh(geo, this.mat);
    this.mesh.frustumCulled = false; // клубы двигает шейдер — рамка геометрии не годится
    this.mesh.layers.set(MAIN_ONLY_LAYER); // в отражении воды не рисуем
    this.mesh.renderOrder = 3; // после пара бассейнов: дыхание обычно ближе к камере
    scene.add(this.mesh);
  }

  update(dt: number): void {
    this.time += dt;
    this.mat.uniforms.uTime.value = this.time;
    if (this.dirty) {
      this.aP.needsUpdate = true;
      this.aV.needsUpdate = true;
      this.aS.needsUpdate = true;
      this.dirty = false;
    }
  }

  /**
   * Пора выдыхать? who — ключ таймера (герой, зомби); fast — бежит или бьёт, дышит чаще.
   * Первый выдох — в случайный момент, чтобы толпа не дышала хором.
   */
  due(who: object, dt: number, fast: boolean): boolean {
    let t = this.timers.get(who) ?? Math.random() * 2.5;
    if (fast && t > 1.45) t = 0.3 + Math.random() * 0.6; // перешёл на бег — дыхание сразу чаще
    t -= dt;
    const now = t <= 0;
    if (now) t = fast ? 0.9 + Math.random() * 0.55 : 2.2 + Math.random() * 1.6;
    this.timers.set(who, t);
    return now;
  }

  /** Выдохнуть в ближайший кадр (герой отпустил задержку дыхания в оптике). */
  hurry(who: object): void {
    this.timers.set(who, 0.05);
  }

  /**
   * Выдох: 2–3 клубка из рта mouth в сторону fwd (горизонтальный единичный), carry —
   * скорость самого персонажа (клуб её подхватывает и отстаёт), k — сила (бег, после
   * задержки дыхания — больше).
   */
  exhale(mouth: THREE.Vector3, fwd: THREE.Vector3, carry: THREE.Vector3, k = 1): void {
    const n = this.lowSpec ? 2 : 3;
    for (let i = 0; i < n; i++) {
      const delay = i * 0.12 + Math.random() * 0.03;
      const sp = (0.55 + Math.random() * 0.3) * (0.8 + 0.2 * k) * (1 - i * 0.18);
      this.put(
        // рот через delay секунд: персонаж за это время прошёл дальше
        mouth.x + carry.x * delay, mouth.y + carry.y * delay, mouth.z + carry.z * delay,
        this.time + delay,
        carry.x * 0.75 + fwd.x * sp + (Math.random() - 0.5) * 0.08,
        carry.y * 0.75 - 0.12 + (Math.random() - 0.5) * 0.05,
        carry.z * 0.75 + fwd.z * sp + (Math.random() - 0.5) * 0.08,
        (1.1 + Math.random() * 0.5) * (0.85 + 0.15 * k),
        0.05 + Math.random() * 0.03,
        (0.32 + Math.random() * 0.14) * (0.85 + 0.15 * k),
        (0.62 + Math.random() * 0.1) * Math.min(1.25, 0.75 + 0.25 * k),
        0.08 + Math.random() * 0.05
      );
    }
  }

  /**
   * Пар от тела после горячей воды: k — сила 0…1 (сразу после выхода — 1, к 20-й секунде
   * сходит на нет), feet — ноги, carry — скорость героя. Клубы — по поверхности тела,
   * чаще с плеч и головы, поднимаются и отстают от идущего.
   */
  bodySteam(dt: number, feet: THREE.Vector3, carry: THREE.Vector3, k: number): void {
    if (k <= 0) return;
    this.bodyAcc += dt * (this.lowSpec ? 12 : 26) * Math.min(1, 0.25 + 0.75 * k);
    while (this.bodyAcc >= 1) {
      this.bodyAcc -= 1;
      const h = 0.45 + Math.pow(Math.random(), 0.55) * 1.3; // к плечам и голове гуще
      const a = Math.random() * Math.PI * 2;
      const r = h > 1.55 ? 0.1 : 0.16 + Math.random() * 0.06;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      this.put(
        feet.x + ca * r, feet.y + h, feet.z + sa * r,
        this.time + Math.random() * dt,
        carry.x * 0.4 + ca * 0.1, 0.3 + Math.random() * 0.2, carry.z * 0.4 + sa * 0.1,
        1.2 + Math.random() * 0.8,
        0.07,
        0.3 + Math.random() * 0.2,
        (0.22 + Math.random() * 0.08) * (0.3 + 0.7 * k),
        0.22 + Math.random() * 0.1
      );
    }
  }

  clear(): void {
    for (let i = 0; i < this.cap; i++) this.aP.setW(i, -1e6);
    this.bodyAcc = 0;
    this.dirty = true;
  }

  private put(
    x: number, y: number, z: number, born: number,
    vx: number, vy: number, vz: number, life: number,
    s0: number, s1: number, opacity: number, rise: number
  ): void {
    const i = this.next;
    this.next = (i + 1) % this.cap;
    this.aP.setXYZW(i, x, y, z, born);
    this.aV.setXYZW(i, vx, vy, vz, life);
    this.aS.setXYZW(i, s0, s1, opacity, rise);
    this.dirty = true;
  }
}
