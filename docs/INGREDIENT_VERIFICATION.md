# INGREDIENT VERIFICATION REPORT

**Source of truth:** `SOBO Patty - Menu Engineering.xlsx`, sheet *Menu*, section *01 — Signature Pizzas · Sourdough or Neapolitan*, read 11 Dec 2026. Cross-checked against sheet *Menu Engine* (cross-utilisation table) and section *08 — Olii della Casa* (finishing oils). The workbook itself is internal and is **not** committed to this repository.

**Rule applied:** a visual may show only what the customer-facing *Description* column states, plus what a *Kitchen Note* makes explicit for that pizza. Kitchen notes, placeholder roles (Hero product, High Margin Item, etc.), food-cost and daypart data never appear on the site.

## Collection facts (from the section header)

| Fact | Workbook text | Used on site as |
|---|---|---|
| Crusts | "Classic or Thin & Crisp crust, same price" | "Two expressions. One dough." / "Choose your crust. Same price." |
| Thin crust definition | Kitchen rule 2: "Thin crust = lighter ball, rolled and docked" | Crust section copy: "rolled and docked" (no fermentation times stated anywhere, so none shown) |
| Sizes | "Regular 9" / Large 12"" | Size selector with true 3:4 diameter ratio |
| Half & half | "Half & half on Large" | "The perfect half", Large only |
| Diet | Every item marked Veg | Vegetarian indicator on every chapter |
| Location | Menu Presentation Index: Belgaum, Karnataka | Footer only, if the client confirms contact details |

## Per-pizza verification

Legend: ✓ confirmed by Description · ✓K confirmed by Kitchen Note · ? needs confirmation · ✗ not in the workbook (not to be shown)

### 01 Margherita Classica — Low
| Layer | Status | Note |
|---|---|---|
| House sourdough | ✓ | |
| San Marzano tomato | ✓ | |
| Fior di latte | ✓ | Menu Engine says "Mozzarella: all pizzas, one cheese blend". Visual follows the Description: torn fior di latte in white pools. (See Q6.) |
| Hand-torn basil | ✓ | |
| Extra virgin olive oil | ✓ | |
| Olio al Rosmarino | ✓K | Kitchen note: "Finish with Olio al Rosmarino." Also named in the oil's own description. Shown as a finishing layer. |

### 02 Il Giardino — Low
| Layer | Status | Note |
|---|---|---|
| House sourdough, San Marzano sauce, mozzarella | ✓ | |
| Peppers | ? colour | Not specified. Prior concept art shows red and yellow. (Q5) |
| Onion | ? type | Not specified. Prior art shows red onion. (Q5) |
| Mushroom | ✓ | Variety unspecified; "button" assumed for the visual. (Q4) |
| Sweet corn, olives | ✓ / ? olive type | Black vs green not specified. (Q5) |
| Olio al Rosmarino | ? | **Conflict.** Not in the Description or Kitchen Note, but the Olio al Rosmarino description (row 57) says it is "a finish for the Margherita, Il Giardino and Funghi al Tartufo". The prior `menu.json` added it. Held back until confirmed. (Q2) |

### 03 Quattro Formaggi — Low
| Layer | Status | Note |
|---|---|---|
| White garlic-cream base | ✓ | Menu Engine confirms this is the garlic-parmesan cream. |
| Mozzarella, cheddar, parmesan, burrata | ✓ | Four cheeses must each be identifiable in the exploded view. |
| Kokum Hot Honey, after the bake | ✓ | Spice stays **Low** as the workbook states, although the honey itself is listed Medium in section 07. Displayed as Low. |

### 04 Zucca e Timo — Low
| Layer | Status | Note |
|---|---|---|
| White base | ✓ | Menu Engine lists Zucca e Timo under garlic-parmesan cream, so the white base is that cream. |
| Roasted pumpkin, caramelised onion, mozzarella, parmesan | ✓ | |
| Thyme oil (Olio al Timo) | ✓ ✓K | |

### 05 Diavola Piccante — High
| Layer | Status | Note |
|---|---|---|
| House sourdough, mozzarella | ✓ | |
| Jalapeño, fire-roasted peppers, pickled chilli | ✓ | |
| House chilli oil (Olio Piccante) | ✓ ✓K | |
| Sauce base | ✓ San Marzano | Confirmed 14 Dec 2026: the client generated the hero from the tomato-base prompt (7A), not the white-base one (7B). `menu.json` now carries `sauce-san-marzano` for this pizza. (Q1, closed) |
| Kokum Hot Honey | ✗ (probably) | The honey's description (row 47) says "the signature drizzle for crusts, Quattro Formaggi and the Diavola", but the Diavola Piccante description names chilli oil, and the honey version is a separate item (Miele Piccante Teglia, "Diavola toppings plus the Kokum Hot Honey"). Not shown unless you say otherwise. (Q1) |
| Pepperoni / salami / any meat | ✗ | Never. |

