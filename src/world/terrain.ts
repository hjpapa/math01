import {
  BufferAttribute,
  BufferGeometry,
  DataArrayTexture,
  DataTexture,
  Group,
  LinearFilter,
  LinearMipmapLinearFilter,
  Mesh,
  MeshStandardMaterial,
  NoColorSpace,
  RepeatWrapping,
  RGBAFormat,
  Sphere,
  TextureLoader,
  Vector3,
  Vector4,
  type Texture,
} from 'three';
import { clamp, noise2 } from '../engine/noise';
import type { Quality } from '../engine/quality';
import { shade } from '../engine/shading';
import type { Ground } from './ground';
import { Cover, type Season } from './pack';
import { paintTile, SOIL_CELLS, TILE, type Painted, type TileIndex } from './paint';

/** Load a vertical strip of square pictures as an array texture. */
export async function loadLayers(url: string, anisotropy: number, shrink = 1) {
  const image = new Image();
  image.decoding = 'async';
  image.src = url;
  await image.decode();
  const layers = Math.round(image.naturalHeight / image.naturalWidth),
    size = Math.round(image.naturalWidth / shrink),
    canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size * layers;
  const g = canvas.getContext('2d', { willReadFrequently: true })!;
  g.drawImage(image, 0, 0, size, size * layers);
  const data = new Uint8Array(g.getImageData(0, 0, size, size * layers).data.buffer),
    texture = new DataArrayTexture(data, size, size, layers);
  texture.format = RGBAFormat;
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.magFilter = LinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = anisotropy;
  texture.needsUpdate = true;
  return texture;
}

export interface LandTextures {
  ground: DataArrayTexture;
  normal: DataArrayTexture;
}

let landTextures: Promise<LandTextures> | undefined;
export const loadLandTextures = (base: string, anisotropy: number) =>
  (landTextures ??= Promise.all([
    loadLayers(base + 'ground.webp', anisotropy),
    loadLayers(base + 'ground-normal.webp', anisotropy),
  ]).then(([ground, normal]) => ({ ground, normal })));

export async function loadPicture(url: string, anisotropy = 4) {
  const t = await new TextureLoader().loadAsync(url);
  t.colorSpace = NoColorSpace;
  t.flipY = false;
  t.minFilter = LinearMipmapLinearFilter;
  t.anisotropy = anisotropy;
  return t;
}

