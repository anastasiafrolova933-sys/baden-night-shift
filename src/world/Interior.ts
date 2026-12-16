import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { AABB } from './Level';
import type { DoorSpec } from './Doors';
import { applyWorldUV, type Surfaces } from './Surfaces';
import { MAIN_ONLY_LAYER } from './layers';

// Входная группа «Баден-Баден Уктус» внутри корпуса — по плану и фото пользователя
// (основа — его InteriorLevel_v2, исправленный и вписанный в игру).
//
// План повёрнут на 180°: вход (зона 1) — за башней с вывеской, двери смотрят на террасу.
// Пол помещений — на уровне террасы (1,05 м): от лестницы входишь прямо в тамбур.
//
//   зона 1  — тамбур: деревянные стены, бежевые диваны, планы эвакуации
//   холл    — гардероб-стойка «Гардероб · Cloakroom» с вешалками
//   зона 2  — зал: зонтики и красные ленты под тёмным потолком, диваны, очередь на столбиках
//   зона 2.1 — линия турникетов, касса, стойка с мерчем и экранами тарифов
//   зона 3  — белый шкаф с подсвеченными полками (мерч)
//   зона 4  — коридор: деревянная стена, киоски самообслуживания, панорамное окно,
//             стеклянные двери в крыло раздевалок (зоны 5–10 — Wing.ts)
//   гардероб и шкафчики — у задней стены, с окнами
//
// Мировые координаты: x — восток, z — юг; корпус от z −23,5 (фасад) до −41,8.
// Всё склеено по материалам: интерьер стоит ~25 вызовов отрисовки, а не сотни.

export const FLOOR_Y = 1.05;
const F = FLOOR_Y;
const TOP = F + 3.6;   // низ потолка помещений
const SHELL = 6;       // верх наружных стен (под кровлей)

interface BoxOpts {
  collide?: boolean;
  uv?: number;          // метров на тайл текстуры (UV по мировым координатам)
  rotateUV?: boolean;
  solid?: boolean;      // в цели лучей (камера, пули); по умолчанию = collide
  shadow?: boolean;     // отбрасывает тень (по умолчанию да)
}

/**
 * Геометрия, сгруппированная по материалам и склеенная в один меш на материал.
 * Стекло (userData.hit = 'glass') — с 06.12.2026 бьётся по стёклышку (systems/Glass.ts):
 * длинная полоса витража режется на модули ~1,6 × 1,8 м (как импосты и ригели), а у
 * склеенного меша в userData.panes — [начало, число вершин] каждого стёклышка.
 */
export class Batch {
  private parts = new Map<THREE.Material, { geos: THREE.BufferGeometry[]; solid: boolean; shadow: boolean }>();

  add(mat: THREE.Material, geo: THREE.BufferGeometry, solid: boolean, shadow: boolean): void {
    let e = this.parts.get(mat);
    if (!e) {
      e = { geos: [], solid: false, shadow: false };
      this.parts.set(mat, e);
    }
    const m = mat as THREE.MeshStandardMaterial;
    if (m.userData.hit === 'glass' && !m.userData.cabinPane && !m.map && geo.type === 'BoxGeometry') e.geos.push(...splitPane(geo as THREE.BoxGeometry));
    else e.geos.push(geo.index ? geo.toNonIndexed() : geo);
    e.solid ||= solid || !!m.userData.cabinPane;
    e.shadow ||= shadow;
  }

  flush(group: THREE.Group, layer: number | null, raycast: THREE.Object3D[], castShadows: boolean): void {
    for (const [mat, e] of this.parts) {
      const merged = mergeGeometries(e.geos);
      if (!merged) {
        // разные наборы атрибутов (uv/цвет) — меш пропал бы молча; называем виновника
        const sets = [...new Set(e.geos.map((g) => Object.keys(g.attributes).sort().join(',')))];
        const m = mat as THREE.MeshStandardMaterial;
        console.error(`Batch: не склеилось (${e.geos.length} шт., цвет #${m.color?.getHexString?.() ?? '?'}): ${sets.join(' | ')}`);
        continue;
      }
      merged.computeBoundingSphere();
      const mesh = new THREE.Mesh(merged, mat);
      if (mat.userData.fall === 2 || mat.userData.fall === 3)
        mesh.userData.pieces = e.geos.map(g => g.attributes.position.count * 3);
      mesh.castShadow = castShadows && e.shadow;
      mesh.receiveShadow = true;
      if (layer !== null) mesh.layers.set(layer);
      if (mat.userData.hit === 'glass') {
        const panes: number[] = [];
        let start = 0;
        for (const g of e.geos) {
          const n = g.attributes.position.count;
          panes.push(start, n);
          start += n;
        }
        mesh.userData.panes = panes;
        if (mat.userData.cabinPane) mesh.userData.cabinPane = true;
        if (mat.userData.roofPane) mesh.userData.roofPane = true;
      }
      group.add(mesh);
      if (e.solid) raycast.push(mesh);
    }
  }
}

const PANE_W = 1.6; // м: шаг импостов витража (Bath.glazing)
const PANE_H = 1.8; // м: шаг ригелей

/**
 * Стекло-брус → сетка стёклышек по модулям PANE_W × PANE_H (каждое бьётся отдельно).
 * Оси бруса — по нормалям граней BoxGeometry (px, py, pz — вершины 0, 8, 16), размеры —
 * по проекциям вершин: брус мог быть повёрнут и сдвинут (Kit.seg).
 */
