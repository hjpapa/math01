/**
 * The band, computed rather than recorded: nothing to download and nothing to license.
 * A twelve-string gayageum, the drums and gongs of Korean percussion, and a modern rhythm section.
 */

const TAU = Math.PI * 2,
  noise = () => Math.random() * 2 - 1;

type Shape = (t: number, i: number) => number;

function render(rate: number, seconds: number, shape: Shape, peak = 0.9) {
  const out = new Float32Array(Math.floor(rate * seconds));
  let top = 1e-6;
  for (let i = 0; i < out.length; i++) {
    out[i] = shape(i / rate, i);
    top = Math.max(top, Math.abs(out[i]));
  }
  const fade = Math.min(out.length, rate * 0.012);
  for (let i = 0; i < out.length; i++) out[i] *= (peak / top) * Math.min(1, (out.length - i) / fade);
  return out;
}

/** Two-pole filter; `mode` 0 low, 1 band, 2 high. */
function filter(rate: number, mode: 0 | 1 | 2) {
  let low = 0,
    band = 0;
  return (x: number, frequency: number, damp = 1.2) => {
    const f = 2 * Math.sin(Math.PI * Math.min(0.22, frequency / rate));
    low += f * band;
    const high = x - low - damp * band;
    band += f * high;
    return mode === 0 ? low : mode === 1 ? band : high;
  };
}

/** Phase of a tone whose pitch moves. */
function glide(rate: number) {
  let phase = Math.random() * 0.2;
  return (frequency: number) => Math.sin((phase += (TAU * frequency) / rate));
}

/** Karplus–Strong string: plucked near the bridge, two polarisations that beat, a wooden body. */
export function pluck(rate: number, frequency: number, bright = 0.62) {
  const seconds = Math.min(3.4, 1.7 + 190 / frequency),
    out = new Float32Array(Math.floor(rate * seconds));
  for (const [detune, share] of [[1, 0.72], [1.0014, 0.34]]) {
    const period = rate / (frequency * detune) - 0.5,
      size = Math.floor(period),
      line = new Float32Array(size),
      raw = new Float32Array(size);
    let low = 0;
    for (let i = 0; i < size; i++) raw[i] = low += (noise() - low) * bright;
    // Pluck position: remove the harmonics that have a node under the finger, and any offset.
    const at = Math.floor(size * 0.13);
    let mean = 0;
    for (let i = 0; i < size; i++) mean += (line[i] = raw[i] - 0.75 * raw[(i + size - at) % size]) / size;
    for (let i = 0; i < size; i++) line[i] -= mean;
    const keep = Math.pow(0.001, 1 / (frequency * seconds * 0.95)),
      fraction = period - size,
      // Allpass interpolation tunes the string without dulling it.
      tune = (1 - fraction) / (1 + fraction);
    let k = 0,
      last = 0,
      apIn = 0,
      apOut = 0;
    for (let i = 0; i < out.length; i++) {
      const v = line[k];
      out[i] += v * share;
      const damped = (v * 0.5 + last * 0.5) * keep;
      last = v;
      apOut = tune * (damped - apOut) + apIn;
      apIn = damped;
      line[k] = apOut;
      k = (k + 1) % size;
    }
  }
  const body = filter(rate, 1),
    box = filter(rate, 1);
  let peak = 1e-6;
  for (let i = 0; i < out.length; i++) {
    const x = out[i],
      t = i / rate;
    out[i] = x + body(x, 290, 0.5) * 0.35 + box(x, 780, 0.6) * 0.25 + noise() * Math.exp(-t * 260) * 0.12;
    peak = Math.max(peak, Math.abs(out[i]));
  }
  const fade = rate * 0.3;
  for (let i = 0; i < out.length; i++) out[i] *= (0.8 / peak) * Math.min(1, (out.length - i) / fade);
  return out;
}

const METAL = [205.3, 304.4, 369.6, 522.7, 540, 800];

