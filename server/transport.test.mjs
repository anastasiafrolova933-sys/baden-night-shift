// Node 24+. Starts a temporary room. Use --live to test both deployed hostnames.
import { randomBytes } from 'node:crypto';
import assert from 'node:assert/strict';
import { setTimeout as wait } from 'node:timers/promises';
const live = process.argv.includes('--live');
const primary = live
  ? 'https://baden-night-shift-arena-933.anastasiafrolova933-072.workers.dev'
  : 'http://127.0.0.1:8789';
const backup = live ? 'https://baden-arena-933.pages.dev' : primary;
const origin = 'https://anastasiafrolova933-sys.github.io';
const path = '/v1/' + Array.from(randomBytes(6), (v) => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[v % 32]).join('');
const key = () => 'bn2-' + randomBytes(16).toString('hex') + '-';
const a = key(),
  b = key(),
  c = key();
const sockets = [];
async function ws(host, ticket, action = '') {
  return new Promise((resolve, reject) => {
    const socket = new WebSocket(host.replace(/^http/, 'ws') + path + action, {
      protocols: [ticket],
      headers: { Origin: origin },
    });
    sockets.push(socket);
    socket.data = [];
    socket.onmessage = (e) => {
      const data = JSON.parse(e.data);
      socket.data.push(data);
      if (data.err) reject(Error(data.err));
      if (data.hello != null) resolve(socket);
    };
    socket.onerror = (e) => reject(Error(e.message));
    socket.act = (data) => socket.send(JSON.stringify(data));
  });
}
async function post(host, protocol, query = '', input = [], leave = false) {
  const r = await fetch(host + path + query, {
    method: 'POST',
    headers: { Origin: origin, 'Content-Type': 'text/plain;charset=UTF-8' },
    body: JSON.stringify({ protocol, open: !!query, input, leave }),
  });
  assert.equal(r.headers.get('access-control-allow-origin'), origin);
  return r.json();
}
const timer = setTimeout(() => {
  console.error('timeout');
  process.exit(1);
}, 30000);
try {
  const owner = await ws(primary, a + 1, '?create');
  assert.equal(owner.data[0].hello, 0);
  owner.act({ ready: true });
  const guest = await post(backup, b + 1, '?join');
  assert.equal(guest.packets[0].hello, 1);
  await post(backup, b + 1, '', [{ ready: true }]);
  await wait(400);
  assert.equal(owner.data.at(-1).players.length, 2);
  owner.act({ life: 1, crate: 0 });
  owner.act({ life: 1, pulse: [3, -23, 1, -14] });
  await wait(320);
  const event = await post(backup, b + 1);
  assert.deepEqual(event.packets.find((m) => m.crate).crate, [0, 2]);
  assert.deepEqual(event.packets.find((m) => m.pulse).pulse, [3, 0, -23, 1, -14]);
  const fire = {life: 1, rpg: true, pulse: [0, -10, 2, -23.5]};
  const launch = await post(backup, b + 1, '', [fire, fire]);
  const flights = launch.packets.filter(m => m.flight);
  assert.equal(flights.length, 1);
  assert.equal(flights[0].flight[1], 0);
  assert(!launch.packets.some(m => m.pulse));
  await wait(700);
  const later = await post(backup, b + 1);
  const result = later.packets.filter(m => m.landed === flights[0].flight[0]);
  assert.equal(result.length, 1);
  assert.deepEqual(result[0].pulse, [0, 3, -10, 2, -23.5]);
  assert.deepEqual(owner.data.find(m => m.flight), flights[0]);
  assert.deepEqual(owner.data.find(m => m.landed), result[0]);
  owner.close();
  await wait(250);
  const resume = await ws(backup, a + 2, '?resume');
  assert.equal(resume.data[0].hello, 0);
  assert.equal(resume.data[0].crates[0], 2);
  const guest2 = await post(primary, b + 2, '?resume');
  assert.equal(guest2.packets[0].hello, 1);
  assert.equal(resume.data[0].buildings[3], 0);
  assert.equal(guest2.packets[0].buildings[3], 0);
  assert.equal(resume.data[0].buildings[0], 3);
  assert.equal(guest2.packets[0].buildings[0], 3);
  assert.equal((await post(backup, b + 1)).err, 'stale');
  await wait(300);
  assert.equal(resume.data.at(-1).players.length, 2);
  resume.act({ leave: true });
  await post(primary, b + 2, '', [], true);
  await wait(400);
  assert.equal((await post(backup, c + 1, '?join')).err, 'missing');
  const httpsOnly = await post(backup, c + 2, '?create');
  assert.equal(httpsOnly.packets[0].hello, 0);
  await post(backup, c + 2, '', [], true);
  console.log('PASS WS, fallback, mixed clients, RPG flight and impact, collapsed buildings, resume, stale session, cleanup, HTTPS create');
} finally {
  clearTimeout(timer);
  for (const socket of sockets) socket.close();
}
