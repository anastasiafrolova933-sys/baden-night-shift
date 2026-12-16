import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { Batch, InteriorMaterials } from './Interior';
import type { AABB } from './Level';
import { canvas, rng, tex } from './CanvasTexture';

export function counterStone() {
  const [c,g] = canvas(512,512), r = rng(927);
  g.fillStyle = '#aaa194';
  g.fillRect(0,0,512,512);
  for (let i=0;i<19000;i++) {
    g.fillStyle = i%2 ? 'rgba(255,244,218,.15)' : 'rgba(45,34,21,.11)';
    const radius = r()**5 * 2 + .75;
    g.fillRect(r()*512,r()*512,radius,radius);
  }
  const t = tex(c,true);
  return new T.MeshStandardMaterial({map:t,bumpMap:t,bumpScale:.0018,roughness:.48});
}

// Свет от ленты сильнее в глубине ниши под каждой полкой. Рифление
// и затенение углов запекаются один раз и переиспользуются во всех секциях.
function niche() {
  const [c,g] = canvas(512,512);
  const light = g.createLinearGradient(0,0,0,512);
  for (const [stop,tint] of [[0,'#fffae5'],[.075,'#ffe2ac'],[.56,'#e1ae78'],[1,'#8b6749']] as const)
    light.addColorStop(stop,tint);
  g.fillStyle=light;
  g.fillRect(0,0,512,512);
  for (let x=0;x<512;x+=12) {
    g.fillStyle='rgba(53,26,10,.17)';
    g.fillRect(x,0,3,512);
    g.fillStyle='rgba(255,255,255,.2)';
    g.fillRect(x+4,0,3,512);
  }
  const shade=g.createLinearGradient(0,0,512,0);
  for(const [x,a] of [[0,.46],[.14,0],[.86,0],[1,.46]]) shade.addColorStop(x,'rgba(63,31,9,'+a+')');
  g.fillStyle=shade;
  g.fillRect(0,0,512,512);
  const map=tex(c);
  return new T.MeshStandardMaterial({map,emissiveMap:map,emissive:0xffe6c6,emissiveIntensity:.86,roughness:.63});
}

function brushedSteel() {
  const [c,g]=canvas(128,512),r=rng(881);
  const reflected=g.createLinearGradient(0,0,0,512);
  for(const [y,v] of [[0,236],[.09,190],[.34,135],[.55,207],[.65,226],[.93,146],[1,89]])
    reflected.addColorStop(y,'rgb('+[v,v+2,v+5].join(',')+')');
  g.fillStyle=reflected;
  g.fillRect(0,0,128,512);
  for(let i=0;i<512;i++) {
    g.fillStyle='rgba(32,34,36,'+(.105*r())+')';
    g.fillRect(0,i,128,1);
  }
  const map=tex(c);
  const steel=new T.MeshStandardMaterial({map, roughness:.26,metalness:.73,emissiveMap:map,
    emissive:0x56514e,envMapIntensity:1.26});
  steel.userData.hit='metal';
  return steel;
}

function fabric() {
  const [c,g]=canvas(256,256), r=rng(302);
  for(let x=0;x<256;x++) {
    const v=Math.floor(47+6*Math.cos(x*.17)+6*r());
    g.fillStyle='rgb('+[v,v+2,v+4].join(',')+')';
    g.fillRect(x,0,1,256);
  }
  g.fillStyle='#ded0ac';
  g.textAlign='center';
  g.font='bold 11px Arial';
  g.fillText('БАДЕН',178,73);
  g.fillRect(166,76,24,1);
  return new T.MeshStandardMaterial({map:tex(c),side:T.DoubleSide,roughness:.91});
}

// Лицевая сторона футболки обращена к турникетам (−X), низ свободно свисает.
function shirtGeometry(x:number, neck:number, z:number) {
  const g=new T.PlaneGeometry(1,1,28,22), p=g.attributes.position;
  for(let i=0;i<p.count;i++) {
    const u=p.getX(i)*2, v=.5-p.getY(i), a=Math.abs(u);
    const shoulder=T.MathUtils.smoothstep(v,.25,.32);
    const w=.335-.115*shoulder+.016*v;
    const seam=.079*Math.exp(-a*a*13)+.12*a*a;
    const hem=.012*Math.sin(7*u)*v**3;
    const fold=.015*Math.sin(14*u+1.6*v)+.008*Math.cos(21*u-3*v);
    p.setXYZ(i,x+fold-.023*v*v,neck-.81*v-seam*(1-v)+hem,z+w*u);
  }
  g.computeVertexNormals();
  return g;
}

