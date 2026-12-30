import { CylinderGeometry, MathUtils, PlaneGeometry, SphereGeometry, Vector3 } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { BodyKit, monotone } from './car-body.js';
import type { Model, Surface, Wheel } from './shell';

const { lerp, smoothstep } = MathUtils;
const pos = (x: number, y: number, z: number) => new Vector3(x, y, z);
const sides = [-1, 1];
type Curve = (t: number) => Vector3;
type Profile = [z: number, halfWidth: number, shoulderY: number, crownY: number, roofHalfWidth: number];

/** Metres from the centre of the car. These are hand-drawn stations, not CAD or scanned parts. */
const flagship: Profile[] = [
  [-2.48, 0.924, 1.084, 1.153, 0.805],
  [-2.38, 0.962, 1.115, 1.19, 0.83],
  [-2.04, 0.98, 1.136, 1.21, 0.849],
  [-1.66, 0.99, 1.15, 1.225, 0.85],
  [-1.3, 0.976, 1.15, 1.248, 0.86],
  [-1.14, 0.965, 1.15, 1.303, 0.867],
  [-0.97, 0.96, 1.15, 1.424, 0.861],
  [-0.58, 0.957, 1.15, 1.692, 0.826],
  [-0.38, 0.957, 1.147, 1.746, 0.803],
  [0, 0.959, 1.147, 1.764, 0.794],
  [0.83, 0.965, 1.152, 1.773, 0.794],
  [1.43, 0.99, 1.161, 1.763, 0.8],
  [1.93, 0.979, 1.17, 1.74, 0.795],
  [2.11, 0.963, 1.172, 1.723, 0.787],
  [2.24, 0.951, 1.173, 1.69, 0.774],
  [2.34, 0.946, 1.17, 1.46, 0.817],
  [2.4, 0.94, 1.162, 1.248, 0.839],
  [2.47, 0.9, 1.12, 1.19, 0.823],
];
const streamliner: Profile[] = [
  [-2.39, 0.758, 0.49, 0.605, 0.679],
  [-2.33, 0.823, 0.568, 0.68, 0.705],
  [-2.18, 0.885, 0.672, 0.757, 0.748],
  [-1.98, 0.923, 0.755, 0.832, 0.765],
  [-1.56, 0.94, 0.816, 0.906, 0.79],
  [-1.34, 0.922, 0.843, 0.955, 0.81],
  [-1.17, 0.917, 0.858, 1.017, 0.816],
  [-0.89, 0.912, 0.882, 1.183, 0.791],
  [-0.54, 0.905, 0.905, 1.368, 0.75],
  [-0.26, 0.901, 0.918, 1.453, 0.714],
  [0.16, 0.904, 0.936, 1.49, 0.705],
  [0.43, 0.911, 0.945, 1.478, 0.708],
  [0.81, 0.915, 0.955, 1.395, 0.725],
  [1.14, 0.927, 0.96, 1.268, 0.74],
  [1.49, 0.94, 0.961, 1.116, 0.78],
  [1.76, 0.929, 0.946, 1.027, 0.795],
  [1.91, 0.914, 0.93, 1.002, 0.796],
  [2.04, 0.906, 0.91, 1.013, 0.8],
  [2.19, 0.88, 0.856, 0.974, 0.789],
  [2.31, 0.85, 0.77, 0.862, 0.745],
  [2.39, 0.798, 0.685, 0.773, 0.709],
];

function rounded(k: BodyKit, surface: Surface, x: number, y: number, z: number, w: number, h: number, d: number, r: number) {
  const g = new RoundedBoxGeometry(w, h, d, 1, r);
  g.setIndex(Array.from({ length: g.attributes.position.count }, (_, i) => i));
  k.add(surface, g.translate(x, y, z));
}

