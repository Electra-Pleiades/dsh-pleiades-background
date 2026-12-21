"""Build the two Pleiades background plates from the public-domain source photo.

Usage:
    python scripts/make_assets.py --source path/to/Pleiades_large.jpg

The source is the Palomar Observatory image released by NASA/ESA/AURA/Caltech
(Hubblesite release 2004/20, image A). See NOTICE.md for provenance.
"""

from __future__ import annotations

import argparse
from pathlib import Path

import numpy as np
from PIL import Image, ImageOps


ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets"
LUMA = np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)
WIDTH, HEIGHT = 2560, 1600


def smoothstep(lo: float, hi: float, x: np.ndarray) -> np.ndarray:
    t = np.clip((x - lo) / (hi - lo), 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def blend(a: np.ndarray, b: np.ndarray, t: np.ndarray) -> np.ndarray:
    return a + (b - a) * t[..., None]


def save_webp(arr: np.ndarray, path: Path) -> None:
    image = Image.fromarray(np.uint8(np.clip(arr, 0.0, 1.0) * 255.0 + 0.5), "RGB")
    image.save(path, "WEBP", quality=86, method=6)
    print(f"{path.name}: {image.size[0]}x{image.size[1]}, {path.stat().st_size:,} bytes")


def build(source: Path) -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    raw = Image.open(source).convert("RGB")
    fitted = ImageOps.fit(raw, (WIDTH, HEIGHT), method=Image.Resampling.LANCZOS, centering=(0.5, 0.5))
    arr = np.asarray(fitted, dtype=np.float32) / 255.0
    lum = arr @ LUMA
    sat = lum[..., None] + (arr - lum[..., None]) * 0.68

    # Night plate: an editorial midnight-blue grade with protected highlights.
    # Diffuse cyan glare is compressed; the pinpoint stars stay bright.
    shadow = np.array([0.017, 0.029, 0.062], dtype=np.float32)
    blue = np.array([0.070, 0.185, 0.340], dtype=np.float32)
    ice = np.array([0.79, 0.90, 1.00], dtype=np.float32)
    grade = sat * np.array([0.76, 0.84, 0.96], dtype=np.float32) ** 1.2
    diffuse = smoothstep(0.055, 0.40, lum)
    core = smoothstep(0.55, 0.93, lum)
    night = np.empty_like(arr)
    night[:] = shadow
    night = blend(night, blue * (0.47 + grade * 0.75), diffuse * 0.70)
    night = blend(night, ice * (0.60 + grade * 0.40), core * 0.94)
    night += (sat - lum[..., None]) * 0.085 * (1.0 - core[..., None])
    night *= 0.92 + 0.08 * sat.mean(axis=2, keepdims=True)
    save_webp(night, OUT / "pleiades-night.webp")

    # Day plate: a positive high-key grade, not an inversion. The same
    # photograph is lifted into a bright pastel-blue morning: the sky becomes
    # powder blue, the reflection nebula a pale cyan bloom, and the bright
    # star cores stay white. The dark ink on light UI is handled by the
    # reading scrim in the client stylesheet.
    shadow = np.array([0.500, 0.720, 0.915], dtype=np.float32)
    mid = np.array([0.690, 0.855, 0.975], dtype=np.float32)
    light = np.array([1.000, 1.000, 1.000], dtype=np.float32)
    day = blend(shadow, mid, smoothstep(0.045, 0.27, lum))
    day = blend(day, light, smoothstep(0.30, 0.70, lum))
    day += (arr - lum[..., None]) * 0.74 * 0.16
    save_webp(day, OUT / "pleiades-day.webp")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, required=True, help="Path to Pleiades_large.jpg")
    args = parser.parse_args()
    build(args.source)
