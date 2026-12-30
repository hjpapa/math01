import {
  BufferGeometry,
  Camera,
  DepthTexture,
  Float32BufferAttribute,
  HalfFloatType,
  LinearFilter,
  Matrix4,
  Mesh,
  NearestFilter,
  NoToneMapping,
  RawShaderMaterial,
  RedFormat,
  GLSL3,
  UnsignedByteType,
  UnsignedIntType,
  Vector2,
  Vector3,
  WebGLRenderTarget,
  type PerspectiveCamera,
  type Scene,
  type Texture,
  type WebGLRenderer,
} from 'three';
import type { Quality } from './quality';

const VERTEX = /* glsl */ `
  in vec3 position;
  out vec2 uv;
  void main(){ uv = position.xy*.5+.5; gl_Position = vec4(position.xy,0.,1.); }
`;

const HEAD = /* glsl */ `
  precision highp float;
  in vec2 uv;
  out vec4 result;
  float noise(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
`;

const pass = (body: string, uniforms: Record<string, { value: unknown }>, defines = {}) =>
  new RawShaderMaterial({
    glslVersion: GLSL3,
    vertexShader: VERTEX,
    fragmentShader: HEAD + body,
    uniforms,
    defines,
    depthTest: false,
    depthWrite: false,
  });

const DEPTH = /* glsl */ `
  uniform sampler2D tDepth;
  uniform mat4 uUnproject;
  uniform vec2 uPlanes;
  float viewZ(vec2 p){ float d = textureLod(tDepth,p,0.).r; return uPlanes.x*uPlanes.y/(uPlanes.y-d*(uPlanes.y-uPlanes.x)); }
  vec3 viewAt(vec2 p){ float z = viewZ(p); vec4 r = uUnproject*vec4(p*2.-1.,1.,1.); return r.xyz/r.w*(z/uPlanes.y); }
`;

/** Horizon based occlusion: how much of the sky each point can see past its neighbours. */
const OCCLUSION = /* glsl */ `
  ${DEPTH}
  uniform vec2 uPixel;
  uniform float uScale;
  void main(){
    vec3 p = viewAt(uv);
    float z = -p.z;
    if (z>260.){ result = vec4(1.); return; }
    vec3 dx1 = viewAt(uv+vec2(uPixel.x,0.))-p, dx2 = p-viewAt(uv-vec2(uPixel.x,0.));
    vec3 dy1 = viewAt(uv+vec2(0.,uPixel.y))-p, dy2 = p-viewAt(uv-vec2(0.,uPixel.y));
    vec3 n = normalize(cross(abs(dx1.z)<abs(dx2.z)?dx1:dx2, abs(dy1.z)<abs(dy2.z)?dy1:dy2));
    float reach = 1.1+z*.018;
    float radius = clamp(reach*uScale/z,3.,64.);
    float turn = noise(gl_FragCoord.xy)*3.14159265;
    float jitter = noise(gl_FragCoord.yx+17.);
    float open = 0.;
    for (int i=0;i<3;i++){
      float a = turn+float(i)*1.0471976;
      vec2 dir = vec2(cos(a),sin(a));
      for (int s=0;s<2;s++){
        float best = 0.;
        vec2 step = dir*(s==0?1.:-1.)*radius/4.;
        for (int k=0;k<4;k++){
          vec3 d = viewAt(uv+step*(float(k)+.35+jitter*.65)*uPixel)-p;
          float l = length(d);
          float h = dot(n,d)/max(l,.0001)-.06;
          best = max(best,h*(1.-smoothstep(reach*.5,reach*1.35,l)));
        }
        open += 1.-best;
      }
    }
    result = vec4(mix(open/6.,1.,smoothstep(120.,260.,z)));
  }
`;

const SMOOTH = /* glsl */ `
  ${DEPTH}
  uniform sampler2D tMap;
  uniform vec2 uPixel;
  void main(){
    float z = viewZ(uv), sum = 0., weight = 0.;
    for (int y=-2;y<=1;y++) for (int x=-2;x<=1;x++){
      vec2 p = uv+(vec2(x,y)+.5)*uPixel;
      float w = exp(-abs(viewZ(p)-z)/(z*.02+.05));
      sum += textureLod(tMap,p,0.).r*w; weight += w;
    }
    result = vec4(weight>.001 ? sum/weight : 1.);
  }
`;

