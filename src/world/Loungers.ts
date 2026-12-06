import * as THREE from 'three';
import type { AABB, Level } from './Level';
import type { Sound } from '../core/Sound';

// Подвижные шезлонги (с 05.12.2026). Лёгкий пластик: пуля дёргает шезлонг (наклон-
// вздрагивание и сдвиг, от дроби — подскок), герой и зомби его отпихивают — шезлонг
// уезжает и разворачивается, упираясь в стены, соседей и край чаши (в воду не падает).
// Персонажей шезлонги не держат: их коллайдеры выключены (off), а толчок решается здесь —
// шезлонг сдвигается на SHARE проникновения, толкающий — на остаток. Поиск пути зомби
// шезлонгов не видит (movable, с 06.12.2026): зомби идут напрямик и расталкивают их.

/** Кто толкает: позиция (сдвигается при упоре) и радиус. */
export interface Pusher { pos: THREE.Vector3; r: number; }

/** Пуля попала в подвижный предмет (Weapon ищет это в userData.dynamic меша). */
export interface DynamicTarget {
  hit(instanceId: number | undefined, point: THREE.Vector3, dir: THREE.Vector3, power: number): void;
}

const CX = -0.1;            // центр ложа вдоль длины (изголовье — на +X)
const HX = 0.875;           // полудлина и полуширина пятна
const HZ = 0.33;
const CIRCLES = [-0.55, 0.35]; // круги для стен и соседей (вдоль длины)
const CR = 0.33;
const INERTIA = 0.29;       // (L² + W²) / 12 на единицу массы
const SHARE = 0.75;         // доля проникновения, на которую уезжает шезлонг
const WALL_R = 3.5;         // стены и мебель, которые шезлонг «знает», — в этом радиусе от места

interface Lounger {
  hx: number; hz: number; hyaw: number;
  x: number; z: number; yaw: number;
  vx: number; vz: number; w: number;
  tilt: number; tiltV: number; ax: number; az: number;
  hop: number; hopV: number;
  awake: boolean;
  col: AABB;
  walls: AABB[];
}

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _qt = new THREE.Quaternion();
const _p = new THREE.Vector3();
const _one = new THREE.Vector3(1, 1, 1);
const _y = new THREE.Vector3(0, 1, 0);
const _ax = new THREE.Vector3();

export class LoungerSet implements DynamicTarget {
  private readonly items: Lounger[];
  private level: Level | null = null;
  private sound: Sound | null = null;
  private listener: THREE.Vector3 | null = null;
  private boundsDirty = false;

  constructor(private mesh: THREE.InstancedMesh, spots: ReadonlyArray<{ x: number; z: number; yaw: number }>, cols: AABB[]) {
    this.items = spots.map((s, i) => ({
      hx: s.x, hz: s.z, hyaw: s.yaw,
      x: s.x, z: s.z, yaw: s.yaw,
      vx: 0, vz: 0, w: 0,
      tilt: 0, tiltV: 0, ax: 1, az: 0,
      hop: 0, hopV: 0,
      awake: false,
      col: cols[i],
      walls: [],
    }));
    // персонажей не держат — толчок решает update(); стоять на шезлонге больше нельзя;
    // поиск пути их не видит (Level.allColliders)
    for (const c of cols) {
      c.off = true;
      c.movable = true;
    }
  }

  /** Уровень (стены, чаши), звук и слушатель — после постройки уровня. */
  attach(level: Level, sound: Sound, listener: THREE.Vector3): void {
    this.level = level;
    this.sound = sound;
    this.listener = listener;
    const own = new Set<AABB>(this.items.map((l) => l.col));
    const all = level.allColliders();
    for (const l of this.items) {
      l.walls = all.filter((c) => !own.has(c) && !c.off
        && c.maxX > l.hx - WALL_R && c.minX < l.hx + WALL_R && c.maxZ > l.hz - WALL_R && c.minZ < l.hz + WALL_R
        && c.maxY > 0.3 && c.minY < 0.45);
    }
  }

  /** Новая игра: все шезлонги — на свои места. */
  reset(): void {
    this.items.forEach((l, i) => {
      l.x = l.hx; l.z = l.hz; l.yaw = l.hyaw;
      l.vx = l.vz = l.w = 0;
      l.tilt = l.tiltV = l.hop = l.hopV = 0;
      l.awake = false;
      this.write(l, i);
    });
    this.mesh.instanceMatrix.needsUpdate = true;
    this.refreshBounds();
  }

