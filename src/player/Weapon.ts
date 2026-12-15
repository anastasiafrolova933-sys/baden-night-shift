import * as THREE from 'three';
import { WEAPONS } from '../core/config';
import type { ShellKind, WeaponDef } from '../core/config';
import { events } from '../core/EventBus';
import type { Effects, HitKind } from '../core/Effects';
import type { Sound } from '../core/Sound';
import type { Level } from '../world/Level';
import type { Zombie } from '../enemies/Zombie';
import type { ThirdPersonCamera } from './ThirdPersonCamera';
import { surfaceOf, type SurfaceInfo } from '../world/surfaceKind';
import type { DynamicTarget } from '../world/Loungers';
import { SceneLamp, addLamp } from '../world/SceneLight';

/** Смена оружия: опустить старое, поднять новое, с. */
const SW_LOWER = 0.22;
const SW_RAISE = 0.33;

const _dir = new THREE.Vector3();
const _origin = new THREE.Vector3();
const _end = new THREE.Vector3();
const _n = new THREE.Vector3();
const _m4 = new THREE.Matrix4();
const _center = new THREE.Vector3();
const _right = new THREE.Vector3();
const _upv = new THREE.Vector3();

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

/** Что передаёт игра для разброса: насколько быстро идём (1 — шаг), в воздухе ли. */
export interface ShotContext { moveK: number; airborne: boolean; }

// Стрельба: пять видов оружия (config.WEAPONS). Хитскан из центра экрана: разброс
// по кругу (от бедра, в прицеле, + от движения, прыжка и очереди), падение урона с
// дистанцией, пробитие стекла (с 06.12.2026 оно ещё и бьётся — Glass.ts) и (у снайперской
// и пулемёта) зомби насквозь, дробь —
// сноп лучей. Свой магазин у каждого ствола, перезарядка (у дробовика — по патрону,
// огонь её прерывает), помповое цевьё и продольный затвор, смена оружия с паузой.
export class Weapon {
  /** Какое оружие в руках (модель), и к какому идёт смена. */
  index = 0;
  private target = 0;
  /** Патроны в магазине у каждого ствола (сохраняются при смене). */
  readonly mags: number[] = WEAPONS.map((w) => w.magSize);
  reloading = false;
  /** Раскачка ствола очередью, рад (спадает сама). */
  bloom = 0;

  private reloadLeft = 0;
  private reloadTotal = 1;
  private reloadEmpty = false;
  private cooldown = 0;
  /** С момента выстрела — для цевья и затвора; cycleDone — гильза уже выброшена. */
  private cycleT = 99;
  private cycleDone = true;
  private switchT = -1;
  private raycaster = new THREE.Raycaster();
  /** Вспышка выстрела — лампа в шейдере (SceneLight.ts), не PointLight. */
  private flash: SceneLamp;
  /** Выброс гильзы (Game рисует её от окна ствольной коробки). */
  onEject: ((kind: ShellKind) => void) | null = null;
  /** Бьющееся стекло (systems/Glass.ts): Game подключает после создания. */
  glass: { hit(h: THREE.Intersection, dir: THREE.Vector3, damage: number, ray: number): number } | null = null;
  /** Номер луча для Glass.hit: две грани одного стекла — один урон. */
  private rayId = 0;

  readonly rivals: THREE.Object3D[] = [];
  onTag?: (id: number) => void;
  onCar?: () => void;
  onCrate?: (id: number) => void;
  private tagged = new Set<number>();

  constructor(private effects: Effects, private level: Level, private sound: Sound) {
    this.raycaster.layers.enableAll(); // попадания и в интерьер (слой «только основная камера»)
    this.flash = addLamp(new SceneLamp(0xffb066, 0, 9));
  }

  /** Оружие в руках без смены (начало игры, сохранённый выбор). */
  setInitial(i: number): void {
    if (Number.isInteger(i) && i >= 0 && i < WEAPONS.length) this.index = this.target = i;
  }

  /** Оружие в руках. */
  get def(): WeaponDef { return WEAPONS[this.index]; }
  /** Номер оружия, к которому идёт смена (или в руках). */
  get targetIndex(): number { return this.target; }
  /** Оружие, к которому идёт смена (для HUD — имя сразу новое). */
  get targetDef(): WeaponDef { return WEAPONS[this.target]; }
  get mag(): number { return this.mags[this.index]; }
  get switching(): boolean { return this.switchT >= 0; }

