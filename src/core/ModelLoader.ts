import * as THREE from 'three';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';

// Загрузка персонажей Mixamo: модель (FBX с мешем) + набор анимаций (FBX без меша).
// Скелеты Mixamo совпадают по именам костей, поэтому клипы применяются напрямую.
// При любой ошибке возвращаем null — игра остаётся на low-poly персонажах.

export interface CharacterAsset {
  scene: THREE.Group;
  clips: Map<string, THREE.AnimationClip>;
}

const loader = new FBXLoader();

async function loadFbx(url: string): Promise<THREE.Group | null> {
  try {
    return await loader.loadAsync(url);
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
  animUrls: Record<string, string>
): Promise<CharacterAsset | null> {
  const scene = await loadFbx(modelUrl);
  if (!scene) return null;

  const clips = new Map<string, THREE.AnimationClip>();
  await Promise.all(
    Object.entries(animUrls).map(async ([name, url]) => {
      const fbx = await loadFbx(url);
      const clip = fbx?.animations?.[0];
      if (!clip) return;
      clip.name = name;
      if (STRIP_XZ.has(name)) stripRootXZ(clip);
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
