import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { MAIN_ONLY_LAYER } from './layers';
import { WIND, WIND_GLSL } from './Wind';
import { sceneShader } from './SceneLight';

// Уральский лес вокруг терм: ели и сосны, процедурные, без скачанных моделей.
//
// Ель — ствол и ярусы ветвей сверху вниз: каждая ветка — две скрещённые «карточки»
// с нарисованной хвоей (вид сверху и сбоку), нижние ветки длиннее и сильнее свисают.
// Сосна — высокий голый ствол (снизу серо-бурая кора, сверху рыжая, как у сосны
// обыкновенной) и крона наверху: сучья с пучками длинной хвои.
// У елей рядом с игровыми маршрутами отдельные побеги из Fir Tree 01,
// вдали более лёгкий силуэт. Кора — фото и карта нормалей.
// Каждая группа вариантов рисуется инстансами, без вызова на каждое дерево.

export type TreeKind = 'spruce' | 'pine';
/** far — дальний лес (за теневой камерой): без теней. */
export interface TreeSpot { x: number; z: number; kind: TreeKind; scale: number; far?: boolean; /** высота земли (рельеф) */ y?: number; }

// Лес на слое MAIN_ONLY_LAYER: в отражении воды его нет (проход отражения с лесом
// стоил ~15 % кадра), тени ближние деревья отбрасывают.

const SPRUCE_H = 10;   // высота прототипа ели (экземпляры масштабируются)
const PINE_H = 16;
const SPRUCE_VARIANTS = 2;
const PINE_VARIANTS = 3;