  hit(id: number | undefined, point: THREE.Vector3, dir: THREE.Vector3, power: number): void {
    const l = id === undefined ? undefined : this.items[id];
    if (!l) return;
    let hx = dir.x;
    let hz = dir.z;
    const hl = Math.hypot(hx, hz);
    if (hl < 1e-4) return;
    hx /= hl;
    hz /= hl;
    const j = power * 0.18 * hl;
    l.vx += hx * j;
    l.vz += hz * j;
    const c = Math.cos(l.yaw);
    const s = Math.sin(l.yaw);
    const rx = point.x - (l.x + CX * c);
    const rz = point.z - (l.z - CX * s);
    l.w += ((rz * hx - rx * hz) * j / INERTIA) * 0.45;
    // вздрагивание: верх уходит от стрелка (ось — поперёк выстрела)
    if (Math.abs(l.tilt) < 0.01) {
      l.ax = hz;
      l.az = -hx;
    }
    l.tiltV = Math.min(5, l.tiltV + power * 0.9);
    l.hopV += power * 0.12;
    l.awake = true;
  }

  update(dt: number, pushers: ReadonlyArray<Pusher>): void {
    if (!this.level) return;
    let dirty = false;
    for (let i = 0; i < this.items.length; i++) {
      const l = this.items[i];
      let touched = false;
      for (const p of pushers) touched = this.push(l, i, p, dt) || touched;
      if (!l.awake && !touched) continue;
      l.awake = true;
      const x0 = l.x;
      const z0 = l.z;
      const yaw0 = l.yaw;
      l.x += l.vx * dt;
      l.z += l.vz * dt;
      l.yaw += l.w * dt;
      const f = Math.exp(-4 * dt);
      l.vx *= f;
      l.vz *= f;
      l.w *= Math.exp(-5 * dt);
      // наклон — жёсткая пружина с затуханием (пластик «дрожит» и встаёт на ножки)
      l.tiltV += (-160 * l.tilt - 11 * l.tiltV) * dt;
      l.tilt += l.tiltV * dt;
      if (l.hop > 0 || l.hopV > 0) {
        l.hopV -= 9.8 * dt;
        l.hop += l.hopV * dt;
        if (l.hop <= 0) {
          if (l.hopV < -0.6) this.knock(l, -l.hopV);
          l.hop = 0;
          l.hopV = l.hopV < -0.5 ? -l.hopV * 0.25 : 0;
        }
      }
      this.solve(l, i, x0, z0, yaw0);
      this.write(l, i);
      dirty = true;
      if (!touched && Math.abs(l.vx) + Math.abs(l.vz) < 0.01 && Math.abs(l.w) < 0.01
        && Math.abs(l.tilt) < 0.002 && Math.abs(l.tiltV) < 0.02 && l.hop === 0 && l.hopV === 0) {
        l.awake = false;
        l.tilt = l.tiltV = 0;
        this.write(l, i);
        this.boundsDirty = true;
      }
    }
    if (dirty) this.mesh.instanceMatrix.needsUpdate = true;
    if (this.boundsDirty && !this.items.some((l) => l.awake)) this.refreshBounds();
  }

  /**
   * Толчок персонажем: пятно шезлонга (прямоугольник) против круга персонажа. Шезлонг
   * уезжает на SHARE проникновения и поворачивается вокруг центра, а то, что он не смог
   * (стена, сосед, край чаши), — достаётся толкающему.
   */
  private push(l: Lounger, i: number, p: Pusher, dt: number): boolean {
    const dx = p.pos.x - l.x;
    const dz = p.pos.z - l.z;
    const reach = 1.05 + p.r; // дальняя точка пятна от начала координат шезлонга — 1,03 м
    if (dx * dx + dz * dz > reach * reach) return false;
    const c = Math.cos(l.yaw);
    const s = Math.sin(l.yaw);
    const lx = dx * c - dz * s;
    const lz = dx * s + dz * c;
    if (Math.abs(lx - CX) > HX + p.r || Math.abs(lz) > HZ + p.r) return false;
    const qx = Math.min(Math.max(lx, CX - HX), CX + HX);
    const qz = Math.min(Math.max(lz, -HZ), HZ);
    let nx = lx - qx;
    let nz = lz - qz;
    const d = Math.hypot(nx, nz);
    let pen: number;
    if (d > 1e-6) {
      if (d >= p.r) return false;
      pen = p.r - d;
      nx /= d;
      nz /= d;
    } else {
      // центр внутри пятна — выход по ближайшей стороне
      const ex = HX - Math.abs(lx - CX);
      const ez = HZ - Math.abs(lz);
      if (ex < ez) { nx = Math.sign(lx - CX) || 1; nz = 0; pen = ex + p.r; } else { nx = 0; nz = Math.sign(lz) || 1; pen = ez + p.r; }
    }
    // нормаль и плечо — в мир (локальная X → (c, −s), Z → (s, c))
    const wx = nx * c + nz * s;
    const wz = -nx * s + nz * c;
    const rlx = qx - CX;
    const rx = rlx * c + qz * s;
    const rz = -rlx * s + qz * c;
    const mx = -wx * pen * SHARE;
    const mz = -wz * pen * SHARE;
    const x0 = l.x;
    const z0 = l.z;
    const yaw0 = l.yaw;
    l.x += mx;
    l.z += mz;
    l.yaw += THREE.MathUtils.clamp(((rz * mx - rx * mz) / INERTIA) * 0.35, -0.08, 0.08);
    l.vx += (mx / dt - l.vx) * 0.3;
    l.vz += (mz / dt - l.vz) * 0.3;
    this.solve(l, i, x0, z0, yaw0);
    const moved = (l.x - x0) * -wx + (l.z - z0) * -wz;
    const rest = Math.max(0, pen - moved);
    p.pos.x += wx * rest;
    p.pos.z += wz * rest;
    return true;
  }

