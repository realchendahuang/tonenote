# DESIGN.md — Everforest Moss / Bryophyte Field Herbarium (`everforest-moss`)

> Eye-comfort botanical & knowledge-base design system grounded in **Everforest Hard / Medium / Soft warm charcoal-pine dark tiers (`#272e33` / `#2d353b` / `#333c43`), soft unbleached parchment light tiers (`#fffbef` / `#fdf6e3` / `#f3ead3`), seven muted forest-floor pigments, and organic `8px` specimen sheets** — crafted for bilingual (`zh` / `en`) research vaults, Markdown editors, and low-glare reading environments.

---

## 1. Philosophy & Visual Thesis: Shade Beneath the Moss Canopy

Most digital palettes oscillate between cold blue-black darkness and sterile bleached white, forcing the human eye to adapt continuously to harsh spectral spikes. **Everforest Moss** adopts the **optical equilibrium of an old-growth cedar forest floor**: warm green-tinted charcoal absorbs glare during nocturnal work, while soft butter-parchment calms daytime contrast to the gentleness of pressed herbarium rag paper.

### Non-Negotiable Forest-Floor Craft Laws

1. **Three Live Background-Density Tiers (Hard / Medium / Soft)**: Readers work in different ambient rooms. Everforest Moss ships all three canonical background densities in both polarities — **Hard** (`#272e33` dark / `#fffbef` light), **Medium** (`#2d353b` dark / `#fdf6e3` light), and **Soft** (`#333c43` dark / `#f3ead3` light) — switched live via `.evf-contrast-hard`, `.evf-contrast-medium`, and `.evf-contrast-soft` driving `--evf-specimen-bg`, `--evf-specimen-surface`, `--evf-specimen-elevated`, and `--evf-specimen-rule`.
2. **Green-Tinted Warmth Across Every Neutral**: Neither Dark Mode nor Light Mode uses pure neutral grays or `#000000` / `#ffffff`. Dark surfaces step quietly through pine-slate (`#232a2e` → `#2d353b` → `#343f44` → `#3d484d`), while Light surfaces rest in warm botanical cream (`#eae4cb` → `#f4f0d9` → `#fdf6e3` → `#fffdf2`).
3. **Organic Seven-Pigment Botanical Semantics**: **Sage** (`--evf-sage`) anchors primary positive focus and active nodes; **Aqua** (`--evf-aqua`) and **Stream Blue** (`--evf-blue`) mark hydration, bidirectional wiki-links, and structural keys; **Amber Leaf** (`--evf-yellow`) and **Bark Orange** (`--evf-orange`) denote spore notes, callouts, and numeric literals; **Terracotta** (`--evf-red`) handles validation alerts without shrill crimson panic; **Berry Purple** (`--evf-purple`) tags rare taxonomy vouchers and boolean literals.
4. **AA-Calibrated Parchment Ink Discipline**: Canonical Everforest light foreground (`#5c6a72`, preserved as `--evf-light-fg-raw`) sits comfortably for large syntax display but dips close to AA limits on deeper recessed parchment trays (`#eae4cb`). Everforest Moss darkens Light-mode reading inks to `#374248` (`--evf-ink`), `#48555c` (`--evf-ink-sub`), and `#515f66` (`--evf-ink-muted`), preserving the calm pine-slate hue while delivering **`5.17:1–10.14:1`** contrast across Hard, Medium, and Soft parchment sheets.

---

## 2. Color, Contrast-Tier & Surface Hierarchy

Everforest Moss defaults to **Charcoal-Pine Dark Mode (`.dark`)** and switches smoothly to **Soft Parchment Light Mode (`:root`)**. Every custom property below maps 1:1 to `tokens.css`.

### Core Surfaces, Ink & Structural Dividers

