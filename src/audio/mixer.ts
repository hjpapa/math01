import { CARS, type Drive } from '../game/drive';
import type { Noise } from '../game/flow';
import { inTunnel } from '../game/route';
import type { Trip } from '../game/trip';
import { Score } from './score';

const noise = () => Math.random() * 2 - 1,
  ramp = (v: number, lo: number, hi: number) => Math.max(0, Math.min(1, (v - lo) / (hi - lo)));

/** Two seconds of a four-cylinder engine firing 160 times, played faster with the revs. */
function engineLoop(ctx: AudioContext) {
  const rate = ctx.sampleRate,
    buffer = ctx.createBuffer(1, rate * 2, rate),
    data = buffer.getChannelData(0),
    strength = [1, 0.85, 0.32, 0.98, 0.4, 0.32, 0.88, 0.39];
  for (let n = 0; n < 320; n++) {
    const start = Math.round(rate * (n / 160 + 0.00115 * (1 + noise()))),
      loud = strength[n % 8] * (1 + noise() * 0.23),
      pitch = 112 + 13 * noise();
    for (let i = 0; i < rate * 0.019; i++) {
      const t = i / rate;
      data[(start + i) % data.length] +=
        loud * Math.exp(-245 * t) * (Math.sin(2 * Math.PI * pitch * t) + 0.34 * Math.sin(2 * Math.PI * 262 * t) + noise() * 0.34);
    }
  }
  return buffer;
}

/** Eight seconds of birds in the morning wood, or of crickets at night. */
function wildlife(ctx: AudioContext, night: boolean) {
  const rate = ctx.sampleRate,
    seconds = 8,
    buffer = ctx.createBuffer(2, rate * seconds, rate);
  for (let c = 0; c < 2; c++) {
    const data = buffer.getChannelData(c),
      add = (at: number, long: number, from: number, to: number, loud: number, trill: number) => {
        let phase = 0;
        for (let i = 0; i < long * rate; i++) {
          const t = i / (long * rate),
            f = from + (to - from) * t + Math.sin(t * trill * 6.283) * 260;
          phase += (f / rate) * 6.283;
          data[(Math.floor(at * rate) + i) % data.length] += Math.sin(phase) * Math.sin(Math.PI * t) ** 2 * loud;
        }
      };
    if (night)
      for (let v = 0; v < 3; v++) {
        const f = 4100 + v * 430 + noise() * 90;
        for (let t = v * 0.13; t < seconds; t += 0.62 + v * 0.1) for (let k = 0; k < 4; k++) add(t + k * 0.052, 0.034, f, f - 60, 0.1, 0);
      }
    else
      for (let v = 0; v < 11; v++) {
        const at = Math.random() * seconds,
          f = 2500 + Math.random() * 2600;
        for (let k = 0; k < 2 + Math.random() * 4; k++) add(at + k * 0.16, 0.06 + Math.random() * 0.09, f, f * (0.75 + Math.random() * 0.5), 0.12 + Math.random() * 0.1, Math.random() * 3);
      }
  }
  return buffer;
}

