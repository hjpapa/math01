import { COURSE_NAMES, COURSES, type CourseKey } from './route';
import { placeById } from './places';

export type Task =
  | { action: 'view' | 'photo'; id: string; name: string; from: number; to: number }
  | { action: 'cruise'; name: string; from: number; to: number; limit: number; metres: number };
export interface Mission {
  id: string;
  course: CourseKey;
  title: string;
  cover: string;
  start: number;
  finish: number;
  extended: boolean;
  tasks: Task[];
}

const stop = (id: string, action: 'view' | 'photo'): Task => {
  const { name, from, to, course } = placeById(id)!;
  // The exact end of the loop already belongs to the next lap in placeAt().
  return { action, id, name, from, to: Math.min(to, COURSES[course].length - 0.01) };
};
const cruise = (name: string, from: number, to: number, limit: number, metres: number): Task => ({ action: 'cruise', name, from, to, limit, metres });

/** Drive.distance is continuous through the start line. Lift each successive stage into the same frame. */
function itinerary(course: CourseKey, id: string, title: string, cover: string, start: number, extended: boolean, ...goals: Task[]): Mission {
  const length = COURSES[course].length;
  let end = start;
  const tasks = goals.map((goal) => {
    const lap = goal.from < end ? Math.ceil((end - goal.from) / length) * length : 0;
    end = goal.to + lap;
    return { ...goal, from: goal.from + lap, to: end };
  });
  const last = tasks[tasks.length - 1];
  return { id, title, course, cover, start, extended, tasks, finish: last.from + (last.action === 'cruise' ? last.metres : (last.to - last.from) * 0.5) };
}

export const MISSIONS: Mission[] = [
  itinerary(
    'west',
    'wonang',
    '원앙길 산책',
    'west-library',
    5280,
    false,
    stop('new-town', 'view'),
    cruise('원앙4길', 5960, 6230, 30, 70),
    stop('west-library', 'photo'),
  ),
  itinerary(
    'lake',
    'dam-road',
    '댐으로 가는 꽃길',
    'dam',
    0,
    false,
    stop('cherry-road', 'photo'),
    cruise('충주호수로', 625, 997, 50, 100),
    stop('dam', 'view'),
  ),
  itinerary(
    'river',
    'rainbow-road',
    '중앙탑과 무지개길',
    'rainbow',
    0,
    false,
    cruise('조정경기장 앞', 120, 720, 50, 120),
    stop('pagoda', 'view'),
    stop('rainbow', 'photo'),
  ),
  itinerary(
    'spa',
    'springs',
    '온천마을의 하루',
    'footbath',
    9950,
    false,
    stop('suanbo', 'view'),
    stop('footbath', 'photo'),
    cruise('수안보 벚꽃길', 1080, 2050, 50, 100),
  ),
  itinerary(
    'west',
    'enterprise',
    '서충주 한 바퀴',
    'new-town',
    0,
    true,
    stop('west-library', 'view'),
    cruise('기업도시2로', 2120, 3190, 50, 220),
    cruise('기업도시3로', 3850, 4850, 50, 170),
    stop('new-town', 'photo'),
  ),
  itinerary(
    'lake',
    'apple-hills',
    '호숫길에서 사과밭까지',
    'jongdaengi',
    5450,
    true,
    stop('jongdaengi', 'view'),
    stop('pass', 'photo'),
    cruise('번영대로', 12850, 13600, 50, 160),
    stop('orchard', 'view'),
  ),
  itinerary(
    'river',
    'stone',
    '강물 따라 옛길 따라',
    'goguryeo',
    16680,
    true,
    cruise('조정지댐', 16980, 17460, 30, 95),
    stop('goguryeo', 'view'),
    stop('rowing', 'photo'),
    stop('tangeumdae', 'view'),
  ),
  itinerary(
    'spa',
    'valley',
    '벚꽃길 너머 고갯길',
    'suanbo-cherry',
    855,
    true,
    stop('suanbo-cherry', 'photo'),
    cruise('수안보로 계곡길', 2630, 3640, 50, 180),
    cruise('중원대로', 4370, 5950, 80, 310),
    stop('suanbo', 'view'),
  ),
];

export const missionById = (id: string) => MISSIONS.find((m) => m.id === id);
export const courseName = (m: Mission) => COURSE_NAMES[m.course][0];
export const lengthLabel = (m: Mission) => ((m.finish - m.start) / 1000).toFixed(1) + ' km';
export const activity = (t: Task) =>
  t.action === 'cruise' ? t.limit + ' km/h 이하로 ' + t.metres + ' m' : t.action === 'view' ? '둘러보기' : '사진 찍기';

export class MissionRun {
  index = 0;
  credit = 0;
  private previous: number;
  private furthest: number;
  constructor(readonly mission: Mission) {
    this.previous = this.furthest = mission.start;
  }
  get task(): Task | undefined {
    return this.mission.tasks[this.index];
  }
  get complete() {
    return this.index === this.mission.tasks.length;
  }
  inside(at: number) {
    const task = this.task;
    return !!task && at >= task.from && at <= task.to;
  }
  missed(at: number) {
    const task = this.task;
    return !!task && at > task.to;
  }
  private next() {
    this.index++;
    this.credit = 0;
    return true;
  }
  /** Only real forward metres count. Teleports, reversing and repeated passes over one patch earn nothing. */
  update(at: number, speed: number) {
    const last = this.previous;
    this.previous = at;
    const start = Math.max(last, this.furthest);
    this.furthest = Math.max(this.furthest, at);
    const t = this.task;
    if (!t || t.action !== 'cruise' || speed <= 0 || speed * 3.6 > t.limit + 0.001 || at - last > 12) return false;
    this.credit += Math.max(0, Math.min(at, t.to) - Math.max(start, t.from));
    return this.credit >= t.metres && this.next();
  }
  record(action: 'view' | 'photo', place: string, at: number) {
    const t = this.task;
    if (!t || t.action !== action || t.id !== place || !this.inside(at)) return false;
    return this.next();
  }
  /** Rejoin before this objective, retaining completed legs. */
  retry() {
    const task = this.task;
    if (!task) return;
    this.credit = 0;
    this.previous = this.furthest = Math.max(this.mission.start, task.from - 115);
    return this.previous;
  }
}
