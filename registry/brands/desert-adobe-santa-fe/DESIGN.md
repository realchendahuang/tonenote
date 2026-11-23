# DESIGN.md — Desert Adobe Santa Fe (`desert-adobe-santa-fe`)

> Clean-room Southwestern Pueblo Revival and Santa Fe artisan visual movement honoring **sun-baked adobe mud plaster (`#f4e6d8` Light / `#1e1713` Dark), iron-oxide canyon sienna (`#9e3e1c` Light / `#f28a63` Dark), stamped sterling-silver turquoise inlay (`#12656e` Light / `#6bd6df` Dark), protruding piñon viga timber beams, and 7,000-foot high-desert sunlight** — realized through the fictional Santa Fe courtyard workshop **MESA & VIGA ATELIER**（圣菲土坯工艺坊 · ADB-72）.

---

## 1. Philosophy & Visual Thesis: High-Desert Adobe Earth & Turquoise Silver Craft, Distinct from Terracotta Mediterranean & Scandinavian Hygge

Walk down Canyon Road in Santa Fe at four in the afternoon. At seven thousand feet above sea level, the high-desert sky is extraordinarily clear; sunlight sweeps at a sharp oblique angle across softly rounded, hand-troweled **adobe clay walls (`#f4e6d8`)**, carving deep warm shadows beneath protruding cedar **viga roof beams**. Set into a doorway lintel or resting on a silversmith's bench lies a cabochon of vivid Southwestern **turquoise (`#12656e` / `#6bd6df`)** ringed by hand-stamped oxidized silver — a sudden jewel of copper-mineral coolness glowing beside sun-baked **canyon sienna (`#9e3e1c` / `#f28a63`)**.

**Desert Adobe Santa Fe** codifies that unmistakable high-desert architectural stillness into a dual-polarity design system — sharply distinguished from neighboring `calm-organic` movements:

- **Distinct from Terracotta Mediterranean (`terracotta-mediterranean`)**: Mediterranean limewash celebrates coastal Cycladic arches, brilliant whitewashed limestone plaster (`#f6efe6`), Aegean sea cobalt (`#1d549b`), and seaside olive groves. Desert Adobe Santa Fe leaves the Mediterranean coast for the **American Southwest high plateau**: warmer sun-baked desert clay (`#f4e6d8`), terraced Pueblo Revival stepped parapets, horizontal cedar viga beam rules (`.adb-viga-rule`), oxidized sterling-silver turquoise cabochon inlay (`<AdbTurquoiseInlay>`), and interactive high-desert solar-altitude shadow studies (`<AdbMesaHorizon>`).
- **Distinct from Scandinavian Hygge (`scandinavian-hygge`)**: Danish hygge inhabits damp northern winters — oatmeal wool knits, dashed yarn seams, honeyed beeswax candlelight, and sage ash-glazed stoneware mugs. Desert Adobe Santa Fe embraces **arid mineral clarity**: dry earthen mud-plaster contours (`12px`), sharp high-altitude light and shadow geometry, and bold mineral contrast between iron-oxide sienna and copper-bearing turquoise.
- **Distinct from Kyoto Matcha Tea (`kyoto-matcha-tea`)**: Kyoto chashitsu design relies on woven igusa tatami straw, vertical hanging scrolls, and raku kiln black glaze. Desert Adobe Santa Fe speaks in **carved timber horizontal lintels and stamped architectural survey typography (`Newsreader` × `Space Mono`)**, grounding cards with earthen permanence rather than shoji delicacy.
- **Distinct from Botanical Herbarium (`botanical-herbarium`)**: European herbariums revolve around 18th-century copperplate leaf engravings and double-ruled archival vellum mounts. Desert Adobe Santa Fe builds around **built vernacular masonry and silversmith craft**: adobe brick courses, piñon beams, hammered bezels, and high-desert solar telemetry (`ALT 48° · 7,199 FT`).

### Five Non-Negotiable MESA & VIGA Adobe Laws

