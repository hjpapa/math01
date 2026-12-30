import { CatmullRomCurve3, MathUtils, Vector3 } from 'three';
import overview from '../data/courses.json';
import type { Pack, Span } from '../world/pack';
import { LOOP_SHAPES, LOOP_STOPS } from './loops';

const { euclideanModulo, lerp, smoothstep } = MathUtils;

export type CourseKey = 'lake' | 'river' | 'spa' | 'west';

export interface Stop {
  start: number;
  name: string;
  detail: string;
}

export interface CourseOverview {
  length: number;
  origin: [number, number];
  stops: [number, string, string][];
  locations: [number, number][];
  /** x, z every 10 m. */
  path: number[];
  water: number[][][];
  streets: number[][];
}

/** Cross-section of the carriageway at one metre of the route. */
export interface Profile {
  name: string;
  style: string;
  lanes: number;
  speed: number;
  median: number;
  shoulder: number;
  lane: number;
  half: number;
  span?: Span;
  /** 0 outside, 1 well inside a tunnel. */
  tunnel: number;
}

export const COURSES = overview as unknown as Record<CourseKey, CourseOverview>;
export { LOOP_STOPS };

export const COURSE_NAMES: Record<CourseKey, [string, string, string]> = {
  lake: ['충주호', '호수와 산길', 'Chungju Lake'],
  river: ['탄금호', '완만한 강변길', 'Tangeum Lake'],
  spa: ['수안보', '굽이치는 산길', 'Suanbo'],
  west: ['서충주', '신도시 일주', 'West Chungju'],
};

export const courseLength = (key: CourseKey) => COURSES[key].length;

export const courseStops = (key: CourseKey): Stop[] =>
  COURSES[key].stops.map(([start, name, detail]) => ({ start, name, detail }));

export function coursePoints(key: CourseKey) {
  const { path } = COURSES[key];
  return Array.from({ length: path.length / 2 }, (_, i): [number, number] => [path[2 * i], path[2 * i + 1]]);
}

/** Lane width, shoulder and half median for each kind of street. */
const ROAD_STYLES: Record<string, [number, number, number]> = {
  school: [3.05, 0.36, 0.14],
  city: [3.1, 0.44, 0.15],
  business: [3.35, 0.55, 0.25],
  park: [3.2, 0.61, 0.15],
  avenue: [3.3, 0.58, 0.35],
  valley: [3.2, 0.71, 0.1],
  lake: [3.15, 0.8, 0.1],
  mountain: [3.05, 0.5, 0.1],
  arterial: [3.5, 1.3, 0.74],
  ramp: [3.25, 0.68, 0.1],
  village: [2.95, 0.44, 0.08],
  spring: [3, 0.42, 0.1],
  cherry: [3.1, 0.54, 0.1],
};

/** Streets with kerbs and pavements. */
export const isUrbanStyle = (style: string) =>
  ['school', 'city', 'business', 'park', 'avenue', 'spring'].includes(style);

/** Metres from the asphalt edge to the back kerb. The wide approach gives way
 * to a 15 m street parcel in front of the shops. */
export function pavementDepth(p: Profile) {
  if (p.name === '원앙길') return Math.max(2.35, 3.6 - Math.max(0, p.half - 3.7) * 0.4);
  return p.style === 'business' ? 2.8 : p.style === 'spring' ? 2.4 : 3.6;
}

