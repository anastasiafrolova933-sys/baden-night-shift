import * as THREE from 'three';
import type { Level } from './Level';

// Поиск пути «полем направлений»: сетка 0,5 м на всю арену (вместе с задворками
// за корпусом), BFS от игрока раз в ~0,3 с. Каждая клетка знает направление шага
// к игроку — все зомби читают его за O(1).
//
// Сетка учитывает высоту: у клетки есть «пол» (верх самого высокого коллайдера под
// ней — земля 0, ступени, терраса 1,05, пол здания 1,05). Переход между соседними
// клетками разрешён, только если перепад ≤ шага (0,3 м) — так зомби поднимаются по
// лестнице на террасу и заходят в здание, но не «влезают» на террасу сбоку.
// Препятствие — коллайдер выше пола клетки больше чем на шаг и не выше головы.
const CELL = 0.5;
const STEP = 0.31;   // ступень 0,21 — проходима, бортик бассейна 0,26 — тоже
const CLEAR = 1.7;   // высота свободного пространства над полом
const R = 0.45;      // радиус зомби с запасом

interface AABBLike { minX: number; maxX: number; minY: number; maxY: number; minZ: number; maxZ: number; }

export class FlowField {
  private readonly nx: number;
  private readonly nz: number;
  private readonly x0: number;
  private readonly z0: number;
  private floor: Float32Array;
  private blocked: Uint8Array;
  private dirX: Int8Array;
  private dirZ: Int8Array;
  private dist: Int32Array;
  private queue: Int32Array;
  private cooldown = 0;
  private lastTarget = new THREE.Vector3(1e9, 0, 1e9);

