import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { MODEL_NAMES, type WeaponId } from '../core/config';
import { canvas, rng, tex } from '../world/CanvasTexture';

// Только оформление игровых моделей. Материалы и деколи общие для меню и обеих камер.
const colors = {rifle:0x84bfd3,smg:0xf4af51,shotgun:0xd4674a,sniper:0x99dabc,lmg:0xc2c377,rpg:0xffae4a};
const labels = new Map<string,T.MeshStandardMaterial>();
const finishes = new Map<string,T.Texture>();

export function coating(kind:'grain'|'oak'|'fabric'|'satin') {
  const cached=finishes.get(kind);
  if(cached) return cached;
  const n=256, pixels=new Uint8ClampedArray(n*n*4), rand=rng(4726);
  for(let y=0;y<n;y++) {
    const streak=rand()-.5;
    for(let x=0;x<n;x++) {
      const i=(y*n+x)*4, noise=rand()-.5;
      const u=x*Math.PI/128,v=y*Math.PI/128;
      const wave=30*v+1.6*Math.sin(2*u+Math.sin(4*v))+2.7*Math.sin(3*v+u);
      const c=kind==='oak' ? 184+21*Math.cos(wave)+11*Math.cos(2*wave)+18*Math.cos(4*v+u)+noise*29
        : kind==='fabric' ? 188+21*Math.cos(64*u+Math.sin(64*v))+20*Math.cos(64*v)+noise*36
        : kind==='satin' ? 208+29*streak+noise*17
        : 205+noise*44;
      pixels[i]=c; pixels[i+1]=c; pixels[i+2]=c; pixels[i+3]=255;
    }
  }
  const map=new T.DataTexture(new Uint8Array(pixels.buffer),n,n);
  map.wrapS=map.wrapT=T.RepeatWrapping;
  map.generateMipmaps=true;
  map.magFilter=T.LinearFilter;
  map.minFilter=T.LinearMipmapLinearFilter;
  map.anisotropy=4;
  map.needsUpdate=true;
  finishes.set(kind,map);
  return map;
}

function decal(id:WeaponId) {
  const found=labels.get(id);
  if(found) return found;
  const [c,g]=canvas(512,128);
  const a='#'+colors[id].toString(16);
  g.fillStyle='#242d37';
  g.fillRect(0,0,512,128);
  g.fillStyle=a;
  for(let j=0;j<3;j++) {
    const x=14+j*27;
    g.beginPath();
    g.moveTo(x,99);g.lineTo(x+24,29);g.lineTo(x+42,29);g.lineTo(x+18,99);g.fill();
  }
  g.fillStyle='#e7e7dd';
  g.font='bold 68px Arial';g.textAlign='left';g.textBaseline='middle';
  g.fillText(MODEL_NAMES[id].toUpperCase(),139,70);
  g.fillStyle=a;g.fillRect(473,18,6,92);
  const mat=new T.MeshStandardMaterial({map:tex(c),roughness:.48,metalness:.18});
  labels.set(id,mat);
  return mat;
}

// Объединяем только неподвижный декор. Узлы анимации и игровые координаты остаются как были.
function flatten(group:T.Group) {
  const batches=new Map<T.Material,T.Mesh[]>();
  for (const mesh of group.children) {
    if(!(mesh instanceof T.Mesh)||!mesh.visible) continue;
    if(!batches.has(mesh.material)) batches.set(mesh.material,[]);
    batches.get(mesh.material)!.push(mesh);
  }
  for(const [mat,batch] of batches) {
    if(batch.length<2)continue;
    const geos=batch.map(mesh=>{
      mesh.updateMatrix();
      const g=mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
      return g.applyMatrix4(mesh.matrix);
    });
    const combined=mergeGeometries(geos);
    if(!combined)continue;
    group.remove(...batch);
    group.add(new T.Mesh(combined,mat));
  }
}

