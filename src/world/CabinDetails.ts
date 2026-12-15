import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { hills, loom, walnut } from './LodgeMaterials';
import type { Surfaces } from './Surfaces';

type Place = (m: THREE.Material, u: number, y: number, v: number, w: number, h: number, d: number) => void;

// Матовая стена ниши. Мягкое освещение запечено в общей текстуре, мебель стоит перед ней.
type Emit = (m: THREE.Material, g: THREE.BufferGeometry) => void;

function lit(map: THREE.Texture, tint: number, strength: number) {
  const m = new THREE.MeshStandardMaterial({
    map, color:tint, emissiveMap:map, emissive:tint, emissiveIntensity:strength, roughness:.84
  });
  m.userData.panelUV=true;
  return m;
}

export class CabinDetails {
  readonly floor=lit(walnut(true),0xffecdf,.36);
  readonly lining=this.s.material('larch',0xffd5aa).clone();
  private back=lit(walnut(),0xffe6ce,.74);
  private cloth=loom();
  private linen=lit(this.cloth,0xe3c2a1,.42);
  private spruce=lit(this.cloth,0x46716a,.36);
  private amber=lit(this.cloth,0xe49750,.54);
  private rug=lit(loom(true),0xffefe3,.34);
  private print=lit(hills(),0xffefda,.81);
  private brass=new THREE.MeshStandardMaterial({color:0xc49158,emissive:0x68411c,metalness:.7,roughness:.31});
  private frame=new THREE.MeshStandardMaterial({color:0x26262a,metalness:.36,roughness:.39});
  private lamp=new THREE.MeshBasicMaterial({color:0xffe8b3});
  private beam=this.s.material('larch',0xffe1b4).clone();
  private glass=this.s.cabinGlass(false);
  private ceramic = new THREE.MeshStandardMaterial({color:0xd9e1d3,emissive:0x79695c,roughness:.25});
  private bindings=this.spruce.clone();

  constructor(private s: Surfaces) {
    this.s.shine(this.back);
    this.s.shine(this.brass);
    this.floor.userData.hit='wood';
    for (const m of [this.lining,this.beam]) {
      m.emissiveMap=m.map;
      m.emissive.setHex(0xffc393);
      m.emissiveIntensity=m===this.beam?.44:.25;
    }
    for (const m of [this.linen,this.spruce,this.amber,this.rug]) {
      m.bumpMap=m.map;
      m.bumpScale=.0016;
    }
    this.lamp.userData.fall=1;
    for(const m of [this.beam,this.frame,this.brass,this.ceramic,this.bindings]) m.userData.fall=2;
  }

