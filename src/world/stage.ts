import { MathUtils, Matrix4, PerspectiveCamera, Scene, Vector3, WebGLRenderer } from 'three';
import { Pipeline } from '../engine/post';
import { QUALITY, type Quality, type Tier } from '../engine/quality';
import { Cascades } from '../engine/shadows';
import { shared } from '../engine/shading';
import { SkyDome } from '../engine/sky';
import { noise2, step01 } from '../engine/noise';
import { CARS, chaseBack, type Drive } from '../game/drive';
import { mapRoute, roadFrame, selectRoute, type CourseKey } from '../game/route';
import { PAINTS, type Trip } from '../game/trip';
import { Fleet } from '../vehicles/fleet';
import { LocalLight } from './local-light';
import { loadPack, type Pack } from './pack';
import { Precipitation } from './precipitation';
import { screenSize } from './wires';
import { World } from './world';

const { clamp, damp, lerp, smoothstep } = MathUtils,
  UP = new Vector3(0, 1, 0),
  asset = (path: string) => new URL(path, document.baseURI).href;

export type ViewMode = 'chase' | 'high' | 'hood';

/** A fixed camera: looking at a sight, a scenic shot of the opening, or a photograph. */
export interface Shot {
  eye: Vector3;
  target: Vector3;
  fov: number;
  roll?: number;
  /** Keep the field of view as given instead of widening it on tall screens. */
  exact?: boolean;
}

/** Look of a photograph, applied on top of the grading of the hour. */
export interface Film {
  name: string;
  tint: [number, number, number];
  contrast: number;
  saturation: number;
  vignette: number;
  gain: number;
}

export interface View {
  mode: ViewMode;
  /** Looking around with the pointer, in radians. */
  look: number;
  shot?: Shot;
  /** 0 → 1 while the camera swings from the start position behind the car. */
  intro: number;
  /** Leaves room for the menu on wide screens. */
  aside?: boolean;
  /** Leave the car out of the picture. */
  empty?: boolean;
  film?: Film;
}

const ALBEDO: Record<Trip['season'], [number, number, number]> = {
  spring: [0.085, 0.09, 0.05],
  summer: [0.06, 0.08, 0.035],
  autumn: [0.11, 0.09, 0.05],
  winter: [0.13, 0.115, 0.09],
};

/** Colour grading for each hour and weather: tint, contrast, saturation. */
function grade({ time, weather }: Trip): { tint: [number, number, number]; contrast: number; saturation: number; gain: number } {
  if (time === 'night') return { tint: [0.95, 0.985, 1.12], contrast: 1.28, saturation: 1.12, gain: 0.62 };
  if (weather === 'rain') return { tint: [0.97, 1, 1.03], contrast: 1.42, saturation: 1.12, gain: 0.58 };
  if (weather === 'snow') return { tint: [0.975, 1, 1.035], contrast: 1.34, saturation: 1.1, gain: 0.56 };
  if (weather === 'fog') return { tint: [1, 1, 1.01], contrast: 1.26, saturation: 1.1, gain: 0.66 };
  if (time === 'sunset') return { tint: [1.035, 1, 0.965], contrast: 1.34, saturation: 1.28, gain: 0.78 };
  if (time === 'morning') return { tint: [1.02, 1, 0.985], contrast: 1.34, saturation: 1.24, gain: 0.76 };
  return { tint: [1.01, 1, 0.985], contrast: 1.4, saturation: 1.28, gain: 0.75 };
}

/** Best guess for this device; the running average of frame times corrects it later. */
export function guessTier(): Tier {
  const gl = document.createElement('canvas').getContext('webgl2');
  if (!gl) return 'low';
  const info = gl.getExtension('WEBGL_debug_renderer_info'),
    name = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  if (/swiftshader|llvmpipe|software|basic render/i.test(name)) return 'low';
  if (matchMedia('(pointer:coarse)').matches) return /Apple GPU|Adreno \(TM\) [78]\d\d|Mali-G[67]\d\d|Immortalis|Xclipse/i.test(name) ? 'medium' : 'low';
  if (/RTX|GTX|NVIDIA|Radeon|Apple M|Apple GPU|Arc\b/i.test(name)) return 'high';
  // Older processors with built-in graphics.
  if (/Intel.*(U?HD Graphics)|Mali|Adreno|PowerVR/i.test(name)) return 'low';
  return 'medium';
}

