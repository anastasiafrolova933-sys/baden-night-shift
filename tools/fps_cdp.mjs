// Сравнение FPS двух сборок игры в headless Edge по CDP (свой профиль и порт 9348,
// браузер пользователя не трогается; в конце Edge закрывается командой Browser.close).
// Сборки грузятся поочерёдно по схеме ABBA (A, B, B, A, A, B…), чтобы дрейф нагрузки
// машины делился поровну. В каждом прогоне: старт игры, герой бессмертен, волны
// остановлены, 8 зомби ставятся в одни и те же точки перед камерой; три вида —
// лес, большой бассейн, площадь; на каждый 3 с прогрева и 6 с замера кадров (rAF).
//
//   node tools/fps_cdp.mjs old=http://127.0.0.1:8931/old/index.html?debug=1 new=http://127.0.0.1:8931/new/index.html?debug=1
//
// Переменные: ROUNDS (сколько раз грузить каждую сборку, по умолчанию 3), W, H (окно),
// CPU (замедление процессора «как на телефоне», по умолчанию 1 — без замедления),
// BROWSER (путь к msedge.exe). Обе сборки должны отдавать window.__game (?debug=1);
// режим телефона — добавить к адресу &touch=1.
// NIGHT (с 07.12.2026) — час смены, на котором стоят часы в замере (4 — 02:00, глубокая ночь:
// звёзды и луна в небе считаются только ночью); у сборок без смены (до 07.12.2026) ничего не меняет.
// В замере ещё tick и render — средние мс на кадр: весь кадр игры и из него renderer.render.
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';

const builds = process.argv.slice(2).map((a) => {
  const i = a.indexOf('=');
  return { name: a.slice(0, i), url: a.slice(i + 1) };
});
if (builds.length !== 2 || builds.some((b) => !b.name || !b.url)) {
  console.error('usage: node tools/fps_cdp.mjs nameA=urlA nameB=urlB');
  process.exit(1);
}
const ROUNDS = +(process.env.ROUNDS ?? 3);
const W = +(process.env.W ?? 1280);
const H = +(process.env.H ?? 720);
const CPU = +(process.env.CPU ?? 1);
const NIGHT = process.env.NIGHT === undefined ? -1 : +process.env.NIGHT;
const PORT = 9348;
const BROWSER = process.env.BROWSER ?? 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const cdp = (p) => fetch(`http://127.0.0.1:${PORT}${p}`).then((r) => r.json());

async function ensureBrowser() {
  try { return await cdp('/json/version'); } catch { /* не запущен */ }
  const profile = path.join(os.tmpdir(), 'baden-fps-profile');
  spawn(BROWSER, [
    '--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
    '--disable-gpu-vsync', '--disable-frame-rate-limit',
    '--no-first-run', '--no-default-browser-check', '--disable-extensions', 'about:blank',
  ], { detached: true, stdio: 'ignore' }).unref();
  for (let i = 0; i < 60; i++) {
    await sleep(250);
    try { return await cdp('/json/version'); } catch { /* ждём */ }
  }
  throw new Error('headless-браузер не поднялся');
}

function connect(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let seq = 0;
  const pending = new Map();
  const errors = [];
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
    if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails?.exception?.description ?? m.params.exceptionDetails?.text);
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') {
      errors.push(m.params.args.map((a) => a.value ?? a.description ?? '').join(' ').slice(0, 300));
    }
  };
  const ready = new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  const send = (method, params = {}) => new Promise((res) => {
    const id = ++seq;
    pending.set(id, res);
    ws.send(JSON.stringify({ id, method, params }));
  });
  return { ws, ready, send, errors };
}

