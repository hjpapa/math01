import {
  COURSES,
  COURSE_NAMES,
  LOOP_STOPS,
  courseLength,
  coursePoints,
  courseStops,
  loopPoints,
  type CourseKey,
} from '../game/route';
import { $ } from './dom';

/** Overview of a course: water, streets, the route and its numbered stops. */
export function courseMapSvg(key: CourseKey, classic: boolean) {
  const points = classic ? loopPoints(key) : coursePoints(key),
    extent = (axis: 0 | 1) => {
      const list = points.map((p) => p[axis]),
        lo = Math.min(...list),
        hi = Math.max(...list);
      return { centre: (lo + hi) / 2, size: hi - lo };
    },
    ex = extent(0),
    ez = extent(1),
    scale = Math.min(191 / ex.size, 231 / ez.size),
    place = (p: ArrayLike<number>): [number, number] => [120 + (p[0] - ex.centre) * scale, 140 + (p[1] - ez.centre) * scale],
    text = (p: ArrayLike<number>) => place(p).map((v) => v.toFixed(1)).join(' '),
    outline = 'M' + points.map(text).join(' L') + ' Z',
    course = COURSES[key],
    path = (list: number[], step = 2) => {
      let d = '';
      for (let i = 0; i < list.length; i += step) d += (i ? 'L' : 'M') + text([list[i], list[i + step - 1]]);
      return d;
    },
    homes = (classic ? LOOP_STOPS[key] : courseStops(key)).map(({ start }) => place(points[Math.round(start / 10) % points.length])),
    marks = homes.map((p) => p.slice() as [number, number]);
  // Push crowded numbers apart while a weak spring keeps each near its stop.
  for (let round = 0; round < 28; round++)
    marks.forEach((m, i) => {
      for (const o of marks) {
        if (o === m) continue;
        const dx = m[0] - o[0],
          dy = m[1] - o[1],
          d = Math.hypot(dx, dy) || 0.001;
        if (d < 33) {
          m[0] += (dx * (33 - d) * 0.47) / d;
          m[1] += (dy * (33 - d) * 0.47) / d;
        }
      }
      for (const a of [0, 1] as const) m[a] = Math.max(14, Math.min(a ? 266 : 226, m[a] + 0.018 * (homes[i][a] - m[a])));
    });
  const land = classic
      ? ''
      : `<g clip-path="url(#map-crop)">
    ${course.water.map((rings) => `<path d="${rings.map((r) => path(r) + 'Z').join('')}" fill="#20597b" stroke="#3884a1" stroke-width=".7" fill-rule="evenodd"/>`).join('')}
    <path d="${course.streets.map((s) => path(s)).join('')}" fill="none" stroke="#7fa1b3" stroke-width=".85" opacity=".45"/>
    </g>`,
    markers = marks
      .map(([x, y], i) => {
        const [hx, hy] = homes[i],
          far = Math.hypot(x - hx, y - hy) > 9;
        return `${far ? `<path d="M${hx} ${hy}L${x} ${y}" stroke="#def5fa" stroke-width="1.2"/><circle cx="${hx}" cy="${hy}" r="2" fill="#ddffff"/>` : ''}<g class="marker" transform="translate(${x} ${y})">
      <circle r="16" fill="transparent" stroke="none"/><circle r="11.5" stroke-width="1.5"/>
      <text y="4">${i + 1}</text></g>`;
      })
      .join(''),
    shade = key === 'spa' ? '#2b625a' : key === 'west' ? '#494d79' : '#215376',
    glyph =
      key === 'west'
        ? 'M104 155v-9h7v9h3v-12h8v12h3v-7h7v7'
        : key === 'spa'
          ? 'M100 155l9-10 9 10 10-14 12 14'
          : 'M104 149q4 -4 8 0t8 0t8 0t8 0m-32 5q4 -4 8 0t8 0t8 0t8 0';
  return `
    <defs>
      <clipPath id="map-crop"><rect width="240" height="280" rx="8"/></clipPath>
      <pattern width="16" height="16" patternUnits="userSpaceOnUse" id="grid"><path d="M16 0H0V16" stroke="#a0d2ed" stroke-width=".5" opacity=".18"/></pattern>
      <linearGradient id="lake" x1="0" y1="0" x2=".4" y2="1"><stop stop-color="${shade}"/><stop offset="1" stop-color="#102937"/></linearGradient>
    </defs>
    <rect width="240" height="280" fill="url(#grid)" stroke="none"/>
    ${land}
    <path d="${outline}" stroke="#6bd7f520" stroke-width="12" fill="${classic ? 'url(#lake)' : 'none'}"/>
    <path d="${outline}" fill="none" stroke="#87e7ff" stroke-width="2.8"/>
    <g class="map-label" opacity="${classic ? 1 : 0}"><text x="120" y="139">${COURSE_NAMES[key][0]}</text><path d="${glyph}" stroke="#6dd7ff88" stroke-width="1.4"/></g>
    ${markers}`;
}

