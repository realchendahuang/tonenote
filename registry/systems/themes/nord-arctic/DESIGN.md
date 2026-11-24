# DESIGN.md — Nord Arctic / Svalbard Field Desk (`nord-arctic`)

> Clean-room calm northern observatory & polar instrument design system grounded in the **canonical 16-color Nord0–Nord15 palette (Polar Night, Snow Storm, Frost, and muted Aurora), crisp `6px` architectural geometry, hairline cold-slate dividers, and zero-glare meteorological precision** — engineered for bilingual (`zh` / `en`) research consoles, Base16 developer tooling, and calm editorial reading environments.

---

## 1. Philosophy & Visual Thesis: Stillness at 78° North

Modern dark interfaces frequently mistake pure `#000000` voids and high-chroma neon gradients for sophistication, creating rapid eye fatigue during long sessions. Nord Arctic takes its optical blueprint from the **sub-zero twilight of the northern polar horizon**: surfaces sit on soft blue-charcoal Polar Night strata (`#2e3440`, `#3b4252`, `#434c5e`, `#4c566a`) in Dark Mode and diffuse overcast Snow Storm daylight (`#eceff4`, `#e5e9f0`, `#d8dee9`) in Light Mode. Nothing shouts for attention; every chromatic highlight encodes deliberate functional meaning.

### Non-Negotiable Arctic Craft Laws

1. **Four-Family, 16-Color Chromatic Discipline (Polar Night → Snow Storm → Frost → Aurora)**: All 16 canonical Nord hexes are declared directly as `--nra-nord0` through `--nra-nord15`. Surfaces belong strictly to Polar Night (`.dark`) or Snow Storm (`:root`). Navigation, active tabs, and focus outlines belong strictly to **Frost** (`--nra-frost-mint`, `--nra-frost`, `--nra-glacier`, `--nra-fjord` and their AA-calibrated `*-text` / `*-fill` pairs). The five **Aurora** pigments (`--nra-aurora-red`, `--nra-aurora-orange`, `--nra-aurora-amber`, `--nra-aurora-green`, `--nra-aurora-purple`) are rationed for telemetry states, syntax semantics, and alert severity — never decorative wallpaper.
2. **Elevation Through Surface Stepping, Not Heavy Shadows**: Dark-mode depth relies on crisp stepping from `--nra-bg-deep` (`#242933`) recessed wells to `--nra-bg` (`#2e3440`) canvas, `--nra-bg-surface` (`#3b4252`) cards, and `--nra-bg-elevated` (`#434c5e`) active tracks, bounded by `1px solid` `--nra-rule` borders rather than heavy drop shadows.
3. **Zero-Glare Contrast Equilibrium**: In Polar Night, primary typography uses Snow Storm `--nra-ink` (`#eceff4`) instead of blinding `#ffffff`, reducing halation on OLED and high-DPI displays while sustaining `10.84:1` AAA readability.
4. **Instrument-Grade Clarity Across Bilingual Prose & Telemetry**: Through the fictional clean-room polar station **Svalbard Field Desk (斯瓦尔巴观测台)**, every scene pairs calm Scandinavian typography with interactive geomagnetic wave monitors, 420m ice-core stratigraphy plates, 557.7nm sparklines, and live Neovim/Terminal/VSCode configs that hold cleanly from `390px` field tablets to widescreen station monitors.

---

## 2. Canonical 16-Color Reference & Surface Hierarchy

Nord Arctic exposes all 16 official Nord tokens globally (`:root`), defaults to **Polar Night Dark Mode (`.dark`)**, and switches cleanly to **Snow Storm Light Mode (`:root`)**. Every token below maps 1:1 to `tokens.css` with zero undeclared aliases.

### Canonical Nord0–Nord15 Reference Tokens

