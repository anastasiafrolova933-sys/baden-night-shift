import * as THREE from 'three';
import { clone as skeletonClone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { CONFIG } from '../core/config';
import { events } from '../core/EventBus';
import { Health } from '../systems/Health';
import { findBone } from '../core/ModelLoader';
import { selectedCharacter } from '../core/characters';
import { WEAPONS } from '../core/config';
import type { WeaponId } from '../core/config';
import { animateWeapon, buildWeaponModel } from './Arsenal';
import type { WeaponModel } from './Arsenal';
import type { CharacterAsset } from '../core/ModelLoader';
import type { Input } from '../core/Input';
import type { Level } from '../world/Level';
import type { ThirdPersonCamera } from './ThirdPersonCamera';

const P = CONFIG.player;

const _dir = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);
const _bone = new THREE.Vector3();
// прицел корпусом и левая кисть на цевье (временные, чтобы не мусорить каждый кадр)
const _axis = new THREE.Vector3();
const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _c = new THREE.Vector3();
const _e = new THREE.Vector3();
const _t = new THREE.Vector3();
const _to = new THREE.Vector3();
const _pole = new THREE.Vector3();
const _from = new THREE.Vector3();
const _qa = new THREE.Quaternion();
const _qb = new THREE.Quaternion();
const _qc = new THREE.Quaternion();
const _qHand = new THREE.Quaternion();
const _mRef = new THREE.Matrix4();
const _mTmp = new THREE.Matrix4();
/** Ствол у правой кисти: середина ствольной коробки — на 2 см выше и 10 см впереди кисти. */
const GUN_OFFSET_Y = 0.02;
const GUN_OFFSET_Z = -0.1;
/**
 * Какую долю наклона ствола при прицеле берёт корпус (позвоночник), остальное — руки.
 * Вниз корпус наклоняется охотно (сгибаемся в поясе), вверх — меньше (назад не валимся).
 */
const SPINE_DOWN = 0.75;
const SPINE_UP = 0.45;
const spineShare = (pitch: number) => pitch * (pitch < 0 ? SPINE_DOWN : SPINE_UP);
/**
 * Сдвиг хвата левой кисти вдоль ствола (м, вперёд — минус) от места по клипу: клипы сняты
 * с одной винтовкой, а цевьё у наших стволов на разном расстоянии от рукояти.
 */
const GRIP_Z: Record<WeaponId, number> = {
  rifle: 0,
  smg: 0.1, // короткий: ладонь под передней рукоятью, а не у дульного среза
  shotgun: -0.05, // ладонь на подвижном цевье
  sniper: 0,
  lmg: 0,
};
/** Наклон корпуса назад от отдачи при полном толчке (дробовик, снайперская), рад. */
const RECOIL_LEAN = 0.07;

/** Повернуть кость так, чтобы направление from (в мире, единичное) стало to. */
function turnBone(bone: THREE.Object3D, from: THREE.Vector3, to: THREE.Vector3): void {
  _qa.setFromUnitVectors(from, to);
  bone.getWorldQuaternion(_qb).premultiply(_qa); // новый поворот кости в мире
  bone.parent!.getWorldQuaternion(_qc).invert();
  bone.quaternion.copy(_qc.multiply(_qb)); // в осях родителя
}

/** Повернуть кость вокруг оси axis (в мире) на угол angle. */
function rotateBoneWorld(bone: THREE.Object3D, axis: THREE.Vector3, angle: number): void {
  _qa.setFromAxisAngle(axis, angle);
  bone.parent!.getWorldQuaternion(_qc);
  // local' = родитель⁻¹ · R · родитель · local  ⇔  мировой' = R · мировой
  _qb.copy(_qc).invert().multiply(_qa).multiply(_qc);
  bone.quaternion.premultiply(_qb);
}

// Игрок: движение WASD относительно камеры, спринт, прыжок, гравитация,
// коллизии капсулой, регенерация HP. Персонаж всегда развёрнут по камере.
export class PlayerController {
  travel(x: number, y: number, z: number, yaw: number, climbDt = 0) {
    this.position.set(x,y,z);
    this.mesh.position.copy(this.position);
    this.mesh.rotation.y = yaw;
    this.vy = this.speedNow = 0;
    this.grounded = !climbDt;
    if (climbDt) this.remotePose(climbDt,true);
  }
  showGear(show:boolean) { if (this.gun) this.gun.group.visible = show && !!this.handBone; }

  readonly health = new Health(P.maxHp);
  readonly position = new THREE.Vector3(-10, 0, -16); // площадь у лестницы
  readonly mesh: THREE.Group;
  grounded = true;

  private muzzleAnchor!: THREE.Object3D;
  private legL!: THREE.Group;
  private legR!: THREE.Group;
  private armL!: THREE.Group;
  private armR!: THREE.Group;
  private walkPhase = 0;
  private deathT = 0;
  private vy = 0;
  private sinceDamage = 999;

