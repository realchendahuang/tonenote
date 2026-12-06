# DESIGN.md — Tone UI v12.0 Spatial Craft & Liquid Glass Specification

> **Tone UI (`TN-BRAND-111`, v12.0)** is an MIT-licensed, opinionated single-standard spatial craft design system for `React 19 + Tailwind CSS v4 + @base-ui/react + lucide-react + motion/react` (zero Radix UI). It pairs Zinc-aligned opaque `#FFFFFF` / `#09090B`–`#1D1D22` paper content planes with a **neutral Apple Liquid Glass optical layer** strictly on floating chrome (cross-browser CSS `backdrop-filter` + 45° Fresnel specular rim by default, zero RGB chromatic dispersion, opt-in desktop `optical="refraction"`). Tone UI delivers a **production Web component suite** organized across **5 layers (L0–L4)**—**79 standalone atomic `ui/*.json` primitives**, **14 modular shadcn v3 Registry slices**, and **10 data-driven production business Blocks**—alongside **native token & glass bridges** for SwiftUI (iOS 26 `.glassEffect()`), Jetpack Compose, and WeChat Mini Program.

---

## 1. Visual System Architecture & Three Core Pillars

1. **Spatial Material Dualism (Opaque Paper Content vs. Neutral Liquid Glass Chrome)**:
   - **Content Plane (`#FFFFFF` Light / calibrated 5-step `#09090B` → `#0C0C0F` → `#111114` → `#131316` → `#1D1D22` → `#27272A` Dark)**: Page canvases, cards, tables, forms, code blocks, and prose stay 100% opaque on a single Zinc-aligned 14-step neutral ladder (`--tone-neutral-0` through `--tone-neutral-950`), with `#e4e4e7` 1px borders (`--tone-border`) in Light and translucent borders + `--tone-specular-top` in Dark.
   - **Neutral Liquid Glass Chrome & Progressive Edge Blur**: Floating navigation, `ToneScrollHeader`, `ToneProgressiveBlur` (4-edge multi-stop optical feathering via `--tone-blur-edge-sm`/`--tone-blur-edge-md`/`--tone-blur-edge-lg`), `ToneFluidTray`, `ToneDynamicPill`, `ToneSelectionToolbar`, `ToneFloatingDock`, `ToneBottomTabBar(variant="floating")`, `ToneFloatingBar`, `ToneCommandDialog`, `TonePopover`, `ToneDropdownMenu`, `ToneContextMenu`, `ToneDialog`, `ToneSheet`, `ToneDrawer`, `ToneToaster`, and `TonePromptComposer` render **neutral Apple Liquid Glass** out of the box (`blur 14px` regular / `6px` clear, `saturate 195%`, 45° neutral Fresnel rim, zero default RGB chromatic dispersion). Desktop Chromium Snell's Law bezel refraction is strictly opt-in via `optical="refraction"` for isolated pill/hero controls, with automatic `@supports` opaque fallback, reactive `prefers-reduced-transparency` / `prefers-contrast: more` / `forced-colors: active` degradation, automatic CSS + `ToneGlassSurfaceContext` nested glass-on-glass guard, and explicit `data-tone-surface="solid"` opt-out.
   - **Base UI Accessible Foundation & Spatial Craft Mechanics**: Overlays, menus (including submenus), selects, dual-range sliders, tabs, accordions, collapsibles, switches, checkboxes, and radio groups run on `@base-ui/react` with zero Radix UI. Nested containers compute optical concentric radii automatically via `.tone-concentric-host` + `.tone-radius-concentric` (`--tone-radius-concentric` derived from `--tone-parent-radius` and `--tone-parent-pad`), primary controls carry a subtle 1px optical bevel (`.tone-tactile-bevel` / `--tone-bevel-primary` / `--tone-bevel-pressed`), canvases may adopt `.tone-precision-grid` (`--tone-grid-line`), and mobile viewports track on-screen keyboards via `useToneVisualViewport` + `--tone-keyboard-inset`.
   - **Progressive Wide-Gamut P3 / OKLCH Layer**: `:root` and `.dark` preserve deterministic sRGB hex/rgba values, while `@supports (color: oklch(0 0 0))` combined with `@media (color-gamut: p3)` progressively enhances `--tone-accent`, `--tone-accent-solid`, `--tone-accent-ink`, `--tone-chart-4`, and semantic tokens on P3 displays.
2. **Monochrome Primary Controls & Calibrated Functional Accent**:
   - Primary buttons and active segmented pills stay solid monochrome (`--tone-primary` `#09090b` / `#ffffff` in Light; `#fafafa` / `#09090b` in Dark, **`19.90:1` / `19.06:1` AAA**).
   - Destructive buttons use `--tone-danger-solid` (`#dc2626`) with `--tone-ink-on-danger` (`#ffffff`, **`4.83:1` AA** in both modes), while `--tone-danger` (`#dc2626` Light / `#f87171` Dark) serves dots and icons.
   - `--tone-accent` (`#0b7fff` Light / `#4099ff` Dark) is reserved for links, carets (`caret-color`), focus halos (`--tone-ring`), unread dots, and chart highlights (`--tone-chart-4`). Solid accent fills with foreground ink must use `--tone-accent-solid` + `--tone-ink-on-accent`, and accent text on light/dark paper uses `--tone-accent-ink`.
3. **CJK-First Engineering, Unified 1.5px Optical Icons & Cross-Form-Factor Adaptation**:
   - Self-hosted `Geist Variable` + metric-calibrated `Tone CJK Sans` (`size-adjust: 96%` inside `tokens.css`) and `Geist Mono Variable` (`ss09` slashed zero, unscaled CJK fallback for `2ch` code alignment), plus `--tone-font-kbd` for keycap baseline accuracy.
   - `ToneIcon` enforces `TONE_ICON_STROKE = 1.5`, `absoluteStrokeWidth = true`, standardized optical sizes (`xs: 12` to `xl: 24`), and `TONE_NATIVE_ICON_MAP` mapping 32 semantic keys 1:1 to Apple SF Symbols and Google Material Symbols; all 24 animated icons honor `useReducedMotion()`.
   - `ToneAppShell` (with right `inspector` slot and mobile sheet drawer), `TonePageHeader`, and `ToneSettingsSection` standardize full-page layouts; below `768px`, selects/pickers/menus downgrade to bottom `ToneSheet` / `ToneActionSheet` and data tables to bordered card lists.

