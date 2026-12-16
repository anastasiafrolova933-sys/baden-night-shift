import * as THREE from 'three';
import { Input } from './Input';
import { Arena } from '../arena/Arena';
import { Vehicle } from '../systems/Vehicle';
import { Ladder } from '../systems/Ladder';
import { FirstPerson } from '../player/FirstPerson';
import { Demolition } from '../systems/Demolition';
import { Cover } from '../arena/Cover';
import { Effects } from './Effects';
import { Sound } from './Sound';
import { loadCharacter } from './ModelLoader';
import { selectedCharacter, ZOMBIE } from './characters';
import { Zombie } from '../enemies/Zombie';
import { prepareOutfits } from '../enemies/ZombieKinds';
import { CharacterSelect } from '../ui/CharacterSelect';
import { events } from './EventBus';
import { ATMOSPHERE, FENCE, Level } from '../world/Level';
import { Night } from '../world/Night';
import { NightLights } from '../world/NightLights';
import { buildAmbientVolume, installSceneLight, markWear, syncLamps } from '../world/SceneLight';
import { MAIN_ONLY_LAYER } from '../world/layers';
import { FlowField } from '../world/FlowField';
import { Occlusion } from '../world/Occlusion';
import { ThirdPersonCamera } from '../player/ThirdPersonCamera';
import { PlayerController } from '../player/PlayerController';
import { Weapon } from '../player/Weapon';
import type { ShotContext } from '../player/Weapon';
import { GameManager } from '../systems/GameManager';
import { Pickups } from '../systems/Pickups';
import { Shells } from '../systems/Shells';
import { Glass } from '../systems/Glass';
import { Footsteps, type HeroStep } from '../systems/Footsteps';
import { Vapor } from '../systems/Vapor';
import { Ripples } from '../systems/Ripples';
import { Wading } from '../systems/Wading';
import { Shift } from '../systems/Shift';
import { Ambience, type AmbienceState } from '../systems/Ambience';
import { Music, type MusicState } from '../systems/Music';
import { BranchSnow } from '../systems/BranchSnow';
import { SurfaceMap } from '../world/SurfaceMap';
import { updateWind, windGustAt } from '../world/Wind';
import type { LoungerSet, Pusher } from '../world/Loungers';
import { CONFIG, WEAPONS, MODEL_NAMES } from './config';
import type { WeaponId } from './config';
import { Hud } from '../ui/Hud';
import { TouchControls } from '../ui/TouchControls';
import { WeaponMenu } from '../ui/WeaponMenu';

/** victory — смена окончена (рассвет): зомби валятся, потом экран итога (с 07.12.2026). */
type GameState = 'menu' | 'playing' | 'gameover' | 'victory';

/** Через столько секунд после рассвета — экран «Смена окончена» (зомби успевают упасть). */
const VICTORY_DELAY = 3.4;

/** Доворот у края окна без захвата мыши: «мышь едет» со скоростью, пикс/с (≈2 рад/с). */
const EDGE_TURN_PX = 900;
/** Выбранное оружие запоминается между играми. */
const WEAPON_PREF_KEY = 'ns_weapon';
/** Сколько секунд парит тело после горячего бассейна. */
const WET_STEAM = 20;
/** Пар изо рта зомби виден (и считается) ближе этого к камере, м: ПК / телефон. */
const BREATH_R = 26;
const BREATH_R_LOW = 16;
/** Пар от тела «после парной» — ближе этого к камере, м, и не больше стольких зомби: ПК / телефон. */
const STEAM_R = 18;
const STEAM_MAX = 4;
const STEAM_MAX_LOW = 2;

/**
 * Заставка в духе CS2: герой с оружием стоит лицом в камеру, меню — слева на затемнении.
 * Место — площадь перед АБК: за спиной вывеска входа и гирлянды, лицо к низкому солнцу.
 */