function cymbal(rate: number, seconds: number, decay: number, cut: number, tone: number) {
  const a = filter(rate, 2),
    b = filter(rate, 2);
  return render(rate, seconds, (t) => {
    let s = 0;
    for (const f of METAL) s += (t * f * tone) % 1 < 0.5 ? 1 : -1;
    const x = s * 0.12 + noise() * 0.7;
    return b(a(x, cut, 1.1), cut, 1.1) * (1 - Math.exp(-t * 1800)) * Math.exp(-t * decay);
  });
}

function gong(rate: number, seconds: number, partials: number[], decay: (k: number) => number, attack: number, beat: number, bend = 0) {
  // Each partial is a pair of slightly mistuned decaying rotations, far cheaper than sines.
  const modes = partials.flatMap((f, k) =>
    [1, 1 + beat].map((m, i) => {
      const a = Math.random() * TAU,
        keep = Math.exp(-decay(k) / rate),
        w = (TAU * f * m) / rate;
      return { x: Math.cos(a), y: Math.sin(a), c: Math.cos(w) * keep, s: Math.sin(w) * keep, w: w * bend, loud: (i ? 0.6 : 1) / (1 + k * 0.28) };
    }),
  );
  return render(rate, seconds, (t) => {
    let sum = 0;
    const warp = t < 0.2 ? Math.exp(-t * 22) : 0;
    for (const m of modes) {
      const x = m.x * m.c - m.y * m.s,
        y = m.x * m.s + m.y * m.c,
        turn = m.w * warp;
      m.x = x - y * turn;
      m.y = y + x * turn;
      sum += m.x * m.loud;
    }
    return sum * (t < 0.25 ? 1 - Math.exp(-t * attack) : 1) + (t < 0.05 ? noise() * Math.exp(-t * 190) * 0.5 : 0);
  });
}

export type Hit =
  | 'kick' | 'snare' | 'hat' | 'open' | 'shaker' | 'crash' | 'kung' | 'deok' | 'buk' | 'gwari' | 'mute' | 'jing' | 'bass' | 'pick' | 'rise';

