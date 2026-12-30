import {
  DoubleSide,
  Group,
  LOD,
  MathUtils,
  MeshBasicMaterial,
  MeshLambertMaterial,
  MeshPhongMaterial,
  Object3D,
} from 'three';
import { innerLane, isUrbanStyle, roadFrame } from '../game/route.js';
import { SIDES } from '../lib/consts.js';
import { MeshKit, asphaltTexture, lampPoolMaterial, section } from './mesh-kit.js';
import { SignSheet } from './road-signs.js';

export const STEEL = 9674402;

export const CONCRETE = 11184289;

export const DARK_STEEL = 5858158;

export const LINE_WHITE = 15658730;

export const LINE_YELLOW = 16300332;

export const isCovered = (i) => i.span?.[2] === 'tunnel' || i.span?.[2] === 'pass';

export const isBridge = (i) => i.span && !isCovered(i);

export const hasBarrier = (i) => i.style === 'arterial' && i.median > 0.52;

export const hasSidewalk = (i) => isUrbanStyle(i.style) && !i.span;

export const PAINT_LIFT = 0.019;

export const lift = (i, e, t = PAINT_LIFT) => i.at(e, t);

export const mid = (i, e) => (i + e) / 2;

export class RoadBuilder {
  tarmac = new MeshKit();
  work = new MeshKit();
  deck = new MeshKit();
  lights = new MeshKit();
  pools = new MeshKit();
  panels = new MeshKit();
  paint = new MeshKit();
  white = new MeshKit();
  map;
  text;
  constructor(e, t) {
    ((this.map = e), (this.text = t));
  }
  board(e, t, n, r, a, o, s = 0) {
    this.panels.quad(
      e.at(t - r / 2, n, s),
      e.at(t + r / 2, n, s),
      e.at(t + r / 2, n + a, s),
      e.at(t - r / 2, n + a, s),
      16777215,
      o,
    );
  }
  stencil(e, t, n, r, a) {
    for (let o = 0; o < r; o += 2) {
      const s = Math.min(r, o + 2),
        f = section(e + o),
        c = section(e + s);
      this.paint.quad(
        lift(f, t - n / 2, 0.027),
        lift(f, t + n / 2, 0.027),
        lift(c, t + n / 2, 0.027),
        lift(c, t - n / 2, 0.027),
        16777215,
        [a[0], MathUtils.lerp(a[1], a[3], o / r), a[2], MathUtils.lerp(a[1], a[3], s / r)],
      );
    }
  }
  stripes(e, t, n, r, a, o) {
    this.white.quad(lift(e, n - a / 2), lift(e, n + a / 2), lift(t, r + a / 2), lift(t, r - a / 2), o);
  }
  ramp(e, t, n, r) {
    const a = section(e.distance, true),
      o = section(t.distance, true),
      s = a.at(0, 0).distanceTo(e.at(0, 0));
    for (const f of SIDES) {
      const c = f === 1 ? e : a,
        u = f === 1 ? t : o,
        l = (p, v) => c.at(f * p, v),
        h = (p, v) => u.at(f * p, v);
      if (
        (this.tarmac.quad(l(0, 0), l(n.half, 0), h(r.half, 0), h(0, 0), 16777215, [
          0,
          c.distance / 12,
          n.half / 12,
          u.distance / 12,
        ]),
        this.stripes(c, u, f * (n.half - n.shoulder), f * (r.half - r.shoulder), 0.145, LINE_WHITE),
        this.stripes(c, u, f * Math.max(0.21, n.median), f * Math.max(0.21, r.median), 0.14, LINE_YELLOW),
        c.distance % 12 < 5 &&
          n.half > 5.04 &&
          r.half > 5.04 &&
          this.stripes(c, u, f * (n.median + n.lane), f * (r.median + r.lane), 0.15, LINE_WHITE),
        this.deck.quad(l(0, -0.01), l(0, -3), h(0, -3), h(0, -0.01), 7567729),
        s > 0.48 || hasBarrier(n))
      ) {
        const p = n.median > 0.35 ? 0.21 : 0.075;
        (this.deck.quad(l(p, 0.025), l(p, 0.81), h(p, 0.81), h(p, 0.025), CONCRETE),
          this.deck.quad(l(p, 0.81), l(p - 0.29, 0.81), h(p - 0.29, 0.81), h(p, 0.81), 13553092),
          this.deck.quad(
            l(p - 0.29, 0.81),
            l(p - 0.29, -0.13),
            h(p - 0.29, -0.13),
            h(p - 0.29, 0.81),
            8620171,
          ));
      }
      (this.verge(c, u, n, r, f, false), f > 0 && e.distance % 62 === 0 && this.lamp(e, f, n));
    }
  }
  pave(e, t, n, r, a) {
    const o = e.distance,
      s = t.distance,
      f = n.style === 'school' && o % 145 < 35 ? 15972017 : isCovered(n) ? 11910081 : 16777215,
      c = n.half,
      u = r.half,
      l = Math.max(1, Math.round(mid(c, u) / 6));
    if ((this.tarmac.quad(e.at(-c, 0), e.at(c, 0), t.at(u, 0), t.at(-u, 0), f, [0, o / 12, l, s / 12]), !a)) {
      n.median < 0.13 && !isBridge(n) && this.stripes(e, t, 0, 0, 0.16, LINE_YELLOW);
      for (const h of SIDES) {
        (n.median >= 0.13 || isBridge(n)) &&
          this.stripes(e, t, h * Math.max(0.16, n.median), h * Math.max(0.16, r.median), 0.145, LINE_YELLOW);
        const p = n.median,
          v = r.median;
        if (o % 12 < 5 || isCovered(n))
          for (let g = 1; g < 4; g++) {
            const d = p + n.lane * g,
              m = v + r.lane * g;
            d + 0.82 < c - n.shoulder &&
              m + 0.82 < u - r.shoulder &&
              this.stripes(e, t, h * d, h * m, 0.144, LINE_WHITE);
          }
        this.stripes(e, t, h * (c - n.shoulder + 0.06), h * (u - r.shoulder + 0.06), 0.145, LINE_WHITE);
      }
    }
    if (hasBarrier(n)) {
      for (const h of SIDES)
        (this.deck.quad(
          e.at(h * 0.53, 0),
          t.at(h * 0.53, 0),
          t.at(h * 0.19, 0.87),
          e.at(h * 0.19, 0.87),
          CONCRETE,
        ),
          o % 16 === 0 &&
            this.lights.quad(
              e.at(h * 0.3, 0.64),
              e.at(h * 0.32, 0.64, 0.5),
              e.at(h * 0.32, 0.79, 0.5),
              e.at(h * 0.3, 0.79),
              LINE_YELLOW,
            ));
      this.deck.quad(e.at(-0.19, 0.87), e.at(0.19, 0.87), t.at(0.19, 0.87), t.at(-0.19, 0.87), 12895424);
    }
  }
  verge(e, t, n, r, a, o) {
    const s = e.distance,
      f = (d, m) => e.at(a * (n.half + d), m),
      c = (d, m) => t.at(a * (r.half + d), m),
      u = (d, m, w, P, b, x = this.deck) => x.quad(f(d, m), f(w, P), c(w, P), c(d, m), b),
      l = hasSidewalk(n),
      h = isBridge(n);
    if (!h) {
      if ((u(-0.08, -0.016, 0.15, -1.85, 6120036), o)) return;
      if (l) {
        const d = n.style === 'business' ? 2.6 : n.style === 'spring' ? 2.3 : 3.65;
        if (
          (u(0, -0.1, 0.04, 0.155, 7961727),
          u(0.04, 0.155, 0.25, 0.155, 12238261),
          u(0.25, 0.145, d, 0.145, s % 8 ? 9604747 : 10131091),
          u(0.65, 0.151, 0.97, 0.151, n.style === 'school' ? 15248705 : 13215835, this.work),
          d > 3 && u(d - 0.86, 0.155, d - 0.07, 0.155, n.style === 'park' ? 9926249 : 8939612),
          u(d, 0.15, d, -2, 7696226),
          s % 12 === 0)
        ) {
          const m = a * (n.half - 0.12);
          this.work.quad(
            e.at(m - 0.08 * a, 0.016),
            e.at(m + 0.08 * a, 0.016),
            e.at(m + 0.08 * a, 0.016, 0.62),
            e.at(m - 0.08 * a, 0.016, 0.62),
            3158581,
          );
        }
        if (n.style !== 'school') return;
      } else if (
        (u(-0.015, -0.012, 1.4, -0.14, 7499618),
        u(1.4, -0.14, 2.4, -1.75, 6907727),
        ['village', 'valley'].includes(n.style) && s % 420 > 207)
      )
        return;
    }
    const p = l ? 0.42 : h ? 0.26 : 0.32,
      v = l ? 0.93 : h ? 0.86 : 0.72,
      g = l ? 3960425 : h ? 6981525 : 10200484;
    if (
      (u(p - 0.08, v - 0.24, p - 0.08, v, g, this.work),
      u(p - 0.08, v, p + 0.085, v, 12961724, this.work),
      (h || l) &&
        (u(p - 0.07, v - 0.49, p - 0.07, v - 0.44, g, this.work),
        u(p - 0.07, v + 0.17, p - 0.07, v + 0.24, l ? LINE_YELLOW : 9216424, this.work)),
      s % 4 === 0)
    ) {
      const d = v + 0.24 * +!!(h || l),
        m = a * (n.half + p);
      (this.work.quad(
        e.at(m - 0.065, -0.26),
        e.at(m + 0.065, -0.26),
        e.at(m + 0.065, d),
        e.at(m - 0.065, d),
        DARK_STEEL,
      ),
        this.work.quad(
          e.at(m, -0.24, -0.085),
          e.at(m, -0.24, 0.085),
          e.at(m, d, 0.085),
          e.at(m, d, -0.085),
          STEEL,
        ),
        s % 12 === 0 &&
          this.lights.quad(
            e.at(m - 0.09, v - 0.16, -0.1),
            e.at(m + 0.09, v - 0.16, -0.1),
            e.at(m + 0.09, v, -0.1),
            e.at(m - 0.09, v, -0.1),
            a < 0 ? 16297026 : LINE_WHITE,
          ));
    }
  }
  bridge(e, t, n, r) {
    const [a, o, s] = n.span,
      f = e.distance,
      c = n.half + 0.86,
      u = r.half + 0.86;
    this.deck.quad(e.at(-c, -1.23), e.at(c, -1.23), t.at(u, -1.23), t.at(-u, -1.23), 7960181);
    for (const l of SIDES)
      if (
        (this.deck.quad(
          e.at(l * n.half, -0.012),
          e.at(l * c, 0.06),
          t.at(l * u, 0.06),
          t.at(l * r.half, -0.012),
          CONCRETE,
        ),
        this.deck.quad(e.at(l * c, 0.06), e.at(l * c, -1.23), t.at(l * u, -1.23), t.at(l * u, 0.06), 8032925),
        s === 'dam' &&
          (this.deck.quad(
            e.at(l * c, -1),
            e.at(l * (c + 3), -22),
            t.at(l * (u + 3), -22),
            t.at(l * u, -1),
            f % 24 < 15 ? 8620162 : 4677478,
          ),
          f % 24 === 0 &&
            l === 1 &&
            (this.deck.beam(e.at(c + 1, -14), e.at(c + 1, 2.4), 3.5, 2.5, CONCRETE, e.forward),
            this.deck.beam(e.at(c + 1, 2.4), e.at(c + 1, 3.2), 3.8, 3.4, 5140861, e.forward))),
        s === 'arch')
      ) {
        const h = mid(a, o) - 114,
          p = (d) => 41 * (1 - ((d - h - 114) / 114) ** 2),
          v = p(e.distance),
          g = p(t.distance);
        if (v > -0.2 && g > -0.4) {
          const d = l * (c + 0.53);
          (this.deck.beam(e.at(d, v), t.at(d, g), 1.92, 2.28, 3244965),
            f % 8 === 0 &&
              (this.deck.beam(e.at(d, -0.55), e.at(d, v), 0.19, 0.19, 14343902),
              v > 13 && l === 1 && this.deck.beam(e.at(d, v), e.at(-d, v), 1.4, 1.7, 4624302),
              v > 20 &&
                l === 1 &&
                this.deck.beam(e.at(d, v), section(f + 8).at(-d, p(f + 8)), 0.58, 0.58, 4624302)));
        }
      }
    f % 44 === 0 &&
      s !== 'dam' &&
      (!['arch'].includes(s) || Math.abs(f - mid(a, o)) > 106) &&
      (this.deck.beam(e.at(0, -36), e.at(0, -2), 2.4, Math.max(2, c * 0.64), 10001044, e.forward),
      this.deck.beam(e.at(-c * 0.92, -1.8), e.at(c * 0.92, -1.8), 3.48, 1.6, CONCRETE));
  }
  tunnel(e, t, n) {
    const r = n.span[2] === 'pass',
      a = n.span[1],
      o = n.half + 0.9,
      s = e.distance;
    for (const f of SIDES) {
      const c = (h, p) =>
          h.at(f * o * (0.5 + 0.5 * Math.cos(p * Math.PI)), r ? 5.7 : 4.04 + 2.8 * Math.sin(p * Math.PI)),
        u = r ? 1 : 12;
      for (let h = 0; h < u; h++)
        this.deck.quad(
          c(e, h / u),
          c(e, (h + 1) / u),
          c(t, (h + 1) / u),
          c(t, h / u),
          r ? 7895672 : h === 1 || h === u - 2 ? 6646639 : 4342856,
        );
      const l = f * o;
      for (const h of [l, f * 0.25]) {
        this.deck.quad(
          e.at(h, -0.45),
          e.at(h, r ? 5.8 : 4.2),
          t.at(h, r ? 5.8 : 4.2),
          t.at(h, -0.45),
          s % 8 ? 12369595 : 11909302,
        );
        for (const p of [1, 1.25]) {
          const v = h === l ? h - f * 0.026 : h + f * 0.026;
          this.work.quad(
            e.at(v, p),
            e.at(v, p + 0.17),
            t.at(v, p + 0.17),
            t.at(v, p),
            p === 1 ? 3180940 : 2581116,
          );
        }
      }
      if (
        (this.deck.quad(e.at(l, 0), e.at(f * (o - 1), 0.24), t.at(f * (o - 1), 0.24), t.at(l, 0), 8157554),
        s % 8 === 0 && s < a - 2)
      ) {
        for (const h of [0.21, 0.79]) {
          const p = r ? 5.58 : 5.98,
            v = f * o * h;
          this.lights.beam(e.at(v, p), e.at(v, p, 2.65), 0.27, 0.13, 16772816);
        }
        this.glow(s, f * o * 0.5, 10, 8);
      }
    }
  }
  portal(e, t) {
    const [n, r, a, o] = e,
      s = section(t ? n : r),
      f = this.map.at(s.distance).half + 1,
      c = a === 'pass',
      u = c ? 5.69 : 6.81,
      l = t ? -1 : 1;
    for (const h of SIDES) {
      const p = f * h;
      if (
        (this.deck.beam(s.at(p + h * 1.1, -3), s.at(p + h * 1.1, u + 1), 2.6, 2.45, CONCRETE, s.forward), !c)
      ) {
        const m = (w, P) => s.at(p * (0.5 + 0.5 * Math.cos(Math.PI * w)), P, l * 0.78);
        for (let w = 0; w < 16; w++) {
          const P = w / 16,
            b = (w + 1) / 16;
          this.deck.quad(
            m(P, 4.02 + 2.79 * Math.sin(P * Math.PI)),
            m(b, 4.02 + 2.79 * Math.sin(b * Math.PI)),
            m(b, u + 0.15),
            m(P, u + 0.15),
            9475211,
          );
        }
        this.deck.beam(s.at(p + h * 1.5, 0.8), s.at(p + h * 8, 4.2, -l * 4), 4.6, 9, 8816766);
      }
      const v = u - 0.54,
        g = h > 0;
      this.deck.beam(
        s.at(p * 0.5 - 0.65, v, l * 1.07),
        s.at(p * 0.5 + 0.65, v, l * 1.07),
        0.4,
        0.56,
        1515818,
      );
      const d = (m, w) => s.at(p * 0.5 + m, v + w, l * 1.35);
      for (const m of SIDES)
        this.lights.beam(d(m * 0.2, 0.16), d(g ? 0 : -m * 0.2, -0.18), 0.06, 0.09, g ? 6619012 : 16728388);
    }
    (this.deck.beam(s.at(-f - 2.5, u + 0.95), s.at(f + 2.5, u + 0.95), 2.3, 2.1, CONCRETE),
      this.deck.beam(s.at(0, -1), s.at(0, u), 0.5, 1.9, CONCRETE, s.forward),
      this.deck.beam(s.at(-f - 2.6, u + 2.1), s.at(f + 2.6, u + 2.1), 2.8, 0.33, 6651265),
      this.board(s, f / 2, u + 0.17, Math.min(6.1, f - 0.5), 1.56, this.text.sign(o, 'tunnel'), l * 1.19));
  }
  glow(e, t, n, r) {
    for (let a = -r; a < r; a += 4) {
      const o = section(e + a),
        s = section(e + a + 4);
      this.pools.quad(
        o.at(t - n / 2, 0.018),
        o.at(t + n / 2, 0.018),
        s.at(t + n / 2, 0.018),
        s.at(t - n / 2, 0.018),
        16777215,
        [0, 0.5 + a / (2 * r), 1, 0.5 + (a + 4) / (2 * r)],
      );
    }
  }
  lamp(e, t, n) {
    const r = t * (n.half + (isBridge(n) ? 0.58 : hasSidewalk(n) ? 0.49 : 0.86)),
      a = n.style === 'spring' ? 5.68 : 8.46,
      o = (s, f) => e.at(r - s * t, f);
    (this.work.beam(o(0, -1.5), o(0, a - 0.76), 0.155, 0.155, DARK_STEEL),
      this.work.beam(o(0, -0.28), o(0, 0.52), 0.32, 0.32, 4937565),
      this.work.beam(o(0, a - 0.76), o(0.62, a - 0.18), 0.14, 0.14, DARK_STEEL),
      this.work.beam(o(0.62, a - 0.18), o(2.86, a), 0.14, 0.145, DARK_STEEL),
      this.work.beam(o(2.09, a), o(3.34, a), 0.46, 0.14, 3686215),
      this.lights.beam(o(2.14, a - 0.095), o(3.29, a - 0.095), 0.38, 0.075, 16772301),
      this.glow(e.distance, r - 3.51 * t, 13, 12));
  }
  pole(e, t, n) {
    const r = e.distance,
      a = (f, c, u) => {
        const l = this.map.at(f.distance).half;
        return f.at(t * (l + 2.4) + c, u);
      };
    if (
      (this.work.beam(a(e, 0, -2.4), a(e, 0, 10.8), 0.29, 0.29, 11644323),
      this.work.beam(a(e, -1.49, 10.3), a(e, 1.49, 10.3), 0.16, 0.13, DARK_STEEL),
      this.work.beam(a(e, 0.18, 6.8), a(e, 0.18, 8), 0.55, 0.64, STEEL),
      this.map.at(r + 48).span || this.map.at(r + 48).style !== n.style)
    )
      return;
    const o = section(r + 48),
      s = [
        [-1.25, 10.5],
        [1.25, 10.5],
        [0, 8.56],
      ];
    for (const [f, c] of s) {
      const u = a(e, f, c),
        l = a(o, f, c);
      this.work.beam(a(e, f, 10.3), a(e, f, 10.68), 0.125, 0.125, 3752514);
      const h = (p) =>
        u
          .clone()
          .lerp(l, p)
          .addScaledVector(Object3D.DEFAULT_UP, -2.25 * p * (1 - p));
      for (let p = 0; p < 4; p++) {
        const v = h(p / 4),
          g = h((p + 1) / 4);
        this.work.quad(
          v,
          g,
          g.clone().addScaledVector(Object3D.DEFAULT_UP, 0.034),
          v.clone().addScaledVector(Object3D.DEFAULT_UP, 0.034),
          2566965,
        );
      }
    }
  }
  shelter(e, t, n) {
    const r = section(e),
      a = t * (this.map.at(e).half + 1.69),
      o = (s, f, c) => r.at(a + s * t, f, c);
    for (const s of SIDES)
      (this.work.beam(o(0.75, 0.07, s * 2.2), o(0.75, 2.78, s * 2.2), 0.12, 0.12, DARK_STEEL),
        this.work.beam(o(-0.64, 0.07, s * 2.2), o(-0.64, 2.78, s * 2.2), 0.12, 0.12, DARK_STEEL));
    (this.work.beam(o(0, 2.84, -2.45), o(0, 2.84, 2.45), 2.1, 0.23, 2185325),
      this.work.beam(o(0.39, 0.68, -1.88), o(0.39, 0.68, 1.88), 0.51, 0.23, 11236431),
      this.work.quad(
        o(0.75, 0.22, -2.21),
        o(0.75, 0.22, 2.21),
        o(0.75, 2.73, 2.21),
        o(0.75, 2.73, -2.21),
        7705240,
      ),
      this.board(r, a, 2.12, 1.98, 0.61, this.text.sign(n, 'bus'), -2.27),
      this.work.beam(o(-0.48, -0.24, -3.02), o(-0.48, 3.2, -3.02), 0.1, 0.1, DARK_STEEL),
      this.work.beam(o(-0.48, 2.52, -3.02), o(-0.48, 3.27, -3.02), 0.12, 0.53, 1212063, r.forward));
  }
  direction(e, t, n, r = false) {
    const a = this.map.at(e),
      o = section(e);
    if (isCovered(a)) return;
    const s = a.half + (isBridge(a) ? 0.63 : 0.9),
      f = roadFrame(e + 56).forward.dot(o.right),
      c = Math.abs(f) > 0.69 ? Math.sign(f) : 0,
      u = a.lanes === 1 ? 4.54 : 5.86,
      l = a.lanes === 1 ? 5.06 : 5.53,
      h = u * 0.308,
      p = a.lanes === 1 ? 2.14 : a.half * 0.55;
    (this.work.beam(o.at(s, -1.6), o.at(s, l + h + 0.12), 0.24, 0.24, STEEL),
      this.work.beam(o.at(s, l + h * 0.94), o.at(p - u * 0.47, l + h * 0.94), 0.16, 0.16, DARK_STEEL),
      this.work.beam(o.at(s, l + 0.15), o.at(p - u * 0.47, l + 0.15), 0.16, 0.16, DARK_STEEL),
      this.work.beam(o.at(s, l - 0.88), o.at(s - 1.68, l + 0.15), 0.16, 0.16, DARK_STEEL),
      this.work.beam(o.at(p - u / 2, l + h / 2), o.at(p + u / 2, l + h / 2), 0.23, h, 5594973),
      this.board(o, p, l, u, h, this.text.sign(t, n ? 'place' : r ? 'street' : 'route', c), -0.15));
  }
  limit(e) {
    const t = this.map.at(e);
    if (t.span) return;
    const n = section(e),
      r = t.half + 0.67;
    (this.work.beam(n.at(r, -1.5), n.at(r, 2.76), 0.106, 0.106, STEEL),
      this.board(n, r, 2.17, 1.19, 1.19, this.text.speed(t.speed), -0.13));
  }
  curve(e, t, n) {
    const r = t * (n.half + 0.73);
    (this.work.beam(e.at(r, -1.35), e.at(r, 1.59), 0.082, 0.082, STEEL),
      this.board(e, r, 1, 0.72, 1.21, this.text.chevron(t < 0), -0.07));
  }
  intersection([e, t, n, r, , a], o) {
    const s = section(e),
      f = this.map.at(e);
    if (f.span) return;
    const c = f.half,
      u = Math.min(75, a),
      l = (x, y, X) => s.at(x * t, X, n * x + y),
      h = c - 1.4,
      p = r / 2,
      v = l(h, -p, -0.061).y,
      g = (x, y) => l(u, x, y).setY(v + y - 0.09);
    this.tarmac.quad(l(h, -p, -0.061), l(h, p, -0.061), g(p, 0), g(-p, 0), 14475486, [0, 0, r / 11, u / 12]);
    for (const x of SIDES)
      (this.deck.quad(l(h, x * p, -0.07), l(h, x * p, -1.85), g(x * p, -3), g(x * p, 0), 7171690),
        r > 6 &&
          this.white.quad(
            l(c + 0.2, x * (p - 0.25), -0.025),
            l(c + 0.2, x * (p - 0.125), -0.025),
            g(x * (p - 0.125), 0.025),
            g(x * (p - 0.25), 0.025),
            LINE_WHITE,
          ));
    if (
      (r >= 6 &&
        this.white.quad(
          l(c + 2, 0.075, -0.022),
          l(c + 2, -0.075, -0.022),
          g(-0.075, 0.025),
          g(0.075, 0.025),
          LINE_YELLOW,
        ),
      !o)
    )
      return;
    const d = e - p - 7,
      m = section(d),
      w = section(d + 3.72),
      P = Math.min(this.map.at(d).half, this.map.at(d + 3.72).half) - 0.35;
    for (let x = -P; x < P - 0.41; x += 0.93)
      this.white.quad(m.at(x, 0.029), m.at(x + 0.49, 0.029), w.at(x + 0.49, 0.029), w.at(x, 0.029), 15264228);
    const b = section(d - 2);
    if (
      (this.white.quad(
        b.at(0.22, 0.024),
        b.at(P, 0.024),
        b.at(P, 0.024, 0.38),
        b.at(0.22, 0.024, 0.38),
        LINE_WHITE,
      ),
      r >= 6 || f.lanes > 1)
    ) {
      const x = section(e + p + 4),
        y = this.map.at(e + p + 4).half,
        X = y + 0.84,
        k = 5.94;
      (this.work.beam(x.at(X, -0.73), x.at(X, k + 0.1), 0.19, 0.19, DARK_STEEL),
        this.work.beam(x.at(X, k), x.at(0.58, k), 0.18, 0.16, STEEL));
      const S = y * 0.49;
      this.work.beam(x.at(S - 0.95, k - 0.53), x.at(S + 0.95, k - 0.53), 0.32, 0.53, 1382691);
      for (let T = 0; T < 4; T++) {
        const H = S - 0.69 + T * 0.46;
        this.lights.beam(
          x.at(H - 0.16, k - 0.54, -0.19),
          x.at(H + 0.16, k - 0.54, -0.19),
          0.093,
          0.28,
          T === 3 ? 4652966 : 2831160,
        );
      }
      for (const T of [-1, 1])
        this.work.beam(x.at(S + T * 0.62, k - 0.37), x.at(S + T * 0.62, k), 0.08, 0.08, 2435896);
    }
    for (let x = 0; x < f.lanes; x++) {
      const y = innerLane(f) + x * f.lane;
      y < P - 0.75 && this.stencil(d - 19, y, 1.2, 6, this.text.paint('arrow'));
    }
  }
}

