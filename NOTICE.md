# Artwork notice

The plugin's source code and original artwork are released under the MIT
License (see `LICENSE`). The third-party source photographs and the
color-graded image assets derived from them remain subject to their own
licenses and attribution below; those terms apply to those assets.

The two background plates in this directory are color-graded derivatives of:

> **Pleiades large.jpg** — NASA, ESA, AURA/Caltech, Palomar Observatory.
> Hubblesite release 2004/20, image A: <https://hubblesite.org/newscenter/archive/releases/2004/20/image/a/>
> Retrieved through Wikimedia Commons: <https://commons.wikimedia.org/wiki/File:Pleiades_large.jpg>

Wikimedia Commons lists the source file as public domain in the United States under NASA's copyright policy; NASA/ESA/AURA/Caltech/Palomar attribution is retained here. The source file is not bundled in the installed plugin.

`scripts/make_assets.py` documents and reproduces the modifications: a 16:10 crop and resize to 2560 × 1600, followed by a custom midnight-blue night grade and a positive high-key morning-azure grade for light themes. Neither plate is inverted: the light plate keeps stars bright and nebulosity pale cyan against a powder-blue sky. The background is a decorative color treatment rather than a scientific rendering.

## Crab Nebula accent

`assets/crab-nebula.webp` is a processed derivative of the James Webb Space Telescope NIRCam + MIRI image **The Crab Nebula** (weic2326a):

> **The Crab Nebula (weic2326a)** — NASA, ESA, CSA, STScI, T. Temim (Princeton University).
> Space Telescope Science Institute release: <https://esawebb.org/images/weic2326a/>
> Retrieved through Wikimedia Commons: <https://commons.wikimedia.org/wiki/File:The_Crab_Nebula_(weic2326a).jpg>

Wikimedia Commons lists this file under the Creative Commons Attribution 4.0 International licence: <https://creativecommons.org/licenses/by/4.0/>. Attribution is retained here. The source file is not bundled in the installed plugin.

`scripts/make_crab_asset.py` documents and reproduces the modifications: centered resize to 480 × 418, mild saturation (0.92) and brightness (0.88) reduction, opacity ceiling 0.36, and a wide elliptical alpha feather so the picture dissolves into the ink-blue page. It is placed behind the content at two thirds of the page width on the Plugins and Automation pages.

`assets/crab-nebula-day.webp` is the light-theme variant derived from that same processed file by `scripts/make_crab_day_asset.py`: it spreads the colour further around the pixel luminance (×1.75), lifts brightness (×1.08), and multiplies alpha by 1.45 with a 0.55 cap (an actual peak of about 52%), so the identical Webb structures remain legible when dissolved into the pale morning-azure page instead of disappearing into white. It uses the same attribution and CC BY 4.0 licence as the night accent.
