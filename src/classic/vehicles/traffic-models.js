import {
  AdditiveBlending,
  BufferGeometry,
  CanvasTexture,
  Color,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  MathUtils,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshPhongMaterial,
  PlaneGeometry,
  SRGBColorSpace,
  Vector3,
} from 'three';
import { courseKey, inTunnel, roadFrame } from '../../game/route';
import { SIDES, WHITE } from '../../lib/consts.js';

export const BLACK = 1053723;

export const CHROME = 11385030;

export const GLASS = 1780027;

export const PLATE_ORDER = ['sedan', 'hatch', 'suv', 'van', 'bus', 'truck', 'taxi'];

export let atlasCache;

export function trafficAtlas() {
  if (atlasCache) return atlasCache;
  const i = document.createElement('canvas').getContext('2d');
  ((i.canvas.width = 512),
    (i.canvas.height = 512),
    (i.fillStyle = '#fff'),
    i.fillRect(0, 0, 512, 512),
    (i.textAlign = 'center'),
    (i.textBaseline = 'middle'));
  const e = (n, r, a, o, s = 44) => {
    const f = (n % 2) * 256,
      c = Math.floor(n / 2) * 64;
    ((i.fillStyle = r),
      i.fillRect(f, c, 256, 64),
      (i.fillStyle = a),
      (i.font = '900 ' + s + 'px "Pretendard Variable", "Noto Sans CJK KR", sans-serif'),
      i.fillText(o, f + 128, c + 33, 218));
  };
  ([
    '32가 4178',
    '14마 2315',
    '56하 8312',
    '87러 5398',
    '충북 70자 1088',
    '충북 82아 4253',
    '충북 31바 1482',
  ].forEach((n, r) => {
    (e(r, r < 4 ? '#f2f1e7' : '#ffbc2c', '#1c2635', n),
      r < 4 && ((i.fillStyle = '#214984'), i.fillRect((r % 2) * 256, Math.floor(r / 2) * 64, 13, 64)));
  }),
    e(7, '#13191f', '#ffbb37', '88  서충주', 47),
    e(8, '#064269', '#ffffff', '충주 ↔ 서충주', 39),
    e(9, '#fff8e4', '#bd302b', '충 주 사 과', 44),
    e(10, '#ffd03a', '#151721', 'TAXI', 52),
    e(11, '#11445b', '#fffde9', '충주 시내버스', 37),
    i.save(),
    i.scale(4, 1));
  const t = i.createRadialGradient(32, 416, 0, 32, 416, 30);
  return (
    t.addColorStop(0, '#ffffff'),
    t.addColorStop(0.18, '#ffffff85'),
    t.addColorStop(0.45, '#ffffff30'),
    t.addColorStop(1, '#ffffff00'),
    i.clearRect(0, 384, 64, 64),
    (i.fillStyle = t),
    i.fillRect(0, 384, 64, 64),
    i.restore(),
    (atlasCache = new CanvasTexture(i.canvas)),
    (atlasCache.colorSpace = SRGBColorSpace),
    (atlasCache.anisotropy = 4),
    atlasCache
  );
}

