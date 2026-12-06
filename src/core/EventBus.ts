// Типизированная шина событий: системы общаются через неё, не зная друг о друге.
export interface GameEvents {
  playerDamaged: (dmg: number, from?: { x: number; y: number; z: number }) => void; // from — где зомби (звук укуса)
  waveStarted: (wave: number, count: number) => void;
  waveCleared: (wave: number) => void;
  zombieKilled: (x: number, y: number, z: number) => void; // y — пол под зомби (в здании 1,05)
  shotFired: () => void;
}

type EventKey = keyof GameEvents;

class EventBus {
  private handlers: { [K in EventKey]?: Set<GameEvents[K]> } = {};

  private setFor<K extends EventKey>(event: K): Set<GameEvents[K]> {
    const map = this.handlers as Record<K, Set<GameEvents[K]> | undefined>;
    return (map[event] ??= new Set());
  }

  on<K extends EventKey>(event: K, fn: GameEvents[K]): void {
    this.setFor(event).add(fn);
  }

  off<K extends EventKey>(event: K, fn: GameEvents[K]): void {
    this.handlers[event]?.delete(fn);
  }

  emit<K extends EventKey>(event: K, ...args: Parameters<GameEvents[K]>): void {
    this.handlers[event]?.forEach((fn) => (fn as (...a: unknown[]) => void)(...args));
  }
}

export const events = new EventBus();
