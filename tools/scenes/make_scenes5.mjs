// Сцены проверки шагов и следов (пакет «Реализм и физика», шаг 5):
// снег — следы и хруст, плитка — без следов, дерево, бег, шаги зомби (слышно ≤ 14 м),
// таяние следов (34–40 с).
//   node make_scenes5.mjs scenes.json
//   node shot_cdp.mjs "http://localhost:5173/?debug=1" scenes.json shots 1280 720
import fs from 'node:fs';

const setup = async () => {
  const g = window.__game;
  for (let i = 0; i < 120 && !g.player.model; i++) await new Promise((r) => setTimeout(r, 250));
  g.startGame();
  g.player.health.max = g.player.health.current = 1e9;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__sleep = sleep;
  // запись звуков шагов: [покрытие, громкость, бег]
  window.__fs = [];
  const orig = g.sound.footstep.bind(g.sound);
  g.sound.footstep = (gr, v, run) => { window.__fs.push([gr, +v.toFixed(2), !!run]); orig(gr, v, run); };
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
  // высота земли там, куда можно встать с улицы (не крыша и не пол здания)
  window.__gy = (x, z) => g.level.groundHeightAt(x, z, g.level.baseHeightAt(x, z) + 0.05);
  // точка на снегу в ~d м от (x, z), к которой ведёт чистый снег (для дальнего зомби)
  window.__clearSnow = (x, z, d) => {
    for (let a = 0; a < Math.PI * 2; a += 0.08) {
      let ok = true;
      for (let s = 2; s <= d && ok; s += 0.7) {
        const px = x + Math.sin(a) * s, pz = z + Math.cos(a) * s;
        const b = g.level.baseHeightAt(px, pz);
        ok = Math.abs(g.level.groundHeightAt(px, pz, 5) - b) < 0.05 && g.surface.at(px, pz, b) === 'snow';
      }
      if (ok) return [x + Math.sin(a) * d, z + Math.cos(a) * d];
    }
    return null;
  };
  window.__key = (code, down) => window.dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', { code }));
  window.__alive = () => {
    const s = g.steps;
    let n = 0;
    for (let i = 0; i < s.born.length; i++) if (s.time - s.born[i] < 40) n++;
    return n;
  };
  window.__walk = async (x, z, yaw, ms, run = false) => {
    g.player.position.set(x, window.__gy(x, z), z);
    g.camera.yaw = yaw; g.camera.pitch = -0.12;
    await sleep(250);
    const before = window.__alive();
    window.__fs.length = 0;
    if (run) window.__key('ShiftLeft', true);
    window.__key('KeyW', true);
    await sleep(ms);
    window.__key('KeyW', false);
    if (run) window.__key('ShiftLeft', false);
    await sleep(150);
    const by = {};
    for (const [gr] of window.__fs) by[gr] = (by[gr] ?? 0) + 1;
    const p = g.player.position;
    return {
      to: [+p.x.toFixed(1), +p.y.toFixed(2), +p.z.toFixed(1)],
      newPrints: window.__alive() - before,
      sounds: by,
      vols: [...new Set(window.__fs.map((f) => f[1]))],
      run: window.__fs.some((f) => f[2]),
    };
  };
  window.__lookBack = (yaw, pitch = -0.5) => { g.camera.yaw = yaw; g.camera.pitch = pitch; };
  await sleep(1500);
  return { zombies: g.manager.zombies.length, stepsCap: g.steps.born.length };
};

