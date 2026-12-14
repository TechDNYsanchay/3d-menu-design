# DESIGN SYSTEM — SoBo Patty, The Art of Pizza

> **Revision (Phase 5, "Pizza Mania replica", current).** The site now replicates the reference film the client supplied (a Pizza Mania site filmed on a laptop), section for section, with SoBo Patty's eight pizzas, words and assets. Where a later section conflicts with it, this block wins; the sections below are kept as the record of the four earlier directions (walnut-table prototype, dark cinematic, Mercato poster, Eight sets) until the next doc pass. The asset list is `docs/ASSET_BRIEF_V2.md`; the eight-sets photography it describes still feeds this build (set hero, build stages, props).
>
> **Order of the page** (`src/components/Experience.tsx`): logo intro → hero → the eight rooms → the menu strip → the slice pull → build your order → our story → eight characters → the end. Every section is a client component in `src/components/ui/`; scroll progress comes from `src/lib/useProgress.ts` and continuous values are written straight to the DOM.
>
> **Logo intro** (`Intro.tsx`). SOBO stands whole (the lower half raised 112 px in logo units), a pizza cutter rolls left to right along the blade line at y = 462/887, the halves part behind it, and PATTY slides into the cut. Pieces are cut from the supplied raster by connected components (`public/assets/brand/logo-{top,bottom,blade,patty,full}.png`, all on the 1774×887 canvas). Plays once per session; click or Skip ends it; reduced motion shows the finished mark.
>
> **Rooms** (`Pizzas.tsx`, `WORLDS` in `src/data/chapters.ts`). One pinned 100svh room per pizza inside an 800svh section; the index comes from scroll, the arrows and the arrow keys. Each room: the colour field (`bg`), the theme as an eyebrow, one keyword from the name filling the width in Anton (`word`, tinted `name`), the keyed pizza rising from the lower middle, ingredient cut-outs drifting (`floaters`, only what the workbook puts on that pizza), two orbit arcs, lower left the number, name and description, lower right the "On top" list from `layers`, and the add-to-receipt pill. Changing room animates the field colour, slides the name, and swaps the pizza with a rotate-scale-rise.
>
> **Colour.** Night `#130f0d` for the hero, the slice, the builder and the end; paper `#f3eee6` for the strip and the story; tomato `#e63a2b` for the ticker. Room fields: tomato `#e63a2b`, garden green `#2f8f4e`, honey gold `#efc45c`, pumpkin `#ec7a24`, chilli-on-black `#1a0f0e`, deep forest `#2b3a26`, blush `#f3d9d2`, terracotta `#c3562e`, each with its own `fg` and `name` tint. Lime `#e4ef8a` only for the slice headline. Logo green `#2b3e00`.
>
> **Type.** Anton, uppercase, for everything display: the room keyword at `clamp(72px, 15.5vw, 250px)`, the brand at `--t-brand`, section titles at `--t-h1`/`--t-h2`. Instrument Sans for body and the tracked uppercase labels (`.eyebrow`, `.pill`, `.textbtn`, `.chip-btn`).
>
> **Stand-ins, all labelled with `.chip`.** Diavola Piccante is a keyed concept crop upscaled from 443 px (`hero-keyed-900.png`) until its hero is photographed; the seven others use their supplied white-background photographs, keyed by `scripts/key-white.mjs`. Floating ingredient cut-outs are basil only (Margherita, Burrata e Pesto) until the ingredient sheet is supplied. The slice pull cuts a wedge from `top-down.png` and draws three cheese strings in SVG until the slice-lift film. The story shows round crops of the board photographs. The logo pieces come from the raster; the SVG is pending.
>
> **Finish (Phase 5b).** `key-white.mjs` removes the photograph's own grey shadow as well as the white, estimates a true alpha on the edge band and takes the mixed-in white out of the edge colour, so the cut-outs have no halo on any room colour. In each room the pizza sits at 55% across and 61vw wide (max 940 px) in landscape, 94vw at 31svh in portrait, overlapping the lower half of the keyword like the reference; behind it a white radial light, a vignette at the edges, three hairline rings centred on the pizza and two drawn arcs with end dots, all in `currentColor` (`.room`, `.room-centre`, `.glow`, `.vignette`, `.ring`, `.arc`). Eight round pizza thumbnails page the rooms in landscape (`.thumb`); the dash dots stay in portrait. The strip header is one row above the cards and each card carries its "on top" line; the slice gap shows a dark disc rather than the room glow.
>
> **Props and the rest of the menu (Phase 5c).** The ingredient sheet the client supplied is split into seventeen alpha cut-outs by `scripts/split-sheet.mjs` (`public/assets/ingredients/<name>.png`, sizes in `index.json`). Each room gets up to seven, chosen from what the workbook puts on that pizza (`PROPS` in `chapters.ts`; the sheet has no cheddar, burrata or honey, so those stay off), in seven fixed places around the pizza (`SLOTS`). The end of the page shows the same cut-outs instead of the eight pizzas again. A new paper section, "Beyond the pizza" (`Menu.tsx`, `#more`), sets sections 02 to 11 of the workbook (`src/data/menu-sections.json`, customer-facing columns only) as a printed menu in three columns. Diavola Piccante now has its photographed hero; its base is San Marzano, confirmed by the client's choice of prompt.
>
> **Atmosphere (Phase 5d).** The rooms were flat colour with a pizza on top; the reference is smokier and higher in contrast. Four things were added and nothing was removed. Steam: `Steam.tsx` draws soft puffs rising off the pizza on a canvas (white on dark and mid rooms, dark haze on the two pale rooms, `light` in `chapters.ts`), with orange sparks on the hero, Diavola and the footer; it draws at 0.6 of the CSS size, pauses off-screen and does nothing under reduced motion. Light: the radial glow behind the pizza breathes on a 5.5 s cycle, and the two near-black rooms (Diavola, Funghi) get a warm ember glow instead of the white one, which blew out on black. Grain: a 256 px noise tile (`scripts/grain-tile.mjs`, `public/assets/grain.png`) at 7 % overlay over the whole page, stepped six times a second, with a bottom scrim in each room so the name and list always sit on something darker. Contrast: the keyword colours moved further from their backgrounds (cream on red/green/orange/terracotta, tomato red on black, dark brown on gold, pesto green on blush) and the middle ring is dashed and turns once every two minutes. Lookframes: `atmo-*`.

