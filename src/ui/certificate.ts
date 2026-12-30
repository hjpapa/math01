import { PLACES } from '../game/places';
import { placeImage, type Stamps } from './guide';
import { keep } from './keepsake';
import { toBlob } from './photo';

const load = (url: string) =>
  new Promise<HTMLImageElement | undefined>((done) => {
    const image = new Image();
    image.onload = () => done(image);
    image.onerror = () => done(undefined);
    image.src = url;
  });

/** A keepsake for those who have met every sight. */
export async function createCertificate(stamps: Stamps) {
  const w = 1600,
    h = 2200,
    canvas = document.createElement('canvas'),
    g = canvas.getContext('2d')!,
    images = await Promise.all(PLACES.map((p) => load(placeImage(p.id)))),
    font = (size: number, weight: number) => `${weight} ${size}px "Pretendard Variable", sans-serif`;
  canvas.width = w;
  canvas.height = h;
  g.fillStyle = '#f7f3ea';
  g.fillRect(0, 0, w, h);
  g.strokeStyle = '#1f4a5c';
  g.lineWidth = 6;
  g.strokeRect(48, 48, w - 96, h - 96);
  g.lineWidth = 1.5;
  g.strokeRect(64, 64, w - 128, h - 128);
  g.textAlign = 'center';
  g.fillStyle = '#c0392b';
  g.font = '900 54px "Barlow Condensed", sans-serif';
  g.fillText('CHUNGJU DRIVE', w / 2, 190);
  g.fillStyle = '#17303c';
  g.font = font(118, 800);
  g.fillText('충주 한 바퀴 완주', w / 2, 330);
  g.font = font(38, 500);
  g.fillStyle = '#3f5661';
  g.fillText('충주호에서 탄금호, 수안보와 서충주까지', w / 2, 410);
  g.fillText('네 갈래 길 위의 명소 열여섯 곳을 모두 만났습니다.', w / 2, 462);
  const size = 330,
    gap = 26,
    left = (w - 4 * size - 3 * gap) / 2;
  PLACES.forEach((p, i) => {
    const x = left + (i % 4) * (size + gap),
      y = 540 + Math.floor(i / 4) * 330,
      image = images[i];
    g.save();
    g.beginPath();
    g.roundRect(x, y, size, 210, 14);
    g.clip();
    g.fillStyle = '#c9d6d9';
    g.fillRect(x, y, size, 210);
    if (image) {
      const s = Math.max(size / image.width, 210 / image.height);
      g.drawImage(image, x + (size - image.width * s) / 2, y + (210 - image.height * s) / 2, image.width * s, image.height * s);
    }
    g.restore();
    g.fillStyle = '#17303c';
    g.font = font(29, 700);
    g.fillText(p.name, x + size / 2, y + 252, size);
    g.font = font(22, 500);
    g.fillStyle = '#6b7e86';
    g.fillText(stamps.day(p.id) ?? '', x + size / 2, y + 284);
  });
  const last = PLACES.map((p) => stamps.day(p.id) ?? '').sort().pop();
  g.fillStyle = '#17303c';
  g.font = font(44, 700);
  g.fillText(last ?? '', w / 2, 1960);
  g.save();
  g.translate(w - 330, 1950);
  g.rotate(-0.16);
  g.strokeStyle = g.fillStyle = '#c0392b';
  g.lineWidth = 9;
  g.beginPath();
  g.arc(0, 0, 118, 0, 7);
  g.stroke();
  g.lineWidth = 3;
  g.beginPath();
  g.arc(0, 0, 102, 0, 7);
  g.stroke();
  g.font = font(62, 800);
  g.fillText('충주', 0, 2);
  g.font = font(32, 700);
  g.fillText('완주', 0, 50);
  g.restore();
  g.fillStyle = '#6b7e86';
  g.font = font(24, 500);
  g.fillText('게임 CHUNGJU DRIVE의 기념 이미지이며 공식 증명서가 아닙니다.', w / 2, 2090);
  keep(await toBlob(canvas, 'image/png'), 'chungju-drive-완주.png');
}