// Все этикетки, полосы на полотенцах и нашивки занимают один атлас.
function shopDetails() {
  const [canvasMap,g]=canvas(1024,1024), r=rng(616);
  const palette=['#eee8d7','#1f4843','#9e4c2b','#22323d','#963a45','#086f7b','#efe5d6','#32383b'];
  const names=['СОСНА','МЯТА','МЁД','СОЛЬ','РОЗА','МОРЕ','ЛЁН','КЕДР'];
  for (let i=0;i<8;i++) {
    const x=(i%4)*256, y=Math.floor(i/4)*256;
    g.save();
    g.translate(x,y);
    const ink=(i===0||i===6)?'#2a3333':'#fff7dd';
    g.fillStyle=palette[i];g.fillRect(0,0,256,256);
    g.strokeStyle=ink;
    g.lineWidth=3;
    g.strokeRect(14,14,228,228);
    g.fillStyle=ink;
    g.textAlign='center';
    g.font='bold 22px Arial';g.fillText('Б А Д Е Н',128,51);
    for(let k=0;k<3;k++) {
      g.beginPath();
      g.moveTo(61,87+k*13);
      g.bezierCurveTo(102,58+k*13,149,116+k*13,195,87+k*13);
      g.stroke();
    }
    g.font='bold 38px Arial';g.fillText(names[i],128,178);
    g.fillRect(85,204,86,3);
    g.restore();
    g.save();
    g.translate(x,512+y);
    g.fillStyle=palette[i];g.fillRect(0,0,256,256);
    for(let p=0;p<256;p+=3) {
      g.fillStyle='rgba(255,244,218,'+(.03+r()*.09)+')';g.fillRect(p,0,1,256);
      g.fillStyle='rgba(0,0,0,'+(.04+r()*.09)+')';g.fillRect(0,p,256,1);
    }
    g.globalAlpha=.6;g.fillStyle=ink;
    for(const k of [25,31,42,211,221,228]) g.fillRect(k,0,k%2 ? 3 : 1,256);
    g.restore();
  }
  const mat=new T.MeshStandardMaterial({map:tex(canvasMap),roughness:.72});
  return (geo:T.BufferGeometry, id:number)=>{
    const uv=geo.attributes.uv;
    for(let k=0;k<uv.count;k++) uv.setXY(k,
      ((id%4)+.02+.96*uv.getX(k))*.25,
      1-(Math.floor(id/4)+.98-.96*uv.getY(k))*.25);
    return {mat,geo};
  };
}

function contactShade() {
  const [c,g]=canvas(128,128);
  // Мягкая тень по всему контуру основания, с плавным спадом во все стороны.
  for(let i=0;i<20;i++) {
    g.fillStyle='rgba(25,15,12,'+(.008+i*.004)+')';
    g.fillRect(i,i,128-2*i,128-2*i);
  }
  return new T.MeshBasicMaterial({map:tex(c),transparent:true,depthWrite:false});
}

