import { Group, Vector3, type Material, type Mesh } from 'three';
import { hash2, noise2 } from '../engine/noise';
import type { Quality } from '../engine/quality';
import { innerLane, isUrbanStyle, pavementDepth, type MapRoute, type Profile } from '../game/route';
import type { Ground } from './ground';
import type { Span } from './pack';
import type { RoadMaterials } from './road-materials';
import type { SignSheet } from './signs';
import { Frame, scaled, Soup, tone, type P3 } from './soup';
import { WireSoup, wireMaterial } from './wires';

const SIDES = [-1, 1] as const;
const CHUNK = 240;

const STEEL = 0xc3c9cc,
  DARK = 0x565d62,
  CONCRETE = 0xd2cfc6,
  KERB = 0xc9c7c0,
  WHITE = 0xf3f3ee,
  YELLOW = 0xf0b22a,
  POLE = 0xc4bfb3,
  RUBBER = 0x202224;

const covered = (p: Profile) => p.span?.[2] === 'tunnel' || p.span?.[2] === 'pass';
const elevated = (p: Profile) => !!p.span && !covered(p);
const paved = (p: Profile) => isUrbanStyle(p.style) && !p.span;
const barrier = (p: Profile) => p.style === 'arterial' && p.median > 0.52;

type SoupName = 'asphalt' | 'paint' | 'concrete' | 'steel' | 'props' | 'glow' | 'panel' | 'stencil';

/** Distance at which each layer of a chunk disappears. */
const REACH: Record<SoupName | 'wire', number> = {
  asphalt: 3200,
  concrete: 2600,
  steel: 900,
  props: 800,
  glow: 1500,
  panel: 700,
  paint: 620,
  stencil: 260,
  wire: 700,
};

interface Chunk {
  from: number;
  to: number;
  centre: Vector3;
  radius: number;
  meshes?: Partial<Record<SoupName | 'wire', Mesh>>;
}

interface Branch {
  at: number;
  side: number;
  skew: number;
  width: number;
  signals: boolean;
  crossing: boolean;
}

export interface Lamp {
  x: number;
  y: number;
  z: number;
}

/** The driven road with everything that belongs to it, built in 240 m pieces as the car approaches. */
export class Highway {
  readonly group = new Group();
  readonly lamps: Lamp[] = [];
  private cables = new WireSoup();
  private wire = wireMaterial();
  private chunks: Chunk[] = [];
  private branches: Branch[];
  private rail: Uint8Array;
  private bank: Uint8Array;
  private signs: { at: number; name: string; kind: 'route' | 'place' | 'street' }[] = [];
  private stops: [number, number, string][];

  constructor(
    private route: MapRoute,
    private ground: Ground,
    private materials: RoadMaterials,
    private sheet: SignSheet,
    private quality: Quality,
  ) {
    this.group.name = 'highway';
    const { length, pack } = route,
      data = pack.route;
    for (let from = 0; from < length; from += CHUNK) {
      const to = Math.min(length, from + CHUNK),
        centre = route.points[Math.floor((from + to) / 2) % length].clone();
      this.chunks.push({ from, to, centre, radius: (to - from) / 2 + 60 });
    }
    const taken: number[] = [];
    this.branches = data.branches
      .filter(([at, , , , , size]) => size >= 21 && !route.at(at).span && !route.counter.has(at))
      .map(([at, side, skew, width]) => {
        const p = route.at(at),
          crossing = paved(p) && width >= 5.5 && !taken.some((t) => this.apart(t, at) < 62);
        if (crossing) taken.push(at);
        return { at, side, skew, width, crossing, signals: crossing && (width >= 7 || p.lanes > 1) };
      });
    this.stops = data.stopsigns.filter(([at]) => !route.at(at).span);
    data.stops.forEach(([at, name], i) =>
      this.signs.push({ at: route.index(at + (i ? -70 : 46)), name, kind: i < 2 ? 'place' : 'route' }),
    );
    const seen = new Set<string>();
    for (const [at, name] of data.sections)
      if (!seen.has(name) && !this.signs.some((s) => this.apart(s.at, at) < 143) && !/진입로|진출로/.test(name)) {
        seen.add(name);
        this.signs.push({ at: route.index(at - 33), name, kind: 'street' });
      }

    // Guard rails where the land falls away, gutters and walls where it rises.
    const n = Math.ceil(length / 4),
      drop = [new Uint8Array(n), new Uint8Array(n)],
      rise = [new Uint8Array(n), new Uint8Array(n)];
    for (let i = 0; i < n; i++) {
      const s = Math.min(i * 4, length - 1),
        p = route.at(s);
      if (p.span || paved(p)) continue;
      const f = new Frame(s);
      SIDES.forEach((side, k) => {
        const [x, , z] = f.at(side * (p.half + 7), 0),
          land = ground.natural(x, z) - f.y;
        if (land < -1.7 || ground.shore(x, z) < 26) drop[k][i] = 1;
        const [x2, , z2] = f.at(side * (p.half + 5), 0),
          near = ground.natural(x2, z2) - f.y;
        rise[k][i] = near > 4.2 ? 2 : near > 1.3 ? 1 : 0;
      });
    }
    const wide = (a: Uint8Array, r: number) =>
      a.map((_, i) => {
        for (let d = -r; d <= r; d++) if (a[(i + d + n) % n]) return 1;
        return 0;
      });
    this.rail = new Uint8Array(2 * n);
    this.bank = new Uint8Array(2 * n);
    SIDES.forEach((_, k) => {
      this.rail.set(wide(wide(drop[k], 5).map((v) => v), 0), k * n);
      this.bank.set(rise[k], k * n);
    });
    // Lamp posts are known before their chunks exist, so the night can use them.
    for (let s = 12; s < length; s += 4)
      for (const side of SIDES)
        if (this.lampHere(s, side)) {
          const p = route.at(s),
            f = new Frame(s),
            [x, y, z] = f.at(side * (this.postAt(p) - 2.7), this.lampHeight(p) - 0.2);
          this.lamps.push({ x, y, z });
        }
  }

  private apart(a: number, b: number) {
    const d = Math.abs(a - b) % this.route.length;
    return Math.min(d, this.route.length - d);
  }

  private flag(list: Uint8Array, s: number, side: number) {
    const n = list.length / 2;
    return list[(side > 0 ? n : 0) + (Math.floor(s / 4) % n)];
  }

  /** True where a side road interrupts the verge. */
  private mouth(s: number, side: number, margin = 2.8) {
    return this.branches.some(
      (b) => b.side === side && this.apart(b.at + b.skew * this.route.at(b.at).half, s) < b.width / 2 + margin,
    );
  }

  private lampHeight = (p: Profile) => (p.style === 'spring' ? 6.2 : p.lanes > 1 ? 9.6 : 8.4);
  private postAt = (p: Profile) => p.half + (elevated(p) ? 0.55 : paved(p) ? 0.52 : 1.05);

  private lampHere(s: number, side: number) {
    const p = this.route.at(s);
    if (covered(p) || this.route.counter.has(s) || this.mouth(s, side, 3)) return false;
    const every = paved(p) ? 40 : p.span ? 44 : p.style === 'mountain' ? 160 : p.style === 'lake' || p.style === 'valley' ? 120 : 92;
    if (s % every !== (side === 1 ? 12 : every / 2 + (every % 8 ? 10 : 12))) return false;
    return side === 1 || paved(p) || !!p.span;
  }

  update(x: number, z: number, budget: number) {
    const start = performance.now(),
      wait: [number, Chunk][] = [];
    for (const c of this.chunks) {
      const d = Math.hypot(c.centre.x - x, c.centre.z - z) - c.radius;
      if (!c.meshes) {
        if (d < 1900) wait.push([d, c]);
        continue;
      }
      for (const name in c.meshes) c.meshes[name as SoupName]!.visible = d < REACH[name as SoupName];
    }
    wait.sort((a, b) => a[0] - b[0]);
    for (const [, c] of wait) {
      this.build(c);
      if (performance.now() - start > budget) return true;
    }
    return wait.length > 0;
  }