1. **Sun-Baked Adobe Daylight × Canyon Dusk Dark**: Light mode (`:root`, default) grounds every screen in warm Southwestern earthen clay (`#f4e6d8` canvas → `#fbf4ec` hand-troweled plaster card → `#eedccb` timber bench). Dark mode (`.dark`) transitions into quiet high-desert canyon night (`#1e1713` dusk earth → `#28201a` kiln plaster → `#322720` shadowed timber) lit calmly by glowing sienna (`#f28a63`) and silver-set turquoise (`#6bd6df`).
2. **Canyon Sienna & Turquoise Silver Live Switching**: Users toggle seamlessly between **Canyon Sienna** (`.adb-inlay-sienna`, evoking red mesa iron-oxide earth) and **Turquoise Silver** (`.adb-inlay-turquoise`, evoking Kingman/Cerrillos turquoise bezel inlay) via `<AdbInlaySwitcher>`, preserving `>= 4.70:1` WCAG 2.1 AA across every elevation and soft badge.
3. **Pueblo Parapet & Viga Beam Structural Geometry (`.adb-viga-rule`)**: Cards adopt hand-smoothed adobe wall corners (`12px`, `--adb-radius-plaster`) and optional `3px` carved-timber top lintels (`.adb-viga-rule`) that give headers architectural weight without cluttering narrow screens.
4. **Interactive Desert Instruments (`<AdbMesaHorizon>` & `<AdbTurquoiseInlay>`)**: Scrubbing high-desert solar elevation (`15°–75°`) visibly shifts the sun disc, terraced adobe wall shadow geometry, and warm ambient tone across `<AdbMesaHorizon>`, while `<AdbTurquoiseInlay>` showcases stamped sterling bezels and natural mineral veining using pure theme-adaptive SVG tokens.
5. **Zero Cold Gray or Synthetic Southwest Neon**: Reject cartoonish neon teal/magenta "1990s mall Southwestern" clichés and cold blue-gray Tailwind zinc. Every border (`#d4bca4` L / `#4e3e33` D), muted caption (`#5a473c` L / `#c2ae9d` D), and plaster recess maintains genuine earth, piñon bark, and mineral-pigment warmth.

---

## 2. Color & Surface Hierarchy: Sun-Baked Adobe Clay (`:root`) & Canyon Dusk Dark (`.dark`)

All tokens live strictly under the `--adb-*` namespace inside `tokens.css`, declaring explicit `color-scheme: light;` on `:root` and `color-scheme: dark;` on `.dark`. Every foreground ink, primary CTA, hover fill, and alpha-composited soft badge has been mathematically audited to pass `>= 4.70:1` WCAG 2.1 AA across all five surface elevations including worst-case active table rows (`--adb-bg-active`).

