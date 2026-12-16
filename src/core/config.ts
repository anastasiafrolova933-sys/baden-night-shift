// Все игровые константы в одном месте — для быстрой балансировки.
import map from '../arena/map.json';
export const CONFIG = {
  player: {
    speed: 5.2,
    sprintSpeed: 7.4,
    aimSpeed: 2.8,
    jumpSpeed: 7,
    gravity: 20,
    radius: 0.42,
    height: 1.75,
    maxHp: 100,
    regenDelay: 6,   // сек без урона до начала регенерации
    regenRate: 5,    // HP в секунду
    waterSlow: 0.55, // множитель скорости в бассейне
  },
  camera: {
    sens: 0.0023,
    dist: 4.4,
    aimDist: 2.1,
    shoulder: 0.6,
    aimShoulder: 0.85,
    height: 1.55,
    minPitch: -1.15,
    maxPitch: 1.3,
    fov: 70,
    aimFov: 56,
  },
  zombie: {
    baseHp: 35,
    hpPerWave: 6,
    dmg: 10,
    attackRange: 1.8,
    attackInterval: 1.0,
    hitMoment: 0.45,     // доля цикла атаки, на которой засчитывается удар
    baseSpeedMin: 1.6,
    baseSpeedMax: 2.6,   // ранние волны — медленные шаркуны
    speedPerWave: 0.09,  // с волнами появляются «бегуны»
    radius: 0.42,
    maxHitHeight: 1.5,   // выше этой разницы высот зомби не достаёт
  },
  waves: {
    baseCount: 3,
    perWave: 2,
    spawnInterval: 0.4,
    intermission: 4,
    firstDelay: 1.5,
    clearBonus: 50,
    clearHeal: 20,       // лечение за зачистку волны
    killScore: 10,       // + wave*2 сверху
    spawnRadius: 28,   // желаемое расстояние появления от игрока
    maxAlive: 35,        // предохранитель по толпе
  },
  pickups: {
    dropChance: 0.16,
    healAmount: 25,
    lifetime: 20,
  },
  // смена 22:00 → 06:00 (с 07.12.2026): продержался до рассвета — финал смены
  shift: {
    startHour: 22,
    hours: 8,
    hourSeconds: 75,     // час смены — столько секунд игры (вся смена — 10 минут)
    bonus: 500,          // очков за смену, отработанную до утра
  },
  // прямоугольник, в который вписан забор-«Г» (см. FENCE в Level.ts): x от −west до east,
  // z от −north (северо-восток с крылом и бассейном выплыва) до south
  arena: map.bounds,
};

// ── Оружие (с 05.12.2026 — пять видов, меню на B, клавиши 1–5) ─────────────────────────
// Модели и значки — в player/Arsenal.ts, стрельба — в player/Weapon.ts.

export type WeaponId = 'rifle' | 'smg' | 'shotgun' | 'sniper' | 'lmg';
/** Какая гильза летит из окна: винтовочная, пистолетная, гильза дроби, крупнокалиберная. */
export type ShellKind = 'rifle' | 'pistol' | 'shotgun' | 'magnum';

// Игровые имена не меняют идентификаторы сохранений и сетевой игры.
export const MODEL_NAMES: Record<WeaponId | 'rpg', string> = {
  rifle: 'Иней', smg: 'Рысь', shotgun: 'Гром', sniper: 'Полюс', lmg: 'Тайга', rpg: 'Метеор',
};

export interface WeaponDef {
  id: WeaponId;
  name: string;
  desc: string;
  /** Урон одной пули (у дробовика — одной дробины). */
  damage: number;
  /** Пуль за выстрел (дробовик — дробины в снопе). */
  pellets: number;
  /** Множитель урона в голову. */
  headMul: number;
  /** Секунд между выстрелами. */
  interval: number;
  magSize: number;
  /** Перезарядка, с: полная — или на один патрон, если perShell. */
  reloadTime: number;
  /** Дробовик: патроны по одному (огонь прерывает перезарядку), reloadStart — подготовка. */
  perShell?: boolean;
  reloadStart?: number;
  /** Разброс, рад: от бедра и в прицеле. */
  spreadHip: number;
  spreadAim: number;
  /** Очередь раскачивает ствол: + к разбросу за выстрел, предел; спадает за ~0,4 с. */
  bloom: number;
  bloomMax: number;
  range: number;
  /** Падение урона: с дистанции [0] до [1] — до доли [2]. */
  falloff: [number, number, number];
  /** Сколько зомби пуля прошивает насквозь (стекло пробивают все). */
  pierce: number;
  /** Отдача: подброс ствола и увод вбок, рад. */
  recoil: number;
  recoilYaw: number;
  /** Толчок зомби попаданием, м/с. */
  knock: number;
  /** Множитель скорости ходьбы с этим оружием. */
  move: number;
  /** Камера в прицеле: угол обзора, дистанция, плечо; scope — оптика (чёрное кольцо). */
  aimFov: number;
  aimDist: number;
  aimShoulder: number;
  scope?: boolean;
  /** Помповое цевьё / продольный затвор: через сколько секунд после выстрела, 0 — автоматика. */
  cycleAt: number;
  shell: ShellKind;
  /** Яркость вспышки у дула. */
  flash: number;
  /** Для карточки в меню, 0…1: урон, темп, точность, дальность, подвижность. */
  card: [number, number, number, number, number];
}

