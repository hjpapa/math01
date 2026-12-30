import {
  BufferGeometry,
  Color,
  DataTexture,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  HalfFloatType,
  LinearFilter,
  LinearMipmapLinearFilter,
  Matrix4,
  Mesh,
  NoColorSpace,
  PerspectiveCamera,
  Plane,
  RedFormat,
  RepeatWrapping,
  ShaderMaterial,
  ShapeUtils,
  TextureLoader,
  Vector2,
  Vector3,
  Vector4,
  WebGLRenderTarget,
  type Scene,
  type Texture,
  type WebGLRenderer,
} from 'three';
import { SKY_GLSL } from '../engine/atmosphere';
import type { Quality } from '../engine/quality';
import { FRAGMENT_LIB, shared } from '../engine/shading';
import type { SkyDome } from '../engine/sky';
import type { Ground } from './ground';

/** Objects on this layer appear in the lake's mirror image. */
export const MIRROR_LAYER = 1;

let ripples: Promise<Texture> | undefined;
export const loadRipples = (base: string, anisotropy: number) =>
  (ripples ??= new TextureLoader().loadAsync(base + 'water.webp').then((t) => {
    t.colorSpace = NoColorSpace;
    t.wrapS = t.wrapT = RepeatWrapping;
    t.minFilter = LinearMipmapLinearFilter;
    t.anisotropy = anisotropy;
    return t;
  }));

const VERTEX = /* glsl */ `
  varying vec3 vWorld;
  varying vec4 vScreen;
  void main(){
    vec4 w = modelMatrix*vec4(position,1.);
    vWorld = w.xyz;
    gl_Position = projectionMatrix*viewMatrix*w;
    vScreen = gl_Position;
  }
`;

const FRAGMENT = /* glsl */ `
  ${FRAGMENT_LIB}
  varying vec4 vScreen;
  uniform sampler2D uSkyTable;
  uniform sampler2D uRipples;
  uniform sampler2D uClouds;
  uniform sampler2D uShore;
  uniform vec4 uShoreBox;
  uniform sampler2D uMirror;
  uniform vec2 uMirrorOn;
  uniform vec3 uLight;
  uniform vec3 uAmbient;
  uniform vec3 uVeil;
  uniform vec4 uMix;
  uniform vec3 uBody;
  uniform vec3 uHills;
  uniform float uRain;
  ${SKY_GLSL}
  vec3 mirrorSky(vec3 ray){
    ray.y = max(ray.y,.004);
    ray = normalize(ray);
    vec3 c = clearSky(ray,uSun);
    float el = asin(ray.y);
    vec2 uv = vec2((atan(ray.z,ray.x)-uSunAngle)*.15915494+uTime*.000012,pow(el/1.5707963,.6666667));
    vec3 k = textureLod(uClouds,uv,0.).rgb;
    float a = k.b*uMix.x;
    c = c*(1.-a)+k.r*k.r*uLight*uMix.x+k.g*uAmbient*.36*uMix.x;
    float deck = (.62+.55*sqrt(ray.y))*(.72+.5*k.g*smoothstep(0.,.3,ray.y));
    return mix(c,uVeil*deck,uMix.y);
  }
  void main(){
    vec3 d = vWorld-cameraPosition;
    float dist = length(d);
    vec3 view = d/dist;
    float shore = texture2D(uShore,(vWorld.xz-uShoreBox.xy)*uShoreBox.zw).r*255.-64.;
    float depth = max(-shore*.19,0.);
    vec2 p = vWorld.xz;
    float t = uTime;
    // Three drifting copies of the ripple map; the long ones survive into the distance.
    vec2 a = texture2D(uRipples,p*.043+vec2(.011,.006)*t).xy*2.-1.;
    vec2 b = texture2D(uRipples,mat2(.8,.6,-.6,.8)*p*.0131-vec2(.0031,.0052)*t).xy*2.-1.;
    vec2 c = texture2D(uRipples,mat2(.6,-.8,.8,.6)*p*.137+vec2(-.021,.017)*t).xy*2.-1.;
    // Cat's paws: patches of breeze on otherwise still water.
    float gust = texture2D(uRipples,p*.0011+vec2(.0009,.0004)*t).z;
    float breeze = smoothstep(.36,.68,gust)*uWeather.z;
    float calm = smoothstep(0.,14.,-shore);
    vec2 slope = (a*.36+b*.5)*mix(.13,.62,breeze)+c*.2*mix(.2,1.,breeze)*exp(-dist*.012);
    slope += uRain*c*.4*exp(-dist*.02);
    slope *= mix(.35,1.,calm)*(1.-smoothstep(300.,3200.,dist)*.55);
    vec3 n = normalize(vec3(slope.x*.42,1.,slope.y*.42));
    float cosine = max(dot(-view,n),.0);
    float fresnel = .02+.98*pow(1.-cosine,5.);
    vec3 r = reflect(view,n);
    r.y = abs(r.y);
    vec3 sky = mirrorSky(r);
    // Slopes across the water darken the lowest reflections when no mirror image exists.
    float rim = smoothstep(.115+.05*sin(atan(r.z,r.x)*5.)+.03*sin(atan(r.z,r.x)*13.),.02,r.y);
    vec3 mirror = mix(sky,uHills,rim*.72);
    if (uMirrorOn.x>.5 && abs(vWorld.y-uMirrorOn.y)<.5){
      vec2 q = vScreen.xy/vScreen.w*.5+.5;
      vec2 shift = slope*vec2(.05,.11)*min(1.,9./sqrt(dist+1.));
      vec4 seen = texture2D(uMirror,vec2(q.x,1.-q.y)+shift);
      mirror = mix(sky,seen.rgb,seen.a);
    }
    float sun = landShade(vWorld);
    vec3 down = uLight*max(uSun.y,0.)*sun*(1.-uMix.y)+uAmbient*(1.-uMix.y)+uVeil*3.*uMix.y;
    // Upwelling light: greenish in the depths, silty along the edge.
    vec3 body = mix(uBody*2.6+vec3(.03,.026,.014),uBody,smoothstep(.0,2.6,depth))*down*.3183;
    vec3 color = mix(body,mirror,fresnel);
    vec3 h = normalize(uSun-view);
    float spread = mix(.0011,.012,clamp(breeze+uRain,0.,1.))+.0006*smoothstep(100.,2500.,dist);
    float nh = max(dot(n,h),0.);
    float lobe = spread/(3.14159*pow(nh*nh*(spread-1.)+1.,2.));
    color += uLight*(1.-uMix.y)*sun*min(lobe*fresnel*.25,14.)*max(uSun.y+.12,0.);
    // A thin line of foam and wet sand where ripples run ashore.
    float lap = shore+.55*sin(t*.7+p.x*.35+p.y*.21)+a.x*1.4;
    float foam = smoothstep(-1.9,-.7,lap)*(.35+.65*smoothstep(.45,.62,texture2D(uRipples,p*.21+t*.01).z))*.42;
    color = mix(color,down*.19,foam);
    float alpha = clamp(1.-exp(-depth*1.5)+fresnel*.8*smoothstep(.02,.2,depth)+foam,0.,1.);
    if (alpha<.01) discard;
    gl_FragColor = vec4(aerial(color,vWorld),alpha);
  }
`;