| Token                | `.dark` (Charcoal-Pine)        | `:root` (Soft Parchment)         | Botanical & Architectural Role                               |
| :------------------- | :----------------------------- | :------------------------------- | :----------------------------------------------------------- |
| `--evf-bg`           | `#2d353b` (Everforest bg0)     | `#fdf6e3` (Parchment bg0)        | Primary herbarium canvas (`.evf-root`)                       |
| `--evf-bg-deep`      | `#232a2e` (Everforest bg_dim)  | `#eae4cb` (Recessed Linen)       | Code wells, specimen notes, log trays (`.evf-panel-deep`)    |
| `--evf-bg-surface`   | `#343f44` (Everforest bg1)     | `#fffdf2` (Pressed Rag Card)     | Primary `8px` cards, form panels, folio sheets (`.evf-card`) |
| `--evf-bg-elevated`  | `#3d484d` (Everforest bg2)     | `#f4f0d9` (Everforest Light bg1) | Table headers, tab tracks, subtle pill backgrounds           |
| `--evf-light-fg-raw` | `#5c6a72`                      | `#5c6a72`                        | Canonical Everforest Light raw foreground reference          |
| `--evf-ink`          | `#d3c6aa` (Warm Parchment Ink) | `#374248` (Deep Pine Slate)      | Primary headings, species titles, KPI figures                |
| `--evf-ink-sub`      | `#cabfa6` (Soft Linen Ink)     | `#48555c` (Slate Moss Ink)       | Long-form field prose, abstracts, descriptions               |
| `--evf-ink-muted`    | `#b1bbb1` (Calibrated Lichen)  | `#515f66` (Calibrated Bark)      | Accession numbers, elevation metadata, line numbers          |
| `--evf-rule`         | `#475258`                      | `#ded8be`                        | Standard `1px` card border & ledger hairline                 |
| `--evf-rule-strong`  | `#58656b`                      | `#c2bba0`                        | Resting input strokes, toggles, active pill borders          |
| `--evf-rule-faint`   | `#3a454b`                      | `#ebe6ce`                        | Subtle table row dividers & internal separators              |

### Hard / Medium / Soft Contrast-Tier & Live Specimen Tokens

| Token                        | `.dark` (Charcoal-Pine)           | `:root` (Soft Parchment)          | Role                                                        |
| :--------------------------- | :-------------------------------- | :-------------------------------- | :---------------------------------------------------------- |
| `--evf-tier-hard-bg`         | `#272e33`                         | `#fffbef`                         | Hard-contrast primary background (`bg0`)                    |
| `--evf-tier-hard-surface`    | `#2e383c`                         | `#fffdf6`                         | Hard-contrast specimen sheet (`bg1`)                        |
| `--evf-tier-hard-elevated`   | `#374145`                         | `#f5f0dc`                         | Hard-contrast elevated bar / header (`bg2`)                 |
| `--evf-tier-hard-rule`       | `#414b50`                         | `#e5e0cc`                         | Hard-contrast border hairline                               |
| `--evf-tier-medium-bg`       | `#2d353b`                         | `#fdf6e3`                         | Medium-contrast canonical background (`bg0`)                |
| `--evf-tier-medium-surface`  | `#343f44`                         | `#fffdf2`                         | Medium-contrast specimen sheet (`bg1`)                      |
| `--evf-tier-medium-elevated` | `#3d484d`                         | `#f4f0d9`                         | Medium-contrast elevated bar / header (`bg2`)               |
| `--evf-tier-medium-rule`     | `#475258`                         | `#ded8be`                         | Medium-contrast border hairline                             |
| `--evf-tier-soft-bg`         | `#333c43`                         | `#f3ead3`                         | Soft-contrast mist/aged-paper background (`bg0`)            |
| `--evf-tier-soft-surface`    | `#3a464c`                         | `#f9f2df`                         | Soft-contrast specimen sheet (`bg1`)                        |
| `--evf-tier-soft-elevated`   | `#3d494f`                         | `#eae4ca`                         | Soft-contrast elevated bar / header (`bg2`)                 |
| `--evf-tier-soft-rule`       | `#4d5960`                         | `#d5ceb2`                         | Soft-contrast border hairline                               |
| `--evf-specimen-bg`          | `var(--evf-tier-medium-bg)`       | `var(--evf-tier-medium-bg)`       | Active preview canvas (switched by `.evf-contrast-*`)       |
| `--evf-specimen-surface`     | `var(--evf-tier-medium-surface)`  | `var(--evf-tier-medium-surface)`  | Active preview card sheet (`.evf-specimen-sheet`)           |
| `--evf-specimen-elevated`    | `var(--evf-tier-medium-elevated)` | `var(--evf-tier-medium-elevated)` | Active preview header / track inside `.evf-specimen-canvas` |
| `--evf-specimen-rule`        | `var(--evf-tier-medium-rule)`     | `var(--evf-tier-medium-rule)`     | Active preview hairline inside `.evf-specimen-canvas`       |

