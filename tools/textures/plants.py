"""Assemble the plant atlas (public/textures/plants.webp): 4 x 4 cells of 512 px.

Oak, ash, spruce and aspen sprays and the bark come from ez-tree (MIT, Daniel Greenheck;
bark scans from Poly Haven and texturecan). The rest is grown here, twig by twig.

    npm pack @dgreenheck/ez-tree  # unpack next to this script's cache
"""
import math
import sys
from pathlib import Path

import numpy as np
from numba import njit
from PIL import Image
from scipy.ndimage import distance_transform_edt

ROOT = Path(__file__).resolve().parents[2]
EZ = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / 'tools' / 'cache' / 'ez-tree' / 'src' / 'lib' / 'assets'
N, S = 512, 2  # cell size, supersampling


@njit(cache=True, fastmath=True)
def dot(rgb, z, x, y, r, h, c0, c1, c2):
    n = z.shape[0]
    for i in range(max(0, int(y - r)), min(n, int(y + r) + 2)):
        for j in range(max(0, int(x - r)), min(n, int(x + r) + 2)):
            d = ((j - x) ** 2 + (i - y) ** 2) / (r * r + 1e-6)
            if d <= 1 and h > z[i, j]:
                z[i, j] = h
                f = 1 - 0.18 * d
                rgb[i, j, 0], rgb[i, j, 1], rgb[i, j, 2] = c0 * f, c1 * f, c2 * f


@njit(cache=True, fastmath=True)
def stroke(rgb, z, x0, y0, ang, length, bend, w0, w1, h0, h1, c0, c1, tipshade):
    """Tapered curve; returns its end point and heading."""
    n = max(2, int(length * 1.2))
    x, y, a = x0, y0, ang
    for k in range(n):
        t = k / n
        a += bend / n
        x += math.cos(a) * length / n
        y -= math.sin(a) * length / n
        f = 0.62 + tipshade * t
        dot(rgb, z, x, y, max(0.7, w0 + (w1 - w0) * t), h0 + (h1 - h0) * t, (c0[0] + (c1[0] - c0[0]) * t) * f, (c0[1] + (c1[1] - c0[1]) * t) * f, (c0[2] + (c1[2] - c0[2]) * t) * f)
    return x, y, a


@njit(cache=True, fastmath=True)
def leaf(rgb, z, x0, y0, ang, size, slim, h, col, cup, serrate):
    c, s = math.cos(ang), -math.sin(ang)
    n = z.shape[0]
    for i in range(max(0, int(y0 - size * 1.05)), min(n, int(y0 + size * 1.05) + 1)):
        for j in range(max(0, int(x0 - size * 1.05)), min(n, int(x0 + size * 1.05) + 1)):
            dx, dy = j - x0, i - y0
            u, v = (dx * c + dy * s) / size, (dy * c - dx * s) / size
            if u < 0 or u > 1:
                continue
            e = slim * math.sin(math.pi * u ** 0.8) ** 0.85 * (1 + serrate * math.sin(u * 60))
            if abs(v) > e:
                continue
            hh = h + size * 0.02 * (1 - abs(v) / (e + 1e-6))
            if hh > z[i, j]:
                z[i, j] = hh
                vein = 0.84 if abs(v) < 0.018 else 1 - 0.1 * (abs((abs(v) * 1.5 + (1 - u)) * 7 % 1 - 0.5) < 0.08)
                f = vein * (0.86 + 0.22 * (v / (e + 1e-6)) * cup) * (0.8 + 0.25 * u)
                for k in range(3):
                    rgb[i, j, k] = col[k] * f


def canvas():
    n = N * S
    return np.zeros((n, n, 3)), np.full((n, n), -1e9)


def vary(rng, c, by=0.1):
    return np.clip(np.array(c) * (1 + rng.normal(0, by)) + rng.normal(0, 0.012, 3), 0, 1)


def twig(rgb, z, rng, n_side, reach, end, wood=(0.3, 0.23, 0.17)):
    """A stem from the bottom centre with alternate side shoots; calls end(x, y, angle, height)."""
    n = N * S
    x, y, a = n / 2, n - 4, math.pi / 2 + rng.normal(0, 0.05)
    w = 7.0
    c = np.array(wood)
    for i in range(n_side):
        t = i / n_side
        x, y, a = stroke(rgb, z, x, y, a, n * reach / n_side, rng.normal(0, 0.16), w, w * 0.86, 4, 4, c, c * 1.1, 0.4)
        a = a * 0.8 + math.pi / 2 * 0.2
        w *= 0.86
        if t < 0.12:
            continue
        side = 1 if i % 2 else -1
        length = n * (0.36 - 0.2 * t) * rng.uniform(0.8, 1.1)
        b = a - side * rng.uniform(0.6, 1.05)
        sx, sy, sa = x, y, b
        for k in range(5):
            sx, sy, sa = stroke(rgb, z, sx, sy, sa, length / 5, rng.normal(0, 0.14) + side * 0.05, w * (0.62 - 0.08 * k), w * (0.56 - 0.08 * k), 3, 3, c, c * 1.15, 0.4)
            end(sx, sy, sa, t, k / 4)
    end(x, y, a, 1, 1)


