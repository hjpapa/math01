import '@fontsource/barlow-condensed/latin-900.css';
import '@fontsource/barlow/latin-600.css';
import '@fontsource/barlow/latin-800.css';
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import './styles/main.css';
import './styles/missions.css';
import './styles/nearby.css';
import { Mixer } from './audio/mixer';
import type { ClassicStage } from './classic/index';
import type { Tier } from './engine/quality';
import { Director, orbitShot } from './game/director';
import { CARS, Drive } from './game/drive';
import { locate, startLinks } from './game/geography';
import { MissionRun, missionById, type Mission } from './game/missions';
import { PLACES, placeAt, placeById, placesOf, type Place } from './game/places';
import { COURSES, COURSE_NAMES, LOOP_STOPS, courseStops, mapLinks, mapRoute, roadFrame, stopIndex, stops, wrap } from './game/route';
import { parseDensity } from './game/traffic';
import { SEASONS, TIMES, WEATHERS, parseTrip, sharedStart, shareTrip, type Trip } from './game/trip';
import { createCertificate } from './ui/certificate';
import { createControls } from './ui/controls';
import { $, nextFrame, recall, remember, wait } from './ui/dom';
import { createGarage } from './ui/garage';
import { Stamps, createGuide } from './ui/guide';
import { updateHud } from './ui/hud';
import { createMissionBook, missionPrint, showTask } from './ui/missions';
import { openNearby } from './ui/nearby';
import { Peaks } from './ui/peaks';
import { createPhoto } from './ui/photo';
import { createPicker } from './ui/picker';
import { WorldStage, guessTier, software, type View, type ViewMode } from './world/stage';

type Mode = 'menu' | 'driving' | 'paused' | 'photo';
type Page = 'options' | 'paused' | 'departure-options' | 'garage' | 'guide' | 'mission-book' | 'district-guide';

const panel = $<HTMLDialogElement>('panel'),
  startButton = $<HTMLButtonElement>('start'),
  volumeInput = $<HTMLInputElement>('volume'),
  trafficInput = $<HTMLSelectElement>('traffic'),
  qualityInput = $<HTMLSelectElement>('quality'),
  musicInput = $<HTMLInputElement>('music'),
  voiceInput = $<HTMLInputElement>('voice'),
  densityButtons = document.querySelectorAll<HTMLElement>('[data-density]'),
  calm = matchMedia('(prefers-reduced-motion: reduce)').matches,
  touch = matchMedia('(pointer: coarse)').matches,
  mixer = new Mixer(),
  stamps = new Stamps();

// ---------------------------------------------------------------- what was chosen

/** A shared link wins over the last visit. */
function firstTrip(): { trip: Trip; place?: Place; at?: number } {
  const q = new URLSearchParams(location.search),
    saved = (recall<Record<string, unknown>>('chungju.trip') ?? {}) as Record<string, unknown>,
    place = placeById(q.get('place') ?? ''),
    linked: Record<string, unknown> = {};
  for (const key of ['course', 'season', 'time', 'weather', 'model']) if (q.has(key)) linked[key] = q.get(key);
  if (q.has('stop')) linked.departure = Number(q.get('stop'));
  if (q.has('paint')) linked.paint = Number(q.get('paint'));
  if (place) linked.course = place.course;
  if (Object.keys(linked).length) linked.classic = false;
  const trip = parseTrip({ ...saved, ...linked }), start = sharedStart(q, trip);
  if (start) trip.departure = start.departure;
  return { trip, place, at: start?.at };
}

let { trip, place: destination, at: pin } = firstTrip(),
  run: MissionRun | undefined,
  missionPhoto: string | undefined,
  mode: Mode = 'menu',
  viewMode: ViewMode = 'chase',
  stage: WorldStage | ClassicStage | undefined,
  drive: Drive | undefined,
  director: Director | undefined,
  peaks: Peaks | undefined,
  /** Loading, or changing from one screen to the next. */
  busy = false,
  muted = false,
  frame = 0,
  last = 0,
  spare = 0,
  intro = 1,
  tour = false,
  visit: { place: Place; t: number } | undefined,
  shown: Place | undefined,
  shownFor = 0,
  toured = new Set<string>(),
  /** Seconds since the tour last lingered over a sight. */
  between = 0,
  autoTier: Tier = recall<Tier>('chungju.tier') ?? guessTier();

const tier = (): Tier => (qualityInput.value === 'auto' ? autoTier : (qualityInput.value as Tier)),
  startsOf = (t: Trip) => (t.classic ? LOOP_STOPS[t.course] : courseStops(t.course)),
  startAt = () =>
    run?.mission.start ?? pin ??
    (destination && destination.course === trip.course && !trip.classic ? wrapTo(destination.from - 120) : startsOf(trip)[trip.departure].start),
  wrapTo = (at: number) => {
    const { length } = COURSES[trip.course];
    return ((at % length) + length) % length;
  },
  isWorld = (s: typeof stage): s is WorldStage => s instanceof WorldStage;

