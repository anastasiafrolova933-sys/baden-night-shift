import * as THREE from 'three';
import { CONFIG } from '../core/config';
import type { Level } from '../world/Level';

const C = CONFIG.camera;

const _pivot = new THREE.Vector3();
const _right = new THREE.Vector3();
const _back = new THREE.Vector3();
const _look = new THREE.Vector3();

// Камера от третьего лица: следование за плечом, режим прицеливания,
// коллизии с геометрией (не проваливается сквозь стены).
export class ThirdPersonCamera {
  yaw = 0;
  pitch = -0.12;
  lastDist = C.dist; // фактическая дистанция после коллизий (нужна оружию)

  private aiming = false;
  private curDist = C.dist;
  private curShoulder = C.shoulder;
  private raycaster = new THREE.Raycaster();

  constructor(readonly camera: THREE.PerspectiveCamera, private level: Level) {}

  handleMouse(dx: number, dy: number): void {
    this.yaw -= dx * C.sens;
    this.pitch = THREE.MathUtils.clamp(this.pitch - dy * C.sens, C.minPitch, C.maxPitch);
  }

  setAiming(a: boolean): void { this.aiming = a; }
  get isAiming(): boolean { return this.aiming; }

  /** Отдача выстрела. */
  kick(amount: number): void {
    this.pitch = THREE.MathUtils.clamp(this.pitch + amount, C.minPitch, C.maxPitch);
    this.yaw += (Math.random() - 0.5) * amount * 0.6;
  }

  update(dt: number, playerPos: THREE.Vector3): void {
    const k = 1 - Math.exp(-12 * dt);
    this.curDist += ((this.aiming ? C.aimDist : C.dist) - this.curDist) * k;
    this.curShoulder += ((this.aiming ? C.aimShoulder : C.shoulder) - this.curShoulder) * k;

    const targetFov = this.aiming ? C.aimFov : C.fov;
    this.camera.fov += (targetFov - this.camera.fov) * k;
    this.camera.updateProjectionMatrix();

    // точка над плечом игрока
    _pivot.copy(playerPos);
    _pivot.y += C.height;
    _right.set(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    _pivot.addScaledVector(_right, this.curShoulder);

    // направление от pivot к камере (назад с учётом pitch)
    _back.set(
      Math.sin(this.yaw) * Math.cos(this.pitch),
      -Math.sin(this.pitch),
      Math.cos(this.yaw) * Math.cos(this.pitch)
    );

    // не даём камере пройти сквозь стены
    this.raycaster.set(_pivot, _back);
    this.raycaster.far = this.curDist + 0.3;
    const hits = this.raycaster.intersectObjects(this.level.raycastTargets, false);
    let dist = this.curDist;
    if (hits.length > 0) dist = Math.max(hits[0].distance - 0.25, 0.35);
    this.lastDist = dist;

    this.camera.position.copy(_pivot).addScaledVector(_back, dist);
    _look.copy(_pivot).addScaledVector(_back, -8);
    this.camera.lookAt(_look);
  }
}