function splitPane(box: THREE.BoxGeometry): THREE.BufferGeometry[] {
  const p = box.parameters;
  if (p.widthSegments !== 1 || p.heightSegments !== 1 || p.depthSegments !== 1) return [box.toNonIndexed()];
  const pos = box.attributes.position;
  const nor = box.attributes.normal;
  const axes = [0, 8, 16].map((i) => new THREE.Vector3(nor.getX(i), nor.getY(i), nor.getZ(i)));
  const c = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) c.add(new THREE.Vector3(pos.getX(i), pos.getY(i), pos.getZ(i)));
  c.divideScalar(pos.count);
  const v = new THREE.Vector3();
  const len = axes.map((a) => {
    let lo = Infinity;
    let hi = -Infinity;
    for (let i = 0; i < pos.count; i++) {
      const d = v.set(pos.getX(i), pos.getY(i), pos.getZ(i)).sub(c).dot(a);
      lo = Math.min(lo, d);
      hi = Math.max(hi, d);
    }
    return hi - lo;
  });
  // тонкая ось — нормаль стекла; из двух других «вертикальная» — ряды, вторая — столбцы
  const order = [0, 1, 2].sort((a, b) => len[a] - len[b]);
  const n = order[0];
  let [iu, iv] = [order[1], order[2]];
  const up = (i: number) => Math.abs(axes[i].y);
  if (Math.max(up(iu), up(iv)) >= 0.5) {
    if (up(iu) > up(iv)) [iu, iv] = [iv, iu]; // стоячее стекло: ряды — по вертикальной оси
  } else if (len[iu] < len[iv]) [iu, iv] = [iv, iu]; // лежачее: столбцы — по длинной
  const nu = Math.max(1, Math.round(len[iu] / PANE_W));
  const nv = Math.max(1, Math.round(len[iv] / PANE_H));
  if (nu * nv === 1) return [box.toNonIndexed()];
  const U = axes[iu];
  const V = axes[iv];
  const N = new THREE.Vector3().crossVectors(U, V); // правая тройка: грани не вывернутся
  const out: THREE.BufferGeometry[] = [];
  const m = new THREE.Matrix4();
  const cw = len[iu] / nu;
  const ch = len[iv] / nv;
  for (let i = 0; i < nu; i++) {
    for (let j = 0; j < nv; j++) {
      const g = new THREE.BoxGeometry(cw, ch, len[n]);
      const at = c.clone()
        .addScaledVector(U, ((i + 0.5) / nu - 0.5) * len[iu])
        .addScaledVector(V, ((j + 0.5) / nv - 0.5) * len[iv]);
      m.makeBasis(U, V, N).setPosition(at);
      g.applyMatrix4(m);
      out.push(g.toNonIndexed());
    }
  }
  return out;
}

export interface InteriorResult {
  shell: THREE.Group;          // наружная оболочка (видна и в отражении воды)
  inside: THREE.Group;         // интерьер (только основная камера)
  colliders: AABB[];
  raycastTargets: THREE.Object3D[];
  /** Двери (Doors.ts): распахнуты по умолчанию, игрок закрывает. */
  doors: DoorSpec[];
}

