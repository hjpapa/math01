import {
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  Group,
  HemisphereLight,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshPhongMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  RingGeometry,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from 'three';
import { CARS } from '../game/drive.js';
import { DEFAULT_TRIP, PAINTS, TIMES, WEATHERS } from '../game/trip.js';
import { disposeTree } from '../lib/geometry.js';
import { applyLight, createSky } from '../scene/sky.js';
import { createPlayerCar } from '../vehicles/player-car.js';

const $ = (i) => document.getElementById(i);

export function createShowroom() {
  const i = $('preview-scene'),
    e = new WebGLRenderer({
      antialias: true,
    }),
    t = new Scene(),
    n = new PerspectiveCamera(25, 1, 0.1, 5200),
    r = new DirectionalLight(),
    a = new HemisphereLight();
  let o = 1139;
  const s = createSky(t, () => MathUtils.seededRandom(o++)),
    f = new DirectionalLight(16768979, 1.85);
  f.position.set(-5, 5, 2);
  const c = new DirectionalLight(13887487, 1.5);
  c.position.set(4, 3, -4);
  const u = new Mesh(
    new CylinderGeometry(4.8, 5, 0.28, 80),
    new MeshPhongMaterial({
      color: 2503747,
      specular: 2571082,
      shininess: 24,
    }),
  );
  u.position.y = 0.86;
  const l = new Mesh(
    new RingGeometry(3.32, 3.34, 96),
    new MeshBasicMaterial({
      color: 7853044,
      side: DoubleSide,
    }),
  );
  ((l.rotation.x = -Math.PI / 2), (l.position.y = 1.007));
  const h = new Mesh(
    new PlaneGeometry(3.6, 6.5),
    new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader:
        'varying vec2 p; void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:
        'varying vec2 p;void main(){vec2 d=max(abs(p)-vec2(.32,.56),0.);gl_FragColor=vec4(.005,.009,.02,.88*(1.-smoothstep(.06,.44,length(d))));}',
    }),
  );
  ((h.rotation.x = -Math.PI / 2), (h.position.y = 0.014));
  const p = new Group();
  ((p.position.y = 1), p.add(h), t.add(p, r, r.target, a, f, c, u, l));
  const v = e.domElement;
  i.replaceChildren(v);
  let g,
    d,
    m = 0.88,
    w,
    P = 0,
    b = DEFAULT_TRIP,
    x = 0,
    y = 0;
  const X = matchMedia('(prefers-reduced-motion:no-preference)');
  function k() {
    if ($('garage').hidden || !$('panel').hasAttribute('open')) return;
    const H = i.clientWidth,
      z = i.clientHeight;
    if (!H || !z) return;
    const N = H / z;
    (n.aspect !== N || Number(v.dataset.width) !== H) &&
      (e.setPixelRatio(Math.min(1.65, devicePixelRatio, Math.sqrt(39e4 / (H * z)))),
      e.setSize(H, z, false),
      (v.dataset.width = String(H)),
      (n.aspect = N),
      n.updateProjectionMatrix());
    const j = Math.max(b.model === 'suv' ? 7.25 : 6.62, 13.9 / N);
    (n.position.set(0, 2.82, j),
      n.lookAt(0, 1.8 + CARS[b.model].lift * 0.36, 0),
      (p.rotation.y = m),
      applyLight(t, r, a, b.time, b.weather, 0, 0),
      s(n, performance.now() / 1e3, b.time, b.weather),
      e.render(t, n));
  }
  function S(H) {
    !X.matches ||
      !['rain', 'snow'].includes(b.weather) ||
      (H - y >= 50 && (k(), (y = H)), (x = requestAnimationFrame(S)));
  }
  function T() {
    (cancelAnimationFrame(x), (w = undefined));
  }
  return (
    (v.onpointerdown = (H) => {
      w === undefined && ((w = H.pointerId), (P = m - H.clientX * 0.013), v.setPointerCapture(H.pointerId));
    }),
    (v.onpointermove = (H) => {
      H.pointerId === w && ((m = P + H.clientX * 0.013), k());
    }),
    (v.onpointerup =
      v.onlostpointercapture =
      v.onpointercancel =
        (H) => {
          H.pointerId === w && (w = undefined);
        }),
    new ResizeObserver(k).observe(i),
    {
      stop: T,
      show(H) {
        (T(), (b = H));
        const z = PAINTS[H.paint].hex;
        (!g || d !== H.model
          ? (g && disposeTree(g.group), (g = createPlayerCar(H.model, z)), (d = H.model), p.add(g.group))
          : g.setColor(z),
          k(),
          (x = requestAnimationFrame(S)));
      },
    }
  );
}

