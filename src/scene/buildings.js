import {
  BufferGeometry,
  CanvasTexture,
  Color,
  Float32BufferAttribute,
  Group,
  LOD,
  MathUtils,
  Mesh,
  MeshLambertMaterial,
  SRGBColorSpace,
  Vector3,
} from 'three';
import { roadFrame } from '../game/route.js';
import { SIDES, UP, WHITE } from '../lib/consts.js';
import { compactGeometry } from '../lib/geometry.js';

export const ATLAS = 2048;

export const PLASTER = 14407627;

export const SLATE = 4804956;

export const STONE = 9212046;

export const DARK_GLASS = 3162965;

export function roadsideFrame(i, e, t = 0) {
  const { position: n, forward: r, right: a } = roadFrame(i);
  n.addScaledVector(a, e);
  const o = r.setY(0).normalize().negate().applyAxisAngle(UP, t);
  return (
    a.applyAxisAngle(UP, t),
    (s, f, c) => n.clone().addScaledVector(a, s).addScaledVector(o, c).addScaledVector(UP, f)
  );
}

export const SHOP_SIGNS = [
  ['서충주도서관', 'S E O C H U N G J U    L I B R A R Y', '#153751', '#fff5db'],
  ['서충주국민체육센터', 'SPORTS   &   AQUATICS   CENTER', '#204251', '#fffefd'],
  ['숲이랑 서점', 'BOOKS  ·  STATIONERY', '#f4e6cd', '#335052'],
  ['원앙베이커리', 'B A K E R Y    &    C A F É', '#663225', '#fff3c9'],
  ['열린약국', 'P H A R M A C Y', '#f7f5df', '#037653'],
  ['늘봄꽃집', 'F L O W E R    S T U D I O', '#435e52', '#fffad7'],
  ['고운식탁', '한식  ㆍ  가정식  ㆍ  쌈밥', '#ece1cc', '#3a2620'],
  ['온유커피', 'C O F F E E   R O A S T E R S', '#223336', '#f3eee3'],
  ['우리동네 마트', '신선식품  ㆍ  정육  ㆍ  과일', '#085783', '#fff4da'],
  ['수선화 미용실', 'H A I R    S T U D I O', '#e2bfb4', '#402a25'],
  ['우리들치과', 'DENTAL    CLINIC', '#eff4ef', '#13698e'],
  ['한결공인중개사', '아파트  ㆍ  상가  ㆍ  임대', '#e89527', '#241f1a'],
  ['서충주 물류센터', 'C H U N G J U    L O G I S T I C S', '#123f64', '#fff3d6'],
  ['첨단산업단지', 'INDUSTRIAL    COMPLEX', '#f3f3ef', '#205575'],
  ['용전마을', 'Y O N G J E O N', '#e2e1dc', '#33445a'],
  ['가온빌딩', 'G A O N   P L A Z A', '#303437', '#edc489'],
];

