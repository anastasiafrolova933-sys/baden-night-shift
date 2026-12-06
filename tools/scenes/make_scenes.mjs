// Генератор сцен для shot.mjs: функции → JSON (текст функций выполняется на странице игры).
import fs from 'node:fs';

const scenes = [
  {
    name: '01_menu', wait: 1800,
    js: async () => {
      const g = window.__game;
      for (let i = 0; i < 80 && !g.player.model; i++) await new Promise((r) => setTimeout(r, 250));
      g.startGame();
      g.player.health.max = g.player.health.current = 1e9;
      g.player.position.set(-6, 0, -9);
      g.camera.yaw = 0.15; g.camera.pitch = -0.05;
      window.__look = (t, pitch = -0.1) => {
        const p = g.player.position;
        g.camera.yaw = Math.atan2(-(t.x - p.x), -(t.z - p.z));
        g.camera.pitch = pitch;
      };
      window.__freeze = () => { for (const z of g.manager.zombies) if (!z.isDead) z.speed = 0.0001; };
      await new Promise((r) => setTimeout(r, 2500));
      window.__freeze();
      g.weaponMenu.open();
      return { zombies: g.manager.zombies.length };
    },
  },
  ...['rifle', 'smg', 'shotgun', 'sniper', 'lmg'].map((id, i) => ({
    name: `0${2 + i}_hold_${id}`, wait: 1100,
    js: new Function(`return async () => {
      const g = window.__game;
      g.weaponMenu.close(false); g.relockWait = 0;
      window.__freeze();
      g.weapon.setInitial(${i});
      g.player.position.set(-6, 0, -9);
      g.input.orbitToggle = true;
      g.camera.yaw = 0.15; g.camera.pitch = -0.12; g.camera.orbit = 1.25;
      return g.weapon.def.id;
    }`)(),
  })),
  {
    name: '07_scope', wait: 1400,
    js: async () => {
      const g = window.__game;
      g.input.orbitToggle = false; g.camera.orbit = 0;
      g.weapon.setInitial(3);
      const z = g.manager.zombies.find((q) => !q.isDead);
      if (z) window.__look(z.position.clone().setY(z.position.y + 1.4), 0);
      g.input.aimHeld = true;
      return z ? z.position.distanceTo(g.player.position) : -1;
    },
  },
  {
    name: '08_shotgun_hit', wait: 90,
    js: async () => {
      const g = window.__game;
      g.input.aimHeld = false;
      g.weapon.setInitial(2);
      const z = g.manager.zombies.find((q) => !q.isDead);
      const p = g.player.position;
      // зомби в 4 м перед героем, лицом к нему
      z.position.set(p.x + 0.3, p.y, p.z - 4);
      z.health.max = z.health.current = 5000;
      window.__look(z.position.clone().setY(z.position.y + 1.2), -0.05);
      await new Promise((r) => setTimeout(r, 400));
      g.debugShoot();
      return z.health.current;
    },
  },
  {
    name: '09_body_snow', wait: 3600,
    js: async () => {
      const g = window.__game;
      const z = g.manager.zombies.find((q) => !q.isDead && q.health.current < 5000) ?? g.manager.zombies.find((q) => !q.isDead);
      g.player.position.set(36, 0, -31);
      z.position.set(36.4, 0, -35.5);
      await new Promise((r) => setTimeout(r, 200));
      window.__look(z.position, -0.3);
      g.weapon.setInitial(0);
      await new Promise((r) => setTimeout(r, 200));
      z.health.max = z.health.current = 20;
      g.debugShoot();
      return { dead: z.isDead, turn: z.deathTurn };
    },
  },
  {
    name: '10_body_pool', wait: 5200,
    js: async () => {
      const g = window.__game;
      const z = g.manager.zombies.find((q) => !q.isDead);
      g.player.position.set(41.5, 0, -33);
      z.position.set(46.5, -1, -34);
      z.position.y = g.level.groundHeightAt(46.5, -34, -1);
      await new Promise((r) => setTimeout(r, 300));
      window.__look(z.position.clone().setY(0), -0.25);
      await new Promise((r) => setTimeout(r, 200));
      z.takeHit(9999, z.position.clone().sub(g.player.position).setY(0).normalize(), z.position, false, 1);
      return { y: z.position.y, inPool: g.level.swimFloorAt(z.position.x, z.position.z) };
    },
  },
];

fs.writeFileSync(process.argv[2], JSON.stringify(scenes.map((s) => ({ name: s.name, wait: s.wait, js: s.js.toString() })), null, 1));
console.log('scenes:', scenes.length);
