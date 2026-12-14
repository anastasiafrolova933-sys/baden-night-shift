// Музыка волн (с 07.12.2026, план недели, сб «Атмосфера») — синтезом WebAudio, без файлов.
// Ре минор, 96 ударов в минуту, аккорд — два такта. До первой волны и между волнами — тихая
// подложка аккордами; в волну — бас восьмыми, бочка и хэт; чем больше «угроза» (номер волны,
// зомби рядом), тем плотнее: малый барабан, хэт шестнадцатыми, открытый фильтр баса,
// арпеджио сверху. Каждая волна берёт свою гармонию (три по кругу); волна зачищена — колокольчик
// ре мажор (разрешение), ударные стихают до следующей волны; с 05:00 — светлее (фа мажор).
// Гибель и рассвет — музыка затихает. M — музыка вкл/выкл (запоминается в браузере).
// Ноты расписываются на AHEAD вперёд по часам звука (ctx.currentTime), а не по кадрам: на
// медленном телефоне ритм не плывёт. Работает и в OfflineAudioContext (make_amb.mjs).

import { kRate } from './Ambience';

export interface MusicState {
  /** calm — до волны и между волнами, wave — идёт волна, over — гибель или рассвет (затихает). */
  mode: 'calm' | 'wave' | 'over';
  /** Напряжение 0…1: волна, зомби рядом. */
  intensity: number;
  wave: number;
  /** Часов смены (0 — 22:00). */
  hours: number;
  /** 1 — игра, меньше — пауза (приглушить). */
  duck: number;
}

const BPM = 96;
/** Шестнадцатая, с. */
const STEP = 60 / BPM / 4;
/** На сколько вперёд расписывать ноты, с. */
const AHEAD = 0.25;
const BAR = 16;
/** Шагов на аккорд (два такта). */
const CHORD = 32;
/**
 * Громкость музыки (до master 0,32 в Sound) — подобрана офлайн-замером (make_amb.mjs, по слуху
 * «A»): в волну ≈ −44 дБ полной шкалы, тихо — −48; выстрел −30, стон зомби в 9 м −41.
 */
const LEVEL = 0.5;
const MUSIC_KEY = 'ns_music';

interface Chord {
  /** MIDI-номер основного тона в третьей октаве (ре = 50). */
  root: number;
  minor: boolean;
}
const ch = (root: number, minor: boolean): Chord => ({ root, minor });
/** Гармонии волн (по кругу): Dm–B♭–Gm–A, Dm–C–B♭–A, Dm–F–C–Gm. */
const PROGS: ReadonlyArray<ReadonlyArray<Chord>> = [
  [ch(50, true), ch(46, false), ch(43, true), ch(45, false)],
  [ch(50, true), ch(48, false), ch(46, false), ch(45, false)],
  [ch(50, true), ch(53, false), ch(48, false), ch(43, true)],
];
/** С 05:00 — к рассвету: F–C–Dm–B♭. */
const DAWN: ReadonlyArray<Chord> = [ch(53, false), ch(48, false), ch(50, true), ch(46, false)];
/** С какого часа смены светлая гармония. */
const DAWN_FROM = 7;
/** Акценты баса по восьмым (3 + 3 + 2). */
const ACCENT = [1, 0.5, 0.6, 0.9, 0.5, 0.6, 0.9, 0.6];

const hz = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

export class Music {
  private ctx: BaseAudioContext | null = null;
  private bus!: GainNode;
  private noise!: AudioBuffer;
  private step = 0;
  private nextT = 0;
  private running = false;
  private drums = false;
  private chord: Chord = PROGS[0][0];
  private resolvePending = false;
  private level = 0;
  private lastNow = 0;
  private busTarget = -1;
  /** Музыка включена (M, кнопка на заставке). */
  enabled = Music.loadEnabled();

  static loadEnabled(): boolean {
    try {
      return localStorage.getItem(MUSIC_KEY) !== '0';
    } catch {
      return true;
    }
  }

  static saveEnabled(on: boolean): void {
    try {
      localStorage.setItem(MUSIC_KEY, on ? '1' : '0');
    } catch { /* некритично */ }
  }

  get started(): boolean {
    return this.ctx !== null;
  }

