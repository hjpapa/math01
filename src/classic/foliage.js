import {
  BufferGeometry,
  CanvasTexture,
  Color,
  DataTexture,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  InstancedMesh,
  LOD,
  LinearFilter,
  LinearMipmapLinearFilter,
  MathUtils,
  MeshLambertMaterial,
  Object3D,
  RepeatWrapping,
  SRGBColorSpace,
  Vector3,
} from 'three';
import { isUrbanStyle } from '../game/route.js';
import { TAU } from '../lib/consts.js';
import { cell, cellKey } from './tin.js';
const { PI, cos, sin } = Math;

export let foliageCache;

export function foliageAtlas() {
  if (foliageCache) return foliageCache;
  const i = document.createElement('canvas').getContext('2d');
  i.canvas.width = i.canvas.height = 1024;
  let e = 712;
  const t = () => MathUtils.seededRandom(e++),
    n = (a, o, s, f) => {
      i.fillStyle = 'rgb(' + [Math.floor(f * a), Math.floor(f * o), Math.floor(f * s)] + ')';
    },
    r = (a, o, s, f, c) => {
      ((i.strokeStyle = i.fillStyle),
        (i.lineWidth = c),
        i.beginPath(),
        i.moveTo(a, o),
        i.lineTo(s, f),
        i.stroke());
    };
  for (let a = 0; a < 285; a++) {
    const o = t() * TAU,
      s = Math.sqrt(t()) * 190,
      f = 254 + s * cos(o),
      c = 252 + s * sin(o),
      u = 0.63 + t() * 0.76 + 0.39 * (1 - c / 260);
    (n(53, 38, 25, 0.93), r(252, 420, f, c, 1.5));
    for (let l = 0; l < 145; l++) {
      const h = t() * TAU,
        p = 56 * t() ** 0.71,
        v = f + p * cos(h),
        g = c + p * sin(h),
        d = u * (0.44 + t() * 0.92 + (0.38 * (c - g)) / 56);
      (n(75, 102, 40, d), i.beginPath(), i.ellipse(v, g, 2 + t() * 3, 2 + t() * 8, h, 0, TAU), i.fill());
    }
  }
  for (let a = 0; a < 98; a++) {
    const o = a / 98,
      s = 768 + (t() - 0.5) * 450 * o,
      f = 40 + 330 * o + t() * 36,
      c = 0.74 + t() * 0.72;
    (n(54, 38, 32, 1), r(768, Math.max(20, f - 102), s, f, 3));
    for (let u = 0; u < 120; u++) {
      const l = t(),
        h = 768 + l * (s - 768) + (t() - 0.5) * 48,
        p = f - 94 * (1 - l) + t() * 34,
        v = 16 + t() * 35;
      (n(53, 78, 52, c * (0.42 + t() * 0.85 + 0.32 * l)),
        r(h, p, h + (h < 768 ? -1 : 1) * v * 0.6, p + v, t() * 3 + 1));
    }
  }
  for (let a = 0; a < 1550; a++) {
    const o = 40 + t() * 938,
      s = 881 + t() * 140,
      f = 40 + t() ** 2 * 297,
      c = (t() - 0.5) * f * 0.54;
    (n(132, 142, 66, 0.26 + t() * 0.86),
      i.beginPath(),
      i.moveTo(o, s),
      i.quadraticCurveTo(o + c * 0.22, s - f * 0.82, o + c, s - f),
      i.lineTo(o + 6, s),
      i.fill(),
      f > 265 &&
        t() > 0.65 &&
        (n(228, 199, 114, 0.62 + t() * 0.46), r(o + c, s - f, o + c * 1.15, s - f - 25, 6)));
  }
  return ((i.fillStyle = '#fff'), i.fillRect(964, 516, 56, 56), (foliageCache = i.canvas));
}

