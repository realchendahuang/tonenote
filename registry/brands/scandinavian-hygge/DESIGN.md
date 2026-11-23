# DESIGN.md — Scandinavian Hygge (`scandinavian-hygge`)

> Clean-room Danish winter-hearth and tactile craft visual movement celebrating **cozy Scandinavian knitwear wool, unbleached oatmeal linen (`#f5efe6`), pinewood hearth dark (`#1f1c18`), warm beeswax candlelit amber (`#a65514` Light / `#f0a85b` Dark), matte sage stoneware ceramics (`#3b5d47` Light / `#8fc49e` Dark), and stitched yarn seams** — realized inside the fictional Aarhus hearth and craft studio **LYNG & ARNE**（丹麦炉火织物工坊 · HYG-19）.

---

## 1. Philosophy & Visual Thesis: Tactile Danish Hearth Warmth & Stitched Wool Craft, Distinct from Nordic Kinfolk & Terracotta Slow Living

Picture a January afternoon in Aarhus at 3:40 PM: coastal twilight settles outside frosted double-paned windows while inside, three hand-dipped beeswax tapers pool honeyed amber across an oiled pine table. A heavy fisherman-rib sheep-wool throw rests over a birch chair; beside an open paperback sits a speckled sage stoneware mug breathing faint cardamom steam. Nothing competes for attention, yet every surface invites the touch of a bare hand.

**Scandinavian Hygge** translates that unmistakable domestic sanctuary into a dual-polarity digital design system — deliberately differentiated from neighboring `calm-organic` visual movements:

- **Distinct from Nordic Kinfolk (`nordic-kinfolk`)**: Nordic Kinfolk captures austere Copenhagen slow-living print editorial — crisp 1px museum hairlines, wide gallery margins, muted fjord slate (`#4a5560`), and architectural stillness. Scandinavian Hygge shifts from gallery observation to **lived-in domestic hearth warmth**: cushioned `14px` wool-soft corners, dashed knit-stitch dividers (`.hyg-knit-stitch`), glowing beeswax candle tapers (`<HygCandleHearth>`), matte sage stoneware warmth gauges (`<HygStonewareGauge>`), and deep charred-pinewood evening surfaces (`#1f1c18` / `#28241e` / `#322c24`) warmed by true honey-amber candlelight (`#a65514` Light / `#f0a85b` Dark).
- **Distinct from Terracotta Mediterranean (`terracotta-mediterranean`)**: Mediterranean limewash celebrates dry Aegean summer sun, whitewashed travertine plaster arches, cobalt wooden shutters, and sun-baked earthenware. Scandinavian Hygge embraces **northern winter shelter**: unbleached oatmeal linen (`#f5efe6`), damp pinewood hearths, hand-knitted wool textures, muted sage-ash ceramic glazes (`#3b5d47`), and gentle indoor beeswax luminescence rather than harsh Mediterranean noon light.
- **Distinct from Japanese Kissa Vinyl (`japanese-kissa-vinyl`)**: Showa Tokyo listening bars center on vertical paper Obi strips, lacquered walnut hi-fi cabinets, spinning `33⅓ RPM` vinyl platters, and analog VU ballistics. Scandinavian Hygge replaces mechanical audio precision with **textile softness and hearth rituals**: soft optical serif curves (`Fraunces`), rounded stoneware mugs, gentle candle-flame breath, and calm evening ritual journals.
- **Distinct from Botanical Herbarium (`botanical-herbarium`)**: Botanical monographs rely on copperplate intaglio lines, museum accession stamps, and archival taxonomy grids. Scandinavian Hygge trades taxonomic rigor for **intimate comfort**: welcoming `Plus Jakarta Sans` body prose, cushioned card geometry, and warm sensory controls calibrated around candles, blankets, and steeped tea.

### Five Non-Negotiable LYNG & ARNE Hearth Laws

