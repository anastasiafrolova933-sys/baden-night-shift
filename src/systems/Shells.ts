import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { ShellKind } from '../core/config';
import type { Effects } from '../core/Effects';
import type { Sound } from '../core/Sound';
import type { AABB, Level } from '../world/Level';
import type { Ground, SurfaceMap } from '../world/SurfaceMap';
import { MAIN_ONLY_LAYER } from '../world/layers';

// Стреляные гильзы (с 05.12.2026). Вылетают из окна затвора вправо, кувыркаются,
// отскакивают от пола по его материалу и катятся: плитка и металл — звонко и далеко,
// дерево — глуше, в снегу застревают почти сразу, в воде тонут с «плюх».
// Через LIFE секунд исчезают (уменьшаются). Рисуются InstancedMesh — один вызов на вид.

const LIFE = 10;
const FADE = 0.6;
const CAP = 48;          // гильз одного вида одновременно (лишние — старые уходят первыми)
const S = 0.0016;        // мм → м с запасом ×1,6: в 2–3 м от камеры настоящие гильзы — пиксели
const GRAV = 9.8;
const NEAR = 5;          // коллайдеры, которые гильза «знает»: в квадрате ±NEAR м от точки выброса
const BIN = 4;

const FLY = 0;
const ROLL = 1;
const REST = 2;
const SINK = 3;

/** Профили гильз [радиус, высота] в мм — тело вращения вокруг оси Y. */
const PROFILES: Record<Exclude<ShellKind, 'shotgun'>, Array<[number, number]>> = {
  rifle: [[0, 0], [4.9, 0], [4.9, 1.3], [4.3, 1.8], [4.7, 2.6], [4.5, 33], [3.3, 37.5], [3.2, 45], [0, 45]],
  pistol: [[0, 0], [5, 0], [5, 1.1], [4.5, 1.6], [4.8, 2.3], [4.75, 19], [0, 19]],
  magnum: [[0, 0], [6.3, 0], [6.3, 1.5], [5.4, 2.1], [6.1, 3.1], [5.8, 53], [4.1, 58.5], [3.9, 67], [0, 67]],
};

/** Стук по покрытию: упругость отскока, сохранение скорости вдоль пола. */
const BOUNCE: Record<Ground, { e: number; mu: number }> = {
  stone: { e: 0.42, mu: 0.62 },
  metal: { e: 0.46, mu: 0.66 },
  wood: { e: 0.3, mu: 0.55 },
  snow: { e: 0.04, mu: 0.12 },
  water: { e: 0, mu: 0.2 },
};

interface Shell {
  kind: ShellKind;
  slot: number;
  r: number;
  p: THREE.Vector3;
  v: THREE.Vector3;
  q: THREE.Quaternion;
  w: THREE.Vector3;
  axis: THREE.Vector3;
  roll: number;
  age: number;
  mode: number;
  bounces: number;
  sinkTo: number;
  /** Конусность (бутылочная гильза катится по дуге). */
  curve: number;
  /** Коллайдеры рядом с местом выброса: на уровне их ~2 тыс., гильзе нужны десятки. */
  near: AABB[];
  /** Последняя проба видимого покрытия: где (NaN — ещё не было), верх и материал. */
  px: number;
  pz: number;
  top: number;
  ground: Ground;
}

interface KindSet {
  mesh: THREE.InstancedMesh;
  slots: Array<Shell | null>;
  dirty: boolean;
}

const _y = new THREE.Vector3(0, 1, 0);
const _m = new THREE.Matrix4();
const _s = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _q2 = new THREE.Quaternion();
const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _zero = new THREE.Matrix4().makeScale(0, 0, 0);
const binKey = (bx: number, bz: number) => (bx + 4096) * 8192 + (bz + 4096);

function lathe(profile: Array<[number, number]>): THREE.BufferGeometry {
  const len = profile[profile.length - 1][1];
  const pts = profile.map(([r, y]) => new THREE.Vector2(r * S, (y - len / 2) * S));
  return new THREE.LatheGeometry(pts, 8);
}

/** Гильза дробовика: латунное донце + красный пластиковый корпус (две группы материалов). */
function shotgunHull(): THREE.BufferGeometry {
  const len = 70;
  const head = new THREE.LatheGeometry(
    [[0, 0], [10.6, 0], [10.6, 1.3], [10.2, 1.6], [10.3, 15], [0, 15]].map(([r, y]) => new THREE.Vector2(r * S, (y - len / 2) * S)),
    9
  );
  const hull = new THREE.LatheGeometry(
    [[0, 15], [10.1, 15], [10.1, 66], [8.6, 69], [3.5, 70], [0, 70]].map(([r, y]) => new THREE.Vector2(r * S, (y - len / 2) * S)),
    9
  );
  return mergeGeometries([head, hull], true)!;
}

