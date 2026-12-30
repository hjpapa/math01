"""Join the Chungju address snapshot to the pinned CJ02 survey and write game frontages.

Run at the root, after npm ci. See tools/README.md for input files.
Manual building corrections and campus exceptions are scoped to this survey.
"""

import argparse
import collections
import csv
import json
import math
import re
import sqlite3
import subprocess
from pathlib import Path

import numpy as np
from pyproj import Transformer
from scipy.spatial import cKDTree
from shapely.affinity import affine_transform
from shapely.geometry import LineString, Point, Polygon, shape
from shapely.prepared import prep
from shapely.strtree import STRtree

import wonang

ROOT = Path(__file__).resolve().parents[2]
ts = Transformer.from_crs("EPSG:4326", "EPSG:5186", always_xy=True)
keys = ("west", "spa", "lake", "river")
COUNTS = {"west": 1293, "spa": 182, "lake": 11272, "river": 2598}


def load(key):
    data = subprocess.check_output(["node", "tools/world/survey.mjs", key], cwd=ROOT)
    j = json.loads(data)
    if len(j["houses"]) != COUNTS[key]:
        raise ValueError(f"Review building corrections for the new {key} survey")
    p = np.array(j["path"]).reshape(-1, 3)[:, ::2]
    return j, p, cKDTree(p)


def boundary(db, ox, oy, x, z):
    # Work with the apartment boundary containing the selected point.
    query = """SELECT geometry_json FROM parcels WHERE geometry_crs=5186
        AND min_x<=? AND max_x>=? AND min_y<=? AND max_y>=?"""
    for (geom,) in db.execute(query, (x + ox, x + ox, oy - z, oy - z)):
        poly = affine_transform(shape(json.loads(geom)), [1, 0, 0, -1, -ox, oy])
        if poly.contains(Point(x, z)):
            return prep(poly.buffer(-1.2))
    raise ValueError("Missing apartment parcel")


def loadcsv(shops):
    with open(shops, encoding="utf-8-sig", newline="") as f:
        for row in csv.DictReader(f, delimiter=","):
            if row["시군구명"] != "충주시":
                continue
            yield [
                row["상호명"],
                row["지점명"],
                row["도로명주소"].split("충주시 ")[-1],
                row["층정보"],
                row["상권업종소분류명"],
                row["건물명"],
                *ts.transform(float(row["경도"]), float(row["위도"])),
            ]


def points(j, p, tr, businesses):
    ox, oy = j["origin"]
    rows = []
    hs = j["houses"]
    shapes = [Polygon(np.array(h["ring"]).reshape(-1, 2)).buffer(0) for h in hs]
    st = STRtree(shapes)
    for name, branch, address, fl, cate, bn, e, n in businesses:
        x = e - ox
        z = oy - n
        gap, id = tr.query([x, z])
        if gap > 140:
            continue
        pt = Point(x, z)
        bid = st.nearest(pt)
        s = shapes[bid]
        d = s.distance(pt)
        h = hs[bid]
        v = p[id] - p[id - 1] if id > 0 else p[1] - p[0]
        side = "R" if np.dot([x, z] - p[id], [-v[1], v[0]]) > 0 else "L"
        rows.append(
            [
                int(id * 5),
                side,
                int(round(gap)),
                round(x, 1),
                round(z, 1),
                name,
                branch,
                address,
                fl,
                cate,
                bn,
                int(bid),
                round(d, 1),
                h["kind"],
                h["height"],
            ]
        )
    return sorted(rows)


def rect(x, z, a, w, d):
    c, s = math.cos(a), math.sin(a)
    return Polygon(
        [
            (x + u * w * c / 2 + v * d * s / 2, z - u * w * s / 2 + v * d * c / 2)
            for u, v in ((1, 1), (-1, 1), (-1, -1), (1, -1))
        ]
    )