/** No graphics card: everything is drawn by the processor. */
export const software = () => {
  const gl = document.createElement('canvas').getContext('webgl2'),
    info = gl?.getExtension('WEBGL_debug_renderer_info'),
    name = gl && info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
  gl?.getExtension('WEBGL_lose_context')?.loseContext();
  return /swiftshader|llvmpipe|software/i.test(name);
};

/** Camera, light, weather and traffic around one drive through the real landscape. */
export class WorldStage {
  readonly renderer: WebGLRenderer;
  readonly scene = new Scene();
  readonly camera = new PerspectiveCamera(54, 1, 0.12, 30000);
  quality!: Quality;
  world?: World;
  private sky: SkyDome;
  private cascades?: Cascades;
  private post?: Pipeline;
  private fleet?: Fleet;
  private local?: LocalLight;
  private falling: Precipitation;
  private packs = new Map<CourseKey, Promise<Pack>>();
  private trip?: Trip;
  private slow = software();
  private alive = true;
  private size = { w: 0, h: 0, scale: 1 };
  private look = 0;
  private sway = 0;
  private swayYaw = 0;
  private adapt = 1;
  private inside = 0;
  /** Height at which mist gathers. */
  private bank = 0;
  private lastShot = '';
  private seen = false;
  private matrix = new Matrix4();
  private frames = { sum: 0, n: 0, hold: 0 };
  private vector = new Vector3();
  /** Set while a course is being prepared. */
  busy = false;
  /** Another scene has used the shared light; it has to be put back. */
  stale = false;

  constructor(
    private container: HTMLElement,
    lost: () => void = () => {},
  ) {
    this.renderer = new WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
    this.renderer.info.autoReset = false;
    this.renderer.domElement.addEventListener('webglcontextlost', () => this.alive && lost());
    container.replaceChildren(this.renderer.domElement);
    this.sky = new SkyDome(this.renderer, this.scene, asset('sky/'));
    this.falling = new Precipitation(this.scene, this.slow ? 1600 : 3600);
  }

  /** Fetch a course ahead of time. */
  pack(key: CourseKey, progress?: (share: number) => void) {
    let pack = this.packs.get(key);
    if (!pack) {
      pack = loadPack(asset(`world/${key}/base.bin`), progress);
      this.packs.set(key, pack);
      pack.catch(() => this.packs.delete(key));
    }
    return pack;
  }

  /** Whether changing to this trip needs the landscape to be built again. */
  needsBuild(trip: Trip, tier: Tier) {
    return !this.world || !this.trip || !!trip.classic || trip.course !== this.trip.course || trip.season !== this.trip.season || tier !== this.quality.tier;
  }

  async configure(trip: Trip, tier: Tier, at: number, progress: (share: number) => void = () => {}) {
    this.busy = true;
    try {
      const build = this.needsBuild(trip, tier),
        relight = build || this.stale || trip.time !== this.trip?.time || trip.weather !== this.trip?.weather;
      if (build) {
        const pack = await this.pack(trip.course, (s) => progress(s * 0.45));
        progress(0.46);
        this.clear();
        this.quality = { ...QUALITY[tier] };
        if (this.slow) Object.assign(this.quality, { samples: 0, motion: false, occlusion: false, mirror: 0 });
        selectRoute(trip.course, pack);
        await this.sky.set(trip, ALBEDO[trip.season]);
        progress(0.52);
        this.cascades = new Cascades(this.scene, this.renderer, this.quality.cascades, this.quality.shadowMap);
        this.world = new World(this.scene, this.renderer, pack, mapRoute!, this.quality);
        await this.world.build(trip);
        progress(0.78);
        this.local = new LocalLight(this.world.highway, mapRoute!, this.world.ground, this.world.features);
        this.fleet = new Fleet(this.scene, tier === 'low' ? 0.3 : tier === 'medium' ? 0.42 : 0.55);
        this.post = new Pipeline(this.renderer, this.quality);
        this.size.w = 0;
      } else {
        selectRoute(trip.course, await this.pack(trip.course));
        if (relight) await this.sky.set(trip, ALBEDO[trip.season]);
      }
      this.trip = { ...trip };
      this.fleet!.setCar(trip.model, PAINTS[trip.paint].hex);
      if (relight) this.relight();
      this.resize();
      if (build) {
        await new Promise((done) => setTimeout(done));
        this.fleet!.warm();
        progress(0.82);
        this.settle(roadFrame(at).position);
        progress(0.95);
        await this.renderer.compileAsync(this.scene, this.camera).catch(() => {});
      }
      this.cut();
      progress(1);
    } finally {
      this.busy = false;
    }
  }

