import { CanvasTexture, LinearFilter, LinearMipmapLinearFilter } from 'three';
import { hash2 } from '../engine/noise';
import { isUrbanStyle, type MapRoute } from '../game/route';
import { HouseKind, type House, type Lane, type Pack, type Patch, type Season } from './pack';
import type { Lot } from './land';

export const TILE = 256;
const key = (cx: number, cz: number) => (cx + 512) * 1024 + cz + 512;

function bounds(points: ArrayLike<number>) {
  let x0 = 1e9,
    z0 = 1e9,
    x1 = -1e9,
    z1 = -1e9;
  for (let i = 0; i < points.length; i += 2) {
    x0 = Math.min(x0, points[i]);
    x1 = Math.max(x1, points[i]);
    z0 = Math.min(z0, points[i + 1]);
    z1 = Math.max(z1, points[i + 1]);
  }
  return [x0, z0, x1, z1];
}

/** Features bucketed by 256 m tile. */
export class TileIndex {
  readonly houses = new Map<number, House[]>();
  readonly lanes = new Map<number, Lane[]>();
  readonly patches = new Map<number, Patch[]>();
  readonly lots = new Map<number, Lot[]>();

  constructor(pack: Pack) {
    const put = <T>(map: Map<number, T[]>, item: T, [x0, z0, x1, z1]: number[], margin: number) => {
      for (let c = Math.floor((x0 - margin) / TILE); c <= Math.floor((x1 + margin) / TILE); c++)
        for (let r = Math.floor((z0 - margin) / TILE); r <= Math.floor((z1 + margin) / TILE); r++) {
          const k = key(c, r),
            list = map.get(k);
          if (list) list.push(item);
          else map.set(k, [item]);
        }
    };
    for (const h of pack.houses) put(this.houses, h, [h.x - h.radius, h.z - h.radius, h.x + h.radius, h.z + h.radius], 4);
    for (const l of pack.lanes) put(this.lanes, l, bounds(l.points), l.width / 2 + 2);
    for (const p of pack.patches) put(this.patches, p, bounds(p.ring), 1);
    for (const p of pack.lots) put(this.lots, p, [p.x0, p.z0, p.x1, p.z1], 2);
  }

  at<T>(map: Map<number, T[]>, x: number, z: number): T[] {
    return map.get(key(Math.floor(x / TILE), Math.floor(z / TILE))) ?? [];
  }
}

const PATCH: Record<number, [string, number]> = {
  0: ['112,112,114', 0.92], // car park
  1: ['112,138,82', 0.9], // pitch
  2: ['176,128,98', 0.9], // playground
  3: ['190,172,142', 0.55], // school yard
  4: ['210,214,210', 0.4],
  5: ['120,132,84', 0.4], // garden
  6: ['110,146,74', 0.75], // golf green
  7: ['222,206,170', 0.95], // bunker
  8: ['122,150,84', 0.55], // fairway
  9: ['178,170,160', 0.9], // plaza
  10: ['168,96,76', 0.9], // running track
  11: ['134,142,96', 0.4],
  12: ['150,144,134', 0.7],
  13: ['208,194,160', 0.8],
  14: ['124,142,92', 0.25],
};

const trace = (g: CanvasRenderingContext2D, points: ArrayLike<number>, close: boolean) => {
  g.beginPath();
  g.moveTo(points[0], points[1]);
  for (let i = 2; i < points.length; i += 2) g.lineTo(points[i], points[i + 1]);
  if (close) g.closePath();
};

export interface Painted {
  texture: CanvasTexture;
  /** One byte per 2 m cell: 1 where plants may grow. */
  soil: Uint8Array;
}

export const SOIL_CELLS = TILE / 2;