  private build(chunk: Chunk) {
    const { route } = this,
      soups = {} as Record<SoupName, Soup>;
    for (const k in REACH) if (k !== 'wire') soups[k as SoupName] = new Soup();
    const { from, to } = chunk,
      stations: number[] = [from],
      cuts = new Set<number>();
    for (const [a, b] of route.pack.route.spans) cuts.add(a).add(b);
    if (this.ground.parking) cuts.add(this.ground.parking.at - 3).add(this.ground.parking.at + 3);
    for (let s = from; s < to; ) {
      const bend = Math.max(Math.abs(route.curvature[s]), Math.abs(route.curvature[(s + 4) % route.length]));
      let next = s + (bend > 0.0035 || route.counter.has(s) ? 2 : 4);
      next -= next % 2;
      for (let k = s + 1; k < next; k++) if (cuts.has(k)) next = k;
      stations.push((s = Math.min(next, to)));
    }
    let a = new Frame(from);
    for (let i = 1; i < stations.length; i++) {
      const s = stations[i - 1],
        b = new Frame(stations[i]),
        p = route.at(s),
        q = route.at(stations[i]);
      if (route.counter.has(s) && route.counter.has(stations[i])) this.slip(soups, a, b, p, q);
      else this.piece(soups, a, b, p, q);
      a = b;
    }
    this.cables = new WireSoup();
    const mine = (s: number) => s >= from && s < to;
    const parking = this.ground.parking;
    if (parking && mine(parking.at)) parking.build(soups, this.sheet);
    for (let s = from - (from % 4); s < to; s += 4) if (s >= from) this.furniture(soups, s);
    for (const b of this.branches) if (mine(b.at)) this.junction(soups, b);
    for (const s of this.signs) if (mine(s.at)) this.guide(soups, s.at, s.name, s.kind);
    for (const [at, side, name] of this.stops) if (mine(at)) this.shelter(soups, at, side, name);
    for (const span of route.pack.route.spans)
      if (span[2] === 'tunnel' || span[2] === 'pass') {
        if (mine(span[0])) this.portal(soups, span, true);
        if (mine(span[1])) this.portal(soups, span, false);
      }
    chunk.meshes = {};
    const { asphalt, paint, concrete, steel, props, glow, panel, stencil } = this.materials,
      material: Record<SoupName, Material> = { asphalt, paint, concrete, steel, props, glow, panel, stencil };
    for (const k in soups) {
      const name = k as SoupName;
      if (soups[name].empty) continue;
      const mesh = soups[name].mesh(
        material[name],
        chunk.centre,
        name === 'concrete' || name === 'steel' || name === 'props' || name === 'panel',
        name !== 'glow',
      );
      mesh.name = 'road-' + name;
      chunk.meshes[name] = mesh;
      this.group.add(mesh);
    }
    if (!this.cables.empty) {
      const wires = this.cables.mesh(this.wire);
      chunk.meshes.wire = wires;
      this.group.add(wires);
    }
  }

  // ------------------------------------------------------------ surface

  /** One slab of carriageway; uv in metres, cross-section in the vertex colour. */
  private slab(soup: Soup, a: Frame, b: Frame, p: Profile, q: Profile, s0a: number, s1a: number, s0b: number, s1b: number, flip = 1) {
    const up = (f: Frame): P3 => {
        const x = -f.rz * f.fy,
          y = f.rz * f.fx - f.rx * f.fz,
          z = f.rx * f.fy,
          l = Math.hypot(x, y, z) || 1;
        return [x / l, y / l, z / l];
      },
      data = (o: Profile): P3 => [o.half / 16, o.lane / 8, o.median / 4],
      na = up(a),
      nb = up(b),
      da = data(p),
      db = data(q),
      i = soup.vertex(a.at(s0a, 0), na, da, s0a * flip, a.distance);
    soup.vertex(a.at(s1a, 0), na, da, s1a * flip, a.distance);
    soup.vertex(b.at(s1b, 0), nb, db, s1b * flip, b.distance);
    soup.vertex(b.at(s0b, 0), nb, db, s0b * flip, b.distance);
    soup.i.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }

  private stripe(soup: Soup, a: Frame, b: Frame, sa: number, sb: number, width: number, color: number) {
    const y = 0.012,
      n: P3 = [0, 1, 0];
    soup.quad(a.at(sa - width / 2, y), a.at(sa + width / 2, y), b.at(sb + width / 2, y), b.at(sb - width / 2, y), color, undefined, n);
  }

  private run(soup: Soup, a: Frame, b: Frame, p: Profile, q: Profile, side: number, x0: number, y0: number, x1: number, y1: number, color: number | P3, shade = 1, end0 = x0, end1 = x1) {
    const c0 = a.at(side * (p.half + x0), y0),
      c1 = a.at(side * (p.half + x1), y1),
      c2 = b.at(side * (q.half + end1), y1),
      c3 = b.at(side * (q.half + end0), y0);
    // Mirrored for the left, so that faces keep looking up and towards the road.
    if (side > 0) soup.quad(c0, c1, c2, c3, color, undefined, undefined, shade);
    else soup.quad(c1, c0, c3, c2, color, undefined, undefined, shade);
  }

  private markings(paint: Soup, a: Frame, b: Frame, p: Profile, q: Profile, sides: readonly number[]) {
    const s = a.distance,
      { route } = this;
    if (p.name === '원앙길' && p.lanes === 1) {
      this.stripe(paint, a, b, 0, 0, 0.16, YELLOW);
    } else if (sides.length === 2 && p.median < 0.13 && !elevated(p)) {
      // Single centre line: broken where overtaking is allowed.
      if (!route.passing[route.index(s)] || s % 12 < 6) this.stripe(paint, a, b, 0, 0, 0.15, YELLOW);
    } else
      for (const side of sides) {
        const wide = p.median > 0.52;
        this.stripe(paint, a, b, side * Math.max(0.14, p.median), side * Math.max(0.14, q.median), 0.14, wide && p.style !== 'arterial' ? WHITE : YELLOW);
      }
    for (const side of sides) {
      if (s % 12 < 5 || covered(p) || this.nearJunction(s, 28))
        for (let k = 1; k < 4; k++) {
          const x = p.median + p.lane * k,
            y = q.median + q.lane * k;
          if (x + 0.82 < p.half - p.shoulder && y + 0.82 < q.half - q.shoulder) this.stripe(paint, a, b, side * x, side * y, 0.13, WHITE);
        }
      if (!this.mouth(s, side, 0.5) && !this.driveway(s, side))
        this.stripe(paint, a, b, side * (p.half - p.shoulder + 0.06), side * (q.half - q.shoulder + 0.06), 0.15, p.name === '원앙길' ? YELLOW : WHITE);
    }
    // Rumble strips and red paving for school zones.
    if (p.style === 'school' && s % 145 < 35)
      for (const side of sides)
        paint.quad(a.at(side * p.median, 0.006), a.at(side * (p.half - 0.05), 0.006), b.at(side * (q.half - 0.05), 0.006), b.at(side * q.median, 0.006), 0x9c4a3c, undefined, [0, 1, 0]);
  }

  private nearJunction(s: number, within: number) {
    return this.branches.some((b) => b.crossing && this.apart(b.at, s) < within);
  }

