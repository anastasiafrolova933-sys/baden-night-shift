import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { AABB } from './Level';
import type { P2 } from './Kit';
import { MAIN_ONLY_LAYER } from './layers';

// Двери входов (с 04.12.2026): по умолчанию распахнуты, игрок закрывает и открывает их
// клавишей E (на телефоне — кнопкой «ДВЕРЬ»). Створка — отдельный меш на петле, поворот
// плавный. Закрытая створка — коллайдер (игрок и зомби упираются), открытая — нет.
// Поиск пути двери не учитывает: зомби идут к закрытой двери и ломятся в неё —
// если несколько секунд толкутся у двери, она распахивается.

export interface DoorSpec {
  building?: number;
  /** Ось петли (x, z). */
  hinge: P2;
  /** Единичный вектор от петли вдоль закрытой створки. */
  dir: P2;
  /** Куда распахивается (единичный, перпендикулярно стене). */
  openTo: P2;
  w: number;
  y0: number;
  h: number;
  kind: 'glass' | 'solid';
  /** Створки одной двери (двустворчатой) — общий ключ: открываются и закрываются вместе. */
  pair: string;
  /** Цвет профиля (рамы) створки. */
  frame?: number;
  /** Своё стекло полотна (например, тонированное бронзой у саун) вместо общего прозрачного. */
  glass?: THREE.Material;
  /** Цельностеклянное полотно без рамы (двери саун): только ручка-штанга и петли. */
  frameless?: boolean;
  /**
   * Дверь в глубине здания (сауны): в отражении воды не рисуется — сами сауны (интерьер)
   * там тоже не рисуются — и тень от солнца не отбрасывает. Минус три вызова отрисовки на дверь.
   */
  interior?: boolean;
}

interface Door {
  spec: DoorSpec;
  pivot: THREE.Group;
  thClosed: number;
  dTh: number;   // поворот от закрытого к открытому
  cur: number;   // 0 — закрыта, 1 — открыта
  target: number;
  cols: AABB[];
  /** Покачивание от попаданий пуль (рад) и его скорость. */
  wob: number;
  wobV: number;
}

interface Pair {
  key: string;
  doors: Door[];
  center: THREE.Vector3;
  pressure: number;
  bangT: number;
}

const OPEN_TIME = 0.45;   // с — створка проходит путь
const BREAK_TIME = 3.2;   // с — столько зомби должны ломиться, чтобы выбить дверь
const REACH = 2.3;        // м — дотянуться до двери

export class DoorSystem {
  readonly group = new THREE.Group();
  readonly raycastTargets: THREE.Object3D[] = [];
  private readonly pairs = new Map<string, Pair>();
  private readonly all: Door[] = [];
  /** Дверь распахнули силой (звук удара). */
  onBroken: ((at: THREE.Vector3) => void) | null = null;
  /** Игрок открыл или закрыл дверь (звук). */
  onToggle: ((at: THREE.Vector3, open: boolean) => void) | null = null;
  /** Зомби колотят в закрытую дверь (глухие удары). */
  onBang: ((at: THREE.Vector3) => void) | null = null;

