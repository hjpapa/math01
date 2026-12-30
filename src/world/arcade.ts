import type { Finish, Tenant } from './district';
import { WINDOW, type ShopSigns, type Wall } from './frontage';
import { windowKind } from './shop-window';
import type { Ground } from './ground';
import type { House } from './pack';
import { Skin } from './skins';
import type { Masonry } from './town';

type Triple = [number, number, number];
type Cladding = { wall: Triple; pier: Triple; trim: Triple; bays: number; sill: number };
const finishes: Record<Finish, Cladding> = {
  brick: { wall: [0.37, 0.17, 0.105], pier: [0.5, 0.265, 0.17], trim: [0.128, 0.11, 0.096], bays: 3.25, sill: 0.63 },
  sand: { wall: [0.86, 0.775, 0.64], pier: [0.64, 0.5, 0.38], trim: [0.27, 0.225, 0.19], bays: 3.6, sill: 0.48 },
  ink: { wall: [0.124, 0.126, 0.14], pier: [0.08, 0.084, 0.096], trim: [0.34, 0.29, 0.22], bays: 4.2, sill: 0.41 },
  slate: { wall: [0.5, 0.53, 0.52], pier: [0.22, 0.25, 0.27], trim: [0.12, 0.14, 0.155], bays: 3.9, sill: 0.32 },
  glass: { wall: [0.43, 0.51, 0.54], pier: [0.72, 0.73, 0.715], trim: [0.13, 0.19, 0.22], bays: 2.85, sill: 0.12 },
};
const steel: Triple = [0.58, 0.6, 0.59],
  charcoal: Triple = [0.055, 0.062, 0.068],
  ivory: Triple = [0.94, 0.9, 0.83];

/** Local axes are metres to the right as seen from the street, up from the shop floor, out towards the street. */
class Face {
  readonly angle: number;
  constructor(
    readonly mesh: Masonry,
    readonly e: Wall,
    readonly floor: number,
    readonly seed: number,
  ) {
    this.angle = Math.atan2(e.nx, e.nz);
  }

  point(u: number, y: number, v: number): Triple {
    const { a, nx, nz } = this.e;
    return [a.x + nz * u + nx * v, this.floor + y, a.y - nx * u + nz * v];
  }

  box(u: number, y: number, v: number, w: number, h: number, d: number, tint: Triple, layer: number = Skin.Plaster) {
    const [x, base, z] = this.point(u, y, v);
    this.mesh.box(x, base, z, w, h, d, this.angle, tint, layer);
  }

  sheet(l: number, r: number, y: number, top: number, v: number, tint: Triple, skin: number = Skin.Plaster, repeats = 1, uvTop = 1, uvBottom = 0) {
    this.mesh.quad(
      this.point(l, y, v),
      this.point(r, y, v),
      this.point(r, top, v),
      this.point(l, top, v),
      [0, uvBottom, repeats, uvTop],
      skin,
      1,
      tint,
      this.seed,
    );
  }
}

/** Door sills stay level while Wonang-gil descends about a metre per shop block. */
function steps(face: Face, terrain: Ground, centre: number, width: number) {
  const [x, y, z] = face.point(centre, 0.14, 1.1);
  const drop = y - terrain.height(x, z);
  if (drop < 0.23) return;
  const count = Math.min(4, Math.ceil(drop / 0.183) - 1);
  for (let i = 1; i <= count; i++) {
    const top = 0.14 - (drop * i) / (count + 1),
      v = 0.44 + i * 0.29;
    face.box(centre, -drop - 0.24, v, width, top + drop + 0.21, 0.31, [0.34, 0.32, 0.295]);
    face.box(centre, top - 0.034, v, width + 0.025, 0.034, 0.324, [0.57, 0.55, 0.51]);
    face.box(centre, top, v + 0.115, width - 0.08, 0.006, 0.024, charcoal);
  }
}