  private piece(soups: Record<SoupName, Soup>, a: Frame, b: Frame, p: Profile, q: Profile) {
    const s = a.distance,
      { concrete, steel, props, glow } = soups;
    this.slab(soups.asphalt, a, b, p, q, -p.half - 0.05, 0, -q.half - 0.05, 0);
    this.slab(soups.asphalt, a, b, p, q, 0, p.half + 0.05, 0, q.half + 0.05);
    if (!this.branches.some((x) => x.signals && this.apart(x.at, s) < x.width / 2 + 2)) this.markings(soups.paint, a, b, p, q, SIDES);

    if (barrier(p)) {
      for (const side of SIDES) {
        concrete.quad(a.at(side * 0.42, 0), b.at(side * 0.42, 0), b.at(side * 0.3, 0.26), a.at(side * 0.3, 0.26), CONCRETE);
        concrete.quad(a.at(side * 0.3, 0.26), b.at(side * 0.3, 0.26), b.at(side * 0.12, 0.9), a.at(side * 0.12, 0.9), CONCRETE);
      }
      concrete.quad(a.at(-0.12, 0.9), b.at(-0.12, 0.9), b.at(0.12, 0.9), a.at(0.12, 0.9), CONCRETE);
      if (s % 16 === 0) for (const side of SIDES) glow.box(a.at(side * 0.2, 0.7, 0.4), 0.06, 0.12, 0.1, 0xb07a10);
    } else if (paved(p) && p.lanes > 1 && p.median > 0.13 && !this.nearJunction(s, 24)) {
      // Lightweight fence that keeps people from crossing.
      for (const y of [0.32, 0.78]) props.tube(a.at(0, y), b.at(0, y), 0.028, 0.028, y > 0.5 ? 0x9aa0a2 : 0x7a8082, 5);
      if (s % 4 === 0) {
        props.tube(a.at(0, 0), a.at(0, 0.84), 0.036, 0.036, 0x8a9092, 6);
        if (s % 8 === 0) glow.box(a.at(0, 0.9), 0.09, 0.07, 0.05, 0xa06a10);
      }
    }

    if (covered(p)) {
      this.tunnel(soups, a, b, p, q);
      return;
    }
    if (elevated(p)) this.bridge(soups, a, b, p, q);
    for (const side of SIDES) {
      if (elevated(p)) continue;
      const open = this.mouth(s, side) || this.mouth(b.distance, side);
      if (paved(p)) {
        if (this.driveway(s, side)) continue;
        if (open) {
          this.run(concrete, a, b, p, q, side, 0, -0.01, 0.6, -0.5, 0x8a867c);
          continue;
        }
        this.pavement(soups, a, b, p, q, side);
        continue;
      }
      // Asphalt edge, compacted shoulder, then the slope the terrain takes over.
      this.run(concrete, a, b, p, q, side, 0.02, -0.006, 0.95, -0.07, [0.26, 0.24, 0.2]);
      this.run(concrete, a, b, p, q, side, 0.95, -0.07, 1.75, -0.66, [0.22, 0.2, 0.16]);
      if (open) continue;
      const bank = this.flag(this.bank, s, side);
      if (bank) {
        // Concrete side ditch below a cutting, with a low retaining wall under steep ground.
        const o = 1.02;
        this.run(concrete, a, b, p, q, side, o, 0.02, o + 0.12, 0.02, CONCRETE);
        this.run(concrete, a, b, p, q, side, o, 0.02, o, -0.3, CONCRETE, 0.8);
        this.run(concrete, a, b, p, q, side, o + 0.12, 0.02, o + 0.12, -0.38, CONCRETE, 0.5);
        this.run(concrete, a, b, p, q, side, o + 0.12, -0.38, o + 0.55, -0.38, CONCRETE, 0.45);
        this.run(concrete, a, b, p, q, side, o + 0.55, -0.38, o + 0.55, 0.05, CONCRETE, 0.62);
        this.run(concrete, a, b, p, q, side, o + 0.55, 0.05, o + 0.7, 0.05, CONCRETE);
        if (bank === 2) {
          const top = (at: number) => 1.15 + 0.35 * noise2(at * 0.02, side * 3 + 7);
          soups.concrete.quad(
            a.at(side * (p.half + o + 0.7), -0.2),
            b.at(side * (q.half + o + 0.7), -0.2),
            b.at(side * (q.half + o + 0.92), top(b.distance)),
            a.at(side * (p.half + o + 0.92), top(s)),
            0xc5c1b6,
            undefined,
            undefined,
            s % 8 < 4 ? 1 : 0.96,
          );
          soups.concrete.quad(
            a.at(side * (p.half + o + 0.92), top(s)),
            b.at(side * (q.half + o + 0.92), top(b.distance)),
            b.at(side * (q.half + o + 1.35), top(b.distance) - 0.02),
            a.at(side * (p.half + o + 1.35), top(s) - 0.02),
            CONCRETE,
          );
        }
      } else if (this.flag(this.rail, s, side)) this.guardRail(steel, a, b, p, q, side, 0.52);
    }
  }

  /** Galvanised W-beam. */
  private guardRail(steel: Soup, a: Frame, b: Frame, p: Profile, q: Profile, side: number, out: number, lift = 0) {
    const shape = [
        [0.02, 0.4],
        [-0.06, 0.45],
        [-0.06, 0.5],
        [0.0, 0.56],
        [-0.06, 0.62],
        [-0.06, 0.67],
        [0.02, 0.72],
      ],
      k = tone(STEEL),
      point = (f: Frame, h: number, [x, y]: number[]) => f.at(side * (h + out + x), y + lift);
    for (let i = 1; i < shape.length; i++) {
      const u = shape[i - 1],
        v = shape[i],
        // Rounded folds catch the light along their length.
        tilt = (v[0] - u[0]) / Math.hypot(v[0] - u[0], v[1] - u[1]),
        flat = (v[1] - u[1]) / Math.hypot(v[0] - u[0], v[1] - u[1]),
        n: P3 = [-a.rx * side * flat, tilt, -a.rz * side * flat];
      steel.quad(point(a, p.half, u), point(b, q.half, u), point(b, q.half, v), point(a, p.half, v), k, undefined, n);
    }
  }

  private driveway(s: number, side: number) {
    const lot = this.ground.parking;
    return side === 1 && lot && s >= lot.at - 3 && s < lot.at + 3;
  }

  private pavement(soups: Record<SoupName, Soup>, a: Frame, b: Frame, p: Profile, q: Profile, side: number) {
    const s = a.distance,
      { concrete } = soups,
      depth = pavementDepth(p), endDepth = pavementDepth(q),
      long = s % 2 < 1 ? 1 : 0.94;
    this.run(concrete, a, b, p, q, side, 0, -0.004, 0.34, 0.0, 0xb9b6ad); // gutter
    this.run(concrete, a, b, p, q, side, 0.34, 0.0, 0.37, 0.15, KERB, 0.92);
    this.run(concrete, a, b, p, q, side, 0.37, 0.15, 0.55, 0.155, KERB);
    // Interlocking blocks in two tones with the yellow guide strip for the blind.
    const warm = p.style === 'park' || p.style === 'spring',
      block = warm ? [0.42, 0.3, 0.23] : [0.38, 0.375, 0.36];
    const mixTone = 0.93 + 0.14 * hash2(Math.floor(s / 4), side);
    // Negative U identifies footway paving in the concrete shader. Use metres
    // from the gutter and along the course so the joints run round the bends.
    const paving = (left: number, right: number, h0: number, h1: number, tint: P3, end = right) =>
      concrete.quad(
        a.at(side * (p.half + left), h0), a.at(side * (p.half + right), h1),
        b.at(side * (q.half + end), h1), b.at(side * (q.half + left), h0), tint,
        [-left, a.distance, -right, a.distance, -end, b.distance, -left, b.distance], [0, 1, 0],
      );
    paving(0.55, 1.5, 0.15, 0.152, block.map((v) => v * mixTone * long) as P3);
    paving(1.5, 1.8, 0.156, 0.156, [0.55, 0.36, 0.06]);
    paving(1.8, depth, 0.152, 0.155, block.map((v) => v * mixTone * (warm ? 1 : 1.12)) as P3, endDepth);
    this.run(concrete, a, b, p, q, side, depth, 0.155, depth + 0.14, 0.16, KERB, 1, endDepth, endDepth + 0.14);
    this.run(concrete, a, b, p, q, side, depth + 0.14, 0.16, depth + 0.16, -0.5, KERB, 0.7, endDepth + 0.14, endDepth + 0.16);
    if (p.style === 'school' && !this.nearJunction(s, 11) && !this.stops.some(([at, dir]) => dir === side && this.apart(at, s) < 8)) {
      // Yellow guard rail along the school frontage. Keep the tactile strip clear.
      const lead = side * (p.half + 0.65),
        end = side * (q.half + 0.65);
      const post = (f: Frame, x: number) => {
        soups.props.tube(f.at(x, 0.14), f.at(x, 1.21), 0.06, 0.052, 0x354759, 6, true);
        soups.props.tube(f.at(x, 1.04), f.at(x, 1.15), 0.065, 0.065, 0xffc322, 6, true);
      };
      post(a, lead);
      if (b.distance - s > 3) post(new Frame(s + 2), (lead + end) / 2);
      for (const y of [0.37, 0.69, 1.09]) soups.props.beam(a.at(lead, y), b.at(end, y), 0.052, 0.066, y === 0.69 ? 0x545e5e : 0xe6aa1c);
    }
    if (s % 24 === 4) soups.props.box(a.at(side * (p.half + 0.2), 0.006), 0.36, 0.02, 0.5, RUBBER, Math.atan2(a.fx, a.fz));
  }

