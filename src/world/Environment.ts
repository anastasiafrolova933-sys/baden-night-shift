import * as THREE from 'three';
import { clouds } from './WinterAir';
import { WIND } from './Wind';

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
 * С 07.12.2026 ночь (Night.ts) добавляет звёзды, луну и зарю у горизонта; по умолчанию их нет —
 * карта отражений (makeEnvironmentMap) остаётся вечерней.
 */
export function createSkyMaterial(c: SkyColors): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      veil: { value: clouds() },
      clock: WIND.uniforms.uWindTime,
      top: { value: new THREE.Color(c.top) },
      mid: { value: new THREE.Color(c.mid) },
      horizon: { value: new THREE.Color(c.horizon) },
      /** Заря: rgb — цвет (линейный, уже со силой), направление — glowDir (по горизонтали). */
      glow: { value: new THREE.Color(0, 0, 0) },
      glowDir: { value: new THREE.Vector3(1, 0, 0) },
      /** Звёзды 0…1. */
      stars: { value: 0 },
      /** Луна: xyz — направление на неё, w — видимость 0…1. */
      moon: { value: new THREE.Vector4(0, 1, 0, 0) },
    },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vDir = wp.xyz - cameraPosition;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D veil;
      uniform float clock;
      uniform vec3 top;
      uniform vec3 mid;
      uniform vec3 horizon;
      uniform vec3 glow;
      uniform vec3 glowDir;
      uniform float stars;
      uniform vec4 moon;
      varying vec3 vDir;
      float skyHash(vec3 p) {
        p = fract(p * 0.1031);
        p += dot(p, p.zyx + 31.32);
        return fract((p.x + p.y) * p.z);
      }
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 c = mix(horizon, mid, smoothstep(-0.02, 0.25, h));
        c = mix(c, top, smoothstep(0.25, 0.8, h));
        // заря: тёплая полоса у горизонта, ярче со стороны солнца
        if (glow.r + glow.g + glow.b > 0.0) {
          vec2 az = normalize(d.xz + vec2(1e-5));
          float s = max(dot(az, normalize(glowDir.xz + vec2(1e-5))), 0.0);
          c += glow * (1.0 - smoothstep(-0.04, 0.4, h)) * (0.3 + 0.7 * s * s * s);
        }
        // Тонкая облачность с разной скоростью двух слоёв и подсветкой со стороны зари.
        vec2 uv = d.xz / (max(d.y, 0.) + .128) * .19;
        vec2 wind = vec2(.00091,.00034) * clock;
        float large = texture2D(veil, uv - wind).r;
        float grain = texture2D(veil, uv * 3.2 - wind * 1.65).r;
        float haze = smoothstep(.44, .75, .74 * large + .26 * grain) * smoothstep(.012,.19,h);
        float rim = smoothstep(.21,.76,grain) * (1. - smoothstep(.52,.91,large));
        vec3 cloud = mix(horizon, mid, .32) * (.8 + .44 * rim);
        c = mix(c, cloud + glow * .25, haze * .72);
        // звёзды: в ячейке сетки на сфере — одна (или ни одной); не мельче пикселя — не мерцают
        if (stars > 0.0 && h > 0.0) {
          vec3 q = d * 150.0;
          vec3 cell = floor(q);
          float r = skyHash(cell);
          if (r > 0.97) {
            vec3 sp = cell + 0.5 + 0.3 * (vec3(skyHash(cell + 1.7), skyHash(cell + 3.1), skyHash(cell + 5.3)) - 0.5);
            float b = (r - 0.97) / 0.03;
            // своя величина звезды; на мелком экране пятно не меньше пикселя, свет делится на всё пятно
            float r0 = 0.15 + 0.1 * b;
            float rad = max(r0, 0.6 * length(fwidth(q)));
            float k = (1.0 - smoothstep(0.0, rad, length(q - sp))) * (0.3 + 0.7 * b * b) * (r0 * r0) / (rad * rad);
            c += vec3(0.86, 0.9, 1.0) * k * stars * (1. - haze * .88) * smoothstep(0.03, 0.3, h);
          }
        }
        // луна: диск с краем темнее и пятнами, вокруг — мягкое сияние
        if (moon.w > 0.0) {
          float m = max(dot(d, moon.xyz), 0.0);
          float disc = smoothstep(0.99982, 0.99988, m);
          if (disc > 0.0) {
            vec3 u = normalize(cross(moon.xyz, vec3(0.0, 1.0, 0.0)));
            vec3 v = cross(u, moon.xyz);
            vec2 l = vec2(dot(d, u), dot(d, v)) / 0.0187;
            float spots = 0.82 + 0.18 * smoothstep(0.1, 0.5, length(l - vec2(0.25, 0.2))) * smoothstep(0.05, 0.35, length(l + vec2(0.3, 0.1)));
            float limb = sqrt(max(1.0 - dot(l, l), 0.0));
            c = mix(c, vec3(0.95, 0.93, 0.86) * spots * (0.75 + 0.25 * limb), disc * moon.w);
          }
          c += vec3(0.32, 0.38, 0.5) * (pow(m, 2000.0) * 0.5 + pow(m, 60.0) * 0.08) * moon.w;
        }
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
