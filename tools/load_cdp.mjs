// Замер загрузки «как на телефоне» (с 06.12.2026): headless Edge по CDP, урезанная сеть
// и процессор, кэш выключен. Через сколько секунд появляется герой и все модели.
//
//   node tools/load_cdp.mjs <url?debug=1> [ещё url…]
//   переменные: MBIT (скорость, Мбит/с, по умолчанию 12), RTT (мс, 70), CPU (замедление, 4), RUNS (2),
//   NET=1 — ещё и «водопад» файлов (начало → конец загрузки, от запроса страницы; «(поток)» —
//   запрос фонового потока). У эмуляции DevTools у страницы и у потока РАЗНЫЕ каналы — для
//   честного общего канала: tools/slow_serve.mjs + MBIT=0 здесь
//
// Герой — строка консоли «[models] герой: стопы на пол» (attachModel) или, если её нет,
// window.__game.player.model; «все модели» — строка «[models] герой: true · зомби: …»
// (её пишет Game.loadModels в самом конце). Каждая загрузка — в чистом профиле.
// Ещё (с 06.12.2026, объёмный звук → телефон): «кадр» — первый кадр на экране
// (renderer.info.render.frame > 0), «зависание» — самая долгая задача главного потока
// (PerformanceObserver longtask): столько страница не отвечала на касания.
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
const MAXWAIT = +(process.env.MAXWAIT ?? 240); // с: дольше не ждём героя и все модели
const PORT = 9350;
// MBIT=0 — без сетевой эмуляции DevTools (канал режет сервер: tools/slow_serve.mjs)
const conditions = { offline: false, latency: RTT, downloadThroughput: (MBIT * 1e6) / 8, uploadThroughput: (3 * 1e6) / 8 };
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
  const send = (method, params = {}, sessionId) => new Promise((res) => {
    const id = ++seq;
    pending.set(id, res);
    ws.send(JSON.stringify(sessionId ? { id, method, params, sessionId } : { id, method, params }));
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
  const notes = [];
  // NET=1 — «водопад»: когда каждый файл начал и закончил качаться (от запроса страницы)
  const reqs = new Map();
  let netT0 = null;
  c.on((m) => {
    if (m.method === 'Runtime.consoleAPICalled') {
      const text = m.params.args.map((a) => a.value ?? '').join(' ');
      const t = (performance.now() - t0) / 1000;
      if (/^\[models\] герой: (true|false) · зомби/.test(text)) tAll = t;
      else if (text.startsWith('[models] герой: стопы') && tHeroLog === null) tHeroLog = t;
      if (text.startsWith('[shaders]') || text.startsWith('[prefetch]')) notes.push(`${t.toFixed(1)} с ${text}`);
      if (m.params.type === 'error' || m.params.type === 'warning') notes.push(`${t.toFixed(1)} с ⚠ ${text.slice(0, 200)}`);
    }
    if (m.method === 'Runtime.exceptionThrown') {
      const d = m.params.exceptionDetails;
      notes.push(`${((performance.now() - t0) / 1000).toFixed(1)} с ✖ ${(d.exception?.description ?? d.text ?? '').slice(0, 300)}`);
    }
    // фоновые потоки (Worker): их запросы видны только через их собственную сессию
    if (m.method === 'Target.attachedToTarget') {
      const s = m.params.sessionId;
      void (async () => {
        await c.send('Network.enable', {}, s);
        await c.send('Network.setCacheDisabled', { cacheDisabled: true }, s);
        if (MBIT > 0) await c.send('Network.emulateNetworkConditions', conditions, s);
        await c.send('Runtime.runIfWaitingForDebugger', {}, s);
      })();
    }
    const key = `${m.sessionId ?? ''}:${m.params?.requestId}`;
    if (m.method === 'Network.requestWillBeSent') {
      if (netT0 === null) netT0 = m.params.timestamp;
      reqs.set(key, { url: m.params.request.url, worker: !!m.sessionId, start: m.params.timestamp - netT0, end: null, size: 0 });
    }
    if (m.method === 'Network.loadingFinished') {
      bytes += m.params.encodedDataLength;
      const r = reqs.get(key);
      if (r && netT0 !== null) { r.end = m.params.timestamp - netT0; r.size = m.params.encodedDataLength; }
    }
  });
  await c.send('Runtime.enable');
  await c.send('Page.enable');
  await c.send('Page.addScriptToEvaluateOnNewDocument', {
    source: `window.__longest = 0; window.__lt = []; try { new PerformanceObserver((l) => { for (const e of l.getEntries()) { window.__longest = Math.max(window.__longest, e.duration); window.__lt.push([Math.round(e.startTime), Math.round(e.duration)]); } }).observe({ entryTypes: ['longtask'] }); } catch (e) {}`,
  });
  await c.send('Network.enable');
  await c.send('Network.setCacheDisabled', { cacheDisabled: true });
  if (MBIT > 0) await c.send('Network.emulateNetworkConditions', conditions);
  await c.send('Target.setAutoAttach', { autoAttach: true, waitForDebuggerOnStart: true, flatten: true });
  await c.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  await c.send('Emulation.setDeviceMetricsOverride', { width: 800, height: 400, deviceScaleFactor: 1, mobile: false });
  t0 = performance.now();
  await c.send('Page.navigate', { url });
  let tHero = null;
  let tScene = null;
  let tFrame = null;
  let longest = 0;
  while ((tHero === null || tAll === null || tFrame === null) && performance.now() - t0 < MAXWAIT * 1000) {
    await sleep(100);
    const r = await c.send('Runtime.evaluate', {
      expression: '(() => { const g = window.__game; return [!!g, !!(g && g.player && g.player.model), !!(g && g.renderer.info.render.frame > 0), window.__longest || 0]; })()',
      returnByValue: true,
    });
    const [scene, hero, frame, long] = r.result?.result?.value ?? [false, false, false, 0];
    const t = (performance.now() - t0) / 1000;
    if (scene && tScene === null) tScene = t;
    if (hero && tHero === null) tHero = t;
    if (frame && tFrame === null) tFrame = t;
    longest = Math.max(longest, long);
  }
  // ещё 3 с после «все модели»: первая сцена с героем и зомби — не зависает ли
  for (let i = 0; i < 30; i++) {
    await sleep(100);
    const r = await c.send('Runtime.evaluate', { expression: 'window.__longest || 0', returnByValue: true });
    longest = Math.max(longest, r.result?.result?.value ?? 0);
  }
  // не дождались моделей — что пишет строка загрузки (где застряло)
  if (tAll === null) {
    const s = await c.send('Runtime.evaluate', { expression: "document.getElementById('load-status')?.textContent ?? ''", returnByValue: true });
    notes.push(`строка загрузки: «${s.result?.result?.value ?? ''}»`);
  }
  // самые долгие задачи: [начало, длительность] в мс от начала загрузки страницы
  const lt = await c.send('Runtime.evaluate', {
    expression: '(window.__lt || []).slice().sort((a, b) => b[1] - a[1]).slice(0, 5)',
    returnByValue: true,
  });
  const top = lt.result?.result?.value ?? [];
  c.ws.close();
  const b = connect(version.webSocketDebuggerUrl);
  await b.ready;
  await b.send('Browser.close');
  b.ws.close();
  await sleep(800);
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch { /* профиль занят — не страшно */ }
  const net = [...reqs.values()].filter((r) => r.size >= 100e3 || /\.(fbx|json)$/.test(r.url)).sort((a, b) => a.start - b.start);
  return { tScene, tFrame, tHero: tHeroLog ?? tHero, tAll, mb: bytes / 1e6, longest: longest / 1000, top, notes, net };
}

console.log(`сеть ${MBIT} Мбит/с, задержка ${RTT} мс, процессор ×${CPU} медленнее, прогонов ${RUNS}`);
const f = (v) => (v === null ? '—' : v.toFixed(1).padStart(5));
for (let run = 0; run < RUNS; run++) {
  for (const url of urls) {
    const r = await measure(url);
    console.log(`${url}\n   сцена ${f(r.tScene)} с · кадр ${f(r.tFrame)} с · герой ${f(r.tHero)} с · все модели ${f(r.tAll)} с · зависание ${f(r.longest)} с · скачано ${r.mb.toFixed(1)} МБ`);
    console.log(`   долгие задачи [начало мс, длит. мс]: ${JSON.stringify(r.top)}${r.notes.length ? ' · ' + r.notes.join(' · ') : ''}`);
    if (process.env.NET === '1') {
      for (const q of r.net) {
        const end = q.end === null ? '  —  ' : q.end.toFixed(2).padStart(5);
        console.log(`     ${q.start.toFixed(2).padStart(5)} → ${end} с  ${(q.size / 1e6).toFixed(2).padStart(5)} МБ  ${q.url.replace(/^https?:\/\/[^/]+\/[^/]+\//, '')}${q.worker ? '  (поток)' : ''}`);
      }
    }
  }
}
