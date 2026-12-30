import { Group, Vector3, type InstancedMesh, type Mesh, type ShaderMaterial } from 'three';
import type { Ground } from './ground';
import type { RoadMaterials } from './road-materials';
import { Soup, type P3 } from './soup';
import { WireSoup, wireMaterial } from './wires';

interface Tower {
  x: number;
  y: number;
  z: number;
  /** Direction of the line. */
  angle: number;
}

/** High-voltage towers across the hills, with their conductors. */
export class PowerGrid {
  readonly group = new Group();
  private parts: { mesh: Mesh; x: number; z: number }[] = [];
  private wire: ShaderMaterial = wireMaterial();

  constructor(ground: Ground, materials: RoadMaterials) {
    const { towers, lines } = ground.pack.places,
      made = new Map<number, Tower>(),
      find = (x: number, z: number) => {
        let best = -1,
          gap = 45;
        towers.forEach(([tx, tz], i) => {
          const d = Math.hypot(tx - x, tz - z);
          if (d < gap) {
            gap = d;
            best = i;
          }
        });
        return best;
      },
      tower = (i: number, angle: number) => {
        let t = made.get(i);
        if (!t) {
          const [x, z] = towers[i];
          made.set(i, (t = { x, y: ground.height(x, z), z, angle }));
        }
        return t;
      },
      cables = new WireSoup();
    this.group.name = 'power-grid';
    for (const line of lines) {
      const stops: number[] = [];
      for (let i = 0; i < line.length; i += 2) {
        const n = find(line[i], line[i + 1]);
        if (n >= 0 && stops[stops.length - 1] !== n) stops.push(n);
      }
      stops.forEach((n, i) => {
        const a = towers[stops[Math.max(0, i - 1)]],
          b = towers[stops[Math.min(stops.length - 1, i + 1)]];
        tower(n, Math.atan2(b[1] - a[1], b[0] - a[0]));
      });
      for (let i = 1; i < stops.length; i++) {
        const a = made.get(stops[i - 1])!,
          b = made.get(stops[i])!,
          far = Math.hypot(a.x - b.x, a.z - b.z);
        if (far > 620) continue;
        for (const [side, up] of ARMS) {
          const p = hook(a, side, up),
            q = hook(b, side, up);
          cables.add(p, q, far * far * 7e-5, 0.03, 12);
        }
        cables.add([a.x, a.y + 46, a.z], [b.x, b.y + 46, b.z], far * far * 5e-5, 0.018, 10);
      }
    }
    for (const [i] of towers.entries()) if (!made.has(i)) tower(i, 0.4);
    if (!cables.empty) {
      const m = cables.mesh(this.wire);
      m.frustumCulled = false;
      this.group.add(m);
    }
    for (const t of made.values()) {
      const soup = new Soup(),
        origin = new Vector3(t.x, t.y, t.z);
      lattice(soup, t);
      const mesh = soup.mesh(materials.props, origin, false, true);
      mesh.name = 'tower';
      this.group.add(mesh);
      this.parts.push({ mesh, x: t.x, z: t.z });
    }
  }

  update(eye: Vector3) {
    for (const p of this.parts) p.mesh.visible = Math.hypot(p.x - eye.x, p.z - eye.z) < 3200;
  }

  dispose() {
    for (const o of this.group.children as (Mesh | InstancedMesh)[]) o.geometry.dispose();
    this.wire.dispose();
    this.group.removeFromParent();
  }
}

const ARMS: [number, number][] = [
  [-7.4, 38.4], [7.4, 38.4], [-8.6, 31.6], [8.6, 31.6], [-7.4, 24.8], [7.4, 24.8],
];
const hook = (t: Tower, side: number, up: number): P3 => [t.x - Math.sin(t.angle) * side, t.y + up - 2.6, t.z + Math.cos(t.angle) * side];

function lattice(soup: Soup, t: Tower) {
  const c = Math.cos(t.angle),
    s = Math.sin(t.angle),
    at = (u: number, y: number, v: number): P3 => [t.x + u * c - v * s, t.y + y, t.z + u * s + v * c],
    steel = 0x7d8587,
    half = (y: number) => (y < 22 ? 4.4 - (y / 22) * 2.9 : 1.5 - ((y - 22) / 24) * 1.1),
    levels = [-2, 5, 11, 16, 20, 23.5, 27, 30.5, 34, 37.5, 41, 46];
  for (let i = 1; i < levels.length; i++) {
    const y0 = levels[i - 1],
      y1 = levels[i],
      a = half(Math.max(0, y0)),
      b = half(y1),
      thick = i < 5 ? 0.2 : 0.13;
    for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) soup.beam(at(u * a, y0, v * a), at(u * b, y1, v * b), thick, thick, steel);
    for (let k = 0; k < 4; k++) {
      const [u0, v0] = [[-1, -1], [1, -1], [1, 1], [-1, 1]][k],
        [u1, v1] = [[1, -1], [1, 1], [-1, 1], [-1, -1]][k];
      soup.beam(at(u0 * a, y0, v0 * a), at(u1 * b, y1, v1 * b), 0.07, 0.07, steel);
      soup.beam(at(u1 * a, y0, v1 * a), at(u0 * b, y1, v0 * b), 0.07, 0.07, steel);
      soup.beam(at(u0 * b, y1, v0 * b), at(u1 * b, y1, v1 * b), 0.07, 0.07, steel);
    }
  }
  for (const [side, up] of ARMS) {
    const w = half(up),
      z = Math.sign(side),
      tip = at(0, up + 0.3, side);
    for (const u of [-1, 1]) {
      soup.beam(at(u * w, up - 0.2, z * w), tip, 0.1, 0.1, steel);
      soup.beam(at(u * w, up + 1.9, z * w), tip, 0.09, 0.09, steel);
    }
    // String of insulators.
    soup.tube(tip, at(0, up - 2.6, side), 0.13, 0.13, 0x7c4a30, 6);
  }
}
