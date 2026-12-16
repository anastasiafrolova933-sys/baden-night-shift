import * as T from 'three';
import type { Game } from '../core/Game';
import type { Zombie } from '../enemies/Zombie';
import { HULL } from '../world/Sedan';

export type CarState = { x:number; z:number; yaw:number; driver:number; hp:number };

export class Vehicle {
  driving=false;
  speed=0;
  private turn=0;
  get steering(){ return this.turn; }
  private smoke=0;
  private sinking?:{time:number; surface:number; bed:number; start:number; pitch:number; roll:number; direction:number};
  private waitingForExit=false;
  get flooded(){ return !!this.sinking; }
  private dents=0;
  private readonly touching=new Set<Zombie>();
  private readonly hitDir=new T.Vector3();
  private dentCooldown=0;
  // A zombie must reach the vehicle itself. Check in its local frame on slopes too.
  withinReach(from:T.Vector3,extra=0) {
    if(!this.driving || !this.g.level.car.hp) return false;
    const p=this.g.level.car.group.worldToLocal(this.point.copy(from));
    return Math.abs(p.y)<1.5 &&
      Math.hypot(Math.max(0,Math.abs(p.x)-.94),Math.max(0,Math.abs(p.z)-2.34))<.94+extra;
  }
  bash(from:T.Vector3) {
    if(this.g.arena.active || this.dentCooldown>0 || !this.withinReach(from,.24)) return;
    this.dentCooldown=.28;
    this.g.sound.impact('metal',.78,from);
    if(++this.dents===3) {
      this.dents=0;
      this.damage(this.g.level.car.hp-1);
    }
  }
  private point=new T.Vector3();
  readonly contacts=[new T.Vector3(),new T.Vector3(),new T.Vector3()];
  private remote?:CarState;
  onRide?: (enter:boolean)=>void;
  constructor(private g:Game) {}
  get hint() {
    const {car}=this.g.level;
    if(this.flooded) return null;
    if (this.driving) return 'Выйти · '+Math.round(Math.abs(this.speed)*3.6)+' км/ч · Кузов '+car.hp+'/'+car.spec.hp;
    if (!car.hp || car.driver>=0 || car.group.position.distanceTo(this.g.player.position)>3.85) return null;
    return 'Сесть в W205';
  }
  reset() {
    this.remote=undefined;
    this.driving=false;
    this.mode(false);
    this.sinking=undefined;
    this.waitingForExit=false;
    this.dents=this.dentCooldown=0;
    this.touching.clear();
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
    this.touching.clear();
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
    if(this.sinking) {
      // Prefer a clear spot in the same pool, never teleport across the coping.
      for(const [u,v] of [[-1.6,0],[1.6,0],[0,-2.6],[0,2.6],[0,0]]) {
        const x=p.x+c*u+s*v,z=p.z-s*u+c*v, y=g.level.swimFloorAt(x,z,-.38);
        if(y===null || Math.abs(g.level.waterYAt(x,z)-this.sinking.surface)>.1) continue;
        this.point.set(x,y,z);
        g.level.resolveCapsule(this.point,.4,1.8);
        if(Math.hypot(x-this.point.x,z-this.point.z)<.17) break;
      }
      g.player.travel(this.point.x,this.point.y,this.point.z,r.y);
      return;
    }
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
    // The final parked position already travels in every room snapshot, including reconnects.
    // Wait for that position to be acknowledged before requesting the multiplayer exit.
    if(!this.flooded && state.hp && this.inDeepWater(state.x,state.z)) {
      car.move(state.x,state.z,state.yaw);
      this.flood(silent);
    }
    if(this.flooded) {
      this.remote=undefined;
      if(local && !this.waitingForExit) {
        this.waitingForExit=true;
        this.onRide?.(false);
      }
      this.ride(false);
      car.driver=state.driver;
      car.setHp(state.hp);
      return;
    }
    if(silent || local!==this.driving) car.move(state.x,state.z,state.yaw);
    this.remote=local?undefined:state;
    car.driver=state.driver;
    this.ride(local);
    this.damage(state.hp,silent);
  }
  damage(hp:number,silent=false) {
    const g=this.g, car=g.level.car;
    if(hp===car.hp || this.flooded) return;
    car.setHp(hp);
    if(!hp) {
      this.g.glass.wreckCar(silent);
      this.ride(false);
    }
    if(silent) return;
    const at=this.point.copy(car.group.position);
    at.y+=.87;
    if(!hp) {
      g.effects.rpgImpact(at,4,window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      g.sound.rpgImpact(at,4);
      this.smoke=5;
    } else g.effects.dust(at,1);
  }
  private inDeepWater(x:number,z:number) {
    const l=this.g.level;
    const bed=l.swimFloorAt(x,z,-1.62,10);
    if(bed===null) return false;
    const surface=l.waterYAt(x,z);
    return surface-bed>=.95 && Math.abs(surface-l.baseHeightAt(x,z))<.55;
  }
  private flood(silent=false) {
    if(this.sinking) return;
    const {level,effects,sound}=this.g,car=level.car,p=car.group.position;
    const surface=level.waterYAt(p.x,p.z);
    this.sinking={time:silent?3:0,start:p.y,surface,bed:level.swimFloorAt(p.x,p.z,0,10)!,
      pitch:car.group.rotation.x,roll:car.group.rotation.z,direction:this.speed<0?-1:1};
    for(const box of car.boxes) box.off=true;
    this.ride(false);
    this.speed=this.turn=0;
    this.submerge(0);
    if(silent) return;
    effects.splash(this.point.copy(p).setY(surface),true);
    sound.splash(true);
  }
  private submerge(dt:number) {
    const f=this.sinking!,car=this.g.level.car,body=car.group;
    const old=f.time;
    f.time=Math.min(3,old+dt);
    const k=T.MathUtils.smoothstep(f.time,0,3);
    const dip=Math.sin(k*Math.PI);
    body.position.y=T.MathUtils.lerp(f.start,f.bed,k);
    body.rotation.x=f.pitch*(1-k)-f.direction*.198*dip;
    body.rotation.z=f.roll*(1-k)+.062*Math.sin(k*2*Math.PI);
    body.updateMatrixWorld(true);
    if(Math.floor(old*4)!==Math.floor(f.time*4) && k<.98) {
      for(const side of [-1,1]) {
        this.point.set(side*.91,0,f.direction*(k*3.4-1.7)).applyMatrix4(body.matrixWorld);
        this.g.effects.splash(this.point.setY(f.surface));
      }
    }
  }
  private clear(x:number,z:number,yaw:number) {
    const level=this.g.level,b=level.bounds,h=level.baseHeightAt(x,z);
    if (x<b.minX+2.6 || x>b.maxX-2.6 || z<b.minZ+2.6 || z>b.maxZ-2.6) return false;
    const s=Math.sin(yaw), c=Math.cos(yaw);
    for(const d of [-1.47,0,1.47]){
      const px=x+d*s,pz=z+d*c,y=level.baseHeightAt(px,pz);
      if(Math.abs(y-h)>.55) return false;
      if(level.isInWater(px,pz) && (level.swimFloorAt(px,pz)===null ||
         Math.abs(level.waterYAt(px,pz)-y)>.55)) return false;
      for(const o of level.obstacles) {
        if(o.off || o.car || o.movable || o.maxY<y+.286 || o.minY>y+1.42 ||
          o.minX>px+.91 || o.maxX<px-.91 || o.minZ>pz+.91 || o.maxZ<pz-.91) continue;
        const dx=px-T.MathUtils.clamp(px,o.minX,o.maxX), dz=pz-T.MathUtils.clamp(pz,o.minZ,o.maxZ);
        if(dx*dx+dz*dz<.82) return false;
      }
    }
    return true;
  }
  // Check only accepted movement. Sweep the leading bumper through the step before
  // next frame's capsule solver separates the actors from the four body colliders.
  private bump(zombies:readonly Zombie[], oldX:number, oldZ:number, oldYaw:number, distance:number) {
    const {car}=this.g.level;
    const body=car.group, p=body.position, yaw=body.rotation.y, dir=-Math.sign(distance);
    const fx=Math.sin(yaw)*dir, fz=Math.cos(yaw)*dir;
    const vx=p.x-oldX, vz=p.z-oldZ;
    const steps=Math.max(1,Math.ceil((Math.abs(distance)+Math.abs(yaw-oldYaw)*2.34)/.18));
    const speed=Math.abs(this.speed);
    let sound=0;
    for(const z of this.touching) {
      if(z.isDead || !this.withinReach(z.position,.2)) this.touching.delete(z);
    }
    for(const z of zombies) {
      if(z.isDead || this.touching.has(z)) continue;
      const pos=z.position, dx=pos.x-oldX, dz=pos.z-oldZ;
      if(Math.abs(pos.y-p.y)>1.3 || dx*fx+dz*fz<1.38 ||
        Math.hypot(dx,dz)>3.96+Math.abs(distance)) continue;
      const radius=z.contactRadius+.055;
      let touch=false, side=0;
      for(let i=0;i<=steps;i++) {
        const f=i/steps, a=oldYaw+(yaw-oldYaw)*f, s=Math.sin(a), c=Math.cos(a);
        const x=dx-vx*f, y=dz-vz*f;
        side=x*c-y*s;
        const u=Math.abs(side), v=dir*(x*s+y*c);
        if(u>.94+radius || v<1.46) continue;
        // Match the foremost AABB from Sedan.move, including a turned car.
        const ex=HULL.halfWidth*Math.abs(c)+HULL.halfDepth*Math.abs(s);
        const ez=HULL.halfWidth*Math.abs(s)+HULL.halfDepth*Math.abs(c);
        const ax=Math.max(0,Math.abs(x-dir*HULL.end*HULL.spacing*s)-ex);
        const az=Math.max(0,Math.abs(y-dir*HULL.end*HULL.spacing*c)-ez);
        if(ax*ax+az*az<=radius*radius) { touch=true; break; }
      }
      if(!touch) continue;
      if(speed<2) {
        this.g.level.resolveCapsule(pos,z.contactRadius,1.7);
        continue;
      }
      const glance=T.MathUtils.smoothstep(Math.abs(side),.65,1.42);
      const outward=side*(.32+.54*glance);
      this.hitDir.set(fx+outward*Math.cos(yaw),0,fz-outward*Math.sin(yaw)).normalize();
      this.touching.add(z);
      z.struckByCar(this.hitDir,speed*(1-.46*glance));
      sound=Math.max(sound,Math.min(1,speed/9));
    }
    if(sound>0) this.g.sound.impact('metal',.34+.56*sound,p);
  }

  update(dt:number,live:boolean,zombies:readonly Zombie[]=[]) {
    const g=this.g,car=g.level.car,{position:p,rotation:r}=car.group;
    if(this.flooded) {
      if(this.sinking!.time<3) this.submerge(dt);
      return;
    }
    if(live) this.dentCooldown=Math.max(0,this.dentCooldown-dt);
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
    // Hold the exact position sent by Arena until the room confirms entry into water.
    if(g.arena.active && this.inDeepWater(+p.x.toFixed(3),+p.z.toFixed(3))) {
      this.speed=0;
      return;
    }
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
    if(Math.abs(travel)>.0001 && this.clear(x,z,yaw)) {
      const px=p.x,pz=p.z,oldYaw=r.y;
      car.move(x,z,yaw,travel,this.turn);
      if(!g.arena.active && car.hp && zombies.length) this.bump(zombies,px,pz,oldYaw,travel);
    }
    else if(Math.abs(travel)>.0001) {
      if(Math.abs(this.speed)>3) g.sound.impact('metal',.8);
      this.speed=0;
    }
    g.player.travel(p.x,p.y,p.z,r.y);
    if(this.inDeepWater(p.x,p.z)) {
      if(g.arena.active) this.speed=0;
      else this.flood();
      return;
    }
    if (!g.camera.isOrbiting && Math.abs(this.speed)>.3) {
      const diff=r.y-g.camera.yaw;
      g.camera.yaw+=Math.atan2(Math.sin(diff),Math.cos(diff))*(1-Math.exp(-dt*5));
    }
  }
}
