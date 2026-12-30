import {
  BufferAttribute,
  BufferGeometry,
  Group,
  Mesh,
  MeshStandardMaterial,
  ShapeUtils,
  Vector2,
  Vector3,
  type DataArrayTexture,
} from 'three';
import { clamp, hash2 } from '../engine/noise';
import type { Quality } from '../engine/quality';
import { shade } from '../engine/shading';
import { arcade, terraces } from './arcade';
import { Skin } from './skins';
import { ShopSigns, PRINT, WINDOW, type Wall as Edge } from './frontage';
import type { Ground } from './ground';
import { HouseKind, type House } from './pack';
import { TILE, type TileIndex } from './paint';
import { loadLayers } from './terrain';

export { Skin } from './skins';

type RGB = [number, number, number];
type P = [number, number, number];

const WHITE: RGB = [1, 1, 1];

/** Buildings share one vertex layout: position, normal, uv in bays and storeys, tint, skin. */
export class Masonry {
  p: number[] = [];
  n: number[] = [];
  t: number[] = [];
  c: number[] = [];
  s: number[] = [];
  i: number[] = [];

  /** uv: [u0, v0, u1, v1]; corners run lower left, lower right, upper right, upper left. */
  quad(a: P, b: P, c: P, d: P, uv: number[], layer: number, variants: number, tint: RGB, seed: number) {
    const ux = b[0] - a[0],
      uy = b[1] - a[1],
      uz = b[2] - a[2],
      vx = d[0] - a[0],
      vy = d[1] - a[1],
      vz = d[2] - a[2];
    let nx = uy * vz - uz * vy,
      ny = uz * vx - ux * vz,
      nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz) || 1;
    nx /= l;
    ny /= l;
    nz /= l;
    const o = this.p.length / 3;
    this.p.push(...a, ...b, ...c, ...d);
    this.t.push(uv[0], uv[1], uv[2], uv[1], uv[2], uv[3], uv[0], uv[3]);
    for (let k = 0; k < 4; k++) {
      this.n.push(nx, ny, nz);
      this.c.push(...tint);
      this.s.push(layer, variants, seed);
    }
    this.i.push(o, o + 1, o + 2, o, o + 2, o + 3);
  }

  tri(a: P, b: P, c: P, uv: number[], layer: number, tint: RGB, seed: number) {
    const o = this.p.length / 3,
      e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]],
      f = [c[0] - a[0], c[1] - a[1], c[2] - a[2]],
      n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]],
      l = Math.hypot(...n) || 1;
    this.p.push(...a, ...b, ...c);
    this.t.push(...uv);
    for (let k = 0; k < 3; k++) {
      this.n.push(n[0] / l, n[1] / l, n[2] / l);
      this.c.push(...tint);
      this.s.push(layer, 1, seed);
    }
    this.i.push(o, o + 1, o + 2);
  }

  /** Upright box, uv in metres / `size`. */
  box(x: number, y: number, z: number, w: number, h: number, d: number, angle: number, tint: RGB, layer: number = Skin.Plaster, size = 4) {
    const c = Math.cos(angle),
      s = Math.sin(angle),
      at = (i: number, j: number, k: number): P => [x + (i * w * c + k * d * s) / 2, y + j * h, z + (-i * w * s + k * d * c) / 2],
      u = w / size,
      v = h / size,
      q = d / size;
    this.quad(at(-1, 0, 1), at(1, 0, 1), at(1, 1, 1), at(-1, 1, 1), [0, 0, u, v], layer, 1, tint, 1);
    this.quad(at(1, 0, -1), at(-1, 0, -1), at(-1, 1, -1), at(1, 1, -1), [0, 0, u, v], layer, 1, tint, 1);
    this.quad(at(1, 0, 1), at(1, 0, -1), at(1, 1, -1), at(1, 1, 1), [0, 0, q, v], layer, 1, tint, 1);
    this.quad(at(-1, 0, -1), at(-1, 0, 1), at(-1, 1, 1), at(-1, 1, -1), [0, 0, q, v], layer, 1, tint, 1);
    this.quad(at(-1, 1, 1), at(1, 1, 1), at(1, 1, -1), at(-1, 1, -1), [0, 0, u, q], Skin.Plaster, 1, tint, 1);
  }

  geometry(x: number, z: number) {
    const n = this.p.length / 3,
      position = new Float32Array(this.p.length),
      normal = new Int8Array(n * 4),
      color = new Uint8Array(n * 4),
      skin = new Uint8Array(n * 4),
      g = new BufferGeometry();
    for (let i = 0; i < n; i++) {
      position[3 * i] = this.p[3 * i] - x;
      position[3 * i + 1] = this.p[3 * i + 1];
      position[3 * i + 2] = this.p[3 * i + 2] - z;
      for (let k = 0; k < 3; k++) {
        normal[4 * i + k] = this.n[3 * i + k] * 127;
        color[4 * i + k] = clamp(Math.sqrt(this.c[3 * i + k]) * 170, 0, 255);
        skin[4 * i + k] = this.s[3 * i + k];
      }
    }
    g.setAttribute('position', new BufferAttribute(position, 3));
    g.setAttribute('normal', new BufferAttribute(normal, 4, true));
    g.setAttribute('uv', new BufferAttribute(new Float32Array(this.t), 2));
    g.setAttribute('aTint', new BufferAttribute(color, 4, true));
    g.setAttribute('aSkin', new BufferAttribute(skin, 4));
    g.setIndex(n > 65535 ? new BufferAttribute(new Uint32Array(this.i), 1) : new BufferAttribute(new Uint16Array(this.i), 1));
    g.computeBoundingSphere();
    return g;
  }
}

