import * as THREE from 'three';
import { Input } from './Input';
import { Effects } from './Effects';
import { Sound } from './Sound';
import { loadCharacter } from './ModelLoader';
import { selectedCharacter } from './characters';
import { Zombie } from '../enemies/Zombie';
import { CharacterSelect } from '../ui/CharacterSelect';
import { events } from './EventBus';
import { ATMOSPHERE, Level } from '../world/Level';
import { MAIN_ONLY_LAYER } from '../world/layers';
import { FlowField } from '../world/FlowField';
import { ThirdPersonCamera } from '../player/ThirdPersonCamera';
import { PlayerController } from '../player/PlayerController';
import { Weapon } from '../player/Weapon';
import { GameManager } from '../systems/GameManager';
import { Pickups } from '../systems/Pickups';
import { CONFIG } from './config';
import { Hud } from '../ui/Hud';
import { TouchControls } from '../ui/TouchControls';

type GameState = 'menu' | 'playing' | 'gameover';

/** Доворот у края окна без захвата мыши: «мышь едет» со скоростью, пикс/с (≈2 рад/с). */
const EDGE_TURN_PX = 900;

// Корневой класс: рендерер, сцена, игровой цикл, состояния меню/игра/поражение.
// ?debug=1 — игра идёт без pointer lock (для автопроверок).
export class Game {
  readonly scene = new THREE.Scene();
  readonly renderer: THREE.WebGLRenderer;
  readonly input: Input;
  readonly level: Level;
  readonly camera: ThirdPersonCamera;
  readonly player: PlayerController;
  readonly weapon: Weapon;
  readonly manager: GameManager;
  readonly effects: Effects;
  readonly pickups: Pickups;
  readonly sound = new Sound();
  readonly hud = new Hud();
  state: GameState = 'menu';
  readonly debug = new URLSearchParams(location.search).has('debug');
  /** Сенсорный режим: без pointer lock, с виртуальным управлением. */
  touchMode = Game.detectTouch();
  private touch: TouchControls | null = null;

  private clock = new THREE.Clock();
  private muzzleTmp = new THREE.Vector3();
  private groanTimer = 2;
  /** Пауза по Esc, когда мышь не захвачена (input.freeMouse): выходить из захвата нечем. */
  private freePause = false;
  /**
   * Адаптивное разрешение: если кадров стабильно < 48/с, внутреннее разрешение
   * снижается ступенью 0,15 (не ниже 0,6), при запасе (> 57/с три замера подряд) —
   * возвращается. Окно 2 с; пропуски кадров (свёрнутая вкладка) замер сбрасывают.
   */
  private res = { max: 1, cur: 1, frames: 0, time: 0, good: 0 };
  private shadowFrame = 0;

  constructor(container: HTMLElement) {
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.res.max = this.res.cur = Math.min(window.devicePixelRatio, this.touchMode ? 1.5 : 2);
    this.renderer.setPixelRatio(this.res.cur);
    this.renderer.shadowMap.enabled = true;
    // обычный PCF: края теней чуть жёстче мягкого, но кадр на ~8 % дешевле
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    // карту теней перерисовываем сами — через кадр: статичные тени стоят на месте, а
    // при автообновлении её заново рисовал и вложенный рендер отражения воды (2 раза за кадр)
    this.renderer.shadowMap.autoUpdate = false;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = ATMOSPHERE.exposure;
    container.appendChild(this.renderer.domElement);

    // небо рисует купол уровня (Level.buildSky); фон — на случай щелей
    this.scene.background = new THREE.Color(ATMOSPHERE.fog);
    this.scene.fog = new THREE.Fog(ATMOSPHERE.fog, ATMOSPHERE.fogNear, ATMOSPHERE.fogFar);

    const cam = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 200);
    cam.layers.enable(MAIN_ONLY_LAYER); // лес и интерьер видит основная камера, отражение в воде — нет

    this.input = new Input(this.renderer.domElement);
    this.level = new Level(this.touchMode);
    this.level.applyEnvironment(this.renderer); // блеск стали и стекла — отражение неба
    this.scene.add(this.level.group);
    this.camera = new ThirdPersonCamera(cam, this.level);
    this.player = new PlayerController(this.input, this.camera, this.level);
    this.scene.add(this.player.mesh);
    this.effects = new Effects(this.scene);
    this.pickups = new Pickups(this.scene, this.sound);
    this.weapon = new Weapon(this.effects, this.level, this.scene, this.sound);
    this.manager = new GameManager(this.scene, this.level, new FlowField(this.level));

    // урон от зомби → здоровье игрока
    events.on('playerDamaged', (dmg) => {
      if (this.state === 'playing' && !this.player.health.isDead) {
        this.player.health.damage(dmg);
        this.sound.bite();
      }
    });
    events.on('waveStarted', () => this.sound.sting());
    // добыча и эффекты со смерти зомби; лечение за зачистку волны
    events.on('zombieKilled', (x, y, z) => {
      this.effects.poof(new THREE.Vector3(x, y + 1, z));
      this.pickups.maybeDrop(x, y, z);
    });
    events.on('waveCleared', () => this.player.health.heal(CONFIG.waves.clearHeal));
    this.player.health.onDeath(() => this.onGameOver());