/** A spun tyre and a machined two-tone face. The same geometry is reflected at the other side. */
function alloys(suv: boolean, detail: number) {
  const k = new BodyKit(detail),
    rim = suv ? 0.24 : 0.25;
  const ring = (surface: Surface, section: [number, number][]) => {
    for (let i = 1; i < section.length; i++) {
      const [a, ra] = section[i - 1],
        [b, rb] = section[i];
      k.patch(surface, 44, 1, (u, v) => {
        const theta = u * Math.PI * 2,
          r = lerp(ra, rb, v);
        return pos(lerp(a, b, v), r * Math.cos(theta), r * Math.sin(theta));
      });
    }
  };
  ring('rubber', [
    [-0.126, 0],
    [-0.126, 0.303],
    [-0.121, 0.332],
    [-0.103, 0.353],
    [-0.087, 0.36],
    [0.09, 0.36],
    [0.112, 0.352],
    [0.125, 0.329],
    [0.13, 0.286],
    [0.128, rim],
  ]);
  ring('black', [
    [0.129, rim],
    [0.13, rim + 0.008],
    [0.122, rim + 0.009],
  ]);
  ring('chrome', [
    [0.119, rim],
    [0.136, rim],
    [0.138, rim - 0.014],
    [0.112, rim - 0.021],
  ]);
  ring('trim', [
    [0.12, rim - 0.02],
    [0.069, rim - 0.028],
    [0.067, 0],
  ]);
  ring('metal', [
    [0.072, 0.16],
    [0.08, 0.179],
    [0.083, 0.17],
    [0.085, 0],
  ]);
  ring('chrome', [
    [0.112, 0.067],
    [0.131, 0.063],
    [0.133, 0.032],
    [0.13, 0],
  ]);
  const pairs = suv ? 7 : 5;
  for (let i = 0; i < pairs; i++) {
    const a = (i / pairs) * 2 * Math.PI;
    for (const s of sides) {
      const spoke = (u: number, v: number, outer: boolean) => {
        const angle = a + s * (0.095 + v * (suv ? 0.134 : 0.195) + (u - 0.5) * lerp(suv ? 0.21 : 0.235, suv ? 0.102 : 0.195, v)) + (suv ? 0 : v * 0.11);
        const r = lerp(0.049, rim - 0.01, v);
        return pos(0.12 + 0.017 * Math.sin(v * 2.24) + (outer ? 0.001 : -0.01), Math.cos(angle) * r, Math.sin(angle) * r);
      };
      k.patch('chrome', 2, 4, (u, v) => spoke(u, v, true));
      for (const end of [0, 1]) k.patch('trim', 1, 4, (u, v) => spoke(end, v, u > 0.5));
    }
    if (!suv)
      k.patch('trim', 5, 2, (u, v) => {
        const angle = a + 0.11 + (u - 0.5) * (0.428 - 0.071 * v),
          r = 0.116 + 0.114 * v;
        return pos(0.113, r * Math.cos(angle), r * Math.sin(angle));
      });
  }
  for (let i = 0; i < 5; i++) {
    const a = (i * 2 * Math.PI) / 5;
    k.add('black', new CylinderGeometry(0.009, 0.01, 0.009, 6).rotateZ(Math.PI / 2).translate(0.135, 0.045 * Math.cos(a), 0.045 * Math.sin(a)));
  }
  return k.merge();
}

/** Shared tooling, two independent silhouettes. z is negative towards the nose. */
class Coachwork {
  readonly kit: BodyKit;
  readonly nose: number;
  readonly tail: number;
  readonly radius: number;
  readonly axles: number[];
  readonly sill: number;
  readonly station: (z: number, component: number) => number;
  constructor(
    readonly suv: boolean,
    readonly detail: number,
  ) {
    this.kit = new BodyKit(detail);
    this.nose = suv ? -2.48 : -2.39;
    this.tail = suv ? 2.47 : 2.39;
    this.sill = suv ? 0.235 : 0.158;
    this.radius = suv ? 0.393 : 0.36;
    this.axles = suv ? [-1.56, 1.41] : [-1.54, 1.41];
    this.station = monotone(suv ? flagship : streamliner);
  }

  /** A single continuous longitudinal reference for glazing, door cuts and exterior trim. */
  z = (u: number) => lerp(this.nose, this.tail, u);
  belt = (z: number) => this.station(z, 2);
  bow = (z: number, x: number) =>
    z - Math.sign(z) * (this.suv ? 0.165 : 0.238) * smoothstep(Math.abs(z), this.suv ? 1.99 : 1.75, Math.abs(z < 0 ? this.nose : this.tail)) * x ** 4;
  width = (z: number, y: number) => {
    const height = y - this.sill,
      f = this.belt(z) - y;
    const hip = this.suv ? 0.025 : 0.047;
    return (
      this.station(z, 1) -
      0.054 * (1 - smoothstep(height, 0, 0.125)) -
      0.011 * smoothstep(height, 0.15, 0.24) * (1 - smoothstep(height, 0.31, 0.51)) -
      hip * smoothstep(0.133 - f, 0, 0.133) +
      0.008 * Math.exp(-((f - 0.135) ** 2) * 900)
    );
  };
  side = (s: number, z: number, y: number, out = 0) => pos(s * (this.width(z, y) + out), y, this.bow(z, 1));
  // Window band and roof crown meet on the same rail over the entire length.
  cabin = (s: number, z: number, t: number, out = 0) => {
    const base = this.belt(z),
      cap = this.station(z, 3) - 0.041;
    const x = lerp(this.width(z, base), this.station(z, 4), 0.69 * t + 0.31 * t ** 4);
    return pos(s * (x + out), lerp(base, cap, t * (1.33 - 0.33 * t)), this.bow(z, x / this.station(z, 1)));
  };
  roof = (z: number, u: number, out = 0) => {
    const x = u * this.station(z, 4);
    return pos(x, this.station(z, 3) - 0.041 * u * u + out, this.bow(z, x / this.station(z, 1)));
  };
  end = (dir: number, x: number, y: number, out = 0) => {
    const z = dir < 0 ? this.nose : this.tail;
    return pos(x, y, this.bow(z, x / this.width(z, y)) + dir * out);
  };
  patch = (material: Surface, dir: number, x: number, y: number, w: number, h: number, out: number, rows = 1) => {
    this.kit.patch(material, Math.max(2, Math.ceil(w * 14)), rows, (u, v) => this.end(dir, x + (u - 0.5) * w * dir, y + (v - 0.5) * h, out));
  };
  plate = (dir: number, y: number, out: number) => {
    this.patch('trim', dir, 0, y, 0.563, 0.154, out - 0.01);
    this.kit.add('plate', new PlaneGeometry(0.52, 0.112).rotateY(dir < 0 ? Math.PI : 0).translate(0, y, (dir < 0 ? this.nose : this.tail) + dir * out));
  };
  line = (m: Surface, w: number, fn: Curve, n = 14) => this.kit.trim(m, w, fn, n);
  bottom = (z: number) => {
    const r = this.radius + 0.039;
    const gap = Math.min(Math.abs(z - this.axles[0]), Math.abs(z - this.axles[1]));
    const h = Math.sqrt(Math.max(0, r * r - gap * gap));
    return this.sill + (this.radius + h - this.sill) * (1 - smoothstep(gap, r - 0.012, r + 0.026));
  };

