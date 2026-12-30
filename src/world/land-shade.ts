import { DataTexture, LinearFilter, RedFormat, Vector3 } from 'three';
import { clamp, fbm, step01 } from '../engine/noise';
import { shared } from '../engine/shading';
import type { Weather } from '../engine/sky';
import type { Ground } from './ground';

const CELL = 40;

/**
 * Sunlight reaching each spot of the valley once the mountains have had their share,
 * with a few cloud shadows drifting over the slopes away from the road.
 */
export function castLandShade(ground: Ground, sun: Vector3, weather: Weather, day: boolean) {
  const { pack, x0, z0, x1, z1 } = ground,
    { far } = pack,
    g = pack.ground,
    cols = Math.ceil((x1 - x0) / CELL),
    rows = Math.ceil((z1 - z0) / CELL),
    out = new Uint8Array(cols * rows),
    flat = Math.hypot(sun.x, sun.z) || 1e-6,
    dx = sun.x / flat,
    dz = sun.z / flat,
    rise = sun.y / flat,
    height = (x: number, z: number) => {
      if (x > x0 && z > z0 && x < x1 && z < z1) {
        const u = (x - x0) / g.step,
          v = (z - z0) / g.step,
          c = Math.min(Math.floor(u), g.cols - 2),
          r = Math.min(Math.floor(v), g.rows - 2),
          a = u - c,
          b = v - r,
          i = r * g.cols + c;
        return ((g.data[i] * (1 - a) + g.data[i + 1] * a) * (1 - b) + (g.data[i + g.cols] * (1 - a) + g.data[i + g.cols + 1] * a) * b) / 10;
      }
      const c = clamp(Math.round((x - far.x) / far.step), 0, far.cols - 1),
        r = clamp(Math.round((z - far.z) / far.step), 0, far.rows - 1);
      return far.data[r * far.cols + c];
    };
  for (let r = 0, i = 0; r < rows; r++)
    for (let c = 0; c < cols; c++, i++) {
      const x = x0 + (c + 0.5) * CELL,
        z = z0 + (r + 0.5) * CELL,
        h = height(x, z) + 6;
      // Largest angle by which terrain rises above the sun, seen from here.
      let block = -1;
      for (let t = 50; t < 9000 && h + t * rise < 1150; t *= 1.11) {
        const over = (height(x + dx * t, z + dz * t) - h - t * rise) / t;
        if (over > block) block = over;
        if (block > 0.03) break;
      }
      let light = 1 - step01(-0.012, 0.012, block);
      if (day && weather === 'clear' && light > 0) {
        const cloud = step01(0.57, 0.68, fbm(x * 0.00042 + 3.7, z * 0.00042 + 1.3, 3));
        if (cloud > 0) {
          const near = ground.passes(x, z)[0];
          let gap = near ? 0 : 1;
          if (gap) for (const [ax, az] of [[160, 0], [-160, 0], [0, 160], [0, -160]]) if (ground.passes(x + ax, z + az).length) gap = 0.35;
          light *= 1 - cloud * 0.62 * gap;
        }
      }
      out[i] = light * 255;
    }
  const t = new DataTexture(out, cols, rows, RedFormat);
  t.minFilter = t.magFilter = LinearFilter;
  t.unpackAlignment = 1;
  t.needsUpdate = true;
  const old = shared.uShade.value;
  shared.uShade.value = t;
  shared.uShadeBox.value.set(x0, z0, 1 / (cols * CELL), 1 / (rows * CELL));
  if (old.image?.width > 1) old.dispose();
}
