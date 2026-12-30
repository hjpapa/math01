import {
  BufferAttribute,
  Color,
  DynamicDrawUsage,
  Group,
  InstancedBufferAttribute,
  InstancedMesh,
  Matrix4,
  MeshDepthMaterial,
  MeshStandardMaterial,
  Quaternion,
  RGBADepthPacking,
  Vector3,
} from 'three';
import { hash2 } from '../engine/noise';
import { shade } from '../engine/shading';
import type { Moment } from '../engine/sky';
import type { MapRoute } from '../game/route';
import { footpaths, stride, walkingWeather, type Outfit, type Walk } from './footpaths';
import { Soup, type P3 } from './soup';

const UP = new Vector3(0, 1, 0);
const colours: Record<Outfit, number[]> = {
  rain: [0xe2aa26, 0xa43145, 0x2e6399, 0x3e77ac, 0x42435a, 0x5b958a, 0xcd6349, 0xe7e6df],
  cold: [0x344050, 0x2c2624, 0x944641, 0x73847e, 0xd3c19f, 0x84737e, 0xe1ded9],
  summer: [0xf7f2ea, 0x7cbfd0, 0x966a89, 0xdac260, 0x386cb7, 0xef9474, 0xadd7bd],
  jacket: [0x7c6178, 0x344365, 0x8eae99, 0x853f35, 0xafa88d, 0xe7d7bd, 0x3f6171],
  mist: [0xdf692d, 0xa2925c, 0x647591, 0x9fa8ae, 0xcfba4c, 0x2c5664],
};
const fabric: P3 = [1, 1, 1];

/** A curved, ribbed eight-panel canopy. The handle ends at the raised hand. */
function umbrella(s: Soup, variant: number) {
  const pole = 0x48484d,
    r = variant === 0 ? 0.59 : 0.55;
  const point = (n: number, u: number): P3 => {
    const a = (n * Math.PI) / 8;
    const lip = (n % 2) * u * u * 0.033;
    return [0.068 + Math.sin(a) * r * u, 2.115 - 0.255 * u * u + lip, -0.125 + Math.cos(a) * r * u];
  };
  s.tube([0.168, 1.05, -0.22], [0.068, 2.142, -0.125], 0.014, 0.01, pole, 6, true);
  s.tube([0.168, 1.04, -0.22], [0.152, 1.21, -0.206], 0.022, 0.02, 0x302628, 6, true);
  for (let n = 0; n < 16; n++) {
    for (let k = 0; k < 3; k++) {
      const lo = k / 3,
        hi = (k + 1) / 3;
      const a = point(n, lo),
        b = point(n, hi),
        c = point(n + 1, hi),
        d = point(n + 1, lo);
      const hue = variant === 1 && Math.floor(n / 2) % 2 === 1 ? 0xded5c4 : fabric;
      if (k === 0) {
        s.tri(a, b, c, hue);
        s.tri(a, c, b, 0x353844);
      } else {
        s.quad(a, b, c, d, hue);
        s.quad(d, c, b, a, 0x353844);
      }
      if (n % 2 === 0) s.tube(a, b, 0.006, 0.006, 0x66646b, 4);
    }
    s.tube(point(n, 1), point(n + 1, 1), 0.008, 0.008, 0xe6e3df, 4);
  }
}

