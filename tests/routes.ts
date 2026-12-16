// Проверка физики без WebGL. Заглушки нужны только для загрузки текстур и экрана запуска.
import assert from 'node:assert/strict';
import { events } from '../src/core/EventBus';
import { Zombie } from '../src/enemies/Zombie';
import { Weapon } from '../src/player/Weapon';
import { PerspectiveCamera, Scene } from 'three';
import { bathFloorView } from '../src/world/Bath';
import { BathFinish } from '../src/world/BathFinish';
import { BATH_REFLECTION_LAYER, MAIN_ONLY_LAYER } from '../src/world/layers';
import { PoolWater } from '../src/world/Water';
import { basinId, PoolMotion, MAX_WAVES } from '../src/world/PoolMotion';
import { Ripples } from '../src/systems/Ripples';
import { eyeResponse } from '../src/world/Night';
import { LAMP_UNIFORMS, SceneLamp, addLamp, syncLamps } from '../src/world/SceneLight';
import { Footsteps } from '../src/systems/Footsteps';
import { SurfaceMap } from '../src/world/SurfaceMap';
import { winterTracks } from '../src/world/WinterTrail';
import { BranchSnow } from '../src/systems/BranchSnow';
import { Vector4 } from 'three';
import { Steam } from '../src/world/Steam';
import { WindowReflection } from '../src/world/WindowReflection';
import { Glass } from '../src/systems/Glass';
import { Vehicle } from '../src/systems/Vehicle';
import { Ladder } from '../src/systems/Ladder';
import { Raycaster, Vector3 } from 'three';
import { Level } from '../src/world/Level';
import { Demolition } from '../src/systems/Demolition';
import { FlowField } from '../src/world/FlowField';
import { PlayerController } from '../src/player/PlayerController';
import { CONFIG, MODEL_NAMES, WEAPONS } from '../src/core/config';
import { ThirdPersonCamera } from '../src/player/ThirdPersonCamera';
import { buildWeaponModel } from '../src/player/Arsenal';
import { cabins, promenade, COURT_Y } from '../src/world/ResidenceLayout';