export function createGraph(ctx: AudioContext) {
  const master = new GainNode(ctx, { gain: 0 }),
    bus = new GainNode(ctx),
    squeeze = new DynamicsCompressorNode(ctx, { threshold: -12, knee: 6, ratio: 5 }),
    // Keeps the sum of music and road below the ceiling.
    ceiling = new DynamicsCompressorNode(ctx, { threshold: -4, knee: 3, ratio: 16, attack: 0.002, release: 0.12 });
  bus.connect(squeeze).connect(master).connect(ceiling).connect(ctx.destination);
  const engine = new AudioBufferSourceNode(ctx, { buffer: engineLoop(ctx), loop: true, playbackRate: 0.34 }),
    exhaust = new BiquadFilterNode(ctx, { type: 'lowpass', frequency: 470, Q: -3 }),
    motor = new GainNode(ctx, { gain: 0 });
  engine
    .connect(new BiquadFilterNode(ctx, { type: 'highpass', frequency: 32 }))
    .connect(exhaust)
    .connect(motor)
    .connect(bus);
  engine.start();
  // A quiet, speed-linked motor whine. At rest only the surrounding road is audible.
  const rotor = new OscillatorNode(ctx, { type: 'sine', frequency: 96 }),
    electric = new GainNode(ctx, { gain: 0 });
  rotor.connect(electric).connect(bus);
  rotor.start();
  const hiss = ctx.createBuffer(2, ctx.sampleRate * 3, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const data = hiss.getChannelData(c);
    for (let i = 0; i < data.length; i++) data[i] = noise();
  }
  const band = (frequency: number, q: number) => {
    const source = new AudioBufferSourceNode(ctx, { buffer: hiss, loop: true }),
      filter = new BiquadFilterNode(ctx, { type: 'bandpass', frequency, Q: q }),
      gain = new GainNode(ctx, { gain: 0 });
    source.connect(filter).connect(gain).connect(bus);
    source.start(0, Math.random() * hiss.duration);
    return { level: gain.gain, frequency: filter.frequency };
  };
  const nature = [false, true].map((night) => {
    const source = new AudioBufferSourceNode(ctx, { buffer: wildlife(ctx, night), loop: true }),
      gain = new GainNode(ctx, { gain: 0 });
    source.connect(gain).connect(bus);
    source.start();
    return gain.gain;
  });
  // Echo of the tunnel lining.
  const send = new GainNode(ctx, { gain: 0 }),
    delay = new DelayNode(ctx, { delayTime: 0.104 }),
    dull = new BiquadFilterNode(ctx, { type: 'lowpass', frequency: 1350 });
  bus.connect(send).connect(delay).connect(dull).connect(squeeze);
  dull.connect(new GainNode(ctx, { gain: 0.46 })).connect(delay);
  return {
    ctx,
    bus,
    master,
    engine,
    exhaust,
    motor,
    rotor,
    electric,
    send,
    nature,
    hiss,
    music: new Score(ctx, ceiling),
    road: band(210, 0.5),
    wind: band(250, 0.55),
    tyre: band(1050, 1.2),
    rain: band(2900, 0.4),
    passing: band(390, 0.65),
    bump: band(95, 0.8),
  };
}

export class Mixer {
  private graph?: ReturnType<typeof createGraph>;
  private playing = false;
  private level = 0.5;
  private band = 0.6;
  private hush = 1;
  private passed = 0;
  private gear = 0;
  private joint = 0;

  /** Must be called from a tap or key press. */
  prepare() {
    if (typeof AudioContext === 'undefined') return;
    try {
      this.graph ??= createGraph(new AudioContext());
      if (this.graph.ctx.state !== 'running') this.graph.ctx.resume().catch(() => {});
      // The instruments are tuned while the landscape loads.
      if (this.band) this.graph.music.load();
    } catch {
      this.playing = false;
    }
  }

  /** Browsers keep a page silent until somebody touches it. */
  get blocked() {
    return this.playing && this.level + this.band > 0 && this.graph?.ctx.state === 'suspended';
  }

  /** Must be called from a tap or key press: lets the sound out that was held back. */
  wake() {
    if (this.graph && this.graph.ctx.state !== 'running') this.graph.ctx.resume().catch(() => {});
  }

  start() {
    this.prepare();
    this.playing = true;
    this.volume(this.level);
    this.music(this.band);
  }

  volume(level: number) {
    this.level = Math.max(0, Math.min(1, level));
    if (!this.graph) return;
    const { master, ctx } = this.graph;
    master.gain.setTargetAtTime(this.playing ? this.level : 0, ctx.currentTime, 0.025);
  }

  /** Loudness of the music, 0 … 1. */
  music(level: number) {
    this.band = Math.max(0, Math.min(1, level));
    this.graph?.music.set(this.playing ? this.band ** 1.5 * 1.25 * this.hush : 0);
  }

