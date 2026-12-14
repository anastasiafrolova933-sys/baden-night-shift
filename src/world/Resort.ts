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
      const bottom = dz === 0 && n > 10 ? low : y - 0.245;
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
      this.trees.push([69.22 + Math.sin(i) * 0.45, -83 + i * 3.98]);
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
    // Проход на уровне земли под мостом вдоль фасада БК.
    this.deck(66.55, -3.55, 11.3, 3.72, 2.8);
    for (const z of [-5.3, -1.8]) {
      this.rail([61.28, z], [72.19, z], 2.8);
      this.rail([72.19, z], [79.19, z], 2.8, 0, false);
      for (const x of [63.6, 68.2, 72.05]) this.box(this.steel, x, 0, z, 0.21, 2.67, 0.21, true);
    }
    this.steps(79.2, -3.55, -7, 0, 3.69, 0, 2.8, 14);
    this.box(this.wood, 75.6, 0, -3.55, 6.8, 0.18, 3.68);
    this.sign(61.11, 5.54, -3.5, 'БАННЫЙ КОМПЛЕКС', 'e', 2.81);
    this.box(this.s.material('tiles', 0xc7c8ca), 86.8, -0.028, -3.55, 22.7, 0.064, 12.42);
    for (const x of [79.7, 89.8, 96.2]) for (const z of [-9.24, 2.1]) this.lamp(x, z, 0.035);
    this.sign(81, 2.32, 0.61, 'ПЛЯЖ   ↑     АКВАПАРК   →', 'w', 3.65);
    this.box(this.timber, 81.1, 1.95, 0.61, 0.16, 0.74, 3.83);
    for (const z of [-1, 2.22]) this.box(this.steel, 81.1, 0, z, 0.12, 2.1, 0.12, true);
    this.sign(96.9, 2.22, -7.72, 'РЕЗИДЕНЦИЯ', 'w', 3.7);
    this.box(this.timber, 96.99, 1.85, -7.72, 0.16, 0.75, 3.96);
    for (const z of [-9.4, -6.03]) this.box(this.steel, 97, 0, z, 0.15, 2, 0.15, true);
  }
  private residences() {
    this.house(79, -18.3, 0, 0, 0, true);
    this.deck(79, -11.2, 2.4, 3.35, 0.11);
    this.house(92, -25, 0, 0, 0);
    for (const x of [104, 114, 124, 134]) this.house(x, -34, 0, 0, 0);
    for (const z of [-24, -14, -4, 6, 16, 26, 36]) this.house(148, z, 0, -1, 0);
    for (const x of [103, 114, 125]) this.house(x, 45, 0, 2, 0);
    this.house(94, 41, 0, 2, 0);
    this.trees.push(
      [70, -28],
      [76, -32],
      [79, -27],
      [85, -23],
      [88, -16],
      [95, -13],
      [92, -33],
      [99, -26],
      [73, -12],
      [72, 4],
      [73, 14],
      [75, 21],
      [70, 32],
      [86, 31],
      [96, 26],
      [88, 40],
      [100, 48],
      [119, 41],
      [130, 36],
      [137, 39],
      [129, 21],
      [105, 23]
    );
    for (let i = 0; i < 7; i++) {
      this.trees.push([144 + (i % 2) * 4, -29 + i * 10]);
      this.birch(140.3, -21 + i * 9, 0, i);
    }
    for (const x of [109, 119, 129]) this.trees.push([x, -32.4]);
    for (const x of [73, 85, 96, 102]) this.birch(x, -14.5, terrainHeight(x, -14.5), x);
    const asphalt = this.s.material('stone', 0x757984);
    this.box(asphalt, 111, -0.1, 30.3, 61, 0.118, 5.65);
    this.box(asphalt, 121, -0.09, 36, 32, 0.11, 5.8);
    for (let i = 0; i < 12; i++) {
      this.box(this.snow, 105.6 + 2.7 * i, 0.021, 36, 0.089, 0.012, 5.54);
      this.box(this.snow, 83 + i * 4.86, 0.02, 30.4, 2.23, 0.01, 0.095);
    }
    for (const x of [88, 103, 119, 135]) this.lamp(x, 27.2, 0);
  }
  private beach() {
    const k = this.k;
    this.steps(98, -3.5, 6, 0, 4.7, 0, 2.4, 12);
    for (const z of [-5.87, -1.13]) this.rail([98, z], [104, z], 0, 2.4, false);
    this.deck(118, -3.5, 28, 4.66, 2.4);
    for (const z of [-16, -9, 2, 9, 15]) {
      for (const x of [108.8, 116.8, 124.8]) {
        const y = 2.25;
        k.cyl(k.S, this.steel, 0.057, 2.96, x, y, z, 8);
        k.addCol(x - 0.07, x + 0.07, y, y + 2.92, z - 0.07, z + 0.07);
        for (let i = 0; i < 10; i++) {
          const a = (i * Math.PI) / 5;
          this.color(
            new THREE.CylinderGeometry(0.087, 2.06, 0.63, 1 + 2, 1, true, a, Math.PI / 5).translate(
              x,
              y + 2.68,
              z
            ),
            i % 2 ? 0x287583 : 0xe4d6b7
          );
          k.beam(
            k.S,
            this.steel,
            new V(x, y + 2.98, z),
            new V(x + 2 * Math.sin(a), y + 2.34, z + 2 * Math.cos(a)),
            0.03,
            0.03
          );
        }
        k.S.add(this.snow, new THREE.ConeGeometry(2.12, 0.66, 20).translate(x, y + 2.74, z), false, true);
        this.glow(x, y + 2.26, z, 0.078);
        for (const d of [-1, 1]) {
          const u = x + d * 1.14;
          this.box(this.timber, u, y + 0.21, z, 0.83, 0.09, 2.13);
          for (const j of [-0.77, 0.77]) this.box(this.steel, u, y, z + j, 0.69, 0.22, 0.07);
          this.box(this.snow, u, y + 0.3, z + 0.26, 0.78, 0.065, 1.53);
          k.S.add(
            this.frosty,
            new THREE.BoxGeometry(0.83, 0.096, 0.88).rotateX(0.58).translate(u, y + 0.51, z - 0.81),
            false,
            true
          );
        }
      }
    }
    // Три малые сезонные чаши с ледяной коркой.
    const ice = this.s.shine(
      new THREE.MeshStandardMaterial({ color: 0x86c8dd, roughness: 0.27, metalness: 0.22 })
    );
    for (const z of [-17, -10, 5]) {
      k.cyl(k.S, this.snow, 2.54, 0.21, 131, 2.24, z, 24);
      k.cyl(k.S, ice, 2.26, 0.015, 131, 2.45, z, 24);
      k.addCol(129, 133, 2.24, 2.45, z - 2, z + 2);
    }
    for (const x of [108, 116, 124, 132]) this.lamp(x, -21, 2.25);
  }
  private park() {
    const k = this.k;
    const tube = (path: THREE.Vector3[], r: number, col: number, n: number) => {
      const curve = new THREE.CatmullRomCurve3(path);
      // Общий каркас исключает щели в местах смены цвета.
      const geo = new THREE.TubeGeometry(curve, n * 6, r, 12, false).toNonIndexed();
      const colors = new Float32Array(geo.attributes.position.count * 3);
      const a = new THREE.Color(col),
        b = new THREE.Color(0xf9eedb);
      for (let i = 0; i < colors.length / 3; i++)
        (Math.floor(i / (6 * 12 * 6)) % 4 === 0 ? b : a).toArray(colors, i * 3);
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
    tube(spiral, 0.74, 0xef7532, 25);
    for (const [x, z, h] of [
      [83, 22, 6.3],
      [83, 18.3, 2.7],
      [92.45, 20.84, 6.15],
      [89, 17.4, 5.08],
      [85.55, 20.84, 3.98],
      [89, 24.3, 2.97],
    ]) {
      k.cyl(k.S, this.steel, 0.124, h, x, 0, z, 9);
      this.box(this.steel, x, h - 0.1, z, 1.34, 0.16, 0.34);
      k.addCol(x - 0.16, x + 0.16, 0, h, z - 0.16, z + 0.16);
    }
    this.deck(84.7, 26.61, 6.15, 2.66, 6.42);
    for (const x of [81.77, 87.6])
      for (const z of [25.43, 27.75]) this.box(this.steel, x, 0, z, 0.21, 6.4, 0.21, true);
    this.rail([81.75, 27.79], [87.6, 27.79], 6.42);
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
    this.lamp(78.3, 6, 0.03);
    this.lamp(94.4, 6, 0.03);
  }
}
