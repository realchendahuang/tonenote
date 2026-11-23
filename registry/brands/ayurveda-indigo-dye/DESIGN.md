# DESIGN.md — Ayurveda Indigo Dye (`ayurveda-indigo-dye`)

> Clean-room botanical textile and handloom craft visual movement honoring **fermented natural indigo vats (`#1a3461` Light / `#8bb3f5` Dark), unbleached hand-spun khadi cotton (`#f7f3ea` Light / `#121720` Dark), alum-mordanted madder-root brick (`#9b3222` Light / `#f28575` Dark), shibori resist-binding patterns, and hand-stitched selvedge craft** — realized through the fictional botanical atelier **NEEL & KHADI DYEHOUSE**（靛蓝草木染织坊 · IDG-54）.

---

## 1. Philosophy & Visual Thesis: Botanical Indigo Vat Oxidation & Stitched Khadi Craft, Distinct from Botanical Herbarium & Japanese Kissa Vinyl

Step into an open-air indigo dyehouse just after sunrise. Clay vats sunk deep into the courtyard floor hold a living fermented bath of _Indigofera tinctoria_, lime, and jaggery. A bolt of unbleached hand-spun **khadi cotton (`#f7f3ea`)** — folded, clamped, or bound with waxed linen thread in classic **shibori** resist pleats — slips quietly beneath the surface. Lift it into morning air and the pale chartreuse bath oxidizes before your eyes into sky blue, then deep maritime navy, and after eight patient immersions into luminous **midnight indigo (`#1a3461` / `#121720`)**, bordered along its selvedge by a single red running stitch dyed in **madder root (`#9b3222` / `#f28575`)**.

**Ayurveda Indigo Dye** channels that living botanical craft into a dual-polarity design system — intentionally differentiated from neighboring `calm-organic` movements:

- **Distinct from Botanical Herbarium (`botanical-herbarium`)**: Botanical Herbarium reproduces 18th-century European copperplate flora engravings, italic Linnaean binomials, and museum accession double frames on aged vellum. Ayurveda Indigo Dye centers on **living textile craft and natural dye chemistry**: unbleached khadi cotton warmth (`#f7f3ea`), interactive multi-dip indigo oxidation steps (`1` to `8` immersions, `<IdgDyeVatSwatch>`), geometric shibori resist cloth plates (`<IdgShiboriSwatch>`), and red madder-thread selvedge stitching (`.idg-selvedge-rule`).
- **Distinct from Japanese Kissa Vinyl (`japanese-kissa-vinyl`)**: Although Showa Jazz Kissa sleeves occasionally feature aizome indigo Obi bands, Japanese Kissa Vinyl is a nocturnal walnut-and-vacuum-tube audio salon. Ayurveda Indigo Dye is **daylight-first handloom cotton and Ayurvedic herbal pigment craft**: crisp khadi white-cream canvas (`#f7f3ea`), cool fermented midnight vat dark (`#121720`), madder-root brick, myrobalan turmeric ochre, and neem leaf green.
- **Distinct from Desert Adobe Santa Fe (`desert-adobe-santa-fe`)**: Santa Fe adobe revolves around Southwestern red-sand earthen plaster, piñon viga beams, and copper-turquoise silver inlay. Ayurveda Indigo Dye replaces masonry with **woven warp-and-weft textiles**: dashed red running-stitch selvedges, pleated cloth geometry, and deep botanical blues anchored in cotton fiber.
- **Distinct from Scandinavian Hygge (`scandinavian-hygge`)**: Danish hygge celebrates winter hearth beeswax candles and oatmeal sheep wool. Ayurveda Indigo Dye honors **warm-climate botanical dyeing (`Ayurvastra`)**: crisp breathable cotton, botanical pH alchemy (`pH 10.6`), and crisp contrast between raw khadi and saturated natural indigo.

### Five Non-Negotiable NEEL & KHADI Dyehouse Laws