/** Draw everything finer than a satellite pixel onto one terrain tile. */
export function paintTile(
  index: TileIndex,
  route: MapRoute,
  routeNear: number[],
  gardens: Pack['gardens'],
  x0: number,
  z0: number,
  pixels: number,
  season: Season,
  anisotropy: number,
  streets?: import('./side-streets').SideStreets,
): Painted {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = pixels;
  const g = canvas.getContext('2d')!,
    mask = document.createElement('canvas');
  mask.width = mask.height = SOIL_CELLS;
  const m = mask.getContext('2d', { willReadFrequently: true })!;
  for (const [c, n] of [
    [g, pixels],
    [m, SOIL_CELLS],
  ] as const) {
    c.scale(n / TILE, n / TILE);
    c.translate(-x0, -z0);
    c.lineJoin = c.lineCap = 'round';
  }
  const cx = x0 + 1,
    cz = z0 + 1,
    winter = season === 'winter',
    block = (points: ArrayLike<number>, width: number, close = false) => {
      trace(m, points, close);
      if (close) m.fill();
      if (width) {
        m.lineWidth = width;
        m.stroke();
      }
    };
  m.fillStyle = m.strokeStyle = '#fff';

  // Parcel borders underneath surveyed features, lane paint and doors.
  for (const lot of index.at(index.lots, cx, cz)) {
    const { use, ring } = lot;
    if (use === 'paddy' || use === 'crop' || use === 'orchard') {
      planted(g, lot, season, pixels);
      if (use === 'paddy') block(ring, 0, true);
    } else if (use === 'shop' || use === 'parking' || use === 'fuel' || use === 'factory') {
      trace(g, ring, true);
      g.fillStyle = use === 'shop' ? 'rgba(160,154,146,.74)' : use === 'factory' ? 'rgba(125,127,132,.64)' : 'rgba(102,105,111,.9)';
      g.fill();
      block(ring, 0, true);
      if (use === 'parking') parkingBays(g, ring);
    } else {
      trace(g, ring, true);
      g.fillStyle =
        use === 'school'
          ? 'rgba(171,155,126,.61)'
          : use === 'residence' && season !== 'winter'
            ? 'rgba(114,139,81,.7)'
            : season === 'winter'
              ? 'rgba(134,121,93,.24)'
              : 'rgba(90,130,61,.27)';
      g.fill();
      if (use === 'school' || use === 'residence') {
        g.strokeStyle = 'rgba(192,186,171,.75)';
        g.lineWidth = 1.6;
        g.stroke();
      }
    }
  }

  // Dark soil and a narrow kerb under the borders, before roads and footpaths.
  for (const [x, z, a, len, name] of gardens) {
    const margin = (TILE + len) * 0.5 + 5;
    if (Math.abs(x - x0 - TILE * 0.5) > margin || Math.abs(z - z0 - TILE * 0.5) > margin) continue;
    g.save();
    g.translate(x, z);
    g.rotate(-a);
    g.fillStyle = 'rgba(169,160,142,.87)';
    g.fillRect(-len * 0.5, -1.34, len, 2.68);
    g.fillStyle = season === 'winter' ? 'rgba(109,91,74,.67)' : 'rgba(59,78,36,.87)';
    g.fillRect(-len * 0.5 + 0.11, -1.16, len - 0.22, 2.32);
    if (name) {
      g.fillStyle = '#a89f93';
      g.fillRect(-5.55, -1.36, 11.1, 3.4);
    }
    g.restore();
  }

  for (const { kind, ring } of index.at(index.patches, cx, cz)) {
    const [color, alpha] = PATCH[kind] ?? PATCH[3];
    trace(g, ring, true);
    g.fillStyle = `rgba(${color},${alpha})`;
    g.fill();
    if (kind === 1 || kind === 10) {
      g.strokeStyle = 'rgba(236,236,226,.75)';
      g.lineWidth = 0.55;
      g.stroke();
    }
    if (kind !== 5 && kind !== 14 && kind !== 8 && kind !== 11) block(ring, 0, true);
    if (kind === 0) parkingBays(g, ring);
  }

  // Front courts and paths belong to the hand-modelled landmarks. They are
  // deliberately separate from the mapped lanes and inherit the grade of the ground.
  for (const [x, , z, a, w, d, , kind, name] of route.pack.route.buildings) {
    const isSchool = kind === 'school' && name.endsWith('학교'),
      library = kind === 'library';
    if (!isSchool && !library && kind !== 'hotel') continue;
    if (x < x0 - 140 || x > x0 + TILE + 140 || z < z0 - 140 || z > z0 + TILE + 140) continue;
    const sin = Math.sin(a),
      cos = Math.cos(a);
    const rect = (u: number, v: number, wide: number, deep: number, color: string) => {
      const path: number[] = [];
      for (const [i, j] of [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ]) {
        const dx = u + (i * wide) / 2,
          dz = v + (j * deep) / 2;
        path.push(x + dx * cos + dz * sin, z - dx * sin + dz * cos);
      }
      trace(g, path, true);
      g.fillStyle = color;
      g.fill();
      block(path, 0.45, true);
    };
    rect(0, 3, w + 1, d + 12, library ? '#b2a596' : '#9b958b');
    if (route.key === 'west' && (library || isSchool)) {
      const reach = library ? 56 : name.includes('중학교') ? 57 : 39;
      const mid = (reach + d / 2) / 2;
      rect(0, mid, 6.5, reach - d / 2, '#baada1');
      for (const side of [-1, 1]) rect(side * 3, mid, 0.36, reach - d / 2, '#e6dcd1');
      if (library) {
        rect(-12, 31, 12, 29, '#6b6d70');
        for (let n = 0; n < 10; n++) rect(-15, 19 + n * 2.59, 5, 0.23, '#eae7df');
        rect(-6, 24, 12, 3.65, '#b5a999');
        rect(-11.9, 48.4, 6.4, 13.7, '#757779');
        rect(0, 49, 32, 2.7, '#bcb5a9');
      } else if (name.includes('중학교')) {
        rect(1, -29, 63, 34, '#5c804a');
        for (const side of [-1, 1]) {
          rect(1, -29 + side * 15, 54, 0.38, '#ddd8c3');
          rect(1 + side * 27, -29, 0.38, 30, '#ddd8c3');
        }
        rect(1, -29, 0.35, 30, '#ddd8c3');
        rect(0, 39, 93, 2.7, '#bcab94');
      }
    }
  }

  // Paved yards and the damp, shaded ground against the walls.
  for (const h of index.at(index.houses, cx, cz)) {
    const yard = h.kind === HouseKind.Greenhouse ? 0.4 : h.kind === HouseKind.House || h.kind === HouseKind.Barn ? 2.4 : 5;
    trace(g, h.ring, true);
    g.lineWidth = yard * 2;
    g.strokeStyle = h.kind === HouseKind.Factory ? 'rgba(142,140,136,.62)' : 'rgba(150,144,134,.6)';
    g.stroke();
    g.lineWidth = 1.5;
    g.strokeStyle = 'rgba(70,66,60,.55)';
    g.stroke();
    block(h.ring, yard * 1.3, true);
  }

  const lanes = index.at(index.lanes, cx, cz).filter((l) => !l.tunnel);
  for (const l of lanes) {
    if (l.kind > 9 && l.kind !== 15) continue;
    trace(g, l.points, false);
    g.lineWidth = l.width + (l.kind < 6 ? 2.6 : 1.7);
    g.strokeStyle = l.kind === 15 ? 'rgba(128,120,110,.95)' : l.kind < 6 ? 'rgba(150,146,138,.8)' : 'rgba(140,130,110,.5)';
    g.stroke();
    block(l.points, l.width + 1.8);
  }
  for (const l of lanes) {
    trace(g, l.points, false);
    g.lineWidth = l.width;
    const shade = Math.round(hash2(l.points[0], l.points[1]) * 16);
    if (l.kind < 9) g.strokeStyle = `rgb(${92 + shade},${93 + shade},${96 + shade})`;
    else if (l.kind === 9) g.strokeStyle = hash2(l.points[1], 7) > 0.45 ? 'rgba(178,172,160,.92)' : 'rgba(158,138,108,.85)';
    else if (l.kind === 12) g.strokeStyle = 'rgba(124,92,84,.95)';
    else if (l.kind === 15) {
      g.strokeStyle = 'rgba(92,82,74,1)';
      g.setLineDash([0.35, 0.35]);
      g.lineCap = 'butt';
      g.lineWidth = 2.6;
    } else g.strokeStyle = 'rgba(168,150,122,.8)';
    g.stroke();
    g.setLineDash([]);
    g.lineCap = 'round';
    if (l.kind > 8) block(l.points, l.width + 0.6);
  }
  for (const l of lanes) {
    if (l.kind > 5 || l.width < 5.5) continue;
    trace(g, l.points, false);
    g.lineCap = 'butt';
    g.lineWidth = 0.34;
    g.strokeStyle = 'rgba(214,170,62,.95)';
    g.stroke();
    if (l.width > 8) {
      g.lineWidth = l.width - 0.8;
      g.strokeStyle = 'rgba(235,235,228,.8)';
      g.globalCompositeOperation = 'source-over';
      // Edge lines: outline of a slightly narrower stroke.
      for (const side of [-1, 1]) offsetLine(g, l.points, side * (l.width / 2 - 0.45), 0.28);
    }
    g.lineCap = 'round';
  }

  if (streets) for (const street of streets.list.values()) {
    trace(g, street.path, false);
    g.lineWidth = street.width + 3.8;
    g.strokeStyle = 'rgba(159,151,140,.9)';
    g.stroke();
    block(street.path, street.width + 5);
  }

  // Dusty verge beside the driven road.
  if (routeNear.length) {
    for (const [from, to] of runs(routeNear, route.length)) {
      const p = route.at(from);
      if (p.span) continue;
      const line: number[] = [];
      for (let s = from; s <= to; s += 4) {
        const q = route.points[s % route.length];
        line.push(q.x, q.z);
      }
      if (line.length < 4) continue;
      trace(g, line, false);
      const town = isUrbanStyle(p.style);
      g.lineWidth = 2 * p.half + (town ? 9 : 5.4);
      g.strokeStyle = town ? 'rgba(150,146,138,.7)' : winter ? 'rgba(150,138,116,.5)' : 'rgba(146,132,104,.5)';
      g.stroke();
      block(line, 2 * p.half + (town ? 8.6 : 3.2));
    }
  }

  const raw = m.getImageData(0, 0, SOIL_CELLS, SOIL_CELLS).data,
    soil = new Uint8Array(SOIL_CELLS * SOIL_CELLS);
  for (let i = 0; i < soil.length; i++) soil[i] = raw[4 * i + 3] > 40 ? 0 : 1;

  const texture = new CanvasTexture(canvas);
  texture.premultiplyAlpha = true;
  texture.flipY = false;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.magFilter = LinearFilter;
  texture.anisotropy = anisotropy;
  return { texture, soil };
}