const scenes = [
  { name: '30_setup', wait: 300, js: setup },
  {
    name: '31_snow_walk', wait: 700,
    js: async () => {
      const g = window.__game;
      const r = await window.__walk(23, -14, -Math.PI / 2, 2200);
      window.__lookBack(Math.PI / 2, -0.55);
      return r;
    },
  },
  {
    name: '32_snow_run', wait: 700,
    js: async () => {
      const r = await window.__walk(23, -12, -Math.PI / 2, 1500, true);
      window.__lookBack(Math.PI / 2, -0.5);
      return r;
    },
  },
  {
    name: '33_tiles_walk', wait: 700,
    js: async () => {
      const r = await window.__walk(-15, -13, -Math.PI / 2, 2000);
      window.__lookBack(Math.PI / 2, -0.55);
      return r;
    },
  },
  {
    name: '34_wood_walk', wait: 700,
    js: async () => {
      const g = window.__game;
      const path = [];
      for (let x = 50; x <= 62; x += 2) path.push(g.surface.at(x, -21.6, 0.05)[0]);
      const r = await window.__walk(50, -21.6, -Math.PI / 2, 1800);
      window.__lookBack(Math.PI / 2, -0.5);
      return { path: path.join(''), ...r };
    },
  },
  {
    name: '35_zombie_near', wait: 500,
    js: async () => {
      const g = window.__game;
      g.player.position.set(34, window.__gy(34, -14), -14);
      const z = g.manager.zombies.find((zz) => !zz.isDead);
      if (!z) return { error: 'нет живых зомби' };
      window.__keep = z;
      z.position.set(34, window.__gy(34, -2), -2); // 12 м к югу
      z.speed = 1.6;
      g.camera.yaw = Math.PI; g.camera.pitch = -0.35; // смотрим на юг, на зомби
      await window.__sleep(300);
      window.__fs.length = 0;
      const before = window.__alive();
      await window.__sleep(2200);
      const d = Math.hypot(z.position.x - 34, z.position.z + 14);
      const near = window.__fs.slice();
      // дальний: 25 м по снегу — шагов не слышно, следы остаются (≤ 32 м)
      const fp = window.__clearSnow(34, -14, 24);
      if (!fp) return { error: 'нет чистого снега на 24 м' };
      z.position.set(fp[0], window.__gy(fp[0], fp[1]), fp[1]);
      await window.__sleep(200);
      window.__fs.length = 0;
      const before2 = window.__alive();
      await window.__sleep(2000);
      const far = window.__fs.slice();
      const d2 = Math.hypot(z.position.x - 34, z.position.z + 14);
      z.speed = 0.0001;
      window.__keep = null;
      return {
        near: { calls: near.length, vols: near.map((f) => f[1]), endDist: +d.toFixed(1), prints: window.__alive() - before },
        far: { calls: far.length, endDist: +d2.toFixed(1), prints: window.__alive() - before2 },
      };
    },
  },
  {
    name: '36_fresh_closeup', wait: 400,
    js: async () => {
      const g = window.__game;
      g.steps.clear();
      const r = await window.__walk(23, -12, -Math.PI / 2, 1400);
      window.__lookBack(Math.PI / 2, -0.75);
      window.__t0 = g.steps.time;
      return r;
    },
  },
  {
    name: '37_melt_37s', wait: 250,
    js: async () => {
      const g = window.__game;
      g.steps.time = window.__t0 + 36; // следы рождались ~1,4 с: возраст 36…37,5 с — тают
      await window.__sleep(100);
      return { alive: window.__alive() };
    },
  },
  {
    name: '38_melt_41s', wait: 250,
    js: async () => {
      const g = window.__game;
      g.steps.time = window.__t0 + 41.5;
      await window.__sleep(100);
      return { alive: window.__alive() };
    },
  },
  {
    name: '39_zombie_prints', wait: 500,
    js: async () => {
      const g = window.__game;
      g.steps.clear();
      g.player.position.set(34, window.__gy(34, -14), -14);
      const z = g.manager.zombies.find((zz) => !zz.isDead);
      if (!z) return { error: 'нет живых зомби' };
      window.__keep = z;
      z.position.set(34, window.__gy(34, -4), -4); // 10 м к югу
      z.speed = 1.7;
      g.camera.yaw = Math.PI; g.camera.pitch = -0.42; // смотрим на юг, на зомби
      await window.__sleep(3200);
      z.speed = 0.0001;
      const d = Math.hypot(z.position.x - 34, z.position.z + 14);
      window.__keep = null;
      return { alive: window.__alive(), dist: +d.toFixed(1) };
    },
  },
];

fs.writeFileSync(process.argv[2], JSON.stringify(scenes.map((s) => ({ name: s.name, wait: s.wait, js: s.js.toString() })), null, 1));
console.log('scenes:', scenes.length);