> **Intro, made unmissable (Phase 5e).** It plays on every full load, hash or not (a hash is followed once it has finished), and under reduced motion too, since it is the brand reveal and three seconds long. The first beat is SOBO uncut: `public/assets/brand/logo-whole.png`, built by `scripts/logo-whole.mjs` from the supplied halves (lower half raised 132 px, the measured gap, and the seam healed by closing short vertical gaps in a band around it; the halves' outlines still differ slightly, so a perfect uncut word wants the vector logo). The cutter alone makes the cut: left of it the word is whole, right of it the halves sit in their true places with the blade line showing. Then PATTY fights its way in: it rams the cut four times (`RAM`), thrown back each time, tilting (`TILT`), while the halves jolt wider on each hit (`JOLT`) and the whole mark is shoved sideways (`SHOVE`), and on the fourth it forces through; the halves then close onto it. Timing: 0.2 s appear, 0.9 s cut, 1.2 s fight, 0.9 s hold, 0.5 s exit. Lookframes: `intro-run-desktop.jpg`, `intro-run-mobile.jpg`.

> **Flow (Phase 5f).** The page was about 27 viewports tall; it is now about 20. Each room is 55 svh of scroll instead of 100, the strip 240 instead of 420, the slice 190 instead of 260, the story 42 svh a stage instead of 80, the ticker 150 instead of 220, the hero 120 instead of 140. Inside the menu the scroll settles on the nearest room once it comes to rest (`settle`/`snap` in `Experience.tsx`, 160 ms after the last scroll event, 0.75 s glide), so one flick of the wheel lands on the next pizza and nobody stops between rooms. Lenis lerp is 0.075. Room changes: the new colour floods out from the pizza's centre as a growing circle (`.wipe`, 1.1 s) while the base colour follows underneath; the pizza turns with the scroll, 40° a room (`spin`), tilts toward the pointer in perspective (`.tilt`, ±8°/±10°, 900 ms), and the swap is 1.05 s on an expo-out curve with the fades overlapped so the stage is never empty; the name slides 14 % with the letters rising 30 ms apart; the "on top" list staggers in. Lookframes: `flow-desktop.jpg`, `flow-mobile.jpg`.

> **Spin, flood and clean crops (Phase 5g).** The pizza now makes one full turn per room (`rotate((p·N − 0.5)·360°)`), so it is upright, to a quarter of a degree, at every room's centre where the scroll settles; between rooms it spins fast. The colour change is three layers: a shockwave in the room's accent leads (0.75 s), the room colour fills behind it (0.95 s, 0.1 s later), and a soft white flash blooms out of the pizza and fades. Every ingredient cut-out went through `scripts/clean-cutout.mjs`: the sheet's warm-grey drop shadows are flooded away from the transparent side (a band of up to 24 px; 6 to 10 px on the cream items so parmesan and mushroom keep their edges), the onion's white centre is cleared (`--hole`), near-invisible residue is dropped, and the alpha is eroded one pixel and feathered. The seven photographed heroes were re-keyed with the same one-pixel erosion in `key-white.mjs`, so no light fringe survives against the dark rooms. Lookframes: `ingredients-clean.jpg`, `room-02-il-giardino.jpg`.

> **Motion.** Props drift on a slow keyframe (`.floater`) with pointer parallax (`.floater-par`); everything else is scroll-driven or a 0.4–0.85 s swap on one easing. Reduced motion stops the drift and the smooth scroll.

## 1. Colour

### Core palette (from the brief)

| Token | Hex | Role |
|---|---|---|
| `--parchment` | `#F3E9D7` | The receipt only |
| `--porcelain` | `#FAF5EB` | Lightest surface, plate highlights, text on dark |
| `--terracotta` | `#B34C35` | Primary accent, CTAs, spice High, Diavola chapter |
| `--olive` | `#424C35` | Secondary accent, Funghi and garden chapters, veg indicator |
| `--espresso` | `#2C211B` | Primary text on light, dark chapter backgrounds |
| `--gold` | `#C8A16A` | Hairlines, labels, chapter numbers, honey moments |
| `--charcoal` | `#24211D` | Shadows and panel bases |
| `--ink` | `#0C0E0B` | Page background and stage |

### Derived tints (for UI states only)

| Token | Hex | Use |
|---|---|---|
| `--ink-soft` | `#D9CFBF` | Secondary text on dark |
| `--ink-faint` | `#9B9082` | Captions, chapter indicators |
| `--line` | `rgba(44,33,27,0.14)` | Hairlines on parchment |
| `--line-dark` | `rgba(250,245,235,0.18)` | Hairlines on espresso |
| `--terracotta-deep` | `#8E3A28` | CTA hover |
| `--olive-deep` | `#2F3626` | Dark olive backgrounds |

### Chapter atmospheres

Each chapter blends the shared stage toward one atmosphere; backgrounds are textures (plaster, linen, walnut), never flat fills or gradients.

| Chapter | Backdrop | Accent | Light |
|---|---|---|---|
| 01 Margherita Classica | Ivory linen on pale wood | terracotta / basil | Noon window light |
| 02 Il Giardino | Olive linen, garden light | olive / corn gold | Dappled morning |
| 03 Quattro Formaggi | Warm ivory plaster, walnut | gold | Candle-warm |
| 04 Zucca e Timo | Earthy terracotta plaster | pumpkin / thyme | Golden hour |
| 05 Diavola Piccante | Charcoal, dark wood | terracotta / ember | Oven glow, directional |
| 06 Funghi al Tartufo | Deep olive, walnut | olive / umber | Low, soft, moody |
| 07 Burrata e Pesto | Porcelain, olive linen | olive / cream | Bright natural sun |
| 08 Patate e Rosmarino | Cream plaster, pale wood | gold / rosemary | Soft afternoon |

Contrast: body text keeps at least 4.5:1 (espresso on parchment is 11:1; porcelain on espresso is 12:1). Gold is for hairlines and large labels only, never body text.

## 2. Typography

Loaded with `next/font/google`, subset latin, `display: swap`.

| Role | Face | Weights | Notes |
|---|---|---|---|
| Display | **Cormorant Garamond** | 300, 400 italic, 500 | Chapter titles, brand reveal, big numerals. Tight tracking (-0.02em) at display sizes. |
| Functional | **Manrope** | 400, 500, 600 | Body, UI, buttons, labels. |
| Annotation | **Caveat** | 400 | Ingredient labels and receipt notes only. Used sparingly, never for navigation. |

### Scale (fluid, `clamp()`)

| Token | Size | Use |
|---|---|---|
| `--t-hero` | clamp(64px, 12vw, 180px) | Pizza name across the chapter, display 300 |
| `--t-h1` | clamp(40px, 6vw, 88px) | Section titles ("Two expressions. One dough.") |
| `--t-h2` | clamp(28px, 3.2vw, 44px) | Sub-sections, Atelier exhibit names |
| `--t-sub` | clamp(18px, 1.6vw, 24px) | Editorial subtitles, italic |
| `--t-body` | 17px / 1.6 | Descriptions (workbook text, verbatim) |
| `--t-ui` | 14px / 1.4, tracking 0.04em | Buttons, selectors |
| `--t-label` | 12px, uppercase, tracking 0.18em | Chapter indicator "01 / 08", eyebrow labels |
| `--t-note` | 20px Caveat | Ingredient annotations |

Oversized display type is part of the composition: the pizza name may sit behind the pizza, be partly occluded by the crust, and bleed off the edge of the viewport. Text that is occluded is duplicated for assistive tech.

## 3. Materials and texture

- **Film grain:** a 256 px tileable noise PNG at 4–6% opacity, `mix-blend-mode: soft-light`, over every scene. Animated by offsetting every 2 frames (desktop only).
- **Paper:** `TEX-01` parchment under all UI panels and the receipt; panels get a 1 px `--line` border, no drop shadows, no rounded corners larger than 2 px.
- **Walls:** `TEX-02` plaster and `TEX-05` linen as chapter backdrops, colour-graded per chapter with a multiply layer of the chapter accent at 10–18%.
- **Table:** `ENV-02` walnut as the ground plane in the 3D scene, receiving a soft contact shadow under the pizza (rendered, not baked).
- **Light:** a warm vignette that follows the chapter key light; amber oven glow is a radial gradient sprite with a slow 0.2 Hz flicker.

Not used anywhere: glassmorphism, neon, gradient text, glossy blobs, big rounded cards, drop shadows on cards, emoji.

## 4. Layout

- 12-column grid, 24 px gutters, max content width 1440 px; the 3D stage is always full-bleed behind the grid.
- Chapter layout (desktop): pizza occupies the centre 55% of the viewport; name sits across the upper third behind it; description and selectors sit in a 4-column parchment panel bottom-left; chapter indicator and navigation bottom-right.
- Chapter layout (mobile): pizza fills the upper 60% of the viewport; name sits over the top edge; description and selectors stack below as a sheet that can be pulled up; swipe left/right moves chapters.
- Safe area: all interactive controls stay inside `env(safe-area-inset-*)`; nothing essential is in the lower 88 px on mobile where browser chrome lives.

## 5. Components

| Component | Behaviour |
|---|---|
| `Eyebrow` | `--t-label`, gold, with a 24 px hairline before it. |
| `ChapterIndicator` | "01 / 08", tabular numerals, animates digits with a vertical roll. |
| `TextButton` | Underlined on hover with a drawn hairline (left to right, 320 ms); the only button style apart from `PrimaryCTA`. |
| `PrimaryCTA` | Terracotta fill, porcelain text, 1 px gold inner hairline; hover deepens to `--terracotta-deep`. Used at most once per screen. |
| `Selector` | Segmented control for Crust and Size: hairline track, the active segment is a parchment pill that slides (spring). |
| `DeconstructSlider` | A thin gold track with a pizza-cutter knob; labelled "Assembled — Deconstructed"; keyboard arrows step 5%. |
| `IngredientLabel` | Caveat note + fine leader line to the ingredient; on hover/tap the label becomes a small parchment card with the description. |
| `SpiceLevel` | Word ("Low" / "High") preceded by one or three small flame glyphs in terracotta (pending Q13). |
| `VegMark` | Olive square with a dot (the familiar Indian veg mark), 12 px. |
| `Receipt` | Parchment strip with a perforated top edge, Cormorant for headings, Caveat for the order lines, no prices. |
| `Cursor` | Custom pizza-cutter cursor on the stage and in the Theatre only; system cursor on all controls. Disabled on touch and when `prefers-reduced-motion`. |

## 6. Motion

| Token | Value | Use |
|---|---|---|
| `--ease-out-expo` | cubic-bezier(0.16, 1, 0.3, 1) | Things arriving |
| `--ease-in-out-soft` | cubic-bezier(0.65, 0, 0.35, 1) | Camera moves, chapter transitions |
| `--ease-spring` | GSAP `elastic.out(1, 0.6)` at low amplitude | Selector pills, reassembly settle |
| `--d-micro` | 180 ms | Hover, label reveal |
| `--d-ui` | 420 ms | Panels, selectors |
| `--d-scene` | 1200 ms | Chapter change |
| `--d-cinematic` | 2400–4000 ms | Opening, exploded view, reassembly |

Rules: nothing bounces except the two spring cases above; no element moves more than once per interaction; type reveals are masked line-by-line (never letter-by-letter); scroll-driven motion is scrubbed, not time-based, so it reverses cleanly. With `prefers-reduced-motion`, every scene is a static poster with cross-fades only.

## 7. Iconography

Line icons, 1.5 px stroke, drawn in-house: pizza cutter, peel, flame, leaf, oven, receipt, arrow. No icon library.

## 8. Voice

Short, warm, confident. Italian names, plain-English descriptions (verbatim from the workbook). Sentence case everywhere except `--t-label`. No exclamation marks. Copy that exists so far: "The Art of Pizza"; "Eight creations. One house dough. Endless character."; "Discover the pizzas"; "Explore the ingredients"; "Discover the layers"; "Bring it all together"; "Two expressions. One dough."; "Choose your crust. Same price."; "The perfect half"; "Good things take dough."