export function buildInterior(surf: Surfaces): InteriorResult {
  const shell = new THREE.Group();
  const inside = new THREE.Group();
  const colliders: AABB[] = [];
  const raycast: THREE.Object3D[] = [];
  const doors: DoorSpec[] = [];
  const S = new Batch(); // оболочка, слой 0
  const I = new Batch(); // интерьер, слой «только основная камера»
  const M = makeMaterials(surf);
  M.frame.userData.fall = 2;
  for (const m of [M.roof, M.ceiling]) m.userData.fall = 3;

  const box = (b: Batch, mat: THREE.Material, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, o: BoxOpts = {}) => {
    const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0);
    g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    if (o.uv) applyWorldUV(g, new THREE.Vector3(), o.uv, o.rotateUV);
    b.add(mat, g, o.solid ?? !!o.collide, o.shadow ?? true);
    if (o.collide) colliders.push({ fall: mat === M.glass ? 1 : undefined, minX: x0, maxX: x1, minY: y0, maxY: y1, minZ: z0, maxZ: z1 });
  };
  const put = (b: Batch, mat: THREE.Material, g: THREE.BufferGeometry, solid = false) => b.add(mat, g, solid, true);
  /** Плоскость w×h с центром c, лицом на сторону света (s = +z, n = −z, e = +x, w = −x). */
  const plane = (b: Batch, mat: THREE.Material, w: number, h: number, cx: number, cy: number, cz: number, face: 's' | 'n' | 'e' | 'w') => {
    const g = new THREE.PlaneGeometry(w, h);
    g.rotateY({ s: 0, n: Math.PI, e: Math.PI / 2, w: -Math.PI / 2 }[face]);
    g.translate(cx, cy, cz);
    b.add(mat, g, false, false);
  };
  const cyl = (b: Batch, mat: THREE.Material, r: number, h: number, x: number, y0: number, z: number, seg = 10) => {
    const g = new THREE.CylinderGeometry(r, r, h, seg);
    g.translate(x, y0 + h / 2, z);
    b.add(mat, g, false, true);
  };

  // ================= оболочка: плиты пола, наружные стены, стеклянная стена, кровля =================
  const sh = { collide: true };
  // плиты пола (цоколь из тёмного камня, верх — уровень пола)
  box(S, M.plinth, -12.75, -7.3, 0, F, -31.2, -23.7, { ...sh, uv: 3 });     // тамбур + холл
  box(S, M.plinth, -7.5, 4.95, 0, F, -41.8, -27.0, { ...sh, uv: 3 });       // зал + гардероб
  box(S, M.plinth, -11.3, -8.7, 0, F, -23.7, -22.7, { ...sh, uv: 3 });      // порог под башней

  // тамбур: южная стена с проёмом входа
  box(S, M.shell, -12.75, -11.3, 0, SHELL, -23.7, -23.5, sh);
  box(S, M.shell, -8.7, -7.5, 0, SHELL, -23.7, -23.5, sh);
  box(S, M.shell, -11.3, -8.7, F + 2.6, SHELL, -23.7, -23.5, sh);
  // западная стена тамбура и холла, северная стена холла
  box(S, M.shell, -12.75, -12.55, 0, SHELL, -31.2, -23.7, sh);
  box(S, M.shell, -12.75, -7.3, 0, SHELL, -31.2, -31.0, sh);
  // холл ↔ зал: стена с широким проёмом
  box(S, M.shell, -7.5, -7.3, 0, SHELL, -31.0, -30.6, sh);
  box(S, M.shell, -7.5, -7.3, 0, SHELL, -27.6, -27.0, sh);
  box(S, M.shell, -7.5, -7.3, F + 2.8, SHELL, -30.6, -27.6, sh);
  // западная наружная стена зала и гардероба
  box(S, M.shell, -7.5, -7.3, 0, SHELL, -41.8, -31.0, sh);
  // задняя стена с двумя окнами
  for (const [x0, x1] of [[-7.5, -6.4], [-3.4, 0.5], [3.5, 4.95]]) box(S, M.shell, x0, x1, 0, SHELL, -41.8, -41.6, sh);
  for (const [x0, x1] of [[-6.4, -3.4], [0.5, 3.5]]) {
    box(S, M.shell, x0, x1, 0, F + 0.9, -41.8, -41.6, sh);
    box(S, M.shell, x0, x1, F + 2.7, SHELL, -41.8, -41.6, sh);
    box(S, M.glass, x0, x1, F + 0.9, F + 2.7, -41.72, -41.68, { collide: true, shadow: false });
    for (const x of [x0, (x0 + x1) / 2, x1]) box(S, M.frame, x - 0.03, x + 0.03, F + 0.9, F + 2.7, -41.76, -41.64);
  }
  // восточная стена: проём стеклянных дверей зоны 4 в крыло раздевалок (Wing.ts);
  // южнее проёма — стена до стеклянной стены зала (раньше её закрывал восточный блок)
  box(S, M.shell, 4.75, 4.95, 0, SHELL, -41.8, -35.1, sh);
  box(S, M.shell, 4.75, 4.95, 0, SHELL, -32.4, -27.2, sh);
  box(S, M.shell, 4.75, 4.95, F + 2.6, SHELL, -35.1, -32.4, sh);

  // стеклянная стена зала в нише фасада (с улицы видно холл, изнутри — снег и сосны)
  box(S, M.glass, -2.95, 4.75, F, TOP, -27.12, -27.08, { collide: true, solid: true, shadow: false });
  colliders.push({ minX: -2.95, maxX: 4.75, minY: F, maxY: SHELL, minZ: -27.2, maxZ: -27.0 });
  for (let i = 0; i <= 5; i++) {
    const x = -2.95 + (i * 7.7) / 5;
    box(S, M.frame, x - 0.045, x + 0.045, F, TOP, -27.2, -27.0);
  }
  box(S, M.frame, -2.95, 4.75, TOP - 0.06, TOP, -27.2, -27.0);
  box(S, M.frame, -2.95, 4.75, F, F + 0.07, -27.2, -27.0);
  box(S, M.shell, -2.95, 4.75, TOP, SHELL, -27.2, -27.0);

  // кровля над залом и задними помещениями (с козырьком над нишей) и снег
  box(S, M.roof, -7.7, 5.15, SHELL, SHELL + 0.5, -42.0, -26.5);
  box(S, M.snow, -7.6, 5.05, SHELL + 0.5, SHELL + 0.62, -41.9, -26.6, { uv: 2, shadow: false });

  // кофейный автомат и урна у входа (на террасе, как на фото)
  box(S, M.black, -13.05, -12.15, F, F + 2.05, -22.7, -22.0, sh);
  plane(S, M.coffee, 0.72, 1.45, -12.6, F + 1.22, -21.995, 's');
  box(S, M.bin, -8.45, -7.55, F, F + 1.0, -22.65, -22.05, sh);
  box(S, M.black, -8.43, -8.02, F + 1.0, F + 1.06, -22.63, -22.07);
  box(S, M.black, -7.98, -7.57, F + 1.0, F + 1.06, -22.63, -22.07);

  // ================= интерьер =================
  // пол из светлого керамогранита (по всем помещениям, поверх плит)
  const fl = { uv: 1.2, shadow: false, solid: true };
  box(I, M.floor, -12.55, -7.3, F, F + 0.004, -31.0, -23.7, fl);
  box(I, M.floor, -7.3, 4.75, F, F + 0.004, -41.6, -27.0, fl);
  box(I, M.floor, -11.3, -8.7, F, F + 0.004, -23.7, -22.7, fl);

  // потолок (тёмный, как на фото) — по помещениям
  const ceil = { solid: true, shadow: false };
  box(I, M.ceiling, -12.55, -7.5, TOP, TOP + 0.1, -26.75, -23.7, ceil);
  box(I, M.ceiling, -12.55, -7.3, TOP, TOP + 0.1, -31.0, -26.95, ceil);
  box(I, M.ceiling, -7.3, 4.75, TOP, TOP + 0.1, -37.1, -27.0, ceil);
  box(I, M.ceiling, -7.3, 4.75, TOP, TOP + 0.1, -41.6, -37.3, ceil);

  const wall = { collide: true, shadow: false };
  const oakWall = { collide: true, uv: 1.2, shadow: false };
  // --- зона 1: тамбур ---
  // перегородка тамбур/холл — дерево, проём к холлу у восточной стены
  box(I, M.oak, -12.55, -9.6, F, TOP, -26.95, -26.75, oakWall);
  box(I, M.oak, -9.6, -7.5, F + 2.6, TOP, -26.95, -26.75, oakWall);
  // деревянная облицовка стен тамбура
  const lin = { uv: 1.2, shadow: false, solid: false };
  box(I, M.oak, -12.55, -12.53, F, TOP, -26.75, -23.7, lin);
  box(I, M.oak, -12.53, -11.3, F, TOP, -23.72, -23.7, lin);
  box(I, M.oak, -8.7, -7.5, F, TOP, -23.72, -23.7, lin);
  box(I, M.oak, -11.3, -8.7, F + 2.6, TOP, -23.72, -23.7, lin);
  box(I, M.oak, -7.52, -7.5, F, TOP, -26.75, -23.7, lin);
  // диваны вдоль западной стены и перегородки
  sofa(I, M, colliders, -12.55, -12.0, -26.6, -24.3, 'e');
  sofa(I, M, colliders, -12.0, -9.75, -26.75, -26.2, 's');
  // стеклянные двери (сине-серый профиль): распахнуты внутрь тамбура, игрок может закрыть
  doors.push(
    { hinge: [-11.3, -23.7], dir: [1, 0], openTo: [0, -1], w: 1.3, y0: F, h: 2.58, kind: 'glass', pair: 'abk-entrance', frame: 0x4a5869 },
    { hinge: [-8.7, -23.7], dir: [-1, 0], openTo: [0, -1], w: 1.3, y0: F, h: 2.58, kind: 'glass', pair: 'abk-entrance', frame: 0x4a5869 },
  );
  box(I, M.rubber, -11.2, -8.8, F, F + 0.012, -25.0, -23.75, { shadow: false });
  // планы эвакуации и таблички на перегородке
  plane(I, M.plan, 0.55, 0.42, -11.1, F + 1.45, -26.74, 's');
  plane(I, M.plan, 0.55, 0.42, -10.3, F + 1.45, -26.74, 's');
  for (const x of [-11.3, -9.2]) box(I, M.lens, x - 0.25, x + 0.25, TOP - 0.02, TOP, -25.45, -24.95, { shadow: false });

  // --- холл: гардероб-стойка ---
  box(I, M.stone, -11.0, -10.2, F, F + 1.05, -30.7, -27.3, wall);
  box(I, M.oak, -11.05, -10.15, F + 1.05, F + 1.1, -30.75, -27.25, { uv: 1.2, shadow: false, solid: true });
  // портал «Гардероб · Cloakroom»
  box(I, M.oak, -10.8, -10.6, F, F + 2.9, -30.9, -30.75, { collide: true, uv: 1.2, shadow: false });
  box(I, M.oak, -10.8, -10.6, F, F + 2.9, -27.25, -27.1, { collide: true, uv: 1.2, shadow: false });
  box(I, M.oak, -10.8, -10.6, F + 2.5, F + 2.9, -30.9, -27.1, { uv: 1.2, shadow: false });
  plane(I, M.cloak, 3.0, 0.34, -10.59, F + 2.7, -29.0, 'e');
  // вешалка с одеждой за стойкой
  const rail = new THREE.CylinderGeometry(0.02, 0.02, 3.3, 8).rotateX(Math.PI / 2);
  rail.translate(-11.8, F + 2.0, -29.0);
  put(I, M.steel, rail);
  for (const z of [-30.6, -27.4]) cyl(I, M.steel, 0.02, 2.0, -11.8, F, z, 8);
  for (let i = 0; i < 14; i++) {
    const z = -30.45 + i * 0.22;
    box(I, i % 3 === 1 ? M.coat2 : M.coat, -12.05, -11.55, F + 0.95 + (i % 2) * 0.08, F + 1.98, z - 0.05, z + 0.05, { shadow: false });
  }
  sofa(I, M, colliders, -10.0, -7.9, -31.0, -30.45, 's');
  for (const z of [-30.2, -28.6]) box(I, M.lens, -9.3, -8.8, TOP - 0.02, TOP, z - 0.25, z + 0.25, { shadow: false });

  // --- зал (зоны 2 и 2.1) ---
  sofa(I, M, colliders, -7.0, -3.4, -27.55, -27.0, 'n');      // вдоль блока туалетов
  sofa(I, M, colliders, -7.3, -6.75, -36.2, -34.0, 'e');      // у западной стены
  box(I, M.oak, -6.05, -5.65, F, TOP, -33.2, -32.8, oakWall); // деревянная колонна
  // очередь: стойки с синими лентами
  for (const z of [-28.9, -30.5]) {
    const xs = [-5.0, -3.5, -2.0];
    for (const x of xs) {
      cyl(I, M.steel, 0.16, 0.04, x, F, z, 16);
      cyl(I, M.steel, 0.03, 0.92, x, F + 0.04, z, 8);
      cyl(I, M.steel, 0.05, 0.05, x, F + 0.96, z, 10);
    }
    box(I, M.belt, xs[0], xs[2], F + 0.84, F + 0.9, z - 0.006, z + 0.006, { shadow: false });
  }
  // линия турникетов (x ≈ −0,6): касса — проход — турникет — проход — турникет — стойка мерча — стекло
  box(I, M.stone, -1.3, -0.2, F, F + 1.05, -28.6, -27.25, wall);
  box(I, M.oak, -1.35, -0.15, F + 1.05, F + 1.1, -28.65, -27.2, { uv: 1.2, shadow: false });
  box(I, M.white, -0.95, -0.6, F + 1.1, F + 1.32, -28.2, -27.95, { shadow: false });
  plane(I, M.cashSign, 0.36, 0.27, -1.05, F + 1.27, -27.75, 'w');
  for (const z0 of [-30.7, -32.8]) {
    box(I, M.steel, -1.0, -0.1, F, F + 1.0, z0, z0 + 0.3, wall);
    box(I, M.black, -0.75, -0.35, F + 1.0, F + 1.08, z0 + 0.05, z0 + 0.25, { shadow: false });
    // ступица и планка поперёк прохода (к югу)
    const hub = new THREE.CylinderGeometry(0.06, 0.06, 0.08, 12).rotateX(Math.PI / 2);
    hub.translate(-0.55, F + 0.85, z0 + 0.34);
    put(I, M.steel, hub);
    const arm = new THREE.CylinderGeometry(0.022, 0.022, 0.55, 8).rotateX(Math.PI / 2);
    arm.translate(-0.55, F + 0.85, z0 + 0.3 + 0.32);
    put(I, M.steel, arm);
  }
  box(I, M.stone, -1.4, -0.1, F, F + 1.05, -35.3, -32.8, wall);
  box(I, M.oak, -1.45, -0.05, F + 1.05, F + 1.1, -35.35, -32.75, { uv: 1.2, shadow: false });
  for (const z of [-33.4, -34.6]) {
    box(I, M.black, -0.9, -0.85, F + 1.1, F + 1.45, z - 0.15, z + 0.15, { shadow: false });
    plane(I, M.price, 0.26, 0.3, -0.905, F + 1.28, z, 'w');
  }
  box(I, M.glass, -0.75, -0.65, F, F + 2.2, -37.1, -35.3, { collide: true, shadow: false });
  box(I, M.steel, -0.76, -0.64, F + 2.2, F + 2.24, -37.1, -35.3);
  // полки с мерчем за стойкой (подсветка) и экраны тарифов над ней
  shelving(I, M, colliders, 0.5, 0.9, -35.2, -32.9, 2.3, 'w');
  for (let i = 0; i < 3; i++) {
    const z = -33.05 - i * 1.08;
    box(I, M.black, -1.58, -1.52, F + 2.18, F + 2.82, z - 0.52, z + 0.52, { shadow: false });
    plane(I, M.price, 1.0, 0.6, -1.585, F + 2.5, z, 'w');
    for (const dz of [-0.4, 0.4]) cyl(I, M.black, 0.008, TOP - (F + 2.82), -1.55, F + 2.82, z + dz, 4);
  }

  // --- зона 3: белый шкаф с подсвеченными полками у перегородки ---
  shelving(I, M, colliders, 2.0, 2.5, -33.4, -30.9, 2.6, 'w');
  // перегородка зон 3/4: дерево (со стороны коридора — как на фото зоны 4)
  box(I, M.oak, 2.5, 2.7, F, TOP, -34.7, -29.7, oakWall);

  // --- зона 4: коридор, киоски, решётка конвектора у панорамного окна ---
  for (const zc of [-31.1, -33.7]) {
    box(I, M.white, 2.75, 3.1, F, F + 0.95, zc - 0.17, zc + 0.17, { collide: true, shadow: false });
    box(I, M.white, 2.72, 2.84, F + 0.9, F + 2.0, zc - 0.31, zc + 0.31, { shadow: false });
    plane(I, M.kiosk, 0.5, 0.86, 2.845, F + 1.5, zc, 'e');
    box(I, M.black, 2.84, 2.95, F + 1.0, F + 1.12, zc + 0.12, zc + 0.26, { shadow: false });
  }
  box(I, M.black, 2.7, 4.75, F, F + 0.006, -27.75, -27.35, { shadow: false });
  // двери в крыло раздевалок: распахнуты в крыло
  doors.push(
    { hinge: [4.95, -32.4], dir: [0, -1], openTo: [1, 0], w: 1.35, y0: F, h: 2.58, kind: 'glass', pair: 'abk-wing', frame: 0x4a5869 },
    { hinge: [4.95, -35.1], dir: [0, 1], openTo: [1, 0], w: 1.35, y0: F, h: 2.58, kind: 'glass', pair: 'abk-wing', frame: 0x4a5869 },
  );

  // --- гардероб (раздевалка) и шкафчики у задней стены ---
  // перегородка зал/задние помещения с двумя проёмами
  for (const [x0, x1] of [[-7.3, -6.6], [-4.8, -0.2], [1.6, 4.75]]) box(I, M.wall, x0, x1, F, TOP, -37.3, -37.1, wall);
  for (const [x0, x1] of [[-6.6, -4.8], [-0.2, 1.6]]) box(I, M.wall, x0, x1, F + 2.4, TOP, -37.3, -37.1, { shadow: false });
  box(I, M.wallLight, -1.0, -0.8, F, TOP, -41.6, -37.3, wall);
  const lk = { collide: true, uv: 2, shadow: false };
  box(I, M.lockers, -7.3, -6.8, F, F + 1.95, -41.5, -37.5, lk);
  box(I, M.lockers, -1.5, -1.0, F, F + 1.95, -41.5, -37.5, lk);
  box(I, M.lockers, 4.25, 4.75, F, F + 1.95, -41.5, -37.5, lk);
  box(I, M.lockers, -0.8, -0.3, F, F + 1.95, -41.5, -37.5, lk);
  for (const [x0, x1] of [[-4.9, -3.4], [1.2, 2.7]]) {
    box(I, M.oak, x0, x1, F + 0.38, F + 0.45, -40.9, -38.4, { collide: false, uv: 1.2, shadow: false, solid: true });
    colliders.push({ minX: x0, maxX: x1, minY: F, maxY: F + 0.45, minZ: -40.9, maxZ: -38.4 });
    for (const z of [-40.75, -38.55]) box(I, M.black, x0 + 0.1, x1 - 0.1, F, F + 0.38, z - 0.03, z + 0.03, { shadow: false });
  }
  for (const [x, z] of [[-4.2, -39.4], [1.9, -39.4]]) box(I, M.lens, x - 0.3, x + 0.3, TOP - 0.02, TOP, z - 0.3, z + 0.3, { shadow: false });

  // --- зонтики и красные ленты под потолком (зал и холл), трековые светильники ---
  const parasols: Array<[number, number]> = [];
  for (const x of [-6.2, -4.4, -2.6]) for (const z of [-28.4, -30.5, -32.6, -34.7]) parasols.push([x, z]);
  parasols.push([-9.6, -28.3], [-8.4, -29.9], [-9.9, -30.2]);
  parasols.forEach(([x, z], i) => {
    const y = F + 2.72 + ((i * 37) % 5) * 0.08;
    // The white paper shades in the foyer have the hub at the bottom,
    // a pleated edge and a short suspension above.
    const canopy = new THREE.ConeGeometry(.796+(i%3)*.035,.217,96,3,true);
    const v=canopy.attributes.position;
    for(let n=0;n<v.count;n++) {
      const t=canopy.attributes.uv.getX(n)*Math.PI*96;
      const f=1-canopy.attributes.uv.getY(n);
      v.setY(n,v.getY(n)+f*.012*Math.cos(t));
    }
    canopy.computeVertexNormals();
    canopy.rotateX(Math.PI);
    put(I,M.paper,new THREE.SphereGeometry(.052,10,6).translate(x,y-.113,z));
    canopy.translate(x, y, z);
    put(I, M.paper, canopy);
    const handle = new THREE.CylinderGeometry(0.012, 0.012, 0.31, 6);
    handle.translate(x, y + .038, z);
    put(I, M.black, handle);
    cyl(I, M.black, 0.004, TOP - (y + 0.12), x, y + 0.12, z, 4);
  });
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const ribbons: Array<[number, number]> = [];
  for (const x of [-7.0, -5.3, -3.5, -1.8]) for (const z of [-27.9, -29.6, -31.6, -33.7, -35.9]) ribbons.push([x, z]);
  ribbons.push([-12.0, -28.1], [-8.0, -28.0], [-11.6, -30.6], [-8.2, -30.4]);
  for (const [x, z] of ribbons) {
    const len = 0.9 + rnd() * 0.75;
    const g = new THREE.PlaneGeometry(.154, len, 2, 8);
    const v=g.attributes.position;
    for(let i=0;i<v.count;i++) {
      const f=1-g.attributes.uv.getY(i);
      if(f===1 && i%3===1) v.setY(i,v.getY(i)+.094);
      v.setZ(i,.056*f*Math.sin(6*f+x)+v.getX(i)*.45*f);
    }
    g.computeVertexNormals();
    g.rotateY(rnd() * Math.PI);
    g.translate(x + (rnd() - 0.5) * 0.5, TOP - 0.03 - len / 2, z + (rnd() - 0.5) * 0.5);
    I.add(M.red, g, false, false);
  }
  const tracks: Array<[number, number, number]> = [[-29.2, -7.0, 4.4], [-32.4, -7.0, 4.4], [-35.6, -7.0, 4.4]];
  for (const [z, x0, x1] of tracks) {
    box(I, M.black, x0, x1, TOP - 0.045, TOP, z - 0.025, z + 0.025, { shadow: false });
    for (let x = x0 + 0.6; x < x1; x += 1.4) {
      cyl(I, M.black, 0.045, 0.14, x, TOP - 0.2, z, 10);
      cyl(I, M.lens, 0.036, 0.008, x, TOP - 0.208, z, 10);
    }
  }
  box(I, M.black, -9.0, -8.95, TOP - 0.045, TOP, -30.6, -27.3, { shadow: false });

  S.flush(shell, null, raycast, true);
  I.flush(inside, MAIN_ONLY_LAYER, raycast, false);
  return { shell, inside, colliders, raycastTargets: raycast, doors };
}