export let QuadSoup = class {
  position = [];
  indices = [];
  color = [];
  uv = [];
  quad(e, t, n, r, a = WHITE, o = a, s = -1) {
    const f = this.position.length / 3;
    (this.position.push(...e, ...t, ...n, ...r), this.indices.push(f, f + 1, f + 2, f, f + 2, f + 3));
    const c = new Color(a),
      u = o === a ? c : new Color(o);
    if ((this.color.push(c.r, c.g, c.b, c.r, c.g, c.b, u.r, u.g, u.b, u.r, u.g, u.b), s < 0))
      for (let l = 0; l < 4; l++) this.uv.push(0.75, 0.06);
    else {
      const l = (s % 2) * 0.5,
        h = 1 - Math.floor(s / 2) * 0.125;
      this.uv.push(l + 0.006, h - 0.119, l + 0.494, h - 0.119, l + 0.494, h - 0.006, l + 0.006, h - 0.006);
    }
  }
  end(e, t, n, r, a, o = WHITE, s = -1) {
    const f = (Math.sign(n) * r) / 2;
    this.quad(
      [e - f, t - a / 2, n],
      [e + f, t - a / 2, n],
      [e + f, t + a / 2, n],
      [e - f, t + a / 2, n],
      o,
      o,
      s,
    );
  }
  side(e, t, n, r, a, o = WHITE, s = -1) {
    const f = (Math.sign(e) * r) / 2;
    this.quad(
      [e, t - a / 2, n + f],
      [e, t - a / 2, n - f],
      [e, t + a / 2, n - f],
      [e, t + a / 2, n + f],
      o,
      o,
      s,
    );
  }
  box(e, t, n, r, a, o, s = WHITE) {
    const f = (c) => [
      [e - r / 2, c, n - o / 2],
      [e + r / 2, c, n - o / 2],
      [e + r / 2, c, n + o / 2],
      [e - r / 2, c, n + o / 2],
    ];
    (this.join(f(t - a / 2), f(t + a / 2), s), this.quad(...f(t + a / 2), s), this.quad(...f(t - a / 2), s));
  }
  join(e, t, n = WHITE, r = n) {
    for (let a = 0; a < e.length; a++) {
      const o = (a + 1) % e.length;
      this.quad(e[a], e[o], t[o], t[a], n, r);
    }
  }
  geometry() {
    const e = new BufferGeometry();
    return (
      e.setAttribute('position', new Float32BufferAttribute(this.position, 3)),
      e.setAttribute('color', new Float32BufferAttribute(this.color, 3)),
      e.setAttribute('uv', new Float32BufferAttribute(this.uv, 2)),
      e.setIndex(this.indices),
      e.computeVertexNormals(),
      e
    );
  }
};

export class VehicleKit {
  paint = new QuadSoup();
  detail = new QuadSoup();
  headlights = new QuadSoup();
  tails = new QuadSoup();
  wheels(e, t, n, r) {
    const a = this.detail;
    for (const o of SIDES)
      for (const s of [n, r]) {
        const f = (c, u, l) => {
          const h = (c * Math.PI) / 8;
          return [o * (e + l), t + Math.sin(h) * t * u, s + Math.cos(h) * t * u];
        };
        for (let c = 0; c < 16; c++) {
          const u = (l, h, p, v, g) => {
            a.quad(f(c, l, h), f(c + 1, l, h), f(c + 1, p, v), f(c, p, v), g);
          };
          (c < 8 && (u(1.02, 0.019, 1.109, 0.019, 1251100), u(1.109, 0.019, 1.176, 0.009, 3422790)),
            u(1, -0.185, 1, 0.016, 1052693),
            u(1, 0.016, 0.88, 0.043, 1513502),
            u(0.88, 0.043, 0.66, 0.043, BLACK),
            u(0.66, 0.043, 0.59, 0.048, CHROME),
            u(0.59, 0.048, 0.2, 0.05, c % 2 ? 3356999 : 9410979),
            u(0.2, 0.05, 0, 0.05, 4475995));
        }
      }
  }
  plate(e, t, n) {
    this.detail.end(0, t, n, 0.525, 0.135, WHITE, PLATE_ORDER.indexOf(e));
  }
  mirrors(e, t, n) {
    for (const r of SIDES)
      (this.detail.box(r * e, t - 0.045, n, 0.21, 0.055, 0.067, BLACK),
        this.paint.box(r * (e + 0.107), t, n, 0.17, 0.119, 0.117),
        this.detail.end(r * (e + 0.107), t, n + 0.061, 0.14, 0.084, GLASS));
  }
}