| Nord ID  | CSS Variable   | Canonical Hex | Family      | Official Role                                              |
| :------- | :------------- | :------------ | :---------- | :--------------------------------------------------------- |
| `nord0`  | `--nra-nord0`  | `#2e3440`     | Polar Night | Origin dark canvas & light-mode primary ink                |
| `nord1`  | `--nra-nord1`  | `#3b4252`     | Polar Night | Dark elevated card surface & light-mode secondary ink      |
| `nord2`  | `--nra-nord2`  | `#434c5e`     | Polar Night | Dark selection track, tab tray & structural hairline       |
| `nord3`  | `--nra-nord3`  | `#4c566a`     | Polar Night | Structural reticle, indent guide & code comment reference  |
| `nord4`  | `--nra-nord4`  | `#d8dee9`     | Snow Storm  | Dark secondary prose ink & code variable foreground        |
| `nord5`  | `--nra-nord5`  | `#e5e9f0`     | Snow Storm  | Light elevated track & table header background             |
| `nord6`  | `--nra-nord6`  | `#eceff4`     | Snow Storm  | Dark focal heading ink & light-mode origin canvas          |
| `nord7`  | `--nra-nord7`  | `#8fbcbb`     | Frost       | Frozen glacier mint — classes, hydrology & aurora bands    |
| `nord8`  | `--nra-nord8`  | `#88c0d0`     | Frost       | Pure ice crystal — signature focus ring & primary CTA      |
| `nord9`  | `--nra-nord9`  | `#81a1c1`     | Frost       | Arctic sea slate — keywords, operators & secondary charts  |
| `nord10` | `--nra-nord10` | `#5e81ac`     | Frost       | Deep fjord blue — light active borders & secondary actions |
| `nord11` | `--nra-nord11` | `#bf616a`     | Aurora      | Polar crimson — error boundaries & destructive interrupts  |
| `nord12` | `--nra-nord12` | `#d08770`     | Aurora      | Permafrost orange — thermal drift & annotations            |
| `nord13` | `--nra-nord13` | `#ebcb8b`     | Aurora      | Twilight amber — wind watch, tephra seams & escapes        |
| `nord14` | `--nra-nord14` | `#a3be8c`     | Aurora      | 557.7nm aurora sage — nominal telemetry & string literals  |
| `nord15` | `--nra-nord15` | `#b48ead`     | Aurora      | Ionosphere mauve — 630nm echoes & numeric constants        |

### Semantic Dual-Polarity Surface & AA Text Tokens

