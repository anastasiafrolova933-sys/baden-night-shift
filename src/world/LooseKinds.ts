import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { HitKind } from '../core/Effects';
import type { Surfaces } from './Surfaces';

// Виды подвижных предметов (с 06.12.2026, физика — LooseProps.ts). У каждого вида —
// геометрия (низ на y = 0, «вперёд» сидящего — +z), один материал (детали разного цвета —
// цветом вершин), масса, центр масс, моменты инерции и точки касания: по ним предмет
// стоит на полу, упирается в стены и опрокидывается. Размеры — те же, что были у
// неподвижной мебели крыла (Wing.ts) и летнего кафе (Level.buildTerrace).

export type LooseKindId = 'cafeTable' | 'roundTable' | 'barTable' | 'cafeChair' | 'whiteChair' | 'barStool' | 'wetSign' | 'terraceChair' | 'cone' | 'urn' | 'pail' | 'flask';

/**
 * Где стоит предмет: низ на высоте y, поворот yaw вокруг вертикали (как rotateY); nx, nz —
 * наклон земли (x и z нормали): на склоне предмет ставится по рельефу, а не висит углом.
 */
export interface LooseSpot { kind: LooseKindId; x: number; y: number; z: number; yaw: number; nx?: number; nz?: number; }

export interface LooseKind {
  id: LooseKindId;
  geo: THREE.BufferGeometry;
  mat: THREE.Material;
  /** Снег на сиденье (уличные стулья): отдельный меш, слетает, когда стул опрокинут или сбит. */
  cap?: { geo: THREE.BufferGeometry; mat: THREE.Material };
  mass: number;
  /** Центр масс — от низа предмета (в тех же осях, что geo). */
  com: [number, number, number];
  /** Моменты инерции вокруг осей x, y, z через центр масс, кг·м². */
  inertia: [number, number, number];
  /** Точки касания (x, y, z подряд), от низа предмета. */
  pts: number[];
  /** Радиус «цилиндра» для толчков между предметами. */
  r: number;
  /** Трение о пол и упругость удара. */
  mu: number;
  bounce: number;
  /** Звук удара о пол и стены. */
  knock: 'wood' | 'metal';
  /** Отбрасывает тень (на улице; в здании солнца нет). */
  shadow: boolean;
}

/** Окраска цветом вершин — детали разного цвета одним материалом (один вызов отрисовки). */
function paint(g: THREE.BufferGeometry, color: number): THREE.BufferGeometry {
  const c = new THREE.Color(color);
  const n = g.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) arr.set([c.r, c.g, c.b], i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return g;
}

function box(w: number, h: number, d: number, x: number, y: number, z: number, color?: number, rx = 0): THREE.BufferGeometry {
  const g = new THREE.BoxGeometry(w, h, d);
  if (rx) g.rotateX(rx);
  g.translate(x, y, z);
  return color === undefined ? g : paint(g, color);
}

/** Цилиндр (или усечённый конус) от y0 вверх на h. */
function cyl(rTop: number, rBot: number, h: number, y0: number, seg: number, color?: number): THREE.BufferGeometry {
  const g = new THREE.CylinderGeometry(rTop, rBot, h, seg);
  g.translate(0, y0 + h / 2, 0);
  return color === undefined ? g : paint(g, color);
}

/** Точки по окружности радиуса r на высоте y. */
function ring(r: number, y: number, n: number): number[] {
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    out.push(Math.cos(a) * r, y, Math.sin(a) * r);
  }
  return out;
}

/** Четыре угла прямоугольника ±x, ±z на высоте y. */
function quad(x: number, y: number, z: number): number[] {
  return [-x, y, -z, x, y, -z, -x, y, z, x, y, z];
}

/** Вид поверхности для попаданий пуль (surfaceKind.ts): частицы цвета dust и звук. */
function tag<T extends THREE.Material>(m: T, hit: HitKind, dust: number): T {
  m.userData.hit = hit;
  m.userData.dust = dust;
  return m;
}

