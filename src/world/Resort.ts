import * as THREE from 'three';
import type { Buildings } from './Buildings';
import { firstBarn, lodge, firstContainer, buildings } from './BuildingList';
import { Kit, type P2 } from './Kit';
import { finishBarn } from './BarnFinish';
import { CabinDetails } from './CabinDetails';
import { windrow } from './Powder';
import { trailStrip, winterTrail } from './WinterTrail';
import { Birches } from './Birches';
import type { AABB } from './Level';
import { sceneShader, addLamp, SceneLamp, type Halo } from './SceneLight';
import { applyWorldUV, type Surfaces } from './Surfaces';
import { terrainHeight } from './Terrain';
import {
  cabins,
  promenade,
  COURT_Y,
  BEACH_RISE,
  BEACH_STAIR_Z,
  BEACH_FOOT_X,
  BEACH_TOP_X,
} from './ResidenceLayout';

const V = THREE.Vector3;

// У снеговой шапки свой силуэт и мягкий свес над краем крыши.
function roofSnow(w: number, d: number, seed: number) {
  const geo = new THREE.BoxGeometry(w, .166, d, 12, 2, 14);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const edge = Math.max(Math.abs(x) * 2 / w, Math.abs(z) * 2 / d);
    const wave = .023 * Math.sin(seed + x * 2.71 + z * 3.2) + .019 * Math.cos(x * 6.78 + z * 1.74);
    const rim = edge > .999 ? 1 : 0;
    const swelling = rim * (.046 * (1 - (y / .083) ** 2) + wave);
    pos.setXYZ(i, x + swelling * x * 2 / w,
      y + wave * (y > 0 ? 1 : .35) - rim * .041, z + swelling * z * 2 / d);
  }
  geo.computeVertexNormals();
  return geo;
}
const dark = 0x242830;
const amber = 0xffb465;

export function resortSign(title: string) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 88;
  const g = c.getContext('2d')!;
  g.fillStyle = '#153338';
  g.fillRect(0, 0, 512, 88);
  g.strokeStyle = '#c2a272';
  g.lineWidth = 3;
  g.strokeRect(5, 5, 502, 78);
  g.font = 'bold 34px Arial';
  g.textAlign = 'center';
  g.fillStyle = '#fff7d9';
  g.fillText(title, 256, 56, 475);
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  const sign = new THREE.MeshBasicMaterial({ map, toneMapped: false });
  sign.userData.fall = 2;
  return sign;
}

