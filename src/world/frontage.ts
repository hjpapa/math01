import { CanvasTexture, SRGBColorSpace, Vector2 } from 'three';
import type { Trade, Tenant } from './district';
import type { House } from './pack';
import { KO_FONT } from './signs';
import { paintWindow } from './shop-window';
import type { Masonry } from './town';

type Ink = [string, string, string];
type UV = [number, number, number, number];
type Point = [number, number, number];
type Use = Trade | 'residence' | 'public' | 'address';
type Board = { uv: UV; tone: [number, number, number] };

export interface Wall {
  a: Vector2;
  b: Vector2;
  length: number;
  nx: number;
  nz: number;
}

// These layers live in the same vertex stream as the walls, so street detail adds no draw calls.
export const PRINT = 250;
export const WINDOW = 251;
const palette: Record<Use, Ink[]> = {
  store: [
    ['#fcfcf5', '#184a70', '#08a795'],
    ['#fbfbfa', '#433179', '#83bd44'],
    ['#136758', '#fff', '#e94829'],
  ],
  food: [
    ['#343633', '#fff6da', '#dc532e'],
    ['#9f2920', '#fff7e9', '#ffbc59'],
    ['#f6ead0', '#383025', '#ae2823'],
    ['#f2f1ea', '#261c14', '#a72820'],
    ['#182839', '#fdf4d7', '#d98c54'],
  ],
  cafe: [
    ['#183d36', '#faf5df', '#ba8c54'],
    ['#34302c', '#fff7df', '#996842'],
    ['#e9dcc5', '#4c2c1e', '#966944'],
    ['#503831', '#fff', '#dfb183'],
  ],
  study: [
    ['#fff', '#172950', '#ce2820'],
    ['#244982', '#fff', '#ffcf33'],
    ['#842133', '#f4e6c4', '#f9f1c5'],
  ],
  clinic: [
    ['#fffaf1', '#064764', '#009c9d'],
    ['#fff', '#105542', '#db2326'],
  ],
  auto: [
    ['#213750', '#fff', '#e23727'],
    ['#b82315', '#fff7ec', '#fcd94c'],
  ],
  mart: [
    ['#145c92', '#fff', '#ffc523'],
    ['#f7f1e0', '#1c482e', '#ef802b'],
    ['#0c563c', '#fff', '#f0b521'],
  ],
  stay: [
    ['#4a281e', '#fceac0', '#d4ae5d'],
    ['#303644', '#ffefd3', '#daa95c'],
    ['#eae5d4', '#422f20', '#975832'],
  ],
  fuel: [
    ['#008581', '#fff', '#ffb01d'],
    ['#166086', '#fff', '#ffaa33'],
  ],
  retail: [
    ['#e1dcd0', '#2b1c14', '#96532c'],
    ['#343335', '#fff', '#efb968'],
    ['#795d52', '#fff9e0', '#c7a588'],
  ],
  residence: [
    ['#f0ede2', '#334256', '#846647'],
    ['#eaeceb', '#483b2c', '#ad8858'],
  ],
  public: [['#203a50', '#f3f1ea', '#5fbcbd']],
  address: [['#163d7e', '#ffffff', '#4789ca']],
};
const known: Record<string, Ink> = {
  GS25: palette.store[0],
  CU: palette.store[1],
  세븐일레븐: palette.store[2],
  이마트24: ['#fac62e', '#24221c', '#fcf9e7'],
  노브랜드: ['#f1bf2b', '#15161a', '#fff'],
  뚜레쥬르: ['#14372f', '#f5e7be', '#cd985b'],
  메가MGC커피: ['#ffcc18', '#382a1b', '#ece7cc'],
  롯데리아: ['#b11d20', '#fff', '#fdb321'],
  스타벅스: ['#17382b', '#f1efe6', '#8baba1'],
  하나로마트: ['#fffdf3', '#005d43', '#f47637'],
  푸라닭: ['#1c1c1e', '#f8edd4', '#cdad74'],
  도축장인: ['#f1e6d4', '#31261d', '#b62a19'],
  삼산회관: ['#133b2f', '#ffeccc', '#cb4b26'],
  제주하르방해장국: ['#eee4d5', '#302823', '#ea6a1c'],
  우가돈가: ['#462327', '#fff1cf', '#f2a744'],
  오봉집: ['#f7f0d9', '#33231f', '#ab2b18'],
  임금님짬뽕: ['#151111', '#ffe9bd', '#e42f18'],
  마라야: ['#b81316', '#fff7d8', '#ffca62'],
  하오라이: ['#391e21', '#f6df9e', '#e93520'],
  우주라이크: ['#193b52', '#fff5df', '#e5af52'],
  클린세탁소: ['#f4fffe', '#105989', '#00b4be'],
  변검마라탕: ['#2c1918', '#fff6df', '#d9361f'],
  반올림피자샵: ['#f8e55e', '#252734', '#d02936'],
  행복한우동가게: ['#f6eddb', '#46352b', '#9d4425'],
  두찜: ['#352a2a', '#fbebd7', '#e65537'],
  다이소: ['#cf1823', '#fff', '#fff'],
  서충주약국: ['#fffcf7', '#145b35', '#e24436'],
  크린토피아: ['#f3fcfb', '#28529c', '#50a845'],
  투썸플레이스: ['#171819', '#f6f4ed', '#c32933'],
  설빙: ['#32251f', '#f6e9d0', '#d1ab80'],
  수: ['#f7f1ea', '#563c43', '#bc8683'],
};

