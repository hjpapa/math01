import { CARS } from '../game/drive.js';
import { inTunnel } from '../game/route.js';

export const noise = () => Math.random() * 2 - 1;

export function engineLoop(i) {
  const e = i.sampleRate,
    t = i.createBuffer(1, e * 2, e),
    n = t.getChannelData(0),
    r = [1, 0.85, 0.32, 0.98, 0.4, 0.32, 0.88, 0.39];
  for (let a = 0; a < 320; a++) {
    const o = Math.round(e * (a / 160 + 0.00115 * (1 + noise()))),
      s = r[a % 8] * (1 + noise() * 0.23),
      f = 112 + 13 * noise();
    for (let c = 0; c < e * 0.019; c++) {
      const u = c / e,
        l = Math.sin(2 * Math.PI * f * u) + 0.34 * Math.sin(2 * Math.PI * 262 * u);
      n[(o + c) % n.length] += s * Math.exp(-245 * u) * (l + noise() * 0.34);
    }
  }
  return t;
}

export function createGraph(i) {
  const e = new GainNode(i, {
      gain: 0,
    }),
    t = new GainNode(i),
    n = new DynamicsCompressorNode(i, {
      threshold: -12,
      knee: 6,
      ratio: 5,
    });
  t.connect(n).connect(e).connect(i.destination);
  const r = new AudioBufferSourceNode(i, {
      buffer: engineLoop(i),
      loop: true,
      playbackRate: 900 / 2400,
    }),
    a = new BiquadFilterNode(i, {
      type: 'lowpass',
      frequency: 470,
      Q: -3,
    }),
    o = new GainNode(i, {
      gain: 0.22,
    });
  (r
    .connect(
      new BiquadFilterNode(i, {
        type: 'highpass',
        frequency: 32,
      }),
    )
    .connect(a)
    .connect(o)
    .connect(t),
    r.start());
  const s = i.createBuffer(2, i.sampleRate * 3, i.sampleRate);
  for (let m = 0; m < 2; m++) {
    const w = s.getChannelData(m);
    for (let P = 0; P < w.length; P++) w[P] = noise();
  }
  const f = (m, w) => {
      const P = new AudioBufferSourceNode(i, {
          buffer: s,
          loop: true,
        }),
        b = new BiquadFilterNode(i, {
          type: 'bandpass',
          frequency: m,
          Q: w,
        }),
        x = new GainNode(i, {
          gain: 0,
        });
      return (
        P.connect(b).connect(x).connect(t),
        P.start(0, Math.random() * s.duration),
        {
          level: x.gain,
          frequency: b.frequency,
        }
      );
    },
    c = f(390, 0.65),
    u = f(250, 0.55),
    l = f(1050, 1.2),
    h = f(2900, 0.4),
    p = f(160, 0.7),
    v = new GainNode(i, {
      gain: 0,
    }),
    g = new DelayNode(i, {
      delayTime: 0.104,
    }),
    d = new BiquadFilterNode(i, {
      type: 'lowpass',
      frequency: 1350,
    });
  return (
    t.connect(v).connect(g).connect(d),
    d.connect(n),
    d
      .connect(
        new GainNode(i, {
          gain: 0.46,
        }),
      )
      .connect(g),
    {
      ctx: i,
      master: e,
      engine: r,
      exhaust: a,
      motor: o,
      wind: u,
      tyre: l,
      rain: h,
      thud: p,
      passing: c,
      send: v,
    }
  );
}

export class Mixer {
  mix;
  playing = false;
  level = 0.5;
  previousSpeed = 0;
  prepare() {
    if (!(typeof AudioContext > 'u'))
      try {
        this.mix ??= createGraph(new AudioContext());
        const { ctx: e } = this.mix;
        e.state !== 'running' && e.resume().catch(() => {});
      } catch {
        this.playing = false;
      }
  }
  start() {
    (this.prepare(), (this.previousSpeed = 0), (this.playing = true), this.volume(this.level));
  }
  volume(e) {
    if (((this.level = Math.max(0, Math.min(1, e))), !this.mix)) return;
    const { master: t, ctx: n } = this.mix;
    t.gain.setTargetAtTime(this.playing ? this.level : 0, n.currentTime, 0.025);
  }
  pause() {
    ((this.playing = false), this.volume(this.level));
  }
  update(e, t, n = 'clear') {
    if (!this.mix || !this.playing) return;
    const {
        ctx: r,
        engine: a,
        exhaust: o,
        motor: s,
        wind: f,
        tyre: c,
        rain: u,
        thud: l,
        passing: h,
        send: p,
      } = this.mix,
      v = r.currentTime,
      g = Math.abs(e.speed),
      d = g / 50,
      m = t && !e.braking ? 1 : 0,
      w = e.braking ? 1 : Math.abs(e.steer) * 0.65;
    (a.playbackRate.setTargetAtTime((CARS[e.model].voice * e.rpm) / 2400, v, 0.036),
      o.frequency.setTargetAtTime(340 + 245 * m + e.rpm * 0.028, v, 0.06),
      s.gain.setTargetAtTime(0.19 + 0.14 * m, v, 0.055),
      u.level.setTargetAtTime(n === 'rain' && !inTunnel(e.distance) ? 0.1 + d * 0.07 : 0, v, 0.14),
      h.level.setTargetAtTime((0.19 + d * 0.16) * e.traffic.passing, v, 0.05),
      f.level.setTargetAtTime(0.045 * m + 0.3 * d ** 2, v, 0.12),
      f.frequency.setTargetAtTime(145 + 185 * d, v, 0.15),
      c.level.setTargetAtTime(d * (0.06 + 0.19 * w), v, 0.06),
      c.frequency.setTargetAtTime(740 + 790 * w, v, 0.05),
      p.gain.setTargetAtTime(inTunnel(e.distance) ? 0.48 : 0, v, 0.09),
      Math.abs(e.offset) > 3.1 &&
        g < this.previousSpeed * 0.8 &&
        g > 1 &&
        (l.level.cancelScheduledValues(v),
        l.level.setTargetAtTime(0.8 + d, v, 0.004),
        l.level.setTargetAtTime(0, v + 0.012, 0.06)),
      (this.previousSpeed = g));
  }
}