  // Mixamo-модель (если загрузилась) поверх low-poly фолбэка
  private model: THREE.Group | null = null;
  private mixer: THREE.AnimationMixer | null = null;
  private actions = new Map<string, THREE.AnimationAction>();
  private currentAction = '';
  /**
   * Доигранный выстрел: застыл на последнем кадре (clampWhenFinished) и всё ещё
   * в смеси с весом 1. Следующая анимация обязана погасить его кроссфейдом —
   * иначе герой навсегда «полуприседает» и проваливается ногами в пол.
   */
  private finishedAction: THREE.AnimationAction | null = null;
  private deathPlayed = false;
  rifleProp: THREE.Group | null = null;   // оружие в руках (доступ для подгонки позы)
  beardProp: THREE.Mesh | null = null;
  /** Модели всех стволов (видна одна — в руках) и текущая. */
  private readonly guns = new Map<WeaponId, WeaponModel>();
  private gun: WeaponModel | null = null;
  private weaponId: WeaponId = WEAPONS[0].id;
  /** Состояние оружия для анимации (задаёт Game из Weapon каждый кадр). */
  weaponLower = 0;
  weaponReload = -1;
  weaponCycle = -1;
  /** Множитель скорости от веса оружия. */
  moveMul = 1;
  /** Фактическая скорость по земле, м/с (для разброса пуль и звука шагов). */
  speedNow = 0;
  /** Толчок оружия в руках после выстрела (затухает). */
  private gunKick = 0;
  private handBone: THREE.Bone | null = null;
  private headBone: THREE.Bone | null = null;
  /** Кости позвоночника (Spine, Spine1, Spine2): корпус наклоняется за прицелом. */
  private spine: THREE.Bone[] = [];
  /** Левая рука: плечо, предплечье, кисть — кисть держит цевьё при любом наклоне ствола. */
  private leftArm: { upper: THREE.Bone; fore: THREE.Bone; hand: THREE.Bone } | null = null;
  /** Наклон ствола за взглядом при прицеле, рад (плавно: раньше прыгал в момент нажатия ПКМ). */
  private aimPitch = 0;
  /** Насколько левая кисть держит цевьё: 1 — держит, 0 — как в клипе (перезарядка, смерть). */
  private gripWeight = 1;
  /** Хват левой кисти в осях модели оружия (см. `captureGrip`). */
  private readonly gripPos = new THREE.Vector3();
  private readonly gripQuat = new THREE.Quaternion();
  private gripReady = false;

  online = false;
  constructor(private input: Input, private camera: ThirdPersonCamera, private level: Level, remote = false) {
    this.mesh = this.buildMesh();
    this.health.onDamage(() => { this.sinceDamage = 0; });
    if (!remote) events.on('shotFired', () => this.onShot());
  }

  /** Подключить Mixamo-модель: low-poly части прячутся, но якорь дула продолжает работать. */
  attachModel(asset: CharacterAsset): void {
    for (const child of [...this.mesh.children]) child.visible = false;
    const model = skeletonClone(asset.scene) as THREE.Group;
    // авто-масштаб по фактической высоте (единицы FBX разнятся от модели к модели)
    const size = new THREE.Box3().setFromObject(model).getSize(new THREE.Vector3());
    model.scale.setScalar(size.y > 0 ? P.height / size.y : 0.01);
    model.rotation.y = Math.PI;  // Mixamo смотрит в +Z, наш перёд — −Z
    this.mesh.add(model);
    this.model = model;
    this.mixer = new THREE.AnimationMixer(model);
    for (const [name, clip] of asset.clips) this.actions.set(name, this.mixer.clipAction(clip));
    this.mixer.addEventListener('finished', (e) => {
      if (this.currentAction !== 'rifle_fire' || e.action !== this.actions.get('rifle_fire')) return;
      this.finishedAction = e.action;
      this.currentAction = '';
    });
    this.dressUpHero(model);
    this.play('rifle_idle');
    this.groundModel(model);
    this.captureGrip();
  }

  /**
   * Стопы ровно на полу: в стойке опускаем/поднимаем модель так, чтобы нижняя
   * точка меша совпала с землёй. Таз под рост подогнан при загрузке, но размер
   * стопы и толщина подошвы у моделей разные — остаются сантиметры (у портретного
   * Артёма ≈2,4 см в полу, у Remy — 0).
   */
  private groundModel(model: THREE.Group): void {
    if (!this.mixer) return;
    this.mixer.update(0);
    this.mesh.updateMatrixWorld(true);
    const box = new THREE.Box3();
    model.traverse((o) => {
      if ((o as THREE.SkinnedMesh).isSkinnedMesh) box.expandByObject(o, true);
    });
    if (box.isEmpty()) return;
    const lowest = this.mesh.worldToLocal(new THREE.Vector3(0, box.min.y, 0)).y;
    // больше 15 см — значит, стойка не применилась (T-поза и т.п.): не трогаем
    if (Math.abs(lowest) > 0.005 && Math.abs(lowest) < 0.15) {
      model.position.y -= lowest;
      console.info(`[models] герой: стопы на пол (${(-lowest * 100).toFixed(1)} см)`);
    }
  }

