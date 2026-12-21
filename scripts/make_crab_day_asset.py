"""Build the daylight Crab Nebula accent from the bundled night-time accent.

The night asset already carries the centered 480 × 418 crop, color trim and
elliptical alpha feather. For the morning-azure page the weak night-time
opacity disappears into the light background, so this pass boosts colour and
retains a little more of the alpha feather. Both assets remain derivatives of
the same credited Webb image (see NOTICE.md).
"""

from __future__ import annotations

from pathlib import Path

import numpy as np
from PIL import Image


ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets" / "crab-nebula.webp"
OUT = ROOT / "assets" / "crab-nebula-day.webp"
LUMA = np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)


def main() -> None:
    raw = np.asarray(Image.open(SRC).convert("RGBA"), dtype=np.float32) / 255.0
    rgb = raw[..., :3]
    alpha = raw[..., 3]
    lum = rgb @ LUMA
    daylight = np.clip((lum[..., None] + (rgb - lum[..., None]) * 1.75) * 1.08, 0.0, 1.0)
    daylight_alpha = np.clip(alpha * 1.45, 0.0, 0.55)
    rgba = np.uint8(np.clip(np.dstack([daylight, daylight_alpha[..., None]]), 0.0, 1.0) * 255.0 + 0.5)
    image = Image.fromarray(rgba, "RGBA")
    OUT.parent.mkdir(parents=True, exist_ok=True)
    image.save(OUT, "WEBP", quality=88, method=6)
    print(f"{OUT.name}: {image.size[0]}x{image.size[1]}, {OUT.stat().st_size:,} bytes")


if __name__ == "__main__":
    main()
