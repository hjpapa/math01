import {
  BufferGeometry,
  Color,
  DoubleSide,
  Float32BufferAttribute,
  GLSL3,
  Group,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  InstancedMesh,
  LinearFilter,
  LinearMipmapLinearFilter,
  Mesh,
  MeshDepthMaterial,
  MeshLambertMaterial,
  NoBlending,
  NoColorSpace,
  Object3D,
  OrthographicCamera,
  RawShaderMaterial,
  RGBADepthPacking,
  Scene,
  Sphere,
  SRGBColorSpace,
  TextureLoader,
  UnsignedByteType,
  Vector2,
  Vector3,
  WebGLRenderTarget,
  type Texture,
  type WebGLRenderer,
} from 'three';
import { clamp, hash2, noise2 } from '../engine/noise';
import type { Quality } from '../engine/quality';
import { shade, shared } from '../engine/shading';
import { isUrbanStyle, type MapRoute } from '../game/route';
import type { Ground } from './ground';
import { Cover, type Season } from './pack';
import { TILE } from './paint';
import type { Terrain } from './terrain';
import { Cell, growTree, SPECIES, SPECIES_NAMES, type SpeciesName } from './trees';

const VIEWS = 8,
  STRIDE = 8;

type Tint = [number, number, number, number];

/** Leaf colours (linear, at mid brightness) and how strongly they replace the photograph. */
const FOLIAGE: Record<Season, Partial<Record<SpeciesName, Tint[]>> & { any: Tint[] }> = {
  spring: {
    any: [[0.105, 0.17, 0.028, 0.85], [0.13, 0.185, 0.03, 0.85], [0.08, 0.14, 0.026, 0.85]],
    oak: [[0.13, 0.16, 0.036, 0.85], [0.155, 0.17, 0.045, 0.85]],
    cherry: [[1, 1, 1, 0]],
    apple: [[1, 1, 1, 0]],
  },
  summer: { any: [[0.04, 0.082, 0.017, 0.8], [0.051, 0.096, 0.02, 0.8], [0.032, 0.068, 0.016, 0.8], [0.06, 0.1, 0.022, 0.75]], apple: [[0.05, 0.085, 0.022, 0.8]] },
  autumn: {
    any: [[0.3, 0.13, 0.022, 0.9], [0.36, 0.2, 0.026, 0.9], [0.19, 0.15, 0.03, 0.85], [0.11, 0.12, 0.028, 0.8]],
    oak: [[0.23, 0.095, 0.026, 0.92], [0.19, 0.11, 0.03, 0.9], [0.29, 0.135, 0.028, 0.92], [0.12, 0.115, 0.032, 0.85]],
    oak2: [[0.32, 0.072, 0.02, 0.92], [0.25, 0.115, 0.028, 0.92], [0.15, 0.12, 0.03, 0.88]],
    ash: [[0.38, 0.26, 0.03, 0.92], [0.28, 0.21, 0.035, 0.9], [0.16, 0.16, 0.032, 0.85]],
    cherry: [[0.4, 0.095, 0.022, 0.92], [0.36, 0.15, 0.024, 0.9], [0.29, 0.058, 0.02, 0.92]],
    ginkgo: [[0.56, 0.36, 0.024, 0.95], [0.5, 0.33, 0.028, 0.95]],
    zelkova: [[0.36, 0.14, 0.026, 0.92], [0.3, 0.085, 0.022, 0.92], [0.4, 0.23, 0.03, 0.92]],
    willow: [[0.2, 0.19, 0.036, 0.8]],
    apple: [[1, 1, 1, 0]],
    bush: [[0.27, 0.085, 0.026, 0.9], [0.18, 0.14, 0.034, 0.85], [0.1, 0.105, 0.028, 0.8]],
  },
  winter: { any: [[1, 1, 1, 0]] },
};
/** Autumn hills are browner than single leaves suggest. */
const MELLOW: Partial<Record<SpeciesName, Tint[]>> = {},
  soften = (list: Tint[]) =>
    list.map(([r, g, b, a]): Tint => {
      const l = 0.3 * r + 0.59 * g + 0.11 * b,
        k = a ? 0.2 : 0;
      return [(r + (l - r) * k) * 0.9, (g + (l - g) * k) * 0.9, (b + (l - b) * k) * 0.9, a];
    });
const EVERGREEN: Tint[] = [[0.03, 0.052, 0.018, 0.75], [0.038, 0.06, 0.02, 0.75], [0.026, 0.044, 0.017, 0.75]];

const cellFor = (name: SpeciesName, season: Season): Cell | undefined =>
  season === 'spring' && (name === 'cherry' || name === 'apple') ? Cell.Blossom : season !== 'autumn' && name === 'apple' ? Cell.CherryLeaf : undefined;

/** Average luminance of each atlas cell, so tints land at the same brightness. */
const CELL_LUMA = [0.177, 0.157, 0.145, 0.358, 0.062, 0.611, 0.074, 0.114, 0.074, 0.08, 0.129, 0.143, 0.087, 0.085, 0.162, 0.07];

let atlas: Promise<Texture> | undefined;
export function loadPlants(base: string, anisotropy: number) {
  return (atlas ??= new TextureLoader().loadAsync(base + 'plants.webp').then((t) => {
    t.colorSpace = SRGBColorSpace;
    t.flipY = false;
    t.minFilter = LinearMipmapLinearFilter;
    t.anisotropy = Math.min(4, anisotropy);
    return t;
  }));
}

