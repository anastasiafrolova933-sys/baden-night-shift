import { buildings, reach, recharge, flightTime } from '../src/world/BuildingList.ts';
import map from '../src/arena/map.json';

const origins = new Set([
  'https://anastasiafrolova933-sys.github.io',
  'http://127.0.0.1:5179',
  'http://localhost:5179',
  'http://127.0.0.1:5173',
  'http://localhost:5173',
]);
const ticket = /^bn2-([0-9a-f]{32})-([1-9]\d{0,6})$/;
const cors = (origin) => ({
  'Access-Control-Allow-Origin': origin,
  'Cache-Control': 'no-store',
  Vary: 'Origin',
});
const json = (origin, data, status = 200) => Response.json(data, { status, headers: cors(origin) });

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const origin = req.headers.get('Origin');
    if (url.pathname === '/health')
      return json(origins.has(origin) ? origin : 'null', { game: 'baden', protocol: 2 });
    const upgrade = req.headers.get('Upgrade')?.toLowerCase() === 'websocket';
    if (
      !origins.has(origin) ||
      !/^\/v1\/[A-HJ-NP-Z2-9]{6}$/.test(url.pathname) ||
      !(upgrade || req.method === 'POST')
    )
      return new Response('Forbidden', { status: 403 });
    try {
      const room = env.ROOMS.get(env.ROOMS.idFromName(url.pathname));
      return await room.fetch(req);
    } catch (e) {
      return json(origin, { err: e.overloaded ? 'overload' : 'unavailable' }, 503);
    }
  },
};

const packet = (peer, data) => {
  if (peer.socket) {
    try {
      peer.socket.send(JSON.stringify(data));
    } catch {}
  } else if (peer.poll) {
    // At most one position snapshot per HTTP response. Other changes are delivered in order.
    if (data.players) peer.frame = data;
    else if (peer.queue.length < 128) peer.queue.push(data);
    else peer.refresh = true;
  }
};
const inZone = (p, zone) => Math.hypot(p.x - zone[0], p.z - zone[1]) <= map.radius && Math.abs(p.y) < 2;
const close = (ws, code = 1000, reason = 'end') => {
  try {
    ws?.close(code, reason);
  } catch {}
};