const controls = createControls($('touch'), $('scene'), () => mode === 'driving' && !visit),
  openPicker = createPicker((course, departure, classic) => {
    destination = undefined;
    applyTrip({ ...trip, course, departure, classic: classic || undefined }, true);
  }),
  garage = createGarage((next) => applyTrip(next, false)),
  guide = createGuide(stamps, (place) => {
    destination = place;
    const [season, time] = place.best.split(' · '),
      find = <T extends string>(names: Record<T, string>, name: string) => (Object.keys(names) as T[]).find((k) => names[k] === name);
    applyTrip(
      {
        ...trip,
        course: place.course,
        classic: undefined,
        weather: 'clear',
        season: find(SEASONS, season) ?? trip.season,
        time: find(TIMES, time) ?? trip.time,
      },
      true,
    );
  }),
  book = createMissionBook(startMission),
  photo = createPhoto($('scene'), closePhoto, (picture) => {
    mixer.shutter();
    if (!run || !drive || trip.classic) return;
    const place = placeAt(trip.course, wrap(drive.distance));
    if (!place || !run.record('photo', place.id, drive.distance)) return;
    $('mission-camera').hidden = true;
    try {
      missionPhoto = missionPrint(picture);
    } catch {
      missionPhoto = undefined;
    }
    progressMission();
  });

function refreshCover() {
  const start = pin === undefined ? undefined : startLinks(trip.course, pin);
  const [lon, lat] = start ? [start.lon, start.lat] : COURSES[trip.course].locations[trip.departure],
    degrees = (v: number) => Math.floor(v) + '°' + String(Math.floor(v * 60) % 60).padStart(2, '0') + '′';
  $('coordinates').textContent = trip.classic ? '6 KM   ·   THEME LOOP' : `${degrees(lat)} N   ${degrees(lon)} E`;
  $('identity').textContent = COURSE_NAMES[trip.course][2].toUpperCase();
  const season = trip.classic ? '' : SEASONS[trip.season] + ' ';
  $('trip-title').textContent = `${COURSE_NAMES[trip.course][0]} ${season}${{ morning: '아침', day: '한낮', sunset: '노을', night: '밤' }[trip.time]} 드라이브`;
  const section = startsOf(trip)[trip.departure];
  $('departure').textContent = destination && !trip.classic ? destination.name : section.name + (pin === undefined || pin === section.start ? '' : ' +' + (pin - section.start) + 'm');
  $('vehicle-name').textContent = CARS[trip.model].name;
  $('climate-name').textContent = `${season}${TIMES[trip.time]} · ${WEATHERS[trip.weather]}`;
  $('stamp-count').textContent = `${stamps.count} / ${PLACES.length}`;
}

// ---------------------------------------------------------------- settings

function applySettings() {
  drive?.traffic.setDensity(parseDensity(trafficInput.value));
  for (const b of densityButtons) b.setAttribute('aria-pressed', String(b.dataset.density === trafficInput.value));
  const silent = muted || (volumeInput.valueAsNumber === 0 && musicInput.valueAsNumber === 0);
  mixer.volume(muted ? 0 : volumeInput.valueAsNumber / 100);
  mixer.music(muted ? 0 : musicInput.valueAsNumber / 100);
  $('level').textContent = volumeInput.value + '%';
  $('music-level').textContent = musicInput.valueAsNumber ? musicInput.value + '%' : '끔';
  setIcon('sound', silent ? 'quiet' : 'speaker', silent ? '소리 켜기' : '음소거');
  remember('chungju.settings', {
    v: 2, muted, volume: volumeInput.valueAsNumber, quality: qualityInput.value, traffic: trafficInput.value, music: musicInput.valueAsNumber, voice: voiceInput.checked,
  });
}

function setIcon(id: string, icon: string, label: string) {
  const b = $(id);
  b.querySelector('use')!.setAttribute('href', '#' + icon);
  b.setAttribute('aria-label', label);
  b.title = label;
}

{
  const s = recall<Record<string, unknown>>('chungju.settings') ?? {};
  volumeInput.value = '55';
  if (Number.isFinite(s.volume)) volumeInput.valueAsNumber = s.volume as number;
  if (s.v === 2 && ['auto', 'ultra', 'high', 'medium', 'low'].includes(s.quality as string)) qualityInput.value = s.quality as string;
  trafficInput.value = parseDensity(s.traffic);
  // Earlier versions only knew music on or off.
  musicInput.value = String(Number.isFinite(s.music) ? s.music : s.music === false ? 0 : 60);
  voiceInput.checked = s.voice === true;
  muted = s.muted === true;
}
volumeInput.oninput = musicInput.oninput = () => {
  muted = false;
  applySettings();
};
for (const b of densityButtons)
  b.onclick = () => {
    trafficInput.value = parseDensity(b.dataset.density);
    applySettings();
  };
