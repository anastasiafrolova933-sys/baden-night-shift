import * as THREE from 'three';
import { MAIN_ONLY_LAYER } from '../world/layers';
import { SKY_LIGHT } from '../world/SkyLight';
import { WIND, windGustAt } from '../world/Wind';
import { dustMap } from '../world/WinterAir';

/** Свет неба сейчас (ночью меньше): брызги, кровь, пыль и следы не светятся в темноте (Night.ts). */
const skyLight = (): number => SKY_LIGHT.uniforms.uSkyLight.value;

// Короткоживущие визуальные эффекты: трассеры, попадания, кровь, частицы, следы от пуль.
//
// С 04.12.2026 попадание зависит от материала (Weapon определяет вид поверхности):
//   стекло — трещина-«звезда» и осколки (пуля летит дальше), металл — искры и вмятина,
//   дерево — щепки, снег — облачко и ямка, камень/штукатурка/плитка — пыль цвета
//   поверхности и выбоина. Следы — InstancedMesh на вид (одна отрисовка на вид), живут
//   DECAL_TTL секунд; на створках дверей — дочерние меши (двигаются вместе со створкой).
// Частицы делят материалы по цвету и гаснут уменьшением, а не прозрачностью —
// без нового материала на каждую частицу.

export type HitKind = 'glass' | 'metal' | 'wood' | 'snow' | 'stone';

interface Fx {
  obj: THREE.Mesh | THREE.Line | THREE.Sprite;
  ttl: number;
  life: number;
  baseOpacity: number;
  /** Облачко растёт: масштаб × (1 + grow · доля прожитого). */
  grow: number;
  baseScale: number;
  /** Дрейф (дым, пар), м/с. */
  vel?: THREE.Vector3;
}

interface Particle {
  mesh: THREE.Mesh;
  vel: THREE.Vector3;
  ttl: number;
  life: number;
  /** Высота пола под точкой появления: осколки падают на него, а не на уровень 0. */
  floor: number;
  scale: THREE.Vector3;
  grav: number;
  drag: number;
}

interface BurstOpts {
  count?: number;
  speed?: number;
  size?: number;
  up?: number;
  /** Преимущественное направление разлёта (нормаль поверхности). */
  dir?: THREE.Vector3;
  ttl?: number;
  grav?: number;
  drag?: number;
  /** Форма частицы: [x, y, z] множители размера (осколок стекла — плоский, щепка — длинная). */
  shape?: [number, number, number];
  glow?: boolean;
}

interface DecalSet {
  mesh: THREE.InstancedMesh;
  mat: THREE.MeshBasicMaterial;
  pos: Float32Array;
  quat: Float32Array;
  size: Float32Array;
  born: Float32Array;
  next: number;
}

const DECAL_TTL = 30;
const DECAL_FADE = 1.5;
const _m = new THREE.Matrix4();
const _p = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _s = new THREE.Vector3();
const _z = new THREE.Vector3(0, 0, 1);
const _tmp = new THREE.Vector3();

export class Effects {
  private static unitBox = new THREE.BoxGeometry(1, 1, 1);
  private static decalGeo = new THREE.PlaneGeometry(1, 1);
  private static softTex: THREE.Texture | null = null;
  private static partMats = new Map<string, THREE.MeshBasicMaterial>();
  private list: Fx[] = [];
  private particles: Particle[] = [];
  private readonly decals = new Map<HitKind, DecalSet>();
  private doorDecals: Array<{ mesh: THREE.Mesh; born: number; size: number }> = [];
  private time = 0;

  /** Опора под точкой (уровень задаёт после создания): пол, ступени, рельеф. */
  groundAt: (x: number, z: number, y: number) => number = () => 0;
  /** Всплеск на воде (пуля, прыжок в бассейн, выход) — Game рисует по нему круги. */
  onSplash: ((at: THREE.Vector3, big: boolean) => void) | null = null;

