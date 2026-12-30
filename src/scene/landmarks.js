import { LOD, MathUtils, Vector3 } from 'three';
import { SIDES } from '../lib/consts.js';
import { buildTown } from './buildings.js';
import { plantForest } from './foliage.js';
import {
  BLOSSOM,
  PropKit,
  TIMBER,
  WARM,
  blossomMaterial,
  buildPagoda,
  createDam,
  createSteam,
  raise,
  roadside,
} from './props.js';
import { Terrain, buildWater } from './tin.js';

export function flowerBed(i, e, t, n, r, a) {
  (i.box(e, t, r + 0.14, n, a, 0.5, 1.94, 9537145),
    i.box(e, t, r + 0.4, n, a + 0.08, 0.105, 2, 12761515),
    i.box(e, t, r + 0.468, n, a - 0.24, 0.08, 1.71, 6114622));
  const o = Math.floor(a / 1.12);
  for (let s = 0; s < o; s++) {
    const f = t + a * ((s + 0.5) / o - 0.5);
    (i.sphere(
      e(f, r + 0.79 + 0.13 * Math.cos(3 * s), n - 0.22),
      0.84,
      0.58,
      0.71,
      [4808489, 5862193, 4088635, 6125375][s % 4],
    ),
      i.sphere(e(f - 0.16, r + 0.58, n + 0.47), 0.5, 0.24, 0.29, [11093091, 13857660, 14199378][s % 3]));
  }
}

export function bench(i, e, t, n, r) {
  for (const a of SIDES)
    (i.box(e, t + a * 0.92, r + 0.24, n, 0.11, 0.58, 0.57, 3684407),
      i.box(e, t + a * 0.92, r + 0.56, n - 0.26, 0.09, 0.98, 0.09, 3684407));
  for (let a = 0; a < 3; a++)
    (i.box(e, t, r + 0.54, n - 0.16 + 0.185 * a, 2.62, 0.082, 0.16, 10051641),
      i.box(e, t, r + 0.73 + 0.164 * a, n - 0.27, 2.62, 0.138, 0.11, 7882538));
}

export function lantern(i, e, t, n, r) {
  (i.box(e, t, r + 0.2, n, 0.38, 0.54, 0.38, 5590341),
    i.box(e, t, r + 2.35, n, 0.115, 4.41, 0.115, 3881268),
    i.box(e, t, r + 4.42, n, 0.45, 0.09, 0.45, 3421746),
    i.box(e, t, r + 4.72, n, 0.34, 0.53, 0.34, WARM),
    i.box(e, t, r + 5.02, n, 0.62, 0.095, 0.62, 3421746),
    i.box(e, t, r + 5.13, n, 0.36, 0.13, 0.36, 4802621));
}

export function walkway(i, e, t, n, r, a, o) {
  if (r <= n) return;
  const s = Math.ceil((r - n) / 1.65),
    f = (u) => {
      const l = e(0, 0, u),
        h = Math.max(
          ...[-0.5, 0, 0.5].map((p) => {
            const v = e(p * a, 0, u);
            return t(v.x, v.z) ?? l.y;
          }),
        );
      return ((l.y = MathUtils.lerp(l.y + o, h + 0.094, MathUtils.smoothstep(u, n, n + 1.75))), l);
    };
  let c = f(n);
  for (let u = 1; u <= s; ++u) {
    const l = f(n + ((r - n) * u) / s);
    i.beam(raise(c, -0.111), raise(l, -0.111), a, 0.22, u % 5 ? 12366240 : 10523780);
    for (const h of SIDES) {
      const p = e(a * 0.5 * h, 0, 0).sub(e(0, 0, 0));
      i.beam(raise(c, -0.115).add(p), raise(l, -0.115).add(p), 0.27, 0.27, 8877673);
    }
    c = l;
  }
}

