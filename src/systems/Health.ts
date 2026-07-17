// Общий компонент здоровья — используется и игроком, и зомби.
export class Health {
  current: number;
  private deathFns: Array<() => void> = [];
  private damageFns: Array<(dmg: number) => void> = [];

  constructor(public max: number) {
    this.current = max;
  }

  get isDead(): boolean { return this.current <= 0; }
  get ratio(): number { return Math.max(this.current / this.max, 0); }

  damage(amount: number): void {
    if (this.isDead) return;
    this.current = Math.max(0, this.current - amount);
    for (const fn of this.damageFns) fn(amount);
    if (this.isDead) for (const fn of this.deathFns) fn();
  }

  heal(amount: number): void {
    if (this.isDead) return;
    this.current = Math.min(this.max, this.current + amount);
  }

  reset(): void { this.current = this.max; }

  onDamage(fn: (dmg: number) => void): void { this.damageFns.push(fn); }
  onDeath(fn: () => void): void { this.deathFns.push(fn); }
}
