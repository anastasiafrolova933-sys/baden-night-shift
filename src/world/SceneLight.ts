import * as THREE from 'three';
import type { Level } from './Level';
import { SKY_LIGHT } from './SkyLight';
import { WIND } from './Wind';

export const winterPanorama = { value: null as THREE.DataTexture | null };
import { buildNightMap, type NightMap } from './NightMap';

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
 * 4. Износ (с 07.12.2026) — та же выборка той же карты, ещё два канала:
 *    B — высота над рельефом (−0,5…3 м), A — мокро у чаш и уличных дверей / протоптано
 *    (0,5 — ничего). Только на неподвижном уровне (markWear): снег на выступах выше роста и
 *    в углах ниже, у стен на земле — намёт; грязь и брызги снизу стен, подтёки; у бассейнов
 *    и входов мокро и блестит (отражает небо), на улице дальше от воды — наледь; на мощении
 *    и настилах — снег в швах и пятна слежавшегося снега; тропинки по снегу; крупные пятна
 *    против повтора текстур. Без новых текстур и новых выборок — только арифметика в шейдере.
 * 5. Ночь (с 07.12.2026) — плоская ночная карта той же сетки (NightMap.ts), одна выборка, только
 *    пока slRoom > 0 (вечером её нет): в помещениях — свет светильников сверху (пятна на полу под
 *    лампами и абажурами, вдали — тусклее), сами светильники ярче; снаружи у земли — свет из окон
 *    (тёплое пятно перед витражами, со стороны окон: на мощении, снегу, зомби).
 *
 * Подключение: installSceneLight(renderer) — сразу после создания рендерера, до уровня;
 * markWear(уровень) — после постройки уровня, до прогрева шейдеров;
 * buildAmbientVolume(level) — после первого кадра (свет плавно «проявляется»);
 * syncLamps(глаз) — каждый кадр перед отрисовкой. Материалы со своим onBeforeCompile
 * (склейка статики, хвоя) зовут sceneShader сами.
 */

/** Сколько ламп одновременно в шейдере (ближайшие к камере). */
const SL_MAX = 12;
/** Объёмная карта: шаг, высоты, запас за границей арены, м. */
const VOX = 0.8; // 188 м по X с полями укладываются в 256 слоёв WebGL2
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
/** Канал высоты над рельефом: от −H_LO до H_SPAN − H_LO, м (линеен по высоте — точен при выборке). */
const H_LO = 0.5;
const H_SPAN = 3.5;
/** Мокро от края воды на столько, м (ближе — плёнка и лужи, дальше на улице — наледь). */
const WET_R = 2.6;
/** Слякоть у уличных дверей: пятно такого радиуса, м. */
const DOOR_R = 2.4;
/**
 * Ночь (ночная карта NightMap.ts, с 07.12.2026) — доли тёплой заливки помещений slRoom: свет
 * светильников сверху (на пол под ними), свет из окон на улице; заливка помещения вдали от
 * светильников и прибавка у них (× карта 0…1). Подбор по кадрам 07.12.2026: при 1,2 и 2,6 на
 * фоне луны и неба прибавки не видно.
 */
const NIGHT_DOWN = 2.0;
const NIGHT_WIN = 7.0;
const ROOM_LO = 0.55;
const ROOM_HI = 0.75;
/**
 * Тропинки по снегу (x, z начала и конца, ширина), только по голому снегу — не по плиткам,
 * настилам и под крышей. Где ходят от дверей и площади к бассейнам (снимок сверху 07.12.2026).
 */
const PATHS: ReadonlyArray<readonly [number, number, number, number, number]> = [
  [20.5, -13.5, 33, -18.5, 1.7],  // площадь → детский бассейн
  [20.5, -9.5, 30, -14.5, 1.3],   // площадь → мимо шезлонгов на газоне
  [57.6, -18, 57.4, -22.5, 1.5],  // дверь БК (у аэро) → настил бассейна
  [62.3, 1.7, 63.6, -7, 1.4],     // боковая дверь БК → вдоль ограды …
  [63.6, -7, 64.2, -22.5, 1.4],   // … → к настилу бассейна
];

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
  t.format = THREE.RGBAFormat;
  t.type = THREE.UnsignedByteType;
  t.minFilter = THREE.LinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.unpackAlignment = 1;
  t.needsUpdate = true;
  return t;
}

/** Плоская карта (ночная): RGBA по байту, сглаживание между ячейками, края — повтором. */
function planeTexture(data: Uint8Array<ArrayBuffer>, nx: number, nz: number): THREE.DataTexture {
  const t = new THREE.DataTexture(data, nx, nz, THREE.RGBAFormat, THREE.UnsignedByteType);
  t.minFilter = THREE.LinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.wrapS = THREE.ClampToEdgeWrapping;
  t.wrapT = THREE.ClampToEdgeWrapping;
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
  wetSky: winterPanorama,
  wetDay: SKY_LIGHT.uniforms.uSkyLight,
  slPoolTime: WIND.uniforms.uWindTime,
  slPool: { value: planeTexture(new Uint8Array([128,128,0,0]), 1, 1) },
  slLamps: { value: Array.from({ length: SL_MAX }, () => ({ pos: new THREE.Vector4(), col: new THREE.Vector3() })) },
  slCount: { value: 0 },
  slVol: { value: volumeTexture(new Uint8Array([0, 255, 0, 128]), 1, 1, 1) },
  slVolMin: { value: new THREE.Vector3() },
  slVolInv: { value: new THREE.Vector3(1, 1, 1) },
  /** x — доля эффекта (0 — выкл.), y — база (ровная поверхность), z — сила, w — предел. */
  slAo: { value: new THREE.Vector4(0, 1, AO_K, AO_MIN) },
  /** Под крышей: x — свет неба, y — отражения неба. */
  slSky: { value: new THREE.Vector2(INDOOR_SKY, INDOOR_ENV) },
  /** Износ: доля (0 — выкл., для проверок ?debug). */
  slWearK: { value: 1 },
  /**
   * Свет в помещениях ночью (с 07.12.2026, Night.ts): тёплая заливка под крышей вместо
   * ушедшего света неба — внутри горит свет, а снаружи темно. Вечером — ноль.
   */
  slRoom: { value: new THREE.Color(0, 0, 0) },
  /**
   * Ночная карта (NightMap.ts, с 07.12.2026): R — свет светильников в помещении, G — свет из
   * окон на улице, BA — направление к окнам. Строится вместе с объёмной.
   */
  slNight: { value: planeTexture(new Uint8Array([0, 0, 128, 128]), 1, 1) },
  /**
   * x — карта готова (0 — заливка помещений ровная, как до неё); y — ночью светильники под
   * крышей ярче (прибавка к свечению материалов, Night.ts → setRoomGlow; вечером 0).
   */
  slNightK: { value: new THREE.Vector2(0, 0) },
};

