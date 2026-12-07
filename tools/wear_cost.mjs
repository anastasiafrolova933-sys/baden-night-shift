// Цена износа (SceneLight, SL_WEAR — с 07.12.2026): одна и та же страница, шейдеры уровня по очереди
// собраны с износом и без него. Переключатель __light.setWear(0/1) цену не показывает — это uniform, а
// компилятор шейдеров (D3D через ANGLE) ветвление, похоже, разворачивает и считает износ всегда. Здесь
// с помеченных материалов снимается userData.slWear + needsUpdate — программы пересобираются без
// SL_WEAR, — 7 с на пересборку, 4 с замера, ROUNDS раз «без / с».
//
//   node tools/wear_cost.mjs http://127.0.0.1:8931/new/?debug=1&touch=1
//
// Переменные: VIEW — лес (по умолчанию) / бассейн / площадь, как в fps_cdp.mjs; ROUNDS (3); W, H (окно,
// 960 × 440), CPU (замедление процессора, 4 — «как на телефоне»). Headless Edge по CDP — тот же профиль и
// порт 9348, что у fps_cdp.mjs (браузер пользователя не трогается, в конце закрывается).
// Во время замера исходники не править: Vite перезагружает и скрытую вкладку превью.
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';

const url = process.argv[2];
if (!url) {
  console.error('usage: node tools/wear_cost.mjs <url сборки с ?debug=1>');
  process.exit(1);
}
const W = +(process.env.W ?? 960);
const H = +(process.env.H ?? 440);
const CPU = +(process.env.CPU ?? 4);
const ROUNDS = +(process.env.ROUNDS ?? 3);
const VIEW = process.env.VIEW ?? 'лес';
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
  };
  const ready = new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  const send = (method, params = {}) => new Promise((res) => {
    const id = ++seq;
    pending.set(id, res);
    ws.send(JSON.stringify({ id, method, params }));
  });
  return { ws, ready, send, errors };
}

// Выполняется на странице: arg = { view, rounds }.
const run = async (arg) => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  for (let i = 0; i < 80 && !window.__game; i++) await sleep(250);
  const g = window.__game;
  if (!g) return { error: 'нет window.__game (нужен ?debug=1)' };
  for (let i = 0; i < 480 && !g.player.model; i++) await sleep(250);
  const loading = () => !document.getElementById('load-status')?.classList.contains('hidden');
  for (let i = 0; i < 480 && loading(); i++) await sleep(250);
  g.startGame();
  g.player.health.max = g.player.health.current = 1e9;
  g.manager.intermission = 1e9;
  // 8 зомби стоят перед камерой, как в fps_cdp.mjs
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
  const views = {
    'лес': { x: 23, z: -14, yaw: -Math.PI / 2, pitch: 0.12 },
    'бассейн': { x: 50, z: -22.5, yaw: 0, pitch: 0.05 },
    'площадь': { x: -15, z: -13, yaw: -Math.PI / 4, pitch: 0.05 },
  };
  const v = views[arg.view];
  if (!v) return { error: `нет вида «${arg.view}»: ${Object.keys(views).join(', ')}` };
  const gy = (x, z) => g.level.groundHeightAt(x, z, g.level.baseHeightAt(x, z) + 0.05);
  const spots = [];
  const keep = () => {
    for (let i = 0; i < g.manager.zombies.length && i < spots.length; i++) {
      const z = g.manager.zombies[i];
      z.speed = 0.0001;
      z.position.x = spots[i][0];
      z.position.z = spots[i][1];
    }
    requestAnimationFrame(keep);
  };
  requestAnimationFrame(keep);
  g.player.position.set(v.x, gy(v.x, v.z), v.z);
  g.camera.yaw = v.yaw;
  g.camera.pitch = v.pitch;
  const fx = -Math.sin(v.yaw), fz = -Math.cos(v.yaw), rx = Math.cos(v.yaw), rz = -Math.sin(v.yaw);
  for (const d of [9, 13]) for (const o of [-3, -1, 1, 3]) spots.push([v.x + fx * d + rx * o, v.z + fz * d + rz * o]);
  g.manager.zombies.forEach((z, i) => { if (spots[i]) z.position.y = gy(spots[i][0], spots[i][1]); });

  const cost = { render: 0, n: 0 };
  const tick0 = g.tick.bind(g);
  const render0 = g.renderer.render.bind(g.renderer);
  g.tick = () => { tick0(); cost.n++; };
  g.renderer.render = (sc, c) => { const a = performance.now(); render0(sc, c); cost.render += performance.now() - a; };
  await sleep(4000);
  const measure = async (ms) => {
    cost.render = cost.n = 0;
    const t0 = performance.now();
    await sleep(ms);
    const n = Math.max(1, cost.n);
    return { fps: n / ((performance.now() - t0) / 1000), render: cost.render / n };
  };
  const mats = new Set();
  g.level.group.traverse((o) => {
    for (const m of Array.isArray(o.material) ? o.material : [o.material]) if (m?.userData?.slWear === true) mats.add(m);
  });
  if (!mats.size) return { error: 'нет материалов с userData.slWear — сборка без износа?' };
  const setCompiled = (on) => { for (const m of mats) { m.userData.slWear = on; m.needsUpdate = true; } };
  const inn = [];
  const out = [];
  for (let k = 0; k < arg.rounds; k++) {
    setCompiled(false); await sleep(7000); out.push(await measure(4000));
    setCompiled(true); await sleep(7000); inn.push(await measure(4000));
  }
  const avg = (arr, f) => arr.reduce((a, x) => a + x[f], 0) / arr.length;
  return {
    materials: mats.size,
    on: { fps: avg(inn, 'fps'), render: avg(inn, 'render'), each: inn.map((x) => +x.fps.toFixed(2)) },
    off: { fps: avg(out, 'fps'), render: avg(out, 'render'), each: out.map((x) => +x.fps.toFixed(2)) },
  };
};

