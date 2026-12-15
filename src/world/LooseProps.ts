import * as THREE from 'three';
import type { AABB, Level } from './Level';
import type { Sound } from '../core/Sound';
import type { Effects } from '../core/Effects';
import type { DynamicTarget, Pusher } from './Loungers';
import type { Surfaces } from './Surfaces';
import { MAIN_ONLY_LAYER } from './layers';
import { buildLooseKinds, type LooseKind, type LooseKindId, type LooseSpot } from './LooseKinds';

// Подвижные предметы (с 06.12.2026): стулья кафе и холла детской, барные табуреты, знак
// «скользкий пол», уличные стулья летнего кафе (со снегом на сиденье), дорожные конусы,
// урны. Своя лёгкая физика твёрдого тела, без сторонних движков:
//   · предмет — центр масс, поворот (кватернион), скорость и вращение; масса и моменты
//     инерции — из LooseKinds.ts;
//   · касается мира точками (ножки, углы сиденья, верх спинки, обод): пол — рельеф, дно
//     чаши или верх коллайдера под точкой (стол, если предмет над ним), стены — коллайдеры
//     уровня; удар с отскоком, трение, «заранее» касание пола (без дрожи);
//   · кадр делится на шаги ≤ 1/120 с; успокоившийся предмет засыпает (не считается);
//   · пуля толкает предмет в точке попадания (опрокидывает, крутит, конус улетает),
//     герой и зомби расталкивают и роняют их на ходу; предметы толкают друг друга;
//   · удар о пол слышно (дерево/пластик — глухо, металл — звонко); со стула на террасе
//     слетает снег, когда его опрокинули или сбили.
// Поиск пути предметов не видит: зомби идут напрямик и расталкивают их. По одному
// InstancedMesh на вид (один вызов отрисовки), на слое «только основная камера».

const G = 9.8;
const MAX_STEP = 1 / 120;   // шаг физики, с
const ITER = 6;             // проходов по точкам касания за шаг
const SPEC = 0.02;          // касание пола «заранее» — за 2 см до него
const SLOP = 0.003;         // допустимое проникновение, м
const FLOOR_STEP = 0.1;     // коллайдер с верхом не выше низа предмета + это — пол, выше — стена
const NEAR_R = 2.6;         // стены и пол, которые предмет «знает», — в этом радиусе
const NEAR_MOVE = 1.1;      // отъехал дальше — список пересобирается
const HIT_K = 5;            // импульс пули, Н·с на единицу knock оружия
const HIT_DV = 7;           // не больше такой прибавки скорости от пуль за кадр, м/с
const HIT_SPIN = 0.6;       // доля вращения от попадания (полное крутит слишком бешено)
const PUSH_MASS = 20;       // «масса» толкающего: такую долю упора берёт на себя он
const PUSH_V = 3;           // от толчка предмет уходит не быстрее, м/с
const V_MAX = 14;
const W_MAX = 30;
const SLEEP_V = 0.05;
const SLEEP_W = 0.12;
const SLEEP_T = 0.45;
const KNOCK_V = 0.9;        // с такой скорости удар о пол слышно, м/с
const CAP_UP = 0.94;        // снег слетает, если стул наклонён сильнее ~20°
const MAX_C = 48;
const CS = 14;              // чисел на точку касания в CT

interface KindRt {
  def: LooseKind;
  mesh: THREE.InstancedMesh;
  cap: THREE.InstancedMesh | null;
  bodies: Body[];
  invM: number;
  invI: [number, number, number];
  /** Точки касания от центра масс (x, y, z подряд). */
  pts: Float32Array;
  np: number;
  moved: boolean;
  boundsDirty: boolean;
  boundsT: number;
}

interface Body {
  k: KindRt;
  i: number;
  hp: THREE.Vector3;
  hq: THREE.Quaternion;
  p: THREE.Vector3;
  q: THREE.Quaternion;
  v: THREE.Vector3;
  w: THREE.Vector3;
  awake: boolean;
  still: number;
  life: number;
  near: AABB[];
  nx: number;
  nz: number;
  /** Низ, верх и горизонтальный охват (от центра масс) — для толчков. */
  lo: number;
  hi: number;
  reach: number;
  /** Сумма нормалей стен, в которые предмет упёрся на последнем шаге. */
  wallX: number;
  wallZ: number;
  grounded: boolean;
  impact: number;
  knockT: number;
  /** Сколько ещё скорости могут добавить пули в этом кадре. */
  budget: number;
  cap: boolean;
}

const R = new Float64Array(9);
const II = new Float64Array(9);
const WP = new Float64Array(64 * 3);
const CT = new Float64Array(MAX_C * CS);
const _m = new THREE.Matrix4();
const _one = new THREE.Vector3(1, 1, 1);
const _none = new THREE.Vector3(0, 0, 0);
const _y = new THREE.Vector3(0, 1, 0);
const _at = new THREE.Vector3();

