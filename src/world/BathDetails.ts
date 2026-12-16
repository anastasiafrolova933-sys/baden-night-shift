import * as T from 'three';
import { canvas, rng, tex } from './Interior';
import type { Kit, P2 } from './Kit';
import { handrail } from './Props';

export function tread() {
  const [c,g]=canvas(512,512);
  g.fillStyle='#958c7c';g.fillRect(0,0,512,512);
  for(let j=0;j<=32;j++) for(let i=-1;i<=32;i++) {
    const x=i*16+(j%2)*8,y=j*16;
    for(const [dy,col] of [[1.8,'#c1baa9'],[0,'#514c43'],[-1.3,'#302f2a']] as const) {
      g.fillStyle=col;g.beginPath();g.ellipse(x,y+dy,5.2,5.6,0,0,6.284);g.fill();
    }
  }
  g.fillStyle='#645d52';g.fillRect(0,0,4,512);g.fillRect(0,0,512,4);
  return tex(c,true);
}

function grate() {
  const [c,g]=canvas(256,256);
  g.fillStyle='#e7e3da';g.fillRect(0,0,256,256);
  for(let i=0;i<16;i++){
    g.fillStyle='#fffef6';g.fillRect(i*16,6,3,244);
    g.fillStyle='#8c8b87';g.fillRect(i*16+11,6,5,244);
    g.fillStyle='#393a3a';g.fillRect(i*16+12,6,3,244);
  }
  return tex(c,true);
}

function warmHalo() {
  const [c,g]=canvas(256,64);
  for(let i=0;i<32;i++){
    g.fillStyle='rgba(255,154,56,'+(.008+.037*Math.pow(1-i/32,2))+')';
    g.beginPath();g.ellipse(128,32,89+1.15*i,1+.94*i,0,0,6.284);g.fill();
  }
  return tex(c);
}

function weave() {
  const [c,g]=canvas(128,128),r=rng(3329);
  g.fillStyle='#eeeeeb'; g.fillRect(0,0,128,128);
  for(let x=0;x<128;x+=2) {
    g.fillStyle='rgba(68,59,48,'+(.07+r()*.13)+')';
    g.fillRect(x,0,1,128);g.fillRect(0,x,128,1);
  }
  return tex(c,true);
}

export function fittings() {
  const mat=(p:T.MeshStandardMaterialParameters)=>new T.MeshStandardMaterial(p);
  const t=tread(),w=weave(),slats=grate();
  const materials={
    runner:mat({map:t,bumpMap:t,bumpScale:.0018,roughness:.89,emissive:0x100f0e}),
    drain:mat({map:slats,bumpMap:slats,bumpScale:.002,roughness:.47,emissive:0x292621}),
    towels:mat({map:w,vertexColors:true,roughness:.94,side:T.DoubleSide,emissive:0x171413}),
    ivy:mat({vertexColors:true,side:T.DoubleSide,roughness:.62,emissive:0x050b03}),
    voile:mat({map:w,side:T.DoubleSide,transparent:true,opacity:.225,depthWrite:false,roughness:.86,emissive:0x302a20}),
    diffuser:mat({color:0xffe6b9,emissive:0xffae51,emissiveIntensity:4.7}),
    halo:new T.MeshBasicMaterial({map:warmHalo(),transparent:true,blending:T.AdditiveBlending,side:T.DoubleSide,depthWrite:false,toneMapped:false}),
    graphite:mat({color:0x40464b,roughness:.6,metalness:.18,emissive:0x101217}),
    collar:mat({color:0x899093,roughness:.42,metalness:.38,emissive:0x181b1c}),
  };
  for(const m of Object.values(materials)) m.userData.noWear=true;
  for(const m of [materials.voile,materials.ivy,materials.diffuser,materials.halo]) m.userData.fall=3;
  for(const m of [materials.collar,materials.graphite]) m.userData.fall=2;
  for(const m of [materials.voile,materials.halo]) m.forceSinglePass=true;
  return materials;
}
type Trim=ReturnType<typeof fittings>;