def twigs(rng):
    """Bare winter branch: fine shoots dividing three times."""
    rgb, z = canvas()

    def grow(x, y, a, length, w, level):
        parts = (7, 5, 4, 3)[level]
        for k in range(parts):
            c = vary(rng, (0.47, 0.41, 0.36), 0.08)
            x, y, a = stroke(rgb, z, x, y, a, length / parts, rng.normal(0, 0.11), w, w * 0.86, 4 - level, 4 - level, c * 0.8, c * 1.12, 0.45)
            if level == 0:
                a = a * 0.6 + math.pi / 2 * 0.4
            w *= 0.86
            if level < 3 and (k or level):
                for side in (-1, 1):
                    if rng.random() < 0.9:
                        grow(x, y, a + side * rng.uniform(0.5, 0.95), length * rng.uniform(0.4, 0.56) * (1 - 0.07 * k), max(2.3, w * 0.66), level + 1)

    n = N * S
    grow(n / 2, n - 4, math.pi / 2, n * 0.84, 9.5, 0)
    return rgb, z


def redpine(rng):
    rgb, z = canvas()

    def end(x, y, a, t, k):
        if k < 0.45 and t < 1:
            return
        for i in range(120):
            ang = a + rng.normal(0, 0.95)
            g = rng.random()
            c = vary(rng, (0.27, 0.36, 0.17) if g > 0.35 else (0.19, 0.28, 0.13), 0.12)
            stroke(rgb, z, x + rng.normal(0, 8), y + rng.normal(0, 8), ang, rng.uniform(74, 128) * S / 2, rng.normal(0, 0.3), 1.8, 0.9, 5 + g * 20, 8 + g * 24, c * 0.75, c * 1.25, 0.5)
        dot(rgb, z, x, y, 7, 30, 0.42, 0.28, 0.17)

    twig(rgb, z, rng, 7, 0.72, end, (0.42, 0.27, 0.19))
    return rgb, z


def blossom(rng):
    rgb, z = canvas()

    def flower(x, y, r, h):
        tone = vary(rng, (0.98, 0.86, 0.89) if rng.random() < 0.75 else (0.97, 0.76, 0.83), 0.025)
        turn = rng.random() * 6.28
        squash = rng.uniform(0.55, 1)
        for p in range(5):
            a = turn + p * 1.2566
            for q in range(9):
                d = r * (0.18 + 0.72 * q / 9)
                f = 1.06 - 0.22 * (1 - q / 9)
                dot(rgb, z, x + math.cos(a) * d, y + math.sin(a) * d * squash, r * (0.2 + 0.2 * math.sin(q / 9 * 2.6)), h + 0.02 * q, *(tone * f))
        for p in range(6):
            dot(rgb, z, x + rng.normal(0, r * 0.13), y + rng.normal(0, r * 0.13), 1.4, h + 1, 0.86, 0.5, 0.45)

    def end(x, y, a, t, k):
        for i in range(30 if t < 1 else 46):
            r = rng.uniform(13, 21)
            flower(x + rng.normal(0, 40), y + rng.normal(0, 36), r, 6 + rng.random() * 30)
        if rng.random() < 0.25:
            leaf(rgb, z, x, y, a + rng.normal(0, 0.8), rng.uniform(40, 62), 0.2, 20, vary(rng, (0.55, 0.44, 0.24)), 1, 0.05)

    twig(rgb, z, rng, 8, 0.78, end, (0.27, 0.2, 0.17))
    return rgb, z


