import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { WEAPONS } from '../core/config';
import type { Game } from '../core/Game';
import { animateWeapon, buildWeaponModel } from './Arsenal';
import { shoulderPod } from '../systems/Rpg';

// Separate near pass: hands stay in front even next to walls and window frames.
export class FirstPerson {
  private scene=new T.Scene();
  private view=new T.PerspectiveCamera(60,1,.025,4);
  private holder=new T.Group();
  private models=WEAPONS.map(w=>buildWeaponModel(w.id));
  private pod=shoulderPod();
  private t=0;
  private zoom=0;
  private support=new T.Group();
  constructor() {
    const key=new T.DirectionalLight(0xffdbbf,1.7);
    key.position.set(-2,1.2,1.4);
    const rim=new T.DirectionalLight(0xb7e6ff,1.85);
    rim.position.set(1,1,-1.6);
    this.scene.add(rim);
    this.scene.add(key,new T.HemisphereLight(0xc3deff,0x927c7c,2.4),this.holder);
    for(const m of this.models) {
      this.holder.add(m.group);
      m.group.traverse(obj=>{
        if(!(obj instanceof T.Mesh) || !(obj.material instanceof T.MeshStandardMaterial)) return;
        const mat=obj.material=obj.material.clone();
        mat.emissive.copy(mat.color).multiplyScalar(.42);
        mat.metalness*=.66;
        mat.roughness=Math.max(.5,mat.roughness);
      });
    }
    this.pod.position.set(.03,0,-.17);
    this.pod.scale.setScalar(.78);
    this.holder.add(this.pod,this.support);
    const glove=new T.MeshStandardMaterial({color:0x282e36,roughness:.7});
    const fabric=new T.MeshStandardMaterial({color:0x131b29,roughness:.9});
    for(const left of [true,false]){
      const root=left?this.support:this.holder;
      const arm=new T.Mesh(new T.CylinderGeometry(.062,.092,left?.45:.31,14),fabric);
      arm.rotation.set(-1.04,0,left?-.53:.42,'ZXY');
      arm.position.set(left?-.1:.079,-.181,.153);
      const palm=new T.Mesh(new RoundedBoxGeometry(.092,.123,.119,3,.037),glove);
      palm.position.set(left?-.032:.016,-.078,0);
      root.add(arm,palm);
      for(let i=0;i<4;i++) {
        const finger=new T.Mesh(new RoundedBoxGeometry(.062,.033,.027,2,.011),glove);
        finger.position.set(left?-.032:.002,-.033,-.041+.027*i);
        root.add(finger);
      }
    }
  }
  draw(g:Game,dt:number) {
    const {camera,weapon,renderer}=g;
    if(!camera.atEyes || camera.isScoped || g.player.health.isDead || g.ladder.active) return;
    const rpg=g.rpgSelected;
    this.pod.visible=rpg;
    this.support.position.set(0,rpg?-.085:0,rpg?-.35:-.26);
    for (let i=0;i<this.models.length;i++) {
      const m=this.models[i];
      m.group.visible=!rpg && weapon.def.id===WEAPONS[i].id;
      if(m.group.visible) animateWeapon(m,weapon.reloadProgress,weapon.cycleProgress);
    }
    const bob=Math.min(1,g.player.speedNow/5);
    this.t+=dt*(2+9*bob);
    this.zoom=T.MathUtils.damp(this.zoom,camera.isAiming?1:0,14,dt);
    const aim=this.zoom, lower=rpg?0:Math.max(weapon.switchLower,Math.sin(weapon.reloadProgress*Math.PI));
    this.holder.position.set((rpg?.25:.198)*(1-aim)+Math.sin(this.t)*bob*.008,
      (rpg?-.19:-.168)+aim*.06+.004*Math.cos(2*this.t)-lower*.14,-.382);
    this.holder.rotation.set(.053-lower*.56,.14*(1-aim),-.074*(1-aim)-lower*.42);
    this.scene.environment=g.level.car.targets[0].material instanceof T.MeshStandardMaterial ?
      g.level.car.targets[0].material.envMap : null;
    this.scene.environmentIntensity=.22;
    this.view.aspect=camera.camera.aspect;
    this.view.updateProjectionMatrix();
    const auto=renderer.autoClear;
    renderer.autoClear=false;
    renderer.clearDepth();
    renderer.render(this.scene,this.view);
    renderer.autoClear=auto;
  }
}
