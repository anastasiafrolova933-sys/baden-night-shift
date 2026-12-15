import * as THREE from 'three';
import { Rpg } from './Rpg';
import type { Game } from '../core/Game';
import { buildings, firstContainer, recharge } from '../world/BuildingList';

type Chunk = {
  index: number;
  start: THREE.Vector3;
  stage: number;
  final: THREE.Vector3;
  scale: THREE.Vector3;
  spin: number;
  water: number | null;
  puff: boolean;
  time: number;
  duration: number;
  yaw: number;
};

// Неровный скол на торцах и узкая фаска ловят боковой свет даже у тонких щепок.
function fragmentGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(-0.49, -0.44);
  shape.lineTo(0.47, -0.44);
  shape.lineTo(0.39, -0.12);
  shape.lineTo(0.47, 0.06);
  shape.lineTo(0.42, 0.46);
  shape.lineTo(-0.44, 0.46);
  shape.lineTo(-0.41, 0.17);
  shape.closePath();
  const g = new THREE.ExtrudeGeometry(shape, {
    depth: 0.82, bevelSegments: 1, bevelSize: 0.026, bevelThickness: 0.09,
  });
  return g.center().rotateX(-Math.PI / 2);
}

function contactMaterial() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(8,13,22,0.65)');
  grad.addColorStop(0.52, 'rgba(8,13,22,0.46)');
  grad.addColorStop(1, 'rgba(8,13,22,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.MeshBasicMaterial({
    map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1,
  });
}

