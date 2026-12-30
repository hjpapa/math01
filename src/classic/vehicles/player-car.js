import {
  AdditiveBlending,
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  CatmullRomCurve3,
  CircleGeometry,
  CylinderGeometry,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  SRGBColorSpace,
  SphereGeometry,
  TorusGeometry,
  TubeGeometry,
  Vector3,
} from 'three';
import { modernCar } from '../../vehicles/modern';
import { SURFACES } from '../../vehicles/finish';
import { SIDES, TAU } from '../../lib/consts.js';
import { mergeGeometries } from '../../lib/geometry.js';

const { lerp, smoothstep } = MathUtils;

export const AXLE = 1.37;

export const NOSE = -2.3;

export const TAIL = 2.27;

export function monotone(i) {
  const e = (n, r) => (i[n + 1][r] - i[n][r]) / (i[n + 1][0] - i[n][0]);
  function t(n, r) {
    if (!n) return e(n, r);
    if (n === i.length - 1) return e(n - 1, r);
    const a = e(n - 1, r),
      o = e(n, r);
    return a * o > 0 ? (2 * a * o) / (a + o) : 0;
  }
  return (n, r = 1) => {
    let a = 0;
    for (; a < i.length - 2 && i[a + 1][0] < n;) a++;
    const o = i[a + 1][0] - i[a][0],
      s = MathUtils.clamp((n - i[a][0]) / o, 0, 1);
    return (
      lerp(i[a][r], i[a + 1][r], s * s * (3 - 2 * s)) +
      o * s * (s - 1) * ((s - 1) * t(a, r) + s * t(a + 1, r))
    );
  };
}

export class BodyKit {
  parts = new Map();
  add(e, t) {
    (this.parts.has(e) || this.parts.set(e, []), this.parts.get(e).push(t));
  }
  patch(e, t, n, r) {
    const a = [],
      o = [],
      s = [];
    for (let c = 0; c <= n; c++)
      for (let u = 0; u <= t; u++) {
        const l = r(u / t, c / n);
        (a.push(l.x, l.y, l.z), o.push(u / t, c / n));
        const h = c * (t + 1) + u;
        c && u && s.push(h - t - 2, h - t - 1, h, h - t - 2, h, h - 1);
      }
    const f = new BufferGeometry();
    (f.setAttribute('position', new Float32BufferAttribute(a, 3)),
      f.setAttribute('uv', new Float32BufferAttribute(o, 2)),
      f.setIndex(s),
      f.computeVertexNormals(),
      this.add(e, f));
  }
  trim(e, t, n, r = 20) {
    const a = Array.from(
      {
        length: r + 1,
      },
      (o, s) => n(s / r),
    );
    this.add(e, new TubeGeometry(new CatmullRomCurve3(a), r, t, 5));
  }
  box(e, t, n, r, a, o, s, f = 0) {
    this.add(e, new BoxGeometry(a, o, s).rotateZ(f).translate(t, n, r));
  }
  build(e) {
    this.parts.forEach((t, n) => {
      const r = new Mesh(mergeGeometries(t), n);
      ((r.castShadow = !n.transparent), e.add(r));
    });
  }
}

export function plateMaterial() {
  const i = document.createElement('canvas');
  ((i.width = 512), (i.height = 114));
  const e = i.getContext('2d');
  ((e.fillStyle = '#dfe4e1'),
    e.fillRect(0, 0, 512, 114),
    (e.fillStyle = '#143777'),
    e.fillRect(0, 0, 37, 114),
    (e.fillStyle = '#fff'),
    (e.font = 'bold 17px sans-serif'),
    e.fillText('KOR', 0, 102),
    (e.strokeStyle = '#252829'),
    (e.lineWidth = 3),
    e.strokeRect(5, 5, 502, 104),
    (e.fillStyle = '#13181e'),
    (e.font = 'bold 91px sans-serif'),
    (e.textAlign = 'center'),
    e.fillText('CHUNGJU', 272, 91, 403));
  for (const n of [54, 486]) e.fillRect(n, 53, 7, 7);
  const t = new CanvasTexture(i);
  return (
    (t.colorSpace = SRGBColorSpace),
    (t.anisotropy = 4),
    new MeshBasicMaterial({
      map: t,
      color: 14210258,
    })
  );
}

export const ROOFLINES = {
  coupe: [
    [-1.07, 0.767, 0.725, 0.731],
    [-0.81, 0.956, 0.697, 0.752],
    [-0.38, 1.225, 0.628, 0.772],
    [-0.18, 1.296, 0.608, 0.773],
    [0.18, 1.323, 0.604, 0.783],
    [0.49, 1.298, 0.6, 0.792],
    [0.71, 1.247, 0.592, 0.801],
    [1.14, 1.082, 0.592, 0.813],
    [1.53, 0.939, 0.593, 0.817],
    [1.74, 0.887, 0.594, 0.819],
  ],
  hatch: [
    [-1.24, 0.824, 0.755, 0.764],
    [-1.02, 1.062, 0.736, 0.787],
    [-0.51, 1.429, 0.694, 0.82],
    [-0.24, 1.486, 0.691, 0.826],
    [0.4, 1.506, 0.684, 0.832],
    [1.13, 1.48, 0.679, 0.842],
    [1.64, 1.435, 0.658, 0.851],
    [1.84, 1.368, 0.654, 0.856],
    [2.16, 1.02, 0.708, 0.854],
    [2.2, 0.959, 0.722, 0.848],
  ],
  sedan: [
    [-1.13, 0.791, 0.755, 0.757],
    [-0.89, 1.014, 0.726, 0.788],
    [-0.37, 1.365, 0.669, 0.811],
    [-0.12, 1.427, 0.653, 0.813],
    [0.35, 1.453, 0.651, 0.822],
    [0.8, 1.428, 0.657, 0.836],
    [1.05, 1.372, 0.651, 0.842],
    [1.6, 1.059, 0.66, 0.843],
    [1.79, 0.973, 0.675, 0.846],
    [1.87, 0.93, 0.682, 0.846],
  ],
  suv: [
    [-1.19, 0.918, 0.784, 0.789],
    [-0.95, 1.176, 0.757, 0.832],
    [-0.56, 1.553, 0.72, 0.855],
    [-0.31, 1.64, 0.716, 0.86],
    [0.33, 1.672, 0.723, 0.861],
    [1.21, 1.663, 0.726, 0.861],
    [1.73, 1.635, 0.713, 0.858],
    [1.873, 1.582, 0.716, 0.856],
    [2.135, 1.117, 0.77, 0.838],
    [2.161, 1.049, 0.784, 0.838],
  ],
};

