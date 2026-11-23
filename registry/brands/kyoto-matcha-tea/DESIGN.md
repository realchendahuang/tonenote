# DESIGN.md — Kyoto Matcha Tea (`kyoto-matcha-tea`)

> Clean-room Kyoto Uji stone-milled matcha and four-and-a-half-mat chashitsu tea-room visual movement honoring **shade-grown Uji matcha green (`#2f592c` Light / `#8cd186` Dark), woven igusa tatami straw (`#efead8`), hand-pinched black raku kiln ceramics (`#171a16`), asymmetric tokonoma hanging-scroll alcoves, and bamboo chasen whisking rituals** — realized through the fictional Kyoto tea pavilion **茶室 宇治翠（CHASHITSU UJISUI · MTC-08）**.

---

## 1. Philosophy & Visual Thesis: Asymmetric Uji Chashitsu Calm & Raku Kiln Tactility, Distinct from Neo-Oriental & Japanese Kissa Vinyl

Slide open the low cedar nijiriguchi entrance of a four-and-a-half-mat tea room along the Uji River at dawn. Morning light filters softly through translucent shoji paper onto freshly woven igusa tatami straw (`#efead8`), bordered by quiet dark-green brocade hems. Inside the asymmetric **tokonoma (`床の間`)** alcove hangs a single vertical scroll; beside the sunken charcoal hearth rests a hand-shaped black **raku chawan (`黒楽茶碗`)** whose dark iron-glaze walls (`#171a16`) frame a luminous pool of stone-milled jade matcha (`#2f592c` / `#8cd186`) whisked to silky microfoam with a hundred-tine bamboo chasen.

**Kyoto Matcha Tea** translates that unhurried Japanese chanoyu architecture into a dual-polarity design system — intentionally distinct from sibling `calm-organic` movements:

- **Distinct from Neo-Oriental (`neo-oriental`)**: Neo-Oriental centers on Chinese Song Dynasty ink-wash aesthetics — cool bleached Xuan paper (`#f4f1ea`), Ru-ware pale celadon, square stone cinnabar chop seals, and Song window-lattice symmetry. Kyoto Matcha Tea belongs explicitly to **Uji chashitsu architecture and raku ceramics**: warmer straw-tinted woven tatami (`#efead8`), dark tatami-hem base bars (`.mtc-tatami-edge`), vivid stone-milled Uji tencha green (`#2f592c` Light / `#8cd186` Dark), hand-shaped black raku kiln dark mode (`#171a16`), and interactive bamboo-whisked matcha bowl instrumentation (`<MtcChawanBowl>`).
- **Distinct from Japanese Kissa Vinyl (`japanese-kissa-vinyl`)**: Showa Tokyo Jazz Kissas inhabit 1974 nocturnal walnut hi-fi listening bars with vacuum-tube amber, aizome indigo LP Obi strips, spinning `33⅓ RPM` vinyl platters, and analog VU needles. Kyoto Matcha Tea leaves urban hi-fi behind for **daylight shoji silence and botanical stone-mill calm**: unhurried `Shippori Mincho` + `Zen Kaku Gothic New` pairing, iron-kettle temperature gauges (`68°C–90°C`), and asymmetric scroll alcoves.
- **Distinct from Botanical Herbarium (`botanical-herbarium`)**: Botanical Herbarium reproduces 18th-century Kew copperplate engravings and Linnaean italic binomial taxonomy on ivory vellum. Kyoto Matcha Tea replaces European specimen classification with **Japanese sensory hospitality (`和敬清寂`)**: seasonal cultivar harvests (`Samidori`, `Okumidori`, `Asahi`), Koicha thick-tea vs. Usucha thin-tea whisking cadence, and tactile ceramic contrast.
- **Distinct from Scandinavian Hygge (`scandinavian-hygge`)**: Danish hygge celebrates wool knit stitches, beeswax taper candles, and cushioned timber living rooms. Kyoto Matcha Tea honors **measured geometric restraint**: crisp `8px` shoji-frame corners, deliberate negative space (`間 / Ma`), quiet vertical scroll typography, and raku kiln mineral stillness.

### Five Non-Negotiable CHASHITSU UJISUI Tea-Room Laws

