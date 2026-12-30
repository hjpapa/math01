import type { Drive } from '../game/drive';
import { bearing, geographic, locate } from '../game/geography';
import { placeLinks, type MapRoute } from '../game/route';
import { placesOf } from '../game/places';
import type { Frontage } from '../world/district';
import type { SideStreets } from '../world/side-streets';
import { $, setText } from './dom';

interface Spot {
  x: number;
  z: number;
  label: string;
  distance: number;
  extra: string;
}
type Here = ReturnType<typeof locate>;

function compass(degrees: number) {
  const dir = ['북', '북북동', '북동', '동북동', '동', '동남동', '남동', '남남동', '남', '남남서', '남서', '서남서', '서', '서북서', '북서', '북북서'][Math.round(degrees / 22.5) % 16];
  return dir + '쪽 ' + (Math.round(degrees) % 360) + '°';
}

/** Inferred levels are useful for the renderer, but are not location information. */
export function directory({ address, tenants }: Frontage, building = '') {
  const location = building ? address + ' (' + building + ')' : address;
  const floors = new Map<number, string[]>();
  for (const [name, , level, recorded] of tenants) {
    const key = recorded ? level : 0;
    if (!floors.has(key)) floors.set(key, []);
    floors.get(key)!.push(name);
  }
  if (floors.size === 1 && floors.has(0)) return location + ' · ' + floors.get(0)!.join(', ');
  const levels = [...floors.keys()].filter(Boolean).sort((a, b) => a - b);
  if (floors.has(0)) levels.push(0);
  const labels = levels.map((key) => (key ? key + '층 ' : '층 미상 ') + floors.get(key)!.join(', '));
  return location + '\n' + labels.join(' · ');
}

/** Draw only when stopped. North is up. A separate arrow shows the actual orientation of the vehicle. */
function sketch(route: MapRoute, here: Here, places: Spot[], selected: number, streets?: SideStreets) {
  const canvas = $<HTMLCanvasElement>('district-plan');
  const ctx = canvas.getContext('2d')!;
  const { width, height } = canvas;
  const { pack } = route,
    scale = (height * 0.422) / Math.max(65, ...places.map((p) => p.distance));
  const X = (x: number) => width / 2 + (x - here.x) * scale,
    Z = (z: number) => height / 2 + (z - here.z) * scale;
  const inView = (x: number, z: number, pad: number) =>
    Math.abs(x - here.x) * scale < width * 0.5 + pad * scale && Math.abs(z - here.z) * scale < height * 0.5 + pad * scale;
  function trace(points: ArrayLike<number>) {
    ctx.beginPath();
    for (let i = 0; i < points.length; i += 2) ctx.lineTo(X(points[i]), Z(points[i + 1]));
  }
  ctx.fillStyle = '#202f38';
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = '#214565';
  for (const w of pack.water) {
    ctx.beginPath();
    for (const r of w.rings) {
      ctx.moveTo(X(r[0]), Z(r[1]));
      for (let i = 2; i < r.length; i += 2) ctx.lineTo(X(r[i]), Z(r[i + 1]));
      ctx.closePath();
    }
    ctx.fill('evenodd');
  }
  for (const p of pack.lots) {
    if (X(p.x0) > width || X(p.x1) < 0 || Z(p.z0) > height || Z(p.z1) < 0) continue;
    ctx.fillStyle = ['park', 'orchard'].includes(p.use)
      ? '#285148'
      : ['paddy', 'crop'].includes(p.use)
        ? '#3a5043'
        : p.use === 'school'
          ? '#364659'
          : '#2c3a48';
    trace(p.ring);
    ctx.fill();
  }
  ctx.lineJoin = ctx.lineCap = 'round';
  for (const lane of pack.lanes) {
    if (lane.tunnel || !lane.points.length) continue;
    if (!(lane.points.length > 32 || inView(lane.points[0], lane.points[1], 300))) continue;
    ctx.lineWidth = Math.max(1, lane.width * scale);
    ctx.strokeStyle = lane.kind < 8 ? '#56616f' : '#41505d';
    trace(lane.points);
    ctx.stroke();
  }
  if (streets) for (const street of streets.list.values()) {
    if (!inView(street.x, street.z, street.length)) continue;
    ctx.lineWidth = street.width * scale;
    ctx.strokeStyle = '#657584';
    trace(street.path);
    ctx.stroke();
  }
  for (const h of pack.houses) {
    if (!inView(h.x, h.z, h.radius)) continue;
    ctx.fillStyle = h.frontage ? '#8a8e98' : h.inferred ? '#606f7e' : '#516271';
    trace(h.ring);
    ctx.fill();
  }
  for (const [x, , z, a, w, d] of pack.route.buildings) {
    ctx.save();
    ctx.translate(X(x), Z(z));
    ctx.rotate(-a);
    ctx.fillStyle = '#9099a1';
    ctx.fillRect((-w * scale) / 2, (-d * scale) / 2, w * scale, d * scale);
    ctx.restore();
  }
  // A different width for each stretch, including the connect back to the start.
  for (const outline of [true, false]) {
    ctx.strokeStyle = outline ? '#0d1c29' : '#50b5cf';
    for (let i = 0; i < route.length; i += 8) {
      const p = route.points[i];
      if (!inView(p.x, p.z, 26)) continue;
      ctx.lineWidth = outline ? route.at(i).half * scale * 2 + 4 : Math.max(2.5, route.at(i).half * scale * 1.8);
      ctx.beginPath();
      ctx.moveTo(X(p.x), Z(p.z));
      const q = route.points[(i + Math.min(8, route.length - i)) % route.length];
      ctx.lineTo(X(q.x), Z(q.z));
      ctx.stroke();
    }
  }
  ctx.font = '750 25px Barlow,sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (places[selected]) {
    const dest = places[selected];
    ctx.strokeStyle = '#ffbc2d';
    ctx.lineWidth = 3;
    ctx.setLineDash([7, 7]);
    trace([here.x, here.z, dest.x, dest.z]);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  places.forEach((place, i) => {
    const x = X(place.x),
      z = Z(place.z);
    ctx.beginPath();
    ctx.arc(x, z, 17, 0, 2 * Math.PI);
    ctx.fillStyle = selected === i ? '#ffbc2d' : '#dce8ef';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#101b2b';
    ctx.stroke();
    ctx.fillStyle = '#0f1926';
    ctx.fillText(String(i + 1), x, z);
  });
  ctx.save();
  ctx.translate(width / 2, height / 2);
  ctx.rotate(Math.atan2(here.dx, -here.dz));
  ctx.beginPath();
  ctx.moveTo(0, -25);
  ctx.lineTo(17, 19);
  ctx.lineTo(0, 11);
  ctx.lineTo(-17, 19);
  ctx.closePath();
  ctx.fillStyle = '#fff';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#0c1927';
  ctx.stroke();
  ctx.restore();
  ctx.fillStyle = '#fff';
  ctx.fillText('N', width - 36, 48);
  ctx.beginPath();
  ctx.moveTo(width - 36, 11);
  ctx.lineTo(width - 29, 28);
  ctx.lineTo(width - 43, 28);
  ctx.fill();
  ctx.textAlign = 'left';
  ctx.fillRect(26, height - 28, scale * 50, 4);
  ctx.fillText('50 m', 26, height - 49);
}

