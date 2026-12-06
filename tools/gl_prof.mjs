// Куда уходит кадр: вызовы WebGL на кадр (по именам), время renderer.render и профиль JS (самые
// «горячие» функции со строкой исходника). Headless Edge по CDP — тот же профиль и порт 9348, что у
// fps_cdp.mjs (браузер пользователя не трогается, в конце закрывается). Вид — площадь, 8 зомби, как в
// fps_cdp.mjs. Сборки — по одной, без чередования: это разбор, а не замер (замер — fps_cdp.mjs).
//
//   node tools/gl_prof.mjs old=http://127.0.0.1:8931/old/?debug=1&touch=1 new=http://127.0.0.1:8931/new/?debug=1&touch=1
//
// Переменные: W, H (окно, по умолчанию 960 × 440), CPU (замедление, по умолчанию 4 — «как на телефоне»).
// У сборок со светом SceneLight (с 07.12.2026, window.__light) ещё два переключателя: без затенения и без
// ламп — если кадр от них не быстрее, дело не в видеокарте.
// Найдено так 07.12.2026: массивы ламп в uniform слались заново при каждой смене материала (+380 вызовов GL).
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';

const builds = process.argv.slice(2).map((a) => {
  const i = a.indexOf('=');
  return { name: a.slice(0, i), url: a.slice(i + 1) };
});
if (!builds.length || builds.some((b) => !b.name || !b.url)) {
  console.error('usage: node tools/gl_prof.mjs name=url [name2=url2 …]');
  process.exit(1);
}
const W = +(process.env.W ?? 960);
const H = +(process.env.H ?? 440);
const CPU = +(process.env.CPU ?? 4);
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

// Выполняется на странице.
const prof = async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  for (let i = 0; i < 80 && !window.__game; i++) await sleep(250);
  const g = window.__game;
  if (!g) return { error: 'нет window.__game' };
  for (let i = 0; i < 480 && !g.player.model; i++) await sleep(250);
  const loading = () => !document.getElementById('load-status')?.classList.contains('hidden');
  for (let i = 0; i < 480 && loading(); i++) await sleep(250);
  g.startGame();
  g.player.health.max = g.player.health.current = 1e9;
  g.manager.intermission = 1e9;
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
  const v = { x: -15, z: -13, yaw: -Math.PI / 4, pitch: 0.05 }; // площадь, как в fps_cdp.mjs
  g.player.position.set(v.x, gy(v.x, v.z), v.z);
  g.camera.yaw = v.yaw;
  g.camera.pitch = v.pitch;
  const fx = -Math.sin(v.yaw), fz = -Math.cos(v.yaw), rx = Math.cos(v.yaw), rz = -Math.sin(v.yaw);
  for (const d of [9, 13]) for (const o of [-3, -1, 1, 3]) spots.push([v.x + fx * d + rx * o, v.z + fz * d + rz * o]);
  g.manager.zombies.forEach((z, i) => { if (spots[i]) z.position.y = gy(spots[i][0], spots[i][1]); });

  const cost = { tick: 0, render: 0, n: 0 };
  const tick0 = g.tick.bind(g);
  const render0 = g.renderer.render.bind(g.renderer);
  g.tick = () => { const a = performance.now(); tick0(); cost.tick += performance.now() - a; cost.n++; };
  g.renderer.render = (sc, c) => { const a = performance.now(); render0(sc, c); cost.render += performance.now() - a; };
  await sleep(4000);
  const measure = async (ms) => {
    cost.tick = cost.render = cost.n = 0;
    const t0 = performance.now();
    await sleep(ms);
    const n = Math.max(1, cost.n);
    return { fps: +(n / ((performance.now() - t0) / 1000)).toFixed(2), tick: +(cost.tick / n).toFixed(2), render: +(cost.render / n).toFixed(2) };
  };
  const res = { base: await measure(5000) };

  // вызовы GL на кадр: обёртки на экземпляре контекста (three.js зовёт gl.xxx(...))
  const gl = g.renderer.getContext();
  const proto = Object.getPrototypeOf(gl);
  const names = Object.getOwnPropertyNames(proto).filter((k) => {
    const d = Object.getOwnPropertyDescriptor(proto, k);
    return d && typeof d.value === 'function';
  });
  const counts = {};
  for (const k of names) {
    const f = proto[k];
    gl[k] = function (...a) { counts[k] = (counts[k] || 0) + 1; return f.apply(this, a); };
  }
  cost.n = 0;
  await sleep(2500);
  const nf = Math.max(1, cost.n);
  for (const k of names) delete gl[k];
  res.glTotal = Math.round(Object.values(counts).reduce((a, b) => a + b, 0) / nf);
  res.gl = Object.entries(counts).map(([k, c]) => [k, +(c / nf).toFixed(1)]).sort((a, b) => b[1] - a[1]).slice(0, 24);
  res.info = { calls: g.renderer.info.render.calls, programs: g.renderer.info.programs?.length, textures: g.renderer.info.memory.textures };

  const L = window.__light;
  if (L) {
    L.setAo(false);
    res.noAo = await measure(5000);
    L.setAo(true);
    const saved = L.lamps.map((l) => l.intensity);
    L.lamps.forEach((l) => { l.intensity = 0; });
    res.noLamps = await measure(5000);
    L.lamps.forEach((l, i) => { l.intensity = saved[i]; });
    res.lamps = L.lamps.length;
    res.base2 = await measure(5000);
  }
  return res;
};

