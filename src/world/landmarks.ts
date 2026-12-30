import {
  AdditiveBlending,
  Color,
  DoubleSide,
  Group,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  NormalBlending,
  PlaneGeometry,
  ShaderMaterial,
  SphereGeometry,
  Vector3,
} from 'three';
import { hash2 } from '../engine/noise';
import { FRAGMENT_LIB, shade, shared } from '../engine/shading';
import type { Moment } from '../engine/sky';
import type { MapRoute } from '../game/route';
import type { Ground } from './ground';
import { HouseKind, type House } from './pack';
import type { RoadMaterials } from './road-materials';
import type { SignSheet } from './signs';
import { Soup, scaled, type P3 } from './soup';
import { raise, Skin, type FacadeMaterial } from './town';
import { Site, Works } from './works';
import { library, hotel, school } from './civic';

const GRANITE = 0xb5ab9c,
  CONCRETE = 0xa9a79f;

/** The floating walkway of Tangeum Lake as surveyed, x and z in course metres. */
const RAINBOW: [number, number][] = [
  [-818, -228], [-761, -96], [-683, 95], [-552, 410], [-505, 520], [-413, 739], [-386, 797], [-363, 857], [-302, 1002], [-272, 1081],
];

/** Parks where the grass is kept short. */
const LAWNS: Record<string, [number, number, number][]> = {
  river: [[-874, -124, 95], [-900, -260, 130], [-1150, -780, 150]],
  spa: [[243, 354, 62], [250, 470, 60]],
  lake: [[1715, -2375, 110], [2790, -1960, 70]],
  west: [[930, -1100, 130], [-560, -80, 110]],
};

interface Piece {
  group: Group;
  x: number;
  z: number;
  reach: number;
}

/** The places that make Chungju recognisable, modelled one by one. */
export class Landmarks {
  readonly group = new Group();
  private pieces: Piece[] = [];
  private spill?: Mesh;
  private rainbow?: ShaderMaterial;
  private steam: Mesh<InstancedBufferGeometry, ShaderMaterial>[] = [];
  private vents: P3[] = [];

  constructor(
    private ground: Ground,
    private route: MapRoute,
    private materials: RoadMaterials,
    private facade: FacadeMaterial,
    private sheet: SignSheet,
  ) {
    this.group.name = 'landmarks';
    ground.lawns.push(...(LAWNS[route.pack.key] ?? []));
    const { key, route: data } = route.pack;
    for (const [x, , z, angle, w, d, h, kind, name] of data.buildings) this.named(kind, name, new Site(x, ground.height(x, z), z, angle), w, d, h);
    if (key === 'lake') {
      this.dam();
      this.lookouts();
    } else if (key === 'river') {
      this.pagoda();
      this.walkway();
      this.rowing();
      this.pavilion();
      this.goguryeo();
    } else if (key === 'spa') this.spa();
    if (this.vents.length) this.addSteam();
  }

  private put(works: Works, x: number, z: number, reach: number, clear = 14) {
    this.ground.clearings.push([x, z, clear]);
    const group = works.build(this.materials, this.facade, new Vector3(x, this.ground.height(x, z), z), 'landmark');
    this.group.add(group);
    this.pieces.push({ group, x, z, reach });
    return group;
  }

  // ------------------------------------------------------------ by name

