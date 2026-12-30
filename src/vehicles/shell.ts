import { BufferAttribute, BufferGeometry, ExtrudeGeometry, Float32BufferAttribute, PlaneGeometry, Shape, Vector2, Vector3 } from 'three';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import { modernCar } from './modern';
import { BodyKit, carBody } from './car-body.js';

export type Surface =
  | 'paint' | 'glass' | 'trim' | 'black' | 'metal' | 'chrome' | 'tail' | 'core' | 'lens' | 'head'
  | 'reverse' | 'plate' | 'third' | 'halo' | 'white' | 'cargo' | 'sign' | 'art' | 'turn' | 'rubber' | 'livery' | 'crate';

export interface Wheel {
  x: number;
  y: number;
  z: number;
  side: number;
  scale: number;
}

export interface Model {
  body: Map<Surface, BufferGeometry>;
  wheel: Map<Surface, BufferGeometry>;
  wheels: Wheel[];
  radius: number;
  length: number;
  width: number;
}

export type Kind = 'lx3' | 'ioniq6' | 'coupe' | 'hatch' | 'sedan' | 'suv' | 'taxi' | 'van' | 'bus' | 'truck' | 'porter';

interface ShellPlan {
  /** Side silhouette as [z, y], front at negative z, running clockwise from the front bottom. */
  outline: [number, number][];
  /** Wheel arches cut into the bottom edge: centre and radius. */
  arches?: [number, number, number][];
  width: number;
  bevel: number;
  /** How much narrower the roof is, as a fraction. */
  tumble?: [number, number, number];
  /** Metres by which the middle of nose and tail bulge. */
  bow?: [number, number];
  crease?: number;
  /** Fewer divisions for cars in the distance. */
  plain?: boolean;
}

/** Extruded silhouette with rounded edges, a tapering cabin and bowed ends. */
export function shell({ outline, arches = [], width, bevel, tumble = [0, 0, 1], bow = [0, 0], crease = 0.7, plain = false }: ShellPlan) {
  const pts = outline.map(([z, y]) => new Vector2(z, y)),
    floor = outline[0][1];
  for (const [z, y, r] of arches.slice().sort((a, b) => b[0] - a[0])) {
    // The bottom edge is walked from back to front, so arches are added in that order.
    const reach = Math.sqrt(Math.max(0, r * r - (y - floor) ** 2)),
      a0 = Math.atan2(floor - y, reach);
    const parts = plain ? 7 : 14;
    for (let k = 0; k <= parts; k++) {
      const a = a0 + ((Math.PI - 2 * a0) * k) / parts;
      pts.push(new Vector2(z + Math.cos(a) * r, y + Math.sin(a) * r));
    }
  }
  const g = new ExtrudeGeometry(new Shape(pts), {
      depth: width - 2 * bevel,
      steps: plain ? 2 : 8,
      bevelEnabled: true,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelOffset: -bevel,
      bevelSegments: plain ? 1 : 3,
      curveSegments: 1,
    }),
    p = g.getAttribute('position'),
    zs = outline.map((q) => q[0]),
    front = Math.min(...zs),
    back = Math.max(...zs),
    middle = (front + back) / 2,
    half = width / 2;
  for (let i = 0; i < p.count; i++) {
    let x = p.getZ(i) - (width - 2 * bevel) / 2;
    const y = p.getY(i);
    let z = p.getX(i);
    const t = Math.min(1, Math.max(0, (y - tumble[1]) / Math.max(1e-3, tumble[2] - tumble[1])));
    x *= 1 - tumble[0] * t * t * (3 - 2 * t);
    const q = 1 - (x / half) ** 2;
    if (z < middle) z -= bow[0] * q * Math.max(0, 1 - (z - front) / 0.6);
    else z += bow[1] * q * Math.max(0, 1 - (back - z) / 0.6);
    p.setXYZ(i, x, y, z);
  }
  g.computeVertexNormals();
  const out = toCreasedNormals(g, crease),
    n = out.getAttribute('position').count;
  // Indexed, like the hand-made patches it is merged with.
  out.setIndex(Array.from({ length: n }, (_, i) => i));
  out.clearGroups();
  return out;
}