| Token                      | `.dark` (Default — Polar Night)   | `:root` (Snow Storm Light)        | Architectural & Semantic Role                                     |
| :------------------------- | :-------------------------------- | :-------------------------------- | :---------------------------------------------------------------- |
| `--nra-bg`                 | `#2e3440` (Nord0 Polar Night)     | `#eceff4` (Nord6 Snow Storm)      | Primary observatory canvas (`.nra-root`)                          |
| `--nra-bg-deep`            | `#242933` (Deep Polar Night)      | `#dfe5ee` (Recessed Frost Snow)   | Code wells, radio logs, sparkline trays (`.nra-panel-deep`)       |
| `--nra-bg-surface`         | `#3b4252` (Nord1 Slate)           | `#f8fafc` (Crisp Snow Sheet)      | Primary `6px` cards, form sheets, station panels (`.nra-card`)    |
| `--nra-bg-elevated`        | `#434c5e` (Nord2 Elevated)        | `#e5e9f0` (Nord5 Snow)            | Segmented tab tracks, table headers, secondary pill backgrounds   |
| `--nra-ink`                | `#eceff4` (Nord6 Snow Storm)      | `#2e3440` (Nord0 Polar Night)     | Primary headings, KPI readouts, focal prose                       |
| `--nra-ink-sub`            | `#d8dee9` (Nord4 Snow)            | `#3b4252` (Nord1 Slate)           | Secondary body paragraphs, station descriptions                   |
| `--nra-ink-muted`          | `#bec9dc` (Calibrated Frost Mute) | `#4a5468` (Calibrated Polar Mute) | Timestamps, coordinate captions, line numbers, table metadata     |
| `--nra-rule`               | `#434c5e` (Nord2)                 | `#d0d7e3` (Ice Hairline)          | Standard `1px` card outlines and ledger row rules                 |
| `--nra-rule-strong`        | `#58647c` (Enhanced Nord3)        | `#b4c0d2` (Frost Border)          | Resting input borders, active card boundaries, interactive switch |
| `--nra-rule-faint`         | `#353c4a`                         | `#dce2ec`                         | Subtle internal dividers & `.nra-instrument-grid` lines           |
| `--nra-frost-mint`         | `#8fbcbb` (Nord7 Glacier Mint)    | `#8fbcbb` (Nord7 Glacier Mint)    | Glacier mint ribbon & secondary hydro-telemetry highlight         |
| `--nra-frost-mint-text`    | `#9fd1d0`                         | `#235c5b`                         | AA-verified Nord7 mint labels, port badges & code values          |
| `--nra-frost-mint-soft`    | `rgba(143, 188, 187, 0.15)`       | `rgba(35, 92, 91, 0.11)`          | Soft glacier mint badge wash                                      |
| `--nra-frost`              | `#88c0d0` (Nord8 Frost Cyan)      | `#5e81ac` (Nord10 Fjord)          | Focus rings, active border accents, geometric SVG highlights      |
| `--nra-frost-text`         | `#97cfde` (Calibrated Frost)      | `#23546b` (Deep Arctic Teal)      | AA-verified Frost links, active tab labels, inline badges         |
| `--nra-frost-fill`         | `#88c0d0`                         | `#295d75`                         | Primary Frost CTA fill paired strictly with `--nra-on-frost`      |
| `--nra-on-frost`           | `#1f242d`                         | `#f8fafc`                         | Foreground label ink strictly on `--nra-frost-fill`               |
| `--nra-frost-soft`         | `rgba(136, 192, 208, 0.14)`       | `rgba(41, 93, 117, 0.11)`         | Subtle translucent wash for active navigation & frost badges      |
| `--nra-glacier`            | `#81a1c1` (Nord9 Glacier)         | `#81a1c1` (Nord9 Glacier)         | Secondary Frost spectrum bar & graphic accent                     |
| `--nra-glacier-text`       | `#a7c6e8`                         | `#31537a`                         | AA-verified secondary blue labels & YAML keys                     |
| `--nra-fjord`              | `#5e81ac` (Nord10 Fjord)          | `#5e81ac` (Nord10 Fjord)          | Structural secondary accent & chart series                        |
| `--nra-fjord-fill`         | `#4a6c94`                         | `#395b82`                         | Secondary filled button paired with `--nra-on-fjord`              |
| `--nra-on-fjord`           | `#f4f7fb`                         | `#f8fafc`                         | Foreground ink strictly on `--nra-fjord-fill`                     |
| `--nra-fjord-soft`         | `rgba(94, 129, 172, 0.22)`        | `rgba(57, 91, 130, 0.12)`         | Soft fjord wash for selected table rows                           |
| `--nra-aurora-green`       | `#a3be8c` (Nord14)                | `#a3be8c` (Nord14)                | Nominal sensor status indicator & 557.7nm sparkline stroke        |
| `--nra-aurora-green-text`  | `#b7d3a0`                         | `#385b2c`                         | AA-verified nominal status text & YAML strings                    |
| `--nra-aurora-green-fill`  | `#a3be8c`                         | `#3d6330`                         | Verified positive action fill paired with `--nra-on-green`        |
| `--nra-on-green`           | `#1f242d`                         | `#f8fafc`                         | Foreground ink on `--nra-aurora-green-fill`                       |
| `--nra-aurora-green-soft`  | `rgba(163, 190, 140, 0.15)`       | `rgba(61, 99, 48, 0.11)`          | Translucent aurora-sage badge wash                                |
| `--nra-aurora-amber`       | `#ebcb8b` (Nord13)                | `#ebcb8b` (Nord13)                | Caution indicator dot & horizon bar                               |
| `--nra-aurora-amber-text`  | `#ebcb8b`                         | `#6f4e0c`                         | AA-verified advisory status text & numeric highlights             |
| `--nra-aurora-amber-soft`  | `rgba(235, 203, 139, 0.15)`       | `rgba(111, 78, 12, 0.11)`         | Translucent amber badge wash                                      |
| `--nra-aurora-orange`      | `#d08770` (Nord12)                | `#d08770` (Nord12)                | Thermal drift swatch & secondary chart accent                     |
| `--nra-aurora-orange-text` | `#f0b4a0`                         | `#853d24`                         | AA-verified thermal anomaly copy & syntax constants               |
| `--nra-aurora-orange-soft` | `rgba(208, 135, 112, 0.16)`       | `rgba(133, 61, 36, 0.11)`         | Translucent orange badge wash                                     |
| `--nra-aurora-red`         | `#bf616a` (Nord11)                | `#bf616a` (Nord11)                | Error outline stroke & critical storm marker                      |
| `--nra-aurora-red-text`    | `#f4aeb5`                         | `#962d38`                         | AA-verified validation alerts & critical telemetry text           |
| `--nra-aurora-red-fill`    | `#e28a92`                         | `#9d323d`                         | Destructive action fill paired with `--nra-on-red`                |
| `--nra-on-red`             | `#1f242d`                         | `#f8fafc`                         | Foreground ink on `--nra-aurora-red-fill`                         |
| `--nra-aurora-red-soft`    | `rgba(191, 97, 106, 0.18)`        | `rgba(157, 50, 61, 0.11)`         | Translucent error banner fill                                     |
| `--nra-aurora-purple`      | `#b48ead` (Nord15)                | `#b48ead` (Nord15)                | Deep ionosphere swatch & YAML keyword tint                        |
| `--nra-aurora-purple-text` | `#d8b8d2`                         | `#664060`                         | AA-verified aurora-violet annotation & syntax keyword text        |
| `--nra-aurora-purple-soft` | `rgba(180, 142, 173, 0.16)`       | `rgba(102, 64, 96, 0.11)`         | Translucent aurora-violet badge wash                              |