const dummy = new Proxy(
  {},
  {
    get(o, key) {
      return key in o ? o[key] : () => dummy;
    },
  }
);
const element = () => ({
  style: dummy,
  getContext: () => dummy,
  addEventListener() {},
  removeEventListener() {},
});
globalThis.document = { createElement: element, createElementNS: element, getElementById: element };
globalThis.window = { innerWidth: 1000, innerHeight: 650, devicePixelRatio: 1 };
// Отдельный светильник до создания постоянных источников уровня.
{
  const steam = new Steam([{ x:0, z:0, w:4, d:4 }], 0, true);
  const lamp = addLamp(new SceneLamp(0xff8024, 17, 7));
  const uniforms = steam.mesh.material.uniforms;
  assert.equal(uniforms.slCount, LAMP_UNIFORMS.slCount);
  assert.equal(uniforms.slLamps, LAMP_UNIFORMS.slLamps);
  syncLamps(new Vector3());
  assert.equal(uniforms.slCount.value, 1);
  assert.equal(uniforms.slLamps.value[0].col.x, 17);
  lamp.intensity = 0;
  syncLamps(new Vector3());
  assert.equal(uniforms.slCount.value, 0);
  const adapt = fps => {
    let k = 1;
    for (const indoors of [false, true, false]) {
      for (let i=0; i<fps; i++) {
        const next = eyeResponse(k, indoors, 1, 1/fps);
        assert.ok(indoors ? next > k && next < 1.092 : next < k && next > .947);
        k = next;
      }
    }
    return k;
  };
  assert.ok(Math.abs(adapt(20)-adapt(60))<1e-6);
  assert.equal(eyeResponse(1, false, 0, 1), 1);
  console.log('PASS steam lamp on/off, exposure transition both ways at 20/60 fps');
}
const level = await Level.create(true);
{
  const channel=level.pools.find(p=>p.swimOut), outside=level.pools.find(p=>p.open && !p.swimOut);
  const upper=level.pools.find(p=>p.base>2);
  assert(channel && outside && upper && level.poolMotion);
  const basin=p=>basinId(level.pools,p);
  assert.equal(basin(channel),basin(outside));
  assert.notEqual(basin(upper),basin(channel));
  for (const separated of [{...channel,base:3}, {...channel,x:channel.x-2},
    {...channel,open:{...channel.open,from:300,to:400}}]) {
    assert.equal(basinId([outside,separated],separated),1);
  }
  const motion=level.poolMotion, shader=level.atmosphere.water.uniforms;
  assert.equal(shader.waveFronts.value,motion.fronts);
  assert.equal(shader.waveCount,motion.count);
  const simulate = fps => {
    const rings=new Ripples(new Scene(),level.pools,level.waterY,true,motion);
    rings.add(-5000,0,1.5);
    rings.update(1/fps);
    assert.equal(motion.count.value,0);
    rings.add(upper.x,upper.z,.4);
    rings.add(channel.x,channel.z,.7);
    for(let i=0;i<fps/2;i++)rings.update(1/fps);
    assert.equal(motion.count.value,2);
    assert.deepEqual([...motion.basins.slice(0,2)],[basin(channel),basin(upper)]);
    assert(Math.abs(motion.fronts[0].z-.5)<1e-5);
    const age=motion.fronts[0].z;
    for(let i=0;i<fps*3;i++)rings.update(1/fps);
    assert.equal(motion.count.value,0);
    rings.add(outside.x,outside.z,.8);
    rings.update(.1);
    assert.equal(motion.count.value,1);
    rings.clear();
    assert.equal(motion.count.value,0);
    rings.update(.03);
    assert.equal(motion.count.value,0);
    return age;
  };
  assert(Math.abs(simulate(20)-simulate(60))<1e-5);
  for(const low of [true,false]){
    const field = new PoolMotion(low);
    const rings = new Ripples(new Scene(),level.pools,level.waterY,low,field);
    for(let i=0;i<76;i++) rings.add(outside.x,outside.z,.5+i*.01);
    rings.update(.05);
    assert.equal(field.count.value,low?3:MAX_WAVES);
    for(let i=0;i<field.count.value;i++)assert(Math.abs(field.fronts[i].w-(1.25-i*.01))<1e-5);
    const steam=new Steam([channel,upper],level.waterY,low);
    const a=steam.mesh.geometry.attributes;
    for(const pool of [channel,upper]){
      const group = new Set();
      for(let i=0;i<a.aLow.count;i++){
        if(Math.abs(a.aBase.getX(i)-(pool.base??0))>.01)continue;
        const lowMist=a.aLow.getX(i);
        group.add(lowMist);
        const rise=a.aSeed.getX(i)*a.aSeed.getY(i);
        assert(lowMist ? rise<=.44 : rise>.85);
      }
      assert.equal(group.size,2);
    }
  }
  console.log('PASS water, connected channel, separate levels, wave expiry and limits, two steam layers');
}
{
  assert.equal(new Set(Object.values(MODEL_NAMES)).size, 6);
  for(const entry of WEAPONS) for(const close of [false,true]) {
    const model = buildWeaponModel(entry.id,close);
    assert(MODEL_NAMES[entry.id] && model.tip.parent && model.port.parent);
    model.group.traverse(o=>{
      if(!o.isMesh) return;
      assert(o.geometry.attributes.position.count>0);
      assert(o.geometry.attributes.position.array.every(Number.isFinite));
    });
  }
  for(const fps of [20,60]) for (const first of [true,false]) {
    const eye=new PerspectiveCamera(CONFIG.camera.fov,16/9,.05,250);
    const camera=new ThirdPersonCamera(eye,level);
    const point=new Vector3(62.9,3,-56);
    camera.firstPerson=first;
    camera.aimProfile.scope=true;
    const advance=()=>{ for(let i=0;i<fps;i++) camera.update(1/fps,point); };
    advance();
    const start=eye.projectionMatrix.elements[5];
    camera.setAiming(true);
    for (const [direction,zoom] of [[0,4],[1,6],[1,8],[1,8],[-1,6],[-1,4],[-1,2],[-1,2]]) {
      camera.changeZoom(direction);
      advance();
      assert.equal(camera.scopeZoom,zoom);
      assert(camera.isScoped && Math.abs(eye.projectionMatrix.elements[5]/start - zoom)<.003);
    }
    camera.changeZoom(1,true);
    camera.changeZoom(1,true);
    assert.equal(camera.scopeZoom,4,'trackpad bounce');
    camera.setAiming(false);
    advance();
    assert(!camera.isScoped && Math.abs(eye.projectionMatrix.elements[5]-start)<.001);
  }
  console.log('PASS six model names, both views, 2/4/6/8x projection, zoom limits and exit at 20/60 fps');
}
{
  const surface = new SurfaceMap(level);
  const trail = winterTracks();
  assert.equal(trail, winterTracks(), 'both routes reuse the same texture');
  const {width:w, height:h, data} = trail.image;
  let verge=0, center=0, worn=0;
  for (let x=0;x<w;x++) {
    verge += data[x*4];
    center += data[(x+(h/2)*w)*4];
    for (let y=0;y<h;y++) if (data[(x+y*w)*4+1]>64) worn++;
  }
  assert(verge>center*2 && worn>3000, 'snow at edges and settled traces in lane');
  const walk = (x,z,y,dx,dz,material,fps) => {
    const scene = new Scene(), hero = {pos:new Vector3(x,y,z),grounded:true,run:false};
    const sounds = [];
    const prints = new Footsteps(scene,level,surface,{footstep:g=>sounds.push(g)},dummy);
    const mesh=scene.children[0];
    assert.equal(mesh.count,0);
    prints.update(.1,hero,[],hero.pos);
    for(let i=0;i<fps;i++) {
      hero.pos.x+=dx/fps;
      hero.pos.z+=dz/fps;
      prints.update(1/fps,hero,[],hero.pos);
    }
    assert.equal(mesh.count,2,material+' at '+fps+' fps, '+sounds.join(','));
    assert.deepEqual(sounds,[material,material]);
    for (let i=0;i<mesh.count;i++) {
      assert.equal(mesh.geometry.attributes.aKind.getX(i),2);
      assert(mesh.geometry.attributes.aBorn.getX(i)>0);
      const base = surface.topAt(mesh.instanceMatrix.array[i*16+12],mesh.instanceMatrix.array[i*16+14],y);
      const above = mesh.instanceMatrix.array[i*16+13] - base;
      assert(above > 0 && above < .01, 'print must sit above the actual surface');
    }
    prints.clear();
    assert.equal(mesh.count,0);
    prints.update(.1,hero,[],hero.pos);
    assert.equal(mesh.count,0);
    hero.pos.x+=5;
    prints.update(.1,hero,[],hero.pos);
    assert.equal(mesh.count,0,'teleport');
  };
  for (const fps of [20,60]) {
    walk(62.9,-56,3,-2,0,'wood',fps);
    walk(98,-5.56,COURT_Y,1.77,-.93,'stone',fps);
  }
  let n=0;
  level.group.traverse(o=>{
    if(!o.isMesh||!o.geometry.attributes.trailUV) return;
    const {normal,trailUV}=o.geometry.attributes;
    for(let i=0;i<normal.count;i++) {
      assert(normal.getY(i)>.99 && Number.isFinite(trailUV.getX(i)));
      assert(trailUV.getY(i)===0 || trailUV.getY(i)===1);
    }
    n+=normal.count;
  });
  assert.equal(n,(promenade.length-1)*6);
  console.log('PASS snow margins, curved walkway UVs, gait, thin prints and reset at 20/60 fps');
}
{
  assert.ok(level.snowSources.length>20);
  assert.ok(level.snowSources.every(p=>Number.isFinite(p.x+p.y+p.z+p.w) && p.y>p.w+1.5));
  const eye=new Vector3(), sources=[new Vector4(2,5,0,1)];
  for(const low of [true,false]) {
    const dry=new BranchSnow(sources,{roofed:()=>true},low);
    const open=new BranchSnow(sources,{roofed:()=>false},low);
    let visible=0;
    for(let i=0;i<240;i++) {
      const t=i*.25;
      dry.update(t,eye);
      open.update(t,eye);
      if (open.mesh.visible) visible++;
      assert.ok(!dry.mesh.visible);
    }
    assert.ok(visible>12 && visible<240);
    open.update(64,new Vector3(30,0,50));
    assert.ok(!open.mesh.visible);
  }
  console.log('PASS',level.snowSources.length,'canopy anchors, gusts, shelter, range and particle expiry');
}
{
  let windows = 0;
  level.group.traverse(o => {
    if (!o.isMesh || !o.material.userData?.cabinPane) return;
    const uv = o.geometry.attributes.uv.array;
    for (const v of uv) assert.ok(v === 0 || v === 1, 'frost coordinates must stay local to the pane');
    windows++;
  });
  assert.ok(windows >= 26);
  console.log('PASS', windows, 'groups of cabin windows with local UVs');
}
// Пол БК и вода используют один проход. Проверяем выбор этажа, слоёв и выход из зала.
{
  const eye = new PerspectiveCamera(65, 16 / 9, .05, 250);
  const height = (x, y, z) => bathFloorView(eye.position.set(x, y, z));
  assert.equal(height(35.92, 1.65, 1.66), .03);
  assert.equal(height(57.14, 4.42, -12.06), COURT_Y);
  assert.equal(height(75.6, 4.42, -8.28), null);
  assert.equal(height(55.5, 1.63, -35), null);
  assert.equal(height(56.15, 13, -6.99), null);
  assert.equal(height(56.15, 4.42, -6.99), COURT_Y);
  let fixtures = 0;
  level.group.traverse(o => {
    if (o.isMesh && o.layers.isEnabled(BATH_REFLECTION_LAYER)) {
      assert(o.layers.isEnabled(MAIN_ONLY_LAYER));
      assert(!o.layers.isEnabled(0));
      fixtures++;
    }
  });
  assert(fixtures >= 7, 'В отражении БК нет светильников и отделки');
  const finish = new BathFinish();
  const water = new PoolWater({
    waterY: .14, lowSpec: false, sunDir: new Vector3(1, 2, 1), sunColor: 0xffffff,
    sky: {top: 0, mid: 0, horizon: 0}, jets: [],
    pools: [{x: 56, z: -7, w: 2, d: 6, radius: .25, depth: 1, base: COURT_Y}],
  });
  const scene = new Scene();
  scene.add(water.mesh);
  const passes = [];
  const renderer = {
    xr: {enabled: false}, shadowMap: {autoUpdate: true, needsUpdate: true},
    state: {buffers: {depth: {setMask() {}}}}, getRenderTarget() {}, setRenderTarget() {},
    render(s, cam) {
      assert.equal(finish.uniforms.bkView.value, null);
      assert(!cam.layers.isEnabled(MAIN_ONLY_LAYER));
      passes.push(cam.layers.isEnabled(BATH_REFLECTION_LAYER));
    },
  };
  for (const floor of [COURT_Y, .03]) {
    water.prepareFloor(renderer, scene, eye, finish, floor, true);
    assert.equal(finish.uniforms.bkHeight.value, floor);
    assert.equal(finish.uniforms.bkView.value, water.mesh.getRenderTarget().texture);
    assert(finish.uniforms.bkClip.value.elements.every(Number.isFinite));
    assert.equal(renderer.shadowMap.needsUpdate, true);
    assert.equal(water.mesh.matrixWorld.elements[13], .14);
    water.mesh.onBeforeRender(renderer, scene, eye);
  }
  water.prepareFloor(renderer, scene, eye, finish, null, false);
  assert.equal(finish.uniforms.bkView.value, null);
  water.mesh.onBeforeRender(renderer, scene, eye);
  assert.deepEqual(passes, [true, true, false]);
  water.mesh.dispose();
}
// Walk past two panes. The old view fades to zero before the plane or clip matrix changes.
{
  const reflection=new WindowReflection(), eye=new PerspectiveCamera(80,1.78,.05,160);
  const scene=new Scene(), water=new Scene(), buildings={parts:[{stage:0},{stage:0}]};
  const u=reflection.uniforms;
  reflection.add(0,[-3,0],2,[0,1],5,4);
  reflection.add(1,[3,-.4],2,[0,1],5,4);
  const targets=new Set();
  const renderer={
    extensions:{has:()=>false},shadowMap:{needsUpdate:true},
    getRenderTarget:()=>null,setRenderTarget(target){if(target)targets.add(target);},
    render(){assert(!water.visible);assert.equal(u.windowMix.value,0);}
  };
  let now=0;
  const tick=(x,photo=false,enabled=true)=>{
    eye.position.set(x,2,5);
    reflection.update(renderer,scene,eye,buildings,water,enabled,photo,false,now+=25);
    assert(water.visible && renderer.shadowMap.needsUpdate);
    return u.windowMix.value;
  };
  assert.equal(tick(-3,true),1);
  let prev=1, crossed=false;
  for(let i=0;i<35;i++) {
    const w=tick(Math.min(3,-3+i*.4));
    assert(Math.abs(w-prev)<.17);
    if(u.windowPlane.value.w>.3&&!crossed) {assert.equal(prev,0); crossed=true;}
    prev=w;
  }
  assert(crossed && prev===1);
  assert.equal(targets.size,1);
  assert.equal(tick(3,false,false),0);
  assert.equal(u.windowView.value,null);
  assert.equal(tick(3,true),1);
  buildings.parts[1].stage=1;
  assert(tick(3)<.12 && u.windowPlane.value.w===0);
  console.log('PASS reflection handoff, single render target, photo, disabled and collapse');
}
const flow = new FlowField(level);
flow.update(1, new Vector3(-10, 0, -16));
const camera = { yaw: 0, pitch: 0, isAiming: false };
const input = { touchMove: { x: 0, z: 0 }, wasPressed: () => false, isDown: () => false };
const avatar = new PlayerController(input, camera, level);
level.group.updateMatrixWorld(true);
const glass=new Glass(level.group,level,dummy,dummy,dummy,new Vector3(),true);
const panes=glass.panes.filter(p=>p.mesh.userData.cabinPane);
assert(panes.length>=27*7);
const shot=(x,y,z,dx,dz)=>{
  const dir=new Vector3(dx,0,dz),ray=new Raycaster(new Vector3(x,y,z),dir);
  ray.layers.enableAll();
  const hits=ray.intersectObjects(level.raycastTargets,false);
  assert(hits[0].object.userData.cabinPane,'nearest surface '+hits[0].point.toArray());
  assert.equal(glass.hit(hits[0],dir,5,1),2);
};
const driveInput=(x,z,t)=>{
  input.touchMove.x=x; input.touchMove.z=z;
  for(let i=0;i<60*t;i++) avatar.update(1/60);
};
// The glass perimeter of the playroom used to enclose a room-sized solid box.
for(const [x,z,dx,dz] of [[32.3,-44.9,-1,0],[28.58,-42.6,0,-1]]) {
  avatar.reset();
  avatar.travel(x,1.05,z,0);
  driveInput(dx,dz,.43);
  const intact=avatar.position.clone();
  assert(dx ? intact.x>30.9 : intact.z>-44);
  const direction=new Vector3(dx,0,dz), ray=new Raycaster(new Vector3(x,2.4,z),direction);
  ray.layers.enableAll();
  const [hit]=ray.intersectObjects(level.raycastTargets,false);
  assert(hit && hit.distance<1.6,'playroom panel');
  assert.equal(glass.hit(hit,direction,90,1),2);
  driveInput(dx,dz,.45);
  assert(dx ? avatar.position.x<30.5 : avatar.position.z<-44.4,'playroom '+avatar.position.toArray());
  glass.reset();
  avatar.travel(x,1.05,z,0);
  driveInput(dx,dz,.43);
  assert(avatar.position.distanceTo(intact)<.04);
}
console.log('PASS playroom glass, entry through both facades, reset');
for(const ordinary of [true,false]) {
  avatar.reset();
  avatar.travel(58,3.63,-60.36,0);
  driveInput(0,-1,.4);
  assert(avatar.position.z>-61.62);
  if(ordinary) shot(58,5.1,-60.36,0,-1);
  else level.buildings.damage(7,3);
  assert.equal(level.buildings.parts[7].cols.filter(c=>c.gate&&c.off).length,ordinary?1:7);
  driveInput(0,-1,.64);
  assert(avatar.position.z < -62.6 && avatar.position.y>3.59,'front '+avatar.position.toArray());
  avatar.travel(62.48,2.85,-64.84,0);
  if(ordinary) {
    driveInput(-1,0,.4);
    assert(avatar.position.x>61.2);
    shot(62.48,4.52,-64.84,-1,0);
  }
  driveInput(-1,0,1.05);
  assert(avatar.position.x < 60.5 && avatar.position.y>3.59,'side '+avatar.position.toArray());
  glass.reset();
  level.buildings.reset();
}
for(const p of panes) {
  glass.sync(glass.panes.indexOf(p));
  if(!p.opened && level.buildings.parts.slice(7).some(b=>b.meshes.includes(p.mesh)) && p.hu>.4) throw Error('missing gate '+p.c.toArray());
}
assert.equal(panes.filter(p=>p.opened).length,189);
glass.reset();
console.log('PASS',panes.length,'independent panes, intact/shot/RPG entrance, sill, reset');
avatar.reset();
avatar.travel(-5.3,0,-42.9,0);
level.buildings.damage(0,3);
driveInput(0,1,.65);
assert(avatar.position.z>-41.4,'ABK window '+avatar.position.toArray());
level.buildings.reset();
level.buildings.damage(7,1);
assert.equal(level.buildings.update(.76,new Vector3(58,3.63,-63)),7);
level.buildings.reset();
level.buildings.damage(7,1);
assert.equal(level.buildings.update(.76,new Vector3(63,3,-61)),-1);
level.buildings.reset();
level.loose.attach(level,dummy,dummy,new Vector3());
const chairs=level.loose.debugInfo();
level.buildings.damage(1,0);
for(let i=0;i<120;i++) level.loose.update(1/60,[]);
const fallen=level.loose.debugInfo().filter((b,i)=>chairs[i].y-b.y>.7);
assert.equal(fallen.filter(b=>b.kind.endsWith('Table')).length,10);
assert(fallen.some(b=>b.kind==='barStool') && fallen.some(b=>b.kind==='cafeChair'));
console.log('PASS',fallen.length,'objects fell, including 10 café tables');
level.buildings.reset(); level.loose.reset();
const game={level,camera,input,player:avatar,sound:dummy,effects:dummy,arena:{active:false},glass};
const ladder=new Ladder(game);
avatar.travel(-11.98,-2,-4.93,0);
driveInput(0,0,.5);
assert(ladder.hint,'bottom '+avatar.position.toArray());
ladder.begin(); ladder.update(4);
driveInput(0,0,.3);
assert(avatar.position.y>5.5 && ladder.hint,'roof '+avatar.position.toArray());
ladder.begin(); ladder.update(4);
driveInput(0,0,.3);
assert(avatar.position.y<1.6 && ladder.hint,'return '+avatar.position.toArray());
const vehicle=new Vehicle(game);
const car=level.car;
const carPanes=glass.panes.filter(p=>p.mesh.userData.carPane);
assert.equal(carPanes.length,6);
const firstCarPane=glass.panes.indexOf(carPanes[0]);
assert.equal(firstCarPane,604);
assert.deepEqual(glass.panes.slice(firstCarPane,firstCarPane+6),carPanes);
const sent=[];
glass.onBreak=id=>sent.push(id);
const view=new PerspectiveCamera();
const simulator=new Weapon(dummy,level,dummy);
simulator.glass=glass;
simulator.onCar=()=>assert.fail('glass counted as body');
simulator.spreadNow=()=>0;
view.position.set(-20.7,level.baseHeightAt(-20.7,2.9)+1.62,2.9);
view.rotation.set(-.2,-1.52,0,'YXZ');
view.updateMatrixWorld();
simulator.shoot({camera:view,lastDist:0,kick(){}},view.position,[]);
assert(carPanes[0].broken,'parked W205 tour view must face the windshield');
glass.reset();
sent.length=0;
for(const [i,p] of carPanes.entries()) {
  const pos=p.c.clone().applyMatrix4(car.group.matrixWorld);
  const localOut=(i<2 ? new Vector3(0,.35,i?1:-1) : new Vector3(i<4?-1:1,.16,0));
  const out=localOut.transformDirection(car.group.matrixWorld);
  view.position.copy(pos).addScaledVector(out,1.5);
  view.lookAt(pos);view.updateMatrixWorld();
  const ray=new Raycaster(view.position,out.negate());
  const nearest=ray.intersectObjects(car.targets,false)[0];
  assert.equal(nearest?.object===p.mesh,true,p.mesh.name+' blocked');
  simulator.shoot({camera:view,lastDist:0,kick(){}},view.position,[]);
  assert(p.broken,p.mesh.name);
  assert(!ray.intersectObject(p.mesh,false).length);
  assert.equal(carPanes.filter(t=>t.broken).length,i+1);
  assert.equal(sent[i],firstCarPane+i);
}
glass.reset();
car.move(-18,4,1.35);
for(const id of sent) glass.sync(id);
assert.equal(glass.brokenCount,6);
assert.equal(sent.length,6);
glass.onBreak=undefined;
glass.reset();
vehicle.reset();
assert(carPanes.every(t=>!t.broken && t.mesh.geometry.attributes.position.getX(0)!==t.c.x));
console.log('PASS six separate car windows, body intact, moved car, network IDs, restore');
const skylights=glass.panes.filter(p=>p.roof);
assert.equal(skylights.length,36);
for (const [i,p] of skylights.entries()) {
  const pos=p.c.clone().applyMatrix4(p.mesh.matrixWorld);
  const ray=new Raycaster(pos.clone().add(new Vector3(0,1.32,0)),new Vector3(0,-1,0));
  ray.layers.enableAll();
  const h=ray.intersectObjects(level.raycastTargets,false)[0];
  assert(h?.object.userData.roofPane,'roof pane blocked '+i);
  assert(level.groundHeightAt(pos.x,pos.z,pos.y+.1)>pos.y-.06);
  assert.equal(glass.hit(h,ray.ray.direction,1,i+101),2);
  assert(p.opened && level.groundHeightAt(pos.x,pos.z,pos.y+.1)<pos.y-.5,'lost support '+i);
}
assert.equal(glass.brokenCount,36);
glass.reset();
const skylight=skylights[8];
const v=skylight.c.clone().applyMatrix4(skylight.mesh.matrixWorld);
avatar.travel(v.x,v.y+.04,v.z,0);
driveInput(0,0,.2);
assert(avatar.position.y>6);
glass.sync(glass.panes.indexOf(skylight));
driveInput(0,0,1.35);
assert(avatar.position.y<4,'drop '+avatar.position.toArray());
assert.equal(glass.brokenCount,1);
glass.reset();
assert(level.groundHeightAt(v.x,v.z,v.y+.1)>6);
console.log('PASS',skylights.length,'skylights, individual openings, falling through and restoring roof');
const startPoolDrive=()=>{
  car.move(50,-19,0);
  avatar.travel(48,0,-19,0);
  vehicle.toggle();
  assert(vehicle.driving);
};
for(const hz of [20,60]) {
  startPoolDrive();
  input.touchMove.z=-1;
  for(let i=0;i<2*hz;i++) vehicle.update(1/hz,true);
  assert(!vehicle.driving && vehicle.flooded && !vehicle.hint);
  assert(level.isSwimming(avatar.position),'swim '+avatar.position.toArray());
  assert(car.group.position.y> -1.26 && car.group.position.y<0);
  for(let i=0;i<3*hz;i++) vehicle.update(1/hz,true);
  assert(Math.abs(car.group.position.y+1.26)<.01 && car.boxes.every(b=>b.off));
  vehicle.reset();
  assert(!vehicle.flooded && car.boxes.every(b=>!b.off));
}
input.touchMove.z=0;
const wet={driver:1,hp:8,x:50,z:-29,yaw:0};
game.arena.active=true;
let exits=0;
vehicle.onRide=enter=>{if(!enter) exits++};
vehicle.sync({...wet,z:-19},1,true);
assert(vehicle.driving);
input.touchMove.z=-1;
for(let i=0;i<120;i++) vehicle.update(1/60,true);
const parked=car.group.position.clone();
assert(level.isInWater(parked.x,parked.z));
input.touchMove.z=1;
for(let i=0;i<30;i++) vehicle.update(1/60,true);
assert(parked.equals(car.group.position) && exits===0 && vehicle.driving);
input.touchMove.z=0;
vehicle.sync(wet,1);vehicle.sync(wet,1);
assert.equal(exits,1);
assert(!vehicle.driving && vehicle.flooded && level.isSwimming(avatar.position));
vehicle.reset();
vehicle.sync({...wet,driver:-1},2,true);
assert(vehicle.flooded && !vehicle.hint && car.group.position.y < -1);
vehicle.reset();
game.arena.active=false;
console.log('PASS pool entry, swimming exit, sinking, reset, room sync and late join');
startPoolDrive();
const attacker=new Zombie(new Vector3(48.45,0,-19),1,level,flow,'robe');
let wounds=0;
const hurt=()=>wounds++;
events.on('playerDamaged',hurt);
const tickAttack=()=>{
  attacker.state='attack';attacker.t=.44;attacker.attackDidHit=false;
  attacker.update(.03,avatar.position,[attacker],true,vehicle);
  vehicle.update(.35,true);
};
attacker.attackingCar=false;
tickAttack(); // entered during wind-up
attacker.attackingCar=true;
for(let i=0;i<3;i++) tickAttack();
assert.equal(wounds,0);
assert.equal(car.hp,7);
assert(!vehicle.withinReach(new Vector3(42,0,-19)));
vehicle.toggle();
attacker.position.copy(avatar.position).add(new Vector3(-1,0,0));
tickAttack(); // left during wind-up
assert.equal(wounds,0);
attacker.attackingCar=false;
tickAttack();
assert.equal(wounds,1);
events.off('playerDamaged',hurt);
vehicle.reset();
console.log('PASS zombies hit body only, entering/leaving during wind-up, on-foot damage');
// Overlapping hull boxes must register one contact per pass, including in reverse.
for(const fps of [20,60]) {
  const approach=(speed, distance, offset=0, height=0, yaw=0, wave=1)=>{
    vehicle.reset();
    avatar.reset();
    startPoolDrive();
    car.move(50,-19,yaw);
    input.touchMove.x=input.touchMove.z=0;
    const c=Math.cos(yaw),s=Math.sin(yaw);
    const z=new Zombie(new Vector3(50+c*offset+s*distance,0,-19-s*offset+c*distance),wave,level,flow,'robe');
    z.position.y=height;
    z.state='attack';
    z.t=.43;
    let hits=0,deaths=0;
    z.health.onDamage(()=>hits++);
    z.health.onDeath(()=>deaths++);
    vehicle.speed=speed;
    const step=(live=true)=>vehicle.update(1/fps,live,[z]);
    return {z,step,count:()=>[hits,deaths]};
  };
  for(const [speed,dist,yaw] of [[11,-3.15,0],[-6,3.15,0],[12,-3.65,Math.PI/4]]) {
    const t=approach(speed,dist,0,0,yaw);
    t.step(false);
    assert.deepEqual(t.count(),[0,0]);
    for(let i=0;i<fps*.36;i++) {
      t.step();
      t.z.update(1/fps,avatar.position,[t.z],true,vehicle);
    }
    assert.deepEqual(t.count(),[1,1],'bumper '+[fps,speed,yaw]);
    assert(t.z.isDead && t.z.deadTime>0);
  }
  for(const [speed,distance,off,height] of [[0,-2.8,0,0],[1.2,-2.8,0,0],[10,2.8,0,0],
    [10,-3.2,1.8,0],[10,-3.2,0,3]]) {
    const t=approach(speed,distance,off,height);
    for(let i=0;i<fps*.26;i++) t.step();
    assert.deepEqual(t.count(),[0,0],'false contact '+[fps,speed,off,height]);
  }
  const survivor=approach(3.9,-2.84,.12,0,0,6);
  for(let i=0;i<fps*.24;i++) survivor.step();
  assert.deepEqual(survivor.count(),[1,0]);
  assert.equal(survivor.z.state,'chase');
  assert.equal(survivor.z.pace,0);
  vehicle.speed=-5;
  for(let i=0;i<fps*.6;i++) survivor.step();
  vehicle.speed=6;
  for(let i=0;i<fps*.6;i++) survivor.step();
  assert.deepEqual(survivor.count(),[2,0]);
  vehicle.reset();
}
console.log('PASS W205 front, reverse, angled contact, stagger, separation, re-entry and misses at 20/60 fps');
avatar.travel(-20.7,-2,2.9,0);
driveInput(0,0,.5);
assert(vehicle.hint,'vehicle '+avatar.position.toArray());
vehicle.toggle();
input.touchMove.z=-1;
for(let i=0;i<60;i++) vehicle.update(1/60,true);
assert(avatar.position.z>5,'driving '+avatar.position.toArray());
assert(level.car.tracks.count>10);
vehicle.toggle();
assert(!vehicle.driving && avatar.position.distanceTo(level.car.group.position)>1.4);
vehicle.damage(0,true);
assert(!vehicle.hint && !level.car.hp);
assert.equal(glass.brokenCount,6);
glass.reset();
vehicle.reset();
assert.equal(level.car.tracks.count,0);
camera.yaw=0;
input.touchMove.z=0;
console.log('PASS falling furniture, lethal roof contact, safe exterior, climb/descend, drive, exit and wreck');
assert.equal(level.pools.filter((p) => p.base === 2.8).length, 3);
assert.equal(level.waterYAt(56.4, 2.7), level.waterY);
// ДК №14 открывает дугу, обращённую верандами к пляжу.
assert.deepEqual(
  cabins.map((c) => c.id),
  Array.from({ length: 14 }, (_, i) => 14 - i)
);
for (let i = 1; i < promenade.length; i++) {
  const a = promenade[i - 1],
    b = promenade[i];
  const count = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.25);
  for (let j = 0; j <= count; j++) {
    const x = a[0] + ((b[0] - a[0]) * j) / count,
      z = a[1] + ((b[1] - a[1]) * j) / count;
    assert(
      Math.abs(level.groundHeightAt(x, z, COURT_Y) - COURT_Y) < 0.04,
      'Перепад на дорожке у ДК ' + [x, z]
    );
  }
}
// Обе секции касаются стены и друг друга, перед ними остался сплошной проход.
const displays=level.obstacles.filter(b=>b.minX===2 && b.maxX===2.5 && b.minY===1.05 && b.maxY===1.05+2.6)
  .sort((a,b)=>a.minZ-b.minZ);