let skins: Promise<[DataArrayTexture, DataArrayTexture]> | undefined;
export const loadFacades = (base: string, anisotropy: number, shrink: number) =>
  (skins ??= Promise.all([
    loadLayers(base + 'facade.webp', anisotropy, shrink),
    loadLayers(base + 'facade-relief.webp', anisotropy, shrink),
  ]));

/** The material of every building; night switches on windows and signs. */
export class FacadeMaterial {
  readonly material: MeshStandardMaterial;
  private night = { value: new Vector3(0, 0, 0) };

  constructor(
    [colour, relief]: [DataArrayTexture, DataArrayTexture],
    readonly signs: ShopSigns,
  ) {
    const m = new MeshStandardMaterial({ roughness: 0.86 });
    Object.assign(m, { defines: { STANDARD: '', USE_UV: '' } });
    this.material = shade(m, {
      id: 'facade',
      porous: 0.35,
      outdoors: true,
      uniforms: { uFacade: { value: colour }, uRelief: { value: relief }, uNight: this.night, uPrint: { value: signs.texture } },
      vertex: (s) =>
        s
          .replace('#include <common>', '#include <common>\nattribute vec4 aTint;\nattribute vec4 aSkin;\nvarying vec3 vTint;\nflat varying vec3 vSkin;')
          .replace('#include <begin_vertex>', '#include <begin_vertex>\nvTint = aTint.rgb*aTint.rgb*2.25;\nvSkin = aSkin.xyz;'),
      fragment: (s) =>
        s
          .replace(
            'float skyOpen',
            `varying vec3 vTint;\nflat varying vec3 vSkin;\nuniform highp sampler2DArray uFacade;\nuniform highp sampler2DArray uRelief;\nuniform vec3 uNight; uniform sampler2D uPrint;
            float dice(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*27183.17); }
            float glass = 0., lampOn = 0.;\nvec3 relief = vec3(0.,0.,1.), signLight = vec3(0.);\nfloat skyOpen`,
          )
          .replace(
            '#include <map_fragment>',
            /* glsl */ `
            {
              if (vSkin.x >= ${PRINT}.0) {
                vec3 panel = texture2D(uPrint, vUv).rgb;
                diffuseColor.rgb = panel;
                if (vSkin.x == ${WINDOW}.0) {
                  glass = .88;
                  signLight = panel * (uNight.z > 0. ? 1.6 * uNight.z : .25);
                } else signLight = panel * (uNight.z > 0. ? 1.32 * uNight.z : .09) * vSkin.z;
              } else {
              vec2 cell = floor(vUv), q = fract(vUv);
              q.y = 1.-q.y;
              float seed = vSkin.z, d = dice(cell+seed*3.7);
              float layer = floor(vSkin.x+.5)+floor(d*.999*floor(vSkin.y+.5));
              bool masonry = vSkin.x >= ${Skin.Stone}.0;
              if (masonry) layer = ${Skin.Plaster}.0;
              vec2 gx = dFdx(vUv)*vec2(1.,-1.), gy = dFdy(vUv)*vec2(1.,-1.);
              vec3 c = textureGrad(uFacade,vec3(q,layer),gx,gy).rgb;
              vec3 m = textureGrad(uRelief,vec3(q,layer),gx,gy).rgb;
              c *= c*(c*.25+.75);
              if (masonry) {
                bool brick = vSkin.x == ${Skin.Brick}.0;
                vec2 scale = brick ? vec2(16.,42.) : vec2(4.,6.);
                vec2 p = vUv * scale;
                vec2 footprint = max(fwidth(p),vec2(.0001));
                if (brick) p.x += mod(floor(p.y),2.)*.5;
                vec2 edge = .5-abs(fract(p)-.5);
                vec2 joint = vec2(1.)-smoothstep(vec2(0.),footprint,edge-(brick ? vec2(.012,.033) : vec2(.002,.004)));
                float grout = max(joint.x,joint.y)*(1.-smoothstep(.15,.74,max(footprint.x,footprint.y)));
                float value = dice(floor(p)+seed);
                c *= 1.+(value-.5)*(brick ? .24 : .078);
                c *= 1. - grout * (brick ? .32 : .39);
              }
              glass = smoothstep(.6,.9,m.b);
              float glow = smoothstep(.08,.4,m.b)*(1.-smoothstep(.45,.6,m.b));
              relief = vec3(m.xy*2.-1.,0.);
              float dist = length(vWorld-cameraPosition);
              // Weathering below roofs and along the ground.
              float dirt = dice(floor(vWorld.xz*.9+vWorld.y*.13))*.5+.5;
              diffuseColor.rgb = c*mix(vTint,vec3(1.),max(glass,glow))*mix(1.,.93+.09*dirt,1.-smoothstep(40.,160.,dist));
              float lit = step(dice(cell*1.7+seed+3.),uNight.x);
              vec3 warm = mix(vec3(1.,.72,.42),vec3(.86,.93,1.),step(.78,dice(cell+seed*9.1)));
              signLight = glass*lit*warm*(.35+2.4*c)*uNight.y+glow*c*uNight.z;
              }
            }`,
          )
          .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(roughness,.07,glass);')
          .replace(
            '#include <normal_fragment_maps>',
            /* glsl */ `
            {
              vec3 e0 = dFdx(-vViewPosition), e1 = dFdy(-vViewPosition);
              vec2 s0 = dFdx(vUv), s1 = dFdy(vUv);
              vec3 a1 = cross(e1,normal), a0 = cross(normal,e0);
              vec3 T = a1*s0.x+a0*s1.x, B = a1*s0.y+a0*s1.y;
              float k = max(dot(T,T),dot(B,B));
              if (k>0.) normal = normalize(normal+(T*relief.x+B*relief.y)*inversesqrt(k)*.9*(1.-smoothstep(60.,200.,length(vViewPosition))));
              // Panes are never perfectly aligned.
              if (glass>.5) normal = normalize(normal+(viewMatrix*vec4((dice(floor(vUv*4.)+vSkin.z)-.5)*.05,(dice(floor(vUv*4.)+7.)-.5)*.05,0.,0.)).xyz);
            }`,
          )
          .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += signLight;'),
    });
  }