Dual-polarity specimen comparators (`.nra-specimen-polar` and `.nra-specimen-snow`) also provide scoped preview tokens (`--nra-cmp-bg`, `--nra-cmp-surface`, `--nra-cmp-elevated`, `--nra-cmp-ink`, `--nra-cmp-ink-sub`, `--nra-cmp-ink-muted`, `--nra-cmp-rule`, `--nra-cmp-frost`, `--nra-cmp-green`, `--nra-cmp-amber`, `--nra-cmp-red`, `--nra-cmp-purple`) so side-by-side Polar Night and Snow Storm cards render accurately in either active theme mode.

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
   - Standard viewport wrapper: `max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8` with `20px–24px` vertical section rhythm and `16px` card gutters.
   - Multi-column workbenches split cleanly as `grid-cols-1 lg:grid-cols-12` (e.g., `lg:col-span-8` telemetry ledger + `lg:col-span-4` sparkline diagnostic inspector) and collapse cleanly below `1024px`.
3. **390px & 540px Viewport Safety**:
   - Every root scene wrapper carries `min-h-full w-full overflow-x-hidden`.
   - Every flex and grid child carries `min-w-0` so long UTC timestamps, Neovim/Alacritty/VSCode config lines, or bilingual station titles never force horizontal document scroll.
   - Data tables and code panes wrap strictly in `overflow-x-auto` containers while keeping outer page frames locked to viewport width.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **`NraCompassMark`**: Clean-room geometric polar compass emblem rendered strictly via `--nra-bg-deep`, `--nra-frost`, `--nra-rule-strong`, and `--nra-aurora-green`.
- **`NraNordTaxonomyStrip`**: Full-width interactive 16-swatch Nord0–Nord15 taxonomy sheet grouped by Polar Night, Snow Storm, Frost, and Aurora with live variable/hex copy.
- **`NraAuroraSparkline`**: Calibrated SVG telemetry sparkline plotting 557.7nm oxygen emission or sensor trends with peak markers.
- **`NraPolarityComparator`**: Side-by-side Polar Night vs Snow Storm specimen comparator powered by `.nra-specimen-polar` and `.nra-specimen-snow`.
- **`NraIcon`**: `lucide-react` wrapper locked to `--nra-icon-stroke` (`1.5px`, scaling `1.6px` at `14px`, `1.5px` at `16px–18px`, `1.4px` at `22px`).
- **`NraButton`**, **`NraBadge`**, **`NraInput`**, **`NraToggle`**, **`NraTabs`**, **`NraYamlWindow`**: Complete 7-state accessible controls plus recessed code/YAML viewers.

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
| `--nra-dur-settle` | `360ms` (`cubic-bezier(0.22, 1, 0.36, 1)`) | Verified station alerts and radio log arrivals (`.nra-frost-settle`)             |

All animations (`nra-aurora-drift`, `nra-aurora-wave`, `nra-frost-settle`, `nra-beacon-spin`) and `.nra-transition` drop immediately to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Verification

Every foreground token is mathematically verified against all four background tiers (`--nra-bg`, `--nra-bg-deep`, `--nra-bg-surface`, `--nra-bg-elevated`) in both `.dark` (Polar Night) and `:root` (Snow Storm), guaranteeing **>= 4.5:1 WCAG 2.1 AA** with zero exceptions:

- **Polar Night (`.dark`) Text Hierarchy**:
  - `--nra-ink` (`#eceff4`) on `--nra-bg` (`#2e3440`) = **`10.84:1`** (AAA); worst-case on `--nra-bg-elevated` (`#434c5e`) = **`7.49:1`**.
  - `--nra-ink-sub` (`#d8dee9`) on `#2e3440` = **`9.25:1`**; on `#434c5e` = **`6.39:1`**.
  - `--nra-ink-muted` (`#bec9dc`) on `#2e3440` = **`7.48:1`**; on `#434c5e` = **`5.17:1`**.
  - Frost & Aurora text tokens on `#2e3440` (and worst-case `#434c5e`): `--nra-frost-mint-text` (`#9fd1d0`) **`7.46:1`** (`5.15:1`), `--nra-frost-text` (`#97cfde`) **`7.31:1`** (`5.05:1`), `--nra-glacier-text` (`#a7c6e8`) **`7.07:1`** (`4.88:1`), `--nra-aurora-green-text` (`#b7d3a0`) **`7.64:1`** (`5.27:1`), `--nra-aurora-amber-text` (`#ebcb8b`) **`8.00:1`** (`5.52:1`), `--nra-aurora-orange-text` (`#f0b4a0`) **`6.98:1`** (`4.82:1`), `--nra-aurora-red-text` (`#f4aeb5`) **`6.88:1`** (`4.75:1`), `--nra-aurora-purple-text` (`#d8b8d2`) **`6.96:1`** (`4.81:1`).
  - Dark button fills: `--nra-on-frost` (`#1f242d`) on `--nra-frost-fill` (`#88c0d0`) = **`7.78:1`**; `--nra-on-fjord` (`#f4f7fb`) on `--nra-fjord-fill` (`#4a6c94`) = **`5.06:1`**; `--nra-on-green` on `--nra-aurora-green-fill` = **`7.64:1`**; `--nra-on-red` on `--nra-aurora-red-fill` = **`6.14:1`**.
- **Snow Storm (`:root`) Text Hierarchy**:
  - `--nra-ink` (`#2e3440`) on `--nra-bg` (`#eceff4`) = **`10.84:1`** (AAA); worst-case on `--nra-bg-deep` (`#dfe5ee`) = **`9.86:1`**.
  - `--nra-ink-sub` (`#3b4252`) on `#eceff4` = **`8.73:1`**; on `#dfe5ee` = **`7.94:1`**.
  - `--nra-ink-muted` (`#4a5468`) on `#eceff4` = **`6.60:1`**; on `#dfe5ee` = **`6.01:1`**.
  - Light Frost & Aurora text tokens on `#eceff4` (and worst-case `#dfe5ee`): `--nra-frost-mint-text` (`#235c5b`) **`6.62:1`** (`6.02:1`), `--nra-frost-text` (`#23546b`) **`7.14:1`** (`6.50:1`), `--nra-glacier-text` (`#31537a`) **`6.88:1`** (`6.26:1`), `--nra-aurora-green-text` (`#385b2c`) **`6.75:1`** (`6.14:1`), `--nra-aurora-amber-text` (`#6f4e0c`) **`6.58:1`** (`5.98:1`), `--nra-aurora-orange-text` (`#853d24`) **`6.77:1`** (`6.16:1`), `--nra-aurora-red-text` (`#962d38`) **`6.68:1`** (`6.07:1`), `--nra-aurora-purple-text` (`#664060`) **`7.38:1`** (`6.72:1`).
  - Light button fills: `--nra-on-frost` on `--nra-frost-fill` = **`6.88:1`**; `--nra-on-fjord` on `--nra-fjord-fill` = **`6.71:1`**; `--nra-on-green` on `--nra-aurora-green-fill` = **`6.63:1`**; `--nra-on-red` on `--nra-aurora-red-fill` = **`6.79:1`**.

---

## 7. Anti-Slop Redlines

1. **DO NOT** introduce pure `#000000` dark backgrounds or blinding `#ffffff` dark-mode body text; stay strictly within the Polar Night (`#242933`–`#4c566a`) and Snow Storm (`#d8dee9`–`#eceff4`) spectrum.
2. **DO NOT** render raw decorative Nord7 (`#8fbcbb`), Nord8 (`#88c0d0`), or Nord13 (`#ebcb8b`) directly as Light-mode body text over `#eceff4` — always use AA-calibrated `--nra-frost-mint-text`, `--nra-frost-text`, and `--nra-aurora-amber-text`.
3. **DO NOT** flood cards with neon cyan box-shadow glows, heavy frosted-glass blurs, or bloated `rounded-2xl` SaaS pills; uphold crisp `6px` / `4px` Nordic instrument geometry.
4. **DO NOT** use raw Nord3 (`#4c566a`) for small Dark-mode labels on `#3b4252` or `#434c5e` surfaces (fails WCAG AA); always select `--nra-ink-muted` (`#bec9dc`).
5. **DO NOT** omit `min-w-0` on grid/flex items or `overflow-x-auto` on telemetry tables and config panes — every view must remain free of horizontal overflow at `390px` and `540px`.
6. **DO NOT** embed upstream Nord logos or copy proprietary documentation verbatim; keep all scenes cleanly rooted in Svalbard Field Desk domain copy and clean-room SVG instrumentation.