/** Consecutive stretches of route metres (sampled every 4 m) with one road style. */
function runs(near: number[], length: number) {
  const out: [number, number][] = [];
  for (const s of near) {
    const last = out[out.length - 1];
    if (last && s - last[1] <= 8 && s - last[0] < 60) last[1] = s;
    else out.push([last && s - last[1] <= 8 ? last[1] : s, s]);
  }
  for (const r of out) r[1] = Math.min(r[1] + 4, r[0] + length);
  return out;
}

function offsetLine(g: CanvasRenderingContext2D, p: ArrayLike<number>, by: number, width: number) {
  g.beginPath();
  for (let i = 0; i < p.length; i += 2) {
    const a = Math.max(0, i - 2),
      b = Math.min(p.length - 2, i + 2),
      dx = p[b] - p[a],
      dz = p[b + 1] - p[a + 1],
      w = Math.hypot(dx, dz) || 1;
    g.lineTo(p[i] - (dz / w) * by, p[i + 1] + (dx / w) * by);
  }
  g.lineWidth = width;
  g.stroke();
}

/** Rice paddies are grey-green at transplanting, green in summer and straw-coloured at harvest. */
function planted(g: CanvasRenderingContext2D, lot: Lot, season: Season, pixels: number) {
  const { x0, z0, x1, z1, ring, angle, use } = lot;
  const variation = hash2(Math.round(ring[0]), Math.round(ring[1]));
  const row =
    use === 'paddy'
      ? ['#80938b', '#688837', '#bb8f39', '#9f8871']
      : use === 'crop'
        ? ['#976e4a', '#537130', '#916d44', '#90795c']
        : ['#839b53', '#547536', '#997d4c', '#927956'];
  trace(g, ring, true);
  g.save();
  g.fillStyle = row[season === 'spring' ? 0 : season === 'summer' ? 1 : season === 'autumn' ? 2 : 3];
  g.globalAlpha = (use === 'paddy' ? 0.53 : use === 'orchard' ? 0.18 : 0.28) + variation * 0.16;
  g.fill();
  // Narrow earthen levees. Each row starts in world space so there are no seams at a tile edge.
  g.globalAlpha = 0.62;
  g.strokeStyle = season === 'summer' ? '#817949' : '#997f58';
  g.lineWidth = use === 'paddy' ? 1.32 : 0.82;
  g.stroke();
  if (pixels >= 512 && use !== 'orchard') {
    g.clip();
    const reach = Math.hypot(x1 - x0, z1 - z0) / 2;
    g.translate((x1 + x0) / 2, (z1 + z0) / 2);
    g.rotate(angle);
    g.lineCap = 'butt';
    g.strokeStyle = season === 'spring' && use === 'paddy' ? '#cedbac' : '#402912';
    g.globalAlpha = use === 'paddy' ? 0.17 : 0.29;
    g.lineWidth = use === 'paddy' ? 0.28 : 0.46;
    g.beginPath();
    const rowGap = use === 'paddy' ? 1.35 : 1.63 + variation * 0.8;
    for (let row = -reach; row < reach; row += rowGap) {
      g.moveTo(-reach, row);
      g.lineTo(reach, row);
    }
    g.stroke();
  }
  g.restore();
}