  setLight(time: string) {
    if (time === 'night') this.night.value.set(0.36, 0.16, 0.075);
    else if (time === 'sunset') this.night.value.set(0.2, 0.42, 0.55);
    else this.night.value.set(0, 0, 0);
  }
}

const ROOFS: RGB[] = [
  [0.07, 0.17, 0.34],
  [0.42, 0.14, 0.06],
  [0.13, 0.14, 0.15],
  [0.2, 0.11, 0.075],
  [0.09, 0.2, 0.13],
];
const PAINTS: RGB[] = [
  [0.92, 0.9, 0.85],
  [0.86, 0.8, 0.68],
  [0.95, 0.94, 0.92],
  [0.8, 0.72, 0.62],
  [0.72, 0.76, 0.76],
  [0.9, 0.82, 0.74],
];
const TRIMS: RGB[] = [
  [0.45, 0.33, 0.25],
  [0.33, 0.42, 0.55],
  [0.5, 0.48, 0.44],
  [0.36, 0.48, 0.4],
  [0.62, 0.42, 0.3],
];

/** Turn one surveyed outline into a building that suits its use. */
export function raise(m: Masonry, h: House, ground: Ground, detailed: boolean, signs?: ShopSigns) {
  const n = h.ring.length / 2,
    pts = Array.from({ length: n }, (_, i) => new Vector2(h.ring[2 * i], h.ring[2 * i + 1]));
  // Walk every outline the same way round, so each edge runs left to right seen from outside.
  if (ShapeUtils.area(pts) > 0) pts.reverse();
  const seed = Math.floor(hash2(h.x * 3.1, h.z * 2.7) * 251),
    dice = (k: number) => hash2(seed + k * 17, Math.floor(h.x) + k);
  let low = 1e9,
    sum = 0;
  for (const p of pts) {
    const y = ground.height(p.x, p.y);
    low = Math.min(low, y);
    sum += y;
  }
  const floor = low + clamp((sum / n - low) * 0.6, 0, 1.6),
    foot = low - 0.7,
    edges: Edge[] = pts.map((a, i) => {
      const b = pts[(i + 1) % n],
        dx = b.x - a.x,
        dz = b.y - a.y,
        length = Math.hypot(dx, dz) || 1e-3;
      return { a, b, length, nx: -dz / length, nz: dx / length };
    }),
    longest = edges.reduce((x, e) => (e.length > x.length ? e : x)),
    angle = Math.atan2(-(longest.b.y - longest.a.y), longest.b.x - longest.a.x),
    wall = (e: Edge, y0: number, y1: number, layer: number, variants: number, bays: number, floors: number, tint: RGB, up = 0) =>
      m.quad([e.a.x, y0, e.a.y], [e.b.x, y0, e.b.y], [e.b.x, y1, e.b.y], [e.a.x, y1, e.a.y], [0, up, bays, up + floors], layer, variants, tint, seed),
    round = (length: number, bay: number) => Math.max(1, Math.round(length / bay)),
    plinth = (tint: RGB) => {
      for (const e of edges) if (floor - foot > 0.05) wall(e, foot, floor, Skin.Plaster, 1, e.length / 4, 0.3, tint);
    },
    lid = (y: number, tint: RGB, layer: number = Skin.Plaster) => {
      for (const [i, j, k] of ShapeUtils.triangulateShape(pts, [])) {
        const P3 = (v: Vector2): P => [v.x, y, v.y],
          uv = [pts[i], pts[j], pts[k]].flatMap((v) => [v.x / 6, v.y / 6]);
        // Wind the triangle so its normal points up.
        const [a, b, c] = [pts[i], pts[j], pts[k]],
          up = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x) < 0;
        if (up) m.tri(P3(a), P3(b), P3(c), uv, layer, tint, seed);
        else m.tri(P3(a), P3(c), P3(b), [uv[0], uv[1], uv[4], uv[5], uv[2], uv[3]], layer, tint, seed);
      }
    },
    [tr, tg, tb] = h.tone,
    roofPaint = (): RGB => {
      // Waterproof urethane green is everywhere; otherwise bare concrete.
      if (tg > tr * 1.12 || dice(1) < 0.42) return [0.1 + dice(2) * 0.05, 0.24 + dice(3) * 0.07, 0.16];
      return dice(2) < 0.75 ? [0.36, 0.35, 0.33] : [0.26, 0.16, 0.12];
    },
    pitched = (): RGB => {
      const base = tb > tr * 1.12 ? ROOFS[0] : tr > tb * 1.7 ? ROOFS[1] : ROOFS[2 + Math.floor(dice(4) * 3)],
        k = 0.8 + dice(5) * 0.5;
      return [base[0] * k, base[1] * k, base[2] * k];
    };

  /** Parapet, painted deck and the clutter Korean flat roofs collect. */
  const flat = (top: number, tint: RGB, stair = true) => {
    const rim = top + 1.05;
    for (const e of edges) {
      wall(e, top, rim, Skin.Plaster, 1, e.length / 4, 0.28, tint);
    }
    lid(top + 0.12, roofPaint());
    const area = Math.abs(ShapeUtils.area(pts));
    if (stair && area > 55 && n < 14) {
      const x = h.x + Math.cos(angle) * longest.length * (dice(6) - 0.5) * 0.3,
        z = h.z - Math.sin(angle) * longest.length * (dice(6) - 0.5) * 0.3;
      m.box(x, top, z, 3.4, 2.7, 3.2, angle, tint);
      if (detailed && dice(7) > 0.45) {
        const c = Math.cos(angle + 1.2),
          s = Math.sin(angle + 1.2);
        m.box(x + c * 3.4, top + 0.1, z - s * 3.4, 1.5, 1.7, 1.5, angle + 0.4, dice(8) > 0.5 ? [0.78, 0.58, 0.08] : [0.12, 0.3, 0.55]);
      }
      if (detailed) for (let k = 0; k < 3; k++) if (dice(20 + k) > 0.5) m.box(x + (dice(23 + k) - 0.5) * 7, top + 0.12, z + (dice(26 + k) - 0.5) * 7, 0.9, 0.75, 0.4, angle, [0.82, 0.83, 0.82]);
    }
  };

  /** Gable or hip roof over a four-cornered plan; false when the outline is too odd. */
  const hat = (top: number, tint: RGB, layer: number, pitch: number, hip: number, eaves: number, gable: { layer: number; tint: RGB }) => {
    if (n !== 4) return false;
    const k = edges[0].length + edges[2].length >= edges[1].length + edges[3].length ? 0 : 1,
      e = [0, 1, 2, 3].map((i) => edges[(i + k) % 4]),
      width = (e[1].length + e[3].length) / 2,
      long = (e[0].length + e[2].length) / 2;
    if (width < 2.5 || Math.abs(e[0].length - e[2].length) > long * 0.4) return false;
    const rise = clamp(width * pitch, 0.6, 7),
      out = (p: Vector2, u: Edge, v: Edge): [number, number] => [p.x + (u.nx + v.nx) * eaves, p.y + (u.nz + v.nz) * eaves],
      A = out(e[0].a, e[3], e[0]),
      B = out(e[0].b, e[0], e[1]),
      C = out(e[2].a, e[1], e[2]),
      D = out(e[2].b, e[2], e[3]),
      y = top - eaves * pitch * 1.4,
      mid = (p: number[], q: number[]) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2],
      R0 = mid(D, A),
      R1 = mid(B, C),
      inset = hip ? Math.min(0.45, (width * 0.5) / long) * hip : 0,
      r0: P = [R0[0] + (R1[0] - R0[0]) * inset, top + rise, R0[1] + (R1[1] - R0[1]) * inset],
      r1: P = [R1[0] + (R0[0] - R1[0]) * inset, top + rise, R1[1] + (R0[1] - R1[1]) * inset],
      low3 = (p: number[]): P => [p[0], y, p[1]],
      size = layer === Skin.Tile ? 3 : 6,
      slant = Math.hypot(width / 2 + eaves, rise) / size,
      u = long / size;
    m.quad(low3(A), low3(B), r1, r0, [0, 0, u, slant], layer, 1, tint, seed);
    m.quad(low3(C), low3(D), r0, r1, [0, 0, u, slant], layer, 1, tint, seed);
    if (hip) {
      m.tri(low3(B), low3(C), r1, [0, 0, width / size, 0, width / size / 2, slant], layer, tint, seed);
      m.tri(low3(D), low3(A), r0, [0, 0, width / size, 0, width / size / 2, slant], layer, tint, seed);
    } else
      for (const [p, q, r] of [
        [e[1].a, e[1].b, r1],
        [e[3].a, e[3].b, r0],
      ] as [Vector2, Vector2, P][])
        m.tri([p.x, top, p.y], [q.x, top, q.y], [(p.x + q.x) / 2, r[1] - 0.12, (p.y + q.y) / 2], [0, 0, width / 4, 0, width / 8, rise / 4], gable.layer, gable.tint, seed);
    return true;
  };

  const top = floor + h.height,
    paint = PAINTS[Math.floor(dice(9) * PAINTS.length)];

  const street = h.frontage && signs?.wall(h, edges);
  if (street && h.frontage.finish) {
    const parapet = arcade(m, h, edges, street, floor, foot, seed, signs, ground);
    flat(top, parapet, false);
    return;
  }
  if (h.kind === HouseKind.Apartment && h.label === '코아루 더테라스') {
    const parapet = terraces(m, h, edges, floor, foot, seed, signs, ground);
    flat(top, parapet);
    return;
  }
  if (street && signs.forecourt(m, h, street, floor)) return;
  if (street) signs.frontage(m, h, street, floor, h.height, detailed);
  if (signs && h.label && h.kind !== HouseKind.Apartment) {
    const w = Math.min(15, longest.length * 0.85);
    signs.panel(m, longest, h.label, longest.length / 2, top - Math.min(2.5, w * 0.22), w, Math.min(2.2, w * 0.2));
  }

  switch (h.kind) {
    case HouseKind.Apartment: {
      const storeys = Math.max(2, Math.round(h.height / 2.85)),
        cluster = Math.floor(hash2(Math.floor(h.x / 260), Math.floor(h.z / 260)) * 97),
        body = PAINTS[[0, 2, 5, 2][cluster % 4]],
        trim = TRIMS[cluster % TRIMS.length],
        base = Math.min(3, storeys - 1),
        crown = storeys > 8 ? 2 : 1,
        y1 = floor + base * 2.85,
        y2 = floor + (storeys - crown) * 2.85,
        y3 = floor + storeys * 2.85;
      plinth(trim);
      for (const e of edges) {
        const long = e.length > (h.label ? Math.min(16, longest.length * 0.75) : 11),
          sunny = e.nz > 0.25 || (Math.abs(e.nz) <= 0.25 && e.nx > 0);
        if (e.length < 1.2) {
          wall(e, floor, y3, Skin.Plaster, 1, e.length / 4, 4, body);
          continue;
        }
        if (h.label && e.length >= 7 && !long && storeys >= 7 && signs) {
          const span = Math.min(11, e.length * 0.9);
          signs.panel(m, e, h.label, e.length / 2, y3 - 5.6, span, span * 0.24, 0.11, true);
        }
        if (long && sunny) {
          const bays = round(e.length, 4.1);
          wall(e, floor, y1, Skin.AptFront, 4, bays, base, trim.map((v) => v * 1.25) as RGB);
          wall(e, y1, y2, Skin.AptFront, 4, bays, storeys - base - crown, body, base);
          wall(e, y2, y3, Skin.AptFront, 4, bays, crown, trim.map((v) => 0.35 + v * 0.8) as RGB, storeys - crown);
        } else if (long) {
          const bays = round(e.length, 4.1);
          wall(e, floor, floor + 2.85, Skin.Lobby, 1, Math.max(1, Math.round(bays / 3)), 1, trim);
          wall(e, floor + 2.85, y2, Skin.AptRear, 2, bays, storeys - 1 - crown, body, 1);
          wall(e, y2, y3, Skin.AptRear, 2, bays, crown, trim.map((v) => 0.35 + v * 0.8) as RGB, storeys - crown);
        } else {
          // Gable end with the block number painted large.
          wall(e, floor, y1, Skin.Plaster, 1, 1, 1, trim);
          wall(e, y1, y3, Skin.Plaster, 1, 1, storeys / 4, body);
          if (!h.label && e.length > 7.5 && storeys > 7) {
            const s = Math.min(e.length * 0.72, 8.5),
              cx = (e.a.x + e.b.x) / 2 + e.nx * 0.06,
              cz = (e.a.y + e.b.y) / 2 + e.nz * 0.06,
              tx = (e.b.x - e.a.x) / e.length,
              tz = (e.b.y - e.a.y) / e.length,
              y = y3 - s - 2.4;
            m.quad(
              [cx - (tx * s) / 2, y, cz - (tz * s) / 2],
              [cx + (tx * s) / 2, y, cz + (tz * s) / 2],
              [cx + (tx * s) / 2, y + s, cz + (tz * s) / 2],
              [cx - (tx * s) / 2, y + s, cz - (tz * s) / 2],
              [0.02, 0.02, 0.98, 0.98],
              Skin.Number + (seed % 5),
              1,
              body,
              seed,
            );
          }
        }
      }
      if (h.label && detailed && storeys >= 10) {
        // Framed elevations, full height stair cores and a darker ground-level arcade.
        for (const e of edges) {
          if (e.length < 13) continue;
          const angle = Math.atan2(e.nx, e.nz);
          const span = Math.max(1, Math.round(e.length / 12));
          for (let k = 0; k <= span; k++) {
            const u = 0.37 + ((e.length - 0.74) * k) / span;
            m.box(
              e.a.x + u * e.nz + e.nx * 0.16,
              y1,
              e.a.y - u * e.nx + e.nz * 0.16,
              k === 0 || k === span ? 0.63 : 0.34,
              y3 - y1 + 0.6,
              0.54,
              angle,
              [0.74, 0.74, 0.71],
            );
          }
          if (e.length > 20) {
            m.box((e.a.x + e.b.x) / 2 + e.nx * 0.44, y1 - 0.65, (e.a.y + e.b.y) / 2 + e.nz * 0.44, e.length, 0.52, 1.1, angle, trim);
            m.box((e.a.x + e.b.x) / 2 + e.nx * 0.23, y2, (e.a.y + e.b.y) / 2 + e.nz * 0.23, e.length, 0.45, 0.66, angle, trim);
          }
        }
      }
      for (const e of edges) wall(e, y3, y3 + 1.3, Skin.Plaster, 1, e.length / 4, 0.3, trim);
      lid(y3 + 0.2, [0.4, 0.39, 0.37]);
      const rooms = Math.max(1, Math.round(longest.length / 22));
      for (let k = 0; k < rooms; k++) {
        const t = (k + 0.5) / rooms - 0.5;
        m.box(h.x + Math.cos(angle) * longest.length * t, y3, h.z - Math.sin(angle) * longest.length * t, 6.4, 4.6, Math.min(6.5, h.radius), angle, body);
        m.box(h.x + Math.cos(angle) * longest.length * t, y3 + 4.6, h.z - Math.sin(angle) * longest.length * t, 7.2, 0.35, Math.min(7.2, h.radius + 0.6), angle, trim);
      }
      return;
    }
    case HouseKind.House: {
      const two = h.height > 5,
        brick = dice(10) < 0.34,
        layer = brick ? Skin.Villa + Math.floor(dice(11) * 4) : Skin.House + (dice(11) > 0.6 ? 1 : 0),
        tint = brick ? WHITE : paint;
      plinth([0.5, 0.49, 0.46]);
      for (const e of edges) {
        const bays = round(e.length, 3.5),
          storeys = two ? 2 : 1;
        if (e === longest && bays > 1) {
          const f = 1 / bays,
            at = (t: number) => new Vector2(e.a.x + (e.b.x - e.a.x) * t, e.a.y + (e.b.y - e.a.y) * t);
          wall({ ...e, b: at(f), length: e.length * f }, floor, floor + h.height / storeys, Skin.Door, 1, 1, 1, paint);
          wall({ ...e, a: at(f), length: e.length * (1 - f) }, floor, floor + h.height / storeys, layer, 1, bays - 1, 1, tint);
          if (two) wall(e, floor + h.height / 2, top, layer, 1, bays, 1, tint, 1);
        } else if (e.length > 2.4) wall(e, floor, top, layer, 1, bays, storeys, tint);
        else wall(e, floor, top, Skin.Plaster, 1, e.length / 4, h.height / 4, brick ? [0.5, 0.3, 0.22] : paint);
      }
      const tiled = dice(12) < 0.62;
      if (dice(13) < 0.76 && hat(top, pitched(), tiled ? Skin.Tile : Skin.Metal, 0.26, dice(14) > 0.5 ? 1 : 0, 0.55, { layer: Skin.Plaster, tint: paint })) return;
      flat(top, paint, two);
      return;
    }
    case HouseKind.Villa: {
      const storeys = Math.max(2, Math.round(h.height / 2.9)),
        layer = Skin.Villa + Math.floor(dice(11) * 4),
        open = dice(15) < 0.55,
        y1 = floor + h.height / storeys;
      plinth([0.45, 0.44, 0.41]);
      for (const e of edges) {
        if (e.length < 2.2) {
          wall(e, floor, top, layer, 1, 0.4, storeys, WHITE);
          continue;
        }
        wall(e, floor, y1, open ? Skin.Pilotis : Skin.Lobby, 1, round(e.length, open ? 4.6 : 6), 1, WHITE);
        wall(e, y1, top, layer, 1, round(e.length, 3.7), storeys - 1, WHITE, 1);
      }
      flat(top, [0.62, 0.58, 0.52]);
      return;
    }
    case HouseKind.Shop:
    case HouseKind.Hotel:
    case HouseKind.Office:
    case HouseKind.Public: {
      const storeys = Math.max(1, Math.round(h.height / 3.5)),
        ground0 = Math.min(h.height, 3.9),
        y1 = floor + ground0,
        shop = h.kind === HouseKind.Shop,
        office = h.kind === HouseKind.Office || h.kind === HouseKind.Public,
        skin = office ? (dice(16) > 0.5 ? Skin.Office + 1 : Skin.Office) : h.kind === HouseKind.Hotel ? (dice(16) > 0.5 ? Skin.Villa + 3 : Skin.Villa + 1) : dice(16) > 0.5 ? Skin.Villa + Math.floor(dice(17) * 4) : Skin.House;
      plinth([0.42, 0.41, 0.39]);
      for (const e of edges) {
        const front = e === street || (e.length > 5.2 && (e.length > longest.length * 0.55 || dice(30 + Math.round(e.nx * 3)) > 0.6));
        if (e.length < 1.6) {
          wall(e, floor, top, Skin.Plaster, 1, 0.4, storeys, paint);
          continue;
        }
        if (shop && front && street === e && h.frontage.tenants.some((t) => t[2] === 1)) {
          // Draw only the glass and threshold from the old texture, omitting its fictional shop name.
          const units = h.frontage.tenants.filter((t) => t[2] === 1).length;
          m.quad(
            [e.a.x, floor, e.a.y],
            [e.b.x, floor, e.b.y],
            [e.b.x, y1, e.b.y],
            [e.a.x, y1, e.a.y],
            [0, 0.015, units, 0.702],
            Skin.Front,
            8,
            WHITE,
            seed,
          );
        } else wall(e, floor, y1, front ? Skin.Lobby : Skin.Plaster, 1, round(e.length, front ? 7 : 5), 1, front ? WHITE : paint);
        if (top - y1 > 1.5) {
          const up = Math.max(1, storeys - 1);
          if (shop && front) wall(e, y1, top, Skin.Office, 2, round(e.length, 4), up, WHITE, 1);
          else wall(e, y1, top, skin, 1, round(e.length, office ? 3.4 : 3.8), up, office || skin >= Skin.Villa && skin < Skin.Villa + 4 ? WHITE : paint, 1);
        }
      }
      flat(top, office ? [0.55, 0.56, 0.55] : paint);
      if (h.kind === HouseKind.Hotel && !street) {
        const s = Math.min(9, longest.length * 0.6);
        m.box(h.x, top + 1, h.z, s, 2.6, 0.5, angle, [0.62, 0.16, 0.1]);
      }
      return;
    }
    case HouseKind.School: {
      const storeys = Math.max(1, Math.round(h.height / 3.6));
      plinth([0.5, 0.48, 0.45]);
      for (const e of edges) {
        if (e.length < 4) wall(e, floor, top, Skin.Plaster, 1, e.length / 4, storeys, [0.78, 0.56, 0.42]);
        else wall(e, floor, top, Skin.School, 1, round(e.length, 4.5), storeys, WHITE);
      }
      flat(top, [0.86, 0.84, 0.79]);
      return;
    }
    case HouseKind.Factory:
    case HouseKind.Barn:
    case HouseKind.Shed: {
      const blue = tb > tr * 1.1,
        roof: RGB = blue ? [0.1, 0.24, 0.46] : tr > tb * 1.8 ? [0.4, 0.15, 0.08] : [clamp(tr * 2.2, 0.2, 0.75), clamp(tg * 2.1, 0.2, 0.75), clamp(tb * 2.2, 0.2, 0.75)],
        side: RGB = h.kind === HouseKind.Factory ? (dice(18) > 0.6 ? [0.62, 0.7, 0.76] : [0.9, 0.9, 0.88]) : [0.62, 0.6, 0.55],
        bay = h.kind === HouseKind.Factory ? 6.4 : 4.4;
      plinth([0.45, 0.44, 0.41]);
      for (const e of edges) {
        const bays = round(e.length, bay);
        if (h.height > 6) {
          const y = floor + h.height * 0.56;
          wall(e, floor, y, e.length > 14 ? Skin.PanelWindow : Skin.Panel, e.length > 14 ? 2 : 1, bays, 1, side);
          wall(e, y, top, Skin.Panel, 1, bays, 1, side, 1);
        } else wall(e, floor, top, dice(19) > 0.5 && e === longest ? Skin.Shutter : Skin.Panel, 1, bays, 1, side);
      }
      if (hat(top, roof, Skin.Metal, h.kind === HouseKind.Factory ? 0.1 : 0.2, 0, 0.4, { layer: Skin.Panel, tint: side })) return;
      for (const e of edges) wall(e, top, top + 0.9, Skin.Metal, 1, e.length / 6, 0.15, roof);
      lid(top + 0.3, roof, Skin.Metal);
      return;
    }
    case HouseKind.Greenhouse: {
      // Vinyl tunnel along the long side.
      const c = Math.cos(angle),
        s = -Math.sin(angle);
      let u0 = 1e9,
        u1 = -1e9,
        v0 = 1e9,
        v1 = -1e9;
      for (const p of pts) {
        const u = (p.x - h.x) * c + (p.y - h.z) * s,
          v = -(p.x - h.x) * s + (p.y - h.z) * c;
        u0 = Math.min(u0, u);
        u1 = Math.max(u1, u);
        v0 = Math.min(v0, v);
        v1 = Math.max(v1, v);
      }
      const spans = Math.max(1, Math.round((v1 - v0) / 7.5)),
        w = (v1 - v0) / spans,
        at = (u: number, v: number, y: number): P => [h.x + u * c - v * s, y, h.z + u * s + v * c];
      for (let k = 0; k < spans; k++)
        for (let j = 0; j < 7; j++) {
          const arc = (q: number): [number, number] => [v0 + w * (k + 0.5 - 0.5 * Math.cos((q / 7) * Math.PI)), low - 0.3 + 0.9 + Math.sin((q / 7) * Math.PI) * Math.min(2.7, w * 0.42)],
            [a, ya] = arc(j),
            [b, yb] = arc(j + 1);
          m.quad(at(u0, a, ya), at(u1, a, ya), at(u1, b, yb), at(u0, b, yb), [0, j * 0.3, (u1 - u0) / 9, j * 0.3 + 0.3], Skin.Film, 1, [0.95, 0.97, 0.96], seed);
          for (const u of [u0, u1]) m.quad(at(u, a, low - 0.6), at(u, b, low - 0.6), at(u, b, yb), at(u, a, ya), [0, 0, 0.2, 0.4], Skin.Film, 1, [0.86, 0.9, 0.88], seed);
        }
      return;
    }
    case HouseKind.Church: {
      plinth([0.45, 0.42, 0.38]);
      for (const e of edges) wall(e, floor, top, e.length < 2 ? Skin.Plaster : Skin.Villa, 1, round(e.length, 4), Math.max(1, Math.round(h.height / 4.5)), WHITE);
      if (!hat(top, [0.2, 0.12, 0.09], Skin.Tile, 0.42, 0, 0.4, { layer: Skin.Villa, tint: WHITE })) flat(top, [0.6, 0.42, 0.33], false);
      const x = longest.a.x * 0.85 + h.x * 0.15,
        z = longest.a.y * 0.85 + h.z * 0.15;
      m.box(x, floor, z, 4, h.height + 7, 4, angle, WHITE, Skin.Villa, 5);
      for (let k = 0; k < 5; k++) m.box(x, top + 7 + k * 1.1, z, 3.6 - k * 0.72, 1.12, 3.6 - k * 0.72, angle, [0.3, 0.32, 0.34], Skin.Metal);
      m.box(x, top + 12.4, z, 0.28, 3, 0.28, angle, [1.6, 0.1, 0.06]);
      m.box(x, top + 14, z, 1.5, 0.28, 0.28, angle, [1.6, 0.1, 0.06]);
      return;
    }
  }
}

