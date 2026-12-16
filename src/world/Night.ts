import * as THREE from 'three';
import { ATMOSPHERE } from './Level';
import type { NightLights } from './NightLights';
import { ROOM_LIGHT, setRoomGlow } from './SceneLight';
import { SKY_LIGHT } from './SkyLight';
import type { Surfaces } from './Surfaces';

// Ход ночи (с 07.12.2026): смена идёт 22:00 → 06:00, и вместе с часами меняется свет — вечер
// темнеет в лунную ночь, к пяти утра светлеет синим, в шесть у горизонта заря. По просьбе
// 03.12.2026 «светлей, не тёмная ночь» ночь лунная: небо тёмное, со звёздами и луной, а снег,
// зомби и стены видно — экспозиция растёт, пока небо и заливка гаснут.
//
// Ключевые точки — по часам смены (0 — 22:00); между ними плавно. Вечер — ровно ATMOSPHERE, как
// было до 07.12.2026 (заставка и начало смены не изменились). Ночью внутри горит свет (тёплая
// заливка под крышей — SceneLight.slRoom), окна светят ярче, ореолы фонарей заметнее; к 23:00
// зажигается освещение комплекса (NightLights: бра на фасадах, свет над входами, подсветка чаш).

/** Что меняет ночь у уровня (Level.atmosphere). */
export interface AtmosphereTargets {
  sky: THREE.ShaderMaterial;
  hemi: THREE.HemisphereLight;
  sun: THREE.DirectionalLight;
  /** Откуда светит солнце (не менять: тени и вода). */
  sunDir: Readonly<THREE.Vector3>;
  halos: THREE.ShaderMaterial;
  water: THREE.ShaderMaterial | null;
  surf: Surfaces;
}

interface Look {
  /** Часов смены (0 — 22:00). */
  t: number;
  skyTop: number;
  skyMid: number;
  skyHorizon: number;
  fog: number;
  hemiSky: number;
  hemiGround: number;
  hemi: number;
  /** Солнце (вечер, заря) или луна (ночь): цвет и сила. Направление — прежнее (тени). */
  key: number;
  keyI: number;
  exposure: number;
  /** Заря у горизонта со стороны солнца: цвет и сила. */
  glow: number;
  glowK: number;
  stars: number;
  moon: number;
  /** Свет в помещениях 0…1 (× ROOM). */
  room: number;
  /** Стекло с освещённым интерьером — множитель свечения. */
  windows: number;
  /** Отражения неба в стали и стекле — множитель. */
  env: number;
  /** Ореолы фонарей и гирлянд — множитель. */
  halo: number;
  /**
   * Освещение комплекса 0…1 (NightLights): бра на фасадах, свет над входами, подсветка чаш;
   * подводные фонари воды — ярче на POOL_GLOW × lights. Вечером погашено.
   */
  lights: number;
}

