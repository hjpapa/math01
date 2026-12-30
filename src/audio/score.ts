/**
 * Music that drives along. A gayageum, the instrument Ureuk is said to have played at Tangeumdae,
 * leads a band of janggu, buk and gongs with drums, bass and synthesiser. Layers come and go with
 * the speed; overtaking, tunnels and sights are answered on the beat. All tunes are original.
 */
import type { CourseKey } from '../game/route';
import { HITS, pluck, sound, type Hit } from './instruments';

/** Pentatonic mode in semitones over D3; twelve strings and one more. */
const MODE = [0, 3, 5, 7, 10, 12, 15, 17, 19, 22, 24, 27, 29],
  D3 = 146.83,
  LOOKAHEAD = 0.42;

type ChordName = 'Dm' | 'Bb' | 'F' | 'C' | 'Gm' | 'Am';

/** Bass note and four voices that move as little as possible, in MIDI numbers. */
const CHORDS: Record<ChordName, [number, number[]]> = {
  Dm: [38, [57, 62, 65, 72]],
  Bb: [34, [58, 62, 65, 72]],
  F: [41, [57, 60, 65, 72]],
  C: [36, [55, 60, 64, 72]],
  Gm: [31, [55, 62, 65, 70]],
  Am: [33, [55, 60, 64, 69]],
};

interface Song {
  /** Beats per minute, and semitones away from D minor. */
  tempo: number;
  key: number;
  /** Chords of the verse and of the refrain, one per bar. */
  verse: ChordName[];
  refrain: ChordName[];
  /** Two bars of gayageum and four of melody: strings on a grid of sixteenths. */
  riff: string;
  answer: string;
  hook: string;
  /** Bass of the verse in semitones over the root. */
  walk: string;
}

const SONGS: Record<CourseKey, Song> = {
  lake: {
    tempo: 112, key: 0,
    verse: ['Dm', 'Dm', 'Bb', 'C'],
    refrain: ['Dm', 'Bb', 'F', 'C'],
    riff: '5 . . 5 . . 4 . 5 . 7 . 6 . 5 4 | 3 . . 3 . . 4 . 5 . 4 . 3 . 2 .',
    answer: '5 . . 7 . . 8 . 7 . 5 . 4 . 5 . | 4 . . 5 . 4 3 . 2 . 3 . 4 . . .',
    hook: '8 . . . . . 9 . 10 . . . 9 . 8 . | 10 . . . . . 11 . 10 . . . 9 . . . | 9 . . . . . 8 . 9 . 10 . 9 . 8 . | 7 . . . 8 . 7 . 5 . . . . . . .',
    walk: '0 . . 0 . . 12 . 10 . . 7 . . 10 . | 0 . . 0 . . 3 . 5 . . 7 . 10 . .',
  },
  river: {
    tempo: 104, key: -2,
    verse: ['F', 'C', 'Dm', 'Bb'],
    refrain: ['F', 'C', 'Dm', 'Bb'],
    riff: '6 . 8 . 9 . . 8 . . 6 . 8 . . . | 7 . 8 . 7 . . 4 . . 5 . 4 . . .',
    answer: '5 . 6 . 8 . . 10 . . 9 . 8 . 6 . | 5 . 7 . 8 . . 7 . . 5 . 4 . . .',
    hook: '9 . . . 10 . 9 . 8 . . . 6 . . . | 7 . . . . . 8 . 7 . . . 4 . . . | 5 . . 6 . . 8 . 10 . . . 9 . 8 . | 10 . . . . . 9 . 8 . 6 . . . . .',
    walk: '0 . . . 0 . 7 . . . 12 . 7 . . . | 0 . . . 0 . 7 . . . 5 . 7 . . .',
  },
  spa: {
    tempo: 120, key: 2,
    verse: ['Dm', 'C', 'Bb', 'C'],
    refrain: ['Dm', 'C', 'Bb', 'C'],
    riff: '10 . 9 8 . 9 . 8 7 . 8 . 5 . . . | 9 . 8 7 . 8 . 7 5 . 7 . 4 . . .',
    answer: '5 . 6 8 . 6 . 5 6 . 8 . 10 . . . | 9 . 8 7 . 5 . 4 5 . 7 . 9 . . .',
    hook: '10 . . . . . . . 8 . . . 9 . . . | 9 . . 8 . . 7 . 7 . . . 8 . . . | 10 . . . 11 . 10 . 9 . . . 8 . . . | 9 . 8 . 7 . 5 . 7 . . . . . . .',
    walk: '0 . 0 . 12 . 0 . 0 . 10 . 7 . 10 . | 0 . 0 . 12 . 0 . 0 . 7 . 5 . 7 .',
  },
  west: {
    tempo: 122, key: -3,
    verse: ['Dm', 'Dm', 'F', 'C'],
    refrain: ['Bb', 'C', 'Dm', 'F'],
    riff: '5 . . 8 . . 7 . 5 . . 4 . . 5 . | 5 . . 8 . . 9 . 10 . . 8 . . 7 .',
    answer: '6 . . 9 . . 8 . 6 . . 5 . . 6 . | 7 . . 9 . . 8 . 7 . . 5 . . 4 .',
    hook: '8 . . 10 . . . . 9 . . 8 . . . . | 9 . . 7 . . . . 8 . . 7 . . . . | 8 . . 10 . . 11 . 10 . . 9 . . 8 . | 9 . . . . . 8 . 6 . . . . . . .',
    walk: '0 . . 0 . . 0 . 12 . . 10 . . 7 . | 0 . . 0 . . 0 . 12 . . 7 . . 10 .',
  },
};