// The original short loops use a different lighting rig. Share the new bodies and wheels.
function modernPlayer(kind, paint) {
  const model = modernCar(kind === 'lx3', 0.73);
  const group = new Group(), parts = new Map();
  function attach(parent, collection) {
    for (const [key, geometry] of collection) {
      const { tone, look } = SURFACES[key];
      if (!parts.has(key)) {
        const material = key === 'plate' ? plateMaterial() :
          new MeshStandardMaterial({ roughness: look[0], metalness: look[1], side: DoubleSide });
        material.color.setRGB(...tone);
        if (key === 'paint') material.color.setHex(paint);
        if (key === 'head') material.emissive.setHex(0xdddde0);
        parts.set(key, material);
      }
      parent.add(new Mesh(geometry, parts.get(key)));
    }
  }
  attach(group, model.body);
  const wheels = model.wheels.map(({x,y,z,side,scale}) => {
    const pivot = new Group(), wheel = new Group();
    pivot.position.set(x, y, z);
    wheel.scale.set(side * scale, scale, scale);
    attach(wheel, model.wheel);
    pivot.add(wheel);
    group.add(pivot);
    return wheel;
  });
  return {
    group,
    setColor(hex) { parts.get('paint').color.setHex(hex); },
    update(speed, steer, brake, dt) {
      for (const wheel of wheels) {
        wheel.rotation.x -= speed * dt / model.radius;
        if (wheel.parent.position.z < 0) wheel.parent.rotation.y = -steer * .38;
      }
      parts.get('reverse').emissive.setHex(speed < 0 ? 0xffffff : 0);
      parts.get('tail').emissive.setHex(brake ? 0xff1f0c : 0x540500);
      parts.get('third').emissive.setHex(brake ? 0xff1600 : 0);
    },
  };
}