assert.equal(displays.length,2);
assert.ok(Math.abs(displays[0].maxZ-displays[1].minZ)<1e-6);
assert.ok(level.obstacles.some(b=>b.minX===displays[0].maxX && b.minZ<=displays[0].minZ && b.maxZ>=displays[1].maxZ));
const routes = [
  ['Между турникетами к шкафам',[-2,1.05,-31.63],[[.84,-31.63,1.05],[.84,-34.8,1.05],[1.53,-34.8,1.05],[1.14,-34.03,1.05]]],
  ['Обратно вдоль витрины',[.76,1.05,-34.97],[[.76,-29.47,1.05],[-1.85,-29.47,1.05]]],
  ['Кассы — витрина',[-3.09,1.05,-31.97],[[-2.2,-31.97,1.05],[-1.42,-31.85,1.05]]],
  ['Проход между шкафчиками',[11.91,1.05,-29.91],[[15.25,-29.91,1.05],[19,-29.91,1.05]]],
  ['Душевые — выплыв',[24.36,1.05,-34.6],[[27.7,-34.6,1.05],[31.4,-34.6,1.05]]],
  ['Вдоль детской',[34.13,1.05,-43.09],[[32.57,-43.09,1.05],[32.57,-45.6,1.05]]],
  ['Столики у витража кафе',[32.95,1.05,-24.93],[[31.6,-24.24,1.05],[30.84,-22.53,1.05],[29.21,-22.53,1.05]]],
  ['К ступеням выплыва',[31.52,1.05,-30.89],[[32.55,-30.65,1.05],[33.8,-30.65,1.05]]],
  ['Вход БК — коридор пул-бара', [15.2,0,5.6], [[10,5.6,0],[5.94,5.04,0],[2.98,3.98,0],[-2.42,1.49,0],[-5.65,-.23,0]]],
  ['Коридор — край чаши пул-бара', [5.94,0,5.04], [[2.57,6.14,0],[1.38,6.04,0]]],
  ['Вход БК — стойка бара', [12.5,0,5.63], [[12.5,9.7,0],[11.84,9.67,0],[11.38,10.45,0],[11.38,12.77,0]]],
  ['Столики в немецком баре', [15.13,0,13.42], [[13.91,12.32,0],[13.74,9.93,0],[12.5,9.64,0],[12.5,8,0]]],
  [
    'Нижняя веранда',
    [65, 3, -56],
    [
      [58, -56, 3],
      [58, -59.7, 3.63],
    ],
  ],
  [
    'Верхняя веранда',
    [65, 3, -56],
    [
      [65, -74, 5.3],
      [-12, -74, 5.3],
      [-12, -77.7, 5.93],
    ],
  ],
  [
    'Настил над корпусом',
    [65, 3, -56],
    [
      [-12, -56, 3],
      [-12, -59.7, 3.63],
    ],
  ],
  [
    'Обзорная точка с пляжа и выход на настил',
    [105.73, 6.25, 7.18],
    [
      [106, 2.1, 6.4],
      [94, 2.1, 2.8],
    ],
  ],
  [
    'Из БК на пляж',
    [59.86, 2.8, -3.93],
    [
      [64, -3.9, 2.8],
      [73, -3.9, 2.8],
      [87.5, -4, 2.8],
      [91.55, 2.1, 2.8],
      [94.6, 2.1, 2.8],
      [106, 2.1, 6.4],
      [123, 2.1, 6.4],
    ],
  ],
  [
    'Лестница к выходу РЗ',
    [52.96, 0, -4.78],
    [
      [60, -4.15, 2.8],
      [63, -4.15, 2.8],
    ],
  ],
  [
    'Вход в воду на втором этаже и выход',
    [52.96, 0, -4.78],
    [
      [60, -4.15, 2.8],
      [60, -6.76, 2.8],
      [59.55, -10, 1.84],
      [56.6, -10, 2.8],
    ],
  ],
  [
    'Свободный настил на месте наружной лестницы',
    [48, 0, -19],
    [
      [57.7, -19, 0],
      [61.75, -19, 0],
      [61.75, -21.8, 0],
    ],
  ],
  [
    'Внешний вход в аэро-гидро',
    [75.6, 2.8, -8.28],
    [
      [65, -13.35, 2.8],
      [61.65, -13.35, 2.8],
      [61.35, -15.58, 2.8],
      [57.5, -15.98, 2.8],
    ],
  ],
  [
    'Справа от витража к домам',
    [75.6, 2.8, -8.28],
    [
      [75.65, -20.56, 3.8],
      [75.65, -35, 3.33],
      [75.65, -53, 3],
      [67.15, -53, 3],
      [67.15, -56, 3],
      [65, -56, 3],
    ],
  ],
  [
    'Из аэро-гидро вдоль всех веранд к горкам',
    [61.65, 2.8, -13.35],
    [...promenade.map(([x, z]) => [x, z, COURT_Y] as const), [77, 18.6, COURT_Y]],
  ],
  ...cabins.map(
    (c) =>
      [
        'Веранда ДК №' + c.id,
        [c.path[0], COURT_Y, c.path[1]],
        [
          [...c.at(0, 3.04), COURT_Y + 0.6],
          [...c.path, COURT_Y],
        ],
      ] as const
  ),
  [
    'К аквапарку с площади',
    [79, 2.8, -4],
    [
      [80.5, 2.1, 2.8],
      [94.59, 2.1, 2.8],
      [94.8, 18.75, 2.8],
      [76, 18.75, 2.8],
    ],
  ],
  ['Башня горок', [66, 2.8, 26.44], [[82.1, 25.9, 9.22]]],
  [
    'Из БК к дому №14 по ровной площади',
    [59.86, 2.8, -4.43],
    [
      [79, -4, 2.8],
      [92.7, -3.85, 2.8],
      [...cabins[0].path, 2.8],
      [...cabins[0].at(0, 3.04), 3.4],
    ],
  ],
  [
    'Изнутри БК через верхний зал аэро-гидро на площадь',
    [52.96, 0, -4.78],
    [
      [60, -4.15, 2.8],
      [60, -6.76, 2.8],
      [56.6, -7.07, 2.8],
      [57.5, -15.98, 2.8],
      [61.35, -15.58, 2.8],
      [61.65, -13.35, 2.8],
      [75.6, -13.35, 2.8],
    ],
  ],
  [
    'Обратно с пляжа',
    [109, 6.4, 2.1],
    [
      [91.55, 2.1, 2.8],
      [87.5, -4, 2.8],
      [78.4, -3.9, 2.8],
      [64, -3.9, 2.8],
      [60, -3.9, 2.8],
      [53, -4.78, 0],
    ],
  ],
] as const;
function walk(name, start, goals, fps) {
  avatar.reset();
  const v = avatar.position.set(...start);
  for (const [x, z, y] of goals) {
    for (let i = 0; i < 30 * fps; i++) {
      const dx = x - v.x,
        dz = z - v.z,
        r = Math.hypot(dx, dz);
      if (r < 0.055) break;
      input.touchMove.x = dx / Math.max(r, CONFIG.player.speed / fps);
      input.touchMove.z = dz / Math.max(r, CONFIG.player.speed / fps);
      avatar.update(1 / fps);
    }
    assert(
      Math.hypot(x - v.x, z - v.z) < 0.1 && Math.abs(v.y - y) < 0.15,
      name + ' ' + fps + ' fps, ожидалось ' + [x, y, z] + ' получено ' + v.toArray()
    );
  }
  return v;
}