  constructor(specs: DoorSpec[], glass: THREE.Material, colliders: AABB[]) {
    const solid = new THREE.MeshStandardMaterial({ color: 0x2b2e33, roughness: 0.6 });
    const frames = new Map<number, THREE.Material>();
    for (const s of specs) {
      const frameColor = s.frame ?? 0x3e4b5b;
      let frame = frames.get(frameColor);
      if (!frame) {
        frame = new THREE.MeshStandardMaterial({ color: frameColor, roughness: 0.38, metalness: 0.65 });
        frames.set(frameColor, frame);
      }
      const pivot = new THREE.Group();
      pivot.position.set(s.hinge[0], s.y0, s.hinge[1]);
      const w = s.w;
      const h = s.h;
      // местные оси створки: x — от петли вдоль полотна, y — вверх, z — толщина.
      // Профиль и ручки — один меш, полотно (стекло или глухое) — второй
      const parts = s.frameless
        ? [0.25, h - 0.25].map((y) => new THREE.BoxGeometry(0.09, 0.12, 0.035).translate(0.05, y, 0)) // петли
        : [
            new THREE.BoxGeometry(w, 0.09, 0.06).translate(w / 2, 0.045, 0),
            new THREE.BoxGeometry(w, 0.09, 0.06).translate(w / 2, h - 0.045, 0),
            new THREE.BoxGeometry(0.07, h, 0.06).translate(0.035, h / 2, 0),
            new THREE.BoxGeometry(0.07, h, 0.06).translate(w - 0.035, h / 2, 0),
          ];
      // ручка-скоба с обеих сторон у свободного края (у саун — длинная штанга, как на фото)
      const [hy0, hy1] = s.frameless ? [0.55, 1.75] : [0.65, 1.45];
      for (const side of [-1, 1]) {
        parts.push(new THREE.BoxGeometry(0.03, hy1 - hy0 + 0.1, 0.03).translate(w - 0.16, (hy0 + hy1) / 2, side * 0.075));
        for (const y of [hy0, hy1]) parts.push(new THREE.BoxGeometry(0.025, 0.025, 0.05).translate(w - 0.16, y, side * 0.05));
      }
      const frameMesh = new THREE.Mesh(mergeGeometries(parts)!, frame);
      frameMesh.castShadow = true;
      // цельное стекло — почти во всё полотно (зазоры 1 см), в раме — меньше на профиль
      const inset = s.frameless ? 0.02 : 0.12;
      const pane = s.kind === 'glass'
        ? new THREE.Mesh(new THREE.BoxGeometry(w - inset, h - inset - 0.04, 0.02).translate(w / 2, h / 2, 0), s.glass ?? glass)
        : new THREE.Mesh(new THREE.BoxGeometry(w - 0.12, h - 0.16, 0.045).translate(w / 2, h / 2, 0), solid);
      pane.castShadow = s.kind !== 'glass';
      if (s.interior) {
        frameMesh.layers.set(MAIN_ONLY_LAYER); // пули и камера проверяют все слои — попадания остаются
        pane.layers.set(MAIN_ONLY_LAYER);
        frameMesh.castShadow = false;
      }
      pivot.add(frameMesh, pane);
      this.raycastTargets.push(frameMesh, pane);
      // номер створки: пуля толкает створку (kick), след от пули едет вместе с ней
      frameMesh.userData.doorLeaf = this.all.length;
      pane.userData.doorLeaf = this.all.length;
      const thClosed = Math.atan2(-s.dir[1], s.dir[0]);
      const thOpen = Math.atan2(-s.openTo[1], s.openTo[0]);
      let dTh = thOpen - thClosed;
      dTh = Math.atan2(Math.sin(dTh), Math.cos(dTh));
      // закрытая створка: полоски-коллайдеры вдоль полотна (выключены, пока дверь открыта)
      const b: P2 = [s.hinge[0] + s.dir[0] * w, s.hinge[1] + s.dir[1] * w];
      const cols = strips(s.hinge, b, s.y0, s.y0 + h, 0.14);
      for (const c of cols) {
        c.off = true;
        c.door = true;
        c.building = s.building;
        colliders.push(c);
      }
      const door: Door = { spec: s, pivot, thClosed, dTh, cur: 1, target: 1, cols, wob: 0, wobV: 0 };
      this.apply(door);
      this.group.add(pivot);
      this.all.push(door);
      let pair = this.pairs.get(s.pair);
      if (!pair) {
        pair = { key: s.pair, doors: [], center: new THREE.Vector3(), pressure: 0, bangT: 0 };
        this.pairs.set(s.pair, pair);
      }
      pair.doors.push(door);
    }
    for (const p of this.pairs.values()) {
      for (const d of p.doors) {
        p.center.x += d.spec.hinge[0] + (d.spec.dir[0] * d.spec.w) / 2;
        p.center.z += d.spec.hinge[1] + (d.spec.dir[1] * d.spec.w) / 2;
        p.center.y += d.spec.y0;
      }
      p.center.divideScalar(p.doors.length);
    }
  }