export function buildCar(i, e) {
  const { paint: t, detail: n, headlights: r, tails: a } = i,
    o = e === 'van',
    s = e === 'suv',
    f = e === 'sedan' || e === 'taxi',
    c = o ? 0.972 : s ? 0.95 : e === 'hatch' ? 0.861 : 0.9,
    u = o ? 2.47 : 2.22,
    l = o ? 1.08 : s ? 1.03 : f ? 0.882 : 0.93,
    h = o ? 1.985 : s ? 1.76 : f ? 1.458 : 1.538,
    p = o ? 0.378 : s ? 0.39 : 0.334,
    v = (N, j, O, Z) => [
      [-j + Z, N, -O],
      [j - Z, N, -O],
      [j, N, -O + Z],
      [j, N, O - Z],
      [j - Z, N, O],
      [-j + Z, N, O],
      [-j, N, O - Z],
      [-j, N, -O + Z],
    ],
    g = v(0.19, c - 0.08, u - 0.055, 0.125),
    d = v(0.31, c - 0.014, u, 0.13),
    m = v(l - 0.105, c, u, 0.134),
    w = v(l, c - 0.057, u - 0.09, 0.174);
  (n.join(g, d, s || o ? BLACK : 3158331),
    t.join(d, m, 12171968, WHITE),
    t.join(m, w),
    t.quad(w[0], w[1], w[2], w[7]),
    t.quad(w[2], w[3], w[6], w[7]),
    t.quad(w[3], w[4], w[5], w[6]));
  const P = o ? -1.96 : s ? -1.27 : -1.12,
    b = o ? -1.37 : -0.44,
    x = o ? 2.22 : s ? 1.76 : f ? 0.888 : 1.65,
    y = o ? 2.37 : f ? 1.71 : 2.07,
    X = c - 0.105,
    k = c - (o ? 0.179 : 0.253),
    S = (N, j, O, Z) => [
      [-j, N, O],
      [j, N, O],
      [j, N, Z],
      [-j, N, Z],
    ],
    T = S(l, X, P, y),
    H = S(h - 0.058, k, b, x),
    z = S(h, k - 0.09, b + 0.087, x - 0.089);
  n.join(T, H, 1120545, 4545139);
  for (const N of SIDES) {
    const j = N < 0 ? P : y,
      O = N < 0 ? b : x,
      Z = (E, q) => [
        E * MathUtils.lerp(X, k, q),
        MathUtils.lerp(l, h - 0.058, q),
        MathUtils.lerp(j, O, q) + N * 0.011,
      ];
    for (const E of SIDES) t.quad(Z(E, 0), Z(E * 0.919, 0), Z(E * 0.919, 1), Z(E, 1));
    if (
      (n.quad(Z(-0.92, 0.879), Z(0.92, 0.879), Z(0.92, 1), Z(-0.92, 1), 1384753, 1120547),
      n.quad(Z(-0.92, 0), Z(0.92, 0), Z(0.92, 0.066), Z(-0.92, 0.066), BLACK),
      N > 0)
    ) {
      const q = MathUtils.lerp(j, O, 0.086) + 0.019;
      a.end(0, MathUtils.lerp(l, h - 0.058, 0.086), q, 0.339, 0.024);
    }
  }
  (t.join(H, z), t.quad(z[0], z[1], z[2], z[3]));
  for (const N of SIDES) {
    const j = N * (c + 0.004),
      O = f ? 0.229 : 0.05,
      Z = (Q, p1, g1, z1) => {
        (z1 === WHITE ? t : n).quad(
          [N * (X + 0.008), l, Q],
          [N * (X + 0.008), l, Q + g1],
          [N * (k + 0.008), h - 0.05, p1 + g1],
          [N * (k + 0.008), h - 0.05, p1],
          z1,
        );
      };
    (Z(P, b, 0.064, WHITE),
      Z(O, O + 0.055, 0.1, BLACK),
      Z(y - (f ? 0.195 : 0.15), x - 0.15, 0.15, WHITE),
      f || Z(x - 0.42, x - 0.41, 0.083, BLACK),
      n.box(N * X, l + 0.013, (y + P) / 2, 0.03, 0.024, y - P, s ? CHROME : BLACK),
      n.side(j, l - 0.175, O, 0.018, l - 0.42, 4475223));
    for (const Q of [O - 0.22, f ? 1.08 : 1.28]) n.side(j, l - 0.175, Q, 0.182, 0.039, CHROME);
    (n.side(j, 0.34, 0, 2, 0.041, s ? CHROME : 3554632),
      (s || o) && n.box(N * (k - 0.08), h + 0.024, (b + x) / 2, 0.056, 0.054, x - b - 0.12, 3619911));
    const E = l - 0.211;
    n.side(j, 0.29, 0, 1.83, 0.095, BLACK);
    const q = N * (c - 0.328);
    (n.end(q, E, -u - 0.01, 0.39, 0.136, BLACK),
      r.end(q, E + 0.017, -u - 0.015, 0.36, 0.066, 15529727),
      r.end(q + N * 0.166, E - 0.021, -u - 0.018, 0.026, 0.085),
      n.end(N * (c - 0.245), 0.417, -u - 0.012, 0.17, 0.113, BLACK),
      r.end(N * (c - 0.245), 0.417, -u - 0.015, 0.111, 0.035));
    const K = l - 0.207,
      n1 = N * (c - 0.309);
    (n.end(n1, K, u + 0.008, 0.35, 0.162, 3610655),
      a.end(n1, K + 0.024, u + 0.013, 0.327, 0.069),
      a.end(n1 + N * 0.13, K - 0.023, u + 0.014, 0.052, s ? 0.17 : 0.094),
      n.end(N * (c - 0.231), 0.334, u + 0.01, 0.16, 0.033, 15415086),
      f || a.side(j, K - 0.039, u - 0.228, 0.132, 0.19));
    for (const Q of SIDES) {
      const p1 = Q > 0 ? a : r,
        g1 = Q > 0 ? K + 0.024 : E + 0.017,
        z1 = (q1, a1) => [N * (c - 0.13 + q1 * 0.134), a1, Q * (u + 0.004 - 0.134 * q1)];
      p1.quad(z1(0, g1 - 0.025), z1(1, g1 - 0.025), z1(1, g1 + 0.025), z1(0, g1 + 0.025));
    }
    f &&
      (n.end(N * 0.535, 0.251, u - 0.022, 0.182, 0.071, CHROME),
      n.end(N * 0.535, 0.246, u - 0.017, 0.155, 0.042, BLACK));
  }
  (f || t.box(0, h - 0.048, x + 0.02, k * 2 + 0.075, 0.071, 0.153),
    n.end(0, 0.5, -u - 0.006, 0.934, 0.305, BLACK),
    n.end(0, 0.479, u + 0.012, 0.574, 0.179, 3620167),
    n.end(0, 0.34, u + 0.013, 0.986, 0.019, s ? CHROME : BLACK));
  for (let N = 0; N < 4; N++) n.end(0, 0.379 + 0.085 * N, -u - 0.011, 0.871, 0.017, 6582916);
  if (
    (f ? a.end(0, l - 0.18, u + 0.012, 1.11, 0.025) : n.end(0, l - 0.24, u + 0.013, 0.641, 0.038, CHROME),
    i.plate(e, 0.512, -u - 0.02),
    i.plate(e, 0.479, u + 0.017),
    i.mirrors(c, l + 0.07, P + 0.23),
    i.wheels(c, p, o ? -1.6 : -1.375, o ? 1.604 : 1.4),
    e === 'taxi')
  ) {
    n.box(0, h + 0.082, 0.11, 0.546, 0.156, 0.242, 16759338);
    for (const N of SIDES)
      (r.end(0, h + 0.082, 0.11 + N * 0.124, 0.496, 0.126, WHITE, 10),
        n.side(N * (c + 0.009), l - 0.314, 0, 1.91, 0.074, 16756248));
  }
}

