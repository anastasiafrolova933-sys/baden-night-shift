import * as THREE from 'three';
import { clone as skeletonClone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { CONFIG } from '../core/config';
import { Health } from '../systems/Health';
import { events } from '../core/EventBus';
import type { CharacterAsset } from '../core/ModelLoader';
import type { Vehicle } from '../systems/Vehicle';
import type { Level } from '../world/Level';
import type { FlowField } from '../world/FlowField';
import { MAIN_ONLY_LAYER } from '../world/layers';
import { KINDS, dressZombie, pickKind, type KindSpec, type ZombieKind } from './ZombieKinds';

const Z = CONFIG.zombie;

/** Тело лежит столько секунд от смерти, потом за DECAY_TIME уходит под землю и тает. */
const BODY_TIME = 10;
const DECAY_TIME = 2.4;
/** Тело в бассейне: насколько ниже зеркала воды держится (лежит у поверхности). */
const FLOAT_DEPTH = 0.22;
/**
 * Вброд (с 07.12.2026): в чаше зомби бредут по пояс — ноги на WADE роста под зеркалом
 * (раньше уходили, как плывущий герой, на 1,25 м — из воды торчала одна голова). Рост — в
 * T-позе; шаг и бросок у зомби сутулые, таз в них на ~0,44 роста — вода на ладонь выше
 * таза. Глубже WADE_DEEP — уже вброд: не бегут, шагают реже; бурун, брызги и круги
 * рисует Wading.ts.
 */
const WADE = 0.5;
const WADE_DEEP = 0.3;

const _dir = new THREE.Vector3();
const _flowDir = new THREE.Vector3();
const _flat = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);
const _v = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _m = new THREE.Matrix4();
const _pq = new THREE.Quaternion();
const _qa = new THREE.Quaternion();
const _qb = new THREE.Quaternion();

const wrapAngle = (a: number): number => Math.atan2(Math.sin(a), Math.cos(a));

/** Повернуть кость вокруг мировой оси поверх кадра анимации (микшер каждый кадр ставит позу заново). */
function rotateBoneWorld(bone: THREE.Object3D, axis: THREE.Vector3, angle: number): void {
  const parent = bone.parent;
  if (!parent) return;
  parent.getWorldQuaternion(_pq);
  _qa.setFromAxisAngle(axis, angle);
  _qb.copy(_pq).invert().multiply(_qa).multiply(_pq);
  bone.quaternion.premultiply(_qb);
}

/** Лужа крови: неровное пятно из нескольких кругов, «мокрый» блеск. */
function makePoolMaterial(): THREE.MeshStandardMaterial {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d')!;
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 10; i++) {
    const cx = 64 + (rnd() - 0.5) * 48;
    const cy = 64 + (rnd() - 0.5) * 48;
    const r = 12 + rnd() * 24;
    const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, 'rgba(255,255,255,0.95)');
    g.addColorStop(0.75, 'rgba(255,255,255,0.8)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g;
    x.beginPath();
    x.arc(cx, cy, r, 0, Math.PI * 2);
    x.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshStandardMaterial({
    map: tex, color: 0x5a0a08, roughness: 0.2, metalness: 0,
    transparent: true, depthWrite: false,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  });
}

type State = 'spawn' | 'chase' | 'attack' | 'dead';

// Зомби: конечный автомат spawn → chase → attack → dead.
// Преследование — прямое (для открытой арены достаточно), с расталкиванием соседей,
// чтобы толпа не слипалась. NavMesh подключим на этапе сложной геометрии.
// Внешность — обобщённые «гости терм» трёх типажей (халат / пловец с кругом /
// после парной), разной комплекции. Никого конкретного не изображают.
// Типаж задаёт и характер (с 06.12.2026, ZombieKinds.ts): пловец быстрый и хлипкий,
// «после парной» медленный, крепкий, бьёт больнее и парит.
export class Zombie {
  /** Общая Mixamo-модель зомби (грузится один раз, экземпляры клонируются). */
  static asset: CharacterAsset | null = null;
  /** Модель ещё качается (после героя): первую волну придерживают, чтобы не вышли «болванки». */
  static loading = false;
  /**
   * Куда падает тело в клипе смерти (смещение таза, оси группы зомби; −z — вперёд).
   * Считается один раз по ассету; null — падает на месте.
   */
  private static fallDir: THREE.Vector3 | null | undefined;
  /** Общие невидимые фигуры хитбоксов (масштабируются под кость) и лужа крови. */
  private static readonly hitCyl = new THREE.CylinderGeometry(1, 1, 1, 6);
  private static readonly hitBall = new THREE.SphereGeometry(1, 8, 6);
  private static readonly hitMat = new THREE.MeshBasicMaterial();
  private static readonly poolGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  private static poolMat: THREE.MeshStandardMaterial | null = null;

  readonly health: Health;
  readonly mesh = new THREE.Group();
  readonly hitMeshes: THREE.Mesh[] = [];
  readonly position: THREE.Vector3;
  /** Типаж: в халате / пловец с кругом / после парной. */
  readonly kind: ZombieKind;
  /** Высота голоса (множитель частот стона): у каждого своя. */
  readonly voice: number;
  private readonly spec: KindSpec;
  expired = false; // труп готов к удалению