1. **Unbleached Khadi Cotton Light × Midnight Indigo Vat Dark**: Light mode (`:root`, default) anchors every screen in warm, unbleached hand-spun khadi cotton (`#f7f3ea` canvas → `#fdfbf5` fresh swatch card → `#f0eade` wooden loom bench). Dark mode (`.dark`) descends into the quiet depth of a fermented indigo dye vat (`#121720` vat shell → `#1a212e` loom frame → `#222b3b` immersion trough) illuminated cleanly by sky-dip indigo (`#8bb3f5`) and coral madder root (`#f28575`).
2. **Natural Indigo & Madder-Root Dual-Bath Switching**: Users toggle seamlessly between **Natural Indigo** (`.idg-dye-indigo`, fermented _Indigofera_ vat) and **Madder Root** (`.idg-dye-madder`, _Rubia cordifolia_ alum mordant) via `<IdgDyeSwitcher>` while maintaining mathematically verified `>= 5.11:1` WCAG 2.1 AA contrast across every surface and badge.
3. **Red-Thread Stitched Selvedge Accent (`.idg-selvedge-rule`)**: Passing `selvedge` to `<IdgSelvedgeCard>` marks the left edge of active cloth cards with a crisp `3px dashed` madder-thread selvedge (`--idg-selvedge-thread`), honoring authentic shuttle-loom fabric borders without eating horizontal reading space.
4. **Honest Dye-Vat & Shibori Craft Instruments (`<IdgDyeVatSwatch>` & `<IdgShiboriSwatch>`)**: Scrubbing the immersion slider (`1–8` dips) visibly deepens the eight-step oxidation swatch strip and updates dye saturation inside the live SVG shibori pattern cloth (`Kanoko` tie-dots, `Arashi` pole-wrap stripes, `Itajime` clamped squares, `Kumo` pleated webs) while strictly obeying `prefers-reduced-motion`.
5. **Zero Synthetic Cobalt Neon or Bleached Paper Glare**: Reject electric royal-blue SaaS primaries (`#2563eb`) and sterile pure `#ffffff` / `#000000` slabs. Authentic natural indigo always carries muted botanical depth, and unbleached khadi retains subtle warm raw-cotton creaminess.

---

## 2. Color & Surface Hierarchy: Unbleached Khadi Cotton (`:root`) & Midnight Dye Vat (`.dark`)

All tokens live strictly under the `--idg-*` namespace in `tokens.css`, declaring explicit `color-scheme: light;` on `:root` and `color-scheme: dark;` on `.dark`. Every foreground ink, primary CTA, hover fill, and alpha-composited soft badge has been mathematically audited to clear `>= 5.11:1` WCAG 2.1 AA across all five surface elevations, including worst-case active table rows (`--idg-bg-active`).