const LAND = /* glsl */ `
  uniform sampler2D uNear;
  uniform sampler2D uFar;
  uniform sampler2D uSplat;
  uniform vec4 uNearBox;
  uniform vec4 uFarBox;
  uniform float uScale;
  uniform vec4 uSeason;
  uniform vec3 uGrassTone;
  varying vec3 vSlope;
  #ifndef FAR
  uniform highp sampler2DArray uGround;
  uniform highp sampler2DArray uGroundNormal;
  varying float vCut;
  #endif
  #ifdef PAINT
  uniform sampler2D uPaint;
  uniform vec3 uTile;
  #endif
  #ifdef PORTALS
  uniform vec4 uPortal[PORTALS];
  uniform vec4 uPortalSize[PORTALS];
  #endif
  vec3 landNormal = vec3(0.);
  float landRough = .92, farWater = 0.;
  vec3 satellite(vec2 p){
    vec2 a = (p-uNearBox.xy)*uNearBox.zw;
    vec2 e = min(a,1.-a)/max(uNearBox.zw,vec2(1e-6));
    float near = smoothstep(20.,320.,min(e.x,e.y));
    vec3 c = near<1. ? texture2D(uFar,(p-uFarBox.xy)*uFarBox.zw).rgb : vec3(0.);
    if (near>0.) c = mix(c,texture2D(uNear,a).rgb,near);
    return c*c*uScale;
  }
  float soft(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    vec4 h = fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1.,0.),vec2(127.1,311.7)),dot(i+vec2(0.,1.),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5453);
    return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y); }
  uniform vec4 uCrown[6];
  uniform float uTreeReach;
  /** Hillside forest seen from afar: single crowns with their own light, gaps and leaf colour. */
  vec3 canopy(vec2 p, float dist, float pine, vec3 seen, inout vec3 normal){
    vec2 g = p/8.2, i = floor(g), f = g-i;
    float best = 9., id = 0., tall = 0.; vec2 at = vec2(0.);
    for (int y=-1;y<=1;y++) for (int x=-1;x<=1;x++){
      vec2 o = vec2(float(x),float(y)), c = i+o;
      vec3 h = fract(sin(vec3(dot(c,vec2(127.1,311.7)),dot(c,vec2(269.5,183.3)),dot(c,vec2(113.5,271.9))))*43758.5453);
      vec2 d = o+.5+.62*(h.xy-.5)-f;
      float r = dot(d,d)*(.72+.6*h.z);
      if (r<best){ best = r; at = d; id = h.x; tall = h.z; }
    }
    vec2 px = fwidth(p);
    float fine = (1.-smoothstep(900.,2600.,dist))*(1.-smoothstep(1.6,5.5,max(px.x,px.y)));
    float stand = soft(p*.013)*.6+soft(p*.041)*.4;
    float k = fract(id*7.31+stand*.9)*3.999;
    vec4 leaf = pine>.5||fract(id*3.7+stand)<.16 ? uCrown[4+int(id*1.99)] : uCrown[int(k)];
    vec4 mean = (uCrown[0]+uCrown[1]+uCrown[2]+uCrown[3])*.25;
    vec3 c = mix(mix(mean.rgb,uCrown[4].rgb,pine*.8+.12),leaf.rgb*(.72+.6*tall),fine);
    float gap = smoothstep(.16,.62,best);
    c *= mix(.80,mix(1.12,.40,gap),fine);
    normal = normalize(normal+vec3(-at.x,0.,-at.y)*1.55*fine);
    // The satellite knows which slopes turned early and where the firebreaks run.
    float lum = dot(seen,vec3(.3,.59,.11)), own = dot(c,vec3(.3,.59,.11));
    return mix(c,seen*clamp(own/max(lum,.003),.5,2.6),.34)*mix(1.,clamp(lum/.045,.6,1.6),.35);
  }
  #ifndef FAR
  void lay(float layer, float w, vec2 p, inout vec3 color, inout vec3 bump, inout float total){
    if (w<.03) return;
    vec2 q = p*.36, r = mat2(.8,.6,-.6,.8)*p*.083, t = mat2(.6,-.8,.8,.6)*p*.27+3.7;
    float swap = smoothstep(.35,.65,soft(p*.19+layer*3.1));
    vec3 a = mix(texture(uGround,vec3(q,layer)).rgb,texture(uGround,vec3(t,layer)).rgb,swap), b = texture(uGround,vec3(r,layer)).rgb;
    a *= a; b *= b;
    float l = dot(b,vec3(.33));
    color += w*a*(.62+l*(layer>1.5&&layer<2.5?1.9:3.6));
    vec3 n = texture(uGroundNormal,vec3(q,layer)).rgb*2.-1.;
    bump += w*n;
    total += w;
  }
  #endif
`;

