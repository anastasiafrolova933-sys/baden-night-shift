// Фон по зонам и музыка волн (07.12.2026, Ambience.ts + Music.ts): офлайн-рендер звука прямо
// в странице игры (OfflineAudioContext — быстрее реального времени, колонки не нужны).
// Печатает громкость — RMS в дБ полной шкалы после master 0,32, как в игре — по зонам и по
// полосам (низ < 250 Гц, середина, верх > 2 кГц), для сравнения — выстрел, стон зомби, свой шаг;
// музыку в разных состояниях; цену рендера (доля реального времени). Потом пишет образец ~50 с —
// прогулку по зонам под музыку волны, с выстрелами, стонами и шагами — в WAV.
//   node tools/scenes/make_amb.mjs "http://localhost:5174/?debug=1" <папка>
// Свой headless Edge (порт 9351, свой профиль); по окончании закрывается командой Browser.close.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';

const [, , url, outDir = 'amb'] = process.argv;
if (!url) {
  console.error('usage: node tools/scenes/make_amb.mjs <url> [outDir]');
  process.exit(1);
}
const PORT = 9351;
const BROWSER = process.env.BROWSER ?? 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const cdp = (p) => fetch(`http://127.0.0.1:${PORT}${p}`).then((r) => r.json());

async function ensureBrowser() {
  try { return await cdp('/json/version'); } catch { /* не запущен */ }
  const profile = path.join(os.tmpdir(), 'baden-amb-profile');
  spawn(BROWSER, [
    '--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
    '--autoplay-policy=no-user-gesture-required',
    '--no-first-run', '--no-default-browser-check', '--disable-extensions', 'about:blank',
  ], { detached: true, stdio: 'ignore' }).unref();
  for (let i = 0; i < 60; i++) {
    await sleep(250);
    try { return await cdp('/json/version'); } catch { /* ждём */ }
  }
  throw new Error('headless-браузер не поднялся');
}

function connect(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let seq = 0;
  const pending = new Map();
  const errors = [];
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
    if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails?.exception?.description ?? m.params.exceptionDetails?.text);
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') {
      errors.push(m.params.args.map((a) => a.value ?? a.description ?? '').join(' ').slice(0, 300));
    }
  };
  const ready = new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  const send = (method, params = {}) => new Promise((res) => {
    const id = ++seq;
    pending.set(id, res);
    ws.send(JSON.stringify({ id, method, params }));
  });
  return { ws, ready, send, errors };
}

