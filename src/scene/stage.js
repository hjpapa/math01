import {
  CanvasTexture,
  DirectionalLight,
  FogExp2,
  HemisphereLight,
  MathUtils,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  SpotLight,
  WebGLRenderer,
} from 'three';
import { CARS } from '../game/drive.js';
import { courseKey, mapRoute, roadFrame, routeLength, selectRoute, sightAt } from '../game/route.js';
import { DEFAULT_TRIP, PAINTS } from '../game/trip.js';
import { UP } from '../lib/consts.js';
import { disposeTree } from '../lib/geometry.js';
import { buildLoopRoad } from '../loop/highway.js';
import {
  buildLakeWalk,
  buildLoopLake,
  buildLoopLandmarks,
  buildLoopNature,
  buildLoopTown,
} from '../loop/scenery.js';
import { buildMapScenery } from './landmarks.js';
import { buildRoad } from './road.js';
import { applyLight, createSky } from './sky.js';
import { createPlayerCar } from '../vehicles/player-car.js';
import { createTrafficView } from '../vehicles/traffic-models.js';

const { damp, lerp, smoothstep } = MathUtils;

export function carShadow() {
  const i = document.createElement('canvas').getContext('2d');
  i.canvas.width = i.canvas.height = 128;
  const e = i.createRadialGradient(64, 64, 10, 64, 64, 64);
  (e.addColorStop(0, '#030306ff'),
    e.addColorStop(0.65, '#010102fa'),
    e.addColorStop(1, '#01010300'),
    (i.fillStyle = e),
    i.fillRect(0, 0, 128, 128));
  const t = new Mesh(
    new PlaneGeometry(3.7, 7.4),
    new MeshBasicMaterial({
      map: new CanvasTexture(i.canvas),
      transparent: true,
      depthWrite: false,
    }),
  );
  return ((t.rotation.x = -Math.PI / 2), t.position.set(0.1, 0.02, 0.19), t);
}