function buildProfiles(route: Pack['route'], length: number) {
  const out: Profile[] = [],
    { sections } = route;
  let i = sections.length - 1;
  for (let at = 0; at < length; at++) {
    if (sections[(i + 1) % sections.length][0] === at) i = (i + 1) % sections.length;
    const [start, name, lanes, speed, style] = sections[i],
      next = sections[(i + 1) % sections.length],
      previous = sections[(i - 1 + sections.length) % sections.length],
      behind = euclideanModulo(at - start, length),
      ahead = euclideanModulo(next[0] - at, length),
      other = behind < ahead ? previous : next,
      [lane, shoulder, median] = ROAD_STYLES[style],
      [lane2, shoulder2, median2] = ROAD_STYLES[other[4]],
      // The two-lane approach to Wonang-gil is only 66 m long. A taper must
      // fit both adjoining sections or the width jumps at their midpoints.
      adjacentLength = behind < ahead ? euclideanModulo(start - previous[0], length) : euclideanModulo(sections[(i + 2) % sections.length][0] - next[0], length),
      junctionTaper = name === '원앙길' && other[1] === name && lanes !== other[2] ? 12 : 64,
      taper = Math.max(1, Math.min((behind + ahead) / 2, adjacentLength / 2, other[2] === lanes ? 21 : 31 + 10 * Math.abs(lanes - other[2]), junctionTaper)),
      blend = 0.5 * (1 - smoothstep(Math.min(behind, ahead), 0, taper)),
      span = route.spans.find(([a, b]) => at >= a && at < b);
    out.push({
      name,
      style,
      lanes,
      speed,
      median: lerp(median, median2, blend),
      shoulder: lerp(shoulder, shoulder2, blend),
      lane: lerp(lane, lane2, blend),
      half: lerp(median + lane * lanes + shoulder, median2 + lane2 * other[2] + shoulder2, blend),
      span,
      tunnel:
        span && (span[2] === 'tunnel' || span[2] === 'pass')
          ? smoothstep(Math.min(at - span[0], span[1] - at), 0, 10)
          : 0,
    });
  }
  return out;
}

/** Centre of the lane next to the median. */
export const innerLane = (p: Profile) => p.median + p.lane * 0.5;

/** Centre of the kerbside lane. */
export const outerLane = (p: Profile) => Math.max(innerLane(p), p.half - p.shoulder - p.lane * 0.5);

export function nearestLane(p: Profile, offset: number) {
  const inner = innerLane(p);
  return Math.min(inner + Math.max(0, Math.round((offset - inner) / p.lane)) * p.lane, outerLane(p));
}

/** A closed route sampled every metre. */
export class MapRoute {
  readonly length: number;
  readonly points: Vector3[];
  readonly tangents: Vector3[];
  readonly curvature: number[];
  readonly profiles: Profile[];
  /** The separate oncoming carriageway of slip roads. */
  readonly counter = new Map<number, { point: Vector3; forward: Vector3 }>();
  readonly cornerSpeed: Float32Array;
  /** The same for those who drive the other way. */
  readonly cornerBack: Float32Array;
  /** Metres ahead over which only paint parts the two directions, so that a car can pull out. */
  readonly open: Uint16Array;
  /** 1 where the centre line is broken because the road ahead can be seen. */
  readonly passing: Uint8Array;

  constructor(
    readonly key: CourseKey,
    readonly pack: Pack,
  ) {
    const { path, route } = pack,
      n = (this.length = (path.length / 3) * 5),
      nodes = Array.from({ length: n / 5 }, (_, i) => new Vector3().fromArray(path, i * 3)),
      curve = new CatmullRomCurve3(nodes, true);
    this.points = Array.from({ length: n }, (_, i) => curve.getPoint(i / n));
    this.tangents = this.points.map((_, i) =>
      this.points[(i + 2) % n]
        .clone()
        .sub(this.points[(i + n - 2) % n])
        .normalize(),
    );
    this.curvature = this.tangents.map((t, i) => {
      const a = this.tangents[(i + 3) % n],
        b = this.tangents[(i + n - 3) % n];
      return ((a.z - b.z) * t.x - (a.x - b.x) * t.z) / 6;
    });
    this.profiles = buildProfiles(route, n);
    for (const [start, offsets] of route.ramps) {
      const line: Vector3[] = [];
      for (let i = 0; i < offsets.length; i += 2) {
        const p = this.points[(start + (i / 2) * 5) % n].clone();
        p.x += offsets[i];
        p.z += offsets[i + 1];
        line.push(p);
      }
      const other = new CatmullRomCurve3(line, false),
        size = (line.length - 1) * 5;
      for (let i = 0; i <= size; i++)
        this.counter.set(start + i, {
          point: other.getPoint(i / size),
          forward: i === 0 || i === size ? this.tangents[start + i] : other.getTangent(i / size),
        });
    }
    // Comfortable speed through each bend, braking early enough to reach it.
    this.cornerSpeed = Float32Array.from(this.curvature, (c) =>
      Math.min(50, Math.sqrt(7 / Math.max(1e-4, Math.abs(c)))),
    );
    this.cornerBack = this.cornerSpeed.slice();
    for (let i = 2 * n - 1; i >= 0; i--) {
      const k = i % n,
        b = n - 1 - k;
      this.cornerSpeed[k] = Math.min(this.cornerSpeed[k], Math.sqrt(this.cornerSpeed[(k + 1) % n] ** 2 + 12));
      this.cornerBack[b] = Math.min(this.cornerBack[b], Math.sqrt(this.cornerBack[(b + n - 1) % n] ** 2 + 12));
    }
    this.open = new Uint16Array(n);
    for (let i = 2 * n - 1; i >= 0; i--) {
      const k = i % n,
        p = this.profiles[k];
      this.open[k] = p.lanes === 1 && p.style !== 'ramp' && !this.counter.has(k) ? Math.min(2000, this.open[(k + 1) % n] + 1) : 0;
    }
    this.passing = this.sightLines();
  }

