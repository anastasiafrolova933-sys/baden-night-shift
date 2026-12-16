import * as THREE from 'three';
import { WIND, WIND_GLSL } from './Wind';
import { LAMP_GLSL, LAMP_UNIFORMS } from './SceneLight';
import { SKY_LIGHT } from './SkyLight';

// Пар над термальной водой: декабрьский вечер, вода тёплая — над зеркалом стелется
// дымка и поднимается клочьями. Частицы считает видеокарта (вершинный шейдер по
// времени), процессор каждый кадр трогает только один uniform.
//
// Ветер (с 05.12.2026, Wind.ts): клубы сносит в одну сторону с порывами. У воды воздух
// почти стоит, выше дует сильнее — снос растёт с возрастом клуба (он поднимается).
//
// Каждый «клуб» — плоскость, повёрнутая к камере. Рождается у воды прозрачным,
// растёт, поднимается, сносится ветром и тает. У самой воды альфа гаснет, поэтому
// плоскости не дают жёсткого среза на зеркале и бортиках; у камеры — тоже, чтобы
// пар не залеплял обзор, когда герой заходит в бассейн.

/** Зеркало воды: центр, размеры, скругление углов и поворот (как у PoolSpec). */
export interface SteamArea { swimOut?: boolean; base?: number; x: number; z: number; w: number; d: number; radius?: number; rot?: number; }

/** Точка над водой (отступ 0,5 м от края, углы скруглены как у чаши)? lx, lz — в осях чаши. */
function overWater(ar: SteamArea, lx: number, lz: number): boolean {
  const r = ar.radius ?? 0;
  const qx = Math.abs(lx) - (ar.w / 2 - 0.5 - r);
  const qz = Math.abs(lz) - (ar.d / 2 - 0.5 - r);
  return qx <= 0 || qz <= 0 || Math.hypot(qx, qz) <= r;
}