### Seven Botanical Semantic Pigments

| Token               | `.dark` (Charcoal-Pine)     | `:root` (Soft Parchment)  | Semantic Role                                              |
| :------------------ | :-------------------------- | :------------------------ | :--------------------------------------------------------- |
| `--evf-sage`        | `#a7c080`                   | `#8da101`                 | Focus rings, active border accents, fern strokes           |
| `--evf-sage-text`   | `#acc487`                   | `#485e16`                 | AA-verified primary Sage labels, active tabs & strings     |
| `--evf-sage-fill`   | `#a7c080`                   | `#4e6619`                 | Primary Sage CTA fill paired strictly with `--evf-on-sage` |
| `--evf-on-sage`     | `#232a2e`                   | `#fffdf2`                 | Foreground ink strictly on `--evf-sage-fill`               |
| `--evf-sage-soft`   | `rgba(167, 192, 128, 0.14)` | `rgba(78, 102, 25, 0.11)` | Soft canopy wash for active pills & top glow               |
| `--evf-aqua`        | `#83c092`                   | `#35a77c`                 | Secondary botanical accent & humidity gauge                |
| `--evf-aqua-text`   | `#8dc79b`                   | `#1d654b`                 | AA-verified Aqua wiki-links, YAML keys & status pills      |
| `--evf-aqua-fill`   | `#83c092`                   | `#1f6b50`                 | Secondary Aqua filled CTA paired with `--evf-on-aqua`      |
| `--evf-on-aqua`     | `#232a2e`                   | `#fffdf2`                 | Foreground ink strictly on `--evf-aqua-fill`               |
| `--evf-aqua-soft`   | `rgba(131, 192, 146, 0.14)` | `rgba(31, 107, 80, 0.11)` | Translucent aqua wash for selected rows & backlinks        |
| `--evf-blue`        | `#7fbbb3`                   | `#3a94c5`                 | Riparian habitat swatch & chart accent                     |
| `--evf-blue-text`   | `#8ac3bb`                   | `#236070`                 | AA-verified Stream Blue labels & code identifiers          |
| `--evf-blue-soft`   | `rgba(127, 187, 179, 0.15)` | `rgba(35, 96, 112, 0.11)` | Translucent blue wash for aquatic habitat badges           |
| `--evf-yellow`      | `#dbbc7f`                   | `#dfa000`                 | Caution indicator & spore-capsule marker                   |
| `--evf-yellow-text` | `#dbbc7f`                   | `#755100`                 | AA-verified Amber Leaf warnings & type highlights          |
| `--evf-yellow-fill` | `#dbbc7f`                   | `#7d5700`                 | Amber filled CTA paired with `--evf-on-yellow`             |
| `--evf-on-yellow`   | `#232a2e`                   | `#fffdf2`                 | Foreground ink strictly on `--evf-yellow-fill`             |
| `--evf-yellow-soft` | `rgba(219, 188, 127, 0.14)` | `rgba(125, 87, 0, 0.11)`  | Soft ochre wash for advisory callouts                      |
| `--evf-orange`      | `#e69875`                   | `#f57d26`                 | Bark-epiphyte swatch & constant indicator                  |
| `--evf-orange-text` | `#f2ae8d`                   | `#8e4418`                 | AA-verified Bark Orange copy & YAML numbers                |
| `--evf-orange-soft` | `rgba(230, 152, 117, 0.15)` | `rgba(142, 68, 24, 0.11)` | Soft bark-orange badge wash                                |
| `--evf-red`         | `#e67e80`                   | `#f85552`                 | Error outline stroke & arid moisture alert icon            |
| `--evf-red-text`    | `#f7a4a6`                   | `#a33330`                 | AA-verified validation alerts & arid warning copy          |
| `--evf-red-fill`    | `#e67e80`                   | `#ad3734`                 | Destructive CTA fill paired with `--evf-on-red`            |
| `--evf-on-red`      | `#232a2e`                   | `#fffdf2`                 | Foreground ink strictly on `--evf-red-fill`                |
| `--evf-red-soft`    | `rgba(230, 126, 128, 0.16)` | `rgba(173, 55, 52, 0.11)` | Translucent terracotta banner tint                         |
| `--evf-purple`      | `#d699b6`                   | `#df69ba`                 | Rare specimen swatch & keyword accent                      |
| `--evf-purple-text` | `#dda5bf`                   | `#7f3c5c`                 | AA-verified Berry Purple taxonomy notes & booleans         |
| `--evf-purple-soft` | `rgba(214, 153, 182, 0.15)` | `rgba(127, 60, 92, 0.11)` | Translucent berry-purple badge wash                        |

