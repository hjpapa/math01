/**
 * Clear-sky model solved on the CPU: Rayleigh, Mie and ozone with a second-order
 * multiple-scattering term. One solution feeds the sky dome, the sunlight colour, the
 * ambient light and the haze, so they always agree.
 */
import { DataTexture, DataUtils, HalfFloatType, LinearFilter, ClampToEdgeWrapping, RGBAFormat, RepeatWrapping, Vector3 } from 'three';
import type { Season } from '../world/pack';
import { clamp, mix } from './noise';

export type TimeOfDay = 'morning' | 'day' | 'sunset' | 'night';

type RGB = [number, number, number];

const EARTH = 6371e3,
  TOP = 6471e3,
  LATITUDE = (36.99 * Math.PI) / 180,
  RAYLEIGH: RGB = [5.802e-6, 13.558e-6, 33.1e-6],
  OZONE: RGB = [0.65e-6, 1.881e-6, 0.085e-6],
  SUN: RGB = [20, 19.6, 18.6];

/** Azimuth samples, elevation samples and stacked layers of the sky table. */
const AZ = 64,
  EL = 48;

const DAY_OF_YEAR: Record<Season, number> = { spring: 112, summer: 206, autumn: 304, winter: 6 };

/** Direction towards the sun (x east, y up, z south) as seen from Chungju. */
export function sunDirection(season: Season, time: TimeOfDay) {
  if (time === 'night') return new Vector3(0.42, 0.62, 0.66).normalize(); // the moon
  const declination = 0.4091 * Math.sin((2 * Math.PI * (284 + DAY_OF_YEAR[season])) / 365);
  let height: number, west: boolean, azimuth: number;
  if (time === 'day') {
    const hour = 0.52;
    height = Math.asin(
      Math.sin(LATITUDE) * Math.sin(declination) + Math.cos(LATITUDE) * Math.cos(declination) * Math.cos(hour),
    );
    west = true;
  } else {
    height = ((time === 'morning' ? 14 : 6.2) * Math.PI) / 180;
    west = time === 'sunset';
  }
  azimuth = Math.acos(
    clamp(
      (Math.sin(declination) - Math.sin(LATITUDE) * Math.sin(height)) / (Math.cos(LATITUDE) * Math.cos(height)),
      -1,
      1,
    ),
  );
  const east = Math.sin(azimuth) * (west ? -1 : 1);
  return new Vector3(east * Math.cos(height), Math.sin(height), -Math.cos(azimuth) * Math.cos(height));
}

export interface Air {
  /** Aerosol load; 1 is a very clear day. */
  haze: number;
}

function densities(h: number, haze: number): RGB {
  return [Math.exp(-h / 8000), haze * Math.exp(-h / 1200), Math.max(0, 1 - Math.abs(h - 25000) / 15000)];
}

const extinction = (d: RGB, c: number) => RAYLEIGH[c] * d[0] + 4.4e-6 * d[1] + OZONE[c] * d[2];

/** Transmittance from a height towards space along a zenith cosine. */
function transmittance(height: number, mu: number, haze: number): RGB {
  const r = EARTH + height,
    ground = r * r * (mu * mu - 1) + EARTH * EARTH;
  if (mu < 0 && ground > 0) return [0, 0, 0];
  const length = -r * mu + Math.sqrt(r * r * (mu * mu - 1) + TOP * TOP),
    steps = 24,
    depth: RGB = [0, 0, 0];
  let last = 0;
  for (let i = 0; i < steps; i++) {
    const t = length * ((i + 1) / steps) ** 2,
      mid = (t + last) / 2,
      dt = t - last,
      d = densities(Math.sqrt(r * r + mid * mid + 2 * r * mu * mid) - EARTH, haze);
    for (let c = 0; c < 3; c++) depth[c] += extinction(d, c) * dt;
    last = t;
  }
  return [Math.exp(-depth[0]), Math.exp(-depth[1]), Math.exp(-depth[2])];
}

const phaseR = (c: number) => (3 / (16 * Math.PI)) * (1 + c * c);
const phaseM = (c: number, g = 0.78) =>
  ((3 / (8 * Math.PI)) * (1 - g * g) * (1 + c * c)) / ((2 + g * g) * (1 + g * g - 2 * g * c) ** 1.5);