/** Ночь (Night.ts): прибавка к свечению материалов под крышей — лампы, абажуры, панели «горят». */
export function setRoomGlow(k: number): void {
  U.slNightK.value.y = k;
}

/** Ночь (Night.ts): тёплая заливка помещений, линейный цвет × сила. */
export const ROOM_LIGHT: THREE.Color = U.slRoom.value;

// Материалы сцены и пар получают один снимок ближайших источников на весь кадр.
export const LAMP_UNIFORMS = { slLamps: U.slLamps, slCount: U.slCount };
export const LAMP_GLSL = /* glsl */ `
#define SL_MAX ${SL_MAX}
struct SlLamp { vec4 pos; vec3 col; };
uniform SlLamp slLamps[ SL_MAX ];
uniform int slCount;
`;

const FRAG_DECL = /* glsl */ `
${LAMP_GLSL}
varying vec3 vSlPos;
uniform sampler3D slVol;
uniform vec3 slVolMin;
uniform vec3 slVolInv;
uniform vec4 slAo;
uniform vec2 slSky;
uniform vec3 slRoom;
uniform sampler2D slNight;
uniform vec2 slNightK;
#ifdef SL_WEAR
uniform float slWearK;
uniform sampler2D slPool;
uniform float slPoolTime;
#ifdef SL_PAVING
  uniform sampler2D wetSky;
  uniform float wetDay;
#endif
float slHash( vec2 p ) {
	vec3 q = fract( p.xyx * 0.1031 );
	q += dot( q, q.yzx + 33.33 );
	return fract( ( q.x + q.y ) * q.z );
}
float slNoise( vec2 p ) {
	vec2 i = floor( p );
	vec2 f = fract( p );
	f = f * f * ( 3.0 - 2.0 * f );
	return mix( mix( slHash( i ), slHash( i + vec2( 1.0, 0.0 ) ), f.x ),
		mix( slHash( i + vec2( 0.0, 1.0 ) ), slHash( i + 1.0 ), f.x ), f.y );
}
#endif`;

/**
 * Выборка карты — до расчёта света (после свечения материала): заполненность и небо нужны
 * затенению (FRAG_AO), высота и «мокро» — износу, который правит цвет, шероховатость и
 * нормаль поверхности, пока свет ещё не посчитан.
 */