function rng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export class Forest {
  readonly group = new THREE.Group();
  readonly snowSources: THREE.Vector4[] = [];

  constructor(spots: TreeSpot[], lowSpec: boolean) {
    const spruces = spots.filter((s) => s.kind === 'spruce');
    const pines = spots.filter((s) => s.kind === 'pine');
    const cover = snowCoverTexture();
    const needleMat = foliageMaterial(spruceNeedleTexture(),cover);
    const clumpMat = foliageMaterial(pineClumpTexture(),cover, 0xa9b8b0); // сосна — темнее и сизее ели
    const loader = new THREE.TextureLoader();
    const tip = loader.load('textures/fir_tree_01_twig_diff_1k.jpg');
    tip.colorSpace = THREE.SRGBColorSpace;
    const alpha = loader.load('textures/fir_tree_01_twig_alpha_1k.jpg');
    tip.anisotropy = alpha.anisotropy = 4;
    const tips = foliageMaterial(tip,cover, 0x9cadbd);
    tips.alphaMap = alpha;
    tips.alphaTest = .205;
    const bark = loader.load('textures/pine_bark_diff_1k.jpg');
    bark.colorSpace = THREE.SRGBColorSpace;
    const ridges = lowSpec ? undefined : loader.load('textures/pine_bark_nor_gl_1k.jpg');
    for (const map of [bark, ridges]) if (map) {
      map.wrapS = map.wrapT = THREE.RepeatWrapping;
      map.anisotropy = 4;
    }
    const spruceBark = new THREE.MeshLambertMaterial({
      map: bark, color: 0xaaa49c, ...(ridges && { normalMap: ridges }), normalScale: new THREE.Vector2(.6, .6),
    });
    const pineBark = new THREE.MeshLambertMaterial({
      map: bark, color: 0xcbbcac, ...(ridges && { normalMap: ridges }), normalScale: new THREE.Vector2(.73, .73),
    });
    // ветер: деревья качаются, хвоя дрожит (на телефоне — только качание)
    addSway(needleMat, 'needle', SPRUCE_H, !lowSpec);
    addSway(tips, 'sprays', SPRUCE_H, !lowSpec);
    addSway(spruceBark, 'spruce-bark', SPRUCE_H, false);
    addSway(clumpMat, 'clump', PINE_H, !lowSpec);
    addSway(pineBark, 'pine-bark', PINE_H, false);

    // несколько вариантов каждого вида (разные ярусы/кроны), чтобы лес не повторялся;
    // ближние и дальние — разными мешами (у дальних нет теней и отражения)
    const pineTips = foliageMaterial(tip,cover,0x899eaa);
    pineTips.alphaMap = alpha;
    pineTips.alphaTest = .25;
    addSway(pineTips, 'pine-tips', PINE_H, !lowSpec);
    const trunk = spruceTrunk(true), distantTrunk = spruceTrunk(false);
    for (let v = 0; v < SPRUCE_VARIANTS; v++) {
      const group = spruces.filter((_, i) => i % SPRUCE_VARIANTS === v);
      if (!group.length) continue;
      const cards = spruceCards(rng(5 + v * 101), true);
      const sprays = new CardBuilder();
      const close = spruceCards(rng(5 + v * 101), lowSpec, sprays, rng(311 + 51 * v));
      for (const far of [false, true]) {
        const part = group.filter((s) => !!s.far === far);
        if (!part.length) continue;
        this.addInstances(far ? distantTrunk : trunk, spruceBark, part, far);
        this.addInstances(far ? cards : close, needleMat, part, far);
        if (!far) this.addInstances(sprays.build(), tips, part, false, false);
      }
    }
    for (let v = 0; v < PINE_VARIANTS; v++) {
      const group = pines.filter((_, i) => i % PINE_VARIANTS === v);
      if (!group.length) continue;
      for (const far of [false, true]) {
        const part = group.filter((s) => !!s.far === far);
        if (!part.length) continue;
        const sprays = far || lowSpec ? undefined : new CardBuilder();
        const parts = pineParts(rng(9 + v * 131), lowSpec || far, far, sprays);
        this.addInstances(parts.trunk, pineBark, part, far);
        this.addInstances(parts.cards, clumpMat, part, far);
        if (sprays) this.addInstances(sprays.build(),pineTips,part,false,false);
      }
    }
  }

  /** Один вид деталей для всех деревьев своего типа; поворот и наклон — от позиции (одинаковы у ствола и хвои). */
  private addInstances(geo: THREE.BufferGeometry, mat: THREE.Material, spots: TreeSpot[], far: boolean, cast = true): void {
    // Ближняя хвоя дорогая. Отсекаем целые группы, когда они позади камеры.
    if (!far && spots.length>30) {
      const tiles = new Map<number,TreeSpot[]>();
      for (const tree of spots) {
        const key = Math.floor(tree.x/60)*100 + Math.floor((tree.z+18)/60);
        let tile = tiles.get(key);
        if (!tile) tiles.set(key,tile=[]);
        tile.push(tree);
      }
      if (tiles.size>1) {
        for (const tile of tiles.values()) this.addInstances(geo,mat,tile,far,cast);
        return;
      }
    }
    const mesh = new THREE.InstancedMesh(geo, mat, spots.length);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    spots.forEach((s, i) => {
      // поворот и лёгкий наклон — детерминированно от координат: ствол и хвоя совпадают
      const h = Math.sin(s.x * 12.9898 + s.z * 78.233) * 43758.5453;
      const f = h - Math.floor(h);
      const lean = far ? .139 : s.kind==='spruce' ? .067 : .085;
      e.set((f-.5)*lean, f*Math.PI*2, (.5-((f*7.31)%1))*lean);
      q.setFromEuler(e);
      const sy = s.scale * (0.92 + ((f * 3.7) % 1) * 0.16);
      const girth = s.scale * (.84 + ((f*17.67)%1)*.27);
      m.compose(new THREE.Vector3(s.x, s.y ?? 0, s.z), q,
        new THREE.Vector3(girth,sy,girth*(.89+.21*((f*26.2)%1))));
      mesh.setMatrixAt(i, m);
      if (!far && cast && geo.attributes.snowUp) {
        // Центр одной пологой ветки в нижней части кроны. Сохраняем также
        // уровень грунта, чтобы частицы гасли над настилом на склоне.
        const pos=geo.attributes.position, up=geo.attributes.snowUp;
        const count=pos.count/4, pick=Math.floor(count*(.08+.39*f));
        for(let j=0;j<count;j++) {
          const index=4*((pick+j)%count);
          if(Math.abs(up.getX(index)) < .42) continue;
          const root=new THREE.Vector3().fromBufferAttribute(pos,index);
          const tip=new THREE.Vector3().fromBufferAttribute(pos,index+2);
          const c=root.lerp(tip,.57).applyMatrix4(m);
          if (c.y < (s.y??0)+1.55) continue;
          this.snowSources.push(new THREE.Vector4(c.x,c.y,c.z,s.y??0));
          break;
        }
      }
    });
    mesh.castShadow = !far && cast;
    mesh.receiveShadow = !far;
    mesh.layers.set(MAIN_ONLY_LAYER);
    mesh.computeBoundingSphere();
    mesh.boundingSphere!.radius += .85; // крона смещается на порывах
    this.group.add(mesh);
  }
}

