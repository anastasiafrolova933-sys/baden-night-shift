import * as THREE from 'three';
import { BATH_REFLECTION_LAYER } from './layers';
import { basinId, MAX_WAVES, PoolMotion, WAVE_GLSL } from './PoolMotion';
import type { BathFinish } from './BathFinish';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Вода термальных бассейнов. Один меш на все бассейны (они на одной высоте),
// поэтому отражение — один дополнительный проход рендера (Reflector), а не по проходу
// на бассейн. На телефонах прохода нет: отражается только небо по формуле.
//
// Внутренность чаши нарисована в шейдере: луч от камеры преломляется на поверхности,
// упирается в стенку или дно воображаемой чаши — там плитка, каустика и подводные
// фонари, а толща воды по пути гасит красный канал (бирюза глубже, светлее у бортика).

export interface PoolSpec {
  /** Partly sheltered swim-out channel, with warm light under the canopy. */
  swimOut?: boolean;
  /** Отметка площадки, на которой стоит чаша. */
  base?: number;
  x: number; z: number;   // центр зеркала воды
  w: number; d: number;   // размер зеркала воды по X и Z
  depth: number;          // глубина чаши, м
  radius: number;         // скругление углов чаши, м (как на фото — чаша без острых углов)
  /**
   * Сторона чаши без стенки на участке [from, to] — там вода продолжается в соседнюю
   * чашу (канал выплыва переходит в большой бассейн). Сторона: w/e — x min/max,
   * n/s — z min/max; from/to — координаты вдоль этой стороны.
   */
  open?: { side: 'w' | 'e' | 'n' | 's'; from: number; to: number };
  /**
   * Поворот чаши вокруг вертикали, рад: локальная ось x (ширина w) смотрит в мировое
   * направление (cos rot, sin rot) по (x, z). Нужен для косых залов банного комплекса.
   */
  rot?: number;
  /**
   * Свой оттенок воды: 'sea' — морской бассейн БК (на фото оливково-зелёный: другая плитка,
   * поглощение и рассеяние в толще, зеленоватый свет подводных фонарей). Без tint — бирюза.
   */
  tint?: 'sea' | 'poolbar';
}

/** Прямоугольник со скруглёнными углами в плоскости XY (для Shape/Path). */
export function roundedRectPath<T extends THREE.Path>(p: T, cx: number, cy: number, w: number, h: number, r: number): T {
  const x0 = cx - w / 2;
  const x1 = cx + w / 2;
  const y0 = cy - h / 2;
  const y1 = cy + h / 2;
  p.moveTo(x0 + r, y0);
  p.lineTo(x1 - r, y0);
  p.absarc(x1 - r, y0 + r, r, -Math.PI / 2, 0, false);
  p.lineTo(x1, y1 - r);
  p.absarc(x1 - r, y1 - r, r, 0, Math.PI / 2, false);
  p.lineTo(x0 + r, y1);
  p.absarc(x0 + r, y1 - r, r, Math.PI / 2, Math.PI, false);
  p.lineTo(x0, y0 + r);
  p.absarc(x0 + r, y0 + r, r, Math.PI, Math.PI * 1.5, false);
  return p;
}

/**
 * Бортик-кольцо вокруг скруглённой чаши: камень шириной width и высотой height,
 * со скруглённой фаской. Мировые координаты (центр чаши cx, cz).
 */
export function roundedRimGeometry(cx: number, cz: number, w: number, d: number, r: number, width: number, height: number): THREE.BufferGeometry {
  // в плоскости фигуры y = −z мира: после поворота на −90° по X фигура ляжет на землю
  const outer = roundedRectPath(new THREE.Shape(), cx, -cz, w + 2 * width, d + 2 * width, r + width);
  outer.holes.push(roundedRectPath(new THREE.Path(), cx, -cz, w, d, r));
  const bevel = 0.03;
  const g = new THREE.ExtrudeGeometry(outer, {
    depth: height - 2 * bevel,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel * 0.8,
    bevelSegments: 2,
    curveSegments: 14,
  });
  g.rotateX(-Math.PI / 2);
  g.translate(0, bevel, 0);
  return g;
}

export type RimSide = 'w' | 'e' | 'n' | 's';
export interface RimGap { side: RimSide; from: number; to: number; }
export interface RimRect { x0: number; x1: number; z0: number; z1: number; }

/**
 * Бортик чаши с разрывами (там вода уходит в канал выплыва): прямые участки и угловые
 * дуги — отдельными кусками с той же фаской, что у сплошного кольца. Чаша — прямоугольник
 * x0..x1 × z0..z1 со скруглением r (r = 0 — без углов). sides — какие стороны вообще есть.
 * Возвращает геометрию и прямые участки (для коллайдеров).
 */
