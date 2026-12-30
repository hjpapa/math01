"""Write src/data/courses.json: the light-weight course maps shown in the menus."""
import json
from pathlib import Path

import numpy as np
from shapely.geometry import LineString, box

from features import load

ROOT = Path(__file__).resolve().parents[2]
ROUTES = Path(__file__).resolve().parent / 'routes'


def flat(coords, ox, oy):
    return [int(v) for x, y, *_ in coords for v in (round(x - ox), round(oy - y))]


def overview(key, water, roads):
    route = json.loads((ROUTES / f'{key}.json').read_text())
    ox, oy = route['origin']
    path = np.array(route['path']).reshape(-1, 3)
    ring = [(ox + x, oy - z) for x, _, z in path] + [(ox + path[0][0], oy - path[0][2])]
    line = LineString(ring)
    west, south, east, north = line.bounds
    view = box(west - 900, south - 900, east + 900, north + 900)
    lakes = []
    for g, p in water:
        if 'Polygon' in g.geom_type and g.area > 6000 and g.intersects(view):
            part = g.intersection(view).simplify(14)
            for q in getattr(part, 'geoms', [part]):
                if q.geom_type == 'Polygon' and q.area > 6000:
                    lakes.append([flat(r.coords[:-1], ox, oy) for r in [q.exterior, *q.interiors]])
    streets = []
    for g, p in roads:
        if p.get('class') in ('motorway', 'trunk', 'primary', 'secondary', 'tertiary') and g.intersects(view):
            part = g.intersection(view).simplify(12)
            streets += [flat(q.coords, ox, oy) for q in getattr(part, 'geoms', [part]) if q.geom_type == 'LineString' and q.length > 120]
    return {'length': len(path) * 5, 'stops': route['stops'], 'locations': route['locations'], 'origin': route['origin'],
            'path': [int(round(v)) for x, _, z in path[::2] for v in (x, z)], 'water': lakes, 'streets': streets}


if __name__ == '__main__':
    water, roads = load('base', 'water'), load('transportation', 'segment')
    data = {key: overview(key, water, roads) for key in ('lake', 'river', 'spa', 'west')}
    out = ROOT / 'src' / 'data' / 'courses.json'
    out.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')))
    print(out, out.stat().st_size // 1024, 'KB', {k: (len(v['water']), len(v['streets'])) for k, v in data.items()})
