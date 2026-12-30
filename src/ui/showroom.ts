import { CircleGeometry, Matrix4, Mesh, MeshStandardMaterial, PerspectiveCamera, Scene, Vector3, WebGLRenderer } from 'three';
import { Pipeline } from '../engine/post';
import { QUALITY } from '../engine/quality';
import { Cascades } from '../engine/shadows';
import { shade, shared } from '../engine/shading';
import { SkyDome } from '../engine/sky';
import { Drive } from '../game/drive';
import { PAINTS, type Trip } from '../game/trip';
import { Fleet } from '../vehicles/fleet';
import { Precipitation } from '../world/precipitation';

/** Small scene behind the settings: the chosen car under the chosen sky. */
export async function createShowroom(container: HTMLElement) {
  const renderer = new WebGLRenderer({ antialias: false }),
    scene = new Scene(),
    camera = new PerspectiveCamera(27, 1, 0.1, 5200),
    sky = new SkyDome(renderer, scene, new URL('sky/', document.baseURI).href),
    quality = { ...QUALITY.medium, occlusion: true, motion: false, bloom: true, samples: 4 },
    cascades = new Cascades(scene, renderer, 1, 1024),
    post = new Pipeline(renderer, quality),
    fleet = new Fleet(scene, 0.62),
    falling = new Precipitation(scene, 700),
    floor = new Mesh(new CircleGeometry(4000, 64).rotateX(-Math.PI / 2), shade(new MeshStandardMaterial({ color: 0x5d6063, roughness: 0.82 }), { porous: 0.9 })),
    pose = new Matrix4(),
    fake = Object.assign(Object.create(Drive.prototype) as Drive, {
      speed: 0, distance: 0, steer: -0.55, braking: false, signal: 0, pitch: 0, roll: 0,
    });
  floor.receiveShadow = true;
  scene.add(floor);
  container.replaceChildren(renderer.domElement);
  const canvas = renderer.domElement;

  let angle = 0.72,
    pointer: number | undefined,
    grip = 0,
    trip: Trip | undefined,
    lit = '',
    frame = 0,
    busy = false,
    width = 0,
    last = 0;
  const moving = () => !!trip && (trip.weather === 'rain' || trip.weather === 'snow') && matchMedia('(prefers-reduced-motion:no-preference)').matches;

  function draw(dt = 0) {
    const w = container.clientWidth,
      h = container.clientHeight;
    if (!trip || !w || !h || !lit) return;
    const ratio = Math.min(1.75, devicePixelRatio, Math.sqrt(5e5 / (w * h))),
      pw = Math.round(w * ratio),
      ph = Math.round(h * ratio);
    if (width !== pw * 10000 + ph) {
      width = pw * 10000 + ph;
      renderer.setPixelRatio(1);
      renderer.setSize(pw, ph, false);
      post.resize(pw, ph);
    }
    shared.uTime.value += dt;
    camera.aspect = w / h;
    const far = Math.max(8.4, 17.2 / camera.aspect);
    camera.position.set(Math.sin(angle) * far, 1.75, Math.cos(angle) * far);
    camera.lookAt(0, 0.62, 0);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    // The landscape keeps its own maps of shade and lamps; set them aside for this picture.
    const shade = shared.uShadeBox.value.clone(),
      lamps = shared.uLocalBox.value.clone();
    shared.uShadeBox.value.set(0, 0, 0, 0);
    shared.uLocalBox.value.set(0, 0, 0, 0);
    shared.uInside.value = 0;
    shared.uBeam.value.setScalar(0);
    fleet.drive(pose, fake, 0, trip.time !== 'day' || trip.weather !== 'clear', true);
    fleet.flush();
    falling.update(camera, dt);
    cascades.refresh();
    cascades.update(new Vector3(0, 0, 0), new Vector3(0, 0, -1), shared.uSun.value);
    post.cut();
    post.render(scene, camera, {
      exposure: sky.exposure * (trip.time === 'night' ? 1.1 : 0.78),
      shutter: 0,
      time: shared.uTime.value,
      tint: new Vector3(1.01, 1, 0.99),
      contrast: 1.26,
      saturation: 1.18,
      vignette: 0.32,
      rays: { x: 0, y: 0, strength: 0, color: new Vector3() },
    });
    shared.uShadeBox.value.copy(shade);
    shared.uLocalBox.value.copy(lamps);
  }
  function tick(now: number) {
    if (!moving()) return;
    if (now - last > 30) {
      draw(Math.min(0.06, (now - last) / 1000));
      last = now;
    }
    frame = requestAnimationFrame(tick);
  }

  canvas.onpointerdown = (e) => {
    if (pointer !== undefined) return;
    pointer = e.pointerId;
    grip = angle + e.clientX * 0.011;
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    if (e.pointerId !== pointer) return;
    angle = grip - e.clientX * 0.011;
    draw();
  };
  canvas.onpointerup = canvas.onlostpointercapture = canvas.onpointercancel = (e) => {
    if (e.pointerId === pointer) pointer = undefined;
  };
  new ResizeObserver(() => draw()).observe(container);

  return {
    async show(next: Trip) {
      trip = { ...next };
      fleet.setCar(trip.model, PAINTS[trip.paint].hex);
      const key = [trip.season, trip.time, trip.weather].join();
      if (key !== lit && !busy) {
        busy = true;
        try {
          for (let k = key; k !== lit;) {
            const { time, weather } = trip;
            await sky.set(trip, [0.08, 0.08, 0.075]);
            if (!trip) return;
            lit = k;
            k = [trip.season, trip.time, trip.weather].join();
            cascades.set(sky.light.color, sky.light.intensity);
            shared.uWeather.value.set(weather === 'rain' ? 1 : 0, weather === 'snow' ? 0.85 : 0, 1, 0);
            shared.uLamp.value.setScalar(0);
            fleet.setLight(time === 'night', sky.exposure);
            falling.set(weather === 'rain' || weather === 'snow' ? weather : undefined);
          }
        } finally {
          busy = false;
        }
      }
      cancelAnimationFrame(frame);
      draw();
      frame = requestAnimationFrame(tick);
    },
    stop() {
      cancelAnimationFrame(frame);
      trip = undefined;
      lit = '';
    },
  };
}
