import { unzlib } from 'fflate';
import { dressDistrict, type Frontage, type Garden } from './district';
import { readLand, type Lot } from './land';

export type Season = 'spring' | 'summer' | 'autumn' | 'winter';

/** Land cover classes written by tools/world/build.py. */
export const enum Cover {
  Open,
  Broadleaf,
  Conifer,
  Field,
  Paddy,
  Built,
  Water,
  Orchard,
  Reed,
  Lawn,
  Rock,
}

export const enum HouseKind {
  House,
  Villa,
  Apartment,
  Shop,
  Office,
  Factory,
  School,
  Public,
  Hotel,
  Greenhouse,
  Barn,
  Church,
  Shed,
}

export interface House {
  kind: HouseKind;
  height: number;
  /** Linear roof colour seen by the satellite. */
  tone: [number, number, number];
  label: string;
  inferred?: boolean;
  adjusted?: boolean;
  frontage?: Frontage;
  /** Counter-clockwise (seen from above, x right / z down) outline: x0, z0, x1, z1 … */
  ring: Float32Array;
  x: number;
  z: number;
  radius: number;
}

export interface Lane {
  kind: number;
  width: number;
  bridge: boolean;
  tunnel: boolean;
  name: string;
  points: Float32Array;
}

export interface Patch {
  kind: number;
  ring: Float32Array;
}

export interface WaterBody {
  level: number;
  rings: Float32Array[];
}

export type Span = [number, number, 'bridge' | 'arch' | 'dam' | 'tunnel' | 'pass', string];
export type Section = [number, string, number, number, string];

export interface RouteData {
  stops: [number, string, string][];
  sections: Section[];
  spans: Span[];
  branches: [number, number, number, number, string, number][];
  stopsigns: [number, number, string][];
  ramps: [number, number[]][];
  yards: [number, number, number, number, number, number, string][];
  buildings: [number, number, number, number, number, number, number, string, string][];
  locations: [number, number][];
}

export interface Grid {
  data: Int32Array;
  rows: number;
  cols: number;
  step: number;
}

export interface Pack {
  key: string;
  origin: [number, number];
  box: [number, number, number, number];
  levels: number[];
  scale: Record<Season, number>;
  path: number[];
  route: RouteData;
  ground: Grid;
  shore: Grid;
  body: Uint8Array;
  cover: Uint8Array;
  coverCols: number;
  coverRows: number;
  far: Grid & { x: number; z: number; size: number };
  houses: House[];
  lanes: Lane[];
  patches: Patch[];
  lots: Lot[];
  gardens: Garden[];
  water: WaterBody[];
  places: { peaks: [string, number, number, number][]; towers: number[][]; lines: number[][]; trees: number[] };
}

/** Zig-zag varint reader. */
class Reader {
  at = 0;
  constructor(private bytes: Uint8Array) {}
  next() {
    let value = 0,
      scale = 1,
      byte: number;
    do {
      byte = this.bytes[this.at++];
      value += (byte & 127) * scale;
      scale *= 128;
    } while (byte > 127);
    return value % 2 ? -(value + 1) / 2 : value / 2;
  }
}

function unpredict(bytes: Uint8Array, rows: number, cols: number) {
  const n = rows * cols,
    out = new Int32Array(n);
  for (let r = 0, i = 0; r < rows; r++)
    for (let c = 0; c < cols; c++, i++) {
      const raw = bytes[i] | (bytes[n + i] << 8),
        delta = (raw >> 1) ^ -(raw & 1);
      out[i] = delta + (c ? out[i - 1] : 0) + (r ? out[i - cols] : 0) - (r && c ? out[i - cols - 1] : 0);
    }
  return out;
}

const inflate = (bytes: Uint8Array) =>
  new Promise<Uint8Array>((resolve, reject) => unzlib(bytes, (error, data) => (error ? reject(error) : resolve(data))));

export async function download(url: string, progress?: (share: number) => void) {
  // The static file name survives survey revisions. Revalidate it when a
  // freshly published district overlay needs an updated course alignment.
  const response = await fetch(url, { cache: 'no-cache' });
  if (!response.ok) throw new Error(`${url}: ${response.status}`);
  const total = Number(response.headers.get('content-length')) || 0;
  if (!progress || !total || !response.body) return new Uint8Array(await response.arrayBuffer());
  const reader = response.body.getReader(),
    parts: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value);
    size += value.length;
    progress(Math.min(1, size / total));
  }
  const out = new Uint8Array(size);
  let at = 0;
  for (const part of parts) {
    out.set(part, at);
    at += part.length;
  }
  return out;
}