/** Separate an upper-floor entrance from the retail bays, with a double door, canopy and address plate. */
function lobby(face: Face, terrain: Ground, signs: ShopSigns, address: string, building: string, mid: number, w: number) {
  const l = mid - w / 2,
    r = l + w;
  face.box(mid, -0.7, 0.29, w, 0.83, 0.6, steel);
  face.sheet(l, r, 0.13, 3.86, 0.03, steel, Skin.Office);
  for (const u of [l + 0.04, mid, r - 0.04]) face.box(u, 0, 0.075, 0.1, 3.97, 0.13, charcoal);
  for (const s of [-1, 1]) {
    face.box(mid + s * 0.145, 0.85, 0.17, 0.046, 0.85, 0.074, steel);
    face.sheet(mid + (s < 0 ? -w / 2 + 0.12 : 0.08), mid + (s < 0 ? -0.08 : w / 2 - 0.12), 1.21, 1.36, 0.09, ivory);
  }
  face.box(mid, 2.72, 0.72, w + 0.1, 0.16, 1.5, charcoal);
  face.box(mid, 2.83, 1.43, w + 0.14, 0.09, 0.13, steel);
  face.box(mid, 2.9, 0.09, w, 1.16, 0.2, charcoal);
  if (building) signs.panel(face.mesh, face.e, building, mid, face.floor + 2.18, w - 0.18, 0.47, 0.19);
  signs.panel(face.mesh, face.e, address, mid, face.floor + 3.04, 1.43, 0.83, 0.22, true);
  steps(face, terrain, mid, w);
}

/** A few freestanding menu boards add depth between the glass and the public footway. */
function menu(face: Face, terrain: Ground, u: number, accent: Triple) {
  const [x, , z] = face.point(u, 0, 1.1);
  const y = terrain.height(x, z) - face.floor;
  face.box(u, y - 0.13, 1.09, 0.66, 0.2, 0.48, charcoal);
  face.box(u, y, 1.09, 0.057, 0.55, 0.055, steel);
  face.box(u, y + 0.29, 1.09, 0.68, 0.94, 0.08, charcoal);
  face.sheet(u - 0.31, u + 0.31, y + 0.33, y + 1.19, 1.14, ivory);
  face.sheet(u - 0.31, u + 0.31, y + 1.04, y + 1.19, 1.15, accent);
  for (const v of [y + 0.39, y + 0.61, y + 0.83]) {
    face.sheet(u - 0.265, u - 0.067, v, v + 0.155, 1.151, accent);
    for (const j of [0, 1, 2]) face.sheet(u, u + (j === 2 ? 0.14 : 0.246), v + j * 0.057, v + j * 0.057 + 0.02, 1.151, charcoal);
  }
}

/** Stair head, access door and a bank of ventilated units on a waterproofed roof. */
function roof(face: Face, h: House, skin: Cladding) {
  const { a, nx, nz } = face.e;
  const u = (h.x - a.x) * nz - (h.z - a.y) * nx;
  const v = (h.x - a.x) * nx + (h.z - a.y) * nz;
  const y = h.height + 0.12;
  face.box(u, y, v, 3.96, 2.76, 3.46, skin.pier, Skin.Stone);
  face.box(u, y + 2.76, v, 4.23, 0.18, 3.76, skin.trim);
  face.box(u - 0.41, y, v + 1.76, 1.21, 2.17, 0.112, charcoal);
  face.box(u - 0.41, y, v + 1.82, 1.06, 2.09, 0.025, steel);
  face.box(u - 0.41, y + 2.27, v + 2.01, 1.68, 0.11, 0.65, steel);
  for (let i = 0; i < 5; i++) face.box(u + 1.04, y + 1.44 + i * 0.125, v + 1.78, 0.84, 0.066, 0.155, charcoal);
  if (u < 5 || face.e.length - u < 5 || v > -4) return;
  const side = face.seed % 2 ? 1 : -1;
  face.box(u + 2.88 * side, y + 0.15, v, 1.93, 0.28, 0.34, steel);
  for (let k = 0; k < (h.height > 14 ? 3 : 2); k++) {
    const x = u + 3.92 * side,
      z = v + 1.43 - k * 1.38;
    face.box(x, y, z, 1.48, 0.17, 1.29, skin.trim);
    face.box(x, y + 0.17, z, 1.32, 0.98, 1.15, ivory);
    face.box(x, y + 1.16, z, 1.16, 0.048, 0.98, charcoal);
    for (let j = -2; j < 3; j++) face.box(x, y + 1.21, z + j * 0.196, 1.14, 0.026, 0.06, steel);
  }
}

