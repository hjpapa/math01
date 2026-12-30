import { BufferAttribute, BufferGeometry, Color, Mesh, type Material, type Vector3 } from 'three';
import { roadFrame } from '../game/route';

export type P3 = [number, number, number];

const linear = new Map<number, P3>();
/** sRGB hex to linear components. */
export function tone(hex: number): P3 {
  let c = linear.get(hex);
  if (!c) {
    const k = new Color(hex);
    linear.set(hex, (c = [k.r, k.g, k.b]));
  }
  return c;
}

export const scaled = (hex: number, by: number): P3 => {
  const [r, g, b] = tone(hex);
  return [r * by, g * by, b * by];
};

/** A cross-section of the route: right, up and forward from the centre line. */
export class Frame {
  readonly x: number;
  readonly y: number;
  readonly z: number;
  readonly fx: number;
  readonly fy: number;
  readonly fz: number;
  readonly rx: number;
  readonly rz: number;
  constructor(
    readonly distance: number,
    oncoming = false,
  ) {
    const { position, forward, right } = roadFrame(distance, oncoming);
    this.x = position.x;
    this.y = position.y;
    this.z = position.z;
    this.fx = forward.x;
    this.fy = forward.y;
    this.fz = forward.z;
    this.rx = right.x;
    this.rz = right.z;
  }
  at(side: number, up: number, ahead = 0): P3 {
    return [
      this.x + this.rx * side + this.fx * ahead,
      this.y + up + this.fy * ahead,
      this.z + this.rz * side + this.fz * ahead,
    ];
  }
}

const sub = (a: P3, b: P3): P3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: P3, b: P3): P3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a: P3): P3 => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
const lerp3 = (a: P3, b: P3, t: number): P3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

/** Accumulates coloured polygons and turns them into one mesh. */
export class Soup {
  p: number[] = [];
  n: number[] = [];
  c: number[] = [];
  t: number[] = [];
  i: number[] = [];

  get empty() {
    return !this.i.length;
  }

  vertex(p: P3, n: P3, c: P3, u = 0, v = 0) {
    this.p.push(p[0], p[1], p[2]);
    this.n.push(n[0], n[1], n[2]);
    this.c.push(c[0], c[1], c[2]);
    this.t.push(u, v);
    return this.p.length / 3 - 1;
  }

  /** Corners in order; normals follow from the winding (a→b→c) unless given. */
  quad(a: P3, b: P3, c: P3, d: P3, color: number | P3, uv?: number[], normal?: P3, shade = 1) {
    let k = typeof color === 'number' ? tone(color) : color;
    if (shade !== 1) k = [k[0] * shade, k[1] * shade, k[2] * shade];
    const n = normal ?? unit(cross(sub(b, a), sub(d, a))),
      o = this.p.length / 3;
    if (normal) {
      // Wind the face the way its normal points, or two-sided lighting turns it upside down.
      const g = cross(sub(b, a), sub(d, a));
      if (g[0] * n[0] + g[1] * n[1] + g[2] * n[2] < 0) {
        [b, d] = [d, b];
        if (uv) uv = [uv[0], uv[1], uv[6], uv[7], uv[4], uv[5], uv[2], uv[3]];
      }
    }
    this.vertex(a, n, k, uv?.[0] ?? 0, uv?.[1] ?? 0);
    this.vertex(b, n, k, uv?.[2] ?? 1, uv?.[3] ?? 0);
    this.vertex(c, n, k, uv?.[4] ?? 1, uv?.[5] ?? 1);
    this.vertex(d, n, k, uv?.[6] ?? 0, uv?.[7] ?? 1);
    this.i.push(o, o + 1, o + 2, o, o + 2, o + 3);
  }

  /** Textured board: uv rectangle [u0, v0, u1, v1]. */
  board(a: P3, b: P3, c: P3, d: P3, [u0, v0, u1, v1]: number[], color: number | P3 = 0xffffff) {
    this.quad(a, b, c, d, color, [u0, v0, u1, v0, u1, v1, u0, v1]);
  }

  tri(a: P3, b: P3, c: P3, color: number | P3) {
    const k = typeof color === 'number' ? tone(color) : color,
      n = unit(cross(sub(b, a), sub(c, a))),
      o = this.p.length / 3;
    this.vertex(a, n, k);
    this.vertex(b, n, k);
    this.vertex(c, n, k);
    this.i.push(o, o + 1, o + 2);
  }

  /** Rectangular bar between two points. */
  beam(a: P3, b: P3, width: number, height: number, color: number | P3, up: P3 = [0, 1, 0]) {
    const f = unit(sub(b, a));
    let s = cross(up, f);
    if (Math.hypot(...s) < 1e-3) s = cross([1, 0, 0], f);
    s = unit(s);
    const u = unit(cross(f, s)),
      w = width / 2,
      h = height / 2,
      at = (p: P3, i: number, j: number): P3 => [
        p[0] + s[0] * w * i + u[0] * h * j,
        p[1] + s[1] * w * i + u[1] * h * j,
        p[2] + s[2] * w * i + u[2] * h * j,
      ],
      ring: [number, number][] = [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ];
    for (let k = 0; k < 4; k++) {
      const [i, j] = ring[k],
        [m, n] = ring[(k + 1) % 4];
      this.quad(at(b, i, j), at(b, m, n), at(a, m, n), at(a, i, j), color);
    }
    this.quad(at(a, -1, -1), at(a, -1, 1), at(a, 1, 1), at(a, 1, -1), color);
    this.quad(at(b, -1, -1), at(b, 1, -1), at(b, 1, 1), at(b, -1, 1), color);
  }

