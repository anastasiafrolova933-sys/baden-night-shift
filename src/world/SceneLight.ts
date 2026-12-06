import * as THREE from 'three';
import type { Level } from './Level';

/**
 * Свет сцены без лишней цены (с 07.12.2026).
 *
 * 1. Фонари — не THREE.PointLight, а «лампы» в шейдере поверхностей: тот же закон спада и та
 *    же модель освещения материала (RE_Direct three.js — диффуз и блик), но считаются только
 *    там, где точка ближе радиуса лампы. Настоящий PointLight считался в каждом пикселе
 *    каждого освещённого материала — по ~4 % кадра за штуку, а их было 7 (5 фонарей, свет
 *    зала, вспышка выстрела). Число ламп меняется без пересборки шейдеров.
 * 2. Объёмная карта 0,5 м на всю арену, два канала (одна выборка текстуры на пиксель):
 *    R — «заполненность» (рельеф, чаши, коллайдеры уровня), размытая. Поверхность смотрит в
 *        неё на 0,4 м вдоль нормали: ровный пол или стена — «база», ничего не темнеет; угол,
 *        стык стены с полом, место под столом — заполненность выше базы, рассеянный свет там
 *        гаснет (затенение углов, ambient occlusion). Персонажи у стены темнеют с её стороны.
 *    G — «видно ли небо»: под крышей (снимок уровня сверху одним проходом) — 0, снаружи — 1,
 *        размыто на ~1 м. Свет неба в помещениях слабее, у дверей и под краем навеса —
 *        плавный переход; на улице ничего не меняется.
 * 3. Ореолы ламп и гирлянд (вместо bloom — без лишнего прохода отрисовки), цветокоррекция
 *    поверх ACES (холоднее в тенях, теплее в светах, чуть насыщеннее).
 *
 * Подключение: installSceneLight(renderer) — сразу после создания рендерера, до уровня;
 * buildAmbientVolume(level) — после первого кадра (свет плавно «проявляется»);
 * syncLamps(глаз) — каждый кадр перед отрисовкой. Материалы со своим onBeforeCompile
 * (склейка статики, хвоя) зовут sceneShader сами.
 */

/** Сколько ламп одновременно в шейдере (ближайшие к камере). */
const SL_MAX = 12;
/** Объёмная карта: шаг, высоты, запас за границей арены, м. */
const VOX = 0.5;
const VOL_Y0 = -4;
const VOL_Y1 = 12;
const VOL_PAD = 2;
/** Тонкие коллайдеры (столбы, перила) раздуваются до такой толщины — иначе их не видно в 0,5 м. */
const MIN_THICK = 0.4;
/** На сколько поверхность «смотрит» в карту вдоль нормали, м: заполненность и небо. */
const PROBE = 0.4;
const SKY_PROBE = 1.0;
/** Сила затенения (на единицу заполненности выше базы) и его предел — темнее не бывает. */
const AO_K = 3.4;
const AO_MIN = 0.3;
/** Под крышей: доля рассеянного света неба и отражений неба. */
const INDOOR_SKY = 0.3;
const INDOOR_ENV = 0.4;
/** Крыша — то, что выше земли на столько, м (ниже — столы, фургон, перила). */
const ROOF_MIN = 2.4;
/** Снимок сверху: высоты в двух байтах, диапазон, м. */
const TOP_Y0 = -8;
const TOP_Y1 = 32;
/** Затенение проявляется за столько мс после постройки карты. */
const AO_FADE_MS = 700;

/** Лампа: как THREE.PointLight (цвет × сила, спад 1/d² до нуля на distance), но без тени. */
export class SceneLamp {
  readonly position = new THREE.Vector3();
  readonly color: THREE.Color;
  constructor(color: THREE.ColorRepresentation, public intensity = 1, public distance = 10) {
    this.color = new THREE.Color(color);
  }
}

const lamps: SceneLamp[] = [];

