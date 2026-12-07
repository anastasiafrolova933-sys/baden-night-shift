// «До утра» (07.12.2026, Night.ts + Shift.ts): смена 22:00 → 06:00 — одни и те же ракурсы в разные
// часы (вечер, сумерки, полночь, глубокая ночь, синий час, заря), свет в окнах и в холле, луна и
// звёзды, зомби под фонарём ночью; финал — рассвет: зомби валятся, экран «Смена окончена»; экран
// гибели с часами смены и рекордом. Часы в сценах стоят (подменён shift.update), час — __hour(h).
//   node tools/scenes/make_night.mjs night.json
//   node tools/shot.mjs "http://localhost:5173/?debug=1" night.json shots_night 1600 900
import fs from 'node:fs';

const F = 1.05; // пол корпуса и крыла

const menu = async () => {
  const g = window.__game;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  for (let i = 0; i < 160 && !g.player.model; i++) await sleep(250);
  await sleep(1500); // затенение проявляется после первого кадра
  return { model: !!g.player.model, hours: g.shift.hours, exposure: g.renderer.toneMappingExposure };
};

const setup = async () => {
  const g = window.__game;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__sleep = sleep;
  try { localStorage.removeItem('ns_best'); } catch { /* */ }
  g.startGame();
  g.player.health.max = g.player.health.current = 1e9;
  g.manager.intermission = 1e9;
  g.shift.update = () => false; // часы стоят — час ставит __hour
  window.__hour = (h) => { g.shift.set(h); g.night.apply(h, true); };
  window.__camOrig = window.__camOrig || g.camera.update;
  window.__freeCam = (pos, at) => {
    g.camera.update = function () {
      this.camera.position.set(pos.x, pos.y, pos.z);
      this.camera.lookAt(at.x, at.y, at.z);
    };
  };
  window.__place = (x, y, z) => {
    g.player.position.set(x, y ?? g.level.baseHeightAt(x, z), z);
  };
  window.__gy = (x, z) => g.level.baseHeightAt(x, z);
  window.__clear = () => {
    for (const z of g.manager.zombies) z.dispose(g.scene);
    g.manager.zombies.length = 0;
  };
  window.__zombie = (kind, x, y, z, face) => {
    const zz = g.manager.spawnZombie(kind);
    zz.position.set(x, y, z);
    zz.state = 'chase';
    zz.t = 0;
    if (face !== undefined) zz.mesh.rotation.y = face;
    return zz;
  };
  let model = false;
  for (let i = 0; i < 120 && !model; i++) {
    window.__clear();
    const z = g.manager.spawnZombie('robe');
    model = !!z.model;
    if (!model) await sleep(500);
  }
  window.__clear();
  return { model };
};

/** Ракурс в час h: герой в стороне (или в кадре), свободная камера. */
const view = (h, hero, cam, at, extra = '') => `async () => {
  const g = window.__game;
  window.__clear();
  window.__hour(${h});
  window.__place(${hero[0]}, ${hero[1] ?? 'null'}, ${hero[2]});
  window.__freeCam({ x: ${cam[0]}, y: ${cam[1]}, z: ${cam[2]} }, { x: ${at[0]}, y: ${at[1]}, z: ${at[2]} });
  ${extra}
  await window.__sleep(900);
  const n = g.night.now;
  return { clock: g.shift.clock(), exposure: +n.exposure.toFixed(2), skyLight: +n.skyLight.toFixed(2),
    hemi: +g.level.atmosphere.hemi.intensity.toFixed(2), key: +g.level.atmosphere.sun.intensity.toFixed(2) };
}`;

const PLAZA = [[-4, null, -2], [6, 1.8, -2], [-4, 1.5, -20]];
const HALL = [[-4.5, F, -36], [-4.5, F + 1.65, -30.5], [-4.5, F + 0.2, -40]];
const PORCH = [[4, null, -8], [-1.5, 1.7, -14.5], [-8, 0.5, -22.5]];
const ROAD = [[-20, null, 10], [-24, 1.9, 9], [-30.5, 1.2, -4]];
const ZOMBIES = [[-6, null, -8], [-11.8, 1.75, -14.2], [-15.6, 0.9, -21.2]];
const zombiesAt = `
  window.__zs = [[-15.0, -20.6], [-13.4, -21.8], [-17.2, -21.4], [-16.2, -18.2]].map(([x, z]) => {
    const zz = window.__zombie('robe', x, window.__gy(x, z), z);
    zz.speed = 0;
    return zz;
  });`;
