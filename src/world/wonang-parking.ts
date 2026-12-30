import { hash2 } from '../engine/noise';
import type { MapRoute } from '../game/route';
import type { SignSheet } from './signs';
import type { P3, Soup } from './soup';

const white = 0xecebe3,
  dark = 0x403f3d;
const grade = 0.026;
const occupied = (d: number, s: number) => hash2(d * 2, s) <= 0.62;

/**
 * The five corners of the parking parcel opposite Wonang-gil 15, in the road
 * frame at 5682 m. The two aisles, car spaces and entrances are estimates.
 * Use the same sloping plane for paving, stripes, wheel stops and parked cars.
 */
export class WonangParking {
  readonly at = 5682;
  readonly bays: { x: number; y: number; z: number; angle: number; pitch: number; roll: number }[] = [];
  private x: number;
  private y: number;
  private z: number;
  private tx: number;
  private tz: number;
  private slope: number;

  constructor(route: MapRoute) {
    const p = route.points[this.at],
      t = route.tangents[this.at];
    const length = Math.hypot(t.x, t.z);
    this.x = p.x;
    this.y = p.y;
    this.z = p.z;
    this.tx = t.x / length;
    this.tz = t.z / length;
    this.slope = t.y / length;
    this.stalls((d, s) => {
      if (!occupied(d, s)) return;
      const [x, y, z] = this.point(d, s);
      const dir = hash2(d, s * 5) > 0.36 ? 1 : -1;
      this.bays.push({
        x,
        y,
        z,
        angle: Math.atan2(dir * this.tx, dir * this.tz),
        pitch: -dir * Math.atan(this.slope),
        roll: dir * Math.atan(grade),
      });
    });
  }

  private stalls(visit: (d: number, s: number, end: number) => void) {
    for (const [s, end] of [
      [-5, -1],
      [6.5, 1],
      [18, 1],
    ]) {
      for (let d = s === 18 ? 15.35 : 10.15; d < 42; d += 2.6) visit(d, s, end);
    }
  }

  private point(d: number, s: number, rise = 0): P3 {
    return [this.x - d * this.tz + s * this.tx, this.y + this.slope * s + 0.16 - grade * (d - 7.5) + rise, this.z + d * this.tx + s * this.tz];
  }

  /** Also reject duplicate parking from older satellite and side-street layers. */
  includes(x: number, z: number, margin = 0) {
    const u = x - this.x,
      v = z - this.z,
      d = -u * this.tz + v * this.tx,
      s = u * this.tx + v * this.tz;
    return d >= 7.45 - margin && d <= 49.3 + margin && s >= -8.4 - margin && s <= Math.min(21.3, d + 8) + margin;
  }

  cut(x: number, z: number, h: number) {
    if (x < this.x - 2 || x > this.x + 53 || z < this.z - 10 || z > this.z + 40 || !this.includes(x, z, 0.42)) return h;
    const u = x - this.x,
      v = z - this.z,
      d = -u * this.tz + v * this.tx,
      s = u * this.tx + v * this.tz;
    return Math.min(h, this.y + s * this.slope - grade * (d - 7.5) - 0.13);
  }

  build({ paint, concrete, steel, props, panel }: Record<'paint' | 'concrete' | 'steel' | 'props' | 'panel', Soup>, sheet: SignSheet) {
    const p = this.point.bind(this);
    const asphalt = 0x676b70;
    const outline = [
      [7.45, -8.4],
      [49.3, -8.4],
      [49.3, 21.2],
      [13.5, 21.2],
      [7.45, 15.6],
    ];
    for (const [i, [d, s]] of outline.entries()) {
      const [u, v] = outline[(i + 1) % outline.length];
      concrete.tri(p(d, s), p(u, v), p(26, 5), asphalt);
      concrete.quad(p(d, s), p(d, s, -1.96), p(u, v, -1.96), p(u, v), 0x797771);
      if (i !== 4) concrete.beam(p(d, s, 0.055), p(u, v, 0.055), 0.21, 0.128, 0xaaa89f);
    }
    // The footway drops to a driveway between the two kerb ends.
    for (const s of [-3, 3]) {
      concrete.beam(p(7.5, s, 0.09), p(7.5, s < 0 ? -8.4 : 15.6, 0.09), 0.21, 0.195, 0xaca9a1);
      const top = (d: number, offset: number, y: number) => p(d, offset, y - 0.16 + (d - 7.5) * grade);
      concrete.quad(top(3.68, 0, 0.005), top(7.5, 0, 0.16), top(7.5, s, 0.16), top(3.68, s, 0.005), 0xa89e91, undefined, [0, 1, 0]);
      steel.tube(p(7.86, s, 0), p(7.86, s, 0.84), 0.095, 0.086, 0x464c52, 8, true);
      for (const y of [0.61, 0.71]) props.tube(p(7.86, s, y), p(7.86, s, y + 0.058), 0.097, 0.097, 0xf2c33b, 8);
    }
    const stripe = (l: number, r: number, a: number, b: number, colour: number, height = 0.014) =>
      paint.quad(p(l, a, height), p(r, a, height), p(r, b, height), p(l, b, height), colour, undefined, [0, 1, 0]);
    this.stalls((d, s, end) => {
      if (occupied(d, s)) {
        // Soft contact under the chassis also on phones without a shadow map.
        for (const [w, l, colour, y] of [
          [1.08, 2.26, 0x56575b, 0.008],
          [0.94, 2.1, 0x404145, 0.014],
          [0.8, 1.94, 0x292b2f, 0.02],
        ]) {
          concrete.quad(p(d - w, s - l, y), p(d + w, s - l, y), p(d + w, s + l, y), p(d - w, s + l, y), colour, undefined, [0, 1, 0]);
        }
      }
      stripe(d - 1.35, d - 1.25, s - 2.56, s + 2.56, white);
      if (d + 2.6 >= 42) stripe(d + 1.25, d + 1.35, s - 2.56, s + 2.56, white);
      const stop = s + end * 2.48;
      stripe(d - 1.26, d + 1.26, stop - 0.05, stop + 0.05, white);
      props.beam(p(d - 0.79, stop - end * 0.55, 0.064), p(d + 0.79, stop - end * 0.55, 0.064), 0.153, 0.132, dark);
      for (const x of [d - 0.55, d + 0.55]) stripe(x - 0.12, x + 0.12, stop - end * 0.55 - 0.076, stop - end * 0.55 + 0.076, 0xffc839, 0.136);
    });
    steel.tube(p(7.92, -3.52), p(7.92, -3.52, 3.56), 0.075, 0.068, 0x545c61, 9, true);
    const uv = sheet.parking();
    const centre = p(7.92, -3.52, 2.92);
    steel.box(centre, 1.29, 1.53, 0.16, 0x51575d, Math.atan2(-this.tx, -this.tz));
    for (const dir of [-1, 1]) {
      const corner = (u: number, y: number): P3 => {
        const [x, , z] = p(7.92 + dir * u, -3.52 - dir * 0.094);
        return [x, centre[1] + y, z];
      };
      panel.board(corner(-0.62, -0.74), corner(0.62, -0.74), corner(0.62, 0.74), corner(-0.62, 0.74), uv);
    }
  }
}
