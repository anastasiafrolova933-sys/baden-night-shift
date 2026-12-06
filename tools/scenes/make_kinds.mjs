// Три типа зомби (06.12.2026): одежда, комплекция, пар «после парной», движение одежды
// в ходьбе, ударе и падении. Герой бессмертен, волны стоят.
//   node tools/scenes/make_kinds.mjs kinds.json
//   node tools/shot.mjs "http://localhost:5173/?debug=1" kinds.json shots_kinds
import fs from 'node:fs';

const setup = async () => {
  const g = window.__game;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__sleep = sleep;
  for (let i = 0; i < 160 && !g.player.model; i++) await sleep(250);
  g.startGame();
  g.player.health.max = g.player.health.current = 1e9;
  g.manager.intermission = 1e9;
  g.player.position.set(-6, 0, -9);
  window.__aimAt = (t) => {
    const cam = g.camera;
    for (let i = 0; i < 6; i++) {
      cam.update(0.016, g.player.position);
      const c = cam.camera.position;
      const dx = t.x - c.x, dy = t.y - c.y, dz = t.z - c.z;
      cam.yaw = Math.atan2(-dx, -dz);
      cam.pitch = Math.asin(dy / Math.hypot(dx, dy, dz));
    }
    cam.update(0.016, g.player.position);
  };
  // свободная камера для крупных планов (герой остаётся сзади): pos/at — {x,y,z}
  window.__camOrig = window.__camOrig || g.camera.update;
  window.__freeCam = (pos, at) => {
    g.camera.update = function () {
      this.camera.position.set(pos.x, pos.y, pos.z);
      this.camera.lookAt(at.x, at.y, at.z);
    };
  };
  window.__camReset = () => { g.camera.update = window.__camOrig; };
  window.__clear = () => {
    for (const z of g.manager.zombies) z.dispose(g.scene);
    g.manager.zombies.length = 0;
  };
  // модель зомби грузится после героя: ждём, пока новый зомби выходит с моделью
  let model = false;
  for (let i = 0; i < 120 && !model; i++) {
    window.__clear();
    const z = g.manager.spawnZombie('robe');
    model = !!z.model;
    if (!model) await sleep(500);
  }
  window.__spawn = (kinds, speed = 0.0001) => {
    window.__clear();
    return kinds.map((k) => {
      const z = g.manager.spawnZombie(k);
      if (speed !== null) z.speed = speed;
      return z;
    });
  };
  window.__info = (zs) => zs.map((z) => ({
    kind: z.kind, hp: z.health.max, speed: +z.speed.toFixed(2), scale: +z.scaleK.toFixed(2),
    voice: +z.voice.toFixed(2), outfit: !!z.mesh.getObjectByName('outfit'),
  }));
  return { model };
};

// ряд из трёх в 4,5 м перед героем; камера — между ними, в 3,3 м от ряда
const row = (offs, kinds) => `async () => {
  const g = window.__game;
  const p = g.player.position;
  p.set(-6, 0, -9);
  const zs = window.__spawn(${JSON.stringify(kinds)});
  const off = ${JSON.stringify(offs)};
  zs.forEach((z, i) => z.position.set(p.x + off[i][0], p.y, p.z + off[i][1]));
  window.__freeCam({ x: p.x, y: 1.3, z: p.z - 1.2 }, { x: p.x, y: 0.95, z: p.z - 4.5 });
  await window.__sleep(1800);
  return window.__info(zs);
}`;

// один зомби крупно: камера в dist м перед ним (чуть сбоку ax), на высоте груди
const close = (kind, dist = 1.75, ay = 1.25, ax = 0.35, aty = 1.0, yaw = null) => `async () => {
  const g = window.__game;
  const p = g.player.position;
  p.set(-6, 0, -9);
  const [z] = window.__spawn(['${kind}']);
  z.position.set(p.x, p.y, p.z - 4.5);
  ${yaw === null ? '' : `z.faceTowards = function () { this.mesh.rotation.y = ${yaw}; };`}
  await window.__sleep(1800);
  const h = z.position.y;
  window.__freeCam({ x: p.x + ${ax}, y: h + ${ay}, z: z.position.z + ${dist} }, { x: p.x, y: h + ${aty}, z: z.position.z });
  await window.__sleep(100);
  return window.__info([z]);
}`;