  skin() {
    const k = this.kit,
      suv = this.suv,
      nose = this.nose,
      tail = this.tail;
    const count = 144;
    for (const s of sides) {
      k.patch('paint', count, 15, (u, v) => {
        const z = this.z(u);
        return this.side(s, z, lerp(this.bottom(z), this.belt(z), v));
      });
      k.patch('paint', count, 10, (u, v) => this.cabin(s, this.z(u), v));
      // The inner face of the wheel wells and their continuous outer moulding.
      k.patch('black', count, 1, (u, v) => {
        const z = this.z(u),
          y = this.bottom(z);
        return this.side(s, z, y, v * -0.355);
      });
      for (const axle of this.axles) {
        const r = this.radius + 0.055;
        // Dark backing behind the wheel arch. It hides the suspension gap at grazing angles.
        k.add(
          'black',
          new CylinderGeometry(r - 0.012, r - 0.012, 0.058, 32)
            .rotateZ(Math.PI / 2)
            .scale(1, 0.926, 1)
            .translate(s * 0.626, this.radius + 0.027, axle),
        );
        const arc = (t: number, v: number) => {
          const a = lerp(-0.32, Math.PI + 0.32, t);
          const z = axle + Math.cos(a) * (r - 0.022 + v * (suv ? 0.048 : 0.023));
          const y = Math.max(this.sill, this.radius + Math.sin(a) * (r - 0.023 + v * (suv ? 0.055 : 0.025)));
          return this.side(s, z, y, 0.014 + 0.008 * Math.sin(v * Math.PI));
        };
        k.patch(suv ? 'trim' : 'paint', 44, 3, arc);
        this.line(suv ? 'metal' : 'trim', suv ? 0.006 : 0.005, (t) => arc(t, suv ? 1 : 0.08), 39);
      }
      const start = this.axles[0] + this.radius + 0.062,
        end = this.axles[1] - this.radius - 0.06;
      k.patch('trim', 24, 3, (u, v) => this.side(s, lerp(start, end, u), this.sill + v * 0.083, 0.016));
      this.line(suv ? 'chrome' : 'metal', 0.012, (t) => this.side(s, lerp(start, end, t), this.sill + 0.082, 0.023), 18);
      const split = suv ? 0.156 : 0.118;
      for (const [a, b, lower] of [
        [-1.08, -1.01, this.sill + 0.09],
        [split, split - 0.105, this.sill + 0.09],
        [suv ? 1.37 : 1.255, suv ? 0.817 : 0.894, this.sill + 0.09],
      ]) {
        this.line('black', 0.005, (t) => {
          const z = lerp(a, b, smoothstep(t, 0.04, 0.86));
          return this.side(s, z, Math.max(this.bottom(z) + 0.005, lerp(this.belt(a), lower, t)), 0.006);
        });
      }
      for (const z of [suv ? -0.067 : -0.126, suv ? 1.032 : 0.932]) {
        const y = this.belt(z) - (suv ? 0.11 : 0.087),
          x = this.width(z, y);
        rounded(k, 'trim', s * (x + 0.006), y, z, 0.021, 0.043, 0.18, 0.01);
        rounded(k, suv ? 'chrome' : 'paint', s * (x + 0.018), y + 0.002, z, 0.021, 0.032, 0.155, 0.009);
      }
      // Side mirrors on black stalks, with an indicator strip and a reflective face.
      const z = suv ? -0.913 : -0.853,
        y = this.belt(z) + 0.042;
      this.line('trim', 0.031, (t) => pos(s * (0.832 + t * 0.218), y + 0.07 * t, z + 0.045 * t), 3);
      const x = suv ? 1.068 : 1.018;
      for (const [name, h, r] of [
        ['trim', 0.076, 0.062],
        ['paint', 0.097, 0.057],
      ] as const)
        k.add(name, new SphereGeometry(1, 12, 8).scale(0.128, r, 0.094).translate(x * s, y + h, z + 0.034));
      k.add('metal', new SphereGeometry(1, 14, 6).scale(0.102, 0.049, 0.012).translate(s * x, y + 0.086, z + 0.114));
      this.line('turn', 0.008, (t) => pos(s * (x - 0.05 + 0.15 * t), y + 0.072, z - 0.063 + 0.041 * t * t), 6);
    }
    k.patch('paint', count, 18, (u, v) => this.roof(this.z(u), v * 2 - 1));
    k.box('black', 0, this.sill, 0, suv ? 1.35 : 1.23, 0.025, tail - nose - 0.4);
    for (const dir of sides) {
      const z = dir < 0 ? nose : tail;
      k.patch('paint', 34, 15, (u, v) => {
        const y = lerp(this.sill, this.belt(z), v);
        return this.end(dir, (u * 2 - 1) * dir * this.width(z, y), y);
      });
      k.patch('paint', 34, 5, (u, v) => {
        const edge = this.cabin(1, z, v),
          x = edge.x * (u * 2 - 1);
        return pos(x, edge.y + 0.041 * v * (1 - (u * 2 - 1) ** 2), this.bow(z, x / this.station(z, 1)));
      });
    }
  }

