# ASSET MANIFEST — SoBo Patty, The Art of Pizza

Generated from `asset-manifest.json` (the machine-readable source). `npm run assets:check` validates the `public/assets` folder against it.

**154 assets** · P0 13 · P1 105 · P2 35 · P3 1

## How assets are requested

Assets are requested in batches. Batch 1 (Margherita Classica + shared environment) establishes the visual bar; nothing else is requested until it is approved.

- **Batch 1** — Margherita Classica core + shared environment (P0). Establishes the visual quality bar. Nothing else is requested until this is approved.
- **Batch 2** — Margherita crust profiles, Thin & Crisp variant, low-angle hero, finishing oils, remaining shared environment, final-bite video.
- **Batch 3** — Burrata e Pesto and Quattro Formaggi (the two showpiece chapters) + their videos + remaining ingredient sprites.
- **Batch 4** — Il Giardino, Zucca e Timo, Diavola Piccante, Funghi al Tartufo, Patate e Rosmarino.
- **Batch 5** — Ingredient Atelier exhibits.
- **Batch 6** — Audio (optional).
- **Batch 7** — True-3D models / turntables (optional upgrades).

## The canon (applies to every asset)

- **Pizza style:** Neapolitan-style sourdough. Puffy, irregular cornicione with leopard-spotted blistering (charred freckles, airy pockets), thin supple centre, light flour dusting on the underside. Diameter reads as a 12-inch Large.
- **Lighting:** One soft warm key from upper-left (10 o'clock), window-light quality, ~3500 K. Gentle amber fill from the right (oven glow), ratio about 3:1. Shadows fall to lower-right, soft-edged. No rim light, no speculars blown out, no HDR halo. Same for every asset.
- **Colour:** True-to-life food colour, slightly warm white balance, gentle film grain, no oversaturation, blacks lifted a touch (parchment-and-walnut mood).
- **Transparent delivery:** Generate on a flat pure white (#FFFFFF) background with NO cast shadow, then cut out and deliver as PNG with a real alpha channel. Edge quality matters more than resolution: no white fringe, no halo. Contact shadows are rendered in code.
- **Formats:** PNG only where alpha is required. WebP (quality 85-90) for every opaque image. GLB with Draco or Meshopt compression, textures 2048 max, under 4 MB each. Video H.264 MP4 at 1080p, 24 or 30 fps, plus a WebM copy if available, 6-10 s loops, no audio track unless requested.
- **Naming:** lower-kebab-case only; pizza assets live in public/assets/pizzas/<slug>/, shared ingredient sprites in public/assets/ingredients/. Never rename a file after it is referenced in asset-manifest.json.

### Camera presets

- `TOP` — Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- `HERO45` — 45 deg elevation, 90 mm equivalent, pizza centred, slight front-to-back depth of field (crust edge nearest camera soft).
- `LOW` — 12-15 deg elevation, 35 mm equivalent, camera at table height, pizza filling the lower two thirds of frame, environment visible behind.
- `SIDE` — 0 deg elevation (true side profile) of a cut cross-section slice, 100 mm macro, showing crust height, crumb structure and topping layer.
- `MACRO` — Macro, 100 mm, shallow depth of field, 30-40 deg elevation, one detail fills the frame.

## Honesty rule for 3D

Each pizza has three possible rotation sources, and the UI labels which is live: **(a)** `MDL-*-baked.glb` true 3D, drag rotates a mesh; **(b)** `SEQ-*-turntable` 36 real frames, drag scrubs frames; **(c)** `*-01 hero-45.png` single still, drag only tilts a 2.5D plane (no true rotation). The exploded view is built from the shared `ING-*` top-down sprites placed on separated planes — a 2.5D effect, not ingredient meshes — until `MDL-<ingredient>` meshes are supplied.


## Register

| ID | File | Pizza | Purpose | Camera | Size | Fmt | Alpha | Pri | Batch | Mandatory |
|---|---|---|---|---|---|---|---|---|---|---|
| `ENV-01` | `environments/pizzeria-interior-dusk.webp` | shared | Opening scene backdrop (desktop) | see prompt | 2560×1440 | webp | no | P0 | 1 | yes |
| `ENV-01M` | `environments/pizzeria-interior-dusk-mobile.webp` | shared | Opening scene backdrop (mobile, portrait) | see prompt | 1440×2560 | webp | no | P0 | 2 | yes |
| `ENV-02` | `environments/walnut-table-top.webp` | shared | Table surface under every pizza (top-down) | see prompt | 2048×2048 | webp | no | P0 | 1 | yes |
| `ENV-03` | `environments/ceramic-plate-top.png` | shared | Handmade ceramic plate, top-down, transparent | see prompt | 2048×2048 | png | yes | P1 | 2 | yes |
| `ENV-04` | `environments/linen-napkin.png` | shared | Linen napkin prop, transparent | see prompt | 2048×2048 | png | yes | P2 | 3 | no |
| `ENV-05` | `environments/oven-mouth.webp` | shared | Wood-fired oven close-up for the opening and the Diavola chapter | see prompt | 2560×1440 | webp | no | P1 | 2 | yes |
| `ENV-06` | `environments/flour-prep-table.webp` | shared | Chef's table hidden mode backdrop (top-down) | see prompt | 2560×1440 | webp | no | P2 | 4 | no |
| `TEX-01` | `textures/parchment.webp` | shared | Parchment paper texture for UI panels and the receipt | see prompt | 2048×2048 | webp | no | P0 | 1 | yes |
| `TEX-02` | `textures/italian-plaster.webp` | shared | Wall texture for chapter backgrounds | see prompt | 2048×2048 | webp | no | P1 | 2 | yes |
| `TEX-03` | `textures/flour-dust.png` | shared | Flour particle overlay, transparent | see prompt | 2048×2048 | png | yes | P2 | 4 | no |
| `TEX-04` | `textures/terracotta-tiles.webp` | shared | Floor texture for the pizzeria scene | see prompt | 2048×2048 | webp | no | P2 | 4 | no |
| `TEX-05` | `textures/linen-weave.webp` | shared | Linen fabric texture for backgrounds | see prompt | 2048×2048 | webp | no | P1 | 2 | yes |
| `BRAND-01` | `brand/logo.svg` | shared | Primary SoBo Patty logo (vector). Must come from the client; never generated. | n/a | — | svg | yes | P0 | 1 | yes |
| `BRAND-02` | `brand/wordmark.svg` | shared | Horizontal wordmark for the navigation bar | n/a | — | svg | yes | P1 | 2 | yes |
| `BRAND-03` | `brand/brand-guide.pdf` | shared | Any approved identity materials (colours, type, marks) | n/a | — | pdf | no | P2 | 2 | no |
| `AUD-01` | `audio/ambience-pizzeria.mp3` | shared | Optional ambient loop: gentle oven crackle and quiet restaurant room tone. Muted by default. | n/a | — | mp3 | no | P3 | 6 | no |
| `ING-base-sourdough` | `ingredients/base-sourdough.png` | shared (8 pizzas) | Exploded-view layer: House sourdough (disc) | TOP | 2048×2048 | png | yes | P0 | 1 | yes |
| `ING-base-sourdough-thin` | `ingredients/base-sourdough-thin.png` | shared (8 pizzas) | Exploded-view layer: House sourdough (Thin & Crisp) (disc) | TOP | 2048×2048 | png | yes | P1 | 2 | yes |
| `ING-sauce-san-marzano` | `ingredients/sauce-san-marzano.png` | margherita-classica, il-giardino | Exploded-view layer: San Marzano tomato (disc) | TOP | 2048×2048 | png | yes | P0 | 1 | yes |
| `ATL-sauce-san-marzano` | `ingredients/exhibits/sauce-san-marzano.webp` | margherita-classica, il-giardino | Ingredient Atelier exhibit: San Marzano tomato | MACRO | 2048×1365 | webp | no | P1 | 5 | yes |
| `ING-sauce-garlic-cream` | `ingredients/sauce-garlic-cream.png` | shared (4 pizzas) | Exploded-view layer: Garlic cream (disc) | TOP | 2048×2048 | png | yes | P1 | 3 | yes |
| `ING-sauce-basil-pesto` | `ingredients/sauce-basil-pesto.png` | burrata-e-pesto | Exploded-view layer: Basil pesto (disc) | TOP | 2048×2048 | png | yes | P1 | 3 | yes |
| `ATL-sauce-basil-pesto` | `ingredients/exhibits/sauce-basil-pesto.webp` | burrata-e-pesto | Ingredient Atelier exhibit: Basil pesto | MACRO | 2048×1365 | webp | no | P1 | 5 | yes |
| `ING-fior-di-latte` | `ingredients/fior-di-latte.png` | margherita-classica | Exploded-view layer: Fior di latte (set) | TOP | 2048×2048 | png | yes | P0 | 1 | yes |
| `ATL-fior-di-latte` | `ingredients/exhibits/fior-di-latte.webp` | margherita-classica | Ingredient Atelier exhibit: Fior di latte | MACRO | 2048×1365 | webp | no | P1 | 5 | yes |
| `ING-mozzarella` | `ingredients/mozzarella.png` | shared (7 pizzas) | Exploded-view layer: Mozzarella (set) | TOP | 2048×2048 | png | yes | P1 | 3 | yes |
| `ING-cheddar` | `ingredients/cheddar.png` | quattro-formaggi | Exploded-view layer: Cheddar (set) | TOP | 2048×2048 | png | yes | P1 | 3 | yes |
| `ING-parmesan` | `ingredients/parmesan.png` | shared (4 pizzas) | Exploded-view layer: Parmesan (set) | TOP | 2048×2048 | png | yes | P1 | 3 | yes |
| `ATL-parmesan` | `ingredients/exhibits/parmesan.webp` | shared (4 pizzas) | Ingredient Atelier exhibit: Parmesan | MACRO | 2048×1365 | webp | no | P1 | 5 | yes |
| `ING-burrata` | `ingredients/burrata.png` | quattro-formaggi, burrata-e-pesto | Exploded-view layer: Burrata (set) | TOP | 2048×2048 | png | yes | P1 | 3 | yes |
| `ING-burrata-whole` | `ingredients/burrata-whole.png` | burrata-e-pesto | Exploded-view layer: Whole burrata (whole) | HERO45 | 2048×2048 | png | yes | P1 | 3 | yes |
| `ATL-burrata-whole` | `ingredients/exhibits/burrata-whole.webp` | burrata-e-pesto | Ingredient Atelier exhibit: Whole burrata | MACRO | 2048×1365 | webp | no | P1 | 5 | yes |
| `ING-basil` | `ingredients/basil.png` | margherita-classica | Exploded-view layer: Hand-torn basil (set) | TOP | 2048×2048 | png | yes | P0 | 1 | yes |
| `ING-cherry-tomatoes` | `ingredients/cherry-tomatoes.png` | burrata-e-pesto | Exploded-view layer: Cherry tomatoes (set) | TOP | 2048×2048 | png | yes | P1 | 3 | yes |
| `ING-peppers` | `ingredients/peppers.png` | il-giardino | Exploded-view layer: Peppers (set) | TOP | 2048×2048 | png | yes | P1 | 3 | yes |
| `ING-onion` | `ingredients/onion.png` | il-giardino | Exploded-view layer: Onion (set) | TOP | 2048×2048 | png | yes | P1 | 3 | yes |
| `ING-mushroom` | `ingredients/mushroom.png` | il-giardino | Exploded-view layer: Mushroom (set) | TOP | 2048×2048 | png | yes | P1 | 3 | yes |
| `ING-mixed-mushrooms` | `ingredients/mixed-mushrooms.png` | funghi-al-tartufo | Exploded-view layer: Mixed mushrooms (set) | TOP | 2048×2048 | png | yes | P1 | 3 | yes |
| `ING-sweet-corn` | `ingredients/sweet-corn.png` | il-giardino | Exploded-view layer: Sweet corn (set) | TOP | 2048×2048 | png | yes | P1 | 3 | yes |
| `ING-olives` | `ingredients/olives.png` | il-giardino | Exploded-view layer: Olives (set) | TOP | 2048×2048 | png | yes | P1 | 3 | yes |
| `ING-roasted-pumpkin` | `ingredients/roasted-pumpkin.png` | zucca-e-timo | Exploded-view layer: Roasted pumpkin (set) | TOP | 2048×2048 | png | yes | P1 | 3 | yes |
| `ING-caramelised-onion` | `ingredients/caramelised-onion.png` | zucca-e-timo | Exploded-view layer: Caramelised onion (set) | TOP | 2048×2048 | png | yes | P1 | 3 | yes |
| `ING-jalapeno` | `ingredients/jalapeno.png` | diavola-piccante | Exploded-view layer: Jalapeño (set) | TOP | 2048×2048 | png | yes | P1 | 3 | yes |
| `ING-fire-roasted-peppers` | `ingredients/fire-roasted-peppers.png` | diavola-piccante | Exploded-view layer: Fire-roasted peppers (set) | TOP | 2048×2048 | png | yes | P1 | 3 | yes |
| `ING-pickled-chilli` | `ingredients/pickled-chilli.png` | diavola-piccante | Exploded-view layer: Pickled chilli (set) | TOP | 2048×2048 | png | yes | P1 | 3 | yes |
| `ING-thin-sliced-potato` | `ingredients/thin-sliced-potato.png` | patate-e-rosmarino | Exploded-view layer: Thin-sliced potato (set) | TOP | 2048×2048 | png | yes | P1 | 3 | yes |
| `ING-extra-virgin-olive-oil` | `ingredients/extra-virgin-olive-oil.png` | margherita-classica | Exploded-view layer: Extra virgin olive oil (drizzle) | TOP | 2048×2048 | png | yes | P1 | 2 | yes |
| `ING-olio-al-rosmarino` | `ingredients/olio-al-rosmarino.png` | margherita-classica, patate-e-rosmarino | Exploded-view layer: Rosemary oil (drizzle) | TOP | 2048×2048 | png | yes | P1 | 2 | yes |
| `ATL-olio-al-rosmarino` | `ingredients/exhibits/olio-al-rosmarino.webp` | margherita-classica, patate-e-rosmarino | Ingredient Atelier exhibit: Rosemary oil | MACRO | 2048×1365 | webp | no | P1 | 5 | yes |
| `ING-olio-al-timo` | `ingredients/olio-al-timo.png` | zucca-e-timo | Exploded-view layer: Thyme oil (drizzle) | TOP | 2048×2048 | png | yes | P1 | 3 | yes |
| `ATL-olio-al-timo` | `ingredients/exhibits/olio-al-timo.webp` | zucca-e-timo | Ingredient Atelier exhibit: Thyme oil | MACRO | 2048×1365 | webp | no | P1 | 5 | yes |
| `ING-olio-piccante` | `ingredients/olio-piccante.png` | diavola-piccante | Exploded-view layer: House chilli oil (drizzle) | TOP | 2048×2048 | png | yes | P1 | 3 | yes |
| `ATL-olio-piccante` | `ingredients/exhibits/olio-piccante.webp` | diavola-piccante | Ingredient Atelier exhibit: House chilli oil | MACRO | 2048×1365 | webp | no | P1 | 5 | yes |
| `ING-olio-al-tartufo` | `ingredients/olio-al-tartufo.png` | funghi-al-tartufo | Exploded-view layer: Truffle oil (drizzle) | TOP | 2048×2048 | png | yes | P1 | 3 | yes |
| `ATL-olio-al-tartufo` | `ingredients/exhibits/olio-al-tartufo.webp` | funghi-al-tartufo | Ingredient Atelier exhibit: Truffle oil | MACRO | 2048×1365 | webp | no | P1 | 5 | yes |
| `ING-kokum-hot-honey` | `ingredients/kokum-hot-honey.png` | quattro-formaggi | Exploded-view layer: Kokum Hot Honey (drizzle) | TOP | 2048×2048 | png | yes | P1 | 3 | yes |
| `ATL-kokum-hot-honey` | `ingredients/exhibits/kokum-hot-honey.webp` | quattro-formaggi | Ingredient Atelier exhibit: Kokum Hot Honey | MACRO | 2048×1365 | webp | no | P1 | 5 | yes |
| `MDL-fior-di-latte` | `models/ingredients/fior-di-latte.glb` | shared | Optional true-3D ingredient mesh: fior-di-latte. Replaces the sprite in the exploded view when supplied. | n/a | — | glb | no | P2 | 7 | no |
| `MDL-mozzarella` | `models/ingredients/mozzarella.glb` | shared | Optional true-3D ingredient mesh: mozzarella. Replaces the sprite in the exploded view when supplied. | n/a | — | glb | no | P2 | 7 | no |
| `MDL-cheddar` | `models/ingredients/cheddar.glb` | shared | Optional true-3D ingredient mesh: cheddar. Replaces the sprite in the exploded view when supplied. | n/a | — | glb | no | P2 | 7 | no |
| `MDL-parmesan` | `models/ingredients/parmesan.glb` | shared | Optional true-3D ingredient mesh: parmesan. Replaces the sprite in the exploded view when supplied. | n/a | — | glb | no | P2 | 7 | no |
| `MDL-burrata` | `models/ingredients/burrata.glb` | shared | Optional true-3D ingredient mesh: burrata. Replaces the sprite in the exploded view when supplied. | n/a | — | glb | no | P2 | 7 | no |
| `MDL-burrata-whole` | `models/ingredients/burrata-whole.glb` | shared | Optional true-3D ingredient mesh: burrata-whole. Replaces the sprite in the exploded view when supplied. | n/a | — | glb | no | P2 | 7 | no |
| `MDL-basil` | `models/ingredients/basil.glb` | shared | Optional true-3D ingredient mesh: basil. Replaces the sprite in the exploded view when supplied. | n/a | — | glb | no | P2 | 7 | no |
| `MDL-cherry-tomatoes` | `models/ingredients/cherry-tomatoes.glb` | shared | Optional true-3D ingredient mesh: cherry-tomatoes. Replaces the sprite in the exploded view when supplied. | n/a | — | glb | no | P2 | 7 | no |
| `MDL-peppers` | `models/ingredients/peppers.glb` | shared | Optional true-3D ingredient mesh: peppers. Replaces the sprite in the exploded view when supplied. | n/a | — | glb | no | P2 | 7 | no |
| `MDL-onion` | `models/ingredients/onion.glb` | shared | Optional true-3D ingredient mesh: onion. Replaces the sprite in the exploded view when supplied. | n/a | — | glb | no | P2 | 7 | no |
| `MDL-mushroom` | `models/ingredients/mushroom.glb` | shared | Optional true-3D ingredient mesh: mushroom. Replaces the sprite in the exploded view when supplied. | n/a | — | glb | no | P2 | 7 | no |
| `MDL-mixed-mushrooms` | `models/ingredients/mixed-mushrooms.glb` | shared | Optional true-3D ingredient mesh: mixed-mushrooms. Replaces the sprite in the exploded view when supplied. | n/a | — | glb | no | P2 | 7 | no |
| `MDL-sweet-corn` | `models/ingredients/sweet-corn.glb` | shared | Optional true-3D ingredient mesh: sweet-corn. Replaces the sprite in the exploded view when supplied. | n/a | — | glb | no | P2 | 7 | no |
| `MDL-olives` | `models/ingredients/olives.glb` | shared | Optional true-3D ingredient mesh: olives. Replaces the sprite in the exploded view when supplied. | n/a | — | glb | no | P2 | 7 | no |
| `MDL-roasted-pumpkin` | `models/ingredients/roasted-pumpkin.glb` | shared | Optional true-3D ingredient mesh: roasted-pumpkin. Replaces the sprite in the exploded view when supplied. | n/a | — | glb | no | P2 | 7 | no |
| `MDL-caramelised-onion` | `models/ingredients/caramelised-onion.glb` | shared | Optional true-3D ingredient mesh: caramelised-onion. Replaces the sprite in the exploded view when supplied. | n/a | — | glb | no | P2 | 7 | no |
| `MDL-jalapeno` | `models/ingredients/jalapeno.glb` | shared | Optional true-3D ingredient mesh: jalapeno. Replaces the sprite in the exploded view when supplied. | n/a | — | glb | no | P2 | 7 | no |
| `MDL-fire-roasted-peppers` | `models/ingredients/fire-roasted-peppers.glb` | shared | Optional true-3D ingredient mesh: fire-roasted-peppers. Replaces the sprite in the exploded view when supplied. | n/a | — | glb | no | P2 | 7 | no |
| `MDL-pickled-chilli` | `models/ingredients/pickled-chilli.glb` | shared | Optional true-3D ingredient mesh: pickled-chilli. Replaces the sprite in the exploded view when supplied. | n/a | — | glb | no | P2 | 7 | no |
| `MDL-thin-sliced-potato` | `models/ingredients/thin-sliced-potato.glb` | shared | Optional true-3D ingredient mesh: thin-sliced-potato. Replaces the sprite in the exploded view when supplied. | n/a | — | glb | no | P2 | 7 | no |
| `MC-01` | `pizzas/margherita-classica/hero-45.png` | margherita-classica | Finished pizza at 45 degrees, transparent (chapter hero) | HERO45 | 2048×2048 | png | yes | P0 | 1 | yes |
| `MC-02` | `pizzas/margherita-classica/top-down.png` | margherita-classica | Perfect top-down, transparent (baked state of the exploded view; Half & Half halves are cut from this) | TOP | 2048×2048 | png | yes | P0 | 1 | yes |
| `MC-03` | `pizzas/margherita-classica/side-classic.png` | margherita-classica | Side-profile cross-section, Classic crust, transparent | SIDE | 2048×1024 | png | yes | P0 | 2 | yes |
| `MC-04` | `pizzas/margherita-classica/low-angle.webp` | margherita-classica | Low-angle cinematic hero in its environment (chapter atmosphere) | LOW | 2560×1440 | webp | no | P1 | 2 | yes |
| `MC-05` | `pizzas/margherita-classica/macro.webp` | margherita-classica | Macro crust and topping detail | MACRO | 2048×1365 | webp | no | P0 | 1 | yes |
| `MC-20` | `pizzas/margherita-classica/top-down-thin.png` | margherita-classica | Top-down, Thin & Crisp crust, transparent | TOP | 2048×2048 | png | yes | P1 | 2 | yes |
| `MC-21` | `pizzas/margherita-classica/side-thin.png` | margherita-classica | Side-profile cross-section, Thin & Crisp crust, transparent | SIDE | 2048×1024 | png | yes | P1 | 2 | yes |
| `MDL-MC-baked` | `models/pizzas/margherita-classica-baked.glb` | margherita-classica | True-3D baked pizza for 360-degree drag rotation (photogrammetry or modelled). Until supplied, the prototype GLB is used and labelled as such. | n/a | — | glb | no | P1 | 4 | no |
| `SEQ-MC-turntable` | `pizzas/margherita-classica/turntable/frame-000.webp` | margherita-classica | Fallback for MDL: 36-frame turntable sequence (frame-000 to frame-035, 10-degree steps) for drag-to-rotate without a mesh. | HERO45 | 1536×1536 | webp | yes | P2 | 4 | no |
| `VID-MC-slice-lift` | `videos/final-bite-slice-lift.mp4` | margherita-classica | The final bite: a slice lifted from the pizza with a cheese pull (closing sequence) | see prompt | 1920×1080 | mp4 | no | P1 | 2 | no |
| `VID-MC-assembly` | `videos/margherita-assembly.mp4` | margherita-classica | Optional reference for the assembly animation: sauce spread, cheese, basil, oil, in one locked-off top-down take | see prompt | 1920×1080 | mp4 | no | P2 | 2 | no |
| `IG-01` | `pizzas/il-giardino/hero-45.png` | il-giardino | Finished pizza at 45 degrees, transparent (chapter hero) (ingredient questions pending: Rosemary oil) | HERO45 | 2048×2048 | png | yes | P1 | 4 | yes |
| `IG-02` | `pizzas/il-giardino/top-down.png` | il-giardino | Perfect top-down, transparent (baked state of the exploded view; Half & Half halves are cut from this) (ingredient questions pending: Rosemary oil) | TOP | 2048×2048 | png | yes | P1 | 4 | yes |
| `IG-03` | `pizzas/il-giardino/side-classic.png` | il-giardino | Side-profile cross-section, Classic crust, transparent (ingredient questions pending: Rosemary oil) | SIDE | 2048×1024 | png | yes | P1 | 4 | yes |
| `IG-04` | `pizzas/il-giardino/low-angle.webp` | il-giardino | Low-angle cinematic hero in its environment (chapter atmosphere) (ingredient questions pending: Rosemary oil) | LOW | 2560×1440 | webp | no | P1 | 4 | yes |
| `IG-05` | `pizzas/il-giardino/macro.webp` | il-giardino | Macro crust and topping detail (ingredient questions pending: Rosemary oil) | MACRO | 2048×1365 | webp | no | P1 | 4 | yes |
| `IG-20` | `pizzas/il-giardino/top-down-thin.png` | il-giardino | Top-down, Thin & Crisp crust, transparent (ingredient questions pending: Rosemary oil) | TOP | 2048×2048 | png | yes | P1 | 4 | yes |
| `IG-21` | `pizzas/il-giardino/side-thin.png` | il-giardino | Side-profile cross-section, Thin & Crisp crust, transparent (ingredient questions pending: Rosemary oil) | SIDE | 2048×1024 | png | yes | P1 | 4 | yes |
| `MDL-IG-baked` | `models/pizzas/il-giardino-baked.glb` | il-giardino | True-3D baked pizza for 360-degree drag rotation (photogrammetry or modelled). Until supplied, the prototype GLB is used and labelled as such. | n/a | — | glb | no | P1 | 7 | no |
| `SEQ-IG-turntable` | `pizzas/il-giardino/turntable/frame-000.webp` | il-giardino | Fallback for MDL: 36-frame turntable sequence (frame-000 to frame-035, 10-degree steps) for drag-to-rotate without a mesh. | HERO45 | 1536×1536 | webp | yes | P2 | 7 | no |
| `QF-01` | `pizzas/quattro-formaggi/hero-45.png` | quattro-formaggi | Finished pizza at 45 degrees, transparent (chapter hero) | HERO45 | 2048×2048 | png | yes | P1 | 3 | yes |
| `QF-02` | `pizzas/quattro-formaggi/top-down.png` | quattro-formaggi | Perfect top-down, transparent (baked state of the exploded view; Half & Half halves are cut from this) | TOP | 2048×2048 | png | yes | P1 | 3 | yes |
| `QF-03` | `pizzas/quattro-formaggi/side-classic.png` | quattro-formaggi | Side-profile cross-section, Classic crust, transparent | SIDE | 2048×1024 | png | yes | P1 | 3 | yes |
| `QF-04` | `pizzas/quattro-formaggi/low-angle.webp` | quattro-formaggi | Low-angle cinematic hero in its environment (chapter atmosphere) | LOW | 2560×1440 | webp | no | P1 | 3 | yes |
| `QF-05` | `pizzas/quattro-formaggi/macro.webp` | quattro-formaggi | Macro crust and topping detail | MACRO | 2048×1365 | webp | no | P1 | 3 | yes |
| `QF-20` | `pizzas/quattro-formaggi/top-down-thin.png` | quattro-formaggi | Top-down, Thin & Crisp crust, transparent | TOP | 2048×2048 | png | yes | P1 | 3 | yes |
| `QF-21` | `pizzas/quattro-formaggi/side-thin.png` | quattro-formaggi | Side-profile cross-section, Thin & Crisp crust, transparent | SIDE | 2048×1024 | png | yes | P1 | 3 | yes |
| `MDL-QF-baked` | `models/pizzas/quattro-formaggi-baked.glb` | quattro-formaggi | True-3D baked pizza for 360-degree drag rotation (photogrammetry or modelled). Until supplied, the prototype GLB is used and labelled as such. | n/a | — | glb | no | P1 | 6 | no |
| `SEQ-QF-turntable` | `pizzas/quattro-formaggi/turntable/frame-000.webp` | quattro-formaggi | Fallback for MDL: 36-frame turntable sequence (frame-000 to frame-035, 10-degree steps) for drag-to-rotate without a mesh. | HERO45 | 1536×1536 | webp | yes | P2 | 6 | no |
| `VID-QF-honey` | `videos/quattro-formaggi-honey-drizzle.mp4` | quattro-formaggi | Kokum Hot Honey swirl over the baked pizza | see prompt | 1920×1080 | mp4 | no | P1 | 3 | no |
| `ZT-01` | `pizzas/zucca-e-timo/hero-45.png` | zucca-e-timo | Finished pizza at 45 degrees, transparent (chapter hero) | HERO45 | 2048×2048 | png | yes | P1 | 4 | yes |
| `ZT-02` | `pizzas/zucca-e-timo/top-down.png` | zucca-e-timo | Perfect top-down, transparent (baked state of the exploded view; Half & Half halves are cut from this) | TOP | 2048×2048 | png | yes | P1 | 4 | yes |
| `ZT-03` | `pizzas/zucca-e-timo/side-classic.png` | zucca-e-timo | Side-profile cross-section, Classic crust, transparent | SIDE | 2048×1024 | png | yes | P1 | 4 | yes |
| `ZT-04` | `pizzas/zucca-e-timo/low-angle.webp` | zucca-e-timo | Low-angle cinematic hero in its environment (chapter atmosphere) | LOW | 2560×1440 | webp | no | P1 | 4 | yes |
| `ZT-05` | `pizzas/zucca-e-timo/macro.webp` | zucca-e-timo | Macro crust and topping detail | MACRO | 2048×1365 | webp | no | P1 | 4 | yes |
| `ZT-20` | `pizzas/zucca-e-timo/top-down-thin.png` | zucca-e-timo | Top-down, Thin & Crisp crust, transparent | TOP | 2048×2048 | png | yes | P1 | 4 | yes |
| `ZT-21` | `pizzas/zucca-e-timo/side-thin.png` | zucca-e-timo | Side-profile cross-section, Thin & Crisp crust, transparent | SIDE | 2048×1024 | png | yes | P1 | 4 | yes |
| `MDL-ZT-baked` | `models/pizzas/zucca-e-timo-baked.glb` | zucca-e-timo | True-3D baked pizza for 360-degree drag rotation (photogrammetry or modelled). Until supplied, the prototype GLB is used and labelled as such. | n/a | — | glb | no | P1 | 7 | no |
| `SEQ-ZT-turntable` | `pizzas/zucca-e-timo/turntable/frame-000.webp` | zucca-e-timo | Fallback for MDL: 36-frame turntable sequence (frame-000 to frame-035, 10-degree steps) for drag-to-rotate without a mesh. | HERO45 | 1536×1536 | webp | yes | P2 | 7 | no |
| `DP-01` | `pizzas/diavola-piccante/hero-45.png` | diavola-piccante | Finished pizza at 45 degrees, transparent (chapter hero) (ingredient questions pending: San Marzano tomato) | HERO45 | 2048×2048 | png | yes | P1 | 4 | yes |
| `DP-02` | `pizzas/diavola-piccante/top-down.png` | diavola-piccante | Perfect top-down, transparent (baked state of the exploded view; Half & Half halves are cut from this) (ingredient questions pending: San Marzano tomato) | TOP | 2048×2048 | png | yes | P1 | 4 | yes |
| `DP-03` | `pizzas/diavola-piccante/side-classic.png` | diavola-piccante | Side-profile cross-section, Classic crust, transparent (ingredient questions pending: San Marzano tomato) | SIDE | 2048×1024 | png | yes | P1 | 4 | yes |
| `DP-04` | `pizzas/diavola-piccante/low-angle.webp` | diavola-piccante | Low-angle cinematic hero in its environment (chapter atmosphere) (ingredient questions pending: San Marzano tomato) | LOW | 2560×1440 | webp | no | P1 | 4 | yes |
| `DP-05` | `pizzas/diavola-piccante/macro.webp` | diavola-piccante | Macro crust and topping detail (ingredient questions pending: San Marzano tomato) | MACRO | 2048×1365 | webp | no | P1 | 4 | yes |
| `DP-20` | `pizzas/diavola-piccante/top-down-thin.png` | diavola-piccante | Top-down, Thin & Crisp crust, transparent (ingredient questions pending: San Marzano tomato) | TOP | 2048×2048 | png | yes | P1 | 4 | yes |
| `DP-21` | `pizzas/diavola-piccante/side-thin.png` | diavola-piccante | Side-profile cross-section, Thin & Crisp crust, transparent (ingredient questions pending: San Marzano tomato) | SIDE | 2048×1024 | png | yes | P1 | 4 | yes |
| `MDL-DP-baked` | `models/pizzas/diavola-piccante-baked.glb` | diavola-piccante | True-3D baked pizza for 360-degree drag rotation (photogrammetry or modelled). Until supplied, the prototype GLB is used and labelled as such. | n/a | — | glb | no | P1 | 7 | no |
| `SEQ-DP-turntable` | `pizzas/diavola-piccante/turntable/frame-000.webp` | diavola-piccante | Fallback for MDL: 36-frame turntable sequence (frame-000 to frame-035, 10-degree steps) for drag-to-rotate without a mesh. | HERO45 | 1536×1536 | webp | yes | P2 | 7 | no |
| `VID-DP-chilli-oil` | `videos/diavola-chilli-oil-drizzle.mp4` | diavola-piccante | Slow-motion house chilli oil drizzle | see prompt | 1920×1080 | mp4 | no | P2 | 4 | no |
| `FT-01` | `pizzas/funghi-al-tartufo/hero-45.png` | funghi-al-tartufo | Finished pizza at 45 degrees, transparent (chapter hero) (ingredient questions pending: Garlic cream, Rosemary oil) | HERO45 | 2048×2048 | png | yes | P1 | 4 | yes |
| `FT-02` | `pizzas/funghi-al-tartufo/top-down.png` | funghi-al-tartufo | Perfect top-down, transparent (baked state of the exploded view; Half & Half halves are cut from this) (ingredient questions pending: Garlic cream, Rosemary oil) | TOP | 2048×2048 | png | yes | P1 | 4 | yes |
| `FT-03` | `pizzas/funghi-al-tartufo/side-classic.png` | funghi-al-tartufo | Side-profile cross-section, Classic crust, transparent (ingredient questions pending: Garlic cream, Rosemary oil) | SIDE | 2048×1024 | png | yes | P1 | 4 | yes |
| `FT-04` | `pizzas/funghi-al-tartufo/low-angle.webp` | funghi-al-tartufo | Low-angle cinematic hero in its environment (chapter atmosphere) (ingredient questions pending: Garlic cream, Rosemary oil) | LOW | 2560×1440 | webp | no | P1 | 4 | yes |
| `FT-05` | `pizzas/funghi-al-tartufo/macro.webp` | funghi-al-tartufo | Macro crust and topping detail (ingredient questions pending: Garlic cream, Rosemary oil) | MACRO | 2048×1365 | webp | no | P1 | 4 | yes |
| `FT-20` | `pizzas/funghi-al-tartufo/top-down-thin.png` | funghi-al-tartufo | Top-down, Thin & Crisp crust, transparent (ingredient questions pending: Garlic cream, Rosemary oil) | TOP | 2048×2048 | png | yes | P1 | 4 | yes |
| `FT-21` | `pizzas/funghi-al-tartufo/side-thin.png` | funghi-al-tartufo | Side-profile cross-section, Thin & Crisp crust, transparent (ingredient questions pending: Garlic cream, Rosemary oil) | SIDE | 2048×1024 | png | yes | P1 | 4 | yes |
| `MDL-FT-baked` | `models/pizzas/funghi-al-tartufo-baked.glb` | funghi-al-tartufo | True-3D baked pizza for 360-degree drag rotation (photogrammetry or modelled). Until supplied, the prototype GLB is used and labelled as such. | n/a | — | glb | no | P1 | 7 | no |
| `SEQ-FT-turntable` | `pizzas/funghi-al-tartufo/turntable/frame-000.webp` | funghi-al-tartufo | Fallback for MDL: 36-frame turntable sequence (frame-000 to frame-035, 10-degree steps) for drag-to-rotate without a mesh. | HERO45 | 1536×1536 | webp | yes | P2 | 7 | no |
| `BP-01` | `pizzas/burrata-e-pesto/hero-45.png` | burrata-e-pesto | Finished pizza at 45 degrees, transparent (chapter hero) | HERO45 | 2048×2048 | png | yes | P1 | 3 | yes |
| `BP-02` | `pizzas/burrata-e-pesto/top-down.png` | burrata-e-pesto | Perfect top-down, transparent (baked state of the exploded view; Half & Half halves are cut from this) | TOP | 2048×2048 | png | yes | P1 | 3 | yes |
| `BP-03` | `pizzas/burrata-e-pesto/side-classic.png` | burrata-e-pesto | Side-profile cross-section, Classic crust, transparent | SIDE | 2048×1024 | png | yes | P1 | 3 | yes |
| `BP-04` | `pizzas/burrata-e-pesto/low-angle.webp` | burrata-e-pesto | Low-angle cinematic hero in its environment (chapter atmosphere) | LOW | 2560×1440 | webp | no | P1 | 3 | yes |
| `BP-05` | `pizzas/burrata-e-pesto/macro.webp` | burrata-e-pesto | Macro crust and topping detail | MACRO | 2048×1365 | webp | no | P1 | 3 | yes |
| `BP-20` | `pizzas/burrata-e-pesto/top-down-thin.png` | burrata-e-pesto | Top-down, Thin & Crisp crust, transparent | TOP | 2048×2048 | png | yes | P1 | 3 | yes |
| `BP-21` | `pizzas/burrata-e-pesto/side-thin.png` | burrata-e-pesto | Side-profile cross-section, Thin & Crisp crust, transparent | SIDE | 2048×1024 | png | yes | P1 | 3 | yes |
| `MDL-BP-baked` | `models/pizzas/burrata-e-pesto-baked.glb` | burrata-e-pesto | True-3D baked pizza for 360-degree drag rotation (photogrammetry or modelled). Until supplied, the prototype GLB is used and labelled as such. | n/a | — | glb | no | P1 | 6 | no |
| `SEQ-BP-turntable` | `pizzas/burrata-e-pesto/turntable/frame-000.webp` | burrata-e-pesto | Fallback for MDL: 36-frame turntable sequence (frame-000 to frame-035, 10-degree steps) for drag-to-rotate without a mesh. | HERO45 | 1536×1536 | webp | yes | P2 | 6 | no |
| `VID-BP-burrata-tear` | `videos/burrata-e-pesto-burrata-tear.mp4` | burrata-e-pesto | The burrata reveal: whole burrata lowered onto the baked pizza, then torn open (signature cinematic moment) | see prompt | 1920×1080 | mp4 | no | P1 | 3 | no |
| `PR-01` | `pizzas/patate-e-rosmarino/hero-45.png` | patate-e-rosmarino | Finished pizza at 45 degrees, transparent (chapter hero) | HERO45 | 2048×2048 | png | yes | P1 | 4 | yes |
| `PR-02` | `pizzas/patate-e-rosmarino/top-down.png` | patate-e-rosmarino | Perfect top-down, transparent (baked state of the exploded view; Half & Half halves are cut from this) | TOP | 2048×2048 | png | yes | P1 | 4 | yes |
| `PR-03` | `pizzas/patate-e-rosmarino/side-classic.png` | patate-e-rosmarino | Side-profile cross-section, Classic crust, transparent | SIDE | 2048×1024 | png | yes | P1 | 4 | yes |
| `PR-04` | `pizzas/patate-e-rosmarino/low-angle.webp` | patate-e-rosmarino | Low-angle cinematic hero in its environment (chapter atmosphere) | LOW | 2560×1440 | webp | no | P1 | 4 | yes |
| `PR-05` | `pizzas/patate-e-rosmarino/macro.webp` | patate-e-rosmarino | Macro crust and topping detail | MACRO | 2048×1365 | webp | no | P1 | 4 | yes |
| `PR-20` | `pizzas/patate-e-rosmarino/top-down-thin.png` | patate-e-rosmarino | Top-down, Thin & Crisp crust, transparent | TOP | 2048×2048 | png | yes | P1 | 4 | yes |
| `PR-21` | `pizzas/patate-e-rosmarino/side-thin.png` | patate-e-rosmarino | Side-profile cross-section, Thin & Crisp crust, transparent | SIDE | 2048×1024 | png | yes | P1 | 4 | yes |
| `MDL-PR-baked` | `models/pizzas/patate-e-rosmarino-baked.glb` | patate-e-rosmarino | True-3D baked pizza for 360-degree drag rotation (photogrammetry or modelled). Until supplied, the prototype GLB is used and labelled as such. | n/a | — | glb | no | P1 | 7 | no |
| `SEQ-PR-turntable` | `pizzas/patate-e-rosmarino/turntable/frame-000.webp` | patate-e-rosmarino | Fallback for MDL: 36-frame turntable sequence (frame-000 to frame-035, 10-degree steps) for drag-to-rotate without a mesh. | HERO45 | 1536×1536 | webp | yes | P2 | 7 | no |

## Full specification per asset

Prompts are in `docs/IMAGE_GENERATION_PROMPTS.md` and `docs/VIDEO_GENERATION_PROMPTS.md`; every field below is also in the JSON.

### `ENV-01` — Opening scene backdrop (desktop)

- **File:** `public/assets/environments/pizzeria-interior-dusk.webp`
- **Pizza:** shared
- **Ingredients visible:** —
- **Camera:** see prompt
- **Composition:** see prompt
- **Background / alpha:** in-scene / no
- **Dimensions:** 2560×1440 (16:9) · **Format:** webp · **Priority:** P0 · **Batch:** 1 · **Mandatory:** yes
- **Consistency:** Shared lighting canon; ENV-02 is the surface every pizza sits on; its grain scale must match the pizza diameter (Large 12 in reads as ~38% of the table width)

### `ENV-01M` — Opening scene backdrop (mobile, portrait)

- **File:** `public/assets/environments/pizzeria-interior-dusk-mobile.webp`
- **Pizza:** shared
- **Ingredients visible:** —
- **Camera:** see prompt
- **Composition:** see prompt
- **Background / alpha:** in-scene / no
- **Dimensions:** 1440×2560 (9:16) · **Format:** webp · **Priority:** P0 · **Batch:** 2 · **Mandatory:** yes
- **Consistency:** Shared lighting canon; ENV-02 is the surface every pizza sits on; its grain scale must match the pizza diameter (Large 12 in reads as ~38% of the table width)

### `ENV-02` — Table surface under every pizza (top-down)

- **File:** `public/assets/environments/walnut-table-top.webp`
- **Pizza:** shared
- **Ingredients visible:** —
- **Camera:** see prompt
- **Composition:** see prompt
- **Background / alpha:** in-scene / no
- **Dimensions:** 2048×2048 (1:1) · **Format:** webp · **Priority:** P0 · **Batch:** 1 · **Mandatory:** yes
- **Consistency:** Shared lighting canon; ENV-02 is the surface every pizza sits on; its grain scale must match the pizza diameter (Large 12 in reads as ~38% of the table width)

### `ENV-03` — Handmade ceramic plate, top-down, transparent

- **File:** `public/assets/environments/ceramic-plate-top.png`
- **Pizza:** shared
- **Ingredients visible:** —
- **Camera:** see prompt
- **Composition:** see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 2 · **Mandatory:** yes
- **Consistency:** Shared lighting canon; ENV-02 is the surface every pizza sits on; its grain scale must match the pizza diameter (Large 12 in reads as ~38% of the table width)

### `ENV-04` — Linen napkin prop, transparent

- **File:** `public/assets/environments/linen-napkin.png`
- **Pizza:** shared
- **Ingredients visible:** —
- **Camera:** see prompt
- **Composition:** see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P2 · **Batch:** 3 · **Mandatory:** no
- **Consistency:** Shared lighting canon; ENV-02 is the surface every pizza sits on; its grain scale must match the pizza diameter (Large 12 in reads as ~38% of the table width)

### `ENV-05` — Wood-fired oven close-up for the opening and the Diavola chapter

- **File:** `public/assets/environments/oven-mouth.webp`
- **Pizza:** shared
- **Ingredients visible:** —
- **Camera:** see prompt
- **Composition:** see prompt
- **Background / alpha:** in-scene / no
- **Dimensions:** 2560×1440 (16:9) · **Format:** webp · **Priority:** P1 · **Batch:** 2 · **Mandatory:** yes
- **Consistency:** Shared lighting canon; ENV-02 is the surface every pizza sits on; its grain scale must match the pizza diameter (Large 12 in reads as ~38% of the table width)

### `ENV-06` — Chef's table hidden mode backdrop (top-down)

- **File:** `public/assets/environments/flour-prep-table.webp`
- **Pizza:** shared
- **Ingredients visible:** —
- **Camera:** see prompt
- **Composition:** see prompt
- **Background / alpha:** in-scene / no
- **Dimensions:** 2560×1440 (16:9) · **Format:** webp · **Priority:** P2 · **Batch:** 4 · **Mandatory:** no
- **Consistency:** Shared lighting canon; ENV-02 is the surface every pizza sits on; its grain scale must match the pizza diameter (Large 12 in reads as ~38% of the table width)

### `TEX-01` — Parchment paper texture for UI panels and the receipt

- **File:** `public/assets/textures/parchment.webp`
- **Pizza:** shared
- **Ingredients visible:** —
- **Camera:** see prompt
- **Composition:** see prompt
- **Background / alpha:** in-scene / no
- **Dimensions:** 2048×2048 (1:1) · **Format:** webp · **Priority:** P0 · **Batch:** 1 · **Mandatory:** yes
- **Consistency:** Shared lighting canon; ENV-02 is the surface every pizza sits on; its grain scale must match the pizza diameter (Large 12 in reads as ~38% of the table width)

### `TEX-02` — Wall texture for chapter backgrounds

- **File:** `public/assets/textures/italian-plaster.webp`
- **Pizza:** shared
- **Ingredients visible:** —
- **Camera:** see prompt
- **Composition:** see prompt
- **Background / alpha:** in-scene / no
- **Dimensions:** 2048×2048 (1:1) · **Format:** webp · **Priority:** P1 · **Batch:** 2 · **Mandatory:** yes
- **Consistency:** Shared lighting canon; ENV-02 is the surface every pizza sits on; its grain scale must match the pizza diameter (Large 12 in reads as ~38% of the table width)

### `TEX-03` — Flour particle overlay, transparent

- **File:** `public/assets/textures/flour-dust.png`
- **Pizza:** shared
- **Ingredients visible:** —
- **Camera:** see prompt
- **Composition:** see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P2 · **Batch:** 4 · **Mandatory:** no
- **Consistency:** Shared lighting canon; ENV-02 is the surface every pizza sits on; its grain scale must match the pizza diameter (Large 12 in reads as ~38% of the table width)

### `TEX-04` — Floor texture for the pizzeria scene

- **File:** `public/assets/textures/terracotta-tiles.webp`
- **Pizza:** shared
- **Ingredients visible:** —
- **Camera:** see prompt
- **Composition:** see prompt
- **Background / alpha:** in-scene / no
- **Dimensions:** 2048×2048 (1:1) · **Format:** webp · **Priority:** P2 · **Batch:** 4 · **Mandatory:** no
- **Consistency:** Shared lighting canon; ENV-02 is the surface every pizza sits on; its grain scale must match the pizza diameter (Large 12 in reads as ~38% of the table width)

### `TEX-05` — Linen fabric texture for backgrounds

- **File:** `public/assets/textures/linen-weave.webp`
- **Pizza:** shared
- **Ingredients visible:** —
- **Camera:** see prompt
- **Composition:** see prompt
- **Background / alpha:** in-scene / no
- **Dimensions:** 2048×2048 (1:1) · **Format:** webp · **Priority:** P1 · **Batch:** 2 · **Mandatory:** yes
- **Consistency:** Shared lighting canon; ENV-02 is the surface every pizza sits on; its grain scale must match the pizza diameter (Large 12 in reads as ~38% of the table width)

### `BRAND-01` — Primary SoBo Patty logo (vector). Must come from the client; never generated.

- **File:** `public/assets/brand/logo.svg`
- **Pizza:** shared
- **Ingredients visible:** —
- **Camera:** n/a
- **Composition:** n/a
- **Background / alpha:** transparent / required
- **Dimensions:** None×None (n/a) · **Format:** svg · **Priority:** P0 · **Batch:** 1 · **Mandatory:** yes
- **Consistency:** All typography in the site is set in Cormorant Garamond / Manrope; the logo is the only exception

### `BRAND-02` — Horizontal wordmark for the navigation bar

- **File:** `public/assets/brand/wordmark.svg`
- **Pizza:** shared
- **Ingredients visible:** —
- **Camera:** n/a
- **Composition:** n/a
- **Background / alpha:** transparent / required
- **Dimensions:** None×None (n/a) · **Format:** svg · **Priority:** P1 · **Batch:** 2 · **Mandatory:** yes
- **Consistency:** Matches BRAND-01

### `BRAND-03` — Any approved identity materials (colours, type, marks)

- **File:** `public/assets/brand/brand-guide.pdf`
- **Pizza:** shared
- **Ingredients visible:** —
- **Camera:** n/a
- **Composition:** n/a
- **Background / alpha:** n/a / no
- **Dimensions:** None×None (n/a) · **Format:** pdf · **Priority:** P2 · **Batch:** 2 · **Mandatory:** no
- **Consistency:** —

### `AUD-01` — Optional ambient loop: gentle oven crackle and quiet restaurant room tone. Muted by default.

- **File:** `public/assets/audio/ambience-pizzeria.mp3`
- **Pizza:** shared
- **Ingredients visible:** —
- **Camera:** n/a
- **Composition:** n/a
- **Background / alpha:** n/a / no
- **Dimensions:** None×None (n/a) · **Format:** mp3 · **Priority:** P3 · **Batch:** 6 · **Mandatory:** no
- **Consistency:** —

### `ING-base-sourdough` — Exploded-view layer: House sourdough (disc)

- **File:** `public/assets/ingredients/base-sourdough.png`
- **Pizza:** margherita-classica, il-giardino, quattro-formaggi, zucca-e-timo, diavola-piccante, funghi-al-tartufo, burrata-e-pesto, patate-e-rosmarino
- **Ingredients visible:** House sourdough
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Centred, exactly top-down, aligned to the shared 2048 canvas: outer crust edge at 82% of frame width, sauce discs at 70%. This alignment is what lets layers stack in the exploded view.
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P0 · **Batch:** 1 · **Mandatory:** yes
- **Consistency:** Same canvas scale as ING-base-sourdough; Same top-down camera and lighting canon as every other ingredient layer; Shared across: margherita-classica, il-giardino, quattro-formaggi, zucca-e-timo, diavola-piccante, funghi-al-tartufo, burrata-e-pesto, patate-e-rosmarino

### `ING-base-sourdough-thin` — Exploded-view layer: House sourdough (Thin & Crisp) (disc)

- **File:** `public/assets/ingredients/base-sourdough-thin.png`
- **Pizza:** margherita-classica, il-giardino, quattro-formaggi, zucca-e-timo, diavola-piccante, funghi-al-tartufo, burrata-e-pesto, patate-e-rosmarino
- **Ingredients visible:** House sourdough (Thin & Crisp)
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Centred, exactly top-down, aligned to the shared 2048 canvas: outer crust edge at 82% of frame width, sauce discs at 70%. This alignment is what lets layers stack in the exploded view.
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 2 · **Mandatory:** yes
- **Consistency:** Same canvas scale as ING-base-sourdough; Same top-down camera and lighting canon as every other ingredient layer; Shared across: margherita-classica, il-giardino, quattro-formaggi, zucca-e-timo, diavola-piccante, funghi-al-tartufo, burrata-e-pesto, patate-e-rosmarino

### `ING-sauce-san-marzano` — Exploded-view layer: San Marzano tomato (disc)

- **File:** `public/assets/ingredients/sauce-san-marzano.png`
- **Pizza:** margherita-classica, il-giardino
- **Ingredients visible:** San Marzano tomato
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Centred, exactly top-down, aligned to the shared 2048 canvas: outer crust edge at 82% of frame width, sauce discs at 70%. This alignment is what lets layers stack in the exploded view.
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P0 · **Batch:** 1 · **Mandatory:** yes
- **Consistency:** Same canvas scale as ING-base-sourdough; Same top-down camera and lighting canon as every other ingredient layer; Shared across: margherita-classica, il-giardino

### `ATL-sauce-san-marzano` — Ingredient Atelier exhibit: San Marzano tomato

- **File:** `public/assets/ingredients/exhibits/sauce-san-marzano.webp`
- **Pizza:** margherita-classica, il-giardino
- **Ingredients visible:** San Marzano tomato
- **Camera:** Macro, 100 mm, shallow depth of field, 30-40 deg elevation, one detail fills the frame.
- **Composition:** Single subject, generous negative space on one side for the label, 3:2.
- **Background / alpha:** in-scene / no
- **Dimensions:** 2048×1365 (3:2) · **Format:** webp · **Priority:** P1 · **Batch:** 5 · **Mandatory:** yes
- **Consistency:** Same lighting canon; Same linen/ceramic/walnut props as ENV-02/03/04

### `ING-sauce-garlic-cream` — Exploded-view layer: Garlic cream (disc)

- **File:** `public/assets/ingredients/sauce-garlic-cream.png`
- **Pizza:** quattro-formaggi, zucca-e-timo, funghi-al-tartufo, patate-e-rosmarino
- **Ingredients visible:** Garlic cream
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Centred, exactly top-down, aligned to the shared 2048 canvas: outer crust edge at 82% of frame width, sauce discs at 70%. This alignment is what lets layers stack in the exploded view.
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same canvas scale as ING-base-sourdough; Same top-down camera and lighting canon as every other ingredient layer; Shared across: quattro-formaggi, zucca-e-timo, funghi-al-tartufo, patate-e-rosmarino

### `ING-sauce-basil-pesto` — Exploded-view layer: Basil pesto (disc)

- **File:** `public/assets/ingredients/sauce-basil-pesto.png`
- **Pizza:** burrata-e-pesto
- **Ingredients visible:** Basil pesto
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Centred, exactly top-down, aligned to the shared 2048 canvas: outer crust edge at 82% of frame width, sauce discs at 70%. This alignment is what lets layers stack in the exploded view.
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same canvas scale as ING-base-sourdough; Same top-down camera and lighting canon as every other ingredient layer; Shared across: burrata-e-pesto

### `ATL-sauce-basil-pesto` — Ingredient Atelier exhibit: Basil pesto

- **File:** `public/assets/ingredients/exhibits/sauce-basil-pesto.webp`
- **Pizza:** burrata-e-pesto
- **Ingredients visible:** Basil pesto
- **Camera:** Macro, 100 mm, shallow depth of field, 30-40 deg elevation, one detail fills the frame.
- **Composition:** Single subject, generous negative space on one side for the label, 3:2.
- **Background / alpha:** in-scene / no
- **Dimensions:** 2048×1365 (3:2) · **Format:** webp · **Priority:** P1 · **Batch:** 5 · **Mandatory:** yes
- **Consistency:** Same lighting canon; Same linen/ceramic/walnut props as ENV-02/03/04

### `ING-fior-di-latte` — Exploded-view layer: Fior di latte (set)

- **File:** `public/assets/ingredients/fior-di-latte.png`
- **Pizza:** margherita-classica
- **Ingredients visible:** Fior di latte
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Pieces laid out spaced apart on the canvas (none touching, none cropped) so each can be cut into an individual sprite. Varied sizes and rotations. All seen exactly top-down at the same scale as the base disc (a piece should be the size it is on a Large pizza).
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P0 · **Batch:** 1 · **Mandatory:** yes
- **Consistency:** Same canvas scale as ING-base-sourdough; Same top-down camera and lighting canon as every other ingredient layer; Shared across: margherita-classica

### `ATL-fior-di-latte` — Ingredient Atelier exhibit: Fior di latte

- **File:** `public/assets/ingredients/exhibits/fior-di-latte.webp`
- **Pizza:** margherita-classica
- **Ingredients visible:** Fior di latte
- **Camera:** Macro, 100 mm, shallow depth of field, 30-40 deg elevation, one detail fills the frame.
- **Composition:** Single subject, generous negative space on one side for the label, 3:2.
- **Background / alpha:** in-scene / no
- **Dimensions:** 2048×1365 (3:2) · **Format:** webp · **Priority:** P1 · **Batch:** 5 · **Mandatory:** yes
- **Consistency:** Same lighting canon; Same linen/ceramic/walnut props as ENV-02/03/04

### `ING-mozzarella` — Exploded-view layer: Mozzarella (set)

- **File:** `public/assets/ingredients/mozzarella.png`
- **Pizza:** il-giardino, quattro-formaggi, zucca-e-timo, diavola-piccante, funghi-al-tartufo, burrata-e-pesto, patate-e-rosmarino
- **Ingredients visible:** Mozzarella
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Pieces laid out spaced apart on the canvas (none touching, none cropped) so each can be cut into an individual sprite. Varied sizes and rotations. All seen exactly top-down at the same scale as the base disc (a piece should be the size it is on a Large pizza).
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same canvas scale as ING-base-sourdough; Same top-down camera and lighting canon as every other ingredient layer; Shared across: il-giardino, quattro-formaggi, zucca-e-timo, diavola-piccante, funghi-al-tartufo, burrata-e-pesto, patate-e-rosmarino

### `ING-cheddar` — Exploded-view layer: Cheddar (set)

- **File:** `public/assets/ingredients/cheddar.png`
- **Pizza:** quattro-formaggi
- **Ingredients visible:** Cheddar
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Pieces laid out spaced apart on the canvas (none touching, none cropped) so each can be cut into an individual sprite. Varied sizes and rotations. All seen exactly top-down at the same scale as the base disc (a piece should be the size it is on a Large pizza).
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same canvas scale as ING-base-sourdough; Same top-down camera and lighting canon as every other ingredient layer; Shared across: quattro-formaggi

### `ING-parmesan` — Exploded-view layer: Parmesan (set)

- **File:** `public/assets/ingredients/parmesan.png`
- **Pizza:** quattro-formaggi, zucca-e-timo, funghi-al-tartufo, patate-e-rosmarino
- **Ingredients visible:** Parmesan
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Pieces laid out spaced apart on the canvas (none touching, none cropped) so each can be cut into an individual sprite. Varied sizes and rotations. All seen exactly top-down at the same scale as the base disc (a piece should be the size it is on a Large pizza).
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same canvas scale as ING-base-sourdough; Same top-down camera and lighting canon as every other ingredient layer; Shared across: quattro-formaggi, zucca-e-timo, funghi-al-tartufo, patate-e-rosmarino

### `ATL-parmesan` — Ingredient Atelier exhibit: Parmesan

- **File:** `public/assets/ingredients/exhibits/parmesan.webp`
- **Pizza:** quattro-formaggi, zucca-e-timo, funghi-al-tartufo, patate-e-rosmarino
- **Ingredients visible:** Parmesan
- **Camera:** Macro, 100 mm, shallow depth of field, 30-40 deg elevation, one detail fills the frame.
- **Composition:** Single subject, generous negative space on one side for the label, 3:2.
- **Background / alpha:** in-scene / no
- **Dimensions:** 2048×1365 (3:2) · **Format:** webp · **Priority:** P1 · **Batch:** 5 · **Mandatory:** yes
- **Consistency:** Same lighting canon; Same linen/ceramic/walnut props as ENV-02/03/04

### `ING-burrata` — Exploded-view layer: Burrata (set)

- **File:** `public/assets/ingredients/burrata.png`
- **Pizza:** quattro-formaggi, burrata-e-pesto
- **Ingredients visible:** Burrata
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Pieces laid out spaced apart on the canvas (none touching, none cropped) so each can be cut into an individual sprite. Varied sizes and rotations. All seen exactly top-down at the same scale as the base disc (a piece should be the size it is on a Large pizza).
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same canvas scale as ING-base-sourdough; Same top-down camera and lighting canon as every other ingredient layer; Shared across: quattro-formaggi, burrata-e-pesto

### `ING-burrata-whole` — Exploded-view layer: Whole burrata (whole)

- **File:** `public/assets/ingredients/burrata-whole.png`
- **Pizza:** burrata-e-pesto
- **Ingredients visible:** Whole burrata
- **Camera:** 45 deg elevation, 90 mm equivalent, pizza centred, slight front-to-back depth of field (crust edge nearest camera soft).
- **Composition:** 45-degree view, centred, isolated for cut-out, two states (whole, torn open).
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same canvas scale as ING-base-sourdough; Same top-down camera and lighting canon as every other ingredient layer; Shared across: burrata-e-pesto

### `ATL-burrata-whole` — Ingredient Atelier exhibit: Whole burrata

- **File:** `public/assets/ingredients/exhibits/burrata-whole.webp`
- **Pizza:** burrata-e-pesto
- **Ingredients visible:** Whole burrata
- **Camera:** Macro, 100 mm, shallow depth of field, 30-40 deg elevation, one detail fills the frame.
- **Composition:** Single subject, generous negative space on one side for the label, 3:2.
- **Background / alpha:** in-scene / no
- **Dimensions:** 2048×1365 (3:2) · **Format:** webp · **Priority:** P1 · **Batch:** 5 · **Mandatory:** yes
- **Consistency:** Same lighting canon; Same linen/ceramic/walnut props as ENV-02/03/04

### `ING-basil` — Exploded-view layer: Hand-torn basil (set)

- **File:** `public/assets/ingredients/basil.png`
- **Pizza:** margherita-classica
- **Ingredients visible:** Hand-torn basil
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Pieces laid out spaced apart on the canvas (none touching, none cropped) so each can be cut into an individual sprite. Varied sizes and rotations. All seen exactly top-down at the same scale as the base disc (a piece should be the size it is on a Large pizza).
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P0 · **Batch:** 1 · **Mandatory:** yes
- **Consistency:** Same canvas scale as ING-base-sourdough; Same top-down camera and lighting canon as every other ingredient layer; Shared across: margherita-classica

### `ING-cherry-tomatoes` — Exploded-view layer: Cherry tomatoes (set)

- **File:** `public/assets/ingredients/cherry-tomatoes.png`
- **Pizza:** burrata-e-pesto
- **Ingredients visible:** Cherry tomatoes
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Pieces laid out spaced apart on the canvas (none touching, none cropped) so each can be cut into an individual sprite. Varied sizes and rotations. All seen exactly top-down at the same scale as the base disc (a piece should be the size it is on a Large pizza).
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same canvas scale as ING-base-sourdough; Same top-down camera and lighting canon as every other ingredient layer; Shared across: burrata-e-pesto

### `ING-peppers` — Exploded-view layer: Peppers (set)

- **File:** `public/assets/ingredients/peppers.png`
- **Pizza:** il-giardino
- **Ingredients visible:** Peppers
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Pieces laid out spaced apart on the canvas (none touching, none cropped) so each can be cut into an individual sprite. Varied sizes and rotations. All seen exactly top-down at the same scale as the base disc (a piece should be the size it is on a Large pizza).
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same canvas scale as ING-base-sourdough; Same top-down camera and lighting canon as every other ingredient layer; Shared across: il-giardino

### `ING-onion` — Exploded-view layer: Onion (set)

- **File:** `public/assets/ingredients/onion.png`
- **Pizza:** il-giardino
- **Ingredients visible:** Onion
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Pieces laid out spaced apart on the canvas (none touching, none cropped) so each can be cut into an individual sprite. Varied sizes and rotations. All seen exactly top-down at the same scale as the base disc (a piece should be the size it is on a Large pizza).
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same canvas scale as ING-base-sourdough; Same top-down camera and lighting canon as every other ingredient layer; Shared across: il-giardino

### `ING-mushroom` — Exploded-view layer: Mushroom (set)

- **File:** `public/assets/ingredients/mushroom.png`
- **Pizza:** il-giardino
- **Ingredients visible:** Mushroom
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Pieces laid out spaced apart on the canvas (none touching, none cropped) so each can be cut into an individual sprite. Varied sizes and rotations. All seen exactly top-down at the same scale as the base disc (a piece should be the size it is on a Large pizza).
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same canvas scale as ING-base-sourdough; Same top-down camera and lighting canon as every other ingredient layer; Shared across: il-giardino

### `ING-mixed-mushrooms` — Exploded-view layer: Mixed mushrooms (set)

- **File:** `public/assets/ingredients/mixed-mushrooms.png`
- **Pizza:** funghi-al-tartufo
- **Ingredients visible:** Mixed mushrooms
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Pieces laid out spaced apart on the canvas (none touching, none cropped) so each can be cut into an individual sprite. Varied sizes and rotations. All seen exactly top-down at the same scale as the base disc (a piece should be the size it is on a Large pizza).
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same canvas scale as ING-base-sourdough; Same top-down camera and lighting canon as every other ingredient layer; Shared across: funghi-al-tartufo

### `ING-sweet-corn` — Exploded-view layer: Sweet corn (set)

- **File:** `public/assets/ingredients/sweet-corn.png`
- **Pizza:** il-giardino
- **Ingredients visible:** Sweet corn
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Pieces laid out spaced apart on the canvas (none touching, none cropped) so each can be cut into an individual sprite. Varied sizes and rotations. All seen exactly top-down at the same scale as the base disc (a piece should be the size it is on a Large pizza).
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same canvas scale as ING-base-sourdough; Same top-down camera and lighting canon as every other ingredient layer; Shared across: il-giardino

### `ING-olives` — Exploded-view layer: Olives (set)

- **File:** `public/assets/ingredients/olives.png`
- **Pizza:** il-giardino
- **Ingredients visible:** Olives
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Pieces laid out spaced apart on the canvas (none touching, none cropped) so each can be cut into an individual sprite. Varied sizes and rotations. All seen exactly top-down at the same scale as the base disc (a piece should be the size it is on a Large pizza).
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same canvas scale as ING-base-sourdough; Same top-down camera and lighting canon as every other ingredient layer; Shared across: il-giardino

### `ING-roasted-pumpkin` — Exploded-view layer: Roasted pumpkin (set)

- **File:** `public/assets/ingredients/roasted-pumpkin.png`
- **Pizza:** zucca-e-timo
- **Ingredients visible:** Roasted pumpkin
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Pieces laid out spaced apart on the canvas (none touching, none cropped) so each can be cut into an individual sprite. Varied sizes and rotations. All seen exactly top-down at the same scale as the base disc (a piece should be the size it is on a Large pizza).
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same canvas scale as ING-base-sourdough; Same top-down camera and lighting canon as every other ingredient layer; Shared across: zucca-e-timo

### `ING-caramelised-onion` — Exploded-view layer: Caramelised onion (set)

- **File:** `public/assets/ingredients/caramelised-onion.png`
- **Pizza:** zucca-e-timo
- **Ingredients visible:** Caramelised onion
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Pieces laid out spaced apart on the canvas (none touching, none cropped) so each can be cut into an individual sprite. Varied sizes and rotations. All seen exactly top-down at the same scale as the base disc (a piece should be the size it is on a Large pizza).
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same canvas scale as ING-base-sourdough; Same top-down camera and lighting canon as every other ingredient layer; Shared across: zucca-e-timo

### `ING-jalapeno` — Exploded-view layer: Jalapeño (set)

- **File:** `public/assets/ingredients/jalapeno.png`
- **Pizza:** diavola-piccante
- **Ingredients visible:** Jalapeño
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Pieces laid out spaced apart on the canvas (none touching, none cropped) so each can be cut into an individual sprite. Varied sizes and rotations. All seen exactly top-down at the same scale as the base disc (a piece should be the size it is on a Large pizza).
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same canvas scale as ING-base-sourdough; Same top-down camera and lighting canon as every other ingredient layer; Shared across: diavola-piccante

### `ING-fire-roasted-peppers` — Exploded-view layer: Fire-roasted peppers (set)

- **File:** `public/assets/ingredients/fire-roasted-peppers.png`
- **Pizza:** diavola-piccante
- **Ingredients visible:** Fire-roasted peppers
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Pieces laid out spaced apart on the canvas (none touching, none cropped) so each can be cut into an individual sprite. Varied sizes and rotations. All seen exactly top-down at the same scale as the base disc (a piece should be the size it is on a Large pizza).
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same canvas scale as ING-base-sourdough; Same top-down camera and lighting canon as every other ingredient layer; Shared across: diavola-piccante

### `ING-pickled-chilli` — Exploded-view layer: Pickled chilli (set)

- **File:** `public/assets/ingredients/pickled-chilli.png`
- **Pizza:** diavola-piccante
- **Ingredients visible:** Pickled chilli
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Pieces laid out spaced apart on the canvas (none touching, none cropped) so each can be cut into an individual sprite. Varied sizes and rotations. All seen exactly top-down at the same scale as the base disc (a piece should be the size it is on a Large pizza).
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same canvas scale as ING-base-sourdough; Same top-down camera and lighting canon as every other ingredient layer; Shared across: diavola-piccante

### `ING-thin-sliced-potato` — Exploded-view layer: Thin-sliced potato (set)

- **File:** `public/assets/ingredients/thin-sliced-potato.png`
- **Pizza:** patate-e-rosmarino
- **Ingredients visible:** Thin-sliced potato
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Pieces laid out spaced apart on the canvas (none touching, none cropped) so each can be cut into an individual sprite. Varied sizes and rotations. All seen exactly top-down at the same scale as the base disc (a piece should be the size it is on a Large pizza).
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same canvas scale as ING-base-sourdough; Same top-down camera and lighting canon as every other ingredient layer; Shared across: patate-e-rosmarino

### `ING-extra-virgin-olive-oil` — Exploded-view layer: Extra virgin olive oil (drizzle)

- **File:** `public/assets/ingredients/extra-virgin-olive-oil.png`
- **Pizza:** margherita-classica
- **Ingredients visible:** Extra virgin olive oil
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Top-down overlay the size of the inner pizza (70% of frame). Shot on matte black so the glossy highlights can be screened/keyed over the pizza in code.
- **Background / alpha:** matte black (keyed) / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 2 · **Mandatory:** yes
- **Consistency:** Same canvas scale as ING-base-sourdough; Same top-down camera and lighting canon as every other ingredient layer; Shared across: margherita-classica

### `ING-olio-al-rosmarino` — Exploded-view layer: Rosemary oil (drizzle)

- **File:** `public/assets/ingredients/olio-al-rosmarino.png`
- **Pizza:** margherita-classica, patate-e-rosmarino
- **Ingredients visible:** Rosemary oil
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Top-down overlay the size of the inner pizza (70% of frame). Shot on matte black so the glossy highlights can be screened/keyed over the pizza in code.
- **Background / alpha:** matte black (keyed) / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 2 · **Mandatory:** yes
- **Consistency:** Same canvas scale as ING-base-sourdough; Same top-down camera and lighting canon as every other ingredient layer; Shared across: margherita-classica, patate-e-rosmarino

### `ATL-olio-al-rosmarino` — Ingredient Atelier exhibit: Rosemary oil

- **File:** `public/assets/ingredients/exhibits/olio-al-rosmarino.webp`
- **Pizza:** margherita-classica, patate-e-rosmarino
- **Ingredients visible:** Rosemary oil
- **Camera:** Macro, 100 mm, shallow depth of field, 30-40 deg elevation, one detail fills the frame.
- **Composition:** Single subject, generous negative space on one side for the label, 3:2.
- **Background / alpha:** in-scene / no
- **Dimensions:** 2048×1365 (3:2) · **Format:** webp · **Priority:** P1 · **Batch:** 5 · **Mandatory:** yes
- **Consistency:** Same lighting canon; Same linen/ceramic/walnut props as ENV-02/03/04

### `ING-olio-al-timo` — Exploded-view layer: Thyme oil (drizzle)

- **File:** `public/assets/ingredients/olio-al-timo.png`
- **Pizza:** zucca-e-timo
- **Ingredients visible:** Thyme oil
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Top-down overlay the size of the inner pizza (70% of frame). Shot on matte black so the glossy highlights can be screened/keyed over the pizza in code.
- **Background / alpha:** matte black (keyed) / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same canvas scale as ING-base-sourdough; Same top-down camera and lighting canon as every other ingredient layer; Shared across: zucca-e-timo

### `ATL-olio-al-timo` — Ingredient Atelier exhibit: Thyme oil

- **File:** `public/assets/ingredients/exhibits/olio-al-timo.webp`
- **Pizza:** zucca-e-timo
- **Ingredients visible:** Thyme oil
- **Camera:** Macro, 100 mm, shallow depth of field, 30-40 deg elevation, one detail fills the frame.
- **Composition:** Single subject, generous negative space on one side for the label, 3:2.
- **Background / alpha:** in-scene / no
- **Dimensions:** 2048×1365 (3:2) · **Format:** webp · **Priority:** P1 · **Batch:** 5 · **Mandatory:** yes
- **Consistency:** Same lighting canon; Same linen/ceramic/walnut props as ENV-02/03/04

### `ING-olio-piccante` — Exploded-view layer: House chilli oil (drizzle)

- **File:** `public/assets/ingredients/olio-piccante.png`
- **Pizza:** diavola-piccante
- **Ingredients visible:** House chilli oil
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Top-down overlay the size of the inner pizza (70% of frame). Shot on matte black so the glossy highlights can be screened/keyed over the pizza in code.
- **Background / alpha:** matte black (keyed) / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same canvas scale as ING-base-sourdough; Same top-down camera and lighting canon as every other ingredient layer; Shared across: diavola-piccante

### `ATL-olio-piccante` — Ingredient Atelier exhibit: House chilli oil

- **File:** `public/assets/ingredients/exhibits/olio-piccante.webp`
- **Pizza:** diavola-piccante
- **Ingredients visible:** House chilli oil
- **Camera:** Macro, 100 mm, shallow depth of field, 30-40 deg elevation, one detail fills the frame.
- **Composition:** Single subject, generous negative space on one side for the label, 3:2.
- **Background / alpha:** in-scene / no
- **Dimensions:** 2048×1365 (3:2) · **Format:** webp · **Priority:** P1 · **Batch:** 5 · **Mandatory:** yes
- **Consistency:** Same lighting canon; Same linen/ceramic/walnut props as ENV-02/03/04

### `ING-olio-al-tartufo` — Exploded-view layer: Truffle oil (drizzle)

- **File:** `public/assets/ingredients/olio-al-tartufo.png`
- **Pizza:** funghi-al-tartufo
- **Ingredients visible:** Truffle oil
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Top-down overlay the size of the inner pizza (70% of frame). Shot on matte black so the glossy highlights can be screened/keyed over the pizza in code.
- **Background / alpha:** matte black (keyed) / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same canvas scale as ING-base-sourdough; Same top-down camera and lighting canon as every other ingredient layer; Shared across: funghi-al-tartufo

### `ATL-olio-al-tartufo` — Ingredient Atelier exhibit: Truffle oil

- **File:** `public/assets/ingredients/exhibits/olio-al-tartufo.webp`
- **Pizza:** funghi-al-tartufo
- **Ingredients visible:** Truffle oil
- **Camera:** Macro, 100 mm, shallow depth of field, 30-40 deg elevation, one detail fills the frame.
- **Composition:** Single subject, generous negative space on one side for the label, 3:2.
- **Background / alpha:** in-scene / no
- **Dimensions:** 2048×1365 (3:2) · **Format:** webp · **Priority:** P1 · **Batch:** 5 · **Mandatory:** yes
- **Consistency:** Same lighting canon; Same linen/ceramic/walnut props as ENV-02/03/04

### `ING-kokum-hot-honey` — Exploded-view layer: Kokum Hot Honey (drizzle)

- **File:** `public/assets/ingredients/kokum-hot-honey.png`
- **Pizza:** quattro-formaggi
- **Ingredients visible:** Kokum Hot Honey
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Top-down overlay the size of the inner pizza (70% of frame). Shot on matte black so the glossy highlights can be screened/keyed over the pizza in code.
- **Background / alpha:** matte black (keyed) / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same canvas scale as ING-base-sourdough; Same top-down camera and lighting canon as every other ingredient layer; Shared across: quattro-formaggi

### `ATL-kokum-hot-honey` — Ingredient Atelier exhibit: Kokum Hot Honey

- **File:** `public/assets/ingredients/exhibits/kokum-hot-honey.webp`
- **Pizza:** quattro-formaggi
- **Ingredients visible:** Kokum Hot Honey
- **Camera:** Macro, 100 mm, shallow depth of field, 30-40 deg elevation, one detail fills the frame.
- **Composition:** Single subject, generous negative space on one side for the label, 3:2.
- **Background / alpha:** in-scene / no
- **Dimensions:** 2048×1365 (3:2) · **Format:** webp · **Priority:** P1 · **Batch:** 5 · **Mandatory:** yes
- **Consistency:** Same lighting canon; Same linen/ceramic/walnut props as ENV-02/03/04

### `MDL-fior-di-latte` — Optional true-3D ingredient mesh: fior-di-latte. Replaces the sprite in the exploded view when supplied.

- **File:** `public/assets/models/ingredients/fior-di-latte.glb`
- **Pizza:** shared
- **Ingredients visible:** Fior di latte
- **Camera:** n/a
- **Composition:** Single piece, origin at its base, real-world scale (metres), +Y up.
- **Background / alpha:** n/a / no
- **Dimensions:** None×None (n/a) · **Format:** glb · **Priority:** P2 · **Batch:** 7 · **Mandatory:** no
- **Consistency:** Scale must match MDL-<pizza>-baked models

### `MDL-mozzarella` — Optional true-3D ingredient mesh: mozzarella. Replaces the sprite in the exploded view when supplied.

- **File:** `public/assets/models/ingredients/mozzarella.glb`
- **Pizza:** shared
- **Ingredients visible:** Mozzarella
- **Camera:** n/a
- **Composition:** Single piece, origin at its base, real-world scale (metres), +Y up.
- **Background / alpha:** n/a / no
- **Dimensions:** None×None (n/a) · **Format:** glb · **Priority:** P2 · **Batch:** 7 · **Mandatory:** no
- **Consistency:** Scale must match MDL-<pizza>-baked models

### `MDL-cheddar` — Optional true-3D ingredient mesh: cheddar. Replaces the sprite in the exploded view when supplied.

- **File:** `public/assets/models/ingredients/cheddar.glb`
- **Pizza:** shared
- **Ingredients visible:** Cheddar
- **Camera:** n/a
- **Composition:** Single piece, origin at its base, real-world scale (metres), +Y up.
- **Background / alpha:** n/a / no
- **Dimensions:** None×None (n/a) · **Format:** glb · **Priority:** P2 · **Batch:** 7 · **Mandatory:** no
- **Consistency:** Scale must match MDL-<pizza>-baked models

### `MDL-parmesan` — Optional true-3D ingredient mesh: parmesan. Replaces the sprite in the exploded view when supplied.

- **File:** `public/assets/models/ingredients/parmesan.glb`
- **Pizza:** shared
- **Ingredients visible:** Parmesan
- **Camera:** n/a
- **Composition:** Single piece, origin at its base, real-world scale (metres), +Y up.
- **Background / alpha:** n/a / no
- **Dimensions:** None×None (n/a) · **Format:** glb · **Priority:** P2 · **Batch:** 7 · **Mandatory:** no
- **Consistency:** Scale must match MDL-<pizza>-baked models

### `MDL-burrata` — Optional true-3D ingredient mesh: burrata. Replaces the sprite in the exploded view when supplied.

- **File:** `public/assets/models/ingredients/burrata.glb`
- **Pizza:** shared
- **Ingredients visible:** Burrata
- **Camera:** n/a
- **Composition:** Single piece, origin at its base, real-world scale (metres), +Y up.
- **Background / alpha:** n/a / no
- **Dimensions:** None×None (n/a) · **Format:** glb · **Priority:** P2 · **Batch:** 7 · **Mandatory:** no
- **Consistency:** Scale must match MDL-<pizza>-baked models

### `MDL-burrata-whole` — Optional true-3D ingredient mesh: burrata-whole. Replaces the sprite in the exploded view when supplied.

- **File:** `public/assets/models/ingredients/burrata-whole.glb`
- **Pizza:** shared
- **Ingredients visible:** burrata-whole
- **Camera:** n/a
- **Composition:** Single piece, origin at its base, real-world scale (metres), +Y up.
- **Background / alpha:** n/a / no
- **Dimensions:** None×None (n/a) · **Format:** glb · **Priority:** P2 · **Batch:** 7 · **Mandatory:** no
- **Consistency:** Scale must match MDL-<pizza>-baked models

### `MDL-basil` — Optional true-3D ingredient mesh: basil. Replaces the sprite in the exploded view when supplied.

- **File:** `public/assets/models/ingredients/basil.glb`
- **Pizza:** shared
- **Ingredients visible:** Hand-torn basil
- **Camera:** n/a
- **Composition:** Single piece, origin at its base, real-world scale (metres), +Y up.
- **Background / alpha:** n/a / no
- **Dimensions:** None×None (n/a) · **Format:** glb · **Priority:** P2 · **Batch:** 7 · **Mandatory:** no
- **Consistency:** Scale must match MDL-<pizza>-baked models

### `MDL-cherry-tomatoes` — Optional true-3D ingredient mesh: cherry-tomatoes. Replaces the sprite in the exploded view when supplied.

- **File:** `public/assets/models/ingredients/cherry-tomatoes.glb`
- **Pizza:** shared
- **Ingredients visible:** Cherry tomatoes
- **Camera:** n/a
- **Composition:** Single piece, origin at its base, real-world scale (metres), +Y up.
- **Background / alpha:** n/a / no
- **Dimensions:** None×None (n/a) · **Format:** glb · **Priority:** P2 · **Batch:** 7 · **Mandatory:** no
- **Consistency:** Scale must match MDL-<pizza>-baked models

### `MDL-peppers` — Optional true-3D ingredient mesh: peppers. Replaces the sprite in the exploded view when supplied.

- **File:** `public/assets/models/ingredients/peppers.glb`
- **Pizza:** shared
- **Ingredients visible:** Peppers
- **Camera:** n/a
- **Composition:** Single piece, origin at its base, real-world scale (metres), +Y up.
- **Background / alpha:** n/a / no
- **Dimensions:** None×None (n/a) · **Format:** glb · **Priority:** P2 · **Batch:** 7 · **Mandatory:** no
- **Consistency:** Scale must match MDL-<pizza>-baked models

### `MDL-onion` — Optional true-3D ingredient mesh: onion. Replaces the sprite in the exploded view when supplied.

- **File:** `public/assets/models/ingredients/onion.glb`
- **Pizza:** shared
- **Ingredients visible:** Onion
- **Camera:** n/a
- **Composition:** Single piece, origin at its base, real-world scale (metres), +Y up.
- **Background / alpha:** n/a / no
- **Dimensions:** None×None (n/a) · **Format:** glb · **Priority:** P2 · **Batch:** 7 · **Mandatory:** no
- **Consistency:** Scale must match MDL-<pizza>-baked models

### `MDL-mushroom` — Optional true-3D ingredient mesh: mushroom. Replaces the sprite in the exploded view when supplied.

- **File:** `public/assets/models/ingredients/mushroom.glb`
- **Pizza:** shared
- **Ingredients visible:** Mushroom
- **Camera:** n/a
- **Composition:** Single piece, origin at its base, real-world scale (metres), +Y up.
- **Background / alpha:** n/a / no
- **Dimensions:** None×None (n/a) · **Format:** glb · **Priority:** P2 · **Batch:** 7 · **Mandatory:** no
- **Consistency:** Scale must match MDL-<pizza>-baked models

### `MDL-mixed-mushrooms` — Optional true-3D ingredient mesh: mixed-mushrooms. Replaces the sprite in the exploded view when supplied.

- **File:** `public/assets/models/ingredients/mixed-mushrooms.glb`
- **Pizza:** shared
- **Ingredients visible:** Mixed mushrooms
- **Camera:** n/a
- **Composition:** Single piece, origin at its base, real-world scale (metres), +Y up.
- **Background / alpha:** n/a / no
- **Dimensions:** None×None (n/a) · **Format:** glb · **Priority:** P2 · **Batch:** 7 · **Mandatory:** no
- **Consistency:** Scale must match MDL-<pizza>-baked models

### `MDL-sweet-corn` — Optional true-3D ingredient mesh: sweet-corn. Replaces the sprite in the exploded view when supplied.

- **File:** `public/assets/models/ingredients/sweet-corn.glb`
- **Pizza:** shared
- **Ingredients visible:** Sweet corn
- **Camera:** n/a
- **Composition:** Single piece, origin at its base, real-world scale (metres), +Y up.
- **Background / alpha:** n/a / no
- **Dimensions:** None×None (n/a) · **Format:** glb · **Priority:** P2 · **Batch:** 7 · **Mandatory:** no
- **Consistency:** Scale must match MDL-<pizza>-baked models

### `MDL-olives` — Optional true-3D ingredient mesh: olives. Replaces the sprite in the exploded view when supplied.

- **File:** `public/assets/models/ingredients/olives.glb`
- **Pizza:** shared
- **Ingredients visible:** Olives
- **Camera:** n/a
- **Composition:** Single piece, origin at its base, real-world scale (metres), +Y up.
- **Background / alpha:** n/a / no
- **Dimensions:** None×None (n/a) · **Format:** glb · **Priority:** P2 · **Batch:** 7 · **Mandatory:** no
- **Consistency:** Scale must match MDL-<pizza>-baked models

### `MDL-roasted-pumpkin` — Optional true-3D ingredient mesh: roasted-pumpkin. Replaces the sprite in the exploded view when supplied.

- **File:** `public/assets/models/ingredients/roasted-pumpkin.glb`
- **Pizza:** shared
- **Ingredients visible:** Roasted pumpkin
- **Camera:** n/a
- **Composition:** Single piece, origin at its base, real-world scale (metres), +Y up.
- **Background / alpha:** n/a / no
- **Dimensions:** None×None (n/a) · **Format:** glb · **Priority:** P2 · **Batch:** 7 · **Mandatory:** no
- **Consistency:** Scale must match MDL-<pizza>-baked models

### `MDL-caramelised-onion` — Optional true-3D ingredient mesh: caramelised-onion. Replaces the sprite in the exploded view when supplied.

- **File:** `public/assets/models/ingredients/caramelised-onion.glb`
- **Pizza:** shared
- **Ingredients visible:** Caramelised onion
- **Camera:** n/a
- **Composition:** Single piece, origin at its base, real-world scale (metres), +Y up.
- **Background / alpha:** n/a / no
- **Dimensions:** None×None (n/a) · **Format:** glb · **Priority:** P2 · **Batch:** 7 · **Mandatory:** no
- **Consistency:** Scale must match MDL-<pizza>-baked models

### `MDL-jalapeno` — Optional true-3D ingredient mesh: jalapeno. Replaces the sprite in the exploded view when supplied.

- **File:** `public/assets/models/ingredients/jalapeno.glb`
- **Pizza:** shared
- **Ingredients visible:** Jalapeño
- **Camera:** n/a
- **Composition:** Single piece, origin at its base, real-world scale (metres), +Y up.
- **Background / alpha:** n/a / no
- **Dimensions:** None×None (n/a) · **Format:** glb · **Priority:** P2 · **Batch:** 7 · **Mandatory:** no
- **Consistency:** Scale must match MDL-<pizza>-baked models

### `MDL-fire-roasted-peppers` — Optional true-3D ingredient mesh: fire-roasted-peppers. Replaces the sprite in the exploded view when supplied.

- **File:** `public/assets/models/ingredients/fire-roasted-peppers.glb`
- **Pizza:** shared
- **Ingredients visible:** Fire-roasted peppers
- **Camera:** n/a
- **Composition:** Single piece, origin at its base, real-world scale (metres), +Y up.
- **Background / alpha:** n/a / no
- **Dimensions:** None×None (n/a) · **Format:** glb · **Priority:** P2 · **Batch:** 7 · **Mandatory:** no
- **Consistency:** Scale must match MDL-<pizza>-baked models

### `MDL-pickled-chilli` — Optional true-3D ingredient mesh: pickled-chilli. Replaces the sprite in the exploded view when supplied.

- **File:** `public/assets/models/ingredients/pickled-chilli.glb`
- **Pizza:** shared
- **Ingredients visible:** Pickled chilli
- **Camera:** n/a
- **Composition:** Single piece, origin at its base, real-world scale (metres), +Y up.
- **Background / alpha:** n/a / no
- **Dimensions:** None×None (n/a) · **Format:** glb · **Priority:** P2 · **Batch:** 7 · **Mandatory:** no
- **Consistency:** Scale must match MDL-<pizza>-baked models

### `MDL-thin-sliced-potato` — Optional true-3D ingredient mesh: thin-sliced-potato. Replaces the sprite in the exploded view when supplied.

- **File:** `public/assets/models/ingredients/thin-sliced-potato.glb`
- **Pizza:** shared
- **Ingredients visible:** Thin-sliced potato
- **Camera:** n/a
- **Composition:** Single piece, origin at its base, real-world scale (metres), +Y up.
- **Background / alpha:** n/a / no
- **Dimensions:** None×None (n/a) · **Format:** glb · **Priority:** P2 · **Batch:** 7 · **Mandatory:** no
- **Consistency:** Scale must match MDL-<pizza>-baked models

### `MC-01` — Finished pizza at 45 degrees, transparent (chapter hero)

- **File:** `public/assets/pizzas/margherita-classica/hero-45.png`
- **Pizza:** margherita-classica
- **Ingredients visible:** House sourdough, San Marzano tomato, Fior di latte, Hand-torn basil, Extra virgin olive oil, Rosemary oil
- **Camera:** 45 deg elevation, 90 mm equivalent, pizza centred, slight front-to-back depth of field (crust edge nearest camera soft).
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P0 · **Batch:** 1 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across MC-01, MC-02, MC-04 and MC-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `MC-02` — Perfect top-down, transparent (baked state of the exploded view; Half & Half halves are cut from this)

- **File:** `public/assets/pizzas/margherita-classica/top-down.png`
- **Pizza:** margherita-classica
- **Ingredients visible:** House sourdough, San Marzano tomato, Fior di latte, Hand-torn basil, Extra virgin olive oil, Rosemary oil
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P0 · **Batch:** 1 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across MC-01, MC-02, MC-04 and MC-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `MC-03` — Side-profile cross-section, Classic crust, transparent

- **File:** `public/assets/pizzas/margherita-classica/side-classic.png`
- **Pizza:** margherita-classica
- **Ingredients visible:** House sourdough, San Marzano tomato, Fior di latte, Hand-torn basil, Extra virgin olive oil, Rosemary oil
- **Camera:** 0 deg elevation (true side profile) of a cut cross-section slice, 100 mm macro, showing crust height, crumb structure and topping layer.
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×1024 (2:1) · **Format:** png · **Priority:** P0 · **Batch:** 2 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across MC-01, MC-02, MC-04 and MC-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `MC-04` — Low-angle cinematic hero in its environment (chapter atmosphere)

- **File:** `public/assets/pizzas/margherita-classica/low-angle.webp`
- **Pizza:** margherita-classica
- **Ingredients visible:** House sourdough, San Marzano tomato, Fior di latte, Hand-torn basil, Extra virgin olive oil, Rosemary oil
- **Camera:** 12-15 deg elevation, 35 mm equivalent, camera at table height, pizza filling the lower two thirds of frame, environment visible behind.
- **Composition:** Centred; see prompt
- **Background / alpha:** in-scene / no
- **Dimensions:** 2560×1440 (16:9) · **Format:** webp · **Priority:** P1 · **Batch:** 2 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across MC-01, MC-02, MC-04 and MC-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `MC-05` — Macro crust and topping detail

- **File:** `public/assets/pizzas/margherita-classica/macro.webp`
- **Pizza:** margherita-classica
- **Ingredients visible:** House sourdough, San Marzano tomato, Fior di latte, Hand-torn basil, Extra virgin olive oil, Rosemary oil
- **Camera:** Macro, 100 mm, shallow depth of field, 30-40 deg elevation, one detail fills the frame.
- **Composition:** Centred; see prompt
- **Background / alpha:** in-scene / no
- **Dimensions:** 2048×1365 (3:2) · **Format:** webp · **Priority:** P0 · **Batch:** 1 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across MC-01, MC-02, MC-04 and MC-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `MC-20` — Top-down, Thin & Crisp crust, transparent

- **File:** `public/assets/pizzas/margherita-classica/top-down-thin.png`
- **Pizza:** margherita-classica
- **Ingredients visible:** House sourdough, San Marzano tomato, Fior di latte, Hand-torn basil, Extra virgin olive oil, Rosemary oil
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 2 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across MC-01, MC-02, MC-04 and MC-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `MC-21` — Side-profile cross-section, Thin & Crisp crust, transparent

- **File:** `public/assets/pizzas/margherita-classica/side-thin.png`
- **Pizza:** margherita-classica
- **Ingredients visible:** House sourdough, San Marzano tomato, Fior di latte, Hand-torn basil, Extra virgin olive oil, Rosemary oil
- **Camera:** 0 deg elevation (true side profile) of a cut cross-section slice, 100 mm macro, showing crust height, crumb structure and topping layer.
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×1024 (2:1) · **Format:** png · **Priority:** P1 · **Batch:** 2 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across MC-01, MC-02, MC-04 and MC-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `MDL-MC-baked` — True-3D baked pizza for 360-degree drag rotation (photogrammetry or modelled). Until supplied, the prototype GLB is used and labelled as such.

- **File:** `public/assets/models/pizzas/margherita-classica-baked.glb`
- **Pizza:** margherita-classica
- **Ingredients visible:** House sourdough, San Marzano tomato, Fior di latte, Hand-torn basil, Extra virgin olive oil, Rosemary oil
- **Camera:** n/a
- **Composition:** Origin at centre of base, +Y up, 0.30 m diameter (Large), real scale.
- **Background / alpha:** n/a / no
- **Dimensions:** None×None (n/a) · **Format:** glb · **Priority:** P1 · **Batch:** 4 · **Mandatory:** no
- **Consistency:** Must match MC-01 and MC-02 in topping placement

### `SEQ-MC-turntable` — Fallback for MDL: 36-frame turntable sequence (frame-000 to frame-035, 10-degree steps) for drag-to-rotate without a mesh.

- **File:** `public/assets/pizzas/margherita-classica/turntable/frame-000.webp`
- **Pizza:** margherita-classica
- **Ingredients visible:** House sourdough, San Marzano tomato, Fior di latte, Hand-torn basil, Extra virgin olive oil, Rosemary oil
- **Camera:** 45 deg elevation, 90 mm equivalent, pizza centred, slight front-to-back depth of field (crust edge nearest camera soft).
- **Composition:** Pizza centred on a fixed pivot, identical framing in every frame, transparent.
- **Background / alpha:** transparent / required
- **Dimensions:** 1536×1536 (1:1) · **Format:** webp · **Priority:** P2 · **Batch:** 4 · **Mandatory:** no
- **Consistency:** Frame 0 must match MC-01

### `VID-MC-slice-lift` — The final bite: a slice lifted from the pizza with a cheese pull (closing sequence)

- **File:** `public/assets/videos/final-bite-slice-lift.mp4`
- **Pizza:** margherita-classica
- **Ingredients visible:** House sourdough, San Marzano tomato, Fior di latte, Hand-torn basil, Extra virgin olive oil, Rosemary oil
- **Camera:** see prompt
- **Composition:** Locked-off; the pizza must not move between frames so it can be matched to the still assets.
- **Background / alpha:** in-scene / no
- **Dimensions:** 1920×1080 (16:9) · **Format:** mp4 · **Priority:** P1 · **Batch:** 2 · **Mandatory:** no
- **Consistency:** Same pizza and placement as MC-01

### `VID-MC-assembly` — Optional reference for the assembly animation: sauce spread, cheese, basil, oil, in one locked-off top-down take

- **File:** `public/assets/videos/margherita-assembly.mp4`
- **Pizza:** margherita-classica
- **Ingredients visible:** House sourdough, San Marzano tomato, Fior di latte, Hand-torn basil, Extra virgin olive oil, Rosemary oil
- **Camera:** see prompt
- **Composition:** Locked-off; the pizza must not move between frames so it can be matched to the still assets.
- **Background / alpha:** in-scene / no
- **Dimensions:** 1920×1080 (16:9) · **Format:** mp4 · **Priority:** P2 · **Batch:** 2 · **Mandatory:** no
- **Consistency:** Same pizza and placement as MC-01

### `IG-01` — Finished pizza at 45 degrees, transparent (chapter hero) (ingredient questions pending: Rosemary oil)

- **File:** `public/assets/pizzas/il-giardino/hero-45.png`
- **Pizza:** il-giardino
- **Ingredients visible:** House sourdough, San Marzano tomato, Mozzarella, Peppers, Onion, Mushroom, Sweet corn, Olives
- **Camera:** 45 deg elevation, 90 mm equivalent, pizza centred, slight front-to-back depth of field (crust edge nearest camera soft).
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across IG-01, IG-02, IG-04 and IG-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `IG-02` — Perfect top-down, transparent (baked state of the exploded view; Half & Half halves are cut from this) (ingredient questions pending: Rosemary oil)

- **File:** `public/assets/pizzas/il-giardino/top-down.png`
- **Pizza:** il-giardino
- **Ingredients visible:** House sourdough, San Marzano tomato, Mozzarella, Peppers, Onion, Mushroom, Sweet corn, Olives
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across IG-01, IG-02, IG-04 and IG-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `IG-03` — Side-profile cross-section, Classic crust, transparent (ingredient questions pending: Rosemary oil)

- **File:** `public/assets/pizzas/il-giardino/side-classic.png`
- **Pizza:** il-giardino
- **Ingredients visible:** House sourdough, San Marzano tomato, Mozzarella, Peppers, Onion, Mushroom, Sweet corn, Olives
- **Camera:** 0 deg elevation (true side profile) of a cut cross-section slice, 100 mm macro, showing crust height, crumb structure and topping layer.
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×1024 (2:1) · **Format:** png · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across IG-01, IG-02, IG-04 and IG-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `IG-04` — Low-angle cinematic hero in its environment (chapter atmosphere) (ingredient questions pending: Rosemary oil)

- **File:** `public/assets/pizzas/il-giardino/low-angle.webp`
- **Pizza:** il-giardino
- **Ingredients visible:** House sourdough, San Marzano tomato, Mozzarella, Peppers, Onion, Mushroom, Sweet corn, Olives
- **Camera:** 12-15 deg elevation, 35 mm equivalent, camera at table height, pizza filling the lower two thirds of frame, environment visible behind.
- **Composition:** Centred; see prompt
- **Background / alpha:** in-scene / no
- **Dimensions:** 2560×1440 (16:9) · **Format:** webp · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across IG-01, IG-02, IG-04 and IG-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `IG-05` — Macro crust and topping detail (ingredient questions pending: Rosemary oil)

- **File:** `public/assets/pizzas/il-giardino/macro.webp`
- **Pizza:** il-giardino
- **Ingredients visible:** House sourdough, San Marzano tomato, Mozzarella, Peppers, Onion, Mushroom, Sweet corn, Olives
- **Camera:** Macro, 100 mm, shallow depth of field, 30-40 deg elevation, one detail fills the frame.
- **Composition:** Centred; see prompt
- **Background / alpha:** in-scene / no
- **Dimensions:** 2048×1365 (3:2) · **Format:** webp · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across IG-01, IG-02, IG-04 and IG-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `IG-20` — Top-down, Thin & Crisp crust, transparent (ingredient questions pending: Rosemary oil)

- **File:** `public/assets/pizzas/il-giardino/top-down-thin.png`
- **Pizza:** il-giardino
- **Ingredients visible:** House sourdough, San Marzano tomato, Mozzarella, Peppers, Onion, Mushroom, Sweet corn, Olives
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across IG-01, IG-02, IG-04 and IG-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `IG-21` — Side-profile cross-section, Thin & Crisp crust, transparent (ingredient questions pending: Rosemary oil)

- **File:** `public/assets/pizzas/il-giardino/side-thin.png`
- **Pizza:** il-giardino
- **Ingredients visible:** House sourdough, San Marzano tomato, Mozzarella, Peppers, Onion, Mushroom, Sweet corn, Olives
- **Camera:** 0 deg elevation (true side profile) of a cut cross-section slice, 100 mm macro, showing crust height, crumb structure and topping layer.
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×1024 (2:1) · **Format:** png · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across IG-01, IG-02, IG-04 and IG-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `MDL-IG-baked` — True-3D baked pizza for 360-degree drag rotation (photogrammetry or modelled). Until supplied, the prototype GLB is used and labelled as such.

- **File:** `public/assets/models/pizzas/il-giardino-baked.glb`
- **Pizza:** il-giardino
- **Ingredients visible:** House sourdough, San Marzano tomato, Mozzarella, Peppers, Onion, Mushroom, Sweet corn, Olives
- **Camera:** n/a
- **Composition:** Origin at centre of base, +Y up, 0.30 m diameter (Large), real scale.
- **Background / alpha:** n/a / no
- **Dimensions:** None×None (n/a) · **Format:** glb · **Priority:** P1 · **Batch:** 7 · **Mandatory:** no
- **Consistency:** Must match IG-01 and IG-02 in topping placement

### `SEQ-IG-turntable` — Fallback for MDL: 36-frame turntable sequence (frame-000 to frame-035, 10-degree steps) for drag-to-rotate without a mesh.

- **File:** `public/assets/pizzas/il-giardino/turntable/frame-000.webp`
- **Pizza:** il-giardino
- **Ingredients visible:** House sourdough, San Marzano tomato, Mozzarella, Peppers, Onion, Mushroom, Sweet corn, Olives
- **Camera:** 45 deg elevation, 90 mm equivalent, pizza centred, slight front-to-back depth of field (crust edge nearest camera soft).
- **Composition:** Pizza centred on a fixed pivot, identical framing in every frame, transparent.
- **Background / alpha:** transparent / required
- **Dimensions:** 1536×1536 (1:1) · **Format:** webp · **Priority:** P2 · **Batch:** 7 · **Mandatory:** no
- **Consistency:** Frame 0 must match IG-01

### `QF-01` — Finished pizza at 45 degrees, transparent (chapter hero)

- **File:** `public/assets/pizzas/quattro-formaggi/hero-45.png`
- **Pizza:** quattro-formaggi
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Cheddar, Parmesan, Burrata, Kokum Hot Honey
- **Camera:** 45 deg elevation, 90 mm equivalent, pizza centred, slight front-to-back depth of field (crust edge nearest camera soft).
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across QF-01, QF-02, QF-04 and QF-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `QF-02` — Perfect top-down, transparent (baked state of the exploded view; Half & Half halves are cut from this)

- **File:** `public/assets/pizzas/quattro-formaggi/top-down.png`
- **Pizza:** quattro-formaggi
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Cheddar, Parmesan, Burrata, Kokum Hot Honey
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across QF-01, QF-02, QF-04 and QF-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `QF-03` — Side-profile cross-section, Classic crust, transparent

- **File:** `public/assets/pizzas/quattro-formaggi/side-classic.png`
- **Pizza:** quattro-formaggi
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Cheddar, Parmesan, Burrata, Kokum Hot Honey
- **Camera:** 0 deg elevation (true side profile) of a cut cross-section slice, 100 mm macro, showing crust height, crumb structure and topping layer.
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×1024 (2:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across QF-01, QF-02, QF-04 and QF-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `QF-04` — Low-angle cinematic hero in its environment (chapter atmosphere)

- **File:** `public/assets/pizzas/quattro-formaggi/low-angle.webp`
- **Pizza:** quattro-formaggi
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Cheddar, Parmesan, Burrata, Kokum Hot Honey
- **Camera:** 12-15 deg elevation, 35 mm equivalent, camera at table height, pizza filling the lower two thirds of frame, environment visible behind.
- **Composition:** Centred; see prompt
- **Background / alpha:** in-scene / no
- **Dimensions:** 2560×1440 (16:9) · **Format:** webp · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across QF-01, QF-02, QF-04 and QF-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `QF-05` — Macro crust and topping detail

- **File:** `public/assets/pizzas/quattro-formaggi/macro.webp`
- **Pizza:** quattro-formaggi
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Cheddar, Parmesan, Burrata, Kokum Hot Honey
- **Camera:** Macro, 100 mm, shallow depth of field, 30-40 deg elevation, one detail fills the frame.
- **Composition:** Centred; see prompt
- **Background / alpha:** in-scene / no
- **Dimensions:** 2048×1365 (3:2) · **Format:** webp · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across QF-01, QF-02, QF-04 and QF-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `QF-20` — Top-down, Thin & Crisp crust, transparent

- **File:** `public/assets/pizzas/quattro-formaggi/top-down-thin.png`
- **Pizza:** quattro-formaggi
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Cheddar, Parmesan, Burrata, Kokum Hot Honey
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across QF-01, QF-02, QF-04 and QF-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `QF-21` — Side-profile cross-section, Thin & Crisp crust, transparent

- **File:** `public/assets/pizzas/quattro-formaggi/side-thin.png`
- **Pizza:** quattro-formaggi
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Cheddar, Parmesan, Burrata, Kokum Hot Honey
- **Camera:** 0 deg elevation (true side profile) of a cut cross-section slice, 100 mm macro, showing crust height, crumb structure and topping layer.
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×1024 (2:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across QF-01, QF-02, QF-04 and QF-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `MDL-QF-baked` — True-3D baked pizza for 360-degree drag rotation (photogrammetry or modelled). Until supplied, the prototype GLB is used and labelled as such.

- **File:** `public/assets/models/pizzas/quattro-formaggi-baked.glb`
- **Pizza:** quattro-formaggi
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Cheddar, Parmesan, Burrata, Kokum Hot Honey
- **Camera:** n/a
- **Composition:** Origin at centre of base, +Y up, 0.30 m diameter (Large), real scale.
- **Background / alpha:** n/a / no
- **Dimensions:** None×None (n/a) · **Format:** glb · **Priority:** P1 · **Batch:** 6 · **Mandatory:** no
- **Consistency:** Must match QF-01 and QF-02 in topping placement

### `SEQ-QF-turntable` — Fallback for MDL: 36-frame turntable sequence (frame-000 to frame-035, 10-degree steps) for drag-to-rotate without a mesh.

- **File:** `public/assets/pizzas/quattro-formaggi/turntable/frame-000.webp`
- **Pizza:** quattro-formaggi
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Cheddar, Parmesan, Burrata, Kokum Hot Honey
- **Camera:** 45 deg elevation, 90 mm equivalent, pizza centred, slight front-to-back depth of field (crust edge nearest camera soft).
- **Composition:** Pizza centred on a fixed pivot, identical framing in every frame, transparent.
- **Background / alpha:** transparent / required
- **Dimensions:** 1536×1536 (1:1) · **Format:** webp · **Priority:** P2 · **Batch:** 6 · **Mandatory:** no
- **Consistency:** Frame 0 must match QF-01

### `VID-QF-honey` — Kokum Hot Honey swirl over the baked pizza

- **File:** `public/assets/videos/quattro-formaggi-honey-drizzle.mp4`
- **Pizza:** quattro-formaggi
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Cheddar, Parmesan, Burrata, Kokum Hot Honey
- **Camera:** see prompt
- **Composition:** Locked-off; the pizza must not move between frames so it can be matched to the still assets.
- **Background / alpha:** in-scene / no
- **Dimensions:** 1920×1080 (16:9) · **Format:** mp4 · **Priority:** P1 · **Batch:** 3 · **Mandatory:** no
- **Consistency:** Same pizza and placement as QF-01

### `ZT-01` — Finished pizza at 45 degrees, transparent (chapter hero)

- **File:** `public/assets/pizzas/zucca-e-timo/hero-45.png`
- **Pizza:** zucca-e-timo
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Parmesan, Roasted pumpkin, Caramelised onion, Thyme oil
- **Camera:** 45 deg elevation, 90 mm equivalent, pizza centred, slight front-to-back depth of field (crust edge nearest camera soft).
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across ZT-01, ZT-02, ZT-04 and ZT-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `ZT-02` — Perfect top-down, transparent (baked state of the exploded view; Half & Half halves are cut from this)

- **File:** `public/assets/pizzas/zucca-e-timo/top-down.png`
- **Pizza:** zucca-e-timo
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Parmesan, Roasted pumpkin, Caramelised onion, Thyme oil
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across ZT-01, ZT-02, ZT-04 and ZT-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `ZT-03` — Side-profile cross-section, Classic crust, transparent

- **File:** `public/assets/pizzas/zucca-e-timo/side-classic.png`
- **Pizza:** zucca-e-timo
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Parmesan, Roasted pumpkin, Caramelised onion, Thyme oil
- **Camera:** 0 deg elevation (true side profile) of a cut cross-section slice, 100 mm macro, showing crust height, crumb structure and topping layer.
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×1024 (2:1) · **Format:** png · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across ZT-01, ZT-02, ZT-04 and ZT-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `ZT-04` — Low-angle cinematic hero in its environment (chapter atmosphere)

- **File:** `public/assets/pizzas/zucca-e-timo/low-angle.webp`
- **Pizza:** zucca-e-timo
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Parmesan, Roasted pumpkin, Caramelised onion, Thyme oil
- **Camera:** 12-15 deg elevation, 35 mm equivalent, camera at table height, pizza filling the lower two thirds of frame, environment visible behind.
- **Composition:** Centred; see prompt
- **Background / alpha:** in-scene / no
- **Dimensions:** 2560×1440 (16:9) · **Format:** webp · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across ZT-01, ZT-02, ZT-04 and ZT-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `ZT-05` — Macro crust and topping detail

- **File:** `public/assets/pizzas/zucca-e-timo/macro.webp`
- **Pizza:** zucca-e-timo
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Parmesan, Roasted pumpkin, Caramelised onion, Thyme oil
- **Camera:** Macro, 100 mm, shallow depth of field, 30-40 deg elevation, one detail fills the frame.
- **Composition:** Centred; see prompt
- **Background / alpha:** in-scene / no
- **Dimensions:** 2048×1365 (3:2) · **Format:** webp · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across ZT-01, ZT-02, ZT-04 and ZT-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `ZT-20` — Top-down, Thin & Crisp crust, transparent

- **File:** `public/assets/pizzas/zucca-e-timo/top-down-thin.png`
- **Pizza:** zucca-e-timo
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Parmesan, Roasted pumpkin, Caramelised onion, Thyme oil
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across ZT-01, ZT-02, ZT-04 and ZT-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `ZT-21` — Side-profile cross-section, Thin & Crisp crust, transparent

- **File:** `public/assets/pizzas/zucca-e-timo/side-thin.png`
- **Pizza:** zucca-e-timo
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Parmesan, Roasted pumpkin, Caramelised onion, Thyme oil
- **Camera:** 0 deg elevation (true side profile) of a cut cross-section slice, 100 mm macro, showing crust height, crumb structure and topping layer.
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×1024 (2:1) · **Format:** png · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across ZT-01, ZT-02, ZT-04 and ZT-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `MDL-ZT-baked` — True-3D baked pizza for 360-degree drag rotation (photogrammetry or modelled). Until supplied, the prototype GLB is used and labelled as such.

- **File:** `public/assets/models/pizzas/zucca-e-timo-baked.glb`
- **Pizza:** zucca-e-timo
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Parmesan, Roasted pumpkin, Caramelised onion, Thyme oil
- **Camera:** n/a
- **Composition:** Origin at centre of base, +Y up, 0.30 m diameter (Large), real scale.
- **Background / alpha:** n/a / no
- **Dimensions:** None×None (n/a) · **Format:** glb · **Priority:** P1 · **Batch:** 7 · **Mandatory:** no
- **Consistency:** Must match ZT-01 and ZT-02 in topping placement

### `SEQ-ZT-turntable` — Fallback for MDL: 36-frame turntable sequence (frame-000 to frame-035, 10-degree steps) for drag-to-rotate without a mesh.

- **File:** `public/assets/pizzas/zucca-e-timo/turntable/frame-000.webp`
- **Pizza:** zucca-e-timo
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Parmesan, Roasted pumpkin, Caramelised onion, Thyme oil
- **Camera:** 45 deg elevation, 90 mm equivalent, pizza centred, slight front-to-back depth of field (crust edge nearest camera soft).
- **Composition:** Pizza centred on a fixed pivot, identical framing in every frame, transparent.
- **Background / alpha:** transparent / required
- **Dimensions:** 1536×1536 (1:1) · **Format:** webp · **Priority:** P2 · **Batch:** 7 · **Mandatory:** no
- **Consistency:** Frame 0 must match ZT-01

### `DP-01` — Finished pizza at 45 degrees, transparent (chapter hero) (ingredient questions pending: San Marzano tomato)

- **File:** `public/assets/pizzas/diavola-piccante/hero-45.png`
- **Pizza:** diavola-piccante
- **Ingredients visible:** House sourdough, Mozzarella, Jalapeño, Fire-roasted peppers, Pickled chilli, House chilli oil
- **Camera:** 45 deg elevation, 90 mm equivalent, pizza centred, slight front-to-back depth of field (crust edge nearest camera soft).
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across DP-01, DP-02, DP-04 and DP-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `DP-02` — Perfect top-down, transparent (baked state of the exploded view; Half & Half halves are cut from this) (ingredient questions pending: San Marzano tomato)

- **File:** `public/assets/pizzas/diavola-piccante/top-down.png`
- **Pizza:** diavola-piccante
- **Ingredients visible:** House sourdough, Mozzarella, Jalapeño, Fire-roasted peppers, Pickled chilli, House chilli oil
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across DP-01, DP-02, DP-04 and DP-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `DP-03` — Side-profile cross-section, Classic crust, transparent (ingredient questions pending: San Marzano tomato)

- **File:** `public/assets/pizzas/diavola-piccante/side-classic.png`
- **Pizza:** diavola-piccante
- **Ingredients visible:** House sourdough, Mozzarella, Jalapeño, Fire-roasted peppers, Pickled chilli, House chilli oil
- **Camera:** 0 deg elevation (true side profile) of a cut cross-section slice, 100 mm macro, showing crust height, crumb structure and topping layer.
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×1024 (2:1) · **Format:** png · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across DP-01, DP-02, DP-04 and DP-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `DP-04` — Low-angle cinematic hero in its environment (chapter atmosphere) (ingredient questions pending: San Marzano tomato)

- **File:** `public/assets/pizzas/diavola-piccante/low-angle.webp`
- **Pizza:** diavola-piccante
- **Ingredients visible:** House sourdough, Mozzarella, Jalapeño, Fire-roasted peppers, Pickled chilli, House chilli oil
- **Camera:** 12-15 deg elevation, 35 mm equivalent, camera at table height, pizza filling the lower two thirds of frame, environment visible behind.
- **Composition:** Centred; see prompt
- **Background / alpha:** in-scene / no
- **Dimensions:** 2560×1440 (16:9) · **Format:** webp · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across DP-01, DP-02, DP-04 and DP-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `DP-05` — Macro crust and topping detail (ingredient questions pending: San Marzano tomato)

- **File:** `public/assets/pizzas/diavola-piccante/macro.webp`
- **Pizza:** diavola-piccante
- **Ingredients visible:** House sourdough, Mozzarella, Jalapeño, Fire-roasted peppers, Pickled chilli, House chilli oil
- **Camera:** Macro, 100 mm, shallow depth of field, 30-40 deg elevation, one detail fills the frame.
- **Composition:** Centred; see prompt
- **Background / alpha:** in-scene / no
- **Dimensions:** 2048×1365 (3:2) · **Format:** webp · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across DP-01, DP-02, DP-04 and DP-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `DP-20` — Top-down, Thin & Crisp crust, transparent (ingredient questions pending: San Marzano tomato)

- **File:** `public/assets/pizzas/diavola-piccante/top-down-thin.png`
- **Pizza:** diavola-piccante
- **Ingredients visible:** House sourdough, Mozzarella, Jalapeño, Fire-roasted peppers, Pickled chilli, House chilli oil
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across DP-01, DP-02, DP-04 and DP-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `DP-21` — Side-profile cross-section, Thin & Crisp crust, transparent (ingredient questions pending: San Marzano tomato)

- **File:** `public/assets/pizzas/diavola-piccante/side-thin.png`
- **Pizza:** diavola-piccante
- **Ingredients visible:** House sourdough, Mozzarella, Jalapeño, Fire-roasted peppers, Pickled chilli, House chilli oil
- **Camera:** 0 deg elevation (true side profile) of a cut cross-section slice, 100 mm macro, showing crust height, crumb structure and topping layer.
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×1024 (2:1) · **Format:** png · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across DP-01, DP-02, DP-04 and DP-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `MDL-DP-baked` — True-3D baked pizza for 360-degree drag rotation (photogrammetry or modelled). Until supplied, the prototype GLB is used and labelled as such.

- **File:** `public/assets/models/pizzas/diavola-piccante-baked.glb`
- **Pizza:** diavola-piccante
- **Ingredients visible:** House sourdough, Mozzarella, Jalapeño, Fire-roasted peppers, Pickled chilli, House chilli oil
- **Camera:** n/a
- **Composition:** Origin at centre of base, +Y up, 0.30 m diameter (Large), real scale.
- **Background / alpha:** n/a / no
- **Dimensions:** None×None (n/a) · **Format:** glb · **Priority:** P1 · **Batch:** 7 · **Mandatory:** no
- **Consistency:** Must match DP-01 and DP-02 in topping placement

### `SEQ-DP-turntable` — Fallback for MDL: 36-frame turntable sequence (frame-000 to frame-035, 10-degree steps) for drag-to-rotate without a mesh.

- **File:** `public/assets/pizzas/diavola-piccante/turntable/frame-000.webp`
- **Pizza:** diavola-piccante
- **Ingredients visible:** House sourdough, Mozzarella, Jalapeño, Fire-roasted peppers, Pickled chilli, House chilli oil
- **Camera:** 45 deg elevation, 90 mm equivalent, pizza centred, slight front-to-back depth of field (crust edge nearest camera soft).
- **Composition:** Pizza centred on a fixed pivot, identical framing in every frame, transparent.
- **Background / alpha:** transparent / required
- **Dimensions:** 1536×1536 (1:1) · **Format:** webp · **Priority:** P2 · **Batch:** 7 · **Mandatory:** no
- **Consistency:** Frame 0 must match DP-01

### `VID-DP-chilli-oil` — Slow-motion house chilli oil drizzle

- **File:** `public/assets/videos/diavola-chilli-oil-drizzle.mp4`
- **Pizza:** diavola-piccante
- **Ingredients visible:** House sourdough, Mozzarella, Jalapeño, Fire-roasted peppers, Pickled chilli, House chilli oil
- **Camera:** see prompt
- **Composition:** Locked-off; the pizza must not move between frames so it can be matched to the still assets.
- **Background / alpha:** in-scene / no
- **Dimensions:** 1920×1080 (16:9) · **Format:** mp4 · **Priority:** P2 · **Batch:** 4 · **Mandatory:** no
- **Consistency:** Same pizza and placement as DP-01

### `FT-01` — Finished pizza at 45 degrees, transparent (chapter hero) (ingredient questions pending: Garlic cream, Rosemary oil)

- **File:** `public/assets/pizzas/funghi-al-tartufo/hero-45.png`
- **Pizza:** funghi-al-tartufo
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Parmesan, Mixed mushrooms, Truffle oil
- **Camera:** 45 deg elevation, 90 mm equivalent, pizza centred, slight front-to-back depth of field (crust edge nearest camera soft).
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across FT-01, FT-02, FT-04 and FT-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `FT-02` — Perfect top-down, transparent (baked state of the exploded view; Half & Half halves are cut from this) (ingredient questions pending: Garlic cream, Rosemary oil)

- **File:** `public/assets/pizzas/funghi-al-tartufo/top-down.png`
- **Pizza:** funghi-al-tartufo
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Parmesan, Mixed mushrooms, Truffle oil
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across FT-01, FT-02, FT-04 and FT-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `FT-03` — Side-profile cross-section, Classic crust, transparent (ingredient questions pending: Garlic cream, Rosemary oil)

- **File:** `public/assets/pizzas/funghi-al-tartufo/side-classic.png`
- **Pizza:** funghi-al-tartufo
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Parmesan, Mixed mushrooms, Truffle oil
- **Camera:** 0 deg elevation (true side profile) of a cut cross-section slice, 100 mm macro, showing crust height, crumb structure and topping layer.
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×1024 (2:1) · **Format:** png · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across FT-01, FT-02, FT-04 and FT-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `FT-04` — Low-angle cinematic hero in its environment (chapter atmosphere) (ingredient questions pending: Garlic cream, Rosemary oil)

- **File:** `public/assets/pizzas/funghi-al-tartufo/low-angle.webp`
- **Pizza:** funghi-al-tartufo
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Parmesan, Mixed mushrooms, Truffle oil
- **Camera:** 12-15 deg elevation, 35 mm equivalent, camera at table height, pizza filling the lower two thirds of frame, environment visible behind.
- **Composition:** Centred; see prompt
- **Background / alpha:** in-scene / no
- **Dimensions:** 2560×1440 (16:9) · **Format:** webp · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across FT-01, FT-02, FT-04 and FT-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `FT-05` — Macro crust and topping detail (ingredient questions pending: Garlic cream, Rosemary oil)

- **File:** `public/assets/pizzas/funghi-al-tartufo/macro.webp`
- **Pizza:** funghi-al-tartufo
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Parmesan, Mixed mushrooms, Truffle oil
- **Camera:** Macro, 100 mm, shallow depth of field, 30-40 deg elevation, one detail fills the frame.
- **Composition:** Centred; see prompt
- **Background / alpha:** in-scene / no
- **Dimensions:** 2048×1365 (3:2) · **Format:** webp · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across FT-01, FT-02, FT-04 and FT-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `FT-20` — Top-down, Thin & Crisp crust, transparent (ingredient questions pending: Garlic cream, Rosemary oil)

- **File:** `public/assets/pizzas/funghi-al-tartufo/top-down-thin.png`
- **Pizza:** funghi-al-tartufo
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Parmesan, Mixed mushrooms, Truffle oil
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across FT-01, FT-02, FT-04 and FT-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `FT-21` — Side-profile cross-section, Thin & Crisp crust, transparent (ingredient questions pending: Garlic cream, Rosemary oil)

- **File:** `public/assets/pizzas/funghi-al-tartufo/side-thin.png`
- **Pizza:** funghi-al-tartufo
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Parmesan, Mixed mushrooms, Truffle oil
- **Camera:** 0 deg elevation (true side profile) of a cut cross-section slice, 100 mm macro, showing crust height, crumb structure and topping layer.
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×1024 (2:1) · **Format:** png · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across FT-01, FT-02, FT-04 and FT-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `MDL-FT-baked` — True-3D baked pizza for 360-degree drag rotation (photogrammetry or modelled). Until supplied, the prototype GLB is used and labelled as such.

- **File:** `public/assets/models/pizzas/funghi-al-tartufo-baked.glb`
- **Pizza:** funghi-al-tartufo
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Parmesan, Mixed mushrooms, Truffle oil
- **Camera:** n/a
- **Composition:** Origin at centre of base, +Y up, 0.30 m diameter (Large), real scale.
- **Background / alpha:** n/a / no
- **Dimensions:** None×None (n/a) · **Format:** glb · **Priority:** P1 · **Batch:** 7 · **Mandatory:** no
- **Consistency:** Must match FT-01 and FT-02 in topping placement

### `SEQ-FT-turntable` — Fallback for MDL: 36-frame turntable sequence (frame-000 to frame-035, 10-degree steps) for drag-to-rotate without a mesh.

- **File:** `public/assets/pizzas/funghi-al-tartufo/turntable/frame-000.webp`
- **Pizza:** funghi-al-tartufo
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Parmesan, Mixed mushrooms, Truffle oil
- **Camera:** 45 deg elevation, 90 mm equivalent, pizza centred, slight front-to-back depth of field (crust edge nearest camera soft).
- **Composition:** Pizza centred on a fixed pivot, identical framing in every frame, transparent.
- **Background / alpha:** transparent / required
- **Dimensions:** 1536×1536 (1:1) · **Format:** webp · **Priority:** P2 · **Batch:** 7 · **Mandatory:** no
- **Consistency:** Frame 0 must match FT-01

### `BP-01` — Finished pizza at 45 degrees, transparent (chapter hero)

- **File:** `public/assets/pizzas/burrata-e-pesto/hero-45.png`
- **Pizza:** burrata-e-pesto
- **Ingredients visible:** House sourdough, Basil pesto, Mozzarella, Cherry tomatoes, Burrata
- **Camera:** 45 deg elevation, 90 mm equivalent, pizza centred, slight front-to-back depth of field (crust edge nearest camera soft).
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across BP-01, BP-02, BP-04 and BP-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `BP-02` — Perfect top-down, transparent (baked state of the exploded view; Half & Half halves are cut from this)

- **File:** `public/assets/pizzas/burrata-e-pesto/top-down.png`
- **Pizza:** burrata-e-pesto
- **Ingredients visible:** House sourdough, Basil pesto, Mozzarella, Cherry tomatoes, Burrata
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across BP-01, BP-02, BP-04 and BP-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `BP-03` — Side-profile cross-section, Classic crust, transparent

- **File:** `public/assets/pizzas/burrata-e-pesto/side-classic.png`
- **Pizza:** burrata-e-pesto
- **Ingredients visible:** House sourdough, Basil pesto, Mozzarella, Cherry tomatoes, Burrata
- **Camera:** 0 deg elevation (true side profile) of a cut cross-section slice, 100 mm macro, showing crust height, crumb structure and topping layer.
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×1024 (2:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across BP-01, BP-02, BP-04 and BP-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `BP-04` — Low-angle cinematic hero in its environment (chapter atmosphere)

- **File:** `public/assets/pizzas/burrata-e-pesto/low-angle.webp`
- **Pizza:** burrata-e-pesto
- **Ingredients visible:** House sourdough, Basil pesto, Mozzarella, Cherry tomatoes, Burrata
- **Camera:** 12-15 deg elevation, 35 mm equivalent, camera at table height, pizza filling the lower two thirds of frame, environment visible behind.
- **Composition:** Centred; see prompt
- **Background / alpha:** in-scene / no
- **Dimensions:** 2560×1440 (16:9) · **Format:** webp · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across BP-01, BP-02, BP-04 and BP-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `BP-05` — Macro crust and topping detail

- **File:** `public/assets/pizzas/burrata-e-pesto/macro.webp`
- **Pizza:** burrata-e-pesto
- **Ingredients visible:** House sourdough, Basil pesto, Mozzarella, Cherry tomatoes, Burrata
- **Camera:** Macro, 100 mm, shallow depth of field, 30-40 deg elevation, one detail fills the frame.
- **Composition:** Centred; see prompt
- **Background / alpha:** in-scene / no
- **Dimensions:** 2048×1365 (3:2) · **Format:** webp · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across BP-01, BP-02, BP-04 and BP-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `BP-20` — Top-down, Thin & Crisp crust, transparent

- **File:** `public/assets/pizzas/burrata-e-pesto/top-down-thin.png`
- **Pizza:** burrata-e-pesto
- **Ingredients visible:** House sourdough, Basil pesto, Mozzarella, Cherry tomatoes, Burrata
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across BP-01, BP-02, BP-04 and BP-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `BP-21` — Side-profile cross-section, Thin & Crisp crust, transparent

- **File:** `public/assets/pizzas/burrata-e-pesto/side-thin.png`
- **Pizza:** burrata-e-pesto
- **Ingredients visible:** House sourdough, Basil pesto, Mozzarella, Cherry tomatoes, Burrata
- **Camera:** 0 deg elevation (true side profile) of a cut cross-section slice, 100 mm macro, showing crust height, crumb structure and topping layer.
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×1024 (2:1) · **Format:** png · **Priority:** P1 · **Batch:** 3 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across BP-01, BP-02, BP-04 and BP-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `MDL-BP-baked` — True-3D baked pizza for 360-degree drag rotation (photogrammetry or modelled). Until supplied, the prototype GLB is used and labelled as such.

- **File:** `public/assets/models/pizzas/burrata-e-pesto-baked.glb`
- **Pizza:** burrata-e-pesto
- **Ingredients visible:** House sourdough, Basil pesto, Mozzarella, Cherry tomatoes, Burrata
- **Camera:** n/a
- **Composition:** Origin at centre of base, +Y up, 0.30 m diameter (Large), real scale.
- **Background / alpha:** n/a / no
- **Dimensions:** None×None (n/a) · **Format:** glb · **Priority:** P1 · **Batch:** 6 · **Mandatory:** no
- **Consistency:** Must match BP-01 and BP-02 in topping placement

### `SEQ-BP-turntable` — Fallback for MDL: 36-frame turntable sequence (frame-000 to frame-035, 10-degree steps) for drag-to-rotate without a mesh.

- **File:** `public/assets/pizzas/burrata-e-pesto/turntable/frame-000.webp`
- **Pizza:** burrata-e-pesto
- **Ingredients visible:** House sourdough, Basil pesto, Mozzarella, Cherry tomatoes, Burrata
- **Camera:** 45 deg elevation, 90 mm equivalent, pizza centred, slight front-to-back depth of field (crust edge nearest camera soft).
- **Composition:** Pizza centred on a fixed pivot, identical framing in every frame, transparent.
- **Background / alpha:** transparent / required
- **Dimensions:** 1536×1536 (1:1) · **Format:** webp · **Priority:** P2 · **Batch:** 6 · **Mandatory:** no
- **Consistency:** Frame 0 must match BP-01

### `VID-BP-burrata-tear` — The burrata reveal: whole burrata lowered onto the baked pizza, then torn open (signature cinematic moment)

- **File:** `public/assets/videos/burrata-e-pesto-burrata-tear.mp4`
- **Pizza:** burrata-e-pesto
- **Ingredients visible:** House sourdough, Basil pesto, Mozzarella, Cherry tomatoes, Burrata
- **Camera:** see prompt
- **Composition:** Locked-off; the pizza must not move between frames so it can be matched to the still assets.
- **Background / alpha:** in-scene / no
- **Dimensions:** 1920×1080 (16:9) · **Format:** mp4 · **Priority:** P1 · **Batch:** 3 · **Mandatory:** no
- **Consistency:** Same pizza and placement as BP-01

### `PR-01` — Finished pizza at 45 degrees, transparent (chapter hero)

- **File:** `public/assets/pizzas/patate-e-rosmarino/hero-45.png`
- **Pizza:** patate-e-rosmarino
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Parmesan, Thin-sliced potato, Rosemary oil
- **Camera:** 45 deg elevation, 90 mm equivalent, pizza centred, slight front-to-back depth of field (crust edge nearest camera soft).
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across PR-01, PR-02, PR-04 and PR-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `PR-02` — Perfect top-down, transparent (baked state of the exploded view; Half & Half halves are cut from this)

- **File:** `public/assets/pizzas/patate-e-rosmarino/top-down.png`
- **Pizza:** patate-e-rosmarino
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Parmesan, Thin-sliced potato, Rosemary oil
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across PR-01, PR-02, PR-04 and PR-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `PR-03` — Side-profile cross-section, Classic crust, transparent

- **File:** `public/assets/pizzas/patate-e-rosmarino/side-classic.png`
- **Pizza:** patate-e-rosmarino
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Parmesan, Thin-sliced potato, Rosemary oil
- **Camera:** 0 deg elevation (true side profile) of a cut cross-section slice, 100 mm macro, showing crust height, crumb structure and topping layer.
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×1024 (2:1) · **Format:** png · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across PR-01, PR-02, PR-04 and PR-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `PR-04` — Low-angle cinematic hero in its environment (chapter atmosphere)

- **File:** `public/assets/pizzas/patate-e-rosmarino/low-angle.webp`
- **Pizza:** patate-e-rosmarino
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Parmesan, Thin-sliced potato, Rosemary oil
- **Camera:** 12-15 deg elevation, 35 mm equivalent, camera at table height, pizza filling the lower two thirds of frame, environment visible behind.
- **Composition:** Centred; see prompt
- **Background / alpha:** in-scene / no
- **Dimensions:** 2560×1440 (16:9) · **Format:** webp · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across PR-01, PR-02, PR-04 and PR-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `PR-05` — Macro crust and topping detail

- **File:** `public/assets/pizzas/patate-e-rosmarino/macro.webp`
- **Pizza:** patate-e-rosmarino
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Parmesan, Thin-sliced potato, Rosemary oil
- **Camera:** Macro, 100 mm, shallow depth of field, 30-40 deg elevation, one detail fills the frame.
- **Composition:** Centred; see prompt
- **Background / alpha:** in-scene / no
- **Dimensions:** 2048×1365 (3:2) · **Format:** webp · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across PR-01, PR-02, PR-04 and PR-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `PR-20` — Top-down, Thin & Crisp crust, transparent

- **File:** `public/assets/pizzas/patate-e-rosmarino/top-down-thin.png`
- **Pizza:** patate-e-rosmarino
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Parmesan, Thin-sliced potato, Rosemary oil
- **Camera:** Exactly top-down (90 deg), lens centred on the pizza, 50 mm equivalent, no perspective tilt.
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×2048 (1:1) · **Format:** png · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across PR-01, PR-02, PR-04 and PR-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `PR-21` — Side-profile cross-section, Thin & Crisp crust, transparent

- **File:** `public/assets/pizzas/patate-e-rosmarino/side-thin.png`
- **Pizza:** patate-e-rosmarino
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Parmesan, Thin-sliced potato, Rosemary oil
- **Camera:** 0 deg elevation (true side profile) of a cut cross-section slice, 100 mm macro, showing crust height, crumb structure and topping layer.
- **Composition:** Centred; see prompt
- **Background / alpha:** transparent / required
- **Dimensions:** 2048×1024 (2:1) · **Format:** png · **Priority:** P1 · **Batch:** 4 · **Mandatory:** yes
- **Consistency:** Same pizza, same topping placement and same bake colour across PR-01, PR-02, PR-04 and PR-05; Shared lighting canon; Diameter reads as a 12-inch Large on ENV-02

### `MDL-PR-baked` — True-3D baked pizza for 360-degree drag rotation (photogrammetry or modelled). Until supplied, the prototype GLB is used and labelled as such.

- **File:** `public/assets/models/pizzas/patate-e-rosmarino-baked.glb`
- **Pizza:** patate-e-rosmarino
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Parmesan, Thin-sliced potato, Rosemary oil
- **Camera:** n/a
- **Composition:** Origin at centre of base, +Y up, 0.30 m diameter (Large), real scale.
- **Background / alpha:** n/a / no
- **Dimensions:** None×None (n/a) · **Format:** glb · **Priority:** P1 · **Batch:** 7 · **Mandatory:** no
- **Consistency:** Must match PR-01 and PR-02 in topping placement

### `SEQ-PR-turntable` — Fallback for MDL: 36-frame turntable sequence (frame-000 to frame-035, 10-degree steps) for drag-to-rotate without a mesh.

- **File:** `public/assets/pizzas/patate-e-rosmarino/turntable/frame-000.webp`
- **Pizza:** patate-e-rosmarino
- **Ingredients visible:** House sourdough, Garlic cream, Mozzarella, Parmesan, Thin-sliced potato, Rosemary oil
- **Camera:** 45 deg elevation, 90 mm equivalent, pizza centred, slight front-to-back depth of field (crust edge nearest camera soft).
- **Composition:** Pizza centred on a fixed pivot, identical framing in every frame, transparent.
- **Background / alpha:** transparent / required
- **Dimensions:** 1536×1536 (1:1) · **Format:** webp · **Priority:** P2 · **Batch:** 7 · **Mandatory:** no
- **Consistency:** Frame 0 must match PR-01

