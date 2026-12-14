// Run manually against the deployed Worker using Node 24+. Creates one temporary room.
import assert from 'node:assert/strict';
import { setTimeout as wait } from 'node:timers/promises';
const code = Array.from({ length: 6 }, () => String.fromCharCode(65 + Math.floor(Math.random() * 8))).join(
  ''
);
const connect = (create = false) =>
  new Promise((resolve, reject) => {
    const w = new WebSocket(
      'wss://baden-night-shift-arena-933.anastasiafrolova933-072.workers.dev/v1/' +
        code +
        (create ? '?create' : ''),
      { headers: { Origin: 'https://anastasiafrolova933-sys.github.io' } }
    );
    w.onerror = (e) => reject(Error(e.message));
    w.sendData = (o) => w.send(JSON.stringify({ ...o, life: 1 }));
    w.history = [];
    w.onmessage = (e) => {
      const m = JSON.parse(e.data);
      if (m.players) w.state = m;
      else w.history.push(m);
      if (m.hello != null || m.err) resolve(w);
    };
  });
const a = await connect(true),
  b = await connect();
a.sendData({ ping: true });
await wait(300);
assert.equal(a.state, undefined);
assert(a.history.some((m) => m.pong));
a.sendData({ ready: true });
b.sendData({ ready: true });
assert.equal(a.history[0].hello, 0);
assert.equal(b.history[0].hello, 1);
assert.equal(a.history[0].buildings.length, 34);
a.sendData({ pulse: [20, 94, 4, -11] }); // слишком далеко
a.sendData({ pulse: [6, 10, 1, -17] });
a.sendData({ pulse: [6, 10, 1, -17] }); // повтор во время перезарядки
for (let i = 0; i < 3; i++) {
  a.sendData({ crate: 0 });
  await wait(250);
}
a.sendData({ pane: 17 });
b.sendData({ door: 'a', open: false });
for (let i = 1; i <= 5; i++) {
  await wait(300);
  a.sendData({ pos: [-11 + i * 1.8, 0, -15, 0] });
}
assert.deepEqual(b.history.filter(m => m.pulse).map(m => m.pulse.slice(0, 2)), [[6, 1]]);
b.sendData({ pulse: [6, 10, 1, -17] });
await wait(3800);
assert.deepEqual(a.history.findLast(m => m.pulse).pulse.slice(0, 2), [6, 0]);
assert.deepEqual(b.history.findLast((m) => m.crate).crate, [0, 0]);
assert(b.history.some((m) => m.pane === 17));
assert(a.history.some((m) => m.door?.[0] === 'a'));
for (let i = 0; i < 4; i++) {
  a.sendData({ tag: 1 });
  await wait(400);
}
console.log(a.state);
assert.equal(b.state.players[1].hp, 0);
assert(a.state.players[0].score >= 3);
await wait(4500);
assert.equal(b.state.players[1].life, 2);
assert.equal(b.state.players[1].hp, 100);
const c = await connect();
assert.equal(c.history[0].crates[0], 0);
assert.equal(c.history[0].buildings[6], 0);
assert.equal(c.history[0].buildings[20], 4);
assert.equal(c.history[0].panes[0], 17);
const d = await connect(),
  e = await connect();
assert.equal(e.history[0].err, 'full');
c.close();
d.close();
console.log('PASS room capacity, progression, hits, respawn, sync, late join');
for (let i = 0; i < 40 && a.readyState === 1; i++) {
  a.sendData({});
  b.sendData({});
  await wait(5000);
}
console.log(a.state);
assert.equal(a.state.time, 180);
assert.equal(b.state.time, 180);
assert.deepEqual(a.state.players, b.state.players);
assert.equal(a.state.zone, 3);
console.log('PASS final');