---

## 2. Color, Spacing, Z-Index, Icon & Chart Token Architecture (`tokens.css`)

All CSS custom properties in `tokens.css` pass strict WCAG 2.1 AA/AAA verification across Light (`:root`, canvas luminance `1.000`) and Dark (`.dark, [data-theme="dark"], [data-tn-mode="dark"], [data-tone-mode="dark"]`, canvas luminance `0.003`, separation **`0.997`**). In the Tailwind CSS v4 bridge (`tone-tailwind.css`), shadcn hover-wash tokens map to neutral `--tone-bg-hover` / `--tone-ink` while functional blue remains explicitly available via `--tone-accent`.

### 2.1 Light / Dark Semantic Token Table

| Role | CSS Token (`tokens.css`) | Light (`:root`) | Dark (`.dark` / `[data-theme="dark"]` / `[data-tone-mode="dark"]`) | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Zinc Neutral Ladder 0–150** | `--tone-neutral-0` / `--tone-neutral-50` / `--tone-neutral-100` / `--tone-neutral-150` | `#ffffff` / `#fafafa` / `#f4f4f5` / `#ececef` | Same | Unified 14-step Zinc-aligned ladder |
| **Zinc Neutral Ladder 200–400** | `--tone-neutral-200` / `--tone-neutral-300` / `--tone-neutral-400` | `#e4e4e7` / `#d4d4d8` / `#a1a1aa` | Same | Hairline border and mid-gray rungs |
| **Zinc Neutral Ladder 500–700** | `--tone-neutral-500` / `--tone-neutral-600` / `--tone-neutral-700` | `#71717a` / `#52525b` / `#3f3f46` | Same | Muted and secondary ink rungs |
| **Zinc Neutral Ladder 800–950** | `--tone-neutral-800` / `--tone-neutral-850` / `--tone-neutral-900` / `--tone-neutral-950` | `#27272a` / `#18181b` / `#111113` / `#09090b` | Same | Dark surface and obsidian anchor rungs |
| **Canvas, Recessed & Sidebar** | `--tone-bg` / `--tone-bg-recessed` / `--tone-bg-sidebar` | `#ffffff` / `#f4f4f5` / `#fafafa` | `#09090b` / `#0c0c0f` / `#111114` | Distinct dark elevation ladder |
| **Surface, Card & Subtle** | `--tone-bg-surface` / `--tone-bg-card` / `--tone-bg-subtle` | `#ffffff` / `#ffffff` / `#fafafa` | `#131316` / `#131316` / `#141418` | Primary opaque paper planes |
| **Elevated, Popover, Muted & Input** | `--tone-bg-elevated` / `--tone-bg-popover` / `--tone-bg-muted` / `--tone-bg-input` | `#ffffff` / `#ffffff` / `#f4f4f5` / `#ffffff` | `#1d1d22` / `#1d1d22` / `#27272a` / `#09090b` | Popovers, skeletons, inputs |
| **Interactive Washes & Disabled** | `--tone-bg-hover` / `--tone-bg-selected` / `--tone-bg-active` / `--tone-bg-bubble` / `--tone-bg-disabled` | `rgba(9,9,11,.04)` / `#f4f4f5` / `rgba(9,9,11,.07)` / `#f4f4f5` / `#f4f4f5` | `rgba(255,255,255,.055/.09/.12)` / `#1d1d22` / `#18181b` | Row hover, selection, disabled fills |
| **Scrim** | `--tone-scrim` | `rgba(9, 9, 11, 0.28)` | `rgba(0, 0, 0, 0.58)` | Opaque modal/sheet backdrop (zero backdrop blur) |
| **Content Inks & Disabled** | `--tone-ink` / `--tone-ink-secondary` / `--tone-ink-muted` / `--tone-ink-faint` / `--tone-ink-disabled` / `--tone-opacity-disabled` | `#09090b` / `#3f3f46` / `#52525b` / `#63636b` / `#a1a1aa` / `0.45` | `#fafafa` / `#d4d4d8` / `#a1a1aa` / `#8e8e96` / `#52525b` / `0.45` | Full WCAG AA/AAA across every surface |
| **Monochrome Primary CTA** | `--tone-primary` / `--tone-primary-hover` / `--tone-primary-active` / `--tone-ink-on-primary` | `#09090b` / `#27272a` / `#000000` / `#ffffff` | `#fafafa` / `#e4e4e7` / `#ffffff` / `#09090b` | `19.90:1` Light / `19.06:1` Dark AAA |
| **Secondary Action** | `--tone-secondary` / `--tone-secondary-hover` / `--tone-ink-on-secondary` | `#f4f4f5` / `#e4e4e7` / `#09090b` | `#27272a` / `#3f3f46` / `#fafafa` | `>= 13.5:1` AAA |
| **Functional Accent & Solid Fill** | `--tone-accent` / `--tone-accent-solid` / `--tone-accent-ink` / `--tone-ink-on-accent` / `--tone-accent-soft` / `--tone-accent-border` / `--tone-selection-bg` | `#0b7fff` / `#0066dd` / `#0066dd` / `#ffffff` / `#eff6ff` / `#bfdbfe` / `rgba(11,127,255,.18)` | `#4099ff` / `#4099ff` / `#7dc0ff` / `#09090b` / `rgba(64,153,255,.14)` / `rgba(64,153,255,.3)` / `rgba(64,153,255,.28)` | Links, carets, focus rings, AA solid fills, P3/OKLCH progressive upgrade |
| **Borders & Focus** | `--tone-border` / `--tone-border-subtle` / `--tone-border-strong` / `--tone-border-hover` / `--tone-ring` / `--tone-ring-neutral` / `--tone-specular-top` | `#e4e4e7` / `#f4f4f5` / `#d4d4d8` / `#a1a1aa` / `rgba(11,127,255,.28)` / `rgba(9,9,11,.14)` / `inset 0 1px 0 0 rgba(255,255,255,.85)` | `rgba(255,255,255,.10/.065/.18/.24)` / `rgba(64,153,255,.35)` / `rgba(255,255,255,.16)` / `inset 0 1px 0 0 rgba(255,255,255,.06)` | 1px borders (`.tone-hairline-retina` 0.5px on 2x/3x), focus ring |
| **Success Status** | `--tone-success` / `--tone-success-ink` / `--tone-success-soft` / `--tone-success-border` | `#16a34a` / `#15803d` / `#f2fbf5` / `#dcfce7` | `#34d399` / `#6ee7b7` / `rgba(52,211,153,.12)` / `rgba(52,211,153,.22)` | Status dots, positive deltas, diff additions |
| **Warning Status** | `--tone-warning` / `--tone-warning-ink` / `--tone-warning-soft` / `--tone-warning-border` | `#d97706` / `#a16207` / `#fefaf0` / `#fef3c7` | `#fbbf24` / `#fcd34d` / `rgba(251,191,36,.12)` / `rgba(251,191,36,.22)` | Pending states and notices |
| **Danger & Solid Destructive** | `--tone-danger` / `--tone-danger-solid` / `--tone-danger-ink` / `--tone-danger-soft` / `--tone-danger-border` / `--tone-ink-on-danger` | `#dc2626` / `#dc2626` / `#b91c1c` / `#fef5f5` / `#fee2e2` / `#ffffff` | `#f87171` / `#dc2626` / `#fca5a5` / `rgba(248,113,113,.12)` / `rgba(248,113,113,.22)` / `#ffffff` | Solid CTA uses `--tone-danger-solid` + `#ffffff` (`4.83:1` AA) |
| **Info & AI Status** | `--tone-info` / `--tone-info-ink` / `--tone-ai` / `--tone-ai-ink` | `#2563eb` / `#1d4ed8` / `#7c3aed` / `#6d28d9` | `#60a5fa` / `#93c5fd` / `#a78bfa` / `#c4b5fd` | Info metadata, agent reasoning, skill dots |
| **8-Step + Colorblind-Safe Charts** | `--tone-chart-1` .. `--tone-chart-8` (plus sequential & diverging scales) | `#09090b` / `#52525b` / `#767680` / `#0b7fff` / `#15803d` / `#d97706` / `#7c3aed` / `#0e7490` | `#fafafa` / `#a1a1aa` / `#71717a` / `#4099ff` / `#22c55e` / `#fbbf24` / `#a78bfa` / `#22d3ee` | 3 monochrome steps (`>= 3:1` contrast) + 5 luminance-separated accent steps |
| **Radii Ladder** | `--tone-radius-xs` / `sm` / `md` / `lg` / `xl` / `2xl` / `pill` | `4px` / `6px` / `8px` / `10px` / `12px` / `16px` / `9999px` | Same | Plus `--tone-radius-concentric` nested formula |
| **4px Spacing Scale** | `--tone-space-0-5` .. `--tone-space-16` | `2px` / `4px` / `6px` / `8px` / `12px` / `16px` / `20px` / `24px` / `32px` / `40px` / `48px` / `64px` | Same | Hyphenated 4px geometric spacing scale |
| **Layout & Containers** | `--tone-gap-inline` / `--tone-gap-field` / `--tone-gap-section` / `--tone-page-px` / `--tone-container-sm`..`editorial` / `--tone-measure-prose` | `6px` / `12px` / `24px` / `20px` / `640`–`1440px` / `65ch` | Same | Semantic gaps, container max-widths, prose measure (`40ic` CJK) |
| **Z-Index Ladder** | `--tone-z-base` / `sticky` / `header` / `dock` / `modal` / `popover` / `toast` / `tooltip` | `0` / `20` / `30` / `40` / `50` / `60` / `70` / `80` | Same | Deterministic stacking layers aligned with `useModalStack` |
| **Icon Optical Scale** | `--tone-icon-xs` / `sm` / `md` / `lg` / `xl` / `--tone-icon-stroke` | `12px` / `14px` / `16px` / `20px` / `24px` / `1.5` | Same | Unified 1.5px optical icon sizes & stroke weight |
| **Liquid Glass Optical** | `--tone-glass-bg` / `--tone-glass-bg-clear` / `--tone-glass-bg-elevated` / `--tone-glass-bar-bg` / `--tone-glass-blur` / `--tone-glass-blur-clear` / `--tone-glass-border` / `--tone-glass-specular` | `rgba(255,255,255,.44/.22/.74/.76)` · `14px/6px` · `saturate 195%` · `rgba(9,9,11,.12)` · `rgba(255,255,255,.96)` | `rgba(14,14,18,.50/.28/.76)` · `rgba(12,12,16,.74)` · `rgba(255,255,255,.11/.34)` | Neutral floating chrome only (zero default RGB dispersion; opt-in `optical="refraction"`) |
| **Spatial Craft & Edge Blur** | `--tone-parent-radius` / `--tone-parent-pad` / `--tone-radius-concentric` / `--tone-blur-edge-sm` / `md` / `lg` / `--tone-grid-line` / `--tone-bevel-primary` / `--tone-bevel-pressed` / `--tone-keyboard-inset` | `12px` / `6px` / `max(calc(parent - pad), 2px)` · `8/16/28px` · `rgba(9,9,11,.045)` · 1px optical bevel · `0px` | Same geometry · `rgba(255,255,255,.055)` grid · dark bevel | Concentric nested corners, progressive edge blur, precision grid, bevels, keyboard inset |

