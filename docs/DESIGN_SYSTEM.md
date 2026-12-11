# DESIGN SYSTEM — SoBo Patty, The Art of Pizza

> **Revision (Phase 4, "Eight sets", current).** The site now follows the direction below. Where a later section conflicts with it, this block wins; the sections are kept as the record of the three earlier directions (walnut-table prototype, dark cinematic, Mercato poster) until the next doc pass. The asset list for this direction is `docs/ASSET_BRIEF_V2.md`.
>
> **Direction**
> - **Product.** An interactive menu that lets a guest look at each of SoBo Patty's eight pure-veg sourdough pizzas on its own photographed set, watch it being built layer by layer, and choose a crust and size.
> - **Character.** Sunlit, exact, unhurried.
> - **World.** Eight built sets, one per pizza (Noon in Naples, Market garden, The cheese room, Harvest table, The fire, Forest floor, The showpiece, Roman evening). The page is the photography; the interface almost disappears.
> - **Moments.** The set photograph filling the screen edge to edge, and the build: scrolling dissolves from the finished pizza to raw dough and back up through sauce, fior di latte, the bake, basil and the oils. Later, the drag turntable (72 photographed angles cut from the orbit film, never called a 3D model) and the slice-lift film in the finale.
> - **Signature.** The pizza's name set huge in a heavy condensed grotesk over the empty side of its set.
>
> **Structure.** One `Chapter` per pizza (`src/components/ui/Chapter.tsx`): a 100svh sticky stage inside a tall section (760svh for chapter 1, which also carries the opening; 620svh for a photographed chapter; 220svh for one awaiting its set). Scroll progress `p` plays a timeline of frames (`frameAt`): chapter 1 runs empty set → finished pizza → build 01–06 → finished pizza. Continuous values (frame opacity, parallax, progress bar) are written straight to the DOM; React re-renders only on a phase or stage change. Chapters without photography show the keyed concept crop on the set colour with a "Set photography pending" chip.
>
> **Colour.** The photographs carry the colour. Chrome is ink `#16120f` on the marble sets and the set's `fg` on colour fields. Set colours (`SETS` in `src/data/chapters.ts`) are the field for unphotographed chapters and the accent (chapter number, eyebrow) inside photographed ones: tomato `#e63a2b`, garden green `#2f8f4e`, honey gold `#e3a72f`, pumpkin `#ec7a24`, chilli-on-black `#1a0f0e`, deep forest `#2b3a26`, blush `#f3d9d2`, terracotta `#c3562e`. Paper `#f3eee6` for the crust section, basil green for the half, ink under the finale macro. No gradients except the one scrim under portrait build captions.
>
> **Type.** Bricolage Grotesque (variable, `wdth` 78, `opsz` 96, weight 800) for names at `clamp(60px, 10.5vw, 168px)` landscape / `clamp(52px, 16.5vw, 120px)` portrait, and for the brand at `--t-brand`. `.display-soft` (weight 500, `wdth` 92) for section titles. `.num` for counters, tabular. Instrument Sans 400/500/600 for everything else. Sentence case throughout; no tracked uppercase.
>
> **Components.** `.cta` ink pill button (red when the pizza is on the receipt). `.btn-outline` hairline pill. `.textbtn` underline-on-hover link. `.chip` the dark honesty label on anything that is not final photography. `.frame` a stacked full-bleed photograph; `.frame.pizza-left` keeps the board in view on wide crops. `.floater` a prop cut-out with scroll (`--p`) and pointer (`--mx`, `--my`) parallax from CSS variables set on the chapter. `Turntable` drag-scrubs a frame sequence and is mounted only once `set.turn` holds the angles.
>
> **Motion.** Everything is scroll-driven, so there is nothing to loop and reduced motion changes only the floaters (static) and the smooth-scroll lerp. Crossfades are linear across a scroll distance; phase fades use one 300–500 ms opacity transition. Keyboard: left and right arrows move between chapters.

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