export class Water {
  readonly group = new Group();
  readonly levels: number[] = [];
  private material: ShaderMaterial;
  private mirror?: WebGLRenderTarget;
  private twin = new PerspectiveCamera();
  private uniforms;
  private plane = new Plane();

  constructor(
    private ground: Ground,
    ripples: Texture,
    private quality: Quality,
  ) {
    this.group.name = 'water';
    const { pack } = ground,
      { data, rows, cols, step } = pack.shore,
      field = new DataTexture(Uint8Array.from(data), cols, rows, RedFormat);
    field.minFilter = field.magFilter = LinearFilter;
    field.unpackAlignment = 1;
    field.needsUpdate = true;
    this.uniforms = {
      ...shared,
      uRipples: { value: ripples },
      uClouds: { value: null as Texture | null },
      uShore: { value: field },
      uShoreBox: { value: new Vector4(ground.x0 - step / 2, ground.z0 - step / 2, 1 / (cols * step), 1 / (rows * step)) },
      uMirror: { value: null as Texture | null },
      uMirrorOn: { value: new Vector2(0, 0) },
      uLight: { value: new Vector3() },
      uAmbient: { value: new Vector3() },
      uVeil: { value: new Vector3() },
      uMix: { value: [1, 0, 0, 0] },
      uBody: { value: new Color(0.006, 0.019, 0.017) },
      uHills: { value: new Vector3() },
      uRain: { value: 0 },
    };
    this.material = new ShaderMaterial({
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      uniforms: this.uniforms,
      transparent: true,
      side: DoubleSide,
    });
    for (const { level, rings } of pack.water) {
      const loops = rings.map((r) => Array.from({ length: r.length / 2 }, (_, i) => new Vector2(r[2 * i], r[2 * i + 1]))),
        faces = ShapeUtils.triangulateShape(loops[0], loops.slice(1)),
        flat = loops.flat(),
        g = new BufferGeometry();
      if (!faces.length) continue;
      g.setAttribute('position', new Float32BufferAttribute(flat.flatMap((v) => [v.x, 0, v.y]), 3));
      g.setIndex(faces.flat());
      g.computeBoundingSphere();
      const m = new Mesh(g, this.material);
      m.position.y = level;
      m.updateMatrix();
      m.matrixAutoUpdate = false;
      m.renderOrder = 5;
      m.name = 'lake';
      this.group.add(m);
      if (!this.levels.includes(level)) this.levels.push(level);
    }
    if (quality.mirror > 0) this.mirror = new WebGLRenderTarget(8, 8, { type: HalfFloatType, minFilter: LinearFilter, magFilter: LinearFilter });
  }

