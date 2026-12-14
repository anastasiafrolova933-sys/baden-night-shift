import * as THREE from 'three';
import type { AABB } from './Level';
import { applyWorldUV } from './Surfaces';
import { MAIN_ONLY_LAYER } from './layers';
import { Batch } from './Interior';

// Набор для зданий из склеенных по материалам мешей — тот же подход, что в Wing.ts,
// вынесенный отдельно (им строится банный комплекс, Bath.ts):
//   S  — оболочка: видна в отражении воды и отбрасывает тени;
//   IN — интерьер: только основная камера, без теней (внутри солнца нет).
// Коллайдеры — осевые боксы; косые стены и повёрнутые предметы — полосками по контуру.

export type P2 = [number, number];

export interface KitOpts {
  collide?: boolean;
  uv?: number;          // метров на тайл (UV по мировым координатам)
  rotateUV?: boolean;
  localUV?: boolean;     // держать шаг профиля при повороте дома
  solid?: boolean;      // в цели лучей (камера, пули); по умолчанию = collide
  shadow?: boolean;
}

export class Kit {
  readonly S = new Batch();
  readonly IN = new Batch();
  readonly colliders: AABB[] = [];

  /** painted — материал с цветами вершин: мелкие разноцветные предметы одним вызовом отрисовки. */
  constructor(private readonly painted: THREE.Material) {}

  addCol(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number): void {
    this.colliders.push({ minX: Math.min(x0, x1), maxX: Math.max(x0, x1), minY: y0, maxY: y1, minZ: Math.min(z0, z1), maxZ: Math.max(z0, z1) });
  }

