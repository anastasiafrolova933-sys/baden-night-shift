// Ужатие бинарных FBX без потерь в анимации (с 06.12.2026): ничего не скачивает,
// работает только на node:fs и node:zlib.
//
//   node tools/fbx_slim.mjs <in.fbx> <out.fbx> [--deflate] [--extract <dir>] [--replace <dir>]
//
//   --deflate        несжатые массивы (ключи анимации, геометрия) → zlib (encoding 1).
//                    FBXLoader распаковывает их сам (fflate.unzlibSync), данные те же бит в бит.
//   --extract <dir>  выложить встроенные картинки (Video/Content) в папку как есть.
//   --replace <dir>  встроить вместо картинки файл <dir>/<имя без расширения>.jpg (или .png —
//                    где нужна прозрачность), если он есть; расширение в именах файла внутри FBX
//                    меняется под новый файл (по нему FBXLoader задаёт тип Blob).
//
// Формат: узел = endOffset, numProperties, propertyListLen (u64 с версии 7500, иначе u32),
// nameLen (u8), имя, свойства, вложенные узлы, нулевая запись. Смещения абсолютные —
// поэтому файл собирается заново с пересчётом всех endOffset; хвост (футер) — с новым выравниванием.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const args = process.argv.slice(2);
const [inFile, outFile] = args;
const flag = (name) => args.includes(name);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : null; };
if (!inFile || !outFile) {
  console.error('node tools/fbx_slim.mjs <in.fbx> <out.fbx> [--deflate] [--extract dir] [--replace dir]');
  process.exit(1);
}

const buf = fs.readFileSync(inFile);
if (!buf.toString('latin1', 0, 18).startsWith('Kaydara FBX Binary')) throw new Error('не бинарный FBX');
const version = buf.readUInt32LE(23);
const wide = version >= 7500;
const HDR = wide ? 25 : 13; // endOffset + numProperties + propertyListLen + nameLen

const rd = (off) => (wide ? Number(buf.readBigUInt64LE(off)) : buf.readUInt32LE(off));

/** Свойства узла: [{ t, bytes }] — bytes без символа типа. */
function readProps(p, n) {
  const props = [];
  for (let i = 0; i < n; i++) {
    const t = String.fromCharCode(buf[p]);
    p++;
    let len;
    if ('YCIFDL'.includes(t)) len = { Y: 2, C: 1, I: 4, F: 4, D: 8, L: 8 }[t];
    else if (t === 'S' || t === 'R') len = 4 + buf.readUInt32LE(p);
    else if ('fdlibc'.includes(t)) len = 12 + buf.readUInt32LE(p + 8);
    else throw new Error(`неизвестный тип свойства ${t} @${p}`);
    props.push({ t, bytes: buf.subarray(p, p + len) });
    p += len;
  }
  return props;
}

function readNode(off) {
  const end = rd(off);
  if (end === 0) return null;
  const nProps = rd(off + (wide ? 8 : 4));
  const propLen = rd(off + (wide ? 16 : 8));
  const nameLen = buf.readUInt8(off + HDR - 1);
  const name = buf.toString('latin1', off + HDR, off + HDR + nameLen);
  const props = readProps(off + HDR + nameLen, nProps);
  const children = [];
  let c = off + HDR + nameLen + propLen;
  while (c < end) {
    const ch = readNode(c);
    if (!ch) break;
    children.push(ch);
    c = ch.end;
  }
  return { name, props, children, tail: buf.subarray(c, end), end };
}

const nodes = [];
let off = 27;
for (;;) {
  const n = readNode(off);
  if (!n) break;
  nodes.push(n);
  off = n.end;
}
const footer = buf.subarray(off);

const str = (p) => p.bytes.subarray(4).toString('utf8');
const setStr = (p, s) => {
  const b = Buffer.from(s, 'utf8');
  const out = Buffer.alloc(4 + b.length);
  out.writeUInt32LE(b.length, 0);
  b.copy(out, 4);
  p.bytes = out;
};

