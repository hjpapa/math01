import type { Drive } from '../game/drive';
import { placesOf, type Place } from '../game/places';
import { COURSES, CROSSINGS, courseKey, mapRoute, roadFrame, routeLength, stopIndex, stops, type MapRoute } from '../game/route';
import { $, setText } from './dom';

const mini = $<HTMLCanvasElement>('map').getContext('2d')!,
  centre = mini.canvas.width / 2,
  sheetCanvas = document.createElement('canvas');
sheetCanvas.width = sheetCanvas.height = 1024;
const sheet = sheetCanvas.getContext('2d')!;
let sheetX = 0,
  sheetZ = 0,
  sheetRoute: MapRoute | undefined;

function line(points: ArrayLike<number>, step = 2) {
  sheet.moveTo(points[0], points[step - 1]);
  for (let i = step; i < points.length; i += step) sheet.lineTo(points[i], points[i + step - 1]);
}

/** Map of the surroundings, redrawn when the car has moved well away from its middle. */
function paintSheet(x: number, z: number) {
  if (!mapRoute || (sheetRoute === mapRoute && Math.abs(sheetX - x) < 145 && Math.abs(sheetZ - z) < 145)) return;
  const { key, pack } = mapRoute,
    { water, streets } = COURSES[key];
  sheetRoute = mapRoute;
  sheetX = x;
  sheetZ = z;
  sheet.setTransform(1, 0, 0, 1, 0, 0);
  sheet.clearRect(0, 0, 1024, 1024);
  sheet.translate(512 - x, 512 - z);
  sheet.fillStyle = '#1b6985b0';
  sheet.strokeStyle = '#63dafa87';
  sheet.lineWidth = 2;
  for (const rings of water) {
    sheet.beginPath();
    for (const ring of rings) {
      line(ring);
      sheet.closePath();
    }
    sheet.fill('evenodd');
    sheet.stroke();
  }
  sheet.fillStyle = '#ccdde636';
  sheet.beginPath();
  for (const h of pack.houses) {
    if (Math.abs(h.x - x) > 540 || Math.abs(h.z - z) > 540) continue;
    line(h.ring);
    sheet.closePath();
  }
  sheet.fill();
  sheet.beginPath();
  for (const s of streets) line(s);
  sheet.lineWidth = 6;
  sheet.lineJoin = 'round';
  sheet.strokeStyle = '#acc8d75a';
  sheet.stroke();
  sheet.beginPath();
  line(pack.path, 3);
  sheet.closePath();
  sheet.lineWidth = 11;
  sheet.strokeStyle = '#66c4e784';
  sheet.stroke();
}

/** Shape of the shore beside the theme loops. */
function loopShore(distance: number) {
  const stop = stopIndex(distance);
  if (courseKey === 'spa') return stop > 1 && stop < 6 ? 245 : 34;
  if (courseKey === 'river') return stop === 4 ? 19 : 41;
  return stop === 3 ? 19 : stop === 2 || stop === 4 ? 245 : 46 + 13 * Math.sin(distance / 28);
}

function pin(x: number, y: number, spin: number, found: boolean) {
  const reach = Math.min(1, 157 / Math.max(1, Math.hypot(x, y + 50)));
  mini.save();
  mini.translate(x * reach, (y + 50) * reach - 50);
  mini.rotate(spin);
  mini.fillStyle = '#0c192a';
  mini.strokeStyle = found ? '#ffcf5c' : '#b2ffe4';
  mini.lineWidth = 5;
  mini.beginPath();
  mini.moveTo(0, 23);
  mini.bezierCurveTo(-41, -24, -8, -32, 0, -32);
  mini.bezierCurveTo(8, -32, 41, -24, 0, 23);
  mini.fill();
  mini.stroke();
  mini.fillStyle = found ? '#ffbf29' : '#91f3d5';
  mini.beginPath();
  mini.arc(0, -13, 8, 0, Math.PI * 2);
  mini.fill();
  mini.restore();
}

