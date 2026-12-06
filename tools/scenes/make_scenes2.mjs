// Сцены проверки попаданий: точное наведение (камера у плеча — целимся из камеры в точку).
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
  window.__wp = (o) => o.getWorldPosition(o.position.clone());
  await new Promise((r) => setTimeout(r, 2500));
  window.__freeze();
  g.weaponMenu.open();
  return { zombies: g.manager.zombies.length };
};

const scenes = [
  { name: '01_menu', wait: 1800, js: setup },
  {
    name: '08_shotgun_hit', wait: 110,
    js: async () => {
      const g = window.__game;
      g.weaponMenu.close(false);
      window.__freeze();
      g.weapon.setInitial(2);
      const z = g.manager.zombies.find((q) => !q.isDead);
      const p = g.player.position;
      z.position.set(p.x - 0.6, p.y, p.z - 4.5);
      z.health.max = z.health.current = 5000;
      await new Promise((r) => setTimeout(r, 400));
      window.__aimAt(window.__wp(z.hipsBone).setY(z.position.y + 1.15));
      await new Promise((r) => setTimeout(r, 300));
      window.__aimAt(window.__wp(z.hipsBone).setY(z.position.y + 1.15));
      const before = z.health.current;
      g.debugShoot();
      return { dmg: before - z.health.current, flinch: z.flinch, knock: z.knockVel.length() };
    },
  },
  {
    name: '09_body_snow', wait: 3800,
    js: async () => {
      const g = window.__game;
      const z = g.manager.zombies.find((q) => !q.isDead && q.health.current < 1000) ?? g.manager.zombies.find((q) => !q.isDead);
      g.player.position.set(-1, 0, -4);
      z.position.set(3.5, 0, -2);
      g.weapon.setInitial(0);
      await new Promise((r) => setTimeout(r, 500));
      z.health.max = z.health.current = 1;
      window.__aimAt(window.__wp(z.hipsBone).setY(z.position.y + 1.2));
      g.debugShoot();
      await new Promise((r) => setTimeout(r, 60));
      window.__aimAt(z.position.clone().setY(z.position.y + 0.2));
      g.camera.pitch -= 0.25;
      return { dead: z.isDead, turn: z.deathTurn };
    },
  },
  {
    name: '11_headshot', wait: 140,
    js: async () => {
      const g = window.__game;
      const z = g.manager.zombies.find((q) => !q.isDead);
      g.player.position.set(-6, 0, -9);
      z.position.set(8, 0, -9.5);
      z.health.max = z.health.current = 5000;
      g.weapon.setInitial(3);
      g.input.aimHeld = true;
      await new Promise((r) => setTimeout(r, 900));
      const hb = z.hitMeshes.find((m) => m.userData.head);
      window.__aimAt(window.__wp(hb));
      const before = z.health.current;
      g.debugShoot();
      return { dmg: before - z.health.current, headSnap: z.headSnap };
    },
  },
];

fs.writeFileSync(process.argv[2], JSON.stringify(scenes.map((s) => ({ name: s.name, wait: s.wait, js: s.js.toString() })), null, 1));
console.log('scenes:', scenes.length);