// ── встроенные картинки ──────────────────────────────────────────────────────────────
const objects = nodes.find((n) => n.name === 'Objects');
const extractDir = opt('--extract');
const replaceDir = opt('--replace');
const renamed = new Map(); // старое имя файла → новое
for (const v of objects?.children ?? []) {
  if (v.name !== 'Video') continue;
  const content = v.children.find((c) => c.name === 'Content');
  const raw = content?.props[0];
  const fnNode = v.children.find((c) => c.name === 'RelativeFilename') ?? v.children.find((c) => c.name === 'Filename');
  const fn = fnNode ? str(fnNode.props[0]) : '';
  const base = path.basename(fn.replace(/\\/g, '/'));
  if (!raw || raw.t !== 'R' || raw.bytes.length <= 4) continue;
  if (extractDir) {
    fs.mkdirSync(extractDir, { recursive: true });
    fs.writeFileSync(path.join(extractDir, base), raw.bytes.subarray(4));
    console.log(`извлечено ${base} (${Math.round((raw.bytes.length - 4) / 1024)} КБ)`);
  }
  if (replaceDir) {
    // замена: <имя>.jpg, а если нужна прозрачность — <имя>.png
    const stem = base.replace(/\.[^.]+$/, '');
    const file = ['.jpg', '.png'].map((e) => path.join(replaceDir, stem + e)).find((f) => fs.existsSync(f));
    if (!file) continue;
    const data = fs.readFileSync(file);
    const out = Buffer.alloc(4 + data.length);
    out.writeUInt32LE(data.length, 0);
    data.copy(out, 4);
    console.log(`${base}: ${Math.round((raw.bytes.length - 4) / 1024)} КБ → ${path.basename(file)} ${Math.round(data.length / 1024)} КБ`);
    raw.bytes = out;
    if (path.basename(file) !== base) renamed.set(base, path.basename(file));
  }
}
// имена файлов в Video/Texture (и в Properties70 → Path): расширение по содержимому
if (renamed.size) {
  const fix = (p) => {
    if (p.t !== 'S') return;
    const s = str(p);
    for (const [from, to] of renamed) if (s.endsWith(from)) setStr(p, s.slice(0, s.length - from.length) + to);
  };
  const walk = (n) => { n.props.forEach(fix); n.children.forEach(walk); };
  for (const o of objects.children) if (o.name === 'Video' || o.name === 'Texture') walk(o);
}

// ── сжатие массивов ──────────────────────────────────────────────────────────────────
let packedFrom = 0;
let packedTo = 0;
if (flag('--deflate')) {
  const walk = (n) => {
    for (const p of n.props) {
      if (!'fdlibc'.includes(p.t)) continue;
      const enc = p.bytes.readUInt32LE(4);
      const data = p.bytes.subarray(12);
      if (enc !== 0 || data.length < 256) continue;
      const z = zlib.deflateSync(data, { level: 9 });
      if (z.length > data.length * 0.9) continue;
      const out = Buffer.alloc(12 + z.length);
      out.writeUInt32LE(p.bytes.readUInt32LE(0), 0); // число элементов
      out.writeUInt32LE(1, 4);                        // encoding: zlib
      out.writeUInt32LE(z.length, 8);
      z.copy(out, 12);
      packedFrom += data.length;
      packedTo += z.length;
      p.bytes = out;
    }
    n.children.forEach(walk);
  };
  nodes.forEach(walk);
}

// ── сборка ───────────────────────────────────────────────────────────────────────────
const propsLen = (n) => n.props.reduce((s, p) => s + 1 + p.bytes.length, 0);
const sizeOf = (n) => HDR + n.name.length + propsLen(n) + n.children.reduce((s, c) => s + sizeOf(c), 0) + n.tail.length;
const total = 27 + nodes.reduce((s, n) => s + sizeOf(n), 0) + footer.length + 16;
const out = Buffer.alloc(total);
buf.copy(out, 0, 0, 27);
let w = 27;
const wr = (v) => {
  if (wide) out.writeBigUInt64LE(BigInt(v), w), (w += 8);
  else out.writeUInt32LE(v, w), (w += 4);
};
function writeNode(n) {
  const end = w + sizeOf(n);
  wr(end);
  wr(n.props.length);
  wr(propsLen(n));
  out.writeUInt8(n.name.length, w++);
  w += out.write(n.name, w, 'latin1');
  for (const p of n.props) {
    out.write(p.t, w++, 'latin1');
    p.bytes.copy(out, w);
    w += p.bytes.length;
  }
  n.children.forEach(writeNode);
  n.tail.copy(out, w);
  w += n.tail.length;
  if (w !== end) throw new Error(`сбой смещений в ${n.name}`);
}
nodes.forEach(writeNode);

// футер (как пишет FBX SDK у Mixamo): нулевая запись + id (16) + нули до границы 16 байт
// и ещё 4 нуля + версия + 120 нулей + магия (16) [+ иногда байт 0a]. Нули — по новому смещению.
const lead = HDR + 16;
let z = lead;
while (z < footer.length && footer[z] === 0) z++;
const zeros = ((16 - ((w + lead) % 16)) % 16) + 4;
const footerOut = z < footer.length
  ? Buffer.concat([footer.subarray(0, lead), Buffer.alloc(zeros), footer.subarray(z)])
  : footer;
footerOut.copy(out, w);
w += footerOut.length;
fs.writeFileSync(outFile, out.subarray(0, w));

const kb = (b) => `${(b / 1024).toFixed(0)} КБ`;
if (packedFrom) console.log(`массивы: ${kb(packedFrom)} → ${kb(packedTo)}`);
console.log(`${path.basename(inFile)}: ${kb(buf.length)} → ${kb(w)}`);