// зомби на открытой площади в 9–20 м — видно ли их глубокой ночью (камера — как у площади)
const FAR = [[-4, null, -2], [6, 1.8, -2], [-4, 1.0, -20]];
const farZombies = `
  window.__zs = [[2, -10], [-1, -14], [4, -16], [-3, -17]].map(([x, z]) => {
    const zz = window.__zombie(['robe', 'swimmer', 'steamed', 'robe'][Math.abs(x) % 4], x, window.__gy(x, z), z);
    zz.speed = 0;
    return zz;
  });`;
const pool = (h, wade = false) => `async () => {
  const g = window.__game;
  window.__clear();
  window.__hour(${h});
  const p = g.level.pools[0];
  const cx = p.x, cz = p.z, w = p.w ?? 10, d = p.d ?? 8;
  window.__place(cx - w / 2 - 4, null, cz - d / 2 - 4);
  window.__freeCam({ x: cx + w / 2 + 3, y: 2.6, z: cz + d / 2 + 4 }, { x: cx - 1, y: 0, z: cz - 1 });
  ${wade ? `window.__zs = [[cx + 2, cz + 4], [cx - 2, cz + 6], [cx + 5, cz + 7]].map(([x, z], i) => {
    const zz = window.__zombie(['robe', 'swimmer', 'steamed'][i], x, g.level.waterY - 0.8, z);
    zz.speed = 0;
    return zz;
  });` : ''}
  await window.__sleep(900);
  return { clock: g.shift.clock(), lights: +g.night.now.lights.toFixed(2), info: g.nightLights.info };
}`;