export function buildBus(i) {
  const { paint: e, detail: t, headlights: n, tails: r } = i,
    a = 1.107;
  (t.box(0, 1.68, 0, 2.214, 2.855, 8.94, 14411757),
    e.box(0, 0.783, 0, 2.221, 0.997, 8.948),
    t.box(0, 3.182, 0.51, 1.67, 0.18, 4.84, CHROME),
    t.end(0, 2.108, -4.476, 2.129, 1.702, BLACK),
    t.end(0, 1.964, -4.48, 2.045, 1.287, 2373712),
    n.end(0, 2.773, -4.484, 1.788, 0.343, WHITE, 7),
    t.end(0, 2.31, 4.477, 2.048, 1.194, GLASS),
    r.end(0, 2.989, 4.477, 0.82, 0.045),
    n.end(0, 2.383, 4.481, 1.465, 0.391, WHITE, 7));
  for (const o of SIDES) {
    const s = o * (a + 0.01);
    for (let f = 0; f < 7; f++) {
      const c = -3.744 + 1.248 * f,
        u = o === 1 && (f === 0 || f === 3);
      (t.side(s, u ? 1.61 : 2.121, c, 1.236, u ? 2.47 : 1.36, BLACK),
        t.side(s + 0.004 * o, 2.121, c, 1.151, 1.161, 1847628),
        u
          ? (t.side(s + 0.005 * o, 0.964, c, 1.133, 0.974, GLASS),
            t.side(s + 0.008 * o, 1.61, c, 0.098, 2.47, BLACK))
          : t.side(s + 0.008 * o, 2.478, c, 1.158, 0.025, 6716564));
    }
    (t.side(s, 1.318, -1.87, 2.46, 0.116, 1090213),
      t.side(s, 1.318, 2.492, 3.69, 0.116, 1090213),
      t.side(s, 1.05, -1.859, 2.3, 0.439, WHITE, 8),
      t.side(s, 1.05, 2.387, 2.197, 0.439, WHITE, 11),
      t.box(o * 0.936, 0.766, -4.478, 0.29, 0.391, 0.04, BLACK),
      n.end(o * 0.936, 0.793, -4.5, 0.254, 0.165),
      n.end(o * 0.936, 0.646, -4.5, 0.254, 0.038),
      t.end(o * 0.975, 0.85, 4.479, 0.2, 0.847, BLACK),
      r.end(o * 0.975, 0.954, 4.487, 0.122, 0.561),
      t.box(o * 1.108, 2.264, -4.176, 0.123, 0.473, 0.228, BLACK));
    for (const f of [-4.18, -1.195, 1.716, 4.18]) n.side(s + 0.005 * o, 0.488, f, 0.128, 0.062, 16747031);
  }
  for (let o = 0; o < 6; o++) t.end(0, 0.886 + o * 0.107, 4.477, 1.508, 0.062, 3751495);
  (t.end(0, 0.712, -4.478, 1.261, 0.15, CHROME), t.end(0, 1.244, -4.485, 2.084, 0.042, CHROME));
  for (const o of [-0.45, 0.45])
    t.quad(
      [o - 0.42, 1.428, -4.49],
      [o - 0.417, 1.394, -4.49],
      [o + 0.347, 1.51, -4.49],
      [o + 0.35, 1.544, -4.49],
      BLACK,
    );
  (t.end(0, 0.294, 4.482, 2.209, 0.088, 3619906),
    t.end(0, 0.294, -4.482, 2.209, 0.088, 3619906),
    i.plate('bus', 0.444, 4.484),
    i.plate('bus', 0.514, -4.482),
    i.wheels(a, 0.46, -2.802, 2.509));
}