/** Both moulded shells follow the old contact points, including the tilted back. */
function shellSeat(white:boolean): THREE.BufferGeometry[] {
  const seat=new THREE.CylinderGeometry(.218,.208,.04,24).scale(1.05,1,.97).translate(0,.445,0);
  const back=new THREE.BoxGeometry(.446,.34,.026,16,8,1);
  const p=back.attributes.position;
  for(let i=0;i<p.count;i++) {
    const u=p.getX(i)/.223,v=p.getY(i)/.34+.5;
    const corner=Math.pow(Math.abs(u),5);
    p.setXYZ(i,u*(.216+.013*v-.014*corner*v),.515+.358*v-.055*corner*v*v,
      -.182-.079*v+.119*u*u+.019*Math.cos(v*Math.PI*2)+p.getZ(i));
  }
  back.computeVertexNormals();
  const parts:THREE.BufferGeometry[]=[seat,back];
  for(const sign of [-1,1]) {
    const stay=cyl(.012,.014,.134,.427,8).translate(sign*.171,0,-.143);
    parts.push(stay);
  }
  if(white) for(const g of parts) paint(g,0xf1f1ef);
  for(const x of [-1,1]) for(const z of [-1,1]) {
    const leg=cyl(.018,.012,.444,0,8,white?0xb98b5a:undefined);
    leg.rotateZ(.11*x).rotateX(-.11*z).translate(x*.177,0,z*.157);
    parts.push(leg);
  }
  return parts;
}

function cafeChair(): LooseKind {
  const parts=shellSeat(false);
  return {
    id: 'cafeChair',
    geo: mergeGeometries(parts)!,
    mat: tag(new THREE.MeshStandardMaterial({ color: 0x6d645b, roughness: 0.8, emissive: 0x0e0b08 }), 'wood', 0x8f877e),
    mass: 3.5,
    com: [0, 0.42, -0.05],
    inertia: [0.28, 0.12, 0.27],
    pts: [...quad(0.18, 0, 0.16), ...quad(0.22, 0.45, 0.21), -0.22, 0.87, -0.25, 0.22, 0.87, -0.25],
    r: 0.3,
    mu: 0.45,
    bounce: 0.2,
    knock: 'wood',
    shadow: false,
  };
}

/** Белый стул холла детской: белые сиденье и спинка, деревянные ножки. */
function whiteChair(): LooseKind {
  const parts=shellSeat(true);
  return {
    id: 'whiteChair',
    geo: mergeGeometries(parts)!,
    mat: tag(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, emissive: 0x1a1612 }), 'wood', 0xe8e6e0),
    mass: 3,
    com: [0, 0.42, -0.05],
    inertia: [0.24, 0.1, 0.23],
    pts: [...quad(0.17, 0, 0.15), ...quad(0.23, 0.44, 0.21), -0.23, 0.87, -0.25, 0.23, 0.87, -0.25],
    r: 0.3,
    mu: 0.45,
    bounce: 0.2,
    knock: 'wood',
    shadow: false,
  };
}

/** Menu holders are part of the dynamic table, including their top contact points. */
function cafeTable(id:'cafeTable'|'roundTable'|'barTable'): LooseKind {
  const long=id==='barTable', round=id==='roundTable';
  const w=long?1.3:.4,d=long?.35:.4, h=long?1.06:.76;
  const iron=0x20232b, enamel=0xf5ebdf;
  const parts=[round ? cyl(.45,.45,.04,h-.04,28,enamel) : box(w*2,.04,d*2,0,h-.02,0,enamel)];
  const detailPts:number[]=[];
  for(const x of long ? [-.79,.79] : [0]) {
    parts.push(box(.112,.13,.105,x,h+.065,.034,iron));
    for(const dir of [-1,1]) parts.push(box(.088,.09,.003,x,h+.058,.034+.053*dir,0xf7ecda));
    parts.push(box(.07,.004,.014,x,h+.131,.034,0x0e0e10));
    parts.push(box(.166,.018,.063,x+.129,h+.009,-.058,0x814729));
    parts.push(box(.145,.195,.008,x+.129,h+.111,-.058,0x863820));
    for(const dir of [-1,1]) {
      parts.push(box(.11,.011,.002,x+.129,h+.17,-.058+.0046*dir,0xffcf84));
      for(let i=0;i<4;i++) parts.push(box(.086-.009*i,.004,.002,x+.129,h+.127-.017*i,-.058+.0046*dir,0xffeed4));
    }
    detailPts.push(x,h+.132,.034,x+.129,h+.208,-.058);
  }
  if(long) {
    for(const i of [-1,1]) {
      parts.push(box(.065,h-.06,.085,1.15*i,h/2,0,iron));
      parts.push(box(.17,.04,.54,1.15*i,.02,0,iron));
    }
    parts.push(box(2.3,.04,.04,0,.23,0,iron));
  } else {
    parts.push(cyl(.043,.043,h-.05,.02,12,iron),cyl(.25,.26,.033,0,20,iron));
  }
  return {
    id,geo:mergeGeometries(parts)!,
    mat:tag(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.48,emissive:0x15120f}),'wood',0xb7ae9f),
    mass:long?26:11, com:[0,h*.53,0], inertia:long?[4,14,16]:[1.65,1.17,1.65],
    pts:[...(long?quad(1.2,0,.27):ring(.25,0,8)),...(round?ring(.45,h,10):quad(w,h,d)),...detailPts],
    r:long?.52:.35, mu:.62,bounce:.09,knock:'wood',shadow:false,
  };
}