| Token (`tokens.css`)    | `:root` Sun-Baked Adobe (Default)         | `.dark` Canyon Dusk Dark               | Southwestern Workshop Role                                          |
| :---------------------- | :---------------------------------------- | :------------------------------------- | :------------------------------------------------------------------ |
| `--adb-bg`              | `#f4e6d8` (Sun-Baked Adobe Clay)          | `#1e1713` (Canyon Dusk Earth)          | Root viewport backdrop with desert light / night wash (`.adb-root`) |
| `--adb-bg-deep`         | `#e9d6c3` (Shadowed Kiva Niche)           | `#150f0c` (Deep Canyon Shadow)         | Recessed form inputs, solar stages & field quotes (`.adb-niche`)    |
| `--adb-bg-card`         | `#fbf4ec` (Hand-Troweled Cream Plaster)   | `#28201a` (Warm Kiln Adobe Wall)       | Primary courtyard & workshop card container (`.adb-plaster`)        |
| `--adb-bg-surface`      | `#eedccb` (Carved Timber Bench)           | `#322720` (Shadowed Viga Shelf)        | Tab rails, pigment tiles & switch tracks (`.adb-bench`)             |
| `--adb-bg-active`       | `#e2cbb5` (Selected Clay Row)             | `#3b2e26` (Highlighted Hearth Row)     | Selected commission row & active light study                        |
| `--adb-ink`             | `#1e1713` (Charred Piñon Charcoal)        | `#f4e6d8` (Sun-Warmed Adobe Cream)     | Primary Newsreader serif headings & architectural titles            |
| `--adb-ink-sub`         | `#3d2f27` (Mesquite Bark Ink)             | `#dfcdbd` (Limestone Sand Prose)       | Field essays, clay formulations & table copy                        |
| `--adb-ink-muted`       | `#5a473c` (AA Warm Clay Mute)             | `#c2ae9d` (AA Pale Sandstone Mute)     | Parcel codes, degree scales & helper captions (`>= 5.60:1`)         |
| `--adb-border`          | `#d4bca4` (Troweled Mud Seam)             | `#4e3e33` (Fired Clay Joint)           | Standard plaster borders & ledger row dividers                      |
| `--adb-border-strong`   | `#9f846a` (Carved Cedar Mullion)          | `#715b4b` (Weathered Timber Frame)     | Emphasized input bezels, outlined triggers & stamp rims             |
| `--adb-border-faint`    | `#e7d5c3` (Subtle Lime Wash Rule)         | `#382c24` (Quiet Inner Clay Rule)      | Delicate table separators & section hairlines                       |
| `--adb-sienna`          | `#9e3e1c` (Canyon Iron-Oxide Sienna)      | `#f28a63` (Glowing Mesa Sienna)        | Primary sienna accent stroke, focus outline & active wall border    |
| `--adb-sienna-text`     | `#833114` (AA Deep Canyon Sienna)         | `#f79c7b` (AA Luminous Sienna Ink)     | Readable sienna headings, lot tags & soft badges (`>= 4.90:1`)      |
| `--adb-sienna-fill`     | `#9e3e1c` (w/ `#fbf4ec` ink)              | `#f28a63` (w/ `#1e1713` ink)           | Primary sienna CTA fill paired with `--adb-on-sienna`               |
| `--adb-sienna-hover`    | `#823114` (Deepened Earth Hover)          | `#f7a282` (Sunlit Sienna Hover)        | Hover state for sienna buttons (`>= 8.03:1`)                        |
| `--adb-on-sienna`       | `#fbf4ec` (Hand-Troweled Ivory)           | `#1e1713` (Canyon Dusk Charcoal)       | Guaranteed AA foreground ink atop `--adb-sienna-fill`               |
| `--adb-sienna-soft`     | `rgba(158, 62, 28, 0.1)`                  | `rgba(242, 138, 99, 0.12)`             | Soft iron-oxide wash inside sienna pills & selected outlines        |
| `--adb-sienna-glow`     | `0 14px 28px -18px rgba(158,62,28,0.34)`  | `0 0 26px -8px rgba(242,138,99,0.34)`  | Warm non-text canyon glow around active plaster cards               |
| `--adb-turquoise`       | `#12656e` (Southwestern Turquoise)        | `#6bd6df` (Luminous Silver Turquoise)  | Secondary turquoise border & gemstone inlay stroke                  |
| `--adb-turquoise-text`  | `#0d535b` (AA Deep Turquoise Ink)         | `#6bd6df` (AA Clear Turquoise Ink)     | Readable mineral tags, bezel specs & soft badges (`>= 4.92:1`)      |
| `--adb-turquoise-fill`  | `#12656e` (w/ `#fbf4ec` ink)              | `#6bd6df` (w/ `#150f0c` ink)           | Secondary turquoise CTA fill paired with `--adb-on-turquoise`       |
| `--adb-turquoise-hover` | `#0d5159` (Deep Mineral Hover)            | `#89e0e7` (Bright Cabochon Hover)      | Hover state for turquoise fills (`>= 8.23:1`)                       |
| `--adb-on-turquoise`    | `#fbf4ec` (Hand-Troweled Ivory)           | `#150f0c` (Deep Canyon Shadow)         | Guaranteed AA foreground atop `--adb-turquoise-fill`                |
| `--adb-turquoise-soft`  | `rgba(18, 101, 110, 0.1)`                 | `rgba(107, 214, 223, 0.12)`            | Quiet turquoise mineral wash inside badges                          |
| `--adb-turquoise-glow`  | `0 14px 28px -18px rgba(18,101,110,0.34)` | `0 0 26px -8px rgba(107,214,223,0.32)` | Cool mineral perimeter depth on active turquoise cards              |
| `--adb-ochre`           | `#7c5312` (High-Desert Ochre Gold)        | `#e7b965` (Sunlit Chamisa Gold)        | Tertiary desert-gold border & solar altitude accent                 |
| `--adb-ochre-text`      | `#6a450b` (AA Deep Ochre Ink)             | `#ebc071` (AA Golden Ochre Ink)        | Readable elevation & daylight metrics (`>= 4.83:1`)                 |
| `--adb-sage`            | `#396141` (Desert Sagebrush)              | `#8bc792` (Moonlit Sagebrush)          | Verified residency status & structural cure confirmation            |
| `--adb-sage-text`       | `#2e5235` (AA Deep Sagebrush Ink)         | `#94cf9b` (AA Luminous Sage Ink)       | Readable cured-plaster & verified pass notices (`>= 4.98:1`)        |
| `--adb-chili`           | `#a12521` (Chimayó Red Chili)             | `#f58c84` (Warm Canyon Coral)          | Validation error bezel & structural caution stroke                  |
| `--adb-chili-text`      | `#941f1c` (AA Deep Chili Ink)             | `#ffa29a` (AA Soft Chili Ink)          | Accessible `role="alert"` pass errors (`>= 4.70:1`)                 |
| `--adb-accent`          | `var(--adb-sienna-fill)`                  | `var(--adb-sienna-fill)`               | Canonical primary accent export bridge (`--adb-on-accent`)          |
| `--adb-inlay`           | `var(--adb-sienna)`                       | `var(--adb-sienna)`                    | Live-switchable focus outline & active plaster rim                  |
| `--adb-inlay-text`      | `var(--adb-sienna-text)`                  | `var(--adb-sienna-text)`               | Live-switchable AA inlay foreground ink                             |
| `--adb-inlay-fill`      | `var(--adb-sienna-fill)`                  | `var(--adb-sienna-fill)`               | Live-switchable primary CTA fill (`--adb-on-inlay`)                 |
| `--adb-viga-timber`     | `#6e4e37` (Hand-Peeled Piñon Viga)        | `#8f6b50` (Warm Dusk Cedar Beam)       | Decorative `3px` carved timber header rule (`.adb-viga-rule`)       |