/** Матрица поворота 3×3 (по строкам) из кватерниона. */
function rotation(q: THREE.Quaternion, out: Float64Array): void {
  const { x, y, z, w } = q;
  const xx = x * x, yy = y * y, zz = z * z;
  const xy = x * y, xz = x * z, yz = y * z;
  const wx = w * x, wy = w * y, wz = w * z;
  out[0] = 1 - 2 * (yy + zz); out[1] = 2 * (xy - wz); out[2] = 2 * (xz + wy);
  out[3] = 2 * (xy + wz); out[4] = 1 - 2 * (xx + zz); out[5] = 2 * (yz - wx);
  out[6] = 2 * (xz - wy); out[7] = 2 * (yz + wx); out[8] = 1 - 2 * (xx + yy);
}

/** Обратный тензор инерции в мировых осях: R · diag(inv) · Rᵀ. */
function inertiaWorld(r: Float64Array, inv: [number, number, number], out: Float64Array): void {
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      out[i * 3 + j] = r[i * 3] * inv[0] * r[j * 3] + r[i * 3 + 1] * inv[1] * r[j * 3 + 1] + r[i * 3 + 2] * inv[2] * r[j * 3 + 2];
    }
  }
}

/** Эффективная обратная масса в точке r по направлению n: 1/m + (r×n)·I⁻¹(r×n). */
function effMass(invM: number, nx: number, ny: number, nz: number, rx: number, ry: number, rz: number): number {
  const cx = ry * nz - rz * ny;
  const cy = rz * nx - rx * nz;
  const cz = rx * ny - ry * nx;
  return invM
    + cx * (II[0] * cx + II[1] * cy + II[2] * cz)
    + cy * (II[3] * cx + II[4] * cy + II[5] * cz)
    + cz * (II[6] * cx + II[7] * cy + II[8] * cz);
}

export class LooseProps {
  readonly group = new THREE.Group();
  /** Цели пуль (по мешу на вид); снег на стульях — не цель, пуля бьёт в сиденье. */
  readonly meshes: THREE.InstancedMesh[] = [];
  private readonly kinds: KindRt[] = [];
  private readonly bodies: Body[] = [];
  private level: Level | null = null;
  private sound: Sound | null = null;
  private effects: Effects | null = null;
  private listener: THREE.Vector3 | null = null;
  private walls: ReadonlyArray<AABB> = [];
  /** Версия стен уровня, по которой собраны walls (разбитое стекло — проём). */
  private wallsVer = -1;
  private time = 0;
  private awakeN = 0;

  constructor(spots: ReadonlyArray<LooseSpot>, surf: Surfaces) {
    const defs = buildLooseKinds(surf);
    const byKind = new Map<LooseKindId, LooseSpot[]>();
    for (const s of spots) {
      const list = byKind.get(s.kind);
      if (list) list.push(s); else byKind.set(s.kind, [s]);
    }
    for (const [id, list] of byKind) {
      const def = defs[id];
      const [cx, cy, cz] = def.com;
      // геометрия — от центра масс: матрица экземпляра = положение центра масс и поворот
      const geo = def.geo.clone().translate(-cx, -cy, -cz);
      const mesh = new THREE.InstancedMesh(geo, def.mat, list.length);
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      mesh.layers.set(MAIN_ONLY_LAYER);
      mesh.castShadow = def.shadow;
      mesh.receiveShadow = true;
      let cap: THREE.InstancedMesh | null = null;
      if (def.cap) {
        cap = new THREE.InstancedMesh(def.cap.geo.clone().translate(-cx, -cy, -cz), def.cap.mat, list.length);
        cap.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        cap.layers.set(MAIN_ONLY_LAYER);
        cap.castShadow = false;
        cap.receiveShadow = true;
      }
      const pts = new Float32Array(def.pts.length);
      for (let i = 0; i < def.pts.length; i += 3) {
        pts[i] = def.pts[i] - cx;
        pts[i + 1] = def.pts[i + 1] - cy;
        pts[i + 2] = def.pts[i + 2] - cz;
      }
      const K: KindRt = {
        def, mesh, cap, bodies: [],
        invM: 1 / def.mass,
        invI: [1 / def.inertia[0], 1 / def.inertia[1], 1 / def.inertia[2]],
        pts, np: pts.length / 3,
        moved: false, boundsDirty: false, boundsT: 0,
      };
      list.forEach((s, i) => {
        const hq = new THREE.Quaternion().setFromAxisAngle(_y, s.yaw);
        if (s.nx || s.nz) {
          const nx = s.nx ?? 0;
          const nz = s.nz ?? 0;
          const n = new THREE.Vector3(nx, Math.sqrt(Math.max(0, 1 - nx * nx - nz * nz)), nz);
          hq.premultiply(new THREE.Quaternion().setFromUnitVectors(_y, n)); // по склону
        }
        const hp = new THREE.Vector3(cx, cy, cz).applyQuaternion(hq).add(new THREE.Vector3(s.x, s.y, s.z));
        const b: Body = {
          k: K, i, hp, hq,
          p: hp.clone(), q: hq.clone(), v: new THREE.Vector3(), w: new THREE.Vector3(),
          awake: false, still: 0, life: 0,
          near: [], nx: hp.x, nz: hp.z,
          lo: 0, hi: 0, reach: 0, wallX: 0, wallZ: 0,
          grounded: true, impact: 0, knockT: -1, budget: HIT_DV,
          cap: !!def.cap,
        };
        this.measure(b);
        this.write(b);
        K.bodies.push(b);
        this.bodies.push(b);
      });
      // Weapon ищет цель пули в userData.dynamic; камера и карта покрытий пропускают loose
      const target: DynamicTarget = { hit: (inst, point, dir, power) => this.hit(K, inst, point, dir, power) };
      mesh.userData.dynamic = target;
      mesh.userData.loose = true;
      if (cap) cap.userData.loose = true;
      this.refreshBounds(K);
      this.group.add(mesh);
      if (cap) this.group.add(cap);
      this.meshes.push(mesh);
      this.kinds.push(K);
    }
  }