/** Each batch shares the same anatomy. Signed joint indices let legs swing independently of coats and umbrellas. */
export function walkerGeometry(outfit: Outfit, variant: number) {
  const s = new Soup();
  const cold = outfit === 'cold',
    wet = outfit === 'rain',
    sunny = outfit === 'summer',
    fog = outfit === 'mist';
  const hood = wet && variant === 2,
    brolly = wet && !hood;
  const skin = [0xcd9672, 0xe2b495, 0xc38b66][variant];
  const hair = [0x1c1b1c, 0x432d23, 0x242021][variant];
  const jeans = [0x2c323a, 0x36485e, 0x55473e][variant];
  const boot = cold ? 0x472e1d : wet ? 0x272f38 : variant === 1 ? 0x303239 : 0xe7e4df;
  const jacket = cold || hood ? 0.192 : 0.162;
  const joints: number[] = [];
  const mark = (v: number) => {
    while (joints.length < s.p.length / 3) joints.push(v);
  };
  const torso = brolly ? 0x454f60 : fabric;
  // hips, waist, chest and neck
  s.tube([0, 0.81, 0], [0, 0.99, 0], 0.154, 0.135, jeans, 10, true);
  s.tube([0, cold ? 0.68 : hood ? 0.73 : 0.87, 0.005], [0, 1.04, 0], jacket * 1.1, jacket * 0.9, torso, 12, true);
  s.tube([0, 1.036, 0], [0, 1.345, -0.018], jacket * 0.91, jacket * 1.05, torso, 12, true);
  s.tube([0, 1.34, -0.018], [0, 1.445, -0.032], jacket * 1.05, 0.093, torso, 12, true);
  s.tube([0, 1.39, -0.026], [0, 1.535, -0.044], 0.062, 0.055, skin, 9);
  if (cold) {
    for (let j = 0; j < 5; j++) {
      const h = 0.745 + j * 0.122,
        w = 0.202 - Math.sin(j * 0.77) * 0.018;
      s.tube([0, h, -j * 0.004], [0, h + 0.099, -j * 0.004], w, w * 0.985, torso, 12, true);
    }
    s.tube([0, 1.39, -0.037], [0, 1.51, -0.041], 0.154, 0.12, 0xbb7747, 12, true);
    s.beam([0.05, 1.47, -0.125], [0.09, 1.17, -0.222], 0.082, 0.024, 0xbe7949);
  } else if (fog || hood) {
    for (const h of [1.06, 1.31]) s.tube([0, h, -0.01], [0, h + 0.041, -0.012], jacket * 1.07, jacket * 1.07, 0xf1e797, 10, true);
  }
  // Face, fringe, hats and hair have their own colours even with very bright rain gear.
  s.tube([0, 1.492, -0.047], [0, 1.586, -0.052], 0.066, 0.103, skin, 12, true);
  s.tube([0, 1.58, -0.052], [0, 1.676, -0.043], 0.103, 0.095, skin, 12, true);
  s.tube([0, 1.62, -0.033], [0, 1.718, -0.031], 0.117, 0.064, hair, 12, true);
  s.tube([0, 1.537, 0.014], [0, 1.655, 0.01], 0.069, 0.089, hair, 10, true);
  if (variant === 1 && !hood) s.tube([0, 1.57, 0.062], [0, 1.415, 0.108], 0.056, 0.042, hair, 7, true);
  if (cold || hood) {
    const hat = hood ? fabric : variant === 1 ? 0xe9c8aa : 0x39475b;
    s.tube([0, 1.616, -0.031], [0, 1.74, -0.038], 0.128, 0.067, hat, 11, true);
    s.tube([0, 1.616, -0.031], [0, 1.658, -0.033], 0.133, 0.133, hat, 11, true);
    if (hood) s.tube([0, 1.385, 0.041], [0, 1.64, 0.011], 0.149, 0.131, hat, 10, true);
    else if (variant === 1) s.tube([0, 1.733, -0.038], [0, 1.79, -0.038], 0.045, 0.025, 0xeae4da, 8, true);
  } else if ((sunny && variant !== 1) || (!brolly && variant === 0)) {
    s.tube([0, 1.617, -0.05], [0, 1.72, -0.04], 0.12, 0.065, 0xddddcb, 9, true);
    s.box([0, 1.627, -0.16], 0.154, 0.018, 0.15, 0xddd9c5);
  }
  if (variant === 0 && !brolly) {
    s.box([0, 1.165, 0.177], 0.282, 0.403, 0.154, 0x283644);
    s.box([0, 1.09, 0.247], 0.237, 0.16, 0.072, 0x3b4c5b);
    for (const k of [-1, 1]) s.beam([k * 0.125, 1.413, 0.079], [k * 0.132, 1.04, -0.12], 0.034, 0.024, 0x26313a);
  }
  if (brolly) umbrella(s, variant);
  mark(0);
  for (const k of [-1, 1]) {
    const x = k * 0.089;
    const shorts = sunny && variant === 2;
    s.tube([x, 0.89, 0], [x, 0.448, -0.021], cold ? 0.094 : 0.082, 0.065, jeans, 9, true);
    s.tube([x, 0.466, -0.021], [x, 0.079, 0.014], 0.065, 0.042, shorts ? skin : jeans, 8, true);
    if (cold || wet) s.tube([x, 0.05, 0.01], [x, 0.202, 0.01], 0.056, 0.061, boot, 8, true);
    s.box([x, 0.066, -0.046], 0.115, 0.084, 0.24, boot);
    s.box([x, 0.019, -0.046], 0.119, 0.03, 0.245, 0x302e2d);
    mark(k);
    const held = brolly && k === 1,
      sleeve = held ? -0.046 : 0;
    const elbow: P3 = [k * 0.221, 1.095, sleeve],
      wrist: P3 = held ? [0.164, 1.14, -0.22] : [k * 0.209, 0.864, -0.078];
    const w = cold || wet ? 0.07 : 0.056;
    s.tube([k * 0.16, 1.36, -0.015], elbow, w * 1.22, w, torso, 8, true);
    s.tube(elbow, wrist, w * 0.96, w * 0.78, sunny ? skin : torso, 8, true);
    s.tube(wrist, [wrist[0], wrist[1] - 0.079, wrist[2] - 0.008], 0.045, 0.031, cold ? 0x342c27 : skin, 7, true);
    if (variant === 1 && !held && !brolly && k === 1) {
      s.tube(wrist, [0.233, 0.665, -0.065], 0.018, 0.013, 0xa07c52, 5);
      s.box([0.24, 0.618, -0.06], 0.097, 0.229, 0.201, 0xc7b498);
    }
    mark(held ? 0 : k * 2);
  }
  const geo = s.geometry(new Vector3());
  geo.setAttribute('joint', new BufferAttribute(new Int8Array(joints), 1));
  return geo;
}

