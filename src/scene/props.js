import {
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  DoubleSide,
  DynamicDrawUsage,
  Group,
  IcosahedronGeometry,
  InstancedMesh,
  LOD,
  MathUtils,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  PlaneGeometry,
  Points,
  PointsMaterial,
  SRGBColorSpace,
  ShaderMaterial,
  UniformsLib,
  UniformsUtils,
  Vector3,
} from 'three';
import { roadFrame } from '../game/route.js';
import { SIDES, UP } from '../lib/consts.js';
import { mergeGeometries, signTexture4 } from '../lib/geometry.js';

export const SHELL = 16119277;

export const NAVY = 1862823;

export const WINDOW = 2308176;

export const IRON = 5660526;

export const PALE = 13557484;

export const ORANGE = 16747305;

export function createBlocks(i) {
  const e = [],
    t = [];
  function n(a, o, s, f, c, u, l, h = 0, p = 0) {
    (e.push(new Matrix4().set(c, 0, 0, o, h, u, 0, s, 0, -p, l, f, 0, 0, 0, 1)), t.push(new Color(a)));
  }
  function r() {
    const a = new InstancedMesh(new BoxGeometry(), new MeshLambertMaterial(), e.length);
    (e.forEach((o, s) => {
      (a.setMatrixAt(s, o), a.setColorAt(s, t[s]));
    }),
      i.add(a));
  }
  return {
    block: n,
    build: r,
  };
}

export function bannerSign(i, e, t, n, r, a, o) {
  const s = document.createElement('canvas').getContext('2d');
  ((s.canvas.width = 768), (s.canvas.height = 228));
  const f = s.createLinearGradient(0, 0, 0, 228);
  (f.addColorStop(0, '#075688'),
    f.addColorStop(1, '#073d76'),
    (s.fillStyle = f),
    s.fillRect(0, 0, 768, 228),
    (s.fillStyle = '#088dc0'),
    s.beginPath(),
    s.moveTo(0, 168),
    s.bezierCurveTo(312, 82, 500, 274, 768, 135),
    s.lineTo(768, 228),
    s.lineTo(0, 228),
    s.fill(),
    (s.strokeStyle = '#b2d7ef'),
    (s.lineWidth = 5),
    s.strokeRect(5, 5, 758, 218),
    (s.fillStyle = '#fff'),
    (s.textAlign = 'center'),
    (s.font = '900 138px "Noto Sans CJK KR", sans-serif'),
    s.fillText(e, 384, 139, 688),
    (s.font = 'bold 43px sans-serif'),
    s.fillText(t, 384, 201));
  const c = new CanvasTexture(s.canvas);
  ((c.colorSpace = SRGBColorSpace), (c.anisotropy = 4));
  const u = new Mesh(
    new PlaneGeometry(o, (o * 228) / 768),
    new MeshBasicMaterial({
      map: c,
    }),
  );
  (u.position.set(n, r, a), i.add(u));
}

export function spillway(i) {
  return {
    y: 16.62 - 74.28 * i ** 1.15,
    z: 6 + 68 * i ** 0.6,
  };
}