function entrance(face: Face, terrain: Ground, signs: ShopSigns, tenant: Tenant, mid: number, cell: number, index: number) {
  const { e, mesh, floor, seed } = face;
  const [name, use] = tenant;
  const l = mid - cell * 0.5 + 0.08,
    r = mid + cell * 0.5 - 0.08,
    span = r - l;
  const wide = span > 8.3,
    sash = (seed + index) % 3 === 2 ? steel : charcoal;
  const accent = signs.tint(name),
    canopy = use === 'cafe' || (use === 'food' && (seed + index) % 3 === 0);
  const band = wide || name.length >= 6 ? 1.22 : 1.09,
    head = 4.055 - band;

  face.box(mid, -0.55, 0.27, span + 0.08, 0.64, 0.62, [0.33, 0.315, 0.28]);
  face.box(mid, 0.074, 0.28, span + 0.1, 0.064, 0.62, [0.55, 0.52, 0.48]);

  // Door jambs, full-height window bars and an offset steel pull.
  const unit = wide ? span / 2 : span;
  for (let i = 0; i < (wide ? 2 : 1); i++) {
    const u = l + unit * i;
    steps(face, terrain, u + unit * 0.8, Math.min(unit * 0.38, 1.87));
    const art = signs.windows[windowKind(name, use, seed + index + i)];
    mesh.quad(
      face.point(u, 0.14, 0.028),
      face.point(u + unit, 0.14, 0.028),
      face.point(u + unit, head, 0.028),
      face.point(u, head, 0.028),
      art,
      WINDOW,
      1,
      ivory,
      seed,
    );
    for (const k of [0.04, 0.34, 0.665, 0.94]) face.box(u + k * unit, 0.14, 0.072, 0.063, head - 0.14, 0.096, sash);
    face.box(u + 0.886 * unit, 0.98, 0.137, 0.045, 0.72, 0.082, steel);
    face.box(u + unit * 0.34, 0.16, 0.09, unit * 0.62, 0.2, 0.16, sash);
    if (use === 'store' || use === 'mart' || use === 'clinic' || name === '클린세탁소') {
      for (const [y, h, tone] of [
        [0.93, 0.16, accent],
        [1.12, 0.055, ivory],
      ] as const)
        face.sheet(u + 0.05 * unit, u + 0.925 * unit, y, y + h, 0.13, tone);
    } else if (span > 4.25 && (seed + index + i) % 2) {
      // A paper notice behind the window.
      const x = u + unit * 0.145;
      face.sheet(x - 0.26, x + 0.26, 0.93, 1.66, 0.068, ivory);
      face.sheet(x - 0.22, x + 0.22, 1.18, 1.6, 0.077, accent);
      for (const y of [1.04, 1.1]) face.sheet(x - 0.19, x + 0.17, y, y + 0.025, 0.077, charcoal);
    }
  }
  if (span > 4.4 && (use === 'food' || use === 'cafe') && (index + seed) % 2) menu(face, terrain, l + 0.92, accent);
  face.box(mid, head - 0.105, 0.09, span, 0.11, 0.17, sash);
  face.box(l, 0, 0.105, 0.2, 4.14, 0.23, sash);
  if (canopy && span > 3.25) {
    const shade = use === 'cafe' ? ([0.055, 0.102, 0.114] as Triple) : accent;
    const y = head - 0.34;
    mesh.quad(
      face.point(l, y, 1.24),
      face.point(r, y, 1.24),
      face.point(r, head - 0.04, 0.17),
      face.point(l, head - 0.04, 0.17),
      [0, 0, span / 3, 0.28],
      Skin.Plaster,
      1,
      shade,
      seed,
    );
    face.box(mid, y - 0.155, 1.21, span, 0.167, 0.075, shade);
    face.sheet(l, r, y - 0.14, y - 0.116, 1.257, ivory);
    for (const x of [l + 0.14, r - 0.14]) face.box(x, y - 0.064, 0.63, 0.067, 0.065, 1.1, charcoal);
  }
  signs.panel(mesh, e, name, mid, floor + head, span - 0.1, band, 0.29);
  if (span > 4 && ((index + seed) % 3 === 0 || use === 'store')) {
    // A separate small window decal, centred away from the door.
    signs.panel(mesh, e, name, l + 0.485 * unit, floor + 1.58, Math.min(1.55, unit * 0.24), 0.34, 0.071, true);
  }
}