const subtitles: Record<string, string> = {
  이마트24: '원앙점', 우주라이크: 'COFFEE', 수: '화장품', 마라야: '마라탕 · 훠궈', 하나로마트: '충주농협',
  클린세탁소: 'CLEANING', 국대부대찌개: '서충주점', 하오라이: '중화요리', 신두꺼비식당: '서충주점',
  푸라닭: 'CHICKEN', 삼산회관: '서충주점', 뚜레쥬르: 'BAKERY', 투썸플레이스: 'COFFEE & DESSERT',
};

/** Design shop-specific lettering. The same name is stacked on the projecting light box. */
function lettering(g: CanvasRenderingContext2D, name: string, use: Use, ink: Ink, vertical: boolean) {
  const [, fg, accent] = ink;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = accent;
  if (vertical) {
    // Quarter turn in the atlas, undone by the order of corners on the mesh.
    g.translate(256, 0);
    g.rotate(Math.PI / 2);
    g.fillRect(4, 6, 56, 12);
    g.fillRect(4, 238, 56, 12);
    const lines = name.match(/[A-Za-z]+|[0-9]+|./gu)!;
    const step = Math.min(47, 209 / lines.length);
    g.fillStyle = fg;
    g.font = '900 ' + Math.min(46, step * 1.03) + 'px ' + KO_FONT;
    lines.forEach((ch, i) => g.fillText(ch, 32, 129 + (i - (lines.length - 1) / 2) * step, 49));
    return;
  }
  const sub = subtitles[name];
  const small = hash(name) % 4, stamp = (use === 'food' && small < 2) || use === 'clinic';
  if (use === 'store' || use === 'mart') {
    g.fillRect(0, 5, 256, 4);
    g.fillRect(0, 55, 256, 4);
  } else if (stamp) {
    if (use === 'clinic') {
      g.fillRect(11, 27, 31, 11);
      g.fillRect(21, 17, 11, 31);
    } else {
      g.fillRect(222, 15, 24, 34);
      g.fillStyle = '#fff6e5';
      g.font = '850 14px ' + KO_FONT;
      g.fillText('충', 234, 25);
      g.fillText('주', 234, 41);
    }
  } else if (use === 'study' || small === 2) {
    g.fillRect(5, 4, 8, 56);
    g.fillRect(5, 55, 246, 5);
  } else {
    g.fillRect(14, 11, 2, 42);
    g.fillRect(240, 11, 2, 42);
  }
  const cx = use === 'clinic' ? 147 : stamp ? 116 : 128;
  g.fillStyle = fg;
  if (sub) {
    g.font = '650 12px ' + KO_FONT;
    g.fillText(sub, cx, 14, 120);
  }
  const size = sub ? 34 : name.length < 6 ? 45 : 40;
  g.font = (use === 'cafe' ? 730 : 900) + ' ' + size + 'px ' + KO_FONT;
  g.shadowColor = '#0006';
  g.shadowOffsetY = 1.4;
  const spaced = name.length < 5 && /^[가-힣]+$/.test(name);
  g.fillText(spaced ? [...name].join(' ') : name, cx, sub ? 39 : 33, stamp ? 196 : 217);
}