// Осколки не меняют пути. Их конечное положение воспроизводимо при входе в комнату.
export class Demolition {
  private button = document.getElementById('rpg')!;
  private label = this.button.querySelector('small')!;
  private meter = this.button.querySelector('i')!;
  get ready() { return this.cooldown<=0; }
  private hitPoint = new THREE.Vector3();
  private hit = new THREE.Vector3();
  private view = new THREE.Vector3();
  private cooldown = 0;
  private refresh = 0;
  private current = -1;
  private tremor = 0;
  private ringdown = 0;
  private reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  private lastLabel = '';
  private flying: Chunk[] = [];
  private dummy = new THREE.Object3D();
  private rubble = new THREE.InstancedMesh(
    fragmentGeometry(), new THREE.MeshStandardMaterial({ roughness: 0.81 }),
    buildings.reduce((sum, _, i) => sum + this.count(i) + this.count(i, 2) + this.count(i, 3), 0)
  );
  private shadows = new THREE.InstancedMesh(
    new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), contactMaterial(), this.rubble.instanceMatrix.count
  );
  private shards = new THREE.InstancedMesh(
    new THREE.TetrahedronGeometry(1),
    new THREE.MeshStandardMaterial({ color: 0xb9edff, metalness: 0.22, roughness: 0.12, emissive: 0x274758 }),
    240
  );
  private glassIndex = 0;
  private rpg = new Rpg(this.g);
  onLaunch?: (id: number, x: number, y: number, z: number) => boolean;
  launch(...args: Parameters<Rpg['launch']>) { this.rpg.launch(...args); }
  land(serial: number) { this.rpg.land(serial); }
  cancelFlights() { this.rpg.clear(); }
  private arrive = (id: number, { x, y, z }: THREE.Vector3) => {
    if (id===buildings.length) {
      if (this.g.level.car.group.position.distanceTo(this.hitPoint.set(x,y,z))<3.65) this.g.vehicle.damage(0);
      return;
    }
    const p = this.g.level.buildings.parts[id];
    if (p?.hp) this.apply(id, p.hp - 1, x, y, z);
  };

  constructor(private g: Game) {
    this.shadows.count = this.rubble.count = 0;
    this.shadows.frustumCulled = false;
    this.shadows.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.rubble.castShadow = !g.touchMode;
    this.rubble.frustumCulled = false;
    this.rubble.receiveShadow = true;
    this.rubble.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.rubble.setColorAt(0, new THREE.Color());
    this.shards.count = 0;
    this.shards.frustumCulled = false;
    this.shards.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    g.scene.add(this.rubble, this.shards, this.shadows);
    this.button.onmousedown = e => e.stopPropagation();
    this.button.onclick = e => {
      e.stopPropagation();
      this.button.blur();
      this.g.input.press('KeyF');
    };
  }

  private count(id: number, stage = 4) {
    if (stage === 1) return this.g.touchMode ? 54 : 98;
    if (stage === 2) return id < 3 ? 34 : 7;
    if (stage === 3) return id < 3 ? 41 : 8;
    return id < 3 ? 110 : 24;
  }

  reset() {
    this.cancelFlights();
    this.g.level.buildings.reset();
    this.current = -1;
    this.cooldown = this.refresh = 0;
    this.button.hidden = true;
    this.shadows.count = this.rubble.count = this.shards.count = this.glassIndex = 0;
    this.tremor = 0;
    this.flying.length = 0;
  }

  update(dt: number, active: boolean) {
    const { level, input, camera } = this.g;
    if (dt > 0) {
      this.cooldown = Math.max(0, this.cooldown - dt);
      const crushed=level.buildings.update(dt,active || this.g.arena?.active ? this.g.player.position : undefined);
      if (crushed>=0) this.g.crushed(crushed);
      this.animate(dt);
      this.rpg.update(dt, this.arrive);
      if (this.tremor > 0.001 && active && !this.reduced) {
        this.ringdown += dt * 48;
        // Камера восстановит свою базовую позицию в начале следующего кадра.
        camera.camera.position.y += Math.sin(this.ringdown) * this.tremor;
        camera.camera.position.x += Math.cos(this.ringdown * 1.57) * this.tremor * 0.42;
      }
      this.tremor *= Math.exp(-7 * dt);
    }
    if (!active || this.g.vehicle?.driving || this.g.ladder?.active) {
      this.rpg.show(false);
      this.current = -1;
      this.refresh = 0;
      this.button.hidden = true;
      return;
    }
    this.refresh -= dt;
    const pressed = (input.wasPressed('KeyF') || (this.g.rpgSelected && input.fireHeld)) && this.ready;
    if (this.refresh <= 0 || pressed) {
      const cam = camera.camera;
      this.current = level.buildings.focus(cam.position, cam.getWorldDirection(this.view), this.hit);
      this.refresh = 0.08;
    }
    const p = this.current===buildings.length ? level.car : level.buildings.parts[this.current];
    this.rpg.show(!!p?.hp || this.g.rpgSelected, camera.pitch);
    if (!p?.hp) {
      this.button.hidden = true;
      return;
    }
    if (pressed) {
      this.cooldown = recharge;
      const { x, y, z } = this.hit;
      if (!this.onLaunch?.(p.id, x, y, z)) {
        const pos = this.g.player.position;
        this.launch(0, p.id, pos.x, pos.y, pos.z, x, y, z);
      }
    }
    this.button.hidden = p.hp === 0;
    const next = p.spec.hp === 4 ? ['Стекло', 'Каркас', 'Крыша', 'Стены'][p.stage] : '';
    const label = p.spec.name + '  ·  ' + (next ? next + '  ' : '') + p.hp + '/' + p.spec.hp;
    if (this.lastLabel !== label) this.label.textContent = this.lastLabel = label;
    this.button.classList.toggle('charging', this.cooldown > 0);
    this.button.classList.toggle('ready', this.cooldown === 0);
    this.meter.style.transform = 'scaleX(' + (1 - this.cooldown / recharge) + ')';
  }

  apply(id: number, hp: number, x?: number, y?: number, z?: number) {
    const { level, sound, effects } = this.g;
    const silent = x === undefined;
    const previous = level.buildings.parts[id]?.stage ?? 0;
    if (!level.buildings.damage(id, hp, silent)) return;
    const p = level.buildings.parts[id], stage = p.stage;
    if(!previous) this.g.glass?.clearFrames(p.meshes);
    const at = new THREE.Vector3(x, y, z);
    if (!silent) {
      const power = Math.max(0, 1 - this.g.player.position.distanceTo(at) / 38);
      this.tremor = power * [0, 0.024, 0.048, 0.078, 0.105][stage];
      this.ringdown = 0;
      this.rpg.flash(at);
      effects.rpgImpact(at, stage, this.reduced);
      sound.rpgImpact(at, stage);
      if (stage === 1) this.scatter(id, 1, false, at);
    }
    // Восстановление комнаты создаёт только уже лежащие детали.
    if (p.spec.hp === 4) for (const step of [2, 3]) {
      if (previous < step && stage >= step) this.scatter(id, step, silent || stage !== step, at);
    }
    if (hp === 0) {
      // Убираем следы с исчезнувших фасадов.
      const cols = level.buildings.parts[id].cols;
      const onWall = (v: THREE.Vector3) => cols.some(c => v.x > c.minX - 0.32 && v.x < c.maxX + 0.32 &&
        v.z > c.minZ - 0.32 && v.z < c.maxZ + 0.32 && v.y >= c.minY && v.y <= c.maxY + 0.4);
      for (const kind of ['glass', 'wood', 'stone', 'metal'] as const) effects.clearDecals(kind, onWall);
      this.scatter(id, 4, silent, at);
    }
    this.refresh = 0;
  }

  private scatter(id: number, stage: number, silent: boolean, hit: THREE.Vector3) {
    const { level } = this.g;
    const p = level.buildings.parts[id], spec = p.spec;
    let seed = 891 + id * 31 + stage;
    const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const timber = id >= 5 && id < firstContainer;
    const glass = stage === 1, metal = stage === 2, roof = stage === 3;
    const colors = metal ? [0x424957, 0x657583, 0x363c43] : roof ? [0x3d4044, 0xc3cdd6, 0x5b4b42] :
      id >= firstContainer ? [0xc1aa83, 0x585453, 0x725942, 0x445161, 0xe6cc98] :
      timber ? [0x6a4832, 0x98603f, 0x403b37, 0x535960, 0xb48c64] : [0x474549, 0x696b71, 0x928779, 0xa39d93, 0x474d57];
    // Берём точки на настоящих панелях, а не в центре огромного корпуса.
    const sources = p.meshes.filter(m => m.userData.fall === stage && m.geometry.attributes.position?.count);
    const sample = () => {
      const mesh = sources[Math.floor(random() * sources.length)];
      const a = mesh.geometry.attributes.position, indices = mesh.geometry.index;
      const j = 3 * Math.floor(random() * (indices?.count ?? a.count) / 3);
      const vertex = (n: number) => new THREE.Vector3().fromBufferAttribute(a, indices ? indices.getX(n) : n);
      const r = Math.sqrt(random());
      return vertex(j).lerp(vertex(j + 1).lerp(vertex(j + 2), random()), r).applyMatrix4(mesh.matrixWorld);
    };
    for (let i = 0; i < this.count(id, stage); i++) {
      let start: THREE.Vector3;
      if (stage < 4 && sources.length) {
        start = sample();
        if (glass) {
          for (let j = 0; j < 5; j++) {
            const other = sample();
            if (other.distanceToSquared(hit) < start.distanceToSquared(hit)) start = other;
          }
          if (start.distanceToSquared(hit) > 64 || i % 4 === 0)
            start.copy(hit).add(new THREE.Vector3(random() - 0.5, (random() - 0.5) * 1.9, random() - 0.5));
        }
      } else {
        const col = p.cols[Math.floor(random() * p.cols.length)];
        start = new THREE.Vector3(col.minX + random() * (col.maxX - col.minX),
          col.minY + (col.maxY - col.minY) * random(), col.minZ + random() * (col.maxZ - col.minZ));
      }
      const x = start.x + (random() - 0.5) * (glass ? 5 : 2.8);
      const z = start.z + (random() - 0.5) * (glass ? 5 : 2.8);
      // Осколки приземляются также на выступы второго этажа и террасы.
      const floor = level.groundHeightAt(x, z, id === 2 && x > 51 && z < -1 ? 2.81 : spec.base, undefined, true);
      const water = level.isInWater(x, z) && floor < level.waterYAt(x, z) ? level.waterYAt(x, z) : null;
      const h = glass ? 0.016 : 0.075 + random() * 0.16;
      const width = glass ? 0.05 + random() * 0.16 : metal ? 1.5 + random() * 2.1 :
        roof ? 0.9 + random() * 1.32 : 0.35 + random() * (timber ? 1.65 : 1.1);
      const depth = glass ? width * 0.55 : metal ? 0.105 : roof ? 0.54 + random() * 0.6 : 0.12 + random() * 0.46;
      // Среди крупных панелей остаются мелкие сколы и щепки.
      const size = stage === 4 && i % 3 === 1 ? 0.22 + random() * 0.28 : 1;
      const drop = Math.max(0.35, start.y - floor);
      const c: Chunk = {
        index: glass ? this.glassIndex++ % this.shards.instanceMatrix.count : this.rubble.count++,
        start, stage, water, puff: !glass && i % (water === null ? 4 : 2) === 0,
        final: new THREE.Vector3(x, floor + h * size * 0.49, z),
        scale: new THREE.Vector3(width, h, depth).multiplyScalar(size),
        yaw: random() * Math.PI, spin: (random() - 0.5) * (glass ? 18 : metal ? 4 : 6),
        time: -random() * (glass ? 0.16 : 0.3),
        duration: Math.sqrt(2 * drop / 9.81) + 0.28 + random() * 0.22,
      };
      if (glass) this.shards.count = Math.min(this.shards.instanceMatrix.count, this.glassIndex);
      else this.rubble.setColorAt(c.index, new THREE.Color(colors[Math.floor(random() * colors.length)]));
      if (!silent) this.flying.push(c);
      this.place(c, silent ? 1 : 0);
    }
    this.shadows.count = this.rubble.count;
    this.shadows.instanceMatrix.needsUpdate = true;
    this.rubble.instanceColor!.needsUpdate = true;
    this.rubble.instanceMatrix.needsUpdate = true;
    this.shards.instanceMatrix.needsUpdate = true;
  }

  private place(c: Chunk, t: number) {
    const m = this.dummy;
    const a = Math.min(1, t / 0.81), bounce = Math.max(0, (t - 0.81) / 0.19);
    m.position.lerpVectors(c.start, c.final, a);
    const rebound = c.water !== null ? 0 : c.stage === 2 ? 0.49 : c.stage === 1 ? 0.85 : 0.29;
    m.position.y += 4.905 * (c.duration * 0.81) ** 2 * a * (1 - a) + rebound * bounce * (1 - bounce);
    m.rotation.set(c.spin * (1 - t), c.yaw, c.spin * (0.46 * (1 - t) + 0.018));
    m.scale.copy(c.scale);
    m.updateMatrix();
    if (c.stage === 1) {
      this.shards.setMatrixAt(c.index, m.matrix);
      return;
    }
    this.rubble.setMatrixAt(c.index, m.matrix);
    // Мягкая тень проявляется, когда обломок приближается к полу.
    const blend = c.water === null ? THREE.MathUtils.smoothstep(t, 0.58, 0.83) : 0;
    m.position.y = c.final.y - c.scale.y * 0.49 + 0.026;
    m.rotation.set(0, c.yaw, 0);
    m.scale.set((c.scale.x * 1.49 + 0.26) * blend, 1, (c.scale.z * 1.43 + 0.39) * blend);
    m.updateMatrix();
    this.shadows.setMatrixAt(c.index, m.matrix);
  }

  private animate(dt: number) {
    if (!this.flying.length) return;
    let budget = this.g.touchMode ? 3 : 7;
    for (let i = this.flying.length - 1; i >= 0; i--) {
      const c = this.flying[i];
      c.time += dt;
      const t = THREE.MathUtils.clamp(c.time / c.duration, 0, 1);
      this.place(c, t);
      if (c.puff && t >= 0.81) {
        c.puff = false;
        const distance = this.g.player.position.distanceTo(c.final);
        if (distance < 38 && budget > 0) {
          budget--;
          if (c.water !== null) this.g.effects.splash(c.final.clone().setY(c.water + 0.035), c.stage === 3);
          else this.g.effects.dust(c.final.clone().setY(c.final.y + 0.2), c.stage);
          if (c.stage >= 3) this.tremor = Math.max(this.tremor, 0.031 * Math.max(0, 1 - distance / 19));
        }
      }
      if (t === 1) this.flying.splice(i, 1);
    }
    this.shadows.instanceMatrix.needsUpdate = true;
    this.rubble.instanceMatrix.needsUpdate = true;
    this.shards.instanceMatrix.needsUpdate = true;
  }
}
