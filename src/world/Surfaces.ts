import * as THREE from 'three';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { sceneShader, winterPanorama } from './SceneLight';
import { BathFinish, mistGLSL } from './BathFinish';
import { WindowReflection } from './WindowReflection';
import { powderMaps } from './Powder';
import { SKY_LIGHT } from './SkyLight';

// Материалы поверхностей уровня. Текстуры — CC0 с Poly Haven (public/textures/SOURCES.md),
// фасадные панели рисуются на canvas. Один материал на вид поверхности (и оттенок) —
// общий для всех боксов, текстуры грузятся один раз.
//
// UV считаются по мировым координатам (applyWorldUV): текстура лежит «в метрах» и
// одинаково крупная на любом боксе, а соседние боксы продолжают рисунок без шва.

export type SurfaceKind = 'planks' | 'tiles' | 'cladding' | 'snow' | 'stone' | 'panels' | 'siding' | 'larch' | 'profile';
/** Остекление: витраж фасада (модули 1,5 м) или двустворчатая дверь на всю ширину. */
export type GlassKind = 'facade' | 'door';

interface SurfaceDef {
  file?: string;        // набор Poly Haven: <file>_diff/_nor_gl/_rough_1k.jpg
  scale: number;        // метров на один тайл текстуры (из карточки Poly Haven)
  color?: number;       // множитель цвета
  noMap?: boolean;      // только рельеф и шероховатость, цвет — color
  normalScale?: number;
}

const DEFS: Record<SurfaceKind, SurfaceDef> = {
  larch: { file: 'wood_plank_wall', scale: 1.8, normalScale: 0.88 },
  profile: { file: 'corrugated_iron_02', scale: 2.45, normalScale: 0.52 },
  planks: { file: 'weathered_planks', scale: 2 },           // настил, сауна, забор, ящики
  tiles: { file: 'large_grey_tiles', scale: 3 },            // плиты у бассейнов, площадь
  cladding: { file: 'synthetic_wood', scale: 2 },           // обшивка корпуса
  snow: { scale: 2.68, color: 0xe3e8f0 },     // снег — чуть голубее, не в белый
  stone: { file: 'large_grey_tiles', scale: 3, color: 0xd0d4d8, noMap: true, normalScale: 0.6 }, // бортики
  panels: { scale: 3 },                                     // композитные панели башни входа
  siding: { scale: 2 },                                     // металлосайдинг БК (графит), рисуется на canvas
};

export class Surfaces {
  private readonly loader = new THREE.TextureLoader();
  private readonly textures = new Map<string, THREE.Texture>();
  private readonly materials = new Map<string, THREE.MeshStandardMaterial>();
  /** Блестящие материалы (сталь, стекло): им нужна карта окружения, иначе металл чёрный. */
  private readonly shiny: THREE.MeshStandardMaterial[] = [];
  private envMap: THREE.Texture | null = null;
  private forest = winterPanorama;
  readonly bath = new BathFinish();
  readonly windows = new WindowReflection();
  readonly sides = new WindowReflection(true);

