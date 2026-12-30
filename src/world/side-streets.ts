import { clamp } from '../engine/noise';
import type { Ground } from './ground';
import type { P3 } from './soup';

// Distance to the next cross street, or to the edge of the developed frontage.
// A positive bearing here points out of the junction, in the EPSG:5186 game grid.
const lengths: Record<number, [number, number]> = {
  5560: [0, 108],
  5610: [48, 0],
  5629: [0, 134],
  5670: [0, 130],
  5711: [48, 134],
  5796: [20, 0],
  5865: [112, 0],
  6045: [24, 132],
};

const key = (x: number, z: number) => Math.floor(x / 32) * 8192 + Math.floor(z / 32);

/** A common surface for a side street, its zebra crossing, the kerbs and centre lines.
 * Close to the junction, keep the camber of the main street. Beyond the corner
 * follow the streets' own axes and blend into the surveyed elevations. */
class SideStreet {
  readonly x: number;
  readonly z: number;
  private readonly dx: number;
  private readonly dz: number;
  private readonly nx: number;
  private readonly nz: number;
  private readonly crossfall: number;
  private readonly levels: number[] = [];
  readonly path: number[];

  constructor(
    g: Ground,
    at: number,
    side: number,
    skew: number,
    readonly width: number,
    readonly length: number,
  ) {
    const route = g.route,
      t = route.tangents[at],
      start = route.points[at],
      half = route.at(at).half;
    // The angled mouths at the two bends join the continuation of the through road.
    const [ux, uz] = at === 5560 ? [0.755, 0.655] : at === 5865 ? [0.655, -0.755] : [-t.z * side, t.x * side];
    const norm = Math.hypot(ux, uz);
    this.dx = ux / norm;
    this.dz = uz / norm;
    this.nx = this.dz * side;
    this.nz = -this.dx * side;
    const radius = half + 6;
    const inv = 1 / Math.hypot(t.x, t.z);
    this.x = start.x + (t.x * skew - side * t.z * inv) * radius;
    this.z = start.z + (t.z * skew + side * t.x * inv) * radius;
    this.crossfall = t.y * inv;
    this.path = [start.x, start.z];
    let last = start.y + this.crossfall * radius * skew;
    for (let offset = 0; offset <= length - 6; offset += 2) {
      const x = this.x + this.dx * offset,
        z = this.z + this.dz * offset;
      const target = g.height(x, z) + 0.09;
      const y = last + clamp(target - last, -0.155, 0.155) * clamp(offset / 6, 0, 1);
      this.levels.push(y);
      last = y;
      this.path.push(x, z);
    }
    for (let i = 1; i < this.levels.length - 1; i++) this.levels[i] = (this.levels[i - 1] + 2 * this.levels[i] + this.levels[i + 1]) / 4;
  }

  point(distance: number, lateral: number): P3 {
    const d = distance - 6;
    return [this.x + this.dx * d + this.nx * lateral, this.height(d, lateral), this.z + this.dz * d + this.nz * lateral];
  }

  private height(d: number, lateral: number) {
    const u = clamp(d / 2, 0, this.levels.length - 1),
      i = Math.floor(u);
    const y = this.levels[i] + (u - i) * ((this.levels[i + 1] ?? this.levels[i]) - this.levels[i]);
    return y + lateral * this.crossfall * clamp(1 - d / 26, 0, 1);
  }

  cut(x: number, z: number, h: number) {
    const u = x - this.x,
      v = z - this.z,
      d = u * this.dx + v * this.dz,
      side = u * this.nx + v * this.nz;
    const edge = Math.max(-d - 4, d - this.length + 6, Math.abs(side) - this.width / 2);
    if (edge >= 4) return h;
    const top = this.height(d, side) - 0.29;
    return h - Math.max(0, h - top) * clamp((4 - edge) / 1.85, 0, 1);
  }
}

export class SideStreets {
  readonly list = new Map<number, SideStreet>();
  private cells = new Map<number, Set<SideStreet>>();
  constructor(ground: Ground) {
    for (const [at, side, skew, width] of ground.pack.route.branches) {
      const length = lengths[at]?.[side === 1 ? 1 : 0];
      if (!length) continue;
      const street = new SideStreet(ground, at, side, skew, width, length);
      this.list.set(at * side, street);
      for (let i = 0; i < street.path.length; i += 2) {
        const x = street.path[i],
          z = street.path[i + 1];
        for (const dx of [-14, 14])
          for (const dz of [-14, 14]) {
            const k = key(x + dx, z + dz);
            if (!this.cells.has(k)) this.cells.set(k, new Set());
            this.cells.get(k)!.add(street);
          }
      }
    }
  }
  /** Lower only terrain vertices, so foundations retain their independent surveyed pads. */
  cut(x: number, z: number, h: number) {
    const streets = this.cells.get(key(x, z));
    if (streets) for (const street of streets) h = street.cut(x, z, h);
    return h;
  }
}
