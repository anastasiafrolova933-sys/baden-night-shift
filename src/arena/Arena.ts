import * as THREE from 'three';
import type { Game } from '../core/Game';
import type { CharacterAsset } from '../core/ModelLoader';
import { PlayerController } from '../player/PlayerController';
import { Field, colors, names, type Actor, type Frame } from './Field';
import map from './map.json';

import { RoomLink } from './RoomLink';

const el = (s: string) => document.getElementById(s)!;
const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const codePattern = /^[A-HJ-NP-Z2-9]{6}$/;
const messages: Record<string, string> = {
  missing: 'Комната не найдена. Проверьте код или создайте новую.',
  busy: 'Код уже занят. Создайте комнату ещё раз.',
  full: 'Все четыре места заняты.',
  over: 'Этот матч уже завершён.',
  expired: 'Время ожидания истекло. Войдите по коду снова или создайте новую комнату.',
  stale: 'Это подключение уже заменено. Попробуйте войти снова.',
  invalid: 'Обновите страницу. Версия игры не совпадает с версией сервера.',
};
import type { CarState } from '../systems/Vehicle';
type World = { car?:CarState; buildings?: number[]; panes: number[]; doors: [string, boolean][]; crates: number[] };
export type Update = Partial<World & Frame> & {
  position?: [number, number, number];
  hello?: number;
  err?: string;
  warp?: [number, number, number];
  hit?: [number, number, number];
  pane?: number;
  door?: [string, boolean];
  pulse?: [number, number, number, number, number];
  flight?: [number, number, number, number, number, number, number, number];
  landed?: number;
  crate?: [number, number];
};

class Rival {
  model: PlayerController;
  badge = new THREE.Mesh(new THREE.OctahedronGeometry(0.15), new THREE.MeshBasicMaterial());
  body = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.37, 1, 4, 8),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  private target = new THREE.Vector3();
  private life = -1;
  constructor(g: Game, id: number, asset?: CharacterAsset) {
    this.model = new PlayerController(g.input, g.camera, g.level, true);
    if (asset) this.model.attachModel(asset);
    this.body.userData.rival = id;
    this.badge.material.color.set(colors[id]);
    g.scene.add(this.model.mesh, this.badge, this.body);
  }
  hide() {
    this.model.mesh.visible = this.badge.visible = this.body.visible = false;
    this.life = -1;
  }
  update(dt: number, p: Actor) {
    const m = this.model;
    this.target.set(p.x, p.y, p.z);
    if (p.life !== this.life) {
      this.life = p.life;
      m.reset();
      m.position.copy(this.target);
      m.mesh.position.copy(m.position);
    }
    m.mesh.visible = true;
    this.badge.visible = this.body.visible = !!p.hp;
    if (!p.hp) {
      m.updateDeath(dt);
      return;
    }
    const moving = m.position.distanceToSquared(this.target) > 0.015;
    m.position.lerp(this.target, 1 - Math.exp(-18 * dt));
    m.mesh.rotation.y = p.yaw;
    m.remotePose(dt, moving);
    this.body.position.copy(m.position);
    this.body.position.y += 0.88;
    this.badge.position.copy(m.position);
    this.badge.position.y += 2.18;
    this.badge.scale.setScalar(p.safe ? 1.55 : 1);
    this.badge.rotation.y += dt * 2;
  }
}

export class Arena {
  active = false;
  done = false;
  private life = 0;
  private asset?: CharacterAsset;
  private id = -1;
  private code = '';
  private link?: RoomLink;
  private frame: Frame | null = null;
  private rivals = new Map<number, Rival>();
  private field: Field;
  private lobby = el('lobby') as HTMLDialogElement;
  private input = el('room-code') as HTMLInputElement;
  private status = el('lobby-status');
  private world: World = { panes: [], doors: [], crates: [] };
  get down() {
    return this.active && (!this.life || !this.link?.connected || this.done || this.g.player.health.isDead);
  }

