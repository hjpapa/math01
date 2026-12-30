import { CanvasTexture, Color, DoubleSide, MeshPhysicalMaterial, SRGBColorSpace } from 'three';
import { shade } from '../engine/shading';
import type { Surface } from './shell';

/** What a surface is: decides how the shader colours and lights it. */
const Part = { Plain: 0, Paint: 1, Tail: 2, Head: 3, Turn: 4, Reverse: 5, Third: 6, Plate: 7, Sign: 8, Art: 9, Livery: 10, Crate: 11 } as const;

const tone = (hex: number): [number, number, number] => {
  const c = new Color(hex);
  return [c.r, c.g, c.b];
};

/** Colour, then roughness, metalness, lacquer and part. */
export const SURFACES: Record<Surface, { tone: [number, number, number]; look: [number, number, number, number] }> = {
  paint: { tone: [1, 1, 1], look: [0.4, 0.28, 1, Part.Paint] },
  livery: { tone: [1, 1, 1], look: [0.42, 0, 0.8, Part.Livery] },
  white: { tone: tone(0xe9ebea), look: [0.45, 0, 0.5, Part.Plain] },
  cargo: { tone: tone(0x9a8f7a), look: [0.8, 0, 0, Part.Plain] },
  crate: { tone: tone(0xc9a227), look: [0.6, 0, 0, Part.Crate] },
  glass: { tone: tone(0x0c1013), look: [0.045, 0, 0.6, Part.Plain] },
  trim: { tone: tone(0x1b1e21), look: [0.42, 0.15, 0, Part.Plain] },
  black: { tone: tone(0x0c0d0e), look: [0.72, 0, 0, Part.Plain] },
  rubber: { tone: tone(0x17181a), look: [0.88, 0, 0, Part.Plain] },
  metal: { tone: tone(0x6d7478), look: [0.36, 0.75, 0, Part.Plain] },
  chrome: { tone: tone(0xc9cfd2), look: [0.14, 0.96, 0, Part.Plain] },
  lens: { tone: tone(0x5a0a08), look: [0.1, 0, 1, Part.Plain] },
  tail: { tone: tone(0xc2140c), look: [0.2, 0, 1, Part.Tail] },
  core: { tone: tone(0xff5a3c), look: [0.2, 0, 1, Part.Tail] },
  third: { tone: tone(0x5a0f0b), look: [0.25, 0, 0, Part.Third] },
  head: { tone: tone(0xe9eef2), look: [0.12, 0, 1, Part.Head] },
  reverse: { tone: tone(0xb9bec0), look: [0.2, 0, 1, Part.Reverse] },
  turn: { tone: tone(0xc76a12), look: [0.25, 0, 1, Part.Turn] },
  plate: { tone: [1, 1, 1], look: [0.5, 0, 0, Part.Plate] },
  sign: { tone: [1, 1, 1], look: [0.4, 0, 0, Part.Sign] },
  art: { tone: [1, 1, 1], look: [0.45, 0, 0.5, Part.Art] },
  halo: { tone: [0, 0, 0], look: [1, 0, 0, Part.Plain] },
};

/** Regions of the lettering atlas, in 256 × 64 px cells: column, row, columns, rows. */
export const Board = { busSign: 8, taxiSign: 9, busArt: 10, truckArt: 11, playerPlate: 7 } as const;

