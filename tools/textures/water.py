"""Tileable ripples for lakes and rivers (public/textures/water.webp): normal x, normal y, height."""
from pathlib import Path

import numpy as np
from PIL import Image

OUT = Path(__file__).resolve().parents[2] / 'public' / 'textures' / 'water.webp'
n, size = 512, 24.0  # pixels, metres
rng = np.random.default_rng(5)
k = np.fft.fftfreq(n, size / n) * 2 * np.pi
kx, ky = np.meshgrid(k, k)
q = np.hypot(kx, ky)
q[0, 0] = 1e-6
wind = np.array([0.86, 0.5])
along = (kx * wind[0] + ky * wind[1]) / q
# Light breeze: short gravity waves, mostly down-wind, with a little cross chop.
spectrum = np.exp(-1 / (q * 0.75) ** 2) / q ** 3.4 * (0.25 + along ** 2) * np.exp(-(q * 0.022) ** 2)
spectrum[0, 0] = 0
h = np.fft.ifft2(np.sqrt(spectrum) * (rng.normal(size=(n, n)) + 1j * rng.normal(size=(n, n))))
h = h.real / h.real.std()
f = np.fft.fft2(h)
dx, dy = np.fft.ifft2(1j * kx * f).real, np.fft.ifft2(1j * ky * f).real
s = 0.34 / np.sqrt((dx ** 2 + dy ** 2).mean())
im = np.stack([0.5 - dx * s * 0.5, 0.5 - dy * s * 0.5, 0.5 + h * 0.14], -1)
Image.fromarray((np.clip(im, 0, 1) * 255 + 0.5).astype(np.uint8)).save(OUT, quality=88, method=6)
print(OUT.stat().st_size // 1024, 'KB')