1. **Woven Tatami Straw Light × Raku Kiln Black-Glaze Dark**: Light mode (`:root`, default) grounds the interface on sun-warmed igusa tatami (`#efead8`), lifted onto shoji washi alcoves (`#f8f5ea`) and cedar trays (`#e9e3cd`). Dark mode (`.dark`) transitions seamlessly into the hand-fired iron glaze of a Kyoto black raku tea bowl (`#171a16` kiln shell → `#20241e` charred cedar alcove → `#292e26` tea-utensil shelf) where luminous matcha microfoam (`#8cd186`) glows softly without synthetic neon glare.
2. **Asymmetric Tokonoma Alcove & Tatami Hem Framing**: Hero modules, active cultivar inspectors, and tea-gathering invitations mount an optional narrow vertical hanging scroll (`<MtcTokonomaScroll>`, `.mtc-tokonoma-scroll`) paired with a calm `3px` woven tatami border hem (`.mtc-tatami-edge`), establishing unmistakable chashitsu spatial hierarchy.
3. **Uji Matcha & Roasted Hojicha Dual-Accent Switching**: Listeners and guests switch live between **Uji Matcha** (`.mtc-tea-matcha`, spring shade-grown tencha) and **Roasted Hojicha** (`.mtc-tea-hojicha`, charcoal-roasted autumn tea stems) via `<MtcTeaSwitcher>`, keeping every surface, control, and soft badge mathematically locked at `>= 4.94:1` WCAG 2.1 AA.
4. **Honest Tea-Utensil Instrumentation (`<MtcChawanBowl>` & `<MtcBrewGauge>`)**: The top-down black-raku chawan SVG visually distinguishes glossy dense **Koicha (濃茶)** from aerated jade **Usucha (薄茶)** microfoam bubbles, responding directly to the iron-kettle water-temperature slider (`68°C–90°C`) and whisking swirl toggle while strictly respecting `prefers-reduced-motion`.
5. **Zero Synthetic Neon Matcha or Sterile Gray Chrome**: Never use candy pastel lime greens (`#4ade80` / `#a3e635`) or clinical blue-gray SaaS dividers. Every border (`#cbc2a4` L / `#3a4236` D), muted label (`#4c5448` L / `#b6b09c` D), and ambient wash preserves organic straw, cedar, and iron-glaze mineral warmth.

---

## 2. Color & Surface Hierarchy: Woven Tatami Straw (`:root`) & Raku Kiln Black-Glaze (`.dark`)

All custom properties reside strictly under the `--mtc-*` prefix in `tokens.css`, declaring explicit `color-scheme: light;` on `:root` and `color-scheme: dark;` on `.dark`. Every ink, solid button, hover surface, hanging scroll, and alpha-composited soft badge has been mathematically verified to exceed `>= 4.94:1` WCAG 2.1 AA across all five surface elevations, including worst-case highlighted table rows (`--mtc-bg-active`).