export function forecourt(i, e, t, n, r, a) {
  const o = Math.min(n * 0.5, 22),
    s = Math.min(8, a - r - 1);
  if (!(s < 3)) {
    i.box(e, 0, -0.39, r + s / 2, 2 * o + 0.62, 1.28, s + 0.44, 9735552);
    for (let f = 0; f < 4; f++)
      i.box(e, 0, 0.26, r + (s * (f + 0.5)) / 4, o * 2, 0.064, s / 4 - 0.029, f % 2 ? 12827306 : 12367007);
    for (let f = 0; f < 3; f++)
      i.box(e, 0, 0.51 - f * 0.085, r + 1 + f * 0.55, 9.15 + f * 0.4, 0.35, 0.62, 13880764);
    for (const f of SIDES) {
      const c = f * (o + 6) * 0.5;
      (flowerBed(i, e, c, r + s * 0.44, 0.3, o - 7),
        bench(i, e, c, r + s * 0.78, 0.3),
        lantern(i, e, f * (o - 1.1), r + s * 0.87, 0.3));
      for (let u = 0; u < 2; u++)
        i.box(e, f * (3.5 + u * 1.4), 0.74, r + s * 0.92, 0.24, 0.89, 0.24, 5988448);
    }
    walkway(i, e, t, r + s + 0.16, a, Math.min(7, n * 0.235), 0.26);
  }
}

