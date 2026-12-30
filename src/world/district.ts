import type { House, HouseKind, Pack } from './pack';

export type Trade = 'store' | 'food' | 'cafe' | 'study' | 'clinic' | 'fuel' | 'stay' | 'auto' | 'mart' | 'retail';
/** The optional fourth value distinguishes a recorded floor from an inferred one. */
export type Tenant = [name: string, trade: Trade, level: number, recorded?: 1];
export type Finish = 'brick' | 'ink' | 'slate' | 'glass' | 'sand';

export interface Frontage {
  address: string;
  /** Position of the address point, separate from the building centre. */
  x: number;
  z: number;
  /** Outward bearing towards the nearest part of the driven road. */
  bearing: number;
  tenants: Tenant[];
  finish?: Finish;
}

export type Garden = [x: number, z: number, bearing: number, length: number, estate: string];
interface District {
  gardens?: Garden[];
  baseCount: number;
  landmarks: [index: number, name: string][];
  adjust: [index: number, x: number, z: number, kind: HouseKind, height: number, name: string][];
  infill: [x: number, z: number, angle: number, width: number, depth: number, height: number, kind: HouseKind, name: string][];
  outlines?: [index: number, ...ring: number[]][];
  fronts: [index: number, x: number, z: number, address: string, bearing: number, tenants: Tenant[], finish?: Finish][];
}

const districts = {
  lake: () => import('../data/districts/lake.json'),
  river: () => import('../data/districts/river.json'),
  spa: () => import('../data/districts/spa.json'),
  west: () => import('../data/districts/west.json'),
};

/** Apply once per decoded course, before building spatial indices or exporting the adapted map. */
export async function dressDistrict(pack: Pack) {
  const read = districts[pack.key as keyof typeof districts];
  if (!read) return;
  const data = (await read()).default as unknown as District;
  const { houses } = pack;
  // The small overlay is keyed to this version of the survey. Never transfer a name by index to another survey.
  if (houses.length !== data.baseCount || data.adjust.some(([i, x, z]) => Math.abs(houses[i].x - x) > 0.51 || Math.abs(houses[i].z - z) > 0.51)) {
    console.warn('District and building survey differ', pack.key);
    return;
  }
  pack.gardens = data.gardens ?? [];
  for (const [i, name] of data.landmarks) pack.route.buildings[i][8] = name;
  for (const [i, , , kind, height, name] of data.adjust) {
    const h = houses[i];
    h.kind = kind;
    h.height = height;
    if (name) h.label = name;
  }
  for (const [x, z, a, w, d, height, kind, label] of data.infill) {
    const c = Math.cos(a),
      s = Math.sin(a);
    const ring = new Float32Array(8);
    for (let i = 0; i < 4; i++) {
      const u = (i === 0 || i === 3 ? -w : w) / 2,
        v = (i < 2 ? -d : d) / 2;
      ring[i * 2] = x + u * c + v * s;
      ring[i * 2 + 1] = z - u * s + v * c;
    }
    const h: House = { x, z, ring, height, kind, label, tone: [0.24, 0.26, 0.25], radius: Math.hypot(w, d) / 2, inferred: true };
    houses.push(h);
  }
  // A few roof traces run past parcel boundaries into the pavement. Update the
  // bounding circle too, as vegetation, traffic and the map all query this index.
  for (const [i, ...ring] of data.outlines ?? []) {
    const h = houses[i];
    const xs = ring.filter((_, j) => !(j % 2)), zs = ring.filter((_, j) => j % 2);
    h.x = (Math.min(...xs) + Math.max(...xs)) / 2;
    h.z = (Math.min(...zs) + Math.max(...zs)) / 2;
    h.radius = Math.max(...xs.map((x, k) => Math.hypot(x - h.x, zs[k] - h.z)));
    h.ring = Float32Array.from(ring);
    h.adjusted = true;
  }
  for (const [i, x, z, address, bearing, tenants, finish] of data.fronts) {
    houses[i].frontage = { x, z, address, bearing, tenants, finish };
  }
}
