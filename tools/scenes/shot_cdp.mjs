// Снимки сцен игры через headless Edge по CDP — для проверки картинки, когда окно
// браузера маленькое или Playwright недоступен. Свой временный профиль, браузер
// пользователя не трогается; по окончании Edge закрывается командой Browser.close.
//
//   npm run dev                      (игра на http://localhost:5173)
//   node tools/shot.mjs http://localhost:5173/?debug=1 tools/scenes.example.json shots [1280] [720]
//
// scenes.json — массив { name, js, wait }: js — текст async-функции, выполняется на
// странице (window.__game доступен с ?debug=1), wait — пауза перед снимком, мс.
// Путь к браузеру можно задать переменной BROWSER.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';

const [, , url, scenesFile, outDir = 'shots', w = '1280', h = '720'] = process.argv;
if (!url || !scenesFile) {
  console.error('usage: node tools/shot.mjs <url> <scenes.json> [outDir] [width] [height]');
  process.exit(1);
}
const PORT = 9347;
const BROWSER = process.env.BROWSER ?? 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const cdp = (p) => fetch(`http://127.0.0.1:${PORT}${p}`).then((r) => r.json());

async function ensureBrowser() {
  try { return await cdp('/json/version'); } catch { /* не запущен */ }
  const profile = path.join(os.tmpdir(), 'baden-shot-profile-arms');
  spawn(BROWSER, [
    '--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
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
    if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') errors.push(`${m.params.entry.text} ${m.params.entry.url ?? ''}`);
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

const version = await ensureBrowser();
const page = (await cdp('/json/list')).find((t) => t.type === 'page');
const c = connect(page.webSocketDebuggerUrl);
await c.ready;
await c.send('Runtime.enable');
await c.send('Log.enable');
await c.send('Page.enable');
await c.send('Emulation.setDeviceMetricsOverride', { width: +w, height: +h, deviceScaleFactor: 1, mobile: false });
await c.send('Page.navigate', { url });
await sleep(1500);
// игра создаётся после запуска фонового потока загрузки (main.ts, с 06.12.2026) — дождаться
for (let i = 0; i < 80; i++) {
  const r = await c.send('Runtime.evaluate', { expression: '!!window.__game', returnByValue: true });
  if (r.result?.result?.value) break;
  await sleep(250);
}

const scenes = JSON.parse(fs.readFileSync(scenesFile, 'utf8'));
fs.mkdirSync(outDir, { recursive: true });
for (const s of scenes) {
  const r = await c.send('Runtime.evaluate', { expression: `(${s.js})()`, awaitPromise: true, returnByValue: true });
  const info = r.result?.exceptionDetails ? { error: r.result.exceptionDetails.exception?.description } : r.result?.result?.value;
  await sleep(s.wait ?? 1200);
  const shot = await c.send('Page.captureScreenshot', { format: 'jpeg', quality: 86 });
  const file = path.join(outDir, `${s.name}.jpg`);
  fs.writeFileSync(file, Buffer.from(shot.result.data, 'base64'));
  console.log(s.name, '→', file, JSON.stringify(info));
}
console.log('ошибки консоли:', c.errors.length ? `\n  ${c.errors.join('\n  ')}` : 'нет');
c.ws.close();

// закрыть браузер штатно (не убивая процессы по имени)
const b = connect(version.webSocketDebuggerUrl);
await b.ready;
await b.send('Browser.close');
b.ws.close();
