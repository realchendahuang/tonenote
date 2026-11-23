# DESIGN.md — Everforest Moss / Bryophyte Field Herbarium (`everforest-moss`)

> Clean-room eye-comfort botanical & knowledge-base design system grounded in **Everforest warm charcoal-pine dark surfaces (`#2d353b` / `#343f44`), soft unbleached parchment daylight (`#fdf6e3` / `#f4f0d9`), forest-floor sage/aqua/terracotta pigments, and organic `8px` cards** — engineered for bilingual (`zh` / `en`) research vaults, Markdown editors, and glare-free reading environments.

---

## 1. Philosophy & Visual Thesis: Shade Beneath the Moss Canopy

Most digital palettes oscillate between cold blue-black darkness and sterile bleached white, forcing the human eye to adapt continuously to harsh spectral spikes. **Everforest Moss** adopts the **optical equilibrium of an old-growth forest floor**: warm green-tinted charcoal (`#2d353b` / `#343f44`) absorbs glare during nocturnal work, while soft butter-parchment (`#fdf6e3` / `#f4f0d9`) softens daytime contrast to the gentleness of pressed herbarium rag paper.

### Non-Negotiable Forest-Floor Craft Laws

1. **Green-Tinted Warmth Across Every Neutral**: Neither Dark Mode nor Light Mode uses pure neutral grays or pure `#000000` / `#ffffff`. Dark surfaces step quietly through pine-slate (`#232a2e` → `#2d353b` → `#343f44` → `#3d484d`), while Light surfaces rest in warm botanical cream (`#eae4cb` → `#f4f0d9` → `#fdf6e3` → `#fffdf2`).
2. **Organic Seven-Pigment Botanical Semantics**: **Sage** (`--evf-sage`) anchors primary positive focus and active knowledge nodes; **Aqua** (`--evf-aqua`) and **Stream Blue** (`--evf-blue`) mark hydration, telemetry links, and structural keys; **Amber Leaf** (`--evf-yellow`) and **Bark Orange** (`--evf-orange`) denote annotations and caution; **Terracotta** (`--evf-red`) handles validation alerts without shrill crimson panic; **Berry Purple** (`--evf-purple`) tags special taxonomy notes.
3. **AA-Calibrated Parchment Ink Discipline**: Classic Everforest light foreground (`#5c6a72`) sits comfortably for large code but can dip near AA limits on deeper parchment wells (`#eae4cb`). Everforest Moss steps Light-mode ink thoughtfully to `#374248` (`--evf-ink`), `#48555c` (`--evf-ink-sub`), and `#515f66` (`--evf-ink-muted`), preserving the calm slate-moss hue while delivering **`5.18:1–9.57:1`** contrast on every surface.
4. **Quiet Field-Guide Authority**: Through the fictional ecological archive **Bryophyte Field Herbarium (苔原标本志)**, botanical Newsreader headings meet high-aperture Source Sans 3 prose and tabular IBM Plex Mono accession ledgers inside `8px` organic cards.

---

## 2. Color & Surface Hierarchy

Everforest Moss defaults to **Charcoal-Pine Dark Mode (`.dark`)** and switches smoothly to **Soft Parchment Light Mode (`:root`)**. Every token below maps 1:1 to `tokens.css`.

