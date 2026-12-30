/** Grows tree meshes from a few botanical parameters. Everything is unit height. */
import { BufferAttribute, BufferGeometry, Sphere, Vector3 } from 'three';
import { stream } from '../engine/noise';

/** Cells of public/textures/plants.webp, row major. */
export const enum Cell {
  Oak,
  Ash,
  Spruce,
  Aspen,
  RedPine,
  Blossom,
  CherryLeaf,
  Willow,
  Grass,
  TallGrass,
  SilverGrass,
  Flowers,
  PineBark,
  OakBark,
  Ginkgo,
  Apple,
}

export type SpeciesName =
  | 'redpine'
  | 'redpine2'
  | 'whitepine'
  | 'whitepine2'
  | 'oak'
  | 'oak2'
  | 'ash'
  | 'ash2'
  | 'cherry'
  | 'ginkgo'
  | 'zelkova'
  | 'willow'
  | 'apple'
  | 'bush';

interface Habit {
  leaf: Cell;
  bark: Cell;
  form: 'spreading' | 'whorled' | 'umbrella' | 'cone' | 'weeping' | 'shrub';
  /** Crown width over height. */
  width: number;
  /** Bare trunk share of the height. */
  bole: number;
  clumps: number;
  cards: number;
  /** Spray length over height. */
  spray: number;
  trunk: number;
  lean: number;
  seed: number;
  evergreen?: boolean;
  barkTone?: [number, number, number];
  height: [number, number];
}

export const SPECIES: Record<SpeciesName, Habit> = {
  redpine: { leaf: Cell.RedPine, bark: Cell.PineBark, form: 'umbrella', width: 0.62, bole: 0.42, clumps: 13, cards: 22, spray: 0.17, trunk: 0.019, lean: 0.075, seed: 11, evergreen: true, barkTone: [1.25, 0.95, 0.8], height: [9, 17] },
  redpine2: { leaf: Cell.RedPine, bark: Cell.PineBark, form: 'umbrella', width: 0.5, bole: 0.5, clumps: 11, cards: 22, spray: 0.16, trunk: 0.017, lean: 0.11, seed: 23, evergreen: true, barkTone: [1.25, 0.95, 0.8], height: [10, 19] },
  whitepine: { leaf: Cell.Spruce, bark: Cell.OakBark, form: 'whorled', width: 0.44, bole: 0.1, clumps: 17, cards: 9, spray: 0.17, trunk: 0.017, lean: 0.01, seed: 31, evergreen: true, height: [9, 18] },
  whitepine2: { leaf: Cell.Spruce, bark: Cell.OakBark, form: 'whorled', width: 0.36, bole: 0.16, clumps: 18, cards: 8, spray: 0.15, trunk: 0.015, lean: 0.015, seed: 37, evergreen: true, height: [11, 21] },
  oak: { leaf: Cell.Oak, bark: Cell.OakBark, form: 'spreading', width: 0.78, bole: 0.26, clumps: 15, cards: 24, spray: 0.2, trunk: 0.021, lean: 0.05, seed: 41, height: [8, 15] },
  oak2: { leaf: Cell.Oak, bark: Cell.OakBark, form: 'spreading', width: 0.6, bole: 0.34, clumps: 13, cards: 24, spray: 0.19, trunk: 0.018, lean: 0.07, seed: 43, height: [9, 17] },
  ash: { leaf: Cell.Ash, bark: Cell.OakBark, form: 'spreading', width: 0.62, bole: 0.3, clumps: 14, cards: 25, spray: 0.2, trunk: 0.017, lean: 0.06, seed: 53, height: [9, 18] },
  ash2: { leaf: Cell.Aspen, bark: Cell.OakBark, form: 'spreading', width: 0.54, bole: 0.28, clumps: 13, cards: 27, spray: 0.2, trunk: 0.016, lean: 0.05, seed: 59, height: [8, 16] },
  cherry: { leaf: Cell.CherryLeaf, bark: Cell.OakBark, form: 'spreading', width: 1.06, bole: 0.23, clumps: 17, cards: 26, spray: 0.22, trunk: 0.026, lean: 0.06, seed: 61, barkTone: [0.62, 0.5, 0.46], height: [6, 9.5] },
  ginkgo: { leaf: Cell.Ginkgo, bark: Cell.OakBark, form: 'cone', width: 0.46, bole: 0.2, clumps: 16, cards: 23, spray: 0.17, trunk: 0.019, lean: 0.01, seed: 71, height: [8, 14] },
  zelkova: { leaf: Cell.Aspen, bark: Cell.OakBark, form: 'spreading', width: 0.88, bole: 0.27, clumps: 17, cards: 26, spray: 0.18, trunk: 0.022, lean: 0.02, seed: 73, barkTone: [0.95, 0.9, 0.86], height: [7.5, 12] },
  willow: { leaf: Cell.Willow, bark: Cell.OakBark, form: 'weeping', width: 0.92, bole: 0.3, clumps: 15, cards: 20, spray: 0.4, trunk: 0.026, lean: 0.07, seed: 83, height: [8, 13] },
  apple: { leaf: Cell.Apple, bark: Cell.OakBark, form: 'spreading', width: 0.98, bole: 0.24, clumps: 10, cards: 21, spray: 0.27, trunk: 0.027, lean: 0.04, seed: 97, height: [2.7, 3.5] },
  bush: { leaf: Cell.Ash, bark: Cell.OakBark, form: 'shrub', width: 1.35, bole: 0.02, clumps: 7, cards: 17, spray: 0.52, trunk: 0.02, lean: 0, seed: 101, height: [0.9, 1.9] },
};