/** Зарегистрировать лампу (живёт всю игру; погасить — intensity = 0). */
export function addLamp(lamp: SceneLamp): SceneLamp {
  lamps.push(lamp);
  return lamp;
}

function volumeTexture(data: Uint8Array<ArrayBuffer>, nx: number, ny: number, nz: number): THREE.Data3DTexture {
  const t = new THREE.Data3DTexture(data, nx, ny, nz);
  t.format = THREE.RGFormat;
  t.type = THREE.UnsignedByteType;
  t.minFilter = THREE.LinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.unpackAlignment = 1;
  t.needsUpdate = true;
  return t;
}

/**
 * Общие для всех материалов значения (по ссылке — обновляются раз за кадр).
 * Лампы — массив структур, не vec4[]/vec3[]: поля структуры three.js кэширует по одному и
 * неизменное в GL не шлёт, а простой массив отправлялся заново при каждой смене материала
 * (~380 лишних вызовов GL на кадр — на «телефоне» −15…20 % к/с, замер 07.12.2026).
 */
const U = {
  slLamps: { value: Array.from({ length: SL_MAX }, () => ({ pos: new THREE.Vector4(), col: new THREE.Vector3() })) },
  slCount: { value: 0 },
  slVol: { value: volumeTexture(new Uint8Array([0, 255]), 1, 1, 1) },
  slVolMin: { value: new THREE.Vector3() },
  slVolInv: { value: new THREE.Vector3(1, 1, 1) },
  /** x — доля эффекта (0 — выкл.), y — база (ровная поверхность), z — сила, w — предел. */
  slAo: { value: new THREE.Vector4(0, 1, AO_K, AO_MIN) },
  /** Под крышей: x — свет неба, y — отражения неба. */
  slSky: { value: new THREE.Vector2(INDOOR_SKY, INDOOR_ENV) },
};

const FRAG_DECL = /* glsl */ `
#define SL_MAX ${SL_MAX}
varying vec3 vSlPos;
struct SlLamp { vec4 pos; vec3 col; };
uniform SlLamp slLamps[ SL_MAX ];
uniform int slCount;
uniform sampler3D slVol;
uniform vec3 slVolMin;
uniform vec3 slVolInv;
uniform vec4 slAo;
uniform vec2 slSky;`;

/** Лампы — та же модель освещения, что у настоящих источников материала (RE_Direct). */
const FRAG_LAMPS = /* glsl */ `
#if defined( RE_Direct )
for ( int i = 0; i < SL_MAX; i ++ ) {
	if ( i >= slCount ) break;
	vec3 slL = slLamps[ i ].pos.xyz - vSlPos;
	float slD2 = dot( slL, slL );
	float slCut = slLamps[ i ].pos.w;
	if ( slD2 < slCut * slCut ) {
		float slInv = inversesqrt( max( slD2, 1e-8 ) );
		directLight.direction = normalize( ( viewMatrix * vec4( slL * slInv, 0.0 ) ).xyz );
		directLight.color = slLamps[ i ].col * ( pow2( saturate( 1.0 - pow4( slD2 * slInv / slCut ) ) ) / max( slD2, 0.01 ) );
		directLight.visible = true;
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
}
#endif`;

/**
 * Затенение углов и свет неба под крышей: рассеянный свет и отражения — полностью,
 * прямой (солнце, лампы) — на треть от затенения углов. Небо смотрится дальше от
 * поверхности (SKY_PROBE): размытая граница «крыша / открыто» не темнит наружные стены и
 * сами крыши.
 */
