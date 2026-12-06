// Руки героя и прицел корпусом (06.12.2026, PlayerController: updateProps / gripLeftHand):
// корпус наклоняется за прицелом, ствол вращается вокруг правой кисти, левая кисть держит цевьё.
// Снимки: заставка; прицел вверх / прямо / вниз — из-за плеча и сбоку; пять стволов сбоку;
// перезарядка, середина смены оружия, цевьё дробовика после выстрела; ходьба, бег, прыжок.
// Ответ каждой сцены — запястья в осях модели оружия, м:
//   right — всегда (0, −0,02, 0,1): ствол вращается вокруг кисти;
//   left  — на месте хвата gripPos (у ПП и дробовика — со сдвигом GRIP_Z вдоль ствола);
//   offCm — промах левой кисти мимо gripPos, см: у автомата при хвате (grip 1) ≈ 0;
//           при перезарядке, беге без прицела и прыжке grip → 0 — там поза клипа.
//   node tools/scenes/make_arm.mjs arm.json
//   node tools/shot.mjs "http://localhost:5173/?debug=1" arm.json shots_arm
import fs from 'node:fs';

const menu = async () => {
  const g = window.__game;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  for (let i = 0; i < 240 && !g.player.model; i++) await sleep(250);
  await sleep(1500);
  return { menu: true, gripReady: g.player.gripReady };
};

const setup = async () => {
  const g = window.__game;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__sleep = sleep;
  g.startGame();
  g.player.health.max = g.player.health.current = 1e9;
  g.manager.intermission = 1e9;
  // прицел зажат, пока window.__aim !== false
  const setAim = g.camera.setAiming.bind(g.camera);
  g.camera.setAiming = () => setAim(window.__aim !== false);
  // window.__view = 'side' — камера слева от героя, иначе — обычная камера игрока
  const upd = g.camera.update.bind(g.camera);
  g.camera.update = (dt, pos) => {
    upd(dt, pos);
    if (window.__view !== 'side') return;
    const c = g.camera.camera;
    const yaw = g.camera.yaw;
    const fx = -Math.sin(yaw), fz = -Math.cos(yaw); // вперёд героя
    const rx = Math.cos(yaw), rz = -Math.sin(yaw); // вправо от героя
    const p = g.player.position;
    c.position.set(p.x - rx * 2.0 + fx * 0.35, p.y + 1.35, p.z - rz * 2.0 + fz * 0.35);
    c.fov = 45;
    c.updateProjectionMatrix();
    c.lookAt(p.x + fx * 0.25, p.y + 1.25, p.z + fz * 0.25);
  };
  const px = -10, pz = -16;
  g.player.position.set(px, g.level.groundHeightAt(px, pz, g.level.baseHeightAt(px, pz) + 0.05), pz);
  g.camera.yaw = 0.6;
  g.camera.pitch = -0.3;
  const bone = (n) => {
    let b = null;
    g.player.model.traverse((o) => { if (!b && o.isSkinnedMesh) b = o.skeleton.bones.find((x) => x.name === n) ?? null; });
    return b;
  };
  window.__wrist = () => {
    const pl = g.player;
    const gun = pl.gun.group;
    const V = gun.position.constructor;
    const l = gun.worldToLocal(bone('mixamorigLeftHand').getWorldPosition(new V()));
    const r = gun.worldToLocal(bone('mixamorigRightHand').getWorldPosition(new V()));
    const f = (v) => [+v.x.toFixed(3), +v.y.toFixed(3), +v.z.toFixed(3)];
    return {
      act: pl.currentAction, grip: +pl.gripWeight.toFixed(2),
      left: f(l), right: f(r), offCm: +(l.distanceTo(pl.gripPos) * 100).toFixed(1),
    };
  };
  // взять ствол i штатно (опустить — подменить — поднять) и дождаться конца смены
  window.__take = async (i) => {
    g.weapon.select(i);
    for (let k = 0; k < 60 && g.weapon.switchT >= 0; k++) await sleep(50);
    await sleep(400);
  };
  await sleep(800);
  return { ok: true };
};

const pose = (view, pitch) => `async () => {
  const g = window.__game;
  window.__view = '${view}';
  g.camera.pitch = ${pitch};
  await window.__sleep(900);
  return { pitch: ${pitch}, ...window.__wrist() };
}`;

const take = (i) => `async () => {
  const g = window.__game;
  window.__view = 'side';
  g.camera.pitch = -0.3;
  await window.__take(${i});
  return { weapon: g.weapon.def.id, ...window.__wrist() };
}`;

const scenes = [
  { name: 'arm_menu', wait: 200, js: menu.toString() },
  { name: 'arm_setup', wait: 100, js: setup.toString() },
];
for (const view of ['aim', 'side']) {
  for (const pitch of [0.35, 0, -0.4, -0.8]) {
    scenes.push({ name: `arm_${view}_${pitch < 0 ? 'm' : 'p'}${Math.round(Math.abs(pitch) * 100)}`, wait: 150, js: pose(view, pitch) });
  }
}
scenes.push(
  ...[0, 1, 2, 3, 4].map((i) => ({ name: `arm_w${i}`, wait: 150, js: take(i) })),
  // перезарядка автомата: кисть отпускает цевьё и идёт к магазину по клипу
  { name: 'arm_reload', wait: 0, js: `async () => { const g = window.__game; await window.__take(0); g.weapon.mags[g.weapon.index] = 3; g.weapon.startReload(); await window.__sleep(900); return window.__wrist(); }` },
  // смена оружия: середина опускания — хват ослаблен
  { name: 'arm_switch', wait: 0, js: `async () => { const g = window.__game; await window.__sleep(2500); g.weapon.select(4); await window.__sleep(170); return { lower: +g.player.weaponLower.toFixed(2), ...window.__wrist() }; }` },
  // дробовик: выстрел, цевьё на полпути назад — кисть едет вместе с ним
  { name: 'arm_pump', wait: 0, js: `async () => { const g = window.__game; await window.__take(2); g.debugShoot(); await window.__sleep(330); return { cycle: +g.player.weaponCycle.toFixed(2), ...window.__wrist() }; }` },
  // на ходу с прицелом вниз — хват держится; бег без прицела и прыжок — поза клипа (grip → 0)
  { name: 'arm_walk', wait: 0, js: `async () => { const g = window.__game; await window.__take(0); window.__view = 'aim'; g.camera.yaw = 0.6 + Math.PI; g.camera.pitch = -0.6; g.input.keys.add('KeyW'); await window.__sleep(700); return window.__wrist(); }` },
  { name: 'arm_run', wait: 0, js: `async () => { const g = window.__game; window.__aim = false; g.input.keys.add('ShiftLeft'); await window.__sleep(700); return window.__wrist(); }` },
  { name: 'arm_jump', wait: 0, js: `async () => { const g = window.__game; g.input.keys.delete('ShiftLeft'); g.input.keys.delete('KeyW'); window.__aim = true; await window.__sleep(500); g.input.pressed.add('Space'); await window.__sleep(250); return { grounded: g.player.grounded, ...window.__wrist() }; }` },
);
fs.writeFileSync(process.argv[2] ?? 'arm.json', JSON.stringify(scenes));
console.log(`сцен: ${scenes.length}`);