  get count(): number {
    return this.bodies.length;
  }

  /** Уровень (стены, полы, чаши), звук, эффекты и слушатель — после постройки уровня. */
  attach(level: Level, sound: Sound, effects: Effects, listener: THREE.Vector3): void {
    this.level = level;
    this.sound = sound;
    this.effects = effects;
    this.listener = listener;
    this.walls = level.allColliders().filter((c) => !c.off);
    this.wallsVer = level.wallsVersion;
    let bad = 0;
    for (const b of this.bodies) {
      this.gatherNear(b);
      bad += this.check(b);
    }
    console.info(`[loose] подвижных предметов: ${this.bodies.length}${bad ? `, неудачно поставлены: ${bad}` : ''}`);
  }

  /** Новая игра: всё — на свои места, снег — на сиденья. */
  reset(): void {
    for (const b of this.bodies) {
      b.p.copy(b.hp);
      b.q.copy(b.hq);
      b.v.set(0, 0, 0);
      b.w.set(0, 0, 0);
      b.awake = false;
      b.still = b.life = 0;
      b.cap = !!b.k.def.cap;
      b.budget = HIT_DV;
      this.measure(b);
      if (this.level) this.gatherNear(b);
      this.write(b);
    }
    this.awakeN = 0;
    for (const K of this.kinds) {
      K.mesh.instanceMatrix.needsUpdate = true;
      if (K.cap) K.cap.instanceMatrix.needsUpdate = true;
      K.moved = false;
      this.refreshBounds(K);
    }
  }

  update(dt: number, pushers: ReadonlyArray<Pusher>): void {
    if (!this.level || dt <= 0) return;
    // в стене открылся или закрылся проём (разбитое стекло) — стены рядом с предметами заново
    if (this.wallsVer !== this.level.wallsVersion) {
      this.wallsVer = this.level.wallsVersion;
      this.walls = this.level.allColliders().filter((c) => !c.off);
      for (const b of this.bodies) {
        this.gatherNear(b);
        // Плита этажа могла исчезнуть под спящим предметом.
        if (!b.awake && this.level.groundHeightAt(b.p.x,b.p.z,b.lo) < b.lo - .06) {
          this.wake(b);
          b.grounded = false;
          b.w.set(.68,0,.37);
        }
      }
    }
    dt = Math.min(dt, 1 / 30);
    this.time += dt;
    for (const b of this.bodies) {
      for (const p of pushers) this.push(b, p, dt);
    }
    if (this.awakeN > 0) {
      this.collidePairs();
      const n = Math.max(1, Math.ceil(dt / MAX_STEP - 1e-6));
      const h = dt / n;
      for (const b of this.bodies) {
        if (!b.awake) continue;
        b.impact = 0;
        for (let s = 0; s < n; s++) this.step(b, h);
        this.afterFrame(b, dt);
      }
    }
    for (const b of this.bodies) b.budget = HIT_DV;
    for (const K of this.kinds) {
      if (K.moved) {
        K.mesh.instanceMatrix.needsUpdate = true;
        if (K.cap) K.cap.instanceMatrix.needsUpdate = true;
        K.moved = false;
        K.boundsDirty = true;
      }
      K.boundsT += dt;
      if (K.boundsDirty && (K.boundsT > 0.25 || !K.bodies.some((b) => b.awake))) this.refreshBounds(K);
    }
  }

  // ---------- воздействия ----------

  /** Пуля: импульс в точке попадания (вверх чуть больше — предмет подпрыгивает). */
  private hit(K: KindRt, id: number | undefined, point: THREE.Vector3, dir: THREE.Vector3, power: number): void {
    const b = id === undefined ? undefined : K.bodies[id];
    if (!b || power <= 0 || b.budget <= 0) return;
    let jx = dir.x;
    let jy = dir.y + 0.18;
    let jz = dir.z;
    const jl = Math.hypot(jx, jy, jz);
    if (jl < 1e-6) return;
    const dv = Math.min(power * HIT_K * K.invM, b.budget);
    b.budget -= dv;
    const J = dv * K.def.mass;
    jx *= J / jl;
    jy *= J / jl;
    jz *= J / jl;
    rotation(b.q, R);
    inertiaWorld(R, K.invI, II);
    const rx = point.x - b.p.x;
    const ry = point.y - b.p.y;
    const rz = point.z - b.p.z;
    b.v.x += jx * K.invM;
    b.v.y += jy * K.invM;
    b.v.z += jz * K.invM;
    this.spin(b, (ry * jz - rz * jy) * HIT_SPIN, (rz * jx - rx * jz) * HIT_SPIN, (rx * jy - ry * jx) * HIT_SPIN);
    this.wake(b);
    if (b.cap && power > 0.35) this.dropCap(b);
  }