  // Дальний план в стекле. Вектор отражения вычисляется для каждого фрагмента,
  // общая зимняя панорама загружается один раз.
  private winterGlass(m: THREE.MeshStandardMaterial, kind: 'facade' | 'clear' | 'cabin' | 'dark' | 'flank') {
    m.onBeforeCompile = (sh, renderer) => {
      sceneShader(m, sh, renderer);
      if (!sh.vertexShader.includes('vSlPos')) return;
      const house = kind === 'dark' || kind === 'cabin';
      const spa = kind==='clear' || kind==='flank';
      if(house || spa) sh.uniforms.bkMoisture={value:this.bath.grain};
      if (house || spa) {
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 paneUV;')
          .replace('#include <begin_vertex>', '#include <begin_vertex>\npaneUV = uv;');
      }
      const local = kind !== 'facade';
      const secondary = kind === 'flank' || kind === 'dark';
      if (local) Object.assign(sh.uniforms, (secondary ? this.sides : this.windows).uniforms);
      sh.uniforms.winterSky = this.forest;
      Object.assign(sh.uniforms, SKY_LIGHT.uniforms);
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
        ${house || spa ? 'varying vec2 paneUV;' : ''}
        ${house || spa ? 'uniform sampler2D bkMoisture;' : ''}
        ${local ? `
        uniform sampler2D windowView;
        uniform mat4 windowClip;
        uniform vec4 windowPlane;
        uniform float windowMix;` : ''}
        uniform sampler2D winterSky;
        uniform float uSkyLight;`)
        .replace('#include <opaque_fragment>', `
          vec3 toEye = normalize(vViewPosition);
          vec3 rDir = inverseTransformDirection(reflect(-toEye, normal), viewMatrix);
          float angle = pow(1.0 - clamp(abs(dot(toEye,normal)), 0.0, 1.0), 3.);
          vec2 pano = vec2(atan(rDir.z, rDir.x) * .15915494 + .53,
                           asin(clamp(rDir.y, -.999, .999)) * .31830989 + .50);
          vec3 winter = textureLod(winterSky, pano, .18 + .70 * angle).rgb;
          winter = winter / (2.15 + winter) * vec3(.46, .55, .66) * uSkyLight;
          float amount = ${!house ? '.63' : kind === 'dark' ? '.61' : '.51'} + .32 * angle;
          ${kind === 'facade' ? 'amount *= smoothstep(.015,.085,diffuseColor.r);' : ''}
          ${local && kind !== 'dark' ? 'diffuseColor.a = min(.72, diffuseColor.a + angle * .33);' : ''}
          ${spa ? `
          vec3 rN=inverseTransformDirection(normal,viewMatrix);
          // Расстояние до ближайшей границы зала. Смешиваем слои при пересечении двери.
          vec3 bathGap=min(cameraPosition-vec3(51.5,-1.,-17.6),vec3(63.,10.,-.6)-cameraPosition);
          float bathInside=smoothstep(-.30,.42,min(bathGap.x,min(bathGap.y,bathGap.z)));
          bool poolWindow = vSlPos.x<4.2 && vSlPos.x> -16.5 && vSlPos.z<12.75 && vSlPos.z>-.69 &&
            (abs(vSlPos.z-12.174-.10588*vSlPos.x)<.065 || abs(vSlPos.x+12.029+.40454*vSlPos.z)<.065);
          vec3 poolGap=vec3(cameraPosition.x+12.02+.405*cameraPosition.z,
                            12.17+.106*cameraPosition.x-cameraPosition.z,4.7-cameraPosition.y);
          float poolInside=poolWindow ? smoothstep(-.30,.42,min(min(poolGap.x,poolGap.y),
            min(poolGap.z,min(5.-cameraPosition.x, cameraPosition.z+5.)))) : 0.;
          float inside = poolWindow ? poolInside :
            (vSlPos.x>51.4 && vSlPos.z<-.8 && vSlPos.z> -17.8 ? bathInside : 0.);
          amount *= mix(1., poolWindow ? .21+.39*angle : .12+.22*angle, inside);
          diffuseColor.a = mix(diffuseColor.a, poolWindow ? .12+.26*angle : .075+.24*angle, inside);
          vec3 limit = poolWindow ? vec3(.26,.28,.29) : vec3(.18,.22,.26);
          outgoingLight = mix(outgoingLight,min(outgoingLight,limit),inside);` : ''}
          outgoingLight = mix(outgoingLight, winter, amount);
          ${local ? `
          vec4 wp = vec4(vSlPos, 1.);
          if (windowMix > .001 && abs(dot(windowPlane, wp)) < .044) {
            vec4 clip = windowClip * wp;
            vec2 uvMirror = .5 + .5 * clip.xy / max(.001, clip.w);
            vec2 inset = min(uvMirror, 1. - uvMirror);
            float blend = windowMix * smoothstep(.0, .012, min(inset.x, inset.y));
            vec3 radiance = texture2D(windowView, uvMirror).rgb;
            vec3 localView = radiance * ${house ? 'vec3(.46,.56,.67)' : 'vec3(.125,.176,.215)'};
            localView /= 1. + localView * .38;
            outgoingLight = mix(outgoingLight, localView, blend * (.91 + .07 * angle));
            diffuseColor.a = mix(diffuseColor.a, ${kind === 'dark' ? '1.' : house ? '.48' : '.76'} + .19 * angle, blend);
          }` : ''}
          ${spa ? mistGLSL : ''}
          ${house ? `
            // Уплотнитель, отражение рамы и чуть запотевший нижний край.
            vec2 edge = min(paneUV, 1. - paneUV) * vec2(.85,1.4);
            float rim = min(edge.x,edge.y);
            // Независимый рисунок каждого окна. Изморозь гуще над отливом и в углах.
            vec2 gp = vec2(dot(vSlPos.xz,vec2(.79,.66)), vSlPos.y);
            vec4 filmNoise = texture2D(bkMoisture,gp*.77);
            vec4 crystals = texture2D(bkMoisture,gp*vec2(2.4,1.56));
            float bottom = 1. - smoothstep(0., .29, paneUV.y);
            float corner = 1. - smoothstep(.0,.24,length(edge));
            float width = (.072 + .104*bottom + .076*corner) *
              (.19 + filmNoise.r + .4*filmNoise.g + .31*(crystals.g-.5));
            float ice = 1. - smoothstep(.009, max(.023,width),rim);
            float glint = smoothstep(.38,.82,crystals.g*.63+crystals.a*.37);
            vec3 frost = vec3(.37,.45,.53)*(.23+.77*uSkyLight);
            outgoingLight = mix(outgoingLight,frost,ice*(.40+.40*glint));
            diffuseColor.a = mix(diffuseColor.a, .9, ice*.72);
            outgoingLight *= .38 + .62 * smoothstep(.003,.035,rim);
            diffuseColor.a = max(diffuseColor.a, .75 * (1. - smoothstep(.005, .029, rim)));
          ` : ''}
          #include <opaque_fragment>`);
    };
    m.customProgramCacheKey = () => 'winter-glass-' + kind;
    this.addShiny(m);
    return m;
  }

