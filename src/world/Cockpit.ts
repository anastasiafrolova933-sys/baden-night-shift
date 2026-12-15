import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import map from '../arena/map.json';
import { buildings } from './BuildingList';

function panel(w:number,h:number) {
  const c=document.createElement('canvas');
  c.width=w; c.height=h;
  const texture=new T.CanvasTexture(c);
  texture.colorSpace=T.SRGBColorSpace;
  texture.generateMipmaps=false;
  texture.minFilter=T.LinearFilter;
  return {ctx:c.getContext('2d')!, texture, mat:new T.MeshBasicMaterial({map:texture,toneMapped:false})};
}

// Draw at instrument resolution, only when a readout changes.
function instruments(ctx:CanvasRenderingContext2D,speed:number) {
  const k=Math.abs(speed);
  ctx.fillStyle='#070d15';ctx.fillRect(0,0,768,256);
  ctx.textAlign='center';ctx.textBaseline='middle';
  for(const left of [true,false]) {
    const x=left?146:622;
    ctx.save();ctx.translate(x,128);
    const dial=ctx.createRadialGradient(0,0,2,0,0,123);
    for(const [t,col] of [[0,'#1c2a38'],[.76,'#0b111c'],[.93,'#193d5e'],[.98,'#8bd6ff'],[1,'#0b121d']] as const)
      dial.addColorStop(t,col);
    ctx.fillStyle=dial;ctx.fillRect(-123,-123,246,246);
    ctx.fillStyle='#e3f6ff';
    ctx.font='600 17px Arial';
    for(let i=0;i<=40;i++) {
      const t=(i/40-.5)*Math.PI*1.52;
      if(!left && i>=34) ctx.fillStyle='#ff7e55';
      ctx.save();ctx.rotate(t);
      ctx.fillRect(i%5?-1:-2,-111,i%5?2:4,i%5?7:14);
      ctx.restore();
      if(i%5===0) ctx.fillText(String(left?i*2:i/5),83*Math.sin(t),-83*Math.cos(t));
    }
    ctx.font='14px Arial';ctx.fillStyle='#c8e3f7';ctx.fillText(left?'км/ч':'×1000',0,54);
    const amount=left?k/80:(.8+k*.067)/8;
    ctx.rotate((Math.min(amount,1)-.5)*Math.PI*1.52);
    ctx.fillStyle='#ff613a';
    ctx.beginPath();ctx.moveTo(-4,15);ctx.lineTo(0,-105);ctx.lineTo(4,15);ctx.fill();
    ctx.fillStyle='#adbcc8';ctx.beginPath();ctx.arc(0,0,9,0,Math.PI*2);ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle='#6dc9ff';ctx.font='bold 22px Arial';ctx.fillText('Б А Д Е Н',384,36);
  ctx.fillStyle='#eef8ff';ctx.font='bold 88px Arial';ctx.fillText(String(k),384,112);
  ctx.font='22px Arial';ctx.fillText('км/ч',384,171);
  ctx.font='bold 26px Arial';ctx.fillStyle='#8de4e4';ctx.fillText(speed<0?'R':speed>0?'D':'P',384,219);
}

function navigation(c:CanvasRenderingContext2D,p:T.Vector3,yaw:number) {
  c.fillStyle='#0c1521';c.fillRect(0,0,512,288);
  c.save();
  c.translate(253,149);c.scale(2.07,1.66);c.translate(-62,17);
  c.fillStyle='#193a40';c.strokeStyle='#638c91';c.lineWidth=1.6;
  c.beginPath();
  for(const [x,z] of map.fence) c.lineTo(x,z);
  c.closePath();c.fill();c.stroke();
  c.fillStyle='#1f8daa';c.fillRect(38,-41,24,24);c.fillRect(111,-10,11,25);
  for(const [i,b] of buildings.entries()) {
    const w=i<3?23:8;
    c.fillStyle= i<3?'#648295':'#476170';
    c.fillRect(b.x-w/2,b.z-w/3,w,w*.66);
  }
  c.save();c.translate(p.x,p.z);c.rotate(-yaw);
  c.fillStyle='#ffd47c';c.strokeStyle='#0d202c';c.lineWidth=1;
  c.beginPath();c.moveTo(0,-9);c.lineTo(6,7);c.lineTo(0,4);c.lineTo(-6,7);c.closePath();c.fill();c.stroke();
  c.restore();c.restore();
  c.font='bold 19px Arial';c.fillStyle='#adcedb';c.fillText('БАДЕН   /   УКТУС',17,27);
  c.fillStyle='#74dcee';c.fillText('С  ↑',454,27);
  c.font='16px Arial';c.fillStyle='#c8dce2';
  c.fillText('БХ',101,52);c.fillText('ПЛЯЖ',344,199);
}

function leatherTexture() {
  const c=document.createElement('canvas');
  c.width=c.height=256;
  const g=c.getContext('2d')!;
  g.fillStyle='#202631';g.fillRect(0,0,256,256);
  let seed=812;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(let i=0;i<19000;i++) {
    g.fillStyle=rand()<.49?'#616b791a':'#00000040';
    g.fillRect(rand()*256,rand()*256,rand()*3,1.5);
  }
  g.fillStyle='#bba19b';
  for(let i=0;i<256;i+=8) g.fillRect(i,20,5,1.5);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;
  t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(3,1);
  return t;
}

export class Cockpit extends T.Group {
  private rear=new T.PerspectiveCamera(42,3.2,.1,105);
  private mirror=new T.WebGLRenderTarget(384,120);
  private lastView=-Infinity;
  private wheel=new T.Group();
  private gauges=panel(768,256);
  private screen=panel(512,288);
  private previous=NaN;
  private prevPos=new T.Vector3(Infinity,0,0);
  private prevYaw=Infinity;
  constructor(hood:T.Mesh) {
    super();
    this.add(hood);
    const leather=leatherTexture();
    const grain=new T.MeshStandardMaterial({map:leather,bumpMap:leather,bumpScale:.001,
      emissiveMap:leather,emissive:0xd9e5ff,roughness:.7});
    const silver=new T.MeshStandardMaterial({color:0xb8c3cc,emissive:0x727d89,metalness:.63,roughness:.28});
    const black=new T.MeshStandardMaterial({color:0x0d111b,emissive:0x0a0c11,roughness:.35});
    const glow=new T.MeshBasicMaterial({color:0x8acbff});
    const dash=new T.Group(), shaft=new T.Group();
    const mirrorMat=new T.MeshBasicMaterial({map:this.mirror.texture,toneMapped:false});
    const reflection=(w:number,h:number,l:number,r:number)=>{
      const g=new T.PlaneGeometry(w,h);
      const uv=g.attributes.uv;
      for(let i=0;i<uv.count;i++) uv.setX(i,T.MathUtils.lerp(r,l,uv.getX(i)));
      return g;
    };
    this.add(dash,shaft);
    shaft.position.set(-.342,.963,-.158);shaft.rotation.x=-.247;shaft.add(this.wheel);
    const batches=new Map<T.Material,T.BufferGeometry[]>();
    function add(m:T.Material,g:T.BufferGeometry,x:number,y:number,z:number) {
      if(!batches.has(m)) batches.set(m,[]);
      batches.get(m)!.push((g.index?g.toNonIndexed():g).translate(x,y,z));
    }
    function finish(parent:T.Group) {
      for(const [m,list] of batches) parent.add(new T.Mesh(mergeGeometries(list)!,m));
      batches.clear();
    }
    function box(m:T.Material,x:number,y:number,z:number,w:number,h:number,d:number,r=.008,rx=0) {
      add(m,new RoundedBoxGeometry(w,h,d,2,r).rotateX(rx),x,y,z);
    }
    const ring=(r:number,t:number)=>new T.TorusGeometry(r,t,9,56);
    const disk=(r:number,h:number)=>new T.CylinderGeometry(r,r,h,40).rotateX(Math.PI/2);
    box(grain,0,.808,-.728,1.735,.283,.584,.066);
    box(black,0,.586,-.589,1.73,.619,.326,.065);
    box(black,0,.303,0,1.74,.22,2.1);
    box(grain,.04,.529,-.245,.34,.387,.463,.047);
    for(const y of [.618,.661,.704]) {
      box(black,.04,y,-.021,.299,.037,.019);
      for(let i=-3;i<=3;i++) box(silver,.04+.037*i,y,-.009,.024,.004,.005);
    }
    for(const x of [-.076,.155]) {
      add(silver,disk(.028,.016),x,.565,-.014);
      add(black,disk(.024,.012),x,.565,0);
    }
    box(silver,0,.921,-.435,1.677,.012,.02);
    box(glow,0,.901,-.431,1.662,.003,.014);
    box(grain,-.342,.987,-.648,.471,.173,.263,.057,-.265);
    box(black,-.342,.982,-.506,.426,.15,.03,.021,-.265);
    add(this.gauges.mat,new T.PlaneGeometry(.355,.119).rotateX(-.265),-.342,.99,-.485);
    box(black,.042,1.013,-.558,.317,.191,.027,.014,-.195);
    add(this.screen.mat,new T.PlaneGeometry(.294,.165).rotateX(-.195),.042,1.014,-.542);
    for(const x of [-.68,-.071,.041,.153,.685]) {
      add(black,disk(.053,.042),x,.825,-.413);
      add(silver,ring(.05,.004),x,.825,-.389);
      add(silver,ring(.039,.0018),x,.825,-.389);
      for(let j=-2;j<=2;j++) box(silver,x,.825+j*.013,-.389,.079-Math.abs(j)*.009,.002,.003);
      box(black,x,.825,-.386,.021,.011,.011);
    }
    box(black,0,1.417,.122,1.43,.07,.724,.025);
    box(black,.025,1.372,-.226,.036,.087,.033);
    box(black,.025,1.315,-.222,.247,.081,.027,.014);
    add(mirrorMat,reflection(.227,.064,.10,.9),.025,1.315,-.207);
    box(black,0,1.386,-.259,1.351,.036,.071);
    for(const side of [-1,1]) {
      box(grain,side*.821,.562,-.035,.112,.711,2.21,.025);
      box(black,side*.814,.933,-.947,.118,.076,.349,.017);
      box(black,side*.894,.974,-.753,.22,.059,.059);
      box(black,side*.814,.919,-.02,.108,.032,2.01);
      box(silver,side*.765,.893,.072,.012,.009,1.21);
      const start=new T.Vector3(side*.831,.89,-1.13),end=new T.Vector3(side*.656,1.374,-.292);
      const v=end.clone().sub(start),mid=start.lerp(end,.5);
      const pillar=new RoundedBoxGeometry(.081,v.length()+.045,.078,2,.022)
        .applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()));
      add(grain,pillar,mid.x,mid.y,mid.z);
      box(black,side*1.004,1.02,-.75,.217,.105,.142,.05);
      add(mirrorMat,reflection(.15,.065,side<0?.008:.54,side<0?.46:.992),
        side*.997,1.023,-.675);
    }
    finish(dash);
    add(grain,ring(.175,.0188),0,0,0);
    add(silver,ring(.157,.0022),0,0,.006);
    for(const s of [-1,1]) {
      box(grain,s*.16,.018,0,.049,.103,.043,.019);
      box(silver,s*.107,-.004,0,.118,.053,.025,.014);
      box(black,s*.108,-.004,.012,.068,.038,.015,.007);
      for(const i of [-1,0,1]) box(silver,s*.108+i*.017,-.004,.02,.01,.004,.003);
      add(silver,new RoundedBoxGeometry(.02,.128,.018,2,.005).rotateZ(-s*.289),s*.03,-.103,0);
    }
    add(black,disk(.071,.061),0,0,0);
    add(grain,disk(.066,.029),0,0,.025);
    add(silver,ring(.031,.0023),0,0,.042);
    for(let i=0;i<3;i++) add(silver,new T.CylinderGeometry(.0008,.003,.029,7)
      .translate(0,.0145,0).rotateZ(i*2*Math.PI/3),0,0,.042);
    finish(this.wheel);
  }

  // One shared rear view for the three mirrors, with different crops. Never
  // render the cabin into its own texture, or refresh shadows for a mirror pass.
  reflect(renderer:T.WebGLRenderer,scene:T.Scene,car:T.Group,photo:boolean,touch:boolean) {
    const now=performance.now();
    if(!photo && now-this.lastView<(touch?200:98)) return;
    this.rear.position.set(0,1.32,1.73).applyMatrix4(car.matrixWorld);
    this.rear.quaternion.copy(car.quaternion);
    this.rear.rotateY(Math.PI);
    this.rear.rotateX(-.115);
    const prev=renderer.getRenderTarget(),shadows=renderer.shadowMap.needsUpdate;
    const visible=car.visible;
    try {
      car.visible=false;
      renderer.shadowMap.needsUpdate=false;
      renderer.setRenderTarget(this.mirror);
      renderer.render(scene,this.rear);
      this.lastView=now;
    } finally {
      renderer.setRenderTarget(prev);
      renderer.shadowMap.needsUpdate=shadows;
      car.visible=visible;
    }
  }

  updatePanel(speed:number,turn:number,car:T.Group) {
    this.wheel.rotation.z=turn*3.4;
    const kph=Math.round(speed*3.6);
    if(kph!==this.previous) {
      instruments(this.gauges.ctx,kph);
      this.gauges.texture.needsUpdate=true;
      this.previous=kph;
    }
    if(this.prevPos.distanceToSquared(car.position)>.18 || Math.abs(car.rotation.y-this.prevYaw)>.045) {
      navigation(this.screen.ctx,car.position,car.rotation.y);
      this.screen.texture.needsUpdate=true;
      this.prevPos.copy(car.position);this.prevYaw=car.rotation.y;
    }
  }
}