### Earthen Material Pairing & Contrast Discipline

- **Four-Layer Adobe Wall Ladder**: Seat `.adb-plaster` (`--adb-bg-card`) on `.adb-root` (`--adb-bg` + `--adb-desert-wash`), place tab tracks and alloy chips on `.adb-bench` (`--adb-bg-surface`), and recess inputs, solar horizon diagrams, and field excerpts inside `.adb-niche` (`--adb-bg-deep`).
- **Dual-Temperature Balance**: Pairing warm iron-oxide sienna (`#9e3e1c` L / `#f28a63` D) with cool mineral turquoise (`#12656e` L / `#6bd6df` D) prevents earthen beige from feeling monotonous while maintaining serene calm-organic restraint.
- **Tactile Light-Mode Text Separation**: While `#9e3e1c` and `#12656e` both achieve `> 6.0:1` with ivory text on solid buttons, text and soft badges over tinted active clay rows (`#e2cbb5`) step to `--adb-sienna-text` (`#833114`, `4.90:1`) and `--adb-turquoise-text` (`#0d535b`, `4.92:1`) so readability never waivers.

---

## 3. Typography & Bilingual Discipline: Newsreader × Work Sans × Space Mono

Santa Fe architectural monographs, earthen building surveys, and silversmith guild stamps pair sculptural optical serifs with clean geometric workhorse sans and bold stamped monospace coordinates (`ADB-7204 · 35.687°N · 7,199 FT`). **Desert Adobe Santa Fe** pairs these three voices with natural CJK fallbacks (`"Noto Serif SC", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB"`):