function drawMap(drive: Drive, found: Set<string>, goal?: { from: number; to: number }) {
  const { position, forward, right } = roadFrame(drive.distance),
    trail: { x: number; y: number; shore: number }[] = [];
  mini.clearRect(0, 0, 420, 420);
  mini.save();
  mini.translate(centre, 260);
  mini.rotate(-drive.yaw);
  for (let d = -280; d <= 450; d += 6) {
    const p = roadFrame(drive.distance + d).position.sub(position);
    trail.push({ x: p.dot(right) - drive.offset, y: -p.dot(forward), shore: mapRoute ? 0 : loopShore(drive.distance + d) });
  }
  if (mapRoute) {
    paintSheet(position.x, position.z);
    mini.save();
    mini.translate(-drive.offset, 0);
    mini.rotate(-Math.atan2(right.z, right.x));
    mini.drawImage(sheetCanvas, sheetX - position.x - 512, sheetZ - position.z - 512);
    mini.restore();
  } else if (courseKey === 'west') {
    mini.lineWidth = 8;
    mini.strokeStyle = '#9ec4da4d';
    mini.beginPath();
    for (const at of CROSSINGS) {
      const f = roadFrame(at),
        p = f.position.sub(position);
      if (p.length() > 320) continue;
      for (const s of [-1, 1]) {
        const x = p.dot(right) - drive.offset + s * 270 * f.right.dot(right),
          y = -p.dot(forward) - s * 270 * f.right.dot(forward);
        if (s < 0) mini.moveTo(x, y);
        else mini.lineTo(x, y);
      }
    }
    mini.stroke();
    for (const s of [-1, 1]) {
      mini.beginPath();
      for (const p of trail) mini.lineTo(p.x + s * 93, p.y);
      mini.stroke();
    }
  } else {
    mini.beginPath();
    for (const p of trail) mini.lineTo(p.x - p.shore, p.y);
    mini.lineTo(-650, -650);
    mini.lineTo(-650, 650);
    mini.closePath();
    mini.fillStyle = '#1c637c99';
    mini.fill();
    mini.lineWidth = 2;
    mini.strokeStyle = '#6eeaff59';
    mini.stroke();
  }
  mini.beginPath();
  for (const p of trail) mini.lineTo(p.x, p.y);
  mini.strokeStyle = '#060e1d';
  mini.lineWidth = 24;
  mini.stroke();
  mini.strokeStyle = '#87e7ff';
  mini.lineWidth = 12;
  mini.stroke();
  if (goal) {
    mini.beginPath();
    for (let i = 0; i < trail.length; i++) {
      const at = drive.distance - 280 + i * 6;
      if (at >= goal.from && at <= goal.to) mini.lineTo(trail[i].x, trail[i].y);
    }
    mini.strokeStyle = '#ffbf29';
    mini.stroke();
  }

  if (mapRoute)
    for (const place of placesOf(mapRoute.key)) {
      const dx = place.x - position.x,
        dz = place.z - position.z;
      if (Math.hypot(dx, dz) > 1500) continue;
      pin(dx * right.x + dz * right.z - drive.offset, -(dx * forward.x + dz * forward.z), drive.yaw, found.has(place.id));
    }
  const next = (stopIndex(drive.distance) + 1) % stops.length,
    start = goal?.from ?? stops[next].start,
    ahead = goal ? start - drive.distance : (start - (drive.distance % routeLength) + routeLength) % routeLength;
  if (ahead < 290 && ahead > 40) {
    const p = roadFrame(start).position.sub(position);
    mini.translate(p.dot(right) - drive.offset, -p.dot(forward));
    mini.rotate(drive.yaw);
    mini.globalAlpha = Math.min(1, (ahead - 40) / 35);
    mini.beginPath();
    mini.arc(0, 0, 31, 0, Math.PI * 2);
    mini.fillStyle = '#ffbf29';
    mini.fill();
    mini.lineWidth = 5;
    mini.strokeStyle = '#111a2b';
    mini.stroke();
    mini.font = '800 42px Barlow,sans-serif';
    mini.textAlign = 'center';
    mini.fillStyle = '#111a2b';
    mini.fillText(goal ? '▶' : String(next + 1), 0, 15);
  }
  mini.restore();
  mini.beginPath();
  mini.moveTo(centre, 226);
  mini.lineTo(centre + 25, 289);
  mini.lineTo(centre, 278);
  mini.lineTo(centre - 25, 289);
  mini.closePath();
  mini.strokeStyle = '#182031';
  mini.lineWidth = 8;
  mini.stroke();
  mini.fillStyle = '#fff';
  mini.fill();
}

