import { Flow, type Me } from './flow';
import type { CourseKey, MapRoute } from './route';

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
  /** Metres ahead of the player (negative behind), now and one step ago. */
  gap: number;
  was: number;
  distance: number;
  speed: number;
  offset: number;
  braking: boolean;
  passingLane: number | null;
  yaw: number;
  /** Length and width in metres. */
  long: number;
  wide: number;
  /** Lane counted from the centre of the road, and share of the speed limit it likes to drive. */
  lane: number;
  pace: number;
  /** Sideways speed in m/s, to the right of its own heading. */
  drift: number;
  /** Indicator: −1 left, 1 right. */
  signal: number;
  /** Seconds left of flashing headlights, of making room, and until the next decision. */
  flash: number;
  yields: number;
  rest: number;
  /** Seconds it bears someone pressing from behind. */
  patience: number;
  /** Driving round a standing car. */
  around: boolean;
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
  /** Everybody's behaviour on the surveyed roads; the theme loops have their own below. */
  readonly flow?: Flow;
  private clock = 0;
  private course?: CourseKey;
  private last = 0;

  constructor(
    private length: number,
    public density: Density,
    map?: MapRoute,
    playerSize?: { long: number; wide: number },
  ) {
    if (map) this.flow = new Flow(map, this.vehicles, playerSize);
  }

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
    const { length } = this,
      count = this.density === 'normal' ? 36 : 18,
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
          kind, color, direction, phase, gap, was: gap,
          distance: distance + gap,
          speed: 0,
          offset: direction * LOOP_LANE,
          braking: false, passingLane: null, yaw: 0,
          long: 4.6, wide: 1.86, lane: 0, pace: 1, drift: 0, signal: 0, flash: 0, yields: 0, rest: 0, patience: 0, around: false,
        });
      }
  }

  /** Traffic on the surveyed roads. Returns the force of a bump against the player in m/s. */
  onRoad(me: Me, course: CourseKey, dt: number) {
    const { flow } = this;
    if (!flow) return 0;
    if (this.course !== course || Math.abs(me.distance - this.last) > 30) {
      flow.populate(me.distance, this.density, course);
      this.course = course;
    }
    const hit = dt > 0 ? flow.step(me, dt, this.density) : 0;
    this.last = me.distance;
    this.passing = 0;
    for (const v of this.vehicles)
      if (Math.abs(v.gap) < 40) this.passing = Math.max(this.passing, 52 / (52 + v.gap ** 2 + (v.offset - me.offset) ** 2));
    return hit;
  }

  /** Theme loops: advance by dt; returns where the player ends up between the lanes. */
  advance(distance: number, offset: number, course: CourseKey, dt: number, parked = false) {
    if (this.density === 'off') return offset;
    const jumped = this.course !== course || Math.abs(distance - this.last) > 30;
    if (jumped) this.populate(distance, course);
    else if (dt === 0 && distance === this.last) return offset;
    this.last = distance;
    this.clock += dt;
    this.passing = 0;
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
