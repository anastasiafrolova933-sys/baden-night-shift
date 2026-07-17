import * as THREE from 'three';

// Короткоживущие визуальные эффекты: трассеры, искры попаданий, кровь, частицы.
interface Fx {
  obj: THREE.Object3D;
  ttl: number;
  life: number;
  baseOpacity: number;
}

interface Particle {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  ttl: number;
  life: number;
}

interface BurstOpts {
  count?: number;
  speed?: number;
  size?: number;
  up?: number;
}

export class Effects {
  private static unitBox = new THREE.BoxGeometry(1, 1, 1);
  private list: Fx[] = [];
  private particles: Particle[] = [];

  constructor(private scene: THREE.Scene) {}

  /** Разлетающиеся осколки с гравитацией. */
  burst(at: THREE.Vector3, color: number, opts: BurstOpts = {}): void {
    const { count = 8, speed = 3, size = 0.055, up = 1.6 } = opts;
    for (let i = 0; i < count; i++) {
      const mesh = new THREE.Mesh(
        Effects.unitBox,
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 1 })
      );
      mesh.scale.setScalar(size * (0.7 + Math.random() * 0.6));
      mesh.position.copy(at);
      mesh.rotation.set(Math.random() * 3, Math.random() * 3, 0);
      this.scene.add(mesh);
      const a = Math.random() * Math.PI * 2;
      const v = new THREE.Vector3(
        Math.cos(a) * speed * (0.3 + Math.random() * 0.7),
        up * (0.4 + Math.random() * 0.8),
        Math.sin(a) * speed * (0.3 + Math.random() * 0.7)
      );
      const ttl = 0.45 + Math.random() * 0.35;
      this.particles.push({ mesh, vel: v, ttl, life: ttl });
    }
  }

  tracer(from: THREE.Vector3, to: THREE.Vector3): void {
    const geo = new THREE.BufferGeometry().setFromPoints([from, to]);
    const mat = new THREE.LineBasicMaterial({ color: 0xffd589, transparent: true, opacity: 0.85 });
    this.add(new THREE.Line(geo, mat), 0.07, 0.85);
  }

  impact(at: THREE.Vector3, color = 0xffb066, size = 0.07): void {
    const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9 });
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(size, 6, 6), mat);
    mesh.position.copy(at);
    this.add(mesh, 0.13, 0.9);
    this.burst(at, color, { count: 4, speed: 2.2, size: 0.03, up: 1.2 });
  }

  blood(at: THREE.Vector3): void {
    const mat = new THREE.MeshBasicMaterial({ color: 0x8a1a12, transparent: true, opacity: 0.9 });
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.14, 6, 6), mat);
    mesh.position.copy(at);
    this.add(mesh, 0.13, 0.9);
    this.burst(at, 0x8a1a12, { count: 9, speed: 3.2, size: 0.06, up: 1.8 });
  }

  splash(at: THREE.Vector3): void {
    const mat = new THREE.MeshBasicMaterial({ color: 0x9fe8f2, transparent: true, opacity: 0.9 });
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.12, 6, 6), mat);
    mesh.position.copy(at);
    this.add(mesh, 0.13, 0.9);
    this.burst(at, 0x9fe8f2, { count: 7, speed: 1.6, size: 0.045, up: 3 });
  }

  /** Облачко при исчезновении трупа. */
  poof(at: THREE.Vector3): void {
    this.burst(at, 0x6b7a52, { count: 10, speed: 1.4, size: 0.07, up: 1.2 });
  }

  private add(obj: THREE.Object3D, ttl: number, baseOpacity: number): void {
    this.scene.add(obj);
    this.list.push({ obj, ttl, life: ttl, baseOpacity });
  }

  update(dt: number): void {
    for (let i = this.list.length - 1; i >= 0; i--) {
      const fx = this.list[i];
      fx.life -= dt;
      if (fx.life <= 0) {
        this.dispose(fx);
        this.list.splice(i, 1);
        continue;
      }
      const mat = (fx.obj as THREE.Mesh).material as THREE.Material;
      mat.opacity = (fx.life / fx.ttl) * fx.baseOpacity;
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.scene.remove(p.mesh);
        (p.mesh.material as THREE.Material).dispose();
        this.particles.splice(i, 1);
        continue;
      }
      p.vel.y -= 9.8 * dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      if (p.mesh.position.y < 0.02 && p.vel.y < 0) {
        p.mesh.position.y = 0.02;
        p.vel.y *= -0.35;
        p.vel.x *= 0.6;
        p.vel.z *= 0.6;
      }
      (p.mesh.material as THREE.Material).opacity = p.life / p.ttl;
    }
  }

  clear(): void {
    for (const fx of this.list) this.dispose(fx);
    this.list = [];
    for (const p of this.particles) {
      this.scene.remove(p.mesh);
      (p.mesh.material as THREE.Material).dispose();
    }
    this.particles = [];
  }

  private dispose(fx: Fx): void {
    this.scene.remove(fx.obj);
    const mesh = fx.obj as THREE.Mesh;
    mesh.geometry.dispose();
    (mesh.material as THREE.Material).dispose();
  }
}