export async function loadPack(url: string, progress?: (share: number) => void): Promise<Pack> {
  const pack = decodeSurvey(await inflate(await download(url, progress)));
  await Promise.all([dressDistrict(pack), readLand(pack)]);
  return pack;
}

/** Decode the unmodified survey. The offline district builder needs these stable building indices. */
export function decodeSurvey(raw: Uint8Array): Pack {
  const view = new DataView(raw.buffer, raw.byteOffset);
  if (String.fromCharCode(...raw.subarray(0, 4)) !== 'CJ02') throw new Error('Unexpected world file');
  const headerSize = view.getUint32(4, true),
    head = JSON.parse(new TextDecoder().decode(raw.subarray(8, 8 + headerSize))),
    body = raw.subarray(8 + headerSize),
    section = (name: string) => {
      const { at, size } = head.sections[name];
      return body.subarray(at, at + size);
    },
    grid = (name: string): Grid => {
      const { rows, cols, step } = head.sections[name];
      return { data: unpredict(section(name), rows, cols), rows, cols, step };
    };

  const path: number[] = [];
  {
    const r = new Reader(section('path'));
    let x = 0,
      y = 0,
      z = 0;
    for (let i = 0; i < head.sections.path.points; i++) {
      x += r.next();
      y += r.next();
      z += r.next();
      path.push(x / 100, y / 100, z / 100);
    }
  }

  let px = 0,
    pz = 0;
  const outline = (r: Reader, count: number, unit: number) => {
    const ring = new Float32Array(count * 2);
    let x = (px += r.next()),
      z = (pz += r.next());
    ring[0] = x * unit;
    ring[1] = z * unit;
    for (let i = 1; i < count; i++) {
      x += r.next();
      z += r.next();
      ring[2 * i] = x * unit;
      ring[2 * i + 1] = z * unit;
    }
    return ring;
  };

  const houses: House[] = [];
  {
    const r = new Reader(section('houses'));
    for (let i = 0; i < head.counts.buildings; i++) {
      const kind = r.next(),
        height = r.next() / 10,
        tint = r.next(),
        label = r.next(),
        ring = outline(r, r.next(), 0.1),
        linear = (v: number) => (((v & 31) + 0.5) / 32) ** 2 * 0.42;
      let x = 0,
        z = 0,
        radius = 0;
      for (let k = 0; k < ring.length; k += 2) {
        x += (2 * ring[k]) / ring.length;
        z += (2 * ring[k + 1]) / ring.length;
      }
      for (let k = 0; k < ring.length; k += 2) radius = Math.max(radius, Math.hypot(ring[k] - x, ring[k + 1] - z));
      houses.push({
        kind,
        height,
        tone: [linear(tint >> 10), linear(tint >> 5), linear(tint)],
        label: label ? head.labels[label - 1] : '',
        ring,
        x,
        z,
        radius,
      });
    }
  }

  px = pz = 0;
  const lanes: Lane[] = [];
  {
    const r = new Reader(section('roads'));
    for (let i = 0; i < head.counts.roads; i++) {
      const kind = r.next(),
        width = r.next() / 10,
        flags = r.next(),
        name = head.roadNames[r.next()];
      lanes.push({ kind, width, bridge: !!(flags & 1), tunnel: !!(flags & 2), name, points: outline(r, r.next(), 0.2) });
    }
  }

  px = pz = 0;
  const patches: Patch[] = [];
  {
    const r = new Reader(section('patches'));
    for (let i = 0; i < head.counts.patches; i++) {
      const kind = r.next();
      patches.push({ kind, ring: outline(r, r.next(), 0.2) });
    }
  }

  px = pz = 0;
  const water: WaterBody[] = [];
  {
    const r = new Reader(section('water'));
    for (let i = 0; i < head.counts.water; i++) {
      const level = r.next() / 10,
        rings: Float32Array[] = [];
      for (let k = r.next(); k > 0; k--) rings.push(outline(r, r.next(), 1));
      water.push({ level, rings });
    }
  }

  const far = grid('far');
  return {
    key: head.key,
    origin: head.origin,
    box: head.box,
    levels: head.levels,
    scale: head.scale,
    path,
    route: head.route,
    ground: grid('ground'),
    shore: grid('shore'),
    body: section('body'),
    cover: section('cover'),
    coverCols: head.sections.cover.cols,
    coverRows: head.sections.cover.rows,
    far: { ...far, step: head.far.step, x: head.far.x, z: head.far.z, size: head.far.size },
    houses,
    lanes,
    patches,
    lots: [],
    gardens: [],
    water,
    places: head.places,
  };
}
