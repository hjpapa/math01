import { unzlibSync } from 'fflate';
import {
  Box3,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  DoubleSide,
  Float32BufferAttribute,
  MathUtils,
  Mesh,
  MeshLambertMaterial,
  RepeatWrapping,
  SRGBColorSpace,
  ShaderMaterial,
  ShapeUtils,
  Sphere,
  Vector2,
  Vector3,
} from 'three';
import { canvas2d, compactGeometry } from '../lib/geometry.js';
import { groundTexture } from './foliage.js';

export const unpack = (i) => unzlibSync(Uint8Array.from(atob(i), (e) => e.charCodeAt(0)));

export const cellKey = (i, e) => i * 65536 + e;

export const cell = (i) => Math.floor(i / 56);

export class TinQuery {
  positions;
  index;
  soil;
  grid = new Map();
  constructor(e) {
    const t = new Int16Array(unpack(e.vertices).buffer),
      n = (this.positions = new Float32Array(t.length)),
      r = (this.index = new Uint16Array(unpack(e.faces).buffer)),
      a = (this.soil = unpack(e.soil));
    for (let o = 0; o < a.length; o++) {
      const s = 3 * o;
      ((n[s] = t[s] * 0.25), (n[s + 1] = t[s + 2] * 0.1), (n[s + 2] = t[s + 1] * 0.25));
    }
    for (let o = 0; o < r.length; o += 3) {
      const s = r[o] * 3,
        f = r[o + 1] * 3,
        c = r[o + 2] * 3,
        u = cell(Math.min(n[s], n[f], n[c])),
        l = cell(Math.max(n[s], n[f], n[c])),
        h = cell(Math.min(n[s + 2], n[f + 2], n[c + 2])),
        p = cell(Math.max(n[s + 2], n[f + 2], n[c + 2]));
      if (!(l - u > 3 || p - h > 3))
        for (let v = u; v <= l; v++)
          for (let g = h; g <= p; g++) {
            const d = cellKey(v, g),
              m = this.grid.get(d);
            m ? m.push(o) : this.grid.set(d, [o]);
          }
    }
  }
  query(e, t) {
    const n = this.positions,
      r = this.grid.get(cellKey(cell(e), cell(t)));
    if (r)
      for (const a of r) {
        const o = this.index[a] * 3,
          s = this.index[a + 1] * 3,
          f = this.index[a + 2] * 3,
          c = n[o] - n[f],
          u = n[o + 2] - n[f + 2],
          l = n[s] - n[f],
          h = n[s + 2] - n[f + 2],
          p = e - n[f],
          v = t - n[f + 2],
          g = c * h - u * l;
        if (Math.abs(g) < 1e-5) continue;
        const d = (p * h - v * l) / g,
          m = (c * v - u * p) / g;
        if (d < -1e-5 || m < -1e-5 || d + m > 1.00001) continue;
        const w = this.soil[(d > m ? (d > 1 - d - m ? o : f) : m > 1 - d - m ? s : f) / 3];
        return {
          y: n[o + 1] * d + n[s + 1] * m + n[f + 1] * (1 - d - m),
          land: w,
        };
      }
  }
}

export const PLOT_COLORS = {
  park: '#71935c',
  stadium: '#8e9b75',
  grass: '#7a9b52',
  residential: '#969284',
  school: '#bba782',
  industrial: '#858a84',
  farmland: '#9da45e',
  orchard: '#839448',
  golf_course: '#87a351',
  pitch: '#748f61',
  soccer: '#4c9068',
  basketball: '#407e7c',
  tennis: '#44898b',
  badminton: '#538d86',
  parking: '#646974',
  fuel: '#818686',
  playground: '#b67755',
};

export let woodsCache;

export function woodsTexture() {
  if (!woodsCache) {
    const e = canvas2d(512);
    let t = 2510;
    const n = () => MathUtils.seededRandom(t++);
    ((e.fillStyle = '#868686'), e.fillRect(0, 0, 512, 512));
    for (let r = 0; r < 4700; r++) {
      const a = 512 * n(),
        o = 512 * n(),
        s = 2 + Math.pow(n(), 2) * 11,
        f = Math.floor(n() * 58),
        c = e.createRadialGradient(a - s * 0.32, o - s * 0.33, 0.1, a, o, s);
      (c.addColorStop(0, 'rgba(' + (174 + f) + ',' + (174 + f) + ',' + (174 + f) + ',.96)'),
        c.addColorStop(0.57, 'rgba(' + (124 + f) + ',' + (124 + f) + ',' + (124 + f) + ',.9)'),
        c.addColorStop(0.81, 'rgba(61,61,61,.71)'),
        c.addColorStop(1, 'rgba(58,58,58,0)'),
        (e.fillStyle = c));
      for (const u of a < s ? [0, 512] : a > 512 - s ? [0, -512] : [0])
        for (const l of o < s ? [0, 512] : o > 512 - s ? [0, -512] : [0])
          (e.save(), e.translate(u, l), e.fillRect(a - s, o - s, 2 * s, 2 * s), e.restore());
    }
    woodsCache = e.canvas;
  }
  const i = new CanvasTexture(woodsCache);
  return ((i.wrapS = i.wrapT = RepeatWrapping), i);
}