export function runnerStrip(k:Kit,mat:T.Material,a:P2,b:P2,y:number,width:number) {
  const x=b[0]-a[0],z=b[1]-a[1],l=Math.hypot(x,z);
  k.obox(k.IN,mat,a[0]+x/2,a[1]+z/2,l,width,y,y+.012,Math.atan2(z,x),
    {uv:width*.5,localUV:true,shadow:false});
}

// The hem widens from a single hook, with a second layer visible at the sides.
export function linen(k:Kit,mat:T.Material,place:(g:T.BufferGeometry)=>T.BufferGeometry,
  s:number,d:number,color:number) {
  const r=rng(Math.round(s*7309)),phase=r()*5.4, length=.87+r()*.46, width=.235+r()*.073;
  const g=new T.PlaneGeometry(1,1,20,16),p=g.attributes.position,uv=g.attributes.uv;
  const rgb:number[]=[],tint=new T.Color(color);
  for(let i=0;i<p.count;i++){
    const u=uv.getX(i),v=1-uv.getY(i),f=(u-.5)*2;
    const spread=.12+.87*Math.pow(v,.38);
    const fold=Math.cos(15*u+phase+v*.93)+.32*Math.sin(29*u-v*2.7);
    const x=s+f*width*.5*spread+.014*Math.sin(phase+v*5)*v;
    const y=1.617-v*length-.075*f*f*(1.-v)+v*v*(.05*fold+f*.036);
    const z=d-.075-(.036*fold+.012*Math.sin(phase+v*7))*spread+.016*v;
    p.setXYZ(i,x,y,z);
    uv.setXY(i,u*1.6,v*5);
    const hem=v>.87&&v<.98, light=(.77+fold*.175)*(hem?1.32:1);
    rgb.push(tint.r*light,tint.g*light,tint.b*light);
  }
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.computeVertexNormals();
  k.IN.add(mat,place(g),false,false);
}

// Sheer fabric hangs in waves over the path. Small folded leaves share one draw call.
export function garland(k:Kit,m:Trim,x:number,y:number,z:number,angle:number,seed:number) {
  const r=rng(seed);
  const add=(g:T.BufferGeometry,mat:T.Material)=>k.IN.add(mat,g.rotateY(-angle).translate(x,y,z),false,false);
  for(let a=0;a<3;a++){
    const cloth=new T.PlaneGeometry(1,1,22,6),p=cloth.attributes.position;
    for(let i=0;i<p.count;i++){
      const u=p.getX(i),v=p.getY(i),th=u*12+a*2.1+.4*Math.sin(u*19);
      const taper=Math.sqrt(Math.max(0,1-3.98*u*u));
      const radius=.37+.13*Math.cos(th*2.1)+v*.53;
      p.setXYZ(i,3.8*u+.08*Math.sin(v*7+th),taper*radius*Math.sin(th)-.26*taper,
        taper*(radius*Math.cos(th)+v*.55));
    }
    cloth.computeVertexNormals();add(cloth,m.voile);
  }
  for(let a=0;a<5;a++){
    const len=.9+r()*.86,sx=(r()-.5)*2.65,sz=r()-.5,ph=r()*6;
    const at=(t:number)=>new T.Vector3(sx+.095*Math.sin(6*t+ph),-.06-t*len,sz+.075*Math.cos(8*t+ph));
    const stem=new T.TubeGeometry(new T.CatmullRomCurve3([at(0),at(.3),at(.63),at(1)]),9,.008,3);
    add(k.paint(stem,0x405230),m.ivy);
    for(let j=0;j<20;j++){
      const t=j/20,p=at(t),scale=(.75+r()*.53)*(1-t*.37);
      const leaf=new T.PlaneGeometry(1,1,2,3),pos=leaf.attributes.position;
      for(let n=0;n<pos.count;n++){
        const f=pos.getX(n),v=.5-pos.getY(n);
        pos.setXYZ(n,f*(.018+.12*Math.sin(Math.PI*v)),.026*Math.abs(f)-.13*v*v,.159*v);
      }
      leaf.computeVertexNormals();leaf.scale(scale,scale,scale).rotateY(ph+j*2.39).translate(p.x,p.y,p.z);
      add(k.paint(leaf,[0x617c36,0x648548,0x7d9139,0x314d2a,0x446526][Math.floor(r()*5)]),m.ivy);
    }
  }
}

