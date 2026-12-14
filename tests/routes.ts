// Проверка физики без WebGL. Заглушки нужны только для загрузки текстур и экрана запуска.
import assert from 'node:assert/strict';
import { Vector3 } from 'three';
import { Level } from '../src/world/Level';
import { FlowField } from '../src/world/FlowField';
import { PlayerController } from '../src/player/PlayerController';
import { CONFIG } from '../src/core/config';
import { cabins, promenade, COURT_Y } from '../src/world/ResidenceLayout';

const dummy = new Proxy(
  {},
  {
    get(o, key) {
      return key in o ? o[key] : () => dummy;
    },
  }
);
const element = () => ({
  style: dummy,
  getContext: () => dummy,
  addEventListener() {},
  removeEventListener() {},
});
globalThis.document = { createElement: element, createElementNS: element, getElementById: element };
globalThis.window = { innerWidth: 1000, innerHeight: 650, devicePixelRatio: 1 };
const level = await Level.create(true);
const flow = new FlowField(level);
flow.update(1, new Vector3(-10, 0, -16));
const camera = { yaw: 0, pitch: 0, isAiming: false };
const input = { touchMove: { x: 0, z: 0 }, wasPressed: () => false, isDown: () => false };
const avatar = new PlayerController(input, camera, level);
assert.equal(level.pools.filter((p) => p.base === 2.8).length, 3);
assert.equal(level.waterYAt(56.4, 2.7), level.waterY);
// ДК №14 открывает дугу, обращённую верандами к пляжу.
assert.deepEqual(
  cabins.map((c) => c.id),
  Array.from({ length: 14 }, (_, i) => 14 - i)
);
for (let i = 1; i < promenade.length; i++) {
  const a = promenade[i - 1],
    b = promenade[i];
  const count = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.25);
  for (let j = 0; j <= count; j++) {
    const x = a[0] + ((b[0] - a[0]) * j) / count,
      z = a[1] + ((b[1] - a[1]) * j) / count;
    assert(
      Math.abs(level.groundHeightAt(x, z, COURT_Y) - COURT_Y) < 0.04,
      'Перепад на дорожке у ДК ' + [x, z]
    );
  }
}
const routes = [
  [
    'Нижняя веранда',
    [65, 3, -56],
    [
      [58, -56, 3],
      [58, -59.7, 3.63],
    ],
  ],
  [
    'Верхняя веранда',
    [65, 3, -56],
    [
      [65, -74, 5.3],
      [-12, -74, 5.3],
      [-12, -77.7, 5.93],
    ],
  ],
  [
    'Настил над корпусом',
    [65, 3, -56],
    [
      [-12, -56, 3],
      [-12, -59.7, 3.63],
    ],
  ],
  [
    'Обзорная точка с пляжа и выход на настил',
    [105.73, 6.25, 7.18],
    [
      [106, 2.1, 6.4],
      [94, 2.1, 2.8],
    ],
  ],
  [
    'Из БК на пляж',
    [59.86, 2.8, -3.93],
    [
      [64, -3.9, 2.8],
      [73, -3.9, 2.8],
      [87.5, -4, 2.8],
      [91.55, 2.1, 2.8],
      [94.6, 2.1, 2.8],
      [106, 2.1, 6.4],
      [123, 2.1, 6.4],
    ],
  ],
  [
    'Лестница к выходу РЗ',
    [52.96, 0, -4.78],
    [
      [60, -4.15, 2.8],
      [63, -4.15, 2.8],
    ],
  ],
  [
    'Вход в воду на втором этаже и выход',
    [52.96, 0, -4.78],
    [
      [60, -4.15, 2.8],
      [60, -6.76, 2.8],
      [59.55, -10, 1.84],
      [56.6, -10, 2.8],
    ],
  ],
  [
    'Свободный настил на месте наружной лестницы',
    [48, 0, -19],
    [
      [57.7, -19, 0],
      [61.75, -19, 0],
      [61.75, -21.8, 0],
    ],
  ],
  [
    'Внешний вход в аэро-гидро',
    [75.6, 2.8, -8.28],
    [
      [65, -13.35, 2.8],
      [61.65, -13.35, 2.8],
      [61.35, -15.58, 2.8],
      [57.5, -15.98, 2.8],
    ],
  ],
  [
    'Справа от витража к домам',
    [75.6, 2.8, -8.28],
    [
      [75.65, -20.56, 3.8],
      [75.65, -35, 3.33],
      [75.65, -53, 3],
      [67.15, -53, 3],
      [67.15, -56, 3],
      [65, -56, 3],
    ],
  ],
  [
    'Из аэро-гидро вдоль всех веранд к горкам',
    [61.65, 2.8, -13.35],
    [...promenade.map(([x, z]) => [x, z, COURT_Y] as const), [77, 18.6, COURT_Y]],
  ],
  ...cabins.map(
    (c) =>
      [
        'Веранда ДК №' + c.id,
        [c.path[0], COURT_Y, c.path[1]],
        [
          [...c.at(0, 3.04), COURT_Y + 0.6],
          [...c.path, COURT_Y],
        ],
      ] as const
  ),
  [
    'К аквапарку с площади',
    [79, 2.8, -4],
    [
      [80.5, 2.1, 2.8],
      [94.59, 2.1, 2.8],
      [94.8, 18.75, 2.8],
      [76, 18.75, 2.8],
    ],
  ],
  ['Башня горок', [66, 2.8, 26.44], [[82.1, 25.9, 9.22]]],
  [
    'Из БК к дому №14 по ровной площади',
    [59.86, 2.8, -4.43],
    [
      [79, -4, 2.8],
      [92.7, -3.85, 2.8],
      [...cabins[0].path, 2.8],
      [...cabins[0].at(0, 3.04), 3.4],
    ],
  ],
  [
    'Изнутри БК через верхний зал аэро-гидро на площадь',
    [52.96, 0, -4.78],
    [
      [60, -4.15, 2.8],
      [60, -6.76, 2.8],
      [56.6, -7.07, 2.8],
      [57.5, -15.98, 2.8],
      [61.35, -15.58, 2.8],
      [61.65, -13.35, 2.8],
      [75.6, -13.35, 2.8],
    ],
  ],
  [
    'Обратно с пляжа',
    [109, 6.4, 2.1],
    [
      [91.55, 2.1, 2.8],
      [87.5, -4, 2.8],
      [78.4, -3.9, 2.8],
      [64, -3.9, 2.8],
      [60, -3.9, 2.8],
      [53, -4.78, 0],
    ],
  ],
] as const;
for (const fps of [20, 60]) {
  for (const [name, start, goals] of routes) {
    avatar.reset();
    const v = avatar.position.set(...start);
    for (const [x, z, y] of goals) {
      for (let i = 0; i < 30 * fps; i++) {
        const dx = x - v.x,
          dz = z - v.z,
          r = Math.hypot(dx, dz);
        if (r < 0.055) break;
        input.touchMove.x = dx / Math.max(r, CONFIG.player.speed / fps);
        input.touchMove.z = dz / Math.max(r, CONFIG.player.speed / fps);
        avatar.update(1 / fps);
      }
      assert(
        Math.hypot(x - v.x, z - v.z) < 0.1 && Math.abs(v.y - y) < 0.15,
        name + ' ' + fps + ' fps, ожидалось ' + [x, y, z] + ' получено ' + v.toArray()
      );
    }
    assert(flow.pathMeters(v.x, v.z, v.y) > 0, 'Нет пути от площади — ' + name);
  }
  // Нельзя попасть под площадь в обход зала, пройти насквозь стену или выйти
  // из верхнего витража на место снятого крыльца.
  for (const [x, y, z, dx, dz, limit] of [
    [65, 0, -44.5, 0, -1, -47.54],
    [65, 0, -24, 0, 1, -21.57],
    [64.5, 0, -27, 1, 0, 68],
    [64.5, 0, -38, 1, 0, 68],
    [57.7, 2.8, -15.6, 0, -1, -17.23],
  ]) {
    avatar.reset();
    avatar.position.set(x, y, z);
    input.touchMove.x = dx;
    input.touchMove.z = dz;
    for (let i = 0; i < fps * 2; i++) avatar.update(1 / fps);
    const v = avatar.position;
    assert(
      (dx ? (v.x - limit) * dx : (v.z - limit) * dz) < 0 && Math.abs(v.y - y) < 0.15,
      'Лишний проход у бассейна ' + v.toArray()
    );
  }
  for (let x = 64; x <= 85; x += 0.25)
    for (const z of [-4, -13.35]) {
      if (x > 79 && z < -10) continue;
      assert(
        Math.abs(level.groundHeightAt(x, z, COURT_Y) - COURT_Y) < 0.17,
        'Перепад перед фасадом ' + x + ' ' + z
      );
    }
  console.log('PASS', fps, 'fps', routes.length, 'routes');
}
