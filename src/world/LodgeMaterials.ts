import * as T from 'three';

type Pen = CanvasRenderingContext2D;
function textile(width: number, height: number, draw: (ctx: Pen, rng: () => number) => void) {
  const c=document.createElement('canvas');
  c.width=width; c.height=height;
  let state=73;
  const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
  draw(c.getContext('2d')!,rand);
  const t=new T.CanvasTexture(c);
  t.colorSpace=T.SRGBColorSpace;
  t.anisotropy=8;
  return t;
}

function glow(c:Pen,x:number,y:number,w:number,h:number,center:string,edge:string) {
  c.save();
  c.translate(x,y);
  c.scale(w,h);
  const g=c.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0,center);
  g.addColorStop(1,edge);
  c.fillStyle=g;
  c.fillRect(-1,-1,2,2);
  c.restore();
}

// Longitudinal grain, seams between boards, pools of warm light at the two sconces.
export function walnut(floor=false) {
  return textile(1024,512,(c,rng)=>{
    c.fillStyle='#422414';
    c.fillRect(0,0,1024,512);
    const step=floor?40:23;
    for(let i=0;i<1024;i+=step) {
      const l=28+13*rng();
      c.fillStyle='hsl('+(19+8*rng())+',38%,'+l+'%)';
      c.fillRect(i+1,0,step-1,512);
      c.fillStyle='rgba(255,215,156,.21)';
      c.fillRect(i+1,0,1,512);
      for(let j=0;j<step*2.7;j++) {
        const x=i+2+rng()*(step-4),y=rng()*600-90;
        c.strokeStyle=rng()>.58?'rgba(255,211,162,.15)':'rgba(34,12,8,.21)';
        c.lineWidth=rng()*1.25+.35;
        c.beginPath(); c.moveTo(x,y);
        c.bezierCurveTo(x+2,y+26,x-2,y+48,x,y+rng()*190); c.stroke();
      }
      if(floor) {
        const offset=rng()*212;
        for(let y=offset;y<512;y+=214){
          c.fillStyle='#41291f'; c.fillRect(i,y,step,1);
        }
      }
    }
    const vignette=c.createLinearGradient(0,0,0,512);
    for(const [y,a] of [[0,.78],[.1,.23],[.5,.04],[.87,.29],[1,.81]])
      vignette.addColorStop(y,'rgba(22,12,9,'+a+')');
    c.fillStyle=vignette;c.fillRect(0,0,1024,512);
    if(floor) {
      glow(c,512,447,473,91,'rgba(255,229,199,.36)','rgba(255,229,199,0)');
      for(const x of [214,433,663,840])
        glow(c,x,56,208,75,'rgba(17,9,6,.83)','rgba(17,9,6,0)');
    } else {
      for(const x of [128,896]) {
        glow(c,x,152,189,292,'rgba(255,176,77,.61)','rgba(255,169,66,0)');
        glow(c,x,153,67,140,'rgba(255,237,183,.8)','rgba(255,206,149,0)');
      }
    }
  });
}