  cabinGlass(dark: boolean) {
    const key = dark ? 'dark' : 'cabin';
    const cached = this.materials.get(key);
    if (cached) return cached;
    const m = new THREE.MeshStandardMaterial({
      color: dark ? 0x131e26 : 0x466175, roughness: .085, metalness: .26,
      depthWrite: dark, transparent: !dark, opacity: dark ? 1 : .35, envMapIntensity: .3,
    });
    m.userData.fall = 1;
    m.userData.hit = 'glass';
    m.userData.cabinPane = true;
    m.userData.panelUV = true; // Рамка и иней считаются в пределах каждой створки.
    this.materials.set(key, m);
    return this.winterGlass(m, key);
  }

  /** Нержавейка массажных труб и поручней. */
  steel(): THREE.MeshStandardMaterial {
    const cached = this.materials.get('steel');
    if (cached) return cached;
    const m = new THREE.MeshStandardMaterial({ color: 0xd9dee3, metalness: 1, roughness: 0.22 });
    m.userData.hit = 'metal'; // вид поверхности для попаданий (Weapon)
    this.materials.set('steel', m);
    this.addShiny(m);
    return m;
  }

  /** Прозрачное стекло витражей и дверей здания: почти прозрачное, блестит небом. */
  clearGlass(indoor = false, front?: 'tinted' | 'flank'): THREE.MeshStandardMaterial {
    const key = indoor ? 'partition' : front ?? 'clearGlass';
    const cached = this.materials.get(key);
    if (cached) return cached;
    const m = new THREE.MeshStandardMaterial({
      color: 0xa8c2d2,
      transparent: true,
      opacity: indoor ? .18 : .28,
      roughness: 0.04,
      metalness: 0.1,
      side: THREE.DoubleSide,
      depthWrite: false,
      envMapIntensity: 1.2,
    });
    m.userData.hit = 'glass';
    this.materials.set(key, m);
    if (front) {
      m.color.setHex(0x7094a8);
      m.opacity = .51;
      m.metalness = .7;
      m.envMapIntensity = 1.18;
    }
    if (indoor) this.addShiny(m);
    else this.winterGlass(m, front === 'flank' ? 'flank' : 'clear');
    return m;
  }

