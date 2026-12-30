import { CARS, type Drive } from '../game/drive';
import { inTunnel } from '../game/route';
import type { Trip } from '../game/trip';
import { Gayageum } from './gayageum';

const noise = () => Math.random() * 2 - 1;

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

function createGraph(ctx: AudioContext) {
  const master = new GainNode(ctx, { gain: 0 }),
    bus = new GainNode(ctx),
    squeeze = new DynamicsCompressorNode(ctx, { threshold: -12, knee: 6, ratio: 5 });
  bus.connect(squeeze).connect(master).connect(ctx.destination);
  const engine = new AudioBufferSourceNode(ctx, { buffer: engineLoop(ctx), loop: true, playbackRate: 0.34 }),
    exhaust = new BiquadFilterNode(ctx, { type: 'lowpass', frequency: 470, Q: -3 }),
    motor = new GainNode(ctx, { gain: 0.2 });
  engine.connect(new BiquadFilterNode(ctx, { type: 'highpass', frequency: 32 })).connect(exhaust).connect(motor).connect(bus);
  engine.start();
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
    ctx, master, engine, exhaust, motor, send, nature,
    music: new Gayageum(ctx, squeeze),
    road: band(210, 0.5), wind: band(250, 0.55), tyre: band(1050, 1.2), rain: band(2900, 0.4), passing: band(390, 0.65), bump: band(95, 0.8),
  };
}

export class Mixer {
  private graph?: ReturnType<typeof createGraph>;
  private playing = false;
  private level = 0.5;
  private musicOn = false;
  private gear = 0;
  private joint = 0;

  /** Must be called from a tap or key press. */
  prepare() {
    if (typeof AudioContext === 'undefined') return;
    try {
      this.graph ??= createGraph(new AudioContext());
      if (this.graph.ctx.state !== 'running') this.graph.ctx.resume().catch(() => {});
    } catch {
      this.playing = false;
    }
  }

  start() {
    this.prepare();
    this.playing = true;
    this.volume(this.level);
    this.music(this.musicOn);
  }

  volume(level: number) {
    this.level = Math.max(0, Math.min(1, level));
    if (!this.graph) return;
    const { master, ctx } = this.graph;
    master.gain.setTargetAtTime(this.playing ? this.level : 0, ctx.currentTime, 0.025);
  }

  music(on: boolean) {
    this.musicOn = on;
    this.graph?.music.set(on && this.playing ? 0.5 : 0);
  }

  pause() {
    this.playing = false;
    this.volume(this.level);
    this.graph?.music.set(0);
  }

  update(drive: Drive, trip: Trip) {
    const { graph } = this;
    if (!graph || !this.playing) return;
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
    set(graph.motor.gain, 0.15 + 0.16 * pull, 0.055);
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
      o.connect(g).connect(graph.master);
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
