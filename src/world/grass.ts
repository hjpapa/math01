import {
  BufferAttribute,
  BufferGeometry,
  DoubleSide,
  Group,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  Mesh,
  MeshLambertMaterial,
  Sphere,
  Vector3,
  type Texture,
} from 'three';
import { hash2, noise2 } from '../engine/noise';
import type { Quality } from '../engine/quality';
import { shade } from '../engine/shading';
import { isUrbanStyle } from '../game/route';
import type { Ground } from './ground';
import { Cover, type Season } from './pack';
import type { Terrain } from './terrain';
import { Cell } from './trees';

const PLOT = 12;

type RGB = [number, number, number];
const TONES: Record<Season, { live: RGB[]; dry: RGB[]; dryness: number }> = {
  spring: { live: [[0.09, 0.15, 0.028], [0.11, 0.165, 0.035]], dry: [[0.3, 0.25, 0.13]], dryness: 0.4 },
  summer: { live: [[0.045, 0.085, 0.018], [0.06, 0.105, 0.022], [0.075, 0.11, 0.028]], dry: [[0.2, 0.18, 0.08]], dryness: 0.08 },
  autumn: { live: [[0.1, 0.105, 0.03], [0.14, 0.125, 0.04]], dry: [[0.36, 0.28, 0.14], [0.28, 0.21, 0.1]], dryness: 0.6 },
  winter: { live: [[0.2, 0.165, 0.09]], dry: [[0.33, 0.27, 0.17], [0.26, 0.21, 0.13]], dryness: 1 },
};

interface Plot {
  mesh?: Mesh;
}

/** Tufts, silver grass and wild flowers in a ring around the car. */
export class Grass {
  readonly group = new Group();
  private plots = new Map<string, Plot>();
  private material: MeshLambertMaterial;
  private base: BufferGeometry;

