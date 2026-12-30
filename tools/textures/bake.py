"""Grow tileable ground textures grain by grain (public/textures/*.webp).

Blades, leaves and stones are splatted with a depth test, which gives matching colour and
height for free. Colours are sRGB; the normal strip stores x, y and cavity.
"""
import math
from pathlib import Path

import numpy as np
from numba import njit
from PIL import Image
from scipy.ndimage import gaussian_filter

OUT = Path(__file__).resolve().parents[2] / 'public' / 'textures'


def lattice(n, cells, rng):
    from scipy.ndimage import zoom
    g = np.pad(rng.random((cells, cells)), 3, mode='wrap')
    up = zoom(g, n / cells, order=3, mode='nearest', grid_mode=True)
    c = 3 * n // cells
    return up[c:c + n, c:c + n]


def fbm(n, cells, octaves, seed, gain=0.5):
    rng = np.random.default_rng(seed)
    total, amp, norm = np.zeros((n, n)), 1.0, 0.0
    for o in range(octaves):
        if cells * 2 ** o > n // 2:
            break
        total += amp * lattice(n, cells * 2 ** o, rng)
        norm += amp
        amp *= gain
    return total / norm


@njit(cache=True, fastmath=True)
def stones(rgb, z, px, py, rad, asp, ang, base, col, rough, bump):
    n = z.shape[0]
    for i in range(len(px)):
        r, c, s = rad[i], math.cos(ang[i]), math.sin(ang[i])
        for y in range(int(py[i] - r) - 1, int(py[i] + r) + 2):
            for x in range(int(px[i] - r) - 1, int(px[i] + r) + 2):
                dx, dy = x - px[i], y - py[i]
                u, v = (dx * c + dy * s) / r, (dy * c - dx * s) / (r * asp[i])
                w = 1 + rough * math.sin(5 * math.atan2(v, u) + i)
                d = (abs(u) ** 2.6 + abs(v) ** 2.6) * w
                if d >= 1:
                    continue
                h = base[i] + r * bump * (1 - d) ** 0.5
                a, b = y % n, x % n
                if h > z[a, b]:
                    z[a, b] = h
                    f = 0.72 + 0.28 * (1 - d) ** 0.4 + 0.05 * math.sin(x * 0.9 + i) * math.cos(y * 1.1)
                    for k in range(3):
                        rgb[a, b, k] = col[i, k] * f


@njit(cache=True, fastmath=True)
def blades(rgb, z, px, py, ang, length, width, bend, base, rise, col):
    n = z.shape[0]
    for i in range(len(px)):
        steps = int(length[i] * 1.6) + 2
        a = ang[i]
        x, y = px[i], py[i]
        for s in range(steps):
            t = s / steps
            x += math.cos(a) * length[i] / steps
            y += math.sin(a) * length[i] / steps
            a += bend[i] / steps
            w = width[i] * (1 - t) ** 0.6 * min(1.0, 0.45 + t * 3)
            h = base[i] + rise[i] * math.sin(t * 2.2)
            nx, ny = -math.sin(a), math.cos(a)
            k = int(w) + 1
            for q in range(-k, k + 1):
                if abs(q) > w:
                    continue
                r, c = int(y + ny * q) % n, int(x + nx * q) % n
                hh = h + 0.4 * (1 - abs(q) / (w + 0.01))
                if hh > z[r, c]:
                    z[r, c] = hh
                    f = (0.5 + 0.62 * t) * (1.0 if q >= 0 else 0.84)
                    for m in range(3):
                        rgb[r, c, m] = col[i, m] * f


@njit(cache=True, fastmath=True)
def leaves(rgb, z, px, py, ang, size, slim, curl, base, col, lobes):
    n = z.shape[0]
    for i in range(len(px)):
        r, c, s = size[i], math.cos(ang[i]), math.sin(ang[i])
        for y in range(int(py[i] - r) - 1, int(py[i] + r) + 2):
            for x in range(int(px[i] - r) - 1, int(px[i] + r) + 2):
                dx, dy = x - px[i], y - py[i]
                u, v = (dx * c + dy * s) / r, (dy * c - dx * s) / r
                if abs(u) >= 1:
                    continue
                edge = slim[i] * (1 - u * u) ** 0.75 * (1 + 0.24 * u) * (1 + lobes[i] * math.sin(u * 13))
                if abs(v) > edge:
                    continue
                e = abs(v) / (edge + 1e-6)
                h = base[i] + r * curl[i] * (e * e * 0.5 + u * u * 0.35)
                a, b = y % n, x % n
                if h > z[a, b]:
                    z[a, b] = h
                    vein = 0.8 if abs(v) < 0.025 or abs((v / (edge + 1e-6) * 0.8 + u * 3.2) % 0.5) < 0.05 else 1.0
                    f = vein * (0.82 + 0.2 * (0.5 - 0.5 * v / (edge + 1e-6)))
                    for k in range(3):
                        rgb[a, b, k] = col[i, k] * f