  /** Алюминиевый профиль рам и дверей — сине-серый, как на фото входа. */
  frameMetal(): THREE.MeshStandardMaterial {
    const cached = this.materials.get('frameMetal');
    if (cached) return cached;
    const m = new THREE.MeshStandardMaterial({ color: 0x3e4b5b, metalness: 0.65, roughness: 0.38 });
    m.userData.hit = 'metal';
    this.materials.set('frameMetal', m);
    this.addShiny(m);
    return m;
  }

  /** Зеркала раздевалок: гладкий металл, отражает карту окружения (комнату не отражает — дорого). */
  mirror(): THREE.MeshStandardMaterial {
    const cached = this.materials.get('mirror');
    if (cached) return cached;
    const m = new THREE.MeshStandardMaterial({ color: 0xc9d1d8, metalness: 1, roughness: 0.06, envMapIntensity: 0.9 });
    m.userData.hit = 'glass';
    this.materials.set('mirror', m);
    this.addShiny(m);
    return m;
  }

  /** Отражения неба для стали и стекла (вызывается, когда есть рендерер). */
  setEnvMap(tex: THREE.Texture): void {
    this.envMap = tex;
    if (!this.forest.value) {
      this.forest.value = new RGBELoader().load('textures/snowy_forest_path_01_1k.hdr', map => {
        map.wrapS = THREE.RepeatWrapping;
        map.generateMipmaps = true;
        map.minFilter = THREE.LinearMipmapLinearFilter;
        map.needsUpdate = true;
      });
    }
    for (const m of this.shiny) {
      m.envMap = tex;
      m.needsUpdate = true;
    }
  }

  /**
   * Ночь (Night.ts, с 07.12.2026): стекло с освещённым интерьером светит ярче (glow), отражения
   * вечернего неба в стали и стекле тускнеют (env) — карту отражений на ходу не пересчитываем.
   */
  setNight(glow: number, env: number): void {
    for (const m of this.shiny) {
      const u = m.userData;
      if (u.envBase === undefined) {
        u.envBase = m.envMapIntensity;
        u.glowBase = m.emissiveIntensity;
      }
      m.envMapIntensity = u.envBase * env;
      if (m.emissiveMap) m.emissiveIntensity = u.glowBase * glow;
    }
  }

  /** Свой вариант блестящего материала (клон): тоже получит карту окружения. */
  shine(m: THREE.MeshStandardMaterial): THREE.MeshStandardMaterial {
    this.addShiny(m);
    return m;
  }

  /** Получит карту окружения (склейка статики не перекрашивает такие материалы в общий). */
  isShiny(m: THREE.Material): boolean {
    return this.shiny.includes(m as THREE.MeshStandardMaterial);
  }

  private addShiny(m: THREE.MeshStandardMaterial): void {
    this.shiny.push(m);
    if (this.envMap) {
      m.envMap = this.envMap;
      m.needsUpdate = true;
    }
  }

  scale(kind: SurfaceKind): number {
    return DEFS[kind].scale;
  }

