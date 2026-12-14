import * as THREE from 'three';

// Периодическое поле плотности из шести слоёв шума. Считаем при первом
// обращении, в небе остаются две выборки, у клубов пыли одна.
let density: Uint8Array<ArrayBuffer> | undefined;
const N = 256;
function field() {
  if (density) return density;
  const data = new Float32Array(N * N);
  let seed = 134245, sum = 0;
  const ease = (x: number) => x * x * (3 - 2 * x);
  for (let layer = 0; layer < 6; layer++) {
    const w = 4 << layer, weight = .62 ** layer;
    sum += weight;
    const grid = Float32Array.from({ length: w * w }, () => (seed = seed * 16807 % 2147483647) / 2147483647);
    for (let y = 0; y < N; y++) {
      const fy = y * w / N, row = Math.floor(fy);
      const v = ease(fy - row), r = w * row, s = w * ((row + 1) % w);
      for (let x = 0; x < N; x++) {
        const fx = x * w / N, i = Math.floor(fx), j = (i + 1) % w, u = ease(fx - i);
        const a = grid[r + i] * (1 - u) + grid[r + j] * u;
        const b = grid[s + i] * (1 - u) + grid[s + j] * u;
        data[y * N + x] += (a + (b - a) * v) * weight;
      }
    }
  }
  return density = Uint8Array.from(data, x => Math.max(0, Math.min(255, 128 + (x / sum - .5) * 452)));
}

let sky: THREE.DataTexture | undefined;
export function clouds() {
  if (sky) return sky;
  sky = new THREE.DataTexture(field(), N, N, THREE.RedFormat);
  sky.wrapS = sky.wrapT = THREE.RepeatWrapping;
  sky.generateMipmaps = true;
  sky.magFilter = THREE.LinearFilter;
  sky.minFilter = THREE.LinearMipmapLinearFilter;
  sky.needsUpdate = true;
  return sky;
}

let smoke: THREE.DataTexture | undefined;
export function dustMap() {
  if (smoke) return smoke;
  const data = new Uint8Array(4 * N * N);
  const noise = field();
  for (let i = 0; i < N * N; i++) {
    const d = Math.hypot(i % N - N / 2, Math.floor(i / N) - N / 2) / (N * .5);
    const f = noise[i] / 255, detail = noise[(i * 3) % (N * N)] / 255;
    const shade = 173 + f * 82;
    data[4*i] = data[4*i+1] = data[4*i+2] = shade;
    data[4*i+3] = 255 * (1 - THREE.MathUtils.smoothstep(d, .07, .99)) *
      THREE.MathUtils.smoothstep(.03 + d * .26, .85, f * .76 + detail * .24);
  }
  smoke = new THREE.DataTexture(data, N, N);
  smoke.generateMipmaps = true;
  smoke.minFilter = THREE.LinearMipmapLinearFilter;
  smoke.magFilter = THREE.LinearFilter;
  smoke.needsUpdate = true;
  return smoke;
}
