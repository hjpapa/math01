import {
  BackSide,
  Color,
  DataUtils,
  DirectionalLight,
  LinearFilter,
  Mesh,
  NoColorSpace,
  PMREMGenerator,
  RepeatWrapping,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  Texture,
  TextureLoader,
  Vector3,
  type PerspectiveCamera,
  type WebGLRenderer,
} from 'three';
import type { Season } from '../world/pack';
import { solveSky, SKY_GLSL, sunDirection, type Sky, type TimeOfDay } from './atmosphere';
import { shared } from './shading';

export type Weather = 'clear' | 'fog' | 'rain' | 'snow';

export interface Moment {
  season: Season;
  time: TimeOfDay;
  weather: Weather;
}

interface Air {
  /** Aerosol load of the sky model. */
  haze: number;
  /** Visual extinction per kilometre. */
  fade: number;
  /** Share of the sky hidden by overcast. */
  veil: number;
  /** Direct sunlight left under the cloud deck. */
  direct: number;
  mist: number;
  mistDepth: number;
  clouds: number;
}

const AIR: Record<Weather, Air> = {
  clear: { haze: 1.9, fade: 0.05, veil: 0, direct: 1, mist: 0, mistDepth: 14, clouds: 1 },
  fog: { haze: 4, fade: 0.32, veil: 0.72, direct: 0.3, mist: 0.0065, mistDepth: 42, clouds: 0.4 },
  rain: { haze: 3, fade: 0.42, veil: 1, direct: 0.05, mist: 0.0008, mistDepth: 70, clouds: 1 },
  snow: { haze: 3, fade: 0.62, veil: 1, direct: 0.1, mist: 0.0011, mistDepth: 90, clouds: 1 },
};

const VERTEX = /* glsl */ `
  varying vec3 vRay;
  void main(){
    vRay = position;
    gl_Position = (projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.)).xyww;
  }
`;

const FRAGMENT = /* glsl */ `
  varying vec3 vRay;
  uniform sampler2D uSkyTable;
  uniform sampler2D uClouds;
  uniform float uSunAngle;
  uniform float uTime;
  uniform vec3 uSun;
  uniform vec3 uLight;
  uniform vec3 uAmbient;
  uniform vec3 uVeil;
  uniform vec4 uMix;
  uniform vec3 uGround;
  uniform float uNight;
  uniform float uProbe;
  ${SKY_GLSL}
  vec3 hash(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx); }
  void main(){
    vec3 ray = normalize(vRay);
    vec3 up = vec3(ray.x,max(ray.y,.0),ray.z);
    vec3 color = clearSky(up,uSun);
    float cosSun = dot(ray,uSun);
    if (uNight>0.){
      vec3 cell = floor(ray*260.), h = hash(cell);
      vec3 at = (cell+.25+.5*h)/260.;
      float star = step(.982,h.z)*smoothstep(.0013,.0001,length(ray-normalize(at)))*(.05+h.x*h.x*h.x*.5);
      float hidden = texture2D(uClouds,vec2((atan(ray.z,ray.x)-uSunAngle)*.15915494+uTime*.000012,1.-(1.-pow(asin(clamp(ray.y,0.,1.))/1.5707963,.6666667)))).b;
      color += uNight*star*(1.-min(1.,hidden*1.6))*mix(vec3(1.,.85,.7),vec3(.75,.86,1.),h.y)*smoothstep(.02,.3,ray.y);
      // Glow of the town on the horizon.
      color += uNight*vec3(.020,.0135,.0085)*exp(-max(ray.y,0.)*9.);
    }
    // The moon has a face; the sun only needs to be blinding.
    float edge = uNight>0. ? smoothstep(.99984,.99988,cosSun) : smoothstep(.99990,.999955,cosSun);
    vec3 disc = uNight>0. ? vec3(1.,.96,.88)*uNight*(1.4+.5*sin(ray.x*900.)*sin(ray.y*700.)) : uLight*7.;
    color += disc*edge*(1.-uProbe);
    // Glare around the sun.
    if (uNight<=0.) color += uLight*(exp((cosSun-1.)*2600.)*1.5+exp((cosSun-1.)*260.)*.16)*(1.-uMix.y)*(1.-uProbe);

    float el = asin(clamp(ray.y,0.,1.));
    vec2 uv = vec2((atan(ray.z,ray.x)-uSunAngle)*.15915494+uTime*.000012,1.-(1.-pow(el/1.5707963,.6666667)));
    vec3 c = texture2D(uClouds,uv).rgb;
    float a = c.b*uMix.x;
    vec3 cloud = c.r*c.r*uLight*uMix.x + c.g*uAmbient*.36*uMix.x;
    color = color*(1.-a)+cloud;
    // Overcast: a softly lit deck, brighter towards the zenith and the hidden sun.
    float deck = (.62+.55*sqrt(max(ray.y,0.)))*(.72+.5*c.g*smoothstep(0.,.3,ray.y))*(1.+.35*pow(max(cosSun,0.),5.));
    color = mix(color,uVeil*deck,uMix.y);
    if (uProbe>.5){
      // What cars and windows mirror besides the sky: hills and road.
      float hills = .035+.03*sin(ray.x*7.+ray.z*3.)+.02*sin(ray.z*17.);
      color = mix(uGround,color,smoothstep(hills-.02,hills+.02,ray.y));
      color = mix(color,uGround*1.5,smoothstep(-.02,-.25,ray.y));
    }
    gl_FragColor = vec4(color,1.);
  }
`;

