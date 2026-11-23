# IKEA Skapa Democratic Design Grammar — AI Coding Skill (`ikea-skapa`)

Use this skill to build Scandinavian democratic retail storefronts, room-planner filter grids, warehouse self-serve pick-lists, numbered flat-pack assembly guides, and member delivery portals grounded in **IKEA Skapa Democratic Design** (`ikea.com`) visual grammar: stark gallery white (`#ffffff` / `#f5f5f5`) and warm Nordic charcoal dark (`#111111` / `#1c1c1e`), signature Cobalt Blue (`#0058a3` Light AAA / `#6bb3ff` Dark AAA), iconic Signal Yellow bevel price tags (`#ffdb00` with `#111111` ink at `13.83:1` AAA), full-pill (`9999px`) retail buttons, and `Noto Sans` + `JetBrains Mono` typography.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before authoring any screen. Bind every gallery surface, Cobalt Blue button, Signal Yellow price tag, warehouse stock badge, and SVG assembly line to `--ika-*` tokens so Light (`:root`, default) and Nordic Charcoal Dark (`.dark`) polarities remain WCAG 2.1 AA compliant:

| Role                           | CSS Token (`tokens.css`)                                                       | Light (`:root`, Default)                      | Dark (`.dark`, Extrapolated)                  |
| :----------------------------- | :----------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- |
| Gallery White / Showroom Stage | `--ika-bg` / `--ika-surface`                                                   | `#ffffff` / `#f5f5f5`                         | `#111111` / `#1c1c1e`                         |
| Elevated / Hover / Inset       | `--ika-surface-elevated` / `--ika-surface-hover` / `--ika-surface-inset`       | `#ebebeb` / `#e0e0e0` / `#fafafa`             | `#27272a` / `#323236` / `#0c0c0d`             |
| Cobalt Blue Emblem             | `--ika-flag-bg` / `--ika-flag-yellow`                                          | `#0058a3` / `#ffdb00`                         | `#0058a3` / `#ffdb00`                         |
| Primary Cobalt Pill CTA        | `--ika-primary` / `--ika-ink-on-primary` / `--ika-primary-ink`                 | `#0058a3` / `#ffffff` / `#004785`             | `#6bb3ff` / `#081624` / `#94c8ff`             |
| Signal Yellow Price-Tag System | `--ika-yellow` / `--ika-ink-on-yellow` / `--ika-yellow-ink`                    | `#ffdb00` / `#111111` / `#5e4b00`             | `#ffdb00` / `#111111` / `#ffe447`             |
| High-Contrast Ink Pill CTA     | `--ika-ink-btn-bg` / `--ika-ink-btn-hover` / `--ika-ink-btn-fg`                | `#111111` / `#2e2e2e` / `#ffffff`             | `#f5f5f5` / `#dcdce0` / `#111111`             |
| Warehouse Stock & Error        | `--ika-success` / `--ika-success-ink` / `--ika-danger` / `--ika-danger-ink`    | `#0a6b39` / `#08572e` / `#c41e1e` / `#9c1616` | `#4fd18b` / `#7ce6ac` / `#d12929` / `#ff9999` |
| Nordic Ink Hierarchy           | `--ika-ink` / `--ika-ink-secondary` / `--ika-ink-muted`                        | `#111111` / `#373737` / `#545454`             | `#f5f5f5` / `#d4d4d8` / `#a8a8b0`             |
| Assembly Diagram Strokes       | `--ika-diagram-stroke` / `--ika-diagram-muted` / `--ika-diagram-fill`          | `#111111` / `#545454` / `#f5f5f5`             | `#f5f5f5` / `#a8a8b0` / `#27272a`             |
| Pill vs. Flat-Pack Geometry    | `--ika-radius-pill` (`9999px`), `--ika-radius-sm` (`4px`), `--ika-radius-none` | `9999px` pills, `0px` price tags              | same                                          |
| Democratic Typography Stacks   | `--ika-font-sans` / `--ika-font-mono`                                          | `Noto Sans` + CJK + `JetBrains Mono`          | same                                          |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                           | Read first                       | Key primitives & interaction patterns                                                                                                                                                                                                                                            |
| :--------------------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Yellow bevel price tags, pill buttons, warehouse badges    | `primitives.tsx`                 | `<NordkubMark>`, `<IkaPriceTag currency integer decimals badge>`, `<IkaButton variant="primary \| ink \| yellow \| outline \| ghost \| danger" loading>`, `<IkaBadge tone="cobalt \| yellow \| stock \| danger \| neutral">`, `<IkaRoomTabs>`, `<IkaInput error>`, `<IkaSwitch>` |
| Stark gallery showroom front & finish swatches             | `examples/landing.tsx`           | Clean Cobalt/Yellow utility header, interactive room-category pill filter bar, stark architectural product cards with inline SVG furniture sketches, wood/finish swatch switcher, yellow bevel price tags, and live shopping bag counter                                         |
| Modular room-planner filter grid & warehouse pick-list     | `examples/workspace.tsx`         | Room zone + max-width (`cm`) + stock status filters, live SKU/name search, pick-list add/remove toggles computing live flat-pack box count, total weight (`kg`), and subtotal, plus `overflow-x-auto` Aisle/Bin table and empty recovery                                         |
| Signature 01–04 flat-pack numbered assembly guide          | `examples/content-or-chat.tsx`   | Step-numbered (`01`–`04`) interactive exploded-view inline SVG assembly manual (`SOLVIK 4-Tier Shelf`), checkable hardware inventory (`101345` Dowels `×12`, `118331` Cam Locks `×8`, `100092` Hex Key `×1`), safety callout & box table                                         |
| Club member email/postal validation & delivery preferences | `examples/auth-and-settings.tsx` | Validated member email & Club ID / postal-code form (`aria-invalid` + `role="alert"`), local warehouse picker, Click & Collect / Room Delivery / Assembly / Buy-Back switches, and member fulfillment pricing matrix table                                                       |