| Token (`tokens.css`)  | `:root` Woven Tatami Straw (Default)     | `.dark` Raku Kiln Black-Glaze          | Tea-Room Role                                                          |
| :-------------------- | :--------------------------------------- | :------------------------------------- | :--------------------------------------------------------------------- |
| `--mtc-bg`            | `#efead8` (Woven Igusa Tatami Straw)     | `#171a16` (Raku Kiln Black Glaze)      | Root viewport canvas with shoji light / lantern wash (`.mtc-root`)     |
| `--mtc-bg-deep`       | `#e4dec7` (Recessed Hearth Straw)        | `#10120f` (Deep Sunken Ro Hearth)      | Recessed form inputs, chawan stages & scroll quotes (`.mtc-hearth`)    |
| `--mtc-bg-card`       | `#f8f5ea` (Translucent Shoji Washi)      | `#20241e` (Charred Cedar Alcove)       | Primary tokonoma & pavilion card container (`.mtc-alcove`)             |
| `--mtc-bg-surface`    | `#e9e3cd` (Planed Hinoki Tray)           | `#292e26` (Tea-Utensil Shelf)          | Tab rails, cultivar tiles & switch tracks (`.mtc-tray`)                |
| `--mtc-bg-active`     | `#ddd5ba` (Selected Tatami Row)          | `#31372e` (Focused Kiln Row)           | Highlighted harvest row & active preparation card                      |
| `--mtc-ink`           | `#171a16` (Sumi Raku Charcoal Ink)       | `#efead8` (Washi Straw Cream Ink)      | Primary Shippori Mincho headings, cultivar names & labels              |
| `--mtc-ink-sub`       | `#32382f` (Deep Tea-Room Cedar Ink)      | `#d7d1be` (Aged Washi Prose)           | Tasting essays, cultivar profiles & table body copy                    |
| `--mtc-ink-muted`     | `#4c5448` (AA Moss-Ash Mute)             | `#b6b09c` (AA Dried Igusa Mute)        | Lot codes, Celsius scales & helper copy (`>= 5.36:1`)                  |
| `--mtc-border`        | `#cbc2a4` (Shoji Paper Grid Rule)        | `#3a4236` (Dark Raku Glaze Seam)       | Standard alcove borders & harvest table dividers                       |
| `--mtc-border-strong` | `#968d70` (Hinoki Frame Mullion)         | `#586353` (Burnished Kiln Rim)         | Emphasized input bezels, outlined buttons & gauge frames               |
| `--mtc-border-faint`  | `#dfd8bf` (Subtle Straw Weave)           | `#2b3128` (Quiet Inner Alcove Rule)    | Subtle row separators & section dividers                               |
| `--mtc-matcha`        | `#2f592c` (Uji Stone-Milled Matcha)      | `#8cd186` (Luminous Whisked Matcha)    | Primary matcha accent stroke, focus outline & active border            |
| `--mtc-matcha-text`   | `#284d25` (AA Deep Tencha Leaf)          | `#8cd186` (AA Luminous Matcha Ink)     | Readable matcha headings, cultivar tags & soft badges (`>= 5.25:1`)    |
| `--mtc-matcha-fill`   | `#2f592c` (w/ `#f8f5ea` ink)             | `#8cd186` (w/ `#171a16` ink)           | Primary matcha CTA & hanging-scroll fill (`--mtc-on-matcha`)           |
| `--mtc-matcha-hover`  | `#234521` (Deepened Shade-Leaf Hover)    | `#a3de9e` (Brightened Foam Hover)      | Interactive hover fill for matcha buttons (`>= 9.89:1`)                |
| `--mtc-on-matcha`     | `#f8f5ea` (Shoji Washi Cream)            | `#171a16` (Raku Black Glaze)           | Guaranteed AA foreground ink atop `--mtc-matcha-fill`                  |
| `--mtc-matcha-soft`   | `rgba(47, 89, 44, 0.1)`                  | `rgba(140, 209, 134, 0.12)`            | Soft botanical wash behind matcha badges & selected controls           |
| `--mtc-matcha-glow`   | `0 14px 28px -18px rgba(47,89,44,0.34)`  | `0 0 26px -8px rgba(140,209,134,0.34)` | Quiet non-text depth aura around active alcoves                        |
| `--mtc-hojicha`       | `#7f4e1a` (Roasted Hojicha Stem)         | `#dfad72` (Warm Hinoki Amber)          | Secondary roasted-tea accent stroke & hover frame                      |
| `--mtc-hojicha-text`  | `#6e4214` (AA Charcoal Roast Ink)        | `#e5b57c` (AA Warm Cedar Ink)          | Readable hojicha labels & autumn roast badges (`>= 5.15:1`)            |
| `--mtc-hojicha-fill`  | `#7f4e1a` (w/ `#f8f5ea` ink)             | `#dfad72` (w/ `#171a16` ink)           | Secondary hojicha CTA & scroll band fill (`--mtc-on-hojicha`)          |
| `--mtc-hojicha-hover` | `#693f13` (Deep Roast Hover)             | `#ebc290` (Golden Stem Hover)          | Hover state for hojicha buttons (`>= 8.29:1`)                          |
| `--mtc-on-hojicha`    | `#f8f5ea` (Shoji Washi Cream)            | `#171a16` (Raku Black Glaze)           | Guaranteed AA foreground atop `--mtc-hojicha-fill`                     |
| `--mtc-hojicha-soft`  | `rgba(127, 78, 26, 0.1)`                 | `rgba(223, 173, 114, 0.12)`            | Soft roasted-cedar tint inside hojicha badges                          |
| `--mtc-hojicha-glow`  | `0 14px 28px -18px rgba(127,78,26,0.32)` | `0 0 26px -8px rgba(223,173,114,0.32)` | Gentle evening-lantern perimeter warmth on active cards                |
| `--mtc-celadon`       | `#2c6158` (Celadon Tea Caddy)            | `#7ac7b8` (Pale Celadon Glaze)         | Tertiary porcelain border & spring water status accent                 |
| `--mtc-celadon-text`  | `#24524a` (AA Deep Celadon Ink)          | `#84cfc1` (AA Luminous Celadon Ink)    | Readable water-mineral & origin metadata (`>= 5.26:1`)                 |
| `--mtc-hanko`         | `#9b2c22` (Kyoto Hanko Vermilion)        | `#f28c82` (Kiln Coral Vermilion)       | Validation error rim & over-boil temperature warning stroke            |
| `--mtc-hanko-text`    | `#91261e` (AA Deep Hanko Seal Ink)       | `#fca29a` (AA Soft Coral Seal Ink)     | Accessible `role="alert"` pass diagnostics (`>= 4.94:1`)               |
| `--mtc-accent`        | `var(--mtc-matcha-fill)`                 | `var(--mtc-matcha-fill)`               | Canonical primary accent export bridge (`--mtc-on-accent`)             |
| `--mtc-tea`           | `var(--mtc-matcha)`                      | `var(--mtc-matcha)`                    | Live-switchable focus outline & active alcove rim                      |
| `--mtc-tea-text`      | `var(--mtc-matcha-text)`                 | `var(--mtc-matcha-text)`               | Live-switchable AA tea foreground ink                                  |
| `--mtc-tea-fill`      | `var(--mtc-matcha-fill)`                 | `var(--mtc-matcha-fill)`               | Live-switchable primary CTA fill (`--mtc-on-tea`)                      |
| `--mtc-raku-bowl`     | `#232721` (Matte Black-Raku Clay)        | `#111410` (Deep Fired Raku Glaze)      | Decorative chawan vessel walls inside `<MtcChawanBowl>`                |
| `--mtc-tatami-edge`   | `#3c5439` (Igusa Brocade Mat Hem)        | `#5d7c58` (Shadowed Tatami Hem)        | Signature `3px` woven tatami bottom border accent (`.mtc-tatami-edge`) |