  private apply(d: Door): void {
    const e = d.cur * d.cur * (3 - 2 * d.cur);
    d.pivot.rotation.y = d.thClosed + d.dTh * e + d.wob;
  }

  /** Пуля попала в створку: толчок по ходу пули (створка качнётся на петлях). */
  kick(leaf: number, bulletDir: THREE.Vector3): void {
    const d = this.all[leaf];
    if (!d) return;
    // нормаль полотна в мире (местная +z): поворот на +θ уводит свободный край к −z
    const th = d.pivot.rotation.y;
    const push = bulletDir.x * Math.sin(th) + bulletDir.z * Math.cos(th);
    // закрытая створка упирается в коробку — почти не качается
    d.wobV -= Math.sign(push) * (d.cur > 0.5 ? 1.4 : 0.35);
  }

  /** Ближайшая дверь в пределах досягаемости (для подсказки и переключения). */
  nearest(pos: THREE.Vector3): { open: boolean; key: string } | null {
    let best: Pair | null = null;
    let bestD = REACH;
    for (const p of this.pairs.values()) {
      if (!p.doors[0].pivot.visible) continue;
      if (Math.abs(pos.y - p.center.y) > 1.6) continue;
      const d = Math.hypot(pos.x - p.center.x, pos.z - p.center.z);
      if (d < bestD) {
        bestD = d;
        best = p;
      }
    }
    return best ? { open: best.doors[0].target > 0.5, key: best.key } : null;
  }

  /** Открыть/закрыть ближайшую дверь; true — переключили. */
  toggleNear(pos: THREE.Vector3): boolean {
    const n = this.nearest(pos);
    if (!n) return false;
    const pair = this.pairs.get(n.key)!;
    this.set(pair, !n.open);
    this.onToggle?.(pair.center, !n.open);
    this.onChange?.(n.key, !n.open);
    return true;
  }

  onChange?: (key: string, open: boolean) => void;

  sync(key: string, open: boolean): void {
    const pair = this.pairs.get(key);
    if (pair?.doors[0].pivot.visible) this.set(pair, open);
  }

  removeBuilding(id: number) {
    for (const p of this.pairs.values()) if (p.doors[0].spec.building === id) {
      this.set(p, true);
      for (const d of p.doors) d.pivot.visible = false;
    }
  }

  private set(pair: Pair, open: boolean): void {
    pair.pressure = 0;
    for (const d of pair.doors) {
      d.target = open ? 1 : 0;
      // коллайдер включается сразу при закрытии (стоящих в проёме вытолкнет) и сразу
      // снимается при открытии
      for (const c of d.cols) c.off = open;
    }
  }