export class Shells {
  private readonly sets = new Map<ShellKind, KindSet>();
  private readonly live: Shell[] = [];
  private tokens = 6;
  private readonly listener = new THREE.Vector3();
  private readonly tmp = new THREE.Vector3();
  /** Неподвижные коллайдеры уровня (без створок дверей) по корзинам BIN × BIN м. */
  private cols: ReadonlyArray<AABB> = [];
  /** Версия стен уровня, по которой собраны корзины (разбитое стекло — проём). */
  private ver = -1;
  private readonly bins = new Map<number, number[]>();
  private stamp = new Uint32Array(0);
  private stampId = 0;
  /** Гильза упала в воду (x, z) — Game рисует по ней маленький круг. */
  onPlop: ((x: number, z: number) => void) | null = null;

  constructor(
    scene: THREE.Scene,
    private level: Level,
    private surface: SurfaceMap,
    private sound: Sound,
    private effects: Effects
  ) {
    // латунь светлее и насыщеннее, чем на оружии: гильза на светлой плитке должна читаться
    const brass = new THREE.MeshStandardMaterial({ color: 0xe2b24a, metalness: 0.7, roughness: 0.28 });
    const plastic = new THREE.MeshStandardMaterial({ color: 0xa3241d, metalness: 0.05, roughness: 0.5 });
    const geos: Record<ShellKind, THREE.BufferGeometry> = {
      rifle: lathe(PROFILES.rifle),
      pistol: lathe(PROFILES.pistol),
      magnum: lathe(PROFILES.magnum),
      shotgun: shotgunHull(),
    };
    for (const kind of Object.keys(geos) as ShellKind[]) {
      const mat = kind === 'shotgun' ? [brass, plastic] : brass;
      const mesh = new THREE.InstancedMesh(geos[kind], mat, CAP);
      mesh.frustumCulled = false; // разлетаются по всей арене — общая сфера охвата не годится
      mesh.layers.set(MAIN_ONLY_LAYER); // в отражении воды не видны — не рисуем
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      for (let i = 0; i < CAP; i++) mesh.setMatrixAt(i, _zero);
      scene.add(mesh);
      this.sets.set(kind, { mesh, slots: new Array(CAP).fill(null), dirty: false });
    }
    this.index();
  }

  /** Корзины по коллайдерам; заново — когда в стене открылся проём или закрылся. */
  private index(): void {
    this.ver = this.level.wallsVersion;
    this.cols = this.level.allColliders().filter((c) => !c.off);
    this.bins.clear();
    this.stamp = new Uint32Array(this.cols.length);
    this.cols.forEach((c, i) => {
      for (let bx = Math.floor(c.minX / BIN); bx <= Math.floor(c.maxX / BIN); bx++) {
        for (let bz = Math.floor(c.minZ / BIN); bz <= Math.floor(c.maxZ / BIN); bz++) {
          const k = binKey(bx, bz);
          let list = this.bins.get(k);
          if (!list) this.bins.set(k, (list = []));
          list.push(i);
        }
      }
    });
  }

  /** Коллайдеры в квадрате ±NEAR м вокруг точки (без повторов). */
  private gather(p: THREE.Vector3): AABB[] {
    if (this.ver !== this.level.wallsVersion) this.index();
    const out: AABB[] = [];
    const id = ++this.stampId;
    for (let bx = Math.floor((p.x - NEAR) / BIN); bx <= Math.floor((p.x + NEAR) / BIN); bx++) {
      for (let bz = Math.floor((p.z - NEAR) / BIN); bz <= Math.floor((p.z + NEAR) / BIN); bz++) {
        const list = this.bins.get(binKey(bx, bz));
        if (!list) continue;
        for (const i of list) {
          if (this.stamp[i] === id) continue;
          this.stamp[i] = id;
          const c = this.cols[i];
          if (c.maxY < p.y - 8 || c.minY > p.y + 3) continue;
          out.push(c);
        }
      }
    }
    return out;
  }

