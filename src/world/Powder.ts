import * as THREE from 'three';
import type { P2 } from './Kit';

// Бесшовный микрорельеф свежего снега. Следы ставит Footsteps по ходу движения.
// Одна и та же карта высот задаёт затенение мелких впадин и направление нормалей.
let maps: { map: THREE.DataTexture; normalMap: THREE.DataTexture } | undefined;
export function powderMaps() {
  if (maps) return maps;
  const n = 512, size = n * n;
  let seed = 539;
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const height = new Float32Array(size);
  const smooth = (t: number) => t * t * (3 - 2 * t);
  // Снежная рябь шире поперёк ветра. Последние две октавы — зерно наста.
  for (const [w, h, k] of [[4, 8, 1.4], [8, 16, .79], [23, 36, .44], [58, 64, .21], [125, 128, .125], [256, 256, .074]]) {
    const grid = Float32Array.from({ length: w * h }, () => random() - .5);
    for (let y = 0; y < n; y++) {
      const row = y * h / n, j = Math.floor(row), v = smooth(row - j);
      const a = j * w, b = ((j + 1) % h) * w;
      const wind = w + .017 * w * Math.sin(row * Math.PI * 4 / h);
      for (let x = 0; x < n; x++) {
        const col = x * w / n + wind, i = Math.floor(col), u = smooth(col - i);
        const l = i % w, r = (l + 1) % w;
        height[y * n + x] += k * ((1 - v) * ((1 - u) * grid[a+l] + u * grid[a+r])
          + v * ((1 - u) * grid[b+l] + u * grid[b+r]));
      }
    }
  }
  const albedo = new Uint8ClampedArray(size * 4), normal = new Uint8ClampedArray(size * 4);
  for (let i = 0; i < size; i++) {
    const x = i % n, y = i - x, idx = i * 4;
    const dx = (height[y + (x + n - 1) % n] - height[y + (x + 1) % n]) * 1.55 + (random() - .5) * .28;
    const dy = (height[(i + size - n) % size] - height[(i + n) % size]) * 1.55 + (random() - .5) * .28;
    const f = 127 / Math.sqrt(1 + dx * dx + dy * dy);
    const c = 117 + 13 * height[i] + (random() - .5) * 32;
    albedo[idx] = c; albedo[idx+1] = c; albedo[idx+2] = c + 2; albedo[idx+3] = 255;
    normal[idx] = 128 + dx * f; normal[idx+1] = 128 + dy * f; normal[idx+2] = 128 + f; normal[idx+3] = 255;
  }
  const tile = (a: Uint8ClampedArray<ArrayBuffer>) => {
    const map = new THREE.DataTexture(new Uint8Array(a.buffer), n, n);
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.generateMipmaps = true;
    map.magFilter = THREE.LinearFilter;
    map.minFilter = THREE.LinearMipmapLinearFilter;
    map.anisotropy = 4;
    map.needsUpdate = true;
    return map;
  };
  return maps = { map: tile(albedo), normalMap: tile(normal) };
}

// Тонкий неравномерный валик вдоль очищенной дорожки. Поперечный профиль
// опускается под основание с обеих сторон, чтобы у плитки не было щели.
export function windrow(points: P2[], y: number, flank: number, scale = 1, drop = 0) {
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  const profile = [[-.31, -.04], [-.165, .023], [-.062, .069], [.051, .104], [.18, .088], [.36, .043], [.65, -.24]];
  const cols = profile.length;
  let offset = 0;
  for (let i = 1; i < points.length; i++) {
    const [x0,z0] = points[i-1], [x1,z1] = points[i];
    const len = Math.hypot(x1-x0,z1-z0);
    if (len < .01) continue;
    const tx = (x1-x0)/len, tz = (z1-z0)/len;
    const count = Math.ceil(len / .19);
    for (let step = 0; step <= count; step++) {
      const l = step / count * len, x = x0+tx*l, z = z0+tz*l;
      if (i > 1 && !step) continue;
      const s = offset + l, wave = Math.sin(s * 2.93 + z) + .42 * Math.sin(9.46 * s + x);
      const base = pos.length/3;
      for (let j = 0; j < cols; j++) {
        const [dist, height] = profile[j];
        const radius = scale * (dist * (1 + .26 * wave) + .061 * wave + .018 * Math.sin(15*s+j));
        const px = x - tz * flank * radius, pz = z + tx * flank * radius;
        const ridge = y + scale * (height * (1 + .28 * wave + .21 * Math.cos(s + 1.7 * x)) + .014 * Math.cos(18*s+j));
        pos.push(px, ridge - (j === cols - 1 ? drop : 0), pz);
        uv.push(px/1.94,pz/1.94);
        if (!base || !j) continue;
        const d = base+j, c = d-1, a = c-cols, b = d-cols;
        if (flank > 0) idx.push(a,b,c, c,b,d);
        else idx.push(a,c,b, c,d,b);
      }
    }
    offset += len;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
