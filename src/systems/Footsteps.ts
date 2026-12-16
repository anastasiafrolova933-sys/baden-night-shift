import * as THREE from 'three';
import type { Effects } from '../core/Effects';
import type { Sound } from '../core/Sound';
import type { Level } from '../world/Level';
import type { SurfaceMap } from '../world/SurfaceMap';
import { MAIN_ONLY_LAYER } from '../world/layers';

// Шаги и следы (с 05.12.2026). Шаг — по пройденному пути (длина шага растёт со скоростью),
// звук — по покрытию под ногой (SurfaceMap): снег хрустит, плитка цокает, дерево глухо
// стучит, металл звякает, в воде хлюпает (и брызги). На снегу остаются следы — один
// InstancedMesh, тают за PRINT_LIFE с (затухание в шейдере по времени появления).
// У героя — ботинок с протектором, у зомби («гости терм») — босые ступни.
// Шаги зомби слышно в радиусе HEAR м (не больше трёх звуков за кадр), следы — в PRINT_R м.
//
// След не «закрашивает» снег, а модулирует его (смешивание 2× умножением: 0,5 — без
// изменений, темнее — вмятина, светлее — отжатый валик по краю): так отпечаток
// одинаково читается и на солнце, и в тени, и не светится в сумерках.

const PRINT_LIFE = 65;
const THIN_LIFE = 41;
const CAP = 480;
const HEAR = 14;
const PRINT_R = 32;
/** Половина ширины колеи: правая нога — справа от линии хода. */
const GAIT = 0.11;
/** Плоскость следа, м (ячейка атласа 64 × 128 — та же пропорция 1 : 2). */
const PLANE_W = 0.22;
const PLANE_L = 0.44;

interface Track { x: number; z: number; dist: number; foot: number; }

/** Герой для шагов: позиция, стоит ли на земле (не прыжок и не плывёт), бежит ли. */
export interface HeroStep { pos: THREE.Vector3; grounded: boolean; run: boolean; }

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _p = new THREE.Vector3();
const _s = new THREE.Vector3();
const _y = new THREE.Vector3(0, 1, 0);
const _slope = new THREE.Quaternion();
const _normal = new THREE.Vector3();

export class Footsteps {
  private tracks = new WeakMap<THREE.Vector3, Track>();
  private readonly mesh: THREE.InstancedMesh;
  private readonly born: Float32Array;
  private readonly bornAttr: THREE.InstancedBufferAttribute;
  /** 0 — ботинок героя, 1 — босая ступня зомби (ячейка атласа), +2 на настиле. */
  private readonly kind: Float32Array;
  private readonly kindAttr: THREE.InstancedBufferAttribute;
  private readonly uTime = { value: 0 };
  private next = 0;
  private time = 0;
  private budget = 0;
  private dirty = false;
  private readonly tmp = new THREE.Vector3();
  /** Где ступня зомби — шаг звучит с той стороны (объёмный звук). */
  private readonly stepAt = new THREE.Vector3();
  /** Шаг в воде: круги (их рисует Ripples, если подключены). */
  onWaterStep: ((x: number, z: number, k: number) => void) | null = null;
  /**
   * Брызги шага в воде: n капель из точки, power — сила (с 07.12.2026 их рисует Wading — все
   * капли одной отрисовкой; не подключено — частицы Effects, по мешу на каплю).
   */
  onWaterSpray: ((x: number, y: number, z: number, n: number, power: number) => void) | null = null;

