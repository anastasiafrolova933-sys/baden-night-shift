import { Vector4, type InstancedBufferAttribute } from 'three';
import type { PoolSpec } from './Water';

// Два соседних зеркала делят волну, только если обращённые друг к другу
// проёмы действительно сходятся на одной высоте. У прочих чаш свой номер.
export function basinId(pools: readonly PoolSpec[], p: PoolSpec): number {
  const id = pools.indexOf(p);
  const a = p.open;
  if (!a || p.rot) return id;
  const acrossX = a.side === 'w' || a.side === 'e';
  const sign = a.side === 'e' || a.side === 's' ? 1 : -1;
  const opposite = { w:'e', e:'w', n:'s', s:'n' }[a.side];
  for (let j = 0; j < id; j++) {
    const other = pools[j], b = other.open;
    if (!b || b.side !== opposite || other.rot || (p.base ?? 0) !== (other.base ?? 0)) continue;
    if (Math.max(a.from,b.from) >= Math.min(a.to,b.to)) continue;
    const gap = acrossX ? other.x-p.x-sign*(other.w+p.w)/2 : other.z-p.z-sign*(other.d+p.d)/2;
    if (Math.abs(gap) < .01) return j;
  }
  return id;
}

export const MAX_WAVES = 6;

// Используем время и координаты кругов Ripples. Храним только наиболее заметные
// возмущения для преломления. Остальные видны в слое бликов, как и прежде.
export class PoolMotion {
  readonly fronts = Array.from({length: MAX_WAVES}, () => new Vector4());
  readonly basins = new Float32Array(MAX_WAVES);
  readonly count = {value: 0};
  private readonly weights = new Float32Array(MAX_WAVES);
  private readonly limit: number;

  constructor(lowSpec: boolean) { this.limit = lowSpec ? 3 : MAX_WAVES; }

  select(events: InstancedBufferAttribute, ids: Int32Array, now: number, eye?: {x:number; z:number}) {
    let n=0;
    for (let i=0; i<events.count; i++) {
      const t=now-events.getZ(i), s=events.getW(i);
      if (t <= 0 || t >= 1.4+.8*s || s<=0) continue;
      const x=events.getX(i), z=events.getY(i);
      const d2=eye ? (eye.x-x)**2+(eye.z-z)**2 : 0;
      const weight=s*(1-t/(1.4+.8*s))/(1+.018*d2);
      if (weight<.025 || (n===this.limit && weight<=this.weights[n-1])) continue;
      let j=Math.min(n,this.limit-1);
      while(j>0 && this.weights[j-1]<weight) {
        this.weights[j]=this.weights[j-1];
        this.fronts[j].copy(this.fronts[j-1]);
        this.basins[j]=this.basins[j-1];
        j--;
      }
      this.fronts[j].set(x,z,t,s);
      this.basins[j]=ids[i];
      this.weights[j]=weight;
      n=Math.min(n+1,this.limit);
    }
    this.count.value=n;
  }
}

// Одинаковые радиус и дисперсия у светлого гребня и у нормали воды.
export const WAVE_GLSL = /* glsl */ `
  float waveRadius(float age, float strength) {
    return .03 + (.30 + .12*strength)*age;
  }
  float waveWidth(float age) { return .035+.05*age; }
  float waveLength(float age) { return .06+.04*age; }
`;