- **Architectural Monograph Serif (`--adb-font-display`)**: `"Newsreader", "Noto Serif SC", "PingFang SC", "Hiragino Sans GB", Georgia, serif` (`.adb-display`). Subtle optical refinement honors adobe craftsmanship and Southwestern museum monographs without looking ornate or Victorian.
- **High-Desert Humanist Sans (`--adb-font-ui`)**: `"Work Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`. Open counters and sturdy strokes stay effortlessly legible in bright high-altitude light as well as low-lit canyon dark rooms.
- **Stamped-Silver Survey Monospace (`--adb-font-mono`)**: `"Space Mono", ui-monospace, "SF Mono", Menlo, monospace` (`.adb-mono`, `font-variant-numeric: tabular-nums`). Anchors parcel numbers (`ADB-7204`), elevation angles (`48° ALT`), clay-sand ratios (`30% CLAY / 70% SAND`), sterling gauge (`925 SILVER`), and JSON configuration blocks.

| Typographic Role           | Font Variable        | Size / Leading          | Weight    | Bilingual CJK & Southwestern Guidance                                          |
| :------------------------- | :------------------- | :---------------------- | :-------- | :----------------------------------------------------------------------------- |
| **Courtyard Hero H1**      | `--adb-font-display` | `28px–36px` / `1.15`    | `700`     | Slight `-0.01em` tracking; crisp hierarchy over sunlit plaster cards           |
| **Workshop Section H2**    | `--adb-font-display` | `17px–24px` / `1.24`    | `700`     | Pair under uppercase `--adb-font-mono` survey eyebrow (`MESA & VIGA`)          |
| **Field Journal Quote**    | `--adb-font-display` | `14px` / `1.76`         | `500–600` | Recessed inside `.adb-niche` for calm earthen contrast                         |
| **Workshop Body & Specs**  | `--adb-font-ui`      | `13px–14.5px` / `1.7`   | `400–500` | Keep reading columns `<= 52ch`; set `min-w-0` on all flex/grid containers      |
| **Elevation & Alloy Mono** | `--adb-font-mono`    | `10.5px–12.5px` / `1.5` | `400–700` | Strict `tabular-nums`; reserve wide tracking (`0.12em`) solely for short Latin |
| **Guild Material Stamps**  | `--adb-font-mono`    | `11px` / `1.2`          | `700`     | Grounded `4px` stamped-silver corners (`ADOBE`, `925 SILVER`, `VIGA`)          |

### Bilingual Southwestern-CJK Typography Rules

1. **Preserve Authentic Regional Craft Terms**: Retain key Southwestern material words (`Adobe`, `Viga`, `Latilla`, `925 Sterling`, `Kingman Turquoise`, `ALT 48°`, `ADB-7204`) in `--adb-font-mono` beside warm Simplified Chinese copy (`日晒土坯砖`, `手工剥皮松木桁梁`, `绿松石锤纹银镶`).
2. **Generous CJK Breathing Room**: Chinese narrative copy sits at `13.5px–14.5px` with `1.7` line height so earthen surfaces feel airy and spacious rather than congested.
3. **Never Over-Track Chinese Headers**: Keep uppercase wide tracking (`tracking-[0.12em]`) restricted to concise Latin headers (`SANTA FE · 7,199 FT`) and never stretch Chinese sentences.

---

## 4. Layout Rhythm, Pueblo Terraced Proportions & `390px` Mobile Safety

MESA & VIGA layouts translate the tiered, sun-drenched proportions of Santa Fe Pueblo Revival courtyards: rounded `12px` hand-troweled wall edges, grounded `3px` cedar viga header trims, generous asymmetric desktop splits, and zero-clipping vertical stacking on `390px` phones.

1. **Centered Courtyard Shell (`max-w-[1160px]`)**: Every scene mounts `.adb-root min-h-full w-full overflow-x-hidden` wrapping `mx-auto max-w-[1160px] px-4 py-6 sm:px-8 sm:py-9` with calm vertical spacing (`space-y-5` or `space-y-6`).
2. **Asymmetric 12-Column Courtyard Splits**: Desktop grids (`lg:grid-cols-12 gap-6`) combine 7-column or 8-column workshop manifestos, commission ledgers, and pigment studios with 5-column or 4-column `<AdbMesaHorizon>` solar-shadow studies, `<AdbTurquoiseInlay>` medallions, and specimen inspectors. Below `1024px`, every column stacks cleanly to full width.
3. **Hand-Troweled Wall & Bezel Geometry**:
   - Adobe wall containers (`.adb-plaster`, `.adb-plaster-active`): `--adb-radius-plaster` (`12px`)
   - Controls, inputs, niches, and benches (`.adb-bench`, `.adb-niche`): `--adb-radius-ctrl` (`6px`)
   - Stamped mineral tags (`<AdbBadge>`): crisp `4px` silver-stamp corners
   - Switch tracks & status dots: `--adb-radius-pill` (`999px`)
   - Never apply hyper-glossy pill bubbles or sharp cyberpunk chamfers that betray hand-shaped mud brick.
