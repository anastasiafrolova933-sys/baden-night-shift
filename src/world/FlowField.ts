import * as THREE from 'three';
import type { Level } from './Level';

// Поиск пути «полем направлений»: сетка 0,5 м на всю арену (вместе с задворками
// за корпусом), BFS от игрока раз в ~0,3 с. Каждая клетка знает направление шага
// к игроку — все зомби читают его за O(1).
//
// Сетка учитывает высоту и держит до ДВУХ ярусов на клетку:
//   ярус 0 — «стопка» от земли: верх коллайдеров, на которые можно встать (земля,
//            ступени, терраса 1,05, пол здания, сплошная площадка лестницы);
//   ярус 1 — первая опора над головой яруса 0: антресоль, галерея, марш лестницы
//            над проходом. Под ними можно ходить, по ним — тоже.
// Переход между соседними узлами разрешён, только если перепад ≤ шага (0,31 м) —
// так зомби поднимаются по лестнице на террасу и антресоль, но не «влезают» сбоку.
// Препятствие — коллайдер выше пола узла больше чем на шаг и не выше головы.
const CELL = 0.5;
const STEP = 0.31;   // ступень 0,28 — проходима, бортик бассейна 0,26 — тоже
const CLEAR = 1.7;   // высота свободного пространства над полом
const R = 0.45;      // радиус зомби с запасом
const LEVELS = 2;
const NONE = -1e9;   // яруса нет

interface AABBLike { minX: number; maxX: number; minY: number; maxY: number; minZ: number; maxZ: number; noFloor?: boolean; }

/**
 * Узкий проём (дверь сауны ~1 м): по общему правилу поле его не видит — клетки у косяков
 * заняты по радиусу зомби, а свободный проход нужен от 2,4 м. Для таких дверей поле
 * «прорезается» полосой по оси проёма, а зомби у двери подруливают на ось (steerThrough),
 * чтобы толпа не застревала на косяках. В самом проёме радиус столкновения меньше
 * (Level.resolveCapsule) — гости «протискиваются».
 */
export interface Passage {
  /** Середина проёма на оси стены. */
  x: number;
  z: number;
  /** Единичный вектор вдоль стены (поперёк прохода). */
  ux: number;
  uz: number;
  /** Полуширина свободного проёма. */
  half: number;
  /** Насколько резать поле по обе стороны от оси стены (полтолщины стены + подход). */
  depth: number;
  /** Пол проёма. */
  y: number;
}

export class FlowField {
  private readonly nx: number;
  private readonly nz: number;
  private readonly n: number;
  private readonly x0: number;
  private readonly z0: number;
  /** Пол узла: [0, n) — ярус 0, [n, 2n) — ярус 1 (NONE — яруса нет). */
  private floor: Float32Array;
  private blocked: Uint8Array;
  private dirX: Int8Array;
  private dirZ: Int8Array;
  private dist: Int32Array;
  private queue: Int32Array;
  private cooldown = 0;
  private lastTarget = new THREE.Vector3(1e9, 0, 1e9);
  private readonly passages: ReadonlyArray<Passage>;
  /** Полки и печи саун (noFloor): кто стоит на них, для поиска стоит на полу под ними. */
  private readonly perches: ReadonlyArray<AABBLike>;