const ALBEDO = /* glsl */ `
  #ifdef PORTALS
  for (int i=0;i<PORTALS;i++){
    vec3 d = vWorld-uPortal[i].xyz;
    float along = d.x*cos(uPortal[i].w)+d.z*sin(uPortal[i].w), across = -d.x*sin(uPortal[i].w)+d.z*cos(uPortal[i].w);
    if (abs(across)<uPortalSize[i].x && d.y<uPortalSize[i].y && abs(along)<uPortalSize[i].z) discard;
  }
  #endif
  {
    vec3 up = normalize(vSlope);
    vec2 p = vWorld.xz;
    float dist = length(vWorld-cameraPosition);
    vec3 sky = satellite(p);
    vec3 land = sky;
    landNormal = up;
    #ifndef FAR
    vec4 splat = texture2D(uSplat,(p-uNearBox.xy)*uNearBox.zw);
    float close = 1.-smoothstep(70.,260.,dist);
    if (close>0.){
      vec3 color = vec3(0.), bump = vec3(0.); float total = 0.;
      float patchy = soft(p*.11)*.6+soft(p*.43)*.4;
      float rocky = clamp(max(vCut,smoothstep(.74,.56,up.y))*1.3-patchy*.3,0.,1.);
      float forest = splat.r*(1.-rocky);
      float field = splat.g*(1.-rocky)*(1.-splat.r);
      float bare = splat.b*(1.-rocky)*(1.-splat.r);
      float green = clamp(1.-forest-field-bare-rocky,0.,1.);
      // How green the satellite saw this spot; weeds creep in wherever nobody drives or builds.
      float alive = smoothstep(.84,1.12,sky.g/max(sky.r,.002));
      float lush = uSeason.y;
      float weeds = clamp(smoothstep(.62-.35*alive-.25*lush,.86-.42*alive-.25*lush,patchy)+alive*.35,0.,1.);
      float dry = uSeason.x*(1.-.7*alive);
      // Vacant lots and yards: grass with worn, sandy spots rather than plain gravel.
      float lot = bare*(.35+.5*lush)*smoothstep(.30,.62,patchy+.25*alive);
      bare -= lot;
      green += lot;
      float cover = green*(.62+.38*weeds)+(field*.9+bare*.5)*weeds;
      float grass = cover*(1.-dry)+forest*.16*weeds;
      float straw = cover*dry;
      lay(0.,grass,p,color,bump,total);
      lay(1.,forest*(1.-.16*weeds),p,color,bump,total);
      lay(2.,field*(1.-.9*weeds)+green*.38*(1.-weeds)+bare*.5*(1.-weeds),p,color,bump,total);
      lay(4.,bare*(.5-.45*weeds),p,color,bump,total);
      lay(5.,straw,p,color,bump,total);
      if (rocky>.03){
        vec2 q = abs(up.x)>abs(up.z) ? vWorld.zy : vWorld.xy;
        lay(3.,rocky,q*.42,color,bump,total);
      }
      color /= max(total,.001);
      bump /= max(total,.001);
      color = mix(color,color*uGrassTone,clamp(grass+straw,0.,1.));
      // Keep the hue the satellite saw, with the structure of the material.
      float lum = dot(color,vec3(.3,.59,.11));
      float seen = dot(sky,vec3(.3,.59,.11));
      vec3 tinted = sky*clamp(lum/max(seen,.004),.35,2.6);
      float trust = mix(.42,.12,max(max(forest,rocky),grass*.75*lush));
      vec3 near = mix(color,tinted,trust)*mix(1.,clamp(seen/max(lum,.004),.6,1.5),.35);
      land = mix(land*mix(1.,.62,splat.r),near,close);
      float bumpy = close*(1.-smoothstep(14.,62.,dist));
      landNormal = normalize(up+(vec3(1.,0.,0.)*bump.x-vec3(0.,0.,1.)*bump.y)*1.15*bumpy);
      land *= mix(1.,clamp(.45+bump.z*.0+ (bump.z*.5+.5)*.78,.3,1.25),bumpy);
    } else land *= mix(1.,.62,splat.r);
    float hill = splat.r*smoothstep(uTreeReach*.66,uTreeReach*.94,dist);
    if (hill>.01) land = mix(land,canopy(p,dist,splat.a/max(splat.r,.01),sky,landNormal),min(1.,hill*1.25));
    #else
    {
      // Beyond the survey, dark and steep means wooded.
      float lum = dot(sky,vec3(.3,.59,.11)), wood = smoothstep(.105,.06,lum)*smoothstep(.995,.93,up.y);
      if (wood>.01 && dist<9000.) land = mix(land,canopy(p,dist,.3,sky,landNormal),wood);
      // Lakes past the edge of the survey still mirror the sky.
      farWater = smoothstep(.040,.022,sky.r+sky.b*.4)*smoothstep(.9990,.99985,up.y);
    }
    #endif
    #ifdef PAINT
    vec4 paint = texture2D(uPaint,(p-uTile.xy)*uTile.z);
    // Old lanes do not run up the face of a cutting.
    paint *= smoothstep(.70,.86,up.y);
    if (paint.a>.004){
      vec3 c = paint.rgb/paint.a; c = pow(c,vec3(2.2));
      float grit = soft(p*2.7)*.5+soft(p*9.)*.5;
      c *= .78+.44*grit;
      land = mix(land,c,paint.a);
      landNormal = normalize(mix(landNormal,up,paint.a*.8));
      landRough = mix(landRough,.86,paint.a);
    }
    #endif
    // Melting patches keep winter ground from looking flat.
    diffuseColor.rgb = land;
  }
`;

export interface Portal {
  x: number;
  y: number;
  z: number;
  angle: number;
  half: number;
  height: number;
  depth: number;
}

export interface LandPictures {
  near: Texture;
  far: Texture;
  scale: number;
}