type Mats = ReturnType<typeof makeMaterials>;

/** Бежевый диван: сиденье 0,45 и спинка-подушка у стены; back — сторона, куда смотрит сидящий. */
function sofa(b: Batch, M: Mats, colliders: AABB[], x0: number, x1: number, z0: number, z1: number, face: 'n' | 's' | 'e' | 'w'): void {
  const add = (xa: number, xb: number, ya: number, yb: number, za: number, zb: number) => {
    const g = new THREE.BoxGeometry(xb - xa, yb - ya, zb - za);
    g.translate((xa + xb) / 2, (ya + yb) / 2, (za + zb) / 2);
    b.add(M.upholstery, g, true, false);
  };
  add(x0, x1, F, F + 0.45, z0, z1);
  const t = 0.14;
  if (face === 'e') add(x0, x0 + t, F + 0.45, F + 0.92, z0, z1);
  if (face === 'w') add(x1 - t, x1, F + 0.45, F + 0.92, z0, z1);
  if (face === 's') add(x0, x1, F + 0.45, F + 0.92, z0, z0 + t);
  if (face === 'n') add(x0, x1, F + 0.45, F + 0.92, z1 - t, z1);
  colliders.push({ minX: x0, maxX: x1, minY: F, maxY: F + 0.45, minZ: z0, maxZ: z1 });
}

