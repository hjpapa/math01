import type { TimeOfDay } from '../engine/atmosphere';
import type { Weather } from '../engine/sky';
import type { Season } from '../world/pack';
import { CARS, type CarKind } from './drive';
import { COURSES, COURSE_NAMES, LOOP_STOPS, type CourseKey } from './route';

export const PAINTS = [
  { name: '귤색', hex: 0xff8609 },
  { name: '진주색', hex: 0xe7edf5 },
  { name: '코발트 블루', hex: 0x1261ee },
  { name: '사과 레드', hex: 0xd81730 },
  { name: '청록색', hex: 0x09bea8 },
  { name: '흑연색', hex: 0x333a4a },
];

export const SEASONS: Record<Season, string> = { spring: '봄', summer: '여름', autumn: '가을', winter: '겨울' };
export const TIMES: Record<TimeOfDay, string> = { morning: '아침', day: '낮', sunset: '노을', night: '밤' };
export const WEATHERS: Record<Weather, string> = { clear: '맑음', fog: '안개', rain: '비', snow: '눈' };

export interface Trip {
  course: CourseKey;
  departure: number;
  model: CarKind;
  paint: number;
  season: Season;
  time: TimeOfDay;
  weather: Weather;
  /** Theme loop instead of the surveyed route. */
  classic?: boolean;
}

export const DEFAULT_TRIP: Trip = {
  course: 'lake',
  departure: 0,
  model: 'coupe',
  paint: 0,
  season: 'autumn',
  time: 'sunset',
  weather: 'clear',
};

/** Read a saved or shared trip, keeping only what is valid. */
export function parseTrip(saved: unknown): Trip {
  const trip = { ...DEFAULT_TRIP };
  if (!saved || typeof saved !== 'object') return trip;
  const s = saved as Record<string, unknown>,
    known = (key: string, table: object) => typeof s[key] === 'string' && Object.hasOwn(table, s[key] as string);
  if (s.classic === true) trip.classic = true;
  if (known('course', COURSE_NAMES)) trip.course = s.course as CourseKey;
  if (known('model', CARS)) trip.model = s.model as CarKind;
  if (known('season', SEASONS)) trip.season = s.season as Season;
  if (known('time', TIMES)) trip.time = s.time as TimeOfDay;
  if (known('weather', WEATHERS)) trip.weather = s.weather as Weather;
  if (typeof s.paint === 'number' && PAINTS[s.paint]) trip.paint = s.paint;
  if (typeof s.departure === 'number' && LOOP_STOPS[trip.course][s.departure]) trip.departure = s.departure;
  return trip;
}

/** A shared viewpoint pins a metre of the current course for this visit only.
 * It never changes a mission, an explicit guide destination or a saved trip. */
export function sharedStart(q: URLSearchParams, trip: Trip) {
  if (trip.classic || q.get('course') !== trip.course || q.has('mission') || q.has('place')) return;
  const raw = q.get('at');
  if (!raw || !/^\d{1,6}$/.test(raw)) return;
  const at = Number(raw), course = COURSES[trip.course];
  if (at >= course.length) return;
  let departure = 0;
  for (let i = 1; i < course.stops.length && course.stops[i][0] <= at; i++) departure = i;
  return { at, departure };
}

export function shareTrip(trip: Trip, distance?: number, mission?: string) {
  const q = new URLSearchParams({ course: trip.course, season: trip.season, time: trip.time, weather: trip.weather, model: trip.model, paint: String(trip.paint) });
  if (mission) q.set('mission', mission);
  else if (!trip.classic && Number.isFinite(distance)) {
    const { length } = COURSES[trip.course];
    q.set('at', String(((Math.round(distance) % length) + length) % length));
    q.set('stop', String(sharedStart(q, trip)!.departure));
  } else q.set('stop', String(trip.departure));
  return q;
}
