import { Skin } from './town';
import type { Site, Works } from './works';
import type { SignSheet } from './signs';

/** Street-facing details are modelled in the local coordinates of each surveyed site.
 * These are architectural impressions. Storey layouts and colours are estimates. */
const limestone = 0xe4ded2,
  charcoal = 0x363d42,
  wood = 0x996239,
  zinc = 0x777c80;

function benches(w: Works, s: Site, half: number) {
  for (const side of [-1, 1]) {
    const site = s.sub(side * half, 0, 0);
    for (const x of [-1.06, 1.06]) w.box(w.steel, site, x, 0.07, 0, 0.1, 0.43, 0.5, charcoal);
    for (let i = -1; i <= 1; i++) w.box(w.props, site, 0, 0.47, i * 0.172, 2.72, 0.085, 0.152, wood);
    w.box(w.stone, site, side * 2.35, 0.04, 0, 1.1, 0.5, 0.86, 0x9c978d);
    for (let i = 0; i < 5; i++) {
      const x = side * 2.35 + (i - 2) * 0.17;
      w.props.tube(site.at(x, 0.51, 0), site.at(x + 0.08, 0.77 + 0.08 * Math.cos(i * 4), 0), 0.27, 0.18, i % 2 ? 0x495f29 : 0x637336, 6, true);
    }
  }
}

function frontSteps(w: Works, s: Site, width: number, depth: number) {
  w.box(w.stone, s, 0, -0.37, depth / 2, width, 0.43, depth, 0xb0a395);
  for (let i = 0; i < 3; i++) w.box(w.stone, s, 0, 0.05 + i * 0.13, 1.8 - i * 0.23, width * 0.65, 0.15, 3.8 - i * 0.43, 0xd3cbc0);
  for (const sign of [-1, 1]) {
    for (const z of [1, 3.5]) w.steel.tube(s.at(sign * width * 0.31, 0.15, z), s.at(sign * width * 0.31, 1.35 - 0.1 * z, z), 0.038, 0.038, zinc, 6);
    w.steel.tube(s.at(sign * width * 0.31, 1.28, 0.7), s.at(sign * width * 0.31, 0.96, 3.9), 0.048, 0.048, zinc, 6, true);
  }
}

