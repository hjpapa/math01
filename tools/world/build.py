"""Bake the downloaded open data into the compact per-course worlds the game streams.

For every course this writes public/world/<course>/
    base.bin              terrain, land cover, shoreline, buildings, roads, facilities
    near-<season>.webp    10 m surface reflectance around the route
    far-<season>.webp     50 m surface reflectance out to the horizon
"""
import json
import math
import struct
import sys
import zlib
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np
import shapely
from PIL import Image
from scipy.ndimage import (distance_transform_edt, gaussian_filter, gaussian_filter1d, grey_opening,
                           map_coordinates, minimum_filter1d, uniform_filter)
from shapely.geometry import LineString, Polygon, box
from shapely.ops import substring
from shapely.strtree import STRtree

from features import load

ROOT = Path(__file__).resolve().parents[2]
CACHE = ROOT / 'tools' / 'cache'
ROUTES = Path(__file__).resolve().parent / 'routes'
OUT = ROOT / 'public' / 'world'

WEST, NORTH, SHAPE = 266000, 502000, (3800, 3000)  # 10 m analysis grid, EPSG:5186
SEASONS = {'spring': '20250426', 'summer': '20250725', 'autumn': '20261107', 'winter': '20230102'}
SCALE = {'spring': 0.42, 'summer': 0.4, 'autumn': 0.38, 'winter': 1.0}  # reflectance stored as 255
FAR_RADIUS, FAR_STEP, MARGIN = 25600, 160, 2600
TANGEUM = 63.7  # level held by the regulating dam

OPEN, BROADLEAF, CONIFER, FIELD, PADDY, BUILT, WATER, ORCHARD, REED, LAWN, ROCK = range(11)


# ---------------------------------------------------------------- analysis grid

def sample(grid, east, north, order=1, west=WEST, top=NORTH, res=10):
    return map_coordinates(grid, [(top - np.atleast_1d(north)) / res - 0.5, (np.atleast_1d(east) - west) / res - 0.5],
                           order=order, mode='nearest')


def raster(polygons, scale=1):
    """Coverage mask on the analysis grid (scale > 1 supersamples)."""
    from PIL import ImageDraw
    im = Image.new('L', (SHAPE[1] * scale, SHAPE[0] * scale))
    draw = ImageDraw.Draw(im)
    for g in polygons:
        for p in getattr(g, 'geoms', [g]):
            if p.geom_type != 'Polygon' or len(p.exterior.coords) < 4:
                continue
            to = lambda ring: [((x - WEST) / 10 * scale, (NORTH - y) / 10 * scale) for x, y, *_ in ring.coords]
            draw.polygon(to(p.exterior), fill=255)
            for hole in p.interiors:
                draw.polygon(to(hole), fill=0)
    if scale > 1:
        im = im.resize((SHAPE[1], SHAPE[0]), Image.BOX)
    return np.asarray(im)


def band(date, name, kind='near'):
    return np.load(CACHE / 's2' / f'{date}_{name}_{kind}.npy').astype(np.float32) / 10000


def sun(date):
    """Solar direction (east, north, up) when Sentinel-2 passes, about 11:11 KST."""
    import datetime
    n = datetime.datetime.strptime(date, '%Y%m%d').timetuple().tm_yday
    dec = math.radians(23.44 * math.sin(2 * math.pi * (284 + n) / 365))
    b = 2 * math.pi * (n - 81) / 364
    equation = 9.87 * math.sin(2 * b) - 7.53 * math.cos(b) - 1.5 * math.sin(b)
    hour = math.radians((2.185 + 127.95 / 15 + equation / 60 - 12) * 15)
    lat = math.radians(37)
    up = math.sin(lat) * math.sin(dec) + math.cos(lat) * math.cos(dec) * math.cos(hour)
    north = math.cos(lat) * math.sin(dec) - math.sin(lat) * math.cos(dec) * math.cos(hour)
    return np.array([-math.cos(dec) * math.sin(hour), north, up])