  skylight(z0: number, z1: number, w0: number, w1: number, isScreen = true) {
    const fn = (u: number, v: number, rise: number) => {
      const q = 2 * u - 1;
      const rearGate = this.suv && z0 > 2;
      const z = lerp(z0, z1, v) + (rearGate ? 0.011 : 0.055) * q * q * (1 - 2 * v);
      const p = this.roof(z, q * lerp(w0, w1, v), rise);
      if (rearGate) p.z += 0.012;
      return p;
    };
    this.kit.patch('glass', 24, 24, (u, v) => fn(u, v, 0.014));
    if (isScreen) {
      this.line('trim', 0.013, (t) => fn(t, 0, 0.015), 20);
      this.line('trim', 0.011, (t) => fn(t, 1, 0.015), 20);
      for (const t of [0, 1]) this.line('trim', 0.014, (u) => fn(t, u, 0.015), 21);
    }
  }

  windows() {
    const { suv, kit: k } = this;
    this.skylight(suv ? -1.195 : -1.274, suv ? -0.467 : -0.29, 0.99, 0.959);
    if (suv) {
      this.skylight(-0.36, 0.47, 0.765, 0.765, false);
      this.skylight(0.81, 1.61, 0.75, 0.75, false);
    } else this.skylight(-0.224, 0.62, 0.757, 0.768, false);
    this.skylight(suv ? 2.188 : 0.687, suv ? 2.455 : 1.811, 0.973, 0.988);
    for (const s of sides) {
      const glass = (u: number, v: number, raise: number) => {
        const front = suv ? -1.104 : -1.078,
          back = suv ? 2.057 : 1.615;
        const z = lerp(front + v * (suv ? 0.52 : 0.66), back - v * (suv ? 0.105 : 0.79), u);
        return this.cabin(s, z, lerp(0.077, 0.89, v), raise);
      };
      k.patch('glass', 58, 9, (u, v) => glass(u, v, 0.014));
      for (const t of [0, 1]) {
        this.line(t === 0 || suv ? 'chrome' : 'trim', t === 0 ? 0.013 : 0.017, (u) => glass(u, t, 0.017), 41);
        this.line('trim', 0.017, (u) => glass(t, u, 0.017), 14);
      }
      for (const [lo, hi, w] of suv
        ? [
            [0.128, 0.014, 0.129],
            [1.26, 1.169, 0.09],
          ]
        : [
            [0.102, -0.046, 0.109],
            [1.122, 0.813, 0.061],
          ]) {
        const p = (u: number, v: number) => this.cabin(s, lerp(lo, hi, v) + w * (u - 0.5), lerp(0.065, 0.908, v), 0.028);
        k.patch('trim', 2, 10, p);
        this.line('black', 0.005, (t) => p(0.5, t), 6);
      }
    }
  }