export function createSpill(i, e, t) {
  const n = e.map((a) => {
      const o = new PlaneGeometry(1, 1, 1, t ? 36 : 14),
        s = o.getAttribute('position');
      for (let f = 0; f < s.count; f++) {
        const c = 0.5 - s.getY(f),
          u = Math.min(1, c * (t ? 1.25 : 1.4)),
          l = spillway(u);
        s.setXYZ(
          f,
          a + s.getX(f) * (15.7 + 5 * c ** 6),
          t ? l.y : 0.12 + 16.5 * (1 - u) ** 1.15,
          t ? l.z + 1.62 + 44 * c ** 10 : 6 + 23 * u + 18 * c ** 7,
        );
      }
      return o;
    }),
    r = new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      fog: true,
      uniforms: {
        ...UniformsUtils.clone(UniformsLib.fog),
        time: {
          value: 0,
        },
      },
      vertexShader: `
      #include <fog_pars_vertex>
      varying vec2 p;
      void main() {
        p = vec2(uv.x, 1.-uv.y);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,
      fragmentShader: `
      #include <fog_pars_fragment>
      uniform float time;
      varying vec2 p;
      float noise(vec2 q){
        vec3 r=fract(vec3(q.xyx)*vec3(.1031,.11369,.13787));
        r+=dot(r,r.yzx+19.19);
        return fract((r.x+r.y)*r.z);
      }
      void main() {
        vec2 q = vec2(p.x*40., p.y*11.-time*5.);
        float flow = mix(noise(floor(q)), noise(floor(q)+vec2(0.,1.)), fract(q.y));
        float foam = smoothstep(.41,.78,p.y+flow*.2);
        vec3 color = mix(vec3(.40,.61,.81),vec3(1.,.95,.94),flow*.53+foam*.48);
        float fade = (1.-smoothstep(.75,1.,p.y)) * (1.-smoothstep(.36,.51,abs(p.x-.5)));
        gl_FragColor = vec4(color, fade * (.72+.25*flow));
        #include <fog_fragment>
      }
    `,
    });
  return (i.add(new Mesh(mergeGeometries(n), r)), r.uniforms.time);
}

export function createDam(i, e = false) {
  const t = new Group();
  t.position.set(558, 0, -224);
  const { block: n, build: r } = createBlocks(t);
  (n(10195594, -50, 7, -3, 421, 21, 12),
    n(11840418, 157, 4, 0, 21, 10, 15),
    n(11840418, 153, 9, 0, 15, 13, 15));
  for (let s = -25; s < 15; s++) {
    if (s >= -6 && s < 6) continue;
    const f = 5 + s * 10,
      c = [11511453, 12103590, 11511711, 11314590][Math.abs(s) % 4];
    (n(c, f, 10, 11, 9.95, 24, 19, 0, 25),
      n(9274493, f, 3.3, 22.5, 9.95, 7.4, 10, 0, 7.7),
      n(7893357, f + 4.83, 10, 20.63, 0.29, 23, 0.72, 0, 24),
      n(13551037, f + 4.54, 10, 20.63, 0.32, 23, 0.76, 0, 24),
      n(5524295, f, 1, 30.1, 9.92, 2.5, 2.5, 0, 2.6));
  }
  for (let s = -3; s <= 3; s++) {
    const f = s * 20;
    (n(11183516, f, 9, 15, 4.1, 23, 13.6, 0, 28),
      n(14538184, f, 14.7, 0, 4.5, 30, 15),
      n(15326159, f, 27.6, 1, 7.8, 6, 14),
      n(IRON, f, 25.3, 1, 7.9, 0.5, 14.5),
      n(WINDOW, f, 28.2, 1, 8, 1.9, 14.3));
    for (const c of [-3.7, -1.28, 1.28, 3.7]) n(PALE, f + c, 28.2, 8.2, 0.32, 2, 0.4);
    for (const c of [-1, 1]) n(NAVY, f + 2.27 * c, 31, 1, 4.6, 1, 15.6, -1.55 * c);
    if ((n(SHELL, f, 30, 1, 9.3, 0.42, 15.8), s !== 3)) {
      (n(2172467, f + 10, 18, -0.3, 16, 8, 6), n(3438496, f + 10, 14, 2, 15.6, 12, 6));
      for (let c = 0; c < 5; c++) n(2246495, f + 10, 10 + c * 2.3, 5.2, 15.6, 0.48, 1);
      n(8550768, f + 10, 7.4, 14.8, 16, 18, 5, 0, 25.8);
    }
  }
  const a = createSpill(t, e ? [-10, 30] : [-30, -10, 30], e);
  (n(9537151, -48, 21.65, 0, 396, 1.8, 14), n(PALE, -48, 22.6, 0, 396, 0.41, 14.5));
  for (const s of [-6.8, 6.8]) {
    n(NAVY, -48, 24, s, 396, 0.37, 0.45);
    for (let f = -246; f <= 150; f += 6) n(IRON, f, 23.3, s, 0.26, 1.35, 0.26);
  }
  for (let s = -229; s < 149; s += 20)
    (n(IRON, s, 25.4, 6.4, 0.26, 5.4, 0.26), n(16769700, s, 28, 6.4, 1.15, 0.53, 0.89));
  (n(15394267, 134, 27, 0, 18, 10, 15),
    n(WINDOW, 134, 30, 0, 19, 4, 15.5),
    n(NAVY, 134, 32.5, 0, 21, 1.3, 17.5));
  for (let s = 0; s <= 6; s++) n(SHELL, 125 + 3 * s, 30, 7.9, 0.42, 4, 0.42);
  (n(IRON, 138, 37, 0, 0.52, 9, 0.52),
    n(ORANGE, 138, 41.5, 0, 0.78, 0.9, 0.78),
    n(8551541, 96, 14.6, 16, 53, 15.9, 19),
    n(PALE, 96, 22.6, 16, 53.5, 0.44, 19.5));
  for (const s of [69.7, 122.3]) n(13090739, s, 13, 20, 1.2, 18, 15);
  (bannerSign(t, '충 주 댐', 'CHUNGJU DAM', 96, 14.8, 26, 50),
    n(14209223, 154, 15.7, 1, 14, 0.7, 14),
    n(NAVY, 154, 17.3, 8, 14, 0.42, 0.36));
  for (let s = 0; s <= 6; s++)
    (n(IRON, 147 + 2.25 * s, 16.5, 8, 0.27, 1.48, 0.27),
      n(11116433, 149 + 2.4 * s, 5.9, 14, 2.39, 11 - s, 14));
  if (e) {
    n(9144453, -48, -30, 0, 412, 65, 31);
    for (let s = -25; s <= 15; s++)
      (s >= -5 && s <= 5) ||
        (n(s % 2 ? 9868433 : 10328468, s * 10, -30, 28, 9.97, 75, 31, 0, 18),
        n(8026487, s * 10 + 4.6, -30, 43.5, 0.32, 75, 1, 0, 18));
    for (let s = 0; s < 16; s++) {
      const f = spillway(s / 16),
        c = spillway((s + 1) / 16),
        u = (f.y + c.y) * 0.5,
        l = (f.z + c.z) * 0.5;
      n(9605004, 0, u, l - 7, 120, f.y - c.y + 0.05, 14, 0, c.z - f.z);
      for (let h = -60; h <= 60; h += 20)
        (n(11775914, h, u, l + 1, 2.45, f.y - c.y + 0.08, 6, 0, c.z - f.z),
          n(9076854, h - 0.84, u, l + 4.07, 0.34, f.y - c.y + 0.08, 0.36, 0, c.z - f.z));
    }
    for (const s of [-1, 1])
      (n(10065295, s * 60, -59, 91, 3.6, 9, 46), n(12105386, s * 60, -54.23, 91, 4.1, 0.5, 46));
  }
  r();
  const o = new LOD();
  return (
    o.position.copy(t.position),
    t.position.set(0, 0, 0),
    e && (o.position.set(2369, 122, -2172), (t.rotation.y = Math.PI + 0.706), t.position.set(-36, 0, 31)),
    o.addLevel(t, 0).addLevel(new Group(), 1500),
    i.add(o),
    a
  );
}

export const WARM = 16305542;

export const GRANITE = 12038051;

export const GRANITE_LIGHT = 14866884;

export const TIMBER = 5591386;

export const TIMBER_BLUE = 2444857;

export const raise = (i, e) => i.clone().addScaledVector(UP, e);

export const roadside = (i, e, t = 0) => {
  const { position: n, right: r } = roadFrame(i);
  return n.addScaledVector(r, e).addScaledVector(UP, t);
};

export function sideFrame(i, e, t = 0) {
  const { position: n, forward: r, right: a } = roadFrame(i),
    o = n.addScaledVector(a, e);
  a.applyAxisAngle(UP, t);
  const s = r.setY(0).normalize().negate().applyAxisAngle(UP, t);
  return (f, c, u) => raise(o, c).addScaledVector(a, f).addScaledVector(s, u);
}

export class PropKit {
  group = new Group();
  boxes = [];
  spheres = [];
  trees = [];
  windows = [];
  beam(e, t, n, r, a) {
    const o = new Matrix4().lookAt(e, t, e.x === t.x && e.z === t.z ? new Vector3(0, 0, 1) : UP);
    (o.scale(new Vector3(n, r, e.distanceTo(t))).setPosition(e.clone().lerp(t, 0.5)),
      (a === WARM ? this.windows : this.boxes).push({
        transform: o,
        tint: a,
      }));
  }
  box(e, t, n, r, a, o, s, f) {
    this.beam(e(t, n, r - s / 2), e(t, n, r + s / 2), a, o, f);
  }
  sphere(e, t, n, r, a) {
    this.spheres.push({
      transform: new Matrix4().makeScale(t, n, r).setPosition(e),
      tint: a,
    });
  }
  tree(e, t, n) {
    for (let r = 0; r < 3; r++) {
      const a = new Matrix4()
        .makeRotationY(r * 1.0472 + e.x)
        .scale(new Vector3(1.45 * t, t, 1))
        .setPosition(raise(e, 0.5 * t));
      this.trees.push({
        transform: a,
        tint: n,
      });
    }
  }
  sign(e, t, n, r, a, o, s, f = false) {
    const c = document.createElement('canvas').getContext('2d');
    ((c.canvas.width = 640),
      (c.canvas.height = 208),
      (c.fillStyle = s),
      c.fillRect(0, 0, 640, 208),
      (c.strokeStyle = c.fillStyle = o),
      (c.lineWidth = 4),
      c.strokeRect(9, 9, 622, 190));
    const u = f ? 383 : 320;
    if (f) {
      ((c.lineWidth = 9), (c.lineCap = 'round'), c.beginPath(), c.ellipse(95, 126, 54, 23, 0, -0.56, 3.72));
      for (const h of [72, 95, 118]) (c.moveTo(h, 56), c.bezierCurveTo(h - 23, 81, h + 23, 95, h, 119));
      c.stroke();
    }
    ((c.font = '800 98px "Pretendard Variable","Noto Sans CJK KR",sans-serif'),
      (c.textAlign = 'center'),
      c.fillText(r, u, 116, f ? 422 : 555),
      (c.font = 'bold 33px sans-serif'),
      c.fillText(a, u, 165, f ? 422 : 555));
    const l = new Mesh(
      new PlaneGeometry(n, (n * 208) / 640),
      new MeshBasicMaterial({
        map: signTexture4(c),
      }),
    );
    (l.position.copy(e), l.lookAt(t.clone().setY(e.y)), this.group.add(l));
  }
  install(e, t, n, r) {
    const a = new MeshLambertMaterial({
      flatShading: true,
    });
    function o(f, c, u) {
      const l = new InstancedMesh(c, u, f.length);
      return (
        f.forEach(({ transform: h, tint: p }, v) => {
          (l.setMatrixAt(v, h), l.setColorAt(v, new Color(p)));
        }),
        (l.receiveShadow = l.castShadow = true),
        l
      );
    }
    (this.boxes.length && this.group.add(o(this.boxes, new BoxGeometry(), a)),
      this.windows.length && this.group.add(o(this.windows, new BoxGeometry(), new MeshBasicMaterial())),
      this.spheres.length && this.group.add(o(this.spheres, new IcosahedronGeometry(1, 1), a)),
      this.trees.length && r && this.group.add(o(this.trees, new PlaneGeometry(), r)));
    const s = new LOD();
    (s.position.copy(roadFrame(t).position),
      this.group.position.copy(s.position).negate(),
      s.addLevel(this.group, 0),
      s.addLevel(new Group(), n, 0.08),
      e.add(s));
  }
}

export function blossomMaterial() {
  const i = document.createElement('canvas').getContext('2d');
  ((i.canvas.width = 512), (i.canvas.height = 384));
  let e = 1250;
  const t = () => MathUtils.seededRandom(e++);
  i.strokeStyle = '#594848';
  const n = (r, a, o, s, f) => {
    (i.beginPath(), (i.lineWidth = f), i.moveTo(r, a), i.lineTo(o, s), i.stroke());
  };
  n(256, 387, 245, 234, 18);
  for (let r = 0; r < 23; r++) {
    const a = t() * Math.PI * 2,
      o = 251 + Math.cos(a) * t() * 164,
      s = 130 + Math.sin(a) * t() * 78,
      f = 216 + o / 7;
    (n(248, 266 + t() * 39, f, 219, 9), n(f, 219, o, s, 4));
  }
  for (let r = 0; r < 128; r++) {
    const a = r * 2.4,
      o = t() ** 0.55,
      s = 256 + Math.cos(a) * o * 190,
      f = 139 + Math.sin(a) * o * 93;
    for (let c = 0; c < 241; c++) {
      const u = t() * 6.28,
        l = t() ** 0.69 * 52,
        h = Math.min(255, Math.floor(241 - 0.41 * f + t() * 80));
      ((i.fillStyle = 'rgb(' + [h, h, h] + ')'),
        i.beginPath(),
        i.arc(s + Math.cos(u) * l, f + Math.sin(u) * l * 0.84, t() * 3 + 1.3, 0, Math.PI * 2),
        i.fill());
    }
  }
  return new MeshLambertMaterial({
    map: signTexture4(i),
    alphaTest: 0.42,
    side: DoubleSide,
  });
}

export function buildPagoda(i, e, t, n) {
  function r(o, s, f, c) {
    i.box(e, 0, o + f / 2, 0, s, f, s, c);
  }
  (r(n, 9, 0.54, GRANITE),
    r(n + 0.54, 8.35, 0.5, GRANITE_LIGHT),
    r(n + 1.04, 7.58, 1.3, GRANITE),
    r(n + 2.34, 8.35, 0.4, GRANITE_LIGHT));
  let a = n + 2.74;
  for (let o = 0; o < t; o++) {
    const s = 1 - o * 0.092,
      f = 4.54 * s,
      c = (o ? 0.98 : 2.15) * s;
    r(a, f, c, GRANITE);
    for (const u of SIDES)
      for (const l of SIDES)
        i.box(e, u * (f / 2 - 0.085), a + c / 2, l * (f / 2 - 0.085), 0.31 * s, c, 0.31 * s, GRANITE_LIGHT);
    a += c;
    for (let u = 0; u < 4; u++)
      (r(a, (5.03 + 0.46 * u) * s, 0.128 * s, u === 3 ? GRANITE_LIGHT : TIMBER), (a += 0.128 * s));
    for (let u = 0; u < 4; u++)
      (r(a, (7.3 - 0.73 * u) * s, 0.155 * s, u % 2 === 0 ? GRANITE : GRANITE_LIGHT), (a += 0.155 * s));
  }
  (r(a, 1.65, 0.4, GRANITE_LIGHT),
    r(a + 0.4, 1.21, 0.75, GRANITE),
    r(a + 1.15, 1.54, 0.24, GRANITE_LIGHT),
    i.sphere(e(0, a + 1.8, 0), 0.58, 0.6, 0.58, GRANITE));
}

export const BLOSSOM = [16760277, 16764633, 16755395, 16768989];

export function createSteam(i, e) {
  const t = document.createElement('canvas').getContext('2d');
  t.canvas.width = t.canvas.height = 64;
  const n = t.createRadialGradient(32, 32, 1, 32, 32, 32);
  (n.addColorStop(0, '#ffffffff'),
    n.addColorStop(0.45, '#ffffff9a'),
    n.addColorStop(1, '#ffffff00'),
    (t.fillStyle = n),
    t.fillRect(0, 0, 64, 64));
  const r = new BufferGeometry(),
    a = new BufferAttribute(new Float32Array(270), 3);
  (a.setUsage(DynamicDrawUsage), r.setAttribute('position', a));
  const o = new Points(
    r,
    new PointsMaterial({
      map: signTexture4(t),
      size: 5.4,
      transparent: true,
      depthWrite: false,
      opacity: 0.124,
      color: 16773864,
    }),
  );
  return (
    o.position.copy(e(0, 1.67, 0)),
    (o.frustumCulled = false),
    i.group.add(o),
    (s) => {
      if (i.group.visible) {
        for (let f = 0; f < a.count; f++) {
          const c = (f * 0.381966 + s * 0.13) % 1,
            u = f * 1.73 + c * 1.1,
            l = 1.3 + Math.cos(f) + c * 2.1;
          a.setXYZ(f, l * Math.cos(u) + c * 2, 8 * c * c, l * Math.sin(u));
        }
        a.needsUpdate = true;
      }
    }
  );
}