    window.addEventListener('resize', () => {
      cam.aspect = window.innerWidth / window.innerHeight;
      cam.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
      this.level.onResize(this.renderer.getPixelRatio());
    });

    document.getElementById('overlay')!.addEventListener('click', () => this.onOverlayClick());

    new CharacterSelect();
    this.setupMouseButton();
    this.hud.touchMode = this.touchMode;
    if (this.touchMode) this.touch = new TouchControls(this.input);
    // ПК с тач-экраном стартует на мыши; коснулись экрана — включаем сенсорное управление
    else window.addEventListener('touchstart', () => this.switchToTouch(), { once: true, passive: true });
    this.hud.showOverlay('start');
    this.renderer.setAnimationLoop(() => this.tick());
    void this.loadModels();
  }

  /**
   * Телефон/планшет — когда основной указатель палец. Наличие тач-экрана само по себе
   * не в счёт: ноутбук с сенсором или удалённый рабочий стол сообщают о касаниях,
   * а играют мышью. ?touch — принудительно сенсорное, ?touch=0 — принудительно мышь.
   */
  private static detectTouch(): boolean {
    const forced = new URLSearchParams(location.search).get('touch');
    if (forced !== null) return forced !== '0';
    return window.matchMedia('(pointer: coarse)').matches;
  }

  private switchToTouch(): void {
    if (this.touchMode) return;
    this.touchMode = true;
    this.hud.touchMode = true;
    if (document.pointerLockElement) document.exitPointerLock();
    this.touch = new TouchControls(this.input);
    if (this.hud.overlayMode === 'start') {
      this.hud.hideOverlay(); // перерисовать «Кликните» → «Коснитесь»
      this.hud.showOverlay('start');
    }
  }

  /** Кнопка «МЫШЬ: С ЗАХВАТОМ / БЕЗ ЗАХВАТА» на заставке и паузе. */
  private setupMouseButton(): void {
    const btn = document.getElementById('btn-mouse');
    if (!btn) return;
    const sync = () => {
      btn.textContent = `МЫШЬ: ${this.input.preferFree ? 'БЕЗ ЗАХВАТА' : 'С ЗАХВАТОМ'} ▸`;
    };
    btn.addEventListener('click', (e) => {
      e.stopPropagation(); // не запускать игру кликом по кнопке
      this.input.setPreferFree(!this.input.preferFree);
      // если переключили на паузе — остаёмся на паузе до клика
      if (this.state === 'playing') this.freePause = true;
      sync();
    });
    sync();
  }

  /** Фоновая загрузка Mixamo-моделей выбранного героя; при неудаче остаёмся на low-poly. */
  private async loadModels(): Promise<void> {
    const heroDef = selectedCharacter();
    const [hero, zombie] = await Promise.all([
      loadCharacter(heroDef.model, heroDef.anims),
      loadCharacter('models/zombie.fbx', {
        z_idle: 'models/z_idle.fbx',
        z_walk: 'models/z_walk.fbx',
        z_run: 'models/z_run.fbx',
        z_attack: 'models/z_attack.fbx',
        z_death: 'models/z_death.fbx',
        z_spawn: 'models/z_spawn.fbx',
      }),
    ]);
    if (hero) this.player.attachModel(hero);
    if (zombie) Zombie.asset = zombie;
    console.log(`[models] герой: ${!!hero} · зомби: ${!!zombie}`);
  }

  private onOverlayClick(): void {
    this.sound.ensure();
    if (this.state === 'menu') {
      this.startGame();
    } else if (this.state === 'gameover') {
      this.manager.reset();
      this.effects.clear();
      this.pickups.reset();
      this.startGame();
    } else {
      // пауза — вернуть захват мыши
      this.freePause = false;
      void this.input.requestLock();
      this.hud.hideOverlay();
    }
  }

  startGame(): void {
    this.state = 'playing';
    this.freePause = false;
    this.player.reset();
    this.weapon.reset();
    this.manager.startGame();
    this.touch?.resetToggles();
    this.hud.hideOverlay();
    if (!this.debug && !this.touchMode) void this.input.requestLock();
  }

  private onGameOver(): void {
    this.state = 'gameover';
    this.sound.death();
    document.exitPointerLock();
    this.hud.showOverlay('gameover', { score: this.manager.score, wave: this.manager.wave });
  }

  /** Случайные стоны ближайших зомби, громкость по дистанции. */
  private updateGroans(dt: number): void {
    this.groanTimer -= dt;
    if (this.groanTimer > 0) return;
    this.groanTimer = 1.2 + Math.random() * 2.5;
    const alive = this.manager.zombies.filter((z) => !z.isDead);
    if (alive.length === 0) return;
    const z = alive[Math.floor(Math.random() * alive.length)];
    const dist = z.position.distanceTo(this.player.position);
    if (dist < 45) this.sound.groan(Math.max(0.15, 1 - dist / 45));
  }

  private adaptResolution(rawDt: number): void {
    const a = this.res;
    if (this.debug || rawDt > 0.25) { a.frames = 0; a.time = 0; return; } // автотесты — фиксированное разрешение
    a.frames++;
    a.time += rawDt;
    if (a.time < 2) return;
    const fps = a.frames / a.time;
    a.frames = 0;
    a.time = 0;
    let next = a.cur;
    if (fps < 48 && a.cur > 0.6) {
      next = Math.max(0.6, a.cur - 0.15);
      a.good = 0;
    } else if (fps > 57 && a.cur < a.max) {
      if (++a.good >= 3) {
        next = Math.min(a.max, a.cur + 0.15);
        a.good = 0;
      }
    } else {
      a.good = 0;
    }
    if (next !== a.cur) {
      a.cur = +next.toFixed(2);
      this.renderer.setPixelRatio(a.cur);
      this.renderer.setSize(window.innerWidth, window.innerHeight);
      this.level.onResize(a.cur);
    }
  }

  private tick(): void {
    const rawDt = this.clock.getDelta();
    const dt = Math.min(rawDt, 0.05);
    this.adaptResolution(rawDt);
    const playing = this.state === 'playing';
    if (playing && this.input.freeMouse && this.input.wasPressed('Escape')) this.freePause = true;
    // без захвата мыши (запрещён браузером) пауза только по Esc, иначе — пока мышь не захвачена
    const paused = playing && !this.debug && !this.touchMode
      && (this.input.freeMouse ? this.freePause : !this.input.locked);
    if (!playing || paused) this.camera.setOrbiting(false);

    if (playing && !paused) {
      // страховка от гонки: захват мыши пришёл асинхронно, а «ПАУЗА» уже
      // успела перерисоваться — при захваченной мыши по ней не кликнуть
      if (this.hud.overlayMode === 'pause') this.hud.hideOverlay();
      // C (или кнопка «ОБЗОР» на телефоне) — «осмотреться»: камера облетает героя
      this.camera.setOrbiting(this.input.isDown('KeyC') || this.input.orbitToggle);
      if (this.input.wasPressed('KeyH')) this.hud.toggleKeys();
      this.camera.handleMouse(
        this.input.mouseDX + this.input.edgeTurn() * EDGE_TURN_PX * dt,
        this.input.mouseDY
      );
      // пока камера не за спиной, прицел смотрит не туда — не целимся и не стреляем
      const orbiting = this.camera.isOrbiting;
      this.camera.setAiming(this.input.aimHeld && !orbiting);
      this.player.update(dt, this.weapon.reloading);
      this.weapon.update(
        dt,
        this.input.fireHeld && !orbiting,
        this.input.wasPressed('KeyR'),
        this.camera,
        this.player.muzzleWorld(this.muzzleTmp),
        this.manager.zombies
      );
      this.manager.update(dt, this.player.position, !this.player.health.isDead);
      this.pickups.update(dt, this.player.position, this.player.health);
      this.updateGroans(dt);
    } else if (this.state === 'gameover') {
      // зомби добредают — камера смотрит на последствия
      this.player.updateDeath(dt);
      this.manager.update(dt, this.player.position, false);
    } else if (paused) {
      this.player.tickIdle(dt);
      this.hud.showOverlay('pause', {
        score: this.manager.score,
        wave: this.manager.wave,
        kills: this.manager.kills,
      });
    } else if (this.state === 'menu') {
      this.player.tickIdle(dt); // в меню модель дышит, а не стоит в T-позе
    }

    this.camera.update(dt, this.player.position);
    this.effects.update(dt);
    this.level.update(this.clock.elapsedTime, this.player.position); // вода и пар — и на паузе, и в меню; тени — у игрока
    this.hud.update(dt, {
      hp: this.player.health.current,
      maxHp: this.player.health.max,
      mag: this.weapon.mag,
      reloading: this.weapon.reloading,
      wave: this.manager.wave,
      score: this.manager.score,
      threat: this.manager.remainingThreat,
      aiming: this.camera.isAiming,
      inGame: playing && !paused,
    });
    this.input.endFrame();
    if ((this.shadowFrame++ & 1) === 0) this.renderer.shadowMap.needsUpdate = true;
    this.renderer.render(this.scene, this.camera.camera);
  }

  /** Отладочный выстрел (для автопроверок в ?debug=1). */
  debugShoot(): void {
    this.weapon.shoot(this.camera, this.player.muzzleWorld(this.muzzleTmp), this.manager.zombies);
  }
}