const FRAG_AO = /* glsl */ `
if ( slAo.x > 0.0 ) {
	vec3 slNw = inverseTransformDirection( normal, viewMatrix );
	vec3 slUa = ( vSlPos + slNw * ${PROBE.toFixed(2)} - slVolMin ) * slVolInv;
	vec3 slUs = ( vSlPos + slNw * ${SKY_PROBE.toFixed(2)} - slVolMin ) * slVolInv;
	float slOcc = 0.0;
	float slSee = 1.0;
	if ( all( greaterThanEqual( slUa, vec3( 0.0 ) ) ) && all( lessThanEqual( slUa, vec3( 1.0 ) ) ) ) slOcc = texture( slVol, slUa ).r;
	if ( all( greaterThanEqual( slUs, vec3( 0.0 ) ) ) && all( lessThanEqual( slUs, vec3( 1.0 ) ) ) ) slSee = texture( slVol, slUs ).g;
	float slA = mix( 1.0, clamp( 1.0 - max( slOcc - slAo.y, 0.0 ) * slAo.z, slAo.w, 1.0 ), slAo.x );
	vec2 slS = mix( vec2( 1.0 ), mix( slSky, vec2( 1.0 ), slSee ), slAo.x );
	reflectedLight.indirectDiffuse *= slA * slS.x;
	reflectedLight.indirectSpecular *= slA * slS.y;
	reflectedLight.directDiffuse *= mix( 1.0, slA, 0.35 );
}`;

const VERT_POS = /* glsl */ `
{
	vec4 slW = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		slW = batchingMatrix * slW;
	#endif
	#ifdef USE_INSTANCING
		slW = instanceMatrix * slW;
	#endif
	vSlPos = ( modelMatrix * slW ).xyz;
}
#include <worldpos_vertex>`;

interface ShaderLike {
  vertexShader: string;
  fragmentShader: string;
  uniforms: Record<string, THREE.IUniform>;
}

let mainRenderer: THREE.WebGLRenderer | null = null;

/**
 * Подмешать лампы и затенение в шейдер освещённого материала (Lambert / Phong / Standard)
 * основного рендерера. Материалы со своим onBeforeCompile зовут это в конце своего.
 */
export function sceneShader(mat: THREE.Material, shader: ShaderLike, renderer: THREE.WebGLRenderer): void {
  if (renderer !== mainRenderer) return; // превью оружия (Arsenal.ts) — свой рендерер, без ламп
  const m = mat as THREE.Material & { isMeshStandardMaterial?: boolean; isMeshLambertMaterial?: boolean; isMeshPhongMaterial?: boolean };
  if (!m.isMeshStandardMaterial && !m.isMeshLambertMaterial && !m.isMeshPhongMaterial) return;
  if (shader.vertexShader.includes('vSlPos')) return; // уже (цепочка onBeforeCompile)
  const vs = shader.vertexShader
    .replace('#include <common>', '#include <common>\nvarying vec3 vSlPos;')
    .replace('#include <worldpos_vertex>', VERT_POS);
  const fs = shader.fragmentShader
    .replace('#include <common>', `#include <common>\n${FRAG_DECL}`)
    .replace('#include <lights_fragment_begin>', `#include <lights_fragment_begin>\n${FRAG_LAMPS}`)
    .replace('#include <aomap_fragment>', `#include <aomap_fragment>\n${FRAG_AO}`);
  if (!vs.includes('vSlPos = ') || !fs.includes('slCount') || !fs.includes('slAo.x')) {
    console.warn('[light] шейдер не узнан — без ламп:', mat.type);
    return;
  }
  shader.vertexShader = vs;
  shader.fragmentShader = fs;
  Object.assign(shader.uniforms, U);
}

/** Цветокоррекция поверх ACES: чуть насыщеннее, тени холоднее, света теплее. */
const GRADE = /* glsl */ `vec3 CustomToneMapping( vec3 color ) {
	vec3 c = ACESFilmicToneMapping( color );
	float l = dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
	c = max( mix( vec3( l ), c, 1.1 ), 0.0 );
	c *= mix( vec3( 0.95, 0.985, 1.05 ), vec3( 1.025, 1.0, 0.97 ), smoothstep( 0.03, 0.45, l ) );
	return saturate( c );
}`;

