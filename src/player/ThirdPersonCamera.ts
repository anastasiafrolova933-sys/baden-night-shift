import * as THREE from 'three';
import { CONFIG } from '../core/config';
import type { Level } from '../world/Level';
import { terrainVisual } from '../world/Terrain';

const C = CONFIG.camera;

const _pivot = new THREE.Vector3();
const _right = new THREE.Vector3();
const _back = new THREE.Vector3();
const _look = new THREE.Vector3();
const _box = new THREE.Box3();
/** Шаг проверки рельефа вдоль луча камеры, м. */
const TERRAIN_STEP = 0.25;

// Камера от третьего лица: следование за плечом, режим прицеливания,
// коллизии с геометрией (не проваливается сквозь стены).
export class ThirdPersonCamera {
  yaw = 0;
  pitch = -0.12;
  lastDist = C.dist; // фактическая дистанция после коллизий (нужна оружию)
  /**
   * «Осмотреться» (зажат C): камера облетает героя на этот угол, а тело, ходьба
   * и прицел остаются по yaw. Отпустили — плавно возвращается за спину.
   */
  orbit = 0;

  /** Прицел текущего оружия: угол обзора, дистанция, плечо; scope — оптика. */
  aimProfile = { fov: C.aimFov, dist: C.aimDist, shoulder: C.aimShoulder, scope: false };
  /**
   * Качание прицела (рад) — у оптики: дыхание. Game задаёт амплитуду: стоя — малая,
   * на ходу — больше, задержка дыхания (Shift) — почти ноль.
   */
  swayAmp = 0;
  private swayT = 0;
  /** Отдача ещё не отыгранная: выстрел подбрасывает ствол за несколько кадров, а не рывком. */
  private recoilPitch = 0;
  private recoilYaw = 0;

  firstPerson=false;
  scopeZoom = 4;
  private wheelDelay = 0;
  private lastWheel = 0;
  changeZoom(direction: number, wheel=false) {
    if (!direction || (wheel && this.wheelDelay > 0 && this.lastWheel===Math.sign(direction))) return;
    this.scopeZoom = THREE.MathUtils.clamp(this.scopeZoom + Math.sign(direction)*2, 2, 8);
    if(wheel) {
      this.lastWheel=Math.sign(direction);
      this.wheelDelay=.105;
    }
  }

