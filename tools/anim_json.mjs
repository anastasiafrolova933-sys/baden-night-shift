// Анимации Mixamo: FBX → компактный JSON (с 06.12.2026). Тот же FBXLoader, что и в игре,
// но заранее: клип сохраняется как есть (AnimationClip.toJSON), числа округлены до 5 знаков
// (поворот — до ~0,001°), рядом — высота таза скелета анимации (hipH, как считал ModelLoader).
// GitHub Pages отдаёт JSON сжатым: 13 клипов ≈ 0,26 МБ вместо 6 МБ FBX, разбор — доли мс.
//
//   node tools/anim_json.mjs                 — все клипы-FBX из public/models → *.json рядом
//   node tools/anim_json.mjs rifle_idle …    — только указанные
//
// FBX клипов остаются в public/models: игра их больше не качает, но они — исходники для
// пересборки, а старая вкладка, открытая до обновления сайта, ещё просит именно FBX.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as THREE from 'three';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = path.join(root, 'public', 'models');
const outDir = srcDir;
// клипы — FBX без меша (модели героев и зомби пропускаем: в них есть Geometry)
const isClip = (f) => f.endsWith('.fbx') && !fs.readFileSync(path.join(srcDir, f)).includes('Geometry');
const names = process.argv.slice(2).length
  ? process.argv.slice(2)
  : fs.readdirSync(srcDir).filter(isClip).map((f) => f.slice(0, -4));

/** Как findHips в ModelLoader: среди дублей — кость с наибольшей высотой. */
function findHips(rootObj) {
  let best = null;
  rootObj.traverse((o) => {
    if (o.name !== 'mixamorigHips') return;
    if (!best || Math.abs(o.position.y) > Math.abs(best.position.y)) best = o;
  });
  return best;
}
/** Как hipsHeight в ModelLoader (в файле анимации меша нет — это просто высота таза). */
function hipsHeight(rootObj, hips) {
  rootObj.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(rootObj);
  if (box.isEmpty() || !hips.parent) return hips.position.y;
  const feet = hips.parent.worldToLocal(new THREE.Vector3(0, box.min.y, 0));
  return hips.position.y - feet.y;
}
const round = (_k, v) => (typeof v === 'number' && !Number.isInteger(v) ? +v.toFixed(5) : v);
/**
 * Постоянный uuid клипа — от имени файла (FBXLoader даёт случайный, и каждая пересборка
 * меняла бы все 13 файлов). Он нужен: AnimationMixer хранит действия по clip.uuid,
 * а AnimationClip.parse берёт его из JSON. Имена клипов разные — uuid тоже.
 */
function stableUuid(name) {
  const h = createHash('sha1').update(`baden-clip:${name}`).digest('hex');
  const variant = ((parseInt(h[16], 16) & 3) | 8).toString(16); // RFC 4122
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-5${h.slice(13, 16)}-${variant}${h.slice(17, 20)}-${h.slice(20, 32)}`;
}

const loader = new FBXLoader();
let from = 0;
let to = 0;
for (const name of names) {
  const buf = fs.readFileSync(path.join(srcDir, `${name}.fbx`));
  const fbx = loader.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength), '');
  const clip = fbx.animations?.[0];
  if (!clip) { console.warn(`${name}: в файле нет анимации`); continue; }
  clip.uuid = stableUuid(name);
  const hips = findHips(fbx);
  const json = {
    format: 'baden-clip-1',
    source: `${name}.fbx`,
    hipH: hips ? hipsHeight(fbx, hips) : null,
    clip: THREE.AnimationClip.toJSON(clip),
  };
  const text = JSON.stringify(json, round);
  fs.writeFileSync(path.join(outDir, `${name}.json`), text);
  from += buf.length;
  to += text.length;
  console.log(`${name}: ${clip.tracks.length} треков, ${clip.duration.toFixed(2)} с, таз ${json.hipH?.toFixed(2)} → ${Math.round(text.length / 1024)} КБ`);
}
console.log(`итого: ${Math.round(from / 1024)} КБ FBX → ${Math.round(to / 1024)} КБ JSON (до сжатия при отдаче)`);