def kind(n, c):
    # Select public storefronts legible from the road, then group by activity.
    if re.search(
        "법무|부동산|온라인|대리업|대행|통신.*업|컨설팅|유흥|주점|다단계|담배|복권|종합|성인|보험|기획|임대|인력|조명|동물보호|장례|협회|문서|세무|출장|직업|기계|교습소|공부방|무속|개발|청소|물류|디자인업|기간산업|창고|단체|도로|운송|매매|공인중개|건설|건축|벌이|시공|무역|제조|비영리|호프|인력|공사|기타 개인|노래방|수리업|안마|파견|피부 관리|점집|경영|기타 교육|;|광고",
        c + n,
    ):
        return ""
    if re.search("주유소|LPG충전", n + c):
        return "fuel"
    if re.search("농협|하나로마트", n):
        return "mart"
    if re.search("병원|의원|약국|안경|한의|의료|치과", c + n):
        return "clinic"
    if re.search("약국|수련|펜션|여관|모텔|호텔|리조트|민박|숙박|게스트하우스", c + n):
        return "stay"
    if re.search("편의점", c) or re.search("씨유충주|지에스25|이마트24|세븐일레븐", n):
        return "store"
    if re.search("카페|도넛|커피|제과|베이커리|디저트", c + n):
        return "cafe"
    if re.search(
        "마트|식료품|편의점|매점|상회|슈퍼|반찬|과일|채소|정육|특산|공판장|문구|방앗간|농산물|꽃집|책|서점|요리|수퍼",
        c + n,
    ):
        return "mart"
    if re.search("학원|교습|태권도|미술|음악|독서실|피아노|보습|검도|에듀|피트니스|필라테스", c + n):
        return "study"
    if re.search("술집|맥주|포차|와인|단란|마사지|유통|면세|주식회사|전자상거래", n + c):
        return ""
    if re.search(
        "한식|국밥|분식|중국집|보쌈|찌개|해산물|회/|일식|숯불|식당|해장|수산|냉면|치킨|라멘|국수|칼국수|피자|마라탕|탕/|떡볶이|오리|버거|곱창|감자탕|구이|한정식|뷔페|경양식|김밥|족발|백반|만두|매운탕|돈까스|어탕|두부|샤브|돈가스|순대|빵|음식|양꼬치|본가|막국수",
        n + c,
    ):
        return "food"
    if re.search("타이어|자동차|카센터|철물|세차|카센타|정비", n + c):
        return "auto"
    if re.search(
        "미용실|골프|이발|헤어|안경|화원|세탁|이용원|빨래|자전거|의류|신발|가구|전자|사우나|가든|농원|낚시|정원|천온천|사진|가게|모자|의복|체험|관광센터|사진관|화장품|열쇠|주방",
        n + c,
    ):
        return "retail"
    return ""


def shorten(n):
    for a, b in [
        ("빵꾸똥꾸문구야충주시티", "빵꾸똥꾸 문구야"),
        ("충주농협기업도하나로마트", "하나로마트"),
        ("메가엠지씨커피", "메가MGC커피"),
        ("씨유충주", "CU 충주"),
        ("지에스25", "GS25"),
        ("지에스이십오", "GS25"),
        ("충주농업협동조합충주농협탄금한우타운", "탄금한우타운"),
        ("수안보농협하나로마트", "수안보농협 하나로마트"),
        ("중앙탑피아노드럼음악학원", "중앙탑피아노"),
        ("이지더원", "EG the1"),
        ("주식회사", ""),
        ("충주농협하나로마트탄금점", "하나로마트 탄금점"),
    ]:
        n = n.replace(a, b)
    for prefix in [
        "GS25",
        "CU ",
        "세븐일레븐",
        "이마트24",
        "메가MGC커피",
        "뚜레쥬르",
        "파리바게뜨",
        "교촌치킨",
        "BBQ",
        "이디야커피",
        "컴포즈커피",
        "푸라닭",
        "투썸플레이스",
        "본죽",
        "올리브영",
    ]:
        if n.startswith(prefix):
            return prefix.strip()
    if any(v in n for v in [";", "외1", "이마트노브랜드"]):
        return n.split(";")[0]
    if not re.match("^서?충주", n):
        n = re.split(
            "서?충주기업도시|서충주|충주연수|충주안림|충주원앙|충주시내|충주신도시|충주금릉|충주시티|충주점$|충주본점|기업도시점|충주금봉|충주$|연수점$|안림점$|충주파라뷰",
            n,
        )[0]
    return n.strip()