export const SPECIES_NAMES = Object.keys(SPECIES) as SpeciesName[];

type V = [number, number, number];
const add = (a: V, b: V, k = 1): V => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const len = (a: V) => Math.hypot(a[0], a[1], a[2]);
const norm = (a: V): V => {
  const l = len(a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
const cross = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/**
 * Vertex colour: r ambient occlusion, g leaf (1) or wood (0), b sway, a random tone.
 * `bare` drops the leaves of deciduous trees and shows their twigs instead.
 */
export function growTree(name: SpeciesName, bare: boolean, leafCell?: Cell, detail = 1) {
  const s = SPECIES[name],
    rnd = stream(s.seed),
    r = (a: number, b: number) => a + (b - a) * rnd(),
    position: number[] = [],
    normal: number[] = [],
    uv: number[] = [],
    color: number[] = [],
    index: number[] = [],
    leafless = bare && !s.evergreen,
    leaf = leafCell ?? s.leaf,
    crownBase = s.bole,
    centre: V = [0, (1 + crownBase) / 2, 0],
    half: V = [s.width / 2, (1 - crownBase) / 2, s.width / 2];

  const push = (p: V, n: V, u: number, v: number, cell: Cell, ao: number, wood: boolean, sway: number, tone: number) => {
    position.push(...p);
    normal.push(...n);
    const col = cell % 4,
      row = Math.floor(cell / 4),
      pad = 0.004;
    uv.push((col + pad + u * (1 - 2 * pad)) / 4, (row + 1 - pad - v * (1 - 2 * pad)) / 4);
    color.push(ao, wood ? 0 : 1, sway, tone);
    return position.length / 3 - 1;
  };

  /** Bent, tapering limb through the given points. */
  const limb = (points: V[], ra: number, rb: number, sides: number, shade: number) => {
    let first = -1;
    for (let i = 0; i < points.length; i++) {
      const a = points[Math.max(0, i - 1)],
        b = points[Math.min(points.length - 1, i + 1)],
        d = norm(add(b, a, -1));
      let x = cross(d, [0.3, 0.1, 1]);
      if (len(x) < 0.05) x = cross(d, [1, 0, 0]);
      x = norm(x);
      const y = cross(d, x),
        t = i / (points.length - 1),
        rad = ra + (rb - ra) * Math.pow(t, 0.8),
        start = position.length / 3;
      for (let k = 0; k <= sides; k++) {
        const q = (k / sides) * Math.PI * 2,
          n = add([x[0] * Math.cos(q), x[1] * Math.cos(q), x[2] * Math.cos(q)], y, Math.sin(q));
        push(add(points[i], n, rad), n, (k / sides) * 0.96 + 0.02, i % 2 ? 0.98 : 0.02, s.bark, shade, true, points[i][1] * 0.25, 0.5);
      }
      if (i) {
        for (let k = 0; k < sides; k++) {
          const o = first + k,
            e = start + k;
          index.push(o, e, o + 1, o + 1, e, e + 1);
        }
      }
      first = start;
    }
  };

  const outward = (p: V): V => {
    const d: V = [(p[0] - centre[0]) / half[0], (p[1] - centre[1]) / half[1] + 0.25, (p[2] - centre[2]) / half[2]];
    return norm(d);
  };
  const depth = (p: V) => {
    const d = Math.hypot((p[0] - centre[0]) / half[0], (p[1] - centre[1]) / half[1], (p[2] - centre[2]) / half[2]);
    return Math.min(1, Math.max(0, (d - 0.25) / 0.7));
  };

  /** One spray of leaves, or a fork of bare twigs in winter. */
  const spray = (base: V, dir: V, size: number, hang = 0) => {
    const d = norm([dir[0], dir[1] - hang, dir[2]]);
    let side = norm(cross(d, [r(-1, 1), r(-1, 1), r(-1, 1)]));
    if (!isFinite(side[0])) side = [1, 0, 0];
    if (leafless) {
      for (let k = 0; k < 3; k++) {
        const spread = add(d, side, (k - 1) * 0.55 + r(-0.15, 0.15)),
          tip = add(base, norm(spread), size * r(0.7, 1.05)),
          w = 0.0016 + size * 0.006,
          n = outward(tip),
          e = norm(cross(norm(spread), [r(-1, 1), 0.2, r(-1, 1)]));
        const o = push(add(base, e, w), n, 0.1, 0, s.bark, 0.75, true, 0.9, 0.5);
        push(add(base, e, -w), n, 0.2, 0, s.bark, 0.75, true, 0.9, 0.5);
        push(add(tip, e, -w * 0.25), n, 0.2, 1, s.bark, 0.75, true, 0.9, 0.5);
        push(add(tip, e, w * 0.25), n, 0.1, 1, s.bark, 0.75, true, 0.9, 0.5);
        index.push(o, o + 1, o + 2, o, o + 2, o + 3);
      }
      return;
    }
    const tone = rnd(),
      w = size * 0.5,
      tip = add(base, d, size),
      face = norm(cross(side, d)),
      bend = add(tip, face, size * r(-0.12, 0.12));
    const corner = (p: V, k: number, u: number, v: number, top: number) => {
      const q = add(p, side, k * w),
        o = outward(q),
        n = norm([o[0] + d[0] * 0.35, o[1] + d[1] * 0.35 + 0.12, o[2] + d[2] * 0.35]),
        ao = 0.34 + 0.66 * Math.pow(depth(q), 0.8);
      return push(q, n, u, v, leaf, ao * (0.86 + 0.14 * top), false, 0.55 + 0.45 * top, tone);
    };
    const o = corner(base, -1, 0, 0, 0);
    corner(base, 1, 1, 0, 0);
    corner(bend, 1, 1, 1, 1);
    corner(bend, -1, 0, 1, 1);
    index.push(o, o + 1, o + 2, o, o + 2, o + 3);
  };

  // Trunk with a gentle wander.
  const spine: V[] = [],
    turn = rnd() * 6.283,
    top = s.form === 'whorled' || s.form === 'cone' ? 0.97 : crownBase + (1 - crownBase) * 0.55,
    parts = s.form === 'umbrella' ? 9 : 7;
  for (let i = 0; i <= parts; i++) {
    const t = i / parts,
      sway = s.lean * Math.sin(t * 3.4 + 0.4) * (0.35 + t);
    spine.push([Math.cos(turn) * sway + r(-1, 1) * s.lean * 0.12 * t, t * top, Math.sin(turn) * sway + r(-1, 1) * s.lean * 0.12 * t]);
  }
  spine[0] = [0, -0.05, 0];
  if (s.form !== 'shrub') limb(spine, s.trunk * 1.12, s.trunk * (s.form === 'whorled' ? 0.12 : 0.42), 8, 0.86);
  const along = (t: number): V => {
    const u = Math.min(0.999, Math.max(0, t / top)) * parts,
      i = Math.floor(u),
      f = u - i;
    return add([spine[i][0] * (1 - f), spine[i][1] * (1 - f), spine[i][2] * (1 - f)], spine[i + 1], f);
  };

  if (s.form === 'whorled') {
    // Tiers of slightly drooping branches, shorter towards the tip.
    const tiers = Math.round(s.clumps * detail);
    for (let i = 0; i < tiers; i++) {
      const t = i / (tiers - 1),
        y = crownBase + (0.965 - crownBase) * Math.pow(t, 0.92),
        reach = half[0] * (1 - t * 0.93) * r(0.86, 1.08) * (t < 0.12 ? 0.72 + t * 2.3 : 1),
        arms = Math.round(5 + 2 * (1 - t)),
        from = along(y),
        phase = r(0, 6.28);
      for (let a = 0; a < arms; a++) {
        const q = phase + (a / arms) * Math.PI * 2 + r(-0.2, 0.2),
          droop = 0.12 - 0.42 * t,
          dir: V = [Math.cos(q), -droop, Math.sin(q)],
          end = add(from, dir, reach);
        if (t < 0.85) limb([from, add(from, dir, reach * 0.55), end], s.trunk * 0.22 * (1 - t * 0.7), 0.0012, 4, 0.6);
        const n = Math.max(2, Math.round((s.cards / 3) * (1 - t * 0.45)));
        for (let k = 0; k < n; k++) {
          const f = (k + 0.55) / n,
            p = add(from, dir, reach * f * 0.86),
            fan = (k % 2 ? 1 : -1) * r(0.35, 0.95) * (1 - f * 0.6),
            d: V = [Math.cos(q + fan), -droop * 0.6 + r(-0.05, 0.28), Math.sin(q + fan)];
          spray(p, d, s.spray * (0.72 + 0.4 * (1 - t)) * r(0.85, 1.15));
        }
      }
    }
    for (let k = 0; k < 5; k++) spray(along(0.9 + k * 0.012), [r(-0.4, 0.4), 1, r(-0.4, 0.4)], s.spray * 0.75);
  } else {
    const count = Math.round(s.clumps * (detail < 1 ? 0.8 : 1)),
      cards = Math.round(s.cards * detail);
    for (let i = 0; i < count; i++) {
      // Clumps spiral over the crown so the outline stays full but irregular.
      const t = (i + 0.5) / count,
        q = i * 2.39996 + r(-0.3, 0.3);
      let c: V, rad: number, flat = 1;
      if (s.form === 'cone') {
        const y = crownBase + 0.06 + (0.9 - crownBase) * t,
          w = half[0] * (1.02 - t * 0.86);
        c = [Math.cos(q) * w * r(0.45, 0.72), y, Math.sin(q) * w * r(0.45, 0.72)];
        rad = 0.115 * (1.2 - t * 0.45);
      } else if (s.form === 'umbrella') {
        const y = crownBase + 0.05 + (0.93 - crownBase) * Math.pow(t, 0.8),
          w = half[0] * Math.sin(Math.PI * (0.22 + 0.62 * t)) * r(0.55, 0.95);
        c = [Math.cos(q) * w, y, Math.sin(q) * w];
        rad = 0.125 * r(0.85, 1.2);
        flat = 0.5;
      } else if (s.form === 'shrub') {
        c = [Math.cos(q) * half[0] * Math.sqrt(t) * 0.7, 0.3 + r(0, 0.28), Math.sin(q) * half[0] * Math.sqrt(t) * 0.7];
        rad = 0.24;
      } else {
        const up = 1 - 1.55 * t,
          w = Math.sqrt(Math.max(0.05, 1 - up * up)),
          f = r(0.6, 0.8);
        c = [Math.cos(q) * half[0] * w * f, centre[1] + half[1] * up * 0.78, Math.sin(q) * half[2] * w * f];
        rad = (s.width * 0.19 + 0.02) * r(0.85, 1.2);
      }
      if (s.form !== 'shrub') {
        const start = along(s.form === 'cone' ? c[1] - 0.1 : Math.min(top * 0.97, Math.max(crownBase * 0.82, c[1] - r(0.12, 0.3)))),
          mid: V = [start[0] * 0.45 + c[0] * 0.55, (start[1] + c[1]) / 2 - (s.form === 'umbrella' ? -0.01 : 0.02), start[2] * 0.45 + c[2] * 0.55];
        limb([start, mid, c], s.trunk * r(0.34, 0.5), 0.003, 5, 0.66);
      }
      for (let k = 0; k < cards; k++) {
        const y = 1 - (2 * (k + 0.5)) / cards,
          a = k * 2.39996 + i,
          w = Math.sqrt(1 - y * y);
        let d: V = [Math.cos(a) * w, y, Math.sin(a) * w];
        const o = outward(c);
        // Sprays reach outwards and towards the light.
        d = norm([d[0] + o[0] * 0.55, d[1] * flat + o[1] * 0.3 + (s.form === 'weeping' ? -0.1 : 0.22), d[2] + o[2] * 0.55]);
        const base = add(c, d, rad * r(0.05, 0.55));
        if (s.form === 'weeping') spray(add(base, [d[0], 0.4, d[2]], rad * 0.7), [d[0] * 0.28, -1, d[2] * 0.28], s.spray * r(0.7, 1.15));
        else spray(base, d, s.spray * r(0.78, 1.16));
      }
    }
  }

  const g = new BufferGeometry(),
    n8 = new Int8Array((normal.length / 3) * 4),
    c8 = new Uint8Array(color.length);
  for (let i = 0; i < normal.length / 3; i++) for (let k = 0; k < 3; k++) n8[4 * i + k] = normal[3 * i + k] * 127;
  for (let i = 0; i < color.length; i++) c8[i] = Math.min(255, Math.max(0, color[i] * 255));
  g.setAttribute('position', new BufferAttribute(new Float32Array(position), 3));
  g.setAttribute('normal', new BufferAttribute(n8, 4, true));
  g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2));
  g.setAttribute('trait', new BufferAttribute(c8, 4, true));
  g.setIndex(index);
  g.boundingSphere = new Sphere(new Vector3(0, 0.5, 0), 0.5 + s.width / 2);
  return g;
}