export function plantGeometry(i, e, t = false) {
  const n = [],
    r = [],
    a = [],
    o = [],
    s = (h, p, v, g) => {
      (n.push(h.x, h.y, h.z), r.push(v, 1 - g), a.push(p.r, p.g, p.b));
    };
  function f(h, p, v, g) {
    const d = v < 0.01 || t ? 3 : 5;
    for (let m = 0; m < d; m++) {
      const w = (TAU * m) / d,
        P = (TAU * (m + 1)) / d,
        b = n.length / 3,
        x = new Color(5849138).multiplyScalar(m % 2 ? 0.85 : 1.2);
      for (const [y, X, k] of [
        [h, v, w],
        [h, v, P],
        [p, g, P],
        [p, g, w],
      ])
        s(y.clone().add(new Vector3(cos(k) * X, 0, sin(k) * X)), x, 0.968, 0.532);
      o.push(b, b + 3, b + 2, b, b + 2, b + 1);
    }
  }
  function c(h, p, v, g, d) {
    const m = n.length / 3,
      w = new Vector3(cos(g), 0, sin(g)).multiplyScalar(p * 0.5),
      P = new Vector3(-sin(g), 0, cos(g)).multiplyScalar((i() - 0.5) * p * 0.55);
    for (const [b, x] of [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1],
    ]) {
      const y = h
        .clone()
        .addScaledVector(w, b * 2 - 1)
        .addScaledVector(P, x);
      y.y += x * v;
      const X = new Color().setScalar((x ? 1.35 : 0.62) * d);
      s(
        y,
        X,
        e === 'grass' ? 0.02 + b * 0.89 : (e === 'pine' ? 0.5 : 0) + 0.003 + b * 0.494,
        e === 'grass' ? 0.998 - x * 0.454 : 0.497 - x * 0.494,
      );
    }
    o.push(m, m + 1, m + 2, m + 2, m + 3, m);
  }
  const u = new Vector3();
  if (t) {
    const h = e === 'pine',
      p = e === 'bush';
    p || f(u, new Vector3(0, 0.58, 0), 0.019, 0.007);
    const v = new Vector3(0, p ? 0 : h ? 0.13 : 0.31, 0);
    for (let g = 0; g < 3; g++) c(v, p ? 1.3 : h ? 0.49 : 0.86, 1.04 - v.y, (g * PI) / 3, 1);
  } else if (e === 'grass') for (let h = 0; h < 3; h++) c(u, 1, 1, (h * PI) / 3, 1.2);
  else if (e === 'pine') {
    f(u, new Vector3(0, 0.94, 0), 0.015, 0.003);
    for (let h = 0; h < 5; h++) {
      const p = h / 4,
        v = new Vector3(0, 0.14 + p * 0.55, 0);
      for (let g = 0; g < 2; g++)
        c(v, 0.45 - 0.23 * p, 0.39 - 0.06 * p, h * 1.32 + (g * PI) / 2, 0.68 + p * 0.64);
    }
  } else {
    const h = e === 'bush',
      p = new Vector3(0.013, h ? 0.09 : 0.33, -0.012);
    h || f(u, p, 0.021, 0.015);
    const v = h ? 5 : 10;
    for (let g = 0; g < v; g++) {
      const d = g / (v - 1),
        m = g * 2.4,
        w = (h ? 0.27 : 0.2) * (1 - d * d) + i() * 0.023,
        P = new Vector3(cos(m) * w, (h ? 0 : 0.32) + d * (h ? 0.25 : 0.34) + i() * 0.055, sin(m) * w);
      h || f(p, P.clone().add(new Vector3(0, 0.16, 0)), 0.008, 0.003);
      for (let b = 0; b < 2; b++) {
        const x = (h ? 0.78 : 0.37) * (0.82 + i() * 0.33);
        c(P, x * (h ? 0.9 : 1.22), x, m + (b * PI) / 2, 0.65 + 0.62 * d + i() * 0.21);
      }
    }
  }
  const l = new BufferGeometry();
  return (
    l.setAttribute('position', new Float32BufferAttribute(n, 3)),
    l.setAttribute('uv', new Float32BufferAttribute(r, 2)),
    l.setAttribute('color', new Float32BufferAttribute(a, 3)),
    l.setIndex(o),
    l.computeVertexNormals(),
    l
  );
}

export function createPlants(i) {
  const e = new CanvasTexture(foliageAtlas());
  e.colorSpace = SRGBColorSpace;
  const t = new MeshLambertMaterial({
      map: e,
      vertexColors: true,
      alphaTest: 0.32,
      side: DoubleSide,
    }),
    n = [
      plantGeometry(i, 'pine'),
      plantGeometry(i, 'tree'),
      plantGeometry(i, 'bush'),
      plantGeometry(i, 'grass'),
    ],
    r = ['pine', 'tree', 'bush'].map((a) => plantGeometry(() => 0.5, a, true));
  return {
    material: t,
    geo: n,
    distant: r,
  };
}

