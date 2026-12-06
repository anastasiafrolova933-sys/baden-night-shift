// Сцены проверки ветра (пакет «Реализм и физика», шаг 7): деревья качаются (один и тот
// же кадр через 0,8 с — макушки сдвинуты), пар бассейна сносит по ветру (на восток-
// юго-восток), пар изо рта — туда же.
//   node make_scenes7.mjs scenes.json
//   node shot_cdp.mjs "http://localhost:5173/?debug=1" scenes.json shots 1280 720
import fs from 'node:fs';

const setup = async () => {
  const g = window.__game;
  for (let i = 0; i < 120 && !g.player.model; i++) await new Promise((r) => setTimeout(r, 250));
  g.startGame();
  g.player.health.max = g.player.health.current = 1e9;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__sleep = sleep;
  const park = () => {
    for (const z of g.manager.zombies) {
      if (z.isDead) continue;
      z.speed = 0.0001;
      if (Math.hypot(z.position.x - 60, z.position.z - 25) > 2) z.position.set(60, 0, 25);
    }
    requestAnimationFrame(park);
  };
  park();
  window.__gy = (x, z) => g.level.groundHeightAt(x, z, g.level.baseHeightAt(x, z) + 0.05);
  // программы леса: собраны ли с качанием (ключ кэша) и без ошибок
  const keys = new Set();
  g.scene.traverse((o) => {
    const m = o.material;
    if (m && !Array.isArray(m) && typeof m.customProgramCacheKey === 'function') {
      const k = m.customProgramCacheKey();
      if (String(k).startsWith('tree-sway')) keys.add(k);
    }
  });
  // вид на лес против неба: с площади у АБК на восток, камера чуть вверх
  g.player.position.set(23, window.__gy(23, -14), -14);
  g.camera.yaw = -Math.PI / 2; g.camera.pitch = 0.32;
  await sleep(1500);
  return { treeMaterials: [...keys] };
};

const same = (name) => ({
  name, wait: 50,
  js: async () => {
    const g = window.__game;
    await window.__sleep(800);
    return { t: +g.clock.elapsedTime.toFixed(2) };
  },
});

const scenes = [
  { name: '70_setup', wait: 50, js: setup },
  same('71_trees_a'),
  same('72_trees_b'),
  same('73_trees_c'),
  {
    name: '74_steam_wind', wait: 300,
    js: async () => {
      const g = window.__game;
      // большой бассейн с юга, взгляд на север: ветер дует слева направо
      const P = [...g.level.pools].sort((a, b) => b.w * b.d - a.w * a.d)[0];
      const x = P.x - 3;
      const z = P.z + P.d / 2 + 3;
      g.player.position.set(x, window.__gy(x, z), z);
      g.camera.yaw = 0; g.camera.pitch = 0.02;
      await window.__sleep(1200);
      return { pool: [P.x, P.z, P.w, P.d], at: [x, z] };
    },
  },
  {
    name: '75_breath_wind', wait: 650,
    js: async () => {
      const g = window.__game;
      // герой лицом на север, камера сбоку с запада: ветер уносит выдох вправо (на восток)
      g.player.position.set(-15, window.__gy(-15, -13), -13);
      g.camera.yaw = 0; g.camera.pitch = -0.05;
      window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyC' }));
      g.camera.orbit = Math.PI / 2;
      await window.__sleep(900);
      g.vapor.hurry(g.player);
      return 1;
    },
  },
];

fs.writeFileSync(process.argv[2], JSON.stringify(scenes.map((s) => ({ name: s.name, wait: s.wait, js: s.js.toString() })), null, 1));
console.log('scenes:', scenes.length);
