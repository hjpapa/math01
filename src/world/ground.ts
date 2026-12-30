import { clamp, noise2 } from '../engine/noise';
import { isUrbanStyle, type MapRoute, type Profile } from '../game/route';
import { Cover, type Pack } from './pack';
import { gardenBeds, Plots } from './plots';
import { Terraces } from './land';
import { SideStreets } from './side-streets';
import { WonangParking } from './wonang-parking';

const CELL = 32,
  REACH = 74,
  key = (cx: number, cz: number) => cx * 4096 + cz;

/** Where a point lies relative to one pass of the route. */
export interface Beside {
  /** Metre along the route. */
  at: number;
  /** Signed distance from the centre line, right positive. */
  side: number;
  /** Distance beyond the edge of the carriageway (negative on it). */
  out: number;
  y: number;
  profile: Profile;
}

/**
 * The surface everything stands on: surveyed terrain, carved down at the shore and
 * cut or filled where the route passes.
 */
export class Ground {
  private plots: Plots;
  readonly gardens: ReturnType<typeof gardenBeds>;
  private terraces: Terraces;
  readonly parking?: WonangParking;
  readonly streets?: SideStreets;
  private cells = new Map<number, number[]>();
  private xs: Float32Array;
  private ys: Float32Array;
  private zs: Float32Array;
  private rx: Float32Array;
  private rz: Float32Array;
  private at: Int32Array;
  /** Metres from the nearest end of a covered or elevated span; 1e9 elsewhere. */
  private inside: Float32Array;
  readonly x0: number;
  readonly z0: number;
  readonly x1: number;
  readonly z1: number;

