import * as THREE from 'three';
import { CONFIG } from '../core/config';
import { events } from '../core/EventBus';
import type { Effects, HitKind } from '../core/Effects';
import type { Sound } from '../core/Sound';
import type { Level } from '../world/Level';
import type { Zombie } from '../enemies/Zombie';
import type { ThirdPersonCamera } from './ThirdPersonCamera';

const W = CONFIG.weapon;

const _dir = new THREE.Vector3();
const _origin = new THREE.Vector3();
const _end = new THREE.Vector3();
const _n = new THREE.Vector3();
const _m4 = new THREE.Matrix4();

interface SurfaceInfo { kind: HitKind; color: number; }

/**
 * Вид поверхности по материалу (кэш в userData материала): метка из Surfaces (снег, дерево,
 * металл, стекло, камень) или по свойствам — прозрачное = стекло, metalness ≥ 0,5 = металл,
 * коричневое = дерево, остальное — камень/штукатурка (пыль цвета поверхности).
 */
function surfaceOf(obj: THREE.Object3D): SurfaceInfo {
  const raw = (obj as THREE.Mesh).material;
  const mat = (Array.isArray(raw) ? raw[0] : raw) as THREE.MeshStandardMaterial | undefined;
  if (!mat) return { kind: 'stone', color: 0xbdbab4 };
  const cached = mat.userData.surfaceInfo as SurfaceInfo | undefined;
  if (cached) return cached;
  const tag = mat.userData.hit as HitKind | undefined;
  let info: SurfaceInfo;
  if (tag) {
    info = { kind: tag, color: (mat.userData.dust as number | undefined) ?? 0xbdbab4 };
  } else if (mat.transparent && mat.opacity < 0.9) {
    info = { kind: 'glass', color: 0xe6f4ff };
  } else if ((mat.metalness ?? 0) >= 0.5) {
    info = { kind: 'metal', color: 0xffc46a };
  } else {
    const c = averageColor(mat);
    const hsl = c.getHSL({ h: 0, s: 0, l: 0 });
    const woody = hsl.h > 0.03 && hsl.h < 0.14 && hsl.s > 0.22 && hsl.l > 0.1 && hsl.l < 0.7;
    info = woody
      ? { kind: 'wood', color: c.getHex() }
      : { kind: 'stone', color: c.clone().lerp(new THREE.Color(0xd9d6d0), 0.45).getHex() };
  }
  mat.userData.surfaceInfo = info;
  return info;
}

/** Средний цвет материала: цвет × средний цвет текстуры (canvas или картинка, 8 × 8). */
function averageColor(mat: THREE.MeshStandardMaterial): THREE.Color {
  const c = mat.color ? mat.color.clone() : new THREE.Color(0xbbbbbb);
  const img = mat.map?.image as (CanvasImageSource & { width?: number }) | undefined;
  if (!img || !img.width) return c;
  try {
    const cv = document.createElement('canvas');
    cv.width = cv.height = 8;
    const x = cv.getContext('2d', { willReadFrequently: true })!;
    x.drawImage(img, 0, 0, 8, 8);
    const d = x.getImageData(0, 0, 8, 8).data;
    let r = 0, g = 0, b = 0;
    for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; }
    const n = d.length / 4;
    return c.multiply(new THREE.Color().setRGB(r / n / 255, g / n / 255, b / n / 255, THREE.SRGBColorSpace));
  } catch {
    return c;
  }
}

/** Нормаль грани в мире, развёрнутая к стрелку (у instanced — с матрицей экземпляра). */
function hitNormal(h: THREE.Intersection, dir: THREE.Vector3, out: THREE.Vector3): THREE.Vector3 {
  if (h.face) {
    out.copy(h.face.normal);
    const inst = h.object as THREE.InstancedMesh;
    if (inst.isInstancedMesh && h.instanceId !== undefined) {
      inst.getMatrixAt(h.instanceId, _m4);
      out.transformDirection(_m4);
    }
    out.transformDirection(h.object.matrixWorld);
  } else {
    out.copy(dir).negate();
  }
  if (out.dot(dir) > 0) out.negate();
  return out;
}

// Hitscan-винтовка: рейкаст из центра экрана, разброс, отдача,
// магазин с перезарядкой, трассер от дула и вспышка.
export class Weapon {
  mag = W.magSize;
  reloading = false;

  private reloadLeft = 0;
  private cooldown = 0;
  private raycaster = new THREE.Raycaster();
  private flash: THREE.PointLight;