const A = ATMOSPHERE;
const KEYS: readonly Look[] = [
  // 22:00 — светлый вечер (ровно ATMOSPHERE)
  { t: 0, skyTop: A.skyTop, skyMid: A.skyMid, skyHorizon: A.skyHorizon, fog: A.fog,
    hemiSky: A.hemiSky, hemiGround: A.hemiGround, hemi: A.hemiIntensity, key: A.sun, keyI: A.sunIntensity,
    exposure: A.exposure, glow: 0xff9a70, glowK: 0, stars: 0, moon: 0, room: 0, windows: 1, env: 1, halo: 1, lights: 0 },
  // 23:00 — сумерки: небо синеет, у горизонта сиреневое, выходит луна; зажглось освещение
  { t: 1, skyTop: 0x1e3170, skyMid: 0x4a64a6, skyHorizon: 0xa88f9e, fog: 0x8a8496,
    hemiSky: 0xa4b6ec, hemiGround: 0x4a4048, hemi: 1.35, key: 0xd6c8dc, keyI: 1.7,
    exposure: 1.5, glow: 0xff9a70, glowK: 0, stars: 0.25, moon: 0.5, room: 0.45, windows: 1.12, env: 0.6, halo: 1.2, lights: 0.85 },
  // 00:00 — ночь
  { t: 2, skyTop: 0x0a1336, skyMid: 0x1c2b5c, skyHorizon: 0x3e4468, fog: 0x4a4e66,
    hemiSky: 0x8297d2, hemiGround: 0x2c2a36, hemi: 0.95, key: 0xb4c4ec, keyI: 1.15,
    exposure: 1.65, glow: 0xff9a70, glowK: 0, stars: 0.8, moon: 1, room: 0.85, windows: 1.25, env: 0.35, halo: 1.4, lights: 1 },
  // 01:00 … 04:00 — глубокая ночь
  { t: 3, skyTop: 0x060c26, skyMid: 0x121c42, skyHorizon: 0x2c3354, fog: 0x3e4258,
    hemiSky: 0x7a90cc, hemiGround: 0x26242e, hemi: 0.85, key: 0xaabde8, keyI: 1.0,
    exposure: 1.72, glow: 0xff9a70, glowK: 0, stars: 1, moon: 1, room: 1, windows: 1.3, env: 0.3, halo: 1.5, lights: 1 },
  { t: 6, skyTop: 0x081030, skyMid: 0x18244e, skyHorizon: 0x3a4064, fog: 0x44485e,
    hemiSky: 0x7f94cf, hemiGround: 0x2a2832, hemi: 0.9, key: 0xaebfe6, keyI: 1.0,
    exposure: 1.7, glow: 0xff9a70, glowK: 0, stars: 0.9, moon: 0.9, room: 1, windows: 1.3, env: 0.3, halo: 1.5, lights: 1 },
  // 05:00 — синий час: светлеет, у горизонта тёплая полоса
  { t: 7, skyTop: 0x1a2c66, skyMid: 0x41588f, skyHorizon: 0x9c8698, fog: 0x77748a,
    hemiSky: 0x9cb0e6, hemiGround: 0x403a44, hemi: 1.25, key: 0xcdbfd8, keyI: 1.5,
    exposure: 1.55, glow: 0xff9a70, glowK: 0.25, stars: 0.25, moon: 0.45, room: 0.55, windows: 1.12, env: 0.6, halo: 1.2, lights: 0.95 },
  // 06:00 — заря (освещение ещё горит, но днём его почти не видно)
  { t: 8, skyTop: 0x355aa8, skyMid: 0x8aa0d2, skyHorizon: 0xf2bd98, fog: 0xc4b4bc,
    hemiSky: 0xc0cdf6, hemiGround: 0x5e5048, hemi: 1.8, key: 0xffcfa8, keyI: 2.6,
    exposure: 1.42, glow: 0xffa070, glowK: 0.55, stars: 0, moon: 0, room: 0.15, windows: 1, env: 0.9, halo: 1, lights: 0.35 },
];
/** Подводные фонари чаш ночью: сила × (1 + POOL_GLOW × lights). */
const POOL_GLOW = 1.3;

/**
 * Свет в помещениях на полную (room = 1): тёплый, линейный цвет × сила; glow — прибавка к
 * свечению светильников под крышей (с 07.12.2026: лампы, абажуры, панели ночью «горят»).
 * Он же светит из окон на улицу (ночная карта NightMap.ts, SceneLight).
 */
const ROOM = { color: 0xffd6a8, k: 0.42, glow: 0.35 }; // glow 0,6 выбеливал сауны (стены светятся сами)
/** Луна — там же по азимуту, что и солнце (свет и тени — от неё), но ниже: чаще в кадре. */
const MOON_ELEV = 24 * (Math.PI / 180);

const _a = new THREE.Color();
const _b = new THREE.Color();

/** Смешать два цвета (hex, как на экране) в sRGB — переход ровнее на глаз, чем в линейном. */
function mixHex(a: number, b: number, f: number, out: THREE.Color): THREE.Color {
  const ch = (x: number, s: number) => ((x >> s) & 255) / 255;
  return out.setRGB(
    ch(a, 16) + (ch(b, 16) - ch(a, 16)) * f,
    ch(a, 8) + (ch(b, 8) - ch(a, 8)) * f,
    ch(a, 0) + (ch(b, 0) - ch(a, 0)) * f,
    THREE.SRGBColorSpace,
  );
}

export class Night {
  private eye = 1;

  /** Возврат с яркого снега занимает чуть больше времени, чем выход из тени. */
  adaptEye(dt: number, indoors: boolean): void {
    this.eye = eyeResponse(this.eye, indoors, this.now.skyLight, dt);
    this.renderer.toneMappingExposure = this.now.exposure * this.eye;
  }

  private last = -1;
  private readonly waterAmbient: THREE.Color | null;
  private readonly waterEnv: THREE.Color | null;
  /** Сила подводных фонарей воды как была (w у каждого) — ночью ярче. */
  private readonly waterLamps: number[] | null;
  /** Сейчас — для проверок (?debug) и HUD. */
  readonly now = { hours: 0, exposure: ATMOSPHERE.exposure, skyLight: 1, lights: 0 };

