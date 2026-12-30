import {
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  CircleGeometry,
  Color,
  ConeGeometry,
  DoubleSide,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Group,
  IcosahedronGeometry,
  InstancedMesh,
  LOD,
  MathUtils,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  Object3D,
  PlaneGeometry,
  SRGBColorSpace,
  ShaderMaterial,
  Shape,
  UniformsLib,
  UniformsUtils,
  Vector3,
} from 'three';
import { CROSSINGS, LOOP, courseKey, roadFrame } from '../game/route.js';
import { SIDES, UP } from '../lib/consts.js';
import {
  Block,
  buildCivic,
  buildFactory,
  buildShop,
  buildTower,
  facadeMaterial,
  roadsideFrame,
} from '../scene/buildings.js';
import { createPlants, groundTexture } from '../scene/foliage.js';
import {
  BLOSSOM,
  GRANITE,
  GRANITE_LIGHT,
  IRON,
  NAVY,
  ORANGE,
  PropKit,
  SHELL,
  TIMBER,
  TIMBER_BLUE,
  WARM,
  WINDOW,
  bannerSign,
  blossomMaterial,
  buildPagoda,
  createBlocks,
  createDam,
  createSteam,
  raise,
  roadside,
  sideFrame,
} from '../scene/props.js';

const { lerp, smoothstep } = MathUtils;
const { PI, cos, sin } = Math;

export function buildLoopTown(i) {
  const e = facadeMaterial(),
    t = new Map();
  function n(o) {
    const s = Math.floor(o / 240) * 240;
    return (t.has(s) || t.set(s, new Block(s + 120)), t.get(s));
  }
  (buildCivic(n(65), 65, true), buildCivic(n(2200), 2200, false));
  let r = 0;
  for (const o of SIDES) {
    for (const [s, f] of [
      [o === 1 ? 35 : 120, 333],
      [435, 1148],
      [2805, 3050],
    ])
      for (let c = s; c <= f; c += 23) {
        if (c > 485 && c < 1120 && r % 8 === 0) {
          r++;
          continue;
        }
        buildShop(n(c), roadsideFrame(c, o * 20.85, (-o * Math.PI) / 2), r++);
      }
    for (const [s, f] of [
      [1245, 1990],
      [o < 0 ? 2175 : 2400, 2670],
      [3110, 3440],
      [5410, 5940],
    ])
      for (let c = s; c <= f; c += 64) {
        const u = c > 3e3 && c < 3460;
        (buildTower(
          n(c),
          roadsideFrame(c, o * (32 + (r % 4) * 2.15), -o * (r % 3 === 0 ? 1.06 : 0.52)),
          r,
          r % 3 !== 0,
          u,
        ),
          r++);
      }
    for (const [s, f] of [
      [3585, 4330],
      [4620, 5220],
    ])
      for (let c = s; c < f; c += 74)
        (c > 4400 && r++ % 4 !== 0) || buildFactory(n(c), roadsideFrame(c, o * 30, (-o * Math.PI) / 2), r++);
    for (let s = 115; s < 2980; s += 138)
      [380, 1190, 2050, 2750].some((f) => Math.abs(f - s) < 38) ||
        buildTower(n(s), roadsideFrame(s, o * 61, 0.35), r++, true);
  }
  for (const o of t.values()) o.mount(i, e, 1050);
  let a;
  return (o, s) => {
    o !== a &&
      ((a = o),
      (e.emissiveIntensity = {
        day: 0.038,
        morning: 0.18,
        sunset: 0.46,
        night: 0.96,
      }[o]));
  };
}

export const STAND_AT = 5481;

export function orchardGround(i, e) {
  const t = (1 - MathUtils.smoothstep(Math.abs(i - STAND_AT), 6, 11)) * (1 - MathUtils.smoothstep(e, 17, 25));
  return -0.12 + Math.max(0, e - 7) * 0.23 * (1 - t);
}

export function appleBanner() {
  const i = document.createElement('canvas').getContext('2d');
  ((i.canvas.width = 768),
    (i.canvas.height = 180),
    (i.fillStyle = '#c92524'),
    i.fillRect(0, 0, 768, 180),
    (i.strokeStyle = i.fillStyle = '#fff8e4'),
    (i.lineWidth = 5),
    i.strokeRect(9, 9, 750, 162));
  for (const t of [75, 113])
    (i.beginPath(), i.ellipse(t, 103, 37, 46, t < 90 ? -0.4 : 0.4, 0, Math.PI * 2), i.fill());
  ((i.font = '900 126px "Pretendard Variable","Noto Sans CJK KR",sans-serif'),
    (i.textAlign = 'center'),
    i.fillText('충주 사과', 447, 136, 530),
    (i.fillStyle = '#bad961'),
    i.beginPath(),
    i.ellipse(110, 41, 24, 10, -0.55, 0, Math.PI * 2),
    i.fill());
  const e = new CanvasTexture(i.canvas);
  return (
    (e.colorSpace = SRGBColorSpace),
    new Mesh(
      new PlaneGeometry(5.5, 1.29),
      new MeshBasicMaterial({
        map: e,
      }),
    )
  );
}

export function buildOrchard(i) {
  const e = new LOD();
  e.position.copy(roadFrame(5575).position);
  const t = new Group();
  (e.addLevel(t, 0), e.addLevel(new Group(), 580, 0.1), i.add(e));
  const n = new Object3D(),
    r = new Object3D(),
    a = [],
    o = [],
    s = [];
  function f(b, x, y = 0) {
    const { position: X, forward: k, right: S } = roadFrame(b);
    (n.position.copy(X).sub(e.position).addScaledVector(S, x),
      (n.position.y += orchardGround(b, x)),
      n.quaternion.setFromRotationMatrix(new Matrix4().lookAt(X, X.clone().add(k.setY(0)), UP)),
      n.rotateY(y),
      n.updateMatrix());
  }
  function c(b, x, y, X, k, S, T, H, z = 0) {
    (r.position.set(x, y, X),
      r.scale.set(k, S, T),
      (r.rotation.x = z),
      r.updateMatrix(),
      b.push({
        matrix: n.matrix.clone().multiply(r.matrix),
        color: H,
      }));
  }
  let u = 305;
  const l = () => MathUtils.seededRandom(u++),
    h = (b, x, y, X) => c(o, b, x, y, X, X * 0.95, X, l() < 0.66 ? 16724765 : 15471896);
  for (let b = 0; b < 4; b++) {
    const x = 10 + b * 5.3;
    for (let y = 5437 + b * 2; y < 5720; y += 5.8) {
      if (b < 2 && y > STAND_AT - 19 && y < STAND_AT + 8) continue;
      f(y, x, l() * 0.5);
      const X = 1.94 + l() * 0.48;
      c(a, 0, 0.85, 0, 0.28, 2.55, 0.26, 4859673);
      for (let k = 0; k < 4; k++) {
        const S = k * 1.57 + 0.41,
          T = 0.94 * Math.cos(S),
          H = 0.94 * Math.sin(S);
        if ((c(s, T, X, H, 1.22, 1 + l() * 0.3, 1.2, l() > 0.5 ? 5401141 : 4087081), b < 2))
          for (let z = 0; z < 3; z++) {
            const N = S + (z - 1) * 0.92;
            h(T + Math.cos(N) * 1.07, X - 0.55 + l() * 0.78, H + Math.sin(N) * 1.07, 0.125);
          }
      }
      c(s, 0, X + 0.87, 0, 1.37, 1.04, 1.53, 7176252);
    }
  }
  f(STAND_AT, 12.5, -0.64);
  const p = 16771256,
    v = 13248543;
  (c(a, 0, -0.1, 0, 6, 1.2, 4.6, 7561553),
    c(a, 0, 1.96, -0.61, 5.5, 3.16, 2.7, 8145204),
    c(a, 0, 2, 0.78, 4.93, 2.35, 0.18, 2627597),
    c(a, 0, 3.68, 0, 6, 0.25, 4.5, v),
    c(a, 0, 4.33, 1.91, 5.63, 1.4, 0.15, p));
  const g = appleBanner();
  (g.position.set(0, 4.33, 2), g.applyMatrix4(n.matrix), t.add(g));
  for (const b of [-2.53, 2.53]) c(a, b, 1.8, 2, 0.13, 3.25, 0.13, p);
  for (let b = 0; b < 13; b++) {
    const x = b % 2 ? p : v;
    (c(a, (b - 6) * 0.46, 3.39, 1.78, 0.46, 0.14, 2.35, x, 0.31),
      c(a, (b - 6) * 0.46, 2.91, 2.88, 0.46, 0.3, 0.1, x));
  }
  c(a, 0, 0.95, 1.64, 4.9, 0.97, 1.16, 11954744);
  for (let b = -2; b <= 2; b++) {
    c(a, b * 0.91, 1.59, 1.69, 0.85, 0.38, 0.92, 15972706, 0.25);
    for (let x = -2; x <= 2; x++)
      for (let y = -1; y <= 1; y++) h(b * 0.91 + x * 0.155, 1.85 - 0.05 * y, 1.73 + y * 0.21, 0.093);
  }
  const d = new MeshLambertMaterial({
      flatShading: true,
    }),
    m = document.createElement('canvas').getContext('2d');
  ((m.canvas.width = m.canvas.height = 128), (m.fillStyle = '#a9a9a9'), m.fillRect(0, 0, 128, 128));
  for (let b = 0; b < 3500; b++) {
    const x = 75 + Math.round(l() * 180);
    ((m.fillStyle = 'rgb(' + [x, x, x] + ')'), m.fillRect(l() * 128, l() * 128, l() * 6, l() * 4));
  }
  const w = new CanvasTexture(m.canvas),
    P = new MeshLambertMaterial({
      map: w,
    });
  for (const [b, x] of [
    [a, new BoxGeometry()],
    [s, new IcosahedronGeometry(1, 1)],
    [o, new IcosahedronGeometry(1, 0)],
  ]) {
    const y = new InstancedMesh(x, b === s ? P : d, b.length);
    (b.forEach(({ matrix: X, color: k }, S) => {
      (y.setMatrixAt(S, X), y.setColorAt(S, new Color(k)));
    }),
      (y.castShadow = true),
      t.add(y));
  }
}

