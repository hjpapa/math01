import { MathUtils, Vector3 } from 'three';
import type { Drive } from '../game/drive';
import { roadFrame } from '../game/route';
import { SEASONS, TIMES, type Trip } from '../game/trip';
import type { Film, Shot, View, WorldStage } from '../world/stage';
import { $ } from './dom';
import { keep } from './keepsake';

const FILMS: Film[] = [
  { name: '기본', tint: [1, 1, 1], contrast: 1, saturation: 1, vignette: 0.3, gain: 1 },
  { name: '맑은 날', tint: [0.985, 1, 1.03], contrast: 1.04, saturation: 1.18, vignette: 0.12, gain: 1.1 },
  { name: '필름', tint: [1.06, 1.0, 0.9], contrast: 0.94, saturation: 0.86, vignette: 0.5, gain: 1.05 },
  { name: '시네마', tint: [1.03, 0.99, 1.0], contrast: 1.16, saturation: 0.92, vignette: 0.62, gain: 0.92 },
  { name: '새벽', tint: [0.93, 0.99, 1.1], contrast: 1.0, saturation: 0.82, vignette: 0.4, gain: 0.98 },
  { name: '흑백', tint: [1, 1, 1], contrast: 1.12, saturation: 0, vignette: 0.45, gain: 1.02 },
];
const RATIOS: [string, number][] = [
  ['화면', 0],
  ['16:9', 16 / 9],
  ['1:1', 1],
  ['4:5', 4 / 5],
  ['9:16', 9 / 16],
];

interface Subject {
  stage: WorldStage;
  drive: Drive;
  trip: Trip;
  /** Where the picture is taken. */
  place: string;
  scenic?: Shot;
}

/** Caption in the lower corner, set like a postcard. */
export function letter(canvas: HTMLCanvasElement, place: string, note: string) {
  const g = canvas.getContext('2d')!,
    { width: w, height: h } = canvas,
    u = Math.min(w, h * 1.5) / (w < h ? 70 : 100),
    fade = g.createLinearGradient(0, h, 0, h - u * 26);
  fade.addColorStop(0, '#040a14b8');
  fade.addColorStop(1, '#040a1400');
  g.fillStyle = fade;
  g.fillRect(0, h - u * 26, w, u * 26);
  g.fillStyle = '#ffbf29';
  g.fillRect(u * 4, h - u * 11.4, u * 0.45, u * 7.4);
  g.textBaseline = 'alphabetic';
  g.fillStyle = '#fff';
  g.font = `800 ${u * 4.3}px "Pretendard Variable", sans-serif`;
  g.fillText(place, u * 5.8, h - u * 7.6, w - u * 12);
  g.font = `500 ${u * 1.95}px "Pretendard Variable", sans-serif`;
  g.fillStyle = '#e4ebf2';
  g.fillText(note, u * 5.85, h - u * 4.3, w - u * 12);
  g.textAlign = 'right';
  g.font = `900 ${u * 2.5}px "Barlow Condensed", sans-serif`;
  g.fillStyle = '#ffffffd9';
  if (w > h * 0.95) g.fillText('CHUNGJU DRIVE', w - u * 4, h - u * 4.3);
  else g.fillText('CHUNGJU DRIVE', w - u * 4, u * 6);
  g.textAlign = 'left';
}

export const toBlob = (canvas: HTMLCanvasElement, type = 'image/jpeg') =>
  new Promise<Blob>((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('No image'))), type, 0.93));