  constructor(private g: Game) {
    this.field = new Field(g);
    g.weapon.onTag = (tag) => this.send({ tag });
    g.demolition.onLaunch = (id, x, y, z) => {
      if (!this.active) return false;
      this.send({ rpg: true, pulse: [id, x, y, z] });
      return true;
    };
    g.vehicle.onRide=(ride)=>this.send({ride});
    g.weapon.onCar=()=>this.active ? this.send({dent:true}) : g.vehicle.damage(Math.max(0,g.level.car.hp-1));
    g.weapon.onCrate = (crate) => (this.active ? this.send({ crate }) : g.cover.hit(crate));
    g.glass.onBreak = (pane) => this.send({ pane });
    g.level.doors.onChange = (door, open) => this.send({ door, open });
    el('online').onclick = () => this.lobby.showModal();
    el('room-create').onclick = () => {
      const code = Array.from(crypto.getRandomValues(new Uint8Array(6)), (v) => alphabet[v % 32]).join('');
      this.connect(code, true);
    };
    el('room-join').onclick = () => this.connect(this.input.value.trim().toUpperCase(), false);
    this.input.onkeydown = (e) => {
      if (e.key === 'Enter') el('room-join').click();
    };
    el('room-back').onclick = () => this.lobby.close();
    el('room-play').onclick = () => this.play();
    this.lobby.addEventListener('close', () => {
      if (!this.active) this.disconnect();
    });
    for (const btn of document.querySelectorAll<HTMLButtonElement>('.share'))
      btn.onclick = async (e) => {
        e.stopPropagation();
        const url = new URL(location.pathname, location.origin);
        url.searchParams.set('room', this.code);
        try {
          await navigator.clipboard.writeText(url.href);
          btn.textContent = 'Ссылка скопирована';
          setTimeout(() => (btn.textContent = 'Копировать ссылку'), 2300);
        } catch {
          window.prompt('Скопируйте ссылку', url.href);
        }
      };
    window.addEventListener('pagehide', () => this.disconnect());
    const code = new URLSearchParams(location.search).get('room')?.toUpperCase();
    if (code && codePattern.test(code)) {
      this.input.value = code;
      this.lobby.showModal();
    }
  }

