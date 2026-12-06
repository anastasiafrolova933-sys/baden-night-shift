// Шезлонги (пакет «Реализм и физика», шаг 4 → проверка на шаге 8): группа у кафе АБК
// (x 26–32, z −9). Кадр «до», выстрел дробью в левый шезлонг (настоящий выстрел оружия,
// прицел наводится на шезлонг), кадр «после»; потом герой идёт корпусом в правый шезлонг
// и толкает его. В ответе — смещение, поворот и наклон шезлонга от исходного места.
//   node make_scenes9.mjs scenes.json
//   node shot_cdp.mjs "http://localhost:5173/?debug=1" scenes.json shots 1280 720
import fs from 'node:fs';

const setup = async () => {
  const g = window.__game;
  for (let i = 0; i < 120 && !g.player.model; i++) await new Promise((r) => setTimeout(r, 250));
  g.startGame();
  g.player.health.max = g.player.health.current = 1e9;
  g.manager.intermission = 1e9;
  for (const z of g.manager.zombies) z.dispose(g.scene);
  g.manager.zombies.length = 0;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__sleep = sleep;
  window.__gy = (x, z) => g.level.groundHeightAt(x, z, g.level.baseHeightAt(x, z) + 0.05);
  window.__key = (code, down) => window.dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', { code }));
  const L = g.loungers;
  const find = (x, z) => L.items.findIndex((l) => Math.abs(l.hx - x) < 0.2 && Math.abs(l.hz - z) < 0.2);
  window.__lg = (i) => {
    const l = L.items[i];
    return {
      moved: +Math.hypot(l.x - l.hx, l.z - l.hz).toFixed(2),
      turned: +((l.yaw - l.hyaw) * 57.3).toFixed(1),
      tilt: +(l.tilt * 57.3).toFixed(1),
      awake: l.awake,
    };
  };
  // навести прицел (центр экрана) на точку: камера сидит за плечом, поэтому подгоняем
  // курс и тангаж по её настоящему направлению несколько раз
  window.__aimAt = async (tx, ty, tz) => {
    const cam = g.camera.camera;
    const V = g.player.position.constructor;
    const f = new V();
    for (let k = 0; k < 6; k++) {
      await sleep(60);
      cam.getWorldDirection(f);
      const dx = tx - cam.position.x, dy = ty - cam.position.y, dz = tz - cam.position.z;
      const dl = Math.hypot(dx, dy, dz);
      g.camera.yaw += Math.atan2(-dx, -dz) - Math.atan2(-f.x, -f.z);
      g.camera.pitch += Math.asin(dy / dl) - Math.asin(f.y);
    }
  };
  g.weapon.select(2); // дробовик
  const shotI = find(27, -9);
  const pushI = find(31, -9);
  window.__shotI = shotI;
  window.__pushI = pushI;
  g.player.position.set(28.5, window.__gy(28.5, -4.6), -4.6);
  g.camera.yaw = 0; g.camera.pitch = -0.2;
  await sleep(1500);
  return { loungers: L.items.length, shotI, pushI, weapon: g.weapon.def?.id ?? g.weapon.index };
};

const scenes = [
  { name: '90_setup', wait: 50, js: setup },
  {
    name: '91_before', wait: 300,
    js: async () => {
      const g = window.__game;
      const l = g.loungers.items[window.__shotI];
      await window.__aimAt(l.hx, window.__gy(l.hx, l.hz) + 0.3, l.hz);
      return { shot: window.__lg(window.__shotI), push: window.__lg(window.__pushI) };
    },
  },
  {
    name: '92_after_shot', wait: 10,
    js: async () => {
      const g = window.__game;
      g.debugShoot();
      await window.__sleep(450);
      return window.__lg(window.__shotI);
    },
  },
  {
    name: '93_settled', wait: 10,
    js: async () => {
      await window.__sleep(2500);
      return window.__lg(window.__shotI);
    },
  },
  {
    name: '94_push', wait: 10,
    js: async () => {
      const g = window.__game;
      const l = g.loungers.items[window.__pushI];
      // встать в 2,6 м южнее шезлонга и идти на него
      g.player.position.set(l.hx, window.__gy(l.hx, l.hz + 2.6), l.hz + 2.6);
      g.camera.yaw = 0; g.camera.pitch = -0.25;
      await window.__sleep(300);
      window.__key('KeyW', true);
      await window.__sleep(1400);
      window.__key('KeyW', false);
      await window.__sleep(200);
      return window.__lg(window.__pushI);
    },
  },
  {
    name: '95_push_side', wait: 300,
    js: async () => {
      const g = window.__game;
      window.__key('KeyC', true);
      g.camera.orbit = Math.PI / 2.2;
      await window.__sleep(500);
      return { push: window.__lg(window.__pushI), shot: window.__lg(window.__shotI) };
    },
  },
];

fs.writeFileSync(process.argv[2], JSON.stringify(scenes.map((s) => ({ name: s.name, wait: s.wait, js: s.js.toString() })), null, 1));
console.log('scenes:', scenes.length);