  private state: State = 'spawn';
  private t = 0; // время в текущем состоянии
  private arms: THREE.Mesh[] = [];
  private wobble = Math.random() * Math.PI * 2;
  private speed: number;
  private scaleK: number;
  /** На сколько ноги уходят под зеркало в чаше (по пояс — WADE роста), м. */
  private readonly wade: number;
  /** Множитель скорости в воде в этом кадре (1 — на суше). */
  private waterK = 1;
  /**
   * Куда идти (с 07.12.2026): 1 — к игроку по прямой (дойдёт, не упираясь), 2 — к дальней
   * видимой точке маршрута navPt (FlowField.lookahead), 0 — по полю. Пересчёт раз в ~0,3 с,
   * раньше — если дошёл до точки или игрок сместился от того места, где его видели.
   */
  private navMode = 0;
  private navT = Math.random() * 0.3;
  private readonly navPt = new THREE.Vector3();
  private attackDidHit = false;
  private attackingCar = false;

  private model: THREE.Group | null = null;
  private mixer: THREE.AnimationMixer | null = null;
  private actions = new Map<string, THREE.AnimationAction>();
  private currentAction = '';
  private spawnDur = 0.9;
  private deathDur = 2.2;

  // реакция на попадания (с 05.12.2026)
  /** Толчок пулей, м/с (затухает); и после смерти тащит тело по ходу выстрела. */
  private readonly knockVel = new THREE.Vector3();
  get contactRadius(): number { return Z.radius*this.scaleK; }

  struckByCar(direction:THREE.Vector3, speed:number) {
    if(this.isDead) return;
    this.takeHit(Math.round(speed*speed*1.9),direction,this.position,false,Math.min(11,speed*1.6));
    if(this.isDead) return;
    this.stagger=Math.min(.82,.18+speed*.081);
    this.state='chase';
    this.t=0;
    this.attackDidHit=false;
    this.knockVel.copy(direction).multiplyScalar(Math.min(9,speed*1.62));
  }

  /** Наклон корпуса от попадания 0…1 и мировая ось наклона (корпус уходит по ходу пули). */
  private flinch = 0;
  private readonly flinchAxis = new THREE.Vector3(1, 0, 0);
  /** Голову откидывает при попадании в голову. */
  private headSnap = 0;
  private readonly headAxis = new THREE.Vector3(1, 0, 0);
  private spineBone: THREE.Bone | null = null;
  private headBone: THREE.Bone | null = null;
  private hipsBone: THREE.Bone | null = null;
  /** Последняя пуля: направление (горизонталь) и сила — по ним падает тело. */
  private readonly lastHitDir = new THREE.Vector3(0, 0, 1);
  private lastKnock = 0;
  private stagger = 0;
  private deathYaw0 = 0;
  private deathTurn = 0;
  /** Тело: высота в воде, дрейф по бассейну, распад (−1 — ещё лежит), лужа крови. */
  private floatY = 0;
  private readonly drift = new THREE.Vector3();
  private decayT = -1;
  private fadeReady = false;
  private pool: THREE.Mesh | null = null;
  private poolT = 0;
  private poolR = 1;

  constructor(
    spawnAt: THREE.Vector3, wave: number, private level: Level, private flow: FlowField,
    kind: ZombieKind = pickKind(wave)
  ) {
    this.position = spawnAt.clone();
    this.kind = kind;
    const K = (this.spec = KINDS[kind]);
    this.voice = K.pitch * (0.94 + Math.random() * 0.12);
    this.speed = (Z.baseSpeedMin + Math.random() * (Z.baseSpeedMax - Z.baseSpeedMin) + wave * Z.speedPerWave) * K.speedMul;
    this.scaleK = K.scale[0] + Math.random() * (K.scale[1] - K.scale[0]);
    this.wade = WADE * 1.62 * this.scaleK;
    this.health = new Health(Math.round((Z.baseHp + wave * Z.hpPerWave) * K.hpMul));
    this.buildMesh();
    if (Zombie.asset) this.attachModel(Zombie.asset);
    this.level.resolveCapsule(this.position, Z.radius, 1.7);
    this.position.y = this.level.groundHeightAt(this.position.x, this.position.z, this.position.y);
    this.mesh.position.set(this.position.x, this.position.y + (this.model ? 0 : -1.6), this.position.z);
    this.health.onDeath(() => this.onDeath());
  }

  /** Смерть: тело развернётся, чтобы упасть по ходу пули, и проедет по инерции. */
  private onDeath(): void {
    this.state = 'dead';
    this.t = 0;
    this.deathYaw0 = this.mesh.rotation.y;
    // клип смерти падает в fallDir (у low-poly — вперёд): довернуть падение к пуле, не больше ±75°
    const f = this.model ? Zombie.fallDir : _v.set(0, 0, -1);
    this.deathTurn = 0;
    if (f) {
      const want = Math.atan2(this.lastHitDir.x, this.lastHitDir.z);
      const has = this.deathYaw0 + Math.atan2(f.x, f.z);
      this.deathTurn = THREE.MathUtils.clamp(wrapAngle(want - has), -1.3, 1.3);
    }
    this.knockVel.addScaledVector(this.lastHitDir, 0.6 + this.lastKnock * 0.5);
    this.floatY = this.position.y;
    const a = Math.random() * Math.PI * 2;
    const sp = 0.06 + Math.random() * 0.08;
    this.drift.set(Math.cos(a) * sp, 0, Math.sin(a) * sp);
  }

  /** Время с момента смерти (0 — жив). */
  get deadTime(): number { return this.state === 'dead' ? this.t : 0; }
  /** Тело уже уходит (распад начался). */
  get decaying(): boolean { return this.decayT >= 0; }
  /** Начать распад раньше срока (тел больше лимита). */
  startDecay(): void {
    if (this.state === 'dead' && this.decayT < 0) this.decayT = 0;
  }