interface Kit {
  parts: Map<Surface, BufferGeometry[]>;
  add(name: Surface, g: BufferGeometry): void;
  patch(name: Surface, across: number, up: number, at: (u: number, v: number) => unknown): void;
  trim(name: Surface, radius: number, at: (t: number) => unknown, steps?: number): void;
  box(name: Surface, x: number, y: number, z: number, w: number, h: number, d: number, tilt?: number): void;
  merge(): Map<Surface, BufferGeometry>;
}
const kit = (detail: number) => new BodyKit(detail) as unknown as Kit;

const point = (x: number, y: number, z: number) => new Vector3(x, y, z);

/** Flat panel on a side wall, slightly proud of it. */
function side(k: Kit, name: Surface, s: number, x: number, y0: number, y1: number, z0: number, z1: number, lean: number | [number, number, number] = 0) {
  // Seen from outside, u runs left to right.
  k.patch(name, 1, 3, (u, v) => {
    const y = y0 + (y1 - y0) * v;
    let across = x;
    if (typeof lean === 'number') across -= lean * v;
    else {
      const t = Math.min(1, Math.max(0, (y - lean[1]) / (lean[2] - lean[1])));
      across *= 1 - lean[0] * t * t * (3 - 2 * t);
    }
    return point(s * across, y, s > 0 ? z1 + (z0 - z1) * u : z0 + (z1 - z0) * u);
  });
}
/** Panel on the front (dir −1) or back (dir 1). */
function end(k: Kit, name: Surface, dir: number, z: number, y0: number, y1: number, x0: number, x1: number, lean = 0, bow = 0, half = 1) {
  k.patch(name, bow ? 10 : 1, 1, (u, v) => {
    const x = dir < 0 ? x1 + (x0 - x1) * u : x0 + (x1 - x0) * u;
    return point(x, y0 + (y1 - y0) * v, z - dir * lean * v + dir * bow * (1 - (x / half) ** 2));
  });
}
function plate(k: Kit, y: number, z: number, dir: number, wide = 0.52, high = 0.115) {
  const g = new PlaneGeometry(wide, high);
  if (dir < 0) g.rotateY(Math.PI);
  k.add('plate', g.translate(0, y, z));
}

function wheelKit(detail: number, heavy: boolean) {
  const k = kit(detail),
    ring = (name: Surface, line: [number, number][], n = 26) => {
      for (let r = 1; r < line.length; r++) {
        const [a, ra] = line[r - 1],
          [b, rb] = line[r];
        k.patch(name, n, 1, (u, v) => {
          const q = u * Math.PI * 2,
            rad = ra + (rb - ra) * v;
          return point(a + (b - a) * v, Math.cos(q) * rad, Math.sin(q) * rad);
        });
      }
    };
  ring('rubber', [
    [-0.12, 0.23],
    [-0.13, 0.33],
    [-0.1, 0.36],
    [0.1, 0.36],
    [0.13, 0.33],
    [0.132, 0.235],
  ]);
  if (heavy) {
    ring('metal', [
      [0.13, 0.236],
      [0.03, 0.2],
      [0.02, 0.12],
      [0.1, 0.1],
      [0.1, 0],
    ]);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      k.box('chrome', 0.04, Math.cos(a) * 0.15, Math.sin(a) * 0.15, 0.03, 0.026, 0.026);
    }
  } else {
    ring('chrome', [
      [0.132, 0.236],
      [0.11, 0.215],
      [0.06, 0.2],
    ]);
    ring('trim', [
      [0.06, 0.2],
      [0.07, 0],
    ]);
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      k.trim('metal', 0.022, (t) => point(0.1, Math.cos(a) * (0.04 + 0.18 * t), Math.sin(a) * (0.04 + 0.18 * t)), 3);
    }
  }
  return k.merge();
}

const axles = (x: number, r: number, zs: number[]): Wheel[] =>
  zs.flatMap((z) => [-1, 1].map((s) => ({ x: s * x, y: r, z, side: s, scale: r / 0.36 })));