  build(): Model {
    this.skin();
    this.windows();
    if (this.suv) palisade(this);
    else ioniq(this);
    const wheels: Wheel[] = [];
    for (const side of sides)
      for (const z of this.axles) wheels.push({ side, z, x: side * (this.suv ? 0.831 : 0.806), y: this.radius, scale: this.radius / 0.36 });
    return {
      body: this.kit.merge(),
      wheel: alloys(this.suv, this.detail),
      wheels,
      radius: this.radius,
      length: this.suv ? 5.06 : 4.855,
      width: this.suv ? 1.98 : 1.88,
    };
  }
}

export function modernCar(suv: boolean, detail: number) {
  return new Coachwork(suv, detail).build();
}

/** Thin raised tailgate lettering drawn as short metallic strokes. */
const letters: Record<string, number[][]> = {
  P: [[0, 0, 0, 1, 0.86, 1, 1, 0.84, 1, 0.58, 0.88, 0.5, 0, 0.5]],
  A: [
    [0, 0, 0.48, 1, 0.55, 1, 1, 0],
    [0.22, 0.39, 0.77, 0.39],
  ],
  L: [[0, 1, 0, 0, 1, 0]],
  I: [[0.5, 1, 0.5, 0]],
  S: [[1, 1, 0.15, 1, 0, 0.84, 0, 0.63, 0.15, 0.5, 0.86, 0.5, 1, 0.36, 1, 0.14, 0.86, 0, 0, 0]],
  D: [[0, 0, 0, 1, 0.72, 1, 1, 0.8, 1, 0.2, 0.75, 0, 0, 0]],
  E: [
    [1, 1, 0, 1, 0, 0, 1, 0],
    [0, 0.5, 0.84, 0.5],
  ],
  O: [[0, 0.21, 0, 0.79, 0.2, 1, 0.8, 1, 1, 0.79, 1, 0.21, 0.8, 0, 0.2, 0, 0, 0.21]],
  N: [[0, 0, 0, 1, 1, 0, 1, 1]],
  Q: [
    [0, 0.21, 0, 0.79, 0.2, 1, 0.8, 1, 1, 0.79, 1, 0.21, 0.8, 0, 0.2, 0, 0, 0.21],
    [0.62, 0.35, 1.12, -0.11],
  ],
  '6': [[0.96, 1, 0.2, 1, 0, 0.78, 0, 0.18, 0.18, 0, 0.8, 0, 1, 0.2, 1, 0.44, 0.83, 0.55, 0, 0.55]],
};
function lettering(c: Coachwork, word: string, base: number, spacing: number, height: number, out: number) {
  const w = height * 0.79;
  [...word].forEach((letter, i) => {
    for (const stroke of letters[letter] ?? []) {
      const x = (i - (word.length - 1) / 2) * spacing - w * 0.5;
      for (let t = 2; t < stroke.length; t += 2) {
        const dx = (stroke[t] - stroke[t - 2]) * w,
          dy = (stroke[t + 1] - stroke[t - 1]) * height;
        const thick = 0.0035 / Math.hypot(dx, dy);
        c.kit.patch('chrome', 1, 1, (u, v) =>
          c.end(1, x + stroke[t - 2] * w + dx * u + thick * dy * (v * 2 - 1), base + stroke[t - 1] * height + dy * u - thick * dx * (v * 2 - 1), out),
        );
      }
    }
  });
}
function badge(c: Coachwork, dir: number, y: number, out: number, width: number) {
  const at = (x: number, h: number) => c.end(dir, x * width, y + h * width * 0.51, out);
  c.line('chrome', 0.0055, (t) => at(Math.cos(t * Math.PI * 2), Math.sin(t * Math.PI * 2)), 28);
  for (const s of sides) c.line('chrome', 0.008, (t) => at(s * 0.4 + (t - 0.5) * 0.54, lerp(-0.76, 0.76, t)), 5);
  c.line('chrome', 0.007, (t) => at(lerp(-0.34, 0.34, t), 0), 4);
}