  /**
   * Толчок персонажем: ближайшая к нему точка предмета в пределах его роста. Предмет уходит
   * со скоростью, которая снимает перекрытие (не быстрее PUSH_V), толкающему достаётся доля
   * по массе, а если предмет упёрся в стену со стороны толчка — всё перекрытие.
   */
  private push(b: Body, p: Pusher, dt: number): void {
    const dx = b.p.x - p.pos.x;
    const dz = b.p.z - p.pos.z;
    const reach = p.r + b.reach;
    if (dx * dx + dz * dz > reach * reach) return;
    if (b.hi < p.pos.y + 0.05 || b.lo > p.pos.y + 1.6) return;
    const K = b.k;
    rotation(b.q, R);
    let best = 0;
    let bx = 0;
    let by = 0;
    let bz = 0;
    const P = K.pts;
    for (let i = 0; i <= K.np; i++) {
      let x = b.p.x;
      let y = b.p.y;
      let z = b.p.z;
      if (i < K.np) {
        const lx = P[i * 3], ly = P[i * 3 + 1], lz = P[i * 3 + 2];
        x += R[0] * lx + R[1] * ly + R[2] * lz;
        y += R[3] * lx + R[4] * ly + R[5] * lz;
        z += R[6] * lx + R[7] * ly + R[8] * lz;
      }
      if (y < p.pos.y - 0.15 || y > p.pos.y + 1.6) continue;
      const ex = x - p.pos.x;
      const ez = z - p.pos.z;
      const d2 = ex * ex + ez * ez;
      if (d2 >= p.r * p.r) continue;
      const pen = p.r - Math.sqrt(d2);
      if (pen > best) {
        best = pen;
        bx = x;
        by = y;
        bz = z;
      }
    }
    if (best <= 0) return;
    let nx = bx - p.pos.x;
    let nz = bz - p.pos.z;
    let nl = Math.hypot(nx, nz);
    if (nl < 1e-4) {
      nx = dx;
      nz = dz;
      nl = Math.hypot(nx, nz);
      if (nl < 1e-4) { nx = 1; nz = 0; nl = 1; }
    }
    nx /= nl;
    nz /= nl;
    this.wake(b);
    inertiaWorld(R, K.invI, II);
    // упёрся в стену со стороны толчка — дальше не уйдёт, перекрытие снимает толкающий
    const wl = Math.hypot(b.wallX, b.wallZ);
    const blocked = wl > 0 && (b.wallX * nx + b.wallZ * nz) / wl < -0.3;
    const share = blocked ? 1 : K.def.mass / (K.def.mass + PUSH_MASS);
    const target = Math.min(PUSH_V, (best * (1 - share)) / dt);
    const rx = bx - b.p.x;
    const ry = by - b.p.y;
    const rz = bz - b.p.z;
    const vn = (b.v.x + b.w.y * rz - b.w.z * ry) * nx + (b.v.z + b.w.x * ry - b.w.y * rx) * nz;
    if (vn < target) {
      const l = (target - vn) / effMass(K.invM, nx, 0, nz, rx, ry, rz);
      this.apply(b, nx * l, 0, nz * l, rx, ry, rz);
    }
    p.pos.x -= nx * best * share;
    p.pos.z -= nz * best * share;
  }

  /** Предметы между собой — вертикальные цилиндры радиуса r (хотя бы один не спит). */
  private collidePairs(): void {
    const list = this.bodies;
    for (let i = 0; i < list.length; i++) {
      const a = list[i];
      if (!a.awake) continue;
      for (let j = 0; j < list.length; j++) {
        const b = list[j];
        if (j === i || (b.awake && j < i)) continue;
        const rr = a.k.def.r + b.k.def.r;
        const dx = a.p.x - b.p.x;
        const dz = a.p.z - b.p.z;
        if (Math.abs(dx) > rr || Math.abs(dz) > rr) continue;
        if (a.hi < b.lo + 0.02 || b.hi < a.lo + 0.02) continue;
        const d = Math.hypot(dx, dz);
        if (d >= rr) continue;
        const nx = d > 1e-4 ? dx / d : 1;
        const nz = d > 1e-4 ? dz / d : 0;
        const pen = rr - d;
        const ia = a.k.invM;
        const ib = b.k.invM;
        const s = ia + ib;
        a.p.x += (nx * pen * ia) / s;
        a.p.z += (nz * pen * ia) / s;
        b.p.x -= (nx * pen * ib) / s;
        b.p.z -= (nz * pen * ib) / s;
        const vn = (a.v.x - b.v.x) * nx + (a.v.z - b.v.z) * nz;
        if (vn < 0) {
          const J = (-1.2 * vn) / s;
          a.v.x += nx * J * ia;
          a.v.z += nz * J * ia;
          b.v.x -= nx * J * ib;
          b.v.z -= nz * J * ib;
        }
        this.wake(b);
      }
    }
  }

