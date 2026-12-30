import { innerLane, outerLane, type CourseKey, type MapRoute } from './route';

export type Density = 'off' | 'light' | 'normal';
export type TrafficKind = 'taxi' | 'bus' | 'sedan' | 'hatch' | 'suv' | 'van' | 'truck' | 'porter';

export const parseDensity = (value: unknown): Density => (value === 'normal' || value === 'off' ? value : 'light');

const MIX: TrafficKind[] = ['taxi', 'porter', 'sedan', 'hatch', 'suv', 'bus', 'sedan', 'truck', 'suv', 'van', 'sedan', 'porter', 'suv'],
  COLORS = [0xe4eaef, 0x24272b, 0x989ea8, 0xecebe5, 0x3a3e45, 0x1c2a44, 0xf0f1ef, 0x15171a, 0x8b2230, 0x6e7376, 0x1e5256],
  PORTER = [0x1f4f9a, 0xeceeee, 0x234f86],
  SEED: Record<CourseKey, number> = { west: 0, lake: 4, river: 2, spa: 7 };

/** Lane of the theme loops, and the least sideways gap between two vehicles. */
const LOOP_LANE = 4.44,
  CLEARANCE = 2.45;

export interface Vehicle {
  kind: TrafficKind;
  color: number;
  /** 1 travels with the player, −1 against. */
  direction: 1 | -1;
  phase: number;
  /** Metres ahead of the player (negative behind). */
  gap: number;
  distance: number;
  speed: number;
  offset: number;
  braking: boolean;
  passingLane: number | null;
  yaw: number;
}

/** 1 beside the player, fading to 0 forty metres away. */
function nearFade(gap: number) {
  const t = Math.max(0, Math.min(1, (38 - Math.abs(gap)) / 28));
  return t * t * (3 - 2 * t);
}

export class Traffic {
  vehicles: Vehicle[] = [];
  /** How close the nearest vehicle is, for its rushing sound. */
  passing = 0;
  private clock = 0;
  private course?: CourseKey;
  private last = 0;

  constructor(
    private length: number,
    public density: Density,
    private map?: MapRoute,
  ) {}

  reset() {
    this.course = undefined;
    this.vehicles.length = 0;
    this.passing = 0;
    this.clock = 0;
  }

  setDensity(density: Density) {
    if (this.density === density) return;
    this.density = density;
    this.reset();
  }

  private populate(distance: number, course: CourseKey) {
    this.reset();
    this.course = course;
    const { length, map } = this,
      count = Math.round((this.density === 'normal' ? 36 : 18) * (map ? length / 6000 : 1)),
      room = length / count,
      seed = SEED[course] + Math.floor((((distance % length) + length) % length) / 425);
    for (let i = 0; i < count; i++)
      for (const direction of [1, -1] as const) {
        const n = i * 2 + +(direction < 0),
          kind = MIX[(seed + n * 5) % MIX.length],
          phase = n * 2.3,
          gap = (direction === 1 ? 35 : 48) + i * room + (i ? room * 0.15 * Math.sin(phase) : 0),
          color =
            kind === 'taxi' ? 0xdd7a1e
            : kind === 'truck' ? 0x2764b0
            : kind === 'bus' ? 0x16866b
            : kind === 'porter' ? PORTER[n % 3]
            : COLORS[(n * 3 + SEED[course]) % COLORS.length];
        this.vehicles.push({
          kind, color, direction, phase, gap,
          distance: distance + gap,
          speed: map ? map.at(distance + gap).speed / 3.6 : 0,
          offset: direction * LOOP_LANE,
          braking: false, passingLane: null, yaw: 0,
        });
      }
  }

  /** Fastest speed that keeps a safe gap to whoever is in front. */
  limitSpeed(distance: number, offset: number) {
    const { map } = this;
    if (!map) return Infinity;
    let limit = Infinity;
    for (const v of this.vehicles) {
      if (v.direction < 0 || v.gap < 0 || v.gap > 180) continue;
      const here = map.at(distance + v.gap),
        soon = map.at(distance + v.gap + 52),
        roomy = outerLane(here) - innerLane(here) > CLEARANCE && outerLane(soon) - innerLane(soon) > CLEARANCE;
      if (roomy && Math.abs(offset - v.offset) > CLEARANCE) continue;
      const space = v.gap - (v.kind === 'bus' || v.kind === 'truck' ? 13 : 10);
      limit = Math.min(limit, Math.max(0, v.speed + Math.min(0.63 * space, Math.sqrt(Math.max(0, space) * 12))));
    }
    return limit;
  }

  reverseSpeed(offset: number) {
    let limit = 10;
    for (const v of this.vehicles)
      if (v.direction > 0 && v.gap < 0 && v.gap >= -48 && Math.abs(offset - v.offset) <= CLEARANCE)
        limit = Math.min(limit, Math.max(0, (-v.gap - 11) * 0.5));
    return limit;
  }