  constructor(private scene: THREE.Scene, decalCap = 64) {
    const sizes: Record<HitKind, THREE.CanvasTexture> = {
      glass: decalTexture('glass'),
      metal: decalTexture('metal'),
      wood: decalTexture('wood'),
      snow: decalTexture('snow'),
      stone: decalTexture('stone'),
    };
    for (const kind of Object.keys(sizes) as HitKind[]) {
      const mat = new THREE.MeshBasicMaterial({
        map: sizes[kind],
        transparent: true,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
        side: kind === 'glass' ? THREE.DoubleSide : THREE.FrontSide,
      });
      const cap = kind === 'glass' ? Math.ceil(decalCap / 2) : decalCap;
      const mesh = new THREE.InstancedMesh(Effects.decalGeo, mat, cap);
      mesh.frustumCulled = false; // следы по всей арене — сфера охвата всё равно огромная
      mesh.layers.set(MAIN_ONLY_LAYER); // в отражении воды следов не видно — не рисуем
      mesh.renderOrder = 2;
      _m.makeScale(0, 0, 0);
      for (let i = 0; i < cap; i++) mesh.setMatrixAt(i, _m);
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      scene.add(mesh);
      this.decals.set(kind, {
        mesh, mat,
        pos: new Float32Array(cap * 3),
        quat: new Float32Array(cap * 4),
        size: new Float32Array(cap),
        born: new Float32Array(cap).fill(-1),
        next: 0,
      });
    }
  }

  private static partMat(color: number, glow = false): THREE.MeshBasicMaterial {
    const key = `${color}:${glow}`;
    let m = Effects.partMats.get(key);
    if (!m) {
      m = new THREE.MeshBasicMaterial({ color, toneMapped: !glow });
      Effects.partMats.set(key, m);
    }
    return m;
  }