export function createPhoto(view: HTMLElement, close: () => void, click: (picture: HTMLCanvasElement) => void) {
  let subject: Subject | undefined,
    film = 0,
    ratio = 0,
    car = true,
    scenic = false,
    text = true,
    yaw = 0,
    pitch = 0,
    far = 7,
    fov = 45,
    frame = 0;
  const centre = new Vector3(),
    pointers = new Map<number, { x: number; y: number }>();

  const buttons = FILMS.map((f, i) => {
    const b = document.createElement('button');
    b.textContent = f.name;
    b.onclick = () => {
      film = i;
      mark();
    };
    $('films').append(b);
    return b;
  });

  function shot(): Shot {
    const eye = new Vector3(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)).multiplyScalar(far).add(centre),
      ground = subject!.stage.world!.ground.height(eye.x, eye.z);
    eye.y = Math.max(eye.y, ground + 0.45);
    return { eye, target: centre.clone(), fov, exact: true };
  }
  const look = (): View => ({ mode: 'chase', look: 0, intro: 1, shot: shot(), empty: !car, film: FILMS[film] });

  function draw() {
    frame = 0;
    if (subject) subject.stage.draw(subject.drive, 0, look());
  }
  function refresh() {
    frame ||= requestAnimationFrame(draw);
  }

  /** The part of the screen that ends up in the picture. */
  function crop() {
    const W = view.clientWidth,
      H = view.clientHeight,
      wish = RATIOS[ratio][1] || W / H;
    return W / H > wish ? { w: H * wish, h: H, aspect: wish, zoom: 1 } : { w: W, h: W / wish, aspect: wish, zoom: W / H / wish };
  }
  function mark() {
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === film)));
    $('photo-ratio').textContent = RATIOS[ratio][0];
    $('photo-car').setAttribute('aria-pressed', String(car));
    $('photo-text').setAttribute('aria-pressed', String(text));
    const c = crop(),
      box = $('photo-frame').querySelector('i')!;
    box.style.width = c.w + 'px';
    box.style.height = c.h + 'px';
    $('photo-caption').textContent = subject && text ? subject.place : '';
    refresh();
  }
  const note = () => `${SEASONS[subject!.trip.season]} ${TIMES[subject!.trip.time]}, 충청북도 충주시`;

  function take(size?: number) {
    const c = crop(),
      long = size ?? (subject!.stage.quality.tier === 'low' ? 1600 : 2560),
      w = Math.round(c.aspect >= 1 ? long : long * c.aspect),
      h = Math.round(c.aspect >= 1 ? long / c.aspect : long),
      v = look();
    v.shot!.fov = (2 * Math.atan(Math.tan((v.shot!.fov * Math.PI) / 360) * c.zoom) * 180) / Math.PI;
    const canvas = subject!.stage.capture(subject!.drive, v, w, h);
    if (text) letter(canvas, subject!.place, note());
    click(canvas);
    refresh();
    return canvas;
  }
  const name = () => `chungju-drive-${new Date().toISOString().slice(0, 19).replace(/[T:]/g, '-')}.jpg`;

  $('photo-ratio').onclick = () => {
    ratio = (ratio + 1) % RATIOS.length;
    mark();
  };
  $('photo-car').onclick = () => {
    car = !car;
    mark();
  };
  $('photo-text').onclick = () => {
    text = !text;
    mark();
  };
  $('photo-save').onclick = async () => keep(await toBlob(take()), name());
  const canShare = typeof navigator.canShare === 'function' && navigator.canShare({ files: [new File([], 'a.jpg', { type: 'image/jpeg' })] });
  $('photo-share').hidden = !canShare;
  $('photo-share').onclick = async () => {
    const file = new File([await toBlob(take())], name(), { type: 'image/jpeg' });
    await navigator.share({ files: [file], title: 'CHUNGJU DRIVE', text: `${subject!.place} — ${note()}` }).catch(() => {});
  };
  $('photo-close').onclick = () => close();
  $('mission-snap').onclick = () => {
    if (!subject || $('mission-camera').hidden) return;
    take(960);
    close();
  };

  let chase: Shot;
  function compose(landmark: boolean) {
    scenic = landmark && !!subject?.scenic;
    const current = scenic ? subject!.scenic! : chase;
    centre.copy(current.target);
    const d = current.eye.clone().sub(centre);
    far = MathUtils.clamp(d.length(), 3, scenic ? 480 : 60);
    yaw = Math.atan2(d.x, d.z);
    pitch = Math.asin(MathUtils.clamp(d.y / Math.max(0.01, d.length()), -0.3, 1));
    fov = MathUtils.clamp(current.fov, 20, 60);
    $('mission-frame').textContent = scenic ? '차량 구도' : '명소 구도';
    mark();
  }
  $('mission-frame').onclick = () => compose(!scenic);

  view.addEventListener('pointerdown', (e) => {
    if (!subject) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    view.setPointerCapture(e.pointerId);
  });
  view.addEventListener('pointermove', (e) => {
    const p = pointers.get(e.pointerId);
    if (!subject || !p) return;
    const dx = e.clientX - p.x,
      dy = e.clientY - p.y,
      size = Math.min(view.clientHeight, 900);
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()],
        before = Math.hypot(a.x - b.x, a.y - b.y);
      p.x = e.clientX;
      p.y = e.clientY;
      const [c, d] = [...pointers.values()];
      far = MathUtils.clamp((far * before) / Math.max(20, Math.hypot(c.x - d.x, c.y - d.y)), 2.4, scenic ? 480 : 90);
    } else {
      if (e.shiftKey || e.buttons === 2 || e.buttons === 4) {
        const right = new Vector3(Math.cos(yaw), 0, -Math.sin(yaw)),
          step = (far * fov) / 57 / size;
        centre.addScaledVector(right, -dx * step);
        centre.y += dy * step;
      } else {
        yaw -= (dx * 3.2) / size;
        pitch = MathUtils.clamp(pitch + (dy * 2.4) / size, -0.35, 1.45);
      }
      p.x = e.clientX;
      p.y = e.clientY;
    }
    refresh();
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) view.addEventListener(type, (e) => pointers.delete(e.pointerId));
  view.addEventListener('contextmenu', (e) => subject && e.preventDefault());
  view.addEventListener(
    'wheel',
    (e) => {
      if (!subject) return;
      e.preventDefault();
      if (e.shiftKey || e.ctrlKey) fov = MathUtils.clamp(fov * Math.exp(e.deltaY * 0.0012), 12, 82);
      else far = MathUtils.clamp(far * Math.exp(e.deltaY * 0.0012), 2.4, scenic ? 480 : 90);
      refresh();
    },
    { passive: false },
  );

  return {
    open(next: Subject) {
      subject = next;
      const { camera } = next.stage,
        { position, right } = roadFrame(next.drive.distance);
      centre.copy(position).addScaledVector(right, next.drive.offset);
      centre.y += 0.85;
      chase = { eye: camera.position.clone(), target: centre.clone(), fov: camera.fov };
      $('mission-camera').hidden = !next.scenic;
      $('photo').hidden = false;
      compose(!!next.scenic);
    },
    resize: () => subject && mark(),
    close() {
      subject = undefined;
      pointers.clear();
      $('photo').hidden = true;
    },
  };
}