function lamps(k: Kit, s: number, x: number, w: number, y: number, h: number, z: number, dir: number) {
  if (dir < 0) {
    end(k, 'glass', -1, z, y - h / 2, y + h / 2, s * x - w / 2, s * x + w / 2);
    end(k, 'head', -1, z - 0.012, y - h * 0.16, y + h * 0.26, s * x - w * 0.38, s * x + w * 0.38);
    end(k, 'turn', -1, z - 0.012, y - h * 0.42, y - h * 0.26, s * x - w * 0.4, s * x + w * 0.4);
  } else {
    end(k, 'lens', 1, z, y - h / 2, y + h / 2, s * x - w / 2, s * x + w / 2);
    end(k, 'tail', 1, z + 0.01, y + h * 0.06, y + h * 0.42, s * x - w * 0.36, s * x + w * 0.36);
    end(k, 'turn', 1, z + 0.01, y - h * 0.16, y + h * 0.02, s * x - w * 0.36, s * x + w * 0.36);
    end(k, 'reverse', 1, z + 0.01, y - h * 0.42, y - h * 0.22, s * x - w * 0.36, s * x + w * 0.36);
  }
}

function mirror(k: Kit, s: number, x: number, y: number, z: number, h: number) {
  k.trim('black', 0.022, (t) => point(s * (x + 0.16 * t), y + 0.1, z + 0.02), 2);
  k.box('black', s * (x + 0.2), y, z, 0.09, h, 0.17);
  end(k, 'chrome', 1, z + 0.088, y - h * 0.42, y + h * 0.42, s * (x + 0.2) - 0.035, s * (x + 0.2) + 0.035);
}

/** One-box people carrier. */
function van(detail: number): Model {
  const k = kit(detail),
    w = 1.88,
    r = 0.345,
    f = -2.5,
    b = 2.45,
    h = w / 2;
  k.add('paint', shell({
    outline: [[f + 0.02, 0.3], [f, 0.62], [f + 0.08, 0.86], [f + 0.62, 1.08], [f + 1.5, 1.78], [f + 1.95, 1.93], [f + 2.6, 1.985], [b - 0.45, 1.975], [b - 0.12, 1.88], [b - 0.02, 1.1], [b, 0.62], [b - 0.03, 0.3]],
    arches: [[-1.56, r, 0.42], [1.5, r, 0.42]],
    width: w, bevel: 0.13, tumble: [0.115, 0.95, 1.98], bow: [0.13, 0.05],
  }));
  const lean: [number, number, number] = [0.115, 0.95, 1.98];
  for (const s of [-1, 1]) {
    side(k, 'glass', s, h + 0.008, 1.13, 1.71, -1.08, -0.42, lean);
    side(k, 'glass', s, h + 0.008, 1.1, 1.72, -0.34, 1.06, lean);
    side(k, 'glass', s, h + 0.008, 1.13, 1.71, 1.14, 2.18, lean);
    k.trim('trim', 0.014, (t) => point(s * (h - 0.012), 1.075, -1.3 + 3.55 * t), 4);
    for (const z of [-0.38, 1.1]) k.trim('black', 0.005, (t) => point(s * (h + 0.001 - (t > 0.6 ? (t - 0.6) * 0.16 : 0)), 0.36 + 1.4 * t, z), 6);
    k.box('chrome', s * (h + 0.006), 0.96, -0.6, 0.02, 0.028, 0.2);
    k.box('chrome', s * (h + 0.006), 0.96, 0.86, 0.02, 0.028, 0.2);
    k.box('trim', s * (h - 0.02), 0.3, 0, 0.06, 0.1, 2.1);
    mirror(k, s, h - 0.05, 1.18, -1.28, 0.2);
    // Slim running light across the nose, tall lamps at the back.
    k.patch('head', 8, 1, (u, v) => point(s * (0.1 + 0.72 * u), 0.79 + 0.028 * v, f - 0.105 + 0.12 * u * u + 0.02 * v));
    end(k, 'glass', -1, f - 0.045, 0.5, 0.66, s * 0.66 - 0.13, s * 0.66 + 0.13);
    end(k, 'head', -1, f - 0.056, 0.54, 0.62, s * 0.66 - 0.09, s * 0.66 + 0.09);
    end(k, 'lens', 1, b + 0.018, 0.86, 1.52, s * 0.8 - 0.055, s * 0.8 + 0.055, 0.06);
    end(k, 'tail', 1, b + 0.026, 0.88, 1.5, s * 0.8 - 0.03, s * 0.8 + 0.03, 0.06);
    end(k, 'turn', 1, b + 0.03, 0.5, 0.56, s * 0.7 - 0.12, s * 0.7 + 0.12);
  }
  // Windscreen and tailgate glass follow the raked faces.
  k.patch('glass', 10, 4, (u, v) => {
    const x = (1 - 2 * u) * (0.8 - 0.1 * v);
    return point(x, 1.11 + 0.66 * v, f + 0.62 + 0.875 * v - 0.026 - 0.12 * (1 - (x / h) ** 2) * (1 - 0.35 * v));
  });
  k.patch('glass', 8, 2, (u, v) => {
    const x = (2 * u - 1) * (0.74 - 0.05 * v);
    return point(x, 1.12 + 0.6 * v, b + 0.045 - 0.085 * v - 0.05 * (x / h) ** 2);
  });
  end(k, 'black', -1, f - 0.075, 0.34, 0.6, -0.42, 0.42, 0, 0.03, h);
  end(k, 'third', 1, b - 0.02, 1.78, 1.81, -0.3, 0.3);
  plate(k, 0.44, f - 0.125, -1);
  plate(k, 0.66, b + 0.075, 1);
  k.box('black', 0, 0.26, 0, w - 0.4, 0.1, 4.4);
  return { body: k.merge(), wheel: wheelKit(detail, false), wheels: axles(h - 0.13, r, [-1.56, 1.5]), radius: r, length: 4.95, width: w };
}

