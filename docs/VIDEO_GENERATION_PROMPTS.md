# VIDEO GENERATION PROMPTS — SoBo Patty

Video is used only where real food motion beats simulation: the burrata tear, the honey swirl, the chilli-oil drizzle and the final slice lift. Every clip is locked-off (no camera movement) so it can be matched to the still assets, 1920×1080, 24-30 fps, 5-10 s, delivered as H.264 MP4 (plus WebM if possible), no audio track. Hands may appear only at the frame edge, never faces. Same lighting canon as the stills.

### `VID-MC-slice-lift` — The final bite: a slice lifted from the pizza with a cheese pull (closing sequence)

**File:** `public/assets/videos/final-bite-slice-lift.mp4` · 1920×1080 · mp4 · P1 · Batch 2

**Prompt**

```
Cinematic video, 8 s, 30 fps, camera at 20 degrees elevation, 50 mm: a single slice of baked Margherita Classica is lifted slowly from the whole pizza by a hand shown only at the lower edge, fior di latte stretching in long strands, basil leaf on the slice, steam, warm window light from upper-left. Slow motion 50%. Ends with the slice held still.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, camera shake, jump cuts, music, faces
```

### `VID-MC-assembly` — Optional reference for the assembly animation: sauce spread, cheese, basil, oil, in one locked-off top-down take

**File:** `public/assets/videos/margherita-assembly.mp4` · 1920×1080 · mp4 · P2 · Batch 2

**Prompt**

```
Top-down locked-off video, 20 s: hands spread San Marzano sauce in a spiral on a stretched sourdough base, place torn fior di latte, scatter basil, drizzle olive oil. Flour-dusted wood surface. Same lighting canon.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, camera shake, jump cuts, music, faces
```

### `VID-QF-honey` — Kokum Hot Honey swirl over the baked pizza

**File:** `public/assets/videos/quattro-formaggi-honey-drizzle.mp4` · 1920×1080 · mp4 · P1 · Batch 3

**Prompt**

```
Cinematic macro video, 6 s, locked-off top-down-ish (70 degrees): thick amber chilli honey drizzled in a slow spiral from a wooden dipper over a baked four-cheese pizza, chilli flakes visible in the honey. Dipper enters from the top edge only. Slow motion.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, camera shake, jump cuts, music, faces
```

### `VID-BP-burrata-tear` — The burrata reveal: whole burrata lowered onto the baked pizza, then torn open (signature cinematic moment)

**File:** `public/assets/videos/burrata-e-pesto-burrata-tear.mp4` · 1920×1080 · mp4 · P1 · Batch 3

**Prompt**

```
Cinematic macro video, 6-8 s, 30 fps, locked-off camera at 35 degrees: a whole burrata rests in the centre of a baked Burrata e Pesto pizza; two hands (shown only from the wrists, out of focus) gently tear it open and withdraw; creamy stracciatella spills slowly. Same lighting canon, warm, shallow depth of field, slow motion 50%.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, camera shake, jump cuts, music, faces
```

### `VID-DP-chilli-oil` — Slow-motion house chilli oil drizzle

**File:** `public/assets/videos/diavola-chilli-oil-drizzle.mp4` · 1920×1080 · mp4 · P2 · Batch 4

**Prompt**

```
Cinematic macro video, 5 s, 45 degrees: deep red chilli oil drizzled slowly from a small glass bottle onto a baked Diavola Piccante, flakes visible, ember glow in the background. Bottle enters from the top edge only. Slow motion.
```

**Negative prompt**

```
cartoon, illustration, 3D render look, CGI, plastic, waxy or rubbery cheese, oversaturated, neon, HDR halo, lens flare, pepperoni, salami, ham, chicken, meat, egg, anchovy, hands, cutlery, text, watermark, logo, extra pizzas, duplicated toppings, deep dish, thick American crust, perfectly circular machine-made crust, square pizza, blurry, deformed, melted-together toppings, stock-photo look, camera shake, jump cuts, music, faces
```


## Not requested as video

Dough rotation, sauce spread, ingredient descent, crust switch, size change and Half & Half are animated in code from the still layers. Oven flames use `ENV-05` with a shader flicker, not a video, unless a loop is offered.