  // ---------- шаг физики ----------

  private step(b: Body, h: number): void {
    const K = b.k;
    const L = this.level!;
    const wet = b.p.y < L.waterYAt(b.p.x, b.p.z) && L.swimFloorAt(b.p.x, b.p.z) !== null;
    b.v.y -= G * h * (wet ? 0.3 : 1);
    if (wet) {
      const f = Math.exp(-3 * h);
      b.v.multiplyScalar(f);
      b.w.multiplyScalar(f);
    }
    rotation(b.q, R);
    inertiaWorld(R, K.invI, II);
    // точки касания — в мировых осях от центра масс
    const np = K.np;
    const P = K.pts;
    let lo = Infinity;
    let hi = -Infinity;
    let reach = 0;
    for (let i = 0; i < np; i++) {
      const lx = P[i * 3], ly = P[i * 3 + 1], lz = P[i * 3 + 2];
      const rx = R[0] * lx + R[1] * ly + R[2] * lz;
      const ry = R[3] * lx + R[4] * ly + R[5] * lz;
      const rz = R[6] * lx + R[7] * ly + R[8] * lz;
      WP[i * 3] = rx;
      WP[i * 3 + 1] = ry;
      WP[i * 3 + 2] = rz;
      const y = b.p.y + ry;
      if (y < lo) lo = y;
      if (y > hi) hi = y;
      const hr = rx * rx + rz * rz;
      if (hr > reach) reach = hr;
    }
    b.lo = lo;
    b.hi = hi;
    b.reach = Math.sqrt(reach);
    if ((b.p.x - b.nx) ** 2 + (b.p.z - b.nz) ** 2 > NEAR_MOVE * NEAR_MOVE) this.gatherNear(b);

    // касания: пол под каждой точкой и стены, в которые точка вошла
    let nc = 0;
    let wnx = 0;
    let wnz = 0;
    const floorTop = lo + FLOOR_STEP;
    for (let i = 0; i < np && nc < MAX_C; i++) {
      const rx = WP[i * 3], ry = WP[i * 3 + 1], rz = WP[i * 3 + 2];
      const x = b.p.x + rx;
      const y = b.p.y + ry;
      const z = b.p.z + rz;
      let fy = L.swimFloorAt(x, z) ?? L.baseHeightAt(x, z);
      for (const c of b.near) {
        if (c.maxY > floorTop || c.maxY <= fy) continue;
        if (x >= c.minX && x <= c.maxX && z >= c.minZ && z <= c.maxZ) fy = c.maxY;
      }
      const gap = y - fy;
      if (gap < SPEC) nc = this.contact(b, nc, rx, ry, rz, 0, 1, 0, gap, h);
      for (const c of b.near) {
        if (nc >= MAX_C) break;
        if (c.maxY <= floorTop) continue;
        // ножка на полу не «в стене», которая начинается от пола (стол, стойка)
        if (x <= c.minX || x >= c.maxX || z <= c.minZ || z >= c.maxZ || y <= c.minY + 0.01 || y >= c.maxY) continue;
        // нормаль — по тому, с какой стороны бокса центр масс: у стыков полос коллайдеров
        // (косые стены) точку не таскает вдоль стены
        let nx = 0;
        let ny = 0;
        let nz = 0;
        let pen: number;
        const ox = Math.max(c.minX - b.p.x, b.p.x - c.maxX);
        const oz = Math.max(c.minZ - b.p.z, b.p.z - c.maxZ);
        if (ox > 0 || oz > 0) {
          if (ox >= oz) {
            nx = b.p.x < c.minX ? -1 : 1;
            pen = nx < 0 ? x - c.minX : c.maxX - x;
          } else {
            nz = b.p.z < c.minZ ? -1 : 1;
            pen = nz < 0 ? z - c.minZ : c.maxZ - z;
          }
        } else {
          const l = x - c.minX;
          const r = c.maxX - x;
          const f = z - c.minZ;
          const k = c.maxZ - z;
          pen = Math.min(l, r, f, k);
          if (pen === l) nx = -1;
          else if (pen === r) nx = 1;
          else if (pen === f) nz = -1;
          else nz = 1;
        }
        // центр масс выше бокса и точка неглубоко под его верхом — упал на стол, а не в стену
        const top = c.maxY - y;
        if (b.p.y > c.maxY && top < pen) {
          nx = nz = 0;
          ny = 1;
          pen = top;
        } else {
          wnx += nx;
          wnz += nz;
        }
        nc = this.contact(b, nc, rx, ry, rz, nx, ny, nz, -pen, h);
      }
    }
    b.wallX = wnx;
    b.wallZ = wnz;

    // скорости: удар, отскок, трение (последовательные импульсы)
    const mu = K.def.mu;
    let grounded = false;
    for (let it = 0; it < ITER; it++) {
      for (let c = 0; c < nc; c++) {
        const o = c * CS;
        const rx = CT[o], ry = CT[o + 1], rz = CT[o + 2];
        const nx = CT[o + 3], ny = CT[o + 4], nz = CT[o + 5];
        let vx = b.v.x + b.w.y * rz - b.w.z * ry;
        let vy = b.v.y + b.w.z * rx - b.w.x * rz;
        let vz = b.v.z + b.w.x * ry - b.w.y * rx;
        let vn = vx * nx + vy * ny + vz * nz;
        const l0 = CT[o + 9];
        const l1 = Math.max(0, l0 + (CT[o + 7] - vn) / CT[o + 8]);
        CT[o + 9] = l1;
        const dl = l1 - l0;
        if (dl !== 0) this.apply(b, nx * dl, ny * dl, nz * dl, rx, ry, rz);
        // трение — против скольжения точки, не больше mu × нормальный импульс
        vx = b.v.x + b.w.y * rz - b.w.z * ry;
        vy = b.v.y + b.w.z * rx - b.w.x * rz;
        vz = b.v.z + b.w.x * ry - b.w.y * rx;
        vn = vx * nx + vy * ny + vz * nz;
        let tx = vx - vn * nx;
        let ty = vy - vn * ny;
        let tz = vz - vn * nz;
        const ts = Math.hypot(tx, ty, tz);
        if (ts < 1e-6) continue;
        tx /= ts;
        ty /= ts;
        tz /= ts;
        const dlt = -ts / effMass(K.invM, tx, ty, tz, rx, ry, rz);
        let fx = CT[o + 10] + tx * dlt;
        let fy = CT[o + 11] + ty * dlt;
        let fz = CT[o + 12] + tz * dlt;
        const fm = mu * l1;
        const fl = Math.hypot(fx, fy, fz);
        if (fl > fm) {
          const s = fl > 0 ? fm / fl : 0;
          fx *= s;
          fy *= s;
          fz *= s;
        }
        this.apply(b, fx - CT[o + 10], fy - CT[o + 11], fz - CT[o + 12], rx, ry, rz);
        CT[o + 10] = fx;
        CT[o + 11] = fy;
        CT[o + 12] = fz;
      }
    }
    for (let c = 0; c < nc; c++) if (CT[c * CS + 13] > 0 && CT[c * CS + 6] < 0.01) grounded = true;
    b.grounded = grounded;
    // на полу медленное вращение гаснет — предмет не качается без конца
    if (grounded && b.w.lengthSq() < 2.25) b.w.multiplyScalar(Math.exp(-4 * h));
    const vl = b.v.length();
    if (vl > V_MAX) b.v.multiplyScalar(V_MAX / vl);
    const wl = b.w.length();
    if (wl > W_MAX) b.w.multiplyScalar(W_MAX / wl);

    // движение и поворот
    b.p.addScaledVector(b.v, h);
    const q = b.q;
    const hw = 0.5 * h;
    const ax = b.w.x * hw, ay = b.w.y * hw, az = b.w.z * hw;
    const qx = q.x, qy = q.y, qz = q.z, qw = q.w;
    q.set(
      qx + ax * qw + ay * qz - az * qy,
      qy - ax * qz + ay * qw + az * qx,
      qz + ax * qy - ay * qx + az * qw,
      qw - ax * qx - ay * qy - az * qz,
    ).normalize();

    // остаток проникновения — сдвигом (по глубочайшей точке на каждую сторону)
    let up = 0, px = 0, mx = 0, pz = 0, mz = 0;
    for (let c = 0; c < nc; c++) {
      const o = c * CS;
      const pen = -CT[o + 6] - SLOP;
      if (pen <= 0) continue;
      const k = pen * 0.6;
      if (CT[o + 4] > 0.5) up = Math.max(up, k);
      else if (CT[o + 3] > 0.5) px = Math.max(px, k);
      else if (CT[o + 3] < -0.5) mx = Math.max(mx, k);
      else if (CT[o + 5] > 0.5) pz = Math.max(pz, k);
      else if (CT[o + 5] < -0.5) mz = Math.max(mz, k);
    }
    b.p.y += up;
    b.p.x += px - mx;
    b.p.z += pz - mz;
    const B = L.bounds;
    b.p.x = Math.min(Math.max(b.p.x, B.minX + 0.4), B.maxX - 0.4);
    b.p.z = Math.min(Math.max(b.p.z, B.minZ + 0.4), B.maxZ - 0.4);
  }

