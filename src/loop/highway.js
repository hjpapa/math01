import {
  Color,
  DoubleSide,
  Group,
  LOD,
  MeshBasicMaterial,
  MeshLambertMaterial,
  MeshPhongMaterial,
} from 'three';
import { COURSE_NAMES, CROSSINGS, LOOP, courseKey, roadFrame } from '../game/route.js';
import { SIDES, WHITE } from '../lib/consts.js';
import { canvas2d, signTexture } from '../lib/geometry.js';
import {
  KO_FONT,
  LOOP_HALF,
  MeshKit,
  asphaltTexture,
  lampPoolMaterial,
  loopRoadUv,
  section,
} from '../scene/mesh-kit.js';

export const BRIDGE_AT = 2850;

export const TUNNEL_AT = 3670;

export const TUNNEL_END = 4250;

export const GUIDE_SIGNS = {
  west: [
    [32, '서충주도서관', 'West Chungju Library'],
    [462, '원앙길', 'Wonang-gil'],
    [1120, '용전리', 'Yongjeon-ri'],
    [2134, '국민체육센터', 'Sports Center'],
    [2840, '기업도시로', 'Gieopdosi-ro'],
    [3600, '첨단산업단지', 'High-tech Complex'],
    [4510, '주덕', 'Judeok'],
    [5420, '서충주신도시', 'West Chungju'],
  ],
  lake: [
    [28, '충주댐', 'Chungju Dam', 'dam'],
    [630, '충주나루', 'Chungju Ferry', 'ferry'],
    [1730, '계명산', 'Gyemyeongsan', 'peaks'],
    [2790, '산척', 'Sancheok'],
    [3580, '호반터널', 'Hoban Tunnel'],
    [4360, '충주호 전망대', 'Lake Observatory'],
    [5032, '종댕이길', 'Jongdaengi-gil', 'peaks'],
    [5670, '충주댐', 'Chungju Dam', 'dam'],
  ],
  river: [
    [28, '중앙탑공원', 'Jungangtap Park'],
    [630, '탄금호 조정장', 'Rowing Center'],
    [1440, '남한강', 'Namhangang River'],
    [2210, '창동리', 'Changdong-ri'],
    [2790, '탄금호 강변교', 'Riverside Bridge'],
    [3610, '하방 습지', 'Habang Wetland'],
    [4360, '탄금공원', 'Tangeum Park'],
    [5280, '탄금대', 'Tangeumdae'],
  ],
  spa: [
    [28, '수안보온천', 'Suanbo Hot Springs'],
    [630, '벚꽃길', 'Cherry Blossom Rd.'],
    [1370, '석문천', 'Seokmuncheon'],
    [2110, '포암산', 'Poamsan', 'peaks'],
    [2890, '송림 고갯길', 'Pine Pass'],
    [3580, '월악터널', 'Worak Tunnel'],
    [4360, '미륵대원지', 'Mireukdaewonji'],
    [5370, '물탕공원', 'Multang Park'],
  ],
};

export function signPictogram(i, e) {
  if (
    (i.save(),
    i.translate(886, 192),
    (i.strokeStyle = '#fffdeb'),
    (i.fillStyle = '#133e80'),
    (i.lineWidth = 7),
    i.beginPath(),
    i.arc(0, 0, 87, 0, Math.PI * 2),
    i.fill(),
    i.stroke(),
    (i.fillStyle = i.strokeStyle),
    e === 'peaks')
  )
    (i.fill(new Path2D('M-67 33 L-24 -42 L21 33 Z M5 -13 L25 -48 L68 33 H32 Z')),
      (i.fillStyle = '#133e80'),
      i.fill(new Path2D('M-44 -2 L-24 -28 L-4 -1 L-23 -11 Z')));
  else {
    if (e === 'dam') {
      i.fillRect(-56, -38, 112, 11);
      for (const t of [-44, -15, 15, 44]) i.fillRect(t - 7, -34, 14, 48);
    } else
      (i.fill(new Path2D('M-62 -7 H61 L42 17 H-44 Z M-35 -35 H25 L44 -15 H-35 Z')),
        i.fillRect(-27, -53, 19, 19));
    for (const t of [27, 42]) {
      (i.beginPath(), i.moveTo(-49, t));
      for (let n = -49; n < 49; n += 24) i.quadraticCurveTo(n + 12, t + 10, n + 24, t);
      i.stroke();
    }
  }
  i.restore();
}

