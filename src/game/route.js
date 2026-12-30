import { CatmullRomCurve3, MathUtils, Vector3 } from 'three';

const { euclideanModulo, lerp, smoothstep } = MathUtils;

import lakeData from '../data/lake.json';
import riverData from '../data/river.json';
import spaData from '../data/spa.json';
import westData from '../data/west.json';

export const COURSE_DATA = {
  lake: lakeData,
  river: riverData,
  spa: spaData,
  west: westData,
};

export const COURSES = COURSE_DATA;

export const courseLength = (i) => (COURSES[i].path.length / 3) * 5;

export const courseStops = (i) =>
  COURSES[i].stops.map(([e, t, n]) => ({
    start: e,
    name: t,
    detail: n,
  }));

export const coursePoints = (i) => {
  const e = COURSES[i].path;
  return Array.from(
    {
      length: e.length / 6,
    },
    (t, n) => [e[6 * n], e[6 * n + 2]],
  );
};

export const ROAD_STYLES = {
  school: [3.05, 0.36, 0.14],
  city: [3.1, 0.44, 0.15],
  business: [3.35, 0.55, 0.25],
  park: [3.2, 0.61, 0.15],
  avenue: [3.3, 0.58, 0.35],
  valley: [3.2, 0.71, 0.1],
  lake: [3.15, 0.8, 0.1],
  mountain: [3.05, 0.5, 0.1],
  arterial: [3.5, 1.3, 0.74],
  ramp: [3.25, 0.68, 0.1],
  village: [2.95, 0.44, 0.08],
  spring: [3, 0.42, 0.1],
  cherry: [3.1, 0.54, 0.1],
};

export function isUrbanStyle(i) {
  return ['school', 'city', 'business', 'park', 'avenue', 'spring'].includes(i);
}

export function buildProfiles(i, e) {
  const t = [],
    n = i.sections;
  let r = n.length - 1;
  for (let a = 0; a < e; a++) {
    n[(r + 1) % n.length][0] === a && (r = (r + 1) % n.length);
    const [o, s, f, c, u] = n[r],
      l = n[(r + 1) % n.length],
      h = n[(r - 1 + n.length) % n.length],
      p = euclideanModulo(a - o, e),
      v = euclideanModulo(l[0] - a, e),
      g = p < v ? h : l,
      [d, m, w] = ROAD_STYLES[u],
      [P, b, x] = ROAD_STYLES[g[4]],
      y = g[2] === f ? 21 : Math.min(64, 31 + 10 * Math.abs(f - g[2])),
      X = 0.5 * (1 - smoothstep(Math.min(p, v), 0, y)),
      k = lerp(w, x, X),
      S = lerp(m, b, X),
      T = lerp(w + d * f + m, x + P * g[2] + b, X),
      H = i.spans.find(([N, j]) => a >= N && a < j),
      z = H && (H[2] === 'tunnel' || H[2] === 'pass') ? smoothstep(Math.min(a - H[0], H[1] - a), 0, 10) : 0;
    t.push({
      name: s,
      style: u,
      lanes: f,
      speed: c,
      median: k,
      shoulder: S,
      lane: lerp(d, P, X),
      half: T,
      span: H,
      tunnel: z,
    });
  }
  return t;
}

export function innerLane(i) {
  return i.median + i.lane * 0.5;
}

export function outerLane(i) {
  return Math.max(innerLane(i), i.half - i.shoulder - i.lane * 0.5);
}

export function nearestLane(i, e) {
  const t = innerLane(i),
    n = Math.max(0, Math.round((e - t) / i.lane));
  return Math.min(t + n * i.lane, outerLane(i));
}

