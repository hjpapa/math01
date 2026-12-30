import '@fontsource/barlow-condensed/latin-900.css';
import '@fontsource/barlow/latin-600.css';
import '@fontsource/barlow/latin-800.css';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import './styles/main.css';
import { Mixer } from './audio/mixer.js';
import { CARS, Drive } from './game/drive.js';
import { COURSES, COURSE_NAMES, mapLinks, selectRoute, stopIndex, stops } from './game/route.js';
import { parseDensity } from './game/traffic.js';
import { DEFAULT_TRIP, TIMES, WEATHERS, parseTrip } from './game/trip.js';
import { createStage } from './scene/stage.js';
import { createControls } from './ui/controls.js';
import { createGarage } from './ui/garage.js';
import { updateHud } from './ui/hud.js';
import { createPicker } from './ui/picker.js';

const $ = (i) => document.getElementById(i);

const panel = $('panel');

const volumeInput = $('volume');

const trafficInput = $('traffic');

const densityButtons = document.querySelectorAll('[data-density]');

const qualityInput = $('quality');

const startButton = $('start');

const mixer = new Mixer();

let mode = 'menu';

let trip = {
  ...DEFAULT_TRIP,
};

try {
  trip = parseTrip(JSON.parse(localStorage.getItem('chungju.trip') ?? 'null'));
} catch {}

selectRoute(trip.course, !trip.classic);

let hoodView = false;

let sightView = false;

const {
  input: input,
  release: releaseInput,
  lookAngle: lookAngle,
} = createControls($('touch'), $('scene'), () => mode === 'driving' || busy);

const openPicker = createPicker((i, e, t) =>
  applyTrip(
    {
      ...trip,
      course: i,
      departure: e,
      classic: t,
    },
    true,
  ),
);

const garage = createGarage((i) => applyTrip(i, false));

function refreshCover() {
  const [i, e] = COURSES[trip.course].locations[trip.departure],
    t = (r) => Math.floor(r) + '°' + String(Math.floor(r * 60) % 60).padStart(2, '0') + '′';
  (($('coordinates').textContent = trip.classic ? '6 KM   ·   THEME LOOP' : t(e) + ' N   ' + t(i) + ' E'),
    ($('identity').textContent = COURSE_NAMES[trip.course][2].toUpperCase()));
  const n = {
    morning: '아침',
    day: '한낮',
    sunset: '선셋',
    night: '나이트',
  };
  (($('trip-title').textContent = COURSE_NAMES[trip.course][0] + ' ' + n[trip.time] + ' 드라이브'),
    ($('departure').textContent = stops[trip.departure].name),
    ($('vehicle-name').textContent = CARS[trip.model].name),
    ($('climate-name').textContent = TIMES[trip.time] + ' · ' + WEATHERS[trip.weather]));
}

refreshCover();

function applyTrip(i, e) {
  if (!busy) {
    try {
      stage?.configure(i);
    } catch (t) {
      (console.error(t), ($('picker-error').hidden = false));
      return;
    }
    (garage.close(),
      selectRoute(i.course, !i.classic),
      (trip = {
        ...i,
      }));
    try {
      localStorage.setItem('chungju.trip', JSON.stringify(trip));
    } catch {}
    if ((refreshCover(), (drive.model = trip.model), mode === 'menu' || e)) {
      const t = drive.odometer;
      ((drive = new Drive(trip.model, parseDensity(trafficInput.value))),
        (drive.odometer = t),
        recoverCar(),
        drive.moveTo(stops[trip.departure].start));
    } else drive.speed = Math.min(drive.speed, CARS[trip.model].top / 3.6);
    mode === 'menu'
      ? (panel.close(),
        renderCover(),
        startButton.focus({
          preventScroll: true,
        }))
      : (updateHud(drive), resumeDrive());
  }
}

let stage;

let drive = new Drive(trip.model, parseDensity(trafficInput.value));

let driveFrame = 0;

let lastTime = 0;

let introTime = 0;

let accumulator = 0;

let muted = false;

let busy = false;

let tourStart = 0;

let tourFrame = 0;

let tourTimer = 0;

let introSwing = 1;

const wideScreen = matchMedia('(min-aspect-ratio:6/5) and (prefers-reduced-motion:no-preference)');

let coverFrame = 0;