trafficInput.onchange = voiceInput.onchange = applySettings;
qualityInput.onchange = applySettings;
$('sound').onclick = () => {
  muted = !muted;
  if (volumeInput.valueAsNumber === 0 && musicInput.valueAsNumber === 0) {
    volumeInput.value = '55';
    musicInput.value = '60';
    muted = false;
  }
  applySettings();
};

const fullscreenButton = $('fullscreen');
fullscreenButton.hidden = !document.fullscreenEnabled;
fullscreenButton.onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    fullscreenButton.hidden = true;
  }
};
document.addEventListener('fullscreenchange', () => {
  const on = !!document.fullscreenElement;
  setIcon('fullscreen', on ? 'small' : 'full', on ? '전체 화면 종료' : '전체 화면');
});

// ---------------------------------------------------------------- preparing the landscape

let chain: Promise<unknown> = Promise.resolve(),
  /** Whoever is watching the progress of the running job. */
  report = (_share: number) => {};

/** Build the stage for a trip; calls queue up so that the last one wins. */
function prepare(next: Trip, at: number) {
  const job = chain.then(async () => {
    if (next.classic) {
      if (!stage || isWorld(stage)) {
        const { ClassicStage } = await import('./classic/index');
        stage?.dispose();
        stage = new ClassicStage($('scene'));
      }
    } else if (!isWorld(stage)) {
      stage?.dispose();
      stage = new WorldStage($('scene'), recoverGraphics);
    }
    if (isWorld(stage) && stage.struggling && qualityInput.value === 'auto') {
      autoTier = ({ ultra: 'high', high: 'medium', medium: 'low', low: 'low' } as const)[autoTier];
      remember('chungju.tier', autoTier);
    }
    await stage!.configure(next, tier(), at, (share) => report(share));
    if (!isWorld(stage)) director = peaks = undefined;
    else if (!director || director.ground !== stage.world!.ground) {
      director = new Director(stage.world!.ground);
      peaks = new Peaks(stage.world!.ground);
    }
  });
  chain = job.catch(() => {});
  return job;
}

const STEPS: [number, string][] = [
  [0.45, '실측 지형과 건물을 내려받는 중'],
  [0.6, '하늘과 햇빛을 계산하는 중'],
  [0.8, '숲과 거리를 심는 중'],
  [1, '도로를 까는 중'],
];

async function withLoading(next: Trip, at: number) {
  const box = $('loading'),
    places = PLACES.filter((p) => p.course === next.course),
    tip = places[Math.floor(Math.random() * places.length)],
    show = (share: number) => {
      $('loading-bar').style.width = Math.round(share * 100) + '%';
      $('loading-step').textContent = STEPS.find(([s]) => share <= s)?.[1] ?? '';
    };
  $('loading-title').textContent = COURSE_NAMES[next.course][0] + (next.classic ? ' 테마 순환' : ` ${SEASONS[next.season]} ${TIMES[next.time]}`);
  $('loading-tip').textContent = next.classic ? COURSE_NAMES[next.course][1] : `${tip.name} — ${tip.lead}`;
  show(0.02);
  box.hidden = false;
  await nextFrame();
  await nextFrame();
  report = show;
  try {
    await prepare(next, at);
  } finally {
    report = () => {};
    box.hidden = true;
  }
}

function fail(error: unknown) {
  console.error(error);
  const text = navigator.onLine
    ? '3D 화면을 열 수 없습니다. 브라우저의 WebGL 2 및 그래픽 가속 설정을 확인하거나, 환경 설정에서 그래픽 품질을 낮춰 주세요.'
    : '인터넷 연결이 끊어져 코스를 불러오지 못했습니다. 연결한 뒤 다시 시도해 주세요.';
  $('error').textContent = $('picker-error').textContent = text;
  $('error').hidden = $('picker-error').hidden = false;
}

function newDrive() {
  const odometer = drive?.odometer ?? 0;
  drive = new Drive(trip.model, parseDensity(trafficInput.value));
  drive.odometer = odometer;
  drive.moveTo(startAt());
  return drive;
}

/** The browser took the graphics card away (sleep, memory pressure): build the scene again. */
async function recoverGraphics() {
  if (busy) return;
  const was = mode,
    at = drive?.distance ?? startAt();
  cancelAnimationFrame(frame);
  if (was === 'photo') closePhoto();
  if (mode === 'driving') pause();
  stage?.dispose();
  stage = undefined;
  if (was === 'menu') return;
  busy = true;
  panel.close();
  try {
    await withLoading(trip, at);
    stage!.settle(roadFrame(at).position);
    toast('그래픽 장치가 초기화되어 풍경을 다시 불러왔습니다.');
  } catch (error) {
    fail(error);
  } finally {
    busy = false;
    openPanel('paused');
  }
}

