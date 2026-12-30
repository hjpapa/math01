import {
  Color,
  DynamicDrawUsage,
  Group,
  InstancedMesh,
  Matrix4,
  MeshStandardMaterial,
  Quaternion,
  Vector3,
  type BufferGeometry,
  type Material,
} from 'three';
import { hash2, noise2 } from '../engine/noise';
import { shade } from '../engine/shading';
import { isUrbanStyle, type MapRoute } from '../game/route';
import type { Ground } from './ground';
import type { RoadMaterials } from './road-materials';
import { Soup, type P3 } from './soup';

const UP = new Vector3(0, 1, 0);

/** A racing shell for eight with oars, pointing along −z. */
function rowingShell() {
  const s = new Soup(),
    hull = 0xf2f1ec,
    rings: [number, number, number][] = [[-8.6, 0.04, 0.12], [-6, 0.2, 0.2], [-2, 0.29, 0.24], [2, 0.29, 0.24], [6, 0.2, 0.2], [8.6, 0.04, 0.12]],
    at = (i: number, k: number): P3 => {
      const [z, w, h] = rings[i],
        a = (k / 6) * Math.PI;
      return [Math.cos(a) * w, 0.16 - Math.sin(a) * h, z];
    };
  for (let i = 1; i < rings.length; i++) for (let k = 0; k < 6; k++) s.quad(at(i - 1, k), at(i, k), at(i, k + 1), at(i - 1, k + 1), k < 1 || k > 4 ? 0x1f56a8 : hull);
  for (let i = 1; i < rings.length; i++) s.quad(at(i, 0), at(i - 1, 0), at(i - 1, 6), at(i, 6), 0xd8d6cd);
  for (let n = 0; n < 9; n++) {
    const z = -5.2 + n * 1.24,
      cox = n === 8,
      shirt = cox ? 0x1f56a8 : 0xd2342a;
    s.tube([0, 0.22, z], [0, 0.74, z + (cox ? 0 : 0.1)], 0.17, 0.2, shirt, 7, true);
    s.tube([0, 0.78, z + 0.1], [0, 1.02, z + 0.1], 0.1, 0.1, 0xc79a78, 7, true);
    s.tube([0, 0.95, z + 0.1], [0, 1.06, z + 0.1], 0.11, 0.07, 0x22242a, 7, true);
    if (cox) continue;
    s.beam([-0.12, 0.26, z - 0.1], [-0.12, 0.3, z - 0.72], 0.13, 0.13, 0xc79a78);
    s.beam([0.12, 0.26, z - 0.1], [0.12, 0.3, z - 0.72], 0.13, 0.13, 0xc79a78);
    s.beam([0.2, 0.62, z + 0.1], [0.05, 0.5, z - 0.5], 0.08, 0.08, 0xc79a78);
    s.beam([-0.2, 0.62, z + 0.1], [-0.05, 0.5, z - 0.5], 0.08, 0.08, 0xc79a78);
    const side = n % 2 ? 1 : -1;
    s.beam([side * 0.1, 0.5, z - 0.5], [side * 3.1, 0.12, z - 0.15], 0.045, 0.045, 0x2b2e33);
    s.beam([side * 2.7, 0.16, z - 0.19], [side * 3.25, 0.09, z - 0.13], 0.24, 0.03, 0xd2342a);
  }
  return s;
}

/** Excursion boat with an upper deck. */
function ferry() {
  const s = new Soup(),
    rings: [number, number, number][] = [[-13, 0.2, 1.9], [-10.5, 1.7, 1.7], [-6, 2.7, 1.5], [6, 2.8, 1.45], [12, 2.6, 1.5]],
    side = (i: number, k: number, top: boolean): P3 => [k * rings[i][1] * (top ? 1 : 0.78), top ? rings[i][2] : -0.5, rings[i][0]];
  for (let i = 1; i < rings.length; i++) {
    for (const k of [-1, 1]) s.quad(side(i - 1, k, false), side(i, k, false), side(i, k, true), side(i - 1, k, true), 0xf3f4f2);
    s.quad(side(i - 1, -1, true), side(i, -1, true), side(i, 1, true), side(i - 1, 1, true), 0x9a6d47);
    for (const k of [-1, 1]) s.beam(side(i - 1, k, true), side(i, k, true), 0.12, 0.28, 0x1c5fa3);
  }
  s.quad(side(4, -1, false), side(4, 1, false), side(4, 1, true), side(4, -1, true), 0xf3f4f2);
  s.box([0, 2.75, 1], 4.4, 2.4, 17, 0xf6f6f4);
  s.box([0, 2.95, 1], 4.46, 1.1, 16.2, 0x18232b);
  for (let k = 0; k < 9; k++) s.box([0, 2.95, -6.6 + k * 1.9], 4.5, 1.16, 0.16, 0xf6f6f4);
  s.box([0, 4.05, 1], 4.9, 0.16, 18, 0xe6e8e6);
  s.box([0, 5.0, -4.6], 3.4, 1.9, 3.6, 0xf6f6f4);
  s.box([0, 5.2, -4.65], 3.46, 0.9, 3.64, 0x18232b);
  s.box([0, 6.05, -4.6], 3.9, 0.16, 4.2, 0x1c5fa3);
  for (let k = 0; k <= 8; k++) for (const x of [-2.35, 2.35]) s.tube([x, 4.1, -2 + k * 1.45], [x, 5.1, -2 + k * 1.45], 0.03, 0.03, 0xdfe3e4, 5);
  for (const x of [-2.35, 2.35]) for (const y of [4.6, 5.1]) s.beam([x, y, -2], [x, y, 9.6], 0.05, 0.05, 0xdfe3e4);
  for (let k = 0; k < 6; k++) s.box([0, 4.4, 0.4 + k * 1.5], 3.2, 0.42, 0.5, k % 2 ? 0x2f77b5 : 0xe07a2a);
  s.tube([0, 6.1, -4.6], [0, 8.4, -4.6], 0.05, 0.03, 0xdfe3e4, 5);
  return s;
}

