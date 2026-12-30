import { placeLinks, roadFrame, type MapRoute } from './route';
import type { Drive } from './drive';

// Inverse Transverse Mercator, Korea 2000 / Central Belt 2010 (EPSG:5186).
// Use the GRS80 ellipsoid. Coordinates in a course are east and south in metres.
const rad = Math.PI / 180,
  a = 6378137,
  f = 1 / 298.257222101,
  e2 = f * (2 - f),
  ep2 = e2 / (1 - e2);
const e4 = e2 ** 2,
  e6 = e2 ** 3,
  p = 38 * rad;
const M = 1 - e2 / 4 - (3 * e4) / 64 - (5 * e6) / 256;
const north =
  a *
  (M * p -
    ((3 * e2) / 8 + (3 * e4) / 32 + (45 * e6) / 1024) * Math.sin(2 * p) +
    ((15 * e4) / 256 + (45 * e6) / 1024) * Math.sin(4 * p) -
    ((35 * e6) / 3072) * Math.sin(6 * p));
const n = f / (2 - f);

export function geographic(origin: readonly number[], x: number, z: number) {
  const east = origin[0] + x - 200000,
    mu = (north + origin[1] - z - 600000) / (a * M);
  const phi =
    mu +
    ((3 * n) / 2 - (27 * n ** 3) / 32) * Math.sin(2 * mu) +
    ((21 * n * n) / 16 - (55 * n ** 4) / 32) * Math.sin(4 * mu) +
    ((151 * n ** 3) / 96) * Math.sin(6 * mu) +
    ((1097 * n ** 4) / 512) * Math.sin(8 * mu);
  const cos = Math.cos(phi),
    tan = Math.tan(phi),
    t = tan * tan,
    c = ep2 * cos * cos;
  const d = (east * Math.sqrt(1 - e2 * Math.sin(phi) ** 2)) / a;
  const lat =
    (phi -
      (1 + c) *
        tan *
        (d ** 2 / 2 -
          ((5 + 3 * t + 10 * c - 4 * c * c - 9 * ep2) * d ** 4) / 24 +
          ((61 + 90 * t + 298 * c + 45 * t * t - 252 * ep2 - 3 * c * c) * d ** 6) / 720)) /
    rad;
  const lon = 127 + (d - ((1 + 2 * t + c) * d ** 3) / 6 + ((5 - 2 * c + 28 * t - 3 * c * c + 8 * ep2 + 24 * t * t) * d ** 5) / 120) / (cos * rad);
  return { lat, lon };
}

export function locate(route: MapRoute, drive: Drive) {
  const { position, forward, right } = roadFrame(drive.distance);
  const { x, z } = position.addScaledVector(right, drive.offset);
  const dx = forward.x * Math.cos(drive.yaw) + right.x * Math.sin(drive.yaw);
  const dz = forward.z * Math.cos(drive.yaw) + right.z * Math.sin(drive.yaw);
  const { origin } = route.pack;
  const { lat, lon } = geographic(origin, x, z);
  const ahead = geographic(origin, x + dx * 30, z + dz * 30);
  const heading = (Math.atan2((ahead.lon - lon) * Math.cos(lat * rad), ahead.lat - lat) / rad + 360) % 360;
  const links = placeLinks(+lat.toFixed(6), +lon.toFixed(6));
  const pano =
    'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=' +
    lat.toFixed(6) +
    '%2C' +
    lon.toFixed(6) +
    '&heading=' +
    heading.toFixed(1) +
    '&pitch=-3&fov=76';
  return { x, z, lat, lon, heading, dx, dz, pano, ...links };
}
