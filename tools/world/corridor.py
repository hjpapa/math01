"""Build the course scenery from the MOLIT May 2026 land characteristics in EPSG:5186.

Supply the decompressed Chungju parcel SQLite pack, not a national topographic file.
The output retains just land use, a flatness flag and simplified course-local polygons.
"""

import argparse
import collections
import json
import sqlite3
from pathlib import Path

from shapely.affinity import affine_transform
from shapely.geometry import LineString, shape
from shapely.prepared import prep

ROOT = Path(__file__).resolve().parents[2]
DEST = ROOT / "src/data/land"

# width is the distance to either side of the road, in metres
KINDS = {
    "전": ("crop", 245),
    "답": ("paddy", 265),
    "과수원": ("orchard", 285),
    "상업용": ("shop", 95),
    "주상용": ("shop", 95),
    "업무용": ("shop", 95),
    "아파트": ("residence", 175),
    "공업용": ("factory", 135),
    "주차장등": ("parking", 160),
}
CATEGORIES = {
    "공원": ("park", 240),
    "학교용지": ("school", 195),
    "주차장": ("parking", 180),
    "주유소용지": ("fuel", 110),
}


def parcels(db, key):
    route = json.loads((ROOT / "tools/world/routes" / (key + ".json")).read_text())
    ox, oy = route["origin"]
    pts = list(zip(route["path"][::3], route["path"][2::3]))
    line = LineString(pts + pts[:1]).simplify(2)
    zones = {reach: prep(line.buffer(reach)) for _, reach in [*KINDS.values(), *CATEGORIES.values()]}
    x0, z0, x1, z1 = line.buffer(max(zones)).bounds
    query = """SELECT land_category, land_use_status, terrain_height, geometry_json
               FROM parcels WHERE geometry_crs = 5186 AND geometry_area_sqm > 80
               AND min_x < ? AND max_x > ? AND min_y < ? AND max_y > ? ORDER BY parcel_id"""
    for cat, use, grade, geom in db.execute(query, (x1 + ox, x0 + ox, oy - z0, oy - z1)):
        feature = CATEGORIES.get(cat) or KINDS.get(use)
        if not feature:
            continue
        kind, reach = feature
        poly = affine_transform(shape(json.loads(geom)), [1, 0, 0, -1, -ox, oy])
        if not poly.is_valid:
            poly = poly.buffer(0)
        if poly.is_empty or not zones[reach].intersects(poly):
            continue
        for part in poly.geoms if poly.geom_type == "MultiPolygon" else [poly]:
            if part.geom_type != "Polygon" or part.area < 78 or len(part.interiors):
                continue
            if kind in ("crop", "paddy", "orchard") and part.area < 280:
                continue
            # One half metre per stored unit. No cadastral IDs, addresses or values.
            outer = list(part.simplify(0.8 if part.area < 2000 else 1.6).exterior.coords)[:-1]
            ring = [round(v * 2) for xy in outer for v in xy]
            if len(ring) >= 6:
                yield [kind, int(grade == "평지"), *ring]


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("db", type=Path, help="43130_site.db")
    args = parser.parse_args()
    db = sqlite3.connect(args.db.resolve().as_uri() + "?mode=ro&immutable=1", uri=True)
    DEST.mkdir(parents=True, exist_ok=True)
    for course in ("west", "spa", "lake", "river"):
        rows = list(parcels(db, course))
        text = ",\n".join(json.dumps(row, separators=(",", ":")) for row in rows)
        (DEST / (course + ".json")).write_text("[\n" + text + "\n]\n")
        print(course, len(rows), collections.Counter(row[0] for row in rows), flush=True)