const texture = (data: Float32Array, width: number, height: number) => {
  const half = new Uint16Array(data.length);
  for (let i = 0; i < data.length; i++) half[i] = DataUtils.toHalfFloat(Math.min(data[i], 6e4));
  const t = new DataTexture(half, width, height, RGBAFormat, HalfFloatType);
  t.minFilter = t.magFilter = LinearFilter;
  t.wrapS = RepeatWrapping;
  t.wrapT = ClampToEdgeWrapping;
  t.needsUpdate = true;
  return t;
};

/** Elevation of a table row; rows crowd towards the horizon. */
const rowElevation = (v: number) => {
  const k = v * 2 - 0.35;
  return (Math.sign(k) * k * k * Math.PI) / 2 / 1.65 ** 2;
};

export interface Sky {
  sun: Vector3;
  /** Irradiance of the key light on a surface facing it. */
  light: RGB;
  /** Order-2 spherical harmonics of sky and lit ground, ready for irradiance lookups. */
  sh: Vector3[];
  /** Sky irradiance on level ground. */
  ambient: RGB;
  table: DataTexture;
  horizon: DataTexture;
  /** Radiance of the sky without sun disc or clouds. */
  radiance(x: number, y: number, z: number): RGB;
}

export function solveSky(sun: Vector3, air: Air, strength: number, albedo: RGB): Sky {
  const { haze } = air,
    E = SUN.map((v) => v * strength) as RGB,
    levels = 32,
    angles = 24;
  // Sunlight reaching a height, tabulated over the zenith angle.
  const table: RGB[] = [];
  for (let i = 0; i < levels; i++)
    for (let j = 0; j < angles; j++)
      table.push(transmittance(100000 * (i / (levels - 1)) ** 2, mix(-0.25, 1, j / (angles - 1)), haze));
  const lit = (h: number, mu: number, out: RGB) => {
    const u = Math.sqrt(clamp(h / 100000, 0, 1)) * (levels - 1),
      v = clamp((mu + 0.25) / 1.25, 0, 1) * (angles - 1),
      i = Math.min(Math.floor(u), levels - 2),
      j = Math.min(Math.floor(v), angles - 2),
      a = u - i,
      b = v - j;
    for (let c = 0; c < 3; c++)
      out[c] =
        (table[i * angles + j][c] * (1 - b) + table[i * angles + j + 1][c] * b) * (1 - a) +
        (table[(i + 1) * angles + j][c] * (1 - b) + table[(i + 1) * angles + j + 1][c] * b) * a;
  };
  const light: RGB = [0, 0, 0];
  lit(120, sun.y, light);

  // Light scattered more than once, as a function of height only.
  const bounce: RGB[] = [];
  const scratch: RGB = [0, 0, 0];
  for (let i = 0; i < 12; i++) {
    const h = 60000 * (i / 11) ** 2,
      second: RGB = [0, 0, 0],
      fraction: RGB = [0, 0, 0],
      directions = 24;
    for (let k = 0; k < directions; k++) {
      const y = 1 - (2 * (k + 0.5)) / directions,
        phi = k * 2.399963,
        w = Math.sqrt(1 - y * y),
        r = EARTH + h,
        blocked = y < 0 && r * r * (y * y - 1) + EARTH * EARTH > 0,
        length = blocked
          ? -r * y - Math.sqrt(r * r * (y * y - 1) + EARTH * EARTH)
          : -r * y + Math.sqrt(r * r * (y * y - 1) + TOP * TOP),
        through: RGB = [1, 1, 1],
        cosSun = Math.cos(phi) * w * Math.sqrt(1 - sun.y ** 2) + y * sun.y;
      let last = 0;
      for (let s = 0; s < 12; s++) {
        const t = length * ((s + 1) / 12) ** 2,
          mid = (t + last) / 2,
          dt = t - last,
          here = Math.sqrt(r * r + mid * mid + 2 * r * y * mid),
          d = densities(here - EARTH, haze);
        lit(here - EARTH, clamp((r * sun.y + mid * cosSun) / here, -1, 1), scratch);
        for (let c = 0; c < 3; c++) {
          const scatter = RAYLEIGH[c] * d[0] + 3.996e-6 * d[1],
            e = Math.exp(-extinction(d, c) * dt);
          second[c] += (through[c] * scratch[c] * scatter * dt) / (4 * Math.PI) / directions;
          fraction[c] += (through[c] * scatter * dt) / directions;
          through[c] *= e;
        }
        last = t;
      }
      if (blocked) {
        lit(0, sun.y, scratch);
        for (let c = 0; c < 3; c++)
          second[c] += (through[c] * scratch[c] * Math.max(0, sun.y) * albedo[c]) / Math.PI / directions;
      }
    }
    bounce.push(second.map((v, c) => v / (1 - Math.min(0.92, fraction[c]))) as RGB);
  }
  const more = (h: number, c: number) => {
    const u = Math.sqrt(clamp(h / 60000, 0, 1)) * 11,
      i = Math.min(Math.floor(u), 10);
    return bounce[i][c] + (bounce[i + 1][c] - bounce[i][c]) * (u - i);
  };

  // Rayleigh, Mie and multiple scattering per direction, phases left for the shader.
  const rows = EL * 3,
    data = new Float32Array(AZ * rows * 4),
    flat = Math.hypot(sun.x, sun.z) || 1;
  for (let j = 0; j < EL; j++) {
    const elevation = rowElevation(j / (EL - 1)),
      up = Math.sin(Math.max(elevation, 0.0015)),
      side = Math.cos(elevation);
    for (let i = 0; i < AZ; i++) {
      const cosSun = Math.cos((2 * Math.PI * i) / AZ) * side * flat + up * sun.y,
        r = EARTH + 120,
        length = -r * up + Math.sqrt(r * r * (up * up - 1) + TOP * TOP),
        through: RGB = [1, 1, 1];
      let last = 0;
      for (let s = 0; s < 30; s++) {
        const t = length * ((s + 1) / 30) ** 2.4,
          mid = (t + last) / 2,
          dt = t - last,
          here = Math.sqrt(r * r + mid * mid + 2 * r * up * mid),
          h = here - EARTH,
          d = densities(h, haze);
        lit(h, clamp((r * sun.y + mid * cosSun) / here, -1, 1), scratch);
        for (let c = 0; c < 3; c++) {
          const e = extinction(d, c),
            step = Math.exp(-e * dt),
            gain = (through[c] * (1 - step)) / Math.max(e, 1e-12),
            at = (j * AZ + i) * 4 + c;
          data[at] += gain * RAYLEIGH[c] * d[0] * scratch[c] * E[c];
          data[at + EL * AZ * 4] += gain * 3.996e-6 * d[1] * scratch[c] * E[c];
          data[at + 2 * EL * AZ * 4] += gain * (RAYLEIGH[c] * d[0] + 3.996e-6 * d[1]) * more(h, c) * E[c];
          through[c] *= step;
        }
        last = t;
      }
    }
  }

  const azimuth = Math.atan2(sun.z, sun.x);
  const radiance = (x: number, y: number, z: number): RGB => {
    const elevation = Math.asin(clamp(y, -1, 1)),
      k = Math.sign(elevation) * Math.sqrt((Math.abs(elevation) * 2 * 1.65 ** 2) / Math.PI),
      v = clamp((k + 0.35) / 2, 0, 1) * (EL - 1),
      u = (((Math.atan2(z, x) - azimuth) / (2 * Math.PI) + 2) % 1) * AZ,
      i = Math.floor(u) % AZ,
      i1 = (i + 1) % AZ,
      j = Math.min(Math.floor(v), EL - 2),
      a = u - Math.floor(u),
      b = v - j,
      cos = x * sun.x + y * sun.y + z * sun.z,
      out: RGB = [0, 0, 0],
      weight = [phaseR(cos), phaseM(cos), 1];
    for (let layer = 0; layer < 3; layer++)
      for (let c = 0; c < 3; c++) {
        const at = (n: number, m: number) => data[((m + layer * EL) * AZ + n) * 4 + c];
        out[c] +=
          weight[layer] *
          ((at(i, j) * (1 - a) + at(i1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i1, j + 1) * a) * b);
      }
    return out;
  };

  // Haze takes the colour of the sky just above the horizon, per compass direction.
  const ring = new Float32Array(256 * 4);
  for (let i = 0; i < 256; i++) {
    const angle = (2 * Math.PI * i) / 256,
      low = radiance(Math.cos(angle) * 0.9998, 0.018, Math.sin(angle) * 0.9998),
      high = radiance(Math.cos(angle) * 0.995, 0.1, Math.sin(angle) * 0.995);
    for (let c = 0; c < 3; c++) ring[4 * i + c] = low[c] * 0.6 + high[c] * 0.4;
    ring[4 * i + 3] = 1;
  }

  const ambient: RGB = [0, 0, 0],
    sh = Array.from({ length: 9 }, () => new Vector3()),
    samples = 900;
  for (let k = 0; k < samples; k++) {
    const y = 1 - (2 * (k + 0.5)) / samples;
    if (y <= 0) break;
    const phi = k * 2.399963,
      w = Math.sqrt(1 - y * y),
      v = radiance(Math.cos(phi) * w, y, Math.sin(phi) * w);
    for (let c = 0; c < 3; c++) ambient[c] += (v[c] * y * 4 * Math.PI) / samples;
  }
  const key: RGB = [light[0] * E[0], light[1] * E[1], light[2] * E[2]];
  for (let k = 0; k < samples; k++) {
    const y = 1 - (2 * (k + 0.5)) / samples,
      phi = k * 2.399963,
      w = Math.sqrt(1 - y * y),
      x = Math.cos(phi) * w,
      z = Math.sin(phi) * w,
      v: RGB =
        y > 0
          ? radiance(x, y, z)
          : ([0, 1, 2].map(
              (c) => (albedo[c] * (ambient[c] + key[c] * Math.max(0, sun.y))) / Math.PI,
            ) as RGB),
      basis = [
        0.282095,
        0.488603 * y,
        0.488603 * z,
        0.488603 * x,
        1.092548 * x * y,
        1.092548 * y * z,
        0.315392 * (3 * z * z - 1),
        1.092548 * x * z,
        0.546274 * (x * x - y * y),
      ];
    for (let b = 0; b < 9; b++) {
      const f = (basis[b] * 4 * Math.PI) / samples;
      sh[b].x += v[0] * f;
      sh[b].y += v[1] * f;
      sh[b].z += v[2] * f;
    }
  }
  return {
    sun: sun.clone(),
    light: key,
    sh,
    ambient,
    table: texture(data, AZ, rows),
    horizon: texture(ring, 256, 1),
    radiance,
  };
}