// A random per-tab ticket can reclaim just its own player, even across different hostnames.
// Old builds use the original WebSocket protocol without a ticket.
export class MatchRoom {
  players = new Map();
  async fetch(req) {
    const url = new URL(req.url);
    const origin = req.headers.get('Origin');
    const http = req.method === 'POST';
    let body;
    if (http) {
      if (
        !Number.isInteger(Number(req.headers.get('Content-Length'))) ||
        Number(req.headers.get('Content-Length')) > 8192
      )
        return json(origin, { err: 'invalid' }, 413);
      try {
        const text = await req.text();
        if (text.length > 8192) throw Error();
        body = JSON.parse(text);
        if (!Array.isArray(body?.input) || body.input.length > 20) throw Error();
      } catch {
        return json(origin, { err: 'invalid' }, 400);
      }
    }
    const protocol = http ? body.protocol : req.headers.get('Sec-WebSocket-Protocol');
    const match = typeof protocol === 'string' && protocol.match(ticket);
    if ((http || protocol) && !match) return json(origin, { err: 'invalid' }, 400);
    const key = match ? match[1] : '',
      attempt = match ? Number(match[2]) : 0;
    let peer = key && [...this.players.keys()].find((v) => v.key === key);
    const now = Date.now();
    const create = url.searchParams.has('create');
    const resume = url.searchParams.has('resume');
    const opening = !http || body.open === true;
    const n = this.players.size;
    const err = peer
      ? (opening ? attempt <= peer.attempt : attempt !== peer.attempt || !peer.poll)
        ? 'stale'
        : null
      : !opening || resume
        ? 'expired'
        : !create && !n
          ? 'missing'
          : create && n
            ? 'busy'
            : n === 4
              ? 'full'
              : n && this.elapsed >= map.round
                ? 'over'
                : null;
    let socket, response;
    if (!http) {
      const [client, server] = Object.values(new WebSocketPair());
      server.accept();
      socket = server;
      response = new Response(null, {
        status: 101,
        webSocket: client,
        headers: protocol ? { 'Sec-WebSocket-Protocol': protocol } : {},
      });
    }
    if (err) {
      if (http) return json(origin, { err });
      packet({ socket }, { err });
      close(socket);
      return response;
    }
    if (!n) {
      this.last = this.born = now;
      this.elapsed = -5;
      this.panes = new Set();
      this.doors = new Map();
      this.buildings = buildings.map(b => b.hp);
      this.flights = [];
      this.collapseAt = [];
      this.car = {x:-17.2,z:2.3,yaw:2.28,driver:-1,hp:8};
      this.serial = 0;
      this.crates = map.crates.map(() => map.durability);
      this.timer = setInterval(() => this.tick(), 100);
    }
    if (!peer) {
      const ids = new Set([...this.players.values()].map((p) => p.id));
      const id = [0, 1, 2, 3].find((i) => !ids.has(i));
      const p = {
        id,
        score: 0,
        hp: 100,
        life: 0,
        credit: 0,
        budget: 60,
        seen: now,
        lastTag: 0,
        lastCrate: 0,
      };
      this.spawn(p, now);
      peer = { key };
      this.players.set(peer, p);
    }
    const p = this.players.get(peer);
    if (opening) {
      const old = peer.socket;
      Object.assign(peer, {
        socket,
        poll: http,
        attempt,
        queue: [],
        refresh: false,
        frame: null,
        away: false,
      });
      close(old);
      p.seen = now;
      if (socket) {
        socket.addEventListener('message', (ev) => {
          if (peer.socket === socket) this.receive(peer, p, ev.data);
        });
        const dropped = () => {
          if (peer.socket !== socket) return;
          if (!key || this.elapsed >= map.round) this.leave(peer);
          else {
            peer.socket = null;
            peer.away = true;
          }
        };
        socket.addEventListener('close', dropped);
        socket.addEventListener('error', dropped);
      }
    }
    if (opening || peer.refresh) {
      peer.refresh = false;
      packet(peer, {
        hello: p.id,
        panes: [...this.panes],
        doors: [...this.doors],
        crates: this.crates,
        buildings: this.buildings,
      car: {...this.car},
        life: p.life,
        position: [p.x, p.y, p.z],
      });
    }
    if (!http) return response;
    if (body.leave === true) {
      this.leave(peer);
      return json(origin, { packets: [] });
    }
    p.seen = now;
    for (const input of body.input) this.receive(peer, p, JSON.stringify(input));
    if (!this.players.has(peer)) return json(origin, { err: 'expired' });
    const packets = peer.queue.splice(0);
    if (peer.frame) packets.push(peer.frame);
    if (peer.frame?.time >= map.round) this.leave(peer);
    return json(origin, { packets });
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
  leave(ws, reason = 'end') {
    if(this.players.get(ws)?.id===this.car?.driver && this.car) this.car.driver=-1;
    if (!this.players.delete(ws)) return;
    close(ws.socket, 1000, reason);
    ws.socket = null;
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
    if (m.leave) return this.leave(ws);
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
    const car = this.car;
    if (Number.isInteger(m.crushed)) {
      const id=m.crushed, b=buildings[id];
      if (!b || !this.collapseAt[id] || now-this.collapseAt[id]>3500 ||
          Math.hypot(p.x-b.x,p.z-b.z)>b.radius+3) return;
      p.hp=0; p.back=now+4000;
      if(car.driver===p.id) car.driver=-1;
    } else if (typeof m.ride === 'boolean') {
      if(m.ride && car.driver<0 && car.hp && Math.hypot(p.x-car.x,p.z-car.z)<4.4) {
        car.driver=p.id;
        p.buffer=5;
      } else if(!m.ride && car.driver===p.id) {
        car.driver=-1;
        p.buffer=4;
      }
    } else if (m.dent && car.hp && car.driver!==p.id && now-(p.lastDent??0)>=75 &&
               Math.hypot(p.x-car.x,p.z-car.z)<110) {
      p.lastDent=now;
      if(--car.hp===0) this.wreck();
    } else if (m.pos) {
      if (!Array.isArray(m.pos) || m.pos.length !== 4 || !m.pos.every(Number.isFinite)) return;
      if((car.driver===p.id)!==(m.driving===true)) return;
      const [x, y, z, yaw] = m.pos;
      const allowance = Math.min(15, (p.buffer ?? 1.6) + ((car.driver===p.id ? 18 : 10) * (now - p.moved)) / 1000);
      const distance = Math.hypot(x - p.x, z - p.z);
      const b = map.bounds;
      if (x < -b.west - 1 || x > b.east + 1 || z < -b.north - 1 || z > b.south + 1 || y < -12 || y > 18 || distance > allowance) {
        packet(ws, { warp: [p.x, p.y, p.z] });
        return;
      }
      if(car.driver===p.id) {
        if(Math.hypot(x-car.x,z-car.z)>allowance+1) return;
        Object.assign(car,{x,z,yaw:yaw%6.283185307});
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
      if (
        !t?.ready ||
        !t.present ||
        t === p ||
        !t.hp ||
        now < t.protect ||
        Math.hypot(t.x - p.x, t.z - p.z) > 110
      )
        return;
      p.lastTag = now;
      p.protect = 0;
      t.hp -= 25;
      if (!t.hp) {
        t.back = now + 4000;
        if(car.driver===t.id) car.driver=-1;
        p.score += 3;
      }
      this.broadcast({ hit: [p.id, t.id, t.hp] });
    } else if (Array.isArray(m.pulse) && m.pulse.length === 4 && m.pulse.every(Number.isFinite)) {
      const [id, x, y, z] = m.pulse;
      const vehicle = id===buildings.length && m.rpg===true;
      if (!Number.isInteger(id) || (vehicle ? !car.hp || car.driver===p.id : !this.buildings[id]) || now - (p.lastPulse ?? 0) < recharge * 1000 - 100) return;
      const b = vehicle ? {...car,radius:3} : buildings[id];
      if (Math.hypot(p.x - x, p.y - y, p.z - z) > reach + 6 ||
          Math.hypot(x - b.x, z - b.z) > b.radius + 1 || y < -4 || y > 15) return;
      p.lastPulse = now;
      // Старые вкладки по-прежнему получают pulse. Новые дополнительно видят
      // запуск. Снимок для подключившихся меняется только при попадании.
      if (m.rpg === true) {
        const serial = ++this.serial;
        this.flights.push({serial, id, x, y, z, due: now + flightTime * 1000});
        this.broadcast({ flight: [serial, id, p.x, p.y, p.z, x, y, z] });
      } else {
        this.impact(id,x,y,z,now);
      }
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
  wreck() {
    const driver=[...this.players.values()].find(p=>p.id===this.car.driver);
    if(driver) driver.buffer=4;
    this.car.driver=-1;
    this.car.hp=0;
    this.broadcast({car:{...this.car}});
  }
  impact(id,x,y,z,now,landed) {
    if(id===buildings.length) {
      if(this.car.hp && Math.hypot(x-this.car.x,z-this.car.z)<3.3) this.wreck();
      this.broadcast({landed});
    } else if(this.buildings[id]>0) {
      const hp=--this.buildings[id];
      if(hp===0 || buildings[id].hp-hp>=3) this.collapseAt[id]=now;
      this.broadcast({landed,pulse:[id,hp,x,y,z]});
    } else this.broadcast({landed});
  }
  tick() {
    const now = Date.now(),
      dt = Math.min(0.35, (now - this.last) / 1000);
    this.last = now;
    for (const [ws, p] of this.players) {
      p.present = !ws.away && now - p.seen < (ws.key ? 10000 : 25000);
      if (
        now - p.seen > (!ws.key ? 25000 : p.ready ? 45000 : 120000) ||
        now - this.born > 900000 ||
        (this.ended && this.elapsed >= map.round && now - this.ended > 12000)
      ) {
        this.leave(ws, 'expired');
        continue;
      }
      p.budget = Math.min(60, p.budget + dt * 35);
      if (!p.hp && now >= p.back) this.spawn(p, now);
    }
    if (this.elapsed >= map.round) return;
    while (this.flights.length && this.flights[0].due <= now) {
      const {serial, id, x, y, z} = this.flights.shift();
      this.impact(id,x,y,z,now,serial);
    }
    const all = [...this.players.values()].filter((p) => p.ready && p.present);
    if(this.car.driver>=0 && !all.some(p=>p.id===this.car.driver && p.hp)) this.car.driver=-1;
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
      car: {...this.car},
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
    if (this.elapsed >= map.round) {
      this.ended = now;
      for (const ws of this.players.keys()) if (!ws.poll) this.leave(ws);
    }
  }
}