// Gait is also applied to the shadow pass. White vertices identify dyed fabric, never skin or footwear.
const animate = (s: string) =>
  s.replace('#include <common>', '#include <common>\nattribute float joint; attribute vec2 gait;').replace(
    '#include <begin_vertex>',
    `#include <begin_vertex>
    float leg = 1. - smoothstep(.45, .90, position.y);
    float side = sign(joint);
    float stepLength = side*gait.x;
    float lift = max(0.,side*gait.y);
    if(abs(joint)==1.){
      float foot = 1.-smoothstep(.09,.88,position.y);
      float knee = 1.-smoothstep(.0,.39,abs(position.y-.45));
      transformed.z -= .285*stepLength*foot + .105*knee*lift;
      transformed.y += (.09*lift+.017*stepLength*stepLength)*foot;
    } else if(abs(joint)>1.){
      float wrist=1.-smoothstep(.82,1.37,position.y);
      transformed.z+=.219*stepLength*wrist;
      transformed.y+=.043*stepLength*stepLength*wrist;
    }
    transformed.y += .023*(1.-gait.x*gait.x)*(1.-leg);
  `,
  );
const maxWalkers = 48;
function batch(outfit: Outfit, variant: number, material: MeshStandardMaterial, depth: MeshDepthMaterial) {
  const geo = walkerGeometry(outfit, variant);
  const gait = new InstancedBufferAttribute(new Float32Array(maxWalkers * 2), 2).setUsage(DynamicDrawUsage);
  geo.setAttribute('gait', gait);
  const mesh = new InstancedMesh(geo, material, maxWalkers);
  mesh.instanceMatrix.setUsage(DynamicDrawUsage);
  mesh.setColorAt(0, new Color());
  mesh.instanceColor!.setUsage(DynamicDrawUsage);
  mesh.frustumCulled = false;
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.customDepthMaterial = depth;
  mesh.name = 'people';
  mesh.count = 0;
  return { mesh, gait };
}