const MENU = {
  pos: new THREE.Vector3(-4.2, 0, -14.6),
  face: new THREE.Vector3(-0.5, 0, -0.87).normalize(), // от героя к камере
  turn: 0.5,    // герой развёрнут на три четверти к центру кадра — винтовка видна сбоку
  fov: 36,      // «портретный» объектив вместо широкого игрового
  dist: 3.9,    // камера от героя
  height: 1.25, // высота камеры: чуть ниже глаз — «героический» ракурс
  lookY: 1.2,   // куда смотрит камера по высоте (грудь)
  shift: 1.05,  // сдвиг взгляда влево — герой в правой трети кадра
};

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
  /** Покрытие под точкой (снег / плитка / дерево / металл / вода) — гильзы, шаги, следы. */
  readonly surface: SurfaceMap;
  private readonly branchSnow: BranchSnow;
  readonly shells: Shells;
  /** Бьющееся стекло: витражи, окна, зеркала, стёкла дверей (Glass.ts). */
  readonly glass: Glass;
  /** Подвижные шезлонги (если уровень их построил) и кто их толкает в этом кадре. */
  private loungers: LoungerSet | null = null;
  /** Шаги по покрытиям и следы на снегу (герой и зомби). */
  private steps: Footsteps;
  private heroStep: HeroStep = { pos: new THREE.Vector3(), grounded: true, run: false };
  /** Пар изо рта у героя и зомби, пар от тела после бассейна. */
  private vapor: Vapor;
  /** Круги на воде: шаги вброд, плывущий герой, всплески, гильзы. */
  private ripples: Ripples;
  /** Вброд: бурун у пояса и усы волн за бредущими зомби и плывущим героем, брызги, плюх. */
  private wading: Wading;
  /** Сколько ещё парит тело после горячей воды, с (WET_STEAM — только что вылез). */
  private wetTime = 0;
  /** Плывущий герой: путь и время с последнего круга на воде. */
  private swimTrail = 0;
  private swimIdle = 0;
  /** Сколько герой уже задерживает дыхание в оптике, с (пара изо рта нет); потом — выдох. */
  private breathHeld = 0;
  private exhaleBoost = false;
  private readonly mouth = new THREE.Vector3();
  private readonly mouthFwd = new THREE.Vector3();
  private readonly carry = new THREE.Vector3();
  private pushers: Pusher[] = [];
  readonly sound = new Sound();
  readonly hud = new Hud();
  readonly weaponMenu: WeaponMenu;
  /** Смена 22:00 → 06:00 (часы идут, пока идёт бой) и ход ночи по этим часам. */
  readonly shift = new Shift();
  readonly night: Night;
  /** Освещение комплекса ночью: бра, свет над входами, подсветка чаш (вечером погашено). */
  readonly nightLights: NightLights;
  /**
   * Фон по зонам (ветер, трасса, бассейны, струи, вентиляция, каменка, птицы к рассвету) и
   * музыка волн — с 07.12.2026, синтезом; включаются с первым кликом (звук разрешён).
   */
  readonly ambience: Ambience;
  readonly music = new Music();
  private readonly ambState: AmbienceState = {
    x: 0, y: 0, z: 0, fx: 0, fz: -1, indoor: false, sauna: false, swimming: false, gust: 1, hours: 0, duck: 1,
  };
  private readonly musicState: MusicState = { mode: 'calm', intensity: 0, wave: 0, hours: 0, duck: 1 };
  /** Клетка (1 × 1 м и слой по высоте), для которой посчитан indoorLast; −1 — ещё не считали. */
  private indoorKey = -1;
  private indoorLast = false;
  /** С рассвета, с (−1 — смена ещё идёт). */
  private victoryT = -1;
  state: GameState = 'menu';
  exploring = false;
  private photoPending = false;
  readonly debug = new URLSearchParams(location.search).has('debug');
  /** Сенсорный режим: без pointer lock, с виртуальным управлением. */
  touchMode = Game.detectTouch();
  private touch: TouchControls | null = null;

  private clock = new THREE.Clock();
  private muzzleTmp = new THREE.Vector3();
  /** Выброс гильзы: окно затвора, направление, ось ствола; скорость героя (гильза её наследует). */
  private ejPos = new THREE.Vector3();
  private ejDir = new THREE.Vector3();
  private ejFwd = new THREE.Vector3();
  private heroVel = new THREE.Vector3();
  private heroPrev = new THREE.Vector3();
  private groanTimer = 2;
  /** Объёмный звук: откуда стон / укус, взгляд камеры (слушатель — голова героя). */
  private readonly voiceAt = new THREE.Vector3();
  private readonly earFwd = new THREE.Vector3();
  /** Пауза по Esc, когда мышь не захвачена (input.freeMouse): выходить из захвата нечем. */
  private freePause = false;
  // В режиме «Чётко» частота кадров не меняет детализацию кадра.
  private quality: 'sharp' | 'auto' | 'eco' = this.touchMode ? 'auto' : 'sharp';
  private res = { max: 1, cur: 1, frames: 0, time: 0, good: 0 };
  private menuT = 0;
  private readonly menuTmp = new THREE.Vector3();
  private readonly menuLook = new THREE.Vector3();
  private shadowFrame = 0;
  private lastIdleDraw = -Infinity;
  /** Игрок в воде (плывёт) — для всплеска при входе и выходе. */
  private wasSwimming = false;
  /** Позиции живых зомби для дверей (массив переиспользуется каждый кадр). */
  private readonly zpos: THREE.Vector3[] = [];
  /** Пауза в прошлом кадре — меню оружия на паузе не открывается. */
  private lastPaused = false;
  /** После меню оружия ждём захвата мыши (с), не показывая «ПАУЗУ». */
  private relockWait = 0;
  /** Какая модель оружия сейчас в руках у героя. */
  private shownWeapon: WeaponId | '' = '';
  /** Для разброса: скорость и прыжок (объект переиспользуется). */
  private readonly shotCtx: ShotContext = { moveK: 0, airborne: false };
  /** Запас дыхания для оптики (1 — полный): Shift в прицеле задерживает дыхание. */
  private breath = 1;

  readonly arena: Arena;
  readonly vehicle=new Vehicle(this);
  readonly ladder=new Ladder(this);
  private hands?:FirstPerson;
  rpgSelected=false;
  private zoomToggle = false;
  private buried=false;
  crushed(id:number) {
    if (this.state!=='playing' || this.player.health.isDead) return;
    if(this.arena.active) this.arena.crushed(id);
    else {
      this.buried=true;
      this.player.health.damage(this.player.health.max);
    }
  }
  readonly cover: Cover;
  readonly demolition: Demolition;

  static async create(container: HTMLElement) {
    const touch = Game.detectTouch();
    const renderer = new THREE.WebGLRenderer({ antialias: !touch });
    installSceneLight(renderer);
    return new Game(container, renderer, await Level.create(touch));
  }

  private constructor(container: HTMLElement, renderer: THREE.WebGLRenderer, level: Level) {
    this.renderer = renderer;
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    try {
      const mode = localStorage.getItem('baden-graphics');
      if (mode === 'sharp' || mode === 'auto' || mode === 'eco') this.quality = mode;
    } catch { /* Хранилище браузера отключено. */ }
    this.res.max = this.res.cur = this.resolution();
    this.renderer.setPixelRatio(this.res.cur);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = this.touchMode ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
    // карту теней перерисовываем сами — через кадр: статичные тени стоят на месте, а
    // при автообновлении её заново рисовал и вложенный рендер отражения воды (2 раза за кадр)
    this.renderer.shadowMap.autoUpdate = false;
    this.renderer.toneMappingExposure = ATMOSPHERE.exposure;
    // лампы и затенение углов — в шейдерах освещённых материалов, ACES + цветокоррекция
    // (SceneLight.ts); до уровня — материалы компилируются уже с ними
    container.appendChild(this.renderer.domElement);

    // небо рисует купол уровня (Level.buildSky); фон — на случай щелей
    // матрицы сцены пересчитываются один раз за кадр (перед рендером, см. tick): иначе их
    // заново пересчитывал бы и вложенный рендер отражения воды (Reflector) — ~0,7 мс на кадр
    this.scene.matrixWorldAutoUpdate = false;
    this.scene.background = new THREE.Color(ATMOSPHERE.fog);
    this.scene.fog = new THREE.Fog(ATMOSPHERE.fog, ATMOSPHERE.fogNear, ATMOSPHERE.fogFar);

    const cam = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 200);
    cam.layers.enable(MAIN_ONLY_LAYER); // лес и интерьер видит основная камера, отражение в воде — нет

    this.input = new Input(this.renderer.domElement);
    this.level = level;
    this.level.applyEnvironment(this.renderer); // блеск стали и стекла — отражение неба
    this.scene.add(this.level.group);
    // свет по часам смены: в начале — тот же вечер (ATMOSPHERE), к ночи темнеет, к 06:00 — заря;
    // к 23:00 зажигается освещение комплекса (до прогрева шейдеров — компилируется со всеми)
    this.nightLights = new NightLights(this.level);
    this.scene.add(this.nightLights.group);
    this.night = new Night(this.renderer, this.scene, this.level.atmosphere, this.nightLights);
    this.night.apply(0, true);
    this.shift.onHour = (h) => this.onShiftHour(h);
    markWear(this.level.group); // снег, грязь, мокрое — только неподвижному уровню (SceneLight.ts)
    this.camera = new ThirdPersonCamera(cam, this.level);
    this.player = new PlayerController(this.input, this.camera, this.level);
    this.scene.add(this.player.mesh);
    this.effects = new Effects(this.scene, this.touchMode ? 32 : 64);
    this.effects.groundAt = (x, z, y) => this.level.groundHeightAt(x, z, y);
    this.pickups = new Pickups(this.scene, this.sound);
    this.weapon = new Weapon(this.effects, this.level, this.sound);
    this.cover = new Cover(this);
    this.surface = new SurfaceMap(this.level);
    this.branchSnow = new BranchSnow(this.level.snowSources, this.surface, this.touchMode);
    this.scene.add(this.branchSnow.mesh);
    this.ambience = new Ambience({
      pools: this.level.pools,
      waterY: this.level.waterY,
      jets: this.level.jetSpots,
      fence: FENCE,
      roofed: (x, z, y) => this.surface.roofed(x, z, y),
    });
    this.shells =new Shells(this.scene, this.level, this.surface, this.sound, this.effects);
    // стекло бьётся (до прогрева шейдеров: осколки компилируются вместе с уровнем)
    this.glass = new Glass(this.scene, this.level, this.surface, this.sound, this.effects, this.player.position, this.touchMode);
    this.weapon.glass = this.glass;
    // гильза: автоматы — сразу при выстреле, помпа и затвор — при передёргивании
    this.weapon.onEject = (kind) => {
      this.player.ejectWorld(this.ejPos, this.ejDir);
      this.camera.camera.getWorldDirection(this.ejFwd);
      this.shells.spawn(this.ejPos, this.ejDir, this.ejFwd, kind, this.heroVel);
    };
    this.steps = new Footsteps(this.scene, this.level, this.surface, this.sound, this.effects);
    this.heroStep.pos = this.player.position;
    this.vapor = new Vapor(this.scene, this.touchMode);
    this.ripples = new Ripples(this.scene, this.level.pools, this.level.waterY, this.touchMode, this.level.poolMotion);
    this.steps.onWaterStep = (x, z, k) => this.ripples.add(x, z, k);
    this.wading = new Wading(this.scene, this.level, this.sound, this.ripples, this.touchMode);
    this.steps.onWaterSpray = (x, y, z, n, k) => this.wading.spray(x, y, z, n, k);
    this.shells.onPlop = (x, z) => this.ripples.add(x, z, 0.35);
    this.effects.onSplash = (at, big) => this.ripples.add(at.x, at.z, big ? 1.5 : 0.8);
    // шезлонги: толкаются героем и зомби, дёргаются от пуль (Loungers.ts)
    this.loungers = (this.level.raycastTargets.find((o) => o.userData.loungers)?.userData.loungers as LoungerSet | undefined) ?? null;
    this.loungers?.attach(this.level, this.sound, this.player.position);
    // стулья, табуреты, знак, конусы, урны: падают от пуль, их расталкивают (LooseProps.ts)
    this.level.loose.attach(this.level, this.sound, this.effects, this.player.position);
    try { this.weapon.setInitial(Number(localStorage.getItem(WEAPON_PREF_KEY) ?? 0)); } catch { /* некритично */ }
    this.manager = new GameManager(this.scene, this.level, new FlowField(this.level));
    // объёмный звук: стены и закрытые двери между героем и источником — глуше и тише
    const occlusion = new Occlusion(this.level);
    this.sound.occluder = (ax, ay, az, bx, by, bz) => occlusion.walls(ax, ay, az, bx, by, bz);
    // двери: звуки открывания/закрывания, ударов зомби и выбитой створки (громкость — по дистанции)
    const doors = this.level.doors;
    const near = (at: THREE.Vector3, r: number) => at.distanceTo(this.player.position) < r;
    doors.onToggle = (at, open) => this.sound.door(open, at);
    doors.onBang = (at) => { if (near(at, 28)) this.sound.doorBang(false, at); };
    doors.onBroken = (at) => {
      if (near(at, 40)) this.sound.doorBang(true, at);
      this.effects.poof(at.clone().setY(at.y + 1.2));
    };

    // урон от зомби → здоровье игрока
    events.on('playerDamaged', (dmg, from) => {
      if (this.state === 'playing' && !this.player.health.isDead) {
        if(this.vehicle.driving) return;
        this.player.health.damage(dmg);
        // укус слышно с той стороны, откуда напали
        this.sound.bite(from ? this.voiceAt.set(from.x, from.y + 1.3, from.z) : undefined);
      }
    });
    events.on('waveStarted', () => this.sound.sting());
    // добыча со смерти зомби (тело остаётся лежать — см. Zombie); лечение за зачистку волны
    events.on('zombieKilled', (x, y, z) => this.pickups.maybeDrop(x, y, z));
    events.on('waveCleared', () => {
      this.player.health.heal(CONFIG.waves.clearHeal);
      this.music.resolve(); // колокольчик ре мажор — волна позади
    });
    this.player.health.onDeath(() => this.onGameOver());

    window.addEventListener('resize', () => {
      cam.aspect = window.innerWidth / window.innerHeight;
      cam.updateProjectionMatrix();
      this.resizeWorld();
    });

    document.getElementById('solo')!.onclick = () => this.onOverlayClick();
    this.setupTour();
    document.getElementById('overlay')!.addEventListener('click', (e) => {
      if (this.state !== 'menu' && !(e.target as HTMLElement).closest('button, details, #tools')) this.onOverlayClick();
    });
    document.querySelectorAll<HTMLButtonElement>('.home').forEach(btn => btn.onclick = () => {
      const url = new URL(location.href);
      url.searchParams.delete('room');
      if (url.href === location.href) location.reload();
      else location.replace(url.href);
    });
    document.getElementById('pov')!.onclick = ()=>this.input.press('KeyV');
    document.getElementById('pause-mobile')!.onclick = () => { this.freePause = true; };

    new CharacterSelect();
    this.setupMouseButton();
    this.setupMusicButton();
    const quality = document.getElementById('btn-quality')!;
    const label = () => {
      const mode = { sharp: 'Чётко', auto: 'Авто', eco: 'Эко' }[this.quality];
      quality.textContent = 'Графика · ' + mode + ' ▸';
      quality.setAttribute('aria-label', 'Графика, ' + mode);
    };
    quality.onclick = () => {
      this.quality = this.quality === 'sharp' ? 'auto' : this.quality === 'auto' ? 'eco' : 'sharp';
      try { localStorage.setItem('baden-graphics', this.quality); } catch { /* приватный режим */ }
      this.resizeWorld();
      label();
    };
    label();
    // меню оружия (B / И, на телефоне — кнопка ОРУЖИЕ): пока открыто — игра стоит, мышь свободна
    this.weaponMenu = new WeaponMenu({
      canOpen: () => this.state === 'playing' && !this.vehicle.driving && !this.ladder.active && !this.lastPaused && !this.player.health.isDead,
      current: () => this.rpgSelected ? WEAPONS.length : this.weapon.targetIndex,
      mags: () => this.weapon.mags,
      onOpen: () => {
        this.input.fireHeld = false;
        if (document.pointerLockElement) document.exitPointerLock();
      },
      onPick: (i) => this.pickWeapon(i),
      onClose: (relock) => {
        // закрыли кликом или клавишей — это жест пользователя, мышь можно захватить снова
        if (relock && !this.touchMode && !this.debug && !this.input.freeMouse && !this.input.preferFree) {
          this.relockWait = 0.8;
          void this.input.requestLock();
        }
      },
    });
    this.demolition = new Demolition(this);
    this.arena = new Arena(this);
    this.hud.touchMode = this.touchMode;
    if (this.touchMode) this.touch = new TouchControls(this.input, () => this.weaponMenu.toggle());
    // ПК с тач-экраном стартует на мыши; коснулись экрана — включаем сенсорное управление
    else window.addEventListener('touchstart', () => this.switchToTouch(), { once: true, passive: true });
    this.hud.showOverlay('start', { score: 0, wave: 0, best: Shift.best() });
    document.body.classList.add('menu');
    // байты моделей уже качаются (main.ts); разбор героя (~2 с на телефоне) — после первого
    // кадра, чтобы заставка со сценой не ждала его
    void this.loadModels(this.warmUp());
  }

  /**
   * Шейдеры уровня — до первого кадра: компилируются параллельно (KHR_parallel_shader_compile).
   * Раньше первый кадр заставки ждал их по одному (`onFirstUse`) — на телефоне ~4,4 с
   * «замёрзшей» страницы. Промис — первый кадр отрисован и ушёл на экран.
   */
  private async warmUp(): Promise<void> {
    const t0 = performance.now();
    await this.warm(this.scene);
    console.log(`[shaders] уровень: ${Math.round(performance.now() - t0)} мс`);
    this.renderer.setAnimationLoop(() => this.tick());
    // кадр рисуется в rAF, на экран уходит по окончании задачи — следующая задача уже после.
    // В фоновой вкладке rAF стоит — тогда по таймеру (модели разберутся и там)
    await new Promise<void>((done) => {
      requestAnimationFrame(() => setTimeout(done, 0));
      setTimeout(done, 1500);
    });
    // затенение углов и свет неба под крышами — после первого кадра, кусками между кадрами
    // (заставка не ждёт и не замирает), проявляется плавно
    document.getElementById('boot')?.remove();
    buildAmbientVolume(this.level).catch((e) => console.warn('[light]', e));
  }

  /** Шейдеры объекта заранее и без зависания (свет и туман — как в сцене). */
  private async warm(obj: THREE.Object3D): Promise<void> {
    try {
      await this.renderer.compileAsync(obj, this.camera.camera, this.scene);
    } catch (e) {
      console.warn('[shaders]', e);
    }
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
    this.touch = new TouchControls(this.input, () => this.weaponMenu.toggle());
    if (this.hud.overlayMode === 'start') {
      this.hud.hideOverlay(); // перерисовать «Кликните» → «Коснитесь»
      this.hud.showOverlay('start', { score: 0, wave: 0, best: Shift.best() });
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

  /** Кнопка «МУЗЫКА: ВКЛ / ВЫКЛ» на заставке, паузе и итоговых экранах (то же — клавиша M). */
  private setupMusicButton(): void {
    const btn = document.getElementById('btn-music');
    if (!btn) return;
    btn.addEventListener('click', (e) => {
      e.stopPropagation(); // не запускать игру кликом по кнопке
      this.toggleMusic();
      if (this.state === 'playing') this.freePause = true; // на паузе — остаёмся на паузе
    });
    this.syncMusicButton();
  }

  private syncMusicButton(): void {
    const btn = document.getElementById('btn-music');
    if (btn) btn.textContent = `МУЗЫКА: ${this.music.enabled ? 'ВКЛ' : 'ВЫКЛ'} ▸`;
  }

  private toggleMusic(): void {
    this.music.enabled = !this.music.enabled;
    Music.saveEnabled(this.music.enabled);
    this.syncMusicButton();
  }

  /**
   * Герой в помещении (для фона, с 07.12.2026): над головой крыша, и в 4 м от него на 7 сторонах
   * из 8 — тоже крыша или до той точки стена (закрытая дверь). Под навесом, козырьком, карнизом,
   * в открытой галерее — улица (с одной-двух сторон крыша кончается). Пересчёт — когда герой
   * перешёл в другую клетку 1 × 1 м (или на другой этаж).
   */
  private indoorAt(x: number, y: number, z: number): boolean {
    const key = ((Math.floor(x) + 2048) * 4096 + (Math.floor(z) + 2048)) * 64 + Math.floor(y + 8);
    if (key === this.indoorKey) return this.indoorLast;
    this.indoorKey = key;
    let closed = 0;
    const occ = this.sound.occluder;
    if (occ && this.surface.roofed(x, z, y)) {
      const h = y + 1.5;
      for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const bx = x + Math.cos(ang) * 4;
        const bz = z + Math.sin(ang) * 4;
        if (this.surface.roofed(bx, bz, y) || occ(x, h, z, bx, h, bz) > 0) closed++;
      }
    }
    this.indoorLast = closed >= 7;
    return this.indoorLast;
  }

  /**
   * Фон и музыка: включаются, когда звук разрешён (первый клик); слушатель — голова героя,
   * лево/право — по взгляду камеры. На паузе и в меню оружия — тише.
   */
  private updateAudio(paused: boolean, inMenu: boolean): void {
    const ctx = this.sound.context;
    const out = this.sound.output;
    if (!ctx || !out || !this.sound.ready) return;
    if (!this.ambience.started) {
      this.ambience.start(ctx, out);
      this.music.start(ctx, out);
    }
    const p = this.player.position;
    const a = this.ambState;
    a.x = p.x;
    a.y = p.y + 1.6;
    a.z = p.z;
    a.fx = this.earFwd.x;
    a.fz = this.earFwd.z;
    a.indoor = this.indoorAt(p.x, p.y, p.z);
    a.sauna = this.level.roomIndex >= 0;
    a.swimming = this.wasSwimming;
    a.gust = windGustAt(this.clock.elapsedTime, p.x, p.z);
    a.hours = this.shift.hours;
    a.duck = paused || inMenu ? 0.45 : 1;
    this.ambience.update(a);
    const m = this.musicState;
    const st = this.state;
    const fighting = this.manager.wave > 0 && this.manager.remainingThreat > 0;
    m.mode = st === 'playing' ? (fighting ? 'wave' : 'calm') : st === 'menu' ? 'calm' : 'over';
    m.wave = this.manager.wave;
    m.hours = this.shift.hours;
    m.duck = paused || inMenu ? 0.35 : 1;
    // напряжение: номер волны и зомби ближе 18 м
    let near = 0;
    for (const z of this.manager.zombies) if (!z.isDead && z.position.distanceToSquared(p) < 18 * 18) near++;
    m.intensity = Math.min(1, 0.2 + 0.06 * this.manager.wave + 0.12 * near);
    this.music.update(m);
  }

  /**
   * Фоновая загрузка Mixamo-моделей; при неудаче остаёмся на low-poly. Сначала герой,
   * потом зомби: раньше герой ждал и модель зомби (Promise.all), и на телефоне до его
   * появления качалось ~25 МБ. Ход загрузки — строкой на заставке. Файлы качаются
   * с самого старта (main.ts → Prefetch), здесь — разбор, когда показан первый кадр.
   */
  private async loadModels(shown: Promise<void>): Promise<void> {
    const status = document.getElementById('load-status');
    const show = (text: string | null) => {
      if (!status) return;
      status.textContent = text ?? '';
      status.classList.toggle('hidden', text === null);
    };
    const line = (what: string) => (loaded: number, total: number) =>
      show(total > 0 ? `${what}… ${Math.min(99, Math.floor((100 * loaded) / total))} %` : `${what}…`);
    const heroDef = selectedCharacter();
    Zombie.loading = true;
    try {
      show('Загрузка героя…');
      await shown;
      const hero = await loadCharacter(heroDef.model, heroDef.anims, line('Загрузка героя'));
      // шейдеры героя — до показа: иначе первый кадр с ним ждал бы компиляцию
      if (hero) await this.warm(hero.scene);
      if (hero) { this.player.attachModel(hero); this.arena.setHero(hero); }
      show('Загрузка зомби…');
      const zombie = await loadCharacter(ZOMBIE.model, ZOMBIE.anims, line('Загрузка зомби'));
      // и зомби: первая волна иначе подтормаживала бы на появлении (клоны материалов — те же шейдеры)
      if (zombie) await this.warm(zombie.scene);
      // одежда трёх типажей — один раз по модели, и её шейдер — тоже заранее
      const outfits = zombie ? prepareOutfits(zombie) : null;
      if (outfits) await this.warm(outfits);
      if (zombie) Zombie.asset = zombie;
      console.log(`[models] герой: ${!!hero} · зомби: ${!!zombie}`);
    } finally {
      // и при сбое разбора: строка не висит, первая волна не ждёт (останется low-poly)
      Zombie.loading = false;
      show(null);
    }
  }

  private setupTour() {
    const routes = document.getElementById('routes') as HTMLDialogElement;
    document.getElementById('photo')!.onclick = () => { this.photoPending = true; };
    const hour = document.getElementById('hour') as HTMLSelectElement;
    for (const id of ['explore', 'relocate']) document.getElementById(id)!.onclick = () => routes.showModal();
    document.getElementById('tour-close')!.onclick = () => routes.close();
    type Stop = [string,number,number,number,number,number];
    const zones: [string,Stop[]][] = [
      ['Главный корпус', [
        ['Холл АБК', -6.6, 1.05, -31.5, -1.74, .084],
        ['Витрина у касс', -3.09, 1.05, -31.97, -1.88, -.025],
        ['Раздевалка', 11.91, 1.05, -29.91, -1.33, -.125],
        ['Душевые', 24.36, 1.05, -34.6, -1.57, -.075],
        ['Детская', 34.13, 1.05, -43.09, 1.09, -.012],
        ['Кафе', 32.95, 1.05, -24.93, 2.15, -.018],
        ['Выплыв', 31.52, 1.05, -30.89, -1.40, -.162],
        ['Основной бассейн', 51.3, 0, -24.68, -1.05, -0.075],
      ]],
      ['Банный комплекс', [
        ['Пул-бар', 2.57, .03, 6.14, 1.73, -.083],
        ['Коридор пул-бара', 5.94, .03, 5.04, 1.22, -.038],
        ['Немецкий бар', 15.13, .03, 13.42, 1.08, .008],
        ['У стойки', 11.84, .03, 9.67, -2.37, -.115],
        ['Коридор саун', 35.92, .03, 1.66, -1.34, .03],
        ['Лестница в БК', 52.96, 0, -4.78, -1.66, 0.045],
        ['Аэро-гидро', 56.15, 2.8, -6.99, -.126, -.035],
        ['У гидромассажа', 57.14, 2.8, -12.06, -1.225, -.255],
      ]],
      ['Дома и настилы', [
        ['К барнхаусам', 75.65, 2.8, -10.14, 0, 0.015],
        ['Барнхаус № 1', 62.9, 3, -56, 0.78, -0.04],
        ['Крыльцо № 1', 57.76, 3.63, -60.36, -.04, -.04],
        ['Гостиная БХ № 1', 59.14, 3.63, -62.54, .273, -.18],
        ['Боковое окно', 62.48, 2.85, -64.84, 1.53, -.085],
        ['Над водопадом', 53, 3.04, -47, Math.PI, -0.29],
        ['Резиденция', 87.45, 2.83, -2.35, -1.47, -0.023],
        ['Дома-контейнеры', 91.75, 2.83, -3.78, -0.54, -0.048],
      ]],
      ['На улице', [
        ['Вход с улицы', 75.6, 2.8, -8.28, 1.005, -0.015],
        ['Выход в РЗ', 59.86, 2.8, -4.43, -Math.PI / 2, -0.045],
        ['Пляж', 105.73, 6.25, 7.18, 1.247, -0.123],
        ['Аквапарк', 95.17, 2.91, 10.1, 2.44, -0.06],
        ['Синий W205',-20.7,-1.71,2.9,-1.52,-.2],
        ['W205 у бассейна', 48.2, 0, -19, -1.60, -.16],
        ['Крыша у пул-бара',-11.98,-2,-4.93,-1.96,.14],
        ['Остекление крыши', 19.04, 7.01, 7.67, 0, -.77],
      ]],
    ];
    const grid=document.getElementById('tour-grid')!;
    for (const [zone,stops] of zones) {
      const area=document.createElement('section'), heading=document.createElement('h3');
      heading.textContent=zone;
      area.append(heading);
      grid.append(area);
      for (const [label,x,y,z,yaw,pitch] of stops) {
        const button = document.createElement('button');
        button.textContent = label;
        button.onclick = () => {
          routes.close();
          this.exploring = true;
          document.body.classList.add('walking');
          this.sound.ensure();
          this.startGame();
          this.shift.set(Number(hour.value));
          this.night.apply(this.shift.hours, true);
          this.player.position.set(x, y, z);
          if(label==='W205 у бассейна') {
            this.level.car.move(50,-19,0);
            this.vehicle.toggle();
            this.camera.firstPerson=false;
            this.camera.yaw=0;
            this.camera.pitch=-.31;
            this.heroPrev.copy(this.player.position);
            return;
          }
          if(['Синий W205','Гостиная БХ № 1','Холл АБК','Остекление крыши',
            'Витрина у касс','Раздевалка','Душевые','Детская','Кафе','Выплыв',
            'Пул-бар','Коридор пул-бара','Немецкий бар','У стойки',
            'Аэро-гидро','Коридор саун','У гидромассажа'].includes(label)) this.camera.firstPerson=true;
          this.heroPrev.copy(this.player.position);
          this.camera.yaw = yaw;
          this.camera.pitch = pitch;
          this.player.mesh.rotation.y = yaw;
        };
        area.append(button);
      }
    }
  }

  private onOverlayClick(): void {
    this.sound.ensure();
    if (this.state === 'menu') {
      this.startGame();
    } else if (this.state === 'gameover' || this.state === 'victory') {
      // после рассвета — пока не показан итог, клик не перезапускает (итог через VICTORY_DELAY)
      if (this.state === 'victory' && this.hud.overlayMode !== 'victory') return;
      this.manager.reset();
      this.effects.clear();
      this.pickups.reset();
      this.startGame();
    } else {
      // пауза — вернуть захват мыши
      this.freePause = false;
      if (!this.debug && !this.touchMode) void this.input.requestLock();
      this.hud.hideOverlay();
    }
  }

  /** Слоты 1–6. Последний выводится отдельно от основного набора. */
  private pickWeapon(i: number): void {
    this.rpgSelected=i===WEAPONS.length;
    if(this.rpgSelected) return;
    this.weapon.select(i);
    try { localStorage.setItem(WEAPON_PREF_KEY, String(this.weapon.targetIndex)); } catch { /* некритично */ }
  }

  /**
   * Оружие → герой и камера: модель в руках, опускание при смене, магазин и затвор,
   * вес (скорость ходьбы), прицел (угол обзора, оптика).
   */
  private syncWeapon(): void {
    const w = this.weapon;
    const d = w.def;
    const ap = this.camera.aimProfile;
    ap.fov = d.aimFov;
    ap.dist = d.aimDist;
    ap.shoulder = d.aimShoulder;
    ap.scope = d.scope === true;
    this.player.moveMul = d.move;
    if (this.shownWeapon !== d.id) {
      this.shownWeapon = d.id;
      this.player.setWeapon(d.id);
    }
    this.player.weaponLower = w.switchLower;
    this.player.weaponReload = w.reloadProgress;
    this.player.weaponCycle = w.cycleProgress;
  }

  /** Оптика: качание от дыхания (на ходу сильнее), Shift — задержать дыхание на ~4 с. */
  private updateScopeSway(dt: number): void {
    let target = 0;
    let hold = false;
    if (this.camera.isScoped) {
      hold = this.input.isDown('ShiftLeft') && this.breath > 0.02;
      this.breath = hold ? Math.max(0, this.breath - dt / 4) : Math.min(1, this.breath + dt / 3);
      target = (hold ? 0.00025 : 0.0022) * (this.player.speedNow > 0.3 ? 2.5 : 1);
    } else {
      this.breath = Math.min(1, this.breath + dt / 3);
    }
    // задержал дыхание — пара изо рта нет; отпустил после 0,5+ с — сразу шумный выдох
    if (hold) this.breathHeld += dt;
    else if (this.breathHeld > 0) {
      if (this.breathHeld > 0.5) {
        this.vapor.hurry(this.player);
        this.exhaleBoost = true;
      }
      this.breathHeld = 0;
    }
    this.camera.swayAmp += (target - this.camera.swayAmp) * (1 - Math.exp(-5 * dt));
  }

  startGame(): void {
    (document.activeElement as HTMLElement)?.blur();
    this.indoorKey = -1;
    this.state = 'playing';
    document.body.classList.remove('menu');
    this.weaponMenu.close(false);
    this.relockWait = 0;
    this.freePause = false;
    this.player.reset();
    this.weapon.reset();
    this.zoomToggle = false;
    this.camera.scopeZoom = 4;
    this.camera.setAiming(false);
    this.level.doors.reset();
    this.effects.clear();
    this.glass.reset();
    this.demolition.reset();
    this.ladder.active=this.rpgSelected=this.buried=false;
    this.vehicle.reset();
    this.cover.reset();
    this.arena.reset();
    this.shells.clear();
    this.loungers?.reset();
    this.level.loose.reset();
    this.steps.clear();
    this.vapor.clear();
    this.ripples.clear();
    this.wading.clear();
    this.wetTime = 0;
    this.breathHeld = 0;
    this.exhaleBoost = false;
    this.heroPrev.copy(this.player.position);
    this.wasSwimming = false;
    this.shift.reset(); // новая смена — снова 22:00 и вечерний свет
    this.night.apply(0, true);
    this.victoryT = -1;
    if (!this.arena.active && !this.exploring) this.manager.startGame();
    this.touch?.resetToggles();
    this.hud.hideOverlay();
    if (!this.debug && !this.touchMode) void this.input.requestLock();
  }

  private onGameOver(): void {
    if (this.state !== 'playing') return;
    this.state = 'gameover';
    this.sound.death();
    document.exitPointerLock();
    const m = this.manager;
    const left = Math.max(0, CONFIG.shift.hours - this.shift.hours) * 60;
    const h = Math.floor(left / 60);
    const min = Math.floor(left % 60);
    const record = Shift.saveBest(m.score);
    this.hud.showOverlay('gameover', {
      score: m.score, wave: m.wave, kills: m.kills, time: this.shift.clock(),
      left: h > 0 ? `${h} ч ${min} мин` : `${Math.max(1, min)} мин`,
      best: Shift.best(), record,
    });
    if(this.buried) document.getElementById('overlay-title')!.textContent='ПОД ЗАВАЛОМ';
  }

  /** После боя: герой погиб или смена окончена — зомби, двери и пар ещё живут, ввода нет. */
  private get afterShift(): boolean {
    return this.state === 'gameover' || this.state === 'victory';
  }

  /** Часы смены пробили полный час: бой часов; в полночь и за час до рассвета — подпись. */
  private onShiftHour(hour: number): void {
    if (hour >= CONFIG.shift.hours) return; // 06:00 — рассвет (onDawn)
    const clock = this.shift.clock(hour);
    const midnight = clock === '00:00';
    this.sound.chime(midnight ? 3 : 1);
    const left = CONFIG.shift.hours - hour;
    if (midnight) this.hud.showBanner('ПОЛНОЧЬ', `до рассвета ${left} ч`);
    else if (left === 1) this.hud.showBanner('ЧАС ДО РАССВЕТА', 'держитесь');
  }

  /**
   * 06:00 — рассвет, смена окончена: очки за смену, оставшиеся зомби валятся навзничь от
   * зари, через VICTORY_DELAY — экран итога.
   */
  private onDawn(): void {
    this.state = 'victory';
    this.victoryT = 0;
    this.input.fireHeld = false;
    this.camera.setAiming(false);
    this.camera.setOrbiting(false);
    this.weaponMenu.close(false);
    this.manager.score += CONFIG.shift.bonus;
    const sun = this.level.atmosphere.sunDir;
    this.manager.dawn(this.player.position, this.menuTmp.set(-sun.x, 0, -sun.z));
    this.hud.setDoorHint(null);
    this.hud.showBanner('РАССВЕТ', `смена окончена · +${CONFIG.shift.bonus}`);
    this.sound.dawn();
  }

  /** Итог смены — когда зомби упали. */
  private showVictory(): void {
    document.exitPointerLock();
    const m = this.manager;
    const record = Shift.saveBest(m.score);
    this.hud.showOverlay('victory', {
      score: m.score, wave: m.wave, kills: m.kills, bonus: CONFIG.shift.bonus, best: Shift.best(), record,
    });
  }

  /** Заставка: герой на месте MENU, лицом к камере (модель смотрит туда же, куда «рыскание»). */
  private placeMenuHero(dt: number): void {
    this.menuT += dt;
    const p = this.player;
    const y = this.level.groundHeightAt(MENU.pos.x, MENU.pos.z, 0.5);
    p.position.set(MENU.pos.x, y, MENU.pos.z);
    p.mesh.position.copy(p.position);
    // вперёд героя = к камере, повернуть к центру кадра (влево от камеры: −right = (−f.z, f.x))
    const f = MENU.face;
    const fx = f.x * Math.cos(MENU.turn) - f.z * Math.sin(MENU.turn);
    const fz = f.z * Math.cos(MENU.turn) + f.x * Math.sin(MENU.turn);
    p.mesh.rotation.set(0, Math.atan2(-fx, -fz), 0);
  }

  /**
   * Камера заставки: перед героем, чуть ниже глаз, медленно «дышит» по кругу.
   * Для телефона камера внутри ограждения лестницы, над заголовком виден портрет.
   */
  private applyMenuCamera(): void {
    const cam = this.camera.camera;
    const narrow = window.innerWidth / window.innerHeight < 1;
    const t = this.menuT;
    const sway = 0.07 * Math.sin(t * 0.33);
    const f = this.menuTmp.copy(MENU.face).applyAxisAngle(_menuUp, sway);
    const dist = (narrow ? 2.85 : MENU.dist) + 0.1 * Math.sin(t * 0.21);
    cam.fov = MENU.fov;
    cam.updateProjectionMatrix();
    const p = this.player.position;
    cam.position.set(p.x + f.x * dist, p.y + (narrow ? 1.25 : MENU.height) + 0.03 * Math.sin(t * 0.5), p.z + f.z * dist);
    // вправо от взгляда камеры (взгляд = −f): (f.z, 0, −f.x); смотрим левее героя
    const shift = narrow ? 0 : MENU.shift;
    this.menuLook.set(p.x - f.z * shift, p.y + (narrow ? 1.05 : MENU.lookY), p.z + f.x * shift);
    cam.lookAt(this.menuLook);
  }

  /**
   * Плавание: всплеск и звук, когда игрок входит в воду и выбирается из неё; круги от
   * плывущего; после выхода тело ещё WET_STEAM секунд парит на морозе.
   */
  private updateSwim(dt: number): void {
    const p = this.player.position;
    const swimming = this.level.isSwimming(p);
    if (swimming !== this.wasSwimming) {
      const at = this.menuTmp.set(p.x, this.level.waterYAt(p.x, p.z) + 0.05, p.z);
      this.effects.splash(at, swimming);
      this.sound.splash(swimming);
    }
    this.wasSwimming = swimming;
    if (swimming) {
      this.wetTime = WET_STEAM;
      // круги от плеч: каждые ~0,5 м пути, на месте («держится на воде») — раз в ~1,2 с
      this.swimTrail += Math.hypot(this.heroVel.x, this.heroVel.z) * dt;
      this.swimIdle += dt;
      if (this.swimTrail > 0.5 || this.swimIdle > 1.2) {
        this.ripples.add(p.x, p.z, this.swimTrail > 0.5 ? 0.7 : 0.4);
        this.swimTrail = 0;
        this.swimIdle = 0;
      }
    } else {
      this.wetTime = Math.max(0, this.wetTime - dt);
    }
  }

  /**
   * Пар изо рта у героя (и на заставке) и у зомби ближе BREATH_R к камере, пар от тела после
   * бассейна. В помещениях тепло — там пара нет (крыша или перекрытие над головой).
   */
  private updateVapor(dt: number, playing: boolean): void {
    const v = this.vapor;
    const p = this.player.position;
    const heroAlive = playing && !this.vehicle.driving && !this.player.health.isDead;
    const menu = this.state === 'menu';
    if ((menu || heroAlive) && this.breathHeld === 0) {
      const run = heroAlive && this.heroStep.run && this.player.speedNow > 2;
      if (v.due(this.player, dt, run) && !this.surface.roofed(p.x, p.z, p.y)) {
        this.player.mouthWorld(this.mouth, this.mouthFwd);
        this.carry.copy(menu ? _still : this.heroVel);
        v.exhale(this.mouth, this.mouthFwd, this.carry, this.exhaleBoost ? 1.6 : run ? 1.3 : 1);
        this.exhaleBoost = false;
      }
    }
    if (playing || this.afterShift) {
      const cam = this.camera.camera.position;
      const r = this.touchMode ? BREATH_R_LOW : BREATH_R;
      for (const z of this.manager.zombies) {
        if (z.isDead || z.position.distanceToSquared(cam) > r * r) continue;
        if (!v.due(z, dt, z.panting) || !z.mouthWorld(this.mouth, this.mouthFwd)) continue;
        if (this.surface.roofed(z.position.x, z.position.z, z.position.y)) continue;
        // после гибели героя зомби стоят — клубы не подхватывают их шаг
        this.carry.copy(this.mouthFwd).multiplyScalar(heroAlive ? z.pace : 0);
        v.exhale(this.mouth, this.mouthFwd, this.carry, z.panting ? 1.3 : 1);
      }
      // «после парной» парит всем телом: на улице, ближние к камере (не больше STEAM_MAX)
      let steaming = 0;
      const max = this.touchMode ? STEAM_MAX_LOW : STEAM_MAX;
      for (const z of this.manager.zombies) {
        if (steaming >= max) break;
        const k = z.steam;
        if (k <= 0 || z.position.distanceToSquared(cam) > STEAM_R * STEAM_R) continue;
        if (this.surface.roofed(z.position.x, z.position.z, z.position.y)) continue;
        z.moveVel(this.carry);
        if (!heroAlive) this.carry.set(0, 0, 0);
        v.bodySteam(dt, z.position, this.carry, k);
        steaming++;
      }
    }
    if (heroAlive && this.wetTime > 0 && !this.wasSwimming && !this.surface.roofed(p.x, p.z, p.y)) {
      v.bodySteam(dt, p, this.heroVel, this.wetTime / WET_STEAM);
    }
    v.update(dt);
  }

  /** Случайные стоны зомби: громкость по дистанции, звучит с той стороны, где зомби. */
  private updateGroans(dt: number): void {
    this.groanTimer -= dt;
    if (this.groanTimer > 0) return;
    this.groanTimer = 1.2 + Math.random() * 2.5;
    const alive = this.manager.zombies.filter((z) => !z.isDead);
    if (alive.length === 0) return;
    const z = alive[Math.floor(Math.random() * alive.length)];
    const dist = z.position.distanceTo(this.player.position);
    const p = z.position;
    if (dist < 45) this.sound.groan(Math.max(0.15, 1 - dist / 45), this.voiceAt.set(p.x, p.y + 1.6, p.z), z.voice);
  }

  private resolution() {
    const dpr = window.devicePixelRatio || 1;
    const pixels = Math.max(1, window.innerWidth * window.innerHeight);
    if (this.quality === 'eco') return Math.min(1, Math.max(0.65, Math.sqrt(1100000 / pixels)));
    if (this.quality === 'auto') return Math.min(Math.max(1, dpr), this.touchMode ? 1.5 : 2);
    // Сглаживание тонких кромок за счёт запаса пикселей на обычном дисплее.
    const cap = Math.sqrt((this.touchMode ? 3200000 : 5100000) / pixels);
    return Math.max(1, Math.min(cap, Math.max(1.25, dpr), this.touchMode ? 2 : 2.25));
  }

  private resizeWorld() {
    const a = this.res;
    a.max = a.cur = this.resolution();
    a.time = a.good = a.frames = 0;
    this.renderer.setPixelRatio(a.cur);
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.level.onResize(a.cur);
  }

  private adaptResolution(rawDt: number): void {
    if (this.quality !== 'auto') return;
    const a = this.res;
    if (this.debug || rawDt > 0.25) { a.frames = 0; a.time = 0; return; } // автотесты — фиксированное разрешение
    a.frames++;
    a.time += rawDt;
    if (a.time < 2) return;
    const fps = a.frames / a.time;
    a.frames = 0;
    a.time = 0;
    let next = a.cur;
    if (fps < 42 && a.cur > 0.9) {
      next = Math.max(0.9, a.cur - 0.12);
      a.good = 0;
    } else if (fps > 57 && a.cur < a.max) {
      if (++a.good >= 3) {
        next = Math.min(a.max, a.cur + 0.12);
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

  // Добровольная диагностика ?stats=1. Только локальные показатели за последние 2 секунды.
  private stats = new URLSearchParams(location.search).has('stats') ? document.createElement('output') : null;
  private intervals: number[] = [];
  private reportTime = 0;
  private reportFrame(dt: number) {
    const out = this.stats!;
    if (!out.isConnected) {
      out.style.cssText = 'position:fixed;bottom:4px;left:8px;z-index:90;padding:4px 8px;color:white;background:#071522dc;font:12px monospace;pointer-events:none';
      document.body.append(out);
      this.reportTime = performance.now() / 1000;
      out.textContent = 'Старт ' + this.reportTime.toFixed(1) + ' с';
      return;
    }
    if (document.hidden || dt > 1) { this.intervals.length = 0; return; }
    this.intervals.push(dt);
    const total = this.intervals.reduce((s,v) => s+v,0);
    if (total < 2) return;
    this.intervals.sort((a,b)=>a-b);
    const p95 = this.intervals[Math.ceil(this.intervals.length * .95)-1];
    out.textContent = 'Старт ' + this.reportTime.toFixed(1) + ' с · ' + (this.intervals.length/total).toFixed(1)
      + ' FPS · p95 ' + Math.round(p95*1000) + ' мс';
    this.intervals.length = 0;
  }

  private tick(): void {
    const rawDt = this.clock.getDelta();
    if (this.stats) this.reportFrame(rawDt);
    const dt = Math.min(rawDt, 0.05);
    this.adaptResolution(rawDt);
    const playing = this.state === 'playing';
    // меню оружия: игра стоит; после выбора — ещё до 0,8 с ждём захвата мыши без «ПАУЗЫ»
    if (this.relockWait > 0) this.relockWait = this.input.locked ? 0 : this.relockWait - rawDt;
    const inMenu = playing && (this.weaponMenu.isOpen || this.relockWait > 0);
    if (playing && !inMenu && this.input.freeMouse && this.input.wasPressed('Escape')) this.freePause = true;
    // без захвата мыши (запрещён браузером) пауза только по Esc, иначе — пока мышь не захвачена
    const paused = playing && !inMenu && !this.debug && !this.arena.done
      && (this.touchMode || this.input.freeMouse ? this.freePause : !this.input.locked);
    document.body.classList.toggle('paused', paused);
    this.lastPaused = paused;
    if (!playing || paused || inMenu || this.arena.down) {
      this.camera.setOrbiting(false);
      this.camera.setAiming(false);
      this.zoomToggle=false;
    }
    this.syncWeapon();

    if (playing && !paused && !inMenu && !this.arena.down) {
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
      // 1–5 — взять оружие сразу, колесо мыши — следующее/предыдущее
      if(this.input.wasPressed('KeyV')) this.camera.firstPerson=!this.camera.firstPerson;
      if(this.input.wasPressed('KeyE') && !this.ladder.active) {
        if(this.vehicle.hint) this.vehicle.toggle();
        else if(this.ladder.hint) this.ladder.begin();
        else this.level.doors.toggleNear(this.player.position);
      }
      const busy=this.vehicle.driving || this.ladder.active;
      for (let i = 0; i <= WEAPONS.length && !busy; i++) {
        if (this.input.wasPressed(`Digit${i + 1}`) || this.input.wasPressed(`Numpad${i + 1}`)) this.pickWeapon(i);
      }
      const orbiting = this.camera.isOrbiting;
      const available = !busy && !this.rpgSelected && !orbiting;
      const zoomable = available && this.weapon.targetDef.scope === true;
      if (!zoomable || this.input.aimHeld) this.zoomToggle = false;
      else if (this.input.wasPressed('KeyZ')) this.zoomToggle = !this.zoomToggle;
      const plus = this.input.wasPressed('Equal') || this.input.wasPressed('NumpadAdd');
      const minus = this.input.wasPressed('Minus') || this.input.wasPressed('NumpadSubtract');
      if (zoomable && (plus || minus) && !this.input.aimHeld) this.zoomToggle = true;
      const aiming = available && (this.input.aimHeld || this.zoomToggle);
      if (zoomable && aiming) {
        if (plus !== minus) this.camera.changeZoom(plus ? 1 : -1);
        else if (this.input.wheel) this.camera.changeZoom(-this.input.wheel, true);
      } else if (this.input.wheel && !busy) {
        const count=WEAPONS.length+1, current=this.rpgSelected ? count-1 : this.weapon.targetIndex;
        this.pickWeapon((current+Math.sign(this.input.wheel)+count)%count);
      }
      this.camera.setAiming(aiming && !this.rpgSelected && (!this.weapon.switching || this.weapon.def.id===this.weapon.targetDef.id));
      if (this.ladder.active) this.ladder.update(dt);
      else if (!busy) this.player.update(dt, this.weapon.reloading);
      this.player.showGear(!busy && !this.rpgSelected);
      this.heroVel.subVectors(this.player.position, this.heroPrev).divideScalar(Math.max(dt, 1e-3));
      if (this.heroVel.lengthSq() > 64) this.heroVel.set(0, 0, 0); // телепорт / рестарт — не скорость
      this.heroPrev.copy(this.player.position);
      this.updateSwim(dt);
      this.updateScopeSway(dt);
      this.weapon.listener.copy(this.player.position);
      this.shotCtx.moveK = this.player.speedNow / CONFIG.player.speed;
      this.shotCtx.airborne = !this.player.grounded;
      this.weapon.update(
        dt,
        !busy && !this.rpgSelected && this.input.fireHeld && !orbiting,
        !busy && !this.rpgSelected && this.input.wasPressed('KeyR'),
        this.camera,
        this.player.muzzleWorld(this.muzzleTmp),
        this.manager.zombies,
        this.shotCtx
      );
      // часы смены идут, пока герой жив; 06:00 — рассвет, смена окончена
      if (!this.arena.active && !this.exploring) {
        if (!this.player.health.isDead && this.shift.update(dt)) this.onDawn();
        this.manager.update(dt, this.player.position, !this.player.health.isDead, this.vehicle);
        this.pickups.update(dt, this.player.position, this.player.health);
        this.updateGroans(dt);
      }
      // E (или кнопка «ДВЕРЬ») — закрыть/открыть ближайшую дверь
      const door = this.player.health.isDead ? null : this.level.doors.nearest(this.player.position);
      this.hud.setDoorHint(this.ladder.active ? null : this.vehicle.hint ?? this.ladder.hint ?? (door ? door.open : null));
    } else if (playing && !paused && this.arena.down) {
      if (this.player.health.isDead) this.player.updateDeath(dt);
      this.hud.setDoorHint(null);
    } else if (this.state === 'gameover') {
      // зомби добредают — камера смотрит на последствия
      this.player.updateDeath(dt);
      this.manager.update(dt, this.player.position, false);
    } else if (this.state === 'victory') {
      // рассвет: герой стоит, зомби валятся с ног; потом — итог смены
      this.player.tickIdle(dt);
      this.manager.update(dt, this.player.position, false);
      this.victoryT += dt;
      if (this.victoryT >= VICTORY_DELAY && this.hud.overlayMode !== 'victory') this.showVictory();
    } else if (inMenu) {
      this.player.tickIdle(dt);
    } else if (paused) {
      this.player.tickIdle(dt);
      this.hud.showOverlay('pause', {
        score: this.manager.score,
        wave: this.manager.wave,
        kills: this.manager.kills,
        time: this.shift.clock(),
      });
    } else if (this.state === 'menu') {
      this.placeMenuHero(dt);
      this.player.tickIdle(dt); // в меню модель дышит, а не стоит в T-позе
    }

    if (!playing || paused || inMenu) this.hud.setDoorHint(null);
    // створки движутся и под напором зомби поддаются (и после гибели игрока)
    if (!paused && !inMenu) {
      this.zpos.length = 0;
      for (const z of this.manager.zombies) if (!z.isDead) this.zpos.push(z.position);
      this.level.doors.update(dt, this.zpos, this.clock.elapsedTime);
      if (playing || this.afterShift) {
        this.fillPushers();
        this.loungers?.update(dt, this.pushers);
        this.level.loose.update(dt, this.pushers);
      }
      if (playing || this.afterShift) {
        const alive = playing && !this.player.health.isDead;
        this.heroStep.grounded = !this.vehicle.driving && this.player.grounded && !this.level.isSwimming(this.player.position);
        this.heroStep.run = this.input.isDown('ShiftLeft') && !this.camera.isAiming;
        this.steps.update(dt, alive ? this.heroStep : null, this.zpos, this.player.position);
        this.wading.update(dt, this.manager.zombies, this.player.position, alive && this.wasSwimming, this.player.position);
      }
      this.updateVapor(dt, playing);
      this.ripples.update(dt, this.player.position);
    }
    if (!paused && !inMenu) this.cover.update(dt);
    this.arena.update(dt, this.clock.elapsedTime, this.state === 'playing' && !paused && !inMenu);
    this.vehicle.update(!paused || this.arena.active ? dt : 0,playing && !paused && !inMenu && !this.arena.down,
      this.exploring || this.arena.active ? undefined : this.manager.zombies);
    this.sound.engine(this.vehicle.driving && playing && !paused && !this.arena.down,this.vehicle.speed);
    this.camera.driving=this.vehicle.driving;
    this.player.mesh.scale.y=playing && this.level.atSill(this.player.position) ? .77 : 1;
    this.camera.update(dt, this.player.position, this.player.grounded);
    this.level.car.driverView(this.camera.inCabin,this.vehicle.speed,this.vehicle.steering);
    this.player.mesh.visible=(!this.camera.atEyes && !this.camera.isScoped && !this.vehicle.driving) || this.player.health.isDead;
    this.demolition.update((paused || inMenu) && !this.arena.active ? 0 : dt,
      playing && !paused && !inMenu && !this.arena.down && !this.arena.done &&
      !this.camera.isOrbiting && !this.player.health.isDead);
    if (this.state === 'menu') this.applyMenuCamera();
    // объёмный звук: слушатель — голова героя, «вперёд» — взгляд камеры (что слева на экране — слева в ушах)
    this.camera.camera.getWorldDirection(this.earFwd);
    const ear = this.player.position;
    this.sound.setListener(ear.x, ear.y + 1.6, ear.z, this.earFwd.x, this.earFwd.z);
    if (this.input.wasPressed('KeyM') && !(document.activeElement instanceof HTMLInputElement)) this.toggleMusic();
    this.updateAudio(paused, inMenu);
    if (!inMenu) this.effects.update(dt);
    if (!inMenu && !paused) this.shells.update(dt, this.player.position);
    if (!inMenu && !paused) this.glass.update(dt);
    updateWind(this.clock.elapsedTime); // ветер: деревья, пар бассейнов, пар изо рта
    if (playing) this.branchSnow.update(this.clock.elapsedTime, this.player.position);
    else this.branchSnow.mesh.visible = false;
    this.level.update(this.clock.elapsedTime, this.player.position); // вода и пар — и на паузе, и в меню; тени — у игрока
    const w = this.weapon;
    const ammo = w.switching
      ? `${w.mags[w.targetIndex]} / ∞`
      : w.reloading
        ? (w.def.perShell ? `ЗАРЯЖАЮ ${w.mag} / ${w.def.magSize}` : 'ПЕРЕЗАРЯДКА…')
        : `${w.mag} / ∞`;
    // круг прицела — по настоящему разбросу: угол → пиксели при текущем угле обзора
    const halfFov = THREE.MathUtils.degToRad(this.camera.camera.fov) / 2;
    const spread = w.spreadNow(this.camera.isAiming, this.shotCtx);
    const crossPx = THREE.MathUtils.clamp((2 * spread / Math.tan(halfFov)) * (window.innerHeight / 2) + 8, 12, 130);
    this.hud.update(dt, {
      hp: this.player.health.current,
      maxHp: this.player.health.max,
      ammo: this.vehicle.driving?Math.round(Math.abs(this.vehicle.speed)*3.6)+' км/ч':this.rpgSelected?(this.demolition.ready?'ГОТОВ':'ЗАРЯДКА…'):ammo,
      reloading: !this.rpgSelected && w.reloading,
      weaponName: this.vehicle.driving ? 'W205' : MODEL_NAMES[this.rpgSelected ? 'rpg' : w.targetDef.id],
      weaponClass: this.vehicle.driving ? '' : this.rpgSelected ? 'РПГ' : w.targetDef.name,
      scopeZoom: this.camera.scopeZoom,
      zoomable: !this.vehicle.driving && !this.rpgSelected && !!w.targetDef.scope,
      crossPx,
      scoped: this.camera.isScoped,
      wave: this.manager.wave,
      score: this.manager.score,
      threat: this.manager.remainingThreat,
      aiming: this.camera.isAiming,
      inGame: playing && !paused && !inMenu && !this.arena.down,
      zombiesLoading: Zombie.loading,
      clock: this.shift.clock(),
      shiftK: this.shift.progress,
    });
    if (this.exploring && this.input.wasPressed('KeyP') && !document.querySelector('dialog[open]')) this.photoPending = true;
    this.input.endFrame();
    // Скрытому меню и паузе не нужны зеркала и карта теней каждый кадр.
    // Логика комнаты и обработка ввода остаются в обычном цикле.
    if (document.hidden && !this.arena.active && (!playing || paused) && !this.photoPending) {
      if (this.clock.elapsedTime - this.lastIdleDraw < .20) return;
      this.lastIdleDraw = this.clock.elapsedTime;
    }
    this.night.apply(this.shift.hours);
    const feet = this.player.position;
    this.night.adaptEye(dt, playing && this.indoorAt(feet.x, feet.y, feet.z));
    if ((this.shadowFrame++ & 1) === 0) this.renderer.shadowMap.needsUpdate = true;
    this.scene.updateMatrixWorld();
    syncLamps(this.camera.camera.position); // фонари, свет зала, вспышка — в шейдеры
    this.level.car.reflectBehind(this.renderer,this.scene,this.photoPending,this.touchMode);
    if (this.exploring && this.photoPending) {
      this.photoPending = false;
      this.takePhoto();
    }
    this.level.reflectWindows(this.renderer, this.scene, this.camera.camera, this.quality === 'sharp' && !this.touchMode);
    this.renderer.render(this.scene, this.camera.camera);
    if(playing && this.camera.atEyes) (this.hands??=new FirstPerson()).draw(this,dt);
  }

  // Копируем только 3D-кадр. После снимка восстанавливаем обычную сцену до показа игроку.
  private takePhoto() {
    const { renderer, player } = this;
    const visible = player.mesh.visible;
    try {
      player.mesh.visible = false;
      this.level.reflectWindows(renderer, this.scene, this.camera.camera, this.quality === 'sharp' && !this.touchMode, true);
      renderer.shadowMap.needsUpdate = true;
      renderer.render(this.scene, this.camera.camera);
      renderer.domElement.toBlob(blob => {
        if (!blob) return;
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.href = url;
        link.download = 'Baden-' + Date.now() + '.jpg';
        link.click();
        window.setTimeout(() => URL.revokeObjectURL(url), 30000);
      }, 'image/jpeg', .96);
    } finally {
      player.mesh.visible = visible;
      renderer.shadowMap.needsUpdate = true;
    }
  }

  /** Кто толкает шезлонги и подвижные предметы: живой герой и живые зомби (объекты переиспользуются). */
  private fillPushers(): void {
    let n = 0;
    const put = (pos: THREE.Vector3, r: number) => {
      const p = this.pushers[n];
      if (p) { p.pos = pos; p.r = r; } else this.pushers[n] = { pos, r };
      n++;
    };
    if (!this.player.health.isDead && !this.vehicle.driving) put(this.player.position, CONFIG.player.radius * 0.85);
    if(!this.vehicle.flooded) for(const p of this.vehicle.contacts) put(p,.88);
    for (const z of this.manager.zombies) if (!z.isDead) put(z.position, CONFIG.zombie.radius * 0.9);
    this.pushers.length = n;
  }

  /** Отладочный выстрел (для автопроверок в ?debug=1). */
  debugShoot(): void {
    this.weapon.shoot(this.camera, this.player.muzzleWorld(this.muzzleTmp), this.manager.zombies, this.shotCtx);
  }
}

const _menuUp = new THREE.Vector3(0, 1, 0);
/** Нулевая скорость: герой на заставке стоит на месте. */
const _still = new THREE.Vector3();