/** Take over new choices; `move` also starts again from the chosen stop. */
async function applyTrip(next: Trip, move: boolean, mission?: MissionRun) {
  if (busy) return;
  if (!move && next.course !== trip.course) move = true;
  const old = trip,
    previousPin = pin,
    previousRun = run,
    previousPrint = missionPhoto,
    at = mode === 'menu' || move || !drive ? undefined : drive.distance,
    speed = drive?.speed ?? 0;
  if (move) {
    pin = undefined;
    run = mission;
    missionPhoto = undefined;
  }
  trip = { ...next };
  garage.close();
  panel.close();
  remember('chungju.trip', trip);
  refreshCover();
  if (mode === 'menu') {
    startButton.focus({ preventScroll: true });
    liveFrom = 0;
    if (stage) attract();
    return;
  }
  busy = true;
  endTour();
  try {
    const target = at ?? startAt();
    if (stage!.needsBuild(trip, tier())) await withLoading(trip, target);
    else await prepare(trip, target);
    if (at === undefined || !drive || !!old.classic !== !!trip.classic) newDrive();
    else {
      // The same road under a new sky, perhaps in another car.
      const before = drive;
      drive = new Drive(trip.model, before.traffic.density);
      Object.assign(drive, { distance: at, odometer: before.odometer, offset: before.offset, speed: Math.min(speed, CARS[trip.model].top / 3.6) });
    }
    stage!.settle(roadFrame(drive!.distance).position);
    busy = false;
    resume();
  } catch (error) {
    fail(error);
    trip = old;
    pin = previousPin;
    run = previousRun;
    missionPhoto = previousPrint;
    remember('chungju.trip', trip);
    refreshCover();
    openPanel('paused');
  } finally {
    busy = false;
  }
}

// ---------------------------------------------------------------- opening screen

const able = !touch && !calm && !(navigator as { connection?: { saveData?: boolean } }).connection?.saveData && !software(),
  livelyCover = () => able && !trip.classic;

let liveFrom = 9000;

/** Let the landscape play behind the menu, filmed like a travel programme. */
async function attract() {
  cancelAnimationFrame(frame);
  $('cover').classList.toggle('live', livelyCover() && $('cover').classList.contains('live'));
  if (mode !== 'menu' || busy || !livelyCover()) return;
  const wish = trip;
  try {
    await prepare(wish, startAt());
  } catch (error) {
    console.warn(error);
    return;
  }
  if (mode !== 'menu' || busy || wish !== trip) return;
  newDrive();
  drive!.odometer = 0;
  drive!.auto = true;
  drive!.speed = 12;
  director?.reset();
  last = 0;
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(attractTick);
}

function attractTick(now: number) {
  if (mode !== 'menu' || busy || !stage || !drive) return;
  frame = requestAnimationFrame(attractTick);
  if (panel.open || document.hidden) {
    last = 0;
    return;
  }
  const dt = last ? Math.min((now - last) / 1000, 0.08) : 0;
  last = now;
  for (let t = dt; t > 0; t -= 1 / 60) drive.step(controls.input, Math.min(t, 1 / 60));
  const shot = director?.next(drive, dt);
  if (director?.fresh) blink();
  stage.draw(drive, dt, { mode: 'chase', look: 0, intro: shot ? 1 : 0.2, shot, aside: true });
  // The key art gets a few seconds of its own before the live picture takes over.
  if (now > liveFrom) $('cover').classList.add('live');
}

function blink() {
  const b = $('blink');
  b.classList.remove('go');
  void b.offsetWidth;
  b.classList.add('go');
}

async function startDrive() {
  if (mode !== 'menu' || panel.open || busy) return;
  busy = true;
  mixer.prepare();
  startButton.disabled = true;
  $('error').hidden = true;
  cancelAnimationFrame(frame);
  try {
    if (!stage || stage.busy || stage.needsBuild(trip, tier())) await withLoading(trip, startAt());
    else await prepare(trip, startAt());
    newDrive();
    drive!.odometer = 0;
    stage!.settle(roadFrame(drive!.distance).position);
    intro = calm ? 1 : 0;
    $('cover').classList.add('leaving');
    $('cover').inert = true;
    busy = false;
    resume();
    if (document.hidden) pause();
  } catch (error) {
    run = undefined;
    fail(error);
  } finally {
    busy = false;
    startButton.disabled = false;
  }
}

function goHome() {
  mode = 'menu';
  run = undefined;
  missionPhoto = undefined;
  $('toast').hidden = true;
  document.body.classList.remove('driving');
  endTour();
  panel.close();
  for (const id of ['hud', 'view', 'pause-game', 'tour-toggle', 'photo-open']) $(id).hidden = true;
  $('cover').inert = false;
  $('cover').classList.remove('leaving');
  refreshCover();
  attract();
  startButton.focus({ preventScroll: true });
}

// ---------------------------------------------------------------- scenic missions

function startMission(m: Mission) {
  if (busy) return;
  destination = undefined;
  pin = undefined;
  const next = { ...trip, classic: undefined, course: m.course, departure: 0 };
  if (mode !== 'menu') return applyTrip(next, true, new MissionRun(m));
  panel.close();
  run = new MissionRun(m);
  missionPhoto = undefined;
  trip = next;
  remember('chungju.trip', trip);
  refreshCover();
  startDrive();
}

