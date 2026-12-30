import { CanvasTexture, SRGBColorSpace } from 'three';
import { KO_FONT } from './mesh-kit.js';

export const ROMAN = {
  서충주도서관: 'West Chungju Library',
  중앙탑중학교: 'Jungangtap Middle School',
  기업도시로: 'Gieopdosi-ro',
  기업도시2로: 'Gieopdosi 2-ro',
  원앙길: 'Wonang-gil',
  원앙4길: 'Wonang 4-gil',
  기업도시3로: 'Gieopdosi 3-ro',
  생활체육공원: 'Sports Park',
  '충주댐 인증센터': 'Chungju Dam',
  충주댐: 'Chungju Dam',
  '종민동 호반길': 'Jongmin-dong',
  '종댕이길 방면': 'Jongdaengi-gil',
  마즈막재: 'Majumakjae Pass',
  금봉대로: 'Geumbong-daero',
  국원대로: 'Gugwon-daero',
  충주산단5로: 'Chungjusandan 5-ro',
  '수안보 온천': 'Suanbo Hot Springs',
  물탕공원: 'Multang Park',
  벚꽃길: 'Suanbo-ro',
  '수회리 방면': 'Suhoe-ri',
  중원대로: 'Jungwon-daero',
  안보리: 'Anbo-ri',
  수안보온천제2터널: 'Suanbo Oncheon 2 Tunnel',
  수안보온천제1터널: 'Suanbo Oncheon 1 Tunnel',
  '탄금호 조정경기장': 'Rowing Regatta Course',
  중앙탑사적공원: 'Jungangtap Park',
  청금로: 'Cheonggeum-ro',
  탄금교: 'Tangeumgyo Br.',
  탄금대교: 'Tangeumdaegyo Br.',
  서부순환대로: 'Seobusunhwan-daero',
  오석리: 'Oseok-ri',
  조정지댐: 'Regulating Dam',
};

export class SignSheet {
  store = new Map();
  ctx = document.createElement('canvas').getContext('2d');
  texture;
  constructor() {
    ((this.ctx.canvas.width = this.ctx.canvas.height = 2048),
      (this.texture = new CanvasTexture(this.ctx.canvas)),
      (this.texture.colorSpace = SRGBColorSpace),
      (this.texture.anisotropy = 8));
  }
  tile(e, t) {
    const n = this.store.get(e);
    if (n) return n;
    const r = this.store.size,
      a = (r % 5) * 404 + 4,
      o = Math.floor(r / 5) * 119 + 4;
    if (o + 112 > 2048) throw new Error('Road sign sheet is full');
    const s = this.ctx;
    (s.save(),
      s.translate(a, o),
      s.beginPath(),
      s.rect(0, 0, 396, 111),
      s.clip(),
      (s.fillStyle = '#fff'),
      (s.textAlign = 'center'),
      (s.textBaseline = 'middle'),
      t(s),
      s.restore());
    const f = [(a + 1) / 2048, 1 - (o + 110) / 2048, (a + 395) / 2048, 1 - (o + 1) / 2048];
    return (this.store.set(e, f), f);
  }
  sign(e, t = 'route', n = 0) {
    return this.tile(t + e + n, (r) => {
      ((r.fillStyle = {
        route: '#086743',
        place: '#66402d',
        bus: '#164961',
        tunnel: '#18443f',
        street: '#11578c',
      }[t]),
        r.fillRect(0, 0, 396, 111),
        (r.strokeStyle = '#fffcf4'),
        (r.lineWidth = 3),
        r.beginPath(),
        r.roundRect(5, 5, 386, 101, 9),
        r.stroke(),
        (r.fillStyle = '#fff'));
      const a = ROMAN[e],
        o = t === 'route' || t === 'place';
      o &&
        (r.save(),
        r.translate(49, 54),
        n < 0 && r.scale(-1, 1),
        r.fill(
          new Path2D(
            n ? 'M-19 34 V-14 H5 V-30 L34 -7 L5 16 V0 H-4 V34 Z' : 'M0 -37 L27 -3 H8 V35 H-8 V-3 H-27 Z',
          ),
        ),
        r.restore());
      const s = o ? 230 : 198,
        f = o ? 275 : 345;
      ((r.font = '750 47px ' + KO_FONT),
        r.fillText(e, s, a ? 39 : 58, f),
        a && ((r.font = '600 25px Arial,sans-serif'), r.fillText(a, s, 82, f)));
    });
  }
  speed(e) {
    return this.tile('speed' + e, (t) => {
      (t.translate(198, 55),
        t.scale(3.55, 1),
        (t.fillStyle = '#fff'),
        (t.strokeStyle = '#cd261b'),
        (t.lineWidth = 9),
        t.beginPath(),
        t.arc(0, 0, 48, 0, Math.PI * 2),
        t.fill(),
        t.stroke(),
        (t.fillStyle = '#111827'),
        (t.font = 'bold 58px Arial,sans-serif'),
        t.fillText(String(e), 0, 3, 74));
    });
  }
  paint(e) {
    return this.tile('paint' + e, (t) => {
      if (((t.fillStyle = '#edebe3'), e === 'arrow'))
        t.fill(new Path2D('M198 3 L392 46 L240 36 V109 H156 V36 L4 46 Z'));
      else if (e === 'slow' || e === 'school') {
        const n = e === 'slow' ? '천천히' : '어린이 보호구역';
        t.font = 'bold 40px ' + KO_FONT;
        const r = n.split(' ');
        r.length === 1
          ? t.fillText(n, 198, 58, 370)
          : r.forEach((a, o) => t.fillText(a, 198, o * 51 + 29, 370));
      } else
        ((t.font = 'bold 111px Arial,sans-serif'),
          t.save(),
          t.translate(198, 58),
          t.scale(2.7, 1),
          t.fillText(e, 0, 0, 135),
          t.restore());
    });
  }
  chevron(e) {
    return this.tile(e ? 'bendR' : 'bendL', (t) => {
      ((t.fillStyle = '#ffbc07'),
        t.fillRect(0, 0, 396, 111),
        e || (t.translate(396, 0), t.scale(-1, 1)),
        (t.fillStyle = '#1a1a19'),
        t.fill(new Path2D('M40 0 H202 L377 55 L202 111 H40 L210 55 Z')));
    });
  }
}
