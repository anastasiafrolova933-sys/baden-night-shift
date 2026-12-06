import * as THREE from 'three';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';
import { takeEarly } from './Prefetch';

// Загрузка персонажей Mixamo: модель (FBX с мешем) + набор анимаций — компактный JSON
// (tools/anim_json.mjs из FBX без меша рядом в public/models; с 06.12.2026) или сам FBX.
// Скелеты Mixamo совпадают по именам костей, поэтому клипы применяются напрямую.
// При любой ошибке возвращаем null — игра остаётся на low-poly персонажах.

export interface CharacterAsset {
  scene: THREE.Group;
  clips: Map<string, THREE.AnimationClip>;
}

const loader = new FBXLoader();
const jsonLoader = new THREE.FileLoader().setResponseType('json');

/** Клип и высота таза скелета, под который он снят (null — таза нет, рост не подгоняем). */
interface AnimData {
  clip: THREE.AnimationClip;
  hipH: number | null;
}
type ClipJson = Parameters<typeof THREE.AnimationClip.parse>[0];

/**
 * Ход загрузки персонажа — по файлу модели (это ~95 % веса; клипы в JSON — десятки КБ
 * и качаются параллельно). По всем файлам сразу процент прыгал бы назад: общий размер
 * растёт, пока файлы по очереди сообщают свой вес.
 */
export type LoadProgress = (loaded: number, total: number) => void;

async function loadFbx(url: string, onProgress?: LoadProgress): Promise<THREE.Group | null> {
  try {
    // скачан заранее (main.ts → Prefetch) — только разобрать
    const bytes = await takeEarly(url, onProgress);
    if (bytes) return loader.parse(bytes, THREE.LoaderUtils.extractUrlBase(url));
    return await loader.loadAsync(url, onProgress && ((e) => onProgress(e.loaded, e.lengthComputable ? e.total : 0)));
  } catch (e) {
    console.warn(`[models] не удалось загрузить ${url}`, e);
    return null;
  }
}

/**
 * Убирает горизонтальное смещение таза из клипа (root motion):
 * движение по миру делает код, иначе персонаж «уезжает и телепортируется».
 * Вертикаль (прыжки, приседания) сохраняем.
 */
function stripRootXZ(clip: THREE.AnimationClip): void {
  for (const track of clip.tracks) {
    if (!track.name.endsWith('Hips.position')) continue;
    const v = track.values;
    const x0 = v[0];
    const z0 = v[2];
    for (let i = 0; i < v.length; i += 3) {
      v[i] = x0;
      v[i + 2] = z0;
    }
  }
}

/**
 * Настоящий таз (Hips): в FBX Mixamo бывают кости-дубли с нулевыми
 * смещениями, поэтому берём кость с наибольшей высотой.
 */
function findHips(root: THREE.Object3D): THREE.Object3D | null {
  let best: THREE.Object3D | null = null;
  root.traverse((o) => {
    if (o.name !== 'mixamorigHips') return;
    if (!best || Math.abs(o.position.y) > Math.abs(best.position.y)) best = o;
  });
  return best;
}

/**
 * Высота таза над стопами — в пространстве родителя таза. У моделей Mixamo
 * стопы не всегда в нуле: если модель загружали с центром посередине тела,
 * ноль оказывается на уровне пояса. В файлах анимаций (без меша) стопы в нуле.
 */
function hipsHeight(root: THREE.Object3D, hips: THREE.Object3D): number {
  root.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(root);
  if (box.isEmpty() || !hips.parent) return hips.position.y;
  const feet = hips.parent.worldToLocal(new THREE.Vector3(0, box.min.y, 0));
  return hips.position.y - feet.y;
}

/** Клип: JSON из tools/anim_json.mjs (высота таза — в файле) или FBX Mixamo без меша. */
async function loadAnim(url: string): Promise<AnimData | null> {
  if (url.endsWith('.json')) {
    try {
      const bytes = await takeEarly(url);
      const json = (bytes
        ? JSON.parse(new TextDecoder().decode(bytes))
        : await jsonLoader.loadAsync(url)) as unknown as { hipH: number | null; clip: ClipJson };
      return { clip: THREE.AnimationClip.parse(json.clip), hipH: json.hipH };
    } catch (e) {
      console.warn(`[models] не удалось загрузить ${url}`, e);
      return null;
    }
  }
  const fbx = await loadFbx(url);
  const clip = fbx?.animations?.[0];
  if (!fbx || !clip) return null;
  const hips = findHips(fbx);
  return { clip, hipH: hips ? hipsHeight(fbx, hips) : null };
}

/**
 * Клипы скачаны под конкретный скелет (Remy), а играть их может другой
 * Mixamo-персонаж другого роста. Вращения костей переносятся как есть,
 * а смещение таза масштабируем под рост модели — иначе ноги уходят в пол
 * или герой парит над землёй. Треки таза в клипах Mixamo — «стопы в нуле»,
 * поэтому достаточно масштаба по отношению высот таза над стопами.
 */
function scaleHips(clip: THREE.AnimationClip, k: number): void {
  for (const track of clip.tracks) {
    if (!track.name.endsWith('Hips.position')) continue;
    const v = track.values;
    for (let i = 0; i < v.length; i++) v[i] *= k;
  }
}

/** Клипы, где root motion надо зачистить (циклы движения и атаки). */
const STRIP_XZ = new Set(['rifle_walk', 'rifle_run', 'z_walk', 'z_run', 'z_attack']);

