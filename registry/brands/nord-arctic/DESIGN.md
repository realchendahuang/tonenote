# DESIGN.md — Nord Arctic / Svalbard Field Desk (`nord-arctic`)

> Clean-room calm northern workbench & editorial design system grounded in the **four-family Nord arctic palette (Polar Night, Snow Storm, Frost, and muted Aurora), crisp `6px` architectural card geometry, hairline cold-slate dividers, and zero-glare meteorological precision** — engineered for bilingual (`zh` / `en`) research consoles, developer environments, and calm editorial reading tools.

---

## 1. Philosophy & Visual Thesis: Stillness at 78° North

Modern dark interfaces frequently mistake pure `#000000` voids and high-chroma neon gradients for sophistication, creating rapid eye fatigue during long sessions. Nord Arctic takes its optical blueprint from the **sub-zero twilight of the northern polar horizon**: surfaces sit on soft blue-charcoal Polar Night strata (`#2e3440`, `#3b4252`, `#434c5e`) in Dark Mode and diffuse overcast Snow Storm daylight (`#eceff4`, `#f8fafc`, `#e5e9f0`) in Light Mode. Nothing screams for attention; every chromatic highlight carries deliberate functional meaning.

### Non-Negotiable Arctic Craft Laws

1. **Four-Family Chromatic Discipline (Polar Night → Snow Storm → Frost → Aurora)**: Surfaces belong strictly to Polar Night (`.dark`) or Snow Storm (`:root`). Navigation, active tabs, and focus outlines belong strictly to **Frost** (`--nra-frost`, `--nra-frost-text`, `--nra-frost-fill`, `--nra-fjord-fill`). The five **Aurora** pigments (`--nra-aurora-green`, `--nra-aurora-amber`, `--nra-aurora-orange`, `--nra-aurora-red`, `--nra-aurora-purple`) are rationed for telemetry states, syntax semantics, and alert severity — never decorative wallpaper.
2. **Elevation Through Surface Stepping, Not Heavy Shadows**: Dark-mode depth relies on crisp stepping from `--nra-bg-deep` (`#242933`) recessed wells to `--nra-bg` (`#2e3440`) canvas, `--nra-bg-surface` (`#3b4252`) cards, and `--nra-bg-elevated` (`#434c5e`) active tabs and chips, bounded by `1px solid` `--nra-rule` borders rather than bloated drop shadows.
3. **Zero-Glare Contrast Equilibrium**: In Polar Night, primary typography uses Snow Storm `--nra-ink` (`#eceff4`) instead of blinding `#ffffff`, reducing halation on OLED and high-DPI screens while sustaining `10.84:1` AAA readability.
4. **Instrument-Grade Clarity Across Bilingual Prose & Telemetry**: Through the fictional clean-room observatory **Svalbard Field Desk (斯瓦尔巴观测台)**, every layout pairs calm literary field notes with tabular coordinate tables, Base16 YAML snippets, and hairline status pills that read cleanly from `390px` field tablets to widescreen station monitors.

---

## 2. Color & Surface Hierarchy

Nord Arctic defaults to **Polar Night Dark Mode (`.dark`)** and switches cleanly to **Snow Storm Light Mode (`:root`)**. Every token listed below maps 1:1 to `tokens.css` with zero undeclared aliases.

