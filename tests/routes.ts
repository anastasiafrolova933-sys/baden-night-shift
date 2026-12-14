// Проверка физики без WebGL. Заглушки нужны только для загрузки текстур и экрана запуска.
import assert from 'node:assert/strict';
import { Vector3 } from 'three';
import { Level } from '../src/world/Level';
import { FlowField } from '../src/world/FlowField';
import { PlayerController } from '../src/player/PlayerController';
import { CONFIG } from '../src/core/config';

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
const routes = [
  [
    'Нижняя веранда',
    [65, 0, -44.5],
    [
      [65, -56, 3],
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
    'Из БК на пляж',
    [59.86, 2.8, -3.93],
    [
      [64, -3.9, 2.8],
      [73, -3.9, 2.8],
      [87, -3.9, 0],
      [111, -3.9, 3.6],
      [131, -3.9, 3.6],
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
    'С улицы в зал',
    [48, 0, -19],
    [
      [57.7, -19, 2.8],
      [57.7, -15.55, 2.8],
      [56.9, -12, 2.8],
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
      [75.65, -35, 5.34],
      [75.65, -53, 3],
      [67.15, -53, 3],
      [67.15, -56, 3],
      [65, -56, 3],
    ],
  ],
  [
    'Веранда контейнера №13',
    [102.6, 0, -26.9],
    [
      [112.55, -27, 0],
      [112.55, -30.1, 0.6],
    ],
  ],
  [
    'Спуск к горкам',
    [73, 2.8, -4],
    [
      [73, 6, 0],
      [76, 18.75, 0],
      [93, 18.75, 0],
    ],
  ],
  [
    'От лестницы к домам у пляжа',
    [91, 0, -3.6],
    [
      [92.9, -8, 0],
      [92.9, -27, 0],
      [102.6, -27, 0],
    ],
  ],
  ['Башня горок', [66, 0, 26.44], [[82.1, 25.9, 6.42]]],
  [
    'Под площадью',
    [65, 0, -23],
    [
      [65, -10, 0],
      [65, 7, 0],
    ],
  ],
  [
    'Обратно с пляжа',
    [109, 3.6, -3.9],
    [
      [94, -3.9, 0],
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
  console.log('PASS', fps, 'fps', routes.length, 'routes');
}
