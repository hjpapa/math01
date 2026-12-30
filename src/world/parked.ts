import { Color, DynamicDrawUsage, InstancedMesh, Matrix4, type Vector3 } from 'three';
import { hash2 } from '../engine/noise';
import { compact } from '../vehicles/compact';
import { vehicleMaterial } from '../vehicles/finish';
import type { Ground } from './ground';
import { TILE, type TileIndex } from './paint';
import type { House, Lane } from './pack';

interface Spot {
  x: number;
  y: number;
  z: number;
  angle: number;
  tone: number;
  shape: number;
}

const TONES = [0xe8ecee, 0x24272b, 0x9a9fa6, 0xf1f0ea, 0x3a3e45, 0x15171a, 0xd6d9da, 0x1c2f55, 0x7a1f28, 0x6e7376, 0xe8ecee, 0x2f3338],
  ROOM = 420;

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

  constructor(
    private ground: Ground,
    private index: TileIndex,
    private reach: number,
  ) {
    this.meshes = [0, 1, 2].map((shape) => {
      const m = new InstancedMesh(compact(shape, ROOM), this.finish.material, ROOM);
      m.instanceMatrix.setUsage(DynamicDrawUsage);
      m.frustumCulled = false;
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
        const near = this.ground.passes(x, z)[0];
        if (near && near.out < 5.7) return;
        const dx = 2.2 * Math.sin(angle),
          dz = 2.2 * Math.cos(angle);
        if (!free(x - dx, z - dz) || !free(x + dx, z + dz) || this.ground.shore(x, z) < 4) return;
        if (Math.abs(this.ground.height(x - dx, z - dz) - this.ground.height(x + dx, z + dz)) > 0.38) return;
        list!.push({ x, y: this.ground.height(x, z, false), z, angle, tone: TONES[Math.floor(hash2(x * 7, z * 3) * TONES.length)], shape: Math.floor(hash2(z * 5, x * 9) * 3) });
      };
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
    if (Math.hypot(eye.x - this.at.x, eye.z - this.at.z) < 40) return;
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
    const count = [0, 0, 0],
      m = new Matrix4(),
      tone = new Color();
    for (const [, s] of near) {
      const mesh = this.meshes[s.shape],
        i = count[s.shape];
      if (i >= ROOM) continue;
      count[s.shape]++;
      mesh.setMatrixAt(i, m.makeRotationY(s.angle).setPosition(s.x, s.y + 0.02, s.z));
      tone.setHex(s.tone);
      mesh.geometry.getAttribute('iTone').setXYZ(i, tone.r, tone.g, tone.b);
    }
    this.meshes.forEach((mesh, k) => {
      mesh.count = count[k];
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
