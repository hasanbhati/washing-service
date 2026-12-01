# Washing service — brand guidelines

One local crew for the whole property, presented in the language of the Polish Poster School: flat screen-print colour, cut paper, bold hand-cut headlines, one clear action.

## Logo

**Mark: "Clean Passes".** A lowercase *w* drawn as one continuous wash pass — down, up, down, up — the way a wall is washed, a fence painted or a lawn mowed. One line, no breaks: one crew, start to finish.

| File | Use |
|---|---|
| `logo/symbol.svg` | The mark alone: favicon, app icon, social avatar, stickers, vans |
| `logo/lockup-horizontal.svg` | Default: website header, invoices, email signature |
| `logo/lockup-stacked.svg` | Square spaces: flyers, banners, workwear back |
| `logo/wordmark.svg` | Where the mark is already present nearby |
| `logo/export/` | Black, white and ultramarine variants, PNGs, favicon.ico, app icons, webmanifest |

Wordmark: *washing service* set in Bricolage Grotesque ExtraBold, converted to outlines (no font needed to open the SVGs). Sub-line *JELENIA GÓRA* in the same face, tracked capitals. Rebuild the lockups with `python brand/build_lockups.py`.

**Clear space:** at least the width of one pass of the *w* (≈ ⅙ of the mark's width) on every side.
**Minimum size:** mark 16 px / 5 mm tall; horizontal lockup 120 px / 30 mm wide.
**Colours of the logo:** ink on paper (default), paper on vermilion or ultramarine, ultramarine on paper, ink on mustard.
**Don't:** stretch, outline, add shadows or gradients, rotate the mark, put it on photos without a solid colour patch, recolour the *w* in two colours, or set the wordmark in another font.

## Colour — five screen-print inks

| Ink | HEX | RGB | Role |
|---|---|---|---|
| Vermilion | `#EE4123` | 238 65 35 | The poster field: hero, app icon, accents |
| Ultramarine | `#1F3BD1` | 31 59 209 | Clean, trust: the *w*, contact section, links |
| Mustard | `#F2B30A` | 242 179 10 | Highlights, rental section, selection, hover |
| Ink | `#121212` | 18 18 18 | Text, rules, buttons, footer |
| Paper | `#FAFAF7` | 250 250 247 | Ground |
| Grime (support) | `#6E6A4E` | 110 106 78 | Only for the "before" state in illustrations |

Colour owns whole regions (a section is vermilion, or ultramarine, or mustard) instead of being sprinkled as accents. Overlapping cut-paper shapes overprint with *multiply* so the overlap darkens like real ink.

**Accessible text pairs (WCAG 2.2):** ink on vermilion 4.8:1 · paper on ultramarine 7.7:1 · ink on mustard 10.0:1 · ink on paper 17.9:1. Paper on vermilion (3.7:1) only for text 24 px+ or bold 19 px+. Never mustard text on paper.

CMYK/Pantone for print are not specified yet — ask the print shop to match the HEX values and approve a proof.

## Typography

| Role | Face | Use |
|---|---|---|
| Display | **Bricolage Grotesque** (ExtraBold 800, width 88, optical size 96) | Headlines, prices, buttons, the wordmark |
| Text | **Onest** (400–600) | Body copy, forms, admin |

Both are free (SIL Open Font License) and cover Polish diacritics. Headlines are set big and tight (−0.035em), and one line may sit on a tilted paper slab like a pasted poster strip. Body copy stays 17 px, line height 1.55, 65–75 characters per line.

## Shapes and imagery

- **Cut paper:** circles (sun), triangles (roof), long bars (the clean pass), rounded slabs (hedges). Flat fills, square corners (2 px), a soft real shadow — never hard offset shadows or gradients.
- **Photography:** only real photos of the crew's own work. Shown on a paper mount, slightly tilted, like prints pinned to a board.
- **Catalogue codes** (MY-01, WN-02…) are printed like poster credits and identify every service.

## Motion

Things move like paper slid onto a board: a short slide with a 1–2° rotation that settles, ease-out `cubic-bezier(0.23, 1, 0.32, 1)`, 140 ms for presses, 220 ms for hovers. Hovers lift a poster with a soft shadow. Text is always visible from the first frame. With *reduce motion* on, the 3D scene and movement are switched off.

## Voice

Direct, practical, local, in Polish. Say what gets done and what it costs; where there is no price yet, say "Cena do ustalenia". The owner's words: *metamorfoza*, *konkurencyjne ceny*, *wystawiamy faktury VAT*. No invented guarantees, years in business or awards.