function nearby(route: MapRoute, here: Here) {
  const spots: Spot[] = [];
  const add = (x: number, z: number, label: string, extra: string) => {
    const distance = Math.hypot(x - here.x, z - here.z);
    if (label && distance < 400) spots.push({ x, z, label, distance, extra });
  };
  for (const p of placesOf(route.key)) add(p.x, p.z, p.name, p.kind);
  for (const [x, , z, , , , , , name] of route.pack.route.buildings) add(x, z, name, '주변 시설');
  for (const h of route.pack.houses) {
    if (h.frontage) {
      const { x, z, tenants } = h.frontage;
      add(x, z, tenants[0][0] + (tenants.length > 1 ? ' 외 ' + (tenants.length - 1) + '곳' : ''), directory(h.frontage, h.label));
    } else if (h.label) add(h.x, h.z, h.label, '주변 건물');
  }
  const chosen: Spot[] = [];
  for (const p of spots.sort((a, b) => a.distance - b.distance)) {
    if (chosen.some((c) => p.label === c.label || Math.hypot(c.x - p.x, c.z - p.z) < Math.max(23, p.distance * 0.185))) continue;
    chosen.push(p);
    if (chosen.length === 5) break;
  }
  return chosen;
}

export function openNearby(route: MapRoute, drive: Drive, streets?: SideStreets) {
  const here = locate(route, drive),
    places = nearby(route, here),
    p = route.at(drive.distance);
  setText('district-road', (p.span?.[3] || p.name) + ' · ' + compass(here.heading));
  setText('district-position', here.lat.toFixed(5) + '° N　' + here.lon.toFixed(5) + '° E');
  const show = (i: number) => {
    const active = places[i];
    const at = active ? geographic(route.pack.origin, active.x, active.z) : here;
    const { naver, google } = placeLinks(+at.lat.toFixed(6), +at.lon.toFixed(6));
    $('district-detail').hidden = !active;
    const towards = active && active.distance > 1 ? '차에서 ' + compass(bearing(here, at)) + ' · ' : '';
    // Keep each floor with its first shop when the directory wraps on a phone.
    const details = (active?.extra ?? '').replace(/(\d+층|층 미상) /g, '$1\u00a0');
    setText('district-detail', towards + details);
    $('district-naver').setAttribute('href', naver);
    $('district-google').setAttribute('href', google);
    $('district-street').setAttribute('href', here.pano);
    $('district-street').hidden = !!active;
    $('district-here').setAttribute('aria-pressed', String(!active));
    for (const [k, b] of buttons.entries()) b.setAttribute('aria-pressed', String(k === i));
    sketch(route, here, places, i, streets);
  };
  const buttons = places.map((place, i) => {
    const b = document.createElement('button');
    const n = document.createElement('b'),
      name = document.createElement('strong'),
      d = document.createElement('span');
    n.textContent = String(i + 1);
    name.textContent = place.label;
    d.textContent = '약 ' + Math.max(5, Math.round(place.distance / 5) * 5) + ' m';
    b.append(n, name, d);
    b.title = place.extra;
    b.onclick = () => show(i);
    return b;
  });
  $('district-here').onclick = () => show(-1);
  $('district-list').replaceChildren(...buttons);
  $('district-empty').hidden = buttons.length > 0;
  show(-1);
}
