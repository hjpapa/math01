import { CARS } from './drive.js';
import { COURSE_NAMES, LOOP_STOPS } from './route.js';

export const PAINTS = [
  {
    name: '귤색',
    hex: 16745993,
  },
  {
    name: '진주색',
    hex: 15199733,
  },
  {
    name: '코발트 블루',
    hex: 1204718,
  },
  {
    name: '사과 레드',
    hex: 14161712,
  },
  {
    name: '청록색',
    hex: 638632,
  },
  {
    name: '흑연색',
    hex: 3357258,
  },
];

export const TIMES = {
  morning: '아침',
  day: '낮',
  sunset: '노을',
  night: '밤',
};

export const WEATHERS = {
  clear: '맑음',
  fog: '안개',
  rain: '비',
  snow: '눈',
};

export const DEFAULT_TRIP = {
  course: 'lake',
  departure: 0,
  model: 'coupe',
  paint: 0,
  time: 'sunset',
  weather: 'clear',
};

export function parseTrip(i) {
  const e = {
    ...DEFAULT_TRIP,
  };
  if (!i || typeof i != 'object') return e;
  const t = i;
  return (
    t.classic === true && (e.classic = true),
    typeof t.course == 'string' && Object.hasOwn(COURSE_NAMES, t.course) && (e.course = t.course),
    typeof t.model == 'string' && Object.hasOwn(CARS, t.model) && (e.model = t.model),
    typeof t.time == 'string' && Object.hasOwn(TIMES, t.time) && (e.time = t.time),
    typeof t.weather == 'string' && Object.hasOwn(WEATHERS, t.weather) && (e.weather = t.weather),
    typeof t.paint == 'number' && PAINTS[t.paint] && (e.paint = t.paint),
    typeof t.departure == 'number' && LOOP_STOPS[e.course][t.departure] && (e.departure = t.departure),
    e
  );
}
