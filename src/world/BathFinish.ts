import * as T from 'three';
import { sceneShader } from './SceneLight';

// One planar reflection for the storey occupied by the camera. The pool pass
// writes these uniforms before the opaque floor is drawn.
export class BathFinish {
  readonly uniforms = {
    bkView: { value: null as T.Texture | null },
    bkClip: { value: new T.Matrix4() },
    bkHeight: { value: -50 },
  };
  private noise?: T.DataTexture;
  get grain() { return this.noise ??= wetNoise(); }

  porcelain(base:T.Texture) {
    const m = new T.MeshStandardMaterial({map:base, color:0xf9e9d8, roughness:.56, emissive:0x231b13});
    m.userData.noWear=true;
    m.customProgramCacheKey=()=> 'bath-porcelain-v1';
    m.onBeforeCompile=(sh,renderer)=>{
      sceneShader(m,sh,renderer);
      if(!sh.vertexShader.includes('vSlPos')) return;
      Object.assign(sh.uniforms,this.uniforms,{bkNoise:{value:this.grain}});
      sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
        uniform sampler2D bkNoise;
        uniform sampler2D bkView;
        uniform mat4 bkClip;
        uniform float bkHeight;`)
        .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
          vec2 coords = vSlPos.xz;
          vec4 film = texture2D(bkNoise,coords*.176);
          vec4 speck = texture2D(bkNoise,coords*.97);
          vec2 seam = abs(fract(vMapUv*vec2(2.,1.)+vec2(0.,step(.5,fract(vMapUv.x))*.5)+.5)-.5);
          float seamDist = min(seam.x*.6,seam.y*1.2);
          float joint = 1.-smoothstep(.0008,.003+fwidth(seamDist)*.65,seamDist);
          float reach = 1.-smoothstep(8.,22.,length(cameraPosition-vSlPos));
          float flatFace = step(.95,inverseTransformDirection(normalize(vNormal),viewMatrix).y);
          float sheen = smoothstep(.47,.61,film.r*.77+speck.r*.19+film.g*.09);
          float water = flatFace * (1.-.78*joint)*(.12+.88*sheen);
          diffuseColor.rgb *= (.94+speck.b*.11+film.g*.04-.125*water)*(1.-.22*joint);
          roughnessFactor = mix(.56+speck.g*.11,.115,water);
        `)
        .replace('#include <opaque_fragment>',`
          if (reach>.001 && flatFace>.5 && abs(vSlPos.y-bkHeight)<.21) {
            vec4 p = bkClip*vec4(vSlPos,1.);
            vec2 tc = p.xy/max(.001,p.w);
            vec2 edge = min(tc,1.-tc);
            float fade = reach*smoothstep(.002,.055,min(edge.x,edge.y));
            vec2 wobble = (film.gb-.5)*.021 + (speck.rg-.5)*.009;
            tc += wobble*(1.3-.82*water);
            vec2 b = vec2(.003,.007)*(1.-water*.85);
            vec3 rays = .4*texture2D(bkView,tc).rgb +
              .15*(texture2D(bkView,tc+b).rgb + texture2D(bkView,tc-b).rgb
                 + texture2D(bkView,tc+vec2(-b.x,b.y)).rgb+texture2D(bkView,tc+vec2(b.x,-b.y)).rgb);
            float grazing = pow(1.-clamp(normalize(cameraPosition-vSlPos).y,0.,1.),3.);
            float fresnel = (.10+.53*grazing)*(.12+.88*water);
            outgoingLight=mix(outgoingLight,rays/(1.+.18*rays),fade*fresnel);
          }
          #include <opaque_fragment>`);
    };
    return m;
  }
}

