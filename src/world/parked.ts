import { Color, DynamicDrawUsage, InstancedMesh, Matrix4, type Vector3 } from 'three';
import { hash2 } from '../engine/noise';
import type { Tier } from '../engine/quality';
import { compact, parkedModel } from '../vehicles/compact';
import { vehicleMaterial } from '../vehicles/finish';
import type { Ground } from './ground';
import { TILE, type TileIndex } from './paint';
import type { House, Lane } from './pack';

interface Spot {
  x: number;
  y: number;
  z: number;
  angle: number;
  pitch?: number;
  roll?: number;
  tone: number;
  shape: number;
  nearbyShape?: number;
}

const TONES = [0xe8ecee, 0x24272b, 0x9a9fa6, 0xf1f0ea, 0x3a3e45, 0x15171a, 0xd6d9da, 0x1c2f55, 0x7a1f28, 0x6e7376, 0xe8ecee, 0x2f3338],
  ROOM = 420;
const CLOSE_MODELS = ['sedan', 'suv', 'hatch', 'van', 'porter'] as const;
const SILHOUETTE = { sedan: 0, suv: 1, hatch: 2, van: 1, porter: 1 };

/** Lines of bays on a car park, laid out like the painted ones. */
export function bays(ring: Float32Array) {
  let best = 0,
    ux = 1,
    uz = 0,
    x0 = 1e9,
    z0 = 1e9,
    x1 = -1e9,
    z1 = -1e9;
  for (let i = 0; i < ring.length; i += 2) {
    const j = (i + 2) % ring.length,
      dx = ring[j] - ring[i],
      dz = ring[j + 1] - ring[i + 1],
      w = Math.hypot(dx, dz);
    if (w > best) [best, ux, uz] = [w, dx / w, dz / w];
    x0 = Math.min(x0, ring[i]);
    x1 = Math.max(x1, ring[i]);
    z0 = Math.min(z0, ring[i + 1]);
    z1 = Math.max(z1, ring[i + 1]);
  }
  return { ux, uz, cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, reach: Math.hypot(x1 - x0, z1 - z0) / 2 };
}

const inside = (ring: Float32Array, x: number, z: number) => {
  let hit = false;
  for (let i = 0, j = ring.length - 2; i < ring.length; j = i, i += 2) {
    const a = ring[i + 1],
      b = ring[j + 1];
    if (a > z !== b > z && x < ((ring[j] - ring[i]) * (z - a)) / (b - a) + ring[i]) hit = !hit;
  }
  return hit;
};

/** Cars left in car parks and along quiet streets. */
export class ParkedCars {
  readonly meshes: InstancedMesh[];
  private finish = vehicleMaterial();
  private tiles = new Map<string, Spot[]>();
  private at = { x: 1e9, z: 1e9 };
  private readonly reach: number;
  private readonly detailRadius: number;

  constructor(
    private ground: Ground,
    private index: TileIndex,
    tier: Tier,
  ) {
    this.reach = tier === 'low' ? 180 : tier === 'medium' ? 280 : 420;
    this.detailRadius = tier === 'low' ? 48 : tier === 'medium' ? 88 : 124;
    const shapes = [0, 1, 2].map((shape) => compact(shape, ROOM));
    if (ground.parking) for (const kind of CLOSE_MODELS) shapes.push(parkedModel(kind, ground.parking.bays.length, tier === 'low' ? 0.21 : 0.32));
    this.meshes = shapes.map((geometry, i) => {
      const m = new InstancedMesh(geometry, this.finish.material, geometry.getAttribute('iTone').count);
      m.instanceMatrix.setUsage(DynamicDrawUsage);
      // The detailed instances are confined to a small site, often behind the camera.
      m.frustumCulled = i >= 3;
      m.castShadow = m.receiveShadow = true;
      m.count = 0;
      m.name = 'parked';
      return m;
    });
  }

  setLight(night: boolean, exposure: number) {
    this.finish.setLight(night, exposure);
  }

