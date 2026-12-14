import * as THREE from 'three';
import { ATMOSPHERE, type Level } from './Level';
import { SceneLamp, addLamp, makeHalos, type Halo } from './SceneLight';

// Ночное освещение комплекса (с 07.12.2026, по просьбе пользователя: «освещение в комплексе не
// забудь сделать, и подсветку бассейна»). Включается вместе с ночью (Night.ts, ключ lights):
// вечером в 22:00 всё погашено — заставка и начало смены как были, к 23:00 горит.
//
// - Бра на обшитых фасадах площади (АБК и крыло): светящийся фонарь, конусы света вверх и вниз
//   по стене и пятно на мощении — наклейки со сложением (без источников: ничего не стоят в
//   шейдере поверхностей и не «мигают» при отборе ближних ламп). Стеклянные фасады не трогаем —
//   они ночью и так светятся изнутри (Surfaces.setNight).
// - Свет над уличными входами (АБК, три двери БК) — лампы в шейдере (SceneLight): светят на
//   крыльцо, ступени и зомби у двери.
// - Подсветка бассейнов: подводные фонари в шейдере воды ночью ярче (Night.ts), а над уличными
//   чашами — бирюзовая лампа у зеркала: светит на бредущих зомби и героя в воде, на бортик.

/** Тёплый белый, как у фонарей площади. */
const WARM = 0xffc890;
/** Бирюза подсветки чаш (тот же оттенок, что подводные фонари воды). */
const POOL = 0x46d2e4;

/**
 * Бра на фасадах: откуда (x, z) и куда (dx, dz) искать стену лучом на высоте 2,9 м над землёй.
 * Точки — по обшивке (снимок лучами 07.12.2026): у башни входа АБК (x −13…−7) и у стеклянной
 * ниши зала (x −3…5) бра нет.
 */
const WALLS: ReadonlyArray<readonly [number, number, number, number]> = [
  [-19, -20, 0, -1], [-15.5, -20, 0, -1], [-5, -20, 0, -1], // АБК, фасад на площадь
  [6.5, -23, 0, -1], [11, -23, 0, -1], [15.5, -23, 0, -1],  // крыло, фасад на площадь
];
/** Бра: высота над землёй у стены, м; размер конусов на стене (ширина × высота от земли). */
const WALL_Y = 3.1;
const CONE_W = 2.2;
const CONE_H = 5.6;

/** Уличные входы: пара створок и где наружу (−1 — против openTo, 1 — по openTo). */
const DOORS: ReadonlyArray<readonly [string, number]> = [
  ['abk-entrance', -1], // главный вход АБК (башня «Баден Баден»)
  ['bk-10.8-3.2', -1],  // БК со стороны площади
  ['bk-52.7-3.9', -1],  // БК к настилу большого бассейна
  ['bk-61.0-6.0', 1],   // боковая дверь БК у ограды
];

interface Fixture { owner: number; x: number; y: number; z: number; nx: number; nz: number }

export class NightLights {
  readonly group = new THREE.Group();
  private readonly lamps: Array<{ lamp: SceneLamp; base: number; on?: boolean }> = [];
  private readonly bulbMat = new THREE.MeshBasicMaterial({ color: 0x000000 });
  private readonly coneMat: THREE.MeshBasicMaterial;
  private readonly spotMat: THREE.MeshBasicMaterial;
  private haloMat: THREE.ShaderMaterial | null = null;
  private k = -1;
  /** Для проверок (?debug): что где стоит. */
  readonly info = { walls: 0, doors: 0, pools: 0 };

