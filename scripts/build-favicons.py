"""Generate the approved Caprasimo portfolio favicons from one local font.

Usage: python scripts/build-favicons.py /path/to/caprasimo-latin-400-normal.woff2
Requires fonttools + brotli for WOFF2 and CairoSVG for the canonical PNG.
The resulting assets use paths only; these tools are not runtime dependencies.
"""
import argparse
from pathlib import Path
import cairosvg

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
FAVICONS = ROOT / "public" / "portfolio-v3" / "favicons"
# Keep the approved preview palette and original small emblem silhouettes.
SEASONS = {
    "spring": ("#36563d", "#bfe58e",
               '<path d="M12 16C5 16 2 11 2 5c7 0 10 4 10 9M12 13C12 6 17 2 23 2c0 7-4 12-11 12" fill="currentColor"/><path d="M12 23v-9" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>'),
    "summer": ("#65532a", "#f3d16c",
               '<circle cx="12" cy="12" r="5.5" fill="currentColor"/><path d="M12 1.5v3.5M12 19v3.5M1.5 12H5M19 12h3.5M4.5 4.5 7 7M17 17l2.5 2.5M4.5 19.5 7 17M17 7l2.5-2.5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>'),
    "autumn": ("#75472f", "#eca06b",
               '<path d="M12 1l3.5 6.5L21 5l-1.5 6 3.5 2.5-5.5 4.5-4.5 1.2v4h-2v-4l-5-1.2L1 13.5l3.5-2.5L3 5l5.5 2.5Z" fill="currentColor"/>'),
    "winter": ("#304d60", "#b6d9f3",
               '<path d="M12 1.5v21M2.9 6.75l18.2 10.5M2.9 17.25l18.2-10.5M9 3.5l3 4 3-4M9 20.5l3-4 3 4" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'),
}
NEUTRAL = ("#36563d", "#b6cd97", '<circle cx="12" cy="12" r="7" fill="currentColor"/>')


def glyph_path(font_path):
    with TTFont(font_path) as font:
        glyphs = font.getGlyphSet()
        glyph = glyphs[font.getBestCmap()[ord("h")]]
        bounds = BoundsPen(glyphs)
        glyph.draw(bounds)
        left, bottom, _, top = bounds.bounds
        scale = 36 / (top - bottom)
        pen = SVGPathPen(glyphs, ntos=lambda value: f"{value:.3f}".rstrip("0").rstrip(".") or "0")
        # Same lower-case h position and ink extents in all five icons.
        glyph.draw(TransformPen(pen, (scale, 0, 0, -scale, 10 - left * scale, 10 + top * scale)))
        return pen.getCommands()


def svg(glyph, palette):
    background, accent, emblem = palette
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">\n'
        f'  <rect width="64" height="64" rx="9.6" fill="{background}"/>\n'
        f'  <path fill="#f7efdb" d="{glyph}"/>\n'
        f'  <g color="{accent}" transform="translate(43 34) scale(.68)">{emblem}</g>\n'
        '</svg>\n'
    )


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("font", type=Path)
    options = parser.parse_args()
    glyph = glyph_path(options.font)
    FAVICONS.mkdir(parents=True, exist_ok=True)
    for season, palette in SEASONS.items():
        (FAVICONS / f"{season}.svg").write_text(svg(glyph, palette), encoding="utf-8")
    stable = ROOT / "public" / "favicon.svg"
    stable.write_text(svg(glyph, NEUTRAL), encoding="utf-8")
    # Stable, non-seasonal crawler/no-JavaScript fallback. Cairo antialiases
    # the compact letter and accent directly at the canonical output size.
    cairosvg.svg2png(url=str(stable), output_width=96, output_height=96,
                     write_to=str(ROOT / "public" / "favicon.png"))


if __name__ == "__main__":
    main()