/** Commercial blocks measured in plan. Heights and finishes are visual estimates. */
export function arcade(
  mesh: Masonry,
  h: House,
  edges: Wall[],
  street: Wall,
  floor: number,
  foot: number,
  seed: number,
  signs: ShopSigns,
  terrain: Ground,
) {
  const { address, finish, tenants } = h.frontage;
  const skin = finishes[finish],
    glazed = finish === 'glass';
  const levels = 1 + Math.round((h.height - 4.25) / 3.45),
    step = (h.height - 4.25) / (levels - 1);
  const on = (level: number) => tenants.filter((unit) => unit[2] === level);
  const ground = on(1);
  const hall = levels >= 3 && ground.length && tenants.length > ground.length && street.length > 14 ? Math.min(2.72, street.length * 0.15) : 0;
  const split = Math.ceil(ground.length / 2),
    cell = (street.length - 0.46 - hall) / Math.max(1, ground.length);
  const edgeOf = (i: number) => 0.23 + cell * i + (i >= split ? hall : 0);
  for (const e of edges) {
    const face = new Face(mesh, e, floor, seed),
      w = e.length,
      mid = w * 0.5;
    const primary = e === street,
      lateral = Math.abs(e.nx * street.nx + e.nz * street.nz) < 0.48;
    if (primary) roof(face, h, skin);
    face.box(mid, h.height + 0.12, -0.13, w, 0.91, 0.19, skin.wall);
    face.sheet(0, w, foot - floor, 0, 0, skin.trim, Skin.Plaster, w / 3.5);
    face.sheet(0, w, 0, h.height, 0, skin.wall, finish === 'brick' ? Skin.Brick : Skin.Stone, w / 4, h.height / 3.6);
    if (w < 2.65) continue;
    const returns = lateral && w > 4.6,
      active = primary || returns;
    const bays = Math.max(1, Math.round((w - 0.65) / (active ? skin.bays : 4.6)));
    const bay = (w - 0.62) / bays;
    if (primary && ground.length) {
      ground.forEach((t, i) => entrance(face, terrain, signs, t, edgeOf(i) + 0.5 * cell, cell, i));
      if (hall) lobby(face, terrain, signs, address, h.label, edgeOf(split) - hall / 2, hall);
    } else if (returns && ground.length) {
      // The end unit wraps around the corner. This face is visible on approach.
      const left = e.b === street.a,
        name = ground[left ? 0 : ground.length - 1][0];
      const span = Math.min(8, w - 0.65);
      face.sheet(0.27, w - 0.27, 0.31, 2.84, 0.025, ivory, Skin.Office, bays);
      signs.panel(mesh, e, name, left ? w - 0.28 - span / 2 : span / 2 + 0.28, floor + 2.94, span - 0.12, 1.08, 0.22);
      if (w > 10) face.box(left ? 1 : w - 1, 0.2, 0.095, 1.65, 2.68, 0.17, skin.pier, Skin.Shutter);
    } else {
      face.sheet(0.3, w - 0.3, 0.08, 4, 0.025, skin.wall, Skin.Lobby, Math.max(1, Math.round(w / 7)));
    }
    if (primary && !hall) signs.panel(mesh, e, address, 0.64, floor + 1.93, 0.78, 0.46, 0.3, true);
    face.box(mid, 4.11, 0.16, w + 0.07, 0.166, 0.45, skin.trim);

    for (let level = 2; level <= levels; level++) {
      const base = 4.25 + (level - 2) * step,
        top = base + step,
        occupants = on(level);
      const hasSigns = primary && occupants.length > 0;
      const ledge = base + skin.sill,
        head = top - (hasSigns ? 1.03 : glazed ? 0.13 : 0.44);
      face.sheet(0.31, w - 0.31, ledge, head, 0.027, glazed ? steel : skin.wall, Skin.Office + (glazed ? 1 : 0), bays);
      if (active) {
        face.box(mid, ledge - 0.115, 0.078, w, 0.119, 0.246, skin.pier);
        face.box(mid, top - 0.138, 0.115, w + 0.13, 0.144, 0.32, skin.trim);
        if (!glazed && bay > 1.5) {
          const k = (level * 7 + seed) % bays;
          face.sheet(0.43 + k * bay, 0.19 + (k + 1) * bay, head - (head - ledge) * 0.49, head - 0.17, 0.047, [0.51, 0.54, 0.54], Skin.Film);
        }
      }
      if (hasSigns) {
        const cell = Math.min(9.4, (w - 0.62) / occupants.length);
        for (const [i, [name]] of occupants.entries()) {
          const size = Math.min(cell - 0.19, Math.max(3.2, name.length * 1.6));
          const u = mid + (i + (1 - occupants.length) / 2) * cell;
          signs.panel(mesh, e, name, u, floor + top - 1.085, size, 0.87, 0.32);
        }
      }
    }
    if (active) {
      // Slab edges and the depth of the vertical piers break up reflections as the car passes.
      const stride = glazed || finish === 'brick' ? 1 : 2;
      for (let k = stride; k < bays; k += stride) face.box(0.31 + k * bay, 4.25, 0.094, glazed ? 0.091 : 0.24, h.height - 4.25, 0.216, skin.pier);
      for (const u of [0.126, w - 0.126]) face.box(u, 0, 0.09, 0.32, h.height + 1, 0.28, skin.pier);
      face.box(mid, h.height + 0.93, 0.015, w + 0.28, 0.18, 0.53, skin.trim);
    }
    if (!primary || w < 5.2) continue;
    if (ground.length) {
      const pick = ground.length === 1 ? [0] : ground.length === 2 ? [0, 1] : [0, 1, ground.length - 1];
      for (const i of pick) {
        const u = i === 0 ? 0.43 : i === ground.length - 1 ? w - 0.43 : edgeOf(i);
        signs.blade(mesh, e, ground[i][0], u, floor + 3.19, 3.06 + (i % 2) * 0.37, 0.83);
      }
    }
    for (let level = 2; level <= levels; level++) {
      const upstairs = on(level);
      if (!upstairs.length) continue;
      // Stagger projecting plates so a second-floor box clears the first-floor brackets.
      const u = level % 2 ? w - 0.43 : level === 2 && ground.length ? Math.min(w * 0.2, 1.79) : 0.43;
      signs.blade(mesh, e, upstairs[0][0], u, floor + 4.55 + (level - 2) * step, step - 0.6, 0.78);
    }
    if (!glazed && w > 8) {
      // A wall-mounted condenser with louvres, copper pipe cover and brackets.
      const u = w - 2.05,
        y = 4.48;
      face.box(u, y, 0.337, 1.16, 0.76, 0.62, ivory);
      face.box(u + 0.72, y - 0.12, 0.14, 0.095, 1.33, 0.08, steel);
      for (let j = 0; j < 6; j++) face.sheet(u - 0.48, u + 0.34, y + 0.096 + j * 0.096, y + 0.15 + j * 0.096, 0.656, charcoal);
      for (const du of [-0.41, 0.41]) face.box(u + du, y - 0.083, 0.318, 0.068, 0.085, 0.68, skin.trim);
    }
  }
  if (h.label) {
    // The top-floor tenant has its own sign immediately below the parapet.
    const span = Math.min(2 + 0.79 * h.label.length, street.length * 0.8);
    signs.panel(mesh, street, h.label, street.length / 2, floor + h.height + 0.07, span, 0.96, 0.34);
  }
  return skin.wall;
}