  constructor(level: Level) {
    this.group.name = 'night-lights';
    level.group.updateMatrixWorld(true);
    const rc = new THREE.Raycaster();
    const halos: Halo[] = [];

    // --- бра на фасадах ---------------------------------------------------------------------
    const walls: Fixture[] = [];
    for (const [x, z, dx, dz] of WALLS) {
      const y = level.baseHeightAt(x, z) + 2.9;
      rc.set(new THREE.Vector3(x, y, z), new THREE.Vector3(dx, 0, dz).normalize());
      rc.far = 6;
      const h = rc.intersectObject(level.group, true).find((i) => i.object.visible && !skipHit(i));
      if (!h || !h.face) continue;
      const m = materialOf(h);
      if (!m || m.userData.hit === 'glass' || m.transparent) continue;
      const n = h.face.normal.clone().transformDirection(h.object.matrixWorld);
      if (n.x * -dx + n.z * -dz < 0.8) continue; // не стена поперёк луча
      const nx = n.x;
      const nz = n.z;
      const gy = level.baseHeightAt(h.point.x + nx * 0.8, h.point.z + nz * 0.8);
      walls.push({ owner: x < 0 ? 0 : 1, x: h.point.x, y: gy, z: h.point.z, nx, nz });
    }
    this.info.walls = walls.length;

    // конусы на стене: плоскость у самой стены, низ — на земле
    const coneGeo = new THREE.PlaneGeometry(CONE_W, CONE_H).translate(0, CONE_H / 2, 0);
    this.coneMat = new THREE.MeshBasicMaterial({
      map: coneTexture(), color: 0x000000, transparent: true, depthWrite: false, fog: false,
      blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    });
    const spotGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
    this.spotMat = new THREE.MeshBasicMaterial({
      map: spotTexture(), color: 0x000000, transparent: true, depthWrite: false, fog: false,
      blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    });
    // корпус бра: тёмный короб, светится низ и верх (светлая полоса — тот же «плафон»)
    const bodyGeo = new THREE.BoxGeometry(0.16, 0.34, 0.12).translate(0, 0, 0.06);
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x24272b, roughness: 0.5, metalness: 0.4 });
    const bulbGeo = new THREE.BoxGeometry(0.12, 0.05, 0.1);

    if (walls.length) {
      const cones = new THREE.InstancedMesh(coneGeo, this.coneMat, walls.length);
      const spots = new THREE.InstancedMesh(spotGeo, this.spotMat, walls.length);
      const bodies = new THREE.InstancedMesh(bodyGeo, bodyMat, walls.length);
      const bulbs = new THREE.InstancedMesh(bulbGeo, this.bulbMat, walls.length * 2);
      const m = new THREE.Matrix4();
      const q = new THREE.Quaternion();
      const s = new THREE.Vector3();
      const p = new THREE.Vector3();
      walls.forEach((w, i) => {
        q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(w.nx, w.nz));
        cones.setMatrixAt(i, m.compose(p.set(w.x + w.nx * 0.03, w.y, w.z + w.nz * 0.03), q, s.set(1, 1, 1)));
        spots.setMatrixAt(i, m.compose(p.set(w.x + w.nx * 1.0, w.y + 0.03, w.z + w.nz * 1.0), q, s.set(3.2, 1, 3.2)));
        const fy = w.y + WALL_Y;
        bodies.setMatrixAt(i, m.compose(p.set(w.x, fy, w.z), q, s.set(1, 1, 1)));
        for (const [k, dy] of [[0, 0.18], [1, -0.18]] as const) {
          bulbs.setMatrixAt(i * 2 + k, m.compose(p.set(w.x + w.nx * 0.07, fy + dy, w.z + w.nz * 0.07), q, s.set(1, 1, 1)));
        }
        for (const mesh of [cones, spots, bodies]) level.buildings.fixture(w.owner, mesh, i);
        level.buildings.fixture(w.owner, bulbs, i * 2);
        level.buildings.fixture(w.owner, bulbs, i * 2 + 1);
        halos.push({ x: w.x + w.nx * 0.12, y: fy - 0.2, z: w.z + w.nz * 0.12, size: 0.9, color: WARM, strength: 0.5 });
      });
      cones.renderOrder = 1;
      spots.renderOrder = 1;
      this.group.add(cones, spots, bodies, bulbs);
    }

    // --- свет над уличными входами ----------------------------------------------------------
    const lampGeo = new THREE.BoxGeometry(0.7, 0.08, 0.24).translate(0, 0, 0.12);
    const lampBody = new THREE.MeshStandardMaterial({ color: 0x24272b, roughness: 0.5, metalness: 0.4 });
    const lampGlow = new THREE.BoxGeometry(0.62, 0.02, 0.18);
    const doors: Fixture[] = [];
    for (const [pair, sign] of DOORS) {
      const leaves = level.doorList.filter((d) => d.pair === pair);
      if (!leaves.length) continue;
      let cx = 0;
      let cz = 0;
      let top = 0;
      for (const d of leaves) {
        cx += d.hinge[0] + (d.dir[0] * d.w) / 2;
        cz += d.hinge[1] + (d.dir[1] * d.w) / 2;
        top = Math.max(top, d.y0 + d.h);
      }
      cx /= leaves.length;
      cz /= leaves.length;
      const o = new THREE.Vector2(leaves[0].openTo[0] * sign, leaves[0].openTo[1] * sign).normalize();
      // светильник — на стену над проёмом: дверь бывает в нише (вход АБК утоплен в башню на 1 м)
      rc.set(new THREE.Vector3(cx + o.x * 2.5, top + 0.36, cz + o.y * 2.5), new THREE.Vector3(-o.x, 0, -o.y));
      rc.far = 2.6;
      const h = rc.intersectObject(level.group, true).find((i) => i.object.visible && !skipHit(i));
      if (h) {
        cx = h.point.x;
        cz = h.point.z;
      }
      const owner = leaves[0].building ?? 2;
      doors.push({ owner, x: cx, y: top, z: cz, nx: o.x, nz: o.y });
      const lamp = addLamp(new SceneLamp(WARM, 0, 8));
      lamp.position.set(cx + o.x * 0.55, top + 0.2, cz + o.y * 0.55);
      const entry = { lamp, base: 12, on: true };
      this.lamps.push(entry);
      level.buildings.parts[owner].power.push(on => {
        entry.on = on;
        lamp.intensity = on ? entry.base * this.k : 0;
      });
      halos.push({ x: cx + o.x * 0.3, y: top + 0.24, z: cz + o.y * 0.3, size: 1.1, color: WARM, strength: 0.5 });
    }
    this.info.doors = doors.length;
    if (doors.length) {
      const bodies = new THREE.InstancedMesh(lampGeo, lampBody, doors.length);
      const glows = new THREE.InstancedMesh(lampGlow, this.bulbMat, doors.length);
      const m = new THREE.Matrix4();
      const q = new THREE.Quaternion();
      const one = new THREE.Vector3(1, 1, 1);
      const p = new THREE.Vector3();
      doors.forEach((d, i) => {
        q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(d.nx, d.nz));
        bodies.setMatrixAt(i, m.compose(p.set(d.x, d.y + 0.36, d.z), q, one));
        glows.setMatrixAt(i, m.compose(p.set(d.x + d.nx * 0.13, d.y + 0.31, d.z + d.nz * 0.13), q, one));
        level.buildings.fixture(d.owner, bodies, i);
        level.buildings.fixture(d.owner, glows, i);
      });
      this.group.add(bodies, glows);
    }

    // --- бирюзовая подсветка над уличными чашами ----------------------------------------------
    for (const p of level.pools) {
      // под крышей (зал, купели, морской) — там горит свет помещения
      rc.set(new THREE.Vector3(p.x, level.waterYAt(p.x, p.z) + 1.2, p.z), new THREE.Vector3(0, 1, 0));
      rc.far = 20;
      if (rc.intersectObject(level.group, true).some((i) => i.object.visible && !skipHit(i))) continue;
      const lamp = addLamp(new SceneLamp(POOL, 0, Math.min(13, Math.max(p.w, p.d) / 2 + 3)));
      lamp.position.set(p.x, level.waterYAt(p.x, p.z) + 0.4, p.z);
      this.lamps.push({ lamp, base: p.depth < 0.8 ? 9 : 16 });
      this.info.pools++;
    }

    if (halos.length) {
      const hm = makeHalos(halos, ATMOSPHERE.fogNear, ATMOSPHERE.fogFar);
      this.haloMat = hm.material as THREE.ShaderMaterial;
      this.group.add(hm);
      [...walls, ...doors].forEach((f, i) => level.buildings.fixture(f.owner, hm, i));
    }
    // лучи (пули, камера, проверки) сквозь свет
    this.group.traverse((o) => { o.raycast = () => {}; });
    this.set(0, 1);
  }

  /** k — 0 (вечер, погашено) … 1 (ночь); halo — общий множитель ореолов (Night.ts). */
  set(k: number, halo: number): void {
    if (Math.abs(k - this.k) < 1e-3 && this.haloMat?.uniforms.gain.value === k * halo) return;
    this.k = k;
    for (const { lamp, base, on } of this.lamps) lamp.intensity = on === false ? 0 : base * k;
    this.bulbMat.color.setHex(WARM).multiplyScalar(2.4 * k);
    this.coneMat.color.setHex(WARM).multiplyScalar(0.55 * k);
    this.spotMat.color.setHex(WARM).multiplyScalar(0.4 * k);
    if (this.haloMat) this.haloMat.uniforms.gain.value = k * halo;
    this.group.visible = k > 1e-3;
  }
}