/** Белый стеллаж с подсвеченными полками и товаром; face — куда смотрит лицевая сторона. */
function shelving(b: Batch, M: Mats, colliders: AABB[], x0: number, x1: number, z0: number, z1: number, h: number, face: 'w' | 'e'): void {
  const add = (mat: THREE.Material, xa: number, xb: number, ya: number, yb: number, za: number, zb: number) => {
    const g = new THREE.BoxGeometry(xb - xa, yb - ya, zb - za);
    g.translate((xa + xb) / 2, (ya + yb) / 2, (za + zb) / 2);
    b.add(mat, g, mat === M.white, false);
  };
  const back = face === 'w' ? [x1 - 0.06, x1] : [x0, x0 + 0.06];
  const front = face === 'w' ? x0 : x1;
  add(M.backlit, back[0], back[1], F, F + h, z0, z1);               // задняя стенка с подсветкой
  add(M.white, x0, x1, F, F + 0.12, z0, z1);                        // цоколь
  add(M.white, x0, x1, F + h - 0.06, F + h, z0, z1);                // верх
  add(M.white, x0, x1, F, F + h, z0, z0 + 0.06);                    // бока
  add(M.white, x0, x1, F, F + h, z1 - 0.06, z1);
  const n = Math.max(2, Math.round((z1 - z0) / 0.85));
  for (let k = 1; k < n; k++) {
    const z = z0 + ((z1 - z0) * k) / n;
    add(M.white, x0, x1, F, F + h, z - 0.025, z + 0.025);          // вертикальные стойки
  }
  const sign = face === 'w' ? 1 : -1;
  const bay = (z1-z0)/n, x = front+sign*.195;
  const cylinder = (mat: THREE.Material, z: number, y: number, top: number, base: number, height: number) => {
    b.add(mat,new THREE.CylinderGeometry(top,base,height,14).translate(x,y+height/2,z),false,false);
  };
  for(let k=0;k<n;k++) {
    const zc = z0+(k+.5)*bay, half = bay/2-.035;
    const hanging = h>2.4 && k!==1;
    const levels = hanging ? [.12] : [.12,.59,1.04,1.49,1.94,...(h>2.4?[2.32]:[])];
    // Warm strips are recessed below the shelf in front of a ribbed back.
    for(let i=0;i<levels.length;i++) {
      const y = F+levels[i], top = F+(levels[i+1] ?? h-.06);
      if(i) add(M.white,x0,x1,y-.022,y,zc-half,zc+half);
      add(M.glow,x-.016,x+.016,top-.036,top-.022,zc-half+.01,zc+half-.01);
      if(hanging) {
        const railY = F+2.08;
        b.add(M.steel,new THREE.CylinderGeometry(.013,.013,bay,8).rotateX(Math.PI/2).translate(x,railY,zc),false,false);
        for(let j=0;j<4;j++) {
          const cx = x + sign*(.09-j*.064);
          const mat = j===3 ? M.prodBlack : j===2 ? M.prodWhite : M.prodBlack;
          b.add(M.steel,new THREE.TorusGeometry(.042,.005,4,12).rotateY(Math.PI/2)
            .translate(cx,railY-.026,zc),false,false);
          const neck=railY-.085;
          add(mat,cx-.026,cx+.026,neck-.87,neck,zc-.197,zc+.197);
          for(const side of [-1,1]) {
            b.add(mat,new THREE.BoxGeometry(.053,.28,.144).rotateX(-side*.48)
              .translate(cx,neck-.16,zc+side*.224),false,false);
          }
          add(M.white,cx-.028,cx+.028,neck-.165,neck-.143,zc+.096,zc+.14);
        }
        continue;
      }
      const type = (i+k*2)%4;
      if(type===0) {
        for(const z of [zc-.157,zc+.157]) for(let j=0;j<3;j++) {
          const mat = [M.prodWhite,M.prodOrange,M.prodBlack][(k+j)%3];
          const roll = new THREE.CylinderGeometry(.042,.042,.25,10).rotateX(Math.PI/2);
          b.add(mat,roll.translate(x-.091*sign,y+.042+j*.084,z),false,false);
          add(mat,x-.092,x+.092,y+j*.084,y+(j+1)*.084,z-.125,z+.125);
        }
      } else if(type===1 && top-y>.32) {
        for(const z of [zc-.165,zc+.165]) {
          cylinder(M.prodBlack,z,y,.06,.134,.21);
          cylinder(M.prodBlack,z,y,.143,.155,.037);
          cylinder(M.prodBlack,z,y+.207,.016,.018,.03);
          add(M.prodOrange,x-sign*.117-.009,x-sign*.117+.009,y+.067,y+.094,z-.018,z+.018);
        }
      } else {
        for(let j=-2;j<=2;j++) {
          const z=zc+j*.123, mat=[M.prodWhite,M.prodOrange,M.prodBlack][(j+2+k)%3];
          const height=Math.min(top-y-.085,.132+.043*((i+j+3)%3));
          cylinder(mat,z,y,.041,.046,height);
          cylinder(M.prodWhite,z,y+height*.31,.047,.047,height*.35);
          cylinder(M.prodBlack,z,y+height,.027,.027,.026);
        }
      }
    }
  }
  colliders.push({ minX: x0, maxX: x1, minY: F, maxY: F + h, minZ: z0, maxZ: z1 });
}