const RECOLOR = /* glsl */ `
  vec3 season(vec3 c, vec4 tint, float leaf, float luma){
    float l = dot(c,vec3(.3,.59,.11));
    return mix(c,tint.rgb*l/luma,tint.a*leaf);
  }
`;

/** Photographs every species from eight sides into one atlas: colour and normals. */
function takePortraits(renderer: WebGLRenderer, plants: Texture, forms: BufferGeometry[], frames: Vector2[], width: number, height: number) {
  const over = 3,
    shot = new WebGLRenderTarget(width * over, height * over, { count: 2, type: UnsignedByteType, minFilter: LinearFilter, magFilter: LinearFilter }),
    sheet = new WebGLRenderTarget(width * VIEWS, height * forms.length, {
      count: 2,
      type: UnsignedByteType,
      minFilter: LinearMipmapLinearFilter,
      magFilter: LinearFilter,
      depthBuffer: false,
    }),
    camera = new OrthographicCamera(-0.5, 0.5, 1, 0, 0.01, 6),
    scene = new Scene(),
    model = new RawShaderMaterial({
      glslVersion: GLSL3,
      side: DoubleSide,
      blending: NoBlending,
      uniforms: { map: { value: plants }, uBark: { value: new Vector3(1, 1, 1) } },
      vertexShader: /* glsl */ `
        in vec3 position; in vec3 normal; in vec2 uv; in vec4 trait;
        uniform mat4 projectionMatrix, viewMatrix;
        out vec2 vUv; out vec3 vN; out vec4 vTrait;
        void main(){ vUv=uv; vN=normal; vTrait=trait; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
      fragmentShader: /* glsl */ `
        precision highp float;
        in vec2 vUv; in vec3 vN; in vec4 vTrait;
        uniform sampler2D map; uniform vec3 uBark;
        layout(location=0) out vec4 color; layout(location=1) out vec4 bump;
        void main(){
          vec4 c = textureLod(map,vUv,1.);
          if (c.a<.4) discard;
          vec3 k = c.rgb*mix(uBark,vec3(1.),vTrait.g)*vTrait.r*(.82+.36*vTrait.a);
          color = vec4(pow(clamp(k,0.,1.),vec3(1./2.2)),1.);
          bump = vec4(normalize(vN)*.5+.5,vTrait.g);
        }`,
    }),
    copy = new RawShaderMaterial({
      glslVersion: GLSL3,
      depthTest: false,
      depthWrite: false,
      blending: NoBlending,
      uniforms: { a: { value: shot.textures[0] }, b: { value: shot.textures[1] }, px: { value: [1 / (width * over), 1 / (height * over)] }, fill: { value: new Color() } },
      vertexShader: `in vec3 position; out vec2 uv; void main(){ uv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }`,
      fragmentShader: /* glsl */ `
        precision highp float;
        in vec2 uv; uniform sampler2D a, b; uniform vec2 px; uniform vec3 fill;
        layout(location=0) out vec4 color; layout(location=1) out vec4 bump;
        void main(){
          vec3 c=vec3(0.); vec4 n=vec4(0.); float w=0.;
          for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){
            vec2 p=uv+vec2(x,y)*px; vec4 s=textureLod(a,p,0.);
            c+=s.rgb*s.a; n+=textureLod(b,p,0.)*s.a; w+=s.a;
          }
          color = vec4(w>0.?c/w:fill,w/9.);
          bump = w>0.?n/w:vec4(.5,1.,.5,1.);
        }`,
    }),
    quad = new Mesh(new BufferGeometry().setAttribute('position', new Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)), copy),
    subject = new Mesh(undefined, model),
    paper = new Scene(),
    clear = renderer.getClearColor(new Color()),
    alpha = renderer.getClearAlpha();
  quad.frustumCulled = subject.frustumCulled = false;
  scene.add(subject);
  paper.add(quad);
  for (const t of sheet.textures) t.generateMipmaps = false;
  renderer.setClearColor(0x000000, 0);
  forms.forEach((form, row) => {
    const name = SPECIES_NAMES[row],
      { barkTone } = SPECIES[name],
      { x: wide, y: top } = frames[row];
    subject.geometry = form;
    model.uniforms.uBark.value.set(...(barkTone ?? [1, 1, 1]));
    copy.uniforms.fill.value.setRGB(0.34, 0.4, 0.2);
    camera.left = -wide / 2;
    camera.right = wide / 2;
    camera.bottom = 0;
    camera.top = top;
    camera.updateProjectionMatrix();
    for (let k = 0; k < VIEWS; k++) {
      const a = (k / VIEWS) * Math.PI * 2;
      camera.position.set(Math.cos(a) * 3, 0, Math.sin(a) * 3);
      camera.lookAt(0, 0, 0);
      renderer.setRenderTarget(shot);
      renderer.clear();
      renderer.render(scene, camera);
      if (row === forms.length - 1 && k === VIEWS - 1) for (const t of sheet.textures) t.generateMipmaps = true;
      sheet.viewport.set(k * width, row * height, width, height);
      sheet.scissor.copy(sheet.viewport);
      sheet.scissorTest = true;
      renderer.setRenderTarget(sheet);
      renderer.render(paper, camera);
    }
  });
  renderer.setRenderTarget(null);
  renderer.setClearColor(clear, alpha);
  shot.dispose();
  model.dispose();
  copy.dispose();
  quad.geometry.dispose();
  return sheet;
}

interface Grove {
  key: string;
  x: number;
  z: number;
  data: Float32Array;
  tint: Uint8Array;
  count: number;
  mesh?: Mesh;
}

interface Planted {
  x: number;
  y: number;
  z: number;
  height: number;
  species: number;
}

/** Real forests: placed from the land cover, drawn as meshes nearby and portraits beyond. */
export class Forest {
  readonly group = new Group();
  private groves = new Map<string, Grove>();
  private rows = new Map<string, Planted[]>();
  private forms: BufferGeometry[];
  private portraits: WebGLRenderTarget;
  private far: MeshLambertMaterial;
  private farDepth: MeshDepthMaterial;
  private near: MeshLambertMaterial;
  private nearDepth: MeshDepthMaterial;
  private meshes: InstancedMesh[] = [];
  private quad = [new Float32BufferAttribute([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0], 3), new Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2)] as const;
  private last = new Vector3(1e9, 0, 0);

  constructor(
    renderer: WebGLRenderer,
    plants: Texture,
    private ground: Ground,
    private route: MapRoute,
    private terrain: Terrain,
    private season: Season,
    private quality: Quality,
  ) {
    this.group.name = 'forest';
    const small = quality.tier === 'low' ? 0.5 : 1;
    this.forms = SPECIES_NAMES.map((n) => growTree(n, season === 'winter', cellFor(n, season), quality.tier === 'low' ? 0.7 : 1));
    // Outline of each tree, seen from any side.
    const frames = this.forms.map((g) => {
      const p = g.getAttribute('position');
      let wide = 0,
        top = 0;
      for (let i = 0; i < p.count; i++) {
        wide = Math.max(wide, Math.hypot(p.getX(i), p.getZ(i)));
        top = Math.max(top, p.getY(i));
      }
      return new Vector2(wide * 2 + 0.02, top + 0.015);
    });
    this.portraits = takePortraits(renderer, plants, this.forms, frames, 192 * small, 256 * small);
    const [color, bump] = this.portraits.textures;
    color.colorSpace = bump.colorSpace = NoColorSpace;

    const rows = SPECIES_NAMES.length,
      luma = SPECIES_NAMES.map((n) => CELL_LUMA[cellFor(n, season) ?? SPECIES[n].leaf]),
      billboard = /* glsl */ `
        attribute vec4 aTree;
        attribute vec4 aLook;
        attribute vec4 aTint;
        varying vec2 vCell;
        varying vec4 vFrame;
        varying vec4 vTint;
        varying vec2 vTurn;
        uniform vec4 uWeather;
        uniform vec3 uSun;
        uniform vec2 uFrame[${rows}];
      `,
      place = /* glsl */ `
        vec3 root = (modelMatrix*vec4(aTree.xyz,1.)).xyz;
        vec3 toEye = isOrthographic ? vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]) : cameraPosition-root;
        vec2 flat2 = normalize(toEye.xz+vec2(1e-5,0.));
        vec3 across = vec3(flat2.y,0.,-flat2.x);
        float gap = length(toEye);
        // Meshes take over close by; keep the shadow pass complete.
        float keep = isOrthographic ? 1. : step(uWeather.w,gap);
        vec2 frame = uFrame[int(aLook.x+.5)];
        // Seen from above, the crown leans back towards the eye so it keeps its volume.
        vec3 lean = vec3(0.,1.,0.);
        if (!isOrthographic){
          float steep = toEye.y/max(gap,1.);
          lean = normalize(mix(lean,normalize(cross(toEye,across)),smoothstep(.12,.7,steep)*.82));
        }
        vec3 transformed = aTree.xyz+(across*position.x*frame.x*aLook.z+vec3(0.,.55*frame.y,0.)+lean*(position.y-.55)*frame.y)*aTree.w*keep;
        float a = (atan(flat2.y,flat2.x)-aLook.y)/6.2831853*${VIEWS.toFixed(1)};
        a = mod(a,${VIEWS.toFixed(1)});
        float f0 = floor(a), f1 = mod(f0+1.,${VIEWS.toFixed(1)});
        vCell = vec2(uv.x,(aLook.x+uv.y)/${rows.toFixed(1)});
        vFrame = vec4(f0,f1,a-f0,aLook.w);
        vTint = aTint;
        vTurn = vec2(cos(aLook.y),sin(aLook.y));
      `,
      sample = /* glsl */ `
        vec2 s0 = vec2((clamp(vCell.x,.01,.99)+vFrame.x)/${VIEWS.toFixed(1)},vCell.y), s1 = vec2((clamp(vCell.x,.01,.99)+vFrame.y)/${VIEWS.toFixed(1)},vCell.y);
        vec4 c0 = texture2D(map,s0), c1 = texture2D(map,s1);
        float w = smoothstep(.25,.75,vFrame.z);
        vec4 face = mix(c0,c1,w);
        vec2 dx = dFdx(vCell)*vec2(${(192 * small).toFixed(1)},${(256 * small * rows).toFixed(1)}), dy = dFdy(vCell)*vec2(${(192 * small).toFixed(1)},${(256 * small * rows).toFixed(1)});
        float level = max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy))));
        // Distant foliage loses coverage in the mip chain; win it back. Bare crowns stay see-through.
        ${
          season === 'winter'
            ? `vec2 grain = floor(vCell*vec2(${(192 * small).toFixed(1)},${(256 * small * rows).toFixed(1)})/exp2(floor(level+.5)));
        float solid = step(${SPECIES_NAMES.map((n, i) => (SPECIES[n].evergreen ? `abs(vCell.y*${rows.toFixed(1)}-${(i + 0.5).toFixed(1)})<.5` : '')).filter(Boolean).join('||') || 'false'} ? .40 : mix(.34,1.02,fract(sin(dot(grain,vec2(12.9898,78.233)))*43758.5453)),face.a);`
            : 'float solid = face.a*(1.+level*.42);'
        }
      `;
    this.far = shade(new MeshLambertMaterial({ map: color, side: DoubleSide }), {
      id: 'portrait' + small,
      leaf: 0.75,
      outdoors: true,
      sheltered: true,
      uniforms: { uBump: { value: bump }, uLuma: { value: luma }, uFrame: { value: frames } },
      vertex: (s) =>
        s
          .replace('#include <common>', '#include <common>\n' + billboard)
          .replace('#include <begin_vertex>', place)
          .replace('#include <shadowmap_vertex>', '#ifdef USE_SHADOWMAP\nworldPosition.xyz += uSun*aTree.w*aLook.z*frame.x*.52;\n#endif\n#include <shadowmap_vertex>'),
      fragment: (s) =>
        s
          .replace('float skyOpen', `varying vec2 vCell;\nvarying vec4 vFrame;\nvarying vec4 vTint;\nvarying vec2 vTurn;\nuniform sampler2D uBump;\nuniform float uLuma[${rows}];\n${RECOLOR}\nfloat skyOpen`)
          .replace(
            '#include <map_fragment>',
            /* glsl */ `
            ${sample}
            if (solid<.42) discard;
            vec4 b = mix(texture2D(uBump,s0),texture2D(uBump,s1),w);
            vec3 leafColor = face.rgb*face.rgb*(face.rgb*.2+.8);
            float luma = uLuma[int(vCell.y*${rows.toFixed(1)})]*.8;
            leafColor = season(leafColor,vTint,b.a,luma)*(.82+.36*vFrame.w);
            vec3 n0 = b.rgb*2.-1.;
            vec3 leafNormal = normalize(vec3(n0.x*vTurn.x-n0.z*vTurn.y,n0.y,n0.x*vTurn.y+n0.z*vTurn.x));
            float snowy = uWeather.y*smoothstep(.1,.75,leafNormal.y+.25*n0.x);
            leafColor = mix(leafColor,vec3(.75,.8,.86),snowy*.85);
            diffuseColor.rgb = leafColor;`,
          )
          .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize((viewMatrix*vec4(leafNormal,0.)).xyz);'),
    });
    this.farDepth = new MeshDepthMaterial({ depthPacking: RGBADepthPacking, map: color, side: DoubleSide });
    this.farDepth.onBeforeCompile = (shader) => {
      shader.uniforms.uWeather = shared.uWeather;
      shader.uniforms.uSun = shared.uSun;
      shader.uniforms.uFrame = { value: frames };
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\n#define USE_CELL\n' + billboard)
        .replace('#include <begin_vertex>', place);
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec2 vCell;\nvarying vec4 vFrame;')
        .replace('#include <map_fragment>', sample + '\nif (solid<.42) discard;');
    };
    this.farDepth.customProgramCacheKey = () => 'portraitDepth' + small;

    const sway = /* glsl */ `
        attribute vec4 trait;
        attribute vec4 aTint;
        attribute vec4 aLook;
        attribute vec4 aPrune;
        varying vec2 vOver;
        uniform float uTime;
        uniform vec4 uWeather;
      `,
      bend = /* glsl */ `#include <begin_vertex>
        {
          // How far this leaf reaches over the carriageway, and its height above the clearance.
          vec3 off = mat3(instanceMatrix)*position;
          vOver = trait.g>.5 ? vec2(dot(off.xz,aPrune.xy)-aPrune.z,off.y-aPrune.w) : vec2(-1.,1.);
        }
        {
          float phase = instanceMatrix[3].x*.13+instanceMatrix[3].z*.17;
          float gust = sin(uTime*1.1+phase)*.6+sin(uTime*2.7+phase*2.3)*.25;
          float flutter = sin(uTime*7.+position.x*31.+position.y*17.+phase)*.35;
          transformed.xz += vec2(.8,.5)*(gust*position.y*position.y*.011+flutter*trait.b*.0045)*uWeather.z;
        }`;
    this.near = shade(
      new MeshLambertMaterial({ map: plants, side: DoubleSide, alphaTest: 0.45, alphaToCoverage: quality.samples > 0 }),
      {
        id: 'tree',
        leaf: 1,
        outdoors: true,
        sheltered: true,
        vertex: (s) =>
          s
            .replace('#include <common>', '#include <common>\n' + sway + 'varying vec4 vTrait;\nvarying vec4 vTint;\nvarying vec4 vLook;')
            .replace('#include <begin_vertex>', bend + '\nvTrait=trait;\nvTint=aTint;\nvLook=aLook;'),
        fragment: (s) =>
          s
            .replace('float skyOpen', `varying vec4 vTrait;\nvarying vec4 vTint;\nvarying vec4 vLook;\nvarying vec2 vOver;\n${RECOLOR}\nfloat skyOpen`)
            .replace(
              '#include <map_fragment>',
              /* glsl */ `#include <map_fragment>
              // Pruned over the carriageway, and never in the lens.
              if ((vOver.x>0. && vOver.y<0.) || length(vViewPosition)<1.6+2.6*gradientNoise(gl_FragCoord.xy)) discard;
              {
                // Sprays seen edge-on would read as shards of paper.
                vec3 plane = normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));
                diffuseColor.a *= mix(1.,smoothstep(.06,.34,abs(dot(plane,normalize(vViewPosition)))),vTrait.g);
              }
              diffuseColor.rgb = season(diffuseColor.rgb,vTint,vTrait.g,vLook.x);
              diffuseColor.rgb *= mix(vLook.yzw,vec3(1.),vTrait.g)*vTrait.r*(.82+.36*vTrait.a);`,
            )
            .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nif (vTrait.g>.5) normal = normalize(vNormal);\ndiffuseColor.rgb = mix(diffuseColor.rgb,vec3(.75,.8,.86),uWeather.y*.85*smoothstep(.15,.7,inverseTransformDirection(normal,viewMatrix).y));'),
      },
    );
    this.nearDepth = new MeshDepthMaterial({ depthPacking: RGBADepthPacking, map: plants, alphaTest: 0.45, side: DoubleSide });
    this.nearDepth.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = shared.uTime;
      shader.uniforms.uWeather = shared.uWeather;
      shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\n' + sway).replace('#include <begin_vertex>', bend);
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec2 vOver;')
        .replace('#include <map_fragment>', 'if (vOver.x>0. && vOver.y<0.) discard;\n#include <map_fragment>');
    };
    this.nearDepth.customProgramCacheKey = () => 'treeDepth';

    const plenty = quality.tier === 'low' ? 40 : 130;
    SPECIES_NAMES.forEach((name, i) => {
      const room = name === 'apple' ? plenty * 2 : plenty;
      const g = this.forms[i];
      g.setAttribute('aTint', new InstancedBufferAttribute(new Uint8Array(room * 4), 4, true));
      const look = new InstancedBufferAttribute(new Float32Array(room * 4), 4),
        [r, gg, b] = SPECIES[name].barkTone ?? [1, 1, 1];
      for (let k = 0; k < room; k++) look.setXYZW(k, luma[i], r, gg, b);
      g.setAttribute('aLook', look);
      g.setAttribute('aPrune', new InstancedBufferAttribute(new Float32Array(room * 4), 4));
      const m = new InstancedMesh(g, this.near, room);
      m.count = 0;
      m.castShadow = m.receiveShadow = true;
      m.customDepthMaterial = this.nearDepth;
      m.frustumCulled = false;
      m.name = 'tree-' + name;
      this.meshes.push(m);
      this.group.add(m);
    });
    this.avenue();
  }

  private index = (n: SpeciesName) => SPECIES_NAMES.indexOf(n);

  private tintFor(species: number, dice: number): Tint {
    const name = SPECIES_NAMES[species];
    if (SPECIES[name].evergreen) return EVERGREEN[Math.floor(dice * EVERGREEN.length)];
    const list = this.season === 'autumn' ? (MELLOW[name] ??= soften(FOLIAGE.autumn[name] ?? FOLIAGE.autumn.any)) : (FOLIAGE[this.season][name] ?? FOLIAGE[this.season].any);
    return list[Math.floor(dice * list.length)];
  }

  /** Street trees and the rows drawn on the map. */
  private avenue() {
    const { route, ground } = this,
      { stopsigns, branches } = route.pack.route,
      add = (x: number, y: number, z: number, name: SpeciesName, height: number) => {
        const k = Math.floor(x / TILE) + ',' + Math.floor(z / TILE),
          list = this.rows.get(k) ?? [];
        list.push({ x, y, z, height, species: this.index(name) });
        this.rows.set(k, list);
      },
      blocked = (s: number, side: number, room: number) =>
        branches.some(([at, sd, skew, width]) => sd === side && Math.abs(at + skew * route.at(at).half - s) < width / 2 + room) ||
        stopsigns.some(([at, sd]) => sd === side && Math.abs(at - s) < 6);
    // Ten-metre spacing puts the opposite row on odd metres.
    for (let s = 4; s < route.length; s++) {
      const p = route.at(s);
      if (p.span || route.counter.has(s)) continue;
      const town = isUrbanStyle(p.style),
        blossom = p.style === 'cherry' || (route.key === 'lake' && (p.style === 'lake' || p.style === 'valley')) || p.style === 'park',
        shops = route.key === 'west' && (p.name === '원앙길' || p.name === '원앙4길'),
        every = shops ? 32 : p.style === 'cherry' ? 8 : town ? 10 : blossom ? 10 : 0;
      if (!every) continue;
      for (const side of [-1, 1]) {
        const at = s + (side > 0 ? 0 : every / 2);
        if (at % every !== 0 || blocked(s, side, 4.5)) continue;
        if (shops && s >= (side > 0 ? 5635 : 5674) && s < 5718) continue; // parking entrance and shop doors
        if (town && (s % 40 === 12 || s % 40 === 32)) continue; // lamp posts
        const out = town ? (p.style === 'business' ? 1.15 : 1.3) : 2.5,
          q = route.points[s],
          t = route.tangents[s],
          x = q.x - t.z * side * (p.half + out),
          z = q.z + t.x * side * (p.half + out),
          land = ground.height(x, z);
        if (!town && (land < q.y - 2.2 || land > q.y + 2.4 || hash2(s, side) > 0.86)) continue;
        const name: SpeciesName = blossom ? 'cherry' : shops || p.style === 'avenue' || p.style === 'business' ? 'ginkgo' : 'zelkova',
          [lo, hi] = SPECIES[name].height;
        const size = shops ? 4.4 + hash2(s, side) * 2.1 : lo + (hi - lo) * hash2(s + 5, side + 9) * (town ? 0.7 : 1);
        add(x, town ? q.y + 0.12 : land - 0.05, z, name, size);
      }
    }
    // Group plantings on the inside of surveyed park and residential parcels.
    for (const [x, z, bearing, length, estate] of ground.gardens) {
      const dx = Math.cos(bearing),
        dz = -Math.sin(bearing);
      const spacing = 2.65;
      for (let i = 0.85; i < length - 0.24; i += spacing) {
        const along = i - length * 0.5;
        if ((estate && Math.abs(along) < 5.9) || hash2(x, Math.trunc(i / 13) + z) < 0.19) continue;
        const u = x + dx * along,
          v = z + dz * along;
        const style = hash2(i, x + z),
          tree = style > 0.87;
        add(u, ground.height(u, v) - 0.06, v, tree ? (style > 0.95 ? 'redpine' : 'zelkova') : 'bush', (tree ? 3.55 : 0.91) * (1 + 0.6 * hash2(i, z)));
      }
    }
    const { trees } = route.pack.places;
    for (let i = 0; i < trees.length; i += 2) {
      const [x, z] = [trees[i], trees[i + 1]],
        pass = ground.passes(x, z)[0];
      if (pass && pass.out < 2.4) continue;
      add(x, ground.height(x, z) - 0.05, z, hash2(x, z) > 0.4 ? 'zelkova' : 'ginkgo', 6 + 5 * hash2(z, x));
    }
  }

  private plant(cx: number, cz: number): Grove {
    const { ground, terrain, quality } = this,
      x0 = cx * TILE,
      z0 = cz * TILE,
      gap = this.gap(cx, cz),
      step = (gap < 140 ? 5.6 : gap < 520 ? 6.9 : gap < 1150 ? 9.5 : 14) / Math.sqrt(quality.forest),
      sparse = step > 12 ? 1.75 : step > 8.5 ? 1.4 : 1.08,
      out: number[] = [],
      tints: number[] = [],
      put = (x: number, y: number, z: number, h: number, species: number, dice: number) => {
        const [r, g, b, a] = this.tintFor(species, hash2(Math.floor(x * 7), Math.floor(z * 11)));
        out.push(x, y, z, h, species, dice * Math.PI * 2, (0.88 + 0.26 * hash2(z, x)) * sparse, hash2(x + 3, z));
        tints.push(Math.min(255, r * 255), Math.min(255, g * 255), Math.min(255, b * 255), a * 255);
      },
      n = Math.ceil(TILE / step);
    for (let r = 0; r < n; r++)
      for (let c = 0; c < n; c++) {
        const gx = cx * 1024 + c,
          gz = cz * 1024 + r,
          x = x0 + (c + 0.5 + (hash2(gx, gz) - 0.5) * 0.86) * step,
          z = z0 + (r + 0.5 + (hash2(gz, gx + 77) - 0.5) * 0.86) * step;
        if (x >= x0 + TILE || z >= z0 + TILE || !ground.contains(x, z)) continue;
        const kind = ground.cover(x, z),
          dice = hash2(gx + 13, gz + 31),
          wood = kind === Cover.Broadleaf || kind === Cover.Conifer;
        if (kind === Cover.Water) continue;
        // Scattered trees soften farmland and yards.
        const chance = wood ? 0.93 : kind === Cover.Orchard ? 0 : kind === Cover.Reed ? 0.05 : kind === Cover.Built ? 0.035 : kind === Cover.Lawn ? 0.06 : kind === Cover.Paddy ? 0.004 : kind === Cover.Field ? 0.012 : 0.03;
        if (dice > chance) continue;
        if (gap < 420 && !terrain.fertile(x, z)) continue;
        let h = 0;
        const pass = ground.passes(x, z)[0];
        let limit = 99;
        if (pass) {
          const kind2 = pass.profile.span?.[2];
          if (kind2 === 'tunnel' || kind2 === 'pass') {
            const [a, b] = pass.profile.span!;
            if (pass.out < 6 && Math.min(pass.at - a, b - pass.at) < 9) continue;
          } else if (kind2) {
            if (pass.out < 3.5) continue;
          } else {
            const verge = isUrbanStyle(pass.profile.style) ? 5.6 : 4.3;
            if (pass.out < verge) continue;
            limit = 3 + (pass.out - verge) * 1.9;
          }
        }
        if (ground.shore(x, z) < 3) continue;
        const spot = noise2(x * 0.011, z * 0.011),
          mixed = hash2(gx + 91, gz + 7);
        let name: SpeciesName;
        if (kind === Cover.Conifer) name = spot > 0.52 ? (mixed > 0.5 ? 'redpine' : 'redpine2') : spot > 0.3 ? (mixed > 0.45 ? 'whitepine' : 'whitepine2') : mixed > 0.7 ? 'whitepine' : 'redpine';
        else if (wood) name = mixed < 0.07 ? 'redpine2' : spot > 0.5 ? (mixed > 0.55 ? 'oak' : mixed > 0.28 ? 'oak2' : 'ash') : mixed > 0.62 ? 'ash' : mixed > 0.34 ? 'ash2' : 'oak2';
        else if (ground.shore(x, z) < 45) name = 'willow';
        else name = mixed > 0.66 ? 'zelkova' : mixed > 0.42 ? 'redpine' : mixed > 0.3 ? 'cherry' : mixed > 0.12 ? 'bush' : 'ginkgo';
        const [lo, hi] = SPECIES[name].height;
        h = (lo + (hi - lo) * hash2(gz + 5, gx + 3)) * (wood ? 0.86 + 0.3 * noise2(x * 0.02 + 9, z * 0.02) : 0.72);
        if (h > limit) {
          name = 'bush';
          h = clamp(limit * 0.5, 0.8, 2.2);
        }
        put(x, ground.height(x, z) - h * 0.02, z, h * (step > 12 ? 1.25 : step > 8.5 ? 1.12 : 1), this.index(name), dice * 9.7);
      }
    // Orchards stand in rows.
    for (let r = 0; r < TILE / 5; r++)
      for (let c = 0; c < TILE / 4; c++) {
        const x = x0 + c * 4 + 2,
          z = z0 + r * 5 + 2.5;
        if (ground.cover(x, z) !== Cover.Orchard || gap > 900) continue;
        const pass = ground.passes(x, z)[0];
        if ((pass && pass.out < 4.5) || (gap < 420 && !terrain.fertile(x, z)) || ground.shore(x, z) < 6) continue;
        const [lo, hi] = SPECIES.apple.height;
        put(x + (hash2(x, z) - 0.5) * 0.5, ground.height(x, z) - 0.05, z, lo + (hi - lo) * hash2(z, x), this.index('apple'), hash2(x, r));
      }
    for (const t of this.rows.get(cx + ',' + cz) ?? []) put(t.x, t.y, t.z, t.height, t.species, hash2(t.x * 3, t.z * 3));
    return { key: cx + ',' + cz, x: x0, z: z0, data: Float32Array.from(out), tint: Uint8Array.from(tints), count: out.length / STRIDE };
  }

  private gaps = new Map<string, number>();
  private gap(cx: number, cz: number) {
    const k = cx + ',' + cz;
    let best = this.gaps.get(k);
    if (best === undefined) {
      best = 1e9;
      const x = cx * TILE,
        z = cz * TILE;
      for (let i = 0; i < this.route.length; i += 32) {
        const p = this.route.points[i];
        best = Math.min(best, Math.max(x - p.x, 0, p.x - x - TILE) ** 2 + Math.max(z - p.z, 0, p.z - z - TILE) ** 2);
      }
      this.gaps.set(k, (best = Math.sqrt(best)));
    }
    return best;
  }

  private mount(g: Grove) {
    if (!g.count) return;
    const geometry = new InstancedBufferGeometry(),
      tree = new Float32Array(g.count * 4),
      look = new Float32Array(g.count * 4);
    let lo = 1e9,
      hi = -1e9;
    for (let i = 0; i < g.count; i++) {
      const o = i * STRIDE;
      tree[4 * i] = g.data[o] - g.x;
      tree[4 * i + 1] = g.data[o + 1];
      tree[4 * i + 2] = g.data[o + 2] - g.z;
      tree[4 * i + 3] = g.data[o + 3];
      look.set(g.data.subarray(o + 4, o + 8), 4 * i);
      lo = Math.min(lo, g.data[o + 1]);
      hi = Math.max(hi, g.data[o + 1] + g.data[o + 3]);
    }
    geometry.setAttribute('position', this.quad[0]);
    geometry.setAttribute('normal', this.quad[0]);
    geometry.setAttribute('uv', this.quad[1]);
    geometry.setIndex([0, 1, 2, 0, 2, 3]);
    geometry.setAttribute('aTree', new InstancedBufferAttribute(tree, 4));
    geometry.setAttribute('aLook', new InstancedBufferAttribute(look, 4));
    geometry.setAttribute('aTint', new InstancedBufferAttribute(g.tint, 4, true));
    geometry.instanceCount = g.count;
    geometry.boundingSphere = new Sphere(new Vector3(TILE / 2, (lo + hi) / 2, TILE / 2), Math.hypot(TILE * 0.72, (hi - lo) / 2 + 6));
    const mesh = (g.mesh = new Mesh(geometry, this.far));
    mesh.position.set(g.x, 0, g.z);
    mesh.updateMatrix();
    mesh.matrixAutoUpdate = false;
    mesh.customDepthMaterial = this.farDepth;
    mesh.castShadow = this.gap(g.x / TILE, g.z / TILE) < 260;
    mesh.receiveShadow = true;
    mesh.name = 'grove';
    this.group.add(mesh);
  }

  /** Grow the groves in reach; returns true while some are missing. */
  update(eye: Vector3, budget: number) {
    const start = performance.now(),
      reach = this.quality.trees,
      cx = Math.floor(eye.x / TILE),
      cz = Math.floor(eye.z / TILE),
      n = Math.ceil(reach / TILE),
      wait: [number, number, number][] = [];
    for (let r = -n; r <= n; r++)
      for (let c = -n; c <= n; c++) {
        const d = Math.hypot((cx + c + 0.5) * TILE - eye.x, (cz + r + 0.5) * TILE - eye.z);
        if (d > reach) continue;
        const k = cx + c + ',' + (cz + r);
        if (this.groves.has(k)) continue;
        if (!this.ground.contains((cx + c + 0.5) * TILE, (cz + r + 0.5) * TILE)) continue;
        // Wait for the ground to be painted, so nobody plants a tree on a lane.
        if (d < 700 && this.gap(cx + c, cz + r) < 420 && !this.terrain.ready((cx + c) * TILE, (cz + r) * TILE)) continue;
        wait.push([d, cx + c, cz + r]);
      }
    wait.sort((a, b) => a[0] - b[0]);
    let left = wait.length;
    for (const [, c, r] of wait) {
      const g = this.plant(c, r);
      this.groves.set(g.key, g);
      this.mount(g);
      this.last.x = 1e9;
      left--;
      if (performance.now() - start > budget) break;
    }
    for (const [k, g] of this.groves)
      if (Math.hypot(g.x + TILE / 2 - eye.x, g.z + TILE / 2 - eye.z) > reach + 700) {
        if (g.mesh) {
          g.mesh.geometry.dispose();
          this.group.remove(g.mesh);
        }
        this.groves.delete(k);
      }
    this.gather(eye);
    return left > 0;
  }

  /** Metres within which trees are meshes at the moment. */
  radius = 0;

  /** Swap the closest portraits for full meshes. */
  private gather(eye: Vector3) {
    if (this.last.distanceToSquared(eye) < 4) return;
    this.last.copy(eye);
    const near: { d: number; g: Grove; i: number }[][] = this.meshes.map(() => []),
      dummy = new Object3D();
    let reach = this.quality.treeMesh;
    for (const g of this.groves.values()) {
      if (g.x > eye.x + reach || g.x + TILE < eye.x - reach || g.z > eye.z + reach || g.z + TILE < eye.z - reach) continue;
      for (let i = 0; i < g.count; i++) {
        const o = i * STRIDE,
          d = Math.hypot(g.data[o] - eye.x, g.data[o + 1] - eye.y, g.data[o + 2] - eye.z);
        if (d < reach + 4) near[g.data[o + 4]].push({ d, g, i });
      }
    }
    // In an orchard there are more trees than meshes: draw the switch closer for everybody.
    near.forEach((list, s) => {
      const room = this.meshes[s].instanceMatrix.count;
      if (list.length <= room) return;
      list.sort((a, b) => a.d - b.d);
      reach = Math.min(reach, list[room].d - 4);
    });
    this.radius = shared.uWeather.value.w = Math.max(6, reach);
    this.meshes.forEach((m, s) => {
      const tints = m.geometry.getAttribute('aTint') as InstancedBufferAttribute,
        prune = m.geometry.getAttribute('aPrune') as InstancedBufferAttribute;
      let k = 0;
      for (const { d, g, i } of near[s]) {
        if (d > reach + 4 || k >= m.instanceMatrix.count) continue;
        const { data, tint } = g,
          o = i * STRIDE,
          h = data[o + 3],
          wide = data[o + 6] * h,
          x = data[o],
          z = data[o + 2],
          beside = this.ground.passes(x, z)[0];
        dummy.position.set(x, data[o + 1], z);
        dummy.rotation.y = -data[o + 5];
        dummy.scale.set(wide, h, wide);
        dummy.updateMatrix();
        m.setMatrixAt(k, dummy.matrix);
        tints.setXYZW(k, tint[4 * i] / 255, tint[4 * i + 1] / 255, tint[4 * i + 2] / 255, tint[4 * i + 3] / 255);
        // Keep a lorry's height free above the lanes.
        if (beside && beside.out > 0 && beside.out < 8) {
          const t = this.route.tangents[beside.at],
            to = -Math.sign(beside.side);
          prune.setXYZW(k, -t.z * to, t.x * to, beside.out - 0.5, beside.y + 4 - data[o + 1]);
        } else prune.setXYZW(k, 0, 0, 1, 0);
        k++;
      }
      m.count = k;
      m.visible = k > 0;
      m.instanceMatrix.needsUpdate = tints.needsUpdate = prune.needsUpdate = true;
    });
  }

  dispose() {
    this.group.removeFromParent();
    for (const g of this.groves.values()) g.mesh?.geometry.dispose();
    for (const m of this.meshes) {
      m.geometry.dispose();
      m.dispose();
    }
    this.portraits.dispose();
    for (const m of [this.far, this.farDepth, this.near, this.nearDepth]) m.dispose();
  }
}
