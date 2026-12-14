import * as THREE from 'three';
import type { Game } from '../core/Game';
import map from './map.json';
import { terrainHeight } from '../world/Terrain';
import { WIND, WIND_GLSL } from '../world/Wind';
import { SKY_LIGHT } from '../world/SkyLight';
import { cabins, promenade } from '../world/ResidenceLayout';

function locationName(x: number, z: number, y: number) {
  if (x >= 68 && x <= 80 && z < -17 && z > -53 && y > 2.5) return 'К барнхаусам';
  if (x >= 62.6 && x < 79 && z < -5.8 && z > -17 && y > 2) return 'У входа в аэро-гидро';
  if (x > 86 && z >= -32 && z < 46) {
    for (const c of cabins) if ((x - c.x) ** 2 + (z - c.z) ** 2 < 71) return 'ДК № ' + c.id;
  }
  if (x > 42 && x < 62.3 && z < -45 && z >= -53 && y > 2.5) return 'Над водопадом';
  if (x >= 62.3 && x < 69 && z < -51 && z >= -53 && y > 2.5) return 'К барнхаусам';
  if (z < -53) return z < -68 ? 'Верхние барнхаусы' : 'Барнхаусы';
  if (x >= 95 && x < 137 && z >= -2 && z <= 26 && y > 3) return 'Пляж';
  if (x > 74 && x < 97 && z > 2.4 && z < 29) return 'Аквапарк';
  if (x > 69) return 'Резиденция';
  if (z < -21 && x > 42) return 'Основной бассейн';
  if (x > 51 && z < -5.8 && z > -18 && x < 63 && y > 1) return 'Аэро-гидро';
  if (x > 49 && x < 61 && z > -5.8 && z < 7 && y < 1) return 'Морской бассейн';
  if (x > 58 && y > 2 && z > -6 && z < -1) return 'Выход в РЗ';
  return 'Баден-Баден';
}
import { MAIN_ONLY_LAYER } from '../world/layers';

export const colors = ['#66e6fe', '#ff7a66', '#cf9bff', '#ffdb62'];
export const names = ['Лёд', 'Искра', 'Сирень', 'Янтарь'];
export interface Actor {
  id: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  hp: number;
  score: number;
  life: number;
  back: number;
  safe: boolean;
}
export interface Frame {
  players: Actor[];
  zone: number;
  time: number;
  owner: number;
}
const zones = map.zones as [number, number, string][];
const el = (s: string) => document.getElementById(s)!;
const write = (node: HTMLElement, t: string) => {
  if (node.textContent !== t) node.textContent = t;
};
const clock = (s: number) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');