export function buildLandmarks(i, e, t) {
  buildYards(i, e, t);
  const n = [],
    r = {
      school: 'CHUNGJU',
      museum: 'MUSEUM',
      hotel: 'SUANBO   ·   HOTEL',
      boathouse: 'CHUNGJU   ·   ROWING',
      stop: 'INFORMATION',
      office: 'CHUNGJU',
      factory: 'CHUNGJU',
      church: 'SUANBO',
    };
  for (const [a, o, s, f, c, u, l, h, p] of e.data.buildings) {
    if (!p || h === 'sports') continue;
    let v = 0,
      g = 1 / 0;
    for (let x = 0; x < e.length; x += 15) {
      const y = e.points[x],
        X = (a - y.x) ** 2 + (s - y.z) ** 2;
      X < g && ((v = x), (g = X));
    }
    const d = new PropKit(),
      m = Math.cos(f),
      w = Math.sin(f),
      P = (x, y, X) => new Vector3(a + x * m + X * w, o + y, s + X * m - x * w),
      b = Math.min(120, Math.sqrt(g) - e.at(v).half - 2.35);
    if (h === 'library') forecourt(d, P, t, c, u / 2, b);
    else if (h === 'stop' && p === '충주댐 인증센터') {
      (d.box(P, 0, -0.15, 0, 6.6, 0.55, 4.52, 10919825),
        d.box(P, -1, 0.13, 0, 1.34, 0.23, 1.34, 7545115),
        d.box(P, -1, 1.23, 0, 1.12, 2.36, 1.16, 11611168),
        d.box(P, -1, 1.5, 0, 1.18, 1.37, 1.2, 3625571));
      for (const x of SIDES)
        for (const y of SIDES) d.box(P, -1 + 0.59 * x, 1.48, 0.59 * y, 0.081, 1.58, 0.08, 12920603);
      for (const x of SIDES)
        (d.box(P, -1 + 0.59 * x, 1.46, 0, 0.065, 0.067, 1.22, 12920603),
          d.box(P, -1, 1.46, 0.607 * x, 1.25, 0.072, 0.077, 12920603));
      (d.box(P, -1, 2.34, 0, 1.37, 0.28, 1.37, 13513254),
        d.box(P, -1, 2.56, 0, 1.13, 0.19, 1.1, 12134433),
        d.sign(P(-1, 2.31, 0.703), P(-1, 2.31, 2), 1.18, '충주댐', 'CHUNGJU DAM', '#fffaf2', '#ab291d'));
      for (const x of SIDES) d.box(P, 1.1 + x * 0.78, 1.03, -0.6, 0.094, 2.02, 0.13, 5787458);
      (d.box(P, 1.1, 1.72, -0.57, 2.12, 0.76, 0.15, 6440243),
        d.sign(
          P(1.1, 1.72, -0.48),
          P(1.1, 1.72, 1),
          2.09,
          '충주댐 인증센터',
          'CHUNGJU   BIKE   PATH',
          '#fffddc',
          '#165654',
        ),
        d.box(P, 1.13, 0.65, 0.6, 2.18, 0.13, 0.49, 6703410));
      for (const x of SIDES) d.box(P, 1.1 + x * 0.78, 0.33, 0.6, 0.09, 0.67, 0.44, 4014915);
    } else if (p === '충주수력발전소') {
      (d.box(P, 0, -14, 0, c + 8, 28, u + 13, 9013380), d.box(P, 0, -0.42, 0, c + 9, 1.51, u + 14, 11578274));
      for (let x = 0; x < 4; x++) {
        const y = (x - 1.5) * 10;
        (d.box(P, -c * 0.5 - 4.36, -21, y, 1.6, 11.31, 7.5, 3489600),
          d.box(P, -c * 0.5 - 4.6, -15.23, y, 2.6, 0.99, 8, 11511964));
        for (const X of SIDES) d.box(P, -c * 0.5 - 6.24, -19, y + 4.29 * X, 6, 15, 0.82, 9671567);
      }
      for (let x = 0; x < 11; x++)
        (d.box(P, -c * 0.5 - 3.83, 1.02, x * 4.32 - 21.6, 0.15, 1.63, 0.17, 2108979),
          d.box(P, x * 9 - 45, 1.02, u * 0.5 + 6.43, 0.15, 1.63, 0.17, 2108979));
      (d.box(P, -c * 0.5 - 3.83, 1.79, 0, 0.21, 0.21, 43.8, 15126112),
        d.box(P, 0, 1.79, u * 0.5 + 6.43, 92.6, 0.19, 0.19, 15126112),
        d.sign(
          P(-c * 0.5 - 0.69, l * 0.68, 0),
          P(-c * 0.5 - 3, l * 0.68, 0),
          u * 0.81,
          p,
          'CHUNGJU',
          '#f5f3de',
          '#284858',
        ));
    } else if (h === 'pagoda') {
      (d.sphere(P(0, -0.8, 0), 22, 4.26, 22, 7045181),
        d.box(P, 0, 3.21, 0, 12, 0.67, 12, 10328972),
        buildPagoda(d, P, 7, 3.44));
      for (let x = 0; x < 25; x++) {
        const y = 3.33 * Math.pow(x / 24, 1.56);
        d.box(P, 0, 3.17 - y, 6.16 + x * 0.69, 4.6, 0.73, 0.76, x % 2 ? 11840151 : 12761515);
        for (const X of SIDES)
          (d.box(P, X * 2.44, 3.28 - y, 6.16 + x * 0.69, 0.33, 0.976, 0.76, 9405817),
            x % 3 === 0 && d.box(P, X * 2.49, 4.12 - y, 6.16 + x * 0.69, 0.149, 1.43, 0.15, 5717809),
            x < 24 &&
              d.beam(
                P(X * 2.49, 4.78 - y, 6.16 + x * 0.69),
                P(X * 2.49, 4.78 - 3.33 * Math.pow((x + 1) / 24, 1.56), 6.16 + (x + 1) * 0.69),
                0.114,
                0.13,
                7425073,
              ));
      }
      for (const x of SIDES) {
        for (let y = -3; y < 4; ++y)
          (d.box(P, x * 5.44, 4, y * 1.78, 0.16, 1.21, 0.16, 5785399),
            Math.abs(y) > 1 && d.box(P, y * 1.78, 4, x * 5.44, 0.16, 1.21, 0.16, 5785399));
        for (const y of [3.98, 4.44]) {
          d.box(P, x * 5.44, y, 0, 0.12, 0.11, 10.94, 6968127);
          for (const X of SIDES) d.box(P, x * 4.44, y, X * 5.44, 1.85, 0.11, 0.12, 6968127);
        }
      }
      walkway(d, P, t, 22.96, 44, 4.56, 0.19);
      for (let x = 0; x < 20; x++) {
        const y = (x * Math.PI) / 10;
        Math.sin(y) < 0.95 && d.sphere(P(14 * Math.cos(y), 2.16, 14 * Math.sin(y)), 1.8, 0.9, 1.8, 5204025);
      }
    } else if (h === 'spring') {
      d.box(P, 0, -0.45, 0, c, 1.14, u, 10327172);
      for (let x = 0; x < 10; x++)
        for (let y = 0; y < 5; y++)
          d.box(
            P,
            c * ((x + 0.5) / 10 - 0.5),
            0.134,
            u * ((y + 0.5) / 5 - 0.5),
            c / 10 - 0.04,
            0.06,
            u / 5 - 0.04,
            [12891549, 13352100, 11971477][(x + 2 * y) % 3],
          );
      for (const x of SIDES)
        (flowerBed(d, P, x * 11.94, 8.54, 0.16, 11),
          lantern(d, P, x * 17.76, 8.53, 0.16),
          bench(d, P, x * 5.31, 6.63, 0.16),
          d.box(P, x * 4.4, 0.21, 8, 0.14, 0.08, 4.07, 8614499));
      (walkway(d, P, t, u / 2, b, 5.31, 0.16),
        d.box(P, 12.11, 0.27, -1.33, 9.2, 0.4, 11.25, 9333066),
        d.box(P, 12.11, 0.62, -1.71, 6.46, 0.37, 7.92, 12958120),
        d.box(P, 12.11, 0.813, -1.71, 5.82, 0.068, 7.42, 7255487));
      for (const x of SIDES)
        for (let y = 0; y < 5; y++)
          d.box(P, 12.11 + x * 3.51, 0.69, -4.98 + y * 1.58, 0.62, 0.47, 1.26, 6900018);
      for (let x = -4; x <= 4; x++) d.box(P, 17.19, 1, -1.38 + x * 1.65, 0.165, 1.76, 0.16, 5718580);
      for (const x of [0.92, 1.7]) d.box(P, 17.19, x, -1.38, 0.16, 0.13, 13.36, 10382926);
      n.push(createSteam(d, (x, y, X) => P(x + 12.11, y, X - 1.71)));
      for (let x = 0; x < 2; x++) {
        const y = 8 * x - 5;
        (d.box(P, y, 0.33, 0, 7.4, 0.69, 8, 9734262),
          d.box(P, y, 0.69, 0, 6.9, 0.08, 7.42, 8108992),
          n.push(createSteam(d, (X, k, S) => P(X + y, k, S))));
        for (const X of SIDES)
          (d.box(P, y + X * 3.16, 2.5, -3, 0.27, 5, 0.27, 5844768),
            d.box(P, y + X * 3.16, 2.5, 3, 0.27, 5, 0.27, 5844768));
        for (let X = 0; X < 7; X++)
          d.box(P, y, 5 + X * 0.26, 0, 8.2 - 0.97 * X, 0.34, 9.27 - 0.84 * X, TIMBER);
      }
      (d.box(P, 0, 2.98, 4.24, 8.4, 2.6, 0.31, 5255979),
        d.sign(P(0, 3, 4.43), P(0, 3, 7), 8, '물탕공원', 'MULTANG PARK', '#fff4d9', '#734737', true));
    } else {
      const x = Math.min(14, c * 0.59, l * 1.08),
        y = l * 0.73;
      if (
        (d.sign(
          P(0, y, u / 2 + 1.03),
          P(0, y, u / 2 + 4),
          x,
          p,
          r[h] ?? 'CHUNGJU',
          '#fff5df',
          h === 'hotel' ? '#823e2e' : h === 'school' ? '#24574b' : '#163c59',
          h === 'hotel',
        ),
        (h === 'museum' || h === 'boathouse') && forecourt(d, P, t, c, u / 2, b),
        h === 'boathouse')
      )
        for (const X of SIDES) {
          for (let k = 0; k < 3; k++) {
            const S = X * c * 0.323,
              T = u / 2 + 3.84;
            d.box(P, S, 1.4 + 0.79 * k, T, 12.4, 0.23, 0.54, [15717715, 14998993, 4422061][k]);
            for (const H of SIDES)
              (d.beam(
                P(S + H * 6.21, 1.4 + 0.79 * k, T),
                P(S + H * 7.87, 1.53 + 0.79 * k, T),
                0.28,
                0.23,
                15591897,
              ),
                d.box(P, S + H * 4.87, 1.28 + 0.79 * k, T, 0.11, 0.12, 1.24, 5002839));
          }
          for (const k of SIDES)
            d.box(P, X * c * 0.323 + k * 4.87, 1.56, u / 2 + 3.45, 0.17, 3.32, 0.21, 5462361);
          if (c > 90)
            for (let k = 0; k < 7; k++) {
              const S = X * (21 + k * 4.67);
              (d.box(P, S, 4.47, u / 2 + 1.29, 0.122, 9.2, 0.13, 10266277),
                d.box(
                  P,
                  S + 0.99,
                  8,
                  u / 2 + 1.29,
                  1.94,
                  1.13,
                  0.084,
                  [2327712, 15715404, 14182468, 15855321][k % 4],
                ));
            }
        }
    }
    d.install(i, v, 1160);
  }
  if (e.key === 'lake') {
    const a = createDam(i, true);
    n.push((o) => (a.value = o));
  }
  if (e.key === 'spa') {
    const a = blossomMaterial();
    for (let o = 960; o < 2490; o += 306) {
      const s = new PropKit();
      for (let f = o; f < o + 306; f += 13) {
        const c = e.at(f);
        if (!(c.style !== 'cherry' || c.span))
          for (const u of SIDES)
            e.data.branches.some(([l, h]) => h === u && Math.abs(l - f) < 11) ||
              s.tree(roadside(f, u * (c.half + 2.06), -0.68), 7.4 + Math.sin(f * 2) * 1.15, BLOSSOM[f % 4]);
      }
      s.install(i, o + 148, 622, a);
    }
  }
  return (a) => n.forEach((o) => o(a));
}