/**
 * Сразу после создания рендерера (до уровня и прогрева шейдеров): лампы и затенение — во все
 * освещённые материалы, цветокоррекция — в тон-маппинг (renderer.toneMapping = Custom).
 */
export function installSceneLight(renderer: THREE.WebGLRenderer): void {
  mainRenderer = renderer;
  const proto = THREE.Material.prototype as unknown as {
    onBeforeCompile: (this: THREE.Material, shader: ShaderLike, r: THREE.WebGLRenderer) => void;
  };
  proto.onBeforeCompile = function (this: THREE.Material, shader: ShaderLike, r: THREE.WebGLRenderer) {
    sceneShader(this, shader, r);
  };
  const tm = THREE.ShaderChunk.tonemapping_pars_fragment;
  const line = 'vec3 CustomToneMapping( vec3 color ) { return color; }';
  if (tm.includes(line)) {
    THREE.ShaderChunk.tonemapping_pars_fragment = tm.replace(line, GRADE);
    renderer.toneMapping = THREE.CustomToneMapping;
  } else {
    console.warn('[light] цветокоррекция не подключена — остаётся ACES');
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
  }
  if (new URLSearchParams(location.search).has('debug')) {
    (window as unknown as { __light: unknown }).__light = {
      U, lamps, debug,
      setAo: (on: boolean) => { aoFadeStart = -1; U.slAo.value.x = on ? 1 : 0; },
    };
  }
}

/** Для проверок (?debug): последняя карта и маска крыш. */
const debug: { nx: number; ny: number; nz: number; roof: Float32Array | null; covered: Uint8Array | null; ms: number } = {
  nx: 0, ny: 0, nz: 0, roof: null, covered: null, ms: 0,
};

let aoFadeStart = -1;
const order: SceneLamp[] = [];
const _eye = new THREE.Vector3();

/** Каждый кадр перед отрисовкой: горящие лампы (ближайшие к глазу, до SL_MAX) — в шейдеры. */
export function syncLamps(eye: THREE.Vector3): void {
  _eye.copy(eye);
  order.length = 0;
  for (const l of lamps) if (l.intensity > 1e-3 && l.distance > 0) order.push(l);
  if (order.length > SL_MAX) {
    order.sort((a, b) => (a.position.distanceTo(_eye) - a.distance) - (b.position.distanceTo(_eye) - b.distance));
  }
  const n = Math.min(order.length, SL_MAX);
  for (let i = 0; i < n; i++) {
    const l = order[i];
    const u = U.slLamps.value[i];
    u.pos.set(l.position.x, l.position.y, l.position.z, l.distance);
    u.col.set(l.color.r * l.intensity, l.color.g * l.intensity, l.color.b * l.intensity);
  }
  U.slCount.value = n;
  if (aoFadeStart >= 0) {
    const t = Math.min(1, (performance.now() - aoFadeStart) / AO_FADE_MS);
    U.slAo.value.x = t * t * (3 - 2 * t);
    if (t >= 1) aoFadeStart = -1;
  }
}

/**
 * Заполненность ровного полупространства в точке на PROBE над ним — после того же размытия;
 * наибольшая по сдвигам поверхности внутри ячейки: ровный пол и стена не темнеют никогда.
 */
function flatBaseline(): number {
  const n = 40;
  const col = new Float32Array(n);
  const tmp = new Float32Array(n);
  let best = 0;
  for (let k = 0; k < 10; k++) {
    const s = 20 + k / 10; // поверхность, в ячейках
    for (let i = 0; i < n; i++) col[i] = Math.min(1, Math.max(0, s - i));
    blurLine(col, tmp, 0, 1, n);
    blurLine(col, tmp, 0, 1, n);
    const at = s + PROBE / VOX - 0.5; // центры ячеек — в i + 0,5 (как у текстуры)
    const i0 = Math.floor(at);
    const t = at - i0;
    best = Math.max(best, col[i0] * (1 - t) + col[i0 + 1] * t);
  }
  return best;
}