export function buildReception(batch:Batch, m:InteriorMaterials, obstacles:AABB[], floor:number) {
  const lining=niche(), alloy=brushedSteel(), cloth=fabric(), shade=contactShade();
  const put=(mat:T.Material,g:T.BufferGeometry,solid=false)=>batch.add(mat,g,solid,false);
  const box=(mat:T.Material,x:number,y:number,z:number,w:number,h:number,d:number,r=0,solid=false)=>{
    const g=r ? new RoundedBoxGeometry(w,h,d,1,r) : new T.BoxGeometry(w,h,d);
    put(mat,g.translate(x,floor+y,z),solid);
  };
  const detail=shopDetails(), scatter=rng(726);
  const label=(index:number,x:number,y:number,z:number,w:number,h:number)=>{
    const {mat,geo}=detail(new T.PlaneGeometry(w,h),index);
    put(mat,geo.rotateY(-Math.PI/2).translate(x,floor+y,z));
  };
  const tube=(mat:T.Material,a:number[],b:number[],radius:number)=>{
    const from=new T.Vector3(...a), to=new T.Vector3(...b);
    const g=new T.CylinderGeometry(radius,radius,from.distanceTo(to),10);
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),to.clone().sub(from).normalize()));
    put(mat,g.translate((a[0]+b[0])/2,floor+(a[1]+b[1])/2,(a[2]+b[2])/2));
  };
  const shadow=(x:number,z:number,w:number,d:number)=>{
    put(shade,new T.PlaneGeometry(w+.34,d+.32).rotateX(-Math.PI/2)
      .translate(x,floor+.005,z));
  };

  // У обоих шкафов одна глубина и общая линия стыка. Задние панели
  // касаются той же дубовой стены x=2.5, что и киоски с обратной стороны.
  const back=2.5, front=2, join=-32.2, width=2.4, height=2.60;
  const x=front+.205;
  for (let unit=0;unit<2;unit++) {
    const start=join+(unit-1)*width, center=start+width/2;
    obstacles.push({minX:front,maxX:back,minZ:start,maxZ:start+width,minY:floor,maxY:floor+height});
    box(m.black,2.29,.049,center,.42,.098,width-.008);
    box(m.white,2.25,.126,center,.50,.056,width,0,true);
    box(m.white,2.25,height-.033,center,.50,.066,width,0,true);
    for(const z of [start+.023,start+.8,start+1.6,start+width-.023])
      box(m.white,2.25,1.343,z,.5,2.382,.046,0,true);
    for(let k=0;k<3;k++) {
      const col=unit*3+k, z=start+.4+k*.8, hanging=col===0||col===5;
      const levels=hanging ? [.154] : [.154,.584,1.01,1.43,1.84,2.22];
      for(let i=0;i<levels.length;i++) {
        const y=levels[i], top=(levels[i+1] ?? height-.038)-.028, gap=top-y;
        const span=k===1 ? .754 : .731;
        const mid=z+(1-k)*.0115;
        box(lining,back-.019,y+gap/2,mid,.038,gap,span);
        if(i) box(m.white,2.255,y-.014,mid,.47,.028,span,0,true);
        box(m.glow,2.204,top-.009,mid,.026,.015,span-.032);
        box(alloy,2.045,y-.014,mid,.055,.022,.145);
        box(m.prodWhite,2.015,y-.014,mid,.006,.019,.125);
        if(hanging) {
          const rail=2.19;
          tube(alloy,[2.055,rail,z],[2.46,rail,z],.014);
          tube(alloy,[2.055,rail,z],[2.055,top,z],.012);
          for(let j=0;j<4;j++) {
            const cx=2.095+.085*j;
            put(alloy,new T.TorusGeometry(.04,.005,5,14).rotateY(Math.PI/2)
              .translate(cx,floor+rail-.029,z));
            for(const sign of [-1,1]) tube(m.black,[cx,rail-.063,z],[cx,rail-.18,z+sign*.25],.012);
            put(j===0 ? cloth : j===2 ? m.prodWhite : m.prodBlack,shirtGeometry(cx,floor+rail-.075,z));
          }
          continue;
        }
        const type=[[0,0,3,4,1,1],[3,2,1,3,3,1],[4,2,3,0,1,1],[0,2,4,3,3,1]][col-1][i];
        // На верхних полках шапки, на средних уходовая косметика и коробки.
        const hue=(i*3+col)%8;
        put(shade,new T.PlaneGeometry(.403,span-.018).rotateX(-Math.PI/2).translate(x+.022,floor+y+.001,mid));
        if(type===0) {
          for(const dz of [-.157,.157]) for(let j=0;j<3;j++) {
            const id=8+((j+(dz<0?col:5)+i*2)%8);
            const cx=x+.014*(scatter()-.5), cz=z+dz+(scatter()-.5)*.021;
            const towel=new RoundedBoxGeometry(.29,.084,.257,2,.034);
            const {mat,geo}=detail(towel,id);
            const yaw=(scatter()-.5)*.113;
            put(mat,geo.rotateY(yaw).translate(cx,floor+y+.042+j*.084,cz));
            const rim=detail(new RoundedBoxGeometry(.012,.021,.22,1,.005),id);
            put(mat,rim.geo.translate(-.144,0,0).rotateY(yaw).translate(cx,floor+y+.045+j*.084,cz));
          }
        } else if(type===1) {
          for(const cz of [z-.164,z+.164]) {
            const hat=new T.LatheGeometry([[.151,0],[.152,.032],[.139,.038],[.115,.133],
              [.095,.175],[.069,.202],[.03,.218],[0,.221]].map(([a,b])=>new T.Vector2(a,b)),18);
            put(m.prodBlack,hat.translate(x,floor+y,cz));
            put(m.prodBlack,new T.TorusGeometry(.024,.006,5,10).rotateY(-Math.PI/2)
              .translate(x,floor+y+.228,cz));
            box(m.prodOrange,x-.131,y+.09,cz,.009,.041,.061,.003);
            label(6,x-.136,y+.09,cz,.047,.035);
            for (const sign of [-1,1]) {
              tube(m.coat2,[x-.098,y+.019,cz+sign*.116],[x-.083,y+.144,cz+sign*.078],.0025);
              tube(m.coat2,[x-.083,y+.144,cz+sign*.078],[x-.019,y+.217,cz+sign*.019],.0025);
            }
          }
        } else if(type===2) {
          for(let j=0;j<6;j++) {
            const cz=z+(j-2.5)*.103, h=.151+(j%3)*.035;
            const mat=[m.prodOrange,m.prodWhite,m.prodBlack][Math.floor(j/2)];
            box(mat,x,y+h/2,cz,.136,h,.098,.005);
            label((hue+Math.floor(j/2))%8,x-.0685,y+h*.61,cz,.078,.079);
            box(alloy,x-.0685,y+h*.16,cz,.001,.004,.064);
          }
        } else {
          for(let j=-2;j<=2;j++) {
            const cz=z+j*.133+(scatter()-.5)*.013, cx=x+(scatter()-.5)*.042;
            const set=(j<0?0:1), pump=type===4 || j===-2;
            const mat=[m.prodWhite,m.prodOrange,m.prodBlack][(set+col+i)%3];
            const h=Math.min(gap-.085,.133+.031*((set+i+col)%3));
            const bottle=new T.LatheGeometry([[.001,0],[.043,0],[.048,.008],[.048,h-.023],
              [.042,h-.009],[.025,h],[.024,h+.015]].map(([a,b])=>new T.Vector2(a,b)),16);
            put(mat,bottle.translate(cx,floor+y,cz));
            const paper=detail(new T.CylinderGeometry(.0487,.0487,h*.46,10,1,true,-Math.PI/2-1.09,2.18),
              (hue+set)%8);
            put(paper.mat,paper.geo.translate(cx,floor+y+h*.47,cz));
            tube(m.prodBlack,[cx,y+h,cz],[cx,y+h+.031,cz],.027);
            if(pump) {
              tube(alloy,[cx,y+h+.03,cz],[cx,y+h+.058,cz],.011);
              box(m.prodBlack,cx-.005,y+h+.062,cz+.014,.032,.011,.064,.004);
            }
          }
        }
      }
    }
  }
  shadow(2.28,join,.44,2*width);
  box(alloy,1.999,1.343,join,.007,2.38,.009);


  // Стойки турникетов и терминалы у кассы. Поручни не меняют ширину проходов.
  const [screen,g]=canvas(192,256);
  g.fillStyle='#13222d'; g.fillRect(0,0,192,256);
  g.strokeStyle='#75dfc5'; g.lineWidth=7;
  for(let j=0;j<3;j++) {
    g.beginPath(); g.arc(96,122,24+20*j,-2.36,-.78); g.stroke();
  }
  g.fillStyle='#f9ffff'; g.font='bold 20px Arial'; g.textAlign='center';
  g.fillText('ПРИЛОЖИТЕ',96,176);
  g.fillText('БРАСЛЕТ',96,206);
  const map=tex(screen);
  const reader=new T.MeshStandardMaterial({map,emissiveMap:map,emissive:0xffffff,emissiveIntensity:.71,roughness:.18});
  for (const z0 of [-30.7,-32.8]) {
    const z=z0+.15;
    obstacles.push({minX:-1,maxX:-.1,minY:floor,maxY:floor+1,minZ:z0,maxZ:z0+.3});
    box(m.black,-.55,.055,z,.82,.11,.25,.018);
    box(alloy,-.55,.538,z,.9,.888,.30,.055,true);
    box(m.black,-.55,.967,z,.88,.015,.296,.006);
    box(alloy,-.55,.997,z,.91,.056,.31,.024,true);
    box(m.black,-.75,1.036,z,.334,.043,.228,.018);
    put(reader,new T.PlaneGeometry(.196,.298).rotateX(-Math.PI/2).rotateY(-Math.PI/2)
      .translate(-.75,floor+1.059,z));
    box(m.belt,-.999,.828,z,.014,.078,.164,.004);
    box(m.lens,-1.007,.828,z,.005,.014,.098);
    tube(alloy,[-.55,.8,z0+.293],[-.55,.8,z0+.405],.096);
    for(let arm=0;arm<3;arm++) {
      const a=arm*Math.PI*2/3;
      const end=[-.55+Math.sin(a)*.476,.8-(1-Math.cos(a))*.321,z0+.405+.49*(1+Math.cos(a))*.5];
      tube(alloy,[-.55,.80,z0+.395],end,.024);
    }
    shadow(-.55,z,.85,.29);
  }
  for(const z of [-33.41,-34.58,-28.3]) {
    const cx=z>-30 ? -.82 : -.87;
    box(m.black,cx,1.113,z,.222,.026,.29,.012);
    tube(alloy,[cx,1.12,z],[cx,1.38,z],.024);
    box(m.black,cx-.053,1.394,z,.044,.309,.22,.014);
    put(reader,new T.PlaneGeometry(.198,.276).rotateY(-Math.PI/2)
      .translate(cx-.076,floor+1.394,z));
    box(m.black,cx-.176,1.13,z,.131,.06,.12,.012);
    box(m.lens,cx-.176,1.161,z,.022,.004,.046);
  }
  for (const [front,z,w] of [[-1.4,-34.05,2.50],[-1.3,-27.925,1.35]]) {
    box(m.black,front-.002,.046,z,.01,.088,w-.012);
    box(alloy,front-.005,1.023,z,.014,.023,w-.012);
    shadow((front-.15)*.5,z,-.15-front,w);
  }
}
