# DESIGN.md — Kanagawa Wave / Fugaku Wave Studio (`kanagawa-wave`)

> Clean-room Ukiyo-e mineral pigment & digital craft design system translating **Katsushika Hokusai's _The Great Wave off Kanagawa_ into Sumi Ink dark strata (`#1f1f28` / `#2a2a37`), warm Lotus Washi paper light mode (`#f2ecbc` / `#fbf7df`), Crystal Blue, Carp Yellow, Autumn Red hanko accents, and crisp `4px` woodblock registration geometry** — engineered for bilingual (`zh` / `en`) Neovim workbenches, creative-coding ateliers, and archival print essays.

---

## 1. Philosophy & Visual Thesis: Mineral Pigments Pressed on Washi & Sumi

Whereas modern developer aesthetics often rely on synthetic neon saturation or sterile corporate gray, **Kanagawa Wave** draws directly from **Edo woodblock pigment alchemy**: crushed Prussian-indigo wave blue (`#7e9cd8`), charcoal pine-soot sumi ink (`#1f1f28`), unbleached mulberry washi (`#f2ecbc`), Fuji snow ivory (`#dcd7ba`), golden carp ochre (`#e6c384`), and vermilion hanko seal red (`#c34043`). Every hue feels tactile, mineral, and historically grounded.

### Non-Negotiable Woodblock Craft Laws

1. **Sumi Ink Depth & Lotus Washi Daylight**: Dark Mode (**Wave**) steps calmly from recessed `--knw-bg-deep` (`#16161d` sumiInk0) through primary `--knw-bg` (`#1f1f28` sumiInk3) to elevated `--knw-bg-surface` (`#2a2a37` sumiInk4) and `--knw-bg-elevated` (`#363646` sumiInk5), inked in warm Fuji White (`#dcd7ba`). Light Mode (**Lotus**) shifts to sun-warmed handmade washi (`#f2ecbc` / `#fbf7df` / `#ebe3b2`) inked in deep Sumi (`#1f1f28`), achieving crisp woodblock clarity (`13.62:1` AAA).
2. **Mineral Semantic Discipline**: **Crystal Blue** (`--knw-wave`) leads primary navigation, active tabs, and focus outlines; **Spring Blue** (`--knw-spring-blue`) carries secondary identifiers; **Carp Yellow** (`--knw-carp`) illuminates headings, strings, and highlight metrics; **Autumn Red** (`--knw-red`) acts as a deliberate hanko stamp for critical alerts and validation errors; **Spring Green** (`--knw-green`) marks confirmed print passes; **Oni Violet** (`--knw-violet`) tags Lua keywords and shader uniforms.
3. **Crisp Woodblock Registration Geometry (`4px` / `3px`)**: Cards maintain sharp, architectural printmaking corners (`--knw-radius-card: 4px`, `--knw-radius-ctrl: 3px`) with tactile Light-mode paper-edge lift (`0 2px 0 rgba(31, 31, 40, 0.08)`), rejecting bloated consumer pill cards.
4. **Printmaker Precision Across Bilingual Prose & Lua Code**: Through the clean-room creative studio **Fugaku Wave Studio (富岳浪墨工坊)**, Spectral carved-serif Latin titles meet crisp Plus Jakarta Sans bilingual copy and JetBrains Mono Neovim Lua / GLSL shader panes.

---

## 2. Color & Surface Hierarchy

Kanagawa Wave defaults to **Sumi Ink Dark Mode (`.dark`)** and transitions smoothly to **Lotus Washi Light Mode (`:root`)**. Every token below maps 1:1 to `tokens.css`.