/** Размытие ящиком в 3 ячейки вдоль линии (края — повтором крайней ячейки). */
function blurLine(a: Float32Array, tmp: Float32Array, start: number, stride: number, n: number): void {
  for (let i = 0; i < n; i++) tmp[i] = a[start + i * stride];
  for (let i = 0; i < n; i++) {
    const l = tmp[i > 0 ? i - 1 : 0];
    const r = tmp[i < n - 1 ? i + 1 : n - 1];
    a[start + i * stride] = (l + tmp[i] + r) / 3;
  }
}

/** Отдать поток кадру: карта строится кусками по ~10–20 мс (на телефоне — по ~50–80). */
const yieldFrame = () => new Promise<void>((done) => setTimeout(done, 0));

/** Размытие всей карты: по каждой оси ящиком в 3 ячейки, passes раз; между осями — кадр. */
async function blurVolume(a: Float32Array, nx: number, ny: number, nz: number, passes: number): Promise<void> {
  const sxy = nx * ny;
  const tmp = new Float32Array(Math.max(nx, ny, nz));
  for (let p = 0; p < passes; p++) {
    for (let iz = 0; iz < nz; iz++) for (let iy = 0; iy < ny; iy++) blurLine(a, tmp, nx * iy + sxy * iz, 1, nx);
    await yieldFrame();
    for (let iz = 0; iz < nz; iz++) for (let ix = 0; ix < nx; ix++) blurLine(a, tmp, ix + sxy * iz, nx, ny);
    await yieldFrame();
    for (let iy = 0; iy < ny; iy++) for (let ix = 0; ix < nx; ix++) blurLine(a, tmp, ix + nx * iy, sxy, nz);
    await yieldFrame();
  }
}

/** Доли ячеек [o + i·VOX, o + (i+1)·VOX], накрытые отрезком [lo, hi]; диапазон ячеек — в rng. */
function cover(lo: number, hi: number, o: number, n: number, f: Float32Array, rng: number[]): boolean {
  if (hi - lo < MIN_THICK) {
    const m = (lo + hi) / 2;
    lo = m - MIN_THICK / 2;
    hi = m + MIN_THICK / 2;
  }
  const a = Math.max(0, Math.floor((lo - o) / VOX));
  const b = Math.min(n - 1, Math.ceil((hi - o) / VOX) - 1);
  if (a > b) return false;
  for (let i = a; i <= b; i++) {
    const c0 = o + i * VOX;
    f[i] = Math.max(0, Math.min(hi, c0 + VOX) - Math.max(lo, c0)) / VOX;
  }
  rng[0] = a;
  rng[1] = b;
  return true;
}

const TOP_VS = /* glsl */ `
varying float vY;
void main() {
	vec4 p = vec4( position, 1.0 );
	#ifdef USE_INSTANCING
		p = instanceMatrix * p;
	#endif
	vec4 w = modelMatrix * p;
	vY = w.y;
	gl_Position = projectionMatrix * viewMatrix * w;
}`;

const TOP_FS = /* glsl */ `
varying float vY;
void main() {
	float h = floor( clamp( ( vY - ${TOP_Y0.toFixed(1)} ) / ${(TOP_Y1 - TOP_Y0).toFixed(1)}, 0.0, 1.0 ) * 65535.0 + 0.5 );
	float hi = floor( h / 256.0 );
	gl_FragColor = vec4( hi / 255.0, ( h - hi * 256.0 ) / 255.0, 0.0, 1.0 );
}`;

/**
 * Снимок уровня сверху (ортокамера, сетка карты): высота самой верхней поверхности в каждом
 * столбце, −∞ — пусто. Только слой 0 (крыши, навесы; без леса и интерьера), без своих
 * шейдеров (небо, вода, пар, ореолы). Один проход отрисовки ~200 × 190 пикселей.
 */
