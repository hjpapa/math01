"""Ray-march volumetric cloudscapes into relightable panoramas (public/sky/*.webp).

Red   sunlight scattered towards the viewer, relative to the sun's irradiance (square root)
Green skylight reaching the cloud
Blue  opacity
The sun of every panorama sits at azimuth 0 (+x); the game turns the picture to match.

    python tools/sky/clouds.py [scale]
"""
import math
import sys
from pathlib import Path

import numpy as np
from numba import njit, prange
from PIL import Image

OUT = Path(__file__).resolve().parents[2] / 'public' / 'sky'
WIDTH, HEIGHT, CURVE = 4096, 768, 1.5
EARTH = 6.371e6


def worley(n, cells, seed):
    rng = np.random.default_rng(seed)
    pts = rng.random((cells, cells, cells, 3)).astype(np.float32)
    return _worley(n, cells, pts)


@njit(parallel=True, fastmath=True, cache=True)
def _worley(n, cells, pts):
    out = np.empty((n, n, n), np.float32)
    for i in prange(n):
        for j in range(n):
            for k in range(n):
                x, y, z = i / n * cells, j / n * cells, k / n * cells
                cx, cy, cz = int(x), int(y), int(z)
                best = 9.0
                for a in range(-1, 2):
                    for b in range(-1, 2):
                        for c in range(-1, 2):
                            p = pts[(cx + a) % cells, (cy + b) % cells, (cz + c) % cells]
                            d = (cx + a + p[0] - x) ** 2 + (cy + b + p[1] - y) ** 2 + (cz + c + p[2] - z) ** 2
                            best = min(best, d)
                out[i, j, k] = 1 - min(1.0, math.sqrt(best))
    return out


def gradient(n, cells, seed, octaves):
    """Tileable smooth noise: spline-interpolated random lattices."""
    from scipy.ndimage import zoom
    total, amp, norm = np.zeros((n, n, n), np.float32), 1.0, 0.0
    for o in range(octaves):
        c = cells * 2 ** o
        lattice = np.random.default_rng(seed + o).random((c, c, c)).astype(np.float32)
        wide = np.pad(lattice, 3, mode='wrap')
        up = zoom(wide, n / c, order=3, mode='nearest', grid_mode=True)
        cut = 3 * n // c
        total += amp * up[cut:cut + n, cut:cut + n, cut:cut + n]
        norm += amp
        amp *= 0.5
    return total / norm


@njit(fastmath=True, inline='always')
def look(t, x, y, z):
    n = t.shape[0]
    x, y, z = x % 1.0 * n, y % 1.0 * n, z % 1.0 * n
    i, j, k = int(x), int(y), int(z)
    a, b, c = x - i, y - j, z - k
    i, j, k = i % n, j % n, k % n
    i1, j1, k1 = (i + 1) % n, (j + 1) % n, (k + 1) % n
    return (((t[i, j, k] * (1 - c) + t[i, j, k1] * c) * (1 - b) + (t[i, j1, k] * (1 - c) + t[i, j1, k1] * c) * b) * (1 - a)
            + ((t[i1, j, k] * (1 - c) + t[i1, j, k1] * c) * (1 - b) + (t[i1, j1, k] * (1 - c) + t[i1, j1, k1] * c) * b) * a)


@njit(fastmath=True, inline='always')
def ramp(a, b, v):
    t = min(1.0, max(0.0, (v - a) / (b - a)))
    return t * t * (3 - 2 * t)


@njit(fastmath=True)
def density(x, z, h, shape, fine, base, top, cover, patch):
    """Extinction per metre at a point h metres above the ground."""
    f = (h - base) / (top - base)
    if f <= 0 or f >= 1:
        return 0.0
    local = look(shape, x / patch, 0.37, z / patch)
    local2 = look(shape, x / (patch * 3.1) + 0.2, 0.71, z / (patch * 3.1))
    amount = cover + (local - 0.5) * 1.15 + (local2 - 0.5) * 0.9
    if amount <= 0:
        return 0.0
    amount = min(1.0, amount)
    crown = 0.25 + 0.75 * amount
    profile = ramp(0.0, 0.07, f) * (1 - ramp(crown * 0.45, crown, f))
    if profile <= 0:
        return 0.0
    s = look(shape, x / 5200, h / 5200, z / 5200) * 0.62 + look(shape, x / 2100 + 0.3, h / 2100, z / 2100) * 0.38
    d = s - (1 - amount * profile) * 0.92
    if d <= 0:
        return 0.0
    e = look(fine, x / 900, h / 900, z / 900) * 0.6 + look(fine, x / 330, h / 330, z / 330) * 0.4
    d -= (1 - e if f > 0.18 else e) * 0.21 * (1 - min(1.0, d * 3.2))
    return max(0.0, d) * 0.062