/** The real town, tile by tile. */
export class Town {
  readonly group = new Group();
  private tiles = new Map<string, Mesh | null>();

  constructor(
    private ground: Ground,
    private index: TileIndex,
    private facade: FacadeMaterial,
    private quality: Quality,
  ) {
    this.group.name = 'town';
  }

  private build(cx: number, cz: number, gap: number) {
    const x = cx * TILE,
      z = cz * TILE,
      m = new Masonry();
    for (const h of this.index.at(this.index.houses, x + 1, z + 1)) {
      // A house belongs to the tile that holds its centre.
      if (Math.floor(h.x / TILE) !== cx || Math.floor(h.z / TILE) !== cz) continue;
      raise(m, h, this.ground, gap < 700 || !!h.frontage, this.facade.signs);
    }
    for (const [u, v, bearing, , label] of this.ground.gardens) {
      if (!label || Math.floor(u / TILE) !== cx || Math.floor(v / TILE) !== cz) continue;
      this.facade.signs.estate(m, u, v, this.ground.height(u, v), bearing, label);
    }
    if (!m.i.length) return null;
    const mesh = new Mesh(m.geometry(x, z), this.facade.material);
    mesh.position.set(x, 0, z);
    mesh.updateMatrix();
    mesh.matrixAutoUpdate = false;
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.name = 'town';
    this.group.add(mesh);
    return mesh;
  }

