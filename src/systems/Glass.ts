import * as THREE from 'three';
import type { Effects } from '../core/Effects';
import type { Sound } from '../core/Sound';
import type { Level } from '../world/Level';
import type { SurfaceMap } from '../world/SurfaceMap';
import { MAIN_ONLY_LAYER } from '../world/layers';
import { surfaceOf } from '../world/surfaceKind';

// Бьющееся стекло (06.12.2026). Стёклышки — витражи, окна, перегородки, зеркала и стёкла
// дверей — находятся по уровню сами: меш с материалом «стекло» среди целей лучей. У
// склеенных витражей (Batch) в userData.panes — диапазоны вершин каждого стёклышка
// (длинные полосы нарезаны по модулям импостов), у отдельных мешей (створки) — весь меш.
//
// Пуля бьёт по стёклышку: запас прочности по площади (мелкое — с одной пули, витраж
// 1,6 × 1,8 м — с двух, дробовик — сразу). Разбилось: вершины стёклышка схлопываются в
// точку (его не видно, пули и камера проходят насквозь), осколки летят по ходу пули и
// осыпаются вниз, на полу звенят и лежат ~12 с; в раме остаются острые зубцы. Новая игра —
// всё стекло на месте (reset).
//
// С 07.12.2026 разбитое стёклышко стены — проём (Level.openPane): стену-коллайдер за ним
// вырезает уровень, поле путей перестраивается на ходу — в разбитый витраж пролезают герой и
// зомби (подоконник выше шага — только герой, прыжком). Стёкла дверей — нет: дверь и так
// открывается. Закалённое стекло машины (userData.tempered у меша) рассыпается мелкой крошкой,
// зубцов в раме не оставляет.

const MAX_SHARDS = 320;
const MAX_TEETH = 480;
/** м²: стёкла больше (стеклянная кровля одним куском) не бьются — только трещины. */
const MAX_AREA = 9;
const GRAV = 9.8;
const THICK = 0.006; // толщина осколка, м
const REST_TIME = 12; // с — сколько осколок лежит, потом тает
const FADE = 1.2;

interface Pane {
  roof?:{broken:boolean};
  mesh: THREE.Mesh;
  /** Первая вершина стёклышка; count < 0 — весь меш (индексированный BoxGeometry створки). */
  start: number;
  count: number;
  // рамка стёклышка в координатах меша: центр, оси (u — по ширине, v — по высоте), нормаль
  c: THREE.Vector3;
  u: THREE.Vector3;
  v: THREE.Vector3;
  n: THREE.Vector3;
  hu: number;
  hv: number;
  area: number;
  maxHp: number;
  hp: number;
  broken: boolean;
  saved: Float32Array | null;
  tint: THREE.Color;
  /** Створка двери: ездит — зубцов в раме не оставляем. */
  moving: boolean;
  /** Прямоугольный брус (36 или 24 вершины): зубцы по краям рамы к месту. */
  box: boolean;
  /** Закалённое (стёкла фургона): крошка вместо осколков, рама пустая. */
  tempered: boolean;
  /** Номер луча, что бил последним (Glass.hit). */
  ray: number;
  /** Разбито, и за ним открылся проём в стене (Level.openPane) — для проверок. */
  opened: boolean;
}

const FREE = 0;
const FLY = 1;
const REST = 2;

interface Shard {
  mode: number;
  p: THREE.Vector3;
  v: THREE.Vector3;
  q: THREE.Quaternion;
  /** Угловая скорость: ось × рад/с. */
  w: THREE.Vector3;
  s: THREE.Vector3;
  life: number;
  floor: number;
  water: boolean;
  px: number;
  pz: number;
  yaw: number;
}

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _v = new THREE.Vector3();
const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _c = new THREE.Vector3();
const _U = new THREE.Vector3();
const _V = new THREE.Vector3();
const _N = new THREE.Vector3();
const _C = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);
const _Z = new THREE.Vector3(0, 0, 1);
const _flat = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2);
const _zero = new THREE.Matrix4().makeScale(0, 0, 0);
const _white = new THREE.Color(0xffffff);
const rnd = (a: number, b: number) => a + Math.random() * (b - a);