  /** Step back while a voice tells about a sight. */
  speech(on: boolean) {
    this.hush = on ? 0.38 : 1;
    this.music(this.band);
  }

  pause() {
    this.playing = false;
    this.volume(this.level);
    this.graph?.music.set(0);
  }

  /** `still` asks for quiet music while a sight is being shown. */
  update(drive: Drive, trip: Trip, still = false) {
    const { graph } = this,
      { flow } = drive.traffic,
      heard = flow?.noises.splice(0) ?? [];
    if (!graph || !this.playing) return;
    for (const n of heard) this.react(n);
    const now = graph.ctx.currentTime,
      set = (p: AudioParam, value: number, soft: number) => p.setTargetAtTime(value, now, soft),
      speed = Math.abs(drive.speed),
      pace = speed / 50,
      pull = drive.braking ? 0 : drive.throttle,
      slip = drive.braking ? Math.min(1, speed / 9) : Math.abs(drive.steer) * 0.65,
      tunnel = inTunnel(drive.distance),
      wet = trip.weather === 'rain',
      snow = trip.weather === 'snow',
      warm = trip.season !== 'winter' && trip.weather === 'clear' && !trip.classic,
      night = trip.time === 'night';
    set(graph.engine.playbackRate, (CARS[drive.model].voice * drive.rpm) / 2400, 0.036);
    set(graph.exhaust.frequency, 320 + 260 * pull + drive.rpm * 0.026, 0.06);
    const ev = drive.model === 'ioniq6';
    set(graph.motor.gain, ev ? 0 : 0.15 + 0.16 * pull, 0.055);
    set(graph.rotor.frequency, 92 + speed * 12.8, 0.08);
    set(graph.electric.gain, ev ? Math.min(1, speed / 4) * (0.005 + 0.016 * pull) : 0, 0.067);
    set(graph.rain.level, wet && !tunnel ? 0.1 + pace * 0.08 : 0, 0.14);
    set(graph.passing.level, (0.19 + pace * 0.16) * drive.traffic.passing, 0.05);
    set(graph.wind.level, 0.3 * pace ** 2 + 0.015, 0.12);
    set(graph.wind.frequency, 145 + 185 * pace, 0.15);
    set(graph.road.level, Math.min(0.2, pace * 0.34) * (snow ? 0.55 : wet ? 1.35 : 1), 0.1);
    set(graph.road.frequency, (wet ? 520 : 170) + pace * 160, 0.12);
    set(graph.tyre.level, pace * (0.03 + 0.2 * slip * slip) * (snow ? 0.3 : 1), 0.06);
    set(graph.tyre.frequency, 740 + 790 * slip, 0.05);
    set(graph.send.gain, tunnel ? 0.48 : 0, 0.09);
    // Birds and crickets drown in the noise of the road.
    const calm = warm && !tunnel ? Math.max(0.1, 1 - pace * 2.2) : 0;
    set(graph.nature[0], night || trip.time === 'sunset' ? 0 : calm * 0.2, 0.6);
    set(graph.nature[1], night && trip.season !== 'spring' ? calm * 0.16 : 0, 0.6);
    // A thump at each bridge joint, a nudge at each change of gear.
    const joint = Math.floor(drive.distance / 40);
    if (joint !== this.joint && speed > 5 && Math.abs(joint - this.joint) === 1) this.thump(0.09 + pace * 0.12);
    this.joint = joint;
    if (drive.gear !== this.gear && drive.gear > 1) this.thump(0.07);
    this.gear = drive.gear;

    // The band follows the drive.
    const kmh = speed * 3.6,
      energy = 0.08 + 0.42 * ramp(kmh, 4, 45) + 0.28 * ramp(kmh, 45, 85) + 0.2 * ramp(kmh, 85, 130) + 0.05 * pull + 0.14 * (flow?.thrill ?? 0);
    graph.music.feel({ energy: still ? Math.min(energy, 0.3) : energy * (trip.weather === 'clear' ? 1 : 0.92), tunnel, night, course: trip.course });
    if (flow && flow.passed !== this.passed) {
      if (flow.passed > this.passed) graph.music.passed();
      this.passed = flow.passed;
    }
  }

