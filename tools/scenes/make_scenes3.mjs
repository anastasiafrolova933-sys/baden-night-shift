// Сцены проверки шага 4: вздрагивание от дроби, тело на снегу с лужей крови, тело в бассейне.
// Целимся в центр хитбокса спины (камера у плеча — наводим из камеры в точку).
import fs from 'node:fs';

const setup = async () => {
  const g = window.__game;
  for (let i = 0; i < 80 && !g.player.model; i++) await new Promise((r) => setTimeout(r, 250));
  g.startGame();
  g.player.health.max = g.player.health.current = 1e9;
  g.player.position.set(-6, 0, -9);
  g.camera.yaw = 0.15; g.camera.pitch = -0.05;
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
  window.__freeze = () => { for (const z of g.manager.zombies) if (!z.isDead) z.speed = 0.0001; };
  window.__spine = (z) => {
    const m = z.hitMeshes.find((h) => h.parent && h.parent.name === 'mixamorigSpine1') ?? z.hitMeshes[0];
    return m.getWorldPosition(m.position.clone());
  };
  window.__chaser = async () => {
    for (let i = 0; i < 60; i++) {
      const z = g.manager.zombies.find((q) => !q.isDead && q.state === 'chase' && !q.__used);
      if (z) { z.__used = true; return z; }
      await new Promise((r) => setTimeout(r, 250));
    }
    return null;
  };
  await new Promise((r) => setTimeout(r, 4000));
  window.__freeze();
  return { zombies: g.manager.zombies.length, chase: g.manager.zombies.filter((q) => q.state === 'chase').length };
};

const scenes = [
  { name: '00_setup', wait: 300, js: setup },
  {
    name: '12_flinch_shotgun', wait: 90,
    js: async () => {
      const g = window.__game;
      window.__freeze();
      g.weapon.setInitial(2);
      const z = await window.__chaser();
      const p = g.player.position;
      z.position.set(p.x - 0.5, p.y, p.z - 4.2);
      z.health.max = z.health.current = 5000;
      await new Promise((r) => setTimeout(r, 700));
      window.__aimAt(window.__spine(z));
      const before = z.health.current;
      g.debugShoot();
      return { dmg: before - z.health.current, flinch: z.flinch, knock: z.knockVel.length() };
    },
  },
  {
    name: '09_body_snow', wait: 3600,
    js: async () => {
      const g = window.__game;
      window.__freeze();
      const z = await window.__chaser();
      g.player.position.set(8.5, 0, 0.8);
      z.position.set(9.2, 0, -3.4);
      g.weapon.setInitial(0);
      await new Promise((r) => setTimeout(r, 700));
      z.health.current = 1;
      window.__aimAt(window.__spine(z));
      g.debugShoot();
      window.__lastBody = z;
      await new Promise((r) => setTimeout(r, 80));
      window.__aimAt(z.position.clone().setY(z.position.y + 0.1));
      g.camera.pitch -= 0.2;
      return { dead: z.isDead, turn: z.deathTurn };
    },
  },
  {
    name: '09b_body_snow_close', wait: 200,
    js: async () => {
      const g = window.__game;
      const z = window.__lastBody;
      g.player.position.set(z.position.x - 0.9, 0, z.position.z + 2.6);
      await new Promise((r) => setTimeout(r, 300));
      window.__aimAt(z.position.clone().setY(z.position.y + 0.05));
      g.camera.pitch -= 0.25;
      return { pool: z.pool ? z.pool.scale.x : -1, dead: z.isDead, t: z.deadTime };
    },
  },
];

fs.writeFileSync(process.argv[2], JSON.stringify(scenes.map((s) => ({ name: s.name, wait: s.wait, js: s.js.toString() })), null, 1));
console.log('scenes:', scenes.length);