// ---- на странице: замер по зонам ----------------------------------------------------------
const probe = async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  for (let i = 0; i < 80 && !window.__game; i++) await sleep(250);
  const g = window.__game;
  if (!g) return { error: 'нет window.__game' };
  const Amb = g.ambience.constructor;
  const Mus = g.music.constructor;
  const SoundC = g.sound.constructor;
  const world = g.ambience.world;
  const L = g.level;
  const SR = 48000;
  const db = (v) => (v > 1e-9 ? +(20 * Math.log10(v)).toFixed(1) : -180);
  const r3 = (v) => (typeof v === 'number' ? +v.toFixed(3) : v);

  // RMS (оба канала), пик и наибольший RMS за 50 мс — с момента from, с
  const measure = (buf, from = 0) => {
    const a = buf.getChannelData(0);
    const b = buf.numberOfChannels > 1 ? buf.getChannelData(1) : a;
    const i0 = Math.floor(from * buf.sampleRate);
    const w = Math.floor(0.05 * buf.sampleRate);
    let s = 0, pk = 0, st = 0, q = 0, k = 0;
    for (let i = i0; i < a.length; i++) {
      const e = (a[i] * a[i] + b[i] * b[i]) / 2;
      s += e;
      q += e;
      if (++k === w) { st = Math.max(st, q / w); q = 0; k = 0; }
      const m = Math.max(Math.abs(a[i]), Math.abs(b[i]));
      if (m > pk) pk = m;
    }
    return { rms: Math.sqrt(s / Math.max(1, a.length - i0)), peak: pk, st: Math.sqrt(st) };
  };
  const bands = async (buf, from) => {
    const out = {};
    const defs = { low: [['lowpass', 250]], mid: [['highpass', 250], ['lowpass', 2000]], high: [['highpass', 2000]] };
    for (const name of Object.keys(defs)) {
      const c = new OfflineAudioContext(2, buf.length, buf.sampleRate);
      const src = c.createBufferSource();
      src.buffer = buf;
      let node = src;
      for (const [type, f] of defs[name]) {
        for (let n = 0; n < 2; n++) {
          const q = c.createBiquadFilter();
          q.type = type;
          q.frequency.value = f;
          q.Q.value = 0.7071;
          node.connect(q);
          node = q;
        }
      }
      node.connect(c.destination);
      src.start();
      out[name] = db(measure(await c.startRendering(), from).rms);
    }
    return out;
  };
  // взвешивание по слуху «A» (тихий звук: низ слышен хуже) — полюса 20,6 (×2), 107,7, 737,9 и
  // 12194 (×2) Гц звеньями первого порядка, 0 дБ на 1 кГц
  const aw = async (buf, from = 0) => {
    const c = new OfflineAudioContext(2, buf.length, buf.sampleRate);
    const fs = buf.sampleRate;
    const src = c.createBufferSource();
    src.buffer = buf;
    const sec = (hp, f) => {
      const K = Math.tan((Math.PI * f) / fs);
      const b = hp ? [1 / (1 + K), -1 / (1 + K)] : [K / (1 + K), K / (1 + K)];
      return c.createIIRFilter(b, [1, (K - 1) / (K + 1)]);
    };
    let node = src;
    let g1k = 1;
    const fr = new Float32Array([1000]);
    const mag = new Float32Array(1);
    const ph = new Float32Array(1);
    for (const f of [sec(true, 20.6), sec(true, 20.6), sec(true, 107.7), sec(true, 737.9), sec(false, 12194), sec(false, 12194)]) {
      f.getFrequencyResponse(fr, mag, ph);
      g1k *= mag[0];
      node.connect(f);
      node = f;
    }
    const norm = c.createGain();
    norm.gain.value = 1 / g1k;
    node.connect(norm).connect(c.destination);
    src.start();
    return measure(await c.startRendering(), from);
  };
  const masterOf = (ctx) => {
    const m = ctx.createGain();
    m.gain.value = 0.32; // как master в Sound
    m.connect(ctx.destination);
    return m;
  };

  // ---- точки -----------------------------------------------------------------------------
  const ground = (x, z) => L.groundHeightAt(x, z, L.baseHeightAt(x, z) + 1.5);
  // в помещении — как в игре (Game.indoorAt: крыша и стены вокруг), у старых сборок — просто крыша
  const indoor = (x, y, z) => (g.indoorAt ? g.indoorAt(x, y, z) : world.roofed(x, z, y));
  const S = (x, z, o = {}) => {
    const foot = o.foot ?? ground(x, z);
    const st = { x, y: foot + 1.6, z, fx: 0, fz: -1, indoor: indoor(x, foot, z), sauna: false, swimming: false, gust: 1, hours: 4, duck: 1, ...o };
    delete st.foot;
    return st;
  };
  const pools = L.pools;
  const roofP = pools.map((p) => world.roofed(p.x, p.z, L.waterY));
  const jets = world.jets;
  const roofJ = jets.map((j) => world.roofed(j.x, j.z, L.waterY));
  const rimSpots = (p, off) => {
    const c = Math.cos(p.rot ?? 0);
    const s = Math.sin(p.rot ?? 0);
    return [[p.w / 2 + off, 0], [-(p.w / 2 + off), 0], [0, p.d / 2 + off], [0, -(p.d / 2 + off)]]
      .map(([lx, lz]) => [p.x + lx * c - lz * s, p.z + lx * s + lz * c]);
  };
  const biggest = (want) => pools.filter((p, i) => roofP[i] === want).sort((a, b) => b.w * b.d - a.w * a.d)[0];
  const outPool = biggest(false);
  const inPool = biggest(true);
  const rimNear = (p, want) => rimSpots(p, 1).find(([x, z]) => world.roofed(x, z, ground(x, z)) === want) ?? rimSpots(p, 1)[0];
  const jetOut = jets.find((j, i) => !roofJ[i]);
  const jetIn = jets.find((j, i) => roofJ[i]);
  const room = L.roomSpots[0];
  const mid = (poly) => {
    let x = 0, z = 0;
    for (const p of poly) { x += p[0] ?? p.x; z += p[1] ?? p.z; }
    return [x / poly.length, z / poly.length];
  };
  const P = {
    plaza: [-15, -13],
    rim: outPool ? rimNear(outPool, false) : [50, -22],
    pool: outPool ? [outPool.x, outPool.z] : [50, -22],
    jet: jetOut ? [jetOut.x + 1.5, jetOut.z] : [55, -35],
    bkRim: inPool ? rimNear(inPool, true) : [0, 0],
    bkJet: jetIn ? [jetIn.x + 1.5, jetIn.z] : [0, 0],
    hall: [-4.5, -36],
    sauna: room ? mid(room.zones[0]) : [0, 0],
    saunaY: room?.y ?? 1,
    west: [-29, -5],
    forest: [64, 28],
  };
  window.__ambKit = { Amb, Mus, SoundC, world, L, S, P, masterOf, measure, db };

  // ---- фон ---------------------------------------------------------------------------------
  // слои фона — для замера по одному (остальные глушатся после каждого update)
  const LAYERS = {
    wind: (a) => [a.windG, a.whistleG],
    pine: (a) => [a.pineG],
    road: (a) => [a.roadG],
    lap: (a) => [a.poolOut.g, a.poolIn.g],
    hum: (a) => [a.poolOut.hum, a.poolIn.hum],
    jets: (a) => [a.jetOut.g, a.jetIn.g],
    vent: (a) => [a.ventG],
    sauna: (a) => [a.saunaG],
  };
  const renderAmb = async (st, sec, carAt = 1e9, music = null, solo = null) => {
    const ctx = new OfflineAudioContext(2, SR * sec, SR);
    const master = masterOf(ctx);
    const amb = new Amb(world);
    amb.start(ctx, master);
    amb.nextCar = carAt;
    let mus = null;
    if (music) {
      mus = new Mus();
      mus.enabled = true;
      mus.start(ctx, master);
      mus.update(music);
    }
    const mute = () => {
      if (!solo) return;
      for (const [k, nodes] of Object.entries(LAYERS)) {
        if (k === solo) continue;
        for (const nd of nodes(amb)) {
          nd.gain.cancelScheduledValues(0);
          nd.gain.setValueAtTime(0, ctx.currentTime);
        }
      }
    };
    let now = null;
    amb.update(st);
    mute();
    const n = sec * 20;
    for (let k = 1; k < n; k++) {
      ctx.suspend(k / 20).then(() => {
        amb.update(st);
        mute();
        if (mus) mus.update(music);
        if (k === n - 4) now = { ...amb.now };
        ctx.resume();
      });
    }
    const t0 = performance.now();
    const buf = await ctx.startRendering();
    return { buf, ms: performance.now() - t0, now };
  };

  const zones = [
    ['площадь, порыв 1,0', S(...P.plaza)],
    ['площадь, затишье 0,5', S(...P.plaza, { gust: 0.5 })],
    ['площадь, сильный порыв 1,5', S(...P.plaza, { gust: 1.5 })],
    ['в 1 м от уличной чаши', S(...P.rim)],
    ['плывёт в уличной чаше', S(...P.pool, { foot: L.waterY - 1.2, swimming: true, indoor: false })],
    ['в 1,5 м от «гусака»', S(...P.jet)],
    ['зал БК, в 1 м от крытой чаши', S(...P.bkRim)],
    ['в 1,5 м от массажных струй', S(...P.bkJet)],
    ['холл корпуса', S(...P.hall, { foot: 1.05 })],
    ['сауна', S(...P.sauna, { foot: P.saunaY, indoor: true, sauna: true })],
    ['у западного забора (трасса), 22:00', S(...P.west, { hours: 0 })],
    ['у западного забора, 02:00', S(...P.west, { hours: 4 })],
    ['у леса (СВ угол), 02:00', S(...P.forest)],
    ['у леса, 05:50 (птицы)', S(...P.forest, { hours: 7.9 })],
  ];
  const zoneOut = [];
  for (const [name, st] of zones) {
    const r = await renderAmb(st, 8);
    const m = measure(r.buf, 2);
    const a = await aw(r.buf, 2);
    const now = {};
    for (const [k, v] of Object.entries(r.now ?? {})) now[k] = r3(v);
    zoneOut.push({
      name, indoor: st.indoor, rms: db(m.rms), st: db(m.st), peak: db(m.peak), rmsA: db(a.rms), stA: db(a.st),
      bands: await bands(r.buf, 2), now, rt: +(r.ms / 8000).toFixed(3),
    });
  }

  // слои по одному — там, где они главные
  const solos = [
    ['wind', 'ветер, порыв 1,0 (у леса)', S(...P.forest)],
    ['wind', 'ветер, порыв 1,5 (у леса)', S(...P.forest, { gust: 1.5 })],
    ['pine', 'хвоя, порыв 1,0 (у леса)', S(...P.forest)],
    ['road', 'трасса, 22:00 (у западного забора)', S(...P.west, { hours: 0 })],
    ['lap', 'плеск (1 м от уличной чаши)', S(...P.rim)],
    ['lap', 'плеск (плывёт)', S(...P.pool, { foot: L.waterY - 1.2, swimming: true, indoor: false })],
    ['hum', 'фильтры (1 м от уличной чаши)', S(...P.rim)],
    ['hum', 'фильтры (зал БК)', S(...P.bkRim)],
    ['jets', '«гусак» в 1,5 м', S(...P.jet)],
    ['jets', 'массажные струи в 1,5 м', S(...P.bkJet)],
    ['vent', 'вентиляция (холл)', S(...P.hall, { foot: 1.05 })],
    ['sauna', 'каменка (сауна)', S(...P.sauna, { foot: P.saunaY, indoor: true, sauna: true })],
  ];
  const soloOut = [];
  for (const [layer, name, st] of solos) {
    const r = await renderAmb(st, 6, 1e9, null, layer);
    const m = measure(r.buf, 1.5);
    const a = await aw(r.buf, 1.5);
    soloOut.push({ name, rms: db(m.rms), rmsA: db(a.rms), stA: db(a.st), bands: await bands(r.buf, 1.5) });
  }

  // машина по трассе: проезд мимо западного забора
  const car = await renderAmb(S(...P.west, { hours: 0 }), 20, 0.3);
  const carM = measure(car.buf, 0);
  const carA = await aw(car.buf, 0);

  // ---- для сравнения: звуки игры ----------------------------------------------------------
  const sfx = async (fn, sec = 1.5) => {
    const ctx = new OfflineAudioContext(2, SR * sec, SR);
    const s = new SoundC();
    s.ctx = ctx;
    s.master = masterOf(ctx);
    s.canPan = true;
    Object.defineProperty(s, 'ready', { get: () => true });
    s.setListener(0, 1.6, 0, 0, -1);
    fn(s);
    const buf = await ctx.startRendering();
    const m = measure(buf, 0);
    const a = await aw(buf, 0);
    return { st: db(m.st), peak: db(m.peak), stA: db(a.st) };
  };
  const sfxOut = {
    'выстрел (автомат)': await sfx((s) => s.shot('rifle')),
    'стон зомби в 9 м': await sfx((s) => s.groan(0.8, { x: 0, y: 1.6, z: -9 }, 1)),
    'стон зомби в 30 м': await sfx((s) => s.groan(1 - 30 / 45, { x: 0, y: 1.6, z: -30 }, 1)),
    'свой шаг, плитка': await sfx((s) => s.footstep('stone', 0.36)),
    'свой шаг, снег': await sfx((s) => s.footstep('snow', 0.36)),
    'шаг зомби в 6 м, плитка': await sfx((s) => s.footstep('stone', 0.42 * 0.7, false, { x: 3, y: 0.05, z: -5 })),
  };

  // ---- музыка ------------------------------------------------------------------------------
  const renderMus = async (ms, sec) => {
    const ctx = new OfflineAudioContext(2, SR * sec, SR);
    const mus = new Mus();
    mus.enabled = true;
    mus.start(ctx, masterOf(ctx));
    mus.update(ms);
    for (let k = 1; k < sec * 20; k++) ctx.suspend(k / 20).then(() => { mus.update(ms); ctx.resume(); });
    const t0 = performance.now();
    const buf = await ctx.startRendering();
    return { buf, ms: performance.now() - t0 };
  };
  const musics = [
    ['спокойно (до волны)', { mode: 'calm', intensity: 0.2, wave: 0, hours: 1, duck: 1 }],
    ['волна 1, напряжение 0,3', { mode: 'wave', intensity: 0.3, wave: 1, hours: 1, duck: 1 }],
    ['волна 3, напряжение 0,6', { mode: 'wave', intensity: 0.6, wave: 3, hours: 3, duck: 1 }],
    ['волна 6, напряжение 1', { mode: 'wave', intensity: 1, wave: 6, hours: 5, duck: 1 }],
    ['к рассвету, спокойно', { mode: 'calm', intensity: 0.2, wave: 6, hours: 7.5, duck: 1 }],
  ];
  const musOut = [];
  for (const [name, ms] of musics) {
    const r = await renderMus(ms, 12);
    const m = measure(r.buf, 1.5);
    const a = await aw(r.buf, 1.5);
    musOut.push({ name, rms: db(m.rms), st: db(m.st), peak: db(m.peak), rmsA: db(a.rms), stA: db(a.st), bands: await bands(r.buf, 1.5), rt: +(r.ms / 12000).toFixed(3) });
  }

  // ---- цена: всё сразу (зал БК, музыка волны на пределе, машина) — 20 с ------------------
  const worst = await renderAmb(S(...P.bkRim), 20, 0.3, { mode: 'wave', intensity: 1, wave: 6, hours: 5, duck: 1 });

  return {
    pools: pools.map((p, i) => ({ x: +p.x.toFixed(1), z: +p.z.toFixed(1), w: p.w, d: p.d, roofed: roofP[i] })),
    jets: jets.map((j, i) => ({ x: +j.x.toFixed(1), z: +j.z.toFixed(1), r: j.r, roofed: roofJ[i] })),
    P: Object.fromEntries(Object.entries(P).map(([k, v]) => [k, Array.isArray(v) ? v.map((x) => +x.toFixed(1)) : v])),
    zones: zoneOut,
    solos: soloOut,
    car: { rms: db(carM.rms), st: db(carM.st), peak: db(carM.peak), rmsA: db(carA.rms), stA: db(carA.st) },
    sfx: sfxOut,
    music: musOut,
    worst: { rt: +(worst.ms / 20000).toFixed(3), peak: db(measure(worst.buf, 0).peak) },
  };
};

