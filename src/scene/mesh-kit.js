import {
  AdditiveBlending,
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  MeshPhongMaterial,
  RepeatWrapping,
} from 'three';
import { courseKey, roadFrame } from '../game/route.js';
import { SIDES, UP } from '../lib/consts.js';
import { canvas2d, compactGeometry, signTexture } from '../lib/geometry.js';

export const LOOP_HALF = 6.2;

export const KO_FONT = '"Pretendard Variable", "Noto Sans CJK KR", sans-serif';

export function section(i, e = false) {
  const { position: t, forward: n, right: r } = roadFrame(i, e);
  return {
    at: (o, s, f = 0) => t.clone().addScaledVector(r, o).addScaledVector(UP, s).addScaledVector(n, f),
    right: r,
    forward: n,
    distance: i,
  };
}

export class MeshKit {
  points = [];
  colors = [];
  indices = [];
  tex = [];
  color = new Color();
  quad(e, t, n, r, a, o, s) {
    const f = this.points.length / 3,
      c = this.color.set(a);
    for (const u of [e, t, n, r])
      (u === n && s !== undefined && c.set(s),
        this.points.push(u.x, u.y, u.z),
        this.colors.push(c.r, c.g, c.b));
    (this.indices.push(f, f + 1, f + 2, f, f + 2, f + 3),
      o && this.tex.push(o[0], o[1], o[2], o[1], o[2], o[3], o[0], o[3]));
  }
  beam(e, t, n, r, a, o = UP) {
    const s = t.clone().sub(e).normalize(),
      f = o.clone().cross(s);
    (f.lengthSq() < 1e-4 && f.set(1, 0, 0).cross(s), f.normalize());
    const c = s
      .clone()
      .cross(f)
      .multiplyScalar(r / 2);
    f.multiplyScalar(n / 2);
    const u = (p) => [
        p.clone().sub(f).sub(c),
        p.clone().add(f).sub(c),
        p.clone().add(f).add(c),
        p.clone().sub(f).add(c),
      ],
      l = u(e),
      h = u(t);
    for (let p = 0; p < 4; p++) {
      const v = (p + 1) % 4;
      this.quad(l[p], l[v], h[v], h[p], a);
    }
    (this.quad(l[3], l[2], l[1], l[0], a), this.quad(h[0], h[1], h[2], h[3], a));
  }
  mesh(e, t) {
    const n = new BufferGeometry();
    return (
      n.setAttribute('position', new Float32BufferAttribute(this.points, 3)),
      n.setAttribute('color', new Float32BufferAttribute(this.colors, 3)),
      this.tex.length && n.setAttribute('uv', new Float32BufferAttribute(this.tex, 2)),
      n.setIndex(this.indices),
      (e instanceof MeshLambertMaterial || e instanceof MeshPhongMaterial) && n.computeVertexNormals(),
      n.translate(-t.x, -t.y, -t.z),
      new Mesh(compactGeometry(n), e)
    );
  }
}

export const STENCILS = new Map();

for (const i of [12, 744, 1800, 2856, 3504, 4332, 5136]) STENCILS.set(i, 1);

for (const i of [144, 1080, 1392, 2076, 2484, 3612, 4608, 5436]) STENCILS.set(i, 2);

for (const i of [48, 636, 1740, 2796, 3228, 3588, 4380, 5040, 5676]) STENCILS.set(i, 3);

export function loopRoadUv(i) {
  const e = i % 12,
    t = STENCILS.get(i - e) ?? 0,
    n = (t % 2) / 2,
    r = 0.5 - Math.floor(t / 2) / 2 + e / 24;
  return [n, r, n + 0.5, r + 2 / 24];
}