function topHeights(level: Level, x0: number, z0: number, nx: number, nz: number): Float32Array | null {
  const r = mainRenderer;
  if (!r) return null;
  const cam = new THREE.OrthographicCamera(x0, x0 + nx * VOX, -z0, -(z0 + nz * VOX), 0.1, 80);
  cam.position.set(0, 60, 0);
  cam.up.set(0, 0, -1); // экран: вправо — +x, вверх — −z
  cam.lookAt(0, 0, 0);
  cam.updateMatrixWorld();
  const rt = new THREE.WebGLRenderTarget(nx, nz, { depthBuffer: true });
  const mat = new THREE.ShaderMaterial({ vertexShader: TOP_VS, fragmentShader: TOP_FS, side: THREE.DoubleSide });
  const tmp = new THREE.Scene();
  tmp.overrideMaterial = mat;
  const group = level.group;
  const parent = group.parent;
  const hidden: THREE.Object3D[] = [];
  // свои шейдеры (небо, вода, пар, ореолы) и стекло (кровля зала аэро-гидро — стеклянная)
  const skip = (x: THREE.Material) => (x as THREE.ShaderMaterial).isShaderMaterial || (x.transparent && x.opacity < 0.95);
  group.traverse((o) => {
    const m = (o as THREE.Mesh).material as THREE.Material | THREE.Material[] | undefined;
    const own = Array.isArray(m) ? m.some(skip) : m ? skip(m) : false;
    if (own && o.visible) {
      o.visible = false;
      hidden.push(o);
    }
  });
  const prevTarget = r.getRenderTarget();
  const prevColor = r.getClearColor(new THREE.Color());
  const prevAlpha = r.getClearAlpha();
  const buf = new Uint8Array(nx * nz * 4);
  try {
    tmp.add(group);
    r.setRenderTarget(rt);
    r.setClearColor(0x000000, 0);
    r.clear();
    r.render(tmp, cam);
    r.readRenderTargetPixels(rt, 0, 0, nx, nz, buf);
  } finally {
    r.setRenderTarget(prevTarget);
    r.setClearColor(prevColor, prevAlpha);
    if (parent) parent.add(group);
    for (const o of hidden) o.visible = true;
    rt.dispose();
    mat.dispose();
  }
  const out = new Float32Array(nx * nz).fill(-Infinity);
  for (let row = 0; row < nz; row++) {
    const iz = nz - 1 - row; // строка 0 — низ кадра (+z)
    for (let ix = 0; ix < nx; ix++) {
      const i = (row * nx + ix) * 4;
      if (buf[i + 3] === 0) continue;
      out[ix + iz * nx] = ((buf[i] * 256 + buf[i + 1]) / 65535) * (TOP_Y1 - TOP_Y0) + TOP_Y0;
    }
  }
  return out;
}

/** Морфология маски 3 × 3: erode — остаются клетки, у которых все соседи есть; dilate — наоборот. */
function morph(src: Uint8Array, nx: number, nz: number, erode: boolean): Uint8Array {
  const out = new Uint8Array(src.length);
  for (let iz = 0; iz < nz; iz++) {
    for (let ix = 0; ix < nx; ix++) {
      let v = erode ? 1 : 0;
      for (let dz = -1; dz <= 1 && v === (erode ? 1 : 0); dz++) {
        for (let dx = -1; dx <= 1; dx++) {
          const x = Math.min(nx - 1, Math.max(0, ix + dx));
          const z = Math.min(nz - 1, Math.max(0, iz + dz));
          const s = src[x + z * nx];
          if (erode ? s === 0 : s === 1) {
            v = erode ? 0 : 1;
            break;
          }
        }
      }
      out[ix + iz * nx] = v;
    }
  }
  return out;
}