export class Field {
  private ring = new THREE.Group();
  private beacon = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.27),
    new THREE.MeshBasicMaterial({ color: 0xffc15d })
  );
  private glow = new THREE.MeshBasicMaterial({
    color: 0xffc15d,
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  private dial = (el('radar') as HTMLCanvasElement).getContext('2d')!;
  private floor = document.createElement('canvas');
  private flakes: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private stage = 0;
  private hold = 0;
  private next = 0;
  private lastZone = -1;
  private hud = el('field');
  private message = el('mission');
  private detail = el('mission-info');
  private progress = el('mission-fill');
  private scores = el('results');
  private timers = el('countdown');

  constructor(private g: Game) {
    const rim = new THREE.Mesh(new THREE.RingGeometry(map.radius - 0.115, map.radius, 80), this.glow);
    rim.rotation.x = -Math.PI / 2;
    const aura = new THREE.Mesh(
      new THREE.CylinderGeometry(map.radius, map.radius, 0.33, 80, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xffbc53,
        transparent: true,
        opacity: 0.14,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    aura.position.y = 0.17;
    this.ring.add(rim, aura, this.beacon);
    this.ring.visible = false;
    g.scene.add(this.ring);
    this.refreshMap();
    const geo = new THREE.BufferGeometry();
    const xyz = new Float32Array((g.touchMode ? 560 : 1600) * 3);
    for (let i = 0; i < xyz.length; i++) xyz[i] = Math.random();
    geo.setAttribute('position', new THREE.BufferAttribute(xyz, 3));
    const mat = new THREE.ShaderMaterial({
      uniforms: { ...WIND.uniforms, ...SKY_LIGHT.uniforms, drift: { value: 0 }, opacity: { value: 0 } },
      vertexShader: WIND_GLSL + /* glsl */ `
        uniform float drift;
        varying float alpha;
        void main() {
          float t = uWindTime;
          float phase = position.y * 37. + position.z * 16.;
          float size = .55 + .85 * position.x;
          vec3 tile = vec3(30., 16., 30.);
          vec3 p = position * tile;
          p.y -= t * (.66 + size * .72);
          p.xz += uWindDir * (windTravel(t) * uWindSpeed + drift) * (.8 + .4 * position.z);
          p.xz += vec2(sin(phase + t * 1.53), cos(phase + t * 1.12)) * .39;
          p = mod(p - cameraPosition + tile * .5, tile) - tile * .5;
          vec4 v = viewMatrix * vec4(p + cameraPosition, 1.);
          float glint = .77 + .23 * cos(phase + t * (2. + position.x * 2.));
          float edge = (1. - smoothstep(9., 15., length(p))) * (1. - smoothstep(6., 8., abs(p.y)));
          alpha = edge * smoothstep(.7, 2.6, -v.z) * (.37 + .6 * position.z) * glint;
          gl_Position = projectionMatrix * v;
          gl_PointSize = clamp(19. * size / max(1., -v.z), 1.15, 6.);
        }`,
      fragmentShader: /* glsl */ `
        varying float alpha;
        uniform float opacity, uSkyLight;
        void main() {
          float r = length(gl_PointCoord - .5);
          float soft = 1. - smoothstep(.06, .5, r);
          vec3 sky = mix(vec3(.48,.62,.85), vec3(.96,.98,1.), clamp(uSkyLight, 0., 1.));
          gl_FragColor = vec4(sky, soft * opacity * alpha);
        }`,
      transparent: true,
      depthWrite: false,
    });
    this.flakes = new THREE.Points(geo, mat);
    this.flakes.layers.set(MAIN_ONLY_LAYER);
    this.flakes.frustumCulled = false;
    g.scene.add(this.flakes);
  }

  reset() {
    this.stage = this.hold = this.next = 0;
    this.lastZone = -1;
  }

  private mapVersion = -1;
  private refreshMap() {
    const g = this.g;
    this.mapVersion = g.level.buildings.revision;
    this.floor.width = (map.bounds.west + map.bounds.east) * 5 + 256;
    this.floor.height = (map.bounds.north + map.bounds.south) * 5 + 256;
    const c = this.floor.getContext('2d')!;
    c.setTransform(5, 0, 0, 5, map.bounds.west * 5 + 128, map.bounds.north * 5 + 128);
    c.fillStyle = '#192b38';
    c.beginPath();
    for (const [x, z] of map.fence) c.lineTo(x, z);
    c.closePath();
    c.fill();
    c.fillStyle = '#394754';
    for (const [x, z, w, d] of [
      [-16, -57, 83, 2.4],
      [-16, -75, 83, 2.4],
      [64, -75, 2.5, 20],
      [61, -5.5, 31, 4],
      [63, -16.5, 16, 15],
      [74, -53, 3, 37],
      [65, -55, 12, 3],
      [104, 0, 26, 22],
      [95, 0, 9, 4.5],
      [96, 45, 36, 5.6],
    ])
      c.fillRect(x, z, w, d);
    c.strokeStyle = '#394754';
    c.lineWidth = 2.38;
    c.lineJoin = 'round';
    c.beginPath();
    for (const [x, z] of promenade) c.lineTo(x, z);
    c.stroke();
    c.beginPath();
    c.moveTo(87.5, -4);
    c.lineTo(91.55, 2.1);
    c.lineTo(95, 2.1);
    c.stroke();
    c.fillStyle = '#265773';
    for (const pool of g.level.pools) {
      c.save();
      c.translate(pool.x, pool.z);
      c.rotate(-(pool.rot ?? 0));
      c.fillRect(-pool.w / 2, -pool.d / 2, pool.w, pool.d);
      c.restore();
    }
    c.fillStyle = '#59707c';
    for (const a of g.level.allColliders()) {
      const base = terrainHeight((a.minX + a.maxX) / 2, (a.minZ + a.maxZ) / 2);
      if (a.off || a.maxY < base + 1.4 || a.minY > base + 1.8) continue;
      c.fillRect(a.minX, a.minZ, Math.max(0.32, a.maxX - a.minX), Math.max(0.32, a.maxZ - a.minZ));
    }
  }

  update(dt: number, t: number, live: boolean, frame: Frame | null, id: number, code: string) {
    const g = this.g,
      p = g.player.position,
      u = this.flakes.material.uniforms;
    const storm = 0.5 - 0.5 * Math.cos(g.shift.hours * 2.7);
    // Интегрируем скорость, чтобы при смене погоды снег не прыгал назад.
    u.drift.value += dt * (0.11 + 1.3 * storm) * WIND.gust;
    u.opacity.value = THREE.MathUtils.lerp(
      u.opacity.value,
      g.surface.roofed(p.x, p.z, p.y) ? 0 : 0.68 + 0.32 * storm,
      1 - Math.exp(-5 * dt)
    );
    this.flakes.visible = u.opacity.value > 0.015;
    this.hud.hidden = !live;
    this.ring.visible = false;
    if (!live) return;
    if (this.mapVersion !== g.level.buildings.revision) this.refreshMap();
    if (g.exploring) {
      write(this.message, locationName(p.x, p.z, p.y));
      write(this.detail, g.touchMode ? 'Ⅱ  ·  Сменить место' : 'Esc  ·  Сменить место');
      this.next -= dt;
      if (this.next <= 0) {
        this.next = 0.075;
        this.draw(undefined, null, id);
      }
      return;
    }
    const index = frame?.zone ?? this.stage,
      zone = zones[index];
    let distance = 0;
    if (zone) {
      const [x, z] = zone;
      distance = Math.hypot(p.x - x, p.z - z);
      if (index !== this.lastZone) {
        this.lastZone = index;
        this.ring.position.set(x, g.level.groundHeightAt(x, z, 0) + 0.07, z);
        if (frame && frame.time > 0) g.sound.chime();
      }
      this.ring.visible = true;
      this.beacon.position.y = 2.95 + 0.13 * Math.sin(t * 2.5);
      this.beacon.rotation.y = t * 1.8;
      this.glow.opacity = 0.67 + 0.21 * Math.cos(4 * t);
      const color = frame && frame.owner >= 0 ? colors[frame.owner] : '#ffc15d';
      this.glow.color.set(color);
      this.beacon.material.color.set(color);
      if (!frame) {
        this.hold = THREE.MathUtils.clamp(
          this.hold + dt * (distance <= map.radius && Math.abs(p.y) < 2 ? 1 : -0.65),
          0,
          4
        );
        this.progress.style.width = this.hold * 25 + '%';
        write(this.message, 'Маяк ' + (index + 1) + ' / ' + zones.length + '  ·  ' + zone[2]);
        write(
          this.detail,
          distance > map.radius
            ? 'Войдите в круг   ·   ' + Math.ceil(distance) + ' м'
            : 'Удерживайте круг   ·   ' + Math.ceil(4 - this.hold) + ' с'
        );
        if (this.hold >= 4) {
          this.hold = 0;
          this.stage++;
          const reward = this.stage === zones.length ? 500 : 150;
          g.manager.score += reward;
          g.player.health.heal(25);
          g.sound.pickup();
          g.hud.showBanner(
            this.stage === zones.length ? 'СЕТЬ ЗАПУЩЕНА' : 'МАЯК ВКЛЮЧЁН',
            '+' + reward + ' очков   ·   восстановлено до 25 здоровья'
          );
        }
      }
    } else {
      this.progress.style.width = '100%';
      write(this.message, 'Все маяки включены');
      write(this.detail, 'Доживите до рассвета');
    }
    if (frame) {
      const me = frame.players.find((a) => a.id === id);
      const left = Math.ceil(map.round - Math.max(frame.time, 0));
      const next = map.rotation - (Math.max(frame.time, 0) % map.rotation);
      const waiting = frame.players.length < 2;
      write(
        this.message,
        waiting
          ? 'Ждём соперника  ·  ' + code
          : clock(left) + '   /   ' + zone[2] + '   ·   ' + Math.ceil(distance) + ' м'
      );
      write(
        this.detail,
        waiting
          ? g.touchMode
            ? 'Ⅱ   ·   Ссылка для друга'
            : 'Esc   ·   Ссылка для друга'
          : frame.time < 0
            ? 'Старт через ' + Math.ceil(-frame.time) + ' с'
            : (frame.owner === id
                ? 'Ваша зона  +1/с'
                : frame.owner === -2
                  ? 'Идёт спор'
                  : frame.owner < 0
                    ? 'Захватите зону'
                    : names[frame.owner] + ' держит зону') +
              '  ·  ' +
              Math.ceil(next) +
              ' с'
      );
      this.progress.style.width = (100 * next) / map.rotation + '%';
      write(
        this.timers,
        me?.back
          ? 'Возврат через ' + me.back
          : !waiting && frame.time < 0
            ? String(Math.ceil(-frame.time))
            : ''
      );
      for (let i = 0; i < 4; i++) {
        const a = frame.players.find((v) => v.id === i);
        const row = this.scores.children[i] as HTMLElement;
        row.hidden = !a;
        if (a) {
          row.style.color = colors[i];
          write(row, (i === id ? 'Вы · ' : '') + names[i] + '  ' + a.score);
        }
      }
    }
    this.next -= dt;
    if (this.next <= 0) {
      this.next = 0.075;
      this.draw(zone, frame, id);
    }
  }

  private draw(zone: [number, number, string] | undefined, frame: Frame | null, id: number) {
    const ctx = this.dial,
      p = this.g.player.position;
    ctx.fillStyle = '#0c161e';
    ctx.fillRect(0, 0, 256, 256);
    ctx.drawImage(
      this.floor,
      5 * (map.bounds.west + p.x),
      5 * (map.bounds.north + p.z),
      256,
      256,
      0,
      0,
      256,
      256
    );
    const dot = (x: number, z: number, r: number, color: string, clamp = false) => {
      let a = (x - p.x) * 5,
        b = (z - p.z) * 5;
      const scale = clamp ? Math.max(1, Math.hypot(a, b) / 108) : 1;
      a /= scale;
      b /= scale;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(a + 128, b + 128, r, 0, Math.PI * 2);
      ctx.fill();
    };
    for (const b of this.g.cover.boxes) if (b.hp) dot(b.mesh.position.x, b.mesh.position.z, 3, '#b78558');
    if (zone) {
      dot(zone[0], zone[1], 15, '#ffc34a55', true);
      ctx.strokeStyle = '#ffcb59';
      ctx.lineWidth = 3;
      ctx.stroke();
      dot(zone[0], zone[1], 5, '#ffcb59', true);
    }
    if (frame)
      for (const a of frame.players) {
        if (a.id !== id && a.hp) dot(a.x, a.z, 7, colors[a.id]);
      }
    else for (const z of this.g.manager.zombies) if (!z.isDead) dot(z.position.x, z.position.z, 5, '#ff685b');
    ctx.save();
    ctx.translate(128, 128);
    ctx.rotate(-this.g.camera.yaw);
    ctx.fillStyle = 'white';
    ctx.beginPath();
    ctx.moveTo(0, -15);
    ctx.lineTo(10, 11);
    ctx.lineTo(0, 6);
    ctx.lineTo(-10, 11);
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 17px Arial';
    ctx.fillText('С', 122, 22);
  }
}
