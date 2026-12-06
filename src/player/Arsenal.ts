import * as THREE from 'three';
import { WEAPONS } from '../core/config';
import type { WeaponId } from '../core/config';

// Модели оружия (с 05.12.2026): пять стволов из примитивов, в метрах, вперёд — по −z,
// начало координат — середина ствольной коробки, пистолетная рукоять ≈ (0; −0,085; 0,11):
// у всех одинаково, поэтому все «сидят» в руке героя одинаково.
// У каждой модели — якоря: tip (дуло), port (окно выброса гильз, справа), и подвижные
// части для анимаций: mag (магазин/короб — опускается при перезарядке), pump (цевьё
// дробовика — ходит назад-вперёд), bolt (рукоять затвора снайперской винтовки).

export interface WeaponModel {
  group: THREE.Group;
  tip: THREE.Object3D;
  port: THREE.Object3D;
  mag: THREE.Object3D | null;
  pump: THREE.Object3D | null;
  bolt: THREE.Object3D | null;
}

const mats = {
  metal: new THREE.MeshStandardMaterial({ color: 0x23262b, roughness: 0.42, metalness: 0.65 }),
  steel: new THREE.MeshStandardMaterial({ color: 0x3a3e44, roughness: 0.35, metalness: 0.75 }),
  polymer: new THREE.MeshStandardMaterial({ color: 0x2f3134, roughness: 0.75, metalness: 0.05 }),
  wood: new THREE.MeshStandardMaterial({ color: 0x5b3a22, roughness: 0.6 }),
  olive: new THREE.MeshStandardMaterial({ color: 0x4a4f3a, roughness: 0.8 }),
  tan: new THREE.MeshStandardMaterial({ color: 0x8a7a5c, roughness: 0.78 }),
  brass: new THREE.MeshStandardMaterial({ color: 0xb8913a, roughness: 0.35, metalness: 0.85 }),
  lens: new THREE.MeshStandardMaterial({ color: 0x2b4a66, roughness: 0.1, metalness: 0.3, emissive: 0x0b1a26 }),
};

type Part = (
  geo: THREE.BufferGeometry, m: THREE.Material,
  x: number, y: number, z: number, rx?: number, ry?: number, rz?: number,
  parent?: THREE.Object3D
) => THREE.Mesh;

function kit(group: THREE.Group): Part {
  return (geo, m, x, y, z, rx = 0, ry = 0, rz = 0, parent = group) => {
    const mesh = new THREE.Mesh(geo, m);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rx, ry, rz);
    parent.add(mesh);
    return mesh;
  };
}

const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
/** Цилиндр вдоль оси z (rx = π/2): rBack — у стрелка (+z), rFront — к дулу (−z). */
const tube = (rBack: number, rFront: number, len: number, seg = 10) => new THREE.CylinderGeometry(rBack, rFront, len, seg);
const HALF_PI = Math.PI / 2;

function anchor(group: THREE.Object3D, x: number, y: number, z: number): THREE.Object3D {
  const o = new THREE.Object3D();
  o.position.set(x, y, z);
  group.add(o);
  return o;
}

/** Подвижная часть: группа с опорной точкой, детали внутри — относительно неё. */
function pivot(group: THREE.Object3D, x: number, y: number, z: number): THREE.Group {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  group.add(g);
  return g;
}

function buildRifle(): WeaponModel {
  // автомат ~0,9 м: ствольная коробка, деревянные цевьё и приклад, изогнутый магазин,
  // планка с коллиматором, дульный тормоз
  const g = new THREE.Group();
  const part = kit(g);
  const { metal, polymer, wood } = mats;
  part(box(0.045, 0.08, 0.4), metal, 0, 0, 0);
  part(box(0.05, 0.065, 0.24), wood, 0, -0.005, -0.31);
  part(tube(0.012, 0.012, 0.3, 8), metal, 0, 0.018, -0.55, HALF_PI);
  part(tube(0.018, 0.016, 0.07, 8), metal, 0, 0.018, -0.72, HALF_PI);
  part(box(0.008, 0.04, 0.012), metal, 0, 0.05, -0.66);
  const mag = pivot(g, 0, -0.04, -0.07);
  part(box(0.03, 0.17, 0.065), polymer, 0, -0.08, 0, 0.32, 0, 0, mag);
  part(box(0.034, 0.11, 0.05), polymer, 0, -0.085, 0.11, -0.35);
  part(box(0.04, 0.1, 0.26), wood, 0, -0.03, 0.33, -0.08);
  part(box(0.022, 0.018, 0.2), metal, 0, 0.05, -0.02);
  part(box(0.03, 0.035, 0.08), metal, 0, 0.075, -0.01);
  return { group: g, tip: anchor(g, 0, 0.018, -0.76), port: anchor(g, 0.026, 0.02, -0.03), mag, pump: null, bolt: null };
}