function parkingBays(g: CanvasRenderingContext2D, ring: Float32Array) {
  // Bays follow the longest side.
  let best = 0,
    ux = 1,
    uz = 0;
  for (let i = 0; i < ring.length; i += 2) {
    const j = (i + 2) % ring.length,
      dx = ring[j] - ring[i],
      dz = ring[j + 1] - ring[i + 1],
      w = Math.hypot(dx, dz);
    if (w > best) {
      best = w;
      ux = dx / w;
      uz = dz / w;
    }
  }
  const [x0, z0, x1, z1] = bounds(ring),
    cx = (x0 + x1) / 2,
    cz = (z0 + z1) / 2,
    reach = Math.hypot(x1 - x0, z1 - z0) / 2;
  g.save();
  trace(g, ring, true);
  g.clip();
  g.strokeStyle = 'rgba(232,232,224,.8)';
  g.lineWidth = 0.2;
  g.beginPath();
  for (let row = -reach + 3; row < reach; row += 16)
    for (let s = -reach; s < reach; s += 2.5) {
      const px = cx + ux * s - uz * row,
        pz = cz + uz * s + ux * row;
      g.moveTo(px, pz);
      g.lineTo(px - uz * 5, pz + ux * 5);
    }
  g.stroke();
  g.restore();
}