function missionDisplay() {
  $('tour-toggle').hidden = !!trip.classic || !!run;
  $('hint-tour').hidden = !!trip.classic || !!run;
  $('hint-visit').hidden = !run;
  $('hint-photo').hidden = !!trip.classic;
  $('mission-now').hidden = !run;
  $('hud').classList.toggle('mission-active', !!run);
  if (run && drive) showTask(run, drive.distance, drive.speed, touch);
}

function progressMission() {
  if (!run) return;
  mixer.chime();
  if (run.complete) {
    book.complete(run.mission, missionPhoto);
    toast(run.mission.title + ' 완주! 자유 주행으로 이어갑니다.');
    run = undefined;
    missionPhoto = undefined;
  }
  missionDisplay();
}

function retryTask() {
  if (!run || !drive || !stage || busy || visit) return;
  const at = run.retry();
  if (at === undefined) return;
  drive.moveTo(at);
  stage.settle(roadFrame(at).position);
  stage.cut();
  intro = 1;
  controls.release();
  last = spare = 0;
  if (mode === 'paused') resume();
  blink();
}

function act() {
  if (mode !== 'driving' || !run || !drive || busy) return;
  if (run.missed(drive.distance)) return retryTask();
  if (!run.inside(drive.distance)) return;
  if (run.task?.action === 'view') startVisit();
  else if (run.task?.action === 'photo') openPhoto();
}

// ---------------------------------------------------------------- driving

function resume() {
  if (!stage || !drive) return;
  panel.close();
  mode = 'driving';
  document.body.classList.add('driving');
  $('hud').hidden = $('view').hidden = $('pause-game').hidden = false;
  $('photo-open').hidden = !!trip.classic;
  missionDisplay();
  // A slow first WebGL frame must never leave the previous course in the instruments.
  const place = trip.classic || visit || tour ? undefined : placeAt(trip.course, wrap(drive.distance));
  updateHud(drive, place, stamps.found, 0, true, run?.task);
  last = spare = 0;
  mixer.start();
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(tick);
}

function pause() {
  if (mode !== 'driving') return;
  mode = 'paused';
  endVisit();
  $('peaks').hidden = true;
  cancelAnimationFrame(frame);
  mixer.pause();
  window.speechSynthesis?.cancel();
  controls.release();
  openPanel('paused');
}

function speak(place: Place) {
  if (!voiceInput.checked || muted || typeof speechSynthesis === 'undefined') return;
  const say = new SpeechSynthesisUtterance(`${place.name}. ${place.story}`);
  say.lang = 'ko-KR';
  say.rate = 0.98;
  say.voice = speechSynthesis.getVoices().find((v) => v.lang.startsWith('ko')) ?? null;
  say.onstart = () => mixer.speech(true);
  say.onend = say.onerror = () => mixer.speech(false);
  speechSynthesis.cancel();
  speechSynthesis.speak(say);
}

/** Card, stamp and story when a sight comes into view. */
function meet(place: Place | undefined, dt: number) {
  const card = $('place-card');
  if (place === shown) {
    shownFor += dt;
    if (shownFor > (tour ? 30 : 13)) card.classList.add('small');
    return;
  }
  shown = place;
  shownFor = 0;
  card.hidden = !place;
  if (!place) return;
  const first = stamps.add(place.id);
  card.classList.remove('small');
  card.classList.toggle('new', first);
  $('place-kind').textContent = first ? `새 명소 · ${place.kind}` : `${place.kind} · ${stamps.day(place.id)} 방문`;
  $('place-name').textContent = place.name;
  $('place-english').textContent = place.english;
  $('place-lead').textContent = place.lead;
  $('place-story').textContent = place.story;
  $('place-seal').textContent = place.name.slice(0, 2);
  if (first) {
    mixer.chime();
    refreshCover();
    if (stamps.complete) toast('명소 16곳을 모두 만났습니다! 명소 도감에서 완주 인증서를 받으세요.');
  }
  speak(place);
}

