import { Cover, type Pack } from './pack';
import type { Ground } from './ground';
import { clamp } from '../engine/noise';

type Use = 'paddy' | 'crop' | 'orchard' | 'school' | 'park' | 'shop' | 'parking' | 'factory' | 'residence' | 'fuel';

export interface Lot {
  use: Use;
  flat: boolean;
  ring: Float32Array;
  /** Bearing of the longest side, for planting rows and rectangular yards. */
  angle: number;
  x0: number;
  z0: number;
  x1: number;
  z1: number;
}

const plans = {
  west: () => import('../data/land/west.json'),
  river: () => import('../data/land/river.json'),
  spa: () => import('../data/land/spa.json'),
  lake: () => import('../data/land/lake.json'),
};

/** Walk just the cell centres inside a polygon, including concave plots. */
function scan(lot: Lot, step: number, x0: number, z0: number, visit: (col: number, row: number) => void) {
  const { ring } = lot,
    hits: number[] = [];
  for (let row = Math.ceil((lot.z0 - z0) / step - 0.5); row < (lot.z1 - z0) / step - 0.5; row++) {
    const z = z0 + (row + 0.5) * step;
    hits.length = 0;
    for (let i = 0, j = ring.length - 2; i < ring.length; j = i, i += 2) {
      const a = ring[i + 1],
        b = ring[j + 1];
      if (a > z === b > z) continue;
      hits.push(ring[i] + ((z - a) * (ring[j] - ring[i])) / (b - a));
    }
    hits.sort((a, b) => a - b);
    for (let i = 1; i < hits.length; i += 2) {
      const end = (hits[i] - x0) / step - 0.5;
      for (let col = Math.ceil((hits[i - 1] - x0) / step - 0.5); col < end; col++) visit(col, row);
    }
  }
}

/** Merge the latest land use with older 10 m satellite classes, keeping water and wooded parks. */
export async function readLand(pack: Pack) {
  const read = plans[pack.key as keyof typeof plans];
  if (!read) return;
  const data = (await read()).default as [Use, number, ...number[]][];
  const { cover, coverCols, coverRows, box } = pack;
  for (const [use, flat, ...vertices] of data) {
    const ring = Float32Array.from(vertices, (v) => v * 0.5);
    let x0 = Infinity,
      x1 = -Infinity,
      z0 = Infinity,
      z1 = -Infinity,
      angle = 0,
      best = 0;
    for (let i = 0, j = ring.length - 2; i < ring.length; j = i, i += 2) {
      const x = ring[i],
        z = ring[i + 1],
        dx = x - ring[j],
        dz = z - ring[j + 1],
        s = dx * dx + dz * dz;
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      z0 = Math.min(z0, z);
      z1 = Math.max(z1, z);
      if (s > best) {
        best = s;
        angle = Math.atan2(dz, dx);
      }
    }
    const lot = { ring, flat: !!flat, use, angle, x0, z0, x1, z1 };
    pack.lots.push(lot);
    const revised =
      use === 'paddy'
        ? Cover.Paddy
        : use === 'crop'
          ? Cover.Field
          : use === 'orchard'
            ? Cover.Orchard
            : use === 'park' || use === 'school'
              ? Cover.Lawn
              : Cover.Built;
    scan(lot, 10, box[0], box[1], (col, row) => {
      if (col < 0 || row < 0 || col >= coverCols || row >= coverRows) return;
      const cell = row * coverCols + col,
        was = cover[cell];
      if (was === Cover.Water || was === Cover.Reed) return;
      if (use === 'park' && (was === Cover.Broadleaf || was === Cover.Conifer)) return;
      if (revised === Cover.Orchard && was === Cover.Built) return;
      cover[cell] = revised;
    });
  }
}

/** Small height corrections at field scale, interpolated under the terrain mesh.
 * Never terrace a hillside or a shore, even if an old cadastral boundary crosses it. */
const STEP = 4,
  address = (x: number, z: number) => x * 8192 + z;
export class Terraces {
  private cells = new Map<number, number>();
  private bounds = new Set<number>();
  constructor(g: Ground) {
    for (const parcel of g.pack.lots) {
      if (!parcel.flat || parcel.use !== 'paddy') continue;
      const cells: number[] = [],
        levels: number[] = [];
      scan(parcel, STEP, 0, 0, (c, r) => {
        const x = (c + 0.5) * STEP,
          z = (r + 0.5) * STEP;
        if (g.shore(x, z) < 10) return;
        cells.push(address(c, r));
        levels.push(g.survey(x, z));
      });
      if (levels.length < 9) continue;
      levels.sort((a, b) => a - b);
      const n = levels.length;
      if (levels[Math.floor(n * 0.85)] - levels[Math.floor(n * 0.15)] > 3.5) continue;
      const mean = levels[n >> 1];
      for (const cell of cells) this.cells.set(cell, mean);
      for (let u = Math.floor((parcel.x0 - STEP) / 64); u <= Math.floor((parcel.x1 + STEP) / 64); u++)
        for (let v = Math.floor((parcel.z0 - STEP) / 64); v <= Math.floor((parcel.z1 + STEP) / 64); v++) this.bounds.add(address(u, v));
    }
  }

  height(x: number, z: number, base: number) {
    if (!this.bounds.has(address(Math.floor(x / 64), Math.floor(z / 64)))) return base;
    const u = x / STEP - 0.5,
      v = z / STEP - 0.5,
      i = Math.floor(u),
      j = Math.floor(v);
    const fx = u - i,
      fz = v - j,
      at = address(i, j);
    const a = this.cells.get(at) ?? base,
      b = this.cells.get(at + 8192) ?? base,
      c = this.cells.get(at + 1) ?? base,
      d = this.cells.get(at + 8193) ?? base;
    const h = (a + (b - a) * fx) * (1 - fz) + (c + (d - c) * fx) * fz;
    return base + clamp(h - base, -1.32, 1.32) * 0.91;
  }
}