function barStool(): LooseKind {
  return {
    id: 'barStool',
    geo: mergeGeometries([
      cyl(0.2, 0.2, 0.02, 0, 14, 0x111317),
      cyl(0.025, 0.025, 0.72, 0.02, 8, 0xa9aeb5),
      cyl(0.18, 0.18, 0.05, 0.74, 16, 0x6d645b),
    ])!,
    mat: tag(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.35, emissive: 0x0e0b08 }), 'metal', 0xffc46a),
    mass: 6,
    com: [0, 0.26, 0],
    inertia: [0.32, 0.12, 0.32],
    pts: [...ring(0.2, 0, 8), ...ring(0.18, 0.79, 8)],
    r: 0.22,
    mu: 0.4,
    bounce: 0.15,
    knock: 'metal',
    shadow: false,
  };
}

/** Жёлтый знак «Осторожно, скользкий пол» — «домиком» (раньше стоял перевёрнутым V). */
function wetSign(): LooseKind {
  const parts: THREE.BufferGeometry[] = [];
  for (const sgn of [-1, 1]) {
    // панель и чёрная полоса у верха — наклонены вместе: верхние кромки сходятся
    const panel = mergeGeometries([box(0.3, 0.62, 0.02, 0, 0, 0, 0xf2c018), box(0.3, 0.05, 0.024, 0, 0.2, 0, 0x1b1b1d)])!;
    panel.rotateX(-sgn * 0.22);
    panel.translate(0, 0.305, sgn * 0.07);
    parts.push(panel);
  }
  const geo = mergeGeometries(parts)!;
  geo.computeBoundingBox();
  geo.translate(0, -geo.boundingBox!.min.y, 0);
  return {
    id: 'wetSign',
    geo,
    mat: tag(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, emissive: 0x1a1612 }), 'wood', 0xf2c018),
    mass: 1.5,
    com: [0, 0.3, 0],
    inertia: [0.06, 0.02, 0.06],
    pts: [...quad(0.15, 0, 0.138), -0.15, 0.61, 0, 0.15, 0.61, 0],
    r: 0.2,
    mu: 0.5,
    bounce: 0.2,
    knock: 'wood',
    shadow: false,
  };
}

/** Уличный стул летнего кафе: сиденье, спинка, стойка на круглом основании; снег на сиденье. */
function terraceChair(surf: Surfaces): LooseKind {
  return {
    id: 'terraceChair',
    geo: mergeGeometries([
      box(0.42, 0.04, 0.42, 0, 0.45, 0),
      box(0.42, 0.4, 0.04, 0, 0.67, -0.2025),
      cyl(0.025, 0.025, 0.43, 0.02, 6),
      cyl(0.2, 0.2, 0.025, 0, 12),
    ])!,
    mat: tag(new THREE.MeshStandardMaterial({ color: 0x3b3f45, roughness: 0.6, metalness: 0.4 }), 'metal', 0xffc46a),
    cap: { geo: box(0.4, 0.05, 0.4, 0, 0.495, 0.005), mat: surf.material('snow') },
    mass: 4,
    com: [0, 0.36, -0.03],
    inertia: [0.3, 0.12, 0.3],
    pts: [...ring(0.2, 0, 8), ...quad(0.21, 0.47, 0.21), -0.21, 0.87, -0.2225, 0.21, 0.87, -0.2225],
    r: 0.3,
    mu: 0.5,
    bounce: 0.15,
    knock: 'metal',
    shadow: true,
  };
}

