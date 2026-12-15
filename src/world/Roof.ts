import * as THREE from 'three';
import { applyWorldUV } from './Surfaces';
import type { Batch } from './Interior';
import { pointInPoly, type P2 } from './Kit';

// Двускатная кровля над многоугольником с двумя карнизами.
//
// Высота ската — расстояние до ближайшего карниза × уклон: h = base + pitch · min(d₁, d₂),
// где dᵢ — расстояние от линии карниза внутрь здания. Оба карниза ровно на высоте base,
// конёк — биссектриса между ними (у трапеции он наклонный, как и должно быть при одинаковом
// уклоне скатов). За линией карниза кровля плоская (на base). Торцы, не лежащие на карнизах,
// закрываются фронтонами (стена от base до ската). Части крыш соседних корпусов стыкуются
// «объединением тел»: где один скат выше другого, видна стенка-уступ, как на схеме комплекса.

export interface GableBay {
  poly: P2[];
  /** Линии карнизов (одна или две): скат поднимается от них внутрь контура. */
  eaves: Array<[P2, P2]>;
  base: number;
  pitch: number;
  /** Толщина кровли: потолок изнутри — на thick ниже ската. */
  thick: number;
  /** Рисовать ли наклонный потолок изнутри. */
  ceiling: boolean;
  /** Стеклянная полоса на скате карниза eave: расстояния d0..d1 от его линии, импосты через step. */
  glass?: { eave: number; d0: number; d1: number; step: number };
  /** Рёбра контура (индекс начала ребра), у которых фронтон — стекло. */
  glassGables?: number[];
  /** Свес кровли за карниз, м. */
  over?: number;
  /** На сколько глухой фронтон опускается ниже карниза — закрывает щель над стенами, м (0,15). */
  skirt?: number;
  /** Рёбра, где фронтон опускается глубже (0,5 м): над перегородкой ниже карниза. */
  deepSkirt?: number[];
}

export interface RoofMats {
  snow: THREE.Material;      // верх ската (двусторонний — для тени)
  ceiling: THREE.Material;   // потолок изнутри
  gable: THREE.Material;     // глухой фронтон (двусторонний)
  glass: THREE.Material;
  frame: THREE.Material;
  fascia: THREE.Material;    // кромки и подшивка свеса
}

type Fn = (p: P2) => number;

/** Отсечение многоугольника полуплоскостью f(p) ≤ 0 (f — аффинная, Сазерленд — Ходжмен). */
export function clipHalf(poly: P2[], f: Fn): P2[] {
  const out: P2[] = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    const fa = f(a);
    const fb = f(b);
    if (fa <= 0) out.push(a);
    if ((fa < 0 && fb > 0) || (fa > 0 && fb < 0)) {
      const t = fa / (fa - fb);
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
  }
  return out;
}

function area(poly: P2[]): number {
  let s = 0;
  for (let i = 0; i < poly.length; i++) {
    const [ax, az] = poly[i];
    const [bx, bz] = poly[(i + 1) % poly.length];
    s += ax * bz - bx * az;
  }
  return s / 2;
}

/** Расстояние до линии карниза, положительное внутрь контура. */
function eaveDist(bay: GableBay, e: number): Fn {
  const [a, b] = bay.eaves[e];
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  let nx = -(b[1] - a[1]) / len;
  let nz = (b[0] - a[0]) / len;
  // внутрь: в сторону центра масс контура
  let cx = 0;
  let cz = 0;
  for (const [x, z] of bay.poly) {
    cx += x;
    cz += z;
  }
  cx /= bay.poly.length;
  cz /= bay.poly.length;
  if ((cx - a[0]) * nx + (cz - a[1]) * nz < 0) {
    nx = -nx;
    nz = -nz;
  }
  return (p) => (p[0] - a[0]) * nx + (p[1] - a[1]) * nz;
}

/** Высота ската над точкой (верх кровли) — для труб, ферм, проверок. */
export function roofHeight(bay: GableBay, x: number, z: number): number {
  let d = Infinity;
  for (let e = 0; e < bay.eaves.length; e++) d = Math.min(d, eaveDist(bay, e)([x, z]));
  return bay.base + bay.pitch * Math.max(0, d);
}