export function facadeMaterial(i = '서충주') {
  function e(l) {
    const h = document.createElement('canvas').getContext('2d');
    return ((h.canvas.width = h.canvas.height = l), h.scale(l / ATLAS, l / ATLAS), h);
  }
  const t = e(ATLAS),
    n = e(ATLAS / 2);
  let r = 584;
  const a = () => MathUtils.seededRandom(r++);
  function o(l, h, p, v, g, d) {
    ((l.fillStyle = h), l.fillRect(p, v, g, d));
  }
  function s(l, h, p, v, g) {
    o(t, l, h, p, v, g);
  }
  function f(l, h, p, v, g = false, d = false) {
    const m = a(),
      w = t.createLinearGradient(l, h, l + p * 0.36, h + v);
    (w.addColorStop(0, m > 0.62 ? '#879ea8' : '#597485'),
      w.addColorStop(0.64, m > 0.25 ? '#3c5669' : '#253b4d'),
      w.addColorStop(1, '#26313c'),
      s('#192531', l - 2, h - 2, p + 4, v + 5),
      s(w, l, h, p, v),
      a() < 0.58 &&
        o(n, ['#ffc276', '#f3bd91', '#ffdeae', '#ffd097', '#d7ddde'][Math.floor(a() * 5)], l, h, p, v));
    for (let P = 0; P < 7; P++)
      s('#14213853', l + (p * P) / 7, h + v * (0.52 + a() * 0.3), p / 7 + 1, v * 0.48);
    if ((a() < 0.58 && !d && s('#e6ded069', l, h, p, v * a() * 0.85), d)) {
      for (let P = 0; P < 3; P++) {
        for (let b = 0; b < 12; b++)
          s(
            ['#be9769', '#a8523b', '#e7e1d4', '#b2b491'][Math.floor(a() * 4)],
            l + (b * p) / 12,
            h + v * (0.52 + P * 0.15),
            p / 15,
            v * 0.1,
          );
        s('#161f25', l, h + v * (0.62 + P * 0.15), p, 4);
      }
      (s('#2739486b', l, h, p, v),
        s('#ffecab', l + 4, h + 12, p - 8, 4),
        o(n, '#ffdaa0', l + 4, h + 12, p - 8, 4));
    }
    for (const P of [t, n]) {
      const b = P === t ? '#c1c0ba' : '#000';
      if ((o(P, b, l + p * 0.49, h, 2, v), o(P, b, l, h + v * 0.68, p, 1), g)) {
        (o(P, P === t ? '#1b2f4198' : '#191517', l, h + v * 0.76, p, v * 0.24),
          o(P, b, l, h + v * 0.76, p, 2));
        for (let x = 1; x < 7; x++) o(P, b, l + (x * p) / 7, h + v * 0.76, 1, v * 0.24);
      }
    }
  }
  (s('#ffffff', 0, 0, ATLAS, ATLAS), o(n, 'black', 0, 0, ATLAS, ATLAS));
  for (let l = 0; l < 4; l++) {
    const h = l * 512;
    s(['#c7c5bd', '#dfded9', '#d1c8bc', '#adb6bf'][l], h, 0, 512, 512);
    for (let p = 0; p < 8; p++) {
      const v = p * 64;
      (s('#5f686c', h, v, 512, 2), s('#41434337', h, v + 2, 512, 5));
      for (let g = 0; g < 6; g++) {
        const d = h + 85 * g + 2;
        if (l === 3) (f(d + 3, v + 5, 80, 54), s('#1d313c', d, v, 3, 64));
        else if (g === 2 || g === 5) {
          (s(l === 2 ? '#7f6555' : '#9c9f9d', d + 11, v, 16, 64),
            f(d + 37, v + 13, 34, 29),
            s('#dce0de', d + 37, v + 48, 32, 11));
          for (let m = 0; m < 4; m++) s('#64737c', d + 39, v + 49 + m * 2, 28, 1);
        } else (f(d + 5, v + 8, 75, 48, true), s('#fff8ef', d, v + 56, 84, 3));
      }
    }
  }
  for (let l = 0; l < 4; l++) {
    const h = l * 512;
    if ((s(['#b59c89', '#d0c9bb', '#2c4654', '#adb7bd'][l], h, 512, 512, 512), l < 2)) {
      for (let p = 0; p < 3; p++) {
        const v = 512 + p * 107;
        (s('#5c6368', h, v, 512, 5), s('#ffffff40', h, v + 6, 512, 3));
        for (let g = 0; g < 5; g++) f(h + 9 + 100 * g, v + 20, 91, 68);
      }
      for (let p = 0; p < 5; p++) f(h + 6 + p * 101, 857, 94, 155, false, true);
      s('#101b2570', h, 845, 512, 47);
    } else if (l === 2)
      for (let p = 0; p < 4; p++)
        for (let v = 0; v < 8; v++) {
          const g = h + 4 + 64 * v,
            d = 516 + 128 * p;
          (f(g, d, 56, 118), s('#f1b475', g + 1, d + 10, 53, 3));
        }
    else {
      for (let p = 0; p < 512; p += 8) s('#4e56622b', h + p, 512, 3, 512);
      for (let p = 530; p <= 980; p += 80) s('#2a303145', h, p, 512, 2);
      s('#366080', h, 563, 512, 25);
      for (let p = h + 12; p < h + 510; p += 63) f(p, 627, 49, 52);
      for (let p = h + 21; p < h + 512; p += 164) {
        (s('#222b32', p, 793, 141, 230), s('#7f8889', p + 8, 804, 125, 209));
        for (let v = 0; v < 19; v++) s('#272f3e', p + 8, 813 + v * 11, 125, 2);
        s('#29303a', p + 25, 850, 94, 22);
      }
    }
  }
  for (let l = 0; l < 53e3; l++)
    s(l % 2 ? '#0d0a0911' : '#ffffff14', a() * 2048, a() * 1024, 1 + a() * 8, 1 + a() * 3);
  function c(l, h, p, v, g, d) {
    ((l.fillStyle = d),
      (l.textAlign = 'center'),
      (l.font = '800 74px "Pretendard Variable","Noto Sans CJK KR",sans-serif'),
      l.fillText(v, h + 256, p + 81, 460),
      (l.font = '600 20px sans-serif'),
      l.fillText(g, h + 256, p + 111, 460));
  }
  SHOP_SIGNS.forEach(([l, h, p, v], g) => {
    i !== '서충주' && (g === 3 && (l = i + '베이커리'), g === 12 && (l = '충주 물류센터'));
    const d = (g % 4) * 512,
      m = 1024 + Math.floor(g / 4) * 128;
    (s(p, d, m, 512, 128), c(t, d, m, l, h, v), o(n, p, d, m, 512, 128), c(n, d, m, l, h, v));
  });
  for (let l = 0; l < 8; l++) {
    const h = l * 256;
    (s('#d4d1c8', h, 1536, 256, 256),
      (t.fillStyle = ['#836852', '#536479', '#5e7874'][l % 3]),
      t.fillRect(h + 28, 1554, 200, 8),
      (t.font = '700 32px "Pretendard Variable",sans-serif'),
      (t.textAlign = 'center'),
      t.fillText(i, h + 128, 1612),
      (t.font = '800 100px sans-serif'),
      t.fillText(String(l + 101), h + 128, 1724));
  }
  (s('#ffedca', 0, 1792, 512, 256), o(n, '#fff1ce', 0, 1792, 512, 256));
  const u = (l) => {
    const h = new CanvasTexture(l.canvas);
    return ((h.colorSpace = SRGBColorSpace), (h.anisotropy = 4), h);
  };
  return new MeshLambertMaterial({
    map: u(t),
    emissiveMap: u(n),
    emissive: 16777215,
    emissiveIntensity: 0.1,
    vertexColors: true,
  });
}