/** Three instanced silhouettes regardless of crowd size, replaced only on a wardrobe change. */
export class Pedestrians {
  readonly group = new Group();
  readonly walks: Walk[];
  private readonly paint = shade(new MeshStandardMaterial({ vertexColors: true, roughness: 0.81 }), {
    id: 'pedestrians',
    sheltered: true,
    vertex: (s) =>
      animate(s).replace(
        '#include <color_vertex>',
        `#include <color_vertex>
      if (min(color.r,min(color.g,color.b)) < .999) vColor.rgb = color.rgb;`,
      ),
  });
  private readonly depth = new MeshDepthMaterial({ depthPacking: RGBADepthPacking });
  private outfit?: Outfit;
  private batches: ReturnType<typeof batch>[] = [];
  private matrix = new Matrix4();
  private pos = new Vector3();
  private scale = new Vector3();
  private turn = new Quaternion();
  private tint = new Color();
  constructor(
    private route: MapRoute,
    private few: boolean,
  ) {
    this.walks = footpaths(route);
    this.depth.onBeforeCompile = (s) => {
      s.vertexShader = animate(s.vertexShader);
    };
    this.depth.customProgramCacheKey = () => 'walking-shadow';
  }
  private clear() {
    for (const { mesh } of this.batches) {
      mesh.removeFromParent();
      mesh.geometry.dispose();
      mesh.dispose();
    }
    this.batches = [];
  }
  update(distance: number, time: number, moment: Moment) {
    const { outfit, density, pace } = walkingWeather(moment);
    if (outfit !== this.outfit) {
      this.clear();
      this.outfit = outfit;
      for (let k = 0; k < 3; k++) {
        const b = batch(outfit, k, this.paint, this.depth);
        this.batches.push(b);
        this.group.add(b.mesh);
      }
    }
    for (const { mesh } of this.batches) mesh.count = 0;
    const { route } = this;
    const base = route.index(distance);
    for (const walk of this.walks) {
      if (walk.chance > density * (this.few ? 0.84 : 1)) continue;
      const gap = Math.abs(base - (walk.start + walk.end) * 0.5);
      if (Math.min(gap, route.length - gap) > (this.few ? 120 : 200) + (walk.end - walk.start) * 0.5) continue;
      const { at, yaw, swing, lift } = stride(walk, time, pace);
      const lo = Math.floor(at),
        hi = lo + 1,
        f = at - lo;
      const p = route.profiles[lo],
        dir = route.tangents[lo];
      const width = p.style === 'spring' ? 2.12 : p.style === 'business' ? 2.43 : 3.18;
      const side = walk.side * (p.half + Math.min(walk.offset, width));
      this.pos.lerpVectors(route.points[lo], route.points[hi], f);
      this.pos.x -= dir.z * side;
      this.pos.z += dir.x * side;
      this.pos.y += 0.153;
      const { mesh, gait } = this.batches[walk.variant];
      if (mesh.count >= maxWalkers) continue;
      const i = mesh.count++,
        palette = colours[outfit];
      this.turn.setFromAxisAngle(UP, Math.atan2(-dir.x, -dir.z) + yaw);
      mesh.setMatrixAt(i, this.matrix.compose(this.pos, this.turn, this.scale.setScalar(walk.size)));
      mesh.setColorAt(i, this.tint.setHex(palette[Math.floor(hash2(walk.seed, 11) * palette.length)]));
      gait.setXY(i, swing, lift);
    }
    for (const { mesh, gait } of this.batches) {
      if (!mesh.count) continue;
      mesh.instanceMatrix.needsUpdate = true;
      mesh.instanceColor!.needsUpdate = true;
      gait.needsUpdate = true;
    }
  }
  dispose() {
    this.clear();
    this.group.removeFromParent();
    this.paint.dispose();
    this.depth.dispose();
  }
}