---

## 3. Typography & CJK Discipline

Everforest Moss unites naturalist editorial warmth with marathon eye-comfort sans readability and tabular specimen indexing.

| Typographic Role      | Token / Utility                       | Scale & Leading           | Weight & Tracking         | Functional Usage                                    |
| :-------------------- | :------------------------------------ | :------------------------ | :------------------------ | :-------------------------------------------------- |
| **Botanical Display** | `--evf-font-display` (`.evf-display`) | `28px–40px` / `1.18–1.25` | `500–600`, `-0.015em`     | Monograph titles, double-page folio mastheads       |
| **Binomial Italic**   | `--evf-font-display` (`italic`)       | `12px–16px` / `1.4`       | `400 italic`              | Latin species names (_Sphagnum palustre_)           |
| **Eye-Comfort Prose** | `--evf-font-ui`                       | `14px–17px` / `1.68–1.92` | `400–500`, `0`            | Field essays (`max-w-[65ch]`), descriptions, logs   |
| **UI Controls**       | `--evf-font-ui`                       | `12px–13.5px` / `1.45`    | `500–600`, `0`            | Buttons, contrast ladder, habitat tabs, toggles     |
| **Specimen Mono**     | `--evf-font-mono` (`.evf-mono`)       | `11px–13px` / `1.55`      | `400–600`, `tabular-nums` | Accession IDs (`BRY-104`), moisture %, Lua/CSS/TOML |

### Exact Font Stacks & Bilingual Legibility