export const PLAIN_UV = [1650, 1870, 110, 110];

export const LIGHT_UV = [100, 1870, 110, 110];

export const facadeUv = (i) => [(i % 4) * 512, Math.floor(i / 4) * 512, 512, 512];

export const signUv = (i) => [(i % 4) * 512, 1024 + 128 * Math.floor(i / 4), 512, 128];

export const numberUv = (i) => [(i % 8) * 256, 1536, 256, 256];

export class Block {
  positions = [];
  colors = [];
  uv = [];
  indices = [];
  center;
  constructor(e) {
    this.center = roadFrame(e).position;
  }
  face(e, t, n, r, a, o = PLAIN_UV) {
    const s = this.positions.length / 3,
      f = new Color(a);
    for (const m of [e, t, n, r])
      (this.positions.push(m.x - this.center.x, m.y - this.center.y, m.z - this.center.z),
        this.colors.push(f.r, f.g, f.b));
    const [c, u, l, h] = o,
      p = (c + 4) / ATLAS,
      v = (c + l - 4) / ATLAS,
      g = 1 - (u + h - 4) / ATLAS,
      d = 1 - (u + 4) / ATLAS;
    (this.uv.push(p, g, v, g, v, d, p, d), this.indices.push(s, s + 1, s + 2, s, s + 2, s + 3));
  }
  box(e, t, n, r, a, o, s, f, c, u) {
    const l = t - a * 0.5,
      h = t + a * 0.5,
      p = n - o * 0.5,
      v = n + o * 0.5,
      g = r - s * 0.5,
      d = r + s * 0.5;
    (this.face(e(l, p, d), e(h, p, d), e(h, v, d), e(l, v, d), c ? WHITE : f, c),
      this.face(e(h, p, g), e(l, p, g), e(l, v, g), e(h, v, g), c ? WHITE : f, c),
      this.face(e(h, p, d), e(h, p, g), e(h, v, g), e(h, v, d), u ? WHITE : f, u),
      this.face(e(l, p, g), e(l, p, d), e(l, v, d), e(l, v, g), u ? WHITE : f, u),
      this.face(e(l, v, d), e(h, v, d), e(h, v, g), e(l, v, g), f),
      p > 0.03 && this.face(e(l, p, g), e(h, p, g), e(h, p, d), e(l, p, d), f));
  }
  mount(e, t, n) {
    if (!this.indices.length) return;
    const r = new BufferGeometry();
    (r.setAttribute('position', new Float32BufferAttribute(this.positions, 3)),
      r.setAttribute('color', new Float32BufferAttribute(this.colors, 3)),
      r.setAttribute('uv', new Float32BufferAttribute(this.uv, 2)),
      r.setIndex(this.indices),
      r.computeVertexNormals());
    const a = new Mesh(compactGeometry(r), t);
    a.castShadow = a.receiveShadow = true;
    const o = new LOD();
    (o.position.copy(this.center), o.addLevel(a, 0), o.addLevel(new Group(), n, 0.06), e.add(o));
  }
}

