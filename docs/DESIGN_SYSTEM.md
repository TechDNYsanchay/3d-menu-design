# DESIGN SYSTEM — SoBo Patty, The Art of Pizza

> **Revision (Phase 3, Mercato poster direction, current).** The site now follows the direction below. Where a later section conflicts with it, this block wins; the sections are kept as the record of the two earlier directions (walnut-table prototype, then the dark cinematic restyle) until the next doc pass.
>
> **Direction**
> - **Product.** An interactive menu that lets a guest look at each of SoBo Patty's eight pure-veg sourdough pizzas, take it apart layer by layer, and choose a crust and size.
> - **Character.** Sunny, hand-stamped, generous.
> - **World.** An Italian street market at noon: printed posters, paper price tags, rubber stamps, round produce stickers, the scalloped edge of a pizza box.
> - **Moments.** The pizza itself (hero photograph with a hard print-offset shadow) and the exploded ingredient stack. Everything else is flat paper and ink.
> - **Signature.** A rubber-stamp ring around every chapter number.
>
> **Colour.** Paper `#fff4e1` is the base. Ink `#1b1612` carries text, borders and hard offset shadows (`8px 8px 0`). Each chapter paints the whole field one saturated colour from its atmosphere in `src/data/chapters.ts`: basil `#2e8b4f`, butter `#f6c945`, pumpkin `#f08a2a`, chilli `#d62431`, porcini `#b9732f`, pesto `#7cc242`, potato `#ebb630`, tomato `#e8432e`. Text on a field is cream or ink, chosen per chapter (`fg`). No gradients, no glass, no grain.
>
> **Type.** Fraunces (variable, `opsz` 144, `SOFT` 100, `WONK` 1) for display at `clamp(56px, 11vw, 160px)` on the opening and `clamp(44px, 7.6vw, 118px)` in the theatre. Instrument Sans 400/500/600 for the interface. Caveat only for the ingredient notes and the layer legend.
>
> **Components.** `.card` paper panel with a 2px ink border, 16px radius and hard shadow. `.stamp` / `.stamp-sm` double-ring rubber stamp rotated -8°. `.sticker` 72px round sticker rotated -9° (Pure veg, Spice). `.cta` ink button that lifts 2px with a 4px offset shadow on hover. `.seg` ink-outlined pills for crust and size. `.scalloped` pizza-box edge between sections. Prototype assets carry a `.chip` labelled "Prototype asset".
>
> **Motion.** One easing (`--ease-out-expo`), short durations, no looping decoration. The exploded view tweens 1.8 s open / 1.4 s closed (0.7 / 0.6 under reduced motion); reduced motion keeps the 3D and only drops the reveal animation.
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