function atlas() {
  const g = document.createElement('canvas').getContext('2d')!;
  g.canvas.width = 1024;
  g.canvas.height = 512;
  g.fillStyle = '#fff';
  g.fillRect(0, 0, 1024, 512);
  g.textBaseline = 'middle';
  g.textAlign = 'center';
  const font = (size: number, weight = 800) => `${weight} ${size}px "Pretendard Variable", "Noto Sans KR", sans-serif`,
    round = (x: number, y: number, w: number, h: number, r: number) => {
      g.beginPath();
      g.roundRect(x, y, w, h, r);
    };
  ['32가 4178', '148마 2315', '56하 8312', '287러 5398', '충북 70자 1088', '충북 82아 4253', '충북 81바 1482', '충주 2026'].forEach((text, i) => {
    const x = (i % 4) * 256,
      y = Math.floor(i / 4) * 64,
      business = i > 3 && i < 7;
    g.fillStyle = business ? '#f3b41b' : '#eceee9';
    g.fillRect(x, y, 256, 64);
    if (!business) {
      g.fillStyle = '#1f4687';
      g.fillRect(x + 4, y + 4, 24, 56);
      g.fillStyle = '#fff';
      g.font = font(11);
      g.fillText('KOR', x + 16, y + 48);
    }
    g.strokeStyle = '#23272b';
    g.lineWidth = 2.5;
    round(x + 3, y + 3, 250, 58, 7);
    g.stroke();
    g.fillStyle = '#15191e';
    g.font = font(business ? 37 : 46, 700);
    g.fillText(text, x + (business ? 128 : 142), y + 35, business ? 232 : 208);
  });
  // Destination board: amber dots on black.
  g.fillStyle = '#0a0c0d';
  g.fillRect(0, 128, 512, 64);
  g.fillStyle = '#ffb43a';
  g.font = font(50, 750);
  g.fillText('88', 62, 162);
  g.fillText('서충주 ↔ 충주', 306, 162, 370);
  g.fillStyle = '#0a0c0d99';
  for (let i = 0; i < 512; i += 4) g.fillRect(i, 128, 1.1, 64);
  for (let j = 0; j < 64; j += 4) g.fillRect(0, 128 + j, 512, 1.1);
  // Taxi roof sign.
  g.fillStyle = '#ffd24a';
  g.fillRect(512, 128, 256, 64);
  g.fillStyle = '#1b2330';
  g.font = font(46, 850);
  g.fillText('TAXI', 640, 162);
  // Bus side.
  g.fillStyle = '#f4f7f2';
  g.fillRect(0, 192, 1024, 96);
  g.fillStyle = '#0f6e5b';
  g.font = font(62, 800);
  g.fillText('충주시내버스', 330, 242);
  g.fillStyle = '#2d8fc4';
  g.font = font(34, 650);
  g.fillText('호수와 온천의 도시', 760, 244);
  // Truck side: apples of Chungju.
  const sky = g.createLinearGradient(0, 288, 0, 512);
  sky.addColorStop(0, '#fdf6df');
  sky.addColorStop(1, '#f7e3a8');
  g.fillStyle = sky;
  g.fillRect(0, 288, 1024, 224);
  g.fillStyle = '#b8c96a';
  g.beginPath();
  g.moveTo(0, 512);
  for (let x = 0; x <= 1024; x += 16) g.lineTo(x, 470 - 22 * Math.sin(x / 130) - 12 * Math.sin(x / 47));
  g.lineTo(1024, 512);
  g.fill();
  const apple = (x: number, y: number, r: number, red: string, dark: string) => {
    const b = g.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r * 1.15);
    b.addColorStop(0, '#ffd9a8');
    b.addColorStop(0.25, red);
    b.addColorStop(1, dark);
    g.fillStyle = b;
    g.beginPath();
    g.moveTo(x, y - r * 0.72);
    g.bezierCurveTo(x + r * 0.7, y - r * 1.15, x + r * 1.25, y - r * 0.3, x + r * 0.98, y + r * 0.3);
    g.bezierCurveTo(x + r * 0.75, y + r * 1.0, x + r * 0.3, y + r * 1.02, x, y + r * 0.84);
    g.bezierCurveTo(x - r * 0.3, y + r * 1.02, x - r * 0.75, y + r * 1.0, x - r * 0.98, y + r * 0.3);
    g.bezierCurveTo(x - r * 1.25, y - r * 0.3, x - r * 0.7, y - r * 1.15, x, y - r * 0.72);
    g.fill();
    g.strokeStyle = '#5a3a1c';
    g.lineWidth = r * 0.09;
    g.beginPath();
    g.moveTo(x, y - r * 0.68);
    g.quadraticCurveTo(x + r * 0.04, y - r * 1.05, x + r * 0.2, y - r * 1.18);
    g.stroke();
    g.fillStyle = '#5f9a34';
    g.beginPath();
    g.ellipse(x + r * 0.42, y - r * 1.02, r * 0.32, r * 0.13, -0.45, 0, 7);
    g.fill();
  };
  apple(118, 408, 62, '#e8402c', '#9c1414');
  apple(226, 428, 46, '#ef5a34', '#a81a16');
  g.fillStyle = '#b3201a';
  g.font = font(118, 900);
  g.fillText('충주사과', 590, 396, 560);
  g.fillStyle = '#4a5a20';
  g.font = font(32, 700);
  g.fillText('CHUNGJU APPLE', 590, 476);
  apple(930, 418, 50, '#e8402c', '#9c1414');
  const t = new CanvasTexture(g.canvas);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

const RECTS = /* glsl */ `
  vec4 boardAt(float i){
    if (i<7.5) return vec4(mod(i,4.)*.25,1.-(floor(i*.25)+1.)*.125,.25,.125);
    if (i<8.5) return vec4(0.,.625,.5,.125);
    if (i<9.5) return vec4(.5,.625,.25,.125);
    if (i<10.5) return vec4(0.,.4375,1.,.1875);
    return vec4(0.,0.,1.,.4375);
  }
`;

