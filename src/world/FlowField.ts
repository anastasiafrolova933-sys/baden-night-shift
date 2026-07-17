import * as THREE from 'three';
import { CONFIG } from '../core/config';
import type { Level } from './Level';

// Поиск пути «полем направлений»: сетка 0.5 м на всю арену, BFS от игрока
// раз в ~0.3 с. Каждая клетка знает направление шага к игроку — все зомби
// читают его за O(1) и огибают здание, руины и деревья, а не трутся о стены.
const CELL = 0.5;
const HALF = CONFIG.arena.half;
const N = Math.floor((HALF * 2) / CELL);

export class FlowField {
  private blocked: Uint8Array;
  private dirX: Int8Array;
  private dirZ: Int8Array;
  private dist: Int32Array;
  private queue: Int32Array;
  private cooldown = 0;
  private lastTarget = new THREE.Vector3(1e9, 0, 1e9);

  constructor(level: Level) {
    this.blocked = new Uint8Array(N * N);
    this.dirX = new Int8Array(N * N);
    this.dirZ = new Int8Array(N * N);
    this.dist = new Int32Array(N * N);
    this.queue = new Int32Array(N * N);

    // растеризуем статические препятствия с запасом на радиус зомби
    const colliders = level.walkColliders();
    for (let iz = 0; iz < N; iz++) {
      for (let ix = 0; ix < N; ix++) {
        const x = -HALF + (ix + 0.5) * CELL;
        const z = -HALF + (iz + 0.5) * CELL;
        let b = 0;
        for (const c of colliders) {
          if (x > c.minX - 0.45 && x < c.maxX + 0.45 && z > c.minZ - 0.45 && z < c.maxZ + 0.45) {
            b = 1;
            break;
          }
        }
        this.blocked[iz * N + ix] = b;
      }
    }
  }

  /** Пересчёт поля (внутри троттлинг по времени и сдвигу цели). */
  update(dt: number, target: THREE.Vector3): void {
    this.cooldown -= dt;
    const moved = this.lastTarget.distanceToSquared(target) > 1;
    if (this.cooldown > 0 && !moved) return;
    if (this.cooldown > 0 && moved && this.cooldown > 0.1) return; // не чаще 10 Гц даже при беге
    this.cooldown = 0.3;
    this.lastTarget.copy(target);
    this.compute(target.x, target.z);
  }

  /** Направление шага к игроку из точки мира; null — решаем локально. */
  direction(x: number, z: number, out: THREE.Vector3): THREE.Vector3 | null {
    const i = this.cellOf(z) * N + this.cellOf(x);
    if (this.blocked[i] || this.dist[i] === -1) return null;
    const dx = this.dirX[i];
    const dz = this.dirZ[i];
    if (dx === 0 && dz === 0) return null; // клетка игрока
    return out.set(dx, 0, dz).normalize();
  }

  private cellOf(v: number): number {
    return Math.min(N - 1, Math.max(0, Math.floor((v + HALF) / CELL)));
  }

  private compute(tx: number, tz: number): void {
    this.dist.fill(-1);
    let sx = this.cellOf(tx);
    let sz = this.cellOf(tz);
    // игрок на препятствии (ящик, лестница) — берём ближайшую свободную клетку
    if (this.blocked[sz * N + sx]) {
      outer: for (let r = 1; r < 10; r++) {
        for (let dz = -r; dz <= r; dz++) {
          for (let dx = -r; dx <= r; dx++) {
            const nx = sx + dx;
            const nz = sz + dz;
            if (nx < 0 || nz < 0 || nx >= N || nz >= N) continue;
            if (!this.blocked[nz * N + nx]) {
              sx = nx;
              sz = nz;
              break outer;
            }
          }
        }
      }
    }

    let head = 0;
    let tail = 0;
    const start = sz * N + sx;
    this.dist[start] = 0;
    this.dirX[start] = 0;
    this.dirZ[start] = 0;
    this.queue[tail++] = start;

    while (head < tail) {
      const cur = this.queue[head++];
      const cx = cur % N;
      const cz = (cur / N) | 0;
      for (let dz = -1; dz <= 1; dz++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (dx === 0 && dz === 0) continue;
          const nx = cx + dx;
          const nz = cz + dz;
          if (nx < 0 || nz < 0 || nx >= N || nz >= N) continue;
          const ni = nz * N + nx;
          if (this.dist[ni] !== -1 || this.blocked[ni]) continue;
          // диагональ не срезает угол препятствия
          if (dx !== 0 && dz !== 0 && (this.blocked[cz * N + nx] || this.blocked[nz * N + cx])) continue;
          this.dist[ni] = this.dist[cur] + 1;
          this.dirX[ni] = -dx; // шаг обратно — к игроку
          this.dirZ[ni] = -dz;
          this.queue[tail++] = ni;
        }
      }
    }
  }
}
