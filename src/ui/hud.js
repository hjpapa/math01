import {
  CROSSINGS,
  courseKey,
  mapRoute,
  roadFrame,
  routeLength,
  sightAt,
  stopIndex,
  stops,
} from '../game/route.js';

const $ = (i) => document.getElementById(i);

export const mini = $('map').getContext('2d');

export const miniCenter = mini.canvas.width / 2;

export const sheetCanvas = document.createElement('canvas');

sheetCanvas.width = sheetCanvas.height = 1024;

export const sheet = sheetCanvas.getContext('2d');

export let sheetX = 0;

export let sheetZ = 0;

export let sheetRoute;

export function paintSheet(i, e) {
  if (!mapRoute || (sheetRoute === mapRoute && Math.abs(sheetX - i) < 145 && Math.abs(sheetZ - e) < 145))
    return;
  ((sheetRoute = mapRoute),
    (sheetX = i),
    (sheetZ = e),
    sheet.setTransform(1, 0, 0, 1, 0, 0),
    sheet.clearRect(0, 0, 1024, 1024),
    sheet.translate(512 - i, 512 - e));
  function t(n, r = 2) {
    sheet.moveTo(n[0], n[r - 1]);
    for (let a = r; a < n.length; a += r) sheet.lineTo(n[a], n[a + r - 1]);
  }
  ((sheet.fillStyle = '#1b6985b0'), (sheet.strokeStyle = '#63dafa87'), (sheet.lineWidth = 2));
  for (const [, ...n] of mapRoute.data.water) {
    sheet.beginPath();
    for (const r of n) (t(r), sheet.closePath());
    (sheet.fill('evenodd'), sheet.stroke());
  }
  (mapRoute.data.stream.length &&
    (sheet.beginPath(),
    t(mapRoute.data.stream, 3),
    (sheet.strokeStyle = '#2689b2ab'),
    (sheet.lineWidth = 30),
    sheet.stroke()),
    (sheet.fillStyle = '#ccdde631'));
  for (const [n, , r, a, o, s] of mapRoute.data.buildings)
    Math.abs(n - i) > 570 ||
      Math.abs(r - e) > 570 ||
      (sheet.save(),
      sheet.translate(n, r),
      sheet.rotate(-a),
      sheet.fillRect(-o / 2, -s / 2, o, s),
      sheet.restore());
  sheet.beginPath();
  for (const n of mapRoute.data.streets) t(n);
  ((sheet.lineWidth = 6),
    (sheet.lineJoin = 'round'),
    (sheet.strokeStyle = '#acc8d75a'),
    sheet.stroke(),
    sheet.beginPath(),
    t(mapRoute.data.path, 3),
    sheet.closePath(),
    (sheet.lineWidth = 11),
    (sheet.strokeStyle = '#66c4e784'),
    sheet.stroke());
}

export const trail = [];