/** Hwimori, the fast cycle of farmers' bands: deong deong kung-deok kung, kung-deok kung-deok kung-deok kung. */
const JANGGU = ['D...D...k.t.k...', 'k.t.k.t.k.t.k.t.'];
/** Eight-bar parts: verse, refrain, and a break for the drums. */
const FORM = 'AABABBCB';

const bars = (line: string) => line.split('|').map((b) => b.trim().split(/\s+/).map((v) => (v === '.' ? -1 : Number(v))));
const hertz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);
const step01 = (v: number, lo: number, hi: number) => {
  const t = Math.max(0, Math.min(1, (v - lo) / (hi - lo)));
  return t * t * (3 - 2 * t);
};

/** What the drive feels like at the moment. */
export interface Mood {
  /** 0 standing … 1 flat out. */
  energy: number;
  tunnel: boolean;
  night: boolean;
  course: CourseKey;
}

type Bus = 'drums' | 'folk' | 'bass' | 'pad' | 'arp' | 'strings' | 'lead';

export class Score {
  private out: GainNode;
  private tone: BiquadFilterNode;
  private bus = {} as Record<Bus, GainNode>;
  private hall: GainNode;
  private echo: GainNode;
  private hits = new Map<Hit, AudioBuffer>();
  private strings: AudioBuffer[] = [];
  private voices: OscillatorNode[][] = [];
  private padTone: BiquadFilterNode;
  private lead: { oscs: OscillatorNode[]; level: GainNode; shake: GainNode };
  /** Bass and chords pass through these and duck under the drum. */
  private duck: Record<'pad' | 'bass', GainNode>;
  private delays: DelayNode[];
  private sources: OscillatorNode[];
  private loaded?: Promise<void>;
  private ready = false;
  private awake = false;
  private timer = 0;
  private level = 0;
  private step = 0;
  private next = 0;
  private energy = 0.1;
  private wish: Mood = { energy: 0.1, tunnel: false, night: false, course: 'lake' };
  private song: Song = SONGS.lake;
  private parts = this.read(SONGS.lake);
  /** Layers that play in this bar. */
  private on = { beat: 0, bass: false, folk: 0, arp: false, lead: false, hats: 0, big: false };
  private shift = 0;
  private wild = 0;
  private wasIn = false;
  private pending: ('pass' | 'open')[] = [];