  update(eye: Vector3, budget: number) {
    const start = performance.now(),
      reach = this.quality.buildings,
      cx = Math.floor(eye.x / TILE),
      cz = Math.floor(eye.z / TILE),
      n = Math.ceil(reach / TILE),
      wait: [number, number, number][] = [];
    for (let r = -n; r <= n; r++)
      for (let c = -n; c <= n; c++) {
        const d = Math.hypot((cx + c + 0.5) * TILE - eye.x, (cz + r + 0.5) * TILE - eye.z);
        if (d < reach && !this.tiles.has(cx + c + ',' + (cz + r))) wait.push([d, cx + c, cz + r]);
      }
    wait.sort((a, b) => a[0] - b[0]);
    let left = wait.length;
    for (const [d, c, r] of wait) {
      this.tiles.set(c + ',' + r, this.build(c, r, d));
      left--;
      if (performance.now() - start > budget) break;
    }
    for (const [k, mesh] of this.tiles) {
      const [c, r] = k.split(',').map(Number);
      if (Math.hypot((c + 0.5) * TILE - eye.x, (r + 0.5) * TILE - eye.z) > reach + 600) {
        if (mesh) {
          mesh.geometry.dispose();
          this.group.remove(mesh);
        }
        this.tiles.delete(k);
      }
    }
    return left > 0;
  }

  dispose() {
    this.group.removeFromParent();
    for (const m of this.tiles.values()) m?.geometry.dispose();
  }
}
