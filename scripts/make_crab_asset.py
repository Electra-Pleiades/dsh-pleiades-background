"""Build the feathered Crab Nebula accent for the Plugins and Automation pages.

Usage:
    python scripts/make_crab_asset.py --source path/to/The_Crab_Nebula_weic2326a.jpg

Source: the NASA/ESA/CSA James Webb Space Telescope NIRCam + MIRI image of the
Crab Nebula (M1), released as weic2326a by the Space Telescope Science
Institute. Credit: NASA, ESA, CSA, STScI, T. Temim (Princeton University).
The public Wikimedia Commons copy is CC BY 4.0; see NOTICE.md for the URL.
The original photo is not bundled in the installed plugin.

The accent is a centered 480 × 418 crop, with slightly calmed colour, a small
brightness trim, a lower opacity ceiling, and a wide elliptical alpha feather
so it dissolves into the ink-blue page instead of appearing as a hard image.
"""

from __future__ import annotations

import argparse
from pathlib import Path

import numpy as np
from PIL import Image, ImageOps


ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "crab-nebula.webp"
WIDTH, HEIGHT = 480, 418
LUMA = np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)


def build(source: Path) -> None:
    raw = Image.open(source).convert("RGB")
    fitted = ImageOps.fit(raw, (WIDTH, HEIGHT), method=Image.Resampling.LANCZOS, centering=(0.5, 0.5))
    arr = np.asarray(fitted, dtype=np.float32) / 255.0

    # Keep the warm sulphur filaments and cold blue core, just softened enough
    # to sit below interface text without becoming a bright picture tile.
    lum = arr @ LUMA
    arr = lum[..., None] + (arr - lum[..., None]) * 0.92
    arr = np.clip(arr * 0.88, 0.0, 1.0)

    yy, xx = np.mgrid[0:HEIGHT, 0:WIDTH].astype(np.float32)
    nx = (xx - (WIDTH - 1) / 2) / ((WIDTH - 1) / 2)
    ny = (yy - (HEIGHT - 1) / 2) / ((HEIGHT - 1) / 2)
    radius = np.sqrt(nx * nx + ny * ny) / 1.08
    t = np.clip((radius - 0.25) / (0.98 - 0.25), 0.0, 1.0)
    smooth = t * t * (3.0 - 2.0 * t)
    alpha = (1.0 - smooth) * 0.36

    rgba = np.uint8(np.clip(np.dstack([arr, alpha[..., None]]), 0.0, 1.0) * 255.0 + 0.5)
    image = Image.fromarray(rgba, "RGBA")
    OUT.parent.mkdir(parents=True, exist_ok=True)
    image.save(OUT, "WEBP", quality=88, method=6)
    print(f"{OUT.name}: {image.size[0]}x{image.size[1]}, {OUT.stat().st_size:,} bytes")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, required=True, help="Path to the Webb Crab Nebula source image")
    args = parser.parse_args()
    build(args.source)
