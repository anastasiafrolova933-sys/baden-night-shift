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

  /** Выстрел: шумовой хлопок с падающим фильтром + низкий удар. */
  shot(): void {
    if (!this.ready || !this.ctx) return;
    const t = this.ctx.currentTime;
    const n = this.noise(0.14);
    const g = this.env(0.14, 0.8);
    if (n && g) {
      const f = this.ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.setValueAtTime(3200, t);
      f.frequency.exponentialRampToValueAtTime(400, t + 0.12);
      n.connect(f);
      f.connect(g);
      n.start(t);
    }
    this.osc('triangle', 160, 50, 0.1, 0.5);
  }

  /** Перезарядка: два механических щелчка. */
  reload(): void {
    if (!this.ready) return;
    this.osc('square', 950, 700, 0.03, 0.25);
    this.osc('square', 700, 1100, 0.035, 0.25, 0.35);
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

  /** Смерть игрока. */
  death(): void {
    if (!this.ready) return;
    this.osc('sawtooth', 200, 55, 0.9, 0.35);
  }
}