const DOWN = /* glsl */ `
  uniform sampler2D tMap;
  uniform vec2 uPixel;
  uniform float uFirst;
  vec3 at(float x,float y){ return min(textureLod(tMap,uv+vec2(x,y)*uPixel,0.).rgb,vec3(60.)); }
  float w(vec3 c){ return uFirst>.5 ? 1./(1.+max(c.r,max(c.g,c.b))*.25) : 1.; }
  void main(){
    vec3 a=at(-2.,2.),b=at(0.,2.),c=at(2.,2.),d=at(-2.,0.),e=at(0.,0.),f=at(2.,0.),g=at(-2.,-2.),h=at(0.,-2.),i=at(2.,-2.);
    vec3 j=at(-1.,1.),k=at(1.,1.),l=at(-1.,-1.),m=at(1.,-1.);
    vec3 q0=(j+k+l+m)*.25,q1=(a+b+d+e)*.25,q2=(b+c+e+f)*.25,q3=(d+e+g+h)*.25,q4=(e+f+h+i)*.25;
    float w0=w(q0)*.5,w1=w(q1)*.125,w2=w(q2)*.125,w3=w(q3)*.125,w4=w(q4)*.125;
    result = vec4((q0*w0+q1*w1+q2*w2+q3*w3+q4*w4)/(w0+w1+w2+w3+w4),1.);
  }
`;

const UP = /* glsl */ `
  uniform sampler2D tMap;
  uniform sampler2D tBase;
  uniform vec2 uPixel;
  uniform float uKeep;
  vec3 at(float x,float y){ return textureLod(tMap,uv+vec2(x,y)*uPixel,0.).rgb; }
  void main(){
    vec3 c = at(0.,0.)*4.+(at(-1.,0.)+at(1.,0.)+at(0.,-1.)+at(0.,1.))*2.+at(-1.,-1.)+at(1.,-1.)+at(-1.,1.)+at(1.,1.);
    result = vec4(mix(textureLod(tBase,uv,0.).rgb,c/16.,uKeep),1.);
  }
`;

