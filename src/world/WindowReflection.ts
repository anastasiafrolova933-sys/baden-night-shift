import * as THREE from 'three';
import type { Buildings } from './Buildings';
import type { P2 } from './Kit';

type Facade = {
  owner: number;
  bounds: THREE.Sphere;
  normal: THREE.Vector3;
  width: number;
  height: number;
  range: number;
};

// Рисуем только прямоугольник ближайшего
// видимого витража. Дальние окна по-прежнему используют панораму леса.
export class WindowReflection {
  readonly uniforms = {
    windowView: { value: null as THREE.Texture | null },
    windowClip: { value: new THREE.Matrix4() },
    windowPlane: { value: new THREE.Vector4() },
    windowMix: { value: 0 },
  };
  private faces: Facade[] = [];
  private active?: Facade;
  private target?: THREE.WebGLRenderTarget;
  private view = new THREE.PerspectiveCamera();
  private frustum = new THREE.Frustum();
  private projection = new THREE.Matrix4();
  private eye = new THREE.Vector3();
  private offset = new THREE.Vector3();
  private last = -Infinity;
  private tick = -Infinity;
  private weight = 0;

  constructor(private secondary = false) {}

  add(owner: number, [x, z]: P2, y: number, [nx, nz]: P2, width: number, height: number) {
    const bounds = new THREE.Sphere(new THREE.Vector3(x, y, z), Math.hypot(width, height) * .5);
    this.faces.push({ owner, bounds, normal: new THREE.Vector3(nx, 0, nz).normalize(),
      width: width + .32, height: height + .28, range: owner === 2 ? 31 : 18 });
  }

  update(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera,
    buildings: Buildings, water: THREE.Object3D | undefined, enabled: boolean, photo: boolean, defer = false, now = performance.now()) {
    const u = this.uniforms;
    u.windowMix.value = 0;
    u.windowView.value = null;
    // Do not sample one facade's render target on the next wall. Fade via the
    // forest panorama while reusing the same texture and secondary pass budget.
    const dt = Math.min(60, Math.max(0, now-this.tick));
    this.tick=now;
    if (!enabled) { this.active = undefined; this.weight = 0; return; }
    camera.updateMatrixWorld();
    this.eye.setFromMatrixPosition(camera.matrixWorld);
    this.frustum.setFromProjectionMatrix(this.projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    let best = 0, dist = 0, depth = 0;
    let face: Facade | undefined, previousVisible=false;
    for (const f of this.faces) {
      if (buildings.parts[f.owner].stage) continue;
      const delta = this.offset.subVectors(this.eye, f.bounds.center);
      const d = delta.length(), side = delta.dot(f.normal);
      if (d >= f.range || side < .23 || !this.frustum.intersectsSphere(f.bounds)) continue;
      if(f===this.active) previousVisible=true;
      const score = f.width * f.height * side / (d * d * d) * (f === this.active ? 1.18 : 1);
      if (score > best) { best = score; face = f; dist = d; depth = side; }
    }
    if (!face) { this.active = undefined; this.weight=0; return; }
    if (!photo && face !== this.active && previousVisible && this.weight>0) {
      this.weight = Math.max(0,this.weight-dt/155);
      u.windowView.value=this.target!.texture;
      u.windowMix.value=this.weight;
      return false;
    }
    if (face !== this.active) this.weight=0;
    const v = this.view, center = face.bounds.center, n = face.normal;
    this.eye.addScaledVector(n, -2 * depth);
    const moved = v.position.distanceToSquared(this.eye) > .0001;
    const interval = moved ? (this.secondary ? 110 : 75) : 240;
    let refreshed = false;
    if (photo || face !== this.active || (now - this.last > (defer ? interval * 2 : interval))) {
      refreshed = true;
      this.target ??= new THREE.WebGLRenderTarget(this.secondary ? 384 : 640, this.secondary ? 256 : 336, {
        type: renderer.extensions.has('EXT_color_buffer_float') ? THREE.HalfFloatType : THREE.UnsignedByteType,
      });
      // Глаз за стеклом. Асимметричная пирамида проходит через четыре угла окна.
      // Ближняя плоскость срезает всё внутри дома, включая само стекло.
      v.position.copy(this.eye);
      v.layers.mask = camera.layers.mask;
      v.lookAt(this.offset.copy(this.eye).add(n));
      v.updateMatrixWorld();
      const p = this.offset.copy(center).applyMatrix4(v.matrixWorldInverse);
      v.near = depth + .07;
      v.far = camera.far + depth;
      const k = v.near / depth, w = face.width / 2, h = face.height / 2;
      v.projectionMatrix.makePerspective((p.x-w)*k, (p.x+w)*k, (p.y+h)*k, (p.y-h)*k, v.near, v.far);
      v.projectionMatrixInverse.copy(v.projectionMatrix).invert();
      u.windowClip.value.multiplyMatrices(v.projectionMatrix, v.matrixWorldInverse);
      u.windowPlane.value.set(n.x, 0, n.z, -n.dot(center));
      const prev = renderer.getRenderTarget(), shadows = renderer.shadowMap.needsUpdate;
      const visible = water?.visible;
      try {
        // Без вложенного отражения воды и повторного расчёта теней.
        if (water) water.visible = false;
        renderer.shadowMap.needsUpdate = false;
        renderer.setRenderTarget(this.target);
        renderer.render(scene, v);
      } finally {
        renderer.setRenderTarget(prev);
        renderer.shadowMap.needsUpdate = shadows;
        if (water) water.visible = !!visible;
      }
      this.active = face;
      this.last = photo ? -Infinity : now;
    }
    u.windowView.value = this.target!.texture;
    const amount = (1-THREE.MathUtils.smoothstep(dist/face.range,.58,1))
      * THREE.MathUtils.smoothstep(depth,.23,1.22);
    this.weight = photo ? amount : Math.min(amount, this.weight+dt/235);
    u.windowMix.value = this.weight;
    return refreshed;
  }
}
