import * as THREE from 'three';
import type { Level } from './Level';
import { surfaceOf } from './surfaceKind';

/** Покрытие под точкой: для шагов и следов, для отскока и звука упавшей гильзы. */
export type Ground = 'snow' | 'stone' | 'wood' | 'metal' | 'water';

interface Item {
  obj: THREE.Object3D;
  minX: number; maxX: number;
  minY: number; maxY: number;
  minZ: number; maxZ: number;
}

const CELL = 0.5; // кэш ответа: клетка 0,5 × 0,5 м …
const BAND = 0.6; // … и слой по высоте (крыльцо, антресоль, ступени — разные ответы)
const BIN = 4;    // корзины объектов для отбора кандидатов под лучом, м
const ABOVE = 0.35;
const BELOW = 0.5;

const _o = new THREE.Vector3();
const _down = new THREE.Vector3(0, -1, 0);
const _up = new THREE.Vector3(0, 1, 0);
/** Над головой: от макушки до … м выше ног — крыша или перекрытие. */
const ROOF_LO = 1.9;
const ROOF_HI = 12;
const _box = new THREE.Box3();

const binKey = (bx: number, bz: number) => (bx + 4096) * 8192 + (bz + 4096);

/** Ответ луча: покрытие и высота его верха (NaN — под точкой только рельеф, т. е. снег). */
export interface Probe { g: Ground; y: number; powder?: boolean; }

/**
 * Карта покрытий (с 05.12.2026). Что под точкой — снег, плитка/камень, дерево, металл
 * или вода. Ответ ищется лениво: первый запрос в клетке пускает короткий луч вниз
 * только по тем объектам уровня, чей габарит над этой точкой (рельеф не трогаем:
 * где под точкой ничего нет — там снег), и кэшируется по клетке и слою высоты.
 * Вода — по чашам бассейнов и мелким купелям уровня, ниже зеркала.
 */
export class SurfaceMap {
  private items: Item[] = [];
  private readonly bins = new Map<number, number[]>();
  private readonly cache = new Map<number, Probe>();
  private readonly roofs = new Map<number, boolean>();
  private readonly rc = new THREE.Raycaster();
  private built = false;
  private version = -1;

  private checkWalls() {
    if (this.version === this.level.wallsVersion) return;
    this.version = this.level.wallsVersion;
    this.cache.clear();
    this.roofs.clear();
  }

  constructor(private level: Level) {
    this.rc.layers.enableAll(); // полы интерьера — на слое «только основная камера»
  }

  /** Покрытие под точкой; y — высота ног или гильзы. */
  at(x: number, z: number, y: number): Ground {
    if (this.isWater(x, z, y)) return 'water';
    return this.cell(x, z, y).g;
  }

  /**
   * Высота верха покрытия под точкой (плитка и настилы лежат на 2–3 см выше «пола»
   * коллайдеров); NaN — под точкой только рельеф.
   */
  topAt(x: number, z: number, y: number): number {
    return this.cell(x, z, y).y;
  }

  /** На припорошенной плитке и дереве остаются следы, звук шага зависит от основания. */
  hasPowder(x: number, z: number, y: number): boolean {
    return this.cell(x, z, y).powder === true;
  }

  private cell(x: number, z: number, y: number): Probe {
    if (!this.built) this.build();
    this.checkWalls();
    const ix = Math.floor(x / CELL);
    const iz = Math.floor(z / CELL);
    const iy = Math.floor((y + 8) / BAND);
    const key = ((ix + 2048) * 4096 + (iz + 2048)) * 64 + iy;
    let c = this.cache.get(key);
    if (c === undefined) {
      c = this.sample(x, z, y + ABOVE, y - BELOW);
      this.cache.set(key, c);
    }
    return c;
  }

  /**
   * Вода под точкой, точка не выше зеркала: чаша бассейна (точный контур зеркала) или
   * купель. Зона «в воде» у купелей шире зеркала (заходит на бортики) — там вода, только
   * если луч сверху первой встречает воду, а не бортик.
   */
  isWater(x: number, z: number, y: number): boolean {
    const wy = this.level.waterYAt(x, z);
    if (y > wy + 0.06) return false;
    if (this.level.swimFloorAt(x, z) !== null) return true;
    if (!this.level.isInWater(x, z)) return false;
    return this.cell(x, z, wy).g === 'water';
  }