  // ------------------------------------------------------------ bridges and tunnels

  private bridge(soups: Record<SoupName, Soup>, a: Frame, b: Frame, p: Profile, q: Profile) {
    const [from, to, kind] = p.span!,
      { concrete, steel, props } = soups,
      s = a.distance,
      wide = 0.95,
      deck = kind === 'arch' ? 2.1 : 1.7;
    concrete.quad(a.at(-p.half - wide, -deck), b.at(-q.half - wide, -deck), b.at(q.half + wide, -deck), a.at(p.half + wide, -deck), 0x9c988f);
    for (const side of SIDES) {
      // Safety barrier with a steel rail on top.
      this.run(concrete, a, b, p, q, side, 0.02, 0, 0.3, 0.06, KERB, 0.9);
      this.run(concrete, a, b, p, q, side, 0.3, 0.06, 0.42, 0.62, CONCRETE);
      this.run(concrete, a, b, p, q, side, 0.42, 0.62, 0.8, 0.62, CONCRETE);
      this.run(concrete, a, b, p, q, side, 0.8, 0.62, 0.95, -0.32, CONCRETE, 0.94);
      this.run(concrete, a, b, p, q, side, 0.95, -0.32, wide, -deck, 0xb4b0a6, 0.9);
      const rail = side * (p.half + 0.6),
        rail2 = side * (q.half + 0.6);
      steel.tube(a.at(rail, 1.0), b.at(rail2, 1.0), 0.05, 0.05, 0xb9c0c4, 7);
      steel.tube(a.at(rail, 0.82), b.at(rail2, 0.82), 0.034, 0.034, 0xb9c0c4, 6);
      if (s % 2 === 0 && Math.floor(s / 2) % 1 === 0) steel.beam(a.at(rail, 0.6), a.at(rail, 1.0), 0.05, 0.09, 0xa9b0b4, [a.fx, a.fy, a.fz]);
      if (kind === 'dam') this.damFace(soups, a, b, p, q, side, s);
    }
    if (s === from || Math.abs(s - from) < 1 || Math.abs(b.distance - to) < 1)
      props.quad(a.at(-p.half, 0.008), a.at(p.half, 0.008), a.at(p.half, 0.008, 0.28), a.at(-p.half, 0.008, 0.28), RUBBER, undefined, [0, 1, 0]);
    if (kind === 'arch') this.arch(soups, a, b, p, from, to);
    // Piers stand on whatever is below the deck.
    if (kind !== 'dam' && s > from + 12 && s < to - 12 && Math.floor(s / 40) !== Math.floor(b.distance / 40)) {
      const middle = (from + to) / 2;
      if (kind === 'arch' && Math.abs(s - middle) < 108) return;
      const reach = p.half * 0.62;
      concrete.beam(b.at(-q.half - 0.2, -deck - 0.7), b.at(q.half + 0.2, -deck - 0.7), 2.1, 1.5, 0xaaa69c);
      for (const x of p.half > 7 ? [-reach, reach] : [0]) {
        const [px, , pz] = b.at(x, 0),
          floor = Math.min(this.ground.natural(px, pz) - 3, b.y - 6);
        concrete.tube([px, floor, pz], b.at(x, -deck - 1.2), 1.15, 1.15, 0xaaa69c, 14);
      }
    }
  }

  private arch(soups: Record<SoupName, Soup>, a: Frame, b: Frame, p: Profile, from: number, to: number) {
    const mid = (from + to) / 2,
      rib = 112,
      high = 31,
      rise = (s: number) => high * (1 - ((s - mid) / rib) ** 2),
      ya = rise(a.distance),
      yb = rise(b.distance);
    if (ya < -0.3 && yb < -0.3) return;
    const x = p.half + 1.9,
      color = 0xe9edf0;
    for (const side of SIDES) {
      soups.props.tube(a.at(side * x, ya), b.at(side * x, yb), 0.82, 0.82, color, 14);
      if (a.distance % 8 === 0 && ya > 1.5) soups.steel.tube(a.at(side * x, 0.3), a.at(side * x, ya), 0.045, 0.045, 0xd5dade, 5);
    }
    if (a.distance % 16 === 0 && ya > 9) soups.props.tube(a.at(-x, ya), a.at(x, ya), 0.36, 0.36, color, 8);
  }

  private damFace(soups: Record<SoupName, Soup>, a: Frame, b: Frame, p: Profile, q: Profile, side: number, s: number) {
    const { concrete, props } = soups,
      foot = 13;
    // Piers separate the gates of the regulating dam.
    const bay = s % 24;
    if (bay < 4)
      concrete.quad(a.at(side * (p.half + 0.95), -0.3), b.at(side * (q.half + 0.95), -0.3), b.at(side * (q.half + 3.4), -foot), a.at(side * (p.half + 3.4), -foot), 0xb5b1a7);
    else
      props.quad(a.at(side * (p.half + 0.7), -1.7), b.at(side * (q.half + 0.7), -1.7), b.at(side * (q.half + 1.5), -foot), a.at(side * (p.half + 1.5), -foot), 0x3f6f8c);
    if (bay === 0 && side > 0) {
      concrete.box(a.at(p.half + 3.4, 0.8, 2), 3.6, 5, 3.4, 0xcac6bb, Math.atan2(a.rx, a.rz) + Math.PI / 2);
      props.box(a.at(p.half + 3.4, 3.5, 2), 4.1, 0.34, 3.9, 0x47738c, Math.atan2(a.rx, a.rz) + Math.PI / 2);
    }
  }

  private tunnel(soups: Record<SoupName, Soup>, a: Frame, b: Frame, p: Profile, q: Profile) {
    const { concrete, glow, props } = soups,
      [from, to, kind] = p.span!,
      box = kind === 'pass',
      s = a.distance,
      wide = 1.35,
      parts = box ? 1 : 14,
      wall = box ? 5.4 : 2.6,
      crown = box ? 5.4 : 7.3,
      deep = Math.min(s - from, to - s);
    const profile = (h: number, t: number): [number, number] =>
      box ? [(1 - 2 * t) * (h + wide), crown] : [Math.cos(Math.PI * t) * (h + wide), wall + Math.sin(Math.PI * t) * (crown - wall)];
    for (let k = 0; k < parts; k++) {
      const [x0, y0] = profile(p.half, k / parts),
        [x1, y1] = profile(p.half, (k + 1) / parts),
        [x2, y2] = profile(q.half, (k + 1) / parts),
        [x3, y3] = profile(q.half, k / parts);
      concrete.quad(a.at(x0, y0), a.at(x1, y1), b.at(x2, y2), b.at(x3, y3), box ? 0xa7a398 : k < 2 || k > parts - 3 ? 0xb8b4a8 : 0x8f8b80);
    }
    for (const side of SIDES) {
      const h = p.half + wide,
        h2 = q.half + wide;
      // Raised walkway, tiled lower wall, bare concrete above.
      concrete.quad(a.at(side * (p.half + 0.05), 0), b.at(side * (q.half + 0.05), 0), b.at(side * (q.half + 0.05), 0.3), a.at(side * (p.half + 0.05), 0.3), KERB);
      concrete.quad(a.at(side * (p.half + 0.05), 0.3), b.at(side * (q.half + 0.05), 0.3), b.at(side * h2, 0.3), a.at(side * h, 0.3), CONCRETE);
      props.quad(a.at(side * h, 0.3), b.at(side * h2, 0.3), b.at(side * h2, box ? 1.4 : 2.6), a.at(side * h, box ? 1.4 : 2.6), 0xd9d8cf, undefined, undefined, s % 8 < 4 ? 1 : 0.965);
      if (box) concrete.quad(a.at(side * h, 1.4), b.at(side * h2, 1.4), b.at(side * h2, wall), a.at(side * h, wall), 0xb4b0a5);
      props.quad(a.at(side * (h - 0.01), 1.02), b.at(side * (h2 - 0.01), 1.02), b.at(side * (h2 - 0.01), 1.17), a.at(side * (h - 0.01), 1.17), 0x2f7a52);
      // Lights stand closer together near the portals.
      const gap = deep < 60 ? 6 : 12;
      if (s % gap === 0 && deep > 2) {
        const [x, y] = profile(p.half, box ? 0.5 - side * 0.28 : 0.5 - side * 0.21);
        glow.beam(a.at(x, y - 0.16), a.at(x, y - 0.16, 1.5), 0.32, 0.1, scaled(0xfff0d8, box ? 5 : 9));
        props.beam(a.at(x, y - 0.06, -0.1), a.at(x, y - 0.06, 1.6), 0.46, 0.16, 0x4a4e50);
      }
      if (!box && s % 50 === 0 && side > 0 && deep > 20) {
        glow.box(a.at(h - 0.12, 2.1), 0.7, 0.34, 0.7, [0.05, 0.7, 0.2], Math.atan2(a.rx, a.rz));
        props.box(a.at(h - 0.1, 0.95), 0.12, 0.9, 0.6, 0xb5231c, Math.atan2(a.rx, a.rz) + Math.PI / 2);
      }
      if (s % 12 === 0) glow.box(a.at(side * (p.half + 0.05), 0.36), 0.08, 0.05, 0.12, 0xa07014);
    }
    // Jet fans hang from the crown.
    if (!box && s % 120 === 60 && deep > 50)
      for (const x of [-1.6, 1.6]) props.tube(a.at(x, 6.35, -1.6), a.at(x, 6.35, 1.6), 0.52, 0.52, 0x8d9396, 14, true);
  }

