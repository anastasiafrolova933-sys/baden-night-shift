import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { Surfaces } from './Surfaces';
import type { AABB } from './Level';
import { terrainHeight } from './Terrain';
import { winterPanorama } from './SceneLight';
import { SKY_LIGHT } from './SkyLight';
import { buildings } from './BuildingList';

type Section = [number,number,number,number];
type Point = [number,number,number];
// Smooth longitudinal panels. Nose points down local -Z.
function loft(sections:Section[], profile:number[][]) {
  const pos:number[] = [], idx:number[] = [];
  const n=profile.length;
  for (const [z,w,lo,hi] of sections) {
    const off = pos.length/3;
    for (let i=0;i<n;i++) {
      const [x,t] = profile[i];
      pos.push(x*w,lo+(hi-lo)*t,z);
      const a=off+i, b=off+(i+1)%n;
      if (off) idx.push(a-n,a,b,b,b-n,a-n);
    }
  }
  const last=pos.length/3-n;
  for (let i=1;i<n-1;i++) idx.push(0,i,i+1,last,last+i+1,last+i);
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}
export class Sedan {
  readonly id=buildings.length;
  readonly spec={name:'W205',hp:8};
  readonly stage=0;
  hp=this.spec.hp;
  driver=-1;
  group=new T.Group();
  targets:T.Mesh[]=[];
  boxes:AABB[]=[];
  wheels:T.Group[]=[];
  private body=new T.Group();
  private coatings:((wreck:boolean)=>void)[]=[];
  private wheelRoll=0;
  readonly tracks:T.InstancedMesh;
  private trailIndex=0;
  private previous=[new T.Vector3(),new T.Vector3()];
  private tread=new T.Object3D();
  private imprint() {
    // Stamp paired strips between consecutive rear contact patches, following the slope.
    for(const i of [0,1]) {
      const current=this.wheels[1+i*2].position, last=this.previous[i];
      const p=this.tread.position.copy(current).applyMatrix4(this.group.matrixWorld);
      p.y=terrainHeight(p.x,p.z)+.024;
      const len=p.distanceTo(last);
      if(len<.2) continue;
      if(len<1.6) {
        this.tread.rotation.set(-Math.asin((p.y-last.y)/len),Math.atan2(p.x-last.x,p.z-last.z),this.group.rotation.z,'YXZ');
        const x=p.x,y=p.y,z=p.z;
        this.tread.scale.set(.215,1,len+.009);
        this.tread.position.lerp(last,.5);
        this.tread.updateMatrix();
        this.tracks.setMatrixAt(this.trailIndex,this.tread.matrix);
        this.tracks.count=Math.min(480,this.tracks.count+1);
        this.trailIndex=(this.trailIndex+1)%480;
        this.tracks.instanceMatrix.needsUpdate=true;
        last.set(x,y,z);
      } else last.copy(p);
    }
  }
  constructor(s:Surfaces, obstacles:AABB[]) {
    const coat=(color:number,metalness=.1,roughness=.4,light=0)=>{
      const m=new T.MeshStandardMaterial({color,metalness,roughness,emissive:light});
      if(metalness>.3) s.shine(m);
      m.userData.hit='metal';
      this.coatings.push(burn=>{
        m.color.setHex(burn?0x292a30:color); m.emissive.setHex(burn?0:light);
        m.roughness=burn?.87:roughness; m.metalness=burn?.12:metalness;
      });
      return m;
    };
    const blue=coat(0x0a428f,.51,.245), glass=coat(0x111823,.35,.17), black=coat(0x10141d),
      tire=coat(0x11151b,.03,.84), chrome=coat(0xdce9fa,.74,.19),
      red=coat(0x99152a,.32,.2,0xa50805), led=coat(0xebf9ff,.16,.17,0xbfeaff),
      tail=coat(0xff413f,.18,.18,0xff2010), rim=coat(0x98a6bf,.52,.33);
    // Real winter panorama reflected in the clear coat and the tinted glass.
    for(const paint of [blue,glass]) {
      paint.onBeforeCompile=shader=>{
        shader.uniforms.winterSky=winterPanorama;
        Object.assign(shader.uniforms,SKY_LIGHT.uniforms);
        shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
          uniform sampler2D winterSky;
          uniform float uSkyLight;`)
          .replace('#include <opaque_fragment>',`
            vec3 eye=normalize(vViewPosition);
            vec3 ray=inverseTransformDirection(reflect(-eye,normal),viewMatrix);
            vec2 uvEnv=vec2(atan(ray.z,ray.x)*.15915494+.53,asin(clamp(ray.y,-.999,.999))*.31830989+.5);
            vec3 trees=textureLod(winterSky,uvEnv,${paint===blue?'1.6':'.6'}).rgb;
            float fresnel=pow(1.-clamp(dot(eye,normal),0.,1.),3.);
            vec3 glare=trees/(2.4+trees)*vec3(.37,.45,.58)*uSkyLight;
            float gloss=(1.-roughnessFactor)*(${paint===blue?'.12':'.31'}+.3*fresnel);
            outgoingLight=mix(outgoingLight,glare,gloss);
            #include <opaque_fragment>`);
      };
      paint.customProgramCacheKey=()=>paint===blue?'sedan-coat':'sedan-glass';
    }
    blue.envMapIntensity=.74;
    glass.envMapIntensity=.26;
    chrome.envMapIntensity=.68;
    const batches = new Map<T.Material,T.BufferGeometry[]>();
    function add(m:T.Material,g:T.BufferGeometry) {
      if(!batches.has(m)) batches.set(m,[]);
      g.deleteAttribute('uv');
      batches.get(m)!.push(g.index?g.toNonIndexed():g);
    }
    function box(m:T.Material,x:number,y:number,z:number,w:number,h:number,d:number,rad=.012,ang=0) {
      add(m,new RoundedBoxGeometry(w,h,d,1,rad).rotateY(ang).translate(x,y,z));
    }
    function line(m:T.Material,a:Point,b:Point,r:number) {
      const v=new T.Vector3(...a),d=new T.Vector3(...b).sub(v);
      add(m,new T.CylinderGeometry(r,r,d.length(),7).applyQuaternion(new T.Quaternion()
        .setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize())).translate(...v.addScaledVector(d,.5).toArray()));
    }
    const contour=[[0,1],[.66,.983],[.86,.97],[.94,.931],[.987,.82],[1,.72],[.987,.64],[.98,.49],[.967,.28],[.975,.15],[.96,.07],[.93,.035],[.82,0]];
    const mirror=(p:number[][])=>[...p,...p.slice(1).reverse().map(([x,y])=>[-x,y])];
    add(blue,loft([[-2.35,.61,.27,.68],[-2.315,.736,.21,.76],[-2.2,.853,.178,.794],[-1.95,.907,.17,.826],
      [-1.52,.93,.165,.879],[-1.08,.923,.168,.916],[-.73,.91,.174,.925],[.2,.91,.17,.938],
      [.95,.92,.17,.98],[1.45,.935,.17,1.005],[1.93,.909,.204,.98],[2.23,.86,.25,.94],[2.32,.755,.31,.905]],mirror(contour)));
    add(glass,loft([[-1.15,.823,.845,.903],[-.91,.837,.857,1.051],[-.46,.85,.872,1.324],
      [-.26,.851,.878,1.4],[.05,.852,.89,1.434],[.73,.852,.91,1.412],[.97,.846,.927,1.368],
      [1.32,.831,.954,1.208],[1.73,.814,.976,.998]],mirror([[0,1],[.60,.989],[.796,.953],[.84,.911],[.95,.406],[1,.016],[.97,0]])));
    add(blue,loft([[-.296,.651,1.351,1.415],[.018,.706,1.368,1.46],[.55,.712,1.372,1.455],[.945,.684,1.346,1.405],[1.055,.66,1.305,1.353]],mirror([[0,1],[.68,.928],[.95,.68],[1,.24],[.99,0]])));
    box(black,0,.544,-2.339,1.01,.336,.071,.125);
    for(let i=-9;i<=9;i++) box(rim,i*.05,.541,-2.376,.006,.228,.005);
    for(const y of [.389,.705]) box(chrome,0,y,-2.372,.85,.013,.017);
    box(black,0,.291,-2.35,1.18,.117,.054,.04);
    box(rim,0,.313,-2.389,.432,.104,.016);
    for(let i=-3;i<=3;i++) box(black,.048*i,.317,-2.398,.021,.047,.005);
    box(chrome,0,.218,-2.351,1.429,.019,.045);
    for(const y of [.46,.57,.681]) box(chrome,0,y,-2.376,.96,.021,.017);
    add(chrome,new T.TorusGeometry(.137,.012,8,36).translate(0,.543,-2.405));
    for(let i=0;i<3;i++) {
      const t=i*Math.PI*2/3;
      line(chrome,[0,.543,-2.412],[.125*Math.sin(t),.543+.125*Math.cos(t),-2.412],.014);
    }
    box(black,0,.529,2.311,1.05,.26,.055,.04);
    box(chrome,0,.66,2.345,1.42,.022,.03);
    box(rim,0,.52,2.35,.448,.104,.016);
    for(const i of [-1,1]) {
      const edge:Point[]=[[.84*i,.898,-1.118],[.727*i,1.327,-.461],[.688*i,1.385,-.239],[.687*i,1.413,.028],[.693*i,1.39,.69],[.707*i,1.345,.944],[.775*i,1.16,1.364],[.844*i,.973,1.543]];
      for(let j=1;j<edge.length;j++) {
        line(blue,edge[j-1],edge[j],j===1?.04:.036);
        const trim=(v:Point):Point=>[v[0]+i*.019,v[1]-.024,v[2]];
        line(chrome,trim(edge[j-1]),trim(edge[j]),.009);
      }
      line(chrome,edge[0],edge[7],.015);
      line(black,[.852*i,.919,.238],[.7*i,1.38,.297],.047);
      line(blue,[.829*i,.99,1.47],[.696*i,1.347,1.01],.065);
      line(black,[.822*i,.97,-.741],[1.009*i,1.003,-.745],.025);
      box(blue,i*1.005,1.025,-.752,.21,.093,.149,.04);
      box(glass,i*1.005,1.028,-.677,.179,.077,.014);
      box(chrome,i*1.005,1.012,-.824,.158,.012,.014);
      line(blue,[.448*i,.819,-2.159],[.62*i,.921,-1.079],.014);
      box(black,i*.68,.611,-2.282,.398,.171,.124,.057,-i*.35);
      box(black,i*.68,.313,-2.293,.224,.117,.058,.032,-i*.36);
      box(blue,i*.678,.441,-2.283,.34,.079,.095,.028,-i*.37);
      for(const h of [.295,.331]) box(rim,i*.676,h,-2.322,.187,.008,.014,.004,-i*.36);
      box(chrome,i*.676,.224,-2.318,.245,.017,.041,.008,-i*.36);
      box(led,i*.685,.661,-2.348,.324,.028,.029,.012,-i*.35);
      for(const q of [.585,.73]) {
        const z=-2.345+(q-.68)*.375;
        add(chrome,new T.TorusGeometry(.045,.008,8,18).rotateY(-i*.35).translate(i*q,.593,z-.015));
        add(led,new T.SphereGeometry(.032,14,9).scale(1,.79,.69).translate(i*q,.593,z-.018));
      }
      box(red,i*.649,.782,2.281,.44,.176,.117,.038,i*.245);
      for (const y of [.74,.798]) box(tail,i*.656,y,2.337,.378,.02,.025,.01,i*.245);
      box(black,i*.561,.336,2.321,.255,.079,.063,.029);
      line(chrome,[i*.889,.242,-1.063],[i*.889,.242,1.071],.016);
      for(const z of [.085,.96]) box(chrome,i*.913,.775,z,.185,.029,.034);
      for(const z of [-.983,.198,1.035]) {
        line(black,[i*.917,.814,z],[i*.895,.522,z-.024],.006);
        line(black,[i*.895,.522,z-.024],[i*.89,.277,z-.033],.006);
      }
      line(blue,[i*.911,.731,-1.058],[i*.918,.762,1.22],.008);
      for(const z of [-1.455,1.39]) {
        const wheel=new T.Group();
        wheel.position.set(.861*i,.344,z);
        this.wheels.push(wheel); this.group.add(wheel);
        const ring=(m:T.Material,r:number,d:number,x:number)=>{
          const g=new T.CylinderGeometry(r,r,d,36).rotateZ(Math.PI/2);
          wheel.add(new T.Mesh(g.translate(i*x,0,0),m));
        };
        ring(tire,.345,.216,0); ring(chrome,.246,.024,.105); ring(black,.227,.03,.107);
        ring(rim,.169,.034,.108); ring(black,.078,.039,.114); ring(chrome,.051,.041,.117);
        const spokes:T.BufferGeometry[]=[];
        for(let j=0;j<5;j++) for(const sign of [-1,1])
          spokes.push(new T.BoxGeometry(.017,.197,.025).rotateX(sign*.18).translate(.131*i,.139,sign*.028).rotateX(j*1.257));
        wheel.add(new T.Mesh(mergeGeometries(spokes)!,chrome));
        add(black,new T.TorusGeometry(.351,.019,7,32,Math.PI).rotateY(Math.PI/2).translate(.928*i,.344,z));
        add(black,new T.CylinderGeometry(.358,.358,.046,36).rotateZ(Math.PI/2).translate(.916*i,.347,z));
      }
    }
    for (const [m,list] of batches) {
      const mesh=new T.Mesh(mergeGeometries(list)!,m);
      this.body.add(mesh); this.targets.push(mesh);
      mesh.castShadow = mesh.receiveShadow = true;
      mesh.userData.car=true; mesh.userData.hit='metal';
    }
    this.group.add(this.body);
    const atlas=document.createElement('canvas');
    atlas.width=128; atlas.height=256;
    const ctx=atlas.getContext('2d')!;
    ctx.fillStyle='#080916';
    ctx.filter='blur(8px)';
    ctx.fillRect(14,18,100,220);
    const shadow=new T.Mesh(new T.PlaneGeometry(2.64,5.25).rotateX(-Math.PI/2),
      new T.MeshBasicMaterial({map:new T.CanvasTexture(atlas),transparent:true,opacity:.72,depthWrite:false}));
    shadow.position.y=.035; this.group.add(shadow);
    for (let i=0;i<4;i++) {
      const c={minX:0,maxX:0,minY:0,maxY:0,minZ:0,maxZ:0,movable:true,car:true};
      this.boxes.push(c); obstacles.push(c);
    }
    const tread=document.createElement('canvas');
    tread.width=64;tread.height=96;
    const g=tread.getContext('2d')!;
    g.fillStyle='rgba(20,33,49,.24)'; g.fillRect(1,0,62,96);
    g.strokeStyle='rgba(12,21,32,.35)'; g.lineWidth=7;
    for(let i=-1;i<5;i++){
      g.beginPath(); g.moveTo(3,i*24); g.lineTo(32,i*24+12); g.lineTo(61,i*24); g.stroke();
    }
    this.tracks=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),
      new T.MeshBasicMaterial({map:new T.CanvasTexture(tread),transparent:true,opacity:.65,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}),480);
    this.tracks.frustumCulled=false;
    this.reset();
  }
  reset() {
    this.tracks.count=this.trailIndex=0;
    this.driver=-1; this.setHp(this.spec.hp); this.wheelRoll=0;
    this.move(-17.2,2.3,2.28);
  }
  setHp(hp:number) {
    this.hp=hp;
    for (const paint of this.coatings) paint(!hp);
    this.body.scale.y=hp?1:.72;
    this.body.rotation.z=hp?0:-.08;
  }
  move(x:number,z:number,yaw:number,travel=0,turn=0) {
    const s=Math.sin(yaw), c=Math.cos(yaw);
    const contact=(u:number,v:number)=>terrainHeight(x+c*u+s*v,z-s*u+c*v);
    const fl=contact(-.861,-1.455),fr=contact(.861,-1.455),rl=contact(-.861,1.39),rr=contact(.861,1.39);
    const y=(fl+fr+rl+rr)*.25+.025;
    this.group.position.set(x,y,z);
    const pitch=T.MathUtils.clamp(Math.atan((fl+fr-rl-rr)/5.69),-.31,.31);
    const roll=T.MathUtils.clamp(Math.atan((fr+rr-fl-rl)/3.444),-.27,.27);
    this.group.rotation.set(pitch,yaw,roll,'YXZ');
    this.wheelRoll-=travel/.345;
    this.wheels.forEach((wheel,i)=>{
      const {x:u,z:v}=wheel.position;
      wheel.position.y=.33+T.MathUtils.clamp(contact(u,v)-y+v*Math.sin(pitch)-u*Math.sin(roll),-.11,.10);
      wheel.rotation.set(this.wheelRoll,i%2?0:turn,0,'YXZ');
    });
    const w=.86*Math.abs(c)+.58*Math.abs(s), d=.86*Math.abs(s)+.58*Math.abs(c);
    this.boxes.forEach((b,i)=>{
      const dx=x+(i-1.5)*1.13*s,dz=z+(i-1.5)*1.13*c;
      Object.assign(b,{minX:dx-w,maxX:dx+w,minZ:dz-d,maxZ:dz+d,minY:y-.24,maxY:y+(this.hp?1.44:1.04)});
    });
    this.group.updateMatrixWorld(true);
    if(travel) this.imprint();
    else for(const i of [0,1]) {
      const v=this.previous[i].copy(this.wheels[1+2*i].position).applyMatrix4(this.group.matrixWorld);
      v.y=terrainHeight(v.x,v.z)+.024;
    }
  }
}
