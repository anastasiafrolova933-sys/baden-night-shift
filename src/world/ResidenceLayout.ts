import type { P2 } from './Kit';

// С площадки второго этажа смотрим на восток (+X), пляж по правую руку (+Z).
export const COURT_Y = 2.8;
export const BEACH_RISE = 3.45;
export const BEACH_STAIR_Z = 2.1;
export const BEACH_FOOT_X = 95;
export const BEACH_TOP_X = 104;

// Координаты центров от ДК №14 у лестницы до последней веранды у горок.
// Дома идут по касательной к дуге, фасады обращены к дорожке.
const arc: P2[] = [
  [94, -11],
  [104.3, -16.3],
  [114.4, -21.65],
  [126.5, -22.8],
  [138.1, -19.05],
  [146.8, -10.4],
  [150.4, 1.1],
  [150.1, 13.2],
  [145.6, 24.4],
  [137.7, 33.8],
  [127.25, 39.75],
  [115.35, 42.1],
  [103.5, 40.5],
  [92.4, 35.85],
];
export const cabins = arc.map(([x, z], i) => {
  const a = arc[Math.max(0, i - 1)],
    b = arc[Math.min(arc.length - 1, i + 1)];
  const yaw = -Math.atan2(b[1] - a[1], b[0] - a[0]);
  const at = (u: number, v: number): P2 => [
    x + Math.cos(yaw) * u + Math.sin(yaw) * v,
    z - Math.sin(yaw) * u + Math.cos(yaw) * v,
  ];
  return { id: 14 - i, x, z, yaw, at, path: at(0, 6.65) };
});

export const promenade: P2[] = [
  [79, -13.35],
  [84, -11.05],
  [89.1, -5.24],
  [92.7, -3.85],
  ...cabins.map((c) => c.path),
  [94.8, 24.8],
  [94.8, 18.6],
];