---

## Step 3: 7-State Interactive Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every pill button, room filter chip, finish swatch, assembly step circle, switch, and input MUST apply `.ika-focus` (`--ika-shadow-focus`: `2px` cutout + `4px` Cobalt Blue ring) so keyboard shoppers move effortlessly across dense showroom grids.
2. **Loading & Async Inventory**: Use `<IkaButton loading>` (with `<IkaSpinner>`) during bag additions, warehouse stock refreshes, or postal delivery calculations, and `<IkaSkeleton>` while loading room-planner module dimensions.
3. **Inline Validation Errors**: Invalid member emails, malformed postal codes, or unknown Club IDs MUST apply `.ika-input-error`, `aria-invalid="true"`, and a `role="alert"` error message inked in `--ika-danger-ink`.
4. **Disabled & Empty States**: Render out-of-stock or disabled buttons at `opacity-45` with `cursor-not-allowed`; when room-planner dimensional filters yield zero modules, present a calm empty showroom plate with a one-click Reset Room Filters pill button.
5. **Reduced Motion**: Collapse `.ika-ctrl`, `.ika-input-shell`, `.ika-panel-in`, `.ika-pulse`, `.ika-spinner`, and `.ika-skeleton` to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't TSX Anti-Examples

- **DO** render prices inside `<IkaPriceTag>` (Signal Yellow `--ika-yellow` `#ffdb00` + `#111111` ink `13.83:1` AAA + crisp offset shadow `--ika-shadow-price-tag`) and use full-pill `<IkaButton variant="primary">` (`9999px`) for Add-to-Bag actions:
  ```tsx
  <div className="flex items-end justify-between gap-3">
    <IkaPriceTag currency="$" integer="149" decimals="99" badge="NEW LOWER PRICE" />
    <IkaButton variant="primary" size="md">
      Add to bag
    </IkaButton>
  </div>
  ```
- **DON'T** put white text on Signal Yellow `#ffdb00` (`1.36:1` totally illegible!) or white text on Dark-Mode Sky Cobalt `#6bb3ff` (`2.28:1` fails WCAG AA!):
  ```tsx
  {/* BAD: catastrophic contrast failure on yellow & dark cobalt */}
  <span className="bg-[#ffdb00] text-white">$149</span>
  <button className="bg-[#6bb3ff] text-white">Add to bag</button>
  ```
  Always pair `--ika-yellow` with `--ika-ink-on-yellow` (`#111111`, `13.83:1` AAA in both modes!) and `--ika-primary` with `--ika-ink-on-primary` (`#ffffff` Light `7.18:1` / `#081624` Dark `8.27:1`).
- **DO** format article SKUs (`404.812.09`), dimensions (`120×38×148 cm`), box weights (`24.6 kg`), and warehouse coordinates (`Aisle 14 · Bin 08`) with `--ika-font-mono` and `.ika-tabular`, and wrap every pick-list or shipping table inside `overflow-x-auto`.
- **DON'T** use IKEA trademarks, proprietary Noto IKEA font files, real IKEA product names (BILLY, KALLAX, MALM), or luxury gold/serif ornament — preserve democratic Scandinavian clarity inside fictional **NORDKUB Living**.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's cart state store, live warehouse inventory API, and postal delivery estimator.
- Load `Noto Sans`, `JetBrains Mono`, and `Noto Sans SC` via `fontImportUrls` in `brand.json`.
- Verify Light (`:root`, default) and Nordic Charcoal Dark (`.dark`) polarities, `390px` narrow-column safety (`overflow-x-hidden`, `min-w-0`, `overflow-x-auto` tables), SVG assembly diagram inversion, and `role="alert"` validation before release.