export function drawMinimap(i) {
  const { position: e, forward: t, right: n } = roadFrame(i.distance);
  (mini.clearRect(0, 0, 420, 420),
    mini.save(),
    mini.translate(miniCenter, 260),
    mini.rotate(-i.yaw),
    (trail.length = 0));
  for (let f = -280; f <= 450; f += 6) {
    const c = i.distance + f,
      u = roadFrame(c).position.sub(e),
      l = stopIndex(c),
      h =
        courseKey === 'spa'
          ? l > 1 && l < 6
            ? 245
            : 34
          : courseKey === 'river'
            ? l === 4
              ? 19
              : 41
            : l === 3
              ? 19
              : l === 2 || l === 4
                ? 245
                : 46 + 13 * Math.sin(c / 28);
    trail.push({
      x: u.dot(n) - i.offset,
      y: -u.dot(t),
      coast: h,
    });
  }
  if (mapRoute)
    (paintSheet(e.x, e.z),
      mini.save(),
      mini.translate(-i.offset, 0),
      mini.rotate(-Math.atan2(n.z, n.x)),
      mini.drawImage(sheetCanvas, sheetX - e.x - 512, sheetZ - e.z - 512),
      mini.restore());
  else if (courseKey === 'west') {
    ((mini.lineWidth = 8), (mini.strokeStyle = '#9ec4da4d'), mini.beginPath());
    for (const f of CROSSINGS) {
      const c = roadFrame(f),
        u = c.position.sub(e);
      if (!(u.length() > 320))
        for (const l of [-1, 1]) {
          const h = u.dot(n) - i.offset + l * 270 * c.right.dot(n),
            p = -u.dot(t) - l * 270 * c.right.dot(t);
          l < 0 ? mini.moveTo(h, p) : mini.lineTo(h, p);
        }
    }
    mini.stroke();
    for (const f of [-1, 1]) {
      mini.beginPath();
      for (const c of trail) mini.lineTo(c.x + f * 93, c.y);
      mini.stroke();
    }
  } else {
    mini.beginPath();
    for (const f of trail) mini.lineTo(f.x - f.coast, f.y);
    (mini.lineTo(-650, -650),
      mini.lineTo(-650, 650),
      mini.closePath(),
      (mini.fillStyle = '#1c637c99'),
      mini.fill(),
      (mini.lineWidth = 2),
      (mini.strokeStyle = '#6eeaff59'),
      mini.stroke());
    for (let f = 0; f < 5; f++) {
      mini.beginPath();
      for (const c of trail) mini.lineTo(c.x + 27 + f * 37 + 8 * Math.cos(c.y / 42 + f), c.y);
      ((mini.strokeStyle = 'rgba(184,213,218,.17)'), mini.stroke());
    }
  }
  mini.beginPath();
  for (const f of trail) mini.lineTo(f.x, f.y);
  ((mini.shadowColor = '#0fb5ed'),
    (mini.shadowBlur = 9),
    (mini.strokeStyle = '#060e1d'),
    (mini.lineWidth = 24),
    mini.stroke(),
    (mini.shadowBlur = 0),
    (mini.strokeStyle = '#87e7ff'),
    (mini.lineWidth = 12),
    mini.stroke());
  const r = sightAt(mapRoute, i.distance);
  if (r) {
    const f = r.point.clone().sub(e),
      c = f.dot(n) - i.offset,
      u = -f.dot(t),
      l = Math.min(1, 157 / Math.max(1, Math.hypot(c, u + 50)));
    (mini.save(),
      mini.translate(c * l, (u + 50) * l - 50),
      mini.rotate(i.yaw),
      (mini.fillStyle = '#0c192a'),
      (mini.strokeStyle = '#b2ffe4'),
      (mini.lineWidth = 5),
      mini.beginPath(),
      mini.moveTo(0, 23),
      mini.bezierCurveTo(-41, -24, -8, -32, 0, -32),
      mini.bezierCurveTo(8, -32, 41, -24, 0, 23),
      mini.fill(),
      mini.stroke(),
      (mini.fillStyle = '#91f3d5'),
      mini.beginPath(),
      mini.arc(0, -13, 8, 0, Math.PI * 2),
      mini.fill(),
      mini.restore());
  }
  const a = (stopIndex(i.distance) + 1) % stops.length,
    o = stops[a].start,
    s = (o - (i.distance % routeLength) + routeLength) % routeLength;
  if (s < 290 && s > 40) {
    const f = roadFrame(o).position.sub(e);
    (mini.translate(f.dot(n) - i.offset, -f.dot(t)),
      mini.rotate(i.yaw),
      (mini.globalAlpha = Math.min(1, (s - 40) / 35)),
      mini.beginPath(),
      mini.arc(0, 0, 31, 0, Math.PI * 2),
      (mini.fillStyle = '#ffbf29'),
      mini.fill(),
      (mini.lineWidth = 5),
      (mini.strokeStyle = '#111a2b'),
      mini.stroke(),
      (mini.font = '800 42px Barlow,sans-serif'),
      (mini.textAlign = 'center'),
      (mini.fillStyle = '#111a2b'),
      mini.fillText(String(a + 1), 0, 15));
  }
  (mini.restore(), (mini.lineWidth = 1), (mini.strokeStyle = '#caedff22'), mini.beginPath());
  for (let f = 0; f <= 420; f += 60)
    (mini.moveTo(0, f), mini.lineTo(420, f), mini.moveTo(f, 0), mini.lineTo(f, 420));
  (mini.stroke(),
    mini.beginPath(),
    mini.moveTo(miniCenter, 226),
    mini.lineTo(miniCenter + 25, 289),
    mini.lineTo(miniCenter, 278),
    mini.lineTo(miniCenter - 25, 289),
    mini.closePath(),
    (mini.strokeStyle = '#182031'),
    (mini.lineWidth = 8),
    mini.stroke(),
    (mini.fillStyle = '#fff'),
    mini.fill());
}

for (let i = 0; i <= 56; i++) {
  const e = i % 4 === 0,
    t = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  if (
    (t.setAttribute('transform', 'rotate(' + (140 + i * (260 / 56)) + ' 120 120)'),
    t.setAttribute('d', 'M217 120h-' + (e ? 10 : 4)),
    t.setAttribute('stroke', i > 48 ? '#ff745c' : e ? '#fff' : '#ffffff88'),
    t.setAttribute('stroke-width', e ? '2.5' : '1'),
    $('ticks').append(t),
    i % 8 === 0)
  ) {
    const n = ((140 + (i * 260) / 56) * Math.PI) / 180,
      r = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    ((r.textContent = String(i / 8)),
      r.setAttribute('x', String(120 + 78 * Math.cos(n))),
      r.setAttribute('y', String(124 + 78 * Math.sin(n))),
      $('ticks').append(r));
  }
}

export function setText(i, e) {
  const t = $(i);
  t.textContent !== e && (t.textContent = e);
}

export function updateHud(i, e = false) {
  const t = sightAt(mapRoute, i.distance),
    n = !!t && Math.abs(i.speed) < 0.01,
    r = $('sight');
  if (((r.hidden = !n), n && t)) {
    const { position: s, right: f, forward: c } = roadFrame(i.distance),
      u = t.point.clone().sub(s),
      l = Math.round((Math.atan2(u.dot(f), u.dot(c)) * 180) / Math.PI);
    (setText('sight-label', e ? '주행 시점으로' : t.name + ' 보기'),
      ($('sight-arrow').style.transform = 'rotate(' + (e ? 0 : l - 45) + 'deg)'),
      ($('sight-arrow').hidden = e),
      r.setAttribute('aria-pressed', String(e)),
      (r.title = e ? '주행 시점으로 돌아가기 (F)' : t.name + ' 방향 보기 (F)'));
  }
  (setText('speed', String(Math.round(Math.abs(i.speed) * 3.6))),
    setText('gear', i.gear < 0 ? 'R' : i.gear ? String(i.gear) : 'N'),
    setText('section', stops[stopIndex(i.distance)].name));
  const a = mapRoute?.at(i.distance),
    o = a?.style === 'ramp' && mapRoute?.counter.has(mapRoute.index(i.distance));
  (setText(
    'road-name',
    a ? (a.span?.[3] || a.name) + (o ? ' · 일방통행' : ' · 왕복 ' + a.lanes * 2 + '차로') : '',
  ),
    setText('distance', (i.odometer / 1e3).toFixed(2)),
    ($('revs').style.strokeDasharray = (260 * i.rpm) / 7e3 + ' 360'),
    ($('hint').style.opacity = i.odometer > 55 ? '0' : '1'),
    drawMinimap(i));
}
