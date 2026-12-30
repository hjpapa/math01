import {

  BufferGeometry,
  Color,
  DynamicDrawUsage,
  InstancedBufferAttribute,
  InstancedMesh,
  Matrix4,
  PlaneGeometry,
  ShaderMaterial,
  Vector3,
  AdditiveBlending,
  type Scene,
} from 'three';
import { noise2 } from '../engine/noise';
import { FRAGMENT_LIB, shared } from '../engine/shading';
import { inTunnel, roadFrame } from '../game/route';
import type { Drive } from '../game/drive';
import { Board, SURFACES, vehicleMaterial } from './finish';
import { buildModel, flatten, type Kind, type Model } from './shell';

const UP = new Vector3(0, 1, 0);

export interface Lights {
  on: boolean;
  brake: boolean;
  /** −1 left, 1 right, 2 both. */
  turn: number;
  reverse: boolean;
  /** Extra brightness of flashed headlights. */
  flash?: number;
}

/** All vehicles of one kind, drawn together. */
class Batch {
  readonly mesh: InstancedMesh;
  readonly model: Model;
  private tone: InstancedBufferAttribute;
  private light: InstancedBufferAttribute;
  private board: InstancedBufferAttribute;
  private motion: InstancedBufferAttribute;
  private body: InstancedBufferAttribute;
  count = 0;

  constructor(kind: Kind, detail: number, material: ReturnType<typeof vehicleMaterial>['material'], size: number) {
    this.model = buildModel(kind, detail);
    const g = flatten(this.model, SURFACES);
    this.tone = new InstancedBufferAttribute(new Float32Array(size * 3), 3);
    this.light = new InstancedBufferAttribute(new Float32Array(size * 4), 4);
    this.board = new InstancedBufferAttribute(new Float32Array(size * 4), 4);
    this.motion = new InstancedBufferAttribute(new Float32Array(size * 2), 2);
    this.body = new InstancedBufferAttribute(new Float32Array(size * 3), 3);
    for (const [name, a] of [
      ['iTone', this.tone],
      ['iLight', this.light],
      ['iBoard', this.board],
      ['iMotion', this.motion],
      ['iBody', this.body],
    ] as const) {
      a.setUsage(DynamicDrawUsage);
      g.setAttribute(name, a);
    }
    this.mesh = new InstancedMesh(g, material, size);
    this.mesh.instanceMatrix.setUsage(DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = this.mesh.receiveShadow = true;
    this.mesh.name = 'vehicle-' + kind;
    this.mesh.count = 0;
  }

  put(matrix: Matrix4, color: Color, lights: Lights, plate: number, sign: number, art: number, roll: number, steer: number, pitch = 0, lean = 0, heave = 0) {
    const i = this.count++;
    if (i >= this.mesh.instanceMatrix.count) return;
    this.mesh.setMatrixAt(i, matrix);
    this.tone.setXYZ(i, color.r, color.g, color.b);
    this.light.setXYZW(i, +lights.on + (lights.flash ?? 0), +lights.brake, lights.turn, +lights.reverse);
    this.board.setXYZW(i, plate, sign, art, 0);
    this.motion.setXY(i, roll, steer);
    this.body.setXYZ(i, pitch, lean, heave);
  }

  flush() {
    this.mesh.count = Math.min(this.count, this.mesh.instanceMatrix.count);
    this.mesh.visible = this.mesh.count > 0;
    this.count = 0;
    for (const a of [this.mesh.instanceMatrix, this.tone, this.light, this.board, this.motion, this.body]) a.needsUpdate = true;
  }

  dispose() {
    this.mesh.geometry.dispose();
    this.mesh.dispose();
  }
}

/** Soft contact shadow and, at night, the pool of light in front of each vehicle. */
class Decals {
  readonly shadow: InstancedMesh;
  readonly pool: InstancedMesh;
  private n = 0;
  private m = 0;

