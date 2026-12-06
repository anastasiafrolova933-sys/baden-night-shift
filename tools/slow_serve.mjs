// Раздача папки «как через мобильную сеть» (с 06.12.2026): ОДИН общий канал на все запросы,
// как у телефона, плюс задержка ответа. Для честного замера загрузки, когда файлы качают
// и страница, и фоновый поток (Worker, src/core/Prefetch.ts): сетевая эмуляция DevTools
// даёт каждому свой отдельный канал. С ним — load_cdp.mjs с MBIT=0 (без эмуляции DevTools).
//
//   node tools/slow_serve.mjs <папка> [порт, по умолчанию 8932]
//   переменные: MBIT (скорость канала, Мбит/с, 12), RTT (задержка ответа, мс, 70)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.argv[2] ?? 'dist');
const port = +(process.argv[3] ?? 8932);
const rate = (+(process.env.MBIT ?? 12) * 1e6) / 8 / 1000; // байт в мс
const rtt = +(process.env.RTT ?? 70);
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml',
  '.webp': 'image/webp', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.wasm': 'application/wasm',
};
const CHUNK = 16384;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let linkFree = 0; // когда общий канал освободится (performance.now, мс)

http.createServer(async (req, res) => {
  let file = path.join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!file.startsWith(root)) { res.writeHead(403).end(); return; }
  try { if (fs.statSync(file).isDirectory()) file = path.join(file, 'index.html'); } catch { /* ниже 404 */ }
  let data;
  try { data = fs.readFileSync(file); } catch { res.writeHead(404).end(); return; }
  await sleep(rtt);
  res.writeHead(200, {
    'Content-Type': TYPES[path.extname(file).toLowerCase()] ?? 'application/octet-stream',
    'Content-Length': data.length,
    'Cache-Control': 'no-store',
  });
  // каждый кусок занимает канал на своё время; параллельные ответы встают в общую очередь
  for (let at = 0; at < data.length; at += CHUNK) {
    const n = Math.min(CHUNK, data.length - at);
    const now = performance.now();
    linkFree = Math.max(now, linkFree) + n / rate;
    if (linkFree - now > 1) await sleep(linkFree - now);
    if (!res.write(data.subarray(at, at + n))) await new Promise((r) => res.once('drain', r));
  }
  res.end();
}).listen(port, '127.0.0.1', () => console.log(`slow_serve: ${root} → http://127.0.0.1:${port}/ · ${process.env.MBIT ?? 12} Мбит/с, ${rtt} мс`));