// ---- на странице: образец ~50 с ----------------------------------------------------------
const demo = async () => {
  const K = window.__ambKit;
  const { Amb, Mus, SoundC, world, L, S, P, masterOf, measure, db } = K;
  const SR = 44100;
  const SEC = 50;
  const ctx = new OfflineAudioContext(2, SR * SEC, SR);
  const master = masterOf(ctx);
  const amb = new Amb(world);
  const mus = new Mus();
  mus.enabled = true;
  amb.start(ctx, master);
  mus.start(ctx, master);
  amb.nextCar = 1e9;
  const sfx = new SoundC();
  sfx.ctx = ctx;
  sfx.master = master;
  sfx.canPan = true;
  Object.defineProperty(sfx, 'ready', { get: () => true });

  const m = { mode: 'calm', intensity: 0.2, wave: 0, hours: 0.3, duck: 1 };
  const yaw = (r) => ({ fx: -Math.sin(r), fz: -Math.cos(r) });
  const segs = [];
  const seg = (t0, name) => { if (!segs.some((s) => s.name === name)) segs.push({ name, t0 }); };
  const done = new Set();
  const once = (key, fn) => { if (!done.has(key)) { done.add(key); fn(); } };
  const groanAt = (st, ang, dist, vol) => {
    const a = Math.atan2(st.fx, -st.fz) + ang;
    sfx.groan(vol, { x: st.x + Math.sin(a) * dist, y: st.y, z: st.z - Math.cos(a) * dist }, 0.9 + Math.random() * 0.3);
  };
  let stepT = 0;
  const steps = (t, st, ground) => {
    if (t >= stepT) { sfx.footstep(ground, 0.36); stepT = t + 0.52; }
  };

  const at = (t) => {
    let st;
    if (t < 6) {
      seg(0, 'площадь, вечер, ветер');
      st = S(...P.plaza, { hours: 0.3, gust: 0.9 + 0.5 * Math.sin(t * 1.1), ...yaw(t * 0.3) });
      Object.assign(m, { mode: 'calm', intensity: 0.2, wave: 0 });
      if (t > 0.5 && t < 5.5) steps(t, st, 'stone');
    } else if (t < 12) {
      seg(6, 'у уличной чаши, волна 1 (поворот кругом)');
      st = S(...P.rim, { hours: 0.6, ...yaw(((t - 6) / 6) * Math.PI * 2) });
      Object.assign(m, { mode: t < 7 ? 'calm' : 'wave', intensity: 0.35, wave: 1 });
      if (t >= 7) once('sting', () => sfx.sting());
      if (t >= 8.5) once('g1', () => groanAt(st, -1.6, 14, 0.7));
      if (t >= 10.2) once('g2', () => groanAt(st, 1.4, 11, 0.75));
    } else if (t < 17) {
      seg(12, 'плывёт в чаше');
      st = S(...P.pool, { foot: L.waterY - 1.2, swimming: true, indoor: false, hours: 1 });
      Object.assign(m, { mode: 'wave', intensity: 0.45, wave: 1 });
      once('in', () => sfx.splash(true));
      if (t >= 14.5) once('g3', () => groanAt(st, 2.6, 16, 0.65));
    } else if (t < 22) {
      seg(17, 'у «гусаков» (поворот кругом)');
      st = S(...P.jet, { hours: 1.5, ...yaw(((t - 17) / 5) * Math.PI * 2) });
      Object.assign(m, { mode: 'wave', intensity: 0.6, wave: 2 });
      once('out', () => sfx.splash(false));
    } else if (t < 32) {
      seg(22, 'западный забор: трасса, бой');
      st = S(...P.west, { hours: 0.2, gust: 1.25 });
      Object.assign(m, { mode: 'wave', intensity: t < 26 ? 0.7 : 0.95, wave: 3 });
      once('car', () => { amb.nextCar = ctx.currentTime; });
      for (const [k, a, d] of [[23, 0.2, 12], [25.2, -0.5, 9], [27.4, 0.6, 7]]) if (t >= k) once(`gw${k}`, () => groanAt(st, a, d, 1 - d / 45));
      for (const b of [24, 26.5, 28.5, 30]) {
        for (let i = 0; i < 4; i++) if (t >= b + i * 0.1) once(`s${b}_${i}`, () => sfx.shot('rifle'));
      }
    } else if (t < 38) {
      seg(32, 'холл корпуса (волна зачищена)');
      st = S(...P.hall, { foot: 1.05, hours: 1.9 });
      Object.assign(m, { mode: 'calm', intensity: 0.3, wave: 3 });
      once('door1', () => sfx.door(true));
      if (t >= 32.7) once('door1c', () => sfx.door(false));
      if (t >= 33.2) once('resolve', () => mus.resolve());
      if (t > 33 && t < 36) steps(t, st, 'stone');
    } else if (t < 43) {
      seg(38, 'сауна');
      st = S(...P.sauna, { foot: P.saunaY, indoor: true, sauna: true, hours: 2 });
      once('door2', () => sfx.door(true));
      if (t >= 38.6) once('door2c', () => sfx.door(false));
    } else {
      seg(43, 'у леса на рассвете, птицы');
      st = S(...P.forest, { hours: 7.9, gust: 1 + 0.3 * Math.sin(t) });
      Object.assign(m, { mode: 'calm', intensity: 0.2, wave: 3, hours: 7.9 });
      if (t < 46) steps(t, st, 'snow');
    }
    if (t < 43) m.hours = st.hours;
    sfx.setListener(st.x, st.y, st.z, st.fx, st.fz);
    return st;
  };

  const tick = () => {
    const st = at(ctx.currentTime);
    amb.update(st);
    mus.update(m);
  };
  tick();
  for (let k = 1; k < SEC * 20; k++) ctx.suspend(k / 20).then(() => { tick(); ctx.resume(); });
  const t0 = performance.now();
  const buf = await ctx.startRendering();
  const ms = performance.now() - t0;

  const parts = segs.map((s, i) => {
    const t1 = segs[i + 1]?.t0 ?? SEC;
    const c = new AudioBuffer({ length: Math.floor((t1 - s.t0) * SR), numberOfChannels: 2, sampleRate: SR });
    for (let ch = 0; ch < 2; ch++) c.copyToChannel(buf.getChannelData(ch).subarray(Math.floor(s.t0 * SR), Math.floor(t1 * SR)), ch);
    const r = measure(c, 0);
    return { name: s.name, from: s.t0, rms: db(r.rms), peak: db(r.peak) };
  });

  // WAV, 16 бит, стерео
  const a = buf.getChannelData(0);
  const b = buf.getChannelData(1);
  const n = a.length;
  const bytes = new Uint8Array(44 + n * 4);
  const dv = new DataView(bytes.buffer);
  const tag = (o, s) => { for (let i = 0; i < s.length; i++) bytes[o + i] = s.charCodeAt(i); };
  tag(0, 'RIFF'); dv.setUint32(4, 36 + n * 4, true); tag(8, 'WAVE'); tag(12, 'fmt ');
  dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 2, true); dv.setUint32(24, SR, true);
  dv.setUint32(28, SR * 4, true); dv.setUint16(32, 4, true); dv.setUint16(34, 16, true); tag(36, 'data'); dv.setUint32(40, n * 4, true);
  let clip = 0;
  for (let i = 0; i < n; i++) {
    const l = Math.max(-1, Math.min(1, a[i]));
    const r = Math.max(-1, Math.min(1, b[i]));
    if (l !== a[i] || r !== b[i]) clip++;
    dv.setInt16(44 + i * 4, l * 32767, true);
    dv.setInt16(46 + i * 4, r * 32767, true);
  }
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  window.__wav = btoa(s);
  return { len: window.__wav.length, sec: SEC, rt: +(ms / (SEC * 1000)).toFixed(3), clip, parts };
};

