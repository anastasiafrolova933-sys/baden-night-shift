// Проверка маршрутов зомби (пакет «Реализм и физика», шаг 8): герой бессмертен и стоит
// в ключевой точке, 4 зомби появляются штатно (у забора, ~28 м от героя) и идут к нему
// своей скоростью. Зомби «дошёл», если он ближе 2 м по горизонтали и не дальше 1,5 м по
// высоте; удары по герою считаются по убыли здоровья. На точку — не больше 50 с.
//   node make_scenes8.mjs scenes.json
//   node shot_cdp.mjs "http://localhost:5173/?debug=1" scenes.json shots 1280 720
import fs from 'node:fs';

const setup = async () => {
  const g = window.__game;
  for (let i = 0; i < 120 && !g.player.model; i++) await new Promise((r) => setTimeout(r, 250));
  g.startGame();
  g.player.health.max = g.player.health.current = 1e9;
  g.manager.intermission = 1e9; // волны не идут — зомби только наши
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__sleep = sleep;
  window.__gy = (x, z) => g.level.groundHeightAt(x, z, g.level.baseHeightAt(x, z) + 0.05);

  window.__route = async (name, x, z, y, yaw) => {
    const m = g.manager;
    for (const zz of m.zombies) zz.dispose(g.scene);
    m.zombies.length = 0;
    g.player.position.set(x, y, z);
    g.camera.yaw = yaw; g.camera.pitch = -0.35;
    await sleep(400); // менеджер запомнил, где герой; поле путей пересчитано
    for (let i = 0; i < 4; i++) m.spawnZombie();
    const zs = m.zombies.slice();
    const spawn = zs.map((zz) => [+zz.position.x.toFixed(1), +zz.position.z.toFixed(1)]);
    const reached = zs.map(() => null);
    const minD = zs.map(() => Infinity);
    const hp0 = g.player.health.current;
    const t0 = performance.now();
    let t = 0;
    while (t < 50) {
      await sleep(250);
      t = (performance.now() - t0) / 1000;
      const p = g.player.position;
      zs.forEach((zz, i) => {
        const d = Math.hypot(zz.position.x - p.x, zz.position.z - p.z);
        minD[i] = Math.min(minD[i], d);
        if (reached[i] === null && d < 2 && Math.abs(zz.position.y - p.y) < 1.5) reached[i] = +t.toFixed(1);
      });
      if (reached.every((r) => r !== null) && g.player.health.current < hp0) break;
    }
    const p = g.player.position;
    return {
      name,
      hero: [+p.x.toFixed(1), +p.y.toFixed(2), +p.z.toFixed(1)],
      spawn,
      reached,
      minD: minD.map((d) => +d.toFixed(1)),
      hits: Math.round(hp0 - g.player.health.current),
      sec: +t.toFixed(1),
    };
  };
  const big = [...g.level.pools].sort((a, b) => b.w * b.d - a.w * a.d)[0];
  window.__big = big;
  return { pools: g.level.pools.map((q) => [q.x, q.z, q.w, q.d, q.tint ?? '']) };
};

const route = (name, body) => ({ name, wait: 50, js: body });

const scenes = [
  { name: '80_setup', wait: 50, js: setup },
  route('81_square', async () => window.__route('площадь', -15, -13, window.__gy(-15, -13), 0)),
  // восточный настил: между группами шезлонгов (они стоят на x 65, z −42…−30)
  route('82_pool_deck', async () => window.__route('настил большого бассейна', 64.3, -38.5, window.__gy(64.3, -38.5), Math.PI / 2)),
  route('83_in_big_pool', async () => {
    const g = window.__game;
    const P = window.__big;
    const x = P.x - 3, z = P.z + 6;
    return window.__route('в большом бассейне', x, z, g.level.swimFloorAt(x, z) ?? 0, 0);
  }),
  route('84_main_hall', async () => {
    const h = window.__game.level.hallSpot;
    return window.__route('зал входной группы', h.light.x, h.light.z, h.y, 0);
  }),
  route('85_wing_cafe', async () => window.__route('кафе крыла (пол 1,05)', 22, -20, window.__game.level.groundHeightAt(22, -20, 1.2), Math.PI / 2)),
  route('86_sauna14', async () => {
    const r = window.__game.level.roomSpots[4];
    return window.__route('сауна 14', r.light.x, r.light.z, r.y, 0);
  }),
  route('87_sea_pool', async () => {
    const g = window.__game;
    const x = 56.4, z = 2.7;
    return window.__route('морской бассейн БК', x, z, g.level.swimFloorAt(x, z) ?? 0, 0);
  }),
];

fs.writeFileSync(process.argv[2], JSON.stringify(scenes.map((s) => ({ name: s.name, wait: s.wait, js: s.js.toString() })), null, 1));
console.log('scenes:', scenes.length);