  constructor(
    private ctx: BaseAudioContext,
    out: AudioNode,
  ) {
    const gain = (value: number) => new GainNode(ctx, { gain: value });
    this.out = gain(0);
    this.tone = new BiquadFilterNode(ctx, { type: 'lowpass', frequency: 17000, Q: 0.3 });
    const rumble = new BiquadFilterNode(ctx, { type: 'highpass', frequency: 34, Q: 0.6 }),
      glue = new DynamicsCompressorNode(ctx, { threshold: -16, knee: 10, ratio: 2.4, attack: 0.018, release: 0.2 });
    this.tone.connect(rumble).connect(gain(0.68)).connect(glue).connect(this.out).connect(out);
    this.duck = { pad: gain(1), bass: gain(1) };
    for (const name of ['drums', 'folk', 'bass', 'pad', 'arp', 'strings', 'lead'] as const) {
      this.bus[name] = gain(0);
      if (name === 'pad' || name === 'bass') this.bus[name].connect(this.duck[name]).connect(this.tone);
      else this.bus[name].connect(this.tone);
    }

    // A wooden hall, and an echo on the dotted eighth.
    const seconds = 1.7,
      rate = ctx.sampleRate,
      room = ctx.createBuffer(2, Math.floor(rate * seconds), rate);
    for (let c = 0; c < 2; c++) {
      const data = room.getChannelData(c);
      let low = 0;
      for (let i = 0; i < data.length; i++) {
        const t = i / rate;
        low += (Math.random() * 2 - 1 - low) * (0.5 - 0.24 * (t / seconds));
        data[i] = low * Math.exp(-t * 3.9) * Math.min(1, t / 0.012);
      }
    }
    this.hall = gain(0.5);
    this.hall.connect(new ConvolverNode(ctx, { buffer: room })).connect(this.tone);
    this.echo = gain(0.4);
    const left = new DelayNode(ctx, { delayTime: 0.4, maxDelayTime: 1.2 }),
      right = new DelayNode(ctx, { delayTime: 0.4, maxDelayTime: 1.2 }),
      soft = new BiquadFilterNode(ctx, { type: 'lowpass', frequency: 2600 }),
      again = gain(0.34);
    this.delays = [left, right];
    this.echo.connect(soft).connect(left).connect(right).connect(again).connect(soft);
    left.connect(new StereoPannerNode(ctx, { pan: -0.65 })).connect(this.tone);
    right.connect(new StereoPannerNode(ctx, { pan: 0.65 })).connect(this.tone);
    this.bus.strings.connect(this.hall);
    this.bus.folk.connect(new GainNode(ctx, { gain: 0.35 })).connect(this.hall);
    this.bus.lead.connect(this.hall);
    this.bus.lead.connect(this.echo);
    this.bus.arp.connect(this.echo);

    // Four sustained voices, each two detuned oscillators, glide from chord to chord.
    this.padTone = new BiquadFilterNode(ctx, { type: 'lowpass', frequency: 500, Q: 0.7 });
    this.padTone.connect(this.bus.pad);
    this.bus.pad.connect(new GainNode(ctx, { gain: 0.5 })).connect(this.hall);
    for (let v = 0; v < 4; v++) {
      const place = new StereoPannerNode(ctx, { pan: [-0.6, 0.25, -0.25, 0.6][v] });
      place.connect(this.padTone);
      this.voices.push(
        [-6, 7].map((detune) => {
          const o = new OscillatorNode(ctx, { type: 'sawtooth', detune, frequency: hertz(CHORDS.Dm[1][v]) });
          o.connect(new GainNode(ctx, { gain: 0.11 })).connect(place);
          return o;
        }),
      );
    }

    // The melody: something between a bamboo flute and a two-string fiddle.
    const level = gain(0),
      shake = gain(0),
      body = new BiquadFilterNode(ctx, { type: 'lowpass', frequency: 3600, Q: 0.7 }),
      nose = new BiquadFilterNode(ctx, { type: 'peaking', frequency: 1500, Q: 0.9, gain: 7 }),
      tremble = new OscillatorNode(ctx, { frequency: 5.4 }),
      oscs = (['sawtooth', 'triangle'] as const).map((type, k) => {
        const o = new OscillatorNode(ctx, { type, frequency: 440, detune: k * 4 });
        o.connect(new GainNode(ctx, { gain: k ? 0.42 : 0.3 })).connect(body);
        shake.connect(o.detune);
        return o;
      });
    tremble.connect(shake);
    body.connect(nose).connect(level).connect(this.bus.lead);
    this.lead = { oscs, level, shake };
    this.sources = [...this.voices.flat(), ...oscs, tremble];
  }