/** Three staggered reading floors, a glazed winter garden and a shaded public entrance. */
export function library(w: Works, s: Site, width: number, depth: number, height: number, sheet: SignSheet, name: string) {
  const front = depth * 0.5,
    half = width * 0.5;
  const opening = s.sub(0, 0, front);
  w.box(w.stone, s, 0, -1.7, 0, width, 2.15, depth, 0x8c8477);
  w.hall(s.sub(0, 0, -0.55), width, 4.05, depth - 1.1, Skin.Lobby, 4.8, 4, [0.84, 0.9, 0.92], 0.45);
  const upper = s.sub(-0.15, 0, -0.75);
  w.hall(upper, width - 0.5, height - 4.85, depth - 1.1, Skin.Office + 1, 3.35, 4.6, [0.85, 1, 1.04], 4.5);
  w.deck(upper, width - 0.5, depth - 1.1, height - 0.35, [0.26, 0.28, 0.28], 0.4);
  // Framing bands and concrete returns give the sun a ledge to catch.
  for (const y of [4.36, height - 0.58]) {
    w.box(w.stone, s, 0, y, -0.4, width + 0.2, 0.59, depth - 0.25, limestone);
    w.box(w.steel, s, 0, y + 0.59, -0.4, width + 0.23, 0.1, depth - 0.19, 0x7a7c7b);
  }
  for (const sign of [-1, 1]) {
    w.box(w.stone, s, sign * (half - 0.62), 0.22, -0.06, 1.28, height - 0.16, depth - 0.36, limestone);
    w.box(w.stone, s, sign * (half - 4.8), 0.35, front - 0.64, 0.51, 4.15, 0.55, limestone);
  }
  // Clay panels on the stair core, alternate brick courses and recessed slit windows.
  const core = s.sub(-half + 5.65, 0, front - 2.15);
  w.box(w.props, core, 0, 0.38, 0, 8.26, height + 0.4, 4.32, 0x965337);
  for (let i = 0; i < 34; i++) {
    const y = 0.62 + i * 0.408;
    w.box(w.props, core, 0, y, 2.162, 8.24, 0.028, 0.018, 0x683e32);
  }
  for (let i = 0; i < 4; i++) {
    w.box(w.steel, core, -2.9 + i * 0.94, 1.42, 2.2, 0.55, height - 2.54, 0.08, 0x2f464e);
    for (let j = 0; j < 3; j++) w.box(w.props, core, -2.9 + i * 0.94, 3.35 + j * 3.68, 2.26, 0.59, 0.08, 0.08, zinc);
  }
  w.box(w.steel, core, 0, height + 0.72, 0, 8.57, 0.19, 4.55, charcoal);
  // Glazing with projecting timber sun fins on the upper reading rooms.
  for (let i = 0; i < 18; i++) {
    const x = -8.82 + i * 1.54;
    w.box(w.props, opening, x, 5, -0.86, 0.15, height - 5.65, 1.14, i % 3 === 1 ? 0xa87549 : 0xb5845b);
  }
  for (const y of [5.2, 8.97, 13.13]) w.box(w.steel, opening, 4.3, y, -0.88, 27.71, 0.12, 0.82, 0x526067);
  // Recessed glazed vestibule with a timber soffit and a lit canopy.
  const lobby = opening.sub(1.54, 0, -0.4);
  w.hall(lobby, 7.5, 3.49, 2.3, Skin.Lobby, 3.8, 3.5, [0.68, 0.77, 0.76], 0.43);
  frontSteps(w, opening.sub(1.54, 0, 0), 14, 7.6);
  w.box(w.steel, lobby, 0, 3.67, 1.68, 15.6, 0.42, 5.6, charcoal);
  w.box(w.props, lobby, 0, 3.57, 1.7, 15.52, 0.12, 5.41, wood);
  for (const x of [-6.9, 6.9]) {
    w.box(w.steel, lobby, x, 0.03, 3.94, 0.22, 3.66, 0.22, charcoal);
    w.box(w.glow, lobby, x * 0.6, 3.54, 2, 0.12, 0.04, 4.2, 0xffde97);
  }
  w.board(lobby.sub(0, 3.75, 4.56), 10, 2.02, 0, sheet.civic(name, 'library'), false);
  for (const x of [-3, -1.5, 0, 1.5, 3]) w.box(w.steel, lobby, x, 0.44, 1.2, 0.064, 3.24, 0.065, charcoal);
  benches(w, opening.sub(1.5, 0, 5), 5.1);
  // An open book by the entrance.
  const plinth = opening.sub(-12.3, 0, 4.25);
  w.box(w.stone, plinth, 0, -0.25, 0, 3.2, 1.13, 1.85, 0x807971);
  for (const sign of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      w.props.beam(plinth.at(0, 1.16, 0), plinth.at(sign * (1.72 - 0.17 * i), 1.78 + i * 0.43, 0), 1.32, 0.11, i === 0 ? 0x197a7d : 0xf1daba);
    }
  }
  // Services and shallow photovoltaic arrays above the roof, visible on the orbit.
  w.box(w.stone, s, 10.8, height, -5, 9, 2.27, 6, 0xa8a7a2);
  for (let i = 0; i < 4; i++) {
    const x = 7.9 + 1.81 * i;
    w.box(w.steel, s, x, height + 0.42, -1.98, 1.38, 1.3, 0.07, 0x666863);
    for (let j = 0; j < 5; j++) w.box(w.props, s, x, height + 0.51 + j * 0.25, -1.89, 1.42, 0.026, 0.11, zinc);
  }
  for (let k = 0; k < 3; k++)
    for (let i = 0; i < 7; i++) {
      const x = -12 + i * 2.36,
        z = -6.3 + k * 4;
      w.box(w.steel, s, x, height + 0.1, z, 2.31, 0.19, 3, 0x48535e);
      w.box(w.props, s, x, height + 0.28, z, 2.19, 0.054, 2.92, 0x273f53);
    }
}