  /** Анимация створок и «напор» зомби на закрытые двери. */
  update(dt: number, zombies: ReadonlyArray<THREE.Vector3>, time: number): void {
    for (const d of this.all) {
      if (d.cur !== d.target) {
        const step = dt / OPEN_TIME;
        d.cur = d.target > d.cur ? Math.min(d.target, d.cur + step) : Math.max(d.target, d.cur - step);
      }
      if (d.wob !== 0 || d.wobV !== 0) {
        // затухающее покачивание (пружина петли)
        d.wobV += (-40 * d.wob - 5 * d.wobV) * dt;
        d.wob += d.wobV * dt;
        if (Math.abs(d.wob) < 1e-4 && Math.abs(d.wobV) < 1e-3) d.wob = d.wobV = 0;
      }
      this.apply(d);
    }
    for (const p of this.pairs.values()) {
      if (p.doors[0].target > 0.5) continue;
      let pushing = 0;
      for (const z of zombies) {
        if (Math.abs(z.y - p.center.y) < 1.6 && Math.hypot(z.x - p.center.x, z.z - p.center.z) < 1.6) pushing++;
      }
      // чем больше толпа, тем быстрее поддаётся
      p.pressure = pushing > 0 ? p.pressure + dt * Math.min(2.5, 0.75 + 0.25 * pushing) : Math.max(0, p.pressure - dt * 0.5);
      if (pushing > 0) {
        p.bangT -= dt;
        if (p.bangT <= 0) {
          p.bangT = 0.45 + Math.random() * 0.5;
          this.onBang?.(p.center);
        }
        // створки дрожат от ударов
        const k = 0.02 + 0.03 * Math.min(1, p.pressure / BREAK_TIME);
        for (const d of p.doors) d.pivot.rotation.y += Math.sin(time * 31 + d.spec.hinge[0] * 7) * k * (d.dTh > 0 ? 1 : -1);
      }
      if (p.pressure > BREAK_TIME) {
        this.set(p, true);
        this.onBroken?.(p.center);
      }
    }
  }

  /**
   * Отрезок (a → b) на высоте y пересекает закрытую створку? Проверка по коллайдерам
   * закрытых дверей (их всего десяток — дёшево).
   */
  blocks(ax: number, az: number, bx: number, bz: number, y: number): boolean {
    for (const d of this.all) {
      if (d.target > 0.5) continue;
      for (const c of d.cols) {
        if (y < c.minY || y > c.maxY + 1.0) continue;
        if (segHitsBox(ax, az, bx, bz, c)) return true;
      }
    }
    return false;
  }

  /** Новая игра: все двери снова распахнуты. */
  reset(): void {
    for (const p of this.pairs.values()) this.set(p, true);
    for (const d of this.all) {
      d.pivot.visible = true;
      d.cur = 1;
      d.wob = d.wobV = 0;
      this.apply(d);
    }
  }
}

/** Отрезок на плоскости xz пересекает прямоугольник коллайдера (метод отсечения по осям). */
function segHitsBox(ax: number, az: number, bx: number, bz: number, c: AABB): boolean {
  let t0 = 0;
  let t1 = 1;
  const dx = bx - ax;
  const dz = bz - az;
  for (const [p, d, lo, hi] of [[ax, dx, c.minX, c.maxX], [az, dz, c.minZ, c.maxZ]]) {
    if (Math.abs(d) < 1e-9) {
      if (p < lo || p > hi) return false;
      continue;
    }
    let ta = (lo - p) / d;
    let tb = (hi - p) / d;
    if (ta > tb) [ta, tb] = [tb, ta];
    t0 = Math.max(t0, ta);
    t1 = Math.min(t1, tb);
    if (t0 > t1) return false;
  }
  return true;
}

/** Коллайдер косой створки — полосками по 0,5 м (как Kit.segCollide). */
function strips(a: P2, c: P2, y0: number, y1: number, th: number): AABB[] {
  const out: AABB[] = [];
  const dx = c[0] - a[0];
  const dz = c[1] - a[1];
  const axis = Math.abs(dx) < 1e-3 || Math.abs(dz) < 1e-3;
  const n = axis ? 1 : Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.5));
  for (let i = 0; i < n; i++) {
    const px = a[0] + (dx * i) / n;
    const pz = a[1] + (dz * i) / n;
    const qx = a[0] + (dx * (i + 1)) / n;
    const qz = a[1] + (dz * (i + 1)) / n;
    out.push({
      minX: Math.min(px, qx) - th / 2, maxX: Math.max(px, qx) + th / 2,
      minY: y0, maxY: y1,
      minZ: Math.min(pz, qz) - th / 2, maxZ: Math.max(pz, qz) + th / 2,
    });
  }
  return out;
}
