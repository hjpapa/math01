import { MathUtils } from 'three';
import { courseKey, innerLane, mapRoute, road, routeLength, wrap } from './route';
import { Traffic, type Density } from './traffic';

const { clamp, damp } = MathUtils;

export type CarKind = 'lx3' | 'ioniq6' | 'coupe' | 'hatch' | 'sedan' | 'suv';

export interface CarSpec {
  name: string;
  size?: { long: number; wide: number };
  note: string;
  /** km/h. */
  top: number;
  power: number;
  turn: number;
  /** Pitch of the engine note. */
  voice: number;
  /** Eye height on the bonnet, and how much taller than the coupe the body is. */
  hood: number;
  /** Forward position of the base of the windscreen, in metres from the car centre. */
  windshield?: number;
  lift: number;
  /** How readily the body leans and dips. */
  soft: number;
}

export const CARS: Record<CarKind, CarSpec> = {
  lx3: {
    name: '팰리세이드 LX3',
    note: '높은 시야와 여유로운 순항',
    top: 170,
    power: 0.79,
    turn: 0.74,
    voice: 0.72,
    hood: 1.61,
    windshield: 1.2,
    lift: 0.49,
    soft: 1.31,
    size: { long: 5.06, wide: 1.98 },
  },
  ioniq6: {
    name: '아이오닉 6',
    note: '조용한 가속과 회생 제동',
    top: 185,
    power: 1.06,
    turn: 0.98,
    voice: 1,
    hood: 1.24,
    windshield: 1.28,
    lift: 0.1,
    soft: 0.83,
    size: { long: 4.855, wide: 1.88 },
  },
  coupe: { name: '스포츠 쿠페', note: '시원한 가속과 날렵한 코너링', top: 180, power: 1, turn: 1, voice: 1, hood: 1.19, lift: 0, soft: 0.7 },
  hatch: { name: '해치백', note: '짧은 차체와 가벼운 핸들링', top: 165, power: 0.91, turn: 1.16, voice: 1.24, hood: 1.3, lift: 0.14, soft: 1 },
  sedan: { name: '세단', note: '부드러운 출발과 안정적인 순항', top: 175, power: 0.84, turn: 0.88, voice: 0.89, hood: 1.28, lift: 0.12, soft: 1.1 },
  suv: { name: 'SUV', note: '높은 시야와 묵직한 움직임', top: 155, power: 0.76, turn: 0.78, voice: 0.76, hood: 1.52, lift: 0.38, soft: 1.45 },
};

export interface Input {
  up: boolean;
  down: boolean;
  left: boolean;
  right: boolean;
  /** Analogue steering from a gamepad, −1 … 1. */
  steer?: number;
}

/** The same rear clearance in both renderers, including a little space for high rooflines. */
export const chaseBack = (car: CarSpec) => 6.95 + car.lift * 2.55 + (car.size ? (car.size.long - 4.35) * 0.65 : 0);

const LANE_CENTER = 1.54,
  LOOP_LIMIT = 4.48,
  /** Top speed of each gear in km/h. */
  GEARS = [42, 74, 112, 150, 196],
  IDLE = 820,
  REDLINE = 6900;

export class Drive {
  traffic: Traffic;
  distance = 0;
  odometer = 0;
  /** m/s; negative in reverse. */
  speed = 0;
  /** Metres right of the centre line. */
  offset = LANE_CENTER;
  yaw = 0;
  steer = 0;
  gear = 0;
  rpm = IDLE;
  braking = false;
  /** Whether the engine is pulling. */
  throttle = 0;
  /** Indicator: −1 left, 1 right. */
  signal = 0;
  /** Body: nose up, lean, their rates, and forces felt. */
  pitch = 0;
  roll = 0;
  push = 0;
  lean = 0;
  /** 1 at the moment of a bump, then fading. */
  jolt = 0;
  /** The car follows the road by itself. */
  auto = false;
  private pitchRate = 0;
  private rollRate = 0;
  private shifting = 0;
  private reverseWait = 0;
  private impactRecovery = 0;

  constructor(
    public model: CarKind = 'coupe',
    density: Density = 'light',
  ) {
    this.traffic = new Traffic(routeLength, density, mapRoute, CARS[model].size);
    if (model === 'ioniq6') this.rpm = 0;
    if (mapRoute) this.offset = innerLane(mapRoute.at(0));
  }