| Token                    | `.dark` (Default — Sumi Ink Wave) | `:root` (Lotus Washi Paper)    | Woodblock & Architectural Role                               |
| :----------------------- | :-------------------------------- | :----------------------------- | :----------------------------------------------------------- |
| `--knw-bg`               | `#1f1f28` (sumiInk3)              | `#f2ecbc` (lotusWhite3 Washi)  | Primary studio canvas (`.knw-root`)                          |
| `--knw-bg-deep`          | `#16161d` (sumiInk0)              | `#e5dca4` (Recessed Washi)     | Lua/GLSL code wells, recessed trays (`.knw-panel-deep`)      |
| `--knw-bg-surface`       | `#2a2a37` (sumiInk4)              | `#fbf7df` (Bright Washi Sheet) | Primary `4px` woodblock cards & forms (`.knw-card`)          |
| `--knw-bg-elevated`      | `#363646` (sumiInk5)              | `#ebe3b2` (Washi Track)        | Table headers, segmented tab tracks, subtle badges           |
| `--knw-ink`              | `#dcd7ba` (fujiWhite)             | `#1f1f28` (Deep Sumi Ink)      | Primary display headings, print titles, main text            |
| `--knw-ink-sub`          | `#c8c093` (oldWhite)              | `#363646` (Charcoal Sumi)      | Long-form essays, pigment notes, body paragraphs             |
| `--knw-ink-muted`        | `#aca8a0` (Calibrated Ash)        | `#4c4a52` (Muted Sumi)         | Line numbers, dates, metadata, code comments                 |
| `--knw-rule`             | `#363646`                         | `#d5cc99`                      | Standard `1px` print registration border & row hairline      |
| `--knw-rule-strong`      | `#54546d`                         | `#b8ae7a`                      | Resting input strokes, toggles, card frames                  |
| `--knw-rule-faint`       | `#272734`                         | `#e3dbac`                      | Delicate table row dividers & internal separators            |
| `--knw-wave`             | `#7e9cd8` (crystalBlue)           | `#4d699b` (lotusBlue4)         | Primary focus ring, active border & wave crest stroke        |
| `--knw-wave-text`        | `#94b1ea`                         | `#2e4b7d`                      | AA-verified Crystal Blue links, tabs & Lua functions         |
| `--knw-wave-fill`        | `#7e9cd8`                         | `#355387`                      | Primary Crystal Blue CTA fill paired with `--knw-on-wave`    |
| `--knw-on-wave`          | `#16161d`                         | `#fbf7df`                      | Foreground ink strictly on `--knw-wave-fill`                 |
| `--knw-wave-soft`        | `rgba(126, 156, 216, 0.15)`       | `rgba(53, 83, 135, 0.12)`      | Soft indigo wash for active rows & ambient hero light        |
| `--knw-spring-blue`      | `#7fb4ca` (springBlue)            | `#597b75` (lotusAqua)          | Secondary coastal pigment & chart highlight                  |
| `--knw-spring-blue-text` | `#8cc0d6`                         | `#275469`                      | AA-verified Spring Blue tags & property identifiers          |
| `--knw-spring-blue-soft` | `rgba(127, 180, 202, 0.15)`       | `rgba(39, 84, 105, 0.11)`      | Subtle sea-spray tint for badge backgrounds                  |
| `--knw-carp`             | `#e6c384` (carpYellow)            | `#b98d7b` (lotusCarp)          | Warm Edo moon & gold-leaf graphic accent                     |
| `--knw-carp-text`        | `#e6c384`                         | `#694e0c`                      | AA-verified Carp Yellow highlights & code constants          |
| `--knw-carp-fill`        | `#e6c384`                         | `#73560d`                      | Filled Carp Yellow CTA paired with `--knw-on-carp`           |
| `--knw-on-carp`          | `#16161d`                         | `#fbf7df`                      | Foreground ink strictly on `--knw-carp-fill`                 |
| `--knw-carp-soft`        | `rgba(230, 195, 132, 0.15)`       | `rgba(115, 86, 13, 0.12)`      | Soft golden wash for draft callouts                          |
| `--knw-red`              | `#c34043` (autumnRed)             | `#c84053` (lotusRed)           | Hanko vermilion seal accent & error input border             |
| `--knw-red-text`         | `#f28e99`                         | `#9c2838`                      | AA-verified validation alerts & critical stamp labels        |
| `--knw-red-fill`         | `#b3383b`                         | `#a82d3e`                      | Hanko vermilion CTA fill paired strictly with `--knw-on-red` |
| `--knw-on-red`           | `#faf7eb`                         | `#fbf7df`                      | Foreground ink strictly on `--knw-red-fill`                  |
| `--knw-red-soft`         | `rgba(195, 64, 67, 0.22)`         | `rgba(168, 45, 62, 0.12)`      | Soft cinnabar wash for error banners                         |
| `--knw-green`            | `#98bb6c` (springGreen)           | `#6f894e` (lotusGreen)         | Verified print registration swatch                           |
| `--knw-green-text`       | `#a8ca7f`                         | `#3f5920`                      | AA-verified Spring Green status pills & Lua strings          |
| `--knw-green-fill`       | `#98bb6c`                         | `#456124`                      | Verified positive button fill paired with `--knw-on-green`   |
| `--knw-on-green`         | `#16161d`                         | `#fbf7df`                      | Foreground ink strictly on `--knw-green-fill`                |
| `--knw-green-soft`       | `rgba(152, 187, 108, 0.15)`       | `rgba(69, 97, 36, 0.12)`       | Soft foliage wash for completed state badges                 |
| `--knw-violet`           | `#957fb8` (oniViolet)             | `#624c83` (lotusViolet)        | Indigo-violet shader accent & swatch                         |
| `--knw-violet-text`      | `#b8a2da`                         | `#5d437d`                      | AA-verified Oni Violet Lua keywords & craft annotations      |
| `--knw-violet-soft`      | `rgba(149, 127, 184, 0.17)`       | `rgba(93, 67, 125, 0.11)`      | Subtle violet wash for keyword badges                        |