/** LX3: upright tailgate, bright D-pillar frame, stacked LED blocks and a horizontal grille. */
function palisade(c: Coachwork) {
  const k = c.kit;
  for (const s of sides) {
    const leg = (t: number, y: number) => c.roof(lerp(-0.324, 2.047, t), s * 0.873, y);
    c.line('metal', 0.024, (t) => leg(t, 0.064), 30);
    c.line('chrome', 0.012, (t) => leg(t, 0.083), 30);
    for (const z of [-0.32, 0.73, 2.028]) {
      const p = c.roof(z, s * 0.87, 0.029);
      rounded(k, 'trim', p.x, p.y, p.z, 0.077, 0.076, 0.225, 0.021);
    }
    // Bright border behind the long third window and dark, wraparound rear glass.
    k.patch('metal', 5, 12, (u, v) => c.cabin(s, lerp(2.046 - 0.105 * v, 2.147 - 0.107 * v, u), lerp(0.055, 0.94, v), 0.026));
    k.patch('glass', 12, 8, (u, v) => c.cabin(s, lerp(2.143 - 0.107 * v, 2.406 - 0.215 * v, u), lerp(0.05, 0.928, v), 0.014));
    c.line('chrome', 0.011, (t) => c.cabin(s, 2.046 - 0.105 * t, lerp(0.056, 0.926, t), 0.032), 14);
    c.line('metal', 0.006, (t) => c.roof(lerp(-2.421, -1.12, t), s * lerp(0.77, 0.89, t), 0.004), 16);

    // Daytime running lights and the inboard projector lenses.
    const x = s * 0.805;
    c.patch('trim', -1, x, 0.784, 0.203, 0.565, 0.022, 9);
    c.patch('glass', -1, x, 0.784, 0.187, 0.535, 0.027, 9);
    for (let row = 0; row < 5; row++) {
      const y = 0.58 + row * 0.101;
      c.patch('head', -1, x, y, 0.143, 0.056, 0.034, 3);
      c.patch('white', -1, x, y + 0.032, 0.148, 0.009, 0.034);
    }
    c.patch('turn', -1, x, 0.503, 0.156, 0.025, 0.032);
    c.patch('trim', -1, s * 0.656, 0.756, 0.097, 0.405, 0.035);
    for (let j = 0; j < 3; j++) {
      const y = 0.624 + j * 0.132;
      c.patch('metal', -1, s * 0.652, y, 0.083, 0.112, 0.038);
      c.patch('head', -1, s * 0.652, y, 0.061, 0.07, 0.042);
    }
    // Matching vertical rear lamps curve round the corner of the quarter panel.
    c.patch('trim', 1, s * 0.774, 0.886, 0.206, 0.709, 0.019, 13);
    c.patch('lens', 1, s * 0.775, 0.887, 0.186, 0.681, 0.026, 15);
    const corner = (u: number, y: number, extra: number) => {
      if (u < 0.5) return c.end(1, s * lerp(0.824, c.width(c.tail, y), u * 2), y, 0.019 + extra);
      return c.side(s, lerp(c.tail, 2.359, u * 2 - 1), y, 0.013 + extra);
    };
    k.patch('lens', 12, 9, (u, v) => corner(u, lerp(0.566, 1.142, v), 0));
    for (let i = 0; i < 6; i++) {
      const y = 0.636 + i * 0.104;
      c.patch('tail', 1, s * 0.781, y, 0.144, 0.068, 0.034, 3);
      c.patch('core', 1, s * 0.783, y - 0.018, 0.127, 0.011, 0.037);
      if (i < 5) k.patch('tail', 12, 2, (u, v) => corner(u, y - 0.028 + 0.054 * v, 0.01));
    }
    c.patch('turn', 1, s * 0.771, 0.574, 0.156, 0.033, 0.032);
    c.patch('reverse', 1, s * 0.58, 0.464, 0.188, 0.042, 0.035);
    c.patch('lens', 1, s * 0.756, 0.396, 0.138, 0.03, 0.037);
    c.line('black', 0.006, (t) => c.end(1, s * (0.648 - 0.018 * Math.sin(t * 3.14)), lerp(0.46, 1.17, t), 0.009), 12);
    k.patch('trim', 12, 3, (u, v) => c.side(s, lerp(1.88, 2.412, u), 0.263 + 0.13 * v, 0.012));
    k.patch('trim', 12, 3, (u, v) => c.side(s, lerp(-2.416, -2.004, u), 0.255 + 0.136 * v, 0.008));
    c.line('chrome', 0.014, (t) => c.side(s, lerp(1.895, 2.419, t), 0.376, 0.019), 10);
  }
  c.patch('trim', -1, 0, 0.724, 1.404, 0.698, 0.009, 7);
  c.patch('black', -1, 0, 0.725, 1.288, 0.637, 0.012);
  for (let q = 0; q < 15; q++) c.patch('metal', -1, (q - 7) * 0.084, 0.738, 0.008, 0.597, 0.02);
  for (let j = 0; j < 7; j++) {
    const y = 0.464 + j * 0.0897,
      w = 1.135 + j * 0.012;
    c.patch('metal', -1, 0, y, w, 0.052, 0.022, 2);
    c.patch('chrome', -1, 0, y + 0.018, w, 0.014, 0.028);
    c.patch('trim', -1, 0, y - 0.016, w, 0.013, 0.028);
  }
  c.patch('chrome', -1, 0, 1.067, 1.394, 0.028, 0.027);
  c.patch('head', -1, 0, 1.079, 1.441, 0.012, 0.031);
  badge(c, -1, 1.124, 0.022, 0.071);
  c.patch('trim', -1, 0, 0.352, 1.7, 0.158, 0.018, 3);
  c.patch('metal', -1, 0, 0.297, 1.534, 0.056, 0.034);
  c.patch('black', -1, 0, 0.373, 1.07, 0.057, 0.027);
  c.plate(-1, 0.552, 0.05);

  // Floating tailgate lip, high-mounted stop, black ceramic border and silver kick plate.
  rounded(k, 'paint', 0, 1.727, 2.168, 1.66, 0.092, 0.347, 0.041);
  rounded(k, 'trim', 0, 1.695, 2.258, 1.578, 0.064, 0.205, 0.03);
  k.box('third', 0, 1.706, 2.368, 0.678, 0.028, 0.021);
  c.patch('glass', 1, 0, 1.165, 1.456, 0.124, 0.022, 4);
  c.line('metal', 0.006, (t) => c.end(1, (2 * t - 1) * 0.657, 1.105, 0.032), 19);
  c.patch('trim', 1, 0, 1.115, 1.334, 0.018, 0.017);
  badge(c, 1, 1.046, 0.016, 0.101);
  lettering(c, 'PALISADE', 0.872, 0.12, 0.053, 0.014);
  c.line('metal', 0.007, (t) => c.end(1, (2 * t - 1) * 0.645, 0.559 + 0.021 * (2 * t - 1) ** 2, 0.011), 28);
  c.patch('trim', 1, 0, 0.386, 1.692, 0.245, 0.019, 5);
  c.patch('metal', 1, 0, 0.312, 1.532, 0.091, 0.031, 3);
  c.patch('chrome', 1, 0, 0.352, 1.492, 0.015, 0.035);
  c.patch('black', 1, 0, 0.44, 0.672, 0.165, 0.032);
  c.plate(1, 0.444, 0.055);
  k.add('paint', new SphereGeometry(1, 12, 6).scale(0.038, 0.08, 0.109).translate(0, 1.76, 1.89));
}