def pick(rng, colors, n, spread=0.12):
    c = np.array(colors, float)[rng.integers(0, len(colors), n)]
    return np.clip(c * (1 + rng.normal(0, spread, (n, 1))) + rng.normal(0, 0.012, (n, 3)), 0, 1)


def ground(n, seed, colour, relief=3.0):
    rgb = np.empty((n, n, 3))
    f = fbm(n, 6, 7, seed, 0.62)[..., None]
    rgb[:] = np.array(colour) * (0.55 + 0.9 * f)
    return rgb, (f[..., 0] - 0.5) * relief


def grass(n, seed, tones, dry, count, length):
    rng = np.random.default_rng(seed)
    rgb, z = ground(n, seed, (0.17, 0.14, 0.09))
    m = count
    order = np.sort(rng.random(m))
    col = pick(rng, tones, m, 0.16)
    old = rng.random(m) < dry
    col[old] = pick(rng, [(0.62, 0.55, 0.33), (0.52, 0.45, 0.26), (0.7, 0.63, 0.42)], old.sum(), 0.1)
    col *= (0.42 + 0.58 * order)[:, None]
    blades(rgb, z, rng.random(m) * n, rng.random(m) * n, rng.random(m) * 6.283, rng.uniform(*length, m), rng.uniform(1.2, 2.7, m),
           rng.normal(0, 0.9, m), order * 9, rng.uniform(2, 9, m), col)
    return rgb, z


def litter(n, seed):
    rng = np.random.default_rng(seed)
    rgb, z = ground(n, seed, (0.2, 0.15, 0.1))
    m = 900
    blades(rgb, z, rng.random(m) * n, rng.random(m) * n, rng.random(m) * 6.28, rng.uniform(30, 150, m), rng.uniform(1, 3, m), rng.normal(0, 0.5, m),
           rng.random(m) * 3, rng.uniform(0, 3, m), pick(rng, [(0.3, 0.22, 0.15), (0.38, 0.3, 0.22)], m))
    m = 5200
    order = np.sort(rng.random(m))
    col = pick(rng, [(0.47, 0.31, 0.18), (0.58, 0.41, 0.24), (0.38, 0.25, 0.15), (0.66, 0.5, 0.31), (0.5, 0.36, 0.25), (0.34, 0.24, 0.17)], m, 0.14)
    col *= (0.38 + 0.62 * order)[:, None]
    leaves(rgb, z, rng.random(m) * n, rng.random(m) * n, rng.random(m) * 6.283, rng.uniform(14, 40, m), rng.uniform(0.2, 0.46, m),
           rng.normal(0.05, 0.16, m), order * 12, col, np.where(rng.random(m) < 0.4, 0.22, 0.03))
    m = 2600
    blades(rgb, z, rng.random(m) * n, rng.random(m) * n, rng.random(m) * 6.28, rng.uniform(18, 46, m), rng.uniform(0.6, 1.1, m), rng.normal(0, 0.3, m),
           8 + rng.random(m) * 5, rng.uniform(0, 1, m), pick(rng, [(0.6, 0.42, 0.24), (0.45, 0.31, 0.18)], m))
    return rgb, z


def soil(n, seed):
    rng = np.random.default_rng(seed)
    rgb, z = ground(n, seed, (0.48, 0.37, 0.26), 9)
    m = 9000
    r = rng.pareto(2.6, m) * 1.6 + 1.2
    stones(rgb, z, rng.random(m) * n, rng.random(m) * n, np.minimum(r, 15), rng.uniform(0.6, 1, m), rng.random(m) * 6.28, rng.normal(-1, 2.2, m),
           pick(rng, [(0.5, 0.4, 0.29), (0.42, 0.33, 0.24), (0.57, 0.48, 0.37), (0.46, 0.41, 0.35)], m), 0.12, 0.8)
    m = 700
    blades(rgb, z, rng.random(m) * n, rng.random(m) * n, rng.random(m) * 6.28, rng.uniform(12, 50, m), rng.uniform(0.6, 1.3, m), rng.normal(0, 0.8, m),
           rng.uniform(1, 4, m), rng.uniform(0, 3, m), pick(rng, [(0.55, 0.47, 0.3), (0.4, 0.38, 0.2)], m))
    return rgb, z