  light(sky: SkyDome) {
    const from = sky.mesh.material.uniforms,
      u = this.uniforms;
    u.uClouds.value = from.uClouds.value;
    u.uLight.value.copy(from.uLight.value);
    u.uAmbient.value.copy(from.uAmbient.value);
    u.uVeil.value.copy(from.uVeil.value);
    u.uMix.value = from.uMix.value;
    u.uHills.value.copy(from.uGround.value).multiplyScalar(0.8);
    u.uRain.value = sky.moment.weather === 'rain' ? 1 : 0;
  }

  resize(width: number, height: number) {
    this.mirror?.setSize(Math.max(8, Math.round(width * this.quality.mirror)), Math.max(8, Math.round(height * this.quality.mirror)));
  }

  /** Render the scene upside down below the nearest sheet of water in view. */
  reflect(renderer: WebGLRenderer, scene: Scene, camera: PerspectiveCamera) {
    const u = this.uniforms;
    u.uMirrorOn.value.x = 0;
    if (!this.mirror) return;
    const eye = camera.position;
    let level = -1e9,
      best = 1e9;
    for (let a = 0; a < 16; a++)
      for (const r of [25, 80, 220, 500]) {
        const x = eye.x + Math.cos((a * Math.PI) / 8) * r,
          z = eye.z + Math.sin((a * Math.PI) / 8) * r;
        if (r < best && this.ground.contains(x, z) && this.ground.shore(x, z) < 0) {
          best = r;
          level = this.ground.waterLevel(x, z);
        }
      }
    if (level < -1e3 || eye.y < level + 0.2 || eye.y > level + 160) return;
    const twin = this.twin,
      flip = new Matrix4().set(1, 0, 0, 0, 0, -1, 0, 2 * level, 0, 0, 1, 0, 0, 0, 0, 1);
    twin.matrixAutoUpdate = false;
    // Reflect the camera, then flip its own up axis so triangles keep their winding.
    twin.matrixWorld.copy(flip).multiply(camera.matrixWorld).multiply(new Matrix4().makeScale(1, -1, 1));
    twin.matrixWorldInverse.copy(twin.matrixWorld).invert();
    twin.projectionMatrix.copy(camera.projectionMatrix);
    twin.near = camera.near;
    twin.far = camera.far;
    twin.position.setFromMatrixPosition(twin.matrixWorld);
    twin.layers.set(MIRROR_LAYER);
    // Oblique near plane: nothing below the surface may show.
    this.plane.set(new Vector3(0, 1, 0), -level + 0.05).applyMatrix4(twin.matrixWorldInverse);
    const e = twin.projectionMatrix.elements,
      clip = new Vector4(this.plane.normal.x, this.plane.normal.y, this.plane.normal.z, this.plane.constant),
      q = new Vector4((Math.sign(clip.x) + e[8]) / e[0], (Math.sign(clip.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]);
    clip.multiplyScalar(2 / clip.dot(q));
    e[2] = clip.x;
    e[6] = clip.y;
    e[10] = clip.z + 1;
    e[14] = clip.w;
    twin.projectionMatrixInverse.copy(twin.projectionMatrix).invert();
    const shadows = renderer.shadowMap.autoUpdate,
      clear = renderer.getClearAlpha();
    renderer.shadowMap.autoUpdate = false;
    renderer.setClearAlpha(0);
    renderer.setRenderTarget(this.mirror);
    renderer.clear();
    twin.matrixWorldAutoUpdate = false;
    renderer.render(scene, twin);
    renderer.setRenderTarget(null);
    renderer.setClearAlpha(clear);
    renderer.shadowMap.autoUpdate = shadows;
    u.uMirror.value = this.mirror.texture;
    u.uMirrorOn.value.set(1, level);
  }

  dispose() {
    this.group.removeFromParent();
    for (const m of this.group.children) (m as Mesh).geometry.dispose();
    this.material.dispose();
    this.mirror?.dispose();
    this.uniforms.uShore.value.dispose();
  }
}
