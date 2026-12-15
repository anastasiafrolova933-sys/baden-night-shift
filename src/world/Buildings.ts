import * as THREE from 'three';
import type { AABB, Level } from './Level';
import { buildings, reach } from './BuildingList';

interface Fragment {
  position: THREE.BufferAttribute;
  start: number;
  length: number;
  stage: number;
  pieces?: number[];
  sections?: { offset: number; end: number; x: number; y: number; z: number; spin: number }[];
  saved?: Float32Array;
}

// При слиянии статики исходные меши остаются целями лучей. Каждому дому
// принадлежат только его вершины в общих буферах, без новых вызовов отрисовки.
class Parts {
  readonly meshes: THREE.Mesh[] = [];
  readonly cols: AABB[] = [];
  readonly lights: number[] = [];
  readonly power: ((enabled: boolean) => void)[] = [];
  readonly spans: Fragment[] = [];
  readonly restore: (() => void)[] = [];
  hp: number;
  stage = 0;
  progress = 1;
  constructor(readonly id: number, readonly spec: typeof buildings[number]) {
    this.hp = spec.hp;
  }
}

export class Buildings {
  readonly parts = buildings.map((spec, i) => new Parts(i, spec));
  private owners = new WeakMap<THREE.Object3D, Parts>();
  revision = 0;
  refreshLight?: () => void;
  private box = new THREE.Box3();
  private ray = new THREE.Ray();
  private point = new THREE.Vector3();

  constructor(private level: Level) {}

  register(id: number, roots: THREE.Object3D[], cols: AABB[], start = 0, end = 0) {
    const part = this.parts[id];
    for (const root of roots) root.traverse(o => {
      if (!(o instanceof THREE.Mesh)) return;
      const mat = o.material as THREE.Material;
      const hit = mat.userData?.hit;
      o.userData.fall ??= mat.userData?.fall ?? (hit === 'glass' ? 1 : hit === 'snow' ? 3 : 4);
      if (o.userData.doorLeaf !== undefined) o.userData.fall = 1;
      this.owners.set(o, part);
      part.meshes.push(o);
    });
    for (const col of cols) {
      col.building = id;
      part.cols.push(col);
    }
    for (let i = start; i < end; i++) part.lights.push(i);
  }

  bindLights(halos: THREE.InstancedMesh) {
    for (const p of this.parts) for (const i of p.lights) this.fixture(p.id, halos, i);
  }

  fixture(id: number, mesh: THREE.InstancedMesh, index: number) {
    const m = new THREE.Matrix4();
    mesh.getMatrixAt(index, m);
    const hidden = new THREE.Matrix4().makeScale(0, 0, 0);
    this.parts[id].power.push(enabled => {
      mesh.setMatrixAt(index, enabled ? m : hidden);
      mesh.instanceMatrix.needsUpdate = true;
    });
  }

  merged = (mesh: THREE.Mesh, position: THREE.BufferAttribute, start: number, length: number) => {
    const { fall: stage, pieces } = mesh.userData;
    this.owners.get(mesh)?.spans.push({ position, start, length, stage, pieces });
  };

  // Тот же список препятствий используется для движения и выбора здания.
  // Небольшой допуск помогает на сенсорном экране. Цель за стеной недоступна.
  focus(origin: THREE.Vector3, direction: THREE.Vector3, hit: THREE.Vector3) {
    this.ray.set(origin, direction);
    let best = reach, id = -1;
    const { min, max } = this.box;
    for (const c of this.level.obstacles) {
      // Сквозь выбитое окно можно идти, но можно и продолжить разрушение в том же ракурсе.
      if (c.off && !(c.fall && c.building !== undefined && this.parts[c.building].hp)) continue;
      if ((c.movable && !c.car) || c.maxY < origin.y - 5 || c.minY > origin.y + 8) continue;
      if (origin.x + best < c.minX || origin.x - best > c.maxX || origin.z + best < c.minZ || origin.z - best > c.maxZ) continue;
      const pad = c.building === undefined ? 0 : 0.26;
      min.set(c.minX - pad, c.minY, c.minZ - pad);
      max.set(c.maxX + pad, c.maxY + pad, c.maxZ + pad);
      if (!this.ray.intersectBox(this.box, this.point)) continue;
      const distance = this.point.distanceTo(origin);
      if (distance >= best) continue;
      best = distance;
      id = c.car && this.level.car.hp ? this.level.car.id : (c.building ?? -1);
      hit.copy(this.point);
    }
    return id;
  }