  /** Build the surroundings of a place at once instead of over the next frames. */
  settle(position: Vector3) {
    this.world?.settle(position.clone().add(new Vector3(0, 3, 0)));
    this.cut();
  }

  /** Forget the previous frame: the camera has jumped. */
  cut() {
    this.bank = 0;
    this.post?.cut();
    this.cascades?.refresh();
    this.seen = false;
  }

  private relight() {
    const { sky, trip } = this,
      { time, weather } = trip!,
      night = time === 'night',
      dim = weather !== 'clear';
    this.cascades!.set(sky.light.color, sky.light.intensity);
    shared.uWeather.value.set(weather === 'rain' ? 1 : 0, weather === 'snow' ? 1 : 0, weather === 'rain' ? 1.5 : 1, this.world!.forest.radius || this.quality.treeMesh);
    this.world!.light(sky);
    this.falling.set(weather === 'rain' || weather === 'snow' ? weather : undefined);
    this.local!.set(night || time === 'sunset' || (dim && time !== 'day'));
    // Lamps are as bright as lamps are; how bright they look depends on the exposure.
    shared.uLamp.value.setScalar(night ? 0.3 : time === 'sunset' ? 0.42 : dim ? 0.3 : 0);
    shared.uTunnel.value.set(1.16, 1, 0.76).multiplyScalar(1.75 / (sky.exposure * (night ? 0.55 : 2.4)));
    this.fleet!.setLight(night, sky.exposure);
    this.adapt = 1;
    this.stale = false;
  }

  resize() {
    const { container, size, quality, post } = this,
      w = container.clientWidth,
      h = container.clientHeight;
    if (!w || !h || !post) return;
    const limit = (this.slow ? 0.2 : quality.megapixels) * 1e6 * size.scale ** 2,
      ratio = Math.min(devicePixelRatio, Math.sqrt(limit / (w * h))),
      pw = Math.max(2, Math.round(w * ratio)),
      ph = Math.max(2, Math.round(h * ratio));
    this.camera.aspect = w / h;
    if (pw === size.w && ph === size.h) return;
    size.w = pw;
    size.h = ph;
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(pw, ph, false);
    post.resize(pw, ph);
    screenSize.value.set(pw, ph);
    this.world?.water.resize(pw, ph);
  }

  /** Trade resolution for smoothness when the graphics card cannot keep up. */
  private pace(dt: number) {
    const f = this.frames;
    if (dt <= 0 || dt > 0.15 || this.slow) return;
    if (f.hold > 0) {
      f.hold -= dt;
      return;
    }
    f.sum += dt;
    if (++f.n < 90) return;
    const average = (f.sum / f.n) * 1000,
      { size } = this;
    f.sum = f.n = 0;
    const next = average > 24 ? Math.max(0.55, size.scale * 0.88) : average < 17.4 && size.scale < 1 ? Math.min(1, size.scale * 1.06) : size.scale;
    if (Math.abs(next - size.scale) > 0.01) {
      size.scale = next;
      f.hold = next < size.scale ? 1.5 : 6;
      this.resize();
    }
  }