### 2.2 WCAG 2.1 AA/AAA Contrast Matrix

- **Light (`#ffffff`, L = `1.000`)**:
  - `--tone-ink` `#09090b` on `#ffffff` = **`19.90:1` (AAA)**
  - `--tone-ink-secondary` `#3f3f46` on `#ffffff` = **`10.44:1` (AAA)**
  - `--tone-ink-muted` `#52525b` on `#ffffff` = **`7.73:1` (AAA)**; on `#f4f4f5` = **`7.03:1` (AAA)**
  - `--tone-ink-faint` `#63636b` on `#ffffff` = **`5.95:1` (AA+)**; on `#fafafa` = **`5.70:1` (AA+)**; on `#f4f4f5` = **`5.42:1` (AA+)**
  - `--tone-ink-on-primary` `#ffffff` on `--tone-primary` `#09090b` = **`19.90:1` (AAA)**
  - `--tone-ink-on-accent` `#ffffff` on `--tone-accent-solid` `#0066dd` = **`5.32:1` (AA)**
  - `--tone-ink-on-danger` `#ffffff` on `--tone-danger-solid` `#dc2626` = **`4.83:1` (AA)**
  - `--tone-accent-ink` `#0066dd` on `#ffffff` = **`5.32:1` (AA)**; on `#eff6ff` = **`4.89:1` (AA)**
