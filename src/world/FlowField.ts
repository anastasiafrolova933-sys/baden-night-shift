import * as THREE from 'three';
import { CONFIG } from '../core/config';
import type { Level } from './Level';

// Поиск пути «полем направлений»: сетка 0,5 м на всю арену (вместе с задворками
// за корпусом), поиск от игрока раз в ~0,3 с (с 07.12.2026 — Дейкстра с честной ценой
// диагонали, раньше BFS). Каждая клетка знает направление шага к игроку — все зомби
// читают его за O(1); путь по клеткам идёт ступеньками, зомби срезают его по прямой
// (straight, lookahead).
//
// Сетка учитывает высоту и держит до ДВУХ ярусов на клетку:
//   ярус 0 — «стопка» от земли: верх коллайдеров, на которые можно встать (земля,
//            ступени, терраса 1,05, пол здания, сплошная площадка лестницы);
//   ярус 1 — первая опора над головой яруса 0: антресоль, галерея, марш лестницы
//            над проходом. Под ними можно ходить, по ним — тоже.
// Переход между соседними узлами разрешён, только если перепад ≤ шага (0,31 м) —
// так зомби поднимаются по лестнице на террасу и антресоль, но не «влезают» сбоку.
// Препятствие — коллайдер выше пола узла больше чем на шаг и не выше головы.
//
// Связные области (с 06.12.2026): главная — вся территория; остальные — «островки»: стойки
// баров, столы, скамьи, на которые игрок запрыгивает (прыжок ~1,2 м), а зомби не шагнуть.
// Игрок на островке — поиск идёт и от узлов главной области вокруг: зомби обступают его и
// бьют снизу (раньше поле строилось по одному островку, и зомби теряли дорогу).
//
// Стены меняются на ходу (с 07.12.2026): разбитое стекло витража — проём (Level.openPane), на
// новой игре стены снова целые. Клетки вокруг и связные области пересчитываются (refresh),
// проём прорезается как узкая дверь (Passage).
const CELL = 0.5;
const STEP = 0.31;   // ступень 0,28 — проходима, бортик бассейна 0,26 — тоже
const CLEAR = 1.7;   // высота свободного пространства над полом
const R = 0.45;      // радиус зомби с запасом
const LEVELS = 2;
const NONE = -1e9;   // яруса нет
const BK = 4;        // корзины коллайдеров 4 × 4 м: клетка и луч проверяют только ближние
/** Насколько ниже ног игрока может стоять зомби и всё равно достать его (с запасом). */
const REACH_DOWN = CONFIG.zombie.maxHitHeight - 0.1;
/** Игрок на островке: зомби обступают его в этом радиусе, м. */
const SEED_R = 1.5;
/** Прямая для зомби — полоса: по бокам от оси ещё две линии на столько, м (корпус не цепляет углы). */
const LANE = 0.2;
/** Срезка маршрута: на сколько шагов поля вперёд искать точку, видимую по прямой. */
const LOOK = 36;
/** Цена шага поиска: по прямой и по диагонали (7/5 ≈ √2). */
const C1 = 5;
const C2 = 7;
/** Корзин в очереди поиска — больше самой дорогой цены шага. */
const NB = 8;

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
  /** Цена пути до игрока (шаг по прямой — C1, по диагонали — C2); −1 — не дойти. */
  private dist: Int32Array;
  /** Очередь связных областей (label). */
  private queue: Int32Array;
  /** Корзины поиска (compute) и сколько в каждой. */
  private readonly bq: Int32Array[];
  private readonly bn = new Int32Array(NB);
  private cooldown = 0;
  private lastTarget = new THREE.Vector3(1e9, 0, 1e9);
  private readonly passages: ReadonlyArray<Passage>;
  /** Полки и печи саун (noFloor): кто стоит на них, для поиска стоит на полу под ними. */
  private readonly perches: ReadonlyArray<AABBLike>;
  /** Коллайдеры по корзинам BK × BK м (с запасом на радиус зомби). */
  private buckets: AABBLike[][];
  private readonly bnx: number;
  private readonly bnz: number;
  /** Связная область узла (−1 — узел занят) и номер главной — самой большой. */
  private readonly comp: Int32Array;
  private main: number;
  private readonly level: Level;
  /** Коллайдеры над клеткой (для «стопки» пола) — общий буфер. */
  private readonly under: AABBLike[] = [];
  /** Узлы главной области вокруг игрока на островке — дополнительные старты поиска. */
  private readonly seedBuf = new Int32Array(128);

  constructor(level: Level) {
    this.level = level;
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
    // в корзине — узлы одной цены, каждый не больше раза: хватит числа узлов
    this.bq = Array.from({ length: NB }, () => new Int32Array(n * LEVELS));

    const cols = this.fieldColliders();
    this.perches = cols.filter((c) => c.noFloor);
    // корзины 4 × 4 м: клетка проверяет только коллайдеры рядом (арена ~100 м, коллайдеров ~1500)
    this.bnx = Math.ceil((this.nx * CELL) / BK);
    this.bnz = Math.ceil((this.nz * CELL) / BK);
    this.buckets = this.bucketize(cols);
    // 1–2) полы ярусов и занятые узлы — на всю арену
    this.evalCells(0, 0, this.nx - 1, this.nz - 1);
    // 3) узкие двери (сауны) и проёмы разбитых стёкол: полоса по оси проёма проходима
    this.passages = level.passages;
    for (const p of this.passages) this.carve(p);
    // 4) связные области: главная и островки (стойки, столы, скамьи)
    this.comp = new Int32Array(n * LEVELS).fill(-1);
    this.main = this.label();
  }

  /**
   * Коллайдеры для поиска: без створок и подвижного (Level.allColliders) и без выключенных —
   * стена, вырезанная проёмом разбитого стекла (Level.openPane), заменена кусками.
   */
  private fieldColliders(): AABBLike[] {
    return this.level.allColliders().filter((c) => !c.off);
  }

  private bucketize(cols: ReadonlyArray<AABBLike>): AABBLike[][] {
    const bnx = this.bnx;
    const bnz = this.bnz;
    const buckets: AABBLike[][] = Array.from({ length: bnx * bnz }, () => []);
    for (const c of cols) {
      const bx0 = Math.max(0, Math.floor((c.minX - R - this.x0) / BK));
      const bx1 = Math.min(bnx - 1, Math.floor((c.maxX + R - this.x0) / BK));
      const bz0 = Math.max(0, Math.floor((c.minZ - R - this.z0) / BK));
      const bz1 = Math.min(bnz - 1, Math.floor((c.maxZ + R - this.z0) / BK));
      for (let bz = bz0; bz <= bz1; bz++) for (let bx = bx0; bx <= bx1; bx++) buckets[bz * bnx + bx].push(c);
    }
    return buckets;
  }

  private near(x: number, z: number): AABBLike[] {
    return this.buckets[Math.min(this.bnz - 1, Math.floor((z - this.z0) / BK)) * this.bnx + Math.min(this.bnx - 1, Math.floor((x - this.x0) / BK))];
  }

  /** «Стопка»: от высоты h вверх по коллайдерам клетки (under), на которые можно заступить. */
  private stack(h: number): number {
    for (let changed = true; changed; ) {
      changed = false;
      for (const c of this.under) {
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
  }

  /** Полы ярусов и занятость узлов клеток [ix0..ix1] × [iz0..iz1]. */
  private evalCells(ix0: number, iz0: number, ix1: number, iz1: number): void {
    const n = this.n;
    const under = this.under;
    // 1) полы ярусов. Навесы — притолоки дверей, верх башни над проёмом — в ярус 0 не
    //    попадают (их низ выше шага), иначе порог получал «пол» на высоте 9,5 м и путь рвался
    for (let iz = iz0; iz <= iz1; iz++) {
      const z = this.z0 + (iz + 0.5) * CELL;
      for (let ix = ix0; ix <= ix1; ix++) {
        const x = this.x0 + (ix + 0.5) * CELL;
        under.length = 0;
        for (const c of this.near(x, z)) {
          if (x >= c.minX && x <= c.maxX && z >= c.minZ && z <= c.maxZ) under.push(c);
        }
        const i = iz * this.nx + ix;
        const base = this.level.baseHeightAt(x, z);
        const h0 = this.stack(base);
        this.floor[i] = h0;
        // ярус 1 — самая низкая опора, висящая над землёй на высоте головы и выше яруса 0.
        // От земли, а не от яруса 0: над высоким шкафом под галереей (душевая 2,3 м) «пол»
        // яруса 0 — крыша шкафа, но галерея над ним всё равно проходима
        let top = Infinity;
        for (const c of under) {
          if (c.minY >= base + CLEAR - 0.1 && c.maxY > h0 + STEP && c.maxY < top) top = c.maxY;
        }
        this.floor[n + i] = top < Infinity ? this.stack(top) : NONE;
      }
    }
    // 2) узел занят, если рядом (с запасом на радиус) препятствие относительно его пола
    for (let L = 0; L < LEVELS; L++) {
      for (let iz = iz0; iz <= iz1; iz++) {
        const z = this.z0 + (iz + 0.5) * CELL;
        for (let ix = ix0; ix <= ix1; ix++) {
          const x = this.x0 + (ix + 0.5) * CELL;
          const k = L * n + iz * this.nx + ix;
          const h = this.floor[k];
          if (h === NONE) {
            this.blocked[k] = 1;
            continue;
          }
          let blocked = 0;
          for (const c of this.near(x, z)) {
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
  }

  /**
   * Стены поменялись (с 07.12.2026: проём разбитого стекла открылся — Level.openPane — или
   * закрылся на новой игре): клетки вокруг — заново, проёмы прорезать, связные области —
   * заново, маршрут к игроку — на этом же кадре.
   */
  private refresh(): void {
    const dirty = this.level.pathDirty;
    this.buckets = this.bucketize(this.fieldColliders());
    for (const r of dirty) {
      this.evalCells(this.cellX(r.minX), this.cellZ(r.minZ), this.cellX(r.maxX), this.cellZ(r.maxZ));
      for (const p of this.passages) {
        if (p.x > r.minX - 3 && p.x < r.maxX + 3 && p.z > r.minZ - 3 && p.z < r.maxZ + 3) this.carve(p);
      }
    }
    dirty.length = 0;
    this.comp.fill(-1);
    this.main = this.label();
    this.cooldown = 0;
    this.lastTarget.set(1e9, 0, 1e9);
  }

  /**
   * Разметить связные области свободных узлов — по тем же правилам перехода, что в `compute`
   * (перепад ≤ STEP, диагональ не срезает угол). Вернуть номер самой большой области.
   */
  private label(): number {
    const N = this.nx;
    const n = this.n;
    let id = 0;
    let main = -1;
    let mainSize = 0;
    for (let s = 0; s < n * LEVELS; s++) {
      if (this.blocked[s] || this.comp[s] !== -1) continue;
      let head = 0;
      let tail = 0;
      this.queue[tail++] = s;
      this.comp[s] = id;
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
            if (dx !== 0 && dz !== 0 && (!this.passable(cz * N + nx, h) || !this.passable(nz * N + cx, h))) continue;
            const j = nz * N + nx;
            for (let L = 0; L < LEVELS; L++) {
              const m = L * n + j;
              if (this.comp[m] !== -1 || this.blocked[m] || Math.abs(this.floor[m] - h) > STEP) continue;
              this.comp[m] = id;
              this.queue[tail++] = m;
            }
          }
        }
      }
      if (tail > mainSize) {
        mainSize = tail;
        main = id;
      }
      id++;
    }
    return main;
  }

  /**
   * Прямая a → b на уровне пола h свободна от препятствий (стен, мебели выше шага)?
   * Створок дверей тут нет — как и во всём поиске.
   */
  private lineClear(ax: number, az: number, bx: number, bz: number, h: number): boolean {
    const bx0 = Math.max(0, Math.floor((Math.min(ax, bx) - this.x0) / BK));
    const bx1 = Math.min(this.bnx - 1, Math.floor((Math.max(ax, bx) - this.x0) / BK));
    const bz0 = Math.max(0, Math.floor((Math.min(az, bz) - this.z0) / BK));
    const bz1 = Math.min(this.bnz - 1, Math.floor((Math.max(az, bz) - this.z0) / BK));
    for (let qz = bz0; qz <= bz1; qz++) {
      for (let qx = bx0; qx <= bx1; qx++) {
        for (const c of this.buckets[qz * this.bnx + qx]) {
          if (c.maxY <= h + STEP || c.minY >= h + CLEAR) continue;
          if (segHitsBox(ax, az, bx, bz, c)) return false;
        }
      }
    }
    return true;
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

  /** Цена пути до игрока от точки (шаг по прямой — C1; −1 — оттуда пути нет). */
  distAt(x: number, z: number, y: number): number {
    const k = this.node(this.cellZ(z) * this.nx + this.cellX(x), y);
    return this.blocked[k] ? -1 : this.dist[k];
  }

  /**
   * Длина пути до игрока от точки по клеткам, м (для выбора точки появления). −1 — пути нет,
   * 0 — узел игрока или поле ещё не считалось.
   */
  pathMeters(x: number, z: number, y: number): number {
    const s = this.distAt(x, z, y);
    return s < 0 ? -1 : (s / C1) * CELL;
  }

  /**
   * Зомби (ноги на высоте y) дойдёт из (x, z) до (tx, tz) по прямой: клетки вдоль неё и по
   * бокам (±LANE) свободны, пол без уступов — те же правила шага, что в поиске; в конце —
   * пол на уровне ty (±0,6). Для прямого хода к игроку (с 07.12.2026).
   */
  straight(x: number, z: number, y: number, tx: number, tz: number, ty: number): boolean {
    const k = this.node(this.cellZ(z) * this.nx + this.cellX(x), y);
    return !this.blocked[k] && this.lane(x, z, this.floor[k], tx, tz, ty);
  }

  /**
   * Срезка маршрута (с 07.12.2026): пройти по полю от точки вперёд до LOOK шагов и взять самый
   * дальний узел пути, до которого зомби дойдёт по прямой (как натянутая нить). Путь по сетке
   * идёт ступеньками, а шаг по диагонали в поиске «стоит» как прямой — направления клеток
   * перекошены к диагоналям, и по одному полю зомби уходили от прямой на 7 м и шли на треть
   * дольше. В out — точка (пол — в y); false — такой нет (тогда — по полю).
   */
  lookahead(x: number, z: number, y: number, out: THREE.Vector3): boolean {
    let k = this.node(this.cellZ(z) * this.nx + this.cellX(x), y);
    if (this.blocked[k] || this.dist[k] <= 0) return false;
    const h = this.floor[k];
    let best = -1;
    for (let s = 1; s <= LOOK && this.dist[k] > 0; s++) {
      // шаг по полю: узел-«родитель» в соседней клетке — ближе к игроку, пол в пределах шага
      const i = k % this.n;
      const j = i + this.dirZ[k] * this.nx + this.dirX[k];
      const d = this.dist[k];
      const f = this.floor[k];
      let next = -1;
      for (let L = 0; L < LEVELS; L++) {
        const m = L * this.n + j;
        if (this.dist[m] >= 0 && this.dist[m] < d && !this.blocked[m] && Math.abs(this.floor[m] - f) <= STEP) {
          next = m;
          break;
        }
      }
      if (next < 0) break;
      k = next;
      // видимость проверяем через два узла на третий и в конце пути; первая невидимая — стоп
      if (s % 3 !== 0 && s !== LOOK && this.dist[k] !== 0) continue;
      if (!this.lane(x, z, h, this.cx(j), this.cz(j), this.floor[k])) break;
      best = k;
    }
    if (best < 0) return false;
    const j = best % this.n;
    out.set(this.cx(j), this.floor[best], this.cz(j));
    return true;
  }

  /** Середина клетки j по x и по z. */
  private cx(j: number): number {
    return this.x0 + ((j % this.nx) + 0.5) * CELL;
  }

  private cz(j: number): number {
    return this.z0 + (((j / this.nx) | 0) + 0.5) * CELL;
  }

  /** Полоса от (x, z) с пола h до (tx, tz): ось — целиком, боковые линии — без начала и конца. */
  private lane(x: number, z: number, h: number, tx: number, tz: number, ty: number): boolean {
    const end = this.walk(x, z, h, tx, tz);
    if (end === NONE || Math.abs(end - ty) > 0.6) return false;
    const dx = tx - x;
    const dz = tz - z;
    const len = Math.hypot(dx, dz);
    if (len < 1.2) return true;
    const ux = dx / len;
    const uz = dz / len;
    // боковые линии — с 0,3 м от зомби и до 0,6 м от цели: у стены оба стоят вплотную
    const ax = x + ux * 0.3;
    const az = z + uz * 0.3;
    const bx = tx - ux * 0.6;
    const bz = tz - uz * 0.6;
    const ox = -uz * LANE;
    const oz = ux * LANE;
    return this.walk(ax + ox, az + oz, h, bx + ox, bz + oz) !== NONE
      && this.walk(ax - ox, az - oz, h, bx - ox, bz - oz) !== NONE;
  }

  /**
   * Пройти по всем клеткам, которые задевает отрезок a → b (обход Амантидеса — Ву), начиная с
   * пола h: в каждой следующей — свободный узел с полом в пределах шага от предыдущего (через
   * угол клеток — как диагональ в поиске: пропускать должны обе соседние). Вернуть пол в конце
   * или NONE — на пути препятствие или уступ.
   */
  private walk(ax: number, az: number, h: number, bx: number, bz: number): number {
    const gx = (ax - this.x0) / CELL;
    const gz = (az - this.z0) / CELL;
    let ix = Math.floor(gx);
    let iz = Math.floor(gz);
    const ex = Math.floor((bx - this.x0) / CELL);
    const ez = Math.floor((bz - this.z0) / CELL);
    const dx = bx - ax;
    const dz = bz - az;
    const sx = dx > 0 ? 1 : -1;
    const sz = dz > 0 ? 1 : -1;
    const tdx = dx !== 0 ? CELL / Math.abs(dx) : Infinity;
    const tdz = dz !== 0 ? CELL / Math.abs(dz) : Infinity;
    let tmx = dx !== 0 ? (sx > 0 ? ix + 1 - gx : gx - ix) * tdx : Infinity;
    let tmz = dz !== 0 ? (sz > 0 ? iz + 1 - gz : gz - iz) * tdz : Infinity;
    const steps = Math.abs(ex - ix) + Math.abs(ez - iz) + 2;
    for (let s = 0; ix !== ex || iz !== ez; s++) {
      if (s > steps) return NONE;
      if (Math.abs(tmx - tmz) < 1e-9) {
        if (this.stepFloor(ix + sx, iz, h) === NONE || this.stepFloor(ix, iz + sz, h) === NONE) return NONE;
        ix += sx;
        iz += sz;
        tmx += tdx;
        tmz += tdz;
      } else if (tmx < tmz) {
        ix += sx;
        tmx += tdx;
      } else {
        iz += sz;
        tmz += tdz;
      }
      h = this.stepFloor(ix, iz, h);
      if (h === NONE) return NONE;
    }
    return h;
  }

  /** Пол свободного узла клетки (ix, iz) в пределах шага от h (ближайший к h); NONE — нет такого. */
  private stepFloor(ix: number, iz: number, h: number): number {
    if (ix < 0 || iz < 0 || ix >= this.nx || iz >= this.nz) return NONE;
    const j = iz * this.nx + ix;
    let best = NONE;
    let bd = STEP;
    for (let L = 0; L < LEVELS; L++) {
      const m = L * this.n + j;
      if (this.blocked[m]) continue;
      const d = Math.abs(this.floor[m] - h);
      if (d <= bd) {
        bd = d;
        best = this.floor[m];
      }
    }
    return best;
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
    if (this.level.pathDirty.length) this.refresh();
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
    // тянем к ближайшему узлу своего уровня с маршрутом, иначе он упрётся в стену насовсем.
    // Сначала соседние клетки: свободная соседняя клетка всегда по эту сторону стены. Через
    // клетку — только если по прямой нет препятствия: у тонкой стены узел «через клетку»
    // оказывался по ту её сторону, ближе к игроку, и зомби вдавливало в стену навсегда
    // (проход из крыла в зону 4, найдено 06.12.2026)
    let best = this.routedNear(cx, cz, x, z, y, 1);
    if (best < 0) best = this.routedNear(cx, cz, x, z, y, 2);
    if (best < 0) return null;
    const tx = this.x0 + ((best % this.nx) + 0.5) * CELL;
    const tz = this.z0 + (((best / this.nx) | 0) + 0.5) * CELL;
    out.set(tx - x, 0, tz - z);
    return out.lengthSq() > 1e-6 ? out.normalize() : null;
  }

  /**
   * Ближайшая (по шагам до игрока) клетка кольца ring вокруг (cx, cz) с узлом уровня y,
   * у которого есть маршрут; для кольца 2 — только видимая по прямой. −1 — такой нет.
   */
  private routedNear(cx: number, cz: number, x: number, z: number, y: number, ring: number): number {
    let best = -1;
    let bestDist = Infinity;
    for (let dz = -ring; dz <= ring; dz++) {
      for (let dx = -ring; dx <= ring; dx++) {
        if (ring > 1 && Math.abs(dx) < ring && Math.abs(dz) < ring) continue; // внутреннее кольцо уже смотрели
        const nx = cx + dx;
        const nz = cz + dz;
        if (nx < 0 || nz < 0 || nx >= this.nx || nz >= this.nz) continue;
        const j = nz * this.nx + nx;
        for (let L = 0; L < LEVELS; L++) {
          const m = L * this.n + j;
          if (this.blocked[m] || this.dist[m] < 0 || Math.abs(this.floor[m] - y) > 0.6) continue;
          const d = this.dist[m] + Math.hypot(dx, dz) * C1 * 0.5;
          if (d >= bestDist) continue;
          if (ring > 1 && !this.lineClear(x, z, this.x0 + (nx + 0.5) * CELL, this.z0 + (nz + 0.5) * CELL, this.floor[m])) continue;
          bestDist = d;
          best = j;
        }
      }
    }
    return best;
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

  /**
   * Игрок на островке: узлы главной области, откуда зомби его достанет, — пол не выше ног
   * игрока и не ниже досягаемости удара, по прямой без стены (стойка или стол под игроком
   * не мешают: проверка на уровне его ног). Все такие в радиусе SEED_R — зомби обступают
   * островок; если их нет — ближайший в 9 клетках. Номера — в seedBuf, вернуть количество.
   */
  private islandSeeds(tx: number, ty: number, tz: number, sx0: number, sz0: number): number {
    const N = this.nx;
    let count = 0;
    let nearest = -1;
    let nearestD2 = Infinity;
    for (let dz = -9; dz <= 9; dz++) {
      for (let dx = -9; dx <= 9; dx++) {
        const nx = sx0 + dx;
        const nz = sz0 + dz;
        if (nx < 0 || nz < 0 || nx >= N || nz >= this.nz) continue;
        const px = this.x0 + (nx + 0.5) * CELL;
        const pz = this.z0 + (nz + 0.5) * CELL;
        const d2 = (px - tx) * (px - tx) + (pz - tz) * (pz - tz);
        const inside = d2 <= SEED_R * SEED_R;
        if (!inside && d2 >= nearestD2) continue;
        for (let L = 0; L < LEVELS; L++) {
          const m = L * this.n + nz * N + nx;
          if (this.comp[m] !== this.main) continue;
          const f = this.floor[m];
          if (f > ty + STEP || f < ty - REACH_DOWN) continue;
          if (!this.lineClear(tx, tz, px, pz, ty)) continue;
          if (inside) {
            if (count < this.seedBuf.length) this.seedBuf[count++] = m;
          } else if (d2 < nearestD2) {
            nearestD2 = d2;
            nearest = m;
          }
          break;
        }
      }
    }
    if (count === 0 && nearest >= 0) this.seedBuf[count++] = nearest;
    return count;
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

    // Дейкстра с корзинами (Dial): шаг по прямой стоит C1, по диагонали — C2 ≈ C1·√2 (до
    // 07.12.2026 был BFS, где диагональ «стоила» как прямой шаг: из равных по числу шагов путей
    // поле брало первый попавшийся, и зомби обходили препятствие с дальней стороны и шли под
    // 45°). В корзине b — узлы цены cur, где cur mod NB = b; новые цены — cur + C1 или cur + C2,
    // в другие корзины. Устаревшие записи (цена узла с тех пор уменьшилась) пропускаются.
    const dist = this.dist;
    const bq = this.bq;
    const bn = this.bn;
    bn.fill(0);
    let pending = 0;
    dist[start] = 0;
    this.dirX[start] = 0;
    this.dirZ[start] = 0;
    bq[0][bn[0]++] = start;
    pending++;
    // игрок на островке (стойка бара, стол, скамья): зомби идут к узлам вокруг него
    if (this.comp[start] !== this.main) {
      const seeds = this.islandSeeds(tx, ty, tz, sx0, sz0);
      for (let i = 0; i < seeds; i++) {
        const m = this.seedBuf[i];
        if (dist[m] !== -1) continue;
        dist[m] = 0;
        this.dirX[m] = 0;
        this.dirZ[m] = 0;
        bq[0][bn[0]++] = m;
        pending++;
      }
    }

    for (let cur = 0; pending > 0; cur++) {
      const b = cur % NB;
      const q = bq[b];
      while (bn[b] > 0) {
        const u = q[--bn[b]];
        pending--;
        if (dist[u] !== cur) continue;
        const ci = u % n;
        const cx = ci % N;
        const cz = (ci / N) | 0;
        const h = this.floor[u];
        for (let dz = -1; dz <= 1; dz++) {
          for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dz === 0) continue;
            const nx = cx + dx;
            const nz = cz + dz;
            if (nx < 0 || nz < 0 || nx >= N || nz >= this.nz) continue;
            const j = nz * N + nx;
            const diag = dx !== 0 && dz !== 0;
            // диагональ не срезает угол препятствия или уступа
            if (diag && (!this.passable(cz * N + nx, h) || !this.passable(nz * N + cx, h))) continue;
            const nd = cur + (diag ? C2 : C1);
            for (let L = 0; L < LEVELS; L++) {
              const m = L * n + j;
              if (this.blocked[m] || (dist[m] !== -1 && dist[m] <= nd)) continue;
              if (Math.abs(this.floor[m] - h) > STEP) continue; // уступ — не шагнуть
              dist[m] = nd;
              this.dirX[m] = -dx; // шаг обратно — к игроку
              this.dirZ[m] = -dz;
              const bb = nd % NB;
              bq[bb][bn[bb]++] = m;
              pending++;
            }
          }
        }
      }
    }
  }
}

/** Отрезок на плоскости xz пересекает прямоугольник коллайдера (отсечение по осям). */
function segHitsBox(ax: number, az: number, bx: number, bz: number, c: AABBLike): boolean {
  let t0 = 0;
  let t1 = 1;
  const dx = bx - ax;
  const dz = bz - az;
  if (Math.abs(dx) < 1e-9) {
    if (ax < c.minX || ax > c.maxX) return false;
  } else {
    let ta = (c.minX - ax) / dx;
    let tb = (c.maxX - ax) / dx;
    if (ta > tb) [ta, tb] = [tb, ta];
    t0 = Math.max(t0, ta);
    t1 = Math.min(t1, tb);
    if (t0 > t1) return false;
  }
  if (Math.abs(dz) < 1e-9) return az >= c.minZ && az <= c.maxZ;
  let ta = (c.minZ - az) / dz;
  let tb = (c.maxZ - az) / dz;
  if (ta > tb) [ta, tb] = [tb, ta];
  return Math.max(t0, ta) <= Math.min(t1, tb);
}