  constructor(scene: THREE.Scene, private level: Level, private surface: SurfaceMap, private sound: Sound, private effects: Effects) {
    // след лежит на земле, носок — к −Z (поворот по ходу движения в print());
    // вмятина шире подошвы: снег проседает и вокруг
    const geo = new THREE.PlaneGeometry(PLANE_W, PLANE_L).rotateX(-Math.PI / 2);
    this.born = new Float32Array(CAP).fill(-1e4);
    this.bornAttr = new THREE.InstancedBufferAttribute(this.born, 1);
    this.bornAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('aBorn', this.bornAttr);
    this.kind = new Float32Array(CAP);
    this.kindAttr = new THREE.InstancedBufferAttribute(this.kind, 1);
    this.kindAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('aKind', this.kindAttr);
    const mat = new THREE.MeshBasicMaterial({
      map: printAtlas(), transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      // результат = 2 · след · снег: 0,5 — без изменений
      blending: THREE.CustomBlending, blendEquation: THREE.AddEquation,
      blendSrc: THREE.DstColorFactor, blendDst: THREE.SrcColorFactor,
    });
    // направление на солнце — от солнечного света уровня (тени): по нему светотень вмятины
    const sun = new THREE.Vector3(0.58, 0.74, 0.35);
    scene.traverse((o) => {
      const l = o as THREE.DirectionalLight;
      if (l.isDirectionalLight && l.castShadow) sun.subVectors(l.position, l.target.position).normalize();
    });
    mat.onBeforeCompile = (sh) => {
      sh.uniforms.uTime = this.uTime;
      sh.uniforms.uSun = { value: sun };
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', `#include <common>
          attribute float aBorn;
          attribute float aKind;
          uniform float uTime;
          uniform vec3 uSun;
          varying float vFade, vFill;
          varying vec2 vSun;`)
        .replace('#include <uv_vertex>', '#include <uv_vertex>\n#ifdef USE_MAP\nvMapUv.x = (vMapUv.x + mod(aKind, 2.)) * 0.5;\n#endif')
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          float thin = step(1.5, aKind);
          float life = mix(${PRINT_LIFE.toFixed(1)}, ${THIN_LIFE.toFixed(1)}, thin);
          float age = clamp((uTime - aBorn) / life, 0., 1.);
          vFade = (1. - smoothstep(.54, 1., age)) * mix(1., .57, thin);
          vFill = smoothstep(.035, .88, age);
          if (vFade == 0.) transformed = vec3(0.);
          #ifdef USE_INSTANCING
            // солнце в осях следа: u — поперёк (у левой ноги зеркально), v — к носку
            vec3 axU = mat3(instanceMatrix) * vec3(1.0, 0.0, 0.0);
            vec3 axV = mat3(instanceMatrix) * vec3(0.0, 0.0, -1.0);
            vSun = vec2(dot(uSun.xz, axU.xz) / max(.01, dot(axU.xz, axU.xz)), dot(uSun.xz, axV.xz) / max(.01, dot(axV.xz, axV.xz)));
          #else
            vSun = vec2(0.0);
          #endif`);
      // Свой итог вместо цвета MeshBasic: глубина вмятины — альфа атласа, протектор — его
      // цвет. Затенение: дно темнее (меньше неба), склон к солнцу светлее, от солнца — в тени
      // (разность глубины вдоль солнца), тень синеватая. Выход — множитель «2×» (0,5 — нет следа).
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying float vFade, vFill;\nvarying vec2 vSun;')
        .replace('#include <fog_fragment>', '')
        .replace('#include <dithering_fragment>', `#include <dithering_fragment>
          vec4 tp = texture2D(map, vMapUv);
          // Сначала заметает протектор и мелкие бороздки, потом саму лунку.
          float dep = tp.a * (1. - vFill * (.73 - .27 * tp.a));
          tp.rgb = mix(tp.rgb, vec3(1.), smoothstep(.0, .74, vFill));
          // сдвиг ~1,4 см вдоль солнца в координатах ячейки (ширина ${PLANE_W} м, длина ${PLANE_L} м; u атласа — половина)
          vec2 o = vec2(vSun.x * ${(0.014 / PLANE_W * 0.5).toFixed(4)}, vSun.y * ${(0.014 / PLANE_L).toFixed(4)});
          float rel = texture2D(map, vMapUv + o).a - texture2D(map, vMapUv - o).a;
          float light = (1.0 - 0.42 * dep) * (1.0 + (0.7 - .56 * vFill) * rel);
          vec3 col = vec3(light) * mix(vec3(1.0), tp.rgb, dep);
          col *= mix(vec3(1.0), vec3(0.86, 0.92, 1.07), clamp((1.0 - light) * 3.0, 0.0, 1.0));
          float k = vFade * smoothstep(0.0, 0.06, dep + abs(rel));
          #ifdef USE_FOG
            k *= 1.0 - smoothstep(fogNear, fogFar, vFogDepth); // вдали тает в дымке вместе со снегом
          #endif
          gl_FragColor = vec4(mix(vec3(0.5), clamp(0.5 * col, 0.0, 1.0), k), 1.0);`);
    };
    this.mesh = new THREE.InstancedMesh(geo, mat, CAP);
    this.mesh.count = 0;
    this.mesh.frustumCulled = false;
    this.mesh.layers.set(MAIN_ONLY_LAYER); // в отражении воды следов не видно — не рисуем
    this.mesh.renderOrder = 1;
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    scene.add(this.mesh);
  }

  /**
   * hero — живой герой (null — погиб: его шагов нет); listener — где «уши» (позиция героя
   * и после гибели: зомби, бредущие к телу, слышно и видно по дистанции, а не все разом).
   */
  update(dt: number, hero: HeroStep | null, zombies: ReadonlyArray<THREE.Vector3>, listener: THREE.Vector3): void {
    this.time += dt;
    this.uTime.value = this.time;
    this.budget = 3;
    if (hero) this.step(hero.pos, dt, true, hero.grounded, hero.run, hero.pos);
    for (const z of zombies) this.step(z, dt, false, true, false, listener);
    if (this.dirty) {
      this.mesh.instanceMatrix.needsUpdate = true;
      this.bornAttr.needsUpdate = true;
      this.kindAttr.needsUpdate = true;
      this.dirty = false;
    }
  }

  clear(): void {
    this.mesh.count = 0;
    this.next = this.time = this.uTime.value = 0;
    this.tracks = new WeakMap();
    this.dirty = false;
  }

  private step(p: THREE.Vector3, dt: number, hero: boolean, grounded: boolean, run: boolean, ear: THREE.Vector3): void {
    let t = this.tracks.get(p);
    if (!t) {
      this.tracks.set(p, { x: p.x, z: p.z, dist: 0, foot: 0 });
      return;
    }
    const dx = p.x - t.x;
    const dz = p.z - t.z;
    t.x = p.x;
    t.z = p.z;
    const d = Math.hypot(dx, dz);
    if (d > 1.5 || !grounded) { t.dist = 0; return; } // телепорт, прыжок, плывёт
    const v = d / Math.max(dt, 1e-3);
    if (v < 0.25) return; // стоит или толкается на месте
    t.dist += d;
    const stride = 0.55 + 0.11 * Math.min(v, 6); // ~0,7 м шагом, ~1,1 м бегом
    if (t.dist < stride) return;
    t.dist -= stride;
    t.foot ^= 1; // 0 — правая, 1 — левая
    const nx = dx / d;
    const nz = dz / d;
    const side = t.foot ? -GAIT : GAIT; // вправо от хода: (−nz, nx)
    const fx = p.x - nz * side;
    const fz = p.z + nx * side;
    const g = this.surface.at(fx, fz, p.y);
    const dist = hero ? 0 : Math.hypot(p.x - ear.x, p.z - ear.z);
    if (hero) this.sound.footstep(g, run ? 0.5 : 0.36, run);
    else if (dist < HEAR && this.budget-- > 0) this.sound.footstep(g, 0.42 * (1 - dist / HEAR), false, this.stepAt.set(fx, p.y + 0.05, fz));
    if (g === 'water') {
      // брызги и круг — у героя и у ближних зомби (дальше 32 м капли меньше пикселя)
      if (hero || dist < PRINT_R) {
        const wy = this.level.waterYAt(fx, fz);
        if (this.onWaterSpray) this.onWaterSpray(fx, wy + 0.02, fz, 3, run ? 0.8 : 0.6);
        else this.effects.burst(this.tmp.set(fx, wy + 0.02, fz), 0x9fe8f2, { count: 3, speed: 0.6, size: 0.02, up: 1.2, ttl: 0.35 });
        this.onWaterStep?.(fx, fz, run ? 1.0 : 0.75);
      }
    } else if ((hero || dist < PRINT_R) && (g === 'snow' || ((g === 'wood' || g === 'stone') && this.surface.hasPowder(fx, fz, p.y)))) {
      this.print(fx, fz, p.y, Math.atan2(-nx, -nz), t.foot, hero ? 0 : 1, g !== 'snow');
    }
  }

  private print(x: number, z: number, y: number, yaw: number, foot: number, kind: number, deck: boolean): void {
    const surface = this.surface.topAt(x, z, y);
    // На плитке плоскость пола чуть выше физической поверхности.
    const gy = Number.isFinite(surface) && (!deck || Math.abs(surface-y) < .065)
      ? surface : deck ? this.level.groundHeightAt(x, z, y + .04) : this.level.baseHeightAt(x, z);
    if (Math.abs(gy - y) > .27) return;
    _q.setFromAxisAngle(_y, yaw + (Math.random() - 0.5) * 0.12);
    // След повторяет касательную к склону, а на досках остаётся горизонтальным.
    if (!deck && !Number.isFinite(surface)) {
      const h = (a: number, b: number) => this.level.baseHeightAt(x+a, z+b);
      _normal.set(h(-.1,0) - h(.1,0), .2, h(0,-.1) - h(0,.1)).normalize();
      if (_normal.y < .64) return;
      _q.premultiply(_slope.setFromUnitVectors(_y, _normal));
    }
    // в атласе нарисована правая нога; левая — зеркально
    _m.compose(_p.set(x, gy + (deck ? .004 : .015), z), _q, _s.set(foot ? -1 : 1, 1, 1));
    const i = this.next;
    this.next = (i + 1) % CAP;
    if (this.mesh.count < CAP) this.mesh.count++;
    this.mesh.setMatrixAt(i, _m);
    this.born[i] = this.time;
    this.kind[i] = kind + (deck ? 2 : 0);
    this.dirty = true;
  }
}