/** Low-rise blocks around Koaru's courtyard, including the long elevation beside the bus shelter. */
export function terraces(mesh: Masonry, h: House, edges: Wall[], floor: number, foot: number, seed: number, signs: ShopSigns, ground: Ground) {
  const clay: Triple = [0.34, 0.205, 0.155],
    limestone: Triple = [0.74, 0.715, 0.64],
    graphite: Triple = [0.11, 0.122, 0.14];
  const storeys = Math.max(2, Math.round(h.height / 2.85)),
    step = h.height / storeys;
  const near = ground.passes(h.x, h.z)[0];
  const closest = near && near.out < 18;
  for (const e of edges) {
    const face = new Face(mesh, e, floor, seed),
      w = e.length,
      mid = w * 0.5;
    const frontage = w > 14;
    face.sheet(0, w, foot - floor, 0, 0, graphite, Skin.Plaster, w / 4);
    face.sheet(0, w, 0, h.height, 0, frontage ? limestone : clay, frontage ? Skin.Stone : Skin.Brick, w / 3.8, storeys);
    if (w < 2.3) continue;
    face.box(mid, h.height - 0.19, 0.075, w + 0.45, 0.315, 0.64, graphite);
    face.box(mid, h.height + 0.97, 0.05, w + 0.1, 0.105, 0.27, limestone);
    if (!frontage) {
      const width = Math.min(1.83, w * 0.32);
      face.box(w * 0.22, -0.18, 0.075, width + 0.4, h.height + 1, 0.3, graphite);
      face.sheet(w * 0.22 - width / 2, w * 0.22 + width / 2, 0.42, h.height - 0.36, 0.245, steel, Skin.Office, 1, storeys);
      if (closest && signs && w > 6) signs.panel(mesh, e, h.label, w * 0.67, floor + h.height - 6.6, w * 0.58, 1.12, 0.14, true);
      continue;
    }
    const count = Math.max(2, Math.round(w / 7.4)),
      unit = w / count;
    const road = closest && e.nx < 0;
    const balcony = road || e.nz > 0.4;
    for (let i = 0; i < count; i++) {
      const u = unit * (i + 0.5),
        pier = (i + 1) % 2 === 0;
      const left = i * unit;
      face.box(left + 0.2, -0.26, 0.166, pier ? 0.6 : 0.34, h.height + 0.6, 0.525, pier ? clay : limestone);
      face.sheet(left + 0.4, left + unit - 0.15, 0, h.height - 0.13, 0.052, limestone, Skin.AptFront + ((i + seed) % 4), 2, storeys);
      if (!balcony) continue;
      const first = (i + seed) % 3 === 0 ? 2 : 1;
      for (let k = first; k < storeys; k += road ? 1 : 2) {
        const y = k * step,
          width = unit * (k === storeys - 1 || !pier ? 0.89 : 0.68);
        const depth = (k === storeys - 1 ? 1.22 : 0.99) * (road ? 0.88 : 1);
        face.box(u, y - 0.18, depth * 0.5, width, 0.21, depth + 0.12, limestone);
        face.box(u, y + 0.93, depth, width, 0.075, 0.075, charcoal);
        face.sheet(u - width / 2, u + width / 2, y + 0.065, y + 0.927, depth - 0.026, [0.2, 0.265, 0.285], Skin.Film, 2);
        if (road) {
          for (const dir of [-1, 1]) {
            face.box(u + dir * (width / 2 - 0.052), y, depth / 2, 0.114, 1.02, depth, graphite);
            face.box(u + dir * width * 0.174, y, depth, 0.05, 0.964, 0.045, charcoal);
          }
          if ((k + i) % 3 === 1) {
            const x = u + width * 0.27;
            face.box(x, y + 0.75, depth - 0.2, 1.28, 0.34, 0.32, clay);
            face.box(x, y + 1.01, depth - 0.2, 1.24, 0.32, 0.39, [0.112, 0.226, 0.06]);
          }
        }
      }
    }
    for (let i = 1; i < count; i += 3) {
      const x = i * unit;
      face.box(x, -0.76, 0.34, 1.64, h.height + 1.73, 0.85, graphite);
      face.sheet(x - 0.53, x + 0.53, 0.41, h.height - 0.5, 0.775, steel, Skin.Office, 1, storeys);
      face.box(x, 2.88, 0.75, 2.4, 0.18, 1.53, limestone);
    }
  }
  return graphite;
}
