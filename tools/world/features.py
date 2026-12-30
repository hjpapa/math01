"""Turn clipped Overture vector tiles back into whole features in EPSG:5186."""
import pickle
from collections import defaultdict
from pathlib import Path

import numpy as np
from pyproj import Transformer
from shapely.geometry import LineString, MultiLineString, MultiPolygon, Point, Polygon
from shapely.ops import linemerge, unary_union

CACHE = Path(__file__).resolve().parents[1] / 'cache'
KOREA = Transformer.from_crs(4326, 5186, always_xy=True)


def _points(ring, x, y, z, extent):
    a = np.asarray(ring, float)
    n = 2 ** z
    lon = (x + a[:, 0] / extent) / n * 360 - 180
    lat = np.degrees(np.arctan(np.sinh(np.pi * (1 - 2 * (y + a[:, 1] / extent) / n))))
    return np.stack(KOREA.transform(lon, lat), 1)


def _shape(geometry, *at):
    kind, c = geometry['type'], geometry['coordinates']
    ring = lambda r: _points(r, *at)
    poly = lambda p: Polygon(ring(p[0]), [ring(r) for r in p[1:] if len(r) > 3])
    if kind in ('Point', 'MultiPoint'):
        return Point(ring([c if kind == 'Point' else c[0]])[0])
    if kind == 'LineString':
        return LineString(ring(c)) if len(c) > 1 else None
    if kind == 'MultiLineString':
        return MultiLineString([ring(r) for r in c if len(r) > 1])
    if kind == 'Polygon':
        return poly(c) if len(c[0]) > 3 else None
    return MultiPolygon([poly(p) for p in c if len(p[0]) > 3])


def _join(parts):
    kind = parts[0].geom_type
    if 'Polygon' in kind:
        parts = [g if g.is_valid else g.buffer(0) for g in parts]
        return parts[0] if len(parts) == 1 else unary_union([g.buffer(0.06) for g in parts]).buffer(-0.06)
    if 'Line' in kind and len(parts) > 1:
        whole = unary_union(parts)
        return linemerge(whole) if whole.geom_type != 'LineString' else whole
    return parts[0]


def load(theme, layer):
    """[(geometry, properties)] for one layer; merged results are cached."""
    path = CACHE / f'{theme}_{layer}.pkl'
    if path.exists():
        return pickle.load(open(path, 'rb'))
    source = pickle.load(open(CACHE / f'{theme}.pkl', 'rb'))
    parts, props = defaultdict(list), {}
    for (x, y), layers in source['tiles'].items():
        if layer not in layers:
            continue
        for i, f in enumerate(layers[layer]['features']):
            g = _shape(f['geometry'], x, y, source['z'], layers[layer].get('extent', 4096))
            if g is None or g.is_empty:
                continue
            key = f['properties'].get('id') or (x, y, i)
            parts[key].append(g)
            props.setdefault(key, f['properties'])
    out = [(g, props[k]) for k, g in ((k, _join(v)) for k, v in parts.items()) if not g.is_empty]
    pickle.dump(out, open(path, 'wb'))
    return out