  /**
   * Аутфит Артёма на базовой модели: чёрная футболка, деним, тёмные волосы.
   * Борода и винтовка живут в пространстве персонажа и каждый кадр следуют
   * за мировыми позициями костей (без возни с локальными осями скелета).
   */
  private dressUpHero(model: THREE.Group): void {
    // перекраска/борода/тату — дорисовка образа на базовой модели (флаг stylize
    // в реестре героев); у портретной модели всё уже в текстурах. Винтовка — всем.
    const stylize = selectedCharacter().stylize === true;
    if (stylize) {
      model.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (!mesh.isMesh) return;
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        for (const m of mats) {
          const mat = m as THREE.MeshPhongMaterial;
          if (mat.name === 'Topmat') mat.color.set(0x232327);        // чёрная футболка
          else if (mat.name === 'Bottommat') mat.color.set(0x2c3a56); // тёмный деним
          else if (mat.name === 'Hairmat') mat.color.set(0x3a2b1c);   // каштановые волосы
          else if (mat.name === 'Shoesmat') mat.color.set(0x6f7276);  // тёмные кроссовки
        }
      });
    }

    this.headBone = findBone(model, 'mixamorigHead');
    this.handBone = findBone(model, 'mixamorigRightHand');
    this.spine = ['mixamorigSpine', 'mixamorigSpine1', 'mixamorigSpine2']
      .map((name) => findBone(model, name))
      .filter((b): b is THREE.Bone => b !== null);
    const upper = findBone(model, 'mixamorigLeftArm');
    const fore = findBone(model, 'mixamorigLeftForeArm');
    const hand = findBone(model, 'mixamorigLeftHand');
    // решение для двух костей — только для прямой цепочки плечо → предплечье → кисть
    this.leftArm = upper && fore && hand && fore.parent === upper && hand.parent === fore
      ? { upper, fore, hand }
      : null;

    // «рукав» на сегмент кости: цилиндр от кости до дочерней кости.
    // Так шорты Remy превращаются в длинные джинсы, а предплечья получают тату.
    // В FBX бывают кости-дубли с нулевыми смещениями — берём только кости из
    // скелета скиннинга и с настоящим (ненулевым) дочерним сегментом.
    const skinnedBones = new Set<THREE.Object3D>();
    model.traverse((o) => {
      const sm = o as THREE.SkinnedMesh;
      if (sm.isSkinnedMesh && sm.skeleton) sm.skeleton.bones.forEach((b) => skinnedBones.add(b));
    });
    const sleeve = (boneName: string, childName: string, radiusM: number, material: THREE.Material) => {
      const candidates: THREE.Bone[] = [];
      model.traverse((o) => {
        if ((o as THREE.Bone).isBone && o.name === boneName) candidates.push(o as THREE.Bone);
      });
      for (const bone of candidates) {
        if (!skinnedBones.has(bone)) continue;
        const child = bone.children.find(
          (c) => (c as THREE.Bone).isBone && c.name === childName && c.position.lengthSq() > 1e-6
        );
        if (!child) continue;
        const ws = bone.getWorldScale(new THREE.Vector3()).y || 1;
        const dir = child.position.clone();
        const len = dir.length();
        const mesh = new THREE.Mesh(
          new THREE.CylinderGeometry(radiusM / ws, (radiusM * 0.88) / ws, len * 1.06, 10),
          material
        );
        mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
        mesh.position.copy(dir).multiplyScalar(0.5);
        mesh.castShadow = true;
        bone.add(mesh);
        return;
      }
    };
    if (stylize) {
      // джинсы до кроссовок (голени)
      const denim = new THREE.MeshStandardMaterial({ color: 0x1f2a42, roughness: 0.85 });
      sleeve('mixamorigLeftLeg', 'mixamorigLeftFoot', 0.078, denim);
      sleeve('mixamorigRightLeg', 'mixamorigRightFoot', 0.078, denim);
      // тату-рукава на предплечьях — с узорной текстурой
      const inkMat = new THREE.MeshStandardMaterial({ map: this.makeTattooTexture(), roughness: 0.8 });
      sleeve('mixamorigLeftForeArm', 'mixamorigLeftHand', 0.047, inkMat);
      sleeve('mixamorigRightForeArm', 'mixamorigRightHand', 0.047, inkMat);
    }

    // борода — крепится к кости головы (поворачивается вместе с ней);
    // оси кости определяем в bind-позе: какая смотрит «вперёд», какая «вверх»
    if (stylize && this.headBone) {
      const head = this.headBone;
      const beard = new THREE.Mesh(
        new THREE.SphereGeometry(0.055, 10, 8),
        new THREE.MeshStandardMaterial({ color: 0x4a3624, roughness: 0.95 })
      );
      beard.castShadow = true;
      this.mesh.updateWorldMatrix(true, true);
      const qRel = this.mesh
        .getWorldQuaternion(new THREE.Quaternion())
        .invert()
        .multiply(head.getWorldQuaternion(new THREE.Quaternion()));
      const pickAxis = (target: THREE.Vector3): THREE.Vector3 => {
        const cands = [
          new THREE.Vector3(1, 0, 0), new THREE.Vector3(-1, 0, 0),
          new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, -1, 0),
          new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 0, -1),
        ];
        let best = cands[0];
        let bestDot = -2;
        for (const c of cands) {
          const d = c.clone().applyQuaternion(qRel).dot(target);
          if (d > bestDot) { bestDot = d; best = c; }
        }
        return best;
      };
      const fwd = pickAxis(new THREE.Vector3(0, 0, -1));
      const up = pickAxis(new THREE.Vector3(0, 1, 0));
      const ws = head.getWorldScale(new THREE.Vector3()).y || 1;
      beard.scale.set(0.8 / ws, 0.55 / ws, 0.6 / ws);
      beard.position
        .copy(fwd)
        .multiplyScalar(0.055 / ws)
        .addScaledVector(up, 0.025 / ws);
      head.add(beard);
      this.beardProp = beard;
    }

    // оружие (Arsenal): все пять моделей у руки, видна одна — та, что в руках
    for (const def of WEAPONS) {
      const m = buildWeaponModel(def.id);
      m.group.visible = false;
      this.mesh.add(m.group);
      this.guns.set(def.id, m);
    }
    this.setWeapon(this.weaponId);
  }

  /** Показать в руках оружие id (дуло — якорь для трассеров и вспышки). */
  setWeapon(id: WeaponId): void {
    this.weaponId = id;
    if (this.guns.size === 0) return; // модель героя ещё не загрузилась — покажем при загрузке
    for (const [gid, m] of this.guns) m.group.visible = gid === id && !!this.handBone;
    this.gun = this.guns.get(id) ?? null;
    this.rifleProp = this.gun?.group ?? null;
    if (this.handBone && this.gun) this.muzzleAnchor = this.gun.tip;
  }

  /**
   * Окно выброса гильз в мире и направление вылета: вправо, вверх и немного назад
   * от героя. Без модели оружия — от дула назад.
   */
  ejectWorld(pos: THREE.Vector3, dir: THREE.Vector3): void {
    if (this.gun && this.gun.group.visible) this.gun.port.getWorldPosition(pos);
    else this.muzzleAnchor.getWorldPosition(pos);
    dir.set(1, 0.75, 0.35).applyQuaternion(this.mesh.quaternion).normalize();
  }

  /**
   * Поза поверх клипа и пропы. Клипы Mixamo держат воображаемую винтовку ровно перед
   * корпусом, а наш ствол при прицеле смотрит за взглядом. Раньше поворачивался только
   * ствол (вокруг середины коробки): при прицеле вниз левая рука висела над ним, а приклад
   * задирался за голову. Теперь: корпус наклоняется за прицелом (доля угла), ствол
   * поворачивается вокруг правой кисти, левая кисть дотягивается до цевья.
   * Пропы следуют за костями: позиция — мировая позиция кости в координатах персонажа.
   */
  private updateProps(dt: number, dead = false): void {
    if (!this.model) return;
    const aimTarget = !dead && this.camera.isAiming ? THREE.MathUtils.clamp(this.camera.pitch, -0.8, 0.8) : 0;
    this.aimPitch += (aimTarget - this.aimPitch) * (1 - Math.exp(-16 * dt));
    // ось наклона — поперёк героя (его +x) в мире
    _axis.set(1, 0, 0).applyQuaternion(this.mesh.getWorldQuaternion(_qHand));
    const torso = spineShare(this.aimPitch);
    // отдача откидывает корпус назад (у дробовика и снайперской — заметно, у автомата — чуть)
    this.bendSpine(torso + this.gunKick * RECOIL_LEAN);
    if (this.handBone && this.gun) {
      const g = this.gun.group;
      this.handBone.getWorldPosition(_bone);
      this.mesh.worldToLocal(_bone);
      // смена оружия: ствол уходит вниз-назад и возвращается; выстрел толкает его в плечо
      const low = this.weaponLower;
      const rot = this.aimPitch - low * 1.0 + this.gunKick * 0.16;
      const cos = Math.cos(rot);
      const sin = Math.sin(rot);
      // поворот вокруг кисти (рукояти): смещение коробки от кисти поворачивается вместе со стволом
      g.position.set(
        _bone.x,
        _bone.y + GUN_OFFSET_Y * cos - GUN_OFFSET_Z * sin - low * 0.28,
        _bone.z + GUN_OFFSET_Y * sin + GUN_OFFSET_Z * cos + low * 0.12 + this.gunKick * 0.07
      );
      g.rotation.x = rot;
      animateWeapon(this.gun, this.weaponReload, this.weaponCycle);
      // правая кисть доворачивается вместе со стволом (на то, что не взял корпус)
      const wrist = this.aimPitch - torso;
      if (Math.abs(wrist) > 1e-4) rotateBoneWorld(this.handBone, _axis, wrist);
      this.gripLeftHand(dt, dead);
    }
  }

  /** Корпус за прицелом: угол поровну на три кости позвоночника, вокруг оси «поперёк героя». */
  private bendSpine(angle: number): void {
    if (!this.spine.length || Math.abs(angle) < 1e-4) return;
    const share = angle / this.spine.length;
    for (const bone of this.spine) rotateBoneWorld(bone, _axis, share);
  }

  /**
   * Где левая кисть держит ствол — в осях модели оружия: снимается с клипа стойки при
   * загрузке героя (ствол ровно, у правой кисти). Так кисть держит цевьё при любом наклоне
   * ствола, на ходу, в беге и в прыжке — клипы сами по себе держат воображаемую винтовку,
   * которая качается не так, как наша.
   */
  private captureGrip(): void {
    const arm = this.leftArm;
    if (!arm || !this.handBone || !this.mixer) return;
    this.mixer.update(0);
    this.mesh.updateMatrixWorld(true);
    this.handBone.getWorldPosition(_bone);
    this.mesh.worldToLocal(_bone);
    _mRef.makeTranslation(_bone.x, _bone.y + GUN_OFFSET_Y, _bone.z + GUN_OFFSET_Z).premultiply(this.mesh.matrixWorld);
    arm.hand.getWorldPosition(this.gripPos).applyMatrix4(_mTmp.copy(_mRef).invert());
    this.mesh.getWorldQuaternion(_qa).invert();
    this.gripQuat.copy(_qa.multiply(arm.hand.getWorldQuaternion(_qb)));
    this.gripReady = true;
  }

  /**
   * Левая кисть на цевье: цель — место хвата (`captureGrip`) на настоящем стволе с прицелом,
   * сменой оружия и отдачей; у дробовика кисть ходит вместе с цевьём. При перезарядке и
   * смерти кисть плавно отпускает ствол (клип перезарядки сам ведёт её к магазину).
   */
  private gripLeftHand(dt: number, dead: boolean): void {
    const arm = this.leftArm;
    if (!arm || !this.gun || !this.gripReady) return;
    const busy = dead || this.currentAction === 'rifle_reload' || this.currentAction === 'death';
    // бег и прыжок: клип несёт винтовку наискосок у бедра / вскидывает руки, наш ствол
    // смотрит вперёд — кисть не дотянулась бы и рука вытянулась бы в струну; там — поза клипа
    const carry = this.currentAction === 'jump' || (this.currentAction === 'rifle_run' && !this.camera.isAiming);
    const want = busy || carry ? 0 : 1 - this.weaponLower;
    this.gripWeight += (want - this.gripWeight) * (1 - Math.exp(-12 * dt));
    if (this.gripWeight < 0.01) return;

    const g = this.gun.group;
    g.updateWorldMatrix(false, false); // родитель (персонаж) уже посчитан выше
    _t.copy(this.gripPos);
    _t.z += GRIP_Z[this.weaponId];
    const pump = this.gun.pump;
    if (pump) _t.z += pump.position.z - (pump.userData.z0 ?? pump.position.z);
    _t.applyMatrix4(g.matrixWorld);
    g.getWorldQuaternion(_qHand).multiply(this.gripQuat);
    const w = this.gripWeight;
    if (w < 0.999) {
      // частичный хват: между позой клипа и цевьём
      arm.hand.getWorldPosition(_c);
      _t.lerp(_c, 1 - w);
      arm.hand.getWorldQuaternion(_qb);
      _qHand.copy(_qb.slerp(_qHand, w));
    }
    this.solveArm(arm, _t, _qHand);
  }

  /**
   * Две кости руки: плечо поворачивается к локтю, предплечье — к цели, кисть получает
   * нужный поворот. Локоть — по теореме косинусов, в той же стороне, где он по клипу.
   */
  private solveArm(arm: { upper: THREE.Bone; fore: THREE.Bone; hand: THREE.Bone }, target: THREE.Vector3, handQ: THREE.Quaternion): void {
    arm.upper.getWorldPosition(_a);
    arm.fore.getWorldPosition(_b);
    arm.hand.getWorldPosition(_c);
    const lab = _a.distanceTo(_b);
    const lbc = _b.distanceTo(_c);
    _to.subVectors(target, _a);
    let d = _to.length();
    if (lab < 1e-5 || lbc < 1e-5 || d < 1e-5) return;
    _to.divideScalar(d);
    d = THREE.MathUtils.clamp(d, Math.abs(lab - lbc) + 1e-4, lab + lbc - 1e-4);
    // направление локтя: составляющая «плечо → локоть по клипу», поперёк линии «плечо → цель»
    _pole.subVectors(_b, _a);
    _pole.addScaledVector(_to, -_pole.dot(_to));
    if (_pole.lengthSq() < 1e-10) {
      _pole.set(0, -1, 0); // рука вытянута в струну — локоть вниз
      _pole.addScaledVector(_to, -_pole.dot(_to));
    }
    _pole.normalize();
    const cosA = THREE.MathUtils.clamp((lab * lab + d * d - lbc * lbc) / (2 * lab * d), -1, 1);
    const sinA = Math.sqrt(1 - cosA * cosA);
    _e.copy(_a).addScaledVector(_to, lab * cosA).addScaledVector(_pole, lab * sinA);
    // плечо: «плечо → локоть» на новый локоть
    _from.subVectors(_b, _a).normalize();
    _e.sub(_a).normalize();
    turnBone(arm.upper, _from, _e);
    // предплечье: «локоть → кисть» на цель (на достижимую точку по той же линии)
    arm.fore.getWorldPosition(_b);
    arm.hand.getWorldPosition(_c);
    _from.subVectors(_c, _b).normalize();
    _e.copy(_a).addScaledVector(_to, d).sub(_b).normalize();
    turnBone(arm.fore, _from, _e);
    // кисть: поворот как у цели
    arm.fore.getWorldQuaternion(_qc).invert();
    arm.hand.quaternion.copy(_qc.multiply(handQ));
  }

  private play(name: string, fade = 0.2, once = false): void {
    if (!this.mixer || this.currentAction === name) return;
    const action = this.actions.get(name);
    if (!action) return;
    const prev = this.actions.get(this.currentAction) ?? this.finishedAction ?? undefined;
    this.finishedAction = null;
    action.reset();
    if (once) {
      action.setLoop(THREE.LoopOnce, 1);
      action.clampWhenFinished = true;
    } else {
      action.setLoop(THREE.LoopRepeat, Infinity);
    }
    action.play();
    if (prev && prev !== action) prev.crossFadeTo(action, fade, false);
    this.currentAction = name;
  }

  /**
   * Выстрел: оружие толкает в плечо, корпус чуть откидывается назад (`updateProps`).
   * Клип Mixamo «Firing Rifle» больше не играем (с 06.12.2026): он снят сидя — таз на 22 %
   * ниже стойки с первого кадра, и при каждом выстреле стоя герой на 1,2 с проседал на корточки.
   */
  private onShot(): void {
    const heavy = this.weaponId === 'shotgun' || this.weaponId === 'sniper';
    this.gunKick = Math.min(1, this.gunKick + (heavy ? 1 : 0.35));
  }

  /**
   * Стилизованный Артём по карточке: рисованное лицо-текстура (борода, серо-голубые глаза,
   * короткая стрижка), чёрная футболка с принтом, джинсы, «джорданы», тату на предплечьях,
   * шнурок на шее. Портретная точность — на этапе полноценной 3D-модели.
   */
  private buildMesh(): THREE.Group {
    const g = new THREE.Group();
    const mat = (color: number, rough = 0.8) => new THREE.MeshStandardMaterial({ color, roughness: rough });
    const skin = mat(0xd9a886);
    const jeans = mat(0x2b3a5e);
    const shirt = mat(0x17181c, 0.9);
    const hairM = mat(0x46331f, 0.95);
    const addTo = (parent: THREE.Object3D, geo: THREE.BufferGeometry, m: THREE.Material | THREE.Material[], x: number, y: number, z: number) => {
      const mesh = new THREE.Mesh(geo, m);
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      parent.add(mesh);
      return mesh;
    };

    // ноги: пивоты на бёдрах; «джорданы» — белая подошва, чёрный верх, серый носок
    const legs: THREE.Group[] = [];
    for (const sx of [-1, 1]) {
      const hip = new THREE.Group();
      hip.position.set(sx * 0.11, 0.86, 0);
      addTo(hip, new THREE.BoxGeometry(0.17, 0.72, 0.2), jeans, 0, -0.36, 0);
      addTo(hip, new THREE.BoxGeometry(0.2, 0.05, 0.37), mat(0xe8e6e2, 0.6), 0, -0.835, -0.045);
      addTo(hip, new THREE.BoxGeometry(0.19, 0.1, 0.3), mat(0x141416, 0.5), 0, -0.76, 0);
      addTo(hip, new THREE.BoxGeometry(0.18, 0.08, 0.12), mat(0x8d8d90, 0.7), 0, -0.775, -0.155);
      g.add(hip);
      legs.push(hip);
    }
    [this.legL, this.legR] = legs;

    // торс — чёрная футболка с принтом на груди
    addTo(g, new THREE.BoxGeometry(0.5, 0.62, 0.27), shirt, 0, 1.16, 0);
    const print = new THREE.Mesh(
      new THREE.PlaneGeometry(0.2, 0.24),
      new THREE.MeshStandardMaterial({ map: this.makePrintTexture(), roughness: 0.9 })
    );
    print.position.set(0, 1.2, -0.137);
    print.rotation.y = Math.PI;
    g.add(print);

    // шнурок на шее
    const cord = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.011, 6, 16), mat(0x0c0c0c, 0.6));
    cord.position.set(0, 1.46, -0.02);
    cord.rotation.x = Math.PI / 2 - 0.3;
    g.add(cord);

    // руки: пивоты на плечах; предплечья с тату-текстурой (обе руки, как на фото)
    const inkMat = new THREE.MeshStandardMaterial({ map: this.makeTattooTexture(), roughness: 0.85 });
    const makeArm = (sx: number) => {
      const shoulder = new THREE.Group();
      shoulder.position.set(sx * 0.3, 1.42, 0);
      addTo(shoulder, new THREE.BoxGeometry(0.15, 0.2, 0.22), shirt, 0, -0.06, 0);
      addTo(shoulder, new THREE.CylinderGeometry(0.06, 0.055, 0.42, 8), inkMat, sx * 0.01, -0.37, 0);
      g.add(shoulder);
      return shoulder;
    };
    this.armL = makeArm(-1);
    this.armR = makeArm(1);
    addTo(this.armR, new THREE.BoxGeometry(0.07, 0.1, 0.72), mat(0x22252a, 0.4), 0, -0.34, -0.28);
    this.muzzleAnchor = new THREE.Object3D();
    this.muzzleAnchor.position.set(0, -0.34, -0.66);
    this.armR.add(this.muzzleAnchor);

    // голова: бокс с лицом-текстурой (перед -z), волосы сверху и на затылке
    const faceMat = new THREE.MeshStandardMaterial({ map: this.makeFaceTexture(), roughness: 0.85 });
    addTo(g, new THREE.CylinderGeometry(0.07, 0.08, 0.1, 8), skin, 0, 1.5, 0);
    addTo(
      g, new THREE.BoxGeometry(0.26, 0.3, 0.24),
      [skin, skin, hairM, skin, hairM, faceMat],
      0, 1.66, 0
    );
    addTo(g, new THREE.BoxGeometry(0.27, 0.1, 0.25), hairM, 0, 1.82, 0.01);
    addTo(g, new THREE.BoxGeometry(0.24, 0.09, 0.05), mat(0x6b4a33, 0.95), 0, 1.54, -0.13);
    return g;
  }

  /** Лицо: борода с усами, серо-голубые глаза, чёлка — рисуем на canvas. */
  private makeFaceTexture(): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const x = c.getContext('2d')!;
    x.fillStyle = '#d9a886';
    x.fillRect(0, 0, 128, 128);
    // чёлка и виски (короткая стрижка с фейдом)
    x.fillStyle = '#46331f';
    x.fillRect(0, 0, 128, 18);
    x.fillRect(0, 18, 9, 46);
    x.fillRect(119, 18, 9, 46);
    // брови
    x.fillStyle = '#4a3826';
    x.fillRect(28, 40, 26, 6);
    x.fillRect(74, 40, 26, 6);
    // глаза
    x.fillStyle = '#f2ede6';
    x.fillRect(32, 52, 20, 10);
    x.fillRect(76, 52, 20, 10);
    x.fillStyle = '#6c8193';
    x.fillRect(38, 52, 9, 10);
    x.fillRect(82, 52, 9, 10);
    x.fillStyle = '#1b1b1b';
    x.fillRect(41, 55, 4, 5);
    x.fillRect(85, 55, 4, 5);
    // нос — лёгкая тень
    x.fillStyle = 'rgba(90,55,30,0.25)';
    x.fillRect(60, 58, 8, 22);
    // борода с усами и бакенбардами
    x.fillStyle = '#6b4a33';
    x.fillRect(6, 86, 116, 42);
    x.fillRect(0, 64, 11, 30);
    x.fillRect(117, 64, 11, 30);
    // рот
    x.fillStyle = '#4e3323';
    x.fillRect(52, 98, 24, 5);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.magFilter = THREE.NearestFilter;
    return tex;
  }

  /** Тату-рукав: плотные тёмно-синие узоры по коже (как на карточке). */
  private makeTattooTexture(): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const x = c.getContext('2d')!;
    x.fillStyle = '#cfa07e';
    x.fillRect(0, 0, 128, 128);
    // дуги и линии — «листья»-узоры
    x.strokeStyle = 'rgba(38,52,72,0.9)';
    for (let i = 0; i < 26; i++) {
      x.lineWidth = 2 + Math.random() * 2.5;
      x.beginPath();
      x.arc(Math.random() * 128, Math.random() * 128, 5 + Math.random() * 16, 0, 1 + Math.random() * 4.5);
      x.stroke();
    }
    // пара сплошных элементов
    x.fillStyle = 'rgba(38,52,72,0.75)';
    for (let i = 0; i < 6; i++) {
      x.beginPath();
      x.ellipse(
        Math.random() * 128, Math.random() * 128,
        3 + Math.random() * 6, 8 + Math.random() * 14,
        Math.random() * Math.PI, 0, Math.PI * 2
      );
      x.fill();
    }
    // поперечные линии-браслеты
    x.strokeStyle = 'rgba(38,52,72,0.85)';
    x.lineWidth = 3;
    x.beginPath(); x.moveTo(0, 30); x.lineTo(128, 24); x.stroke();
    x.beginPath(); x.moveTo(0, 92); x.lineTo(128, 98); x.stroke();
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  /** Принт на футболке (по карточке: тёмный прямоугольник, «планета», фигуры). */
  private makePrintTexture(): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const x = c.getContext('2d')!;
    x.fillStyle = '#17181c';
    x.fillRect(0, 0, 64, 64);
    x.fillStyle = '#2a2d33';
    x.fillRect(10, 6, 44, 52);
    x.fillStyle = '#e8e8e8';
    x.beginPath();
    x.arc(32, 16, 3, 0, Math.PI * 2);
    x.fill();
    x.fillStyle = 'rgba(230,230,230,0.7)';
    x.fillRect(20, 28, 24, 2);
    x.fillStyle = '#dcdcdc';
    x.fillRect(26, 40, 3, 12);
    x.fillRect(35, 40, 3, 12);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.magFilter = THREE.NearestFilter;
    return tex;
  }

  muzzleWorld(out: THREE.Vector3): THREE.Vector3 {
    return this.muzzleAnchor.getWorldPosition(out);
  }

  /** Рот в мире и куда смотрит лицо (горизонтально) — для пара изо рта. */
  mouthWorld(out: THREE.Vector3, fwd: THREE.Vector3): THREE.Vector3 {
    const yaw = this.mesh.rotation.y;
    fwd.set(-Math.sin(yaw), 0, -Math.cos(yaw));
    if (this.headBone) this.headBone.getWorldPosition(out);
    else out.set(this.position.x, this.position.y + P.height - 0.12, this.position.z);
    return out.addScaledVector(fwd, 0.1);
  }

  update(dt: number, reloading = false): void {
    // движение относительно направления камеры
    _dir.set(0, 0, 0);
    if (this.input.isDown('KeyW')) _dir.z -= 1;
    if (this.input.isDown('KeyS')) _dir.z += 1;
    if (this.input.isDown('KeyA')) _dir.x -= 1;
    if (this.input.isDown('KeyD')) _dir.x += 1;
    _dir.x += this.input.touchMove.x;
    _dir.z += this.input.touchMove.z;
    const moveSq = _dir.lengthSq();
    if (moveSq > 1) _dir.normalize();
    if (moveSq > 1e-4) _dir.applyAxisAngle(_up, this.camera.yaw);
    else _dir.set(0, 0, 0);

    const aiming = this.camera.isAiming;
    let speed = aiming ? P.aimSpeed : (this.input.isDown('ShiftLeft') ? P.sprintSpeed : P.speed);
    if (this.level.isInWater(this.position.x, this.position.z)) speed *= P.waterSlow;
    speed *= this.moveMul;
    this.speedNow = Math.sqrt(_dir.x * _dir.x + _dir.z * _dir.z) * speed;
    this.gunKick *= Math.exp(-9 * dt);

    this.position.x += _dir.x * speed * dt;
    this.position.z += _dir.z * speed * dt;
    const vault = this.level.vaultHeight(this.position);
    if (vault > this.position.y && this.vy <= 0) this.position.y = vault;
    this.level.resolveCapsule(this.position, P.radius, P.height);

    // прыжок и гравитация
    if (this.input.wasPressed('Space') && this.grounded) {
      this.vy = P.jumpSpeed;
      this.grounded = false;
    }
    // На земле высоту следующей ступени сравниваем с предыдущей опорой.
    // При 20 кадрах/с гравитация иначе отнимает 5 см от допустимого шага.
    const support = this.position.y;
    this.vy -= P.gravity * dt;
    this.position.y += this.vy * dt;
    let gh = this.level.groundHeightAt(this.position.x, this.position.z, this.grounded ? support : this.position.y);
    const sill = this.level.vaultHeight(this.position);
    if (sill > this.position.y) gh = Math.max(gh,sill);
    if (this.position.y <= gh && this.vy <= 0) {
      this.position.y = gh;
      this.vy = 0;
      this.grounded = true;
    } else if (this.grounded && this.vy <= 0 && this.position.y - gh < 0.35) {
      // вниз по пандусу и со ступеней — прилипаем к земле, а не «прыгаем» с каждого шага
      this.position.y = gh;
      this.vy = 0;
    } else if (this.position.y > gh + 0.02) {
      this.grounded = false;
    }

    // регенерация после паузы без урона
    this.sinceDamage += dt;
    if (!this.online && this.sinceDamage > P.regenDelay && !this.health.isDead) {
      this.health.heal(P.regenRate * dt);
    }

    // процедурная анимация шага и рук (фолбэк; также двигает невидимый якорь дула)
    const inputMove = _dir.lengthSq() > 0;
    const moving = inputMove && this.grounded;
    if (moving) this.walkPhase += dt * speed * 2.1;
    const swing = moving ? Math.sin(this.walkPhase) * 0.55 : 0;
    const k = 1 - Math.exp(-14 * dt);
    this.legL.rotation.x += (swing - this.legL.rotation.x) * k;
    this.legR.rotation.x += (-swing - this.legR.rotation.x) * k;
    this.armL.rotation.x += (-swing * 0.5 - this.armL.rotation.x) * k;
    // правая рука с винтовкой: в прицеле ствол следует за взглядом
    const armRTarget = aiming
      ? THREE.MathUtils.clamp(this.camera.pitch, -0.8, 0.8)
      : swing * 0.15 - 0.05;
    this.armR.rotation.x += (armRTarget - this.armR.rotation.x) * k;

    // машина состояний Mixamo-анимаций
    if (this.model && this.mixer) {
      let target: string;
      if (!this.grounded) target = 'jump';
      else if (reloading) target = 'rifle_reload';
      else if (inputMove) target = speed > P.speed + 0.5 ? 'rifle_run' : 'rifle_walk';
      else target = 'rifle_idle';
      // короткий выстрел не перебиваем idle-ом — вернёмся по finished
      if (!(this.currentAction === 'rifle_fire' && target === 'rifle_idle')) {
        this.play(target, 0.22, target === 'jump');
      }
      this.mixer.update(dt);
    }

    this.mesh.position.copy(this.position);
    this.mesh.rotation.y = this.camera.yaw;
    this.updateProps(dt);
  }

  /** Падение при смерти (вызывается из состояния gameover). */
  updateDeath(dt: number): void {
    this.deathT += dt;
    if (this.model && this.mixer) {
      if (!this.deathPlayed) {
        this.deathPlayed = true;
        const action = this.actions.get('death');
        if (action) {
          const prev = this.actions.get(this.currentAction) ?? this.finishedAction ?? undefined;
          this.finishedAction = null;
          action.reset().setLoop(THREE.LoopOnce, 1);
          action.clampWhenFinished = true;
          action.play();
          if (prev && prev !== action) prev.crossFadeTo(action, 0.15, false);
          this.currentAction = 'death';
        }
      }
      this.mixer.update(dt);
      this.updateProps(dt, true);
    } else {
      this.mesh.rotation.x = -Math.min(this.deathT / 0.6, 1) * 1.45;
    }
  }

  /** Тик анимации вне геймплея (меню/пауза), чтобы модель не застывала в T-позе. */
  remotePose(dt: number, moving: boolean): void {
    this.mesh.position.copy(this.position);
    if (this.mixer) this.play(moving ? 'rifle_run' : 'rifle_idle', .17);
    this.tickIdle(dt);
  }

  tickIdle(dt: number): void {
    this.mixer?.update(dt);
    this.updateProps(dt);
  }

  reset(): void {
    this.position.set(-10, 0, -16);
    this.vy = 0;
    this.grounded = true;
    this.sinceDamage = 999;
    this.walkPhase = 0;
    this.deathT = 0;
    this.deathPlayed = false;
    this.aimPitch = 0;
    this.gripWeight = 1;
    this.mesh.rotation.x = 0;
    if (this.mixer) {
      this.mixer.stopAllAction();
      this.currentAction = '';
      this.finishedAction = null;
      this.play('rifle_idle');
    }
    this.health.reset();
  }
}