/** Поднять плоские куски в треугольники по высоте h(p) + dy; up — нормаль вверх. */
function lift(pieces: P2[][], h: Fn, dy: number, up: boolean, uvScale: number): THREE.BufferGeometry | null {
  const pos: number[] = [];
  for (const poly of pieces) {
    if (poly.length < 3 || Math.abs(area(poly)) < 1e-3) continue;
    const contour = poly.map(([x, z]) => new THREE.Vector2(x, z));
    const tris = THREE.ShapeUtils.triangulateShape(contour, []);
    for (const t of tris) {
      const v = t.map((k) => poly[k]);
      const p = v.map(([x, z]) => new THREE.Vector3(x, h([x, z]) + dy, z));
      const n = new THREE.Vector3().subVectors(p[1], p[0]).cross(new THREE.Vector3().subVectors(p[2], p[0]));
      if (n.lengthSq() < 1e-10) continue;
      if ((n.y > 0) !== up) [p[1], p[2]] = [p[2], p[1]];
      for (const q of p) pos.push(q.x, q.y, q.z);
    }
  }
  if (!pos.length) return null;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((pos.length / 3) * 2), 2));
  g.computeVertexNormals();
  applyWorldUV(g, new THREE.Vector3(), uvScale);
  return g;
}

/** Точки ребра a→b с изломами профиля: где меняет знак любая из функций cuts (конёк, линии карнизов). */
function profile(a: P2, b: P2, cuts: Fn[]): P2[] {
  const ts: number[] = [];
  for (const f of cuts) {
    const fa = f(a);
    const fb = f(b);
    if ((fa < -1e-6 && fb > 1e-6) || (fa > 1e-6 && fb < -1e-6)) ts.push(fa / (fa - fb));
  }
  ts.sort((p, q) => p - q);
  return [a, ...ts.map((t): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]), b];
}

/** Нормаль ребра a→b внутрь контура. */
function edgeInward(a: P2, b: P2, poly: P2[]): P2 {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const nx = -(b[1] - a[1]) / len;
  const nz = (b[0] - a[0]) / len;
  const mx = (a[0] + b[0]) / 2;
  const mz = (a[1] + b[1]) / 2;
  return pointInPoly(mx + nx * 0.2, mz + nz * 0.2, poly) ? [nx, nz] : [-nx, -nz];
}

/**
 * Вертикальная полоса по ребру a→b: от y0 до профиля ската.
 * Сдвинута внутрь контура на 3 см: у соседних корпусов общие рёбра не мерцают.
 */
function gableStrip(a0: P2, b0: P2, y0: number, h: Fn, cuts: Fn[], poly: P2[]): THREE.BufferGeometry {
  const [nx, nz] = edgeInward(a0, b0, poly);
  const a: P2 = [a0[0] + nx * 0.03, a0[1] + nz * 0.03];
  const b: P2 = [b0[0] + nx * 0.03, b0[1] + nz * 0.03];
  const pts = profile(a, b, cuts);
  const tops = pts.map((p) => h(p));
  const pos: number[] = [];
  for (let i = 0; i + 1 < pts.length; i++) {
    const [p, q] = [pts[i], pts[i + 1]];
    const [hp, hq] = [tops[i], tops[i + 1]];
    pos.push(p[0], y0, p[1], q[0], y0, q[1], q[0], hq, q[1]);
    pos.push(p[0], y0, p[1], q[0], hq, q[1], p[0], hp, p[1]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((pos.length / 3) * 2), 2));
  g.computeVertexNormals();
  return g;
}

