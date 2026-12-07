// Разбитые окна (07.12.2026, Level.openPane + FlowField.refresh): витраж главного корпуса с площади —
// целый, разбит, герой проходит в зал; зомби с площади идёт к герою в зале сквозь проём (до разбитого
// стекла путь в обход — в ответе сцены шаги поля путей до и после); косой витраж крыла (стена —
// «лесенка» боксов); стёкла фургона (закалённые — крошка, рама пустая); новая игра — стены и стёкла
// снова целые.
//   node tools/scenes/make_windows.mjs windows.json
//   node tools/shot.mjs "http://localhost:5173/?debug=1" windows.json shots_windows
// Стёклышки ищутся по месту (ближайшее нижнее к точке), фургон — по материалу стёкол.
// Ход героя — клавишей W по взгляду камеры: взгляд ставится по линии «герой → центр стекла»
// (__walkFrom), а не по лучу камеры — камера сдвинута к плечу, по её лучу герой упрётся в косяк.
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
  const gl = g.glass, L = g.level, flow = g.manager.flow;
  const V = g.camera.camera.position.constructor;
  // стёклышко в координатах мира: центр, нормаль и «вдоль» по горизонтали, низ, верх, пол с двух сторон
  window.__info = (p) => {
    p.mesh.updateWorldMatrix(true, false);
    const mw = p.mesh.matrixWorld;
    const C = p.c.clone().applyMatrix4(mw);
    const N = p.n.clone().transformDirection(mw); N.y = 0; N.normalize();
    const U = new V(-N.z, 0, N.x);
    const vy = Math.abs(p.v.clone().transformDirection(mw).y);
    const bottom = C.y - p.hv * vy, top = C.y + p.hv * vy;
    const fl = (s) => L.groundHeightAt(C.x + N.x * 0.7 * s, C.z + N.z * 0.7 * s, bottom + 0.05);
    return { C, N, U, bottom, top, f: { 1: fl(1), '-1': fl(-1) } };
  };
  // нижнее стёклышко стены у точки (x, z)
  window.__near = (x, z) => {
    let best = null, bd = 1e9;
    for (const p of gl.panes) {
      if (p.moving) continue;
      const s = window.__info(p);
      const fl = Math.max(s.f[1], s.f[-1]);
      if (s.bottom - fl > 0.3 || s.top - fl < 1.75) continue;
      const d = Math.hypot(s.C.x - x, s.C.z - z);
      if (d < bd) { bd = d; best = p; }
    }
    return best;
  };
  // прицел в точку T: камера за плечом, её положение зависит от взгляда — несколько приближений
  window.__aimAt = (T, n = 30) => {
    for (let k = 0; k < n; k++) {
      const cam = g.camera.camera; cam.updateMatrixWorld();
      const D = T.clone().sub(cam.position).normalize();
      g.camera.yaw = Math.atan2(-D.x, -D.z); g.camera.pitch = Math.asin(D.y);
      g.tick();
    }
  };
  // герой в dist м от стёклышка со стороны side (по нормали), лицом к нему; камера — в центр стекла
  window.__face = (p, side, dist, lift = 0) => {
    const s = window.__info(p);
    const P = s.C.clone().addScaledVector(s.N, side * dist);
    g.player.position.set(P.x, s.f[side], P.z);
    const T = s.C.clone(); T.y += lift;
    window.__aimAt(T);
    return s;
  };
  // герой в dist м от стёклышка со стороны side, лицом точно к центру (ход по W — через центр проёма)
  window.__walkFrom = (p, side, dist) => {
    const s = window.__info(p);
    const P = s.C.clone().addScaledVector(s.N, side * dist);
    g.player.position.set(P.x, s.f[side], P.z);
    g.camera.yaw = Math.atan2(s.N.x * side, s.N.z * side); g.camera.pitch = 0;
    for (let k = 0; k < 4; k++) g.tick();
    return s;
  };
  // первое, во что упрётся луч из центра экрана, — это стёклышко?
  window.__clear = (p) => {
    const cam = g.camera.camera; const dir = new V(); cam.getWorldDirection(dir);
    const rc = new g.camera.raycaster.constructor(cam.position, dir, 0, 40); rc.layers.enableAll();
    const h = rc.intersectObjects(L.raycastTargets, false)[0];
    return !!h && h.object === p.mesh && gl.find(h.object, h.faceIndex) === p;
  };
  // видно ли точку T из камеры: пучок лучей вокруг неё (решётку из реек одиночный луч проходит) по
  // всей сцене — рейки и декор не среди целей пуль; не в счёт герой, зомби, стекло и осколки
  window.__sees = (T) => {
    const cam = g.camera.camera; cam.updateMatrixWorld();
    const rc = new g.camera.raycaster.constructor(); rc.layers.enableAll();
    rc.params.Points.threshold = 0; rc.params.Line.threshold = 0;
    const solid = (h) => {
      const o = h.object;
      if (o.isSkinnedMesh || o.isPoints || o.isLine || o.isSprite || o === gl.shardMesh || o === gl.teethMesh) return false;
      const m = Array.isArray(o.material) ? o.material[0] : o.material;
      if (!m || m.visible === false || (m.transparent && m.opacity < 0.9)) return false;
      for (let q = o; q; q = q.parent) if (!q.visible || q === g.player.mesh) return false;
      return true;
    };
    for (const [dx, dy, dz] of [[0, 0, 0], [0.3, 0, 0], [-0.3, 0, 0], [0, 0, 0.3], [0, 0, -0.3], [0, 0.3, 0], [0, -0.3, 0]]) {
      const D = new V(T.x + dx, T.y + dy, T.z + dz).sub(cam.position);
      const far = D.length() - 0.7; D.normalize();
      rc.set(cam.position, D); rc.far = far;
      if (rc.intersectObject(g.scene, true).some(solid)) return false;
    }
    return true;
  };
  // место героя со стороны side, откуда камера за спиной видит проём (не через рейки и стойки)
  window.__spot = (p, side) => {
    const s = window.__info(p);
    const T = s.C.clone(); T.y = s.f[side] + 1.2;
    for (const d of [2.5, 3.5, 1.8]) for (const u of [0, 1.5, -1.5, 3, -3, 4.5, -4.5]) {
      const H = s.C.clone().addScaledVector(s.N, side * d).addScaledVector(s.U, u);
      H.y = L.groundHeightAt(H.x, H.z, s.f[side] + 0.5);
      const c = H.clone(); L.resolveCapsule(c, 0.42, 1.75);
      if (Math.hypot(c.x - H.x, c.z - H.z) > 0.05) continue;
      g.player.position.copy(H);
      window.__aimAt(T, 12);
      if (window.__sees(T)) return { d, u };
    }
    return null;
  };
  window.__shoot = () => { g.weapon.cooldown = 0; g.weapon.bloom = 0; g.debugShoot(); };
  window.__breakIt = async (p) => { for (let k = 0; k < 6 && !p.broken; k++) { window.__shoot(); await sleep(120); } return p.broken; };
  // сторона стекла, где стоит точка (+1 / −1 по нормали), и насколько далеко от плоскости
  window.__side = (p, pos) => { const s = window.__info(p); return +((pos.x - s.C.x) * s.N.x + (pos.z - s.C.z) * s.N.z).toFixed(2); };