const version = await ensureBrowser();
const page = (await cdp('/json/list')).find((t) => t.type === 'page');
const c = connect(page.webSocketDebuggerUrl);
await c.ready;
await c.send('Runtime.enable');
await c.send('Page.enable');
await c.send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
if (CPU > 1) await c.send('Emulation.setCPUThrottlingRate', { rate: CPU });
console.log(`окно ${W}×${H}, процессор ×${CPU} медленнее, вид «${VIEW}», ${ROUNDS} × (без / с износом)`);
await c.send('Page.navigate', { url });
for (let k = 0; k < 80; k++) {
  await sleep(250);
  const r = await c.send('Runtime.evaluate', { expression: 'location.href + "|" + document.readyState', returnByValue: true });
  const v = String(r.result?.result?.value ?? '');
  if (v.startsWith(url.split('?')[0]) && v.endsWith('|complete')) break;
}
const r = await c.send('Runtime.evaluate', {
  expression: `(${run.toString()})(${JSON.stringify({ view: VIEW, rounds: ROUNDS })})`,
  awaitPromise: true, returnByValue: true,
});
const val = r.result?.exceptionDetails ? { error: r.result.exceptionDetails.exception?.description } : r.result?.result?.value;
if (val?.error) console.log('ошибка:', val.error);
else {
  const f = (x) => x.toFixed(2);
  console.log(`материалов с износом: ${val.materials}`);
  console.log(`без износа: ${f(val.off.fps)} к/с (отрисовка ${f(val.off.render)} мс; ${val.off.each.join(' / ')})`);
  console.log(`с износом:  ${f(val.on.fps)} к/с (отрисовка ${f(val.on.render)} мс; ${val.on.each.join(' / ')})`);
  console.log(`с / без = ${((val.on.fps / val.off.fps) * 100).toFixed(1)} %`);
}
if (c.errors.length) console.log('ошибки на странице:', c.errors.slice(0, 5).join(' | '));
c.ws.close();

const bb = connect(version.webSocketDebuggerUrl);
await bb.ready;
await bb.send('Browser.close');
bb.ws.close();