1. **Oatmeal Linen Daylight × Pinewood Hearth Dark**: Light mode (`:root`, default) lays every interface onto unbleached oatmeal linen (`#f5efe6`), lifted onto cream ceramic cards (`#fcf9f3`) and woven wool trays (`#efe7da`) with warm peat-brown inks (`#1f1c18`). Dark mode (`.dark`) dims the room into a pinewood hearth evening (`#1f1c18` canvas → `#28241e` timber shelf → `#322c24` wool plinth) illuminated gently by amber candlelight (`#f0a85b`) without a single drop of sterile blue-black.
2. **Candlelit Amber & Sage Stoneware Dual-Tone Switching**: Users toggle live between **Candle Amber** (`.hyg-tone-amber`, invoking glowing beeswax tapers) and **Sage Stoneware** (`.hyg-tone-sage`, invoking matte ash-glazed Nordic ceramics) via `<HygToneSwitcher>` while preserving verified `>= 4.99:1` WCAG 2.1 AA contrast across every surface and badge.
3. **Tactile Wool-Stitch Geometry (`.hyg-knit-stitch`)**: Cards embrace generous `14px` corners (`--hyg-radius-card`) and quiet `2px dashed` yarn-stitch dividers (`--hyg-knit-stitch`) that subtly reference Danish knitwear seams without adding noisy drop shadows or synthetic textures.
4. **Sensory Hearth Instruments (`<HygCandleHearth>` & `<HygStonewareGauge>`)**: Interactive SVG candles respond directly to the user's candle-count slider (`1–5` beeswax tapers) and flame-motion toggle, while the stoneware mug gauge tracks tea steep temperature (`65°C–95°C`) and room warmth (`18°C–24°C`) with unhurried steam wisps that pause cleanly under `prefers-reduced-motion`.
5. **Zero Clinical Chrome or Harsh Cold Grays**: Every border (`#d4c6b2` L / `#484035` D), muted caption (`#595044` L / `#bfb2a0` D), and shadow (`rgba(31, 28, 24, 0.22)`) retains organic flax, oat, and smoked-pine warmth. Never inject `#ffffff` clinical cards, Tailwind cool slate, or neon orange saturation into a LYNG & ARNE screen.

---

## 2. Color & Surface Hierarchy: Oatmeal Linen Daylight (`:root`) & Pinewood Hearth Dark (`.dark`)

All tokens live strictly under the `--hyg-*` namespace in `tokens.css`, declaring explicit `color-scheme: light;` on `:root` and `color-scheme: dark;` on `.dark`. Every ink, primary button, hover surface, and alpha-composited soft badge has been mathematically audited to clear `>= 4.99:1` WCAG 2.1 AA across all five surface elevations, including worst-case highlighted table rows (`--hyg-bg-active`).