| Token                      | `.dark` (Default — Polar Night)   | `:root` (Snow Storm Light)        | Architectural & Semantic Role                                      |
| :------------------------- | :-------------------------------- | :-------------------------------- | :----------------------------------------------------------------- |
| `--nra-bg`                 | `#2e3440` (Nord0 Polar Night)     | `#eceff4` (Nord6 Snow Storm)      | Primary observatory canvas (`.nra-root`)                           |
| `--nra-bg-deep`            | `#242933` (Deep Polar Night)      | `#dfe5ee` (Recessed Frost Snow)   | Code wells, radio logs, recessed metric trays (`.nra-panel-deep`)  |
| `--nra-bg-surface`         | `#3b4252` (Nord1 Slate)           | `#f8fafc` (Crisp Snow Sheet)      | Primary `6px` cards, form sheets, station panels (`.nra-card`)     |
| `--nra-bg-elevated`        | `#434c5e` (Nord2 Elevated)        | `#e5e9f0` (Nord5 Snow)            | Segmented tab tracks, table headers, secondary pill backgrounds    |
| `--nra-ink`                | `#eceff4` (Nord6 Snow Storm)      | `#2e3440` (Nord0 Polar Night)     | Primary headings, KPI readouts, focal prose                        |
| `--nra-ink-sub`            | `#d8dee9` (Nord4 Snow)            | `#3b4252` (Nord1 Slate)           | Secondary body paragraphs, station descriptions                    |
| `--nra-ink-muted`          | `#bec9dc` (Calibrated Frost Mute) | `#4a5468` (Calibrated Polar Mute) | Timestamps, coordinate captions, line numbers, table metadata      |
| `--nra-rule`               | `#434c5e` (Nord2)                 | `#d0d7e3` (Ice Hairline)          | Standard `1px` card outlines and ledger row rules                  |
| `--nra-rule-strong`        | `#58647c` (Enhanced Nord3)        | `#b4c0d2` (Frost Border)          | Resting input borders, active card boundaries, interactive toggles |
| `--nra-rule-faint`         | `#353c4a`                         | `#dce2ec`                         | Subtle internal dividers inside code buffers and data lists        |
| `--nra-frost`              | `#88c0d0` (Nord8 Frost Cyan)      | `#5e81ac` (Nord10 Fjord)          | Focus rings, active border accents, geometric SVG highlights       |
| `--nra-frost-text`         | `#97cfde` (Calibrated Frost)      | `#23546b` (Deep Arctic Teal)      | AA-verified Frost links, active tab labels, inline badges          |
| `--nra-frost-fill`         | `#88c0d0`                         | `#295d75`                         | Primary Frost CTA fill paired strictly with `--nra-on-frost`       |
| `--nra-on-frost`           | `#1f242d`                         | `#f8fafc`                         | Foreground label ink strictly on `--nra-frost-fill`                |
| `--nra-frost-soft`         | `rgba(136, 192, 208, 0.14)`       | `rgba(41, 93, 117, 0.11)`         | Subtle translucent wash for active navigation & frost badges       |
| `--nra-glacier`            | `#81a1c1` (Nord9 Glacier)         | `#81a1c1` (Nord9 Glacier)         | Secondary Frost spectrum bar & graphic accent                      |
| `--nra-glacier-text`       | `#a7c6e8`                         | `#31537a`                         | AA-verified secondary blue labels & YAML keys                      |
| `--nra-fjord`              | `#5e81ac` (Nord10 Fjord)          | `#5e81ac` (Nord10 Fjord)          | Structural secondary accent & chart series                         |
| `--nra-fjord-fill`         | `#4a6c94`                         | `#395b82`                         | Secondary filled button paired with `--nra-on-fjord`               |
| `--nra-on-fjord`           | `#f4f7fb`                         | `#f8fafc`                         | Foreground ink strictly on `--nra-fjord-fill`                      |
| `--nra-fjord-soft`         | `rgba(94, 129, 172, 0.22)`        | `rgba(57, 91, 130, 0.12)`         | Soft fjord wash for selected table rows                            |
| `--nra-aurora-green`       | `#a3be8c` (Nord14)                | `#a3be8c` (Nord14)                | Nominal sensor status indicator & swatch                           |
| `--nra-aurora-green-text`  | `#b7d3a0`                         | `#385b2c`                         | AA-verified nominal status text & YAML strings                     |
| `--nra-aurora-green-fill`  | `#a3be8c`                         | `#3d6330`                         | Verified positive action fill paired with `--nra-on-green`         |
| `--nra-on-green`           | `#1f242d`                         | `#f8fafc`                         | Foreground ink on `--nra-aurora-green-fill`                        |
| `--nra-aurora-green-soft`  | `rgba(163, 190, 140, 0.15)`       | `rgba(61, 99, 48, 0.11)`          | Translucent aurora-sage badge wash                                 |
| `--nra-aurora-amber`       | `#ebcb8b` (Nord13)                | `#ebcb8b` (Nord13)                | Caution indicator dot & horizon bar                                |
| `--nra-aurora-amber-text`  | `#ebcb8b`                         | `#6f4e0c`                         | AA-verified advisory status text & numeric highlights              |
| `--nra-aurora-amber-soft`  | `rgba(235, 203, 139, 0.15)`       | `rgba(111, 78, 12, 0.11)`         | Translucent amber badge wash                                       |
| `--nra-aurora-orange`      | `#d08770` (Nord12)                | `#d08770` (Nord12)                | Thermal drift swatch & secondary chart accent                      |
| `--nra-aurora-orange-text` | `#f0b4a0`                         | `#853d24`                         | AA-verified thermal anomaly copy & syntax constants                |
| `--nra-aurora-orange-soft` | `rgba(208, 135, 112, 0.16)`       | `rgba(133, 61, 36, 0.11)`         | Translucent orange badge wash                                      |
| `--nra-aurora-red`         | `#bf616a` (Nord11)                | `#bf616a` (Nord11)                | Error outline stroke & critical storm marker                       |
| `--nra-aurora-red-text`    | `#f4aeb5`                         | `#962d38`                         | AA-verified validation alerts & critical telemetry text            |
| `--nra-aurora-red-fill`    | `#e28a92`                         | `#9d323d`                         | Destructive action fill paired with `--nra-on-red`                 |
| `--nra-on-red`             | `#1f242d`                         | `#f8fafc`                         | Foreground ink on `--nra-aurora-red-fill`                          |
| `--nra-aurora-red-soft`    | `rgba(191, 97, 106, 0.18)`        | `rgba(157, 50, 61, 0.11)`         | Translucent error banner fill                                      |
| `--nra-aurora-purple`      | `#b48ead` (Nord15)                | `#b48ead` (Nord15)                | Deep ionosphere swatch & YAML keyword tint                         |
| `--nra-aurora-purple-text` | `#d8b8d2`                         | `#664060`                         | AA-verified aurora-violet annotation & syntax keyword text         |
| `--nra-aurora-purple-soft` | `rgba(180, 142, 173, 0.16)`       | `rgba(102, 64, 96, 0.11)`         | Translucent aurora-violet badge wash                               |

