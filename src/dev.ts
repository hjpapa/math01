/** Bare viewer for checking the world: dev.html?course=lake&at=1200&season=autumn&time=sunset&yaw=20 */
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import { PerspectiveCamera, Scene, Vector2, Vector3, WebGLRenderer } from 'three';
import { Pipeline } from './engine/post';
import { QUALITY, type Tier } from './engine/quality';
import { Cascades } from './engine/shadows';
import { shared } from './engine/shading';
import { SkyDome, type Moment } from './engine/sky';
import { mapRoute, roadFrame, selectRoute, type CourseKey } from './game/route';
import { loadPack } from './world/pack';
import { World } from './world/world';

const q = new URLSearchParams(location.search),
  num = (k: string, d: number) => Number(q.get(k) ?? d),
  asset = (p: string) => new URL(p, document.baseURI).href;

async function stage() {
  const { WorldStage } = await import('./world/stage'),
    { Drive } = await import('./game/drive'),
    { DEFAULT_TRIP } = await import('./game/trip'),
    trip = {
      ...DEFAULT_TRIP,
      course: (q.get('course') ?? 'lake') as CourseKey,
      season: q.get('season') ?? 'summer',
      time: q.get('time') ?? 'day',
      weather: q.get('weather') ?? 'clear',
      model: q.get('car') ?? 'coupe',
      paint: num('paint', 0),
    } as never as Parameters<InstanceType<typeof WorldStage>['configure']>[0];
  document.body.innerHTML = '<div id="s" style="position:fixed;inset:0"></div><style>canvas{display:block;width:100%;height:100%}</style>';
  const view = new WorldStage(document.getElementById('s')!);
  if (q.has('full')) Object.assign(view, { slow: false });
  let t = performance.now();
  await view.configure(trip, (q.get('q') ?? 'medium') as Tier, num('at', 0), (s) => console.log('progress', s.toFixed(2), Math.round(performance.now() - t)));
  if (q.has('hero')) (view as never as { fleet: { setCar(k: string, c: number): void } }).fleet.setCar(q.get('hero')!, Number(q.get('tone') ?? 0xdedfe0));
  const drive = new Drive(trip.model, q.has('hero') ? 'off' : 'normal');
  drive.moveTo(num('at', 0));
  drive.speed = num('speed', 0) / 3.6;
  const keys = { up: q.has('up_'), down: q.has('down'), left: q.has('left'), right: q.has('right') };
  for (let i = 0; i < num('t', 0) * 120; i++) drive.step(keys, 1 / 120);
  if (q.has('pass')) {
    // Follow until there is a car to overtake, pull out, and stop the clock pass= seconds later.
    const k = { up: true, down: false, left: false, right: false },
      nearest = (d: number) => drive.traffic.vehicles.filter((v) => v.direction === d && v.gap > 0).sort((a, b) => a.gap - b.gap)[0];
    let since = -1;
    for (let i = 0; i < 120 * 90 && since < num('pass', 2); i++) {
      const v = nearest(1),
        o = nearest(-1),
        wish = since < 0 && v && v.gap < 60 ? Math.min(19, v.speed + (v.gap - 20) * 0.4) : since < 0 ? 19 : 27;
      k.up = drive.speed < wish;
      k.down = drive.speed > wish + 1;
      if (since < 0 && v && v.gap < 23 && Math.abs(v.speed - drive.speed) < 1.5 && !v.yields && mapRoute!.open[mapRoute!.index(drive.distance)] > 700 && (!o || o.gap > num('clear', 200))) since = 0;
      k.left = since >= 0 && since < 0.4;
      drive.step(k, 1 / 120);
      if (since >= 0) since += 1 / 120;
    }
    console.log('passing at', Math.round(drive.distance), 'offset', drive.offset.toFixed(2), JSON.stringify(drive.traffic.flow!.advice), drive.traffic.vehicles.filter((v) => Math.abs(v.gap) < 90).map((v) => `${v.kind}${v.direction} ${v.gap.toFixed(0)} ${v.offset.toFixed(1)} sig${v.signal}`).join(' | '));
  }
  const { placeById } = await import('./game/places'),
    { orbitShot } = await import('./game/director'),
    place = placeById(q.get('place') ?? '');
  let shot: ReturnType<typeof orbitShot> | undefined;
  if (place) {
    const o = place.orbit;
    shot = orbitShot(view.world!.ground, place, { ...o, far: num('far', o.far), up: num('up', o.up), from: num('from', o.from), fov: num('fov', o.fov), aim: num('aim', o.aim) }, num('u', 0.5));
  } else if (q.has('ex')) shot = { eye: new Vector3(num('ex', 0), num('ey', 0), num('ez', 0)), target: new Vector3(num('tx', 0), num('ty', 0), num('tz', 0)), fov: num('fov', 45) };
  if (q.has('ring')) {
    // Circle around the car: ring=angle, far, up
    const { position, forward } = roadFrame(drive.distance),
      right = new Vector3(-forward.z, 0, forward.x),
      a = (num('ring', 0) * Math.PI) / 180,
      centre = position.addScaledVector(right, drive.offset);
    shot = { eye: centre.clone().addScaledVector(forward, Math.cos(a) * num('far', 7)).addScaledVector(right, Math.sin(a) * num('far', 7)).setY(centre.y + num('up', 1.6)), target: centre.clone().setY(centre.y + num('aim', 0.8)), fov: num('fov', 45) };
  }
  if (shot && q.has('zoom')) {
    // zoom=x,y,factor in normalised screen coordinates of the first picture
    const [zx, zy, f] = q.get('zoom')!.split(',').map(Number),
      c = new PerspectiveCamera(shot.fov, innerWidth / innerHeight, 0.1, 30000);
    c.position.copy(shot.eye);
    c.lookAt(shot.target);
    c.updateMatrixWorld();
    shot = { eye: shot.eye, target: new Vector3(zx, zy, 0.9999).unproject(c), fov: shot.fov / f };
  }
  if (shot) view.settle(shot.eye);
  if (q.has('scale') && !q.has('full')) Object.assign((view as never as { size: object }).size, { scale: num('scale', 1) });
  view.resize();
  const look = (num('look', 0) * Math.PI) / 180,
    mode = (q.get('mode') ?? 'chase') as 'chase';
  if (q.has('bench')) {
    // Time spent on the processor per frame while driving, without drawing.
    const v = view as never as { fleet: { traffic(...a: unknown[]): void; flush(): void }; local: { update(...a: unknown[]): void } },
      w = view.world!,
      parts: Record<string, () => void> = {},
      stat: Record<string, number[]> = {};
    let eye = new Vector3(),
      ahead = new Vector3();
    parts.step = () => {
      for (let k = 0; k < 2; k++) drive.step(keys, 1 / 120);
    };
    parts.traffic = () => {
      v.fleet.traffic(drive, 1 / 60, false, false);
      v.fleet.flush();
    };
    parts.local = () => v.local.update(eye, ahead);
    parts.life = () => w.life.update(drive.distance, performance.now() / 1000, trip);
    parts.parked = () => w.parked.update(eye);
    parts.marks = () => {
      w.landmarks.update(eye);
      w.grid.update(eye);
    };
    parts.highway = () => void w.highway.update(eye.x, eye.z, 5);
    parts.terrain = () => void w.terrain.update(eye.x, eye.z, 5);
    parts.grass = () => void w.grass.update(eye, 2);
    parts.town = () => void w.town.update(eye, 3);
    parts.forest = () => void w.forest.update(eye, 5);
    drive.auto = true;
    const total: number[] = [];
    for (let i = 0; i < num('bench', 1500); i++) {
      const f = roadFrame(drive.distance);
      eye = f.position.setY(f.position.y + 2.4);
      ahead = f.forward;
      let sum = 0;
      for (const k in parts) {
        const a = performance.now();
        parts[k]();
        const d = performance.now() - a;
        (stat[k] ??= []).push(d);
        sum += d;
      }
      total.push(sum);
    }
    stat.total = total;
    for (const k in stat) {
      const l = stat[k].slice().sort((a, b) => a - b);
      console.log(k.padEnd(8), 'mean', (l.reduce((a, b) => a + b, 0) / l.length).toFixed(2), 'p95', l[Math.floor(l.length * 0.95)].toFixed(2), 'p99', l[Math.floor(l.length * 0.99)].toFixed(2), 'max', l[l.length - 1].toFixed(1));
    }
    console.log('travelled', Math.round(drive.distance - num('at', 0)));
    document.title = 'ready';
    return;
  }
  t = performance.now();
  for (let i = 0; i < num('frames', 2); i++) {
    view.renderer.info.reset();
    drive.step(keys, 1 / 120);
    view.draw(drive, i ? 0.033 : 0, { mode, look, shot, intro: num('intro', 1), aside: q.has('aside'), empty: q.has('empty') });
  }
  const { calls, triangles } = view.renderer.info.render;
  console.log('frames', Math.round(performance.now() - t) + 'ms', 'calls', calls, 'triangles', triangles);
  document.title = 'ready';
  Object.assign(window, { view, drive });
}