- **Dark (`#09090b`, L = `0.003`, separation `0.997`)**:
  - `--tone-ink` `#fafafa` on `#09090b` = **`19.06:1` (AAA)**; on `#131316` = **`17.75:1` (AAA)**
  - `--tone-ink-secondary` `#d4d4d8` on `#09090b` = **`13.46:1` (AAA)**; on `#131316` = **`12.53:1` (AAA)**
  - `--tone-ink-muted` `#a1a1aa` on `#09090b` = **`7.76:1` (AAA)**; on `#131316` = **`7.23:1` (AAA)**; on `#1d1d22` = **`6.58:1` (AA+)**
  - `--tone-ink-faint` `#8e8e96` on `#09090b` = **`6.12:1` (AA+)**; on `#131316` = **`5.70:1` (AA+)**; on `#1d1d22` = **`5.19:1` (AA+)**; on `#27272a` = **`4.58:1` (AA)**
  - `--tone-ink-on-primary` `#09090b` on `--tone-primary` `#fafafa` = **`19.06:1` (AAA)**
  - `--tone-ink-on-accent` `#09090b` on `--tone-accent-solid` `#4099ff` = **`7.07:1` (AAA)**
  - `--tone-ink-on-danger` `#ffffff` on `--tone-danger-solid` `#dc2626` = **`4.83:1` (AA)**; `--tone-danger-ink` `#fca5a5` on `#131316` = **`9.76:1` (AAA)**

### 2.3 Ergonomic Scoped Attributes & Accessibility Modes

Tone UI ships **one unified visual standard** (Zinc paper content + neutral Liquid Glass chrome)—do not build multi-skin option cockpits. Only four restrained ergonomic attributes are provided:

| Attribute | Values | Effect |
| :--- | :--- | :--- |
| `data-tone-font-size` | `13`, `14` (default), `15`, `16` (aliases `compact`, `comfortable`, `large`) | Re-evaluates `--tone-text-2xs` through `--tone-text-3xl` locally without mutating root `rem` |
| `data-tone-density` | `compact` (also `[data-density="compact"]`) | Tightens `--tone-row-py`, `--tone-card-p`, `--tone-control-h` for dense tables |
| `data-tone-surface` | `solid` (opt-out) | Switches floating chrome to opaque `--tone-bg-popover` on self and descendants; nested glass degrades automatically |
| `data-tone-motion` | `fluid` (default), `crisp`, `instant` | Adjusts `--tone-dur-*` transition cadence globally |

Built-in CSS media adaptations:
- `@media (prefers-reduced-motion: reduce)`: Collapses transforms, blur, and sweeps to calm `120ms` opacity transitions and disables haptic vibration.
- `@media (prefers-reduced-transparency: reduce)`: Replaces glass surfaces with opaque `--tone-bg-popover` and solid `--tone-border-strong`.
- `@media (prefers-contrast: more)`: Boosts secondary/muted ink contrast, sharpens borders across Light and Dark, forces solid focus outlines, and removes glass translucency.
- `@media (forced-colors: active)`: Maps surfaces, switches, links, and focus outlines to system `Canvas` / `CanvasText` / `Highlight` / `LinkText`.
- `@media print`: Enforces crisp `#ffffff` paper / `#000000` ink across Light and Dark modes, removes shadows/glass blur, and hides floating chrome (`.tone-scroll-header`, `.tone-floating-bar`, `.tone-no-print`).

---

## 3. Typography, Micro-Typography & CJK Engineering