/**
 * Атлас следов 2 × (64 × 128) = плоскость 0,2 × 0,4 м, носок вверху, правая нога
 * (большой палец слева): ячейка 0 — ботинок с протектором, ячейка 1 — босая ступня.
 * Альфа — глубина вмятины (мягкие стенки, неглубокая просадка вокруг), цвет — только
 * рисунок дна (протектор темнее); светотень считает шейдер. Края ячеек прозрачные —
 * соседняя ячейка не протекает в мипмапах.
 */
function printAtlas(): THREE.CanvasTexture {
  const W = 64;
  const H = 128;
  const c = document.createElement('canvas');
  c.width = W * 2;
  c.height = H;
  const x = c.getContext('2d')!;

  // контуры — одним путём из нескольких фигур (все по часовой: при заливке объединяются)
  const ell = (cx: number, cy: number, rx: number, ry: number) => {
    x.moveTo(cx + rx, cy);
    x.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  };
  // ботинок ~0,30 × 0,11 м: носок и плюсна, каблук, перемычка
  const boot = (g: number) => {
    ell(32, 40, 17 + g, 24 + g);
    ell(32, 96, 13 + g, 16 + g);
    x.moveTo(21 - g, 56);
    x.lineTo(45 + g, 56);
    x.lineTo(44 + g, 92);
    x.lineTo(23 - g, 92);
    x.closePath();
  };
  // босая ступня ~0,28 × 0,10 м: плюсна, узкая пятка, внешний край стопы, пальцы (большой — слева)
  const bare = (g: number) => {
    ell(W + 33, 46, 14 + g, 14 + g);
    ell(W + 31, 100, 10 + g, 13 + g);
    x.moveTo(W + 36 - g * 0.5, 50);
    x.lineTo(W + 46 + g, 52);
    x.lineTo(W + 41 + g, 100);
    x.lineTo(W + 30 - g * 0.5, 96);
    x.closePath();
    for (const [tx, ty, rx, ry] of [[22, 24, 6, 7.5], [31, 20, 4.2, 5.2], [38, 22, 3.8, 4.6], [44, 26, 3.4, 4.1], [49, 31, 3, 3.5]]) {
      ell(W + tx, ty, rx + g * 0.6, ry + g * 0.6);
    }
  };
  const fill = (shape: (g: number) => void, g: number, alpha: number, blur: number) => {
    x.filter = `blur(${blur}px)`;
    x.fillStyle = `rgba(255,255,255,${alpha})`;
    x.beginPath();
    shape(g);
    x.fill();
  };

  for (const shape of [boot, bare]) {
    fill(shape, 6, 0.28, 5);  // снег просел и вокруг подошвы
    fill(shape, 0, 0.95, 3);  // вмятина с мягкими стенками
  }
  // протектор ботинка — тёмные поперечные борозды на дне (альфа-глубина не меняется)
  x.filter = 'none';
  x.save();
  x.beginPath();
  boot(-2);
  x.clip();
  x.globalCompositeOperation = 'source-atop';
  x.fillStyle = 'rgba(120,120,120,0.85)';
  for (let yy = 17; yy < 112; yy += 8) {
    for (const sign of [-1,1]) {
      x.save();
      x.translate(32+sign*3,yy);
      x.rotate(sign * (yy < 70 ? -.39 : .39));
      x.fillRect(sign<0 ? -9 : 0,-1.7,9,3.4);
      x.restore();
      x.fillRect(sign<0 ? 13 : 44,yy-3,7,5);
    }
  }
  x.restore();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.NoColorSpace; // данные (глубина и рисунок), а не цвет
  tex.anisotropy = 4;
  return tex;
}