/**
 * Объёмная карта: R — заполненность для затенения углов (рельеф и чаши снизу, коллайдеры
 * уровня без дверей и подвижного; размытие 3 × 3 × 3 дважды — радиус ~1 м), G — видно ли
 * небо (под крышей — 0; мелочь уже 1 м — столбы, фонари, гирлянды — не крыша; размытие
 * четырежды). ~1,2 млн ячеек по 2 байта; на ПК — около 0,2 с работы, кусками между кадрами
 * (заставка не замирает), после первого кадра.
 */
export async function buildAmbientVolume(level: Level): Promise<void> {
  const t0 = performance.now();
  const bd = level.bounds;
  const x0 = bd.minX - VOL_PAD;
  const z0 = bd.minZ - VOL_PAD;
  const nx = Math.ceil((bd.maxX + VOL_PAD - x0) / VOX);
  const nz = Math.ceil((bd.maxZ + VOL_PAD - z0) / VOX);
  const ny = Math.ceil((VOL_Y1 - VOL_Y0) / VOX);
  const sxy = nx * ny;
  const N = sxy * nz;
  const occ = new Float32Array(N);
  const ground = new Float32Array(nx * nz);

  // земля: рельеф или дно чаши, верхняя ячейка — долей
  for (let iz = 0; iz < nz; iz++) {
    const wz = z0 + (iz + 0.5) * VOX;
    for (let ix = 0; ix < nx; ix++) {
      const wx = x0 + (ix + 0.5) * VOX;
      const g = level.swimFloorAt(wx, wz) ?? level.baseHeightAt(wx, wz);
      ground[ix + iz * nx] = g;
      const fy = Math.min(ny, Math.max(0, (g - VOL_Y0) / VOX));
      const full = Math.floor(fy);
      const base = ix + iz * sxy;
      for (let iy = 0; iy < full; iy++) occ[base + iy * nx] = 1;
      if (full < ny) occ[base + full * nx] = fy - full;
    }
  }
  await yieldFrame();

  // коллайдеры: доля ячейки, накрытая боксом; пересечения — не больше 1
  const fx = new Float32Array(nx);
  const fy = new Float32Array(ny);
  const fz = new Float32Array(nz);
  const rx = [0, 0];
  const ry = [0, 0];
  const rz = [0, 0];
  let boxes = 0;
  for (const c of level.allColliders()) {
    if (c.off) continue;
    if (!cover(c.minX, c.maxX, x0, nx, fx, rx)) continue;
    if (!cover(c.minY, c.maxY, VOL_Y0, ny, fy, ry)) continue;
    if (!cover(c.minZ, c.maxZ, z0, nz, fz, rz)) continue;
    boxes++;
    for (let iz = rz[0]; iz <= rz[1]; iz++) {
      for (let iy = ry[0]; iy <= ry[1]; iy++) {
        const w = fz[iz] * fy[iy];
        if (w <= 0) continue;
        const row = nx * iy + sxy * iz;
        for (let ix = rx[0]; ix <= rx[1]; ix++) {
          const v = occ[row + ix] + w * fx[ix];
          occ[row + ix] = v > 1 ? 1 : v;
        }
      }
    }
  }
  await yieldFrame();
  await blurVolume(occ, nx, ny, nz, 2);

  // небо: крыша — верхняя поверхность выше земли на ROOF_MIN; узкое (< 1 м) — не крыша
  const sky = new Float32Array(N).fill(1);
  let roofed = 0;
  const top = topHeights(level, x0, z0, nx, nz);
  let covered: Uint8Array | null = null;
  if (top) {
    const raw = new Uint8Array(nx * nz);
    for (let i = 0; i < raw.length; i++) raw[i] = top[i] > ground[i] + ROOF_MIN ? 1 : 0;
    covered = morph(morph(raw, nx, nz, true), nx, nz, false);
    for (let iz = 0; iz < nz; iz++) {
      for (let ix = 0; ix < nx; ix++) {
        const c = ix + iz * nx;
        if (!covered[c]) continue;
        roofed++;
        const lim = Math.min(ny, Math.max(0, Math.ceil((top[c] - 0.2 - VOL_Y0) / VOX - 0.5)));
        for (let iy = 0; iy < lim; iy++) sky[ix + nx * iy + sxy * iz] = 0;
      }
    }
    await yieldFrame();
    await blurVolume(sky, nx, ny, nz, 4);
  }

  const data = new Uint8Array(N * 2);
  for (let i = 0; i < N; i++) {
    data[2 * i] = Math.round(Math.min(1, occ[i]) * 255);
    data[2 * i + 1] = Math.round(Math.min(1, sky[i]) * 255);
  }
  const base = flatBaseline() + 0.01;
  U.slVol.value.dispose();
  U.slVol.value = volumeTexture(data, nx, ny, nz);
  U.slVolMin.value.set(x0, VOL_Y0, z0);
  U.slVolInv.value.set(1 / (nx * VOX), 1 / (ny * VOX), 1 / (nz * VOX));
  U.slAo.value.set(0, base, AO_K, AO_MIN);
  aoFadeStart = performance.now();
  Object.assign(debug, { nx, ny, nz, roof: top, covered, ms: Math.round(performance.now() - t0) });
  console.info(`[light] карта ${nx}×${ny}×${nz}: коллайдеров ${boxes}, под крышей ${(roofed * VOX * VOX).toFixed(0)} м², база ${base.toFixed(3)}, готова за ${debug.ms} мс (кусками между кадрами)`);
}