function tick(now: number) {
  if (mode !== 'driving' || !stage || !drive) return;
  frame = requestAnimationFrame(tick);
  const dt = last ? Math.min(Math.max((now - last) / 1000, 0), 0.15) : 0;
  last = now;
  intro = Math.min(1, intro + dt / 1.9);
  controls.poll();
  if (tour && controls.touched()) endTour();
  if (visit) {
    visit.t += dt / 13;
    if (visit.t >= 1) endVisit();
  } else {
    spare += dt;
    for (; spare >= 1 / 120; spare -= 1 / 120) {
      drive.step(controls.input, 1 / 120);
      if (run?.update(drive.distance, drive.speed)) progressMission();
    }
  }
  const place = trip.classic ? undefined : placeAt(trip.course, wrap(drive.distance));
  meet(place, dt);

  const view: View = { mode: viewMode, look: controls.lookAngle(), intro };
  /** Quiet music while a sight fills the screen. */
  let still = !!visit;
  if (isWorld(stage)) {
    const { ground } = stage.world!;
    if (visit) view.shot = orbitShot(ground, visit.place, visit.place.orbit, visit.t);
    else if (tour && director) {
      // Linger over each sight once, otherwise follow the car.
      if (place && !toured.has(place.id) && shownFor > 1.2) {
        const t = (shownFor - 1.2) / 10;
        if (t < 1) {
          view.shot = orbitShot(ground, place, place.orbit, t);
          still = true;
        } else {
          toured.add(place.id);
          director.reset();
          between = 0;
        }
      } else if ((between += dt) > 17 && !busy) leap();
      view.shot ??= director.next(drive, dt);
      if (director.fresh) blink();
    }
  }
  stage.draw(drive, dt, view);
  if (isWorld(stage)) peaks?.update(stage.camera, !!visit || (tour && !!view.shot && view.shot.fov < 47 && view.shot.eye.y > roadFrame(drive.distance).position.y + 20));
  mixer.update(drive, trip, still);
  if (tour) $('sound-note').hidden = !mixer.blocked;
  if (run && !visit) showTask(run, drive.distance, drive.speed, touch);
  updateHud(drive, visit || tour ? undefined : place, stamps.found, dt, false, run?.task);
}

function recover() {
  drive?.reset();
  controls.release();
  last = spare = 0;
  intro = 1;
  stage?.cut();
}

function toggleView() {
  endTour();
  viewMode = trip.classic ? (viewMode === 'hood' ? 'chase' : 'hood') : ({ chase: 'high', high: 'hood', hood: 'chase' } as const)[viewMode];
  $('view').title = `시점 전환 (C) — ${{ chase: '따라가기', high: '높은 곳에서', hood: '보닛' }[viewMode]}`;
  intro = 1;
  stage?.cut();
}

function startTour() {
  if (mode !== 'driving' || trip.classic || !drive) return;
  if (run) return toast('자동 투어는 자유 주행에서 이용할 수 있어요.');
  if (tour) return endTour();
  tour = true;
  between = 0;
  toured = new Set();
  drive.auto = true;
  director?.reset();
  $('tour-toggle').setAttribute('aria-pressed', 'true');
  $('tour-note').hidden = false;
  $('hud').classList.add('touring');
  blink();
}

/** The tour cuts from sight to sight, and on to the next course when all have been seen. */
async function leap() {
  if (!drive || !stage) return;
  const at = wrap(drive.distance),
    { length } = COURSES[trip.course],
    ahead = (p: Place) => (p.from - at + length) % length,
    next = placesOf(trip.course)
      .filter((p) => !toured.has(p.id))
      .sort((a, b) => ahead(a) - ahead(b))[0];
  between = 0;
  if (next && ahead(next) < 420) return;
  busy = true;
  const cover = $('blink');
  cover.classList.remove('go');
  cover.style.opacity = '1';
  await nextFrame();
  await nextFrame();
  try {
    if (next) drive.moveTo((next.from - 130 + length) % length);
    else {
      const keys = Object.keys(COURSES) as Trip['course'][],
        course = keys[(keys.indexOf(trip.course) + 1) % keys.length],
        [season, time] = placesOf(course)[0].best.split(' · '),
        find = <T extends string>(names: Record<T, string>, name: string) => (Object.keys(names) as T[]).find((k) => names[k] === name);
      trip = { ...trip, course, departure: 0, season: find(SEASONS, season) ?? trip.season, time: find(TIMES, time) ?? trip.time };
      destination = undefined;
      pin = undefined;
      cancelAnimationFrame(frame);
      await withLoading(trip, 0);
      newDrive();
      toured.clear();
    }
    drive!.auto = true;
    drive!.speed = 11;
    stage.settle(roadFrame(drive!.distance).position);
    director?.reset();
    last = 0;
    if (!next && mode === 'driving') frame = requestAnimationFrame(tick);
  } catch (error) {
    fail(error);
    openPanel('paused');
  } finally {
    busy = false;
    cover.style.opacity = '';
    blink();
  }
}

function endTour() {
  if (!tour) return;
  tour = false;
  if (drive) drive.auto = false;
  $('tour-toggle').setAttribute('aria-pressed', 'false');
  $('tour-note').hidden = true;
  $('hud').classList.remove('touring');
  blink();
}

function startVisit() {
  if (mode !== 'driving' || visit) return endVisit();
  const place = trip.classic || !drive ? undefined : placeAt(trip.course, wrap(drive.distance));
  if (!place || !isWorld(stage)) return;
  visit = { place, t: 0 };
  $('visit-back').hidden = false;
  if (run?.record('view', place.id, drive!.distance)) progressMission();
  controls.release();
  $('hud').classList.add('touring');
  $('place-card').classList.remove('small');
  blink();
}

function endVisit() {
  if (!visit) return;
  $('visit-back').hidden = true;
  visit = undefined;
  spare = 0;
  if (!tour) $('hud').classList.remove('touring');
  blink();
}