  lounge(place: Place, id: number, center: number, z: number, base: number, width: number, height: number, depth: number, emit: Emit) {
    const side = id % 2 ? 1 : -1;
    const b: Place = (m, u, y, v, w, h, d) => place(m, center + u * side, base + y, z + v - (v < -.7 ? depth : 0), w, h, d);
    const pitch = width / 5;
    const backdropZ = -1.5;
    b(this.back, 0, 0, backdropZ, width, height, .025);
    b(this.beam, 0, 0, backdropZ + .035, width, .085, .06);
    for(const side of [-1,1]) {
      b(this.beam, side*(width/2-.14), 0, backdropZ+.04, .18, height, .105);
      for(let j=0;j<4;j++) b(this.frame,side*(width/2-.29-.052*j),0,backdropZ+.038,.023,height,.065);
    }
    // Деревянные откосы и тёмные уплотнения раздвижного остекления.
    for (const i of [-1, 1]) {
      b(this.beam, i * (width / 2 + .075), -.04, -.055, .15, height + .16, .245);
      b(this.frame, i * width / 2, 0, .016, .053, height, .082);
    }
    for (const y of [0, height - .064]) b(this.frame, 0, y, .012, width, .064, .095);
    for (let i = -2; i <= 2; i++) {
      b(this.glass, i * pitch, .05, 0, pitch - .023, height - .11, .018);
      if (i !== 2) b(this.frame, (i + .5) * pitch, .04, .015, .049, height - .08, .071);
    }
    b(this.frame, 0, height - .45, .012, width, .043, .063);
    b(this.frame, pitch * .405, .78, .092, .04, .54, .045);
    for (const y of [.8, 1.27]) b(this.frame, pitch * .405, y, .06, .038, .036, .107);
    // Реальные силуэты мебели и подвесного светильника за стеклом.
    // All movable details are batched with their own house, in the same frame as the glass.
    const item = (m:THREE.Material,g:THREE.BufferGeometry,u:number,h:number,v:number) =>
      emit(m,g.translate(center+u*side,base+h,z-depth+v));
    const soft=(w:number,h:number,d:number,r=.048)=>new RoundedBoxGeometry(w,h,d,1,r);
    const cyl=(r:number,h:number,n=16)=>new THREE.CylinderGeometry(r,r,h,n);
    const ring=(r:number,t:number)=>new THREE.TorusGeometry(r,t,5,24).rotateX(Math.PI/2);
    place(this.rug,center,base+.002,z-depth*.57,3.54,.013,Math.min(2.14,depth-.18));
    b(this.spruce,-.53,.042,-.99,2.01,.14,.67);
    item(this.spruce,soft(2.19,.25,.82),-.53,.245,-.92);
    item(this.spruce,soft(2.17,.54,.19),-.53,.549,-1.27);
    for(const i of [-1,0,1]) {
      const u=-.53+i*.591;
      item(this.linen,soft(.593,.152,.625),u,.438,-.807);
      item(this.linen,soft(.595,.424,.202,.078).rotateX(-.17),u,.709,-1.104);
    }
    for(const i of [-1,1]) {
      item(this.spruce,soft(.202,.48,.825,.066),-.53+i*.994,.462,-.917);
      item(i*side===1?this.spruce:this.amber,
        soft(.389,.388,.152,.072).rotateZ(-i*side*.235).rotateX(-.245).rotateY(-i*side*.38),
        -.53+i*.689,.691,-.836);
      const u=width*.375*i, h=height*.70;
      b(this.frame,u,h-.226,-1.439,.159,.452,.065);
      item(this.lamp,cyl(.041,.37),u,h,-1.37);
      for(const j of [-1,1]) item(this.brass,cyl(.05,.038),u,h+.196*j,-1.37);
    }
    // Passe-partout and recessed winter landscape.
    b(this.spruce,-.53,1.086,-1.445,1.66,.936,.078);
    b(this.linen,-.53,1.122,-1.399,1.59,.861,.019);
    item(this.print,new THREE.PlaneGeometry(1.448,.737),-.53,1.555,-1.385);
    for(const i of [-1,1]) {
      b(this.brass,-.53+i*.808,1.093,-1.39,.015,.922,.018);
      b(this.brass,-.53,1.546+i*.455,-1.39,1.63,.016,.018);
    }
    // Console with books and a glazed vase. Its decor falls with the legs.
    item(this.beam,soft(1.06,.075,.58,.02),1.36,.548,-.91);
    for (const u of [.93,1.79]) {
      for(const v of [-1.12,-.70]) b(this.frame,u,0,v,.037,.51,.037);
      b(this.frame,u,.016,-.91,.039,.037,.47);
    }
    for(const j of [0,1]) {
      const y=.586+j*.046;
      const book=(m:THREE.Material,w:number,h:number,d:number,up:number)=>
        item(m,new THREE.BoxGeometry(w,h,d).rotateY((j*.26-.12)*side),1.193,y+up,-.893);
      book(this.bindings,.32,.045,.217,.0225);
      book(this.ceramic,.297,.031,.222,.0225);
    }
    const profile=[[0,0],[.084,0],[.112,.064],[.105,.157],[.047,.212],[.042,.26],[.034,.26],[.033,.237]];
    item(this.ceramic,new THREE.LatheGeometry(profile.map(([r,y])=>new THREE.Vector2(r,y)),18),1.625,.587,-.938);
    for (let i=-1;i<=1;i++) {
      const stem=(g:THREE.BufferGeometry,y:number)=>item(this.bindings,
        g.translate(0,y,0).rotateZ(.37*side*i),1.625,.809,-.938);
      stem(cyl(.003,.358,5),.179);
      for(let j=0;j<5;j++) stem(new THREE.SphereGeometry(1,6,4)
        .scale(.017,.048,.009).rotateZ(j%2?.62:-.62).rotateY(j*1.17),.14+.047*j);
    }
    const ceiling=depth>4 ? (width>7?4.6:2.86) : 2.63;
    item(this.frame,cyl(.012,ceiling-1.75,8),1.34,(ceiling+1.75)/2,-.9);
    item(this.frame,cyl(.058,.041),1.34,ceiling-.023,-.9);
    item(this.frame,cyl(.048,.102),1.34,1.814,-.9);
    item(this.brass,cyl(.072,.026),1.34,1.793,-.9);
    item(this.lamp,new THREE.CylinderGeometry(.151,.238,.246,32),1.34,1.66,-.9);
    for(const [h,r] of [[1.54,.238],[1.781,.152]]) item(this.brass,ring(r,.009),1.34,h,-.9);
    for(let i=0;i<16;i++) item(this.brass,cyl(.004,.25,5).rotateX(-.34)
      .translate(0,0,.196).rotateY(i*Math.PI/8),1.34,1.66,-.9);
  }
}