function hash(s: string) {
  let n = 0;
  for (let i = 0; i < s.length; i++) n = (Math.imul(n, 31) + s.charCodeAt(i)) >>> 0;
  return n;
}

/** A course-sized atlas painted once, after the bundled Korean font is ready. */
export class ShopSigns {
  readonly texture: CanvasTexture;
  private boards = new Map<string, Board>();
  readonly windows: UV[] = [];

  constructor(houses: House[], low: boolean, anisotropy: number) {
    const entries = new Map<string, Use>(), detailed = new Set<string>();
    for (const h of houses) {
      if (h.label) entries.set(h.label, h.kind === 2 ? 'residence' : 'public');
      if (h.frontage) {
        for (const [name, use] of h.frontage.tenants) {
          entries.set(name, use);
          if (h.frontage.finish) {
            detailed.add(name);
            entries.set('|' + name, use);
          }
        }
        entries.set(h.frontage.address, 'address');
      }
    }
    const cols = 8,
      rows = Math.max(1, Math.ceil(entries.size / cols)) + (detailed.size ? 2 : 0),
      step = Math.min(detailed.size ? (low ? 48 : 88) : (low ? 40 : 64), Math.floor(4096 / rows));
    const canvas = document.createElement('canvas');
    canvas.width = cols * 4 * step;
    canvas.height = rows * step;
    const g = canvas.getContext('2d')!;
    g.scale(step / 64, step / 64);
    let at = 0;
    for (const [key, use] of entries) {
      const vertical = key.startsWith('|'), name = vertical ? key.slice(1) : key;
      const seed = hash(name),
        [bg, fg, accent] = known[name] ?? palette[use][seed % palette[use].length];
      const x = at % cols,
        y = Math.floor(at / cols);
      at++;
      g.save();
      g.translate(x * 256, y * 64);
      g.fillStyle = bg;
      g.fillRect(0, 0, 256, 64);
      g.fillStyle = accent;
      if (detailed.has(name)) lettering(g, name, use, [bg, fg, accent], vertical);
      else if (use === 'address') {
        const parts = name.trim().split(/\s+/);
        g.strokeStyle = '#f8fafb';
        g.lineWidth = 2.1;
        g.strokeRect(10, 6, 236, 52);
        g.fillStyle = '#fff';
        g.save();
        g.translate(128, 0);
        g.scale(2.2, 1);
        g.font = '700 16px ' + KO_FONT;
        g.textAlign = 'center';
        g.fillText(parts.at(-2) ?? '', 0, 25, 89);
        g.font = '800 27px ' + KO_FONT;
        g.fillText(parts.at(-1)!, 0, 53, 88);
        g.restore();
      } else if (use === 'store' || use === 'fuel') {
        g.fillRect(0, 4, 256, 5);
        g.fillRect(0, 55, 256, 5);
      } else if (use === 'clinic') {
        g.fillRect(13, 27, 27, 10);
        g.fillRect(21, 18, 11, 28);
      } else if (use === 'mart' || use === 'study' || use === 'auto') {
        g.fillRect(5, 4, 8, 56);
        g.fillRect(5, 56, 247, 4);
      } else if (use === 'food' && seed % 3 !== 0) {
        g.fillRect(12, 15, 6, 34);
        g.fillRect(238, 15, 6, 34);
      } else {
        g.fillRect(36, 8, 184, 1.6);
        g.fillRect(36, 54, 184, 1.6);
      }
      if (use !== 'address' && !detailed.has(name)) {
        const bold = use === 'cafe' || use === 'residence' || use === 'stay' ? 700 : 900;
        const size = name.length <= 5 ? 39 : name.length <= 9 ? 36 : 32;
        g.font = bold + ' ' + size + 'px ' + KO_FONT;
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillStyle = fg;
        g.shadowColor = '#0004';
        g.shadowOffsetY = 1;
        const label = name.length < 5 && /^[가-힣]+$/.test(name) ? [...name].join(' ') : name;
        g.fillText(label, use === 'clinic' ? 145 : 128, 34, use === 'clinic' ? 191 : 211);
      }
      g.restore();
      const rgb = parseInt((accent.length === 4 ? '#' + [...accent.slice(1)].map((v) => v + v).join('') : accent).slice(1), 16);
      this.boards.set(key, {
        uv: [(x + 0.02) / cols, 1 - (y + 0.93) / rows, (x + 0.98) / cols, 1 - (y + 0.07) / rows],
        tone: [((rgb >> 16) / 255) ** 2, (((rgb >> 8) & 255) / 255) ** 2, ((rgb & 255) / 255) ** 2],
      });
    }
    if (detailed.size) {
      for (let i = 0; i < cols; i++) {
        g.save();
        g.translate(i * 256, (rows - 2) * 64);
        paintWindow(g, i);
        g.restore();
        this.windows.push([(i + 0.01) / cols, 0.035 / rows, (i + 0.99) / cols, 1.966 / rows]);
      }
    }
    this.texture = new CanvasTexture(canvas);
    this.texture.colorSpace = SRGBColorSpace;
    this.texture.anisotropy = Math.min(8, anisotropy);
  }