### Spatial Surface Discipline & Tea-Room Contrast

- **Four-and-a-Half-Mat Surface Ladder**: Anchor views on `.mtc-root` (`--mtc-bg` + `--mtc-shoji-wash`), frame serene content inside `.mtc-alcove` (`--mtc-bg-card`), group utensil switches inside `.mtc-tray` (`--mtc-bg-surface`), and sink interactive chawan stages, form inputs, and tea poems into `.mtc-hearth` (`--mtc-bg-deep`).
- **Shade-Grown Green Precision**: In `:root` Woven Tatami Straw, `#2f592c` (`--mtc-matcha-fill`) delivers `7.44:1` against shoji cream (`#f8f5ea`), while `--mtc-matcha-text` (`#284d25`) keeps alpha-tinted badges on active straw rows (`#ddd5ba`) at a rock-solid `5.75:1`.
- **Intentional Tokonoma Scroll Contrast**: Pair vertical hanging scrolls (`<MtcTokonomaScroll>`) in alternating `matcha` vs. `hojicha` tones relative to primary CTA buttons so each alcove reads like an intentional architectural recess rather than decorative clutter.

---

## 3. Typography & Bilingual Discipline: Shippori Mincho × Zen Kaku Gothic New × IBM Plex Mono

Traditional Kyoto tea tins, wooden paulownia boxes (`桐箱`), and chashitsu hanging scrolls weave classical Mincho brush proportions with clean modern Japanese gothic captions and crisp harvest lot stamps (`MTC-0801 · ICHIBANCHA · 78°C`). **Kyoto Matcha Tea** pairs authentic web typography with native CJK fallbacks (`"Noto Serif SC", "Noto Sans SC", "PingFang SC", "Hiragino Sans GB"`):