  private read(song: Song) {
    return { riff: bars(song.riff), answer: bars(song.answer), hook: bars(song.hook), walk: bars(song.walk) };
  }

  /** Build the instruments a few at a time, so that nothing stutters. */
  load() {
    return (this.loaded ??= (async () => {
      const { ctx } = this,
        rate = ctx.sampleRate,
        keep = (data: Float32Array<ArrayBuffer>) => {
          const b = ctx.createBuffer(1, data.length, rate);
          b.copyToChannel(data, 0);
          return b;
        },
        rest = () => new Promise((r) => setTimeout(r));
      for (const [n, semitones] of MODE.entries()) {
        this.strings[n] = keep(pluck(rate, D3 * 2 ** (semitones / 12)));
        await rest();
      }
      for (const name of HITS) {
        this.hits.set(name, keep(sound(name, rate)));
        await rest();
      }
      this.ready = true;
    })());
  }

  // ------------------------------------------------------------ single notes

  private play(buffer: AudioBuffer | undefined, to: AudioNode, at: number, loud: number, rate = 1, pan = 0) {
    if (!buffer || loud <= 0) return;
    const { ctx } = this,
      s = new AudioBufferSourceNode(ctx, { buffer, playbackRate: rate }),
      g = new GainNode(ctx, { gain: loud });
    s.connect(g);
    if (pan) g.connect(new StereoPannerNode(ctx, { pan })).connect(to);
    else g.connect(to);
    s.start(Math.max(ctx.currentTime, at));
    return s;
  }

  private hit(name: Hit, bus: Bus, at: number, loud: number, pan = 0, rate = 1) {
    return this.play(this.hits.get(name), this.bus[bus], at, loud * (0.93 + Math.random() * 0.14), rate, pan);
  }

  private get tuning() {
    return 2 ** ((this.song.key + this.shift) / 12);
  }

  /** One string, sometimes with a grace note or the trembling left hand. */
  private string(n: number, at: number, loud: number, ornament = 0) {
    const s = this.play(this.strings[n], this.bus.strings, at, loud, this.tuning, (n / MODE.length - 0.5) * 0.7);
    if (!s || !ornament) return;
    if (ornament === 1) {
      for (let k = 0; k < 9; k++) s.playbackRate.setValueAtTime(this.tuning * (1 + (k % 2 ? 0.012 : -0.007) * (1 - k / 10)), at + 0.2 + k * 0.075);
    } else this.play(this.strings[Math.max(0, n - 1)], this.bus.strings, at - 0.062, loud * 0.5, this.tuning, 0.1);
  }

  // ------------------------------------------------------------ the band

  /** Decide at each bar line who plays. */
  private arrange(bar: number, part: string) {
    const e = this.energy,
      { night } = this.wish,
      was = this.on;
    this.on = {
      beat: e < 0.34 ? 0 : e < 0.47 || (part === 'C' && bar % 8 < 6) ? 1 : 2,
      bass: e > 0.3 && !(part === 'C' && bar % 8 < 4),
      folk: e < 0.24 ? 0 : e < 0.55 ? 1 : 2,
      hats: e < 0.45 ? 0 : e < 0.7 ? 1 : 2,
      arp: e > (night ? 0.42 : 0.6),
      lead: e > 0.56 && part === 'B',
      big: e > 0.8,
    };
    const { bus } = this,
      set = (name: Bus, value: number, soft = 0.35) => bus[name].gain.setTargetAtTime(value, this.next, soft);
    set('drums', (0.16 + 0.34 * step01(e, 0.3, 0.85)) * (night ? 0.82 : 1));
    set('folk', (0.17 + 0.23 * step01(e, 0.2, 0.85)) * (part === 'C' ? 1.3 : 1));
    set('bass', 0.1 + 0.11 * step01(e, 0.3, 0.85));
    set('pad', (0.17 + 0.05 * step01(e, 0.2, 0.7)) * (night ? 1.3 : 1), 0.8);
    set('arp', 0.62 * step01(e, night ? 0.36 : 0.5, 0.9), 0.6);
    set('strings', 0.44 + 0.46 * step01(e, 0.15, 0.7));
    set('lead', 0.3 + 0.16 * step01(e, 0.55, 0.95));
    this.padTone.frequency.setTargetAtTime(420 + 2700 * step01(e, 0.15, 0.95) ** 1.3, this.next, 0.9);
    if (bar % 8 === 0 && this.on.beat > 1) {
      this.hit('crash', 'drums', this.next, 0.34, 0.2);
      if (part === 'B') this.hit('jing', 'folk', this.next, 0.5);
    } else if (this.on.beat > was.beat) this.hit('crash', 'drums', this.next, 0.26, -0.2);
    // The air swells in the last bar before a refrain.
    if (bar % 8 === 7 && this.on.beat > 1 && FORM[(Math.floor(bar / 8) + 1) % FORM.length] === 'B') this.hit('rise', 'drums', this.next, 0.2 + 0.2 * e);
  }