// ================= материалы и рисованные текстуры =================

function makeMaterials(surf: Surfaces) {
  const std = (color: number, roughness = 0.8, extra: THREE.MeshStandardMaterialParameters = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness, ...extra });
  const screen = (tex: THREE.Texture, k = 1.05) =>
    new THREE.MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: k, roughness: 0.35 });
  return {
    shell: std(0x2a2e35, 0.85),
    plinth: surf.material('tiles', 0x7c8087),
    roof: std(0x1a1c1f, 0.9),
    snow: surf.material('snow'),
    glass: surf.clearGlass(),
    frame: surf.frameMetal(),
    steel: surf.steel(),
    // внутри солнце не светит (кровля в тени), а небесная заливка холодная — тёплую
    // «подсветку от светильников» даёт слабая собственная яркость материалов (дешевле ламп)
    floor: new THREE.MeshStandardMaterial({ map: floorTexture(), roughness: 0.3, emissive: 0x2a2016 }),
    oak: new THREE.MeshStandardMaterial({ map: oakTexture(), roughness: 0.72, emissive: 0x1e1209 }),
    wall: std(0x2c3037, 0.85),
    wallLight: std(0xcfcbc3, 0.85, { emissive: 0x1c1812 }),
    ceiling: std(0x15171b, 0.95),
    white: std(0xeceae4, 0.5, { emissive: 0x24201a }),
    backlit: (() => {
      const [c,g]=canvas(512,512);
      for(let x=0;x<512;x++) {
        const l=.93+.07*Math.sin(Math.PI*x/4);
        g.fillStyle='rgb('+[253,208,156].map(v=>Math.round(v*l)).join(',')+')';
        g.fillRect(x,0,1,512);
      }
      const t=tex(c);
      return std(0xfff6e5,.68,{map:t,emissiveMap:t,emissive:0xffe7be,emissiveIntensity:.75});
    })(),
    stone: std(0x8d8a85, 0.6, { emissive: 0x14110d }),
    upholstery: std(0xd8c9ad, 0.95, { emissive: 0x2e2418 }),
    coat: std(0x23272d, 0.9),
    coat2: std(0x4c4036, 0.9),
    black: std(0x111317, 0.6),
    glow: std(0xffe4bd, 0.6, { emissive: 0xffbe74, emissiveIntensity: 1.7 }),
    lens: std(0xfff5e6, 0.5, { emissive: 0xfff0d8, emissiveIntensity: 2.2 }),
    red: std(0xb31d2a, 0.75, { side: THREE.DoubleSide }),
    // бумажные зонтики подсвечены трековыми лампами — светятся мягко белым, как на фото
    paper: (() => {
      const t = parasolTexture();
      return new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: 0.55, roughness: 0.9, side: THREE.DoubleSide });
    })(),
    belt: std(0x1d3f7c, 0.7),
    lockers: new THREE.MeshStandardMaterial({ map: lockerTexture(), roughness: 0.5, metalness: 0.2 }),
    bin: std(0x5b6774, 0.5, { metalness: 0.3 }),
    rubber: std(0x1f2225, 0.95),
    prodBlack: std(0x1b1d21, 0.7),
    prodWhite: std(0xf2f0ea, 0.6),
    prodOrange: std(0xd66a2b, 0.6),
    price: screen(priceTexture()),
    kiosk: screen(kioskTexture(), 0.95),
    coffee: screen(coffeeTexture(), 0.9),
    cashSign: screen(cashSignTexture(), 0.6),
    cloak: new THREE.MeshStandardMaterial({ map: cloakSignTexture(), roughness: 0.6 }),
    plan: new THREE.MeshStandardMaterial({ map: planTexture(), roughness: 0.7 }),
  };
}