/** Nine-metre town bus. */
function bus(detail: number): Model {
  const k = kit(detail),
    w = 2.36,
    r = 0.46,
    f = -4.6,
    b = 4.6,
    h = w / 2;
  k.add('livery', shell({
    outline: [[f + 0.03, 0.34], [f, 0.9], [f + 0.03, 1.5], [f + 0.16, 2.7], [f + 0.3, 3.06], [f + 0.62, 3.16], [b - 0.5, 3.16], [b - 0.16, 3.06], [b - 0.04, 2.6], [b, 0.9], [b - 0.03, 0.34]],
    arches: [[-2.74, r, 0.56], [1.75, r, 0.56]],
    width: w, bevel: 0.14, tumble: [0.035, 1.2, 3.1], bow: [0.12, 0.04],
  }));
  const taper: [number, number, number] = [0.035, 1.2, 3.1];
  for (const s of [-1, 1]) {
    const x = h + 0.008;
    // Continuous dark band of windows with slim pillars.
    side(k, 'black', s, x, 1.34, 2.62, -4.28, 4.22, taper);
    for (let i = 0; i < 7; i++) {
      const z = -4.2 + i * 1.2,
        door = s > 0 && (i === 0 || i === 3);
      side(k, 'glass', s, x + 0.01, door ? 0.5 : 1.42, 2.54, z + 0.05, z + 1.12, taper);
      if (!door) side(k, 'trim', s, x + 0.016, 2.18, 2.2, z + 0.06, z + 1.11, taper);
      if (door) {
        side(k, 'black', s, x + 0.004, 0.42, 1.42, z, z + 1.18, taper);
        for (const e of [0.05, 0.585, 1.12]) k.trim('trim', 0.018, (t) => point(s * (x + 0.012 - 0.045 * t), 0.46 + 2.1 * t, z + e), 2);
        k.trim('chrome', 0.012, (t) => point(s * (x + 0.03), 0.95 + 0.8 * t, z + 0.5), 2);
      }
    }
    side(k, 'art', s, x + 0.004, 0.98, 1.27, s > 0 ? 0.75 : -0.6, s > 0 ? 3.55 : 2.2);
    k.box('trim', s * (h - 0.02), 0.36, 0, 0.05, 0.1, 8.9);
    lamps(k, s, 0.92, 0.36, 0.86, 0.3, f - 0.06, -1);
    lamps(k, s, 1.0, 0.2, 1.08, 0.72, b + 0.022, 1);
    k.trim('black', 0.03, (t) => point(s * (h - 0.14 + 0.34 * t), 2.72 + 0.1 * Math.sin(t * Math.PI), f + 0.06 - 0.3 * t), 5);
    k.box('black', s * (h + 0.2), 2.5, f - 0.24, 0.2, 0.44, 0.11);
    for (const z of [-3.6, -0.6, 2.9]) k.box('turn', s * (h + 0.012), 0.62, z, 0.02, 0.05, 0.12);
  }
  k.patch('glass', 14, 3, (u, v) => {
    const x = (1 - 2 * u) * (1.07 - 0.02 * v);
    return point(x, 1.22 + 1.36 * v, f - 0.025 + 0.13 * v - 0.12 * (1 - (x / h) ** 2));
  });
  k.patch('sign', 10, 1, (u, v) => {
    const x = (1 - 2 * u) * 0.84;
    return point(x, 2.66 + 0.27 * v, f + 0.075 + 0.075 * v - 0.12 * (1 - (x / h) ** 2));
  });
  end(k, 'glass', 1, b + 0.012, 1.62, 2.52, -0.96, 0.96, 0.03, 0.04, h);
  end(k, 'sign', 1, b + 0.03, 2.62, 2.86, -0.5, 0.5, 0.03, 0.02, h);
  end(k, 'black', 1, b + 0.012, 0.72, 1.3, -0.78, 0.78, 0, 0.04, h);
  for (let i = 0; i < 6; i++) end(k, 'trim', 1, b + 0.018, 0.78 + i * 0.085, 0.8 + i * 0.085, -0.74, 0.74, 0, 0.04, h);
  end(k, 'third', 1, b + 0.03, 2.94, 2.98, -0.35, 0.35);
  end(k, 'black', -1, f - 0.01, 0.4, 0.62, -0.7, 0.7, 0, 0.1, h);
  for (const x of [-0.5, 0.4]) k.trim('black', 0.014, (t) => point(x + 0.62 * t, 1.24 + 0.1 * t, f - 0.16), 2);
  // Air conditioner and vents on the roof.
  k.add('white', shell({ outline: [[-1.5, 3.14], [-1.3, 3.36], [1.5, 3.36], [1.72, 3.14]], width: 1.62, bevel: 0.05 }));
  k.box('trim', 0, 3.2, 3, 0.8, 0.09, 0.8);
  plate(k, 0.5, f - 0.125, -1, 0.44, 0.22);
  plate(k, 0.52, b + 0.055, 1, 0.44, 0.22);
  k.box('black', 0, 0.34, 0, w - 0.36, 0.12, 8.8);
  return { body: k.merge(), wheel: wheelKit(detail, true), wheels: axles(h - 0.17, r, [-2.74, 1.75]), radius: r, length: 9.2, width: w };
}

