import type { CourseKey } from './route';

/** Slow circling camera around a sight, in metres and degrees (0 = north, clockwise). */
export interface Orbit {
  /** Distance from the target and height above it. */
  far: number;
  up: number;
  from: number;
  sweep: number;
  /** Height of the target above the ground. */
  aim: number;
  fov: number;
  /** Shift of the target from the place itself. */
  shift?: [number, number];
}

export interface Place {
  id: string;
  course: CourseKey;
  name: string;
  english: string;
  kind: '댐' | '호수' | '숲길' | '고개' | '문화유산' | '레저' | '온천' | '꽃길' | '과수원' | '도시';
  /** Metres along the route between which it is met. */
  from: number;
  to: number;
  /** Position in course coordinates. */
  x: number;
  z: number;
  lead: string;
  story: string;
  /** For visitors. */
  tip: string;
  /** When it is at its best. */
  best: string;
  search: string;
  orbit: Orbit;
}

/**
 * Sights along the four courses. Facts were checked in December 2026 against the sources
 * listed in public/licenses.txt; opening hours are left out on purpose because they change.
 */
export const PLACES: Place[] = [
  {
    id: 'cherry-road', course: 'lake', name: '충주댐 벚꽃길', english: 'Chungju Dam Cherry Blossom Road', kind: '꽃길',
    from: 120, to: 620, x: 1560, z: -2566,
    lead: '댐으로 오르는 길을 따라 봄이 먼저 도착하는 곳',
    story: '4월이면 충주댐 아래 도로와 산책로가 벚꽃으로 뒤덮입니다. 예전부터 봄나들이 행사와 벚꽃 걷기가 열려 온 충주의 대표 봄 드라이브 코스입니다.',
    tip: '댐 아래 공원에 차를 세우고 순환 산책로를 걸어 보세요.',
    best: '봄 · 아침', search: '충주댐 벚꽃길',
    orbit: { far: 62, up: 17, from: 292, sweep: 30, aim: 3, fov: 46 },
  },
  {
    id: 'dam', course: 'lake', name: '충주댐', english: 'Chungju Dam', kind: '댐',
    from: 1010, to: 1560, x: 2357, z: -2178,
    lead: '남한강을 막아 내륙의 바다를 만든 댐',
    story: '1985년에 완공된 높이 97.5m, 길이 447m의 콘크리트 중력댐입니다. 저수용량은 약 27억 5천만 ㎥로, 이 댐이 만든 충주호는 홍수를 막고 수도권에 물과 전기를 보냅니다.',
    tip: '댐 위쪽 물문화관 일대에서 호수와 댐을 함께 볼 수 있습니다.',
    best: '가을 · 노을', search: '충주댐',
    orbit: { far: 520, up: 95, from: 292, sweep: 40, aim: 40, fov: 38 },
  },
  {
    id: 'jongdaengi', course: 'lake', name: '종댕이길', english: 'Jongdaengi Lakeside Trail', kind: '숲길',
    from: 5700, to: 6180, x: 2810, z: 1203,
    lead: '심항산을 돌며 충주호 물가를 걷는 숲길',
    story: '마즈막재에서 출발해 심항산 둘레와 호숫가를 잇는 길입니다. 출렁다리와 조망대를 지나며, 심항산을 도는 핵심 구간은 3.8km 남짓이라 1시간 반 정도면 걸을 수 있습니다.',
    tip: '마즈막재 주차장에서 시작하는 사람이 많습니다. 숲 그늘이 깊어 여름에도 시원합니다.',
    best: '여름 · 아침', search: '종댕이길',
    orbit: { far: 420, up: 140, from: 40, sweep: 44, aim: 6, fov: 46, shift: [260, 40] },
  },
  {
    id: 'pass', course: 'lake', name: '마즈막재', english: 'Majeumakjae Pass', kind: '고개',
    from: 7360, to: 7760, x: 1244, z: 1521,
    lead: '도심과 호수를 가르는 고갯마루',
    story: '계명산과 남산 사이를 넘는 고개입니다. 이 고개를 경계로 한쪽에는 충주 시가지가, 다른 쪽에는 충주호가 펼쳐집니다. 종댕이길을 걷는 사람들이 신발 끈을 매는 출발점이기도 합니다.',
    tip: '호수 쪽 하늘이 밝아 오는 이른 아침 풍경이 좋습니다.',
    best: '가을 · 아침', search: '마즈막재',
    orbit: { far: 330, up: 130, from: 262, sweep: 40, aim: 14, fov: 48, shift: [160, -60] },
  },
  {
    id: 'orchard', course: 'lake', name: '충주사과 과수원', english: 'Chungju Apple Orchards', kind: '과수원',
    from: 16200, to: 17500, x: -1790, z: -2000,
    lead: '큰 일교차가 만드는 붉은 단맛',
    story: '충주에서는 100년 가까이 사과를 길러 왔습니다. 낮과 밤의 기온 차가 크고 햇볕이 좋아 색이 곱고 향이 진합니다. 1997년부터는 시내 도로변에도 사과나무를 심어 가을이면 가로수에 사과가 열립니다.',
    tip: '수확기인 가을에는 길가 농가 직판장에서 갓 딴 사과를 만날 수 있습니다.',
    best: '가을 · 낮', search: '충주사과',
    orbit: { far: 30, up: 6.5, from: 262, sweep: 40, aim: 2.2, fov: 50 },
  },
  {
    id: 'rowing', course: 'river', name: '탄금호 국제조정경기장', english: 'Tangeum Lake Rowing Center', kind: '레저',
    from: 120, to: 720, x: -1149, z: -802,
    lead: '세계의 노가 물살을 가른 잔잔한 물길',
    story: '2013년 세계조정선수권대회가 열린 곳으로, 73개국 2,000여 명이 이 물 위에서 겨뤘습니다. 물결이 잔잔해 지금도 조정과 수상 레저를 즐기기 좋습니다.',
    tip: '물안개가 피는 이른 아침, 연습하는 배를 볼 수 있습니다.',
    best: '봄 · 아침', search: '탄금호 국제조정경기장',
    orbit: { far: 210, up: 34, from: 96, sweep: 44, aim: 8, fov: 42, shift: [40, 0] },
  },
  {
    id: 'pagoda', course: 'river', name: '중앙탑', english: 'Seven-story Stone Pagoda in Tappyeong-ri', kind: '문화유산',
    from: 980, to: 1420, x: -874, z: -127,
    lead: '국보, 통일신라에서 가장 높은 석탑',
    story: '정식 이름은 충주 탑평리 칠층석탑, 높이 14.5m의 국보입니다. 통일신라 석탑 가운데 규모가 가장 크고, 나라의 한가운데에 섰다는 뜻에서 중앙탑이라 불립니다.',
    tip: '탑 주변은 사적공원입니다. 강변 잔디밭과 충주박물관을 함께 둘러보세요.',
    best: '가을 · 노을', search: '충주 탑평리 칠층석탑',
    orbit: { far: 44, up: 9, from: 226, sweep: 62, aim: 8, fov: 44 },
  },
  {
    id: 'rainbow', course: 'river', name: '탄금호 무지개길', english: 'Tangeum Lake Rainbow Walkway', kind: '호수',
    from: 1500, to: 2350, x: -540, z: 430,
    lead: '물 위에 떠 있는 1.4km 산책로',
    story: '2013년 세계조정선수권대회를 중계하려고 호수 위에 놓은 길입니다. 대회가 끝난 뒤 산책로가 되었고, 2018년에 조명을 더해 이듬해부터 무지개길로 불립니다.',
    tip: '해가 진 뒤 색색의 불빛이 물에 비칠 때가 가장 아름답습니다.',
    best: '여름 · 밤', search: '탄금호 무지개길',
    orbit: { far: 190, up: 30, from: 118, sweep: 42, aim: 2, fov: 46 },
  },
  {
    id: 'tangeumdae', course: 'river', name: '탄금대', english: 'Tangeumdae', kind: '문화유산',
    from: 5150, to: 5950, x: 2150, z: 2770,
    lead: '우륵의 가야금 소리가 머물던 강 언덕',
    story: '가야의 악사 우륵이 신라에 온 뒤 이곳에서 가야금을 탔다고 해서 탄금대라 부릅니다. 1592년에는 신립 장군이 달천을 등지고 배수진을 쳤던 임진왜란의 격전지이며, 2008년 명승으로 지정되었습니다.',
    tip: '소나무 숲길 끝 강가 절벽에서 남한강과 달천이 만나는 모습을 볼 수 있습니다.',
    best: '가을 · 노을', search: '충주 탄금대',
    orbit: { far: 420, up: 90, from: 296, sweep: 40, aim: 20, fov: 42 },
  },
  {
    id: 'reregulation', course: 'river', name: '조정지댐과 탄금호', english: 'Re-regulation Dam and Tangeum Lake', kind: '댐',
    from: 16980, to: 17480, x: -897, z: -3330,
    lead: '탄금호의 고요함을 만드는 댐',
    story: '상류의 충주댐이 내보낸 물을 받아 고르게 흘려보내는 댐입니다. 두 댐 사이에 생긴 호수가 탄금호이며, 이름은 탄금대에서 따왔습니다.',
    tip: '코스가 이 댐 위를 지나갑니다. 창을 열고 천천히 건너 보세요.',
    best: '겨울 · 아침', search: '충주조정지댐',
    orbit: { far: 260, up: 52, from: 330, sweep: 48, aim: 4, fov: 46 },
  },
  {
    id: 'goguryeo', course: 'river', name: '충주 고구려비', english: 'Goguryeo Monument, Chungju', kind: '문화유산',
    from: 19300, to: 19850, x: -2490, z: -1444,
    lead: '한반도에 남은 단 하나의 고구려비',
    story: '1979년 마을 입구에 서 있던 돌에서 고구려의 글자가 발견되었습니다. 고구려가 남한강까지 내려왔음을 보여 주는 국보로, 한반도에서 확인된 고구려비는 이것뿐입니다.',
    tip: '비석은 전시관 안에 있습니다. 코스에서 차로 2분 거리입니다.',
    best: '사계절', search: '충주고구려비전시관',
    orbit: { far: 21, up: 5, from: 160, sweep: 60, aim: 2.6, fov: 48 },
  },
  {
    id: 'suanbo', course: 'spa', name: '수안보온천', english: 'Suanbo Hot Springs', kind: '온천',
    from: 10120, to: 10380, x: 227, z: 520,
    lead: '땅속에서 스스로 솟는 53℃ 온천',
    story: '데우지 않아도 약 53℃를 유지하는 약알칼리성 온천수가 솟습니다. 조선 시대 기록에도 병을 다스리는 곳으로 등장해 왕의 온천이라 불려 왔습니다.',
    tip: '온천욕 뒤에는 이 고장 별미인 꿩 요리를 맛보세요.',
    best: '겨울 · 밤', search: '수안보온천',
    orbit: { far: 260, up: 78, from: 340, sweep: 46, aim: 14, fov: 46 },
  },
  {
    id: 'footbath', course: 'spa', name: '물탕공원 족욕길', english: 'Multang Park Footbath', kind: '온천',
    from: 380, to: 720, x: 243, z: 354,
    lead: '개울 옆에 발을 담그는 온천 산책로',
    story: '석문천을 따라 온천수에 발을 담글 수 있는 족욕길이 약 360m 이어집니다. 누구나 무료로 즐길 수 있는 수안보의 사랑방입니다.',
    tip: '운영 시간은 계절마다 다르니 미리 확인하고, 수건을 챙겨 오세요.',
    best: '가을 · 노을', search: '수안보 물탕공원',
    orbit: { far: 34, up: 6.5, from: 24, sweep: 56, aim: 2.4, fov: 48 },
  },
  {
    id: 'suanbo-cherry', course: 'spa', name: '수안보 벚꽃길', english: 'Suanbo Cherry Blossom Road', kind: '꽃길',
    from: 1080, to: 2050, x: -300, z: -104,
    lead: '온천 마을 개울을 따라 걷는 꽃 터널',
    story: '석문천을 따라 늘어선 벚나무가 4월이면 꽃 터널을 만듭니다. 이 무렵 수안보온천제가 열려 온천과 벚꽃을 함께 즐길 수 있습니다.',
    tip: '산으로 둘러싸인 마을이라 시내보다 며칠 늦게 꽃이 핍니다.',
    best: '봄 · 낮', search: '수안보 벚꽃길',
    orbit: { far: 50, up: 11, from: 84, sweep: 34, aim: 3, fov: 48 },
  },
  {
    id: 'west-library', course: 'west', name: '서충주도서관', english: 'Seochungju Library', kind: '도시',
    from: 20, to: 330, x: 892, z: -1121,
    lead: '새 도시의 책과 쉼이 모이는 곳',
    story: '학교와 공원 사이에 자리한 서충주신도시의 공공도서관입니다. 새로 생긴 동네의 하루가 이곳을 중심으로 오갑니다.',
    tip: '이용 시간은 충주시립도서관 누리집에서 확인하세요.',
    best: '봄 · 낮', search: '서충주도서관',
    orbit: { far: 55, up: 14.5, from: 337, sweep: 36, aim: 6.6, fov: 43 },
  },
  {
    id: 'new-town', course: 'west', name: '서충주신도시', english: 'Seochungju New Town', kind: '도시',
    from: 5450, to: 5950, x: 392, z: -1267,
    lead: '일터와 집이 함께 자라는 충주의 새 도시',
    story: '충주기업도시와 첨단산업단지, 메가폴리스 세 산업단지를 품고 자라는 계획도시입니다. 넓은 길과 공원, 새 아파트가 들어서며 충주의 서쪽 풍경을 바꾸고 있습니다.',
    tip: '기업도시로에서 원앙길로 꺾으면 왼쪽으로 상가 간판이 이어집니다. 오른쪽 주차장을 지나면 코아루 더테라스 정류장이 보입니다.',
    best: '여름 · 노을', search: '서충주신도시',
    orbit: { far: 46, up: 25, from: 153, sweep: 32, aim: 6.5, fov: 48, shift: [-22, -26] },
  },
];