  private chord(name: ChordName, at: number) {
    const [, voices] = CHORDS[name];
    voices.forEach((midi, v) => {
      for (const o of this.voices[v]) o.frequency.setTargetAtTime(hertz(midi) * this.tuning, at, 0.035);
    });
  }

  private sing(n: number, at: number, long: number) {
    const { oscs, level, shake } = this.lead,
      f = D3 * 2 ** (MODE[n] / 12) * this.tuning;
    for (const o of oscs) o.frequency.setTargetAtTime(f, at - 0.012, 0.022);
    level.gain.setTargetAtTime(0.34, at, 0.035);
    level.gain.setTargetAtTime(0.24, at + 0.18, 0.2);
    level.gain.setTargetAtTime(0, at + long * 0.9, 0.06);
    shake.gain.setTargetAtTime(3, at, 0.02);
    shake.gain.setTargetAtTime(long > 0.4 ? 26 : 6, at + 0.22, 0.12);
  }

  /** Everything that sounds on one sixteenth. */
  private sixteenth(at: number, beat: number) {
    const { step, song, parts, on, energy: e } = this,
      s = step % 16,
      bar = Math.floor(step / 16),
      part = FORM[Math.floor(bar / 8) % FORM.length],
      refrain = part === 'B' && e > 0.34,
      line = refrain || e < 0.24 ? song.refrain : song.verse,
      name = line[bar % 4],
      [root, voices] = CHORDS[name],
      fill = bar % 8 === 7 && on.beat > 0,
      lay = 0.006 * (s % 4 === 2 ? 1 : 0),
      // Strings that rub against the chord give way to a neighbour: F over its E, low A under its B flat.
      fit = (n: number) => ((name === 'C' || name === 'Am') && n % 5 === 1 ? n + 1 : name === 'Bb' && n === 3 ? 1 : n);
    if (s === 0) this.chord(name, at);

    // Drums: a pulse at first, then four to the floor.
    if (on.beat === 1) {
      if (s === 0 || s === 10) this.kick(at, 0.55);
      if (s === 8) this.hit('snare', 'drums', at, 0.5);
    } else if (on.beat === 2) {
      if (s % 4 === 0 && !(fill && s === 12)) this.kick(at, s ? 0.6 : 0.68);
      if ((bar % 4 === 1 && s === 10) || (bar % 4 === 3 && s === 7)) this.kick(at, 0.4);
      if (s === 4 || s === 12) this.hit('snare', 'drums', at, 0.95);
      if (fill && s > 9) this.hit(s % 2 ? 'deok' : 'snare', s % 2 ? 'folk' : 'drums', at, 0.3 + (s - 9) * 0.05, s % 2 ? 0.4 : 0);
    }
    if (on.hats) {
      if (s % 4 === 2) this.hit('open', 'drums', at + lay, 0.26, 0.25);
      else if (s % 2 === 0) this.hit('hat', 'drums', at, 0.2, 0.25);
      if (on.hats > 1) this.hit('shaker', 'drums', at + lay, s % 2 ? 0.14 : 0.1, -0.35);
    }
    if (on.big && (s === 0 || s === 11)) this.hit('buk', 'folk', at, s ? 0.5 : 0.8);

    // Janggu and gongs.
    if (on.folk) {
      const mark = JANGGU[bar % 2][s],
        loud = on.folk > 1 ? 1 : 0.75;
      if (mark === 'D' || mark === 'k') this.hit('kung', 'folk', at, 0.5 * loud, -0.3);
      if (mark === 'D' || mark === 't') this.hit('deok', 'folk', at + (mark === 'D' ? 0.004 : 0), 0.62 * loud, 0.4);
      else if (on.folk > 1 && s % 2 && Math.random() < 0.34) this.hit('deok', 'folk', at, 0.2, 0.4);
      if ((part === 'C' && bar % 8 > 3) || fill) for (const k of [0, 1]) if (s > 11) this.hit('deok', 'folk', at + (k * beat) / 8, 0.2 + (s - 11) * 0.04, 0.35);
      if (on.big || (part === 'C' && e > 0.5)) {
        if (s % 4 === 0) this.hit('gwari', 'folk', at, s === 0 ? 0.15 : 0.1, 0.5);
        else if (s % 4 === 2) this.hit('mute', 'folk', at, 0.09, 0.5);
      }
    }

    // Bass.
    if (on.bass) {
      const walk = parts.walk[bar % 2][s];
      let note = -99;
      // The walk is written for a minor chord; over major ones it bends to stay in the key.
      const bent = name === 'Dm' || name === 'Gm' || name === 'Am' ? walk : walk === 3 ? 4 : walk === 10 ? 9 : walk === 5 && name === 'Bb' ? 7 : walk;
      if (refrain && on.beat > 1) note = s % 2 ? -99 : s % 8 === 6 ? 12 : s === 14 ? 7 : 0;
      else if (walk >= 0) note = bent;
      if (note > -99) this.play(this.hits.get('bass'), this.bus.bass, at, s % 4 ? 0.6 : 0.72, 2 ** ((root + note - 38) / 12) * this.tuning);
    }

    // Glassy runs through the chord.
    if (on.arp) {
      const order = [0, 2, 1, 3, 2, 3, 1, 2],
        voice = voices[order[(s + bar * 2) % 8]],
        midi = (voice === 58 ? 65 : voice) + (s % 8 > 4 ? 12 : 0) + (e > 0.86 && s % 4 === 3 ? 12 : 0);
      if (s % 2 === 0 || e > 0.72) this.play(this.hits.get('pick'), this.bus.arp, at + lay, s % 4 ? 0.36 : 0.52, 2 ** ((midi - 62) / 12) * this.tuning, s % 2 ? 0.55 : -0.55);
    }

    // Gayageum: the riff in the verse, fragments behind the melody, a free line when standing still.
    if (e < 0.24) {
      if (s === 0) this.string([0, 3, 1, 2][bar % 4], at, 0.55);
      const phrase = refrainOf(parts.hook, bar, s);
      if (phrase >= 0 && !(bar % 4 === 3 && s > 8)) this.string(fit(phrase), at + (Math.random() - 0.5) * 0.02, 0.5, s % 8 === 0 ? 1 : Math.random() < 0.25 ? 2 : 0);
    } else if (part === 'C') {
      // Rolling over two strings, rising towards the refrain.
      const top = 5 + Math.floor((bar % 8) * 0.7);
      if (s % 2 === 0 || bar % 8 > 5) this.string(fit(s % 4 ? top - 2 : top), at, s % 4 ? 0.24 : 0.4);
      if (s === 0) this.string(0, at, 0.4);
    } else {
      const source = Math.floor(bar / 2) % 4 === 3 ? parts.answer : parts.riff,
        n = source[bar % 2][s];
      if (n >= 0 && !(refrain && s % 4 === 2)) this.string(fit(n), at, (refrain ? 0.32 : 0.5) + (s === 0 ? 0.1 : 0), bar % 4 === 3 && s === 12 ? 1 : Math.random() < 0.08 ? 2 : 0);
      if (s === 0 && !refrain) this.string(fit(Math.max(0, n - 5)), at, 0.34);
    }

    // The melody of the refrain, doubled by the strings an octave below when it matters.
    if (on.lead) {
      const now = refrainOf(parts.hook, bar, s);
      if (now >= 0) {
        let long = 1;
        while (long < 12 && refrainOf(parts.hook, bar, s + long) < 0 && s + long < 16) long++;
        this.sing(now, at, (long * beat) / 4);
        this.string(fit(Math.max(0, now - 5)), at, 0.4);
        if (e > 0.75) this.string(now, at, 0.34);
      }
    }
  }