export function createPlayerCar(i = 'coupe', e = 16745993) {
  if (i === 'lx3' || i === 'ioniq6') return modernPlayer(i, e);
  const t = i === 'coupe',
    n = i === 'hatch',
    r = i === 'suv',
    a = i === 'sedan',
    o = n || r,
    s = n ? 0.929 : a ? 0.974 : r ? 1.016 : 1,
    f = r ? 0.071 : 0,
    c = r ? 0.419 : 0.395,
    u = r ? 0.398 : 0.36,
    l = u - f,
    h = n ? -0.125 : a ? 0.068 : r ? 0.057 : 0,
    p = n ? -0.172 : a ? 0.072 : r ? 0.055 : 0,
    v = (C) =>
      C + Math.sign(C) * (h * smoothstep(Math.abs(C), 0, 0.9) + p * smoothstep(Math.abs(C), 1.8, 2.2)),
    g = new Group(),
    d = new BodyKit(),
    m = (C, W, U) =>
      new MeshStandardMaterial({
        color: C,
        roughness: W,
        metalness: U,
        side: DoubleSide,
      }),
    w = (C) =>
      new MeshBasicMaterial({
        color: C,
        side: DoubleSide,
        toneMapped: false,
      }),
    P = m(e, 0.19, 0.49),
    b = m(1054759, 0.085, 0.75),
    x = m(1579297, 0.38, 0.4),
    y = m(460554, 0.7, 0.05),
    X = m(4210761, 0.28, 0.72),
    k = m(12436691, 0.21, 0.82),
    S = w(16126500),
    T = w(16760176),
    H = m(10159380, 0.18, 0.28),
    z = w(16773842),
    N = w(5724775),
    j = plateMaterial(),
    O = monotone([
      [NOSE, 0.865, 0.586, 0.592],
      [-2.2, 0.924, 0.633, 0.666],
      [-2, 0.963, 0.666, 0.73],
      [-1.72, 0.98, 0.701, 0.825],
      [-1.38, 0.982, 0.742, 0.864],
      [-1.04, 0.964, 0.765, 0.831],
      [-0.72, 0.936, 0.783, 0.791],
      [-0.2, 0.917, 0.808, 0.788],
      [0.47, 0.931, 0.826, 0.818],
      [0.84, 0.962, 0.845, 0.855],
      [1.36, 0.998, 0.87, 0.92],
      [1.79, 0.991, 0.885, 0.923],
      [2.1, 0.973, 0.918, 0.934],
      [TAIL, 0.912, 0.932, 0.912],
    ]),
    Z = (C, W = 1) => {
      if (t) return O(C, W);
      if (W === 1) return O(C) + (r ? 0.026 : 0.015) * (1 - smoothstep(Math.abs(C), 0.55, 1.33));
      const U = r ? 0.164 : a ? 0.055 : 0.068;
      return O(C, W) + U + (W === 2 && C < -0.9 ? 0.062 * smoothstep(-C, 0.9, 1.4) : 0);
    },
    E = [NOSE, -2.26, -2.21, -2.14, -2.05, -1.95, -1.84],
    q = (C) => {
      for (let W = 0; W <= 24; W++) E.push(C * AXLE - c * Math.cos((Math.PI * W) / 24));
    };
  q(-1);
  for (let C = -9; C <= 9; C++) E.push(C * 0.1);
  (q(1), E.push(1.85, 1.96, 2.05, 2.12, 2.18, 2.23, TAIL));
  const K = (C) => E[Math.round(C * (E.length - 1))],
    n1 = (C, W) => C - Math.sign(C) * smoothstep(Math.abs(C), 1.84, 2.27) * 0.147 * (W / 0.92) ** 4,
    Q = (C, W) => {
      const U = Z(C) * W,
        R =
          lerp(Z(C, 2), Z(C, 3), smoothstep(Math.abs(W), 0.43, 0.89)) -
          0.039 * smoothstep(Math.abs(W), 0.9, 1) -
          0.014 * W * W;
      return new Vector3(U, R, n1(C, U));
    };
  function p1(C) {
    const W = Math.abs(Math.abs(C) - AXLE);
    return W <= c
      ? l + Math.sqrt(Math.max(0, c * c - W * W))
      : 0.156 + 0.057 * smoothstep(C, 1.89, 2.27) + (l - 0.156) * (1 - smoothstep(W, c, c + 0.045));
  }
  function g1(C, W, U) {
    const R = Q(C, W),
      A = smoothstep(Math.abs(C), 0.68, 1.02),
      G =
        0.038 * (1 - smoothstep(U, 0.18, 0.65)) +
        0.04 * (1 - A) * smoothstep(U, 0.18, 0.48) * (1 - smoothstep(U, 0.48, 0.7));
    return (
      (R.x -= W * (G + 0.092 * smoothstep(C, 1.82, TAIL) * (1 - smoothstep(U, 0.204, 0.685)))),
      (R.y = U),
      (R.z = n1(C, R.x)),
      R
    );
  }
  const z1 = E.length - 1;
  d.patch(P, z1, 28, (C, W) => Q(K(C), 2 * W - 1));
  for (const C of SIDES) {
    d.patch(P, z1, 8, (R, A) => {
      const G = K(R);
      return g1(G, C, lerp(p1(G), Q(G, C).y, A));
    });
    for (const R of SIDES) {
      const A = (G) => {
        const _ = G * Math.PI;
        return g1(AXLE * R - c * Math.cos(_), C, l + c * Math.sin(_));
      };
      (d.patch(y, 24, 2, (G, _) => {
        const B = A(G);
        return ((B.x -= C * _ * 0.36), B);
      }),
        d.trim(x, r ? 0.036 : 0.011, A, 24),
        d.trim(
          r ? x : P,
          r ? 0.032 : 0.01,
          (G) => {
            const _ = A(G);
            return ((_.y += 0.016), _);
          },
          24,
        ),
        d.box(y, 0.654 * C, 0.407, AXLE * R, 0.1, 0.618, 0.815));
    }
    (d.box(x, 0.871 * C, 0.148, 0, 0.173, 0.066, 2.025),
      d.patch(P, 28, 3, (R, A) => {
        const G = lerp(-0.95, 0.95, R),
          _ = g1(G, C, 0.171 + A * (0.043 + 0.16 * R ** 5));
        return ((_.x += C * (0.007 + 0.058 * (1 - A))), _);
      }));
    const W = (R, A, G) =>
        d.trim(y, 0.004, (_) => g1(R + G * Math.sin(_ * Math.PI), C, lerp(A, Q(R, C).y, _))),
      U = (R) => {
        const A = Q(R, C).y - 0.079;
        (d.trim(x, 0.016, (G) => g1(R + 0.147 * G, C, A + 0.006 * G), 6),
          d.trim(a ? k : X, 0.009, (G) => g1(R + 0.012 + 0.123 * G, C, A + 0.006 * G + 0.005), 6));
      };
    (t
      ? (d.trim(y, 0.004, (R) => g1(lerp(-0.75, 0.71, R), C, 0.232 + 0.094 * R ** 6)),
        W(-0.75, 0.232, -0.055),
        W(0.71, 0.326, 0.055),
        U(0.44))
      : (d.trim(y, 0.004, (R) => g1(lerp(-0.855, 0.883, R), C, 0.225 + 0.087 * R ** 5)),
        W(-0.855, 0.225, -0.042),
        W(0.226, 0.228, -0.029),
        d.trim(y, 0.004, (R) => {
          const A = 0.883 + 0.263 * smoothstep(R, 0.38, 0.93);
          return g1(A, C, lerp(0.312, Q(A, C).y, R));
        }),
        U(-0.031),
        U(0.871),
        r &&
          (d.box(x, C * 0.914, 0.2, 0, 0.124, 0.132, 1.98),
          d.box(k, C * 0.967, 0.185, 0, 0.034, 0.026, 1.947))),
      d.trim(P, 0.009, (R) => g1(-2.15 + 4.28 * R, C, Q(-2.15 + 4.28 * R, C).y - 0.012), 48),
      d.trim(P, 0.009, (R) => Q(-2.18 + 1.14 * R, C * (0.38 + 0.22 * R))),
      d.trim(y, 0.004, (R) => Q(-2.2 + 1.31 * R, C * (0.69 + 0.09 * R))));
  }
  (d.box(y, 0, 0.163, 0, 1.52, 0.047, 4.3),
    d.patch(P, 28, 8, (C, W) => {
      const U = lerp(0.156, Q(NOSE, 2 * C - 1).y, W),
        R = g1(NOSE, 1, U).x * (2 * C - 1);
      return new Vector3(R, U, n1(NOSE, R));
    }));
  const q1 = ROOFLINES[i],
    a1 = q1[0][0],
    f1 = q1[q1.length - 1][0],
    S1 = monotone(q1);
  function k1(C, W) {
    const U = smoothstep(C, a1, a1 + 0.45) * (1 - smoothstep(C, f1 - (o ? 0.29 : 0.53), f1));
    return new Vector3(S1(C, 2) * W, S1(C) - U * (0.025 * W ** 2 + 0.025 * W ** 8), C);
  }
  function M1(C, W, U) {
    const R = k1(C, W),
      A = Q(C, (W * S1(C, 3)) / Z(C));
    return ((A.y -= 0.017), R.lerp(A, U).add(new Vector3(0.018 * W * Math.sin(U * Math.PI), 0, 0)));
  }
  const j1 = o ? -0.403 : -0.246,
    ne = n ? 1.627 : r ? 1.706 : a ? 0.908 : 0.56,
    L = n ? 1.424 : r ? 1.559 : a ? 0.833 : 0.545,
    l1 = n ? 1.681 : r ? 1.775 : a ? 1.435 : 1.162,
    c1 = o ? -1.032 : -0.897,
    s1 = n ? x : P;
  (d.patch(b, 34, 18, (C, W) => k1(lerp(a1, f1, C), 2 * W - 1)),
    t ||
      (d.patch(s1, 26, 14, (C, W) => {
        const U = k1(lerp(j1, ne, C), 2 * W - 1);
        return ((U.y += 0.006), U);
      }),
      n ||
        d.patch(b, 18, 12, (C, W) => {
          const U = k1(lerp(j1 + 0.095, ne - 0.19, C), 1.79 * W - 0.895);
          return ((U.y += 0.011), U);
        })));
  for (const C of SIDES) {
    d.patch(P, 40, 7, (_, B) => M1(lerp(a1, f1, _), C, B));
    const W = (_, B) => {
      const r1 = M1(_, C, 0.12 + 0.78 * B);
      return ((r1.x += C * 0.009), r1);
    };
    d.patch(b, 32, 5, (_, B) => W(lerp(lerp(j1, c1, B), lerp(L, l1, B), _), B));
    const U = a ? k : x;
    d.trim(U, 0.012, (_) => W(lerp(c1, l1, _), 1));
    const R = (_, B) => {
      const r1 = W(_ + 0.116 * B, B);
      return ((r1.x += C * 0.009), r1);
    };
    if (
      (t
        ? d.trim(x, 0.017, (_) => R(0.35, _), 7)
        : (d.patch(x, 2, 7, (_, B) => R(0.084 + 0.115 * _, B)),
          d.trim(U, 0.012, (_) => W(lerp(j1, L, _), 0)),
          d.trim(U, 0.014, (_) => W(lerp(L, l1, _), _)),
          o && d.trim(x, 0.024, (_) => R(0.994, _), 9)),
      d.trim(s1, 0.016, (_) => k1(lerp(a1 + 0.034, f1 - 0.041, _), C), 36),
      r)
    ) {
      for (const _ of [-0.32, 0.71, 1.564]) d.box(x, C * 0.576, S1(_) + 0.023, _, 0.063, 0.086, 0.158);
      (d.trim(x, 0.038, (_) => k1(lerp(-0.39, 1.64, _), C * 0.8).add(new Vector3(0, 0.065, 0))),
        d.trim(k, 0.012, (_) => k1(lerp(-0.39, 1.64, _), C * 0.8).add(new Vector3(0.031 * C, 0.082, 0))));
    }
    const A = r ? 0.204 : t ? 0 : 0.101;
    d.trim(x, 0.026, (_) => new Vector3(C * (0.752 + 0.26 * _), 0.871 + A + 0.039 * _, -0.683 + 0.06 * _), 6);
    const G = new SphereGeometry(1, 16, 10).scale(0.137, 0.063, 0.086);
    (d.add(n || r ? x : P, G.translate(1.033 * C, 0.932 + A, -0.604)),
      d.add(
        x,
        new SphereGeometry(1, 16, 8).scale(0.142, 0.046, 0.073).translate(C * 1.032, 0.916 + A, -0.591),
      ),
      d.add(
        k,
        new SphereGeometry(1, 16, 8).scale(0.112, 0.043, 0.018).translate(1.035 * C, 0.932 + A, -0.534),
      ));
  }
  for (const C of [j1, ne, f1 - (o ? 0.04 : 0.134)]) d.trim(x, 0.009, (W) => k1(C, W * 2 - 1), 24);
  const o1 = (C, W, U) => new Vector3(C, W, n1(NOSE, C) - U);
  if (t) {
    (d.patch(y, 24, 3, (C, W) => o1((2 * C - 1) * (0.475 - 0.1 * W), 0.169 + 0.24 * W, 0.009)),
      d.patch(x, 36, 3, (C, W) => o1((2 * C - 1) * 0.86, 0.114 + 0.055 * W, 0.075 - 0.095 * W)));
    for (const C of SIDES) {
      (d.patch(y, 7, 3, (W, U) => o1(C * (0.52 + 0.278 * W), 0.218 + 0.2 * U, 0.012)),
        d.patch(b, 14, 4, (W, U) =>
          o1(C * (0.41 + 0.424 * W + 0.025 * U), 0.448 + 0.039 * W + 0.113 * U, 0.014),
        ),
        d.patch(b, 8, 2, (W, U) => {
          const R = g1(NOSE + 0.304 * W, C, 0.502 + 0.042 * W + 0.076 * U);
          return ((R.x += C * 0.008), R);
        }));
      for (let W = 0; W < 4; W++)
        d.trim(x, 0.008, (U) => o1(C * (0.55 + 0.221 * U), 0.234 + W * 0.047, 0.019), 4);
      (d.trim(z, 0.011, (W) => o1(C * (0.46 + 0.354 * W), 0.534 + 0.04 * W, 0.022), 12),
        d.trim(z, 0.007, (W) => o1(C * (0.66 + 0.156 * W), 0.51 + 0.027 * W, 0.02), 6));
    }
  }
  if (!t) {
    const C = r ? 0.284 : 0.194,
      W = r ? 0.716 : a ? 0.541 : 0.434,
      U = (R, A, G) => {
        const _ = r ? 0.503 : a ? 0.363 + 0.174 * A : 0.562 - 0.118 * A;
        return o1((2 * R - 1) * _, lerp(C, W, A), G);
      };
    if ((d.patch(y, 24, 4, (R, A) => U(R, A, 0.009)), r)) {
      for (let R = 1; R < 11; R++) d.trim(X, 0.017, (A) => U(R / 11, A, 0.029), 5);
      d.box(k, 0, 0.187, NOSE - 0.033, 1.04, 0.066, 0.096);
    } else for (let R = 1; R < 8; R++) d.trim(a ? X : x, 0.008, (A) => U(A, R / 8, 0.017), 18);
    (d.trim(a ? k : x, 0.019, (R) => U(R, 1, 0.026)),
      n && d.patch(x, 28, 3, (R, A) => o1(1.084 * (R - 0.5), 0.471 + 0.071 * A, 0.014)),
      d.patch(x, 38, 2, (R, A) => o1((R * 2 - 1) * 0.834, 0.134 + 0.036 * A, 0.049 - 0.046 * A)));
    for (const R of SIDES) {
      const A = (G, _, B) => {
        const r1 = R * (0.528 + 0.292 * G);
        return o1(r1, (r ? 0.501 : a ? 0.459 : 0.462) + (r ? 0.014 : 0.041) * G + (r ? 0.18 : 0.098) * _, B);
      };
      (d.patch(b, 12, 3, (G, _) => A(G, _, 0.017)),
        d.patch(b, 10, 3, (G, _) => {
          const B = Math.max(0, (G - 0.3) / 0.7),
            r1 = g1(NOSE + 0.214 * B, R, A(1, _, 0).y + 0.052 * B);
          return (
            (r1.x += R * 0.006),
            (r1.z -= 0.012 * (1 - B)),
            G < 0.3 ? A(1, _, 0.017).lerp(r1, G / 0.3) : r1
          );
        }),
        d.trim(z, 0.013, (G) => A(G, 0.804, 0.031)),
        r
          ? d.trim(z, 0.013, (G) => A(0.901, 0.808 * G, 0.031), 7)
          : d.trim(z, 0.009, (G) => A(0.16 + 0.52 * G, 0.37, 0.032), 7),
        d.patch(x, 9, 4, (G, _) => o1(R * (0.588 + 0.216 * G), C + 0.021 + _ * 0.18, 0.017)),
        d.trim(a ? k : z, 0.009, (G) => o1(R * (0.614 + 0.161 * G), C + 0.103, 0.026), 8));
    }
  }
  const b1 = r ? 0.427 : a ? 0.35 : 0.302;
  (d.box(y, 0, b1, NOSE - 0.058, 0.544, 0.144, 0.026),
    d.add(j, new PlaneGeometry(0.508, 0.113).rotateY(Math.PI).translate(0, b1, NOSE - 0.073)));
  const d1 = (C, W, U) => new Vector3(C, W, n1(TAIL, C) + U),
    w1 = monotone([
      [0.194, -0.033],
      [0.29, 0.009],
      [0.387, 0.029],
      [0.51, 0.062],
      [0.599, 0.072],
      [0.69, 0.053],
      [0.758, 0.02],
      [0.832, 0.018],
      [0.866, 0.019],
      [0.912, 0],
    ]),
    O1 = (C, W, U = 0) => {
      const R = Math.min(1, Math.abs(C) / g1(TAIL, 1, W).x);
      return d1(C, W, U + w1(W) * (1 - R ** 5));
    };
  d.patch(P, 56, 16, (C, W) => {
    const U = Q(TAIL, 2 * C - 1).y,
      R = lerp(p1(TAIL), U, W),
      A = g1(TAIL, 1, R).x * (2 * C - 1);
    return O1(A, R);
  });
  const Z1 = document.createElement('canvas');
  Z1.width = Z1.height = 64;
  const F = Z1.getContext('2d'),
    M = F.createLinearGradient(0, 0, 0, 64);
  (M.addColorStop(0, '#ff180000'),
    M.addColorStop(0.38, '#ff18008a'),
    M.addColorStop(0.5, '#ff1800ff'),
    M.addColorStop(0.62, '#ff18008a'),
    M.addColorStop(1, '#ff180000'),
    (F.fillStyle = M),
    F.fillRect(0, 0, 64, 64));
  const J = new MeshBasicMaterial({
      map: new CanvasTexture(Z1),
      transparent: true,
      opacity: 0.37,
      toneMapped: false,
      depthWrite: false,
      blending: AdditiveBlending,
    }),
    $ = w(5638166);
  if (t) {
    const C = (R) => smoothstep(Math.abs(R), 0.644, 0.891),
      W = (R) => 0.824 + 0.012 * R * R - 0.089 * C(R);
    (d.patch(x, 54, 3, (R, A) => {
      const G = (2 * R - 1) * (0.898 + 0.014 * A),
        _ = lerp(0.77 - 0.084 * C(G), 0.872 + 0.008 * G * G, A);
      return O1(G, _, 0.006);
    }),
      d.patch(H, 54, 5, (R, A) => {
        const G = (2 * R - 1) * (0.887 + 0.021 * A),
          _ = lerp(0.778 - 0.086 * C(G), 0.86 + 0.006 * G * G, A);
        return O1(G, _, 0.013 + 0.008 * Math.sin(A * Math.PI));
      }));
    for (const R of SIDES) {
      (d.patch(H, 6, 3, (A, G) => {
        const _ = g1(TAIL - 0.176 * A, R, 0.829 + 0.032 * G - 0.119 * (1 - G) * (1 - A));
        return ((_.x += R * 0.007), (_.z += (1 - A) ** 4 * 0.027), _);
      }),
        d.trim(x, 0.003, (A) => Q(1.527 + 0.742 * A, R * (0.627 + 0.014 * A)), 14),
        d.trim(
          x,
          0.004,
          (A) => {
            const G = R * (0.585 - 0.123 * smoothstep(A, 0.63, 1)),
              _ = lerp(0.922, 0.678, A);
            return O1(G, _, 0.026 - 0.015 * smoothstep(A, 0.5, 0.79));
          },
          18,
        ),
        d.patch(x, 9, 4, (A, G) => {
          const _ = R * (0.706 + 0.072 * A + 0.092 * G);
          return O1(_, 0.425 + 0.249 * G + 0.038 * A, 0.011);
        }));
      for (let A = 0; A < 4; A++)
        d.trim(
          X,
          0.006,
          (G) => O1(R * (0.743 + 0.056 * G + 0.012 * A), 0.494 + 0.028 * G + A * 0.042, 0.014),
          4,
        );
    }
    const U = (R, A, G) =>
      d.patch(R, 72, 3, (_, B) => {
        const r1 = (2 * _ - 1) * (0.864 + 0.013 * B),
          P1 = smoothstep(Math.abs(r1), 0.472, 0.71),
          R1 = W(r1) + A * (1 + 2 * P1) * (B - 0.5);
        return O1(r1, R1, G);
      });
    (U(S, 0.032, 0.026),
      U(T, 0.012, 0.031),
      d.patch(J, 52, 6, (R, A) => {
        const G = (2 * R - 1) * 0.89;
        return O1(G, W(G) + (0.19 + 0.063 * C(G)) * (A - 0.5), 0.041);
      }),
      d.trim(x, 0.004, (R) => O1(0.928 * (R - 0.5), 0.678, 0.006)),
      d.trim(P, 0.008, (R) => O1(1.52 * (R - 0.5), 0.593 + 0.007 * (2 * R - 1) ** 2), 28));
  }
  if (!t) {
    const C = (R, A, G, _, B, r1) => {
        d.patch(R, 36, 2, (P1, R1) => O1(lerp(A, G, P1), _ + (R1 - 0.5) * B, r1));
      },
      W = (R, A, G, _, B, r1) => {
        d.patch(R, 36, 3, (P1, R1) => {
          const v1 = TAU * P1,
            u1 = _ + B * (R1 - 0.5);
          return O1(A + u1 * Math.cos(v1), G + u1 * Math.sin(v1), r1);
        });
      };
    if (n) {
      C(b, -0.88, 0.88, 0.776, 0.287, 0.008);
      for (const R of SIDES) {
        for (const [A, G] of [
          [0.723, 0.106],
          [0.497, 0.073],
        ])
          (W(H, R * A, 0.779, G - 0.011, 0.074, 0.019),
            W(S, R * A, 0.779, G, 0.046, 0.024),
            W(T, R * A, 0.779, G, 0.015, 0.028),
            W(k, R * A, 0.779, G - 0.038, 0.008, 0.031));
        C(J, R * 0.395, R * 0.842, 0.78, 0.285, 0.052);
      }
    }
    if (a) {
      (C(X, -0.873, 0.873, 0.867, 0.146, 0.009), C(k, -0.871, 0.871, 0.939, 0.016, 0.018));
      for (const R of SIDES) {
        for (const A of [0.825, 0.889])
          (C(H, R * 0.267, R * 0.868, A, 0.058, 0.017),
            C(S, R * 0.276, R * 0.858, A, 0.035, 0.028),
            C(T, R * 0.283, R * 0.849, A, 0.012, 0.032));
        (C(J, R * 0.271, R * 0.864, 0.852, 0.215, 0.042),
          d.trim(k, 0.012, (A) => O1(0.815 * R, 0.792 - 0.162 * A, 0.022)),
          d.trim(x, 0.004, (A) => O1(R * (0.539 - 0.055 * A), 0.791 - 0.309 * A, 0.014)),
          d.trim(X, 0.01, (A) => O1(R * (0.793 - 0.442 * A), 0.514, 0.013)));
      }
      C($, -0.291, 0.291, 0.951, 0.018, 0.016);
    }
    if (r) {
      C(x, -0.683, 0.683, 0.887, 0.118, 0.016);
      for (const R of SIDES) {
        const A = (G, _, B, r1) => {
          d.patch(G, 5, 8, (P1, R1) => O1(R * (_ + B * (P1 - 0.5)), 0.505 + 0.465 * R1, r1));
        };
        (A(x, 0.773, 0.217, 0.016), A(H, 0.777, 0.161, 0.025));
        for (const G of [0.749, 0.814]) (A(S, G, 0.042, 0.031), A(T, G, 0.013, 0.038));
        (C(S, 0.522 * R, 0.827 * R, 0.947, 0.042, 0.033),
          C(T, 0.534 * R, 0.824 * R, 0.947, 0.011, 0.038),
          d.patch(J, 18, 6, (G, _) => O1(R * (0.772 + 0.215 * (_ - 0.5)), 0.515 + 0.444 * G, 0.06)),
          d.trim(y, 0.006, (G) => O1(R * (0.624 - 0.068 * G), 1 - 0.618 * G, 0.021)));
      }
    }
    for (const R of SIDES)
      (d.trim(k, 0.011, (A) => O1(R * 0.084 * A, (r ? 0.86 : n ? 0.751 : 0.826) + 0.054 * A, 0.037), 6),
        C(H, R * 0.608, R * 0.805, 0.392, 0.033, 0.021),
        d.patch(H, 12, 3, (A, G) => {
          const _ = Math.max(0, (A - 0.5) * 2),
            B = (r ? 0.606 : a ? 0.793 : 0.707) + 0.064 * _ + (r ? 0.298 : 0.125) * G * (1 - 0.56 * _),
            r1 = g1(TAIL - 0.187 * _, R, B);
          return (
            (r1.x += R * 0.006),
            A < 0.5 && (r1.x = lerp(R * (r ? 0.847 : 0.863), r1.x, A * 2)),
            (r1.z = n1(TAIL - 0.187 * _, r1.x) + 0.022 * (1 - _)),
            r1
          );
        }));
    if ((d.box(x, 0, 0.571, TAIL + 0.074, 0.29, 0.025, 0.026), o)) {
      const R = S1(ne),
        A = r ? 2.072 : 2.095,
        G = (_, B) => {
          const r1 = _ * 2 - 1;
          return new Vector3(
            0.746 * r1,
            R + 0.031 - 0.061 * r1 * r1 - 0.035 * B,
            lerp(ne - 0.091, A, B) - 0.062 * r1 * r1,
          );
        };
      (d.patch(x, 27, 5, G),
        d.patch(x, 27, 3, (_, B) => G(_, 1).add(new Vector3(0, -0.046 * B, 0))),
        d.patch(y, 27, 5, (_, B) => G(_, B).add(new Vector3(0, -0.046, 0))),
        d.trim($, 0.012, (_) => G(0.301 + 0.398 * _, 1).add(new Vector3(0, -0.021, 0.002)), 13),
        d.trim(x, 0.014, (_) =>
          k1(f1 - 0.059 - 0.059 * _, -0.118 + 0.802 * _).add(new Vector3(0, 0.013, 0.016)),
        ),
        d.trim(y, 0.008, (_) =>
          k1(f1 - 0.055 - 0.065 * _, 0.012 + 0.757 * _).add(new Vector3(0, 0.013, 0.016)),
        ));
    }
    d.patch(x, 38, 4, (R, A) => O1(0.862 * (R * 2 - 1), 0.176 + 0.162 * A, 0.025));
    const U = (R, A, G, _, B, r1) => {
      d.add(R, new CylinderGeometry(_, _, B, 24).rotateX(Math.PI / 2).translate(A, G, r1));
    };
    if (n)
      for (const R of SIDES)
        (U(k, R * 0.085, 0.215, 0.075, 0.174, TAIL + 0.006),
          U(y, R * 0.085, 0.215, 0.063, 0.06, TAIL + 0.067));
    else if (r) {
      d.patch(k, 18, 3, (R, A) => O1((R * 2 - 1) * (0.507 + 0.099 * A), 0.141 + 0.119 * A, 0.046));
      for (let R = -2; R <= 2; R++) C(x, R * 0.158 - 0.05, R * 0.158 + 0.05, 0.199, 0.039, 0.058);
    } else
      for (const R of SIDES)
        (C(k, R * 0.461, R * 0.747, 0.255, 0.079, 0.042), C(y, R * 0.481, R * 0.729, 0.255, 0.059, 0.053));
  }
  for (const C of SIDES) {
    const W = t ? 0.601 : 0.39;
    d.patch(N, 8, 2, (U, R) => O1(C * (0.476 + 0.096 * U), W + 0.026 * R, 0.026));
  }
  (d.patch(x, 18, 3, (C, W) => {
    const U = (2 * C - 1) * (0.314 + 0.068 * Math.sin(Math.PI * W));
    return O1(U, 0.32 + 0.24 * W, 0.012);
  }),
    d.box(y, 0, 0.438, TAIL + 0.064, 0.535, 0.146, 0.023),
    d.add(j, new PlaneGeometry(0.508, 0.113).translate(0, 0.438, TAIL + 0.077)));
  for (const C of SIDES) d.box(z, 0.205 * C, 0.514, TAIL + 0.082, 0.035, 0.006, 0.007);
  if (t) {
    let C = function (U, R) {
      const A = smoothstep(Math.abs(U), 0.701, 0.864);
      return O1(U, lerp(0.131 + 0.067 * A, W(U), R), 0.078 - 0.052 * R - 0.074 * A * (1 - R));
    };
    (d.patch(x, 36, 5, (U, R) => {
      const A = 1.394 * (U - 0.5);
      return d1(A, 0.891 + 0.086 * R + 0.009 * (A / 0.7) ** 6, -0.105 + 0.167 * R);
    }),
      d.patch(x, 36, 4, (U, R) => {
        const A = 1.394 * (U - 0.5);
        return d1(A, 0.91 + 0.069 * R + 0.009 * (A / 0.7) ** 6, 0.004 + 0.058 * R);
      }),
      d.trim(x, 0.012, (U) => d1(1.394 * (U - 0.5), 0.977 + 0.009 * (2 * U - 1) ** 6, 0.062), 32),
      d.trim($, 0.009, (U) => d1(0.466 * (U - 0.5), 0.901, 0.015), 8));
    const W = (U) =>
      0.348 + 0.072 * smoothstep(Math.abs(U), 0.275, 0.402) - 0.177 * smoothstep(Math.abs(U), 0.644, 0.854);
    (d.patch(x, 50, 5, (U, R) => C((U * 2 - 1) * 0.855, R)),
      d.patch(y, 28, 2, (U, R) => {
        const A = C((U * 2 - 1) * 0.855, 0);
        return ((A.z -= R * 0.31), A);
      }),
      d.trim(X, 0.008, (U) => C((U * 2 - 1) * 0.843, 1), 40),
      d.trim(x, 0.024, (U) => C((U * 2 - 1) * 0.856, 0), 40));
    for (let U = -2; U <= 2; U++) d.box(y, 0.163 * U, 0.218, TAIL + 0.049, 0.019, 0.192, 0.083, -0.03 * U);
    for (const U of SIDES) {
      const R = 0.595 * U;
      d.patch(y, 8, 3, (G, _) => {
        const B = C(U * (0.335 + 0.381 * G), 0.066 + 0.78 * _);
        return ((B.z += 0.011), B);
      });
      const A = new TorusGeometry(0.078, 0.009, 8, 24).scale(1.058, 1, 1);
      (d.add(k, A.translate(R, 0.227, TAIL + 0.088)),
        d.add(
          X,
          new CylinderGeometry(0.085, 0.085, 0.14, 26, 1, true)
            .rotateX(Math.PI / 2)
            .scale(1.058, 1, 1)
            .translate(R, 0.227, TAIL + 0.017),
        ),
        d.add(y, new CircleGeometry(0.078, 24).scale(1.058, 1, 1).translate(R, 0.227, TAIL + 0.077)));
    }
  }
  if ((d.build(g), !t))
    for (const C of g.children) {
      const W = C.geometry,
        U = W.getAttribute('position');
      for (let R = 0; R < U.count; R++) U.setXYZ(R, U.getX(R) * s, U.getY(R) + f, v(U.getZ(R)));
      W.computeVertexNormals();
    }
  const h1 = new BodyKit();
  function i1(C, W, U = 32) {
    for (let R = 1; R < W.length; R++) {
      const [A, G] = W[R - 1],
        [_, B] = W[R];
      h1.patch(
        C,
        U,
        1,
        (r1, P1) =>
          new Vector3(
            lerp(A, _, P1),
            Math.cos(TAU * r1) * lerp(G, B, P1),
            Math.sin(TAU * r1) * lerp(G, B, P1),
          ),
      );
    }
  }
  (i1(y, [
    [-0.116, 0.264],
    [-0.132, 0.326],
    [-0.101, 0.36],
    [0.101, 0.36],
    [0.132, 0.326],
    [0.136, 0.269],
  ]),
    i1(X, [
      [0.136, 0.275],
      [0.136, 0.256],
      [0.061, 0.256],
      [0.061, 0],
    ]),
    i1(k, [
      [0.138, 0.271],
      [0.138, 0.266],
    ]),
    i1(x, [
      [0.136, 0.264],
      [0.073, 0.21],
      [0.073, 0.086],
    ]),
    i1(x, [
      [0.122, 0.056],
      [0.122, 0],
    ]),
    i1(
      k,
      [
        [0.124, 0.034],
        [0.124, 0.029],
      ],
      16,
    ),
    h1.box(x, 0.085, 0.14, 0, 0.034, 0.113, 0.067));
  const C1 = r ? 6 : a ? 10 : 5;
  for (let C = 0; C < C1; C++) {
    const W = (C * TAU) / C1;
    for (const U of a || n ? [0] : SIDES) {
      const R = W + (r ? 0.136 : 0.27) * U + (n ? 0.151 : 0),
        A = new Vector3(0.113, 0.038 * Math.cos(W), 0.038 * Math.sin(W)),
        G = new Vector3(0.13, 0.267 * Math.cos(R), 0.267 * Math.sin(R)),
        _ = new BoxGeometry(0.036, r ? 0.046 : n ? 0.064 : 0.026, A.distanceTo(G));
      _.lookAt(G.clone().sub(A));
      const B = A.lerp(G, 0.5);
      (h1.add(a || r ? k : x, _.translate(B.x, B.y, B.z)),
        h1.trim(
          n ? k : X,
          n ? 0.009 : 0.004,
          (r1) =>
            new Vector3(
              0.133 + 0.017 * r1,
              lerp(0.035 * Math.cos(W), G.y, r1),
              lerp(0.035 * Math.sin(W), G.z, r1),
            ),
          2,
        ));
    }
  }
  const y1 = new Group();
  h1.build(y1);
  const B1 = [];
  for (const C of SIDES)
    for (const W of SIDES) {
      const U = new Group();
      U.position.set(C * 0.838 * s, u, v(W * AXLE));
      const R = y1.clone();
      (R.scale.set(C * s, u / 0.36, u / 0.36), U.add(R), g.add(U), B1.push(R));
    }
  return {
    group: g,
    setColor(C) {
      P.color.setHex(C);
    },
    update(C, W, U, R) {
      for (const A of B1) {
        A.rotation.x -= (C * R) / u;
        const G = A.parent;
        G.position.z < 0 && (G.rotation.y = -W * 0.38);
      }
      (N.color.setHex(C < 0 ? 15792383 : 5724775),
        (J.opacity = U ? 0.98 : 0.37),
        S.color.setHex(U ? 16724787 : 16126500),
        T.color.setHex(U ? 16773092 : 16757348),
        $.color.setHex(U ? 16728371 : 5638166));
    },
  };
}
