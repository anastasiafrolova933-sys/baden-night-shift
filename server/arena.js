import map from '../src/arena/map.json';

const origins = new Set([
  'https://anastasiafrolova933-sys.github.io',
  'http://127.0.0.1:5179',
  'http://localhost:5179',
  'http://127.0.0.1:5173',
  'http://localhost:5173',
]);
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === '/health') return Response.json({ game: 'baden', protocol: 1 });
    if (
      req.headers.get('Upgrade')?.toLowerCase() !== 'websocket' ||
      !origins.has(req.headers.get('Origin')) ||
      !/^\/v1\/[A-HJ-NP-Z2-9]{6}$/.test(url.pathname)
    )
      return new Response('Forbidden', { status: 403 });
    const id = env.ROOMS.idFromName(url.pathname);
    return env.ROOMS.get(id).fetch(req);
  },
};

const packet = (ws, data) => {
  try {
    ws.send(JSON.stringify(data));
  } catch {}
};
const inZone = (p, zone) => Math.hypot(p.x - zone[0], p.z - zone[1]) <= map.radius && Math.abs(p.y) < 2;
const close = (ws) => {
  try {
    ws.close(1000, 'end');
  } catch {}
};

// One short-lived object per room. No accounts, chat, logs of matches or persistent storage.
export class MatchRoom {
  players = new Map();
  fetch(req) {
    const now = Date.now();
    const create = new URL(req.url).searchParams.has('create');
    const n = this.players.size;
    const err =
      n === 4
        ? 'full'
        : !create && !n
          ? 'missing'
          : create && n
            ? 'busy'
            : n && this.elapsed >= map.round
              ? 'over'
              : null;
    const pair = new WebSocketPair();
    const [client, ws] = Object.values(pair);
    ws.accept();
    const response = new Response(null, { status: 101, webSocket: client });
    if (err) {
      packet(ws, { err });
      close(ws);
      return response;
    }
    if (!n) {
      this.last = this.born = now;
      this.elapsed = -5;
      this.panes = new Set();
      this.doors = new Map();
      this.crates = map.crates.map(() => map.durability);
      this.timer = setInterval(() => this.tick(), 100);
    }
    const ids = new Set([...this.players.values()].map((p) => p.id));
    const id = [0, 1, 2, 3].find((i) => !ids.has(i));
    const p = { id, score: 0, hp: 100, life: 0, credit: 0, budget: 60, seen: now, lastTag: 0, lastCrate: 0 };
    this.spawn(p, now);
    this.players.set(ws, p);
    ws.addEventListener('message', (ev) => this.receive(ws, p, ev.data));
    ws.addEventListener('close', () => this.leave(ws));
    ws.addEventListener('error', () => this.leave(ws));
    packet(ws, { hello: id, panes: [...this.panes], doors: [...this.doors], crates: this.crates });
    return response;
  }
  spawn(p, now) {
    const [x, z] = map.spawns[p.id];
    Object.assign(p, {
      x,
      z,
      y: 0,
      yaw: 0,
      hp: 100,
      back: 0,
      protect: now + 2500,
      moved: now,
      life: p.life + 1,
    });
  }
  leave(ws) {
    if (!this.players.delete(ws)) return;
    close(ws);
    if (!this.players.size) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }
  broadcast(data) {
    for (const ws of this.players.keys()) packet(ws, data);
  }
  receive(ws, p, data) {
    if (!this.players.has(ws)) return;
    if (typeof data !== 'string' || data.length > 300 || --p.budget < 0) return this.leave(ws);
    let m;
    try {
      m = JSON.parse(data);
    } catch {
      return;
    }
    if (!m || typeof m !== 'object') return;
    const now = (p.seen = Date.now());
    if (m.ping) {
      packet(ws, { pong: true });
      return;
    }
    if (m.ready && !p.ready) {
      p.ready = true;
      p.protect = now + 2500;
      p.moved = now;
      return;
    }
    if (!p.ready || !p.hp || this.elapsed >= map.round || m.life !== p.life) return;
    if (m.pos) {
      if (!Array.isArray(m.pos) || m.pos.length !== 4 || !m.pos.every(Number.isFinite)) return;
      const [x, y, z, yaw] = m.pos;
      const allowance = Math.min(15, (p.buffer ?? 1.6) + (10 * (now - p.moved)) / 1000);
      const distance = Math.hypot(x - p.x, z - p.z);
      if (x < -33 || x > 69 || z < -59 || z > 33 || y < -12 || y > 18 || distance > allowance) {
        packet(ws, { warp: [p.x, p.y, p.z] });
        return;
      }
      Object.assign(p, {
        x,
        y,
        z,
        yaw: yaw % 6.283185307,
        moved: now,
        buffer: Math.min(1.6, allowance - distance),
      });
    } else if (Number.isInteger(m.tag) && this.elapsed >= 0 && now - p.lastTag >= 240) {
      const t = [...this.players.values()].find((v) => v.id === m.tag);
      if (!t?.ready || t === p || !t.hp || now < t.protect || Math.hypot(t.x - p.x, t.z - p.z) > 110) return;
      p.lastTag = now;
      p.protect = 0;
      t.hp -= 25;
      if (!t.hp) {
        t.back = now + 4000;
        p.score += 3;
      }
      this.broadcast({ hit: [p.id, t.id, t.hp] });
    } else if (Number.isInteger(m.crate) && this.crates[m.crate] > 0 && now - p.lastCrate >= 90) {
      p.lastCrate = now;
      this.broadcast({ crate: [m.crate, --this.crates[m.crate]] });
    } else if (Number.isInteger(m.pane) && m.pane >= 0 && m.pane < 4096 && !this.panes.has(m.pane)) {
      this.panes.add(m.pane);
      this.broadcast({ pane: m.pane });
    } else if (
      typeof m.door === 'string' &&
      m.door.length <= 48 &&
      typeof m.open === 'boolean' &&
      (this.doors.size < 96 || this.doors.has(m.door)) &&
      this.doors.get(m.door) !== m.open
    ) {
      this.doors.set(m.door, m.open);
      this.broadcast({ door: [m.door, m.open] });
    }
  }
  tick() {
    const now = Date.now(),
      dt = Math.min(0.35, (now - this.last) / 1000);
    this.last = now;
    for (const [ws, p] of this.players) {
      if (now - p.seen > 25000 || now - this.born > 900000) {
        this.leave(ws);
        continue;
      }
      p.budget = Math.min(60, p.budget + dt * 35);
      if (!p.hp && now >= p.back) this.spawn(p, now);
    }
    const all = [...this.players.values()].filter((p) => p.ready);
    if (!all.length) return;
    const active = all.length > 1;
    if (active) this.elapsed = Math.min(map.round, this.elapsed + dt);
    const zone =
      Math.floor(Math.max(0, Math.min(map.round - 0.001, this.elapsed)) / map.rotation) % map.zones.length;
    const candidates = all.filter((p) => p.hp && inZone(p, map.zones[zone]));
    const owner = candidates.length === 1 ? candidates[0].id : candidates.length ? -2 : -1;
    if (active && this.elapsed >= 0 && owner >= 0) {
      const p = candidates[0];
      p.credit += dt;
      if (p.credit >= 1) {
        p.credit--;
        p.score++;
      }
    }
    this.broadcast({
      zone,
      owner,
      time: +this.elapsed.toFixed(2),
      players: all.map((p) => ({
        id: p.id,
        x: p.x,
        y: p.y,
        z: p.z,
        yaw: p.yaw,
        score: p.score,
        hp: p.hp,
        life: p.life,
        back: Math.max(0, Math.ceil((p.back - now) / 1000)),
        safe: now < p.protect,
      })),
    });
    if (this.elapsed >= map.round) for (const ws of this.players.keys()) this.leave(ws);
  }
}
