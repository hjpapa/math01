import { innerLane, nearestLane, outerLane, type CourseKey, type MapRoute, type Profile } from './route';
import type { Density, TrafficKind, Vehicle } from './traffic';

/** Length and width in metres. */
export const BODY: Record<TrafficKind, [number, number]> = {
  taxi: [4.6, 1.86],
  sedan: [4.6, 1.86],
  hatch: [4.6, 1.86],
  suv: [4.6, 1.86],
  van: [4.95, 1.88],
  porter: [5.1, 1.74],
  bus: [9.2, 2.36],
  truck: [6.6, 2.1],
};
export const OWN = { long: 4.6, wide: 1.86 };

/** Share of the speed limit each kind likes to drive, and how much that varies. */
const PACE: Record<TrafficKind, [number, number]> = {
  taxi: [0.98, 0.14],
  sedan: [0.9, 0.17],
  hatch: [0.89, 0.16],
  suv: [0.92, 0.16],
  van: [0.87, 0.1],
  porter: [0.8, 0.1],
  bus: [0.82, 0.08],
  truck: [0.74, 0.1],
};
const MIX: TrafficKind[] = ['porter', 'sedan', 'suv', 'truck', 'hatch', 'taxi', 'bus', 'suv', 'sedan', 'van', 'porter', 'sedan', 'suv', 'truck', 'sedan', 'hatch'],
  COLORS = [0xe4eaef, 0x24272b, 0x989ea8, 0xecebe5, 0x3a3e45, 0x1c2a44, 0xf0f1ef, 0x15171a, 0x8b2230, 0x6e7376, 0x1e5256],
  PORTER = [0x1f4f9a, 0xeceeee, 0x234f86],
  SEED: Record<CourseKey, number> = { west: 11, lake: 4, river: 27, spa: 7 };

/** How far around the car the traffic lives; beyond, it is taken off one end and put on the other. */
const AHEAD = 860,
  BEHIND = 330;

/** The player as the others see it. */
export interface Me {
  distance: number;
  offset: number;
  speed: number;
  yaw: number;
  /** Driven by the automatic pilot. */
  auto: boolean;
}

/** A noise somebody made: a horn, a bump or a scrape. */
export interface Noise {
  kind: 'horn' | 'bump' | 'scrape';
  loud: number;
  /** Approaching speed, for the pitch, and seconds until it goes by. */
  speed: number;
  time: number;
  heavy: boolean;
}

/** What the driver should know about overtaking right now. */
export interface Advice {
  state: 'none' | 'clear' | 'oncoming' | 'closed';
  metres: number;
  urgent: boolean;
}

export interface Guidance {
  /** Where the car settles when nobody holds the wheel. */
  lane: number;
  /** How briskly it gets there. */
  haste: number;
  /** Steering of the last moment, −1 … 1. */
  dodge?: number;
  /** Furthest left and right the body can be. */
  left: number;
  right: number;
  signal: number;
}

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v)),
  step01 = (v: number, lo: number, hi: number) => {
    const t = clamp((v - lo) / (hi - lo), 0, 1);
    return t * t * (3 - 2 * t);
  };

/** Acceleration, braking and headway of an unhurried driver. */
const PULL = 1.75,
  BRAKE = 2.6,
  HEADWAY = 1.15,
  STAND = 2.2;

/** Slow-down that keeps the distance to something ahead. */
function hold(speed: number, room: number, closing: number) {
  const want = STAND + Math.max(0, speed * HEADWAY + (speed * closing) / (2 * Math.sqrt(PULL * BRAKE)));
  return PULL * (want / Math.max(0.35, room)) ** 2;
}

/**
 * Traffic on the surveyed roads. Everyone keeps a distance, changes lanes, and makes room for the
 * player, who is free to pull out and overtake.
 */
export class Flow {
  /** The player is out beyond the centre line to overtake. */
  out = false;
  /** Vehicles overtaken so far. */
  passed = 0;
  /** 0 … 1: how close the last moments were. */
  thrill = 0;
  noises: Noise[] = [];
  advice: Advice = { state: 'none', metres: 0, urgent: false };
  private clock = 0;
  private seed = 1;
  /** Seconds since a bump during which the driver hangs back. */
  private sore = 0;
  /** Furthest left and right the player can be. */
  private left = 0;
  private right = 0;

