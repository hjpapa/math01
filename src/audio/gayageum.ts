/**
 * Quiet music for the road: a plucked twelve-string zither in a pentatonic mode, after the
 * gayageum that Ureuk is said to have played at Tangeumdae. Every phrase is composed on the fly.
 */

/** Scale degrees of the mode in semitones over the tonic, low to high. */
const MODE = [0, 2, 5, 7, 9, 12, 14, 17, 19, 21, 24],
  TONIC = 146.83,
  /** Seconds per beat of a slow 6/8. */
  BEAT = 0.46;

/** Karplus–Strong string with a soft finger pluck and a slightly bent attack. */
function pluck(rate: number, frequency: number, bright: number) {
  const seconds = Math.min(4.2, 2.2 + 220 / frequency),
    out = new Float32Array(Math.floor(rate * seconds)),
    period = rate / frequency,
    size = Math.floor(period),
    line = new Float32Array(size + 1);
  let low = 0;
  for (let i = 0; i <= size; i++) {
    low += (Math.random() * 2 - 1 - low) * bright;
    line[i] = low;
  }
  // Pluck position: remove the harmonics that have a node under the finger.
  const at = Math.floor(size * 0.17),
    copy = line.slice();
  for (let i = 0; i <= size; i++) line[i] = copy[i] - 0.7 * copy[(i + size - at) % size];
  const keep = Math.pow(0.001, 1 / (frequency * seconds * 0.92)),
    fraction = period - size;
  let k = 0,
    last = 0;
  for (let i = 0; i < out.length; i++) {
    const a = line[k],
      b = line[(k + 1) % size],
      v = a + (b - a) * fraction;
    out[i] = v;
    const damped = (v * 0.62 + last * 0.38) * keep;
    last = v;
    line[k] = damped;
    k = (k + 1) % size;
  }
  let peak = 0;
  for (const v of out) peak = Math.max(peak, Math.abs(v));
  const fade = rate * 0.4;
  for (let i = 0; i < out.length; i++) out[i] *= (0.8 / peak) * Math.min(1, (out.length - i) / fade);
  return out;
}

export class Gayageum {
  private strings: (AudioBuffer | undefined)[] = [];
  private bus: GainNode;
  private timer = 0;
  private next = 0;
  private degree = 5;
  private bar = 0;

  constructor(
    private ctx: AudioContext,
    out: AudioNode,
  ) {
    this.bus = new GainNode(ctx, { gain: 0 });
    // A small hall: two crossed echoes behind a low-pass.
    const left = new DelayNode(ctx, { delayTime: 0.29 }),
      right = new DelayNode(ctx, { delayTime: 0.41 }),
      soft = new BiquadFilterNode(ctx, { type: 'lowpass', frequency: 1900 }),
      wet = new GainNode(ctx, { gain: 0.3 }),
      again = new GainNode(ctx, { gain: 0.36 });
    this.bus.connect(out);
    this.bus.connect(wet).connect(soft);
    soft.connect(left).connect(new StereoPannerNode(ctx, { pan: -0.5 })).connect(out);
    soft.connect(right).connect(new StereoPannerNode(ctx, { pan: 0.5 })).connect(out);
    left.connect(again).connect(soft);
    right.connect(again);
  }

  private string(n: number) {
    let buffer = this.strings[n];
    if (!buffer) {
      const data = pluck(this.ctx.sampleRate, TONIC * 2 ** (MODE[n] / 12), 0.42);
      buffer = this.ctx.createBuffer(1, data.length, this.ctx.sampleRate);
      buffer.copyToChannel(data, 0);
      this.strings[n] = buffer;
    }
    return buffer;
  }

  private play(n: number, at: number, loud: number, bend = false) {
    const s = new AudioBufferSourceNode(this.ctx, { buffer: this.string(n) }),
      g = new GainNode(this.ctx, { gain: loud });
    if (bend) {
      // Nonghyeon: the left hand presses the string and lets it tremble.
      for (let k = 0; k < 9; k++) s.playbackRate.setValueAtTime(1 + (k % 2 ? 0.011 : -0.007) * (1 - k / 10), at + 0.28 + k * 0.085);
    }
    s.connect(g).connect(new StereoPannerNode(this.ctx, { pan: (n / MODE.length - 0.5) * 0.5 })).connect(this.bus);
    s.start(at);
  }

  private phrase() {
    const { ctx } = this,
      now = ctx.currentTime;
    if (this.next < now) this.next = now + 0.15;
    while (this.next < now + 2.4) {
      const t = this.next,
        close = this.bar % 8 === 7,
        rest = this.bar % 4 === 3 && Math.random() < 0.45;
      // Open string on the first beat, a wandering line above it.
      this.play(close ? 0 : [0, 3, 1, 2][Math.floor(this.bar / 2) % 4], t, 0.34);
      if (!rest) {
        const beats = [0, 2, 3, 5].filter((b) => b === 0 || Math.random() < 0.62);
        for (const b of beats) {
          const step = [-2, -1, -1, 1, 1, 2, 3, -3][Math.floor(Math.random() * 8)];
          this.degree = Math.max(3, Math.min(MODE.length - 1, this.degree + step));
          if (close && b === beats[beats.length - 1]) this.degree = 5;
          const swing = b * BEAT + (Math.random() - 0.5) * 0.02;
          this.play(this.degree, t + swing, 0.3 + Math.random() * 0.14, Math.random() < 0.3);
          if (Math.random() < 0.16) this.play(Math.max(0, this.degree - 1), t + swing - 0.085, 0.16);
        }
      }
      this.bar++;
      this.next = t + BEAT * 6;
    }
  }

  set(level: number) {
    this.bus.gain.setTargetAtTime(level, this.ctx.currentTime, 0.7);
    if (level > 0 && !this.timer) {
      this.phrase();
      this.timer = window.setInterval(() => this.phrase(), 700);
    } else if (level === 0 && this.timer) {
      clearInterval(this.timer);
      this.timer = 0;
    }
  }
}