  /** Stretches where a driver sees far enough ahead to overtake. */
  private sightLines() {
    const { length: n, points, profiles } = this,
      SEEN = 170,
      clear = new Uint8Array(n);
    for (let s = 0; s < n; s++) {
      const p = profiles[s];
      if (this.open[s] < SEEN || p.span || p.median > 0.13 || p.style === 'school') continue;
      const a = points[s],
        b = points[(s + SEEN) % n],
        x = b.x - a.x,
        z = b.z - a.z,
        l = Math.hypot(x, z) || 1;
      let seen = 1;
      for (let d = 10; d < SEEN && seen; d += 10) {
        const m = points[(s + d) % n],
          aside = Math.abs((m.x - a.x) * z - (m.z - a.z) * x) / l,
          crest = m.y - a.y - ((b.y - a.y) * d) / SEEN;
        if (aside > 7.5 || crest > 1.15) seen = 0;
      }
      clear[s] = seen;
    }
    // Close short interruptions and drop stretches too short to be of use.
    const tidy = (value: number, least: number) => {
      const first = clear.findIndex((v, i) => v !== clear[(i + n - 1) % n]);
      if (first < 0) return;
      for (let i = 0; i < n; ) {
        const s = (first + i) % n,
          v = clear[s];
        let run = 1;
        while (run < n && clear[(s + run) % n] === v) run++;
        if (v === value && run < least) for (let k = 0; k < run; k++) clear[(s + k) % n] = 1 - v;
        i += run;
      }
    };
    tidy(0, 24);
    tidy(1, 96);
    return clear;
  }

  index(distance: number) {
    return Math.floor(euclideanModulo(distance, this.length));
  }

  at(distance: number) {
    return this.profiles[this.index(distance)];
  }
}

export function mapLinks(key: CourseKey, stop: number) {
  const [lon, lat] = COURSES[key].locations[stop];
  return { lat, lon, ...placeLinks(lat, lon) };
}

export function placeLinks(lat: number, lon: number, name?: string) {
  const radius = 6378137,
    rad = Math.PI / 180,
    x = radius * lon * rad,
    y = radius * Math.asinh(Math.tan(lat * rad));
  return {
    naver: name
      ? 'https://map.naver.com/p/search/' + encodeURIComponent('충주 ' + name)
      : `https://map.naver.com/p?c=${x.toFixed(2)},${y.toFixed(2)},17,0,0,0,dh`,
    google: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(lat + ',' + lon),
  };
}

// ---------------------------------------------------------------- theme loops

export const LOOP = 6000;
/** Crossroads of the west theme loop. */
export const CROSSINGS = [380, 1190, 2050, 2750, 3500, 4400, 5350];