export class MapRoute {
  key;
  data;
  length;
  points;
  tangents;
  curvature;
  profiles;
  counter = new Map();
  cornerSpeed;
  constructor(e) {
    this.key = e;
    const t = (this.data = COURSES[e]),
      n = (this.length = courseLength(e)),
      r = Array.from(
        {
          length: n / 5,
        },
        (o, s) => new Vector3().fromArray(t.path, s * 3),
      ),
      a = new CatmullRomCurve3(r, true);
    ((this.points = Array.from(
      {
        length: n,
      },
      (o, s) => a.getPoint(s / n),
    )),
      (this.tangents = this.points.map((o, s) =>
        this.points[(s + 2) % n]
          .clone()
          .sub(this.points[(s + n - 2) % n])
          .normalize(),
      )),
      (this.curvature = this.tangents.map((o, s) => {
        const f = this.tangents[(s + 3) % n],
          c = this.tangents[(s + n - 3) % n];
        return ((f.z - c.z) * o.x - (f.x - c.x) * o.z) / 6;
      })),
      (this.profiles = buildProfiles(t, n)));
    for (const [o, s] of t.ramps ?? []) {
      const f = [];
      for (let l = 0; l < s.length; l += 2) {
        const h = this.points[o + (l / 2) * 5].clone();
        ((h.x += s[l]), (h.z += s[l + 1]), f.push(h));
      }
      const c = new CatmullRomCurve3(f, false),
        u = (f.length - 1) * 5;
      for (let l = 0; l <= u; l++)
        this.counter.set(l + o, {
          point: c.getPoint(l / u),
          forward: l === 0 || l === u ? this.tangents[o + l] : c.getTangent(l / u),
        });
    }
    this.cornerSpeed = Float32Array.from(this.curvature, (o) =>
      Math.min(50, Math.sqrt(7 / Math.max(1e-4, Math.abs(o)))),
    );
    for (let o = 2 * n - 1; o >= 0; o--) {
      const s = o % n;
      this.cornerSpeed[s] = Math.min(this.cornerSpeed[s], Math.sqrt(this.cornerSpeed[(s + 1) % n] ** 2 + 12));
    }
  }
  index(e) {
    return Math.floor(euclideanModulo(e, this.length));
  }
  at(e) {
    return this.profiles[this.index(e)];
  }
}

export function mapLinks(i, e) {
  const [t, n] = COURSES[i].locations[e],
    r = 6378137,
    a = Math.PI / 180,
    o = r * t * a,
    s = r * Math.asinh(Math.tan(n * a));
  return {
    lat: n,
    lon: t,
    naver: 'https://map.naver.com/p?c=' + o.toFixed(2) + ',' + s.toFixed(2) + ',17,0,0,0,dh',
    google: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(n + ',' + t),
  };
}

export function downloadMapData() {
  const i = URL.createObjectURL(
      new Blob([JSON.stringify(COURSE_DATA)], {
        type: 'application/json',
      }),
    ),
    e = document.createElement('a');
  ((e.download = 'Chungju-Roads-ODbL.json'),
    (e.href = i),
    e.click(),
    setTimeout(() => URL.revokeObjectURL(i), 2e3));
}

export const SIGHT_RANGES = {
  west: [
    [6200, 137, '서충주도서관'],
    [137, 265, '중앙탑초등학교'],
    [355, 563, '중앙탑중학교'],
    [3690, 4040, '생활체육공원'],
  ],
  lake: [
    [21759, 25, '충주댐 인증센터'],
    [1077, 1250, '충주댐'],
    [7475, 7625, '마즈막재'],
  ],
  river: [
    [0, 528, '탄금호국제조정경기장'],
    [810, 1113, '충주박물관'],
    [1113, 1315, '칠층석탑'],
    [4900, 5345, '탄금대교'],
  ],
  spa: [
    [151, 276, '시외버스정류소'],
    [370, 539, '물탕공원'],
  ],
};

export function makeSight(i, e) {
  if (e === '충주댐')
    return {
      name: e,
      point: new Vector3(2336, 127, -2140),
      width: 353,
      camera: new Vector3(2040, 178, -2356),
    };
  if (e === '생활체육공원')
    return {
      name: e,
      point: new Vector3(-550, 148, -75),
      width: 135,
      camera: new Vector3(-469, 171, -87),
    };
  if (e === '탄금대교') {
    const p = new Vector3().fromArray(COURSES.river.path, 3930);
    return (
      (p.y += 12),
      {
        name: e,
        point: p,
        width: 272,
      }
    );
  }
  const t = COURSES[i].buildings.find((p) => p[8] === e);
  if (!t) return;
  const [n, r, a, o, s, f, c] = t,
    u = new Vector3(n, r + c * 0.51, a),
    l = f * 0.48 + Math.max(14, Math.min(90, s * 0.98)),
    h = u.clone().add(new Vector3(Math.sin(o + 0.27) * l, Math.min(19, l * 0.29), Math.cos(o + 0.27) * l));
  return (
    e === '칠층석탑' && ((u.y += 2.1), h.lerpVectors(u, h, 1.3), (h.y += 1.6)),
    e === '물탕공원' && ((u.y -= 1), (h.y += 3)),
    {
      name: e,
      point: u,
      width: Math.max(s, c * (e === '칠층석탑' ? 1.59 : 1.23)),
      camera: h,
    }
  );
}