function buildSmg(): WeaponModel {
  // пистолет-пулемёт ~0,7 м: короткая коробка, кожух ствола, прямой магазин,
  // передняя рукоять, складной рамочный приклад, коллиматор
  const g = new THREE.Group();
  const part = kit(g);
  const { metal, steel, polymer } = mats;
  part(box(0.042, 0.07, 0.3), polymer, 0, 0, -0.03);
  part(box(0.02, 0.014, 0.22), metal, 0, 0.043, -0.03);
  part(tube(0.02, 0.02, 0.12), polymer, 0, 0.008, -0.24, HALF_PI);
  part(tube(0.009, 0.009, 0.08, 8), steel, 0, 0.008, -0.33, HALF_PI);
  const mag = pivot(g, 0, -0.035, -0.08);
  part(box(0.026, 0.2, 0.045), metal, 0, -0.095, 0, 0.08, 0, 0, mag);
  part(box(0.032, 0.11, 0.048), polymer, 0, -0.085, 0.1, -0.3);
  part(box(0.03, 0.09, 0.035), polymer, 0, -0.075, -0.2, 0.1);
  for (const sx of [-1, 1]) part(box(0.008, 0.008, 0.24), steel, sx * 0.016, -0.005, 0.25);
  part(box(0.04, 0.09, 0.012), steel, 0, -0.025, 0.37);
  part(box(0.026, 0.03, 0.05), metal, 0, 0.065, -0.02);
  return { group: g, tip: anchor(g, 0, 0.008, -0.375), port: anchor(g, 0.024, 0.012, -0.02), mag, pump: null, bolt: null };
}

function buildShotgun(): WeaponModel {
  // помповый дробовик ~1 м: ствол над трубчатым магазином, подвижное цевьё,
  // деревянный приклад с шейкой, мушка-шарик
  const g = new THREE.Group();
  const part = kit(g);
  const { metal, steel, polymer, wood } = mats;
  part(box(0.05, 0.075, 0.26), metal, 0, 0, 0);
  part(tube(0.0135, 0.0135, 0.5), steel, 0, 0.022, -0.38, HALF_PI);
  part(tube(0.0125, 0.0125, 0.42), metal, 0, -0.014, -0.33, HALF_PI);
  const pump = pivot(g, 0, -0.012, -0.36);
  part(tube(0.026, 0.026, 0.2, 12), polymer, 0, 0, 0, HALF_PI, 0, 0, pump);
  for (let i = -2; i <= 2; i++) part(tube(0.028, 0.028, 0.012, 12), polymer, 0, 0, i * 0.035, HALF_PI, 0, 0, pump);
  part(box(0.036, 0.06, 0.12), wood, 0, -0.05, 0.16, -0.4);
  part(box(0.042, 0.1, 0.28), wood, 0, -0.045, 0.3, -0.12);
  part(box(0.044, 0.105, 0.02), polymer, 0, -0.062, 0.445, -0.12);
  part(new THREE.SphereGeometry(0.006, 6, 4), steel, 0, 0.04, -0.62);
  return { group: g, tip: anchor(g, 0, 0.022, -0.64), port: anchor(g, 0.028, 0.015, -0.03), mag: null, pump, bolt: null };
}