export function guideSheet(i) {
  const e = canvas2d(2048),
    t = (c, u, l, h) => [c / 2048, 1 - (u + h) / 2048, (c + l) / 2048, 1 - u / 2048],
    n = i.map(([, c, u, l], h) => {
      const p = (h % 2) * 1024,
        v = Math.floor(h / 2) * 384;
      (e.save(), e.translate(p, v));
      const g = e.createLinearGradient(0, 0, 0, 384);
      (g.addColorStop(0, '#007c54'),
        g.addColorStop(1, '#005c49'),
        (e.fillStyle = g),
        e.beginPath(),
        e.roundRect(8, 8, 1008, 368, 22),
        e.fill(),
        (e.strokeStyle = '#fffde9'),
        (e.lineWidth = 10),
        e.beginPath(),
        e.roundRect(21, 21, 982, 342, 16),
        e.stroke(),
        (e.fillStyle = '#fffdeb'),
        (e.textAlign = 'center'));
      const d = l ? 501 : 605,
        m = l ? 539 : 722;
      return (
        (e.font = '750 164px ' + KO_FONT),
        e.fillText(c, d, 200, m),
        (e.font = 'bold 70px sans-serif'),
        e.fillText(u, d, 304, m),
        e.fillRect(119, 127, 39, 186),
        e.fill(new Path2D('M139 62 L222 186 L139 148 L56 186 Z')),
        l && signPictogram(e, l),
        e.restore(),
        t(p, v, 1024, 384)
      );
    }),
    r = SIDES.map((c, u) => {
      const l = u * 256;
      return (
        e.save(),
        e.translate(l + 128, 1792),
        e.scale(c, 1),
        (e.fillStyle = '#ffcb22'),
        e.fillRect(-112, -190, 224, 380),
        (e.fillStyle = '#181a22'),
        e.fill(new Path2D('M-112 -190 H-13 L112 -14 V14 L-13 190 H-112 L20 0 Z')),
        e.restore(),
        t(l + 16, 1602, 224, 380)
      );
    });
  ((e.fillStyle = '#fffaf4'),
    (e.strokeStyle = '#e33829'),
    (e.lineWidth = 40),
    e.beginPath(),
    e.arc(768, 1792, 213, 0, 2 * Math.PI),
    e.fill(),
    e.stroke(),
    (e.textAlign = 'center'),
    (e.font = 'bold 280px sans-serif'),
    (e.fillStyle = '#15161c'),
    e.fillText(courseKey === 'west' ? '50' : '60', 768, 1887),
    e.save(),
    e.translate(1280, 1792),
    (e.fillStyle = '#ffcb23'),
    (e.strokeStyle = '#cd3028'),
    (e.lineJoin = 'round'),
    (e.lineWidth = 43));
  const a = new Path2D('M0 -200 L215 174 H-215 Z');
  (e.fill(a),
    e.stroke(a),
    (e.strokeStyle = '#161823'),
    (e.lineWidth = 32),
    e.stroke(new Path2D('M-42 125 V112 C-42 77 42 73 42 46 C42 11 -22 16 -22 -21')),
    (e.fillStyle = e.strokeStyle),
    e.fill(new Path2D('M-22 -82 L-62 -5 H18 Z')),
    e.restore());
  const o = (c, u, l, h) => (
      (e.fillStyle = l),
      e.fillRect(1544, c, 496, u),
      (e.lineWidth = 5),
      (e.strokeStyle = '#fffde7'),
      e.strokeRect(1552, c + 8, 480, u - 16),
      (e.fillStyle = e.strokeStyle),
      (e.font = '700 110px ' + KO_FONT),
      e.fillText(h, 1792, c + 120, 445),
      t(1544, c, 496, u)
    ),
    s = o(1546, 225, '#834528', COURSE_NAMES[courseKey][0]);
  ((e.font = 'bold 50px sans-serif'), e.fillText(COURSE_NAMES[courseKey][2], 1792, 1743, 440));
  const f = o(1820, 154, '#363c42', courseKey === 'spa' ? '월악터널' : '호반터널');
  return {
    map: signTexture(e),
    boards: n,
    chevrons: r,
    attraction: s,
    portalName: f,
    limit: t(512, 1536, 512, 512),
    bends: t(1024, 1536, 512, 512),
  };
}