  constructor(
    readonly pack: Pack,
    readonly route: MapRoute,
  ) {
    [this.x0, this.z0, this.x1, this.z1] = pack.box;
    const { points, tangents, counter, length } = route,
      at: number[] = [],
      put: number[] = [];
    for (let i = 0; i < length; i += 4) {
      at.push(i);
      put.push(points[i].x, points[i].y, points[i].z, -tangents[i].z, tangents[i].x);
    }
    for (const [i, { point, forward }] of counter)
      if (i % 4 === 0) {
        at.push(i % length);
        put.push(point.x, point.y, point.z, -forward.z, forward.x);
      }
    const n = at.length;
    this.at = Int32Array.from(at);
    this.xs = new Float32Array(n);
    this.ys = new Float32Array(n);
    this.zs = new Float32Array(n);
    this.rx = new Float32Array(n);
    this.rz = new Float32Array(n);
    this.inside = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      this.xs[i] = put[5 * i];
      this.ys[i] = put[5 * i + 1];
      this.zs[i] = put[5 * i + 2];
      const w = Math.hypot(put[5 * i + 3], put[5 * i + 4]) || 1;
      this.rx[i] = put[5 * i + 3] / w;
      this.rz[i] = put[5 * i + 4] / w;
      const span = route.profiles[at[i]].span;
      this.inside[i] = span ? Math.min(at[i] - span[0], span[1] - at[i]) : 1e9;
      const c0 = Math.floor((this.xs[i] - REACH) / CELL),
        c1 = Math.floor((this.xs[i] + REACH) / CELL),
        d0 = Math.floor((this.zs[i] - REACH) / CELL),
        d1 = Math.floor((this.zs[i] + REACH) / CELL);
      for (let c = c0; c <= c1; c++)
        for (let d = d0; d <= d1; d++) {
          const k = key(c, d),
            list = this.cells.get(k);
          if (list) list.push(i);
          else this.cells.set(k, [i]);
        }
    }
    this.plots = new Plots(this);
    this.terraces = new Terraces(this);
    if (pack.key === 'west' && pack.lots.some((p) => p.use === 'parking' && p.x0 < 397 && p.x1 > 397 && p.z0 < -1268 && p.z1 > -1268)) {
      this.parking = new WonangParking(route);
    }
    if (pack.key === 'west') this.streets = new SideStreets(this);
    this.gardens = gardenBeds(this);
  }

  contains(x: number, z: number) {
    return x >= this.x0 && x <= this.x1 && z >= this.z0 && z <= this.z1;
  }

  /** Every pass of the route within about 70 m, nearest first. */
  passes(x: number, z: number, out: Beside[] = []): Beside[] {
    out.length = 0;
    const list = this.cells.get(key(Math.floor(x / CELL), Math.floor(z / CELL)));
    if (!list) return out;
    const { xs, zs, at, route } = this,
      best: number[] = [],
      gap: number[] = [];
    for (const i of list) {
      const d = (xs[i] - x) ** 2 + (zs[i] - z) ** 2;
      if (d > REACH * REACH) continue;
      let k = 0;
      for (; k < best.length; k++) {
        const j = best[k],
          apart = Math.abs(at[i] - at[j]);
        // The same pass if close along the route and not the other carriageway of a slip road.
        if (Math.min(apart, route.length - apart) < 90 && i < route.length / 4 === j < route.length / 4) break;
      }
      if (k === best.length) {
        best.push(i);
        gap.push(d);
      } else if (d < gap[k]) {
        best[k] = i;
        gap[k] = d;
      }
    }
    for (const i of best) {
      const dx = x - xs[i],
        dz = z - zs[i],
        side = dx * this.rx[i] + dz * this.rz[i],
        along = dx * this.rz[i] - dz * this.rx[i],
        s = Math.floor(at[i] + clamp(along, -6, 6) + route.length) % route.length,
        profile = route.profiles[s];
      out.push({ at: s, side, out: Math.abs(side) - profile.half, y: this.roadHeight(i, along), profile });
    }
    if (out.length > 1) out.sort((a, b) => a.out - b.out);
    return out;
  }

  private roadHeight(i: number, along: number) {
    const n = Math.ceil(this.route.length / 4),
      j = i < n ? (i + (along > 0 ? 1 : n - 1)) % n : i,
      t = clamp(Math.abs(along) / 4, 0, 1);
    return this.ys[i] + (this.ys[j] - this.ys[i]) * t;
  }

  /** Surveyed terrain without the road, smoothed with a cubic B-spline. */
  survey(x: number, z: number) {
    const { data, rows, cols, step } = this.pack.ground,
      u = clamp((x - this.x0) / step, 0, cols - 1.001),
      v = clamp((z - this.z0) / step, 0, rows - 1.001),
      c = Math.floor(u),
      r = Math.floor(v),
      f = u - c,
      g = v - r,
      wx0 = ((1 - f) * (1 - f) * (1 - f)) / 6,
      wx1 = (3 * f * f * f - 6 * f * f + 4) / 6,
      wx3 = (f * f * f) / 6,
      wx2 = 1 - wx0 - wx1 - wx3,
      wz = [((1 - g) * (1 - g) * (1 - g)) / 6, (3 * g * g * g - 6 * g * g + 4) / 6, 0, (g * g * g) / 6];
    wz[2] = 1 - wz[0] - wz[1] - wz[3];
    const cA = Math.max(c - 1, 0),
      cC = Math.min(c + 1, cols - 1),
      cD = Math.min(c + 2, cols - 1);
    let sum = 0;
    for (let k = 0; k < 4; k++) {
      const row = clamp(r + k - 1, 0, rows - 1) * cols;
      sum += wz[k] * (data[row + cA] * wx0 + data[row + c] * wx1 + data[row + cC] * wx2 + data[row + cD] * wx3);
    }
    return sum / 10;
  }

  /** Rough height anywhere up to the horizon, for lines of sight. */
  skyline(x: number, z: number) {
    if (this.contains(x, z)) return this.survey(x, z);
    const { far } = this.pack,
      c = clamp(Math.round((x - far.x) / far.step), 0, far.cols - 1),
      r = clamp(Math.round((z - far.z) / far.step), 0, far.rows - 1);
    return far.data[r * far.cols + c];
  }

  /** Signed metres to open water, positive on land, clamped to ±60. */
  shore(x: number, z: number) {
    const { data, rows, cols, step } = this.pack.shore,
      u = clamp((x - this.x0) / step, 0, cols - 1.001),
      v = clamp((z - this.z0) / step, 0, rows - 1.001),
      c = Math.floor(u),
      r = Math.floor(v),
      f = u - c,
      g = v - r,
      i = r * cols + c;
    return (data[i] * (1 - f) + data[i + 1] * f) * (1 - g) + (data[i + cols] * (1 - f) + data[i + cols + 1] * f) * g - 64;
  }

  /** Water level of the body nearest to a shoreline point. */
  waterLevel(x: number, z: number) {
    const { rows, cols, step } = this.pack.shore,
      c = clamp(Math.round((x - this.x0) / step), 0, cols - 1),
      r = clamp(Math.round((z - this.z0) / step), 0, rows - 1),
      which = this.pack.body[r * cols + c];
    return which ? this.pack.levels[which - 1] : -1e4;
  }

  cover(x: number, z: number): Cover {
    for (const [cx, cz, r] of this.clearings) if (Math.abs(x - cx) < r && Math.abs(z - cz) < r) return Cover.Built;
    const c = Math.floor((x - this.x0) / 10),
      r = Math.floor((z - this.z0) / 10);
    const { cover, coverCols, coverRows } = this.pack;
    return cover[clamp(r, 0, coverRows - 1) * coverCols + clamp(c, 0, coverCols - 1)];
  }

  /** Terrain with the lake bed carved out. */
  natural(x: number, z: number) {
    let h = this.survey(x, z);
    const s = this.shore(x, z);
    if (s < 59) {
      const level = this.waterLevel(x, z);
      if (level > -1e3) h = s < 0 ? level + Math.max(s * 0.19, -6) : Math.max(h, level + Math.min(s * 0.17, 3.2));
    }
    return this.pack.key === 'lake' && x > 2100 && x < 2650 && z < -1900 && z > -2420 ? this.besideDam(x, z, h) : h;
  }

  /** Rock and water that make room for the body of Chungju Dam. */
  private besideDam(x: number, z: number, h: number) {
    const u = x - 2227,
      v = z + 2036,
      s = u * 0.7569 - v * 0.6535,
      n = -u * 0.6535 - v * 0.7569;
    if (s < -34 || s > 425 || n < -26 || n > 100) return h;
    const beyond = Math.max(0, -26 - s, s - 417) * 3,
      chute = s > 34 && s < 174,
      limit = n < 0 ? 117 - n * 0.6 : n < 8.6 ? 138 : chute ? (n < 20 ? 100 : n < 71 ? 60 : 58) : n < 58 ? 134 - (n - 8.6) * 1.62 : 1e4;
    return Math.min(h, limit + beyond);
  }

  /** Spots kept free of trees and grass: x, z, radius. */
  readonly clearings: [number, number, number][] = [];
  /** Lawns that somebody mows: x, z, radius. */
  readonly lawns: [number, number, number][] = [];
  mown = (x: number, z: number) => this.lawns.some(([a, b, r]) => (x - a) ** 2 + (z - b) ** 2 < r * r);

  private scratch: Beside[] = [];

  /** Finished ground height, including earthworks along the route. */
  height(x: number, z: number, detail = true) {
    let h = this.natural(x, z);
    const wild = this.cover(x, z);
    if (detail && (wild === Cover.Broadleaf || wild === Cover.Conifer || wild === Cover.Rock))
      h += (noise2(x * 0.045, z * 0.045) - 0.5) * 1.6 + (noise2(x * 0.16 + 40, z * 0.16) - 0.5) * 0.55;
    h = this.plots.height(x, z, this.terraces.height(x, z, h), this);
    const near = this.passes(x, z, this.scratch);
    if (!near.length) return h;
    let floor = -1e9,
      roof = 1e9;
    for (const { out, y, profile, at } of near) {
      const span = profile.span,
        kind = span?.[2];
      if (kind === 'bridge' || kind === 'arch' || kind === 'dam') {
        const end = Math.min(at - span![0], span![1] - at);
        roof = Math.min(roof, y - 1.9 + Math.max(0, out - 2) * 0.9);
        floor = Math.max(floor, y - 0.6 - end * 0.62 - Math.max(0, out - 1.5) * 0.7);
      } else if (kind === 'tunnel' || kind === 'pass') {
        floor = Math.max(floor, y + (kind === 'pass' ? 7 : 8.8) - Math.max(0, out - 4) * 0.8);
      } else {
        const town = isUrbanStyle(profile.style),
          verge = Math.max(0, out - (town ? 4.6 : 3.1)),
          base = y - (town ? 0.13 : 0.44);
        floor = Math.max(floor, base - verge * (town ? 0.36 : 0.56));
        // The elevation raster picks up buildings at the turn into Wonang-gil.
        // Ease the cut into the side street so its zebra crossing follows the road.
        const junction = this.pack.key === 'west' ? clamp((90 - Math.abs(at - 5569)) / 38, 0, 1) : 0;
        const bank = town ? verge * 0.42 - junction * Math.min(verge, 30) * 0.34 : verge * 0.95;
        roof = Math.min(roof, base + bank);
      }
    }
    if (h < floor) h = floor;
    if (h > roof) h = roof;
    return this.parking?.cut(x, z, h) ?? h;
  }

  /** True where the route needed a cutting deep enough to expose rock. */
  cutting(x: number, z: number) {
    const near = this.passes(x, z, this.scratch)[0];
    if (!near || near.out < 3.1 || near.profile.span || isUrbanStyle(near.profile.style)) return 0;
    const slope = near.y - 0.44 + (near.out - 3.1) * 0.95;
    return clamp((this.natural(x, z) - slope) / 3, 0, 1);
  }
}
