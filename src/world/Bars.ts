import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { canvas, rng, tex } from './Interior';
import { applyWorldUV, type Surfaces } from './Surfaces';
import { type Kit, type P2, pointInPoly } from './Kit';
import { type fittings, runnerStrip } from './BathDetails';
import type { BathResult } from './Bath';

type Trim = ReturnType<typeof fittings>;
type Finish = Record<'steel'|'black'|'column'|'barFront'|'darkPanel'|'slat'|'blossom', T.Material>;
const PI = Math.PI;
const v = (x:number,y:number,z:number) => new T.Vector3(x,y,z);
const floor = .03;

function gradient(halo:boolean) {
  const [c,g] = canvas(96,96);
  const a = g.createRadialGradient(48,48,0,48,48,48);
  for(const [t,p] of [[0,1],[.14,.91],[.45,halo ? .2 : .58],[.72,halo ? .045 : .17],[1,0]]) {
    a.addColorStop(t,'rgba('+(halo?'255,168,77':'15,10,7')+','+p+')');
  }
  g.fillStyle=a;
  g.fillRect(0,0,96,96);
  return tex(c);
}

// Узор тростника на спинках и мелкие тени на пересечениях.
function cane() {
  const [c,g]=canvas(256,256);
  g.fillStyle='#5e3820'; g.fillRect(0,0,256,256);
  for(const rotation of [PI/4,-PI/4,0,PI/2]) {
    g.save(); g.translate(128,128); g.rotate(rotation);
    const step = rotation!==0 && rotation!==PI/2 ? 16/Math.SQRT2 : 16;
    for(let i=-20;i<=20;i++) {
      const x=i*step;
      for(const [offset,w,col] of [[-2,6,'#825334'],[-1,4,'#c89b5d'],[0,2,'#ffdea0']] as const) {
        g.fillStyle=col; g.fillRect(x+offset,-200,w,400);
      }
    }
    g.restore();
  }
  return tex(c,true);
}

// Маленькие плафоны и пятна засветки привязаны к одной сетке в метрах.
function ceilingMap(wood:boolean, size:number, step:number) {
  const [c,g]=canvas(512,512), r=rng(533);
  g.fillStyle=wood?'#7c5235':'#84b4b1';g.fillRect(0,0,512,512);
  if(wood) {
    for(let i=0;i<16;i++){
      const b=i*32;
      g.fillStyle=['#8b6349','#90664b','#80573b','#997052'][Math.floor(r()*4)];
      g.fillRect(b,0,32,512);
      for(let j=0;j<90;j++){
        g.fillStyle=r()<.5?'rgba(75,35,5,.16)':'rgba(250,220,180,.12)';
        g.fillRect(b+r()*31,-95+r()*580,.25+r()*.9,14+r()*195);
      }
      g.fillStyle='#4d3526'; g.fillRect(b,0,1.4,512);
      g.fillStyle='#b89069'; g.fillRect(b+1.4,0,.7,512);
    }
  } else {
    for(let i=0;i<450;i++){
      g.fillStyle='rgba(190,245,242,.057)';
      g.fillRect(r()*512,r()*512,12+r()*33,1+r()*4);
    }
  }
  const pitch=512*step/size;
  for(let x=pitch/2;x<512;x+=pitch) for(let y=pitch/2;y<512;y+=pitch) {
    const radius=pitch*(wood ? .49 : .27);
    const a=g.createRadialGradient(x,y,0,x,y,radius);
    a.addColorStop(0,'rgba(255,244,218,.99)');
    a.addColorStop(.21,'rgba(255,195,126,.46)');
    a.addColorStop(1,'rgba(255,176,112,0)');
    g.fillStyle=a; g.fillRect(x-radius,y-radius,radius*2,radius*2);
  }
  return tex(c,true);
}