  /** Записать точку касания; цель скорости — без проникновения (или отскок от сильного удара). */
  private contact(b: Body, nc: number, rx: number, ry: number, rz: number, nx: number, ny: number, nz: number, gap: number, h: number): number {
    const o = nc * CS;
    const vn0 = (b.v.x + b.w.y * rz - b.w.z * ry) * nx + (b.v.y + b.w.z * rx - b.w.x * rz) * ny + (b.v.z + b.w.x * ry - b.w.y * rx) * nz;
    let target = gap > 0 ? -gap / h : 0;
    if (vn0 < -1 && gap < 0.006) target = Math.max(target, -b.k.def.bounce * vn0);
    if (gap < 0.006 && -vn0 > b.impact) b.impact = -vn0;
    CT[o] = rx;
    CT[o + 1] = ry;
    CT[o + 2] = rz;
    CT[o + 3] = nx;
    CT[o + 4] = ny;
    CT[o + 5] = nz;
    CT[o + 6] = gap;
    CT[o + 7] = target;
    CT[o + 8] = effMass(b.k.invM, nx, ny, nz, rx, ry, rz);
    CT[o + 9] = 0;
    CT[o + 10] = 0;
    CT[o + 11] = 0;
    CT[o + 12] = 0;
    CT[o + 13] = ny > 0.5 ? 1 : 0;
    return nc + 1;
  }

