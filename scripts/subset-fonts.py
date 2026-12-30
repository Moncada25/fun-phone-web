"""Builds the small font files of the site from the @fontsource packages.

Usage: pip install fonttools brotli && python scripts/subset-fonts.py
The headline cut is one static instance (width 81, weight 800), so visitors do not download the whole width axis.
"""
from pathlib import Path

from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parent.parent
MODULES = ROOT / "node_modules"
OUT = ROOT / "src/assets/fonts"
BRICOLAGE = MODULES / "@fontsource-variable/bricolage-grotesque/files"
SERIF = MODULES / "@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2"
EXTRA = "¡¿«»·×°©®ªº´¨áéíóúüñÁÉÍÓÚÜÑàâäãåæçèêëìîïòôöõøùûÿßÀÂÄÇÈÊËÎÏÔÖÙÛœŒ–—‘’“”…•→−€™\u00a0\u202f"


def save(font: TTFont, name: str) -> None:
    options = Options()
    options.layout_features = ["kern", "liga", "calt", "ccmp", "locl", "mark", "mkmk", "tnum"]
    options.hinting = False
    options.name_IDs = ["*"]
    subsetter = Subsetter(options)
    subsetter.populate(unicodes=[*range(0x20, 0x7F), *map(ord, EXTRA)])
    subsetter.subset(font)
    font.flavor = "woff2"
    OUT.mkdir(parents=True, exist_ok=True)
    font.save(OUT / name)
    print(f"{name}: {(OUT / name).stat().st_size} bytes")


text = TTFont(BRICOLAGE / "bricolage-grotesque-latin-wght-normal.woff2")
save(instancer.instantiateVariableFont(text, {"wght": (400, 800)}), "bricolage-text.woff2")
headline = TTFont(BRICOLAGE / "bricolage-grotesque-latin-wdth-normal.woff2")
save(instancer.instantiateVariableFont(headline, {"wdth": 81, "wght": 800}), "bricolage-headline.woff2")
save(TTFont(SERIF), "instrument-serif-italic.woff2")