  tint(name: string) {
    return this.boards.get(name)!.tone;
  }

  /** Bracketed, two-sided sign, with upright letters visible along the street. */
  blade(m: Masonry, e: Wall, name: string, centre: number, base: number, height: number, width: number) {
    const art = this.boards.get('|' + name);
    if (!art) return;
    const angle = Math.atan2(e.nx, e.nz), top = base + height;
    const at = (u: number, y: number, v: number): Point => [e.a.x + e.nz * u + e.nx * v, y, e.a.y - e.nx * u + e.nz * v];
    const [x, , z] = at(centre, base, 0.42 + width / 2);
    m.box(x, base - 0.045, z, 0.2, height + 0.09, width + 0.08, angle, [0.09, 0.096, 0.095]);
    for (const y of [base + 0.17, top - 0.25]) {
      const [u, , v] = at(centre, y, 0.21);
      m.box(u, y, v, 0.12, 0.083, 0.49, angle, [0.15, 0.16, 0.17]);
    }
    for (const side of [-1, 1]) {
      const u = centre + side * 0.11, right = 0.42 + (side < 0 ? width : 0), left = 0.42 + (side > 0 ? width : 0);
      m.quad(at(u, base, right), at(u, top, right), at(u, top, left), at(u, base, left), art.uv, PRINT, 1, [1, 1, 1], 1);
    }
  }

  /** Choose the face by actual outward normal, not by winding or a random seed. */
  wall(h: House, edges: Wall[]) {
    const a = h.frontage.bearing;
    const score = (e: Wall) => {
      const facing = e.nx * Math.sin(a) + e.nz * Math.cos(a);
      const along = ((e.a.x + e.b.x) / 2 - h.x) * Math.sin(a) + ((e.a.y + e.b.y) / 2 - h.z) * Math.cos(a);
      return Math.max(0, facing) ** 2 * Math.min(26, e.length) * (1 + Math.max(-0.65, along / h.radius) * 0.42);
    };
    return edges.reduce((a, b) => (score(a) > score(b) ? a : b));
  }

  /** Extruded panels inset in a dark aluminium frame with the print on the outer face. */
  panel(m: Masonry, e: Wall, name: string, centre: number, base: number, width: number, height: number, offset = 0.18, passive = false) {
    const art = this.boards.get(name);
    if (!art) return;
    const angle = Math.atan2(e.nx, e.nz);
    const at = (along: number, up: number, out: number): Point => [e.a.x + e.nz * along + e.nx * out, up, e.a.y - e.nx * along + e.nz * out];
    const [x, , z] = at(centre, base, offset / 2);
    m.box(x, base - 0.038, z, width + 0.08, height + 0.076, offset + 0.035, angle, [0.072, 0.075, 0.074]);
    const l = centre - width / 2,
      r = centre + width / 2,
      top = base + height,
      d = offset + 0.033;
    m.quad(at(l, base, d), at(r, base, d), at(r, top, d), at(l, top, d), art.uv, PRINT, 1, [1, 1, 1], passive ? 0 : 1);
  }