  constructor(
    private map: MapRoute,
    private vehicles: Vehicle[],
    private own = OWN,
  ) {}

  private random() {
    let t = (this.seed = (this.seed + 0x6d2b79f5) | 0);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  // ------------------------------------------------------------ who drives where

  private spacing = (density: Density) => (density === 'normal' ? 52 + 190 * this.random() ** 1.3 : 105 + 300 * this.random() ** 1.2);

  private dress(v: Vehicle) {
    const kind = MIX[Math.floor(this.random() * MIX.length)],
      n = Math.floor(this.random() * 97),
      [base, spread] = PACE[kind];
    v.kind = kind;
    [v.long, v.wide] = BODY[kind];
    v.color =
      kind === 'taxi' ? 0xdd7a1e
      : kind === 'truck' ? 0x2764b0
      : kind === 'bus' ? 0x16866b
      : kind === 'porter' ? PORTER[n % 3]
      : COLORS[n % COLORS.length];
    v.pace = base + spread * this.random();
    v.phase = this.random() * 40;
    v.patience = 2.4 + this.random() * 3;
    v.yields = v.flash = v.rest = v.signal = v.drift = v.yaw = 0;
    v.braking = false;
    v.around = false;
  }

  private place(v: Vehicle, distance: number, gap: number) {
    const p = this.map.at(distance + gap);
    v.gap = v.was = gap;
    v.distance = distance + gap;
    v.lane = p.lanes - 1;
    v.offset = v.direction * outerLane(p);
    v.speed = (p.speed / 3.6) * v.pace;
  }

  populate(distance: number, density: Density, course: CourseKey) {
    const { vehicles, map } = this;
    vehicles.length = 0;
    this.seed = SEED[course] * 7919 + map.index(distance);
    this.out = false;
    this.thrill = this.sore = 0;
    this.noises.length = 0;
    if (density === 'off') return;
    for (const direction of [1, -1] as const) {
      const add = (gap: number) => {
        const v = { direction, passingLane: null } as unknown as Vehicle;
        this.dress(v);
        this.place(v, distance, gap);
        vehicles.push(v);
      };
      for (let gap = direction > 0 ? 58 + 50 * this.random() : 70 + 90 * this.random(); gap < AHEAD; gap += this.spacing(density)) add(gap);
      for (let gap = -60 - 90 * this.random(); gap > -BEHIND + 30; gap -= this.spacing(density)) add(gap);
    }
  }

  /** Whoever falls out of sight comes back at the other end. */
  private recycle(me: Me, density: Density) {
    for (const v of this.vehicles) {
      if (v.gap < -BEHIND) {
        let last = AHEAD - 110;
        for (const o of this.vehicles) if (o !== v && o.direction === v.direction) last = Math.max(last, o.gap);
        this.dress(v);
        this.place(v, me.distance, last + this.spacing(density));
      } else if (v.gap > AHEAD + 700 && v.direction > 0) {
        // Everybody has driven off ahead of a parked car: let someone come up from behind.
        if (this.vehicles.some((o) => o !== v && o.direction > 0 && o.gap < -BEHIND + 90)) continue;
        this.dress(v);
        this.place(v, me.distance, -BEHIND + 12);
      }
    }
  }

  // ------------------------------------------------------------ the others

  private centre(p: Profile, lane: number) {
    return lane >= p.lanes - 1 ? outerLane(p) : innerLane(p) + Math.max(0, lane) * p.lane;
  }

  /** Whether a lane has room for a vehicle beside its present place. */
  private free(v: Vehicle, lane: number, me: Me, margin = 5) {
    const d = v.direction,
      at = this.centre(this.map.at(v.distance), lane),
      clash = (ahead: number, side: number, speed: number, long: number, wide: number) => {
        if (Math.abs(side - at) > (wide + v.wide) / 2 + 0.3) return false;
        const reach = (long + v.long) / 2 + margin;
        return ahead > -reach - Math.max(0, speed - v.speed) * 3 && ahead < reach + Math.max(0, v.speed - speed) * 3;
      };
    for (const o of this.vehicles)
      if (o !== v && o.direction === d && clash((o.distance - v.distance) * d, o.lane === lane ? at : o.offset * d, o.speed, o.long, o.wide)) return false;
    return !(d > 0 && clash(me.distance - v.distance, me.offset, me.speed, this.own.long, this.own.wide));
  }

  private move(v: Vehicle, me: Me, dt: number, dread: number) {
    const { map } = this,
      d = v.direction,
      p = map.at(v.distance),
      side = v.offset * d,
      mine = me.offset * d,
      /** Metres from here to the player along this vehicle's own way. */
      front = -d * v.gap,
      reach = (this.own.long + v.long) / 2,
      girth = (this.own.wide + v.wide) / 2,
      edge = p.half - v.wide / 2 - 0.14,
      closing = v.speed - d * me.speed,
      bend = (d > 0 ? map.cornerSpeed : map.cornerBack)[map.index(v.distance + d * (6 + v.speed * 0.8))] * 0.82,
      limit = p.speed / 3.6;

    v.flash = Math.max(0, v.flash - dt);
    v.rest = Math.max(0, v.rest - dt);
    v.yields = Math.max(0, v.yields - dt);

    let wish = limit * v.pace * (1 + 0.05 * Math.sin(v.phase + 0.07 * this.clock)),
      hurry = 1.2,
      shy = 0,
      signal = 0;
    if (me.auto && d > 0 && v.gap > 0) wish = Math.max(wish, limit * 1.1);

    // Lanes: slower traffic keeps right, whoever is held up pulls out to the left.
    let lanes = p.lanes;
    for (let k = 35; k <= 105; k += 35) lanes = Math.min(lanes, map.at(v.distance + d * k).lanes);
    const home = lanes - 1;
    let room = Infinity,
      /** Speed of whoever is right in front. */
      pacer = 0,
      slow = 0,
      slower = Infinity,
      /** Distance to the next car in the queue. */
      queue = Infinity;
    for (const o of this.vehicles) {
      if (o === v || o.direction !== d) continue;
      const ahead = (o.distance - v.distance) * d - (o.long + v.long) / 2;
      if (ahead < -1 || ahead > 130) continue;
      const beside = Math.abs(o.offset - v.offset) < (o.wide + v.wide) / 2 + 0.25,
        same = Math.min(o.lane, home) === Math.min(v.lane, home);
      if (!beside && !same) continue;
      queue = Math.min(queue, ahead);
      if (beside && ahead < room) {
        room = ahead;
        pacer = o.speed;
      }
      if (ahead < 45) slower = Math.min(slower, o.speed);
      slow = Math.max(slow, hold(v.speed, ahead, v.speed - o.speed));
    }
    const heading = me.offset + me.speed * Math.sin(me.yaw) * 0.9,
      inWay = Math.min(Math.abs(mine - side), Math.abs(heading * d - side)) < girth + 0.18,
      /** Held up by the player, who may just be admiring the view. */
      behindMe = d > 0 && front > 0 && inWay && front - reach < 45;
    if (behindMe) slower = Math.min(slower, me.speed);
    if (v.lane > home) {
      if (this.free(v, home, me, 2) || p.lanes <= home + 1) v.lane = home;
      else wish *= 0.8;
    } else if (v.rest <= 0 && lanes > 1 && (v.speed > 4 || (behindMe && me.speed < 2.2))) {
      const pressed = d > 0 && front < 0 && -front - reach < 24 && Math.abs(mine - side) < girth && me.speed > v.speed + 0.6;
      if (v.lane > 0 && slower < Math.min(wish, bend) - 1.4 && !pressed && this.free(v, v.lane - 1, me)) {
        v.lane--;
        v.rest = 3.4;
      } else if (v.lane < home && this.free(v, v.lane + 1, me, pressed || behindMe ? 3 : 26)) {
        v.lane++;
        v.rest = 3.4;
      }
    }

    const base = this.centre(p, v.lane);
    let aim = base;

    // The player in front: keep a distance, or drive round a car that stands.
    if (d > 0) {
      const ahead = front - reach;
      if (front > 0 && inWay && !(ahead < 0 && Math.abs(mine - side) >= girth)) {
        // Room to steer out is left behind a car that stands.
        slow = Math.max(slow, hold(v.speed, me.speed < 2.2 ? ahead - 4.6 : ahead, closing));
        if (Math.abs(mine - side) < girth && ahead < room) {
          room = ahead;
          pacer = Math.max(0, me.speed);
        }
      }
      const still = me.speed < 2.2 && front > -reach - 3 && ahead < 26;
      if (still && p.lanes === 1 && queue > ahead && (v.around || this.clearRound(me, v)) && mine - girth - 0.5 < base) {
        v.around = true;
        aim = Math.max(mine - girth - 0.55, -innerLane(p));
        // Creep out far enough before drawing level.
        if (Math.abs(side - aim) < 0.7) slow = 0;
        else if (ahead > 1.2) slow = Math.min(slow, v.speed > 2.4 ? slow : 0);
        wish = Math.min(wish, 6.5);
        signal = -1;
      } else if (v.around && Math.abs(side - base) < 0.5) v.around = false;
      else if (v.around && front > -reach && me.speed >= 2.2) wish = Math.min(wish, me.speed * 0.6);

      // Someone presses from behind or draws level: move over and let them by.
      const behind = -front - reach,
        tail = v.gap > 0 && behind < 15 && Math.abs(mine - base) < girth && me.speed > v.speed - 1.2 && me.speed > 5 && !me.auto;
      if (p.lanes === 1) {
        if (tail) {
          v.patience -= dt;
          if (v.patience < 0) {
            v.yields = 5;
            v.patience = 4;
          }
        } else v.patience = Math.min(5, v.patience + dt * 0.4);
        // Some see a fast car in the mirror and move over early.
        if (v.gap > 0 && v.phase % 1 < 0.24 && !me.auto && Math.abs(mine - base) < girth && me.speed - v.speed > 3.5 && behind < (me.speed - v.speed) * 3.4)
          v.yields = Math.max(v.yields, 3.4);
        const level = v.gap > -reach - 3 && v.gap < reach + 16 && mine < base - 0.8 && me.speed > v.speed - 2;
        if (level) {
          shy = 0.5 + 0.5 * dread;
          wish *= 0.93 - 0.3 * dread;
          hurry = 1.2 + 1.3 * dread;
        }
        if (v.yields > 0) {
          shy = 1;
          wish *= 0.78;
          // Hazard lights for a moment after a bump, then the indicator.
          signal = v.yields > 5.1 ? 2 : 1;
          hurry = 1.5;
        }
      } else if (v.yields > 0) wish *= 1.3;
    } else if (front > -reach) {
      // Head-on: flash, sound the horn, hug the edge and brake.
      const ahead = front - reach,
        time = Math.max(0, ahead) / Math.max(4, closing),
        near = mine - side,
        blocked = me.offset - v.offset < girth + 0.35 || heading - v.offset < girth + 0.35;
      if (blocked && time < 5) {
        if (time < 4.4 && v.rest <= 0) {
          v.flash = 1.5;
          v.rest = 3.6;
          this.noises.push({ kind: 'horn', loud: 0.35 + 0.65 * step01(200 - ahead, 0, 170), speed: closing, time, heavy: v.kind === 'bus' || v.kind === 'truck' });
        }
        slow = Math.max(slow, hold(v.speed, Math.max(1, ahead - 2), closing * 0.75));
        shy = 1;
        hurry = 2.7;
      } else if (time < 5 && -near < girth + 1.5) {
        shy = clamp((girth + 1.5 + near) / 1.3, 0, 1);
        hurry = 1.8;
      }
    }

    // Let someone finish who is out on our side to get round a standing car.
    if (d < 0 && p.lanes === 1)
      for (const o of this.vehicles) {
        const ahead = v.gap - o.gap - (o.long + v.long) / 2;
        if (!o.around || o.offset > 0.9 || ahead < -2 || ahead > 150) continue;
        slow = Math.max(slow, hold(v.speed, Math.max(1, ahead - 4), v.speed + o.speed));
        shy = 1;
        hurry = 2.7;
      }

    // Speed.
    const top = Math.max(1, Math.min(wish, bend)),
      ease = PULL * (1 - (v.speed / top) ** 4),
      before = v.speed;
    v.speed = Math.max(0, v.speed + clamp(ease - slow, v.speed > top && slow < 0.4 ? -2.4 : -7.2, PULL) * dt);
    let way = v.speed * dt;
    if (room - way < 0.7) {
      v.speed = Math.min(v.speed, pacer);
      way = room < 0.15 ? 0 : v.speed * dt;
    }
    v.braking = v.speed < before - 0.9 * dt || v.speed < 0.35;

    // Sideways.
    if (shy) aim = Math.max(aim, base + (edge - base) * shy);
    if (Math.abs(front) < reach + 1.2) {
      // Never into the player's side.
      if (mine <= side) aim = Math.max(aim, Math.min(edge, mine + girth + 0.3));
      else aim = Math.min(aim, Math.max(v.around ? -innerLane(p) : p.median + v.wide / 2 + 0.12, mine - girth - 0.3));
    }
    const want = clamp((aim - side) * (hurry > 2 ? 2.6 : 1.5), -hurry, hurry);
    v.drift += (want - v.drift) * (1 - Math.exp(-dt * (hurry > 2 ? 7 : 3.6)));
    const nimble = v.speed < 5 ? 0.5 : 0.2;
    v.drift = clamp(v.drift, -nimble * v.speed, nimble * v.speed);
    v.offset = d * clamp(side + v.drift * dt, v.around ? -innerLane(p) - 0.4 : p.median * 0.5 + v.wide / 2 - 0.25, Math.max(edge, base));
    v.yaw = Math.atan(v.drift / Math.max(3, v.speed));
    if (!signal && p.lanes > 1 && Math.abs(base - side) > 0.55 && v.rest > 0) signal = Math.sign(base - side);
    v.signal = signal;

    v.distance += d * way;
  }

  /** Room in the other lane to go round a standing car. */
  private clearRound(me: Me, v: Vehicle) {
    if (this.map.at(me.distance).lanes === 1 && !this.map.open[this.map.index(me.distance)]) return false;
    return !this.vehicles.some(
      (o) => o !== v && ((o.direction < 0 && o.gap > v.gap - 12 && o.gap < 175 && this.map.at(me.distance).lanes === 1) || (o.direction > 0 && o.around)),
    );
  }

  // ------------------------------------------------------------ contact

  /** Keep bodies apart. Returns the force of a bump in m/s. */
  private touch(v: Vehicle, me: Me, p: Profile, dt: number) {
    const gap = v.distance - me.distance,
      reach = (this.own.long + v.long) / 2,
      girth = (this.own.wide + v.wide) / 2 + 0.04,
      aside = me.offset - v.offset;
    if (Math.abs(gap) >= reach || Math.abs(aside) >= girth) return 0;
    const d = v.direction,
      heavy = v.kind === 'bus' || v.kind === 'truck',
      deep = girth - Math.abs(aside);
    if (Math.abs(v.was) >= reach - 0.12 && deep > 0.12) {
      // End to end.
      const closing = (me.speed - d * v.speed) * Math.sign(gap);
      if (gap > 0) me.distance -= reach - gap;
      else v.distance -= reach + gap;
      if (closing <= 0) return 0;
      if (gap > 0) {
        if (d > 0) {
          me.speed = v.speed - closing * 0.3 - 0.4;
          v.speed += closing * (heavy ? 0.12 : 0.3);
          v.yields = 6.5;
        } else {
          me.speed = -Math.min(1.5, closing * 0.1);
          v.speed = 0;
        }
        this.sore = 3.2;
        if (closing > 0.8) this.noises.push({ kind: 'bump', loud: clamp(closing / 9, 0.15, 1), speed: closing, time: 0, heavy });
        if (closing > 1.5 && v.rest <= 0) {
          v.rest = 4;
          this.noises.push({ kind: 'horn', loud: 0.6, speed: 0, time: 0, heavy });
        }
        return closing;
      }
      v.speed = Math.max(0, d * me.speed);
      return 0;
    }
    // Side by side: both give way, the player a little more.
    const push = Math.sign(aside) || -1,
      before = me.offset,
      lo = this.map.open[this.map.index(me.distance)] ? -(p.half - 1.1) : p.median + 1.09;
    me.offset = clamp(me.offset + push * Math.min(deep * 0.6, 3 * dt), lo, p.half - 1.1);
    v.offset -= push * Math.min(deep - Math.abs(me.offset - before), 5 * dt);
    const rub = me.speed * Math.sin(me.yaw) * -push;
    if (rub > 0.25) {
      if (v.rest <= 0) this.noises.push({ kind: 'scrape', loud: clamp(rub / 3, 0.1, 0.8), speed: Math.abs(me.speed), time: 0, heavy });
      v.rest = Math.max(v.rest, 0.6);
      me.yaw *= 0.3;
      return rub * 0.6;
    }
    return 0;
  }

  // ------------------------------------------------------------ the player

  private nearestOncoming(me: Me) {
    let best: Vehicle | undefined;
    for (const v of this.vehicles) if (v.direction < 0 && v.gap > -4 && v.gap < 520 && (!best || v.gap < best.gap)) best = v;
    return best;
  }

  private meeting(v: Vehicle, me: Me) {
    return Math.max(0, v.gap - (this.own.long + v.long) / 2) / Math.max(3, me.speed + v.speed);
  }

  /** What the paint, the edges and the cars around leave to the driver. */
  guide(me: Me, p: Profile, wish: number): Guidance {
    const { map } = this,
      pace = Math.abs(me.speed),
      soon = map.at(me.distance + pace * 1.8),
      own = nearestLane(soon.lanes < p.lanes ? soon : p, Math.max(me.offset, innerLane(p))),
      open = map.open[map.index(me.distance)],
      line = p.median + this.own.wide / 2 + 0.2,
      aside = this.own.wide / 2 + 0.21;
    // The kerb comes closer where the road narrows: drift in ahead of it.
    let edge = p.half - aside;
    for (let k = 0.4; k <= 2; k += 0.4) edge = Math.min(edge, map.at(me.distance + me.speed * k).half - aside + k * 2);

    // Cars level with us or about to be: how far left and right we may be.
    let next: Vehicle | undefined,
      least = -Infinity,
      most = Infinity,
      headOn = false;
    for (const v of this.vehicles) {
      const reach = (this.own.long + v.long) / 2,
        girth = (this.own.wide + v.wide) / 2,
        now = me.offset - v.offset;
      if (v.direction < 0) {
        if (v.gap > -reach && this.meeting(v, me) < 1.75) {
          least = Math.max(least, v.offset + girth + 0.38);
          headOn = true;
        }
        continue;
      }
      if (v.gap > -reach - 2.2 && !v.around && (!next || v.gap < next.gap)) next = v;
      if (v.gap < -reach - 0.6 || v.gap > reach + 0.8 + Math.max(0, me.speed - v.speed) * 1.1) continue;
      let side = now < 0 ? -1 : 1;
      if (Math.abs(v.gap) > reach && Math.abs(now) < girth * 0.72) {
        // Straight behind it: brake, or swerve where braking no longer helps.
        const closing = me.speed - v.speed;
        if (closing < 4 || closing * closing < 19 * (v.gap - reach)) continue;
        const roomLeft = v.offset - girth - 0.14 > (open ? -edge : line),
          roomRight = v.offset + girth + 0.14 < edge;
        if (!roomLeft && !roomRight) continue;
        if (side < 0 ? !roomLeft : !roomRight) side = -side;
      }
      if (side < 0) most = Math.min(most, v.offset - girth - 0.14);
      else least = Math.max(least, v.offset + girth + 0.14);
    }

    this.left = open ? -edge : line;
    this.right = edge;
    const g: Guidance = { lane: own, haste: 1, left: this.left, right: edge, signal: 0 },
      /** Seconds of painted line left. */
      rest = open / Math.max(5, me.speed),
      reflexes = () => {
        // Nobody drives into another car on purpose, nor head-on, nor into the end of the open stretch.
        if (open && rest < 2.4) least = Math.max(least, Math.min(line + 0.1, most));
        if (least > most && (headOn || !open)) least = most = (least + most) / 2;
        const near = me.offset + me.speed * Math.sin(me.yaw) * 0.3;
        if (near < least) g.dodge = clamp((least + 0.1 - near) * 1.6, 0, 1);
        else if (near > most) g.dodge = clamp((most - 0.1 - near) * 1.6, -1, 0);
        else if ((wish < 0 && near < least + 0.3) || (wish > 0 && near > most - 0.3)) g.dodge = 0;
        return g;
      };
    if (!open) {
      this.out = false;
      return reflexes();
    }
    const oncoming = this.nearestOncoming(me),
      time = oncoming ? this.meeting(oncoming, me) : Infinity,
      keepsTo = next && next.gap < 46 + Math.max(0, me.speed - next.speed) * 2.5 && (me.speed > next.speed - 1.5 || Math.abs(next.gap) < 9) ? next : undefined;

    // One nudge to the left is enough to pull out behind a slower car.
    if (!this.out && wish < 0 && rest > 4.5 && me.offset < own - (keepsTo && time > 3.8 ? 0.22 : 1.45)) this.out = true;
    if (this.out && ((wish > 0 && me.offset > own - 1.5) || me.offset > own - 0.25) && wish >= 0) this.out = false;
    if (this.out && wish === 0 && !keepsTo) this.out = false;
    const beside = keepsTo && keepsTo.gap < (this.own.long + keepsTo.long) / 2 + 2;
    if (this.out && wish === 0 && !beside && (time < 3.4 || rest < 4)) this.out = false;

    if (this.out) {
      const v = keepsTo;
      g.lane = v ? Math.max(-innerLane(p), v.offset - (this.own.wide + v.wide) / 2 - 0.85) : -innerLane(p);
      g.haste = 1.9;
      if (me.offset > g.lane + 0.5) g.signal = -1;
    } else {
      // Slip past a car that has moved over; come back to our own side.
      const near = keepsTo && keepsTo.gap - (this.own.long + keepsTo.long) / 2 < 8 + Math.max(0, me.speed - keepsTo.speed) * 1.8;
      if (keepsTo && (beside || (near && keepsTo.yields > 0))) {
        const side = beside ? keepsTo.offset : Math.max(keepsTo.offset, p.half - keepsTo.wide / 2 - 0.2);
        g.lane = Math.min(own, side - (this.own.wide + keepsTo.wide) / 2 - 0.5);
        g.haste = 1.5;
      }
      if (me.offset < own - 0.6) {
        g.haste = 1.9;
        if (most === Infinity && me.offset < own - 1) g.signal = 1;
      }
    }
    return reflexes();
  }

  /** The foot that hits the brake at the very last moment, so that a bump stays a tap. */
  reflex(me: Me) {
    let limit = Infinity;
    for (const v of this.vehicles) {
      const room = v.gap - (this.own.long + v.long) / 2,
        closing = me.speed - v.direction * v.speed;
      if (v.gap < 0 || room > 150 || closing < 0.5) continue;
      const time = Math.max(0, room) / closing,
        girth = (this.own.wide + v.wide) / 2 + 0.06,
        now = me.offset - v.offset,
        then = clamp(me.offset + me.speed * Math.sin(me.yaw) * Math.min(time, 1), this.left, this.right) - v.offset - v.direction * v.drift * Math.min(time, 1);
      if (Math.abs(now) > girth || Math.abs(then) > girth) continue;
      // After a first tap the driver hangs back until the way is clear.
      limit = Math.min(limit, Math.max(0, v.direction * v.speed) + (this.sore ? 0 : 1.2) + Math.sqrt(15 * Math.max(0, room - (this.sore ? 1.5 : 0.2))));
    }
    return limit;
  }

  /** The player sounds the horn: whoever is right ahead makes room. */
  urge(me: Me) {
    for (const v of this.vehicles)
      if (v.direction > 0 && v.gap > 0 && v.gap < 45 && Math.abs(v.offset - me.offset) < 2.4 && !v.yields) {
        v.yields = 4.6;
        v.rest = 0;
      }
  }

  /** Fastest speed that keeps a safe gap to whoever is in front, for the automatic pilot. */
  limitSpeed(me: Me) {
    let limit = Infinity;
    for (const v of this.vehicles) {
      if (v.direction < 0 || v.gap < 0 || v.gap > 180 || Math.abs(me.offset - v.offset) > (this.own.wide + v.wide) / 2 + 0.3) continue;
      const space = v.gap - (this.own.long + v.long) / 2 - 5;
      limit = Math.min(limit, Math.max(0, v.speed + Math.min(0.63 * space, Math.sqrt(Math.max(0, space) * 10))));
    }
    return limit;
  }

  reverseSpeed(me: Me) {
    let limit = 10;
    for (const v of this.vehicles)
      if (v.direction > 0 && v.gap < 0 && v.gap >= -48 && Math.abs(me.offset - v.offset) <= (this.own.wide + v.wide) / 2 + 0.3)
        limit = Math.min(limit, Math.max(0, (-v.gap - (this.own.long + v.long) / 2 - 1.5) * 0.5));
    return limit;
  }

  private advise(me: Me, p: Profile) {
    const { map, advice } = this,
      at = map.index(me.distance);
    advice.state = 'none';
    advice.urgent = false;
    if (me.auto || !map.open[at] || me.speed < 3) return;
    const oncoming = this.nearestOncoming(me),
      time = oncoming ? this.meeting(oncoming, me) : Infinity;
    if (oncoming) advice.metres = Math.max(0, oncoming.gap - 5);
    if (me.offset < 0.4) {
      if (time < 7) {
        advice.state = 'oncoming';
        advice.urgent = time < 3.4;
      } else if (!map.passing[at] && me.offset < -0.3) advice.state = 'closed';
      return;
    }
    const slow = this.vehicles.some(
      (v) => v.direction > 0 && v.gap > 0 && v.gap < 34 + Math.max(0, me.speed - v.speed) * 3 && v.offset - me.offset < 1.6 && v.speed < me.speed + 1.5,
    );
    if (!slow || p.lanes > 1 || !map.passing[at]) return;
    if (time > 6.5) advice.state = 'clear';
    else if (advice.metres > 30) advice.state = 'oncoming';
  }

  /** Move everyone by dt. Returns the force of a bump against the player in m/s. */
  step(me: Me, dt: number, density: Density) {
    const { map, vehicles } = this,
      p = map.at(me.distance);
    this.clock += dt;
    this.thrill = Math.max(0, this.thrill - dt * 0.35);
    this.sore = Math.max(0, this.sore - dt);
    let hit = 0,
      dread = 0;
    for (const v of vehicles) {
      v.was = v.gap;
      v.gap = v.distance - me.distance;
    }
    if (me.offset < 0.6) {
      const o = this.nearestOncoming(me);
      if (o) dread = 1 - step01(this.meeting(o, me), 2.2, 6);
      this.thrill = Math.max(this.thrill, 0.35 + 0.65 * dread);
    }
    for (const v of vehicles) {
      this.move(v, me, dt, dread);
      hit = Math.max(hit, this.touch(v, me, p, dt));
      v.gap = v.distance - me.distance;
      if (v.direction > 0 && v.was > 0 && v.gap <= 0 && me.speed > v.speed) this.passed++;
    }
    this.recycle(me, density);
    this.advise(me, p);
    if (this.noises.length > 16) this.noises.length = 0;
    return hit;
  }
}