export function loom(rug=false) {
  const t=textile(512,512,(c,rng)=>{
    c.fillStyle=rug?'#b9885b':'#e5e0d9'; c.fillRect(0,0,512,512);
    if(rug) {
      c.lineJoin='round';
      c.strokeStyle='#233d3b'; c.lineWidth=12;
      c.strokeRect(9,9,494,494);
      c.strokeRect(29,29,454,454);
      for(let row=0;row<5;row++) for(let col=0;col<9;col++) {
        const x=64+col*48,y=64+row*96;
        for(let i=0;i<3;i++) {
          const s=22-i*7;
          c.fillStyle=['#354b46','#eac695','#743e32'][i];
          c.beginPath(); c.moveTo(x-s,y);c.lineTo(x,y-1.42*s);
          c.lineTo(x+s,y);c.lineTo(x,y+1.42*s);c.fill();
        }
      }
    }
    for(let i=0;i<512;i+=2) {
      c.fillStyle='rgba(52,36,22,'+(.03+rng()*.19)+')'; c.fillRect(i,0,1,512);
      c.fillStyle='rgba(255,248,213,'+(.05+rng()*.18)+')'; c.fillRect(0,i,512,.9);
    }
    for(let i=0;i<14000;i++){
      c.fillStyle=rng()<.5?'rgba(32,22,18,.17)':'rgba(255,249,223,.22)';
      c.fillRect(rng()*512,rng()*512,1,1+rng()*3);
    }
    if(!rug){
      const shade=c.createLinearGradient(0,0,0,512);
      for(const [y,alpha] of [[0,.5],[.08,.04],[.28,0],[.76,.12],[.92,.23],[1,.68]])
        shade.addColorStop(y,'rgba(39,20,16,'+alpha+')');
      c.fillStyle=shade;c.fillRect(0,0,512,512);
      for(const x of [0,512]) glow(c,x,260,51,394,'rgba(41,26,10,.53)','rgba(41,26,10,0)');
      for(const a of [5,13]){
        c.lineWidth=a===5?6:2;c.strokeStyle=a===5?'#967f68':'#ffedd4';c.strokeRect(a,a,512-a*2,512-a*2);
      }
    }
  });
  return t;
}

// Original print for the lounge, a winter dawn over the Ural hills.
export function hills() {
  return textile(768,392,(c,rand)=>{
    const g=c.createLinearGradient(0,0,0,388);
    g.addColorStop(0,'#1c374d');g.addColorStop(.42,'#df9f77');g.addColorStop(.7,'#f8e0b0');
    g.addColorStop(1,'#699696'); c.fillStyle=g;c.fillRect(0,0,768,392);
    c.fillStyle='#ffe2a9'; c.beginPath();c.arc(528,139,68,0,Math.PI*2);c.fill();
    for(let j=0;j<4;j++) {
      const ridge=(x:number)=>153+36*j+Math.cos(x*.012+j*4)*32+Math.cos(x*.023+j)*9+Math.cos(x*.033+j*7)*4;
      c.fillStyle=['#a88278','#776772','#445563','#203840'][j];
      c.beginPath(); c.moveTo(0,392);
      for(let i=0;i<=768;i+=2)c.lineTo(i,ridge(i)+rand()*3);
      c.lineTo(768,392);c.fill();
      if(j>=2) for(let x=0;x<768;x+=4) {
        const h=7+rand()*22; const y=ridge(x);
        c.beginPath(); c.moveTo(x-6,y+5);c.lineTo(x,y-h);c.lineTo(x+6,y+5);c.fill();
      }
    }
    c.fillStyle='#769698';c.fillRect(0,282,768,110);
    for(let i=0;i<420;i++){
      const x=rand()*768;
      c.fillStyle=Math.abs(x-518)<53?'#e1bd89':'#526e77';
      c.fillRect(x,285+rand()*104,rand()*44,rand()*1.8);
    }
    c.fillStyle='#162b32';
    for(let i=0;i<90;i++) {
      const x=rand()*768, y=392-52*Math.cos(x*.006+5.9),h=(.26+rand())*(18+146*Math.pow(Math.abs(x-392)/392,3));
      c.fillRect(x-2,y-h,4,h+60);
      for(let k=0;k<8;k++){
        c.beginPath();c.moveTo(x,y-h+h*k*.09);c.lineTo(x-h*(k+5)*.012,y-h+h*(k+3)*.09);
        c.lineTo(x+h*(k+6)*.012,y-h+h*(k+2.9)*.09);c.fill();
      }
    }
    for(let i=0;i<2200;i++){ c.fillStyle='rgba(255,250,230,.32)'; c.fillRect(rand()*768,rand()*392,rand()*2.2,1.3); }
  });
}
