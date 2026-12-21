"""Inline the WebP background plates and Crab accent into the standalone Client module."""

from __future__ import annotations

import base64
from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent


def data_uri(path: Path) -> str:
    return "data:image/webp;base64," + base64.b64encode(path.read_bytes()).decode("ascii")


def main() -> None:
    template = (ROOT / "src" / "client.template.js").read_text(encoding="utf-8")
    night = data_uri(ROOT / "assets" / "pleiades-night.webp")
    day = data_uri(ROOT / "assets" / "pleiades-day.webp")
    crab = data_uri(ROOT / "assets" / "crab-nebula.webp")
    crab_day = data_uri(ROOT / "assets" / "crab-nebula-day.webp")
    result = (
        template.replace("__PLEIADES_NIGHT_DATA_URI__", night)
        .replace("__PLEIADES_DAY_DATA_URI__", day)
        .replace("__PLEIADES_CRAB_DATA_URI__", crab)
        .replace("__PLEIADES_CRAB_DAY_DATA_URI__", crab_day)
    )
    if "__PLEIADES_" in result:
        raise SystemExit("unreplaced build placeholder")
    target = ROOT / "client.js"
    target.write_text(result, encoding="utf-8")
    print(f"client.js: {target.stat().st_size:,} bytes")


if __name__ == "__main__":
    main()
