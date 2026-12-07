// Бассейн и маршруты (07.12.2026, Zombie.wade + Wading.ts + Level.randomSpawnPoint по длине пути):
// зомби спрыгивают с бортика в бассейн у выплыва (плюх), бредут по пояс к плывущему герою (бурун у
// пояса, вал перед грудью), сбоку — усы волн и пенный след; плывущий герой со своими усами; убитый
// вброд падает в воду (плюх); выбираются на бортик; мелкая детская чаша — по бедро. В ответах сцен —
// глубина ног и таза, множитель скорости, темп шага; в конце — длина пути до точек появления
// (по прямой и по полю путей) из нескольких мест арены.
//   node tools/scenes/make_pool.mjs pool.json
//   node tools/shot.mjs "http://localhost:5173/?debug=1" pool.json shots_pool 1600 900
// Чтобы снять зомби сбоку, их цель подменяется (поле путей и погоня — к точке на том берегу).
import fs from 'node:fs';

const setup = `
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  for (let i = 0; i < 80 && !window.__game; i++) await sleep(250);
  const g = window.__game;
  const loading = () => !document.getElementById('load-status')?.classList.contains('hidden');
  for (let i = 0; i < 200 && (loading() || !g.player.model); i++) await sleep(250);
  if (!window.__started) { g.startGame(); window.__started = true; }
  g.player.health.max = g.player.health.current = 1e9;
  g.manager.intermission = 1e9;
  const L = g.level, flow = g.manager.flow, wy = L.waterY;
  const V = g.camera.camera.position.constructor;
  // прицел в точку T: камера за плечом, её положение зависит от взгляда — несколько приближений
  window.__aimAt = (T, n = 30) => {
    for (let k = 0; k < n; k++) {
      const cam = g.camera.camera; cam.updateMatrixWorld();
      const D = T.clone().sub(cam.position).normalize();
      g.camera.yaw = Math.atan2(-D.x, -D.z); g.camera.pitch = Math.asin(D.y);
      g.tick();
    }
  };
  window.__look = (yaw, pitch) => { g.camera.yaw = yaw; g.camera.pitch = pitch; for (let k = 0; k < 6; k++) g.tick(); };
  window.__hero = (x, z) => { g.player.position.set(x, L.groundHeightAt(x, z, 0.5), z); for (let k = 0; k < 3; k++) g.tick(); };
  window.__clearZ = () => {
    window.__unfake?.();
    for (const z of g.manager.zombies) z.dispose(g.scene);
    g.manager.zombies.length = 0;
  };
  window.__spawn = (kind, x, z) => { const zz = g.manager.spawnZombie(kind); zz.position.set(x, L.groundHeightAt(x, z, 0.5), z); return zz; };
  window.__up = async (zs) => { for (let k = 0; k < 60 && zs.some(z => z.state === 'spawn'); k++) await sleep(100); };
  // таз и голова над ногами, ноги под зеркалом — у живого зомби
  window.__body = (z) => {
    const b = {}; z.mesh.traverse(o => { if (o.isBone && !b[o.name]) b[o.name] = o; });
    const y = (n) => { const o = b['mixamorig' + n]; if (!o) return null; const v = new V(); o.getWorldPosition(v); return +(v.y - wy).toFixed(2); };
    const w = z.actions.get('z_walk');
    return { kind: z.kind, k: +z.bodyScale.toFixed(2), feet: +(z.position.y - wy).toFixed(2), hips: y('Hips'), chest: y('Spine2'), head: y('Head'),
      waterK: +z.waterK.toFixed(2), walkRate: w ? +w.timeScale.toFixed(2) : null, act: z.currentAction, state: z.state };
  };
  // цель зомби подменена: идут к точке T (поле путей — туда же), а не к герою
  window.__fake = (zs, T) => {
    const fu = flow.update; window.__flowUpdate = fu;
    flow.update = (dt) => fu.call(flow, dt, T);
    fu.call(flow, 1, T); fu.call(flow, 1, T);
    for (const z of zs) { const u = z.update; z.__u = u; z.update = (dt, pp, nb, alive) => u.call(z, dt, T, nb, alive); }
    window.__unfake = () => {
      flow.update = window.__flowUpdate; window.__unfake = null;
      for (const z of g.manager.zombies) if (z.__u) { z.update = z.__u; delete z.__u; }
    };
  };
`;

