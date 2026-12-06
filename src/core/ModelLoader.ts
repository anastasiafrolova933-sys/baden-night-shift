import * as THREE from 'three';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';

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

async function loadFbx(url: string, onBytes?: (e: ProgressEvent) => void): Promise<THREE.Group | null> {
  try {
    return await loader.loadAsync(url, onBytes);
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
async function loadAnim(url: string, onBytes?: (e: ProgressEvent) => void): Promise<AnimData | null> {
  if (url.endsWith('.json')) {
    try {
      const json = (await jsonLoader.loadAsync(url, onBytes)) as unknown as { hipH: number | null; clip: ClipJson };
      return { clip: THREE.AnimationClip.parse(json.clip), hipH: json.hipH };
    } catch (e) {
      console.warn(`[models] не удалось загрузить ${url}`, e);
      return null;
    }
  }
  const fbx = await loadFbx(url, onBytes);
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
  const scene = await loadFbx(
    modelUrl,
    onProgress && ((e) => onProgress(e.loaded, e.lengthComputable ? e.total : 0))
  );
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

  scene.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (mesh.isMesh) {
      mesh.castShadow = true;
      // скин-меши неверно фрустум-каллятся по исходному баунду
      mesh.frustumCulled = false;
    }
  });
  return { scene, clips };
}