@njit(parallel=True, fastmath=True)
def render(width, height, sun_el, shape, fine, base, top, cover, patch, wisps, seedx, seedz):
    out = np.zeros((height, width, 3), np.float32)
    sx, sy = math.cos(sun_el), math.sin(sun_el)
    for row in prange(height):
        el = (math.pi / 2) * ((height - row - 0.5) / height) ** CURVE
        up, side = math.sin(el), math.cos(el)
        for col in range(width):
            az = 2 * math.pi * (col + 0.5) / width
            dx, dz = math.cos(az) * side, math.sin(az) * side
            # Distances to the bottom and top of the cloud layer above a round earth.
            q = EARTH * up
            near = -q + math.sqrt(q * q + 2 * EARTH * base + base * base)
            far = -q + math.sqrt(q * q + 2 * EARTH * top + top * top)
            far = min(far, near + 26000)
            cos = dx * sx + up * sy
            hg = lambda g: (1 - g * g) / (4 * math.pi * (1 + g * g - 2 * g * cos) ** 1.5)
            ph0 = 0.72 * hg(0.8) + 0.28 * hg(-0.25)
            ph1 = 0.72 * hg(0.4) + 0.28 * hg(-0.12)
            ph2 = 0.72 * hg(0.2) + 0.28 * hg(-0.06)
            steps = 110
            dt = (far - near) / steps
            jitter = ((52.9829189 * ((0.06711056 * col + 0.00583715 * row) % 1.0)) % 1.0)
            t, through, light, sky = near + dt * jitter, 1.0, 0.0, 0.0
            for i in range(steps):
                h = up * t + (side * t) ** 2 / (2 * EARTH)
                x, z = dx * t + seedx, dz * t + seedz
                d = density(x, z, h, shape, fine, base, top, cover, patch)
                if d > 1e-6:
                    depth, reach, last = 0.0, 45.0, 0.0
                    for k in range(7):
                        m = last + (reach - last) * 0.5
                        depth += density(x + sx * m, z, h + sy * m, shape, fine, base, top, cover, patch) * (reach - last)
                        last = reach
                        reach *= 1.85
                    step = math.exp(-d * dt)
                    powder = 1 - 0.5 * math.exp(-d * 700)
                    s = (ph0 * math.exp(-depth) + 0.62 * ph1 * math.exp(-depth * 0.35) + 0.5 * ph2 * math.exp(-depth * 0.11)) * powder
                    f = (h - base) / (top - base)
                    light += through * (1 - step) * s
                    sky += through * (1 - step) * (0.62 + 0.38 * min(1.0, f * 1.6))
                    through *= step
                    if through < 0.006:
                        break
                t += dt
            alpha = 1 - through
            if wisps > 0:  # thin ice clouds high above
                r = -q + math.sqrt(q * q + 2 * EARTH * 8200 + 8200.0 ** 2)
                x, z = dx * r + seedx, dz * r + seedz
                warp = look(shape, x / 60000, 0.13, z / 60000)
                a = look(shape, x / 52000 + warp * 0.3, 0.5, z / 13000 + warp * 0.5)
                b = look(fine, x / 26000 + warp * 0.2, 0.2, z / 5200 + warp * 0.6)
                c = look(shape, x / 90000 + 0.4, 0.9, z / 90000)
                v = ramp(0.5, 0.86, a * 0.72 + b * 0.28 + (c - 0.5) * 0.7) * wisps
                light += through * v * (0.62 * hg(0.55) + 0.045)
                sky += through * v * 0.7
                alpha = 1 - through * (1 - v * 0.62)
            haze = math.exp(-max(0.0, near - 9000) / 52000)
            out[row, col, 0] = light * haze
            out[row, col, 1] = sky * haze
            out[row, col, 2] = alpha * haze
    return out


SKIES = {
    # name: sun elevation, base, top, coverage, patch size, cirrus
    'morning': (14, 1600, 2700, 0.27, 12000, 0.7, 41000, 9000),
    'day': (52, 1450, 2850, 0.33, 9500, 0.28, 12000, 52000),
    'sunset': (6, 2500, 3500, 0.33, 15000, 0.9, 91000, 33000),
    'overcast': (45, 900, 2500, 0.86, 15000, 0.0, 5000, 71000),
}

if __name__ == '__main__':
    scale = float(sys.argv[1]) if len(sys.argv) > 1 else 1
    wanted = sys.argv[2].split(',') if len(sys.argv) > 2 else SKIES
    OUT.mkdir(parents=True, exist_ok=True)
    w4, w8, w16 = worley(96, 4, 1), worley(96, 8, 2), worley(96, 16, 3)
    cells = w4 * 0.625 + w8 * 0.25 + w16 * 0.125
    smooth = gradient(96, 4, 11, 4)
    shape = np.clip((smooth - (1 - cells) * 0.55 + 0.12) / 0.78, 0, 1).astype(np.float32)
    lo, hi = np.percentile(shape, (1, 99))
    shape = np.clip((shape - lo) / (hi - lo), 0, 1).astype(np.float32)
    fine = (worley(96, 6, 7) * 0.6 + worley(96, 12, 8) * 0.27 + worley(96, 24, 9) * 0.13).astype(np.float32)
    lo, hi = np.percentile(fine, (1, 99))
    fine = np.clip((fine - lo) / (hi - lo), 0, 1).astype(np.float32)
    for name in wanted:
        el, base, top, cover, patch, wisps, sx, sz = SKIES[name]
        im = render(int(WIDTH * scale), int(HEIGHT * scale), math.radians(el), shape, fine, float(base), float(top), cover, float(patch), wisps, float(sx), float(sz))
        im[..., 0] = np.sqrt(np.clip(im[..., 0], 0, 1))
        data = (np.clip(im, 0, 1) * 255 + 0.5).astype(np.uint8)
        path = OUT / f'{name}.webp'
        Image.fromarray(data).save(path, quality=82, method=6)
        print(name, data.shape, 'mean', data.reshape(-1, 3).mean(0).round(1), 'max', data.reshape(-1, 3).max(0), path.stat().st_size // 1024, 'KB', flush=True)