for (let i = 0; i <= 56; i++) {
  const major = i % 4 === 0,
    tick = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  tick.setAttribute('transform', `rotate(${140 + i * (260 / 56)} 120 120)`);
  tick.setAttribute('d', `M217 120h-${major ? 10 : 4}`);
  tick.setAttribute('stroke', i > 48 ? '#ff745c' : major ? '#fff' : '#ffffff88');
  tick.setAttribute('stroke-width', major ? '2.5' : '1');
  $('ticks').append(tick);
  if (i % 8 === 0) {
    const a = ((140 + (i * 260) / 56) * Math.PI) / 180,
      label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    label.textContent = String(i / 8);
    label.setAttribute('x', String(120 + 78 * Math.cos(a)));
    label.setAttribute('y', String(124 + 78 * Math.sin(a)));
    $('ticks').append(label);
  }
}

let turn = 0,
  advised = 'none',
  advisedFor = 0;
const ADVICE = { none: '', clear: '추월 가능', oncoming: '마주 오는 차', closed: '추월 금지 구간' };

/** Whether the way is clear to overtake, or how far the next oncoming car is. */
function drawAdvice(drive: Drive, dt: number) {
  const { flow } = drive.traffic,
    { state, metres, urgent } = flow?.advice ?? { state: 'none' as const, metres: 0, urgent: false },
    box = $('advice');
  advisedFor += dt;
  // Hold each message long enough to be read; warnings come at once.
  if (state !== advised && (advisedFor > 0.7 || state === 'oncoming')) {
    advised = state;
    advisedFor = 0;
    box.hidden = state === 'none';
    if (state !== 'none') box.className = state;
  }
  if (advised === 'none') return;
  box.classList.toggle('urgent', advised === 'oncoming' && urgent);
  setText('advice-text', ADVICE[advised as keyof typeof ADVICE] + (advised === 'oncoming' && metres ? ` ${Math.max(10, Math.round(metres / 10) * 10)}m` : ''));
}

/** Refresh the instruments; the map only every other frame. */
export function updateHud(drive: Drive, place: Place | undefined, found: Set<string>, dt = 0.016, still = false, goal?: { from: number; to: number }) {
  setText('speed', String(Math.round(Math.abs(drive.speed) * 3.6)));
  setText('gear', drive.gear < 0 ? 'R' : drive.gear ? (drive.model === 'ioniq6' ? 'D' : String(drive.gear)) : 'N');
  setText('section', stops[stopIndex(drive.distance)].name);
  const p = mapRoute?.at(drive.distance),
    oneWay = p?.style === 'ramp' && mapRoute!.counter.has(mapRoute!.index(drive.distance));
  setText('road-name', p ? (p.span?.[3] || p.name) + (oneWay ? ' · 일방통행' : ` · 왕복 ${p.lanes * 2}차로`) : '');
  $('limit').hidden = !p;
  if (p) {
    setText('limit', String(p.speed));
    $('limit').classList.toggle('over', drive.speed * 3.6 > p.speed + 10);
  }
  drawAdvice(drive, dt);
  setText('distance', (drive.odometer / 1e3).toFixed(2));
  $('revs').style.strokeDasharray = `${(260 * drive.rpm) / 7e3} 360`;
  $('hint').style.opacity = drive.odometer > 90 ? '0' : '1';
  $('sight').hidden = !place;
  if (place) setText('sight-label', place.name + ' 둘러보기');
  if (still || (turn = (turn + 1) % 2) === 0) drawMap(drive, found, goal);
}