/** Кость по имени из скелета первого скин-меша (в FBX бывают дубли имён). */
export function findBone(root: THREE.Object3D, name: string): THREE.Bone | null {
  let found: THREE.Bone | null = null;
  root.traverse((o) => {
    if (found) return;
    const sm = o as THREE.SkinnedMesh;
    if (sm.isSkinnedMesh && sm.skeleton) {
      found = sm.skeleton.bones.find((b) => b.name === name) ?? null;
    }
  });
  if (!found) found = (root.getObjectByName(name) as THREE.Bone | undefined) ?? null;
  return found;
}

export async function loadCharacter(
  modelUrl: string,
  animUrls: Record<string, string>,
  onProgress?: LoadProgress
): Promise<CharacterAsset | null> {
  // все файлы качаются сразу (на телефоне задержки запросов перекрываются),
  // а клипы разбираются, когда готова модель: под её рост подгоняется таз
  const animLoads = Object.entries(animUrls).map(([name, url]) => [name, loadAnim(url)] as const);
  const scene = await loadFbx(modelUrl, onProgress);
  if (!scene) return null;
  const modelHips = findHips(scene);
  // высота таза «стопы в нуле»: из T-позы, которую Mixamo кладёт в файл модели
  // (так у своих же клипов множитель ровно 1); нет T-позы — по габаритам меша
  const tposeHips = scene.animations?.[0]?.tracks.find((t) => t.name.endsWith('Hips.position'));
  const modelHipH = tposeHips && tposeHips.values.length >= 3
    ? tposeHips.values[1]
    : modelHips ? hipsHeight(scene, modelHips) : 0;
  const boneNames = new Set<string>();
  scene.traverse((o) => { if ((o as THREE.Bone).isBone) boneNames.add(o.name); });

  const clips = new Map<string, THREE.AnimationClip>();
  await Promise.all(
    animLoads.map(async ([name, load]) => {
      const anim = await load;
      if (!anim) return;
      const { clip } = anim;
      clip.name = name;
      if (STRIP_XZ.has(name)) stripRootXZ(clip);
      // рост модели ≠ рост скелета, под который скачан клип → подгоняем таз
      if (modelHips && anim.hipH !== null) {
        const animHipH = anim.hipH;
        const k = animHipH > 1e-6 ? modelHipH / animHipH : 1;
        if (Number.isFinite(k) && k > 0 && Math.abs(k - 1) > 0.02) {
          scaleHips(clip, k);
          console.info(`[models] ${name}: таз ×${k.toFixed(3)} под рост модели`);
        }
      }
      // у скелета модели может не быть части костей (скелет Mixamo на 41 кость —
      // без среднего/безымянного/мизинца): лишние треки выбрасываем
      if (boneNames.size) {
        const kept = clip.tracks.filter((t) => boneNames.has(t.name.slice(0, t.name.lastIndexOf('.'))));
        if (kept.length && kept.length < clip.tracks.length) clip.tracks = kept;
      }
      clips.set(name, clip);
    })
  );
  if (clips.size === 0) return null;

  let before = 0;
  let after = 0;
  scene.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (mesh.isMesh) {
      mesh.castShadow = true;
      // скин-меши неверно фрустум-каллятся по исходному баунду
      mesh.frustumCulled = false;
      before += Math.max(1, mesh.geometry.groups.length);
      mergeGroups(mesh.geometry);
      after += Math.max(1, mesh.geometry.groups.length);
    }
  });
  if (after < before) console.info(`[models] ${modelUrl}: вызовов отрисовки ${before} → ${after}`);
  return { scene, clips };
}

/**
 * FBX режет многоматериальный меш на группы по ходу полигонов: у зомби кофта — 61 группа
 * на 2 материала, штаны — 31; каждая группа — свой вызов отрисовки, в каждом проходе
 * (и в тенях): 99 вызовов на зомби, ~800 на восьмерых (замер 06.12.2026, телефон упирался
 * в них). Склеиваем группы одного материала: индексный буфер, где треугольники идут
 * подряд по материалам, — одна группа на материал. Картинка та же: порядок треугольников
 * внутри меша для непрозрачного не важен, прозрачные группы three.js и так рисует отдельно.
 */
function mergeGroups(geometry: THREE.BufferGeometry): void {
  const groups = geometry.groups;
  if (groups.length < 2 || groups.some((g) => !Number.isFinite(g.count))) return;
  const byMat = new Map<number, { start: number; count: number }[]>();
  for (const g of groups) {
    const k = g.materialIndex ?? 0;
    const list = byMat.get(k);
    if (list) list.push(g);
    else byMat.set(k, [g]);
  }
  if (byMat.size === groups.length) return;
  const src = geometry.index;
  const total = groups.reduce((s, g) => s + g.count, 0);
  const out = geometry.attributes.position.count > 65535 ? new Uint32Array(total) : new Uint16Array(total);
  const merged: { start: number; count: number; mat: number }[] = [];
  let at = 0;
  for (const [mat, list] of [...byMat.entries()].sort((a, b) => a[0] - b[0])) {
    const start = at;
    for (const g of list) for (let i = 0; i < g.count; i++) out[at++] = src ? src.getX(g.start + i) : g.start + i;
    merged.push({ start, count: at - start, mat });
  }
  geometry.setIndex(new THREE.BufferAttribute(out, 1));
  geometry.clearGroups();
  for (const g of merged) geometry.addGroup(g.start, g.count, g.mat);
}