  draw(drive: Drive, dt: number, view: View) {
    const { world, cascades, post, sky, camera, trip } = this;
    if (!world || !cascades || !post || !trip || !mapRoute) return;
    this.pace(dt);
    shared.uTime.value += dt;
    const { position, forward, right } = roadFrame(drive.distance),
      at = position.addScaledVector(right, drive.offset),
      heading = forward.clone().applyAxisAngle(UP, -drive.yaw),
      profile = mapRoute.at(drive.distance);

    this.aim(drive, dt, view, at, forward, right, heading);
    const eye = camera.position,
      free = !!view.shot,
      shotKey = view.shot ? [view.shot.eye.x, view.shot.eye.z].map(Math.round).join() : '';
    if (free !== (this.lastShot !== '') || (free && Math.hypot(eye.x - this.vector.x, eye.z - this.vector.z) > 60)) this.cut();
    this.lastShot = shotKey;
    this.vector.copy(eye);

    const facing = free ? camera.getWorldDirection(new Vector3()) : heading,
      focus = free ? eye.clone().addScaledVector(facing, 4) : at;
    facing.y = 0;
    facing.normalize();
    if (free) focus.y = Math.min(eye.y, world.ground.height(focus.x, focus.z) + 2);
    this.inside = free ? 0 : profile.tunnel;
    shared.uInside.value = damp(shared.uInside.value, this.inside, 6, dt || 1);

    // Morning mist lies on the nearest water; fog follows the road.
    const surface = world.ground.waterLevel(eye.x, eye.z),
      bank = trip.weather === 'clear' ? (surface > -1e3 ? surface : this.bank) : focus.y - 5;
    this.bank = dt && this.bank ? damp(this.bank, bank, 0.5, dt) : bank || focus.y - 24;
    shared.uHaze.value.z = this.bank;

    // Lamps, headlights and what wet roads mirror of them.
    const { time, weather } = trip,
      night = time === 'night',
      dim = weather !== 'clear',
      lit = night || dim || time === 'sunset' || this.inside > 0;
    this.local!.update(focus, facing);
    shared.uBeamAt.value.copy(at).addScaledVector(heading, 1.9);
    shared.uBeamAt.value.y += 0.72;
    shared.uBeamTo.value.copy(heading).setY(heading.y - 0.012).normalize();
    shared.uBeam.value.set(1, 0.95, 0.86).multiplyScalar(view.empty || free && !night ? 0 : night ? 11 : lit ? 11 * Math.min(1.4, 1 / sky.exposure) : 0);

    this.matrix.lookAt(at, heading.clone().add(at), UP).setPosition(at);
    this.fleet!.drive(this.matrix, drive, dt, lit, !(view.empty ?? false));
    this.fleet!.traffic(drive, dt, night, dim || time === 'sunset');
    this.fleet!.flush();
    if (weather === 'rain') this.sparkle(at);

    world.update(eye, this.slow ? 60 : dt ? 5 : 60);
    world.life.update(drive.distance, shared.uTime.value, sky.moment);
    cascades.update(focus, facing, shared.uSun.value);
    this.falling.update(camera, dt);
    sky.update(this.inside);

    // The eye adapts: tunnels brighten, daylight at the mouth dazzles for a moment.
    this.adapt = dt ? damp(this.adapt, lerp(1, night ? 0.55 : 2.4, this.inside), this.inside > 0.5 ? 2.4 : 3.6, dt) : lerp(1, night ? 0.55 : 2.4, this.inside);
    const tone = grade(trip),
      { film } = view,
      sun = this.vector2.copy(shared.uSun.value).multiplyScalar(1000).add(eye).project(camera),
      ahead = shared.uSun.value.dot(camera.getWorldDirection(new Vector3())),
      edge = Math.max(Math.abs(sun.x), Math.abs(sun.y)),
      rays = night || dim || this.inside > 0.5 || ahead < 0.2 ? 0 : (1 - step01(0.9, 1.5, edge)) * (time === 'day' ? 0.25 : 0.62);
    world.reflect(camera);
    post.render(this.scene, camera, {
      exposure: sky.exposure * tone.gain * this.adapt * (film?.gain ?? 1),
      shutter: free || !dt || view.empty ? 0 : Math.min(1, 0.012 / dt) * 0.5,
      time: shared.uTime.value,
      tint: this.vector3.set(...tone.tint).multiply(this.vector5.set(...(film?.tint ?? [1, 1, 1]))),
      contrast: tone.contrast * (film?.contrast ?? 1),
      saturation: tone.saturation * (film?.saturation ?? 1),
      vignette: film?.vignette ?? 0.3,
      rays: { x: sun.x * 0.5 + 0.5, y: sun.y * 0.5 + 0.5, strength: rays, color: this.vector4.copy(shared.uMist.value) },
    });
  }
  private vector2 = new Vector3();
  private vector3 = new Vector3();
  private vector4 = new Vector3();
  private vector5 = new Vector3();

