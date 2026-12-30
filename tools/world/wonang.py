"""Street-facing detail on the Wonang-gil leg of the west survey.

Choose tenants by road address AND name in the June 2026 Chungbuk file. A
business on floor n supplies a lower bound for storeys, not a measured height.
Style, unreported levels, order within a floor and shop widths are art direction.
"""

import json
import math

from shapely.affinity import affine_transform, scale, translate
from shapely.geometry import Point, shape


# Curate the building-name column separately from tenant names. There are also
# unit descriptions ("전부", "일부조리장") and variant spellings in that field.
TOWERS = {
    "원앙길 15": "이수타워",
    "원앙길 8-9": "비젼타워",
    "원앙길 8-13": "스타프라자",
    "원앙길 8-14": "더블유스퀘어원빌딩",
    "원앙4길 25": "청룡빌딩",
    "원앙4길 35": "해오름빌딩",
    "원앙5길 36": "중앙탑빌딩",
    "원앙9길 18-2": "센텀빌딩",
    "기업도시로 222": "서충주메디컬타워",
}


# Display names are abbreviated on narrow shop fascias. Prefix before / is the
# actual source label when it differs. Rank is left-to-right facing the building.
# A whole apartment development can have ONE address. Only show a sample of its
# ground-floor shops, not one tower containing all of the businesses.
BLOCKS = {
    "원앙길 7": ("brick", 3, "제주하르방해장국 중화마담 우가돈가 황소곱창"),
    "원앙길 9": ("ink", 2, "도축장인 푸라닭 삼산회관"),
    "원앙길 10": ("sand", 2, "마약생고기 임금님짬뽕 춘천호반닭갈비 새마을맥주"),
    "원앙길 15": ("glass", 3, "이마트24 마라야 클린세탁소 우주라이크 국대부대찌개 하오라이 신두꺼비식당 수"),
    "원앙길 17": ("slate", 3, "변검마라탕 오봉집 행복한우동가게 반올림피자샵 79네수육국밥&보쌈 뺑덕산더미오리"),
    "원앙길 25": ("sand", 3, "개성집 방가삼대얼큰한뼈해장국/방가삼대뼈해장국"),
    "원앙2길 22": ("brick", 3, "이름난순대의신 수가성"),
    "원앙길 8-5": ("brick", 3, "60계치킨 일등민물장어 식껍 진아구"),
    "원앙길 8-7": ("glass", 3, "갱생푸드 엘비스 돼지소잇소 준이네아구찜해물찜 더맛있는족발보쌈 또바기감자탕"),
    "원앙길 8-9": ("sand", 4, "곱깨비곱창 아메리칸버거 역전할머니맥주 기업도시비젼스터디카페24h/비젼스터디카페 라비앙로즈헤어살롱 서충주시즌아이PC 원당구클럽 인스타노래연습장"),
    "원앙길 8-13": ("slate", 4, "가장맛있는치킨 나는문어타코야끼 등촌샤브칼국수 놀작유앤아이미술학원/놀작유앤아이 위드축구센터 153복싱짐"),
    "원앙길 8-14": ("glass", 5, "투썸플레이스 본죽&비빔밥 복싱1997 3팝피씨 골프존파크"),
    "원앙9길 10": ("ink", 2, "담꾹 미친꽈배기 처갓집양념치킨 프랭크버거 두찜 무모한초밥"),
    "원앙9길 18-2": ("glass", 4, "서충주약국 다이소 리드인이안국어학원/리드인 설빙 탑조은의원 센텀입시학원 아룬샵"),
    "원앙9길 18-3": ("brick", 2, "도깨비반찬 두레통닭 도깨비밥상"),
    "원앙5길 2": ("sand", 2, "씨유충주기업도시/CU 노걸대가마삼겹감자탕/노걸대감자탕 청년피자"),
    "원앙5길 8": ("brick", 2, "가장맛있는족발 장바우본가 탐나는숯불구이 썸타는오징어"),
    "원앙5길 14": ("slate", 2, "고기살롱 봉구통닭 짠짜라노래연습장"),
    "원앙4길 17": ("sand", 2, "충주농협기업도하나로마트/하나로마트"),
    "원앙4길 21": ("ink", 4, "뚜레쥬르 인생김치찌개&냉면 아름다움에미친헤어 국있소 올탑스터디카페 필즈수학학원"),
    "원앙4길 23": ("glass", 4, "무공돈까스 필라테스탑 한결해동검도특공무술/한결해동검도 에스바디웰니스핏"),
    "원앙4길 25": ("sand", 4, "다솜동물병원 봉구스밥버거 문월 용전탑학원 황쌤영어학원"),
    "원앙5길 32": ("brick", 3, "총각네푸줏간 어식당 명객양꼬치"),
    "원앙4길 35": ("glass", 5, "현이찬방 나예아뜰리에 심플베이커리 크린토피아 그로브러닝 에프필아트 유토피아영수학원 점프윙스 정온유음악학원"),
    "원앙5길 36": ("slate", 3, "픽미픽미아이스 코코래빗 큰집닭강정 하빛꿈학원 잉글리시아이 뮤엠영어 마루한태권도"),
    "원앙4길 51": ("sand", 3, "지에스25/GS25 삼첩분식 빵꾸똥꾸/빵꾸똥꾸문구야 소리샘피아노 김쌤공부방"),
    "기업도시로 222": ("glass", 9, "이마트노브랜드/노브랜드 스시혼텐 롯데리아 파스쿠찌"),
}

