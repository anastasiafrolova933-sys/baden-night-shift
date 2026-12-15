import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { Kit } from './Kit';
import type { Surfaces } from './Surfaces';
import { sceneShader } from './SceneLight';

// Износ досок у входа. На проступях снег остаётся у краёв и между следами,
// а в центре тёмная мокрая древесина даёт узкий блик.
function porchWood(s: Surfaces, x: number, z: number) {
  const mat = s.material('larch').clone();
  mat.vertexColors = true;
  mat.roughness = .91;
  mat.normalScale.setScalar(.68);
  s.shine(mat);
  mat.onBeforeCompile = (sh, renderer) => {
    sceneShader(mat, sh, renderer);
    if (!sh.vertexShader.includes('vSlPos')) return;
    sh.uniforms.porchOrigin = {value: new THREE.Vector2(x,z)};
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec2 porchOrigin;')
      .replace('#include <color_fragment>', `
        #include <color_fragment>
        vec2 p = vSlPos.xz - porchOrigin;
        float barnWet = 0., barnIce = 0.;
        #ifdef SL_WEAR
          float flecks = slNoise(p * 61.) - .5;
          float grain = slNoise(p * vec2(7.0, 25.0)) * .34 + slNoise(p * 4.2) * .66 + flecks * .45;
          float drift = smoothstep(.44,1.15,abs(p.x) + .42 * (grain - .48));
          float edge = smoothstep(3.43,4.14,p.y);
          float steps = smoothstep(4.,4.18,p.y);
          float up = smoothstep(.32,.85,inverseTransformDirection(normalize(vNormal),viewMatrix).y);
          barnWet = edge * (.6 + .4 * grain);
          barnIce = up * edge * smoothstep(.38,.82,drift * .65 + grain * .57 + steps * .047);
          diffuseColor.rgb *= 1. - .32 * barnWet;
          diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.76,.815,.9) * (.80 + grain * .26 + .1 * flecks),barnIce);
        #endif
      `)
      .replace('#include <roughnessmap_fragment>', `
        #include <roughnessmap_fragment>
        roughnessFactor = mix(mix(roughnessFactor, .235, barnWet), .84, barnIce);
      `);
  };
  return mat;
}

function ambientContact() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  const fade = ctx.createRadialGradient(32,32,1,32,32,32);
  fade.addColorStop(0,'rgba(9,12,22,.86)');
  fade.addColorStop(.38,'rgba(14,17,28,.48)');
  fade.addColorStop(1,'rgba(17,21,32,0)');
  ctx.fillStyle = fade;
  ctx.fillRect(0,0,64,64);
  return new THREE.MeshBasicMaterial({
    map: new THREE.CanvasTexture(canvas), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1,
  });
}

