import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { AABB } from './Level';
import { LoungerSet } from './Loungers';
import { SKY_LIGHT } from './SkyLight';

// Предметы по фото терм: пластиковые шезлонги с поднятой спинкой, массажные
// «гусаки» из нержавейки с падающей водой, геодезический купол-глэмпинг, шатёр,
// поручни лестницы. Всё, что повторяется, склеено в одну геометрию или инстансы —
// по одному вызову отрисовки на вид предмета.

// ---------- шезлонги ----------

/** Куда смотрит изголовье (спинка); ноги — к бассейну. */
export type Heading = 'e' | 'w' | 's' | 'n';
export interface LoungerSpot { x: number; z: number; head: Heading; }

const HEAD_ROT: Record<Heading, number> = { e: 0, w: Math.PI, s: -Math.PI / 2, n: Math.PI / 2 };
const LOUNGER_LEN = 1.9;
const LOUNGER_W = 0.66;

export function buildLoungers(spots: LoungerSpot[]): { mesh: THREE.InstancedMesh; colliders: AABB[] } {
  const mesh = new THREE.InstancedMesh(loungerGeometry(), loungerMaterial(), spots.length);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const one = new THREE.Vector3(1, 1, 1);
  const colliders: AABB[] = [];
  spots.forEach((s, i) => {
    q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), HEAD_ROT[s.head]);
    m.compose(new THREE.Vector3(s.x, 0, s.z), q, one);
    mesh.setMatrixAt(i, m);
    const alongX = s.head === 'e' || s.head === 'w';
    const hx = (alongX ? LOUNGER_LEN : LOUNGER_W) / 2;
    const hz = (alongX ? LOUNGER_W : LOUNGER_LEN) / 2;
    colliders.push({ minX: s.x - hx, maxX: s.x + hx, minY: 0, maxY: 0.45, minZ: s.z - hz, maxZ: s.z + hz });
  });
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.computeBoundingSphere();
  // с 05.12.2026 шезлонги подвижные: толкаются и дёргаются от пуль (Loungers.ts);
  // Game находит контроллер в userData.loungers, Weapon — в userData.dynamic
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const set = new LoungerSet(mesh, spots.map((s) => ({ x: s.x, z: s.z, yaw: HEAD_ROT[s.head] })), colliders);
  mesh.userData.loungers = set;
  mesh.userData.dynamic = set;
  return { mesh, colliders };
}

/** Шезлонг вдоль +X: ложе 1,3 м, спинка 0,65 м под 55° у изголовья (+X), рама и ножки. */
function loungerGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const slatted = (g: THREE.BufferGeometry, uScale: number) => {
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * uScale);
    return g;
  };
  const bed = slatted(new THREE.BoxGeometry(1.3, 0.05, LOUNGER_W), 2);
  bed.translate(-0.3, 0.335, 0);
  parts.push(bed);

  const a = THREE.MathUtils.degToRad(55);
  const back = slatted(new THREE.BoxGeometry(0.65, 0.05, LOUNGER_W), 1);
  back.rotateZ(a);
  back.translate(0.35 + Math.cos(a) * 0.325, 0.335 + Math.sin(a) * 0.325, 0);
  parts.push(back);

  for (const z of [-0.3, 0.3]) {
    const rail = new THREE.BoxGeometry(1.75, 0.06, 0.04);
    rail.translate(-0.1, 0.29, z);
    parts.push(rail);
  }
  for (const x of [-0.85, 0.3]) {
    for (const z of [-0.29, 0.29]) {
      const leg = new THREE.BoxGeometry(0.05, 0.27, 0.05);
      leg.translate(x, 0.135, z);
      parts.push(leg);
    }
  }
  // подпорка спинки
  const strut = new THREE.BoxGeometry(0.04, 0.42, 0.52);
  strut.rotateZ(-0.35);
  strut.translate(0.62, 0.5, 0);
  parts.push(strut);
  return mergeGeometries(parts)!;
}

/** Белый пластик с прорезями между ламелями (7 ламелей на 0,65 м). */
function loungerMaterial(): THREE.MeshStandardMaterial {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 32;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f3f2ee';
  g.fillRect(0, 0, 128, 32);
  g.fillStyle = '#9fa19d';
  for (let k = 0; k < 7; k++) g.fillRect(Math.round((k * 128) / 7), 0, 3, 32);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45 });
}

// ---------- массажные трубы ----------

export interface JetStationSpec {
  x: number; z: number;    // центр площадки
  along: 'x' | 'z';        // вдоль какой оси стоят трубы
  out: 1 | -1;             // куда загибаются «гусаки» (по второй оси)
  count: number;
  spacing: number;
  topY: number;            // верх площадки
}

