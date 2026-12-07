// Износ и грязь (07.12.2026): снег на выступах и намёт у стен, грязь и подтёки снизу стен,
// мокро и наледь у бассейнов, слякоть у дверей, тропинки по снегу, пятна снега на мощении.
// Одни и те же ракурсы — для старой и новой сборки. Герой бессмертен, волны стоят.
//   node tools/scenes/make_wear.mjs wear.json
//   node tools/shot.mjs "http://localhost:5173/?debug=1" wear.json shots_wear 1600 900
import fs from 'node:fs';

const F = 1.05; // пол корпуса и крыла

const menu = async () => {
  const g = window.__game;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  for (let i = 0; i < 160 && !g.player.model; i++) await sleep(250);
  await sleep(1500); // карта (свет и износ) строится после первого кадра
  return { model: !!g.player.model, light: !!window.__light };
};

const setup = async () => {
  const g = window.__game;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__sleep = sleep;
  g.startGame();
  g.player.health.max = g.player.health.current = 1e9;
  g.manager.intermission = 1e9;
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
  return { model, wear: window.__light?.U?.slWearK?.value ?? null };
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
  { name: 'w0_menu', wait: 300, js: menu.toString() },
  { name: 'w1_setup', wait: 50, js: setup.toString() },
  // крыльцо: ступени, цоколь, плиты площади у стены
  { name: 'w2_porch', wait: 300, js: view([4, null, -8], [-1.5, 1.7, -14.5], [-8, 0.5, -22.5]) },
  // площадь целиком: фасад, плиты, газон
  { name: 'w3_plaza', wait: 300, js: view([-4, null, -2], [6, 1.8, -2], [-4, 1.5, -20]) },
  // большой бассейн: настил вокруг, шезлонги
  { name: 'w4_pool', wait: 300, js: view([40, null, -20], [64.5, 2.6, -21.5], [52, 0, -36]) },
  // у бортика низко: мокрая плёнка, лужи, наледь дальше от воды
  { name: 'w5_rim', wait: 300, js: view([40, null, -20], [44.5, 1.5, -22.6], [54, 0.1, -26.5]) },
  // газон между площадью и детским бассейном: тропинки
  { name: 'w6_paths', wait: 300, js: view([10, null, -14], [18.5, 1.8, -10.5], [32, 0, -18.5]) },
  // восточный край: тропинка вдоль ограды к боковой двери БК, слякоть у двери
  { name: 'w7_east', wait: 300, js: view([50, null, 5], [64, 2.1, -8.5], [61, 0.2, 1.6]) },
  // зомби у стены корпуса: на них износа нет, у стены — грязь снизу
  {
    name: 'w8_wall', wait: 300,
    js: view([-6, null, -8], [-11.8, 1.75, -14.2], [-15.6, 0.9, -21.2], `
      window.__zs = [[-15.0, -20.6], [-13.4, -21.8], [-17.2, -21.4], [-16.2, -18.2]].map(([x, z]) => {
        const zz = window.__zombie('robe', x, window.__gy(x, z), z);
        zz.speed = 0;
        return zz;
      });`),
  },
  // крыши корпуса с высоты: снег на кровле и парапетах
  { name: 'w9_roofs', wait: 300, js: view([10, null, -14], [26, 9, -9], [4, 2, -34]) },
  // банный комплекс снаружи: стены, двери, крыша
  { name: 'w10_bk', wait: 300, js: view([10, null, -14], [16, 2.2, -12], [6, 1, 4]) },
  // бассейн в банном комплексе: мокро у бортика, без наледи (под крышей)
  { name: 'w11_indoor', wait: 300, js: view([-6, null, 2], [-14.5, 1.7, 3.5], [-4, 0, 8]) },
  // кафе крыла: внутри почти без перемен
  { name: 'w12_cafe', wait: 300, js: view([33, F, -25], [21.4, F + 1.75, -16.4], [27.5, F + 0.3, -22.5]) },
];

const out = process.argv[2] ?? 'wear.json';
fs.writeFileSync(out, JSON.stringify(scenes, null, 2));
console.log(`${scenes.length} сцен → ${out}`);