// ---------- геометрия ----------

/** Карточки хвои одной геометрией. Нормали для света — «объёмные» (наружу от ствола). */
class CardBuilder {
  private pos: number[] = [];
  private nor: number[] = [];
  private uv: number[] = [];
  private up: number[] = [];
  private idx: number[] = [];

  /**
   * Прямоугольник: от origin вдоль axis на len, поперёк side на ±width/2.
   * u — вдоль оси (0 у ствола), v — поперёк. center — точка ствола на этой высоте.
   */
  add(origin: THREE.Vector3, axis: THREE.Vector3, side: THREE.Vector3, len: number, width: number, center: THREE.Vector3, branch?: number[]): void {
    const base = this.pos.length / 3;
    const corners = [
      origin.clone().addScaledVector(side, -width / 2),
      origin.clone().addScaledVector(axis, len).addScaledVector(side, -width / 2),
      origin.clone().addScaledVector(axis, len).addScaledVector(side, width / 2),
      origin.clone().addScaledVector(side, width / 2),
    ];
    const uvs = [[0, 0], [1, 0], [1, 1], [0, 1]];
    const face = new THREE.Vector3().crossVectors(axis, side).normalize();
    for (let k = 0; k < 4; k++) {
      const p = corners[k];
      this.pos.push(p.x, p.y, p.z);
      const radial = new THREE.Vector3(p.x - center.x, 0, p.z - center.z);
      if (radial.lengthSq() < 1e-6) radial.set(axis.x, 0, axis.z);
      radial.normalize();
      const n = radial.multiplyScalar(0.75).addScaledVector(face, 0.2 * Math.sign(face.y || 1)).add(new THREE.Vector3(0, 0.45, 0)).normalize();
      this.nor.push(n.x, n.y, n.z);
      // В атласе побег идёт снизу вверх. Не затрагиваем соседние ветви.
      const [u,v] = uvs[k];
      if (branch) this.uv.push((branch[0] + v * branch[2]) / 1024, 1 - (branch[1] - u * branch[3]) / 1024);
      else this.uv.push(u,v);
      this.up.push(face.y);
    }
    this.idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }

  build(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('snowUp', new THREE.Float32BufferAttribute(this.up, 1));
    g.setIndex(this.idx);
    g.computeBoundingSphere();
    return g;
  }
}

// Неровная кора расширяется у корней, выше на стволе заметны продольные гребни.
function flare(g:THREE.CylinderGeometry,height:number,phase:number) {
  const pos=g.attributes.position, uv=g.attributes.uv;
  for(let i=0;i<pos.count;i++) {
    const h=uv.getY(i)*height, a=uv.getX(i)*Math.PI*2;
    const rib=.068*Math.sin(a*5+.57*h+phase)+.041*Math.cos(a*7-.63*h);
    const factor=1+rib+.23*Math.exp(-h*1.67)*(1.2+Math.cos(5*a+phase));
    pos.setXYZ(i,pos.getX(i)*factor,pos.getY(i),pos.getZ(i)*factor);
  }
  g.computeVertexNormals();
}

function spruceTrunk(close:boolean): THREE.BufferGeometry {
  const g = new THREE.CylinderGeometry(0.05, 0.24, SPRUCE_H, close?14:7, close?12:2, true);
  if(close) flare(g,SPRUCE_H,1.3);
  g.translate(0, SPRUCE_H / 2, 0);
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) * 7.2);
  return g;
}