  /** Импульс j в точке r (от центра масс); II — обратный тензор инерции этого предмета. */
  private apply(b: Body, jx: number, jy: number, jz: number, rx: number, ry: number, rz: number): void {
    const im = b.k.invM;
    b.v.x += jx * im;
    b.v.y += jy * im;
    b.v.z += jz * im;
    this.spin(b, ry * jz - rz * jy, rz * jx - rx * jz, rx * jy - ry * jx);
  }

  /** Момент импульса t → прибавка угловой скорости I⁻¹ t. */
  private spin(b: Body, tx: number, ty: number, tz: number): void {
    b.w.x += II[0] * tx + II[1] * ty + II[2] * tz;
    b.w.y += II[3] * tx + II[4] * ty + II[5] * tz;
    b.w.z += II[6] * tx + II[7] * ty + II[8] * tz;
  }

  /** После шагов кадра: звук удара, снег со стула, сон, матрица. */
  private afterFrame(b: Body, dt: number): void {
    if (b.impact > KNOCK_V && this.time - b.knockT > 0.12) this.knock(b);
    const q = b.q;
    if (b.cap && (1 - 2 * (q.x * q.x + q.z * q.z) < CAP_UP || b.v.lengthSq() > 2.2 * 2.2)) this.dropCap(b);
    const bad = !Number.isFinite(b.p.x + b.p.y + b.p.z + q.x + q.y + q.z + q.w) || b.p.y < -20;
    if (bad) {
      // вылетел из мира (не должно быть) — на место
      b.p.copy(b.hp);
      b.q.copy(b.hq);
      b.v.set(0, 0, 0);
      b.w.set(0, 0, 0);
      this.measure(b);
      this.gatherNear(b);
    }
    b.life += dt;
    const v2 = b.v.lengthSq();
    const w2 = b.w.lengthSq();
    if (bad || (b.grounded && v2 < SLEEP_V * SLEEP_V && w2 < SLEEP_W * SLEEP_W)) {
      b.still += dt;
    } else {
      b.still = 0;
    }
    // застрял и мелко дрожит — тоже засыпает (за 10 с без толчков)
    if (bad || b.still > SLEEP_T || (b.life > 10 && v2 < 0.09 && w2 < 0.36)) this.sleep(b);
    this.write(b);
  }

  private wake(b: Body): void {
    if (!b.awake) {
      b.awake = true;
      this.awakeN++;
    }
    b.still = 0;
    b.life = 0;
  }

  private sleep(b: Body): void {
    if (b.awake) {
      b.awake = false;
      this.awakeN--;
    }
    b.v.set(0, 0, 0);
    b.w.set(0, 0, 0);
    b.still = 0;
  }

  /** Стук о пол: дерево/пластик — глухо, металл — звонко; громкость по скорости и дистанции. */
  private knock(b: Body): void {
    b.knockT = this.time;
    if (!this.sound || !this.listener) return;
    const d = Math.hypot(b.p.x - this.listener.x, b.p.z - this.listener.z);
    if (d < 25) this.sound.impact(b.k.def.knock, Math.min(1, b.impact / 4) * (1 - d / 25), { x: b.p.x, y: b.lo + 0.1, z: b.p.z });
  }

  /** Снег слетает с сиденья уличного стула: облачко и комья. */
  private dropCap(b: Body): void {
    b.cap = false;
    this.write(b);
    if (!this.effects) return;
    const [, cy, cz] = b.k.def.com;
    _at.set(0, 0.5 - cy, -cz).applyQuaternion(b.q).add(b.p);
    this.effects.impact(_at, 0xf4f6fa, 0.14);
    this.effects.burst(_at, 0xf4f6fa, { count: 10, speed: 1.3, size: 0.045, up: 1.1, ttl: 0.7 });
  }

  // ---------- служебное ----------