  damage(id: number, hp: number, instant = false) {
    const part = this.parts[id];
    if (!part || !Number.isInteger(hp) || hp < 0 || hp >= part.hp) return false;
    const stage = hp ? part.spec.hp - hp : 4;
    if (part.progress < 1) this.collapse(part, 1);
    if (!part.stage) {
      for (const enable of part.power) enable(false);
      this.level.doors.removeBuilding(id);
    }
    const previous = part.stage;
    part.hp = hp;
    part.stage = stage;
    part.progress = 0;
    for (const mesh of part.meshes) {
      if (mesh.userData.fall <= previous || mesh.userData.fall > stage) continue;
      const cast = mesh.raycast, visible = mesh.visible;
      mesh.raycast = () => {};
      mesh.visible = false;
      part.restore.push(() => { mesh.raycast = cast; mesh.visible = visible; });
    }
    for (const c of this.level.obstacles) {
      if (c.building === id && (c.fall ?? 4) <= stage) c.off = true;
    }
    this.dirty(part);
    for (const f of part.spans) {
      if (f.stage > stage || f.saved) continue;
      const array = f.position.array as Float32Array;
      f.saved = array.slice(f.start, f.start + f.length);
      if (f.stage < stage || stage === 1 || instant) {
        array.fill(0, f.start, f.start + f.length);
        f.position.addUpdateRange(f.start, f.length);
        f.position.needsUpdate = true;
      } else if (stage === 2 || stage === 3) {
        // Каждая реальная балка и каждая плита сохраняют форму при падении.
        const src = f.saved;
        let offset = 0;
        f.sections = (f.pieces ?? [f.length]).map((n, i) => {
          let x = 0, y = 0, z = 0;
          const end = offset + n;
          for (let j = offset; j < end; j += 3) { x += src[j]; y += src[j + 1]; z += src[j + 2]; }
          const spin = Math.sin(i * 123.47 + f.start + 1);
          const section = { offset, end, x: x * 3 / n, y: y * 3 / n, z: z * 3 / n, spin };
          offset = end;
          return section;
        });
      }
    }
    if (instant || stage === 1) part.progress = 1;
    if (stage >= 3) this.refreshLight?.();
    return true;
  }

  private dirty(part: Parts) {
    const { x, z, radius: r } = part.spec;
    this.revision++;
    this.level.wallsVersion++;
    this.level.pathDirty.push({ minX: x - r, maxX: x + r, minZ: z - r, maxZ: z + r });
  }

  // Только контакт с падающей геометрией. Радиус корпуса служит лишь для быстрого отсева.
  private crushBox = new THREE.Box3();
  private tri = new THREE.Triangle();
  private contact(f: Fragment, feet: THREE.Vector3) {
    const {x,y,z} = feet;
    const box = this.crushBox;
    box.min.set(x-.32,y+.18,z-.32);
    box.max.set(x+.32,y+1.69,z+.32);
    const a = f.position.array, src = f.saved!;
    const tri = this.tri;
    for (let j=f.start, i=0; i<f.length; i+=9, j+=9) {
      // Статичные полы, мелкие крепления и предметы на уровне ног не считаются.
      if (Math.max(src[i+1],src[i+4],src[i+7]) < y+.84 ||
          Math.max(a[j+1],a[j+4],a[j+7]) < box.min.y || Math.min(a[j+1],a[j+4],a[j+7]) > box.max.y ||
          Math.max(a[j],a[j+3],a[j+6]) < box.min.x || Math.min(a[j],a[j+3],a[j+6]) > box.max.x ||
          Math.max(a[j+2],a[j+5],a[j+8]) < box.min.z || Math.min(a[j+2],a[j+5],a[j+8]) > box.max.z) continue;
      tri.a.fromArray(a,j); tri.b.fromArray(a,j+3); tri.c.fromArray(a,j+6);
      if (tri.getArea() > .045 && box.intersectsTriangle(tri)) return true;
    }
    return false;
  }

