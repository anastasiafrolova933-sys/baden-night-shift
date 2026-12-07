import * as THREE from 'three';
import { CONFIG } from '../core/config';
import { events } from '../core/EventBus';
import { Zombie } from '../enemies/Zombie';
import type { ZombieKind } from '../enemies/ZombieKinds';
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
  /** Сколько первая волна уже ждёт модель зомби, с. */
  private modelWait = 0;

  /** Где игрок был в последнем кадре — зомби появляются на разумном расстоянии от него. */
  private readonly lastPlayer = new THREE.Vector3(-10, 0, -16);
  /** Длина пути от точки до игрока по полю путей, м (−1 — оттуда не дойти): по ней выбирается точка появления. */
  private readonly pathLen = (p: THREE.Vector3): number => this.flow.pathMeters(p.x, p.z, p.y);

  constructor(private scene: THREE.Scene, private level: Level, private flow: FlowField) {}

  startGame(): void {
    this.active = true;
    this.wave = 0;
    this.score = 0;
    this.kills = 0;
    this.intermission = WV.firstDelay;
    this.modelWait = 0;
  }

  /** Живые + ещё не заспавненные — для HUD. */
  get remainingThreat(): number {
    let alive = 0;
    for (const z of this.zombies) if (!z.isDead) alive++;
    return alive + this.toSpawn;
  }

  update(dt: number, playerPos: THREE.Vector3, playerAlive: boolean): void {
    if (!this.active) return;
    this.lastPlayer.copy(playerPos);
    if (playerAlive) this.flow.update(dt, playerPos);

    if (this.intermission > 0) {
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
      z.update(dt, playerPos, this.zombies, playerAlive);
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
      playerAlive && this.wave > 0 && this.toSpawn === 0 && this.intermission <= 0 &&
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
    this.wave = 0;
    this.toSpawn = 0;
    this.intermission = 0;
  }
}