export function paintModel(group:T.Group,id:WeaponId, close:boolean) {
  if(close) {
    for(const o of group.children.slice()) if(o instanceof T.Mesh && o.position.z>.185) group.remove(o);
  }
  const [w,h,y,z,length]=({
    rifle:[.045,.08,0,0,.375],smg:[.042,.07,0,-.03,.29],
    shotgun:[.05,.075,0,0,.24],sniper:[.05,.05,-.022,-.3,.34],lmg:[.06,.1,.005,-.02,.37]
  })[id];
  const trim=new T.MeshStandardMaterial({color:colors[id],metalness:.38,roughness:.35});
  const dark=new T.MeshStandardMaterial({color:0x151f2c,metalness:.45,roughness:.48});
  const edge=new T.MeshStandardMaterial({color:0x88939c,metalness:.72,roughness:.31});
  const face=decal(id);
  if(id==='sniper') {
    // Декоративное стекло с холодным отражением окна в виде от первого лица.
    const [c,g]=canvas(256,256);
    const gradient=g.createRadialGradient(99,101,12,128,128,125);
    gradient.addColorStop(0,'#1c344d');
    gradient.addColorStop(.63,'#173857');
    gradient.addColorStop(.86,'#275873');
    gradient.addColorStop(1,'#0a111c');
    g.fillStyle=gradient;g.fillRect(0,0,256,256);
    g.save();g.translate(108,60);g.rotate(-.27);
    g.fillStyle='rgba(134,219,241,.27)';
    for(let i=-1;i<=1;i++)g.fillRect(i*69-24,-38,64,59);
    g.restore();
    g.beginPath();g.arc(128,128,110,.47,1.91);g.strokeStyle='#8cc6bf';g.lineWidth=3;g.stroke();
    const texture=tex(c);
    const glass=new T.MeshStandardMaterial({map:texture,emissiveMap:texture,emissive:0x778899,roughness:.17});
    const disc=new T.Mesh(new T.CircleGeometry(.018,40),glass);
    disc.position.set(0,.078,.1705);
    group.add(disc);
    for(const [r,t,mat] of [[.0196,.0023,edge],[.0178,.00065,trim]] as const) {
      const ring=new T.Mesh(new T.TorusGeometry(r,t,8,42),mat);
      ring.position.set(0,.078,.171);
      group.add(ring);
    }
  }
  for(const s of [-1,1]) {
    const put=(mat:T.Material,geom:T.BufferGeometry,x:number,v:number,t:number)=>{
      const mesh=new T.Mesh(geom,mat);
      mesh.position.set(x*s,v,t);
      group.add(mesh);
    };
    const inset=Math.min(.133,length*.56);
    put(dark,new RoundedBoxGeometry(.004,h*.71,length*.87,1,.0018),w*.5,y,z);
    put(face,new T.PlaneGeometry(inset,inset*.25).rotateY(s*Math.PI/2),w*.5+.0024,y+h*.06,z+length*.071);
    for(let j=0;j<3;j++) {
      const chip=new RoundedBoxGeometry(.0025,h*.42,.007,1,.001).rotateX(-.32);
      put(j===0 ? trim : edge,chip,w*.5+.002,y,z-length*.346+j*.012);
    }
    for(const sign of [-1,1]) {
      put(edge,new T.CylinderGeometry(.0036,.0036,.002,12).rotateZ(Math.PI/2),
        w*.5+.002,y-h*.23,z+sign*length*.38);
    }
    put(trim,new RoundedBoxGeometry(.0032,.0027,length*.49,1,.001),
      w*.5+.002,y-h*.24,z+length*.067);
  }
  const band=new T.Mesh(new RoundedBoxGeometry(w+.003,h+.002,.011,2,.003),trim);
  band.position.set(0,y,z-length*.453);
  group.add(band);
  for(let i=0;i<2;i++) {
    const stripe=new T.Mesh(new RoundedBoxGeometry(w+.002,h+.002,.006,1,.002),dark);
    stripe.position.set(0,y,z+length*(.385+i*.052));
    group.add(stripe);
  }
  flatten(group);
}