const scenes = [
  { name: 'n0_menu', wait: 300, js: menu.toString() },
  { name: 'n1_setup', wait: 50, js: setup.toString() },
  // площадь в разные часы смены
  { name: 'p0_2200', wait: 300, js: view(0, ...PLAZA) },
  { name: 'p1_2300', wait: 300, js: view(1, ...PLAZA) },
  { name: 'p2_0000', wait: 300, js: view(2, ...PLAZA) },
  { name: 'p4_0200', wait: 300, js: view(4, ...PLAZA) },
  { name: 'p6_0400', wait: 300, js: view(6, ...PLAZA) },
  { name: 'p7_0500', wait: 300, js: view(7, ...PLAZA) },
  { name: 'p8_0600', wait: 300, js: view(8, ...PLAZA) },
  // свет в окнах и в холле
  { name: 'porch0', wait: 300, js: view(0, ...PORCH) },
  { name: 'porch4', wait: 300, js: view(4, ...PORCH) },
  { name: 'hall0', wait: 300, js: view(0, ...HALL) },
  { name: 'hall4', wait: 300, js: view(4, ...HALL) },
  // зомби под фонарём и на открытой площади глубокой ночью
  { name: 'z0_lamp', wait: 300, js: view(0, ...ZOMBIES, zombiesAt) },
  { name: 'z4_lamp', wait: 300, js: view(4, ...ZOMBIES, zombiesAt) },
  { name: 'z4_far', wait: 300, js: view(4, ...FAR, farZombies) },
  // дорога и уличные фонари; бассейн
  { name: 'road4', wait: 300, js: view(4, ...ROAD) },
  { name: 'pool0', wait: 300, js: pool(0) },
  { name: 'pool4', wait: 300, js: pool(4) },
  { name: 'pool8', wait: 300, js: pool(8) },
  // освещение комплекса (NightLights): бра на фасаде АБК и свет над входом; дверь БК к бассейну;
  // подсветка чаши — зомби вброд ночью
  { name: 'wall0', wait: 300, js: view(0, [6, null, -3], [-11, 1.7, -11], [-11, 3.0, -23.5]) },
  { name: 'wall4', wait: 300, js: view(4, [6, null, -3], [-11, 1.7, -11], [-11, 3.0, -23.5]) },
  { name: 'wing4', wait: 300, js: view(4, [-4, null, -2], [3, 1.7, -15], [13, 2.6, -27]) },
  { name: 'door4_bk', wait: 300, js: view(4, [-4, null, -2], [54.5, 1.7, -25], [57.8, 2.2, -17]) },
  { name: 'pool4z', wait: 300, js: pool(4, true) },
  // луна и звёзды: с площади (небо в сторону луны открыто — проверено лучом) на её азимут, над кровлей
  { name: 'moon4', wait: 300, js: view(4, [-4, null, -2], [-6, 1.7, -14], [28.3, 11.7, 6.6]) },
  { name: 'moon7', wait: 300, js: view(7, [-4, null, -2], [-6, 1.7, -14], [28.3, 11.7, 6.6]) },
  // финал: 05:59:50, вокруг героя на площади зомби, часы снова идут → рассвет, зомби валятся
  {
    name: 'f1_dawn', wait: 0,
    js: `async () => {
      const g = window.__game;
      window.__clear();
      g.camera.update = window.__camOrig;
      window.__place(6, null, -4);
      g.camera.yaw = 0; g.camera.pitch = -0.12;
      window.__hour(7.996);
      window.__zs = [[3, -10], [8, -11], [1, -14], [6, -15], [10, -8]].map(([x, z], i) =>
        window.__zombie(['robe', 'swimmer', 'steamed'][i % 3], x, window.__gy(x, z), z));
      await window.__sleep(400);
      delete g.shift.update; // часы снова идут
      const t0 = performance.now();
      for (let k = 0; k < 100 && g.state !== 'victory'; k++) await window.__sleep(50);
      window.__dawnMs = Math.round(performance.now() - t0);
      await window.__sleep(900);
      return { state: g.state, dawnMs: window.__dawnMs, clock: g.shift.clock(), score: g.manager.score,
        dead: window.__zs.filter((z) => z.isDead).length, of: window.__zs.length, banner: document.getElementById('banner').textContent };
    }`,
  },
  // через ~2,5 с после рассвета: все лежат, экран итога ещё не вышел
  {
    name: 'f1b_down', wait: 0,
    js: `async () => {
      const g = window.__game;
      await window.__sleep(1500);
      return { state: g.state, overlay: g.hud.overlayMode, dead: window.__zs.filter((z) => z.isDead).length };
    }`,
  },
  {
    name: 'f2_victory', wait: 0,
    js: `async () => {
      const g = window.__game;
      for (let k = 0; k < 120 && g.hud.overlayMode !== 'victory'; k++) await window.__sleep(50);
      await window.__sleep(300);
      return { overlay: g.hud.overlayMode, title: document.getElementById('overlay-title').textContent,
        sub: document.getElementById('overlay-sub').textContent, stats: document.getElementById('overlay-stats').textContent,
        best: localStorage.getItem('ns_best') };
    }`,
  },
  // гибель в 01:12 (3,2 часа смены): экран с часами смены и рекордом
  {
    name: 'f3_gameover', wait: 0,
    js: `async () => {
      const g = window.__game;
      document.getElementById('overlay').click(); // новая смена
      await window.__sleep(200);
      g.manager.intermission = 1e9;
      g.shift.update = () => false;
      window.__hour(3.2);
      g.manager.score = 730; g.manager.kills = 41; g.manager.wave = 6;
      g.player.health.max = 100; g.player.health.current = 1;
      g.player.health.damage(5);
      await window.__sleep(1800);
      return { state: g.state, overlay: g.hud.overlayMode, sub: document.getElementById('overlay-sub').textContent,
        stats: document.getElementById('overlay-stats').textContent };
    }`,
  },
];

const out = process.argv[2] ?? 'night.json';
fs.writeFileSync(out, JSON.stringify(scenes, null, 2));
console.log(`${scenes.length} сцен → ${out}`);