function cab(k: Kit, f: number, long: number, w: number, top: number, sill: number) {
  const h = w / 2;
  k.add('paint', shell({
    outline: [[f + 0.03, sill], [f, sill + 0.42], [f + 0.05, sill + 0.72], [f + 0.4, top - 0.18], [f + 0.56, top - 0.03], [f + 0.8, top], [f + long - 0.08, top - 0.02], [f + long, top - 0.12], [f + long, sill]],
    width: w, bevel: 0.1, tumble: [0.08, sill + 0.7, top], bow: [0.09, 0],
  }));
  const y0 = sill + 0.74,
    y1 = top - 0.16;
  k.patch('glass', 10, 3, (u, v) => {
    const x = (1 - 2 * u) * (h - 0.11 - 0.05 * v);
    return point(x, y0 + (y1 - y0) * v, f + 0.045 + 0.335 * v - 0.026 - 0.09 * (1 - (x / h) ** 2) * (1 - 0.5 * v));
  });
  for (const s of [-1, 1]) {
    side(k, 'glass', s, h + 0.008, y0 + 0.02, y1 + 0.02, f + 0.42, f + long - 0.32, [0.08, sill + 0.7, top]);
    k.box('black', s * (h + 0.006), y0 - 0.12, f + long - 0.42, 0.02, 0.035, 0.18);
    k.trim('black', 0.005, (t) => point(s * (h + 0.001), sill + 0.08 + (y0 - sill) * t, f + long - 0.2), 3);
    mirror(k, s, h - 0.03, y0 + 0.16, f + 0.3, 0.3);
  }
}