for (const fps of [20, 60]) {
  for (const [name, start, goals] of routes) {
    const v = walk(name, start, goals, fps);
    assert(flow.pathMeters(v.x, v.z, v.y) > 0, 'Нет пути от площади — ' + name);
  }
  // Нельзя попасть под площадь в обход зала, пройти насквозь стену или выйти
  // из верхнего витража на место снятого крыльца.
  for (const [x, y, z, dx, dz, limit] of [
    [65, 0, -44.5, 0, -1, -47.54],
    [65, 0, -24, 0, 1, -21.57],
    [64.5, 0, -27, 1, 0, 68],
    [64.5, 0, -38, 1, 0, 68],
    [57.7, 2.8, -15.6, 0, -1, -17.23],
  ]) {
    avatar.reset();
    avatar.position.set(x, y, z);
    input.touchMove.x = dx;
    input.touchMove.z = dz;
    for (let i = 0; i < fps * 2; i++) avatar.update(1 / fps);
    const v = avatar.position;
    assert(
      (dx ? (v.x - limit) * dx : (v.z - limit) * dz) < 0 && Math.abs(v.y - y) < 0.15,
      'Лишний проход у бассейна ' + v.toArray()
    );
  }
  for (let x = 64; x <= 85; x += 0.25)
    for (const z of [-4, -13.35]) {
      if (x > 79 && z < -10) continue;
      assert(
        Math.abs(level.groundHeightAt(x, z, COURT_Y) - COURT_Y) < 0.17,
        'Перепад перед фасадом ' + x + ' ' + z
      );
    }
  console.log('PASS', fps, 'fps', routes.length, 'routes');
}