interface Tile {
  x: number;
  z: number;
  size: number;
  step: number;
  gap: number;
  mesh?: Mesh<BufferGeometry, MeshStandardMaterial>;
  painted?: Painted;
}

const DRY: Record<Season, number> = { spring: 0.32, summer: 0, autumn: 0.5, winter: 1 };
const LUSH: Record<Season, number> = { spring: 0.75, summer: 1, autumn: 0.45, winter: 0.1 };
const TONE: Record<Season, [number, number, number]> = {
  spring: [1.06, 1.12, 0.92],
  summer: [0.94, 1.06, 0.86],
  autumn: [1.16, 0.98, 0.84],
  winter: [1.04, 0.96, 0.88],
};

/** Crown colours of the distant woods: four broadleaved, two pines. */
const CROWNS: Record<Season, [number, number, number][]> = {
  spring: [[0.09, 0.125, 0.026], [0.105, 0.14, 0.03], [0.072, 0.108, 0.024], [0.13, 0.135, 0.055], [0.026, 0.042, 0.017], [0.034, 0.052, 0.02]],
  summer: [[0.034, 0.066, 0.015], [0.044, 0.079, 0.018], [0.028, 0.057, 0.014], [0.05, 0.083, 0.02], [0.022, 0.04, 0.015], [0.028, 0.048, 0.017]],
  autumn: [[0.2, 0.094, 0.026], [0.24, 0.152, 0.034], [0.145, 0.108, 0.03], [0.195, 0.07, 0.026], [0.034, 0.05, 0.019], [0.044, 0.06, 0.022]],
  winter: [[0.12, 0.096, 0.076], [0.105, 0.086, 0.07], [0.135, 0.112, 0.09], [0.092, 0.078, 0.064], [0.027, 0.043, 0.02], [0.034, 0.05, 0.022]],
};

/** Streamed terrain: fine and painted beside the road, coarse towards the horizon. */
export class Terrain {
  readonly group = new Group();
  private tiles: Tile[] = [];
  private uniforms: Record<string, { value: unknown }>;
  private plain: MeshStandardMaterial;
  private distant: MeshStandardMaterial;
  private index = new Map<number, Uint16Array>();
  private soil = new Map<string, Painted>();
  private portals: Portal[];

  constructor(
    private ground: Ground,
    private features: TileIndex,
    private quality: Quality,
    private season: Season,
    pictures: LandPictures,
    textures: LandTextures,
    portals: Portal[],
  ) {
    this.group.name = 'terrain';
    this.portals = portals;
    const { x0, z0, pack } = ground;
    this.uniforms = {
      uNear: { value: pictures.near },
      uFar: { value: pictures.far },
      uSplat: { value: splat(ground) },
      uNearBox: { value: new Vector4(x0, z0, 1 / (pack.coverCols * 10), 1 / (pack.coverRows * 10)) },
      uFarBox: { value: new Vector4(pack.far.x, pack.far.z, 1 / pack.far.size, 1 / pack.far.size) },
      uScale: { value: pictures.scale },
      uSeason: { value: new Vector4(DRY[season], LUSH[season], 0, 0) },
      uGrassTone: { value: new Vector3(...TONE[season]) },
      uGround: { value: textures.ground },
      uGroundNormal: { value: textures.normal },
      uCrown: { value: CROWNS[season].map((c) => new Vector4(...c, 1)) },
      uTreeReach: { value: quality.trees },
      uPortal: { value: portals.map((p) => new Vector4(p.x, p.y, p.z, p.angle)) },
      uPortalSize: { value: portals.map((p) => new Vector4(p.half, p.height, p.depth, 0)) },
    };
    this.plain = this.material('');
    this.distant = this.material('FAR');
    this.plan();
    this.horizon();
  }

  setPictures(pictures: LandPictures, season: Season) {
    this.season = season;
    this.uniforms.uNear.value = pictures.near;
    this.uniforms.uFar.value = pictures.far;
    this.uniforms.uScale.value = pictures.scale;
    (this.uniforms.uSeason.value as Vector4).x = DRY[season];
    (this.uniforms.uGrassTone.value as Vector3).fromArray(TONE[season]);
  }