/** Гусак: вертикаль, полукруг сверху и короткий спуск — вода падает вниз. */
class Gooseneck extends THREE.Curve<THREE.Vector3> {
  constructor(
    private base: THREE.Vector3, private out: THREE.Vector3,
    private h: number, private r: number, private drop: number,
  ) { super(); }
  private get lengths(): [number, number, number] { return [this.h - this.r, Math.PI * this.r, this.drop]; }
  getPoint(t: number, target = new THREE.Vector3()): THREE.Vector3 {
    const [l1, l2, l3] = this.lengths;
    const s = t * (l1 + l2 + l3);
    target.copy(this.base);
    if (s <= l1) return target.setY(this.base.y + s);
    if (s <= l1 + l2) {
      const f = (s - l1) / this.r;
      target.y = this.base.y + this.h - this.r + this.r * Math.sin(f);
      return target.addScaledVector(this.out, this.r - this.r * Math.cos(f));
    }
    target.y = this.base.y + this.h - this.r - (s - l1 - l2);
    return target.addScaledVector(this.out, 2 * this.r);
  }
}

export interface JetsResult {
  pipes: THREE.Mesh;        // все трубы и фланцы одной геометрией
  streams: THREE.Mesh;      // все струи
  splashes: THREE.Mesh;     // пенные круги в местах падения
  foam: Array<{ x: number; z: number; r: number }>;
  update(time: number): void;
}

