import {
  BufferAttribute,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  Mesh,
  ShaderMaterial,
  Vector3,
  type PerspectiveCamera,
  type Scene,
} from 'three';
import { stream } from '../engine/noise';
import { FRAGMENT_LIB, shared } from '../engine/shading';

/** Rain or snow in a box that travels with the camera; every drop is moved by the GPU. */
export class Precipitation {
  readonly mesh: Mesh<InstancedBufferGeometry, ShaderMaterial>;
  private drift = new Vector3();
  private velocity = new Vector3();
  private last = new Vector3();
  private seen = false;

  constructor(
    scene: Scene,
    private count: number,
  ) {
    const g = new InstancedBufferGeometry(),
      seeds = new Float32Array(count * 4),
      random = stream(77);
    for (let i = 0; i < seeds.length; i++) seeds[i] = random();
    g.setAttribute('position', new BufferAttribute(new Float32Array([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0]), 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    g.setAttribute('seed', new InstancedBufferAttribute(seeds, 4));
    this.mesh = new Mesh(
      g,
      new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: {
          ...shared,
          uDrift: { value: this.drift },
          uFall: { value: new Vector3() },
          uSnow: { value: 0 },
          uBox: { value: new Vector3(26, 14, 26) },
          uStrength: { value: 1 },
        },
        vertexShader: /* glsl */ `
          attribute vec4 seed;
          uniform vec3 uDrift, uFall, uBox;
          uniform float uSnow, uTime;
          varying vec2 q; varying vec3 vWorld; varying float vFade;
          void main(){
            q = vec2(position.x,position.y);
            vec3 p = seed.xyz*uBox+uDrift*(uSnow>.5?.75+.5*seed.w:.9+.2*seed.w);
            if (uSnow>.5) p += vec3(sin(uTime*(.7+seed.w)+seed.x*40.),0.,cos(uTime*(.6+seed.y)+seed.z*40.))*.32;
            p = mod(p-cameraPosition+uBox*.5,uBox)-uBox*.5+cameraPosition;
            vec3 toEye = normalize(cameraPosition-p);
            vec3 w;
            float near = length(cameraPosition-p);
            if (uSnow>.5){
              // Flakes smear into short dashes at speed.
              vec3 along = uFall*.010, s = normalize(cross(toEye,vec3(0.,1.,0.))), u = cross(s,toEye);
              float r = .008+.011*seed.w;
              w = p+s*position.x*r+(u*(position.y*2.-1.))*r+along*(position.y-.5);
            } else {
              vec3 along = uFall*.021;
              vec3 s = normalize(cross(along,toEye));
              w = p+s*position.x*.0022*(1.+near*.10)+along*(position.y-.5);
            }
            vFade = smoothstep(.5,1.5,near)*(1.-smoothstep(uBox.x*.36,uBox.x*.5,near));
            vWorld = w;
            gl_Position = projectionMatrix*viewMatrix*vec4(w,1.);
          }`,
        fragmentShader: /* glsl */ `
          varying vec2 q; varying float vFade;
          uniform float uSnow, uStrength;
          ${FRAGMENT_LIB}
          void main(){
            vec3 lit = uMist*(uSnow>.5?3.1:2.1)+uLamp*.10*localLight(vWorld).x+headlight(vWorld)*(uSnow>.5?.10:.045);
            // MSAA can evaluate a subpixel streak outside its quad. Extrapolated
            // coordinates must never make the blend weight negative.
            float shape = uSnow>.5
              ? 1.-smoothstep(.15,1.,length(vec2(q.x,q.y*2.-1.)))
              : max(0.,1.-q.x*q.x)*smoothstep(0.,.25,q.y)*(1.-smoothstep(.6,1.,q.y));
            gl_FragColor = vec4(lit,clamp(shape*vFade*uStrength*(1.-uInside),0.,1.));
          }`,
      }),
    );
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 6;
    this.mesh.name = 'precipitation';
    this.mesh.visible = false;
    scene.add(this.mesh);
  }

  set(kind: 'rain' | 'snow' | undefined) {
    const { uniforms } = this.mesh.material;
    this.mesh.visible = !!kind;
    uniforms.uSnow.value = kind === 'snow' ? 1 : 0;
    uniforms.uStrength.value = kind === 'snow' ? 1 : 0.42;
    uniforms.uBox.value.set(...(kind === 'snow' ? ([22, 13, 22] as const) : ([28, 15, 28] as const)));
    this.mesh.geometry.instanceCount = kind === 'snow' ? Math.round(this.count * 0.8) : this.count;
    this.seen = false;
  }

  update(camera: PerspectiveCamera, dt: number) {
    if (!this.mesh.visible) return;
    const snow = this.mesh.material.uniforms.uSnow.value > 0.5,
      fall = this.velocity.set(snow ? 0.9 : 1.6, snow ? -1.3 : -9.2, snow ? 0.5 : 0.7),
      own = new Vector3();
    if (this.seen && dt > 0) own.copy(camera.position).sub(this.last).divideScalar(dt);
    if (own.length() > 90) own.set(0, 0, 0);
    this.last.copy(camera.position);
    this.seen = true;
    this.drift.addScaledVector(fall, dt);
    // Streaks point along the motion relative to the moving camera.
    (this.mesh.material.uniforms.uFall.value as Vector3).copy(fall).sub(own);
  }

  dispose() {
    this.mesh.removeFromParent();
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}