class Survey:
    """Everything that is shared between the courses."""

    def __init__(self):
        surface = np.load(CACHE / 'dem_near10.npy')
        surface = surface[200:200 + SHAPE[0], 200:200 + SHAPE[1]]  # crop to the analysis grid
        cover = np.load(CACHE / 'wc_near.npy')
        self.military = [g.buffer(70) for g, p in load('base', 'land_use') if p.get('subtype') == 'military']
        self.secret = shapely.union_all(self.military)
        hidden = raster([self.secret]) > 0
        self.hidden = hidden

        # The radar surface model floats on tree tops and roofs: bring it down to the ground.
        canopy = gaussian_filter((cover == 10).astype(np.float32), 1.6)
        ground = surface - 7.5 * canopy
        town = np.clip((gaussian_filter((cover == 50).astype(np.float32), 3) - 0.3) / 0.4, 0, 1)
        opened = gaussian_filter(grey_opening(ground, size=(9, 9)), 3)
        self.ground = gaussian_filter(ground * (1 - town) + opened * town, 1.0)
        self.surface = surface

        water = [(g, p) for g, p in load('base', 'water')
                 if 'Polygon' in g.geom_type and g.area > 900 and p.get('class') not in ('swimming_pool', 'fountain')]
        self.water = []
        for g, p in water:
            c = g.representative_point()
            if not (WEST + 200 < c.x < WEST + 29800 and NORTH - 37800 < c.y < NORTH - 200):
                continue
            inside = shapely.points(np.random.default_rng(1).uniform(g.bounds[:2], g.bounds[2:], (400, 2)))
            inside = [q for q in inside if g.contains(q)] or [c]
            level = float(np.percentile(sample(surface, [q.x for q in inside], [q.y for q in inside]), 30))
            if 61.5 < level < 66.5:
                level = TANGEUM
            self.water.append((g, round(level, 1), p))

        self.classify(cover, hidden)
        self.palette = {s: self.reflectance(d, hidden) for s, d in SEASONS.items()}

    def classify(self, cover, hidden):
        red, nir = band('20231208', 'B04'), band('20231208', 'B08')
        evergreen = uniform_filter((nir - red) / np.maximum(nir + red, 0.02), 3) > 0.47
        may_green, may_nir = band('20260531', 'B03'), band('20260531', 'B08')
        flooded = uniform_filter((may_green - may_nir) / np.maximum(may_green + may_nir, 0.02), 3) > -0.12
        summer = band('20250725', 'B08')
        kinds = np.full(SHAPE, OPEN, np.uint8)
        kinds[cover == 10] = BROADLEAF
        kinds[(cover == 10) & evergreen] = CONIFER
        kinds[cover == 20] = BROADLEAF
        kinds[cover == 40] = FIELD
        kinds[(cover == 40) & flooded & (summer > 0.18)] = PADDY
        kinds[cover == 50] = BUILT
        kinds[cover == 60] = ROCK
        kinds[cover == 90] = REED
        land = load('base', 'land_use')
        mark = lambda names, value, over: kinds.__setitem__(
            (raster([g for g, p in land if p.get('class') in names]) > 0) & np.isin(kinds, over), value)
        mark(('orchard',), ORCHARD, (OPEN, FIELD, PADDY, BROADLEAF, CONIFER))
        mark(('golf_course', 'park', 'grass', 'pitch', 'fairway', 'cemetery', 'recreation_ground'), LAWN, (OPEN, FIELD, PADDY, ROCK))
        kinds[hidden] = np.where(np.isin(kinds[hidden], (BROADLEAF, CONIFER)), kinds[hidden], FIELD)
        kinds[raster([g for g, _, _ in self.water]) > 127] = WATER
        self.cover = kinds

    def reflectance(self, date, hidden):
        rgb = np.stack([band(date, b) for b in ('B04', 'B03', 'B02')], -1)
        # Remove the shading baked in by the morning sun so the game can light the slopes itself.
        s = sun(date)
        dy, dx = np.gradient(gaussian_filter(self.surface, 1.2), 10)
        normal = np.stack([-dx, dy, np.ones_like(dx)], -1)
        normal /= np.linalg.norm(normal, axis=-1, keepdims=True)
        facing = normal @ s
        soft = 0.42 if s[2] > 0.75 else 0.3
        rgb *= np.clip((s[2] + soft) / (np.maximum(facing, 0) + soft), 0.62, 1.9)[..., None]
        # Fields from the Dalcheon plain, mirrored, stand in for the restricted sites.
        west, north, n = 277150, 487650, 150
        row, col = int((NORTH - north) / 10), int((west - WEST) / 10)
        patch = rgb[row:row + n, col:col + n]
        patch = np.concatenate([patch, patch[::-1]]); patch = np.concatenate([patch, patch[:, ::-1]], 1)
        tiled = np.tile(patch, (SHAPE[0] // (2 * n) + 1, SHAPE[1] // (2 * n) + 1, 1))[:SHAPE[0], :SHAPE[1]]
        blend = np.clip(gaussian_filter(hidden.astype(np.float32), 3) * 1.6, 0, 1)[..., None]
        rgb = rgb * (1 - blend) + tiled * blend
        # Water is drawn by the game: continue the shore underneath it.
        wet = self.cover == WATER
        wet |= gaussian_filter(wet.astype(np.float32), 1) > 0.15
        index = distance_transform_edt(wet, return_distances=False, return_indices=True)
        rgb = rgb[index[0], index[1]]
        return np.clip(rgb, 0.002, 1)


# ---------------------------------------------------------------- encoding

def varint(values):
    out = bytearray()
    for v in values:
        v = int(v)
        v = (v << 1) ^ (v >> 63)
        while v > 127:
            out.append(v & 127 | 128)
            v >>= 7
        out.append(v)
    return bytes(out)


class Pack:
    """Magic, JSON header, then sections; the whole file is one zlib stream."""

    def __init__(self, **header):
        self.header = {**header, 'sections': {}}
        self.body = bytearray()

    def add(self, name, data, **info):
        self.header['sections'][name] = {'at': len(self.body), 'size': len(data), **info}
        self.body += data

    def grid(self, name, values, **info):
        """2-D predictor plus byte planes: smooth terrain deflates to about a byte per sample."""
        v = np.asarray(values, np.int32)
        p = np.zeros_like(v)
        p[1:, 1:] = v[1:, :-1] + v[:-1, 1:] - v[:-1, :-1]
        p[0, 1:], p[1:, 0] = v[0, :-1], v[:-1, 0]
        d = v - p
        d = ((d << 1) ^ (d >> 31)).astype(np.uint16)
        self.add(name, (d & 255).astype(np.uint8).tobytes() + (d >> 8).astype(np.uint8).tobytes(),
                 rows=v.shape[0], cols=v.shape[1], **info)

    def save(self, path):
        head = json.dumps(self.header, ensure_ascii=False, separators=(',', ':')).encode()
        path.write_bytes(zlib.compress(b'CJ02' + struct.pack('<I', len(head)) + head + self.body, 9))


# ---------------------------------------------------------------- course

ROAD_CLASS = {'motorway': 0, 'trunk': 1, 'primary': 2, 'secondary': 3, 'tertiary': 4, 'residential': 5, 'living_street': 6,
              'unclassified': 7, 'service': 8, 'track': 9, 'footway': 10, 'path': 11, 'cycleway': 12, 'pedestrian': 13, 'steps': 14,
              'standard_gauge': 15}
ROAD_WIDTH = [11.5, 11, 10, 8.5, 7, 6, 4.6, 5, 4, 3, 2, 1.4, 3, 4, 1.8, 4]

(HOUSE, VILLA, APARTMENT, SHOP, OFFICE, FACTORY, SCHOOL, PUBLIC, HOTEL, GREENHOUSE, BARN, CHURCH, SHED) = range(13)
CLASS = {'house': HOUSE, 'detached': HOUSE, 'semidetached_house': VILLA, 'residential': VILLA, 'dormitory': VILLA, 'terrace': VILLA,
         'apartments': APARTMENT, 'commercial': SHOP, 'retail': SHOP, 'office': OFFICE, 'industrial': FACTORY, 'warehouse': FACTORY,
         'school': SCHOOL, 'university': SCHOOL, 'college': SCHOOL, 'kindergarten': SCHOOL, 'hospital': PUBLIC, 'public': PUBLIC,
         'civic': PUBLIC, 'library': PUBLIC, 'post_office': PUBLIC, 'train_station': PUBLIC, 'stadium': PUBLIC, 'hotel': HOTEL,
         'greenhouse': GREENHOUSE, 'farm': BARN, 'farm_auxiliary': BARN, 'barn': BARN, 'church': CHURCH, 'cathedral': CHURCH,
         'garage': SHED, 'carport': SHED, 'roof': SHED, 'shelter': SHED, 'pavilion': SHED, 'service': SHED, 'parking': OFFICE}
PUBLIC_WORDS = ('학교', '센터', '도서관', '박물관', '전시관', '시청', '주민', '우체국', '보건', '병원', '소방', '회관', '체육', '문화', '역사', '터미널', '성당', '유치원')


class Course:
    def __init__(self, survey, key):
        self.s, self.key = survey, key
        self.route = json.loads((ROUTES / f'{key}.json').read_text())
        self.ox, self.oy = self.route['origin']
        path = np.array(self.route['path'], float).reshape(-1, 3)
        self.x, self.z = path[:, 0], path[:, 2]
        self.old_y = path[:, 1]
        snap = lambda v, up: int((math.ceil if up else math.floor)(v / 1024) * 1024)
        self.x0, self.x1 = snap(self.x.min() - MARGIN, 0), snap(self.x.max() + MARGIN, 1)
        self.z0, self.z1 = snap(self.z.min() - MARGIN, 0), snap(self.z.max() + MARGIN, 1)
        self.line = LineString(np.column_stack([self.ox + self.x, self.oy - self.z])[list(range(len(self.x))) + [0]])
        self.area = box(self.ox + self.x0, self.oy - self.z1, self.ox + self.x1, self.oy - self.z0)
        self.wet = [(g, l, p) for g, l, p in survey.water if g.intersects(self.area)]

    def local(self, x, y):
        return x - self.ox, self.oy - y

    def profile(self):
        """Longitudinal road profile from the terrain, bridged across water and tunnels."""
        n = len(self.x)
        at = np.arange(n) * 5
        east, north = self.ox + self.x, self.oy - self.z
        tangent = np.stack([np.roll(east, -1) - np.roll(east, 1), np.roll(north, -1) - np.roll(north, 1)], 1)
        tangent /= np.linalg.norm(tangent, axis=1, keepdims=True)
        rows = np.stack([sample(self.s.ground, east - tangent[:, 1] * o, north + tangent[:, 0] * o) for o in (-9, 0, 9)])
        y = np.median(rows, 0)
        y = np.minimum(y, minimum_filter1d(y, 9, mode='wrap') + 2.2)  # drop canopy spikes beside narrow roads
        free = np.ones(n, bool)
        for a, b, kind, *_ in self.route['spans']:
            pad = {'arch': 45, 'dam': 20, 'tunnel': 15}.get(kind, 12)
            free &= ~((at >= a - pad) & (at <= b + pad))
        points = shapely.points(east, north)
        for g, level, _ in self.wet:
            near = shapely.distance(points, g)
            y = np.where((near < 45) & free, np.maximum(y, level + 3.4 - near * 0.02), y)
        turn = np.arange(3 * n)
        whole = np.interp(turn, turn[np.tile(free, 3)], np.tile(y, 3)[np.tile(free, 3)])
        whole = gaussian_filter1d(whole, 11, mode='nearest')
        # Cut and fill to the design grade of each road: blend the steepest-allowed lower and
        # upper envelopes of the terrain, which is itself never steeper than that grade.
        limit = {'arterial': 0.045, 'ramp': 0.06, 'business': 0.05, 'avenue': 0.05, 'city': 0.05, 'school': 0.05}
        grade = np.empty(n)
        for i, section in enumerate(self.route['sections']):
            grade[at >= section[0]] = limit.get(section[4], 0.078)
        grade[at < self.route['sections'][0][0]] = limit.get(self.route['sections'][-1][4], 0.078)
        grade = np.tile(grade, 3) * 5
        low, high = whole.copy(), whole.copy()
        for i in range(1, 3 * n):
            low[i] = min(low[i], low[i - 1] + grade[i])
            high[i] = max(high[i], high[i - 1] - grade[i])
        for i in range(3 * n - 2, -1, -1):
            low[i] = min(low[i], low[i + 1] + grade[i])
            high[i] = max(high[i], high[i + 1] - grade[i])
        y = gaussian_filter1d(low * 0.68 + high * 0.32, 9, mode='nearest')[n:2 * n]
        for a, b, kind, name in self.route['spans']:  # keep decks clear of the water they cross
            if kind in ('bridge', 'arch', 'dam'):
                inside = (at >= a) & (at <= b)
                deck = LineString(np.column_stack([east, north])[max(0, a // 5 - 1):b // 5 + 2])
                clear = {'arch': 13, 'dam': 6}.get(kind, 6.5)
                for g, level, _ in self.wet:
                    if g.intersects(deck):
                        rise = level + clear - y[inside].min()
                        if rise > 0:
                            away = np.maximum(np.maximum(a - at, at - b), 0)
                            y = y + rise * np.clip(1 - away / max(120, rise / 0.032), 0, 1)
        return gaussian_filter1d(y, 6, mode='wrap')

    def ground_grid(self, y):
        """20 m terrain with the lake bed carved out below the shoreline."""
        cols, rows = (self.x1 - self.x0) // 20 + 1, (self.z1 - self.z0) // 20 + 1
        gx, gz = np.meshgrid(self.x0 + np.arange(cols) * 20, self.z0 + np.arange(rows) * 20)
        return np.round(sample(self.s.ground, self.ox + gx, self.oy - gz) * 10).astype(np.int32)

    def shoreline(self):
        """Signed distance to open water (metres, + inland) and the level of the nearest body."""
        cols, rows = (self.x1 - self.x0) // 10 + 1, (self.z1 - self.z0) // 10 + 1
        gx, gz = np.meshgrid(self.x0 + np.arange(cols) * 10, self.z0 + np.arange(rows) * 10)
        distance = np.full(gx.shape, 60.0)
        levels, which = [], np.zeros(gx.shape, np.uint8)
        for g, level, _ in sorted(self.wet, key=lambda w: -w[0].area):
            if g.area < 2500 and g.distance(self.line) > 400:
                continue
            west, south, east, north = g.buffer(60).bounds
            c0, c1 = np.clip([int((west - self.ox - self.x0) // 10), int((east - self.ox - self.x0) // 10) + 2], 0, cols)
            r0, r1 = np.clip([int((self.oy - north - self.z0) // 10), int((self.oy - south - self.z0) // 10) + 2], 0, rows)
            if c1 <= c0 or r1 <= r0:
                continue
            east, north = self.ox + gx[r0:r1, c0:c1], self.oy - gz[r0:r1, c0:c1]
            shapely.prepare(g)
            inside = shapely.contains_xy(g, east, north)
            band = np.minimum(distance_transform_edt(inside), distance_transform_edt(~inside)) if inside.any() else np.zeros(inside.shape)
            close = (band * 10 < 80) if inside.any() else np.ones(inside.shape, bool)
            lines = [np.asarray(r.coords) for q in getattr(g, 'geoms', [g]) for r in (q.exterior, *q.interiors)]
            segments = shapely.linestrings(np.concatenate([np.stack([r[:-1, :2], r[1:, :2]], 1) for r in lines]))
            pts = shapely.points(east[close], north[close])
            found, away = STRtree(segments).query_nearest(pts, return_distance=True, all_matches=False)
            exact = np.full(len(pts), 99.0)
            exact[found[0]] = away
            d = np.full(inside.shape, 99.0)
            d[close] = exact
            d = np.where(inside, -d, d)
            if level not in levels:
                levels.append(level)
            window = distance[r0:r1, c0:c1]
            closer = d < window
            window[closer] = d[closer]
            which[r0:r1, c0:c1][closer] = levels.index(level) + 1
        # The route never runs through water: keep a dry verge except on bridges.
        return np.clip(np.round(distance), -60, 60).astype(np.int32), which, levels

    def covers(self):
        cols, rows = (self.x1 - self.x0) // 10, (self.z1 - self.z0) // 10
        c0, r0 = (self.ox + self.x0 - WEST) // 10, (NORTH - (self.oy - self.z0)) // 10
        return self.s.cover[r0:r0 + rows, c0:c0 + cols]

    def images(self, folder):
        cols, rows = (self.x1 - self.x0) // 10, (self.z1 - self.z0) // 10
        c0, r0 = (self.ox + self.x0 - WEST) // 10, (NORTH - (self.oy - self.z0)) // 10
        for season, rgb in self.s.palette.items():
            near = np.sqrt(np.clip(rgb[r0:r0 + rows, c0:c0 + cols] / SCALE[season], 0, 1))
            Image.fromarray((near * 255 + 0.5).astype(np.uint8)).save(folder / f'near-{season}.webp', quality=80, method=6)
            date = SEASONS[season]
            far = np.stack([band(date, b, 'far') for b in ('B04', 'B03', 'B02')], -1)
            cx, cy = self.ox + (self.x0 + self.x1) // 2, self.oy - (self.z0 + self.z1) // 2
            px, half = 2 * FAR_RADIUS // 50, FAR_RADIUS // 50
            col, row = (cx - 240000) // 50 - half, (525000 - cy) // 50 - half
            crop = np.zeros((px, px, 3), np.float32) + 0.05
            sr, sc = max(row, 0), max(col, 0)
            part = far[sr:row + px, sc:col + px]
            crop[sr - row:sr - row + part.shape[0], sc - col:sc - col + part.shape[1]] = part
            far = np.sqrt(np.clip(crop / SCALE[season], 0, 1))
            Image.fromarray((far * 255 + 0.5).astype(np.uint8)).save(folder / f'far-{season}.webp', quality=72, method=6)

    def far_grid(self):
        dem = np.load(CACHE / 'dem_far100.npy')
        n = 2 * FAR_RADIUS // FAR_STEP + 1
        cx, cz = (self.x0 + self.x1) // 2, (self.z0 + self.z1) // 2
        gx, gz = np.meshgrid(cx - FAR_RADIUS + np.arange(n) * FAR_STEP, cz - FAR_RADIUS + np.arange(n) * FAR_STEP)
        h = sample(dem, self.ox + gx, self.oy - gz, west=230000, top=535000, res=100)
        h -= np.hypot(gx - cx, gz - cz) ** 2 / (2 * 7.4e6)  # curvature with refraction
        return np.round(h).astype(np.int32), cx - FAR_RADIUS, cz - FAR_RADIUS

    # -------------------------------------------------------- vector layers

    def buildings(self, landmarks):
        s, dense = self.s, gaussian_filter((np.load(CACHE / 'wc_near.npy') == 50).astype(np.float32), 9)
        industry = shapely.union_all([g for g, p in load('base', 'land_use') if p.get('class') in ('industrial', 'works')])
        shapely.prepare(industry)
        half = np.array([p for p in self.half])
        tree = STRtree([LineString([a, b]) for a, b in zip(self.line.coords[:-1], self.line.coords[1:])])
        keep, names = [], []
        summer = s.palette['summer']
        for g, p in load('buildings', 'building'):
            if not g.intersects(self.area) or g.area < 14:
                continue
            c = g.centroid
            away = self.line.distance(g)
            if away > 2400 or (away > 1500 and g.area < 130) or s.secret.intersects(g):
                continue
            if any(m.intersects(g) for m in landmarks) or p.get('class') in ('bunker', 'hangar', 'military'):
                continue
            for part in getattr(g, 'geoms', [g]):
                if part.area < 14:
                    continue
                i = int(tree.nearest(part))
                room = half[min(i, len(half) - 1)] + 2.6
                if self.line.distance(part) < room:
                    ring = self.line.coords
                    local = LineString([ring[k % (len(ring) - 1)] for k in range(i - 24, i + 25)])
                    part = part.difference(local.buffer(room))
                    part = max(getattr(part, 'geoms', [part]), key=lambda q: q.area)
                    if part.is_empty or part.area < 40:
                        continue
                ring = part.simplify(0.45 if part.area < 800 else 0.9)
                if ring.geom_type != 'Polygon' or len(ring.exterior.coords) < 4:
                    continue
                kind, height = self.describe(part, p, float(sample(dense, c.x, c.y)[0]), industry.contains(c), away)
                name = p.get('@name') or ''
                label = 0
                if kind in (SCHOOL, PUBLIC, CHURCH) and any(w in name for w in PUBLIC_WORDS) and away < 500 and part.area > 160:
                    names.append(name)
                    label = len(names)
                r, gr, b = summer[int((NORTH - c.y) / 10), int((c.x - WEST) / 10)]
                tone = [min(31, int(math.sqrt(v / 0.42) * 32)) for v in (r, gr, b)]
                pts = np.array(ring.exterior.coords[:-1])
                if not ring.exterior.is_ccw:
                    pts = pts[::-1]
                keep.append((kind, height, tone, label, pts))
        # Neighbouring apartment blocks share one height unless the map says otherwise.
        known = [(k[4].mean(0), k[1]) for k in keep if k[0] == APARTMENT and k[1] > 0]
        for i, (kind, height, tone, label, pts) in enumerate(keep):
            if kind == APARTMENT and height <= 0:
                c = pts.mean(0)
                near = [(np.hypot(*(c - q)), h) for q, h in known]
                best = min(near, default=(1e9, 0))
                seed = int(c[0] // 260 * 7919 + c[1] // 260 * 104729) % 100
                height = best[1] if best[0] < 170 else 15 * 2.85 if seed < 62 else 12 * 2.85 if seed < 78 else 18 * 2.85
                keep[i] = (kind, height, tone, label, pts)
        order = sorted(range(len(keep)), key=lambda i: (int(keep[i][4][0][0] // 256), int(keep[i][4][0][1] // 256)))
        out, px, pz = [], 0, 0
        for i in order:
            kind, height, tone, label, pts = keep[i]
            lx, lz = self.local(pts[:, 0], pts[:, 1])
            q = np.round(np.column_stack([lx, lz]) * 10).astype(int)
            q = q[np.any(q != np.roll(q, 1, 0), axis=1)]
            if len(q) < 3:
                continue
            out += [kind, round(height * 10), tone[0] << 10 | tone[1] << 5 | tone[2], label, len(q), q[0][0] - px, q[0][1] - pz]
            px, pz = q[0]
            out += np.diff(q, axis=0).flatten().tolist()
        return varint(out), len(order), names

    def describe(self, g, p, dense, industrial, away):
        kind = CLASS.get(p.get('class'))
        floors, height, area = p.get('num_floors'), p.get('height'), g.area
        seed = int(abs(g.centroid.x * 13 + g.centroid.y * 7)) % 100
        corners = np.array(g.minimum_rotated_rectangle.exterior.coords) if g.minimum_rotated_rectangle.geom_type == 'Polygon' else None
        long = short = math.sqrt(area)
        if corners is not None:
            sides = np.hypot(*(np.diff(corners[:3], axis=0).T))
            long, short = max(sides), min(sides)
        if kind is None:
            if industrial:
                kind = FACTORY if area > 90 else SHED
            elif dense > 0.62:
                slab = long > 36 and 8.5 < short < 17 and long / short > 2.8
                kind = (APARTMENT if slab else HOUSE if area < 135 else VILLA if area < 310 and seed < 62 else SHOP if area < 1100 else OFFICE)
            else:
                kind = HOUSE if area < 170 else BARN if area < 900 else FACTORY
                if long / max(short, 1) > 5 and short < 9.5:
                    kind = GREENHOUSE
        if height:
            return kind, float(height)
        if floors:
            return kind, floors * (2.85 if kind in (APARTMENT, VILLA) else 3.5) + 1
        if kind == APARTMENT:
            return kind, 5 * 3.0 if area < 260 or long < 26 else -1
        return kind, {
            HOUSE: 3.5 if area < 85 or seed < 55 else 6.4,
            VILLA: 9.4 if seed < 55 else 12.4,
            SHOP: 7.4 if area < 150 else 7.4 + (seed % 4) * 3.5,
            OFFICE: 11 + (seed % 5) * 3.6,
            FACTORY: 7.5 + min(5, area / 900) + seed % 3,
            SCHOOL: 7 if area < 350 else 14.4,
            PUBLIC: 8 if area < 500 else 12,
            HOTEL: 19 + (seed % 5) * 3.2,
            GREENHOUSE: 3.1, BARN: 5.2, CHURCH: 9.5, SHED: 3.2,
        }[kind]

    def roads(self):
        """Side roads and railways, minus whatever the drivable route already covers."""
        out, names, count, px, pz = [], [''], 0, 0, 0
        route = self.line.buffer(float(np.max(self.half)) * 0.55 + 3.5)
        shapely.prepare(route)
        for g, p in load('transportation', 'segment'):
            kind = ROAD_CLASS.get(p.get('class'))
            if kind is None or p.get('subtype') not in ('road', 'rail') or not g.intersects(self.area):
                continue
            away = self.line.distance(g)
            if away > (2300 if kind < 9 or kind == 15 else 500) or (kind > 9 and kind != 15 and away > 260):
                continue
            if self.s.secret.intersects(g):
                g = g.difference(self.s.secret)
            flags = json.loads(p.get('road_flags') or p.get('rail_flags') or '[]')
            width = ROAD_WIDTH[kind]
            rules = json.loads(p.get('width_rules') or '[]')
            if rules:
                width = float(np.clip(rules[0]['value'], 1.2, 16))
            if p.get('subclass') == 'link':
                width = 6
            name = p.get('@name') or ''
            if name not in names:
                names.append(name)
            for line, bridge, tunnel in self.stretches(g, flags, route if kind < 9 else None):
                pts = np.array(line.simplify(0.35).coords)[:, :2]
                lx, lz = self.local(pts[:, 0], pts[:, 1])
                q = np.round(np.column_stack([lx, lz]) * 5).astype(int)
                out += [kind, round(width * 10), bridge | tunnel << 1,
                        names.index(name), len(q), q[0][0] - px, q[0][1] - pz]
                px, pz = q[0]
                out += np.diff(q, axis=0).flatten().tolist()
                count += 1
        return varint(out), count, names

    @staticmethod
    def stretches(g, flags, route):
        """Split a street where bridges and tunnels begin, then drop what the route covers."""
        whole = getattr(g, 'geoms', [g])
        for line in whole:
            if line.geom_type != 'LineString':
                continue
            marks = {0.0, 1.0}
            for f in flags:
                marks |= {float(np.clip(v, 0, 1)) for v in (f.get('between') or (0, 1))}
            marks = sorted(marks)
            for a, b in zip(marks[:-1], marks[1:]):
                mid = (a + b) / 2
                on = {v for f in flags if (f.get('between') or (0, 1))[0] <= mid <= (f.get('between') or (0, 1))[1] for v in f['values']}
                part = substring(line, a, b, normalized=True) if len(marks) > 2 else line
                if route is not None and route.intersects(part):
                    part = part.difference(route)
                for piece in getattr(part, 'geoms', [part]):
                    if piece.geom_type == 'LineString' and piece.length >= 5:
                        yield piece, int('is_bridge' in on), int('is_tunnel' in on)

    def patches(self):
        """Car parks, pitches, playgrounds ... painted onto the ground near the road."""
        kinds = {'parking': 0, 'pitch': 1, 'playground': 2, 'school': 3, 'greenhouse': 4, 'garden': 5, 'green': 6, 'bunker': 7,
                 'fairway': 8, 'plaza': 9, 'pedestrian': 9, 'track': 10, 'cemetery': 11, 'bare_rock': 12, 'sand': 13, 'park': 14}
        out, count, px, pz = [], 0, 0, 0
        found = [(g, p) for layer in ('land_use', 'infrastructure', 'land') for g, p in load('base', layer)
                 if 'Polygon' in g.geom_type and p.get('class') in kinds and g.area > 60 and g.distance(self.line) < 700]
        for g, p in sorted(found, key=lambda f: -f[0].area):
            if self.s.secret.intersects(g):
                continue
            for part in getattr(g, 'geoms', [g]):
                q = np.array(part.simplify(0.6).exterior.coords[:-1])
                if len(q) < 3:
                    continue
                q = np.round(np.column_stack(self.local(q[:, 0], q[:, 1])) * 5).astype(int)
                out += [kinds[p['class']], len(q), q[0][0] - px, q[0][1] - pz]
                px, pz = q[0]
                out += np.diff(q, axis=0).flatten().tolist()
                count += 1
        return varint(out), count

    def surfaces(self):
        """Open water as polygons; the terrain itself cuts the shoreline."""
        out, count, px, pz = [], 0, 0, 0
        for g, level, _ in self.wet:
            if g.area < 2500 and g.distance(self.line) > 400:
                continue
            sheet = g.intersection(self.area).simplify(3).buffer(14, quad_segs=2).simplify(3)
            for part in getattr(sheet, 'geoms', [sheet]):
                if part.geom_type != 'Polygon' or part.area < 200:
                    continue
                rings = [part.exterior] + [r for r in part.interiors if Polygon(r).area > 3000]
                out += [round(level * 10), len(rings)]
                for r in rings:
                    q = np.array(r.coords[:-1])
                    q = np.round(np.column_stack(self.local(q[:, 0], q[:, 1]))).astype(int)
                    out += [len(q), q[0][0] - px, q[0][1] - pz]
                    px, pz = q[0]
                    out += np.diff(q, axis=0).flatten().tolist()
                count += 1
        return varint(out), count

    def places(self):
        cx, cy = self.ox + (self.x0 + self.x1) / 2, self.oy - (self.z0 + self.z1) / 2
        peaks = []
        for g, p in load('base', 'land'):
            if p.get('class') == 'peak' and p.get('@name') and p.get('elevation') and p['@name'] not in ('삼각점',) and '제' not in p['@name']:
                x, z = self.local(g.x, g.y)
                if math.hypot(g.x - cx, g.y - cy) < 24000 and (p['elevation'] > 300 or self.line.distance(g) < 5000):
                    peaks.append([p['@name'], round(x), p['elevation'], round(z)])
        towers, lines = [], []
        for g, p in load('base', 'infrastructure'):
            if not g.intersects(self.area) or self.s.secret.intersects(g):
                continue
            if p.get('class') == 'power_tower' and self.line.distance(g) < 2600:
                c = g.centroid
                towers.append([round(v, 1) for v in self.local(c.x, c.y)])
            elif p.get('class') == 'power_line':
                for part in getattr(g, 'geoms', [g]):
                    lines.append([round(v) for c in part.coords for v in self.local(c[0], c[1])])
        trees = []
        for g, p in load('base', 'land'):
            if p.get('class') == 'tree_row' and g.distance(self.line) < 900:
                for part in getattr(g, 'geoms', [g]):
                    for d in np.arange(3, part.length, 7.5):
                        c = part.interpolate(d)
                        trees += [round(v, 1) for v in self.local(c.x, c.y)]
            elif p.get('class') == 'tree' and g.geom_type == 'Point' and g.distance(self.line) < 900:
                trees += [round(v, 1) for v in self.local(g.x, g.y)]
        return {'peaks': sorted(peaks, key=lambda p: -p[2]), 'towers': towers, 'lines': lines, 'trees': trees}

    # -------------------------------------------------------- output

    def widths(self):
        """Half width of the carriageway every 5 m, mirroring src/game/route.js."""
        style = {'school': (3.05, .36, .14), 'city': (3.1, .44, .15), 'business': (3.35, .55, .25), 'park': (3.2, .61, .15),
                 'avenue': (3.3, .58, .35), 'valley': (3.2, .71, .1), 'lake': (3.15, .8, .1), 'mountain': (3.05, .5, .1),
                 'arterial': (3.5, 1.3, .74), 'ramp': (3.25, .68, .1), 'village': (2.95, .44, .08), 'spring': (3, .42, .1), 'cherry': (3.1, .54, .1)}
        sections = self.route['sections']
        half = []
        for i in range(len(self.x)):
            section = [q for q in sections if q[0] <= i * 5] or [sections[-1]]
            _, _, lanes, _, look = section[-1]
            lane, shoulder, median = style[look]
            half.append(median + lane * lanes + shoulder)
        return half

    def build(self):
        folder = OUT / self.key
        folder.mkdir(parents=True, exist_ok=True)
        self.half = self.widths()
        y = self.profile()
        marks = [LineString([(self.ox + a, self.oy - b), (self.ox + c, self.oy - d)]).buffer(r)
                 for a, b, c, d, r in self.route.get('clear', [])]
        named = [Polygon([(self.ox + bx + c * ux * w / 2 + s * uz * d / 2, self.oy - (bz - s * ux * w / 2 + c * uz * d / 2))
                          for ux, uz in ((-1, -1), (1, -1), (1, 1), (-1, 1))]).buffer(3)
                 for bx, _, bz, a, w, d, h, kind, *name in self.route['buildings'] if name
                 for c, s in ((math.cos(a), math.sin(a)),)]
        houses, n_houses, labels = self.buildings(marks + named)
        roads, n_roads, road_names = self.roads()
        patches, n_patches = self.patches()
        water, n_water = self.surfaces()
        shore, body, levels = self.shoreline()
        far, fx, fz = self.far_grid()
        route = {k: self.route[k] for k in ('stops', 'sections', 'spans', 'branches', 'stopsigns', 'yards', 'locations')}
        route['ramps'] = self.route.get('ramps', [])
        route['buildings'] = [b for b in self.route['buildings'] if len(b) > 8 and b[8]]
        pack = Pack(key=self.key, origin=self.route['origin'], box=[self.x0, self.z0, self.x1, self.z1], levels=levels,
                    far={'x': fx, 'z': fz, 'step': FAR_STEP, 'size': 2 * FAR_RADIUS}, scale=SCALE,
                    counts={'buildings': n_houses, 'roads': n_roads, 'patches': n_patches, 'water': n_water},
                    labels=labels, roadNames=road_names, route=route, places=self.places())
        pack.add('path', varint(np.diff(np.round(np.column_stack([self.x, y, self.z]) * 100).astype(int), axis=0, prepend=0).flatten()), points=len(y))
        pack.grid('ground', self.ground_grid(y), step=20, unit=0.1)
        pack.grid('shore', shore + 64, step=10)
        pack.add('body', body.tobytes(), step=10)
        cover = self.covers()
        pack.add('cover', cover.tobytes(), step=10, rows=cover.shape[0], cols=cover.shape[1])
        pack.grid('far', far)
        for name, data in (('houses', houses), ('roads', roads), ('patches', patches), ('water', water)):
            pack.add(name, data)
        pack.save(folder / 'base.bin')
        self.images(folder)
        size = {f.name: round(f.stat().st_size / 1024) for f in sorted(folder.iterdir())}
        grade = np.abs(np.diff(y)).max() / 5
        print(self.key, f'{n_houses} buildings, {n_roads} roads, {n_patches} patches, {n_water} water, grade {grade:.1%}, levels {levels[:8]}', size, flush=True)
        return y


if __name__ == '__main__':
    survey = Survey()
    print('survey ready', flush=True)
    wanted = sys.argv[1:] or ['lake', 'river', 'spa', 'west']
    for key in wanted:
        Course(survey, key).build()
