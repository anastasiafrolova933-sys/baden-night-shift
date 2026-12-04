// Все игровые константы в одном месте — для быстрой балансировки.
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
  weapon: {
    damage: 26,
    fireInterval: 0.125,
    magSize: 30,
    reloadTime: 1.4,
    spreadHip: 0.02,
    spreadAim: 0.004,
    range: 90,
    recoil: 0.0065,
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
  // прямоугольник, в который вписан забор-«Г» (см. FENCE в Level.ts): x от −west до east,
  // z от −north (северо-восток с крылом и бассейном выплыва) до south
  arena: { west: 32, east: 68, north: 58, south: 32 },
};