| Token               | `.dark` (Default — Charcoal-Pine) | `:root` (Soft Parchment Light)   | Botanical & Architectural Role                                  |
| :------------------ | :-------------------------------- | :------------------------------- | :-------------------------------------------------------------- |
| `--evf-bg`          | `#2d353b` (Everforest bg0)        | `#fdf6e3` (Parchment bg0)        | Primary herbarium canvas (`.evf-root`)                          |
| `--evf-bg-deep`     | `#232a2e` (Everforest bg_dim)     | `#eae4cb` (Recessed Linen)       | Code wells, specimen notes, log trays (`.evf-panel-deep`)       |
| `--evf-bg-surface`  | `#343f44` (Everforest bg1)        | `#fffdf2` (Pressed Rag Card)     | Primary `8px` cards, form panels, field notebooks (`.evf-card`) |
| `--evf-bg-elevated` | `#3d484d` (Everforest bg2)        | `#f4f0d9` (Everforest Light bg1) | Table headers, tab tracks, subtle pill backgrounds              |
| `--evf-ink`         | `#d3c6aa` (Warm Parchment Ink)    | `#374248` (Deep Pine Slate)      | Primary headings, species titles, KPI figures                   |
| `--evf-ink-sub`     | `#cabfa6` (Soft Linen Ink)        | `#48555c` (Slate Moss Ink)       | Long-form field prose, abstracts, descriptions                  |
| `--evf-ink-muted`   | `#b1bbb1` (Calibrated Lichen)     | `#515f66` (Calibrated Bark)      | Accession numbers, elevation metadata, line numbers             |
| `--evf-rule`        | `#475258`                         | `#ded8be`                        | Standard `1px` card border & ledger hairline                    |
| `--evf-rule-strong` | `#58656b`                         | `#c2bba0`                        | Resting input strokes, toggles, active pill borders             |
| `--evf-rule-faint`  | `#3a454b`                         | `#ebe6ce`                        | Subtle table row dividers & internal separators                 |
| `--evf-sage`        | `#a7c080` (Everforest Green)      | `#8da101` (Light Moss)           | Focus rings, active border accents, fern strokes                |
| `--evf-sage-text`   | `#acc487`                         | `#485e16`                        | AA-verified primary Sage labels, active tabs & strings          |
| `--evf-sage-fill`   | `#a7c080`                         | `#4e6619`                        | Primary Sage CTA fill paired strictly with `--evf-on-sage`      |
| `--evf-on-sage`     | `#232a2e`                         | `#fffdf2`                        | Foreground ink strictly on `--evf-sage-fill`                    |
| `--evf-sage-soft`   | `rgba(167, 192, 128, 0.14)`       | `rgba(78, 102, 25, 0.11)`        | Soft canopy wash for active pills & top glow                    |
| `--evf-aqua`        | `#83c092` (Everforest Aqua)       | `#35a77c` (Light Aqua)           | Secondary botanical accent & humidity gauge                     |
| `--evf-aqua-text`   | `#8dc79b`                         | `#1d654b`                        | AA-verified Aqua links, YAML keys & status pills                |
| `--evf-aqua-fill`   | `#83c092`                         | `#1f6b50`                        | Secondary Aqua filled button paired with `--evf-on-aqua`        |
| `--evf-on-aqua`     | `#232a2e`                         | `#fffdf2`                        | Foreground ink strictly on `--evf-aqua-fill`                    |
| `--evf-aqua-soft`   | `rgba(131, 192, 146, 0.14)`       | `rgba(31, 107, 80, 0.11)`        | Translucent aqua wash for selected table rows                   |
| `--evf-blue`        | `#7fbbb3` (Stream Blue)           | `#3a94c5` (Light Stream)         | Riparian habitat swatch & chart accent                          |
| `--evf-blue-text`   | `#8ac3bb`                         | `#236070`                        | AA-verified Stream Blue labels & code identifiers               |
| `--evf-blue-soft`   | `rgba(127, 187, 179, 0.15)`       | `rgba(35, 96, 112, 0.11)`        | Translucent blue wash for aquatic habitat badges                |
| `--evf-yellow`      | `#dbbc7f` (Amber Leaf)            | `#dfa000` (Light Ochre)          | Caution indicator & dried-leaf marker                           |
| `--evf-yellow-text` | `#dbbc7f`                         | `#755100`                        | AA-verified Amber Leaf warnings & numeric highlights            |
| `--evf-yellow-fill` | `#dbbc7f`                         | `#7d5700`                        | Amber filled CTA paired with `--evf-on-yellow`                  |
| `--evf-on-yellow`   | `#232a2e`                         | `#fffdf2`                        | Foreground ink strictly on `--evf-yellow-fill`                  |
| `--evf-yellow-soft` | `rgba(219, 188, 127, 0.14)`       | `rgba(125, 87, 0, 0.11)`         | Soft ochre wash for advisory tags                               |
| `--evf-orange`      | `#e69875` (Bark Orange)           | `#f57d26` (Light Bark)           | Seasonal spore swatch & constant indicator                      |
| `--evf-orange-text` | `#f2ae8d`                         | `#8e4418`                        | AA-verified Bark Orange copy & YAML numbers                     |
| `--evf-orange-soft` | `rgba(230, 152, 117, 0.15)`       | `rgba(142, 68, 24, 0.11)`        | Soft bark-orange badge wash                                     |
| `--evf-red`         | `#e67e80` (Terracotta)            | `#f85552` (Light Terracotta)     | Error outline stroke & moisture alert icon                      |
| `--evf-red-text`    | `#f7a4a6`                         | `#a33330`                        | AA-verified validation alerts & arid warning copy               |
| `--evf-red-fill`    | `#e67e80`                         | `#ad3734`                        | Destructive CTA fill paired with `--evf-on-red`                 |
| `--evf-on-red`      | `#232a2e`                         | `#fffdf2`                        | Foreground ink strictly on `--evf-red-fill`                     |
| `--evf-red-soft`    | `rgba(230, 126, 128, 0.16)`       | `rgba(173, 55, 52, 0.11)`        | Translucent terracotta banner tint                              |
| `--evf-purple`      | `#d699b6` (Berry Purple)          | `#df69ba` (Light Berry)          | Rare specimen swatch & keyword accent                           |
| `--evf-purple-text` | `#dda5bf`                         | `#7f3c5c`                        | AA-verified Berry Purple taxonomy notes & keywords              |
| `--evf-purple-soft` | `rgba(214, 153, 182, 0.15)`       | `rgba(127, 60, 92, 0.11)`        | Translucent berry-purple badge wash                             |