/** Ярусы ветвей ели: от 0,7 м до макушки, нижние длиннее и свисают сильнее. */
function spruceCards(r: () => number, lowSpec: boolean, sprays?: CardBuilder, random = r): THREE.BufferGeometry {
  const b = new CardBuilder();
  const y0 = .99 + r()*.51;
  const atlas = [[187,324,260,288],[662,385,306,354],[299,802,363,390],[648,853,329,422]];
  const step = sprays ? (lowSpec ? .435 : .345) : .59;
  const reach=2.06+r()*.62;
  const up = new THREE.Vector3(0, 1, 0);
  for (let y = y0; y < SPRUCE_H - 0.35; y += step * (0.85 + r() * 0.3)) {
    const t = (y - y0) / (SPRUCE_H - y0);
    const baseLen = 0.32 + reach * Math.pow(1 - t, 1.05);
    const n = 5 + Math.floor(r() * 3);
    const off = r() * Math.PI * 2;
    const center = new THREE.Vector3(0, y, 0);
    for (let j = 0; j < n; j++) {
      const az = off + (j * Math.PI * 2) / n + (r() - 0.5) * 0.5;
      const len = baseLen * (.62 + r() * .57);
      // Снизу ветвь ложится на снег. Выше она сильнее провисает под снегом.
      const droop = Math.max(-Math.asin(Math.min(.96,(y-.21)/len)),
        -(.065+.55*(1-t))+(r()-.5)*.49);
      const axis = new THREE.Vector3(Math.cos(droop) * Math.cos(az), Math.sin(droop), Math.cos(droop) * Math.sin(az));
      const flat = new THREE.Vector3(-Math.sin(az), 0, Math.cos(az));        // поперёк, горизонтально
      const vert = new THREE.Vector3().crossVectors(flat, axis).normalize();  // поперёк, «вверх»
      const origin = center.clone().addScaledVector(axis, 0.06);
      origin.y += (r() - .5) * step * .78;
      flat.applyAxisAngle(axis, (r() - .5) * .76);
      const core = sprays ? len * .83 : len;
      b.add(origin, axis, flat, core, Math.max(.22, core * .51), center);
      b.add(origin, axis, vert, core, Math.max(.23, core * .41), center);
      if (sprays) {
        // Боковые побеги расходятся от оси, провисают под снегом и поднимают концы.
        const count = (lowSpec ? 2 : 3) + Math.floor(len * (lowSpec ? 1 : 1.66));
        for (let k = 0; k < count; k++) {
          const u = .19 + .56 * (k + random() * .38) / count;
          const root = origin.clone().addScaledVector(axis, len * u);
          const side = k % 2 ? -1 : 1;
          const drive = axis.clone().addScaledVector(flat, side * (1.13 - u) * (.8 + random()));
          drive.y += .52 * (u - .41) + (random() - .5) * .63;
          drive.normalize();
          const fan = new THREE.Vector3().crossVectors(up, drive).normalize();
          fan.applyAxisAngle(drive, side * (.23 + random() * 1.45));
          const size = (.21 + .27 * len) * (.82 + .43 * random());
          sprays.add(root, drive, fan, size, size * (.66 + random() * .32), center, atlas[Math.floor(random()*4)]);
        }
        const tip = origin.clone().addScaledVector(axis, len * .7);
        const dir = axis.clone().addScaledVector(up, .14 + .3 * random()).normalize();
        const edge = flat.clone().applyAxisAngle(dir, random() * 2.95);
        sprays.add(tip, dir, edge, len * .37 + .15, len * .28 + .15, center, atlas[2]);
      }
    }
  }
  // макушка: две скрещённые карточки вверх
  const top = new THREE.Vector3(0, SPRUCE_H - 0.9, 0);
  b.add(top, up, new THREE.Vector3(1, 0, 0), 1.05, 0.5, top);
  b.add(top, up, new THREE.Vector3(0, 0, 1), 1.05, 0.5, top);
  return b.build();
}