  private spots(cx: number, cz: number) {
    const key = cx + ',' + cz;
    let list = this.tiles.get(key);
    if (list) return list;
    list = [];
    const x0 = cx * TILE,
      z0 = cz * TILE,
      mine = (x: number, z: number) => x >= x0 && x < x0 + TILE && z >= z0 && z < z0 + TILE,
      houses = this.index.at(this.index.houses, x0 + 1, z0 + 1) as House[],
      free = (x: number, z: number) => !houses.some((h) => Math.hypot(h.x - x, h.z - z) < h.radius + 2 && inside(h.ring, x, z)),
      add = (x: number, z: number, angle: number) => {
        if (this.ground.parking?.includes(x, z, 2.5)) return;
        const near = this.ground.passes(x, z)[0];
        if (near && near.out < 5.7) return;
        const dx = 2.2 * Math.sin(angle),
          dz = 2.2 * Math.cos(angle);
        if (!free(x - dx, z - dz) || !free(x + dx, z + dz) || this.ground.shore(x, z) < 4) return;
        if (Math.abs(this.ground.height(x - dx, z - dz) - this.ground.height(x + dx, z + dz)) > 0.38) return;
        list!.push({ x, y: this.ground.height(x, z, false), z, angle, tone: TONES[Math.floor(hash2(x * 7, z * 3) * TONES.length)], shape: Math.floor(hash2(z * 5, x * 9) * 3) });
      };
    for (const spot of this.ground.parking?.bays ?? []) {
      const { x, z } = spot;
      if (!mine(x, z)) continue;
      const sample = hash2(x * 7, z * 5);
      const model = sample < 0.34 ? 0 : sample < 0.62 ? 1 : sample < 0.82 ? 2 : sample < 0.93 ? 3 : 4;
      const kind = CLOSE_MODELS[model];
      const tone = kind === 'porter' ? (hash2(z, x) < 0.6 ? 0xf1f0ea : 0x214980) : TONES[Math.floor(hash2(x * 7, z * 3) * TONES.length)];
      list.push({ ...spot, tone, shape: SILHOUETTE[kind], nearbyShape: 3 + model });
    }
    const surveyed = this.index.at(this.index.patches, x0 + 1, z0 + 1).filter((p) => p.kind === 0);
    const parking = this.index.at(this.index.lots, x0 + 1, z0 + 1).filter((p) => p.use === 'parking');
    for (const p of [...surveyed, ...parking]) {
      const { ux, uz, cx: mx, cz: mz, reach } = bays(p.ring),
        busy = 0.35 + 0.5 * hash2(mx, mz);
      for (let row = -reach + 3; row < reach; row += 16)
        for (let s = -reach; s < reach; s += 2.5) {
          const x = mx + ux * (s + 1.25) - uz * (row + 2.5),
            z = mz + uz * (s + 1.25) + ux * (row + 2.5);
          if (!mine(x, z) || hash2(x * 3, z * 3) > busy || !inside(p.ring, x, z)) continue;
          if (!inside(p.ring, x - uz * 2.6, z + ux * 2.6) || !inside(p.ring, x + uz * 2.6, z - ux * 2.6) || !free(x, z)) continue;
          if ('use' in p && surveyed.some((s) => inside(s.ring, x, z))) continue;
          add(x, z, Math.atan2(uz, -ux) + (hash2(z, x) > 0.5 ? Math.PI : 0));
        }
    }
    for (const l of this.index.at(this.index.lanes, x0 + 1, z0 + 1) as Lane[]) {
      // Residential streets only; keep to one side.
      if (l.tunnel || l.kind < 5 || l.kind > 8 || l.width < 4.6) continue;
      const { points } = l;
      for (let i = 2; i < points.length; i += 2) {
        const ax = points[i - 2],
          az = points[i - 1],
          dx = points[i] - ax,
          dz = points[i + 1] - az,
          long = Math.hypot(dx, dz);
        for (let t = 9; t < long - 9; t += 7.2) {
          const x = ax + (dx * t) / long - (dz / long) * (l.width / 2 - 0.75),
            z = az + (dz * t) / long + (dx / long) * (l.width / 2 - 0.75);
          if (!mine(x, z) || hash2(x * 3, z * 11) > 0.34 || !free(x, z)) continue;
          if (houses.length < 6) continue;
          add(x, z, Math.atan2(-dx, -dz));
        }
      }
    }
    this.tiles.set(key, list);
    return list;
  }

  update(eye: Vector3) {
    const byCarPark = this.ground.parking?.includes(eye.x, eye.z, this.detailRadius + 35);
    if (Math.hypot(eye.x - this.at.x, eye.z - this.at.z) < (byCarPark ? 12 : 40)) return;
    this.at = { x: eye.x, z: eye.z };
    const n = Math.ceil(this.reach / TILE),
      cx = Math.floor(eye.x / TILE),
      cz = Math.floor(eye.z / TILE),
      near: [number, Spot][] = [];
    for (let r = -n; r <= n; r++)
      for (let c = -n; c <= n; c++)
        for (const s of this.spots(cx + c, cz + r)) {
          const d = Math.hypot(s.x - eye.x, s.z - eye.z);
          if (d < this.reach) near.push([d, s]);
        }
    near.sort((a, b) => a[0] - b[0]);
    const count = this.meshes.map(() => 0),
      m = new Matrix4(), tilt = new Matrix4(),
      tone = new Color();
    for (const [distance, s] of near) {
      const n = distance < this.detailRadius && s.nearbyShape !== undefined ? s.nearbyShape : s.shape;
      const mesh = this.meshes[n], i = count[n];
      if (i >= mesh.instanceMatrix.count) continue;
      count[n]++;
      m.makeRotationY(s.angle);
      if (s.pitch !== undefined) m.multiply(tilt.makeRotationX(s.pitch)).multiply(tilt.makeRotationZ(s.roll ?? 0));
      mesh.setMatrixAt(i, m.setPosition(s.x, s.y + 0.02, s.z));
      tone.setHex(s.tone);
      mesh.geometry.getAttribute('iTone').setXYZ(i, tone.r, tone.g, tone.b);
    }
    this.meshes.forEach((mesh, k) => {
      mesh.count = count[k];
      if (mesh.frustumCulled && mesh.count) mesh.computeBoundingSphere();
      mesh.instanceMatrix.needsUpdate = true;
      mesh.geometry.getAttribute('iTone').needsUpdate = true;
    });
  }

  dispose() {
    for (const m of this.meshes) {
      m.removeFromParent();
      m.geometry.dispose();
      m.dispose();
    }
    this.finish.material.map?.dispose();
    this.finish.material.dispose();
  }
}
