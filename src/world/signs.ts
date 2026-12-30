import { CanvasTexture, LinearMipmapLinearFilter, SRGBColorSpace } from 'three';

export const KO_FONT = '"Pretendard Variable", "Noto Sans CJK KR", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';

/** English names for the road signs. */
export const ROMAN: Record<string, string> = {
  서충주도서관: 'Seochungju Library',
  중앙탑중학교: 'Jungangtap Middle School',
  기업도시로: 'Gieopdosi-ro',
  기업도시2로: 'Gieopdosi 2-ro',
  기업도시3로: 'Gieopdosi 3-ro',
  원앙길: 'Wonang-gil',
  원앙1길: 'Wonang 1-gil',
  원앙9길: 'Wonang 9-gil',
  원앙4길: 'Wonang 4-gil',
  생활체육공원: 'Sports Park',
  '충주댐 인증센터': 'Chungju Dam',
  충주댐: 'Chungju Dam',
  충주호수로: 'Chungjuhosu-ro',
  '종민동 호반길': 'Jongmin-dong',
  '종댕이길 방면': 'Jongdaengi-gil',
  마즈막재: 'Majeumakjae',
  안림로: 'Allim-ro',
  금봉대로: 'Geumbong-daero',
  번영대로: 'Beonyeong-daero',
  국원대로: 'Gugwon-daero',
  연수로: 'Yeonsu-ro',
  연원로: 'Yeonwon-ro',
  충주산단5로: 'Chungjusandan 5-ro',
  '수안보 온천': 'Suanbo Hot Springs',
  물탕공원: 'Multang Park',
  벚꽃길: 'Cherry Blossom Road',
  수안보로: 'Suanbo-ro',
  '수회리 방면': 'Suhoe-ri',
  중원대로: 'Jungwon-daero',
  안보리: 'Anbo-ri',
  수안보온천제2터널: 'Suanbo Oncheon 2 Tunnel',
  수안보온천제1터널: 'Suanbo Oncheon 1 Tunnel',
  '탄금호 조정경기장': 'Tangeum Lake Rowing Center',
  중앙탑사적공원: 'Jungangtap Park',
  중앙탑길: 'Jungangtap-gil',
  청금로: 'Cheonggeum-ro',
  탄금교: 'Tangeumgyo Br.',
  탄금대로: 'Tangeum-daero',
  탄금대교: 'Tangeumdaegyo Br.',
  서부순환대로: 'Seobusunhwan-daero',
  오석리: 'Oseok-ri',
  김생로: 'Gimsaeng-ro',
  조정지댐: 'Regulation Dam',
};

type Rect = [number, number, number, number];
type Painter = (g: CanvasRenderingContext2D) => void;

const SIZE = 2048,
  CELL_W = 408,
  CELL_H = 120;

/** All printed panels of one course share a single texture. */
export class SignSheet {
  private cells = new Map<string, Rect>();
  private g: CanvasRenderingContext2D;
  readonly texture: CanvasTexture;

  constructor() {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = SIZE;
    this.g = canvas.getContext('2d')!;
    this.texture = new CanvasTexture(canvas);
    this.texture.colorSpace = SRGBColorSpace;
    this.texture.minFilter = LinearMipmapLinearFilter;
    this.texture.anisotropy = 8;
  }

  private cell(name: string, paint: Painter): Rect {
    const known = this.cells.get(name);
    if (known) return known;
    const n = this.cells.size,
      x = (n % 5) * CELL_W + 4,
      y = Math.floor(n / 5) * CELL_H + 4;
    // An exhausted sheet must never substitute the name of an unrelated place.
    if (y + CELL_H > SIZE) return [0, 0, 0, 0];
    const { g } = this;
    g.save();
    g.translate(x, y);
    g.beginPath();
    g.rect(0, 0, 400, 112);
    g.clip();
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    paint(g);
    g.restore();
    this.texture.needsUpdate = true;
    const rect: Rect = [(x + 1) / SIZE, 1 - (y + 111) / SIZE, (x + 399) / SIZE, 1 - (y + 1) / SIZE];
    this.cells.set(name, rect);
    return rect;
  }