export let groundNoise;

export function groundTexture() {
  if (!groundNoise) {
    let t = 1782;
    const n = () => MathUtils.seededRandom(t++),
      r = new Float32Array(256 * 256);
    for (let a = 4; a <= 256; a *= 2) {
      const o = Float32Array.from(
          {
            length: a ** 2,
          },
          () => n() - 0.5,
        ),
        s = (f, c) => o[(f % a) + (c % a) * a];
      for (let f = 0; f < 256; f++)
        for (let c = 0; c < 256; c++) {
          const u = (c * a) / 256,
            l = (f * a) / 256,
            h = Math.floor(u),
            p = Math.floor(l),
            { lerp: v } = MathUtils,
            g = v(v(s(h, p), s(h + 1, p), u - h), v(s(h, p + 1), s(h + 1, p + 1), u - h), l - p);
          r[c + f * 256] += g * 39;
        }
    }
    groundNoise = new Uint8Array(256 * 256 * 4);
    for (let a = 0; a < r.length; a++) {
      const o = MathUtils.clamp(164 + r[a] + (n() - 0.5) * 120, 36, 251);
      groundNoise.set([o, o, Math.floor(o * 0.96), 255], a * 4);
    }
  }
  const e = new DataTexture(groundNoise, 256, 256);
  return (
    (e.wrapS = e.wrapT = RepeatWrapping),
    (e.magFilter = LinearFilter),
    (e.minFilter = LinearMipmapLinearFilter),
    (e.generateMipmaps = true),
    (e.needsUpdate = true),
    e
  );
}