export const sightCache = {};

export function sightAt(i, e) {
  if (!i) return;
  const t = i.index(e),
    n = SIGHT_RANGES[i.key].find(([a, o]) => (a <= o ? t >= a && t < o : t >= a || t < o));
  if (!n) return;
  const r = n[2];
  return (sightCache[r] ??= makeSight(i.key, r));
}

export const LOOP = 6e3;

export let routeLength = LOOP;

export let mapRoute;

export const COURSE_NAMES = {
  lake: ['충주호', '호수와 산길', 'Chungju Lake'],
  river: ['탄금호', '완만한 강변길', 'Tangeum Lake'],
  spa: ['수안보', '굽이치는 산길', 'Suanbo'],
  west: ['서충주', '신도시 일주', 'West Chungju'],
};

export const LOOP_STOPS = {
  lake: [
    {
      start: 0,
      name: '충주댐 입구',
      detail: '댐과 수문',
    },
    {
      start: 680,
      name: '충주나루',
      detail: '선착장과 유람선',
    },
    {
      start: 1800,
      name: '계명산 숲길',
      detail: '소나무와 굽잇길',
    },
    {
      start: 2850,
      name: '충주호 횡단교',
      detail: '수평선 너머로',
    },
    {
      start: 3670,
      name: '호반터널',
      detail: '터널 조명과 울림',
    },
    {
      start: 4250,
      name: '심항산 전망대',
      detail: '호숫가 정자',
    },
    {
      start: 4910,
      name: '종댕이길',
      detail: '숲속 출렁다리',
    },
    {
      start: 5430,
      name: '충주 사과길',
      detail: '호반 사과밭',
    },
  ],
  river: [
    {
      start: 0,
      name: '중앙탑공원',
      detail: '탑평리 칠층석탑',
    },
    {
      start: 680,
      name: '탄금호 조정장',
      detail: '수상 레인과 보트',
    },
    {
      start: 1510,
      name: '남한강 물길',
      detail: '호숫가 굽잇길',
    },
    {
      start: 2270,
      name: '창동리',
      detail: '강변 숲길',
    },
    {
      start: 2850,
      name: '탄금호 강변교',
      detail: '수면 위 다리',
    },
    {
      start: 3670,
      name: '하방 습지',
      detail: '낮은 물가',
    },
    {
      start: 4450,
      name: '탄금공원',
      detail: '강변 산책로',
    },
    {
      start: 5330,
      name: '탄금대 가는 길',
      detail: '강변을 따라',
    },
  ],
  spa: [
    {
      start: 0,
      name: '수안보 온천',
      detail: '온천천변길',
    },
    {
      start: 680,
      name: '벚꽃길',
      detail: '분홍빛 가로수',
    },
    {
      start: 1420,
      name: '석문천 계곡',
      detail: '산자락 오르막',
    },
    {
      start: 2180,
      name: '포암산 자락',
      detail: '전망 굽잇길',
    },
    {
      start: 2940,
      name: '송림 고갯길',
      detail: '숲속 연속 커브',
    },
    {
      start: 3670,
      name: '월악터널',
      detail: '산 아래 터널',
    },
    {
      start: 4430,
      name: '미륵리',
      detail: '미륵대원지 방면',
    },
    {
      start: 5430,
      name: '물탕공원 앞',
      detail: '온천 마을',
    },
  ],
  west: [
    {
      start: 0,
      name: '서충주도서관',
      detail: '도서관 앞 대로',
    },
    {
      start: 480,
      name: '원앙길',
      detail: '카페와 상가',
    },
    {
      start: 1220,
      name: '용전리',
      detail: '아파트 단지',
    },
    {
      start: 2100,
      name: '국민체육센터',
      detail: '공원 가로수길',
    },
    {
      start: 2810,
      name: '기업도시로',
      detail: '도심 직선 구간',
    },
    {
      start: 3570,
      name: '첨단산업단지',
      detail: '공장과 물류센터',
    },
    {
      start: 4480,
      name: '신도시 외곽',
      detail: '들판과 낮은 언덕',
    },
    {
      start: 5390,
      name: '서충주 주거지',
      detail: '단지와 가로등',
    },
  ],
};