export class Glass {
  private readonly panes: Pane[] = [];
  private readonly byMesh = new Map<THREE.Object3D, Pane[]>();
  private readonly shards: Shard[] = [];
  private readonly shardMesh: THREE.InstancedMesh;
  private readonly teethMesh: THREE.InstancedMesh;
  private next = 0;
  private used = 0;
  private teeth = 0;
  private remnants=new Map<THREE.Mesh,number[]>();
  clearFrames(meshes:THREE.Mesh[]) {
    for(const mesh of meshes) {
      const slots=this.remnants.get(mesh);
      if(!slots) continue;
      for(const i of slots) this.teethMesh.setMatrixAt(i,_zero);
      this.teethMesh.instanceMatrix.needsUpdate=true;
      this.remnants.delete(mesh);
    }
  }
  private flying = 0;
  private resting = 0;
  /** Звуки упавших осколков: не больше ~8 в секунду. */
  private tinkleBudget = 8;

  constructor(
    scene: THREE.Scene,
    private readonly level: Level,
    private readonly surface: SurfaceMap,
    private readonly sound: Sound,
    private readonly effects: Effects,
    private readonly listener: THREE.Vector3,
    private readonly lowSpec: boolean,
  ) {
    this.collect();
    const mat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.62,
      roughness: 0.05,
      metalness: 0.25,
      side: THREE.DoubleSide,
      depthWrite: false,
      envMapIntensity: 1.6,
    });
    // отражения неба — как у самого стекла: карта окружения от Surfaces, и с 07.12.2026 ночью
    // тускнеют вместе со стеклом (Surfaces.setNight)
    level.atmosphere.surf.shine(mat);
    const geo = shardGeometry();
    const mk = (cap: number) => {
      const m = new THREE.InstancedMesh(geo, mat, cap);
      m.frustumCulled = false; // осколки по всей арене
      m.layers.set(MAIN_ONLY_LAYER); // в отражении воды не рисуем
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      for (let i = 0; i < cap; i++) {
        m.setMatrixAt(i, _zero);
        m.setColorAt(i, _white);
      }
      m.count = 0;
      m.renderOrder = 1;
      scene.add(m);
      return m;
    };
    this.shardMesh = mk(MAX_SHARDS);
    this.teethMesh = mk(MAX_TEETH);
    for (let i = 0; i < MAX_SHARDS; i++) {
      this.shards.push({
        mode: FREE, p: new THREE.Vector3(), v: new THREE.Vector3(), q: new THREE.Quaternion(),
        w: new THREE.Vector3(), s: new THREE.Vector3(), life: 0, floor: 0, water: false, px: NaN, pz: NaN, yaw: 0,
      });
    }
    // Стабильные индексы старых витражей в сетевых комнатах.
    // Pane IDs travel over the existing room protocol. Always append the six
    // vehicle panes after the historic set, regardless of scenery quality.
    const order=(p:Pane)=>p.mesh.userData.roofPane?3:p.mesh.userData.carPane?2:p.mesh.userData.cabinPane?1:0;
    this.panes.sort((a,b)=>order(a)-order(b));
    console.info(`[glass] стёклышек: ${this.panes.length}`);
  }

  /** Сколько стёкол разбито (для проверок). */
  get brokenCount(): number {
    let n = 0;
    for (const p of this.panes) if (p.broken) n++;
    return n;
  }

  /**
   * Пуля попала в стекло: damage — урон пули с учётом дистанции, ray — номер луча (у
   * стекла-бруса две грани, луч цепляет обе — урон засчитываем один раз).
   *  -1 — стёклышка уже нет (вторая грань только что разбитого): попадание пропустить;
   *   0 — обычное попадание: след-трещина;
   *   1 — выходная грань того же стёклышка: след, но слоем стекла не считать;
   *   2 — разбилось: без следа, звенит само.
   */
  hit(h: THREE.Intersection, dir: THREE.Vector3, damage: number, ray: number): number {
    const pane = this.find(h.object, h.faceIndex ?? -1);
    if (!pane) return 0;
    if (pane.broken) return -1;
    if (pane.ray === ray) return 1;
    pane.ray = ray;
    pane.hp -= damage;
    if (pane.hp > 0) return 0;
    this.shatter(pane, h.point, dir);
    this.onBreak?.(this.panes.indexOf(pane));
    return 2;
  }

  /** Новая игра: всё стекло целое, осколков нет, проёмы в стенах закрыты. */
  reset(): void {
    this.level.closeOpenings();
    this.remnants.clear();
    for (const p of this.panes) {
      p.hp = p.maxHp;
      p.ray = -1;
      p.opened = false;
      if (!p.broken) continue;
      p.broken = false;
      const pos = p.mesh.geometry.attributes.position as THREE.BufferAttribute;
      const s0 = p.count < 0 ? 0 : p.start;
      if (p.saved) (pos.array as Float32Array).set(p.saved, s0 * 3);
      pos.addUpdateRange(s0 * 3, p.saved ? p.saved.length : 0);
      pos.needsUpdate = true;
    }
    for (const s of this.shards) s.mode = FREE;
    for (let i = 0; i < this.used; i++) this.shardMesh.setMatrixAt(i, _zero);
    for (let i = 0; i < this.teeth; i++) this.teethMesh.setMatrixAt(i, _zero);
    this.shardMesh.instanceMatrix.needsUpdate = true;
    this.teethMesh.instanceMatrix.needsUpdate = true;
    this.next = this.used = this.teeth = this.flying = this.resting = 0;
    this.shardMesh.count = 0;
    this.teethMesh.count = 0;
  }

  update(dt: number): void {
    this.tinkleBudget = Math.min(8, this.tinkleBudget + dt * 8);
    let dirty = false;
    let flying = 0;
    let resting = 0;
    for (let i = 0; i < this.used; i++) {
      const s = this.shards[i];
      if (s.mode === FREE) continue;
      if (s.mode === FLY) {
        this.fly(s, dt);
        flying++;
      } else {
        s.life -= dt;
        if (s.life <= 0) {
          s.mode = FREE;
          this.shardMesh.setMatrixAt(i, _zero);
          dirty = true;
          continue;
        }
        resting++;
        if (s.life > FADE) continue; // лежит — матрица не меняется
      }
      if (s.mode === FREE) {
        this.shardMesh.setMatrixAt(i, _zero);
      } else {
        const k = s.mode === REST ? THREE.MathUtils.clamp(s.life / FADE, 0, 1) : 1;
        _m.compose(s.p, s.q, _v.copy(s.s).multiplyScalar(k).setZ(1));
        this.shardMesh.setMatrixAt(i, _m);
      }
      dirty = true;
    }
    this.flying = flying;
    this.resting = resting;
    if (dirty) this.shardMesh.instanceMatrix.needsUpdate = true;
    if (flying + resting === 0 && this.used > 0) {
      this.used = this.next = 0;
      this.shardMesh.count = 0;
    }
    this.shardMesh.visible = this.shardMesh.count > 0;
    this.teethMesh.visible = this.teethMesh.count > 0;
  }

  // ---------- стёклышки ----------

  private collect(): void {
    const users = new Map<THREE.BufferGeometry, number>();
    for (const o of this.level.raycastTargets) {
      const g = (o as THREE.Mesh).geometry;
      if (g) users.set(g, (users.get(g) ?? 0) + 1);
    }
    for (const o of this.level.raycastTargets) {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh || (mesh as THREE.InstancedMesh).isInstancedMesh || !mesh.geometry) continue;
      if (surfaceOf(mesh).kind !== 'glass') continue;
      const mat = (Array.isArray(mesh.material) ? mesh.material[0] : mesh.material) as THREE.MeshStandardMaterial;
      if (!mat.transparent && mat.map) continue; // витрина с нарисованным интерьером — только трещины
      const moving = mesh.userData.doorLeaf !== undefined || !!mesh.userData.carPane;
      const ranges = mesh.userData.panes as number[] | undefined;
      const list: Pane[] = [];
      if (ranges && !mesh.geometry.index) {
        for (let i = 0; i < ranges.length; i += 2) {
          const p = makePane(mesh, ranges[i], ranges[i + 1], moving, mat);
          if (p) list.push(p);
        }
      } else {
        if ((users.get(mesh.geometry) ?? 0) > 1) mesh.geometry = mesh.geometry.clone(); // общую не портим
        const p = makePane(mesh, 0, -1, moving, mat);
        if (p) list.push(p);
      }
      if (!list.length) continue;
      if(mesh.userData.roofPane) for(const p of list)
        p.roof=this.level.registerRoofPane(mesh,p.start,p.count<0?mesh.geometry.attributes.position.count:p.count);
      this.byMesh.set(mesh, list);
      this.panes.push(...list);
    }
  }

  private find(obj: THREE.Object3D, face: number): Pane | null {
    const list = this.byMesh.get(obj);
    if (!list) return null;
    if (list[0].count < 0) return list[0];
    const vi = face * 3;
    let lo = 0;
    let hi = list.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (list[mid].start <= vi) lo = mid;
      else hi = mid - 1;
    }
    const p = list[lo];
    return vi >= p.start && vi < p.start + p.count ? p : null;
  }

  onBreak?: (index: number) => void;

  sync(index: number): void {
    const p = this.panes[index];
    if (!p || p.broken) return;
    p.mesh.updateWorldMatrix(true, false);
    this.shatter(p, p.c.clone().applyMatrix4(p.mesh.matrixWorld), new THREE.Vector3(0,0,1));
  }

  wreckCar(silent:boolean):void {
    // All clients receive the wreck state. No additional network messages needed.
    for(const mesh of this.level.car.windows) {
      const pane=this.find(mesh,0);
      if(!pane || pane.broken) continue;
      mesh.updateWorldMatrix(true,false);
      this.shatter(pane,pane.c.clone().applyMatrix4(mesh.matrixWorld),new THREE.Vector3(0,1,0),silent);
    }
  }

  private shatter(pane: Pane, at: THREE.Vector3, dir: THREE.Vector3, silent=false): void {
    pane.broken = true;
    const mesh = pane.mesh;
    mesh.updateWorldMatrix(true, false);
    const mw = mesh.matrixWorld;
    const C = _C.copy(pane.c).applyMatrix4(mw);
    const U = _U.copy(pane.u).transformDirection(mw);
    const V = _V.copy(pane.v).transformDirection(mw);
    const N = _N.copy(pane.n).transformDirection(mw);

    // стёклышко исчезает: вершины — в одну точку (ни видно, ни попасть)
    const pos = mesh.geometry.attributes.position as THREE.BufferAttribute;
    const s0 = pane.count < 0 ? 0 : pane.start;
    const n = pane.count < 0 ? pos.count : pane.count;
    pane.saved = (pos.array as Float32Array).slice(s0 * 3, (s0 + n) * 3);
    for (let i = s0; i < s0 + n; i++) pos.setXYZ(i, pane.c.x, pane.c.y, pane.c.z);
    pos.addUpdateRange(s0 * 3, n * 3);
    pos.needsUpdate = true;

    // следы-трещины, что были на нём, — тоже
    if(silent) return;
    const hu = pane.hu + 0.12;
    const hv = pane.hv + 0.12;
    this.effects.clearDecals('glass', (p) => {
      _v.subVectors(p, C);
      return Math.abs(_v.dot(N)) < 0.15 && Math.abs(_v.dot(U)) < hu && Math.abs(_v.dot(V)) < hv;
    }, pane.count < 0 ? mesh : null);

    // пуля летит с той стороны, куда смотрит dir: осколки — по ходу, часть — назад к стрелку
    const side = dir.dot(N) >= 0 ? 1 : -1;
    const k = this.lowSpec ? 0.5 : 1;
    const count = pane.tempered
      ? Math.round(THREE.MathUtils.clamp(pane.area * 90 * k, this.lowSpec ? 10 : 18, this.lowSpec ? 16 : 32))
      : Math.round(THREE.MathUtils.clamp(pane.area * 9 * k, this.lowSpec ? 5 : 8, this.lowSpec ? 18 : 36));
    const big = Math.min(1.4, Math.sqrt(pane.area) / 1.2);
    for (let i = 0; i < count; i++) {
      const si = this.alloc();
      const s = this.shards[si];
      const su = rnd(-1, 1);
      const sv = rnd(-1, 1);
      s.p.copy(C).addScaledVector(U, su * pane.hu).addScaledVector(V, sv * pane.hv);
      const near = Math.exp(-s.p.distanceTo(at) / 0.7);
      const out = Math.random() < 0.8 ? side : -side; // ~20 % — к стрелку
      // в стороне от плоскости: луч вниз не ловит соседнее стёклышко под этим
      s.p.addScaledVector(N, out * rnd(0.04, 0.09));
      s.v.copy(dir).multiplyScalar(out === side ? near * rnd(1.5, 4.5) : 0)
        .addScaledVector(N, out * rnd(0.3, 0.9))
        .addScaledVector(U, rnd(-0.6, 0.6) * (0.3 + near))
        .addScaledVector(V, rnd(-0.2, 0.7) * near);
      const size = pane.tempered ? rnd(0.025, 0.05) : rnd(0.06, 0.17) * (1 + (1 - near) * 0.7) * big;
      s.s.set(size * rnd(0.6, 1.3) * (Math.random() < 0.5 ? -1 : 1), size * rnd(0.6, 1.4), 1);
      _m.makeBasis(U, V, _c.crossVectors(U, V));
      s.q.setFromRotationMatrix(_m).multiply(_q.setFromAxisAngle(_Z, rnd(0, Math.PI * 2)));
      s.w.set(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)).normalize().multiplyScalar(rnd(2, 12) * (0.35 + near));
      s.mode = FLY;
      s.life = 0;
      s.px = NaN;
      s.yaw = rnd(0, Math.PI * 2);
      this.shardMesh.setColorAt(si, pane.tint);
    }
    if (this.shardMesh.instanceColor) this.shardMesh.instanceColor.needsUpdate = true;
    if (!pane.moving && pane.box && !pane.tempered && !mesh.userData.cabinPane) this.addTeeth(pane, C, U, V);
    // проём в стене: в разбитый витраж пролезают (Level.openPane решит, можно ли)
    if(pane.roof) pane.roof.broken=pane.opened=true;
    else if (mesh.userData.cabinPane) pane.opened = this.level.openCabinPane(C);
    else if (!pane.moving) {
      const vy = Math.abs(V.y);
      pane.opened = this.level.openPane(C, U, N, pane.hu, C.y - pane.hv * vy, C.y + pane.hv * vy);
    }

    const d = C.distanceTo(this.listener);
    if (d < 45) this.sound.shatter(Math.min(1, pane.area / 4), 1 - d / 45, C.clone());
  }

  /** Острые зубцы, оставшиеся в раме по краям (плоские треугольники в плоскости стекла). */
  private addTeeth(pane: Pane, C: THREE.Vector3, U: THREE.Vector3, V: THREE.Vector3): void {
    const edges: Array<[THREE.Vector3, THREE.Vector3, number, THREE.Vector3, number]> = [
      // [середина края, вдоль края, полудлина, внутрь, длина зубцов]
      [C.clone().addScaledVector(V, -pane.hv), U, pane.hu, V, 0.32],
      [C.clone().addScaledVector(V, pane.hv), U, pane.hu, V.clone().negate(), 0.22],
      [C.clone().addScaledVector(U, -pane.hu), V, pane.hv, U, 0.16],
      [C.clone().addScaledVector(U, pane.hu), V, pane.hv, U.clone().negate(), 0.16],
    ];
    for (const [mid, along, half, inward, reach] of edges) {
      const m = Math.min(4, 1 + Math.floor((2 * half) / rnd(0.45, 0.8)));
      for (let j = 0; j < m && this.teeth < MAX_TEETH; j++) {
        if (Math.random() < 0.25) continue;
        const t = rnd(-0.9, 0.9) * half;
        _a.copy(mid).addScaledVector(along, t).addScaledVector(inward, 0.01);
        _b.copy(along);
        _c.crossVectors(_b, inward);
        _m.makeBasis(_b, inward, _c);
        _q.setFromRotationMatrix(_m);
        const base = rnd(0.08, 0.26);
        const tall = rnd(0.25, 1) * reach;
        _v.set(base * (Math.random() < 0.5 ? -1 : 1), tall, 1);
        _m.compose(_a, _q, _v);
        let slots=this.remnants.get(pane.mesh);
        if(!slots) this.remnants.set(pane.mesh,slots=[]);
        slots.push(this.teeth);
        this.teethMesh.setMatrixAt(this.teeth, _m);
        this.teethMesh.setColorAt(this.teeth, pane.tint);
        this.teeth++;
      }
    }
    this.teethMesh.count = this.teeth;
    this.teethMesh.instanceMatrix.needsUpdate = true;
    if (this.teethMesh.instanceColor) this.teethMesh.instanceColor.needsUpdate = true;
  }

  /** Номер свободного осколка; свободных нет — лежащий (кольцо), все летят — следующий. */
  private alloc(): number {
    let i = this.next;
    for (let tries = 0; tries < MAX_SHARDS; tries++) {
      i = this.next;
      this.next = (this.next + 1) % MAX_SHARDS;
      if (this.shards[i].mode !== FLY) break;
    }
    this.used = Math.max(this.used, i + 1);
    this.shardMesh.count = Math.max(this.shardMesh.count, this.used);
    return i;
  }

  private fly(s: Shard, dt: number): void {
    s.v.y -= GRAV * dt;
    s.v.multiplyScalar(Math.exp(-0.25 * dt)); // сопротивление воздуха плоского осколка
    s.p.addScaledVector(s.v, dt);
    const wl = s.w.length();
    if (wl > 1e-4) s.q.premultiply(_q.setFromAxisAngle(_a.copy(s.w).divideScalar(wl), wl * dt));
    const floor = this.floorAt(s);
    if (s.p.y > floor + THICK) return;
    if (s.water) {
      s.mode = REST; // в воду: ушёл на дно — его не видно (вода непрозрачная)
      s.life = 0.001;
      return;
    }
    s.p.y = floor + THICK;
    const vy = -s.v.y;
    if (vy > 1.1) {
      // отскок: теряет почти всю скорость, крутится медленнее
      s.v.set(s.v.x * 0.45, vy * 0.22, s.v.z * 0.45);
      s.w.multiplyScalar(0.5);
      this.tinkle(s, vy);
      return;
    }
    s.mode = REST;
    s.life = REST_TIME * rnd(0.8, 1.2);
    s.v.set(0, 0, 0);
    // лёг плашмя, повернувшись как угодно
    s.q.setFromAxisAngle(_up, s.yaw).multiply(_flat);
    if (vy > 0.4) this.tinkle(s, vy);
  }

  private tinkle(s: Shard, speed: number): void {
    if (this.tinkleBudget < 1) return;
    const d = s.p.distanceTo(this.listener);
    if (d > 25) return;
    this.tinkleBudget -= 1;
    this.sound.tinkle(Math.min(1, speed / 4) * (1 - d / 25), s.p.clone());
  }

  /**
   * Пол под осколком: луч вниз по объектам уровня (полы, ступени, бортики — SurfaceMap),
   * нет — рельеф; вода бассейна — осколок тонет. Проба — заново, когда сдвинулся на 0,3 м.
   */
  private floorAt(s: Shard): number {
    const { x, z } = s.p;
    const dx = x - s.px;
    const dz = z - s.pz;
    if (!(dx * dx + dz * dz < 0.09)) {
      s.px = x;
      s.pz = z;
      const base = this.level.baseHeightAt(x, z);
      const pr = this.surface.sample(x, z, s.p.y + 0.15, base - 0.05);
      if (!Number.isNaN(pr.y)) {
        s.floor = pr.y;
        s.water = pr.g === 'water';
      } else {
        s.water = this.level.swimFloorAt(x, z) !== null;
        s.floor = s.water ? this.level.waterYAt(x, z) : base;
      }
    }
    return s.floor;
  }
}