function openPhoto() {
  if (mode !== 'driving' || !isWorld(stage) || !drive || busy) return;
  cancelAnimationFrame(frame);
  mode = 'photo';
  $('peaks').hidden = true;
  mixer.pause();
  controls.release();
  $('hud').hidden = true;
  document.querySelector('nav')!.hidden = true;
  const place = visit?.place ?? placeAt(trip.course, wrap(drive.distance));
  const scenic =
    place && run?.task?.action === 'photo' && place.id === run.task.id && run.inside(drive.distance)
      ? orbitShot(stage.world!.ground, place, place.orbit, 0.5)
      : undefined;
  photo.open({ stage, drive, trip, scenic, place: place?.name ?? `${COURSE_NAMES[trip.course][0]} ${stops[stopIndex(drive.distance)].name}` });
}

function closePhoto() {
  if (mode !== 'photo') return;
  photo.close();
  document.querySelector('nav')!.hidden = false;
  endVisit();
  if (!tour) $('hud').classList.remove('touring');
  resume();
  stage?.cut();
}

let toastTimer = 0;
function toast(text: string) {
  $('toast').textContent = text;
  $('toast').hidden = false;
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => ($('toast').hidden = true), 4200);
}

async function copyLink() {
  const q = shareTrip(trip, drive?.distance, run?.mission.id);
  const url = `${location.origin}${location.pathname}?${q}`;
  try {
    if (touch && navigator.share) await navigator.share({ title: 'CHUNGJU DRIVE', url });
    else {
      await navigator.clipboard.writeText(url);
      toast(run ? '같은 차량과 날씨로 미션을 시작하는 링크를 복사했습니다.' : '링크를 복사했습니다. 받은 사람도 같은 풍경에서 출발합니다.');
    }
  } catch {
    prompt('이 주소를 복사하세요', url);
  }
}

// ---------------------------------------------------------------- panels

const TITLES: Record<Page, string> = {
  garage: '드라이브 맞춤',
  options: '환경 설정',
  paused: '일시정지',
  guide: '충주 명소 도감',
  'departure-options': '',
  'mission-book': '미션 주행',
  'district-guide': '주변 지도',
};

function openPanel(page: Page, car = true) {
  $('picker-error').hidden = true;
  if (garage.close() && isWorld(stage)) stage.restore();
  for (const id of Object.keys(TITLES)) $(id).hidden = id !== page;
  panel.classList.toggle('showroom', page === 'garage');
  panel.classList.toggle('select-stop', page === 'departure-options');
  panel.classList.toggle('book', page === 'guide');
  panel.classList.toggle('missions', page === 'mission-book');
  panel.classList.toggle('district', page === 'district-guide');
  $('panel-title').textContent = TITLES[page] || (mode === 'menu' ? '출발지 선택' : '구간 이동');
  if (!panel.open) panel.showModal();
  if (page === 'options') {
    $('reference-maps').hidden = !!trip.classic;
    if (!trip.classic) {
      const here = mode !== 'menu' && drive && mapRoute ? locate(mapRoute, drive) : undefined;
      const { lat, lon, naver, google } = here ?? (pin === undefined ? mapLinks(trip.course, trip.departure) : startLinks(trip.course, pin));
      $('reference-type').textContent = here ? '현재 위치' : '출발점';
      $('reference-name').textContent = here ? mapRoute!.at(drive!.distance).name : courseStops(trip.course)[trip.departure].name;
      $('naver-map').setAttribute('aria-label', '네이버 지도에서 위치 보기 (새 탭)');
      $('google-map').setAttribute('aria-label', '구글 지도에서 위치 보기 (새 탭)');
      $('reference-coordinates').textContent = `${lat.toFixed(5)}° N  ·  ${lon.toFixed(5)}° E`;
      $('naver-map').setAttribute('href', naver);
      $('google-map').setAttribute('href', google);
    }
    volumeInput.focus();
  } else if (page === 'paused') {
    $('open-district').hidden = $('share-link').hidden = !!trip.classic;
    $('share-link').textContent = run ? '미션 링크 복사' : '이 풍경 링크 복사';
    $('mission-leave').hidden = $('mission-retry').hidden = !run;
    $('paused-missions').textContent = run ? '미션 바꾸기' : '미션 주행';
    $('jump').textContent = run ? '미션 종료 후 구간 이동' : '코스와 구간 이동';
    $('resume').focus();
  } else if (page === 'district-guide') {
    if (drive && mapRoute && isWorld(stage)) openNearby(mapRoute, drive, stage.world?.ground.streets);
    $('district-here').focus({ preventScroll: true });
  } else if (page === 'mission-book') {
    book.open(run?.mission);
    $('mission-list').querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus({ preventScroll: true });
  } else if (page === 'garage') {
    if (isWorld(stage)) stage.stale = true;
    garage.open(trip, car, mode === 'paused');
  } else if (page === 'guide') guide.open();
  else openPicker(trip.course, mode === 'menu' || !drive ? trip.departure : stopIndex(drive.distance), !!trip.classic);
  panel.scrollTop = 0;
}

