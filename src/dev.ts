/** Bare viewer for checking the world: dev.html?course=lake&at=1200&season=autumn&time=sunset&yaw=20 */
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
  let t = performance.now();
  await view.configure(trip, (q.get('q') ?? 'medium') as Tier, num('at', 0), (s) => console.log('progress', s.toFixed(2), Math.round(performance.now() - t)));
  const drive = new Drive(trip.model, 'normal');
  drive.moveTo(num('at', 0));
  drive.speed = num('speed', 0) / 3.6;
  const keys = { up: q.has('up_'), down: q.has('down'), left: q.has('left'), right: q.has('right') };
  for (let i = 0; i < num('t', 0) * 120; i++) drive.step(keys, 1 / 120);
  const look = (num('look', 0) * Math.PI) / 180,
    mode = (q.get('mode') ?? 'chase') as 'chase';
  t = performance.now();
  for (let i = 0; i < num('frames', 2); i++) {
    view.renderer.info.reset();
    drive.step(keys, 1 / 120);
    view.draw(drive, i ? 0.033 : 0, { mode, look, intro: num('intro', 1), aside: q.has('aside') });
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