/** Сосна: ствол с сучьями (одна геометрия коры) и пучки хвои по сучьям — плотная неровная крона. */
function pineParts(r: () => number, lowSpec: boolean, far:boolean, sprays?:CardBuilder): { trunk: THREE.BufferGeometry; cards: THREE.BufferGeometry } {
  const barkParts: THREE.BufferGeometry[] = [];
  const trunk = new THREE.CylinderGeometry(.064,.312,PINE_H-.4, far?7:16, far?4:18,true);
  if(!far) flare(trunk,PINE_H-.4,2.1);
  const p = trunk.attributes.position, tUv = trunk.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const t = tUv.getY(i), swell = 1 + .064 * Math.exp(-t * 42);
    p.setX(i, p.getX(i) * swell + .07 * Math.sin(t * 7));
    p.setZ(i, p.getZ(i) * swell + .08 * Math.sin(t * 3.4));
    tUv.setY(i, t * 9.7);
  }
  trunk.computeVertexNormals();
  trunk.translate(0, (PINE_H - 0.4) / 2, 0);
  barkParts.push(trunk);

  const b = new CardBuilder();
  const clump = (c: THREE.Vector3, size: number) => {
    const turn = r() * Math.PI;
    const planes=far?2:3;
    for (let k = 0; k < planes; k++) {
      const a = turn + (k * Math.PI) / planes;
      const side = new THREE.Vector3(Math.cos(a), 0, Math.sin(a));
      const origin = c.clone().addScaledVector(new THREE.Vector3(0, 1, 0), -size / 2);
      b.add(origin, new THREE.Vector3(0, 1, 0), side, size, size, new THREE.Vector3(0, c.y, 0));
    }
    // Случайный наклон подушек хвои не даёт снегу собраться в ровные горизонтальные диски.
    const slope = new THREE.Vector3(Math.cos(turn), r() * .88 - .42, Math.sin(turn)).normalize();
    const across = new THREE.Vector3(-Math.sin(turn), 0, Math.cos(turn)).applyAxisAngle(slope, r() * .85 - .38);
    const origin = c.clone().addScaledVector(slope, -size * .55);
    b.add(origin, slope, across, size * 1.1, size, new THREE.Vector3(0, c.y, 0));
  };

  // Сухие нижние сучья на разных высотах.
  for (let j = 0; j < (far ? 3 : lowSpec ? 11 : 17); j++) {
    const h = 3.1 + r() * 6.7, a = j * 2.4 + r();
    const len = .34 + .92 * r();
    const dir = new THREE.Vector3(Math.cos(a), r() * .94 - .36, Math.sin(a)).normalize();
    const g = new THREE.CylinderGeometry(.009, .049, len, 5, 1, true);
    g.translate(0, len / 2, 0).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0), dir));
    barkParts.push(g.translate(0, h, 0));
  }
  const branches = (far ? 10 : lowSpec ? 12 : 16) + Math.floor(r() * 5);
  const crownBase = 5.85+r()*2.38;
  const tilt = r()*Math.PI*2;
  const stops = lowSpec ? [0.55, 0.95] : [0.4, 0.7, 0.95];
  for (let i = 0; i < branches; i++) {
    const hy = crownBase+(i/branches)*(15.26-crownBase)+(r()-.5)*1.24;
    const az = i * 2.39996 + (r() - 0.5) * 0.6; // «золотой угол» — сучья равномерно по кругу
    const el = .14+r()*.56 + .18*Math.cos(az-tilt);
    const len = (3.15 - (hy - 8) * 0.27) * (0.58 + r() * 0.67);
    const dir = new THREE.Vector3(Math.cos(el) * Math.cos(az), Math.sin(el), Math.cos(el) * Math.sin(az));
    const start = new THREE.Vector3(.07*Math.sin(hy*7/15.6),hy,.08*Math.sin(hy*3.4/15.6));
    const end = start.clone().addScaledVector(dir, len);
    // сук: конус от ствола к пучку; кора — рыжая (верх текстуры)
    const limb = new THREE.CylinderGeometry(0.03, 0.07, len, 5, 1, true);
    limb.translate(0, len / 2, 0);
    limb.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir));
    limb.translate(start.x, start.y, start.z);
    const uv = limb.attributes.uv;
    for (let k = 0; k < uv.count; k++) uv.setY(k, 0.88 + uv.getY(k) * 0.1);
    barkParts.push(limb);
    if(sprays) {
      // Побеги на концах сучьев ближних сосен разбивают ровную кромку кроны.
      for(let j=0;j<5;j++) {
        const turn=az+(j-2)*.56+(r()-.5)*.33;
        const twig=new THREE.Vector3(Math.cos(turn),.18+r()*.86,Math.sin(turn)).normalize();
        const cross=new THREE.Vector3(-Math.sin(turn),0,Math.cos(turn)).applyAxisAngle(twig,r()*1.7-.85);
        const size=.63+r()*.54;
        sprays.add(end,twig,cross,size,size*.84,start,j%2 ? [299,802,363,390] : [648,853,329,422]);
      }
    }
    for (const f of stops) {
      const crown = start.clone().addScaledVector(dir, len * f);
      crown.x += .64 * (r() - .5);
      crown.y += .76 * (r() - .5);
      clump(crown, (sprays?1.09:1.45)+r()*.94);
    }
  }
  // шапка кроны: пучки вокруг верхушки
  for (let k = 0; k < 4; k++) {
    const a = (k * Math.PI) / 2 + r();
    clump(new THREE.Vector3(Math.cos(a) * 0.7, PINE_H - 0.9 + r() * 0.6, Math.sin(a) * 0.7), 1.7);
  }
  clump(new THREE.Vector3(0, PINE_H - 0.1, 0), 1.5);
  return { trunk: mergeGeometries(barkParts)!, cards: b.build() };
}