| Token (`tokens.css`)  | `:root` Oatmeal Linen (Default)          | `.dark` Pinewood Hearth Dark           | Domestic Hearth Role                                                  |
| :-------------------- | :--------------------------------------- | :------------------------------------- | :-------------------------------------------------------------------- |
| `--hyg-bg`            | `#f5efe6` (Oatmeal Linen)                | `#1f1c18` (Charred Pinewood Hearth)    | Root viewport backdrop with linen / candle ambient wash (`.hyg-root`) |
| `--hyg-bg-deep`       | `#ebe2d4` (Pressed Flax Backing)         | `#161310` (Deep Hearth Alcove)         | Recessed form inputs, quote alcoves & ritual slips (`.hyg-alcove`)    |
| `--hyg-bg-card`       | `#fcf9f3` (Warm Unbleached Cream)        | `#28241e` (Oiled Timber Shelf)         | Primary knitwear & hearth card container (`.hyg-card`)                |
| `--hyg-bg-surface`    | `#efe7da` (Brushed Wool Plinth)          | `#322c24` (Smoked Birch Tray)          | Tab bars, metric swatches & toggle tracks (`.hyg-tray`)               |
| `--hyg-bg-active`     | `#e4d8c6` (Folded Blanket Row)           | `#3a3329` (Warmed Timber Row)          | Selected inventory row & focused craft entry                          |
| `--hyg-ink`           | `#1f1c18` (Peat Hearth Charcoal)         | `#f5efe6` (Oatmeal Cream Ink)          | Primary Fraunces display headings & ritual titles                     |
| `--hyg-ink-sub`       | `#3d362d` (Roasted Oak Ink)              | `#ded4c5` (Soft Flax Prose)            | Fireside notes, yarn specifications & table body copy                 |
| `--hyg-ink-muted`     | `#595044` (AA Warm Taupe Mute)           | `#bfb2a0` (AA Birch Ash Mute)          | Lot numbers, helper captions & Celsius tick labels (`>= 5.62:1`)      |
| `--hyg-border`        | `#d4c6b2` (Woven Linen Seam)             | `#484035` (Pinewood Grain Rule)        | Standard card perimeters & inventory row rules                        |
| `--hyg-border-strong` | `#a29078` (Spun Wool Selvedge)           | `#6b5f4f` (Brushed Timber Bezel)       | Emphasized input frames, outlined buttons & gauge rims                |
| `--hyg-border-faint`  | `#e6dccb` (Fine Loom Thread)             | `#352f27` (Subtle Hearth Hairline)     | Quiet internal section dividers & table separators                    |
| `--hyg-amber`         | `#a65514` (Warm Candlelit Amber)         | `#f0a85b` (Glowing Beeswax Amber)      | Primary candle accent stroke, focus ring & active border              |
| `--hyg-amber-text`    | `#803d0a` (AA Deep Hearth Amber)         | `#f4b066` (AA Luminous Beeswax)        | Readable amber labels, active badges & links (`>= 5.14:1`)            |
| `--hyg-amber-fill`    | `#a65514` (w/ `#fcf9f3` ink)             | `#f0a85b` (w/ `#1f1c18` ink)           | Primary amber CTA button fill paired with `--hyg-on-amber`            |
| `--hyg-amber-hover`   | `#8a440d` (Deepened Amber Hover)         | `#f5bc7d` (Brightened Wick Hover)      | Hover state for amber CTA buttons (`>= 6.86:1`)                       |
| `--hyg-on-amber`      | `#fcf9f3` (Warm Linen White)             | `#1f1c18` (Pinewood Charcoal)          | Guaranteed AA foreground ink atop `--hyg-amber-fill`                  |
| `--hyg-amber-soft`    | `rgba(166, 85, 20, 0.1)`                 | `rgba(240, 168, 91, 0.12)`             | Soft candlelight tint behind amber pills & selected outlines          |
| `--hyg-amber-glow`    | `0 14px 28px -18px rgba(166,85,20,0.34)` | `0 0 26px -8px rgba(240,168,91,0.34)`  | Warm non-text hearth halo around active cards                         |
| `--hyg-sage`          | `#3b5d47` (Sage Stoneware Glaze)         | `#8fc49e` (Soft Kiln Sage)             | Secondary stoneware accent border & ceramic highlight                 |
| `--hyg-sage-text`     | `#2f503a` (AA Deep Sage Ink)             | `#96cba5` (AA Luminous Sage)           | Readable stoneware tags, nominal status & links (`>= 5.35:1`)         |
| `--hyg-sage-fill`     | `#3b5d47` (w/ `#fcf9f3` ink)             | `#8fc49e` (w/ `#161310` ink)           | Secondary stoneware CTA fill paired with `--hyg-on-sage`              |
| `--hyg-sage-hover`    | `#2e4a38` (Deep Glaze Hover)             | `#a6d4b3` (Brightened Sage Hover)      | Hover state for sage CTA fills (`>= 9.28:1`)                          |
| `--hyg-on-sage`       | `#fcf9f3` (Warm Linen White)             | `#161310` (Deep Hearth Ink)            | Guaranteed AA foreground ink atop `--hyg-sage-fill`                   |
| `--hyg-sage-soft`     | `rgba(59, 93, 71, 0.1)`                  | `rgba(143, 196, 158, 0.12)`            | Quiet ceramic glaze tint inside sage badges                           |
| `--hyg-sage-glow`     | `0 14px 28px -18px rgba(59,93,71,0.32)`  | `0 0 26px -8px rgba(143,196,158,0.32)` | Soft kiln-glaze perimeter shadow on active sage cards                 |
| `--hyg-birch`         | `#7d5419` (Toasted Birch Bark)           | `#e0b76a` (Honeyed Birch)              | Tertiary timber border & warm metric badge rim                        |
| `--hyg-birch-text`    | `#6b4714` (AA Toasted Birch Ink)         | `#e8c27a` (AA Warm Honey Ink)          | Readable yarn-weight & wool-origin metadata (`>= 5.20:1`)             |
| `--hyg-berry`         | `#9c2d27` (Nordic Lingonberry)           | `#f08981` (Warm Hearth Coral)          | Validation error bezel & over-temp hearth caution stroke              |
| `--hyg-berry-text`    | `#942823` (AA Lingonberry Ink)           | `#fca19a` (AA Soft Coral Ink)          | Accessible `role="alert"` diagnostics (`>= 4.99:1`)                   |
| `--hyg-accent`        | `var(--hyg-amber-fill)`                  | `var(--hyg-amber-fill)`                | Canonical primary accent export bridge (`--hyg-on-accent`)            |
| `--hyg-tone`          | `var(--hyg-amber)`                       | `var(--hyg-amber)`                     | Live-switchable focus outline & active hearth rim                     |
| `--hyg-tone-text`     | `var(--hyg-amber-text)`                  | `var(--hyg-amber-text)`                | Live-switchable AA accent foreground ink                              |
| `--hyg-tone-fill`     | `var(--hyg-amber-fill)`                  | `var(--hyg-amber-fill)`                | Live-switchable primary CTA fill (`--hyg-on-tone`)                    |
| `--hyg-wax-body`      | `#eadbc3` (Unbleached Beeswax Pillar)    | `#3e3529` (Shadowed Taper Column)      | Decorative beeswax candle shaft inside `<HygCandleHearth>`            |
| `--hyg-ceramic-glaze` | `#dde4dc` (Speckled Sage Glaze)          | `#2c352d` (Kiln-Fireside Glaze)        | Decorative stoneware mug body inside `<HygStonewareGauge>`            |

