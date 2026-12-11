# EXPERIENCE STORYBOARD — SoBo Patty, The Art of Pizza

Scene by scene, in order. Each scene lists the beats, the camera, the assets it needs (IDs from `asset-manifest.json`), the interactions, and how it degrades on mobile and under reduced motion. Durations are for the default (non-skipped) playthrough; everything scroll-driven is scrubbed and reversible.

Camera coordinates assume the table surface at y = 0, the pizza centred at the origin with a 0.30 m diameter (Large), +Z toward the viewer.

---

## S00 · Loader (0–1.5 s, only while batch-1 assets stream)

- Parchment screen, a single thin gold ring that fills clockwise, the wordmark fading in beneath it.
- Preloads: ENV-01, ENV-02, TEX-01, MC-01, MC-02, ING-base-sourdough, ING-sauce-san-marzano, ING-fior-di-latte, ING-basil, grain.
- Never longer than the first chapter's assets need; "Skip" appears after 1 s if the loader is still up.

## S01 · The Pizzeria (opening, ~9 s, skippable at any moment)

| t | Beat | Camera | Notes |
|---|---|---|---|
| 0.0 | Black. A faint amber flicker grows at the far wall: the oven (ENV-05 glow sprite over ENV-01). | Eye level, far end of the room, slight haze | Grain on. Sound off (icon offered bottom-right). |
| 1.5 | The room resolves: plaster, lamps, terracotta floor. The walnut table in the foreground comes into focus (depth-of-field rack from the oven to the table). | Dolly forward 1.2 m over 3 s, ease-in-out-soft | ENV-01 as a parallax backdrop (3 depth planes); ENV-02 as the ground plane. |
| 4.0 | A freshly baked Margherita Classica enters from the right on a peel path and settles on the table with a soft contact shadow. | Camera continues to the HERO45 preset | MC-01 on a tilted plane (2.5D) or MDL-MC-baked when supplied. Tiny flour particles rise. |
| 5.5 | The camera eases closer; the crust blisters and basil come into focus. | Push in to 0.6 m, 30° elevation | A single warm highlight tracks across the oil. |
| 6.5 | Type reveal, line by line, masked: **SOBO PATTY** (display 300, very large) · *The Art of Pizza* (italic) · "Eight creations. One house dough. Endless character." | Static | Text sits above/behind the pizza; crust occludes the baseline. |
| 8.0 | CTAs: **Discover the pizzas** (primary) · Explore the ingredients (text). Scroll indicator: a small rotating pizza cutter with "Scroll". | | Cursor becomes the pizza cutter on the stage. |

- **Skip:** any scroll, swipe, key or click on "Skip intro" (visible from 0.5 s) jumps to t = 8.0 in 600 ms.
- **Mobile:** ENV-01M portrait backdrop, dolly shortened to 2 s, pizza fills the upper 60%, type set at `--t-h1`.
- **Reduced motion / no WebGL:** a single still (MC-04 low-angle or ENV-01 + MC-01 composited) with the type and CTAs already present.
- **Returning visitors:** the opening plays once per session; afterwards the site starts at S02.

## S02 · The Pizza Theatre (8 pinned chapters, ~100vh each on the scroll track)

### Chapter layout (shared)
- Stage: the pizza on the walnut table, HERO45 preset, slowly turning ±4° with pointer parallax.
- Behind: the chapter backdrop (plaster/linen texture graded to the chapter atmosphere) and the pizza's name at `--t-hero`, partially occluded by the crust.
- Panel (bottom-left, parchment): eyebrow (theme), Italian name, editorial subtitle, the exact workbook description, VegMark + SpiceLevel, Crust selector, Size selector, **Discover the layers**, ♡ add to receipt.
- Bottom-right: ChapterIndicator "01 / 08", ← → arrows, a dot rail for direct selection.
- Floating: 6–10 small ingredient sprites drifting with scroll velocity.

### Chapter transition (1.2 s, on scroll past the pin, swipe, arrow key, or dot)
1. Current pizza slides 0.5 m back and left, fades over 0.5 s; its floating sprites scatter off-screen.
2. Backdrop texture cross-fades; key light colour and position tween to the next atmosphere; grain untouched.
3. Next pizza enters from the right on the same path and settles (contact shadow grows).
4. Name wipes in (masked, left to right) behind it; counter digits roll; panel text swaps with a 120 ms stagger.

### The eight chapters