  /** Насколько опущено оружие при смене: 0 — в руках, 1 — внизу. */
  get switchLower(): number {
    if (this.switchT < 0) return 0;
    return this.switchT < SW_LOWER ? this.switchT / SW_LOWER : Math.max(0, 1 - (this.switchT - SW_LOWER) / SW_RAISE);
  }

  /** Доля перезарядки 0…1 (для магазина на модели), −1 — не идёт. */
  get reloadProgress(): number {
    if (!this.reloading || this.def.perShell) return -1;
    return THREE.MathUtils.clamp(1 - this.reloadLeft / this.reloadTotal, 0, 1);
  }

  /** Доля цикла цевья/затвора 0…1 (середина — гильза вылетает), −1 — не идёт. */
  get cycleProgress(): number {
    const d = this.def;
    if (d.cycleAt <= 0) return -1;
    const dur = d.interval * 0.45;
    const k = (this.cycleT - (d.cycleAt - dur * 0.5)) / dur;
    return k < 0 || k > 1 ? -1 : k;
  }

  /** Текущий разброс, рад. */
  spreadNow(aiming: boolean, ctx: ShotContext): number {
    const d = this.def;
    const base = aiming ? d.spreadAim : d.spreadHip;
    return base + ctx.moveK * 0.008 * (aiming ? 0.5 : 1) + (ctx.airborne ? 0.02 : 0) + this.bloom;
  }

  /** Взять оружие i (0…4). */
  select(i: number): void {
    if (i < 0 || i >= WEAPONS.length || i === this.target) return;
    if (this.switchT < 0 && i === this.index) return;
    const lower = this.switchLower;
    this.target = i;
    if (this.switchT < 0) this.switchT = 0;
    else if (this.switchT >= SW_LOWER) this.switchT = lower * SW_LOWER; // поднимали — снова опускаем
    this.reloading = false;
    this.cycleDone = true;
    this.sound.weaponSwitch();
  }

  /** Колесо мыши: следующее / предыдущее. */
  cycle(dir: number): void {
    const n = WEAPONS.length;
    this.select((((this.target + dir) % n) + n) % n);
  }

  update(
    dt: number,
    wantFire: boolean,
    wantReload: boolean,
    camera: ThirdPersonCamera,
    muzzle: THREE.Vector3,
    zombies: Zombie[],
    ctx: ShotContext = { moveK: 0, airborne: false }
  ): void {
    const d = this.def;
    this.cooldown = Math.max(0, this.cooldown - dt);
    this.flash.intensity *= Math.exp(-30 * dt);
    this.bloom = Math.max(0, this.bloom - dt * Math.max(d.bloomMax, 0.01) * 2.5);

    // помповое цевьё / затвор: гильза вылетает в середине хода
    this.cycleT += dt;
    if (!this.cycleDone && d.cycleAt > 0 && this.cycleT >= d.cycleAt) {
      this.cycleDone = true;
      this.sound.cycle(d.id);
      this.onEject?.(d.shell);
    }

    // смена оружия: опустили — подменили модель — подняли
    if (this.switchT >= 0) {
      this.switchT += dt;
      if (this.switchT >= SW_LOWER && this.index !== this.target) {
        this.index = this.target;
        this.bloom = 0;
        this.cycleT = 99;
        this.cooldown = 0;
      }
      if (this.switchT >= SW_LOWER + SW_RAISE) this.switchT = -1;
      return;
    }

    if (this.reloading) {
      this.reloadLeft -= dt;
      if (d.perShell) {
        // дробовик: выстрел прерывает перезарядку, если в магазине уже есть патрон
        if (wantFire && this.mag > 0 && this.reloadTotal - this.reloadLeft > 0.12) {
          this.reloading = false;
        } else if (this.reloadLeft <= 0) {
          this.mags[this.index]++;
          this.sound.shellIn();
          if (this.mag >= d.magSize) {
            this.reloading = false;
            if (this.reloadEmpty) {
              // ствол был пуст — передёрнуть цевьё (дослать патрон)
              this.cycleT = d.cycleAt - 0.01;
              this.cycleDone = true;
              this.cooldown = 0.35;
              this.sound.cycle(d.id);
            }
          } else {
            this.reloadLeft += d.reloadTime;
            this.reloadTotal = d.reloadTime;
          }
        }
      } else if (this.reloadLeft <= 0) {
        this.reloading = false;
        this.mags[this.index] = d.magSize;
      }
      if (this.reloading) return;
    }
    if ((wantReload && this.mag < d.magSize) || this.mag === 0) {
      this.startReload();
      return;
    }
    if (wantFire && this.cooldown <= 0) this.shoot(camera, muzzle, zombies, ctx);
  }