### Material Layering & Polarity Stewardship

- **Three-Step Linen & Timber Elevation**: Anchor every screen on `.hyg-root` (`--hyg-bg` + `--hyg-linen-wash`), lift domestic craft cards onto `.hyg-card` (`--hyg-bg-card`), group tab switchers and swatches inside `.hyg-tray` (`--hyg-bg-surface`), and tuck inputs, beeswax candle alcoves, and journal excerpts into `.hyg-alcove` (`--hyg-bg-deep`).
- **Amber Text Calibration on Light Linen**: Because `#a65514` (`--hyg-amber-fill`) achieves `5.08:1` against warm ivory `#fcf9f3` on solid buttons yet would soften below `4.5:1` over tinted active rows (`#e4d8c6`), all text-on-surface amber labels and soft badges route strictly through `--hyg-amber-text` (`#803d0a`), guaranteeing `5.14:1` even on alpha-tinted active rows.
- **Balanced Hearth Glow**: Never saturate dark mode with harsh orange spotlights. Keep `--hyg-linen-wash` in `.dark` whisper-soft (`11%` amber and `8%` sage) so the pinewood backdrop feels genuinely restful at night.

---

## 3. Typography & Bilingual Discipline: Fraunces × Plus Jakarta Sans × IBM Plex Mono

Danish domestic publications and craft labels balance warm, softly curved display serifs against welcoming geometric sans-serif copy and quiet monospaced studio lot stamps (`HYG-1904 · 320 g/m² · 21.5°C`). **Scandinavian Hygge** unites these three voices with natural CJK serif and sans fallbacks (`"Noto Serif SC", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB"`):

