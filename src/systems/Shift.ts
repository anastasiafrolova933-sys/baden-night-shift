import { CONFIG } from '../core/config';

// Смена (с 07.12.2026): часы 22:00 → 06:00 идут, пока идёт игра (пауза, меню оружия и экран
// гибели их останавливают). Дожил до 06:00 — рассвет и финал смены. Здесь же лучший счёт.

const S = CONFIG.shift;
const BEST_KEY = 'ns_best';

export class Shift {
  /** Часов смены прошло: 0 — 22:00, S.hours — 06:00. */
  hours = 0;
  /** Полный час смены (1…S.hours) — бой часов, подписи «полночь», «час до рассвета». */
  onHour: ((hour: number) => void) | null = null;
  private lastHour = 0;

  reset(): void {
    this.hours = 0;
    this.lastHour = 0;
  }

  /** Часы вперёд на dt секунд игры. true — ровно в этот кадр наступил рассвет. */
  update(dt: number): boolean {
    if (this.done) return false;
    this.hours = Math.min(S.hours, this.hours + dt / S.hourSeconds);
    const h = Math.floor(this.hours + 1e-9);
    while (this.lastHour < h) this.onHour?.(++this.lastHour);
    return this.done;
  }

  /** Переставить часы (?debug, сцены проверки): без боя часов за пропущенное. */
  set(hours: number): void {
    this.hours = Math.max(0, Math.min(S.hours, hours));
    this.lastHour = Math.floor(this.hours + 1e-9);
  }

  get done(): boolean { return this.hours >= S.hours; }

  /** Доля смены 0…1 (полоска под часами). */
  get progress(): number { return this.hours / S.hours; }

  /** «23:41» — по часам смены. */
  clock(hours = this.hours): string {
    const min = Math.floor((S.startHour * 60 + hours * 60) % 1440);
    return `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;
  }

  /** Лучший счёт на этом устройстве (0 — ещё не играли). */
  static best(): number {
    try { return Math.max(0, Number(localStorage.getItem(BEST_KEY) ?? 0) || 0); } catch { return 0; }
  }

  /** Запомнить счёт, если он лучше. true — новый рекорд. */
  static saveBest(score: number): boolean {
    if (score <= Shift.best()) return false;
    try { localStorage.setItem(BEST_KEY, String(score)); } catch { /* некритично */ }
    return true;
  }
}