  private scopeFov(zoom: number): number {
    const half = THREE.MathUtils.degToRad(this.atEyes ? 76 : C.fov) * .5;
    return THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(half) / zoom));
  }
  driving=false;
  get inCabin() { return this.firstPerson && this.driving && !this.isOrbiting; }
  private headYaw=0;
  private headPitch=0;
  get atEyes() { return this.firstPerson && !this.driving && !this.isOrbiting; }
  private aiming = false;
  private orbiting = false;
  private curDist = C.dist;
  private height = NaN;
  private previous = new THREE.Vector3();
  private followDistance = C.dist;
  private curShoulder = C.shoulder;
  private raycaster = new THREE.Raycaster();
  private targets: THREE.Object3D[] | null = null;

  constructor(readonly camera: THREE.PerspectiveCamera, private level: Level) {
    this.raycaster.layers.enableAll(); // стены интерьера — на слое «только основная камера»
  }

  /**
   * Цели луча камеры — всё, кроме земли во весь участок: луч перебирал бы все её
   * 27 тыс. треугольников каждый кадр (~1,3 мс). Рельеф проверяется формулой (terrainHit).
   */
  private camTargets(): THREE.Object3D[] {
    if (this.targets) return this.targets;
    this.targets = this.level.raycastTargets.filter((o) => {
      if (o.userData.loose) return false; // стулья, конусы, урны: камеру не дёргают (LooseProps.ts)
      const g = (o as THREE.Mesh).geometry;
      if (!g || (o as THREE.InstancedMesh).isInstancedMesh) return true;
      if (!g.boundingBox) g.computeBoundingBox();
      o.updateWorldMatrix(true, false);
      _box.copy(g.boundingBox!).applyMatrix4(o.matrixWorld);
      return !(_box.max.x - _box.min.x > 150 && _box.max.z - _box.min.z > 150);
    });
    return this.targets;
  }

  /** Где луч от плеча назад уходит под землю (рельеф по формуле высоты); Infinity — не уходит. */
  private terrainHit(far: number): number {
    const below = (t: number) =>
      _pivot.y + _back.y * t < terrainVisual(_pivot.x + _back.x * t, _pivot.z + _back.z * t) + 0.05;
    let prev = 0;
    for (let t = TERRAIN_STEP; prev < far; t += TERRAIN_STEP) {
      const tt = Math.min(t, far);
      if (below(tt)) {
        // граница — делением пополам между последней точкой над землёй и первой под ней
        let a = prev;
        let b = tt;
        for (let i = 0; i < 5; i++) {
          const m = (a + b) / 2;
          if (below(m)) b = m;
          else a = m;
        }
        return a;
      }
      prev = tt;
    }
    return Infinity;
  }

  handleMouse(dx: number, dy: number): void {
    // в прицеле чувствительность падает вместе с углом обзора — оптикой можно навестись точно
    const sens = C.sens * Math.min(1, this.camera.fov / C.fov);
    if(this.inCabin) {
      this.headYaw=THREE.MathUtils.clamp(this.headYaw-dx*sens,-.77,.77);
      this.headPitch=THREE.MathUtils.clamp(this.headPitch-dy*sens,-.27,.23);
      return;
    }
    if (this.orbiting) this.orbit -= dx * C.sens * 1.6;
    else this.yaw -= dx * sens;
    this.pitch = THREE.MathUtils.clamp(this.pitch - dy * sens, C.minPitch, C.maxPitch);
  }

  setAiming(a: boolean): void { this.aiming = a; }
  get isAiming(): boolean { return this.aiming; }

  setOrbiting(on: boolean): void { this.orbiting = on; }
  /** Камера не за спиной (облёт или возврат после него): стрелять и целиться нельзя. */
  get isOrbiting(): boolean { return this.orbiting || Math.abs(this.orbit) > 0.05; }

  /** В оптике: прицел почти навёлся (чёрное кольцо прицела на экране). */
  get isScoped(): boolean {
    // Окантовка сохраняется, пока камера плавно переходит между ступенями.
    return this.aiming && this.aimProfile.scope && this.camera.fov < this.scopeFov(2) + 6;
  }

  /** Отдача выстрела: подброс ствола (рад) и случайный увод вбок до yaw. */
  kick(amount: number, yaw = amount * 0.3): void {
    this.recoilPitch += amount;
    this.recoilYaw += (Math.random() - 0.5) * 2 * yaw;
  }

  update(dt: number, playerPos: THREE.Vector3, grounded = true): void {
    const k = 1 - Math.exp(-12 * dt);
    const ap = this.aimProfile;
    this.curDist += ((this.driving ? 6.7 : this.aiming ? ap.dist : C.dist) - this.curDist) * k;
    this.curShoulder += ((this.aiming ? ap.shoulder : C.shoulder) - this.curShoulder) * k;

    // отдача отыгрывается за ~50 мс
    const rk = 1 - Math.exp(-40 * dt);
    const rp = this.recoilPitch * rk;
    const ry = this.recoilYaw * rk;
    this.recoilPitch -= rp;
    this.recoilYaw -= ry;
    this.pitch = THREE.MathUtils.clamp(this.pitch + rp, C.minPitch, C.maxPitch);
    this.yaw += ry;

    this.wheelDelay = Math.max(0, this.wheelDelay-dt);
    const targetFov = this.inCabin ? 76 : this.aiming
      ? (ap.scope ? this.scopeFov(this.scopeZoom) : ap.fov)
      : this.atEyes ? 76 : C.fov;
    this.camera.fov += (targetFov - this.camera.fov) * k;
    this.camera.updateProjectionMatrix();

    if (!this.orbiting && this.orbit !== 0) {
      // назад за спину — кратчайшим путём
      this.orbit = Math.atan2(Math.sin(this.orbit), Math.cos(this.orbit));
      this.orbit *= Math.exp(-7 * dt);
      if (Math.abs(this.orbit) < 1e-3) this.orbit = 0;
    }
    const yaw = this.yaw + this.orbit;

    // точка над плечом игрока
    // Сглаживаем только небольшие перепады опоры. Прыжок и смена места остаются мгновенными.
    const warp = !Number.isFinite(this.height) || this.previous.distanceToSquared(playerPos) > 2.25;
    if (warp || !grounded || this.aiming || Math.abs(playerPos.y - this.height) > 0.56) {
      this.height = playerPos.y;
    } else {
      this.height = THREE.MathUtils.damp(this.height, playerPos.y, 13, dt);
    }
    this.previous.copy(playerPos);
    if(this.inCabin) {
      const car=this.level.car.group;
      this.lastDist=0;
      this.camera.position.set(-.342,1.203,.292).applyMatrix4(car.matrixWorld);
      this.camera.quaternion.copy(car.quaternion);
      this.camera.rotateY(this.headYaw);
      this.camera.rotateX(-.15+this.headPitch);
      this.headYaw*=Math.exp(-dt*2);
      this.headPitch*=Math.exp(-dt*2);
      return;
    }
    this.headYaw=this.headPitch=0;
    _pivot.copy(playerPos);
    _pivot.y = this.height + (this.driving ? 1.99 : C.height);
    if(this.atEyes) {
      this.followDistance=this.lastDist=0;
      this.camera.position.copy(_pivot);
      this.camera.position.y=this.height+(this.level.atSill(playerPos)?1.12:1.62);
      this.camera.rotation.set(this.pitch,yaw,0,'YXZ');
      return;
    }
    _right.set(Math.cos(yaw), 0, -Math.sin(yaw));
    if (!this.driving) _pivot.addScaledVector(_right, this.curShoulder);

    // направление от pivot к камере (назад с учётом pitch)
    _back.set(
      Math.sin(yaw) * Math.cos(this.pitch),
      -Math.sin(this.pitch),
      Math.cos(yaw) * Math.cos(this.pitch)
    );

    // не даём камере пройти сквозь стены
    this.raycaster.set(_pivot, _back);
    this.raycaster.far = this.curDist + 0.3;
    const hits = this.raycaster.intersectObjects(this.camTargets(), false);
    const block = hits.find(h => !(this.driving && h.object.userData.car) && (h.object.userData.crate === undefined || h.object.visible));
    const hitAt = Math.min(block?.distance ?? Infinity, this.terrainHit(this.raycaster.far));
    let dist = this.curDist;
    if (hitAt < Infinity) dist = Math.max(hitAt - 0.25, 0.35);
    // Перед препятствием сдвинуться сразу, после его исчезновения плавно отъехать.
    if (!warp && !this.aiming && dist > this.followDistance) {
      dist = THREE.MathUtils.damp(this.followDistance, dist, 9.5, dt);
    }
    this.followDistance = this.lastDist = dist;

    this.camera.position.copy(_pivot).addScaledVector(_back, dist);
    _look.copy(_pivot).addScaledVector(_back, -8);
    this.camera.lookAt(_look);

    // качание оптики — «восьмёрка» дыхания; поворачивает и прицел, и пулю
    this.swayT += dt;
    if (this.swayAmp > 1e-5) {
      const t = this.swayT;
      this.camera.rotateY(Math.sin(t * 0.9) * this.swayAmp + Math.sin(t * 2.3) * this.swayAmp * 0.25);
      this.camera.rotateX(Math.sin(t * 1.7) * this.swayAmp * 0.6);
    }
  }
}