/** Пар, вода, небо, ореолы и прочие свои шейдеры — не стена и не крыша. */
function skipHit(i: THREE.Intersection): boolean {
  const m = materialOf(i);
  return !m || (m as THREE.ShaderMaterial).isShaderMaterial || m.blending === THREE.AdditiveBlending;
}

function materialOf(i: THREE.Intersection): THREE.Material | null {
  const m = (i.object as THREE.Mesh).material as THREE.Material | THREE.Material[] | undefined;
  if (!m) return null;
  return Array.isArray(m) ? m[i.face?.materialIndex ?? 0] ?? null : m;
}

/**
 * Свет бра на стене: узкий конус вверх и широкий вниз от фонаря, яркое пятно у самого фонаря.
 * Белый (цвет и сила — у материала), низ текстуры — земля, фонарь на WALL_Y.
 */
function coneTexture(): THREE.CanvasTexture {
  const W = 64;
  const H = 192;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d')!;
  const img = g.createImageData(W, H);
  for (let j = 0; j < H; j++) {
    const yM = (1 - (j + 0.5) / H) * CONE_H; // м над землёй
    const dy = yM - WALL_Y;
    for (let i = 0; i < W; i++) {
      const xM = ((i + 0.5) / W - 0.5) * CONE_W;
      const up = dy > 0;
      const half = up ? 0.1 + 0.2 * dy : 0.1 + 0.36 * -dy;
      const side = 1 - smooth(0.55, 1, Math.abs(xM) / half);
      const along = up ? Math.exp(-dy * 0.75) : Math.exp(dy * 0.5) * (0.55 + 0.45 * smooth(0, 0.4, yM));
      const hot = Math.exp(-(xM * xM + dy * dy) / 0.03);
      const v = Math.min(1, side * along * (up ? 0.9 : 0.75) + hot * 0.7);
      const o = (j * W + i) * 4;
      img.data[o] = img.data[o + 1] = img.data[o + 2] = Math.round(255 * v);
      img.data[o + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Пятно света на мощении у стены: мягкий круг (цвет — у материала). */
function spotTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.4, 'rgba(255,255,255,0.45)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function smooth(a: number, b: number, x: number): number {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}