4. **Carved Viga Timber Rule (`.adb-viga-rule`)**: Passing `vigaTrim` to `<AdbPlasterCard>` adds a clean `3px` top timber lintel (`--adb-viga-timber`) without shifting internal padding or squeezing narrow `390px` viewports.
5. **`390px` & `540px` Mobile Zero-Overflow Guarantee**:
   - Every scene root locks `min-h-full w-full overflow-x-hidden`.
   - Every flex and grid child specifies `min-w-0` so long parcel codes, workshop slips, and JSON exports never stretch mobile frames.
   - Multi-column workshop ledgers (`examples/workspace.tsx`) place `<table className="w-full min-w-[540px] ...">` inside an explicit `<div className="overflow-x-auto">`.
   - Workshop slips (`examples/landing.tsx`) and JSON profiles (`examples/auth-and-settings.tsx`) always reside inside `.adb-niche overflow-x-auto`.
   - `<AdbInlaySwitcher>`, `<AdbTabs>`, and solar preset buttons use `flex-wrap` with `gap-1.5` or `gap-2`.

---

## 5. Component Rules, 7-State Boundaries & Desert Solar Motion

### Canonical Adobe Workshop Primitives (`primitives.tsx`)

- `<AdbPuebloMark>`: Clean-room SVG stepped-parapet adobe doorway & turquoise sun emblem styled exclusively via `--adb-adobe-plaster`, `--adb-inlay`, `--adb-inlay-fill`, and `--adb-turquoise-fill`.
- `<AdbMesaHorizon>`: Interactive Santa Fe Pueblo stepped-wall SVG driven by a live solar elevation angle (`15°–75°`) — moving the sun disc across the high-desert sky dynamically shifts cast adobe shadows and updates Kelvin warmth readouts.
- `<AdbTurquoiseInlay>`: Clean-room stamped sterling-silver bezel and veined turquoise cabochon SVG (`<AdbTurquoiseInlay>`) showing alloy hallmark (`925 · SANTA FE`) and subtle luster shimmer (`.adb-silver-sheen`).
- `<AdbPlasterCard>`: Primary hand-troweled container (`.adb-plaster` / `.adb-plaster-active`) with optional `vigaTrim` cedar beam top bar.
- `<AdbInlaySwitcher>`, `<AdbButton>`, `<AdbBadge>`, `<AdbInput>`, `<AdbToggle>`, `<AdbTabs>`, `<AdbIcon>`: Complete 7-state Southwestern craft control suite with `aria-pressed`, `aria-busy`, `aria-invalid`, `role="alert"`, `role="switch"`, and `role="tablist"`.

### Strict 7-State Earthen Control Contract