// ---------- материалы ----------

/**
 * Хвоя: вырез по альфе, двусторонняя. alphaToCoverage НЕ включаем: с ним прозрачные
 * края карточек не отбрасываются и считают полный свет — кадр дорожал вдвое.
 * В шейдер добавлено: (1) свет не «переворачивается» на обратной стороне карточки —
 * крона освещена объёмно; (2) снег на верхней стороне веток, пятнами.
 */
function snowCoverTexture() {
  const size=128,r=rng(6137),bytes=new Uint8Array(size*size);
  for(let i=0;i<bytes.length;i++) bytes[i]=Math.floor(r()*256);
  const t=new THREE.DataTexture(bytes,size,size,THREE.RedFormat);
  t.wrapS=t.wrapT=THREE.RepeatWrapping;
  t.generateMipmaps=true;
  t.minFilter=THREE.LinearMipmapLinearFilter;
  t.magFilter=THREE.LinearFilter;
  t.needsUpdate=true;
  return t;
}

function foliageMaterial(map: THREE.Texture, cover:THREE.Texture, tint = 0xffffff): THREE.MeshLambertMaterial {
  const m = new THREE.MeshLambertMaterial({
    map,
    color: tint,
    alphaTest: 0.4,
    side: THREE.DoubleSide,
  });
  m.onBeforeCompile = (shader, renderer) => {
    sceneShader(m, shader, renderer); // лампы и затенение углов (SceneLight.ts)
    shader.uniforms.treeSnow={value:cover};
    shader.uniforms.treeWind=WIND.uniforms.uWindDir;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float snowUp;\nvarying float vSnowUp;\nvarying vec3 vTreePos;')
      .replace('#include <project_vertex>', `#include <project_vertex>
        vSnowUp = snowUp;
        #ifdef USE_INSTANCING
          vTreePos = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;
        #else
          vTreePos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        #endif`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        varying float vSnowUp;
        varying vec3 vTreePos;
        uniform sampler2D treeSnow;
        uniform vec2 treeWind;
        float tN(vec2 p) { return texture2D(treeSnow,p/128.).r; }`)
      .replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>
        #ifdef DOUBLE_SIDED
          normal *= faceDirection; // обе стороны карточки светятся одинаково
        #endif
        float snowSide = abs(vSnowUp);
        vec2 field = vTreePos.xz + vec2(.37,-.63)*vTreePos.y;
        float ice = tN(field*17.);
        float patches = tN(field*2.7)*.56 + tN(field*.72)*.44;
        float lee = dot(treeWind,inverseTransformDirection(normal,viewMatrix).xz);
        float patchy = patches + (ice-.5)*.24 + lee*.078;
        #ifndef USE_ALPHAMAP
          diffuseColor.rgb *= .53 + .48 * smoothstep(.06,.89,vMapUv.x);
        #endif
        float snow = (.18 + .78 * smoothstep(.10,.82,snowSide)) * smoothstep(.365,.703,patchy);
        #ifdef USE_ALPHAMAP
          snow = .038 + (.27 + .68 * snowSide) * smoothstep(.365,.719,patchy);
          diffuseColor.rgb *= vec3(.75,.85,1.4);
        #endif
        diffuseColor.rgb *= vec3(.83,.81,.92) * (.66 + .52 * patchy);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.58,.65,.76) * (.50 + .62 * patchy), snow);
        normal=normalize(mix(normal,viewMatrix[1].xyz,.52*snow));`);
  };
  return m;
}

