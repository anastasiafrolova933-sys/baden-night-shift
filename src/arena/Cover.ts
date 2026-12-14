import * as THREE from 'three';
import type { Game } from '../core/Game';
import type { AABB } from '../world/Level';
import map from './map.json';

type Box = { mesh: THREE.Mesh<THREE.BoxGeometry, THREE.MeshStandardMaterial>; bounds: AABB; hp: number };
type Chip = { pos: THREE.Vector3; v: THREE.Vector3; angle: number; floor: number; age: number };

// A single shared texture per damage state. The geometry is kept out of the static batch.
function boards(damage: number) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#37261c';
  g.fillRect(0, 0, 256, 256);
  const plank = (x: number, y: number, w: number, h: number, light: boolean) => {
    g.fillStyle = light ? '#cd9a65' : '#ac7445';
    g.fillRect(x, y, w, h);
    for (let i = 0; i < 120; i++) {
      g.fillStyle = i % 3 ? '#451e101a' : '#ffe3b536';
      g.fillRect(x + Math.random() * w, y + Math.random() * h, 1, Math.random() * 20);
    }
    g.fillStyle = '#372619';
    g.fillRect(x + w - 2, y, 2, h);
    g.fillRect(x, y + h - 2, w, 2);
  };
  for (let i = 0; i < 6; i++) plank(20 + 36 * i, 20, 35, 216, i % 3 === 0);
  g.save();
  g.translate(128, 128);
  g.rotate(0.7854);
  plank(-13, -152, 26, 304, true);
  g.restore();
  for (let i = 0; i < 4; i++) {
    plank(0, 0, 23, 234, true);
    g.fillStyle = '#382a21';
    g.beginPath();
    g.arc(11, 12, 3, 0, Math.PI * 2);
    g.fill();
    g.translate(256, 0);
    g.rotate(Math.PI / 2);
  }
  g.fillStyle = '#e3d8b8';
  g.fillRect(39, 44, 65, 41);
  g.fillStyle = '#231d16';
  g.font = '900 22px Arial';
  g.fillText('↑↑', 55, 67);
  for (let i = 0; i < 15; i++) g.fillRect(44 + 3.6 * i, 71, 1 + (i % 3), 9);
  for (let i = 0; i < damage * 3; i++) {
    g.fillStyle = '#2d160e';
    g.beginPath();
    const x = 38 + Math.random() * 180,
      y = 50 + Math.random() * 150;
    g.moveTo(x, y - 48);
    g.lineTo(x + 10, y);
    g.lineTo(x + 3, y + 50);
    g.lineTo(x - 7, y + 6);
    g.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.92 });
}

export class Cover {
  boxes: Box[] = [];
  private materials = [boards(0), boards(1), boards(2)];
  private chips: Chip[] = [];
  private plank = new THREE.Object3D();
  private debris = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.48, 0.058, 0.15),
    new THREE.MeshStandardMaterial({ color: 0xb48050 }),
    180
  );

  constructor(private g: Game) {
    const geo = new THREE.BoxGeometry(1.25, 1.25, 1.25);
    for (const [x, z] of map.crates) {
      const y = g.level.groundHeightAt(x, z, 0.1);
      const mesh = new THREE.Mesh(geo, this.materials[0]);
      mesh.position.set(x, y + 0.625, z);
      mesh.userData.crate = this.boxes.length;
      mesh.castShadow = mesh.receiveShadow = true;
      const bounds = {
        minX: x - 0.625,
        maxX: x + 0.625,
        minZ: z - 0.625,
        maxZ: z + 0.625,
        minY: y,
        maxY: y + 1.25,
      };
      this.boxes.push({ mesh, bounds, hp: map.durability });
      g.scene.add(mesh);
      g.level.addCover(bounds, mesh);
    }
    this.debris.count = 0;
    this.debris.frustumCulled = false;
    g.scene.add(this.debris);
  }

  reset() {
    this.chips.length = this.debris.count = 0;
    for (const b of this.boxes) {
      if (b.bounds.off) {
        this.g.level.raycastTargets.push(b.mesh);
        this.g.level.pathDirty.push(b.bounds);
      }
      b.bounds.off = false;
      b.mesh.visible = true;
      b.hp = map.durability;
      b.mesh.material = this.materials[0];
    }
  }

  hit(i: number, hp = this.boxes[i].hp - 1, silent = false) {
    const b = this.boxes[i];
    if (!b || b.hp <= hp) return;
    b.hp = hp;
    const pos = b.mesh.position;
    if (!silent) this.g.sound.impact('wood', hp ? 0.6 : 1, pos);
    if (hp) {
      b.mesh.material = this.materials[map.durability - hp];
      return;
    }
    b.mesh.visible = false;
    b.bounds.off = true;
    const targets = this.g.level.raycastTargets;
    const j = targets.indexOf(b.mesh);
    if (j >= 0) targets.splice(j, 1);
    this.g.level.pathDirty.push(b.bounds);
    if (silent) return;
    this.g.effects.poof(pos);
    for (let k = 0; k < 15; k++) {
      const a = k * 2.4;
      this.chips.push({
        pos: pos.clone(),
        v: new THREE.Vector3(Math.cos(a) * 2, 1 + Math.random() * 3, Math.sin(a) * 2),
        angle: a,
        floor: b.bounds.minY + 0.04,
        age: 0,
      });
    }
  }

  update(dt: number) {
    if (!this.chips.length) return;
    let n = 0;
    for (const d of this.chips) {
      d.age += dt;
      if (d.age > 12) continue;
      d.v.y -= 12 * dt;
      d.pos.addScaledVector(d.v, dt);
      if (d.pos.y <= d.floor) {
        d.pos.y = d.floor;
        d.v.multiplyScalar(0.62);
        d.v.y *= -0.4;
      }
      this.plank.position.copy(d.pos);
      this.plank.scale.setScalar(Math.min(1, 12 - d.age));
      this.plank.rotation.set(
        0,
        d.angle,
        Math.min(1, (d.pos.y - d.floor) * 3) * Math.sin(7 * d.age + d.angle)
      );
      this.plank.updateMatrix();
      this.debris.setMatrixAt(n, this.plank.matrix);
      this.chips[n++] = d;
    }
    this.debris.count = this.chips.length = n;
    this.debris.instanceMatrix.needsUpdate = true;
  }
}