def broad(rng, tones, slim, size, per, serrate=0.05, fruit=0):
    rgb, z = canvas()

    def end(x, y, a, t, k):
        for i in range(per):
            ang = a + rng.normal(0, 0.9)
            leaf(rgb, z, x + rng.normal(0, 7), y + rng.normal(0, 7), ang, rng.uniform(*size), slim * rng.uniform(0.75, 1.1), 5 + rng.random() * 28, vary(rng, tones[rng.integers(len(tones))], 0.13), rng.choice([-1, 1]), serrate)
        if fruit and rng.random() < fruit:
            r, h = rng.uniform(26, 32), 40
            fx, fy = x + rng.normal(0, 16), y + 30
            for q in range(14):
                f = 0.62 + 0.5 * q / 14
                dot(rgb, z, fx - q * 0.7, fy - q * 0.9, r * (1 - q / 15), h + q * 0.1, 0.72 * f, (0.12 + 0.12 * (q / 14)) * f, 0.09 * f)

    twig(rgb, z, rng, 8, 0.76, end)
    return rgb, z


def ginkgo(rng):
    rgb, z = canvas()

    def fan(x, y, a, r, h, c):
        for i in range(34):
            b = a + (i / 33 - 0.5) * 2.1
            notch = 0.82 if abs(i - 16.5) < 1.5 else 1 - 0.05 * math.sin(i * 1.7)
            f = 0.86 + 0.18 * (i % 2)
            stroke(rgb, z, x, y, b, r * notch, 0.0, 0.8, r * 0.05, h, h + 0.5, c * f, c * f * 1.1, 0.42)

    def end(x, y, a, t, k):
        for i in range(17):
            c = vary(rng, (0.48, 0.58, 0.24), 0.1)
            ang = a + rng.normal(0, 1.1)
            sx, sy, _ = stroke(rgb, z, x, y, ang, rng.uniform(16, 34), 0, 1.4, 1.2, 4, 4, c * 0.8, c * 0.8, 0.3)
            fan(sx, sy, ang, rng.uniform(22, 33), 6 + rng.random() * 26, c)

    twig(rgb, z, rng, 8, 0.78, end)
    return rgb, z


def willow(rng):
    rgb, z = canvas()
    n = N * S
    for s in range(17):
        x, y, a = n * rng.uniform(0.12, 0.88), n - rng.uniform(4, 40), math.pi / 2
        length = n * rng.uniform(0.6, 0.93)
        c = np.array((0.42, 0.4, 0.2))
        for i in range(40):
            x, y, a = stroke(rgb, z, x, y, a, length / 40, rng.normal(0, 0.04), 2.2, 2, 3, 3, c, c, 0.4)
            for side in (-1, 1):
                leaf(rgb, z, x, y, a + side * rng.uniform(0.25, 0.7), rng.uniform(42, 64), 0.075, 4 + rng.random() * 10, vary(rng, (0.45, 0.55, 0.25), 0.12), 1, 0)
    return rgb, z


def tuft(rng, count, height, tones, dry, spread, plume=0):
    rgb, z = canvas()
    n = N * S
    for i in range(count):
        x = n / 2 + rng.normal(0, n * spread * 0.45)
        lean = (x - n / 2) / (n * 0.5)
        a = math.pi / 2 - lean * 0.6 + rng.normal(0, 0.17)
        h = n * height * rng.uniform(0.5, 1) * (1 - 0.35 * abs(lean))
        c = vary(rng, tones[rng.integers(len(tones))] if rng.random() > dry else (0.62, 0.54, 0.32), 0.12)
        w = rng.uniform(2.6, 5.4)
        stroke(rgb, z, x, n - 1, a, h, -np.sign(lean + rng.normal(0, 0.3)) * rng.uniform(0.1, 1.1), w, 0.8, i * 0.02 + rng.random() * 8, 10 + rng.random() * 14, c * 0.5, c * 1.2, 0.52)
    for i in range(plume):
        x = n * rng.uniform(0.22, 0.78)
        a = math.pi / 2 - (x - n / 2) / n * 0.5
        c = np.array((0.62, 0.52, 0.33))
        ex, ey, ea = stroke(rgb, z, x, n - 1, a, n * rng.uniform(0.56, 0.72), rng.normal(0, 0.16), 2.6, 1.8, 20, 20, c * 0.7, c, 0.4)
        head = vary(rng, (0.86, 0.8, 0.7), 0.05)
        for k in range(150):
            t = rng.random()
            stroke(rgb, z, ex + math.cos(ea) * t * n * 0.2, ey - math.sin(ea) * t * n * 0.2, ea + rng.normal(0.35 * np.sign(rng.normal()), 0.24), rng.uniform(24, 64) * (1.1 - t * 0.6), rng.normal(-0.4, 0.4), 1.5, 0.7, 24, 26, head * 0.86, head * 1.06, 0.45)
    return rgb, z