  /**
   * Крыша или перекрытие над точкой (y — высота ног): в помещении тепло, пар изо рта и от
   * тела там не виден. Кэш — клетка 1 × 1 м и слой 1 м по высоте. Луч сверху вниз ловит
   * кровли (их верх смотрит вверх), луч от макушки вверх — потолки и перекрытия этажей.
   */
  roofed(x: number, z: number, y: number): boolean {
    if (!this.built) this.build();
    this.checkWalls();
    const key = ((Math.floor(x) + 2048) * 4096 + (Math.floor(z) + 2048)) * 64 + Math.floor(y + 8);
    let r = this.roofs.get(key);
    if (r === undefined) {
      r = this.castRoof(x, z, y);
      this.roofs.set(key, r);
    }
    return r;
  }

  private castRoof(x: number, z: number, y: number): boolean {
    const list = this.bins.get(binKey(Math.floor(x / BIN), Math.floor(z / BIN)));
    if (!list) return false;
    const lo = y + ROOF_LO;
    const hi = y + ROOF_HI;
    for (const i of list) {
      const it = this.items[i];
      if (x < it.minX || x > it.maxX || z < it.minZ || z > it.maxZ || it.maxY < lo || it.minY > hi) continue;
      if (it.obj.userData.water) continue;
      this.rc.set(_o.set(x, hi, z), _down);
      this.rc.far = hi - lo;
      if (this.rc.intersectObject(it.obj, false).length > 0) return true;
      this.rc.set(_o.set(x, lo, z), _up);
      if (this.rc.intersectObject(it.obj, false).length > 0) return true;
    }
    return false;
  }

  private build(): void {
    this.built = true;
    const skip = new Set<THREE.Object3D>(this.level.doors.raycastTargets); // створки двигаются
    for (const obj of this.level.raycastTargets) {
      if (skip.has(obj) || obj.userData.loose) continue; // подвижные предметы уезжают (LooseProps.ts)
      const mesh = obj as THREE.Mesh;
      if (!mesh.geometry) continue;
      obj.updateWorldMatrix(true, false);
      const inst = obj as THREE.InstancedMesh;
      if (inst.isInstancedMesh) {
        if (!inst.boundingBox) inst.computeBoundingBox();
        _box.copy(inst.boundingBox!);
      } else {
        if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
        _box.copy(mesh.geometry.boundingBox!);
      }
      _box.applyMatrix4(obj.matrixWorld);
      // рельеф во весь участок пропускаем: там, где под точкой ничего нет, — снег
      if (_box.max.x - _box.min.x > 150 && _box.max.z - _box.min.z > 150) continue;
      const i = this.items.length;
      this.items.push({
        obj,
        minX: _box.min.x, maxX: _box.max.x,
        minY: _box.min.y, maxY: _box.max.y,
        minZ: _box.min.z, maxZ: _box.max.z,
      });
      for (let bx = Math.floor(_box.min.x / BIN); bx <= Math.floor(_box.max.x / BIN); bx++) {
        for (let bz = Math.floor(_box.min.z / BIN); bz <= Math.floor(_box.max.z / BIN); bz++) {
          const k = binKey(bx, bz);
          let list = this.bins.get(k);
          if (!list) this.bins.set(k, (list = []));
          list.push(i);
        }
      }
    }
  }

  /**
   * Точный ответ без кэша: луч вниз от top до bottom по объектам уровня над точкой
   * (гильза ищет бортик или бордюр под собой — в клетке кэша их край мог не попасть).
   */
  sample(x: number, z: number, top: number, bottom: number): Probe {
    if (!this.built) this.build();
    this.checkWalls();
    const list = this.bins.get(binKey(Math.floor(x / BIN), Math.floor(z / BIN)));
    if (!list) return { g: 'snow', y: NaN };
    this.rc.set(_o.set(x, top, z), _down);
    this.rc.far = top - bottom;
    let best: THREE.Intersection | null = null;
    for (const i of list) {
      const it = this.items[i];
      if (x < it.minX || x > it.maxX || z < it.minZ || z > it.maxZ || it.minY > top || it.maxY < bottom) continue;
      const hit = this.rc.intersectObject(it.obj, false)[0];
      if (hit && (!best || hit.distance < best.distance)) best = hit;
    }
    if (!best) return { g: 'snow', y: NaN };
    if (best.object.userData.water) return { g: 'water', y: best.point.y };
    const kind = surfaceOf(best.object).kind;
    const material = (best.object as THREE.Mesh).material;
    const powder = !Array.isArray(material) && material.userData.powder === true;
    return { g: kind === 'glass' ? 'stone' : kind, y: best.point.y, powder };
  }
}