const FINISH = /* glsl */ `
  ${DEPTH}
  uniform sampler2D tMap;
  uniform sampler2D tBloom;
  uniform sampler2D tShade;
  uniform mat4 uWarp;
  uniform vec2 uSize;
  uniform float uExposure;
  uniform float uShutter;
  uniform float uTime;
  uniform vec4 uGrade;
  uniform vec3 uTint;
  uniform vec4 uRays;
  uniform vec3 uRayColor;

  // AgX view transform (Troy Sobotka), fitted by Benjamin Wrensch.
  vec3 curve(vec3 x){ vec3 a=x*x,b=a*a; return 15.5*b*a-40.14*b*x+31.96*b-6.868*a*x+.4298*a+.1191*x-.00232; }
  vec3 film(vec3 c){
    c = mat3(.842479062253094,.0784335999999992,.0792237451477643,.0423282422610123,.878468636469772,.0791661274605434,.0423756549057051,.0784336,.879142973793104)*c;
    c = clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.);
    c = curve(c);
    c = pow(max(c,0.),vec3(uGrade.x));
    float l = dot(c,vec3(.2126,.7152,.0722));
    c = l+(c-l)*uGrade.y;
    c = mat3(1.19687900512017,-.0980208811401368,-.0990297440797205,-.0528968517574562,1.15190312990417,-.0989611768448433,-.0529716355144438,-.0980434501171241,1.15107367264116)*c;
    return clamp(c,0.,1.);
  }
  void main(){
    vec4 here = textureLod(tMap,uv,0.);
    vec3 color = here.rgb;
    #ifdef MOTION
    if (uShutter>0. && here.a>.5){
      float d = textureLod(tDepth,uv,0.).r;
      vec4 before = uWarp*vec4(vec3(uv,d)*2.-1.,1.);
      vec2 v = (uv-(before.xy/before.w*.5+.5))*uShutter;
      float size = length(v*uSize);
      if (size>1.){
        v *= min(1.,38./size);
        float shift = noise(gl_FragCoord.xy+fract(uTime)*61.)-.5, total = 1.;
        for (int i=0;i<7;i++){
          vec2 p = uv-v*((float(i)+.5+shift)/7.-.5);
          vec4 s = textureLod(tMap,p,0.);
          float w = step(.5,s.a);
          color += s.rgb*w; total += w;
        }
        color /= total;
      }
    }
    #endif
    #ifdef SHADE
    float open = textureLod(tShade,uv,0.).r;
    // Sunlit surfaces barely notice their neighbours; shaded ones do.
    float lum = dot(color,vec3(.3,.59,.11))*uExposure;
    color *= mix(pow(open,1.55),1.,smoothstep(.25,2.6,lum)*.55);
    #endif
    #ifdef BLOOM
    vec3 glow = textureLod(tBloom,uv,0.).rgb;
    color = mix(color,glow,uGrade.z);
    if (uRays.z>0.){
      vec2 to = uRays.xy-uv; float fall = 1.; vec3 beam = vec3(0.);
      float shift = noise(gl_FragCoord.xy);
      for (int i=0;i<14;i++){
        vec2 p = uv+to*((float(i)+shift)/14.)*.92;
        beam += step(.99999,textureLod(tDepth,p,0.).r)*fall; fall *= .93;
      }
      float r = length(to*vec2(uSize.x/uSize.y,1.));
      color += uRayColor*beam/14.*uRays.z*exp(-r*2.6);
    }
    #endif
    color *= uExposure*uTint;
    vec2 q = uv-.5;
    color *= 1.-uGrade.w*smoothstep(.12,.78,dot(q,q)*2.);
    color = film(color);
    color = mix(color*12.92,1.055*pow(color,vec3(1./2.4))-.055,step(.0031308,color));
    float grain = noise(gl_FragCoord.xy+fract(uTime*7.31)*117.)-.5;
    color += grain*mix(.021,.006,sqrt(dot(color,vec3(.333))));
    result = vec4(color,1.);
  }
`;

/** Luma edge smoothing for tiers without multisampling. */
const EDGES = /* glsl */ `
  uniform sampler2D tMap;
  uniform vec2 uPixel;
  float l(vec2 p){ return dot(textureLod(tMap,uv+p*uPixel,0.).rgb,vec3(.299,.587,.114)); }
  void main(){
    float nw=l(vec2(-1.,1.)),ne=l(vec2(1.,1.)),sw=l(vec2(-1.,-1.)),se=l(vec2(1.,-1.)),m=l(vec2(0.));
    float lo=min(m,min(min(nw,ne),min(sw,se))),hi=max(m,max(max(nw,ne),max(sw,se)));
    if (hi-lo<max(.04,hi*.11)){ result = textureLod(tMap,uv,0.); return; }
    vec2 d = vec2(-((nw+ne)-(sw+se)),(nw+sw)-(ne+se));
    float r = max((nw+ne+sw+se)*.03125,.0078125);
    d = clamp(d/(min(abs(d.x),abs(d.y))+r),-8.,8.)*uPixel;
    vec3 a = .5*(textureLod(tMap,uv-d/6.,0.).rgb+textureLod(tMap,uv+d/6.,0.).rgb);
    vec3 b = a*.5+.25*(textureLod(tMap,uv-d*.5,0.).rgb+textureLod(tMap,uv+d*.5,0.).rgb);
    float v = dot(b,vec3(.299,.587,.114));
    result = vec4(v<lo||v>hi?a:b,1.);
  }
`;

export interface Shot {
  exposure: number;
  /** 0 switches motion blur off (photo mode, cuts, standing still). */
  shutter: number;
  time: number;
  tint: Vector3;
  contrast: number;
  saturation: number;
  vignette: number;
  /** Screen position and strength of the sun for light shafts. */
  rays: { x: number; y: number; strength: number; color: Vector3 };
}