export function buildTruck(i) {
  const { paint: e, detail: t, headlights: n, tails: r } = i;
  (e.box(0, 1.3, -2.11, 1.925, 2.005, 2.111),
    t.box(0, 0.461, 0.476, 1.637, 0.387, 5.149, BLACK),
    t.box(0, 1.923, 1.112, 2.168, 2.287, 4.071, 15264492),
    t.quad(
      [-0.928, 1.351, -3.169],
      [0.928, 1.351, -3.169],
      [0.928, 2.18, -3.169],
      [-0.928, 2.18, -3.169],
      1517363,
      4610158,
    ));
  for (const a of SIDES) {
    const o = 0.875 * a;
    e.quad([o, 2.292, -2.78], [o, 2.292, -1.071], [o, 3.015, -1.071], [o, 2.671, -2.287]);
  }
  (e.quad([-0.875, 2.292, -2.78], [0.875, 2.292, -2.78], [0.875, 2.671, -2.287], [-0.875, 2.671, -2.287]),
    e.quad([-0.875, 2.671, -2.287], [0.875, 2.671, -2.287], [0.875, 3.015, -1.071], [-0.875, 3.015, -1.071]),
    t.end(0, 0.786, -3.174, 1.179, 0.4, BLACK));
  for (let a = 0; a < 3; a++) t.end(0, 0.655 + a * 0.121, -3.178, 1.122, 0.032, CHROME);
  (t.box(0, 0.411, -3.106, 1.972, 0.29, 0.149, CHROME), t.end(0, 1.94, 3.152, 2.13, 2.104, CHROME));
  for (const a of SIDES) {
    (t.side(a * 0.969, 1.774, -2.192, 1.76, 0.789, GLASS),
      t.side(a * 0.97, 1.187, -1.556, 0.233, 0.057, BLACK),
      t.end(a * 0.777, 0.799, -3.179, 0.331, 0.261, BLACK),
      n.end(a * 0.777, 0.841, -3.185, 0.268, 0.135),
      t.end(a * 0.524, 1.953, 3.157, 0.98, 2.03, 14213351),
      t.box(a * 0.268, 1.925, 3.173, 0.049, 2.109, 0.046, 5265767));
    for (const o of [1.11, 1.875, 2.678])
      (t.end(a * 0.979, o, 3.166, 0.147, 0.081, 5858161), t.side(a * 1.091, o, 2.974, 0.295, 0.076, CHROME));
    (t.end(a * 0.524, 1.017, 3.165, 0.88, 0.082, 14040358),
      t.end(a * 0.706, 0.579, 3.159, 0.641, 0.204, BLACK),
      r.end(a * 0.706, 0.579, 3.167, 0.512, 0.122));
    for (const o of [-0.881, 3.096]) t.side(a * 1.089, 1.921, o, 0.081, 2.279, CHROME);
    for (const o of [0.834, 3.023]) t.side(a * 1.087, o, 1.116, 4.038, 0.079, CHROME);
    (t.side(a * 1.088, 1.935, 1.116, 2.968, 0.769, WHITE, 9),
      t.side(a * 1.09, 1.372, 1.116, 3.945, 0.11, 4426592),
      t.side(a * 1.088, 1.247, 1.116, 3.945, 0.066, 13971751));
  }
  (t.end(0, 2.424, 3.197, 1.742, 0.385, WHITE, 9),
    i.mirrors(0.97, 1.83, -2.921),
    i.plate('truck', 0.447, -3.192),
    i.plate('truck', 0.561, 3.168),
    i.wheels(1.056, 0.411, -2.246, 1.899));
}

