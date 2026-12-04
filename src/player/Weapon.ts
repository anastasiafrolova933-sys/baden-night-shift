import * as THREE from 'three';
import { CONFIG } from '../core/config';
import { events } from '../core/EventBus';
import type { Effects } from '../core/Effects';
import type { Sound } from '../core/Sound';
import type { Level } from '../world/Level';
import type { Zombie } from '../enemies/Zombie';
import type { ThirdPersonCamera } from './ThirdPersonCamera';

const W = CONFIG.weapon;

const _dir = new THREE.Vector3();
const _origin = new THREE.Vector3();
const _end = new THREE.Vector3();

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
    if (hits.length > 0) {
      const hit = hits[0];
      _end.copy(hit.point);
      const zombie = hit.object.userData.zombie as Zombie | undefined;
      if (zombie) {
        zombie.health.damage(W.damage);
        this.effects.blood(_end);
      } else if (hit.object.userData.water) {
        this.effects.splash(_end);
      } else {
        this.effects.impact(_end);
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
