import type { ShellKind, WeaponId } from './config';

/** Точка мира, откуда звучит звук (THREE.Vector3 подходит). */
export interface At {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}

/** Сколько стен между двумя точками (0 — слышно напрямую). Game подставляет проверку по уровню. */
export type Occluder = (ax: number, ay: number, az: number, bx: number, by: number, bz: number) => number;

const NOISE_LEN = 2; // с — общий буфер белого шума: звуки берут из него случайный кусок
const PAN_MAX = 0.75; // источник точно сбоку: дальнее ухо тише на ~14 дБ, но не молчит
const AIR_HALF = 18; // м — через столько метров воздух срезает верх вдвое: далёкое глуше
const BEHIND_CUT = 0.08; // точно за спиной срез верха ×0,08 (вблизи ~1,6 кГц) — слышно «сзади»
const BEHIND_GAIN = 0.3; // и на 30 % тише (−3 дБ)
const WALL_CUT = [20000, 900, 500]; // Гц: напрямую / за стеной / за двумя и больше
const WALL_GAIN = [1, 0.55, 0.35];

// Синтезированные звуки через WebAudio — без внешних файлов.
// AudioContext создаётся лениво и возобновляется по клику (требование браузера).
//
// Объёмный звук: звуки из точки мира (стоны и шаги зомби, укус, попадания, гильзы, двери,
// шезлонги) идут через place() — панорама влево/вправо относительно взгляда камеры, за спиной
// и издалека глуше (срез верха), за стеной ещё глуше и тише. Свои звуки героя (выстрел,
// перезарядка, шаги, всплеск) звучат «в голове» — без панорамы.
export class Sound {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  /** Куда подключаются голоса текущего звука: null — master, иначе цепочка place(). */
  private bus: AudioNode | null = null;
  private noiseBuf: AudioBuffer | null = null;
  private canPan = false;
  /** Звук остановлен, потому что вкладку спрятали (вернуть — при показе). */
  private hiddenStop = false;
  // слушатель — голова героя; «вперёд» — взгляд камеры по горизонтали (экранное «влево» = левое ухо)
  private lx = 0;
  private ly = 0;
  private lz = 0;
  private fx = 0;
  private fz = -1;
  /** Стены между слушателем и источником (Game: Occlusion по коллайдерам уровня). */
  occluder: Occluder | null = null;

  ensure(): void {
    if (!this.ctx) {
      this.ctx = new AudioContext();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.32;
      this.master.connect(this.ctx.destination);
      this.canPan = typeof this.ctx.createStereoPanner === 'function';
      // с 07.12.2026 фон и музыка звучат всё время — в фоновой вкладке звук на паузе
      document.addEventListener('visibilitychange', () => {
        const ctx = this.ctx;
        if (!ctx) return;
        if (document.hidden) {
          if (ctx.state === 'running') {
            this.hiddenStop = true;
            void ctx.suspend();
          }
        } else if (this.hiddenStop) {
          this.hiddenStop = false;
          void ctx.resume();
        }
      });
    }
    if (this.ctx.state === 'suspended' && !document.hidden) void this.ctx.resume();
  }

  get ready(): boolean { return this.ctx?.state === 'running'; }

  /** Контекст и общий выход — для фона и музыки (Ambience, Music). null — звук ещё не включён кликом. */
  private motor?: {hum:OscillatorNode; buzz:OscillatorNode; mix:GainNode};
  engine(on:boolean,speed:number) {
    const ctx=this.ctx;
    if(!ctx || !this.master) return;
    if(!on) {
      if(!this.motor) return;
      const {mix,hum,buzz}=this.motor;
      mix.gain.setTargetAtTime(0,ctx.currentTime,.05);
      hum.stop(ctx.currentTime+.25);
      buzz.stop(ctx.currentTime+.25);
      this.motor=undefined;
      return;
    }
    if(!this.motor) {
      const hum=ctx.createOscillator(), buzz=ctx.createOscillator(), mix=ctx.createGain();
      const lp=ctx.createBiquadFilter(); lp.frequency.value=245;
      hum.type='triangle'; buzz.type='sawtooth';
      mix.gain.value=0;
      hum.connect(mix); buzz.connect(lp).connect(mix); mix.connect(this.master);
      hum.start(); buzz.start();
      this.motor={hum,buzz,mix};
    }
    const {mix,hum,buzz}=this.motor, v=Math.abs(speed);
    const hz=46+Math.sqrt(v)*14+v%6*4, now=ctx.currentTime;
    hum.frequency.setTargetAtTime(hz,now,.082);
    buzz.frequency.setTargetAtTime(hz*1.508,now,.071);
    mix.gain.setTargetAtTime(.087+.005*v,now,.09);
  }
  get context(): AudioContext | null { return this.ctx; }
  get output(): GainNode | null { return this.master; }