export function guideBoard(i, e, t, n) {
  const { at: r, forward: a } = i,
    o = 11974329;
  (e.beam(r(6.54, -0.9), r(6.54, 7.95), 0.32, 0.32, o, a),
    e.beam(r(6.54, 3.95), r(4.9, 5.73), 0.17, 0.17, o));
  for (const s of [5.71, 7.62]) e.beam(r(-1.45, s), r(6.58, s), 0.19, 0.19, o);
  (e.beam(r(-1.56, 6.63, -0.15), r(5.96, 6.63, -0.15), 0.09, 2.8, 7371129),
    t.quad(
      r(-1.64, 5.19, -0.21),
      r(6.04, 5.19, -0.21),
      r(6.04, 8.07, -0.21),
      r(-1.64, 8.07, -0.21),
      WHITE,
      n,
    ));
}

export function smallSign(i, e, t, n, r, a, o) {
  const s = 6.55 * e,
    f = t > 2 ? 2.15 : 1.24;
  a.beam(i.at(s, -1), i.at(s, f + n * 0.45), 0.085, 0.085, 11515582, i.forward);
  const c = (u, l) => i.at(s + u, f + l, -0.1 + u * 0.19 * e);
  o.quad(c(-t / 2, 0), c(t / 2, 0), c(t / 2, n), c(-t / 2, n), WHITE, r);
}

export function lampPool(i, e, t) {
  const r = (o) => 0.5 + (o - e * 3.55) / 15;
  let a = section(i.distance - 14);
  for (let o = -14; o < 14; o += 2) {
    const s = section(i.distance + o + 2),
      f = 0.5 + o / 28,
      c = (l, h, p) => {
        t.quad(a.at(l, p), a.at(h, p), s.at(h, p), s.at(l, p), WHITE, [r(l), f, r(h), f + 1 / 14]);
      };
    c(-LOOP_HALF, LOOP_HALF, 0);
    const u = CROSSINGS.some((l) => a.distance >= l - 6 && a.distance < l + 6);
    (courseKey === 'west' && !u && (e > 0 ? c(6.4, 10.39, 0.11) : c(-10.39, -6.4, 0.11)), (a = s));
  }
}

export function streetLamp(i, e, t, n, r) {
  lampPool(i, e, r);
  const a = (s, f) => i.at(e * s, f),
    o = 8949917;
  (t.beam(a(6.44, -1.2), a(6.44, 0.64), 0.33, 0.33, o, i.forward),
    t.beam(a(6.44, 0.5), a(6.44, 7.2), 0.155, 0.155, o, i.forward),
    t.beam(a(6.46, 7.15), a(5.86, 8.04), 0.13, 0.13, o),
    t.beam(a(5.91, 8.02), a(3.58, 8.53), 0.12, 0.12, o),
    t.beam(a(4.12, 8.46), a(2.99, 8.52), 0.44, 0.17, 4737361),
    n.beam(a(4.02, 8.355), a(3.08, 8.415), 0.38, 0.067, 16772538));
}

export function roadStud(i, e) {
  const { at: t } = i;
  for (const n of SIDES)
    e.quad(
      t(-0.064, 0, n * 0.112),
      t(0.064, 0, n * 0.112),
      t(0.064, 0.037, n * 0.048),
      t(-0.064, 0.037, n * 0.048),
      16764514,
    );
  e.quad(
    t(-0.064, 0.037, -0.048),
    t(0.064, 0.037, -0.048),
    t(0.064, 0.037, 0.048),
    t(-0.064, 0.037, 0.048),
    12034946,
  );
}

export function powerPole(i, e) {
  const t = i.at;
  e.beam(t(6.9, -1.6), t(6.9, 10), 0.21, 0.21, 7827304, i.forward);
  for (let r = 0; r < 6; r++) {
    const a = 0.25 + r * 0.22;
    e.beam(t(6.9, a), t(6.9, a + 0.22), 0.24, 0.24, r % 2 ? 16758302 : 2894117, i.forward);
  }
  e.beam(t(5.6, 9.3), t(8.2, 9.3), 0.16, 0.14, 4801608);
  const n = section(i.distance + 40);
  for (const r of [5.8, 7.95]) {
    if (
      (e.beam(t(r, 9.25), t(r, 9.61), 0.13, 0.13, 3486522, i.forward),
      i.distance === 1640 || i.distance === 5440)
    )
      continue;
    const a = t(r, 9.62),
      o = n.at(r, 9.62);
    let s = a;
    for (let f = 1; f <= 6; f++) {
      const c = f / 6,
        u = a.clone().lerp(o, c);
      ((u.y -= 3.6 * c * (1 - c)), e.beam(s, u, 0.032, 0.032, 2959154), (s = u));
    }
  }
}