  private aim(drive: Drive, dt: number, view: View, at: Vector3, forward: Vector3, right: Vector3, heading: Vector3) {
    const { camera } = this,
      spec = CARS[drive.model],
      pace = Math.abs(drive.speed) / 50,
      tall = 1 - smoothstep(camera.aspect, 0.5, 1.05);
    camera.up.copy(UP);
    if (view.shot) {
      camera.position.copy(view.shot.eye);
      camera.up.applyAxisAngle(heading, 0);
      camera.lookAt(view.shot.target);
      if (view.shot.roll) camera.rotateZ(view.shot.roll);
      camera.fov = view.shot.fov * (camera.aspect < 1 && !view.shot.exact ? Math.min(1.7, 1 / camera.aspect ** 0.75) : 1);
      if (camera.view?.enabled) camera.clearViewOffset();
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
      return;
    }
    if (!dt || !this.seen) {
      this.sway = drive.offset;
      this.swayYaw = 0;
      this.look = view.look;
      this.seen = true;
    } else {
      this.sway = damp(this.sway, drive.offset, 6.5, dt);
      this.swayYaw = damp(this.swayYaw, drive.yaw, 4.5, dt);
      this.look = damp(this.look, view.look, 12, dt);
    }
    const t = shared.uTime.value,
      shake = Math.min(1, pace * 1.1) ** 2 * (view.mode === 'hood' ? 0.0022 : 0.0011);
    if (view.mode === 'hood') {
      // Keep the eye outside the sloping windscreen even when looking at a shop to the side.
      camera.position.copy(at).addScaledVector(heading, spec.windshield ?? 0.62);
      camera.position.y += spec.hood + 0.03;
      const to = roadFrame(drive.distance + 16 + Math.abs(drive.speed) * 0.75),
        target = to.position.addScaledVector(to.right, drive.offset);
      target.y += 0.55;
      target.lerp(camera.position.clone().addScaledVector(heading, 24).setY(target.y), 0.55);
      camera.lookAt(target);
      camera.rotateX(-drive.pitch * 0.6);
      camera.rotateZ(drive.roll * 0.9);
      camera.fov = 62 + pace * 9 + tall * 18;
    } else {
      const high = view.mode === 'high' ? 1 : 0,
        swing = (1 - smoothstep(view.intro, 0, 1)) * (1 - tall * 0.8),
        back = lerp(chaseBack(spec), 13.5, high) + pace * 0.9 - drive.push * 0.045 + Math.max(0, 1.22 - camera.aspect) * 2,
        behind = forward.clone().applyAxisAngle(UP, -swing * 0.78 - this.swayYaw * 0.6),
        p = mapRoute!.at(drive.distance);
      camera.position
        .copy(at)
        .addScaledVector(behind, -back)
        .addScaledVector(right, this.sway - drive.offset);
      // Stay above the carriageway: not inside a barrier, a wall or a hillside.
      const aside = camera.position.clone().sub(at).dot(right) + drive.offset,
        left = p.tunnel > 0 || p.style === 'arterial' ? p.median + 0.36 : -(p.half - 0.52);
      camera.position.addScaledVector(right, clamp(aside, left, p.half - 0.52) - aside);
      const rear = roadFrame(drive.distance - back).position.y,
        ceiling = p.tunnel > 0 ? 4.6 : 1e3;
      camera.position.y = lerp(at.y, Math.max(at.y, rear), 0.6) + spec.lift + Math.min(ceiling, lerp(lerp(2.25 + tall * 0.74, 6.4, high), 1.35, swing));
      const reach = lerp(13, 22, high) + Math.abs(drive.speed) * 0.35,
        to = roadFrame(drive.distance + reach),
        bend = to.position.addScaledVector(to.right, lerp(drive.offset, this.sway, 0.5)),
        near = at.clone().addScaledVector(forward, 6);
      // Glance into the bend, but keep the car in the frame.
      const target = near.lerp(bend, 0.42 * (1 - swing));
      target.y = lerp(target.y, at.y, 0.35) + spec.lift * 0.6 + lerp(lerp(0.95 - tall * 0.5, 1.2, high), 0.86, swing);
      camera.lookAt(target);
      camera.rotateZ(-this.swayYaw * 0.05 + drive.lean * 0.0016);
      camera.fov = lerp(lerp(50, 47, high) + pace * 11, 40, swing) + tall * 16;
      // Allow for a hill crest or the moving camera swinging closer at the start.
      // Bound the projection of the rear contact point to the bottom 84% line.
      const bumper = at
        .clone()
        .addScaledVector(heading, -(spec.size?.long ?? 4.55) / 2)
        .sub(camera.position);
      bumper.applyQuaternion(camera.quaternion.clone().invert());
      const dip = Math.atan2(-bumper.y, -bumper.z) - Math.atan(0.68 * Math.tan((camera.fov * Math.PI) / 360));
      camera.rotateX(-clamp(dip, 0, 0.22));
      if (view.aside && swing > 0.01 && camera.aspect >= 1.2)
        camera.setViewOffset(camera.aspect, 1, -0.2 * camera.aspect * swing, -0.07 * swing, camera.aspect, 1);
      else if (camera.view?.enabled) camera.clearViewOffset();
    }
    if (view.mode === 'hood' && camera.view?.enabled) camera.clearViewOffset();
    const bump = drive.jolt ** 1.5 * 0.03;
    camera.rotateX((noise2(t * 11, 1.5) - 0.5) * shake + (noise2(t * 27, 3.5) - 0.5) * bump);
    camera.rotateZ((noise2(t * 9, 7.5) - 0.5) * shake * 0.7 + (noise2(t * 24, 9.5) - 0.5) * bump);
    camera.rotateOnWorldAxis(UP, this.look);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  }