/** HDR scene → occlusion → glow → film. */
export class Pipeline {
  private triangle: Mesh;
  private eye = new Camera();
  private main!: WebGLRenderTarget;
  private shade?: WebGLRenderTarget;
  private shade2?: WebGLRenderTarget;
  private graded?: WebGLRenderTarget;
  private chain: WebGLRenderTarget[] = [];
  private rise: WebGLRenderTarget[] = [];
  private occlusion;
  private smooth;
  private down;
  private up;
  private finish;
  private edges;
  private previous = new Matrix4();
  private current = new Matrix4();
  private inverse = new Matrix4();
  private fresh = true;
  private size = new Vector2();

  constructor(
    private renderer: WebGLRenderer,
    private quality: Quality,
  ) {
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    this.triangle = new Mesh(geometry);
    this.triangle.frustumCulled = false;
    const depth = { tDepth: { value: null }, uUnproject: { value: new Matrix4() }, uPlanes: { value: new Vector2() } };
    this.occlusion = pass(OCCLUSION, { ...depth, uPixel: { value: new Vector2() }, uScale: { value: 1 } });
    this.smooth = pass(SMOOTH, { ...depth, tMap: { value: null }, uPixel: { value: new Vector2() } });
    this.down = pass(DOWN, { tMap: { value: null }, uPixel: { value: new Vector2() }, uFirst: { value: 0 } });
    this.up = pass(UP, { tMap: { value: null }, tBase: { value: null }, uPixel: { value: new Vector2() }, uKeep: { value: 0.6 } });
    this.edges = pass(EDGES, { tMap: { value: null }, uPixel: { value: new Vector2() } });
    const defines: Record<string, string> = {};
    if (quality.motion) defines.MOTION = '';
    if (quality.occlusion) defines.SHADE = '';
    if (quality.bloom) defines.BLOOM = '';
    this.finish = pass(
      FINISH,
      {
        ...depth,
        tMap: { value: null },
        tBloom: { value: null },
        tShade: { value: null },
        uWarp: { value: new Matrix4() },
        uSize: { value: new Vector2() },
        uExposure: { value: 1 },
        uShutter: { value: 0 },
        uTime: { value: 0 },
        uGrade: { value: [1, 1, 0.05, 0.3] },
        uTint: { value: new Vector3(1, 1, 1) },
        uRays: { value: [0, 0, 0, 0] },
        uRayColor: { value: new Vector3() },
      },
      defines,
    );
    renderer.toneMapping = NoToneMapping;
  }

  resize(width: number, height: number) {
    this.release();
    const { quality } = this,
      half = { type: HalfFloatType, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false } as const;
    this.size.set(width, height);
    const depth = new DepthTexture(width, height, UnsignedIntType);
    depth.minFilter = depth.magFilter = NearestFilter;
    this.main = new WebGLRenderTarget(width, height, {
      type: HalfFloatType,
      minFilter: LinearFilter,
      magFilter: LinearFilter,
      samples: quality.samples,
      depthTexture: depth,
    });
    const w2 = Math.max(1, width >> 1),
      h2 = Math.max(1, height >> 1);
    if (quality.occlusion) {
      const flat = { format: RedFormat, type: UnsignedByteType, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false };
      this.shade = new WebGLRenderTarget(w2, h2, flat);
      this.shade2 = new WebGLRenderTarget(w2, h2, flat);
    }
    if (quality.bloom)
      for (let i = 0, w = w2, h = h2; i < 6 && Math.min(w, h) > 5; i++, w >>= 1, h >>= 1) {
        this.chain.push(new WebGLRenderTarget(w, h, half));
        this.rise.push(new WebGLRenderTarget(w, h, half));
      }
    if (!quality.samples)
      this.graded = new WebGLRenderTarget(width, height, { minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false });
    this.fresh = true;
  }

  /** Forget the last camera, so a cut does not smear. */
  cut() {
    this.fresh = true;
  }

