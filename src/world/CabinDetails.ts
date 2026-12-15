import * as THREE from 'three';
import type { Surfaces } from './Surfaces';

type Place = (m: THREE.Material, u: number, y: number, v: number, w: number, h: number, d: number) => void;

// Матовая стена ниши. Мягкое освещение запечено в общей текстуре, мебель стоит перед ней.
function backdrop() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const g = c.getContext('2d')!;
  const wash = g.createLinearGradient(0, 0, 0, 512);
  wash.addColorStop(0, '#462617');
  wash.addColorStop(.055, '#ba7951');
  wash.addColorStop(.55, '#9d6242');
  wash.addColorStop(1, '#39231f');
  g.fillStyle = wash;
  g.fillRect(0, 0, 1024, 512);
  for (const x of [165, 805]) {
    const light = g.createRadialGradient(x, 78, 4, x, 78, 319);
    light.addColorStop(0, 'rgba(255,244,197,.96)');
    light.addColorStop(.45, 'rgba(255,200,112,.54)');
    light.addColorStop(1, 'rgba(254,165,85,0)');
    g.fillStyle = light;
    g.fillRect(0, 0, 1024, 512);
  }
  for (let x = 0; x < 1024; x += 22) {
    g.fillStyle = 'rgba(47,20,7,.31)';
    g.fillRect(x, 0, 2, 512);
    g.fillStyle = 'rgba(255,236,190,.19)';
    g.fillRect(x + 2, 0, 1, 512);
  }
  for (const x of [0, 824]) {
    for (let i = 0; i < 200; i++) {
      const t = .5 + .5 * Math.sin(i * .21 + Math.cos(i * .11));
      g.fillStyle = 'rgba(47,24,16,' + (.17 + .68 * t * t) + ')';
      g.fillRect(x + i, 0, 1, 512);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export class CabinDetails {
  private back = new THREE.MeshStandardMaterial({
    color: 0x3f261c, emissive: 0xffe6c6, emissiveMap: backdrop(), emissiveIntensity: 1.55,
  });
  private frame = new THREE.MeshStandardMaterial({ color: 0x26262a, metalness: .36, roughness: .39 });
  private upholstery = new THREE.MeshStandardMaterial({ color: 0xbba38e, roughness: 1 });
  private fabric = new THREE.MeshStandardMaterial({ color: 0x3d5952, roughness: 1 });
  private lamp = new THREE.MeshBasicMaterial({ color: 0xffdc9e });
  private beam = this.s.material('larch', 0xffe1b4).clone();
  private glass = this.s.cabinGlass(false);
  constructor(private s: Surfaces) {
    this.s.shine(this.back);
    this.back.userData.panelUV = true;
    this.lamp.userData.fall = 1;
    this.back.emissiveIntensity=.87;
    this.fabric.emissive.setHex(0x102120);
    this.upholstery.emissive.setHex(0x382c23);
    this.beam.userData.fall = this.frame.userData.fall = 2;
  }

  // Глубина от передней кромки до задника 1,5 м. Нумерация меняет расстановку мебели.
  lounge(place: Place, id: number, center: number, z: number, base: number, width: number, height: number, depth: number) {
    const side = id % 2 ? 1 : -1;
    const b: Place = (m, u, y, v, w, h, d) => place(m, center + u * side, base + y, z + v - (v < -.7 ? depth : 0), w, h, d);
    const pitch = width / 5;
    const backdropZ = -1.5;
    b(this.back, 0, 0, backdropZ, width, height, .025);
    b(this.beam, 0, 0, backdropZ + .035, width, .085, .06);
    for(const side of [-1,1]) {
      b(this.beam, side*(width/2-.14), 0, backdropZ+.04, .18, height, .105);
      for(let j=0;j<4;j++) b(this.frame,side*(width/2-.29-.052*j),0,backdropZ+.038,.023,height,.065);
    }
    // Деревянные откосы и тёмные уплотнения раздвижного остекления.
    for (const i of [-1, 1]) {
      b(this.beam, i * (width / 2 + .075), -.04, -.055, .15, height + .16, .245);
      b(this.frame, i * width / 2, 0, .016, .053, height, .082);
    }
    for (const y of [0, height - .064]) b(this.frame, 0, y, .012, width, .064, .095);
    for (let i = -2; i <= 2; i++) {
      b(this.glass, i * pitch, .05, 0, pitch - .023, height - .11, .018);
      if (i !== 2) b(this.frame, (i + .5) * pitch, .04, .015, .049, height - .08, .071);
    }
    b(this.frame, 0, height - .45, .012, width, .043, .063);
    b(this.frame, pitch * .405, .78, .092, .04, .54, .045);
    for (const y of [.8, 1.27]) b(this.frame, pitch * .405, y, .06, .038, .036, .107);
    // Реальные силуэты мебели и подвесного светильника за стеклом.
    place(this.fabric, center, base+.002, z-.1-depth/2, 3.45, .012, Math.min(1.7,depth-.25));
    b(this.fabric, -.53, 0, -.88, 2.07, .10, .68);
    b(this.fabric, -.53, .095, -.88, 2.18, .32, .77);
    b(this.upholstery, -.53, .4, -1.2, 2.18, .46, .18);
    for (const i of [-1, 0, 1]) b(this.upholstery, -.53 + i * .704, .385, -.83, .69, .14, .61);
    for (const u of [-1.52, .46]) b(this.fabric, u, .27, -.87, .21, .4, .77);
    b(this.fabric, -.85, 1.04, -1.465, 1.07, .78, .048);
    b(this.upholstery, -.85, 1.1, -1.428, .96, .65, .025);
    b(this.fabric, -.85, 1.15, -1.403, .81, .38, .026);
    b(this.beam, 1.36, .51, -.91, 1.06, .075, .58);
    for (const u of [.93, 1.79]) b(this.frame, u, 0, -.91, .062, .51, .49);
    b(this.frame, 1.34, 1.61, -.9, .022, height - 1.61, .019);
    b(this.frame, 1.34, 1.56, -.9, .56, .11, .36);
    b(this.lamp, 1.34, 1.49, -.9, .47, .07, .28);
  }
}
