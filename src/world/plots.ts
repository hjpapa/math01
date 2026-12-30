import { clamp } from '../engine/noise';
import { isUrbanStyle } from '../game/route';
import type { Ground } from './ground';
import type { Garden } from './district';
import { HouseKind } from './pack';

/** The cut road may be wider than the surveyed line, especially at a junction.
 * Leave the back of the pavement clear and omit stone walls on steep banks. */
export function gardenBeds(ground: Ground) {
  const result: Garden[] = [];
  for (const bed of ground.pack.gardens) {
    const [x, z, angle, len, name] = bed;
    const dx = Math.cos(angle),
      dz = -Math.sin(angle);
    let open = true;
    for (let i = 0, n = Math.ceil(len / 2); i <= n; i++) {
      const t = len * (i / n - 0.5);
      if (ground.passes(x + dx * t, z + dz * t).some((p) => p.out < 6.15)) {
        open = false;
        break;
      }
    }
    if (!open) continue;
    let label = name;
    if (label) {
      const y = ground.height(x, z);
      for (const u of [-5.5, -3, 3, 5.5]) {
        if (Math.abs(y - ground.height(x + dx * u, z + dz * u)) > 0.42) label = '';
      }
    }
    result.push([x, z, angle, len, label]);
  }
  return result;
}

const size = 32,
  key = (x: number, z: number) => x * 4096 + z;
interface Pad {
  x: number;
  z: number;
  y: number;
  dx: number;
  dz: number;
  u0: number;
  u1: number;
  v0: number;
  v1: number;
}

/**
 * A 30 m elevation pixel mixes the pavement with rooftops, trees and the slope behind a shop.
 * Fit a level plot below each identified building and feather only its outer edge.
 * The road cut, bridge clearance, shoreline and original route profile still take precedence.
 */
export class Plots {
  private tiles = new Map<number, Pad[]>();
  constructor(ground: Ground) {
    for (const h of ground.pack.houses) {
      if (!h.frontage && !h.inferred && !(h.kind === HouseKind.Apartment && h.label)) continue;
      const { x, z, radius, ring } = h;
      if (ground.shore(x, z) < Math.min(radius, 22) + 3 && ring.some((v, i) => !(i % 2) && ground.shore(v, ring[i + 1]) < 2)) continue;
      const near = ground.passes(x, z)[0];
      // A pension below the Yangji bridge sits on the riverbank, not at deck height.
      if (near?.profile.span && near.out < 10) continue;
      const raw = ground.survey(x, z);
      let y = raw;
      if (near && !near.profile.span) {
        const urban = isUrbanStyle(near.profile.style);
        const yard = Math.max(0, near.out - Math.min(20, radius * 0.67) - (urban ? 6 : 4));
        const rise = (urban ? 0.08 : 0.22) * yard;
        const target = near.y + (urban ? 0.145 : 0);
        const correction = clamp(raw - target, -rise, rise);
        const maxCut = urban && h.inferred ? 12 : 5;
        y = raw + clamp(target + correction - raw, -maxCut, 5);
      }
      let dx = 0,
        dz = 1,
        len = 0;
      for (let i = 0; i < ring.length; i += 2) {
        const j = (i + 2) % ring.length,
          u = ring[j] - ring[i],
          v = ring[j + 1] - ring[i + 1],
          d = Math.hypot(u, v);
        if (d > len) {
          dx = u / d;
          dz = v / d;
          len = d;
        }
      }
      let u0 = Infinity,
        u1 = -Infinity,
        v0 = Infinity,
        v1 = -Infinity;
      for (let i = 0; i < ring.length; i += 2) {
        const tx = ring[i] - x,
          tz = ring[i + 1] - z,
          u = tx * dx + tz * dz,
          v = tz * dx - tx * dz;
        u0 = Math.min(u0, u);
        u1 = Math.max(u1, u);
        v0 = Math.min(v0, v);
        v1 = Math.max(v1, v);
      }
      this.place({ x, y, z, dx, dz, u0, u1, v0, v1 }, radius);
    }
    // Named civic buildings in the landmark layer have no ordinary House footprint.
    // Keep the original river bed, dams, bridges and places on offshore structures.
    for (const [x, , z, angle, w, d, , kind] of ground.pack.route.buildings) {
      if (!['library', 'school', 'sports', 'office', 'market', 'hotel', 'church'].includes(kind)) continue;
      if (ground.shore(x, z) < 5) continue;
      const near = ground.passes(x, z)[0];
      if (near?.profile.span) continue;
      let y = ground.natural(x, z);
      if (near) {
        const swing = Math.max(0, near.out - d / 2 - 6) * 0.048;
        y += clamp(near.y + 0.15 + clamp(y - near.y, -swing, swing) - y, -5, 5);
      }
      const apron = kind === 'library' || kind === 'school' ? 7 : 3.5;
      this.place(
        { x, y, z, dx: Math.cos(angle), dz: -Math.sin(angle), u0: -w / 2 - 0.5, u1: w / 2 + 0.5, v0: -d / 2 - 0.5, v1: d / 2 + apron },
        Math.hypot(w / 2, d / 2 + apron) + 1,
      );
    }
  }
  private place(pad: Pad, radius: number) {
    const { x, z } = pad,
      r = radius + 13;
    for (let i = Math.floor((x - r) / size); i <= Math.floor((x + r) / size); i++) {
      for (let j = Math.floor((z - r) / size); j <= Math.floor((z + r) / size); j++) {
        const k = key(i, j),
          list = this.tiles.get(k);
        if (list) list.push(pad);
        else this.tiles.set(k, [pad]);
      }
    }
  }
  height(x: number, z: number, land: number, ground: Ground) {
    const sites = this.tiles.get(key(Math.floor(x / size), Math.floor(z / size)));
    if (!sites) return land;
    const shore = ground.shore(x, z);
    if (shore < 2) return land;
    let sum = 0,
      weight = 0,
      mix = 0;
    for (const r of sites) {
      const tx = x - r.x,
        tz = z - r.z,
        u = tx * r.dx + tz * r.dz,
        v = tz * r.dx - tx * r.dz;
      const d = Math.max(0, r.u0 - u, u - r.u1, r.v0 - v, v - r.v1);
      if (d > 12) continue;
      if (d < 0.2) return r.y;
      const t = Math.min(1, (12 - d) / 9),
        blend = t * t * (3 - 2 * t);
      const w = blend / (0.05 + d * d);
      sum += w * r.y;
      weight += w;
      mix = Math.max(mix, blend);
    }
    return weight > 0 ? land + (sum / weight - land) * mix * clamp((shore - 2) / 5, 0, 1) : land;
  }
}