---

## 3. Typography & CJK Discipline

Nord Arctic pairs cool Scandinavian geometric display numerals with neutral bilingual sans-serif UI text and crisp tabular monospace telemetry.

| Typographic Role        | Token / Utility                       | Scale & Leading           | Weight & Tracking         | Functional Usage                                                    |
| :---------------------- | :------------------------------------ | :------------------------ | :------------------------ | :------------------------------------------------------------------ |
| **Arctic Display**      | `--nra-font-display` (`.nra-display`) | `28px–44px` / `1.12–1.2`  | `600–700`, `-0.025em`     | Observatory mastheads, hero titles, primary KPI readouts            |
| **Section Heading**     | `--nra-font-display` (`.nra-display`) | `18px–22px` / `1.28`      | `600`, `-0.015em`         | Card headers, logbook chapter titles, drawer titles                 |
| **Bilingual UI & Body** | `--nra-font-ui`                       | `14px–16px` / `1.65–1.75` | `400–500`, `0`            | Field essays (`max-w-[65ch]`), descriptions, form labels            |
| **Compact Controls**    | `--nra-font-ui`                       | `12px–13px` / `1.4`       | `500–600`, `0`            | Buttons, filter tabs, status pills, validation notices              |
| **Telemetry & Code**    | `--nra-font-mono` (`.nra-mono`)       | `11.5px–13px` / `1.55`    | `400–600`, `tabular-nums` | Coordinates (`78.92°N`), Base16 YAML blocks, timestamps, hex values |

### Exact Font Stacks & CJK Fallback Rules

- `--nra-font-display`: `"Space Grotesk", "Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--nra-font-ui`: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--nra-font-mono`: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace`
- **CJK Legibility Discipline**: Never compress Simplified Chinese headings below `1.18` line-height or apply uppercase `letter-spacing > 0.08em` to Hanzi strings. Keep bilingual badges concise so `zh` and `en` variants preserve balanced button widths.

---

## 4. Layout Rhythm & 390px Mobile Safety

1. **Crisp Architectural Geometry**:
   - Primary containers & telemetry cards use `--nra-radius-card` (`6px`) with `1px solid` `--nra-rule` and restrained `--nra-shadow-card`.
   - Interactive buttons, inputs, tabs, and filter controls use `--nra-radius-ctrl` (`4px`).
   - Status indicators and compact sensor tags use `--nra-radius-pill` (`999px`) with translucent `*-soft` washes.
2. **Grid Cadence & Spacing Rhythm**:
   - Standard viewport wrapper: `max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8` with `20px–24px` vertical section rhythm and `16px` card gutters.
   - Multi-column workbenches split cleanly as `grid-cols-1 lg:grid-cols-12` (e.g., `lg:col-span-8` telemetry table + `lg:col-span-4` detail inspector) and stack cleanly below `1024px`.
