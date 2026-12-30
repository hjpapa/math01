import { Group, Mesh, Vector3, type Material } from 'three';
import type { RoadMaterials } from './road-materials';
import { Soup, type P3 } from './soup';
import { Masonry, Skin, type FacadeMaterial } from './town';

type RGB = [number, number, number];

/** A building plot: x to the right, y up, z towards the viewer, turned by `angle`. */
export class Site {
  private c: number;
  private s: number;
  constructor(
    readonly x: number,
    readonly y: number,
    readonly z: number,
    readonly angle = 0,
  ) {
    this.c = Math.cos(angle);
    this.s = Math.sin(angle);
  }
  at = (x: number, y: number, z: number): P3 => [this.x + x * this.c + z * this.s, this.y + y, this.z - x * this.s + z * this.c];
  /** A plot inside this one. */
  sub(x: number, y: number, z: number, turn = 0) {
    const [a, b, c] = this.at(x, y, z);
    return new Site(a, b, c, this.angle + turn);
  }
}

/** Collects the parts of one landmark, sorted by material. */
export class Works {
  readonly stone = new Soup();
  readonly steel = new Soup();
  readonly props = new Soup();
  readonly glow = new Soup();
  readonly panel = new Soup();
  readonly walls = new Masonry();

  /** Upright box standing on the plot. */
  box(soup: Soup, s: Site, x: number, y: number, z: number, w: number, h: number, d: number, color: number | P3) {
    const [a, b, c] = s.at(x, y + h / 2, z);
    soup.box([a, b, c], w, h, d, color, s.angle);
  }

  /** Four walls of one facade, u in bays and v in storeys. */
  hall(s: Site, w: number, h: number, d: number, layer: number, bay: number, floor: number, tint: RGB, y = 0, sides = 'fblr') {
    const k = [
        [-1, 1, 1, 1],
        [1, 1, 1, -1],
        [1, -1, -1, -1],
        [-1, -1, -1, 1],
      ],
      floors = Math.max(1, Math.round(h / floor));
    'frbl'.split('').forEach((name, i) => {
      if (!sides.includes(name)) return;
      const [x0, z0, x1, z1] = k[i],
        long = i % 2 ? d : w,
        n = Math.max(1, Math.round(long / bay));
      this.walls.quad(
        s.at((x0 * w) / 2, y, (z0 * d) / 2), s.at((x1 * w) / 2, y, (z1 * d) / 2),
        s.at((x1 * w) / 2, y + h, (z1 * d) / 2), s.at((x0 * w) / 2, y + h, (z0 * d) / 2),
        [0, 0, n, floors], layer, 1, tint, 7,
      );
    });
  }

  /** Flat slab roof with a rim. */
  deck(s: Site, w: number, d: number, y: number, tint: RGB, rim = 0.8) {
    this.walls.box(...s.at(0, y - 0.25, 0), w + 0.5, 0.4 + rim * 0.4, d + 0.5, s.angle, tint);
  }

