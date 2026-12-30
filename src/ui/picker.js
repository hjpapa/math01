import {
  COURSES,
  COURSE_NAMES,
  LOOP_STOPS,
  courseLength,
  coursePoints,
  courseStops,
  downloadMapData,
  loopPoints,
} from '../game/route.js';

const $ = (i) => document.getElementById(i);

export function courseMapSvg(i, e) {
  const t = e ? loopPoints(i) : coursePoints(i),
    n = (d) => {
      const m = t.map((b) => b[d]),
        w = Math.min(...m),
        P = Math.max(...m);
      return {
        center: (w + P) / 2,
        size: P - w,
      };
    },
    r = n(0),
    a = n(1),
    o = Math.min(191 / r.size, 231 / a.size),
    s = ([d, m]) => [120 + (d - r.center) * o, 140 + (m - a.center) * o],
    f = (d) =>
      s(d)
        .map((m) => m.toFixed(1))
        .join(' '),
    c = 'M' + t.map(f).join(' L') + ' Z',
    u = COURSES[i];
  function l(d, m = 2) {
    let w = '';
    for (let P = 0; P < d.length; P += m) w += (P ? 'L' : 'M') + f([d[P], d[P + m - 1]]);
    return w;
  }
  const h = (e ? LOOP_STOPS[i] : courseStops(i)).map(({ start: d }) => s(t[d / 10])),
    p = h.map((d) => d.slice());
  for (let d = 0; d < 28; d++)
    for (const [m, w] of p.entries()) {
      for (const P of p) {
        if (P === w) continue;
        const b = w[0] - P[0],
          x = w[1] - P[1],
          y = Math.hypot(b, x) || 0.001;
        y > 33 || ((w[0] += (b * (33 - y) * 0.47) / y), (w[1] += (x * (33 - y) * 0.47) / y));
      }
      for (const P of [0, 1]) w[P] = Math.max(14, Math.min(P ? 266 : 226, w[P] + 0.018 * (h[m][P] - w[P])));
    }
  const v = e
      ? ''
      : `<g clip-path="url(#map-crop)">
    ${u.water.map(([, ...d]) => `<path d="${d.map((m) => l(m) + 'Z').join('')}" fill="#20597b" stroke="#3884a1" stroke-width=".7" fill-rule="evenodd"/>`).join('')}
    <path d="${l(u.stream, 3)}" fill="none" stroke="#3d98bb" stroke-width="3"/>
    <path d="${u.streets.map((d) => l(d)).join('')}" fill="none" stroke="#7fa1b3" stroke-width=".85" opacity=".45"/>
    </g>`,
    g = p
      .map(([d, m], w) => {
        const [P, b] = h[w];
        return (
          (Math.hypot(d - P, m - b) > 9
            ? `<path d="M${P} ${b}L${d} ${m}" stroke="#def5fa" stroke-width="1.2"/><circle cx="${P}" cy="${b}" r="2" fill="#ddffff" />`
            : '') +
          `<g class="marker" transform="translate(${d} ${m})">
      <circle r="16" fill="transparent" stroke="none"/><circle r="11.5" stroke-width="1.5"/>
      <text y="4">${w + 1}</text></g>`
        );
      })
      .join('');
  return (
    `
    <defs>
      <clipPath id="map-crop"><rect x="0" y="0" width="240" height="280" rx="8"/></clipPath>
      <pattern width="16" height="16" patternUnits="userSpaceOnUse" id="grid">
        <path d="M16 0H0V16" stroke="#a0d2ed" stroke-width=".5" opacity=".18"/>
      </pattern>
      <linearGradient id="lake" x1="0" y1="0" x2=".4" y2="1">
        <stop stop-color="${i === 'spa' ? '#2b625a' : i === 'west' ? '#494d79' : '#215376'}"/><stop offset="1" stop-color="#102937"/>
      </linearGradient>
    </defs>
    <rect width="240" height="280" fill="url(#grid)" stroke="none"/>
    ${v}
    <path d="${c}" stroke="#6bd7f520" stroke-width="12" fill="${e ? 'url(#lake)' : 'none'}"/>
    <path d="${c}" fill="none" stroke="#87e7ff" stroke-width="2.8"/>
    <g class="map-label" opacity="${e ? 1 : 0}"><text x="120" y="139">${COURSE_NAMES[i][0]}</text>
    <path d="${i === 'west' ? 'M104 155v-9h7v9h3v-12h8v12h3v-7h7v7' : i === 'spa' ? 'M100 155l9-10 9 10 10-14 12 14' : 'M104 149q4 -4 8 0t8 0t8 0t8 0m-32 5q4 -4 8 0t8 0t8 0t8 0'}" stroke="#6dd7ff88" stroke-width="1.4"/></g>
    ` + g
  );
}

export function createPicker(i) {
  const e = $('path-map'),
    t = $('stops');
  let n = 'lake',
    r = 0,
    a = false,
    o = false,
    s = 'lake';
  $('map-data').onclick = downloadMapData;
  const f = document.querySelectorAll('[data-mode]');
  for (const l of f)
    l.onclick = () => {
      ((a = l.dataset.mode === 'classic'), u(s));
    };
  const c = Object.keys(COURSE_NAMES).map((l) => {
    const h = document.createElement('button');
    return (
      (h.dataset.course = l),
      (h.innerHTML = `<b>${COURSE_NAMES[l][0]}</b><small>${COURSE_NAMES[l][1]}</small>`),
      (h.onclick = () => u(l)),
      $('routes').append(h),
      h
    );
  });
  function u(l) {
    ((s = l),
      f.forEach((m) => m.setAttribute('aria-pressed', String(a === (m.dataset.mode === 'classic')))),
      c.forEach((m) => {
        const w = m.dataset.course;
        (m.setAttribute('aria-pressed', String(l === w)),
          (m.querySelector('small').textContent = a
            ? COURSE_NAMES[w][1]
            : (courseLength(w) / 1e3).toFixed(2) + ' km'));
      }),
      ($('route-distance').textContent = a ? '6.0' : (courseLength(l) / 1e3).toFixed(2)),
      ($('map-source').hidden = a),
      ($('route-caption').textContent = COURSE_NAMES[l][2].toUpperCase()),
      (e.innerHTML = courseMapSvg(l, a)));
    const h = Array.from(e.querySelectorAll('.marker'));
    t.replaceChildren();
    const p = n === l && o === a,
      v = p ? r : 0,
      g = (a ? LOOP_STOPS[l] : courseStops(l)).map((m, w) => {
        const P = document.createElement('button');
        return (
          (P.innerHTML = `<span>0${w + 1}</span><b>${m.name}</b><small>${m.detail}</small>`),
          (P.onclick = h[w].onclick = () => i(l, w, a)),
          (P.onfocus = P.onmouseenter = h[w].onmouseenter = () => d(w)),
          P.setAttribute('aria-current', String(p && w === r)),
          t.append(P),
          P
        );
      });
    function d(m) {
      g.forEach((w, P) => {
        (w.classList.toggle('highlight', P === m), h[P].classList.toggle('highlight', P === m));
      });
    }
    d(v);
  }
  return (l, h, p) => {
    ((o = a = p),
      (n = l),
      (r = h),
      u(n),
      c
        .find((v) => v.dataset.course === n)
        ?.focus({
          preventScroll: true,
        }));
  };
}