// Seamless multi-scale moisture, fine grain and beading. No per-fragment noise loops.
function wetNoise() {
  const size=256,n=size*size, bytes=new Uint8Array(n*4);
  let seed=34187;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const grid=Float32Array.from({length:n},rand);
  const curve=(x:number)=>x*x*(3-2*x);
  const lerp=(a:number,b:number,t:number)=>a+t*(b-a);
  function sample(x:number,y:number,nx:number,ny=nx) {
    const a=x*nx/size,b=y*ny/size,u=a|0,v=b|0;
    const i=u+v*size,j=(u+1)%nx+v*size,k=u+(v+1)%ny*size,l=(u+1)%nx+(v+1)%ny*size;
    const t=curve(a-u);
    return lerp(lerp(grid[i],grid[j],t),lerp(grid[k],grid[l],t),curve(b-v));
  }
  for(let y=0;y<size;y++) for(let x=0;x<size;x++) {
    const k=4*(x+y*size);
    bytes[k]=255*(.43*sample(x,y,5)+.27*sample(x,y,11)+.16*sample(x,y,25)+.09*sample(x,y,60)+.05*rand());
    bytes[k+1]=255*(.6*sample(x,y,20)+.28*sample(x,y,55)+.12*rand());
    bytes[k+2]=255*(.47*sample(x,y,83,4)+.32*sample(x,y,34,8)+.21*rand());
    bytes[k+3]=255*rand();
  }
  const t=new T.DataTexture(bytes,size,size);
  t.wrapS=t.wrapT=T.RepeatWrapping;
  t.generateMipmaps=true;
  t.minFilter=T.LinearMipmapLinearFilter; t.magFilter=T.LinearFilter;
  t.needsUpdate=true;
  return t;
}

export const mistGLSL = /* glsl */ `
  if (poolWindow || (vSlPos.x>51.4 && vSlPos.x<63.1 && vSlPos.z<-.8 && vSlPos.z> -17.8 && vSlPos.y>2.78)) {
    // Reflections of the surrounding forest belong on the outside of the glass.
    // Keep silhouettes and the clear doorway readable from indoors.
    vec2 sideAxis = normalize(vec2(-rN.z,rN.x)+vec2(.0001));
    float horiz=abs(dot(vSlPos.xz,sideAxis));
    vec2 gp=vec2(horiz,vSlPos.y);
    vec4 patchNoise=texture2D(bkMoisture,gp*.48);
    vec4 drops=texture2D(bkMoisture,gp*vec2(1.7,.74));
    vec2 rimDist=min(paneUV,1.-paneUV);
    float rim=max(0.,min(rimDist.x,rimDist.y));
    float height=vSlPos.y-(poolWindow ? 0. : 2.8);
    float mist=(1.-smoothstep(.1,2.1,height+(.47-patchNoise.r)*1.6));
    float foggy=.14+.49*mist+.24*(1.-smoothstep(.0,.115,rim));
    foggy*=.53+.54*patchNoise.r+.31*(drops.b-.53);
    foggy*=.73+.27*inside;
    float runoff=smoothstep(.67,.79,.55*drops.b+.45*patchNoise.b);
    float beads=smoothstep(.86,.99,drops.a)*(.3+.7*mist);
    float seal=1.-smoothstep(.006,.018,rim);
    vec3 hazy=vec3(.29,.34,.37)*(.22+.78*uSkyLight);
    outgoingLight=mix(outgoingLight,hazy,clamp(foggy-.23*runoff,0.,.76));
    outgoingLight+=vec3(.18,.22,.24)*beads*(.2+.8*uSkyLight);
    // Сухие кристаллы у наружной кромки, влажная кромка внутри.
    float coldEdge = (.054 + .044*mist + .047*(1.-smoothstep(0.,.21,length(rimDist))))
      * (.26+.92*patchNoise.r+.32*drops.g);
    float frost = (1.-smoothstep(.008,max(.016,coldEdge),rim)) * (1.-.70*inside)
      * (.46 + .25*drops.g + .25*drops.a);
    outgoingLight=mix(outgoingLight,vec3(.39,.46,.54)*(.22+.78*uSkyLight),frost);
    diffuseColor.a=mix(diffuseColor.a,.92,frost);
    outgoingLight*=1.-.62*seal;
    diffuseColor.a = clamp(diffuseColor.a + foggy*.31 - .09*runoff + .12*beads + seal*.38, .08, .95);
  }
`;