export function buildVehicle(i) {
  const e = new VehicleKit();
  i === 'bus' ? buildBus(e) : i === 'truck' ? buildTruck(e) : buildCar(e, i);
  const t = i === 'bus' ? 9 : i === 'truck' ? 6.4 : i === 'van' ? 5 : 4.5,
    n = new QuadSoup(),
    r = t / 2 + 0.032,
    a = i === 'bus' || i === 'truck',
    o = i === 'bus' ? 0.936 : a ? 0.777 : 0.6,
    s = a || i === 'suv' || i === 'van' ? 0.81 : 0.69;
  for (const l of SIDES) {
    (n.end(l * o, s, -r, 1.68, 1.42, 16774364, 12), n.end(l * o, 0.83, r, 1.17, 1.02, 12326411, 12));
    const h = l * o;
    n.quad(
      [h - 1.5, 0.033, -r],
      [h + 1.5, 0.033, -r],
      [h + 2.1, 0.037, -r - 9],
      [h - 2.1, 0.037, -r - 9],
      7630162,
      5328710,
      12,
    );
  }
  const f = new PlaneGeometry(i === 'bus' || i === 'truck' ? 2.32 : 2.06, t, 6, 8);
  (f.rotateX(-Math.PI / 2), f.translate(0, 0.022, 0));
  const c = [],
    u = f.getAttribute('uv');
  for (let l = 0; l < u.count; l++) {
    const h = Math.min(1, (0.5 - Math.abs(u.getX(l) - 0.5)) * 5, (0.5 - Math.abs(u.getY(l) - 0.5)) * 6);
    c.push(0, 0, 0, 0.72 * h);
  }
  return (
    f.setAttribute('color', new Float32BufferAttribute(c, 4)),
    {
      paint: e.paint.geometry(),
      trim: e.detail.geometry(),
      front: e.headlights.geometry(),
      rear: e.tails.geometry(),
      shadow: f,
      halos: n.geometry(),
    }
  );
}