/** Ореол: точка, размер (м), цвет (как на экране) и сила. */
export interface Halo {
  x: number;
  y: number;
  z: number;
  size: number;
  color: number;
  strength: number;
}

const HALO_VS = /* glsl */ `
uniform float fogNear;
uniform float fogFar;
varying vec2 vUv;
varying vec3 vColor;
void main() {
	vUv = position.xy * 2.0;
	vec4 c = modelViewMatrix * instanceMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	float size = length( instanceMatrix[ 0 ].xyz );
	float dist = length( c.xyz );
	// чуть к камере — плафон и кронштейн не режут ореол
	c.xyz -= c.xyz / max( dist, 1e-3 ) * min( size * 0.35, dist * 0.5 );
	c.xy += position.xy * size;
	gl_Position = projectionMatrix * c;
	#ifdef USE_INSTANCING_COLOR
		vColor = instanceColor * ( 1.0 - smoothstep( fogNear, fogFar, dist ) );
	#else
		vColor = vec3( 0.0 );
	#endif
}`;

const HALO_FS = /* glsl */ `
varying vec2 vUv;
varying vec3 vColor;
void main() {
	float r2 = dot( vUv, vUv );
	if ( r2 > 1.0 ) discard;
	float a = ( exp( - r2 * 5.0 ) * 0.5 + exp( - r2 * 36.0 ) ) * ( 1.0 - r2 );
	gl_FragColor = vec4( vColor * a, 1.0 );
}`;

/**
 * Ореолы ламп и гирлянд — один вызов отрисовки: плоскости к камере, сложение с кадром,
 * тают в тумане. Цвет — уже экранный (без перевода в линейный и тон-маппинга).
 */
export function makeHalos(list: Halo[], fogNear: number, fogFar: number): THREE.InstancedMesh {
  const mat = new THREE.ShaderMaterial({
    uniforms: { fogNear: { value: fogNear }, fogFar: { value: fogFar } },
    vertexShader: HALO_VS,
    fragmentShader: HALO_FS,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), mat, Math.max(1, list.length));
  const m = new THREE.Matrix4();
  const c = new THREE.Color();
  list.forEach((h, i) => {
    m.makeScale(h.size, h.size, h.size).setPosition(h.x, h.y, h.z);
    mesh.setMatrixAt(i, m);
    mesh.setColorAt(i, c.setHex(h.color, THREE.LinearSRGBColorSpace).multiplyScalar(h.strength));
  });
  mesh.count = list.length;
  mesh.renderOrder = 2;
  return mesh;
}