export function buildCivic(i, e, t, n) {
  const r = n ?? roadsideFrame(e, t ? -23 : 26, t ? 0.11 : -0.05),
    a = t ? 22 : 28,
    o = t ? 39 : 50,
    s = o / 2,
    f = t ? 1 : -1,
    c = t ? 10378551 : 5214894;
  (i.box(r, 0, -0.25, 0, a + 3, 1.2, o + 4, STONE),
    i.box(r, 0, 5, 0, a, 9.6, o, DARK_GLASS, facadeUv(6), facadeUv(6)),
    i.box(r, 0, 7.2, -5, a - 1.4, 14.5, o - 10, DARK_GLASS, facadeUv(6), facadeUv(6)),
    i.box(r, 0, 14.68, -5, a + 0.9, 0.62, o - 8, PLASTER));
  for (let u = -a * 0.5 + 1; u < a * 0.5; u += 3.4) i.box(r, u, 5.1, s + 0.19, 0.4, 9.8, 0.49, PLASTER);
  for (let u = -s + 1; u < s; u += 1.4) i.box(r, f * (a * 0.5 + 0.05), 7, u, 0.5, 5.2, 0.32, c);
  for (let u = -s + 1; u < s; u += 4.2) i.box(r, f * (a * 0.5 + 0.1), 2.1, u, 0.48, 4.4, 0.39, STONE);
  (i.box(r, 0, 10, 0, a + 1, 0.49, o + 1, 15328474),
    i.box(r, 0, 4.6, s + 0.94, a + 0.4, 0.33, 2.65, c),
    i.box(r, 0, 4.35, s + 1.85, a - 0.1, 0.1, 0.18, WHITE, LIGHT_UV),
    i.box(r, 0, 7.5, s + 0.55, a * 0.85, 4.1, 0.45, SLATE, signUv(t ? 0 : 1)),
    i.box(r, 0, 2.26, s + 0.75, 5.9, 4.12, 0.5, SLATE, facadeUv(6)),
    i.box(r, f * (a * 0.5 + 0.5), 4.52, 0, 1.6, 0.32, o + 1, PLASTER),
    i.box(r, f * (a * 0.5 + 0.68), 7.25, 0, 0.42, 3.64, 16, SLATE, undefined, signUv(t ? 0 : 1)));
  for (let u = 0; u < 3; u++) i.box(r, 0, 0.25 - u * 0.1, s + 1 + u * 0.45, 10, 0.35, 0.9, STONE);
  if (t)
    for (let u = 0; u < 28; u++) {
      const l = 4.3 - Math.sin(u * 0.91) * 0.84,
        h = [c, 14594391, 2706779, 6129557, 7814950][u % 5];
      i.box(r, -10 + u * 0.75, 10 + l * 0.5, s - 8.9, 0.65, l, 0.46, h);
    }
  else
    for (let u = 0; u < 13; u++) {
      const l = u * 2 - 12;
      i.box(r, l, 14.8, -4, 2.13, 1 + Math.sqrt(196 - l * l) * 0.55, o - 6, 8427432);
    }
}