// Все настилы и ступени имеют физическую опору. Геометрия объединяется по материалу.
export class Resort {
  readonly trees: P2[] = [];
  readonly pines: [number, number, number, number][] = [];
  private blue = new THREE.MeshStandardMaterial({ color: 0x18619a, metalness: 0.3, roughness: 0.36 });
  private paint = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.73 });
  private k = new Kit(this.paint);
  private steel = new THREE.MeshStandardMaterial({ color: dark, metalness: 0.37, roughness: 0.54 });
  private recess = new THREE.MeshStandardMaterial({ color: 0x171b23, roughness: 0.98 });
  private warm = new THREE.MeshBasicMaterial({ color: 0xffcf88 });
  private window = this.s.cabinGlass(true);
  private details = new CabinDetails(this.s);
  private timber = this.s.material('larch', 0xffe6ce);
  private roof = this.timber.clone();
  private post = this.s.material('cladding', 0x997059).clone();
  private wood = this.s.material('planks', 0xb39784);
  private frosty = this.s.material('planks', 0xc2cbce).clone();
  private snow = this.s.material('snow');
  private board = this.frosty.clone();
  private wall = this.s.material('profile', 0x8c939b);
  private stone = this.s.material('tiles', 0x515969);
  private fall = { value: 0 };
  constructor(
    private s: Surfaces,
    private halos: Halo[],
    private buildings: Buildings
  ) {
    this.post.userData.fall = 2;
    this.steel.userData.fall = 2;
    this.roof.userData.fall = 3;
    // Иней скрывает цвет доски, оставляя фактуру на поверхности.
    this.frosty.map = this.snow.map;
    this.frosty.userData.powder = true;
    this.frosty.normalScale.set(.66, .66);
    // Вдали шов уже пикселя. Интегрируем его по ширине пикселя вместо сотен тонких брусков.
    this.board.copy(this.frosty);
    this.board.onBeforeCompile = (sh, renderer) => {
      sceneShader(this.board, sh, renderer);
      if (!sh.vertexShader.includes('vSlPos')) return;
      sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', `
        #include <map_fragment>
        float boardId = (vSlPos.x + 16.75) / .285;
        float px = max(.001, fwidth(boardId));
        float seam = abs(fract(boardId + .5) - .5);
        float shade = 1. - smoothstep(.005, .029 + px * .62, seam);
        float grain = .5 + .5 * sin(floor(boardId) * 723.215);
        float scuff = .5 + .5 * sin(vSlPos.z * 11. + 2. * sin(vSlPos.x * 2.1));
        diffuseColor.rgb *= 1. - ( .055 * grain + shade * (.4 + .24 * scuff) * min(1., .055 / px) ) * (1. - smoothstep(.26, .72, px));
      `);
    };
    winterTrail(this.board, true);
    this.s.shine(this.steel);
  }
  private homes: { id: number; kit: Kit; start: number; end: number; base: number }[] = [];

  private unit(id: number, build: () => void, base = 0) {
    const start = this.halos.length, prev = this.k;
    this.k = new Kit(this.paint);
    build();
    this.homes.push({ id, kit: this.k, start, end: this.halos.length, base });
    this.k = prev;
  }

  build(group: THREE.Group, ray: THREE.Object3D[], colliders: AABB[]) {
    // Геометрия, опоры и огни одной зоны смещаются вместе. Местные координаты
    // пляжа и горок отсчитываются от площади возле дверей, как и у домов.
    let firstLight = this.halos.length;
    const flush = (base = 0) => {
      const area = base ? new THREE.Group() : group;
      this.k.flush(area, area, ray);
      if (base) {
        area.position.y = base;
        group.add(area);
        for (const c of this.k.colliders) {
          c.minY += base;
          c.maxY += base;
        }
        for (let i = firstLight; i < this.halos.length; i++) this.halos[i].y += base;
      }
      firstLight = this.halos.length;
      colliders.push(...this.k.colliders);
      this.k = new Kit(this.paint);
    };
    this.overlook();
    this.boardwalk();
    flush();
    this.gateway();
    flush();
    this.residences();
    flush(COURT_Y);
    this.beach();
    this.park();
    flush(COURT_Y);
    for (const [x, z, y, scale] of this.pines) this.drift(x, y, z, .77 * scale, .26 * scale, .68 * scale);
    flush();
    // Ореолы уже подняты общим flush соответствующей зоны.
    for (const { id, kit, start, end, base } of this.homes) {
      const area = new THREE.Group();
      area.position.y = base;
      kit.flush(area, area, ray);
      area.traverse((o) => {
        if (!(o instanceof THREE.Mesh)) return;
        const m = o.material;
        if (m === this.warm || m === this.window) o.userData.fall = 1;
        if (m === this.steel || m === this.post) o.userData.fall = 2;
        if (m === this.snow || m === this.roof) o.userData.fall = 3;
      });
      group.add(area);
      for (const c of kit.colliders) { c.minY += base; c.maxY += base; }
      colliders.push(...kit.colliders);
      this.buildings.register(id, [area], kit.colliders, start, end);
      // Фонарь на веранде освещает обшивку, ступени и сугроб перед домом.
      // Его питание и ореол выключаются вместе при повреждении здания.
      if (id >= firstBarn) for (let i = start; i < end; i++) {
        const {x, y, z} = this.halos[i];
        const power = id >= firstContainer ? 4.2 : 3.4;
        const lamp = addLamp(new SceneLamp(0xffbe80, power, 5.6));
        lamp.position.set(x, y - .12, z);
        this.buildings.parts[id].power.push(on => { lamp.intensity = on ? power : 0; });
      }
    }
    this.homes.length = 0;
  }
  update(time: number) {
    this.fall.value = time;
  }
  private box(
    m: THREE.Material,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    collide = false
  ) {
    this.k.box(this.k.S, m, x - w / 2, x + w / 2, y, y + h, z - d / 2, z + d / 2, {
      collide,
      uv: m === this.window || m.userData.panelUV ? undefined : m === this.wall ? 2.45 : 1.8,
    });
  }
  private color(geo: THREE.BufferGeometry, tint: number, solid = false) {
    this.k.S.add(this.paint, this.k.paint(geo, tint), solid, true);
  }
  private glow(x: number, y: number, z: number, r = 0.105) {
    this.k.S.add(this.warm, new THREE.SphereGeometry(r, 8, 6).translate(x, y, z), false, false);
    this.halos.push({ x, y, z, size: r * 10, color: amber, strength: 0.64 });
  }
  private sign(x: number, y: number, z: number, label: string, face: 's' | 'w' | 'n' | 'e', w = 3) {
    this.k.plane(this.k.S, resortSign(label), w, w * 0.172, x, y, z, face);
  }
  private rail(a: P2, b: P2, y: number, endY = y, solid = true) {
    const k = this.k,
      len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const n = Math.ceil(len / 2.1);
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      this.box(
        this.timber,
        a[0] + (b[0] - a[0]) * t,
        y + (endY - y) * t,
        a[1] + (b[1] - a[1]) * t,
        0.12,
        1.08,
        0.12
      );
    }
    for (const dy of [0.31, 0.65, 1.02, 1.092]) {
      const p = new V(a[0], y + dy, a[1]),
        q = new V(b[0], endY + dy, b[1]);
      k.beam(
        k.S,
        dy > 1.08 ? this.snow : dy > 1 ? this.timber : this.steel,
        p,
        q,
        dy > 1 ? 0.13 : 0.041,
        dy > 1.08 ? 0.034 : dy > 1 ? 0.115 : 0.04
      );
    }
    if (solid && y === endY) k.segCollide(a, b, y, y + 1.09, 0.12);
  }
  // Координаты первой кромки, направление подъёма и длина пролёта.
  private steps(
    x: number,
    z: number,
    dx: number,
    dz: number,
    width: number,
    low: number,
    high: number,
    n: number,
    detailed = false
  ) {
    for (let i = 0; i < n; i++) {
      const y = low + ((high - low) * (i + 1)) / n;
      const cx = x + (dx * (i + 0.5)) / n,
        cz = z + (dz * (i + 0.5)) / n;
      const w = dx ? Math.abs(dx) / n : width,
        d = dz ? Math.abs(dz) / n : width;
      const bottom = (n > 10 && dx !== 0) || low === 0 ? low : y - 0.245;
      if (!detailed) {
        this.box(this.wood, cx, bottom, cz, w, y - 0.025 - bottom, d);
        this.box(this.frosty, cx, y - 0.025, cz, w, 0.025, d);
      }
      this.k.addCol(cx - w / 2, cx + w / 2, low - 0.05, y, cz - d / 2, cz + d / 2);
    }
  }
  private deck(x: number, z: number, w: number, d: number, y: number) {
    this.box(this.wood, x, y - 0.22, z, w, 0.16, d);
    if (w > 50) {
      // У края настила снег мягко уходит к опорам, входы на крыльцо остаются открытыми.
      for (let i = 0; i < 6; i++) {
        const a = 58 - i * 14;
        for (const [left, right] of [[a - 5.41, a - 1.26], [a + 1.26, a + 5.39]]) {
          const lip = z - d * .5;
          this.k.S.add(this.snow, windrow([[left, lip], [right, lip]], y, -1, .84), false, false);
        }
      }
      for (let i = 1; i < w - 1; i += 1.64) {
        const u = x - w / 2 + i;
        this.drift(u, y, z + d / 2 - .025, 1.24, .085 + .042 * Math.sin(u), .22 + .075 * Math.cos(u));
      }
    }
    this.box(w > 50 ? this.board : this.frosty, x, y - 0.06, z, w, 0.06, d, true);
  }
  private lamp(x: number, z: number, y: number) {
    this.box(this.steel, x, y, z, 0.14, 2.38, 0.14, true);
    this.box(this.steel, x, y + 2.35, z, 0.38, 0.07, 0.38);
    this.glow(x, y + 2.55, z, 0.16);
    this.box(this.steel, x, y + 2.7, z, 0.43, 0.09, 0.43);
    this.box(this.snow, x, y + 2.79, z, 0.44, 0.055, 0.44);
  }
  private overlook() {
    const k = this.k;
    this.box(this.stone, 52.3, -0.08, -50.1, 19.8, 3, 9.9, true);
    this.box(this.snow, 52.3, 2.92, -50.1, 19.88, 0.08, 9.97, true);
    this.deck(52.3, -46.5, 19.7, 2.45, 3.04);
    this.rail([42.57, -45.37], [62.08, -45.37], 3.04);
    this.rail([62.08, -45.37], [62.08, -54.4], 3);
    // Намёт под ограждением закрывает стык цоколя с крутым склоном.
    k.S.add(this.snow, windrow([[62.18,-51.5],[62.18,-54.76]], 3, 1, 1.65, 1.58), false, false);
    this.rail([42.57, -45.37], [42.57, -54.4], 3);
    for (const x of [51.8, 55.7, 59.6]) {
      this.color(new THREE.TorusGeometry(0.343, 0.068, 7, 32).translate(x, 1.31, -45.02), 0xf0592d);
      for (let j = 0; j < 4; j++)
        this.color(
          new THREE.TorusGeometry(0.343, 0.072, 6, 5, 0.36)
            .rotateZ((j * Math.PI) / 2 - 0.18)
            .translate(x, 1.31, -45.02),
          0xf2eee6
        );
      this.box(this.steel, x, 1.5, -45.09, 0.06, 0.36, 0.15);
    }
    // Завеса из тонких струй, вылет к чаше и пена на поверхности.
    const film = new THREE.ShaderMaterial({
      uniforms: { clock: this.fall },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      vertexShader:
        'varying vec2 v; void main(){v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: [
        'varying vec2 v; uniform float clock;',
        'float random(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}',
        'void main(){float y=v.y+clock*1.25; float u=v.x+.005*sin(35.*y+v.x*19.);',
        'float a=random(floor(vec2(u*109.,y*16.))); float b=random(floor(vec2(u*192.,y*41.)));',
        'float foam=1.-smoothstep(.0,.28,v.y);',
        'gl_FragColor=vec4(mix(vec3(.12,.38,.43),vec3(.82,.98,1.),.6*a+.25*b+.13*foam),.22+.33*a+.14*b+.22*foam);',
        '#include <tonemapping_fragment>',
        '#include <colorspace_fragment>',
        '}',
      ].join('\n'),
    });
    this.box(this.steel, 47.5, 2.64, -44.98, 3.9, 0.15, 0.46);
    const sheet = new THREE.PlaneGeometry(3.64, 2.58, 20, 16),
      pos = sheet.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const drop = 1 - sheet.attributes.uv.getY(i);
      pos.setXYZ(
        i,
        47.5 + pos.getX(i) * (1 + 0.05 * drop),
        2.72 - 2.59 * drop,
        -44.8 + 1.26 * Math.sqrt(drop)
      );
    }
    sheet.computeVertexNormals();
    k.S.add(film, sheet, false, false);
    for (let i = 0; i < 17; i++)
      k.S.add(
        film,
        new THREE.SphereGeometry(0.19, 7, 5)
          .scale(1, 0.7, 1.45)
          .translate(45.65 + i * 0.23, 0.16, -43.54 + 0.12 * Math.sin(i)),
        false,
        false
      );
    // Та же подпорная стена и снежная кромка, что под настилом у водопада.
    // Заворот к торцу аэро-гидро закрывает короткий путь под площадью.
    const wall = (x0: number, x1: number, z0: number, z1: number, top: number) => {
      k.box(k.S, this.stone, x0, x1, -0.08, top - 0.08, z0, z1, { collide: true, uv: 2 });
      k.box(k.S, this.snow, x0 - 0.035, x1 + 0.035, top - 0.08, top, z0 - 0.035, z1 + 0.035, {
        collide: true,
        uv: 2,
      });
    };
    wall(62.14, 68.53, -48.04, -47.54, 3);
    wall(68, 68.53, -47.54, -21.54, 3);
    wall(62.75, 68.54, -21.57, -19.55, 3.8);
    wall(62.75, 64.04, -19.55, -16.47, 3.8);
    k.box(k.S, this.stone, 64.04, 68.54, 0, COURT_Y, -19.55, -16.47, { collide: true, uv: 2 });
    for (const [x, z] of [
      [64, -50.5],
      [66.94, -49.65],
      [70.32, -45.67],
      [72.8, -42.33],
      [69.7, -38.7],
      [73.1, -34],
      [70.6, -29.22],
      [72.32, -25.1],
      [78.4, -30],
      [78.72, -43.05],
    ]) {
      this.pines.push([x, z, terrainHeight(x, z) - 0.06, 1.02 + 0.18 * Math.sin(z)]);
    }
    for (const [x, z] of [
      [69.7, -32.1],
      [71.5, -47.7],
      [70.9, -36.94],
      [72.67, -28.27],
    ])
      this.birch(x, z, terrainHeight(x, z) - 0.06, z);
  }
  private boardwalk() {
    for (let j = 0; j < 2; j++) {
      const y = j ? 5.3 : 3,
        z = j ? -74 : -56;
      this.deck(25, z, 83.5, 2.5, y);
      if (!j) this.rail([-15.85, z + 1.16], [40.6, z + 1.16], y);
      for (let i = 0; i < 6; i++) {
        const id = firstBarn + i + j * 6;
        const { x, z: center } = buildings[id];
        this.unit(id, () => {
          this.house(x, center, y, 0, 1 + i + j * 6);
          this.deck(x, z - 1.82, 2.2, 1.16, y);
          this.steps(x, z - 2.4, 0, -1.5, 2.17, y, y + 0.63, 3, id === firstBarn);
        });
        if (i !== 3) this.trees.push([x - 5.22, z - 6.1]);
        this.trees.push([x + 4.8, z - (id === firstBarn ? 13.45 : 10.65)]);
        this.birch(x + 5.18, z - 3.84, y - 0.06, i + j);
        if (i % 2 === 0) this.lamp(x - 3.7, z - 1.54, y - 0.14);
      }
    }
    for (const x of [65, 9]) {
      this.deck(x, -62, 2.45, 10, 3);
      for (const side of [-1, 1]) {
        const u = x + side * 1.225;
        this.k.S.add(this.snow, windrow([[u,-57.48],[u,-66.96]], 3, side, 1.17), false, false);
        for (let i = 0; i < 8; i++) this.drift(u + side * (.33 + .14 * Math.sin(i*2.7)), 2.9, -58.2 - i * 1.18, .64, .21, 1.12);
      }
      this.steps(x, -67, 0, -6, 2.5, 3, 5.3, 12);
      this.rail([x + 1.3, -67], [x + 1.3, -73], 3, 5.3, false);
    }
    for (const x of [-14, -6, 1, 16, 23, 47, 56]) this.trees.push([x, -51.8]);
    for (const x of [-9, 1, 12, 22, 44.7, 51.9, 60.9])
      this.birch(x, -53.8, x > 42 ? 2.95 : terrainHeight(x, -53.8), Math.round(x));
    for (let i = 0; i < 14; i++) {
      if (i < 7) this.trees.push([69.22 + Math.sin(i) * 0.45, -83 + i * 3.98]);
      this.trees.push([-15 + i * 6.28, -86 + Math.sin(i)]);
    }
    this.unit(1, () => {
      for (const x of [5, 10, 15, 20]) {
        this.box(this.steel, x, 1.5, -41.99, 2.3, 0.89, 0.24);
        this.box(this.window, x, 1.57, -42.14, 2.16, 0.75, 0.05);
        this.box(this.steel, x, 1.56, -42.18, 0.06, 0.78, 0.06);
        this.box(this.snow, x + 1.45, 2.95, -42.18, 0.92, 0.6, 0.54);
        this.color(
          new THREE.CylinderGeometry(0.235, 0.235, 0.05, 12)
            .rotateX(Math.PI / 2)
            .translate(x + 1.32, 3.25, -42.47),
          0x6e737a
        );
        for (let i = -2; i < 3; i++) this.box(this.steel, x + 1.32, 3.25 + i * 0.075, -42.5, 0.4, 0.018, 0.02);
      }
    });
  }
  private drift(x: number, y: number, z: number, w: number, h: number, d: number) {
    const geo = new THREE.SphereGeometry(1, 13, 6, 0, Math.PI * 2, 0, Math.PI * .61);
    const a = geo.attributes.position;
    for (let i = 0; i < a.count; i++) {
      const px = a.getX(i), pz = a.getZ(i);
      const k = .94 + .18 * Math.sin(x + px * 6.5 + pz * 7.3) + .08 * Math.cos(z + px * 9.5 - pz * 4.3);
      a.setXYZ(i, x + px * w * k, y - .018 + a.getY(i) * k * h - (a.getY(i) < 0 ? .17 : 0), z + pz * d * k);
    }
    geo.computeVertexNormals();
    applyWorldUV(geo, new V(), 1.65);
    this.k.S.add(this.snow, geo, false, false);
  }
  private birches = new Birches();
  private birch(x: number, z: number, y: number, seed: number) {
    this.birches.build(this.k, x, y, z, seed);
    this.k.addCol(x - .16, x + .16, y, y + 7.6, z - .16, z + .16);
    // Намёт у основания сглаживает переход от ствола к снегу.
    this.drift(x, y, z, .69, .21, .53);
  }
  // Локальная ось +Z направлена с веранды к дорожке. Восточные дома развёрнуты к пляжу.
  // Each pane owns its own collision strips, including rotated container façades.
  private pane(a: P2, b: P2, bottom: number, top: number, side = false) {
    const k = this.k, start = k.colliders.length;
    k.segCollide(a, b, bottom, top, .055, 1);
    const gate = {x:(a[0]+b[0])/2, z:(a[1]+b[1])/2, side};
    for (let i=start;i<k.colliders.length;i++) k.colliders[i].gate = gate;
  }
  private frontage(at:(u:number,v:number)=>P2, u:number, v:number, w:number, bottom:number, top:number) {
    for (let i=-2; i<=2; i++) this.pane(at(u+(i-.5)*w/5,v),at(u+(i+.5)*w/5,v),bottom,top);
  }
  private house(x: number, z: number, y: number, quarter: number, id: number, log = false) {
    const k = this.k,
      ang = (quarter * Math.PI) / 2,
      c = Math.round(Math.cos(ang)),
      s = Math.round(Math.sin(ang));
    const at = (u: number, v: number): P2 => [x + c * u + s * v, z - s * u + c * v];
    const p = (u: number, h: number, v: number) => {
      const [a, b] = at(u, v);
      return new V(a, y + h, b);
    };
    const box = (
      m: THREE.Material,
      u: number,
      h: number,
      v: number,
      w: number,
      H: number,
      d: number,
      solid = false
    ) => {
      const [a, b] = at(u, v);
      this.box(m, a, y + h, b, c ? w : d, H, c ? d : w, solid);
    };
    const w = log ? 4.6 : 3.13,
      roof = log ? 5.3 : 3.58;
    const floor = 0.63;
    const wall = id ? this.wall : this.timber;
    // Контур дома оставляем прежним. За порталом — ниша глубиной 1,5 м.
    box(wall, 0, .51, -3.78, w * 2, roof - .51, .24, true);
    box(this.details.floor, 0, .5, -.72, w * 2 - .64, .13, 6, true);
    this.frontage(at,0,2.28,w*2-.64,y+floor,y+3.12);
    for (const i of [-1,1]) {
      const u = i * (w-.16);
      box(wall, u, .51, -3.085, .32, roof-.51, 1.15, true);
      box(wall, u, .51, .205, .32, roof-.51, .79, true);
      box(wall, u, .51, -1.35, .32, .7, 2.32);
      box(wall, u, 2.67, -1.35, .32, roof-2.67, 2.32);
      this.pane(at(i*(w+.085),-2.51),at(i*(w+.085),-.19), y+1.21,y+2.67,true);
    }
    for (const i of [-1, 1]) {
      box(wall, i * (w - .16), .51, 1.4, .32, roof - .51, 1.6, true);
      box(this.post, i * (w - .09), .56, 2.23, .18, roof - .56, .17);
      box(this.steel, i * (w + .015), .54, -3.84, .04, roof - .54, .14);
      box(this.roof, i * (w + .025), roof - .11, -.83, .16, .15, 6.38);
    }
    box(this.timber, 0, 3.12, 1.39, w * 2 - .64, roof - 3.12, 1.62);
    this.details.lounge(box, id, 0, 2.28, .63, w * 2 - .64, 2.49, 4.36,
      (m,g)=>k.S.add(m,g.rotateY(ang).translate(x,y,z),false,true));
    // Warm inner lining, clear of the two opposite window openings.
    box(this.details.lining,0,roof-.112,-.72,w*2-.6,.08,5.96);
    box(this.details.lining,0,3.12,-3.58,w*2-.63,roof-3.12,.036);
    for(const v of [-3.34,-1.69,-.04,1.61])
      box(this.details.lining,0,roof-.24,v,w*2-.63,.134,.15);
    for(const i of [-1,1]) {
      const u=i*(w-.335);
      box(this.details.lining,u,.63,-3.085,.035,roof-.63,1.15);
      box(this.details.lining,u,.63,1.00,.035,roof-.63,2.38);
      box(this.details.lining,u,.63,-1.35,.035,.58,2.32);
      box(this.details.lining,u,2.67,-1.35,.035,roof-2.67,2.32);
      box(this.post,u,1.15,-1.35,.32,.06,2.36);
    }
    const sign=id%2?1:-1;
    k.segCollide(at(-1.6*sign,-2.96),at(.57*sign,-2.96),y+.63,y+1.24,.65);
    k.segCollide(at(.85*sign,-2.99),at(1.88*sign,-2.99),y+.63,y+1.22,.55,2);
    this.s.windows.add(log ? lodge : firstBarn + id - 1, at(0, 2.28),
      (log ? COURT_Y : y) + 1.875, [s, c], w * 2 - .64, 2.49);
    if (id === 1) {
      // Размеры опоры сохраняются с учётом толщины отдельных досок.
      k.addCol(x - w - .09, x + w + .09, y + .39, y + floor, z + 2.1, z + 4);
      box(this.timber, 0, .39, 3.05, w * 2 + .18, .19, 1.9);
      finishBarn(k, this.s, x, y, z);
    } else box(this.timber, 0, .39, 3.05, w * 2 + .18, .24, 1.9, true);
    box(this.wood, 0, 0.38, -0.88, 2 * w + 0.2, 0.13, 6.2);
    // Веранды на металлических сваях с крестовыми связями и светом под свесом.
    for (const i of [-1, 1]) {
      const u = i * (w - 0.12);
      for (const v of [-3.55, 1.97, 3.83]) box(this.steel, u, -0.25, v, 0.115, 0.65, 0.115);
      k.beam(k.S, this.steel, p(u, 0.39, 1.95), p(u, -0.19, 3.83), 0.06, 0.06);
      k.beam(k.S, this.steel, p(u, -0.19, 1.95), p(u, 0.39, 3.83), 0.06, 0.06);
      if (id === 1) {
        k.segCollide(at(u, 2.2), at(u, 3.86), y + floor, y + floor + 1.09, .12);
        k.segCollide(at(u, 3.87), at(1.13 * i, 3.87), y + floor, y + floor + 1.09, .12);
      } else {
        box(this.post, u, floor, 3.85, 0.18, roof - floor, 0.18);
        this.rail(at(u, 2.2), at(u, 3.86), y + floor);
        this.rail(at(u, 3.87), at(1.13 * i, 3.87), y + floor);
      }
      const bulb = p(1.62 * i, roof - 0.33, 3.14);
      box(this.steel, 1.62 * i, roof - 0.32, 3.14, 0.058, 0.7, 0.058);
      this.glow(bulb.x, bulb.y, bulb.z, id === 1 ? .11 : .133);
      // Боковое окно с металлической коробкой, отливом и тонкой шапкой снега.
      for (const edge of [-2.54,-.16]) box(this.steel, i*(w+.035),1.18,edge,.086,1.53,.08);
      box(this.window, i * (w + .085), 1.255, -1.35, .035, 1.38, 2.32);
      this.s.sides.add(log ? lodge : firstBarn + id - 1, at(i * (w + .085), -1.35),
        (log ? COURT_Y : y) + 1.945, [c*i, -s*i], 2.32, 1.38);
      box(this.steel, i * (w + .115), 1.255, -1.35, .042, 1.38, .054);
      box(this.post, i * (w + .078), 1.135, -1.35, .225, .067, 2.58);
      box(this.post, i * (w + .085), 2.68, -1.35, .24, .076, 2.61);
    }
    if (log) for (let i = 0; i < 19; i++) {
      for (const sign of [-1, 1]) {
        if (i<3 || i>8) box(this.wood, sign*w,.65+i*.24,-.86,.17,.17,6.15);
        else for (const v of [-3.23,1]) box(this.wood,sign*w,.65+i*.24,v,.17,.17,v<0?1.39:2.37);
      }
    }
    for (let i = -2; i <= 2; i++) {
      const t = i * 1.09;
      box(this.roof, t, roof + (w - Math.abs(t)) * .36 - .14, 3.34, .095, .14, 2.36);
    }
    for (const i of [-1, 1]) {
      const lng = w + 0.45,
        rise = lng * 0.36;
      const shape = new THREE.Shape();
      shape.moveTo(-w, roof - 0.05);
      shape.lineTo(0, roof + rise - 0.09);
      shape.lineTo(w, roof - 0.05);
      shape.closePath();
      if (i === 1) {
        const g = new THREE.ExtrudeGeometry(shape, { depth: 6.14, bevelEnabled: false });
        g.translate(0, 0, -3.91);
        applyWorldUV(g, new V(), 2.45);
        k.S.add(wall, g.rotateY(ang).translate(x, y, z), true, true);
      }
      for (const layer of [0, 0.16]) {
        const geom = layer ? roofSnow(Math.hypot(lng, rise) + .14, 9.08, id + i)
          : new THREE.BoxGeometry(Math.hypot(lng, rise) + .06, .21, 8.94);
        applyWorldUV(geom, new V(), 2);
        geom
          .rotateZ(-i * Math.atan(0.36))
          .translate((i * lng) / 2, roof + rise * 0.5 + layer, 0)
          .rotateY(ang)
          .translate(x, y, z);
        k.S.add(layer ? this.snow : this.roof, geom, true, true);
      }
      k.beam(k.S, this.steel, p(0, roof + rise, 4.49), p(i * lng, roof, 4.49), 0.145, 0.17);
    }
    box(this.roof, 0, roof - 0.18, 3.9, w * 2, 0.24, 0.21);
    box(this.steel, -w * 0.58, roof + 0.25, -1.4, 0.34, 1.32, 0.34);
    box(this.post, -w * 0.58, roof + 1.57, -1.4, 0.46, 0.085, 0.46);
    if (id) {
      this.sign(x, y + 3.26, z + 4.035, 'БАРНХАУС    ' + String(id).padStart(2, '0'), 's', 2.08);
    } else {
      const [a, b] = at(0, 5.5);
      this.steps(a, b, -s * 1.5, -c * 1.5, 2.14, y, y + 0.63, 3);
    }
  }
  private gateway() {
    // Из бассейна нет наружного подъёма. Выход на площадь — через верхний этаж БК.
    const k = this.k;
    const footprint: P2[] = [
      [62.72, -16.55],
      [79, -16.55],
      [79, -1.55],
      [60.69, -1.55],
      [60.88, -5.64],
    ];
    k.prism(k.S, this.s.material('tiles', 0xd0d5d9), footprint, 2.52, 2.814, { solid: true, uv: 1.25 });
    k.polyCollide(footprint, 2.52, 2.8);
    this.box(this.wood, 73.75, 0, -9.06, 10.5, 2.52, 14.95, true);
    for (const z of [-15.95, -8, -2.14]) this.box(this.steel, 63.29, 0, z, 0.21, 2.52, 0.21, true);
    this.rail([61.14, -1.69], [75.55, -1.69], COURT_Y);
    // Вровень с площадью, без спуска перед входами в РЗ.
    this.box(this.s.material('tiles', 0xd0d5d9), 81.2, 2.765, -9.05, 4.42, 0.049, 14.99);
    this.unit(2, () => {
      this.sign(61.11, 5.54, -3.5, 'БАННЫЙ КОМПЛЕКС', 'e', 2.81);
      this.sign(62.65, 5.56, -13.35, 'АЭРО • ГИДРО', 'e', 2.2);
    });
    // Невысокое крыльцо вдоль стекла, скамья и урна у двери.
    k.seg(k.S, this.frosty, [63.6, -16.46], [61.82, -5.8], 2.806, 2.936, 1.66, { collide: true, uv: 1.9 });
    for (const z of [-14.95, -15.99]) {
      this.box(this.steel, 64.16, 2.8, z, 0.41, 0.42, 0.07);
      this.box(this.steel, 63.95, 2.8, z, 0.063, 0.87, 0.073);
    }
    for (let i = 0; i < 3; i++) {
      this.box(this.timber, 63.96 + 0.16 * i, 3.21, -15.47, 0.14, 0.07, 1.54);
      this.box(this.timber, 63.93, 3.39 + 0.135 * i, -15.47, 0.07, 0.111, 1.54);
    }
    this.box(this.wood, 64.31, 2.8, -16.3, 0.42, 0.67, 0.42, true);
    this.box(this.steel, 64.31, 3.47, -16.3, 0.46, 0.05, 0.46);
    this.pines.push([66.5, -15.35, 2.79, 1.05], [69.18, -16.27, 2.79, 1.15], [78.3, -15.44, 2.8, 1.2]);
    // Ступени справа от двери. Верхняя тропа возвращается к настилу над бассейном.
    this.steps(71.46, -16.55, 0, -3, 14.85, 2.8, 3.8, 6);
    this.box(this.wood, 73.71, 3.43, -20.56, 10.35, 0.29, 2.02, true);
    this.box(this.snow, 73.71, 3.72, -20.56, 10.35, 0.08, 2.02, true);
    this.rail([64.15, -16.58], [64.15, -19.58], 2.8, 3.8, false);
    this.rail([64.16, -19.58], [64.16, -21.45], 3.8);
    this.rail([64.16, -21.45], [73.65, -21.45], 3.8);
    // Тропа по заснеженному гребню. Две крайние площадки связаны плавным склоном.
    this.deck(75.69, -52.48, 3.57, 3.46, 3);
    this.deck(70.29, -53, 7.23, 2.38, 3);
    this.deck(67.04, -54.4, 2.18, 3.69, 3);
    this.rail([77.44, -54.1], [77.44, -50.75], 3);
    this.rail([66.04, -51.87], [74.02, -51.87], 3);
    for (const x of [66.24, 69.3, 72.25])
      for (const z of [-53.98, -52.04]) {
        const bottom = terrainHeight(x, z) - 0.08;
        this.box(this.timber, x, bottom, z, 0.17, 2.85 - bottom, 0.17, true);
      }
    this.pines.push([70.2, -20.4, 3.8, 1.15]);
    for (const z of [-24, -34, -47]) this.lamp(77.8, z, terrainHeight(77.8, z));
    this.sign(73.25, 4.62, -21.31, 'БАРНХАУСЫ  →', 's', 2.13);
    this.box(this.timber, 73.25, 3.8, -21.39, 0.13, 1.05, 0.13, true);
  }
  // Жилые модули у пляжа. Длинная сторона и веранда развёрнуты к дорожке.
  private container({ yaw, id, at }: (typeof cabins)[number]) {
    const k = this.k;
    const b = (
      m: THREE.Material,
      u: number,
      h: number,
      v: number,
      w: number,
      H: number,
      d: number,
      solid = false
    ) => {
      const [a, j] = at(u, v);
      k.obox(k.S, m, a, j, w, d, h, h + H, -yaw, {
        collide: solid, uv: m === this.window || m.userData.panelUV ? undefined : 2.35, localUV: true,
      });
    };
    const cream = this.s.material('profile', 0xffdfae);
    cream.color.setHex(0xffdfae).multiplyScalar(5.4);
    cream.metalness = .18;
    b(this.wood, 0, 0, 0.98, 9.82, 0.54, 5.57, true);
    b(this.frosty, 0, 0.54, 2.7, 9.8, 0.06, 2.14, true);
    b(cream, 0, .54, -1.68, 9.66, 2.69, .18, true);
    for (const i of [-1,1]) {
      b(cream,i*4.74,.54,-1.23,.18,2.69,.74,true);
      b(cream,i*4.74,.54,.91,.18,2.69,.10,true);
      b(cream,i*4.74,.54,0,.18,.72,1.72);
      b(cream,i*4.74,2.73,0,.18,.5,1.72);
      this.pane(at(i*4.886,-.86),at(i*4.886,.86),1.26,2.73,true);
    }
    b(cream, -3.29, .54, 1.365, 3.08, 2.69, .81, true);
    b(cream, 4.33, .54, 1.365, 1, 2.69, .81, true);
    b(cream, 1.04, 2.94, 1.365, 5.58, .29, .81);
    b(this.details.floor, 0, .54, .12, 9.38, .07, 3.44, true);
    this.frontage(at,1.04,1.84,5.58,.61,2.94);
    this.details.lounge(b, id, 1.04, 1.84, .61, 5.58, 2.33, 1.80,(m,g)=>{
      const [x,z]=at(0,0);
      k.S.add(m,g.rotateY(yaw).translate(x,0,z),false,true);
    });
    this.s.windows.add(firstContainer + cabins.length - id, at(1.04, 1.84), COURT_Y + 1.775,
      [Math.sin(yaw), Math.cos(yaw)], 5.58, 2.33);
    for (const u of [-4.84, 4.84]) {
      for (const v of [-1.74, 1.74]) b(this.steel, u, .54, v, .077, 2.66, .117);
      b(this.post, u, 1.15, 0, .26, .091, 2.02);
      b(this.steel, u, 2.75, 0, .19, .085, 2.03);
      for (const v of [-.9,.9]) b(this.steel, u, 1.25, v, .075, 1.5, .08);
      b(this.window, u + Math.sign(u) * 0.046, 1.32, 0, 0.03, 1.36, 1.72);
      const side = Math.sign(u);
      this.s.sides.add(firstContainer + cabins.length - id, at(u + side * .046, 0), COURT_Y + 2,
        [Math.cos(yaw)*side, -Math.sin(yaw)*side], 1.72, 1.36);
      b(this.steel, u + Math.sign(u) * 0.068, 1.32, 0, 0.04, 1.36, 0.055);
    }
    b(this.roof, 0, 3.18, 0.99, 10.04, 0.12, 5.91);
    const top = roofSnow(10.24, 6.09, id);
    const [tx0, tz0] = at(0, .99);
    applyWorldUV(top, new V(), 2);
    k.S.add(this.snow, top.rotateY(yaw).translate(tx0, 3.377, tz0), false, true);
    for (const u of [-4.75, -1.7, 0.98, 3.1, 4.76]) b(this.steel, u, 0.58, 3.61, 0.066, 2.61, 0.081);
    b(this.steel, 0, 3.12, 3.935, 10.1, .151, .099);
    for (let j = 0; j < 9; j++)
      b(this.roof, j * 1.18 - 4.72, 3.09, 2.82, .083, .096, 2.18);
    b(this.steel, -2.52, .66, 1.825, 1.02, 2.29, .079);
    b(this.timber, -2.52, .71, 1.876, .929, 2.19, .067);
    b(this.window, -2.52, 1.41, 1.93, .69, 1.31, .035);
    b(this.steel, -2.16, 1.47, 1.97, .035, .36, .053);
    b(this.steel, -1.22, 0.61, 2.21, 1.06, 0.023, 0.55);
    this.rail(at(1, 3.6), at(4.76, 3.6), 0.61);
    for (let i = 0; i < 8; i++) b(this.post, 3.33 + i * 0.19, 0.61, 3.64, 0.138, 2.6, 0.068);
    for (let i = 0; i < 3; i++) {
      const height = (i + 1) * 0.2;
      b(this.wood, 0, 0, 5.02 - i * 0.5, 1.52, height, 0.5, true);
      b(this.frosty, 0, height, 5.02 - i * 0.5, 1.53, 0.014, 0.5);
    }
    b(this.wood, 0.98, 0, 4, 0.37, 0.64, 0.41, true);
    b(this.steel, 0.98, 0.64, 4, 0.39, 0.052, 0.44);
    const [tx, tz] = at(-2.51, 2.12);
    this.glow(tx, 2.76, tz, 0.075);
    b(this.timber, -2.61, 0.59, 2.17, 0.71, 0.46, 0.49);
    for (const u of [0.23, 2.07]) {
      b(this.wood, u, 0.61, 2.74, 0.65, 0.42, 0.55);
      b(this.frosty, u, 1.03, 2.74, 0.66, 0.08, 0.56);
    }
    const sign = at(-3.76, 1.847);
    k.plane(k.S, resortSign('ДК  ' + id), 1.37, 0.276, sign[0], 2.42, sign[1], yaw);
    if (id === 14) {
      const p = at(-4.902, 0);
      k.plane(k.S, resortSign('ДК  14'), 1.88, 0.41, p[0], 2.87, p[1], yaw - Math.PI / 2);
    }
  }

  private residences() {
    this.unit(lodge, () => this.house(buildings[lodge].x, buildings[lodge].z, 0, 0, 0, true), COURT_Y);
    cabins.forEach((c, i) => this.unit(firstContainer + i, () => this.container(c), COURT_Y));
    const path = this.s.material('tiles', 0xd3dce3);
    // Плитка без порогов от обеих дверей, затем одна дорожка вдоль веранд.
    // Одна полоса на каждый путь, чтобы на поворотах не мерцали наложенные плитки.
    let surface = 0.022;
    const trace = (points: P2[], width: number, mat: THREE.Material = path) => {
      const normals = points
        .slice(1)
        .map(([x, z], i) => new THREE.Vector2(points[i][1] - z, x - points[i][0]).normalize());
      const edge = (side: number): P2[] =>
        points.map(([x, z], i) => {
          const a = normals[Math.max(i - 1, 0)],
            b = normals[Math.min(i, normals.length - 1)];
          const n = a
            .clone()
            .add(b)
            .multiplyScalar((side * width * 0.5) / (1 + a.dot(b)));
          return [x + n.x, z + n.y];
        });
      if (points === promenade) {
        this.k.S.add(winterTrail(path.clone(), false), trailStrip(points,[edge(-1),edge(1)],surface),true,false);
        for (const side of [-1,1]) {
          // На перекрёстках и перед лестницей нет поперечных валиков.
          this.k.S.add(this.snow, windrow(edge(side).slice(side > 0 ? 3 : 4), surface, side, side > 0 ? 1.34 : .83), false, false);
        }
      } else {
        this.k.flat(this.k.S, mat, [...edge(1), ...edge(-1).reverse()], surface, true, 1.55);
      }
      surface += 0.003;
    };
    this.k.S.add(this.snow, windrow([[91.9,-1.96],[93.4,-1.94],[94.3,-2.61]], .024, 1, 1.02), false, false);
    trace(promenade, 2.38);
    trace(
      [
        [79, -4.04],
        [88.3, -4.04],
        [92.7, -3.85],
      ],
      3.82
    );
    trace(
      [
        [87.5, -4.04],
        [91.55, 2.1],
        [95, 2.1],
      ],
      3.12
    );
    trace(
      [
        [81.4, -11.85],
        [81.4, -21.5],
        [85.15, -22.96],
        [85.15, -24.5],
      ],
      2.04
    );
    // Развилка на уровне входа. На пляж поворачиваем направо, к ДК идём по дуге.
    this.rail([82.05, -6.8], [84.24, -6.8], 0);
    this.rail([84.24, -6.8], [84.24, -8.04], 0);
    this.birch(94.87, -6.4, 0, 88);
    this.pines.push([98.83, -7.59, COURT_Y, 1.08], [102.11, -9.3, COURT_Y, 1.12]);
    for (const cabin of cabins) {
      const [x, z] = cabin.at(-3.74, 4.55);
      this.lamp(x, z, 0);
      const [px, pz] = cabin.at(0, -4.62);
      this.pines.push([px, pz, terrainHeight(px, pz), 1.2 + 0.16 * Math.cos(cabin.id)]);
    }
    for (let i = 1; i < cabins.length; i++) {
      const a = cabins[i - 1],
        b = cabins[i];
      const x = (a.x + b.x) * 0.5,
        z = (a.z + b.z) * 0.5;
      if (i !== 1 && i !== 2) this.pines.push([x, z, terrainHeight(x, z), 1.18 + 0.15 * Math.sin(i)]);
    }
    for (let i = 0; i < 9; i++) {
      const x = 99 + i * 4.25,
        z = -38.9 + Math.sin(2 * i);
      this.pines.push([x, z, terrainHeight(x, z), 1.22 + 0.16 * Math.cos(i)]);
    }
    for (let i = 0; i < 18; i++) {
      const x = 159.7 + 2.3 * Math.sin(5 * i),
        z = -30 + i * 4.5;
      this.pines.push([x, z, terrainHeight(x, z), 1.16 + 0.2 * Math.cos(i)]);
    }
    for (const z of [-23.8, -33.5, -39.4, -45.24, -49.75])
      this.pines.push([80.16, z, terrainHeight(80.16, z), 1.31]);
    this.trees.push(
      [93, -33],
      [78.8, -28.3],
      [79.2, -31.6],
      [78.2, -25.1],
      [70, 13],
      [74, 17],
      [70, 32],
      [85, 32],
      [111, -8],
      [130, -7],
      [135, 1],
      [96, -26]
    );
    for (const [x, z] of [
      [74, 6.1],
      [66.8, 5.3],
      [76.1, 14.4],
      [67.42, 11.3],
      [73.15, 10.6],
      [75.9, 22.64],
      [71.4, 22.2],
      [70.3, 30],
      [87.4, 30.2],
      [89.1, 31.5],
      [96.7, -18.48],
      [90.8, -20.3],
      [89.2, -16.2],
      [103.2, -23.8],
      [112.7, -29.4],
      [116.7, -32.1],
    ]) {
      this.pines.push([x, z, terrainHeight(x, z) - 0.06, 1.08 + 0.16 * Math.cos(z)]);
    }
    for (let i = 0; i < 18; i++) {
      const x = 69.6 + 3.45 * i,
        z = 56.2 + Math.cos(i) * 2.1;
      this.pines.push([x, z, terrainHeight(x, z), 1.22 + 0.2 * Math.sin(i)]);
    }
    for (const [x, z] of [
      [85, -16.6],
      [104, -8.25],
      [117, -10.55],
      [128, -10.5],
      [138, 11.8],
      [118, 30.14],
      [100.8, 29.3],
    ])
      this.birch(x, z, 0, x);
    this.bus();
    // Подъезд за южной частью дуги, вдали от пешеходной аллеи.
    const asphalt = this.s.material('stone', 0x757984);
    trace(
      [
        [69, 36],
        [84.3, 38.55],
        [88.65, 41.45],
        [96, 47.85],
        [132, 47.85],
      ],
      5.62,
      asphalt
    );
    this.box(asphalt, 113.5, -0.09, 51.58, 32, 0.11, 3.66);
    for (let i = 0; i < 12; i++) {
      this.box(this.snow, 98 + 2.7 * i, 0.026, 51.55, 0.089, 0.012, 3.7);
      this.box(this.snow, 97 + i * 3.1, 0.026, 47.85, 1.51, 0.01, 0.095);
    }
    for (const x of [98, 108.8, 128]) this.lamp(x, 44.65, 0);
  }
  private bus() {
    // Зимующий автобус с расписными бортами у дальнего края площадки.
    const k = this.k,
      x = 128.3,
      z = 16.65,
      y = BEACH_RISE;
    const body = this.s.material('stone', 0xd6e0d5);
    this.box(body, x, y + 0.48, z, 2.52, 2.18, 8.66, true);
    this.box(this.snow, x, y + 2.66, z, 2.59, 0.18, 8.76);
    for (const dir of [-1, 1]) {
      const u = x + dir * 1.28;
      for (let i = 0; i < 8; i++) {
        this.box(this.window, u, y + 1.4, z - 3.72 + i * 1.05, 0.034, 1.04, 0.96);
        this.color(
          new THREE.BoxGeometry(0.061, 0.48, 0.96).translate(u, y + 0.99, z - 3.72 + i * 1.05),
          [0x498fa2, 0xdfb363, 0x829e92, 0xb46046][i % 4]
        );
      }
      for (const v of [-2.7, 2.75]) {
        this.color(
          new THREE.CylinderGeometry(0.506, 0.506, 0.26, 16)
            .rotateZ(Math.PI / 2)
            .translate(u, y + 0.498, z + v),
          0x212329
        );
        this.color(
          new THREE.CylinderGeometry(0.24, 0.24, 0.28, 12)
            .rotateZ(Math.PI / 2)
            .translate(u, y + 0.498, z + v),
          0x818188
        );
      }
      this.box(this.window, x, y + 1.4, z + dir * 4.35, 2.35, 1.01, 0.04);
      this.box(this.steel, x, y + 0.48, z + dir * 4.39, 2.54, 0.21, 0.16);
      this.glow(x + dir * 0.92, y + 0.91, z - 4.348, 0.12);
    }
    this.sign(x, y + 2.54, z - 4.38, 'БАДЕН-БАДЕН', 'n', 1.31);
    this.box(this.steel, 125.75, y, 14.73, 0.132, 8.86, 0.132, true);
    for (const a of [0, 2.09, 4.19]) {
      const end = new V(125.75 + Math.cos(a) * 1.44, y + 8.97, 14.73 + Math.sin(a) * 1.44);
      k.beam(k.S, this.steel, new V(125.75, y + 8.73, 14.73), end, 0.067, 0.067);
      this.glow(end.x, end.y, end.z, 0.087);
    }
  }

  private rope(a: P2, b: P2, y: number) {
    const k = this.k,
      n = Math.ceil(Math.hypot(a[0] - b[0], a[1] - b[1]) / 2.72);
    const at = (i: number, h: number) =>
      new V(a[0] + ((b[0] - a[0]) * i) / n, y + h, a[1] + ((b[1] - a[1]) * i) / n);
    for (let i = 0; i <= n; i++) {
      const p = at(i, 0);
      this.box(this.timber, p.x, p.y, p.z, 0.148, 0.98, 0.148);
      this.box(this.snow, p.x, p.y + 0.98, p.z, 0.164, 0.073, 0.164);
      if (i)
        for (const h of [0.46, 0.84]) {
          const mid = at(i - 0.5, h - 0.095);
          k.beam(k.S, this.frosty, at(i - 1, h), mid, 0.032, 0.032);
          k.beam(k.S, this.frosty, mid, at(i, h), 0.032, 0.032);
        }
    }
    k.segCollide(a, b, y, y + 0.82, 0.1);
  }
  private beach() {
    const k = this.k;
    const x0 = BEACH_FOOT_X,
      x1 = BEACH_TOP_X,
      z0 = BEACH_STAIR_Z;
    this.steps(x0, z0, x1 - x0, 0, 4.7, 0, 3.6, 18);
    for (const z of [z0 - 2.37, z0 + 2.37]) {
      this.rail([x0, z], [x1, z], 0, 3.6, false);
      for (const dx of [0.02, 3, 6, 9]) {
        const base = dx * 0.386;
        this.box(this.timber, x0 + dx, base, z, 0.097, 2.26, 0.097);
        this.box(this.steel, x0 + dx, base + 2.2, z, 0.24, 0.51, 0.24);
        this.box(this.warm, x0 + dx, base + 2.24, z, 0.249, 0.39, 0.249);
        this.box(this.snow, x0 + dx, base + 2.71, z, 0.28, 0.1, 0.28);
      }
    }
    this.deck(116.5, z0, 25, 4.66, 3.6);
    this.rope([104.1, -0.23], [128.9, -0.23], 3.54);
    this.rope([109.2, 4.43], [119.3, 4.43], 3.54);
    this.rope([104.15, 5.1], [104.15, 21.8], BEACH_RISE);
    for (const z of [9.58, 15, 20.05]) {
      for (const x of [107.35, 112.8, 118.25, 123.7]) {
        if (z === 9.58 && x === 107.35) continue; // Свободный вид на горки у края настила.
        const y = BEACH_RISE;
        k.cyl(k.S, this.timber, 0.075, 2.83, x, y, z, 8);
        k.addCol(x - 0.07, x + 0.07, y, y + 2.92, z - 0.07, z + 0.07);
        // Плетёная нижняя поверхность и толстая снежная шапка на каждом зонте.
        this.color(
          new THREE.CylinderGeometry(0.17, 2.07, 0.42, 24, 1, false).translate(x, y + 2.59, z),
          0x49382f
        );
        k.S.add(
          this.snow,
          new THREE.CylinderGeometry(1.98, 2.085, 0.135, 24).translate(x, y + 2.46, z),
          false,
          true
        );
        k.S.add(this.snow, new THREE.ConeGeometry(2.01, 0.495, 24).translate(x, y + 2.771, z), false, true);
        for (let i = 0; i < 12; i++) {
          const a = (i * Math.PI) / 6;
          k.beam(
            k.S,
            this.timber,
            new V(x, y + 2.49, z),
            new V(x + 2 * Math.sin(a), y + 2.33, z + 2 * Math.cos(a)),
            0.067,
            0.057
          );
        }
        for (const r of [0.69, 1.35, 1.96, 2.045])
          this.color(
            new THREE.TorusGeometry(r, 0.039, 4, 24).rotateX(-Math.PI / 2).translate(x, y + 2.33, z),
            0x453731
          );
      }
    }
    // Малые чаши у конца аллеи укрыты снегом.
    for (const [x, z, r] of [
      [128.25, 6.11, 1.54],
      [127.9, 9.78, 1.93],
      [124.81, 6.09, 1.52],
    ]) {
      k.cyl(k.S, this.wood, r, 0.19, x, 3.43, z, 24);
      k.cyl(k.S, this.snow, r + 0.04, 0.059, x, 3.62, z, 24);
      k.addCol(x - r, x + r, 3.43, 3.68, z - r, z + r);
    }
    for (const x of [105, 112, 119, 126]) this.lamp(x, 21.86, BEACH_RISE);
  }
  private park() {
    // Пустая зимняя чаша. Глухие торцы, снег на бортиках, отдельное ограждение.
    const cream = this.s.material('stone', 0xd6c6ab);
    this.box(this.snow, 86, 0, 11, 14, 0.052, 10);
    for (const z of [6.04, 15.95]) {
      this.box(cream, 86, 0, z, 14, 0.59, 0.34, true);
      this.box(this.snow, 86, 0.59, z, 14.05, 0.08, 0.37);
    }
    for (const x of [79.12, 92.88]) {
      this.box(cream, x, 0, 11, 0.34, 0.59, 9.78, true);
      this.box(this.snow, x, 0.59, 11, 0.37, 0.08, 9.8);
    }
    this.rope([78, 4.87], [94, 4.87], 0);
    this.rope([94, 4.87], [94, 17], 0);
    this.rope([78, 4.87], [78, 17], 0);
    this.box(this.wood, 84.6, 0.01, 17.1, 15.1, 0.23, 1.97, true);
    this.box(this.frosty, 84.6, 0.24, 17.1, 15.1, 0.03, 1.97);
    for (const x of [80.16, 80.8]) {
      const arc = new THREE.CatmullRomCurve3([
        new V(x, 0.11, 14.97),
        new V(x, 1, 15.17),
        new V(x, 1.22, 15.64),
        new V(x, 0.67, 16.06),
      ]);
      this.k.S.add(this.s.steel(), new THREE.TubeGeometry(arc, 14, 0.03, 7, false), false, false);
    }
    for (let i = 0; i < 4; i++)
      this.k.beam(
        this.k.S,
        this.s.steel(),
        new V(80.16, 0.19 + i * 0.21, 14.99),
        new V(80.8, 0.19 + i * 0.21, 14.99),
        0.042,
        0.042
      );

    const k = this.k;
    const tube = (path: THREE.Vector3[], r: number, col: number, n: number) => {
      const curve = new THREE.CatmullRomCurve3(path);
      // Общий каркас исключает щели в местах смены цвета.
      const geo = new THREE.TubeGeometry(curve, n * 6, r, 12, false).toNonIndexed();
      const colors = new Float32Array(geo.attributes.position.count * 3);
      const a = new THREE.Color(col),
        b = new THREE.Color(0xf9eedb),
        snow = new THREE.Color(0xe9f0fd);
      for (let i = 0; i < colors.length / 3; i++)
        (geo.attributes.normal.getY(i) > 0.65
          ? snow
          : Math.floor(i / (6 * 12 * 6)) % 2 === 0
            ? b
            : a
        ).toArray(colors, i * 3);
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      k.S.add(this.paint, geo, true, true);
    };
    const run = [new V(83, 7.15, 25.9), new V(83, 6.6, 22), new V(83, 2, 17), new V(83, 1.07, 14.4)];
    tube(run, 0.71, 0x208bd1, 12);
    const spiral = [new V(86, 7.17, 25.9), new V(88.5, 6.97, 24.5)];
    for (let i = 0; i <= 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      spiral.push(new V(89 + 3.45 * Math.cos(a), 6.49 - i * 0.118, 20.84 - 3.45 * Math.sin(a)));
    }
    spiral.push(new V(92.28, 1.84, 18), new V(89, 1.03, 14.32));
    tube(spiral, 0.74, 0xbc302d, 15);
    for (const [x, z, h] of [
      [83, 22, 6.3],
      [83, 18.3, 2.7],
      [92.45, 20.84, 6.15],
      [89, 17.4, 5.08],
      [85.55, 20.84, 3.98],
      [89, 24.3, 2.97],
    ]) {
      k.cyl(k.S, this.blue, 0.124, h, x, 0, z, 9);
      this.box(this.blue, x, h - 0.1, z, 1.34, 0.16, 0.34);
      k.addCol(x - 0.16, x + 0.16, 0, h, z - 0.16, z + 0.16);
    }
    this.deck(84.7, 26.61, 6.15, 2.66, 6.42);
    for (const x of [81.77, 87.6])
      for (const z of [25.43, 27.75]) this.box(this.blue, x, 0, z, 0.21, 6.4, 0.21, true);
    for (const z of [25.27, 27.88]) {
      for (const y of [0.42, 3.38, 6.21]) {
        this.box(this.blue, 84.7, y, z, 6.15, 0.135, 0.137);
        if (y > 4) continue;
        for (const d of [-1, 1])
          k.beam(
            k.S,
            this.blue,
            new V(84.7 + 2.9 * d, y, z),
            new V(84.7 - 2.9 * d, y + 2.89, z),
            0.114,
            0.114
          );
      }
      this.box(this.blue, 84.7, 7.59, z, 6.15, 0.085, 0.085);
      for (let i = 0; i <= 36; i++) {
        const x = 81.72 + i * 0.165;
        if (z < 26 && (Math.abs(x - 83) < 0.85 || Math.abs(x - 86) < 0.85)) continue;
        this.box(this.blue, x, 6.42, z, 0.036, 1.19, 0.036);
      }
    }
    for (let i = 0; i < 14; i++) this.box(this.blue, 87.72, 6.42, 25.39 + 0.177 * i, 0.04, 1.19, 0.04);
    this.box(this.blue, 87.72, 7.59, 26.61, 0.086, 0.084, 2.77);
    this.box(this.blue, 84.7, 6.16, 26.6, 6.23, 0.16, 2.78);
    k.segCollide([81.75, 27.79], [87.6, 27.79], 6.42, 7.6, 0.12);
    this.steps(66.62, 26.44, 15, 0, 2.45, 0, 6.42, 30);
    for (const z of [25.21, 27.67]) this.rail([66.62, z], [81.62, z], 0, 6.42, false);
    for (const z of [25.85, 27.18])
      k.beam(k.S, this.steel, new V(66.62, -0.13, z), new V(81.67, 6.25, z), 0.14, 0.22);
    for (const x of [83, 86]) this.box(this.steel, x, 6.42, 26.44, 1.52, 1.42, 0.09, true);
    this.sign(84.66, 5.79, 25.29, 'АКВАПАРК', 'n', 4.72);
    this.sign(84.66, 7.13, 26.53, 'ГОРКИ ЗАКРЫТЫ ДО ЛЕТА', 's', 4.51);
    for (const points of [run, spiral]) {
      const curve = new THREE.CatmullRomCurve3(points);
      const q = new THREE.Quaternion().setFromUnitVectors(new V(0, 0, 1), curve.getTangentAt(1));
      const tip = curve.getPointAt(1);
      const rad = points === run ? 0.71 : 0.74;
      this.color(
        new THREE.CircleGeometry(rad, 28).applyQuaternion(q).translate(tip.x, tip.y, tip.z),
        0x19303b
      );
      this.color(
        new THREE.TorusGeometry(rad, 0.057, 6, 24).applyQuaternion(q).translate(tip.x, tip.y, tip.z),
        0xf1eddd
      );
      // Опора лотка, конец у кромки воды.
      k.cyl(k.S, this.steel, 0.12, 1.16, tip.x, 0.1, tip.z + 0.56, 8);
    }
    // Короткий тоннель у выхода синей трубы.
    const cover = this.s.shine(
      new THREE.MeshStandardMaterial({
        color: 0xabbcbb,
        transparent: true,
        opacity: 0.63,
        roughness: 0.35,
        side: THREE.DoubleSide,
      })
    );
    const arch = new THREE.CylinderGeometry(1.11, 1.11, 3.66, 18, 1, true, Math.PI / 2, Math.PI).rotateX(
      Math.PI / 2
    );
    k.S.add(cover, arch.translate(83, 0.9, 12.77), false, true);
    for (const z of [10.94, 12.17, 13.4, 14.61])
      this.color(new THREE.TorusGeometry(1.11, 0.048, 5, 16, Math.PI).translate(83, 0.9, z), 0xd6dee2);
    for (const x of [81.89, 84.11]) this.box(cover, x, 0.05, 12.77, 0.056, 0.85, 3.66, true);
    this.lamp(78.3, 6, 0.03);
    this.lamp(94.4, 6, 0.03);
  }
}