async function closePanel() {
  const relight = garage.close(),
    changed = !$('options').hidden && mode !== 'menu' && isWorld(stage) && stage.needsBuild(trip, tier());
  if (relight && isWorld(stage)) stage.restore();
  if (mode === 'menu') {
    panel.close();
    if (!$('options').hidden && stage) attract();
  } else if (!$('paused').hidden) resume();
  else if (changed) await applyTrip(trip, false);
  else openPanel('paused');
}

panel.oncancel = (e) => {
  e.preventDefault();
  closePanel();
};
$('vehicles').onclick = $('edit-trip').onclick = () => busy || openPanel('garage');
$('missions').onclick = $('paused-missions').onclick = () => busy || openPanel('mission-book');
$('open-district').onclick = () => busy || openPanel('district-guide');
$('task-act').onclick = act;
$('mission-retry').onclick = retryTask;
$('mission-leave').onclick = () => {
  run = undefined;
  missionPhoto = undefined;
  resume();
  toast('자유 주행으로 전환했습니다.');
};
$('climate').onclick = () => busy || openPanel('garage', false);
$('choose').onclick = $('jump').onclick = () => busy || openPanel('departure-options');
$('open-guide').onclick = $('paused-guide').onclick = () => busy || openPanel('guide');
$('settings').onclick = $('pause-options').onclick = () => busy || openPanel('options');
$('certificate').onclick = () => createCertificate(stamps);
$('share-link').onclick = copyLink;
$('map-data').onclick = async () => (await import('./ui/map-data')).downloadMapData(trip.course).catch(() => toast('지도 데이터를 받지 못했습니다. 잠시 뒤 다시 시도해 주세요.'));
$('apply').onclick = $('exit').onclick = closePanel;
$('resume').onclick = resume;
$('pause-game').onclick = pause;
$('home').onclick = goHome;
$('reset').onclick = () => {
  recover();
  resume();
};
$('view').onclick = toggleView;
$('sight').onclick = startVisit;
$('visit-back').onclick = endVisit;
$('tour-toggle').onclick = startTour;
$('photo-open').onclick = openPhoto;
startButton.onclick = startDrive;

window.addEventListener('resize', () => {
  stage?.resize();
  photo.resize();
  if (mode === 'paused' && stage && drive && !busy) stage.draw(drive, 0, { mode: viewMode, look: 0, intro: 1 });
});
window.addEventListener('orientationchange', controls.release);
for (const type of ['pointerdown', 'pointerup', 'keydown'] as const) window.addEventListener(type, () => mixer.wake(), { capture: true });

window.addEventListener('keydown', (e) => {
  if (panel.open || $<HTMLDialogElement>('keepsake').open || e.ctrlKey || e.metaKey || e.altKey) return;
  if (mode === 'photo' && e.key === 'Escape') {
    e.preventDefault();
    closePhoto();
    return;
  }
  if (mode === 'photo' && e.key === 'Enter' && !e.repeat && !$('mission-camera').hidden && !(e.target instanceof HTMLButtonElement)) {
    e.preventDefault();
    $('mission-snap').click();
    return;
  }
  if (mode === 'menu' && e.key === 'Enter' && !(e.target instanceof HTMLButtonElement)) {
    e.preventDefault();
    if (!e.repeat) startDrive();
  }
  if (mode !== 'driving' || e.repeat) return;
  if (e.key === 'Escape') {
    e.preventDefault();
    if (visit) endVisit();
    else pause();
  } else if (e.code === 'KeyF') startVisit();
  else if (e.code === 'KeyM' && run && drive && run.missed(drive.distance)) retryTask();
  else if (e.code === 'KeyR') recover();
  else if (e.code === 'KeyC') toggleView();
  else if (e.code === 'KeyT') startTour();
  else if (e.code === 'KeyP') openPhoto();
  else if (e.code === 'KeyH' && !visit) {
    mixer.horn(0.9);
    if (drive) drive.traffic.flow?.urge(drive);
  }
});
window.addEventListener('blur', () => {
  controls.release();
  if (!tour) pause();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) pause();
});

applySettings();
refreshCover();
// For tests only; not part of the published build.
if (import.meta.env.MODE === 'development')
  Object.defineProperty(window, 'game', {
    value: {
      get drive() {
        return drive;
      },
      get mode() {
        return mode;
      },
      get mission() {
        return run;
      },
      get stage() {
        return stage;
      },
      mixer,
    },
  });
if (touch) $('tour-help').textContent = '핸들 버튼을 다시 누르면 직접 운전합니다';
// ?tour=1 turns the page into a display that shows Chungju by itself.
const linkedMission = missionById(new URLSearchParams(location.search).get('mission') ?? '');
if (linkedMission) {
  book.open(linkedMission);
  openPanel('mission-book');
} else if (new URLSearchParams(location.search).get('tour') === '1') wait(300).then(startDrive).then(startTour);
// Otherwise the menu is usable at once and the landscape follows when the page has settled.
else if (livelyCover()) wait(500).then(() => (window.requestIdleCallback ?? setTimeout)(() => attract()));