---

## 3. Typography & CJK Discipline

Kanagawa Wave pairs a chiseled Latin display serif with neutral bilingual UI sans and crisp Neovim monospace.

| Typographic Role        | Token / Utility                       | Scale & Leading           | Weight & Tracking         | Functional Usage                                            |
| :---------------------- | :------------------------------------ | :------------------------ | :------------------------ | :---------------------------------------------------------- |
| **Carved Display**      | `--knw-font-display` (`.knw-display`) | `28px–44px` / `1.14–1.22` | `600–700`, `-0.015em`     | Printmaking hero titles, monograph headers, chapter openers |
| **Section Heading**     | `--knw-font-display` (`.knw-display`) | `18px–22px` / `1.3`       | `600`, `-0.01em`          | Card headers, pigment plates, studio drawers                |
| **Bilingual UI & Body** | `--knw-font-ui`                       | `14px–16px` / `1.7–1.8`   | `400–500`, `0`            | Essays (`max-w-[64ch]`), descriptions, workshop notes       |
| **Compact Controls**    | `--knw-font-ui`                       | `12px–13px` / `1.45`      | `500–600`, `0`            | Buttons, registration tabs, filter pills, labels            |
| **Lua & Pigment Mono**  | `--knw-font-mono` (`.knw-mono`)       | `11.5px–13px` / `1.55`    | `400–600`, `tabular-nums` | Neovim Lua buffers, GLSL uniforms, hex codes, plate indices |

### Exact Font Stacks & Unified CJK Fallback