  /** Стены и мебель, соседние шезлонги, край чаши (в воду шезлонг не съезжает). */
  private solve(l: Lounger, i: number, x0: number, z0: number, yaw0: number): void {
    const level = this.level!;
    for (const off of CIRCLES) {
      const c = Math.cos(l.yaw);
      const s = Math.sin(l.yaw);
      const px = l.x + off * c;
      const pz = l.z - off * s;
      for (const w of l.walls) {
        const cx = Math.min(Math.max(px, w.minX), w.maxX);
        const cz = Math.min(Math.max(pz, w.minZ), w.maxZ);
        let nx = px - cx;
        let nz = pz - cz;
        const d2 = nx * nx + nz * nz;
        if (d2 >= CR * CR) continue;
        let pen: number;
        if (d2 > 1e-10) {
          const d = Math.sqrt(d2);
          nx /= d;
          nz /= d;
          pen = CR - d;
        } else {
          nx = Math.sign(px - (w.minX + w.maxX) / 2) || 1;
          nz = 0;
          pen = CR;
        }
        l.x += nx * pen;
        l.z += nz * pen;
        const vn = l.vx * nx + l.vz * nz;
        if (vn < 0) {
          l.vx -= vn * nx * 1.3;
          l.vz -= vn * nz * 1.3;
        }
      }
    }
    // соседние шезлонги — круги против кругов; сосед просыпается и тоже едет
    for (let j = 0; j < this.items.length; j++) {
      if (j === i) continue;
      const o = this.items[j];
      if (Math.abs(o.x - l.x) > 2.4 || Math.abs(o.z - l.z) > 2.4) continue;
      for (const a of CIRCLES) {
        const ax = l.x + a * Math.cos(l.yaw);
        const az = l.z - a * Math.sin(l.yaw);
        for (const b of CIRCLES) {
          const bx = o.x + b * Math.cos(o.yaw);
          const bz = o.z - b * Math.sin(o.yaw);
          let nx = ax - bx;
          let nz = az - bz;
          const d = Math.hypot(nx, nz);
          if (d >= 2 * CR || d < 1e-6) continue;
          nx /= d;
          nz /= d;
          const half = (2 * CR - d) / 2;
          l.x += nx * half;
          l.z += nz * half;
          o.x -= nx * half;
          o.z -= nz * half;
          o.vx -= nx * half * 6;
          o.vz -= nz * half * 6;
          o.awake = true;
        }
      }
    }
    // край чаши: если хоть один круг над водой — назад, скорость гасим
    for (const off of CIRCLES) {
      const px = l.x + off * Math.cos(l.yaw);
      const pz = l.z - off * Math.sin(l.yaw);
      if (level.swimFloorAt(px, pz, CR - 0.08) !== null || level.isInWater(px, pz)) {
        l.x = x0;
        l.z = z0;
        l.yaw = yaw0;
        l.vx = l.vz = l.w = 0;
        break;
      }
    }
  }

  /** Стук ножек о настил после подскока. */
  private knock(l: Lounger, v: number): void {
    if (!this.sound || !this.listener) return;
    const d = Math.hypot(l.x - this.listener.x, l.z - this.listener.z);
    if (d < 25) this.sound.impact('wood', Math.min(1, v / 2) * (1 - d / 25), { x: l.x, y: l.hop + 0.2, z: l.z });
  }

  private write(l: Lounger, i: number): void {
    _q.setFromAxisAngle(_y, l.yaw);
    if (l.tilt !== 0) _q.premultiply(_qt.setFromAxisAngle(_ax.set(l.ax, 0, l.az), l.tilt));
    _m.compose(_p.set(l.x, l.hop, l.z), _q, _one);
    this.mesh.setMatrixAt(i, _m);
    // коллайдер (выключен для персонажей) — габарит повёрнутого пятна: для гильз и порядка
    const c = Math.abs(Math.cos(l.yaw));
    const s = Math.abs(Math.sin(l.yaw));
    const ex = HX * c + HZ * s;
    const ez = HX * s + HZ * c;
    const mx = l.x + CX * Math.cos(l.yaw);
    const mz = l.z - CX * Math.sin(l.yaw);
    l.col.minX = mx - ex;
    l.col.maxX = mx + ex;
    l.col.minZ = mz - ez;
    l.col.maxZ = mz + ez;
  }

  private refreshBounds(): void {
    this.boundsDirty = false;
    this.mesh.computeBoundingSphere();
    if (this.mesh.boundingBox) this.mesh.computeBoundingBox();
  }
}
