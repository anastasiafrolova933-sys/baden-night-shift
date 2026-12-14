import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { sceneShader } from './SceneLight';

// Склейка статики уровня (06.12.2026): после постройки уровня неподвижные меши сливаются
// в общие по материалу и клетке CELL × CELL м — вызовов отрисовки в разы меньше (на телефоне
// каждый вызов стоит процессору десятки микросекунд, в кадре их были сотни).
//
//   • Однотонные материалы без текстур (их у ящиков, стоек и мебели ~150 разных) — в один
//     общий «крашеный»: цвет, свечение, шероховатость и металл переезжают в вершины.
//   • Остальные (текстуры, сталь с отражениями) — склеиваются только с тем же материалом.
//   • Не трогаем: стекло (бьётся по стёклышку — Glass.ts), прозрачное, свои шейдеры (вода,
//     пар, деревья с ветром), инстансы (шезлонги, лес), двери и всё подвижное.
//
// Исходные меши остаются на месте невидимыми: в них по-прежнему попадают пули, по ним
// камера, шаги и гильзы узнают поверхность (лучи three.js видимость не проверяют). На
// видеокарту они не уходят — невидимое не рисуется и не загружается.

// м: клетка склейки — дальняя отсекается камерой целиком. Подбор 06.12.2026 (вызовов на
// «площади» без тени): 32 м — 292, 64 м — 249, без клеток — 243; треугольников поровну
const CELL = 64;

/** Текстурные слоты: материал с любым из них — не «крашеный». */
const TEX_SLOTS = [
  'map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'aoMap',
  'alphaMap', 'bumpMap', 'lightMap', 'displacementMap', 'envMap',
] as const;

export interface MergeOptions {
  /** Поддеревья, которые не трогаем (двери). */
  skip: THREE.Object3D[];
  onMerge?: (mesh: THREE.Mesh, position: THREE.BufferAttribute, start: number, length: number) => void;
  /** Материал получит карту окружения позже (Surfaces.isShiny): не перекрашивать в общий. */
  isShiny: (m: THREE.Material) => boolean;
}

export interface MergeStats {
  /** Сколько мешей спрятано (их заменили склеенные). */
  hidden: number;
  /** Сколько склеенных мешей появилось. */
  merged: number;
}

interface Item {
  mesh: THREE.Mesh;
  geo: THREE.BufferGeometry;
}

interface Group {
  material: THREE.Material;
  layers: number;
  cast: boolean;
  receive: boolean;
  items: Item[];
}

type AnyMat = THREE.Material & Record<string, unknown>;

export function mergeStatic(root: THREE.Object3D, opts: MergeOptions): MergeStats {
  const skip = new Set(opts.skip);
  root.updateMatrixWorld(true);

  const meshes: THREE.Mesh[] = [];
  const walk = (o: THREE.Object3D) => {
    if (!o.visible || skip.has(o)) return;
    if ((o as THREE.Mesh).isMesh && eligible(o as THREE.Mesh)) meshes.push(o as THREE.Mesh);
    for (const c of o.children) walk(c);
  };
  walk(root);

  const painted = new Map<THREE.Side, THREE.MeshStandardMaterial>();
  const groups = new Map<string, Group>();
  const box = new THREE.Box3();
  const center = new THREE.Vector3();
  for (const mesh of meshes) {
    const src = mesh.material as THREE.Material;
    const paint = paintable(src, opts.isShiny);
    const geo = prepare(mesh, paint ? null : keepFor(src as AnyMat));
    if (!geo) continue;
    if (paint) paintVertices(geo, src as THREE.MeshStandardMaterial, mesh.geometry);
    geo.computeBoundingBox();
    box.copy(geo.boundingBox!).getCenter(center);
    const cell = `${Math.floor(center.x / CELL)},${Math.floor(center.z / CELL)}`;
    const matKey = paint ? `painted:${src.side}` : basicKey(src) ?? src.uuid;
    const key = `${matKey}|${mesh.layers.mask}|${+mesh.castShadow}${+mesh.receiveShadow}|${signature(geo)}|${cell}`;
    let g = groups.get(key);
    if (!g) {
      let material = src;
      if (paint) {
        let pm = painted.get(src.side);
        if (!pm) painted.set(src.side, (pm = paintedMaterial(src.side)));
        material = pm;
      }
      g = { material, layers: mesh.layers.mask, cast: mesh.castShadow, receive: mesh.receiveShadow, items: [] };
      groups.set(key, g);
    }
    g.items.push({ mesh, geo });
  }

  const out = new THREE.Group();
  out.name = 'static-merged';
  let hidden = 0;
  for (const g of groups.values()) {
    // одиночке склеиваться не с кем — остаётся как была
    if (g.items.length < 2 && !g.material.userData.staticPainted && ![2, 3].includes(g.items[0].mesh.userData.fall)) continue;
    const merged = mergeGeometries(g.items.map((i) => i.geo), false);
    if (!merged) {
      console.warn(`[static] не склеилось: ${g.items.length} шт. (${g.material.type})`);
      continue;
    }
    merged.computeBoundingSphere();
    const m = new THREE.Mesh(merged, g.material);
    m.layers.mask = g.layers;
    m.castShadow = g.cast;
    m.receiveShadow = g.receive;
    m.matrixAutoUpdate = false; // геометрия уже в мировых координатах
    out.add(m);
    let offset = 0;
    for (const i of g.items) {
      const length = i.geo.attributes.position.count * 3;
      opts.onMerge?.(i.mesh, merged.attributes.position as THREE.BufferAttribute, offset, length);
      offset += length;
      i.mesh.visible = false; // остаётся целью лучей (пули, камера, шаги)
      hidden++;
    }
  }
  if (out.children.length) root.add(out);
  return { hidden, merged: out.children.length };
}