export function buildYards(i, e, t) {
  const n = new Map(),
    r = [12435910, 15001055, 3161423, 7108997, 3552823, 9913656, 15199726];
  for (const [a, o, s, f, c, u, l] of e.data.yards) {
    if (l === 'farmland' || l === 'orchard') continue;
    let h = 0,
      p = 1 / 0;
    for (let x = 0; x < e.length; x += 8) {
      const y = e.points[x],
        X = (y.x - a) ** 2 + (y.z - s) ** 2;
      X < p && ((p = X), (h = x));
    }
    if (p > 245 ** 2) continue;
    const v = Math.floor(h / 250),
      g = n.get(v) ?? new PropKit();
    n.set(v, g);
    const d = Math.cos(f),
      m = Math.sin(f),
      w = (x, y, X) => {
        const k = a + d * x + m * X,
          S = s + d * X - m * x;
        return new Vector3(k, (t(k, S) ?? o) + y, S);
      },
      P = (x, y) => {
        const X = w(x, 0, y);
        return (k, S, T) => new Vector3(X.x + d * k + m * T, X.y + S, X.z + d * T - m * k);
      },
      b = (x) => {
        for (let y = h - 220; y < h + 220; y += 5) {
          const X = e.index(y),
            k = e.points[X];
          if ((k.x - x.x) ** 2 + (k.z - x.z) ** 2 < (e.profiles[X].half + 5.4) ** 2) return false;
        }
        return true;
      };
    if (l === 'parking') {
      const x = Math.min(Math.floor((c - 3) / 3.03), 16);
      for (let y = 0; y < x; y++) {
        const X = (y - x / 2 + 0.5) * 3.03,
          k = u > 14 ? u * 0.21 : 0,
          S = P(X, k);
        if (!b(S(0, 0, 0)) || Math.abs(w(X, 0, k + 2).y - w(X, 0, k - 2).y) > 0.84) continue;
        const T = Math.abs(Math.round((a + s) * 21 + y * 81));
        if (
          (g.beam(w(X - 1.5, 0.079, k - 2.5), w(X - 1.5, 0.079, k + 2.5), 0.12, 0.055, 14868429), T % 5 < 2)
        )
          continue;
        const H = r[T % r.length];
        (g.box(S, 0, 0.24, 0, 1.64, 0.53, 3.36, 2434604),
          g.box(S, 0, 0.66, 0, 1.86, 0.74, 4.52, H),
          g.box(S, 0, 1.18, 0.06, 1.67, 0.51, 2.92, 2504520),
          g.box(S, 0, 1.45, 0.06, 1.69, 0.13, 2.68, H));
        for (const z of SIDES)
          (g.box(S, 0.63 * z, 0.79, -2.27, 0.42, 0.23, 0.08, 13583405),
            g.box(S, 0.62 * z, 0.85, 2.27, 0.49, 0.19, 0.08, 13818324));
      }
    } else if (l === 'fuel') {
      const x = P(0, 0);
      (g.box(x, 0, 5.91, 0, c, 1.08, u, 15198434), g.box(x, 0, 6.42, 0, c + 0.3, 0.33, u + 0.3, 3245707));
      for (const y of SIDES)
        (g.box(x, y * c * 0.27, 2.85, 0, 0.68, 5.7, 0.68, 11909301),
          g.box(x, y * c * 0.27, 1.14, 1.13, 1.15, 2.28, 0.82, 1538692));
    } else if (l === 'playground') {
      const x = P(0, 0);
      if (!b(x(0, 0, 0))) continue;
      for (const y of SIDES)
        (g.box(x, y * 1.36, 1.44, 0, 0.21, 3.7, 0.22, 11947307),
          g.beam(x(y * 1.36, 2.75, 0), x(0, 3.47, 0), 1.95, 0.27, 12875582));
      g.beam(x(1.18, 1.68, 0), x(3.86, 0.41, 0), 1.17, 0.23, 15250742);
    } else {
      const x = c * 0.44,
        y = u * 0.42,
        X = l === 'soccer' ? 9 : 4.3;
      for (const k of SIDES) {
        const S = Math.ceil(x * 0.35);
        for (let T = 0; T < S; T++) {
          const H = x * ((T / S) * 2 - 1),
            z = H + (2 * x) / S;
          b(w(H, 0, k * y)) &&
            (g.beam(w(H, 0.13, k * y), w(z, 0.13, k * y), 0.2, 0.075, CHALK),
            g.beam(w(H, -0.08, k * y * 1.09), w(H, X * 0.53, k * y * 1.09), 0.13, 0.13, 4285533),
            g.beam(w(H, X * 0.53, k * y * 1.09), w(z, X * 0.53, k * y * 1.09), 0.08, 0.1, 4684136));
        }
        if (l === 'soccer') {
          const T = P(k * x, 0);
          for (const H of SIDES) g.box(T, 0, 1.12, H * 3.66, 0.16, 2.8, 0.16, CHALK);
          g.box(T, 0, 2.44, 0, 0.15, 0.15, 7.48, CHALK);
          for (const H of SIDES) {
            const z = P(k * 0.79 * x, H * y * 1.08);
            (g.box(z, 0, X * 0.6, 0, 0.21, X * 1.37, 0.21, 10988199),
              g.box(z, 0, X * 1.26, 0, 2.48, 1.3, 0.58, 5724773));
            for (let N = -1; N <= 1; N++) g.box(z, N * 0.76, X * 1.26, -0.34 * H, 0.65, 0.76, 0.28, WARM);
          }
        } else if (l === 'basketball') {
          const T = P(x * 0.82 * k, 0);
          (g.box(T, 0, 1.6, 0, 0.13, 3.62, 0.13, 4674910),
            g.box(T, 0, 3.45, 0, 0.21, 1.07, 1.88, CHALK),
            g.box(T, -k * 0.33, 3.04, 0, 0.63, 0.12, 0.58, 11749426));
        }
      }
      (l === 'tennis' || l === 'badminton') && g.box(P(0, 0), 0, 0.6, 0, 0.1, 1.38, y * 2, 3958368);
    }
  }
  for (const [a, o] of n) o.install(i, a * 250 + 125, 592);
}

export const CHALK = 15789530;

export function buildMapScenery(i, e, t, n) {
  const r = new Terrain(i, e.data, n);
  (buildWater(i, e.data, t), plantForest(i, e, r, n));
  const a = buildTown(i, e),
    o = buildLandmarks(i, e, (c, u) => r.query(c, u)?.y),
    s = i.children.filter((c) => c.name === 'foliage' && c instanceof LOD);
  let f;
  return (
    i.traverse((c) => {
      (c.updateMatrix(), (c.matrixAutoUpdate = false));
    }),
    (c, u, l) => {
      if (f !== l) {
        f = l;
        for (const h of s) ((h.levels[1].distance = l ? 258 : 170), (h.levels[2].distance = l ? 1040 : 720));
      }
      (a(c), o(u));
    }
  );
}