export function buildTower(i, e, t, n, r = false) {
  const a = n ? 3 : 2,
    o = a * 22,
    s = r ? 21 : 25,
    f = r ? 18 : 14,
    c = [9400919, 4742512, 7376014, 6645112][t % 4];
  i.box(e, 0, 0.12, 0, s + 3, 2.35, f + 2, 7173495);
  for (let l = 0; l < a; l++) {
    const h = facadeUv(r ? 3 : (t + l) % 3);
    i.box(e, 0, 12.1 + l * 22, 0, s, 22, f, PLASTER, h, r ? h : undefined);
  }
  const u = o + 1.1;
  if (!r)
    for (const l of SIDES) {
      for (const h of [-12.25, -4.6, 3.75, 11.98])
        i.box(e, h, u * 0.5, l * (f / 2 + 0.1), 0.63, u, 0.64, PLASTER);
      (i.box(e, l * (s * 0.5 + 0.1), u * 0.5, -4, 0.46, u, 3.55, c),
        i.box(e, l * (s * 0.5 + 0.1), u * 0.5, 4, 0.33, u, 1.2, 15789280),
        i.box(e, l * (s * 0.5 + 0.36), u * 0.74, 0.83, 0.12, 5.8, 5.6, STONE, undefined, numberUv(t)));
    }
  (i.box(e, 0, u + 0.4, 0, s + 0.7, 0.85, f + 0.7, 15066334),
    i.box(e, -4, u + 2.26, 0, 7.5, 4.5, 6.7, PLASTER),
    i.box(e, 7, u + 0.93, 0, 5.4, 2.6, 5, 10462890),
    i.box(e, -4, u + 4.6, 0, 8.1, 0.35, 7.1, c),
    i.box(e, -2, u + 5.04, 0, 0.3, 0.7, 0.3, WHITE, LIGHT_UV, LIGHT_UV));
}

