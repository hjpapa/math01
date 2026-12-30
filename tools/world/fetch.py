"""Download the open data the game world is built from into tools/cache.

Everything comes from public, key-less archives:
  * Overture Maps vector tiles   (buildings, roads, land use, water, facilities)
  * Sentinel-2 L2A reflectance   (one cloud-free day per season)
  * Copernicus DEM GLO-30        (terrain)
  * ESA WorldCover 2021          (10 m land cover)

    pip install -r tools/world/requirements.txt
    python tools/world/fetch.py && python tools/world/build.py
"""
import concurrent.futures as cf
import gzip
import math
import os
import pickle
import re
from pathlib import Path

import mapbox_vector_tile as mvt
import numpy as np
import rasterio
import requests
from pmtiles.reader import Reader
from rasterio.transform import from_origin
from rasterio.warp import Resampling, reproject

CACHE = Path(__file__).resolve().parents[1] / 'cache'
RELEASE = os.environ.get('OVERTURE_RELEASE', '2026-12-16.0')
OVERTURE = f'https://overturemaps-extras-us-west-2.s3.us-west-2.amazonaws.com/tiles/{RELEASE}/'
SENTINEL = 'https://sentinel-cogs.s3.us-west-2.amazonaws.com/'
WORLDCOVER = 'https://esa-worldcover.s3.eu-central-1.amazonaws.com/v200/2021/map/ESA_WorldCover_10m_2021_v200_N36E126_Map.tif'

# EPSG:5186 windows: (west, east, south, north, metres per pixel)
NEAR = (266000, 296000, 464000, 502000, 10)
FAR = (240000, 325000, 440000, 525000, 50)
# Cloud-free acquisition days. The last three only feed the vegetation classifier.
SEASONS = {'spring': '20250426', 'summer': '20250725', 'autumn': '20261107', 'winter': '20230102'}
CLASSIFY = [('20231208', 'B04,B08'), ('20260531', 'B04,B08,B03'), ('20250725', 'B08')]

os.environ.setdefault('GDAL_DISABLE_READDIR_ON_OPEN', 'EMPTY_DIR')
os.environ.setdefault('VSI_CACHE', 'TRUE')
http = requests.Session()


def warp(url, window, method, dtype, nodata):
    west, east, south, north, res = window
    out = np.full((int((north - south) / res), int((east - west) / res)), nodata, dtype)
    with rasterio.open('/vsicurl/' + url) as src:
        reproject(rasterio.band(src, 1), out, dst_transform=from_origin(west, north, res, res),
                  dst_crs='EPSG:5186', resampling=method, src_nodata=0 if dtype == np.uint16 else None, dst_nodata=nodata)
    return out


def sentinel(job):
    date, band, kind = job
    path = CACHE / 's2' / f'{date}_{band}_{kind}.npy'
    if path.exists():
        return
    window = NEAR if kind == 'near' else FAR
    mosaic = None
    for tile in ('DF', 'CF', 'DG', 'CG'):
        prefix = f'sentinel-s2-l2a-cogs/52/S/{tile}/{int(date[:4])}/{int(date[4:6])}/'
        listing = http.get(SENTINEL, params={'list-type': '2', 'prefix': prefix, 'delimiter': '/'}, timeout=40).text
        for scene in sorted(re.findall(r'<CommonPrefixes><Prefix>([^<]+)</Prefix>', listing)):
            if f'_{date}_' not in scene:
                continue
            part = warp(f'{SENTINEL}{scene}{band}.tif', window, Resampling.cubic if kind == 'near' else Resampling.average, np.uint16, 0)
            mosaic = part if mosaic is None else np.where(mosaic == 0, part, mosaic)
    path.parent.mkdir(parents=True, exist_ok=True)
    np.save(path, mosaic)
    print('sentinel', *job)


def elevation():
    tile = lambda n, e: (f'https://copernicus-dem-30m.s3.amazonaws.com/Copernicus_DSM_COG_10_N{n:02d}_00_E{e:03d}_00_DEM/'
                         f'Copernicus_DSM_COG_10_N{n:02d}_00_E{e:03d}_00_DEM.tif')
    core = [tile(n, e) for n in (36, 37) for e in (127, 128)]
    for name, urls, window, method in (
            ('dem_near10', core, (264000, 298000, 462000, 504000, 10), Resampling.cubic),
            ('dem_far100', core + [tile(35, 127), tile(35, 128)], (230000, 335000, 430000, 535000, 100), Resampling.average)):
        path = CACHE / f'{name}.npy'
        if path.exists():
            continue
        out = None
        for url in urls:
            part = warp(url, window, method, np.float32, -9999)
            out = part if out is None else np.where(out == -9999, part, out)
        np.save(path, out)
        print('elevation', name)
    path = CACHE / 'wc_near.npy'
    if not path.exists():
        np.save(path, warp(WORLDCOVER, NEAR, Resampling.nearest, np.uint8, 0))
        print('land cover')


def overture(theme, box, zoom):
    path = CACHE / f'{theme}.pkl'
    if path.exists():
        return
    blocks = {}

    def read(offset, length):
        if (offset, length) not in blocks:
            r = http.get(OVERTURE + theme + '.pmtiles', headers={'Range': f'bytes={offset}-{offset + length - 1}'}, timeout=60)
            r.raise_for_status()
            blocks[offset, length] = r.content
        return blocks[offset, length]

    def tile(lon, lat):
        n = 2 ** zoom
        return int((lon + 180) / 360 * n), int((1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * n)

    reader = Reader(read)
    reader.header()
    west, south, east, north = box
    (x0, y0), (x1, y1) = tile(west, north), tile(east, south)

    def one(at):
        data = reader.get(zoom, *at)
        if data and data[:2] == b'\x1f\x8b':
            data = gzip.decompress(data)
        return at, mvt.decode(data, default_options={'y_coord_down': True}) if data else None

    with cf.ThreadPoolExecutor(12) as pool:
        tiles = {k: v for k, v in pool.map(one, [(x, y) for x in range(x0, x1 + 1) for y in range(y0, y1 + 1)]) if v}
    pickle.dump({'z': zoom, 'tiles': tiles}, open(path, 'wb'))
    print('overture', theme, len(tiles), 'tiles')


if __name__ == '__main__':
    CACHE.mkdir(exist_ok=True)
    elevation()
    for theme in ('buildings', 'transportation'):
        overture(theme, (127.76, 36.79, 128.08, 37.09), 14)
    overture('base', (127.70, 36.70, 128.20, 37.15), 13)
    jobs = [(d, b, k) for d in SEASONS.values() for b in ('B04', 'B03', 'B02') for k in ('near', 'far')]
    jobs += [(d, b, 'near') for d, bands in CLASSIFY for b in bands.split(',')]
    with cf.ThreadPoolExecutor(8) as pool:
        list(pool.map(sentinel, jobs))
