import { COURSES, COURSE_NAMES, type CourseKey } from '../game/route';
import { loadPack } from '../world/pack';
import { saveBlob } from './keepsake';

const round = (list: ArrayLike<number>) => Array.from(list, (v) => Math.round(v * 10) / 10);

/** Offer the adapted map database of a course as plain JSON, as the ODbL asks. */
export async function downloadMapData(course: CourseKey) {
  const pack = await loadPack(new URL(`world/${course}/base.bin`, document.baseURI).href),
    data = {
      name: COURSE_NAMES[course][2],
      licence: 'ODbL-1.0 (map features © OpenStreetMap contributors, Overture Maps Foundation)',
      note: '좌표는 미터 단위입니다. 동쪽 = origin[0] + x, 북쪽 = origin[1] - z (EPSG:5186), 높이는 해발 미터입니다.',
      origin: COURSES[course].origin,
      route: round(pack.path),
      facilities: pack.route,
      buildings: pack.houses.map((h) => ({
        kind: h.kind,
        height: h.height,
        name: h.label || undefined,
        inferred: h.inferred,
        adjusted: h.adjusted,
        frontage: h.frontage,
        ring: round(h.ring),
      })),
      roads: pack.lanes.map((l) => ({
        kind: l.kind,
        width: l.width,
        bridge: l.bridge || undefined,
        tunnel: l.tunnel || undefined,
        name: l.name || undefined,
        line: round(l.points),
      })),
      areas: pack.patches.map((p) => ({ kind: p.kind, ring: round(p.ring) })),
      addressSource: '소상공인시장진흥공단 상가정보 2026년 6월. 상호는 일부 축약. tenants 배열은 상호, 업종, 층, 층 정보 출처 순입니다. 네 번째 값이 1이면 등록 층이고 그 외에는 추정입니다. 외관과 보완한 건물은 추정이며 adjusted는 필지와 보행로에 맞게 보정한 윤곽입니다.',
      gardenCandidates: pack.gardens.map(([x, z, bearing, length, name]) => ({ x, z, bearing, length, name })),
      landUseSource: '국토교통부 토지특성정보 2026-05-13, Gorani 충주시 필지 자료를 단순화한 경관 참고용 도형',
      landUse: pack.lots.map((p) => ({ use: p.use, flat: p.flat, ring: round(p.ring) })),
      water: pack.water.map((w) => ({ level: w.level, rings: w.rings.map(round) })),
      places: pack.places,
    };
  saveBlob(new Blob([JSON.stringify(data)], { type: 'application/json' }), `chungju-${course}-map.json`);
}