export function plantForest(i, e, t, n) {
  const r = createPlants(n),
    a = new Map(),
    o = new Map();
  for (let w = 0; w < e.length; w += 6) {
    const { x: P, z: b } = e.points[w],
      x = cellKey(cell(P), cell(b)),
      y = a.get(x);
    y ? y.push(w) : a.set(x, [w]);
  }
  for (const w of e.data.buildings) {
    const [P, , b, , x, y] = w,
      X = Math.hypot(x, y) * 0.5 + 4;
    for (let k = cell(P - X); k <= cell(P + X); k++)
      for (let S = cell(b - X); S <= cell(b + X); S++) {
        const T = cellKey(k, S),
          H = o.get(T);
        H ? H.push(w) : o.set(T, [w]);
      }
  }
  const s = new Map();
  for (const w of e.data.yards) {
    const [P, , b, , x, y, X] = w;
    if (X === 'farmland' || X === 'orchard') continue;
    const k = 0.52 * Math.hypot(x, y);
    for (let S = cell(P - k); S <= cell(P + k); S++)
      for (let T = cell(b - k); T <= cell(b + k); T++) {
        const H = cellKey(S, T),
          z = s.get(H);
        z ? z.push(w) : s.set(H, [w]);
      }
  }
  const f = e.data.buildings
      .filter(
        (w) =>
          w[8] && ['pagoda', 'museum', 'spring', 'library', 'boathouse', 'school', 'sports'].includes(w[7]),
      )
      .map(([w, , P, , , b]) => [w, P, Math.min(53, b + 13)]),
    c = e.data.buildings.flatMap(([w, , P, b, x, y, , X, k]) =>
      !k || !['museum', 'library', 'spring', 'boathouse', 'pagoda'].includes(X)
        ? []
        : [
            {
              x: w,
              z: P,
              c: Math.cos(b),
              s: Math.sin(b),
              width: Math.min(6, x * 0.12 + 2.4),
              start: y / 2,
              end: X === 'boathouse' ? 120 : X === 'pagoda' ? 45 : 65,
            },
          ],
    ),
    u = new Map();
  for (const [w, { point: P }] of e.counter) {
    if (w % 3) continue;
    const b = e.profiles[w].half + 3;
    for (let x = cell(P.x - b); x <= cell(P.x + b); x++)
      for (let y = cell(P.z - b); y <= cell(P.z + b); y++) {
        const X = cellKey(x, y),
          k = u.get(X) ?? [];
        (k.push(P), u.set(X, k));
      }
  }
  const l = new Set();
  for (let w = 0; w < e.length; w += 90) {
    const P = e.points[w],
      b = Math.floor(P.x / 216),
      x = Math.floor(P.z / 216);
    for (let y = -6; y <= 6; y++)
      for (let X = -6; X <= 6; X++) y * y + X * X <= 38 && l.add(cellKey(b + y, x + X));
  }
  const h = new Map();
  function p(w, P, b, x, y, X, k = 0) {
    const S = cellKey(Math.floor(w / 216), Math.floor(b / 216));
    if (!l.has(S)) return;
    const T = cell(w),
      H = cell(b);
    if (u.get(cellKey(T, H))?.some((O) => (O.x - w) ** 2 + (O.z - b) ** 2 < 112)) return;
    if (x < 2 && e.key === 'lake' && w > 1595 && w < 2470 && b < -1780 && b > -2530) {
      const O = -0.761 * (w - 2333) + 0.649 * (b + 2141),
        Z = -0.649 * (w - 2333) - 0.761 * (b + 2141);
      if (
        (Z < 60 && Z > -28 && Math.abs(O + 44) < 231) ||
        (Math.abs(O - 64) < 70 && Z > 180) ||
        P < 67 ||
        P > 151
      )
        return;
    }
    if (
      (x < 2 && f.some(([O, Z, E]) => (w - O) ** 2 + (b - Z) ** 2 < E * E)) ||
      c.some((O) => {
        const Z = w - O.x,
          E = b - O.z,
          q = Z * O.s + E * O.c;
        return q >= O.start && q <= O.end && Math.abs(Z * O.c - E * O.s) < O.width;
      }) ||
      s
        .get(cellKey(T, H))
        ?.some(
          ([O, , Z, E, q, K]) =>
            Math.abs((w - O) * Math.cos(E) - (b - Z) * Math.sin(E)) < q / 2 + 0.5 &&
            Math.abs((b - Z) * Math.cos(E) + (w - O) * Math.sin(E)) < K / 2 + 0.5,
        ) ||
      o
        .get(cellKey(T, H))
        ?.some(
          ([O, , Z, E, q, K]) =>
            Math.abs((w - O) * Math.cos(E) - (b - Z) * Math.sin(E)) < q / 2 + 1.7 &&
            Math.abs((b - Z) * Math.cos(E) + (w - O) * Math.sin(E)) < K / 2 + 1.7,
        )
    )
      return;
    if (k)
      for (let O = T - 1; O <= T + 1; O++)
        for (let Z = H - 1; Z <= H + 1; Z++) {
          const E = a.get(cellKey(O, Z));
          if (E)
            for (const q of E) {
              const K = e.points[q];
              if ((w - K.x) ** 2 + (b - K.z) ** 2 < (e.profiles[q].half + k) ** 2) return;
            }
        }
    x < 2 && t.shade(w, b, y);
    const j = h.get(S) ?? [];
    (j.push({
      x: w,
      y: P,
      z: b,
      kind: x,
      scale: y,
      shade: X,
    }),
      h.set(S, j));
  }
  const v = (w, P, b, x) => {
      const y = t.query(w, P);
      !y ||
        y.land >= 3 ||
        y.land === 1 ||
        (y.land === 2 && n() > 0.2) ||
        p(w, y.y - 0.47, P, n() > 0.48 ? 0 : 1, b, 0.73 + n() * 0.45, x);
    },
    g = t.positions;
  for (let w = 0; w < t.soil.length; w++) {
    if (t.soil[w] !== 0) continue;
    const b = g[3 * w],
      x = g[3 * w + 2];
    if (
      (n() > 0.23 && p(b, g[3 * w + 1] - 0.59, x, n() > 0.51 ? 0 : 1, 7 + n() * 11, 0.68 + n() * 0.4, 8.2),
      n() > 0.28 && v(b + 15 * n(), x + 14 * n(), 9 + 7 * n(), 7.9),
      !a.has(cellKey(cell(b), cell(x))))
    )
      for (let y = 0; y < 3; y++) v(b + 58 * (n() - 0.5), x + 58 * (n() - 0.5), 9 + 10 * n(), 8.4);
  }
  for (let w = 0; w < e.length; w += 4) {
    const P = e.profiles[w];
    if (P.span) continue;
    const b = e.points[w],
      x = e.tangents[w],
      y = isUrbanStyle(P.style),
      X = P.style === 'cherry';
    for (const k of [-1, 1]) {
      if (e.data.branches.some(([K, n1, , Q]) => n1 === k && Math.abs(K - w) < Q / 2 + 6)) continue;
      const T =
          (e.key === 'west' &&
            ((k > 0 && (w < 180 || Math.abs(w - 415) < 54)) || (k < 0 && Math.abs(w - 3940) < 92))) ||
          (e.key === 'river' && k < 0 && (Math.abs(w - 428) < 98 || Math.abs(w - 1088) < 174)) ||
          (e.key === 'spa' && k < 0 && Math.abs(w - 455) < 65) ||
          (e.key === 'lake' && k < 0 && w > 940 && w < 1310),
        H = (K) => [b.x - x.z * k * (P.half + K), b.z + x.x * k * (P.half + K)],
        [z, N] = H(y ? 1.81 : 2.86 + n()),
        j = t.query(z, N);
      if (!j || j.land >= 4) continue;
      if (y || X) {
        if (
          (!T &&
            w % 16 === (k > 0 ? 4 : 12) &&
            !e.data.stopsigns.some(([K]) => Math.abs(K - w) < 7) &&
            p(z, y ? b.y - 0.08 : j.y - 0.14, N, 1, 5.5 + 2.1 * n(), 0.88 + n() * 0.31, 1.1),
          y && P.style === 'park' && w % 120 < 88 && !T)
        ) {
          const [K, n1] = H(4.87);
          p(K, b.y - 0.42, n1, 2, 1.25 + 0.64 * n(), 0.86);
        }
        if (y) continue;
      }
      n() > 0.13 && p(z, j.y - 0.13, N, n() > 0.41 ? 3 : 2, 0.41 + n() * 0.81, 0.88 + n() * 0.48, 1.4);
      for (let K = 0; K < 4; K++) {
        const n1 = K * 1.17,
          Q = z + x.x * n1,
          p1 = N + x.z * n1,
          g1 = t.query(Q, p1);
        g1 && g1.land < 4 && p(Q, g1.y - 0.14, p1, 3, 0.42 + n() * 0.53, 0.82 + n() * 0.49);
      }
      if (T) continue;
      const O = P.style === 'lake' || P.style === 'village' || P.style === 'valley',
        [Z, E] = H(7 + n() * 9),
        q = t.query(Z, E);
      q &&
        q.land < 3 &&
        (q.y > b.y + 2 || n() > (O ? 0.85 : 0.33)) &&
        p(Z, q.y - 0.29, E, n() > 0.49 ? 0 : 1, 6.5 + 6 * n(), 0.75 + n() * 0.51, 5.3);
    }
  }
  const d = new Object3D(),
    m = new Color();
  for (const w of h.values()) {
    const P = new LOD(),
      b = new Vector3();
    for (const { x: X, y: k, z: S } of w) b.add(new Vector3(X, k, S));
    (b.multiplyScalar(1 / w.length), P.position.copy(b));
    const x = new Group(),
      y = new Group();
    for (let X = 0; X < 4; X++) {
      const k = w.filter((H) => H.kind === X);
      if (!k.length) continue;
      const S = new InstancedMesh(r.geo[X], r.material, k.length);
      ((S.castShadow = X !== 3), (S.receiveShadow = true));
      const T = X < 2 ? new InstancedMesh(r.distant[X], r.material, k.length) : null;
      (k.forEach(({ x: H, y: z, z: N, scale: j, shade: O }, Z) => {
        (d.position.set(H, z, N).sub(b), (d.rotation.y = n() * Math.PI * 2));
        const E = j * (0.81 + n() * 0.46);
        (d.scale.set(E, j, E),
          d.updateMatrix(),
          m.setRGB(O * (0.82 + n() * 0.33), O, O * (0.79 + n() * 0.34)),
          S.setMatrixAt(Z, d.matrix),
          S.setColorAt(Z, m),
          T?.setMatrixAt(Z, d.matrix),
          T?.setColorAt(Z, m));
      }),
        x.add(S),
        T && y.add(T));
    }
    (P.addLevel(x, 0),
      (P.name = 'foliage'),
      P.addLevel(y, 258, 0.08),
      P.addLevel(new Group(), 1040, 0.06),
      i.add(P));
  }
}