/** Someone out for a walk; clothes take the instance colour. */
function walker(step: number) {
  const s = new Soup(),
    swing = Math.sin(step) * 0.26,
    skin = 0xc99d7c,
    cloth: P3 = [1, 1, 1];
  for (const k of [-1, 1]) {
    const f = swing * k;
    s.tube([k * 0.09, 0.86, 0], [k * 0.09, 0.45, f * 0.55], 0.085, 0.066, 0x2b2f38, 7);
    s.tube([k * 0.09, 0.45, f * 0.55], [k * 0.09, 0.05, f + 0.02], 0.064, 0.05, 0x2b2f38, 7);
    s.box([k * 0.09, 0.045, f - 0.05], 0.1, 0.09, 0.26, 0x1b1c20);
    s.tube([k * 0.185, 1.38, 0], [k * 0.215, 1.08, -f * 0.55], 0.055, 0.045, cloth, 6);
    s.tube([k * 0.215, 1.08, -f * 0.55], [k * 0.19, 0.84, -f * 0.9 - 0.05], 0.042, 0.036, skin, 6);
  }
  s.tube([0, 0.84, 0], [0, 1.2, 0], 0.15, 0.165, cloth, 9);
  s.tube([0, 1.2, 0], [0, 1.44, 0], 0.17, 0.13, cloth, 9, true);
  s.tube([0, 1.42, 0], [0, 1.52, 0], 0.052, 0.05, skin, 7);
  s.tube([0, 1.5, -0.01], [0, 1.6, -0.01], 0.075, 0.1, skin, 9);
  s.tube([0, 1.6, -0.01], [0, 1.72, 0], 0.103, 0.05, 0x1d1b1c, 9, true);
  return s;
}

const COATS = [0xb53a34, 0x2c4f86, 0xe8e6df, 0x3a3d42, 0xc79a3c, 0x5e7d4a, 0x8a6bb0, 0xd98a9a, 0x274b46, 0xc9ccd1];

interface Crew {
  mesh: InstancedMesh;
  path: { a: Vector3; b: Vector3; speed: number; phase: number }[];
}

/** Boats on the lakes and people on the pavements. */
export class Life {
  readonly group = new Group();
  private boats: Crew[] = [];
  private walkers: InstancedMesh[] = [];
  private paint: Material;
  private boatPaint: Material;
  private matrix = new Matrix4();
  private turn = new Quaternion();
  private people: number;

  constructor(
    private ground: Ground,
    private route: MapRoute,
    materials: RoadMaterials,
    private few: boolean,
  ) {
    this.group.name = 'life';
    this.paint = shade(new MeshStandardMaterial({ vertexColors: true, roughness: 0.8 }), { sheltered: true, id: 'people' });
    this.boatPaint = materials.props;
    this.people = few ? 14 : 34;
    for (let k = 0; k < 4; k++) {
      const m = new InstancedMesh(walker((k / 4) * Math.PI * 2).geometry(new Vector3()), this.paint, this.people);
      m.instanceMatrix.setUsage(DynamicDrawUsage);
      m.setColorAt(0, new Color(1, 1, 1));
      m.frustumCulled = false;
      m.castShadow = m.receiveShadow = true;
      m.count = 0;
      m.name = 'people';
      this.walkers.push(m);
      this.group.add(m);
    }
    const { key } = route.pack;
    if (key === 'river') {
      this.fleet(rowingShell(), [[-700, -430, 0], [-672, -300, 1], [-640, -520, 2], [-1010, -1300, 3]].map(([x, z, k]) => [x, z, x + 0.385 * 900 * (k === 3 ? -0.3 : 1), z + 0.923 * 900 * (k === 3 ? -0.6 : 1), 3.8 + k * 0.5]));
      this.fleet(ferry(), [[-300, -700, -160, 300, 2.4]]);
    } else if (key === 'lake') {
      this.fleet(ferry(), [[2750, -1500, 3300, 200, 3], [3500, 900, 3000, 2400, 2.6]]);
    }
  }