export function buildRoad(i, e) {
  const t = new SignSheet(),
    n = {
      vertexColors: true,
      side: DoubleSide,
    },
    r = new MeshPhongMaterial({
      ...n,
      map: asphaltTexture(true),
      specular: 526344,
      shininess: 22,
    }),
    a = lampPoolMaterial(),
    o = new MeshLambertMaterial(n),
    s = new MeshLambertMaterial({
      ...n,
      polygonOffset: true,
      polygonOffsetFactor: -0.4,
      polygonOffsetUnits: -1,
    }),
    f = new MeshBasicMaterial(n),
    c = new MeshBasicMaterial({
      ...n,
      map: t.texture,
      alphaTest: 0.38,
    }),
    u = new MeshLambertMaterial({
      ...n,
      map: t.texture,
      alphaTest: 0.45,
      polygonOffset: true,
      polygonOffsetFactor: -0.5,
      polygonOffsetUnits: -2,
    }),
    { branches: l, spans: h, stops: p, sections: v, stopsigns: g } = e.data,
    d = (k, S) => {
      const T = Math.abs(k - S) % e.length;
      return Math.min(T, e.length - T);
    },
    m = l.filter(([k, , , , , S]) => S >= 21 && !e.at(k).span),
    w = [],
    P = new Set(),
    b = p.map(([k, S], T) => [e.index(k + (T === 0 ? 46 : -70)), S, T === 0 || T === 1]);
  for (const [k, S] of v)
    P.has(S) || b.some(([T]) => d(T, k) < 143) || (P.add(S), b.push([e.index(k - 33), S, false]));
  const x = new Set(h.flatMap(([k, S]) => [k, S]));
  for (let k = 0; k < e.length; k += 2) x.add(k);
  x.add(e.length);
  const y = [...x].sort((k, S) => k - S);
  let X = 0;
  for (let k = 0; k < e.length; k += 240) {
    const S = new RoadBuilder(e, t),
      T = Math.min(e.length, k + 240),
      H = (E) => E >= k && E < T,
      z = m.filter(([E]) => d(E, mid(k, T)) < 160),
      N = (E, q = 0) =>
        z.some(
          ([K, n1, Q, p1]) =>
            (!q || q === n1) && d(K + (q ? Q * e.at(K).half : 0), E) < p1 / 2 + (q ? 2.77 : 2.25),
        );
    let j = false;
    for (; X < y.length - 1 && y[X] < T;) {
      const E = y[X],
        q = y[++X],
        K = section(E),
        n1 = section(q),
        Q = e.at(E),
        p1 = e.at(q);
      if (e.counter.has(E) && e.counter.has(q)) {
        S.ramp(K, n1, Q, p1);
        continue;
      }
      if ((S.pave(K, n1, Q, p1, !Q.span && N(E)), isCovered(Q))) {
        S.tunnel(K, n1, Q);
        continue;
      }
      isBridge(Q) && ((j = true), S.bridge(K, n1, Q, p1));
      for (const g1 of SIDES) {
        const z1 = !Q.span && N(E, g1);
        if ((S.verge(K, n1, Q, p1, g1, z1), z1)) continue;
        const q1 = hasSidewalk(Q) ? 36 : Q.span ? 44 : Q.style === 'mountain' ? 144 : 88;
        if (
          (E % q1 === (g1 === 1 ? 12 : q1 / 2 + 12) &&
            (g1 === 1 || hasSidewalk(Q) || Q.span) &&
            S.lamp(K, g1, Q),
          !Q.span && !hasSidewalk(Q) && E % 20 === 0)
        ) {
          const a1 = roadFrame(E + 13).forward.dot(roadFrame(E - 14).right);
          Math.abs(a1) > 0.17 && g1 === -Math.sign(a1) && S.curve(K, g1, Q);
        }
        g1 === 1 &&
          !Q.span &&
          E % 48 === 0 &&
          ['village', 'spring', 'cherry', 'valley', 'business'].includes(Q.style) &&
          S.pole(K, g1, Q);
      }
      (E % 480 === 20 &&
        !N(E) &&
        !Q.span &&
        (S.limit(E), S.stencil(E - 10, innerLane(Q), 2, 5.9, t.paint(String(Q.speed)))),
        Q.style === 'school' && E % 166 === 68 && S.stencil(E, innerLane(Q), 2.38, 7.8, t.paint('school')),
        Q.style === 'mountain' && E % 488 === 172 && S.stencil(E, innerLane(Q), 2.28, 5, t.paint('slow')));
    }
    for (const [E, q, K] of b) H(E) && S.direction(E, q, K);
    for (const [E, q, K] of g) H(E) && !e.at(E).span && S.shelter(E, q, K);
    for (const E of z) {
      const [q, , , K] = E;
      if (!H(q) || e.counter.has(q)) continue;
      const n1 = e.at(q),
        Q = hasSidewalk(n1) && K >= 5.5 && !w.some((p1) => d(q, p1) < 62);
      (Q && w.push(q), S.intersection(E, Q));
    }
    for (const E of h)
      (E[2] === 'tunnel' || E[2] === 'pass') && (H(E[0]) && S.portal(E, true), H(E[1]) && S.portal(E, false));
    const O = roadFrame(mid(k, T)).position,
      Z = (E, q) => {
        const K = new LOD(),
          n1 = new Group();
        K.position.copy(O);
        for (const [Q, p1, g1] of q) {
          if (!Q.points.length) continue;
          const z1 = Q.mesh(p1, O);
          ((z1.receiveShadow = p1 === r || p1 === o || p1 === s),
            (z1.castShadow = !!g1),
            p1 === a && (z1.renderOrder = -1),
            n1.add(z1));
        }
        (K.addLevel(n1, 0), K.addLevel(new Group(), E, 0.06), i.add(K));
      };
    (Z(j ? 2240 : 1130, [
      [S.tarmac, r],
      [S.deck, o, true],
    ]),
      Z(724, [
        [S.work, o, true],
        [S.lights, f],
        [S.panels, c],
      ]),
      Z(438, [
        [S.white, s],
        [S.paint, u],
        [S.pools, a],
      ]));
  }
  return {
    asphalt: r,
    lampPools: a,
  };
}