  shoot(camera: ThirdPersonCamera, muzzle: THREE.Vector3, zombies: Zombie[], ctx: ShotContext = { moveK: 0, airborne: false }): void {
    if (this.mag <= 0 || this.reloading || this.switchT >= 0) return;
    const d = this.def;
    this.cooldown = d.interval;
    this.mags[this.index]--;

    // направление — из центра экрана (куда смотрит прицел); разброс — по кругу
    const cam = camera.camera;
    cam.getWorldDirection(_center);
    _right.setFromMatrixColumn(cam.matrixWorld, 0);
    _upv.setFromMatrixColumn(cam.matrixWorld, 1);
    const spread = this.spreadNow(camera.isAiming, ctx);
    // старт луча — на уровне игрока, чтобы не задевать препятствия позади камеры
    _origin.copy(cam.position).addScaledVector(_center, camera.lastDist + 0.2);

    this.tagged.clear();
    const targets: THREE.Object3D[] = [...this.level.raycastTargets, ...this.rivals];
    for (const z of zombies) {
      if (!z.isDead) targets.push(...z.hitMeshes);
    }

    // у дробовика звуков попаданий не больше двух, трассеров — три
    let sounds = d.pellets > 1 ? 2 : 3;
    for (let p = 0; p < d.pellets; p++) {
      const r = spread * Math.sqrt(Math.random());
      const a = Math.random() * Math.PI * 2;
      _dir.copy(_center)
        .addScaledVector(_right, Math.cos(a) * r)
        .addScaledVector(_upv, Math.sin(a) * r)
        .normalize();
      sounds -= this.fireRay(d, targets, sounds > 0, d.pellets > 1);
      if (d.pellets === 1 || p % 3 === 0) this.effects.tracer(muzzle, _end);
    }

    this.bloom = Math.min(d.bloomMax, this.bloom + d.bloom);
    this.flash.position.copy(muzzle);
    this.flash.intensity = d.flash;
    this.effects.muzzle(muzzle, _center, d.flash / 60);
    this.sound.shot(d.id);
    events.emit('shotFired');
    camera.kick(d.recoil * (camera.isAiming ? 0.75 : 1), d.recoilYaw);
    // автоматика выбрасывает гильзу сразу, помпа и затвор — при передёргивании
    if (d.cycleAt > 0) {
      this.cycleT = 0;
      this.cycleDone = false;
    } else {
      this.onEject?.(d.shell);
    }
  }