// Выполняется на странице. Возвращает замеры по видам.
const bench = async (night) => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  // с 06.12.2026 игра создаётся после запуска фонового потока загрузки (main.ts) — подождать
  for (let i = 0; i < 80 && !window.__game; i++) await sleep(250);
  const g = window.__game;
  if (!g) return { error: 'нет window.__game' };
  for (let i = 0; i < 480 && !g.player.model; i++) await sleep(250);
  if (!g.player.model) return { error: 'модель героя не загрузилась' };
  // и модель зомби (строка загрузки прячется, когда готовы все): иначе меряли бы low-poly зомби
  const loading = () => !document.getElementById('load-status')?.classList.contains('hidden');
  for (let i = 0; i < 480 && loading(); i++) await sleep(250);
  const gl = g.renderer.getContext();
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  const gpu = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);

  g.startGame();
  g.player.health.max = g.player.health.current = 1e9;
  g.manager.intermission = 1e9; // волны не начинаются: зомби только наши
  if (night >= 0 && g.shift && g.night) {
    g.shift.update = () => false; // часы стоят
    g.shift.set(night);
    g.night.apply(night, true);
  }
  // одинаковые зомби в обеих сборках: случайность на время спавна — с зерном
  const rnd = Math.random;
  let s = 20261206;
  Math.random = () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = 0; i < 8; i++) g.manager.spawnZombie();
  Math.random = rnd;

  const gy = (x, z) => g.level.groundHeightAt(x, z, g.level.baseHeightAt(x, z) + 0.05);
  const spots = [];
  let pin = true;
  const keep = () => {
    for (let i = 0; i < g.manager.zombies.length && i < spots.length; i++) {
      const z = g.manager.zombies[i];
      z.speed = 0.0001;
      z.position.x = spots[i][0];
      z.position.z = spots[i][1];
    }
    if (pin) requestAnimationFrame(keep);
  };
  requestAnimationFrame(keep);

  const views = [
    { name: 'лес', x: 23, z: -14, yaw: -Math.PI / 2, pitch: 0.12 },
    { name: 'бассейн', x: 50, z: -22.5, yaw: 0, pitch: 0.05 },
    { name: 'площадь', x: -15, z: -13, yaw: -Math.PI / 4, pitch: 0.05 },
  ];
  const place = (v) => {
    g.player.position.set(v.x, gy(v.x, v.z), v.z);
    g.camera.yaw = v.yaw;
    g.camera.pitch = v.pitch;
    const fx = -Math.sin(v.yaw), fz = -Math.cos(v.yaw);
    const rx = Math.cos(v.yaw), rz = -Math.sin(v.yaw);
    spots.length = 0;
    for (const d of [9, 13]) for (const o of [-3, -1, 1, 3]) spots.push([v.x + fx * d + rx * o, v.z + fz * d + rz * o]);
    g.manager.zombies.forEach((z, i) => { if (spots[i]) z.position.y = gy(spots[i][0], spots[i][1]); });
  };
  const frames = (ms) => new Promise((res) => {
    const dts = [];
    let last = -1;
    const t0 = performance.now();
    const loop = (t) => {
      if (last >= 0) dts.push(t - last);
      last = t;
      if (performance.now() - t0 < ms) requestAnimationFrame(loop); else res(dts);
    };
    requestAnimationFrame(loop);
  });
  // разбивка кадра: весь tick и из него renderer.render (обёртки на экземплярах)
  const cost = { tick: 0, render: 0, n: 0 };
  const tick0 = g.tick.bind(g);
  const render0 = g.renderer.render.bind(g.renderer);
  g.tick = () => { const a = performance.now(); tick0(); cost.tick += performance.now() - a; cost.n++; };
  g.renderer.render = (s, c) => { const a = performance.now(); render0(s, c); cost.render += performance.now() - a; };

  // прогрев: все виды по разу, чтобы шейдеры собрались до замеров
  for (const v of views) { place(v); await sleep(2000); }

  const out = [];
  for (const v of views) {
    place(v);
    await sleep(3000);
    cost.tick = cost.render = cost.n = 0;
    const dts = await frames(6000);
    const n = Math.max(1, cost.n);
    const sorted = [...dts].sort((a, b) => a - b);
    const total = dts.reduce((a, b) => a + b, 0);
    const info = g.renderer.info.render;
    out.push({
      view: v.name,
      fps: +(dts.length / (total / 1000)).toFixed(2),
      med: +sorted[Math.floor(sorted.length / 2)].toFixed(2),
      p95: +sorted[Math.floor(sorted.length * 0.95)].toFixed(2),
      n: dts.length,
      tick: +(cost.tick / n).toFixed(2),
      render: +(cost.render / n).toFixed(2),
      calls: info.calls,
      tris: info.triangles,
    });
  }
  pin = false;
  const cv = g.renderer.domElement;
  return { gpu, px: g.renderer.getPixelRatio(), canvas: [cv.width, cv.height], zombies: g.manager.zombies.length, out };
};