const scene = (name, wait, body) => ({ name, wait, js: `async () => { ${setup} ${body} }` });

// бассейн у выплыва: x 43,5…62,5, z −44,5…−25,5 (юг — +z), глубина 1,4; канал — на западе у z −33…−30
const out = [
  // герой плывёт у середины, с юга с настила идут трое — снимок в миг, когда первый спрыгнул в воду
  scene('w1_enter', 0, `
    window.__clearZ();
    window.__hero(52, -33);
    window.__look(Math.PI, -0.1);
    const zs = [window.__spawn('robe', 49.6, -23.4), window.__spawn('swimmer', 52.2, -23.2), window.__spawn('steamed', 54.8, -23.4)];
    window.__zs = zs;
    await window.__up(zs);
    let k = 0;
    for (; k < 200 && !zs.some(z => z.wadeDepth > 0.25); k++) await sleep(25);
    await sleep(70);
    return { heroSwim: L.isSwimming(g.player.position), waitedMs: k * 25, zs: zs.map(window.__body) };`),
  // бредут к герою по пояс: бурун у пояса и вал перед грудью
  scene('w2_wade', 0, `
    const zs = window.__zs; const log = [];
    for (let k = 0; k < 8; k++) { await sleep(150); log.push(zs.map(z => +z.wadeDepth.toFixed(2))); }
    return { zs: zs.map(window.__body), sub: log };`),
  // в прицеле — ближе: где вода на теле
  scene('w2b_close', 300, `
    const zs = window.__zs; g.input.aimHeld = true;
    const z = zs.slice().sort((a, b) => a.position.distanceTo(g.player.position) - b.position.distanceTo(g.player.position))[0];
    const T = z.position.clone(); T.y = wy + 0.45; window.__aimAt(T);
    return { zs: zs.map(window.__body) };`),
  // дошли и бьют плывущего героя
  scene('w2c_reach', 0, `
    g.input.aimHeld = false;
    const zs = window.__zs; const hp0 = g.player.health.current;
    for (let k = 0; k < 60 && !zs.every(z => z.state === 'attack'); k++) await sleep(150);
    await sleep(1200);
    window.__look(Math.PI, -0.1);
    return { attacking: zs.filter(z => z.state === 'attack').length, damage: Math.round(hp0 - g.player.health.current), zs: zs.map(window.__body) };`),
  // сбоку: трое переходят бассейн с запада на восток (цель — восточный настил), герой на южном настиле
  scene('w3_side', 0, `
    window.__clearZ();
    window.__hero(53, -23.8);
    window.__look(0, -0.3);
    const zs = [window.__spawn('robe', 41.7, -36.6), window.__spawn('swimmer', 41.7, -39.2), window.__spawn('steamed', 41.7, -41.6)];
    window.__zs = zs;
    window.__fake(zs, new V(65.5, 0, -39));
    await window.__up(zs);
    const t0 = performance.now();
    for (let k = 0; k < 120; k++) { await sleep(100); const xs = zs.map(z => z.position.x).sort((a, b) => a - b); if (xs[1] > 50.5) break; }
    return { s: +((performance.now() - t0) / 1000).toFixed(1), zs: zs.map(window.__body), x: zs.map(z => +z.position.x.toFixed(1)) };`),
  // то же в прицеле — ближе
  scene('w3b_side_close', 250, `
    const zs = window.__zs; g.input.aimHeld = true;
    const xs = zs.map(z => z.position.x).sort((a, b) => a - b);
    window.__aimAt(new V(xs[1] - 0.6, wy + 0.2, -39));
    return { x: zs.map(z => +z.position.x.toFixed(1)) };`),
  // плывущий герой: пятится (S) — его усы расходятся от него вдаль, в кадре
  scene('w4_hero_swim', 0, `
    g.input.aimHeld = false;
    window.__clearZ();
    window.__hero(51, -40.5);
    window.__look(Math.PI / 2, -0.28);
    g.input.keys.add('KeyS');
    await sleep(1600);
    return { swim: L.isSwimming(g.player.position), x: +g.player.position.x.toFixed(2), y: +g.player.position.y.toFixed(2) };`),
  // убит вброд — падает в воду: плюх, когда голова дошла до воды
  scene('w5_death', 0, `
    g.input.keys.delete('KeyS');
    window.__clearZ();
    window.__hero(52, -33);
    window.__look(Math.PI, -0.12);
    const z = window.__spawn('robe', 52.1, -23.4);
    await window.__up([z]);
    for (let k = 0; k < 120 && !(z.wadeDepth > 0.3 && z.position.z < -27.4); k++) await sleep(50);
    const before = window.__body(z);
    z.takeHit(1e4, new V(0, 0, 1), z.position.clone(), false, 1.5);
    const h = new V(); let t = 0;
    for (; t < 80; t++) { await sleep(30); z.headWorld(h); if (h.y < wy + 0.3) break; }
    await sleep(70);
    return { before, fallMs: t * 30, headY: +(h.y - wy).toFixed(2) };`),
  // тело лежит у поверхности, круги расходятся
  scene('w5b_body', 900, `return { y: +(window.__game.manager.zombies[0].mesh.position.y - window.__game.level.waterY).toFixed(2) };`),
  // выбираются на северный бортик к герою на настиле
  scene('w6_exit', 0, `
    window.__clearZ();
    window.__hero(52, -46.6);
    window.__look(Math.PI, -0.22);
    const zs = [window.__spawn('robe', 50.6, -40), window.__spawn('steamed', 53.4, -40.5)];
    await window.__up(zs);
    let out = null;
    for (let k = 0; k < 160; k++) { await sleep(50); const o = zs.find(z => z.position.y > 0.2 && z.position.z < -44.2); if (o) { out = o; break; } }
    await sleep(120);
    return { out: out ? window.__body(out) : null, zs: zs.map(z => [+z.position.z.toFixed(2), +(z.position.y).toFixed(2)]) };`),
  // мелкая детская чаша (0,6 м): по бедро, замедление меньше
  scene('w7_kids', 0, `
    window.__clearZ();
    window.__hero(43.5, -14.6);
    window.__look(0, -0.2);
    const z = window.__spawn('robe', 43.6, -24.2);
    await window.__up([z]);
    let r = null;
    for (let k = 0; k < 120; k++) { await sleep(50); if (z.wadeDepth > 0.3 && Math.abs(z.position.z + 18.8) < 0.8) { r = window.__body(z); break; } }
    return { mid: r };`),
  // точки появления: длина пути по полю (м) — раньше (по прямой) и теперь, из разных мест арены
  scene('s1_spawn', 0, `
    window.__clearZ();
    const spots = { pool9: [50, -38], wing: [36, -31], bath: [-6, 7], kids: [43.5, -15], hall: [-6, -8], center: [10, 0], sea: [56.4, 2.7] };
    const pl = (p) => flow.pathMeters(p.x, p.z, p.y);
    const st = (a) => { if (!a.length) return null; const s = a.slice().sort((x, y) => x - y); const q = (f) => +s[Math.min(s.length - 1, Math.floor(f * s.length))].toFixed(0); return [q(0.5), q(0.9), +s[s.length - 1].toFixed(0)]; };
    const res = {};
    for (const [name, [x, z]] of Object.entries(spots)) {
      const H = new V(x, L.groundHeightAt(x, z, 0.5), z);
      flow.update(1, H); flow.update(1, H);
      const run = (f) => { const len = [], line = []; let none = 0; for (let i = 0; i < 400; i++) { const p = f(); const d = Math.hypot(p.x - x, p.z - z); line.push(d); const m = pl(p); if (m < 0) none++; else len.push(Math.max(m, d)); } return { path: st(len), line: st(line), noPath: none }; };
      res[name] = { before: run(() => L.randomSpawnPoint(H)), after: run(() => L.randomSpawnPoint(H, pl)) };
    }
    window.__hero(52, -33);
    return res;`),
];

const file = process.argv[2] ?? 'pool.json';
fs.writeFileSync(file, JSON.stringify(out, null, 1));
console.log(`${out.length} сцен → ${file}`);

