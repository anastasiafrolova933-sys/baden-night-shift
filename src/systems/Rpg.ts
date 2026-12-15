import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { Game } from '../core/Game';
import { flightTime } from '../world/BuildingList';
import { addLamp, SceneLamp } from '../world/SceneLight';

// Выдвижной модуль игрового персонажа. Все цвета сведены в один меш.
export function shoulderPod() {
  const parts: THREE.BufferGeometry[] = [];
  function panel(tint: number, x: number, y: number, z: number, w: number, h: number, d: number, twist = 0) {
    const geo = new RoundedBoxGeometry(w,h,d,1,.018).rotateZ(twist).translate(x,y,z);
    const color = new THREE.Color(tint);
    const colors = new Float32Array(geo.attributes.position.count * 3);
    for (let i=0; i<colors.length; i+=3) color.toArray(colors, i);
    geo.setAttribute('color', new THREE.BufferAttribute(colors,3));
    parts.push(geo);
  }
  panel(0x263244,0,0,0,.206,.21,.92);
  for (const sign of [-1,1]) {
    panel(0x49616c,.098*sign,0,.036,.065,.161,.73);
    panel(0xd69141,.125*sign,0,.197,.025,.17,.126);
    panel(0x171f29,0,0,.39*sign,.278,.268,.086);
    panel(0xa6cdd6,0,0,.442*sign,.247,.231,.021);
  }
  panel(0x192331,0,0,.46,.195,.18,.025);
  panel(0xffbb4a,0,.01,.479,.106,.106,.023,Math.PI/4);
  panel(0x272727,0,.01,.493,.065,.065,.018,Math.PI/4);
  panel(0x4a5058,.038,-.163,.09,.148,.176,.28);
  // Скоба между игровым модулем и спиной читается при виде сзади.
  panel(0x232936,.16,-.238,.155,.33,.13,.115,-.5);
  panel(0x3c4652,.271,-.318,.153,.143,.17,.12);
  panel(0xe8a454,.268,-.312,.216,.062,.025,.013);
  const model = new THREE.Mesh(mergeGeometries(parts)!,new THREE.MeshStandardMaterial({
    vertexColors:true, roughness:.49, metalness:.24,
  }));
  model.position.set(-.275,1.51,-.02);
  model.visible = false;
  return model;
}

// Полёт — короткая анимация между персонажем и выбранной частью декорации.
// В комнате только отдельный пакет сервера меняет состояние постройки.
class Flight {
  readonly visual = new THREE.Group();
  readonly light = addLamp(new SceneLamp(0xff9b4e, 0, 3.3));
  readonly start = new THREE.Vector3();
  readonly end = new THREE.Vector3();
  readonly sample = new THREE.Vector3();
  serial = -1;
  id = -1;
  elapsed = 0;
  step = 0;
  constructor(scene: THREE.Scene) {
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(.112, 1),
      new THREE.MeshBasicMaterial({color:0xfff0a8, toneMapped:false}));
    core.scale.z = 2.2;
    const tail = new THREE.Mesh(new THREE.ConeGeometry(.094,.83,8).rotateX(-Math.PI/2),
      new THREE.MeshBasicMaterial({color:0xff903d, toneMapped:false, blending:THREE.AdditiveBlending, depthWrite:false, transparent:true}));
    tail.position.z = -.45;
    this.visual.add(core,tail);
    this.visual.visible = false;
    scene.add(this.visual);
  }
  stop() {
    this.serial = -1;
    this.visual.visible = false;
    this.light.intensity = 0;
  }
}

export class Rpg {
  private pod = shoulderPod();
  private pool: Flight[] = [];
  private light = addLamp(new SceneLamp(0xffad59,0,6));
  private reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  constructor(private g: Game) {
    // У тестового контроллера без WebGL нет модели.
    g.player.mesh?.add(this.pod);
  }
  show(visible: boolean, pitch = 0) {
    this.pod.visible = visible;
    this.pod.rotation.x = pitch;
  }
  launch(serial: number, id: number, x: number, y: number, z: number, tx: number, ty: number, tz: number) {
    if (this.pool.some(f => f.serial === serial)) return;
    let f = this.pool.find(f => f.serial < 0);
    if (!f) {
      f = new Flight(this.g.scene);
      this.pool.push(f);
    }
    f.id = id;
    f.serial = serial;
    f.step = 0;
    f.elapsed = 0;
    f.end.set(tx,ty,tz);
    const dir = f.sample.set(tx-x,0,tz-z).normalize();
    f.start.set(x+.275*dir.z,y+1.51,z-.275*dir.x).addScaledVector(dir,.52);
    f.visual.position.copy(f.start);
    f.visual.lookAt(f.end);
    f.visual.visible = true;
    f.light.position.copy(f.start);
    f.light.intensity = this.reduced ? .55 : 3.5;
    this.g.sound.rpgStart(f.start);
  }
  land(serial: number) {
    this.pool.find(f=>f.serial === serial)?.stop();
  }
  flash(at: THREE.Vector3) {
    this.light.position.copy(at);
    this.light.intensity = this.reduced ? 1.5 : 27;
  }
  clear() {
    for (const f of this.pool) f.stop();
    this.light.intensity = 0;
    this.show(false);
  }
  update(dt: number, arrive: (id:number, end: THREE.Vector3) => void) {
    this.light.intensity *= Math.exp(-13*dt);
    for (const f of this.pool) {
      if (f.serial < 0) continue;
      f.elapsed += dt;
      const t = Math.min(1, f.elapsed / flightTime);
      f.visual.position.lerpVectors(f.start,f.end,t);
      f.light.position.copy(f.visual.position);
      const n = this.g.touchMode || this.reduced ? 9 : 19;
      while (f.step < n && f.step / n <= t) {
        f.sample.lerpVectors(f.start,f.end,f.step / n);
        this.g.effects.rpgTrail(f.sample, f.step++ === 0);
      }
      if (t < 1) continue;
      if (f.serial === 0) {
        f.stop();
        arrive(f.id, f.end);
      } else {
        // Отрисовка не наносит повторный урон при получении сетевого события.
        f.visual.visible = false;
        f.light.intensity = 0;
        if (f.elapsed > 2) f.stop();
      }
    }
  }
}
