import { DataTexture, LinearFilter, RGBAFormat, UnsignedByteType, Vector3 } from 'three';
import { shared } from '../engine/shading';
import type { MapRoute } from '../game/route';
import type { Ground } from './ground';
import type { Highway } from './highway';
import { HouseKind, type House } from './pack';
import { TILE, type TileIndex } from './paint';

const N = 512;
/** Metres per texel: the map reaches about 380 m from the car. */
const STEP = 1.5;

interface Source {
  x: number;
  y: number;
  z: number;
  reach: number;
  power: number;
  /** 0 street lamp, 1 shop front or window light. */
  kind: 0 | 1;
}

/**
 * Light that stays put: street lamps, shop fronts and tunnel lamps. Hundreds of them are
 * splatted into one map around the car instead of being separate lights.
 * Channels: lamp light, shop light, tunnel cover, height of the ground they stand on.
 */
export class LocalLight {
  private data = new Uint8Array(N * N * 4);
  private lamp = new Float32Array(N * N);
  private shop = new Float32Array(N * N);
  private cover = new Float32Array(N * N);
  private level = new Float32Array(N * N);
  private weight = new Float32Array(N * N);
  readonly texture = new DataTexture(this.data, N, N, RGBAFormat, UnsignedByteType);
  private at = new Vector3(1e9, 0, 0);
  private shops: Source[] = [];
  private tunnels: Source[] = [];
  private lit = false;

  constructor(
    private highway: Highway,
    route: MapRoute,
    private ground: Ground,
    features: TileIndex,
  ) {
    this.texture.minFilter = this.texture.magFilter = LinearFilter;
    this.texture.generateMipmaps = false;
    for (const [from, to, kind] of route.pack.route.spans)
      if (kind === 'tunnel' || kind === 'pass')
        for (let s = from + 1; s < to; s += 3) {
          const p = route.points[s % route.length];
          this.tunnels.push({ x: p.x, y: p.y, z: p.z, reach: route.at(s).half + 1.4, power: Math.min(1, 0.45 + Math.min(s - from, to - s) / 40), kind: 0 });
        }
    // Shops along the driven streets spill light onto the pavement.
    const seen = new Set<House>();
    for (let s = 0; s < route.length; s += 60) {
      const p = route.points[s];
      for (const dx of [-60, 60])
        for (const dz of [-60, 60])
          for (const h of features.at(features.houses, p.x + dx, p.z + dz)) {
            if (seen.has(h) || Math.floor(h.x / TILE) !== Math.floor((p.x + dx) / TILE)) continue;
            seen.add(h);
            if (h.kind !== HouseKind.Shop && h.kind !== HouseKind.Hotel && h.kind !== HouseKind.Office) continue;
            this.shops.push({ x: h.x, y: 0, z: h.z, reach: h.radius + 11, power: 1, kind: 1 });
          }
    }
    shared.uLocal.value = this.texture;
  }

  /** Street lamps burn at dusk and night. */
  set(lit: boolean) {
    this.lit = lit;
    this.at.x = 1e9;
  }

  update(eye: Vector3, forward: Vector3) {
    const x = eye.x + forward.x * 130,
      z = eye.z + forward.z * 130;
    if (Math.hypot(x - this.at.x, z - this.at.z) < 60) return;
    this.at.set(x, eye.y, z);
    this.paint();
  }

  private splat(s: Source, x0: number, z0: number) {
    const u = (s.x - x0) / STEP - 0.5,
      v = (s.z - z0) / STEP - 0.5,
      r = s.reach / STEP;
    if (u < -r || v < -r || u > N + r || v > N + r) return;
    const target = s.kind ? this.shop : this.lamp,
      c0 = Math.max(0, Math.ceil(u - r)),
      c1 = Math.min(N - 1, Math.floor(u + r)),
      r0 = Math.max(0, Math.ceil(v - r)),
      r1 = Math.min(N - 1, Math.floor(v + r));
    for (let j = r0; j <= r1; j++)
      for (let i = c0; i <= c1; i++) {
        const q = ((i - u) ** 2 + (j - v) ** 2) / (r * r);
        if (q >= 1) continue;
        const k = j * N + i,
          // Lambert's cosine law and distance under a lamp, faded to nothing at the edge.
          f = (s.power * (1 - q) ** 2) / (1 + 5.5 * q) ** 1.4;
        target[k] += f;
        this.level[k] += s.y * f;
        this.weight[k] += f;
      }
  }

  private paint() {
    const { x, y, z } = this.at,
      x0 = Math.round((x - (N * STEP) / 2) / STEP) * STEP,
      z0 = Math.round((z - (N * STEP) / 2) / STEP) * STEP;
    for (const a of [this.lamp, this.shop, this.cover, this.level, this.weight]) a.fill(0);
    if (this.lit) {
      for (const l of this.highway.lamps) this.splat({ x: l.x, y: l.y - 9, z: l.z, reach: 25, power: 1, kind: 0 }, x0, z0);
      for (const s of this.shops) {
        if (Math.abs(s.x - x) > 420 || Math.abs(s.z - z) > 420) continue;
        s.y ||= this.ground.height(s.x, s.z);
        this.splat(s, x0, z0);
      }
    }
    for (const t of this.tunnels) {
      const u = (t.x - x0) / STEP - 0.5,
        v = (t.z - z0) / STEP - 0.5,
        r = t.reach / STEP;
      if (u < -r || v < -r || u > N + r || v > N + r) continue;
      for (let j = Math.max(0, Math.ceil(v - r)); j <= Math.min(N - 1, v + r); j++)
        for (let i = Math.max(0, Math.ceil(u - r)); i <= Math.min(N - 1, u + r); i++) {
          if ((i - u) ** 2 + (j - v) ** 2 > r * r) continue;
          const k = j * N + i;
          if (!this.cover[k]) {
            this.level[k] = 0;
            this.weight[k] = 0;
            this.lamp[k] = 0;
            this.shop[k] = 0;
          }
          this.cover[k] = Math.max(this.cover[k], t.power);
          this.level[k] += t.y;
          this.weight[k] += 1;
        }
    }
    const { data } = this,
      base = y - 64;
    for (let k = 0; k < N * N; k++) {
      data[4 * k] = Math.min(255, Math.sqrt(this.lamp[k] * 0.5) * 255);
      data[4 * k + 1] = Math.min(255, Math.sqrt(this.shop[k] * 0.4) * 255);
      data[4 * k + 2] = this.cover[k] * 255;
      data[4 * k + 3] = this.weight[k] ? Math.min(255, Math.max(0, (this.level[k] / this.weight[k] - base) * 2)) : 128;
    }
    this.texture.needsUpdate = true;
    shared.uLocalBox.value.set(x0, z0, 1 / (N * STEP), base);
  }

  dispose() {
    this.texture.dispose();
    shared.uLocalBox.value.set(0, 0, 0, 0);
  }
}