const scenes = [
  { name: 'k0_setup', wait: 50, js: setup.toString() },
  { name: 'k1_row', wait: 900, js: row([[-1.5, -4.6], [0, -4.4], [1.6, -4.7]], ['robe', 'swimmer', 'steamed']) },
  { name: 'k2_robe', wait: 700, js: close('robe') },
  { name: 'k3_swimmer', wait: 700, js: close('swimmer') },
  { name: 'k4_steamed', wait: 900, js: close('steamed', 2.6, 1.3) },
  // детали крупно: пояс и вырез халата, шапочка с очками, шапка и полотенце, халат сбоку
  { name: 'd1_robe_torso', wait: 700, js: close('robe', 1.05, 1.2, 0.2, 1.05) },
  { name: 'd2_swim_head', wait: 700, js: close('swimmer', 0.75, 1.45, 0.15, 1.35) },
  { name: 'd3_steam_top', wait: 900, js: close('steamed', 1.25, 1.55, 0.3, 1.25) },
  { name: 'd4_robe_side', wait: 700, js: close('robe', 1.9, 1.2, 0.2, 0.95, 1.5708) },
  { name: 'd5_steam_side', wait: 700, js: close('steamed', 2.0, 1.2, 0.2, 0.95, -1.5708) },
  // пар: сколько раз за 2 с вызван bodySteam и выдох у одного «после парной» (на улице, рядом)
  {
    name: 'd7_steam_count', wait: 50,
    js: `async () => {
      const g = window.__game;
      const p = g.player.position;
      p.set(-6, 0, -9);
      const [z] = window.__spawn(['steamed']);
      z.position.set(p.x, p.y, p.z - 4.5);
      window.__freeCam({ x: p.x + 1.2, y: 1.6, z: p.z - 2.4 }, { x: p.x, y: 1.3, z: p.z - 4.5 });
      await window.__sleep(3400);
      const v = g.vapor;
      const ob = v.bodySteam, oe = v.exhale;
      let body = 0, ex = 0;
      v.bodySteam = function (...a) { body++; return ob.apply(this, a); };
      v.exhale = function (...a) { ex++; return oe.apply(this, a); };
      await window.__sleep(2000);
      v.bodySteam = ob; v.exhale = oe;
      return { steam: z.steam, state: z.state, roofed: g.surface.roofed(z.position.x, z.position.z, z.position.y), bodySteamCalls: body, exhales: ex };
    }`,
  },
  // стоя (первый кадр idle, без шага): посадка одежды — пояс, вырез, рукава, шапки
  {
    name: 'd6_idle', wait: 400,
    js: `async () => {
      const g = window.__game;
      const p = g.player.position;
      p.set(-6, 0, -9);
      const zs = window.__spawn(['robe', 'swimmer', 'steamed']);
      const off = [[-1.7, -4.6], [0, -4.6], [1.7, -4.6]];
      zs.forEach((z, i) => z.position.set(p.x + off[i][0], p.y, p.z + off[i][1]));
      await window.__sleep(1500);
      for (const z of zs) {
        z.update = () => {};
        z.mixer.stopAllAction();
        const a = z.actions.get('z_idle');
        a.reset().play();
        z.mixer.update(0.05);
        z.mesh.rotation.set(0, Math.PI, 0);
        z.mesh.position.copy(z.position);
      }
      // камера в 1,5 м перед героем — его ствол не лезет в кадр
      window.__freeCam({ x: p.x, y: 1.2, z: p.z - 1.5 }, { x: p.x, y: 0.95, z: p.z - 4.6 });
      return window.__info(zs);
    }`,
  },
  // со спины: зомби смотрят от героя (поворот каждый кадр — свой)
  {
    name: 'k5_backs', wait: 700,
    js: `async () => {
      const g = window.__game;
      const p = g.player.position;
      p.set(-6, 0, -9);
      const zs = window.__spawn(['robe', 'swimmer', 'steamed']);
      const off = [[-1.5, -4.6], [0, -4.4], [1.6, -4.7]];
      zs.forEach((z, i) => {
        z.position.set(p.x + off[i][0], p.y, p.z + off[i][1]);
        z.faceTowards = function () { this.mesh.rotation.y = (i - 1) * 0.6; };
      });
      window.__freeCam({ x: p.x, y: 1.3, z: p.z - 1.2 }, { x: p.x, y: 0.95, z: p.z - 4.5 });
      await window.__sleep(1800);
      return window.__info(zs);
    }`,
  },
  // в движении: идут на героя своей скоростью (кадр — на подходе)
  {
    name: 'k6_walk', wait: 50,
    js: `async () => {
      const g = window.__game;
      const p = g.player.position;
      p.set(-6, 0, -9);
      const zs = window.__spawn(['robe', 'swimmer', 'steamed', 'swimmer', 'robe', 'steamed'], null);
      const off = [[-2.5, -11], [-0.5, -12.5], [1.5, -10.5], [3, -13], [-4, -13.5], [0.5, -14.5]];
      zs.forEach((z, i) => z.position.set(p.x + off[i][0], p.y, p.z + off[i][1]));
      window.__freeCam({ x: p.x + 4.5, y: 1.5, z: p.z - 3.5 }, { x: p.x, y: 0.9, z: p.z - 8 });
      const t0 = performance.now();
      await window.__sleep(4300);
      return { sec: ((performance.now() - t0) / 1000).toFixed(1), d: zs.map((z) => +Math.hypot(z.position.x - p.x, z.position.z - p.z).toFixed(1)), info: window.__info(zs) };
    }`,
  },
  {
    name: 'k7_attack', wait: 50,
    js: `async () => {
      const g = window.__game;
      const p = g.player.position;
      window.__freeCam({ x: p.x + 3.2, y: 1.6, z: p.z - 0.6 }, { x: p.x, y: 0.9, z: p.z - 2.2 });
      await window.__sleep(4500);
      const near = g.manager.zombies.filter((z) => !z.isDead).map((z) => +Math.hypot(z.position.x - p.x, z.position.z - p.z).toFixed(1));
      return { near, hp: g.player.health.max - g.player.health.current };
    }`,
  },
  // смерть: одежда падает вместе с телом
  {
    name: 'k8_death', wait: 2200,
    js: `async () => {
      const g = window.__game;
      const p = g.player.position;
      p.set(-6, 0, -9);
      const zs = window.__spawn(['robe', 'swimmer', 'steamed']);
      const off = [[-1.5, -4.6], [0, -4.4], [1.6, -4.7]];
      zs.forEach((z, i) => z.position.set(p.x + off[i][0], p.y, p.z + off[i][1]));
      window.__freeCam({ x: p.x + 0.5, y: 1.7, z: p.z - 1.2 }, { x: p.x, y: 0.3, z: p.z - 5 });
      await window.__sleep(1500);
      for (const z of zs) z.takeHit(1e6, { x: 0, y: 0, z: -1 }, z.position, false, 1.5);
      return window.__info(zs);
    }`,
  },
];

fs.writeFileSync(process.argv[2], JSON.stringify(scenes));
console.log(`сцен: ${scenes.length}`);