function buildSniper(): WeaponModel {
  // снайперская винтовка ~1,15 м: продольно-скользящий затвор, оптика на кольцах,
  // ложа с щекой, отъёмный магазин, сложенные сошки
  const g = new THREE.Group();
  const part = kit(g);
  const { metal, steel, polymer, tan, lens } = mats;
  part(tube(0.022, 0.022, 0.26), metal, 0, 0.012, -0.02, HALF_PI);
  part(tube(0.015, 0.011, 0.62), steel, 0, 0.012, -0.46, HALF_PI);
  part(tube(0.02, 0.02, 0.06), metal, 0, 0.012, -0.8, HALF_PI);
  part(box(0.05, 0.05, 0.36), tan, 0, -0.022, -0.3);
  part(box(0.05, 0.06, 0.2), tan, 0, -0.03, -0.01);
  part(box(0.045, 0.12, 0.3), tan, 0, -0.045, 0.3, -0.06);
  part(box(0.04, 0.03, 0.15), tan, 0, 0.028, 0.27);
  part(box(0.047, 0.125, 0.02), polymer, 0, -0.053, 0.455, -0.06);
  part(box(0.034, 0.1, 0.05), tan, 0, -0.09, 0.12, -0.35);
  // оптика
  part(tube(0.017, 0.017, 0.3), metal, 0, 0.078, -0.03, HALF_PI);
  part(tube(0.019, 0.027, 0.08), metal, 0, 0.078, -0.2, HALF_PI);
  part(tube(0.021, 0.018, 0.06), metal, 0, 0.078, 0.14, HALF_PI);
  part(new THREE.CircleGeometry(0.024, 14), lens, 0, 0.078, -0.241, 0, Math.PI);
  for (const z of [-0.08, 0.06]) part(box(0.03, 0.045, 0.02), metal, 0, 0.045, z);
  part(tube(0.014, 0.014, 0.03), metal, 0, 0.1, -0.03); // барабан поправок
  // затвор: рукоять справа, поднимается и уходит назад
  const bolt = pivot(g, 0.022, 0.012, 0.07);
  part(tube(0.005, 0.005, 0.055, 6), steel, 0.027, 0, 0, 0, 0, HALF_PI, bolt);
  part(new THREE.SphereGeometry(0.012, 8, 6), steel, 0.055, 0, 0, 0, 0, 0, bolt);
  const mag = pivot(g, 0, -0.05, -0.04);
  part(box(0.03, 0.05, 0.07), metal, 0, -0.015, 0, 0, 0, 0, mag);
  for (const sx of [-1, 1]) part(box(0.008, 0.008, 0.2), metal, sx * 0.016, -0.055, -0.52);
  return { group: g, tip: anchor(g, 0, 0.012, -0.83), port: anchor(g, 0.026, 0.026, 0), mag, pump: null, bolt };
}

function buildLmg(): WeaponModel {
  // пулемёт ~1,1 м: массивная коробка с крышкой, перфорированный кожух, ручка для
  // переноски, короб с лентой слева снизу, сошки, пламегаситель
  const g = new THREE.Group();
  const part = kit(g);
  const { metal, steel, polymer, olive, brass } = mats;
  part(box(0.06, 0.1, 0.4), metal, 0, 0.005, -0.02);
  part(box(0.062, 0.02, 0.26), steel, 0, 0.062, -0.02);
  part(tube(0.014, 0.014, 0.5), steel, 0, 0.015, -0.47, HALF_PI);
  part(box(0.058, 0.07, 0.26), polymer, 0, 0.005, -0.33);
  for (let i = 0; i < 5; i++) part(box(0.06, 0.012, 0.025), metal, 0, 0.025, -0.24 - i * 0.045);
  part(box(0.012, 0.012, 0.15), metal, 0, 0.115, -0.3);
  for (const z of [-0.235, -0.365]) part(box(0.012, 0.04, 0.012), metal, 0, 0.09, z);
  part(tube(0.019, 0.017, 0.07), metal, 0, 0.015, -0.75, HALF_PI);
  part(box(0.01, 0.05, 0.01), metal, 0, 0.05, -0.68);
  const mag = pivot(g, -0.04, -0.05, -0.04);
  part(box(0.09, 0.12, 0.12), olive, 0, -0.065, 0, 0, 0, 0, mag);
  part(box(0.03, 0.03, 0.07), brass, 0.03, 0.01, 0, 0, 0, 0, mag); // лента в окно приёмника
  part(box(0.034, 0.11, 0.05), polymer, 0, -0.09, 0.12, -0.35);
  part(box(0.05, 0.12, 0.28), polymer, 0, -0.03, 0.32, -0.05);
  for (const sx of [-1, 1]) part(box(0.009, 0.009, 0.24), metal, sx * 0.02, -0.035, -0.6);
  return { group: g, tip: anchor(g, 0, 0.015, -0.79), port: anchor(g, 0.034, -0.01, -0.02), mag, pump: null, bolt: null };
}