3. **390px & 540px Viewport Safety**:
   - Every root scene wrapper carries `min-h-full w-full overflow-x-hidden`.
   - Every flex and grid child carries `min-w-0` so long UTC timestamps, Base16 YAML lines, or bilingual station titles never force horizontal document scroll.
   - Data tables and code panes wrap strictly in `overflow-x-auto` containers with sensible minimum inner widths while keeping outer page frames locked to viewport width.
   - Toolbars and tab strips wrap gracefully (`flex-wrap gap-2`) instead of clipping text on narrow phones.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **`NraCompassMark`**: Clean-room geometric polar compass emblem rendered strictly via `--nra-bg-deep`, `--nra-frost`, `--nra-glacier`, and `--nra-aurora-green`.
- **`NraIcon`**: `lucide-react` wrapper locked to `--nra-icon-stroke` (`1.5px`, scaling `1.6px` at `14px`, `1.5px` at `16px–18px`, `1.4px` at `22px`).
- **`NraButton`**: Variants `frost` (primary Frost CTA), `fjord` (secondary filled), `surface`, `outline`, `danger` (`--nra-aurora-red-fill`). Supports `loading` (`aria-busy="true"` + `<NraLoader />`), `disabled`, and `2px` `--nra-frost` `focus-visible` ring.
- **`NraBadge`**: Semantic telemetry pills (`frost`, `green`, `amber`, `orange`, `red`, `purple`, `neutral`) pairing `*-soft` backgrounds with AA-verified `*-text` labels.
- **`NraInput` & `NraToggle`**: Accessible inputs with `aria-invalid`, `--nra-aurora-red` border, and `role="alert"` error copy in `--nra-aurora-red-text`; switches expose `role="switch"` and `aria-checked`.
- **`NraTabs` & `NraYamlWindow`**: Keyboard-friendly segmented tab strips and recessed `--nra-bg-deep` Base16 YAML code viewers with line numbers and semantic Nord token highlighting.

### Interactive 7-State Matrix

| State             | Visual & Accessibility Specification                                                                                                                              |
| :---------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Default**       | `1px solid` `--nra-rule` / `--nra-rule-strong`, `--nra-radius-ctrl` (`4px`), balanced padding (`h-9` / `h-10`)                                                    |
| **Hover**         | Border shifts cleanly to `--nra-frost` or filled buttons shift opacity to `0.90` over `--nra-dur-detent` (`140ms`)                                                |
| **Active**        | Crisp `scale-[0.99]` tactile detent without spring bounce                                                                                                         |
| **Focus-Visible** | `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nra-frost)]`                                                                 |
| **Disabled**      | `disabled:opacity-45 disabled:cursor-not-allowed`, non-interactive pointer semantics                                                                              |
| **Loading**       | `aria-busy="true"` + `<NraLoader />` spinning cleanly via `nra-beacon-spin` (`role="status"`, `aria-live="polite"`)                                               |
| **Error / Empty** | `aria-invalid="true"` + `--nra-aurora-red` stroke + `role="alert"` in `--nra-aurora-red-text`; empty tables show a calm recovery card with one-click filter reset |

### Glacial Motion Choreography (`--nra-ease-arctic`)

| Token              | Value                                      | Purpose                                                                          |
| :----------------- | :----------------------------------------- | :------------------------------------------------------------------------------- |
| `--nra-dur-detent` | `140ms` (`cubic-bezier(0.22, 1, 0.36, 1)`) | Button taps, toggle detents, subtle text color shifts                            |
| `--nra-dur-glide`  | `220ms` (`cubic-bezier(0.22, 1, 0.36, 1)`) | Surface polarity switch, tab focus glides, border highlights (`.nra-transition`) |
| `--nra-dur-settle` | `360ms` (`cubic-bezier(0.22, 1, 0.36, 1)`) | Verified station alerts and drawer settle (`.nra-frost-settle`)                  |

All animations (`nra-aurora-drift`, `nra-frost-settle`, `nra-beacon-spin`) and `.nra-transition` drop immediately to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Verification

Every foreground token is mathematically verified against all four background tiers (`--nra-bg`, `--nra-bg-deep`, `--nra-bg-surface`, `--nra-bg-elevated`) in both `.dark` (Polar Night) and `:root` (Snow Storm), guaranteeing **>= 4.5:1 WCAG 2.1 AA** with zero exceptions:

- **Polar Night (`.dark`) Text Hierarchy**:
  - `--nra-ink` (`#eceff4`) on `--nra-bg` (`#2e3440`) = **`10.84:1`** (AAA); worst-case on `--nra-bg-elevated` (`#434c5e`) = **`7.49:1`**.
  - `--nra-ink-sub` (`#d8dee9`) on `#2e3440` = **`9.25:1`**; on `#434c5e` = **`6.39:1`**.
  - `--nra-ink-muted` (`#bec9dc`) on `#2e3440` = **`7.48:1`**; on `#434c5e` = **`5.17:1`**.
  - Frost & Aurora text tokens on `#2e3440` (and worst-case `#434c5e`): `--nra-frost-text` (`#97cfde`) **`7.31:1`** (`5.05:1`), `--nra-glacier-text` (`#a7c6e8`) **`7.07:1`** (`4.88:1`), `--nra-aurora-green-text` (`#b7d3a0`) **`7.64:1`** (`5.27:1`), `--nra-aurora-amber-text` (`#ebcb8b`) **`8.00:1`** (`5.52:1`), `--nra-aurora-orange-text` (`#f0b4a0`) **`6.98:1`** (`4.82:1`), `--nra-aurora-red-text` (`#f4aeb5`) **`6.88:1`** (`4.75:1`), `--nra-aurora-purple-text` (`#d8b8d2`) **`6.96:1`** (`4.81:1`).
  - Dark button fills: `--nra-on-frost` (`#1f242d`) on `--nra-frost-fill` (`#88c0d0`) = **`7.78:1`**; `--nra-on-fjord` (`#f4f7fb`) on `--nra-fjord-fill` (`#4a6c94`) = **`5.06:1`**; `--nra-on-green` on `--nra-aurora-green-fill` = **`7.64:1`**; `--nra-on-red` on `--nra-aurora-red-fill` = **`6.14:1`**.
- **Snow Storm (`:root`) Text Hierarchy**:
  - `--nra-ink` (`#2e3440`) on `--nra-bg` (`#eceff4`) = **`10.84:1`** (AAA); worst-case on `--nra-bg-deep` (`#dfe5ee`) = **`9.86:1`**.
  - `--nra-ink-sub` (`#3b4252`) on `#eceff4` = **`8.73:1`**; on `#dfe5ee` = **`7.94:1`**.
  - `--nra-ink-muted` (`#4a5468`) on `#eceff4` = **`6.60:1`**; on `#dfe5ee` = **`6.01:1`**.
  - Light Frost & Aurora text tokens on `#eceff4` (and worst-case `#dfe5ee`): `--nra-frost-text` (`#23546b`) **`7.14:1`** (`6.50:1`), `--nra-glacier-text` (`#31537a`) **`6.88:1`** (`6.26:1`), `--nra-aurora-green-text` (`#385b2c`) **`6.75:1`** (`6.14:1`), `--nra-aurora-amber-text` (`#6f4e0c`) **`6.58:1`** (`5.98:1`), `--nra-aurora-orange-text` (`#853d24`) **`6.77:1`** (`6.16:1`), `--nra-aurora-red-text` (`#962d38`) **`6.68:1`** (`6.07:1`), `--nra-aurora-purple-text` (`#664060`) **`7.38:1`** (`6.72:1`).
  - Light button fills: `--nra-on-frost` on `--nra-frost-fill` = **`6.88:1`**; `--nra-on-fjord` on `--nra-fjord-fill` = **`6.71:1`**; `--nra-on-green` on `--nra-aurora-green-fill` = **`6.63:1`**; `--nra-on-red` on `--nra-aurora-red-fill` = **`6.79:1`**.

---

## 7. Anti-Slop Redlines

1. **DO NOT** introduce pure `#000000` dark backgrounds or blinding `#ffffff` dark-mode body text; stay strictly within the Polar Night (`#242933`–`#434c5e`) and Snow Storm (`#d8dee9`–`#eceff4`) spectrum.
2. **DO NOT** render raw decorative Nord8 (`#88c0d0`) or Nord13 (`#ebcb8b`) directly as Light-mode body text over `#eceff4` — always use AA-calibrated `--nra-frost-text` (`#23546b`) and `--nra-aurora-amber-text` (`#6f4e0c`).
3. **DO NOT** flood cards with neon cyan box-shadow glows, heavy frosted-glass blurs, or bloated `rounded-2xl` SaaS pills; uphold crisp `6px` / `4px` Nordic instrument geometry.
4. **DO NOT** use raw Nord3 (`#4c566a`) for small Dark-mode labels on `#3b4252` or `#434c5e` surfaces (fails WCAG AA); always select `--nra-ink-muted` (`#bec9dc`).
5. **DO NOT** omit `min-w-0` on grid/flex items or `overflow-x-auto` on telemetry tables and YAML blocks — every view must remain free of horizontal overflow at `390px` and `540px`.
6. **DO NOT** embed upstream Nord logos or copy proprietary documentation verbatim; keep all scenes cleanly rooted in original Svalbard Field Desk domain copy and clean-room SVG marks.