export function bridgePylon(i, e, t) {
  const n = section(t),
    r = 16117468;
  for (const a of SIDES) {
    const o = (s, f) => n.at(a * s, f);
    (i.beam(o(7.72, -2.3), o(7.72, 11), 2.6, 1.53, r, n.right),
      i.beam(o(7.72, 10.5), o(1.87, 53), 2.53, 1.44, r, n.right),
      e.beam(o(1.87, 53), o(1.87, 53.42), 0.28, 0.28, 16724e3));
    for (const s of SIDES)
      for (let f = 0; f < 11; f++) {
        const c = 23 + f * 2.69,
          u = o(7.72 - ((c - 10.5) * 5.85) / 42.5, c),
          l = section(t + s * (23 + f * 10)).at(6.67 * a, 0);
        i.beam(u, l, 0.15, 0.15, r);
      }
  }
  (i.beam(n.at(-8.5, -1.8), n.at(8.5, -1.8), 3.25, 2.05, 11578540),
    i.beam(n.at(-6.89, 17), n.at(6.89, 17), 2.4, 1.46, r),
    i.beam(n.at(-2.47, 50.5), n.at(2.47, 50.5), 2.46, 2, r));
}

export function strip(i, e, t, n, r, a, o, s, f) {
  i.quad(e.at(n, r), e.at(a, o), t.at(a, o), t.at(n, r), s, undefined, f);
}

export function guardRail(i, e, t, n, r) {
  const a = 6.1 * t;
  r
    ? (strip(n, i, e, a, -0.1, a, 0.46, 11775915),
      strip(n, i, e, a, 0.46, a + 0.52 * t, 0.46, 15656157),
      strip(n, i, e, a, 0.77, a, 0.85, 11384518),
      strip(n, i, e, a, 1.15, a, 1.3, 12798512),
      strip(n, i, e, a, 1.3, a + 0.17 * t, 1.3, 16747341),
      strip(n, i, e, 6.88 * t, 0, 6.88 * t, -1.76, 8885928),
      strip(n, i, e, a, 0, 6.88 * t, 0, 13552068))
    : (strip(n, i, e, a, 0.41, a - 0.07 * t, 0.51, 9934235),
      strip(n, i, e, a - 0.07 * t, 0.51, a + 0.023 * t, 0.62, 14145497),
      strip(n, i, e, a + 0.023 * t, 0.62, a - 0.06 * t, 0.72, 12369098),
      strip(n, i, e, a - 0.06 * t, 0.72, a + 0.12 * t, 0.76, 15131606),
      strip(n, i, e, a + 0.12 * t, 0, a + 0.12 * t, -1.2, 6381158));
}

export function arch(i, e = 7.8, t = 6.7) {
  return [Math.cos(Math.PI * i) * e, 2.5 + Math.sin(Math.PI * i) * t];
}

export function tunnelPortal(i, e, t, n, r) {
  const a = section(i.distance + (i.distance === TUNNEL_AT ? -1.35 : 1.35)),
    o = (s, f) => a.at(...arch(s, 7.8 + f, 6.7 + f));
  if (i.distance === TUNNEL_AT) {
    const s = (f, c) => a.at(f, c, -0.06);
    n.quad(s(-2, 9.32), s(2, 9.32), s(2, 10.56), s(-2, 10.56), WHITE, r);
  }
  for (let s = 0; s < 20; s++) {
    const f = s / 20,
      c = (s + 1) / 20;
    (e.quad(o(f, 0), o(c, 0), o(c, 1.7), o(f, 1.7), 11052712),
      e.quad(o(f, 1.7), o(c, 1.7), i.at(...arch(c, 9.5, 8.4)), i.at(...arch(f, 9.5, 8.4)), 7697527),
      e.quad(o(f, 0), o(c, 0), i.at(...arch(c)), i.at(...arch(f)), 5461606),
      t.quad(o(f, 0), o(c, 0), o(c, -0.14), o(f, -0.14), 16761974));
  }
  for (const s of SIDES) {
    e.beam(a.at(8.65 * s, -1.5), a.at(8.65 * s, 2.5), 1.7, 2, 11052712, a.right);
    for (let f = 0; f < 5; f++) {
      const c = (6.46 + f * 0.265) * s;
      t.beam(a.at(c, 0.1), a.at(c + 0.21 * s, 1.2), 0.28, 0.28, f % 2 ? 1973284 : 16758318);
    }
  }
}