  private kick(at: number, loud: number) {
    this.hit('kick', 'drums', at, loud);
    for (const [name, deep] of [['pad', 0.45], ['bass', 0.7]] as const) {
      const g = this.duck[name].gain;
      g.setTargetAtTime(deep, at, 0.006);
      g.setTargetAtTime(1, at + 0.05, 0.085);
    }
  }

  /** Answer to something that happened on the road, on the next eighth. */
  private flourish(kind: 'pass' | 'open', at: number) {
    if (kind === 'pass') {
      for (let k = 0; k < 8; k++) this.string(4 + k, at + k * 0.034, 0.3 + k * 0.03);
      this.hit('gwari', 'folk', at + 0.27, 0.34, 0.4);
      this.hit('crash', 'drums', at + 0.27, 0.3, 0.3);
    } else {
      this.hit('crash', 'drums', at, 0.42);
      this.hit('jing', 'folk', at, 0.6);
      this.hit('buk', 'folk', at, 0.9);
    }
  }

  // ------------------------------------------------------------ the clock

  /** Put everything up to a moment from now on the calendar. Called about ten times a second. */
  tick() {
    const { ctx } = this,
      now = ctx.currentTime;
    if (!this.ready) return;
    if (!this.awake) {
      this.awake = true;
      for (const s of this.sources) s.start();
    }
    if (this.next < now) this.next = now + 0.06;
    while (this.next < now + LOOKAHEAD) {
      const beat = 60 / (this.song.tempo * (this.wish.night ? 0.94 : 1)),
        s = this.step % 16,
        bar = Math.floor(this.step / 16);
      if (s === 0) {
        if (SONGS[this.wish.course] !== this.song) {
          this.song = SONGS[this.wish.course];
          this.parts = this.read(this.song);
        }
        // A new key after every full round keeps long drives fresh.
        if (bar % (8 * FORM.length) === 0) this.shift = [0, 2, -1, 3][Math.floor(bar / (8 * FORM.length)) % 4];
        for (const d of this.delays) d.delayTime.setValueAtTime(beat * 0.75, this.next);
        this.arrange(bar, FORM[Math.floor(bar / 8) % FORM.length]);
      }
      // Quick to rise, slow to settle.
      const goal = Math.min(1, this.wish.energy + this.wild);
      this.energy += (goal - this.energy) * (goal > this.energy ? 0.075 : 0.04);
      this.wild *= 0.985;
      // Off-beats lean back a little.
      this.sixteenth(this.next + (s % 2 ? beat * 0.022 : 0), beat);
      if (s % 2 === 0 && this.pending.length) this.flourish(this.pending.shift()!, this.next);
      this.next += beat / 4;
      this.step++;
    }
  }

