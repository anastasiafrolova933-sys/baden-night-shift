import type { AABB, Level } from './Level';

const CELL = 4; // м — корзины по плану
const MIN_H = 1.8; // ниже (бортики, стойки баров, скамьи, столы) — звук проходит поверху
const MIN_W = 0.45; // тоньше с обеих сторон (фонарные столбы, стойки шатра) — звук огибает
const SKIN = 0.25; // м у концов отрезка не считаем: пуля попала в стену — звук у стены, а не за ней
const SAME_WALL = 0.6; // м — попадания ближе этого по отрезку — одна стена (косую уровень хранит полосками)
const MAX_HITS = 12;

/**
 * Стены между слушателем и источником звука — для «глухо за стеной» (Sound.place).
 * Отрезок в 3D против высоких коллайдеров уровня (стены, перегородки, стекло фасадов) плюс
 * закрытые двери. Коллайдеры неподвижны (створки и шезлонги в allColliders не входят) —
 * корзины строятся один раз и заново, когда в стене открылся проём или закрылся (разбитое
 * стекло, Level.wallsVersion); запрос — обход клеток вдоль отрезка, десятки проверок коробок.
 */
export class Occlusion {
  private boxes: AABB[] = [];
  private readonly cells = new Map<number, number[]>();
  private seen = new Uint32Array(0);
  /** Версия стен уровня, по которой собраны корзины. */
  private ver = -1;
  private stamp = 0;
  /** Участки отрезка внутри коробок (доли t) — для склейки полосок одной стены. */
  private readonly hitLo = new Float64Array(MAX_HITS);
  private readonly hitHi = new Float64Array(MAX_HITS);

  constructor(private readonly level: Level) {
    this.build();
  }

  private build(): void {
    this.ver = this.level.wallsVersion;
    this.boxes = [];
    this.cells.clear();
    for (const c of this.level.allColliders()) {
      if (c.off || c.maxY - c.minY < MIN_H) continue;
      if (c.maxX - c.minX < MIN_W && c.maxZ - c.minZ < MIN_W) continue;
      const i = this.boxes.push(c) - 1;
      for (let x = cellOf(c.minX); x <= cellOf(c.maxX); x++) {
        for (let z = cellOf(c.minZ); z <= cellOf(c.maxZ); z++) {
          const k = key(x, z);
          const list = this.cells.get(k);
          if (list) list.push(i);
          else this.cells.set(k, [i]);
        }
      }
    }
    this.seen = new Uint32Array(this.boxes.length);
  }

  /** Сколько стен на отрезке a → b (считаем до max): 0 — слышно напрямую. */
  walls(ax: number, ay: number, az: number, bx: number, by: number, bz: number, max = 2): number {
    if (this.ver !== this.level.wallsVersion) this.build();
    const dx = bx - ax;
    const dy = by - ay;
    const dz = bz - az;
    const len = Math.hypot(dx, dy, dz);
    if (len < 2 * SKIN) return 0;
    const t0 = SKIN / len;
    const t1 = 1 - t0;
    const stamp = ++this.stamp;
    let k = 0; // сколько коробок задето
    // клетки вдоль отрезка по порядку (обход сетки Amanatides–Woo), t — доля отрезка
    let cx = cellOf(ax);
    let cz = cellOf(az);
    const sx = dx > 0 ? 1 : -1;
    const sz = dz > 0 ? 1 : -1;
    const adx = Math.abs(dx);
    const adz = Math.abs(dz);
    const tdx = adx > 1e-9 ? CELL / adx : Infinity;
    const tdz = adz > 1e-9 ? CELL / adz : Infinity;
    let tmx = adx > 1e-9 ? (sx > 0 ? (cx + 1) * CELL - ax : ax - cx * CELL) / adx : Infinity;
    let tmz = adz > 1e-9 ? (sz > 0 ? (cz + 1) * CELL - az : az - cz * CELL) / adz : Infinity;
    scan: for (let guard = 0; guard < 512; guard++) {
      const list = this.cells.get(key(cx, cz));
      if (list) {
        for (const i of list) {
          if (this.seen[i] === stamp) continue;
          this.seen[i] = stamp;
          if (!segBox(ax, ay, az, dx, dy, dz, t0, t1, this.boxes[i])) continue;
          this.hitLo[k] = _lo;
          this.hitHi[k] = _hi;
          if (++k === MAX_HITS) break scan;
        }
      }
      if (Math.min(tmx, tmz) > 1) break; // следующая граница клетки уже за концом отрезка
      if (tmx < tmz) {
        tmx += tdx;
        cx += sx;
      } else {
        tmz += tdz;
        cz += sz;
      }
    }
    let n = this.clusters(k, SAME_WALL / len);
    if (n < max && this.level.doors.blocks(ax, az, bx, bz, (ay + by) / 2)) n++;
    return Math.min(n, max);
  }

  /** Сколько отдельных стен среди k задетых коробок: участки ближе gap друг к другу — одна стена. */
  private clusters(k: number, gap: number): number {
    const lo = this.hitLo;
    const hi = this.hitHi;
    for (let i = 1; i < k; i++) { // вставками по входу — коробок единицы
      const l = lo[i];
      const h = hi[i];
      let j = i - 1;
      for (; j >= 0 && lo[j] > l; j--) {
        lo[j + 1] = lo[j];
        hi[j + 1] = hi[j];
      }
      lo[j + 1] = l;
      hi[j + 1] = h;
    }
    let n = 0;
    let end = -Infinity;
    for (let i = 0; i < k; i++) {
      if (lo[i] > end + gap) n++;
      end = Math.max(end, hi[i]);
    }
    return n;
  }
}

const cellOf = (v: number): number => Math.floor(v / CELL);
const key = (x: number, z: number): number => (x + 4096) * 8192 + (z + 4096);

let _lo = 0;
let _hi = 1;

/** Одна ось отсечения: сужает [_lo, _hi] до части отрезка внутри слоя min…max. */
function slab(a: number, d: number, min: number, max: number): boolean {
  if (Math.abs(d) < 1e-9) return a >= min && a <= max;
  let u = (min - a) / d;
  let v = (max - a) / d;
  if (u > v) {
    const w = u;
    u = v;
    v = w;
  }
  if (u > _lo) _lo = u;
  if (v < _hi) _hi = v;
  return _lo <= _hi;
}

/** Отрезок a + d·t при t ∈ [t0, t1] задевает коробку (отсечение по трём осям). */
function segBox(
  ax: number, ay: number, az: number, dx: number, dy: number, dz: number,
  t0: number, t1: number, c: AABB
): boolean {
  _lo = t0;
  _hi = t1;
  return slab(ax, dx, c.minX, c.maxX) && slab(ay, dy, c.minY, c.maxY) && slab(az, dz, c.minZ, c.maxZ);
}