  /** Низ, верх и охват по текущей позе (для толчков спящего предмета). */
  private measure(b: Body): void {
    rotation(b.q, R);
    const P = b.k.pts;
    let lo = Infinity;
    let hi = -Infinity;
    let reach = 0;
    for (let i = 0; i < b.k.np; i++) {
      const lx = P[i * 3], ly = P[i * 3 + 1], lz = P[i * 3 + 2];
      const rx = R[0] * lx + R[1] * ly + R[2] * lz;
      const y = b.p.y + R[3] * lx + R[4] * ly + R[5] * lz;
      const rz = R[6] * lx + R[7] * ly + R[8] * lz;
      lo = Math.min(lo, y);
      hi = Math.max(hi, y);
      reach = Math.max(reach, rx * rx + rz * rz);
    }
    b.lo = lo;
    b.hi = hi;
    b.reach = Math.sqrt(reach);
  }

  /** Стены и полы рядом с предметом (список пересобирается, когда он отъедет). */
  private gatherNear(b: Body): void {
    b.nx = b.p.x;
    b.nz = b.p.z;
    const x0 = b.p.x - NEAR_R;
    const x1 = b.p.x + NEAR_R;
    const z0 = b.p.z - NEAR_R;
    const z1 = b.p.z + NEAR_R;
    const y0 = b.p.y - 4;
    const y1 = b.p.y + 3;
    b.near = this.walls.filter((c) => c.maxX > x0 && c.minX < x1 && c.maxZ > z0 && c.minZ < z1 && c.maxY > y0 && c.minY < y1);
  }

  /** Проверка расстановки: точка в стене или предмет висит/утоплен — в консоль. */
  private check(b: Body): number {
    const L = this.level!;
    rotation(b.q, R);
    const P = b.k.pts;
    const floorTop = b.lo + FLOOR_STEP;
    let minGap = Infinity;
    for (let i = 0; i < b.k.np; i++) {
      const lx = P[i * 3], ly = P[i * 3 + 1], lz = P[i * 3 + 2];
      const x = b.p.x + R[0] * lx + R[1] * ly + R[2] * lz;
      const y = b.p.y + R[3] * lx + R[4] * ly + R[5] * lz;
      const z = b.p.z + R[6] * lx + R[7] * ly + R[8] * lz;
      let fy = L.swimFloorAt(x, z) ?? L.baseHeightAt(x, z);
      for (const c of b.near) {
        if (c.maxY > floorTop || c.maxY <= fy) continue;
        if (x >= c.minX && x <= c.maxX && z >= c.minZ && z <= c.maxZ) fy = c.maxY;
      }
      minGap = Math.min(minGap, y - fy);
      for (const c of b.near) {
        if (c.maxY <= floorTop) continue;
        if (x > c.minX + 0.003 && x < c.maxX - 0.003 && z > c.minZ + 0.003 && z < c.maxZ - 0.003 && y > c.minY + 0.01 && y < c.maxY) {
          console.warn(`[loose] ${b.k.def.id} #${b.i} (${b.hp.x.toFixed(2)}, ${b.hp.z.toFixed(2)}): точка в коллайдере`, c);
          return 1;
        }
      }
    }
    if (Math.abs(minGap) > 0.02) {
      console.warn(`[loose] ${b.k.def.id} #${b.i} (${b.hp.x.toFixed(2)}, ${b.hp.z.toFixed(2)}): ${minGap > 0 ? 'висит' : 'утоплен'} на ${Math.abs(minGap).toFixed(2)} м`);
      return 1;
    }
    return 0;
  }

  private write(b: Body): void {
    _m.compose(b.p, b.q, _one);
    b.k.mesh.setMatrixAt(b.i, _m);
    if (b.k.cap) {
      if (!b.cap) _m.compose(b.p, b.q, _none);
      b.k.cap.setMatrixAt(b.i, _m);
    }
    b.k.moved = true;
  }

  private refreshBounds(K: KindRt): void {
    K.boundsDirty = false;
    K.boundsT = 0;
    K.mesh.computeBoundingSphere();
    K.cap?.computeBoundingSphere();
  }

  // ---------- отладка (сцены tools/scenes, ?debug=1) ----------

  /** Состояние предметов: вид, номер, центр масс, «вверх» (1 — стоит), не спит. */
  debugInfo(): Array<{ kind: LooseKindId; i: number; x: number; y: number; z: number; up: number; awake: boolean; cap: boolean }> {
    return this.bodies.map((b) => ({
      kind: b.k.def.id, i: b.i,
      x: +b.p.x.toFixed(3), y: +b.p.y.toFixed(3), z: +b.p.z.toFixed(3),
      up: +(1 - 2 * (b.q.x * b.q.x + b.q.z * b.q.z)).toFixed(3),
      awake: b.awake, cap: b.cap,
    }));
  }

  /** Толкнуть предмет: скорость (м/с) и вращение (рад/с) — для сцен проверки. */
  debugKick(kind: LooseKindId, i: number, vx: number, vy: number, vz: number, wx = 0, wy = 0, wz = 0): boolean {
    const b = this.kinds.find((k) => k.def.id === kind)?.bodies[i];
    if (!b) return false;
    b.v.set(vx, vy, vz);
    b.w.set(wx, wy, wz);
    this.wake(b);
    return true;
  }
}