  /** Осевой брус по границам (порядок координат любой). */
  box(b: Batch, mat: THREE.Material, xa: number, xb: number, y0: number, y1: number, za: number, zb: number, o: KitOpts = {}): void {
    const x0 = Math.min(xa, xb);
    const x1 = Math.max(xa, xb);
    const z0 = Math.min(za, zb);
    const z1 = Math.max(za, zb);
    const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0);
    g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    if (o.uv) applyWorldUV(g, new THREE.Vector3(), o.uv, o.rotateUV);
    b.add(mat, g, o.solid ?? !!o.collide, o.shadow ?? true);
    if (o.collide) this.addCol(x0, x1, y0, y1, z0, z1);
  }

  /** Брус по отрезку a→b (стена, стекло, рама): толщина th поперёк, высоты y0..y1. */
  seg(b: Batch, mat: THREE.Material, a: P2, c: P2, y0: number, y1: number, th: number, o: KitOpts = {}): void {
    const dx = c[0] - a[0];
    const dz = c[1] - a[1];
    const len = Math.hypot(dx, dz);
    if (len < 1e-4) return;
    const g = new THREE.BoxGeometry(len, y1 - y0, th);
    g.rotateY(-Math.atan2(dz, dx));
    g.translate((a[0] + c[0]) / 2, (y0 + y1) / 2, (a[1] + c[1]) / 2);
    if (o.uv) applyWorldUV(g, new THREE.Vector3(), o.uv, o.rotateUV);
    b.add(mat, g, o.solid ?? !!o.collide, o.shadow ?? true);
    if (o.collide) this.segCollide(a, c, y0, y1, th);
  }

  /** Коллайдер косой стены — полосками по 0,5 м (боксы осевые). */
  segCollide(a: P2, c: P2, y0: number, y1: number, th: number, fall?: number): void {
    const dx = c[0] - a[0];
    const dz = c[1] - a[1];
    const axis = Math.abs(dx) < 1e-3 || Math.abs(dz) < 1e-3;
    const n = axis ? 1 : Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.5));
    for (let i = 0; i < n; i++) {
      const px = a[0] + (dx * i) / n;
      const pz = a[1] + (dz * i) / n;
      const qx = a[0] + (dx * (i + 1)) / n;
      const qz = a[1] + (dz * (i + 1)) / n;
      this.addCol(Math.min(px, qx) - th / 2, Math.max(px, qx) + th / 2, y0, y1, Math.min(pz, qz) - th / 2, Math.max(pz, qz) + th / 2);
      if (fall) this.colliders[this.colliders.length - 1].fall = fall;
    }
  }

  /** Коллайдер по многоугольнику — полосами (для повёрнутых блоков и ступеней). */
  polyCollide(poly: P2[], y0: number, y1: number, step = 0.25): void {
    for (const c of scanStrips(poly, y0, y1, step)) this.colliders.push(c);
  }

  /** Плита по многоугольнику (x, z), низ y0, верх y1. */
  prism(b: Batch, mat: THREE.Material, poly: P2[], y0: number, y1: number, o: KitOpts = {}): void {
    const shape = new THREE.Shape(poly.map(([x, z]) => new THREE.Vector2(x, -z)));
    const g = new THREE.ExtrudeGeometry(shape, { depth: y1 - y0, bevelEnabled: false });
    g.rotateX(-Math.PI / 2);
    g.translate(0, y0, 0);
    if (o.uv) applyWorldUV(g, new THREE.Vector3(), o.uv, o.rotateUV);
    b.add(mat, g, o.solid ?? false, o.shadow ?? true);
  }

  /** Плоский многоугольник: пол (лицом вверх) или потолок (лицом вниз). */
  flat(b: Batch, mat: THREE.Material, poly: P2[], y: number, up: boolean, uv?: number, rotateUV = false): void {
    const shape = new THREE.Shape(poly.map(([x, z]) => new THREE.Vector2(x, up ? -z : z)));
    const g = new THREE.ShapeGeometry(shape);
    g.rotateX(up ? -Math.PI / 2 : Math.PI / 2);
    g.translate(0, y, 0);
    if (uv) applyWorldUV(g, new THREE.Vector3(), uv, rotateUV);
    b.add(mat, g, true, false);
  }

  /** Плоскость w×h лицом на сторону света (s = +z, n = −z, e = +x, w = −x) или под углом (поворот вокруг Y). */
  plane(b: Batch, mat: THREE.Material, w: number, h: number, cx: number, cy: number, cz: number, face: 's' | 'n' | 'e' | 'w' | number): void {
    const g = new THREE.PlaneGeometry(w, h);
    g.rotateY(typeof face === 'number' ? face : { s: 0, n: Math.PI, e: Math.PI / 2, w: -Math.PI / 2 }[face]);
    g.translate(cx, cy, cz);
    b.add(mat, g, false, false);
  }

  cyl(b: Batch, mat: THREE.Material, r: number, h: number, x: number, y0: number, z: number, seg = 10): void {
    const g = new THREE.CylinderGeometry(r, r, h, seg);
    g.translate(x, y0 + h / 2, z);
    b.add(mat, g, false, true);
  }

  /** Балка между двумя точками в пространстве (стропила ферм, косые связи): сечение w × h. */
  beam(b: Batch, mat: THREE.Material, p: THREE.Vector3, q: THREE.Vector3, w: number, h: number): void {
    const d = new THREE.Vector3().subVectors(q, p);
    const len = d.length();
    if (len < 1e-4) return;
    const g = new THREE.BoxGeometry(w, len, h);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()));
    g.translate((p.x + q.x) / 2, (p.y + q.y) / 2, (p.z + q.z) / 2);
    b.add(mat, g, false, true);
  }

  /** Окраска геометрии цветом вершин. */
  paint(g: THREE.BufferGeometry, color: number): THREE.BufferGeometry {
    const c = new THREE.Color(color);
    const n = g.attributes.position.count;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) arr.set([c.r, c.g, c.b], i * 3);
    g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
    return g;
  }

  /** Цветной брусок интерьера (халаты, игрушки, жилеты...). */
  pbox(color: number, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number): void {
    const g = new THREE.BoxGeometry(Math.abs(x1 - x0), y1 - y0, Math.abs(z1 - z0));
    g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    this.IN.add(this.painted, this.paint(g, color), false, false);
  }

  /** Цветная геометрия в интерьер (уже на месте). */
  pgeo(g: THREE.BufferGeometry, color: number): void {
    this.IN.add(this.painted, this.paint(g, color), false, false);
  }

  /**
   * Деталь в локальных осях предмета (вперёд = +z) с поворотом ang вокруг Y и центром (cx, cz).
   * Угол «лицом к (fx, fz)»: ang = atan2(fx, fz).
   */
  part(b: Batch, mat: THREE.Material, w: number, h: number, d: number, lx: number, ly: number, lz: number, cx: number, cz: number, ang: number, color?: number, geo?: THREE.BufferGeometry): void {
    const g = geo ?? new THREE.BoxGeometry(w, h, d);
    g.translate(lx, ly, lz);
    g.rotateY(ang);
    g.translate(cx, 0, cz);
    if (color !== undefined) this.paint(g, color);
    b.add(mat, g, false, false);
  }

  /**
   * Повёрнутый брус: центр (cx, cz), длина len вдоль направления (cos ang, sin ang) по (x, z),
   * глубина dep поперёк, высоты y0..y1. Коллайдер — полосами по контуру.
   */
  obox(b: Batch, mat: THREE.Material, cx: number, cz: number, len: number, dep: number, y0: number, y1: number, ang: number, o: KitOpts = {}): void {
    const g = new THREE.BoxGeometry(len, y1 - y0, dep);
    if (o.uv && o.localUV) applyWorldUV(g, new THREE.Vector3(0, (y0 + y1) / 2, 0), o.uv, o.rotateUV);
    g.rotateY(-ang);
    g.translate(cx, (y0 + y1) / 2, cz);
    if (o.uv && !o.localUV) applyWorldUV(g, new THREE.Vector3(), o.uv, o.rotateUV);
    b.add(mat, g, o.solid ?? !!o.collide, o.shadow ?? true);
    if (o.collide) this.polyCollide(rectPoly(cx, cz, len, dep, ang), y0, y1);
  }

  flush(shell: THREE.Group, inside: THREE.Group, raycast: THREE.Object3D[]): void {
    this.S.flush(shell, null, raycast, true);
    this.IN.flush(inside, MAIN_ONLY_LAYER, raycast, false);
  }
}