/** Отрезки прямой o + u·t внутри контура: пары [t0, t1]. */
function lineSpans(poly: P2[], o: P2, u: P2): Array<[number, number]> {
  const ts: number[] = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    const ex = b[0] - a[0];
    const ez = b[1] - a[1];
    const den = u[0] * ez - u[1] * ex;
    if (Math.abs(den) < 1e-9) continue;
    const wx = a[0] - o[0];
    const wz = a[1] - o[1];
    const t = (wx * ez - wz * ex) / den;
    const s = (wx * u[1] - wz * u[0]) / den;
    if (s >= 0 && s < 1) ts.push(t);
  }
  ts.sort((p, q) => p - q);
  const out: Array<[number, number]> = [];
  for (let i = 0; i + 1 < ts.length; i += 2) if (ts[i + 1] - ts[i] > 0.05) out.push([ts[i], ts[i + 1]]);
  return out;
}

/** Четырёхугольник из двух треугольников; нормаль разворачивается вверх (up) или вниз. */
function quadGeo(p: THREE.Vector3[], up: boolean, uvScale: number): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry();
  const tri = [p[0], p[1], p[2], p[0], p[2], p[3]];
  const n = new THREE.Vector3().subVectors(p[1], p[0]).cross(new THREE.Vector3().subVectors(p[2], p[0]));
  if ((n.y > 0) !== up) {
    tri[1] = p[2];
    tri[2] = p[1];
    tri[4] = p[3];
    tri[5] = p[2];
  }
  g.setAttribute('position', new THREE.Float32BufferAttribute(tri.flatMap((v) => [v.x, v.y, v.z]), 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(12), 2));
  g.computeVertexNormals();
  applyWorldUV(g, new THREE.Vector3(), uvScale);
  return g;
}

/**
 * Кровля в две пачки: S — оболочка (скаты со снегом, стекло, фронтоны, свесы — с тенью),
 * IN — потолок изнутри, откосы и импосты стеклянной полосы.
 */