/** Неподвижный непрозрачный меш с обычным материалом — его можно слить с соседями. */
function eligible(mesh: THREE.Mesh): boolean {
  const m = mesh.material as AnyMat | AnyMat[];
  if (Array.isArray(m)) return false;
  const any = mesh as unknown as Record<string, unknown>;
  if (any.isInstancedMesh || any.isSkinnedMesh || any.isBatchedMesh) return false;
  if (mesh.children.length || mesh.renderOrder !== 0 || !mesh.frustumCulled) return false;
  if (mesh.onBeforeRender !== THREE.Object3D.prototype.onBeforeRender) return false; // отражение воды
  if (mesh.customDepthMaterial || mesh.customDistanceMaterial) return false;
  const u = mesh.userData;
  if (u.dynamic || u.water || u.loungers || u.doorLeaf !== undefined || u.noMerge) return false;
  if (mesh.matrixWorld.determinant() < 0) return false; // зеркальный масштаб вывернул бы грани
  const g = mesh.geometry;
  // группы граней (у BoxGeometry их 6) при одном материале не важны — рисуется вся геометрия
  if (!g.attributes.position) return false;
  if (g.drawRange.start !== 0 || g.drawRange.count !== Infinity) return false;
  if (Object.keys(g.morphAttributes).length) return false;
  for (const a of Object.values(g.attributes)) if ((a as THREE.InterleavedBufferAttribute).isInterleavedBufferAttribute) return false;
  const mat = m as unknown as THREE.Material;
  if (!(m.isMeshStandardMaterial || m.isMeshLambertMaterial || m.isMeshBasicMaterial || m.isMeshPhongMaterial)) return false;
  if (mat.transparent || mat.opacity < 1 || mat.alphaTest > 0 || !mat.depthWrite || !mat.depthTest || !mat.colorWrite) return false;
  if (mat.blending !== THREE.NormalBlending || m.wireframe || !mat.visible || mat.clippingPlanes) return false;
  if (mat.onBeforeCompile !== THREE.Material.prototype.onBeforeCompile) return false; // свой шейдер (ветер)
  if (mat.userData.hit === 'glass') return false; // стекло бьётся (Glass.ts)
  return true;
}

/** Однотонный MeshStandardMaterial без текстур и отражений — уходит в общий «крашеный». */
function paintable(m: THREE.Material, isShiny: (m: THREE.Material) => boolean): boolean {
  const a = m as AnyMat;
  if (!a.isMeshStandardMaterial || a.isMeshPhysicalMaterial) return false;
  for (const k of TEX_SLOTS) if (a[k]) return false;
  if (isShiny(m)) return false;
  const s = m as THREE.MeshStandardMaterial;
  if (s.flatShading || !s.fog || !s.toneMapped || s.polygonOffset || s.side === THREE.BackSide || s.shadowSide !== null) return false;
  return true;
}

/** Одноцветный MeshBasicMaterial (лампочки гирлянд): одинаковые по цвету — один материал. */
function basicKey(m: THREE.Material): string | null {
  const b = m as THREE.MeshBasicMaterial;
  if (!b.isMeshBasicMaterial || b.map || b.alphaMap || b.envMap || b.lightMap || b.aoMap || b.specularMap || b.vertexColors) return null;
  return `basic:${b.color.getHexString()}:${b.side}:${+b.fog}:${+b.toneMapped}`;
}