export function createStage(
  i,
  e = {
    ...DEFAULT_TRIP,
    course: courseKey,
  },
) {
  const t = document.createElement('canvas').getContext('webgl2');
  if (!t) throw new Error('WebGL 2 unavailable');
  const n = t.getExtension('WEBGL_debug_renderer_info'),
    r = n && /swiftshader|llvmpipe/i.test(t.getParameter(n.UNMASKED_RENDERER_WEBGL));
  t.getExtension('WEBGL_lose_context')?.loseContext();
  const a = matchMedia('(pointer:coarse)').matches,
    o = new WebGLRenderer({
      antialias: !r && !a,
      powerPreference: 'high-performance',
    });
  o.shadowMap.type = PCFShadowMap;
  const s = new Scene(),
    f = new PerspectiveCamera(54, 1, 0.08, 5200);
  s.fog = new FogExp2(8480377, 0.00128);
  const c = new HemisphereLight(16772590, 13218507, 1.5),
    u = new DirectionalLight(16764040, 2.5);
  ((u.castShadow = true),
    Object.assign(u.shadow.camera, {
      left: -28,
      right: 28,
      bottom: -28,
      top: 28,
      near: 1,
      far: 165,
    }),
    u.shadow.camera.updateProjectionMatrix(),
    u.shadow.mapSize.set(1024, 1024),
    (u.shadow.normalBias = 0.045),
    (u.shadow.bias = -3e-4),
    s.add(c, u, u.target));
  const l = new SpotLight(16774358, 0, 60, 0.59, 0.76, 1.16);
  s.add(l, l.target);
  let h = 1187;
  const p = () => MathUtils.seededRandom(h++),
    v = createSky(s, p),
    g = createTrafficView(s);
  let d, m, w, P, b;
  function x(O) {
    const Z = buildLoopTown(O);
    return (E) => Z(b.time);
  }
  function y(O) {
    if (!d || O.course !== b.course || !!O.classic != !!b.classic) {
      const E = !!mapRoute,
        q = courseKey,
        K = new Scene();
      (selectRoute(O.course, !O.classic), (h = 4107));
      try {
        const n1 = mapRoute ? buildRoad(K, mapRoute) : buildLoopRoad(K);
        let Q;
        if (mapRoute) {
          const p1 = buildMapScenery(K, mapRoute, v.water, p);
          Q = (g1) => p1(b.time, g1, X);
        } else
          (buildLoopNature(K, p),
            (Q =
              courseKey === 'west'
                ? x(K)
                : courseKey === 'lake'
                  ? buildLoopLake(K)
                  : buildLoopLandmarks(K, courseKey)),
            courseKey === 'lake' && buildLakeWalk(K));
        ((v.backdrop.visible = !mapRoute), d && disposeTree(d), s.add(K), (d = K), (m = Q), (w = n1));
      } catch (n1) {
        throw (disposeTree(K), selectRoute(q, E), n1);
      }
    }
    const Z = PAINTS[O.paint].hex;
    if (!P || O.model !== b.model) {
      const E = createPlayerCar(O.model, Z);
      (E.group.traverse((q) => {
        q instanceof Mesh && !q.material.transparent && (q.castShadow = true);
      }),
        E.group.add(carShadow()),
        P && disposeTree(P.group),
        (P = E),
        s.add(E.group));
    } else P.setColor(Z);
    b = {
      ...O,
    };
  }
  (y(e), i.replaceChildren(o.domElement));
  let X = true,
    k = false;
  function S(O) {
    X = O;
    const Z = i.clientWidth,
      E = i.clientHeight;
    if (!Z || !E) return;
    ((f.aspect = Z / E), (o.shadowMap.enabled = O && !r));
    let q = O ? 275e4 : 84e4;
    (a && (q = O ? 125e4 : 55e4),
      r && ((q = O ? 82e4 : 36e4), k && (q = O ? 29e4 : 158e3)),
      o.setPixelRatio(Math.min(devicePixelRatio, Math.sqrt(q / (Z * E)))),
      o.setSize(Z, E, false),
      f.updateProjectionMatrix());
  }
  let T = 0,
    H = 0,
    z = 0,
    N = 0;
  function j(O, Z, E, q = 1, K = false, n1 = 0, Q = false) {
    (r && (k ? O.speed === 0 : Math.abs(O.speed) > 1) && ((k = !k), S(X)), (T += Z));
    const { position: p1, forward: g1, right: z1 } = roadFrame(O.distance);
    p1.addScaledVector(z1, O.offset);
    const q1 = g1.clone().applyAxisAngle(UP, -O.yaw);
    (P.group.position.copy(p1),
      (P.group.position.y += 0.008),
      P.group.quaternion.setFromRotationMatrix(new Matrix4().lookAt(p1, p1.clone().add(q1), UP)),
      P.update(O.speed, O.steer, O.braking, Z));
    const { lift: a1, hood: f1 } = CARS[b.model],
      S1 = Math.abs(O.speed) / 50,
      k1 = 1 - smoothstep(f.aspect, 0.5, 1.05),
      M1 = (1 - smoothstep(E, 0, 1)) * (1 - k1 * 0.85);
    (Z === 0 && ((H = O.offset), (N = 0)), (H = damp(H, O.offset, 8, Z)), (N = damp(N, O.yaw, 5, Z)));
    const j1 = 7.12 + 0.4 * S1 + Math.max(0, 1.22 - f.aspect) * 2,
      ne = g1.clone().applyAxisAngle(UP, -M1 * q * 0.75 - N * 0.6);
    f.position
      .copy(p1)
      .addScaledVector(ne, -j1)
      .addScaledVector(z1, H - O.offset);
    const L = f.position.clone().sub(p1).dot(z1) + O.offset,
      l1 = mapRoute?.at(O.distance),
      c1 = l1 ? l1.half - 0.52 : 5.1,
      s1 = l1 && (l1.tunnel > 0 || l1.style === 'arterial') ? l1.median + 0.36 : -c1;
    (f.position.addScaledVector(z1, MathUtils.clamp(L, s1, c1) - L),
      (f.position.y += a1 + lerp(2.46 + k1 * 0.74, 1.55, M1)));
    const o1 = p1
      .clone()
      .addScaledVector(g1, (1 - M1) * 6)
      .addScaledVector(z1, Math.min(1, Math.abs(N) * 3) * Math.sign(N));
    if (
      ((o1.y += a1 * 0.68 + lerp(0.81 - k1 * 0.56, 0.94, M1)),
      f.lookAt(o1),
      (f.fov = lerp(53 + S1 * 10, 40, M1) + k1 * 16),
      K)
    ) {
      (f.position.copy(p1).addScaledVector(q1, 0.92), (f.position.y += f1));
      const $ = f.position.clone().addScaledVector(g1.clone().applyAxisAngle(UP, -N * 0.85), 12);
      (($.y -= 0.96), f.lookAt($), (f.fov = 64 + S1 * 9 + k1 * 18));
    }
    ((z = Z ? damp(z, n1, 12, Z) : 0),
      f.rotateOnWorldAxis(UP, z),
      !K && M1 && f.aspect >= 1.2
        ? f.setViewOffset(f.aspect, 1, -0.201 * f.aspect * M1, -0.091 * M1, f.aspect, 1)
        : f.view?.enabled && f.clearViewOffset());
    const b1 = Q ? sightAt(mapRoute, O.distance) : undefined;
    if (b1) {
      (f.view?.enabled && f.clearViewOffset(),
        f.position.copy(b1.camera ?? p1),
        b1.camera || (f.position.y += 5.3));
      const $ = b1.point.distanceTo(f.position);
      f.lookAt(b1.point);
      const h1 = Math.max(1, 1.32 / f.aspect);
      f.fov = MathUtils.clamp((2 * Math.atan((0.613 * b1.width * h1) / $) * 180) / Math.PI, 23, 82);
    }
    f.updateProjectionMatrix();
    const d1 = MathUtils.euclideanModulo(O.distance, routeLength),
      w1 = l1
        ? l1.tunnel
        : courseKey === 'river' || courseKey === 'west'
          ? 0
          : Math.min(smoothstep(d1, 3668, 3682), 1 - smoothstep(d1, 4238, 4252)),
      O1 = Math.cos((d1 * Math.PI) / 6),
      { time: Z1, weather: F } = b;
    (u.target.position.copy(p1),
      applyLight(s, u, c, Z1, F, w1, O1),
      l.position.copy(p1).addScaledVector(q1, 2.35),
      (l.position.y += 0.92),
      l.target.position.copy(p1).addScaledVector(q1, 18),
      (l.intensity = Math.max(29 * w1, Z1 === 'night' ? 82 : F !== 'clear' ? 39 : 0)));
    const M = F === 'rain' ? 1 - w1 : 0,
      J = F === 'snow' ? 1 - w1 : 0;
    (w.asphalt.color.setRGB(1 - 0.28 * M + 0.33 * J, 1 - 0.25 * M + 0.46 * J, 1 - 0.14 * M + 0.65 * J),
      w.asphalt.specular.setScalar(0.006 + 0.36 * M),
      (w.asphalt.shininess = 24 + M * 45),
      (w.lampPools.opacity =
        Z1 === 'night' ? (M ? 0.34 : 0.25) : Z1 === 'sunset' ? 0.075 : Z1 === 'morning' ? 0.035 : 0),
      (w.lampPools.visible = w.lampPools.opacity > 0),
      v(f, T, Z1, F, w1),
      m(T),
      g(O, Z1, F),
      o.render(s, f));
  }
  return {
    resize: S,
    draw: j,
    configure: y,
  };
}