---

## 3. Typography & CJK Discipline

Everforest Moss unites naturalist editorial grace with marathon eye-comfort sans readability and tabular specimen indexing.

| Typographic Role      | Token / Utility                       | Scale & Leading           | Weight & Tracking         | Functional Usage                                   |
| :-------------------- | :------------------------------------ | :------------------------ | :------------------------ | :------------------------------------------------- |
| **Botanical Display** | `--evf-font-display` (`.evf-display`) | `28px–44px` / `1.14–1.22` | `500–600`, `-0.015em`     | Monograph headers, hero statements, species titles |
| **Section Title**     | `--evf-font-display` (`.evf-display`) | `18px–22px` / `1.3`       | `500–600`, `-0.01em`      | Herbarium card headers, notebook chapters          |
| **Eye-Comfort Prose** | `--evf-font-ui`                       | `14.5px–16px` / `1.7–1.8` | `400–500`, `0`            | Field essays (`max-w-[65ch]`), descriptions, notes |
| **UI Controls**       | `--evf-font-ui`                       | `12px–13.5px` / `1.45`    | `500–600`, `0`            | Buttons, habitat tabs, search fields, toggles      |
| **Specimen Mono**     | `--evf-font-mono` (`.evf-mono`)       | `11.5px–13px` / `1.55`    | `400–600`, `tabular-nums` | Accession IDs (`BRY-104`), moisture %, Base16 YAML |

### Exact Font Stacks & Bilingual Legibility