export function tunnelLining(i, e, t) {
  const n = (s) => 0.92 + 0.24 * Math.cos(((s - TUNNEL_AT - 3) * Math.PI) / 6),
    r = n(i.distance),
    a = n(e.distance);
  function o(s, f, c, u, l) {
    strip(t, i, e, s, f, c, u, new Color(l).multiplyScalar(r), new Color(l).multiplyScalar(a));
  }
  for (let s = 0; s < 16; s++) {
    const [f, c] = arch(s / 16),
      [u, l] = arch((s + 1) / 16),
      h = Math.min(s, 15 - s),
      p = [10791340, 8882833, 4539473, 5328466, 4276555, 2434097, 3025717, 3355196][h];
    o(f, c, u, l, p);
  }
  for (const s of SIDES) {
    const f = 7.8 * s;
    if (
      (strip(t, i, e, 6.15 * s, -0.05, 6.15 * s, 0.42, 5790308),
      strip(t, i, e, 6.15 * s, 0.42, f, 0.42, 8750739),
      o(f, 0.42, f, 1.2, 5462630),
      o(f, 1.2, f, 1.58, 2515583),
      strip(t, i, e, f, 1.58, f, 1.66, 10278890),
      o(f, 1.66, f, 2.5, 11907756),
      (i.distance - TUNNEL_AT) % 6 === 0)
    ) {
      const c = f - 0.018 * s;
      t.quad(i.at(c, 0.42), i.at(c, 2.5), i.at(c, 2.5, 0.05), i.at(c, 0.42, 0.05), 6842484);
    }
    if ((i.distance - TUNNEL_AT) % 60 === 30) {
      const c = (u, l) => i.at((7.8 - l) * s, u);
      (t.beam(c(0.47, 0.14), c(1.75, 0.14), 0.27, 0.8, 11223097, i.forward),
        t.beam(c(1.56, 0.15), c(1.7, 0.15), 0.3, 0.74, 16747106, i.forward),
        t.beam(c(2.22, 0.71), c(2.61, 0.71), 1.42, 0.08, 561012, i.forward),
        t.beam(c(2.39, 0.89), c(2.45, 0.89), 0.59, 0.1, 15400942, i.forward));
      for (const u of SIDES) t.beam(c(2.42, 0.33), c(2.42 + 0.12 * u, 0.58), 0.11, 0.06, 15400942);
    }
    (strip(t, i, e, 6 * s, 7, 5.42 * s, 7.24, 2696496),
      (i.distance - TUNNEL_AT) % 12 < 6 &&
        (strip(t, i, e, 5.96 * s, 6.97, 5.48 * s, 7.15, 16761464),
        strip(t, i, e, 5.89 * s, 6.95, 5.55 * s, 7.08, 16775899),
        strip(t, i, e, 6.14 * s, 0.33, 6.14 * s, 0.38, 16759625)));
  }
}