  private react({ kind, loud, speed, heavy, time }: Noise) {
    if (kind === 'horn') this.horn(loud, heavy, speed, time);
    else if (kind === 'bump') {
      this.thump(0.5 + loud);
      this.crunch(420, 0.16, 0.5 * loud + 0.12);
      this.crunch(2300, 0.09, 0.3 * loud);
    } else this.crunch(1900, 0.26, 0.4 * loud);
  }

  /** Burst of noise around a pitch: plastic and metal touching. */
  private crunch(frequency: number, long: number, loud: number) {
    const { ctx, bus, hiss } = this.graph!,
      now = ctx.currentTime,
      s = new AudioBufferSourceNode(ctx, { buffer: hiss }),
      f = new BiquadFilterNode(ctx, { type: 'bandpass', frequency, Q: 0.8 }),
      g = new GainNode(ctx, { gain: loud });
    g.gain.setTargetAtTime(0, now + 0.01, long / 3);
    s.connect(f).connect(g).connect(bus);
    s.start(now, Math.random() * 2, long * 2);
  }

  /** A car horn; an approaching one swells and drops in pitch as it goes by. */
  horn(loud: number, heavy = false, speed = 0, time = 0) {
    const { graph } = this;
    if (!graph || !this.playing) return;
    const { ctx, bus } = graph,
      now = ctx.currentTime,
      long = time ? Math.min(1.5, Math.max(0.5, time * 0.5)) : 0.34,
      out = new GainNode(ctx, { gain: 0 }),
      tone = new BiquadFilterNode(ctx, { type: 'bandpass', frequency: heavy ? 720 : 1250, Q: 0.55 });
    tone.connect(out).connect(bus);
    for (const f of heavy ? [277, 349] : [415, 523]) {
      const o = new OscillatorNode(ctx, { type: 'sawtooth', frequency: f * (1 + speed / 340) });
      if (time) o.frequency.setTargetAtTime(f * (1 - speed / 340), now + time, 0.12);
      o.connect(tone);
      o.start(now);
      o.stop(now + long + 0.3);
    }
    out.gain.setTargetAtTime(0.25 * loud * (time ? 0.6 : 1), now, 0.012);
    if (time) out.gain.setTargetAtTime(0.29 * loud, now + 0.1, long * 0.5);
    out.gain.setTargetAtTime(0, now + long, 0.05);
  }

  private thump(loud: number) {
    const { bump, ctx } = this.graph!,
      now = ctx.currentTime;
    bump.level.cancelScheduledValues(now);
    bump.level.setTargetAtTime(loud, now, 0.004);
    bump.level.setTargetAtTime(0, now + 0.012, 0.05);
  }

  /** Two rising notes when a stamp is collected. */
  chime() {
    const { graph } = this;
    if (!graph || !this.playing) return;
    [784, 1175, 1568].forEach((f, i) => {
      const at = graph.ctx.currentTime + i * 0.11,
        o = new OscillatorNode(graph.ctx, { type: 'sine', frequency: f }),
        g = new GainNode(graph.ctx, { gain: 0 });
      g.gain.setValueAtTime(0, at);
      g.gain.linearRampToValueAtTime(0.13, at + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0004, at + 0.9);
      o.connect(g).connect(graph.bus);
      o.start(at);
      o.stop(at + 1);
    });
  }

  /** Mechanical click of the camera. */
  shutter() {
    const { graph } = this;
    if (!graph) return;
    this.playing = true;
    this.volume(this.level);
    this.thump(0.5);
  }
}