/** Дорожный конус: квадратное резиновое основание, оранжевый корпус с белыми полосами. */
function cone(): LooseKind {
  const O = 0xff6a13;
  const Wt = 0xf2f2ee;
  const y0 = 0.03;
  const H = 0.52;
  const rAt = (y: number) => 0.15 + (0.025 - 0.15) * ((y - y0) / H);
  const parts = [box(0.38, 0.03, 0.38, 0, 0.015, 0, 0x26272b)];
  const bands: Array<[number, number, number]> = [[0.03, 0.22, O], [0.22, 0.3, Wt], [0.3, 0.38, O], [0.38, 0.44, Wt], [0.44, 0.55, O]];
  for (const [a, b, c] of bands) parts.push(cyl(rAt(b), rAt(a), b - a, a, 16, c));
  return {
    id: 'cone',
    geo: mergeGeometries(parts)!,
    mat: tag(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55 }), 'wood', O),
    mass: 1.5,
    com: [0, 0.12, 0],
    inertia: [0.05, 0.035, 0.05],
    pts: [...quad(0.19, 0, 0.19), 0, 0.555, 0],
    r: 0.2,
    mu: 0.6,
    bounce: 0.3,
    knock: 'wood',
    shadow: true,
  };
}

/** Уличная урна: стальной цилиндр, обод и тёмное нутро сверху. */
function urn(): LooseKind {
  return {
    id: 'urn',
    geo: mergeGeometries([
      cyl(0.22, 0.21, 0.7, 0, 18, 0x3a3d42),
      cyl(0.235, 0.235, 0.04, 0.7, 18, 0x2a2c30),
      cyl(0.205, 0.205, 0.006, 0.738, 18, 0x0f1012),
    ])!,
    mat: tag(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.45 }), 'metal', 0xffc46a),
    mass: 7,
    com: [0, 0.32, 0],
    inertia: [0.4, 0.3, 0.4],
    pts: [...ring(0.21, 0, 8), ...ring(0.235, 0.74, 8)],
    r: 0.25,
    mu: 0.5,
    bounce: 0.15,
    knock: 'metal',
    shadow: true,
  };
}

/** Инвентарь терм. Для узких предметов две окружности опоры, включая ободок. */
function poolProp(flask: boolean): LooseKind {
  const brass=0xe6b46a, metal=0x9ca8b0;
  const parts=flask ? [
    cyl(.052,.052,.25,0,12,0x128695), cyl(.033,.052,.036,.25,12,metal),
    cyl(.038,.038,.045,.286,12,0x21242a), cyl(.054,.054,.032,.141,12,0xf6e6c6),
    cyl(.053,.053,.02,.005,12,metal)
  ] : [
    cyl(.17,.13,.275,0,20,0xab6535), cyl(.175,.175,.023,.24,20,brass),
    cyl(.147,.147,.025,.048,20,brass), cyl(.152,.152,.003,.275,20,0x462e19),
    box(.045,.018,.35,0,.313,0,0xcc965a,-.13),
    cyl(.05,.037,.06,.269,12,0xbc8b4b).translate(0,0,-.1)
  ];
  return {
    id:flask?'flask':'pail', geo:mergeGeometries(parts)!,
    mat:tag(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.5,metalness:flask?.5:.08}),
      flask?'metal':'wood',flask?metal:brass),
    mass:flask?.7:2.1, com:[0,.14,0],
    inertia:flask?[.009,.002,.009]:[.052,.04,.052],
    pts:flask?[...ring(.052,0,6),...ring(.04,.331,6)]:[...ring(.13,0,8),...ring(.175,.28,8)],
    r:flask?.06:.18, mu:.42,bounce:.25,knock:flask?'metal':'wood',shadow:true
  };
}

/** Все виды (геометрия строится один раз). */
export function buildLooseKinds(surf: Surfaces): Record<LooseKindId, LooseKind> {
  return {
    roundTable:cafeTable('roundTable'),
    barTable:cafeTable('barTable'),
    cafeTable:cafeTable('cafeTable'),
    cafeChair: cafeChair(),
    whiteChair: whiteChair(),
    barStool: barStool(),
    wetSign: wetSign(),
    terraceChair: terraceChair(surf),
    cone: cone(),
    urn: urn(),
    pail: poolProp(false),
    flask: poolProp(true),
  };
}
