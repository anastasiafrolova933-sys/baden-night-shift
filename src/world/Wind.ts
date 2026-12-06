import * as THREE from 'three';

// Ветер (с 05.12.2026) — один на всю сцену: качает деревья, сносит пар бассейнов, пар
// изо рта и от тела после купания. Дует с запада-северо-запада на восток-юго-восток (туда
// же раньше сносило пар бассейна), у земли ~0,5 м/с. Порывы — сумма медленных синусов
// (×0,55…×1,45, период 5–40 с), «бегут» по местности со скоростью GUST_RUN: соседние деревья
// качаются почти вместе, дальние — с запаздыванием.

const DIR = new THREE.Vector2(0.94, 0.35).normalize();
/** Скорость, с которой порыв проходит по местности, м/с. */
const GUST_RUN = 7;

export const WIND = {
  /** Куда дует (x, z), единичный. */
  dir: DIR,
  /** Средняя скорость у земли, м/с. */
  speed: 0.5,
  /** Текущий множитель порыва в начале координат. */
  gust: 1,
  /** Общие uniform-ы для шейдеров (деревья, пар): время, направление, скорость. */
  uniforms: {
    uWindTime: { value: 0 },
    uWindDir: { value: DIR },
    uWindSpeed: { value: 0.5 },
  },
};

/** Порыв во времени t (то же, что windGust в GLSL). */
export function windGust(t: number): number {
  return 1 + 0.3 * Math.sin(t * 0.41) + 0.15 * Math.sin(t * 1.13 + 1.7) + 0.1 * Math.sin(t * 0.17 + 4.2);
}

/** Порыв в точке (x, z): тот же порыв, пришедший сюда с запаздыванием. */
export function windGustAt(t: number, x: number, z: number): number {
  return windGust(t - (x * DIR.x + z * DIR.y) / GUST_RUN);
}

/** Раз в кадр (Game): время ветра для шейдеров и текущий порыв. */
export function updateWind(time: number): void {
  WIND.uniforms.uWindTime.value = time;
  WIND.gust = windGust(time);
}

/** GLSL: те же функции порыва (вставлять в шейдер вместе с uniform-ами из WIND.uniforms). */
export const WIND_GLSL = /* glsl */ `
  uniform float uWindTime;
  uniform vec2 uWindDir;
  uniform float uWindSpeed;
  float windGust(float t) {
    return 1.0 + 0.3 * sin(t * 0.41) + 0.15 * sin(t * 1.13 + 1.7) + 0.1 * sin(t * 0.17 + 4.2);
  }
  float windGustAt(vec2 xz) {
    return windGust(uWindTime - dot(xz, uWindDir) / ${GUST_RUN.toFixed(1)});
  }
  // путь, пройденный воздухом к моменту t (интеграл windGust): снос клуба за его жизнь —
  // разность путей, а не «порыв × возраст» (иначе при смене порыва старые клубы дёргаются)
  float windTravel(float t) {
    return t - 0.731707 * cos(t * 0.41) - 0.132743 * cos(t * 1.13 + 1.7) - 0.588235 * cos(t * 0.17 + 4.2);
  }
  float windTravelAt(vec2 xz, float t) {
    return windTravel(t - dot(xz, uWindDir) / ${GUST_RUN.toFixed(1)});
  }
`;
