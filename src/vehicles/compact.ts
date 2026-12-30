import { BufferGeometry, CylinderGeometry, InstancedBufferAttribute } from 'three';
import { SURFACES } from './finish';
import { buildModel, flatten, shell, type Kind, type Model, type Surface } from './shell';

const PLANS: { body: [number, number][]; cabin: [number, number][]; width: number; high: number }[] = [
  {
    // Saloon
    body: [[-2.25, 0.24], [-2.3, 0.52], [-2.18, 0.74], [-1.1, 0.93], [1.6, 0.98], [2.25, 0.93], [2.3, 0.6], [2.24, 0.24]],
    cabin: [[-1.15, 0.92], [-0.42, 1.42], [0.75, 1.45], [1.72, 0.98]],
    width: 1.84, high: 1.45,
  },
  {
    // Sport utility
    body: [[-2.2, 0.32], [-2.27, 0.66], [-2.14, 0.96], [-1.1, 1.08], [2.1, 1.12], [2.24, 0.96], [2.2, 0.32]],
    cabin: [[-1.15, 1.06], [-0.55, 1.6], [1.7, 1.66], [2.12, 1.12]],
    width: 1.88, high: 1.66,
  },
  {
    // Small hatchback
    body: [[-1.78, 0.24], [-1.82, 0.56], [-1.68, 0.82], [-1.0, 0.95], [1.65, 1.0], [1.8, 0.8], [1.76, 0.24]],
    cabin: [[-1.1, 0.93], [-0.45, 1.5], [1.3, 1.5], [1.72, 0.98]],
    width: 1.64, high: 1.5,
  },
];

/** Light-weight car for car parks: some 700 triangles, sharing the finish of the traffic. */
export function compact(shape: number, instances: number) {
  const { body, cabin, width } = PLANS[shape],
    front = Math.min(...body.map((p) => p[0])),
    back = Math.max(...body.map((p) => p[0])),
    top = Math.max(...cabin.map((p) => p[1])),
    parts = new Map<Surface, BufferGeometry>(),
    r = 0.33,
    axles = [front + 0.78, back - 0.76];
  parts.set('paint', shell({ outline: body, arches: axles.map((z) => [z, r, r + 0.06]), width, bevel: 0.09, bow: [0.1, 0.06], tumble: [0.05, 0.6, 1.1], plain: true }));
  parts.set('glass', shell({ outline: cabin, width: width - 0.14, bevel: 0.05, tumble: [0.17, 0.95, top], bow: [0.05, 0.03], plain: true }));
  const roof = cabin.map(([z, y]) => [z, y] as [number, number]),
    lid = shell({ outline: [[roof[1][0] - 0.02, top - 0.05], [roof[1][0] + 0.1, top + 0.012], [roof[2][0] - 0.05, top + 0.018], [roof[2][0] + 0.12, top - 0.05]], width: (width - 0.14) * 0.86, bevel: 0.03, plain: true });
  parts.set('livery', lid);
  const tyre = new CylinderGeometry(r, r, 0.2, 9).rotateZ(Math.PI / 2),
    disc = new CylinderGeometry(r * 0.62, r * 0.62, 0.215, 7).rotateZ(Math.PI / 2),
    bar = (z: number, y: number, w: number, h: number) => shell({ outline: [[z - 0.03, y - h / 2], [z - 0.03, y + h / 2], [z + 0.03, y + h / 2], [z + 0.03, y - h / 2]], width: w, bevel: 0.01, plain: true });
  parts.set('tail', bar(back + 0.035, 0.74 + (shape === 1 ? 0.12 : 0), width * 0.86, 0.09));
  parts.set('head', bar(front - 0.05, 0.66 + (shape === 1 ? 0.1 : 0), width * 0.82, 0.07));
  const model: Model = {
      body: parts,
      wheel: new Map<Surface, BufferGeometry>([['rubber', tyre], ['metal', disc]]),
      wheels: axles.flatMap((z) => [-1, 1].map((s) => ({ x: s * (width / 2 - 0.12), y: r, z, side: s, scale: 1 }))),
      radius: r, length: back - front, width,
    },
    g = flatten(model, { ...SURFACES, livery: { tone: [1, 1, 1], look: [0.4, 0.28, 1, 1] } });
  return parkedGeometry(g, instances);
}

/** Reuse the low-detail traffic models where the driver can pull up right beside a bay. */
export function parkedModel(kind: Kind, instances: number, detail: number) {
  // Retain enough subdivisions around wheel arches and windscreens at pavement distance.
  const model = buildModel(kind, detail);
  const g = flatten(model, SURFACES);
  for (const geometry of [...model.body.values(), ...model.wheel.values()]) geometry.dispose();
  const vehicle = parkedGeometry(g, instances);
  const boards = vehicle.getAttribute('iBoard');
  for (let i = 0; i < instances; i++) boards.setX(i, kind === 'porter' ? 5 : i % 4);
  return vehicle;
}

function parkedGeometry(g: BufferGeometry, instances: number) {
  const blank = (size: number) => new InstancedBufferAttribute(new Float32Array(instances * size), size);
  g.setAttribute('iTone', blank(3));
  g.setAttribute('iLight', blank(4));
  g.setAttribute('iBoard', blank(4));
  g.setAttribute('iMotion', blank(2));
  g.setAttribute('iBody', blank(3));
  return g;
}