  private material(kind: '' | 'FAR' | 'PAINT', extra: Record<string, { value: unknown }> = {}) {
    const m = new MeshStandardMaterial({ roughness: 0.94, metalness: 0 }),
      defines = (kind ? `#define ${kind}\n` : '') + (this.portals.length && kind !== 'FAR' ? `#define PORTALS ${this.portals.length}\n` : '');
    return shade(m, {
      id: 'land' + kind + this.portals.length,
      porous: 0.75,
      outdoors: true,
      uniforms: { ...this.uniforms, ...extra },
      vertex: (s) =>
        s
          .replace('#include <common>', `#include <common>\nvarying vec3 vSlope;\n${kind === 'FAR' ? '' : 'attribute float cut;\nvarying float vCut;'}`)
          .replace('#include <begin_vertex>', `#include <begin_vertex>\nvSlope = objectNormal;\n${kind === 'FAR' ? '' : 'vCut = cut;'}`),
      fragment: (s) =>
        defines +
        s
          .replace('float skyOpen', LAND + '\nfloat skyOpen')
          .replace('#include <map_fragment>', ALBEDO)
          .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = landRough;')
          .replace('#include <opaque_fragment>', 'outgoingLight = mix(outgoingLight,hazeColor(normalize(vWorld-cameraPosition))*.72,farWater);\n#include <opaque_fragment>')
          .replace(
            '#include <normal_fragment_maps>',
            '#include <normal_fragment_maps>\nnormal = normalize((viewMatrix*vec4(landNormal,0.)).xyz);',
          ),
    });
  }

  private plan() {
    const { x0, z0, x1, z1, route } = this.ground,
      line = route.points.filter((_, i) => i % 32 === 0),
      gapTo = (x: number, z: number, size: number) => {
        let best = 1e9;
        for (const p of line) {
          const dx = Math.max(x - p.x, 0, p.x - x - size),
            dz = Math.max(z - p.z, 0, p.z - z - size);
          best = Math.min(best, dx * dx + dz * dz);
        }
        return Math.sqrt(best);
      },
      coarse = this.quality.terrain,
      split = (x: number, z: number, size: number) => {
        const gap = gapTo(x, z, size);
        if ((size === 1024 && gap < 1300) || (size === 512 && gap < 620)) {
          const h = size / 2;
          for (const [a, b] of [
            [0, 0],
            [h, 0],
            [0, h],
            [h, h],
          ])
            split(x + a, z + b, h);
          return;
        }
        const step = size === 1024 ? 64 : size === 512 ? 32 : gap < 24 ? 4 : gap < 230 ? 8 * coarse : 16;
        this.tiles.push({ x, z, size, step, gap });
      };
    for (let x = x0; x < x1; x += 1024) for (let z = z0; z < z1; z += 1024) split(x, z, 1024);
  }

  private indices(n: number) {
    let list = this.index.get(n);
    if (!list) {
      const w = n + 1,
        out: number[] = [];
      for (let r = 0; r < n; r++)
        for (let c = 0; c < n; c++) {
          const a = r * w + c;
          if ((r + c) % 2) out.push(a, a + w, a + 1, a + 1, a + w, a + w + 1);
          else out.push(a, a + w, a + w + 1, a, a + w + 1, a + 1);
        }
      // Skirts hide the seams between different resolutions.
      const base = w * w;
      for (let i = 0; i < n; i++) {
        const edges = [
          [i, i + 1, 0],
          [n * w + i + 1, n * w + i, 1],
          [(i + 1) * w, i * w, 2],
          [i * w + n, (i + 1) * w + n, 3],
        ];
        for (const [a, b, e] of edges) {
          const flip = e === 1 || e === 2,
            sa = base + e * w + (flip ? i + 1 : i),
            sb = base + e * w + (flip ? i : i + 1);
          out.push(a, b, sa, b, sb, sa);
        }
      }
      this.index.set(n, (list = Uint16Array.from(out)));
    }
    return list;
  }