| Token (`tokens.css`)    | `:root` Unbleached Khadi (Default)       | `.dark` Midnight Indigo Vat            | Botanical Dyehouse Role                                                |
| :---------------------- | :--------------------------------------- | :------------------------------------- | :--------------------------------------------------------------------- |
| `--idg-bg`              | `#f7f3ea` (Unbleached Khadi Cotton)      | `#121720` (Midnight Fermented Vat)     | Root viewport canvas with khadi / vat wash (`.idg-root`)               |
| `--idg-bg-deep`         | `#ece5d6` (Pressed Cotton Batting)       | `#0b0f16` (Deep Vat Sediment Well)     | Recessed dye troughs, inputs & mordant quotes (`.idg-vat`)             |
| `--idg-bg-card`         | `#fdfbf5` (Fresh Loom Swatch Card)       | `#1a212e` (Night Loom Panel)           | Primary textile & dyehouse card container (`.idg-cloth`)               |
| `--idg-bg-surface`      | `#f0eade` (Wooden Shuttle Bench)         | `#222b3b` (Indigo Trough Rim)          | Tab rails, sample tiles & toggle tracks (`.idg-loom`)                  |
| `--idg-bg-active`       | `#e5dccb` (Folded Cloth Batch Row)       | `#283346` (Immersed Ledger Row)        | Highlighted batch row & selected dye recipe                            |
| `--idg-ink`             | `#121720` (Deep Indigo-Sumi Ink)         | `#f7f3ea` (Raw Khadi Cream Ink)        | Primary Lora serif headings & cloth titles                             |
| `--idg-ink-sub`         | `#2f394a` (Washed Denim-Slate Ink)       | `#d9deea` (Soft Cotton-Mist Prose)     | Mordant journals, weave notes & table copy                             |
| `--idg-ink-muted`       | `#4b5669` (AA Mineral Ash Mute)          | `#b3bdd0` (AA Pale Sky-Dip Mute)       | Lot numbers, vat pH scales & helper captions (`>= 5.44:1`)             |
| `--idg-border`          | `#cfc7b5` (Spun Cotton Warp Seam)        | `#334057` (Indigo Loom Frame Rule)     | Standard cloth perimeters & ledger dividers                            |
| `--idg-border-strong`   | `#92949c` (Twisted Linen Binding)        | `#516382` (Oxidized Vat Rim)           | Emphasized input frames, outlined triggers & swatch borders            |
| `--idg-border-faint`    | `#e4ddd0` (Fine Weft Hairline)           | `#253042` (Subtle Vat Hairline)        | Delicate table separators & section dividers                           |
| `--idg-indigo`          | `#1a3461` (Fermented Natural Indigo)     | `#8bb3f5` (Luminous Sky-Dip Indigo)    | Primary indigo accent stroke, focus ring & active border               |
| `--idg-indigo-text`     | `#1a3461` (AA Deep Vat Indigo Ink)       | `#99bef7` (AA Sky-Dip Indigo Ink)      | Readable indigo headings, dip tags & soft badges (`>= 5.33:1`)         |
| `--idg-indigo-fill`     | `#1a3461` (w/ `#fdfbf5` ink)             | `#8bb3f5` (w/ `#121720` ink)           | Primary indigo CTA fill paired with `--idg-on-indigo`                  |
| `--idg-indigo-hover`    | `#12264a` (Eight-Dip Indigo Hover)       | `#a5c5f8` (Brightened Sky Hover)       | Interactive hover state for indigo fills (`>= 10.21:1`)                |
| `--idg-on-indigo`       | `#fdfbf5` (Fresh Khadi Ivory)            | `#121720` (Midnight Vat Ink)           | Guaranteed AA foreground ink atop `--idg-indigo-fill`                  |
| `--idg-indigo-soft`     | `rgba(26, 52, 97, 0.1)`                  | `rgba(139, 179, 245, 0.12)`            | Soft botanical indigo wash inside badges & selected pills              |
| `--idg-indigo-glow`     | `0 14px 28px -18px rgba(26,52,97,0.34)`  | `0 0 26px -8px rgba(139,179,245,0.34)` | Quiet non-text depth aura around active cloth cards                    |
| `--idg-madder`          | `#9b3222` (Madder-Root Brick)            | `#f28575` (Warm Madder Coral)          | Secondary madder border, selvedge accent & error bezel                 |
| `--idg-madder-text`     | `#86281a` (AA Deep Madder Ink)           | `#f99c8e` (AA Luminous Madder Ink)     | Readable madder tags & `role="alert"` diagnostics (`>= 5.11:1`)        |
| `--idg-madder-fill`     | `#9b3222` (w/ `#fdfbf5` ink)             | `#f28575` (w/ `#121720` ink)           | Secondary madder CTA fill paired with `--idg-on-madder`                |
| `--idg-madder-hover`    | `#802719` (Deep Root Hover)              | `#f79f92` (Soft Coral Hover)           | Hover state for madder fills (`>= 8.83:1`)                             |
| `--idg-on-madder`       | `#fdfbf5` (Fresh Khadi Ivory)            | `#121720` (Midnight Vat Ink)           | Guaranteed AA foreground ink atop `--idg-madder-fill`                  |
| `--idg-madder-soft`     | `rgba(155, 50, 34, 0.1)`                 | `rgba(242, 133, 117, 0.12)`            | Soft brick wash inside madder badges & alerts                          |
| `--idg-madder-glow`     | `0 14px 28px -18px rgba(155,50,34,0.34)` | `0 0 26px -8px rgba(242,133,117,0.32)` | Subtle madder perimeter depth on active cards                          |
| `--idg-turmeric`        | `#7c5610` (Myrobalan Turmeric Ochre)     | `#e5bc68` (Sunlit Haldi Gold)          | Tertiary mordant border & warm botanical highlight                     |
| `--idg-turmeric-text`   | `#69470b` (AA Deep Turmeric Ink)         | `#ebc678` (AA Golden Turmeric Ink)     | Readable mordant-bath & pH metadata (`>= 5.44:1`)                      |
| `--idg-neem`            | `#2b5b3e` (Neem Leaf Herbal Bath)        | `#8ac99e` (Soft Neem Leaf)             | Verified guild status & healthy vat fermentation indicator             |
| `--idg-neem-text`       | `#245036` (AA Deep Neem Ink)             | `#92d1a6` (AA Luminous Neem Ink)       | Readable fermentation-ready & check-in confirmations (`>= 5.62:1`)     |
| `--idg-accent`          | `var(--idg-indigo-fill)`                 | `var(--idg-indigo-fill)`               | Canonical primary accent export bridge (`--idg-on-accent`)             |
| `--idg-dye`             | `var(--idg-indigo)`                      | `var(--idg-indigo)`                    | Live-switchable focus outline & active cloth rim                       |
| `--idg-dye-text`        | `var(--idg-indigo-text)`                 | `var(--idg-indigo-text)`               | Live-switchable AA dye foreground ink                                  |
| `--idg-dye-fill`        | `var(--idg-indigo-fill)`                 | `var(--idg-indigo-fill)`               | Live-switchable primary CTA fill (`--idg-on-dye`)                      |
| `--idg-selvedge-thread` | `#9b3222` (Madder Selvedge Stitch)       | `#f28575` (Coral Selvedge Stitch)      | Signature `3px dashed` left-edge running stitch (`.idg-selvedge-rule`) |