export function buildShop(i, e, t) {
  const a = 13.8 + (t % 3) * 1.65,
    o = facadeUv(4 + (t % 2)),
    s = [9850422, 14340803, 4351098, 6117201][t % 4],
    f = 2 + (t % 10),
    c = 2 + ((t + 1) % 10);
  (i.box(e, 0, -0.4, 0, 21, 1.2, 15 + 2.8, STONE),
    i.box(e, 0, a * 0.5, 0, 19, a, 15, PLASTER, o, o),
    i.box(e, 0, a + 0.08, 0, 19 + 0.6, 0.45, 15 + 0.45, s),
    i.box(e, 3, a + 0.95, 0, 5.5, 1.8, 4, STONE));
  for (const u of [-9.38, 0, 9.38]) i.box(e, u, a * 0.5, 7.57, 0.4, a, 0.38, s);
  i.box(e, 0, a * 0.37, 7.77, 19.4, 0.19, 0.69, SLATE);
  for (const u of SIDES) {
    const l = u < 0 ? f : c;
    (i.box(e, u * 4.7, a * 0.295, 7.87, 9.23, 2.18, 0.43, SLATE, signUv(l)),
      i.box(e, u * 4.7, a * 0.295 - 1.16, 8.25, 9.23, 0.18, 1.25, s),
      i.box(e, u * 9.6, a * 0.295, 0, 0.43, 2.18, 10.5, SLATE, undefined, signUv(l)),
      i.box(e, u * 9.65, a * 0.56, 6, 0.31, 1.7, 6.7, s, undefined, signUv(10 + (t % 2))));
  }
  (i.box(e, -5, a * 0.42, 9.3, 0.38, 1.51, 3.65, SLATE, undefined, signUv(f)),
    t % 3 === 0 && i.box(e, 2, a * 0.788, 7.79, 13, 2.25, 0.46, s, signUv(15)));
}

export function buildFactory(i, e, t) {
  const a = 13 + (t % 5),
    o = t % 2 ? 2053235 : 12016949;
  (i.box(e, 0, a / 2 - 0.6, 0, 47, a + 1, 27, STONE, facadeUv(7), facadeUv(7)),
    i.box(e, 0, a, 0, 48, 0.7, 28, o),
    i.box(e, 0, a - 1.5, 0, 47 + 0.28, 0.5, 27 + 0.28, o),
    i.box(e, 0, a * 0.71, 13.78, 17, 3.55, 0.65, SLATE, signUv(12 + (t % 2))),
    i.box(e, 0, a * 0.48, 14.75, 47, 0.25, 3, o));
  for (let s = -2; s <= 2; s++) i.box(e, s * 9, a + 0.5, 0, 3, 1.6, 5, SLATE);
  for (let s = -2; s <= 2; s++) i.box(e, s * 9, a * 0.465, 15.4, 2.4, 0.17, 0.28, WHITE, LIGHT_UV);
}