interface Track {
  points: Vector3[];
  tangents: Vector3[];
  curvature: ArrayLike<number>;
}

function buildLoop(outline: readonly [number, number][], heights: readonly [number, number][]): Track {
  const curve = new CatmullRomCurve3(
    outline.map(([x, z]) => new Vector3(x, 0, z)),
    true,
  );
  curve.arcLengthDivisions = Math.ceil((LOOP * 4) / outline.length) * outline.length;
  const along = [0],
    ys = [heights[0][1]];
  let k = 0;
  for (let i = 1; i <= LOOP; i++) {
    if (i > heights[k + 1][0]) k++;
    const [a, ya] = heights[k],
      [b, yb] = heights[k + 1],
      y = lerp(ya, yb, smoothstep(i, a, b));
    along.push(along[i - 1] + Math.sqrt(1 - (y - ys[i - 1]) ** 2));
    ys.push(y);
  }
  const scale = along[LOOP] / curve.getLength(),
    at = (i: number) => euclideanModulo(i, LOOP),
    points = along.slice(0, LOOP).map((u, i) =>
      curve
        .getPointAt(u / along[LOOP])
        .multiplyScalar(scale)
        .setY(ys[i]),
    ),
    tangents = points.map((_, i) =>
      points[at(i + 1)]
        .clone()
        .sub(points[at(i - 1)])
        .normalize(),
    );
  return {
    points,
    tangents,
    curvature: tangents.map((t, i) => {
      const a = tangents[at(i + 10)],
        b = tangents[at(i - 10)];
      return ((a.z - b.z) * t.x - (a.x - b.x) * t.z) / 20;
    }),
  };
}

const loopCache: Partial<Record<CourseKey, Track>> = {};
const loop = (key: CourseKey) => (loopCache[key] ??= buildLoop(...LOOP_SHAPES[key]));

export const loopPoints = (key: CourseKey) =>
  loop(key)
    .points.filter((_, i) => i % 10 === 0)
    .map(({ x, z }): [number, number] => [x, z]);

// ---------------------------------------------------------------- active route

/** Live bindings: every module drives, draws and counts against the selected route. */
export let courseKey: CourseKey = 'lake';
export let mapRoute: MapRoute | undefined;
export let routeLength = LOOP;
export let road: Track;
export let stops: Stop[] = courseStops('lake');

export function selectRoute(key: CourseKey, pack?: Pack) {
  if (pack) {
    if (mapRoute?.pack === pack) return;
    mapRoute = new MapRoute(key, pack);
    road = mapRoute;
    routeLength = mapRoute.length;
    stops = courseStops(key);
  } else {
    mapRoute = undefined;
    road = loop(key);
    routeLength = LOOP;
    stops = LOOP_STOPS[key];
  }
  courseKey = key;
}

export const wrap = (distance: number) => euclideanModulo(distance, routeLength);

export function stopIndex(distance: number) {
  const at = wrap(distance);
  for (let i = stops.length - 1; i > 0; i--) if (at >= stops[i].start) return i;
  return 0;
}

export function inTunnel(distance: number) {
  if (mapRoute) return mapRoute.at(distance).tunnel > 0;
  const at = wrap(distance);
  return (courseKey === 'lake' || courseKey === 'spa') && at >= 3670 && at < 4250;
}

/** Position and orientation on the centre line (or on the oncoming slip road). */
export function roadFrame(distance: number, oncoming = false) {
  const at = wrap(distance),
    i = Math.floor(at),
    j = (i + 1) % routeLength,
    a = oncoming ? mapRoute?.counter.get(i) : undefined,
    b = oncoming ? mapRoute?.counter.get(j) : undefined,
    position = (a?.point ?? road.points[i]).clone().lerp(b?.point ?? road.points[j], at - i),
    forward = (a?.forward ?? road.tangents[i])
      .clone()
      .lerp(b?.forward ?? road.tangents[j], at - i)
      .normalize();
  return { position, forward, right: new Vector3(-forward.z, 0, forward.x).normalize() };
}