/** Какие атрибуты нужны материалу (лишние мешают склейке: у соседей их может не быть). */
function keepFor(m: AnyMat): Set<string> {
  const keep = new Set(['position', 'normal']);
  let textured = false;
  for (const k of TEX_SLOTS) if (k !== 'envMap' && m[k]) textured = true;
  if (textured) keep.add('uv').add('uv1').add('uv2').add('uv3');
  if (textured && m.normalMap) keep.add('tangent');
  if (m.vertexColors) keep.add('color');
  return keep;
}

/** Копия геометрии в мировых координатах, без индекса; keep — оставить атрибуты (null — только позиция и нормаль). */
function prepare(mesh: THREE.Mesh, keep: Set<string> | null): THREE.BufferGeometry | null {
  const src = mesh.geometry;
  const g = src.index ? src.toNonIndexed() : src.clone();
  const allow = keep ?? new Set(['position', 'normal']);
  for (const name of Object.keys(g.attributes)) if (!allow.has(name)) g.deleteAttribute(name);
  g.morphAttributes = {};
  g.clearGroups();
  if (!g.attributes.normal) g.computeVertexNormals();
  g.applyMatrix4(mesh.matrixWorld);
  return g.attributes.position.count > 0 ? g : null;
}

/** Цвет (× цвет вершин, если были), свечение, шероховатость и металл — в атрибуты вершин. */
function paintVertices(g: THREE.BufferGeometry, m: THREE.MeshStandardMaterial, src: THREE.BufferGeometry): void {
  const n = g.attributes.position.count;
  const col = new Float32Array(n * 3);
  const emis = new Float32Array(n * 3);
  const rm = new Float32Array(n * 2);
  // цвета вершин исходника (Kit.paint): toNonIndexed повторяет их по индексу
  let vc: THREE.BufferAttribute | null = null;
  if (m.vertexColors && src.attributes.color) {
    const tmp = new THREE.BufferGeometry();
    tmp.setAttribute('color', src.attributes.color);
    if (src.index) tmp.setIndex(src.index);
    vc = (src.index ? tmp.toNonIndexed() : tmp).attributes.color as THREE.BufferAttribute;
  }
  const e = m.emissive;
  const ei = m.emissiveIntensity;
  for (let i = 0; i < n; i++) {
    const r = vc ? vc.getX(i) : 1;
    const gg = vc ? vc.getY(i) : 1;
    const b = vc ? vc.getZ(i) : 1;
    col[i * 3] = m.color.r * r;
    col[i * 3 + 1] = m.color.g * gg;
    col[i * 3 + 2] = m.color.b * b;
    emis[i * 3] = e.r * ei;
    emis[i * 3 + 1] = e.g * ei;
    emis[i * 3 + 2] = e.b * ei;
    rm[i * 2] = m.roughness;
    rm[i * 2 + 1] = m.metalness;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setAttribute('emis', new THREE.BufferAttribute(emis, 3));
  g.setAttribute('rm', new THREE.BufferAttribute(rm, 2));
}

/** Набор атрибутов: склеиваются только геометрии с одинаковым. */
function signature(g: THREE.BufferGeometry): string {
  return Object.keys(g.attributes).sort().map((k) => {
    const a = g.attributes[k] as THREE.BufferAttribute;
    return `${k}${a.itemSize}${a.normalized ? 'n' : ''}${a.array.constructor.name}`;
  }).join(',');
}

/**
 * Общий материал для однотонных: цвет — из вершин (vertexColors), свечение, шероховатость и
 * металл — из атрибутов emis и rm (подмена трёх строк стандартного шейдера three.js r166).
 */
function paintedMaterial(side: THREE.Side): THREE.MeshStandardMaterial {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0, side });
  m.userData.staticPainted = true;
  m.onBeforeCompile = (s, r) => {
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec3 emis;\nattribute vec2 rm;\nvarying vec3 vEmis;\nvarying vec2 vRm;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n\tvEmis = emis;\n\tvRm = rm;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vEmis;\nvarying vec2 vRm;')
      .replace('vec3 totalEmissiveRadiance = emissive;', 'vec3 totalEmissiveRadiance = vEmis;')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vRm.x;')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vRm.y;');
    sceneShader(m, s, r); // лампы и затенение углов (SceneLight.ts)
  };
  // с износом (SceneLight.markWear) — своя программа, иначе первая собранная досталась бы всем
  m.customProgramCacheKey = () => 'static-painted' + (m.userData.slWear === true ? '|wear' : '');
  return m;
}
