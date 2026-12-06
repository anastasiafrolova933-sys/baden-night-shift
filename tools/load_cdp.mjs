// Замер загрузки «как на телефоне» (с 06.12.2026): headless Edge по CDP, урезанная сеть
// и процессор, кэш выключен. Через сколько секунд появляется герой и все модели.
//
//   node tools/load_cdp.mjs <url?debug=1> [ещё url…]
//   переменные: MBIT (скорость, Мбит/с, по умолчанию 12), RTT (мс, 70), CPU (замедление, 4), RUNS (2)
//
// Герой — строка консоли «[models] герой: стопы на пол» (attachModel) или, если её нет,
// window.__game.player.model; «все модели» — строка «[models] герой: true · зомби: …»
// (её пишет Game.loadModels в самом конце). Каждая загрузка — в чистом профиле.
import os from 'node:os';
import path from 'node:path';
import fs from 'node:fs';
import { spawn } from 'node:child_process';

const urls = process.argv.slice(2);
if (!urls.length) {
  console.error('usage: node tools/load_cdp.mjs <url?debug=1> [url…]');
  process.exit(1);
}
const MBIT = +(process.env.MBIT ?? 12);
const RTT = +(process.env.RTT ?? 70);
const CPU = +(process.env.CPU ?? 4);
const RUNS = +(process.env.RUNS ?? 2);
const PORT = 9350;
const BROWSER = process.env.BROWSER ?? 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const cdp = (p) => fetch(`http://127.0.0.1:${PORT}${p}`).then((r) => r.json());

function connect(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let seq = 0;
  const pending = new Map();
  const listeners = [];
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
    if (m.method) for (const l of listeners) l(m);
  };
  const ready = new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  const send = (method, params = {}) => new Promise((res) => {
    const id = ++seq;
    pending.set(id, res);
    ws.send(JSON.stringify({ id, method, params }));
  });
  return { ws, ready, send, on: (f) => listeners.push(f) };
}

async function measure(url) {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'baden-load-'));
  spawn(BROWSER, [
    '--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
    '--no-first-run', '--no-default-browser-check', '--disable-extensions', 'about:blank',
  ], { detached: true, stdio: 'ignore' }).unref();
  let version = null;
  for (let i = 0; i < 80 && !version; i++) {
    await sleep(250);
    try { version = await cdp('/json/version'); } catch { /* ждём */ }
  }
  if (!version) throw new Error('headless-браузер не поднялся');
  const page = (await cdp('/json/list')).find((t) => t.type === 'page');
  const c = connect(page.webSocketDebuggerUrl);
  await c.ready;
  let t0 = 0;
  let tAll = null;
  let tHeroLog = null;
  let bytes = 0;
  c.on((m) => {
    if (m.method === 'Runtime.consoleAPICalled') {
      const text = m.params.args.map((a) => a.value ?? '').join(' ');
      const t = (performance.now() - t0) / 1000;
      if (/^\[models\] герой: (true|false) · зомби/.test(text)) tAll = t;
      else if (text.startsWith('[models] герой: стопы') && tHeroLog === null) tHeroLog = t;
    }
    if (m.method === 'Network.loadingFinished') bytes += m.params.encodedDataLength;
  });
  await c.send('Runtime.enable');
  await c.send('Network.enable');
  await c.send('Network.setCacheDisabled', { cacheDisabled: true });
  await c.send('Network.emulateNetworkConditions', {
    offline: false, latency: RTT, downloadThroughput: (MBIT * 1e6) / 8, uploadThroughput: (3 * 1e6) / 8,
  });
  await c.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  await c.send('Emulation.setDeviceMetricsOverride', { width: 800, height: 400, deviceScaleFactor: 1, mobile: false });
  t0 = performance.now();
  await c.send('Page.navigate', { url });
  let tHero = null;
  let tScene = null;
  while ((tHero === null || tAll === null) && performance.now() - t0 < 240000) {
    await sleep(100);
    const r = await c.send('Runtime.evaluate', {
      expression: '[!!window.__game, !!(window.__game && window.__game.player && window.__game.player.model)]',
      returnByValue: true,
    });
    const [scene, hero] = r.result?.result?.value ?? [false, false];
    const t = (performance.now() - t0) / 1000;
    if (scene && tScene === null) tScene = t;
    if (hero && tHero === null) tHero = t;
  }
  c.ws.close();
  const b = connect(version.webSocketDebuggerUrl);
  await b.ready;
  await b.send('Browser.close');
  b.ws.close();
  await sleep(800);
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch { /* профиль занят — не страшно */ }
  return { tScene, tHero: tHeroLog ?? tHero, tAll, mb: bytes / 1e6 };
}

console.log(`сеть ${MBIT} Мбит/с, задержка ${RTT} мс, процессор ×${CPU} медленнее, прогонов ${RUNS}`);
const f = (v) => (v === null ? '—' : v.toFixed(1).padStart(5));
for (let run = 0; run < RUNS; run++) {
  for (const url of urls) {
    const r = await measure(url);
    console.log(`${url}\n   сцена ${f(r.tScene)} с · герой ${f(r.tHero)} с · все модели ${f(r.tAll)} с · скачано ${r.mb.toFixed(1)} МБ`);
  }
}