/** First-series IONIQ 6. Parametric pixels, flush waist, a flying brake wing and a second ducktail. */
function ioniq(c: Coachwork) {
  const k = c.kit;
  for (const s of sides) {
    c.line('trim', 0.007, (t) => c.roof(lerp(-2.25, -1.22, t), s * lerp(0.64, 0.949, t), 0.006), 18);
    c.line('metal', 0.008, (t) => c.cabin(s, lerp(-1.19, 1.677, t), 0.077, 0.021), 37);
    // Headlight pockets run up the bonnet, not across the bumper.
    const lens = (u: number, v: number, lift: number) => {
      const z = lerp(-2.305, -1.924, u) + 0.064 * (1 - v);
      return c.roof(z, s * lerp(0.616 + 0.27 * u, 0.99, v), lift);
    };
    k.patch('trim', 14, 5, (u, v) => lens(u, v, 0.011));
    k.patch('glass', 14, 5, (u, v) => lens(u * 0.936 + 0.018, v * 0.9 + 0.058, 0.016));
    c.line('head', 0.012, (t) => lens(0.06 + t * 0.88, 0.885, 0.029), 17);
    c.line('head', 0.009, (t) => lens(0.038, t * 0.889, 0.03), 7);
    for (let i = 0; i < 4; i++) {
      const v = 0.068 + i * 0.194;
      k.patch('head', 2, 2, (u, t) => lens(0.142 + 0.105 * u, v + 0.152 * t, 0.032));
    }
    c.patch('turn', -1, s * 0.624, 0.479, 0.147, 0.019, 0.026);
    c.patch('trim', -1, s * 0.666, 0.317, 0.131, 0.248, 0.016, 5);
    c.patch('metal', -1, s * 0.661, 0.32, 0.021, 0.191, 0.032, 4);
    k.patch('trim', 9, 3, (u, v) => c.side(s, lerp(-2.34, -2.039, u), 0.187 + 0.267 * v * (1 - u * 0.75), 0.011));
    // The tail light bar flows over the wider shoulders.
    k.patch('glass', 12, 3, (u, v) => c.side(s, lerp(1.801, c.tail, u), 0.645 + 0.092 * v - 0.033 * u, 0.019));
    k.patch('glass', 5, 4, (u, v) => c.end(1, s * lerp(0.735, c.width(c.tail, 0.659), u), 0.606 + 0.104 * v, 0.026));
    c.patch('tail', 1, s * 0.775, 0.674, 0.021, 0.022, 0.031);
    for (let i = 0; i < 10; i++) {
      const z = 1.816 + i * 0.052;
      k.patch('tail', 2, 1, (u, v) => c.side(s, z + u * 0.038, 0.692 - 0.054 * (z - 1.81) + 0.027 * v, 0.026));
    }
    k.patch('trim', 10, 4, (u, v) => c.side(s, lerp(1.886, 2.366, u), 0.218 + 0.185 * v * (0.31 + 0.69 * u), 0.007));
    c.patch('trim', 1, s * 0.688, 0.393, 0.104, 0.281, 0.029, 5);
    for (let i = 0; i < 6; i++) c.patch(i < 2 ? 'lens' : 'tail', 1, s * 0.686, 0.305 + i * 0.032, 0.046, 0.021, 0.039);
    c.patch('turn', 1, s * 0.602, 0.58, 0.143, 0.023, 0.029);
    c.patch('reverse', 1, s * 0.592, 0.549, 0.12, 0.013, 0.024);
    c.line('trim', 0.006, (t) => c.end(1, s * 0.566, lerp(0.47, 0.772, t), 0.013), 10);
  }
  c.patch('trim', -1, 0, 0.263, 1.235, 0.167, 0.011, 4);
  c.patch('metal', -1, 0, 0.303, 1.222, 0.014, 0.018);
  for (const s of sides) c.patch('black', -1, s * 0.309, 0.263, 0.518, 0.082, 0.02);
  c.patch('metal', -1, 0, 0.184, 1.397, 0.028, 0.017);
  c.plate(-1, 0.39, 0.034);
  c.line('chrome', 0.005, (t) => c.roof(-2.279 + 0.039 * Math.cos(t * Math.PI * 2), 0.118 * Math.sin(t * Math.PI * 2), 0.012), 25);
  for (const s of sides) c.line('chrome', 0.006, (t) => c.roof(-2.31 + t * 0.057, s * 0.041 - 0.054 * t + 0.031, 0.013), 4);
  c.line('chrome', 0.005, (t) => c.roof(-2.28, t * 0.078 - 0.036, 0.014), 4);

  const wing = (x: number, y: number, z: number) => pos(x, 1.046 + 0.033 * (1 - x * x) + y, 1.769 + z - 0.109 * x * x);
  k.patch('trim', 32, 5, (u, v) => wing((2 * u - 1) * 0.831, 0.034 * Math.sin(v * Math.PI), v * 0.244 - 0.147));
  k.patch('trim', 32, 3, (u, v) => wing((2 * u - 1) * 0.831, -0.047 * v, 0.097 - 0.018 * v));
  for (const s of sides) {
    k.patch('trim', 6, 6, (u, v) => wing(s * (0.763 + 0.063 * v), -0.161 * v, (u - 0.56) * 0.22));
  }
  for (let i = -13; i <= 13; i++) {
    k.patch('third', 1, 1, (u, v) => wing((i + u * 0.772 - 0.385) * 0.032, -0.034 + v * 0.023, 0.101));
  }
  // Painted lip on the boot lid.
  k.patch('paint', 32, 5, (u, v) => pos((u * 2 - 1) * 0.845, 0.953 - 0.036 * (2 * u - 1) ** 2 + 0.069 * v, 2.126 + 0.105 * v - 0.085 * (2 * u - 1) ** 2));
  k.patch('trim', 32, 4, (u, v) => pos((u * 2 - 1) * 0.845, 0.951 - 0.036 * (2 * u - 1) ** 2 + 0.069 * v, 2.282 - 0.05 * v - 0.085 * (2 * u - 1) ** 2));
  c.patch('glass', 1, 0, 0.652, 1.568, 0.099, 0.029, 4);
  for (let j = -23; j <= 23; j++) {
    const x = j * 0.0324;
    c.patch('tail', 1, x, 0.674, 0.025, 0.025, 0.036);
    c.patch('lens', 1, x, 0.639, 0.024, 0.019, 0.036);
  }
  c.patch('trim', 1, 0, 0.226, 1.44, 0.113, 0.012, 3);
  c.patch('metal', 1, 0, 0.226, 1.296, 0.048, 0.021);
  for (let i = -5; i <= 5; i++) c.patch('black', 1, i * 0.103, 0.208, 0.023, 0.068, 0.032);
  c.plate(1, 0.363, 0.038);
  lettering(c, 'IONIQ 6', 0.521, 0.076, 0.045, 0.019);
  c.line('chrome', 0.005, (t) => c.roof(2.318 + 0.031 * Math.cos(t * 2 * Math.PI), 0.102 * Math.sin(t * 2 * Math.PI), 0.011), 21);
  for (const s of sides) c.line('chrome', 0.006, (t) => c.roof(2.294 + 0.046 * t, s * 0.041 + 0.025 - 0.05 * t, 0.014), 4);
  c.line('chrome', 0.005, (t) => c.roof(2.317, t * 0.078 - 0.036, 0.014), 4);
  k.add('paint', new SphereGeometry(1, 12, 6).scale(0.029, 0.062, 0.094).translate(0, 1.417, 0.724));
}