// Каждый объект можно разрушить отдельно, в том числе в общих буферах статики.
const buildings = level.buildings, parts = buildings.parts;
assert.equal(parts.length, 34);
const focus = (pos: number[], yaw: number) => buildings.focus(
  new Vector3(...pos), new Vector3(-Math.sin(yaw), 0, -Math.cos(yaw)), new Vector3()
);
assert.equal(focus([62.9, 4.65, -56], 0.78), 7);
assert.equal(focus([91.75, 4.45, -3.78], -0.54), 20);
assert.equal(focus([64.5, 1.65, -38], -Math.PI / 2), -1);
const copy = (f) => f.position.array.slice(f.start, f.start + f.length);
const original = parts.map(p => p.spans.map(copy));
const states = parts.map(p => p.meshes.map(m => [m.visible, m.raycast]));
const sample = new Vector3(58, 3, -64);
const resolve = () => {
  const pos = sample.clone();
  level.resolveCapsule(pos, 0.35, 1.75);
  return pos.distanceTo(sample);
};
assert(resolve() > 0.1);
for (let stage = 1; stage <= 3; stage++) {
  assert(buildings.damage(7, 4 - stage));
  assert(!buildings.damage(7, 4 - stage));
  buildings.update(0.38);
  if (stage > 1) {
    const moving = parts[7].spans.find(f => f.stage === stage)!;
    const values = copy(moving);
    assert(values.every(Number.isFinite));
    assert(values.some(v => v !== 0));
    assert.notDeepEqual(values, moving.saved);
  }
  buildings.update(0.55);
  for (const f of parts[7].spans) {
    if (f.stage <= stage) assert(copy(f).every(v => v === 0));
    else assert.deepEqual(copy(f), original[7][parts[7].spans.indexOf(f)]);
  }
  assert(resolve() > 0.1);
}
assert(resolve() > 0.1);
assert(buildings.damage(7, 0));
buildings.update(0.25);
assert.equal(resolve(), 0);
assert.deepEqual(parts[8].spans.map(copy), original[8]);
assert.equal(parts[8].hp, 4);
assert(parts[8].cols.some(c => !c.off));
for (const p of parts) {
  assert(p.meshes.length && p.cols.length, p.spec.name);
  for (const c of p.cols) {
    const dist = Math.hypot(
      Math.max(Math.abs(c.minX - p.spec.x), Math.abs(c.maxX - p.spec.x)),
      Math.max(Math.abs(c.minZ - p.spec.z), Math.abs(c.maxZ - p.spec.z))
    );
    assert(dist <= p.spec.radius, p.spec.name + ' радиус ' + dist);
  }
  if (p.spec.hp === 4) {
    for (const stage of [1, 2, 3, 4]) assert(p.meshes.some(m => m.userData.fall === stage), p.spec.name);
    if (p.hp) {
      assert(buildings.damage(p.id, 3));
      assert(p.cols.every(c => c.fall !== 1 || c.off));
      assert(p.cols.some(c => !c.off));
      assert(buildings.damage(p.id, 2));
      buildings.update(0.8);
      assert(buildings.damage(p.id, 1));
      buildings.update(0.8);
    }
  }
  if (p.hp) assert(buildings.damage(p.id, 0, p.id % 2 === 0));
  assert(p.cols.every(c => c.off));
  assert(p.meshes.every(m => !m.visible));
  assert(!buildings.damage(p.id, 0));
}
buildings.update(1);
for (const p of parts) for (const f of p.spans) assert(copy(f).every(v => v === 0), p.spec.name);
assert(level.doors.group.children.every(o => !o.visible));
flow.update(1, new Vector3(-10, 0, -16));
assert(Math.abs(level.groundHeightAt(59.86, -4.43, COURT_Y) - COURT_Y) < 0.001);
for (const [name, start, goals] of routes) {
  if (name === 'Лестница к выходу РЗ' || name === 'Из БК на пляж' || name === 'Вход в воду на втором этаже и выход') {
    walk(name, start, goals, 60);
  }
}
level.doors.reset();
buildings.reset();
for (const p of parts) {
  assert.equal(p.hp, p.spec.hp);
  assert.deepEqual(p.spans.map(copy), original[p.id]);
  assert.deepEqual(p.meshes.map(m => [m.visible, m.raycast]), states[p.id]);
  assert(p.cols.every(c => !c.off));
}
assert(resolve() > 0.1);
assert(buildings.damage(7, 1));
buildings.reset();
assert.deepEqual(parts[7].spans.map(copy), original[7]);
assert(level.doors.group.children.every(o => o.visible));
console.log('PASS', parts.length, 'buildings, collision, lighting, geometry restore');