- **Chashitsu Scroll Mincho Display (`--mtc-font-display`)**: `"Shippori Mincho", "Noto Serif SC", "PingFang SC", "Hiragino Sans GB", Georgia, serif` (`.mtc-display`). Gentle `0.02em` breathing rhythm elevates seasonal cultivar names (`宇治さみどり`, `奥绿初摘`), vertical four-character zen phrases (`和敬清寂`, `一期一会`), and tea-room essays.
- **Calm Kaku-Gothic Body Sans (`--mtc-font-ui`)**: `"Zen Kaku Gothic New", "Noto Sans SC", "PingFang SC", "Hiragino Sans GB", sans-serif`. Refined Japanese gothic strokes pair effortlessly with Simplified Chinese tasting notes, temperature guidance, and form helper text across both straw daylight and black-raku dark surfaces.
- **Stone-Mill & Kettle Monospace (`--mtc-font-mono`)**: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace` (`.mtc-mono`, `font-variant-numeric: tabular-nums`). Aligns Uji lot numbers (`MTC-0801`), water temperatures (`78°C`), shade days (`28 DAYS`), gram ratios (`2.0g / 70mL`), and live JSON profiles cleanly.

| Typographic Role             | Font Variable        | Size / Leading          | Weight    | Bilingual CJK & Tea-Room Guidance                                              |
| :--------------------------- | :------------------- | :---------------------- | :-------- | :----------------------------------------------------------------------------- |
| **Pavilion Hero H1**         | `--mtc-font-display` | `28px–36px` / `1.18`    | `700`     | Breathable `0.02em` tracking; generous leading preserves CJK brushstroke poise |
| **Alcove Section H2**        | `--mtc-font-display` | `17px–24px` / `1.24`    | `700`     | Set beneath quiet uppercase `--mtc-font-mono` harvest eyebrows                 |
| **Tokonoma Scroll (`掛軸`)** | `--mtc-font-display` | `11px` / `1.3`          | `600`     | `.mtc-tokonoma-scroll` (`writing-mode: vertical-rl`, `0.16em`) + lot code      |
| **Chashitsu Essay Quote**    | `--mtc-font-display` | `14px` / `1.78`         | `500–600` | Recessed inside `.mtc-hearth` for contemplative scroll stillness               |
| **Tasting Prose & Notes**    | `--mtc-font-ui`      | `13px–14.5px` / `1.7`   | `400–500` | Restrict line measure to `52ch`; set `min-w-0` on every flex/grid item         |
| **Harvest Code & Temp**      | `--mtc-font-mono`    | `10.5px–12.5px` / `1.5` | `500–600` | Strict `tabular-nums`; reserve wide tracking (`0.12em–0.14em`) for Latin codes |
| **Cultivar Grade Stamps**    | `--mtc-font-mono`    | `11px` / `1.2`          | `600`     | Crisp `4px` paulownia-box label corners (`KOICHA`, `USUCHA`, `78°C`)           |

### Tri-Script (Chinese / Japanese / Latin) Vertical & Horizontal Rules

1. **Restrained Hanging-Scroll Verticality**: Apply `.mtc-tokonoma-scroll` (`writing-mode: vertical-rl; text-orientation: mixed; letter-spacing: 0.16em`) exclusively inside `<MtcTokonomaScroll>` (`px-2 py-3`), keeping inscriptions concise (`4–10` CJK characters or brief Latin codes like `UJI · CHASHITSU`) so vertical accents frame alcoves cleanly without bloating height.
2. **Authentic Chanoyu Terminology**: Retain precise tea-room vocabulary (`Koicha`, `Usucha`, `Hojicha`, `Tencha`, `Chasen`, `Chawan`, `78°C`, `2.0g / 70mL`, `MTC-0801`) in crisp `--mtc-font-mono` beside calm Simplified Chinese notes (`宇治一番茶`, `百本立竹茶筅`, `黑乐窑手捏茶碗`).
3. **Zero Synthetic Letter-Spacing on Chinese Prose**: Keep wide uppercase tracking (`tracking-[0.14em]`) strictly on short Latin studio headers (`CHASHITSU UJISUI · KYOTO`) and never stretch horizontal Chinese paragraphs.

---

## 4. Layout Rhythm, Asymmetric Chashitsu Proportions & `390px` Mobile Safety

CHASHITSU UJISUI layouts honor the asymmetric balance of a four-and-a-half-mat Kyoto tea room: crisp `8px` shoji frames, weighted 7:5 and 8:4 column ratios, grounded tatami-hem footers, and clean single-column flow on `390px` mobile screens.

1. **Centered Pavilion Shell (`max-w-[1160px]`)**: Every view mounts `.mtc-root min-h-full w-full overflow-x-hidden` wrapping `mx-auto max-w-[1160px] px-4 py-6 sm:px-8 sm:py-9` with unhurried vertical cadence (`space-y-5` or `space-y-6`).
2. **Asymmetric 12-Column Alcove Splits**: Desktop grids (`lg:grid-cols-12 gap-6`) pair 7-column or 8-column tokonoma manifestos, cultivar archives, and whisking studios beside 5-column or 4-column `<MtcChawanBowl>` bowls, `<MtcBrewGauge>` kettle thermometers, and vertical-scroll specimen inspectors. Below `1024px`, panels stack calmly into full-width alcoves.
3. **Shoji & Paulownia Geometry**:
   - Tea-room alcove containers (`.mtc-alcove`, `.mtc-alcove-active`): `--mtc-radius-alcove` (`8px`)
   - Utensil triggers, recessed inputs, kettle gauges, and trays (`.mtc-tray`, `.mtc-hearth`): `--mtc-radius-ctrl` (`5px`)
   - Tea-tin harvest stamps (`<MtcBadge>`): crisp `4px` paulownia-box corners
   - Toggle levers & status dots: `--mtc-radius-pill` (`999px`)
   - Never inflate containers into puffy `28px` consumer-app cards that disrupt Japanese joinery proportions.
4. **Tokonoma Scroll Width Budget at `390px`**: `<MtcTokonomaScroll>` occupies only `~30px` (`px-2 py-3`) inside a horizontal `flex` container whose main pane sets `min-w-0 flex-1`, preserving `> 290px` of clean reading space on `390px` screens without clipping.
5. **`390px` & `540px` Mobile Zero-Overflow Checklist**:
   - Every scene root enforces `min-h-full w-full overflow-x-hidden`.
   - Every grid and flex child declares `min-w-0` so long cultivar names, tea-gathering slips, and JSON exports never trigger horizontal scroll.
   - Harvest matrices (`examples/workspace.tsx`) place `<table className="w-full min-w-[540px] ...">` inside an explicit `<div className="overflow-x-auto">`.
   - Tea invitation slips (`examples/landing.tsx`) and JSON profiles (`examples/auth-and-settings.tsx`) reside inside `.mtc-hearth overflow-x-auto`.
   - `<MtcTeaSwitcher>`, `<MtcTabs>`, and preparation pills use `flex-wrap` with `gap-1.5` or `gap-2`.

---

## 5. Component Rules, 7-State Boundaries & Unhurried Chanoyu Motion

### Canonical Matcha Tea-Room Primitives (`primitives.tsx`)

- `<MtcTeaSealMark>`: Clean-room SVG stone-mill & tea-bowl seal styled exclusively through `--mtc-raku-bowl`, `--mtc-tea`, `--mtc-tea-fill`, and `--mtc-on-tea`.
- `<MtcTokonomaScroll>`: Narrow vertical hanging-scroll spine (`.mtc-tokonoma-scroll`) displaying four-character Mincho inscriptions and monospaced harvest numbers on AA-verified `--mtc-matcha-fill` or `--mtc-hojicha-fill`.
- `<MtcChawanBowl>`: Interactive top-down black-raku tea bowl SVG rendering silky jade matcha microfoam (`Usucha` thin tea) or deep glossy emerald nectar (`Koicha` thick tea) with concentric bamboo chasen swirl arcs (`.mtc-foam-swirl`) and quick mode buttons.
- `<MtcBrewGauge>`: Iron-kettle water temperature gauge (`68°C–90°C`) with soft rising steam wisps (`.mtc-kettle-mist`) and clear sweet-spot feedback (`75°C–80°C` ideal umami extraction vs. `> 85°C` bitterness warning).
- `<MtcAlcoveCard>`: Primary shoji alcove card (`.mtc-alcove` / `.mtc-alcove-active`) supporting optional `<MtcTokonomaScroll>` and woven `.mtc-tatami-edge`.
- `<MtcTeaSwitcher>`, `<MtcButton>`, `<MtcBadge>`, `<MtcInput>`, `<MtcToggle>`, `<MtcTabs>`, `<MtcIcon>`: Full 7-state control suite with `aria-pressed`, `aria-busy`, `aria-invalid`, `role="alert"`, `role="switch"`, and `role="tablist"`.

### Strict 7-State Chanoyu Control Contract

| Control State        | Visual & Accessibility Implementation                                                                                                                                                                              |
| :------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Default**          | Primary triggers fill with `--mtc-tea-fill` + `--mtc-on-tea`; secondary roasted triggers fill with `--mtc-hojicha-fill` + `--mtc-on-hojicha`; outlined buttons sit on `--mtc-bg-card` + `--mtc-border-strong`.     |
| **Hover**            | Serene `200ms` (`--mtc-dur-whisk`) tea-room ease (`--mtc-ease-tea`), deepening button fills or guiding table rows gently to `--mtc-bg-surface`.                                                                    |
| **Focus-Visible**    | Mandatory crisp `2px` outline (`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mtc-tea)]`).                                                                                   |
| **Active / Pressed** | Measured `0.5px` resting settle (`active:translate-y-[0.5px]`) mirroring placing a bamboo tea scoop gently upon the tea caddy.                                                                                     |
| **Selected**         | Active tabs and tea switchers invert to `--mtc-tea-fill` + `--mtc-on-tea`; selected outlined controls adopt `--mtc-tea-soft` + `--mtc-tea-text` + `--mtc-tea` rim; active cultivar rows rest on `--mtc-bg-active`. |
| **Loading**          | `<MtcButton loading />` sets `disabled` and `aria-busy="true"`, gently pulsing a `Sparkles` or `Wind` emblem beside steeping copy.                                                                                 |
| **Disabled & Error** | Disabled controls settle to `opacity-45` with `cursor-not-allowed`; invalid `<MtcInput>` outlines in `--mtc-hanko`, sets `aria-invalid="true"`, and renders a `role="alert"` diagnostic in `--mtc-hanko-text`.     |

### Meditative Chanoyu Motion Doctrine

- **Easing Curve**: `cubic-bezier(0.22, 1, 0.36, 1)` (`--mtc-ease-tea`) delivers quiet, weightless deceleration free of jitter or spring overshoot.
- **Prefixed Keyframes**:
  - `mtc-foam-swirl` (`--mtc-dur-swirl: 8.5s`): ultra-slow linear rotation of concentric whisked foam lines inside `<MtcChawanBowl>`, toggleable at will.
  - `mtc-kettle-mist` (`--mtc-dur-mist: 4.6s`): gentle vertical steam lift (`0px` ↔ `-3px`) inside `<MtcBrewGauge>`.
- **Reduced-Motion Compliance**: `@media (prefers-reduced-motion: reduce)` immediately silences `.mtc-root`, `.mtc-transition`, `.mtc-foam-swirl`, and `.mtc-kettle-mist` to `0.01ms` and single iteration.

---

## 6. WCAG 2.1 AA Contrast Matrix & Dual-Polarity Verification

Both polarities — **Woven Tatami Straw Light (`:root`, default)** and **Raku Kiln Black-Glaze Dark (`.dark`)** — have been mathematically audited against WCAG 2.1 AA (`>= 4.5:1` for normal prose, solid buttons, vertical hanging scrolls, hover surfaces, and alpha-composited soft badges across ALL five surface elevations including worst-case active table rows):

| Pairing                                                                    | `:root` Woven Tatami Ratio                     | `.dark` Raku Kiln Dark Ratio                   | Status     |
| :------------------------------------------------------------------------- | :--------------------------------------------- | :--------------------------------------------- | :--------- |
| Primary Ink (`--mtc-ink`) on Canvas (`--mtc-bg`)                           | `#171a16` on `#efead8` → **14.58:1**           | `#efead8` on `#171a16` → **14.58:1**           | Pass (AAA) |
| Primary Ink (`--mtc-ink`) on Active Row (`--mtc-bg-active`)                | `#171a16` on `#ddd5ba` → **11.96:1**           | `#efead8` on `#31372e` → **10.15:1**           | Pass (AAA) |
| Secondary Ink (`--mtc-ink-sub`) on Active Row (`--mtc-bg-active`)          | `#32382f` on `#ddd5ba` → **8.21:1**            | `#d7d1be` on `#31372e` → **8.01:1**            | Pass (AAA) |
| Muted Ink (`--mtc-ink-muted`) on Active Row (`--mtc-bg-active`)            | `#4c5448` on `#ddd5ba` → **5.36:1**            | `#b6b09c` on `#31372e` → **5.64:1**            | Pass (AA+) |
| Matcha Primary CTA (`--mtc-on-matcha` on `--mtc-matcha-fill`)              | `#f8f5ea` on `#2f592c` → **7.44:1**            | `#171a16` on `#8cd186` → **9.68:1**            | Pass (AAA) |
| Matcha Hover CTA (`--mtc-on-matcha` on `--mtc-matcha-hover`)               | `#f8f5ea` on `#234521` → **9.89:1**            | `#171a16` on `#a3de9e` → **11.29:1**           | Pass (AAA) |
| Hojicha Secondary CTA (`--mtc-on-hojicha` on `--mtc-hojicha-fill`)         | `#f8f5ea` on `#7f4e1a` → **6.40:1**            | `#171a16` on `#dfad72` → **8.66:1**            | Pass (AAA) |
| Matcha Soft Badge (`--mtc-matcha-text` on `--mtc-matcha-soft` / active)    | `#284d25` on `10%` over `#ddd5ba` → **5.75:1** | `#8cd186` on `12%` over `#31372e` → **5.25:1** | Pass (AA+) |
| Hojicha Soft Badge (`--mtc-hojicha-text` on `--mtc-hojicha-soft` / active) | `#6e4214` on `10%` over `#ddd5ba` → **5.15:1** | `#e5b57c` on `12%` over `#31372e` → **5.19:1** | Pass (AA+) |
| Celadon Soft Badge (`--mtc-celadon-text` on `--mtc-celadon-soft` / active) | `#24524a` on `10%` over `#ddd5ba` → **5.26:1** | `#84cfc1` on `12%` over `#31372e` → **5.36:1** | Pass (AA+) |
| Hanko Alert (`--mtc-hanko-text` on `--mtc-hanko-soft` / active)            | `#91261e` on `10%` over `#ddd5ba` → **4.94:1** | `#fca29a` on `12%` over `#31372e` → **5.16:1** | Pass (AA+) |