export const WEAPONS: readonly WeaponDef[] = [
  {
    id: 'rifle', name: 'АВТОМАТ', desc: 'Универсальная модель для смены',
    damage: 26, pellets: 1, headMul: 2, interval: 0.115, magSize: 30, reloadTime: 2.1,
    spreadHip: 0.02, spreadAim: 0.004, bloom: 0.003, bloomMax: 0.02, range: 120, falloff: [60, 120, 0.7],
    pierce: 0, recoil: 0.0065, recoilYaw: 0.004, knock: 1.1, move: 1,
    aimFov: 56, aimDist: 2.1, aimShoulder: 0.85, cycleAt: 0, shell: 'rifle', flash: 60,
    card: [0.45, 0.62, 0.7, 0.7, 0.75],
  },
  {
    id: 'smg', name: 'ПИСТОЛЕТ-ПУЛЕМЁТ', desc: 'Лёгкий и скорострельный, бьёт вблизи',
    damage: 17, pellets: 1, headMul: 2, interval: 0.068, magSize: 32, reloadTime: 1.8,
    spreadHip: 0.028, spreadAim: 0.009, bloom: 0.0035, bloomMax: 0.025, range: 70, falloff: [18, 45, 0.55],
    pierce: 0, recoil: 0.0042, recoilYaw: 0.005, knock: 0.6, move: 1.08,
    aimFov: 60, aimDist: 2.2, aimShoulder: 0.8, cycleAt: 0, shell: 'pistol', flash: 40,
    card: [0.3, 0.95, 0.5, 0.4, 1],
  },
  {
    id: 'shotgun', name: 'ДРОБОВИК', desc: 'Сбивает зомби с ног вблизи',
    damage: 13, pellets: 9, headMul: 1.5, interval: 0.85, magSize: 7, reloadTime: 0.48,
    perShell: true, reloadStart: 0.35,
    spreadHip: 0.06, spreadAim: 0.045, bloom: 0, bloomMax: 0, range: 45, falloff: [8, 28, 0.25],
    pierce: 0, recoil: 0.035, recoilYaw: 0.01, knock: 0.9, move: 0.95,
    aimFov: 60, aimDist: 2.3, aimShoulder: 0.85, cycleAt: 0.32, shell: 'shotgun', flash: 110,
    card: [0.85, 0.2, 0.2, 0.25, 0.8],
  },
  {
    id: 'sniper', name: 'СНАЙПЕРСКАЯ ВИНТОВКА', desc: 'Зум 2×–8× · Колесо или клавиши − и +',
    damage: 150, pellets: 1, headMul: 2.5, interval: 1.3, magSize: 5, reloadTime: 2.6,
    spreadHip: 0.045, spreadAim: 0.0003, bloom: 0, bloomMax: 0, range: 200, falloff: [200, 200, 1],
    pierce: 3, recoil: 0.045, recoilYaw: 0.008, knock: 3, move: 0.85,
    aimFov: 14, aimDist: 1.4, aimShoulder: 0.5, scope: true, cycleAt: 0.45, shell: 'magnum', flash: 90,
    card: [1, 0.1, 1, 1, 0.55],
  },
  {
    id: 'lmg', name: 'ПУЛЕМЁТ', desc: 'Короб на 100 патронов, тяжёлый — медленнее ходить',
    damage: 24, pellets: 1, headMul: 2, interval: 0.085, magSize: 100, reloadTime: 4.4,
    spreadHip: 0.034, spreadAim: 0.011, bloom: 0.002, bloomMax: 0.03, range: 130, falloff: [70, 130, 0.7],
    pierce: 1, recoil: 0.0055, recoilYaw: 0.006, knock: 1.3, move: 0.78,
    aimFov: 54, aimDist: 2, aimShoulder: 0.85, cycleAt: 0, shell: 'rifle', flash: 70,
    card: [0.45, 0.75, 0.45, 0.75, 0.45],
  },
];