  /** Общий материал поверхности; tint — отдельный вариант с другим оттенком. */
  material(kind: SurfaceKind, tint?: number): THREE.MeshStandardMaterial {
    const key = `${kind}:${tint ?? ''}`;
    const cached = this.materials.get(key);
    if (cached) return cached;

    const d = DEFS[kind];
    const m = new THREE.MeshStandardMaterial({ color: tint ?? d.color ?? 0xffffff, roughness: 1, metalness: 0 });
    // вид поверхности для попаданий (Weapon): снег, дерево, металл, камень
    m.userData.hit = { larch: 'wood', profile: 'metal', planks: 'wood', cladding: 'wood', snow: 'snow', siding: 'metal', tiles: 'stone', stone: 'stone', panels: 'stone' }[kind];
    m.userData.dust = { larch: 0x705038, profile: 0x606468, planks: 0x8b6b4a, cladding: 0x7a5a3c, snow: 0xf2f6ff, siding: 0x5a6068, tiles: 0xb9b6b0, stone: 0xd3d5d6, panels: 0xd8d6d2 }[kind];
    if (kind === 'tiles') m.userData.paving = true;
    if (kind === 'snow') {
      const maps = powderMaps();
      m.map = maps.map;
      m.normalMap = maps.normalMap;
      m.normalScale.set(.66, .66);
      m.roughness = .83;
    } else if (kind === 'panels') {
      m.map = panelTexture();
      m.roughness = 0.5;
      m.metalness = 0.1;
    } else if (kind === 'siding') {
      m.map = sidingTexture();
      m.roughness = 0.5;
      m.metalness = 0.3;
      this.addShiny(m);
    } else if (d.file) {
      if (!d.noMap) m.map = this.texture(`${d.file}_diff_1k.jpg`, true);
      m.normalMap = this.texture(`${d.file}_nor_gl_1k.jpg`, false);
      m.roughnessMap = this.texture(`${d.file}_rough_1k.jpg`, false);
      if (d.normalScale !== undefined) m.normalScale.setScalar(d.normalScale);
      if (kind === 'profile') {
        m.metalness = 0.34;
        m.roughness = 0.79;
        this.addShiny(m);
      }
      if (kind === 'larch') m.color.multiplyScalar(1.54);
    }
    this.materials.set(key, m);
    return m;
  }

  /**
   * Стекло с тёплым светом изнутри: рамы и импосты, сверху отражение неба, ниже —
   * освещённый интерьер (светится только стекло, рамы тёмные). width — ширина проёма, м.
   */
  glass(kind: GlassKind, width: number): THREE.MeshStandardMaterial {
    const modules = kind === 'door' ? 1 : Math.max(1, Math.round(width / 1.5));
    const key = `glass:${kind}:${modules}`;
    const cached = this.materials.get(key);
    if (cached) return cached;
    let pair = this.glassCanvases.get(kind);
    if (!pair) {
      pair = glassCanvases(kind);
      this.glassCanvases.set(kind, pair);
    }
    const map = new THREE.CanvasTexture(pair.color);
    map.colorSpace = THREE.SRGBColorSpace;
    const glow = new THREE.CanvasTexture(pair.glow);
    glow.colorSpace = THREE.SRGBColorSpace;
    for (const t of [map, glow]) {
      t.wrapS = THREE.RepeatWrapping;
      t.repeat.set(modules, 1);
      t.anisotropy = 8;
    }
    const m = new THREE.MeshStandardMaterial({
      map,
      emissiveMap: glow,
      emissive: 0xffffff,
      emissiveIntensity: kind === 'door' ? 1.15 : 0.95,
      roughness: 0.12,
      metalness: 0,
      envMapIntensity: 0.6,
    });
    m.userData.hit = 'glass';
    this.materials.set(key, m);
    return this.winterGlass(m, 'facade');
  }

  private readonly glassCanvases = new Map<GlassKind, { color: HTMLCanvasElement; glow: HTMLCanvasElement }>();

  private texture(name: string, srgb: boolean): THREE.Texture {
    const cached = this.textures.get(name);
    if (cached) return cached;
    // путь относительный: на GitHub Pages игра живёт в подпапке
    const t = this.loader.load(`textures/${name}`);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 8; // рендерер сам урежет до возможностей видеокарты
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    this.textures.set(name, t);
    return t;
  }
}

/**
 * UV по мировым координатам для неповёрнутого бокса/плоскости: верх и низ — (x, z),
 * бока — (z, y) или (x, y). offset — мировое положение центра геометрии.
 * rotate — повернуть рисунок на 90° (доски обшивки горизонтально).
 */