function renderCover() {
  if ((cancelAnimationFrame(coverFrame), mode !== 'menu' || busy)) return;
  if (!(
    trip.classic ||
    trip.model !== DEFAULT_TRIP.model ||
    trip.paint !== DEFAULT_TRIP.paint ||
    trip.course !== DEFAULT_TRIP.course ||
    trip.departure !== DEFAULT_TRIP.departure ||
    trip.weather !== DEFAULT_TRIP.weather ||
    trip.time !== DEFAULT_TRIP.time
  )) {
    $('cover').classList.remove('personal');
    return;
  }
  coverFrame = requestAnimationFrame(() => {
    if (!(mode !== 'menu' || busy || $('cover').classList.contains('tour')))
      try {
        ((stage ??= createStage($('scene'), trip)),
          stage.resize(qualityInput.value === 'high'),
          (drive = new Drive(trip.model, parseDensity(trafficInput.value))),
          drive.moveTo(stops[trip.departure].start),
          stage.draw(drive, 0, 0, 1),
          $('cover').classList.add('personal'));
      } catch {
        $('cover').classList.remove('personal');
      }
  });
}

renderCover();

function scheduleTour() {
  (clearTimeout(tourTimer),
    (tourTimer = window.setTimeout(() => {
      if (!(mode !== 'menu' || busy || document.hidden)) {
        if (
          panel.open ||
          !wideScreen.matches ||
          !document.hasFocus() ||
          matchMedia('(pointer:coarse)').matches
        ) {
          scheduleTour();
          return;
        }
        try {
          ((stage ??= createStage($('scene'), trip)),
            stage.resize(qualityInput.value === 'high'),
            (drive = new Drive(trip.model, parseDensity(trafficInput.value))),
            drive.moveTo(stops[trip.departure].start),
            (tourStart = performance.now()),
            (tourFrame = requestAnimationFrame(tourTick)));
        } catch {}
      }
    }, 3e4)));
}

function tourTick(i) {
  const e = (i - tourStart) / 1e3;
  if (!(mode !== 'menu' || busy)) {
    if (e > 14 || !wideScreen.matches || document.hidden) {
      ($('cover').classList.remove('tour'), (introSwing = 1), renderCover(), scheduleTour());
      return;
    }
    ((introSwing = 0.78 + 0.32 * Math.cos(e * 0.36)),
      drive.traffic.advance(drive.distance, drive.offset, trip.course, 1 / 30),
      stage.draw(drive, 1 / 30, 0, introSwing),
      $('cover').classList.toggle('tour', e < 12),
      (tourFrame = requestAnimationFrame(tourTick)));
  }
}

scheduleTour();

document.addEventListener('visibilitychange', () => {
  !document.hidden && mode === 'menu' && !busy && !$('cover').classList.contains('tour') && scheduleTour();
});

function setIcon(i, e, t) {
  const n = $(i);
  (n.querySelector('use').setAttribute('href', '#' + e), n.setAttribute('aria-label', t), (n.title = t));
}

function applySettings() {
  drive.traffic.setDensity(parseDensity(trafficInput.value));
  for (const e of densityButtons)
    e.setAttribute('aria-pressed', String(e.dataset.density === trafficInput.value));
  const i = muted || volumeInput.valueAsNumber === 0;
  (mixer.volume(i ? 0 : volumeInput.valueAsNumber / 100),
    ($('level').textContent = volumeInput.value + '%'),
    setIcon('sound', i ? 'quiet' : 'speaker', i ? '소리 켜기' : '음소거'));
  try {
    localStorage.setItem(
      'chungju.settings',
      JSON.stringify({
        muted: muted,
        volume: volumeInput.valueAsNumber,
        quality: qualityInput.value,
        traffic: trafficInput.value,
      }),
    );
  } catch {}
}

volumeInput.value = '55';

matchMedia('(pointer:coarse)').matches && (qualityInput.value = 'low');

try {
  const i = JSON.parse(localStorage.getItem('chungju.settings') ?? '{}');
  (Number.isFinite(i?.volume) && (volumeInput.valueAsNumber = i.volume),
    (i?.quality === 'low' || i?.quality === 'high') && (qualityInput.value = i.quality),
    (trafficInput.value = parseDensity(i?.traffic)),
    (muted = i?.muted === true));
} catch {}

applySettings();

volumeInput.oninput = () => {
  ((muted = false), applySettings());
};

