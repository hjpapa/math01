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
import { TAU } from '../lib/consts.js';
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