/** One material for every vehicle: colour, gloss and lamps come from vertices and instances. */
export function vehicleMaterial() {
  const glow = { value: 1 },
    material = shade(new MeshPhysicalMaterial({ roughness: 0.5, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.035, side: DoubleSide, map: atlas() }), {
      id: 'vehicle',
      sheltered: true,
      uniforms: { uGlow: glow },
      vertex: (s) =>
        s
          .replace(
            '#include <common>',
            /* glsl */ `#include <common>
            attribute vec3 aTone; attribute vec4 aLook; attribute vec4 aWheel;
            attribute vec3 iTone; attribute vec4 iLight; attribute vec4 iBoard; attribute vec2 iMotion; attribute vec3 iBody;
            varying vec3 vTone; varying vec4 vLook; varying vec4 vLight; varying vec2 vBoard; varying vec3 vBody;
            vec3 wheelTurn(vec3 q){
              if (aWheel.w<.5) return q;
              float c = cos(iMotion.x), s = sin(iMotion.x);
              q.yz = vec2(c*q.y-s*q.z,s*q.y+c*q.z);
              if (aWheel.w>1.5){ c = cos(iMotion.y); s = sin(iMotion.y); q.xz = vec2(c*q.x+s*q.z,-s*q.x+c*q.z); }
              return q;
            }`,
          )
          .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nobjectNormal = wheelTurn(objectNormal);')
          .replace(
            '#include <begin_vertex>',
            /* glsl */ `#include <begin_vertex>
            transformed = wheelTurn(transformed-aWheel.xyz)+aWheel.xyz;
            if (aWheel.w<.5){
              // The body rides on its springs: pitch, roll, heave.
              vec3 r = transformed-vec3(0.,.42,0.);
              transformed.y += iBody.z-iBody.x*r.z+iBody.y*r.x;
              transformed.z += iBody.x*r.y;
              transformed.x -= iBody.y*r.y;
            }
            vTone = aLook.w>.5&&aLook.w<1.5 ? iTone : aTone;
            if (aLook.w>9.5&&aLook.w<10.5) vTone = iTone;
            vLook = aLook; vLight = iLight; vBody = position;
            vBoard = vec2(aLook.w<7.5?iBoard.x:aLook.w<8.5?iBoard.y:iBoard.z,position.x);`,
          ),
      fragment: (s) =>
        s
          .replace(
            'float skyOpen',
            `uniform float uGlow;\nvarying vec3 vTone; varying vec4 vLook; varying vec4 vLight; varying vec2 vBoard; varying vec3 vBody;\n${RECTS}\nvec3 lampGlow = vec3(0.);\nfloat skyOpen`,
          )
          .replace(
            '#include <map_fragment>',
            /* glsl */ `
            {
              float part = floor(vLook.w+.5);
              vec3 c = vTone;
              if (part>6.5 && part<9.5){
                vec4 r = boardAt(vBoard.x);
                c = texture2D(map,r.xy+clamp(vMapUv,.004,.996)*r.zw).rgb;
                if (part==8.) lampGlow = c*c*(.5+vLight.x*.6)*.55;
                if (part==7.) lampGlow = c*vLight.x*.02;
              } else if (part==10.){
                // Town bus: pale body, a rising wave of colour along the skirt.
                float wave = .96+.17*sin(vBody.z*.55+.6)+.05*vBody.z*.2;
                c = vBody.y<wave ? vTone : vBody.y<wave+.09 ? mix(vTone,vec3(.75,.85,.9),.65) : vec3(.86,.88,.86);
              } else if (part==11.){
                vec2 q = fract(vBody.xz*vec2(9.,9.))-.5;
                float top = step(.6,abs(normalize(cross(dFdx(vWorld),dFdy(vWorld))).y));
                c = mix(vTone*(step(.18,fract(vBody.y*16.))*.35+.65),mix(vec3(.32,.012,.01),vec3(.55,.05,.02),smoothstep(.45,.1,length(q))),top);
              }
              diffuseColor.rgb = c;
              // Tail lamps, headlamps, indicators.
              float blink = step(.5,fract(uTime*1.45));
              if (part==2.) lampGlow = vTone*(.16+vLight.x*.85+vLight.y*3.2);
              else if (part==6.) lampGlow = vec3(1.,.06,.03)*vLight.y*3.4;
              else if (part==3.) lampGlow = vec3(1.,.97,.92)*(1.1+vLight.x*9.);
              else if (part==5.) lampGlow = vec3(1.)*vLight.w*2.6;
              else if (part==4.) lampGlow = vec3(1.,.36,.03)*step(.5,abs(vLight.z))*(abs(vLight.z)>1.5?1.:step(0.,vLight.z*vBoard.y))*blink*4.;
            }`,
          )
          .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vLook.x;')
          .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vLook.y;')
          .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoat *= vLook.z;')
          .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += lampGlow*uGlow;'),
    });
  return {
    material,
    /** Lamps have to stand out against the exposure of the hour. */
    setLight(night: boolean, exposure: number) {
      glow.value = night ? 0.42 : 0.75 / Math.max(exposure, 0.12);
    },
  };
}
