// Сцены проверки шага 5: гильзы в полёте, на плитке, в снегу, крупно.
import fs from 'node:fs';

const setup = async () => {
  const g = window.__game;
  for (let i = 0; i < 80 && !g.player.model; i++) await new Promise((r) => setTimeout(r, 250));
  g.startGame();
  g.player.health.max = g.player.health.current = 1e9;
  g.player.position.set(-6, 0, -9);
  g.camera.yaw = 0.3; g.camera.pitch = 0.0;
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
  // зомби — подальше и стоят: кадры про гильзы
  window.__away = () => { for (const z of g.manager.zombies) { z.speed = 0.0001; if (!z.isDead) z.position.set(60, 0, 25); } };
  window.__burst = async (n, gap) => { for (let i = 0; i < n; i++) { g.debugShoot(); await new Promise((r) => setTimeout(r, gap)); } };
  window.__centroid = () => {
    const L = g.shells.live;
    const c = g.player.position.clone().set(0, 0, 0);
    for (const s of L) c.add(s.p);
    return c.divideScalar(Math.max(1, L.length));
  };
  await new Promise((r) => setTimeout(r, 2500));
  window.__away();
  g.weapon.setInitial(0);
  return { zombies: g.manager.zombies.length };
};

const scenes = [
  { name: '00_setup', wait: 900, js: setup },
  {
    name: '20_shells_fly', wait: 40,
    js: async () => {
      const g = window.__game;
      window.__away();
      g.shells.clear();
      g.camera.yaw = 0.3; g.camera.pitch = 0.0;
      await window.__burst(7, 105);
      g.input.orbitToggle = true;
      g.camera.orbit = -1.2; g.camera.pitch = -0.12;
      return { live: g.shells.live.length, modes: g.shells.live.map((s) => s.mode).join('') };
    },
  },
  {
    name: '21_shells_tiles', wait: 300,
    js: async () => {
      const g = window.__game;
      g.input.orbitToggle = false; g.camera.orbit = 0;
      await new Promise((r) => setTimeout(r, 2200));
      const c = window.__centroid();
      g.input.aimHeld = true;
      await new Promise((r) => setTimeout(r, 400));
      window.__aimAt(c);
      return { c: [c.x, c.y, c.z].map((v) => +v.toFixed(2)), modes: g.shells.live.map((s) => s.mode).join(''), ys: g.shells.live.map((s) => +s.p.y.toFixed(3)) };
    },
  },
  {
    name: '22_shotgun_snow', wait: 300,
    js: async () => {
      const g = window.__game;
      g.input.aimHeld = false;
      window.__away();
      g.shells.clear();
      g.player.position.set(9, 0, -3);
      g.weapon.setInitial(2);
      await new Promise((r) => setTimeout(r, 800));
      g.camera.yaw = 0.3; g.camera.pitch = 0.0;
      await window.__burst(4, 1150);
      await new Promise((r) => setTimeout(r, 900));
      const c = window.__centroid();
      g.input.aimHeld = true;
      await new Promise((r) => setTimeout(r, 400));
      window.__aimAt(c);
      return { modes: g.shells.live.map((s) => s.mode).join(''), ys: g.shells.live.map((s) => +s.p.y.toFixed(3)) };
    },
  },
  {
    name: '23_shotgun_tiles', wait: 300,
    js: async () => {
      const g = window.__game;
      g.input.aimHeld = false;
      window.__away();
      g.shells.clear();
      g.player.position.set(-4, 0, -12);
      g.weapon.setInitial(2);
      await new Promise((r) => setTimeout(r, 800));
      g.camera.yaw = 0.3; g.camera.pitch = 0.0;
      await window.__burst(4, 1150);
      await new Promise((r) => setTimeout(r, 1200));
      const c = window.__centroid();
      g.input.aimHeld = true;
      await new Promise((r) => setTimeout(r, 400));
      window.__aimAt(c);
      return { modes: g.shells.live.map((s) => s.mode).join(''), ys: g.shells.live.map((s) => +s.p.y.toFixed(3)) };
    },
  },
];

fs.writeFileSync(process.argv[2], JSON.stringify(scenes.map((s) => ({ name: s.name, wait: s.wait, js: s.js.toString() })), null, 1));
console.log('scenes:', scenes.length);