| Control State        | Visual & Accessibility Implementation                                                                                                                                                                                 |
| :------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Default**          | Primary actions fill with `--adb-inlay-fill` + `--adb-on-inlay`; secondary mineral buttons use `--adb-turquoise-fill` + `--adb-on-turquoise`; outlined triggers rest on `--adb-bg-card` + `--adb-border-strong`.      |
| **Hover**            | Grounded `190ms` (`--adb-dur-press`) adobe curve (`--adb-ease-adobe`), shifting fills calmly or highlighting ledger rows onto `--adb-bg-surface`.                                                                     |
| **Focus-Visible**    | Mandatory crisp `2px` outline (`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--adb-inlay)]`).                                                                                    |
| **Active / Pressed** | Firm `0.5px` stamped-metal detent (`active:translate-y-[0.5px]`) evoking a silversmith punch settling onto sterling sheet.                                                                                            |
| **Selected**         | Active tabs and inlay switchers invert to `--adb-inlay-fill` + `--adb-on-inlay`; selected outlined buttons enter `--adb-inlay-soft` + `--adb-inlay-text` + `--adb-inlay` rim; active rows rest on `--adb-bg-active`.  |
| **Loading**          | `<AdbButton loading />` sets `disabled` and `aria-busy="true"`, softly pulsing a `Sun` icon (`.adb-silver-sheen`) beside curing status text.                                                                          |
| **Disabled & Error** | Disabled controls drop cleanly to `opacity-45` with `cursor-not-allowed`; invalid `<AdbInput>` outlines in `--adb-chili`, sets `aria-invalid="true"`, and displays a `role="alert"` diagnostic in `--adb-chili-text`. |

### High-Desert Motion Doctrine

- **Easing Curve**: `cubic-bezier(0.25, 0.46, 0.45, 0.94)` (`--adb-ease-adobe`) provides calm, architectural glide without playful bounce.
- **Prefixed Keyframes**:
  - `adb-silver-sheen` (`--adb-dur-shimmer: 4.4s`): subtle sterling-silver highlight breath (`0.95` ↔ `0.62` opacity) restricted strictly to decorative cabochon glints and pilot dots.
- **Reduced-Motion Compliance**: `@media (prefers-reduced-motion: reduce)` immediately collapses `.adb-root`, `.adb-transition`, and `.adb-silver-sheen` to `0.01ms` and single iteration.

---

## 6. WCAG 2.1 AA Contrast Matrix & Dual-Polarity Verification

Both polarities — **Sun-Baked Adobe Clay Light (`:root`, default)** and **Canyon Dusk Dark (`.dark`)** — have been mathematically audited against WCAG 2.1 AA (`>= 4.5:1` for normal copy, buttons, hover states, and alpha-composited soft badges across ALL five surface elevations including worst-case active ledger rows):

| Pairing                                                                          | `:root` Sun-Baked Adobe Ratio                  | `.dark` Canyon Dusk Dark Ratio                 | Status     |
| :------------------------------------------------------------------------------- | :--------------------------------------------- | :--------------------------------------------- | :--------- |
| Primary Ink (`--adb-ink`) on Canvas (`--adb-bg`)                                 | `#1e1713` on `#f4e6d8` → **14.45:1**           | `#f4e6d8` on `#1e1713` → **14.45:1**           | Pass (AAA) |
| Primary Ink (`--adb-ink`) on Active Row (`--adb-bg-active`)                      | `#1e1713` on `#e2cbb5` → **11.32:1**           | `#f4e6d8` on `#3b2e26` → **10.69:1**           | Pass (AAA) |
| Secondary Ink (`--adb-ink-sub`) on Active Row (`--adb-bg-active`)                | `#3d2f27` on `#e2cbb5` → **8.23:1**            | `#dfcdbd` on `#3b2e26` → **8.48:1**            | Pass (AAA) |
| Muted Ink (`--adb-ink-muted`) on Active Row (`--adb-bg-active`)                  | `#5a473c` on `#e2cbb5` → **5.60:1**            | `#c2ae9d` on `#3b2e26` → **6.13:1**            | Pass (AA+) |
| Sienna Primary CTA (`--adb-on-sienna` on `--adb-sienna-fill`)                    | `#fbf4ec` on `#9e3e1c` → **6.09:1**            | `#1e1713` on `#f28a63` → **7.24:1**            | Pass (AA+) |
| Sienna Hover CTA (`--adb-on-sienna` on `--adb-sienna-hover`)                     | `#fbf4ec` on `#823114` → **8.03:1**            | `#1e1713` on `#f7a282` → **8.80:1**            | Pass (AAA) |
| Turquoise Secondary CTA (`--adb-on-turquoise` on `--adb-turquoise-fill`)         | `#fbf4ec` on `#12656e` → **6.19:1**            | `#150f0c` on `#6bd6df` → **11.13:1**           | Pass (AAA) |
| Sienna Soft Badge (`--adb-sienna-text` on `--adb-sienna-soft` / active)          | `#833114` on `10%` over `#e2cbb5` → **4.90:1** | `#f79c7b` on `12%` over `#3b2e26` → **5.07:1** | Pass (AA+) |
| Turquoise Soft Badge (`--adb-turquoise-text` on `--adb-turquoise-soft` / active) | `#0d535b` on `10%` over `#e2cbb5` → **4.92:1** | `#6bd6df` on `12%` over `#3b2e26` → **5.95:1** | Pass (AA+) |
| Ochre Soft Badge (`--adb-ochre-text` on `--adb-ochre-soft` / active)             | `#6a450b` on `10%` over `#e2cbb5` → **4.83:1** | `#ebc071` on `12%` over `#3b2e26` → **5.89:1** | Pass (AA+) |
| Sage Soft Badge (`--adb-sage-text` on `--adb-sage-soft` / active)                | `#2e5235` on `10%` over `#e2cbb5` → **4.98:1** | `#94cf9b` on `12%` over `#3b2e26` → **5.73:1** | Pass (AA+) |
| Chili Alert (`--adb-chili-text` on `--adb-chili-soft` / active)                  | `#941f1c` on `10%` over `#e2cbb5` → **4.70:1** | `#ffa29a` on `12%` over `#3b2e26` → **5.50:1** | Pass (AA+) |