- `--evf-font-display`: `"Newsreader", Georgia, "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", serif`
- `--evf-font-ui`: `"Source Sans 3", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--evf-font-mono`: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace`
- **CJK Reading Comfort**: Simplified Chinese inherits crisp `"PingFang SC"` / `"Noto Sans SC"` strokes with generous `1.7–1.92` line-height in monographs, preventing dense character clustering against charcoal-pine or warm parchment.

---

## 4. Layout Rhythm, Geometry & Responsive Safety

1. **Organic Pressed-Paper Geometry**:
   - Cards and folio sheets use `--evf-radius-card` (`8px`) framed with `1px solid` `--evf-rule` and restrained `--evf-shadow-card`.
   - Buttons, form inputs, and habitat tabs use `--evf-radius-ctrl` (`6px`).
   - Taxonomy pills and humidity badges use `--evf-radius-pill` (`999px`).
2. **Spatial Cadence**:
   - Double-page herbarium spread splits symmetrically (`lg:col-span-6` + `lg:col-span-6`) with a delicate central spine rule on desktop.
   - 3-pane specimen workbench uses `lg:col-span-3` taxonomy tree + `lg:col-span-5` ledger + `lg:col-span-4` frontmatter & humidity inspector, stacking cleanly below `1024px`.
3. **Narrow Viewport Safety**:
   - Every view root locks horizontal bounds via `min-h-full w-full overflow-x-hidden`.
   - Every grid and flex child declares `min-w-0` so long binomial species names, Lua/CSS lines, and bilingual controls never widen the canvas.
   - Ledger tables and `<EvfYamlWindow>` blocks wrap strictly in `overflow-x-auto` containers while tab strips wrap via `flex-wrap gap-1`.

---

## 5. Component Primitives, States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **`EvfHerbariumMark`**: Pressed-fern herbarium emblem drawn strictly via `--evf-bg-deep`, `--evf-rule-strong`, `--evf-sage`, `--evf-aqua`, and `--evf-yellow`.
- **`EvfContrastLadder`**: Interactive Hard / Medium / Soft background-density selector displaying live elevation swatches and canonical dark/light hexes; pairs with `evfContrastClass(tier)` to drive `.evf-contrast-hard` / `.evf-contrast-medium` / `.evf-contrast-soft`.
- **`EvfSpecimenFrame`**: Archival pressed-herbarium frame with corner registration ticks, plate accession stamp, italic binomial subtitle, and optional live contrast-tier sheet binding.
- **`EvfHumidityGauge`**: Dual-arc semicircular SVG gauge tracking relative humidity (`--evf-aqua` / `--evf-sage` / `--evf-yellow` / `--evf-red`) and canopy diffuse shade (`--evf-sage`).
- **`EvfIcon`**: `lucide-react` wrapper calibrated to `--evf-icon-stroke` (`1.6px`, scaling `1.7px` at `14px`, `1.6px` at `16px–18px`, `1.5px` at `22px`).
- **`EvfButton`**, **`EvfBadge`**, **`EvfInput`**, **`EvfToggle`**, **`EvfTabs`**, **`EvfLoader`**, and **`EvfYamlWindow`**: Complete 7-state accessible controls (`aria-invalid`, `role="alert"`, `role="switch"`, `aria-selected`, `aria-busy`) plus recessed (`deep`) or live-tier (`specimen`) syntax preview windows.

### Canopy Motion Choreography (`--evf-ease-canopy`)

| Token              | Value                                      | Purpose                                                                  |
| :----------------- | :----------------------------------------- | :----------------------------------------------------------------------- |
| `--evf-dur-tap`    | `140ms` (`cubic-bezier(0.22, 1, 0.36, 1)`) | Tactile button detents & link hover transitions                          |
| `--evf-dur-glide`  | `230ms` (`cubic-bezier(0.22, 1, 0.36, 1)`) | Surface contrast-tier cross-fades & tab focus glides (`.evf-transition`) |
| `--evf-dur-settle` | `380ms` (`cubic-bezier(0.22, 1, 0.36, 1)`) | Specimen sheets, gauge arcs & field log arrivals (`.evf-canopy-settle`)  |

All animations (`evf-canopy-settle`, `evf-spore-pulse`, `evf-dew-spin`, `evf-frond-sway`) and transitions collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Verification

Every foreground token is mathematically verified across all Hard, Medium, and Soft elevation tiers in both `.dark` (Charcoal-Pine) and `:root` (Soft Parchment), exceeding **4.5:1 WCAG 2.1 AA** everywhere:

- **Charcoal-Pine Dark Mode (`.dark`)**:
  - `--evf-ink` (`#d3c6aa`) on Hard `#272e33` = **`8.15:1`**, Medium `--evf-bg` (`#2d353b`) = **`7.38:1`** (AAA), Soft `#333c43` = **`6.65:1`**, and worst-case Soft elevated `--evf-tier-soft-elevated` (`#3d494f`) = **`5.49:1`**.
  - `--evf-ink-sub` (`#cabfa6`) = **`6.84:1`** on `#2d353b` (`5.09:1` worst-case on `#3d494f`); `--evf-ink-muted` (`#b1bbb1`) = **`6.30:1`** on `#2d353b` (`4.69:1` worst-case on `#3d494f`).
  - All seven botanical semantic text tokens exceed **`4.51:1`** even on the lightest dark elevated tier (`#3d494f`): `--evf-sage-text` (`4.86:1`), `--evf-aqua-text` (`4.76:1`), `--evf-blue-text` (`4.68:1`), `--evf-yellow-text` (`5.08:1`), `--evf-orange-text` (`4.95:1`), `--evf-red-text` (`4.78:1`), `--evf-purple-text` (`4.51:1`).
  - Solid dark fills: `--evf-on-sage`/`--evf-sage-fill` **`7.28:1`**, `--evf-on-aqua`/`--evf-aqua-fill` **`6.88:1`**, `--evf-on-red`/`--evf-red-fill` **`5.31:1`**, `--evf-on-yellow`/`--evf-yellow-fill` **`7.98:1`**.