  /** Каждый кадр из Game: где голова героя и куда смотрит камера (берётся проекция на землю). */
  setListener(x: number, y: number, z: number, fwdX: number, fwdZ: number): void {
    this.lx = x;
    this.ly = y;
    this.lz = z;
    const l = Math.hypot(fwdX, fwdZ);
    if (l > 1e-4) {
      this.fx = fwdX / l;
      this.fz = fwdZ / l;
    }
  }

  /**
   * Цепочка для звука из точки мира: срез верха (воздух, «за спиной», стены) → громкость →
   * панорама → master. Голоса звука подключаются к ней через env() (поле bus).
   */
  private place(at: At): void {
    const ctx = this.ctx;
    if (!ctx || !this.master) return;
    const dx = at.x - this.lx;
    const dy = at.y - this.ly;
    const dz = at.z - this.lz;
    const d = Math.hypot(dx, dy, dz);
    const inv = 1 / Math.max(d, 0.3);
    // вправо (+) / влево (−): синус угла от средней плоскости головы; у ног — почти по центру
    const side = (dz * this.fx - dx * this.fz) * inv;
    // 0 — спереди и точно сбоку, 1 — точно за спиной
    const back = Math.max(0, -(dx * this.fx + dz * this.fz) * inv);
    const walls = this.occluder ? Math.min(2, this.occluder(this.lx, this.ly, this.lz, at.x, at.y, at.z)) : 0;
    const cut = Math.max(
      300,
      Math.min(20000 * Math.pow(0.5, d / AIR_HALF) * Math.pow(BEHIND_CUT, back), WALL_CUT[walls])
    );
    const gain = (1 - BEHIND_GAIN * back) * WALL_GAIN[walls];
    let head: AudioNode = this.master;
    if (this.canPan && Math.abs(side) > 0.02) {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, side)) * PAN_MAX;
      p.connect(head);
      head = p;
    }
    if (gain < 0.999) {
      const g = ctx.createGain();
      g.gain.value = gain;
      g.connect(head);
      head = g;
    }
    if (cut < 15000) {
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = cut;
      f.Q.value = -3; // дБ: без горба на срезе (как фильтр Баттерворта)
      f.connect(head);
      head = f;
    }
    this.bus = head;
  }

  /** Синтез звука: с точкой at — из мира (place), без неё — «в голове». */
  private spatial(at: At | undefined, play: () => void): void {
    if (at) this.place(at);
    try {
      play();
    } finally {
      this.bus = null;
    }
  }

  /** Гейн с атакой и экспоненциальным затуханием. */
  private env(duration: number, peak: number, delay = 0): GainNode | null {
    if (!this.ctx || !this.master) return null;
    const g = this.ctx.createGain();
    const t = this.ctx.currentTime + delay;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    g.connect(this.bus ?? this.master);
    return g;
  }

  /** Источник белого шума — общий буфер (не создаём новый на каждый звук); запуск — playNoise. */
  private noise(): AudioBufferSourceNode | null {
    if (!this.ctx) return null;
    if (!this.noiseBuf) {
      const len = (NOISE_LEN * this.ctx.sampleRate) | 0;
      this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    return src;
  }

  /** Шум длиной dur с момента t — из случайного места буфера. */
  private playNoise(n: AudioBufferSourceNode, t: number, dur: number): void {
    const d = Math.min(dur, NOISE_LEN);
    n.start(t, Math.random() * (NOISE_LEN - d), d);
  }

  private osc(
    type: OscillatorType, from: number, to: number,
    duration: number, peak: number, delay = 0
  ): void {
    if (!this.ctx) return;
    const g = this.env(duration, peak, delay);
    if (!g) return;
    const t = this.ctx.currentTime + delay;
    const o = this.ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(from, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(to, 1), t + duration);
    o.connect(g);
    o.start(t);
    o.stop(t + duration + 0.05);
  }

  /** Шумовой удар: шум через фильтр с падающей частотой. */
  private blast(dur: number, peak: number, f0: number, f1: number, delay = 0, type: BiquadFilterType = 'lowpass'): void {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + delay;
    const n = this.noise();
    const g = this.env(dur, peak, delay);
    if (!n || !g) return;
    const f = this.ctx.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(f0, t);
    f.frequency.exponentialRampToValueAtTime(Math.max(f1, 20), t + dur * 0.9);
    n.connect(f);
    f.connect(g);
    this.playNoise(n, t, dur);
  }

  /** Металлический щелчок механизма (магазин, затвор, цевьё). */
  private clack(peak: number, delay = 0, freq = 1800): void {
    this.blast(0.035, peak, freq * 1.6, freq * 0.8, delay, 'bandpass');
    this.osc('square', freq * 0.55, freq * 0.4, 0.025, peak * 0.35, delay);
  }

  /**
   * Выстрел по виду оружия: автомат — сухой хлопок, ПП — короткий и звонче, дробовик —
   * тяжёлый раскат, снайперская — хлёсткий удар с эхом по комплексу, пулемёт — плотнее автомата.
   */
  shot(kind: WeaponId = 'rifle'): void {
    if (!this.ready || !this.ctx) return;
    switch (kind) {
      case 'smg':
        this.blast(0.09, 0.6, 4200, 600);
        this.osc('triangle', 230, 80, 0.07, 0.35);
        break;
      case 'shotgun':
        this.blast(0.38, 0.95, 2600, 160);
        this.osc('sine', 95, 32, 0.32, 0.75);
        this.blast(0.5, 0.18, 900, 200, 0.14); // отзвук
        break;
      case 'sniper':
        this.blast(0.12, 1.0, 6500, 900);
        this.osc('sine', 120, 38, 0.28, 0.7);
        this.blast(0.7, 0.22, 1200, 180, 0.11); // эхо от корпусов
        this.blast(0.6, 0.1, 800, 150, 0.42);
        break;
      case 'lmg':
        this.blast(0.16, 0.85, 2800, 320);
        this.osc('triangle', 135, 45, 0.12, 0.55);
        break;
      default:
        this.blast(0.14, 0.8, 3200, 400);
        this.osc('triangle', 160, 50, 0.1, 0.5);
    }
  }

  /** Цевьё дробовика («чк-чак») или затвор снайперской (открыть — назад — вперёд — закрыть). */
  cycle(kind: WeaponId): void {
    if (!this.ready) return;
    if (kind === 'sniper') {
      this.clack(0.22, 0, 1300);
      this.clack(0.2, 0.12, 2100);
      this.clack(0.24, 0.3, 1700);
      this.clack(0.18, 0.4, 1200);
    } else {
      this.clack(0.3, 0, 1100);
      this.clack(0.34, 0.11, 1500);
    }
  }

  /**
   * Перезарядка: магазин вон — новый магазин — затвор (если было пусто); у пулемёта —
   * крышка короба, лента, крышка; у дробовика — только подготовка (патроны — shellIn).
   */
  reload(kind: WeaponId = 'rifle', dur = 2, empty = false): void {
    if (!this.ready) return;
    if (kind === 'shotgun') {
      this.clack(0.12, 0, 900);
      return;
    }
    if (kind === 'lmg') {
      this.clack(0.25, 0.2, 1000);
      this.clack(0.2, dur * 0.35, 1400);
      this.blast(0.25, 0.12, 2500, 1500, dur * 0.45, 'bandpass'); // лента
      this.clack(0.32, dur * 0.8, 900);
      return;
    }
    this.clack(0.22, dur * 0.12, 1400);
    this.clack(0.28, dur * 0.62, 1100);
    if (empty || kind === 'sniper') this.clack(0.3, dur * 0.85, 1700);
  }

  /** Дробовик: патрон в трубчатый магазин. */
  shellIn(): void {
    if (!this.ready) return;
    this.clack(0.2, 0, 1250);
    this.osc('sine', 300, 200, 0.05, 0.08, 0.02);
  }

  /** Смена оружия: шорох ремня и щелчок. */
  weaponSwitch(): void {
    if (!this.ready) return;
    this.blast(0.18, 0.12, 1400, 600, 0, 'bandpass');
    this.clack(0.16, 0.24, 1500);
  }

  /**
   * Стон зомби (vol 0…1 — по дистанции, at — где голова, pitch — высота голоса: пловец
   * выше, распаренный — ниже и тяжелее): низкий дрожащий «голос» и хрип — шум в полосе
   * ~2 кГц, рваный с частотой голоса. По хрипу слышно, спереди зомби или за спиной:
   * сзади верх глохнет (place), а сам «голос» почти весь ниже 400 Гц.
   */
  groan(vol: number, at?: At, pitch = 1): void {
    if (!this.ready || !this.ctx) return;
    this.spatial(at, () => {
      const ctx = this.ctx!;
      const dur = (0.7 + Math.random() * 0.5) / Math.sqrt(pitch);
      const g = this.env(dur, 0.3 * vol);
      if (!g) return;
      const t = ctx.currentTime;
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime((80 + Math.random() * 30) * pitch, t);
      o.frequency.linearRampToValueAtTime((60 + Math.random() * 20) * pitch, t + dur);
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = 350 * pitch;
      // вибрато — «дрожащий» голос
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 4 + Math.random() * 3;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 10;
      lfo.connect(lfoGain);
      lfoGain.connect(o.frequency);
      o.connect(f);
      f.connect(g);
      // хрип: полоса шума, громкость которой «рвёт» тот же голос (0…1 с его частотой)
      const n = this.noise();
      const rasp = this.env(dur * 0.85, 0.08 * vol);
      if (n && rasp) {
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = (1600 + Math.random() * 800) * Math.sqrt(pitch);
        bp.Q.value = 1.1;
        const am = ctx.createGain();
        am.gain.value = 0.5;
        const depth = ctx.createGain();
        depth.gain.value = 0.5;
        o.connect(depth);
        depth.connect(am.gain);
        n.connect(bp);
        bp.connect(am);
        am.connect(rasp);
        this.playNoise(n, t, dur);
      }
      o.start(t);
      lfo.start(t);
      o.stop(t + dur + 0.05);
      lfo.stop(t + dur + 0.05);
    });
  }

  /** Укус зомби по игроку (at — где зомби: слышно, с какой стороны напали). */
  bite(at?: At): void {
    if (!this.ready || !this.ctx) return;
    this.spatial(at, () => {
      const ctx = this.ctx!;
      const n = this.noise();
      const g = this.env(0.08, 0.45);
      if (!n || !g) return;
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = 900;
      n.connect(f);
      f.connect(g);
      this.playNoise(n, ctx.currentTime, 0.08);
      this.osc('square', 260, 140, 0.15, 0.2);
    });
  }

  /** Подбор аптечки. */
  pickup(): void {
    if (!this.ready) return;
    this.osc('sine', 520, 780, 0.12, 0.25);
    this.osc('sine', 780, 1040, 0.14, 0.22, 0.1);
  }

  /** Начало волны. */
  sting(): void {
    if (!this.ready) return;
    this.osc('sine', 440, 440, 0.15, 0.22);
    this.osc('sine', 660, 660, 0.2, 0.22, 0.16);
  }

  /** Дверь: открыли — скрип петли и щелчок, закрыли — глухой хлопок створки. */
  door(open: boolean, at?: At): void {
    if (!this.ready || !this.ctx) return;
    this.spatial(at, () => {
      const ctx = this.ctx!;
      const t = ctx.currentTime;
      if (open) {
        this.osc('sawtooth', 420, 300, 0.22, 0.05);
        this.osc('square', 1500, 900, 0.02, 0.12, 0.2);
        return;
      }
      const n = this.noise();
      const g = this.env(0.12, 0.55, 0.15);
      if (n && g) {
        const f = ctx.createBiquadFilter();
        f.type = 'lowpass';
        f.frequency.value = 700;
        n.connect(f);
        f.connect(g);
        this.playNoise(n, t + 0.15, 0.12);
      }
      this.osc('sine', 120, 60, 0.18, 0.45, 0.15);
    });
  }

  /** Удар по закрытой двери (зомби ломятся) или выбитая дверь (heavy). */
  doorBang(heavy = false, at?: At): void {
    if (!this.ready || !this.ctx) return;
    this.spatial(at, () => {
      const ctx = this.ctx!;
      const t = ctx.currentTime;
      const dur = heavy ? 0.3 : 0.1;
      const n = this.noise();
      const g = this.env(dur, heavy ? 0.8 : 0.3);
      if (n && g) {
        const f = ctx.createBiquadFilter();
        f.type = 'lowpass';
        f.frequency.value = heavy ? 1400 : 500;
        n.connect(f);
        f.connect(g);
        this.playNoise(n, t, dur);
      }
      this.osc('sine', heavy ? 140 : 95, 45, heavy ? 0.35 : 0.14, heavy ? 0.6 : 0.3);
      if (heavy) this.osc('square', 2400, 1800, 0.06, 0.08, 0.04); // звон стекла / металла
    });
  }

  rpgStart(at: At) {
    if (!this.ready || !this.ctx) return;
    this.spatial(at, () => {
      this.blast(.22, .31, 1700, 170);
      this.osc('triangle', 162, 46, .22, .26);
      this.blast(.34, .12, 3400, 670, .07);
    });
  }

  rpgImpact(at: At, stage: number) {
    if (!this.ready || !this.ctx) return;
    this.spatial(at, () => {
      this.osc('sine', 129, 36, .51, .42);
      this.blast(.39, .42, 2200, 120);
      this.blast(.61, .22, 710, 80, .11);
      if (stage === 1) {
        this.blast(0.19, 0.22, 8500, 1700);
        for (let i = 0; i < 10; i++) {
          const note = 1800 + 3000 * Math.random();
          this.osc('sine', note, note * 0.94, 0.21, 0.032, 0.07 * i);
          this.blast(0.09, 0.12, 7400, 2800, 0.07 * i);
        }
      } else if (stage === 2) {
        for (const f of [171, 375, 632, 1253]) {
          this.osc('triangle', f, f * 0.86, 0.72, 0.063, 0.14);
          this.osc('sine', f * 1.27, f, 0.56, 0.045, 0.58);
        }
        this.blast(0.46, 0.19, 3500, 350, 0.22);
      } else if (stage === 3) {
        this.blast(0.78, 0.18, 2400, 270);
        this.blast(0.76, 0.38, 900, 110, 0.5);
        this.osc('sine', 105, 50, 0.69, 0.19, 0.58);
      } else {
        this.blast(0.44, 0.32, 2800, 170);
        this.osc('triangle', 108, 38, 0.85, 0.19, 0.09);
        this.blast(1.18, 0.4, 850, 90, 0.13);
        for (let i = 0; i < 6; i++) this.blast(0.18, 0.12, 3400, 490, 0.26 + 0.12 * i);
      }
    });
  }

  /**
   * Попадание пули по материалу (vol 0…1 — по дистанции, at — точка попадания): металл —
   * звонкий «дзынь», стекло — хруст и звон, дерево — глухой стук, снег — мягкий «пух»,
   * камень — сухой щелчок, вода — «бульк».
   */
  impact(kind: 'glass' | 'metal' | 'wood' | 'snow' | 'stone' | 'water', vol: number, at?: At): void {
    if (!this.ready || !this.ctx || vol <= 0.02) return;
    this.spatial(at, () => {
      const t = this.ctx!.currentTime;
      const v = vol * 0.6;
      const noisy = (dur: number, peak: number, type: BiquadFilterType, freq: number, q = 1) => {
        const n = this.noise();
        const g = this.env(dur, peak);
        if (!n || !g || !this.ctx) return;
        const f = this.ctx.createBiquadFilter();
        f.type = type;
        f.frequency.value = freq;
        f.Q.value = q;
        n.connect(f);
        f.connect(g);
        this.playNoise(n, t, dur);
      };
      switch (kind) {
        case 'metal':
          this.osc('sine', 2400 + Math.random() * 900, 1900, 0.18, 0.16 * v);
          this.osc('triangle', 5200, 4100, 0.06, 0.06 * v);
          noisy(0.03, 0.25 * v, 'highpass', 2500);
          break;
        case 'glass':
          noisy(0.09, 0.35 * v, 'highpass', 3000);
          for (let i = 0; i < 3; i++) this.osc('square', 3800 + Math.random() * 2500, 3000, 0.04, 0.04 * v, 0.02 + i * 0.035);
          break;
        case 'wood':
          noisy(0.07, 0.4 * v, 'lowpass', 900);
          this.osc('sine', 210, 120, 0.08, 0.2 * v);
          break;
        case 'snow':
          noisy(0.1, 0.22 * v, 'lowpass', 500);
          break;
        case 'water':
          this.osc('sine', 700, 220, 0.12, 0.18 * v);
          noisy(0.08, 0.15 * v, 'bandpass', 1200, 0.8);
          break;
        default:
          noisy(0.045, 0.38 * v, 'bandpass', 1900, 0.9);
      }
    });
  }

  /**
   * Стекло разбилось (size 0…1 — площадь стёклышка, vol — по дистанции): хруст, звонкий
   * «шквал» осколков и их осыпь по полу ещё с полсекунды; у большого — глухой удар рамы.
   */
  shatter(size: number, vol: number, at?: At): void {
    if (!this.ready || vol <= 0.02) return;
    this.spatial(at, () => {
      const v = vol * (0.55 + 0.45 * size);
      this.blast(0.07, 0.55 * v, 5200, 2600, 0, 'highpass');
      this.blast(0.45 + 0.25 * size, 0.3 * v, 7000, 2300, 0.01, 'bandpass');
      if (size > 0.4) this.osc('sine', 140, 55, 0.14, 0.22 * v * size);
      const pings = 9 + Math.round(6 * size);
      for (let i = 0; i < pings; i++) {
        const t = 0.02 + Math.pow(Math.random(), 1.6) * (0.55 + 0.4 * size);
        const k = 1 - t / 1.1;
        this.osc(Math.random() < 0.5 ? 'square' : 'sine', 3200 + Math.random() * 4800, 2600, 0.025 + Math.random() * 0.04, 0.05 * v * k, t);
      }
    });
  }

  /** Осколок упал на пол: тонкий короткий «дзинь». */
  tinkle(vol: number, at?: At): void {
    if (!this.ready || vol <= 0.03) return;
    this.spatial(at, () => {
      const f = 4200 + Math.random() * 3600;
      this.osc('sine', f, f * 0.92, 0.05, 0.06 * vol);
      this.osc('square', f * 1.37, f * 1.3, 0.02, 0.02 * vol, 0.012);
    });
  }

  /**
   * Упавшая гильза (vol 0…1 — сила удара и дистанция, at — где упала): латунь по плитке и
   * металлу — звонкое «дзинь» (высокий тон с негармоничным обертоном), по дереву — сухой щелчок,
   * в снег — едва слышное «пф», в воду — «плюх». Пластиковая гильза дробовика — глухое «ток».
   */
  shell(ground: 'snow' | 'stone' | 'wood' | 'metal' | 'water', kind: ShellKind, vol: number, at?: At): void {
    if (!this.ready || vol <= 0.03) return;
    this.spatial(at, () => {
      const v = Math.min(1, vol);
      const pitch = kind === 'pistol' ? 1.22 : kind === 'magnum' ? 0.78 : 1;
      switch (ground) {
        case 'stone':
        case 'metal': {
          if (kind === 'shotgun') {
            this.blast(0.05, 0.2 * v, 1500, 700, 0, 'bandpass');
            this.osc('sine', 520, 360, 0.05, 0.07 * v);
            this.osc('sine', 3500, 3300, 0.045, 0.025 * v); // латунное донце
            break;
          }
          const f = (3800 + Math.random() * 800) * pitch * (ground === 'metal' ? 0.86 : 1);
          this.osc('sine', f, f * 0.98, 0.17, 0.075 * v);
          this.osc('sine', f * 2.76, f * 2.7, 0.07, 0.03 * v);
          this.blast(0.016, 0.12 * v, 7000, 4500, 0, 'highpass');
          break;
        }
        case 'wood':
          this.blast(0.04, 0.16 * v, 1700, 900, 0, 'bandpass');
          this.osc('sine', 950 * pitch, 700, 0.04, 0.05 * v);
          break;
        case 'snow':
          this.blast(0.05, 0.06 * v, 520, 260);
          break;
        case 'water':
          this.osc('sine', 1150 * pitch, 380, 0.07, 0.07 * v);
          this.blast(0.05, 0.05 * v, 1900, 900, 0, 'bandpass');
          break;
      }
    });
  }

  /**
   * Шаг по покрытию (vol 0…1, at — где ступня; у героя без at — «свой» шаг): снег — хруст
   * (короткие «зёрна» шума), плитка и камень — цоканье подошвы, дерево — глухой стук,
   * металл — звяк, вода — хлюп.
   */
  footstep(ground: 'snow' | 'stone' | 'wood' | 'metal' | 'water', vol: number, run = false, at?: At): void {
    if (!this.ready || vol <= 0.02) return;
    this.spatial(at, () => {
      const v = Math.min(1, vol) * (run ? 1.15 : 1);
      switch (ground) {
        case 'snow':
          for (let i = 0; i < 4; i++) {
            this.blast(0.03 + Math.random() * 0.02, 0.16 * v, 2600 + Math.random() * 1600, 1400, i * 0.022 + Math.random() * 0.01, 'bandpass');
          }
          this.blast(0.09, 0.08 * v, 700, 300);
          break;
        case 'wood':
          this.osc('sine', 150, 85, 0.08, 0.22 * v);
          this.blast(0.05, 0.12 * v, 900, 500, 0, 'bandpass');
          break;
        case 'metal':
          this.osc('triangle', 820, 760, 0.12, 0.05 * v);
          this.blast(0.03, 0.12 * v, 3000, 1800, 0, 'bandpass');
          break;
        case 'water':
          this.blast(0.18, 0.18 * v, 1100, 380, 0, 'bandpass');
          this.osc('sine', 340, 160, 0.1, 0.06 * v);
          break;
        default:
          this.blast(0.025, 0.2 * v, 3200, 2000, 0, 'bandpass');
          this.osc('sine', 120, 70, 0.05, 0.12 * v);
      }
    });
  }

  /**
   * Прыжок в воду / выход из воды: шумовой всплеск. Без at — герой («в голове»); с at —
   * из точки мира (зомби спрыгнул в бассейн, упал в воду), vol — по дистанции.
   */
  splash(big = true, at?: At, vol = 1): void {
    if (!this.ready || !this.ctx || vol <= 0.02) return;
    this.spatial(at, () => {
      const ctx = this.ctx!;
      const t = ctx.currentTime;
      const dur = big ? 0.5 : 0.25;
      const n = this.noise();
      const g = this.env(dur, (big ? 0.45 : 0.2) * vol);
      if (n && g) {
        const f = ctx.createBiquadFilter();
        f.type = 'bandpass';
        f.frequency.setValueAtTime(1600, t);
        f.frequency.exponentialRampToValueAtTime(500, t + (big ? 0.45 : 0.2));
        f.Q.value = 0.7;
        n.connect(f);
        f.connect(g);
        this.playNoise(n, t, dur);
      }
      this.osc('sine', 300, 120, 0.2, 0.15 * vol);
    });
  }

  /** Смерть игрока. */
  death(): void {
    if (!this.ready) return;
    this.osc('sawtooth', 200, 55, 0.9, 0.35);
  }

  /** Часы смены пробили полный час (с 07.12.2026): далёкий колокол, strokes ударов (не больше трёх). */
  chime(strokes = 1): void {
    if (!this.ready) return;
    for (let i = 0; i < Math.min(3, strokes); i++) {
      const d = i * 0.9;
      // колокол: основной тон и негармоничные обертоны, долгий спад
      this.osc('sine', 392, 390, 2.4, 0.11, d);
      this.osc('sine', 392 * 2.76, 392 * 2.74, 1.2, 0.035, d);
      this.osc('sine', 392 * 5.4, 392 * 5.38, 0.5, 0.018, d);
      this.osc('triangle', 196, 195, 1.6, 0.05, d);
    }
  }

  /** Рассвет — смена окончена: светлый восходящий аккорд. */
  dawn(): void {
    if (!this.ready) return;
    const notes = [261.6, 329.6, 392, 523.3, 659.3];
    notes.forEach((f, i) => {
      this.osc('sine', f, f, 2.6 - i * 0.25, 0.12, i * 0.18);
      this.osc('triangle', f * 2, f * 2, 1.2, 0.025, i * 0.18);
    });
  }
}