  /** Round pole or pipe with smooth normals. */
  tube(a: P3, b: P3, ra: number, rb: number, color: number | P3, sides = 8, caps = false) {
    const k = typeof color === 'number' ? tone(color) : color,
      f = unit(sub(b, a));
    let s = cross([0, 1, 0], f);
    if (Math.hypot(...s) < 1e-3) s = [1, 0, 0];
    s = unit(s);
    const u = cross(f, s),
      o = this.p.length / 3,
      w = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    for (let j = 0; j <= sides; j++) {
      const q = (j / sides) * Math.PI * 2,
        n: P3 = [
          s[0] * Math.cos(q) + u[0] * Math.sin(q),
          s[1] * Math.cos(q) + u[1] * Math.sin(q),
          s[2] * Math.cos(q) + u[2] * Math.sin(q),
        ];
      this.vertex([a[0] + n[0] * ra, a[1] + n[1] * ra, a[2] + n[2] * ra], n, k, j / sides, 0);
      this.vertex([b[0] + n[0] * rb, b[1] + n[1] * rb, b[2] + n[2] * rb], n, k, j / sides, w);
      if (j) this.i.push(o + 2 * j - 2, o + 2 * j, o + 2 * j - 1, o + 2 * j, o + 2 * j + 1, o + 2 * j - 1);
    }
    if (caps) {
      const c = this.vertex(b, f, k);
      for (let j = 0; j <= sides; j++) {
        const q = (j / sides) * Math.PI * 2,
          e = this.vertex(
            [
              b[0] + (s[0] * Math.cos(q) + u[0] * Math.sin(q)) * rb,
              b[1] + (s[1] * Math.cos(q) + u[1] * Math.sin(q)) * rb,
              b[2] + (s[2] * Math.cos(q) + u[2] * Math.sin(q)) * rb,
            ],
            f,
            k,
          );
        if (j) this.i.push(c, e - 1, e);
      }
    }
  }

  /** Hanging wire. */
  wire(a: P3, b: P3, sag: number, radius: number, color: number, parts = 7) {
    let last = a;
    for (let k = 1; k <= parts; k++) {
      const t = k / parts,
        p = lerp3(a, b, t);
      p[1] -= 4 * sag * t * (1 - t);
      this.tube(last, p, radius, radius, color, 3);
      last = p;
    }
  }

  box(centre: P3, w: number, h: number, d: number, color: number | P3, angle = 0) {
    const c = Math.cos(angle),
      s = Math.sin(angle),
      at = (x: number, y: number, z: number): P3 => [centre[0] + x * c + z * s, centre[1] + y, centre[2] - x * s + z * c],
      x = w / 2,
      y = h / 2,
      z = d / 2;
    this.quad(at(-x, -y, z), at(x, -y, z), at(x, y, z), at(-x, y, z), color);
    this.quad(at(x, -y, -z), at(-x, -y, -z), at(-x, y, -z), at(x, y, -z), color);
    this.quad(at(x, -y, z), at(x, -y, -z), at(x, y, -z), at(x, y, z), color);
    this.quad(at(-x, -y, -z), at(-x, -y, z), at(-x, y, z), at(-x, y, -z), color);
    this.quad(at(-x, y, z), at(x, y, z), at(x, y, -z), at(-x, y, -z), color);
    this.quad(at(-x, -y, -z), at(x, -y, -z), at(x, -y, z), at(-x, -y, z), color);
  }

  geometry(origin: { x: number; y: number; z: number }) {
    const count = this.p.length / 3,
      position = new Float32Array(this.p.length),
      normal = new Int8Array(count * 4),
      color = new Uint16Array(count * 4),
      g = new BufferGeometry();
    for (let i = 0; i < count; i++) {
      position[3 * i] = this.p[3 * i] - origin.x;
      position[3 * i + 1] = this.p[3 * i + 1] - origin.y;
      position[3 * i + 2] = this.p[3 * i + 2] - origin.z;
      for (let c = 0; c < 3; c++) {
        normal[4 * i + c] = Math.round(this.n[3 * i + c] * 127);
        color[4 * i + c] = Math.min(65535, Math.max(0, this.c[3 * i + c]) * 65535);
      }
      color[4 * i + 3] = 65535;
    }
    g.setAttribute('position', new BufferAttribute(position, 3));
    g.setAttribute('normal', new BufferAttribute(normal, 4, true));
    g.setAttribute('color', new BufferAttribute(color, 4, true));
    g.setAttribute('uv', new BufferAttribute(new Float32Array(this.t), 2));
    g.setIndex(count > 65535 ? new BufferAttribute(new Uint32Array(this.i), 1) : new BufferAttribute(new Uint16Array(this.i), 1));
    g.computeBoundingSphere();
    return g;
  }

  mesh(material: Material, origin: Vector3, cast = true, receive = true) {
    const m = new Mesh(this.geometry(origin), material);
    m.position.copy(origin);
    m.updateMatrix();
    m.matrixAutoUpdate = false;
    m.castShadow = cast;
    m.receiveShadow = receive;
    return m;
  }
}