const BUILDERS: Record<WeaponId, () => WeaponModel> = {
  rifle: buildRifle,
  smg: buildSmg,
  shotgun: buildShotgun,
  sniper: buildSniper,
  lmg: buildLmg,
};

export function buildWeaponModel(id: WeaponId): WeaponModel {
  const m = BUILDERS[id]();
  m.group.name = `weapon:${id}`;
  m.group.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = true; });
  return m;
}

/**
 * Анимация подвижных частей: reload — доля перезарядки (0…1, −1 — не идёт), cycle — доля
 * цикла цевья/затвора (0…1, −1 — не идёт). Магазин уходит вниз и возвращается, цевьё
 * дробовика — назад и вперёд, рукоять затвора — вверх, назад, вперёд, вниз.
 */
export function animateWeapon(m: WeaponModel, reload: number, cycle: number): void {
  if (m.mag) {
    // первая треть — вынуть, середина — пусто, последняя треть — вставить
    const k = reload < 0 ? 0 : reload < 0.3 ? reload / 0.3 : reload < 0.6 ? 1 : Math.max(0, 1 - (reload - 0.6) / 0.25);
    m.mag.visible = k < 0.98;
    m.mag.position.y = (m.mag.userData.y0 ??= m.mag.position.y) - 0.16 * k;
  }
  if (m.pump) {
    const z0 = (m.pump.userData.z0 ??= m.pump.position.z);
    const k = cycle < 0 ? 0 : Math.sin(Math.min(cycle, 1) * Math.PI);
    m.pump.position.z = z0 + 0.09 * k;
  }
  if (m.bolt) {
    const z0 = (m.bolt.userData.z0 ??= m.bolt.position.z);
    let lift = 0;
    let back = 0;
    if (cycle >= 0) {
      const c = Math.min(cycle, 1);
      lift = c < 0.2 ? c / 0.2 : c < 0.8 ? 1 : (1 - c) / 0.2;
      back = c < 0.2 ? 0 : c < 0.5 ? (c - 0.2) / 0.3 : c < 0.8 ? 1 - (c - 0.5) / 0.3 : 0;
    }
    m.bolt.rotation.z = lift * 1.1;
    m.bolt.position.z = z0 + back * 0.07;
  }
}

/**
 * Значки для меню: каждая модель — сбоку, на прозрачном фоне, отдельным маленьким
 * рендерером (один раз; потом контекст закрывается). Возвращает data-URL по id.
 */
export function renderWeaponIcons(w = 300, h = 110): Map<WeaponId, string> {
  const out = new Map<WeaponId, string>();
  let renderer: THREE.WebGLRenderer | null = null;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(1);
    renderer.setSize(w, h, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.setClearColor(0x000000, 0);
    const scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x2a2420, 1.1));
    const key = new THREE.DirectionalLight(0xffffff, 3.2);
    key.position.set(2.5, 4, 1);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xffd8a0, 1.6);
    rim.position.set(-2, 1.5, -3);
    scene.add(rim);
    const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.01, 10);
    for (const def of WEAPONS) {
      const m = buildWeaponModel(def.id);
      scene.add(m.group);
      m.group.updateMatrixWorld(true);
      const bb = new THREE.Box3().setFromObject(m.group);
      const c = bb.getCenter(new THREE.Vector3());
      const size = bb.getSize(new THREE.Vector3());
      const halfW = Math.max(size.x, size.z) * 0.53;
      const halfH = halfW * (h / w);
      cam.left = -halfW; cam.right = halfW; cam.top = halfH; cam.bottom = -halfH;
      // вид справа (дуло — вправо), чуть сверху и сзади — видно объём, оптику и планки
      cam.position.set(c.x + 3, c.y + 0.85, c.z + 0.3);
      cam.lookAt(c);
      cam.updateProjectionMatrix();
      renderer.render(scene, cam);
      out.set(def.id, renderer.domElement.toDataURL('image/png'));
      scene.remove(m.group);
    }
  } catch (e) {
    console.warn('[arsenal] значки оружия не отрисованы', e);
  } finally {
    renderer?.dispose();
    renderer?.forceContextLoss();
  }
  return out;
}