/** Coloured stairwells, roof letters, a glazed entrance and a flag court. */
export function school(w: Works, s: Site, width: number, d: number, h: number, sheet: SignSheet, name: string) {
  const f = s.sub(0, 0, d / 2);
  const tall = name.includes('중학교') || name.includes('고등학교');
  const band = tall ? 0x437486 : 0xba653e;
  for (const side of [-1, 1]) {
    const core = f.sub(side * width * 0.356, 0, 0.2);
    w.box(w.stone, core, 0, -0.3, 0, 5.44, h + 1.28, 1.13, limestone);
    w.box(w.props, core, 0, 0.25, 0.79, 3.73, h + 0.24, 0.68, band);
    w.hall(core.sub(0, 0, 1.15), 2.42, h - 1.26, 0.21, Skin.Office, 2.4, 3.7, [0.85, 0.89, 0.96], 0.97, 'f');
    for (let i = 0; i < 6; i++) w.box(w.props, core, -1.44 + i * 0.58, 0.9, 1.31, 0.084, h - 1.12, 0.21, charcoal);
  }
  w.box(w.stone, f, 0, 3.9, 2.18, 14.3, 0.49, 4.55, limestone);
  for (const x of [-6.35, 6.35]) w.box(w.props, f, x, 0.02, 3.87, 0.5, 3.96, 0.5, band);
  w.hall(f.sub(0, 0, 0.59), 8, 3.42, 1.25, Skin.Lobby, 3.9, 3.45, [0.8, 0.83, 0.86], 0.36);
  frontSteps(w, f, 13.5, 6.8);
  w.board(f.sub(0, 4.31, 4.39), 10.2, 1.88, 0, sheet.civic(name, 'school'), false);
  for (let k = 0; k < 3; k++) {
    const pole = f.sub(-10.8 - k * 2.2, 0, 5.7),
      height = k === 1 ? 10.8 : 9.98;
    w.steel.tube(pole.at(0, 0, 0), pole.at(0, height, 0), 0.066, 0.035, 0xadadac, 8);
    w.box(w.stone, pole, 0, -0.3, 0, 0.46, 0.71, 0.46, 0x979894);
    w.props.quad(
      pole.at(0.04, height - 1.28, 0),
      pole.at(1.6, height - 1.41, 0.28),
      pole.at(1.6, height - 0.36, 0.28),
      pole.at(0.04, height - 0.22, 0),
      [0x43768e, 0xe2d9c7, 0xbe8442][k],
    );
  }
  w.board(f.sub(0, h + 0.44, 0), Math.min(width * 0.68, 13), 2.65, 0, sheet.civic(name, 'school'), false);
}

/** A projecting covered drop-off, low stone steps, balcony railings and a hot springs sign. */
export function hotel(w: Works, s: Site, width: number, d: number, h: number, sheet: SignSheet, name: string) {
  const f = s.sub(0, 0, d / 2);
  const band = name.includes('상록') ? 0x356e65 : name.includes('백제') ? 0x784536 : 0x51464d;
  const half = Math.min(8, width * 0.34);
  w.box(w.steel, f, 0, 3.96, 2.65, 2 * half, 0.49, 5.57, band);
  w.box(w.stone, f, 0, 3.88, 2.55, 2 * half - 0.04, 0.12, 5.37, limestone);
  for (const side of [-1, 1]) {
    w.box(w.stone, f, side * (half - 0.95), 0, 4.78, 0.62, 3.91, 0.62, limestone);
    w.box(w.props, f, side * (half - 0.95), -0.45, 4.78, 0.86, 1.57, 0.86, 0x655a55);
    w.box(w.glow, f, side * (half - 0.98), 3.86, 3.3, 0.17, 0.06, 3.64, 0xffc279);
  }
  w.hall(f.sub(0, 0, 0.37), half, 3.6, 0.87, Skin.Lobby, 4, 3.68, [1.02, 0.83, 0.72], 0.39);
  frontSteps(w, f, half * 1.8, 6.6);
  for (const side of [-1, 1]) {
    w.box(w.props, f, side * (width * 0.5 - 1.2), 0.1, 0.15, 0.96, h, 0.54, band);
    for (let y = 5; y < h - 1; y += 3.48) {
      const x = side * width * 0.31,
        length = width * 0.22;
      w.box(w.stone, f, x, y, 0, length, 0.17, 2.26, 0xc5bbb1);
      w.box(w.steel, f, x, y + 0.94, 1.06, length, 0.068, 0.068, charcoal);
      for (let u = -length * 0.5; u <= length * 0.5; u += 0.83) w.box(w.steel, f, x + u, y, 1.06, 0.038, 0.95, 0.044, charcoal);
    }
  }
  w.board(f.sub(0, h - 2.52, 0.64), Math.min(14, width * 0.56), 2.98, 0, sheet.civic(name, 'spa'), false);
  w.board(f.sub(0, 4, 5.47), half * 1.28, 2.02, 0, sheet.civic(name, 'spa'), false);
}