# Town survey indices for stores that were too far from the road to pass
# the generic filter, or whose name was truncated ("이름난…" → "이름").
CORNERS = {"원앙길 8-9": 636, "원앙2길 22": 648, "원앙길 8-13": 635, "원앙길 8-14": 620, "원앙9길 18-2": 633, "원앙9길 18-3": 608}
# Front doors on a perpendicular side street instead of the nearest short wall.
SIDE = {"원앙길 8-9": -0.72, "원앙9길 10": -0.77, "원앙길 8-5": -0.72, "원앙길 8-7": -0.72, "원앙길 8-13": -0.72, "원앙길 8-14": -0.72}
TRADE = {
    "수": "retail", "우주라이크": "cafe", "하나로마트": "mart", "CU": "store", "GS25": "store",
    "이마트24": "store", "노브랜드": "mart", "투썸플레이스": "cafe", "파스쿠찌": "cafe",
    "뚜레쥬르": "cafe", "다이소": "retail", "올탑스터디카페": "study", "빵꾸똥꾸문구야": "mart",
    "서충주약국": "clinic", "에스바디웰니스핏": "study", "총각네푸줏간": "mart",
    "153복싱짐": "study", "픽미픽미아이스": "store",
    "비젼스터디카페": "study", "원당구클럽": "retail", "인스타노래연습장": "retail", "서충주시즌아이PC": "retail",
    "국있소": "food", "짠짜라노래연습장": "retail", "3팝피씨": "retail", "골프존파크": "retail",
}


def tenants(rows, selection, kind):
    result = []
    for tag in selection.split():
        source, _, label = tag.partition("/")
        label = label or source
        found = [row for row in rows if row[5].startswith(source)]
        if not found:
            raise ValueError(f"{rows[0][7]}: check the new records for {source}")
        # Some branches have both a head office entry and an entry with a floor.
        row = min(found, key=lambda s: int(s[8]) if s[8].isdigit() else 99)
        actual = int(row[8]) if row[8].isdigit() else 0
        activity = TRADE.get(label) or kind(row[5], row[9]) or "food"
        unit = [label, activity, actual or (2 if activity == "study" else 1)]
        if actual:
            unit.append(1)  # The displayed level is present in the business record.
        result.append(unit)
    return result