export function buildTown(i, e) {
  const t = facadeMaterial(
      {
        west: '서충주',
        river: '중앙탑',
        spa: '수안보',
        lake: '충주',
      }[e.key],
    ),
    n = new Map();
  e.data.buildings.forEach(([a, o, s, f, c, u, l, h, p], v) => {
    if (h === 'pagoda' || h === 'spring' || h === 'sports' || p === '충주댐 인증센터') return;
    const g = l > 28,
      d = [Math.floor(a / 220), Math.floor(s / 220), g].join(','),
      m = n.get(d) ?? new Block(0);
    n.has(d) || (m.center.set(a, o, s), n.set(d, m));
    const w = Math.cos(f),
      P = Math.sin(f),
      b = (k, S, T) => new Vector3(a + k * w + T * P, o + S, s + T * w - k * P),
      x = (k, S, T) => (H, z, N) => b((H * c) / k, (z * l) / S, (N * u) / T),
      y = u * 0.5,
      X = [3497341, 7618103, 7899020, 3496264, 4408401][v % 5];
    if ((m.box(b, 0, -3.96, 0, c + 0.58, 8.1, u + 0.58, 8487031), h === 'library'))
      buildCivic(m, 0, true, x(22, 15, 39));
    else if (h === 'apartment' || h === 'office') {
      const k = h === 'office',
        S = l > 55;
      buildTower(m, x(k ? 21 : 25, S ? 68 : 46, k ? 18 : 14), v, S, k);
    } else if (h === 'market' && !p) buildShop(m, x(19, 13.8 + (v % 3) * 1.65, 15), v);
    else if (h === 'factory' && !p) buildFactory(m, x(47, 13 + (v % 5), 27), v);
    else if (h === 'house' || h === 'greenhouse') {
      const k = h === 'greenhouse';
      m.box(b, 0, l * 0.42, 0, c, l * 0.84, u, k ? 9346206 : 13878700);
      const S = k ? 10992060 : X,
        T = l * 0.84;
      for (const H of SIDES)
        (m.face(
          b(-c * 0.55, T, H * u * 0.57),
          b(c * 0.55, T, H * u * 0.57),
          b(c * 0.39, l + 0.4, 0),
          b(-c * 0.39, l + 0.4, 0),
          S,
        ),
          m.face(
            b(H * c * 0.55, T, -u * 0.57),
            b(H * c * 0.55, T, u * 0.57),
            b(H * c * 0.39, l + 0.4, 0),
            b(H * c * 0.39, l + 0.4, 0),
            S,
          ));
      if (!k) {
        for (const H of [-0.28, 0.27])
          m.box(b, H * c, l * 0.46, y + 0.09, c * 0.22, l * 0.31, 0.15, DARK_GLASS);
        (m.box(b, 0, l * 0.26, y + 0.1, c * 0.13, l * 0.51, 0.15, SLATE),
          m.box(b, 0, T, 0, c * 1.1, 0.21, u * 1.14, X));
      }
    } else {
      const k = h === 'museum' || h === 'boathouse',
        S = h === 'hotel',
        T = h === 'factory' ? 7 : k ? 6 : S ? 3 : 5,
        H = h === 'school' ? 10316627 : k ? 4880509 : S ? 9396305 : 3761276,
        z = Math.max(1, Math.round(l / 17)),
        N = Math.max(1, Math.round(c / 28));
      for (let O = 0; O < z; O++)
        for (let Z = 0; Z < N; Z++)
          m.box(
            b,
            ((Z + 0.5) * c) / N - c * 0.5,
            ((O + 0.5) * l) / z,
            0,
            c / N,
            l / z,
            u,
            PLASTER,
            facadeUv(T),
            facadeUv(T),
          );
      (m.box(b, 0, l + 0.18, 0, c + 0.7, 0.48, u + 0.7, H),
        m.box(b, 0, l - 0.6, y + 0.2, c, 0.58, 0.4, PLASTER));
      const j = Math.min(4.1, l * 0.54);
      if (
        (m.box(b, 0, j / 2, y + 0.21, Math.min(c * 0.42, 6.4), j, 0.45, DARK_GLASS, facadeUv(6)),
        m.box(b, 0, j + 0.16, y + 0.85, Math.min(c * 0.64, 11), 0.38, 2, H),
        h === 'church')
      )
        (m.box(b, c * 0.3, l + 1.4, 0, 3, 6, 4, 12362371),
          m.box(b, c * 0.3, l + 7.1, 0, 0.4, 6, 0.4, 10495530),
          m.box(b, c * 0.3, l + 7.65, 0, 3.6, 0.43, 0.4, 10495530));
      else if (k) {
        for (let O = 0.5; O < c; O += 3.2) m.box(b, O - c * 0.5, l * 0.5, y + 0.34, 0.41, l, 0.78, 14933712);
        if ((m.box(b, 0, l + 0.8, 1, c + 3.5, 0.76, u + 3.2, 3952727), h === 'boathouse'))
          for (const O of SIDES)
            m.box(b, O * c * 0.32, l * 0.25, y + 0.58, c * 0.28, l * 0.48, 0.46, 2444129);
      } else
        S &&
          l > 12 &&
          (m.box(b, -c * 0.34, l * 0.55, y + 0.13, c * 0.12, l * 0.91, 0.65, H),
          m.box(b, c * 0.27, l + 0.9, 0, 6, 3, 5, 10657173));
    }
  });
  for (const [a, o] of n) o.mount(i, t, a.endsWith('true') ? 1510 : 807);
  let r;
  return (a, o) => {
    r !== a &&
      ((r = a),
      (t.emissiveIntensity = {
        day: 0.034,
        morning: 0.14,
        sunset: 0.42,
        night: 0.92,
      }[a]));
  };
}
