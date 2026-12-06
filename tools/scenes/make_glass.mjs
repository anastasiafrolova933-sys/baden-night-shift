// Бьющееся стекло (06.12.2026, systems/Glass.ts): прицел в стёклышко витража зала, трещина
// с первой пули, осыпь со второй, осколки на полу и зубцы в раме (вид сверху), витраж крыла,
// стекло двери (ищется закрытая, к которой есть прямой луч), новая игра — всё целое.
// В ответе сцены — запас прочности, разбито ли, сколько осколков летит и лежит.
//   node tools/scenes/make_glass.mjs glass.json
//   node tools/shot.mjs "http://localhost:5173/?debug=1" glass.json shots_glass
// Номера стёклышек (4 — зал, 274 — крыло) — по порядку обхода уровня на 06.12.2026; уровень
// поменяется — подобрать заново: window.__game.glass.panes (c, n — центр и нормаль в координатах меша).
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
  const gl = g.glass;
  const V = g.camera.camera.position.constructor;
  // герой в dist м перед стёклышком (с той стороны, где пол на ~1,4 м ниже центра), камера — в центр
  window.__aim = (p, dist, lift = 0, side = 0) => {
    p.mesh.updateWorldMatrix(true, false);
    const C = p.c.clone().applyMatrix4(p.mesh.matrixWorld);
    const N = p.n.clone().transformDirection(p.mesh.matrixWorld); N.y = 0; N.normalize();
    const U = new V(-N.z, 0, N.x);
    const res = [];
    for (const s of [1, -1]) {
      const P = C.clone().addScaledVector(N, s * dist).addScaledVector(U, side);
      const base = g.level.baseHeightAt(P.x, P.z);
      const gy = g.level.groundHeightAt(P.x, P.z, Math.max(base, C.y - 1.2) + 0.3);
      res.push({ s, P, gy, dy: C.y - gy });
    }
    const pick = res.filter(r => r.dy > 0.4 && r.dy < 2.6).sort((a, b) => Math.abs(a.dy - 1.4) - Math.abs(b.dy - 1.4))[0];
    if (!pick) return null;
    g.player.position.set(pick.P.x, pick.gy, pick.P.z);
    const T = C.clone(); T.y += lift;
    for (let k = 0; k < 6; k++) {
      const cam = g.camera.camera; cam.updateMatrixWorld();
      const D = T.clone().sub(cam.position).normalize();
      g.camera.yaw = Math.atan2(-D.x, -D.z);
      g.camera.pitch = Math.asin(D.y);
      g.tick();
    }
    return { C: C.toArray().map(v => +v.toFixed(2)), side: pick.s };
  };
  // первое, во что упрётся луч из центра экрана, — это стёклышко?
  window.__clear = (p) => {
    const cam = g.camera.camera; const dir = new V(); cam.getWorldDirection(dir);
    const rc = new g.camera.raycaster.constructor(cam.position, dir, 0, 40); rc.layers.enableAll();
    const h = rc.intersectObjects(g.level.raycastTargets, false)[0];
    return !!h && h.object === p.mesh && gl.find(h.object, h.faceIndex) === p;
  };
  window.__shoot = () => { g.weapon.cooldown = 0; g.weapon.bloom = 0; g.debugShoot(); };
`;

const scene = (name, wait, body) => ({ name, wait, js: `async () => { ${setup} ${body} }` });
const HALL = 4;
const WING = 274;
const out = [
  scene('g1_intact', 700, `return window.__aim(gl.panes[${HALL}], 3.5);`),
  scene('g2_crack', 400, `window.__shoot(); const p = gl.panes[${HALL}]; return { hp: p.hp, broken: p.broken };`),
  scene('g3_burst', 70, `window.__shoot(); const p = gl.panes[${HALL}]; return { hp: p.hp, broken: p.broken, shards: gl.shardMesh.count, teeth: gl.teethMesh.count };`),
  scene('g4_fall', 250, `return { flying: gl.flying, resting: gl.resting };`),
  scene('g5_floor', 2500, `return { flying: gl.flying, resting: gl.resting };`),
  scene('g6_top', 600, `const r = window.__aim(gl.panes[${HALL}], 2.2, -1.6, 0.6); return { r, flying: gl.flying, resting: gl.resting };`),
  scene('g7_wing', 700, `return window.__aim(gl.panes[${WING}], 3.5);`),
  scene('g8_wing_burst', 90, `window.__shoot(); window.__shoot(); const p = gl.panes[${WING}]; return { hp: p.hp, broken: p.broken };`),
  scene('g9_wing_after', 2500, `return { flying: gl.flying, resting: gl.resting, broken: gl.brokenCount };`),
  scene('g10_door', 700, `
    for (const p of gl.panes) {
      if (!p.moving || p.broken) continue;
      for (const d of [5, 4, 6]) if (window.__aim(p, d) && window.__clear(p)) { window.__door = p; return { i: gl.panes.indexOf(p), d }; }
    }
    return null;`),
  scene('g11_door_burst', 90, `const p = window.__door; if (!p) return null; window.__shoot(); window.__shoot(); return { hp: p.hp, broken: p.broken };`),
  scene('g12_door_after', 2000, `return { flying: gl.flying, resting: gl.resting, broken: gl.brokenCount };`),
  scene('g13_reset', 800, `g.startGame(); g.manager.intermission = 1e9; window.__aim(gl.panes[${HALL}], 3.5); return { broken: gl.brokenCount, shards: gl.shardMesh.count, teeth: gl.teethMesh.count };`),
];
fs.writeFileSync(process.argv[2] ?? 'glass.json', JSON.stringify(out, null, 2));
console.log('сцен:', out.length);
