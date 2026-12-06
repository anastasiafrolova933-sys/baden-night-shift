// Сцены проверки пара и кругов на воде (пакет «Реализм и физика», шаг 6):
// пар изо рта у героя (заставка, сбоку, на бегу) и у зомби, в помещениях пара нет,
// пар от тела ~20 с после бассейна, круги от плывущего, от выхода из воды, пуль,
// гильз и шагов зомби в бассейне.
//   node make_scenes6.mjs scenes.json
//   node shot_cdp.mjs "http://localhost:5173/?debug=1" scenes.json shots 1280 720
import fs from 'node:fs';

const menu = async () => {
  const g = window.__game;
  for (let i = 0; i < 120 && !g.player.model; i++) await new Promise((r) => setTimeout(r, 250));
  await new Promise((r) => setTimeout(r, 1200));
  g.vapor.hurry(g.player);
  const p = g.player.position;
  return { state: g.state, roofed: g.surface.roofed(p.x, p.z, p.y), at: [+p.x.toFixed(1), +p.y.toFixed(2), +p.z.toFixed(1)] };
};

const setup = async () => {
  const g = window.__game;
  g.startGame();
  g.player.health.max = g.player.health.current = 1e9;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__sleep = sleep;
  // счётчики: круги (сила), выдохи, пар от тела
  window.__rip = [];
  const ra = g.ripples.add.bind(g.ripples);
  g.ripples.add = (x, z, s) => { window.__rip.push(+s.toFixed(2)); ra(x, z, s); };
  window.__ex = 0;
  const ex = g.vapor.exhale.bind(g.vapor);
  g.vapor.exhale = (...a) => { window.__ex++; ex(...a); };
  window.__body = [];
  const bs = g.vapor.bodySteam.bind(g.vapor);
  g.vapor.bodySteam = (dt, feet, carry, k) => { window.__body.push(+k.toFixed(2)); bs(dt, feet, carry, k); };
  // зомби держим в дальнем углу и неподвижными (кроме __keep)
  window.__keep = null;
  const park = () => {
    for (const z of g.manager.zombies) {
      if (z === window.__keep || z.isDead) continue;
      z.speed = 0.0001;
      if (Math.hypot(z.position.x - 60, z.position.z - 25) > 2) z.position.set(60, 0, 25);
    }
    requestAnimationFrame(park);
  };
  park();
  window.__gy = (x, z) => g.level.groundHeightAt(x, z, g.level.baseHeightAt(x, z) + 0.05);
  window.__key = (code, down) => window.dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', { code }));
  window.__stand = (x, z, yaw, pitch = -0.12) => {
    g.player.position.set(x, window.__gy(x, z), z);
    g.camera.yaw = yaw; g.camera.pitch = pitch;
  };
  // большой бассейн и точка на настиле у его восточного края
  const pools = [...g.level.pools].sort((a, b) => b.w * b.d - a.w * a.d);
  window.__pool = pools[0];
  await sleep(1500);
  return { zombies: g.manager.zombies.length, pools: pools.length, big: [pools[0].x, pools[0].z, pools[0].w, pools[0].d, pools[0].rot ?? 0] };
};