export const modelCache = new Map();

export function createVehicle(i, e) {
  const t = modelCache.get(i) ?? buildVehicle(i);
  modelCache.set(i, t);
  const n = new Group();
  n.name = 'traffic-' + i;
  const r = {
      side: DoubleSide,
      vertexColors: true,
    },
    a = new Mesh(
      t.paint,
      new MeshPhongMaterial({
        ...r,
        color: e,
        specular: 9343129,
        shininess: 62,
      }),
    ),
    o = new Mesh(
      t.trim,
      new MeshPhongMaterial({
        ...r,
        map: trafficAtlas(),
        specular: 3619396,
        shininess: 41,
      }),
    );
  a.castShadow = o.castShadow = true;
  const s = new MeshBasicMaterial({
      ...r,
      map: trafficAtlas(),
    }),
    f = new MeshBasicMaterial(r),
    c = new MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      depthWrite: false,
    }),
    u = new Mesh(
      t.halos,
      new MeshBasicMaterial({
        map: trafficAtlas(),
        vertexColors: true,
        opacity: 0.65,
        transparent: true,
        fog: false,
        depthWrite: false,
        blending: AdditiveBlending,
      }),
    );
  n.add(u, a, o, new Mesh(t.front, s), new Mesh(t.rear, f), new Mesh(t.shadow, c));
  function l(h, p, v = true) {
    ((u.visible = h && v),
      s.color.setHex(h ? 16775911 : 14212321),
      f.color.setHex(p ? 16726568 : h ? 15603992 : 11147035));
  }
  return (
    l(false, false),
    {
      group: n,
      update: l,
    }
  );
}

export function createTrafficView(i) {
  const e = new Map(),
    t = new Vector3(0, 1, 0),
    n = new Matrix4();
  return (r, a, o) => {
    const s = r.traffic;
    s.advance(r.distance, r.offset, courseKey, 0);
    for (const f of e.values()) for (const { group: c } of f) c.visible = false;
    for (const f of s.vehicles) {
      if (f.gap < -90 || f.gap > 485) continue;
      const c = f.kind + f.color,
        u = e.get(c) ?? [];
      let l = u.find((d) => !d.group.visible);
      l || ((l = createVehicle(f.kind, f.color)), u.push(l), e.set(c, u), i.add(l.group));
      const { group: h } = l,
        { position: p, forward: v, right: g } = roadFrame(f.distance, f.direction < 0);
      ((h.visible = true),
        h.position.copy(p).addScaledVector(g, f.offset),
        (h.position.y += 0.01),
        h.quaternion.setFromRotationMatrix(
          n.lookAt(p, v.multiplyScalar(f.direction).applyAxisAngle(t, -f.yaw).add(p), t),
        ),
        l.update(a === 'night' || o !== 'clear' || inTunnel(f.distance), f.braking, Math.abs(f.gap) < 125));
    }
  };
}