  constructor(
    private readonly renderer: THREE.WebGLRenderer,
    private readonly scene: THREE.Scene,
    private readonly t: AtmosphereTargets,
    private readonly lights: NightLights | null = null,
  ) {
    const u = t.water?.uniforms;
    this.waterAmbient = u ? (u.ambient.value as THREE.Color).clone() : null;
    this.waterEnv = u ? (u.envColor.value as THREE.Color).clone() : null;
    this.waterLamps = u ? (u.lamps.value as THREE.Vector4[]).map((v) => v.w) : null;
    const az = new THREE.Vector2(t.sunDir.x, t.sunDir.z).normalize();
    (t.sky.uniforms.moon.value as THREE.Vector4).set(az.x * Math.cos(MOON_ELEV), Math.sin(MOON_ELEV), az.y * Math.cos(MOON_ELEV), 0);
    (t.sky.uniforms.glowDir.value as THREE.Vector3).set(az.x, 0, az.y);
  }

  /**
   * Свет на этот час смены (0 — 22:00, 8 — 06:00). Каждый кадр из Game: пересчёт — раз в
   * ~0,15 с игры (0,002 часа смены), ступенек на глаз не видно; force — сразу (новая смена).
   */
  apply(hours: number, force = false): void {
    if (!force && Math.abs(hours - this.last) < 0.002) return;
    this.last = hours;
    if (force) this.eye = 1;
    let i = 0;
    while (i < KEYS.length - 2 && hours > KEYS[i + 1].t) i++;
    const p = KEYS[i];
    const q = KEYS[i + 1];
    const x = THREE.MathUtils.clamp((hours - p.t) / (q.t - p.t), 0, 1);
    const f = x * x * (3 - 2 * x);
    const num = (k: keyof Look) => (p[k] as number) + ((q[k] as number) - (p[k] as number)) * f;
    const col = (k: keyof Look, out: THREE.Color) => mixHex(p[k] as number, q[k] as number, f, out);

    const t = this.t;
    const su = t.sky.uniforms;
    col('skyTop', su.top.value);
    col('skyMid', su.mid.value);
    col('skyHorizon', su.horizon.value);
    _a.setHex(p.glow).multiplyScalar(p.glowK);
    _b.setHex(q.glow).multiplyScalar(q.glowK);
    (su.glow.value as THREE.Color).lerpColors(_a, _b, f);
    su.stars.value = num('stars');
    (su.moon.value as THREE.Vector4).w = num('moon');

    const fog = this.scene.fog as THREE.Fog;
    col('fog', fog.color);
    (this.scene.background as THREE.Color).copy(fog.color);

    col('hemiSky', t.hemi.color);
    col('hemiGround', t.hemi.groundColor);
    t.hemi.intensity = num('hemi');
    col('key', t.sun.color);
    t.sun.intensity = num('keyI');
    const exposure = num('exposure');
    this.renderer.toneMappingExposure = exposure;

    // неосвещённое (пар, пена, струи, брызги) — по заливке неба: при той же экспозиции, что у стен
    const sky = t.hemi.intensity / ATMOSPHERE.hemiIntensity;
    SKY_LIGHT.uniforms.uSkyLight.value = sky;
    t.halos.uniforms.gain.value = num('halo');
    const room = num('room');
    ROOM_LIGHT.setHex(ROOM.color).multiplyScalar(ROOM.k * room);
    setRoomGlow(ROOM.glow * room);
    t.surf.setNight(num('windows'), num('env'));
    // освещение комплекса: бра, свет над входами, подсветка чаш
    const lights = num('lights');
    this.lights?.set(lights, num('halo'));

    // вода: небо в отражении (на телефоне — из этих цветов), блик и каустика — от солнца-луны
    const w = t.water?.uniforms;
    if (w && this.waterAmbient && this.waterEnv) {
      (w.skyTop.value as THREE.Color).copy(su.top.value);
      (w.skyMid.value as THREE.Color).copy(su.mid.value);
      (w.skyHorizon.value as THREE.Color).copy(su.horizon.value);
      (w.sunColor.value as THREE.Color).copy(t.sun.color).multiplyScalar(t.sun.intensity / ATMOSPHERE.sunIntensity);
      (w.ambient.value as THREE.Color).copy(this.waterAmbient).multiplyScalar(sky);
      (w.envColor.value as THREE.Color).copy(this.waterEnv).multiplyScalar(sky);
      // подсветка бассейнов: подводные фонари ночью ярче (и сами фонари в стенках чаш, и толща)
      const lamps = w.lamps.value as THREE.Vector4[];
      const base = this.waterLamps;
      if (base) for (let i = 0; i < lamps.length; i++) lamps[i].w = base[i] * (1 + POOL_GLOW * lights);
    }
    this.now.hours = hours;
    this.now.exposure = exposure;
    this.now.skyLight = sky;
    this.now.lights = lights;
  }
}

/** Множитель общей экспозиции. Ночью влияние снега снижается вместе со светом неба. */
export function eyeResponse(current: number, indoors: boolean, sky: number, dt: number): number {
  const target = 1 + (indoors ? .092 : -.052) * sky;
  const rate = target < current ? 4.1 : 2.45;
  return target + (current - target) * Math.exp(-rate * dt);
}