/** Matches the tables above; expects uSkyTable and uSunAngle uniforms. */
export const SKY_GLSL = /* glsl */ `
  vec3 clearSky(vec3 ray, vec3 sun){
    float el = asin(clamp(ray.y,-1.,1.));
    float k = sign(el)*sqrt(abs(el)*${((2 * 1.65 ** 2) / Math.PI).toFixed(6)});
    float v = clamp((k+.35)*.5,0.,1.)*${(EL - 1).toFixed(1)}+.5;
    float u = (atan(ray.z,ray.x)-uSunAngle)*.15915494+.5/${AZ.toFixed(1)};
    float c = dot(ray,sun);
    vec3 a = textureLod(uSkyTable,vec2(u,v/${(EL * 3).toFixed(1)}),0.).rgb;
    vec3 b = textureLod(uSkyTable,vec2(u,(v+${EL.toFixed(1)})/${(EL * 3).toFixed(1)}),0.).rgb;
    vec3 d = textureLod(uSkyTable,vec2(u,(v+${(EL * 2).toFixed(1)})/${(EL * 3).toFixed(1)}),0.).rgb;
    float m = .0596831*(1.+c*c);
    float g = .78;
    float h = .1193662*(1.-g*g)*(1.+c*c)/((2.+g*g)*pow(1.+g*g-2.*g*c,1.5));
    return a*m + b*h + d;
  }
`;
