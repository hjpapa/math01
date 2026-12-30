import {
  CanvasTexture,
  Color,
  DoubleSide,
  LinearMipmapLinearFilter,
  MeshBasicMaterial,
  MeshStandardMaterial,
  RepeatWrapping,
  TextureLoader,
  type Texture,
} from 'three';
import { shade } from '../engine/shading';

export interface Surfaces {
  asphalt: Texture;
  asphaltNormal: Texture;
  concrete: Texture;
  concreteNormal: Texture;
}

let surfaces: Promise<Surfaces> | undefined;

export function loadSurfaces(base: string, anisotropy: number) {
  const get = async (name: string) => {
    const t = await new TextureLoader().loadAsync(base + name + '.webp');
    t.wrapS = t.wrapT = RepeatWrapping;
    t.minFilter = LinearMipmapLinearFilter;
    t.anisotropy = anisotropy;
    return t;
  };
  return (surfaces ??= Promise.all(['asphalt', 'asphalt-normal', 'concrete', 'concrete-normal'].map(get)).then(
    ([asphalt, asphaltNormal, concrete, concreteNormal]) => ({ asphalt, asphaltNormal, concrete, concreteNormal }),
  ));
}

const NOISE = /* glsl */ `
  float hash1(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float soft(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash1(i),hash1(i+vec2(1.,0.)),f.x),mix(hash1(i+vec2(0.,1.)),hash1(i+1.),f.x),f.y); }
`;

const ROAD = /* glsl */ `
  {
    // uv holds metres across and along; the vertex colour carries the cross-section.
    float side = vUv.x, along = vUv.y;
    float edge = vColor.r*16.-abs(side), lane = max(vColor.g*8.,2.), median = vColor.b*4.;
    vec2 p = vWorld.xz;
    float dist = length(vWorld-cameraPosition);
    vec3 a = texture2D(uSurface,p*.33).rgb; a *= a;
    float far = texture2D(uSurface,p.yx*.041).g, mid = soft(p*.55), fine = soft(p*2.3);
    vec3 color = a*(.62+.95*far*far*2.);
    float s = (abs(side)-median)/lane, c = (fract(s)-.5)*lane;
    float driven = step(0.,s)*smoothstep(.0,.5,edge);
    // Polished wheel paths, oil along the middle, dust gathering at the edge.
    float track = exp(-pow((abs(c)-.80)/.30,2.))*driven;
    color *= 1.-track*(.10+.10*mid);
    color *= 1.-exp(-pow(c/.34,2.))*driven*(.10+.16*soft(vec2(along*.09,floor(s))))*(.6+.4*fine);
    // Repairs: rectangular patches of newer or older asphalt.
    vec2 cell = vec2(floor(s*2.+.3),floor(along/11.));
    float chance = hash1(cell+sign(side)*7.3);
    if (chance>.955){
      vec2 q = vec2(fract(s*2.+.3),fract(along/11.));
      float box = smoothstep(.04,.06,q.x)*smoothstep(.96,.94,q.x)*smoothstep(.06,.065,q.y)*smoothstep(.06+.8*hash1(cell+3.),.055+.8*hash1(cell+3.),q.y);
      color = mix(color,color*(chance>.98?.66:1.22),box*.8);
    }
    // Sealed cracks wander along the lane joints and across.
    float wander = (soft(vec2(along*.23,side*.1+4.))-.5)*.7+(soft(vec2(along*1.3,2.))-.5)*.16;
    float crack = smoothstep(.028,.008,abs(fract(s+wander/lane)-.02)*lane)*step(.52,soft(vec2(along*.035,floor(s)*5.)));
    float across = smoothstep(.022,.006,abs(fract((along+(soft(vec2(side*.7,floor(along/19.)))-.5)*2.4)/19.)-.5)*19.)*step(.45,hash1(vec2(floor(along/19.),1.)));
    color *= 1.-(max(crack,across)*.62)*(1.-smoothstep(25.,70.,dist));
    float dust = smoothstep(.55,.0,edge-mid*.35);
    color = mix(color,vec3(.21,.18,.14)*(.6+.7*fine),dust*.62);
    diffuseColor.rgb = color*uTone;
    roadRough = mix(.93-.10*track,.97,dust);
    // Puddles collect in the wheel paths and along the kerb.
    puddle = uWeather.x*(1.-localLight(vWorld).z)*smoothstep(.56,.80,soft(p*.21)*.5+soft(p*.9)*.22+track*.17+smoothstep(1.4,.2,edge)*.22);
    bumps = (1.-smoothstep(12.,55.,dist))*(1.-puddle);
    // Tyres keep two dark lines open; slush lies between them.
    snowCover = mix(.42+.5*mid,.05+.12*fine,clamp(track*1.35+exp(-pow(c/.55,2.))*.25*driven,0.,1.));
  }
`;