- **UI Sans (`--tone-font-sans`) & Display (`--tone-font-display`)**: `"Geist Variable", "Geist", "Tone CJK Sans", -apple-system, BlinkMacSystemFont, "PingFang SC", "HarmonyOS Sans SC", "MiSans", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei UI", sans-serif`. `Tone CJK Sans` is declared directly inside `tokens.css` via `@font-face` (`size-adjust: 96%` + CJK `unicode-range` + calibrated metrics) so Latin and Hanzi share optical x-height without loading heavy CJK webfonts, enhanced with progressive `text-autospace: normal` and `text-spacing-trim: trim-start`.
- **Monospace (`--tone-font-mono`)**: `"Geist Mono Variable", "Geist Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "PingFang SC", "HarmonyOS Sans SC", "Microsoft YaHei UI", "Noto Sans SC", monospace`. Excludes the 96%-scaled CJK alias to preserve strict `2ch` CJK tabular alignment in code blocks and diffs; `.tone-code-surface` applies `font-feature-settings: "ss09" 1; font-variant-numeric: slashed-zero;` for unambiguous `0` vs `O`, and `.tone-code-literal` disables ligatures (`font-variant-ligatures: none`).
- **Keycap Stack**: Dedicated `--tone-font-kbd` fallback aligns macOS modifier symbols (`⌘`, `⌥`, `⇧`, `↵`) cleanly on baseline.
- **Sans-Serif Tabular KPIs & Typographic Minus**: Always render KPI numbers in `--tone-font-sans` + `.tone-tabular`, never `font-mono`. Format numbers with cached `formatToneNumber(value, { locale, compact, decimals, currency, percent, signDisplay, fallback, asciiMinus })` to emit true typographic minus `−` (`\u2212`), localized compact notation (`万`/`亿`/`万亿` or `K`/`M`/`B`/`T`), and `—` for null/NaN.
- **Long-Form Prose (`ToneProse` / `.tone-prose`)**: Refined Markdown and AI response typography covering `h1`–`h6`, `p`, `ul`/`ol`, `blockquote`, `figure`/`figcaption`, `mark`, `del`, scrollable `table`, inline `code`, `pre`, `hr`, and `a`, driven by `--tone-prose-leading` (`1.65` Latin / `1.75` `:lang(zh)`) and constrained to `--tone-measure-prose` (`65ch` / `40ic` CJK).
- **Relative Font Ladder**: Switch `[data-tone-font-size="13|14|15|16"]` (or `compact|comfortable|large`) to re-evaluate all `--tone-text-*` tokens locally without altering root `rem` spacing:

| Token (`tokens.css`) | Formula | Default (`14px`) | Role |
| :--- | :--- | :--- | :--- |
| `--tone-text-2xs` | `max(calc(var(--tone-ui-font-size) - 4px), 10px)` | `10px` | Micro counters (10px legibility floor) |
| `--tone-text-xs` | `calc(var(--tone-ui-font-size) - 3px)` | `11px` | Keycaps, table headers, timestamps |
| `--tone-text-sm` | `calc(var(--tone-ui-font-size) - 2px)` | `12px` | Badges, compact labels |
| `--tone-text-caption` | `calc(var(--tone-ui-font-size) - 1px)` | `13px` | Table cells, sidebar links, inputs |
| `--tone-text-base` | `var(--tone-ui-font-size)` | `14px` | Body text, form labels |
| `--tone-text-lg` | `calc(var(--tone-ui-font-size) + 2px)` | `16px` | Card/modal titles, mobile input floor |
| `--tone-text-xl` | `calc(var(--tone-ui-font-size) + 4px)` | `18px` | Section headings |
| `--tone-text-xl-plus` | `calc(var(--tone-ui-font-size) + 6px)` | `20px` | Sub-page and drawer titles |
| `--tone-text-2xl` | `calc(var(--tone-ui-font-size) + 10px)` | `24px` | Page titles, KPI figures |
| `--tone-text-3xl` | `calc(var(--tone-ui-font-size) + 16px)` | `30px` | Compact display headlines |
| `--tone-text-display-sm` | `clamp(1.75rem, 1.35rem + 1.5vw, 2.5rem)` | `28–40px` | Editorial directory & sub-hero titles |
| `--tone-text-display-md` | `clamp(2.125rem, 1.5rem + 2.4vw, 3.5rem)` | `34–56px` | Portal & showcase headlines |
| `--tone-text-display-lg` | `clamp(2.5rem, 1.65rem + 3.4vw, 4.5rem)` | `40–72px` | Flagship brand hero display titles |

- **CJK Engineering Helpers**: `.tone-display-heading` and `.tone-display-title` use `text-wrap: balance` and ease `:lang(zh)` tracking (`-0.005em` / `-0.015em` with `1.16` line-height). Apply `.tone-wrap-phrase` on multi-line Chinese prose, avoid italics on Chinese glyphs, and guard every Enter-to-submit handler with `if (e.nativeEvent.isComposing || e.keyCode === 229) return;`.

---

## 4. Cross-Platform Responsive Fallbacks, Haptics & Craft Utilities

### 4.1 Mobile Adaptive Fallback Matrix (`< 768px`)

| Component | Desktop (`>= 768px`) | Mobile (`< 768px`) | Control Prop |
| :--- | :--- | :--- | :--- |
| **`ToneAppShell`** | Collapsible `ToneSidebarNav` + `ToneScrollHeader` + optional right `inspector` slot | `ToneMobileHeader` (`52px`) + mobile left `ToneSheet` drawer + optional `ToneBottomTabBar` (`bar` / `floating`) | `sidebar`, `inspector`, `bottomTabs`, `container` |
| **`ToneSheet` & `ToneDrawer`** | Side slide-over (`right` / `left`) | Bottom sheet (`side="bottom"`, `ToneDrawer` delegates to `ToneSheet`) with drag handle, multi-stop `snapPoints`, `scaleBackground`, swipe-to-dismiss, and `--tone-safe-bottom` padding | `side="bottom"`, `snapPoints`, `scaleBackground` |
| **`ToneSelect` / `ToneCombobox` / `ToneTreeSelect` / `ToneTimePicker`** | Portal Liquid Glass popover (`matchWidth` on combobox) | Bottom `ToneSheet` picker with `>= 44px` touch rows | `mobileSheet` (default `true`) |
| **`ToneDatePicker` / `ToneDateRangePicker`** | Portal calendar popover | Bottom `ToneSheet` calendar selector | Automatic via `useToneIsMobile()` |
| **`ToneDropdownMenu` / `ToneContextMenu` / `ToneSplitButton`** | Portal Liquid Glass menu with nested submenus | Bottom `ToneActionSheet` / `ToneSheet` menu | Automatic via `useToneIsMobile()` |
| **`ToneDataTable` & `ToneVirtualDataGrid`** | Tabular grid with sorting, filtering, selection, column visibility, pinning & sticky headers | Stacked bordered cards (first column as card title, remaining fields as label/value rows) | `mobileView="cards" \| "scroll"` (default `"cards"`) |
| **Destructive Confirm** | Centered `ToneConfirmDialog` | Bottom `ToneActionSheet` (with `"warning"` haptic cue) | Breakpoint switch |