def choose(rows):
    # Prefer lower floors and short street-facing signs on crowded buildings.
    out = []
    seen = set()
    for r in rows:
        n = shorten(r[5])
        t = kind(r[5], r[9])
        n = {
            "이마트노브랜드충주중앙탑점": "노브랜드",
            "위담충주위담통합병원": "충주위담통합병원",
            "짬뽕관충주신": "짬뽕관",
            "한양화로충주신": "한양화로",
            "비타민안경，콘택트": "비타민안경",
            "월상339조이": "월상339",
            "아름다움에미친헤어": "아름다움에 미친헤어",
        }.get(n, n)
        if n in [
            "더청담",
            "이름",
            "엠푸드",
            "갱생푸드",
            "정성푸드",
            "글로벌",
            "이마트노브랜드충주중앙탑점",
            "엘비스",
            "제이앤디코퍼레이션",
            "이도령",
            "아싸플레이",
            "새재산업",
            "에이블에이치앤피",
        ]:
            continue
        if not t or len(n) < 2 or len(n) > 13 or n in seen:
            continue
        if t == "stay" and r[2] > 100:
            continue
        fl = int(r[8][0]) if r[8] and r[8][0] in "123456789" else 2 if t == "study" else 1
        priority = ["fuel", "store", "clinic", "mart", "stay", "cafe", "food", "auto", "study", "retail"].index(t)
        if t == "store" and n.startswith("이마트24") and len(rows) > 6:
            priority = 4
        out.append((priority + (fl - 1) * 3 - len(r[8]) + (len(n) > 8) * 2, n, t, fl))
        seen.add(n)
    out.sort()
    return [[n, t, fl] for _, n, t, fl in out]


def garden_strips(k, survey, path, tree, gap, houses, places, towers):
    """Plant insides of park or apartment boundaries. Keep paths and driveways open."""
    lots = json.loads((ROOT / "src" / "data" / "land" / (k + ".json")).read_text())
    plots = [row for row in lots if row[0] in ("residence", "park")]
    if not plots:
        return []
    occupied = STRtree(houses + places)
    roads = [
        (LineString(np.array(lane["points"]).reshape(-1, 2)), lane["width"])
        for lane in survey["lanes"]
        if not lane["tunnel"] and len(lane["points"]) >= 4
    ]
    streets = STRtree([road for road, _ in roads])
    registered = set()
    result = []
    for kind, _, *ring in plots:
        lot = Polygon(np.array(ring).reshape(-1, 2) / 2).buffer(0)
        names = collections.Counter(label for point, label in towers if lot.contains(point))
        outline = lot.buffer(-1.6, join_style="mitre")
        if outline.is_empty:
            continue
        stretches = []
        for part in outline.geoms if outline.geom_type == "MultiPolygon" else [outline]:
            corners = list(part.exterior.coords)
            for a, b in zip(corners, corners[1:]):
                line = LineString([a, b])
                if line.length < 9:
                    continue
                # Keep the side facing the driven road. Reject stretches that run into it.
                n = math.ceil(line.length / 2.8)
                last = None
                for step in range(n + 2):
                    p = line.interpolate(min(1, step / n), normalized=True)
                    d, at = tree.query(p.coords[0])
                    if (
                        step <= n
                        and gap(at) + 2.9 < d < gap(at) + 32
                        and not len(occupied.query(p.buffer(2.5), predicate="intersects"))
                        and all(
                            roads[i][0].distance(p) > roads[i][1] * 0.5 + 1.65 for i in streets.query(p.buffer(13))
                        )
                    ):
                        if last is None:
                            last = step
                        continue
                    if last is not None and step - 1 - last >= 3:
                        length = (step - 1 - last) * line.length / n
                        centre = line.interpolate((last + step - 1) / (2 * n), normalized=True)
                        x, z = centre.coords[0]
                        dist, near = tree.query([x, z])
                        dx, dz = path[near] - [x, z]
                        bearing = math.atan2(a[1] - b[1], b[0] - a[0])
                        facing = (dx * math.sin(bearing) + dz * math.cos(bearing)) / dist
                        if abs(facing) > 0.71:
                            if facing < 0:
                                bearing += math.pi
                            score = dist + abs(min(length, 29) - 29) * 0.55
                            stretches.append(
                                (score, [round(x, 2), round(z, 2), round(bearing, 4), round(length, 2), ""])
                            )
                    last = None
        stretches.sort()
        if names and kind == "residence":
            name = names.most_common(1)[0][0]
            for _, row in stretches:
                if row[3] >= 13.5 and name not in registered:
                    row[-1] = name
                    registered.add(name)
                    break
        result.extend(row for _, row in stretches)
    return result