export function canvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')!];
}

export function tex(c: HTMLCanvasElement, repeat = false): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

export function rng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** Светлый керамогранит 60×120 см (тайл текстуры — 1,2 × 1,2 м, ряды со смещением). */
export function floorTexture(): THREE.CanvasTexture {
  const S = 512;
  const [c, g] = canvas(S, S);
  const r = rng(3);
  g.fillStyle = '#d7d2c9';
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 1400; i++) {
    g.fillStyle = r() < 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(120,110,95,0.04)';
    g.beginPath();
    g.ellipse(r() * S, r() * S, 4 + r() * 22, 3 + r() * 14, r() * Math.PI, 0, Math.PI * 2);
    g.fill();
  }
  g.fillStyle = '#b5aea3';
  g.fillRect(0, 0, 2, S);
  g.fillRect(S / 2 - 1, 0, 2, S);
  g.fillRect(0, 0, S / 2, 2);
  g.fillRect(S / 2, S / 2 - 1, S / 2, 2);
  return tex(c, true);
}

/** Светлый дуб: вертикальные доски по 0,3 м с волокнами (тайл 1,2 × 1,2 м). */
export function oakTexture(): THREE.CanvasTexture {
  const S = 512;
  const [c, g] = canvas(S, S);
  const r = rng(17);
  const tones = ['#c09264', '#b5895b', '#c79b6c', '#b98d60'];
  const bw = S / 4;
  for (let k = 0; k < 4; k++) {
    g.fillStyle = tones[k];
    g.fillRect(k * bw, 0, bw, S);
    for (let i = 0; i < 46; i++) {
      const x = k * bw + r() * bw;
      g.strokeStyle = r() < 0.6 ? `rgba(110,70,35,${0.08 + r() * 0.12})` : `rgba(255,235,200,${0.06 + r() * 0.08})`;
      g.lineWidth = 0.6 + r() * 1.6;
      g.beginPath();
      g.moveTo(x, 0);
      for (let y = 0; y <= S; y += 32) g.lineTo(x + Math.sin(y * 0.02 + i) * 2.5 + (r() - 0.5) * 1.2, y);
      g.stroke();
    }
    g.fillStyle = 'rgba(70,45,25,0.55)';
    g.fillRect(k * bw, 0, 2, S);
  }
  return tex(c, true);
}