/** Sky dome, sunlight, ambient light and reflections for one season, hour and weather. */
export class SkyDome {
  readonly mesh: Mesh<SphereGeometry, ShaderMaterial>;
  readonly light = new DirectionalLight(0xffffff, 1);
  sky!: Sky;
  exposure = 1;
  /** Extra haze colour for rain and snow curtains. */
  readonly veil = new Vector3();
  moment!: Moment;
  private probe = new Scene();
  private pmrem: PMREMGenerator;
  private target?: ReturnType<PMREMGenerator['fromScene']>;
  private clouds = new Map<string, Promise<Texture>>();

  constructor(
    private renderer: WebGLRenderer,
    private scene: Scene,
    private base: string,
  ) {
    const material = new ShaderMaterial({
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      side: BackSide,
      depthWrite: false,
      toneMapped: false,
      uniforms: {
        uSkyTable: shared.uSkyTable,
        uSunAngle: shared.uSunAngle,
        uSun: shared.uSun,
        uTime: shared.uTime,
        uClouds: { value: null },
        uLight: { value: new Vector3() },
        uAmbient: { value: new Vector3() },
        uVeil: { value: new Vector3() },
        uMix: { value: [1, 0, 0, 0] },
        uGround: { value: new Vector3() },
        uNight: { value: 0 },
        uProbe: { value: 0 },
      },
    });
    this.mesh = new Mesh(new SphereGeometry(1, 48, 32), material);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 2;
    this.mesh.name = 'sky';
    scene.add(this.mesh);
    this.pmrem = new PMREMGenerator(renderer);
  }

  private texture(name: string) {
    let loading = this.clouds.get(name);
    if (!loading) {
      loading = new TextureLoader().loadAsync(`${this.base}${name}.webp`).then((t) => {
        t.colorSpace = NoColorSpace;
        t.wrapS = RepeatWrapping;
        t.minFilter = LinearFilter;
        t.generateMipmaps = false;
        return t;
      });
      this.clouds.set(name, loading);
    }
    return loading;
  }