export function buildGableRoof(bay: GableBay, S: Batch, IN: Batch, M: RoofMats, cladUV: number): void {
  const d = bay.eaves.map((_, e) => eaveDist(bay, e));
  const two = d.length === 2;
  const ridge: Fn | null = two ? (p) => d[0](p) - d[1](p) : null;
  const cuts: Fn[] = ridge ? [ridge, ...d] : [...d];
  // скаты: кусок ближе к карнизу e (за линией карниза — плоско на base)
  const sides: Array<{ e: number; poly: P2[] }> = two
    ? [
        { e: 0, poly: clipHalf(bay.poly, (p) => d[0](p) - d[1](p)) },
        { e: 1, poly: clipHalf(bay.poly, (p) => d[1](p) - d[0](p)) },
      ]
    : [{ e: 0, poly: bay.poly }];
  const opaque: P2[][] = [];
  const glass: P2[][] = [];
  const flat: P2[][] = [];
  for (const { e, poly } of sides) {
    const de = d[e];
    flat.push(clipHalf(poly, (p) => de(p)));
    const main = clipHalf(poly, (p) => -de(p));
    const g = bay.glass && bay.glass.eave === e ? bay.glass : null;
    if (!g) {
      opaque.push(main);
      continue;
    }
    opaque.push(clipHalf(main, (p) => de(p) - g.d0));
    opaque.push(clipHalf(main, (p) => g.d1 - de(p)));
    glass.push(clipHalf(clipHalf(main, (p) => g.d0 - de(p)), (p) => de(p) - g.d1));
  }
  const h: Fn = (p) => roofHeight(bay, p[0], p[1]);
  const hFlat: Fn = () => bay.base;

  const top = lift(opaque, h, 0, true, 2);
  if (top) S.add(M.snow, top, true, true);
  const topFlat = lift(flat, hFlat, 0, true, 2);
  if (topFlat) S.add(M.snow, topFlat, true, true);
  // The roof strip is cut along its actual mullions below.
  if (bay.ceiling) {
    const ceil = lift([...opaque, ...flat], (p) => h(p) - bay.thick, 0, false, 2.4);
    if (ceil) IN.add(M.ceiling, ceil, true, false);
  }

  // фронтоны и стенки-уступы по рёбрам контура, не лежащим на карнизах
  const n = bay.poly.length;
  const skirt = bay.skirt ?? 0.15;
  for (let i = 0; i < n; i++) {
    const a = bay.poly[i];
    const b = bay.poly[(i + 1) % n];
    const onEave = d.some((de) => Math.abs(de(a)) < 0.05 && Math.abs(de(b)) < 0.05);
    if (onEave) continue;
    const pts = profile(a, b, cuts);
    const tops = pts.map(h);
    if (Math.max(...tops) - bay.base < 0.02) continue; // ребро на плоском участке — фронтона нет
    const isGlass = !!bay.glassGables?.includes(i);
    const drop = bay.deepSkirt?.includes(i) ? 0.5 : skirt;
    const g = gableStrip(a, b, isGlass ? bay.base : bay.base - drop, h, cuts, bay.poly);
    if (!isGlass) applyWorldUV(g, new THREE.Vector3(), cladUV, true);
    S.add(isGlass ? M.glass : M.gable, g, !isGlass, !isGlass);
    // кромка ската по фронтону
    for (let k = 0; k + 1 < pts.length; k++) {
      const p = new THREE.Vector3(pts[k][0], tops[k] + 0.04, pts[k][1]);
      const q = new THREE.Vector3(pts[k + 1][0], tops[k + 1] + 0.04, pts[k + 1][1]);
      beam(S, M.fascia, p, q, 0.12, 0.3, true);
    }
    if (isGlass) {
      // импосты и ригели стеклянного фронтона — та же сетка, что у витража под ним (~1,6 × 2 м)
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const cnt = Math.max(1, Math.round(len / 1.6));
      for (let k = 1; k < cnt; k++) {
        const t = k / cnt;
        const p: P2 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
        beam(S, M.frame, new THREE.Vector3(p[0], bay.base, p[1]), new THREE.Vector3(p[0], h(p), p[1]), 0.08, 0.12, false);
      }
      for (let y = bay.base + 2.0; y < Math.max(...tops) - 0.3; y += 2.0) {
        const seg = horizontalCut(pts, h, y);
        if (seg) beam(S, M.frame, new THREE.Vector3(seg[0][0], y, seg[0][1]), new THREE.Vector3(seg[1][0], y, seg[1][1]), 0.08, 0.1, false);
      }
    }
  }

  // свес кровли за карнизы: скат продолжается вниз на over, снизу — тёмная подшивка, по краю — кромка
  const over = bay.over ?? 0;
  if (over > 0) {
    for (let i = 0; i < n; i++) {
      const a = bay.poly[i];
      const b = bay.poly[(i + 1) % n];
      for (const de of d) {
        if (Math.abs(de(a)) > 0.05 || Math.abs(de(b)) > 0.05) continue;
        const [ix, iz] = edgeInward(a, b, bay.poly);
        const [ox, oz] = [-ix, -iz];
        const y0 = bay.base;
        const y1 = bay.base - bay.pitch * over;
        const a2: P2 = [a[0] + ox * over, a[1] + oz * over];
        const b2: P2 = [b[0] + ox * over, b[1] + oz * over];
        const v = (p: P2, y: number) => new THREE.Vector3(p[0], y, p[1]);
        S.add(M.snow, quadGeo([v(a, y0), v(b, y0), v(b2, y1), v(a2, y1)], true, 2), false, true);
        S.add(M.fascia, quadGeo([v(a, y0 - 0.06), v(b, y0 - 0.06), v(b2, y1 - 0.06), v(a2, y1 - 0.06)], false, 2), false, false);
        beam(S, M.fascia, v(a2, y1 - 0.08), v(b2, y1 - 0.08), 0.06, 0.28, true);
      }
    }
  }

  // стеклянная полоса: откосы по краям (закрывают толщину кровли) и импосты поперёк через step
  const g = bay.glass;
  if (g) {
    const [a, b] = bay.eaves[g.eave];
    const de = d[g.eave];
    const other = two ? d[1 - g.eave] : null;
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const u: P2 = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
    let nn: P2 = [-u[1], u[0]];
    if (de([a[0] + nn[0], a[1] + nn[1]]) < de(a)) nn = [-nn[0], -nn[1]];
    const at = (s: number, off: number): P2 => [a[0] + u[0] * s + nn[0] * off, a[1] + u[1] * s + nn[1] * off];
    // полоса — только на своём скате (до конька)
    const ownSide = (p: P2, off: number) => !other || other(p) >= off - 1e-6;
    const v3 = (p: P2, dy: number) => new THREE.Vector3(p[0], h(p) + dy, p[1]);
    for (const off of [g.d0, g.d1]) {
      for (const [t0, t1] of lineSpans(bay.poly, at(0, off), u)) {
        let s0 = t0;
        let s1 = t1;
        if (other) {
          // обрезать по коньку: other(at(s)) — аффинная по s
          const f0 = other(at(0, off)) - off;
          const df = other(at(1, off)) - off - f0;
          if (Math.abs(df) > 1e-9) {
            const sr = -f0 / df;
            if (df > 0) s0 = Math.max(s0, sr);
            else s1 = Math.min(s1, sr);
          } else if (f0 < 0) continue;
        }
        if (s1 - s0 < 0.1) continue;
        beam(IN, M.frame, v3(at(s0, off), -bay.thick / 2), v3(at(s1, off), -bay.thick / 2), 0.08, bay.thick + 0.02, false);
      }
    }
    const pane = M.glass.clone();
    pane.side=THREE.DoubleSide;
    Object.assign(pane.userData,{roofPane:true,hit:'glass',fall:1});
    const along=(p:P2)=>(p[0]-a[0])*u[0]+(p[1]-a[1])*u[1];
    for (let s = -Math.ceil(len / g.step) * g.step; s <= 2 * len; s += g.step) {
      for (const strip of glass) {
        const part=clipHalf(clipHalf(strip,p=>s-along(p)),p=>along(p)-s-g.step);
        const sheet=lift([part],h,-.02,true,2);
        if(sheet) S.add(pane,sheet,true,false);
      }
      const p0 = at(s, g.d0);
      const p1 = at(s, g.d1);
      if (!pointInPoly(p0[0], p0[1], bay.poly) || !pointInPoly(p1[0], p1[1], bay.poly) || !ownSide(p1, g.d1)) continue;
      beam(IN, M.frame, v3(p0, -0.07), v3(p1, -0.07), 0.06, 0.1, false);
    }
  }
}