### Botanical Pigment Pairing & Contrast Stewardship

- **Woven Cotton Surface Ladder**: Ground screens on `.idg-root` (`--idg-bg` + `--idg-khadi-wash`), present folded cloth specs on `.idg-cloth` (`--idg-bg-card`), mount loom tab controls on `.idg-loom` (`--idg-bg-surface`), and recess dye-vat meters, form inputs, and recipe excerpts inside `.idg-vat` (`--idg-bg-deep`).
- **Dark-Mode Indigo Readability Calibration**: While `#8bb3f5` (`--idg-indigo-fill`) delivers `8.44:1` with midnight ink `#121720` on solid buttons, readable indigo text over tinted active rows (`#283346` + `12%` indigo wash) steps cleanly to `--idg-indigo-text` (`#99bef7`), maintaining a comfortable `5.33:1` AA+ margin.
- **Restrained Botanical Quartet**: Use natural indigo and madder root as primary dyehouse poles, saving myrobalan turmeric (`--idg-turmeric-text`) for mordant notes and neem leaf (`--idg-neem-text`) for healthy vat status so screens never turn into chaotic rainbow palettes.

---

## 3. Typography & Bilingual Discipline: Lora × Source Sans 3 × JetBrains Mono

Handloom sample books, Indian textile block-print catalogues, and Japanese shibori manuals unite calligraphic serif titles with airy editorial sans-serif descriptions and crisp monospaced bath logs (`IDG-5401 · 6 DIPS · pH 10.6`). **Ayurveda Indigo Dye** delivers this tri-part typography with native CJK fallbacks (`"Noto Serif SC", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB"`):