  /** The closest lamps and lights whose streaks a wet road should show. */
  private sparkle(at: Vector3) {
    const list = this.world!.highway.lamps
        .map((l) => ({ l, d: Math.hypot(l.x - at.x, l.z - at.z) }))
        .filter((x) => x.d < 160)
        .sort((a, b) => a.d - b.d)
        .slice(0, 5),
      cars = this.fleet!.beams.filter((b) => b.front).sort((a, b) => Math.abs(a.gap) - Math.abs(b.gap)).slice(0, 3);
    shared.uSparks.value.forEach((v, i) => {
      if (i < 5) list[i] ? v.set(list[i].l.x, list[i].l.y, list[i].l.z, 2.6) : v.set(0, 0, 0, 0);
      else {
        const c = cars[i - 5];
        c ? v.set(c.position.x, c.position.y, c.position.z, 4) : v.set(0, 0, 0, 0);
      }
    });
  }

  /** Render one still picture at any size and return it as a canvas. */
  capture(drive: Drive, view: View, width: number, height: number) {
    const { renderer, post, camera, size } = this,
      out = document.createElement('canvas'),
      { w, h } = size,
      aspect = camera.aspect;
    out.width = width;
    out.height = height;
    if (!post) return out;
    renderer.setSize(width, height, false);
    post.resize(width, height);
    this.world?.water.resize(width, height);
    camera.aspect = width / height;
    // A few passes let shadows, reflections and nearby tiles settle.
    for (let i = 0; i < 3; i++) {
      this.cascades?.refresh();
      this.draw(drive, 0, view);
    }
    out.getContext('2d')!.drawImage(renderer.domElement, 0, 0);
    renderer.setSize(w, h, false);
    post.resize(w, h);
    this.world?.water.resize(w, h);
    camera.aspect = aspect;
    return out;
  }

  /** Put the shared light back after another scene has used it. */
  restore() {
    if (this.stale && !this.busy && this.world && this.trip) this.sky.set(this.trip, ALBEDO[this.trip.season]).then(() => this.relight());
  }

  /** The graphics card cannot keep up even at the lowest resolution. */
  get struggling() {
    return this.size.scale <= 0.56;
  }

  /** Free the current landscape. */
  private clear() {
    this.local?.dispose();
    this.fleet?.dispose();
    this.world?.dispose();
    this.cascades?.dispose();
    this.post?.dispose();
    this.local = this.fleet = this.world = this.cascades = this.post = undefined;
  }

  dispose() {
    this.alive = false;
    this.clear();
    this.falling.dispose();
    this.sky.dispose();
    this.renderer.dispose();
    this.renderer.forceContextLoss();
    this.renderer.domElement.remove();
  }
}
