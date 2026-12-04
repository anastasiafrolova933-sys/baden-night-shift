import * as THREE from 'three';
import { CONFIG } from '../core/config';
import type { Sound } from '../core/Sound';
import type { Health } from './Health';

const P = CONFIG.pickups;

interface Pickup {
  mesh: THREE.Group;
  ttl: number;
  t: number;
  baseY: number; // пол под аптечкой (на улице 0, в здании 1,05)
}

// Аптечки: с шансом выпадают из зомби, крутятся и покачиваются,
// подбираются касанием (только если HP не полное), исчезают через lifetime.
export class Pickups {
  private list: Pickup[] = [];

  constructor(private scene: THREE.Scene, private sound: Sound) {}

  maybeDrop(x: number, y: number, z: number): void {
    if (Math.random() > P.dropChance) return;
    this.drop(x, y, z);
  }

  drop(x: number, y: number, z: number): void {
    const g = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.32, 0.32),
      new THREE.MeshStandardMaterial({ color: 0xf2f0ea, roughness: 0.5 })
    );
    body.castShadow = true;
    g.add(body);
    const crossMat = new THREE.MeshStandardMaterial({
      color: 0xd23b2f,
      emissive: 0xd23b2f,
      emissiveIntensity: 0.55,
    });
    const c1 = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.07, 0.34), crossMat);
    const c2 = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.2, 0.34), crossMat);
    g.add(c1, c2);
    g.position.set(x, y + 0.45, z);
    this.scene.add(g);
    this.list.push({ mesh: g, ttl: P.lifetime, t: Math.random() * Math.PI * 2, baseY: y });
  }

  update(dt: number, playerPos: THREE.Vector3, health: Health): void {
    for (let i = this.list.length - 1; i >= 0; i--) {
      const p = this.list[i];
      p.ttl -= dt;
      p.t += dt;
      p.mesh.rotation.y += dt * 2;
      p.mesh.position.y = p.baseY + 0.45 + Math.sin(p.t * 3) * 0.08;
      // мигание перед исчезновением
      if (p.ttl < 3) p.mesh.visible = Math.sin(p.ttl * 12) > -0.4;

      const near =
        Math.hypot(playerPos.x - p.mesh.position.x, playerPos.z - p.mesh.position.z) < 1.15 &&
        Math.abs(playerPos.y - p.baseY) < 1;
      if (near && health.current < health.max && !health.isDead) {
        health.heal(P.healAmount);
        this.sound.pickup();
        this.remove(i);
        continue;
      }
      if (p.ttl <= 0) this.remove(i);
    }
  }

  private remove(i: number): void {
    const p = this.list[i];
    this.scene.remove(p.mesh);
    p.mesh.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.geometry) m.geometry.dispose();
      if (m.material) (Array.isArray(m.material) ? m.material : [m.material]).forEach((mm) => mm.dispose());
    });
    this.list.splice(i, 1);
  }

  reset(): void {
    for (let i = this.list.length - 1; i >= 0; i--) this.remove(i);
  }
}