| # | Pizza | Atmosphere | Assembly story (plays once on first arrival, scrubbed on the explode slider thereafter) | Assets |
|---|---|---|---|---|
| 01 | Margherita Classica — *The Italian Original* | Sunlit kitchen, ivory linen, tomato-red accent | Dough disc rotates in from below · sauce disc scales up from the centre in a spiral mask · 8 fior di latte pieces descend with 60 ms stagger · basil leaves float down with a gentle tumble · oil drizzle draws on (screen blend) · cross-fade to baked top-down | MC-01/02/05, ING-base-sourdough, ING-sauce-san-marzano, ING-fior-di-latte, ING-basil, ING-extra-virgin-olive-oil, ING-olio-al-rosmarino |
| 02 | Il Giardino — *A Garden in Every Bite* | Herb garden, olive-green | Dough + sauce + mozzarella as 01 · then an **orbit**: peppers, onion, mushroom, corn, olives each enter on their own arc (different radius and speed) and settle one family at a time | IG-*, ING-mozzarella, ING-peppers, ING-onion, ING-mushroom, ING-sweet-corn, ING-olives (+ rosemary oil pending Q2) |
| 03 | Quattro Formaggi — *Four Shades of Indulgence* | Ivory, antique gold, walnut | Cream base · four cheeses suspended at four heights in an exploded composition, each labelled · they lower together · bake · **honey swirl** (VID-QF-honey as a video texture, or an animated drizzle sprite until supplied), treated as the chapter's signature beat with a gold light bloom | QF-*, ING-sauce-garlic-cream, ING-mozzarella, ING-cheddar, ING-parmesan, ING-burrata, ING-kokum-hot-honey |
| 04 | Zucca e Timo — *Autumn on a Crust* | Golden hour, terracotta, botanicals | Cream base · pumpkin pieces and onion ribbons drift through the scene like leaves and land · parmesan · thyme oil with sprigs | ZT-*, ING-roasted-pumpkin, ING-caramelised-onion, ING-olio-al-timo |
| 05 | Diavola Piccante — *Beautifully Fiery* | Charcoal, dark wood, embers, directional light | Base (pending Q1) · mozzarella · jalapeño rings, roasted pepper strips and pickled chilli enter fast with hard light and short trails; ember particles drift up · slow chilli-oil drizzle (VID-DP-chilli-oil or sprite) | DP-*, ING-jalapeno, ING-fire-roasted-peppers, ING-pickled-chilli, ING-olio-piccante |
| 06 | Funghi al Tartufo — *From the Forest* | Deep olive, forest texture, low light | White base · mushrooms float slowly in a loose cloud around the pizza and settle · parmesan shavings descend · truffle oil draws on with a subtle gold shimmer | FT-*, ING-mixed-mushrooms, ING-olio-al-tartufo |
| 07 | Burrata e Pesto — *The Centre of Attention* | Porcelain, olive linen, bright sun | Pesto spreads · cherry tomatoes and mozzarella assemble · bake · a **whole burrata descends** to the centre and **tears open** (VID-BP-burrata-tear as a video texture on a plane above the pizza; until supplied, the whole/torn sprites cross-fade with a scale beat). The strongest moment of the site: the camera pushes in 20% and everything else dims. | BP-*, ING-sauce-basil-pesto, ING-cherry-tomatoes, ING-mozzarella, ING-burrata-whole |
| 08 | Patate e Rosmarino — *The Roman Comfort* | Cream plaster, rosemary green | Cream base · potato slices float in and lay themselves in an overlapping shingle from the centre outward · mozzarella/parmesan · rosemary oil | PR-*, ING-thin-sliced-potato, ING-olio-al-rosmarino |

- **Inputs:** scroll (pinned, one chapter per 100vh), ← →, swipe, dot rail, deep link `/pizza/[slug]`, Atelier click-through.
- **Mobile:** panel becomes a pull-up sheet; crust/size selectors stay visible; floating sprites reduced to 3; assembly stories shortened to 60%.
- **Reduced motion:** chapters are static posters (hero + panel) with cross-fades; the assembly story is replaced by the baked state; the explode slider still works but snaps between 0 / 0.5 / 1.

## S03 · The exploded view ("Discover the layers", inside every chapter)

| Beat | Detail |
|---|---|
| Enter (1.6 s) | Camera tweens to a three-quarter view (35° elevation, 25° yaw). Name and floating sprites fade to 20%. Panel slides to the right edge and becomes the layer legend. |
| Explode (1.8 s) | Layers rise to their heights, bottom to top: crust 0 · sauce 0.06 m · cheese 0.12 m · each topping family +0.06 m · fresh finish · drizzle last. Each layer keeps a soft shadow on the one below. |
| Labels | Caveat annotation + fine leader line per layer, positioned off the stack on alternating sides. Every ingredient is its own label; vegetables are never grouped. |
| Hover / tap | The layer lifts a further 0.03 m, scales 1.06, turns ±6°; others dim to 45%; the label becomes a parchment card with the ingredient's one-line description. Keyboard: Tab cycles layers, Enter opens the card. |
| Slider | "Assembled — Deconstructed", scrubs the explode timeline 0–1; arrow keys step 5%. |
| Rotate / zoom | Drag rotates by the honest tier (mesh 360°, turntable scrub, or ±15° tilt); pinch/wheel zooms 0.8–1.6×; "Reset view" returns to the three-quarter preset. |
| **Bring it all together** (2.2 s) | Layers descend top-to-bottom with a 90 ms stagger and a tiny spring settle; labels retract along their leaders; the baked hero cross-fades in; camera returns to HERO45. |

