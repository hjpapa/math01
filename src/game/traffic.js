import { innerLane, outerLane } from './route.js';

export function parseDensity(i) {
  return i === 'normal' || i === 'off' ? i : 'light';
}

export const VEHICLE_MIX = [
  'taxi',
  'bus',
  'sedan',
  'hatch',
  'suv',
  'van',
  'sedan',
  'truck',
  'suv',
  'sedan',
  'van',
];

export const CAR_COLORS = [15002095, 3164780, 10002088, 3355711, 10170942, 14934490, 1987158, 9406854];

export const COURSE_SEED = {
  west: 0,
  lake: 4,
  river: 2,
  spa: 7,
};

export const LOOP_LANE = 4.44;

export const CLEARANCE = 2.45;

export function nearFade(i) {
  const e = Math.max(0, Math.min(1, (38 - Math.abs(i)) / 28));
  return e * e * (3 - 2 * e);
}

export class Traffic {
  vehicles = [];
  density;
  passing = 0;
  length;
  clock = 0;
  route;
  lastPosition = 0;
  map;
  constructor(e, t, n) {
    ((this.map = n), (this.length = e), (this.density = t));
  }
  reset() {
    ((this.route = undefined), (this.vehicles.length = 0), (this.passing = 0), (this.clock = 0));
  }
  setDensity(e) {
    this.density !== e && ((this.density = e), this.reset());
  }
  populate(e, t) {
    (this.reset(), (this.route = t));
    const n = Math.round((this.density === 'normal' ? 36 : 18) * (this.map ? this.length / 6e3 : 1)),
      r = this.length / n,
      a = COURSE_SEED[t] + Math.floor((((e % this.length) + this.length) % this.length) / 425);
    for (let o = 0; o < n; o++)
      for (const s of [1, -1]) {
        const f = o * 2 + +(s < 0),
          c = VEHICLE_MIX[(a + f + VEHICLE_MIX.length) % VEHICLE_MIX.length],
          u =
            c === 'taxi'
              ? 16038179
              : c === 'truck'
                ? 2581680
                : c === 'bus'
                  ? 40591
                  : CAR_COLORS[(f * 3 + COURSE_SEED[t]) % CAR_COLORS.length],
          l = f * 2.3,
          h = (s === 1 ? 35 : 48) + o * r + (o ? r * 0.15 * Math.sin(l) : 0);
        this.vehicles.push({
          kind: c,
          color: u,
          direction: s,
          phase: l,
          gap: h,
          distance: e + h,
          speed: this.map ? this.map.at(e + h).speed / 3.6 : 0,
          offset: s * LOOP_LANE,
          braking: false,
          passingLane: null,
          yaw: 0,
        });
      }
  }
  limitSpeed(e, t) {
    if (!this.map) return 1 / 0;
    let n = 1 / 0;
    for (const r of this.vehicles) {
      if (r.direction < 0 || r.gap < 0 || r.gap > 180) continue;
      const a = this.map.at(e + r.gap),
        o = this.map.at(e + r.gap + 52);
      if (
        outerLane(a) - innerLane(a) > CLEARANCE &&
        outerLane(o) - innerLane(o) > CLEARANCE &&
        Math.abs(t - r.offset) > CLEARANCE
      )
        continue;
      const s = r.kind === 'bus' || r.kind === 'truck' ? 13 : 10,
        f = r.gap - s;
      n = Math.min(n, Math.max(0, r.speed + Math.min(0.63 * f, Math.sqrt(Math.max(0, f) * 12))));
    }
    return n;
  }
  reverseSpeed(e, t) {
    let n = 10;
    for (const r of this.vehicles)
      r.direction < 0 ||
        r.gap >= 0 ||
        r.gap < -48 ||
        Math.abs(t - r.offset) > CLEARANCE ||
        (n = Math.min(n, Math.max(0, (-r.gap - 11) * 0.5)));
    return n;
  }
  onRoad(e, t, n, r, a) {
    const o = this.length,
      s = this.vehicles.length,
      f = e.at(t),
      c = f.median + 1.13;
    for (let u = 0; u < s; u++) {
      const l = this.vehicles[u],
        h = l.direction,
        p = e.at(l.distance),
        v = this.vehicles[(u + 2 * h + s) % s],
        g = (((h * (v.distance - l.distance)) % o) + o) % o,
        d = e.index(l.distance + h * 13),
        m = Math.sqrt(4.5 / Math.max(1e-4, Math.abs(e.curvature[d]))),
        w = Math.min(m, (p.speed / 3.6) * (1.07 + 0.09 * Math.sin(l.phase + 0.066 * this.clock)));
      let P = Math.min(w, Math.max(0, (g - 12) * 0.65));
      const b = l.distance - t,
        x = b - o * Math.round(b / o),
        y = nearFade(x),
        X = outerLane(p),
        k = innerLane(p);
      let S = X;
      if (h > 0 && Math.abs(x) < 70) {
        const N = X - k > CLEARANCE && outerLane(f) - innerLane(f) > CLEARANCE;
        (x < 0 &&
          (!N || Math.abs(X - n) < CLEARANCE) &&
          (N && n - k > CLEARANCE ? (S = X + (k - X) * y) : (P = Math.min(P, Math.max(0, (-x - 12) * 0.77)))),
          N && Math.abs(x) < 35
            ? (l.passingLane === null && (l.passingLane = x < 0 && n - k > CLEARANCE ? 1 : 0),
              (S = l.passingLane ? X + (k - X) * y : X),
              !a &&
                Math.abs(x) < 12 &&
                (l.passingLane
                  ? (n = Math.max(n, Math.min(f.half - 1.14, S + CLEARANCE)))
                  : (n = Math.min(n, Math.max(c, S - CLEARANCE)))))
            : (l.passingLane = null));
      }
      const T = l.speed;
      l.speed = Math.max(T - r * 6, Math.min(P, T + r * 2.1));
      let H = Math.min(l.speed * r, Math.max(0, g - 11));
      (h > 0 && x < 0 && Math.abs(S - n) < CLEARANCE && (H = Math.min(H, Math.max(0, -x - 10))),
        (l.distance += h * H),
        (l.braking = l.speed < T - r * 1.5 || l.speed < 0.35),
        (l.gap = x + h * H));
      const z = S - l.offset * h;
      ((l.yaw = H ? Math.atan(Math.max(-0.14, Math.min(0.14, z / H))) : 0),
        (l.offset = h * S),
        Math.abs(l.gap) < 40 &&
          (this.passing = Math.max(this.passing, 52 / (52 + l.gap ** 2 + (l.offset - n) ** 2))));
    }
    return n;
  }
  advance(e, t, n, r, a = false) {
    if (this.density === 'off') return t;
    const o = this.route !== n || Math.abs(e - this.lastPosition) > 30;
    if (o) this.populate(e, n);
    else if (r === 0 && e === this.lastPosition) return t;
    if (((this.lastPosition = e), (this.clock += r), (this.passing = 0), this.map))
      return this.onRoad(this.map, e, t, r, a);
    const s = n === 'west' ? 13.4 : 17.2,
      f = this.length;
    for (const c of this.vehicles) {
      const u = this.clock * 0.16 + c.phase,
        l = (s + 2.1 * Math.sin(u)) * r;
      c.distance += c.direction * l;
      const h = c.distance - e;
      if (((c.gap = h - f * Math.round(h / f)), (c.braking = Math.cos(u) < -0.95), Math.abs(c.gap) >= 38)) {
        ((c.passingLane = null), (c.yaw = 0), (c.offset = c.direction * LOOP_LANE));
        continue;
      }
      const p = nearFade(c.gap),
        v = t * c.direction;
      if (c.passingLane === null || a) {
        const w =
          v > LOOP_LANE - CLEARANCE &&
          (a ||
            !this.vehicles.some(
              (P) => P.direction !== c.direction && P.passingLane !== null && P.passingLane < LOOP_LANE,
            ));
        c.passingLane = w ? Math.min(1.54, v - CLEARANCE) : LOOP_LANE;
      }
      const g = LOOP_LANE + (c.passingLane - LOOP_LANE) * p,
        d = g - c.offset * c.direction;
      if (
        ((c.yaw = l && !o ? Math.atan(Math.max(-0.18, Math.min(0.18, d / l))) : 0),
        (c.offset = g * c.direction),
        !a && c.passingLane < LOOP_LANE)
      ) {
        const w = -4.48 + (4.48 + c.passingLane + CLEARANCE) * p;
        t = c.direction * Math.max(v, w);
      } else if (!a) {
        const w = 4.48 - (4.48 - LOOP_LANE + CLEARANCE) * p;
        t = c.direction * Math.min(v, w);
      }
      const m = c.offset - t;
      this.passing = Math.max(this.passing, 52 / (52 + c.gap ** 2 + m ** 2));
    }
    return t;
  }
}
