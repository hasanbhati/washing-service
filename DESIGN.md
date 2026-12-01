---
name: Washing service
description: One local crew for the whole property, sold like a Polish School poster.
colors:
  vermilion: "#ee4123"
  ultramarine: "#1f3bd1"
  mustard: "#f2b30a"
  ink: "#121212"
  paper: "#fafaf7"
  grime: "#6e6a4e"
  ink-soft: "#45433d"
  on-vermilion-soft: "#2a0d06"
  on-ultra-soft: "#d9defa"
  rule: "rgb(18 18 18 / 0.14)"
  field-white: "#ffffff"
  error: "#b3261e"
  operate-ground: "#f1f0eb"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Arial Narrow, sans-serif"
    fontSize: "clamp(3.4rem, 1.5rem + 7.4vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.88
    letterSpacing: "-0.04em"
    fontVariation: "\"wdth\" 88, \"opsz\" 96"
  headline:
    fontFamily: "Bricolage Grotesque, Arial Narrow, sans-serif"
    fontSize: "clamp(2rem, 1.5rem + 2.4vw, 3.4rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Bricolage Grotesque, Arial Narrow, sans-serif"
    fontSize: "clamp(1.5rem, 1.25rem + 1.1vw, 2.1rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Bricolage Grotesque, Arial Narrow, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    letterSpacing: "0.08em"
    fontFeature: "\"tnum\""
rounded:
  cut: "2px"
  pill: "999px"
spacing:
  s-1: "0.25rem"
  s-2: "0.5rem"
  s-3: "0.75rem"
  s-4: "1rem"
  s-5: "1.5rem"
  s-6: "2rem"
  s-7: "3rem"
  s-8: "4.5rem"
  s-9: "7rem"
  gutter: "clamp(1rem, 0.5rem + 2.5vw, 2.5rem)"
components:
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.cut}"
    padding: "0.7rem 1.35rem"
    height: "3rem"
  button-paper:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.cut}"
    padding: "0.7rem 1.35rem"
  button-ultramarine:
    backgroundColor: "{colors.ultramarine}"
    textColor: "{colors.paper}"
    rounded: "{rounded.cut}"
    padding: "0.7rem 1.35rem"
  button-mustard:
    backgroundColor: "{colors.mustard}"
    textColor: "{colors.ink}"
    rounded: "{rounded.cut}"
    padding: "0.7rem 1.35rem"
  button-small:
    rounded: "{rounded.cut}"
    padding: "0.45rem 0.95rem"
    height: "2.5rem"
  input-field:
    backgroundColor: "{colors.field-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.cut}"
    padding: "0.65rem 0.8rem"
    height: "3rem"
  service-poster:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "{spacing.s-5}"
  hero-tab:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.cut}"
    padding: "0.35rem 0.9rem"
    height: "2.75rem"
  hero-tab-hover:
    backgroundColor: "{colors.mustard}"
  cart-badge:
    backgroundColor: "{colors.vermilion}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "1.35rem"
  operate-sidebar:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    width: "15rem"
  operate-panel:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "{spacing.s-5}"
---

# Design System: Washing service

## Overview

**Creative North Star: "The Poster Board"**

Every surface is a poster pinned to a board. Flat screen-print inks own whole regions (a section is vermilion, or ultramarine, or mustard, or ink, never a sprinkle of accent on white), and the things on top of them are pieces of cut paper: posters, tabs, buttons, photo prints and price stamps, each with a thin ink edge or a soft real shadow, some sitting a degree or two off-axis as if pasted by hand. Headlines are hand-cut lettering in Bricolage Grotesque at 800 weight, narrowed and tight; everything readable is Onest at 17px.

Illustration is cut paper, not drawing: circles, triangles, bars and slabs in flat ink, their edges roughened by one shared SVG displacement filter, overlapping with `multiply` so overlaps darken like a second ink pass. Colour fields carry a fine screen-print grain, so the ink reads as printed rather than flat on glass. Depth is stacked paper and soft shadow only. Motion is paper slid onto a board: a short translate with a small rotation that settles, ease-out, and nothing that hides text; each section heading is underscored by a wash pass that wipes in as it scrolls into view.