  private draw(material: RawShaderMaterial, target: WebGLRenderTarget | null) {
    this.triangle.material = material;
    this.renderer.setRenderTarget(target);
    this.renderer.render(this.triangle as never, this.eye);
  }

  render(scene: Scene, camera: PerspectiveCamera, shot: Shot, target: WebGLRenderTarget | null = null) {
    const { renderer, main, size } = this;
    renderer.setRenderTarget(main);
    renderer.clear();
    renderer.render(scene, camera);
    const auto = renderer.shadowMap.autoUpdate;
    renderer.shadowMap.autoUpdate = false;

    this.current.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    this.inverse.copy(this.current).invert();
    const depth = main.depthTexture as Texture;
    for (const m of [this.occlusion, this.smooth, this.finish]) {
      m.uniforms.tDepth.value = depth;
      m.uniforms.uUnproject.value.copy(camera.projectionMatrixInverse);
      m.uniforms.uPlanes.value.set(camera.near, camera.far);
    }
    if (this.shade && this.shade2) {
      const o = this.occlusion.uniforms;
      o.uPixel.value.set(1 / this.shade.width, 1 / this.shade.height);
      o.uScale.value = (camera.projectionMatrix.elements[5] * this.shade.height) / 2;
      this.draw(this.occlusion, this.shade);
      this.smooth.uniforms.tMap.value = this.shade.texture;
      this.smooth.uniforms.uPixel.value.copy(o.uPixel.value);
      this.draw(this.smooth, this.shade2);
    }
    if (this.chain.length) {
      let source = main.texture as Texture,
        w = size.x,
        h = size.y;
      this.chain.forEach((level, i) => {
        const u = this.down.uniforms;
        u.tMap.value = source;
        u.uPixel.value.set(1 / w, 1 / h);
        u.uFirst.value = i ? 0 : 1;
        this.draw(this.down, level);
        source = level.texture;
        w = level.width;
        h = level.height;
      });
      for (let i = this.chain.length - 2; i >= 0; i--) {
        const u = this.up.uniforms;
        u.tMap.value = source;
        u.tBase.value = this.chain[i].texture;
        u.uPixel.value.set(1 / this.chain[i + 1].width, 1 / this.chain[i + 1].height);
        this.draw(this.up, this.rise[i]);
        source = this.rise[i].texture;
      }
      this.finish.uniforms.tBloom.value = source;
    }
    const u = this.finish.uniforms;
    u.tMap.value = main.texture;
    u.tShade.value = this.shade2?.texture ?? null;
    if (this.fresh) this.previous.copy(this.current);
    u.uWarp.value.multiplyMatrices(this.previous, this.inverse);
    u.uSize.value.copy(size);
    u.uExposure.value = shot.exposure;
    u.uShutter.value = this.fresh ? 0 : shot.shutter;
    u.uTime.value = shot.time;
    u.uGrade.value = [shot.contrast, shot.saturation, 0.045, shot.vignette];
    u.uTint.value.copy(shot.tint);
    u.uRays.value = [shot.rays.x, shot.rays.y, shot.rays.strength, 0];
    u.uRayColor.value.copy(shot.rays.color);
    this.draw(this.finish, this.graded ?? target);
    if (this.graded) {
      this.edges.uniforms.tMap.value = this.graded.texture;
      this.edges.uniforms.uPixel.value.set(1 / size.x, 1 / size.y);
      this.draw(this.edges, target);
    }
    this.previous.copy(this.current);
    this.fresh = false;
    renderer.setRenderTarget(null);
    renderer.shadowMap.autoUpdate = auto;
  }

  private release() {
    for (const t of [this.main, this.shade, this.shade2, this.graded, ...this.chain, ...this.rise]) {
      t?.depthTexture?.dispose();
      t?.dispose();
    }
    this.shade = this.shade2 = this.graded = undefined;
    this.chain = [];
    this.rise = [];
  }

  dispose() {
    this.release();
    this.triangle.geometry.dispose();
    for (const m of [this.occlusion, this.smooth, this.down, this.up, this.finish, this.edges]) m.dispose();
  }
}