  /** Low stone address wall on the landscaped side of a residential parcel. */
  estate(m: Masonry, x: number, z: number, y: number, angle: number, name: string) {
    const nx = Math.sin(angle),
      nz = Math.cos(angle);
    const stone: Point = [0.23, 0.207, 0.18],
      dark: Point = [0.037, 0.046, 0.052];
    const box = (u: number, v: number, h: number, w: number, d: number, rise: number, tint: Point) => {
      m.box(x + u * nz + v * nx, y + h, z - u * nx + v * nz, w, rise, d, angle, tint);
    };
    box(0, 0, -1.62, 10.9, 1.4, 1.88, dark);
    box(0, 0, 0.26, 10.58, 1.12, 0.23, [0.5, 0.49, 0.46]);
    for (let i = -4; i <= 4; i++) {
      const h = i < -2 ? 2.08 : i > 2 ? 1.07 : 1.53;
      box(i * 1.11, 0, 0.48, 1.09, 0.87, h, stone);
      box(i * 1.11, 0, 0.48 + h, 1.113, 0.92, 0.078, dark);
    }
    const face: Wall = {
      a: new Vector2(x - 4 * nz + nx * 0.45, z + 4 * nx + nz * 0.45),
      b: new Vector2(x + 4 * nz + nx * 0.45, z - 4 * nx + nz * 0.45),
      nx,
      nz,
      length: 8,
    };
    this.panel(m, face, name, 4, y + 0.66, 5.38, 1.17, 0.09);
    for (let i = 0; i < 6; i++) box(-4.77 + i * 0.33, 0.48, 0.62, 0.11, 0.13, 1.87, [0.46, 0.34, 0.15]);
    for (const i of [-1, 1]) {
      box(i * 2.21, 0.79, 0.24, 0.44, 0.29, 0.23, dark);
      box(i * 2.21, 0.8, 0.472, 0.36, 0.23, 0.02, [0.83, 0.79, 0.59]);
    }
  }

  /** A drive-through pump island, confined to the same surveyed or inferred footprint. */
  forecourt(m: Masonry, h: House, e: Wall, floor: number) {
    const { tenants, address } = h.frontage;
    if (tenants[0][1] !== 'fuel' || e.length < 8) return false;
    const angle = Math.atan2(e.nx, e.nz),
      mid = e.length / 2;
    const point = (u: number, v: number) => new Vector2(e.a.x + e.nz * u + e.nx * v, e.a.y - e.nx * u + e.nz * v);
    let depth = 0;
    for (let j = 0; j < h.ring.length; j += 2) depth = Math.max(depth, (e.a.x - h.ring[j]) * e.nx + (e.a.y - h.ring[j + 1]) * e.nz);
    if (depth < 6) return false;
    const length = Math.min(12, depth) - 0.48,
      width = Math.min(29, e.length - 0.6);
    const accent = this.boards.get(tenants[0][0])!.tone;
    const charcoal: Point = [0.027, 0.035, 0.041],
      metal: Point = [0.62, 0.64, 0.65],
      fascia: Point = [0.018, 0.21, 0.23];
    const box = (u: number, v: number, y: number, w: number, d: number, height: number, color: Point) => {
      const spot = point(u, v);
      m.box(spot.x, floor + y, spot.y, w, height, d, angle, color);
    };
    const outer = (u: number, v: number, width: number, dir: number): Wall => {
      const nx = e.nx * Math.cos(dir) + e.nz * Math.sin(dir),
        nz = e.nz * Math.cos(dir) - e.nx * Math.sin(dir);
      const p = point(u, v);
      return {
        a: new Vector2(p.x - (nz * width) / 2, p.y + (nx * width) / 2),
        b: new Vector2(p.x + (nz * width) / 2, p.y - (nx * width) / 2),
        nx,
        nz,
        length: width,
      };
    };
    const band = outer(mid, -0.14, width, 0);
    box(mid, -length / 2 - 0.17, -0.78, width, length, 0.83, [0.36, 0.35, 0.32]);
    box(mid, -length / 2 - 0.17, 4.81, width, length, 0.24, metal);
    box(mid, -length / 2 - 0.17, 5.05, width, length, 1.12, fascia);
    box(mid, -length / 2 - 0.17, 6.17, width + 0.05, length + 0.05, 0.12, accent);
    for (const side of [-1, 1]) {
      const sidePanel = outer(mid + (side * width) / 2, -length / 2 - 0.17, length, (side * Math.PI) / 2);
      this.panel(m, sidePanel, tenants[0][0], length / 2, floor + 5.12, Math.min(6.3, length - 0.32), 0.94, 0.07);
    }
    this.panel(m, band, tenants[0][0], width / 2, floor + 5.09, Math.min(width * 0.78, tenants[0][0].length * 0.87 + 2.5), 1.01, 0.07);
    const n = width > 20 ? 4 : width > 13 ? 3 : 2;
    for (let k = 0; k < n; k++) {
      const u = mid + (width * (k - (n - 1) / 2)) / n,
        v = -length * 0.46;
      box(u, v, 0.04, 1.5, 4.62, 0.22, [0.48, 0.48, 0.46]);
      box(u, v, 0.2, 0.52, 0.58, 4.63, metal);
      box(u, v, 1.32, 0.55, 0.61, 0.66, fascia);
      for (const side of [-1, 1]) {
        const z = v + 1.23 * side;
        box(u, z, 0.23, 1.04, 0.72, 1.08, metal);
        box(u, z, 1.3, 1.04, 0.72, 0.63, fascia);
        box(u, z + 0.365 * side, 1.48, 0.7, 0.03, 0.28, charcoal);
        box(u - 0.16, z + 0.383 * side, 1.54, 0.31, 0.015, 0.14, [0.44, 0.69, 0.47]);
        for (const x of [-0.55, 0.55]) {
          box(u + x, z + 0.26, 0.45, 0.061, 0.061, 1.29, charcoal);
          box(u + x, z + 0.26, 1.69, 0.12, 0.12, 0.2, x < 0 ? accent : [0.36, 0.065, 0.064]);
        }
        box(u, v + side * 2.14, 0.25, 1.22, 0.15, 0.44, [0.86, 0.62, 0.02]);
      }
      if (k === 0) this.panel(m, outer(u, v + 0.32, 0.52, 0), address, 0.26, floor + 2.21, 0.48, 0.31, 0.04, true);
    }
    if (length > 8) {
      const depth = length > 10 ? 2.4 : 1.68;
      box(mid, -length + depth / 2 - 0.13, 0, width - 0.55, depth, 3.55, [0.49, 0.53, 0.5]);
      const count = Math.max(tenants.length - 1, 1),
        unit = (width - 1) / count;
      for (let k = 0; k < count; k++) {
        const u = mid + unit * (k - (count - 1) / 2),
          v = -length + depth - 0.11;
        box(u, v, 0.4, unit * 0.82, 0.04, 2.08, [0.062, 0.111, 0.138]);
        const edge = outer(u, v + 0.025, unit, 0);
        this.panel(m, edge, (tenants[k + 1] ?? tenants[0])[0], unit * 0.5, floor + 2.58, Math.min(unit - 0.33, 7), 0.88, 0.07);
      }
    }
    return true;
  }