(q.has('stage') ? stage : async () => {
  const course = (q.get('course') ?? 'lake') as CourseKey,
    moment = {
      season: q.get('season') ?? 'summer',
      time: q.get('time') ?? 'day',
      weather: q.get('weather') ?? 'clear',
    } as Moment,
    quality = { ...QUALITY[(q.get('q') ?? 'high') as Tier] };
  if (q.has('samples')) quality.samples = num('samples', 0);
  const log = (label: string, t: number) => console.log(label, Math.round(performance.now() - t) + 'ms');
  let t = performance.now();
  const pack = await loadPack(asset(`world/${course}/base.bin`));
  selectRoute(course, pack);
  log('pack+route', t);
  const renderer = new WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
  document.body.append(renderer.domElement);
  const w = innerWidth,
    h = innerHeight;
  renderer.setPixelRatio(1);
  renderer.setSize(w, h, false);
  const scene = new Scene(),
    camera = new PerspectiveCamera(num('fov', 58), w / h, 0.12, 30000),
    at = num('at', 0),
    { position, forward, right } = roadFrame(at),
    yaw = (num('yaw', 0) * Math.PI) / 180,
    back = num('back', 7),
    eye = position.clone().addScaledVector(forward, -back).addScaledVector(right, num('side', 1.7));
  eye.y += num('up', 2.4);
  if (q.has('x')) eye.set(num('x', 0), num('y', 200), num('z', 0));
  const dir = forward.clone().applyAxisAngle(new Vector3(0, 1, 0), -yaw);
  dir.y += Math.tan((num('pitch', -3) * Math.PI) / 180);
  camera.position.copy(eye);
  camera.lookAt(eye.clone().add(dir));
  camera.updateMatrixWorld();
  t = performance.now();
  const sky = new SkyDome(renderer, scene, asset('sky/'));
  await sky.set(moment, [0.075, 0.085, 0.05]);
  log('sky', t);
  const cascades = new Cascades(scene, renderer, quality.cascades, quality.shadowMap);
  cascades.set(sky.light.color, sky.light.intensity);
  t = performance.now();
  const world = new World(scene, renderer, pack, mapRoute!, quality);
  await world.build(moment);
  world.settle(eye);
  t = performance.now();
  world.light(sky);
  log('light', t);
  world.water.resize(w, h);
  log('world', t);
  shared.uWeather.value.set(0, 0, 1, quality.treeMesh);
  const post = new Pipeline(renderer, quality);
  post.resize(w, h);
  t = performance.now();
  renderer.info.autoReset = false;
  const sunScreen = new Vector3().copy(shared.uSun.value).multiplyScalar(1000).add(eye).project(camera);
  for (let i = 0; i < 2; i++) {
    renderer.info.reset();
    shared.uTime.value = 10 + i * 0.05;
    world.update(eye, 50);
    cascades.refresh();
    cascades.update(position, forward, shared.uSun.value);
    world.reflect(camera);
    post.render(scene, camera, {
      exposure: sky.exposure * num('ev', 1),
      shutter: 0,
      time: shared.uTime.value,
      tint: new Vector3(1, 1, 1),
      contrast: num('contrast', 1.12),
      saturation: num('sat', 1.18),
      vignette: 0.35,
      rays: { x: sunScreen.x * 0.5 + 0.5, y: sunScreen.y * 0.5 + 0.5, strength: 0, color: new Vector3() },
    });
  }
  const info = renderer.info.render;
  log('2 frames', t);
  console.log('calls', info.calls, 'triangles', info.triangles, 'exposure', sky.exposure.toFixed(3), 'size', renderer.getSize(new Vector2()).toArray().join('x'));
  document.title = 'ready';
  (window as never as Record<string, unknown>).dev = { scene, camera, renderer, world, post, sky };
})().catch((e) => {
  console.error(e.stack ?? e);
  document.title = 'failed';
});
