import * as THREE from 'three';
import { CONFIG } from '../core/config';
import { events } from '../core/EventBus';
import { Zombie } from '../enemies/Zombie';
import type { ZombieKind } from '../enemies/ZombieKinds';
import type { Vehicle } from './Vehicle';
import type { Level } from '../world/Level';
import type { FlowField } from '../world/FlowField';

const WV = CONFIG.waves;
/** Больше стольких тел не лежит: лишние (самые старые) начинают таять раньше срока. */
const MAX_BODIES = 12;
/** Дольше стольких секунд первую волну модель зомби не ждёт (дальше — low-poly). */
const MAX_MODEL_WAIT = 20;

// Волны, спавн, счёт. Волна n = baseCount + n * perWave зомби,
// спавн порциями с паузой, следующая волна — после зачистки.
export class GameManager {
  zombies: Zombie[] = [];
  wave = 0;
  score = 0;
  kills = 0;

  private toSpawn = 0;
  private spawnTimer = 0;
  private intermission = 0;
  private active = false;
  /** Рассвет (конец смены): волн больше нет, оставшиеся зомби валятся с ног без очков. */
  private ended = false;
  /** Кто когда упадёт на рассвете (с от начала рассвета) — по очереди, не все разом. */
  private readonly falls = new Map<Zombie, number>();
  private dawnT = 0;
  private readonly dawnAway = new THREE.Vector3();
  /** Сколько первая волна уже ждёт модель зомби, с. */
  private modelWait = 0;

  /** Где игрок был в последнем кадре — зомби появляются на разумном расстоянии от него. */
  private readonly lastPlayer = new THREE.Vector3(-10, 0, -16);
  /** Длина пути от точки до игрока по полю путей, м (−1 — оттуда не дойти): по ней выбирается точка появления. */
  private readonly pathLen = (p: THREE.Vector3): number => this.flow.pathMeters(p.x, p.z, p.y);

  constructor(private scene: THREE.Scene, private level: Level, private flow: FlowField) {}

  startGame(): void {
    this.active = true;
    this.ended = false;
    this.falls.clear();
    this.wave = 0;
    this.score = 0;
    this.kills = 0;
    this.intermission = WV.firstDelay;
    this.modelWait = 0;
  }

  /**
   * Рассвет — смена окончена: новых зомби нет, оставшиеся за ~2,5 с валятся с ног (ближние
   * к герою первыми), падают навзничь от зари (away — направление от солнца).
   */
  dawn(playerPos: THREE.Vector3, away: THREE.Vector3): void {
    this.ended = true;
    this.toSpawn = 0;
    this.dawnT = 0;
    this.dawnAway.copy(away);
    this.falls.clear();
    for (const z of this.zombies) {
      if (z.isDead) continue;
      const d = z.position.distanceTo(playerPos);
      this.falls.set(z, Math.min(2.4, 0.15 + d * 0.025) + Math.random() * 0.5);
    }
  }

  get isEnded(): boolean { return this.ended; }

  /** Живые + ещё не заспавненные — для HUD. */
  get remainingThreat(): number {
    let alive = 0;
    for (const z of this.zombies) if (!z.isDead) alive++;
    return alive + this.toSpawn;
  }

  update(dt: number, playerPos: THREE.Vector3, playerAlive: boolean, vehicle?:Vehicle): void {
    if (!this.active) return;
    this.lastPlayer.copy(playerPos);
    if (playerAlive) this.flow.update(dt, playerPos);

    if (this.ended) {
      this.dawnT += dt;
      for (const [z, at] of this.falls) {
        if (this.dawnT < at) continue;
        z.collapse(this.dawnAway);
        this.falls.delete(z);
      }
    } else if (this.intermission > 0) {
      this.intermission -= dt;
      // телефон: модель зомби качается после героя — первую волну придерживаем (до 20 с)
      const hold = this.wave === 0 && Zombie.loading && (this.modelWait += dt) < MAX_MODEL_WAIT;
      if (this.intermission <= 0) {
        if (hold) this.intermission = 1e-3;
        else this.startWave();
      }
    } else if (this.toSpawn > 0) {
      this.spawnTimer -= dt;
      // предохранитель: не раздуваем толпу сверх лимита
      if (this.spawnTimer <= 0 && this.remainingThreat - this.toSpawn < WV.maxAlive) {
        this.spawnTimer = WV.spawnInterval;
        this.spawnZombie();
        this.toSpawn--;
      }
    }

    for (let i = this.zombies.length - 1; i >= 0; i--) {
      const z = this.zombies[i];
      z.update(dt, playerPos, this.zombies, playerAlive, vehicle);
      if (z.expired) {
        z.dispose(this.scene);
        this.zombies.splice(i, 1);
      }
    }
    let bodies = 0;
    let oldest: Zombie | null = null;
    for (const z of this.zombies) {
      if (!z.isDead || z.decaying) continue;
      bodies++;
      if (!oldest || z.deadTime > oldest.deadTime) oldest = z;
    }
    if (bodies > MAX_BODIES && oldest) oldest.startDecay();

    // волна зачищена — бонус и передышка
    if (
      playerAlive && !this.ended && this.wave > 0 && this.toSpawn === 0 && this.intermission <= 0 &&
      this.zombies.every((z) => z.isDead)
    ) {
      this.score += WV.clearBonus;
      events.emit('waveCleared', this.wave);
      this.intermission = WV.intermission;
    }
  }

  private startWave(): void {
    this.wave++;
    this.toSpawn = WV.baseCount + this.wave * WV.perWave;
    this.spawnTimer = 0;
    events.emit('waveStarted', this.wave, this.toSpawn);
  }

  /** Выпустить зомби (kind — типаж для отладки; по умолчанию — по составу волны). */
  spawnZombie(kind?: ZombieKind): Zombie {
    const z = new Zombie(this.level.randomSpawnPoint(this.lastPlayer, this.pathLen), this.wave, this.level, this.flow, kind);
    z.health.onDeath(() => {
      if (this.ended) return; // рассвет свалил — не в счёт и без добычи
      this.kills++;
      this.score += WV.killScore + this.wave * 2; // поздние волны ценнее
      events.emit('zombieKilled', z.position.x, z.position.y, z.position.z);
    });
    this.scene.add(z.mesh);
    this.zombies.push(z);
    return z;
  }

  reset(): void {
    for (const z of this.zombies) z.dispose(this.scene);
    this.zombies = [];
    this.active = false;
    this.ended = false;
    this.falls.clear();
    this.wave = 0;
    this.toSpawn = 0;
    this.intermission = 0;
  }
}
