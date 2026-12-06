import type { ShellKind, WeaponId } from './config';

// Синтезированные звуки через WebAudio — без внешних файлов.
// AudioContext создаётся лениво и возобновляется по клику (требование браузера).
export class Sound {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;

  ensure(): void {
    if (!this.ctx) {
      this.ctx = new AudioContext();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.32;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume();
  }

  get ready(): boolean { return this.ctx?.state === 'running'; }

  /** Гейн с атакой и экспоненциальным затуханием. */
  private env(duration: number, peak: number, delay = 0): GainNode | null {
    if (!this.ctx || !this.master) return null;
    const g = this.ctx.createGain();
    const t = this.ctx.currentTime + delay;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    g.connect(this.master);
    return g;
  }

  private noise(duration: number): AudioBufferSourceNode | null {
    if (!this.ctx) return null;
    const len = Math.max(1, (duration * this.ctx.sampleRate) | 0);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    return src;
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
    const n = this.noise(dur);
    const g = this.env(dur, peak, delay);
    if (!n || !g) return;
    const f = this.ctx.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(f0, t);
    f.frequency.exponentialRampToValueAtTime(Math.max(f1, 20), t + dur * 0.9);
    n.connect(f);
    f.connect(g);
    n.start(t);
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

  /** Стон зомби; vol 0..1 — по дистанции. */
  groan(vol: number): void {
    if (!this.ready || !this.ctx) return;
    const dur = 0.7 + Math.random() * 0.5;
    const g = this.env(dur, 0.3 * vol);
    if (!g) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(80 + Math.random() * 30, t);
    o.frequency.linearRampToValueAtTime(60 + Math.random() * 20, t + dur);
    const f = this.ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 350;
    // вибрато — «дрожащий» голос
    const lfo = this.ctx.createOscillator();
    lfo.frequency.value = 4 + Math.random() * 3;
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.value = 10;
    lfo.connect(lfoGain);
    lfoGain.connect(o.frequency);
    o.connect(f);
    f.connect(g);
    o.start(t);
    lfo.start(t);
    o.stop(t + dur + 0.05);
    lfo.stop(t + dur + 0.05);
  }

  /** Укус зомби по игроку. */
  bite(): void {
    if (!this.ready || !this.ctx) return;
    const n = this.noise(0.08);
    const g = this.env(0.08, 0.45);
    if (!n || !g) return;
    const f = this.ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 900;
    n.connect(f);
    f.connect(g);
    n.start();
    this.osc('square', 260, 140, 0.15, 0.2);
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
  door(open: boolean): void {
    if (!this.ready || !this.ctx) return;
    const t = this.ctx.currentTime;
    if (open) {
      this.osc('sawtooth', 420, 300, 0.22, 0.05);
      this.osc('square', 1500, 900, 0.02, 0.12, 0.2);
      return;
    }
    const n = this.noise(0.12);
    const g = this.env(0.12, 0.55, 0.15);
    if (n && g) {
      const f = this.ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = 700;
      n.connect(f);
      f.connect(g);
      n.start(t + 0.15);
    }
    this.osc('sine', 120, 60, 0.18, 0.45, 0.15);
  }

  /** Удар по закрытой двери (зомби ломятся) или выбитая дверь (heavy). */
  doorBang(heavy = false): void {
    if (!this.ready || !this.ctx) return;
    const t = this.ctx.currentTime;
    const dur = heavy ? 0.3 : 0.1;
    const n = this.noise(dur);
    const g = this.env(dur, heavy ? 0.8 : 0.3);
    if (n && g) {
      const f = this.ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = heavy ? 1400 : 500;
      n.connect(f);
      f.connect(g);
      n.start(t);
    }
    this.osc('sine', heavy ? 140 : 95, 45, heavy ? 0.35 : 0.14, heavy ? 0.6 : 0.3);
    if (heavy) this.osc('square', 2400, 1800, 0.06, 0.08, 0.04); // звон стекла / металла
  }

  /**
   * Попадание пули по материалу (vol 0…1 — по дистанции): металл — звонкий «дзынь»,
   * стекло — хруст и звон, дерево — глухой стук, снег — мягкий «пух», камень — сухой щелчок,
   * вода — «бульк».
   */
  impact(kind: 'glass' | 'metal' | 'wood' | 'snow' | 'stone' | 'water', vol: number): void {
    if (!this.ready || !this.ctx || vol <= 0.02) return;
    const t = this.ctx.currentTime;
    const v = vol * 0.6;
    const noisy = (dur: number, peak: number, type: BiquadFilterType, freq: number, q = 1) => {
      const n = this.noise(dur);
      const g = this.env(dur, peak);
      if (!n || !g || !this.ctx) return;
      const f = this.ctx.createBiquadFilter();
      f.type = type;
      f.frequency.value = freq;
      f.Q.value = q;
      n.connect(f);
      f.connect(g);
      n.start(t);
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
  }

  /**
   * Упавшая гильза (vol 0…1 — сила удара и дистанция): латунь по плитке и металлу —
   * звонкое «дзинь» (высокий тон с негармоничным обертоном), по дереву — сухой щелчок,
   * в снег — едва слышное «пф», в воду — «плюх». Пластиковая гильза дробовика — глухое «ток».
   */
  shell(ground: 'snow' | 'stone' | 'wood' | 'metal' | 'water', kind: ShellKind, vol: number): void {
    if (!this.ready || vol <= 0.03) return;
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
  }

  /**
   * Шаг по покрытию (vol 0…1): снег — хруст (короткие «зёрна» шума), плитка и камень —
   * цоканье подошвы, дерево — глухой стук, металл — звяк, вода — хлюп.
   */
  footstep(ground: 'snow' | 'stone' | 'wood' | 'metal' | 'water', vol: number, run = false): void {
    if (!this.ready || vol <= 0.02) return;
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
  }

  /** Прыжок в воду / выход из воды: шумовой всплеск. */
  splash(big = true): void {
    if (!this.ready || !this.ctx) return;
    const t = this.ctx.currentTime;
    const n = this.noise(big ? 0.5 : 0.25);
    const g = this.env(big ? 0.5 : 0.25, big ? 0.45 : 0.2);
    if (n && g) {
      const f = this.ctx.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.setValueAtTime(1600, t);
      f.frequency.exponentialRampToValueAtTime(500, t + (big ? 0.45 : 0.2));
      f.Q.value = 0.7;
      n.connect(f);
      f.connect(g);
      n.start(t);
    }
    this.osc('sine', 300, 120, 0.2, 0.15);
  }

  /** Смерть игрока. */
  death(): void {
    if (!this.ready) return;
    this.osc('sawtooth', 200, 55, 0.9, 0.35);
  }
}