  private build(tile: Tile) {
    const { x, z, size, step } = tile,
      { ground } = this,
      n = size / step,
      w = n + 1,
      wide = n + 3,
      heights = new Float32Array(wide * wide);
    let lo = 1e9,
      hi = -1e9;
    for (let r = 0; r < wide; r++)
      for (let c = 0; c < wide; c++) {
        const tx = x + (c - 1) * step, tz = z + (r - 1) * step;
        const base = ground.height(tx, tz, step <= 16);
        const h = ground.streets?.cut(tx, tz, base) ?? base;
        heights[r * wide + c] = h;
        if (h < lo) lo = h;
        if (h > hi) hi = h;
      }
    const count = w * w + 4 * w,
      position = new Float32Array(count * 3),
      normal = new Int8Array(count * 4),
      cut = new Uint8Array(count),
      put = (i: number, r: number, c: number, drop: number) => {
        const k = (r + 1) * wide + c + 1,
          dx = heights[k - 1] - heights[k + 1],
          dz = heights[k - wide] - heights[k + wide],
          inv = 127 / Math.hypot(dx, 2 * step, dz);
        position[3 * i] = c * step;
        position[3 * i + 1] = heights[k] - drop;
        position[3 * i + 2] = r * step;
        normal[4 * i] = dx * inv;
        normal[4 * i + 1] = 2 * step * inv;
        normal[4 * i + 2] = dz * inv;
        if (step <= 8) cut[i] = ground.cutting(x + c * step, z + r * step) * 255;
      },
      skirt = step * 0.5 + 0.6;
    for (let r = 0, i = 0; r < w; r++) for (let c = 0; c < w; c++, i++) put(i, r, c, 0);
    for (let k = 0; k < w; k++) {
      put(w * w + k, 0, k, skirt);
      put(w * w + w + k, n, k, skirt);
      put(w * w + 2 * w + k, k, 0, skirt);
      put(w * w + 3 * w + k, k, n, skirt);
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(position, 3));
    g.setAttribute('normal', new BufferAttribute(normal, 4, true));
    g.setAttribute('cut', new BufferAttribute(cut, 1, true));
    g.setIndex(new BufferAttribute(this.indices(n), 1));
    g.boundingSphere = new Sphere(new Vector3(size / 2, (lo + hi) / 2, size / 2), Math.hypot(size * 0.7072, (hi - lo) / 2 + skirt));
    const mesh = (tile.mesh = new Mesh(g, this.plain));
    mesh.position.set(x, 0, z);
    mesh.updateMatrix();
    mesh.matrixAutoUpdate = false;
    mesh.receiveShadow = true;
    mesh.castShadow = tile.gap < 260;
    this.group.add(mesh);
  }

  private paint(tile: Tile) {
    const { route } = this.ground,
      near: number[] = [];
    if (tile.gap < 20)
      for (let s = 0; s < route.length; s += 4) {
        const p = route.points[s];
        if (p.x > tile.x - 24 && p.x < tile.x + TILE + 24 && p.z > tile.z - 24 && p.z < tile.z + TILE + 24) near.push(s);
      }
    tile.painted = paintTile(
      this.features,
      route,
      near,
      this.ground.gardens,
      tile.x,
      tile.z,
      tile.gap < 40 ? this.quality.paint : 256,
      this.season,
      this.quality.anisotropy,
      this.ground.streets,
    );
    this.soil.set(tile.x + ',' + tile.z, tile.painted);
    tile.mesh!.material = this.material('PAINT', {
      uPaint: { value: tile.painted.texture },
      uTile: { value: new Vector3(tile.x, tile.z, 1 / TILE) },
    });
  }

  private unpaint(tile: Tile) {
    tile.mesh!.material.dispose();
    tile.mesh!.material = this.plain;
    tile.painted!.texture.dispose();
    tile.painted = undefined;
    this.soil.delete(tile.x + ',' + tile.z);
  }

  /** Whether the 256 m tile at this corner has been painted (or never will be). */
  ready(x: number, z: number) {
    return this.soil.has(x + ',' + z);
  }

  /** Whether grass and trees may stand here (not on lanes, yards, courts). */
  fertile(x: number, z: number) {
    const cx = Math.floor(x / TILE) * TILE,
      cz = Math.floor(z / TILE) * TILE,
      tile = this.soil.get(cx + ',' + cz);
    if (!tile) return true;
    return tile.soil[Math.floor((z - cz) / 2) * SOIL_CELLS + Math.floor((x - cx) / 2)] === 1;
  }