export function isTown(i) {
  return i <= 405 || (i >= 5460 && i <= 5880) || (i >= 4480 && i <= 4630) || (i >= 680 && i <= 1320);
}

export function loopGround(i, e, t) {
  const n = Math.abs(e);
  if (courseKey === 'west') return t - 0.12 + smoothstep(n, 49, 76) * (1.8 + 1.25 * sin(0.063 * i));
  if (n < 6.3) return t - 0.12;
  const r = smoothstep(n, 6.3, 12),
    a = Math.min(smoothstep(i, 1500, 1880), 1 - smoothstep(i, 2580, 2850));
  if (courseKey === 'spa' && isTown(i) && e > 0 && e <= 31) return t - 0.13;
  if (courseKey === 'river' && e > 0)
    return t - 0.17 + (n - 6.3) * (0.15 + 0.09 * sin(i * 0.04)) + r * sin(i * 0.16);
  if (e < 0) {
    if (courseKey === 'spa' && n <= 34) {
      const u = smoothstep(i, 1280, 1580) * (1 - smoothstep(i, 4170, 4460));
      return t - 0.18 + r * (u * (0.49 * (n - 7) + 3.5 * sin(i * 0.046)) - 0.17 * (n - 7));
    }
    const c = smoothstep(n, 6.3, 36);
    return t - 0.15 - c * (t + 4) + r * (a * 7 + 1.7 * sin(i * 0.11));
  }
  const o = 0.52 + 0.14 * sin(i * 0.06) + 0.24 * sin(i * 0.019) + 0.08 * cos(n * 0.3),
    s = t - 0.17 + (n - 6.3) * (o + a * 0.7) + r * (1.4 * sin(i * 0.22) + 0.5 * cos(i * 0.53 + n * 0.5));
  if (courseKey !== 'lake') return s;
  const f = smoothstep(i, 5390, 5430) * (1 - smoothstep(i, 5720, 5770));
  return lerp(s, t + orchardGround(i, n), f);
}

export function openRange() {
  return courseKey === 'west'
    ? [LOOP + 200, LOOP + 200]
    : courseKey === 'spa'
      ? [3670, 4250]
      : courseKey === 'river'
        ? [2850, 3670]
        : [2850, 4250];
}

export function buildLoopGround(i, e, t) {
  const [n, r] = openRange(),
    a = new MeshLambertMaterial({
      map: t,
      vertexColors: true,
      side: DoubleSide,
    }),
    o = [-44, -34, -27, -20, -13, -9, -6.3, -5.8, 5.8, 6.3, 8, 11, 16, 22, 31, 43, 54, 64];
  if (courseKey === 'west') {
    (o.unshift(-97, -74, -53, -48), o.splice(o.indexOf(54), 0, 48), o.push(74, 97));
    const s = new Mesh(
      new PlaneGeometry(5300, 5300),
      new MeshLambertMaterial({
        map: a.map,
        color: 5005110,
      }),
    );
    s.geometry.rotateX(-Math.PI / 2);
    const f = s.geometry.getAttribute('uv');
    for (let c = 0; c < f.count; c++) f.setXY(c, f.getX(c) * 122, f.getY(c) * 122);
    ((s.position.y = 0.5), i.add(s));
  }
  for (let s = 0; s < LOOP; s += 250) {
    const f = [],
      c = [],
      u = [],
      l = [];
    for (let v = s; v <= s + 250; v += 5) {
      const g = roadFrame(v);
      for (let d = 0; d < o.length; d++) {
        const m = o[d],
          w = g.position.clone().addScaledVector(g.right, m);
        if (
          ((w.y =
            courseKey === 'west'
              ? Math.abs(m) === 97
                ? 0.22
                : loopGround(v, m, w.y)
              : m === 64
                ? -4
                : loopGround(v, m, w.y)),
          (v > n - 80 && v <= n) || (v >= r && v < r + 80))
        ) {
          const y = Math.min(1, Math.abs(v - (v <= n ? n : r)) / 80);
          m > 6.3 && (w.y = lerp(g.position.y - (m - 6.3) * 1.3, w.y, y));
        }
        const P = f.length / 3;
        if (v > s && d > 0 && o[d] !== 5.8 && (v <= n || v > r)) {
          const y = P - o.length;
          l.push(y - 1, y, P, P, P - 1, y - 1);
        }
        const b = courseKey === 'west' && v >= 4500 && v < 5300 && Math.abs(m) > 15,
          x = new Color(
            b
              ? Math.floor(v / 70) % 2
                ? 8753979
                : 10586700
              : Math.abs(m) < 7
                ? 10327168
                : m < 0 || m > 16
                  ? 4743985
                  : 5855796,
          );
        (x.multiplyScalar(0.7 + e() * 0.5),
          f.push(w.x, w.y, w.z),
          u.push(x.r, x.g, x.b),
          c.push(m / 9, v / 10));
      }
    }
    if (!l.length) continue;
    const h = new BufferGeometry();
    (h.setAttribute('position', new Float32BufferAttribute(f, 3)),
      h.setAttribute('uv', new Float32BufferAttribute(c, 2)),
      h.setAttribute('color', new Float32BufferAttribute(u, 3)),
      h.setIndex(l),
      h.computeVertexNormals());
    const p = new Mesh(h, a);
    ((p.receiveShadow = true), i.add(p));
  }
}