export class RoadMaterials {
  readonly asphalt: MeshStandardMaterial;
  readonly paint: MeshStandardMaterial;
  readonly concrete: MeshStandardMaterial;
  readonly steel: MeshStandardMaterial;
  readonly props: MeshStandardMaterial;
  readonly glow: MeshBasicMaterial;
  readonly panel: MeshStandardMaterial;
  readonly stencil: MeshStandardMaterial;
  private tone = { value: new Color(1, 1, 1) };

  constructor(surface: Surfaces, sheet: CanvasTexture) {
    const both = { side: DoubleSide, vertexColors: true } as const;
    const asphalt = new MeshStandardMaterial({ ...both, roughness: 0.92 });
    Object.assign(asphalt, { defines: { STANDARD: '', USE_UV: '' } });
    this.asphalt = shade(asphalt, {
      id: 'asphalt',
      porous: 0.9,
      uniforms: { uSurface: { value: surface.asphalt }, uSurfaceNormal: { value: surface.asphaltNormal }, uTone: this.tone },
      fragment: (s) =>
        s
          .replace(
            'float skyOpen',
            `uniform sampler2D uSurface;\nuniform sampler2D uSurfaceNormal;\nuniform vec3 uTone;\n${NOISE}\nfloat roadRough=.92, puddle=0., bumps=1.;\nfloat skyOpen`,
          )
          .replace('#include <color_fragment>', ROAD)
          .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = roadRough;')
          .replace(
            '#include <normal_fragment_maps>',
            /* glsl */ `
            vec3 grain = texture2D(uSurfaceNormal,vWorld.xz*.33).rgb;
            vec3 flat3 = inverseTransformDirection(normal,viewMatrix);
            vec3 rough3 = normalize(flat3+vec3(grain.x*2.-1.,0.,-(grain.y*2.-1.))*.75*bumps);
            normal = normalize((viewMatrix*vec4(rough3,0.)).xyz);
            diffuseColor.rgb *= mix(1.,.55+grain.z*.62,bumps);`,
          )
          .replace(
            '#include <lights_physical_fragment>',
            'roughnessFactor = mix(roughnessFactor,.045,puddle);\ndiffuseColor.rgb *= 1.-puddle*.45;\n#include <lights_physical_fragment>',
          ),
    });
    this.paint = shade(
      new MeshStandardMaterial({ ...both, roughness: 0.72, polygonOffset: true, polygonOffsetFactor: -1.5, polygonOffsetUnits: -6 }),
      {
        id: 'roadpaint',
        porous: 0.3,
        reflective: 0.9,
        fragment: (s) =>
          s.replace('float skyOpen', NOISE + '\nfloat skyOpen').replace(
            '#include <color_fragment>',
            /* glsl */ `#include <color_fragment>
            snowCover = .38;
            {
              float d = length(vWorld-cameraPosition), near = 1.-smoothstep(18.,60.,d);
              float wear = soft(vWorld.xz*13.)*.55+soft(vWorld.xz*37.)*.3+soft(vWorld.xz*.7)*.32;
              if (near>.01 && wear>1.02-.02*near) discard;
              diffuseColor.rgb *= mix(.86,1.-.5*smoothstep(.62,1.,wear),near)*(.86+.14*soft(vWorld.xz*.23));
            }`,
          ),
      },
    );
    const concrete = new MeshStandardMaterial({ ...both, roughness: 0.88 });
    Object.assign(concrete, { defines: { STANDARD: '', USE_UV: '' } });
    this.concrete = shade(concrete, {
      id: 'concrete',
      uniforms: { uSurface: { value: surface.concrete }, uSurfaceNormal: { value: surface.concreteNormal } },
      fragment: (s) =>
        s
          .replace('float skyOpen', `uniform sampler2D uSurface;\nuniform sampler2D uSurfaceNormal;\n${NOISE}\nfloat skyOpen`)
          .replace(
            '#include <normal_fragment_maps>',
            /* glsl */ `
            {
              vec3 w = inverseTransformDirection(normal,viewMatrix), q = abs(w);
              vec2 uv = q.y>.6 ? vWorld.xz : q.x>q.z ? vWorld.zy : vWorld.xy;
              vec3 a = texture2D(uSurface,uv*.27).rgb; a *= a;
              float big = soft(uv*.31)*.6+soft(uv*1.7)*.4;
              diffuseColor.rgb *= a*2.55*(.80+.36*big);
              if (vUv.x < 0.) {
                // Staggered paving stones and 300 mm tactile blocks with four guide bars.
                vec2 metre = vec2(-vUv.x, vUv.y);
                bool guide = metre.x >= 1.5 && metre.x < 1.8;
                vec2 block = metre / (guide ? vec2(.3) : vec2(.15,.30));
                vec2 pixel = max(fwidth(block),vec2(.0001));
                float detail = 1.-smoothstep(.15,.84,max(pixel.x,pixel.y));
                if (!guide) block.y += .5 * mod(floor(block.x),2.);
                vec2 joint = 1.-smoothstep(vec2(.0),pixel,.5-abs(fract(block)-.5)-vec2(.011,.007));
                float tone = 1. + .16 * (hash1(floor(block))-.5) - .28 * max(joint.x,joint.y);
                if (guide) {
                  float bar = abs(fract(block.x * 4.)-.5);
                  tone += .18 * (1.-smoothstep(.14,.21,bar)) - .15 * (1.-smoothstep(.0,.095,abs(bar-.22)));
                }
                diffuseColor.rgb *= mix(1.,tone,detail);
              }
              // Rain streaks below edges.
              if (q.y<.6) diffuseColor.rgb *= 1.-.28*smoothstep(.55,.9,soft(vec2(uv.x*2.6,uv.y*.17)));
              vec3 g = texture2D(uSurfaceNormal,uv*.27).rgb*2.-1.;
              vec3 t = q.y>.6 ? vec3(1.,0.,0.) : q.x>q.z ? vec3(0.,0.,1.) : vec3(1.,0.,0.);
              vec3 b = cross(w,t);
              normal = normalize((viewMatrix*vec4(normalize(w+(t*g.x+b*g.y)*.6),0.)).xyz);
            }`,
          ),
    });
    this.steel = shade(new MeshStandardMaterial({ ...both, metalness: 0.72, roughness: 0.46 }), { porous: 0 });
    this.props = shade(new MeshStandardMaterial({ ...both, metalness: 0.08, roughness: 0.55 }), { porous: 0.1 });
    this.glow = shade(new MeshBasicMaterial({ ...both }), { id: 'glow', sheltered: true });
    this.panel = shade(
      new MeshStandardMaterial({ ...both, map: sheet, emissiveMap: sheet, emissive: 0xffffff, emissiveIntensity: 0.02, roughness: 0.42 }),
      { id: 'panel', porous: 0, reflective: 5 },
    );
    this.stencil = shade(
      new MeshStandardMaterial({ ...both, map: sheet, alphaTest: 0.5, roughness: 0.72, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8 }),
      { id: 'stencil', porous: 0.3, reflective: 0.9 },
    );
  }

  /** Lamps, reflectors and retro-reflective signs follow the light. */
  setLight(night: boolean, dusk: boolean, snow: number, exposure: number) {
    this.glow.color.setScalar(night ? 1.1 : dusk ? 2.2 : 0.55 / Math.max(exposure, 0.12));
    this.panel.emissiveIntensity = night ? 0.012 : 0.0;
    this.tone.value.setScalar(1 + snow * 0.35);
  }

  dispose() {
    for (const m of [this.asphalt, this.paint, this.concrete, this.steel, this.props, this.glow, this.panel, this.stencil]) m.dispose();
  }
}
