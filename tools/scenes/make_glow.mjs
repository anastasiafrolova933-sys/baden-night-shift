// Свет внутри зданий и из окон на улицу (07.12.2026, NightMap.ts + SceneLight): ночная карта
// сверху (R — пятна светильников в помещениях, G — свет из окон, белым — окна со светом наружу),
// интерьеры и витражи вечером и в 02:00, зомби в свете окна.
//   node tools/scenes/make_glow.mjs glow.json
//   node tools/shot.mjs "http://localhost:5173/?debug=1" glow.json shots_glow 1600 900
import fs from 'node:fs';

const F = 1.05; // пол корпуса и крыла

const menu = async () => {
  const g = window.__game;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  for (let i = 0; i < 160 && !g.player.model; i++) await sleep(250);
  for (let i = 0; i < 80 && !window.__light.debug.night; i++) await sleep(250); // карта — после первого кадра
  await sleep(1500);
  const m = window.__light.debug.night;
  return { model: !!g.player.model, night: m ? { fixtures: m.fixtures, windows: m.windows, panes: m.panes } : null };
};

const setup = async () => {
  const g = window.__game;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__sleep = sleep;
  g.startGame();
  g.player.health.max = g.player.health.current = 1e9;
  g.manager.intermission = 1e9;
  g.shift.update = () => false; // часы стоят — час ставит __hour
  window.__hour = (h) => { g.shift.set(h); g.night.apply(h, true); };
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
    zz.speed = 0;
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

/** Ночная карта сверху поверх кадра: под крышей — тёмно-красное, пятна светильников ярче, свет из окон — зелёным. */
const mapView = async () => {
  const L = window.__light;
  const D = L.debug;
  const m = D.night;
  const nx = D.nx;
  const nz = D.nz;
  const x0 = L.U.slVolMin.value.x;
  const z0 = L.U.slVolMin.value.z;
  const S = 4;
  const small = document.createElement('canvas');
  small.width = nx;
  small.height = nz;
  const sc = small.getContext('2d');
  const img = sc.createImageData(nx, nz);
  for (let c = 0; c < nx * nz; c++) {
    const o = 4 * c;
    const cov = D.covered[c];
    img.data[o] = cov ? 45 + m.data[o] * 0.8 : 0;
    img.data[o + 1] = cov ? 12 : m.data[o + 1];
    img.data[o + 2] = cov ? 30 : 0;
    img.data[o + 3] = 255;
  }
  sc.putImageData(img, 0, 0);
  const cv = document.createElement('canvas');
  cv.width = nx * S;
  cv.height = nz * S;
  const ctx = cv.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(small, 0, 0, nx * S, nz * S);
  const px = (x) => ((x - x0) / 0.5) * S;
  const pz = (z) => ((z - z0) / 0.5) * S;
  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.fillStyle = '#9ab';
  ctx.font = '12px sans-serif';
  for (let x = Math.ceil(x0 / 10) * 10; x < x0 + nx * 0.5; x += 10) {
    ctx.beginPath(); ctx.moveTo(px(x), 0); ctx.lineTo(px(x), nz * S); ctx.stroke();
    ctx.fillText(`x${x}`, px(x) + 2, 12);
  }
  for (let z = Math.ceil(z0 / 10) * 10; z < z0 + nz * 0.5; z += 10) {
    ctx.beginPath(); ctx.moveTo(0, pz(z)); ctx.lineTo(nx * S, pz(z)); ctx.stroke();
    ctx.fillText(`z${z}`, 2, pz(z) - 2);
  }
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 2;
  for (const w of m.lit) {
    const ux = -w.oz;
    const uz = w.ox;
    ctx.beginPath();
    ctx.moveTo(px(w.x - ux * w.hu), pz(w.z - uz * w.hu));
    ctx.lineTo(px(w.x + ux * w.hu), pz(w.z + uz * w.hu));
    ctx.moveTo(px(w.x), pz(w.z));
    ctx.lineTo(px(w.x + w.ox * 0.8), pz(w.z + w.oz * 0.8));
    ctx.stroke();
  }
  cv.id = 'nmap';
  cv.style.cssText = 'position:fixed;left:0;top:0;z-index:99999;background:#000;height:100vh';
  document.body.appendChild(cv);
  await new Promise((r) => setTimeout(r, 200));
  // окна группами по 4 м — где витражи
  const groups = new Map();
  for (const w of m.lit) {
    const k = `${Math.round(w.x / 4) * 4},${Math.round(w.z / 4) * 4},${Math.round(w.ox)},${Math.round(w.oz)}`;
    const gr = groups.get(k) ?? { n: 0, y0: 99, y1: -99, p: 0 };
    gr.n++; gr.y0 = Math.min(gr.y0, +w.y0.toFixed(1)); gr.y1 = Math.max(gr.y1, +w.y1.toFixed(1)); gr.p += w.power;
    groups.set(k, gr);
  }
  const list = [...groups.entries()].sort((a, b) => b[1].n - a[1].n).slice(0, 30).map(([k, v]) => `${k}: ${v.n} шт, ${v.y0}…${v.y1} м, сила ${(v.p / v.n).toFixed(2)}`);
  return { fixtures: m.fixtures, windows: m.windows, panes: m.panes, x0, z0, nx, nz, groups: list };
};

/** Ракурс в час h: герой в стороне, свободная камера. */
const view = (h, hero, cam, at, extra = '') => `async () => {
  const g = window.__game;
  document.getElementById('nmap')?.remove();
  window.__clear();
  window.__hour(${h});
  window.__place(${hero[0]}, ${hero[1] ?? 'null'}, ${hero[2]});
  window.__freeCam({ x: ${cam[0]}, y: ${cam[1]}, z: ${cam[2]} }, { x: ${at[0]}, y: ${at[1]}, z: ${at[2]} });
  ${extra}
  await window.__sleep(900);
  return { clock: g.shift.clock(), room: +window.__light.U.slRoom.value.g.toFixed(3) };
}`;

const PLAZA = [[-4, null, -2], [6, 1.8, -2], [-4, 1.5, -20]];
const HALL = [[-4.5, F, -36], [-4.5, F + 1.65, -30.5], [-4.5, F + 0.2, -40]];
const PORCH = [[4, null, -8], [-1.5, 1.7, -14.5], [-8, 0.5, -22.5]];
// витраж к площади (z ≈ 0, свет на площадь — на север, к −z), с площади
const FRONT = [[12, null, -16], [-3, 1.7, -13], [-3, 0.6, -1]];
// витражи банного комплекса (x ≈ 52, свет на запад)
const BK = [[30, null, -24], [41, 1.7, -14], [52, 0.9, -11]];
// южный фасад (z ≈ 12, свет на юг)
const SOUTH = [[-20, null, 30], [-6, 1.7, 23], [-6, 0.8, 12]];
// зомби в свете витража у площади и вдали от него
const inLight = `
  window.__zs = [[-3, -4.2], [-1.2, -5.6], [-5, -7.5], [-2, -10.5]].map(([x, z], i) =>
    window.__zombie(['robe', 'swimmer', 'steamed', 'robe'][i], x, window.__gy(x, z), z, Math.PI));`;

/** Сауна банного комплекса (как l11_sauna в make_light.mjs): стены светятся сами — не пересвечены ли ночью. */
const sauna = (h) => `async () => {
  const g = window.__game;
  document.getElementById('nmap')?.remove();
  window.__clear();
  window.__hour(${h});
  const r = g.level.roomSpots[0];
  const mid = (poly) => { let x = 0, z = 0; for (const p of poly) { x += p[0] ?? p.x; z += p[1] ?? p.z; } return [x / poly.length, z / poly.length]; };
  const [cx, cz] = mid(r.zones[0]);
  const [dx, dz] = mid(r.zones[1]);
  const hx = cx + (cx - dx) * 0.25, hz = cz + (cz - dz) * 0.25;
  window.__place(hx, r.y, hz);
  await window.__sleep(700);
  window.__freeCam({ x: dx + (cx - dx) * 0.35, y: r.y + 1.55, z: dz + (cz - dz) * 0.35 }, { x: hx, y: r.y + 0.9, z: hz });
  await window.__sleep(900);
  return { clock: g.shift.clock() };
}`;

const scenes = [
  { name: 'n0_menu', wait: 300, js: menu.toString() },
  { name: 'n1_setup', wait: 50, js: setup.toString() },
  { name: 'g0_map', wait: 100, js: mapView.toString() },
  { name: 'front0', wait: 300, js: view(0, ...FRONT) },
  { name: 'front4', wait: 300, js: view(4, ...FRONT) },
  { name: 'front4z', wait: 300, js: view(4, ...FRONT, inLight) },
  { name: 'bk0', wait: 300, js: view(0, ...BK) },
  { name: 'bk4', wait: 300, js: view(4, ...BK) },
  { name: 'south4', wait: 300, js: view(4, ...SOUTH) },
  { name: 'porch0', wait: 300, js: view(0, ...PORCH) },
  { name: 'porch4', wait: 300, js: view(4, ...PORCH) },
  { name: 'plaza4', wait: 300, js: view(4, ...PLAZA) },
  { name: 'hall0', wait: 300, js: view(0, ...HALL) },
  { name: 'hall4', wait: 300, js: view(4, ...HALL) },
  { name: 'hall8', wait: 300, js: view(8, ...HALL) },
  { name: 'sauna0', wait: 300, js: sauna(0) },
  { name: 'sauna4', wait: 300, js: sauna(4) },
];

const out = process.argv[2] ?? 'glow.json';
fs.writeFileSync(out, JSON.stringify(scenes, null, 2));
console.log(`${scenes.length} сцен → ${out}`);