  /**
   * Выбросить гильзу: pos — окно затвора, dir — направление выброса (вправо-вверх),
   * fwd — куда смотрит ствол (ось гильзы), inherit — скорость стрелка.
   */
  spawn(pos: THREE.Vector3, dir: THREE.Vector3, fwd: THREE.Vector3, kind: ShellKind, inherit: THREE.Vector3): void {
    const set = this.sets.get(kind)!;
    let slot = set.slots.indexOf(null);
    if (slot < 0) {
      // все места заняты — уходит самая старая гильза этого вида
      let oldest = 0;
      for (let i = 1; i < CAP; i++) if (set.slots[i]!.age > set.slots[oldest]!.age) oldest = i;
      this.free(set.slots[oldest]!);
      slot = oldest;
    }
    const speed = { rifle: 2.7, pistol: 2.3, magnum: 1.7, shotgun: 1.9 }[kind] * (0.8 + Math.random() * 0.4);
    const r = kind === 'shotgun' ? 10.6 * S : kind === 'magnum' ? 6.3 * S : 5 * S;
    const shell: Shell = {
      kind, slot, r,
      p: pos.clone(),
      v: dir.clone().multiplyScalar(speed).add(inherit)
        .add(_a.set(Math.random() - 0.5, Math.random() * 0.5, Math.random() - 0.5).multiplyScalar(0.5)),
      q: new THREE.Quaternion().setFromUnitVectors(_y, fwd),
      // кувырок через «голову» вокруг оси поперёк ствола + немного случайного вращения
      w: _b.crossVectors(fwd, _y).normalize().multiplyScalar(18 + Math.random() * 16)
        .add(_a.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(10)).clone(),
      axis: new THREE.Vector3(1, 0, 0),
      roll: 0,
      age: 0,
      mode: FLY,
      bounces: 0,
      sinkTo: 0,
      curve: kind === 'rifle' || kind === 'magnum' ? 1.4 : 0.25,
      near: this.gather(pos),
      px: NaN,
      pz: NaN,
      top: NaN,
      ground: 'stone',
    };
    set.slots[slot] = shell;
    this.live.push(shell);
  }

  update(dt: number, listener: THREE.Vector3): void {
    if (this.live.length === 0) return;
    this.listener.copy(listener);
    this.tokens = Math.min(6, this.tokens + dt * 16);
    for (let i = this.live.length - 1; i >= 0; i--) {
      const s = this.live[i];
      s.age += dt;
      if (s.age >= LIFE) {
        this.free(s);
        continue;
      }
      if (s.mode === FLY) this.fly(s, dt);
      else if (s.mode === ROLL) this.rollStep(s, dt);
      else if (s.mode === SINK) this.sinkStep(s, dt);
      else if (s.age < LIFE - FADE) continue; // лежит — матрица не меняется
      this.write(s);
    }
    for (const set of this.sets.values()) {
      if (set.dirty) {
        set.mesh.instanceMatrix.needsUpdate = true;
        set.dirty = false;
      }
    }
  }

  clear(): void {
    while (this.live.length) this.free(this.live[this.live.length - 1]);
    for (const set of this.sets.values()) set.mesh.instanceMatrix.needsUpdate = true;
  }

  // ---------- шаги физики ----------

  private fly(s: Shell, dt: number): void {
    const y0 = s.p.y;
    s.v.y -= GRAV * dt;
    s.v.multiplyScalar(Math.exp(-0.25 * dt));
    s.p.addScaledVector(s.v, dt);
    const wl = s.w.length();
    if (wl > 1e-3) s.q.premultiply(_q.setFromAxisAngle(_a.copy(s.w).divideScalar(wl), wl * dt));
    // опоры и стены — от высоты в начале шага: за кадр гильза пролетает 5–15 см и иначе
    // «проваливается» сквозь плитку или край ящика, на который падает
    const lim = Math.max(y0, s.p.y) + 0.01;
    this.walls(s, 0.35, lim);
    if (this.surface.isWater(s.p.x, s.p.z, s.p.y)) {
      this.plop(s);
      return;
    }
    const floor = this.floorAt(s, lim);
    if (s.p.y - s.r > floor || s.v.y > 0) {
      if (s.age > 5) this.settle(s, floor); // страховка: провалилась мимо всех опор
      return;
    }
    s.p.y = floor + s.r;
    const ground = Number.isNaN(s.px) ? this.surface.at(s.p.x, s.p.z, floor) : s.ground;
    if (ground === 'water') {
      this.plop(s); // декоративная вода без зоны бассейна
      return;
    }
    const impact = -s.v.y;
    const b = BOUNCE[ground];
    this.tink(s, ground, impact);
    s.bounces++;
    s.v.y = impact * b.e;
    s.v.x *= b.mu;
    s.v.z *= b.mu;
    s.w.multiplyScalar(0.55).add(_a.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(14));
    if (ground === 'snow') {
      // в снег — застревает торчком или боком, утонув наполовину
      s.p.y = floor + s.r * 0.25;
      s.mode = REST;
    } else if (s.v.y < 0.45 || s.bounces >= 4) {
      this.toRoll(s, floor);
    }
  }