- **Optical Ceramic Display Serif (`--hyg-font-display`)**: `"Fraunces", "Noto Serif SC", "PingFang SC", "Hiragino Sans GB", Georgia, serif` (`.hyg-display`). Fraunces carries soft, organic terminals and gentle optical contrast that echo hand-thrown stoneware rims, knitted wool curves, and cozy clothbound winter novels.
- **Scandinavian Humanist Body Sans (`--hyg-font-ui`)**: `"Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`. Friendly, open apertures keep fireside essays, material care notes, and switch descriptions airy and effortless to scan across oatmeal linen and pinewood dark surfaces.
- **Craft Lot & Warmth Telemetry Monospace (`--hyg-font-mono`)**: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace` (`.hyg-mono`, `font-variant-numeric: tabular-nums`). Keeps studio lot numbers (`HYG-1904`), room temperatures (`21.5°C`), candle counts (`3 TAPERS`), yarn weights (`320 g/m²`), and live JSON configuration snapshots neatly aligned.

| Typographic Role               | Font Variable        | Size / Leading          | Weight    | Bilingual CJK & Craft Guidance                                                  |
| :----------------------------- | :------------------- | :---------------------- | :-------- | :------------------------------------------------------------------------------ |
| **Hearth Hero H1**             | `--hyg-font-display` | `28px–36px` / `1.16`    | `700`     | Slight `-0.01em` tracking; generous `1.16` leading for warm serif clarity       |
| **Craft Section H2**           | `--hyg-font-display` | `17px–24px` / `1.24`    | `700`     | Pair beneath quiet uppercase `--hyg-font-mono` atelier eyebrows                 |
| **Fireside Journal Excerpt**   | `--hyg-font-display` | `14px` / `1.78`         | `500–600` | Rest inside `.hyg-alcove` with italic warmth for Latin and serene serif for CJK |
| **Body Prose & Ritual Copy**   | `--hyg-font-ui`      | `13px–14.5px` / `1.7`   | `400–500` | Limit horizontal measure to `52ch`; apply `min-w-0` on every flex/grid child    |
| **Kiln Lot & Celsius Readout** | `--hyg-font-mono`    | `10.5px–12.5px` / `1.5` | `500–600` | Enforce `tabular-nums`; reserve wide tracking (`0.12em`) strictly for Latin     |
| **Material Care Badges**       | `--hyg-font-mono`    | `11px` / `1.2`          | `600`     | Soft `6px` woven-tag corners (`WOOL · 320G`, `STONEWARE`, `BEESWAX`)            |

### Bilingual Scandinavian-CJK Reading Rhythm

1. **Gentle Line Height for CJK Comfort**: Chinese paragraphs (`14px`–`14.5px`) sit at `leading-[1.7]` to `leading-[1.75]` so strokes breathe softly over oatmeal linen and pinewood dark without feeling cramped.
2. **Authentic Craft Vocabulary**: Keep authentic textile and ceramic units (`100% Virgin Wool`, `1220°C Stoneware`, `320 g/m²`, `21.5°C`, `HYG-1904`) in crisp `--hyg-font-mono` beside warm Simplified Chinese prose (`奥胡斯粗针初剪羊毛`, `鼠尾草灰釉粗陶杯`, `手工浸制蜂蜡长烛`).
3. **Never Stretch Chinese Headlines**: Restrict wide uppercase letter-spacing (`tracking-[0.12em]`) solely to concise English studio codes (`LYNG & ARNE · AARHUS`) and never apply it to Chinese sentences.

---

## 4. Layout Rhythm, Cushioned Proportions & `390px` Mobile Safety

LYNG & ARNE layouts echo the unhurried geometry of a Scandinavian living room: generous breathing margins, cushioned `14px` card corners, stitched wool horizontal rules, and effortless vertical collapse on `390px` phones.

1. **Centered Hearth Container (`max-w-[1160px]`)**: Every view mounts `.hyg-root min-h-full w-full overflow-x-hidden` wrapping `mx-auto max-w-[1160px] px-4 py-6 sm:px-8 sm:py-9` with relaxed vertical spacing (`space-y-5` or `space-y-6`).
2. **Balanced 12-Column Domestic Splits**: Desktop screens (`lg:grid-cols-12 gap-6`) pair 7- or 8-column hearth manifestos, material ledgers, and ritual journals alongside 5- or 4-column `<HygCandleHearth>` candle banks, `<HygStonewareGauge>` warmth monitors, and stitched craft inspectors. Below `1024px`, every panel stacks cleanly to full width.
3. **Cushioned Textile & Ceramic Radius Ladder**:
   - Hearth cards (`.hyg-card`, `.hyg-card-active`): `--hyg-radius-card` (`14px`)
   - Controls, inputs, ceramic gauges, and alcove trays (`.hyg-tray`, `.hyg-alcove`): `--hyg-radius-ctrl` (`8px`)
   - Woven material tags (`<HygBadge>`): soft `6px` cloth-label corners
   - Toggle switches & live flame dots: `--hyg-radius-pill` (`999px`)
   - Never use razor-sharp `0px` brutalist slabs or glossy neon glass bubbles that clash with soft wool and stoneware.
4. **Knit-Stitch Divider Placement (`.hyg-knit-stitch`)**: Place `border-t: 2px dashed var(--hyg-knit-stitch)` along card footers or optional inspector seams (`<HygKnitCard stitched>`) so the woven craft reference stays poised and airy rather than overwhelming content.
5. **`390px` & `540px` Mobile Zero-Overflow Guarantee**:
   - Every scene wrapper enforces `min-h-full w-full overflow-x-hidden`.
   - Every grid column and flex item declares `min-w-0` so long ritual notes, table entries, and JSON configs never push past `390px`.
   - Multi-column workshop ledgers (`examples/workspace.tsx`) place `<table className="w-full min-w-[540px] ...">` inside an explicit `<div className="overflow-x-auto">`.
   - Ritual copy slips (`examples/landing.tsx`) and JSON profiles (`examples/auth-and-settings.tsx`) always live inside `.hyg-alcove overflow-x-auto`.
   - `<HygToneSwitcher>`, `<HygTabs>`, and ritual pill groups use `flex-wrap` with `gap-1.5` or `gap-2` for calm one-hand thumb tapping.

---

## 5. Component Rules, 7-State Boundaries & Gentle Hearth Motion

### Canonical Hygge Primitives (`primitives.tsx`)

- `<HygHearthMark>`: Clean-room SVG hearth-flame and woven-knit emblem styled strictly via `--hyg-bg-surface`, `--hyg-tone`, `--hyg-tone-fill`, and `--hyg-on-tone`.
- `<HygCandleHearth>`: Interactive SVG beeswax taper candle shelf rendering `1` to `5` lit candles with gentle swaying flames (`.hyg-candle-sway`), subtle wax halos, and live luminance readouts (`1900K · WARM`).
- `<HygStonewareGauge>`: Clean-room matte glazed stoneware mug SVG with animated rising steam wisps (`.hyg-steam-drift`), steep-temperature meter (`65°C–95°C`), and tactile comfort indicator.
- `<HygKnitCard>`: Primary container card (`.hyg-card` / `.hyg-card-active`) with an optional bottom or top stitched wool seam (`stitched`) and breathable padding.
- `<HygToneSwitcher>`, `<HygButton>`, `<HygBadge>`, `<HygInput>`, `<HygToggle>`, `<HygTabs>`, `<HygIcon>`: Complete 7-state domestic control suite with `aria-pressed`, `aria-busy`, `aria-invalid`, `role="alert"`, `role="switch"`, and `role="tablist"`.

### Strict 7-State Tactile Control Contract

| Control State        | Visual & Accessibility Implementation                                                                                                                                                                                          |
| :------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Default**          | Primary hearth triggers use `--hyg-tone-fill` + `--hyg-on-tone`; secondary stoneware triggers use `--hyg-sage-fill` + `--hyg-on-sage`; outlined controls rest on `--hyg-bg-card` + `--hyg-border-strong`.                      |
| **Hover**            | Unhurried `200ms` (`--hyg-dur-tactile`) hearth curve (`--hyg-ease-hearth`), warming button backgrounds or gently lifting table rows onto `--hyg-bg-surface`.                                                                   |
| **Focus-Visible**    | Mandatory crisp `2px` outline (`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hyg-tone)]`).                                                                                              |
| **Active / Pressed** | Quiet tactile cushion press (`active:translate-y-[0.5px]`) evoking soft wool buttons and wooden latch switches.                                                                                                                |
| **Selected**         | Active tabs and tone switchers fill cleanly with `--hyg-tone-fill` + `--hyg-on-tone`; selected outlined buttons enter `--hyg-tone-soft` + `--hyg-tone-text` + `--hyg-tone` rim; active table rows settle on `--hyg-bg-active`. |
| **Loading**          | `<HygButton loading />` sets `disabled` and `aria-busy="true"`, gently pulsing a `Flame` icon (`.hyg-candle-sway`) alongside calm status copy.                                                                                 |
| **Disabled & Error** | Disabled controls drop cleanly to `opacity-45` with `cursor-not-allowed`; invalid `<HygInput>` frames in `--hyg-berry`, sets `aria-invalid="true"`, and surfaces a `role="alert"` message in `--hyg-berry-text`.               |

### Calm Candlelight Motion Doctrine

- **Easing Curve**: `cubic-bezier(0.25, 0.46, 0.45, 0.94)` (`--hyg-ease-hearth`) creates warm, unhurried deceleration free of rubbery bounce.
- **Prefixed Keyframes**:
  - `hyg-candle-sway` (`--hyg-dur-flame: 3.4s`): subtle vertical candle flame breath (`scaleY(1)` ↔ `scaleY(1.06)`, `opacity` `0.96` ↔ `0.78`) restricted solely to decorative flame SVGs and pilot icons.
  - `hyg-steam-drift` (`--hyg-dur-steam: 4.2s`): quiet upward ceramic tea-steam drift (`0px` ↔ `-3px`) inside `<HygStonewareGauge>`.
- **Reduced-Motion Compliance**: `@media (prefers-reduced-motion: reduce)` immediately collapses `.hyg-root`, `.hyg-transition`, `.hyg-candle-sway`, and `.hyg-steam-drift` to `0.01ms` and single iteration for effortless stillness.

---

## 6. WCAG 2.1 AA Contrast Matrix & Dual-Polarity Verification

Both polarities — **Oatmeal Linen Daylight (`:root`, default)** and **Pinewood Hearth Dark (`.dark`)** — have been mathematically audited against WCAG 2.1 AA (`>= 4.5:1` for normal copy, buttons, hover states, and alpha-composited soft badges across ALL five surface elevations including worst-case active ledger rows):

| Pairing                                                              | `:root` Oatmeal Linen Ratio                    | `.dark` Pinewood Hearth Ratio                  | Status     |
| :------------------------------------------------------------------- | :--------------------------------------------- | :--------------------------------------------- | :--------- |
| Primary Ink (`--hyg-ink`) on Canvas (`--hyg-bg`)                     | `#1f1c18` on `#f5efe6` → **14.85:1**           | `#f5efe6` on `#1f1c18` → **14.85:1**           | Pass (AAA) |
| Primary Ink (`--hyg-ink`) on Active Row (`--hyg-bg-active`)          | `#1f1c18` on `#e4d8c6` → **12.07:1**           | `#f5efe6` on `#3a3329` → **10.90:1**           | Pass (AAA) |
| Secondary Ink (`--hyg-ink-sub`) on Active Row (`--hyg-bg-active`)    | `#3d362d` on `#e4d8c6` → **8.47:1**            | `#ded4c5` on `#3a3329` → **8.50:1**            | Pass (AAA) |
| Muted Ink (`--hyg-ink-muted`) on Active Row (`--hyg-bg-active`)      | `#595044` on `#e4d8c6` → **5.62:1**            | `#bfb2a0` on `#3a3329` → **5.99:1**            | Pass (AA+) |
| Amber Primary CTA (`--hyg-on-amber` on `--hyg-amber-fill`)           | `#fcf9f3` on `#a65514` → **5.08:1**            | `#1f1c18` on `#f0a85b` → **8.45:1**            | Pass (AA+) |
| Amber Hover CTA (`--hyg-on-amber` on `--hyg-amber-hover`)            | `#fcf9f3` on `#8a440d` → **6.86:1**            | `#1f1c18` on `#f5bc7d` → **10.00:1**           | Pass (AA+) |
| Sage Stoneware CTA (`--hyg-on-sage` on `--hyg-sage-fill`)            | `#fcf9f3` on `#3b5d47` → **7.03:1**            | `#161310` on `#8fc49e` → **9.30:1**            | Pass (AAA) |
| Amber Soft Badge (`--hyg-amber-text` on `--hyg-amber-soft` / active) | `#803d0a` on `10%` over `#e4d8c6` → **5.14:1** | `#f4b066` on `12%` over `#3a3329` → **5.26:1** | Pass (AA+) |
| Sage Soft Badge (`--hyg-sage-text` on `--hyg-sage-soft` / active)    | `#2f503a` on `10%` over `#e4d8c6` → **5.63:1** | `#96cba5` on `12%` over `#3a3329` → **5.35:1** | Pass (AA+) |
| Birch Soft Badge (`--hyg-birch-text` on `--hyg-birch-soft` / active) | `#6b4714` on `10%` over `#e4d8c6` → **5.20:1** | `#e8c27a` on `12%` over `#3a3329` → **5.72:1** | Pass (AA+) |
| Berry Alert (`--hyg-berry-text` on `--hyg-berry-soft` / active)      | `#942823` on `10%` over `#e4d8c6` → **4.99:1** | `#fca19a` on `12%` over `#3a3329` → **5.20:1** | Pass (AA+) |

