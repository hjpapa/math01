import { CARS } from '../game/drive';
import { DEFAULT_TRIP, PAINTS, SEASONS, TIMES, WEATHERS, type Trip } from '../game/trip';
import { $ } from './dom';

const SUN = 'M7 12a5 5 0 1 1 10 0 5 5 0 1 1-10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1 1m14 14 1 1M4 20l1-1M19 5l1-1',
  ICONS: Record<string, string> = {
    morning: 'M2 17h20M5 21h14M6 17a6 6 0 1 1 12 0M12 7V2m-2 2 2-2 2 2M4 8l-2-2m18 2 2-2',
    day: SUN,
    sunset: 'M2 17h20M6 21h12M6 17a6 6 0 1 1 12 0M12 2v6m-2-2 2 2 2-2M4 9 2 7m18 2 2-2',
    night: 'M21 15A10 10 0 0 1 9 3a9.5 9.5 0 1 0 12 12ZM18 3v6m-3-3h6',
    clear: SUN,
    fog: 'M4 6h14M2 10h9m4 0h7M5 14h15M2 18h5m4 0h7',
    rain: 'M6 15a4 4 0 1 1 0-8 6 6 0 0 1 11.5 1 3.5 3.5 0 0 1 1 7M9 14l-2 6m7-6-2 6m6-3-1 4',
    snow: 'M12 1v22M2 6l20 12M2 18 22 6M9 3l3 3 3-3M9 21l3-3 3 3M2 10l4-2-1-4m17 10-4 2 1 4M2 14l4 2-1 4M22 10l-4-2 1-4',
    spring: 'M12 12a3 3 0 1 0 .01 0M12 9c-3-3-2-7 0-7s3 4 0 7m3 3c3-3 7-2 7 0s-4 3-7 0m-3 3c3 3 2 7 0 7s-3-4 0-7m-3-3c-3 3-7 2-7 0s4-3 7 0',
    summer: 'M12 22V12m0 0C6 12 4 8 4 3c5 0 8 3 8 9Zm0 3c5 0 8-3 8-8-4 0-8 2-8 8',
    autumn: 'M12 22v-7m0 0-6 2 1-4-5-3 4-1-1-4 4 1 3-5 3 5 4-1-1 4 4 1-5 3 1 4z',
    winter: 'M12 2v20M4 7l16 10M4 17 20 7M12 6l-2-2m2 2 2-2m-2 14-2 2m2-2 2 2',
  };

/** Choice of car, colour, season, hour and weather, with a live preview. */
export function createGarage(done: (trip: Trip) => void) {
  let room: Awaited<ReturnType<(typeof import('./showroom'))['createShowroom']>> | undefined,
    opening: ReturnType<(typeof import('./showroom'))['createShowroom']> | undefined,
    version = 0,
    trip: Trip = { ...DEFAULT_TRIP },
    open = false;

  function group<T extends string>(id: string, names: Record<T, string>, set: (key: T) => void, icons: boolean) {
    const buttons = (Object.keys(names) as T[]).map((key) => {
      const b = document.createElement('button');
      b.dataset.option = key;
      b.innerHTML = (icons ? `<svg viewBox="0 0 24 24"><path d="${ICONS[key]}"/></svg>` : '') + names[key];
      b.onclick = () => {
        set(key);
        refresh();
      };
      $(id).append(b);
      return b;
    });
    return (key: T) => buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.option === key)));
  }
  const markSeason = group('seasons', SEASONS, (k) => (trip.season = k), true),
    markTime = group('times', TIMES, (k) => (trip.time = k), true),
    markWeather = group('weathers', WEATHERS, (k) => (trip.weather = k), true),
    markModel = group(
      'models',
      { lx3: '팰리세이드 LX3', ioniq6: '아이오닉 6', coupe: '쿠페', hatch: '해치백', sedan: '세단', suv: 'SUV' },
      (k) => (trip.model = k),
      false,
    ),
    paints = PAINTS.map(({ name, hex }, i) => {
      const b = document.createElement('button');
      b.title = name;
      b.setAttribute('aria-label', name);
      b.style.setProperty('--paint', '#' + hex.toString(16).padStart(6, '0'));
      b.onclick = () => {
        trip.paint = i;
        refresh();
      };
      $('paints').append(b);
      return b;
    });

  async function refresh() {
    markSeason(trip.season);
    markTime(trip.time);
    markWeather(trip.weather);
    markModel(trip.model);
    paints.forEach((b, i) => b.setAttribute('aria-pressed', String(i === trip.paint)));
    const car = CARS[trip.model];
    $('handling').textContent = `${car.note}  ·  ${car.top} km/h`;
    $('paint-name').textContent = PAINTS[trip.paint].name;
    $('car-caption').textContent = `${car.name}   /   ${SEASONS[trip.season]} ${TIMES[trip.time]} · ${WEATHERS[trip.weather]}`;
    try {
      const stamp = ++version;
      if (!room) {
        const { createShowroom } = await import('./showroom');
        if (!open || stamp !== version) return;
        opening ??= createShowroom($('preview-scene'));
        room = await opening;
      }
      if (open && stamp === version) await room.show(trip);
    } catch (error) {
      opening = undefined;
      console.warn(error);
      $('preview-hint').textContent = '3D 미리보기를 열 수 없습니다';
    }
  }
  function tab(car: boolean) {
    $('car-panel').hidden = !car;
    $('weather-panel').hidden = car;
    $('car-tab').setAttribute('aria-pressed', String(car));
    $('weather-tab').setAttribute('aria-pressed', String(!car));
  }
  $('car-tab').onclick = () => tab(true);
  $('weather-tab').onclick = () => tab(false);
  $('save-trip').onclick = () => done(trip);

  return {
    open(current: Trip, car: boolean, driving: boolean) {
      trip = { ...current };
      open = true;
      $('save-trip').textContent = driving ? '적용하고 계속 주행' : '선택 완료';
      // The theme loops know no seasons.
      $('seasons').hidden = !!trip.classic;
      tab(car);
      refresh();
      $(car ? 'car-tab' : 'weather-tab').focus({ preventScroll: true });
    },
    /** True when the preview was showing and shared light has to be restored. */
    close() {
      const was = open;
      open = false;
      version++;
      room?.stop();
      return was && !!room;
    },
  };
}
