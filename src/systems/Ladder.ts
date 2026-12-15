import * as THREE from 'three';
import type { Game } from '../core/Game';
import { bathRoofAt, ladderPoint } from '../world/Bath';

const [lx,lz] = ladderPoint(.96), [tx,tz] = ladderPoint(-1.35);
const [bx,bz] = ladderPoint(1.61);
const top = bathRoofAt(tx,tz);
const face = Math.atan2(lx-tx,lz-tz);
export class Ladder {
  active = false;
  private rise = true;
  private time = 0;
  private from = new THREE.Vector3();
  constructor(private g: Game) {}
  get hint() {
    if (this.g.level.buildings.parts[2].stage >= 3) return null;
    const {x,y,z} = this.g.player.position;
    if (y > 5.4 && Math.hypot(x-tx,z-tz) < 2.55) return 'Спуститься во двор';
    if (y < 1.6 && Math.hypot(x-lx,z-lz) < 2.28 && z > -5.46) return 'На крышу пул-бара';
    return null;
  }
  begin() {
    if (!this.hint || this.active) return;
    this.active = true;
    this.from.copy(this.g.player.position);
    this.rise = this.from.y < 2;
    this.time = 0;
    this.g.camera.yaw = face;
    this.g.camera.pitch = -.1;
  }
  update(dt:number) {
    if (!this.active) return;
    const g = this.g;
    if (g.level.buildings.parts[2].stage >= 3) { this.active = false; return; }
    this.time += dt;
    const low = g.level.baseHeightAt(bx,bz);
    const t = Math.min(1,this.time / 3.85);
    const phase = this.rise ? t : 1-t;
    const up = THREE.MathUtils.clamp((phase-.12)/.68,0,1);
    const walk = THREE.MathUtils.smoothstep(phase,.78,1);
    const getOn = 1-THREE.MathUtils.smoothstep(phase,0,.12);
    const a = this.rise ? this.from.x : bx, b = this.rise ? this.from.z : bz;
    const c = this.rise ? tx : this.from.x, d = this.rise ? tz : this.from.z;
    const h = this.rise ? top : this.from.y;
    const y = THREE.MathUtils.lerp(low,Math.max(h,top)+.18,up) + (h-Math.max(h,top)-.18)*walk;
    g.player.travel(lx+(a-lx)*getOn+(c-lx)*walk,y,lz+(b-lz)*getOn+(d-lz)*walk,face,t<1?dt:0);
    if (t===1) {
      this.active = false;
      g.camera.pitch = -.19;
      if (!this.rise) g.camera.yaw = face + Math.PI;
    }
  }
}
