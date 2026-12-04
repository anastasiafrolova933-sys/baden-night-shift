import * as THREE from 'three';
import { clone as skeletonClone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { CONFIG } from '../core/config';
import { Health } from '../systems/Health';
import { events } from '../core/EventBus';
import type { CharacterAsset } from '../core/ModelLoader';
import type { Level } from '../world/Level';
import type { FlowField } from '../world/FlowField';

const Z = CONFIG.zombie;

const _dir = new THREE.Vector3();
const _flowDir = new THREE.Vector3();

type State = 'spawn' | 'chase' | 'attack' | 'dead';

// Зомби: конечный автомат spawn → chase → attack → dead.
// Преследование — прямое (для открытой арены достаточно), с расталкиванием соседей,
// чтобы толпа не слипалась. NavMesh подключим на этапе сложной геометрии.
// Внешность — обобщённые «гости терм» трёх типажей (халат / пловец с кругом /
// после парной), разной комплекции. Никого конкретного не изображают.
export class Zombie {
  /** Общая Mixamo-модель зомби (грузится один раз, экземпляры клонируются). */
  static asset: CharacterAsset | null = null;

  readonly health: Health;
  readonly mesh = new THREE.Group();
  readonly hitMeshes: THREE.Mesh[] = [];
  readonly position: THREE.Vector3;
  expired = false; // труп готов к удалению

  private state: State = 'spawn';
  private t = 0; // время в текущем состоянии
  private arms: THREE.Mesh[] = [];
  private wobble = Math.random() * Math.PI * 2;
  private speed: number;
  private scaleK: number;
  private attackDidHit = false;

  private model: THREE.Group | null = null;
  private mixer: THREE.AnimationMixer | null = null;
  private actions = new Map<string, THREE.AnimationAction>();
  private currentAction = '';
  private spawnDur = 0.9;
  private deathDur = 2.2;

  constructor(spawnAt: THREE.Vector3, wave: number, private level: Level, private flow: FlowField) {
    this.position = spawnAt.clone();
    this.speed = Z.baseSpeedMin + Math.random() * (Z.baseSpeedMax - Z.baseSpeedMin) + wave * Z.speedPerWave;
    this.scaleK = 0.95 + Math.random() * 0.35;
    this.health = new Health(Z.baseHp + wave * Z.hpPerWave);
    this.buildMesh();
    if (Zombie.asset) this.attachModel(Zombie.asset);
    this.level.resolveCapsule(this.position, Z.radius, 1.7);
    this.position.y = this.level.groundHeightAt(this.position.x, this.position.z, this.position.y);
    this.mesh.position.set(this.position.x, this.position.y + (this.model ? 0 : -1.6), this.position.z);
    this.health.onDeath(() => {
      this.state = 'dead';
      this.t = 0;
    });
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

  private buildMesh(): void {
    const s = this.scaleK;
    const h = 1.6 * s;  // рост
    const r = 0.5 * s;  // комплекция — гости терм в теле
    const hue = 0.2 + Math.random() * 0.08;
    const skin = new THREE.MeshStandardMaterial({
      color: new THREE.Color().setHSL(hue, 0.22, 0.52),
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

    const variant = Math.floor(Math.random() * 3);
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
    add(new THREE.SphereGeometry(r * 0.55, 10, 8), skin, 0, headY, 0, true);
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

  update(dt: number, playerPos: THREE.Vector3, neighbors: Zombie[], playerAlive: boolean): void {
    this.t += dt;
    const dx = playerPos.x - this.position.x;
    const dz = playerPos.z - this.position.z;
    const dist = Math.hypot(dx, dz);
    // достаёт, если игрок примерно на его уровне (на улице, на террасе, в здании)
    // и между ними нет закрытой двери (сквозь створку не кусает — ломится в неё)
    const heightOk = Math.abs(playerPos.y - this.position.y) < Z.maxHitHeight
      && !(dist < Z.attackRange + 1 && this.level.doorBetween(this.position, playerPos));

    if (this.state === 'spawn') {
      if (this.model && this.mixer) {
        // «stand up»: зомби поднимается с земли
        this.play('z_spawn', 0.05, true);
        this.mixer.update(dt);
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
      let sinkStart = 2.2;
      if (this.model && this.mixer) {
        this.play('z_death', 0.15, true);
        this.mixer.update(dt);
        sinkStart = this.deathDur + 0.6;
      } else {
        this.mesh.rotation.x = -Math.min(this.t / 0.5, 1) * 1.5; // падает лицом вниз
      }
      let y = this.position.y;
      if (this.t > sinkStart) y -= (this.t - sinkStart) * 0.8; // уходит под пол
      this.mesh.position.set(this.position.x, y, this.position.z);
      if (this.t > sinkStart + 1.4) this.expired = true;
      return;
    }

    if (this.state === 'chase') {
      this.mesh.rotation.x = 0;
      if (playerAlive) {
        const inv = dist > 1e-3 ? 1 / dist : 0;
        _dir.set(dx * inv, 0, dz * inv);
        // идём по полю направлений (огибает здание, заходит в двери, поднимается по
        // лестнице) с примесью прямого вектора для сглаживания сеточных углов; напрямую —
        // только вплотную и на одном уровне (иначе липнут к стене между ним и игроком)
        const otherLevel = Math.abs(playerPos.y - this.position.y) > 0.5;
        if (dist > 2.2 || otherLevel) {
          const fd = this.flow.direction(this.position.x, this.position.z, this.position.y, _flowDir);
          if (fd) {
            // игрок на другом уровне (терраса, здание) — только по полю: прямая тяга
            // вдавливала зомби в угол лестничного марша
            if (otherLevel) _dir.copy(fd);
            else _dir.multiplyScalar(0.3).addScaledVector(fd, 0.7).normalize();
          }
        }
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
        let speed = this.speed;
        if (this.level.isInWater(this.position.x, this.position.z)) speed *= CONFIG.player.waterSlow;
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
        // высота: ступени до 0,3 м — шагом вверх, с уступа — падение (терраса, лестница, пол здания)
        const gh = this.level.groundHeightAt(this.position.x, this.position.z, this.position.y);
        this.position.y = gh >= this.position.y ? gh : Math.max(gh, this.position.y - 7 * dt);

        if (this.model && this.mixer) {
          this.play(this.speed > 2.4 ? 'z_run' : 'z_walk', 0.25);
          this.mixer.update(dt);
          this.mesh.position.set(this.position.x, this.position.y, this.position.z);
        } else {
          // ковыляние: крен корпуса, шаркающий подскок, покачивание рук вразнобой
          this.wobble += dt * this.speed * 2.2;
          this.mesh.rotation.z = Math.sin(this.wobble) * 0.07;
          this.arms[0].rotation.x = Math.sin(this.wobble * 1.3) * 0.2 - 0.1;
          this.arms[1].rotation.x = Math.sin(this.wobble * 1.3 + 1.2) * 0.2 - 0.1;
          this.mesh.position.set(this.position.x, this.position.y + Math.abs(Math.sin(this.wobble)) * 0.05, this.position.z);
        }

        if (dist < Z.attackRange && heightOk) {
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
    } else {
      const phase = Math.min(this.t / Z.attackInterval, 1);
      this.mesh.rotation.x = -Math.sin(phase * Math.PI) * 0.45;
    }
    if (!this.attackDidHit && this.t >= Z.attackInterval * Z.hitMoment) {
      this.attackDidHit = true;
      if (dist < Z.attackRange + 0.6 && heightOk && playerAlive) {
        events.emit('playerDamaged', Z.dmg);
      }
    }
    if (this.t >= Z.attackInterval) {
      this.t = 0;
      this.attackDidHit = false;
      if (!(dist < Z.attackRange && heightOk) || !playerAlive) {
        this.state = 'chase';
        this.mesh.rotation.x = 0;
      }
    }
    this.mesh.position.set(this.position.x, this.position.y, this.position.z);
  }

  private faceTowards(dx: number, dz: number): void {
    if (dx * dx + dz * dz < 1e-6) return;
    this.mesh.rotation.y = Math.atan2(-dx, -dz);
  }

  dispose(scene: THREE.Scene): void {
    scene.remove(this.mesh);
    this.mesh.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.geometry) m.geometry.dispose();
      if (m.material) {
        (Array.isArray(m.material) ? m.material : [m.material]).forEach((mm) => mm.dispose());
      }
    });
  }
}