export function groundMaterial(i, e, t, n) {
  let r = 1 / 0,
    a = 1 / 0,
    o = -1 / 0,
    s = -1 / 0;
  for (let m = 0; m < i.path.length; m += 3)
    ((r = Math.min(r, i.path[m])),
      (o = Math.max(o, i.path[m])),
      (a = Math.min(a, i.path[m + 2])),
      (s = Math.max(s, i.path[m + 2])));
  ((r -= 430), (a -= 430));
  const f = Math.max(o - r, s - a) + 430,
    c = canvas2d(2048),
    u = 2048 / f;
  (c.scale(u, u), c.translate(-r, -a));
  function l(m) {
    c.beginPath();
    for (let w = 0; w < m.length; w += 2) c.lineTo(m[w], m[w + 1]);
  }
  for (const [m, w] of i.plots) {
    if (
      (l(w),
      c.closePath(),
      (c.fillStyle = PLOT_COLORS[m] ?? '#8d9876'),
      c.fill(),
      m === 'farmland' || m === 'orchard')
    ) {
      const P = w.filter((y, X) => X % 2 === 0),
        b = Math.min(...P),
        x = Math.max(...P);
      (c.save(), c.clip());
      for (let y = b; y < x; y += 9) ((c.fillStyle = '#2229104a'), c.fillRect(y, a, 3.6, f));
      c.restore();
    }
    (m === 'park' || m === 'stadium' || m === 'school') &&
      ((c.lineWidth = 3.75), (c.strokeStyle = '#bba987'), c.stroke());
  }
  c.lineJoin = 'round';
  for (const m of i.streets)
    (l(m),
      (c.lineWidth = 8.8),
      (c.strokeStyle = '#aaa392'),
      c.stroke(),
      (c.lineWidth = 6.1),
      (c.strokeStyle = '#62646b'),
      c.stroke());
  for (const [m, , w, P, b, x, , y] of i.buildings)
    if (!(y === 'pagoda' || y === 'sports' || y === 'spring')) {
      (c.save(),
        c.translate(m, w),
        c.rotate(-P),
        (c.fillStyle = '#b3ada19a'),
        c.fillRect(-b / 2 - 2, -x / 2 - 2, b + 4, x + 6),
        (y === 'library' || y === 'school' || y === 'museum' || y === 'boathouse') &&
          ((c.fillStyle = '#b0a486'),
          c.fillRect(-3, x / 2, 6, Math.min(31, 0.76 * b)),
          (c.strokeStyle = '#667856'),
          (c.lineWidth = 4.8),
          c.strokeRect(-b / 2 - 5, -x / 2 - 5, b + 10, x + 17)));
      for (let X = 4; X >= 0; X--)
        ((c.fillStyle = '#10262a2d'),
          c.fillRect(-b / 2 - X * 1.32, -x / 2 - X * 1.5, b + X * 2.6, x + X * 2.5));
      c.restore();
    }
  const h = new CanvasTexture(c.canvas);
  ((h.colorSpace = SRGBColorSpace), (h.anisotropy = 2));
  const p = woodsTexture(),
    v = new Float32Array(e.length);
  for (let m = 0; m < t.length; m++) {
    const w = m * 3;
    ((v[w] = (e[w] - r) / f), (v[w + 1] = 1 - (e[w + 2] - a) / f), (v[w + 2] = t[m] === 0 ? 1 : 0));
  }
  n.setAttribute('area', new BufferAttribute(v, 3));
  const g = Object.assign(
    new MeshLambertMaterial({
      vertexColors: true,
      map: groundTexture(),
      side: DoubleSide,
    }),
    {
      layer: h,
      fractal: p,
    },
  );
  g.onBeforeCompile = (m) => {
    ((m.uniforms.landUse = {
      value: h,
    }),
      (m.uniforms.woods = {
        value: p,
      }),
      (m.vertexShader =
        `attribute vec3 area; varying vec3 geoArea;
` +
        m.vertexShader.replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
geoArea=area;`,
        )),
      (m.fragmentShader =
        `uniform sampler2D landUse; uniform sampler2D woods; varying vec3 geoArea;
` +
        m.fragmentShader.replace(
          '#include <color_fragment>',
          `
      #include <color_fragment>
      vec4 local=texture2D(landUse,geoArea.xy);
      float trees=texture2D(woods,vMapUv*.16).r;
      float cover=texture2D(woods,vMapUv*.43).r;
      float mixTone=clamp(.10+.93*trees+.67*cover, .31,1.42);
      float strength=geoArea.z*smoothstep(32.,130.,length(vViewPosition));
      diffuseColor.rgb*=mix(vec3(1.),vec3(.71,.86,.86)*mixTone,strength);
      diffuseColor.rgb=mix(diffuseColor.rgb,local.rgb*texture2D(map,vMapUv).rgb*1.12,local.a);
    `,
        )));
  };
  function d(m, w, P) {
    if (m < r || w < a || m > r + 2048 / u || w > a + 2048 / u) return;
    const b = P * 0.38;
    (c.beginPath(),
      c.ellipse(m + b * 0.14, w + b * 0.24, b, 0.8 * b, 0, 0, 2 * Math.PI),
      (c.fillStyle = 'rgba(22,35,22,.43)'),
      c.fill());
  }
  return {
    mat: g,
    shade: d,
  };
}

export class Terrain extends TinQuery {
  shade;
  constructor(e, t, n) {
    super(t);
    const { positions: r, soil: a, index: o } = this,
      s = new Float32Array(r.length),
      f = new Float32Array(a.length * 2),
      c = [6650694, 9803653, 9013576, 11707763, 5989718, 3826285].map((d) => new Color(d)),
      u = new Color();
    for (let d = 0; d < a.length; d++) {
      const m = 3 * d,
        w = r[m],
        P = r[m + 1],
        b = r[m + 2],
        x = a[d];
      if ((u.copy(c[x]), !x)) {
        const y = 0.4 + 0.3 * Math.sin(w / 113 + P * 0.04) + 0.18 * Math.cos(b / 70);
        u.lerp(new Color(4218427), MathUtils.clamp(y, 0, 1));
      }
      (u.multiplyScalar(0.81 + n() * 0.28), u.toArray(s, m), (f[d * 2] = w / 33), (f[d * 2 + 1] = b / 33));
    }
    const l = new BufferGeometry();
    (l.setAttribute('position', new BufferAttribute(r, 3)),
      l.setAttribute('color', new BufferAttribute(s, 3)),
      l.setAttribute('uv', new BufferAttribute(f, 2)),
      l.setIndex(new BufferAttribute(o, 1)),
      l.computeVertexNormals());
    const { mat: h, shade: p } = groundMaterial(t, r, a, l);
    ((this.shade = p), compactGeometry(l));
    const v = new Map();
    for (let d = 0; d < o.length; d += 3) {
      const m = o[d],
        w = o[d + 1],
        P = o[d + 2],
        b = cellKey(Math.floor(r[3 * m] / 1072), Math.floor(r[3 * m + 2] / 1072)),
        x = v.get(b) ?? [];
      (x.push(m, w, P), v.set(b, x));
    }
    const g = new Vector3();
    for (const d of v.values()) {
      const m = new BufferGeometry();
      for (const [b, x] of Object.entries(l.attributes)) m.setAttribute(b, x);
      m.setIndex(d);
      const w = new Box3();
      for (const b of d) w.expandByPoint(g.fromArray(r, 3 * b));
      ((m.boundingBox = w), (m.boundingSphere = w.getBoundingSphere(new Sphere())));
      const P = new Mesh(m, h);
      ((P.receiveShadow = true), e.add(P));
    }
  }
}

export function buildWater(i, e, t) {
  const n = [],
    r = [];
  for (const [c, ...u] of e.water) {
    const l = n.length / 3,
      h = u
        .map((v) => {
          const g = [];
          for (let d = 0; d < v.length; d += 2) {
            const m = new Vector2(v[d], v[d + 1]);
            (!g.length || !g.at(-1).equals(m)) && g.push(m);
          }
          return (g.length > 1 && g[0].equals(g.at(-1)) && g.pop(), g);
        })
        .filter((v) => v.length > 2);
    if (!h.length) continue;
    const p = ShapeUtils.triangulateShape(h[0], h.slice(1));
    for (const v of h) for (const g of v) n.push(g.x, c, g.y);
    for (const [v, g, d] of p) r.push(l + v, l + g, l + d);
  }
  const a = e.stream;
  for (let c = 0; c < a.length; c += 3) {
    const u = Math.max(0, c - 3),
      l = Math.min(a.length - 3, c + 3),
      h = a[l] - a[u],
      p = a[l + 2] - a[u + 2],
      v = 13.65 / (Math.hypot(h, p) || 1),
      g = n.length / 3;
    for (const d of [-1, 1]) n.push(a[c] - d * p * v, a[c + 1], a[c + 2] + d * h * v);
    c > 0 && r.push(g - 2, g - 1, g, g, g - 1, g + 1);
  }
  if (!r.length) return;
  const o = new BufferGeometry();
  (o.setAttribute('position', new Float32BufferAttribute(n, 3)), o.setIndex(r));
  const s = new ShaderMaterial({
      uniforms: t.uniforms,
      vertexShader: t.vertexShader,
      fragmentShader: t.fragmentShader,
      side: DoubleSide,
    }),
    f = new Mesh(o, s);
  ((f.renderOrder = 9), i.add(f));
}