export function barInteriors(surf:Surfaces,k:Kit,m:Finish,trim:Trim,lights:BathResult['lights']) {
  const b=k.IN;
  const r=rng(98047);
  const std=(p:T.MeshStandardMaterialParameters)=>new T.MeshStandardMaterial(p);
  const timber=std({map:m.barFront instanceof T.MeshStandardMaterial ? m.barFront.map : null,
    color:0xb08669,roughness:.5,emissive:0x211108});
  const caneMap=cane();
  const weave=std({map:caneMap,bumpMap:caneMap,bumpScale:.0015,roughness:.76,emissive:0x341e0d,side:T.DoubleSide});
  const linen=std({map:trim.towels.map,color:0x57524c,roughness:.9,emissive:0x101010});
  const gloss=surf.shine(std({vertexColors:true,roughness:.21,metalness:.18,envMapIntensity:.35,emissive:0x0e0a07}));
  const shell=std({vertexColors:true,roughness:.66,emissive:0x100c0a});
  const lamp=std({color:0xfff1de,emissive:0xffcf8a,emissiveIntensity:4.15});
  const bloom=new T.MeshBasicMaterial({map:gradient(true),blending:T.AdditiveBlending,transparent:true,
    opacity:.53,depthWrite:false,toneMapped:false,side:T.DoubleSide});
  const contact=new T.MeshBasicMaterial({map:gradient(false),transparent:true,opacity:.64,depthWrite:false});
  bloom.forceSinglePass=true;
  const poolMap=ceilingMap(false,3,1.5),boardMap=ceilingMap(true,2.4,.8);
  const aqua=std({map:poolMap,emissiveMap:poolMap,emissive:0xbff5f5,emissiveIntensity:.47,roughness:.78});
  const boards=std({map:boardMap,emissiveMap:boardMap,emissive:0xffd5aa,emissiveIntensity:.49,roughness:.73});
  const reflect=[m.barFront,m.slat,m.blossom,shell,timber,linen,gloss,lamp,boards];
  for(const mat of [shell,gloss,timber,linen,weave,lamp,bloom,contact,aqua,boards]) mat.userData.noWear=true;
  for(const mat of [lamp,bloom,aqua,boards]) mat.userData.fall=3;

  // Детали группируются по материалам и следуют за секцией БК при разрушении.
  function add(mat:T.Material,g:T.BufferGeometry,x:number,y:number,z:number,color?:number) {
    if(color!==undefined) k.paint(g,color);
    if(mat===timber) applyWorldUV(g,v(x,y,z),1.25);
    b.add(mat,g.translate(x,y,z),false,false);
  }
  const slab=(w:number,h:number,d:number,radius=0)=>radius
    ? new RoundedBoxGeometry(w,h,d,1,radius) : new T.BoxGeometry(w,h,d);
  function box(mat:T.Material,x:number,y:number,z:number,w:number,h:number,d:number,radius=0,color?:number) {
    add(mat,slab(w,h,d,radius),x,y,z,color);
  }
  function dot(mat:T.Material,x:number,y:number,z:number,rad:number,color?:number) {
    add(mat,new T.SphereGeometry(rad,9,6),x,y,z,color);
  }
  function shade(x:number,y:number,z:number,w:number,d:number,ang=0) {
    add(contact,new T.PlaneGeometry(w,d).rotateX(-PI/2).rotateY(ang),x,y+.004,z);
  }
  function rod(a:T.Vector3,c:T.Vector3,rad:number,mat:T.Material,color?:number) {
    const dir=c.clone().sub(a),center=a.clone().lerp(c,.5);
    const g=new T.CylinderGeometry(rad,rad,dir.length(),7);
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(v(0,1,0),dir.normalize()));
    add(mat,g,center.x,center.y,center.z,color);
  }
  function tube(points:T.Vector3[],rad:number,mat:T.Material,color?:number) {
    const g=new T.TubeGeometry(new T.CatmullRomCurve3(points),points.length*3,rad,7);
    add(mat,g,0,0,0,color);
  }
  function ceiling(poly:P2[],height:number,wood:boolean) {
    const step=wood ? .8 : 1.5;
    k.flat(wood?b:k.S,wood?boards:aqua,poly,height,false,wood?2.4:3);
    const xs=poly.map(p=>p[0]),zs=poly.map(p=>p[1]);
    for(let i=Math.floor(Math.min(...xs)/step);i*step<Math.max(...xs);i++) {
      for(let j=Math.floor(Math.min(...zs)/step);j*step<Math.max(...zs);j++) {
        const x=(i+.5)*step,z=(j+.5)*step;
        if(!pointInPoly(x,z,poly)) continue;
        const drop=wood ? .123 : .022;
        add(m.black,new T.CylinderGeometry(.046,.036,drop,9),x,height-drop/2,z);
        const y=height-drop-.012;
        if(wood) dot(lamp,x,y,z,.041);
        else add(lamp,new T.CylinderGeometry(.049,.049,.015,10),x,y,z);
        const size=wood ? .52 : .76;
        add(bloom,new T.PlaneGeometry(size,size).rotateX(PI/2),x,y-.025,z);
        if(wood) add(bloom,new T.PlaneGeometry(.51,.44).rotateY(PI/2),x,y,z);
      }
    }
  }

  function plant(x:number,z:number,height:number,base=floor,small=false) {
    const pot=small ? .084 : .243, foot=small ? .155 : .45;
    add(shell,new T.CylinderGeometry(pot,pot*.76,foot,16),x,base+foot/2,z,small?0x655846:0xe9dfca);
    add(m.black,new T.CylinderGeometry(pot*.93,pot*.93,.012,16),x,base+foot,z);
    shade(x,base,z,pot*3.4,pot*3.4);
    for(let i=0;i<(small?13:24);i++) {
      const a=i*2.399+r()*.36;
      const s=.45+.55*r(),d=height*(.085+r()*.16);
      const head=v(x+Math.cos(a)*d,base+foot+height*s*.82,z+Math.sin(a)*d);
      rod(v(x,base+foot*.86,z),head,small ? .002 : .006,trim.ivy,0x596331);
      const leaf=new T.PlaneGeometry(1,1,2,6),pos=leaf.attributes.position;
      for(let j=0;j<pos.count;j++) {
        const t=pos.getY(j)+.5,u=pos.getX(j);
        pos.setXYZ(j,.19*u*height*(.03+Math.sin(t*PI)**.56),height*(.46*t*(1.34*s-t)-.048*Math.abs(u)),height*.33*t);
      }
      leaf.computeVertexNormals();
      add(trim.ivy,leaf.rotateY(PI/2-a),head.x,head.y,head.z,[0x417941,0x32653d,0x668a48,0x284932,0x658442][i%5]);
    }
  }

  // Полки, стеклянные бутылки с плечиками, этикетками и колпачками.
  function shelf(x:number,z:number,width:number,ang:number,rows:number) {
    const put=(mat:T.Material,g:T.BufferGeometry,u:number,h:number,depth:number,tint?:number)=>
      add(mat,g.translate(u,h,depth).rotateY(ang),x,0,z,tint);
    put(timber,slab(width,rows*.45+.17,.065),0,1.17+rows*.225,0);
    for(const side of [-1,1]) put(m.black,slab(.043,rows*.45+.18,.29),side*(width/2-.02),1.17+rows*.225,.135);
    for(let i=0;i<=rows;i++) {
      const base=1.17+.45*i;
      put(m.black,slab(width,.04,.3),0,base-.02,.13);
      if(i) put(trim.diffuser,slab(width-.1,.012,.014),0,base-.05,.19);
      if(i===rows) break;
      for(let u=-width/2+.18;u<width/2-.1;u+=.142+r()*.045) {
        if(r()<.22) continue;
        const h=.235+r()*.114,rad=.032+r()*.018;
        const shape=[[.91,0],[1,.035],[1,.61],[.95,.68],[.5,.78],[.38,.83],[.38,1]];
        const glass=new T.LatheGeometry(shape.map(([a,b])=>new T.Vector2(rad*a,h*b)),10);
        put(gloss,glass,u,base,.136,[0x4a2714,0x1c4732,0x8e491a,0x1e2524,0x634124][Math.floor(r()*5)]);
        const col=[0xf1dfbc,0x1b1716,0xc0ad7a,0xb44924][Math.floor(r()*4)];
        put(shell,new T.CylinderGeometry(rad+.001,rad+.001,h*.34,10,1,true),u,base+h*.354,.136,col);
        put(gloss,new T.CylinderGeometry(rad+.002,rad+.002,h*.056,10,1,true),u,base+h*.39,.136,0x86552e);
        put(shell,new T.CylinderGeometry(rad*.45,rad*.45,.036,9),u,base+h,.136,r()<.5?0xcaaa65:0x262624);
      }
    }
  }

  // Стойка стоит со стороны колонны, с отступом от бортика и прохода.
  function jackets(x:number,z:number) {
    for(const side of [-.51,.51]) {
      const t=z+side;
      rod(v(x,floor,t),v(x,1.92,t),.021,m.steel);
      box(m.black,x,.069,t,.53,.065,.05);
      for(const h of [-.21,.21]) dot(m.black,x+h,.061,t,.039);
    }
    for(const y of [1.035,1.89]) rod(v(x,y,z-.535),v(x,y,z+.535),.022,m.steel);
    shade(x,floor,z,.95,1.43);
    for(let i=0;i<6;i++) {
      const y=i<3 ? .21 : 1.07, u=z+(i%3-1)*.319;
      const tint=[0xf75512,0xff6113,0xff6313,0x21775d,0x1d5595,0x21428c][i];
      const put=(mat:T.Material,g:T.BufferGeometry,a:number,h:number,d:number,col?:number)=>
        add(mat,g.translate(a,h,d).rotateY(1.48+.12*(i%3)).rotateZ(.06*Math.sin(i)),x,y,u,col);
      // Вешалка, окантовка пройм, пояс и пряжка.
      put(m.black,new T.TorusGeometry(.045,.009,5,12,PI*1.6),0,.815,0);
      put(shell,slab(.306,.51,.092,.04),0,.324,-.076,tint);
      put(shell,slab(.317,.155,.14,.045),0,.136,.04,tint);
      for(const side of [-1,1]) {
        put(shell,slab(.141,.344,.115,.05),side*.085,.279,.084,tint);
        put(shell,slab(.099,.276,.114,.044).rotateZ(side*.08),side*.098,.531,.067,tint);
        put(shell,slab(.083,.084,.205,.037),side*.092,.652,.006,tint);
        put(m.black,slab(.021,.337,.024),side*.016,.267,.145);
        put(shell,slab(.057,.041,.013),side*.092,.547,.128,0xdcdfc1);
      }
      put(m.black,slab(.25,.023,.023),0,.717,0);
      put(m.black,slab(.022,.11,.022),0,.765,0);
      for(const h of [.176,.34]){
        put(m.black,slab(.344,.033,.254,.014),0,h,.024);
        put(gloss,slab(.073,.057,.032,.011),.008,h,.155,0x303133);
      }
    }
    k.addCol(x-.23,x+.23,floor,1.91,z-.54,z+.54);
  }

  function pool(at:(x:number,z:number)=>P2,angle:number) {
    jackets(.43,4.91);
    const x=.14,z=3.78;
    shade(x,floor,z,1.03,.86);
    add(gloss,new T.TorusGeometry(.275,.138,12,24).rotateX(PI/2).scale(1.14,1,.92),x,.18,z,0xf5f2e7);
    tube([v(x+.28,.17,z),v(x+.36,.34,z),v(x+.29,.57,z),v(x+.32,.72,z),v(x+.42,.73,z)],.069,gloss,0xfff9f4);
    add(gloss,new T.SphereGeometry(.096,12,8).scale(1.3,1,.97),x+.42,.73,z,0xffffff);
    add(shell,new T.ConeGeometry(.053,.151,9).rotateZ(-PI*.59),x+.588,.697,z,0xf58822);
    for(const side of [-1,1]) {
      dot(m.black,x+.46,.753,z+side*.085,.015);
      add(gloss,new T.SphereGeometry(.09,10,7).scale(2.55,1.33,.81).rotateZ(-.32),x-.08,.31,z+side*.284,0xf9fafc);
    }
    const [sx,sz]=at(8.5,0);
    shelf(sx,sz,3.12,-PI/2-angle,3);
    for(const off of [-2.792,2.792]){
      const [dx,dz]=at(0,off);
      k.obox(b,trim.drain,dx,dz,11.98,.166,.178,.185,angle,{shadow:false,localUV:true,uv:.178});
    }
    // Металлический поручень у спуска, рядом с центральным проёмом в рейках.
    const path=[[-3.72,-3.15,.036],[-3.72,-3.15,.77],[-3.72,-2.98,.9],
      [-3.72,-2.66,.86],[-3.72,-1.69,.13],[-3.72,-1.61,-.3]].map(([u,w,y])=>{
        const [x,z]=at(u,w);return v(x,y,z);
      });
    tube(path,.029,m.steel);
    const [px,pz]=at(-3.72,-3.15);
    k.cyl(b,m.steel,.088,.035,px,floor,pz,16);
    for(const shift of [-4.25,.5,4.6]){
      const [lx,lz]=at(shift,-.23);
      lights.push([lx,2.49,lz,0x90f4ef,9.3,5.45]);
    }
    lights.push([1.51,3.23,5.46,0xffdeb4,13,5.6]);
  }

  function corridor(a:P2,q:P2) {
    runnerStrip(k,trim.runner,a,q,floor,1.14);
    for(let i=0;i<3;i++) {
      const x=4.2-i*4.77,z=4.19-i*2.08;
      lights.push([x,3.09,z,0xffd498,13.4,5.9]);
    }
  }

  function chair(x:number,z:number,ang:number) {
    const place=(u:number,h:number,d:number)=>v(u,h,d).applyAxisAngle(v(0,1,0),ang).add(v(x,floor,z));
    const local=(mat:T.Material,g:T.BufferGeometry,h:number,d=0)=>
      add(mat,g.translate(0,h+floor,d).rotateY(ang),x,0,z);
    local(timber,slab(.475,.047,.455,.021),.418);
    local(linen,slab(.442,.058,.422,.029),.464);
    local(weave,new T.PlaneGeometry(.428,.225,8,2).rotateX(-.13),.735,-.233);
    for(const side of [-1,1]){
      const rail=(a:T.Vector3,b:T.Vector3,w=.032)=>k.beam(k.IN,timber,a,b,w,w);
      rail(place(side*.206,0,.232),place(side*.217,.626,.132),.039);
      rail(place(side*.214,0,-.268),place(side*.209,.446,-.17),.041);
      rail(place(side*.214,.4,-.17),place(side*.213,.87,-.247),.034);
      rail(place(side*.216,.628,-.238),place(side*.216,.628,.217),.043);
    }
    local(timber,slab(.486,.04,.05,.01),.855,-.25);
    local(timber,slab(.454,.031,.042),.623,-.213);
    shade(x,floor,z,.82,.87,ang);
  }

  function table(x:number,z:number,index:number) {
    const top=floor+.77;
    k.cyl(b,m.black,.266,.032,x,floor,z,24);
    k.cyl(b,m.black,.046,.73,x,floor+.01,z,14);
    k.cyl(b,m.black,.31,.045,x,top-.084,z,18);
    add(timber,new T.CylinderGeometry(.427,.421,.047,36),x,top-.0235,z);
    k.addCol(x-.42,x+.42,floor,top,z-.42,z+.42);
    shade(x,floor,z,1.47,1.47);
    const dx=x+.075;
    box(m.black,dx,top+.085,z,.115,.17,.115,.01);
    for(let i=0;i<4;i++) {
      const a=i*PI/2;
      add(shell,new T.PlaneGeometry(.088,.114).rotateY(a),dx+Math.sin(a)*.058,top+.084,z+Math.cos(a)*.058,0xf5e7cc);
    }
    shade(dx,top,z,.316,.242);
    if(index===1) plant(x-.15,z,.177,top,true);
    else {
      add(gloss,new T.CylinderGeometry(.046,.032,.107,12),x-.09,top+.053,z-.04,0xf2eee6);
      k.cyl(b,m.black,.039,.005,x-.09,top+.106,z-.04,14);
    }
    for(const a of [.6,2.7,4.6]) {
      const px=x+Math.cos(a)*.72,pz=z+Math.sin(a)*.72;
      chair(px,pz,Math.atan2(x-px,z-pz));
    }
  }

  function lounge(zf:(x:number)=>number,height:number) {
    // Полоса вдоль фасада закрывает щель между потолком и стеной над окнами.
    const poly:P2[]=[[8.7,9.05],[16.2,9.05],[16.2,zf(16.2)+.23],[8.7,zf(8.7)+.23]];
    ceiling(poly,height,true);
    box(m.darkPanel,16.21,3.13,13.89,.054,1.04,1.55);
    for(const x of [10.22,12.79,15.15]) {
      for(const z of [10.33,12.93]) lights.push([x,2.82,z,0xffd5aa,6.65,4.52]);
    }
    lights.push([9.39,2.44,11.38,0xffc079,3.8,2.6]);
    shelf(8.746,11.29,3.8,PI/2,3);
    k.plane(b,m.blossom,3.72,.69,8.883,3.02,11.28,'e');
    box(timber,8.845,2.66,11.29,.35,.066,3.92);
    box(timber,8.845,3.415,11.29,.35,.08,3.92);
    // Профиль столешницы, бронзовый плинтус и тёплая лента под свесом.
    box(gloss,9.95,1.128,11.5,.922,.076,3.64,.019,0x302a26);
    box(gloss,10.31,.119,11.5,.034,.17,3.43,0,0x312c29);
    for(let i=0;i<34;i++) box(timber,10.311,.647,9.85+i*.1,.024,.878,.088);
    box(trim.diffuser,10.34,1.085,11.5,.014,.012,3.41);
    rod(v(10.47,.226,9.91),v(10.47,.226,13.09),.02,gloss,0xae8751);
    for(const z of [9.91,11.5,13.09]) rod(v(10.3,.226,z),v(10.47,.226,z),.02,gloss,0xae8751);
    shade(9.98,floor,11.5,1.66,5.05);
    for(const z of [10.3,11.4,12.5]){
      const x=10.82;
      add(linen,new T.CylinderGeometry(.191,.197,.064,20),x,.805,z);
      add(m.black,new T.TorusGeometry(.181,.012,5,20).rotateX(PI/2),x,.303,z);
      for(const u of [-1,1]) for(const w of [-1,1]){
        rod(v(x+.161*u,floor,z+.161*w),v(x+.088*u,.784,z+.088*w),.023,timber);
      }
      shade(x,floor,z,.72,.72);
    }
    // Кофемашина, поддон и чашки.
    box(gloss,9.823,1.564,12.12,.39,.193,.79,.028,0x434044);
    box(gloss,9.823,1.205,12.12,.407,.071,.79,.018,0x252326);
    box(gloss,9.679,1.369,12.12,.09,.289,.79,.012,0x323234);
    for(const z of [11.92,12.12,12.32]) {
      k.cyl(b,m.steel,.036,.067,9.93,1.41,z,12);
      add(shell,new T.CylinderGeometry(.055,.041,.096,14),9.935,1.29,z,0xf1eddd);
      dot(trim.diffuser,10.022,1.57,z,.013);
    }
    box(gloss,9.94,1.355,10.38,.074,.29,.48,.012,0x161b1f);
    box(m.black,9.94,1.182,10.38,.182,.033,.31);
    rod(v(9.94,1.18,10.38),v(9.94,1.32,10.38),.026,m.black);
    plant(10.05,12.95,.33,1.166,true);
    for(const z of [10.91,11.07,11.23]){
      add(gloss,new T.CylinderGeometry(.052,.04,.162,12),10.02,1.249,z,0x988575);
    }
    table(12.6,11.2,0);
    table(14.8,11.2,1);
    table(12.8,13.1,2);
    const back=zf(15.6)-.04;
    box(m.black,13.4,.202,back-.32,4.4,.34,.63,.039);
    for(let i=0;i<6;i++) {
      const x=11.567+i*.733;
      box(linen,x,.414,back-.354,.725,.169,.68,.052);
      add(linen,slab(.725,.55,.171,.053).rotateX(.1),x,.76,back-.116);
    }
    k.addCol(11.2,15.6,floor,.925,back-.68,back);
    shade(13.4,floor,back-.34,5.12,1.34);
    for(const x of [11.31,13.41,15.48]) {
      const z=zf(x)-.098;
      add(timber,slab(1.03,.064,.26).rotateY(.134),x,1.41,z);
      plant(x,z,.248,1.442,true);
    }
    plant(9.44,14.01,1.19);
    plant(15.66,9.66,1.04);
  }

  return { reflect, ceiling, plant, corridor, pool, lounge };
}