  private sentCrush=0;
  crushed(id:number) {
    if(!this.down && this.sentCrush!==this.life) {
      this.sentCrush=this.life;
      this.send({crushed:id});
    }
  }
  private send(m: Record<string, unknown>) {
    this.link?.send({ ...m, life: this.life });
  }
  private pending(status: string) {
    for (const id of ['room-create', 'room-join', 'room-play', 'room-route']) {
      (el(id) as HTMLButtonElement).disabled = !!status;
    }
    const indicator = el('room-notice');
    indicator.hidden = !this.active || !status;
    indicator.textContent = status;
    this.status.textContent = status;
  }
  private disconnect() {
    this.link?.close();
    this.link = undefined;
    el('room-actions').hidden = false;
    el('room-ready').hidden = true;
    this.pending('');
  }
  private connect(code: string, create: boolean) {
    if (!codePattern.test(code)) {
      this.status.textContent = 'Введите шесть символов кода латиницей и цифрами.';
      return;
    }
    this.disconnect();
    this.code = code;
    this.g.sound.ensure();
    this.link = new RoomLink({
      code,
      create,
      route: Number((el('room-route') as HTMLSelectElement).value),
      progress: (message) => this.pending(message),
      fail: (msg) => this.lost(msg),
      packet: (m) => this.receive(m),
      position: () => {
        const p = this.g.player.position;
        return { life: this.life, driving:this.g.vehicle.driving, pos: [p.x, p.y, p.z, this.g.vehicle.driving ? this.g.level.car.group.rotation.y : this.g.camera.yaw].map((v) => +v.toFixed(3)) };
      },
    });
    this.link.start();
  }
  private lost(reason: string) {
    this.disconnect();
    if (this.active) this.finish('Связь прервана', reason);
    else this.status.textContent = reason;
  }
  private play() {
    if (!this.link?.connected) return;
    this.active = true;
    this.lobby.close();
    document.body.classList.add('online');
    this.g.sound.ensure();
    this.g.player.online = true;
    this.g.startGame();
    this.syncWorld();
    this.send({ ready: true });
  }
  private syncWorld() {
    if(this.world.car) this.g.vehicle.sync(this.world.car,this.id,true);
    this.world.crates.forEach((v, i) => this.g.cover.hit(i, v, true));
    this.world.panes.forEach((v) => this.g.glass.sync(v));
    this.world.doors.forEach(([key, open]) => this.g.level.doors.sync(key, open));
    this.g.demolition.cancelFlights();
    this.world.buildings?.forEach((hp, id) => this.g.demolition.apply(id, hp));
  }
  private receive(m: Update) {
    if (m.err) {
      this.lost(messages[m.err] ?? 'Ошибка подключения');
      return;
    }
    if (m.hello !== undefined) {
      this.id = m.hello;
      this.world = m as World;
      el('room-actions').hidden = true;
      el('room-ready').hidden = false;
      el('invite').textContent = this.code;
      el('pause-code').textContent = 'Комната ' + this.code + '   ·   Игра продолжается';
      this.status.textContent = 'Ваш цвет — «' + names[this.id] + '» · ' + this.link?.channel;
      if (this.active) {
        this.syncWorld();
        if (m.position) this.g.player.position.set(...m.position);
        this.g.input.fireHeld = this.g.input.aimHeld = false;
      }
    }
    if(m.car && m.hello===undefined) {
      if(this.active) this.g.vehicle.sync(m.car,this.id);
      else this.world.car=m.car;
    }
    if (m.pane !== undefined) {
      if (this.active) this.g.glass.sync(m.pane);
      else this.world.panes.push(m.pane);
    }
    if (this.active && m.flight) this.g.demolition.launch(...m.flight);
    if (m.landed !== undefined) this.g.demolition.land(m.landed);
    if (m.pulse) {
      if (this.active) this.g.demolition.apply(...m.pulse);
      else if (this.world.buildings) this.world.buildings[m.pulse[0]] = m.pulse[1];
    }
    if (m.crate) {
      if (this.active) this.g.cover.hit(...m.crate);
      else this.world.crates[m.crate[0]] = m.crate[1];
    }
    if (m.door) {
      if (this.active) this.g.level.doors.sync(...m.door);
      else this.world.doors.push(m.door);
    }
    if (!this.active || this.done) return;
    const g = this.g;
    if (m.warp) {
      g.player.position.set(...m.warp);
      if(g.vehicle.driving) g.level.car.move(m.warp[0],m.warp[2],g.level.car.group.rotation.y);
    }
    if (m.hit) {
      const [from, to, hp] = m.hit;
      if (from === this.id) {
        g.sound.impact('metal', 0.45);
        el('confirm-hit').animate(
          [
            { opacity: 1, transform: 'scale(1.3)' },
            { opacity: 0, transform: 'scale(.7)' },
          ],
          240
        );
        if (!hp) g.hud.showBanner('+3', 'Соперник вне игры на 4 с');
      }
      if (to === this.id) {
        g.hud.flash();
        g.sound.impact('stone', 0.7);
      }
      const rival = this.rivals.get(from);
      const target = to === this.id ? g.player : this.rivals.get(to)?.model;
      if (rival && target)
        g.effects.tracer(
          rival.model.position.clone().add(new THREE.Vector3(0, 1.3, 0)),
          target.position.clone().add(new THREE.Vector3(0, 1, 0))
        );
    }
    if (!m.players) return;
    const me = m.players.find((p) => p.id === this.id);
    if (!me) return;
    this.frame = m as Frame;
    if (this.life !== me.life) {
      this.life = me.life;
      g.player.reset();
      g.weapon.reset();
      g.player.position.set(me.x, me.y, me.z);
      g.player.mesh.position.copy(g.player.position);
      const [x, z] = map.zones[m.zone!] as number[];
      g.camera.yaw = Math.atan2(me.x - x, me.z - z);
      g.input.fireHeld = g.input.aimHeld = false;
    }
    g.player.health.current = me.hp;
    g.shift.set((Math.max(0, m.time!) * 8) / map.round);
    if (m.time! >= map.round) {
      const best = Math.max(...m.players.map((p) => p.score));
      const leaders = m.players.filter((p) => p.score === best);
      const title =
        leaders.length > 1
          ? 'Ничья'
          : leaders[0].id === this.id
            ? 'Победа'
            : 'Победитель · ' + names[leaders[0].id];
      this.finish(
        title,
        m.players
          .sort((a, b) => b.score - a.score)
          .map((p) => names[p.id] + (p.id === this.id ? ' (вы)' : '') + '   ' + p.score)
          .join('\n')
      );
    }
  }
  private finish(title: string, details: string) {
    this.done = true;
    this.g.demolition.cancelFlights();
    this.disconnect();
    this.g.weaponMenu.close(false);
    if (document.pointerLockElement) document.exitPointerLock();
    el('final-title').textContent = title;
    el('final-score').textContent = details;
    (el('final') as HTMLDialogElement).showModal();
    el('final').oncancel = (e) => e.preventDefault();
  }
  setHero(asset: CharacterAsset) {
    this.asset = asset;
    for (const r of this.rivals.values()) r.model.attachModel(asset);
  }
  reset() {
    this.sentCrush=0;
    this.field.reset();
  }
  update(dt: number, t: number, live: boolean) {
    this.field.update(
      dt,
      t,
      live && (!this.active || !!this.frame) && !this.done,
      this.frame,
      this.id,
      this.code
    );
    if (!this.frame || this.done) return;
    for (const p of this.frame.players) {
      if (p.id === this.id) continue;
      let r = this.rivals.get(p.id);
      if (!r) {
        r = new Rival(this.g, p.id, this.asset);
        this.g.weapon.rivals.push(r.body);
        this.rivals.set(p.id, r);
      }
      r.update(dt, p);
      if(p.id===this.g.level.car.driver) r.model.mesh.visible=false;
    }
    for (const [id, r] of this.rivals) if (!this.frame.players.some((p) => p.id === id)) r.hide();
  }
}
