// Камера у рельефа (06.12.2026): луч камеры больше не перебирает треугольники земли —
// рельеф проверяется формулой высоты. Сверка с прежним способом: в тех же точках пускаем
// луч по всем целям уровня вместе с землёй и сравниваем дистанцию камеры.
// Точки: под подпорной стенкой террасы, на пандусе (камера снизу), в нижнем дворе у торца БК,
// на краю террасы над обрывом, на площади (контроль).
//   node make_scenes10.mjs scenes.json
//   node shot_cdp.mjs "http://localhost:5173/?debug=1" scenes.json shots 1280 720
import fs from 'node:fs';

const setup = async () => {
  const g = window.__game;
  for (let i = 0; i < 120 && !g.player.model; i++) await new Promise((r) => setTimeout(r, 250));
  g.startGame();
  g.player.health.max = g.player.health.current = 1e9;
  g.manager.intermission = 1e9;
  for (const z of g.manager.zombies) z.dispose(g.scene);
  g.manager.zombies.length = 0;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__sleep = sleep;
  window.__cam = async (x, z, yaw, pitch) => {
    const L = g.level;
    g.player.position.set(x, L.groundHeightAt(x, z, L.baseHeightAt(x, z) + 0.05), z);
    g.camera.yaw = yaw; g.camera.pitch = pitch;
    await sleep(900);
    const cam = g.camera.camera;
    const V = g.player.position.constructor;
    const fwd = new V();
    cam.getWorldDirection(fwd);
    const pivot = cam.position.clone().addScaledVector(fwd, g.camera.lastDist);
    const rc = g.camera.raycaster;
    rc.set(pivot, fwd.clone().negate());
    rc.far = g.camera.curDist + 0.3;
    const hit = rc.intersectObjects(L.raycastTargets, false)[0];
    const old = hit ? Math.max(hit.distance - 0.25, 0.35) : g.camera.curDist;
    // высота земли под камерой — лучом сверху по всем целям
    rc.set(new V(cam.position.x, cam.position.y + 30, cam.position.z), new V(0, -1, 0));
    rc.far = 60;
    const under = rc.intersectObjects(L.raycastTargets, false)[0];
    return {
      hero: [+g.player.position.x.toFixed(1), +g.player.position.y.toFixed(2), +g.player.position.z.toFixed(1)],
      camDist: +g.camera.lastDist.toFixed(2),
      oldWay: +old.toFixed(2),
      camY: +cam.position.y.toFixed(2),
      groundUnderCam: under ? +under.point.y.toFixed(2) : null,
      clearance: under ? +(cam.position.y - under.point.y).toFixed(2) : null,
    };
  };
  return { targets: g.level.raycastTargets.length, camTargets: g.camera.camTargets().length };
};

const scenes = [
  { name: '100_setup', wait: 50, js: setup },
  // нижний двор в 2 м от подпорной стенки, лицом на юг: камера сзади упирается в стенку и террасу
  { name: '101_under_wall', wait: 200, js: async () => window.__cam(-16, -3.5, Math.PI, 0.35) },
  // пандус с площади вниз, лицом вниз по пандусу, взгляд вверх: камера низко над склоном
  { name: '102_ramp_up', wait: 200, js: async () => window.__cam(-27, -1, Math.PI, 0.9) },
  // нижний двор у западного торца БК, лицом на запад, взгляд вверх: камера к стене и земле двора
  { name: '103_yard_bk', wait: 200, js: async () => window.__cam(-14.5, 3, Math.PI / 2, 0.8) },
  // край террасы, лицом на север, камера над обрывом за спиной
  { name: '104_terrace_edge', wait: 200, js: async () => window.__cam(-16, -6.6, 0, 0.5) },
  // площадь — контроль: ровно, ничего не мешает
  { name: '105_square', wait: 200, js: async () => window.__cam(-15, -13, -Math.PI / 4, 0.6) },
];

fs.writeFileSync(process.argv[2], JSON.stringify(scenes.map((s) => ({ name: s.name, wait: s.wait, js: s.js.toString() })), null, 1));
console.log('scenes:', scenes.length);