  /** Build what the camera can reach, nearest first. Returns true while work remains. */
  update(x: number, z: number, budget: number) {
    const start = performance.now(),
      far = (t: Tile) => Math.hypot(t.x + t.size / 2 - x, t.z + t.size / 2 - z) - t.size * 0.7,
      wait: [number, Tile][] = [];
    for (const t of this.tiles) {
      const d = far(t);
      if (!t.mesh) {
        if (d < 3600) wait.push([d + (t.size > 256 ? 300 : 0), t]);
      } else if (t.size === TILE) {
        if (!t.painted && t.gap < 420 && d < 720) wait.push([d + 60, t]);
        else if (t.painted && d > 1050) this.unpaint(t);
      }
    }
    if (!wait.length) return false;
    wait.sort((a, b) => a[0] - b[0]);
    for (const [, t] of wait) {
      if (!t.mesh) this.build(t);
      else this.paint(t);
      if (performance.now() - start > budget) return true;
    }
    return true;
  }

  /** Mountains beyond the surveyed box. */
  private horizon() {
    const { far, box } = this.ground.pack,
      { data, cols, step } = far,
      stride = this.quality.terrain,
      n = Math.floor((cols - 1) / stride),
      s = step * stride,
      chunk = Math.ceil(n / 8);
    for (let cr = 0; cr < n; cr += chunk)
      for (let cc = 0; cc < n; cc += chunk) {
        const rows = Math.min(chunk, n - cr),
          columns = Math.min(chunk, n - cc),
          w = columns + 1,
          position = new Float32Array(w * (rows + 1) * 3),
          normal = new Int8Array(w * (rows + 1) * 4),
          index: number[] = [],
          at = (r: number, c: number) => data[clamp(r, 0, n) * stride * cols + clamp(c, 0, n) * stride];
        for (let r = 0, i = 0; r <= rows; r++)
          for (let c = 0; c <= columns; c++, i++) {
            const gx = far.x + (cc + c) * s,
              gz = far.z + (cr + r) * s,
              inside = Math.min(gx - box[0], box[2] - gx, gz - box[1], box[3] - gz),
              dx = at(cr + r, cc + c - 1) - at(cr + r, cc + c + 1),
              dz = at(cr + r - 1, cc + c) - at(cr + r + 1, cc + c),
              inv = 127 / Math.hypot(dx, 2 * s, dz);
            position[3 * i] = gx;
            // Duck under the detailed terrain where they overlap.
            position[3 * i + 1] = at(cr + r, cc + c) - (inside > -s ? 14 : 0) + (noise2(gx * 0.004, gz * 0.004) - 0.5) * 8;
            position[3 * i + 2] = gz;
            normal[4 * i] = dx * inv;
            normal[4 * i + 1] = 2 * s * inv;
            normal[4 * i + 2] = dz * inv;
            if (r < rows && c < columns && inside < s * 1.2) index.push(i, i + w, i + 1, i + 1, i + w, i + w + 1);
          }
        if (!index.length) continue;
        const g = new BufferGeometry();
        g.setAttribute('position', new BufferAttribute(position, 3));
        g.setAttribute('normal', new BufferAttribute(normal, 4, true));
        g.setIndex(index);
        g.computeBoundingSphere();
        const mesh = new Mesh(g, this.distant);
        mesh.matrixAutoUpdate = false;
        mesh.name = 'horizon';
        this.group.add(mesh);
      }
  }

  dispose() {
    this.group.removeFromParent();
    for (const t of this.tiles) {
      if (t.painted) this.unpaint(t);
      t.mesh?.geometry.dispose();
    }
    this.plain.dispose();
    this.distant.dispose();
    (this.uniforms.uSplat.value as Texture).dispose();
  }
}

/** Forest, field and bare ground as soft-edged weights. */
function splat(ground: Ground) {
  const { cover, coverCols, coverRows: rows } = ground.pack,
    data = new Uint8Array(cover.length * 4);
  for (let i = 0; i < cover.length; i++) {
    const c = cover[i];
    data[4 * i] = c === Cover.Broadleaf || c === Cover.Conifer ? 255 : c === Cover.Orchard ? 60 : 0;
    data[4 * i + 1] = c === Cover.Field ? 255 : c === Cover.Paddy ? 200 : c === Cover.Orchard ? 90 : 0;
    data[4 * i + 2] = c === Cover.Built ? 255 : c === Cover.Rock ? 230 : c === Cover.Water ? 200 : 0;
    data[4 * i + 3] = c === Cover.Conifer ? 255 : 0;
  }
  const t = new DataTexture(data, coverCols, rows, RGBAFormat);
  t.minFilter = LinearMipmapLinearFilter;
  t.magFilter = LinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  return t;
}