`;

const scene = (name, wait, body) => ({ name, wait, js: `async () => { ${setup} ${body} }` });

// витраж главного корпуса с площади (площадь — против нормали стекла: OUT = −1) и косой витраж крыла
const FACADE = [-6, -3.9];
const OUT = -1;
const WING = [35.7, -28.3];

const out = [
  scene('o1_facade', 700, `
    const p = window.__near(${FACADE[0]}, ${FACADE[1]}); window.__p = p;
    const s = window.__face(p, ${OUT}, 4.2);
    const A = s.C.clone().addScaledVector(s.N, 2.5); A.y = s.f[1];
    const B = s.C.clone().addScaledVector(s.N, -2.5); B.y = s.f[-1];
    flow.update(1, B);
    window.__routeBefore = flow.distAt(A.x, A.z, A.y);
    return { i: gl.panes.indexOf(p), C: s.C.toArray().map(v => +v.toFixed(2)), floor: s.f, h: +(s.top - s.bottom).toFixed(2), routeBefore: window.__routeBefore };`),
  scene('o2_break', 900, `
    const p = window.__p; const broken = await window.__breakIt(p);
    return { broken, opened: p.opened, pieces: L.colliders.filter(c => c.piece).length, passages: L.passages.length };`),
  scene('o3_route', 300, `
    const p = window.__p; const s = window.__info(p);
    const A = s.C.clone().addScaledVector(s.N, 2.5); A.y = s.f[1];
    const B = s.C.clone().addScaledVector(s.N, -2.5); B.y = s.f[-1];
    flow.update(1, B);
    return { routeBefore: window.__routeBefore, routeAfter: flow.distAt(A.x, A.z, A.y) };`),
  // шаг в проём: герой в раме разбитого витража, камера с площади за спиной
  scene('o4_walk_in', 0, `
    const p = window.__p; window.__walkFrom(p, ${OUT}, 2.2);
    g.input.keys.add('KeyW'); await sleep(600); g.input.keys.delete('KeyW');
    return { heroSide: window.__side(p, g.player.position) };`),
  // дальше в зал: камера проходит в проём следом
  scene('o4b_inside', 0, `
    const p = window.__p;
    g.input.keys.add('KeyW'); await sleep(700); g.input.keys.delete('KeyW'); await sleep(250);
    return { heroSide: window.__side(p, g.player.position), y: +g.player.position.y.toFixed(2) };`),
  // герой в зале, зомби с площади: снимок — зомби в проёме
  scene('o5_zombie', 0, `
    const p = window.__p; const s = window.__info(p);
    for (const z of g.manager.zombies) z.position.set(1e4, 0, 1e4);
    const spot = window.__spot(p, ${-OUT});
    const Z = s.C.clone().addScaledVector(s.N, ${OUT} * 6).addScaledVector(s.U, 1.5);
    g.manager.spawnZombie();
    const z = g.manager.zombies[g.manager.zombies.length - 1]; window.__z = z;
    // встаёт с земли (z_spawn) и сам переходит в погоню — режим не подменять: поза так и осталась бы лёжа
    z.position.set(Z.x, s.f[${OUT}], Z.z);
    for (let k = 0; k < 50 && z.state === 'spawn'; k++) await sleep(100);
    const track = []; window.__track = track;
    for (let k = 0; k < 40; k++) { await sleep(150); const sd = window.__side(p, z.position); track.push(sd); if (sd * ${-OUT} > -0.25) break; }
    return { spot, track };`),
  // зомби дошёл до героя
  scene('o5b_reach', 0, `
    const p = window.__p; const z = window.__z; const track = window.__track;
    for (let k = 0; k < 24; k++) { await sleep(200); track.push(window.__side(p, z.position)); if (z.position.distanceTo(g.player.position) < 1.6) break; }
    return { track, reached: z.position.distanceTo(g.player.position) < 2.2 };`),
  scene('o6_wing', 900, `
    for (const z of g.manager.zombies) z.position.set(1e4, 0, 1e4);
    const p = window.__near(${WING[0]}, ${WING[1]}); window.__w = p;
    const s = window.__info(p);
    const side = s.f[1] <= s.f[-1] ? 1 : -1;
    window.__face(p, side, 3.6);
    const broken = await window.__breakIt(p);
    await sleep(600);
    window.__walkFrom(p, side, 2.0);
    g.input.keys.add('KeyW'); await sleep(900); g.input.keys.delete('KeyW'); await sleep(200);
    return { i: gl.panes.indexOf(p), broken, opened: p.opened, heroSide: window.__side(p, g.player.position), startSide: side };`),
  scene('o7_van', 1200, `
    const vp = gl.panes.filter(q => q.mesh.material.color && q.mesh.material.color.getHex() === 0x1b222b);
    window.__van = vp;
    // нормаль стёклышка может смотреть внутрь фургона — наружу: от середины фургона
    const mid = new V(); for (const q of vp) mid.add(window.__info(q).C); mid.divideScalar(vp.length);
    window.__out = (q) => { const s = window.__info(q); if ((s.C.x - mid.x) * s.N.x + (s.C.z - mid.z) * s.N.z < 0) s.N.negate(); return s; };
    // боковое окно (длинное), со стороны площади — где земля ниже
    const sideWin = vp.filter(q => q.hu > 0.4 && q.hu < 0.7);
    const p = sideWin.sort((a, b) => { const sa = window.__out(a), sb = window.__out(b); return L.baseHeightAt(sa.C.x + sa.N.x * 4, sa.C.z + sa.N.z * 4) - L.baseHeightAt(sb.C.x + sb.N.x * 4, sb.C.z + sb.N.z * 4); })[0];
    const s = window.__out(p);
    // место, откуда луч из центра экрана упирается именно в это стекло (а не в стойку или крышу)
    let used = null;
    for (const d of [3.6, 3.0, 4.4]) {
      for (const lift of [0, -0.08, 0.08, -0.15]) {
        const P = s.C.clone().addScaledVector(s.N, d);
        g.player.position.set(P.x, L.groundHeightAt(P.x, P.z, 5), P.z);
        const T = s.C.clone(); T.y += lift; window.__aimAt(T);
        if (window.__clear(p)) { used = { d, lift }; break; }
      }
      if (used) break;
    }
    const t0 = gl.teethMesh.count;
    const broken = await window.__breakIt(p);
    return { vanPanes: vp.length, sideWindows: sideWin.length, used, broken, opened: p.opened, shards: gl.shardMesh.count, teethAdded: gl.teethMesh.count - t0 };`),
  // в прицеле, поближе и чуть сбоку — пустая рама и тёмный салон за ней
  scene('o8_van_after', 700, `
    const p = window.__van.find(q => q.broken);
    const s = window.__out(p);
    g.input.aimHeld = true;
    const P = s.C.clone().addScaledVector(s.N, 2.2).addScaledVector(s.U, 0.9);
    g.player.position.set(P.x, L.groundHeightAt(P.x, P.z, 5), P.z);
    window.__aimAt(s.C);
    return { resting: gl.resting, flying: gl.flying };`),
  scene('o9_reset', 900, `
    g.input.aimHeld = false;
    g.startGame(); g.manager.intermission = 1e9; g.player.health.max = g.player.health.current = 1e9;
    for (let k = 0; k < 3; k++) { flow.update(1, g.player.position); await sleep(50); }
    const p = window.__p; const s = window.__face(p, ${OUT}, 4.2);
    const c = s.C.clone(); c.y = s.f[1]; L.resolveCapsule(c, 0.42, 1.75);
    return { broken: gl.brokenCount, openings: L.openings.length, pieces: L.colliders.filter(q => q.piece).length, passages: L.passages.length, wallPush: +Math.hypot(c.x - s.C.x, c.z - s.C.z).toFixed(2) };`),
];

const file = process.argv[2] ?? 'windows.json';
fs.writeFileSync(file, JSON.stringify(out, null, 1));
console.log(`${out.length} сцен → ${file}`);