// Сравниваем полностью сыгранный раунд и вход зрителя после обрушения всех зданий.
window.matchMedia = () => ({ matches: false });
document.getElementById = () => ({ querySelector: element });
const demo = new Demolition({
  level, scene: level.group, player: { position: new Vector3() }, effects: dummy, sound: dummy, touchMode: true,
});
const launch = (serial: number) => demo.launch(serial, 7, 62.9, 3, -56, 58, 4.6, -61.62);
launch(0);
demo.update(.2, false);
assert.equal(parts[7].hp, 4);
demo.update(.27, false);
demo.update(.6, false);
assert.equal(parts[7].hp, 3);
demo.reset();
launch(0);
demo.reset();
demo.update(.7, false);
assert.equal(parts[7].hp, 4);
launch(3);
launch(3);
demo.update(.7, false);
assert.equal(parts[7].hp, 4);
demo.land(3);
demo.apply(7, 3, 58, 4.6, -61.62);
demo.update(.5, false);
assert.equal(parts[7].hp, 3);
demo.reset();
console.log('PASS RPG delayed impact, reset and authoritative multiplayer');
for (const p of parts) {
  for (let hp = p.spec.hp - 1; hp >= 0; hp--) {
    demo.apply(p.id, hp, p.spec.x, p.spec.base + 2, p.spec.z);
    demo.update(0.35, false);
    demo.update(0.45, false);
  }
}
demo.update(3, false);
const count = demo.rubble.count;
assert(count > 0 && count <= demo.rubble.instanceMatrix.count);
assert.equal(demo.shadows.count, count);
assert(demo.rubble.instanceMatrix.array.every(Number.isFinite));
assert(demo.shadows.instanceMatrix.array.every(Number.isFinite));
assert(demo.shards.instanceMatrix.array.every(Number.isFinite));
const snapshot = demo.rubble.instanceMatrix.array.slice();
demo.reset();
level.doors.reset();
assert.equal(demo.rubble.count + demo.shadows.count + demo.shards.count, 0);
for (const p of parts) demo.apply(p.id, 0);
assert.equal(demo.flying.length, 0);
assert.equal(demo.rubble.count, count);
assert.deepEqual(demo.rubble.instanceMatrix.array, snapshot);
console.log('PASS', count, 'fragments, reset, deterministic late join');