export function rimWithGaps(
  x0: number, x1: number, z0: number, z1: number, r: number, width: number, height: number,
  gaps: RimGap[] = [], sides: RimSide[] = ['w', 'e', 'n', 's'],
): { geometry: THREE.BufferGeometry; straight: RimRect[] } {
  const bevel = 0.03;
  const shapes: THREE.Shape[] = [];
  const straight: RimRect[] = [];
  // фигуры — в плоскости (x, y = −z), как у сплошного кольца
  const rect = (a: RimRect) => {
    if (a.x1 - a.x0 < 0.05 || a.z1 - a.z0 < 0.05) return;
    straight.push(a);
    const sh = new THREE.Shape();
    sh.moveTo(a.x0, -a.z0);
    sh.lineTo(a.x1, -a.z0);
    sh.lineTo(a.x1, -a.z1);
    sh.lineTo(a.x0, -a.z1);
    sh.closePath();
    shapes.push(sh);
  };
  // сторона по участкам между разрывами: along — диапазон вдоль стороны
  const side = (sd: RimSide, from: number, to: number, make: (p: number, q: number) => RimRect) => {
    if (!sides.includes(sd)) return;
    const cuts = gaps.filter((g) => g.side === sd).sort((p, q) => p.from - q.from);
    let p = from;
    for (const g of cuts) {
      if (g.from > p) rect(make(p, Math.min(g.from, to)));
      p = Math.max(p, g.to);
    }
    if (p < to) rect(make(p, to));
  };
  side('n', x0 + r, x1 - r, (p, q) => ({ x0: p, x1: q, z0: z0 - width, z1: z0 }));
  side('s', x0 + r, x1 - r, (p, q) => ({ x0: p, x1: q, z0: z1, z1: z1 + width }));
  side('w', z0 + r, z1 - r, (p, q) => ({ x0: x0 - width, x1: x0, z0: p, z1: q }));
  side('e', z0 + r, z1 - r, (p, q) => ({ x0: x1, x1: x1 + width, z0: p, z1: q }));
  if (r > 0) {
    // угловые дуги: центр и углы в плоскости фигуры (север мира = +y)
    const corners: Array<[number, number, number, number]> = [
      [x0 + r, -(z0 + r), Math.PI / 2, Math.PI],          // северо-запад
      [x1 - r, -(z0 + r), 0, Math.PI / 2],                // северо-восток
      [x1 - r, -(z1 - r), -Math.PI / 2, 0],               // юго-восток
      [x0 + r, -(z1 - r), Math.PI, Math.PI * 1.5],        // юго-запад
    ];
    for (const [cx, cy, a0, a1] of corners) {
      const sh = new THREE.Shape();
      sh.absarc(cx, cy, r + width, a0, a1, false);
      sh.absarc(cx, cy, r, a1, a0, true);
      shapes.push(sh);
    }
  }
  const parts = shapes.map((sh) => {
    const g = new THREE.ExtrudeGeometry(sh, {
      depth: height - 2 * bevel,
      bevelEnabled: true,
      bevelThickness: bevel,
      bevelSize: bevel * 0.8,
      bevelSegments: 2,
      curveSegments: 14,
    });
    g.rotateX(-Math.PI / 2);
    g.translate(0, bevel, 0);
    return g.index ? g.toNonIndexed() : g;
  });
  const geometry = mergeGeometries(parts);
  if (!geometry) throw new Error('rimWithGaps: не удалось собрать бортик');
  return { geometry, straight };
}

export interface WaterOptions {
  pools: PoolSpec[];
  waterY: number;
  lowSpec: boolean;
  sunDir: THREE.Vector3;
  sunColor: THREE.ColorRepresentation;
  sky: { top: THREE.ColorRepresentation; mid: THREE.ColorRepresentation; horizon: THREE.ColorRepresentation };
  /** Массажные пушки: вода вокруг бурлит и пенится. */
  jets: Array<{ x: number; z: number; r: number }>;
}

const MAX_JETS = 4;
const MAX_LAMPS = 20;
/** Отражение рисуем в половинном разрешении — рябь всё равно размывает детали. */
const MIRROR_SCALE = 0.5;

const vertexShader = /* glsl */ `
  uniform mat4 textureMatrix;
  attribute vec4 pool;       // центр (x, z) и половины размеров чаши
  attribute vec3 poolShape;  // глубина, радиус скругления углов, поворот чаши
  attribute vec4 poolOpen;   // сторона без стенки (0 — нет, 1..4 = w e n s) и участок на ней
  attribute float poolTint;  // 0 — бирюза, 1 — морской бассейн (зеленоватая вода)
  varying vec4 vMirrorCoord;
  varying vec3 vWorldPos;
  varying vec4 vPool;
  varying float vDepth;
  varying float vRadius;
  varying float vRot;
  varying vec4 vOpen;
  varying float vTint;
  #include <common>
  #include <fog_pars_vertex>
  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    vPool = pool;
    vDepth = poolShape.x;
    vRadius = poolShape.y;
    vRot = poolShape.z;
    vOpen = poolOpen;
    vTint = poolTint;
    vMirrorCoord = textureMatrix * vec4(position, 1.0);
    vec4 mvPosition = viewMatrix * worldPos;
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`;