// ---- запуск -----------------------------------------------------------------------------
const version = await ensureBrowser();
const page = (await cdp('/json/list')).find((t) => t.type === 'page');
const c = connect(page.webSocketDebuggerUrl);
await c.ready;
await c.send('Runtime.enable');
await c.send('Page.enable');
await c.send('Emulation.setDeviceMetricsOverride', { width: 960, height: 540, deviceScaleFactor: 1, mobile: false });
await c.send('Page.navigate', { url });
await sleep(1500);
for (let i = 0; i < 80; i++) {
  const r = await c.send('Runtime.evaluate', { expression: '!!window.__game', returnByValue: true });
  if (r.result?.result?.value) break;
  await sleep(250);
}

fs.mkdirSync(outDir, { recursive: true });
const run = async (fn) => {
  const r = await c.send('Runtime.evaluate', { expression: `(${fn.toString()})()`, awaitPromise: true, returnByValue: true });
  if (r.result?.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description ?? r.result.exceptionDetails.text);
  return r.result?.result?.value;
};

const res = await run(probe);
fs.writeFileSync(path.join(outDir, 'amb_probe.json'), JSON.stringify(res, null, 2));
if (res.error) {
  console.log(res.error);
} else {
  console.log('чаши (крытая?):', res.pools.map((p) => `${p.x},${p.z} ${p.w}×${p.d}${p.roofed ? ' крыт' : ''}`).join(' · '));
  console.log('струи (крытая?):', res.jets.map((j) => `${j.x},${j.z}${j.roofed ? ' крыт' : ''}`).join(' · '));
  console.log('точки:', JSON.stringify(res.P));
  console.log('\nфон по зонам (дБ полной шкалы после master; RMS / макс. за 50 мс / пик; по слуху A: RMS / макс. 50 мс; полосы низ·сер·верх; доля реального времени):');
  for (const z of res.zones) {
    console.log(`  ${z.name.padEnd(36)} ${z.indoor ? 'внутри' : 'улица '}  ${z.rms} / ${z.st} / ${z.peak}   A ${z.rmsA} / ${z.stA}   ${z.bands.low}·${z.bands.mid}·${z.bands.high}   ×${z.rt}   ${JSON.stringify(z.now)}`);
  }
  console.log(`  машина мимо западного забора (20 с): ${res.car.rms} / ${res.car.st} / ${res.car.peak}   A ${res.car.rmsA} / ${res.car.stA}`);
  console.log('\nслои по одному (RMS; по слуху A: RMS / макс. 50 мс; полосы низ·сер·верх):');
  for (const s of res.solos) console.log(`  ${s.name.padEnd(36)} ${s.rms}   A ${s.rmsA} / ${s.stA}   ${s.bands.low}·${s.bands.mid}·${s.bands.high}`);
  console.log('\nзвуки игры (макс. RMS за 50 мс / пик; по слуху A — макс. 50 мс):');
  for (const [k, v] of Object.entries(res.sfx)) console.log(`  ${k.padEnd(28)} ${v.st} / ${v.peak}   A ${v.stA}`);
  console.log('\nмузыка (RMS / макс. за 50 мс / пик; по слуху A: RMS / макс. 50 мс; полосы; доля реального времени):');
  for (const m of res.music) console.log(`  ${m.name.padEnd(28)} ${m.rms} / ${m.st} / ${m.peak}   A ${m.rmsA} / ${m.stA}   ${m.bands.low}·${m.bands.mid}·${m.bands.high}   ×${m.rt}`);
  console.log(`\nвсё сразу (зал БК + музыка на пределе + машина), 20 с: ×${res.worst.rt} реального времени, пик ${res.worst.peak}`);

  if (process.env.DEMO !== '0') {
    const d = await run(demo);
    console.log(`\nобразец: ${d.sec} с, рендер ×${d.rt} реального времени, клиппинг ${d.clip} отсчётов`);
    for (const p of d.parts) console.log(`  ${String(p.from).padStart(2)} с  ${p.name.padEnd(40)} ${p.rms} / пик ${p.peak}`);
    const chunks = [];
    for (let i = 0; i < d.len; i += 4_000_000) {
      const r = await c.send('Runtime.evaluate', { expression: `window.__wav.slice(${i}, ${i + 4_000_000})`, returnByValue: true });
      chunks.push(r.result.result.value);
    }
    const file = path.join(outDir, 'amb_demo.wav');
    fs.writeFileSync(file, Buffer.from(chunks.join(''), 'base64'));
    console.log('  →', file);
  }
}
console.log('ошибки консоли:', c.errors.length ? `\n  ${c.errors.join('\n  ')}` : 'нет');
c.ws.close();

const b = connect(version.webSocketDebuggerUrl);
await b.ready;
await b.send('Browser.close');
b.ws.close();