const FRAG_SAMPLE = /* glsl */ `
vec4 slV = vec4( 0.0, 1.0, 0.0, 0.5 );
float slSee = 1.0;
float slIn = 0.0;
vec3 slNw = inverseTransformDirection( normal, viewMatrix );
if ( slAo.x > 0.0 ) {
	vec3 slUa = ( vSlPos + slNw * ${PROBE.toFixed(2)} - slVolMin ) * slVolInv;
	vec3 slUs = ( vSlPos + slNw * ${SKY_PROBE.toFixed(2)} - slVolMin ) * slVolInv;
	if ( all( greaterThanEqual( slUa, vec3( 0.0 ) ) ) && all( lessThanEqual( slUa, vec3( 1.0 ) ) ) ) {
		slV = texture( slVol, slUa );
		slIn = 1.0;
	}
	if ( all( greaterThanEqual( slUs, vec3( 0.0 ) ) ) && all( lessThanEqual( slUs, vec3( 1.0 ) ) ) ) slSee = texture( slVol, slUs ).g;
}
// ночная карта (NightMap.ts): R — свет светильников в помещении, G — свет из окон, BA — к окнам.
// Только ночью (slRoom > 0): вечером выборки нет
vec4 slNm = vec4( 0.0, 0.0, 0.5, 0.5 );
if ( slNightK.x > 0.0 && slRoom.g > 0.0 && slAo.x > 0.0 ) {
	slNm = texture( slNight, ( vSlPos.xz + slNw.xz * ${PROBE.toFixed(2)} - slVolMin.xz ) * slVolInv.xz );
	// светильники под крышей ночью ярче: свечение материалов (лампы, абажуры, панели) — с прибавкой
	totalEmissiveRadiance *= 1.0 + slNightK.y * ( 1.0 - slSee );
}
#ifdef SL_WEAR
// размер пикселя на поверхности, м — край пятен снега чёткий вблизи и без «лесенки» вдали
// (производная — до ветвления, где все пиксели квадрата считают одно и то же)
float slPx = length( fwidth( vSlPos ) );
if ( slIn * slWearK > 0.0 ) {
	vec3 slNg = inverseTransformDirection( nonPerturbedNormal, viewMatrix );
	// высота точки над рельефом (выборка была на PROBE вдоль нормали); ниже рельефа — чаши, без износа
	float slH = slV.b * ${H_SPAN.toFixed(2)} - ${H_LO.toFixed(2)} - ${PROBE.toFixed(2)} * slNw.y;
  #ifdef SL_PAVING
    // Площадь у входа — второй этаж над склоном. Считаем высоту над
    // настилом, иначе карта рельефа покрывает плитку снегом как крышу.
    if (vSlPos.x > 60.6 && vSlPos.x < 83.5 && vSlPos.z > -16.57 && vSlPos.z < -1.5
        && abs(vSlPos.y - 2.814) < .02) slH = 0.;
  #endif
	float slK = slAo.x * slWearK * smoothstep( -0.45, -0.3, slH );
	// зелёное (искусственный газон у купели БК, растения) — без износа: белое на ярко-зелёном —
	// камуфляж, а не снег; цвет здесь уже с цветом вершин (склейка статики красит ими)
	slK *= 1.0 - smoothstep( 1.3, 1.8, diffuseColor.g / max( max( diffuseColor.r, diffuseColor.b ), 0.004 ) );
	float slOut = smoothstep( 0.5, 0.9, slSee );
	float slUp = smoothstep( 0.6, 0.9, slNg.y );
	float slVert = 1.0 - smoothstep( 0.3, 0.6, abs( slNg.y ) );
	float slOcc = max( slV.r - slAo.y, 0.0 );
	float slWet = clamp( slV.a * 2.0 - 1.0, 0.0, 1.0 );
	float slPath = clamp( 1.0 - slV.a * 2.0, 0.0, 1.0 );
	// Отсвет воды только на стороне бортика или стены, обращённой к чаше.
	// Направление и высота хранятся с весом, чтобы фильтрация у края
	// соседнего этажа не стягивала свет на нижний уровень.
	if (slVert*slWet>.015 && slPx<.19) {
		vec4 bounce = texture2D(slPool,(vSlPos.xz-slVolMin.xz)*slVolInv.xz);
		float lift = vSlPos.y-8.*bounce.b/max(.02,bounce.a);
		float facing = max(0.,dot(slNg.xz,2.*bounce.rg-1.));
		float falloff = smoothstep(-.16,.045,lift)*(1.-smoothstep(.2,2.7,lift));
		float k = facing*falloff*slVert*slAo.x*(1.-smoothstep(.05,.19,slPx));
		if (k>.003) {
			vec2 uv = vec2(dot(vSlPos.xz,vec2(.91,.82)),vSlPos.y)*vec2(4.4,6.6);
			vec2 phase = uv+1.35*sin(uv.yx*1.67+vec2(.89,-1.03)*slPoolTime);
			float caustic = abs(dot(sin(phase + slPoolTime*vec2(.73,.96)),vec2(.72,.58)));
			float thread = 1.-smoothstep(.035,.19+slPx*3.,caustic);
			totalEmissiveRadiance += vec3(.034,.29,.33)*(.14+diffuseColor.rgb)*k*(.32+.75*thread);
		}
	}
	// шум: на горизонтали — по плану, на стене — вдоль стены и вверх (снег-рельеф — горизонталь)
	#ifdef SL_SNOWFIELD
	vec2 slQ = vSlPos.xz;
	#else
	float slAl = dot( vSlPos.xz, vec2( - slNg.z, slNg.x ) ) / max( length( slNg.xz ), 1e-3 );
	bool slFlat = abs( slNg.y ) > 0.5;
	vec2 slQ = slFlat ? vSlPos.xz : vec2( slAl, vSlPos.y );
	#endif
	float slN = slNoise( slQ * 1.3 + 7.0 );
	float slM = sin( slQ.x * 0.21 + 2.0 * sin( slQ.y * 0.13 ) ) * sin( slQ.y * 0.17 + 2.0 * sin( slQ.x * 0.11 ) );
	// 1. крупные мягкие пятна — повтор текстуры не бросается в глаза
	diffuseColor.rgb *= 1.0 + slM * mix( 0.035, 0.08, slUp ) * slK;
	// 2. грязь и брызги снизу стен (под крышей слабее): темнее и бурее; подтёки по фасадам снаружи.
	// У снега (рельеф, сугробы) стен нет — ни грязи, ни второго шума (рельеф — большая часть кадра)
	float slDirt = 0.0;
	#ifndef SL_SNOWFIELD
	// второй шум: на стене — вытянутые вниз подтёки, на полу — крупные пятна снега
	float slN2 = slNoise( slFlat ? vSlPos.xz * 0.33 - 3.0 : vec2( slAl * 2.3, vSlPos.y * 0.22 ) );
	slDirt = slVert * ( 1.0 - smoothstep( 0.0, 0.2 + 0.45 * slN, slH ) ) * mix( 0.35, 1.0, slOut ) * ( 1.0 - slWet ) * slK;
	float slStreak = slVert * slOut * smoothstep( 0.6, 1.2, slH ) * smoothstep( 0.55, 0.9, slN2 ) * slK;
	float slLum = dot( diffuseColor.rgb, vec3( 0.2126, 0.7152, 0.0722 ) );
	diffuseColor.rgb = mix( diffuseColor.rgb, slLum * vec3( 1.1, 0.95, 0.75 ), slDirt * 0.45 ) * ( 1.0 - 0.5 * slDirt - 0.12 * slStreak );
	#ifdef STANDARD
		roughnessFactor = mix( roughnessFactor, 1.0, slDirt * 0.25 );
	#endif
	#endif
	// 3. у бассейнов и уличных дверей мокро: темнее, плёнка и лужи блестят; на улице дальше от
	// воды — наледь. Сверху мокнет всё (и крыльцо), стены — только снизу
	float slW = slWet * mix( 1.0 - smoothstep( 0.2, 0.6, slH ), 1.0, slUp ) * slK;
	float slFilm = slUp * smoothstep( 0.45, 0.7, slW + ( slN - 0.5 ) * 0.5 );
	#ifdef SL_PAVING
		// Частично оттаявшее мощение. Рваный край остаётся на месте при движении камеры.
    vec2 grainQ = slQ * mat2(.86, .51, -.51, .86);
    float grains = slNoise(grainQ * 8.3) * .68 + slNoise(grainQ * 26.) * .32;
    float thaw = smoothstep(.51, .68, .47 * slN + .39 * slN2 + .22 * grains);
		float slMelt = thaw * slUp * slOut * slK * (1. - smoothstep(.22, .58, slH));
		slW = max(slW, slMelt * .76);
		slFilm = max(slFilm, slMelt * .86);
	#endif
	float slIce = slOut * slUp * smoothstep( 0.05, 0.3, slW ) * ( 1.0 - smoothstep( 0.45, 0.65, slW ) ) * smoothstep( 0.45, 0.7, slN );
	diffuseColor.rgb *= 1.0 - 0.5 * slW * ( 1.0 - slIce );
	diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.22, 0.27, 0.32 ), slIce * 0.4 );
	#ifdef STANDARD
		roughnessFactor = mix( roughnessFactor, 0.08, max( slFilm, slIce * 0.8 ) );
	#endif
	// 4. снег: выше роста — почти весь выступ, ниже — в углах; на земле — намёт у стен.
	// На самом снегу (рельеф, сугробы, снежные крыши) — не нужен: только стёр бы его рисунок
	#ifdef SL_SNOWFIELD
    // Пологие волны наста крупнее повторов мелкого зерна и привязаны к миру.
    float crust = slNoise(slQ * vec2(.64, 1.21) + vec2(slM, slN) * .32);
    float powder = slNoise(slQ * 5.12 + vec2(slN, crust));
    diffuseColor.rgb *= 1. + (.11 * (crust - .5) + .075 * (powder - .5)) * slK;
    float blue = (1. - slOut) * .11 + .16 * smoothstep(.015, .116, slOcc);
    diffuseColor.rgb *= 1. - vec3(1.,.72,.35) * slK * blue;
  #endif
  float slLedge = smoothstep( 0.2, 0.35, slH );
	float slSnow = 0.0;
	float slPk = 0.0;
	// снег и утоптанное сглаживают рельеф текстуры: доли копятся, нормаль — один раз в конце
	float slSmooth = 1.0;
	#ifndef SL_SNOWFIELD
	float slAcc = max( smoothstep( 1.5, 2.0, slH ), smoothstep( 0.02, 0.12, slOcc ) * mix( 0.8, 1.0, slLedge ) );
	slSnow = slUp * slOut * ( 1.0 - slW ) * smoothstep( 0.35, 0.6, slAcc * ( 0.4 + 0.8 * slN ) ) * slK;
	diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.38, 0.4, 0.44 ) * ( 0.9 + 0.2 * slN ), slSnow );
	#ifdef STANDARD
		roughnessFactor = mix( roughnessFactor, 0.85, slSnow );
		metalnessFactor = mix( metalnessFactor, 0.0, slSnow );
	#endif
	slSmooth *= 1.0 - slSnow * 0.8;
	// 4б. на мощении и настилах снаружи: снег в швах (где нормаль рельефа круто уходит от
	// плоскости; под снегом швов не видно) и пятна слежавшегося снега
	float slFloor = slUp * slOut * ( 1.0 - slLedge ) * ( 1.0 - slW ) * slK;
	float slGroove = smoothstep( 0.015, 0.08, 1.0 - dot( normal, nonPerturbedNormal ) ) * ( 1.0 - slSnow );
	// край пятна — чёткий (пара сантиметров или пиксель) и рваный (мелкий шум), по швам снег
	// заходит дальше; пятна — около шестой части мощения
	float slPe = 0.006 + 0.45 * slPx;
	float slPatch = smoothstep( 0.68 - slPe, 0.68 + slPe, slN2 * 0.68 + slN * 0.26 + slGroove * 0.06 + slNoise(slQ * 9.7) * .065 );
	slPk = slFloor * max( slGroove * 0.8, slPatch * 0.92 );
  #ifdef SL_PAVING
    float packed = .5 * slN2 + .28 * slN + .22 * grains + .085 * slGroove;
    slPk = slFloor * max(slGroove * .7, .94 * smoothstep(.545-slPe, .615+slPe, packed));
  #endif
	diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.34, 0.36, 0.4 ) * ( 0.92 + 0.16 * slN ), slPk );
	slSmooth *= 1.0 - slPk * 0.75;
	#ifdef STANDARD
		roughnessFactor = mix( roughnessFactor, 0.7, slPk );
		metalnessFactor = mix( metalnessFactor, 0.0, slPk );
	#endif
	#endif
	// 5. тропинки по снегу: утоптанная середина — серее, голубее, глаже; по краю — рыхлый валик
	float slTrod = slPath * slUp * ( 1.0 - slLedge ) * slK;
	float slCore = smoothstep( 0.35, 0.75, slTrod * ( 0.6 + 0.8 * slN ) );
	float slBerm = smoothstep( 0.05, 0.25, slTrod ) * ( 1.0 - slCore );
	diffuseColor.rgb *= mix( vec3( 1.0 + 0.1 * slBerm ), vec3( 0.64, 0.68, 0.75 ), slCore );
	slSmooth *= 1.0 - slCore * 0.7;
	normal = normalize( mix( normal, nonPerturbedNormal, 1.0 - slSmooth ) );
	#ifdef STANDARD
		roughnessFactor *= 1.0 - 0.35 * slCore;
	#endif
	// мокрое и лёд отражают небо (у плиток своей карты отражений нет): по Френелю — издали
	// и под острым углом ярче; тот же свет неба, что у полусферы сцены
	#if NUM_HEMI_LIGHTS > 0
		float slGloss = max( slFilm, slIce * 0.7 );
		if ( slGloss > 0.0 ) {
			vec3 slE = normalize( cameraPosition - vSlPos );
			float slFr = 0.02 + 0.98 * pow( 1.0 - max( dot( slNg, slE ), 0.0 ), 5.0 );
			vec3 slRw = reflect( - slE, slNg );
			vec3 slSkyL = mix( hemisphereLights[ 0 ].groundColor, hemisphereLights[ 0 ].skyColor, smoothstep( -0.05, 0.35, slRw.y ) ) * RECIPROCAL_PI;
			#ifdef SL_PAVING
				vec3 winterDir = reflect(-slE, normalize(mix(slNg, slNw, .072)));
				vec2 wetUv = vec2(atan(winterDir.z,winterDir.x)*.15915494+.53,
					asin(clamp(winterDir.y,-.999,.999))*.31830989+.5);
				vec3 blur = textureLod(wetSky, wetUv, 1.7 + slN * 1.2).rgb;
				blur = blur / (1.5 + blur) * vec3(.58,.68,.82) * wetDay;
				slSkyL = mix(slSkyL, blur, slOut);
				slFr = .048 + .67 * pow(1.0 - clamp(dot(slNg,slE), 0.0, 1.0), 3.);
			#endif
			reflectedLight.indirectSpecular += slSkyL * ( slFr * slGloss );
		}
	#endif
	// проверка (?debug, __light.setWear(2)): маски цветом — R грязь, G снег, B мокро и тропинки
	if ( slWearK > 1.5 ) { diffuseColor.rgb = vec3( 0.0 ); totalEmissiveRadiance = vec3( slDirt, max( slSnow, slPk ), max( slW, slCore ) ); }
}
#endif`;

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
// ночь (NightMap.ts): в помещении — свет светильников сверху (пятна на полу под ними), снаружи
// у земли (до ~3 м) — свет из окон, со стороны окон. Один источник: направления смешаны по силе
if ( slNightK.x > 0.0 && slRoom.g > 0.0 && slAo.x > 0.0 ) {
	float slHn = slIn > 0.0 ? slV.b * ${H_SPAN.toFixed(2)} - ${H_LO.toFixed(2)} - ${PROBE.toFixed(2)} * slNw.y : 0.0;
	float slIr = ${NIGHT_DOWN.toFixed(2)} * slNm.r * ( 1.0 - slSee );
	float slOr = ${NIGHT_WIN.toFixed(2)} * slNm.g * slSee * ( 1.0 - smoothstep( 2.2, 3.4, slHn ) );
	if ( slIr + slOr > 1e-3 ) {
		vec3 slDo = normalize( vec3( slNm.b * 2.0 - 1.0, 0.7, slNm.a * 2.0 - 1.0 ) );
		vec3 slDw = normalize( mix( slDo, vec3( 0.0, 1.0, 0.0 ), slIr / ( slIr + slOr ) ) );
		directLight.direction = normalize( ( viewMatrix * vec4( slDw, 0.0 ) ).xyz );
		directLight.color = slRoom * ( ( slIr + slOr ) * slAo.x );
		directLight.visible = true;
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
}
#endif`;

/**
 * Затенение углов и свет неба под крышей: рассеянный свет и отражения — полностью,
 * прямой (солнце, лампы) — на треть от затенения углов. Небо смотрится дальше от
 * поверхности (SKY_PROBE): размытая граница «крыша / открыто» не темнит наружные стены и
 * сами крыши. Выборки — из FRAG_SAMPLE (до света).
 */
const FRAG_AO = /* glsl */ `
if ( slAo.x > 0.0 ) {
	float slA = mix( 1.0, clamp( 1.0 - max( slV.r - slAo.y, 0.0 ) * slAo.z, slAo.w, 1.0 ), slAo.x );
	vec2 slS = mix( vec2( 1.0 ), mix( slSky, vec2( 1.0 ), slSee ), slAo.x );
	reflectedLight.indirectDiffuse *= slA * slS.x;
	reflectedLight.indirectSpecular *= slA * slS.y;
	reflectedLight.directDiffuse *= mix( 1.0, slA, 0.35 );
	// ночью под крышей горит свет (вечером slRoom = 0): у светильников ярче, вдали — тусклее
	float slRk = slNightK.x > 0.0 ? ${ROOM_LO.toFixed(2)} + ${ROOM_HI.toFixed(2)} * slNm.r : 1.0;
	reflectedLight.indirectDiffuse += slRoom * ( slA * slAo.x * ( 1.0 - slSee ) * slRk ) * BRDF_Lambert( material.diffuseColor );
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

/**
 * То, что three.js передаёт в onBeforeCompile (r166 — параметры программы): тексты шейдеров,
 * значения и признаки объекта. Признаки уже входят в ключ кэша программ.
 */
interface ShaderLike {
  vertexShader: string;
  fragmentShader: string;
  uniforms: Record<string, THREE.IUniform>;
  instancing?: boolean;
  skinning?: boolean;
  batching?: boolean;
  opaque?: boolean;
}

let mainRenderer: THREE.WebGLRenderer | null = null;

// Ортографическая карта солнца, диапазон 5…120 м (Level). Девять отсчётов
// дают и билинейную тень у опоры, и квадратичный B-сплайн для размытой границы.
// У неподдерживаемой версии Three остаётся исходный фрагмент, у телефона — PCF.
const contactShadows = THREE.ShaderChunk.shadowmap_pars_fragment.replace(
  /#elif defined\( SHADOWMAP_TYPE_PCF_SOFT \)[\s\S]*?(?=#elif defined\( SHADOWMAP_TYPE_VSM \))/,
  /* glsl */ `
  #elif defined( SHADOWMAP_TYPE_PCF_SOFT )
    vec2 sampleGrid = shadowCoord.xy * shadowMapSize;
    vec2 texel = 1. / shadowMapSize;
    vec2 cell = floor(sampleGrid) + .5;
    vec2 f = sampleGrid - cell;
    vec2 lo = .5 * (.5-f) * (.5-f);
    vec2 hi = .5 * (.5+f) * (.5+f);
    vec3 wx = vec3(lo.x, 1.-lo.x-hi.x, hi.x);
    vec3 wy = vec3(lo.y, 1.-lo.y-hi.y, hi.y);
    vec3 sx = vec3(max(-f.x,0.), 1.-abs(f.x), max(f.x,0.));
    vec3 sy = vec3(max(-f.y,0.), 1.-abs(f.y), max(f.y,0.));
    vec3 covered = vec3(0.);
    for (int iy = 0; iy < 3; iy++) {
      for (int ix = 0; ix < 3; ix++) {
        vec2 uv = (cell + vec2(float(ix - 1),float(iy - 1))) * texel;
        float gap = shadowCoord.z - unpackRGBAToDepth(texture2D(shadowMap, uv));
        float block = step(.000001, gap);
        float w = wx[ix] * wy[iy];
        covered += vec3(block * sx[ix] * sy[iy], block * w, w * clamp(gap * 115., 0., 5.));
      }
    }
    float separation = covered.z / max(.002, covered.y);
    float penumbra = smoothstep(.18, 3.4, separation);
    shadow = 1. - mix(covered.x, covered.y, penumbra);
  `,
);

/**
 * Подмешать лампы и затенение в шейдер освещённого материала (Lambert / Phong / Standard)
 * основного рендерера. Материалы со своим onBeforeCompile зовут это в конце своего.
 * Износ — только неподвижному непрозрачному уровню (markWear): у инстансов (шезлонги,
 * стулья, лес), персонажей и оружия рисунок в координатах мира «ехал» бы по движущемуся.
 */
export function sceneShader(mat: THREE.Material, shader: ShaderLike, renderer: THREE.WebGLRenderer): void {
  if (renderer !== mainRenderer) return; // превью оружия (Arsenal.ts) — свой рендерер, без ламп
  const m = mat as THREE.Material & { isMeshStandardMaterial?: boolean; isMeshLambertMaterial?: boolean; isMeshPhongMaterial?: boolean };
  if (!m.isMeshStandardMaterial && !m.isMeshLambertMaterial && !m.isMeshPhongMaterial) return;
  if (shader.vertexShader.includes('vSlPos')) return; // уже (цепочка onBeforeCompile)
  const wear = mat.userData.slWear === true && shader.opaque === true && !shader.instancing && !shader.skinning && !shader.batching;
  const snowField = wear && mat.userData.slSnowField === true;
  const vs = shader.vertexShader
    .replace('#include <common>', '#include <common>\nvarying vec3 vSlPos;')
    .replace('#include <worldpos_vertex>', VERT_POS);
  const fs = shader.fragmentShader
    .replace('#include <shadowmap_pars_fragment>', contactShadows)
    .replace('#include <common>', `#include <common>\n${wear ? '#define SL_WEAR\n' : ''}${snowField ? '#define SL_SNOWFIELD\n' : ''}${wear && mat.userData.paving ? '#define SL_PAVING\n' : ''}${FRAG_DECL}`)
    .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n${FRAG_SAMPLE}`)
    .replace('#include <lights_fragment_begin>', `#include <lights_fragment_begin>\n${FRAG_LAMPS}`)
    .replace('#include <aomap_fragment>', `#include <aomap_fragment>\n${FRAG_AO}`);
  if (!vs.includes('vSlPos = ') || !fs.includes('slCount') || !fs.includes('slV = texture') || !fs.includes('slS.x')) {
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
    customProgramCacheKey: (this: THREE.Material) => string;
  };
  proto.onBeforeCompile = function (this: THREE.Material, shader: ShaderLike, r: THREE.WebGLRenderer) {
    sceneShader(this, shader, r);
  };
  // износ — свой вариант шейдера: без этого материал уровня и, скажем, оружия с тем же
  // ключом получили бы одну программу на двоих (three.js берёт первую собранную)
  const baseKey = proto.customProgramCacheKey;
  proto.customProgramCacheKey = function (this: THREE.Material) {
    const u = this.userData;
    return baseKey.call(this) + (u.paving ? '|paving' : '') + (u.slWear === true ? (u.slSnowField === true ? '|wear-snow' : '|wear') : '');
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
      /** Износ: 0 — выключен (сравнить), 1 — как в игре, 2 — маски цветом. */
      setWear: (k: number) => { U.slWearK.value = k; },
    };
  }
}