for (const i of densityButtons)
  i.onclick = () => {
    ((trafficInput.value = parseDensity(i.dataset.density)), applySettings(), resize());
  };

trafficInput.onchange = qualityInput.onchange = () => {
  (applySettings(), resize());
};

$('sound').onclick = () => {
  ((muted = !muted),
    volumeInput.valueAsNumber === 0 && ((volumeInput.value = '55'), (muted = false)),
    applySettings());
};

const fullscreenButton = $('fullscreen');

fullscreenButton.hidden = !document.fullscreenEnabled;

fullscreenButton.onclick = async () => {
  try {
    document.fullscreenElement
      ? await document.exitFullscreen()
      : await document.documentElement.requestFullscreen();
  } catch {
    fullscreenButton.hidden = true;
  }
};

document.addEventListener('fullscreenchange', () => {
  const i = !!document.fullscreenElement;
  setIcon('fullscreen', i ? 'small' : 'full', i ? '전체 화면 종료' : '전체 화면');
});

function resize() {
  if (mode === 'menu' && !busy) {
    renderCover();
    return;
  }
  (stage?.resize(qualityInput.value === 'high'),
    mode === 'paused' && stage?.draw(drive, 0, 1, introSwing, hoodView, 0, sightView));
}

window.addEventListener('resize', resize);

window.addEventListener('orientationchange', releaseInput);

function recoverCar() {
  ((sightView = false), drive.reset(), releaseInput(), (lastTime = accumulator = 0), (introTime = 2));
}

function toggleSight() {
  mode !== 'driving' || $('sight').hidden || ((sightView = !sightView), (introTime = 2));
}

$('sight').onclick = toggleSight;

function toggleView() {
  ((sightView = false), (hoodView = !hoodView));
  const i = hoodView ? '추적 시점으로 전환' : '보닛 시점으로 전환';
  (($('view').title = i + ' (C)'),
    $('view').setAttribute('aria-label', i),
    $('view').setAttribute('aria-pressed', String(hoodView)),
    (introTime = 2));
}

$('view').onclick = toggleView;

$('reset').onclick = () => {
  (recoverCar(), resumeDrive());
};

function driveTick(i) {
  if (mode !== 'driving') return;
  const e = lastTime === 0 ? 0 : Math.min(Math.max((i - lastTime) / 1e3, 0), 0.18);
  ((lastTime = i), (introTime += e), (accumulator += e));
  const t = 1 / 120;
  for (; accumulator >= t;) (drive.step(input, t), (accumulator -= t));
  ((input.up || input.down || lookAngle() !== 0) && (sightView = false),
    stage.draw(drive, e, introTime / 1.65, introSwing, hoodView, lookAngle(), sightView),
    mixer.update(drive, input.up || (drive.speed < 0 && input.down), trip.weather),
    updateHud(drive, sightView),
    (driveFrame = requestAnimationFrame(driveTick)));
}

function resumeDrive() {
  (panel.close(),
    (mode = 'driving'),
    ($('pause-game').hidden = $('view').hidden = false),
    ($('hud').hidden = false),
    (lastTime = 0),
    mixer.start(),
    (driveFrame = requestAnimationFrame(driveTick)));
}

function startDrive() {
  mode !== 'menu' ||
    panel.open ||
    busy ||
    (clearTimeout(tourTimer),
    cancelAnimationFrame(tourFrame),
    (busy = true),
    (sightView = false),
    mixer.prepare(),
    (startButton.disabled = true),
    (startButton.querySelector('span').textContent = '코스 준비 중…'),
    ($('error').hidden = true),
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        try {
          ((stage ??= createStage($('scene'), trip)),
            resize(),
            (introTime = matchMedia('(prefers-reduced-motion: reduce)').matches ? 2 : 0),
            (accumulator = 0),
            (drive = new Drive(trip.model, parseDensity(trafficInput.value))),
            drive.moveTo(stops[trip.departure].start),
            stage.draw(drive, 0, introTime, introSwing, hoodView),
            updateHud(drive),
            $('cover').classList.add('leaving'),
            ($('cover').inert = true),
            resumeDrive(),
            document.hidden && pauseDrive());
        } catch (i) {
          (console.error(i),
            ($('error').textContent =
              '3D 화면을 열 수 없습니다. 브라우저의 WebGL 2 및 그래픽 가속 설정을 확인해 주세요.'),
            ($('error').hidden = false));
        } finally {
          ((busy = false),
            (startButton.disabled = false),
            (startButton.querySelector('span').textContent = '드라이브 시작'));
        }
      }),
    ));
}