  constructor(level: Level) {
    const b = level.bounds;
    this.x0 = b.minX;
    this.z0 = b.minZ;
    this.nx = Math.ceil((b.maxX - b.minX) / CELL);
    this.nz = Math.ceil((b.maxZ - b.minZ) / CELL);
    const n = (this.n = this.nx * this.nz);
    this.floor = new Float32Array(n * LEVELS).fill(NONE);
    this.blocked = new Uint8Array(n * LEVELS);
    this.dirX = new Int8Array(n * LEVELS);
    this.dirZ = new Int8Array(n * LEVELS);
    this.dist = new Int32Array(n * LEVELS);
    this.queue = new Int32Array(n * LEVELS);

    const cols = level.allColliders();
    this.perches = cols.filter((c) => c.noFloor);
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
    // «стопка»: от высоты h вверх по коллайдерам, на которые можно заступить
    const under: AABBLike[] = [];
    const stack = (h: number): number => {
      for (let changed = true; changed; ) {
        changed = false;
        for (const c of under) {
          // полки и печь саун — только препятствие: если игрок залез на полок, поиск идёт
          // от пола под ним (иначе полок — «остров», и зомби снаружи не нашли бы дверь)
          if (c.noFloor) continue;
          if (c.minY <= h + STEP && c.maxY > h) {
            h = c.maxY;
            changed = true;
          }
        }
      }
      return h;
    };
    // 1) полы ярусов. Навесы — притолоки дверей, верх башни над проёмом — в ярус 0 не
    //    попадают (их низ выше шага), иначе порог получал «пол» на высоте 9,5 м и путь рвался
    for (let iz = 0; iz < this.nz; iz++) {
      const z = this.z0 + (iz + 0.5) * CELL;
      for (let ix = 0; ix < this.nx; ix++) {
        const x = this.x0 + (ix + 0.5) * CELL;
        under.length = 0;
        for (const c of near(x, z)) {
          if (x >= c.minX && x <= c.maxX && z >= c.minZ && z <= c.maxZ) under.push(c);
        }
        const i = iz * this.nx + ix;
        const base = level.baseHeightAt(x, z);
        const h0 = stack(base);
        this.floor[i] = h0;
        // ярус 1 — самая низкая опора, висящая над землёй на высоте головы и выше яруса 0.
        // От земли, а не от яруса 0: над высоким шкафом под галереей (душевая 2,3 м) «пол»
        // яруса 0 — крыша шкафа, но галерея над ним всё равно проходима
        let top = Infinity;
        for (const c of under) {
          if (c.minY >= base + CLEAR - 0.1 && c.maxY > h0 + STEP && c.maxY < top) top = c.maxY;
        }
        if (top < Infinity) this.floor[n + i] = stack(top);
      }
    }
    // 2) узел занят, если рядом (с запасом на радиус) препятствие относительно его пола
    for (let L = 0; L < LEVELS; L++) {
      for (let iz = 0; iz < this.nz; iz++) {
        const z = this.z0 + (iz + 0.5) * CELL;
        for (let ix = 0; ix < this.nx; ix++) {
          const x = this.x0 + (ix + 0.5) * CELL;
          const k = L * n + iz * this.nx + ix;
          const h = this.floor[k];
          if (h === NONE) {
            this.blocked[k] = 1;
            continue;
          }
          let blocked = 0;
          for (const c of near(x, z)) {
            if (c.maxY <= h + STEP || c.minY >= h + CLEAR) continue;
            if (x > c.minX - R && x < c.maxX + R && z > c.minZ - R && z < c.maxZ + R) {
              blocked = 1;
              break;
            }
          }
          this.blocked[k] = blocked;
        }
      }
    }
    // 3) узкие двери (сауны): полоса по оси проёма проходима
    this.passages = level.passages;
    for (const p of this.passages) this.carve(p);
  }

  /** Освободить клетки полосы проёма (только на уровне его пола). */
  private carve(p: Passage): void {
    const nx = -p.uz;
    const nz = p.ux;
    const ex = Math.abs(p.ux) * p.half + Math.abs(nx) * p.depth;
    const ez = Math.abs(p.uz) * p.half + Math.abs(nz) * p.depth;
    for (let iz = this.cellZ(p.z - ez); iz <= this.cellZ(p.z + ez); iz++) {
      for (let ix = this.cellX(p.x - ex); ix <= this.cellX(p.x + ex); ix++) {
        const dx = this.x0 + (ix + 0.5) * CELL - p.x;
        const dz = this.z0 + (iz + 0.5) * CELL - p.z;
        if (Math.abs(dx * p.ux + dz * p.uz) > p.half || Math.abs(dx * nx + dz * nz) > p.depth) continue;
        for (let L = 0; L < LEVELS; L++) {
          const k = L * this.n + iz * this.nx + ix;
          if (Math.abs(this.floor[k] - p.y) <= STEP) this.blocked[k] = 0;
        }
      }
    }
  }

  /** Шагов до игрока от точки (−1 — оттуда пути нет). */
  distAt(x: number, z: number, y: number): number {
    const k = this.node(this.cellZ(z) * this.nx + this.cellX(x), y);
    return this.blocked[k] ? -1 : this.dist[k];
  }