- **Textile Monograph Serif (`--idg-font-display`)**: `"Lora", "Noto Serif SC", "PingFang SC", "Hiragino Sans GB", Georgia, serif` (`.idg-display`). Subtle brushed calligraphy curves lend quiet humanity to cloth names (`卡迪原棉六浸靛`, `岚绞斜纹染布`), dyehouse headings, and italicized botanical quotes.
- **Khadi-Weave Humanist Sans (`--idg-font-ui`)**: `"Source Sans 3", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`. Generous x-height and open counters keep mordant ratios, thread counts, and switch descriptions crisp across both cotton daylight and midnight vat dark.
- **Vat Chemistry & Loom Monospace (`--idg-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` (`.idg-mono`, `font-variant-numeric: tabular-nums`). Aligns lot stamps (`IDG-5401`), dip counts (`6 DIPS`), yarn counts (`60s KHADI`), vat alkalinity (`pH 10.6`), and live JSON profiles.

| Typographic Role           | Font Variable        | Size / Leading          | Weight    | Bilingual CJK & Textile Guidance                                         |
| :------------------------- | :------------------- | :---------------------- | :-------- | :----------------------------------------------------------------------- |
| **Dyehouse Hero H1**       | `--idg-font-display` | `28px–36px` / `1.16`    | `700`     | Slight `-0.01em` tracking; serene calligraphic rhythm for CJK & Latin    |
| **Swatch Section H2**      | `--idg-font-display` | `17px–24px` / `1.24`    | `700`     | Pair under uppercase `--idg-font-mono` lot eyebrows (`NEEL & KHADI`)     |
| **Mordant Journal Quote**  | `--idg-font-display` | `14px` / `1.76`         | `500–600` | Recessed inside `.idg-vat` for tactile swatch-book depth                 |
| **Craft Prose & Recipes**  | `--idg-font-ui`      | `13px–14.5px` / `1.7`   | `400–500` | Cap prose measure at `52ch`; set `min-w-0` on every flex/grid wrapper    |
| **Vat pH & Thread Count**  | `--idg-font-mono`    | `10.5px–12.5px` / `1.5` | `500–600` | Strict `tabular-nums`; reserve wide tracking (`0.12em`) solely for Latin |
| **Dye-Bath Sample Stamps** | `--idg-font-mono`    | `11px` / `1.2`          | `600`     | Crisp `4px` woven-tag corners (`6 DIPS`, `pH 10.6`, `60s KHADI`)         |

### Bilingual Textile-CJK Reading Rules

1. **Preserve Authentic Dye & Weaving Vocabulary**: Keep technical textile and dye terms (`Khadi`, `Shibori`, `Kanoko`, `Arashi`, `Itajime`, `Kumo`, `pH 10.6`, `60s Cotton`, `IDG-5401`) in crisp `--idg-font-mono` alongside warm Simplified Chinese prose (`自然发酵木蓝靛缸`, `明矾茜草根媒染`, `手工平针赤红织边`).
2. **Unhurried Chinese Line Spacing**: Body copy (`13.5px–14.5px`) rests at `leading-[1.7]` so unbleached cotton cards feel calm and editorial rather than dense.
3. **Never Over-Track Chinese Headlines**: Apply wide uppercase letter-spacing (`tracking-[0.12em]`) solely to short Latin metadata headers (`NEEL & KHADI · DYEHOUSE`) and never to Chinese prose.

---

## 4. Layout Rhythm, Loom-Bolt Proportions & `390px` Mobile Safety

NEEL & KHADI layouts reflect the crisp, measured geometry of folded handloom cloth bolts: `10px` folded-swatch corners, red-stitched left selvedge edges, calm 7:5 and 8:4 desktop proportions, and zero-overflow vertical stacking on `390px` phones.

1. **Centered Dyehouse Shell (`max-w-[1160px]`)**: Every view mounts `.idg-root min-h-full w-full overflow-x-hidden` wrapping `mx-auto max-w-[1160px] px-4 py-6 sm:px-8 sm:py-9` with relaxed vertical spacing (`space-y-5` or `space-y-6`).
2. **Balanced 12-Column Swatch Splits**: Desktop views (`lg:grid-cols-12 gap-6`) combine 7-column or 8-column dyehouse manifestos, textile ledgers, and shibori studios alongside 5-column or 4-column `<IdgDyeVatSwatch>` oxidation ramps, `<IdgShiboriSwatch>` pattern plates, and stitched swatch inspectors. Below `1024px`, panels stack cleanly to full width.
3. **Folded-Cloth & Loom Geometry**:
   - Textile swatch cards (`.idg-cloth`, `.idg-cloth-active`): `--idg-radius-cloth` (`10px`)
   - Controls, inputs, vat trays, and loom bars (`.idg-loom`, `.idg-vat`): `--idg-radius-ctrl` (`6px`)
   - Dye-bath sample tags (`<IdgBadge>`): crisp `4px` cloth-tag corners
   - Switch levers & status dots: `--idg-radius-pill` (`999px`)
   - Never round cards into bubbly `28px` plastic pills that contradict folded woven cotton.
4. **Left Selvedge Edge Budget (`.idg-selvedge-rule`)**: Passing `selvedge` to `<IdgSelvedgeCard>` applies `border-left: 3px dashed var(--idg-selvedge-thread)`, consuming only `3px` while instantly communicating woven shuttle-loom craft at `390px` and desktop alike.
5. **`390px` & `540px` Mobile Zero-Overflow Guarantee**:
   - Every scene wrapper locks `min-h-full w-full overflow-x-hidden`.
   - Every grid and flex item declares `min-w-0` so long dye formulas, batch codes, and JSON profiles never expand horizontally.
   - Handloom ledgers (`examples/workspace.tsx`) mount `<table className="w-full min-w-[540px] ...">` inside an explicit `<div className="overflow-x-auto">`.
   - Recipe slips (`examples/landing.tsx`) and JSON profiles (`examples/auth-and-settings.tsx`) scroll cleanly inside `.idg-vat overflow-x-auto`.
   - `<IdgDyeSwitcher>`, `<IdgTabs>`, and shibori pattern controls use `flex-wrap` with `gap-1.5` or `gap-2`.

---

## 5. Component Rules, 7-State Boundaries & Vat Oxidation Motion

### Canonical Dyehouse Primitives (`primitives.tsx`)

- `<IdgLoomMark>`: Clean-room SVG shuttle-and-warp emblem rendered purely with `--idg-bg-surface`, `--idg-dye`, `--idg-dye-fill`, and `--idg-madder-fill`.
- `<IdgDyeVatSwatch>`: Interactive 8-step fermented indigo dip ramp (`1` to `8` immersions) visualizing air oxidation from pale sky-dip (`Dip 1`) to midnight indigo (`Dip 8`), complete with clickable dip selectors and pH/saturation readout.
- `<IdgShiboriSwatch>`: Pure-SVG resist-dyed khadi cloth swatch switching live between four authentic techniques — `kanoko` (bound dots), `arashi` (diagonal pole-wrap), `itajime` (clamped grid diamonds), and `kumo` (concentric spiderweb pleats) — whose visual depth scales directly with `dips`.
- `<IdgSelvedgeCard>`: Primary cloth card (`.idg-cloth` / `.idg-cloth-active`) supporting optional red-thread `selvedge` running-stitch left border.
- `<IdgDyeSwitcher>`, `<IdgButton>`, `<IdgBadge>`, `<IdgInput>`, `<IdgToggle>`, `<IdgTabs>`, `<IdgIcon>`: Complete 7-state dyehouse control suite with `aria-pressed`, `aria-busy`, `aria-invalid`, `role="alert"`, `role="switch"`, and `role="tablist"`.

### Strict 7-State Loom Control Contract

| Control State        | Visual & Accessibility Implementation                                                                                                                                                                                   |
| :------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Default**          | Primary triggers fill with `--idg-dye-fill` + `--idg-on-dye`; secondary madder triggers fill with `--idg-madder-fill` + `--idg-on-madder`; outlined buttons sit on `--idg-bg-card` + `--idg-border-strong`.             |
| **Hover**            | Smooth `190ms` (`--idg-dur-stitch`) loom curve (`--idg-ease-loom`), deepening indigo/madder fills or settling batch rows softly onto `--idg-bg-surface`.                                                                |
| **Focus-Visible**    | Mandatory crisp `2px` outline (`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--idg-dye)]`).                                                                                        |
| **Active / Pressed** | Subtle `0.5px` loom-treadle settle (`active:translate-y-[0.5px]`) evoking hand-woven rhythm without jumpy bounce.                                                                                                       |
| **Selected**         | Active tabs and dye switchers invert to `--idg-dye-fill` + `--idg-on-dye`; selected outlined buttons enter `--idg-dye-soft` + `--idg-dye-text` + `--idg-dye` rim; selected ledger rows rest on `--idg-bg-active`.       |
| **Loading**          | `<IdgButton loading />` sets `disabled` and `aria-busy="true"`, softly pulsing a `Droplets` icon (`.idg-vat-ripple`) alongside steeping copy.                                                                           |
| **Disabled & Error** | Disabled controls drop cleanly to `opacity-45` with `cursor-not-allowed`; invalid `<IdgInput>` outlines in `--idg-madder`, sets `aria-invalid="true"`, and displays a `role="alert"` diagnostic in `--idg-madder-text`. |

### Unhurried Botanical Vat Motion Doctrine

- **Easing Curve**: `cubic-bezier(0.25, 0.46, 0.45, 0.94)` (`--idg-ease-loom`) mirrors silk and cotton drawing gently out of a dye bath — zero elastic spring recoil.
- **Prefixed Keyframes**:
  - `idg-vat-ripple` (`--idg-dur-ripple: 4.2s`): quiet surface luminescence breath (`0.92` ↔ `0.56` opacity) limited strictly to tiny vat-active indicators and swatch highlights.
- **Reduced-Motion Compliance**: `@media (prefers-reduced-motion: reduce)` immediately collapses `.idg-root`, `.idg-transition`, and `.idg-vat-ripple` to `0.01ms` and single iteration.

---

## 6. WCAG 2.1 AA Contrast Matrix & Dual-Polarity Verification

Both polarities — **Unbleached Khadi Cotton Light (`:root`, default)** and **Midnight Fermented Indigo Vat Dark (`.dark`)** — have been mathematically audited against WCAG 2.1 AA (`>= 4.5:1` for normal prose, solid buttons, hover states, and alpha-composited soft badges across ALL five surface elevations including worst-case active ledger rows):

| Pairing                                                                       | `:root` Unbleached Khadi Ratio                 | `.dark` Midnight Indigo Vat Ratio              | Status     |
| :---------------------------------------------------------------------------- | :--------------------------------------------- | :--------------------------------------------- | :--------- |
| Primary Ink (`--idg-ink`) on Canvas (`--idg-bg`)                              | `#121720` on `#f7f3ea` → **16.22:1**           | `#f7f3ea` on `#121720` → **16.22:1**           | Pass (AAA) |
| Primary Ink (`--idg-ink`) on Active Row (`--idg-bg-active`)                   | `#121720` on `#e5dccb` → **13.20:1**           | `#f7f3ea` on `#283346` → **11.48:1**           | Pass (AAA) |
| Secondary Ink (`--idg-ink-sub`) on Active Row (`--idg-bg-active`)             | `#2f394a` on `#e5dccb` → **8.55:1**            | `#d9deea` on `#283346` → **9.43:1**            | Pass (AAA) |
| Muted Ink (`--idg-ink-muted`) on Active Row (`--idg-bg-active`)               | `#4b5669` on `#e5dccb` → **5.44:1**            | `#b3bdd0` on `#283346` → **6.72:1**            | Pass (AA+) |
| Indigo Primary CTA (`--idg-on-indigo` on `--idg-indigo-fill`)                 | `#fdfbf5` on `#1a3461` → **11.88:1**           | `#121720` on `#8bb3f5` → **8.44:1**            | Pass (AAA) |
| Indigo Hover CTA (`--idg-on-indigo` on `--idg-indigo-hover`)                  | `#fdfbf5` on `#12264a` → **14.48:1**           | `#121720` on `#a5c5f8` → **10.21:1**           | Pass (AAA) |
| Madder Secondary CTA (`--idg-on-madder` on `--idg-madder-fill`)               | `#fdfbf5` on `#9b3222` → **7.06:1**            | `#121720` on `#f28575` → **7.17:1**            | Pass (AAA) |
| Indigo Soft Badge (`--idg-indigo-text` on `--idg-indigo-soft` / active)       | `#1a3461` on `10%` over `#e5dccb` → **7.62:1** | `#99bef7` on `12%` over `#283346` → **5.33:1** | Pass (AA+) |
| Madder Soft Badge (`--idg-madder-text` on `--idg-madder-soft` / active)       | `#86281a` on `10%` over `#e5dccb` → **5.73:1** | `#f99c8e` on `12%` over `#283346` → **5.11:1** | Pass (AA+) |
| Turmeric Soft Badge (`--idg-turmeric-text` on `--idg-turmeric-soft` / active) | `#69470b` on `10%` over `#e5dccb` → **5.44:1** | `#ebc678` on `12%` over `#283346` → **6.10:1** | Pass (AA+) |
| Neem Soft Badge (`--idg-neem-text` on `--idg-neem-soft` / active)             | `#245036` on `10%` over `#e5dccb` → **5.89:1** | `#92d1a6` on `12%` over `#283346` → **5.62:1** | Pass (AA+) |

### Dual-Polarity Luminance Integrity

- Unbleached khadi cotton light luminance (`#f7f3ea`, `L = 0.898`) vs. Midnight fermented vat dark luminance (`#121720`, `L = 0.008`) delivers a `0.890` luminance separation — transitioning effortlessly from sunlit weaving loom to deep midnight indigo bath while keeping every textile tone crisp.
- Zero TSX scenes hardcode polarity-breaking hex values (`#f7f3ea`, `#121720`, `#1a3461`, `#8bb3f5`); every shibori swatch, vat bar, selvedge seam, and control resolves cleanly through `--idg-*` custom properties.

---

## 7. Anti-Slop Redlines & Botanical Dyehouse Authenticity Guardrails

Avoid these seven failure modes that strip **Ayurveda Indigo Dye** of its woven botanical honesty:

1. **NO Pale `#8bb3f5` Sky Indigo or `#f28575` Madder Text on Khadi Cotton Light**: Never place luminous dark-mode `#8bb3f5` or `#f28575` onto `#f7f3ea` or `#fdfbf5` (fails contrast dramatically below `2.5:1`). Always use `--idg-indigo-text` (`#1a3461`) and `--idg-madder-text` (`#86281a`) in light mode.
2. **NO Synthetic SaaS Cobalt (`#2563eb`) or Pure White Cardboard**: Natural _Indigofera_ blue is deep, desaturated, and mineral-rich; khadi cotton carries unbleached warm creaminess (`#f7f3ea`). Never swap either for generic corporate blue-on-white defaults.
3. **NO Opacity-Dimmed Text Inside Colored Tabs, Buttons, or Badges**: Never attach `opacity-80` or `opacity-85` to counter spans or captions over tinted fills — keep all rendered text at full opacity using verified AA tokens.
4. **NO Busy Background Paisley Clipart Behind Body Copy**: Keep shibori resist geometry strictly contained inside dedicated specimen plates (`<IdgShiboriSwatch>`) so reading surfaces stay calm, unobstructed, and legible.
5. **NO Neon Glowing Indigo Borders or Glassmorphic Blurs**: Woven cotton and matte botanical pigment absorb light softly; avoid sci-fi electric blue drop shadows or frosted acrylic blur overlays.
6. **NO Clipped Batch Tables or Blown-Out `390px` Mobile Views**: Always wrap handloom ledger tables (`min-w-[540px]`), copyable dye slips, and live JSON profiles in `overflow-x-auto` inside `min-w-0` wrappers.
7. **NO Unprefixed Keyframes or Redundant `@import` Statements**: Keep all tokens under `--idg-*`, classes under `.idg-*`, keyframes under `idg-*`, and font URLs exclusively inside `brand.json` (`fontImportUrls`).