/**
 * Износ — неподвижному уровню: пометить его материалы (освещённые, у обычных мешей). Звать
 * после постройки уровня и склейки статики, до прогрева шейдеров. Подвижное уровня —
 * инстансы (шезлонги, стулья, конусы), их шейдер износ не получит и с той же пометкой.
 * Однотонные после склейки — один общий материал с цветом в вершинах: что зелёное, решает
 * шейдер (FRAG_SAMPLE), а не цвет материала. Снег (Surfaces, hit = 'snow': рельеф, сугробы,
 * снежные крыши) — без снега поверх: для него уже есть микрорельеф наста.
 * userData.noWear у материала — без износа (салон фургона: снег «в углах» лёг бы на сиденья).
 */
export function markWear(root: THREE.Object3D): number {
  const seen = new Set<THREE.Material>();
  root.traverse((o) => {
    const mesh = o as THREE.Mesh & { isInstancedMesh?: boolean; isSkinnedMesh?: boolean; isBatchedMesh?: boolean };
    if (!mesh.isMesh || mesh.isInstancedMesh || mesh.isSkinnedMesh || mesh.isBatchedMesh) return;
    const list = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const m of list) {
      const a = m as THREE.Material & { isMeshStandardMaterial?: boolean; isMeshLambertMaterial?: boolean; isMeshPhongMaterial?: boolean };
      if (!a.isMeshStandardMaterial && !a.isMeshLambertMaterial && !a.isMeshPhongMaterial) continue;
      if (seen.has(m) || m.userData.noWear === true) continue;
      seen.add(m);
      m.userData.slWear = true;
      if (m.userData.hit === 'snow') m.userData.slSnowField = true;
    }
  });
  return seen.size;
}

