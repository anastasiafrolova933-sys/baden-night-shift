// Маршруты зомби после правок 06.12.2026: проход крыло → зона 4, «островки» (стойка немецкого
// бара, скамья раздевалки, бортик купели 0,5 м), шезлонги на пути. Герой бессмертен; в ответе —
// когда каждый зомби дошёл (ближе 2 м), ближе всего подошёл, где остался, сколько ударов.
// Путь с южного забора в БК — ~130 м (вокруг западного торца): медленным зомби мало 70 с.
//   node tools/scenes/make_routes.mjs routes.json
//   node tools/shot.mjs "http://localhost:5173/?debug=1" routes.json shots_routes
import fs from 'node:fs';

const setup = async () => {
  const g = window.__game;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  for (let i = 0; i < 160 && !g.player.model; i++) await sleep(250);
  g.startGame();
  g.player.health.max = g.player.health.current = 1e9;
  g.manager.intermission = 1e9;
  window.__sleep = sleep;
  const L = g.level;
  window.__gy = (x, z) => L.groundHeightAt(x, z, L.baseHeightAt(x, z) + 0.05);
  // spawns: массив [x, z] или число — столько штатных появлений (~28 м от героя)
  window.__run = async (hx, hy, hz, spawns, secs = 60, yaw = 0) => {
    const m = g.manager;
    for (const zz of m.zombies) zz.dispose(g.scene);
    m.zombies.length = 0;
    g.loungers?.reset();
    g.player.position.set(hx, hy, hz);
    g.player.velocity?.set?.(0, 0, 0);
    g.camera.yaw = yaw;
    g.camera.pitch = -0.45;
    await sleep(600);
    const n = typeof spawns === 'number' ? spawns : spawns.length;
    for (let i = 0; i < n; i++) m.spawnZombie();
    const zs = m.zombies.slice();
    if (typeof spawns !== 'number') {
      zs.forEach((zz, i) => {
        const [x, z] = spawns[i];
        zz.position.set(x, window.__gy(x, z), z);
      });
    }
    const spawn = zs.map((zz) => `${zz.position.x.toFixed(1)},${zz.position.z.toFixed(1)}`);
    const reached = zs.map(() => null);
    const minD = zs.map(() => Infinity);
    const last = zs.map(() => '');
    const hp0 = g.player.health.current;
    let firstHit = null;
    const t0 = performance.now();
    let t = 0;
    while (t < secs) {
      await sleep(200);
      t = (performance.now() - t0) / 1000;
      const p = g.player.position;
      zs.forEach((zz, i) => {
        const d = Math.hypot(zz.position.x - p.x, zz.position.z - p.z);
        minD[i] = Math.min(minD[i], d);
        if (reached[i] === null && d < 2 && Math.abs(zz.position.y - p.y) < 1.5) reached[i] = +t.toFixed(1);
        last[i] = `${zz.position.x.toFixed(1)},${zz.position.z.toFixed(1)},${zz.position.y.toFixed(2)}`;
      });
      if (firstHit === null && g.player.health.current < hp0) firstHit = +t.toFixed(1);
      if (reached.every((r) => r !== null) && firstHit !== null && t > (firstHit ?? 0) + 3) break;
    }
    const p = g.player.position;
    return {
      hero: `${p.x.toFixed(1)},${p.z.toFixed(1)},${p.y.toFixed(2)}`,
      spawn, reached, minD: minD.map((d) => +d.toFixed(1)), last,
      hits: Math.round((hp0 - g.player.health.current) / 10), firstHit, sec: +t.toFixed(1),
    };
  };
  return { loungers: !!g.loungers };
};

const scenes = [
  { name: 'rf_setup', wait: 50, js: setup.toString() },
  // 1) застревал у стены прохода крыло → зона 4 (x 5,4; z −31)
  { name: 'rf1_hall_from_north', wait: 50, js: `async () => window.__run(-4.5, 1.05, -31, [[30.4, -55.5]], 70, Math.PI / 2)` },
  // 2) стойка немецкого бара БК (верх 1,1)
  { name: 'rf2_bar_counter', wait: 50, js: `async () => window.__run(9.95, 1.1, 11.5, 4, 70, -Math.PI / 2)` },
  // 3) скамья в мужской раздевалке крыла (пол 1,05 + 0,45)
  { name: 'rf3_wing_bench', wait: 50, js: `async () => window.__run(12.8, 1.5, -33.7, 4, 70, Math.PI / 2)` },
  // 4) настил большого бассейна между группами шезлонгов
  { name: 'rf4_pool_deck', wait: 50, js: `async () => window.__run(64.3, window.__gy(64.3, -38.5), -38.5, 4, 60, Math.PI / 2)` },
  // 5) группа шезлонгов прямо на пути: зомби с севера, герой с юга
  { name: 'rf5_through_loungers', wait: 50, js: `async () => { const r = await window.__run(27.5, window.__gy(27.5, -4.5), -4.5, [[27.5, -14]], 40, 0); const ls = window.__game.loungers; r.moved = ls ? ls.items.filter((l) => Math.hypot(l.x - l.hx, l.z - l.hz) > 0.2).length : -1; return r; }` },
  // 6) помост h 0,5 у зала аэро-гидро (островок 77 узлов)
  { name: 'rf6_platform', wait: 50, js: `async () => window.__run(54.8, 0.5, -11, 4, 60, 0)` },
];
fs.writeFileSync(process.argv[2], JSON.stringify(scenes));
console.log(`сцен: ${scenes.length}`);