export const CROSSINGS = [380, 1190, 2050, 2750, 3500, 4400, 5350];

export let courseKey = 'lake';

export let stops = LOOP_STOPS[courseKey];

export const wrap = (i) => MathUtils.euclideanModulo(i, routeLength);

export function stopIndex(i) {
  const e = wrap(i);
  for (let t = stops.length - 1; t > 0; t--) if (e >= stops[t].start) return t;
  return 0;
}

export const LAKE_XZ = [
  [950, 0],
  [950, -175],
  [950, -265],
  [878, -400],
  [770, -470],
  [580, -510],
  [445, -645],
  [310, -835],
  [80, -930],
  [-130, -905],
  [-285, -810],
  [-395, -810],
  [-530, -955],
  [-715, -990],
  [-830, -870],
  [-780, -670],
  [-825, -545],
  [-940, -400],
  [-940, -160],
  [-940, 150],
  [-940, 450],
  [-940, 720],
  [-940, 1e3],
  [-940, 1260],
  [-940, 1380],
  [-815, 1480],
  [-595, 1350],
  [-450, 1070],
  [-300, 935],
  [-140, 905],
  [25, 980],
  [240, 960],
  [405, 790],
  [565, 675],
  [715, 615],
  [850, 510],
  [915, 390],
  [930, 270],
  [950, 150],
  [950, 75],
];

export const LAKE_Y = [
  [0, 10],
  [320, 10],
  [780, 15],
  [1320, 9],
  [1630, 13],
  [2230, 65],
  [2850, 20],
  [3670, 20],
  [4250, 40],
  [4610, 31],
  [4960, 34],
  [5610, 10],
  [LOOP, 10],
];

export const RIVER_XZ = [
  [690, 400],
  [690, 120],
  [685, -160],
  [640, -510],
  [560, -890],
  [395, -1190],
  [160, -1340],
  [-120, -1320],
  [-420, -1160],
  [-630, -875],
  [-715, -560],
  [-718, -240],
  [-700, 90],
  [-620, 460],
  [-475, 760],
  [-250, 1100],
  [0, 1290],
  [265, 1280],
  [489, 1100],
  [630, 800],
  [685, 590],
];

export const SPA_XZ = [
  [970, 255],
  [970, -5],
  [915, -182],
  [790, -302],
  [815, -488],
  [925, -675],
  [887, -854],
  [694, -915],
  [470, -835],
  [238, -860],
  [87, -1027],
  [-90, -1100],
  [-284, -1022],
  [-361, -858],
  [-501, -737],
  [-745, -738],
  [-953, -610],
  [-991, -395],
  [-865, -227],
  [-696, -145],
  [-660, 30],
  [-775, 183],
  [-859, 365],
  [-807, 578],
  [-661, 723],
  [-436, 731],
  [-295, 639],
  [-139, 704],
  [-19, 899],
  [185, 949],
  [385, 836],
  [570, 775],
  [764, 791],
  [926, 684],
  [966, 496],
];

export const RIVER_Y = [
  [0, 5],
  [1310, 5],
  [1730, 12],
  [2070, 7],
  [2430, 16],
  [2850, 9],
  [3670, 9],
  [4030, 5],
  [5080, 5],
  [5570, 14],
  [6e3, 5],
];

export const SPA_Y = [
  [0, 9],
  [550, 9],
  [1010, 13],
  [1460, 21],
  [2030, 79],
  [2380, 104],
  [2870, 58],
  [3250, 84],
  [3670, 64],
  [4250, 39],
  [4580, 30],
  [4980, 37],
  [5470, 9],
  [6e3, 9],
];

