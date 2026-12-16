import * as THREE from 'three';
import type { P2 } from './Kit';
import { sceneShader } from './SceneLight';
import { applyWorldUV } from './Surfaces';

// Один сантиметр на тексель, общая заготовка для обоих настилов и тропы у ДК.
// Красный — остатки рыхлого снега, зелёный — старая колея, синий — затенение кромок.
const W = 2048, H = 256, metres = W / 100;
let atlas: THREE.DataTexture | undefined;
export function winterTracks() {
  if (atlas) return atlas;
  const depth = new Float32Array(W * H);
  const bytes = new Uint8ClampedArray(W * H * 4);
  let seed = 924731;
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const smooth = THREE.MathUtils.smoothstep;
  const turn = 2 * Math.PI / W;
  const drift = (x:number) => 11 * Math.sin(x * turn * 2) + 6 * Math.sin(x * turn * 5 + 2.1);
  // Несколько проходов в обе стороны. Пятка, свод и носок разнесены вдоль шага.
  for (const [lane, dir, age] of [[-36, 1, .84], [29, -1, .73], [4, 1, .43], [-11, -1, .32], [53, 1, .23]]) {
    let side = 1;
    const steps = 28 + Math.floor(rand() * 5), phase = rand() * 54;
    for (let i = 0; i < steps; i++, side *= -1) {
      const px = (i * W / steps + phase + rand() * 11) | 0;
      const py = (H/2 + lane + drift(px) + side * (8 + 4*rand()) + 6*Math.sin(px*turn*3 + lane) + rand()*4) | 0;
      const slope = .1 * side + (rand() - .5) * .3;
      const weight = age * (.58 + .42 * rand());
      for (let y = -13; y <= 13; y++) for (let x = -21; x <= 21; x++) {
        const u = dir * (x + slope * y), v = y - slope * x;
        const toe = (u-6)*(u-6)/81 + v*v/28;
        const heel = (u+9)*(u+9)/33 + v*v/21;
        const arch = (u+2)*(u+2)/53 + (v-side)*(v-side)/16;
        const d = Math.min(toe,heel,arch) + .21 * (rand() - .5);
        const j = (py+y)*W + ((px+x+W)%W);
        depth[j] = Math.max(depth[j], weight * (1 - smooth(d, .28, 2.12)));
      }
    }
  }
  for (let x = 0; x < W; x++) {
    const a = turn * x, shift = drift(x);
    const left = 79 + Math.sin(7*a)*6 + Math.sin(15*a)*4 + Math.sin(53*a)*2;
    const right = 82 + Math.sin(4*a+1)*9 + Math.cos(11*a)*4 + Math.sin(37*a)*3;
    for (let y = 0; y < H; y++) {
      const j = x+y*W, idx = j*4, off = y-H/2 - shift;
      const grain = rand() - .5;
      const grit = 6*Math.sin(.28*y + Math.sin(a*17)) + 4*Math.sin(.57*y + 53*a) + grain*9;
      const verge = Math.abs(off) - (off < 0 ? left : right) + grit;
      const snow = .26 + .52 * smooth(verge,-16,11) + .2 * smooth(verge,-5,28);
      const packed = depth[j];
      bytes[idx] = 255 * (snow + grain*.14 + grit*.006);
      bytes[idx+1] = 255 * packed;
      bytes[idx+2] = y && y<H-1 ? 128 + 126 * (depth[j-W] - depth[j+W]) : 128;
      bytes[idx+3] = 255;
    }
  }
  atlas = new THREE.DataTexture(new Uint8Array(bytes.buffer),W,H);
  atlas.wrapS = THREE.RepeatWrapping;
  atlas.minFilter = THREE.LinearMipmapLinearFilter;
  atlas.magFilter = THREE.LinearFilter;
  atlas.anisotropy = 4;
  atlas.generateMipmaps = true;
  atlas.needsUpdate = true;
  return atlas;
}

// Основа использует мировые UV плитки. Вторая пара координат следует вдоль дуги
// без скачков на стыках и растяжения следов поперёк дорожки.
export function trailStrip(points:P2[], edges:[P2[],P2[]], y:number) {
  const pos:number[] = [], trail:number[] = [], index:number[] = [];
  let s = 0;
  for (let i=0;i<points.length;i++) {
    if (i) {
      s += Math.hypot(points[i][0]-points[i-1][0], points[i][1]-points[i-1][1]);
      const j = 2*i;
      index.push(j-2,j-1,j, j,j-1,j+1);
    }
    for (let side=0;side<2;side++) {
      const [x,z] = edges[side][i];
      pos.push(x,y,z);
      trail.push(s/metres,side);
    }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('trailUV',new THREE.Float32BufferAttribute(trail,2));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(trail.length),2));
  geo.setIndex(index);
  geo.computeVertexNormals();
  applyWorldUV(geo,new THREE.Vector3(),1.55);
  return geo;
}

export function winterTrail(mat:THREE.MeshStandardMaterial, deck:boolean) {
  const original=mat.onBeforeCompile;
  const key=mat.customProgramCacheKey;
  mat.userData.powder=true;
  mat.customProgramCacheKey=function() { return key.call(this)+'|trod-'+(deck?'deck':'paving'); };
  mat.onBeforeCompile = function(sh,r) {
    if (deck) original.call(this,sh,r);
    else sceneShader(this,sh,r);
    if (!sh.vertexShader.includes('vSlPos')) return;
    if (!deck) {
      sh.vertexShader=sh.vertexShader.replace('#include <common>',
        '#include <common>\nattribute vec2 trailUV; varying vec2 trailCoord;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\ntrailCoord=trailUV;');
    }
    sh.uniforms.winterTrailMap={value:winterTracks()};
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>',
      '#include <common>\nuniform sampler2D winterTrailMap;'+(deck?'':' varying vec2 trailCoord;'))
      .replace('#include <lights_physical_fragment>', `
        vec2 trailSt = ${deck ? `vec2((vSlPos.x + (vSlPos.z < -65. ? 7.72 : 0.)) / ${metres},
          .5 + (vSlPos.z + (vSlPos.z < -65. ? 74. : 56.)) * .4)` : 'trailCoord'};
        vec3 trailWear = texture2D(winterTrailMap,trailSt).rgb;
        float onTop = smoothstep(.83,.96,inverseTransformDirection(nonPerturbedNormal,viewMatrix).y);
        float dents = trailWear.g * onTop;
        float dust = clamp(trailWear.r - .26*dents,0.,1.) * onTop;
        float ridge = (trailWear.b - .502) * onTop;
        // На утоптанном участке сквозь тонкий слой снега проступает основание.
        vec3 newSnow = vec3(.355,.39,.45) * (.93 + .14 * trailWear.r);
        diffuseColor.rgb = mix(diffuseColor.rgb, newSnow, smoothstep(.17,.95,dust)*.93);
        diffuseColor.rgb *= 1. - onTop*.13*(1.-dust) - dents*vec3(.39,.34,.27) + .61*ridge;
        roughnessFactor = mix(roughnessFactor, .84, dust);
        roughnessFactor = mix(roughnessFactor, .47, dents);
        normal = normalize(mix(normal, nonPerturbedNormal, dust*.68));
        #include <lights_physical_fragment>`);
  };
  return mat;
}