export function createPicker(choose: (course: CourseKey, stop: number, classic: boolean) => void) {
  const map = $('path-map'),
    list = $('stops'),
    modes = document.querySelectorAll<HTMLElement>('[data-mode]');
  let current: CourseKey = 'lake',
    currentStop = 0,
    currentClassic = false,
    classic = false,
    shown: CourseKey = 'lake';
  modes.forEach((b) => {
    b.onclick = () => {
      classic = b.dataset.mode === 'classic';
      show(shown);
    };
  });
  const routes = (Object.keys(COURSE_NAMES) as CourseKey[]).map((key) => {
    const b = document.createElement('button');
    b.dataset.course = key;
    b.innerHTML = `<b>${COURSE_NAMES[key][0]}</b><small>${COURSE_NAMES[key][1]}</small>`;
    b.onclick = () => show(key);
    $('routes').append(b);
    return b;
  });

  function show(key: CourseKey) {
    shown = key;
    modes.forEach((b) => b.setAttribute('aria-pressed', String(classic === (b.dataset.mode === 'classic'))));
    for (const b of routes) {
      const k = b.dataset.course as CourseKey;
      b.setAttribute('aria-pressed', String(k === key));
      b.querySelector('small')!.textContent = classic ? COURSE_NAMES[k][1] : (courseLength(k) / 1e3).toFixed(1) + ' km';
    }
    $('route-distance').textContent = classic ? '6.0' : (courseLength(key) / 1e3).toFixed(1);
    $('map-source').hidden = classic;
    $('route-caption').textContent = COURSE_NAMES[key][2].toUpperCase();
    map.innerHTML = courseMapSvg(key, classic);
    const marks = Array.from(map.querySelectorAll<SVGElement>('.marker')),
      same = current === key && currentClassic === classic;
    list.replaceChildren();
    const rows = (classic ? LOOP_STOPS[key] : courseStops(key)).map((stop, i) => {
      const b = document.createElement('button');
      b.innerHTML = `<span>0${i + 1}</span><b>${stop.name}</b><small>${stop.detail}</small>`;
      b.onclick = () => choose(key, i, classic);
      marks[i].onclick = () => choose(key, i, classic);
      b.onfocus = b.onmouseenter = () => mark(i);
      marks[i].onmouseenter = () => mark(i);
      b.setAttribute('aria-current', String(same && i === currentStop));
      list.append(b);
      return b;
    });
    function mark(n: number) {
      rows.forEach((b, i) => {
        b.classList.toggle('highlight', i === n);
        marks[i].classList.toggle('highlight', i === n);
      });
    }
    mark(same ? currentStop : 0);
  }

  return (course: CourseKey, stop: number, loop: boolean) => {
    classic = currentClassic = loop;
    current = course;
    currentStop = stop;
    show(course);
    routes.find((b) => b.dataset.course === course)?.focus({ preventScroll: true });
  };
}