### Dual-Polarity Luminance Integrity

- Sun-baked adobe clay light luminance (`#f4e6d8`, `L = 0.808`) vs. Canyon dusk dark luminance (`#1e1713`, `L = 0.009`) achieves a `0.798` luminance delta — capturing the dramatic contrast between Santa Fe noon sun and high-desert starlight.
- Zero TSX scenes hardcode polarity-breaking hex values (`#f4e6d8`, `#1e1713`, `#9e3e1c`, `#6bd6df`); every mesa wall, silver cabochon, viga trim, and button flows purely through `--adb-*` tokens.

---

## 7. Anti-Slop Redlines & Santa Fe Authenticity Guardrails

Avoid these seven failure modes that turn **Desert Adobe Santa Fe** into generic travel brochures or kitschy tourist clipart:

1. **NO Pale `#6bd6df` Turquoise or `#f28a63` Sienna Text on Adobe Clay Light**: Never place dark-mode `#6bd6df` or `#f28a63` over `#f4e6d8` or `#fbf4ec` (contrast drops below `2.0:1`). Always use `--adb-sienna-text` (`#833114`) and `--adb-turquoise-text` (`#0d535b`) for light-mode text and badges.
2. **NO Kitschy Cactus Clipart, Kokopelli Silhouettes, or Neon Teal Gradients**: Real Santa Fe Pueblo Revival craft rests on honest architectural forms — stepped parapets, horizontal cedar viga trim (`.adb-viga-rule`), earthen clay surfaces, and restrained mineral turquoise accents.
3. **NO Opacity-Dimmed Text Inside Colored Tabs, Buttons, or Badges**: Never place `opacity-80` or `opacity-85` on counters or codes over colored pills; keep all rendered text at full opacity with verified semantic variables.
4. **NO Sterile Cool Grays or Pure Pitch Black**: Never replace `#f4e6d8` adobe with `#f8fafc` slate or swap `#1e1713` canyon earth for `#000000` cold black. Every neutral tone carries desert sand or piñon-timber warmth.
5. **NO Sharp Mechanical Brutalism or Frosted Apple Glass**: Softened hand-troweled `12px` card corners (`--adb-radius-plaster`) and matte clay surfaces are essential; avoid glassy blur panels and raw `0px` wireframes.
6. **NO Clipped Tables or Blown-Out Mobile Views at `390px`**: Wrap all commission tables (`min-w-[540px]`), studio slips, and JSON configurations inside explicit `overflow-x-auto` containers within `min-w-0` columns.
7. **NO Unprefixed Keyframes or Redundant `@import` Statements**: Keep all custom properties under `--adb-*`, classes under `.adb-*`, keyframes under `adb-*`, and font URLs exclusively inside `brand.json` (`fontImportUrls`).