/**
 * Качание на ветру (с 05.12.2026, Wind.ts). Ствол гнётся как консоль: сдвиг ∝ (высота /
 * высота дерева)², у макушки — средний наклон по ветру 0,12·g² м и раскачка ±0,13·g м
 * (g — порыв в этой точке, порывы бегут по лесу), немного поперёк ветра; у каждого
 * дерева своя фаза. Хвоя (flutter) ещё мелко дрожит: концы длинных веток сильнее.
 * Сдвиг — после матрицы экземпляра, в координатах мира. Тень не качается: у макушки
 * это десятки сантиметров, а свой шейдер для карты теней стоил бы ещё прохода леса.
 */
function addSway(m: THREE.Material, kind: string, protoH: number, flutter: boolean): void {
  const prev = m.onBeforeCompile.bind(m);
  m.onBeforeCompile = (shader, renderer) => {
    prev(shader, renderer);
    sceneShader(m, shader, renderer); // если prev — не свой шейдер (уже подмешано — пропустит)
    if(kind.endsWith('-bark')) {
      // У земли кора темнее и холоднее. Верхний слой старой сосны рыжеет.
      shader.fragmentShader=shader.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying float vTrunk;')
        .replace('#include <map_fragment>', `#include <map_fragment>
          diffuseColor.rgb *= mix(vec3(.58,.62,.65),vec3(1.),smoothstep(0.,2.3,vTrunk));
          ${kind==='pine-bark' ? 'diffuseColor.rgb *= mix(vec3(.82,.84,.9),vec3(1.37,1.04,.83),smoothstep(2.4,8.6,vTrunk));':''}
        `);
      shader.vertexShader=shader.vertexShader
        .replace('#include <common>', '#include <common>\nvarying float vTrunk;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvTrunk=position.y;');
    }
    Object.assign(shader.uniforms, WIND.uniforms); // по ссылке: время и порывы обновляет updateWind
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\n${WIND_GLSL}`)
      .replace('#include <project_vertex>', /* glsl */ `
        vec4 mvPosition = vec4(transformed, 1.0);
        vec2 treeXZ = vec2(0.0);
        #ifdef USE_INSTANCING
          mvPosition = instanceMatrix * mvPosition;
          treeXZ = instanceMatrix[3].xz;
        #endif
        {
          float hn = clamp(transformed.y / ${protoH.toFixed(1)}, 0.0, 1.1);
          float g = windGustAt(treeXZ);
          float ph = dot(treeXZ, vec2(0.37, 0.53));
          float along = 0.12 * g * g + 0.13 * g * sin(uWindTime * 1.3 + ph);
          float across = 0.05 * g * sin(uWindTime * 0.9 + ph * 1.7);
          vec2 d = (uWindDir * along + vec2(-uWindDir.y, uWindDir.x) * across) * (hn * hn);
          ${flutter ? `
          float fl = 0.018 * g * length(transformed.xz);
          d += uWindDir * (fl * sin(uWindTime * 3.7 + ph * 3.1 + transformed.y * 1.3));
          mvPosition.y += 0.6 * fl * sin(uWindTime * 4.3 + ph + transformed.x * 2.0);` : ''}
          mvPosition.xz += d;
        }
        mvPosition = modelViewMatrix * mvPosition;
        gl_Position = projectionMatrix * mvPosition;`);
  };
  // у программ шейдера разный текст (высота, дрожь, снег у хвои) — разные ключи кэша
  m.customProgramCacheKey = () => `tree-sway:${kind}:${protoH}:${flutter}`;
}

function canvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')!];
}

function toTexture(c: HTMLCanvasElement, srgb = true): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** Еловая лапа сверху: стебель слева направо, боковые веточки вперёд, густая короткая хвоя. */
function spruceNeedleTexture(): THREE.CanvasTexture {
  const W = 256;
  const H = 128;
  const [c, g] = canvas(W * 2, H * 2);
  g.scale(2, 2);
  const r = rng(11);
  const greens = ['#1a3022', '#1f3828', '#24412d', '#2a4933', '#30523a'];
  const tips = ['#3e6847', '#47744f'];
  g.lineCap = 'round';
  const needle = (x: number, y: number, a: number, len: number, col: string) => {
    g.strokeStyle = col;
    g.lineWidth = 1 + .68 * r();
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
    g.stroke();
  };
  const twig = (x0: number, y0: number, ang: number, len: number, density: number) => {
    g.strokeStyle = '#4a3828';
    g.lineWidth = 1.6;
    g.beginPath();
    g.moveTo(x0, y0);
    g.lineTo(x0 + Math.cos(ang) * len, y0 + Math.sin(ang) * len);
    g.stroke();
    const steps = Math.max(2, Math.floor(len / 2.1));
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = x0 + Math.cos(ang) * len * t;
      const y = y0 + Math.sin(ang) * len * t;
      for (let k = 0; k < density; k++) {
        const s = k % 2 ? 1 : -1;
        const a = ang + s * (0.75 + r() * 0.7);
        const col = t > 0.82 && r() < 0.6 ? tips[Math.floor(r() * tips.length)] : greens[Math.floor(r() * greens.length)];
        needle(x, y, a, 4.5 + r() * 4, col);
      }
    }
  };
  const cy = H / 2;
  for (let x = 12; x < W - 18; x += 7 + r() * 6) {
    const u = x / W;
    const maxHalf = (H / 2 - 7) * Math.pow(Math.sin(Math.PI * Math.min(1, 0.12 + u * 0.95)), 0.7);
    for (const side of [-1, 1]) {
      const ang = side * (0.65 + r() * 0.25);
      const len = (maxHalf / Math.sin(Math.abs(ang))) * (0.6 + r() * 0.4);
      twig(x, cy + (r() - 0.5) * 2, ang, len, 2);
    }
  }
  twig(2, cy, -0.01, W - 10, 3);
  return toTexture(c);
}

/** Ажурная ветка сосны. Край формируют пучки игл, между ними просвечивает небо. */
function pineClumpTexture(): THREE.CanvasTexture {
  const size = 320;
  const [canvasEl, g] = canvas(size, size);
  const r = rng(239);
  const greens = ['#23362b', '#304535', '#425a40', '#35483b', '#4a5d48', '#677966'];
  g.lineCap = 'round';
  function stroke(x: number, y: number, u: number, v: number, w: number, color: string) {
    g.strokeStyle = color;
    g.lineWidth = w;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(u, v);
    g.stroke();
  }
  for (let i = 0; i < 13; i++) {
    const a = i * 2.4 + r() * .47;
    const len = r() * 68 + 56;
    const x = Math.cos(a) * len, y = Math.sin(a) * len * .72;
    stroke(160, 160, 160 + x, 160 + y, 4, '#433c32');
    for (let j = 0; j < 11; j++) {
      const t = .16 + .08 * j, u = 160 + x * t, v = 160 + y * t;
      const dir = a + (j % 2 ? 1 : -1) * (.26 + r() * .98);
      const tx = u + Math.cos(dir) * 24, ty = v + Math.sin(dir) * 22;
      stroke(u, v, tx, ty, 2, '#4e4b38');
      for (let k = 0; k < 32; k++) {
        const d = dir + r() * 3.6 - 1.8;
        const h = 6 + r() * 21;
        stroke(tx, ty, tx + Math.cos(d) * h, ty + Math.sin(d) * h, 1.25, greens[Math.floor(r() * greens.length)]);
      }
    }
  }
  return toTexture(canvasEl);
}