def create(k, businesses, apartments, db, target):
    j, path, tr = load(k)
    ox, oy = j["origin"]
    hs = j["houses"]
    shapes = [Polygon(np.array(h["ring"]).reshape(-1, 2)).buffer(0) for h in hs]
    st = STRtree(shapes)
    places = [rect(x, z, a, w, d) for x, _, z, a, w, d, _, _, _ in j["route"]["buildings"]]
    lanes = [
        (LineString(np.array(lane["points"]).reshape(-1, 2)), lane["width"])
        for lane in j["lanes"]
        if lane["kind"] <= 6 and not lane["tunnel"] and len(lane["points"]) >= 4
    ]
    street = STRtree([a for a, w in lanes])
    lakes = STRtree(
        [
            Polygon(np.array(water["rings"][0]).reshape(-1, 2)).buffer(0)
            for water in j["water"]
            if water["rings"] and len(water["rings"][0]) >= 6
        ]
    )
    # Preserve road, corner sight lines, sidewalks and existing surveyed buildings.
    route = LineString(path)

    def gap(i):
        section = next(
            (seg for seg in j["route"]["sections"][::-1] if seg[0] <= i * 5), j["route"]["sections"][-1]
        )
        return section[2] * 3.45 + (
            4.6 if section[4] in ["city", "business", "avenue", "school", "park", "spring"] else 2.6
        )

    def clear(poly):
        dd = poly.distance(route)
        centre = poly.centroid
        _, i = tr.query([centre.x, centre.y])
        if dd < gap(i) or len(lakes.query(poly, predicate="intersects")):
            return False
        if len(st.query(poly.buffer(0.6), predicate="intersects")):
            return False
        if any(poly.distance(v) < 1.2 for v in places):
            return False
        for n in street.query(poly.buffer(10)):
            road, w = lanes[n]
            if poly.distance(road) < w * 0.38:
                return False
        return True

    adds = []
    mods = {}
    shops = {}
    reports = []
    if k == "west":
        anchors = {
            title: boundary(db, ox, oy, x, z)
            for title, x, z in [
                ("포레나 서충주", 422, -973),
                ("충주시티자이", 1053, -1326),
                ("서충주 푸르지오 더퍼스트", -231, -426),
            ]
        }

    def add(x, z, a, w, d, height, kind, label="", verbose=False):
        for dw in [1, 0.89, 0.77, 0.65]:
            a = round(a, 3)
            ww = round(w * dw, 1)
            dd = round(d * dw, 1)
            pp = rect(x, z, a, ww, dd)
            if k == "west" and label in anchors and not anchors[label].contains(pp):
                continue
            if clear(pp):
                adds.append([x, z, a, ww, dd, height, kind, label])
                places.append(pp)
                return len(hs) + len(adds) - 1
        if verbose:
            print(k, "skipped candidate", x, z, label)
        return -1

    def amend(i, t, h, n=""):
        o = hs[i]
        mods[i] = [i, round(o["x"]), round(o["z"]), t, round(h, 1), n]

    def series(arr, name, lo, hi):
        for ix, i in enumerate(arr):
            old = hs[i]["height"]
            floors = hi if ix % 3 == 0 else min(max(round(old / 2.85), lo + ix % (hi - lo + 1)), hi)
            amend(i, 2, round(floors * 2.85, 1), name)

    rename = []
    if k == "west":
        series(
            [604, 607, 611, 615, 619, 625, 626, 627, 628, 629, 630, 631, 634, 763, 769, 772, 776, 778, 779, 781],
            "e편한세상 충주",
            15,
            20,
        )
        series([764, 765, 774] + list(range(885, 893)), "신우희가로", 15, 20)
        series([644, 647, 651, 657, 658, 659, 660, 662, 664], "코아루 더테라스", 4, 5)
        series(
            [i for i, h in enumerate(hs) if h["kind"] == 2 and -190 < h["x"] < -8 and 40 < h["z"] < 340],
            "삼일파라뷰",
            22,
            29,
        )
        series(
            [i for i, h in enumerate(hs) if h["kind"] == 2 and -8 < h["x"] < 170 and 40 < h["z"] < 380],
            "삼일파라뷰 2차",
            21,
            29,
        )
        # The centre and limits come from the complex record, service roads and Sentinel-2 shadows.
        for i, (x, z, a) in enumerate(
            [
                (948, -1243, 0.01),
                (1014, -1247, -0.12),
                (1075, -1257, -0.09),
                (1110, -1292, 0.02),
                (988, -1315, 0),
                (1043, -1331, -0.11),
                (948, -1341, -0.02),
                (1121, -1378, -0.12),
                (1053, -1378, -0.1),
                (971, -1444, -0.18),
                (1030, -1453, -0.1),
                (1111, -1442, 0.04),
                (1164, -1347, -0.1),
                (1160, -1286, -0.06),
            ]
        ):
            add(x, z, a, 44, 13.2, round([18, 20, 19, 16, 20][i % 5] * 2.85, 1), 2, "충주시티자이", True)
        for i, (x, z) in enumerate(
            [(335, -1073), (371, -1043), (403, -1014), (433, -983), (468, -955), (464, -896)]
        ):
            add(x, z, 0.77, 47, 13, round(2.85 * (20 - i % 3), 1), 2, "포레나 서충주", True)
        for i, (x, z) in enumerate(
            [(-269, -473), (-214, -492), (-247, -427), (-193, -427), (-242, -393), (-165, -378)]
        ):
            add(x, z, 0.29, 40, 20, round(2.85 * (37 - i % 5), 1), 2, "서충주 푸르지오 더퍼스트", True)
        rename = [[1, "충주중앙탑초등학교"]]
    if k == "spa":
        for i, h in enumerate(hs):
            if h["kind"] == 2 and 20 < h["x"] < 540 and 325 < h["z"] < 740:
                amend(i, 8 if h["radius"] > 16 else 1, min(h["height"], 24.5 if h["radius"] > 16 else 10.5))
        rename = [[2, "수안보상록호텔"], [3, "백제호텔"], [11, "수안보우리의원"]]
    if k == "lake":
        apt = []
        for r in apartments:
            x, y = ts.transform(r["x"], r["y"])
            x -= ox
            z = oy - y
            if tr.query((x, z))[0] < 215:
                apt.append((x, z, r["아파트명"].split("(")[0], int(r["최고층"])))
        for i, h in enumerate(hs):
            if h["kind"] == 2:
                dist, name, fl = min((math.hypot(h["x"] - u, h["z"] - v), name, f) for u, v, name, f in apt)
                if dist < 92 and fl > 4 and h["radius"] > 10 and abs(h["height"] / 2.85 - fl) < 9:
                    amend(i, 2, round(2.85 * max(min(fl, round(h["height"] / 2.85)), fl - 3), 1), name)
    if k == "river":
        rename = [[0, "충주 탑평리 칠층석탑"]]
    addresses = {}
    businesses_by_road = points(j, path, tr, businesses)
    for r in businesses_by_road:
        if r[2] > (79 if k == "west" else 66 if k == "lake" else 88):
            continue
        addresses.setdefault(r[7], []).append(r)
    for addr, rows in sorted(addresses.items(), key=lambda a: a[1][0][2]):
        titles = choose(rows)
        if not titles:
            continue
        first = rows[0]
        at, _, offset, x, z = first[:5]
        if offset < gap(at // 5) - 2:
            continue
        v = path[at // 5] - np.array([x, z])
        a = math.atan2(v[0], v[1])
        p = Point(x, z)
        targetType = titles[0][1]
        civic = [(p.distance(shape), ii) for ii, shape in enumerate(places[: len(j["route"]["buildings"])])]
        close, ii = min(civic)
        if close < 6 and not (k == "spa" and ii == 3 and targetType != "stay"):
            reports.append([addr, at, ii, j["route"]["buildings"][ii][8], (x, z), titles])
            continue
        # Ground-floor arcades and forecourts. An apartment address alone is not evidence of a retail tower.
        i = first[11]
        h = hs[i]
        if (
            first[12] > 6.5
            or h["kind"] in [6, 7, 11]
            or h["radius"] > 55.5
            or (h["kind"] == 2 and k != "spa" and h["height"] > 15 and not (k == "west" and i == 892))
        ):
            i = -1
        if k == "west" and addr.endswith("원앙4길 51"):
            titles = [
                ["GS25", "store", 1],
                ["삼첩분식", "food", 1],
                ["빵꾸똥꾸 문구야", "mart", 1],
                ["소리샘피아노", "study", 2],
            ]
            i = add(905, -1216, -0.15, 38, 13, 9, 3, "", True)
            if i == -1:
                i = add(907, -1213, -0.15, 27, 10, 8, 3, "", True)
        if k == "west" and addr.endswith("기업도시2로 152"):
            i = 292
        if k == "west" and addr.endswith("화개2길 3"):
            i = 288
        if k == "west" and addr.endswith("원앙4길 23"):
            titles.insert(0, ["무공돈까스", "food", 1])
        if k == "spa" and addr.endswith("수안보로 225"):
            titles = [["로얄전자", "retail", 1]]
        if k == "spa" and addr.endswith("수안보로 376"):
            i = add(-722, -36, a, 14, 9, 7.2, 3)
        if k == "spa" and addr.endswith("수안보로 219"):
            continue
        if i < 0:
            hotel = targetType == "stay" and "펜션" not in titles[0][0] and "민박" not in titles[0][0]
            t = 8 if hotel else 3
            tall = k == "west" and (len(titles) >= 3 or addr.endswith("222"))
            height = (
                16
                if hotel or tall
                else 8.1
                if len(titles) > 1 or k == "west"
                else [4.5, 7.5, 8, 4.6][int(x + z) % 4]
            )
            width = 23 if tall else 20 if hotel or len(titles) > 1 else 15 if offset > 20 else 12
            for dx, dz in (
                (0, 0),
                (-2 * math.sin(a), -2 * math.cos(a)),
                (-5 * math.sin(a), -5 * math.cos(a)),
                (3 * math.cos(a), -3 * math.sin(a)),
                (-3 * math.cos(a), 3 * math.sin(a)),
            ):
                i = add(round(x + dx), round(z + dz), a, width, 12 if width > 14 else 9, height, t)
                if i >= 0:
                    break
        if i < 0:
            reports.append([addr, at, "no space", (x, z), titles])
            continue
        if i < len(hs):
            cur = mods.get(i, [0, 0, 0, h["kind"], h["height"], ""])
            if cur[3] in [2] and k != "spa":
                if i != 892:
                    continue
            else:
                cap = 6 if k == "west" or k == "lake" else 4
                wanted = max(min(cap, max(u[2] for u in titles[:4])) * 3.35 + 0.7, 4.45)
                amend(
                    i,
                    8 if targetType == "stay" and "펜션" not in titles[0][0] else 3,
                    max(min(cur[4], 28 if k != "spa" or targetType == "stay" else 14), wanted),
                    cur[5],
                )
        # Road-facing unit vector and address marker retained for audit/export.
        if i in shops:
            row = shops[i]
            prev = {b[0] for b in row[-1]}
            if (x - row[1]) ** 2 + (z - row[2]) ** 2 < 18**2:
                row[-1].extend(b for b in titles if b[0] not in prev)
        else:
            shops[i] = [i, int(x), int(z), addr, round(a, 3), titles]
    for i, row in shops.items():
        titles = row[-1]
        unique = []
        tally = collections.Counter()
        if i < len(hs):
            shape = shapes[i]
            h = hs[i]
            height = mods.get(i, [0] * 4 + [h["height"]])[4]
        else:
            shape = places[len(j["route"]["buildings"]) + i - len(hs)]
            height = adds[i - len(hs)][5]
        coords = np.array(shape.exterior.coords)
        candidates = []
        for v in np.diff(coords, axis=0):
            size = np.linalg.norm(v)
            facing = abs(v[0] * math.cos(row[4]) - v[1] * math.sin(row[4])) / max(size, 0.1)
            candidates.append(size * facing**2)
        cap = min(4, max(1, int(max(candidates) / 5)))
        for name, t, level in titles:
            if name in [r[0] for r in unique]:
                continue
            if level > 1 and height < 6.6:
                continue
            if t == "fuel" and any(j[1] == "fuel" for j in unique):
                continue
            level = 1 if level <= 1 else 2
            if tally[level] >= (cap if level == 1 else min(cap, 2)):
                continue
            unique.append([name, t, level])
            tally[level] += 1
        row[-1] = unique or [titles[0]]
    outlines = []
    if k == "west":
        outlines = wonang.detail(j, businesses_by_road, route, shapes, db, shops, adds, amend, kind)
    towers = [
        (Point(hs[i]["x"], hs[i]["z"]), name) for i, _, _, kind, _, name in mods.values() if name and kind == 2
    ]
    towers.extend((Point(x, z), name) for x, z, _, _, _, _, kind, name in adds if name and kind == 2)
    strips = garden_strips(k, j, path, tr, gap, shapes, places, towers)
    data = {
        "baseCount": len(hs),
        "landmarks": rename,
        "adjust": list(mods.values()),
        "infill": adds,
        "fronts": list(shops.values()),
    }
    if outlines:
        data["outlines"] = outlines
    if strips:
        data["gardens"] = strips

    def stringify(row):
        return json.dumps(row, ensure_ascii=False, separators=(",", ":"))

    (target / (k + ".json")).write_text(
        "{\n"
        + ",\n".join(
            '  "'
            + name
            + '": '
            + (
                ("[\n    " + ",\n    ".join(map(stringify, rows)) + "\n  ]")
                if isinstance(rows, list) and rows
                else str(rows)
            )
            for name, rows in data.items()
        )
        + "\n}\n",
        encoding="utf-8",
    )
    print(
        k,
        "sites",
        len(shops),
        "signs",
        sum(len(r[5]) for r in shops.values()),
        "new",
        len(adds),
        "adjust",
        len(mods),
        "skip",
        len(reports),
    )


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("shops", type=Path, help="UTF-8 business CSV, Chungbuk 2026-06")
    parser.add_argument("apt", type=Path, help="Chungju 2026-12 apartment JSON")
    parser.add_argument("db", type=Path, help="43130_site.db")
    parser.add_argument("--out", type=Path, default=ROOT / "src/data/districts")
    parser.add_argument("--course", choices=keys, help="regenerate one course")
    args = parser.parse_args()
    args.out.mkdir(parents=True, exist_ok=True)
    with sqlite3.connect(args.db.resolve().as_uri() + "?mode=ro&immutable=1", uri=True) as source:
        all_shops = list(loadcsv(args.shops))
        all_apt = json.loads(args.apt.read_text(encoding="utf-8"))["data"]
        for course in ([args.course] if args.course else keys):
            create(course, all_shops, all_apt, source, args.out)
