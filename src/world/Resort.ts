import * as THREE from 'three';
import { Kit, type P2 } from './Kit';
import type { AABB } from './Level';
import type { Halo } from './SceneLight';
import type { Surfaces } from './Surfaces';
import { terrainHeight } from './Terrain';

const V = THREE.Vector3;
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
  return new THREE.MeshBasicMaterial({ map, toneMapped: false });
}

// Все настилы и ступени имеют физическую опору. Геометрия объединяется по материалу.
export class Resort {
  readonly trees: P2[] = [];
  readonly pines: [number, number, number, number][] = [];
  private blue = new THREE.MeshStandardMaterial({ color: 0x18619a, metalness: 0.3, roughness: 0.36 });
  private paint = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.73 });
  private k = new Kit(this.paint);
  private steel = new THREE.MeshStandardMaterial({ color: dark, metalness: 0.37, roughness: 0.54 });
  private warm = new THREE.MeshBasicMaterial({ color: 0xffcf88 });
  private window = new THREE.MeshStandardMaterial({
    color: 0x426073,
    roughness: 0.13,
    metalness: 0.4,
    emissive: 0x2d1f15,
  });
  private pane = new THREE.MeshStandardMaterial({
    color: 0x6a4834,
    emissive: 0xdd8443,
    emissiveIntensity: 0.46,
    roughness: 0.23,
  });
  private timber = this.s.material('cladding', 0xb28b6e);
  private wood = this.s.material('planks', 0xb39784);
  private frosty = this.s.material('planks', 0xc2cbce).clone();
  private snow = this.s.material('snow');
  private wall = this.s.material('siding', 0x555963);
  private stone = this.s.material('tiles', 0x515969);
  private fall = { value: 0 };
  constructor(
    private s: Surfaces,
    private halos: Halo[]
  ) {
    // Иней скрывает цвет доски, оставляя фактуру на поверхности.
    this.frosty.map = null;
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 192;
    const ctx = c.getContext('2d')!;
    const shade = ctx.createLinearGradient(0, 0, 0, 192);
    shade.addColorStop(0, '#805e47');
    shade.addColorStop(0.24, '#fff2dc');
    shade.addColorStop(0.66, '#daaf87');
    shade.addColorStop(1, '#352f2d');
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, 128, 192);
    for (let i = 0; i < 36; i++) {
      ctx.fillStyle = 'rgba(62,37,29,' + (0.11 + 0.09 * Math.sin(i * 1.35)) + ')';
      ctx.fillRect(i * 3.6, 0, 3.8, 192);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    this.pane.emissiveMap = tex;
    this.pane.emissiveIntensity = 0.9;
  }
  build(group: THREE.Group, ray: THREE.Object3D[], colliders: AABB[]) {
    const flush = () => {
      this.k.flush(group, group, ray);
      colliders.push(...this.k.colliders);
      this.k = new Kit(this.paint);
    };
    this.overlook();
    this.boardwalk();
    flush();
    this.gateway();
    this.residences();
    flush();
    this.beach();
    this.park();
    flush();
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
      uv: m === this.pane ? undefined : m === this.wall ? 1.8 : 2,
      rotateUV: m === this.wall,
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
    n: number
  ) {
    for (let i = 0; i < n; i++) {
      const y = low + ((high - low) * (i + 1)) / n;
      const cx = x + (dx * (i + 0.5)) / n,
        cz = z + (dz * (i + 0.5)) / n;
      const w = dx ? Math.abs(dx) / n : width,
        d = dz ? Math.abs(dz) / n : width;
      const bottom = (n > 10 && dx !== 0) || low === 0 ? low : y - 0.245;
      this.box(this.wood, cx, bottom, cz, w, y - 0.025 - bottom, d);
      this.box(this.frosty, cx, y - 0.025, cz, w, 0.025, d);
      this.k.addCol(cx - w / 2, cx + w / 2, low - 0.05, y, cz - d / 2, cz + d / 2);
    }
  }
  private deck(x: number, z: number, w: number, d: number, y: number) {
    this.box(this.wood, x, y - 0.22, z, w, 0.16, d);
    this.box(this.frosty, x, y - 0.06, z, w, 0.06, d, true);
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
    this.steps(65, -48, 0, -7, 3.45, 0, 3, 14);
    this.rail([66.78, -48], [66.78, -55], 0, 3, false);
    this.sign(68.11, 1.79, -47.6, '←   БАРНХАУСЫ', 's', 2.45);
    this.box(this.timber, 68.11, 0, -47.69, 0.13, 2.1, 0.13, true);
    this.box(this.timber, 68.11, 1.51, -47.69, 2.68, 0.56, 0.13);
    this.box(this.snow, 68.11, 2.07, -47.69, 2.72, 0.05, 0.15);
  }
  private boardwalk() {
    for (let j = 0; j < 2; j++) {
      const y = j ? 5.3 : 3,
        z = j ? -74 : -56;
      this.deck(25, z, 83.5, 2.5, y);
      if (!j) this.rail([-15.85, z + 1.16], [40.6, z + 1.16], y);
      for (let i = 0; i < 6; i++) {
        const x = 58 - 14 * i;
        this.house(x, z - 7.9, y, 0, 1 + i + j * 6);
        this.deck(x, z - 1.82, 2.2, 1.16, y);
        this.steps(x, z - 2.4, 0, -1.5, 2.17, y, y + 0.63, 3);
        if (i !== 3) this.trees.push([x - 5.22, z - 6.1]);
        this.trees.push([x + 4.8, z - 10.65]);
        this.birch(x + 4.24, z - 3.1, y - 0.2, i + j);
        if (i % 2 === 0) this.lamp(x - 3.7, z - 1.54, y - 0.14);
      }
    }
    for (const x of [65, 9]) {
      this.deck(x, -62, 2.45, 10, 3);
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
  }
  private birch(x: number, z: number, y: number, seed: number) {
    const h = 7.6 + Math.sin(seed) * 1.3;
    this.color(new THREE.CylinderGeometry(0.09, 0.2, h, 8).translate(x, y + h / 2, z), 0xd6d2c8);
    this.k.addCol(x - 0.16, x + 0.16, y, y + h, z - 0.16, z + 0.16);
    for (let i = 0; i < 17; i++) {
      const a = i * 4.27 + seed,
        t = i / 17,
        r = 0.196 - 0.107 * t;
      this.color(
        new THREE.CylinderGeometry(
          r + 0.01,
          r + 0.014,
          0.035 + 0.06 * Math.abs(Math.sin(a)),
          6,
          1,
          true,
          a,
          2.7
        ).translate(x, y + t * h, z),
        0x433d3d
      );
      if (i < 10) continue;
      const p = new V(x, y + t * h, z),
        q = p.clone().add(new V(Math.sin(a) * 1.1, 1.5, Math.cos(a) * 1.35));
      this.k.beam(this.k.S, this.steel, p, q, 0.047, 0.044);
      for (const d of [-1, 1])
        this.k.beam(this.k.S, this.steel, q, q.clone().add(new V(0.6 * d, 0.7, d * 0.3)), 0.019, 0.02);
    }
  }
  // Локальная ось +Z направлена с веранды к дорожке. Восточные дома развёрнуты к пляжу.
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
    const w = log ? 4.6 : id ? 3.13 : 2.86,
      roof = log ? 5.3 : 3.58;
    const floor = 0.63;
    const wall = id ? this.wall : this.timber;
    box(wall, 0, 0.51, -0.85, w * 2, roof - 0.51, 6.1, true);
    box(this.timber, 0, 0.39, 3.05, w * 2 + 0.18, 0.24, 1.9, true);
    box(this.wood, 0, 0.38, -0.88, 2 * w + 0.2, 0.13, 6.2);
    // Веранды на металлических сваях с крестовыми связями и светом под свесом.
    for (const i of [-1, 1]) {
      const u = i * (w - 0.12);
      for (const v of [-3.55, 1.97, 3.83]) box(this.steel, u, -0.25, v, 0.115, 0.65, 0.115);
      k.beam(k.S, this.steel, p(u, 0.39, 1.95), p(u, -0.19, 3.83), 0.06, 0.06);
      k.beam(k.S, this.steel, p(u, -0.19, 1.95), p(u, 0.39, 3.83), 0.06, 0.06);
      box(this.timber, u, floor, 3.85, 0.18, roof - floor, 0.18);
      this.rail(at(u, 2.2), at(u, 3.86), y + floor);
      this.rail(at(u, 3.87), at(1.13 * i, 3.87), y + floor);
      const bulb = p(1.62 * i, roof - 0.33, 3.14);
      box(this.steel, 1.62 * i, roof - 0.32, 3.14, 0.058, 0.7, 0.058);
      this.glow(bulb.x, bulb.y, bulb.z, 0.133);
      box(this.window, u + i * 0.14, 1.29, -1.35, 0.04, 1.31, 2.26);
      box(this.steel, u + i * 0.17, 1.29, -1.35, 0.035, 1.31, 0.07);
    }
    if (log) for (let i = 0; i < 19; i++) box(this.wood, 0, 0.65 + i * 0.24, -0.85, 2 * w + 0.18, 0.17, 6.18);
    box(this.steel, 0, 0.65, 2.25, 2 * w - 0.53, 2.52, 0.1);
    const panel = (2 * w - 0.72) / 5;
    for (let i = -2; i <= 2; i++) {
      box((i + id) % 3 === 0 ? this.window : this.pane, i * panel, 0.75, 2.32, panel - 0.09, 2.29, 0.047);
      box(this.timber, i * panel, 2.63, 2.36, panel, 0.057, 0.075);
    }
    box(this.steel, 0.35, 1.47, 2.39, 0.05, 0.57, 0.07);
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
        k.S.add(wall, g.translate(0, 0, -3.91).rotateY(ang).translate(x, y, z), true, true);
      }
      for (const layer of [0, 0.16]) {
        const geom = new THREE.BoxGeometry(Math.hypot(lng, rise) + 0.06, layer ? 0.13 : 0.21, 8.94);
        geom
          .rotateZ(-i * Math.atan(0.36))
          .translate((i * lng) / 2, roof + rise * 0.5 + layer, 0)
          .rotateY(ang)
          .translate(x, y, z);
        k.S.add(layer ? this.snow : this.timber, geom, true, true);
      }
      k.beam(k.S, this.steel, p(0, roof + rise, 4.49), p(i * lng, roof, 4.49), 0.145, 0.17);
    }
    box(this.timber, 0, roof - 0.18, 3.9, w * 2, 0.24, 0.21);
    box(this.steel, -w * 0.58, roof + 0.25, -1.4, 0.34, 1.32, 0.34);
    box(this.snow, -w * 0.58, roof + 1.57, -1.4, 0.46, 0.085, 0.46);
    if (id) {
      this.sign(x, y + 3.26, z + 4.035, 'БАРНХАУС    ' + String(id).padStart(2, '0'), 's', 2.08);
    } else {
      const [a, b] = at(0, 5.5);
      this.steps(a, b, -s * 1.5, -c * 1.5, 2.14, y, y + 0.63, 3);
    }
  }
  private gateway() {
    // Крыльцо от верхнего витража аэро-гидро к основному бассейну.
    this.box(this.wood, 57.82, 0, -18.46, 3.96, 2.8, 3.85, true);
    this.steps(48.84, -19, 7, 0, 2.7, 0, 2.8, 14);
    this.rail([55.9, -20.3], [59.7, -20.3], 2.8);
    this.rail([59.7, -20.3], [59.7, -17.26], 2.8);
    this.rail([48.84, -20.3], [55.84, -20.3], 0, 2.8, false);
    this.sign(57.7, 3.61, -20.42, 'АЭРО • ГИДРО', 'n', 2.75);
    // Снаружи витража земля на уровне второго этажа. Под краем площади
    // остаётся проход на первом этаже вдоль старого восточного фасада.
    const k = this.k;
    const footprint: P2[] = [
      [62.72, -16.55],
      [79, -16.55],
      [79, -1.55],
      [60.69, -1.55],
      [60.88, -5.64],
    ];
    k.prism(k.S, this.s.material('tiles', 0xe8ecf1), footprint, 2.52, 2.8, { solid: true, uv: 1.04 });
    k.polyCollide(footprint, 2.52, 2.8);
    this.box(this.wood, 73.75, 0, -9.06, 10.5, 2.52, 14.95, true);
    for (const z of [-15.95, -8, -2.14]) this.box(this.steel, 63.29, 0, z, 0.21, 2.52, 0.21, true);
    this.rail([61.14, -1.69], [70.08, -1.69], 2.8);
    this.rail([76.08, -1.69], [78.92, -1.69], 2.8);
    this.rail([78.92, -16.35], [78.92, -6.5], 2.8);
    this.steps(73.08, 5.45, 0, -7, 6, 0, 2.8, 14);
    this.steps(86, -4.04, -7, 0, 4.96, 0, 2.8, 14);
    for (const z of [-6.53, -1.6]) this.rail([79, z], [86, z], 2.8, 0, false);
    this.sign(61.11, 5.54, -3.5, 'БАННЫЙ КОМПЛЕКС', 'e', 2.81);
    // Невысокое крыльцо вдоль стекла, скамья и урна у двери.
    k.seg(k.S, this.frosty, [63.6, -16.46], [61.82, -5.8], 2.806, 2.936, 1.66, { collide: true, uv: 1.9 });
    this.sign(62.65, 5.56, -13.35, 'АЭРО • ГИДРО', 'e', 2.2);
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
    this.pines.push([66.5, -15.35, 2.79, 1.05], [69.18, -16.27, 2.79, 1.15], [78.3, -13.42, 2.8, 1.2]);
    // Ступени справа от двери. Верхняя тропа возвращается к настилу над бассейном.
    this.steps(71.46, -16.55, 0, -3, 14.85, 2.8, 3.8, 6);
    this.box(this.wood, 71.46, 3.43, -20.56, 14.85, 0.29, 2.02, true);
    this.box(this.snow, 71.46, 3.72, -20.56, 14.85, 0.08, 2.02, true);
    this.rail([64.15, -16.58], [64.15, -19.58], 2.8, 3.8, false);
    this.rail([64.16, -19.58], [64.16, -21.45], 3.8);
    this.rail([64.16, -21.45], [68.44, -21.45], 3.8);
    this.box(this.wood, 73.7, 0, -35.16, 10.4, 5.19, 19.18, true);
    this.box(this.snow, 73.7, 5.19, -35.16, 10.4, 0.11, 19.18, true);
    this.box(this.wood, 71.19, 0, -23.57, 5.38, 4.98, 4, true);
    this.box(this.snow, 71.19, 4.98, -23.57, 5.38, 0.32, 4, true);
    this.steps(75.69, -21.57, 0, -4, 3.57, 3.8, 5.3, 8);
    this.deck(75.69, -35.1, 3.58, 19.1, 5.34);
    this.steps(75.69, -50.75, 0, 6, 3.57, 3, 5.3, 12);
    this.deck(75.69, -52.48, 3.57, 3.46, 3);
    for (const x of [74.18, 77.2]) {
      for (const z of [-53.75, -50.75, -48.25, -45.75]) {
        const ground = terrainHeight(x, z) - 0.1;
        const top = 2.86 + (Math.max(0, z + 50.75) * 2.3) / 6;
        this.box(this.timber, x, ground, z, 0.18, top - ground, 0.18, true);
      }
      k.beam(k.S, this.timber, new V(x, 2.77, -50.75), new V(x, 5.07, -44.75), 0.18, 0.27);
    }
    this.rail([77.44, -50.75], [77.44, -44.75], 3, 5.3, false);
    this.rail([77.44, -54.1], [77.44, -50.75], 3);
    this.deck(70.29, -53, 7.23, 2.38, 3);
    this.deck(67.04, -54.4, 2.18, 3.69, 3);
    this.rail([68.58, -24.83], [68.58, -44.49], 5.3);
    this.rail([77.48, -25.6], [77.48, -44.52], 5.34);
    this.rail([67.6, -51.87], [74.02, -51.87], 3);
    this.house(71.88, -30.58, 5.3, 0, 0);
    this.house(71.88, -40.46, 5.3, 0, 0);
    this.pines.push(
      [69.35, -25.48, 5.3, 1.1],
      [78.1, -28.3, 5.3, 1.22],
      [78.1, -36, 5.3, 1.14],
      [70.2, -20.4, 3.8, 1.15]
    );
    for (const z of [-20, -29, -38]) this.lamp(78, z, z === -20 ? 3.8 : 5.3);
    this.box(this.s.material('tiles', 0xc7c8ca), 90.4, -0.028, -3.55, 9.21, 0.064, 12.42);
    for (const x of [87.5, 94.1]) for (const z of [-9.24, 2.1]) this.lamp(x, z, 0.035);
    this.sign(94.43, 2.14, -7.76, 'РЕЗИДЕНЦИЯ', 'w', 3.65);
    this.box(this.timber, 94.54, 1.78, -7.76, 0.16, 0.74, 3.83);
    for (const z of [-9.35, -6.16]) this.box(this.steel, 94.54, 0, z, 0.12, 2.07, 0.12, true);
  }
  // Жилые модули у пляжа. Длинная сторона и веранда развёрнуты к дорожке.
  private container(x: number, z: number, turn: number, id: number) {
    const k = this.k;
    const c = Math.round(Math.cos((turn * Math.PI) / 2)),
      s = Math.round(Math.sin((turn * Math.PI) / 2));
    const at = (u: number, v: number): P2 => [x + c * u + s * v, z - s * u + c * v];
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
      this.box(m, a, h, j, c ? w : d, H, c ? d : w, solid);
    };
    const cream = this.s.material('stone', 0xe8c993);
    const rib = this.s.material('stone', 0xcfb681);
    b(this.wood, 0, 0, 0.98, 9.82, 0.54, 5.57, true);
    b(this.frosty, 0, 0.54, 2.7, 9.8, 0.06, 2.14, true);
    b(cream, 0, 0.54, 0, 9.66, 2.69, 3.54, true);
    for (let i = 0; i < 36; i++) {
      const u = -4.68 + i * 0.265;
      b(rib, u, 0.55, 1.773, 0.05, 2.65, 0.042);
      b(rib, u, 0.55, -1.773, 0.055, 2.65, 0.042);
    }
    for (const u of [-4.84, 4.84]) {
      b(this.steel, u, 1.25, 0, 0.075, 1.5, 1.87);
      b(this.window, u + Math.sign(u) * 0.046, 1.32, 0, 0.03, 1.36, 1.72);
      b(this.steel, u + Math.sign(u) * 0.068, 1.32, 0, 0.04, 1.36, 0.055);
    }
    b(this.timber, 0, 3.18, 0.99, 10.04, 0.12, 5.91);
    b(this.snow, 0, 3.3, 0.99, 10.12, 0.148, 6.01);
    for (const u of [-4.75, -1.7, 0.98, 3.1, 4.76]) b(this.steel, u, 0.58, 3.61, 0.066, 2.61, 0.081);
    for (const u of [-1.22, 0.19, 1.22, 2.25, 3.28]) {
      b(this.steel, u, 0.6, 1.823, 1, 2.23, 0.085);
      b((id + Math.round(u)) % 4 === 0 ? this.pane : this.window, u, 0.68, 1.88, 0.9, 2.074, 0.042);
      b(this.steel, u, 1.65, 1.916, 0.94, 0.045, 0.045);
    }
    b(this.steel, -0.88, 1.44, 1.96, 0.044, 0.4, 0.074);
    b(this.steel, -1.22, 0.61, 2.21, 1.06, 0.023, 0.55);
    this.rail(at(1, 3.6), at(4.76, 3.6), 0.61);
    for (let i = 0; i < 8; i++) b(this.timber, 3.33 + i * 0.19, 0.61, 3.64, 0.138, 2.6, 0.068);
    const [a, j] = at(0, 5.27);
    this.steps(a, j, -s * 1.5, -c * 1.5, 1.52, 0, 0.6, 3);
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
    k.plane(k.S, resortSign('ДОМ  ' + id), 1.37, 0.276, sign[0], 2.42, sign[1], (turn * Math.PI) / 2);
  }

  private residences() {
    this.house(87.16, -16.46, 0, 0, 0, true);
    this.deck(87.16, -10.04, 2.4, 2.32, 0.11);
    for (const [i, x] of [101.4, 112.55, 123.7, 134.85].entries()) this.container(x, -33.13, 0, 12 + i);
    for (const [i, z] of [-23.4, -12.1, -0.8, 10.5, 21.8, 33.1].entries()) this.container(148, z, -1, 16 + i);
    for (const [i, x] of [94, 105.6, 117.2, 128.8].entries()) this.container(x, 45.55, 2, 22 + i);
    const path = this.s.material('tiles', 0xb9c1c6);
    this.box(path, 118.6, -0.024, -27.1, 46.6, 0.06, 1.89);
    this.box(path, 141.9, -0.024, 6.24, 2.04, 0.06, 68.6);
    this.box(path, 113.1, -0.024, 39.7, 55.55, 0.06, 1.51);
    // Вдоль склона от нижнего конца лестницы к домам.
    this.box(path, 92.9, -0.021, -17.1, 1.76, 0.054, 21.88);
    this.box(path, 94.49, -0.021, -27.07, 3.23, 0.054, 1.83);
    for (const x of [95.3, 106.98, 118.05, 129.24, 140.5]) this.pines.push([x, -29.3, 0, 1.32]);
    for (let i = 0; i < 6; i++) this.pines.push([144.7, -29 + i * 11.3, 0, 1.17 + 0.12 * Math.sin(i)]);
    for (let i = 0; i < 9; i++)
      this.pines.push([99 + i * 4.25, -38.9 + Math.sin(2 * i), 0, 1.22 + 0.16 * Math.cos(i)]);
    for (let i = 0; i < 18; i++)
      this.pines.push([159.7 + 2.3 * Math.sin(5 * i), -30 + i * 4.5, 0, 1.16 + 0.2 * Math.cos(i)]);
    for (const z of [-23.8, -33.5, -39.4, -45.24, -49.75])
      this.pines.push([80.16, z, terrainHeight(80.16, z), 1.31]);
    this.trees.push(
      [84, -21],
      [88, -25],
      [94, -24],
      [92, -33],
      [81, -30],
      [89.4, -10.7],
      [70, 13],
      [74, 17],
      [70, 32],
      [86, 31],
      [96, 26],
      [88, 40],
      [100, 48],
      [121, 41],
      [136, 36],
      [138, 39],
      [129, 21],
      [105, 23]
    );
    for (const x of [84, 96, 102]) this.birch(x, -14.5, terrainHeight(x, -14.5), x);
    for (const z of [-19.5, -12.2, -4.5, 3.6, 14.1, 20.2]) this.lamp(141.12, z, 0);
    for (const x of [98, 105.55, 119, 130, 140]) this.lamp(x, -28.17, 0);
    this.bus();
    const asphalt = this.s.material('stone', 0x757984);
    this.box(asphalt, 111, -0.1, 30.3, 61, 0.118, 5.65);
    this.box(asphalt, 121, -0.09, 36, 32, 0.11, 5.8);
    for (let i = 0; i < 12; i++) {
      this.box(this.snow, 105.6 + 2.7 * i, 0.021, 36, 0.089, 0.012, 5.54);
      this.box(this.snow, 83 + i * 4.86, 0.02, 30.4, 2.23, 0.01, 0.095);
    }
    for (const x of [88, 103, 119, 135]) this.lamp(x, 27.2, 0);
  }
  private bus() {
    // Зимующий автобус с расписными бортами у дальнего края площадки.
    const k = this.k,
      x = 130.7,
      z = 12.65,
      y = 3.45;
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
    this.box(this.steel, 126.9, y, 11.38, 0.132, 8.86, 0.132, true);
    for (const a of [0, 2.09, 4.19]) {
      const end = new V(126.9 + Math.cos(a) * 1.44, y + 8.97, 11.38 + Math.sin(a) * 1.44);
      k.beam(k.S, this.steel, new V(126.9, y + 8.73, 11.38), end, 0.067, 0.067);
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
    this.steps(95, -3.5, 9, 0, 4.7, 0, 3.6, 18);
    for (const z of [-5.87, -1.13]) {
      this.rail([95, z], [104, z], 0, 3.6, false);
      for (const dx of [0.02, 3, 6, 9]) {
        const base = dx * 0.386;
        this.box(this.timber, 95 + dx, base, z, 0.097, 2.26, 0.097);
        this.box(this.steel, 95 + dx, base + 2.2, z, 0.24, 0.51, 0.24);
        this.box(this.warm, 95 + dx, base + 2.24, z, 0.249, 0.39, 0.249);
        this.box(this.snow, 95 + dx, base + 2.71, z, 0.28, 0.1, 0.28);
      }
    }
    this.deck(118, -3.5, 28, 4.66, 3.6);
    this.rope([104.6, -5.85], [129.8, -5.85], 3.54);
    this.rope([104.6, -1.12], [121, -1.12], 3.54);
    this.rope([104.1, 0.3], [104.1, 16.3], 3.45);
    this.rope([104.1, -19.8], [104.1, -7], 3.45);
    for (const z of [-16, -9, 2, 9, 15]) {
      for (const x of [108.8, 116.8, 124.8]) {
        const y = 3.45;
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
    for (const z of [-17, -10, 4]) {
      k.cyl(k.S, this.wood, 2.51, 0.19, 131, 3.43, z, 24);
      k.cyl(k.S, this.snow, 2.55, 0.059, 131, 3.62, z, 24);
      k.addCol(129, 133, 3.43, 3.68, z - 2, z + 2);
    }
    for (const x of [108, 116, 124, 132]) this.lamp(x, -19.2, 3.45);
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