  /** Легла на бок: дальше катится поперёк оси и скользит вдоль неё. */
  private toRoll(s: Shell, floor: number): void {
    s.axis.set(0, 1, 0).applyQuaternion(s.q);
    s.axis.y = 0;
    if (s.axis.lengthSq() < 1e-4) s.axis.set(Math.random() - 0.5, 0, Math.random() - 0.5);
    s.axis.normalize();
    s.roll = Math.random() * Math.PI * 2;
    s.v.y = 0;
    s.p.y = floor + s.r;
    s.mode = ROLL;
  }

  private rollStep(s: Shell, dt: number): void {
    const along = s.v.dot(s.axis);
    _a.copy(s.axis).multiplyScalar(along); // скольжение вдоль оси — быстро гаснет
    _b.copy(s.v).sub(_a); // качение поперёк — медленно
    _a.multiplyScalar(Math.exp(-7 * dt));
    _b.multiplyScalar(Math.exp(-1.5 * dt));
    s.v.copy(_a).add(_b);
    const vp = _b.length();
    // бутылочная гильза катится по дуге вокруг узкого конца
    s.axis.applyAxisAngle(_y, s.curve * vp * dt);
    s.p.addScaledVector(s.v, dt);
    const lim = s.p.y + 0.01;
    this.walls(s, 0.25, lim);
    if (this.surface.isWater(s.p.x, s.p.z, s.p.y)) {
      this.plop(s);
      return;
    }
    const floor = this.floorAt(s, lim);
    if (floor < s.p.y - s.r - 0.03) {
      // скатилась со ступени — снова падает
      s.mode = FLY;
      s.w.copy(s.axis).multiplyScalar((vp / s.r) * 0.5); // докатывается вокруг своей оси
      return;
    }
    s.p.y = floor + s.r;
    const sign = Math.sign(_a.crossVectors(s.axis, _b).y) || 1;
    s.roll += (sign * vp * dt) / s.r;
    s.q.setFromUnitVectors(_y, s.axis).premultiply(_q2.setFromAxisAngle(s.axis, s.roll));
    if (s.v.lengthSq() < 0.0016) s.mode = REST;
  }

  private sinkStep(s: Shell, dt: number): void {
    s.p.y -= 0.22 * dt;
    s.p.x += s.v.x * dt;
    s.p.z += s.v.z * dt;
    s.v.multiplyScalar(Math.exp(-2 * dt));
    s.q.premultiply(_q.setFromAxisAngle(s.axis, 1.2 * dt));
    if (s.p.y <= s.sinkTo + s.r) {
      s.p.y = s.sinkTo + s.r;
      s.mode = REST;
    }
  }

  /** Упала в воду: «плюх», брызги, медленно идёт ко дну. */
  private plop(s: Shell): void {
    const wy = this.level.waterYAt(s.p.x, s.p.z);
    this.tmp.set(s.p.x, wy + 0.01, s.p.z);
    this.effects.burst(this.tmp, 0x9fe8f2, { count: 3, speed: 0.5, size: 0.016, up: 1.1, ttl: 0.35 });
    this.onPlop?.(s.p.x, s.p.z);
    this.tink(s, 'water', Math.max(1, -s.v.y));
    s.p.y = Math.min(s.p.y, wy);
    s.sinkTo = this.level.groundHeightAt(s.p.x, s.p.z, wy - 3);
    s.v.set(s.v.x * 0.15, 0, s.v.z * 0.15);
    s.axis.set(Math.random() - 0.5, 0, Math.random() - 0.5).normalize();
    s.mode = SINK;
  }

  private settle(s: Shell, floor: number): void {
    s.p.y = floor + s.r;
    s.mode = REST;
  }