  private portal(soups: Record<SoupName, Soup>, [from, to, kind, name]: Span, entry: boolean) {
    const s = entry ? from : to,
      f = new Frame(s),
      p = this.route.at(entry ? from + 1 : to - 1),
      box = kind === 'pass',
      half = p.half + 1.35,
      crown = box ? 5.4 : 7.3,
      wall = box ? 5.4 : 2.6,
      dir = entry ? -1 : 1,
      top = crown + (box ? 1.5 : 2.1),
      wing = half + (box ? 2 : 4.5),
      face = dir * 0.6,
      { concrete, props } = soups,
      stone = box ? 0xc6c2b7 : 0xcfc8b8;
    // Face wall around the opening.
    const parts = 16;
    for (let k = 0; k < parts; k++) {
      const at = (t: number): [number, number] =>
          box ? [(1 - 2 * t) * half, crown] : [Math.cos(Math.PI * t) * half, wall + Math.sin(Math.PI * t) * (crown - wall)],
        [x0, y0] = at(k / parts),
        [x1, y1] = at((k + 1) / parts);
      concrete.quad(f.at(x0, y0, face), f.at(x0, top, face), f.at(x1, top, face), f.at(x1, y1, face), stone);
      concrete.quad(f.at(x0, y0, face), f.at(x1, y1, face), f.at(x1, y1, -dir * 1.4), f.at(x0, y0, -dir * 1.4), 0xa9a599);
      if (!box) concrete.quad(f.at(x0 * 1.0, y0, face * 1.25), f.at(x0 * 1.05, y0 * 1.04 + 0.1, face * 1.25), f.at(x1 * 1.05, y1 * 1.04 + 0.1, face * 1.25), f.at(x1, y1, face * 1.25), 0xe4dfd2);
    }
    for (const side of SIDES) {
      concrete.quad(f.at(side * half, -1.5, face), f.at(side * wing, -1.5, face), f.at(side * wing, top, face), f.at(side * half, top, face), stone);
      concrete.quad(f.at(side * half, -1.5, face), f.at(side * half, wall, face), f.at(side * half, wall, -dir * 1.4), f.at(side * half, -1.5, -dir * 1.4), 0xa9a599);
      // Wing walls step down with the slope.
      concrete.quad(f.at(side * wing, -1.5, face), f.at(side * (wing + 5), -1.5, dir * 7), f.at(side * (wing + 5), top * 0.42, dir * 7), f.at(side * wing, top, face), stone, undefined, undefined, 0.93);
      for (let k = 0; k < 4; k++)
        props.quad(f.at(side * (half + 0.05), 0.1 + k * 0.32, face * 1.02), f.at(side * (half + 0.55), 0.1 + k * 0.32, face * 1.02), f.at(side * (half + 0.55), 0.42 + k * 0.32, face * 1.02), f.at(side * (half + 0.05), 0.42 + k * 0.32, face * 1.02), k % 2 ? 0x191919 : 0xf0b41c);
    }
    concrete.quad(f.at(-wing, top, face * 1.5), f.at(wing, top, face * 1.5), f.at(wing, top, -dir * 1.2), f.at(-wing, top, -dir * 1.2), 0xdcd7ca);
    concrete.quad(f.at(-wing, top - 0.45, face * 1.5), f.at(wing, top - 0.45, face * 1.5), f.at(wing, top, face * 1.5), f.at(-wing, top, face * 1.5), 0xdcd7ca);
    if (!box) {
      const w = 6.4,
        y = crown + 0.42,
        // Lettering reads left to right for the driver approaching it.
        l = entry ? -w / 2 : w / 2;
      soups.panel.board(f.at(l, y, face * 1.35), f.at(-l, y, face * 1.35), f.at(-l, y + 1.5, face * 1.35), f.at(l, y + 1.5, face * 1.35), this.sheet.guide(name, 'tunnel'));
    }
  }

  /** Slip roads: two carriageways that part and meet again. */
  private slip(soups: Record<SoupName, Soup>, a: Frame, b: Frame, p: Profile, q: Profile) {
    const a2 = new Frame(a.distance, true),
      b2 = new Frame(b.distance, true),
      apart = Math.hypot(a2.x - a.x, a2.z - a.z);
    for (const side of SIDES) {
      const f = side > 0 ? a : a2,
        g = side > 0 ? b : b2;
      this.slab(soups.asphalt, f, g, p, q, side > 0 ? -0.35 : -p.half, side > 0 ? p.half : 0.35, side > 0 ? -0.35 : -q.half, side > 0 ? q.half : 0.35);
      this.markings(soups.paint, f, g, p, q, [side]);
      this.run(soups.concrete, f, g, p, q, side, 0.02, -0.006, 0.95, -0.07, [0.26, 0.24, 0.2]);
      this.run(soups.concrete, f, g, p, q, side, 0.95, -0.07, 1.75, -0.66, [0.22, 0.2, 0.16]);
      this.guardRail(soups.steel, f, g, p, q, side, 0.52);
      if (f.distance % 4 === 0) this.railPost(soups, f, p, side, 0.52);
      if (apart > 0.9) {
        const x = -side * 0.35;
        soups.concrete.quad(f.at(x, 0), g.at(x, 0), g.at(x * 1.2, 0.8), f.at(x * 1.2, 0.8), CONCRETE);
        soups.concrete.quad(f.at(x * 1.2, 0.8), g.at(x * 1.2, 0.8), g.at(x * 1.9, 0.8), f.at(x * 1.9, 0.8), CONCRETE);
        soups.concrete.quad(f.at(x * 1.9, 0.8), g.at(x * 1.9, 0.8), g.at(x * 2.3, -0.7), f.at(x * 2.3, -0.7), CONCRETE, undefined, undefined, 0.85);
      }
    }
  }

  // ------------------------------------------------------------ furniture

  private railPost(soups: Record<SoupName, Soup>, f: Frame, p: Profile, side: number, out: number) {
    const x = side * (p.half + out + 0.1);
    soups.steel.tube(f.at(x, -0.9), f.at(x, 0.8), 0.068, 0.068, 0xb0b6b8, 7, true);
    soups.steel.beam(f.at(x - side * 0.02, 0.56), f.at(x - side * 0.1, 0.56), 0.12, 0.26, 0xa8aeb0);
    if (f.distance % 12 === 0) {
      soups.props.box(f.at(x, 0.92), 0.05, 0.2, 0.11, 0xe9e9e2, Math.atan2(f.rx, f.rz) + Math.PI / 2);
      soups.glow.box(f.at(x, 0.94), 0.08, 0.08, 0.07, side < 0 ? 0x9a5a08 : 0x8a8a84, Math.atan2(f.fx, f.fz));
    }
  }