  start(ctx: BaseAudioContext, out: AudioNode): void {
    if (this.ctx) return;
    this.ctx = ctx;
    this.bus = ctx.createGain();
    this.bus.gain.value = 0;
    this.bus.connect(out);
    const len = Math.floor(ctx.sampleRate * 0.5);
    this.noise = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.lastNow = ctx.currentTime;
  }

  /** Волна зачищена: на ближайшей доле — колокольчик ре мажор. */
  resolve(): void {
    this.resolvePending = true;
  }

  /** Каждый кадр: громкость и ноты на AHEAD вперёд. */
  update(s: MusicState): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    const dt = Math.max(0, now - this.lastNow);
    this.lastNow = now;
    const target = this.enabled && s.mode !== 'over' ? LEVEL * s.duck : 0;
    if (Math.abs(target - this.busTarget) > 1e-3) {
      this.busTarget = target;
      this.bus.gain.setTargetAtTime(target, now, s.mode === 'over' ? 0.8 : 0.25);
    }
    if (!this.enabled || s.mode === 'over') {
      this.running = false;
      this.resolvePending = false;
      return;
    }
    if (!this.running) {
      this.running = true;
      this.step = 0;
      this.nextT = now + 0.1;
      this.drums = false;
      this.level = s.intensity;
    }
    this.level += (s.intensity - this.level) * (1 - Math.exp(-dt / 2));
    if (this.nextT < now - 0.2) this.nextT = now + 0.05; // вкладка спала — не догонять пропущенное
    while (this.nextT < now + AHEAD) {
      this.playStep(this.step, this.nextT, s);
      this.step++;
      this.nextT += STEP;
    }
  }

  private playStep(i: number, t: number, s: MusicState): void {
    const inBar = i % BAR;
    // ударные включаются и стихают с начала такта
    if (inBar === 0) this.drums = s.mode === 'wave';
    if (i % CHORD === 0) {
      const prog = s.hours >= DAWN_FROM ? DAWN : PROGS[(Math.max(1, s.wave) - 1) % PROGS.length];
      this.chord = prog[Math.floor(i / CHORD) % prog.length];
      this.pad(this.chord, t, CHORD * STEP, s.mode === 'wave');
    }
    if (this.resolvePending && inBar % 4 === 0) {
      this.resolvePending = false;
      this.bell(t);
    }
    if (!this.drums) return;
    const I = this.level;
    if (i % 2 === 0) {
      const e = inBar / 2;
      if (I > 0.25 || e % 2 === 0) this.bass(this.chord, t, ACCENT[e], I);
    }
    if (inBar === 0 || inBar === 8 || (I > 0.55 && inBar === 14)) this.kick(t, I);
    if (I > 0.45 && (inBar === 4 || inBar === 12)) this.snare(t);
    if (I > 0.3 && (inBar % 4 === 2 || (I > 0.75 && inBar % 2 === 1))) this.hat(t, inBar % 4 === 2 ? 1 : 0.5);
    if (I > 0.6) this.arp(this.chord, t, i);
  }

  /** Подложка: аккорд из четырёх нот, по две пилы с расстройкой, фильтр «дышит» за два такта. */
  private pad(c: Chord, t: number, dur: number, wave: boolean): void {
    const ctx = this.ctx!;
    const notes = [c.root, c.root + (c.minor ? 3 : 4), c.root + 7, c.root + 12];
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.Q.value = 0.6;
    kRate(lp.frequency); // «дыхание» фильтра — раз в блок звука, не на каждый отсчёт (дешевле)
    const base = 520 + 700 * this.level;
    lp.frequency.setValueAtTime(base, t);
    lp.frequency.linearRampToValueAtTime(base * 1.7, t + dur * 0.5);
    lp.frequency.linearRampToValueAtTime(base, t + dur);
    const g = ctx.createGain();
    const peak = wave ? 0.05 : 0.04;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.9);
    g.gain.setValueAtTime(peak, t + dur - 0.3);
    g.gain.linearRampToValueAtTime(0.0001, t + dur + 1);
    lp.connect(g).connect(this.bus);
    for (const m of notes) {
      for (const det of [-7, 7]) {
        const o = ctx.createOscillator();
        o.type = 'sawtooth';
        o.frequency.value = hz(m);
        o.detune.value = det;
        o.connect(lp);
        o.start(t);
        o.stop(t + dur + 1.1);
      }
    }
  }

  /** Бас: пила со сводящимся фильтром (чем выше напряжение — тем ярче удар) и тон октавой ниже. */
  private bass(c: Chord, t: number, accent: number, I: number): void {
    const ctx = this.ctx!;
    let m = 36 + (c.root % 12);
    if (m > 43) m -= 12;
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.value = hz(m);
    const sub = ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.value = hz(m);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.Q.value = 5;
    kRate(lp.frequency);
    lp.frequency.setValueAtTime(220 + 1500 * I * accent, t);
    lp.frequency.exponentialRampToValueAtTime(120, t + 0.16);
    const g = ctx.createGain();
    const peak = 0.16 * accent;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.006);
    g.gain.exponentialRampToValueAtTime(peak * 0.25, t + 0.16);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.29);
    const sg = ctx.createGain();
    sg.gain.value = 0.6;
    o.connect(lp).connect(g);
    sub.connect(sg).connect(g);
    g.connect(this.bus);
    o.start(t);
    sub.start(t);
    o.stop(t + 0.32);
    sub.stop(t + 0.32);
  }

  private kick(t: number, I: number): void {
    const ctx = this.ctx!;
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(125, t);
    o.frequency.exponentialRampToValueAtTime(44, t + 0.12);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.42 * (0.6 + 0.4 * I), t + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
    o.connect(g).connect(this.bus);
    o.start(t);
    o.stop(t + 0.34);
  }

  private snare(t: number): void {
    const ctx = this.ctx!;
    const n = this.noiseSrc(t, 0.16);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1800;
    bp.Q.value = 0.7;
    const g = this.decay(t, 0.12, 0.15);
    n.connect(bp).connect(g);
    const o = ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.setValueAtTime(190, t);
    o.frequency.exponentialRampToValueAtTime(150, t + 0.08);
    const og = this.decay(t, 0.1, 0.09);
    o.connect(og);
    o.start(t);
    o.stop(t + 0.1);
  }

  private hat(t: number, acc: number): void {
    const ctx = this.ctx!;
    const n = this.noiseSrc(t, 0.06);
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 7000;
    const g = this.decay(t, 0.045 * acc, 0.035);
    n.connect(hp).connect(g);
  }

  /** Арпеджио шестнадцатыми по нотам аккорда двумя октавами выше, вперемежку слева и справа. */
  private arp(c: Chord, t: number, i: number): void {
    const ctx = this.ctx!;
    const steps = [0, c.minor ? 3 : 4, 7, 12, 7, c.minor ? 3 : 4];
    const o = ctx.createOscillator();
    o.type = 'square';
    o.frequency.value = hz(c.root + 12 + steps[i % steps.length]);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 2200;
    const g = this.decay(t, 0.028, 0.13, false);
    o.connect(lp).connect(g);
    if (typeof ctx.createStereoPanner === 'function') {
      const p = ctx.createStereoPanner();
      p.pan.value = i % 2 ? 0.35 : -0.35;
      g.connect(p).connect(this.bus);
    } else {
      g.connect(this.bus);
    }
    o.start(t);
    o.stop(t + 0.15);
  }

  /** Волна зачищена: колокольчик ре мажор (ре–фа-диез–ля–ре) — разрешение. */
  private bell(t: number): void {
    const ctx = this.ctx!;
    [74, 78, 81, 86].forEach((m, k) => {
      const at = t + k * 0.16;
      for (const [mul, type, peak] of [[1, 'sine', 0.06], [2.01, 'triangle', 0.015]] as const) {
        const o = ctx.createOscillator();
        o.type = type;
        o.frequency.value = hz(m) * mul;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, at);
        g.gain.linearRampToValueAtTime(peak, at + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, at + 1.6);
        o.connect(g).connect(this.bus);
        o.start(at);
        o.stop(at + 1.65);
      }
    });
  }

  private noiseSrc(t: number, dur: number): AudioBufferSourceNode {
    const n = this.ctx!.createBufferSource();
    n.buffer = this.noise;
    n.start(t, Math.random() * (this.noise.duration - dur), dur);
    return n;
  }

  /** Гейн с мгновенной атакой и экспоненциальным спадом, подключён к шине (или нет — connect=false). */
  private decay(t: number, peak: number, dur: number, connect = true): GainNode {
    const g = this.ctx!.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    if (connect) g.connect(this.bus);
    return g;
  }
}
