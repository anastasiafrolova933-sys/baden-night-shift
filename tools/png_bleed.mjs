// PNG с прозрачностью, ужатый лучше, чем умеет GDI+ (с 06.12.2026; только node:fs и node:zlib).
//
//   node tools/png_bleed.mjs <in.rgba> <ширина> <высота> <out.png>
//
// in.rgba — сырые пиксели RGBA (их пишет tools/tex_jpeg.ps1 -Raw после уменьшения).
// 1) «Протечка» цвета: у полностью прозрачных пикселей (a = 0) цвет берётся от ближайшего
//    непрозрачного соседа (до 16 пикселей), дальше — средний цвет. Прозрачность не меняется,
//    а на краях при фильтрации текстуры нет тёмной каймы; однородные поля сжимаются в разы.
// 2) Фильтр строки PNG — лучший из пяти по сумме модулей, zlib уровень 9.
import fs from 'node:fs';
import zlib from 'node:zlib';

const [, , inFile, wArg, hArg, outFile] = process.argv;
const W = +wArg;
const H = +hArg;
const px = fs.readFileSync(inFile);
if (px.length !== W * H * 4) throw new Error(`размер ${px.length} ≠ ${W}×${H}×4`);

// ── протечка цвета в прозрачные пиксели (BFS от непрозрачных) ─────────────────────────
const N = W * H;
const dist = new Int32Array(N).fill(-1);
const queue = new Int32Array(N);
let qh = 0;
let qt = 0;
let sr = 0, sg = 0, sb = 0, sn = 0;
for (let i = 0; i < N; i++) {
  if (px[i * 4 + 3] > 0) {
    dist[i] = 0;
    queue[qt++] = i;
    sr += px[i * 4]; sg += px[i * 4 + 1]; sb += px[i * 4 + 2]; sn++;
  }
}
const MAXD = 16;
while (qh < qt) {
  const i = queue[qh++];
  if (dist[i] >= MAXD) continue;
  const x = i % W;
  const y = (i / W) | 0;
  const nb = [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, y > 0 ? i - W : -1, y < H - 1 ? i + W : -1];
  for (const j of nb) {
    if (j < 0 || dist[j] >= 0) continue;
    dist[j] = dist[i] + 1;
    px[j * 4] = px[i * 4];
    px[j * 4 + 1] = px[i * 4 + 1];
    px[j * 4 + 2] = px[i * 4 + 2];
    queue[qt++] = j;
  }
}
const avg = sn ? [sr / sn, sg / sn, sb / sn].map(Math.round) : [0, 0, 0];
let flat = 0;
for (let i = 0; i < N; i++) {
  if (dist[i] >= 0) continue;
  px[i * 4] = avg[0]; px[i * 4 + 1] = avg[1]; px[i * 4 + 2] = avg[2];
  flat++;
}

// ── кодирование PNG ───────────────────────────────────────────────────────────────────
const BPP = 4;
const stride = W * BPP;
const raw = Buffer.alloc((stride + 1) * H);
const cand = [0, 1, 2, 3, 4].map(() => Buffer.alloc(stride));
const paeth = (a, b, c) => {
  const p = a + b - c;
  const pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
  return pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
};
for (let y = 0; y < H; y++) {
  const row = px.subarray(y * stride, (y + 1) * stride);
  const prev = y > 0 ? px.subarray((y - 1) * stride, y * stride) : null;
  let best = 0;
  let bestSum = Infinity;
  for (let f = 0; f < 5; f++) {
    const out = cand[f];
    let sum = 0;
    for (let i = 0; i < stride; i++) {
      const a = i >= BPP ? row[i - BPP] : 0;
      const b = prev ? prev[i] : 0;
      const c = prev && i >= BPP ? prev[i - BPP] : 0;
      const pred = f === 0 ? 0 : f === 1 ? a : f === 2 ? b : f === 3 ? (a + b) >> 1 : paeth(a, b, c);
      const v = (row[i] - pred) & 0xff;
      out[i] = v;
      sum += v < 128 ? v : 256 - v;
    }
    if (sum < bestSum) { bestSum = sum; best = f; }
  }
  raw[y * (stride + 1)] = best;
  cand[best].copy(raw, y * (stride + 1) + 1);
}

const CRC = new Int32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c;
});
const crc32 = (buf) => {
  let c = -1;
  for (let i = 0; i < buf.length; i++) c = CRC[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ -1) >>> 0;
};
const chunk = (type, data) => {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type, 'latin1'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
};
const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(W, 0);
ihdr.writeUInt32BE(H, 4);
ihdr[8] = 8;  // бит на канал
ihdr[9] = 6;  // RGBA
const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk('IHDR', ihdr),
  chunk('IDAT', zlib.deflateSync(raw, { level: 9, memLevel: 9 })),
  chunk('IEND', Buffer.alloc(0)),
]);
fs.writeFileSync(outFile, png);
console.log(`${outFile.split(/[\\/]/).pop()}: ${W}×${H}, прозрачных с протечкой ${qt - sn}, залито средним ${flat}, ${Math.round(png.length / 1024)} КБ`);