## S04 · Two expressions. One dough. (crust section)

- Side-profile stage: MC-03 (Classic) and MC-21 (Thin & Crisp) as cross-section planes side by side, lit from the left so the crumb reads.
- A segmented Selector switches the Theatre's current pizza between crusts; the top-down (`*-02` vs `*-20`) and side profile cross-fade while the crust height tweens (a vertical scale on the side plane), so the thickness difference is demonstrated, not described.
- Copy: "Classic — soft, airy Neapolitan rise" · "Thin & Crisp — lighter ball, rolled and docked" · "Choose your crust. Same price." No times, no temperatures.
- Mobile: stacked profiles, swipe to compare. Reduced motion: both profiles shown at once.

## S05 · Sizes and The perfect half

- **Sizes:** Regular 9" and Large 12" at true relative diameter (3:4). Selecting a size tweens the pizza's scale on the table with the plate (ENV-03) as a constant reference, and a hairline ruler draws the diameter.
- **The perfect half:** available only when Large is selected (Regular shows "Half & half is for the Large"). Two dot rails choose pizza A and pizza B; each half is the left/right half of that pizza's `*-02 top-down.png` on its own plane. The halves slide in from either side and meet with a soft settle; a hairline seam shows briefly then fades. Below, two mini legends list each half's layers from `menu.json`. ♡ adds the pairing to the receipt as "Half & half — A / B".
- No prices anywhere. No ordering.

## S06 · The Ingredient Atelier (cross-collection gallery)

- A slow horizontal drift of exhibits on parchment, each a small cinematic still (ATL-*) on a plinth with the name, a one-line description, and the pizzas it appears in as small top-down thumbnails.
- Clicking a pizza thumbnail travels to that chapter: the exhibit's thumbnail grows into the chapter hero (shared-element transition) while the Theatre camera settles behind it.
- Scroll or drag to move; arrow keys step exhibits. Mobile: vertical list of exhibits. Reduced motion: a static grid.

## S07 · Your receipt

- ♡ anywhere adds a pizza (or a half & half pairing) to the shortlist; the receipt icon in the nav shows the count.
- Opening it slides a parchment strip down from the top edge with a perforated top: "SoBo Patty — Belgaum" · date · each line in Caveat ("Margherita Classica · Classic · Regular"), no prices · "Grazie" at the foot. Lines are added with a quick typewriter beat; removal tears the line out.
- Share: copies a URL that reproduces the list. Persisted in `localStorage`.

## S08 · The final bite

- After the last section, the stage darkens to charcoal; a cinematic close-up of a slice being lifted (VID-MC-slice-lift as a full-bleed video, muted; until supplied, MC-05 macro with a slow push-in).
- Closing type, masked reveal: **Good things take dough.**
- Beneath: wordmark, "Belgaum, Karnataka", contact details (pending Q10), the four nav links.

## Surprise and delight (threaded through)

| Moment | Where | Behaviour |
|---|---|---|
| The pizza cutter | Stage areas on desktop | Custom cursor: a small cutter wheel that rolls with pointer speed; system cursor over every control. |
| The chef's table | Hidden: press `T` on the Theatre, or tap the flour pile in the chapter panel's corner three times | The camera swings to exactly top-down, the backdrop becomes ENV-06 (flour-dusted prep table), the pizza shows as its raw stack with the assembly story scrubbable. `T` again returns. |
| Ingredient gravity | Theatre | Floating sprites drift, respond to scroll velocity and pointer proximity. |
| The menu receipt | Everywhere | See S07. |
| The final bite | S08 | See S08. |

## Accessibility and fallback (every scene)

- Every scene has semantic HTML beneath the canvas: headings, the description paragraph, selectors as real `<fieldset>`/`<input type="radio">`, labelled buttons. The canvas is `aria-hidden`.
- Keyboard: Tab order follows reading order; ← → change chapters when the Theatre has focus; Esc exits the exploded view and the receipt.
- `/menu` is a complete, motion-free HTML version and the target of the "View as a simple menu" link in the footer.
- Alt text per asset comes from `asset-manifest.json` `purpose` + `ingredientsVisible`.