export function applyWorldUV(geo: THREE.BufferGeometry, offset: THREE.Vector3, scale: number, rotate = false): void {
  const pos = geo.attributes.position;
  const nor = geo.attributes.normal;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) + offset.x;
    const y = pos.getY(i) + offset.y;
    const z = pos.getZ(i) + offset.z;
    const nx = Math.abs(nor.getX(i));
    const ny = Math.abs(nor.getY(i));
    const nz = Math.abs(nor.getZ(i));
    let u: number;
    let v: number;
    if (ny >= nx && ny >= nz) { u = x; v = z; }
    else if (nx >= nz) { u = z; v = y; }
    else { u = x; v = y; }
    if (rotate) [u, v] = [v, u];
    uv.setXY(i, u / scale, v / scale);
  }
  uv.needsUpdate = true;
}

/**
 * Пара канвасов остекления: color — как стекло выглядит днём (отражение неба сверху,
 * тёплый интерьер ниже, тёмные алюминиевые рамы), glow — что светится (только стекло,
 * ярче под потолочными светильниками). Модуль тайлится по горизонтали без шва.
 */
function glassCanvases(kind: GlassKind): { color: HTMLCanvasElement; glow: HTMLCanvasElement } {
  const W = 256;
  const H = 512;
  const mk = () => {
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    return c;
  };
  const color = mk();
  const glow = mk();
  const gc = color.getContext('2d')!;
  const gg = glow.getContext('2d')!;

  // стекло: сверху отражение вечернего неба, к низу — тёплый интерьер
  const sky = gc.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#6f8199');
  sky.addColorStop(0.32, '#8a7a66');
  sky.addColorStop(1, '#b07a45');
  gc.fillStyle = sky;
  gc.fillRect(0, 0, W, H);

  // свет изнутри: ровный тёплый фон + пятна потолочных светильников
  gg.fillStyle = '#000';
  gg.fillRect(0, 0, W, H);
  const warm = gg.createLinearGradient(0, 0, 0, H);
  warm.addColorStop(0, 'rgba(255,196,130,0.35)');
  warm.addColorStop(0.25, 'rgba(255,190,120,0.85)');
  warm.addColorStop(1, 'rgba(255,170,95,0.55)');
  gg.fillStyle = warm;
  gg.fillRect(0, 0, W, H);
  for (const cx of kind === 'door' ? [W * 0.28, W * 0.72] : [W * 0.5]) {
    const spot = gg.createRadialGradient(cx, H * 0.16, 2, cx, H * 0.16, W * 0.42);
    spot.addColorStop(0, 'rgba(255,236,200,1)');
    spot.addColorStop(1, 'rgba(255,236,200,0)');
    gg.fillStyle = spot;
    gg.fillRect(0, 0, W, H);
  }
  // тёмные силуэты мебели/шезлонгов внутри — внизу
  gg.fillStyle = 'rgba(0,0,0,0.45)';
  gc.fillStyle = 'rgba(40,28,18,0.35)';
  for (let i = 0; i < 3; i++) {
    const x = (i * 97 + 23) % (W - 60);
    gg.fillRect(x, H * 0.8, 60, H * 0.12);
    gc.fillRect(x, H * 0.8, 60, H * 0.12);
  }

  // рамы: в обоих канвасах — тёмные (в glow — не светятся)
  const frame = (ctx: CanvasRenderingContext2D, fill: string) => {
    ctx.fillStyle = fill;
    if (kind === 'door') {
      ctx.fillRect(0, 0, W, 22);              // верхняя рама
      ctx.fillRect(0, H - 14, W, 14);         // порог
      ctx.fillRect(0, 0, 14, H);              // боковые
      ctx.fillRect(W - 14, 0, 14, H);
      ctx.fillRect(W / 2 - 7, 0, 14, H);      // стык створок
      ctx.fillRect(0, H * 0.55, W, 8);        // перекладина
    } else {
      ctx.fillRect(0, 0, 6, H);               // половина импоста слева
      ctx.fillRect(W - 6, 0, 6, H);           // и справа — модуль тайлится
      ctx.fillRect(0, 0, W, 10);              // верх
      ctx.fillRect(0, H - 10, W, 10);         // низ
      ctx.fillRect(0, H * 0.7, W, 7);         // фрамуга
    }
  };
  frame(gc, '#23262b');
  frame(gg, '#000');
  if (kind === 'door') {
    // ручки-скобы
    gc.fillStyle = '#c9ccd1';
    gc.fillRect(W / 2 - 22, H * 0.42, 5, H * 0.2);
    gc.fillRect(W / 2 + 17, H * 0.42, 5, H * 0.2);
  }
  return { color, glow };
}

