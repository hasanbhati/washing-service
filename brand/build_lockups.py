"""Builds the final logo SVGs (symbol, wordmark, lockups) with text converted to outlines.

Run: python brand/build_lockups.py   (needs: pip install fonttools brotli uharfbuzz)
Font: Bricolage Grotesque ExtraBold (SIL Open Font License), brand/fonts/.
"""
import io
from pathlib import Path

import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

ROOT = Path(__file__).parent
FONT = ROOT / "fonts" / "bricolage-grotesque-800-latin.woff2"
OUT = ROOT / "logo"
OUT.mkdir(exist_ok=True)
INK = "#121212"

# The approved mark: a lowercase w drawn as one continuous wash pass (concept A, 256 grid).
SYMBOL_PATH = (
    "M34 41V173A42 42 0 0 0 118 173V105A10 10 0 0 1 138 105V173A42 42 0 0 0 222 173V41H190V173"
    "A10 10 0 0 1 170 173V105A42 42 0 0 0 86 105V173A10 10 0 0 1 66 173V41Z"
)
SYM_TOP, SYM_BOTTOM = 41, 215  # ink extent on the 256 grid

tt = TTFont(FONT)
tt.flavor = None  # HarfBuzz needs plain TrueType, not WOFF2
_buf = io.BytesIO()
tt.save(_buf)
font_bytes = _buf.getvalue()
tt = TTFont(io.BytesIO(font_bytes))
glyphs = tt.getGlyphSet()
upem = tt["head"].unitsPerEm
hb_font = hb.Font(hb.Face(font_bytes))


def text_path(text: str, size: float, x: float, baseline: float, tracking: float = 0) -> tuple[str, float]:
    """Shape text with kerning and return (svg path data, advance width)."""
    buf = hb.Buffer()
    buf.add_str(text)
    buf.guess_segment_properties()
    hb.shape(hb_font, buf, {"kern": True, "liga": True})
    scale = size / upem
    pen = SVGPathPen(glyphs, lambda v: f"{v:.2f}".rstrip("0").rstrip("."))
    cursor = 0.0
    order = tt.getGlyphOrder()
    for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
        name = order[info.codepoint]
        t = (scale, 0, 0, -scale, x + (cursor + pos.x_offset) * scale, baseline - pos.y_offset * scale)
        glyphs[name].draw(TransformPen(pen, t))
        cursor += pos.x_advance + tracking * upem / size if size else pos.x_advance
    return pen.getCommands(), cursor * scale


def svg(view_w: float, view_h: float, body: str, title: str) -> str:
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {view_w:.0f} {view_h:.0f}" role="img" aria-label="{title}">'
        f"<title>{title}</title>{body}</svg>\n"
    )


def symbol_group(x: float, y: float, height: float) -> str:
    s = height / (SYM_BOTTOM - SYM_TOP)
    return f'<path transform="translate({x:.2f} {y - SYM_TOP * s:.2f}) scale({s:.4f})" d="{SYMBOL_PATH}"/>'


# 1. Symbol
(OUT / "symbol.svg").write_text(
    svg(256, 256, f'<path fill="{INK}" d="{SYMBOL_PATH}"/>', "Washing service"), encoding="utf-8"
)

# 2. Horizontal lockup: symbol height = cap-ish height of wordmark x 1.55, sub-line tracked caps
WM_SIZE = 120
wm_d, wm_w = text_path("washing service", WM_SIZE, 0, 0)
sub_d, sub_w = text_path("JELENIA GÓRA", 34, 0, 0, tracking=7)
sym_h = 150
gap = 44
pad = 24
sym_w = sym_h * (222 - 34) / (SYM_BOTTOM - SYM_TOP)
text_x = pad + sym_w + gap
wm_baseline = pad + 98  # x-height sits in the symbol's upper half
sub_baseline = wm_baseline + 58
width = text_x + max(wm_w, sub_w) + pad
height = pad * 2 + sym_h
body = (
    f'<g fill="{INK}">{symbol_group(pad - 34 * sym_h / (SYM_BOTTOM - SYM_TOP), pad, sym_h)}'
    f'<path transform="translate({text_x:.2f} {wm_baseline:.2f})" d="{wm_d}"/>'
    f'<path transform="translate({text_x + 3:.2f} {sub_baseline:.2f})" d="{sub_d}"/></g>'
)
(OUT / "lockup-horizontal.svg").write_text(svg(width, height, body, "Washing service, Jelenia Góra"), encoding="utf-8")

# 3. Stacked lockup
sym_h2 = 200
sym_w2 = sym_h2 * (222 - 34) / (SYM_BOTTOM - SYM_TOP)
w2 = max(wm_w, sym_w2) + pad * 2
cx = w2 / 2
wm_base2 = pad + sym_h2 + 40 + 96
sub_base2 = wm_base2 + 56
body2 = (
    f'<g fill="{INK}">{symbol_group(cx - sym_w2 / 2 - 34 * sym_h2 / (SYM_BOTTOM - SYM_TOP), pad, sym_h2)}'
    f'<path transform="translate({cx - wm_w / 2:.2f} {wm_base2:.2f})" d="{wm_d}"/>'
    f'<path transform="translate({cx - sub_w / 2:.2f} {sub_base2:.2f})" d="{sub_d}"/></g>'
)
(OUT / "lockup-stacked.svg").write_text(svg(w2, sub_base2 + pad + 6, body2, "Washing service, Jelenia Góra"), encoding="utf-8")

# 4. Wordmark only
(OUT / "wordmark.svg").write_text(
    svg(wm_w + pad * 2, 160, f'<path fill="{INK}" transform="translate({pad} 112)" d="{wm_d}"/>', "Washing service"),
    encoding="utf-8",
)
print("wrote", sorted(p.name for p in OUT.glob("*.svg")))