  /**
   * Один луч (пуля или дробина) по _dir от _origin: стекло пробивает до двух слоёв,
   * зомби — до def.pierce насквозь (каждый следующий — урон × 0,7). Конец луча — в _end.
   * Возвращает, сколько звуков попадания издано (0/1).
   */
  private fireRay(d: WeaponDef, targets: THREE.Object3D[], withSound: boolean, pellet: boolean): number {
    this.raycaster.set(_origin, _dir);
    this.raycaster.far = d.range;
    const hits = this.raycaster.intersectObjects(targets, false);
    let glassLeft = 2;
    let pierceLeft = d.pierce;
    let mul = 1;
    let played = 0;
    const ray = ++this.rayId;
    const struck = new Set<Zombie>();
    for (const h of hits) {
      // A pane takes its own hit, without also counting as a dent in the body.
      if (h.object.userData.carPane) {
        const result=this.glass?.hit(h,_dir,1,ray);
        if(result===-1) continue;
        _end.copy(h.point);
        return 1;
      }
      if (h.object.userData.car && !this.tagged.has(-1)) {
        this.tagged.add(-1);
        this.onCar?.();
      }
      const {rival, crate} = h.object.userData;
      if (rival !== undefined || crate !== undefined) {
        if (!h.object.visible) continue;
        const key = rival ?? (crate + 10);
        if (!this.tagged.has(key)) {
          this.tagged.add(key);
          if (rival !== undefined) this.onTag?.(rival);
          else this.onCrate?.(crate);
        }
        _end.copy(h.point);
        return played;
      }
      const zombie = h.object.userData.zombie as Zombie | undefined;
      if (zombie) {
        if (struck.has(zombie) || zombie.isDead) continue; // второй хитбокс того же зомби
        struck.add(zombie);
        const head = h.object.userData.head === true;
        const fall = falloff(d, h.distance);
        zombie.takeHit(d.damage * fall * mul * (head ? d.headMul : 1), _dir, h.point, head, d.knock * fall);
        this.effects.blood(h.point, pellet ? 0.5 : head ? 1.5 : 1);
        if (pierceLeft-- > 0) { mul *= 0.7; continue; }
        _end.copy(h.point);
        return played;
      }
      if (h.object.userData.water) {
        this.effects.splash(h.point);
        if (withSound) { this.impactSound('water', h.point); played = 1; }
        _end.copy(h.point);
        return played;
      }
      const surf = surfaceOf(h.object);
      if (surf.kind === 'glass') {
        // Glass.hit: −1 — стёклышка уже нет, 1 — выходная грань того же, 2 — разбилось сейчас
        // (без следа и своего звука: звенит само стекло и пуля летит дальше)
        const r = this.glass?.hit(h, _dir, d.damage * falloff(d, h.distance) * mul, ray) ?? 0;
        if (r < 0) continue;
        if (r > 0 || glassLeft > 0) {
          if (r !== 1) glassLeft--;
          const broke = r === 2;
          this.hitSurface(h, surf, _dir, withSound && !played && !broke, 0, !broke);
          if (withSound && !played) played = 1;
          continue;
        }
      }
      this.hitSurface(h, surf, _dir, withSound && !played, d.knock * falloff(d, h.distance) * mul);
      _end.copy(h.point);
      return withSound && !played ? 1 : played;
    }
    _end.copy(_origin).addScaledVector(_dir, d.range);
    return played;
  }

  /** Попадание в поверхность: частицы и след по материалу, звук, толчок створки двери. */
  private hitSurface(h: THREE.Intersection, surf: SurfaceInfo, dir: THREE.Vector3, withSound = true, power = 0, mark = true): void {
    const n = hitNormal(h, dir, _n);
    const leaf = h.object.userData.doorLeaf as number | undefined;
    const dyn = h.object.userData.dynamic as DynamicTarget | undefined;
    this.effects.surfaceHit(h.point, n, surf.kind, surf.color, leaf !== undefined || h.object.userData.car ? h.object : null, !dyn && mark);
    if (leaf !== undefined) this.level.doors.kick(leaf, dir);
    if (dyn) dyn.hit(h.instanceId, h.point, dir, power); // шезлонг дёргается и отъезжает
    if (withSound) this.impactSound(surf.kind, h.point);
  }

  private impactSound(kind: HitKind | 'water', at: THREE.Vector3): void {
    const d = at.distanceTo(this.listener);
    if (d < 32) this.sound.impact(kind, 1 - d / 32, at);
  }

  /** Где игрок (громкость звуков попаданий). Game обновляет каждый кадр. */
  readonly listener = new THREE.Vector3();

  private startReload(): void {
    const d = this.def;
    this.reloading = true;
    this.reloadEmpty = this.mag === 0;
    if (d.perShell) {
      this.reloadLeft = (d.reloadStart ?? 0.3) + d.reloadTime;
      this.reloadTotal = this.reloadLeft;
    } else {
      this.reloadLeft = this.reloadTotal = d.reloadTime;
    }
    this.sound.reload(d.id, d.reloadTime, this.reloadEmpty);
  }

  /** Новая игра: все магазины полные, оружие в руках то же. */
  reset(): void {
    for (let i = 0; i < WEAPONS.length; i++) this.mags[i] = WEAPONS[i].magSize;
    this.index = this.target;
    this.reloading = false;
    this.cooldown = 0;
    this.bloom = 0;
    this.switchT = -1;
    this.cycleT = 99;
    this.cycleDone = true;
  }
}

/** Доля урона на дистанции: до falloff[0] — полный, к falloff[1] — падает до falloff[2]. */
function falloff(d: WeaponDef, dist: number): number {
  const [a, b, min] = d.falloff;
  if (dist <= a || b <= a) return 1;
  if (dist >= b) return min;
  return 1 + (min - 1) * ((dist - a) / (b - a));
}