- `--knw-font-display`: `"Spectral", Georgia, "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", serif`
- `--knw-font-ui`: `"Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--knw-font-mono`: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace`
- **Unified Simplified Chinese Discipline**: Because `"Spectral"` is a Latin-script serif, Simplified Chinese glyphs fall through uniformly to `"PingFang SC"` / `"Noto Sans SC"` with zero mixed-variant Kanji/Hanzi collisions across macOS, Linux, and Windows.

---

## 4. Layout Rhythm & 390px Mobile Safety

1. **Woodblock Print Registration Geometry**:
   - Primary studio cards and print panels use `--knw-radius-card` (`4px`) bounded by `1px solid` `--knw-rule` and paper-edge `--knw-shadow-card`.
   - Buttons, form fields, and plate tabs use `--knw-radius-ctrl` (`3px`).
   - Mineral badges and hanko pills use `--knw-radius-pill` (`999px`) or compact `3px` seal chips.
2. **Balanced Asymmetric Grids**:
   - Standard layout wrapper: `max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8` with `20px–24px` section spacing.
   - Multi-column pigment & Lua workbenches divide `lg:col-span-7` ledger table + `lg:col-span-5` Lua inspector, stacking smoothly below `1024px`.
3. **390px & 540px Viewport Safety**:
   - Root scene containers enforce `min-h-full w-full overflow-x-hidden`.
   - Every flex and grid child carries `min-w-0` so long Neovim highlight names, Lua tables, and bilingual titles never widen the page.
   - Tables and `<KnwLuaWindow>` buffers wrap inside `overflow-x-auto` containers while tab bars wrap cleanly via `flex-wrap gap-1`.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **`KnwWaveMark`**: Clean-room cresting indigo wave, Fuji snow cap, and vermilion hanko emblem composed purely with `--knw-*` CSS custom properties.
- **`KnwIcon`**: `lucide-react` wrapper calibrated to `--knw-icon-stroke` (`1.5px`).
- **`KnwButton`**: Variants `wave` (Crystal Blue primary CTA), `carp` (Carp Yellow), `hanko` (Autumn Red seal CTA), `green` (Spring Green), `surface`, and `outline`, supporting `loading` (`aria-busy="true"` + `<KnwLoader />`) and `disabled`.
- **`KnwBadge`**, **`KnwInput`**, **`KnwToggle`**, **`KnwTabs`**, and **`KnwLuaWindow`**: Full 7-state accessible primitives (`aria-invalid`, `role="alert"`, `role="switch"`, `aria-selected`) plus Neovim Lua syntax-highlighted code panes.

### Interactive 7-State Matrix

| State             | Specification                                                                                                            |
| :---------------- | :----------------------------------------------------------------------------------------------------------------------- |
| **Default**       | `1px solid` `--knw-rule` / `--knw-rule-strong`, `--knw-radius-ctrl` (`3px`), crisp `h-9`/`h-10` targets                  |
| **Hover**         | Border warms to `--knw-wave` or solid fill shifts cleanly to `opacity: 0.9` over `--knw-dur-tap` (`140ms`)               |
| **Active**        | Grounded stamp press (`active:scale-[0.99]`), zero elastic bounce                                                        |
| **Focus-Visible** | `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--knw-wave)]`                         |
| **Disabled**      | `disabled:opacity-45 disabled:cursor-not-allowed`                                                                        |
| **Loading**       | `aria-busy="true"` + `<KnwLoader />` (`knw-seal-spin`, `role="status"`)                                                  |
| **Error / Empty** | `--knw-red` border + `aria-invalid="true"` + `role="alert"` in `--knw-red-text`; empty tables provide one-click recovery |

### Cresting Wave Motion (`--knw-ease-wave`)

| Token              | Value                                      | Purpose                                                            |
| :----------------- | :----------------------------------------- | :----------------------------------------------------------------- |
| `--knw-dur-tap`    | `140ms` (`cubic-bezier(0.22, 1, 0.36, 1)`) | Stamp button detents & link hover transitions                      |
| `--knw-dur-glide`  | `230ms` (`cubic-bezier(0.22, 1, 0.36, 1)`) | Sumi/Washi polarity transitions & tab shifts (`.knw-transition`)   |
| `--knw-dur-settle` | `380ms` (`cubic-bezier(0.22, 1, 0.36, 1)`) | Woodblock print panels & note entries settling (`.knw-ink-settle`) |

All animations (`knw-ink-settle`, `knw-wave-crest`, `knw-seal-spin`) and `.knw-transition` drop to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Verification

Every foreground token is mathematically verified across all four elevation surfaces (`--knw-bg`, `--knw-bg-deep`, `--knw-bg-surface`, `--knw-bg-elevated`) in both `.dark` (Sumi Ink Wave) and `:root` (Lotus Washi), delivering **>= 5.00:1** across every pair:

- **Sumi Ink Dark Mode (`.dark`)**:
  - `--knw-ink` (`#dcd7ba`) on `--knw-bg` (`#1f1f28`) = **`11.26:1`** (AAA); worst-case on `--knw-bg-elevated` (`#363646`) = **`8.16:1`**.
  - `--knw-ink-sub` (`#c8c093`) on `#1f1f28` = **`8.89:1`** (`6.44:1` on `#363646`); `--knw-ink-muted` (`#aca8a0`) on `#1f1f28` = **`6.90:1`** (`5.00:1` on `#363646`).
  - Mineral pigment text on `#1f1f28` (and worst-case `#363646`): `--knw-wave-text` (`#94b1ea`) **`7.58:1`** (`5.49:1`), `--knw-spring-blue-text` (`#8cc0d6`) **`8.27:1`** (`5.99:1`), `--knw-carp-text` (`#e6c384`) **`9.73:1`** (`7.05:1`), `--knw-red-text` (`#f28e99`) **`7.09:1`** (`5.14:1`), `--knw-green-text` (`#a8ca7f`) **`8.89:1`** (`6.44:1`), `--knw-violet-text` (`#b8a2da`) **`7.17:1`** (`5.20:1`).
  - Solid dark fills: `--knw-on-wave`/`--knw-wave-fill` **`6.54:1`**, `--knw-on-carp`/`--knw-carp-fill` **`10.72:1`**, `--knw-on-red`/`--knw-red-fill` **`5.52:1`**, `--knw-on-green`/`--knw-green-fill` **`8.28:1`**.