/** Worth a detour, though the courses do not pass them. */
export const NEARBY: { name: string; note: string; search: string }[] = [
  { name: '활옥동굴', note: '1922년에 문을 연 활석 광산이 빛과 호수의 동굴로 바뀐 곳. 방문 전 운영 여부를 확인하세요.', search: '활옥동굴' },
  { name: '악어봉', note: '충주호에 악어 떼가 모여든 듯한 풍경을 내려다보는 봉우리. 2024년 탐방로가 열렸습니다.', search: '악어봉' },
  { name: '수주팔봉', note: '달천을 따라 솟은 여덟 봉우리와 출렁다리. 드라마 촬영지로도 알려져 있습니다.', search: '수주팔봉' },
  { name: '비내섬', note: '가을이면 억새가 섬을 뒤덮는 남한강의 섬. 국가 내륙습지보호지역입니다.', search: '비내섬' },
  { name: '관아공원', note: '조선 시대 충주목 관아가 있던 자리. 동헌 청녕헌이 남아 있습니다.', search: '충주 관아공원' },
];

const byCourse = new Map<CourseKey, Place[]>();
export function placesOf(course: CourseKey) {
  let list = byCourse.get(course);
  if (!list) byCourse.set(course, (list = PLACES.filter((p) => p.course === course)));
  return list;
}

/** The place being passed right now. */
export const placeAt = (course: CourseKey, at: number) => placesOf(course).find((p) => at >= p.from && at <= p.to);

export const placeById = (id: string) => PLACES.find((p) => p.id === id);