  async set(moment: Moment, albedo: [number, number, number]) {
    this.moment = moment;
    const { season, time, weather } = moment,
      air = AIR[weather],
      night = time === 'night',
      // A golden hour with a little more dust in the air.
      haze = air.haze * (time === 'sunset' ? 1.5 : time === 'morning' ? 1.25 : 1),
      sun = sunDirection(season, time),
      sky = solveSky(sun, { haze }, night ? 0.0024 : 1, albedo),
      { value: weatherMix } = this.mesh.material.uniforms.uMix as { value: number[] },
      u = this.mesh.material.uniforms,
      clouds = await this.texture(air.veil > 0.9 ? 'overcast' : night ? 'day' : time);
    this.sky = sky;
    shared.uSun.value.copy(sun);
    shared.uSunAngle.value = Math.atan2(sun.z, sun.x);
    shared.uSkyTable.value?.dispose();
    shared.uHorizon.value?.dispose();
    shared.uSkyTable.value = sky.table;

    // Overcast light: the energy of sun and sky arrives diffused.
    const total = sky.ambient.map((v, c) => v + sky.light[c] * Math.max(sun.y, 0.05)),
      grey = (total[0] + total[1] + total[2]) / 3,
      deck = total.map((v, c) => ((v * 0.2 + grey * 0.8) * [0.9, 0.985, 1.12][c] * (weather === 'snow' ? 0.6 : 0.36)) / Math.PI);
    this.veil.fromArray(deck);
    if (night) this.veil.set(0.0021, 0.0024, 0.0032).multiplyScalar(weather === 'snow' ? 2.6 : 1.5);
    u.uClouds.value = clouds;
    u.uLight.value.fromArray(sky.light);
    u.uAmbient.value.fromArray(sky.ambient);
    u.uVeil.value.copy(this.veil);
    u.uNight.value = night ? 1 - air.veil : 0;
    weatherMix[0] = air.clouds * (night ? 0.7 : 1);
    weatherMix[1] = air.veil;

    // Ambient light and haze follow the same blend.
    const open = 1 - air.veil,
      flat = this.veil.clone().multiplyScalar(0.282095 * 4 * Math.PI * 0.92),
      cloudy = 1 + 0.16 * air.clouds;
    shared.uSH.value.forEach((v, i) => {
      v.copy(sky.sh[i]).multiplyScalar(open * cloudy);
      if (i === 0) v.addScaledVector(flat, air.veil * 0.72);
      if (i === 1) v.addScaledVector(this.veil, air.veil * 1.25);
      // Light bouncing between slopes, trees and clouds softens and neutralises the shade.
      const even = (v.x + v.y + v.z) / 3;
      v.multiplyScalar(0.72).addScalar(even * 0.28).multiplyScalar(1.32);
      if (night) v.multiplyScalar(1.25);
    });
    const ring = sky.horizon.image.data as Uint16Array,
      half = DataUtils;
    for (let i = 0; i < ring.length; i += 4)
      for (let c = 0; c < 3; c++) {
        const tint = this.veil.getComponent(c) * 0.8;
        ring[i + c] = half.toHalfFloat(half.fromHalfFloat(ring[i + c]) * open * 0.94 + tint * air.veil + (night ? [0.0052, 0.0044, 0.0038][c] : 0));
      }
    sky.horizon.needsUpdate = true;
    shared.uHorizon.value = sky.horizon;
    shared.uHaze.value.set((air.fade * (time === 'day' ? 0.85 : 1.25)) / 1000, 0, 0, air.mistDepth);
    // Cool mornings leave a veil of mist over the water.
    const mist = air.mist + (weather === 'clear' && time === 'morning' ? 0.0011 : 0);
    shared.uHaze.value.y = mist;
    if (weather === 'clear') shared.uHaze.value.w = 11;
    const pale = sky.ambient.map((v, c) => (v * 0.85 + sky.light[c] * Math.max(sun.y, 0) * 0.3) / Math.PI);
    shared.uMist.value.fromArray(pale).multiplyScalar(open).addScaledVector(this.veil, air.veil * 0.9);
    if (night) shared.uMist.value.multiplyScalar(1.2);

    this.light.color = new Color().fromArray(sky.light);
    this.light.intensity = air.direct;
    const ground = new Vector3(...albedo.map((a, c) => (a * (sky.ambient[c] * open + deck[c] * Math.PI * air.veil + sky.light[c] * sun.y * air.direct)) / Math.PI) as [number, number, number]);
    if (night) ground.multiplyScalar(0.5);
    u.uGround.value.copy(ground);

    // Exposure settles between the measured light and a fixed camera, so dusk stays dusky.
    const lux = (0.3 * 1 + 0.59 + 0.11) * ((sky.light[1] * Math.max(sun.y, 0.16) * air.direct + sky.ambient[1] * open + deck[1] * Math.PI * air.veil) / Math.PI);
    this.exposure = night ? 16 : 0.62 * Math.pow(Math.max(lux, 0.05), -0.78);
    this.reflect();
  }

  private reflect() {
    const u = this.mesh.material.uniforms;
    u.uProbe.value = 1;
    this.probe.add(this.mesh);
    const next = this.pmrem.fromScene(this.probe, 0, 0.1, 10, { size: 256 } as never);
    this.target?.dispose();
    this.target = next;
    this.scene.environment = next.texture;
    this.scene.environmentIntensity = 1;
    u.uProbe.value = 0;
    this.scene.add(this.mesh);
  }

  update(camera: PerspectiveCamera, inside: number) {
    this.mesh.visible = inside < 0.98;
    void camera;
  }

  dispose() {
    this.target?.dispose();
    this.pmrem.dispose();
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
    for (const t of this.clouds.values()) t.then((x) => x.dispose());
  }
}