const version = await ensureBrowser();
const page = (await cdp('/json/list')).find((t) => t.type === 'page');
const c = connect(page.webSocketDebuggerUrl);
await c.ready;
await c.send('Runtime.enable');
await c.send('Page.enable');
await c.send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
if (CPU > 1) await c.send('Emulation.setCPUThrottlingRate', { rate: CPU });
console.log(`окно ${W}×${H}, процессор ×${CPU} медленнее, прогонов по ${ROUNDS}`);

// ABBA: 0→A, 1→B, 2→B, 3→A, 4→A, 5→B …
const order = [];
for (let i = 0; i < ROUNDS * 2; i++) order.push(builds[[0, 1, 1, 0][i % 4]]);

const results = [];
for (const [i, b] of order.entries()) {
  c.errors.length = 0;
  await c.send('Page.navigate', { url: b.url });
  for (let k = 0; k < 80; k++) {
    await sleep(250);
    const r = await c.send('Runtime.evaluate', { expression: 'location.href + "|" + document.readyState', returnByValue: true });
    const v = String(r.result?.result?.value ?? '');
    if (v.startsWith(b.url.split('?')[0]) && v.endsWith('|complete')) break;
  }
  const r = await c.send('Runtime.evaluate', { expression: `(${bench.toString()})(${NIGHT})`, awaitPromise: true, returnByValue: true });
  const val = r.result?.exceptionDetails ? { error: r.result.exceptionDetails.exception?.description } : r.result?.result?.value;
  results.push({ round: i + 1, build: b.name, ...val, errors: [...c.errors] });
  console.log(`#${i + 1} ${b.name}:`, JSON.stringify(val), c.errors.length ? `\n  ошибки: ${c.errors.slice(0, 5).join(' | ')}` : '');
}
c.ws.close();

// сводка: средний FPS по прогонам для каждого вида, отношение B/A
const views = results.find((r) => r.out)?.out.map((o) => o.view) ?? [];
console.log('\nсводка (средний FPS по прогонам; медиана и p95 времени кадра, мс):');
for (const v of views) {
  const row = builds.map((b) => {
    const xs = results.filter((r) => r.build === b.name && r.out).map((r) => r.out.find((o) => o.view === v));
    const avg = (k) => xs.reduce((a, o) => a + o[k], 0) / xs.length;
    return { name: b.name, fps: avg('fps'), med: avg('med'), p95: avg('p95'), tick: avg('tick'), render: avg('render'), all: xs.map((o) => o.fps) };
  });
  const ratio = row[1].fps / row[0].fps;
  console.log(`  ${v}: ` + row.map((x) => `${x.name} ${x.fps.toFixed(1)} fps (мед ${x.med.toFixed(1)}, p95 ${x.p95.toFixed(1)}; кадр игры ${x.tick.toFixed(1)} мс, из них отрисовка ${x.render.toFixed(1)}; ${x.all.join(' / ')})`).join('  ·  ') +
    `  →  ${builds[1].name}/${builds[0].name} = ${(ratio * 100).toFixed(1)} %`);
}

const b = connect(version.webSocketDebuggerUrl);
await b.ready;
await b.send('Browser.close');
b.ws.close();
