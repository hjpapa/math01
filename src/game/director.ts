import { Vector3 } from 'three';
import { noise2 } from '../engine/noise';
import type { Ground } from '../world/ground';
import { Cover } from '../world/pack';
import type { Shot } from '../world/stage';
import type { Drive } from './drive';
import type { Orbit, Place } from './places';
import { mapRoute, roadFrame } from './route';

type Take = 'follow' | 'roadside' | 'lead' | 'beside' | 'aerial';

/** Chooses and moves the cameras of the scenic tour, like a film crew along the road. */
export class Director {
  private take: Take = 'follow';
  private age = 0;
  private length = 0;
  private side = 1;
  private count = 0;
  private fixed = new Vector3();
  private shot: Shot = { eye: new Vector3(), target: new Vector3(), fov: 40 };
  /** Set for the first frame of a new take. */
  fresh = true;

  constructor(readonly ground: Ground) {}

  reset() {
    this.age = this.length = 0;
  }

  private clear(eye: Vector3, target: Vector3) {
    const { ground } = this;
    for (let k = 0; k <= 9; k++) {
      const t = k / 10,
        x = eye.x + (target.x - eye.x) * t,
        z = eye.z + (target.z - eye.z) * t,
        y = eye.y + (target.y - eye.y) * t,
        cover = ground.cover(x, z),
        tall = cover === Cover.Broadleaf || cover === Cover.Conifer ? 13 : cover === Cover.Built ? 9 : 0.8,
        near = ground.passes(x, z)[0];
      if (y < ground.height(x, z) + (near && near.out < 3.5 ? 0.7 : tall)) return false;
    }
    return true;
  }

  private choose(drive: Drive) {
    const order: Take[] = ['aerial', 'follow', 'roadside', 'lead', 'aerial', 'beside', 'follow', 'roadside'],
      open = mapRoute!.at(drive.distance).tunnel === 0 && mapRoute!.at(drive.distance + 60).tunnel === 0;
    this.age = 0;
    this.fresh = true;
    for (let tries = 0; tries < 8; tries++) {
      const n = this.count++,
        take = open ? order[n % order.length] : 'lead',
        car = roadFrame(drive.distance);
      this.take = take;
      this.side = noise2(n * 3.7, 1.2) > 0.5 ? 1 : -1;
      if (take === 'roadside') {
        const f = roadFrame(drive.distance + Math.max(45, drive.speed * 3.4)),
          p = mapRoute!.at(drive.distance + 60);
        this.fixed.copy(f.position).addScaledVector(f.right, this.side * (p.half + 2.1));
        this.fixed.y = Math.max(f.position.y + 0.9, this.ground.height(this.fixed.x, this.fixed.z) + 1.1);
        this.length = 6.5;
        if (!this.clear(this.fixed, car.position.clone().setY(car.position.y + 1))) continue;
      } else if (take === 'aerial') {
        const far = 95 + 70 * noise2(n, 9.1);
        this.fixed.copy(car.right).multiplyScalar(this.side * far).addScaledVector(car.forward, 60);
        this.fixed.y = far * 0.42;
        this.length = 9;
        if (!this.clear(car.position.clone().add(this.fixed), car.position.clone().setY(car.position.y + 2))) continue;
      } else this.length = take === 'follow' ? 8 : 6;
      return;
    }
    this.take = 'follow';
    this.length = 7;
  }

  next(drive: Drive, dt: number): Shot {
    this.age += dt;
    this.fresh = false;
    const at = roadFrame(drive.distance),
      car = at.position.clone().addScaledVector(at.right, drive.offset),
      { shot } = this;
    if (this.age > this.length || (this.take === 'roadside' && this.fixed.clone().sub(car).dot(at.forward) < -26)) this.choose(drive);
    const t = this.age;
    if (this.take === 'roadside') {
      shot.eye.copy(this.fixed);
      shot.target.copy(car).setY(car.y + 0.8);
      shot.fov = Math.max(11, Math.min(46, (Math.atan(4.2 / Math.max(6, shot.eye.distanceTo(car))) * 360) / Math.PI));
    } else if (this.take === 'aerial') {
      const swing = this.fixed.clone().applyAxisAngle(new Vector3(0, 1, 0), t * 0.03 * this.side);
      shot.eye.copy(car).add(swing);
      shot.eye.y = Math.max(shot.eye.y, this.ground.height(shot.eye.x, shot.eye.z) + 24);
      shot.target.copy(car).addScaledVector(at.forward, 22);
      shot.fov = 34;
    } else if (this.take === 'lead') {
      shot.eye.copy(car).addScaledVector(at.forward, 8.4).addScaledVector(at.right, this.side * (1.1 + t * 0.12) - drive.offset * 0.1);
      shot.eye.y += 1.05;
      shot.target.copy(car).setY(car.y + 0.85);
      shot.fov = 46;
    } else if (this.take === 'beside') {
      const p = mapRoute!.at(drive.distance),
        reach = this.side > 0 ? Math.min(5.4, p.half - drive.offset + 1.2) : -5.8;
      shot.eye.copy(car).addScaledVector(at.right, reach).addScaledVector(at.forward, 3.4 - t * 0.7);
      shot.eye.y = Math.max(car.y + 0.95, this.ground.height(shot.eye.x, shot.eye.z) + 0.7);
      shot.target.copy(car).addScaledVector(at.forward, 0.3).setY(car.y + 0.8);
      shot.fov = 50;
    } else {
      const back = roadFrame(drive.distance - 15 - t * 0.5);
      shot.eye.copy(back.position).addScaledVector(back.right, drive.offset * 0.6 + Math.sin(t * 0.22) * 1.6);
      shot.eye.y = Math.max(shot.eye.y, car.y) + (mapRoute!.at(drive.distance).tunnel ? 2.6 : 4.4 + t * 0.25);
      shot.target.copy(roadFrame(drive.distance + 26).position).setY(car.y + 1.2);
      shot.fov = 40;
    }
    return shot;
  }
}

/** Position of the circling camera around a sight at time t (0 … 1). */
export function orbitShot(ground: Ground, place: Pick<Place, 'x' | 'z'>, orbit: Orbit, t: number): Shot {
  const [dx, dz] = orbit.shift ?? [0, 0],
    target = new Vector3(place.x + dx, 0, place.z + dz),
    a = ((orbit.from + orbit.sweep * (t - 0.5)) * Math.PI) / 180;
  target.y = ground.height(target.x, target.z) + orbit.aim;
  const eye = new Vector3(target.x + Math.sin(a) * orbit.far, target.y - orbit.aim + orbit.up, target.z - Math.cos(a) * orbit.far);
  eye.y = Math.max(eye.y, ground.height(eye.x, eye.z) + 2.5);
  return { eye, target, fov: orbit.fov };
}