  frontage(m: Masonry, h: House, e: Wall, floor: number, high: number, detail: boolean) {
    const width = e.length - 0.16,
      half = e.length * 0.5;
    if (width < 2.4) return;
    const angle = Math.atan2(e.nx, e.nz);
    const at = (along: number, up: number, out: number): Point => [e.a.x + e.nz * along + e.nx * out, up, e.a.y - e.nx * along + e.nz * out];
    const box = (u: number, y: number, f: number, w: number, b: number, d: number, tone: [number, number, number]) => {
      const [x, , z] = at(u, y, f);
      m.box(x, y, z, w, b, d, angle, tone);
    };
    const tenants = h.frontage.tenants;
    const lower = tenants.filter((t) => t[2] === 1);
    const upper = tenants.filter((t) => t[2] === 2);
    const strip = (list: Tenant[], floorY: number, storey: number, upstairs: boolean) => {
      if (!list.length) return;
      const cell = Math.min(11, width / list.length);
      const unit = Math.min(1.33, storey * 0.315, Math.max(0.84, cell * 0.23));
      const sill = floorY + storey - unit - 0.16;
      for (const [i, [name, trade]] of list.entries()) {
        const u = half + (i - (list.length - 1) * 0.5) * cell;
        this.panel(m, e, name, u, sill, cell - 0.13, unit, 0.25);
        if (!detail || upstairs) continue;
        const pi = at(u - cell * 0.5 + 0.1, floor, 0.15);
        m.box(pi[0], floor - 0.1, pi[2], 0.18, storey + 0.06, 0.36, angle, [0.28, 0.27, 0.24]);
        // Recessed entrances, step, sill and separate canvas awning with a sewn valance.
        box(u, floor - 0.15, 0.43, cell - 0.12, 0.28, 0.85, [0.39, 0.37, 0.35]);
        if (cell > 3.6) {
          // Aluminium shopfront mullions and a steel pull on the glass door.
          const top = sill - floor;
          const line: [number, number, number] = hash(name) % 3 === 0 ? [0.092, 0.084, 0.078] : [0.4, 0.43, 0.47];
          for (const dx of [-0.415, 0.12, 0.395]) box(u + cell * dx, floor + 0.11, 0.066, 0.052, top - 0.08, 0.082, line);
          box(u, floor + top - 0.09, 0.073, cell - 0.14, 0.076, 0.089, line);
          box(u + cell * 0.338, floor + 0.92, 0.13, 0.036, 0.68, 0.052, [0.68, 0.67, 0.64]);
          if (trade === 'store' || trade === 'clinic') {
            const tone = this.boards.get(name)!.tone;
            box(u, floor + 0.92, 0.124, cell - 0.24, 0.14, 0.014, tone);
            box(u, floor + 1.09, 0.124, cell - 0.24, 0.035, 0.014, [0.86, 0.86, 0.81]);
          }
        }
        if (trade === 'food' || trade === 'cafe' || trade === 'mart') {
          const tone = this.boards.get(name)!.tone;
          const band = cell - 0.15;
          const l = u - band / 2,
            r = u + band / 2;
          m.quad(
            at(l, sill - 0.31, 1.15),
            at(r, sill - 0.31, 1.15),
            at(r, sill - 0.005, 0.18),
            at(l, sill - 0.005, 0.18),
            [0, 0, band / 3, 0.25],
            19,
            1,
            tone,
            1,
          );
          box(u, sill - 0.46, 1.12, band, 0.16, 0.08, tone);
          box(u, sill - 0.47, 1.17, band, 0.03, 0.03, [0.85, 0.82, 0.69]);
        }
      }
    };
    const first = Math.min(3.9, high);
    strip(lower, floor, first, false);
    if (high - first > 2.55) strip(upper, floor + first, Math.min(3.4, high - first), true);
    if (detail && width > 3 && high > 2.8) {
      // The number belongs to the address point. It is not a synthetic street sequence.
      this.panel(m, e, h.frontage.address, 0.57, floor + 1.72, 0.77, 0.43, 0.18, true);
      if (high > 7.1) {
        const lip: [number, number, number] = hash(h.frontage.address) % 2 ? [0.52, 0.48, 0.43] : [0.14, 0.15, 0.16];
        for (const side of [-1, 1]) box(half + side * (width / 2 - 0.16), floor + 3.94, 0.115, 0.26, high - 3.94, 0.26, lip);
        box(half, floor + high - 0.16, 0.19, width + 0.03, 0.17, 0.38, lip);
      }
      if (width > 9 && high > 5.5 && !upper.length && hash(h.frontage.address) % 3 === 0) {
        // Condenser, protective grille and the two wall brackets above the shop window.
        box(1.37, floor + 4.21, 0.285, 1.15, 0.69, 0.54, [0.71, 0.69, 0.61]);
        for (let k = 0; k < 5; k++) box(1.37, floor + 4.34 + k * 0.09, 0.566, 0.9, 0.047, 0.03, [0.13, 0.14, 0.14]);
        for (const x of [1.02, 1.74]) box(x, floor + 4.12, 0.3, 0.075, 0.09, 0.66, [0.27, 0.26, 0.24]);
      }
    }
    // Thin double-sided projecting sign, readable in the direction of travel.
    const tenant = lower[0] ?? upper[0];
    if (!detail || !tenant || width < 5 || high < 4.2) return;
    const end = width - 0.5,
      y = floor + Math.min(high - 0.9, 3.92);
    const a = at(end, y, 0.16),
      b = at(end, y, 2.53);
    const side: Wall = { a: new Vector2(a[0], a[2]), b: new Vector2(b[0], b[2]), nx: -e.nz, nz: e.nx, length: 2.37 };
    box(end, y + 0.24, 1.2, 0.09, 0.09, 2.38, [0.1, 0.1, 0.1]);
    this.panel(m, side, tenant[0], 1.25, y, 2.2, 0.63, 0.08);
    this.panel(m, { a: side.b, b: side.a, nx: e.nz, nz: -e.nx, length: 2.37 }, tenant[0], 1.12, y, 2.2, 0.63, 0.08);
  }
}