@njit(cache=True, fastmath=True)
def facets(n, cells, seed_pts, tilt, warp):
    """Broken faces: every Voronoi cell is its own tilted plane."""
    z, edge, tag = np.empty((n, n)), np.empty((n, n)), np.empty((n, n))
    for i in range(n):
        for j in range(n):
            x = (j / n + (warp[i, j] - 0.5) * 0.09) * cells
            y = (i / n + (warp[(i + n // 2) % n, j] - 0.5) * 0.09) * cells * 1.5
            cx, cy = int(math.floor(x)), int(math.floor(y))
            ny = int(cells * 1.5)
            d1, d2, bz, bt = 9.0, 9.0, 0.0, 0.0
            for a in range(-1, 2):
                for b in range(-1, 2):
                    p = seed_pts[(cy + a) % ny, (cx + b) % cells]
                    dx, dy = x - (cx + b + p[0]), y - (cy + a + p[1])
                    d = abs(dx) * 0.6 + math.sqrt(dx * dx + dy * dy) * 0.6
                    if d < d1:
                        d2, d1 = d1, d
                        q = tilt[(cy + a) % ny, (cx + b) % cells]
                        bz, bt = q[2] + dx * q[0] + dy * q[1], q[3]
                    elif d < d2:
                        d2 = d
            z[i, j], edge[i, j], tag[i, j] = bz, d2 - d1, bt
    return z, edge, tag


def rock(n, seed):
    rng = np.random.default_rng(seed)
    warp = fbm(n, 5, 6, seed + 1, 0.55)
    z, tone, dark = np.zeros((n, n)), np.zeros((n, n)), np.ones((n, n))
    for cells, amp in ((4, 60), (8, 34), (18, 15), (40, 6)):
        shape = (int(cells * 1.5), cells)
        pts, tilt = rng.random((*shape, 2)), rng.normal(0, 0.55, (*shape, 4))
        h, edge, tag = facets(n, cells, pts, tilt, warp)
        z += h * amp
        tone += tag * (0.09 if cells < 10 else 0.06)
        dark *= 1 - 0.62 * np.clip(1 - edge * 22, 0, 1) * (0.9 if cells < 20 else 0.5)
    grain = fbm(n, 60, 4, seed + 4, 0.7)
    z += (grain - 0.5) * 9
    tone = (0.62 + tone * 0.7 + (grain - 0.5) * 0.5 + (warp - 0.5) * 0.45) * dark
    warm = np.clip((fbm(n, 4, 6, seed + 7) - 0.47) * 4, 0, 1)[..., None]
    rgb = tone[..., None] * (np.array([0.66, 0.64, 0.6]) * (1 - warm) + np.array([0.68, 0.57, 0.44]) * warm)
    moss = (np.clip((fbm(n, 7, 7, seed + 11, 0.6) - 0.57) * 7, 0, 1) * 0.55)[..., None]
    return np.clip(rgb * (1 - moss) + np.array([0.34, 0.36, 0.2]) * moss * tone[..., None] * 1.4, 0, 1), z


def gravel(n, seed):
    rng = np.random.default_rng(seed)
    rgb, z = ground(n, seed, (0.32, 0.29, 0.25), 3)
    m = 7000
    order = np.sort(rng.random(m))
    stones(rgb, z, rng.random(m) * n, rng.random(m) * n, rng.uniform(4, 17, m), rng.uniform(0.6, 0.95, m), rng.random(m) * 6.28, order * 9,
           pick(rng, [(0.56, 0.54, 0.5), (0.47, 0.45, 0.42), (0.64, 0.6, 0.53), (0.4, 0.39, 0.38), (0.6, 0.55, 0.47)], m) * (0.55 + 0.45 * order)[:, None], 0.08, 0.7)
    return rgb, z


def asphalt(n, seed):
    rng = np.random.default_rng(seed)
    rgb, z = ground(n, seed, (0.27, 0.27, 0.275), 1.6)
    m = 52000
    r = np.minimum(rng.pareto(3.2, m) * 2 + 1.7, 9)
    tone = pick(rng, [(0.36, 0.355, 0.35), (0.43, 0.42, 0.41), (0.3, 0.3, 0.3), (0.52, 0.5, 0.475), (0.33, 0.33, 0.345)], m, 0.12)
    stones(rgb, z, rng.random(m) * n, rng.random(m) * n, r, rng.uniform(0.6, 1, m), rng.random(m) * 6.28, rng.normal(0, 0.9, m), tone, 0.1, 0.42)
    z = np.minimum(z, 2.3)  # rolled flat
    return rgb * (0.86 + 0.28 * fbm(n, 3, 6, seed + 1)[..., None]), z


def concrete(n, seed):
    rng = np.random.default_rng(seed)
    f, g = fbm(n, 4, 8, seed, 0.6), fbm(n, 24, 5, seed + 1, 0.7)
    z = g * 2.2 + f * 1.4
    rgb = np.array([0.66, 0.65, 0.62]) * (0.78 + 0.3 * f + 0.14 * g)[..., None]
    m = 1500
    for x, y, r in zip(rng.integers(0, n, m), rng.integers(0, n, m), rng.integers(1, 4, m)):
        z[y:y + r, x:x + r] -= 3
        rgb[y:y + r, x:x + r] *= 0.62
    streak = fbm(n, 5, 6, seed + 4)
    rgb *= (1 - 0.24 * np.clip((streak - 0.55) * 4, 0, 1))[..., None]
    return rgb, z


def finish(rgb, z, size, depth):
    """Down-sample, derive the normal and crevice shading, and centre the tone."""
    k = rgb.shape[0] // size
    z = z - gaussian_filter(z, 40 * k, mode='wrap') * 0.7
    fine = z.reshape(size, k, size, k).mean((1, 3)) / k
    dx = (np.roll(fine, -1, 1) - np.roll(fine, 1, 1)) * depth
    dy = (np.roll(fine, -1, 0) - np.roll(fine, 1, 0)) * depth
    inv = 1 / np.sqrt(dx * dx + dy * dy + 1)
    cavity = np.clip(0.72 + (fine - gaussian_filter(fine, 5, mode='wrap')) * 0.16, 0, 1)
    normal = np.stack([-dx * inv * 0.5 + 0.5, dy * inv * 0.5 + 0.5, cavity], -1)
    colour = (np.clip(rgb, 0, 1) ** 2.2).reshape(size, k, size, k, 3).mean((1, 3)) ** (1 / 2.2)
    return colour, normal


GREEN = [(0.33, 0.44, 0.17), (0.4, 0.5, 0.21), (0.27, 0.38, 0.14), (0.46, 0.52, 0.26)]
STRAW = [(0.62, 0.56, 0.36), (0.7, 0.62, 0.4), (0.5, 0.46, 0.28), (0.45, 0.47, 0.25)]
# name: builder, arguments, size, normal strength. The first six share one strip.
JOBS = {
    'grass': (grass, (1, GREEN, 0.14, 52000, (24, 70)), 512, 0.55),
    'litter': (litter, (2,), 512, 0.5),
    'soil': (soil, (3,), 512, 0.5),
    'rock': (rock, (4,), 512, 0.15),
    'gravel': (gravel, (5,), 512, 0.5),
    'straw': (grass, (6, STRAW, 0.55, 42000, (30, 90)), 512, 0.55),
    'asphalt': (asphalt, (21,), 1024, 0.7),
    'concrete': (concrete, (31,), 1024, 0.6),
}


def job(name):
    build, args, size, strength = JOBS[name]
    return finish(*build(2 * size, *args), size, strength)


if __name__ == '__main__':
    from concurrent.futures import ProcessPoolExecutor
    OUT.mkdir(parents=True, exist_ok=True)
    with ProcessPoolExecutor(4) as pool:
        done = dict(zip(JOBS, pool.map(job, JOBS)))
    save = lambda a, name, q: Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8)).save(OUT / name, quality=q, method=6)
    strip = list(JOBS)[:6]
    save(np.concatenate([done[k][0] for k in strip]), 'ground.webp', 84)
    save(np.concatenate([done[k][1] for k in strip]), 'ground-normal.webp', 86)
    for name in ('asphalt', 'concrete'):
        save(done[name][0], f'{name}.webp', 82)
        save(done[name][1], f'{name}-normal.webp', 82)
    for f in sorted(OUT.glob('*.webp')):
        print(f.name, Image.open(f).size, f.stat().st_size // 1024, 'KB')
