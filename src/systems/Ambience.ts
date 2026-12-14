import type { PoolSpec } from '../world/Water';

// Фон по зонам (с 07.12.2026, план недели, сб «Атмосфера»): тишины нет, звук меняется по
// зонам. Всё синтезом WebAudio — без файлов. Подложки играют всё время, громкость слоёв раз в
// ~0,1 с ставит update() по месту героя (плавно, без ступенек):
// - улица: ветер — те же порывы, что качают лес (Wind.ts), в сильный порыв посвистывает;
//   шелест хвои — громче у забора, за которым лес; гул трассы за лесом на западе и редкие
//   машины по ней (слышно, как проезжают слева направо, с эффектом Доплера), ночью реже;
// - бассейны: плеск у бортика (в воде — громче), гул фильтров (у крытых чаш БК сильнее), вода
//   из «гусаков» и бурление массажных струй — с той стороны, где они;
// - в корпусе: вентиляция (низкий гул, шелест воздуха из решёток, сетевой фон), улица — глухо,
//   как через стены; в сауне — тихо, потрескивают камни каменки;
// - к рассвету (с 05:15) у леса просыпаются синицы и снегири.
// Уличное и крытое — на двух шинах со «стеной» (срез верха и тише): герой под крышей — уличная
// шина за стеной, на улице — крытая. Работает и в OfflineAudioContext (проверка уровней по
// зонам и запись образца — tools/scenes/make_amb.mjs).

/** Что фону нужно знать об уровне (один раз). */
export interface AmbienceWorld {
  pools: ReadonlyArray<PoolSpec>;
  waterY: number;
  /** Где падает вода «гусаков» и бурлят массажные струи. */
  jets: ReadonlyArray<{ x: number; z: number; r: number }>;
  /** Забор арены — за ним лес. */
  fence: ReadonlyArray<readonly [number, number]>;
  /** Крыша над точкой (y — высота ног или зеркала воды). */
  roofed: (x: number, z: number, y: number) => boolean;
}

/** Где герой и что вокруг — каждый кадр из Game (объект переиспользуется). */
export interface AmbienceState {
  /** Голова героя. */
  x: number;
  y: number;
  z: number;
  /** Взгляд камеры по горизонтали (лево/право в ушах — как у Sound.place). */
  fx: number;
  fz: number;
  indoor: boolean;
  sauna: boolean;
  swimming: boolean;
  /** Порыв ветра у героя (windGustAt, 0,45…1,55). */
  gust: number;
  /** Часов смены (0 — 22:00, 8 — 06:00). */
  hours: number;
  /** 1 — игра, меньше — пауза (приглушить). */
  duck: number;
}

/**
 * Громкость слоёв (до LEVEL и master 0,32 в Sound). Подобрана офлайн-замером по зонам
 * (make_amb.mjs, взвешивание по слуху «A», дБ полной шкалы): площадь ≈ −51, у воды −43…−38,
 * холл −48, сауна −55 — ниже стона зомби в 30 м (−49) и рядом со своим шагом (−55), выстрел −30
 * (макс. за 50 мс). Шипение вентиляции и хвои — тихо: в полосе 2–3 кГц слышны шаги зомби.
 */
const MIX = {
  wind: 0.5,
  whistle: 0.2,
  pine: 0.22,
  road: 0.9,
  roadHiss: 0.35,
  lap: 0.9,
  trickle: 0.35,
  hum: 0.035,
  humNoise: 0.3,
  jet: 0.55,
  vent: 0.55,
  ventHiss: 0.15,
  mains: 0.01,
  saunaHum: 0.012,
  car: 0.9,
  bird: 0.16,
  crackle: 0.45,
};
/** Общая громкость фона. */
const LEVEL = 0.56;
/** Как часто пересчитывать громкость слоёв, с; сглаживание (постоянная времени), с. */
const TICK = 0.1;
const TAU = 0.3;
/** Трасса за лесом на западе: машин не видно, только слышно. Линия x = HIGHWAY_X. */
const HIGHWAY_X = -64;
const HIGHWAY_Z = 150;
const SOUND_SPEED = 343;
/** Машин в час по ходу ночи (доля от вечера): [часов смены, доля]. */
const TRAFFIC: ReadonlyArray<readonly [number, number]> = [
  [0, 1], [1, 0.75], [2, 0.45], [3, 0.3], [6, 0.28], [7, 0.5], [8, 0.85],
];
/** С какого часа смены поют птицы (05:15) и когда в полную силу (05:45). */
const BIRDS_FROM = 7.25;
const BIRDS_FULL = 7.75;