def fit(db, origin, footprint, avenue, clearance, inset=0.28, neighbour=None):
    """Fit a roof trace inside its parcel and behind the walkway, retaining its outline."""
    ox, oy = origin
    x, z = footprint.centroid.coords[0]
    query = """SELECT geometry_json FROM parcels WHERE geometry_crs=5186
      AND min_x<=? AND max_x>=? AND min_y<=? AND max_y>=? AND land_category='대'"""
    for (geom,) in db.execute(query, (x + ox, x + ox, oy - z, oy - z)):
        site = affine_transform(shape(json.loads(geom)), [1, 0, 0, -1, -ox, oy])
        if not site.contains(footprint.centroid) or site.area > 1300:
            continue
        room = site.buffer(-inset, join_style="mitre").difference(avenue.buffer(clearance))
        if neighbour is not None:
            room = room.difference(neighbour.buffer(0.45))
        # Keep the original outline and bearing where possible. Aerial traces can
        # extend over the street. Try recentering before reducing their size.
        if room.contains(footprint):
            return None
        for ratio in (1, 0.97, 0.94, 0.91, 0.88, 0.85, 0.82, 0.78, 0.74, 0.70):
            scaled = scale(footprint, ratio, ratio, origin="centroid")
            for step in range(1, 11):
                shaped = translate(scaled, (room.centroid.x - x) * step / 10, (room.centroid.y - z) * step / 10)
                if room.contains(shaped):
                    return shaped
        raise ValueError(f"Check setback of building at {x:.0f}, {z:.0f}")


def detail(j, rows, route, shapes, db, shops, adds, amend, kind):
    records = {}
    for row in rows:
        records.setdefault(row[7], []).append(row)
    by_address = {v[3]: i for i, v in shops.items()}
    outlines = []
    houses = j["houses"]

    def align(i, margin, **constraints):
        new = fit(db, j["origin"], shapes[i], route, margin, **constraints)
        if new is not None:
            pins = [round(v, 2) for pair in list(new.exterior.coords)[:-1] for v in pair]
            outlines.append([i, *pins])
            shapes[i] = new
            return True
        return False

    for street, (finish, storeys, selection) in BLOCKS.items():
        address = "중앙탑면 " + street
        source = records[address]
        i = CORNERS.get(street, by_address.get(address))
        if i is None or (street in CORNERS and (i != source[0][11] or i in shops)):
            raise ValueError("Check roof match: " + street)
        x, z = source[0][3:5]
        title = TOWERS.get(street, "")
        if title and not any(row[10] == title for row in source):
            raise ValueError(f"Check building name at {address}: {title}")
        units = tenants(source, selection, kind)
        levels = max(storeys, max(unit[2] for unit in units))
        height = round(4.25 + (levels - 1) * 3.45, 2)
        if i < len(houses):
            amend(i, 3, height, title)
            if street in {"원앙길 7", "원앙길 9", "원앙길 15", "원앙길 17", "원앙길 25", "원앙2길 22"}:
                margin = 10.55 if i == 474 else 8.55
            elif street.startswith(("원앙4길", "원앙5길")):
                margin = 11.65
            else:
                margin = 8.5
            align(i, margin)
            centre = shapes[i].centroid
        else:
            item = adds[i - len(houses)]
            item[5] = round(height, 1)
            if title:
                item[7] = title
            if street == "기업도시로 222":
                # One commercial tower, not the old landmark in the carriageway
                # plus a separate strip of shops. Use the 25.7 by 35 m site.
                item[:] = [375.3, -1175.8, -0.715, 22.5, 28, item[5], 3, title]
            centre = Point(*item[:2])
        nearest = route.interpolate(route.project(centre))
        bearing = SIDE.get(street, math.atan2(nearest.x - centre.x, nearest.y - centre.y))
        shops[i] = [i, round(x), round(z), address, round(bearing, 3), units, finish]
    # Non-shop neighbours along the side streets. Keep 505 clear of both
    # the road and the other house on its parcel. 622 used to clip 633.
    for i in (476, 478, 505, 622, 646):
        inset = 1.0 if i in (478, 646) else 0.28
        neighbour = shapes[484] if i == 505 else None
        if align(i, 10.0 if i == 476 else 8.5, inset=inset, neighbour=neighbour):
            amend(i, houses[i]["kind"], houses[i]["height"])
    return outlines