export function buildJets(stations: JetStationSpec[], steel: THREE.Material, waterY: number): JetsResult {
  const pipeGeos: THREE.BufferGeometry[] = [];
  const streamGeos: THREE.BufferGeometry[] = [];
  const splashGeos: THREE.BufferGeometry[] = [];
  const foam: JetsResult['foam'] = [];
  const H = 1.45;   // высота гусака над площадкой
  const R = 0.4;    // радиус изгиба
  const DROP = 0.14;
  for (const st of stations) {
    const axis = st.along === 'x' ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 0, 1);
    const out = st.along === 'x' ? new THREE.Vector3(0, 0, st.out) : new THREE.Vector3(st.out, 0, 0);
    for (let i = 0; i < st.count; i++) {
      const offs = (i - (st.count - 1) / 2) * st.spacing;
      const base = new THREE.Vector3(st.x, st.topY, st.z).addScaledVector(axis, offs);
      pipeGeos.push(new THREE.TubeGeometry(new Gooseneck(base, out, H, R, DROP), 56, 0.065, 10, false));
      const flange = new THREE.CylinderGeometry(0.12, 0.12, 0.04, 14);
      flange.translate(base.x, base.y + 0.02, base.z);
      pipeGeos.push(flange);
      const nozzle = base.clone().addScaledVector(out, 2 * R);
      nozzle.y = st.topY + H - R - DROP;
      const len = nozzle.y - waterY;
      // струя расширяется книзу — вода разбивается и летит шире
      const s = new THREE.CylinderGeometry(0.06, 0.14, len, 12, 1, true);
      s.translate(nozzle.x, waterY + len / 2, nozzle.z);
      streamGeos.push(s);
      const ring = new THREE.RingGeometry(0.03, 0.6, 28, 1).rotateX(-Math.PI / 2);
      ring.translate(nozzle.x, waterY + 0.012, nozzle.z);
      splashGeos.push(ring);
    }
    const c = new THREE.Vector3(st.x, 0, st.z).addScaledVector(out, 2 * R);
    foam.push({ x: c.x, z: c.z, r: ((st.count - 1) * st.spacing) / 2 + 0.9 });
  }

  const pipes = new THREE.Mesh(mergeGeometries(pipeGeos.map((g) => g.toNonIndexed()))!, steel);
  pipes.castShadow = true;
  pipes.receiveShadow = true;

  // свет неба ночью (Night.ts) — общий uniform по ссылке, как у пара
  const streamMat = new THREE.ShaderMaterial({
    uniforms: { ...THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { time: { value: 0 } }]), ...SKY_LIGHT.uniforms },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      #include <common>
      #include <fog_pars_vertex>
      void main() {
        vUv = uv;
        vec4 mvPosition = viewMatrix * modelMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,
    fragmentShader: /* glsl */ `
      uniform float time;
      uniform float uSkyLight;
      varying vec2 vUv;
      #include <common>
      #include <fog_pars_fragment>
      float h12(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
      float vn(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(h12(i), h12(i + vec2(1.0, 0.0)), u.x), mix(h12(i + vec2(0.0, 1.0)), h12(i + vec2(1.0, 1.0)), u.x), u.y);
      }
      void main() {
        // струи текут вниз: шум сдвигается по высоте со временем
        float n = vn(vec2(vUv.x * 14.0, vUv.y * 9.0 + time * 7.0)) * 0.65
                + vn(vec2(vUv.x * 31.0, vUv.y * 21.0 + time * 12.0)) * 0.35;
        float a = mix(0.5, 0.95, smoothstep(0.25, 0.8, n)) * smoothstep(0.0, 0.05, vUv.y);
        vec3 col = mix(vec3(0.7, 0.86, 0.9), vec3(1.0), smoothstep(0.35, 0.85, n)) * uSkyLight;
        gl_FragColor = vec4(col, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    fog: true,
  });
  const streams = new THREE.Mesh(mergeGeometries(streamGeos)!, streamMat);
  streams.renderOrder = 1;

  // пенный круг под каждой струёй: рваная белая пена, бежит от центра
  const splashMat = new THREE.ShaderMaterial({
    uniforms: { ...THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { time: { value: 0 } }]), ...SKY_LIGHT.uniforms },
    vertexShader: streamMat.vertexShader,
    fragmentShader: /* glsl */ `
      uniform float time;
      uniform float uSkyLight;
      varying vec2 vUv;
      #include <common>
      #include <fog_pars_fragment>
      float h12(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
      float vn(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(mix(h12(i), h12(i + vec2(1.0, 0.0)), u.x), mix(h12(i + vec2(0.0, 1.0)), h12(i + vec2(1.0, 1.0)), u.x), u.y);
      }
      void main() {
        vec2 p = vUv - 0.5;
        float r = length(p) * 2.0;
        vec2 flow = normalize(p + 1e-4) * time * 0.9;
        float n = vn(p * 11.0 - flow * 3.0) * 0.6 + vn(p * 23.0 + vec2(time * 0.7, -time)) * 0.4;
        float a = (1.0 - smoothstep(0.25, 1.0, r)) * smoothstep(0.32, 0.72, n + (1.0 - r) * 0.25);
        gl_FragColor = vec4(vec3(0.95, 0.98, 1.0) * uSkyLight, a * 0.95);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`,
    transparent: true,
    depthWrite: false,
    fog: true,
  });
  const splashes = new THREE.Mesh(mergeGeometries(splashGeos)!, splashMat);
  splashes.renderOrder = 1;

  return {
    pipes,
    streams,
    splashes,
    foam,
    update: (time) => {
      streamMat.uniforms.time.value = time;
      splashMat.uniforms.time.value = time;
    },
  };
}

// ---------- купол, шатёр, поручни ----------

/** Геодезический купол из треугольных граней (как глэмпинг на фото), снег на пологих гранях. */
export function geodesicDome(radius: number): THREE.Mesh {
  const ico = new THREE.IcosahedronGeometry(radius, 2);
  const src = ico.attributes.position;
  const pos: number[] = [];
  const col: number[] = [];
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  const n = new THREE.Vector3();
  for (let i = 0; i < src.count; i += 3) {
    a.fromBufferAttribute(src, i);
    b.fromBufferAttribute(src, i + 1);
    c.fromBufferAttribute(src, i + 2);
    if ((a.y + b.y + c.y) / 3 < -0.05 * radius) continue;
    for (const p of [a, b, c]) pos.push(p.x, Math.max(0, p.y), p.z);
    n.subVectors(b, a).cross(c.clone().sub(a)).normalize();
    const snow = n.y > 0.8;
    const v = 0.97 + ((i * 7919) % 13) / 260; // лёгкий разнобой панелей
    const rgb = snow ? [0.9, 0.93, 0.97] : [0.86 * v, 0.82 * v, 0.75 * v];
    for (let k = 0; k < 3; k++) col.push(rgb[0], rgb[1], rgb[2]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.computeVertexNormals(); // треугольники не связаны — грани плоские, как панели
  const mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 }));
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/** Шатёр: четыре стойки, белый подзор и синяя пирамидальная крыша (как на аэрофото). */
export function gazebo(size: number, height: number, steel: THREE.Material): THREE.Group {
  const grp = new THREE.Group();
  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(size * 0.75, 1.1, 4, 1).rotateY(Math.PI / 4),
    new THREE.MeshStandardMaterial({ color: 0x2b5db0, roughness: 0.7, side: THREE.DoubleSide })
  );
  roof.position.y = height + 0.55;
  roof.castShadow = true;
  grp.add(roof);
  const valance = new THREE.Mesh(
    new THREE.BoxGeometry(size * 1.06, 0.22, size * 1.06),
    new THREE.MeshStandardMaterial({ color: 0xe9edf2, roughness: 0.8 })
  );
  valance.position.y = height - 0.08;
  grp.add(valance);
  const h = size / 2;
  for (const [x, z] of [[-h, -h], [h, -h], [-h, h], [h, h]]) {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, height, 8), steel);
    pole.position.set(x, height / 2, z);
    pole.castShadow = true;
    grp.add(pole);
  }
  return grp;
}

/** Поручень из трубы: ломаная по точкам + стойки до пола. */
export function handrail(path: THREE.Vector3[], posts: Array<[THREE.Vector3, number]>): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(path, false, 'catmullrom', 0.05), 40, 0.028, 8, false),
  ];
  for (const [top, floorY] of posts) {
    const len = top.y - floorY;
    const p = new THREE.CylinderGeometry(0.024, 0.024, len, 8);
    p.translate(top.x, floorY + len / 2, top.z);
    parts.push(p);
  }
  return mergeGeometries(parts.map((g) => g.toNonIndexed()))!;
}