### 4.2 Touch, Scrollbar, Retina & Craft Utilities (`tokens.css`)

- `.tone-touch-target`: Expands small icon hit areas to `max(100%, 44px)` via a centered `::after` pseudo-element.
- `.tone-scrollbar`: 6px thin neutral scrollbar across Light & Dark.
- `.tone-hairline-retina`: Crisp `0.5px` Retina border optimization on 2x/3x displays.
- `.tone-pt-safe` / `.tone-pb-safe`: Applies `var(--tone-safe-top)` / `var(--tone-safe-bottom)` padding for notched devices.
- `.tone-overscroll-contain`, `.tone-tap-highlight-none`, `.tone-no-scrollbar`, `.tone-scroll-fade-r`.
- `.tone-concentric-host` & `.tone-radius-concentric`: Keeps inner nested corner radii optically concentric with parent padding (`ToneCard`, `ToneDialog`, `ToneSheet`).
- `.tone-progressive-blur-top` / `.tone-progressive-blur-bottom`, `.tone-precision-grid`, `.tone-tactile-bevel`.
- `triggerToneHaptic(kind?)` & `triggerToneSound(kind?, options?)`: SSR-safe haptic and zero-asset Web Audio micro-acoustic cues (`tick | toggle-on | toggle-off | confirm | error | pop`) with 25ms throttling and first-play resume safety, strictly opt-in (default `false` via `ToneSoundProvider`).
- `useToneVisualViewport()`: Tracks mobile virtual keyboard height and updates `--tone-keyboard-inset`.

---

## 5. Motion, Portal Stack & Accessibility

All transitions target GPU-composited properties (`transform`, `opacity`, `clip-path`, `stroke-dashoffset`) with zero lingering `filter: blur(0px)` containing blocks.

| Duration Token (`tokens.css`) | Default (`fluid`) | Role |
| :--- | :---: | :--- |
| `--tone-dur-instant` | `75ms` | Inline icon swaps |
| `--tone-dur-micro` (alias `--tone-dur-fast`) | `110ms` | Hover states, `:active` `scale(0.97)` |
| `--tone-dur-control` (alias `--tone-dur-base`) | `160ms` | Tooltip enter, checkbox draw, dialog exit |
| `--tone-dur-surface` (alias `--tone-dur-panel`) | `220ms` | Popover/dialog enter, sheet exit |
| `--tone-dur-sheet` | `300ms` | `ToneSheet` & `ToneDrawer` slide |
| `--tone-dur-spring` | `360ms` | CSS `linear()` spring container |
| `--tone-dur-roll` | `480ms` | `ToneRollingNumber` & `ToneToaster` stack |

- `TonePortalProvider` + `TonePortal` isolates overlays (including `ToneFluidTray`, `ToneSelectionToolbar`, and `ToneLightbox`) from ancestor `overflow-hidden` and `transform` layers; `useModalStack` aligns stacking with `--tone-z-*`.
- `useDialogA11y` handles Focus Trap, focus restore, scroll lock, and top-of-stack `Escape` arbitration.
- `ToneLocaleProvider` + `useToneLocale()` (default `"zh"`, supports `"zh" | "en"`) provides bilingual defaults across components.
- All 14 form controls integrate cleanly with `useToneFieldContext()` / `useToneFormError()` and enforce a `16px` mobile font-size floor to prevent iOS Safari focus auto-zoom.

---

## 6. 5-Layer Component Architecture & Inventory (L0–L4)

Tone UI separates foundations, atomic primitives, spatial shells, domain kits, and business templates cleanly across **5 layers**:

| Layer & Module | Slice / Registry Items | Key Exports |
| :--- | :--- | :--- |
| **L0 · Foundations & Utilities** | `base.json`, `utils.json`, `portal.json`, `format.json`, `motion.json`, `icons.json` | `toneCn`/`cn`, `formatToneNumber`, `ToneSoundProvider`/`triggerToneSound`, `triggerToneHaptic`, `ToneLocaleProvider`, `TonePortalProvider`/`TonePortal`, `useModalStack`, `useDialogA11y`, `useToneIsMobile`, `useToneVisualViewport`, `ToneMotionRoot`, `TONE_SPRING_*`, `ToneIcon` (1.5px + 32 native mappings), `ToneAnimatedIcon` & 24 reduced-motion-safe animated icons |
| **L1 · Atomic Primitives (79 `ui/*.json` + 2 zero-dep visual slices)** | Individual `<name>.json` + `avatar.json`, `empty-state.json` | **Forms & Controls**: `ToneButton` (`xs`–`lg`, `soft*`), `ToneButtonGroup`, `ToneSplitButton`, `ToneCopyButton`, `ToneStatefulButton`, `ToneInlineEdit`, `ToneInput`, `ToneInputGroup`, `ToneTextarea`, `ToneNumberField`, `ToneOtpInput`, `ToneTagInput`, `ToneMentionInput`, `ToneColorPicker`, `ToneRating`, `ToneSelect`, `ToneCombobox` (async/creatable/matchWidth), `ToneTreeSelect`, `ToneCascader`, `ToneCalendar`, `ToneDatePicker`, `ToneTimePicker`, `ToneDateTimePicker`, `ToneCheckbox`, `ToneCheckboxGroup`, `ToneRadioGroup`, `ToneSwitch`, `ToneSlider` (single & dual-range), `ToneToggle`, `ToneToggleGroup`, `ToneSegmentedControl`, `ToneFileDropzone`, `ToneField`, `ToneForm`, `ToneFieldset`, `ToneLabel` <br> **Overlays & Navigation**: `ToneDialog` (compound + solid/glass), `ToneConfirmDialog`, `ToneSheet` (multi-snap), `ToneDrawer`, `ToneCommandDialog`, `ToneDropdownMenu`, `ToneContextMenu`, `ToneMenubar`, `ToneNavigationMenu`, `TonePopover`, `ToneHoverCard`, `ToneTooltip`, `ToneToolbar`, `ToneTabs` (`ToneTabPanel` + vertical), `ToneBreadcrumb`, `TonePagination`, `ToneCollapsible`, `ToneAccordion`, `ToneStepper`, `ToneTreeView`, `ToneSidebarNav`, `ToneToc` <br> **Feedback, Media & Data**: `ToneAlert`, `ToneBanner`, `ToneCallout`, `ToneBadge`, `ToneProgress`, `ToneProgressRing`, `ToneMeter` (segments/thresholds), `ToneSpinner`, `ToneSkeleton`, `ToneToaster`, `ToneEmptyIllustration`/`ToneEmptyState`, `ToneStatusView`, `ToneCard` (concentric host + description/action), `ToneKpiCard` v2, `ToneTable`, `ToneDataTable`, `ToneDescriptions`, `ToneTimeline`, `ToneCodeBlock` (diff + multi-lang), `ToneProse`, `ToneRollingNumber`, `ToneKbd`, `ToneSeparator`, `ToneScrollArea`, `ToneAspectRatio`, `ToneAvatar` (circle/squircle), `ToneAvatarGroup`, `ToneLightbox`, `ToneImageCompare`, `ToneCarousel`, `ToneTransitionPanel`, `ToneAnimatedList` |
| **L2 · Spatial Chrome, Fluid & Shells** | `glass.json`, `fluid.json`, `shells.json`, `mobile.json` | `ToneGlass` (neutral default + opt-in `optical="refraction"`), `ToneGlassPill`, `ToneProgressiveBlur`, `ToneScrollHeader`, `ToneGlassSurfaceContext`, `ToneFluidTray` (portal + focus trap), `ToneDynamicPill` (queue + progress), `ToneSelectionToolbar` (inline secondary input), `ToneAppShell` (desktop inspector + mobile sheet drawer), `TonePageHeader`, `ToneSettingsSection`, `ToneMobileHeader`, `ToneBottomTabBar`, `ToneFloatingDock`, `ToneActionSheet`, `ToneSwipeRow` (leading/trailing), `TonePullRefresh`, `ToneDesktopTitlebar` |
| **L3 · Vertical Domain Kits** | `patterns.json`, `ai.json`, `ai-stream.json`, `charts.json`, `data-grid.json`, `editorial.json` | **SaaS Operations (`patterns`)**: `ToneSplitPane` (3-pane + memory), `ToneDateRangePicker`, `ToneFilterBar` v2, `ToneShortcutProvider`/`ToneShortcutSheet`/`ToneShortcutRecorder`, `TonePropertyInspector`, `ToneMasterDetail`, `ToneNotificationCenter`, `ToneActivityFeed`, `ToneKanbanBoard`, `TonePermissionMatrix`, `ToneApiKeyList`, `TonePricingTable` <br> **AI Agent Studio (`ai` + `ai-stream` + core AI)**: `TonePromptComposer` v2, `ToneModelSwitcher`, `ToneChatMessage`, `ToneChatThread`, `ToneToolTrace`, `ToneToolCallCard`, `ToneApprovalCard` v2, `ToneReasoningPanel`, `ToneCitationChip`, `ToneSourcesBar`, `ToneDiffViewer` v2, `ToneAgentTree`, `ToneAgentGraph`, `ToneTokenMeter`, `ToneContextTray`, `ToneAgentPlanCard`, `ToneArtifactCanvas`, `ToneStreamMarkdown`, `ToneInlineReview` <br> **Data Visualization (`charts` + `data-grid`)**: `ToneLineAreaChart`, `ToneBarChart`, `ToneComboChart`, `ToneSparkline`, `ToneDonutChart`, `ToneHeatmapGrid`, `ToneMatrixHeatmap`, `ToneFunnelChart`, `ToneRadialGauge`, `ToneBreakdownBar`, `ToneChartSyncProvider`, `ToneChartCard`, `ToneVirtualDataGrid` v2 <br> **Editorial & Knowledge (`editorial`)**: `ToneEditorialHero`, `ToneEditorialSection`, `ToneIndexedList`, `ToneFeatureStage`, `ToneDirectoryHeader`, `ToneDirectoryBar`, `ToneShowcaseCard`, `ToneActionTile`, `ToneMarquee`, `ToneSlashMenu`, `ToneAnnotationThread`, `ToneDocumentHeader`, `ToneBookmarkCard` |
| **L4 · Production Business Blocks (10 Data-Driven Templates)** | `blocks.json` | `ToneAuthGlassBlock`, `ToneSettingsWorkspaceBlock`, `ToneAiWorkspaceBlock`, `ToneAnalyticsDashboardBlock`, `ToneEditorialPortalBlock`, `ToneAgentStudioBlock`, `ToneIssueWorkspaceBlock`, `ToneBillingTeamBlock`, `ToneOnboardingWizardBlock`, `ToneKnowledgeDocsBlock` |

---

## 7. Web Delivery & Native Token / Glass Bridges

1. **Web — Production Component Suite (shadcn v3 Custom Registry)**:
   - Install base tokens: `npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json`
   - Install any of the **79** atomic UI primitives individually: `npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/<component>.json`
   - Install any of the **14** modular slices (`glass`, `avatar`, `empty-state`, `icons`, `charts`, `mobile`, `shells`, `patterns`, `ai`, `fluid`, `editorial`, `ai-stream`, `data-grid`, `blocks`) or the full suite (`all.json`).
   - Every modular slice in `registry.json` exposes `meta.layer` (`L0`–`L4`) and `meta.atomicRegistryDependencies` for lightweight dependency inspection.