const version = await ensureBrowser();
const page = (await cdp('/json/list')).find((t) => t.type === 'page');
const c = connect(page.webSocketDebuggerUrl);
await c.ready;
await c.send('Runtime.enable');
await c.send('Page.enable');
await c.send('Profiler.enable');
await c.send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
if (CPU > 1) await c.send('Emulation.setCPUThrottlingRate', { rate: CPU });
console.log(`окно ${W}×${H}, процессор ×${CPU} медленнее`);

// строка исходника у функции из профиля (сборка сжата — имена короткие, а текст рядом узнаваем)
const srcCache = new Map();
async function snippet(url, line, col) {
  if (!url.startsWith('http')) return '';
  if (!srcCache.has(url)) srcCache.set(url, await fetch(url).then((r) => r.text()).catch(() => ''));
  const L = srcCache.get(url).split('\n')[line] ?? '';
  return L.slice(Math.max(0, col - 10), col + 70).replace(/\s+/g, ' ');
}

for (const b of builds) {
  c.errors.length = 0;
  await c.send('Page.navigate', { url: b.url });
  for (let k = 0; k < 80; k++) {
    await sleep(250);
    const r = await c.send('Runtime.evaluate', { expression: 'location.href + "|" + document.readyState', returnByValue: true });
    const v = String(r.result?.result?.value ?? '');
    if (v.startsWith(b.url.split('?')[0]) && v.endsWith('|complete')) break;
  }
  const r = await c.send('Runtime.evaluate', { expression: `(${prof.toString()})()`, awaitPromise: true, returnByValue: true });
  const val = r.result?.exceptionDetails ? { error: r.result.exceptionDetails.exception?.description } : r.result?.result?.value;
  console.log(`\n=== ${b.name}`);
  console.log(JSON.stringify({ ...val, gl: undefined }));
  console.log('GL на кадр:', (val?.gl ?? []).map(([k, n]) => `${k} ${n}`).join(', '));
  if (c.errors.length) console.log('ошибки:', c.errors.slice(0, 5).join(' | '));

  // профиль JS за 5 с: собственное время функций
  await c.send('Profiler.setSamplingInterval', { interval: 200 });
  await c.send('Profiler.start');
  await sleep(5000);
  const p = (await c.send('Profiler.stop')).result.profile;
  const self = new Map();
  const byId = new Map(p.nodes.map((n) => [n.id, n]));
  for (let i = 0; i < p.samples.length; i++) {
    const cf = byId.get(p.samples[i]).callFrame;
    const key = `${cf.functionName || '(anon)'}|${cf.url}|${cf.lineNumber}|${cf.columnNumber}`;
    self.set(key, (self.get(key) ?? 0) + (p.timeDeltas[i] ?? 0) / 1000);
  }
  const total = [...self.values()].reduce((a, x) => a + x, 0);
  console.log(`профиль JS: ${total.toFixed(0)} мс за 5 с; самые затратные (мс в секунду):`);
  for (const [k, ms] of [...self.entries()].sort((a, b2) => b2[1] - a[1]).slice(0, 28)) {
    const [fn, url, line, col] = k.split('|');
    console.log(`  ${(ms / 5).toFixed(1).padStart(6)}  ${fn.padEnd(22)} ${url.split('/').pop()}:${line}:${col}  ${await snippet(url, +line, +col)}`);
  }
}
c.ws.close();

const bb = connect(version.webSocketDebuggerUrl);
await bb.ready;
await bb.send('Browser.close');
bb.ws.close();
