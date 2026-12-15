import * as T from 'three';
import type { Game } from '../core/Game';

export type CarState = { x:number; z:number; yaw:number; driver:number; hp:number };

export class Vehicle {
  driving=false;
  speed=0;
  private turn=0;
  private smoke=0;
  private point=new T.Vector3();
  readonly contacts=[new T.Vector3(),new T.Vector3(),new T.Vector3()];
  private remote?:CarState;
  onRide?: (enter:boolean)=>void;
  constructor(private g:Game) {}
  get hint() {
    const {car}=this.g.level;
    if (this.driving) return 'Выйти · '+Math.round(Math.abs(this.speed)*3.6)+' км/ч';
    if (!car.hp || car.driver>=0 || car.group.position.distanceTo(this.g.player.position)>3.85) return null;
    return 'Сесть в W205';
  }
  reset() {
    this.remote=undefined;
    this.driving=false;
    this.mode(false);
    this.speed=this.turn=this.smoke=0;
    this.g.level.car.reset();
  }
  toggle() {
    if (!this.hint) return;
    if(this.g.arena.active) this.onRide?.(!this.driving);
    else this.ride(!this.driving);
  }
  private mode(on:boolean) {
    const button=document.getElementById('btn-jump');
    if(button) button.textContent=on?'ТОРМОЗ':'ПРЫЖОК';
    document.body?.classList.toggle('driving',on);
  }
  private ride(enter:boolean) {
    if(this.driving===enter) return;
    this.driving=enter;
    this.mode(enter);
    this.turn=this.speed=0;
    const g=this.g, car=g.level.car, {position:p,rotation:r}=car.group;
    g.input.aimHeld=g.input.fireHeld=false;
    if(enter) {
      g.camera.yaw=r.y; g.camera.pitch=-.22;
      g.player.travel(p.x,p.y,p.z,r.y);
      return;
    }
    const s=Math.sin(r.y),c=Math.cos(r.y);
    for(const [u,v] of [[-1.88,0],[1.88,0],[0,3.35],[0,-3.35],[-2.2,-1],[2.2,1]]) {
      const x=p.x+c*u+s*v,z=p.z-s*u+c*v, y=g.level.baseHeightAt(x,z);
      this.point.set(x,y,z);
      g.level.resolveCapsule(this.point,.4,1.8);
      if(Math.hypot(x-this.point.x,z-this.point.z)<.2 && !g.level.isInWater(x,z)) break;
    }
    g.player.travel(this.point.x,this.point.y,this.point.z,r.y);
  }
  sync(state:CarState,me:number,silent=false) {
    const car=this.g.level.car;
    const local=state.driver===me && me>=0 && state.hp>0;
    if(silent || local!==this.driving) car.move(state.x,state.z,state.yaw);
    this.remote=local?undefined:state;
    car.driver=state.driver;
    this.ride(local);
    this.damage(state.hp,silent);
  }
  damage(hp:number,silent=false) {
    const g=this.g, car=g.level.car;
    if(hp===car.hp) return;
    car.setHp(hp);
    if(!hp) this.ride(false);
    if(silent) return;
    const at=this.point.copy(car.group.position);
    at.y+=.87;
    if(!hp) {
      g.effects.rpgImpact(at,4,window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      g.sound.rpgImpact(at,4);
      this.smoke=5;
    } else g.effects.dust(at,1);
  }
  private clear(x:number,z:number,yaw:number) {
    const level=this.g.level,b=level.bounds,h=level.baseHeightAt(x,z);
    if (x<b.minX+2.6 || x>b.maxX-2.6 || z<b.minZ+2.6 || z>b.maxZ-2.6) return false;
    const s=Math.sin(yaw), c=Math.cos(yaw);
    for(const d of [-1.47,0,1.47]){
      const px=x+d*s,pz=z+d*c,y=level.baseHeightAt(px,pz);
      if(Math.abs(y-h)>.55 || level.isInWater(px,pz)) return false;
      for(const o of level.obstacles) {
        if(o.off || o.car || o.movable || o.maxY<y+.21 || o.minY>y+1.42 ||
          o.minX>px+.91 || o.maxX<px-.91 || o.minZ>pz+.91 || o.maxZ<pz-.91) continue;
        const dx=px-T.MathUtils.clamp(px,o.minX,o.maxX), dz=pz-T.MathUtils.clamp(pz,o.minZ,o.maxZ);
        if(dx*dx+dz*dz<.82) return false;
      }
    }
    return true;
  }
  update(dt:number,live:boolean) {
    const g=this.g,car=g.level.car,{position:p,rotation:r}=car.group;
    if (this.smoke>0) {
      const before=this.smoke;
      this.smoke-=dt;
      if(Math.floor(this.smoke*5)!==Math.floor(before*5)) g.effects.dust(this.point.copy(p).add(new T.Vector3(0,1,0)),2);
    }
    const goal=this.remote;
    if (goal && !this.driving && (Math.abs(p.x-goal.x)+Math.abs(p.z-goal.z)+Math.abs(r.y-goal.yaw)>.001)) {
      const k=1-Math.exp(-16*dt), ang=goal.yaw-r.y;
      car.move(p.x+(goal.x-p.x)*k,p.z+(goal.z-p.z)*k,r.y+Math.atan2(Math.sin(ang),Math.cos(ang))*k,
        k*Math.hypot(goal.x-p.x,goal.z-p.z));
    }
    this.contacts.forEach((v,i)=>v.set(0,0,(i-1)*1.44).applyMatrix4(car.group.matrixWorld));
    if(!live || !this.driving) return;
    const keys=g.input;
    const throttle=T.MathUtils.clamp(+keys.isDown('KeyW')- +keys.isDown('KeyS')-keys.touchMove.z,-1,1);
    const steer=T.MathUtils.clamp(+keys.isDown('KeyA')- +keys.isDown('KeyD')-keys.touchMove.x,-1,1);
    const brake=keys.isDown('Space') || keys.wasPressed('Space');
    if(g.touchMode && brake) this.speed=0;
    this.speed=T.MathUtils.damp(this.speed,brake?0:throttle*(throttle>0?16:6),brake?8:this.speed*throttle<0?4.7:throttle?.97:1.55,dt);
    this.turn=T.MathUtils.damp(this.turn,steer*.57,6,dt);
    const travel=dt*this.speed;
    const yaw=r.y+travel*Math.tan(this.turn)/(2.9+Math.abs(this.speed)*.18);
    const x=p.x-Math.sin(yaw)*travel,z=p.z-Math.cos(yaw)*travel;
    if(Math.abs(travel)>.0001 && this.clear(x,z,yaw)) car.move(x,z,yaw,travel,this.turn);
    else if(Math.abs(travel)>.0001) {
      if(Math.abs(this.speed)>3) g.sound.impact('metal',.8);
      this.speed=0;
    }
    g.player.travel(p.x,p.y,p.z,r.y);
    if (!g.camera.isOrbiting && Math.abs(this.speed)>.3) {
      const diff=r.y-g.camera.yaw;
      g.camera.yaw+=Math.atan2(Math.sin(diff),Math.cos(diff))*(1-Math.exp(-dt*5));
    }
  }
}