/** Для проверок (?debug): последняя карта и маска крыш. */
const debug: {
  nx: number; ny: number; nz: number; roof: Float32Array | null; covered: Uint8Array | null; wet: Uint8Array | null; ms: number;
  /** Ночная карта (NightMap.ts) и что в неё вошло. */
  night: NightMap | null;
} = {
  nx: 0, ny: 0, nz: 0, roof: null, covered: null, wet: null, ms: 0, night: null,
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
 * Износ по плану (на столбец карты): байт канала A — 128 ничего, выше — мокро (255 у края
 * воды, к WET_R — на нет; в самой чаше — ничего: стенки под водой не темнеют), ниже —
 * тропинка (0 — середина). Тропинки — только по голому снегу: снимок сверху там на уровне
 * рельефа (снег — до 0,5 см над ним, плитки и настилы — на 1,5 см и выше), не под крышей.
 */
function wearPlan(
  level: Level, x0: number, z0: number, nx: number, nz: number,
  terr: Float32Array, top: Float32Array | null, covered: Uint8Array | null,
): Uint8Array {
  const out = new Uint8Array(nx * nz).fill(128);
  const bounce = new Uint8Array(nx * nz * 4);
  for (let i=0; i<bounce.length; i+=4) bounce[i]=bounce[i+1]=128;
  const pools = level.pools;
  // чаша под крышей мочит только пол под крышей (не снег за стеной), открытая — только открытое
  const cell = (x: number, z: number) => Math.min(nx - 1, Math.max(0, Math.floor((x - x0) / VOX))) + Math.min(nz - 1, Math.max(0, Math.floor((z - z0) / VOX))) * nx;
  const poolRoof = pools.map((p) => (covered ? covered[cell(p.x, p.z)] : 0));
  // слякоть у входов: створка, у которой одна сторона под крышей, а другая — нет; пятно
  // DOOR_R м с открытой стороны (натаскали снег, растаял и снова прихватило)
  const slush: Array<[number, number, number, number]> = [];
  if (covered) {
    for (const s of level.doorList) {
      const cx = s.hinge[0] + (s.dir[0] * s.w) / 2;
      const cz = s.hinge[1] + (s.dir[1] * s.w) / 2;
      const a = covered[cell(cx + s.openTo[0] * 1.2, cz + s.openTo[1] * 1.2)];
      const b = covered[cell(cx - s.openTo[0] * 1.2, cz - s.openTo[1] * 1.2)];
      if (a === b) continue;
      const k = a ? -1 : 1; // наружу
      slush.push([cx + s.openTo[0] * k * 0.8, cz + s.openTo[1] * k * 0.8, s.openTo[0] * k, s.openTo[1] * k]);
    }
  }
  for (let iz = 0; iz < nz; iz++) {
    const wz = z0 + (iz + 0.5) * VOX;
    for (let ix = 0; ix < nx; ix++) {
      const wx = x0 + (ix + 0.5) * VOX;
      const c = ix + iz * nx;
      const roof = covered ? covered[c] : 0;
      // расстояние до зеркала воды ближайшей чаши (скруглённый прямоугольник, как swimFloorAt)
      let d = Infinity;
      let nearest = -1;
      for (let k = 0; k < pools.length; k++) {
        const p = pools[k];
        if (poolRoof[k] !== roof) continue;
        const r = Math.min(p.radius, p.w / 2, p.d / 2);
        const cs = Math.cos(p.rot ?? 0);
        const sn = Math.sin(p.rot ?? 0);
        const dx = wx - p.x;
        const dz = wz - p.z;
        const qx = Math.abs(dx * cs + dz * sn) - (p.w / 2 - r);
        const qz = Math.abs(-dx * sn + dz * cs) - (p.d / 2 - r);
        const s = Math.hypot(Math.max(qx, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qz), 0) - r;
        if (s < d) { d = s; nearest = k; }
      }
      // То же поле расстояний даёт направление отражённого света. Считаем
      // один раз при загрузке, до добавления мокрых пятен у входных дверей.
      if (nearest >= 0 && d > -.6 && d < WET_R) {
        const p = pools[nearest], angle=p.rot ?? 0;
        const cs = Math.cos(angle), sn = Math.sin(angle);
        const dx = wx-p.x, dz=wz-p.z;
        const a = dx*cs+dz*sn, b = -dx*sn+dz*cs;
        const radius = Math.max(.67,Math.min(p.radius,p.w/2,p.d/2));
        const u = -Math.sign(a)*Math.max(0,Math.abs(a)-p.w/2+radius);
        const v = -Math.sign(b)*Math.max(0,Math.abs(b)-p.d/2+radius);
        const k = (1-Math.max(0,d)/WET_R)**2;
        const scale = 127*k/Math.max(.001,Math.hypot(u,v));
        bounce[4*c]   = Math.round(128+(cs*u-sn*v)*scale);
        bounce[4*c+1] = Math.round(128+(sn*u+cs*v)*scale);
        bounce[4*c+2] = Math.round(255*k*((p.base ?? 0)+level.waterY)/8);
        bounce[4*c+3] = Math.round(255*k);
      }
      if (d < 0) continue; // в чаше
      let wet = d < WET_R ? 1 - d / WET_R : 0;
      if (!roof) {
        for (const [sx, sz, ux, uz] of slush) {
          const dx = wx - sx;
          const dz = wz - sz;
          if (dx * ux + dz * uz < -0.9) continue; // за дверью — уже помещение
          wet = Math.max(wet, 0.9 * (1 - Math.hypot(dx, dz) / DOOR_R));
        }
      }
      if (wet > 0) {
        out[c] = Math.round(128 + 127 * wet);
        continue;
      }
      if (!top || (covered && covered[c]) || !(top[c] < terr[c] + 0.01)) continue;
      let path = 0;
      for (const [ax, az, bx, bz, w] of PATHS) {
        const ux = bx - ax;
        const uz = bz - az;
        const t = Math.min(1, Math.max(0, ((wx - ax) * ux + (wz - az) * uz) / (ux * ux + uz * uz)));
        const dist = Math.hypot(wx - ax - ux * t, wz - az - uz * t);
        path = Math.max(path, Math.min(1, Math.max(0, (w - dist) / (0.6 * w))));
      }
      if (path > 0) out[c] = Math.round(128 * (1 - path));
    }
  }
  U.slPool.value.dispose();
  U.slPool.value = planeTexture(bounce,nx,nz);
  return out;
}

/**
 * Объёмная карта: R — заполненность для затенения углов (рельеф и чаши снизу, коллайдеры
 * уровня без дверей и подвижного; размытие 3 × 3 × 3 дважды — радиус ~1 м), G — видно ли
 * небо (под крышей — 0; мелочь уже 1 м — столбы, фонари, гирлянды — не крыша; размытие
 * четырежды), B — высота над рельефом, A — мокро у чаш / тропинки (wearPlan). ~1,2 млн
 * ячеек по 4 байта; на ПК — около 0,3 с работы, кусками между кадрами (заставка не
 * замирает), после первого кадра.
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
  const terr = new Float32Array(nx * nz);

  // земля: рельеф или дно чаши, верхняя ячейка — долей
  for (let iz = 0; iz < nz; iz++) {
    const wz = z0 + (iz + 0.5) * VOX;
    for (let ix = 0; ix < nx; ix++) {
      const wx = x0 + (ix + 0.5) * VOX;
      const t = level.baseHeightAt(wx, wz);
      const g = level.swimFloorAt(wx, wz) ?? t;
      terr[ix + iz * nx] = t;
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

  // износ: «мокро» у чаш (от края воды, в чаше — нет), тропинки по голому снегу
  const wetPath = wearPlan(level, x0, z0, nx, nz, terr, top, covered);
  await yieldFrame();

  // ночная карта (NightMap.ts): свет светильников в помещениях и из окон на улицу — до того, как
  // проявится затенение (шейдер читает её, только пока slAo.x > 0)
  let night: NightMap | null = null;
  if (covered) {
    night = buildNightMap(level, { x0, z0, nx, nz, vox: VOX, covered, terr });
    U.slNight.value.dispose();
    U.slNight.value = planeTexture(night.data, nx, nz);
    U.slNightK.value.x = 1;
    await yieldFrame();
  }

  // RGBA: заполненность, небо, высота над рельефом, мокро / тропинка
  const data = new Uint8Array(N * 4);
  for (let iz = 0; iz < nz; iz++) {
    for (let ix = 0; ix < nx; ix++) {
      const c = ix + iz * nx;
      const t = terr[c];
      const a = wetPath[c];
      for (let iy = 0; iy < ny; iy++) {
        const i = ix + nx * iy + sxy * iz;
        const h = (VOL_Y0 + (iy + 0.5) * VOX - t + H_LO) / H_SPAN;
        const o = 4 * i;
        data[o] = Math.round(Math.min(1, occ[i]) * 255);
        data[o + 1] = Math.round(Math.min(1, sky[i]) * 255);
        data[o + 2] = Math.round(Math.min(1, Math.max(0, h)) * 255);
        data[o + 3] = a;
      }
    }
    if ((iz & 63) === 63) await yieldFrame();
  }
  const base = flatBaseline() + 0.01;
  U.slVol.value.dispose();
  U.slVol.value = volumeTexture(data, nx, ny, nz);
  U.slVolMin.value.set(x0, VOL_Y0, z0);
  U.slVolInv.value.set(1 / (nx * VOX), 1 / (ny * VOX), 1 / (nz * VOX));
  U.slAo.value.set(0, base, AO_K, AO_MIN);
  aoFadeStart = performance.now();
  // Снимаем тень и свет окон только на месте обрушений. Сохраняем исходную
  // карту для рестарта, без повторного рендера крыш и размытия всего уровня.
  const source = data.slice();
  const windows = night?.data.slice();
  level.buildings.refreshLight = () => {
    data.set(source);
    if (night && windows) night.data.set(windows);
    const cells = new Set<number>();
    for (const p of level.buildings.parts) {
      if (p.stage < 3) continue;
      const edge = p.id < 3 ? 2.2 : 0.9;
      for (const c of p.cols) {
        const left = Math.max(0, Math.floor((c.minX - edge - x0) / VOX));
        const right = Math.min(nx - 1, Math.floor((c.maxX + edge - x0) / VOX));
        const near = Math.max(0, Math.floor((c.minZ - edge - z0) / VOX));
        const far = Math.min(nz - 1, Math.floor((c.maxZ + edge - z0) / VOX));
        for (let iz = near; iz <= far; iz++) for (let ix = left; ix <= right; ix++)
          cells.add(ix + nx * iz);
      }
    }
    for (const cell of cells) {
      if (night) {
        night.data[4 * cell] = 0;
        night.data[4 * cell + 1] = 0;
      }
      const iz = Math.floor(cell / nx);
      for (let iy = 0; iy < ny; iy++) {
        const offset = (cell % nx + iy * nx + iz * sxy) * 4;
        data[offset + 1] = 255;
        if (VOL_Y0 + (iy + 0.5) * VOX > ground[cell]) data[offset] = 0;
      }
    }
    U.slVol.value.needsUpdate = true;
    if (night) U.slNight.value.needsUpdate = true;
  };
  if (level.buildings.revision) level.buildings.refreshLight();
  Object.assign(debug, { nx, ny, nz, roof: top, covered, wet: wetPath, night, ms: Math.round(performance.now() - t0) });
  const nightInfo = night ? `, ночь: светильников ${night.fixtures}, окон ${night.windows} из ${night.panes}` : '';
  console.info(`[light] карта ${nx}×${ny}×${nz}: коллайдеров ${boxes}, под крышей ${(roofed * VOX * VOX).toFixed(0)} м², база ${base.toFixed(3)}${nightInfo}, готова за ${debug.ms} мс (кусками между кадрами)`);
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
uniform float gain;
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
		vColor = instanceColor * gain * ( 1.0 - smoothstep( fogNear, fogFar, dist ) );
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
 * gain — общий множитель (ночью ореолы заметнее, Night.ts).
 */
export function makeHalos(list: Halo[], fogNear: number, fogFar: number): THREE.InstancedMesh {
  const mat = new THREE.ShaderMaterial({
    uniforms: { fogNear: { value: fogNear }, fogFar: { value: fogFar }, gain: { value: 1 } },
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