The admin is the same press in Operate mode: the inks stay, the tilt and the big type go. Ink sidebar, warm grey ground, paper panels with 2px ink rules, mustard for "on", vermilion for "needs you".

**Key Characteristics:**
- Five screen-print inks on paper white, each owning whole regions.
- Cut-paper illustration with one roughened-edge filter and multiply overprint; paper grain multiplied over colour fields.
- A wash-pass band wipes in behind every section heading on scroll.
- 2px ink rules and 2px corners; soft, long, low-opacity shadows; no hard offsets.
- Display set huge, tight and off-axis; one headline line may ride a tilted paper slab.
- Catalogue codes (MY-01) printed as poster credits: tracked uppercase, tabular.
- Motion: translate + 0.5 to 2 degree rotation, `cubic-bezier(0.23, 1, 0.32, 1)`, static under reduced motion.

## Colors

Five flat screen-print inks plus a support olive, used as fields rather than accents.

### Primary
- **Poster Vermilion** (#ee4123): the hero field, the logo mark in the footer and admin, cart and admin count badges, the stamped rental price, the reel play disc, "alert" status. Text on it is always ink (4.8:1); secondary text on it uses Burnt Ink (#2a0d06).

### Secondary
- **Clean Ultramarine** (#1f3bd1): the contact section field, the "Mycie" category art, the universal focus ring (3px) and text caret, checkbox accent, the logo's *w*. Text on it is paper (7.7:1); secondary text uses Pale Ultramarine (#d9defa, 6.1:1).

### Tertiary
- **Press Mustard** (#f2b30a): the rentals section and catalogue page head, nav highlighter bar, hero-tab hover, text selection, success status, the phone numbers on ultramarine, "on" badges and hover fills in admin. Text on it is always ink (10.0:1).

### Neutral
- **Press Ink** (#121212): all text on light grounds, every rule and border (2px), the primary button, the work-photo section, the footer and admin sidebar.
- **Paper White** (#fafaf7): the ground of the site, poster cards, buttons and tabs laid on colour fields.
- **Soft Ink** (#45433d): secondary text on paper (9.6:1): summaries, deposits, captions, muted admin text.
- **Hairline** (ink at 14%): admin table row dividers only.
- **Field White** (#ffffff): inside form inputs, so fields read as a blank slip on paper.
- **Error Red** (#b3261e): invalid input border and field error text on light grounds; on ultramarine and ink grounds errors switch to mustard. Error status banner uses #fde8e6 with #8c1d16 text.
- **Operate Ground** (#f1f0eb): the admin canvas behind paper panels.
- **Grime Olive** (#6e6a4e): support only; the "before" layer in illustrations, never UI.

### Named Rules
**The Fields Not Sprinkles Rule.** A colour enters by owning a region: a section, a poster's art panel, a slab, a stamp. It never arrives as a thin accent line or tinted text on paper.

**The Fixed Pairs Rule.** Only these text pairs exist: ink on vermilion, paper on ultramarine, ink on mustard, ink on paper, paper on ink. Paper on vermilion only at 24px+ or bold 19px+. Never mustard text on paper.

**The Focus Follows the Ground Rule.** Focus is a 3px ultramarine outline at 3px offset; on ultramarine and ink grounds it turns mustard, on vermilion it turns ink.

## Typography

**Display Font:** Bricolage Grotesque (with Arial Narrow, sans-serif), variable `opsz` and `wdth` axes
**Body Font:** Onest (with system-ui, sans-serif)
**Label Font:** Bricolage Grotesque, tracked uppercase

**Character:** A loud, slightly quirky grotesque cut narrow for the posters, against a calm, open humanist sans that does all the reading. Display carries headlines, prices, buttons, nav and codes; Onest carries everything a visitor reads at length.

### Hierarchy
- **Display** (800, clamp(3.4rem to 6rem), 0.88, -0.04em, `wdth` 88 `opsz` 96): the hero headline and page heads on catalogue pages (which use step 4, clamp(2.8rem to 6rem)). The rental price stamp also uses step 4.
- **Headline** (800, step 3: clamp(2rem to 3.4rem), 0.95, -0.035em, `text-wrap: balance`): section titles (max 18ch, carrying the pass-wipe band), the review quote, the footer claim, admin page titles.
- **Title** (800, step 2: clamp(1.5rem to 2.1rem), 1): poster titles, rental names, form card titles; step 1 (clamp(1.2rem to 1.45rem)) for category names and prices.
- **Body** (400, 1.0625rem / 17px, 1.55, `text-wrap: pretty`): all running copy; leads use step 1 at 1.45 line height, max 32 to 40rem.
- **Label** (700, 0.875rem, 0.08em, uppercase, tabular figures): the poster credit line for catalogue codes, service counts and order numbers. Admin table heads use the same voice at 0.8rem, 0.06em.

Buttons, tabs and nav links are display face at 700, 1.05rem, -0.01em. Form labels are Onest 600 at 0.95rem; inputs are 1rem so iOS never zooms.

### Named Rules
**The Hand-Cut Line Rule.** A display headline may set one line on a paper slab rotated -2deg with a soft paper shadow, like a pasted strip. One per headline, never more.

**The Wash Pass Rule.** Every section title carries one wash-pass band behind its baseline (0.38em tall, rotated -1deg, scaling in from the left as the heading enters view). The band is mustard by default and takes the field's own contrast ink where mustard would vanish: paper on the mustard rentals field, vermilion on the ink work field. Heading text is never hidden by it.

**The Credit Line Rule.** Small uppercase tracked type is reserved for real index data (codes, counts, order numbers, table heads, footer column heads). It is never a decorative label above a headline.

## Layout

A single centred column `min(100% - 2 * gutter, 82rem)` with a fluid gutter (1rem to 2.5rem). Sections are full-bleed colour bands separated by 2px ink rules; vertical rhythm is generous at section level (7rem blocks, 4.5rem on lighter sections) and tight inside units (0.5 to 1.5rem). The spacing scale is a 9-step ramp from 0.25rem to 7rem.

The sticky header is 4.25rem tall; anchor scrolling pads by header height plus 1rem. The hero fills `min(100svh - header, 54rem)` with copy in the left 44rem (lead capped at 25rem) and the cut-paper stage absolutely placed behind it, starting at 26% from the left and `min(70%, 58rem)` wide, so the headline overprints onto the sun and the tabs land on the clean band. Below 60rem the stage drops into flow beneath the actions (max 26rem), so the call button is never covered.

Repeating units use strict grids: category posters 5 across, 3 below 70rem, 1 below 40rem (where each becomes a horizontal 7rem-art row); rentals 3 across, 1 below 60rem; the work wall 4 across with feature photos spanning 2x2, 2 across below 60rem. Section heads are a 1.2fr / 1fr split (title left, intro right, bottom-aligned) that stacks below 60rem.

Breakpoints in use: 30rem (compact header), 40rem, 56rem (admin collapses), 60rem (main mobile switch, burger nav), 70rem.

## Elevation & Depth

Depth is stacked paper. Surfaces rest on a soft, long, low-opacity shadow that reads as paper lifted a few millimetres off the board, and lift further on hover. Edges are drawn with 2px ink rules instead of shadows wherever a unit needs definition. Colour fields themselves are flat; there are no gradients on surfaces.

### Shadow Vocabulary
- **Paper rest** (`0 1px 1px rgb(18 18 18 / 0.08), 0 14px 28px -16px rgb(18 18 18 / 0.45)`): buttons, posters, hero tabs, the hand-cut headline slab, rental cards, the play disc.
- **Paper lift** (`0 2px 2px rgb(18 18 18 / 0.08), 0 26px 40px -18px rgb(18 18 18 / 0.5)`): hover state of anything at rest.
- **Pinned print** (`0 22px 40px -20px rgb(0 0 0 / 0.75)`): photo mounts on the ink section.
- **Form sheet** (`0 30px 50px -28px rgb(0 0 0 / 0.6)`): the quote form laid on ultramarine.
- **Illustration shadow** (SVG `feDropShadow dy 14, blur 12, ink at 0.32`): cut-paper layers inside the hero art; house-map zones lift with `drop-shadow(0 14px 12px rgb(18 18 18 / 0.35))`.

### Cut paper, grain and overprint
Site illustrations (category art and house-map zones) share one SVG filter, `#cut-paper` (fractal noise at 0.04, 2 octaves, displacement scale 4), declared once in the site layout; the hero art carries its own `#hero-cut-paper` at 0.035 / scale 5.

Colour fields carry screen-print grain: a 220px tiled fractal-noise SVG (`--grain`, base frequency 0.85, 3 octaves) laid over the field as a pseudo-element at 22% opacity with `multiply`, beneath the content (grain at z 1, direct children lifted to z 2). It is applied to the hero, rentals, contact, category posters, the catalogue page head and the service detail head. Plain paper, the ink sections and the admin carry no grain. Shapes that sit on top of other shapes (sun discs, slabs, windows) use `mix-blend-mode: multiply` so the overlap darkens like real ink. In the WebGL hero, where CSS blending cannot reach the canvas, the overprint is a translucent second ink pass (opacity 0.82).

### Named Rules
**The Soft Paper Rule.** Shadows are long, soft and negative-spread. Never a hard offset shadow, never a coloured glow (the house-map focus glow in ultramarine is the one focus-only exception).

## Shapes

Square, cut-paper form. Every interactive slab and field has a 2px corner (enough to soften the cut, not enough to read as rounded). The only round shapes are the count badges (pill), the play disc and illustration suns. Borders are 2px ink everywhere on the public site; admin controls drop to 1.5px. Media panels are 4:3 (posters, rentals), 1:1 (work photos) and 9:16 (reels), each separated from its text by a 2px ink rule.

Rotation is part of the shape language: tabs fan by 0.6deg per step around the middle, the work wall carries per-item tilts, the form sheet sits at 0.8deg, the price stamp and headline slab at -2deg. On screens below 60rem the form sheet straightens.

## Components

### Buttons
Cut-paper slabs: solid ink, soft shadow, lift and tilt on hover.
- **Shape:** 2px corner, min height 3rem (2.5rem small), padding 0.7rem 1.35rem.
- **Variants:** ink (default), paper (on colour fields), ultramarine, mustard, ghost (transparent with a 2px inset currentColor ring and no shadow).
- **Hover (fine pointers only):** `translateY(-2px) rotate(-0.6deg)` with paper lift; the ghost keeps its ring.
- **Press:** `scale(0.97)` at 140ms. **Disabled:** 55% opacity, not-allowed, no transform.

### Poster credit
Tracked uppercase display label with tabular figures. On service posters it is a paper chip pinned to the art's top-right corner carrying the catalogue code.

### Cards / Containers (Service poster)
The catalogue's one strict repeating unit.
- **Corner Style:** square, 2px ink border.
- **Background:** paper; art panel 4:3 on ink, real photo or category cut-paper art on that category's ink.
- **Shadow Strategy:** paper rest; on hover `translateY(-5px)` with a -0.5deg tilt (alternating +0.5deg on even posters), media scales to 1.04 over 600ms.
- **Internal Padding:** 1.5rem; title step 2, summary in soft ink, price in display 800, action pinned at the foot. The whole card is one link via a stretched pseudo-element; the outline moves to the card on focus.

Category posters on the home page use the same unit with a stronger 8px lift and a fan tilt by index, and their art field carries grain. Rental cards add the vermilion price stamp; price, deposit and action are grouped and pinned to the card foot so every card in the row shares a baseline.

### House map tags
Labels on the illustrated house are paper boxes with a 2.5px ink edge and 2px corners, sized from their own text: a display 800 title at 19px over Onest 13.5px soft-ink copy. A dotted ink leader (2px, dash 2 / gap 5, round caps) runs from the box edge nearest its zone to a paper pin with a 2.5px ink ring, so leaders never cross another label. Zones lift 8px with a -0.6deg tilt on hover.

### Inputs / Fields
- **Style:** white fill, 2px ink border, 2px corner, min height 3rem (textarea 7.5rem, vertical resize), 1rem text, ultramarine caret.
- **Focus:** 3px ultramarine outline at 1px offset.
- **Error:** border and message in error red (mustard on dark grounds). Status banners: error tint, or mustard for success. Checkboxes are 1.35rem with ultramarine accent.

### Navigation
- **Header:** sticky paper bar, 2px ink bottom rule, 4.25rem. Links in display 700 at 1.05rem with a mustard highlighter bar (0.45em tall at 72% height) that sweeps in from the left on hover and stays on the current page.
- **Actions:** call button and a 3rem cart with a vermilion pill count that bumps (-8deg, 1.12) when an item is added.
- **Mobile (below 60rem):** burger morphs to a cross; the nav drops as a paper sheet revealed by `clip-path` (300ms in, 260ms out), links grow to step 2, the phone joins the list.

### Hero tabs
Paper slips on the vermilion field with a 2px ink border (it holds the edge where a tab lands on the white band), display 700, 2.75rem tall, fanned by index; hover turns mustard, straightens and lifts.

### Operate surface (admin)
Same inks, quieter. A 15rem ink sidebar with the vermilion mark, paper current-page tab and vermilion pill counts; warm grey ground; paper panels and stat tiles with 2px ink borders; stat figures in display at step 3. Tables use display uppercase heads over a 2px ink rule, hairline row dividers, a pale mustard row hover (#fbf6e6) and right-aligned tabular numbers. Status badges are 1.5px-bordered tags: mustard "on", dashed muted "off", vermilion "alert", pale green "good". Row action buttons are 2.5rem paper squares that fill mustard on hover (vermilion for destructive). No tilts, no entrance motion. Below 56rem the sidebar becomes a top bar with a horizontally scrolling nav.

## Do's and Don'ts

### Do:
- **Do** give each section one ink field (vermilion, ultramarine, mustard, ink or paper) and separate sections with a 2px ink rule.
- **Do** build illustration from flat cut-paper shapes run through the shared `#cut-paper` filter, with overlapping shapes on `mix-blend-mode: multiply`.
- **Do** lay the `.grain` multiply layer over every vermilion, ultramarine, mustard or category-ink field, kept beneath the content.
- **Do** give every section title the wash-pass band, switching its colour to the field's contrast ink where mustard would vanish.
- **Do** use the paper rest and paper lift shadows for anything that sits on a field, and 2px ink borders for structure.
- **Do** animate with translate plus a 0.5 to 2deg rotation on `cubic-bezier(0.23, 1, 0.32, 1)`: 140ms press, 220ms hover, 700ms entrance; gate hover motion behind `(hover: hover) and (pointer: fine)`.
- **Do** keep text visible from the first frame: entrance keyframes move position only, never opacity. The pass-wipe is scroll-driven (`animation-timeline: view()`, range entry 20% to cover 40%) behind `@supports`, so browsers without it show the plain heading.
- **Do** make reduced motion static: transitions and animations collapse to 0.01ms, smooth scroll turns off, the pass-wipe band is not drawn, and the 3D hero is replaced by the SVG poster.
- **Do** print catalogue codes and counts as poster credits in tracked uppercase tabular display type.

### Don't:
- **Don't** use hard offset shadows, coloured glows or gradients on surfaces.
- **Don't** set mustard text on paper, or paper text on vermilion below 24px (19px bold).
- **Don't** round corners beyond 2px on slabs, fields or cards; pills are for counts only.
- **Don't** place small uppercase labels above headlines as decoration; tracked capitals are for index data.
- **Don't** use grime olive in interface elements; it is the "before" layer of illustration only.
- **Don't** bring tilts, fans or entrance motion into the admin Operate surface.