/** Светло-серые композитные панели 1,5 × 1,5 м с тёмными швами (башня входа, как на фото). */
/**
 * Металлосайдинг БК (фото: тёмно-графитовые горизонтальные панели ~25 см с тенью в замке,
 * стыки панелей вразбежку). Тайл 2 × 2 м; на стенах UV повёрнуты (rotateUV), поэтому
 * панели здесь — столбцы: ось x холста идёт по высоте стены.
 */
function sidingTexture(): THREE.CanvasTexture {
  const size = 512;
  const rows = 8;
  const w = size / rows;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d')!;
  let seed = 41;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  for (let i = 0; i < rows; i++) {
    const x = i * w;
    const v = 58 + Math.floor(rnd() * 6);
    // профиль панели: верх светлее (свет сверху), к замку — темнее
    const grad = g.createLinearGradient(x + w, 0, x, 0);
    grad.addColorStop(0, `rgb(${v + 10}, ${v + 15}, ${v + 23})`);
    grad.addColorStop(0.75, `rgb(${v}, ${v + 5}, ${v + 13})`);
    grad.addColorStop(1, `rgb(${v - 12}, ${v - 8}, ${v - 2})`);
    g.fillStyle = grad;
    g.fillRect(x, 0, w, size);
    // тень в замке и блик на кромке
    g.fillStyle = 'rgba(10, 12, 16, 0.85)';
    g.fillRect(x, 0, 3, size);
    g.fillStyle = 'rgba(255, 255, 255, 0.08)';
    g.fillRect(x + w - 2, 0, 2, size);
    // стыки панелей вразбежку (вертикальные на стене)
    for (let k = 0; k < 2; k++) {
      const y = Math.floor(((i * 0.37 + k * 0.5 + rnd() * 0.1) % 1) * size);
      g.fillStyle = 'rgba(12, 14, 18, 0.8)';
      g.fillRect(x, y, w, 2);
      g.fillStyle = 'rgba(255, 255, 255, 0.05)';
      g.fillRect(x, y + 2, w, 1);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

function panelTexture(): THREE.CanvasTexture {
  const size = 512;
  const cells = 2; // 3 м текстуры = 2 × 2 панели
  const s = size / cells;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d')!;
  for (let y = 0; y < cells; y++) {
    for (let x = 0; x < cells; x++) {
      const v = 148 + ((x * 7 + y * 13) % 5) * 3;
      g.fillStyle = `rgb(${v}, ${v + 4}, ${v + 9})`;
      g.fillRect(x * s, y * s, s, s);
      const sheen = g.createLinearGradient(0, y * s, 0, (y + 1) * s);
      sheen.addColorStop(0, 'rgba(255,255,255,0.06)');
      sheen.addColorStop(1, 'rgba(0,0,0,0.06)');
      g.fillStyle = sheen;
      g.fillRect(x * s, y * s, s, s);
    }
  }
  // швы по краям ячеек: по половине шва с каждой стороны — текстура тайлится без стыка
  g.fillStyle = '#30343a';
  for (let i = 0; i <= cells; i++) {
    g.fillRect(i * s - 2, 0, 4, size);
    g.fillRect(0, i * s - 2, size, 4);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}
