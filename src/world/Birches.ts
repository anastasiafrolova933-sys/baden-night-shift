import * as THREE from 'three';
import type { Kit } from './Kit';

const V = THREE.Vector3;
function seeded(seed: number) {
  let n = (seed * 23451 + 8933) >>> 0;
  return () => (n = (Math.imul(n, 1664525) + 1013904223) >>> 0) / 4294967296;
}

function birchBark() {
  const rand = seeded(19);
  const c = document.createElement('canvas');
  const w = c.width = 512, h = c.height = 1024;
  const g = c.getContext('2d')!;
  g.fillStyle = '#c9c4b8';
  g.fillRect(0, 0, w, h);
  for (let i = 0; i < 4300; i++) {
    g.fillStyle = rand() > .4 ? 'rgba(255,255,255,.09)' : 'rgba(68,58,50,.05)';
    g.fillRect(rand() * w, rand() * h, 5 + rand() * 75, 1 + rand() * 6);
  }
  for (let i = 0; i < 185; i++) {
    const x = rand() * w, y = rand() * h, spread = 8 + 95 * rand() ** 2;
    const r = i % 8 ? rand() * 2.8 : 10 + rand() * 26;
    for (let j = 0; j < spread; j += 1.8) {
      const t = j / spread, s = r * (1 - 2 * Math.abs(.5 - t)) * (.44 + .65 * rand());
      const a = (x + j) % w, b = y + Math.sin(t * 5 + x) * r * .19;
      g.fillStyle = 'rgba(250,248,242,.6)';
      g.fillRect(a, b + s * .75, 2, 2);
      g.fillStyle = rand() < .32 ? '#60584d' : '#37322f';
      g.fillRect(a, b - s, 2.5, 1 + s * 1.75);
    }
  }
  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 8;
  map.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshStandardMaterial({ map, bumpMap: map, bumpScale: .024, roughness: .88 });
}

// Тонкие ветви и иней уходят в полупрозрачную дымку по мере удаления.
// Прозрачная текстура с mip-уровнями удерживает непрерывный силуэт в движении.
function winterTwigs() {
  const rand = seeded(156);
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const g = c.getContext('2d')!;
  g.lineCap = 'round';
  function shoot(x: number, y: number, angle: number, len: number, depth: number) {
    const n = depth + 3;
    const curve = (.15 + rand() * .57) * (depth < 3 ? 1 : .47);
    const skin = ['#7a6962', '#614e41', '#57473e', '#372f29'][depth];
    for (let i = 0; i < n; i++) {
      const t = i / n;
      const thickness = (1.45 + depth ** 1.65) * (1 - .54 * t);
      angle += (rand() - .5) * .34 + curve / n;
      const u = x + Math.cos(angle) * len / n, v = y + Math.sin(angle) * len / n;
      const stroke = (offset: number, w: number, color: string) => {
        g.strokeStyle = color;
        g.lineWidth = w;
        g.beginPath();
        g.moveTo(x, y - offset);
        g.lineTo(u, v - offset);
        g.stroke();
      };
      stroke(0, thickness, skin);
      if (rand() < .72) stroke(.55 * thickness, thickness * (.47 + rand()), '#d6d5d0');
      if (depth && i && i < n - 1) {
        const a = angle + (i % 2 ? 1 : -1) * (.35 + rand() * .88);
        shoot(u, v, a, len * (.37 + .31 * rand()), depth - 1);
      }
      x = u; y = v;
    }
  }
  for (let i = -1; i <= 1; i++) shoot(3, 256, -.31 + i * .58, 257 + rand() * 87, 3);
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  const mat = new THREE.MeshLambertMaterial({
    map, side: THREE.DoubleSide, transparent: true, depthWrite: false, alphaTest: .018,
  });
  mat.forceSinglePass = true;
  return mat;
}

// Ствол с изгибом и разветвлениями. Один пакет на материал.
export class Birches {
  private trunk = birchBark();
  private spray = winterTwigs();
  private twigs = new THREE.MeshLambertMaterial({ color: 0x4d423a });
  private frost = new THREE.MeshLambertMaterial({ color: 0xc3c7d0 });
  build(k: Kit, x: number, y: number, z: number, seed: number) {
    const rnd = seeded(seed + x * 8.67 + z);
    const h = 9.5 + 2.6 * rnd();
    const dir = rnd() * 6.28, off = .28 + .58 * rnd();
    const mid = (t: number) => new V(
      x + Math.sin(dir) * off * t * t + .055 * Math.sin(t * 8), y + h * t,
      z + Math.cos(dir) * off * t * t + .041 * Math.sin(t * 11)
    );
    const trunk = new THREE.CylinderGeometry(.019, .168 + rnd() * .046, h, 12, 14, true);
    const pos = trunk.attributes.position, uv = trunk.attributes.uv;
    const start = rnd();
    for (let i = 0; i < pos.count; i++) {
      const t = uv.getY(i), p = mid(t);
      const scale = 1 + .26 * Math.exp(-t * 29) + .044 * Math.sin(uv.getX(i) * 31.416 + 4 * t);
      pos.setXYZ(i, p.x + pos.getX(i) * scale, p.y, p.z + pos.getZ(i) * scale);
      uv.setXY(i, uv.getX(i) + start, start + t * h / 2.4);
    }
    trunk.computeVertexNormals();
    k.S.add(this.trunk, trunk, false, true);
    const axis = new V(0, 1, 0);
    const limb = (a: THREE.Vector3, b: THREE.Vector3, r: number, pale = false) => {
      const delta = b.clone().sub(a);
      const geo = new THREE.CylinderGeometry(r * .36, r, delta.length(), r > .027 ? 6 : 3, 1, true);
      geo.translate(0, delta.length() / 2, 0);
      geo.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(axis, delta.normalize()));
      geo.translate(a.x, a.y, a.z);
      k.S.add(pale ? this.frost : this.twigs, geo, false, false);
    };
    for (let i = 0; i < 17; i++) {
      const t = .33 + i * .039 + .017 * rnd();
      const p = mid(t), az = dir + 2.4 * i + .52 * rnd();
      const l = (.76 + rnd() * .9) * (1.33 - t);
      const q = p.clone().add(new V(Math.cos(az) * l, .55 + rnd() * .88, Math.sin(az) * l));
      limb(p, q, .026 + .054 * (1 - t));
      if (i < 3) continue;
      for (let j = -1; j <= 1; j++) {
        const f = q.clone().lerp(p, j === 0 ? 0 : .15 + rnd() * .32);
        const a = az + j * (.45 + rnd() * .77);
        const end = f.clone().add(new V(Math.cos(a) * l, .38 + .87 * rnd(), Math.sin(a) * l));
        limb(f, end, .029, rnd() < .29);
        const b = a + rnd() * .68 - .34;
        const size = 1.05 + rnd() * .75;
        const start = end.clone().lerp(f, .17 + rnd() * .22);
        const fan = new THREE.PlaneGeometry(size, size);
        fan.translate(size * .49, 0, 0);
        fan.rotateX((rnd() - .5) * 1.45);
        fan.rotateZ(rnd() * 1.37 - .55);
        fan.rotateY(-b);
        k.S.add(this.spray, fan.translate(start.x, start.y, start.z), false, false);
      }
    }
  }
}