  /**
   * Зомби рядом с узким проёмом, и маршрут к игроку идёт сквозь него: направление на ось
   * проёма — сначала встать напротив, потом пройти насквозь. false — проёма рядом нет
   * или идти не через него (тогда — обычное поле).
   */
  steerThrough(x: number, z: number, y: number, out: THREE.Vector3): boolean {
    for (const p of this.passages) {
      if (Math.abs(y - p.y) > 0.6) continue;
      const dx = x - p.x;
      const dz = z - p.z;
      const nx = -p.uz;
      const nz = p.ux;
      const a = dx * p.ux + dz * p.uz;
      const n = dx * nx + dz * nz;
      if (Math.abs(n) > p.depth + 1.4 || Math.abs(a) > p.half + 1.2) continue;
      const side = n >= 0 ? 1 : -1;
      // сквозь проём — если по ту сторону до игрока ближе, чем перед ним
      const off = p.depth + 0.3;
      const here = this.distAt(p.x + nx * side * off, p.z + nz * side * off, p.y);
      const there = this.distAt(p.x - nx * side * off, p.z - nz * side * off, p.y);
      if (here < 0 || there < 0 || there >= here) continue;
      let tx: number;
      let tz: number;
      if (Math.abs(a) > p.half - 0.25 && Math.abs(n) > p.depth * 0.6) {
        // сбоку от проёма — сначала на ось, напротив двери
        const back = Math.max(0.55, Math.abs(n) * 0.6);
        tx = p.x + nx * side * back;
        tz = p.z + nz * side * back;
      } else {
        // на оси или уже в проёме — насквозь
        tx = p.x - nx * side * (p.depth + 0.7);
        tz = p.z - nz * side * (p.depth + 0.7);
      }
      out.set(tx - x, 0, tz - z);
      if (out.lengthSq() < 1e-6) return false;
      out.normalize();
      return true;
    }
    return false;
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

  /** Направление шага к игроку из точки мира (y — высота ног); null — решаем локально. */
  direction(x: number, z: number, y: number, out: THREE.Vector3): THREE.Vector3 | null {
    const cx = this.cellX(x);
    const cz = this.cellZ(z);
    const k = this.node(cz * this.nx + cx, y);
    if (!this.blocked[k] && this.dist[k] > 0) return out.set(this.dirX[k], 0, this.dirZ[k]).normalize();
    if (this.dist[k] === 0) return null; // узел игрока
    // зомби прижало к стене (узел «занят» по радиусу) или занесло в непройденный —
    // тянем к ближайшему соседнему узлу своего уровня с маршрутом, иначе он упрётся в стену насовсем
    let best = -1;
    let bestDist = Infinity;
    for (let dz = -2; dz <= 2; dz++) {
      for (let dx = -2; dx <= 2; dx++) {
        const nx = cx + dx;
        const nz = cz + dz;
        if (nx < 0 || nz < 0 || nx >= this.nx || nz >= this.nz) continue;
        const j = nz * this.nx + nx;
        for (let L = 0; L < LEVELS; L++) {
          const m = L * this.n + j;
          if (this.blocked[m] || this.dist[m] < 0 || Math.abs(this.floor[m] - y) > 0.6) continue;
          const d = this.dist[m] + Math.hypot(dx, dz) * 0.5;
          if (d < bestDist) {
            bestDist = d;
            best = j;
          }
        }
      }
    }
    if (best < 0) return null;
    const tx = this.x0 + ((best % this.nx) + 0.5) * CELL;
    const tz = this.z0 + (((best / this.nx) | 0) + 0.5) * CELL;
    out.set(tx - x, 0, tz - z);
    return out.lengthSq() > 1e-6 ? out.normalize() : null;
  }

  /** Высота пола узла под точкой на уровне y (для отладки и проверок). */
  floorAt(x: number, z: number, y: number): number {
    return this.floor[this.node(this.cellZ(z) * this.nx + this.cellX(x), y)];
  }

  private cellX(v: number): number {
    return Math.min(this.nx - 1, Math.max(0, Math.floor((v - this.x0) / CELL)));
  }

  private cellZ(v: number): number {
    return Math.min(this.nz - 1, Math.max(0, Math.floor((v - this.z0) / CELL)));
  }

  /** Узел клетки i на высоте y: ярус с ближайшим полом. */
  private node(i: number, y: number): number {
    const f1 = this.floor[this.n + i];
    if (f1 !== NONE && Math.abs(f1 - y) < Math.abs(this.floor[i] - y)) return this.n + i;
    return i;
  }

  /** Узел можно занять с высоты y: свободен и его пол примерно на этом уровне. */
  private usable(k: number, y: number): boolean {
    return !this.blocked[k] && Math.abs(this.floor[k] - y) <= 0.6;
  }

  /** В клетке j есть свободный узел с полом в пределах шага от h. */
  private passable(j: number, h: number): boolean {
    for (let L = 0; L < LEVELS; L++) {
      const m = L * this.n + j;
      if (!this.blocked[m] && Math.abs(this.floor[m] - h) <= STEP) return true;
    }
    return false;
  }

  private compute(tx: number, ty: number, tz: number): void {
    const N = this.nx;
    const n = this.n;
    this.dist.fill(-1);
    // игрок залез на полок или печь сауны: поиск — от пола под ним (полок — не пол, см.
    // stack), иначе старт не нашёлся бы на уровне игрока и зомби потеряли бы дорогу
    for (const c of this.perches) {
      if (tx >= c.minX - 0.1 && tx <= c.maxX + 0.1 && tz >= c.minZ - 0.1 && tz <= c.maxZ + 0.1 && ty > c.maxY - 0.15 && ty < c.maxY + 0.5) {
        ty = c.minY;
        break;
      }
    }
    const sx0 = this.cellX(tx);
    const sz0 = this.cellZ(tz);
    let start = this.node(sz0 * N + sx0, ty);
    // игрок у стены или на препятствии — ближайший (по расстоянию, а не первый по обходу
    // кольца: с полка сауны «первый» оказывался в 2 м сбоку, и зомби не дотягивались)
    // свободный узел его уровня
    if (!this.usable(start, ty)) {
      let best = Infinity;
      for (let dz = -9; dz <= 9; dz++) {
        for (let dx = -9; dx <= 9; dx++) {
          const nx = sx0 + dx;
          const nz = sz0 + dz;
          if (nx < 0 || nz < 0 || nx >= N || nz >= this.nz) continue;
          const ex = this.x0 + (nx + 0.5) * CELL - tx;
          const ez = this.z0 + (nz + 0.5) * CELL - tz;
          const d2 = ex * ex + ez * ez;
          if (d2 >= best) continue;
          for (let L = 0; L < LEVELS; L++) {
            const m = L * n + nz * N + nx;
            if (this.usable(m, ty)) {
              start = m;
              best = d2;
              break;
            }
          }
        }
      }
    }

    let head = 0;
    let tail = 0;
    this.dist[start] = 0;
    this.dirX[start] = 0;
    this.dirZ[start] = 0;
    this.queue[tail++] = start;

    while (head < tail) {
      const cur = this.queue[head++];
      const ci = cur % n;
      const cx = ci % N;
      const cz = (ci / N) | 0;
      const h = this.floor[cur];
      for (let dz = -1; dz <= 1; dz++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (dx === 0 && dz === 0) continue;
          const nx = cx + dx;
          const nz = cz + dz;
          if (nx < 0 || nz < 0 || nx >= N || nz >= this.nz) continue;
          const j = nz * N + nx;
          // диагональ не срезает угол препятствия или уступа
          if (dx !== 0 && dz !== 0 && (!this.passable(cz * N + nx, h) || !this.passable(nz * N + cx, h))) continue;
          for (let L = 0; L < LEVELS; L++) {
            const m = L * n + j;
            if (this.dist[m] !== -1 || this.blocked[m]) continue;
            if (Math.abs(this.floor[m] - h) > STEP) continue; // уступ — не шагнуть
            this.dist[m] = this.dist[cur] + 1;
            this.dirX[m] = -dx; // шаг обратно — к игроку
            this.dirZ[m] = -dz;
            this.queue[tail++] = m;
          }
        }
      }
    }
  }
}
