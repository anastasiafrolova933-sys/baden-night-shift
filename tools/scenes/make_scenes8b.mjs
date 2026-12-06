// Маршруты зомби — разбор недошедших (06.12.2026): зомби ставятся в заданные точки спавна,
// путь пишется каждые 5 с до 80 с. Работает и на старой сборке (без полей саун).
//   node make_scenes8b.mjs scenes.json
//   node shot_cdp.mjs "<адрес>?debug=1" scenes.json shots 1280 720
import fs from 'node:fs';

const setup = async () => {
  const g = window.__game;
  for (let i = 0; i < 160 && !g.player.model; i++) await new Promise((r) => setTimeout(r, 250));
  g.startGame();
  g.player.health.max = g.player.health.current = 1e9;
  g.manager.intermission = 1e9;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__trace = async (name, hx, hy, hz, spawns, secs = 80) => {
    const m = g.manager;
    for (const zz of m.zombies) zz.dispose(g.scene);
    m.zombies.length = 0;
    g.player.position.set(hx, hy, hz);
    await sleep(400);
    for (let i = 0; i < spawns.length; i++) m.spawnZombie();
    const zs = m.zombies.slice();
    const L = g.level;
    zs.forEach((zz, i) => {
      const [x, z] = spawns[i];
      zz.position.set(x, L.groundHeightAt(x, z, L.baseHeightAt(x, z) + 0.05), z);
    });
    const track = zs.map(() => []);
    const reached = zs.map(() => null);
    const t0 = performance.now();
    let t = 0;
    let next = 0;
    while (t < secs) {
      await sleep(250);
      t = (performance.now() - t0) / 1000;
      const p = g.player.position;
      zs.forEach((zz, i) => {
        const d = Math.hypot(zz.position.x - p.x, zz.position.z - p.z);
        if (reached[i] === null && d < 2 && Math.abs(zz.position.y - p.y) < 1.5) reached[i] = +t.toFixed(1);
      });
      if (t >= next) {
        next += 5;
        zs.forEach((zz, i) => track[i].push([+zz.position.x.toFixed(1), +zz.position.z.toFixed(1), +zz.position.y.toFixed(1)]));
      }
      if (reached.every((r) => r !== null)) break;
    }
    return { name, reached, track: track.map((tr) => tr.map((q) => q.join(',')).join(' → ')) };
  };
  return 1;
};

const T = (name, hx, hy, hz, spawns) => ({
  name, wait: 50,
  js: new Function(`return async () => window.__trace(${JSON.stringify(name)}, ${hx}, ${hy}, ${hz}, ${JSON.stringify(spawns)});`)(),
});

const scenes = [
  { name: '880_setup', wait: 50, js: setup },
  T('881_cafe_from_south', 21.6, 1.05, -20, [[32.4, 29], [25.5, 29]]),
  T('882_hall_from_north', -4.5, 1.05, -31, [[30.4, -55.5]]),
  T('883_sauna14_from_north', 38.2, 0, 8.4, [[19.6, -42.9]]),
  T('884_square_from_south_east', -15, 0, -13, [[42.7, 29]]),
];

fs.writeFileSync(process.argv[2], JSON.stringify(scenes.map((s) => ({ name: s.name, wait: s.wait, js: s.js.toString() })), null, 1));
console.log('scenes:', scenes.length);
