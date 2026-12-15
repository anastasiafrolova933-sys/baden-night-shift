import * as THREE from 'three';
import { MAIN_ONLY_LAYER } from './layers';
import { buildings, firstBarn, lodge } from './BuildingList';
import { cabins } from './ResidenceLayout';
import { terrainHeight } from './Terrain';

const V = THREE.Vector3;

// Тонкие побеги дерена и зимняя осока на открытых участках между
// настилами и верандами. Повторно используем два силуэта на всю карту.
export function understory(lowSpec: boolean) {
  const group = new THREE.Group();
  let seed = 24678;
  const rnd = () => (seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296;
  const clumps: THREE.Matrix4[][] = [[], []];
  function plant(x: number, z: number, scale: number, grass = false) {
    const m = new THREE.Matrix4().makeRotationY(6.28 * rnd());
    m.scale(new V(scale, scale * (.74 + rnd() * .52), scale * (.63 + rnd() * .53)));
    m.setPosition(x, terrainHeight(x, z) - .025, z);
    clumps[+grass].push(m);
  }
  for (const {x,z} of buildings.slice(firstBarn, lodge)) {
    const side = rnd() > .5 ? 1 : -1;
    plant(x + 4.7, z + 4.42, .58 + .28*rnd());
    plant(x + 4.15, z + 4.8, .45, true);
    plant(x + 2.26*side, z + 4.29, .51 + .19*rnd(), true);
    plant(x - 4.1, z + 3.78, .67 + .24*rnd());
    if (!lowSpec) {
      plant(x - 4.67, z + 4.72, .4, true);
      plant(x + side * 4.48, z - 1.94, .94 + .42*rnd());
      plant(x + 3.58, z + 4.95, .25, true);
      plant(x - 1.98, z + 4.32, .36, true);
    }
  }
  for (const {at} of cabins) {
    plant(...at(4.09, 4.24), .73 + .33*rnd());
    plant(...at(3.49, 4.42), .43, true);
    plant(...at(-4.32, 4.29), .46, true);
    plant(...at(-5.38, .56), .62 + .25*rnd());
    if (!lowSpec) plant(...at(-5.30, 1.17), .32, true);
  }
  for (let i=0; i<24; i++) {
    plant(67.85 + .48*rnd(), -58 - 1.21*i, .58 + .74*rnd(), i%3 === 0);
    if (!lowSpec) plant(83 + 3.1*i, -36 - rnd()*6, 1.28 + rnd()*.49);
  }

  const mat = new THREE.MeshLambertMaterial({vertexColors:true, side:THREE.DoubleSide});
  for (const grass of [false, true]) {
    const pos: number[] = [], colors: number[] = [], idx: number[] = [];
    function stalk(a: THREE.Vector3, b: THREE.Vector3, r: number, tip: number, color: THREE.Color) {
      const first = pos.length / 3;
      const axis = b.clone().sub(a).normalize();
      const side = new V(-axis.z, 0, axis.x).normalize();
      const up = new V().crossVectors(axis, side);
      for (let i=0; i<3; i++) {
        const d = side.clone().multiplyScalar(Math.cos(i*2.0944)).addScaledVector(up, Math.sin(i*2.0944));
        for (const end of [0,1]) {
          const p = (end ? b : a).clone().addScaledVector(d, end ? tip : r);
          const shade = .42 + Math.min(.61, p.y * 1.34);
          pos.push(p.x,p.y,p.z);
          colors.push(color.r * shade, color.g * shade, color.b * shade);
        }
        const u = first+i*2, v = first+(i+1)%3*2;
        idx.push(u,v,u+1, v,v+1,u+1);
      }
    }
    const radial = (az: number, r: number, y: number) => new V(Math.cos(az)*r,y,Math.sin(az)*r);
    const frost = new THREE.Color(0xe4e9ef);
    for (let i=0; i<(grass ? (lowSpec ? 26 : 46) : (lowSpec ? 9 : 15)); i++) {
      const az = 2.4*i + rnd()*.45, spread = .11 + .59*rnd(), height = .57 + .48*rnd() - .46*spread;
      const tint = new THREE.Color(grass ? 0xb58a5b : 0x723e2a).multiplyScalar(.44 + rnd()*.86);
      const root = radial(az, spread*.16, -.12);
      const mid = radial(az, spread*.55, height*.56);
      const top = radial(az+.14, spread, height);
      if (grass) {
        stalk(root, mid, .019, .011, tint);
        top.y -= spread*.44;
        stalk(mid, top, .011, .001, tint);
        if (i%6 === 0) stalk(top, top.clone().add(radial(az,.04,.12)), .025, .009, tint.clone().multiplyScalar(1.38));
      } else {
        stalk(root, mid, .022, .012, tint);
        stalk(mid, top, .013, .004, tint);
        for (let j=0; j<(lowSpec ? 2 : 4); j++) {
          const p = mid.clone().lerp(j === 0 ? root : top, j === 0 ? .29 : .205*j);
          const dir = az + (j%2 ? 1 : -1) * (1.1 + .68*rnd());
          const end = p.clone().add(radial(dir,.09 + .12*rnd(),.16+.15*rnd()));
          stalk(p, end, .009, .003, tint);
          const fork = p.clone().lerp(end,.58);
          stalk(fork, fork.clone().add(radial(dir+1.6,.09,.08)), .006, .001, tint);
          if (rnd() < .24) stalk(p.clone().add(new V(0,.01,0)), fork, .022, .008, frost);
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos,3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors,3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    const instances = clumps[+grass];
    const mesh = new THREE.InstancedMesh(geo, mat, instances.length);
    instances.forEach((m, i) => mesh.setMatrixAt(i, m));
    mesh.layers.set(MAIN_ONLY_LAYER);
    mesh.receiveShadow = true;
    mesh.castShadow = !lowSpec;
    group.add(mesh);
  }
  return group;
}