export function cityVerge(i, e, t, n, r) {
  const a = i.distance,
    o = CROSSINGS.find((f) => Math.abs(a - f) <= 14),
    s = o !== undefined && a >= o - 6 && a < o + 6;
  for (const f of SIDES) {
    if (s) {
      if ((strip(t, i, e, f * 6.2, 0, f * 43, 0, 5593448), a === o)) {
        const c = (u, l) => i.at(f * u, 0.015, l);
        t.quad(c(6.26, 0), c(40, 0), c(40, 0.14), c(6.26, 0.14), 16766042);
      }
      (a === o - 6 || a === o + 4) && strip(t, i, e, f * 6.3, 0.007, f * 40, 0.007, 7829630);
    } else if (
      (strip(t, i, e, f * 6.2, -0.12, f * 6.2, 0.115, 8358289),
      strip(t, i, e, f * 6.2, 0.115, f * 6.4, 0.115, 13158852),
      strip(t, i, e, f * 6.4, 0.11, f * 8.8, 0.11, a % 4 ? 11250342 : 11711150),
      strip(t, i, e, f * 8.8, 0.112, f * 9.1, 0.112, 14200651),
      strip(t, i, e, f * 9.1, 0.11, f * 10.39, 0.11, a % 4 ? 10000536 : 10658466),
      strip(t, i, e, f * 10.39, 0.11, f * 10.39, -0.15, 6777710),
      a % 20 === 4)
    ) {
      const c = (u, l) => i.at(u * f, 0.016, l);
      t.quad(c(5.98, 0), c(6.19, 0), c(6.19, 0.68), c(5.98, 0.68), 2106155);
    }
    if (o !== undefined && (a === o + 8 || a === o - 12))
      for (let c = 0; c < 2; c++) {
        const u = f * (6.58 + c * 1.83);
        (t.beam(i.at(u, 0.1), i.at(u, 0.85), 0.14, 0.14, 3556176),
          n.beam(i.at(u, 0.65), i.at(u, 0.74), 0.16, 0.16, 16761395));
      }
  }
  if (o !== undefined) {
    if ([6, 8, -10, -8].includes(a - o))
      for (let f = -6; f <= 6; f++) {
        const c = f * 0.9;
        strip(t, i, e, c - 0.23, 0.025, c + 0.23, 0.025, 14737110);
      }
    if (a === o - 12) {
      const f = (c, u) => i.at(c, 0.025, u);
      t.quad(f(0.25, 0.5), f(5.95, 0.5), f(5.95, 0.88), f(0.25, 0.88), 16052702);
    }
    if (a === o + 6) {
      (t.beam(i.at(6.68, 0), i.at(6.68, 7.3), 0.21, 0.21, 8685451),
        t.beam(i.at(6.68, 6.68), i.at(0.6, 6.68), 0.17, 0.17, 9475743),
        t.beam(i.at(6.68, 5.51), i.at(5.26, 6.68), 0.16, 0.16, 8423307));
      for (const c of [1.55, 4.47]) {
        (t.beam(i.at(c - 0.7, 6.23), i.at(c + 0.7, 6.23), 0.32, 0.52, 1383203),
          t.beam(i.at(c - 0.76, 6.5, -0.11), i.at(c + 0.76, 6.5, -0.11), 0.56, 0.06, 2370355));
        for (let u = -1; u <= 1; u++) {
          const l = (h) => i.at(c + u * 0.44 + Math.cos(h) * 0.173, 6.22 + Math.sin(h) * 0.173, -0.18);
          for (let h = 0; h < 6; h++)
            n.quad(
              l((h * Math.PI) / 6),
              l(((h + 1) * Math.PI) / 6),
              l((-(h + 1) * Math.PI) / 6),
              l((-h * Math.PI) / 6),
              u === 1 ? 3538861 : u === 0 ? 3749679 : 4072229,
            );
        }
      }
    }
  } else a % 40 === 16 && (streetLamp(i, 1, t, n, r), a % 80 === 16 && streetLamp(i, -1, t, n, r));
}

