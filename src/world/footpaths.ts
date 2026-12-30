import { hash2 } from '../engine/noise';
import type { Moment } from '../engine/sky';
import { isUrbanStyle, type MapRoute } from '../game/route';

export type Outfit = 'rain' | 'cold' | 'summer' | 'jacket' | 'mist';
export function walkingWeather({ weather, season, time }: Moment) {
  const outfit: Outfit =
    weather === 'rain'
      ? 'rain'
      : weather === 'snow' || season === 'winter'
        ? 'cold'
        : weather === 'fog'
          ? 'mist'
          : season === 'summer'
            ? 'summer'
            : 'jacket';
  const pace = weather === 'rain' ? 1.17 : weather === 'snow' ? 0.74 : weather === 'fog' ? 0.86 : 1;
  const density = (time === 'night' ? 0.43 : 1) * (weather === 'rain' ? 0.67 : weather === 'snow' ? 0.58 : weather === 'fog' ? 0.62 : 1);
  return { outfit, pace, density };
}

export interface Walk {
  start: number;
  end: number;
  side: number;
  seed: number;
  speed: number;
  phase: number;
  chance: number;
  offset: number;
  size: number;
  variant: number;
}

/** Cut walks at real side streets, grade changes and bus shelters. No warp back to the previous lamp post. */
export function footpaths(route: MapRoute) {
  const paths: Walk[] = [];
  const { length, pack } = route;
  for (const side of [-1, 1]) {
    const open = new Uint8Array(length);
    for (let s = 0; s < length; s++) {
      const p = route.profiles[s];
      open[s] = isUrbanStyle(p.style) && !p.span && !route.counter.has(s) ? 1 : 0;
    }
    const close = (s: number, margin: number) => {
      for (let i = Math.floor(s - margin); i <= s + margin; i++) open[route.index(i)] = 0;
    };
    for (const [s, dir, skew, w, , size] of pack.route.branches) {
      if (dir === side && size >= 21) close(s + skew * route.at(s).half, w / 2 + 3);
    }
    for (const [s, dir] of pack.route.stopsigns) if (dir === side) close(s, 4.6);
    for (let i = 0; i < length;) {
      if (!open[i]) {
        i++;
        continue;
      }
      let end = i + 1;
      while (end < length && open[end]) end++;
      const segment = end - i - 3;
      if (segment > 10) {
        const style = route.at(i).style;
        const spacing = style === 'business' ? 53 : style === 'avenue' ? 37 : style === 'school' || style === 'spring' || style === 'city' ? 21 : 27;
        const parts = Math.max(1, Math.round(segment / spacing));
        for (let q = 0; q < parts; q++) {
          const lo = i + 1 + (segment * q) / parts,
            hi = i + 1 + (segment * (q + 1)) / parts;
          const seed = Math.round(lo * 4) + (side > 0 ? 87221 : 0),
            alt = hash2(seed, 7);
          const speed = 0.89 + hash2(seed, 2) * 0.53;
          const path: Walk = {
            start: lo + 0.5,
            end: hi - 0.5,
            side,
            seed,
            speed,
            phase: hash2(seed, 5),
            chance: hash2(seed, 3),
            offset: 2.12 + alt * 0.59,
            size: 0.91 + hash2(seed, 6) * 0.15,
            variant: Math.floor(hash2(seed, 4) * 3),
          };
          paths.push(path);
          if (alt < 0.17 && hi - lo > 13 && style !== 'spring' && style !== 'business') {
            paths.push({
              ...path,
              seed: seed + 131,
              offset: 3.04,
              size: 0.86 + hash2(seed, 12) * 0.13,
              variant: (path.variant + 1) % 3,
              phase: path.phase + 0.021,
              chance: Math.max(0.5, path.chance),
            });
          }
        }
      }
      i = end;
    }
  }
  return paths.sort((a, b) => a.start - b.start);
}

/** Ease for the last half-metre and turn in place, keeping both feet on the same continuous pavement. */
export function stride(p: Walk, time: number, factor: number) {
  const len = p.end - p.start,
    speed = p.speed * factor;
  const t = (p.phase * 2 * len + time * speed) % (len * 2);
  const s = t > len ? 2 * len - t : t;
  const b = Math.min(s, len - s);
  const a = Math.min(1, b / 0.6);
  const slow = (1 - a) ** 2 * 0.3;
  const at = p.start + s + (s < len / 2 ? slow : -slow);
  // Both ends turn through the inside of the pavement.
  const heading = t > len ? 0.5 + a * 0.5 : 0.5 - a * 0.5;
  const cycle = time * speed * 4.78 + p.seed;
  return { at, yaw: heading * Math.PI * p.side, swing: Math.sin(cycle) * a, lift: Math.cos(cycle) * a };
}