- **Lotus Washi Light Mode (`:root`)**:
  - `--knw-ink` (`#1f1f28`) on `--knw-bg` (`#f2ecbc`) = **`13.62:1`** (AAA); worst-case on `--knw-bg-deep` (`#e5dca4`) = **`11.76:1`**.
  - `--knw-ink-sub` (`#363646`) on `#f2ecbc` = **`9.87:1`** (`8.52:1` on `#e5dca4`); `--knw-ink-muted` (`#4c4a52`) on `#f2ecbc` = **`7.27:1`** (`6.27:1` on `#e5dca4`).
  - Mineral pigment text on `#f2ecbc` (and worst-case `#e5dca4`): `--knw-wave-text` (`#2e4b7d`) **`7.24:1`** (`6.24:1`), `--knw-spring-blue-text` (`#275469`) **`6.84:1`** (`5.90:1`), `--knw-carp-text` (`#694e0c`) **`6.49:1`** (`5.60:1`), `--knw-red-text` (`#9c2838`) **`6.31:1`** (`5.44:1`), `--knw-green-text` (`#3f5920`) **`6.58:1`** (`5.68:1`), `--knw-violet-text` (`#5d437d`) **`6.82:1`** (`5.89:1`).
  - Solid light fills: `--knw-on-wave`/`--knw-wave-fill` **`7.11:1`**, `--knw-on-carp`/`--knw-carp-fill` **`6.35:1`**, `--knw-on-red`/`--knw-red-fill` **`6.26:1`**, `--knw-on-green`/`--knw-green-fill` **`6.52:1`**.

---

## 7. Anti-Slop Redlines

1. **DO NOT** replace Sumi Ink (`#1f1f28`) with pure `#000000` or replace Lotus Washi (`#f2ecbc`) with sterile `#ffffff` backgrounds.
2. **DO NOT** place raw Autumn Red (`#c34043`) as small Dark-mode text over `#1f1f28` or `#363646` (fails WCAG AA); always use `--knw-red-text` (`#f28e99`) for dark text and `--knw-red-fill` (`#b3383b`) + `--knw-on-red` (`#faf7eb`) for hanko stamp fills.
3. **DO NOT** render raw Lotus decorative swatches (`#b98d7b`, `#6f894e`, `#4d699b`) directly as Light-mode body text on `#f2ecbc`; always reference `--knw-carp-text`, `--knw-green-text`, and `--knw-wave-text`.
4. **DO NOT** inflate card radii to `rounded-2xl` or add glossy cyberpunk glassmorphism glows — uphold `4px` / `3px` woodblock print registration discipline.
5. **DO NOT** omit `min-w-0` on flex/grid children or `overflow-x-auto` on tables and Lua panes; keep `390px` and `540px` layouts completely overflow-free.
6. **DO NOT** copy upstream theme artwork or copyrighted Hokusai scans; use the clean-room `KnwWaveMark` vector craft and original Fugaku Wave Studio domain copy.