export function buildLoopRoad(i) {
  const e = GUIDE_SIGNS[courseKey],
    t = guideSheet(e),
    n = {
      vertexColors: true,
      side: DoubleSide,
    },
    r = new MeshPhongMaterial({
      ...n,
      map: asphaltTexture(),
      specular: 526344,
      shininess: 22,
    }),
    a = lampPoolMaterial(),
    o = new MeshLambertMaterial(n),
    s = new MeshBasicMaterial(n),
    f = new MeshBasicMaterial({
      ...n,
      map: t.map,
      alphaTest: 0.4,
    }),
    c = new Group();
  ((c.name = 'Chungju lakeside highway'), i.add(c));
  const u = [0, BRIDGE_AT, TUNNEL_AT, TUNNEL_END, LOOP];
  for (let l = 250; l < LOOP; l += 250) u.includes(l) || u.push(l);
  u.sort((l, h) => l - h);
  for (let l = 1; l < u.length; l++) {
    const h = u[l - 1],
      p = u[l],
      v = (courseKey === 'river' || courseKey === 'lake') && h >= BRIDGE_AT && h < TUNNEL_AT,
      g = (courseKey === 'spa' || courseKey === 'lake') && h >= TUNNEL_AT && h < TUNNEL_END,
      d = new MeshKit(),
      m = new MeshKit(),
      w = new MeshKit(),
      P = new MeshKit(),
      b = new MeshKit(),
      x = (T) => T >= h && T < p;
    let y = section(h);
    for (let T = h; T < p; T += 2) {
      const H = section(T + 2),
        z = 0.99 + Math.sin(T * 0.19) * 0.016,
        N = (j) =>
          g
            ? new Color(14212590).multiplyScalar(1 + 0.15 * Math.cos(((j - TUNNEL_AT - 3) * Math.PI) / 6))
            : new Color().setScalar(z);
      if (
        (d.quad(
          y.at(-LOOP_HALF, 0),
          y.at(LOOP_HALF, 0),
          H.at(LOOP_HALF, 0),
          H.at(-LOOP_HALF, 0),
          N(T),
          loopRoadUv(T),
          N(T + 2),
        ),
        T % 12 === 6 && roadStud(y, w),
        courseKey === 'west')
      )
        cityVerge(y, H, m, w, P);
      else if (g) tunnelLining(y, H, w);
      else {
        for (const j of SIDES) {
          if ((guardRail(y, H, j, m, v), T % 4 === 0)) {
            const O = 6.22 * j;
            m.beam(y.at(O, v ? 0.4 : -0.25), y.at(O, v ? 1.27 : 0.7), 0.14, 0.15, 8948370, y.forward);
          }
          if (T % 12 === 0) {
            const O = 6.065 * j,
              Z = v ? 0.84 : 0.71;
            w.quad(
              y.at(O - 0.072, Z),
              y.at(O + 0.072, Z),
              y.at(O + 0.072, Z + 0.14),
              y.at(O - 0.072, Z + 0.14),
              j < 0 ? 16759616 : 16775401,
            );
          }
        }
        if (v) {
          if (
            (T % 64 === 0 && m.beam(y.at(0, -22), y.at(0, -1.2), 7.5, 2.2, 11249573, y.forward), T % 40 === 0)
          )
            for (const j of SIDES) streetLamp(y, j, m, w, P);
        } else {
          if (
            (T % 40 === 0 && ((T >= 800 && T <= 1640) || (T >= 4760 && T <= 5440)) && powerPole(y, m),
            T % 20 === 0)
          ) {
            const j = roadFrame(T + 18).forward.dot(roadFrame(T - 18).right);
            Math.abs(j) > 0.114 && smallSign(y, -Math.sign(j), 0.82, 1.35, t.chevrons[j > 0 ? 1 : 0], m, b);
          }
          (T === 20 || (T > 24 && T % 48 === 24 && (T < 720 || T > 5480 || T % 96 === 24))) &&
            streetLamp(y, 1, m, w, P);
        }
      }
      y = H;
    }
    for (const T of [15, 748, 1812, 2860, 3510, 4340, 5130])
      x(T) && smallSign(section(T), 1, 1.08, 1.08, t.limit, m, b);
    for (const T of [163, 1102, 1410, 2106, 2498, 4624, 5450])
      courseKey !== 'west' && x(T) && smallSign(section(T), 1, 1.36, 1.36, t.bends, m, b);
    for (const T of [106, 1150, 4568])
      courseKey !== 'west' &&
        x(T) &&
        smallSign(section(T), T === 1150 ? -1 : 1, 2.96, 1.34, t.attraction, m, b);
    e.forEach(([T], H) => {
      x(T) && guideBoard(section(T), m, b, t.boards[H]);
    });
    for (const T of [3090, 3420]) courseKey === 'lake' && x(T) && bridgePylon(m, w, T);
    for (const T of [TUNNEL_AT, TUNNEL_END])
      (courseKey === 'lake' || courseKey === 'spa') &&
        x(T) &&
        tunnelPortal(section(T), m, w, b, t.portalName);
    const X = new LOD();
    ((X.name = 'Road ' + h + '–' + p), X.position.copy(roadFrame((h + p) / 2).position));
    const k = new Group(),
      S = d.mesh(r, X.position);
    if (((S.receiveShadow = true), k.add(S), m.points.length)) {
      const T = m.mesh(o, X.position);
      ((T.castShadow = true), k.add(T));
    }
    if ((w.points.length && k.add(w.mesh(s, X.position)), P.points.length)) {
      const T = P.mesh(a, X.position);
      ((T.renderOrder = -1), k.add(T));
    }
    (b.points.length && k.add(b.mesh(f, X.position)),
      X.addLevel(k, 0),
      X.addLevel(new Group(), v ? 1700 : 990, 0.05),
      c.add(X));
  }
  return {
    asphalt: r,
    lampPools: a,
  };
}