- **Soft Parchment Light Mode (`:root`)**:
  - `--evf-ink` (`#374248`) on Hard `#fffbef` = **`9.97:1`**, Medium `--evf-bg` (`#fdf6e3`) = **`9.57:1`** (AAA), Soft `#f3ead3` = **`8.61:1`**, and worst-case Soft elevated `#eae4ca` = **`8.08:1`**.
  - `--evf-ink-sub` (`#48555c`) = **`7.13:1`** on `#fdf6e3` (`6.03:1` on `#eae4ca`); `--evf-ink-muted` (`#515f66`) = **`6.12:1`** on `#fdf6e3` (`5.17:1` on `#eae4ca`).
  - All seven botanical semantic text tokens exceed **`5.35:1`** even on Soft elevated parchment (`#eae4ca`): `--evf-sage-text` (`5.70:1`), `--evf-aqua-text` (`5.46:1`), `--evf-blue-text` (`5.52:1`), `--evf-yellow-text` (`5.61:1`), `--evf-orange-text` (`5.50:1`), `--evf-red-text` (`5.35:1`), `--evf-purple-text` (`6.08:1`).
  - Solid light fills: `--evf-on-sage`/`--evf-sage-fill` **`6.36:1`**, `--evf-on-aqua`/`--evf-aqua-fill` **`6.28:1`**, `--evf-on-red`/`--evf-red-fill` **`6.10:1`**, `--evf-on-yellow`/`--evf-yellow-fill` **`6.36:1`**.

---

## 7. Anti-Slop Redlines

1. **DO NOT** replace warm charcoal-pine (`#272e33` / `#2d353b` / `#333c43`) with cold black (`#000000`) or replace soft parchment (`#fffbef` / `#fdf6e3` / `#f3ead3`) with bleached pure white (`#ffffff`).
2. **DO NOT** render raw decorative light accents (`#8da101`, `#dfa000`, `#f85552`) directly as small Light-mode body text on parchment; always use `--evf-sage-text`, `--evf-yellow-text`, and `--evf-red-text`.
3. **DO NOT** use `--evf-light-fg-raw` (`#5c6a72`) for small body copy on recessed `#eae4cb` / `#eae4ca` trays where contrast dips below AA; rely on `--evf-ink` (`#374248`), `--evf-ink-sub` (`#48555c`), and `--evf-ink-muted` (`#515f66`).
4. **DO NOT** inject neon cyber-greens or synthetic bloom shadows; Everforest remains botanical, matte, and glare-free.
5. **DO NOT** print internal spec-sheet copy (contrast ratio bragging, layout checklists, or meta slogans) inside real product pages; keep product screens authentic to the Bryophyte Field Herbarium and editor/vault domain.
6. **DO NOT** omit `min-w-0` on grid/flex children or `overflow-x-auto` on tables and code buffers.