  /** Разлетающиеся осколки с гравитацией. */
  burst(at: THREE.Vector3, color: number, opts: BurstOpts = {}): void {
    const { count = 8, speed = 3, size = 0.055, up = 1.6, dir, ttl = 0.6, grav = 9.8, drag = 0, shape = [1, 1, 1], glow = false } = opts;
    const floor = Math.min(at.y, this.groundAt(at.x, at.z, at.y)) + 0.02;
    const mat = Effects.partMat(color, glow);
    if (!glow) mat.color.setHex(color).multiplyScalar(skyLight());
    for (let i = 0; i < count; i++) {
      const mesh = new THREE.Mesh(Effects.unitBox, mat);
      const k = size * (0.6 + Math.random() * 0.8);
      const scale = new THREE.Vector3(k * shape[0], k * shape[1], k * shape[2]);
      mesh.scale.copy(scale);
      mesh.position.copy(at);
      mesh.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
      this.scene.add(mesh);
      let v: THREE.Vector3;
      if (dir) {
        // конус вокруг нормали: больше вдоль неё, немного вбок
        v = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5)
          .multiplyScalar(1.3)
          .addScaledVector(dir, 0.8 + Math.random() * 0.6)
          .normalize()
          .multiplyScalar(speed * (0.35 + Math.random() * 0.65));
        v.y += up * Math.random() * 0.5;
      } else {
        const a = Math.random() * Math.PI * 2;
        v = new THREE.Vector3(
          Math.cos(a) * speed * (0.3 + Math.random() * 0.7),
          up * (0.4 + Math.random() * 0.8),
          Math.sin(a) * speed * (0.3 + Math.random() * 0.7)
        );
      }
      const t = ttl * (0.75 + Math.random() * 0.5);
      this.particles.push({ mesh, vel: v, ttl: t, life: t, floor, scale, grav, drag });
    }
  }

  tracer(from: THREE.Vector3, to: THREE.Vector3): void {
    const geo = new THREE.BufferGeometry().setFromPoints([from, to]);
    const mat = new THREE.LineBasicMaterial({ color: 0xffd589, transparent: true, opacity: 0.85 });
    this.add(new THREE.Line(geo, mat), 0.07, 0.85);
  }

  /** Мягкое пятно (радиальный градиент) для облачков и вспышек. */
  private static soft(): THREE.Texture {
    if (Effects.softTex) return Effects.softTex;
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const x = c.getContext('2d')!;
    const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.35, 'rgba(255,255,255,0.65)');
    g.addColorStop(0.7, 'rgba(255,255,255,0.18)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    Effects.softTex = t;
    return t;
  }

  /** Вспышка или облачко (grow > 0): мягкий спрайт лицом к камере, гаснет прозрачностью. */
  private puff(at: THREE.Vector3, color: number, size: number, ttl: number, opacity: number, grow = 0, glow = false): void {
    const mat = new THREE.SpriteMaterial({ map: Effects.soft(), color, transparent: true, opacity, depthWrite: false, toneMapped: !glow });
    if (!glow) mat.color.multiplyScalar(skyLight());
    const spr = new THREE.Sprite(mat);
    spr.position.copy(at);
    const k = size * 2.4; // радиус сферы → размер спрайта с мягким краем
    spr.scale.setScalar(k);
    this.add(spr, ttl, opacity, grow, k);
  }

  rpgTrail(at: THREE.Vector3, first: boolean) {
    const size = first ? .56 : .17 + Math.random()*.09;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: dustMap(), color: 0xb5bbc3, transparent:true, depthWrite:false, rotation: Math.random()*6.28,
    }));
    sprite.material.color.multiplyScalar(.26 + .74 * skyLight());
    sprite.scale.setScalar(size);
    sprite.position.copy(at);
    this.add(sprite, first ? .45 : .7, first ? .58 : .39, 2.45, size);
    this.list[this.list.length-1].vel = new THREE.Vector3(WIND.dir.x*.32,.24,WIND.dir.y*.32);
    if (first) this.puff(at, 0xffc164, .38, .13, .85, .72, true);
  }

  rpgImpact(at: THREE.Vector3, stage: number, reduced: boolean): void {
    this.puff(at, 0xff7128, 1.21, .29, reduced ? .47 : .95, .96, true);
    if (!reduced) this.puff(at, 0xffefb5, .82, .17, .98, 1.8, true);
    this.burst(at, 0xffaf52, { count: reduced ? 6 : 16, speed: 5.2, up: 2.7, size: .023, shape: [1,1,3], glow: true, ttl: .57 });
    this.dust(at,2);
    if (stage === 1) {
      this.burst(at, 0xe9fdff, { count: 18, speed: 5.2, size: 0.032, up: 3.8, ttl: 0.42, glow: true, shape: [1, 0.25, 2.4] });
      return;
    }
    if (stage === 2) {
      this.burst(at, 0xffb248, { count: 34, speed: 5, size: 0.023, up: 5, ttl: 0.87, shape: [1, 4, 1], glow: true });
      return;
    }
    if (stage === 3) {
      this.burst(at, 0xdce9f7, { count: 26, speed: 3.4, size: 0.067, up: 4, ttl: 1.36, drag: 0.87, shape: [1, 0.53, 1.2] });
      this.puff(at, 0xe6f3ff, 1.7, 1.06, 0.81, 2.6);
      return;
    }
    this.burst(at, 0x82766c, { count: 11, speed: 3.1, size: 0.13, up: 3.4, ttl: 1.3, shape: [1.5, 0.6, 1] });
    this.dust(at);
  }

  dust(at: THREE.Vector3, stage = 4) {
    const snow = stage === 3, frame = stage === 2;
    const wind = WIND.speed * windGustAt(WIND.uniforms.uWindTime.value, at.x, at.z);
    const scale = frame ? 1.25 : snow ? 2.75 : 3.1;
    const duration = (frame ? 1.05 : snow ? 2.1 : 3.65) * (.8 + .4 * Math.random());
    const opacity = frame ? .54 : .87;
    const mat = new THREE.SpriteMaterial({
      map: dustMap(), color: snow ? 0xdfebfc : frame ? 0xc3c5ca : 0xb9ac9c,
      opacity, rotation: Math.random() * Math.PI * 2, depthWrite: false,
    });
    mat.color.multiplyScalar(skyLight());
    const sprite = new THREE.Sprite(mat);
    sprite.position.copy(at);
    sprite.scale.setScalar(scale);
    this.add(sprite, duration, opacity, frame ? 2 : 3.35, scale);
    this.list[this.list.length - 1].vel = new THREE.Vector3(
      WIND.dir.x * wind + Math.random() * .5 - .25, snow ? .46 : .84, WIND.dir.y * wind + Math.random() * .5 - .25
    );
  }

  impact(at: THREE.Vector3, color = 0xffb066, size = 0.07): void {
    this.puff(at, color, size, 0.13, 0.9);
    this.burst(at, color, { count: 4, speed: 2.2, size: 0.03, up: 1.2, ttl: 0.5 });
  }

  /**
   * Попадание в поверхность: частицы по материалу + след. normal — наружу, к стрелку;
   * parent — движущийся объект (створка двери), след крепится к нему.
   */
  surfaceHit(at: THREE.Vector3, normal: THREE.Vector3, kind: HitKind, color: number, parent: THREE.Object3D | null = null, mark = true): void {
    const p = _tmp.copy(at).addScaledVector(normal, 0.03);
    switch (kind) {
      case 'metal':
        this.puff(p, 0xffe2a0, 0.06, 0.07, 1, 0, true);
        this.burst(p, 0xffc25a, { count: 9, speed: 6.5, size: 0.016, up: 1.0, dir: normal, ttl: 0.28, grav: 6, shape: [1, 1, 3.2], glow: true });
        break;
      case 'glass':
        this.puff(p, 0xeaf6ff, 0.05, 0.08, 0.8);
        this.burst(p, 0xdff1ff, { count: 10, speed: 2.4, size: 0.04, up: 0.6, dir: normal, ttl: 0.9, shape: [1, 0.12, 0.7] });
        // часть осколков — по ходу пули, на другую сторону стекла
        _tmp.copy(normal).negate();
        this.burst(at, 0xdff1ff, { count: 5, speed: 2.0, size: 0.035, up: 0.4, dir: _tmp.clone(), ttl: 0.9, shape: [1, 0.12, 0.7] });
        break;
      case 'wood':
        this.puff(p, color, 0.09, 0.35, 0.55, 2.2);
        this.burst(p, color, { count: 7, speed: 3.0, size: 0.035, up: 1.4, dir: normal, ttl: 0.7, shape: [0.35, 0.35, 2.4] });
        break;
      case 'snow':
        this.puff(p, 0xf4f8ff, 0.12, 0.7, 0.75, 3.5);
        this.burst(p, 0xf4f8ff, { count: 10, speed: 1.6, size: 0.05, up: 2.2, dir: normal, ttl: 0.8, drag: 1.8 });
        break;
      default:
        this.puff(p, color, 0.1, 0.55, 0.6, 3.0);
        this.burst(p, color, { count: 7, speed: 2.6, size: 0.03, up: 1.3, dir: normal, ttl: 0.6 });
    }
    if (mark) this.decal(at, normal, kind, parent); // подвижный предмет (шезлонг) — без следа
  }

  /** След от пули: выбоина / трещина / вмятина на поверхности. */
  private decal(at: THREE.Vector3, normal: THREE.Vector3, kind: HitKind, parent: THREE.Object3D | null): void {
    const set = this.decals.get(kind)!;
    const base = { glass: 0.24, metal: 0.07, wood: 0.1, snow: 0.17, stone: 0.1 }[kind];
    const size = base * (0.8 + Math.random() * 0.4);
    _p.copy(at).addScaledVector(normal, 0.004);
    _q.setFromUnitVectors(_z, normal);
    _q.multiply(new THREE.Quaternion().setFromAxisAngle(_z, Math.random() * Math.PI * 2));
    if (parent) {
      // на створке: отдельный меш, едет вместе с ней (дверей мало — следов на них тоже)
      const mesh = new THREE.Mesh(Effects.decalGeo, set.mat);
      mesh.position.copy(_p);
      mesh.quaternion.copy(_q);
      mesh.scale.setScalar(size);
      mesh.renderOrder = 2;
      mesh.layers.set(MAIN_ONLY_LAYER);
      this.scene.add(mesh);
      mesh.updateMatrixWorld();
      parent.attach(mesh);
      this.doorDecals.push({ mesh, born: this.time, size });
      if (this.doorDecals.length > 40) this.removeDoorDecal(0);
      return;
    }
    const i = set.next;
    set.next = (i + 1) % set.born.length;
    set.pos.set([_p.x, _p.y, _p.z], i * 3);
    set.quat.set([_q.x, _q.y, _q.z, _q.w], i * 4);
    set.size[i] = size;
    set.born[i] = this.time;
    _m.compose(_p, _q, _s.setScalar(size));
    set.mesh.setMatrixAt(i, _m);
    set.mesh.instanceMatrix.needsUpdate = true;
  }

  /**
   * Разбилось стекло: убрать следы, что были на нём. test — точка следа лежит на стекле;
   * on — меш стекла (на створке двери следы — его дети).
   */
  clearDecals(kind: HitKind, test: (p: THREE.Vector3) => boolean, on: THREE.Object3D | null = null): void {
    const set = this.decals.get(kind)!;
    let dirty = false;
    _m.makeScale(0, 0, 0);
    for (let i = 0; i < set.born.length; i++) {
      if (set.born[i] < 0 || !test(_p.fromArray(set.pos, i * 3))) continue;
      set.born[i] = -1;
      set.mesh.setMatrixAt(i, _m);
      dirty = true;
    }
    if (dirty) set.mesh.instanceMatrix.needsUpdate = true;
    if (on) for (let i = this.doorDecals.length - 1; i >= 0; i--) if (this.doorDecals[i].mesh.parent === on) this.removeDoorDecal(i);
  }

  private removeDoorDecal(i: number): void {
    const d = this.doorDecals[i];
    d.mesh.removeFromParent();
    this.doorDecals.splice(i, 1);
  }

  /** Кровь при попадании; k — сила (дробина 0,5, в голову 1,5). */
  blood(at: THREE.Vector3, k = 1): void {
    this.puff(at, 0x8a1a12, 0.14 * Math.sqrt(k), 0.13, 0.9);
    this.burst(at, 0x8a1a12, { count: Math.max(3, Math.round(9 * k)), speed: 3.2, size: 0.06, up: 1.8, ttl: 0.6 });
  }

  /**
   * Вспышка у дула: яркое ядро и «лепесток» вперёд по стволу; у мощного оружия
   * (power ≥ 1,5 — дробовик, снайперская) — ещё и дымок, который медленно поднимается.
   */
  muzzle(at: THREE.Vector3, dir: THREE.Vector3, power = 1): void {
    const k = 0.7 + 0.3 * power;
    this.puff(at, 0xffd08a, 0.06 * k, 0.05, 1, 0, true);
    this.puff(_tmp.copy(at).addScaledVector(dir, 0.12 * k), 0xffb25a, 0.045 * k, 0.04, 0.9, 0, true);
    if (power >= 1.5) {
      this.puff(_tmp.copy(at).addScaledVector(dir, 0.2), 0xb4b4b0, 0.09, 1.1, 0.28, 3.5);
      const fx = this.list[this.list.length - 1];
      fx.vel = new THREE.Vector3(dir.x * 0.4, 0.35, dir.z * 0.4);
    }
  }

  splash(at: THREE.Vector3, big = false): void {
    this.puff(at, 0x9fe8f2, big ? 0.3 : 0.12, big ? 0.35 : 0.13, 0.9, big ? 2.5 : 0);
    this.burst(at, 0x9fe8f2, { count: big ? 16 : 7, speed: big ? 2.4 : 1.6, size: big ? 0.06 : 0.045, up: big ? 4 : 3, ttl: 0.7 });
    this.onSplash?.(at, big);
  }

  /** Облачко при исчезновении трупа. */
  poof(at: THREE.Vector3): void {
    this.burst(at, 0x6b7a52, { count: 10, speed: 1.4, size: 0.07, up: 1.2, ttl: 0.6 });
  }

  private add(obj: THREE.Mesh | THREE.Line | THREE.Sprite, ttl: number, baseOpacity: number, grow = 0, baseScale = 1): void {
    this.scene.add(obj);
    this.list.push({ obj, ttl, life: ttl, baseOpacity, grow, baseScale });
  }

  update(dt: number): void {
    this.time += dt;
    for (let i = this.list.length - 1; i >= 0; i--) {
      const fx = this.list[i];
      fx.life -= dt;
      if (fx.life <= 0) {
        this.dispose(fx);
        this.list.splice(i, 1);
        continue;
      }
      const k = fx.life / fx.ttl;
      const mat = fx.obj.material as THREE.Material;
      mat.opacity = k * fx.baseOpacity;
      if (fx.grow > 0) fx.obj.scale.setScalar(fx.baseScale * (1 + fx.grow * (1 - k)));
      if (fx.vel) {
        fx.obj.position.addScaledVector(fx.vel, dt);
        if (fx.obj instanceof THREE.Sprite && fx.obj.material.map === dustMap()) {
          fx.obj.material.rotation += dt * .14;
          fx.vel.y *= Math.exp(-.32 * dt);
          mat.opacity = fx.baseOpacity * THREE.MathUtils.smoothstep(k, .02, .83);
        }
      }
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.scene.remove(p.mesh);
        this.particles.splice(i, 1);
        continue;
      }
      p.vel.y -= p.grav * dt;
      if (p.drag > 0) p.vel.multiplyScalar(Math.exp(-p.drag * dt));
      p.mesh.position.addScaledVector(p.vel, dt);
      if (p.mesh.position.y < p.floor && p.vel.y < 0) {
        p.mesh.position.y = p.floor;
        p.vel.y *= -0.35;
        p.vel.x *= 0.6;
        p.vel.z *= 0.6;
      }
      // гаснет уменьшением (материал общий)
      const k = Math.min(1, (p.life / p.ttl) * 1.6);
      p.mesh.scale.copy(p.scale).multiplyScalar(k);
    }

    // следы: последние DECAL_FADE секунд — сжимаются, потом исчезают; ночью темнее со всем вокруг
    const light = skyLight();
    for (const set of this.decals.values()) {
      set.mat.color.setScalar(light);
      let dirty = false;
      for (let i = 0; i < set.born.length; i++) {
        const b = set.born[i];
        if (b < 0) continue;
        const age = this.time - b;
        if (age < DECAL_TTL - DECAL_FADE) continue;
        let s = 0;
        if (age < DECAL_TTL) s = (set.size[i] * (DECAL_TTL - age)) / DECAL_FADE;
        else set.born[i] = -1;
        _p.fromArray(set.pos, i * 3);
        _q.fromArray(set.quat, i * 4);
        _m.compose(_p, _q, _s.setScalar(s));
        set.mesh.setMatrixAt(i, _m);
        dirty = true;
      }
      if (dirty) set.mesh.instanceMatrix.needsUpdate = true;
    }
    for (let i = this.doorDecals.length - 1; i >= 0; i--) {
      const d = this.doorDecals[i];
      const age = this.time - d.born;
      if (age >= DECAL_TTL) this.removeDoorDecal(i);
      else if (age > DECAL_TTL - DECAL_FADE) d.mesh.scale.setScalar((d.size * (DECAL_TTL - age)) / DECAL_FADE);
    }
  }

  clear(): void {
    for (const fx of this.list) this.dispose(fx);
    this.list = [];
    for (const p of this.particles) this.scene.remove(p.mesh);
    this.particles = [];
    _m.makeScale(0, 0, 0);
    for (const set of this.decals.values()) {
      for (let i = 0; i < set.born.length; i++) {
        set.born[i] = -1;
        set.mesh.setMatrixAt(i, _m);
      }
      set.mesh.instanceMatrix.needsUpdate = true;
    }
    while (this.doorDecals.length) this.removeDoorDecal(0);
  }

  private dispose(fx: Fx): void {
    this.scene.remove(fx.obj);
    if (fx.obj instanceof THREE.Line) fx.obj.geometry.dispose(); // у сфер геометрия общая
    (fx.obj.material as THREE.Material).dispose();
  }
}