  private collapse(part: Parts, t: number) {
    part.progress = t;
    const base = part.spec.base, fall = t * t;
    for (const f of part.spans) {
      if (f.stage !== part.stage) continue;
      const a = f.position.array as Float32Array, src = f.saved!;
      if (t === 1) {
        a.fill(0, f.start, f.start + f.length);
        f.sections = undefined;
      } else if (f.sections) {
        for (const b of f.sections) {
          const u = Math.max(0, (t - 0.14 * Math.abs(b.spin)) / (1 - 0.14 * Math.abs(b.spin)));
          const angle = b.spin * u * (part.stage === 2 ? 1.65 : 0.58);
          const sin = Math.sin(angle), cos = Math.cos(angle);
          const drop = (b.y - base + 1.8) * u * u;
          for (let j = b.offset; j < b.end; j += 3) {
            const x = src[j] - b.x, y = src[j + 1] - b.y;
            a[f.start + j] = b.x + x * cos - y * sin + b.spin * u * 0.48;
            a[f.start + j + 1] = b.y - drop + x * sin + y * cos;
            a[f.start + j + 2] = src[j + 2] + u * b.spin * 0.82;
          }
        }
      } else for (let j = 0; j < src.length; j += 3) {
        const height = src[j + 1] - base;
        // Волна обрушения проходит по фасаду, соседние секции оседают с задержкой.
        const side = THREE.MathUtils.clamp((src[j] - part.spec.x) / part.spec.radius, -1, 1);
        const sink = fall * (1 + 0.76 * (1 - fall) * side);
        a[f.start + j] = src[j] + height * sink * 0.17;
        a[f.start + j + 1] = base + height * (1 - sink) - 0.24 * sink;
      }
      f.position.addUpdateRange(f.start, f.length);
      f.position.needsUpdate = true;
    }
  }

  update(dt: number, feet?: THREE.Vector3): number {
    let crushed = -1;
    for (const part of this.parts) {
      if (part.progress >= 1) continue;
      const {x,z,radius} = part.spec;
      const near = feet && part.stage >= 3 && Math.hypot(feet.x-x,feet.z-z) < radius+2;
      const end = Math.min(1,part.progress + dt/.72);
      // Дробим крупный шаг, чтобы крыша не пролетела сквозь персонажа при низком FPS.
      do {
        this.collapse(part, near ? Math.min(end, part.progress + .035) : end);
        if (near && part.progress > .18 && part.progress < 1 && crushed < 0 &&
          part.spans.some(f => f.stage === part.stage && this.contact(f,feet!))) crushed = part.id;
      } while (part.progress < end);
    }
    return crushed;
  }

  reset() {
    const before = this.revision;
    for (const p of this.parts) {
      if (p.hp < p.spec.hp) {
        for (const enable of p.power) enable(true);
        for (let i = p.restore.length - 1; i >= 0; i--) p.restore[i]();
        p.restore.length = 0;
        for (const f of p.spans) {
          if (!f.saved) continue;
          f.position.array.set(f.saved, f.start);
          f.saved = undefined;
          f.sections = undefined;
          f.position.addUpdateRange(f.start, f.length);
          f.position.needsUpdate = true;
        }
      }
      if (p.stage) {
        for (const c of p.cols) c.off = false;
        this.dirty(p);
      }
      p.stage = 0;
      p.progress = 1;
      p.hp = p.spec.hp;
    }
    if (before !== this.revision) this.refreshLight?.();
  }
}