export function plantLoop(i, e, t) {
  const [n, r] = openRange(),
    { material: a, geo: o, distant: s } = createPlants(e),
    f = new IcosahedronGeometry(1, 1),
    c = f.getAttribute('position');
  for (let d = 0; d < c.count; d++) {
    const m = new Vector3().fromBufferAttribute(c, d);
    (m.multiplyScalar(0.84 + 0.13 * sin(8 * m.x + 2 * m.z) * cos(m.y * 6) + 0.055 * cos(15 * m.z)),
      c.setXYZ(d, m.x, m.y, m.z));
  }
  f.computeVertexNormals();
  const u = new MeshLambertMaterial({
      color: 8746602,
      map: t,
      flatShading: true,
    }),
    l = new MeshLambertMaterial({
      color: 4275508,
    });
  o.push(f, new BoxGeometry(1, 1, 1));
  const h = [a, a, a, a, u, l],
    p = new Object3D(),
    v = courseKey === 'west',
    g = new Color();
  for (let d = 0; d < LOOP; d += 200) {
    let m = function (X, k, S, T, H, z, N, j, O, Z = 0) {
      (p.position.set(k, S, T),
        p.rotation.set(Z, j, 0),
        p.scale.set(H, z, N),
        p.updateMatrix(),
        y[X].push({
          matrix: p.matrix.clone(),
          tint: g
            .setHex(O)
            .multiplyScalar(0.7 + e() * 0.67)
            .clone(),
        }));
    };
    const w = roadFrame(d + 100).position,
      P = new LOD();
    P.position.copy(w);
    const b = new Group(),
      x = new Group(),
      y = o.map(() => []);
    for (let X = d; X < d + 200; X += 2.5) {
      let k = function (q) {
        const K = S.position.clone().addScaledVector(S.right, q).sub(w);
        return ((K.y = loopGround(X, q, S.position.y) - w.y), K);
      };
      if ((X >= n - 40 && X <= r + 40) || (courseKey === 'spa' && isTown(X))) continue;
      const S = roadFrame(X),
        T = courseKey === 'spa' ? X > 1320 && X < 3670 : courseKey === 'lake' && X > 1720 && X < 2810,
        H = courseKey === 'lake' && X >= 5430 && X <= 5725,
        z = v && X >= 2270 && X <= 2700,
        N = v && X >= 4500 && X <= 5300,
        j = v && CROSSINGS.some((q) => Math.abs(X - q) < 16),
        Z = e() > 0.85 ? 16768400 : X % 10 === 0 ? 13891071 : 16777215;
      if (v) {
        for (const q of [-1, 1]) {
          const K = (q < 0 && X < 110) || (X > 2100 && X < 2270) || (X > 485 && X < 1165);
          if (!j && !K && X % 20 === 5) {
            const n1 = k(8.2 * q),
              Q = 5.8 + e() * 1.75;
            (m(1, n1.x, n1.y + 0.2, n1.z, Q * 0.72, Q, Q * 0.72, X * 1.13, Z),
              m(5, n1.x, n1.y + 0.249, n1.z, 1.14, 0.052, 1.14, Math.atan2(-S.right.z, S.right.x), 16777215));
          }
          if (!j && (z || N) && X % 5 === 0) {
            const n1 = k(q * (z ? 12 + e() * 4 : 48 + e() * 4)),
              Q = 5 + e() * 5;
            if ((m(z ? 1 : 0, n1.x, n1.y - 0.2, n1.z, Q * 0.84, Q, Q * 0.84, e() * 6, Z), z)) {
              const p1 = k(q * (11 + e() * 4));
              m(2, p1.x, p1.y - 0.2, p1.z, 2.2, 1.35, 2.2, e() * 6, Z);
            }
          }
          if (N && X % 70 > 5) {
            const n1 = Math.floor(X / 70) % 2 ? 12907165 : 16764519;
            for (const Q of [12.4, 14.8, 17.2, 19.6]) {
              const p1 = k(q * Q);
              m(3, p1.x, p1.y - 0.11, p1.z, 2.55, 0.74 + e() * 0.22, 2.55, e() * PI, n1);
            }
          }
          if (X % 5 === 0) {
            const n1 = k(q * (53 + e() * 19)),
              Q = 7 + e() * 10;
            m(e() < 0.5 ? 0 : 1, n1.x, n1.y - 1, n1.z, Q, Q, Q, e() * PI, Z);
          }
        }
        continue;
      }
      const E = sin(X * 0.042) + sin(X * 0.021) < -1.3;
      for (let q = 0; q < 7; q++) {
        if (
          (q === 4 &&
            ((!T && (!E || X < 300 || X > 4300 || (X > 670 && X < 1220))) || courseKey === 'river')) ||
          (H && q !== 3) ||
          (q === 1 && e() > 0.43) ||
          (courseKey === 'river' && q !== 3 && q !== 6 && e() < 0.65)
        )
          continue;
        const K = [
            8.4 + e() * 2.5,
            11 + e() * 5,
            16 + e() * 11,
            28 + e() * 13,
            -11 - e() * 4,
            8.5 + e() * 2.8,
            7.6 + e() * 0.85,
          ][q],
          n1 = k(K);
        if (!(n1.y + w.y < 0.8))
          if (q === 0) {
            if (e() < 0.33) continue;
            const Q = 0.39 + e() * (T ? 1.9 : 1.15);
            m(4, n1.x, n1.y - 0.17, n1.z, Q * 1.38, Q, Q * 1.19, e() * PI, 16777215, e() * 0.5);
          } else if (q === 6) m(3, n1.x, n1.y - 0.25, n1.z, 2.65, 0.49 + e() * 0.54, 2.65, e() * PI, Z);
          else {
            const Q = q === 5,
              p1 = Q ? 2 : e() < (T ? 0.84 : 0.37) ? 0 : 1,
              g1 = Q ? 1.05 + e() * 1.8 : 6 + e() * 9 + (T ? 3 : 0),
              z1 = g1 * (Q ? 1.32 : p1 ? 0.88 : 1.12);
            m(p1, n1.x, n1.y - (Q ? 0.65 : 1.22), n1.z, z1, g1, z1, e() * 6, Z);
          }
      }
    }
    (y.forEach((X, k) => {
      if (!X.length) return;
      const S = new InstancedMesh(o[k], h[k], X.length);
      if (
        (X.forEach((T, H) => {
          (S.setMatrixAt(H, T.matrix), S.setColorAt(H, T.tint));
        }),
        (S.castShadow = k !== 3),
        (S.receiveShadow = k >= 4),
        b.add(S),
        s[k])
      ) {
        const T = new InstancedMesh(s[k], a, 0);
        ((T.count = S.count),
          (T.instanceMatrix = S.instanceMatrix),
          (T.instanceColor = S.instanceColor),
          x.add(T));
      }
    }),
      P.addLevel(b, 0),
      P.addLevel(x, 275, 0.07),
      P.addLevel(new Group(), v ? 585 : 710, 0.07),
      i.add(P));
  }
}

export function buildLoopHill(i, e, t) {
  const n = [],
    r = [],
    a = [],
    o = [],
    s = [
      -64, -50, -41, -33, -27, -21, -15, -11, -9, -7, -5, -3, 0, 3, 5, 7, 9, 11, 15, 21, 27, 33, 41, 50, 64,
    ],
    f = (l, h, p, v) => {
      const { position: g, right: d } = roadFrame(l);
      (g.addScaledVector(d, h), n.push(g.x, g.y + p, g.z), a.push(h / 9, (l - p) / 10));
      const m = new Color(v ? 5393218 : 3227182).multiplyScalar(0.72 + e() * 0.47);
      o.push(...m.toArray());
    },
    c = (l) =>
      Math.abs(l) < 9
        ? 2.5 + 7.65 * Math.sqrt(1 - (l / 9) ** 2)
        : Math.abs(l) === 9
          ? 1.6
          : -Math.min(50, (Math.abs(l) - 9) * 2.6);
  for (let l = 3670; l <= 4250; l += 4) {
    const h = Math.min(smoothstep(l, 3670, 3720), 1 - smoothstep(l, 4200, 4250));
    for (let p = 0; p < s.length; p++) {
      const v = s[p],
        g = lerp(c(v), 49 - 0.033 * v * v + 5 * sin(l * 0.06 + v * 0.2) + e() * 4, h),
        d = n.length / 3,
        m = d - s.length;
      (l > 3670 && p > 0 && r.push(m - 1, m, d, d, d - 1, m - 1), f(l, v, g, h < 0.32 || Math.abs(v) > 36));
    }
  }
  for (const l of [3670, 4250])
    for (const h of [-1, 1]) {
      const p = n.length / 3;
      (f(l, h * 8.9, 2.5, true), f(l, h * 8.9, -45, true), f(l, h * 25, -45, true), r.push(p, p + 1, p + 2));
    }
  const u = new BufferGeometry();
  (u.setAttribute('position', new Float32BufferAttribute(n, 3)),
    u.setAttribute('uv', new Float32BufferAttribute(a, 2)),
    u.setAttribute('color', new Float32BufferAttribute(o, 3)),
    u.setIndex(r),
    u.computeVertexNormals(),
    i.add(
      new Mesh(
        u,
        new MeshLambertMaterial({
          map: t,
          vertexColors: true,
          side: DoubleSide,
          flatShading: true,
        }),
      ),
    ));
}