  constructor(size: number) {
    const make = (g: BufferGeometry, body: string, additive: boolean) => {
      const material = new ShaderMaterial({
          transparent: true,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: -3,
          polygonOffsetUnits: -12,
          uniforms: { ...shared },
          vertexShader: /* glsl */ `varying vec2 q; varying vec3 vWorld; void main(){ q = uv*2.-1.; vec4 w = modelMatrix*instanceMatrix*vec4(position,1.); vWorld = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,
          fragmentShader: `varying vec2 q;\n${FRAGMENT_LIB}\nvoid main(){ ${body} }`,
        }),
        mesh = new InstancedMesh(g, material, size);
      if (additive) material.blending = AdditiveBlending;
      mesh.frustumCulled = false;
      mesh.count = 0;
      mesh.renderOrder = additive ? 4 : 3;
      return mesh;
    };
    const flat = new PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
    this.shadow = make(flat, 'vec2 d = max(abs(q)-vec2(.62,.80),0.)/vec2(.38,.20); float a = 1.-smoothstep(0.,1.,length(d)); gl_FragColor = vec4(0.,0.,0.,.86*a*a);', false);
    this.shadow.name = 'contact-shadow';
    // Nearest edge just ahead of the bumper, fading out about 26 m on.
    this.pool = make(
      flat.clone().translate(0, 0, -0.5),
      /* glsl */ `float z = q.y*.5+.5, w = mix(.42,1.,z); float s = exp(-q.x*q.x/(w*w)*3.4);
      float f = smoothstep(0.,.08,z)*pow(1.-z,1.6); gl_FragColor = vec4(vec3(1.,.93,.80)*s*f*uBeam.x*.0032*exp(-length(vWorld-cameraPosition)*.004),1.);`,
      true,
    );
    this.pool.name = 'headlight-pool';
  }

  put(matrix: Matrix4, width: number, length: number, lit: boolean) {
    const m = new Matrix4().copy(matrix),
      s = new Vector3(width * 1.42, 1, length * 1.18);
    m.multiply(new Matrix4().makeTranslation(0, 0.02, 0)).scale(s);
    this.shadow.setMatrixAt(this.n++, m);
    if (lit) {
      m.copy(matrix).multiply(new Matrix4().makeTranslation(0, 0.03, -length / 2 - 0.4)).scale(new Vector3(7.4, 1, 26));
      this.pool.setMatrixAt(this.m++, m);
    }
  }

  flush() {
    this.shadow.count = this.n;
    this.pool.count = this.m;
    this.n = this.m = 0;
    this.shadow.instanceMatrix.needsUpdate = this.pool.instanceMatrix.needsUpdate = true;
  }

  dispose() {
    for (const m of [this.shadow, this.pool]) {
      m.geometry.dispose();
      (m.material as ShaderMaterial).dispose();
      m.dispose();
    }
  }
}

const SIZE = 26;

/** The player's car and everyone else on the road. */
export class Fleet {
  private finish = vehicleMaterial();
  private batches = new Map<Kind, Batch>();
  private decals = new Decals(SIZE + 2);
  private hero?: Batch;
  private heroKind?: Kind;
  private heroTone = new Color();
  private roll = 0;
  private matrix = new Matrix4();
  private tones = new Map<number, Color>();
  private rolls = new WeakMap<object, number>();
  /** Lamps of nearby traffic for reflections on wet roads. */
  readonly beams: { position: Vector3; front: boolean; gap: number }[] = [];

  constructor(
    private scene: Scene,
    private detail: number,
  ) {
    scene.add(this.decals.shadow, this.decals.pool);
  }

  setCar(kind: Kind, paint: number) {
    this.heroTone.setHex(paint);
    if (this.heroKind === kind) return;
    if (this.hero) {
      this.scene.remove(this.hero.mesh);
      this.hero.dispose();
    }
    this.hero = new Batch(kind, Math.max(0.62, this.detail * 1.6), this.finish.material, 1);
    this.heroKind = kind;
    this.scene.add(this.hero.mesh);
  }

  setLight(night: boolean, exposure: number) {
    this.finish.setLight(night, exposure);
  }

  /** Build every kind of vehicle now rather than when the first one drives by. */
  warm() {
    for (const kind of ['taxi', 'porter', 'sedan', 'hatch', 'suv', 'bus', 'truck', 'van'] as const) this.batch(kind);
  }

  get size() {
    return this.hero!.model;
  }

  private batch(kind: Kind) {
    let b = this.batches.get(kind);
    if (!b) {
      this.batches.set(kind, (b = new Batch(kind, this.detail, this.finish.material, SIZE)));
      this.scene.add(b.mesh);
    }
    return b;
  }

  /** Place the player's car. */
  drive(matrix: Matrix4, drive: Drive, dt: number, lit: boolean, visible: boolean) {
    const { hero } = this;
    if (!hero) return;
    this.roll -= (drive.speed * dt) / hero.model.radius;
    if (visible)
      hero.put(
        matrix,
        this.heroTone,
        { on: lit, brake: drive.braking, turn: drive.signal ?? 0, reverse: drive.speed < 0 },
        Board.playerPlate,
        Board.busSign,
        Board.busArt,
        this.roll,
        -drive.steer * 0.38,
        drive.pitch,
        drive.roll,
        (noise2(drive.distance * 0.35, 3) - 0.5) * 0.012 * Math.min(1, Math.abs(drive.speed) / 20),
      );
    hero.flush();
    if (visible) this.decals.put(matrix, hero.model.width, hero.model.length, false);
  }

  /** Place the traffic around the car. */
  traffic(drive: Drive, dt: number, night: boolean, dim: boolean) {
    this.beams.length = 0;
    for (const v of drive.traffic.vehicles) {
      if (v.gap < -130 || v.gap > 620) continue;
      const kind = v.kind as Kind,
        b = this.batch(kind),
        { position, forward, right } = roadFrame(v.distance, v.direction < 0),
        heading = forward.multiplyScalar(v.direction).applyAxisAngle(UP, -v.yaw),
        roll = (this.rolls.get(v) ?? v.phase) - (v.speed * dt) / b.model.radius,
        lit = night || dim || inTunnel(v.distance);
      this.rolls.set(v, roll);
      position.addScaledVector(right, v.offset);
      this.matrix.lookAt(position, heading.clone().add(position), UP);
      this.matrix.setPosition(position);
      let tone = this.tones.get(v.color);
      if (!tone) this.tones.set(v.color, (tone = new Color(v.color)));
      const heavy = kind === 'bus' || kind === 'taxi' || kind === 'truck';
      b.put(
        this.matrix,
        tone,
        { on: lit, brake: v.braking, turn: v.signal, reverse: false, flash: v.flash && (v.flash * 3.2) % 1 > 0.42 ? 2.8 : 0 },
        heavy ? (kind === 'taxi' ? 5 : kind === 'bus' ? 4 : 6) : Math.floor(v.phase * 1.7) % 4,
        kind === 'taxi' ? Board.taxiSign : Board.busSign,
        kind === 'truck' ? Board.truckArt : Board.busArt,
        roll,
        -Math.max(-0.4, Math.min(0.4, v.yaw * 1.6)),
        v.braking && v.speed > 1 ? -0.013 : 0,
        -v.drift * 0.009,
        (noise2(v.distance * 0.3, v.phase) - 0.5) * 0.014,
      );
      this.decals.put(this.matrix, b.model.width, b.model.length, night);
      if (lit && Math.abs(v.gap) < 170) {
        const front = v.direction < 0 === v.gap > 0;
        this.beams.push({ position: position.clone().addScaledVector(heading, front ? 2.4 : -2.4).setY(position.y + 0.75), front, gap: v.gap });
      }
    }
  }

  flush() {
    for (const b of this.batches.values()) b.flush();
    this.decals.flush();
  }

  dispose() {
    for (const b of [...this.batches.values(), this.hero]) {
      if (!b) continue;
      this.scene.remove(b.mesh);
      b.dispose();
    }
    this.scene.remove(this.decals.shadow, this.decals.pool);
    this.decals.dispose();
    this.finish.material.map?.dispose();
    this.finish.material.dispose();
  }
}