  /** Move everyone along the surveyed route; returns the player's offset, nudged clear of neighbours. */
  private onRoad(map: MapRoute, distance: number, offset: number, dt: number, parked: boolean) {
    const { length, vehicles } = this,
      count = vehicles.length,
      own = map.at(distance),
      left = own.median + 1.13;
    for (let i = 0; i < count; i++) {
      const v = vehicles[i],
        d = v.direction,
        p = map.at(v.distance),
        ahead = vehicles[(i + 2 * d + count) % count],
        space = (((d * (ahead.distance - v.distance)) % length) + length) % length,
        bend = map.index(v.distance + d * 13),
        corner = Math.sqrt(4.5 / Math.max(1e-4, Math.abs(map.curvature[bend]))),
        wish = Math.min(corner, (p.speed / 3.6) * (1.07 + 0.09 * Math.sin(v.phase + 0.066 * this.clock)));
      let speed = Math.min(wish, Math.max(0, (space - 12) * 0.65));
      const raw = v.distance - distance,
        gap = raw - length * Math.round(raw / length),
        near = nearFade(gap),
        outer = outerLane(p),
        inner = innerLane(p);
      let lane = outer;
      if (d > 0 && Math.abs(gap) < 70) {
        const roomy = outer - inner > CLEARANCE && outerLane(own) - innerLane(own) > CLEARANCE;
        if (gap < 0 && (!roomy || Math.abs(outer - offset) < CLEARANCE)) {
          if (roomy && offset - inner > CLEARANCE) lane = outer + (inner - outer) * near;
          else speed = Math.min(speed, Math.max(0, (-gap - 12) * 0.77));
        }
        if (roomy && Math.abs(gap) < 35) {
          v.passingLane ??= gap < 0 && offset - inner > CLEARANCE ? 1 : 0;
          lane = v.passingLane ? outer + (inner - outer) * near : outer;
          if (!parked && Math.abs(gap) < 12)
            offset = v.passingLane
              ? Math.max(offset, Math.min(own.half - 1.14, lane + CLEARANCE))
              : Math.min(offset, Math.max(left, lane - CLEARANCE));
        } else v.passingLane = null;
      }
      const before = v.speed;
      v.speed = Math.max(before - dt * 6, Math.min(speed, before + dt * 2.1));
      let step = Math.min(v.speed * dt, Math.max(0, space - 11));
      if (d > 0 && gap < 0 && Math.abs(lane - offset) < CLEARANCE) step = Math.min(step, Math.max(0, -gap - 10));
      v.distance += d * step;
      v.braking = v.speed < before - dt * 1.5 || v.speed < 0.35;
      v.gap = gap + d * step;
      const slide = lane - v.offset * d;
      v.yaw = step ? Math.atan(Math.max(-0.14, Math.min(0.14, slide / step))) : 0;
      v.offset = d * lane;
      if (Math.abs(v.gap) < 40) this.passing = Math.max(this.passing, 52 / (52 + v.gap ** 2 + (v.offset - offset) ** 2));
    }
    return offset;
  }

  /** Advance by dt; returns where the player ends up between the lanes. */
  advance(distance: number, offset: number, course: CourseKey, dt: number, parked = false) {
    if (this.density === 'off') return offset;
    const jumped = this.course !== course || Math.abs(distance - this.last) > 30;
    if (jumped) this.populate(distance, course);
    else if (dt === 0 && distance === this.last) return offset;
    this.last = distance;
    this.clock += dt;
    this.passing = 0;
    if (this.map) return this.onRoad(this.map, distance, offset, dt, parked);

    const cruise = course === 'west' ? 13.4 : 17.2,
      { length } = this;
    for (const v of this.vehicles) {
      const wave = this.clock * 0.16 + v.phase,
        step = (cruise + 2.1 * Math.sin(wave)) * dt;
      v.distance += v.direction * step;
      const raw = v.distance - distance;
      v.gap = raw - length * Math.round(raw / length);
      v.braking = Math.cos(wave) < -0.95;
      if (Math.abs(v.gap) >= 38) {
        v.passingLane = null;
        v.yaw = 0;
        v.offset = v.direction * LOOP_LANE;
        continue;
      }
      const near = nearFade(v.gap),
        side = offset * v.direction;
      if (v.passingLane === null || parked) {
        const move =
          side > LOOP_LANE - CLEARANCE &&
          (parked || !this.vehicles.some((o) => o.direction !== v.direction && o.passingLane !== null && o.passingLane < LOOP_LANE));
        v.passingLane = move ? Math.min(1.54, side - CLEARANCE) : LOOP_LANE;
      }
      const lane = LOOP_LANE + (v.passingLane - LOOP_LANE) * near,
        slide = lane - v.offset * v.direction;
      v.yaw = step && !jumped ? Math.atan(Math.max(-0.18, Math.min(0.18, slide / step))) : 0;
      v.offset = lane * v.direction;
      if (!parked) {
        if (v.passingLane < LOOP_LANE) offset = v.direction * Math.max(side, -4.48 + (4.48 + v.passingLane + CLEARANCE) * near);
        else offset = v.direction * Math.min(side, 4.48 - (4.48 - LOOP_LANE + CLEARANCE) * near);
      }
      this.passing = Math.max(this.passing, 52 / (52 + v.gap ** 2 + (v.offset - offset) ** 2));
    }
    return offset;
  }
}