/** One-tonne cab-over pickup, the workhorse of every orchard. */
function porter(detail: number): Model {
  const k = kit(detail),
    w = 1.74,
    r = 0.325,
    f = -2.55,
    b = 2.55,
    h = w / 2;
  cab(k, f, 1.62, w, 1.96, 0.42);
  for (const s of [-1, 1]) {
    lamps(k, s, 0.66, 0.3, 0.78, 0.2, f - 0.04, -1);
    lamps(k, s, 0.68, 0.3, 0.56, 0.14, b + 0.02, 1);
    // Drop sides with ribs.
    k.box('paint', s * (h - 0.02), 0.99, 0.86, 0.045, 0.38, 3.36);
    for (let i = 0; i < 8; i++) k.box('trim', s * (h + 0.008), 0.99, -0.7 + i * 0.45, 0.02, 0.34, 0.03);
    k.trim('chrome', 0.018, (t) => point(s * (h - 0.05), 1.18 + 0.72 * Math.min(1, t * 2), -0.85 + 0.02 * t), 4);
  }
  k.trim('chrome', 0.02, (t) => point((h - 0.05) * (1 - 2 * t), 1.9, -0.85), 2);
  k.box('paint', 0, 0.99, b - 0.03, w - 0.05, 0.38, 0.045);
  k.box('metal', 0, 0.8, 0.86, w - 0.04, 0.07, 3.4);
  k.box('black', 0, 0.62, 0.3, 0.8, 0.2, 4.6);
  k.box('black', 0, 0.47, f - 0.02, w - 0.12, 0.2, 0.1);
  end(k, 'black', -1, f - 0.075, 0.68, 0.84, -0.44, 0.44, 0, 0.03, h);
  // Apple crates, neatly stacked.
  for (let i = 0; i < 5; i++)
    for (let j = 0; j < 3; j++)
      for (let l = 0; l < (i < 3 ? 2 : 1); l++) k.box('crate', (j - 1) * 0.51, 1.0 + l * 0.33, -0.42 + i * 0.6, 0.47, 0.31, 0.55);
  plate(k, 0.44, f - 0.085, -1);
  plate(k, 0.6, b + 0.03, 1);
  return { body: k.merge(), wheel: wheelKit(detail, true), wheels: axles(h - 0.14, r, [-1.62, 1.28]), radius: r, length: 5.1, width: w };
}

/** Delivery truck with an insulated box. */
function truck(detail: number): Model {
  const k = kit(detail),
    w = 2.1,
    r = 0.42,
    f = -3.3,
    b = 3.3,
    h = w / 2;
  cab(k, f, 1.86, w - 0.12, 2.36, 0.52);
  k.add('white', shell({ outline: [[-1.36, 1.0], [-1.36, 3.12], [b, 3.12], [b, 1.0]], width: w + 0.06, bevel: 0.035 }));
  // Wind deflector.
  k.add('paint', shell({ outline: [[f + 0.75, 2.35], [f + 1.55, 2.96], [f + 1.74, 2.98], [f + 1.74, 2.35]], width: 1.7, bevel: 0.1, bow: [0.1, 0] }));
  for (const s of [-1, 1]) {
    side(k, 'art', s, h + 0.036, 1.28, 2.86, -1.05, 3.0);
    k.box('chrome', s * (h + 0.03), 1.02, 0.97, 0.03, 0.07, 4.6);
    lamps(k, s, 0.78, 0.3, 0.86, 0.26, f - 0.05, -1);
    lamps(k, s, 0.78, 0.36, 0.72, 0.16, b + 0.02, 1);
    for (const y of [1.3, 2.05, 2.8]) k.box('chrome', s * 0.98, y, b + 0.03, 0.14, 0.08, 0.05);
    k.trim('chrome', 0.016, (t) => point(s * 0.16, 1.15 + 1.8 * t, b + 0.05), 2);
    k.box('metal', s * (h - 0.08), 0.62, 0.55, 0.05, 0.3, 2.3);
  }
  end(k, 'art', 1, b + 0.012, 2.1, 2.8, -0.9, 0.9);
  k.box('black', 0, 0.75, 0.9, 0.9, 0.3, 5);
  k.box('black', 0, 0.5, f - 0.02, w - 0.2, 0.26, 0.12);
  end(k, 'black', -1, f - 0.08, 0.98, 1.2, -0.7, 0.7, 0, 0.03, h);
  k.box('metal', 0, 0.55, b - 0.04, w - 0.2, 0.12, 0.08);
  plate(k, 0.5, f - 0.09, -1);
  plate(k, 0.75, b + 0.03, 1);
  return { body: k.merge(), wheel: wheelKit(detail, true), wheels: axles(h - 0.17, r, [-2.28, 1.95]), radius: r, length: 6.6, width: w };
}