export function hangingLight(k:Kit,m:Trim,[x,z]:P2,ang:number,len:number,ceiling:number,y:number) {
  const b=k.IN;
  for(const a of [-.39,.39]) k.cyl(b,m.graphite,.006,ceiling-y,x+len*a*Math.cos(ang),y,z+len*a*Math.sin(ang),5);
  k.obox(b,m.graphite,x,z,len+.045,.082,y+.018,y+.077,ang,{shadow:false});
  k.obox(b,m.diffuser,x,z,len,.068,y-.03,y+.019,ang,{shadow:false});
  for(const pitch of [0,Math.PI*.5]){
    const g=new T.PlaneGeometry(len*1.41,.57).rotateX(pitch).rotateY(-ang).translate(x,y-.01,z);
    b.add(m.halo,g,false,false);
  }
}

export function ducts(k:Kit,m:Trim,body:T.Material,a:P2,b:P2,height:number) {
  const len=Math.hypot(b[0]-a[0],b[1]-a[1]),angle=Math.atan2(b[0]-a[0],b[1]-a[1]);
  const along=(g:T.BufferGeometry,mat:T.Material,t:number,h=height)=>{
    g.rotateY(angle).translate(a[0]+(b[0]-a[0])*t,h,a[1]+(b[1]-a[1])*t);
    k.IN.add(mat,g,false,false);
  };
  along(new T.CylinderGeometry(.278,.278,len,24).rotateX(Math.PI/2),body,.5);
  for(let i=0;i<=36;i++){
    const ring=i%9===0;
    along(new T.CylinderGeometry(ring ? .291 : .281,ring ? .291 : .281,ring ? .059 : .013,20,1,true)
      .rotateX(Math.PI/2),ring?m.collar:m.graphite,i/36);
  }
  for(const t of [.18,.43,.68,.93]){
    along(new T.BoxGeometry(.37,.125,.37),body,t,height-.285);
    along(new T.BoxGeometry(.42,.033,.42),m.graphite,t,height-.36);
    for(let i=0;i<4;i++){
      const w=.384-i*.08;
      along(new T.BoxGeometry(w,.012,w),m.collar,t,height-.38-i*.016);
      along(new T.BoxGeometry(w-.04,.012,w-.04),m.graphite,t,height-.388-i*.016);
    }
  }
}

// All fittings use the exact pool axes so the noses of the rails enter the water.
export function poolTrim(k:Kit,m:Trim,steel:T.Material,cx:number,cz:number,angle:number,base:number,large:boolean) {
  const co=Math.cos(angle),si=Math.sin(angle);
  const pos=(u:number,y:number,v:number)=>new T.Vector3(cx+u*co-v*si,base+y,cz+u*si+v*co);
  const drain=(u:number,v:number,len:number,angleOffset:number)=>{
    const p=pos(u,0,v);
    k.obox(k.IN,m.drain,p.x,p.z,len,.19,base+.198,base+.205,angle+angleOffset,
      {uv:.245,localUV:true,shadow:false});
  };
  if(large){
    for(const side of [-1,1]) {
      drain(1.44*side,0,8.08,Math.PI/2);
      drain(0,4.39*side,2.18,0);
    }
  }
  const x=large?-.97:.83,start=large?-4.37:-1.51,h=large?.2:.5;
  const run=large?1.43:1.04;
  const path=[pos(x,h,start),pos(x,h+.68,start),pos(x,h+.78,start+.065),
    pos(x,h+.78,start+.19),pos(x,.36,start+run),pos(x,.19,start+run+.11),pos(x,-.25,start+run+.11)];
  k.IN.add(steel,handrail(path,[]),false,false);
  const cap=path[0];
  k.cyl(k.IN,steel,.086,.029,cap.x,cap.y,cap.z,20);
  k.cyl(k.IN,steel,.044,.08,cap.x,cap.y+.02,cap.z,16);
}