export function buildLoop(i, e) {
  const t = new CatmullRomCurve3(
    i.map(([u, l]) => new Vector3(u, 0, l)),
    true,
  );
  t.arcLengthDivisions = Math.ceil((LOOP * 4) / i.length) * i.length;
  const n = [0],
    r = [e[0][1]];
  let a = 0;
  for (let u = 1; u <= LOOP; u++) {
    u > e[a + 1][0] && a++;
    const [l, h] = e[a],
      [p, v] = e[a + 1],
      g = MathUtils.lerp(h, v, MathUtils.smoothstep(u, l, p));
    (n.push(n[u - 1] + Math.sqrt(1 - (g - r[u - 1]) ** 2)), r.push(g));
  }
  const o = n[LOOP] / t.getLength(),
    s = n.slice(0, LOOP).map((u, l) =>
      t
        .getPointAt(u / n[LOOP])
        .multiplyScalar(o)
        .setY(r[l]),
    ),
    f = s.map((u, l) =>
      s[wrap(l + 1)]
        .clone()
        .sub(s[wrap(l - 1)])
        .normalize(),
    ),
    c = f.map((u, l) => {
      const h = f[wrap(l + 10)],
        p = f[wrap(l - 10)];
      return ((h.z - p.z) * u.x - (h.x - p.x) * u.z) / 20;
    });
  return {
    points: s,
    tangents: f,
    curvature: c,
  };
}

export const WEST_XZ = [
  [798, 0],
  [798, -210],
  [798, -446],
  [758, -633],
  [642, -738],
  [455, -765],
  [235, -765],
  [40, -766],
  [-165, -763],
  [-300, -795],
  [-541, -804],
  [-686, -724],
  [-748, -578],
  [-748, -310],
  [-748, -55],
  [-748, 120],
  [-742, 351],
  [-684, 519],
  [-515, 646],
  [-320, 705],
  [-108, 707],
  [109, 746],
  [272, 842],
  [478, 871],
  [640, 812],
  [757, 689],
  [798, 478],
  [798, 263],
];

export const WEST_Y = [
  [0, 14],
  [2040, 14],
  [2490, 17],
  [3550, 17],
  [4160, 13],
  [4470, 13],
  [4880, 29],
  [5390, 14],
  [LOOP, 14],
];

export const LOOPS = {
  west: buildLoop(WEST_XZ, WEST_Y),
  lake: buildLoop(LAKE_XZ, LAKE_Y),
  river: buildLoop(RIVER_XZ, RIVER_Y),
  spa: buildLoop(SPA_XZ, SPA_Y),
};

export let road = LOOPS.lake;

export function selectRoute(i, e = false) {
  (courseKey === i && !!mapRoute === e) ||
    ((mapRoute = e ? new MapRoute(i) : undefined),
    (courseKey = i),
    (routeLength = mapRoute?.length ?? LOOP),
    (road = mapRoute ?? LOOPS[i]),
    (stops = mapRoute ? courseStops(i) : LOOP_STOPS[i]));
}

export function loopPoints(i) {
  return LOOPS[i].points.filter((e, t) => t % 10 === 0).map(({ x: e, z: t }) => [e, t]);
}

export function inTunnel(i) {
  if (mapRoute) return mapRoute.at(i).tunnel > 0;
  const e = wrap(i);
  return (courseKey === 'lake' || courseKey === 'spa') && e >= 3670 && e < 4250;
}

export function roadFrame(i, e = false) {
  const t = wrap(i),
    n = Math.floor(t),
    r = (n + 1) % routeLength,
    a = e ? mapRoute?.counter.get(n) : null,
    o = e ? mapRoute?.counter.get(r) : null,
    s = (a?.point ?? road.points[n]).clone().lerp(o?.point ?? road.points[r], t - n),
    f = (a?.forward ?? road.tangents[n])
      .clone()
      .lerp(o?.forward ?? road.tangents[r], t - n)
      .normalize(),
    c = new Vector3(-f.z, 0, f.x).normalize();
  return {
    position: s,
    forward: f,
    right: c,
  };
}