/**
 * Параметр — пересчёт раз в блок звука (128 отсчётов), а не на каждый отсчёт: для плавных
 * изменений (громкость слоя, срез фильтра) разницы на слух нет, а работы звуку в разы меньше.
 * Где браузер так не умеет — остаётся как было.
 */
export function kRate(p: AudioParam): void {
  try {
    p.automationRate = 'k-rate';
  } catch { /* у этого параметра частота фиксирована */ }
}

function traffic(h: number): number {
  for (let i = 0; i + 1 < TRAFFIC.length; i++) {
    const [h0, k0] = TRAFFIC[i];
    const [h1, k1] = TRAFFIC[i + 1];
    if (h <= h1) return k0 + (k1 - k0) * Math.max(0, (h - h0) / (h1 - h0));
  }
  return TRAFFIC[TRAFFIC.length - 1][1];
}

/** Расстояние от точки до края зеркала воды (скруглённый прямоугольник, с поворотом); над водой — 0. */
function rimDistance(p: PoolSpec, x: number, z: number): number {
  let dx = x - p.x;
  let dz = z - p.z;
  if (p.rot) {
    const c = Math.cos(p.rot);
    const s = Math.sin(p.rot);
    const lx = dx * c + dz * s;
    dz = -dx * s + dz * c;
    dx = lx;
  }
  const r = Math.min(p.radius, p.w / 2, p.d / 2);
  const qx = Math.abs(dx) - p.w / 2 + r;
  const qz = Math.abs(dz) - p.d / 2 + r;
  const out = Math.hypot(Math.max(qx, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qz), 0) - r;
  return Math.max(0, out);
}

function segDistance(x: number, z: number, ax: number, az: number, bx: number, bz: number): number {
  const vx = bx - ax;
  const vz = bz - az;
  const t = Math.max(0, Math.min(1, ((x - ax) * vx + (z - az) * vz) / (vx * vx + vz * vz || 1)));
  return Math.hypot(x - ax - vx * t, z - az - vz * t);
}

