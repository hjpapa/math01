import { MISSIONS, MissionRun, activity, courseName, lengthLabel, type Mission, type Task } from '../game/missions';
import { $, recall, remember, setText } from './dom';
import { placeImage } from './guide';
import { keep } from './keepsake';

const ALBUM = 'chungju.album.';
const marker = (t: Task) => ({ photo: 'camera', view: 'eye', cruise: 'cruise' })[t.action];
const icon = (id: string) => {
  const ns = 'http://www.w3.org/2000/svg',
    svg = document.createElementNS(ns, 'svg'),
    use = document.createElementNS(ns, 'use');
  svg.setAttribute('aria-hidden', 'true');
  use.setAttribute('href', '#' + id);
  svg.append(use);
  return svg;
};

function label(tag: string, text: string) {
  const el = document.createElement(tag);
  el.textContent = text;
  return el;
}

/** A small, device-local print per itinerary. Keep progress even if the image quota runs out. */
export function missionPrint(photo: HTMLCanvasElement) {
  const scale = Math.min(1, 800 / Math.max(photo.width, photo.height));
  const print = document.createElement('canvas');
  print.width = Math.round(photo.width * scale);
  print.height = Math.round(photo.height * scale);
  const g = print.getContext('2d')!;
  g.imageSmoothingQuality = 'high';
  g.drawImage(photo, 0, 0, print.width, print.height);
  return print.toDataURL('image/jpeg', 0.83);
}

export function createMissionBook(launch: (m: Mission) => void) {
  const done = new Map<string, number>(),
    prints = new Map<string, string>();
  const saved = recall<Record<string, number>>('chungju.missions');
  for (const { id } of MISSIONS) {
    const when = saved?.[id];
    if (when > 0 && when <= Date.now()) done.set(id, when);
  }
  let selected = MISSIONS[0];
  function tally() {
    const count = done.size + ' / ' + MISSIONS.length;
    setText('mission-count', count);
    setText('mission-tally', '완주 ' + count);
  }
  tally();

  function describe(m: Mission) {
    selected = m;
    for (const b of $('mission-list').querySelectorAll('button')) b.setAttribute('aria-pressed', String(b.dataset.mission === m.id));
    setText('mission-road', courseName(m) + '　/　약 ' + lengthLabel(m));
    setText('mission-title', m.title);
    const steps = m.tasks.map((t, i) => {
      const item = document.createElement('li');
      item.append(label('b', String(i + 1)), label('strong', t.name), icon(marker(t)), label('span', activity(t)));
      return item;
    });
    $('mission-steps').replaceChildren(...steps);
    const when = done.get(m.id);
    setText('mission-completed', when ? new Date(when).toLocaleDateString('ko-KR') + ' 완주' : '');
    const print = when && (prints.get(m.id) || recall<string>(ALBUM + m.id));
    const memory = $('mission-memory');
    memory.hidden = typeof print !== 'string' || !print.startsWith('data:image/jpeg;base64,');
    memory.onclick = () => {
      if (memory.hidden) return;
      const data = atob(print.split(',')[1]);
      const bytes = Uint8Array.from(data, (ch) => ch.charCodeAt(0));
      keep(new Blob([bytes], { type: 'image/jpeg' }), 'chungju-' + m.id + '.jpg', true);
    };
    $('mission-start').querySelector('span')!.textContent = when ? '다시 달리기' : '미션 시작';
  }

  function open(first: Mission = selected) {
    $('mission-short').setAttribute('aria-pressed', String(!first.extended));
    $('mission-long').setAttribute('aria-pressed', String(first.extended));
    const cards = MISSIONS.filter((m) => m.extended === first.extended).map((m) => {
      const b = document.createElement('button'),
        img = document.createElement('img');
      b.dataset.mission = m.id;
      img.alt = '';
      img.src = placeImage(m.cover);
      b.append(img, label('strong', courseName(m)), label('span', lengthLabel(m)));
      if (done.has(m.id)) b.append(label('i', '✓ 완주'));
      b.onclick = () => describe(m);
      return b;
    });
    $('mission-list').replaceChildren(...cards);
    describe(first);
  }
  function length(extended: boolean) {
    open(MISSIONS.find((m) => m.course === selected.course && m.extended === extended)!);
  }
  $('mission-short').onclick = () => length(false);
  $('mission-long').onclick = () => length(true);
  $('mission-start').onclick = () => launch(selected);
  return {
    open,
    complete(m: Mission, print?: string) {
      done.set(m.id, Date.now());
      remember('chungju.missions', Object.fromEntries(done));
      if (print) {
        prints.set(m.id, print);
        remember(ALBUM + m.id, print);
      }
      tally();
    },
  };
}

const distance = (metres: number) => (metres >= 1000 ? (metres / 1000).toFixed(1) + ' km' : Math.max(0, Math.ceil(metres)) + ' m');

/** The road stays visible. The only time a button appears is when an action is possible. */
export function showTask(run: MissionRun, at: number, speed: number, touch: boolean) {
  const target = run.task!,
    inside = run.inside(at),
    missed = run.missed(at),
    cruise = target.action === 'cruise',
    over = cruise && inside && speed * 3.6 > target.limit + 0.001,
    box = $('mission-now'),
    button = $('task-act');
  box.classList.toggle('slow-down', !!over);
  setText('task-index', run.index + 1 + ' / ' + run.mission.tasks.length);
  setText('task-name', target.name);
  setText(
    'task-away',
    missed ? '지나침' : inside ? (cruise ? Math.floor(run.credit) + ' / ' + target.metres + ' m' : '도착') : distance(target.from - at),
  );
  button.hidden = !missed && (!inside || cruise);
  let line = activity(target);
  if (missed) {
    line = '놓친 구간으로 돌아가기';
    setText('task-act', (touch ? '' : 'M　') + '다시 시작');
  } else if (inside) {
    if (cruise) line = over ? '속도를 줄여 주세요 · ' + target.limit + ' km/h 이하' : target.limit + ' km/h 이하로 주행';
    else {
      setText('task-act', (touch ? '' : target.action === 'view' ? 'F　' : 'P　') + line);
      line = '구간 끝까지 ' + distance(target.to - at);
    }
  }
  setText('task-goal', line);
  const progress = cruise ? run.credit / target.metres : 0;
  const scale = (run.index + progress) / run.mission.tasks.length;
  $('task-track').style.transform = 'scaleX(' + scale.toFixed(3) + ')';
}