  moveTo(distance: number) {
    this.distance = distance;
    this.reset();
    this.traffic.reset();
  }

  reset() {
    this.speed = this.yaw = this.steer = this.gear = this.pitch = this.roll = this.pitchRate = this.rollRate = 0;
    this.push = this.lean = this.throttle = this.signal = 0;
    this.offset = mapRoute ? innerLane(mapRoute.at(this.distance)) : LANE_CENTER;
    this.rpm = this.model === 'ioniq6' ? 0 : IDLE;
    this.braking = false;
    this.impactRecovery = this.reverseWait = this.shifting = this.jolt = 0;
  }

  /** What the automatic pilot would press. */
  private pilot(): Input {
    const limit = mapRoute ? mapRoute.at(this.distance).speed / 3.6 : 19,
      bend = mapRoute ? mapRoute.cornerSpeed[mapRoute.index(this.distance + this.speed * 0.8)] * 0.8 : 30,
      wish = Math.min(limit, bend, this.traffic.flow?.limitSpeed(this) ?? Infinity);
    return { up: this.speed < wish - 0.25, down: this.speed > wish + 1.6 && this.speed > 0.5, left: false, right: false };
  }

  step(keys: Input, dt: number) {
    const input = this.auto ? this.pilot() : keys,
      { top, power, turn, soft } = CARS[this.model],
      max = top / 3.6,
      before = this.speed,
      pace = Math.abs(before),
      grade = road.tangents[Math.floor(wrap(this.distance))].y;

    this.braking = (input.down && before >= 0) || (input.up && before < 0);
    if (!input.down || input.up) this.reverseWait = 0;
    this.shifting = Math.max(0, this.shifting - dt);
    this.throttle = damp(this.throttle, input.up && before >= 0 ? 1 : 0, 9, dt);
    if ((this.braking && pace > 0) || (input.up && input.down)) this.speed = Math.sign(before) * Math.max(0, pace - 11.5 * dt);
    else if (input.up) {
      const b = pace / max,
        pull = this.shifting > 0 ? 0.25 : 1;
      this.speed = Math.min(max, pace + (power * pull * (7.9 - 4.1 * b - 1.3 * b * b) - grade * 7) * dt);
    } else if (input.down) {
      this.reverseWait += dt;
      if (this.reverseWait >= 0.35 || before < 0) {
        this.speed = -Math.min(10, pace + 5 * dt);
        this.braking = false;
      }
    } else {
      // Rolling and air resistance, engine braking, and the slope of the road.
      const regen = this.model === 'ioniq6' && before > 0 ? Math.min(0.96, pace * 0.28) : 0;
      const drag = regen + 0.85 + pace * 0.03 + pace * pace * 7e-4,
        slope = pace > 0.4 ? grade * 7 * Math.sign(before) : 0;
      this.speed = Math.sign(before) * Math.max(0, pace - (drag + slope) * dt);
      if (regen > 0.5 && drag + slope > 1.3) this.braking = true;
    }

    // Bends are taken no faster than the tyres hold. Cars ahead are the driver's own business.
    const here = mapRoute?.at(this.distance),
      { flow } = this.traffic;
    if (mapRoute) {
      const limit = Math.min(mapRoute.cornerSpeed[mapRoute.index(this.distance)], this.auto ? flow!.limitSpeed(this) : flow!.reflex(this));
      if (this.speed > limit) {
        this.speed = Math.max(limit, pace - 11 * dt);
        this.braking = this.speed < pace - 0.025;
      }
      if (this.speed < 0) this.speed = Math.max(this.speed, -flow!.reverseSpeed(this));
    }

    const hands = input.steer ?? Number(input.right) - Number(input.left),
      guide = here && flow!.guide(this, here, hands),
      wish = guide?.dodge ?? hands,
      bend = road.curvature[Math.floor(wrap(this.distance))],
      heading = Math.sign(this.speed);
    this.impactRecovery = Math.max(0, this.impactRecovery - dt);
    this.steer = damp(this.steer, this.impactRecovery ? 0 : wish, 7.5, dt);
    const lane = guide?.lane ?? (this.offset < 0 ? -LANE_CENTER : LANE_CENTER),
      haste = guide?.haste ?? 1,
      settle = wish ? 0 : clamp((lane - this.offset) * 0.8 * haste, -haste, haste),
      drift = clamp(bend * pace * pace * 0.052, -0.85, 0.85),
      aim = this.steer * turn * (5.4 / (13 + pace)) + (heading * (settle - drift)) / (5 + pace),
      yaw = clamp(aim, -0.24, 0.24) * Math.min(pace / 5, 1);
    if (!this.impactRecovery) this.yaw = damp(this.yaw, yaw, 8, dt);
    this.signal = pace < 6 || !here ? 0 : guide!.signal || (here.lanes > 1 && Math.abs(wish) > 0.5 ? Math.sign(wish) : 0);

    const move = this.speed * dt;
    this.odometer += Math.abs(move);
    this.distance += (move * Math.cos(this.yaw)) / (1 - this.offset * bend);
    this.offset += move * Math.sin(this.yaw);
    if (guide) {
      // Kerb or rail on the right; on the left the end of the open stretch eases the car back.
      const kept = Math.min(guide.right, Math.max(this.offset, Math.min(guide.left, this.offset + 5 * dt)));
      if (kept !== this.offset) {
        this.offset = kept;
        this.yaw *= Math.exp(-dt * 20);
      }
    } else if (Math.abs(this.offset) > LOOP_LIMIT) {
      const side = Math.sign(this.offset);
      this.offset = side * LOOP_LIMIT;
      this.speed *= 0.62;
      this.yaw = -side * heading * 0.135;
      this.steer = 0;
      this.impactRecovery = 0.24;
    }
    this.jolt = damp(this.jolt, 0, 4.5, dt);
    if (flow) {
      const hit = this.traffic.onRoad(this, courseKey, dt);
      if (hit > 0.8) {
        this.jolt = Math.max(this.jolt, Math.min(1, hit / 9));
        this.pitchRate -= Math.min(1, hit / 9) * 0.55;
      }
    } else this.offset = this.traffic.advance(this.distance, this.offset, courseKey, dt, this.speed === 0);

    // The body follows the forces on springs: it squats, dives and leans, then settles.
    this.push = damp(this.push, clamp((this.speed - before) / dt, -12, 9), 14, dt);
    this.lean = damp(this.lean, clamp(this.speed * this.speed * bend + this.speed * this.steer * 0.9 * turn, -8, 8), 10, dt);
    this.pitchRate += ((this.push * 0.0036 * soft - this.pitch) * 95 - this.pitchRate * 10.5) * dt;
    this.pitch += this.pitchRate * dt;
    this.rollRate += ((-this.lean * 0.0062 * soft - this.roll) * 80 - this.rollRate * 10) * dt;
    this.roll += this.rollRate * dt;

    const kmh = this.speed * 3.6;
    if (this.model === 'ioniq6') {
      // Single-speed reduction gear. The instrument arc represents motor speed.
      this.gear = kmh < -0.4 ? -1 : kmh > 0.4 ? 1 : 0;
      this.rpm = damp(this.rpm, (Math.abs(kmh) / top) * REDLINE, 12, dt);
      return;
    }
    if (kmh < -0.4) this.gear = -1;
    else if (kmh < 0.4) this.gear = 0;
    else {
      const g = Math.max(1, this.gear);
      let next = g;
      if (g < GEARS.length && kmh > GEARS[g - 1] * (0.72 + 0.26 * this.throttle)) next = g + 1;
      else if (g > 1 && kmh < GEARS[g - 2] * (0.5 + 0.22 * this.throttle)) next = g - 1;
      if (next !== this.gear) {
        if (this.gear > 0) this.shifting = 0.2;
        this.gear = next;
      }
    }
    const spin = this.gear < 0 ? IDLE - 105 * kmh : this.gear ? IDLE + ((REDLINE - IDLE) * kmh) / GEARS[this.gear - 1] : IDLE,
      launch = this.gear === 1 ? this.throttle * 900 * (1 - Math.min(1, kmh / 24)) : 0;
    this.rpm = damp(this.rpm, Math.min(REDLINE, spin + launch), this.shifting ? 16 : 11, dt);
  }
}