  /** Guide sign: green for routes, brown for sights, blue for streets. */
  guide(name: string, kind: 'route' | 'place' | 'street' | 'bus' | 'tunnel', turn = 0) {
    return this.cell(`${kind}:${name}:${turn}`, (g) => {
      g.fillStyle = { route: '#00684a', place: '#6b3f26', street: '#1255a0', bus: '#14507a', tunnel: '#1d3f38' }[kind];
      g.fillRect(0, 0, 400, 112);
      g.strokeStyle = g.fillStyle = '#fdfdf8';
      g.lineWidth = 3;
      g.beginPath();
      g.roundRect(5, 5, 390, 102, 10);
      g.stroke();
      const arrow = kind === 'route' || kind === 'place',
        roman = ROMAN[name],
        x = arrow ? 234 : 200,
        width = arrow ? 278 : 360;
      if (arrow) {
        g.save();
        g.translate(50, 56);
        if (turn < 0) g.scale(-1, 1);
        g.fill(new Path2D(turn ? 'M-19 36 V-12 Q-19 -20 -10 -20 H8 V-34 L36 -12 L8 10 V-4 H-3 V36 Z' : 'M0 -40 L26 -8 H8 V38 H-8 V-8 H-26 Z'));
        g.restore();
      }
      g.font = `750 48px ${KO_FONT}`;
      g.fillText(name, x, roman ? 42 : 58, width);
      if (roman) {
        g.font = '600 25px Arial, sans-serif';
        g.fillText(roman, x, 84, width);
      }
    });
  }

  /** Name board of a building or park: dark letters on pale wood, or light on slate. */
  board(name: string) {
    return this.cell('board:' + name, (g) => {
      g.fillStyle = '#2a3a3f';
      g.fillRect(0, 0, 400, 112);
      g.strokeStyle = '#d9c9a4';
      g.lineWidth = 2;
      g.strokeRect(6, 6, 388, 100);
      g.fillStyle = '#f6f1e4';
      g.font = `750 56px ${KO_FONT}`;
      g.fillText(name, 200, 59, 364);
    });
  }

  civic(name: string, kind: 'library' | 'school' | 'spa') {
    return this.cell('civic:' + kind + name, (g) => {
      const spa = kind === 'spa',
        library = kind === 'library';
      g.fillStyle = spa ? '#513427' : library ? '#f7f3ec' : '#124966';
      g.fillRect(0, 0, 400, 112);
      const accent = spa ? '#edc484' : library ? '#137f8b' : '#95d7dc';
      g.fillStyle = accent;
      g.fillRect(0, 106, 400, 6);
      if (library) {
        for (const side of [-1, 1]) {
          g.fillStyle = side < 0 ? '#008d9a' : '#f3aa41';
          g.beginPath();
          g.moveTo(46, 37);
          g.lineTo(46 + side * 29, 24);
          g.lineTo(46 + side * 29, 70);
          g.lineTo(46, 82);
          g.fill();
        }
      } else if (spa) {
        g.strokeStyle = accent;
        g.lineWidth = 4;
        g.beginPath();
        for (const x of [30, 46, 62]) {
          g.moveTo(x, 66);
          g.bezierCurveTo(x + 14, 52, x - 11, 46, x, 27);
        }
        g.moveTo(16, 68);
        g.quadraticCurveTo(46, 94, 76, 68);
        g.stroke();
      }
      const x = spa || library ? 235 : 200;
      g.fillStyle = library ? '#163d4b' : '#fbf8ee';
      g.font = '800 ' + (library ? 54 : 48) + 'px ' + KO_FONT;
      g.fillText(name, x, library || spa ? 43 : 54, library || spa ? 296 : 374);
      if (library || spa) {
        g.font = '650 17px ' + KO_FONT;
        g.fillStyle = accent;
        g.fillText(library ? 'SEOCHUNGJU  LIBRARY' : 'SUANBO  HOT  SPRINGS', x, 83, 276);
      }
    });
  }