/** Углы повёрнутого прямоугольника (как у Kit.obox). */
export function rectPoly(cx: number, cz: number, len: number, dep: number, ang: number): P2[] {
  const ux = Math.cos(ang);
  const uz = Math.sin(ang);
  const hx = len / 2;
  const hz = dep / 2;
  // поперечная ось — поворот продольной на +90°
  return [
    [cx - ux * hx + uz * hz, cz - uz * hx - ux * hz],
    [cx + ux * hx + uz * hz, cz + uz * hx - ux * hz],
    [cx + ux * hx - uz * hz, cz + uz * hx + ux * hz],
    [cx - ux * hx - uz * hz, cz - uz * hx + ux * hz],
  ];
}

export function pointInPoly(x: number, z: number, poly: P2[]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i];
    const [xj, zj] = poly[j];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}

/** Нормаль к отрезку контура a→b, смотрящая внутрь многоугольника outline. */
export function inwardNormal(a: P2, b: P2, outline: P2[]): P2 {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const n: P2 = [-(b[1] - a[1]) / len, (b[0] - a[0]) / len];
  const mx = (a[0] + b[0]) / 2;
  const mz = (a[1] + b[1]) / 2;
  return pointInPoly(mx + n[0] * 0.3, mz + n[1] * 0.3, outline) ? n : [-n[0], -n[1]];
}

/**
 * Многоугольник — коллайдерами-полосами (сканирование по z с шагом step);
 * соседние полосы с одинаковыми границами склеиваются в один бокс.
 */
export function scanStrips(poly: P2[], y0: number, y1: number, step = 0.4): AABB[] {
  let zmin = Infinity;
  let zmax = -Infinity;
  for (const [, z] of poly) {
    zmin = Math.min(zmin, z);
    zmax = Math.max(zmax, z);
  }
  const out: AABB[] = [];
  let prev: AABB[] = [];
  const n = Math.max(1, Math.ceil((zmax - zmin) / step));
  for (let k = 0; k < n; k++) {
    const z0 = zmin + k * step;
    const z1 = Math.min(zmin + (k + 1) * step, zmax);
    const zc = (z0 + z1) / 2;
    const xs: number[] = [];
    for (let i = 0; i < poly.length; i++) {
      const [ax, az] = poly[i];
      const [bx, bz] = poly[(i + 1) % poly.length];
      if ((az <= zc && bz > zc) || (bz <= zc && az > zc)) xs.push(ax + ((zc - az) / (bz - az)) * (bx - ax));
    }
    xs.sort((p, q) => p - q);
    const cur: AABB[] = [];
    for (let i = 0; i + 1 < xs.length; i += 2) {
      const x0 = xs[i];
      const x1 = xs[i + 1];
      const same = prev.find((p) => Math.abs(p.minX - x0) < 1e-3 && Math.abs(p.maxX - x1) < 1e-3);
      if (same) {
        same.maxZ = z1;
        cur.push(same);
      } else {
        const c: AABB = { minX: x0, maxX: x1, minY: y0, maxY: y1, minZ: z0, maxZ: z1 };
        out.push(c);
        cur.push(c);
      }
    }
    prev = cur;
  }
  return out;
}