const vertexShader = /* glsl */ `
  uniform float time;
  uniform float waterY;
  ${LAMP_GLSL}
  ${WIND_GLSL}
  attribute float aBase;
  attribute float aShelter;
  attribute float aLow;
  varying float vWarm;
  varying vec3 vSteamLight;
  attribute vec4 aSpawn;   // x, z, фаза 0..1, размер
  attribute vec4 aSeed;    // жизнь (с), скорость подъёма, завихрение, случайное 0..1
  varying vec2 vUv;
  varying float vAlpha;
  varying float vWorldY;
  #include <common>
  #include <fog_pars_vertex>
  void main() {
    float life = aSeed.x;
    float age = fract(time / life + aSpawn.z);
    float rnd = aSeed.w;
    // Низкий туман медленно стелется, верхние клубы поднимаются и
    // сильнее подхватываются ветром. Число частиц и проходов не меняется.
    float bottom = mix(.29,.16,aLow);
    vec3 c = vec3(aSpawn.x, waterY + aBase + bottom + age * aSeed.y * life, aSpawn.y);
    float t = age * life;
    c.xz += uWindDir * (1.-.86*aShelter) * mix(1.,.55,aLow) * (uWindSpeed * 0.6 * (0.5 + 0.5 * age)
          * (windTravelAt(aSpawn.xy, time) - windTravelAt(aSpawn.xy, time - t)));
    c.xz += vec2(sin(time * 0.31 + rnd * 6.28), cos(time * 0.27 + rnd * 5.1)) * aSeed.z * age;
    float size = aSpawn.w * (0.75 + age * 1.5) * (1.0-.31*aShelter);
    vWarm = aShelter * smoothstep(.2, 1.65, c.y-waterY-aBase);

    vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
    vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
    float a = rnd * 6.28 + time * 0.06 * (rnd - 0.5);
    vec2 q = mat2(cos(a), sin(a), -sin(a), cos(a)) * position.xy;
    // Сжимаем по вертикали мира. При взгляде сверху нижний слой
    // занимает площадь зеркала, вместо тонкой полоски поперёк экрана.
    vec3 sheet = (right*q.x + up*q.y)*size;
    sheet.y *= mix(1.,.29,aLow);
    vec3 wp = c + sheet;

    // одна из четырёх форм клуба в атласе 2×2
    // Считаем освещение на четырёх вершинах клуба. По краям смещаем точку
    // к центру, чтобы тёплый отсвет оставался внутри мягкого контура пара.
    vSteamLight = vec3(0.);
    vec3 fogPoint = mix(c, wp, .36);
    vec3 toEye = normalize(cameraPosition - fogPoint + vec3(.0001));
    for (int i = 0; i < SL_MAX; i++) {
      if (i >= slCount) break;
      vec3 beam = slLamps[i].pos.xyz - fogPoint;
      float d2 = dot(beam, beam);
      float radius = min(8., slLamps[i].pos.w);
      float fade = max(0., 1. - d2 / max(.01, radius * radius));
      float phase = max(0., -dot(beam, toEye) * inversesqrt(d2 + .05));
      vSteamLight += slLamps[i].col * (fade * fade * (.7 + phase * phase) / (d2 + 2.25));
    }
    vSteamLight /= vec3(2.6) + vSteamLight;

    float cell = floor(rnd * 3.999);
    vUv = (position.xy + 0.5) * 0.5 + vec2(mod(cell, 2.0), floor(cell / 2.0)) * 0.5;
    vWorldY = wp.y - aBase;
    float camDist = distance(c, cameraPosition);
    float thickness = mix(.76,1.56,aLow)*(1.-.21*aShelter);
    vAlpha = smoothstep(0.0, 0.22, age) * (1.0 - smoothstep(0.45, 1.0, age))
           * thickness * smoothstep(1.45, 4.85, camDist);

    vec4 mvPosition = viewMatrix * vec4(wp, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D tPuff;
  uniform vec3 steamColor;
  uniform vec3 glowTint;
  uniform float opacity;
  uniform float waterY;
  uniform float uSkyLight;
  varying float vWarm;
  varying vec3 vSteamLight;
  varying vec2 vUv;
  varying float vAlpha;
  varying float vWorldY;
  #include <common>
  #include <fog_pars_fragment>
  void main() {
    float shape = texture2D(tPuff, vUv).a;
    float nearWater = smoothstep(waterY + .025, waterY + .42, vWorldY);
    float nearEye = smoothstep(1.,3.2,1./gl_FragCoord.w);
    float a = shape * vAlpha * opacity * nearWater * nearEye;
    if (a < 0.002) discard;
    // низ клубов подсвечен бирюзой из воды (фонари в чаше горят и ночью), верх — светом неба
    vec3 col = mix(glowTint * (0.45 + 0.55 * uSkyLight), steamColor * uSkyLight, smoothstep(waterY + 0.2, waterY + 1.6, vWorldY));
    col = mix(col,vec3(.93,.73,.53),.38*vWarm);
    col += vSteamLight * (.70 - .27 * uSkyLight);
    gl_FragColor = vec4(col, a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;

export class Steam {
  readonly mesh: THREE.Mesh;
  private readonly mat: THREE.ShaderMaterial;

  constructor(areas: SteamArea[], waterY: number, lowSpec: boolean) {
    const base = new THREE.PlaneGeometry(1, 1);
    const geo = new THREE.InstancedBufferGeometry();
    geo.index = base.index;
    geo.setAttribute('position', base.attributes.position);

    let s = 20261203;
    const rnd = () => {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    };
    const density = lowSpec ? 0.3 : 0.6; // клубов на м² зеркала
    const levels: number[] = [], shelter: number[] = [], low: number[] = [];
    const spawn: number[] = [];
    const seed: number[] = [];
    for (const ar of areas) {
      const n = Math.max(6, Math.round(ar.w * ar.d * density * (ar.swimOut ? 2.4 : 1)));
      for (let i = 0; i < n; i++) {
        let lx = 0;
        let lz = 0;
        for (let tries = 0; tries < 12; tries++) {
          lx = (rnd() - 0.5) * (ar.w - 1);
          lz = (rnd() - 0.5) * (ar.d - 1);
          if (overWater(ar, lx, lz)) break;
        }
        const c = Math.cos(ar.rot ?? 0);
        const s = Math.sin(ar.rot ?? 0);
        levels.push(ar.base ?? 0);
        // Keep the outside end windy. Under the lintel smaller clouds turn in the warm air.
        shelter.push(ar.swimOut ? THREE.MathUtils.smoothstep(ar.w/2-lx,0,ar.w*.7) : 0);
        spawn.push(ar.x + lx * c - lz * s, ar.z + lx * s + lz * c, rnd(), 1.3 + rnd() * 1.5);
        // Доли заданы на каждую чашу, в том числе маленькую. У низкого
        // слоя центр не поднимается выше 60 см даже к концу жизни.
        const near = i%5===0 || i%5===3;
        low.push(near ? 1 : 0);
        const life = 7 + rnd()*6;
        const rise = near ? (.23+.2*rnd())/life : .135+.135*rnd();
        seed.push(life, rise, .25+rnd()*.5, rnd());
      }
    }
    geo.setAttribute('aLow', new THREE.InstancedBufferAttribute(new Float32Array(low), 1));
    geo.setAttribute('aShelter', new THREE.InstancedBufferAttribute(new Float32Array(shelter), 1));
    geo.setAttribute('aBase', new THREE.InstancedBufferAttribute(new Float32Array(levels), 1));
    geo.setAttribute('aSpawn', new THREE.InstancedBufferAttribute(new Float32Array(spawn), 4));
    geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(new Float32Array(seed), 4));
    geo.instanceCount = spawn.length / 4;

    this.mat = new THREE.ShaderMaterial({
      name: 'Steam',
      uniforms: {
        ...THREE.UniformsUtils.merge([
          THREE.UniformsLib.fog,
          {
            tPuff: { value: null },
            time: { value: 0 },
            waterY: { value: waterY },
            steamColor: { value: new THREE.Color(0.74, 0.78, 0.86) },
            glowTint: { value: new THREE.Color(0.45, 0.78, 0.84) },
            opacity: { value: 0.2 },
          },
        ]),
        ...LAMP_UNIFORMS,
        ...WIND.uniforms, // общий ветер (по ссылке — обновляет updateWind)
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
    this.mesh.renderOrder = 2;
  }

  update(time: number): void {
    this.mat.uniforms.time.value = time;
  }
}

let sharedPuffs: THREE.CanvasTexture | null = null;

/** Общий атлас клубов (пар бассейнов, пар изо рта и от тела) — рисуется один раз. */
export function puffAtlas(): THREE.CanvasTexture {
  sharedPuffs ??= makePuffAtlas();
  return sharedPuffs;
}

/** Атлас 2×2 из четырёх рваных «клубов» (альфа), края ячеек строго прозрачные. */
function makePuffAtlas(): THREE.CanvasTexture {
  const S = 128;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = S * 2;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(S * 2, S * 2);

  const hash = (x: number, y: number, k: number) => {
    let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(k, 2147483647);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  };
  const noise = (x: number, y: number, k: number) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const fx = x - xi;
    const fy = y - yi;
    const ux = fx * fx * (3 - 2 * fx);
    const uy = fy * fy * (3 - 2 * fy);
    const a = hash(xi, yi, k);
    const b = hash(xi + 1, yi, k);
    const c = hash(xi, yi + 1, k);
    const d = hash(xi + 1, yi + 1, k);
    return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
  };
  const fbm = (x: number, y: number, k: number) => {
    let v = 0;
    let amp = 0.5;
    for (let o = 0; o < 4; o++) {
      v += noise(x, y, k + o * 17) * amp;
      x *= 2.03;
      y *= 2.03;
      amp *= 0.5;
    }
    return v / 0.9375;
  };
  const sstep = (e0: number, e1: number, x: number) => {
    const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  };

  for (let cell = 0; cell < 4; cell++) {
    const ox = (cell % 2) * S;
    const oy = Math.floor(cell / 2) * S;
    for (let y = 0; y < S; y++) {
      for (let x = 0; x < S; x++) {
        const u = ((x + 0.5) / S) * 2 - 1;
        const v = ((y + 0.5) / S) * 2 - 1;
        const r = Math.hypot(u, v);
        const n = fbm(u * 2.3 + cell * 3.1, v * 2.3 - cell * 1.7, cell + 1);
        let a = sstep(1.0, 0.2, r + (n - 0.5) * 0.75) * (0.45 + 0.55 * n);
        a *= sstep(1.0, 0.82, r); // к краю ячейки — ноль, иначе соседи «протекут» в мипмапах
        const i = ((oy + y) * S * 2 + ox + x) * 4;
        img.data[i] = 255;
        img.data[i + 1] = 255;
        img.data[i + 2] = 255;
        img.data[i + 3] = Math.round(Math.min(1, a) * 255);
      }
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  return tex;
}