// Дом № 1 обращён к +Z. Координаты отсчитываются от уровня дорожки.
// Привязка материалов к стадиям позволяет убирать окантовки вместе с их опорами.
export function finishBarn(k: Kit, s: Surfaces, x: number, y: number, z: number) {
  const timber = porchWood(s,x,z);
  const post = s.material('larch').clone();
  post.vertexColors = true;
  post.userData.fall = 2;
  const fascia = post.clone();
  fascia.userData.fall = 3;
  const metal = new THREE.MeshStandardMaterial({vertexColors:true, roughness:.39, metalness:.53});
  metal.userData.fall = 2;
  metal.userData.hit = 'metal';
  metal.userData.noWear = true;
  const roof = metal.clone();
  roof.userData.fall = 3;
  const siding = metal.clone();
  siding.userData.fall = 4;
  siding.roughness = .64;
  for (const mat of [metal,roof,siding]) s.shine(mat);
  const snow = s.material('snow').clone();
  snow.userData.fall = 2;
  const contact = ambientContact();
  const iron = 0x343943, zinc = 0x979994, bronze = 0xb78251;
  const add = (mat: THREE.Material, geo: THREE.BufferGeometry, u: number, h: number, v: number, tint: number) => {
    if (mat.vertexColors) k.paint(geo,tint);
    k.S.add(mat,geo.translate(x+u,y+h,z+v),mat === timber,mat !== contact && mat !== metal && mat !== siding && mat !== snow);
  };
  let n = 0;
  function block(mat: THREE.Material, tint: number, u: number, h: number, v: number,
                 w: number, ht: number, depth: number, bevel = 0, angle = 0) {
    const geo = bevel ? new RoundedBoxGeometry(w,ht,depth,1,bevel) : new THREE.BoxGeometry(w,ht,depth);
    if (mat === timber || mat === post || mat === fascia) {
      // Берём полосу одной доски из 11 на текстуре. Волокна тянутся вдоль длинной оси.
      const pos = geo.attributes.position, uv = geo.attributes.uv;
      const start = ++n * .618034, band = ((n * 7) % 11 + .5) / 11;
      for (let j = 0; j < pos.count; j++) {
        const a = pos.getX(j), b = pos.getY(j), c = pos.getZ(j);
        const along = ht > w && ht > depth ? b : depth > w ? c : a;
        const cross = ht > w && ht > depth ? a/w + c/depth : b/ht + (depth > w ? a/w : c/depth);
        uv.setXY(j,start + along / 2.26,band + .036 * cross);
      }
    }
    if (angle) geo.rotateZ(angle);
    add(mat,geo,u,h,v,tint);
  }
  function stud(u: number, h: number, v: number, side = 0, mat = metal) {
    const geo = new THREE.CylinderGeometry(.017,.021,.015,6).rotateX(Math.PI/2);
    if (side) geo.rotateY(side*Math.PI/2);
    add(mat,geo,u,h,v,zinc);
  }
  function shadow(u: number, h: number, v: number, w: number, d: number) {
    add(contact,new THREE.PlaneGeometry(w,d).rotateX(-Math.PI/2),u,h,v,0);
  }
  // Ступени, свесы и тёмные швы. Верхняя отметка остаётся ровно +0,63 м.
  const stain = [0xffe6ce,0xecccb3,0xe2c6af,0xffeee0,0xeecfba];
  for (let j=0; j<3; j++) {
    const h = (j+1)*.21, v = 5.25-j*.5;
    block(timber,0xd4b79f,0,h-.149,v,2.1,.195,.472,.009);
    for (let i=0; i<3; i++)
      block(timber,stain[(j*3+i)%5],0,h-.028,v+.015+(i-1)/6,2.17,.056,.16,.009);
    for (const sign of [-1,1]) {
      stud(sign*.966,h-.117,v+.24,0,siding);
      block(timber,0xb99780,sign*1.056,h-.154,v,.035,.178,.472,.006);
    }
  }
  for (let j=0; j<11; j++) {
    const v = 4-(j+.5)*.16, seam = [-1.76,.86,-.55,1.87][j%4];
    for (const [a,b] of [[-3.22,seam],[seam,3.22]])
      block(timber,stain[(j+(a> -3?2:0))%5],(a+b)/2,.605,v,b-a-.006,.05,.154,.006);
  }
  block(timber,0xf5dbc1,0,.485,4.017,6.45,.184,.049,.008);
  block(siding,iron,0,.399,4.03,6.45,.03,.046);
  shadow(0,-.134,2.48,8.4,4.55);
  shadow(0,-.133,4.68,3.44,2.76);
  // Направляющая дверей, обвязка и уплотнения остекления.
  for (const h of [.687,3.064]) block(metal,0x44464a,0,h,2.352,5.64,.081,.05,.009);
  for (let j=0; j<=5; j++) {
    const u = (j-2.5)*1.124;
    block(metal,0x292a2d,u,1.868,2.34,.066,2.32,.031,.007);
    block(metal,0x57595b,u-.016,1.868,2.356,.012,2.31,.009);
  }
  for (const h of [1.451,1.92]) block(metal,bronze,.455,h,2.397,.062,.047,.025,.007);
  block(metal,0x57493c,.456,1.69,2.402,.041,.53,.056,.012);
  block(post,0xfbe0c4,0,3.155,2.263,5.88,.111,.14,.012);
  // Вершина фронтона и узел примыкания стропил к стойкам.
  block(roof,iron,0,4.728,4.6,.19,.25,.041,.013);
  for (const h of [4.67,4.79]) stud(0,h,4.624,0,roof);
  for (const sign of [-1,1]) {
    const u = sign*3.01;
    const theta = -sign*Math.atan(.36);
    block(fascia,0xffefda,sign*1.8,4.168,4.57,3.824,.156,.051,.011,theta);
    block(roof,0x454954,sign*1.8,4.279,4.579,3.86,.079,.065,.01,theta);
    for (const r of [.22,1.09,2.18,3.03,3.48]) stud(r*sign,4.811-r*.36,4.599,0,roof);
    block(post,0xf8d9bc,u,2.105,3.85,.19,2.95,.19,.012);
    block(post,0xffe4c9,sign*2.7,3.096,3.875,.97,.135,.137,.012,-sign*.787);
    block(post,0xeacdb5,sign*2.086,3.47,4.025,2.078,.155,.056,.009);
    // Воронёная сталь, накладки и болты на концах балок.
    for (const h of [.76,3.486]) {
      block(metal,iron,u,h,3.85,.214,.245,.21,.01);
      for (const delta of [-.068,.068]) {
        stud(u,h+delta,3.96);
        stud(u+.112*sign,h+delta,3.85,sign);
      }
    }
    block(metal,iron,u,.659,3.85,.269,.059,.265,.009);
    block(metal,iron,u,2.83,3.956,.145,.186,.018,.006);
    stud(u,2.815,3.97);
    block(metal,iron,u,3.501,4.065,.233,.236,.026,.008);
    for (const dh of [-.057,.057]) stud(u,3.49+dh,4.083);
    shadow(u,.634,3.847,.79,.69);
    // Внутренние опоры основания остаются до разрушения стен.
    for (const v of [3.66,1.98,-2.81]) {
      block(siding,iron,sign*2.55,.105,v,.185,.58,.185);
      block(siding,iron,sign*2.55,-.099,v,.276,.14,.274);
      shadow(sign*2.55,-.134,v,1.25,1.23);
    }
    for (const v of [1.97,3.83]) {
      shadow(u,-.134,v,1.4,1.33);
      block(metal,iron,u,-.091,v,.217,.138,.222,.013);
    }
    // Стойки и тросы не пересекают проход на крыльцо.
    const tip = 1.13*sign;
    block(post,0xf9dbb9,tip,1.165,3.87,.123,1.07,.123,.012);
    block(metal,iron,tip,.712,3.87,.155,.161,.155,.009);
    block(metal,iron,tip,1.651,3.87,.141,.129,.15,.009);
    for (const h of [.725,1.653]) stud(tip,h,3.949);
    for (const h of [.914,1.158,1.402]) {
      block(metal,0x565b62,sign*2.07,h,3.87,1.85,.031,.031);
      block(metal,0x565b62,u,h,3.08,.031,.031,1.67);
      block(metal,zinc,sign*1.226,h,3.87,.074,.044,.044);
    }
    block(post,0xffeddc,sign*2.046,1.683,3.87,1.973,.099,.151,.016);
    block(post,0xf2d6c3,u,1.683,3.058,.151,.099,1.655,.016);
    block(snow,0,sign*2.092,1.741,3.87,1.65,.026,.123,.012);
    block(snow,0,u,1.743,3.076,.125,.027,1.284,.013);
    // Колпаки светильников над входом.
    const lx = 1.62*sign;
    add(metal,new THREE.CylinderGeometry(.061,.177,.113,16),lx,3.373,3.14,iron);
    add(metal,new THREE.CylinderGeometry(.178,.174,.022,16),lx,3.317,3.14,bronze);
    add(metal,new THREE.CylinderGeometry(.069,.051,.035,12),lx,3.153,3.14,iron);
    // Профиль фасада, отлив с инеем, утапливаемые боковые рамы.
    for (let j=0; j<32; j++) {
      const v = -3.72 + j*.1875;
      const cut = v > -2.675 && v < -.03;
      const strips = cut ? [[.53,1.105],[2.774,3.47]] : [[.53,3.47]];
      for (const [lo,hi] of strips)
        block(siding,0x444854,sign*3.14,(lo+hi)/2,v,.023,hi-lo,.022);
      if (j%3 === 0) for (const h of [.652,3.26]) stud(sign*3.155,h,v,sign,siding);
    }
    for (const v of [-2.552,-.148]) {
      block(post,0xf2d9bf,sign*3.217,1.94,v,.195,1.5,.117,.011);
      block(metal,iron,sign*3.298,1.94,v,.058,1.485,.061,.008);
    }
    for (const h of [1.23,2.665]) {
      block(metal,0x414951,sign*3.296,h,-1.35,.105,.065,2.44,.008);
      for (const v of [-2.52,-.18]) stud(sign*3.356,h,v,sign);
    }
    block(metal,0x494e56,sign*3.27,1.939,-1.35,.096,1.413,.068,.011);
    block(snow,0,sign*3.271,2.783,-1.35,.204,.062,2.66,.03);
    block(snow,0,sign*3.319,1.208,-1.35,.117,.043,2.11,.02);
  }
}