### 06 Funghi al Tartufo — Low
| Layer | Status | Note |
|---|---|---|
| White base | ? which | Menu Engine's garlic-parmesan cream list names Quattro Formaggi, Zucca e Timo and Patate e Rosmarino only. Funghi's "white base" could be the same cream or something else. Visual currently assumes the cream. (Q3) |
| Mixed mushrooms | ✓ ? varieties | Varieties not stated. No fresh truffle shavings will be shown. (Q4) |
| Mozzarella, parmesan | ✓ | |
| Truffle oil (Olio al Tartufo), at the pass | ✓ ✓K | |
| Olio al Rosmarino | ? | Same conflict as Il Giardino: named in the rosemary oil's description, but the kitchen note says "Finish with Olio al Tartufo". Not shown unless confirmed. (Q2) |

### 07 Burrata e Pesto — Low
| Layer | Status | Note |
|---|---|---|
| Basil pesto (base), cherry tomatoes, mozzarella | ✓ | |
| Whole burrata, torn open after the bake | ✓ | The signature reveal. No tomato sauce under the pesto. |

### 08 Patate e Rosmarino — Low
| Layer | Status | Note |
|---|---|---|
| Thin-sliced potato, garlic cream, mozzarella, parmesan | ✓ | Garlic cream confirmed by Menu Engine. |
| Rosemary oil (Olio al Rosmarino) | ✓ | |

## Ingredients shared across the collection (for the Ingredient Atelier)

Built only from the eight descriptions above. Rosemary oil's membership for Il Giardino and Funghi is pending Q2.

| Ingredient | Pizzas |
|---|---|
| House sourdough | all eight |
| San Marzano tomato / sauce | Margherita Classica, Il Giardino (Diavola pending Q1) |
| Garlic cream (white base) | Quattro Formaggi, Zucca e Timo, Patate e Rosmarino (Funghi pending Q3) |
| Basil pesto | Burrata e Pesto |
| Fior di latte | Margherita Classica |
| Mozzarella | all except Margherita Classica |
| Parmesan | Quattro Formaggi, Zucca e Timo, Funghi al Tartufo, Patate e Rosmarino |
| Burrata | Quattro Formaggi (torn pieces), Burrata e Pesto (whole) |
| Kokum Hot Honey | Quattro Formaggi |
| Truffle oil | Funghi al Tartufo |
| House chilli oil | Diavola Piccante |
| Rosemary oil | Margherita Classica, Patate e Rosmarino (+ Il Giardino, Funghi pending Q2) |
| Thyme oil | Zucca e Timo |

## Open questions (blocking for the pizzas named)

1. ~~**Diavola Piccante base.**~~ Closed 14 Dec 2026: San Marzano, by the client's choice of hero prompt. Still open from Q1: does the Diavola Piccante (not the Teglia) ever get Kokum Hot Honey? Not shown.
2. **Rosemary oil on Il Giardino and Funghi al Tartufo.** The oil's description says yes; those pizzas' own rows do not. *(Blocks the Atelier membership and the two pizzas' finishing layers.)*
3. **Funghi al Tartufo white base.** Garlic-parmesan cream, or something else? *(Blocks batch 4 — Funghi.)*
4. **Mushroom varieties.** Which mushrooms are "mixed mushrooms" (Funghi) and "mushroom" (Il Giardino)? Even "button, cremini and oyster" is enough to photograph correctly. *(Blocks batch 4.)*
5. **Il Giardino details.** Pepper colour(s), onion type, olive type. *(Blocks batch 4 — Il Giardino.)*
6. **Fior di latte.** Show torn fior di latte pools on the Margherita (as described), rather than the shredded mozzarella blend used elsewhere? *(Blocks batch 1 if the answer is no.)*

## Non-blocking questions

7. **Logo.** No brand mark was supplied; the wordmark in the concept board is generated. Is there an approved logo (SVG)? Until then the site sets "SoBo Patty" in Cormorant Garamond.
8. **Ingredient descriptions.** The Atelier shows one sentence per ingredient (what fior di latte or kokum is). These are general culinary facts written by us, not workbook text; they will be sent for sign-off with batch 5.
9. **Half & Half eligibility.** Are all eight signature pizzas eligible, or are any excluded?
10. **Footer details.** Address, hours, phone, Instagram for Belgaum, and whether "A DNY Hospitality project" appears anywhere.
11. **Full menu.** The site covers the eight signature pizzas only. Should it link to a full menu (teglia, calzoni, pasta, sides, drinks) later, e.g. as a PDF?
12. **Audio.** Do you want ambient sound at all (muted by default), or should it be dropped?
13. **Spice display.** Only Low / Medium / High exist in the workbook. Show as words, or as a one-to-three chilli glyph?