  /** Tell the band how the drive feels. */
  feel(mood: Mood) {
    this.wish = mood;
    if (mood.tunnel !== this.wasIn) {
      this.wasIn = mood.tunnel;
      // Muffled inside; everything opens at the far end.
      this.tone.frequency.setTargetAtTime(mood.tunnel ? 760 : 17000, this.ctx.currentTime, mood.tunnel ? 0.35 : 0.12);
      if (!mood.tunnel && this.energy > 0.3) this.pending.push('open');
    }
  }

  /** An overtaking manoeuvre has succeeded. */
  passed() {
    this.wild = Math.min(0.14, this.wild + 0.1);
    if (this.level && this.pending.length < 1) this.pending.push('pass');
  }

  set(level: number) {
    this.level = level;
    this.out.gain.setTargetAtTime(level, this.ctx.currentTime, level ? 0.25 : 0.12);
    if (level > 0 && !this.timer) {
      this.load();
      this.timer = window.setInterval(() => this.tick(), 95);
    } else if (level === 0 && this.timer) {
      clearInterval(this.timer);
      this.timer = 0;
    }
  }
}

const refrainOf = (hook: number[][], bar: number, s: number) => (s > 15 ? hook[(bar + 1) % 4][s - 16] : hook[bar % 4][s]);