export function buildModel(kind: Kind, detail: number): Model {
  if (kind === 'lx3' || kind === 'ioniq6') return modernCar(kind === 'lx3', detail);
  if (kind === 'van') return van(detail);
  if (kind === 'bus') return bus(detail);
  if (kind === 'porter') return porter(detail);
  if (kind === 'truck') return truck(detail);
  const base = carBody(kind === 'taxi' ? 'sedan' : kind, detail) as Model;
  if (kind === 'taxi') {
    const k = kit(detail);
    k.box('black', 0, 1.475, 0.1, 0.62, 0.05, 0.26);
    end(k, 'sign', -1, -0.03, 1.5, 1.66, -0.29, 0.29);
    end(k, 'sign', 1, 0.23, 1.5, 1.66, -0.29, 0.29);
    k.box('white', 0, 1.58, 0.1, 0.62, 0.165, 0.245);
    for (const [name, g] of k.merge()) base.body.set(name, g);
  }
  return { ...base, length: 4.6, width: 1.86 };
}

/** Flatten a model into one geometry with its surface properties per vertex. */
export function flatten(model: Model, surfaces: Record<Surface, { tone: [number, number, number]; look: [number, number, number, number] }>) {
  let count = 0,
    faces = 0;
  const list: { name: Surface; g: BufferGeometry; wheel?: Wheel; front?: boolean }[] = [];
  for (const [name, g] of model.body) if (name !== 'halo') list.push({ name, g });
  for (const w of model.wheels) for (const [name, g] of model.wheel) list.push({ name, g, wheel: w, front: w.z < 0 });
  for (const { g } of list) {
    const n = g.getAttribute('position').count;
    count += n;
    faces += g.index ? g.index.count : n;
  }
  const position = new Float32Array(count * 3),
    normal = new Float32Array(count * 3),
    uv = new Float32Array(count * 2),
    color = new Float32Array(count * 3),
    look = new Float32Array(count * 4),
    wheel = new Float32Array(count * 4),
    index = new Uint32Array(faces);
  let v = 0,
    f = 0;
  for (const { name, g, wheel: w, front } of list) {
    const p = g.getAttribute('position'),
      q = g.getAttribute('normal'),
      t = g.getAttribute('uv'),
      s = surfaces[name],
      n = p.count,
      flip = !!w && w.side < 0;
    for (let i = 0; i < n; i++) {
      const j = v + i;
      let x = p.getX(i),
        y = p.getY(i),
        z = p.getZ(i),
        nx = q.getX(i);
      if (w) {
        x = x * w.side * Math.min(1.2, w.scale) + w.x;
        y = y * w.scale + w.y;
        z = z * w.scale + w.z;
        nx *= w.side;
        wheel.set([w.x, w.y, w.z, front ? 2 : 1], 4 * j);
      }
      position.set([x, y, z], 3 * j);
      normal.set([nx, q.getY(i), q.getZ(i)], 3 * j);
      if (t) uv.set([t.getX(i), t.getY(i)], 2 * j);
      color.set(s.tone, 3 * j);
      look.set(s.look, 4 * j);
    }
    const count2 = g.index ? g.index.count : n;
    for (let i = 0; i < count2; i += 3) {
      const a = g.index ? g.index.getX(i) : i,
        b = g.index ? g.index.getX(i + 1) : i + 1,
        c = g.index ? g.index.getX(i + 2) : i + 2;
      index[f++] = v + a;
      index[f++] = v + (flip ? c : b);
      index[f++] = v + (flip ? b : c);
    }
    v += n;
  }
  const out = new BufferGeometry();
  out.setAttribute('position', new Float32BufferAttribute(position, 3));
  out.setAttribute('normal', new Float32BufferAttribute(normal, 3));
  out.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  out.setAttribute('aTone', new Float32BufferAttribute(color, 3));
  out.setAttribute('aLook', new Float32BufferAttribute(look, 4));
  out.setAttribute('aWheel', new Float32BufferAttribute(wheel, 4));
  out.setIndex(new BufferAttribute(count > 65535 ? index : new Uint16Array(index), 1));
  return out;
}