/** Стёклышко из диапазона вершин меша (count < 0 — весь меш): рамка, площадь, прочность. */
function makePane(mesh: THREE.Mesh, start: number, count: number, moving: boolean, mat: THREE.MeshStandardMaterial): Pane | null {
  const g = mesh.geometry;
  const pos = g.attributes.position as THREE.BufferAttribute;
  const s0 = count < 0 ? 0 : start;
  const n = count < 0 ? pos.count : count;
  if (n < 3) return null;
  const c = new THREE.Vector3();
  for (let i = s0; i < s0 + n; i++) c.add(_v.fromBufferAttribute(pos, i));
  c.divideScalar(n);
  // нормаль — по самому большому треугольнику (у бруса — лицевая грань)
  const normal = new THREE.Vector3();
  let best = 0;
  const tri = (ia: number, ib: number, ic: number) => {
    _a.fromBufferAttribute(pos, ia);
    _b.fromBufferAttribute(pos, ib).sub(_a);
    _c.fromBufferAttribute(pos, ic).sub(_a);
    _v.crossVectors(_b, _c);
    const area = _v.length();
    if (area > best) {
      best = area;
      normal.copy(_v).divideScalar(area);
    }
  };
  const idx = count < 0 ? g.index : null;
  if (idx) for (let i = 0; i + 2 < idx.count; i += 3) tri(idx.getX(i), idx.getX(i + 1), idx.getX(i + 2));
  else for (let i = s0; i + 2 < s0 + n; i += 3) tri(i, i + 1, i + 2);
  if (best === 0) return null;
  const u = new THREE.Vector3();
  if (Math.abs(normal.y) < 0.9) u.crossVectors(_up, normal).normalize();
  else u.set(1, 0, 0).addScaledVector(normal, -normal.x).normalize();
  const v = new THREE.Vector3().crossVectors(normal, u);
  let hu = 0;
  let hv = 0;
  for (let i = s0; i < s0 + n; i++) {
    _v.fromBufferAttribute(pos, i).sub(c);
    hu = Math.max(hu, Math.abs(_v.dot(u)));
    hv = Math.max(hv, Math.abs(_v.dot(v)));
  }
  const area = 4 * hu * hv;
  if (area > MAX_AREA || area < 0.01) return null;
  // мелкое (до ~0,4 м²) — с одной пули любого ствола, витраж 1,6 × 1,8 — с двух из автомата
  const maxHp = mesh.userData.cabinPane || mesh.userData.carPane || mesh.userData.roofPane ? 1 : THREE.MathUtils.clamp(12 + 9 * area, 16, 50);
  return {
    mesh, start: s0, count, c, u, v, n: normal, hu, hv, area, maxHp, hp: maxHp,
    broken: false, saved: null, moving, ray: -1, opened: false,
    box: count < 0 ? pos.count === 24 : n === 36,
    tempered: !!mesh.userData.tempered,
    tint: mat.color.clone().lerp(_white, 0.4),
  };
}

/** Осколок — тонкая треугольная пластинка: основание по x (−0,5…0,5), вершина (0,15; 1). */
function shardGeometry(): THREE.BufferGeometry {
  const A = [-0.5, 0];
  const B = [0.5, 0];
  const T = [0.15, 1];
  const z = THICK / 2;
  const p: number[] = [];
  const quad = (a: number[], b: number[]) => {
    p.push(a[0], a[1], -z, b[0], b[1], -z, b[0], b[1], z);
    p.push(a[0], a[1], -z, b[0], b[1], z, a[0], a[1], z);
  };
  p.push(A[0], A[1], z, B[0], B[1], z, T[0], T[1], z); // лицо
  p.push(A[0], A[1], -z, T[0], T[1], -z, B[0], B[1], -z); // изнанка
  quad(B, A);
  quad(T, B);
  quad(A, T);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.computeVertexNormals();
  return g;
}
