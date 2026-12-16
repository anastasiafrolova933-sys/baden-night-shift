import * as T from 'three';
import { WIND, windGustAt, WIND_GLSL } from '../world/Wind';
import { SKY_LIGHT } from '../world/SkyLight';
import { MAIN_ONLY_LAYER } from '../world/layers';
import type { SurfaceMap } from '../world/SurfaceMap';
import { rng } from '../world/CanvasTexture';

// Только близкие ветви. Один буфер на 6 коротких осыпаний, без объектов на каждую снежинку.
const BURSTS=6;
export class BranchSnow {
  readonly mesh: T.Points;
  private spawn: T.BufferAttribute;
  private nextScan = 0;
  private nextBurst = 0;
  private lastSource = -1;
  private end = -1;
  private count: number;
  private random = rng(391);

  constructor(private sources: readonly T.Vector4[], private surface: Pick<SurfaceMap,'roofed'>, lowSpec:boolean) {
    this.count=lowSpec ? 26 : 58;
    const total=BURSTS*this.count, geo=new T.BufferGeometry();
    this.spawn=new T.BufferAttribute(new Float32Array(total*2),2).setUsage(T.DynamicDrawUsage);
    const positions=new T.BufferAttribute(new Float32Array(total*3),3).setUsage(T.DynamicDrawUsage);
    const seeds=new T.BufferAttribute(new Float32Array(total*4),4);
    for(let i=0;i<total;i++) {
      this.spawn.setXY(i,0,-100);
      seeds.setXYZW(i,this.random()-.5,this.random()-.5,this.random(),this.random());
    }
    geo.setAttribute('position',positions);
    geo.setAttribute('birth',this.spawn);
    geo.setAttribute('seed',seeds);
    const mat=new T.ShaderMaterial({
      uniforms:{...WIND.uniforms,...SKY_LIGHT.uniforms},
      transparent:true,depthWrite:false,
      vertexShader: `
        ${WIND_GLSL}
        attribute vec2 birth;
        attribute vec4 seed;
        varying float opacity;
        void main(){
          float t=uWindTime-birth.y-seed.w*.2;
          float life=1.86+.92*seed.z;
          if(t<0. || t>=life) {
            gl_Position=vec4(2.,2.,2.,1.); gl_PointSize=1.; opacity=0.; return;
          }
          vec3 p=position;
          float power=windTravelAt(p.xz,uWindTime)-windTravelAt(p.xz,uWindTime-t);
          p.xz+=seed.xy*(.27+.47*t)+uWindDir*uWindSpeed*power*(.68+.46*seed.w);
          // Быстрый старт, затем сопротивление воздуха ограничивает скорость.
          float drop=(1.34+.91*seed.w)*(t-.22*(1.-exp(-t/.22)));
          p.y-=drop;
          vec4 view=modelViewMatrix*vec4(p,1.);
          float distanceToEye=length(view.xyz);
          float groundClearance=position.y-birth.x-drop;
          opacity=smoothstep(.0,.13,t)*(1.-smoothstep(life*.65,life,t))
            *smoothstep(.06,.68,groundClearance)*smoothstep(.55,1.8,distanceToEye)
            *(1.-smoothstep(15.,25.,distanceToEye));
          gl_Position=projectionMatrix*view;
          gl_PointSize=clamp((14.+seed.z*22.)/max(1.,-view.z),1.,12.);
        }`,
      fragmentShader: `
        varying float opacity;
        uniform float uSkyLight;
        void main() {
          vec2 uv=2.*gl_PointCoord-1.;
          float a=1.-smoothstep(.0,.99,dot(uv,uv));
          gl_FragColor=vec4(vec3(.74,.83,.94)*(.12+.88*uSkyLight),a*opacity*.75);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`
    });
    this.mesh = new T.Points(geo,mat);
    this.mesh.layers.set(MAIN_ONLY_LAYER);
    this.mesh.frustumCulled=false;
    this.mesh.visible=false;
  }

  update(time:number,eye:T.Vector3) {
    this.mesh.visible = time<this.end;
    if(time<this.nextScan) return;
    this.nextScan=time+.35;
    const start=Math.floor(this.random()*this.sources.length);
    for(let j=0;j<this.sources.length;j++) {
      const i=(start+j)%this.sources.length;
      const {x,y,z,w:base}=this.sources[i];
      if((i===this.lastSource && time<this.end+2) || (x-eye.x)**2+(z-eye.z)**2>21*21 || windGustAt(time,x,z)<1.17) continue;
      if(this.surface.roofed(x,z,base) ||
         this.surface.roofed(x+WIND.dir.x*1.6,z+WIND.dir.y*1.6,base)) continue;
      const positions=this.mesh.geometry.attributes.position;
      for(let n=0;n<this.count;n++) {
        const k=this.nextBurst*this.count+n;
        positions.setXYZ(k,x,y,z);
        this.spawn.setXY(k,base,time);
      }
      this.spawn.needsUpdate=positions.needsUpdate=true;
      this.nextBurst=(this.nextBurst+1)%BURSTS;
      this.lastSource=i;
      this.nextScan=time+.68+this.random()*.48;
      this.end=time+3;
      this.mesh.visible=true;
      return;
    }
  }
}