- `--evf-font-display`: `"Newsreader", Georgia, "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", serif`
- `--evf-font-ui`: `"Source Sans 3", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--evf-font-mono`: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace`
- **CJK Reading Comfort**: Simplified Chinese inherits crisp `"PingFang SC"` / `"Noto Sans SC"` strokes with generous `1.75` line-height in field notebooks, preventing dense character clustering against low-glare charcoal-pine or warm parchment.

---

## 4. Layout Rhythm & 390px Mobile Safety

1. **Organic Pressed-Paper Geometry**:
   - Cards and notebook panels use `--evf-radius-card` (`8px`) framed with `1px solid` `--evf-rule` and restrained `--evf-shadow-card`.
   - Buttons, form inputs, and habitat tabs use `--evf-radius-ctrl` (`6px`).
   - Taxonomy pills and humidity badges use `--evf-radius-pill` (`999px`).
2. **Spatial Cadence**:
   - Standard layout container: `max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8` with `20px–24px` vertical section spacing.
   - Data workbenches split as `lg:col-span-8` specimen ledger + `lg:col-span-4` micro-climate inspector, collapsing to a single vertical stack below `1024px`.
3. **390px & 540px Viewport Safety**:
   - Every view root locks horizontal bounds via `min-h-full w-full overflow-x-hidden`.
   - Every grid and flex item declares `min-w-0` so long binomial species names, YAML lines, and bilingual buttons never widen the document.
   - Ledger tables and `<EvfYamlWindow>` blocks wrap cleanly in `overflow-x-auto` containers while tab strips wrap seamlessly via `flex-wrap gap-1`.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **`EvfHerbariumMark`**: Clean-room pressed fern specimen SVG emblem drawn strictly through `--evf-bg-deep`, `--evf-sage`, `--evf-aqua`, and `--evf-yellow`.
- **`EvfIcon`**: `lucide-react` wrapper calibrated to `--evf-icon-stroke` (`1.6px`, scaling `1.7px` at `14px`, `1.6px` at `16px–18px`, `1.5px` at `22px`).
- **`EvfButton`**: Variants `sage` (primary CTA), `aqua` (secondary botanical CTA), `yellow`, `danger` (`--evf-red-fill`), `surface`, and `outline`, supporting `loading` (`aria-busy="true"` + `<EvfLoader />`) and `disabled`.
- **`EvfBadge`**, **`EvfInput`**, **`EvfToggle`**, **`EvfTabs`**, and **`EvfYamlWindow`**: Complete 7-state accessible controls (`aria-invalid`, `role="alert"`, `role="switch"`, `aria-selected`) plus recessed Base16 YAML previews.

### Interactive 7-State Matrix

| State             | Specification                                                                                                                   |
| :---------------- | :------------------------------------------------------------------------------------------------------------------------------ |
| **Default**       | `1px solid` `--evf-rule` / `--evf-rule-strong`, `--evf-radius-ctrl` (`6px`), balanced `h-9` / `h-10` targets                    |
| **Hover**         | Calm border tint to `--evf-sage` or gentle `0.9` opacity transition over `--evf-dur-tap` (`140ms`)                              |
| **Active**        | Soft `active:scale-[0.99]` press without spring bounce                                                                          |
| **Focus-Visible** | `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--evf-sage)]`                                |
| **Disabled**      | `disabled:opacity-45 disabled:cursor-not-allowed`                                                                               |
| **Loading**       | `aria-busy="true"` + `<EvfLoader />` (`evf-dew-spin`, `role="status"`)                                                          |
| **Error / Empty** | `--evf-red` border + `aria-invalid="true"` + `role="alert"` in `--evf-red-text`; empty tables provide one-click filter recovery |

### Canopy Motion Choreography (`--evf-ease-canopy`)

| Token              | Value                                      | Purpose                                                             |
| :----------------- | :----------------------------------------- | :------------------------------------------------------------------ |
| `--evf-dur-tap`    | `140ms` (`cubic-bezier(0.22, 1, 0.36, 1)`) | Tactile button detents & link hover transitions                     |
| `--evf-dur-glide`  | `230ms` (`cubic-bezier(0.22, 1, 0.36, 1)`) | Surface polarity cross-fades & tab focus glides (`.evf-transition`) |
| `--evf-dur-settle` | `380ms` (`cubic-bezier(0.22, 1, 0.36, 1)`) | Specimen cards & field log arrivals (`.evf-canopy-settle`)          |

All animations (`evf-canopy-settle`, `evf-spore-pulse`, `evf-dew-spin`) and `.evf-transition` drop to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Verification

Every foreground token is verified mathematically across all four elevation surfaces (`--evf-bg`, `--evf-bg-deep`, `--evf-bg-surface`, `--evf-bg-elevated`) in both `.dark` (Charcoal-Pine) and `:root` (Soft Parchment), exceeding **4.5:1 WCAG 2.1 AA** everywhere:

- **Charcoal-Pine Dark Mode (`.dark`)**:
  - `--evf-ink` (`#d3c6aa`) on `--evf-bg` (`#2d353b`) = **`7.38:1`** (AAA); worst-case on `--evf-bg-elevated` (`#3d484d`) = **`5.57:1`**.
  - `--evf-ink-sub` (`#cabfa6`) on `#2d353b` = **`6.84:1`** (`5.16:1` on `#3d484d`); `--evf-ink-muted` (`#b1bbb1`) on `#2d353b` = **`6.30:1`** (`4.75:1` on `#3d484d`).
  - Botanical semantic text on `#2d353b` (and worst-case `#3d484d`): `--evf-sage-text` (`#acc487`) **`6.53:1`** (`4.93:1`), `--evf-aqua-text` (`#8dc79b`) **`6.40:1`** (`4.83:1`), `--evf-blue-text` (`#8ac3bb`) **`6.30:1`** (`4.75:1`), `--evf-yellow-text` (`#dbbc7f`) **`6.84:1`** (`5.16:1`), `--evf-orange-text` (`#f2ae8d`) **`6.66:1`** (`5.02:1`), `--evf-red-text` (`#f7a4a6`) **`6.42:1`** (`4.84:1`), `--evf-purple-text` (`#dda5bf`) **`6.06:1`** (`4.57:1`).
  - Solid dark fills: `--evf-on-sage`/`--evf-sage-fill` **`7.28:1`**, `--evf-on-aqua`/`--evf-aqua-fill` **`6.88:1`**, `--evf-on-red`/`--evf-red-fill` **`5.31:1`**, `--evf-on-yellow`/`--evf-yellow-fill` **`7.98:1`**.