2. **Native Platforms — Token & Glass Material Bridges (Generated from `tokens.css`)**:
   - Tone UI ships a complete interactive component suite on **Web**, paired with 1:1 synchronized **native token & glass material bridges** (tokens, semantic icons, haptics, sound cues, concentric radius, and glass modifiers—not full native widget libraries):
   - **iOS / macOS SwiftUI**: `https://tonenote.chendahuang.com/r/tone/native/ToneTokens.swift` — Adaptive Light/Dark `Color` palette, `sizeXlPlus` (`20pt`) & Dynamic Type helpers, `concentricRadius()`, 4-tier `ToneGlassClarity`, `ToneSFSymbol` (32 SF Symbols), `ToneHaptics`, `ToneSound`, and `View.toneGlassSurface()` (iOS 26 `.glassEffect()` + legacy material + `accessibilityReduceTransparency` fallback).
   - **Android Jetpack Compose**: `https://tonenote.chendahuang.com/r/tone/native/ToneTheme.kt` — Material 3 `ColorScheme`, `ToneExtendedColors` / `LocalToneColors`, `sizeXlPlus`, `concentricRadius()`, `ToneGlassClarity`, `ToneMaterialIcon` (32 Material Symbols), `ToneHaptics`, `Modifier.toneGlassSurface(..., reduceTransparency)` with opaque fallback, and `Modifier.toneGlassBackdropBlur` (Android 12+ `RenderEffect.createBlurEffect` + Haze backdrop blur guidance).
   - **WeChat Mini Program**: `https://tonenote.chendahuang.com/r/tone/native/tone.wxss` — `page` CSS custom properties (incl. `--tone-text-xl-plus`, 10px `--tone-text-2xs` floor, calibrated dark ladder), `@media (prefers-color-scheme: dark)` & `.tone-dark`, `@supports (backdrop-filter)` glass fills + `.tone-glass::before` Fresnel rim, `.tone-surface-solid` opt-out, `.tone-concentric-host`, `.tone-precision-grid`, `.tone-progressive-blur-top`/`.tone-progressive-blur-bottom`, `.tone-prose`, `@media (prefers-contrast: more)`, and `@media print`.
3. **AI Discovery & Remote MCP**: Query `https://tonenote.chendahuang.com/r/tone/llms.txt`, `https://tonenote.chendahuang.com/r/tone/manifest.json` (L0–L4 layered component & prop specs), or Remote MCP (`https://tonenote.chendahuang.com/mcp`) tools `search_components`, `get_component_spec`, `get_design_tokens`, and `audit_ui_compliance`.

---

## 8. Anti-Slop & Liquid Glass Redlines

### A. Visual, Copy, Icon, Liquid Glass & Mobile Redlines

1. **NEVER** write design jargon, parenthetical explanations, instructional filler, or redundant micro-subtitles inside application UIs. Keep product UI text direct; reserve explanations for documentation pages.
2. **NEVER** paint `--tone-primary` with brand colors or gradients; keep primary controls solid monochrome (`#09090b` Light / `#fafafa` Dark). Use `--tone-accent-ink` for accent text on paper and `--tone-accent-solid` + `--tone-ink-on-accent` for AA solid accent fills.
3. **NEVER** apply Liquid Glass (`ToneGlass`, `.tone-glass*`, `backdrop-filter`) to content cards (`ToneCard`), data tables, inputs, prose, or code blocks; confine it strictly to floating chrome, keep default glass neutral (zero default RGB chromatic dispersion; `optical="refraction"` opt-in only), never stack glass on glass, never add neon/rainbow glass glow, keep text-bearing glass on `regular`/`elevated`, and always honor `prefers-reduced-transparency: reduce`.
4. **NEVER** mix arbitrary icon stroke weights (`2px` vs `1.5px`) or omit `absoluteStrokeWidth`; standardize all UI icons on `ToneIcon` / `TONE_ICON_STROKE = 1.5` and align overlay stacking strictly to `--tone-z-*` tokens.
5. **NEVER** use dark `--tone-danger` (`#f87171`) as a white-text button background; solid destructive actions must use `--tone-danger-solid` (`#dc2626`) + `--tone-ink-on-danger` (`#ffffff`, `4.83:1` AA).
6. **NEVER** render KPI figures in `--tone-font-mono`, introduce serif or Songti fonts, omit `isComposing` checks on Enter-to-submit inputs, stack candy badges, leave bottom white bands in Dark mode, or force horizontal table scrolling on 390px screens when card fallback applies.

### B. The 10 Motion Anti-Slop Iron Laws

| Rule | Forbidden | Required Standard |
| :--- | :--- | :--- |
| **1. Frequency** | Animating keyboard `⌘K` open or high-frequency row hover `> 120ms` | `⌘K` opens at `0ms`; row hover stays `0–90ms` background tint |
| **2. Curves** | `ease-in` or bouncy overshoots `> 3%` | `--tone-ease-out`, `--tone-ease-drawer`, or damped springs `<= 2%` |
| **3. Physics** | Scaling dialogs from `scale(0)` or detaching popovers from triggers | Enter from `scale(0.96–0.985)`; position via `useFloatingPosition` + `TonePortal` |
| **4. Performance** | `transition-all`, lingering `filter: blur(0px)`, or layout-prop animations | Animate GPU properties only; clear `filter` to `"none"` at rest |
| **5. Interruptibility** | `@keyframes` on reversible interactive states | Use springs or stateful CSS transitions |
| **6. Decoration** | Scroll parallax or fake `0 -> target` count-ups on load | Render immediately; roll `ToneRollingNumber` only on live updates |
| **7. Gimmicks** | Neon glow rings, rainbow borders, 3D tilt cards | Zero decorative gimmicks |
| **8. Card Hover** | Lifting cards upward or enlarging on hover | `.tone-hover-card` brightens border only |
| **9. Touch** | Sticky mobile `:hover` or sub-44px hit targets | Scope hover to `@media (hover: hover) and (pointer: fine)` and apply `.tone-touch-target` |
| **10. Accessibility** | Missing `prefers-reduced-motion` or modal focus escape | Collapse transforms/blur to `120ms` opacity, mute haptics, honor `useReducedMotion()` on all 24 icons and controls, and enforce `useDialogA11y` Focus Trap |