  private furniture(soups: Record<SoupName, Soup>, s: number) {
    const { route } = this,
      p = route.at(s);
    if (covered(p) || route.counter.has(s)) return;
    let f: Frame | undefined;
    const frame = () => (f ??= new Frame(s));
    for (const side of SIDES) {
      if (this.lampHere(s, side)) this.lamp(soups, frame(), p, side);
      const open = this.mouth(s, side, 3.4);
      if (elevated(p) || open) continue;
      if (!paved(p)) {
        const bank = this.flag(this.bank, s, side),
          rail = this.flag(this.rail, s, side);
        if (rail && !bank) this.railPost(soups, frame(), p, side, 0.52);
        else if (s % 40 === 0 && !bank) {
          // Slim delineators mark an open edge.
          const x = side * (p.half + 0.75);
          soups.props.tube(frame().at(x, -0.3), frame().at(x, 0.82), 0.045, 0.045, 0xf1f1ea, 7, true);
          soups.glow.box(frame().at(x, 0.7), 0.1, 0.1, 0.1, side < 0 ? 0x9a5a08 : 0x8a8a84);
        }
        if (s % 20 === 0) {
          const bend = route.tangents[route.index(s + 14)].x * frame().rx + route.tangents[route.index(s + 14)].z * frame().rz;
          if (Math.abs(bend) > 0.15 && side === -Math.sign(bend)) this.chevron(soups, frame(), p, side);
        }
      }
      if (side === 1 && s % 48 === 0 && route.key !== 'west' && ['village', 'spring', 'cherry', 'valley', 'business', 'lake'].includes(p.style)) this.pole(soups, frame(), p);
    }
    if (p.span) return;
    if (route.key === 'west' && (p.name === '원앙길' || p.name === '원앙4길')) this.shoppingStreet(soups, frame(), p);
    if ((s % 480 === 20 || (route.key === 'west' && s === 5604)) && !this.mouth(s, 1, 4)) {
      const x = p.half + 0.78,
        g = frame();
      soups.steel.tube(g.at(x, -1), g.at(x, 2.9), 0.045, 0.045, 0xb6bcbe, 7);
      this.plate(soups, g, x, 2.25, 0.62, 0.62, this.sheet.speed(p.speed), -0.06);
      this.stencil(soups.stencil, s - 12, innerLane(p), 1.7, 4.6, String(p.speed));
    }
    if (p.style === 'school' && p.speed === 30 && s % 164 === 44 && !this.mouth(s, 1, 7)) {
      const x = p.half + 0.96,
        g = frame();
      soups.steel.tube(g.at(x, 0.15), g.at(x, 3.5), 0.066, 0.061, 0x9f9f98, 8);
      this.plate(soups, g, x, 2.48, 2.64, 1.03, this.sheet.schoolZone(), -0.11);
    }
    if (p.style === 'school' && s % 164 === 68) this.stencil(soups.stencil, s, innerLane(p), 2.4, 7, '어린이 보호구역');
    if (p.style === 'mountain' && s % 488 === 172) this.stencil(soups.stencil, s, innerLane(p), 2.2, 4.4, '천천히');
    if (p.style === 'mountain' && s % 720 === 340) {
      const g = frame(),
        x = p.half + 0.9;
      soups.steel.tube(g.at(x, -1), g.at(x, 2.9), 0.045, 0.045, 0xb6bcbe, 7);
      this.plate(soups, g, x, 2.3, 0.9, 0.9, this.sheet.warning(s % 1440 < 720 ? 'curve' : 'fall'), -0.06);
    }
  }

  private shoppingStreet(soups: Record<SoupName, Soup>, f: Frame, p: Profile) {
    const { paint, steel, props } = soups, s = f.distance;
    // Street names at the first open kerb before a turn. Keep the upper half of
    // the sign clear of foliage and the lower half above pedestrian head height.
    const street = s === 5596 ? '원앙1길' : s === 5648 ? '원앙길' : s === 5852 ? '원앙4길' : s === 6032 ? '원앙9길' : '';
    if (street) {
      const side = s === 5596 ? -1 : 1, x = side * (p.half + 0.89);
      steel.tube(f.at(x, 0.13), f.at(x, 3.75), 0.056, 0.048, 0x616b71, 8, true);
      this.plate(soups, f, x - side * 0.69, 3.05, 2.15, 0.61, this.sheet.guide(street, 'street'), -0.09);
    }
    for (const side of SIDES) {
      if (this.mouth(s, side) || this.driveway(s, side)) continue;
      if (s % 24 === (side > 0 ? 4 : 16)) {
        // Slots in the cast-iron drain cover follow the slope of the gutter.
        const cover = (a: number, b: number, y: number, c: number) => {
          const l = (p.half + 0.015) * side, r = (p.half + 0.31) * side;
          steel.quad(f.at(l, y, a), f.at(r, y, a), f.at(r, y, b), f.at(l, y, b), c, undefined, [0,1,0]);
        };
        cover(-0.38, 0.38, 0.009, 0x303539);
        for (let j = -4; j <= 4; j++) cover(j * 0.075, j * 0.075 + 0.031, 0.016, 0x878d8d);
      }
      if (this.mouth(s, side, 5.8) && !this.lampHere(s, side) && !street) {
        const x = (p.half + 0.86) * side;
        steel.tube(f.at(x, -0.46), f.at(x, 0.99), 0.091, 0.084, 0x34393e, 7, true);
        for (const y of [0.8, 0.89]) props.tube(f.at(x, y), f.at(x, y + 0.047), 0.091, 0.091, 0xffc623, 7);
      }
    }
    // Advance diamond on the one-lane approach to the crossing.
    if (s === 5676 || s === 5828) {
      const x = innerLane(p);
      for (const sign of SIDES) for (const dir of SIDES) {
        paint.quad(f.at(x, 0.016, 2.75 * dir), f.at(x + 0.84 * sign, 0.016), f.at(x + 0.67 * sign, 0.016), f.at(x, 0.016, 2.18 * dir), WHITE, undefined, [0,1,0]);
      }
    }
  }

  /** A printed panel facing the driver, with a grey back. */
  private plate(soups: Record<SoupName, Soup>, f: Frame, x: number, y: number, w: number, h: number, uv: number[], ahead = 0) {
    const l = x - w / 2,
      r = x + w / 2;
    soups.panel.board(f.at(l, y, ahead), f.at(r, y, ahead), f.at(r, y + h, ahead), f.at(l, y + h, ahead), uv as never);
    soups.steel.quad(f.at(r, y, ahead + 0.02), f.at(l, y, ahead + 0.02), f.at(l, y + h, ahead + 0.02), f.at(r, y + h, ahead + 0.02), 0x9aa0a2);
  }

  private stencil(soup: Soup, at: number, side: number, width: number, length: number, text: string) {
    const [u0, v0, u1, v1] = this.sheet.paint(text);
    for (let o = 0; o < length; o += 2) {
      const e = Math.min(length, o + 2),
        a = new Frame(at + o),
        b = new Frame(at + e),
        va = v0 + ((v1 - v0) * o) / length,
        vb = v0 + ((v1 - v0) * e) / length;
      soup.quad(a.at(side - width / 2, 0.016), a.at(side + width / 2, 0.016), b.at(side + width / 2, 0.016), b.at(side - width / 2, 0.016), WHITE, [u0, va, u1, va, u1, vb, u0, vb], [0, 1, 0]);
    }
  }

  private lamp(soups: Record<SoupName, Soup>, f: Frame, p: Profile, side: number) {
    const x = this.postAt(p),
      h = this.lampHeight(p),
      base = elevated(p) ? 0.6 : paved(p) ? 0.15 : -0.9,
      at = (o: number, y: number, z = 0) => f.at(side * (x - o), y, z),
      color = p.style === 'spring' ? 0x3a3f3a : p.style === 'park' ? 0x3d464a : 0xa9b0b2,
      { steel, props, glow } = soups;
    steel.tube(at(0, base), at(0, base + 0.5), 0.15, 0.12, color, 10);
    steel.tube(at(0, base + 0.5), at(0, h - 0.7), 0.095, 0.062, color, 10);
    // The arm sweeps out over the lane.
    let last = at(0, h - 0.7);
    for (let k = 1; k <= 5; k++) {
      const t = k / 5,
        next = at(2.1 * t * t * 0.6 + 2.1 * t * 0.4, h - 0.7 + 0.78 * Math.sin((t * Math.PI) / 2));
      steel.tube(last, next, 0.055, 0.05, color, 7);
      last = next;
    }
    props.beam(at(2.0, h + 0.07), at(2.95, h + 0.12), 0.3, 0.1, 0x52585b);
    glow.beam(at(2.2, h + 0.012), at(2.88, h + 0.05), 0.24, 0.02, scaled(0xffe9c8, 7));
    if (paved(p) && f.distance % 80 === 12) props.box(at(0.0, 1.6, 0.12), 0.34, 0.5, 0.05, 0x2f6f9c, Math.atan2(f.fx, f.fz));
  }

