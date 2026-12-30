import { MathUtils } from 'three';
import { courseKey, innerLane, mapRoute, nearestLane, road, routeLength, wrap } from './route.js';
import { Traffic } from './traffic.js';

export const CARS = {
  coupe: {
    name: '스포츠 쿠페',
    note: '시원한 가속과 날렵한 코너링',
    top: 180,
    power: 1,
    turn: 1,
    voice: 1,
    hood: 1.19,
    lift: 0,
  },
  hatch: {
    name: '해치백',
    note: '짧은 차체와 가벼운 핸들링',
    top: 165,
    power: 0.91,
    turn: 1.16,
    voice: 1.24,
    hood: 1.3,
    lift: 0.14,
  },
  sedan: {
    name: '세단',
    note: '부드러운 출발과 안정적인 순항',
    top: 175,
    power: 0.84,
    turn: 0.88,
    voice: 0.89,
    hood: 1.28,
    lift: 0.12,
  },
  suv: {
    name: 'SUV',
    note: '높은 시야와 묵직한 움직임',
    top: 155,
    power: 0.76,
    turn: 0.78,
    voice: 0.76,
    hood: 1.52,
    lift: 0.38,
  },
};

export const LANE_CENTER = 1.54;

export const LOOP_LIMIT = 4.48;

export const GEAR_TOP = [52, 86, 124, 158, 192];

export class Drive {
  model;
  traffic;
  constructor(e = 'coupe', t = 'light') {
    ((this.traffic = new Traffic(routeLength, t, mapRoute)),
      mapRoute && (this.offset = innerLane(mapRoute.at(0))),
      (this.model = e));
  }
  distance = 0;
  odometer = 0;
  speed = 0;
  offset = LANE_CENTER;
  yaw = 0;
  steer = 0;
  gear = 0;
  rpm = 900;
  braking = false;
  reverseWait = 0;
  impactRecovery = 0;
  moveTo(e) {
    ((this.distance = e), this.reset(), this.traffic.reset());
  }
  reset() {
    ((this.speed = this.yaw = this.steer = this.gear = 0),
      (this.offset = mapRoute ? innerLane(mapRoute.at(this.distance)) : LANE_CENTER),
      (this.rpm = 900),
      (this.braking = false),
      (this.impactRecovery = this.reverseWait = 0));
  }
  step(e, t) {
    const { top: n, power: r, turn: a } = CARS[this.model],
      o = n / 3.6,
      s = Math.abs(this.speed);
    if (
      ((this.braking = (e.down && this.speed >= 0) || (e.up && this.speed < 0)),
      (!e.down || e.up) && (this.reverseWait = 0),
      (this.braking && s > 0) || (e.up && e.down))
    )
      this.speed = Math.sign(this.speed) * Math.max(0, s - 13 * t);
    else if (e.up) {
      const b = s / o;
      this.speed = Math.min(o, s + r * (8.8 - 4.5 * b - 1.5 * b ** 2) * t);
    } else if (e.down)
      ((this.reverseWait += t),
        (this.reverseWait >= 0.35 || this.speed < 0) &&
          ((this.speed = -Math.min(10, s + 5 * t)), (this.braking = false)));
    else {
      const b = 1.15 + s * 0.045 + s ** 2 * 8e-4;
      this.speed = Math.sign(this.speed) * Math.max(0, s - b * t);
    }
    const f = mapRoute?.at(this.distance);
    if (mapRoute) {
      const b = mapRoute.cornerSpeed[mapRoute.index(this.distance)],
        x = Math.min(b, this.traffic.limitSpeed(this.distance, this.offset));
      (this.speed > x && ((this.speed = Math.max(x, s - 10.5 * t)), (this.braking = this.speed < s - 0.025)),
        this.speed < 0 &&
          (this.speed = Math.max(this.speed, -this.traffic.reverseSpeed(this.distance, this.offset))));
    }
    const c = Number(e.right) - Number(e.left),
      u = road.curvature[Math.floor(wrap(this.distance))],
      l = Math.sign(this.speed);
    ((this.impactRecovery = Math.max(0, this.impactRecovery - t)),
      (this.steer = MathUtils.damp(this.steer, this.impactRecovery ? 0 : c, 10, t)));
    const h = f ? nearestLane(f, this.offset) : this.offset < 0 ? -LANE_CENTER : LANE_CENTER,
      p = c ? 0 : MathUtils.clamp((h - this.offset) * 0.8, -1, 1),
      v = MathUtils.clamp(u * s * s * 0.052, -0.85, 0.85),
      g = this.steer * a * (5.4 / (13 + s)) + (l * (p - v)) / (5 + s),
      d = MathUtils.clamp(g, -0.24, 0.24) * Math.min(s / 5, 1);
    this.impactRecovery || (this.yaw = MathUtils.damp(this.yaw, d, 9, t));
    const m = this.speed * t;
    if (
      ((this.odometer += Math.abs(m)),
      (this.distance += (m * Math.cos(this.yaw)) / (1 - this.offset * u)),
      (this.offset += m * Math.sin(this.yaw)),
      mapRoute)
    ) {
      const b = mapRoute.at(this.distance),
        x = MathUtils.clamp(this.offset, b.median + 1.13, b.half - 1.14);
      x !== this.offset && ((this.offset = x), (this.yaw *= Math.exp(-t * 20)));
    } else if (Math.abs(this.offset) > LOOP_LIMIT) {
      const b = Math.sign(this.offset);
      ((this.offset = b * LOOP_LIMIT),
        (this.speed *= 0.62),
        (this.yaw = -b * l * 0.135),
        (this.steer = 0),
        (this.impactRecovery = 0.24));
    }
    this.offset = this.traffic.advance(this.distance, this.offset, courseKey, t, this.speed === 0);
    const w = this.speed * 3.6;
    this.gear = w < 0 ? -1 : w === 0 ? 0 : GEAR_TOP.findIndex((b) => w < b) + 1;
    const P = this.gear < 0 ? 900 - 105 * w : 900 + (6100 * w) / (GEAR_TOP[this.gear - 1] ?? 52);
    this.rpm = MathUtils.damp(this.rpm, P, 12, t);
  }
}