### Dual-Polarity Luminance Integrity

- Woven tatami straw light luminance (`#efead8`, `L = 0.822`) vs. Raku kiln black-glaze dark luminance (`#171a16`, `L = 0.010`) achieves a `0.812` luminance delta — shifting effortlessly from morning shoji light to kiln-fired twilight tea gatherings.
- Zero TSX scenes hardcode polarity-breaking hex values (`#efead8`, `#171a16`, `#2f592c`, `#8cd186`); every tea bowl, scroll band, tatami hem, and button resolves dynamically via `--mtc-*` custom properties.

---

## 7. Anti-Slop Redlines & Kyoto Chashitsu Authenticity Guardrails

Avoid these seven failure modes that reduce **Kyoto Matcha Tea** into generic cafe menus or faux-Zen clipart:

1. **NO Pale `#8cd186` Matcha Text on Tatami Straw Light**: Never paint luminous dark-mode `#8cd186` directly over `#efead8` or `#f8f5ea` (contrast collapses to `~1.7:1`). Always use `--mtc-matcha-text` (`#284d25` Light) for text and `--mtc-matcha-fill` (`#2f592c` with `#f8f5ea`) for solid elements.
2. **NO Neon Boba-Shop Lime or Clinical White Slabs**: Reject fluorescent matcha-latte greens and sterile `#ffffff` / `#09090b` backdrops. Authentic Uji stone-milled tencha has deep botanical shadow, and tatami straw carries warm dried-rush undertone.
3. **NO Opacity-Dimmed Text Inside Colored Badges or Tabs**: Never add `opacity-80` or `opacity-85` to counters or scroll codes resting on colored backgrounds — keep every rendered text span at full opacity so AA ratios hold strictly.
4. **NO Cliché Sakura Petals, Bamboo Clip-Art Borders, or Faux-Brush Fonts**: Real Kyoto chashitsu serenity relies on disciplined `Shippori Mincho` typography, clean shoji lines, grounded tatami hems (`.mtc-tatami-edge`), and honest ceramic bowl geometry.
5. **NO Unreadable Vertical Paragraphs**: Reserve `.mtc-tokonoma-scroll` (`writing-mode: vertical-rl`) strictly for brief 4-to-10-character hanging scroll inscriptions and lot codes inside `<MtcTokonomaScroll>` — never set full prose vertically.
6. **NO Unscrollable Archive Tables or Blown-Out `390px` Alcoves**: Wrap every cultivar harvest table (`min-w-[540px]`), gathering slip, and live JSON block in `overflow-x-auto` inside `min-w-0` wrappers.
7. **NO Unprefixed Keyframes or Redundant `@import` Rules**: Keep all tokens under `--mtc-*`, utility classes under `.mtc-*`, keyframes under `mtc-*`, and web font imports exclusively inside `brand.json` (`fontImportUrls`).
