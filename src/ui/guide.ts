import { NEARBY, PLACES, placeById, type Place } from '../game/places';
import { COURSE_NAMES, type CourseKey } from '../game/route';
import { $, recall, remember } from './dom';

const KEY = 'chungju.stamps';

/** Collected stamps: place id → day of the first visit. */
export class Stamps {
  private days: Record<string, string>;
  constructor() {
    const saved = recall<Record<string, string>>(KEY);
    this.days = saved && typeof saved === 'object' ? Object.fromEntries(Object.entries(saved).filter(([id, day]) => placeById(id) && typeof day === 'string')) : {};
  }
  get found() {
    return new Set(Object.keys(this.days));
  }
  get count() {
    return Object.keys(this.days).length;
  }
  get complete() {
    return this.count >= PLACES.length;
  }
  day(id: string) {
    return this.days[id];
  }
  /** True when this is the first visit. */
  add(id: string) {
    if (this.days[id]) return false;
    const now = new Date();
    this.days[id] = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')}`;
    remember(KEY, this.days);
    return true;
  }
}

export const placeImage = (id: string) => `./places/${id}.webp`;

const search = (text: string) => ({
  naver: 'https://map.naver.com/p/search/' + encodeURIComponent(text.startsWith('충주') ? text : '충주 ' + text),
  google: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(text.startsWith('충주') ? text : '충주 ' + text),
});

/** Picture book of the sights with their stamps. */
export function createGuide(stamps: Stamps, go: (place: Place) => void) {
  const list = $('guide-list'),
    detail = $('guide-detail');

  function show(place: Place) {
    list.hidden = $('nearby').hidden = true;
    detail.hidden = false;
    const image = $<HTMLImageElement>('guide-image'),
      day = stamps.day(place.id),
      links = search(place.search);
    image.src = placeImage(place.id);
    image.alt = place.name + ' (게임 화면)';
    $('guide-kind').textContent = `${COURSE_NAMES[place.course][0]} 코스 · ${place.kind}${day ? ' · ' + day + ' 방문' : ''}`;
    $('guide-name').textContent = place.name;
    $('guide-english').textContent = place.english;
    $('guide-story').textContent = place.story;
    $('guide-tip').textContent = place.tip;
    $('guide-best').textContent = '추천 풍경: ' + place.best;
    $<HTMLAnchorElement>('guide-naver').href = links.naver;
    $<HTMLAnchorElement>('guide-google').href = links.google;
    $('guide-go').onclick = () => go(place);
    $('panel').scrollTop = 0;
  }
  $('guide-back').onclick = () => open();

  function open(place?: Place) {
    $('guide-note').innerHTML = stamps.complete
      ? '<b>16곳을 모두 만났습니다!</b> 완주 인증서를 저장해 보세요.'
      : `명소를 지나가면 도장이 찍힙니다. 지금까지 <b>${stamps.count}</b> / ${PLACES.length}`;
    $('certificate').hidden = !stamps.complete;
    if (place) {
      show(place);
      return;
    }
    detail.hidden = true;
    list.hidden = $('nearby').hidden = false;
    list.replaceChildren(
      ...(Object.keys(COURSE_NAMES) as CourseKey[]).map((course) => {
        const section = document.createElement('section'),
          title = document.createElement('h3'),
          grid = document.createElement('div');
        title.textContent = COURSE_NAMES[course][0];
        grid.className = 'cards';
        for (const p of PLACES.filter((x) => x.course === course)) {
          const b = document.createElement('button'),
            image = new Image(320, 180),
            day = stamps.day(p.id);
          image.loading = 'lazy';
          image.src = placeImage(p.id);
          image.alt = '';
          b.append(image, Object.assign(document.createElement('b'), { textContent: p.name }));
          b.className = day ? 'found' : '';
          if (day) b.append(Object.assign(document.createElement('i'), { textContent: '방문', title: day }));
          b.onclick = () => show(p);
          grid.append(b);
        }
        section.append(title, grid);
        return section;
      }),
    );
    $('nearby').innerHTML =
      '<h3>조금 더 가면</h3>' +
      NEARBY.map((n) => `<p><a href="${search(n.search).naver}" target="_blank" rel="noopener noreferrer">${n.name} ↗</a> ${n.note}</p>`).join('');
  }

  return { open, show };
}