  /** Mixamo-модель поверх low-poly; невидимые примитивы остаются хитбоксами. */
  private attachModel(asset: CharacterAsset): void {
    for (const child of [...this.mesh.children]) child.visible = false;
    const model = skeletonClone(asset.scene) as THREE.Group;
    // авто-масштаб по фактической высоте + личный разброс комплекции
    const size = new THREE.Box3().setFromObject(model).getSize(new THREE.Vector3());
    model.scale.setScalar(size.y > 0 ? (1.62 * this.scaleK) / size.y : 0.01);
    model.rotation.y = Math.PI;
    this.mesh.add(model);
    this.model = model;
    this.mixer = new THREE.AnimationMixer(model);
    for (const [name, clip] of asset.clips) this.actions.set(name, this.mixer.clipAction(clip));
    this.spawnDur = asset.clips.get('z_spawn')?.duration ?? 0.9;
    this.deathDur = asset.clips.get('z_death')?.duration ?? 2.2;
    model.userData.sharedGeometry = true; // геометрия общая с ассетом — не освобождать
    if (Zombie.fallDir === undefined) Zombie.fallDir = this.measureFall(model, asset.clips.get('z_death'));
    this.buildBoneHitboxes(model);

    // вариативность: каждому экземпляру — свой оттенок (клонируем материалы,
    // иначе перекрасим всех разом через общий ассет)
    const hueShift = (Math.random() - 0.5) * 0.1;
    const lightShift = (Math.random() - 0.5) * 0.2;
    model.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      const cloned = mats.map((m) => {
        const c = m.clone() as THREE.MeshPhongMaterial;
        c.color.offsetHSL(hueShift, 0, lightShift);
        return c;
      });
      mesh.material = Array.isArray(mesh.material) ? cloned : cloned[0];
    });
    dressZombie(model, asset, this.kind);
    // темп шага по скорости и росту: медленный — шагает реже, ноги меньше скользят
    // (клипы рассчитаны примерно на 2,0 м/с шагом и 2,9 м/с бегом)
    const walk = this.actions.get('z_walk');
    const run = this.actions.get('z_run');
    if (walk) walk.timeScale = this.walkPace(1);
    if (run) run.timeScale = THREE.MathUtils.clamp(this.speed / (2.9 * this.scaleK), 0.8, 1.3);
  }

  /** Темп клипа шага; k — множитель скорости в воде (вброд шагает ещё реже). */
  private walkPace(k: number): number {
    return THREE.MathUtils.clamp((this.speed * k) / (2.0 * this.scaleK), k < 1 ? 0.45 : 0.6, 1.3);
  }

  /** Насколько ноги ниже зеркала воды, м (0 — не в чаше или мёртв): бурун и брызги (Wading.ts). */
  get wadeDepth(): number {
    if (this.state === 'dead') return 0;
    const s = this.level.waterYAt(this.position.x, this.position.z) - this.position.y;
    return s > 0.02 && this.level.swimFloorAt(this.position.x, this.position.z) !== null ? s : 0;
  }

  /** Комплекция (множитель роста и ширины): бурун вокруг пояса — по ней. */
  get bodyScale(): number { return this.scaleK; }

  /** Высота уровня точки (для «игрок на другом уровне»): в чаше под водой — зеркало воды. */
  private levelY(p: THREE.Vector3): number {
    const wy = this.level.waterYAt(p.x, p.z);
    return p.y < wy && this.level.swimFloorAt(p.x, p.z) !== null ? wy : p.y;
  }

  /** Пересчитать, куда идти (navMode, navPt): по таймеру, у точки маршрута, или игрок ушёл. */
  private navigate(dt: number, playerPos: THREE.Vector3, otherLevel: boolean): void {
    const p = this.position;
    this.navT -= dt;
    const due = this.navT <= 0
      || (this.navMode === 2 && Math.hypot(this.navPt.x - p.x, this.navPt.z - p.z) < 0.7)
      || (this.navMode === 1 && Math.hypot(this.navPt.x - playerPos.x, this.navPt.z - playerPos.z) > 1.2);
    if (!due) return;
    this.navT = 0.25 + Math.random() * 0.1;
    if (!otherLevel && this.flow.straight(p.x, p.z, p.y, playerPos.x, playerPos.z, this.levelY(playerPos))) {
      this.navMode = 1;
      this.navPt.copy(playerPos);
    } else {
      this.navMode = this.flow.lookahead(p.x, p.z, p.y, this.navPt) ? 2 : 0;
    }
  }

  /** Где голова (мир): у модели — кость (и в клипе смерти), у запасной фигуры — по росту. */
  headWorld(out: THREE.Vector3): THREE.Vector3 {
    if (this.headBone) return this.headBone.getWorldPosition(out);
    return out.set(this.position.x, this.position.y + 1.6 * this.scaleK, this.position.z);
  }

  private play(name: string, fade = 0.2, once = false): void {
    if (!this.mixer || this.currentAction === name) return;
    const action = this.actions.get(name);
    if (!action) return;
    const prev = this.actions.get(this.currentAction);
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

  get isDead(): boolean { return this.state === 'dead'; }

  /** Бежит, бьёт или распарен после парной — дышит чаще (пар изо рта). */
  get panting(): boolean { return this.state === 'attack' || this.speed > 2.4 || this.kind === 'steamed'; }

  /** Скорость шага, м/с: идёт к игроку — своя, стоит или бьёт — 0 (клубы пара её подхватывают). */
  get pace(): number { return this.state === 'chase' && this.stagger<=0 ? this.speed * (1 - 0.75 * this.flinch) * this.waterK : 0; }

  /** Пар от тела 0…1 (после парной), пока жив и уже поднялся. */
  get steam(): number { return this.state === 'chase' || this.state === 'attack' ? this.spec.steam : 0; }

  /** Скорость перемещения (по направлению взгляда), м/с — для клубов пара. */
  moveVel(out: THREE.Vector3): THREE.Vector3 {
    const yaw = this.mesh.rotation.y;
    return out.set(-Math.sin(yaw), 0, -Math.cos(yaw)).multiplyScalar(this.pace);
  }

  /**
   * Рот в мире и куда смотрит лицо (горизонтально) — для пара изо рта. false — не дышит:
   * ещё поднимается с земли или мёртв.
   */
  mouthWorld(out: THREE.Vector3, fwd: THREE.Vector3): boolean {
    if (this.state === 'spawn' || this.state === 'dead') return false;
    const yaw = this.mesh.rotation.y;
    fwd.set(-Math.sin(yaw), 0, -Math.cos(yaw));
    if (this.headBone) this.headBone.getWorldPosition(out);
    else out.set(this.position.x, this.position.y + 1.6 * this.scaleK - 0.05, this.position.z);
    out.addScaledVector(fwd, 0.1 * this.scaleK);
    return true;
  }

  /**
   * Попадание пули: dmg — уже с множителем головы и падением по дистанции, dir — куда
   * летела пуля, at — точка, head — в голову, knock — толчок, м/с. Зомби отбрасывает
   * по ходу пули, корпус вздрагивает и прогибается, голову откидывает; сильный удар
   * (дробовик, снайперская) сбивает замах.
   */
  takeHit(dmg: number, dir: THREE.Vector3, _at: THREE.Vector3, head: boolean, knock: number): void {
    if (this.isDead) return;
    _flat.set(dir.x, 0, dir.z);
    if (_flat.lengthSq() < 1e-6) _flat.set(0, 0, 1);
    _flat.normalize();
    this.lastHitDir.copy(_flat);
    this.lastKnock = knock;
    this.knockVel.addScaledVector(_flat, knock);
    const kv = this.knockVel.length();
    if (kv > 5) this.knockVel.multiplyScalar(5 / kv);
    // ось наклона ⟂ пуле: при положительном угле верх корпуса уходит по ходу пули
    this.flinchAxis.set(_flat.z, 0, -_flat.x);
    this.flinch = Math.min(1, this.flinch + 0.25 + Math.min(0.6, dmg / this.health.max));
    if (head) {
      this.headAxis.copy(this.flinchAxis);
      this.headSnap = Math.min(1, this.headSnap + 0.9);
    }
    if (this.state === 'attack' && knock >= 2) {
      this.state = 'chase';
      this.t = 0;
      this.attackDidHit = false;
    }
    this.health.damage(dmg);
  }

  /**
   * Рассвет (с 07.12.2026, конец смены): валится с ног без попадания — навзничь от зари
   * (away — куда падать, по горизонтали).
   */
  collapse(away: THREE.Vector3): void {
    if (this.isDead) return;
    this.lastHitDir.set(away.x, 0, away.z);
    if (this.lastHitDir.lengthSq() < 1e-6) this.lastHitDir.set(0, 0, 1);
    this.lastHitDir.normalize();
    this.lastKnock = 0;
    this.health.damage(this.health.current);
  }

  /** Наклон корпуса и откинутая голова — поверх кадра анимации; затухают. */
  private applyPoseOffsets(dt: number): void {
    this.flinch *= Math.exp(-6 * dt);
    this.headSnap *= Math.exp(-4.5 * dt);
    if (this.flinch > 0.01 && this.spineBone) rotateBoneWorld(this.spineBone, this.flinchAxis, this.flinch * 0.42);
    if (this.headSnap > 0.01 && this.headBone) rotateBoneWorld(this.headBone, this.headAxis, this.headSnap * 0.75);
  }

  /** Толчок пулей у живого: сдвиг с затуханием, не сквозь стены, по земле. */
  private applyKnock(dt: number): void {
    if (this.knockVel.lengthSq() < 1e-4) return;
    this.position.addScaledVector(this.knockVel, dt);
    this.knockVel.multiplyScalar(Math.exp(-7 * dt));
    this.level.resolveCapsule(this.position, Z.radius * this.scaleK, 1.7);
    const gh = this.level.groundHeightAt(this.position.x, this.position.z, this.position.y, this.wade);
    this.position.y = gh >= this.position.y ? gh : Math.max(gh, this.position.y - 7 * dt);
  }

  /**
   * Куда падает тело в клипе смерти: смещение таза от первого кадра к последнему,
   * в осях группы зомби. Меньше 12 см — «на месте» (null).
   */
  private measureFall(model: THREE.Group, clip: THREE.AnimationClip | undefined): THREE.Vector3 | null {
    const track = clip?.tracks.find((t) => t.name.endsWith('Hips.position'));
    if (!track || track.values.length < 6) return null;
    // настоящий таз — кость с наибольшей высотой (в FBX Mixamo бывают дубли)
    const cands: THREE.Object3D[] = [];
    model.traverse((o) => { if (o.name === 'mixamorigHips') cands.push(o); });
    cands.sort((a, b) => Math.abs(b.position.y) - Math.abs(a.position.y));
    const hips = cands[0];
    if (!hips?.parent) return null;
    this.mesh.updateMatrixWorld(true);
    _m.copy(this.mesh.matrixWorld).invert().multiply(hips.parent.matrixWorld);
    const v = track.values;
    const n = v.length;
    const a = new THREE.Vector3(v[0], v[1], v[2]).applyMatrix4(_m);
    const b = new THREE.Vector3(v[n - 3], v[n - 2], v[n - 1]).applyMatrix4(_m);
    const d = b.sub(a).setY(0);
    const len = d.length();
    console.info(`[zombie] клип смерти: таз смещается на ${len.toFixed(2)} м, курс ${(Math.atan2(d.x, d.z) * 180 / Math.PI).toFixed(0)}°`);
    return len < 0.12 ? null : d.normalize();
  }

  /**
   * Хитбоксы по костям модели (с 05.12.2026): голова — шар (userData.head), туловище,
   * шея, руки и ноги — цилиндры от кости к следующей; двигаются вместе с анимацией.
   * Прежние low-poly примитивы пули больше не ловят: толстая капсула «съедала» выстрелы
   * в голову. Не нашлись кости — остаются примитивы (голова у них тоже помечена).
   */
  private buildBoneHitboxes(model: THREE.Group): void {
    const byName = new Map<string, THREE.Bone>();
    model.traverse((o) => {
      const sm = o as THREE.SkinnedMesh;
      if (!sm.isSkinnedMesh || !sm.skeleton) return;
      for (const b of sm.skeleton.bones) if (!byName.has(b.name)) byName.set(b.name, b);
    });
    const B = (n: string): THREE.Bone | null => byName.get(`mixamorig${n}`) ?? null;
    const head = B('Head');
    const neck = B('Neck');
    const hips = B('Hips');
    const spine1 = B('Spine1') ?? B('Spine');
    if (!head || !neck || !hips || !spine1) return;
    this.headBone = head;
    this.hipsBone = hips;
    this.spineBone = B('Spine') ?? spine1;
    this.mesh.updateMatrixWorld(true);
    const k = this.scaleK;
    const made: THREE.Mesh[] = [];
    const mk = (geo: THREE.BufferGeometry, bone: THREE.Bone): THREE.Mesh => {
      const m = new THREE.Mesh(geo, Zombie.hitMat);
      m.visible = false;
      m.userData.zombie = this;
      m.userData.shared = true;
      bone.add(m);
      made.push(m);
      return m;
    };
    // цилиндр от кости a к кости b (потомку), радиус r метров
    const seg = (a: THREE.Bone | null, b: THREE.Bone | null, r: number): void => {
      if (!a || !b) return;
      const ws = a.getWorldScale(_v).x || 1;
      const end = a.worldToLocal(b.getWorldPosition(_v2));
      const len = end.length();
      if (len < 1e-5) return;
      const m = mk(Zombie.hitCyl, a);
      m.scale.set((r * k) / ws, len, (r * k) / ws);
      m.position.copy(end).multiplyScalar(0.5);
      m.quaternion.setFromUnitVectors(_up, end.normalize());
    };
    seg(hips, spine1, 0.17);
    seg(spine1, neck, 0.19);
    seg(neck, head, 0.065);
    for (const side of ['Left', 'Right']) {
      seg(B(`${side}UpLeg`), B(`${side}Leg`), 0.09);
      seg(B(`${side}Leg`), B(`${side}Foot`), 0.065);
      seg(B(`${side}Arm`), B(`${side}ForeArm`), 0.06);
      seg(B(`${side}ForeArm`), B(`${side}Hand`), 0.05);
    }
    // голова: шар между костью головы и макушкой (или на 10 см выше шеи по оси шея→голова)
    const top = B('HeadTop_End');
    const hp = head.getWorldPosition(new THREE.Vector3());
    const center = top
      ? top.getWorldPosition(new THREE.Vector3()).add(hp).multiplyScalar(0.5)
      : hp.clone().add(hp.clone().sub(neck.getWorldPosition(new THREE.Vector3())).setLength(0.1));
    const hws = head.getWorldScale(_v).x || 1;
    const ball = mk(Zombie.hitBall, head);
    ball.position.copy(head.worldToLocal(center));
    ball.scale.setScalar((0.12 * k) / hws);
    ball.userData.head = true;
    // примитивы больше не мишень
    for (const m of this.hitMeshes) delete m.userData.zombie;
    this.hitMeshes.length = 0;
    this.hitMeshes.push(...made);
  }

  private buildMesh(): void {
    const s = this.scaleK;
    const h = 1.6 * s;  // рост
    const r = 0.5 * s;  // комплекция — гости терм в теле
    const steamed = this.kind === 'steamed';
    const hue = steamed ? 0.01 + Math.random() * 0.02 : 0.2 + Math.random() * 0.08;
    const skin = new THREE.MeshStandardMaterial({
      color: new THREE.Color().setHSL(hue, steamed ? 0.45 : 0.22, 0.52),
      roughness: 0.95,
    });
    const std = (color: number, rough = 0.9) => new THREE.MeshStandardMaterial({ color, roughness: rough });
    const add = (
      geo: THREE.BufferGeometry, mat: THREE.Material,
      x: number, y: number, z: number, hittable = false
    ): THREE.Mesh => {
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      this.mesh.add(mesh);
      if (hittable) {
        mesh.userData.zombie = this;
        this.hitMeshes.push(mesh);
      }
      return mesh;
    };

    // тело и живот
    add(new THREE.CapsuleGeometry(r, Math.max(h - 2 * r, 0.35), 5, 12), skin, 0, h / 2, 0, true);
    add(new THREE.SphereGeometry(r * 1.02, 10, 8), skin, 0, h * 0.48, -r * 0.3, true);

    // запасная фигура (модель не загрузилась) — тот же типаж, что и у модели
    const variant = this.kind === 'robe' ? 0 : this.kind === 'swimmer' ? 1 : 2;
    if (variant === 0) {
      // застиранный халат с поясом
      add(new THREE.BoxGeometry(r * 2.2, h * 0.6, r * 1.6), std(0xb3b0a8), 0, h * 0.6, r * 0.25);
      add(new THREE.BoxGeometry(r * 2.3, 0.09, r * 1.65), std(0x87837a), 0, h * 0.38, r * 0.25);
    } else if (variant === 1) {
      // пловец: надувной круг и плавки
      const ringColors = [0xff6b9d, 0xffa02e, 0x37c2a0];
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(r * 1.3, 0.15, 8, 18),
        std(ringColors[Math.floor(Math.random() * ringColors.length)], 0.6)
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = h * 0.5;
      ring.castShadow = true;
      this.mesh.add(ring);
      add(new THREE.BoxGeometry(r * 1.7, 0.24, r * 1.35), std(0x27456e), 0, h * 0.3, 0);
    } else {
      // после парной: полотенце на бёдрах и на плечах
      add(new THREE.BoxGeometry(r * 2.05, h * 0.26, r * 1.6), std(0xd8d5cf), 0, h * 0.42, 0);
      add(new THREE.BoxGeometry(r * 2.35, 0.13, r * 1.15), std(0xd8d5cf), 0, h * 0.88, 0);
    }

    // голова + аксессуар
    const headY = h + r * 0.18;
    add(new THREE.SphereGeometry(r * 0.55, 10, 8), skin, 0, headY, 0, true).userData.head = true;
    if (variant === 1) {
      const capColors = [0xd84a6a, 0x3a7ec2, 0xd8a02a];
      add(
        new THREE.SphereGeometry(r * 0.57, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2.2),
        std(capColors[Math.floor(Math.random() * capColors.length)], 0.6),
        0, headY + 0.01, 0
      );
    } else if (variant === 2) {
      add(new THREE.CylinderGeometry(r * 0.38, r * 0.52, 0.3, 10), std(0xd8d5cf), 0, headY + r * 0.42, 0);
    }

    // светящиеся глаза — видно в темноте
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0xff2211 });
    const eyeGeo = new THREE.SphereGeometry(0.045, 6, 6);
    for (const sx of [-1, 1]) {
      add(eyeGeo, eyeMat, sx * 0.1 * s, headY + 0.05, -r * 0.48);
    }

    // вытянутые вперёд руки и тапочки
    const armGeo = new THREE.BoxGeometry(0.12, 0.12, 0.6);
    for (const sx of [-1, 1]) {
      this.arms.push(add(armGeo, skin, sx * (r + 0.02), h * 0.68, -0.38));
      add(new THREE.BoxGeometry(0.16, 0.09, 0.3), std(0xe8e6e0, 0.7), sx * 0.16, 0.05, -0.05);
    }
  }

  update(dt: number, playerPos: THREE.Vector3, neighbors: Zombie[], playerAlive: boolean, vehicle?: Vehicle): void {
    this.t += dt;
    const dx = playerPos.x - this.position.x;
    const dz = playerPos.z - this.position.z;
    const dist = Math.hypot(dx, dz);
    // достаёт, если игрок примерно на его уровне (на улице, на террасе, в здании)
    // и между ними нет закрытой двери (сквозь створку не кусает — ломится в неё)
    const inCar = !!vehicle?.driving;
    const heightOk = Math.abs(playerPos.y - this.position.y) < Z.maxHitHeight
      && !(dist < (inCar ? 4 : Z.attackRange + 1) && this.level.doorBetween(this.position, playerPos));
    const canReach = heightOk && (inCar ? dist < 4 && vehicle.withinReach(this.position) : dist < Z.attackRange);

    if (this.state === 'spawn') {
      if (this.model && this.mixer) {
        // «stand up»: зомби поднимается с земли
        this.play('z_spawn', 0.05, true);
        this.mixer.update(dt);
        this.applyPoseOffsets(dt);
        this.mesh.position.set(this.position.x, this.position.y, this.position.z);
        if (this.t >= this.spawnDur - 0.15) {
          this.state = 'chase';
          this.t = 0;
        }
      } else {
        const k = Math.min(this.t / 0.9, 1);
        this.mesh.position.set(this.position.x, this.position.y - 1.6 * (1 - k), this.position.z);
        if (k >= 1) {
          this.state = 'chase';
          this.t = 0;
        }
      }
      this.faceTowards(dx, dz);
      return;
    }

    if (this.state === 'dead') {
      this.updateDead(dt);
      return;
    }
    this.applyKnock(dt);
    if(this.stagger>0) {
      this.stagger=Math.max(0,this.stagger-dt);
      if(this.model && this.mixer) {
        this.play('z_idle',.11);
        this.mixer.update(dt);
        this.applyPoseOffsets(dt);
      }
      this.mesh.rotation.x=-Math.min(.57,this.stagger*1.4);
      this.mesh.position.copy(this.position);
      return;
    }

    if (this.state === 'chase') {
      this.mesh.rotation.x = 0;
      if (playerAlive) {
        const inv = dist > 1e-3 ? 1 / dist : 0;
        _dir.set(dx * inv, 0, dz * inv);
        // Маршрут (с 07.12.2026): игрок виден по прямой, и путь до него ровный — прямо к нему;
        // иначе — к самой дальней точке пути, до которой видно (поле направлений огибает
        // здание, заходит в двери, поднимается по лестнице; срезка выпрямляет его ступеньки).
        // Не нашлось ни того, ни другого (прижало к стене) — по полю, как раньше: с примесью
        // прямого вектора, а к игроку на другом уровне — только по полю (прямая тяга вдавливала
        // в угол лестничного марша). Вплотную на одном уровне — напрямую.
        // Вода — не уровень: бредущий и плывущий — «на зеркале» (иначе зомби в бассейне шёл
        // к герою на бортике только по полю — а у него перекос к диагоналям, брели под 45°)
        const otherLevel = Math.abs(this.levelY(playerPos) - this.levelY(this.position)) > 0.5;
        if (dist > 2.2 || otherLevel) {
          this.navigate(dt, playerPos, otherLevel);
          if (this.navMode === 2) {
            _dir.set(this.navPt.x - this.position.x, 0, this.navPt.z - this.position.z);
            if (_dir.lengthSq() > 1e-6) _dir.normalize();
            else _dir.set(dx * inv, 0, dz * inv);
          } else if (this.navMode === 0) {
            const fd = this.flow.direction(this.position.x, this.position.z, this.position.y, _flowDir);
            if (fd) {
              if (otherLevel) _dir.copy(fd);
              else _dir.multiplyScalar(0.3).addScaledVector(fd, 0.7).normalize();
            }
          }
        }
        // узкая дверь (сауна) рядом, и путь к игроку — сквозь неё: на ось проёма,
        // иначе толпа застревает на косяках
        if (this.flow.steerThrough(this.position.x, this.position.z, this.position.y, _flowDir)) _dir.copy(_flowDir);
        // расталкивание соседей
        for (const n of neighbors) {
          if (n === this || n.isDead) continue;
          const sx = this.position.x - n.position.x;
          const sz = this.position.z - n.position.z;
          const d2 = sx * sx + sz * sz;
          if (d2 < 0.81 && d2 > 1e-6) {
            const d = Math.sqrt(d2);
            const push = (0.9 - d) / 0.9;
            _dir.x += (sx / d) * push * 1.2;
            _dir.z += (sz / d) * push * 1.2;
          }
        }
        _dir.normalize();
        // попадание сбивает шаг: пока корпус откинут — почти стоит; в воде — тем медленнее,
        // чем глубже (по колено почти как по суше, по пояс — waterMul типажа)
        const sub = this.wadeDepth;
        this.waterK = sub > 0 ? 1 - (1 - this.spec.waterMul) * Math.min(sub / this.wade, 1) : 1;
        const speed = this.speed * (1 - 0.75 * this.flinch) * this.waterK;
        this.position.x += _dir.x * speed * dt;
        this.position.z += _dir.z * speed * dt;

        // не заходим внутрь игрока
        const nd = Math.hypot(playerPos.x - this.position.x, playerPos.z - this.position.z);
        if (nd < 0.85 && nd > 1e-4) {
          const k = 0.85 / nd;
          this.position.x = playerPos.x - (playerPos.x - this.position.x) * k;
          this.position.z = playerPos.z - (playerPos.z - this.position.z) * k;
        }
        this.level.resolveCapsule(this.position, Z.radius * this.scaleK, 1.7);
        // высота: ступени до 0,3 м — шагом вверх, с уступа — падение (терраса, лестница, пол
        // здания); в чаше — «дно» по пояс, из воды выбираются на бортик
        const gh = this.level.groundHeightAt(this.position.x, this.position.z, this.position.y, this.wade);
        this.position.y = gh >= this.position.y ? gh : Math.max(gh, this.position.y - 7 * dt);

        if (this.model && this.mixer) {
          // вброд не бегут: шагом, и шаг реже — по скорости в воде
          this.play(this.speed > 2.4 && sub < WADE_DEEP ? 'z_run' : 'z_walk', 0.25);
          const walk = this.actions.get('z_walk');
          if (walk) walk.timeScale = this.walkPace(this.waterK);
          this.mixer.update(dt);
          this.applyPoseOffsets(dt);
          this.mesh.position.set(this.position.x, this.position.y, this.position.z);
        } else {
          // ковыляние: крен корпуса, шаркающий подскок, покачивание рук вразнобой
          this.wobble += dt * this.speed * 2.2;
          this.mesh.rotation.z = Math.sin(this.wobble) * 0.07;
          this.arms[0].rotation.x = Math.sin(this.wobble * 1.3) * 0.2 - 0.1;
          this.arms[1].rotation.x = Math.sin(this.wobble * 1.3 + 1.2) * 0.2 - 0.1;
          this.mesh.position.set(this.position.x, this.position.y + Math.abs(Math.sin(this.wobble)) * 0.05, this.position.z);
        }

        if (canReach) {
          this.attackingCar = inCar;
          this.state = 'attack';
          this.t = 0;
          this.attackDidHit = false;
        }
        this.faceTowards(dx, dz);
        return;
      } else {
        if (this.model && this.mixer) {
          this.play('z_idle', 0.3);
          this.mixer.update(dt);
          this.applyPoseOffsets(dt);
        } else {
          this.wobble += dt * 1.5;
          this.mesh.rotation.z = Math.sin(this.wobble) * 0.05;
        }
      }
      this.faceTowards(dx, dz);
      this.mesh.position.set(this.position.x, this.position.y, this.position.z);
      return;
    }

    // attack: бросок корпусом, удар в середине цикла
    this.faceTowards(dx, dz);
    if (this.model && this.mixer) {
      this.play('z_attack', 0.15);
      this.mixer.update(dt);
      this.applyPoseOffsets(dt);
    } else {
      const phase = Math.min(this.t / Z.attackInterval, 1);
      this.mesh.rotation.x = -Math.sin(phase * Math.PI) * 0.45;
    }
    if (!this.attackDidHit && this.t >= Z.attackInterval * Z.hitMoment) {
      this.attackDidHit = true;
      // A swing aimed at the bodywork cannot hit a driver who has just got out, or vice versa.
      if (heightOk && playerAlive && inCar === this.attackingCar) {
        if (inCar) vehicle.bash(this.position);
        else if (dist < Z.attackRange + .6)
          events.emit('playerDamaged', Math.round(Z.dmg * this.spec.dmgMul), this.position);
      }
    }
    if (this.t >= Z.attackInterval) {
      this.t = 0;
      this.attackDidHit = false;
      if (!canReach || this.attackingCar !== inCar || !playerAlive) {
        this.state = 'chase';
        this.mesh.rotation.x = 0;
      }
    }
    this.mesh.position.set(this.position.x, this.position.y, this.position.z);
  }

  /**
   * Тело: разворот, чтобы упасть по ходу пули (первые 0,3 с), инерция выстрела, лужа
   * крови. В бассейне тело всплывает к поверхности, покачивается и медленно дрейфует.
   * Через BODY_TIME (или раньше — если тел больше лимита) уходит под землю и тает.
   */
  private updateDead(dt: number): void {
    const t = this.t;
    if (t < 0.35) {
      const k = Math.min(t / 0.3, 1);
      this.mesh.rotation.y = this.deathYaw0 + this.deathTurn * k * k * (3 - 2 * k);
    }
    if (this.model && this.mixer) {
      this.play('z_death', 0.12, true);
      this.mixer.update(dt);
      this.applyPoseOffsets(dt);
    } else {
      this.mesh.rotation.x = -Math.min(t / 0.5, 1) * 1.5; // падает лицом вниз
    }
    if (this.knockVel.lengthSq() > 1e-4) {
      this.position.addScaledVector(this.knockVel, dt);
      this.knockVel.multiplyScalar(Math.exp(-5 * dt));
      this.level.resolveCapsule(this.position, Z.radius * this.scaleK * 0.6, 1);
    }
    let y = this.position.y;
    if (this.level.swimFloorAt(this.position.x, this.position.z) !== null) {
      if (t > this.deathDur * 0.45) {
        this.floatY += (this.level.waterYAt(this.position.x, this.position.z) - FLOAT_DEPTH - this.floatY) * (1 - Math.exp(-1.6 * dt));
        const nx = this.position.x + this.drift.x * dt;
        const nz = this.position.z + this.drift.z * dt;
        if (this.level.swimFloorAt(nx, nz, -0.4) !== null) this.position.set(nx, this.position.y, nz);
        else this.drift.negate();
      }
      y = this.floatY + Math.sin(t * 1.5 + this.wobble) * 0.03;
      this.mesh.rotation.z = Math.sin(t * 0.8 + this.wobble) * 0.05;
    } else {
      this.floatY = y;
      if (!this.pool && t > this.deathDur * 0.55) this.spawnBloodPool();
    }
    if (this.decayT < 0 && t > BODY_TIME) this.decayT = 0;
    let fade = 1;
    if (this.decayT >= 0) {
      this.decayT += dt;
      const k = Math.min(this.decayT / DECAY_TIME, 1);
      fade = 1 - k;
      y -= k * 0.7;
      this.setOpacity(fade);
      if (k >= 1) this.expired = true;
    }
    if (this.pool) {
      this.poolT += dt;
      this.pool.scale.setScalar(Math.max(0.001, this.poolR * (1 - Math.exp(-this.poolT / 1.6)) * fade));
    }
    this.mesh.position.set(this.position.x, y, this.position.z);
  }

  /** Лужа крови под тазом упавшего тела (растёт ~3 с, гаснет вместе с телом). */
  private spawnBloodPool(): void {
    const parent = this.mesh.parent;
    if (!parent) return;
    Zombie.poolMat ??= makePoolMaterial();
    if (this.hipsBone) this.hipsBone.getWorldPosition(_v);
    else _v.set(0, 0, -0.8).applyQuaternion(this.mesh.quaternion).add(this.position);
    const m = new THREE.Mesh(Zombie.poolGeo, Zombie.poolMat);
    const gy = this.level.groundHeightAt(_v.x, _v.z, this.position.y + 0.3);
    m.position.set(_v.x, (Math.abs(gy - this.position.y) < 0.35 ? gy : this.position.y) + 0.012, _v.z);
    m.rotation.y = Math.random() * Math.PI * 2;
    m.scale.setScalar(0.001);
    m.layers.set(MAIN_ONLY_LAYER);
    m.renderOrder = 1;
    parent.add(m);
    this.pool = m;
    this.poolR = (0.95 + Math.random() * 0.55) * this.scaleK;
  }

  /** Тело тает: материалы (у каждого зомби свои) становятся прозрачными. */
  private setOpacity(o: number): void {
    if (!this.fadeReady) {
      this.fadeReady = true;
      this.mesh.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (!mesh.isMesh || mesh.userData.shared) return;
        for (const m of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) m.transparent = true;
      });
    }
    this.mesh.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (!mesh.isMesh || mesh.userData.shared) return;
      for (const m of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) m.opacity = o;
    });
  }

  private faceTowards(dx: number, dz: number): void {
    if (dx * dx + dz * dz < 1e-6) return;
    this.mesh.rotation.y = Math.atan2(-dx, -dz);
  }

  dispose(scene: THREE.Scene): void {
    scene.remove(this.mesh);
    if (this.pool) {
      this.pool.removeFromParent();
      this.pool = null;
    }
    // геометрия модели общая с ассетом, хитбоксы — общие фигуры: их не освобождаем
    // (иначе следующий кадр заново грузит модель в видеопамять); материалы — свои
    const shared = (o: THREE.Object3D): boolean => {
      for (let p: THREE.Object3D | null = o; p; p = p.parent) if (p.userData.sharedGeometry) return true;
      return false;
    };
    this.mesh.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh || m.userData.shared) return;
      if (m.geometry && !shared(m)) m.geometry.dispose();
      if (m.material) {
        (Array.isArray(m.material) ? m.material : [m.material]).forEach((mm) => mm.dispose());
      }
    });
  }
}