/** Шкафчики: сине-серые дверцы 0,5 × 0,5 м с замками и номерками (тайл 2 × 2 м). */
function lockerTexture(): THREE.CanvasTexture {
  const S = 512;
  const [c, g] = canvas(S, S);
  const d = S / 4;
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      const x = i * d;
      const y = j * d;
      g.fillStyle = '#3f5d7c';
      g.fillRect(x, y, d, d);
      g.fillStyle = '#56779a';
      g.fillRect(x + 4, y + 4, d - 8, 6);
      g.strokeStyle = '#263a52';
      g.lineWidth = 4;
      g.strokeRect(x + 2, y + 2, d - 4, d - 4);
      g.fillStyle = '#c9d2dc';
      g.fillRect(x + d / 2 - 14, y + 18, 28, 12);
      g.fillStyle = '#1b2633';
      g.beginPath();
      g.arc(x + d - 22, y + d / 2, 6, 0, Math.PI * 2);
      g.fill();
    }
  }
  return tex(c, true);
}

/** Бумажный зонтик: молочная бумага с рёбрами спиц. */
function parasolTexture(): THREE.CanvasTexture {
  const [c, g] = canvas(256, 64);
  const grad = g.createLinearGradient(0, 0, 0, 64);
  grad.addColorStop(0, '#f6f2ea');
  grad.addColorStop(1, '#e8e1d3');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 64);
  for(let i=0;i<256;i++) {
    g.fillStyle='rgba(104,75,47,'+(.15+.13*Math.cos(i*48*2*Math.PI/256))+')';
    g.fillRect(i,0,1,64);
  }
  g.fillStyle='#beac97';
  for(let i=0;i<24;i++) g.fillRect(i*256/24,0,.7,64);
  return tex(c);
}

/** Экран тарифов: тёмно-синий, заголовок и строки (без выдуманных цен). */
function priceTexture(): THREE.CanvasTexture {
  const [c, g] = canvas(512, 300);
  const grad = g.createLinearGradient(0, 0, 0, 300);
  grad.addColorStop(0, '#16345a');
  grad.addColorStop(1, '#0d2440');
  g.fillStyle = grad;
  g.fillRect(0, 0, 512, 300);
  g.fillStyle = '#ffffff';
  g.font = 'bold 40px Arial';
  g.fillText('ТАРИФЫ', 28, 58);
  g.fillStyle = '#e0484f';
  g.fillRect(28, 72, 120, 5);
  for (let i = 0; i < 6; i++) {
    const y = 104 + i * 31;
    g.fillStyle = 'rgba(220,232,245,0.85)';
    g.fillRect(28, y, 220 + ((i * 53) % 90), 12);
    g.fillStyle = 'rgba(255,214,120,0.9)';
    g.fillRect(400, y, 70, 12);
  }
  return tex(c);
}

/** Экран киоска: белый, знак-лепестки и «Баден Баден Уктус», кнопка «Начать». */
export function kioskTexture(): THREE.CanvasTexture {
  const [c, g] = canvas(256, 440);
  g.fillStyle = '#f7f8fa';
  g.fillRect(0, 0, 256, 440);
  g.fillStyle = '#2b6aa3';
  for (const a of [-0.55, 0, 0.55]) {
    g.save();
    g.translate(128, 150);
    g.rotate(a);
    g.beginPath();
    g.ellipse(0, -38, 13, 38, 0, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }
  g.fillStyle = '#1f4f7a';
  g.font = '24px Arial';
  g.textAlign = 'center';
  g.fillText('Баден Баден', 128, 228);
  g.fillText('Уктус', 128, 258);
  g.fillStyle = '#2b6aa3';
  g.fillRect(48, 360, 160, 40);
  g.fillStyle = '#ffffff';
  g.font = 'bold 18px Arial';
  g.fillText('НАЧАТЬ', 128, 387);
  return tex(c);
}

/** Табличка кофейного автомата. */
function coffeeTexture(): THREE.CanvasTexture {
  const [c, g] = canvas(256, 512);
  g.fillStyle = '#1b1c20';
  g.fillRect(0, 0, 256, 512);
  g.fillStyle = '#f4f4f4';
  g.font = 'bold 66px Arial';
  g.fillText('КОФЕ', 24, 100);
  g.font = '30px Arial';
  g.fillText('с собой', 30, 145);
  for (const [x, y] of [[50, 220], [140, 260]]) {
    g.fillStyle = '#f2f2f2';
    g.fillRect(x, y, 62, 92);
    g.fillStyle = '#d23a3a';
    g.fillRect(x, y + 28, 62, 22);
  }
  g.fillStyle = '#2a2c31';
  g.fillRect(24, 400, 208, 86);
  return tex(c);
}

/** Табличка «Гардероб · Cloakroom». */
function cloakSignTexture(): THREE.CanvasTexture {
  const [c, g] = canvas(512, 64);
  g.fillStyle = '#2a2522';
  g.fillRect(0, 0, 512, 64);
  g.fillStyle = '#f3efe8';
  g.font = '34px Arial';
  g.textAlign = 'center';
  g.fillText('Гардероб   Cloakroom', 256, 44);
  return tex(c);
}

/** План эвакуации в жёлтой рамке. */
function planTexture(): THREE.CanvasTexture {
  const [c, g] = canvas(256, 192);
  g.fillStyle = '#f2c230';
  g.fillRect(0, 0, 256, 192);
  g.fillStyle = '#fbfaf5';
  g.fillRect(12, 12, 232, 168);
  g.strokeStyle = '#7d7d7d';
  g.lineWidth = 3;
  g.strokeRect(36, 40, 150, 110);
  g.beginPath();
  g.moveTo(110, 40);
  g.lineTo(110, 150);
  g.moveTo(36, 95);
  g.lineTo(186, 95);
  g.stroke();
  g.fillStyle = '#3aa655';
  g.fillRect(186, 110, 30, 16);
  g.fillStyle = '#d23a3a';
  g.beginPath();
  g.arc(70, 120, 6, 0, Math.PI * 2);
  g.fill();
  return tex(c);
}

/** «Касса не работает» — синяя табличка на стойке (как на фото зоны 3). */
function cashSignTexture(): THREE.CanvasTexture {
  const [c, g] = canvas(256, 192);
  g.fillStyle = '#2f5d9a';
  g.fillRect(0, 0, 256, 192);
  g.fillStyle = '#ffffff';
  g.font = 'bold 30px Arial';
  g.textAlign = 'center';
  g.fillText('КАССА', 128, 78);
  g.fillText('НЕ РАБОТАЕТ', 128, 118);
  return tex(c);
}