/** Every sound by name. Pitched ones are tuned to D and shifted by playing them faster or slower. */
const SOUNDS: Record<Hit, (rate: number) => Float32Array<ArrayBuffer>> = {
  kick(rate) {
    const tone = glide(rate);
    return render(rate, 0.42, (t) => Math.tanh(2 * tone(46 + 120 * Math.exp(-t * 42) + 26 * Math.exp(-t * 9))) * (1 - Math.exp(-t * 1400)) * Math.exp(-t * 8.5) + noise() * Math.exp(-t * 480) * 0.22);
  },
  snare(rate) {
    const a = glide(rate),
      b = glide(rate),
      band = filter(rate, 1),
      air = filter(rate, 2);
    return render(rate, 0.32, (t) => {
      const n = noise(),
        clap = Math.exp(-t * 170) + (t > 0.011 ? Math.exp(-(t - 0.011) * 170) : 0) + (t > 0.023 ? Math.exp(-(t - 0.023) * 21) : 0);
      return (a(188 + 60 * Math.exp(-t * 60)) * 0.55 + b(332) * 0.22) * Math.exp(-t * 27) + band(n, 1500, 0.9) * clap * 0.75 + air(n, 4200, 1.2) * Math.exp(-t * 24) * 0.42;
    });
  },
  hat: (rate) => cymbal(rate, 0.09, 62, 7800, 1),
  open: (rate) => cymbal(rate, 0.36, 11, 7000, 1),
  shaker(rate) {
    const a = filter(rate, 2);
    return render(rate, 0.12, (t) => a(noise(), 6200, 1) * Math.min(1, t / 0.022) * Math.exp(-Math.max(0, t - 0.022) * 46));
  },
  crash: (rate) => cymbal(rate, 2.1, 2.3, 3600, 1.62),
  /** Janggu, soft side struck by hand. */
  kung(rate) {
    const a = glide(rate),
      b = glide(rate),
      skin = filter(rate, 0);
    return render(rate, 0.4, (t) => Math.tanh(1.5 * (a(94 + 46 * Math.exp(-t * 34)) * Math.exp(-t * 11) + b(171) * Math.exp(-t * 26) * 0.3)) + skin(noise(), 620, 1) * Math.exp(-t * 58) * 0.7);
  },
  /** Janggu, hard side struck with the bamboo stick. */
  deok(rate) {
    const modes = [1, 1.594, 2.136, 2.296, 2.653, 3.156].map((m, k) => [glide(rate), 505 * m, 25 + k * 9, 1 / (1 + k * 0.5)] as const),
      slap = filter(rate, 2);
    return render(rate, 0.19, (t) => modes.reduce((s, [tone, f, d, l]) => s + tone(f * (1 + 0.1 * Math.exp(-t * 90))) * Math.exp(-t * d) * l, 0) * 0.42 + slap(noise(), 2600, 1) * Math.exp(-t * 150));
  },
  /** Large barrel drum. */
  buk(rate) {
    const a = glide(rate),
      b = glide(rate),
      skin = filter(rate, 0);
    return render(rate, 0.85, (t) => Math.tanh(1.7 * (a(64 + 44 * Math.exp(-t * 26)) * Math.exp(-t * 5.4) + b(103 + 20 * Math.exp(-t * 30)) * Math.exp(-t * 13) * 0.4)) + skin(noise(), 480, 1) * Math.exp(-t * 42) * 0.8);
  },
  /** Small bright gong, ringing and damped. */
  gwari: (rate) => gong(rate, 0.75, [1130, 1702, 2316, 2894, 3627, 4486, 5355], (k) => 5 + k * 1.7, 2400, 0.004, 0.02),
  mute: (rate) => gong(rate, 0.12, [1130, 1702, 2316, 2894, 3627, 4486, 5355], (k) => 42 + k * 5, 2400, 0.004, 0.02),
  /** Great gong that opens a section. */
  jing: (rate) => gong(rate, 4.2, [97, 146, 194.5, 243, 338, 433, 528], (k) => 0.85 + k * 0.42, 34, 0.0065, 0.03),
  bass(rate) {
    const cut = filter(rate, 0),
      f = 73.42;
    let last = 0;
    return render(rate, 0.62, (t) => {
      const p = (t * f) % 1,
        saw = 2 * p - 1,
        square = p < 0.42 ? 0.93 : -0.67,
        x = cut(saw * 0.6 + square * 0.5, 420 + 2600 * Math.exp(-t * 11), 0.62);
      last += (x - last) * 0.6;
      return Math.tanh(1.35 * (last * 1.15 + 0.5 * Math.sin(TAU * f * t))) * (1 - Math.exp(-t * 700)) * (0.62 + 0.38 * Math.exp(-t * 9)) * (t > 0.4 ? Math.exp(-(t - 0.4) * 24) : 1);
    });
  },
  /** Short glassy synthesiser note. */
  pick(rate) {
    const cut = filter(rate, 0),
      f = 293.66;
    return render(rate, 0.55, (t) => {
      const a = (t * f) % 1,
        b = (t * f * 1.0045) % 1,
        x = (a < 0.27 ? 1 : -0.37) + (2 * b - 1) * 0.6;
      return cut(x, 520 + 5200 * Math.exp(-t * 17), 0.5) * (1 - Math.exp(-t * 1500)) * Math.exp(-t * 7.5);
    });
  },
  /** Two seconds of air that swells into the next section. */
  rise(rate) {
    const a = filter(rate, 1);
    return render(rate, 2.1, (t) => a(noise(), 500 + 5200 * (t / 2.1) ** 2, 0.5) * (t / 2.1) ** 2.4, 0.6);
  },
};

export const HITS = Object.keys(SOUNDS) as Hit[];

export const sound = (name: Hit, rate: number) => SOUNDS[name](rate);