  /**
   * Опора под гильзой — как Level.groundHeightAt, но по ближним коллайдерам: верхи ниже
   * центра гильзы — пол (ступени, ящики), рельеф или дно чаши. Видимые поверхности без
   * коллайдера (бортики купелей, бордюры, плитка и настилы на 2–3 см выше «пола») —
   * точным лучом вниз, пока гильза у земли и сдвинулась от прошлой пробы на 8+ см.
   */
  private floorAt(s: Shell, lim: number): number {
    const { x, z } = s.p;
    let h = this.level.swimFloorAt(x, z) ?? this.level.baseHeightAt(x, z);
    for (const c of s.near) {
      if (c.off || c.maxY > lim || c.maxY <= h) continue;
      if (x >= c.minX - 0.02 && x <= c.maxX + 0.02 && z >= c.minZ - 0.02 && z <= c.maxZ + 0.02) h = c.maxY;
    }
    if (s.p.y - s.r - h < 0.45) {
      const dx = x - s.px;
      const dz = z - s.pz;
      if (!(dx * dx + dz * dz < 0.0064)) { // NaN (проб ещё не было) — тоже пробуем
        const pr = this.surface.sample(x, z, lim, h - 0.02);
        s.px = x;
        s.pz = z;
        s.top = pr.y;
        s.ground = pr.g;
      }
      if (s.top > h && s.top <= lim) h = s.top; // NaN (рельеф) не проходит сравнений
    }
    return h;
  }

  /**
   * Стены, бортики, ящики: гильза не пролетает сквозь ближние коллайдеры (уступы ниже
   * её центра — опора, а не стена) и отскакивает от них с потерей скорости.
   */
  private walls(s: Shell, keep: number, lim: number): void {
    const p = s.p;
    const R = s.r + 0.01;
    for (const c of s.near) {
      if (c.off || c.maxY <= lim || c.minY >= lim) continue;
      const cx = Math.min(Math.max(p.x, c.minX), c.maxX);
      const cz = Math.min(Math.max(p.z, c.minZ), c.maxZ);
      let nx = p.x - cx;
      let nz = p.z - cz;
      const d2 = nx * nx + nz * nz;
      if (d2 >= R * R) continue;
      if (d2 > 1e-12) {
        const d = Math.sqrt(d2);
        nx /= d;
        nz /= d;
        p.x = cx + nx * R;
        p.z = cz + nz * R;
      } else {
        // центр внутри — выталкиваем по наименьшему проникновению
        const pl = p.x - c.minX;
        const pr = c.maxX - p.x;
        const pb = p.z - c.minZ;
        const pf = c.maxZ - p.z;
        const m = Math.min(pl, pr, pb, pf);
        nx = m === pl ? -1 : m === pr ? 1 : 0;
        nz = m === pb ? -1 : m === pf ? 1 : 0;
        if (nx !== 0) nz = 0;
        if (nx < 0) p.x = c.minX - R; else if (nx > 0) p.x = c.maxX + R;
        else if (nz < 0) p.z = c.minZ - R; else p.z = c.maxZ + R;
      }
      const vn = s.v.x * nx + s.v.z * nz;
      if (vn < 0) {
        s.v.x -= (1 + keep) * vn * nx;
        s.v.z -= (1 + keep) * vn * nz;
        if (-vn > 0.6) this.tink(s, 'stone', -vn * 0.6);
      }
    }
    const b = this.level.bounds;
    p.x = Math.min(Math.max(p.x, b.minX + 1), b.maxX - 1);
    p.z = Math.min(Math.max(p.z, b.minZ + 1), b.maxZ - 1);
  }

  private tink(s: Shell, ground: Ground, impact: number): void {
    if (impact < 0.35 || this.tokens < 1) return;
    const d = s.p.distanceTo(this.listener);
    if (d > 22) return;
    this.tokens -= 1;
    const vol = Math.min(1, impact / 2.6) * (1 - d / 22) * (s.bounces === 0 ? 1 : 0.75);
    this.sound.shell(ground, s.kind, vol, s.p);
  }

  // ---------- отрисовка ----------

  private write(s: Shell): void {
    const set = this.sets.get(s.kind)!;
    const left = LIFE - s.age;
    const k = left < FADE ? Math.max(0, left / FADE) : 1;
    _m.compose(s.p, s.q, _s.setScalar(k));
    set.mesh.setMatrixAt(s.slot, _m);
    set.dirty = true;
  }

  private free(s: Shell): void {
    const set = this.sets.get(s.kind)!;
    if (set.slots[s.slot] === s) {
      set.slots[s.slot] = null;
      set.mesh.setMatrixAt(s.slot, _zero);
      set.dirty = true;
    }
    const i = this.live.indexOf(s);
    if (i >= 0) this.live.splice(i, 1);
  }
}