def flowers(rng):
    rgb, z = tuft(rng, 190, 0.5, [(0.33, 0.44, 0.18), (0.4, 0.5, 0.22)], 0.1, 0.5)
    n = N * S
    for i in range(30):
        x = n * rng.uniform(0.12, 0.88)
        ex, ey, _ = stroke(rgb, z, x, n - 1, math.pi / 2 + rng.normal(0, 0.14), n * rng.uniform(0.4, 0.8), rng.normal(0, 0.2), 2.2, 1.6, 26, 26, np.array((0.36, 0.45, 0.2)), np.array((0.42, 0.52, 0.24)), 0.45)
        r = rng.uniform(17, 27)
        for p in range(14):
            a = p / 14 * 6.283
            for q in range(6):
                dot(rgb, z, ex + math.cos(a) * r * (0.35 + q * 0.12), ey + math.sin(a) * r * 0.62 * (0.35 + q * 0.12), r * 0.13, 30, 0.96, 0.95, 0.93)
        dot(rgb, z, ex, ey, r * 0.36, 31, 0.95, 0.74, 0.14)
    return rgb, z


def shrink(rgb, z):
    """Down-sample with coverage alpha and bleed colour outwards so mips stay clean."""
    n = N
    a = (z > -1e8).astype(float)
    lin = np.clip(rgb, 0, 1) ** 2.2 * a[..., None]
    alpha = a.reshape(n, S, n, S).mean((1, 3))
    colour = lin.reshape(n, S, n, S, 3).mean((1, 3)) / np.maximum(alpha, 1e-6)[..., None]
    return bleed(np.dstack([colour ** (1 / 2.2), alpha]))


def bleed(im):
    solid = im[..., 3] > 0.35
    idx = distance_transform_edt(~solid, return_distances=False, return_indices=True)
    im[..., :3] = np.where(solid[..., None], im[..., :3], im[idx[0], idx[1], :3])
    return im


def photo(name, neutral=None):
    im = np.asarray(Image.open(EZ / name).convert('RGBA').resize((N, N), Image.LANCZOS)).astype(float) / 255
    if neutral is not None:  # yellow aspen leaves become an ordinary green
        lum = im[..., :3] @ np.array([0.3, 0.59, 0.11])
        im = np.dstack([lum[..., None] * np.array(neutral) / (np.array(neutral) @ np.array([0.3, 0.59, 0.11])), im[..., 3]])
    return bleed(np.clip(im, 0, 1))


def bark(name, tint=(1, 1, 1), dark=1.0):
    im = np.asarray(Image.open(EZ / 'bark' / name).convert('RGB').resize((N, N), Image.LANCZOS)).astype(float) / 255
    return np.dstack([np.clip(im * np.array(tint) * dark, 0, 1), np.ones((N, N))])


if __name__ == '__main__':
    r = np.random.default_rng
    green = [(0.33, 0.44, 0.18), (0.39, 0.5, 0.21), (0.27, 0.37, 0.15)]
    cells = [
        photo('leaves/oak_color.png'), photo('leaves/ash_color.png'), photo('leaves/pine_color.png'), photo('leaves/aspen_color.png', (0.42, 0.53, 0.22)),
        shrink(*redpine(r(1))), shrink(*blossom(r(2))), shrink(*broad(r(3), green, 0.27, (36, 56), 22)), shrink(*willow(r(4))),
        shrink(*tuft(r(5), 520, 0.9, green, 0.1, 0.5)), shrink(*twigs(r(6))), shrink(*tuft(r(7), 260, 0.8, green, 0.35, 0.3, 9)), shrink(*flowers(r(8))),
        bark('pine_color_1k.jpg', (1.05, 0.98, 0.95)), bark('oak_color_1k.jpg', (0.92, 0.9, 0.88)), shrink(*ginkgo(r(9))), shrink(*broad(r(10), green, 0.3, (36, 54), 20, 0.04, 0.4)),
    ]
    sheet = np.concatenate([np.concatenate(cells[i:i + 4], 1) for i in range(0, 16, 4)])
    out = ROOT / 'public' / 'textures' / 'plants.webp'
    Image.fromarray((np.clip(sheet, 0, 1) * 255 + 0.5).astype(np.uint8), 'RGBA').save(out, quality=84, alpha_quality=80, method=6)
    print(out.stat().st_size // 1024, 'KB')
    if len(sys.argv) > 2:
        a = sheet[..., 3:]
        Image.fromarray(((sheet[..., :3] * a + np.array([0.5, 0.62, 0.78]) * (1 - a)) * 255).astype(np.uint8)).resize((1400, 1400)).save(sys.argv[2])