export function buildIslands(i, e) {
  const t = new IcosahedronGeometry(1, 3),
    n = t.getAttribute('position');
  for (let a = 0; a < n.count; a++) {
    const o = n.getX(a),
      s = n.getZ(a),
      f = 0.81 + 0.12 * sin(8 * o + 3 * s) + 0.13 * cos(7 * s - o) + 0.05 * sin(38 * o + 12 * s);
    (n.setY(a, n.getY(a) * f), t.getAttribute('uv').setXY(a, o * 6, s * 6));
  }
  t.computeVertexNormals();
  const r = new MeshLambertMaterial({
    color: 4743236,
    map: e,
  });
  for (const [a, o, s, f, c] of [
    [250, -216, 150, 93, 61],
    [-150, 389, 270, 99, 55],
    [116, 80, 121, 69, 21],
    [-385, -115, 173, 120, 74],
    [-960, 705, 118, 234, 68],
  ]) {
    const u = new Mesh(t, r);
    (u.scale.set(s, c, f), u.rotateOnAxis(UP, a), u.position.set(a, -c * 0.26, o), i.add(u));
  }
}

export function buildLoopNature(i, e) {
  const t = groundTexture();
  (buildLoopGround(i, e, t),
    plantLoop(i, e, t),
    courseKey !== 'river' && courseKey !== 'west' && buildLoopHill(i, e, t),
    courseKey === 'lake' && (buildIslands(i, t), buildOrchard(i)));
}

export function createFerry() {
  const i = new Group(),
    { block: e, build: t } = createBlocks(i),
    n = new Shape();
  (n.moveTo(-4.7, 16),
    n.lineTo(-4.7, -8),
    n.quadraticCurveTo(-4.7, -15, 0, -19),
    n.quadraticCurveTo(4.7, -15, 4.7, -8),
    n.lineTo(4.7, 16),
    n.closePath());
  for (const [a, o, s] of [
    [-1, 2, NAVY],
    [1, 1.48, SHELL],
  ]) {
    const f = new ExtrudeGeometry(n, {
      depth: o,
      bevelEnabled: false,
      curveSegments: 6,
    });
    (f.rotateX(-Math.PI / 2).translate(0, a, 0),
      i.add(
        new Mesh(
          f,
          new MeshLambertMaterial({
            color: s,
          }),
        ),
      ));
  }
  for (let a = 0; a < 2; a++) {
    const o = 25 - a * 5,
      s = 3.82 + a * 2.85,
      f = 8.2 - a * 0.85;
    (e(SHELL, 0, s, -1, f, 2.91, o), e(WINDOW, 0, s + 0.26, -1, f + 0.21, 1.24, o + 0.11));
    for (let c = 0; c <= o; c += 2.5) e(SHELL, 0, s + 0.26, c - 1 - o / 2, f + 0.28, 1.34, 0.28);
    (e(NAVY, 0, s + 1.22, -1, f + 0.95, 0.4, o + 1.43), e(SHELL, 0, s + 1.52, -1, f + 1, 0.21, o + 1.51));
  }
  for (const a of [-4.56, 4.56]) {
    e(SHELL, a, 3.49, -2, 0.13, 0.14, 27);
    for (let o = -15; o < 12; o += 2) e(SHELL, a, 3, o, 0.14, 1, 0.14);
    (e(ORANGE, a, 5.66, -5, 0.85, 0.71, 5), e(IRON, a, 1.9, -12, 0.52, 1.38, 0.55));
  }
  (e(NAVY, 0, 9.2, -6, 2.6, 2, 3),
    e(ORANGE, 0, 10.4, -6, 2.71, 0.68, 3.11),
    e(SHELL, 0, 10.3, 4, 0.22, 4.7, 0.22),
    e(SHELL, 0, 11.2, 4, 3.1, 0.3, 0.42),
    e(ORANGE, 0, 12, 3, 0.24, 1.05, 2),
    t());
  const r = new Mesh(
    new CircleGeometry(1, 24),
    new MeshBasicMaterial({
      transparent: true,
      color: 1578794,
      opacity: 0.45,
      depthWrite: false,
    }),
  );
  return (r.geometry.rotateX(-Math.PI / 2).scale(6.2, 1, 21.2), (r.position.y = 0.14), i.add(r), i);
}