const fragmentShader = /* glsl */ `
  uniform float reflectionY;
  uniform sampler2D tDiffuse;   // отражение (Reflector)
  uniform sampler2D tNormal;    // бесшовная карта ряби
  uniform vec3 color;           // нужен Reflector'у, не используется
  uniform float time;
  uniform float waterY;
  uniform float ripple;
  uniform int waveCount;
  uniform vec4 waveFronts[${MAX_WAVES}];
  uniform float waveBasins[${MAX_WAVES}];
  ${WAVE_GLSL}
  uniform vec3 sunDir;
  uniform vec3 sunColor;
  uniform vec3 skyTop;
  uniform vec3 skyMid;
  uniform vec3 skyHorizon;
  uniform vec3 envColor;
  uniform vec3 tileColor;
  uniform vec3 groutColor;
  uniform vec3 absorb;
  uniform vec3 scatterColor;
  uniform vec3 glowColor;
  uniform vec3 tileSea;         // то же для морского бассейна (vTint = 1)
  uniform vec3 absorbSea;
  uniform vec3 scatterSea;
  uniform vec3 glowSea;
  uniform vec3 ambient;
  uniform vec4 jets[${MAX_JETS}];
  uniform vec4 lamps[${MAX_LAMPS}];
  varying vec4 vMirrorCoord;
  varying vec3 vWorldPos;
  varying vec4 vPool;
  varying float vDepth;
  varying float vRadius;
  varying float vRot;
  varying vec4 vOpen;
  varying float vTint;
  #include <common>
  #include <fog_pars_fragment>

  vec2 hash22(vec2 p) {
    p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
    return fract(sin(p) * 43758.5453);
  }
  float hash12(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x),
               mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x), u.y);
  }

  // расстояние до границы ближайших «ячеек»: ~0 на стыках — это и есть линии каустики
  float cellEdge(vec2 p, float t) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    float d1 = 8.0;
    float d2 = 8.0;
    for (int y = -1; y <= 1; y++) {
      for (int x = -1; x <= 1; x++) {
        vec2 g = vec2(float(x), float(y));
        vec2 o = hash22(i + g);
        o = 0.5 + 0.42 * sin(t * (0.5 + 0.5 * o) + 6.2831 * o);
        float d = length(g + o - f);
        if (d < d1) { d2 = d1; d1 = d; }
        else if (d < d2) { d2 = d; }
      }
    }
    return d2 - d1;
  }

  float caustics(vec2 p, float t, float blur) {
    float c = 1.0 - smoothstep(0.0, 0.1 + blur, cellEdge(p * 1.3, t));
    #ifndef LOW_SPEC
      c = c * 0.7 + 0.5 * (1.0 - smoothstep(0.0, 0.09 + blur, cellEdge(p * 2.1 + 7.3, t * 1.27)));
    #endif
    return c / (1.0 + blur * 6.0); // вдали линии сливаются — гасим, чтобы не рябило
  }

  vec3 tiles(vec2 p, float size, vec3 base) {
    vec2 q = p / size;
    vec2 f = fract(q) - 0.5;
    vec2 w = fwidth(q);
    float aa = max(w.x, w.y);
    float edge = max(abs(f.x), abs(f.y));
    float grout = smoothstep(0.44 - aa, 0.44 + aa, edge);
    grout *= 1.0 - smoothstep(0.25, 0.6, aa); // мелкую сетку вдали не рисуем — муар
    vec3 c = base * (0.9 + 0.1 * hash12(floor(q)));
    return mix(c, groutColor, grout * 0.85);
  }

  vec3 skyColor(vec3 dir) {
    float h = dir.y;
    vec3 c = mix(skyHorizon, skyMid, smoothstep(-0.02, 0.25, h));
    c = mix(c, skyTop, smoothstep(0.25, 0.8, h));
    // у горизонта — сосны, забор и корпус
    return mix(c, envColor, 1.0 - smoothstep(0.02, 0.16, h));
  }

  void main() {
    vec2 p = vWorldPos.xz;

    // --- рябь: три слоя одной карты, разный масштаб и направление
    vec2 slope = (texture2D(tNormal, p * 0.085 + vec2(time * 0.011, time * 0.006)).xy * 2.0 - 1.0) * 0.5;
    slope += (texture2D(tNormal, p * 0.19 + vec2(-time * 0.009, time * 0.014)).xy * 2.0 - 1.0) * 0.35;
    slope += (texture2D(tNormal, p * 0.47 + vec2(time * 0.024, -time * 0.019)).xy * 2.0 - 1.0) * 0.22;
    slope *= ripple;
    vec2 cs = vec2(cos(vRot), sin(vRot));
    vec2 dp = p - vPool.xy;
    vec3 o = vec3(dp.x * cs.x + dp.y * cs.y, vWorldPos.y, -dp.x * cs.y + dp.y * cs.x);
    float footprint = length(fwidth(p));

    // Волны, возвращающиеся от бортика. У открытого стыка двух зеркал
    // нет стенки. Ближайшую границу там задают края проёма.
    vec2 edgeD = vPool.zw - abs(o.xz);
    vec2 dirX = vec2(sign(o.x),0.);
    vec2 dirZ = vec2(0.,sign(o.z));
    if (vOpen.x > .5) {
      bool acrossX = vOpen.x < 2.5;
      float along = acrossX ? o.z : o.x;
      float side = acrossX ? o.x : o.z;
      float signSide = (vOpen.x < 1.5 || abs(vOpen.x-3.)<.5) ? -1. : 1.;
      float clearance = min(along-vOpen.y,vOpen.z-along);
      if (clearance>0. && signSide*side>0.) {
        float end = along < .5*(vOpen.y+vOpen.z) ? -clearance : clearance;
        if(acrossX) {
          vec2 delta = dirX*edgeD.x+vec2(0.,end);
          edgeD.x = length(delta);
          dirX = delta/max(.0001,edgeD.x);
        } else {
          vec2 delta = dirZ*edgeD.y+vec2(end,0.);
          edgeD.y = length(delta);
          dirZ = delta/max(.0001,edgeD.y);
        }
      }
    }
    vec2 corner = max(vec2(vRadius)-edgeD,0.);
    float toRim = min(edgeD.x,edgeD.y);
    if (min(corner.x,corner.y)>0.) toRim=vRadius-length(corner);
    float rimFade = (1.-smoothstep(.05,1.08,toRim))*(1.-smoothstep(.025,.105,footprint));
    if(rimFade>.001) {
      vec2 axis=mix(dirX,dirZ,smoothstep(-.105,.105,edgeD.x-edgeD.y));
      if (min(corner.x,corner.y)>0.) axis=normalize(corner)*sign(o.xz);
      vec2 outward=mat2(cs.x,cs.y,-cs.y,cs.x)*axis;
      float phase=toRim*24.-time*2.9+dot(p,vec2(2.07,-1.34))+3.1*dot(slope,outward);
      float fold=.045*sin(phase)+.022*sin(phase*1.52+time*1.8);
      slope += rimFade*outward*(fold+.092*exp(-max(0.,toRim)*53.));
    }

    // Круги от плеч и шагов гнут отражение вместе с рисунком плитки.
    for(int i=0;i<${MAX_WAVES};i++) {
      if(i>=waveCount) break;
      if(abs(waveBasins[i]-vOpen.w)>.5) continue;
      vec4 f=waveFronts[i];
      vec2 offset=p-f.xy;
      float d2=dot(offset,offset);
      if(d2>2.65) continue;
      float d=sqrt(max(d2,1.e-6));
      float r=waveRadius(f.z,f.w);
      float w=waveWidth(f.z);
      float lam=waveLength(f.z);
      float x=(d-r)/w;
      float age=f.z/(1.4+.8*f.w);
      float gain=(1.-age)*(1.-age)*f.w*(1.-smoothstep(.32,.75,footprint/lam));
      slope += offset/d * (.168*gain*exp(-x*x)*cos((d-r)*6.283185/lam)*smoothstep(0.,.04,d));
    }

    // --- массажные пушки: бурление и пена
    float foam = 0.0;
    for (int i = 0; i < ${MAX_JETS}; i++) {
      vec4 j = jets[i];
      float k = 1.0 - smoothstep(j.z * 0.3, j.z, length(p - j.xy));
      if (k > 0.0) {
        slope += (texture2D(tNormal, p * 0.9 + vec2(time * 0.21, time * 0.17)).xy * 2.0 - 1.0) * k * j.w;
        float n = vnoise(p * 3.5 + vec2(time * 0.9, -time * 0.6)) * 0.6
                + vnoise(p * 8.0 - vec2(time * 1.4, time * 1.1)) * 0.4;
        foam = max(foam, k * smoothstep(0.5, 0.78, n + k * 0.22));
      }
    }

    vec3 N = normalize(vec3(slope.x, 1.0, slope.y));
    vec3 V = normalize(cameraPosition - vWorldPos);
    float fresnel = 0.02 + 0.98 * pow(1.0 - max(dot(N, V), 0.0), 5.0);

    // --- отражение
    #ifdef USE_MIRROR
      vec2 muv = vMirrorCoord.xy / vMirrorCoord.w + N.xz * 0.09;
      // Общее отражение рассчитано по нижней плоскости. В верхнем зале отражается свод.
      float edgeFade = smoothstep(.001,.043,min(min(muv.x,muv.y),min(1.-muv.x,1.-muv.y)));
      vec3 fallback = vWorldPos.y>waterY+.1 ? vec3(.14,.18,.21) : skyColor(reflect(-V,N));
      vec3 refl = abs(vWorldPos.y-reflectionY)>.19 ? fallback : mix(fallback,texture2D(tDiffuse,muv).rgb,edgeFade);
    #else
      vec3 refl = skyColor(reflect(-V, N));
    #endif

    // --- сквозь воду: преломлённый луч до стенки или дна чаши
    vec3 T = refract(-V, N, 0.75);
    T.y = min(T.y, -0.04);
    // Луч — в тех же осях чаши, что и при расчёте расстояния до бортика.
    T = vec3(T.x * cs.x + T.z * cs.y, T.y, -T.x * cs.y + T.z * cs.x);
    vec2 lo = -vPool.zw;
    vec2 hi = vPool.zw;
    float tFloor = -vDepth / T.y;
    float tx = T.x > 0.0 ? (hi.x - o.x) / T.x : (lo.x - o.x) / min(T.x, -1e-4);
    float tz = T.z > 0.0 ? (hi.y - o.z) / T.z : (lo.y - o.z) / min(T.z, -1e-4);
    // проём в стенке: вода продолжается в соседнюю чашу — луч идёт дальше, до дна
    if (vOpen.x > 0.5) {
      if (vOpen.x < 2.5) {
        bool facing = vOpen.x < 1.5 ? T.x < 0.0 : T.x > 0.0;
        float zh = o.z + T.z * tx;
        if (facing && zh > vOpen.y && zh < vOpen.z) tx = 1e6;
      } else {
        bool facing = vOpen.x < 3.5 ? T.z < 0.0 : T.z > 0.0;
        float xh = o.x + T.x * tz;
        if (facing && xh > vOpen.y && xh < vOpen.z) tz = 1e6;
      }
    }
    float tWall = min(tx, tz);
    // скруглённые углы: если стенку «коробки» луч встретил в угловом квадрате,
    // на самом деле он вышел через дугу — берём выход из окружности угла
    vec2 rel = o.xz + T.xz * tWall;
    vec2 q = abs(rel) - (vPool.zw - vRadius);
    bool onArc = false;
    if (vRadius > 0.0 && q.x > 0.0 && q.y > 0.0) {
      vec2 oc = o.xz - sign(rel) * (vPool.zw - vRadius);
      vec2 dd = T.xz;
      float a2 = dot(dd, dd);
      float bq = dot(oc, dd);
      float disc = bq * bq - a2 * (dot(oc, oc) - vRadius * vRadius);
      if (a2 > 1e-6 && disc > 0.0) {
        tWall = min(tWall, max((-bq + sqrt(disc)) / a2, 0.0));
        onArc = true;
      }
    }
    float t = max(min(tFloor, tWall), 0.0);
    vec3 hitL = o + T * t;   // точка на чаше в её осях — плитка ложится вдоль стенок
    vec3 hit = vec3(vPool.x + hitL.x * cs.x - hitL.z * cs.y, hitL.y, vPool.y + hitL.x * cs.y + hitL.z * cs.x);
    bool onFloor = tFloor <= tWall;
    vec2 tuv = onFloor ? hitL.xz : (onArc ? vec2(hitL.x + hitL.z, hitL.y) : (tx < tz ? hitL.zy : hitL.xy));
    // оттенок чаши: бирюза или морской (зеленоватый) — плитка, толща воды, свет фонарей
    bool indoorBar = vTint < -.5;
    float sea = max(0.,vTint);
    vec3 tileC = mix(tileColor, tileSea, sea);
    vec3 absorbC = mix(absorb, absorbSea, sea);
    vec3 scatterC = mix(scatterColor, scatterSea, sea);
    vec3 glowC = mix(glowColor, glowSea, sea);
    vec3 surf = tiles(tuv, 0.25, tileC);

    float blur = clamp(length(fwidth(hit.xz)) * 1.5, 0.0, 1.0);
    float caus = caustics(hit.xz, time * 0.9, blur) * (onFloor ? 1.0 : 0.45);

    vec3 light = ambient + sunColor * caus * 0.6;
    for (int i = 0; i < ${MAX_LAMPS}; i++) {
      vec4 L = lamps[i];
      vec3 dl = hit - L.xyz;
      float d2 = dot(dl, dl);
      light += glowC * (L.w / (1.0 + 2.2 * d2));
      light += vec3(0.75, 1.0, 1.0) * L.w * 2.2 * (1.0 - smoothstep(0.004, 0.03, d2)); // сам фонарь
    }
    float lightDepth = vWorldPos.y - hit.y;
    vec3 trans = exp(-absorbC * (t + lightDepth));
    vec3 body = surf * light * trans + (scatterC + glowC * 0.08) * (1.0 - trans);

    // --- блик солнца
    vec3 H = normalize(sunDir + V);
    float nh = max(dot(N, H), 0.0);
    vec3 spec = sunColor * (pow(nh, 700.0) * 6.0 + pow(nh, 90.0) * 0.12);

    if(vWorldPos.y>waterY+.1) {
      // More froth under the jets, translucent eddies and individual bubbles along their edges.
      float air = vnoise(p*26. + slope*3. + vec2(time*.75,-time*.32));
      float froth = smoothstep(.48,.81,air);
      foam *= .59 + .41 * froth;
      foam += (1.-foam)*.36*froth*min(1.,length(slope)*2.4);
      body = mix(body,vec3(dot(body,vec3(.21,.72,.07))),.14)*vec3(.86,.87,.9);
      body += vec3(.038,.076,.085)*smoothstep(.72,.93,air)*min(1.,length(slope)*2.);
      fresnel = .052 + .84*fresnel;
      spec *= .39;
    }
    if (indoorBar) {
      // Голубовато-зелёная чаша, подсветка от стенок и подвижные блики под плафонами.
      float edge = min(hi.x-abs(o.x),hi.y-abs(o.z));
      float sideLight = exp(-1.85*max(edge,.0))*(.64+.35*cos(o.x*3.1));
      body = body*vec3(.85,.96,.78) + vec3(.035,.21,.17)*(.32+sideLight+.17*caus);
      vec3 up = reflect(-V,N);
      if (up.y>.05) {
        vec2 uv = (p+up.xz*(4.46/up.y))/1.5;
        float d = length(fract(uv)-.5);
        refl += vec3(1.,.84,.6)*smoothstep(.05,.4,up.y)*(.24*exp(-48.*d*d)+2.55*exp(-700.*d*d));
      }
      fresnel = .064 + .86*fresnel;
      spec *= .28;
    }
    vec3 col = mix(body, refl, fresnel) + spec;
    col = mix(col, vec3(0.9, 0.96, 1.0) * (ambient + 0.35), foam * 0.85);

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;

const WATER_SHADER = {
  name: 'PoolWater',
  uniforms: THREE.UniformsUtils.merge([
    THREE.UniformsLib.fog,
    {
      reflectionY: { value: 0 },
      tDiffuse: { value: null },
      tNormal: { value: null },
      color: { value: null },
      textureMatrix: { value: new THREE.Matrix4() },
      time: { value: 0 },
      waterY: { value: 0 },
      ripple: { value: 0.32 },
      waveCount: { value: 0 },
      waveFronts: { value: [] as THREE.Vector4[] },
      waveBasins: { value: new Float32Array(MAX_WAVES) },
      sunDir: { value: new THREE.Vector3(0, 1, 0) },
      sunColor: { value: new THREE.Color() },
      skyTop: { value: new THREE.Color() },
      skyMid: { value: new THREE.Color() },
      skyHorizon: { value: new THREE.Color() },
      envColor: { value: new THREE.Color(0.05, 0.055, 0.06) },
      tileColor: { value: new THREE.Color(0xc2e0e3) },
      groutColor: { value: new THREE.Color(0x7f9ea2) },
      absorb: { value: new THREE.Vector3(0.55, 0.09, 0.07) },
      scatterColor: { value: new THREE.Color(0.012, 0.1, 0.13) },
      glowColor: { value: new THREE.Color(0x2fc4d6) },
      // морской бассейн БК: оливково-зелёная вода (фото) — синее гасится в толще сильнее всего
      tileSea: { value: new THREE.Color(0xb4bc9c) },
      absorbSea: { value: new THREE.Vector3(0.5, 0.26, 1.0) },
      scatterSea: { value: new THREE.Color(0.075, 0.1, 0.035) },
      glowSea: { value: new THREE.Color(0x76a85c) },
      ambient: { value: new THREE.Color(0.32, 0.36, 0.42) },
      jets: { value: [] as THREE.Vector4[] },
      lamps: { value: [] as THREE.Vector4[] },
    },
  ]),
  vertexShader,
  fragmentShader,
};

export class PoolWater {
  readonly motion: PoolMotion;
  readonly mesh: THREE.Mesh;
  private readonly mat: THREE.ShaderMaterial;
  private readonly mirror: Reflector | null;
  private drawReflection?: THREE.Mesh['onBeforeRender'];
  private preRendered=false;
  private last=-Infinity;
  private lastEye=new THREE.Vector3();
  private lastRotation=new THREE.Quaternion();
  private inverse=new THREE.Matrix4();

  constructor(opts: WaterOptions) {
    const geo = buildGeometry(opts.pools);
    if (opts.lowSpec) {
      this.mirror = null;
      this.mesh = new THREE.Mesh(geo, new THREE.ShaderMaterial({
        name: WATER_SHADER.name,
        uniforms: THREE.UniformsUtils.clone(WATER_SHADER.uniforms),
        vertexShader,
        fragmentShader,
      }));
    } else {
      const [w, h] = mirrorSize();
      this.mirror = new Reflector(geo, {
        shader: WATER_SHADER,
        textureWidth: w,
        textureHeight: h,
        clipBias: 0.003,
        multisample: 0,
      });
      this.mesh = this.mirror;
      this.drawReflection=this.mirror.onBeforeRender.bind(this.mirror);
      this.mirror.onBeforeRender=(...args)=>{
        if(!this.preRendered) this.drawReflection!(...args);
      };
    }

    const mat = this.mesh.material as THREE.ShaderMaterial;
    this.mat = mat;
    mat.fog = true;
    mat.defines = opts.lowSpec ? { LOW_SPEC: '' } : { USE_MIRROR: '' };
    const u = mat.uniforms;
    this.motion = new PoolMotion(opts.lowSpec);
    u.waveCount = this.motion.count;
    u.waveFronts.value = this.motion.fronts;
    u.waveBasins.value = this.motion.basins;
    u.tNormal.value = makeRippleNormalMap(256);
    u.waterY.value = u.reflectionY.value = opts.waterY;
    u.sunDir.value = opts.sunDir.clone().normalize();
    u.sunColor.value = new THREE.Color(opts.sunColor);
    u.skyTop.value = new THREE.Color(opts.sky.top);
    u.skyMid.value = new THREE.Color(opts.sky.mid);
    u.skyHorizon.value = new THREE.Color(opts.sky.horizon);
    u.jets.value = Array.from({ length: MAX_JETS }, (_, i) => {
      const j = opts.jets[i];
      return j ? new THREE.Vector4(j.x, j.z, j.r, 0.85) : new THREE.Vector4(0, 0, 0.001, 0);
    });
    u.lamps.value = placeLamps(opts.pools, opts.waterY);

    this.mesh.rotation.x = -Math.PI / 2; // плоскость Reflector смотрит по своей +Z
    this.mesh.position.y = opts.waterY;
    this.mesh.userData.water = true;     // попадание пули → брызги (Weapon)
  }

  /** In the spa, draw the normal water reflection early so the opaque tiles
   * can use the same texture. Never sample the attachment while drawing it. */
  prepareFloor(renderer:THREE.WebGLRenderer, scene:THREE.Scene, camera:THREE.PerspectiveCamera,
    finish:BathFinish, floor:number|null, photo:boolean) {
    const u=finish.uniforms, mat=this.mat.uniforms;
    this.preRendered=false;
    u.bkView.value=null;
    u.bkHeight.value=-50;
    if(!this.mirror || !this.drawReflection || floor===null || camera.position.y<=floor+.19) {
      mat.reflectionY.value=mat.waterY.value;
      this.last=-Infinity;
      return;
    }
    const now=performance.now(), mesh=this.mirror;
    const plane=floor+.06;
    const moving=this.lastEye.distanceToSquared(camera.position)>.0001 ||
      this.lastRotation.angleTo(camera.quaternion)>.003;
    if(photo || plane!==mat.reflectionY.value || now-this.last>(moving ? 49 : 124)) {
      camera.updateMatrixWorld();
      mesh.updateMatrixWorld();
      const world=mesh.matrixWorld;
      const y=world.elements[13], shadows=renderer.shadowMap.needsUpdate;
      const mask=mesh.camera.layers.mask;
      try {
        mesh.camera.layers.enable(BATH_REFLECTION_LAYER);
        world.elements[13]=plane;
        this.inverse.copy(world).invert();
        renderer.shadowMap.needsUpdate=false;
        this.drawReflection(renderer,scene,camera,mesh.geometry,mesh.material as THREE.Material,null!);
        // textureMatrix was built in the displaced reflector's local coordinates.
        u.bkClip.value.copy(mat.textureMatrix.value).multiply(this.inverse);
      } finally {
        mesh.camera.layers.mask=mask;
        world.elements[13]=y;
        renderer.shadowMap.needsUpdate=shadows;
      }
      mat.textureMatrix.value.copy(u.bkClip.value).multiply(world);
      this.lastEye.copy(camera.position);
      this.lastRotation.copy(camera.quaternion);
      this.last=photo?-Infinity:now;
      mat.reflectionY.value=plane;
    }
    u.bkView.value=mesh.getRenderTarget().texture;
    u.bkHeight.value=floor;
    this.preRendered=true;
  }

  update(time: number): void {
    this.mat.uniforms.time.value = time;
  }

  /** После изменения размера окна или разрешения — отражение в половину нового размера. */
  setSize(pixelRatio: number): void {
    if (!this.mirror) return;
    const [w, h] = mirrorSize(pixelRatio);
    this.mirror.getRenderTarget().setSize(w, h);
    this.last=-Infinity;
  }
}

function mirrorSize(pixelRatio = Math.min(window.devicePixelRatio, 2)): [number, number] {
  const dpr = pixelRatio;
  return [
    Math.max(256, Math.round(window.innerWidth * dpr * MIRROR_SCALE)),
    Math.max(256, Math.round(window.innerHeight * dpr * MIRROR_SCALE)),
  ];
}

/**
 * Плоскости бассейнов в локальных координатах Reflector (до поворота на −90° по X:
 * локальная y = −мировая z) + атрибуты чаши для шейдера.
 */
function buildGeometry(pools: PoolSpec[]): THREE.BufferGeometry {
  const parts = pools.map((pl) => {
    // зеркало со скруглёнными углами; фигура сразу в координатах (x, −z):
    // строим у нуля, поворачиваем (в этой плоскости поворот на −rot) и ставим на место
    const rot = pl.rot ?? 0;
    const g = new THREE.ShapeGeometry(roundedRectPath(new THREE.Shape(), 0, 0, pl.w, pl.d, pl.radius), 12);
    g.rotateZ(-rot);
    g.translate(pl.x, -pl.z, pl.base ?? 0);
    const n = g.attributes.position.count;
    const pool = new Float32Array(n * 4);
    const shape = new Float32Array(n * 3);
    const open = new Float32Array(n * 4);
    const tint = new Float32Array(n).fill(pl.tint === 'sea' ? 1 : pl.tint === 'poolbar' ? -1 : 0);
    const code = pl.open ? { w: 1, e: 2, n: 3, s: 4 }[pl.open.side] : 0;
    // участок проёма — в осях чаши (от её центра)
    const along = pl.open && (pl.open.side === 'w' || pl.open.side === 'e') ? pl.z : pl.x;
    const basin = basinId(pools,pl);
    for (let i = 0; i < n; i++) {
      pool.set([pl.x, pl.z, pl.w / 2, pl.d / 2], i * 4);
      shape.set([pl.depth, pl.radius, rot], i * 3);
      open.set([code, (pl.open?.from ?? 0) - along, (pl.open?.to ?? 0) - along, basin], i * 4);
    }
    g.setAttribute('pool', new THREE.BufferAttribute(pool, 4));
    g.setAttribute('poolShape', new THREE.BufferAttribute(shape, 3));
    g.setAttribute('poolOpen', new THREE.BufferAttribute(open, 4));
    g.setAttribute('poolTint', new THREE.BufferAttribute(tint, 1));
    return g;
  });
  const merged = mergeGeometries(parts);
  if (!merged) throw new Error('PoolWater: не удалось собрать геометрию бассейнов');
  return merged;
}

/** Подводные фонари по стенкам чаши: по длинным сторонам через ~6 м, по коротким — по одному. */
function placeLamps(pools: PoolSpec[], waterY: number): THREE.Vector4[] {
  const lamps: THREE.Vector4[] = [];
  for (const pl of pools) {
    const y = waterY + (pl.base ?? 0) - Math.min(0.55, pl.depth * 0.6);
    const inset = 0.03;
    const c = Math.cos(pl.rot ?? 0);
    const s = Math.sin(pl.rot ?? 0);
    // фонарь в осях чаши → в мир
    const lamp = (lx: number, lz: number) => new THREE.Vector4(pl.x + lx * c - lz * s, y, pl.z + lx * s + lz * c, 0.55);
    const alongX = Math.max(1, Math.round(pl.w / 6));
    for (let i = 0; i < alongX; i++) {
      const lx = -pl.w / 2 + (pl.w * (i + 0.5)) / alongX;
      lamps.push(lamp(lx, -pl.d / 2 + inset));
      lamps.push(lamp(lx, pl.d / 2 - inset));
    }
    if (pl.w >= 12) {
      lamps.push(lamp(-pl.w / 2 + inset, 0));
      lamps.push(lamp(pl.w / 2 - inset, 0));
    }
  }
  const out = lamps.slice(0, MAX_LAMPS);
  while (out.length < MAX_LAMPS) out.push(new THREE.Vector4(0, -100, 0, 0));
  return out;
}

/**
 * Бесшовная карта нормалей ряби: периодический value-noise в 4 октавы
 * (решётки 8…64 ячеек укладываются в текстуру целиком — швов нет).
 */
export function makeRippleNormalMap(size: number): THREE.DataTexture {
  let s = 0x2f6b9d;
  const rnd = () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
  const smooth = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
  const height = new Float32Array(size * size);
  const octaves: Array<[number, number]> = [[8, 1], [16, 0.55], [32, 0.3], [64, 0.16]];
  for (const [cells, amp] of octaves) {
    const grid = new Float32Array(cells * cells);
    for (let i = 0; i < grid.length; i++) grid[i] = rnd() * 2 - 1;
    const step = size / cells;
    for (let y = 0; y < size; y++) {
      const fy = y / step;
      const y0 = Math.floor(fy);
      const ty = smooth(fy - y0);
      const r0 = (y0 % cells) * cells;
      const r1 = ((y0 + 1) % cells) * cells;
      for (let x = 0; x < size; x++) {
        const fx = x / step;
        const x0 = Math.floor(fx);
        const tx = smooth(fx - x0);
        const c0 = x0 % cells;
        const c1 = (x0 + 1) % cells;
        const a = grid[r0 + c0] + (grid[r0 + c1] - grid[r0 + c0]) * tx;
        const b = grid[r1 + c0] + (grid[r1 + c1] - grid[r1 + c0]) * tx;
        height[y * size + x] += (a + (b - a) * ty) * amp;
      }
    }
  }
  const data = new Uint8Array(size * size * 4);
  const k = 1.5;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const l = height[y * size + ((x - 1 + size) % size)];
      const r = height[y * size + ((x + 1) % size)];
      const u = height[((y - 1 + size) % size) * size + x];
      const d = height[((y + 1) % size) * size + x];
      let nx = (l - r) * k;
      let ny = (u - d) * k;
      let nz = 1;
      const len = Math.hypot(nx, ny, nz);
      nx /= len; ny /= len; nz /= len;
      const i = (y * size + x) * 4;
      data[i] = Math.round((nx * 0.5 + 0.5) * 255);
      data[i + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      data[i + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      data[i + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}
