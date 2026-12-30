import { BufferAttribute, BufferGeometry, Mesh, ShaderMaterial, Vector2 } from 'three';
import { FRAGMENT_LIB, shared } from '../engine/shading';
import type { P3 } from './soup';

/** Hanging cables drawn as ribbons that never get thinner than a pixel; they fade instead. */
export class WireSoup {
  private a: number[] = [];
  private b: number[] = [];
  private r: number[] = [];
  private i: number[] = [];

  get empty() {
    return !this.i.length;
  }

  add(from: P3, to: P3, sag: number, radius: number, parts = 8) {
    let last = from;
    for (let k = 1; k <= parts; k++) {
      const t = k / parts,
        p: P3 = [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t - 4 * sag * t * (1 - t), from[2] + (to[2] - from[2]) * t],
        o = this.r.length / 2;
      for (const [end, side] of [[0, -1], [0, 1], [1, 1], [1, -1]]) {
        this.a.push(...last, end);
        this.b.push(...p);
        this.r.push(radius, side);
      }
      this.i.push(o, o + 1, o + 2, o, o + 2, o + 3);
      last = p;
    }
  }

  mesh(material: ShaderMaterial) {
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array(this.a.filter((_, i) => i % 4 !== 3)), 3));
    g.setAttribute('aFrom', new BufferAttribute(new Float32Array(this.a), 4));
    g.setAttribute('aTo', new BufferAttribute(new Float32Array(this.b), 3));
    g.setAttribute('aSize', new BufferAttribute(new Float32Array(this.r), 2));
    g.setIndex(this.i);
    g.computeBoundingSphere();
    const m = new Mesh(g, material);
    m.renderOrder = 4;
    m.name = 'wires';
    m.matrixAutoUpdate = false;
    return m;
  }
}

export const screenSize = { value: new Vector2(1280, 720) };

export const wireMaterial = () =>
  new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { ...shared, uScreen: screenSize },
    vertexShader: /* glsl */ `
      attribute vec4 aFrom; attribute vec3 aTo; attribute vec2 aSize;
      uniform vec2 uScreen; varying float vAlpha; varying vec3 vWorld;
      void main(){
        vec4 a = projectionMatrix*viewMatrix*vec4(aFrom.xyz,1.), b = projectionMatrix*viewMatrix*vec4(aTo,1.);
        vec4 c = mix(a,b,aFrom.w);
        vec2 d = (b.xy/max(b.w,.01)-a.xy/max(a.w,.01))*uScreen;
        vec2 n = normalize(vec2(-d.y,d.x)+1e-5);
        float px = aSize.x*projectionMatrix[1][1]*uScreen.y/max(c.w,.1);
        float wide = max(px,1.15);
        vAlpha = clamp(px/wide,.0,1.)*.92;
        if (a.w<.1||b.w<.1) vAlpha = 0.;
        c.xy += n*aSize.y*wide/uScreen*c.w;
        vWorld = mix(aFrom.xyz,aTo,aFrom.w);
        gl_Position = c;
      }`,
    fragmentShader: `varying float vAlpha;\n${FRAGMENT_LIB}\nvoid main(){ gl_FragColor = vec4(aerial(uMist*.05,vWorld),vAlpha); }`,
  });