  constructor(
    plants: Texture,
    private ground: Ground,
    private terrain: Terrain,
    private season: Season,
    private quality: Quality,
  ) {
    this.group.name = 'grass';
    const position: number[] = [],
      normal: number[] = [],
      uv: number[] = [],
      index: number[] = [];
    for (let k = 0; k < 2; k++) {
      const a = (k * Math.PI) / 2 + 0.4,
        c = Math.cos(a) / 2,
        s = Math.sin(a) / 2;
      position.push(-c, 0, -s, c, 0, s, c, 1, s, -c, 1, -s);
      normal.push(-c, 1, -s, c, 1, s, c, 1.4, s, -c, 1.4, -s);
      uv.push(0, 0, 1, 0, 1, 1, 0, 1);
      index.push(4 * k, 4 * k + 1, 4 * k + 2, 4 * k, 4 * k + 2, 4 * k + 3);
    }
    this.base = new BufferGeometry();
    this.base.setAttribute('position', new BufferAttribute(new Float32Array(position), 3));
    this.base.setAttribute('normal', new BufferAttribute(new Float32Array(normal), 3));
    this.base.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2));
    this.base.setIndex(index);
    const reach = quality.grass;
    this.material = shade(new MeshLambertMaterial({ map: plants, side: DoubleSide, alphaTest: 0.35, alphaToCoverage: quality.samples > 0 }), {
      id: 'grass',
      leaf: 0.8,
      sheltered: true,
      uniforms: { uReach: { value: reach } },
      vertex: (s) =>
        s
          .replace(
            '#include <common>',
            `#include <common>
            attribute vec4 aAt;
            attribute vec4 aLook;
            attribute vec3 aTone;
            uniform float uTime;
            uniform float uReach;
            uniform vec4 uWeather;
            varying vec3 vTone;
            varying float vUp;`,
          )
          .replace(
            '#include <uv_vertex>',
            `#include <uv_vertex>
            vMapUv = vec2((mod(aLook.x,4.)+.006+uv.x*.988)*.25,(floor(aLook.x/4.)+1.-.006-uv.y*.982)*.25);`,
          )
          .replace(
            '#include <begin_vertex>',
            `float turn = aAt.w, size = aLook.y;
            vec3 rootWorld = (modelMatrix*vec4(aAt.xyz,1.)).xyz;
            // Tufts sink into the ground at the edge of the ring instead of popping.
            size *= 1.-smoothstep(uReach*.7,uReach,distance(rootWorld.xz,cameraPosition.xz));
            vec3 transformed = vec3(position.x*cos(turn)-position.z*sin(turn),position.y,position.x*sin(turn)+position.z*cos(turn));
            transformed *= vec3(size*aLook.z,size,size*aLook.z);
            float gust = sin(uTime*1.7+rootWorld.x*.35+rootWorld.z*.22)*.6+sin(uTime*4.3+rootWorld.x*1.7)*.25;
            transformed.xz += vec2(.8,.45)*gust*position.y*position.y*size*.12*uWeather.z;
            transformed += aAt.xyz;
            vTone = aTone; vUp = position.y;`,
          ),
      fragment: (s) =>
        s
          .replace('float skyOpen', 'varying vec3 vTone;\nvarying float vUp;\nfloat skyOpen')
          .replace(
            '#include <map_fragment>',
            `#include <map_fragment>
            float l = dot(diffuseColor.rgb,vec3(.3,.59,.11));
            float pale = smoothstep(.16,.42,l);
            diffuseColor.rgb = mix(vTone*l*11.5,diffuseColor.rgb,pale*.85)*(.34+.78*vUp);
            diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.75,.8,.86),uWeather.y*smoothstep(.45,.95,vUp)*.8);`,
          )
          .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize(vNormal);'),
    });
  }

  private grow(cx: number, cz: number): Plot {
    const { ground, terrain, quality } = this,
      x0 = cx * PLOT,
      z0 = cz * PLOT,
      tones = TONES[this.season],
      at: number[] = [],
      look: number[] = [],
      tone: number[] = [],
      tries = Math.round(230 * quality.grassDensity);
    let low = 1e9,
      high = -1e9;
    for (let i = 0; i < tries; i++) {
      const x = x0 + hash2(cx * 311 + i, cz * 173) * PLOT,
        z = z0 + hash2(cz * 197 + i, cx * 127 + 5) * PLOT,
        dice = hash2(i + cx * 7, cz * 13 + i * 3),
        near = ground.passes(x, z)[0],
        kind = ground.cover(x, z);
      if (kind === Cover.Water || (near && near.profile.span)) continue;
      const town = near && isUrbanStyle(near.profile.style),
        edge = near ? near.out : 99;
      if (edge < (town ? 4.1 : 0.85)) continue;
      if (edge > 4 && !terrain.fertile(x, z)) continue;
      const shore = ground.shore(x, z);
      if (shore < 0.4) continue;
      const wood = kind === Cover.Broadleaf || kind === Cover.Conifer,
        patch = noise2(x * 0.13, z * 0.13);
      let want = wood ? 0.3 : kind === Cover.Built ? 0.3 : kind === Cover.Rock ? 0.18 : kind === Cover.Field ? 0.55 : 0.92;
      if (edge < 4) want = Math.max(want, 0.62) * (edge < 1.6 ? 0.55 : 1);
      const mown = kind === Cover.Lawn || ground.mown(x, z);
      if (dice > want * (0.45 + 0.9 * patch)) continue;
      if (mown && dice > 0.3) continue;
      const h = ground.height(x, z),
        cut = ground.cutting(x, z);
      if (cut > 0.4 && dice > 0.25) continue;
      const verge = edge < 4 ? 0.55 + edge * 0.12 : 1,
        wild = hash2(i * 3 + 1, cx + cz * 31),
        plume = !mown && (shore < 30 || patch > 0.72) && wild > 0.5 && edge > 1.7;
      let cell: Cell = Cell.Grass,
        size = (0.3 + 0.42 * hash2(cz + i, i)) * verge * (0.75 + 0.6 * patch);
      if (plume) {
        cell = Cell.SilverGrass;
        size = 0.95 + 0.7 * dice;
      } else if (this.season !== 'winter' && wild > 0.93 && !wood) {
        cell = Cell.Flowers;
        size = 0.42 + 0.2 * dice;
      }
      if (mown) size *= cell === Cell.Flowers ? 0.6 : 0.32;
      const dry = hash2(i, cx * 3 + cz) < tones.dryness,
        list = dry ? tones.dry : tones.live,
        c = list[Math.floor(hash2(i + 9, cz) * list.length)],
        v = 0.8 + 0.45 * hash2(cx + i, 3);
      at.push(x - x0, h - 0.04, z - z0, hash2(i, 77) * 6.283);
      look.push(cell, size, cell === Cell.SilverGrass ? 0.95 : 1.5, 0);
      tone.push(Math.min(255, c[0] * v * 255), Math.min(255, c[1] * v * 255), Math.min(255, c[2] * v * 255));
      low = Math.min(low, h);
      high = Math.max(high, h);
    }
    const count = at.length / 4;
    if (!count) return {};
    const g = new InstancedBufferGeometry();
    for (const k of ['position', 'normal', 'uv']) g.setAttribute(k, this.base.getAttribute(k));
    g.setIndex(this.base.getIndex());
    g.setAttribute('aAt', new InstancedBufferAttribute(new Float32Array(at), 4));
    g.setAttribute('aLook', new InstancedBufferAttribute(new Float32Array(look), 4));
    g.setAttribute('aTone', new InstancedBufferAttribute(new Uint8Array(tone), 3, true));
    g.instanceCount = count;
    g.boundingSphere = new Sphere(new Vector3(PLOT / 2, (low + high) / 2 + 0.5, PLOT / 2), PLOT * 0.75 + (high - low) / 2 + 1);
    const mesh = new Mesh(g, this.material);
    mesh.position.set(x0, 0, z0);
    mesh.updateMatrix();
    mesh.matrixAutoUpdate = false;
    mesh.receiveShadow = true;
    mesh.name = 'grass';
    this.group.add(mesh);
    return { mesh };
  }

  update(eye: Vector3, budget: number) {
    const start = performance.now(),
      reach = this.quality.grass,
      cx = Math.floor(eye.x / PLOT),
      cz = Math.floor(eye.z / PLOT),
      n = Math.ceil(reach / PLOT),
      wait: [number, number, number][] = [];
    for (let r = -n; r <= n; r++)
      for (let c = -n; c <= n; c++) {
        const d = Math.hypot((cx + c + 0.5) * PLOT - eye.x, (cz + r + 0.5) * PLOT - eye.z);
        if (d < reach + 4 && !this.plots.has(cx + c + ',' + (cz + r))) wait.push([d, cx + c, cz + r]);
      }
    wait.sort((a, b) => a[0] - b[0]);
    let left = wait.length;
    for (const [, c, r] of wait) {
      this.plots.set(c + ',' + r, this.grow(c, r));
      left--;
      if (performance.now() - start > budget) break;
    }
    for (const [k, p] of this.plots) {
      const [c, r] = k.split(',').map(Number);
      if (Math.hypot((c + 0.5) * PLOT - eye.x, (r + 0.5) * PLOT - eye.z) > reach + 30) {
        if (p.mesh) {
          p.mesh.geometry.dispose();
          this.group.remove(p.mesh);
        }
        this.plots.delete(k);
      }
    }
    return left > 0;
  }

  dispose() {
    this.group.removeFromParent();
    for (const p of this.plots.values()) p.mesh?.geometry.dispose();
    this.base.dispose();
    this.material.dispose();
  }
}
