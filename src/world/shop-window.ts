import type { Trade } from './district';
import { KO_FONT } from './signs';

/** Eight 2:1 shop interiors occupy just two more rows of the existing sign sheet. */
export function windowKind(name: string, use: Trade, seed: number) {
  if (name.includes('세탁') || name === '크린토피아') return 7;
  if (use === 'store' || use === 'mart') return name === '이마트24' || name === '하나로마트' ? 0 : 1;
  if (use === 'clinic' || use === 'retail') return 6;
  if (use === 'cafe') return name === '뚜레쥬르' || name.includes('베이커리') ? 5 : 4;
  return 2 + (seed % 2);
}

/** Perspective interior seen through tinted plate glass. The mesh supplies the
 * exterior door, window frames, vinyl lettering, posters and shade. */
export function paintWindow(g: CanvasRenderingContext2D, variant: number) {
  let seed = 731 + variant;
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const rect = (x: number, y: number, w: number, h: number, colour: string) => {
    g.fillStyle = colour;
    g.fillRect(x, y, w, h);
  };
  const poly = (colour: string, ...xy: number[]) => {
    g.fillStyle = colour;
    g.beginPath();
    g.moveTo(xy[0], xy[1]);
    for (let k = 2; k < xy.length; k += 2) g.lineTo(xy[k], xy[k + 1]);
    g.closePath();
    g.fill();
  };
  const lamp = (x: number, y: number, w: number, h: number, colour: string) => {
    g.shadowColor = colour;
    g.shadowBlur = 7;
    rect(x, y, w, h, colour);
    g.shadowBlur = 0;
  };
  const dark = '#192127',
    warm = '#ffdc98',
    white = '#e9f7ef';
  const store = variant <= 1 || variant === 6,
    diner = variant >= 2 && variant <= 5;
  const t = diner ? warm : white;
  g.save();
  g.beginPath();
  g.rect(0, 0, 256, 128);
  g.clip();
  // Ceiling, floor and two return walls.
  rect(0, 0, 256, 128, diner ? '#393532' : '#576467');
  rect(40, 27, 178, 64, diner ? '#8b684e' : '#79969b');
  poly(diner ? '#62503e' : '#627573', 0, 0, 40, 27, 40, 93, 0, 128);
  poly(diner ? '#514335' : '#6b8084', 256, 0, 218, 27, 218, 93, 256, 128);
  poly(diner ? '#493930' : '#687375', 0, 128, 40, 89, 218, 89, 256, 128);
  for (let i = 0; i < 7; i++) {
    const x = i * 50 - 20,
      q = 33 + i * 32;
    poly('#1017204f', x, 128, q, 90, q + 0.6, 90, x + 1.5, 128);
    poly('#161b224c', x, 0, q, 27, q + 0.9, 27, x + 2, 0);
  }
  for (const y of [94, 101, 111, 124]) rect(0, y, 255, 1, '#1e252734');
  for (const y of [8, 21]) {
    for (let x = 14; x < 242; x += 58) {
      if (diner) {
        rect(x + 9, y, 1.2, 15, dark);
        poly(dark, x + 1, y + 21, x + 6, y + 15, x + 13, y + 15, x + 19, y + 21);
        lamp(x + 4, y + 20, 12, 2, t);
      } else lamp(x, y, 39, 2.7, t);
    }
  }
  function shelves(left: number, base: number, width: number, rows: number, step: number) {
    const goods = ['#8dab78', '#bf4d2f', '#dd9e31', '#255585', '#86aab0', '#55765f', '#c9c5b2', '#cca274', '#e4d7be'];
    rect(left, base - rows * step, width, rows * step + 3, dark);
    for (let k = 0; k < rows; k++) {
      const y = base - k * step;
      rect(left + 1, y - step + 1, width - 2, step - 2, '#414945');
      for (let x = left + 2; x < left + width - 4;) {
        const w = 1.8 + random() * 3.5,
          h = step * (0.46 + random() * 0.41);
        const paint = goods[Math.floor(random() * goods.length)];
        rect(x, y - h, w, h - 0.6, paint);
        rect(x, y - h * 0.75, w * 0.8, h * 0.28, '#f7efd499');
        x += w + 0.55;
      }
      rect(left, y - 1, width, 1.8, '#bba786');
      for (let x = left + 3; x < left + width - 6; x += 9) rect(x, y - 1.25, 5, 1.6, '#dedfce');
    }
  }
  if (store) {
    for (let i = 0; i < 6; i++) {
      shelves(42 + i * 29, 88, 27, 6, 8.1);
      lamp(43 + i * 29, 35, 24, 2.5, i % 3 === 1 ? warm : white);
    }
    shelves(4, 111, 55, 4, 13);
    shelves(84, 102, 60, 4, 11.5);
    if (variant === 6) {
      rect(48, 72, 108, 35, '#bebca8');
      rect(45, 69, 114, 5, '#414f55');
      rect(92, 78, 16, 23, '#00856f');
      rect(87, 82, 26, 11, '#00856f');
    }
    rect(164, 81, 92, 28, '#393738');
    rect(162, 76, 94, 6, '#b1aba2');
    rect(201, 62, 18, 14, dark);
    rect(203, 64, 14, 10, '#486c75');
  } else if (diner) {
    for (let x = 37; x < 220; x += 6) rect(x, 29, 1.2, 60, '#4b3932');
    const coffee = variant === 4 || variant === 5;
    rect(40, 54, 92, 36, '#44322d');
    rect(37, 52, 99, 4, '#bc9165');
    for (let i = 0; i < 3; i++) {
      const x = 46 + i * 27;
      rect(x, 31, 25, 18, coffee || variant === 2 ? dark : '#e7cda6');
      rect(x + 4, 33, 14, 2, coffee || variant === 2 ? '#f8cb80' : '#893727');
      for (let n = 0; n < 4; n++) rect(x + 3, 37 + n * 2.6, 13 + random() * 7, 0.83, coffee || variant === 2 ? '#d6cebb' : '#333632');
    }
    shelves(166, 81, 43, 3, 11);
    if (coffee) {
      rect(12, 72, 141, 29, '#51382a');
      for (let x = 12; x < 150; x += 3) rect(x, 75, 0.8, 23, '#865f44');
      rect(9, 69, 146, 5, '#b99770');
      rect(30, 51, 34, 18, '#222327');
      rect(33, 54, 28, 6, '#7e8982');
      lamp(35, 56, 3, 2, warm);
      rect(86, 51, 65, 33, '#243032');
      for (let i = 0; i < 3; i++) {
        const y = 53 + i * 9.5;
        for (let j = 0; j < 6; j++) {
          const x = 90 + j * 10,
            size = random() * 2;
          rect(x, y + size, 7, 6 - size, variant === 5 ? '#d4904b' : '#cdb086');
          rect(x + 1, y + size, 5, 2, '#e2c69c');
        }
        lamp(88, y + 6.2, 61, 1.45, warm);
      }
    }
    for (const x of coffee ? [178, 230] : [8, 68, 131, 194]) {
      for (const dx of [-7, 27]) {
        rect(x + dx, 83, 16, 16, variant === 2 ? '#874229' : '#222427');
        rect(x + dx + 2, 96, 2, 22, dark);
        rect(x + dx + 13, 96, 2, 22, dark);
      }
      rect(x + 14, 93, 4, 22, dark);
      poly('#956742', x - 4, 93, x + 3, 85, x + 30, 85, x + 37, 93);
      rect(x - 4, 93, 41, 3, '#40291f');
      rect(x + 18, 78, 4, 11, '#33583b');
      rect(x + 8, 81, 6, 7, '#b6b398');
    }
  } else {
    // Clothes rail and a row of front-loading washing machines.
    rect(6, 33, 238, 2.5, '#a9b4ae');
    for (let x = 8; x < 238; x += 8) {
      const h = 61 + random() * 13;
      poly(['#d5cec1', '#3d506b', '#567679', '#af9377'][Math.floor(random() * 4)], x, 36, x + 7, 43, x + 6, h, x - 4, h, x - 6, 43);
    }
    for (let x = 22; x < 223; x += 43) {
      rect(x, 68, 40, 46, '#b5c2c0');
      rect(x + 2, 71, 36, 6, '#525863');
      for (const r of [15, 12, 9]) {
        g.fillStyle = r === 12 ? '#718083' : '#142633';
        g.beginPath();
        g.arc(x + 20, 95, r, 0, 2 * Math.PI);
        g.fill();
      }
    }
  }
  // Soft exterior reflections, with different light falloff across the reveal.
  rect(0, 0, 256, 128, diner ? '#08142150' : '#0b203954');
  const sheen = g.createLinearGradient(0, 11, 18, 104);
  sheen.addColorStop(0, '#a1c4db49');
  sheen.addColorStop(0.48, '#b7cee924');
  sheen.addColorStop(1, '#92a2a61c');
  g.fillStyle = sheen;
  g.fillRect(0, 0, 256, 128);
  for (const x of [7, 112, 203]) poly('#d8e4ef0c', x - 42, 128, x + 9, 0, x + 31, 0, x - 23, 128);
  rect(0, 0, 256, 5, '#07101e6c');
  rect(0, 118, 256, 10, '#07101e7a');
  g.fillStyle = '#eee9d8';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '800 6px ' + KO_FONT;
  g.fillText('출입문', 204, 70);
  g.restore();
}