  /** Hip-and-gable roof of grey tiles with lifted corners, as on palaces and pavilions. */
  giwa(s: Site, w: number, d: number, y: number, rise: number, out: number, tint: RGB = [0.115, 0.12, 0.125], gable = 0.52) {
    const hx = w / 2 + out,
      hz = d / 2 + out,
      gx = Math.max(w * 0.12, hx - hz * 0.92),
      lift = 0.32 + out * 0.2,
      eave = (x: number, z: number) => y - out * 0.32 + lift * Math.max(Math.abs(x) / hx, 0) ** 4 * Math.max(Math.abs(z) / hz, 0) ** 4,
      slope = (v: number) => rise * (0.62 * v + 0.38 * v * v),
      cols = 14,
      rows = 6,
      front = (u: number, v: number, side: number): P3 => {
        const x = (2 * u - 1) * (v < gable ? hx + ((gx - hx) * v) / gable : gx),
          z = side * hz * (1 - v);
        return s.at(x, eave(x, side * hz) * (1 - v) + y * v + slope(v), z);
      },
      end = (u: number, v: number, side: number): P3 => {
        const t = v * gable,
          z = (2 * u - 1) * hz * (1 - t),
          x = side * (hx + ((gx - hx) * t) / gable);
        return s.at(x, eave(side * hx, ((2 * u - 1) * hz)) * (1 - t) + y * t + slope(t), z);
      },
      tile = 2.4;
    for (const side of [1, -1])
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          const u0 = c / cols,
            u1 = (c + 1) / cols,
            v0 = r / rows,
            v1 = (r + 1) / rows,
            [a, b] = side > 0 ? [u0, u1] : [u1, u0];
          this.walls.quad(front(a, v0, side), front(b, v0, side), front(b, v1, side), front(a, v1, side), [(u0 * 2 * hx) / tile, (v0 * hz * 1.2) / tile, (u1 * 2 * hx) / tile, (v1 * hz * 1.2) / tile], Skin.Tile, 1, tint, 3);
          if (r < 4 && c < 8) {
            const p0 = c / 8,
              p1 = (c + 1) / 8,
              q0 = r / 4,
              q1 = (r + 1) / 4,
              [e, f] = side > 0 ? [p1, p0] : [p0, p1];
            this.walls.quad(end(e, q0, side), end(f, q0, side), end(f, q1, side), end(e, q1, side), [(p0 * 2 * hz) / tile, (q0 * hz) / tile, (p1 * 2 * hz) / tile, (q1 * hz) / tile], Skin.Tile, 1, tint, 3);
          }
        }
    // Gable boards, plastered under the ridge.
    for (const side of [1, -1]) {
      const a = end(0, 1, side),
        b = end(1, 1, side),
        top = s.at(side * gx, y + slope(1) - 0.1, 0);
      if (side > 0) this.walls.tri(b, a, top, [0, 0, 1, 0, 0.5, 0.6], Skin.Plaster, [0.62, 0.5, 0.4], 3);
      else this.walls.tri(a, b, top, [0, 0, 1, 0, 0.5, 0.6], Skin.Plaster, [0.62, 0.5, 0.4], 3);
    }
    // Ridges, stacked tiles bedded in lime.
    const dark = 0x3a3d40,
      ridge = (from: P3, to: P3, size: number) => this.stone.beam([from[0], from[1] + size * 0.3, from[2]], [to[0], to[1] + size * 0.3, to[2]], size, size * 1.2, dark);
    ridge(s.at(-gx - 0.25, y + slope(1), 0), s.at(gx + 0.25, y + slope(1), 0), 0.42);
    for (const x of [-1, 1])
      for (const z of [-1, 1]) {
        ridge(s.at(x * gx, y + slope(1), 0), front(x > 0 ? 1 : 0, gable, z), 0.3);
        let last = front(x > 0 ? 1 : 0, gable, z);
        for (let k = 3; k >= 0; k--) {
          const next = front(x > 0 ? 1 : 0, (gable * k) / 4, z);
          ridge(last, next, 0.28);
          last = next;
        }
      }
    // Rafters' shadowed underside.
    const under = (x: number, z: number) => s.at(x, eave(x, z) - 0.1, z);
    for (let c = 0; c < 6; c++) {
      const x0 = -hx + (2 * hx * c) / 6,
        x1 = -hx + (2 * hx * (c + 1)) / 6;
      this.props.quad(under(x0, -hz), under(x1, -hz), under(x1, hz), under(x0, hz), [0.17, 0.075, 0.045]);
    }
  }

  /** Timber hall: platform, columns, walls between them, tiled roof. */
  hanok(s: Site, w: number, d: number, h: number, options: { open?: boolean; base?: number; rise?: number; wood?: number } = {}) {
    const { open = false, base = 0.7, rise = d * 0.36 + 0.6, wood = 0x6e2c1c } = options,
      bays = Math.max(2, Math.round(w / 3)),
      deep = Math.max(2, Math.round(d / 3)),
      top = base + h;
    this.box(this.stone, s, 0, -1.2, 0, w + 2, 1.2 + base * 0.6, d + 2, 0xb3aca0);
    this.box(this.stone, s, 0, base * 0.6, 0, w + 1.1, base * 0.4, d + 1.1, 0xbfb9ad);
    const post = (x: number, z: number) => this.props.tube(s.at(x, base, z), s.at(x, top, z), 0.19, 0.17, wood, 9);
    for (let i = 0; i <= bays; i++) for (const z of [-1, 1]) post(-w / 2 + (w * i) / bays, (z * d) / 2);
    for (let j = 1; j < deep; j++) for (const x of [-1, 1]) post((x * w) / 2, -d / 2 + (d * j) / deep);
    for (const z of [-1, 1]) {
      this.props.beam(s.at(-w / 2 - 0.3, top - 0.16, (z * d) / 2), s.at(w / 2 + 0.3, top - 0.16, (z * d) / 2), 0.26, 0.34, 0x2f5a48);
      this.props.beam(s.at(-w / 2 - 0.4, top + 0.14, (z * d) / 2), s.at(w / 2 + 0.4, top + 0.14, (z * d) / 2), 0.4, 0.22, 0x8c3a26);
    }
    for (const x of [-1, 1]) this.props.beam(s.at((x * w) / 2, top - 0.16, -d / 2), s.at((x * w) / 2, top - 0.16, d / 2), 0.26, 0.34, 0x2f5a48);
    if (!open) {
      const wall = (x0: number, z0: number, x1: number, z1: number, door: boolean) => {
        const a = s.at(x0, base, z0),
          b = s.at(x1, base, z1),
          m = base + (door ? 0.12 : 1.05),
          up = (p: P3, y: number): P3 => [p[0], s.y + y, p[2]];
        this.walls.quad(a, b, up(b, top - 0.3), up(a, top - 0.3), [0, 0, 0.6, 0.7], Skin.Plaster, 1, door ? [0.75, 0.68, 0.52] : [0.86, 0.82, 0.74], 5);
        const len = Math.hypot(b[0] - a[0], b[2] - a[2]),
          nx = (b[2] - a[2]) / -len,
          nz = (b[0] - a[0]) / len,
          p = (t: number, y: number): P3 => [a[0] + (b[0] - a[0]) * t + nx * 0.05, s.y + y, a[2] + (b[2] - a[2]) * t + nz * 0.05];
        this.props.beam(p(0, m), p(1, m), 0.08, 0.14, wood);
        if (door)
          for (let k = 0; k <= 8; k++) this.props.beam(p(0.06 + (0.88 * k) / 8, m), p(0.06 + (0.88 * k) / 8, top - 0.5), 0.045, 0.045, k % 4 ? 0x8a5a34 : wood);
        if (door) for (let k = 1; k < 5; k++) this.props.beam(p(0.06, m + ((top - 0.5 - m) * k) / 5), p(0.94, m + ((top - 0.5 - m) * k) / 5), 0.04, 0.04, 0x8a5a34);
      };
      for (let i = 0; i < bays; i++) {
        const x0 = -w / 2 + (w * i) / bays,
          x1 = -w / 2 + (w * (i + 1)) / bays,
          centre = i > 0 && i < bays - 1;
        wall(x0, d / 2, x1, d / 2, centre || bays < 4);
        wall(x1, -d / 2, x0, -d / 2, false);
      }
      for (let j = 0; j < deep; j++) {
        const z0 = -d / 2 + (d * j) / deep,
          z1 = -d / 2 + (d * (j + 1)) / deep;
        wall(w / 2, z1, w / 2, z0, false);
        wall(-w / 2, z0, -w / 2, z1, false);
      }
    } else {
      // Balustrade of an open pavilion.
      for (const z of [-1, 1]) for (const y of [0.35, 0.75]) this.props.beam(s.at(-w / 2, base + y, (z * d) / 2), s.at(w / 2, base + y, (z * d) / 2), 0.07, 0.07, wood);
      for (const x of [-1, 1]) for (const y of [0.35, 0.75]) this.props.beam(s.at((x * w) / 2, base + y, -d / 2), s.at((x * w) / 2, base + y, d / 2), 0.07, 0.07, wood);
    }
    this.giwa(s, w, d, top + 0.2, rise, 1.35);
  }

  /** Lettered board on two posts, facing the front of the plot. */
  board(s: Site, w: number, h: number, y: number, uv: number[], posts = true) {
    this.panel.board(s.at(-w / 2, y, 0.06), s.at(w / 2, y, 0.06), s.at(w / 2, y + h, 0.06), s.at(-w / 2, y + h, 0.06), uv);
    this.box(this.props, s, 0, y - 0.05, 0, w + 0.1, h + 0.1, 0.09, 0x5b4a38);
    if (posts) for (const x of [-1, 1]) this.props.tube(s.at((x * w) / 2.4, -0.8, -0.02), s.at((x * w) / 2.4, y + 0.1, -0.02), 0.07, 0.07, 0x4b3c2e, 8);
  }

  /** Turn everything collected into meshes around an origin. */
  build(materials: RoadMaterials, facade: FacadeMaterial, origin: Vector3, name: string) {
    const group = new Group(),
      add = (soup: Soup, material: Material, cast = true) => {
        if (soup.empty) return;
        const m = soup.mesh(material, origin, cast, cast);
        m.name = name;
        group.add(m);
      };
    add(this.stone, materials.concrete);
    add(this.steel, materials.steel);
    add(this.props, materials.props);
    add(this.panel, materials.panel);
    add(this.glow, materials.glow, false);
    if (this.walls.i.length) {
      const m = new Mesh(this.walls.geometry(origin.x, origin.z), facade.material);
      m.position.set(origin.x, 0, origin.z);
      m.updateMatrix();
      m.matrixAutoUpdate = false;
      m.castShadow = m.receiveShadow = true;
      m.name = name;
      group.add(m);
    }
    return group;
  }
}