export function asphaltTexture(i = false) {
  const t = canvas2d(1664),
    n = t.createImageData(832, 832);
  let r = 31415926;
  const a = () => (r = (Math.imul(1664525, r) + 1013904223) >>> 0) / 4294967296;
  for (let f = 0; f < 832; f++) {
    const c = Math.abs(((f + 0.5) / 832) * 2 - 1) * LOOP_HALF,
      u = c > 0.075 && c < 0.22,
      l = Math.abs(c - 5.87) < 0.075,
      h = Math.abs(c - 3.03) < 0.072,
      p = Math.exp(-8 * (Math.abs((c % 2.93) - 1.51) - 0.83) ** 2),
      v = Math.sin(f * 0.08) + Math.cos(f * 0.212) * 0.7 + a() * 2,
      g = i ? 1 : Math.min(1, (LOOP_HALF - c) * 1.65 + 0.44);
    for (let d = 0; d < 832; d++) {
      const m = (d * 832 + f) * 4,
        w = (a() + a() - 1) * 42,
        P =
          83 -
          11 * p +
          v * 2 +
          w +
          Math.sin((f + d * 0.35) * 0.23) * 2 +
          Math.cos((d * Math.PI) / 64 + f * 0.018) * 3,
        b = !i && (u || l || (h && d >= 832 * 0.29 && d < 832 * 0.71)) && a() > 0.036;
      ((n.data[m] = b ? 252 + w : g * P),
        (n.data[m + 1] = b ? (u ? 190 : 249) + w : g * (P + 2)),
        (n.data[m + 2] = b ? (u ? 30 : 244) + w : g * (P + 8)),
        (n.data[m + 3] = 255));
    }
  }
  const o = canvas2d(832);
  o.putImageData(n, 0, 0);
  for (let f = 0; f < 39e3; f++) {
    const c = a() * 832,
      u = a() * 832,
      l = a() * 2.4 + 0.3;
    ((o.fillStyle = a() > 0.44 ? 'rgba(221,211,191,.12)' : 'rgba(22,19,16,.19)'),
      o.fillRect(c, u, l, l * (0.32 + 0.48 * a())));
  }
  for (let f = 0; f < 10; f++) {
    let c = a() * 832,
      u = a() * 832;
    ((o.strokeStyle = 'rgba(9,9,12,.45)'), (o.lineWidth = a() * 2 + 0.6), o.beginPath(), o.moveTo(c, u));
    for (let l = 0; l < 7; l++) ((c += a() * 10 - 4), (u += a() * 12), o.lineTo(c, u));
    o.stroke();
  }
  if (i) {
    const f = signTexture(o);
    return ((f.wrapS = f.wrapT = RepeatWrapping), f);
  }
  for (let f = 0; f < 4; f++) {
    const c = (f % 2) * 832,
      u = Math.floor(f / 2) * 832;
    if ((t.drawImage(o.canvas, c, u), !!f))
      for (const l of f === 3 ? SIDES : [1]) {
        if (
          (t.save(),
          t.translate(c + 832 * 0.5, u + 832 * 0.5),
          t.scale((l * 832) / 12.4, (l * 832) / 12),
          t.translate(1.58, 0),
          (t.fillStyle = 'rgba(255, 254, 239, .86)'),
          (t.textAlign = 'center'),
          (t.textBaseline = 'middle'),
          f === 1)
        )
          (t.scale(0.019, 0.048),
            (t.font = 'bold 100px Arial, sans-serif'),
            t.fillText(courseKey === 'west' ? '50' : '60', 0, 2));
        else if (f === 2) {
          (t.scale(0.017, 0.034), (t.font = '800 100px ' + KO_FONT));
          const h = '천천히';
          for (let p = 0; p < h.length; p++) t.fillText(h[p], 0, (p - 1) * 98);
        } else t.fill(new Path2D('M0 -3.6 L1 -.5 L.23 -1 L.23 3.6 H-.23 V-1 L-1 -.5 Z'));
        t.restore();
      }
  }
  return signTexture(t);
}

export function lampPoolMaterial() {
  const i = canvas2d(128),
    e = i.createRadialGradient(64, 64, 0, 64, 64, 63);
  (e.addColorStop(0, '#ffdfabed'),
    e.addColorStop(0.14, '#ffdaaadd'),
    e.addColorStop(0.36, '#ffcf90a5'),
    e.addColorStop(0.62, '#ffbd7546'),
    e.addColorStop(0.84, '#ffb67110'),
    e.addColorStop(1, '#ffb67100'),
    (i.fillStyle = e),
    i.fillRect(0, 0, 128, 128));
  const t = signTexture(i);
  return (
    (t.anisotropy = 2),
    new MeshBasicMaterial({
      map: t,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: AdditiveBlending,
      polygonOffset: true,
      polygonOffsetFactor: -0.15,
      polygonOffsetUnits: -1,
    })
  );
}