startButton.onclick = startDrive;

function openPanel(i, e = true) {
  (($('picker-error').hidden = true),
    mode === 'menu' &&
      $('cover').classList.contains('tour') &&
      (cancelAnimationFrame(tourFrame), $('cover').classList.remove('tour'), scheduleTour()),
    garage.close(),
    panel.classList.toggle('showroom', i === 'garage'));
  for (const t of ['options', 'paused', 'departure-options', 'garage']) $(t).hidden = t !== i;
  if (
    (panel.classList.toggle('select-stop', i === 'departure-options'),
    ($('panel-title').textContent =
      i === 'garage'
        ? '드라이브 맞춤'
        : i === 'options'
          ? '환경 설정'
          : i === 'paused'
            ? '일시정지'
            : mode === 'menu'
              ? '출발지 선택'
              : '구간 이동'),
    panel.open || panel.showModal(),
    i === 'options')
  ) {
    if ((($('reference-maps').hidden = !!trip.classic), !trip.classic)) {
      const t = mode === 'menu' ? trip.departure : stopIndex(drive.distance),
        { lat: n, lon: r, naver: a, google: o } = mapLinks(trip.course, t);
      (($('reference-name').textContent = stops[t].name),
        ($('reference-coordinates').textContent = n.toFixed(5) + '° N  ·  ' + r.toFixed(5) + '° E'),
        $('naver-map').setAttribute('href', a),
        $('google-map').setAttribute('href', o));
    }
    volumeInput.focus();
  } else
    i === 'paused'
      ? $('resume').focus()
      : i === 'garage'
        ? garage.open(trip, e, mode === 'paused')
        : openPicker(
            trip.course,
            mode === 'menu' ? trip.departure : stopIndex(drive.distance),
            !!trip.classic,
          );
  panel.scrollTop = 0;
}

$('vehicles').onclick = $('edit-trip').onclick = () => {
  busy || openPanel('garage');
};

$('climate').onclick = () => {
  busy || openPanel('garage', false);
};

$('choose').onclick = $('jump').onclick = () => {
  busy || openPanel('departure-options');
};

function pauseDrive() {
  mode === 'driving' &&
    ((sightView = false),
    (mode = 'paused'),
    cancelAnimationFrame(driveFrame),
    mixer.pause(),
    releaseInput(),
    openPanel('paused'));
}

function closePanel() {
  (garage.close(),
    mode === 'menu' ? panel.close() : $('paused').hidden ? openPanel('paused') : resumeDrive());
}

panel.oncancel = (i) => {
  (i.preventDefault(), closePanel());
};

$('pause-game').onclick = pauseDrive;

$('settings').onclick = $('pause-options').onclick = () => {
  busy || openPanel('options');
};

$('apply').onclick = $('exit').onclick = closePanel;

$('resume').onclick = resumeDrive;

$('home').onclick = () => {
  ((mode = 'menu'),
    (sightView = false),
    panel.close(),
    ($('hud').hidden = $('view').hidden = $('pause-game').hidden = true),
    ($('cover').inert = false),
    $('cover').classList.remove('leaving', 'tour'),
    (introSwing = 1),
    renderCover(),
    scheduleTour(),
    startButton.focus({
      preventScroll: true,
    }));
};

window.addEventListener('keydown', (i) => {
  panel.open ||
    i.ctrlKey ||
    i.metaKey ||
    i.altKey ||
    (mode === 'menu' &&
      i.key === 'Enter' &&
      !(i.target instanceof HTMLButtonElement) &&
      (i.preventDefault(), i.repeat || startDrive()),
    !(mode !== 'driving' || i.repeat) &&
      (i.key === 'Escape'
        ? (i.preventDefault(), sightView ? toggleSight() : pauseDrive())
        : i.code === 'KeyF'
          ? toggleSight()
          : i.code === 'KeyR'
            ? recoverCar()
            : i.code === 'KeyC' && toggleView()));
});

window.addEventListener('blur', () => {
  (releaseInput(), pauseDrive());
});

document.addEventListener('visibilitychange', () => {
  document.hidden && pauseDrive();
});
