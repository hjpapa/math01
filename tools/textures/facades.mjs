/**
 * Draws one bay by one storey of every Korean facade the town needs, in Chromium's canvas,
 * and stacks them into two strips: public/textures/facade.webp (colour) and
 * facade-relief.webp (normal x, normal y, glass; alpha: lit sign).
 *
 *   node tools/textures/facades.mjs        (needs Playwright)
 */
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url)),
  out = join(here, '..', '..', 'public', 'textures'),
  require = createRequire(join(execSync('npm root -g').toString().trim(), 'x.js')),
  { chromium } = require('playwright');

/** Runs in the page. */
function draw() {
  const N = 384;
  let seed = 1;
  const rnd = () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },
    r = (a, b) => a + (b - a) * rnd(),
    pick = (l) => l[Math.floor(rnd() * l.length)],
    make = () => {
      const c = document.createElement('canvas');
      c.width = c.height = N;
      return c.getContext('2d', { willReadFrequently: true });
    },
    KO = 'Pretendard,sans-serif';
  const layers = [];
  /** paint(g colour, h height 0-255, m masks: red glass, green glow) in a 100 x 100 space. */
  const layer = (name, s, paint) => {
    seed = s * 7919;
    const g = make(),
      h = make(),
      m = make();
    for (const c of [g, h, m]) c.scale(N / 100, N / 100);
    h.fillStyle = '#808080';
    h.fillRect(0, 0, 100, 100);
    m.fillStyle = '#000';
    m.fillRect(0, 0, 100, 100);
    const box = (x, y, w, d, color, height, glass = 0, glow = 0) => {
      if (color) {
        g.fillStyle = color;
        g.fillRect(x, y, w, d);
      }
      if (height !== undefined) {
        h.fillStyle = `rgb(${height},${height},${height})`;
        h.fillRect(x, y, w, d);
      }
      m.fillStyle = `rgb(${glass * 255},${glow * 255},0)`;
      m.fillRect(x, y, w, d);
    };
    const grain = (count, dark, size = 1.2) => {
      for (let i = 0; i < count; i++) {
        g.fillStyle = rnd() > 0.5 ? `rgba(255,255,255,${dark})` : `rgba(0,0,0,${dark})`;
        g.fillRect(r(0, 100), r(0, 100), r(0.2, size), r(0.2, size));
      }
    };
    const stain = (n, a) => {
      for (let i = 0; i < n; i++) {
        const x = r(0, 100),
          w = r(0.6, 3),
          l = r(20, 80),
          k = g.createLinearGradient(0, 0, 0, l);
        k.addColorStop(0, `rgba(60,55,48,${a})`);
        k.addColorStop(1, 'rgba(60,55,48,0)');
        g.fillStyle = k;
        g.fillRect(x, 0, w, l);
      }
    };
    /** Aluminium sash window with sky-dark glass, curtains and sills. */
    const windowAt = (x, y, w, d, { panes = 2, frame = '#d8dadb', curtain = 0.5, low = 0, tint = 0, deep = 60 } = {}) => {
      box(x - 0.9, y - 0.9, w + 1.8, d + 1.8, 'rgba(0,0,0,.35)', deep + 20);
      box(x, y, w, d, frame, 105);
      const pw = w / panes;
      for (let i = 0; i < panes; i++) {
        const px = x + i * pw + 1,
          p2 = pw - 2,
          k = g.createLinearGradient(px, y, px + p2 * 0.4, y + d),
          base = tint || r(22, 40);
        k.addColorStop(0, `rgb(${base + 12},${base + 20},${base + 28})`);
        k.addColorStop(1, `rgb(${base - 6},${base - 2},${base + 4})`);
        box(px, y + 1, p2, d - 2, k, deep, 1);
        if (rnd() < curtain) {
          const c = pick(['rgba(226,220,206,.62)', 'rgba(205,210,214,.55)', 'rgba(214,190,160,.5)', 'rgba(170,186,200,.45)']),
            cw = p2 * r(0.25, 1);
          g.fillStyle = c;
          g.fillRect(rnd() > 0.5 ? px : px + p2 - cw, y + 1, cw, (d - 2) * r(0.55, 1));
        }
        if (low) box(px, y + d * (1 - low), p2, 0.9, frame, 110);
      }
      box(x - 1.2, y + d, w + 2.4, 1.6, '#c9c6bd', 170);
    };
    const text = (s, x, y, w, size, color, weight = 900) => {
      g.font = `${weight} ${size}px ${KO}`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillStyle = color;
      g.fillText(s, x, y, w);
    };
    const wall = (color, noise = 0.045) => {
      box(0, 0, 100, 100, color, 128);
      grain(2600, noise);
    };
    paint({ g, h, m, box, grain, stain, windowAt, text, wall });
    layers.push({ name, g, h, m });
  };

  // ---- apartments: enclosed balconies, one flat bay wide
  for (let i = 0; i < 4; i++)
    layer('apt-front', 11 + i, ({ box, wall, windowAt, g, stain }) => {
      wall('#e9e6df');
      box(0, 0, 100, 7, '#dcd8cf', 175);
      box(0, 7, 100, 3, 'rgba(0,0,0,.22)', 90);
      windowAt(5, 12, 90, 52, { panes: 4, curtain: 0.42, frame: '#e4e6e6' });
      box(3, 66, 94, 30, '#d9d5cb', 150);
      for (let k = 0; k < 13; k++) box(5 + k * 7.2, 68, 0.9, 26, 'rgba(120,118,112,.5)', 120);
      if (i === 2) box(70, 70, 20, 20, '#c8cac8', 220);
      if (i === 2) {
        g.strokeStyle = '#8b8f8f';
        g.lineWidth = 0.7;
        for (let k = 0; k < 7; k++) {
          g.beginPath();
          g.arc(80, 80, 1.5 + k * 1.2, 0, 7);
          g.stroke();
        }
      }
      stain(5, 0.12);
    });
  for (let i = 0; i < 2; i++)
    layer('apt-rear', 21 + i, ({ box, wall, windowAt, stain }) => {
      wall('#e3dfd6');
      windowAt(i ? 18 : 30, 26, i ? 26 : 40, 34, { panes: 2 });
      if (i) windowAt(66, 30, 14, 22, { panes: 1 });
      box(92, 0, 2, 100, '#cfcbc0', 190);
      stain(7, 0.13);
    });
  // ---- brick villas
  const bricks = (box, g, tones, w = 7.1, d = 2.35) => {
    for (let y = 0, k = 0; y < 100; y += d, k++)
      for (let x = k % 2 ? -w / 2 : 0; x < 100; x += w) box(x + 0.22, y + 0.2, w - 0.44, d - 0.4, pick(tones), 150 + r(-10, 14));
    void g;
  };
  [
    ['#8c4a38', '#96543f', '#7e4133', '#a05c45'],
    ['#b98f6d', '#c39a78', '#ad8362', '#bf9672'],
    ['#6b5a50', '#756459', '#5f5048', '#7d6c60'],
    ['#c9bfae', '#d1c8b8', '#bfb5a3', '#cbc2b1'],
  ].forEach((tones, i) =>
    layer('villa', 31 + i, ({ box, wall, windowAt, g, stain }) => {
      wall(['#6f5a50', '#a39382', '#55483f', '#b3aa9b'][i]);
      bricks(box, g, tones);
      box(0, 0, 100, 5.5, '#cfcac0', 180);
      windowAt(20, 24, 56, 44, { panes: 2, curtain: 0.6 });
      if (i % 2) for (let k = 0; k < 9; k++) box(21 + k * 6.8, 50, 0.8, 20, '#b9bcbd', 215);
      stain(5, 0.16);
    }),
  );
  // ---- offices and shops above street level
  const upstairs = ['한빛학원', '중앙치과', '호암태권도', '늘봄미용실', '탄금노래방', '계명한의원', '국원당구장', '연수피아노'];
  for (let i = 0; i < 4; i++)
    layer('shop-upper', 41 + i, ({ box, wall, windowAt, text }) => {
      wall(['#d6d1c6', '#c2b9ab', '#aeb3b5', '#d9cfc0'][i]);
      if (i === 1) for (let y = 0; y < 100; y += 12.5) box(0, y, 100, 0.6, 'rgba(0,0,0,.18)', 95);
      windowAt(4, 34, 92, 48, { panes: 3, curtain: 0.3, frame: i === 2 ? '#4a4f52' : '#c9cccd' });
      const [bg, fg] = [
        ['#c22f28', '#fff'],
        ['#1f5fa8', '#fff'],
        ['#f3efe4', '#222'],
        ['#2c7a4b', '#fff'],
      ][i];
      box(6, 9, 88, 19, bg, 205, 0, 0.75);
      text(upstairs[i * 2], 50, 19, 80, 15, fg);
      if (i !== 2) text(upstairs[i * 2 + 1], 50, 60, 84, 13, 'rgba(255,255,255,.82)');
    });
  for (let i = 0; i < 2; i++)
    layer('office', 51 + i, ({ box, wall, g }) => {
      wall(i ? '#8d979c' : '#b9b7af');
      const k = g.createLinearGradient(0, 0, 60, 100);
      k.addColorStop(0, i ? '#33505f' : '#3a4a52');
      k.addColorStop(1, i ? '#152a36' : '#1b262c');
      box(1.5, 8, 47, 84, k, 70, 1);
      box(51.5, 8, 47, 84, k, 70, 1);
      box(0, 62, 100, 2, i ? '#9aa6ab' : '#a7a59d', 150);
    });
  // ---- detached houses
  for (let i = 0; i < 2; i++)
    layer('house', 61 + i, ({ wall, windowAt, stain }) => {
      wall(i ? '#e6e0d2' : '#efece4', 0.06);
      windowAt(22, 26, 56, 40, { panes: 2, curtain: 0.7, frame: i ? '#7a6350' : '#e3e4e3' });
      stain(4, 0.14);
    });
  layer('house-door', 63, ({ wall, box, windowAt }) => {
    wall('#ebe6da', 0.06);
    box(30, 22, 38, 78, '#6a4a34', 90);
    box(33, 25, 32, 72, '#7d5a40', 110);
    box(45, 30, 12, 30, '#20282c', 70, 1);
    windowAt(76, 30, 18, 26, { panes: 1 });
    box(22, 14, 54, 5, '#8f8a80', 220);
  });
  layer('plaster', 64, ({ wall, stain }) => {
    wall('#e9e6de', 0.05);
    stain(12, 0.13);
  });
  // ---- factories
  const panel = (box, light, dark, step = 4) => {
    for (let x = 0; x < 100; x += step) {
      box(x, 0, step * 0.55, 100, light, 160);
      box(x + step * 0.55, 0, step * 0.45, 100, dark, 105);
    }
  };
  layer('factory', 71, ({ box, stain }) => {
    panel(box, '#dfe2e2', '#cfd3d3');
    stain(6, 0.1);
  });
  layer('factory-window', 72, ({ box, windowAt, stain }) => {
    panel(box, '#dfe2e2', '#cfd3d3');
    windowAt(6, 34, 88, 20, { panes: 5, curtain: 0.05 });
    stain(6, 0.1);
  });
  layer('factory-door', 73, ({ box }) => {
    panel(box, '#dfe2e2', '#cfd3d3');
    box(12, 14, 76, 86, '#5d6569', 80);
    for (let y = 16; y < 100; y += 4) box(14, y, 72, 2.4, '#a9b2b6', 130);
    box(8, 6, 84, 5, '#3b6d95', 230);
  });
  layer('school', 74, ({ box, wall, windowAt }) => {
    wall('#d9b79a', 0.05);
    box(0, 0, 100, 16, '#f0ede4', 160);
    windowAt(5, 24, 90, 46, { panes: 4, curtain: 0.5, frame: '#f1f2f1' });
    box(0, 80, 100, 3, '#f0ede4', 170);
  });
  // ---- street-level shops: invented names, everyday trades
  [
    ['충주사과베이커리', '#7b2d22', '#ffe9b8', '#5a3b2c'],
    ['호반커피', '#22383b', '#f3eee2', '#2a2d2e'],
    ['열린약국', '#f7f5ec', '#1a7a4c', '#e6e8e6'],
    ['중원식당', '#b8322a', '#fff6df', '#8c5a3c'],
    ['우리마트', '#125a9c', '#ffe26a', '#d9dcdc'],
    ['탄금부동산', '#e59a22', '#231c14', '#c9c5bb'],
    ['달래강매운탕', '#2f4f7a', '#ffffff', '#a58a68'],
    ['늘봄꽃집', '#40614a', '#fffbe0', '#e9e4d6'],
  ].forEach(([name, bg, fg, base], i) =>
    layer('front', 81 + i, ({ box, wall, text, g }) => {
      wall(base);
      box(0, 4, 100, 21, bg, 215, 0, 1);
      box(0, 24.5, 100, 1.5, 'rgba(0,0,0,.4)', 90);
      text(name, 50, 15.2, 90, 15, fg);
      const k = g.createLinearGradient(0, 30, 40, 100);
      k.addColorStop(0, '#3a4a50');
      k.addColorStop(1, '#141b1f');
      box(5, 31, 58, 58, k, 60, 1);
      // Things on display behind the glass.
      for (let q = 0; q < 26; q++) {
        g.fillStyle = pick(['rgba(214,160,90,.55)', 'rgba(230,226,210,.5)', 'rgba(170,70,50,.5)', 'rgba(90,130,100,.5)', 'rgba(240,220,170,.6)']);
        g.fillRect(r(7, 58), r(52, 84), r(2, 6), r(3, 9));
      }
      box(33, 31, 1.4, 58, '#c4c8c8', 130);
      box(68, 31, 25, 67, '#c4c8c8', 120);
      box(70, 33, 21, 62, '#222c30', 60, 1);
      box(88, 60, 1.4, 12, '#e8e8e4', 190);
      box(5, 89, 58, 11, base, 140);
      if (i % 3 === 1) {
        for (let q = 0; q < 10; q++) box(q * 10, 26, 5, 6, q % 2 ? '#e9e4d4' : bg, 240);
      }
    }),
  );
  layer('pilotis', 91, ({ box, wall, g }) => {
    wall('#9c978c');
    const k = g.createLinearGradient(0, 0, 0, 100);
    k.addColorStop(0, '#0f1113');
    k.addColorStop(1, '#35373a');
    box(6, 12, 88, 88, k, 20);
    box(0, 0, 100, 12, '#c9c4b9', 170);
    box(0, 0, 8, 100, '#b7b2a7', 190);
    box(20, 62, 56, 24, 'rgba(150,155,160,.5)', 20);
    box(28, 52, 40, 14, 'rgba(40,46,52,.7)', 20);
  });
  layer('lobby', 92, ({ box, wall, g }) => {
    wall('#a8a196');
    for (let y = 0; y < 100; y += 14) box(0, y, 100, 0.8, 'rgba(0,0,0,.25)', 90);
    const k = g.createLinearGradient(0, 30, 30, 100);
    k.addColorStop(0, '#4a5a60');
    k.addColorStop(1, '#1c2529');
    box(24, 22, 52, 78, '#6b7275', 100);
    box(27, 25, 22, 72, k, 60, 1);
    box(51, 25, 22, 72, k, 60, 1);
    box(14, 10, 72, 7, '#5a5f61', 235);
  });
  layer('film', 93, ({ box }) => {
    box(0, 0, 100, 100, '#e4eae8', 128);
    for (let x = 0; x < 100; x += 12.5) box(x, 0, 1.2, 100, '#aab4b4', 190);
    for (let y = 20; y < 100; y += 30) box(0, y, 100, 0.8, '#b7c0c0', 180);
  });
  layer('tile-roof', 94, ({ box, g }) => {
    box(0, 0, 100, 100, '#8f8f8f', 100);
    for (let y = 0; y < 100; y += 10)
      for (let x = 0; x < 100; x += 8.333) {
        const v = 150 + r(-16, 16);
        box(x, y, 6.6, 9.4, `rgb(${v},${v},${v})`, 170 + (y % 20 ? 6 : 0));
        g.fillStyle = 'rgba(0,0,0,.28)';
        g.fillRect(x, y + 8, 8.3, 2);
      }
  });
  layer('metal-roof', 95, ({ box, stain }) => {
    box(0, 0, 100, 100, '#b4b4b4', 110);
    for (let x = 0; x < 100; x += 12.5) box(x, 0, 2, 100, '#d0d0d0', 220);
    stain(9, 0.12);
  });
  for (let i = 0; i < 5; i++)
    layer('number', 101 + i, ({ wall, text, stain, box }) => {
      wall('#e9e6df');
      text(String(101 + i), 50, 50, 90, 46, ['#3f5f86', '#7a4a34', '#3d6b55', '#5a5a62', '#8a5a2a', '#46627a'][i], 800);
      box(18, 78, 64, 3, ['#3f5f86', '#7a4a34', '#3d6b55', '#5a5a62', '#8a5a2a', '#46627a'][i]);
      stain(6, 0.1);
    });

  const colour = document.createElement('canvas'),
    relief = document.createElement('canvas');
  colour.width = relief.width = N;
  colour.height = relief.height = N * layers.length;
  const cg = colour.getContext('2d'),
    rg = relief.getContext('2d');
  layers.forEach(({ g, h, m }, i) => {
    cg.drawImage(g.canvas, 0, i * N);
    const a = h.getImageData(0, 0, N, N).data,
      b = m.getImageData(0, 0, N, N).data,
      o = rg.createImageData(N, N),
      at = (x, y) => a[(((y + N) % N) * N + ((x + N) % N)) * 4];
    for (let y = 0; y < N; y++)
      for (let x = 0; x < N; x++) {
        const dx = (at(x - 1, y) - at(x + 1, y)) / 90,
          dy = (at(x, y - 1) - at(x, y + 1)) / 90,
          l = Math.hypot(dx, dy, 1),
          k = (y * N + x) * 4;
        o.data[k] = (dx / l) * 127 + 128;
        o.data[k + 1] = (-dy / l) * 127 + 128;
        // Blue packs glass (above 127) and glow (below): 255 glass, 0-120 sign light.
        o.data[k + 2] = b[k] > 127 ? 255 : (b[k + 1] / 255) * 110;
        o.data[k + 3] = 255;
      }
    rg.putImageData(o, 0, i * N);
  });
  return { names: layers.map((l) => l.name), colour: colour.toDataURL('image/webp', 0.86), relief: relief.toDataURL('image/webp', 0.9) };
}

const browser = await chromium.launch(),
  page = await browser.newPage();
const font = readFileSync(join(here, '..', '..', 'node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2')).toString('base64');
await page.setContent(`<style>@font-face{font-family:Pretendard;font-weight:45 920;src:url(data:font/woff2;base64,${font})}</style><p style="font:900 20px Pretendard">가나다</p>`);
await page.evaluate(() => document.fonts.load('900 20px Pretendard', '충주'));
const { names, colour, relief } = await page.evaluate(draw);
await browser.close();
const bytes = (url) => Buffer.from(url.split(',')[1], 'base64');
writeFileSync(join(out, 'facade.webp'), bytes(colour));
writeFileSync(join(out, 'facade-relief.webp'), bytes(relief));
const first = {};
names.forEach((n, i) => (first[n] ??= i));
console.log(names.length, 'layers', JSON.stringify(first), bytes(colour).length >> 10, 'KB', bytes(relief).length >> 10, 'KB');