const scenes = [
  { name: '50_menu_breath', wait: 420, js: menu },
  { name: '51_setup', wait: 300, js: setup },
  {
    name: '52_breath_side', wait: 420,
    js: async () => {
      const g = window.__game;
      window.__stand(23, -14, -Math.PI / 2, -0.05);
      window.__key('KeyC', true);
      g.camera.orbit = Math.PI / 2; // камера сбоку от героя
      await window.__sleep(900);
      window.__ex = 0;
      g.vapor.hurry(g.player);
      const p = g.player.position;
      return { roofed: g.surface.roofed(p.x, p.z, p.y) };
    },
  },
  {
    name: '53_breath_front', wait: 450,
    js: async () => {
      const g = window.__game;
      g.camera.orbit = Math.PI * 0.8; // почти в лицо
      await window.__sleep(900);
      g.vapor.hurry(g.player);
      return { exhales: window.__ex };
    },
  },
  {
    name: '54_breath_run', wait: 10,
    js: async () => {
      const g = window.__game;
      window.__stand(16, -12, -Math.PI / 2, -0.05);
      g.camera.orbit = Math.PI / 2;
      await window.__sleep(500);
      window.__ex = 0;
      window.__key('ShiftLeft', true);
      window.__key('KeyW', true);
      await window.__sleep(3000);
      const n = window.__ex;
      return { exhalesIn3s: n, speed: +g.player.speedNow.toFixed(1) };
    },
  },
  {
    name: '55_zombie_breath', wait: 450,
    js: async () => {
      const g = window.__game;
      window.__key('KeyW', false);
      window.__key('ShiftLeft', false);
      window.__key('KeyC', false);
      g.camera.orbit = 0;
      window.__stand(23, -14, -Math.PI / 2, -0.08);
      const z = g.manager.zombies.find((zz) => !zz.isDead);
      if (!z) return { error: 'нет живых зомби' };
      window.__keep = z;
      z.position.set(28.5, window.__gy(28.5, -13.2), -13.2);
      z.speed = 0.25;
      await window.__sleep(900);
      window.__ex = 0;
      g.vapor.hurry(z);
      return { zombieAt: [+z.position.x.toFixed(1), +z.position.z.toFixed(1)], panting: z.panting, pace: +z.pace.toFixed(2) };
    },
  },
  {
    name: '56_roofed', wait: 200,
    js: async () => {
      const g = window.__game;
      const z = window.__keep;
      if (z) { z.speed = 0.0001; z.position.set(60, 0, 25); window.__keep = null; }
      const L = g.level;
      const S = g.surface;
      const out = {};
      const chk = (name, x, zz, y) => { out[name] = [+x.toFixed(1), +zz.toFixed(1), +y.toFixed(2), S.roofed(x, zz, y)]; };
      chk('снег у АБК', 23, -14, window.__gy(23, -14));
      chk('площадь', -15, -13, window.__gy(-15, -13));
      chk('заставка', -4.2, -14.6, window.__gy(-4.2, -14.6));
      chk('зал кафе (пол 1,05)', 22, -20, L.groundHeightAt(22, -20, 1.2));
      chk('у кафе снаружи', 15, -14, window.__gy(15, -14));
      chk('настил у бассейна', 64.5, -35, window.__gy(64.5, -35));
      const h = L.hallSpot;
      if (h) chk('зал входной группы', h.light.x, h.light.z, h.y);
      // сауны и комнаты банного комплекса: светильник стоит внутри комнаты
      (L.roomSpots ?? []).forEach((r, i) => chk(`сауна/комната ${i}`, r.light.x, r.light.z, r.y));
      return out;
    },
  },
  {
    name: '57_swim_ripples', wait: 10,
    js: async () => {
      const g = window.__game;
      const P = window.__pool;
      // южная половина чаши: в середине стоят гусаки на тумбе — на неё можно выбраться
      const fy = g.level.swimFloorAt(P.x - 3, P.z + 6);
      g.player.position.set(P.x - 3, fy ?? 0, P.z + 6);
      g.camera.yaw = -Math.PI / 2; g.camera.pitch = -0.4; // плывём на восток
      await window.__sleep(600);
      window.__rip.length = 0;
      window.__key('KeyW', true);
      await window.__sleep(1800);
      window.__key('KeyW', false);
      const p = g.player.position;
      return { swimming: g.level.isSwimming(p), ripples: window.__rip.slice(), at: [+p.x.toFixed(1), +p.y.toFixed(2), +p.z.toFixed(1)] };
    },
  },
  {
    name: '58_exit_steam', wait: 900,
    js: async () => {
      const g = window.__game;
      const P = window.__pool;
      window.__rip.length = 0;
      window.__body.length = 0;
      // на настил: к востоку от зеркала (с учётом поворота чаши)
      const rot = P.rot ?? 0;
      const k = P.w / 2 + 2.2;
      const x = P.x + Math.cos(rot) * k;
      const zz = P.z + Math.sin(rot) * k;
      // лицом на юг, камера с запада: за героем тёмный забор — пар на нём виден
      window.__stand(x, zz, Math.PI, -0.05);
      window.__key('KeyC', true);
      g.camera.orbit = Math.PI / 2;
      await window.__sleep(150);
      return { wet: +g.wetTime.toFixed(1), swimming: g.level.isSwimming(g.player.position), exitRipples: window.__rip.slice(), roofed: g.surface.roofed(x, zz, g.player.position.y) };
    },
  },
  {
    name: '59_exit_steam_15s', wait: 200,
    js: async () => {
      const g = window.__game;
      await window.__sleep(14000);
      const n = window.__body.length;
      return { wet: +g.wetTime.toFixed(1), bodyCalls: n, kLast: window.__body[n - 1] };
    },
  },
  {
    name: '60_exit_steam_end', wait: 200,
    js: async () => {
      const g = window.__game;
      await window.__sleep(6500);
      const n = window.__body.length;
      await window.__sleep(500);
      return { wet: +g.wetTime.toFixed(1), stillEmitting: window.__body.length > n };
    },
  },
  {
    name: '61_bullet_ripples', wait: 350,
    js: async () => {
      const g = window.__game;
      window.__key('KeyC', false);
      g.camera.orbit = 0;
      const P = window.__pool;
      const rot = P.rot ?? 0;
      const k = P.w / 2 + 1.2;
      // на бортике у восточного края, лицом к воде (на запад вдоль оси чаши)
      window.__stand(P.x + Math.cos(rot) * k, P.z + Math.sin(rot) * k, Math.PI / 2 - rot, -0.62);
      await window.__sleep(700);
      window.__rip.length = 0;
      for (let i = 0; i < 4; i++) {
        g.debugShoot();
        await window.__sleep(160);
      }
      await window.__sleep(250);
      return { ripples: window.__rip.slice() };
    },
  },
  {
    name: '62_zombie_wade', wait: 300,
    js: async () => {
      const g = window.__game;
      const P = window.__pool;
      const rot = P.rot ?? 0;
      const z = g.manager.zombies.find((zz) => !zz.isDead);
      if (!z) return { error: 'нет живых зомби' };
      window.__keep = z;
      const k = P.w / 2 - 5;
      const x = P.x + Math.cos(rot) * k;
      const zz = P.z + Math.sin(rot) * k;
      z.position.set(x, g.level.swimFloorAt(x, zz) ?? 0, zz);
      z.speed = 1.2;
      g.camera.pitch = -0.5;
      window.__rip.length = 0;
      await window.__sleep(2600);
      z.speed = 0.0001;
      return { ripples: window.__rip.slice(), zombieY: +z.position.y.toFixed(2) };
    },
  },
  {
    name: '63_ripple_close', wait: 550,
    js: async () => {
      const g = window.__game;
      const z = window.__keep;
      if (z) { z.position.set(60, 0, 25); window.__keep = null; }
      const P = window.__pool;
      const rot = P.rot ?? 0;
      const k = P.w / 2 + 0.9;
      window.__stand(P.x + Math.cos(rot) * k, P.z + Math.sin(rot) * k, Math.PI / 2 - rot, -0.85);
      await window.__sleep(700);
      window.__rip.length = 0;
      g.debugShoot();
      return { ripples: window.__rip.slice() };
    },
  },
  {
    name: '64_shell_plop', wait: 450,
    js: async () => {
      const g = window.__game;
      const P = window.__pool;
      const rot = P.rot ?? 0;
      const k = P.w / 2 - 1.2; // над водой в 2 м перед героем
      const pos = new g.player.position.constructor(P.x + Math.cos(rot) * k, 1.4, P.z + Math.sin(rot) * k);
      const dir = new g.player.position.constructor(0, 1, 0);
      const fwd = new g.player.position.constructor(1, 0, 0);
      const vel = new g.player.position.constructor(0, 0, 0);
      window.__rip.length = 0;
      g.shells.spawn(pos, dir, fwd, 'rifle', vel);
      g.shells.spawn(pos.clone().add(new g.player.position.constructor(0.4, 0, 0.5)), dir, fwd, 'pistol', vel);
      await window.__sleep(900);
      return { ripples: window.__rip.slice() };
    },
  },
];

fs.writeFileSync(process.argv[2], JSON.stringify(scenes.map((s) => ({ name: s.name, wait: s.wait, js: s.js.toString() })), null, 1));
console.log('scenes:', scenes.length);
