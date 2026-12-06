// Свет (07.12.2026): лампы в шейдере вместо PointLight, затенение углов и «видно ли небо»
// (объёмная карта), ореолы, цветокоррекция. Одни и те же ракурсы — для старой и новой сборки.
// Герой бессмертен, волны стоят.
//   node tools/scenes/make_light.mjs light.json
//   node tools/shot.mjs "http://localhost:5173/?debug=1" light.json shots_light 1600 900
import fs from 'node:fs';

const F = 1.05; // пол корпуса и крыла

const menu = async () => {
  const g = window.__game;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  for (let i = 0; i < 160 && !g.player.model; i++) await sleep(250);
  await sleep(1500); // затенение проявляется после первого кадра
  return { model: !!g.player.model, light: !!window.__light };
};

const setup = async () => {
  const g = window.__game;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__sleep = sleep;
  g.startGame();
  g.player.health.max = g.player.health.current = 1e9;
  g.manager.intermission = 1e9;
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
  // модель зомби грузится после героя
  let model = false;
  for (let i = 0; i < 120 && !model; i++) {
    window.__clear();
    const z = g.manager.spawnZombie('robe');
    model = !!z.model;
    if (!model) await sleep(500);
  }
  window.__clear();
  return { model, pools: g.level.pools?.length, rooms: g.level.roomSpots?.length };
};

/** Ракурс: герой в стороне (или в кадре), свободная камера. */
const view = (hero, cam, at, extra = '') => `async () => {
  window.__clear();
  window.__place(${hero[0]}, ${hero[1] ?? 'null'}, ${hero[2]});
  window.__freeCam({ x: ${cam[0]}, y: ${cam[1]}, z: ${cam[2]} }, { x: ${at[0]}, y: ${at[1]}, z: ${at[2]} });
  ${extra}
  await window.__sleep(900);
  return { hero: window.__game.player.position.toArray().map((v) => +v.toFixed(2)) };
}`;

const scenes = [
  { name: 'l0_menu', wait: 300, js: menu.toString() },
  { name: 'l1_setup', wait: 50, js: setup.toString() },
  // площадь: фонари, гирлянды, фасад со ступенями
  { name: 'l2_plaza', wait: 300, js: view([-4, null, -2], [6, 1.8, -2], [-4, 1.5, -20]) },
  // основание фасада и крыльцо ближе: стык стен с землёй, ящик-клумба
  { name: 'l3_porch', wait: 300, js: view([4, null, -8], [-1.5, 1.7, -14.5], [-8, 0.5, -22.5]) },
  // фонарь у восточного края площади: пятно света, стена за ним
  { name: 'l4_lamp', wait: 300, js: view([4, null, -2], [11.5, 1.6, -5.5], [16, 0.4, -13]) },
  // холл входной группы: свет зала, проход в раздевалку
  { name: 'l5_hall', wait: 300, js: view([-4.5, F, -36], [-4.5, F + 1.65, -30.5], [-4.5, F + 0.2, -40]) },
  // кафе крыла: солнце в окна, колонны, столы
  { name: 'l6_cafe', wait: 300, js: view([33, F, -25], [21.4, F + 1.75, -16.4], [27.5, F + 0.3, -22.5]) },
  // холл детской: витраж, белые стулья, знак
  { name: 'l7_kids', wait: 300, js: view([30.5, F, -43.0], [33.2, F + 1.55, -44.9], [37.2, F + 0.45, -47.0]) },
  // дорога за забором: уличные фонари на опорах
  { name: 'l8_road', wait: 300, js: view([-20, null, 10], [-24, 1.9, 9], [-30.5, 1.2, -4]) },
  // зомби у стены корпуса под фонарём: затенение со стороны стены, свет лампы на телах
  {
    name: 'l9_zombies', wait: 300,
    js: view([-6, null, -8], [-11.8, 1.75, -14.2], [-15.6, 0.9, -21.2], `
      window.__zs = [[-15.0, -20.6], [-13.4, -21.8], [-17.2, -21.4], [-16.2, -18.2]].map(([x, z]) => {
        const zz = window.__zombie('robe', x, window.__gy(x, z), z);
        zz.speed = 0;
        return zz;
      });`),
  },
  // бассейн: вода, борта, шезлонги на снегу
  {
    name: 'l10_pool', wait: 300,
    js: `async () => {
      const g = window.__game;
      window.__clear();
      const p = g.level.pools[0];
      const cx = p.x, cz = p.z, w = p.w ?? 10, d = p.d ?? 8;
      window.__place(cx - w / 2 - 4, null, cz - d / 2 - 4);
      window.__freeCam({ x: cx + w / 2 + 3, y: 2.6, z: cz + d / 2 + 4 }, { x: cx - 1, y: 0, z: cz - 1 });
      await window.__sleep(900);
      return { pool: [cx, cz, w, d] };
    }`,
  },
  // сауна банного комплекса: тёплый свет переезжает внутрь, полки и печь
  {
    name: 'l11_sauna', wait: 300,
    js: `async () => {
      const g = window.__game;
      window.__clear();
      const r = g.level.roomSpots[0];
      const mid = (poly) => {
        let x = 0, z = 0;
        for (const p of poly) { x += p[0] ?? p.x; z += p[1] ?? p.z; }
        return [x / poly.length, z / poly.length];
      };
      const [cx, cz] = mid(r.zones[0]); // сауна
      const [dx, dz] = mid(r.zones[1]); // у двери снаружи
      // герой — в глубине сауны (свет переезжает к нему), камера — из двери
      const hx = cx + (cx - dx) * 0.25, hz = cz + (cz - dz) * 0.25;
      window.__place(hx, r.y, hz);
      await window.__sleep(700);
      window.__freeCam({ x: dx + (cx - dx) * 0.35, y: r.y + 1.55, z: dz + (cz - dz) * 0.35 }, { x: hx, y: r.y + 0.9, z: hz });
      await window.__sleep(900);
      const L = r.light;
      return { room: [+cx.toFixed(2), +cz.toFixed(2), r.y], door: [+dx.toFixed(2), +dz.toFixed(2)], light: [L.x, L.y, L.z].map((v) => +v.toFixed(2)) };
    }`,
  },
];

const out = process.argv[2] ?? 'light.json';
fs.writeFileSync(out, JSON.stringify(scenes, null, 2));
console.log(`${scenes.length} сцен → ${out}`);