  schoolZone() {
    return this.cell('school-zone', (g) => {
      g.fillStyle = '#ffcc14';
      g.fillRect(0, 0, 400, 112);
      g.beginPath();
      g.arc(57, 56, 42, 0, 2 * Math.PI);
      g.fillStyle = '#fff';
      g.fill();
      g.strokeStyle = '#d22021';
      g.lineWidth = 9;
      g.stroke();
      g.fillStyle = '#182330';
      g.font = '850 48px ' + KO_FONT;
      g.fillText('30', 57, 59);
      g.font = '850 42px ' + KO_FONT;
      g.fillText('어린이 보호구역', 248, 42, 273);
      g.font = '800 24px ' + KO_FONT;
      g.fillText('천 천 히　 SCHOOL ZONE', 248, 85, 256);
    });
  }

  parking() {
    return this.cell('parking', (g) => {
      g.fillStyle = '#134993';
      g.fillRect(0, 0, 400, 112);
      g.fillStyle = '#fff';
      g.fillRect(10, 3, 380, 106);
      g.fillStyle = '#134993';
      g.fillRect(19, 5, 362, 74);
      g.fillStyle = '#fff';
      g.scale(4, 1);
      g.font = '850 76px Arial, sans-serif';
      g.fillText('P', 50, 45);
      g.fillStyle = '#153862';
      g.font = '800 22px ' + KO_FONT;
      g.fillText('주차장', 50, 94, 88);
    });
  }

  speed(limit: number) {
    return this.cell('speed' + limit, (g) => {
      g.translate(200, 56);
      g.scale(3.57, 1);
      g.fillStyle = '#fff';
      g.strokeStyle = '#d0201a';
      g.lineWidth = 10;
      g.beginPath();
      g.arc(0, 0, 48, 0, Math.PI * 2);
      g.fill();
      g.stroke();
      g.fillStyle = '#10151f';
      g.font = '800 54px Arial, sans-serif';
      g.fillText(String(limit), 0, 4, 72);
    });
  }

  chevron(right: boolean) {
    return this.cell('chevron' + right, (g) => {
      g.fillStyle = '#f7b500';
      g.fillRect(0, 0, 400, 112);
      if (!right) {
        g.translate(400, 0);
        g.scale(-1, 1);
      }
      g.fillStyle = '#141414';
      g.fill(new Path2D('M40 0 H204 L380 56 L204 112 H40 L214 56 Z'));
    });
  }

  warning(kind: 'curve' | 'fall' | 'cross') {
    return this.cell('warning' + kind, (g) => {
      g.translate(200, 56);
      g.scale(3.57, 1);
      g.fillStyle = '#f7c100';
      g.strokeStyle = '#d0201a';
      g.lineJoin = 'round';
      g.lineWidth = 9;
      const t = new Path2D('M0 -47 L50 42 H-50 Z');
      g.fill(t);
      g.stroke(t);
      g.strokeStyle = g.fillStyle = '#121212';
      g.lineWidth = 8;
      if (kind === 'curve') g.stroke(new Path2D('M-9 32 V20 C-9 6 11 6 11 -8 V-14'));
      else if (kind === 'fall') g.fill(new Path2D('M-22 34 L-6 -14 L2 6 L10 34 Z M12 2 a6 6 0 1 0 .1 0 M20 18 a5 5 0 1 0 .1 0'));
      else g.fill(new Path2D('M-5 -18 a7 7 0 1 0 10 0 Z M-14 34 L-4 6 L4 6 L16 34 L8 34 L0 16 L-7 34 Z'));
    });
  }

  /** White lettering on the asphalt; alpha-tested. */
  paint(text: string) {
    return this.cell('paint' + text, (g) => {
      g.fillStyle = '#fff';
      if (text === 'arrow') g.fill(new Path2D('M200 2 L390 46 L240 38 V110 H160 V38 L10 46 Z'));
      else if (text === 'left') g.fill(new Path2D('M20 40 L150 8 V28 H250 Q300 28 300 60 V110 H226 V62 Q226 54 214 54 H150 V74 Z'));
      else if (/^\d+$/.test(text)) {
        g.translate(200, 58);
        g.scale(2.7, 1);
        g.font = '800 108px Arial, sans-serif';
        g.fillText(text, 0, 2, 135);
      } else {
        const lines = text.split(' ');
        g.font = `800 ${lines.length > 1 ? 46 : 60}px ${KO_FONT}`;
        lines.forEach((l, i) => g.fillText(l, 200, 56 + (i - (lines.length - 1) / 2) * 52, 380));
      }
    });
  }

  dispose() {
    this.texture.dispose();
  }
}