### Dual-Polarity Luminance Integrity

- Oatmeal linen daylight luminance (`#f5efe6`, `L = 0.869`) vs. Pinewood hearth dark luminance (`#1f1c18`, `L = 0.012`) yields a `0.857` luminance separation — transitioning effortlessly from frosty Danish daylight to candlelit timber evening while keeping brand identity coherent.
- Zero TSX scenes hardcode polarity-breaking hex values (`#f5efe6`, `#1f1c18`, `#a65514`, `#f0a85b`); every candle flame, mug glaze, knit border, and button reads dynamically from `--hyg-*` tokens.

---

## 7. Anti-Slop Redlines & Danish Hygge Authenticity Guardrails

Avoid these seven failure modes that flatten **Scandinavian Hygge** into generic beige SaaS templates or cliché holiday kitsch:

1. **NO Pale `#f0a85b` Candle Amber Text on Oatmeal Linen Light**: Never place dark-mode `#f0a85b` directly on `#f5efe6` or `#fcf9f3` (fails AA drastically at `~1.9:1`). Always use `--hyg-amber-text` (`#803d0a` in light) for readable text and `--hyg-amber-fill` (`#a65514` paired with `#fcf9f3`) for solid buttons.
2. **NO Stark Pure White `#ffffff` or Cool Zinc Dark Mode**: Swapping `#f5efe6` linen for sterile white or replacing `#1f1c18` pinewood with `#0f172a` slate destroys the tactile wool-and-hearth warmth immediately. Every neutral must carry oat or smoked-wood undertone.
3. **NO Opacity-Dimmed Text Over Tinted Controls**: Never apply `opacity-80` or `opacity-85` onto count labels or sub-captions inside filled tabs, buttons, or badges — keep text at full opacity using verified semantic tokens so contrast never slips under `4.5:1`.
4. **NO Kitschy Fireplace Stock Clipart or Flickering Chaos**: Reject cheesy roaring-fire GIFs, falling snowflakes, or rapid strobe flicker. True Danish hygge motion is barely perceptible: a `3.4s` gentle beeswax breath and `4.2s` stoneware steam rise that respect `prefers-reduced-motion`.
5. **NO Harsh 0px Industrial Boxes or Glossy Glassmorphism**: Avoid razor-sharp brutalist borders and blurred frosted-glass neon cards. Stick faithfully to cushioned `14px` card corners, `8px` birch controls, and subtle `2px dashed` knit-stitch accents.
6. **NO Overflowing Craft Ledgers or Ritual Slips at `390px`**: Wrap all multi-column inventory tables (`min-w-[540px]`), copyable ritual slips, and JSON exports inside explicit `overflow-x-auto` containers within `min-w-0` columns.
7. **NO Unprefixed Keyframes or Redundant CSS `@import` Statements**: Keep all custom properties under `--hyg-*`, classes under `.hyg-*`, keyframes under `hyg-*`, and load web fonts strictly via `brand.json` (`fontImportUrls`).