  constructor(private effects: Effects, private level: Level, scene: THREE.Scene, private sound: Sound) {
    this.raycaster.layers.enableAll(); // попадания и в интерьер (слой «только основная камера»)
    this.flash = new THREE.PointLight(0xffb066, 0, 9, 2);
    scene.add(this.flash);
  }

  update(
    dt: number,
    wantFire: boolean,
    wantReload: boolean,
    camera: ThirdPersonCamera,
    muzzle: THREE.Vector3,
    zombies: Zombie[]
  ): void {
    this.cooldown = Math.max(0, this.cooldown - dt);
    this.flash.intensity *= Math.exp(-30 * dt);

    if (this.reloading) {
      this.reloadLeft -= dt;
      if (this.reloadLeft <= 0) {
        this.reloading = false;
        this.mag = W.magSize;
      }
      return;
    }
    if ((wantReload && this.mag < W.magSize) || this.mag === 0) {
      this.startReload();
      return;
    }
    if (wantFire && this.cooldown <= 0) this.shoot(camera, muzzle, zombies);
  }

  shoot(camera: ThirdPersonCamera, muzzle: THREE.Vector3, zombies: Zombie[]): void {
    if (this.mag <= 0 || this.reloading) return;
    this.cooldown = W.fireInterval;
    this.mag--;

    // направление — из центра экрана (куда смотрит прицел)
    const cam = camera.camera;
    cam.getWorldDirection(_dir);
    const spread = camera.isAiming ? W.spreadAim : W.spreadHip;
    _dir.x += (Math.random() - 0.5) * 2 * spread;
    _dir.y += (Math.random() - 0.5) * 2 * spread;
    _dir.z += (Math.random() - 0.5) * 2 * spread;
    _dir.normalize();
    // старт луча — на уровне игрока, чтобы не задевать препятствия позади камеры
    _origin.copy(cam.position).addScaledVector(_dir, camera.lastDist + 0.2);

    const targets: THREE.Object3D[] = [...this.level.raycastTargets];
    for (const z of zombies) {
      if (!z.isDead) targets.push(...z.hitMeshes);
    }

    this.raycaster.set(_origin, _dir);
    this.raycaster.far = W.range;
    const hits = this.raycaster.intersectObjects(targets, false);
    // стекло пуля пробивает (до двух слоёв): трещина, осколки — и летит дальше
    let glassLeft = 2;
    let hit: THREE.Intersection | null = null;
    for (const h of hits) {
      if (!h.object.userData.zombie && !h.object.userData.water) {
        const surf = surfaceOf(h.object);
        if (surf.kind === 'glass' && glassLeft > 0) {
          glassLeft--;
          this.hitSurface(h, surf, _dir);
          continue;
        }
      }
      hit = h;
      break;
    }
    if (hit) {
      _end.copy(hit.point);
      const zombie = hit.object.userData.zombie as Zombie | undefined;
      if (zombie) {
        zombie.health.damage(W.damage);
        this.effects.blood(_end);
      } else if (hit.object.userData.water) {
        this.effects.splash(_end);
        this.impactSound('water', _end);
      } else {
        this.hitSurface(hit, surfaceOf(hit.object), _dir);
      }
    } else {
      _end.copy(_origin).addScaledVector(_dir, W.range);
    }

    this.effects.tracer(muzzle, _end);
    this.flash.position.copy(muzzle);
    this.flash.intensity = 60;
    this.sound.shot();
    events.emit('shotFired');
    camera.kick(W.recoil);
  }

  /** Попадание в поверхность: частицы и след по материалу, звук, толчок створки двери. */
  private hitSurface(h: THREE.Intersection, surf: SurfaceInfo, dir: THREE.Vector3): void {
    const n = hitNormal(h, dir, _n);
    const leaf = h.object.userData.doorLeaf as number | undefined;
    this.effects.surfaceHit(h.point, n, surf.kind, surf.color, leaf !== undefined ? h.object : null);
    if (leaf !== undefined) this.level.doors.kick(leaf, dir);
    this.impactSound(surf.kind, h.point);
  }

  private impactSound(kind: HitKind | 'water', at: THREE.Vector3): void {
    const d = at.distanceTo(this.listener);
    if (d < 32) this.sound.impact(kind, 1 - d / 32);
  }

  /** Где игрок (громкость звуков попаданий). Game обновляет каждый кадр. */
  readonly listener = new THREE.Vector3();

  private startReload(): void {
    this.reloading = true;
    this.reloadLeft = W.reloadTime;
    this.sound.reload();
  }

  reset(): void {
    this.mag = W.magSize;
    this.reloading = false;
    this.cooldown = 0;
  }
}