/** Бесшовный по кругу шум (стык сведён наплывом равной мощности), RMS 0,2. */
function makeNoise(ctx: BaseAudioContext, kind: 'white' | 'pink' | 'brown', sec: number): AudioBuffer {
  const sr = ctx.sampleRate;
  const len = Math.floor(sr * sec);
  const fade = Math.floor(sr * 0.2);
  const raw = new Float32Array(len + fade);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, last = 0;
  for (let i = 0; i < raw.length; i++) {
    const w = Math.random() * 2 - 1;
    if (kind === 'white') {
      raw[i] = w;
    } else if (kind === 'pink') {
      // фильтр П. Келлета: −3 дБ на октаву
      b0 = 0.99886 * b0 + w * 0.0555179;
      b1 = 0.99332 * b1 + w * 0.0750759;
      b2 = 0.969 * b2 + w * 0.153852;
      b3 = 0.8665 * b3 + w * 0.3104856;
      b4 = 0.55 * b4 + w * 0.5329522;
      b5 = -0.7616 * b5 - w * 0.016898;
      raw[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362;
      b6 = w * 0.115926;
    } else {
      // «коричневый»: −6 дБ на октаву (интеграл с утечкой — без ухода в постоянную)
      last = (last + 0.02 * w) / 1.02;
      raw[i] = last;
    }
  }
  const buf = ctx.createBuffer(1, len, sr);
  const d = buf.getChannelData(0);
  d.set(raw.subarray(0, len));
  for (let i = 0; i < fade; i++) {
    const a = (i / fade) * (Math.PI / 2);
    d[i] = raw[i] * Math.sin(a) + raw[len + i] * Math.cos(a);
  }
  let mean = 0;
  for (let i = 0; i < len; i++) mean += d[i];
  mean /= len;
  let s2 = 0;
  for (let i = 0; i < len; i++) {
    d[i] -= mean;
    s2 += d[i] * d[i];
  }
  const k = 0.2 / Math.sqrt(s2 / len || 1);
  for (let i = 0; i < len; i++) d[i] *= k;
  return buf;
}

interface Bus {
  sum: GainNode;
  wall: BiquadFilterNode;
  lvl: GainNode;
}

/** Плеск и гул фильтров у ближайшей чаши одного вида (уличной или крытой). */
interface PoolBed {
  slosh: GainNode;
  g: GainNode;
  hum: GainNode;
}

/** Вода «гусаков» / бурление струй — с той стороны, где ближайшая. */
interface JetBed {
  g: GainNode;
  pan: StereoPannerNode | null;
}

interface Car {
  t0: number;
  z0: number;
  dir: number;
  v: number;
  f0: number;
  end: number;
  eng: OscillatorNode;
  eng2: OscillatorNode;
  tyre: AudioBufferSourceNode;
  lp: BiquadFilterNode;
  pan: StereoPannerNode | null;
  g: GainNode;
}

export class Ambience {
  private ctx: BaseAudioContext | null = null;
  private white!: AudioBuffer;
  private pink!: AudioBuffer;
  private brown!: AudioBuffer;
  private bus!: GainNode;
  private outB!: Bus;
  private inB!: Bus;
  private windLp!: BiquadFilterNode;
  private windG!: GainNode;
  private whistleBp!: BiquadFilterNode;
  private whistleG!: GainNode;
  private pineG!: GainNode;
  private roadG!: GainNode;
  private poolOut!: PoolBed;
  private poolIn!: PoolBed;
  private jetOut!: JetBed;
  private jetIn!: JetBed;
  private ventG!: GainNode;
  private saunaG!: GainNode;
  private cars: Car[] = [];
  private nextCar = 0;
  private nextBird = 0;
  private nextCrackle = 0;
  private nextSlosh = 0;
  private last = -1;
  /** Последняя заданная цель каждого параметра (update не повторяет ту же). */
  private readonly targets = new Map<AudioParam, number>();
  /** Чаша / струя под крышей (крытые — в БК): считается один раз в start. */
  private poolRoofed: boolean[] = [];
  private jetRoofed: boolean[] = [];
  /** Сейчас (для проверок ?debug): громкость слоёв после последнего пересчёта. */
  readonly now = { wind: 0, pine: 0, road: 0, poolOut: 0, poolIn: 0, jetOut: 0, jetIn: 0, vent: 0, cars: 0, indoor: false };

  constructor(private readonly world: AmbienceWorld) {}

  get started(): boolean {
    return this.ctx !== null;
  }

  /** Собрать подложки (после первого клика — когда звук разрешён). out — master у Sound. */
  start(ctx: BaseAudioContext, out: AudioNode): void {
    if (this.ctx) return;
    this.ctx = ctx;
    const w = this.world;
    this.poolRoofed = w.pools.map((p) => w.roofed(p.x, p.z, w.waterY));
    this.jetRoofed = w.jets.map((j) => w.roofed(j.x, j.z, w.waterY));
    this.white = makeNoise(ctx, 'white', 1);
    this.pink = makeNoise(ctx, 'pink', 4);
    this.brown = makeNoise(ctx, 'brown', 4);
    this.bus = this.gn(0);
    this.bus.connect(out);
    this.outB = this.makeBus();
    this.inB = this.makeBus();

    // --- улица: ветер, свист порыва, хвоя, трасса -----------------------------------------
    const brownA = this.src(this.brown, 1);
    const pinkA = this.src(this.pink, 1);
    this.windLp = this.bq('lowpass', 400, 0.6);
    this.windG = this.gn(0);
    brownA.connect(this.windLp).connect(this.windG).connect(this.outB.sum);
    this.whistleBp = this.bq('bandpass', 700, 5);
    this.whistleG = this.gn(0);
    pinkA.connect(this.whistleBp).connect(this.whistleG).connect(this.outB.sum);
    const pineHp = this.bq('highpass', 1900, 0.6);
    this.pineG = this.gn(0);
    pinkA.connect(pineHp).connect(this.pineG).connect(this.outB.sum);
    this.roadG = this.gn(0);
    const roadLp = this.bq('lowpass', 130, 0.7);
    brownA.connect(roadLp).connect(this.roadG);
    const roadBp = this.bq('bandpass', 320, 0.6);
    const roadHiss = this.gn(MIX.roadHiss);
    pinkA.connect(roadBp).connect(roadHiss).connect(this.roadG);
    this.roadG.connect(this.outB.sum);

    // --- бассейны: плеск и фильтры у уличных и у крытых чаш --------------------------------
    this.poolOut = this.makePool(this.outB, 0.97);
    this.poolIn = this.makePool(this.inB, 1.03);
    this.jetOut = this.makeJet(this.outB, false);
    this.jetIn = this.makeJet(this.inB, true);

    // --- корпус: вентиляция и сетевой фон; сауна — гул нагревателя -------------------------
    this.ventG = this.gn(0);
    const brownB = this.src(this.brown, 0.93);
    const ventLp = this.bq('lowpass', 170, 0.6);
    brownB.connect(ventLp).connect(this.ventG);
    const pinkD = this.src(this.pink, 1.06);
    const ventBp = this.bq('bandpass', 1400, 0.45);
    const ventHiss = this.gn(MIX.ventHiss);
    pinkD.connect(ventBp).connect(ventHiss).connect(this.ventG);
    const mains = this.gn(MIX.mains);
    this.tones(50, [1, 0.6, 0.25]).connect(mains); // 50, 100 и 150 Гц
    mains.connect(this.ventG);
    this.ventG.connect(this.inB.sum);
    this.saunaG = this.gn(0);
    const heater = this.osc('triangle', 100);
    const heaterLp = this.bq('lowpass', 260, 0.7);
    heater.connect(heaterLp).connect(this.saunaG).connect(this.inB.sum);

    const t = ctx.currentTime;
    this.nextCar = t + 4 + Math.random() * 8;
    this.nextBird = t;
    this.nextCrackle = t;
    this.nextSlosh = t;
  }

  /** Каждый кадр: громкость слоёв (раз в TICK), машины, птицы, каменка — с запасом вперёд. */
  update(s: AmbienceState): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    this.events(now, s);
    if (this.last >= 0 && now - this.last < TICK) return;
    const snap = this.last < 0;
    this.last = now;
    // новая цель — только если она заметно другая: лишние события автоматизации — лишняя работа звуку
    const set = (p: AudioParam, v: number, tau = TAU) => {
      const was = this.targets.get(p);
      if (!snap && was !== undefined && Math.abs(v - was) <= 0.003 * Math.max(Math.abs(v), Math.abs(was)) + 1e-5) return;
      this.targets.set(p, v);
      if (snap) p.setValueAtTime(v, now);
      else p.setTargetAtTime(v, now, tau);
    };
    const n = this.now;
    n.indoor = s.indoor;
    set(this.bus.gain, s.duck * LEVEL, 0.25);

    // стены: под крышей улица глухо и тише, на улице — крытое глухо
    set(this.outB.wall.frequency, s.indoor ? 380 : 20000, 0.25);
    set(this.outB.lvl.gain, s.indoor ? 0.5 : 1, 0.25);
    set(this.inB.wall.frequency, s.indoor ? 20000 : 800, 0.25);
    set(this.inB.lvl.gain, s.indoor ? 1 : 0.55, 0.25);

    // ветер: порыв 0,45…1,55 → 0…1; сильнее — громче и выше, на пике свистит
    const k = Math.max(0, Math.min(1, (s.gust - 0.45) / 1.1));
    set(this.windLp.frequency, 200 + 650 * k * k, 0.4);
    n.wind = MIX.wind * (0.3 + 0.7 * Math.pow(k, 1.5));
    set(this.windG.gain, n.wind, 0.4);
    set(this.whistleBp.frequency, 520 + 480 * k, 0.4);
    set(this.whistleG.gain, MIX.whistle * Math.pow(Math.max(0, (k - 0.5) / 0.5), 2), 0.4);
    const fence = this.fenceDistance(s.x, s.z);
    n.pine = MIX.pine * k * (0.3 + 0.7 / (1 + (fence / 7) ** 2));
    set(this.pineG.gain, n.pine, 0.4);
    const road = Math.abs(s.x - HIGHWAY_X);
    n.road = MIX.road * traffic(s.hours) / (1 + (road / 30) ** 2);
    set(this.roadG.gain, n.road, 0.5);

    // бассейны: ближайшая уличная и ближайшая крытая чаша
    let dOut = Infinity;
    let dIn = Infinity;
    const pools = this.world.pools;
    for (let i = 0; i < pools.length; i++) {
      const d = rimDistance(pools[i], s.x, s.z);
      if (this.poolRoofed[i]) dIn = Math.min(dIn, d);
      else dOut = Math.min(dOut, d);
    }
    const wet = s.swimming ? 1.5 : 1;
    n.poolOut = this.setPool(this.poolOut, dOut, wet, 0.5, set);
    n.poolIn = this.setPool(this.poolIn, dIn, wet, 1, set);
    n.jetOut = this.setJet(this.jetOut, false, s, set);
    n.jetIn = this.setJet(this.jetIn, true, s, set);

    // корпус: вентиляция только под крышей (в сауне тише — своя), гул нагревателя каменки
    n.vent = s.indoor ? MIX.vent * (s.sauna ? 0.2 : 1) : 0;
    set(this.ventG.gain, n.vent, 0.35);
    set(this.saunaG.gain, s.sauna ? MIX.saunaHum : 0, 0.35);

    // машины на трассе: где сейчас, громкость, сторона, Доплер
    for (const c of this.cars) this.moveCar(c, now, s);
    n.cars = this.cars.length;
  }

  // --- разовые звуки: машины, птицы, каменка, «всплески» плеска ------------------------------

  private events(now: number, s: AmbienceState): void {
    // плеск неровный: громкость волны меняется каждые 0,15–0,5 с
    if (now >= this.nextSlosh) {
      this.poolOut.slosh.gain.setTargetAtTime(0.35 + Math.random() * 0.65, now, 0.09);
      this.poolIn.slosh.gain.setTargetAtTime(0.35 + Math.random() * 0.65, now, 0.09);
      this.nextSlosh = now + 0.15 + Math.random() * 0.35;
    }
    // машины: следующая — через 14–40 с вечером, ночью реже
    for (let i = this.cars.length - 1; i >= 0; i--) {
      if (now < this.cars[i].end) continue;
      this.stopCar(this.cars[i]);
      this.cars.splice(i, 1);
    }
    if (now >= this.nextCar) {
      if (this.cars.length < 2) this.cars.push(this.spawnCar(now, s));
      this.nextCar = now + (14 + Math.random() * 26) / Math.max(0.2, traffic(s.hours));
    }
    // птицы к рассвету: на улице, раз в 2,5–7 с (поначалу реже)
    if (s.hours >= BIRDS_FROM && !s.indoor) {
      if (now >= this.nextBird) {
        const full = Math.min(1, (s.hours - BIRDS_FROM) / (BIRDS_FULL - BIRDS_FROM));
        this.bird(now + 0.05, s, full);
        this.nextBird = now + (2.5 + Math.random() * 4.5) * (1.8 - 0.8 * full);
      }
    } else {
      this.nextBird = now + 1;
    }
    // каменка в сауне: щелчки камней — случайный поток (в среднем ~4 в секунду), вперёд на 0,2 с
    if (s.sauna) {
      if (this.nextCrackle < now) this.nextCrackle = now;
      while (this.nextCrackle < now + 0.2) {
        this.crackle(this.nextCrackle + 0.02);
        this.nextCrackle += -Math.log(1 - Math.random() * 0.999) * 0.26;
      }
    } else {
      this.nextCrackle = now;
    }
  }

  private spawnCar(now: number, s: AmbienceState): Car {
    const ctx = this.ctx!;
    const dir = Math.random() < 0.5 ? 1 : -1;
    const v = 11 + Math.random() * 7; // 40–65 км/ч
    // едет мимо героя: начало — за ~9 с до ближайшей точки, конец — через ~9 с после
    const z0 = s.z - dir * v * 9;
    const f0 = 34 + Math.random() * 22;
    const eng = this.osc('sawtooth', f0, now);
    const eng2 = this.osc('triangle', f0 * 2.02, now);
    const engLp = this.bq('lowpass', 240, 1.1);
    const engG = this.gn(0.55);
    const e2 = this.gn(0.25);
    eng.connect(engLp);
    eng2.connect(e2).connect(engLp);
    engLp.connect(engG);
    const tyre = this.src(this.pink, 0.9 + Math.random() * 0.2, now);
    const tyreBp = this.bq('bandpass', 650 + Math.random() * 300, 0.7);
    const tyreG = this.gn(0.9);
    tyre.connect(tyreBp).connect(tyreG);
    const lp = this.bq('lowpass', 2000, 0.6);
    engG.connect(lp);
    tyreG.connect(lp);
    const g = this.gn(0);
    let pan: StereoPannerNode | null = null;
    if (typeof ctx.createStereoPanner === 'function') {
      pan = ctx.createStereoPanner();
      kRate(pan.pan);
      lp.connect(pan).connect(g);
    } else {
      lp.connect(g);
    }
    g.connect(this.outB.sum);
    kRate(eng.frequency);
    kRate(eng2.frequency);
    const c: Car = { t0: now, z0, dir, v, f0, end: now + 18.5, eng, eng2, tyre, lp, pan, g };
    this.moveCar(c, now, s, true);
    return c;
  }

  private moveCar(c: Car, now: number, s: AmbienceState, snap = false): void {
    const z = c.z0 + c.dir * c.v * (now - c.t0);
    const dx = HIGHWAY_X - s.x;
    const dz = z - s.z;
    const dy = -2 - s.y;
    const d = Math.max(1, Math.hypot(dx, dy, dz));
    // приближается — выше, удаляется — ниже: f = f0 · c / (c − v·(к слушателю))
    const toward = (-dz / d) * c.dir * c.v;
    const f = c.f0 * SOUND_SPEED / (SOUND_SPEED - toward);
    const side = (dz * s.fx - dx * s.fz) / d;
    const back = Math.max(0, -(dx * s.fx + dz * s.fz) / d);
    const fade = Math.min(1, (now - c.t0) / 2, (c.end - now) / 2); // въехал / уехал за пределы слышимости
    const gain = (MIX.car / (1 + (d / 20) ** 2)) * Math.max(0, fade);
    const cut = Math.max(350, 9000 * Math.pow(0.5, d / 30) * Math.pow(0.2, back));
    const tau = 0.08;
    const put = (p: AudioParam, v: number) => (snap ? p.setValueAtTime(v, now) : p.setTargetAtTime(v, now, tau));
    put(c.eng.frequency, f);
    put(c.eng2.frequency, f * 2.02);
    put(c.lp.frequency, cut);
    put(c.g.gain, gain);
    if (c.pan) put(c.pan.pan, Math.max(-1, Math.min(1, side)) * 0.8);
  }

  private stopCar(c: Car): void {
    const t = this.ctx!.currentTime + 0.05;
    c.g.gain.setTargetAtTime(0, this.ctx!.currentTime, 0.02);
    c.eng.stop(t);
    c.eng2.stop(t);
    c.tyre.stop(t);
  }

  /**
   * Птица в лесу за забором: синица («ци-ци-фи», высоко и коротко) или снегирь (мягкий
   * свист «фю»). Сторона — случайная, громкость и срез верха — по расстоянию до леса.
   */
  private bird(at: number, s: AmbienceState, full: number): void {
    const ctx = this.ctx!;
    const dist = this.fenceDistance(s.x, s.z) + 4 + Math.random() * 12;
    const peak = MIX.bird * (0.4 + 0.6 * full) / (1 + (dist / 16) ** 2);
    const lp = this.bq('lowpass', Math.max(2500, 14000 * Math.pow(0.5, dist / 30)), 0.6);
    const out = this.gn(1);
    if (typeof ctx.createStereoPanner === 'function') {
      const p = ctx.createStereoPanner();
      p.pan.value = (Math.random() * 2 - 1) * 0.75;
      lp.connect(p).connect(out);
    } else {
      lp.connect(out);
    }
    out.connect(this.outB.sum);
    const note = (t: number, f0: number, f1: number, dur: number, g: number) => {
      const o = this.osc('sine', f0, t, t + dur + 0.03);
      o.frequency.setValueAtTime(f0, t);
      o.frequency.exponentialRampToValueAtTime(f1, t + dur);
      const e = ctx.createGain();
      e.gain.setValueAtTime(0.0001, t);
      e.gain.linearRampToValueAtTime(g, t + Math.min(0.012, dur / 3));
      e.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(e).connect(lp);
    };
    if (Math.random() < 0.7) {
      // синица: пары «высокая — низкая» 2–4 раза
      const hi = 6200 + Math.random() * 800;
      const lo = hi * (0.66 + Math.random() * 0.06);
      const reps = 2 + Math.floor(Math.random() * 3);
      for (let i = 0; i < reps; i++) {
        const t = at + i * 0.24;
        note(t, hi, hi * 0.94, 0.07, peak);
        note(t + 0.1, lo, lo * 0.97, 0.09, peak * 0.8);
      }
    } else {
      // снегирь: один-два мягких свиста вниз
      const f = 2100 + Math.random() * 300;
      const reps = 1 + Math.floor(Math.random() * 2);
      for (let i = 0; i < reps; i++) note(at + i * 0.55, f, f * 0.84, 0.26, peak * 0.9);
    }
  }

  /** Щелчок камней каменки: короткий шумовой удар в полосе 2,2–5 кГц. */
  private crackle(at: number): void {
    const ctx = this.ctx!;
    const n = ctx.createBufferSource();
    n.buffer = this.white;
    const f = this.bq('bandpass', 2200 + Math.random() * 2800, 1.2);
    const g = ctx.createGain();
    const peak = MIX.crackle * (0.3 + Math.random() * 0.7) * (Math.random() < 0.1 ? 2 : 1);
    const dur = 0.004 + Math.random() * 0.014;
    g.gain.setValueAtTime(peak, at);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur + 0.02);
    n.connect(f).connect(g).connect(this.inB.sum);
    n.start(at, Math.random() * 0.9, 0.06);
  }

  // --- слои ----------------------------------------------------------------------------------

  private makeBus(): Bus {
    const sum = this.gn(1);
    const wall = this.bq('lowpass', 20000, 0.5);
    const lvl = this.gn(1);
    sum.connect(wall).connect(lvl).connect(this.bus);
    return { sum, wall, lvl };
  }

  /** Плеск (полоса ~420 Гц, громкость «волнами»), журчание переливного лотка и гул насосов. */
  private makePool(bus: Bus, rate: number): PoolBed {
    const pink = this.src(this.pink, rate);
    const lapBp = this.bq('bandpass', 420, 0.8);
    const slosh = this.gn(0.6);
    const lapG = this.gn(MIX.lap);
    const trickleHp = this.bq('highpass', 2600, 0.6);
    const trickleG = this.gn(MIX.trickle);
    const g = this.gn(0);
    pink.connect(lapBp).connect(lapG).connect(slosh);
    pink.connect(trickleHp).connect(trickleG).connect(slosh);
    slosh.connect(g).connect(bus.sum);
    // насосы фильтров: тоны ~98, 147 и 196 Гц (одним генератором) и низкий шум
    const hum = this.gn(0);
    const tones = this.gn(MIX.hum);
    this.tones(49.1 * rate, [0, 1, 1, 1]).connect(tones);
    tones.connect(hum);
    const brown = this.src(this.brown, rate * 1.1);
    const lp = this.bq('lowpass', 110, 0.7);
    const noise = this.gn(MIX.humNoise);
    brown.connect(lp).connect(noise).connect(hum);
    hum.connect(bus.sum);
    return { slosh, g, hum };
  }

  /** Вода струями: шум 0,6–4 кГц; у крытых массажных — бурление (дрожь громкости ~7 Гц). */
  private makeJet(bus: Bus, bubbles: boolean): JetBed {
    const ctx = this.ctx!;
    const pink = this.src(this.pink, bubbles ? 1.12 : 0.88);
    const hp = this.bq('highpass', bubbles ? 350 : 600, 0.6);
    const bp = this.bq('bandpass', bubbles ? 1100 : 2000, 0.45);
    const am = this.gn(bubbles ? 0.7 : 1);
    pink.connect(hp).connect(bp).connect(am);
    if (bubbles) {
      const lfo = this.osc('sine', 6.8);
      const depth = this.gn(0.3);
      lfo.connect(depth).connect(am.gain);
    }
    const g = this.gn(0);
    let pan: StereoPannerNode | null = null;
    if (typeof ctx.createStereoPanner === 'function') {
      pan = ctx.createStereoPanner();
      kRate(pan.pan);
      am.connect(pan).connect(g);
    } else {
      am.connect(g);
    }
    g.connect(bus.sum);
    return { g, pan };
  }

  private setPool(
    b: PoolBed, d: number, wet: number, humK: number,
    set: (p: AudioParam, v: number, tau?: number) => void,
  ): number {
    const near = Number.isFinite(d) ? 1 / (1 + (d / 3.5) ** 2) : 0;
    const hum = Number.isFinite(d) ? 1 / (1 + (d / 6) ** 2) : 0;
    const v = near * wet;
    set(b.g.gain, v, 0.35);
    set(b.hum.gain, hum * humK, 0.5);
    return v;
  }

  /** Ближайшая струя своего вида: громкость по расстоянию, сторона — по взгляду камеры. */
  private setJet(
    b: JetBed, roofed: boolean, s: AmbienceState,
    set: (p: AudioParam, v: number, tau?: number) => void,
  ): number {
    const jets = this.world.jets;
    let best = Infinity;
    let bx = 0;
    let bz = 0;
    for (let i = 0; i < jets.length; i++) {
      if (this.jetRoofed[i] !== roofed) continue;
      const j = jets[i];
      const d = Math.max(0, Math.hypot(j.x - s.x, j.z - s.z) - j.r * 0.6);
      if (d < best) {
        best = d;
        bx = j.x;
        bz = j.z;
      }
    }
    const v = Number.isFinite(best) ? MIX.jet / (1 + (best / 2.5) ** 2) : 0;
    set(b.g.gain, v, 0.3);
    if (b.pan && Number.isFinite(best)) {
      const dx = bx - s.x;
      const dz = bz - s.z;
      const d = Math.max(0.5, Math.hypot(dx, dz));
      const side = (dz * s.fx - dx * s.fz) / d;
      set(b.pan.pan, Math.max(-1, Math.min(1, side)) * 0.7 * Math.min(1, best / 1.5 + 0.2), 0.15);
    }
    return v;
  }

  private fenceDistance(x: number, z: number): number {
    const f = this.world.fence;
    let d = Infinity;
    for (let i = 0; i < f.length; i++) {
      const [ax, az] = f[i];
      const [bx, bz] = f[(i + 1) % f.length];
      d = Math.min(d, segDistance(x, z, ax, az, bx, bz));
    }
    return d;
  }

  // --- узлы ----------------------------------------------------------------------------------

  private src(buf: AudioBuffer, rate: number, at?: number): AudioBufferSourceNode {
    const ctx = this.ctx!;
    const s = ctx.createBufferSource();
    s.buffer = buf;
    s.loop = true;
    s.playbackRate.value = rate;
    s.start(at ?? ctx.currentTime, Math.random() * buf.duration);
    return s;
  }

  private osc(type: OscillatorType, f: number, at?: number, stop?: number): OscillatorNode {
    const ctx = this.ctx!;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.value = f;
    o.start(at ?? ctx.currentTime);
    if (stop !== undefined) o.stop(stop);
    return o;
  }

  /** Сумма синусов f0·n с громкостями amps[n − 1] — одним генератором (меньше узлов). */
  private tones(f0: number, amps: number[]): OscillatorNode {
    const ctx = this.ctx!;
    const imag = new Float32Array(amps.length + 1);
    amps.forEach((a, i) => (imag[i + 1] = a));
    const o = ctx.createOscillator();
    o.setPeriodicWave(ctx.createPeriodicWave(new Float32Array(imag.length), imag, { disableNormalization: true }));
    o.frequency.value = f0;
    o.start(ctx.currentTime);
    return o;
  }

  // Параметры фона меняются плавно (раз в 0,1 с) — пересчёт раз в блок звука (128 отсчётов,
  // «k-rate»), а не на каждый отсчёт: фильтр с меняющейся частотой иначе пересчитывает
  // коэффициенты 48 000 раз в секунду.
  private bq(type: BiquadFilterType, f: number, q: number): BiquadFilterNode {
    const b = this.ctx!.createBiquadFilter();
    b.type = type;
    kRate(b.frequency);
    kRate(b.Q);
    b.frequency.value = f;
    b.Q.value = q;
    return b;
  }

  private gn(v: number): GainNode {
    const g = this.ctx!.createGain();
    kRate(g.gain);
    g.gain.value = v;
    return g;
  }
}