  private named(kind: string, name: string, s: Site, w: number, d: number, h: number) {
    const works = new Works(),
      simple: Record<string, HouseKind> = {
        school: HouseKind.School, hotel: HouseKind.Hotel, church: HouseKind.Church, library: HouseKind.Public, office: HouseKind.Office, market: HouseKind.Shop, house: HouseKind.House, sports: HouseKind.Public,
      };
    if (kind === 'pagoda' || kind === 'spring') return;
    if (kind === 'museum' && name.includes('박물관')) {
      // Two halls under tiled roofs.
      works.hanok(s, w * 0.92, d * 0.52, 4.6, { rise: 4.8, base: 1.1 });
    } else if (kind === 'museum') this.waterMuseum(works, s, w, d);
    else if (kind === 'factory' && name.includes('발전소')) this.powerHouse(works, s, w, d, h);
    else if (kind === 'boathouse') this.boathouse(works, s, w, d, h);
    else if (kind === 'stop') this.booth(works, s, w, d);
    else if (kind === 'library') {
      library(works, s, w, d, h, this.sheet, name);
      for (let i = 0; i < 4; i++) this.bicycle(works, s.sub(-7.9 - i * 0.75, 0.01, d / 2 + 5.8, 0.36), [0x218276, 0x435d8c, 0xe09335, 0xac4633][i]);
    } else if (simple[kind] !== undefined || kind === 'factory') {
      const ring = new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1].map((v, i) => (i % 2 ? 0 : 0) + v)),
        out = new Float32Array(8);
      for (let i = 0; i < 4; i++) {
        const p = s.at((ring[2 * i] * w) / 2, 0, (ring[2 * i + 1] * d) / 2);
        out[2 * i] = p[0];
        out[2 * i + 1] = p[2];
      }
      const house: House = {
        kind: simple[kind] ?? HouseKind.Factory,
        height: h,
        tone: [0.3, 0.3, 0.3],
        label: name,
        ring: out,
        x: s.x,
        z: s.z,
        radius: Math.hypot(w, d) / 2,
      } as House;
      raise(works.walls, house, this.ground, true);
      if (kind === 'school' && name.endsWith('학교')) school(works, s, w, d, h, this.sheet, name);
      else if (kind === 'hotel') hotel(works, s, w, d, h, this.sheet, name);
      else if (h > 6 && kind !== 'house')
        works.board(s.sub(0, h + 1.3, d / 2), Math.min(w * 0.7, 11), Math.min(w * 0.7, 11) * 0.28, 0, this.sheet.board(name), false);
    }
    this.put(works, s.x, s.z, 2600, Math.max(w, d) / 2 + 5);
  }

  /** Red certification booth of the riverside cycle route. */
  private booth(works: Works, s: Site, w: number, d: number) {
    works.hall(s, w, 3, d, Skin.Office, 2.6, 3, [0.8, 0.8, 0.78]);
    works.deck(s, w, d, 3.2, [0.42, 0.3, 0.2], 0.3);
    const b = s.sub(w / 2 + 2.2, 0, d / 2 - 0.5);
    for (const x of [-1, 1]) for (const z of [-1, 1]) works.box(works.props, b, x * 0.44, 0, z * 0.44, 0.1, 2.35, 0.1, 0xb01717);
    for (let k = 0; k < 5; k++) for (const z of [-1, 1]) works.box(works.props, b, 0, 0.35 + k * 0.42, z * 0.44, 0.86, 0.05, 0.05, 0xb01717);
    for (let k = 0; k < 5; k++) works.box(works.props, b, -0.44, 0.35 + k * 0.42, 0, 0.05, 0.05, 0.86, 0xb01717);
    works.box(works.props, b, 0, 0, 0, 1.04, 0.3, 1.04, 0x9c1414);
    works.box(works.props, b, 0, 2.35, 0, 1.06, 0.36, 1.06, 0xb01717);
    works.box(works.props, b, 0, 2.71, 0, 0.7, 0.14, 0.7, 0xb01717);
    // Row of rental bikes.
    for (let k = 0; k < 6; k++) this.bicycle(works, b.sub(2 + k * 0.62, 0, 0.3, 0.35), [0xd8d8d6, 0x2f6fb0, 0xd7a51e][k % 3]);
  }

  private bicycle(works: Works, s: Site, color: number) {
    const { props } = works;
    for (const z of [-0.52, 0.52]) {
      let last = s.at(0, 0.34 + 0.33, z);
      for (let k = 1; k <= 12; k++) {
        const a = (k / 12) * Math.PI * 2,
          p = s.at(0, 0.34 + Math.cos(a) * 0.33, z + Math.sin(a) * 0.33);
        props.beam(last, p, 0.035, 0.035, 0x17181a);
        last = p;
      }
    }
    const bar = (a: P3, b: P3) => props.beam(a, b, 0.035, 0.035, color);
    bar(s.at(0, 0.34, 0.52), s.at(0, 0.82, 0.22));
    bar(s.at(0, 0.34, -0.52), s.at(0, 0.98, -0.36));
    bar(s.at(0, 0.8, 0.2), s.at(0, 0.84, -0.4));
    bar(s.at(0, 0.36, 0.02), s.at(0, 0.8, -0.4));
    bar(s.at(0, 0.36, 0.02), s.at(0, 0.84, 0.22));
    props.beam(s.at(-0.26, 1.0, -0.36), s.at(0.26, 1.0, -0.36), 0.03, 0.03, 0x222426);
    props.beam(s.at(0, 0.9, 0.12), s.at(0, 0.9, 0.34), 0.13, 0.05, 0x222426);
  }

  // ------------------------------------------------------------ the dam

  private dam() {
    const works = new Works(),
      { stone, steel, props, glow } = works,
      ax = 2227, az = -2036, bx = 2527, bz = -2295,
      length = Math.hypot(bx - ax, bz - az),
      dx = (bx - ax) / length,
      dz = (bz - az) / length,
      nx = dz,
      nz = -dx,
      crest = 147.5,
      water = this.ground.waterLevel(ax + dx * 200 - nx * 80, az + dz * 200 - nz * 80) || 132,
      tail = 62,
      p = (s: number, n: number, y: number): P3 => [ax + dx * s + nx * n, y, az + dz * s + nz * n],
      from = -30,
      to = 421,
      spill: [number, number] = [38, 170],
      inSpill = (s: number) => s >= spill[0] && s < spill[1];
    // Downstream profile of an ordinary block: distance from the axis against height.
    const face: [number, number][] = [
      [8.6, crest], [8.6, crest - 2.2], [7.4, crest - 3.4], [7.4, crest - 9], [9.4, crest - 13], [24, 108], [41, 82], [54, tail - 6],
    ];
    for (let s = from; s < to; s += 15) {
      const e = Math.min(to, s + 15);
      if (inSpill(s + 7)) continue;
      const shade = 0.94 + 0.12 * hash2(s, 4);
      for (let k = 1; k < face.length; k++) {
        const [n0, y0] = face[k - 1],
          [n1, y1] = face[k];
        stone.quad(p(s, n1, y1), p(e, n1, y1), p(e, n0, y0), p(s, n0, y0), CONCRETE, undefined, undefined, shade * (k > 4 ? 0.93 : 1));
        // Construction joints and horizontal lifts.
        if (k > 1) stone.beam(p(e, n0 + 0.02, y0), p(e, n1 + 0.02, y1), 0.16, 0.1, 0x6f6d66);
      }
      for (let y = 128; y > 66; y -= 12) {
        const n = 9.4 + ((134.5 - y) / (134.5 - 56)) * 44.6;
        stone.beam(p(s, n + 0.03, y), p(e, n + 0.03, y), 0.1, 0.12, 0x85837b);
      }
      stone.quad(p(e, 0, crest), p(s, 0, crest), p(s, 0, water - 14), p(e, 0, water - 14), CONCRETE, undefined, undefined, 0.86);
    }
    // Crest road, parapets and lamps along the whole dam.
    stone.quad(p(from, 8.6, crest), p(to, 8.6, crest), p(to, 0, crest), p(from, 0, crest), 0x8d8c86);
    stone.beam(p(from, 0.2, crest + 0.5), p(to, 0.2, crest + 0.5), 0.3, 1, 0xb9b6ac);
    stone.beam(p(from, 8.4, crest + 0.5), p(to, 8.4, crest + 0.5), 0.3, 1, 0xb9b6ac);
    for (let s = from + 12; s < to; s += 26) {
      steel.tube(p(s, 0.6, crest), p(s, 0.6, crest + 6.4), 0.09, 0.06, 0xaeb4b6, 7);
      steel.beam(p(s, 0.6, crest + 6.4), p(s, 2.2, crest + 6.7), 0.1, 0.08, 0xaeb4b6);
      glow.beam(p(s, 1.6, crest + 6.6), p(s, 2.3, crest + 6.7), 0.24, 0.05, scaled(0xffe9c8, 7));
    }

    // Six gate bays with a chute below.
    const bay = (spill[1] - spill[0]) / 6,
      chute: [number, number][] = [
        [0, 119], [2, 122.4], [5, 124], [9, 123.4], [14, 120], [22, 111.5], [31, 98], [40, 83], [47, 73.5], [54, 68.6], [61, 67.6], [68, 69.6], [71, 71.4],
      ];
    for (let b = 0; b < 6; b++) {
      const s0 = spill[0] + b * bay + 2.1,
        s1 = spill[0] + (b + 1) * bay - 2.1,
        mid = (s0 + s1) / 2,
        w = s1 - s0;
      for (let k = 1; k < chute.length; k++) {
        const [n0, y0] = chute[k - 1],
          [n1, y1] = chute[k];
        stone.quad(p(s0 - 2.1, n1, y1), p(s1 + 2.1, n1, y1), p(s1 + 2.1, n0, y0), p(s0 - 2.1, n0, y0), 0x9c9a91, undefined, undefined, 0.96 - 0.05 * (k % 2));
      }
      stone.quad(p(s1 + 2.1, 0, 119), p(s0 - 2.1, 0, 119), p(s0 - 2.1, 0, water - 14), p(s1 + 2.1, 0, water - 14), CONCRETE, undefined, undefined, 0.86);
      // Curved gate leaf held by two arms.
      let last: [number, number] | undefined;
      for (let k = 0; k <= 9; k++) {
        const a = -0.5 + (k / 9) * 1.02,
          n = 17.5 - Math.cos(a) * 16.5,
          y = 132 + Math.sin(a) * 16.5;
        if (last) {
          props.quad(p(s0, last[0] + 0.5, last[1]), p(s1, last[0] + 0.5, last[1]), p(s1, n + 0.5, y), p(s0, n + 0.5, y), 0x4f7690, undefined, undefined, 0.9 + 0.1 * (k % 2));
          props.quad(p(s1, last[0], last[1]), p(s0, last[0], last[1]), p(s0, n, y), p(s1, n, y), 0x466a82);
          if (k % 2) props.beam(p(s0, n + 0.8, y), p(s1, n + 0.8, y), 0.5, 0.5, 0x43677f);
        }
        last = [n, y];
      }
      for (const s of [s0 + w * 0.16, s1 - w * 0.16]) for (const y of [127, 137]) props.beam(p(s, 2.6 + Math.abs(y - 132) * 0.14, y), p(s, 17.5, 132), 0.55, 0.7, 0x43677f);
      // Hoist house and machinery bridge.
      const q = p(mid, 4.4, crest);
      works.box(props, new Site(q[0], q[1], q[2], Math.atan2(-dz, dx)), 0, 0.02, 0, w * 0.72, 3.4, 4.2, 0xc9c8c0);
    }
    for (let b = 0; b <= 6; b++) {
      const s = spill[0] + b * bay,
        half = b === 0 || b === 6 ? 2.6 : 2.1,
        side = (n0: number, y0: number, n1: number, y1: number, low0: number, low1: number) => {
          stone.quad(p(s - half, n1, low1), p(s - half, n0, low0), p(s - half, n0, y0), p(s - half, n1, y1), CONCRETE);
          stone.quad(p(s + half, n0, low0), p(s + half, n1, low1), p(s + half, n1, y1), p(s + half, n0, y0), CONCRETE, undefined, undefined, 0.94);
          stone.quad(p(s + half, n0, y0), p(s + half, n1, y1), p(s - half, n1, y1), p(s - half, n0, y0), CONCRETE, undefined, undefined, 1.06);
        };
      side(-5, crest, 20, crest - 1, 104, 104);
      side(20, crest - 1, 26, 121, 98, 98);
      if (b === 0 || b === 6) for (let k = 5; k < chute.length; k++) side(chute[k - 1][0], chute[k - 1][1] + 7.5, chute[k][0], chute[k][1] + 7.5, chute[k - 1][1] - 6, chute[k][1] - 6);
      else for (let k = 6; k < 9; k++) side(chute[k - 1][0], chute[k - 1][1] + 9 - k, chute[k][0], chute[k][1] + 8 - k, chute[k - 1][1] - 3, chute[k][1] - 3);
      stone.quad(p(s + half, 26, 98), p(s - half, 26, 98), p(s - half, 26, 121), p(s + half, 26, 121), CONCRETE);
      stone.quad(p(s - half, -5, 104), p(s + half, -5, 104), p(s + half, -5, crest), p(s - half, -5, crest), CONCRETE, undefined, undefined, 0.9);
    }
    // Penstocks feeding the four turbines.
    for (const s of [212, 234, 256, 278]) {
      let last = p(s, 12, 127);
      for (const [n, y] of [[23, 111], [38, 90], [52, 74], [62, 70]] as const) {
        const next = p(s, n, y);
        steel.tube(last, next, 3.4, 3.4, 0x9fb0b6, 14);
        last = next;
      }
      for (let k = 0; k < 5; k++) stone.beam(p(s - 4.2, 14 + k * 9.5, 124 - k * 12.8), p(s + 4.2, 14 + k * 9.5, 124 - k * 12.8), 1.2, 7.4, CONCRETE);
    }
    this.put(works, ax + (dx * length) / 2, az + (dz * length) / 2, 6500, 30);
    for (let s = from; s <= to; s += 30) for (const n of [-14, 16, 46]) this.ground.clearings.push([p(s, n, 0)[0], p(s, n, 0)[2], 20]);

    // Released water, shown on rainy days and in the summer flood season.
    const flow = new Soup();
    for (let b = 1; b < 5; b++) {
      const s0 = spill[0] + b * bay + 2.1,
        s1 = spill[0] + (b + 1) * bay - 2.1;
      for (let k = 2; k < chute.length; k++) {
        const [n0, y0] = chute[k - 1],
          [n1, y1] = chute[k];
        flow.quad(p(s0, n1, y1 + 0.7), p(s1, n1, y1 + 0.7), p(s1, n0, y0 + 0.7), p(s0, n0, y0 + 0.7), 0xffffff, [b, k * 5, b + 1, k * 5, b + 1, k * 5 - 5, b, k * 5 - 5]);
      }
      // Jet leaving the flip bucket, then the boil in the pool.
      let last: [number, number] = [71, 72];
      for (let k = 1; k <= 9; k++) {
        const t = k * 0.34,
          next: [number, number] = [71 + 21 * t, 72 + 10 * t - 4.9 * t * t];
        flow.quad(p(s0 - k * 0.5, next[0], Math.max(63.9, next[1])), p(s1 + k * 0.5, next[0], Math.max(63.9, next[1])), p(s1 + k * 0.5 - 0.5, last[0], last[1]), p(s0 - k * 0.5 + 0.5, last[0], last[1]), 0xffffff, [b, 70 + k * 5, b + 1, 70 + k * 5, b + 1, 65 + k * 5, b, 65 + k * 5]);
        last = [next[0], Math.max(63.9, next[1])];
      }
    }
    const foam = shade(new MeshStandardMaterial({ color: 0xffffff, roughness: 0.55, transparent: true, depthWrite: false, vertexColors: false }), {
      id: 'spill',
      sheltered: true,
      fragment: (s) =>
        s.replace(
          '#include <color_fragment>',
          /* glsl */ `
          {
            vec2 q = vUv*vec2(6.,.34)+vec2(0.,-uTime*1.15);
            float a = 0., g = 1.; vec2 r = q;
            for (int i=0;i<4;i++){ vec2 c = floor(r), f = fract(r); f = f*f*(3.-2.*f);
              float n = mix(mix(fract(sin(dot(c,vec2(41.3,289.1)))*43758.5),fract(sin(dot(c+vec2(1.,0.),vec2(41.3,289.1)))*43758.5),f.x),mix(fract(sin(dot(c+vec2(0.,1.),vec2(41.3,289.1)))*43758.5),fract(sin(dot(c+1.,vec2(41.3,289.1)))*43758.5),f.x),f.y);
              a += n*g; g *= .5; r = r*2.1+7.; }
            a /= 1.875;
            float edge = smoothstep(0.,.06,fract(vUv.x))*smoothstep(1.,.94,fract(vUv.x));
            diffuseColor.rgb = mix(vec3(.60,.74,.77),vec3(.96),smoothstep(.35,.7,a));
            diffuseColor.a = edge*smoothstep(.16,.5,a+.12);
          }`,
        ),
    });
    Object.assign(foam, { defines: { STANDARD: '', USE_UV: '' } });
    this.spill = flow.mesh(foam, new Vector3(ax + dx * 100, 100, az + dz * 100), false, true);
    this.spill.renderOrder = 5;
    this.spill.name = 'spill';
    this.group.add(this.spill);
  }

  /** Turbine hall below the dam with its gantry crane and switchyard. */
  private powerHouse(works: Works, s: Site, w: number, d: number, h: number) {
    works.hall(s, w, h, d, Skin.Plaster, 6, 6, [0.72, 0.71, 0.67], -6);
    works.box(works.stone, s, 0, -8, 0, w + 5, 9, d + 5, CONCRETE);
    for (const z of [-1, 1])
      for (let k = 0; k < 14; k++) {
        const x = -w / 2 + ((k + 0.5) * w) / 14;
        works.walls.quad(s.at(x - 1.7, 2.4, z * (d / 2 + 0.06)), s.at(x + 1.7, 2.4, z * (d / 2 + 0.06)), s.at(x + 1.7, h - 7.6, z * (d / 2 + 0.06)), s.at(x - 1.7, h - 7.6, z * (d / 2 + 0.06)), z > 0 ? [0, 0, 1, 2] : [1, 0, 0, 2], Skin.Office, 1, [1, 1, 1], 5);
        works.box(works.stone, s, x + w / 28, -5, z * (d / 2 + 0.3), 0.9, h - 1, 0.7, 0xbab7ac);
      }
    works.deck(s, w, d, h - 6, [0.5, 0.49, 0.46], 1.2);
    for (let k = 0; k < 4; k++) works.box(works.props, s, -w / 2 + 12 + k * 19, h - 5.6, 0, 5, 1.6, 5, 0x8d9496);
    works.board(s.sub(0, h - 6.4, d / 2 + 0.4), 24, 5.2, -4.6, this.sheet.board('충주수력발전소'), false);
    // Draft tube deck with a gantry crane.
    for (const x of [-9, 9]) for (const z of [d / 2 + 5, d / 2 + 15]) works.steel.beam(s.at(x, 0, z), s.at(x * 0.86, 13, z), 0.8, 0.8, 0xc99a1c);
    for (const z of [d / 2 + 5, d / 2 + 15]) works.steel.beam(s.at(-9.6, 13.4, z), s.at(9.6, 13.4, z), 1, 1.4, 0xc99a1c);
    works.box(works.props, s, 2, 13.6, d / 2 + 10, 5, 2.6, 11, 0xd3a72a);
    // Switchyard: transformers, bus bars, insulators.
    for (let k = 0; k < 4; k++) {
      const x = -30 + k * 18;
      works.box(works.props, s, x, 0.4, -d / 2 - 11, 6, 4.4, 4, 0x6f7f84);
      for (let i = 0; i < 6; i++) works.box(works.props, s, x - 3.4 - 0.1 + i * 1.36, 0.7, -d / 2 - 13.6, 0.5, 3.4, 1.2, 0x5f6e73);
      for (const o of [-1.6, 0, 1.6]) works.props.tube(s.at(x + o, 4.8, -d / 2 - 11), s.at(x + o * 1.4, 7.6, -d / 2 - 11), 0.2, 0.12, 0x7a4a2c, 7);
    }
  }

  /** Exhibition hall above the dam: a curved glass front below an observation tower. */
  private waterMuseum(works: Works, s: Site, w: number, d: number) {
    works.hall(s, w, 9, d, Skin.Office, 3.2, 3.2, [1, 1, 1]);
    works.deck(s, w, d, 9.2, [0.86, 0.86, 0.83], 1.2);
    let last = s.at(-w / 2, 0, d / 2);
    for (let k = 1; k <= 12; k++) {
      const t = k / 12,
        next = s.at(-w / 2 + w * t, 0, d / 2 + Math.sin(t * Math.PI) * 6);
      works.walls.quad(last, next, [next[0], next[1] + 7.4, next[2]], [last[0], last[1] + 7.4, last[2]], [k - 1, 0, k, 2], Skin.Office + 1, 1, [1, 1, 1], 9);
      works.stone.quad([last[0], last[1] + 7.4, last[2]], [next[0], next[1] + 7.4, next[2]], s.at(-w / 2 + w * t, 7.4, d / 2 - 1), s.at(-w / 2 + (w * (k - 1)) / 12, 7.4, d / 2 - 1), 0xd8d6cf);
      last = next;
    }
    const t = s.sub(w / 2 + 7, 0, -2);
    works.stone.tube(t.at(0, 0, 0), t.at(0, 24, 0), 3, 2.6, 0xd2d0c8, 20);
    works.walls.box(...t.at(0, 20, 0), 10, 5, 10, t.angle, [1, 1, 1], Skin.Office + 1, 3.3);
    works.stone.tube(t.at(0, 25, 0), t.at(0, 25.7, 0), 6.6, 6.2, 0xe4e2da, 24, true);
    works.steel.tube(t.at(0, 25.7, 0), t.at(0, 33, 0), 0.12, 0.04, 0xc8cdcf, 6);
    works.board(s.sub(0, 0, d / 2 + 9), 7, 1.9, 0.6, this.sheet.board('충주댐 물문화관'));
  }

  /** Deck and sign at the roadside with a view of the lake, and the trail head. */
  private lookouts() {
    for (const [at, side, name] of [
      [2560, 1, '충주호 전망'],
      [5960, 1, '종댕이길'],
      [7620, -1, '마즈막재'],
    ] as const) {
      const p = this.route.points[at],
        t = this.route.tangents[at],
        q = this.route.at(at),
        x = p.x - t.z * side * (q.half + 6.4),
        z = p.z + t.x * side * (q.half + 6.4),
        works = new Works(),
        s = new Site(x, Math.max(p.y - 0.2, this.ground.height(x, z) + 0.15), z, Math.atan2(t.z * side, -t.x * side) + Math.PI / 2 + (side > 0 ? 0 : 0));
      // Timber deck on posts with a rail on the far side.
      for (let k = 0; k < 22; k++) works.box(works.props, s, -4 + k * 0.38, -0.08, 0, 0.35, 0.09, 4.6, k % 3 ? 0x8b6a49 : 0x7d5e40);
      for (const a of [-3.9, 0, 3.9]) for (const b of [-2.1, 2.1]) works.props.tube(s.at(a, -3.4, b), s.at(a, 0, b), 0.1, 0.1, 0x5d4632, 6);
      for (let k = 0; k <= 8; k++) works.props.tube(s.at(-4 + k, 0, -2.2), s.at(-4 + k, 1.1, -2.2), 0.045, 0.045, 0x6a5039, 6);
      works.props.beam(s.at(-4.1, 1.12, -2.2), s.at(4.1, 1.12, -2.2), 0.13, 0.07, 0x7d5e40);
      for (const a of [-2.4, 1.6]) {
        works.box(works.props, s, a, 0.42, -0.9, 1.7, 0.07, 0.42, 0x9a7650);
        for (const b of [-0.7, 0.7]) works.box(works.props, s, a + b, 0, -0.9, 0.09, 0.42, 0.36, 0x33363a);
      }
      works.board(s.sub(0, 0, 2.5, Math.PI), 3.4, 0.95, 1.1, this.sheet.board(name));
      this.put(works, x, z, 900, 7);
    }
  }

  // ------------------------------------------------------------ the pagoda

  private pagoda() {
    const x = -874,
      z = -124,
      works = new Works(),
      { stone } = works,
      s = new Site(x, this.ground.height(x, z), z, -0.69),
      slab = (y: number, w: number, h: number, color = GRANITE) => works.box(stone, s, 0, y, 0, w, h, w, color);
    // Turf terrace inside a low kerb.
    for (const [r, h, y] of [[13.2, 0.5, 0], [10.4, 0.9, 0.45], [7.6, 0.9, 1.3]] as const) {
      const a = r / 2 + 1.1,
        b = r / 2;
      for (let k = 0; k < 4; k++) {
        const t = new Site(s.x, s.y, s.z, s.angle + (k * Math.PI) / 2);
        works.props.quad(t.at(-a, y, a), t.at(a, y, a), t.at(b, y + h, b), t.at(-b, y + h, b), 0x66743c, undefined, undefined, 0.9 + 0.1 * hash2(k, r * 10));
      }
      works.props.quad(s.at(-b, y + h, b), s.at(b, y + h, b), s.at(b, y + h, -b), s.at(-b, y + h, -b), 0x717d44);
    }
    let y = 2.2;
    slab(y, 7.0, 0.32, 0xa89e90);
    y += 0.3;
    // Two-storey base with corner posts and cap stones.
    const story = (w: number, h: number, posts: number, color = GRANITE) => {
      slab(y, w, h, color);
      for (let k = 0; k < 4; k++) {
        const t = new Site(s.x, s.y, s.z, s.angle + (k * Math.PI) / 2);
        for (let i = 0; i <= posts + 1; i++) works.box(stone, t, -w / 2 + 0.16 + ((w - 0.32) * i) / (posts + 1), y, w / 2 + 0.03, 0.3, h, 0.1, 0xc0b6a7);
      }
      y += h;
    };
    story(5.9, 0.95, 3);
    slab(y, 6.5, 0.26, 0xbeb4a5);
    y += 0.24;
    slab(y, 5.2, 0.14);
    y += 0.12;
    story(4.7, 1.5, 2);
    slab(y, 5.35, 0.28, 0xbeb4a5);
    y += 0.26;
    slab(y, 3.7, 0.16);
    y += 0.14;
    const bodies = [[2.95, 1.62], [2.68, 0.66], [2.42, 0.6], [2.16, 0.55], [1.92, 0.5], [1.68, 0.46], [1.44, 0.42]],
      caps = [[4.7, 0.96], [4.3, 0.88], [3.92, 0.82], [3.54, 0.76], [3.16, 0.7], [2.78, 0.64], [2.4, 0.58]];
    bodies.forEach(([w, h], i) => {
      story(w, h, 0);
      const [r, t] = caps[i],
        next = bodies[i + 1]?.[0] ?? 1.1;
      // Five corbels carry each roof stone.
      for (let k = 0; k < 5; k++) slab(y + k * 0.075, w + 0.12 + k * ((r - w - 0.5) / 5), 0.08);
      y += 0.37;
      const half = r / 2,
        thick = 0.16,
        top = next / 2 + 0.12;
      for (let k = 0; k < 4; k++) {
        const f = new Site(s.x, s.y, s.z, s.angle + (k * Math.PI) / 2);
        for (let j = 0; j < 6; j++) {
          const u0 = -1 + j / 3,
            u1 = -1 + (j + 1) / 3,
            curl = (u: number) => 0.17 * Math.abs(u) ** 3,
            a = f.at(u0 * half, y + curl(u0), half),
            b = f.at(u1 * half, y + curl(u1), half),
            c = f.at(u1 * half, y + thick + curl(u1), half),
            d = f.at(u0 * half, y + thick + curl(u0), half),
            e = f.at(u1 * top, y + t - 0.37 + 0.12, top),
            g = f.at(u0 * top, y + t - 0.37 + 0.12, top);
          stone.quad(a, b, c, d, 0xc4baab);
          stone.quad(d, c, e, g, 0xaaa091);
          stone.quad(b, a, f.at(u0 * (w / 2 + 0.3), y, w / 2 + 0.3), f.at(u1 * (w / 2 + 0.3), y, w / 2 + 0.3), GRANITE, undefined, undefined, 0.8);
        }
      }
      y += t - 0.25;
    });
    // Finial: two dew basins, an upturned bowl and a flower.
    slab(y, 1.15, 0.42);
    slab(y + 0.42, 1.32, 0.1, 0xc4baab);
    slab(y + 0.52, 0.95, 0.38);
    slab(y + 0.9, 1.1, 0.09, 0xc4baab);
    y += 0.99;
    stone.tube(s.at(0, y, 0), s.at(0, y + 0.32, 0), 0.42, 0.3, GRANITE, 14, true);
    stone.tube(s.at(0, y + 0.32, 0), s.at(0, y + 0.6, 0), 0.2, 0.44, 0xc4baab, 14, true);
    // Low fence and an explanatory board.
    for (let k = 0; k < 4; k++) {
      const f = new Site(s.x, s.y, s.z, s.angle + (k * Math.PI) / 2);
      for (let i = -4; i <= 4; i++) works.box(stone, f, i * 2.1, 0, 9.6, 0.22, 0.85, 0.22, 0xb0a99c);
      for (const h of [0.35, 0.65]) works.props.beam(f.at(-9.6, h, 9.6), f.at(9.6, h, 9.6), 0.06, 0.06, 0x5d5a50);
    }
    works.board(s.sub(6, 0, 12.4), 2.6, 0.73, 1.0, this.sheet.board('충주 탑평리 칠층석탑'));
    this.put(works, x, z, 2200);
  }

  // ------------------------------------------------------------ Tangeum Lake

  /** The 1.4 km walkway built out over the lake. */
  private walkway() {
    const works = new Works(),
      { stone, steel, props } = works,
      lights = new Soup(),
      pool = new Soup(),
      level = this.ground.waterLevel(-520, 480) || 63.7,
      deck = level + 1.5;
    let along = 0;
    for (let i = 1; i < RAINBOW.length; i++) {
      const [ax, az] = RAINBOW[i - 1],
        [bx, bz] = RAINBOW[i],
        long = Math.hypot(bx - ax, bz - az),
        dx = (bx - ax) / long,
        dz = (bz - az) / long,
        at = (t: number, side: number, y: number): P3 => [ax + dx * t - dz * side, y, az + dz * t + dx * side];
      stone.quad(at(0, 2.6, deck), at(long, 2.6, deck), at(long, -2.6, deck), at(0, -2.6, deck), 0xa49b8b);
      for (const side of [-1, 1]) {
        stone.quad(at(side > 0 ? long : 0, side * 2.6, deck), at(side > 0 ? 0 : long, side * 2.6, deck), at(side > 0 ? 0 : long, side * 2.6, deck - 0.7), at(side > 0 ? long : 0, side * 2.6, deck - 0.7), 0x8f8a80);
        for (const h of [0.45, 0.8, 1.12]) steel.beam(at(0, side * 2.5, deck + h), at(long, side * 2.5, deck + h), 0.05, 0.05, 0xaeb7bb);
      }
      for (let t = 6 - (along % 6); t < long; t += 6) {
        const hue = ((along + t) % 240) / 240,
          c = new Color().setHSL(hue, 1, 0.5);
        for (const side of [-1, 1]) {
          steel.tube(at(t, side * 2.5, deck), at(t, side * 2.5, deck + 1.15), 0.04, 0.04, 0xaeb7bb, 6);
          lights.beam(at(t - 2.9, side * 2.66, deck - 0.25), at(t + 2.9, side * 2.66, deck - 0.25), 0.06, 0.24, [c.r * 0.33, c.g * 0.33, c.b * 0.33]);
          // Colour spilling onto the water.
          pool.quad(at(t + side * 3, side * 2.4, level + 0.05), at(t - side * 3, side * 2.4, level + 0.05), at(t - side * 3, side * 15, level + 0.05), at(t + side * 3, side * 15, level + 0.05), [c.r, c.g, c.b], [0, 1, 1, 1, 1, 0, 0, 0]);
        }
        if (Math.floor((along + t) / 6) % 3 === 0) {
          for (const side of [-1, 1]) stone.tube(at(t, side * 1.7, deck - 0.3), at(t, side * 1.7, level - 5), 0.34, 0.34, 0x8c8a82, 10);
          stone.beam(at(t, -2.4, deck - 0.75), at(t, 2.4, deck - 0.75), 0.7, 0.6, 0x9c978c);
        }
        if (Math.floor((along + t) / 6) % 12 === 0) {
          // A slender arch of light every seventy metres.
          let last = at(t, -2.5, deck + 1.1);
          for (let k = 1; k <= 14; k++) {
            const q = (k / 14) * Math.PI,
              next = at(t, -Math.cos(q) * 2.5, deck + 1.1 + Math.sin(q) * 2.6);
            props.beam(last, next, 0.12, 0.12, 0xdfe3e4);
            lights.beam([last[0], last[1] - 0.09, last[2]], [next[0], next[1] - 0.09, next[2]], 0.06, 0.04, [c.r * 0.33, c.g * 0.33, c.b * 0.33]);
            last = next;
          }
        }
      }
      along += long;
    }
    this.put(works, -540, 430, 3200, 0);
    this.rainbow = new ShaderMaterial({
      uniforms: { ...shared, uOn: { value: 0 } },
      vertexColors: true,
      vertexShader: 'varying vec3 vWorld; varying vec3 vTint; void main(){ vec4 w = modelMatrix*vec4(position,1.); vWorld = w.xyz; vTint = color.rgb; gl_Position = projectionMatrix*viewMatrix*w; }',
      fragmentShader: `varying vec3 vTint; uniform float uOn;\n${FRAGMENT_LIB}\nvoid main(){
        float wave = .55+.45*sin(uTime*1.1-(vWorld.x+vWorld.z)*.035);
        gl_FragColor = vec4(aerial(mix(vec3(.12,.13,.14)*uMist*2.,vTint*3.*wave,step(.001,uOn))*max(uOn,.35*step(uOn,.001)),vWorld),1.); }`,
    });
    const m = lights.mesh(this.rainbow, new Vector3(-540, level, 430), false, false);
    m.name = 'rainbow';
    this.group.add(m);
    const shine = new ShaderMaterial({
      transparent: true, depthWrite: false, blending: AdditiveBlending, vertexColors: true, side: DoubleSide,
      uniforms: this.rainbow.uniforms,
      vertexShader: 'varying vec3 vWorld; varying vec3 vTint; varying vec2 q; void main(){ q = uv; vec4 w = modelMatrix*vec4(position,1.); vWorld = w.xyz; vTint = color.rgb; gl_Position = projectionMatrix*viewMatrix*w; }',
      fragmentShader: `varying vec3 vTint; varying vec2 q; uniform float uOn;\n${FRAGMENT_LIB}\nvoid main(){
        float ripple = .55+.45*sin(vWorld.x*3.1+sin(vWorld.z*2.3+uTime*1.3)*1.7+uTime);
        float wave = .55+.45*sin(uTime*1.1-(vWorld.x+vWorld.z)*.035);
        gl_FragColor = vec4(vTint*q.y*q.y*q.y*ripple*wave*uOn*.16,1.); }`,
    });
    const glow = pool.mesh(shine, new Vector3(-540, level, 430), false, false);
    glow.name = 'rainbow';
    glow.renderOrder = 4;
    this.group.add(glow);
  }

  /** Lane buoys and the finish line of the rowing course. */
  private rowing() {
    const dx = -0.385,
      dz = -0.923,
      level = this.ground.waterLevel(-520, 480) || 63.7,
      spots: Matrix4[] = [],
      tones: Color[] = [];
    for (let lane = 0; lane <= 8; lane++)
      for (let t = 0; t <= 1500; t += 12.5) {
        // From the finish by the grandstand back towards the start.
        const x = -745 - dx * t - dz * (lane * 13.5) * -1,
          z = -560 - dz * t + dx * (lane * 13.5) * -1;
        if (this.ground.shore(x, z) > -14) continue;
        spots.push(new Matrix4().makeTranslation(x, level + 0.06, z));
        tones.push(new Color(t < 250 || lane === 0 || lane === 8 ? 0xe2501e : 0xe9e4d2));
      }
    if (!spots.length) return;
    const buoys = new InstancedMesh(new SphereGeometry(0.24, 9, 7), shade(new MeshStandardMaterial({ roughness: 0.5 }), { sheltered: true, id: 'buoy' }), spots.length);
    spots.forEach((m, i) => {
      buoys.setMatrixAt(i, m);
      buoys.setColorAt(i, tones[i]);
    });
    buoys.computeBoundingSphere();
    buoys.name = 'buoys';
    this.group.add(buoys);
    this.pieces.push({ group: buoys as never, x: -600, z: 0, reach: 1500 });
  }

  /** Boat hall by the lake: sweeping white roof over a glass front. */
  private boathouse(works: Works, s: Site, w: number, d: number, h: number) {
    const big = w > 90,
      top = big ? 9.5 : 6.4,
      // The front looks over the lake, to the east.
      f = Math.cos(s.angle) * 0 + Math.sin(s.angle) * 1 > 0 ? 1 : -1;
    works.hall(s, w, top, d * 0.72, Skin.Office + 1, 3.6, 3.4, [1, 1, 1]);
    for (let k = 0; k < Math.floor(w / 9); k++) works.box(works.stone, s, -w / 2 + 4.5 + k * 9, 0, f * (d * 0.36 + 0.5), 0.9, top, 1.1, 0xe6e4de);
    const parts = 22,
      roof = (u: number, v: number, under = 0): P3 => {
        const x = (u - 0.5) * (w + 14),
          z = (v - 0.5) * (d + 9),
          wave = Math.sin(u * Math.PI * (big ? 3 : 2)) * 1.1;
        return s.at(x, top + 1.2 + wave + (h - top) * 0.52 * Math.sin(v * Math.PI * 0.86 + 0.28) - under, z);
      };
    for (let i = 0; i < parts; i++)
      for (let j = 0; j < 6; j++) {
        const u0 = i / parts,
          u1 = (i + 1) / parts,
          v0 = j / 6,
          v1 = (j + 1) / 6;
        works.props.quad(roof(u0, v1), roof(u1, v1), roof(u1, v0), roof(u0, v0), 0xf0f1ee);
        works.props.quad(roof(u0, v0, 0.35), roof(u1, v0, 0.35), roof(u1, v1, 0.35), roof(u0, v1, 0.35), 0xc9cbc8);
      }
    for (let i = 0; i <= 8; i++) for (const v of [0.06, 0.94]) works.steel.tube(s.at((i / 8 - 0.5) * (w + 8), 0, (v - 0.5) * (d + 9)), roof(0.035 + (i / 8) * 0.93, v, 0.3), 0.2, 0.16, 0xd5dadc, 10);
    if (!big) return;
    // Finish tower and the open grandstand steps.
    const t = s.sub(w / 2 + 16, 0, f * 4);
    works.hall(t, 9, 17, 9, Skin.Office + 1, 3, 3.4, [1, 1, 1]);
    works.deck(t, 9, 9, 17.2, [0.9, 0.9, 0.88], 0.8);
    works.steel.tube(t.at(0, 17, 0), t.at(0, 25, 0), 0.1, 0.05, 0xc9ced0, 6);
    for (let k = 0; k < 9; k++) works.box(works.stone, s, -8, -0.4 - k * 0.42, f * (d / 2 + 7 + k * 1.05), w * 0.82, 0.45, 1.1, k % 2 ? 0xbdbab1 : 0xb0ada4);
    works.board(s.sub(0, top - 3, f * (d * 0.36 + 1.2), f > 0 ? 0 : Math.PI), 22, 5.2, 0, this.sheet.board('탄금호 국제조정경기장'), false);
    for (const [k, c] of [0xd2342a, 0x1f56a8, 0xf0f0ee, 0x2a8a4e, 0xe8b21c, 0x1f56a8, 0xd2342a].entries()) {
      const x = -30 + k * 10;
      works.steel.tube(s.at(x, 0, f * (d / 2 + 5)), s.at(x, 10, f * (d / 2 + 5)), 0.09, 0.05, 0xdfe3e4, 7);
      works.props.quad(s.at(x, 7.7, f * (d / 2 + 5)), s.at(x + 2.7, 7.5, f * (d / 2 + 5.4)), s.at(x + 2.7, 9.2, f * (d / 2 + 5.4)), s.at(x, 9.5, f * (d / 2 + 5)), c);
    }
  }

  /** Pavilion above the cliffs of Tangeumdae. */
  private pavilion() {
    for (const [x, z, w, d, turn] of [[2150, 2712, 8.4, 5.6, 0.5], [2262, 2822, 6, 6, 0.2]] as const) {
      const works = new Works();
      works.hanok(new Site(x, this.ground.height(x, z), z, turn), w, d, 3.1, { open: true, base: 0.9, rise: 2.7 });
      this.put(works, x, z, 2600);
    }
  }

  /** Forecourt of the Goguryeo stele hall: a replica stands outside. */
  private goguryeo() {
    const x = -2490,
      z = -1444,
      works = new Works(),
      s = new Site(x, this.ground.height(x, z), z, 0.5);
    works.box(works.stone, s, 0, 0, 0, 3.4, 0.5, 2.6, 0xbab3a6);
    works.box(works.stone, s, 0, 0.5, 0, 0.62, 2.0, 0.42, 0x8c857a);
    works.hanok(s.sub(0, 0, 0), 6, 5, 3.6, { open: true, base: 0.35, rise: 2.4 });
    works.board(s.sub(5.4, 0, 3), 2.8, 0.78, 0.9, this.sheet.board('충주 고구려비'));
    this.put(works, x, z, 1400, 25);
  }

  // ------------------------------------------------------------ Suanbo

  private spa() {
    const x = 243,
      z = 354,
      works = new Works(),
      { stone, props } = works,
      s = new Site(x, this.ground.height(x, z), z, 2.55);
    // Stone basin with a rock fountain in the middle.
    for (let k = 0; k < 26; k++) {
      const a = (k / 26) * Math.PI * 2,
        b = ((k + 1) / 26) * Math.PI * 2,
        r = 5.2;
      stone.beam(s.at(Math.cos(a) * r, 0.3, Math.sin(a) * r), s.at(Math.cos(b) * r, 0.3, Math.sin(b) * r), 0.7, 0.62, k % 2 ? 0xb8ae9f : 0xa79d8f);
      props.tri(s.at(0, 0.42, 0), s.at(Math.cos(b) * r, 0.42, Math.sin(b) * r), s.at(Math.cos(a) * r, 0.42, Math.sin(a) * r), 0x5c8f8c);
    }
    for (let k = 0; k < 16; k++) {
      const a = k * 2.4,
        r = 0.25 + (k / 16) * 1.5,
        size = 1.5 - k * 0.055;
      works.box(stone, s.sub(Math.cos(a) * r, 0.1, Math.sin(a) * r, k * 0.7), 0, 0, 0, size, 0.8 + (16 - k) * 0.13, size * 0.86, scaled(0x8a8377, 0.8 + 0.4 * hash2(k, 5)));
    }
    this.vents.push(s.at(0, 1.6, 0), s.at(2.4, 0.5, 1), s.at(-2, 0.5, -1.8));
    // Footbath: a long warm channel with benches under pergolas.
    const bath = s.sub(0, 0, 12);
    works.box(stone, bath, 0, 0, 0, 30, 0.42, 2.9, 0xb9b0a2);
    works.box(props, bath, 0, 0.43, 0, 29, 0.02, 1.2, 0x64a09b);
    for (const v of [-1.05, 1.05]) works.box(props, bath, 0, 0.42, v, 29.4, 0.09, 0.62, 0x9a7650);
    for (let k = 0; k <= 6; k++) {
      const a = -13.5 + k * 4.5;
      for (const v of [-2, 2]) props.tube(bath.at(a, 0, v), bath.at(a, 2.9, v), 0.11, 0.1, 0x6b4a30, 8);
      props.beam(bath.at(a, 2.95, -2.5), bath.at(a, 2.95, 2.5), 0.14, 0.2, 0x7a5638);
      if (k % 2 === 0) this.vents.push(bath.at(a, 0.6, 0));
    }
    for (let k = 0; k <= 9; k++) props.beam(bath.at(-14, 3.12, -2.4 + k * 0.53), bath.at(14, 3.12, -2.4 + k * 0.53), 0.09, 0.12, 0x8a6442);
    // Name stone at the edge of the park.
    const stele = s.sub(-13, 0, -7, 0.3);
    works.box(stone, stele, 0, 0, 0, 5.6, 0.5, 1.8, 0x9d9486);
    for (let k = 0; k < 5; k++) works.box(stone, stele, -1.8 + k * 0.9, 0.4, 0, 1.05, 1.7 + 0.45 * Math.sin(k * 1.3 + 0.6), 0.8, scaled(0x8f8778, 0.95 + 0.06 * k));
    works.panel.board(stele.at(-2.1, 0.75, 0.42), stele.at(2.1, 0.75, 0.42), stele.at(2.1, 1.92, 0.42), stele.at(-2.1, 1.92, 0.42), this.sheet.board('수안보온천'));
    works.hanok(s.sub(15, 0, -6, -0.4), 5, 5, 2.9, { open: true, base: 0.5, rise: 2.2 });
    this.put(works, x, z, 1500);
    // Vents of the bath houses across the village.
    for (const [bx, , bz, , , , h, kind] of this.route.pack.route.buildings) if (kind === 'hotel') this.vents.push([bx + 3, this.ground.height(bx, bz) + h + 2.4, bz - 2]);
  }

  private addSteam() {
    const puffs = 9,
      n = this.vents.length * puffs,
      g = new InstancedBufferGeometry(),
      quad = new PlaneGeometry(1, 1),
      at = new Float32Array(n * 3),
      seed = new Float32Array(n * 2);
    g.setIndex(quad.index);
    g.setAttribute('position', quad.getAttribute('position'));
    this.vents.forEach((v, i) => {
      for (let k = 0; k < puffs; k++) {
        at.set(v, 3 * (i * puffs + k));
        seed.set([(k + hash2(i, k)) / puffs, hash2(k, i + 9)], 2 * (i * puffs + k));
      }
    });
    g.setAttribute('aAt', new InstancedBufferAttribute(at, 3));
    g.setAttribute('aSeed', new InstancedBufferAttribute(seed, 2));
    const mesh = new Mesh(
      g,
      new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: NormalBlending,
        uniforms: { ...shared, uDense: { value: 0.3 } },
        vertexShader: /* glsl */ `
          attribute vec3 aAt; attribute vec2 aSeed; uniform float uTime; varying vec2 q; varying float vAge; varying vec3 vWorld;
          void main(){
            float t = fract(uTime*(.075+.03*aSeed.y)+aSeed.x);
            vec3 p = aAt+vec3(t*t*3.2+sin(t*6.+aSeed.y*9.)*.35,t*6.4,t*1.5);
            vec4 v = viewMatrix*vec4(p,1.);
            v.xy += position.xy*(.8+t*4.6);
            q = position.xy*2.; vAge = t; vWorld = p;
            gl_Position = projectionMatrix*v;
          }`,
        fragmentShader: `varying vec2 q; varying float vAge; uniform float uDense;\n${FRAGMENT_LIB}\nvoid main(){
          float a = smoothstep(1.,.1,length(q))*smoothstep(0.,.12,vAge)*(1.-vAge)*(1.-vAge)*uDense;
          vec3 c = uMist*1.5+uLamp*.12*localLight(vWorld).x;
          gl_FragColor = vec4(aerial(c,vWorld),a); }`,
      }),
    );
    mesh.frustumCulled = false;
    mesh.renderOrder = 5;
    mesh.name = 'steam';
    this.steam.push(mesh as never);
    this.group.add(mesh);
  }

  // ------------------------------------------------------------ day by day

  light({ season, time, weather }: Moment, exposure: number) {
    if (this.spill) this.spill.visible = weather === 'rain' || season === 'summer';
    if (this.rainbow) this.rainbow.uniforms.uOn.value = time === 'night' ? 0.8 : time === 'sunset' ? 0.7 / Math.max(exposure, 0.3) : 0;
    // Steam shows best in cold air.
    for (const m of this.steam) m.material.uniforms.uDense.value = { spring: 0.24, summer: 0.12, autumn: 0.3, winter: 0.5 }[season] * (time === 'day' ? 0.7 : 1);
  }

  update(eye: Vector3) {
    for (const p of this.pieces) p.group.visible = Math.hypot(p.x - eye.x, p.z - eye.z) < p.reach;
    if (this.steam[0]) this.steam[0].visible = this.vents.length > 0 && Math.hypot(this.vents[0][0] - eye.x, this.vents[0][2] - eye.z) < 1200;
  }

  dispose() {
    this.group.traverse((o) => {
      if (o instanceof Mesh) o.geometry.dispose();
    });
    this.rainbow?.dispose();
    (this.spill?.material as MeshStandardMaterial | undefined)?.dispose();
    for (const m of this.steam) m.material.dispose();
    this.group.removeFromParent();
  }
}