export const ICONS = {
  morning: 'M2 17h20M5 21h14M6 17a6 6 0 1 1 12 0M12 7V2m-2 2 2-2 2 2M4 8l-2-2m18 2 2-2',
  day: 'M7 12a5 5 0 1 1 10 0 5 5 0 1 1-10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1',
  sunset: 'M2 17h20M6 21h12M6 17a6 6 0 1 1 12 0M12 2v6m-2-2 2 2 2-2M4 9 2 7m18 2 2-2',
  night: 'M21 15A10 10 0 0 1 9 3a9.5 9.5 0 1 0 12 12ZM18 3v6m-3-3h6',
  clear:
    'M7 12a5 5 0 1 1 10 0 5 5 0 1 1-10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1',
  fog: 'M4 6h14M2 10h9m4 0h7M5 14h15M2 18h5m4 0h7',
  rain: 'M6 15a4 4 0 1 1 0-8 6 6 0 0 1 11.5 1 3.5 3.5 0 0 1 1 7M9 14l-2 6m7-6-2 6m6-3-1 4',
  snow: 'M12 1v22M2 6l20 12M2 18 22 6M9 3l3 3 3-3M9 21l3-3 3 3M2 10l4-2-1-4m17 10-4 2 1 4M2 14l4 2-1 4M22 10l-4-2 1-4',
};

export function createGarage(i) {
  let e,
    t = {
      ...DEFAULT_TRIP,
    };
  function n(u, l, h, p) {
    const v = Object.keys(l).map((g) => {
      const d = document.createElement('button');
      d.dataset.option = g;
      const m = ICONS[g];
      return (
        (d.innerHTML = (p ? '<svg viewBox="0 0 24 24"><path d="' + m + '"/></svg>' : '') + l[g]),
        (d.onclick = () => {
          (h(g), f());
        }),
        $(u).append(d),
        d
      );
    });
    return (g) => v.forEach((d) => d.setAttribute('aria-pressed', String(d.dataset.option === g)));
  }
  const r = n('times', TIMES, (u) => (t.time = u), true),
    a = n('weathers', WEATHERS, (u) => (t.weather = u), true),
    o = n(
      'models',
      {
        coupe: '쿠페',
        hatch: '해치백',
        sedan: '세단',
        suv: 'SUV',
      },
      (u) => (t.model = u),
      false,
    ),
    s = PAINTS.map(({ name: u, hex: l }, h) => {
      const p = document.createElement('button');
      return (
        (p.title = u),
        p.setAttribute('aria-label', u),
        p.style.setProperty('--paint', '#' + l.toString(16).padStart(6, '0')),
        (p.onclick = () => {
          ((t.paint = h), f());
        }),
        $('paints').append(p),
        p
      );
    });
  function f() {
    (r(t.time),
      a(t.weather),
      o(t.model),
      s.forEach((l, h) => l.setAttribute('aria-pressed', String(h === t.paint))));
    const u = CARS[t.model];
    (($('handling').textContent = u.note + '  ·  ' + u.top + ' km/h'),
      ($('paint-name').textContent = PAINTS[t.paint].name),
      ($('car-caption').textContent = u.name + '   /   ' + TIMES[t.time] + ' · ' + WEATHERS[t.weather]));
    try {
      ((e ??= createShowroom()), e.show(t));
    } catch (l) {
      (console.warn(l), ($('preview-hint').textContent = '3D 미리보기를 열 수 없습니다'));
    }
  }
  function c(u) {
    (($('car-panel').hidden = !u),
      ($('weather-panel').hidden = u),
      $('car-tab').setAttribute('aria-pressed', String(u)),
      $('weather-tab').setAttribute('aria-pressed', String(!u)));
  }
  return (
    ($('car-tab').onclick = () => c(true)),
    ($('weather-tab').onclick = () => c(false)),
    ($('save-trip').onclick = () => i(t)),
    {
      open(u, l, h) {
        ((t = {
          ...u,
        }),
          ($('save-trip').textContent = h ? '적용하고 계속 주행' : '선택 완료'),
          c(l),
          f(),
          $(l ? 'car-tab' : 'weather-tab').focus({
            preventScroll: true,
          }));
      },
      close() {
        e?.stop();
      },
    }
  );
}