  private chevron(soups: Record<SoupName, Soup>, f: Frame, p: Profile, side: number) {
    const x = side * (p.half + 1.02),
      w = 0.62,
      uv = this.sheet.chevron(side < 0);
    soups.steel.tube(f.at(x, -0.9), f.at(x, 1.85), 0.045, 0.045, 0xb6bcbe, 7);
    this.plate(soups, f, x, 0.98, w, 0.82, uv, -0.06);
  }

  private pole(soups: Record<SoupName, Soup>, f: Frame, p: Profile) {
    const { route } = this,
      s = f.distance,
      place = (g: Frame, q: Profile, x: number, y: number) => g.at(q.half + 2.5 + x, y),
      { concrete, props, steel, glow } = soups,
      h = 11.4;
    concrete.tube(place(f, p, 0, -1.4), place(f, p, 0, h), 0.19, 0.12, POLE, 12, true);
    for (let k = 0; k < 6; k++) props.tube(place(f, p, 0, 0.5 + k * 0.25), place(f, p, 0, 0.75 + k * 0.25), 0.2, 0.198, k % 2 ? 0x1d1d1d : 0xf1b51e, 12);
    for (const y of [h - 0.45, h - 1.75]) {
      steel.beam(place(f, p, -0.95, y), place(f, p, 0.95, y), 0.09, 0.09, 0x8d9497);
      for (const x of [-0.85, 0, 0.85]) if (y > h - 1 || x) props.tube(place(f, p, x, y + 0.04), place(f, p, x, y + 0.26), 0.07, 0.045, 0xd9d2c4, 7);
    }
    const spare = hash2(s, 3);
    if (spare > 0.55) {
      props.tube(place(f, p, 0.42, h - 4), place(f, p, 0.42, h - 2.9), 0.27, 0.27, 0xa6aaa8, 12, true);
      steel.beam(place(f, p, 0, h - 3.4), place(f, p, 0.42, h - 3.4), 0.08, 0.1, DARK);
    }
    if (spare < 0.25) glow.beam(place(f, p, -0.9, 6.1), place(f, p, -1.3, 6.05), 0.16, 0.05, scaled(0xffe9c8, 5));
    const q = route.at(s + 48);
    if (q.span || q.style !== p.style || Math.floor(s / 48) % 23 === 22) return;
    const g = new Frame(s + 48);
    for (const [x, y] of [
      [-0.85, h - 0.16],
      [0, h - 0.16],
      [0.85, h - 0.16],
      [-0.85, h - 1.46],
      [0.85, h - 1.46],
    ])
      this.cables.add(place(f, p, x, y), place(g, q, x, y), 0.75, 0.011, 6);
    this.cables.add(place(f, p, 0.1, h - 4.6), place(g, q, 0.1, h - 4.6), 0.95, 0.026, 6);
    this.cables.add(place(f, p, -0.1, h - 4.9), place(g, q, -0.1, h - 4.9), 1.1, 0.019, 6);
  }

  private guide(soups: Record<SoupName, Soup>, at: number, name: string, kind: 'route' | 'place' | 'street') {
    const p = this.route.at(at),
      f = new Frame(at);
    if (covered(p)) return;
    const post = p.half + (elevated(p) ? 0.62 : 1.15),
      ahead = this.route.tangents[this.route.index(at + 56)],
      turn = ahead.x * f.rx + ahead.z * f.rz,
      wide = p.lanes > 1,
      w = wide ? 5.8 : 4.5,
      h = w * 0.28,
      y = wide ? 5.6 : 5.2,
      x = wide ? p.half * 0.55 : p.half - 1.3,
      { steel } = soups,
      top = y + h + 0.1;
    steel.tube(f.at(post, -1), f.at(post, top), 0.13, 0.11, 0xb4babd, 10, true);
    for (const b of [y + h * 0.82, y + h * 0.18]) steel.tube(f.at(post, b), f.at(x - w * 0.46, b), 0.06, 0.05, 0xb4babd, 7);
    steel.beam(f.at(post, y - 0.9), f.at(post - 1.5, y + 0.2), 0.07, 0.07, 0xaab0b3);
    this.plate(soups, f, x, y, w, h, this.sheet.guide(name, kind, Math.abs(turn) > 0.69 ? Math.sign(turn) : 0), -0.14);
  }

  private shelter(soups: Record<SoupName, Soup>, at: number, side: number, name: string) {
    const f = new Frame(at),
      p = this.route.at(at),
      x = p.half + (paved(p) ? 2.2 : 2.3),
      floor = paved(p) ? 0.15 : -0.1,
      o = (s: number, y: number, z: number) => f.at(side * (x + s), y + floor, z),
      { steel, props, concrete, panel, glow } = soups;
    if (!paved(p)) concrete.quad(o(-1.4, -0.02, -3), o(1.5, -0.02, -3), o(1.5, -0.02, 3), o(-1.4, -0.02, 3), CONCRETE);
    for (const z of [-2.2, 2.2]) for (const s of [0.95, -0.6]) steel.tube(o(s, 0, z), o(s, 2.55, z), 0.05, 0.05, 0x3f474b, 8);
    props.beam(o(0.15, 2.62, -2.6), o(0.15, 2.62, 2.6), 2.15, 0.12, 0x2f5f74);
    glow.beam(o(0.1, 2.54, -1.6), o(0.1, 2.54, 1.6), 0.1, 0.02, scaled(0xfff4e0, 2.4));
    props.beam(o(0.62, 0.46, -1.7), o(0.62, 0.46, 1.7), 0.42, 0.07, 0x8d5f38);
    for (const z of [-1.5, 1.5]) steel.beam(o(0.62, 0, z), o(0.62, 0.44, z), 0.06, 0.3, 0x3f474b);
    props.quad(o(0.95, 0.25, -2.15), o(0.95, 0.25, 2.15), o(0.95, 2.4, 2.15), o(0.95, 2.4, -2.15), 0x7ea0a8);
    const uv = this.sheet.guide(name, 'bus');
    steel.tube(o(-0.75, 0, -3.3), o(-0.75, 3.05, -3.3), 0.045, 0.045, 0x3f474b, 8);
    const px = side * (x - 0.75);
    panel.board(f.at(px - 0.62, 2.45 + floor, -3.34), f.at(px + 0.62, 2.45 + floor, -3.34), f.at(px + 0.62, 2.8 + floor, -3.34), f.at(px - 0.62, 2.8 + floor, -3.34), uv);
  }