export function buildPier(i) {
  const e = roadFrame(962),
    t = new LOD();
  (t.position.set(e.position.x, 0, e.position.z), (t.rotation.y = Math.atan2(-e.right.z, e.right.x)));
  const n = new Group();
  (t.addLevel(n, 0).addLevel(new Group(), 1050), i.add(t));
  const { block: r, build: a } = createBlocks(n),
    o = e.position.y;
  (r(8550768, -18, o - 5, 0, 16, 9, 22),
    r(15458769, -18, o + 1.95, 0, 14, 5.1, 19),
    r(WINDOW, -18, o + 2.6, 0, 14.3, 2.66, 19.3));
  for (let u = 0; u < 5; u++) r(SHELL, -24.9 + 3.45 * u, o + 2.6, 0, 0.24, 2.8, 19.6);
  (r(NAVY, -18, o + 4.75, 0, 16, 0.95, 21),
    r(SHELL, -18, o + 5.4, 0, 16.2, 0.42, 21.2),
    r(IRON, -18, o + 7.5, 8.5, 11.9, 3.9, 2.6),
    bannerSign(n, '충주나루', 'CHUNGJU NARU', -18, o + 7.5, 9.92, 11.8));
  for (let u = 0; u <= 6; u++) {
    const l = 9.42 - u * 3.14;
    (r(SHELL, -18, o + 2.56, l, 14.6, 3.05, 0.22), r(16037751, -18, o + 3.69, l - 0.72, 14.45, 0.09, 1.16));
  }
  for (const u of [-23.1, -19.7, -16.25, -12.8])
    (r(15388836, u, o + 3.75, 9.75, 2.77, 0.16, 0.13), r(SHELL, u, o + 3.11, 9.75, 3.41, 0.085, 0.12));
  (r(8479815, -18, o + 0.69, 9.54, 14.25, 0.78, 0.62),
    r(SHELL, -18, o + 1.16, 9.55, 14.46, 0.15, 0.86),
    r(SHELL, -18, o - 0.28, 10.41, 16, 0.49, 2.73),
    r(10786437, -8.46, o - 0.31, 9.84, 3.14, 0.57, 3.87));
  for (const u of [-24.7, -11.25]) r(IRON, u, o + 2.06, 10.87, 0.27, 4.65, 0.27);
  r(NAVY, -18, o + 4.57, 10.68, 16, 0.38, 1.86);
  for (let u = 0; u <= 8; u++)
    (r(9072213, -25 + u * 1.75, o + 4.14, 10.31, 0.19, 0.39, 2),
      u < 5 && r(IRON, -25.6 + u * 1.8, o + 0.52, 11.59, 0.14, 1.07, 0.14));
  (r(SHELL, -22, o + 1.1, 11.59, 7.2, 0.12, 0.13),
    r(12562591, -18, o - 4.92, 11.08, 16.1, 0.46, 0.58),
    r(9930363, -40, (o + 1.1) / 2, 0, 31, 0.54, 4.2, o - 2.1));
  for (const u of [-2, 2]) {
    r(SHELL, -40, (o + 3.4) / 2, u, 31, 0.21, 0.21, o - 2.1);
    for (let l = 0; l <= 10; l++) r(IRON, -55.5 + 3.1 * l, 2.14 + (l * (o - 2.1)) / 10, u, 0.16, 1.24, 0.16);
  }
  (r(8612692, -56, 0.69, 0, 7.4, 1.9, 50), r(NAVY, -56, 0.49, 0, 7.8, 0.67, 50.3));
  for (let u = -24; u <= 24; u += 4)
    (r(IRON, -59.8, 1.15, u, 1.2, 1.7, 0.98), r(SHELL, -52.58, 2.24, u, 0.2, 1.41, 0.2));
  for (const u of [-13.5, 13.5]) r(SHELL, -52.6, 2.9, u, 0.17, 0.17, 21);
  a();
  const s = createFerry();
  s.position.set(-66, 0, -2);
  const f = s.clone(),
    c = new Mesh(
      new PlaneGeometry(21, 53),
      new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        fog: true,
        uniforms: UniformsUtils.clone(UniformsLib.fog),
        vertexShader: `
      #include <fog_pars_vertex>
      varying vec2 p;
      void main() {
        p = uv;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,
        fragmentShader: `
      #include <fog_pars_fragment>
      varying vec2 p;
      void main() {
        float edge = abs(p.x-.5);
        float wave = edge - .44 + p.y*.27 + .014 * sin(89.*p.y);
        float fade = exp(-abs(wave)*31.)*p.y*smoothstep(0.,.23,1.-p.y);
        gl_FragColor=vec4(.95,.86,.77, .77*fade);
        #include <fog_fragment>
      }
    `,
      }),
    );
  return (
    c.geometry.rotateX(-Math.PI / 2),
    c.position.set(0, 0.17, -12),
    f.add(c),
    n.add(s, f),
    (u) => {
      const l = u * 0.055 + 0.42;
      ((s.position.y = Math.sin(u * 1.71) * 0.09),
        f.position.set(-166 + 55 * Math.cos(l), 0.1 * Math.sin(u * 1.26), 92 * Math.sin(l)),
        (f.rotation.y = Math.atan2(-55 * Math.sin(l), 92 * Math.cos(l))));
    }
  );
}

export function buildLoopLake(i) {
  const e = createDam(i),
    t = buildPier(i);
  return (n) => {
    ((e.value = n), t(n));
  };
}

export const BARK = 9457721;

export const PLANK = 13269058;

export const TEAL = 1529671;

export const RED = 12532e3;

export const lift3 = (i, e) => i.clone().addScaledVector(UP, e);

export const sideOf = (i, e) => new Vector3(i.z - e.z, 0, e.x - i.x).normalize();

export function lakeside(i, e, t = 0) {
  const { position: n, right: r } = roadFrame(i);
  return n.addScaledVector(r, -e).addScaledVector(UP, t);
}

export function localFrame(i, e) {
  const t = e.clone().setY(0).normalize(),
    n = t.clone().cross(UP);
  return (r, a, o) => lift3(i, a).addScaledVector(n, r).addScaledVector(t, o);
}

export class TimberKit {
  group = new Group();
  parts = [];
  beam(e, t, n, r, a) {
    const o = new Matrix4().lookAt(e, t, e.x === t.x && e.z === t.z ? new Vector3(0, 0, 1) : UP);
    (o.scale(new Vector3(n, r, e.distanceTo(t))).setPosition(e.clone().lerp(t, 0.5)),
      this.parts.push({
        transform: o,
        color: new Color(a),
      }));
  }
  post(e, t, n, r, a) {
    this.beam(lift3(e, t), lift3(e, n), r, r, a);
  }
  sign(e, t, n, r) {
    const a = document.createElement('canvas');
    ((a.width = 768), (a.height = 192));
    const o = a.getContext('2d');
    ((o.fillStyle = '#382219'),
      o.fillRect(0, 0, 768, 192),
      (o.strokeStyle = '#d59a4b'),
      (o.lineWidth = 6),
      o.strokeRect(10, 10, 748, 172),
      (o.textAlign = 'center'),
      (o.textBaseline = 'middle'),
      (o.font = 'bold 124px "Noto Serif CJK KR", serif'),
      (o.fillStyle = '#fff0b4'),
      o.fillText(n, 384, 106, 690));
    const s = new CanvasTexture(a);
    s.colorSpace = SRGBColorSpace;
    const f = new Mesh(
      new PlaneGeometry(r, r / 4),
      new MeshBasicMaterial({
        map: s,
      }),
    );
    (f.position.copy(e), f.lookAt(t.clone().setY(e.y)), this.group.add(f));
  }
  install(e, t, n) {
    const r = new InstancedMesh(new BoxGeometry(), new MeshLambertMaterial(), this.parts.length);
    (this.parts.forEach(({ transform: o, color: s }, f) => {
      (r.setMatrixAt(f, o), r.setColorAt(f, s));
    }),
      (r.castShadow = r.receiveShadow = true),
      this.group.add(r));
    const a = new LOD();
    (a.position.copy(t),
      this.group.position.copy(t).negate(),
      a.addLevel(this.group, 0),
      a.addLevel(new Group(), n, 0.1),
      e.add(a));
  }
}

export function boardwalk(i, e, t, n) {
  const r = sideOf(e, t),
    a = Math.ceil(e.distanceTo(t) / 3.4);
  i.beam(e, t, n, 0.35, BARK);
  for (const o of SIDES) {
    const s = e.clone().addScaledVector(r, (n / 2 - 0.1) * o),
      f = t.clone().addScaledVector(r, (n / 2 - 0.1) * o);
    for (const c of [0.58, 1.28]) i.beam(lift3(s, c), lift3(f, c), 0.12, 0.12, PLANK);
    for (let c = 0; c <= a; c++) i.post(s.clone().lerp(f, c / a), -0.4, 1.34, 0.16, BARK);
  }
}

export function hipRoof(i, e) {
  const t = [],
    n = [],
    r = [],
    a = (f, c, u) => {
      const l = 5.7 + 3.2 * u * u + 0.96 * (c * (1 - u)) ** 4,
        h = 6.4 * c * (1 - u),
        p = 6.4 * (1 - u);
      return [e(h, l, p), e(p, l, -h), e(-h, l, -p), e(-p, l, h)][f];
    };
  for (let f = 0; f < 4; f++)
    for (let c = 0; c < 36; c++) {
      const u = c / 18 - 1,
        l = (c + 1) / 18 - 1,
        h = a(f, u, 0),
        p = a(f, l, 0);
      (i.beam(h, p, 0.23, 0.26, 3619144),
        i.beam(lift3(h, -0.23), lift3(p, -0.23), 0.18, 0.17, TEAL),
        c % 2 === 0 && i.beam(lift3(h, -0.29), lift3(a(f, u, 0.34), -0.59), 0.19, 0.19, PLANK));
      for (let v = 0; v < 7; v++) {
        const g = v / 7,
          d = (v + 1) / 7,
          m = t.length / 3,
          w = new Color(c % 2 ? 4344154 : 3224641);
        for (const P of [a(f, u, g), a(f, l, g), a(f, l, d), a(f, u, d)])
          (t.push(...P.toArray()), n.push(...w.toArray()));
        (r.push(m, m + 1, m + 2),
          d < 1 && r.push(m, m + 2, m + 3),
          c === 0 && i.beam(lift3(a(f, u, g), 0.1), lift3(a(f, u, d), 0.1), 0.33, 0.35, 6053996));
      }
    }
  const o = new BufferGeometry();
  (o.setAttribute('position', new Float32BufferAttribute(t, 3)),
    o.setAttribute('color', new Float32BufferAttribute(n, 3)),
    o.setIndex(r),
    o.computeVertexNormals());
  const s = new Mesh(
    o,
    new MeshLambertMaterial({
      vertexColors: true,
      side: DoubleSide,
    }),
  );
  ((s.castShadow = true),
    i.group.add(s),
    i.post(e(0, 0, 0), 8.65, 9.65, 0.46, 4539986),
    i.post(e(0, 0, 0), 9.65, 9.93, 0.29, 16763756));
}

export function buildPavilion(i) {
  const e = new TimberKit(),
    t = lakeside(4550, 14.6, 0.75),
    n = localFrame(t, roadFrame(4550).forward);
  e.beam(n(0, -0.22, -7), n(0, -0.22, 7), 14, 0.55, BARK);
  for (const r of SIDES) {
    for (const s of [-5.8, 0, 5.8])
      (e.post(n(s, 0, 5.8 * r), -19, -0.3, 0.52, 6639947),
        e.beam(n(s, -4, 5.8 * r), n(s, -0.4, 2.6 * r), 0.28, 0.35, BARK));
    for (const s of [-4.35, 0, 4.35]) {
      const f = n(s, 0, r * 4.35);
      (e.post(f, 0, 0.46, 0.86, 13878445),
        e.post(f, 0.46, 4.64, 0.52, RED),
        e.post(f, 4.22, 4.69, 0.77, TEAL),
        e.post(f, 4.36, 4.49, 0.83, 16498006));
    }
    for (const [s, f, c] of [
      [4.72, 0.45, TEAL],
      [5, 0.16, 16363077],
      [5.25, 0.39, RED],
    ]) {
      const u = 5 + (s - 4.72);
      (e.beam(n(-u, s, r * 4.4), n(u, s, r * 4.4), 0.48, f, c),
        e.beam(n(r * 4.4, s, -u), n(r * 4.4, s, u), 0.48, f, c));
    }
    for (let s = -6; s <= 4; s += 2)
      (e.post(n(s, 0, r * 6.7), 0, 1.22, 0.21, BARK), e.post(n(r * 6.7, 0, s), 0, 1.22, 0.21, BARK));
    for (const s of [0.5, 1.05])
      (e.beam(n(-6.7, s, r * 6.7), n(4.3, s, r * 6.7), 0.14, 0.15, PLANK),
        e.beam(n(r * 6.7, s, -6.7), n(r * 6.7, s, 6.7), 0.14, 0.15, PLANK));
    const a = r * 2.5;
    for (const s of [-0.95, 0.95]) e.post(n(2.6, 0, a + s), 0, 0.59, 0.29, BARK);
    e.beam(n(2.6, 0.63, a - 1.4), n(2.6, 0.63, a + 1.4), 0.64, 0.14, PLANK);
    const o = n(2.24 * r, 0, -4.4);
    (e.post(o, 3.08, 4.55, 0.075, 3417639),
      e.post(o, 3.21, 3.9, 0.4, 16762203),
      e.post(o, 3.12, 3.22, 0.45, 7022370),
      e.post(o, 3.9, 4.04, 0.56, 7022370),
      boardwalk(e, n(5.5, -0.1, 6.8 * r), lakeside(4550 + r * 37, 9.2, 0.4), 2.5));
  }
  (hipRoof(e, n), e.sign(n(0, 4.59, -4.68), n(0, 4.59, -7), '심항산', 3.95), e.install(i, t, 430));
}

export function buildIslet(i, e, t) {
  const n = e(0, -26, t + 66),
    r = new Mesh(
      new IcosahedronGeometry(1, 3),
      new MeshLambertMaterial({
        color: 5720645,
        flatShading: true,
      }),
    );
  (r.position.copy(n), r.scale.set(65, 32.6, 65), i.add(r));
  const a = 305,
    o = new InstancedMesh(new ConeGeometry(1, 1, 6), new MeshLambertMaterial(), a),
    s = new Object3D();
  for (let f = 0; f < a; f++) {
    const c = 63 * Math.sqrt((f + 1) / a),
      u = f * 2.39996,
      l = 7 + 4 * Math.sin(f * 23);
    (s.position.copy(n),
      (s.position.x += c * Math.cos(u)),
      (s.position.z += c * Math.sin(u)),
      (s.position.y += 32.6 * Math.sqrt(1 - (c / 65) ** 2) + l * 0.15),
      s.position.distanceTo(e(0, -1, t + 27)) < 6 && (s.position.x += 8),
      s.scale.set(3.4, l, 3.4),
      s.updateMatrix(),
      o.setMatrixAt(f, s.matrix),
      o.setColorAt(f, new Color(f % 2 === 0 ? 2308405 : 3622198)));
  }
  i.add(o);
}

export function buildSuspensionBridge(i) {
  const e = new TimberKit(),
    t = lakeside(5230, 42, 0.95),
    n = new Vector3(273, t.y, 369),
    r = n.distanceTo(t),
    a = localFrame(t, n.clone().sub(t)),
    o = 16731429,
    s = 12767446,
    f = (v) => -7.2 * v * (1 - v),
    c = (v) => 23 - 78 * v * (1 - v),
    u = 48;
  for (let v = 0; v < u; v++) {
    const g = v / u,
      d = (v + 1) / u,
      m = (w, P, b) => a(w, f(b) + P, r * b);
    (e.beam(m(0, 0, g), m(0, 0, d), 3.7, 0.46, PLANK),
      e.beam(m(-2.65, -0.32, g), m(2.65, -0.32, g), 0.27, 0.31, o));
    for (const w of SIDES) {
      const P = 2.42 * w;
      (e.beam(a(P, c(g), r * g), a(P, c(d), r * d), 0.43, 0.43, s),
        e.beam(m(P, -0.25, g), a(P, c(g), r * g), 0.16, 0.16, s),
        e.beam(m(1.8 * w, 0, g), m(1.8 * w, 1.42, g), 0.12, 0.13, o));
      for (const b of [0.45, 1.32]) e.beam(m(1.8 * w, b, g), m(1.8 * w, b, d), 0.18, 0.2, o);
    }
  }
  for (const v of [0, 1]) {
    const g = v * r,
      d = v ? 1 : -1;
    e.beam(a(-6.2, -1.1, g), a(6.2, -1.1, g), 6, 1.7, 11906728);
    for (const m of SIDES) {
      const w = 4.6 * m;
      (e.post(a(w, 0, g), -31, -1, 2.65, 11245451),
        e.beam(a(w, -0.4, g), a(2.4 * m, 23.8, g), 1.65, 1.8, o),
        e.beam(a(w, 14.8, g), a(w, 21, g), 0.31, 0.31, s),
        e.beam(a(w, 21, g), a(2.4 * m, 21, g), 0.28, 0.28, s),
        e.beam(a(2.4 * m, 23, g), a(4.5 * m, 0, g + d * 25), 0.41, 0.41, s),
        e.post(a(4.5 * m, 0, g + d * 25), -16, 0.64, 1.24, 11906728));
    }
    (e.beam(a(-3.1, 22, g), a(3.1, 22, g), 1.4, 2, o),
      e.beam(a(-3.65, 13, g), a(3.65, 13, g), 1.44, 1.22, o),
      e.beam(a(-4.45, 14.8, g), a(4.45, 14.8, g), 0.42, 0.65, 16563284),
      boardwalk(e, a(0, 0, g), a(0, 0, g + d * 29), 3.7));
  }
  const l = a(0, 0, -29),
    h = lakeside(5200, 8.5, 0.36);
  boardwalk(e, l, h, 2.9);
  const p = localFrame(h, l.clone().sub(h));
  for (const v of [-2.9, 2.9])
    (e.post(p(v, 0, 15), -16, 5.2, 0.42, BARK),
      e.post(a(v * 0.55, 0, -9), -31, 0.2, 0.52, BARK),
      e.post(a(v * 0.55, 0, -19), -21, 0.2, 0.52, BARK),
      e.post(a(v * 0.55, 0, -29), -14, 0.2, 0.52, BARK));
  (e.beam(p(-3.45, 5.64, 15), p(3.45, 5.64, 15), 0.8, 0.21, BARK),
    e.sign(p(0, 4.82, 14.75), h, '종댕이길 출렁다리', 6.4),
    buildIslet(e.group, a, r),
    e.install(i, t.clone().lerp(n, 0.5), 840));
}

export function buildLakeWalk(i) {
  (buildPavilion(i), buildSuspensionBridge(i));
}

export function buildPagodaPark(i, e) {
  const t = new PropKit(),
    n = sideFrame(87, -19, 0.24);
  (t.sphere(n(0, -5, 0), 15, 8, 23, 7441219),
    t.box(n, 0, -4.68, 0, 17, 14, 18, 5663803),
    buildPagoda(t, n, 7, 2.45));
  for (let a = 0; a < 12; a++) t.box(n, 0, 2.34 - a * 0.2, 9 + a * 0.4, 4.4, 0.42, 0.43, GRANITE);
  for (let a = 0; a < 23; a++) {
    const o = 43 + a * 5;
    t.beam(roadside(o, -19, -5), roadside(o + 5.2, -19, -5), 23, 10.2, 5465656);
    const s = roadside(o, -9, 0.28);
    (t.beam(s, roadside(o + 5.2, -9, 0.28), 2.8, 0.22, 13018759),
      t.sphere(roadside(o, -11, 0.44), 0.92, 0.96, 1.18, a % 3 ? 5009457 : 7702067),
      a % 2 === 1 && t.tree(roadside(o, -26, 0.1), 6 + (a % 4), 6649140));
  }
  for (const a of [45, 128, 147]) t.tree(roadside(a, -13, 0.2), 7, 10265167);
  const r = sideFrame(68, -13.8, 0.39);
  (t.box(r, 0, 1.98, 0, 7.35, 2.6, 0.55, 6575186),
    t.sign(r(0, 1.98, 0.29), r(0, 1.98, 1), 7.15, '중앙탑공원', 'JUNGANGTAP PARK', '#fff4d1', '#53372c'),
    t.box(r, 0, 0.44, 0, 7.74, 0.61, 1.2, GRANITE),
    t.install(i, 87, 735, e));
}

export function buildRowing(i) {
  const e = new PropKit(),
    t = sideFrame(779, -16.6, 0.26);
  (e.box(t, 0, -6, 0, 14, 13, 16, GRANITE), e.box(t, 0, 5.55, 0, 7.2, 10.1, 7.8, 3574438));
  for (let n = 0; n < 4; n++) {
    const r = 8.4 + n * 1.2;
    (e.box(t, 0, 1.1 + n * 3.2, 0, r, 0.48, 9.8, 15331579),
      e.box(t, 0, 2.69 + n * 3.2, 0, r - 0.84, 2.75, 8.47, 2050139));
    for (let a = -2; a <= 2; a++) e.box(t, (a * r) / 6, 2.69 + n * 3.2, 0, 0.16, 2.75, 8.63, 13097958);
  }
  (e.box(t, 0, 13.74, 0, 14, 0.74, 11, 15790300),
    e.sign(
      t(0, 9.7, 5.2),
      t(0, 9.7, 6),
      11,
      '탄금호 국제조정경기장',
      'TANGEUM LAKE  •  ROWING',
      '#ffffff',
      '#145989',
    ));
  for (let n = -2; n <= 2; n++)
    (e.box(t, n * 2.28, 16.45, 0, 0.13, 5.6, 0.13, GRANITE),
      e.box(
        t,
        n * 2.28 + 0.87,
        18.34,
        0,
        1.7,
        1.27,
        0.08,
        [16750159, 6740714, 16777215, 16016453, 4230847][n + 2],
      ));
  for (let n = 0; n <= 5; n++) {
    const r = -40 - n * 11;
    for (let a = 690; a < 1180; a += 8)
      e.sphere(roadside(a, r).setY(0.11), 0.36, 0.35, 0.36, a % 32 === 18 ? 16777215 : 16741682);
  }
  for (const [n, r, a] of [
    [769, -45, 16760624],
    [838, -54, 16413750],
    [943, -46, 8058623],
    [1013, -65, 16497701],
  ]) {
    const o = (s, f, c) => roadside(n + f, r + s).setY(c);
    e.beam(o(0, -7, 0.32), o(0, 7, 0.32), 1, 0.48, a);
    for (const s of [-4, -1.3, 1.3, 4]) {
      (e.sphere(o(0, s, 0.87), 0.34, 0.57, 0.34, 3301519),
        e.sphere(o(0, s, 1.57), 0.23, 0.22, 0.23, 16762789));
      for (const f of SIDES)
        (e.beam(o(0, s, 0.89), o(f * 3, s + 1, 0.2), 0.11, 0.09, 4473427),
          e.beam(o(f * 3, s + 1, 0.21), o(f * 3.75, s + 1.22, 0.12), 0.44, 0.16, a));
    }
  }
  e.install(i, 919, 720);
}

export function buildWetland(i, e) {
  const t = new PropKit(),
    n = 13081169;
  for (let r = 0; r < 68; r++) {
    const a = 3740 + r * 6,
      o = (c, u, l = 0) => roadside(c, -16 - 3 * Math.sin(c * 0.052) + l).setY(u),
      s = o(a, 3.74),
      f = o(a + 6, 3.74);
    t.beam(s, f, 3.76, 0.41, 10646601);
    for (const c of SIDES) {
      const u = o(a, 4.87, c * 1.7);
      (t.beam(o(a, 0.1, c * 1.7), u, 0.17, 0.17, 7755069),
        t.beam(u, o(a + 6, 4.87, c * 1.7), 0.12, 0.12, 11962708));
    }
    if (!(Math.sin(r * 0.42) < -0.32)) {
      (t.sphere(o(a, 0.05, -13), 9.6, 1.6, 8.15, 7373117), r % 6 === 0 && t.tree(o(a, 1, -15), 7, 7506503));
      for (let c = 0; c < 17; c++) {
        const u = o(a + c * 0.37, 0.95, -8 + Math.cos(r * c)),
          l = raise(u, 2.15 + 1.02 * Math.sin(r + c)).addScaledVector(roadFrame(a).right, -0.55);
        (t.beam(u, l, 0.14, 0.15, 9076793), t.beam(l, raise(l, 0.84), 0.28, 0.28, n));
      }
    }
  }
  t.install(i, 3940, 720, e);
}

export function buildTangeumPark(i, e) {
  const t = new PropKit();
  for (let r = 0; r < 90; r++) {
    const a = 4500 + 5 * r,
      o = (s, f, c, u, l) => t.beam(roadside(a, s, f), roadside(a + 5.2, s, f), c, u, l);
    (o(-16, -6.8, 17, 13.6, 6587194),
      o(-10, 0.14, 4, 0.27, 11884361),
      o(-10, 0.29, 0.12, 0.02, 16764756),
      r % 2 === 0 && t.tree(roadside(a, -20), 6.6 + 0.6 * Math.sin(r), r % 3 ? 7114300 : 9602621),
      r % 3 === 0 && t.sphere(roadside(a, -13, 0.5), 1.2, 1, 1.35, 4743981));
    for (let s = 0; s < 6; s++) {
      const f = roadside(a + s * 0.82, -23 + Math.cos(a + s)),
        c = raise(f, 1.56 + 0.6 * Math.sin(a * s)).addScaledVector(roadFrame(a).right, -0.31);
      (t.beam(f, c, 0.09, 0.09, 10063943), t.beam(c, raise(c, 0.6), 0.16, 0.16, 14136164));
    }
  }
  const n = sideFrame(4560, -15.7, 0.35);
  t.box(n, 0, 0.69, 0, 8, 1.55, 7, GRANITE);
  for (const r of SIDES) {
    const a = (o) => n(r * (2.5 * Math.cos(o) + 1.68), 6 + 4.8 * Math.sin(o), r * 1.5 * Math.sin(2 * o));
    for (let o = 0; o < 36; o++)
      t.beam(a((o * Math.PI) / 18), a(((o + 1) * Math.PI) / 18), 0.55, 0.64, r < 0 ? 15287588 : 4365748);
  }
  (t.sign(n(0, 1.7, 3.6), n(0, 1.7, 5), 7.3, '탄금공원', 'TANGEUM PARK', '#fffbe2', '#215c48'),
    t.install(i, 4720, 670, e));
}

export function buildBlossomRoad(i, e) {
  const t = new PropKit();
  for (const n of SIDES)
    for (let r = 0; r < 58; r++) {
      const a = 698 + r * 10.6 + n * 3;
      t.tree(
        roadside(a, n * (8.6 + 0.6 * Math.sin(r * 3)), n < 0 ? -0.64 : -0.28),
        9.5 + 1.3 * Math.sin(r),
        BLOSSOM[r % 4],
      );
      const o = roadside(a, n * 9);
      (t.beam(o, roadside(a + 11, n * 9), 3, 0.19, 12957087),
        t.sphere(roadside(a + 5, n * 8.8, 0.32), 0.9, 0.71, 2.8, 6452277));
    }
  t.install(i, 1e3, 720, e);
}

export function buildInn(i, e, t, n, r) {
  const a = sideFrame(e, 19, -0.065),
    o = t * 3.55,
    s = [15390129, 11366754, 13880254][n],
    f = [8736058, 14989696, 3303292][n];
  (i.box(a, 0, o / 2 - 0.8, 0, 16, o + 1.6, 20, s),
    i.box(a, 0, o + 0.26, 0, 16.55, 0.58, 20.55, f),
    i.box(a, 2, o + 1.35, -1, 7, 2.44, 8, s),
    i.box(a, 2, o + 2.63, -1, 7.35, 0.34, 8.35, TIMBER));
  for (let c = 0; c < t; c++) {
    const u = c * 3.55 + 1.95;
    for (let l = 0; l < 5; l++) {
      const h = (c * 23 + l * 3 + n) % 7 === 0 ? WARM : 2573137,
        p = (l - 2) * 2.96,
        v = (l - 2) * 3.86;
      (i.box(a, p, u, 10.08, 2.1, 2.07, 0.18, h),
        i.box(a, p, u, 10.22, 0.085, 2.12, 0.21, s),
        i.box(a, -8.12, u, v, 0.22, 2.13, 2.73, h),
        i.box(a, -8.28, u - 0.88, v, 0.54, 0.19, 3.06, f),
        i.box(a, -8.26, u, v, 0.09, 2.2, 0.1, s));
    }
    (i.box(a, -8.1, u + 1.54, 0, 0.45, 0.29, 20.1, f), i.box(a, 0, u + 1.54, 10.15, 16.3, 0.23, 0.4, f));
  }
  i.box(a, -9.38, 3.22, 0.26, 3.21, 0.29, 7.42, f);
  for (const c of SIDES) i.box(a, -10.68, 1.4, c * 3.12, 0.29, 3.42, 0.29, f);
  r &&
    (i.box(a, -1.2, o - 1.6, 10.62, 12.9, 4.38, 0.58, TIMBER),
    i.sign(
      a(-1.2, o - 1.6, 10.95),
      a(-1.2, o - 1.6, 12),
      12.7,
      r,
      'SUANBO  •  HOT SPRINGS',
      '#fff9e4',
      n === 0 ? '#99201b' : '#225269',
      true,
    ));
}

export function buildSpaTown(i, e, t) {
  const n = new PropKit(),
    r = t === 0;
  for (let c = 0; c < 14; c++) {
    const u = t + 44 + 23 * c;
    (c % 4 === 3
      ? (n.tree(roadside(u, 13, -0.17), 10, BLOSSOM[c % 3]), n.tree(roadside(u - 6, 21, -0.25), 9.4, 7505981))
      : buildInn(
          n,
          u,
          3 + ((c + 1) % 4),
          c % 3,
          c === 0 ? (r ? '온천호텔' : '가족온천') : c === 8 ? '온천탕' : undefined,
        ),
      n.beam(roadside(u - 12, 9, -0.39), roadside(u + 12, 9, -0.39), 3.4, 0.91, 13809564),
      c > 0 && n.tree(roadside(u + 11, 8.92), 6.26, BLOSSOM[c % 4]));
  }
  for (let c = 0; c < 46; c++) {
    const u = t + 20 + c * 8;
    (n.beam(roadside(u, -13, -3.31), roadside(u + 8.2, -13, -3.31), 11.5, 6.81, 8228684),
      n.beam(roadside(u, -9, 0.19), roadside(u + 8.2, -9, 0.19), 3.39, 0.26, 14139301),
      (c > 10 || c === 0) &&
        (n.tree(roadside(u, -13), 7.83 + 1.04 * Math.sin(c), BLOSSOM[c % 4]),
        n.sphere(roadside(u + 3, -12, 0.55), 1.36, 0.86, 2.73, 4743982)));
  }
  const a = sideFrame(t + 44, 19, -0.065);
  (n.box(a, 0, 1.35, 10.51, 5.44, 2.75, 0.46, TIMBER),
    n.box(a, 0, 1.34, 10.8, 4.46, 2.57, 0.14, 3429989),
    n.box(a, 0, 1.34, 10.91, 0.18, 2.62, 0.11, GRANITE_LIGHT),
    n.box(a, 0, 3.12, 11.7, 8.61, 0.61, 3.91, 8926499),
    n.box(a, 0, 0.11, 11.8, 8.87, 0.43, 4.2, GRANITE));
  for (const c of SIDES)
    (n.box(a, c * 3.87, 1.44, 13.3, 0.34, 3.22, 0.34, TIMBER),
      n.box(a, c * 2.83, 2.75, 13.3, 1.47, 0.16, 0.17, WARM),
      n.tree(roadside(t + 24, 19 + c * 6), 5.65, c === 1 ? 8496724 : 6850370));
  const o = sideFrame(t + 68, -15, 0.31);
  (n.box(o, 0, 0.31, 0, 11, 0.56, 11, GRANITE),
    n.box(o, 0, 0.92, 0, 10, 0.72, 10, TIMBER),
    n.box(o, 0, 1.31, 0, 9.2, 0.14, 9.2, 6665665));
  for (let c = 0; c < 19; c++) {
    const u = (c * 2 * Math.PI) / 19;
    n.sphere(o(4.8 * Math.sin(u), 1.38, 4.8 * Math.cos(u)), 1.13, 0.86, 1.11, c % 2 ? GRANITE : TIMBER);
  }
  const s = createSteam(n, o),
    f = sideFrame(t + 51, -14.8, 0.41);
  for (const c of SIDES) {
    (n.box(f, 4.26 * c, 3, 0, 0.59, 5.77, 0.59, 10171686),
      n.box(f, 4.26 * c, 0.77, 0, 1.04, 1.51, 1.04, GRANITE),
      n.box(f, 4.26 * c, 5.55, 0, 1.03, 0.69, 0.86, TIMBER_BLUE));
    for (let u = 0; u < 5; u++) {
      const l = (h) => f(c * h * 1.35, 6.9 + 0.028 * h ** 2, 0);
      (n.beam(l(u), l(u + 1), 4.15, 0.45, TIMBER),
        n.beam(raise(l(u), -0.26), raise(l(u + 1), -0.26), 3.88, 0.24, TIMBER_BLUE),
        n.beam(raise(l(u), 0.25), raise(l(u + 1), 0.25), 2.73, 0.42, 3684423),
        n.beam(raise(l(u), 0.51), raise(l(u + 1), 0.51), 1.29, 0.27, TIMBER));
    }
  }
  return (
    n.box(f, 0, 6.11, 0, 11, 0.99, 1.87, 10171686),
    n.sign(
      f(0, 5.29, 1.09),
      f(0, 5.29, 2),
      7.85,
      r ? '수안보' : '물탕공원',
      r ? 'SUANBO' : 'MULTANG PARK',
      '#ffefcf',
      '#8b2726',
      true,
    ),
    n.install(i, t + 184, 709, e),
    s
  );
}

export function buildTempleSite(i, e) {
  const t = new PropKit(),
    n = sideFrame(4528, 19, -0.3);
  (t.box(n, 0, -1.31, 0, 16, 4.45, 20, 6715204), buildPagoda(t, n, 5, 0.96));
  const r = sideFrame(4514, 14, -0.36);
  (t.box(r, 0, 1.53, 0, 8.71, 3.6, 0.74, GRANITE),
    t.sign(
      r(0, 1.77, 0.39),
      r(0, 1.77, 1),
      8.61,
      '미륵대원지',
      'MIREUKDAEWON TEMPLE SITE',
      '#fff3d6',
      '#6f4128',
    ));
  for (let a = 0; a < 14; a++) {
    const o = 4500 + a * 8;
    (t.tree(roadside(o, -11, -1.1), 8.13 + 0.94 * Math.sin(a), 8819527),
      t.tree(roadside(o, 28, -0.16), 9.2, 5467193),
      a > 4 && t.sphere(roadside(o, 11, 0.39), 1.81, 1.86, 3.17, 6254646));
  }
  t.install(i, 4550, 510, e);
}

export function buildLoopLandmarks(i, e) {
  const t = blossomMaterial();
  if (e === 'river')
    return (buildPagodaPark(i, t), buildRowing(i), buildWetland(i, t), buildTangeumPark(i, t), (r) => {});
  (buildBlossomRoad(i, t), buildTempleSite(i, t));
  const n = [buildSpaTown(i, t, 0), buildSpaTown(i, t, 5460)];
  return (r) => {
    for (const a of n) a(r);
  };
}