  private wet = (x: number, z: number) => this.ground.shore(x, z) < -12;

  private fleet(soup: Soup, runs: number[][]) {
    const path = runs
      .map(([ax, az, bx, bz, speed], i) => {
        // Keep the run to the stretch that is open water.
        const n = 60,
          ok = Array.from({ length: n + 1 }, (_, k) => this.wet(ax + ((bx - ax) * k) / n, az + ((bz - az) * k) / n));
        let best = [0, -1],
          from = -1;
        ok.push(false);
        ok.forEach((v, k) => {
          if (v && from < 0) from = k;
          if (!v && from >= 0) {
            if (k - 1 - from > best[1] - best[0]) best = [from, k - 1];
            from = -1;
          }
        });
        const p = (k: number) => {
          const x = ax + ((bx - ax) * k) / n,
            z = az + ((bz - az) * k) / n;
          return new Vector3(x, this.ground.waterLevel(x, z), z);
        };
        return { a: p(best[0]), b: p(best[1]), speed, phase: i * 0.37, long: best[1] - best[0] };
      })
      .filter((r) => r.long > 6 && r.a.y > 0);
    if (!path.length) return;
    const mesh = new InstancedMesh(soup.geometry(new Vector3()), this.boatPaint, path.length);
    mesh.frustumCulled = false;
    mesh.castShadow = false;
    mesh.name = 'boat';
    this.group.add(mesh);
    this.boats.push({ mesh, path });
  }

  update(eye: Vector3, distance: number, time: number, calm: boolean) {
    const m = this.matrix;
    for (const { mesh, path } of this.boats) {
      path.forEach(({ a, b, speed, phase }, i) => {
        const long = a.distanceTo(b),
          t = ((time * speed) / long + phase) % 2,
          back = t > 1,
          u = back ? 2 - t : t,
          p = a.clone().lerp(b, u),
          to = back ? a.clone().sub(b) : b.clone().sub(a);
        p.y += Math.sin(time * 0.9 + i) * 0.03;
        this.turn.setFromAxisAngle(UP, Math.atan2(-to.x, -to.z));
        mesh.setMatrixAt(i, m.compose(p, this.turn, new Vector3(1, 1, 1)));
      });
      mesh.instanceMatrix.needsUpdate = true;
    }
    // People keep to the pavements around the car.
    const { route } = this,
      count = [0, 0, 0, 0],
      tone = new Color(),
      base = Math.floor(distance / 14);
    for (let n = 0; calm && n < this.people; n++) {
      const slot = base + n - Math.floor(this.people * 0.25),
        side = hash2(slot, 3) > 0.5 ? 1 : -1;
      if (hash2(slot, 11) > (this.few ? 0.5 : 0.72)) continue;
      const pace = (hash2(slot, 5) > 0.5 ? 1 : -1) * (0.9 + 0.5 * hash2(slot, 7)),
        at = route.index(slot * 14 + ((time * pace) % 14)),
        p = route.at(at);
      if (!isUrbanStyle(p.style) || p.span) continue;
      const s = route.points[at],
        t = route.tangents[at],
        out = side * (p.half + 1.6 + 1.5 * hash2(slot, 9)),
        x = s.x - t.z * out,
        z = s.z + t.x * out,
        k = Math.floor((time * 1.9 + hash2(slot, 13) * 4) % 4),
        i = count[k]++,
        size = 0.93 + 0.12 * hash2(slot, 15);
      this.turn.setFromAxisAngle(UP, Math.atan2(-t.x * pace, -t.z * pace) + (noise2(slot, time * 0.2) - 0.5) * 0.3);
      this.walkers[k].setMatrixAt(i, m.compose(new Vector3(x, s.y + 0.15, z), this.turn, new Vector3(size, size, size)));
      this.walkers[k].setColorAt(i, tone.setHex(COATS[Math.floor(hash2(slot, 17) * COATS.length)]));
    }
    this.walkers.forEach((w, k) => {
      w.count = count[k];
      w.instanceMatrix.needsUpdate = true;
      if (w.instanceColor) w.instanceColor.needsUpdate = true;
    });
    void eye;
  }

  dispose() {
    for (const o of this.group.children as InstancedMesh<BufferGeometry>[]) {
      o.geometry.dispose();
      o.dispose();
    }
    this.paint.dispose();
    this.group.removeFromParent();
  }
}
