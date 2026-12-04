import * as THREE from 'three';

// Небо и его отражения. Купол неба рисует один и тот же шейдер и в сцене, и в
// «карте окружения» (PMREM) — по ней блестят сталь труб и поручней и стекло витражей.

export interface SkyColors {
  top: THREE.ColorRepresentation;
  mid: THREE.ColorRepresentation;
  horizon: THREE.ColorRepresentation;
}

/**
 * Градиент неба по направлению взгляда из камеры (горизонт → зенит), поэтому горизонт
 * не «ездит» при наклоне камеры и одинаково верен для кубической камеры PMREM.
 */
export function createSkyMaterial(c: SkyColors): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      top: { value: new THREE.Color(c.top) },
      mid: { value: new THREE.Color(c.mid) },
      horizon: { value: new THREE.Color(c.horizon) },
    },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vDir = wp.xyz - cameraPosition;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 top;
      uniform vec3 mid;
      uniform vec3 horizon;
      varying vec3 vDir;
      void main() {
        float h = normalize(vDir).y;
        vec3 c = mix(horizon, mid, smoothstep(-0.02, 0.25, h));
        c = mix(c, top, smoothstep(0.25, 0.8, h));
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`,
  });
}

/**
 * Карта окружения для блестящих материалов: небо сверху, снежная земля снизу и тёмная
 * полоса леса у горизонта. Считается один раз при старте (несколько миллисекунд).
 */
export function makeEnvironmentMap(renderer: THREE.WebGLRenderer, sky: SkyColors): THREE.Texture {
  const scene = new THREE.Scene();
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), createSkyMaterial(sky)));
  const ground = new THREE.Mesh(
    new THREE.CircleGeometry(60, 32).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: 0x9ea6b0 })
  );
  ground.position.y = -1.6;
  scene.add(ground);
  const forest = new THREE.Mesh(
    new THREE.CylinderGeometry(45, 45, 9, 32, 1, true),
    new THREE.MeshBasicMaterial({ color: 0x1c2621, side: THREE.BackSide })
  );
  forest.position.y = 2.5;
  scene.add(forest);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(scene, 0.02, 0.1, 120);
  pmrem.dispose();
  return target.texture;
}