/** Отрезок горизонтального сечения профиля фронтона на высоте y (между точками, где h = y). */
function horizontalCut(pts: P2[], h: Fn, y: number): [P2, P2] | null {
  const hits: P2[] = [];
  for (let i = 0; i + 1 < pts.length; i++) {
    const [p, q] = [pts[i], pts[i + 1]];
    const hp = h(p);
    const hq = h(q);
    if ((hp - y) * (hq - y) <= 0 && hp !== hq) {
      const t = (y - hp) / (hq - hp);
      hits.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]);
    }
  }
  return hits.length >= 2 ? [hits[0], hits[hits.length - 1]] : null;
}

function beam(b: Batch, mat: THREE.Material, p: THREE.Vector3, q: THREE.Vector3, w: number, hgt: number, shadow: boolean): void {
  const dv = new THREE.Vector3().subVectors(q, p);
  const len = dv.length();
  if (len < 1e-4) return;
  const g = new THREE.BoxGeometry(w, len, hgt);
  // ось бруса — по отрезку; «высота» сечения — по вертикали, насколько возможно
  const yAxis = dv.clone().normalize();
  const up = Math.abs(yAxis.y) > 0.95 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
  const xAxis = new THREE.Vector3().crossVectors(yAxis, up).normalize();
  const zAxis = new THREE.Vector3().crossVectors(xAxis, yAxis).normalize();
  g.applyMatrix4(new THREE.Matrix4().makeBasis(xAxis, yAxis, zAxis));
  g.translate((p.x + q.x) / 2, (p.y + q.y) / 2, (p.z + q.z) / 2);
  b.add(mat, g, false, shadow);
}