  private junction(soups: Record<SoupName, Soup>, { at, side, skew, width, crossing, signals }: Branch) {
    const f = new Frame(at),
      p = this.route.at(at),
      { ground } = this,
      { asphalt, paint, concrete } = soups,
      half = p.half,
      street = ground.streets?.list.get(at * side),
      flare = (x: number) => width / 2 + (x < 6 ? 2.6 * (1 - x / 6) ** 2 : 0),
      place = (x: number, z: number): P3 => {
        if (street && x >= 6) return street.point(x, z);
        const q = f.at(side * (half + x), 0, skew * (half + x) + z);
        const start = f.y + this.slope(f, skew * (half + x) + z);
        if (street) {
          // Swing the far edge onto the departing street's transverse axis.
          const mix = Math.max(0, x / 6), end = street.point(6, z);
          const tangent = f.at(side * (half + 6), 0, skew * (half + 6) + z);
          q[0] += mix * (end[0] - tangent[0]);
          q[2] += mix * (end[2] - tangent[2]);
          q[1] = start - Math.max(0, 1 - x) * 0.009;
        } else if (x > 0.6) {
          const land = ground.height(q[0], q[2]) + 0.05,
            t = Math.min(1, (x - 0.6) / 7);
          q[1] = start * (1 - t) + land * t;
        } else q[1] = start - 0.015;
        return q;
      },
      data: P3 = [0.99, 0.6, 0];
    const steps = [-1.6, 0, 1.2, 2.6, 4.2, 6];
    if (street) for (let d = 8; d <= street.length; d += 2) steps.push(d);
    else steps.push(9, 12.5, 17);
    for (let k = 1; k < steps.length; k++) {
      const a = steps[k - 1],
        b = steps[k],
        [wa, wb] = [flare(Math.max(0, a)), flare(Math.max(0, b))],
        o = asphalt.vertex(place(a, -wa), [0, 1, 0], data, -wa, a);
      asphalt.vertex(place(a, wa), [0, 1, 0], data, wa, a);
      asphalt.vertex(place(b, wb), [0, 1, 0], data, wb, b);
      asphalt.vertex(place(b, -wb), [0, 1, 0], data, -wb, b);
      // Mirrored on the right, or the surface would face down and stay black.
      if (side > 0) asphalt.i.push(o, o + 2, o + 1, o, o + 3, o + 2);
      else asphalt.i.push(o, o + 1, o + 2, o, o + 2, o + 3);
      for (const e of SIDES) {
        const u = place(a, e * wa),
          v = place(b, e * wb);
        const drop = street ? 2.2 : 0.9;
        concrete.quad(u, v, [v[0], v[1] - drop, v[2]], [u[0], u[1] - drop, u[2]], 0x7d786c);
        if (street && a >= 6 && width > 5) {
          const outer = width / 2 + Math.min(2, (width - 4) / 1.5);
          const edge = (x: number, d: number) => {
            const r = place(x, e * d);
            r[1] += 0.14;
            return r;
          };
          const u0 = edge(a, wa), v0 = edge(b, wb), u1 = edge(a, outer), v1 = edge(b, outer);
          concrete.quad(u0, v0, v1, u1, 0xaaa398, undefined, [0, 1, 0]);
          concrete.beam(u, v, 0.22, 0.295, KERB);
          concrete.quad(u1, v1, [v1[0], v1[1] - 2, v1[2]], [u1[0], u1[1] - 2, u1[2]], 0x827d78);
        }
      }
    }
    const lift = (q: P3): P3 => [q[0], q[1] + 0.02, q[2]],
      n: P3 = [0, 1, 0];
    if (width >= 6 && !street)
      for (let x = 7; x < 15; x += 2) paint.quad(lift(place(x, -0.07)), lift(place(x, 0.07)), lift(place(x + 2, 0.07)), lift(place(x + 2, -0.07)), YELLOW, undefined, n);
    if (street) {
      for (let i = 6; i < steps.length; i++) {
        const a = steps[i - 1], b = steps[i];
        for (const edge of SIDES) {
          const d = (width / 2 - 0.2) * edge;
          paint.quad(lift(place(a, d - 0.07)), lift(place(a, d + 0.07)), lift(place(b, d + 0.07)), lift(place(b, d - 0.07)), width < 5 ? WHITE : YELLOW, undefined, n);
        }
        if (width > 6) paint.quad(lift(place(a, -0.07)), lift(place(a, 0.07)), lift(place(b, 0.07)), lift(place(b, -0.07)), YELLOW, undefined, n);
        if (width > 10 && i % 5 < 2) for (const offset of [-3.14, 3.14]) {
          paint.quad(lift(place(a, offset - 0.07)), lift(place(a, offset + 0.07)), lift(place(b, offset + 0.07)), lift(place(b, offset - 0.07)), WHITE, undefined, n);
        }
      }
    }
    if (!crossing) return;
    // Zebra across the side road, and across the main road before the junction.
    for (let z = -width / 2 + 0.3; z < width / 2 - 0.4; z += 0.9)
      paint.quad(lift(place(2.8, z)), lift(place(2.8, z + 0.45)), lift(place(6.4, z + 0.45)), lift(place(6.4, z)), WHITE, undefined, n);
    const start = at - width / 2 - 7.4,
      a = new Frame(start),
      b = new Frame(start + 3.8),
      reach = Math.min(this.route.at(start).half, this.route.at(start + 3.8).half) - 0.35;
    for (let x = -reach; x < reach - 0.4; x += 0.92)
      paint.quad(a.at(x, 0.014), a.at(x + 0.47, 0.014), b.at(x + 0.47, 0.014), b.at(x, 0.014), WHITE, undefined, n);
    const stop = new Frame(start - 2.2);
    paint.quad(stop.at(p.median + 0.1, 0.014), stop.at(reach, 0.014), stop.at(reach, 0.014, 0.42), stop.at(p.median + 0.1, 0.014, 0.42), WHITE, undefined, n);
    for (let k = 0; k < p.lanes; k++) this.stencil(soups.stencil, start - 20, innerLane(p) + k * p.lane, 1.1, 5, k === 0 && p.lanes > 1 ? 'left' : 'arrow');
    if (signals) this.signals(soups, at, width, p);
  }

  private slope(f: Frame, ahead: number) {
    return (f.fy / Math.max(0.2, Math.hypot(f.fx, f.fz))) * ahead;
  }

  private signals(soups: Record<SoupName, Soup>, at: number, width: number, p: Profile) {
    const f = new Frame(at + width / 2 + 4.5),
      q = this.route.at(at + width / 2 + 4.5),
      x = q.half + 0.9,
      y = 6,
      { steel, props, glow } = soups;
    steel.tube(f.at(x, -0.5), f.at(x, y + 0.6), 0.15, 0.12, 0x8f979b, 10, true);
    steel.tube(f.at(x, y), f.at(Math.max(p.median + 0.8, q.half * 0.3), y + 0.25), 0.095, 0.06, 0x8f979b, 9);
    const mid = q.half * 0.52,
      lamps = 4,
      w = 0.36;
    // Horizontal four-lamp head: red, amber, left arrow, green.
    props.beam(f.at(mid - lamps * w * 0.5 - 0.06, y - 0.32), f.at(mid + lamps * w * 0.5 + 0.06, y - 0.32), 0.3, 0.44, 0x17191b);
    for (let k = 0; k < lamps; k++) {
      const c = f.at(mid + (k - 1.5) * w, y - 0.32, -0.17),
        lit = k === 3,
        ring = 10,
        color = scaled([0xff2a1a, 0xffb020, 0x20ff70, 0x18ffa0][k], lit ? 6 : 0.03);
      for (let j = 0; j < ring; j++) {
        const at2 = (g: number): P3 => {
          const e = (g / ring) * Math.PI * 2;
          return [c[0] + f.rx * Math.cos(e) * 0.135, c[1] + Math.sin(e) * 0.135, c[2] + f.rz * Math.cos(e) * 0.135];
        };
        glow.tri(c, at2(j), at2(j + 1), color);
      }
      props.beam(f.at(mid + (k - 1.5) * w - 0.15, y - 0.16, -0.16), f.at(mid + (k - 1.5) * w - 0.15 + 0.3, y - 0.16, -0.16), 0.02, 0.02, 0x17191b);
      props.quad(f.at(mid + (k - 1.5) * w - 0.16, y - 0.18, -0.16), f.at(mid + (k - 1.5) * w + 0.16, y - 0.18, -0.16), f.at(mid + (k - 1.5) * w + 0.16, y - 0.22, -0.4), f.at(mid + (k - 1.5) * w - 0.16, y - 0.22, -0.4), 0x17191b);
    }
    const cabinet = f.at(x + 1.1, 0.78);
    const angle = Math.atan2(f.fx, f.fz);
    props.box(f.at(x + 1.1, -0.267), 0.81, 0.91, 0.56, 0x777978, angle);
    for (let k = 0; k < 4; k++) props.box(f.at(x + 1.1, 0.44 + k * 0.068, -0.235), 0.37, 0.024, 0.022, 0x575e5f, angle);
    props.box(cabinet, 0.7, 1.3, 0.45, 0xb9beb4, Math.atan2(f.fx, f.fz));
  }

  dispose() {
    this.group.removeFromParent();
    for (const c of this.chunks) for (const k in c.meshes) c.meshes[k as SoupName]!.geometry.dispose();
    this.wire.dispose();
  }
}