- **Soft Parchment Light Mode (`:root`)**:
  - `--evf-ink` (`#374248`) on `--evf-bg` (`#fdf6e3`) = **`9.57:1`** (AAA); worst-case on `--evf-bg-deep` (`#eae4cb`) = **`8.09:1`**.
  - `--evf-ink-sub` (`#48555c`) on `#fdf6e3` = **`7.13:1`** (`6.03:1` on `#eae4cb`); `--evf-ink-muted` (`#515f66`) on `#fdf6e3` = **`6.12:1`** (`5.18:1` on `#eae4cb`).
  - Botanical semantic text on `#fdf6e3` (and worst-case `#eae4cb`): `--evf-sage-text` (`#485e16`) **`6.74:1`** (`5.70:1`), `--evf-aqua-text` (`#1d654b`) **`6.46:1`** (`5.46:1`), `--evf-blue-text` (`#236070`) **`6.54:1`** (`5.53:1`), `--evf-yellow-text` (`#755100`) **`6.64:1`** (`5.61:1`), `--evf-orange-text` (`#8e4418`) **`6.51:1`** (`5.50:1`), `--evf-red-text` (`#a33330`) **`6.33:1`** (`5.35:1`), `--evf-purple-text` (`#7f3c5c`) **`7.20:1`** (`6.09:1`).
  - Solid light fills: `--evf-on-sage`/`--evf-sage-fill` **`6.36:1`**, `--evf-on-aqua`/`--evf-aqua-fill` **`6.28:1`**, `--evf-on-red`/`--evf-red-fill` **`6.10:1`**, `--evf-on-yellow`/`--evf-yellow-fill` **`6.36:1`**.

---

## 7. Anti-Slop Redlines

1. **DO NOT** swap warm charcoal-pine (`#2d353b`) for sterile cold black (`#000000`) or swap soft parchment (`#fdf6e3`) for bleached pure white (`#ffffff`) canvases.
2. **DO NOT** render raw decorative light accents (`#8da101` moss, `#dfa000` yellow, or `#f85552` red) directly as small Light-mode body text on `#fdf6e3`; always use `--evf-sage-text`, `--evf-yellow-text`, and `--evf-red-text`.
3. **DO NOT** use uncalibrated `#5c6a72` light foreground on recessed `#eae4cb` surfaces where contrast drops below AA — rely on `--evf-ink` (`#374248`), `--evf-ink-sub` (`#48555c`), and `--evf-ink-muted` (`#515f66`).
4. **DO NOT** introduce electric neon green glows or saturated lime cyber gradients; Everforest stays hushed, botanical, and organic.
5. **DO NOT** omit `min-w-0` on grid/flex children or `overflow-x-auto` on tables and YAML buffers; guarantee zero horizontal scrolling at `390px` and `540px`.
6. **DO NOT** reuse upstream screenshots or proprietary documentation text; keep all components clean-room under Bryophyte Field Herbarium.