  constructor(level: Level) {
    const b = level.bounds;
    this.x0 = b.minX;
    this.z0 = b.minZ;
    this.nx = Math.ceil((b.maxX - b.minX) / CELL);
    this.nz = Math.ceil((b.maxZ - b.minZ) / CELL);
    const n = this.nx * this.nz;
    this.floor = new Float32Array(n);
    this.blocked = new Uint8Array(n);
    this.dirX = new Int8Array(n);
    this.dirZ = new Int8Array(n);
    this.dist = new Int32Array(n);
    this.queue = new Int32Array(n);

    const cols = level.allColliders();
    // корзины 4 × 4 м: клетка проверяет только коллайдеры рядом (арена ~100 м, коллайдеров ~1500)
    const BK = 4;
    const bnx = Math.ceil((this.nx * CELL) / BK);
    const bnz = Math.ceil((this.nz * CELL) / BK);
    const buckets: AABBLike[][] = Array.from({ length: bnx * bnz }, () => []);
    for (const c of cols) {
      const bx0 = Math.max(0, Math.floor((c.minX - R - this.x0) / BK));
      const bx1 = Math.min(bnx - 1, Math.floor((c.maxX + R - this.x0) / BK));
      const bz0 = Math.max(0, Math.floor((c.minZ - R - this.z0) / BK));
      const bz1 = Math.min(bnz - 1, Math.floor((c.maxZ + R - this.z0) / BK));
      for (let bz = bz0; bz <= bz1; bz++) for (let bx = bx0; bx <= bx1; bx++) buckets[bz * bnx + bx].push(c);
    }
    const near = (x: number, z: number): AABBLike[] =>
      buckets[Math.min(bnz - 1, Math.floor((z - this.z0) / BK)) * bnx + Math.min(bnx - 1, Math.floor((x - this.x0) / BK))];
    // 1) пол клетки — «стопка» от земли: верх коллайдеров, на которые можно встать
    //    (низ не выше текущего пола + шаг). Навесы — притолоки дверей, верх башни над
    //    проёмом — не в счёт, иначе порог получал «пол» на высоте 9,5 м и путь рвался.
    const under: Array<{ minY: number; maxY: number }> = [];
    for (let iz = 0; iz < this.nz; iz++) {
      const z = this.z0 + (iz + 0.5) * CELL;
      for (let ix = 0; ix < this.nx; ix++) {
        const x = this.x0 + (ix + 0.5) * CELL;
        under.length = 0;
        for (const c of near(x, z)) {
          if (x >= c.minX && x <= c.maxX && z >= c.minZ && z <= c.maxZ) under.push(c);
        }
        let h = 0;
        for (let changed = true; changed; ) {
          changed = false;
          for (const c of under) {
            if (c.minY <= h + STEP && c.maxY > h) {
              h = c.maxY;
              changed = true;
            }
          }
        }
        this.floor[iz * this.nx + ix] = h;
      }
    }
    // 2) занята, если рядом (с запасом на радиус) препятствие относительно этого пола
    for (let iz = 0; iz < this.nz; iz++) {
      const z = this.z0 + (iz + 0.5) * CELL;
      for (let ix = 0; ix < this.nx; ix++) {
        const x = this.x0 + (ix + 0.5) * CELL;
        const i = iz * this.nx + ix;
        const h = this.floor[i];
        let blocked = 0;
        for (const c of near(x, z)) {
          if (c.maxY <= h + STEP || c.minY >= h + CLEAR) continue;
          if (x > c.minX - R && x < c.maxX + R && z > c.minZ - R && z < c.maxZ + R) {
            blocked = 1;
            break;
          }
        }
        this.blocked[i] = blocked;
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
    this.compute(target.x, target.y, target.z);
  }

  /** Направление шага к игроку из точки мира; null — решаем локально. */
  direction(x: number, z: number, out: THREE.Vector3): THREE.Vector3 | null {
    const cx = this.cellX(x);
    const cz = this.cellZ(z);
    const i = cz * this.nx + cx;
    if (!this.blocked[i] && this.dist[i] > 0) return out.set(this.dirX[i], 0, this.dirZ[i]).normalize();
    if (this.dist[i] === 0) return null; // клетка игрока
    // зомби прижало к стене (клетка «занята» по радиусу) или занесло в непройденную —
    // тянем к ближайшей соседней клетке с маршрутом, иначе он упрётся в стену насовсем
    let best = -1;
    let bestDist = Infinity;
    for (let dz = -2; dz <= 2; dz++) {
      for (let dx = -2; dx <= 2; dx++) {
        const nx = cx + dx;
        const nz = cz + dz;
        if (nx < 0 || nz < 0 || nx >= this.nx || nz >= this.nz) continue;
        const j = nz * this.nx + nx;
        if (this.blocked[j] || this.dist[j] < 0) continue;
        const d = this.dist[j] + Math.hypot(dx, dz) * 0.5;
        if (d < bestDist) {
          bestDist = d;
          best = j;
        }
      }
    }
    if (best < 0) return null;
    const tx = this.x0 + ((best % this.nx) + 0.5) * CELL;
    const tz = this.z0 + (((best / this.nx) | 0) + 0.5) * CELL;
    out.set(tx - x, 0, tz - z);
    return out.lengthSq() > 1e-6 ? out.normalize() : null;
  }

  private cellX(v: number): number {
    return Math.min(this.nx - 1, Math.max(0, Math.floor((v - this.x0) / CELL)));
  }

  private cellZ(v: number): number {
    return Math.min(this.nz - 1, Math.max(0, Math.floor((v - this.z0) / CELL)));
  }

  /** Клетку можно занять с высоты y: свободна и её пол примерно на этом уровне. */
  private usable(i: number, y: number): boolean {
    return !this.blocked[i] && Math.abs(this.floor[i] - y) <= 0.6;
  }

  private compute(tx: number, ty: number, tz: number): void {
    const N = this.nx;
    this.dist.fill(-1);
    let sx = this.cellX(tx);
    let sz = this.cellZ(tz);
    // игрок у стены или на препятствии — ближайшая свободная клетка его уровня
    if (!this.usable(sz * N + sx, ty)) {
      outer: for (let r = 1; r < 10; r++) {
        for (let dz = -r; dz <= r; dz++) {
          for (let dx = -r; dx <= r; dx++) {
            const nx = sx + dx;
            const nz = sz + dz;
            if (nx < 0 || nz < 0 || nx >= N || nz >= this.nz) continue;
            if (this.usable(nz * N + nx, ty)) {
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
      const h = this.floor[cur];
      for (let dz = -1; dz <= 1; dz++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (dx === 0 && dz === 0) continue;
          const nx = cx + dx;
          const nz = cz + dz;
          if (nx < 0 || nz < 0 || nx >= N || nz >= this.nz) continue;
          const ni = nz * N + nx;
          if (this.dist[ni] !== -1 || this.blocked[ni]) continue;
          if (Math.abs(this.floor[ni] - h) > STEP) continue; // уступ — не шагнуть
          // диагональ не срезает угол препятствия или уступа
          if (dx !== 0 && dz !== 0) {
            const a = cz * N + nx;
            const b = nz * N + cx;
            if (this.blocked[a] || this.blocked[b]) continue;
            if (Math.abs(this.floor[a] - h) > STEP || Math.abs(this.floor[b] - h) > STEP) continue;
          }
          this.dist[ni] = this.dist[cur] + 1;
          this.dirX[ni] = -dx; // шаг обратно — к игроку
          this.dirZ[ni] = -dz;
          this.queue[tail++] = ni;
        }
      }
    }
  }
}
