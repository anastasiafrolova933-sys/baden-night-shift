// Физика предметов (06.12.2026): стулья кафе и холла, барные табуреты, знак «скользкий
// пол», уличные стулья со снегом, конусы, урны. Покой, настоящий выстрел из оружия героя,
// попадания, толчки зомби, звук стука; в конце — проверка расстановки после «новой игры».
// Герой бессмертен, волны стоят.
//   node tools/scenes/make_props.mjs props.json
//   node tools/shot.mjs "http://localhost:5173/?debug=1" props.json shots_props 1600 900
import fs from 'node:fs';

const F = 1.05; // пол крыла

const setup = async () => {
  const g = window.__game;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__sleep = sleep;
  for (let i = 0; i < 160 && !g.player.model; i++) await sleep(250);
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
  window.__camReset = () => { g.camera.update = window.__camOrig; };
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
  window.__clear = () => {
    for (const z of g.manager.zombies) z.dispose(g.scene);
    g.manager.zombies.length = 0;
  };
  // зомби сразу идёт (без многосекундного «встаёт с земли»)
  window.__zombie = (kind, x, y, z) => {
    const zz = g.manager.spawnZombie(kind);
    zz.position.set(x, y, z);
    zz.state = 'chase';
    zz.t = 0;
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
  const L = g.level.loose;
  window.__L = L;
  // стук предметов: подменяем звук только у LooseProps и считаем вызовы
  const S = L.sound;
  window.__knocks = [];
  L.sound = Object.assign(Object.create(S), {
    impact: (k, v, at) => { window.__knocks.push(`${k}:${v.toFixed(2)}`); return S.impact(k, v, at); },
  });
  window.__kind = (id) => L.kinds.find((k) => k.def.id === id);
  // предмет вида id, ближайший к (x, z)
  window.__near = (id, x, z) => {
    const K = window.__kind(id);
    let best = null, bd = Infinity;
    for (const b of K.bodies) {
      const d = Math.hypot(b.hp.x - x, b.hp.z - z);
      if (d < bd) { bd = d; best = b; }
    }
    return best;
  };
  // попадание «как от пули»: точка — от центра масс в осях предмета, dir — мировое
  window.__hit = (b, local, dir, power) => {
    const V = b.p.constructor;
    const pt = new V(local[0], local[1], local[2]).applyQuaternion(b.q).add(b.p);
    b.k.mesh.userData.dynamic.hit(b.i, pt, new V(dir[0], dir[1], dir[2]).normalize(), power);
  };
  window.__state = (b) => ({
    kind: b.k.def.id, i: b.i,
    moved: +Math.hypot(b.p.x - b.hp.x, b.p.z - b.hp.z).toFixed(2),
    up: +(1 - 2 * (b.q.x * b.q.x + b.q.z * b.q.z)).toFixed(2),
    y: +(b.p.y - b.hp.y).toFixed(2), awake: b.awake, cap: b.cap,
  });
  window.__moved = (id) => window.__kind(id).bodies.filter((b) => Math.hypot(b.p.x - b.hp.x, b.p.z - b.hp.z) > 0.05 || 1 - 2 * (b.q.x * b.q.x + b.q.z * b.q.z) < 0.97).map(window.__state);
  window.__place = (x, y, z) => {
    g.player.position.set(x, y ?? g.level.baseHeightAt(x, z), z);
    g.player.velocity?.set?.(0, 0, 0);
  };
  window.__ground = (x, z) => g.level.baseHeightAt(x, z);
  return { model, count: L.count, kinds: L.kinds.map((k) => `${k.def.id}:${k.bodies.length}`) };
};

const scenes = [
  { name: 'p0_setup', wait: 50, js: setup.toString() },
  // кафе в покое: стулья у столов, барные табуреты у высокого стола
  {
    name: 'p1_cafe_rest', wait: 900,
    js: `async () => {
      window.__place(33, ${F}, -25);
      window.__freeCam({ x: 21.4, y: ${F + 1.75}, z: -16.4 }, { x: 27.5, y: ${F + 0.3}, z: -22.5 });
      await window.__sleep(1500);
      return { awake: window.__L.bodies.filter((b) => b.awake).length, moved: window.__moved('cafeChair').length, knocks: window.__knocks.splice(0) };
    }`,
  },
  // настоящий выстрел героя (винтовка, через прицел) по стулу у круглого стола
  {
    name: 'p2_shot_mid', wait: 180,
    js: `async () => {
      const g = window.__game;
      window.__camReset();
      window.__place(33, ${F}, -25);
      await window.__sleep(300);
      const b = window.__near('cafeChair', 28.64, -24.53);
      window.__aimAt({ x: b.p.x, y: b.p.y + 0.1, z: b.p.z });
      g.debugShoot();
      await window.__sleep(120);
      g.debugShoot();
      window.__shotBody = b;
      window.__freeCam({ x: 29.0, y: ${F + 1.6}, z: -22.2 }, { x: 28.2, y: ${F + 0.4}, z: -24.8 });
      return { weapon: g.weapon.def.id, after: window.__state(b) };
    }`,
  },
  {
    name: 'p2_shot_after', wait: 50,
    js: `async () => {
      await window.__sleep(1800);
      return { chair: window.__state(window.__shotBody), knocks: window.__knocks.splice(0) };
    }`,
  },
  // табуреты: снайперская сила сбоку и дробь в сиденье
  {
    name: 'p3_stools', wait: 250,
    js: `async () => {
      window.__place(33, ${F}, -25);
      const a = window.__near('barStool', 25.7, -19.6);
      const b = window.__near('barStool', 26.6, -19.6);
      const c = window.__near('barStool', 27.5, -21.2);
      window.__hit(a, [0, 0.5, 0], [0, 0, -1], 3);
      for (let k = 0; k < 6; k++) window.__hit(b, [0.05 * (k - 3), 0.52, 0], [0.3, -0.1, -1], 0.9);
      window.__hit(c, [0, 0.3, 0], [-1, 0, 0.2], 1.1);
      window.__freeCam({ x: 28.9, y: ${F + 1.6}, z: -17.6 }, { x: 26.4, y: ${F + 0.4}, z: -20.4 });
      window.__stools = [a, b, c];
      return window.__stools.map(window.__state);
    }`,
  },
  {
    name: 'p3_stools_after', wait: 50,
    js: `async () => {
      await window.__sleep(2000);
      return { stools: window.__stools.map(window.__state), knocks: window.__knocks.splice(0) };
    }`,
  },
  // зомби идут к герою сквозь столы у западной стены: расталкивают и роняют стулья
  {
    name: 'p4_push_mid', wait: 50,
    js: `async () => {
      window.__L.reset();
      window.__place(25.0, ${F}, -18.6);
      window.__zs = [[21.3, -16.3], [21.2, -19.0], [21.3, -21.6], [23.6, -22.6]].map(([x, z]) => window.__zombie('robe', x, ${F}, z));
      window.__freeCam({ x: 25.6, y: ${F + 2.3}, z: -16.6 }, { x: 22.4, y: ${F + 0.2}, z: -19.4 });
      await window.__sleep(1900);
      return { zombies: window.__zs.map((z) => [+z.position.x.toFixed(1), +z.position.z.toFixed(1), z.state]), moved: window.__moved('cafeChair') };
    }`,
  },
  {
    name: 'p4_push_after', wait: 50,
    js: `async () => {
      await window.__sleep(2200);
      return { zombies: window.__zs.map((z) => [+z.position.x.toFixed(1), +z.position.z.toFixed(1), z.state]), moved: window.__moved('cafeChair'), knocks: window.__knocks.splice(0) };
    }`,
  },
  // холл детской: знак и белые стулья у витража (герой — за камерой)
  {
    name: 'p5_hall_rest', wait: 600,
    js: `async () => {
      window.__clear();
      window.__L.reset();
      window.__place(33.0, ${F}, -44.6);
      window.__freeCam({ x: 33.2, y: ${F + 1.55}, z: -44.9 }, { x: 37.2, y: ${F + 0.45}, z: -47.0 });
      await window.__sleep(900);
      return { sign: window.__state(window.__kind('wetSign').bodies[0]) };
    }`,
  },
  {
    name: 'p5_hall_hit', wait: 50,
    js: `async () => {
      const s = window.__kind('wetSign').bodies[0];
      window.__hit(s, [0, 0.2, 0], [1, 0, -0.3], 1.1);
      // два стула у колонны, в кадре; удар — от витража в зал (к камере)
      const w = window.__kind('whiteChair').bodies.slice().sort((a, b) => Math.hypot(a.hp.x - 36.0, a.hp.z + 47.4) - Math.hypot(b.hp.x - 36.0, b.hp.z + 47.4));
      const toCam = (b) => { const dx = 33.2 - b.p.x, dz = -44.9 - b.p.z, l = Math.hypot(dx, dz); return [dx / l, 0.05, dz / l]; };
      window.__hit(w[0], [0, 0.4, -0.2], toCam(w[0]), 1.3);
      window.__hit(w[1], [0, 0.05, 0], toCam(w[1]), 0.8);
      await window.__sleep(2000);
      return { sign: window.__state(s), chairs: window.__moved('whiteChair'), knocks: window.__knocks.splice(0) };
    }`,
  },
  // летнее кафе: снег на сиденьях; попадание — снег слетает, стул опрокидывается
  {
    name: 'p6_terrace_rest', wait: 600,
    js: `async () => {
      window.__L.reset();
      window.__place(-11.0, 0, -12.6);
      window.__freeCam({ x: -13.0, y: 1.9, z: -11.6 }, { x: -16.4, y: 0.4, z: -7.7 });
      await window.__sleep(900);
      return window.__kind('terraceChair').bodies.map(window.__state);
    }`,
  },
  {
    name: 'p6_terrace_hit', wait: 50,
    js: `async () => {
      const a = window.__near('terraceChair', -17.15, -7.6);
      const b = window.__near('terraceChair', -15.65, -7.6);
      window.__hit(a, [0, 0.35, 0.15], [0.2, 0, 1], 1.6);
      window.__hit(b, [0, 0.1, 0], [0.3, 0, 1], 0.6);
      await window.__sleep(1600);
      return { chairs: window.__kind('terraceChair').bodies.map(window.__state), knocks: window.__knocks.splice(0) };
    }`,
  },
  // конусы вдоль фургона со стороны дороги: пуля — конус улетает (вдоль фургона и к дороге)
  {
    name: 'p7_cones_rest', wait: 600,
    js: `async () => {
      window.__L.reset();
      window.__place(-10.3, 0, -6.9);
      const h = window.__ground(-22.6, 2.6);
      const t = window.__ground(-18.3, 5.6);
      window.__freeCam({ x: -22.6, y: h + 1.6, z: 2.6 }, { x: -18.3, y: t + 0.2, z: 5.6 });
      await window.__sleep(900);
      return { ground: [+h.toFixed(2), +t.toFixed(2)], cones: window.__kind('cone').bodies.map(window.__state) };
    }`,
  },
  {
    name: 'p7_cones_fly', wait: 200,
    js: `async () => {
      const K = window.__kind('cone');
      window.__hit(K.bodies[1], [0, 0.15, 0], [-0.6, 0.1, 0.8], 3);
      window.__hit(K.bodies[0], [0, 0.25, 0], [-0.9, 0, -0.3], 1.1);
      return K.bodies.map(window.__state);
    }`,
  },
  {
    name: 'p7_cones_after', wait: 50,
    js: `async () => {
      await window.__sleep(1800);
      return { cones: window.__kind('cone').bodies.map(window.__state), knocks: window.__knocks.splice(0) };
    }`,
  },
  // урна на террасе: зомби идёт к герою и сшибает её
  {
    name: 'p8_urn_mid', wait: 50,
    js: `async () => {
      window.__L.reset();
      window.__place(-10.3, 0, -6.9);
      window.__z8 = window.__zombie('steamed', -14.6, 0, -6.5);
      window.__freeCam({ x: -12.0, y: 1.6, z: -10.2 }, { x: -11.6, y: 0.4, z: -6.6 });
      await window.__sleep(2000);
      const z = window.__z8;
      return { urn: window.__kind('urn').bodies.map(window.__state), zombie: [+z.position.x.toFixed(2), +z.position.z.toFixed(2), z.state] };
    }`,
  },
  {
    name: 'p8_urn_after', wait: 50,
    js: `async () => {
      await window.__sleep(2500);
      const z = window.__z8;
      return { urn: window.__kind('urn').bodies.map(window.__state), zombie: [+z.position.x.toFixed(2), +z.position.z.toFixed(2), z.state], knocks: window.__knocks.splice(0) };
    }`,
  },
  // «новая игра»: всё на местах, ни одна точка не в стене, ничего не висит и не утоплено
  {
    name: 'p9_check', wait: 50,
    js: `async () => {
      window.__clear();
      const g = window.__game;
      g.startGame();
      g.player.health.max = g.player.health.current = 1e9;
      g.manager.intermission = 1e9;
      window.__clear();
      await window.__sleep(1500);
      const L = window.__L;
      let bad = 0;
      for (const b of L.bodies) bad += L.check(b);
      const moved = L.bodies.filter((b) => Math.hypot(b.p.x - b.hp.x, b.p.z - b.hp.z) > 0.01 || Math.abs(b.p.y - b.hp.y) > 0.01).map(window.__state);
      return { bodies: L.bodies.length, bad, awake: L.bodies.filter((b) => b.awake).length, moved, capsOn: L.bodies.filter((b) => b.k.def.cap && b.cap).length };
    }`,
  },
];

fs.writeFileSync(process.argv[2], JSON.stringify(scenes));
console.log(`сцен: ${scenes.length}`);