/** Рисунок следа 128 × 128 (прозрачный фон). */
function decalTexture(kind: HitKind): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const x = c.getContext('2d')!;
  let seed = { glass: 11, metal: 23, wood: 37, snow: 41, stone: 53 }[kind];
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const radial = (stops: Array<[number, string]>, r = 64) => {
    const g = x.createRadialGradient(64, 64, 0, 64, 64, r);
    for (const [t, col] of stops) g.addColorStop(t, col);
    x.fillStyle = g;
    x.fillRect(0, 0, 128, 128);
  };
  if (kind === 'glass') {
    // «звезда»: лучи от центра, кольцевая трещина, мутное пятно
    radial([[0, 'rgba(255,255,255,0.95)'], [0.06, 'rgba(70,80,92,0.9)'], [0.1, 'rgba(240,248,255,0.75)'], [0.22, 'rgba(230,240,250,0.18)'], [0.3, 'rgba(230,240,250,0)']]);
    x.strokeStyle = 'rgba(255,255,255,0.8)';
    x.lineCap = 'round';
    const rays = 10 + Math.floor(rnd() * 5);
    for (let i = 0; i < rays; i++) {
      const a = (i / rays) * Math.PI * 2 + rnd() * 0.4;
      const len = 30 + rnd() * 32;
      x.lineWidth = 0.8 + rnd() * 1.2;
      x.beginPath();
      x.moveTo(64, 64);
      const mid = len * (0.45 + rnd() * 0.2);
      const bend = (rnd() - 0.5) * 0.35;
      x.lineTo(64 + Math.cos(a + bend) * mid, 64 + Math.sin(a + bend) * mid);
      x.lineTo(64 + Math.cos(a) * len, 64 + Math.sin(a) * len);
      x.stroke();
    }
    x.lineWidth = 1;
    x.strokeStyle = 'rgba(255,255,255,0.55)';
    x.beginPath();
    for (let i = 0; i <= 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const r = 17 + rnd() * 6;
      if (i === 0) x.moveTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r);
      else x.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r);
    }
    x.stroke();
  } else if (kind === 'metal') {
    // вмятина: тёмная середина, светлый ободок содранной краски
    radial([[0, 'rgba(18,18,20,1)'], [0.2, 'rgba(40,40,44,0.95)'], [0.3, 'rgba(215,218,224,0.85)'], [0.45, 'rgba(160,164,170,0.35)'], [0.62, 'rgba(160,164,170,0)']]);
  } else if (kind === 'snow') {
    radial([[0, 'rgba(96,112,140,0.6)'], [0.25, 'rgba(120,136,165,0.42)'], [0.6, 'rgba(150,165,190,0)']]);
  } else {
    // выбоина: чёрная дыра, вокруг — сколы (у дерева — светлая свежая древесина)
    const chip = kind === 'wood' ? '214,170,112' : '205,200,192';
    radial([[0, 'rgba(12,10,9,1)'], [0.13, 'rgba(22,20,18,1)'], [0.2, 'rgba(55,50,45,0.85)'], [0.3, `rgba(${chip},0.55)`], [0.5, `rgba(${chip},0.18)`], [0.66, `rgba(${chip},0)`]]);
    x.fillStyle = 'rgba(20,18,16,0.7)';
    for (let i = 0; i < 14; i++) {
      const a = rnd() * Math.PI * 2;
      const r = 14 + rnd() * 24;
      x.beginPath();
      x.arc(64 + Math.cos(a) * r, 64 + Math.sin(a) * r, 0.8 + rnd() * 2, 0, Math.PI * 2);
      x.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
