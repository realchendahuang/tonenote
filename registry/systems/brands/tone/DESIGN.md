# DESIGN.md — Tone UI v12.0 Spatial Craft & Liquid Glass Specification

> **Tone UI (`TN-BRAND-111`, v12.0)** is an MIT-licensed, opinionated single-standard cross-platform design system built on `React 19 + Tailwind CSS v4 + @base-ui/react + lucide-react + motion/react` (zero Radix UI dependencies). It pairs Zinc-aligned opaque pure `#FFFFFF` / `#09090B` content planes with a **zero-config Apple Liquid Glass optical layer** strictly on floating chrome, shipping **200+ modular exports**: accessible Base UI primitives, **progressive edge blur** (`ToneProgressiveBlur`), **concentric nested radii** (`--tone-radius-concentric`), **Swiss precision grid & 1px tactile bevels** (`--tone-grid-line`, `--tone-bevel-primary`), **opt-in zero-asset Web Audio micro-acoustics** (`ToneSoundProvider`, `triggerToneSound`), **Fluid single-surface interactions** (`ToneFluidTray`, `ToneDynamicPill`, `ToneSelectionToolbar`), **Brand & Editorial Showcase primitives** (`ToneEditorialHero`, `ToneEditorialSection`, `ToneFeatureStage`, `ToneIndexedList`, `ToneDirectoryHeader`, `ToneDirectoryBar`, `ToneShowcaseCard`, `ToneActionTile`, `ToneMarquee`), **multi-snap `ToneSheet`**, **streaming Markdown & inline review** (`ToneStreamMarkdown`, `ToneInlineReview`), **2,000+ row virtualized data grid** (`ToneVirtualDataGrid`), **5 production business Blocks** (including `ToneEditorialPortalBlock`), **unified 1.5px optical icons** + 24 animated icons, **Inter Variable + CJK micro-typography & fluid Display scale**, **8-step neutral charts** (including `ToneBreakdownBar`), **12 modular shadcn v3 Custom Registry slices**, and **native token exports** (SwiftUI iOS 26 `.glassEffect()`, Jetpack Compose, and WeChat Mini Program).

---

## 1. Visual System Architecture

1. **One Unified Standard (Zero-Config Liquid Glass Chrome vs. Opaque Content Planes)**:
   - **Content Plane (`#FFFFFF` Light / `#09090B` & `#111113` Dark)**: Page canvases, cards, tables, forms, code blocks, and prose stay 100% opaque on a single Zinc-aligned 14-step neutral ladder (`--tone-neutral-0` through `--tone-neutral-950`, eliminating accidental warm/cool mismatch), with `#e4e4e7` 1px borders (`--tone-border`) in Light and translucent borders + `--tone-specular-top` in Dark.
   - **Zero-Config Liquid Glass Chrome & Progressive Edge Blur**: Floating navigation, `ToneScrollHeader` (flush & borderless at top, floating into glass on scroll with optional `progressiveBlur`), `ToneProgressiveBlur` (4-edge multi-stop optical feathering via `--tone-blur-edge-sm`/`--tone-blur-edge-md`/`--tone-blur-edge-lg`), `ToneFluidTray`, `ToneDynamicPill`, `ToneSelectionToolbar`, `ToneFloatingDock`, `ToneBottomTabBar(variant="floating")`, `ToneFloatingBar`, `ToneCommandDialog`, `TonePopover`, `ToneDropdownMenu`, `ToneContextMenu`, `ToneDialog`, `ToneSheet`, `ToneDrawer`, `ToneToaster`, and `TonePromptComposer` render Apple Liquid Glass out of the box (`--tone-glass-*`, 45° neutral Fresnel rim, neutral desktop cursor glint, `@supports` opaque backdrop-filter fallback, reactive `prefers-reduced-transparency` fallback, progressive `@supports (corner-shape: squircle)` continuous corners, automatic CSS + `ToneGlassSurfaceContext` nested glass-on-glass guard, and explicit `data-tone-surface="solid"` opt-out on self or ancestor).
   - **Base UI Accessible Foundation & Spatial Craft Mechanics**: Overlays, menus (including submenus), selects, marked sliders, tabs, accordions, collapsibles, switches, checkboxes, and radio groups run on `@base-ui/react` with zero Radix UI. Nested containers compute optical concentric radii automatically via `.tone-concentric-host` + `.tone-radius-concentric` (`--tone-radius-concentric` derived from `--tone-parent-radius` and `--tone-parent-pad`), primary controls carry a subtle 1px optical bevel (`.tone-tactile-bevel` / `--tone-bevel-primary` / `--tone-bevel-pressed`), canvases may adopt `.tone-precision-grid` (`--tone-grid-line`), and mobile viewports track on-screen keyboards via `useToneVisualViewport` + `--tone-keyboard-inset`.
   - **Progressive Wide-Gamut P3 / OKLCH Layer**: `:root` and `.dark` preserve exact sRGB hex/rgba values for deterministic contrast and tool export, while `@supports (color: oklch(0 0 0))` progressively upgrades `--tone-accent`, `--tone-accent-hover`, `--tone-ring`, `--tone-selection-bg`, semantic soft washes, and glass tints via `oklch()` and `color-mix(in oklch, ...)`.
2. **Monochrome Primary Controls & Independent Functional Accent**:
   - Primary buttons and active segmented pills stay solid monochrome (`--tone-primary` `#09090b` / `#ffffff` in Light; `#fafafa` / `#09090b` in Dark, **`19.90:1` / `19.06:1` AAA**).
   - Destructive buttons use `--tone-danger-solid` (`#dc2626`) with `--tone-ink-on-danger` (`#ffffff`, **`4.83:1` AA** in both modes), while `--tone-danger` (`#dc2626` Light / `#f87171` Dark) serves dots and icons.
   - `--tone-accent` (`#0b7fff` Light / `#4099ff` Dark) is reserved for links, carets (`caret-color`), text selection (`::selection`), focus halos (`--tone-ring`), unread dots, and chart highlights (`--tone-chart-4`).
3. **Unified 1.5px Optical Icons, Visual Assets & Layout Shells**:
   - `ToneIcon` enforces `TONE_ICON_STROKE = 1.5`, `absoluteStrokeWidth = true`, standardized optical sizes (`TONE_ICON_SIZES`: `xs: 12`, `sm: 14`, `md: 16`, `lg: 20`, `xl: 24`), and dual-state monochrome `outline` / `duotone` (14% `fillOpacity`) / `filled` treatments, backed by `TONE_NATIVE_ICON_MAP` mapping 32 semantic keys 1:1 to Apple SF Symbols and Google Material Symbols.
   - `ToneAvatar` renders zero-dependency deterministic soft-tint architectural SVG avatars and ambient discs (`showInitials={false}`) with adaptive Light/Dark palettes and CJK last-2-char initials.
   - `ToneEmptyIllustration` & `ToneEmptyState` ship 7 built-in semantic-token SVG illustrations (`empty`, `search`, `inbox`, `error`, `offline`, `forbidden`, `not-found`).
   - `ToneAppShell`, `TonePageHeader`, and `ToneSettingsSection` standardize full-page desktop/mobile layouts, while mobile viewports (`< 768px`) automatically downgrade floating selectors to drag-to-dismiss bottom sheets and data tables to bordered card lists.

---

## 2. Color, Spacing, Z-Index, Icon & Chart Token Architecture (`tokens.css`)

All CSS custom properties in `tokens.css` pass strict WCAG 2.1 AA/AAA verification across Light (`:root`, canvas luminance `1.000`) and Dark (`.dark, [data-theme="dark"], [data-tn-mode="dark"]`, canvas luminance `0.003`, separation **`0.997`**). In the Tailwind CSS v4 bridge (`tone-tailwind.css`), standard shadcn hover-wash tokens map to neutral `--tone-bg-hover` / `--tone-ink` while functional blue stays explicitly available via `--tone-accent`, alongside runtime mappings for `--tone-space-*`, `--tone-z-*`, `--tone-chart-1`–`--tone-chart-8`, and `--tone-font-display`.

### 2.1 Light / Dark Semantic Token Table

| Role | CSS Token (`tokens.css`) | Light (`:root`) | Dark (`.dark`, `[data-theme="dark"]`, `[data-tn-mode="dark"]`) | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Zinc Neutral Ladder 0–150** | `--tone-neutral-0` / `--tone-neutral-50` / `--tone-neutral-100` / `--tone-neutral-150` | `#ffffff` / `#fafafa` / `#f4f4f5` / `#ececef` | Same | Unified Zinc-aligned reference ladder |
| **Zinc Neutral Ladder 200–400** | `--tone-neutral-200` / `--tone-neutral-300` / `--tone-neutral-400` | `#e4e4e7` / `#d4d4d8` / `#a1a1aa` | Same | Hairline border and mid-gray rungs |
| **Zinc Neutral Ladder 500–700** | `--tone-neutral-500` / `--tone-neutral-600` / `--tone-neutral-700` | `#71717a` / `#52525b` / `#3f3f46` | Same | Muted and secondary ink rungs |
| **Zinc Neutral Ladder 800–950** | `--tone-neutral-800` / `--tone-neutral-850` / `--tone-neutral-900` / `--tone-neutral-950` | `#27272a` / `#18181b` / `#111113` / `#09090b` | Same | Dark surface and obsidian rungs |
| **Canvas, Surface & Card** | `--tone-bg` / `--tone-bg-surface` / `--tone-bg-card` | `#ffffff` / `#ffffff` / `#ffffff` | `#09090b` / `#111113` / `#111113` | Base page and card planes |
| **Sidebar, Recessed & Subtle** | `--tone-bg-sidebar` / `--tone-bg-recessed` / `--tone-bg-subtle` | `#ffffff` / `#fafafa` / `#fafafa` | `#09090b` / `#0c0c0e` / `#141416` | Sidebars, headers, code wells |
| **Muted, Elevated, Popover & Input** | `--tone-bg-muted` / `--tone-bg-elevated` / `--tone-bg-popover` / `--tone-bg-input` | `#f4f4f5` / `#ffffff` / `#ffffff` / `#ffffff` | `#27272a` / `#18181b` / `#18181b` / `#09090b` | Skeletons, popovers, inputs |
| **Interactive Washes & Disabled** | `--tone-bg-hover` / `--tone-bg-selected` / `--tone-bg-active` / `--tone-bg-bubble` / `--tone-bg-disabled` | `rgba(9,9,11,.04)` / `#f4f4f5` / `rgba(9,9,11,.07)` / `#f4f4f5` / `#f4f4f5` | `rgba(255,255,255,.055/.09/.12)` / `#18181b` / `#18181b` | Row hover, selection, disabled fills |
| **Scrim** | `--tone-scrim` | `rgba(9, 9, 11, 0.28)` | `rgba(0, 0, 0, 0.58)` | Modal and sheet backdrop (opaque scrim, zero backdrop blur) |
| **Content Inks & Disabled** | `--tone-ink` / `--tone-ink-secondary` / `--tone-ink-muted` / `--tone-ink-faint` / `--tone-ink-disabled` / `--tone-opacity-disabled` | `#09090b` / `#3f3f46` / `#52525b` / `#63636b` / `#a1a1aa` / `0.45` | `#fafafa` / `#d4d4d8` / `#a1a1aa` / `#8e8e96` / `#52525b` / `0.45` | Full WCAG AA/AAA across every surface + dedicated disabled states |
| **Monochrome Primary CTA** | `--tone-primary` / `--tone-primary-hover` / `--tone-primary-active` / `--tone-ink-on-primary` | `#09090b` / `#27272a` / `#000000` / `#ffffff` | `#fafafa` / `#e4e4e7` / `#ffffff` / `#09090b` | `19.90:1` Light / `19.06:1` Dark AAA |
| **Secondary Action** | `--tone-secondary` / `--tone-secondary-hover` / `--tone-ink-on-secondary` | `#f4f4f5` / `#e4e4e7` / `#09090b` | `#27272a` / `#3f3f46` / `#fafafa` | `>= 13.5:1` AAA |
| **Functional Accent & Selection** | `--tone-accent` / `--tone-accent-hover` / `--tone-accent-ink` / `--tone-accent-soft` / `--tone-accent-border` / `--tone-selection-bg` / `--tone-selection-ink` | `#0b7fff` / `#0066dd` / `#0066dd` / `#eff6ff` / `#bfdbfe` / `rgba(11,127,255,.18)` / `#09090b` | `#4099ff` / `#60aaff` / `#7dc0ff` / `rgba(64,153,255,.14)` / `rgba(64,153,255,.3)` / `rgba(64,153,255,.28)` / `#fafafa` | Links, focus halos, selection, caret, chart highlight (`--tone-chart-4`), OKLCH progressive upgrade |
| **Borders & Focus** | `--tone-border` / `--tone-border-subtle` / `--tone-border-strong` / `--tone-border-hover` / `--tone-ring` / `--tone-ring-neutral` / `--tone-specular-top` | `#e4e4e7` / `#f4f4f5` / `#d4d4d8` / `#a1a1aa` / `rgba(11,127,255,.28)` / `rgba(9,9,11,.14)` / `inset 0 1px 0 0 rgba(255,255,255,.85)` | `rgba(255,255,255,.10/.065/.18/.24)` / `rgba(64,153,255,.35)` / `rgba(255,255,255,.16)` / `inset 0 1px 0 0 rgba(255,255,255,.06)` | 1px borders (`.tone-hairline-retina` 0.5px on 2x/3x), focus ring, dark top highlight |
| **Success Status** | `--tone-success` / `--tone-success-ink` / `--tone-success-soft` / `--tone-success-border` | `#16a34a` / `#15803d` / `#f2fbf5` / `#dcfce7` | `#34d399` / `#6ee7b7` / `rgba(52,211,153,.12)` / `rgba(52,211,153,.22)` | Status dots, positive deltas, diff additions |
| **Warning Status** | `--tone-warning` / `--tone-warning-ink` / `--tone-warning-soft` / `--tone-warning-border` | `#d97706` / `#a16207` / `#fefaf0` / `#fef3c7` | `#fbbf24` / `#fcd34d` / `rgba(251,191,36,.12)` / `rgba(251,191,36,.22)` | Pending states and notices |
| **Danger & Solid Destructive** | `--tone-danger` / `--tone-danger-solid` / `--tone-danger-ink` / `--tone-danger-soft` / `--tone-danger-border` / `--tone-ink-on-danger` | `#dc2626` / `#dc2626` / `#b91c1c` / `#fef5f5` / `#fee2e2` / `#ffffff` | `#f87171` / `#dc2626` / `#fca5a5` / `rgba(248,113,113,.12)` / `rgba(248,113,113,.22)` / `#ffffff` | Solid CTA uses `--tone-danger-solid` + `#ffffff` (`4.83:1` AA) |
| **Info & AI Status** | `--tone-info` / `--tone-info-ink` / `--tone-ai` / `--tone-ai-ink` | `#2563eb` / `#1d4ed8` / `#7c3aed` / `#6d28d9` | `#60a5fa` / `#93c5fd` / `#a78bfa` / `#c4b5fd` | Info metadata, agent reasoning, skill dots |
| **8-Step Chart Scale** | `--tone-chart-1` / `--tone-chart-2` / `--tone-chart-3` / `--tone-chart-4` / `--tone-chart-5` / `--tone-chart-6` / `--tone-chart-7` / `--tone-chart-8` | `#09090b` / `#52525b` / `#a1a1aa` / `#0b7fff` / `#15803d` / `#d97706` / `#7c3aed` / `#0e7490` | `#fafafa` / `#a1a1aa` / `#52525b` / `#4099ff` / `#4ade80` / `#fbbf24` / `#a78bfa` / `#22d3ee` | 3 monochrome steps + 5 colorblind-aware accent steps |
| **4px Spacing Scale** | `--tone-space-0-5` / `--tone-space-1` / `--tone-space-1-5` / `--tone-space-2` / `--tone-space-3` / `--tone-space-4` / `--tone-space-5` / `--tone-space-6` / `--tone-space-8` / `--tone-space-10` / `--tone-space-12` / `--tone-space-16` | `2px` / `4px` / `6px` / `8px` / `12px` / `16px` / `20px` / `24px` / `32px` / `40px` / `48px` / `64px` | Same | Hyphenated 4px geometric spacing scale |
| **Layout & Containers** | `--tone-gap-inline` / `--tone-gap-field` / `--tone-gap-section` / `--tone-page-px` / `--tone-container-sm` / `--tone-container-md` / `--tone-container-lg` / `--tone-container-xl` / `--tone-container-editorial` / `--tone-measure-prose` | `6px` / `12px` / `24px` / `20px` / `640px` / `768px` / `1024px` / `1280px` / `1440px` / `65ch` | Same | Semantic gaps, container max-widths (incl. 1440px editorial portal), prose measure |
| **Editorial Rhythm & Display** | `--tone-text-display-sm` / `--tone-text-display-md` / `--tone-text-display-lg` / `--tone-section-py` / `--tone-section-py-lg` / `--tone-marquee-duration` | `clamp(1.75rem..2.5rem)` / `clamp(2.125rem..3.5rem)` / `clamp(2.5rem..4.5rem)` · `clamp(3rem..5rem)` / `clamp(4rem..7rem)` · `34s` | Same | Fluid brand/portal display headlines, editorial section cadence, marquee rail duration |
| **Z-Index Ladder** | `--tone-z-base` / `--tone-z-sticky` / `--tone-z-header` / `--tone-z-dock` / `--tone-z-modal` / `--tone-z-popover` / `--tone-z-toast` / `--tone-z-tooltip` | `0` / `20` / `30` / `40` / `50` / `60` / `70` / `80` | Same | Deterministic stacking layers aligned with `useModalStack` |
| **Icon Optical Scale** | `--tone-icon-xs` / `--tone-icon-sm` / `--tone-icon-md` / `--tone-icon-lg` / `--tone-icon-xl` / `--tone-icon-stroke` | `12px` / `14px` / `16px` / `20px` / `24px` / `1.5` | Same | Unified 1.5px optical icon sizes & stroke weight |
| **Desktop & Mobile Shells** | `--tone-titlebar-h` / `--tone-traffic-lights-w` / `--tone-mobile-header-h` / `--tone-mobile-tabbar-h` / `--tone-sheet-handle-w` / `--tone-sheet-handle-h` | `38px` / `78px` / `52px` / `56px` / `36px` / `4px` | Same | Desktop titlebar, mobile bars, bottom sheet handle |
| **Safe-Area Insets** | `--tone-safe-top` / `--tone-safe-bottom` / `--tone-safe-left` / `--tone-safe-right` | `env(safe-area-inset-*, 0px)` | Same | iOS / Android notch and home indicator clearance |
| **Liquid Glass Optical** | `--tone-glass-bg` / `--tone-glass-bg-clear` / `--tone-glass-bg-elevated` / `--tone-glass-bar-bg` / `--tone-glass-fill` / `--tone-glass-border` / `--tone-glass-specular` | `rgba(255,255,255,.66/.34/.84/.72)` / `rgba(9,9,11,.08)` / `rgba(255,255,255,.96)` | `rgba(24,24,27,.56)` · `rgba(255,255,255,.07)` · `rgba(24,24,27,.76)` · `rgba(17,17,19,.72)` / `rgba(255,255,255,.14/.52)` | Floating chrome only (`blur 18/10px`, `saturate 185%`, `data-tone-glass-clarity`, adaptive `tone`, squircle corners) |
| **Spatial Craft & Edge Blur** | `--tone-parent-radius` / `--tone-parent-pad` / `--tone-radius-concentric` / `--tone-blur-edge-sm` / `--tone-blur-edge-md` / `--tone-blur-edge-lg` / `--tone-grid-line` / `--tone-bevel-primary` / `--tone-bevel-pressed` / `--tone-keyboard-inset` | `12px` / `6px` / `max(calc(parent - pad), 2px)` · `8/16/28px` · `rgba(9,9,11,.045)` · 1px optical bevel · `0px` | Same geometry · `rgba(255,255,255,.055)` grid · dark bevel (`rgba(255,255,255,.90)` top highlight) | Concentric nested corners, progressive edge blur, Swiss precision grid, tactile bevels, visual viewport keyboard inset |

### 2.2 WCAG 2.1 AA/AAA Contrast Matrix

- **Light (`#ffffff`, L = `1.000`)**:
  - `--tone-ink` `#09090b` on `#ffffff` = **`19.90:1` (AAA)**
  - `--tone-ink-secondary` `#3f3f46` on `#ffffff` = **`10.44:1` (AAA)**
  - `--tone-ink-muted` `#52525b` on `#ffffff` = **`7.73:1` (AAA)**; on `#f4f4f5` = **`7.03:1` (AAA)**
  - `--tone-ink-faint` `#63636b` on `#ffffff` = **`5.95:1` (AA+)**; on `#fafafa` = **`5.70:1` (AA+)**; on `#f4f4f5` = **`5.42:1` (AA+)**
  - `--tone-ink-on-primary` `#ffffff` on `--tone-primary` `#09090b` = **`19.90:1` (AAA)**
  - `--tone-ink-on-danger` `#ffffff` on `--tone-danger-solid` `#dc2626` = **`4.83:1` (AA)**
  - `--tone-accent-ink` `#0066dd` on `#ffffff` = **`5.32:1` (AA)**; on `#eff6ff` = **`4.89:1` (AA)**
- **Dark (`#09090b`, L = `0.003`, separation `0.997`)**:
  - `--tone-ink` `#fafafa` on `#09090b` = **`19.06:1` (AAA)**; on `#111113` = **`18.07:1` (AAA)**
  - `--tone-ink-secondary` `#d4d4d8` on `#09090b` = **`13.46:1` (AAA)**; on `#111113` = **`12.76:1` (AAA)**
  - `--tone-ink-muted` `#a1a1aa` on `#09090b` = **`7.76:1` (AAA)**; on `#111113` = **`7.36:1` (AAA)**; on `#18181b` = **`6.91:1` (AA+)**
  - `--tone-ink-faint` `#8e8e96` on `#09090b` = **`6.12:1` (AA+)**; on `#111113` = **`5.80:1` (AA+)**; on `#141416` = **`5.66:1` (AA+)**; on `#18181b` = **`5.45:1` (AA+)**; on `#27272a` = **`4.58:1` (AA)**
  - `--tone-ink-on-primary` `#09090b` on `--tone-primary` `#fafafa` = **`19.06:1` (AAA)**
  - `--tone-ink-on-danger` `#ffffff` on `--tone-danger-solid` `#dc2626` = **`4.83:1` (AA)**; `--tone-danger` `#f87171` on `#111113` = **`6.82:1` (AA+)**; `--tone-danger-ink` `#fca5a5` on `#111113` = **`9.94:1` (AAA)**

### 2.3 Ergonomic Scoped Attributes & Accessibility Modes

Tone UI ships **one unified visual standard** out of the box—do not build multi-skin option cockpits. Only three restrained ergonomic attributes are provided when a workspace genuinely needs them:

| Attribute | Values | Effect |
| :--- | :--- | :--- |
| `data-tone-font-size` | `13`, `14` (default), `15`, `16` | Re-evaluates `--tone-text-2xs` through `--tone-text-3xl` locally without mutating root `rem` |
| `data-tone-density` | `compact` (also `[data-density="compact"]`) | Tightens `--tone-row-py`, `--tone-card-p`, `--tone-control-h` for dense tables |
| `data-tone-surface` | `solid` (opt-out) | Switches floating chrome to opaque `--tone-bg-popover` on both self (`[data-tone-surface="solid"].tone-glass`) and descendants; nested glass inside `[data-tone-glass-surface="true"]` or `ToneGlassSurfaceContext` degrades automatically |

Built-in CSS media adaptations:
- `@media (prefers-reduced-motion: reduce)`: Collapses transforms, blur, and sweeps to calm `120ms` opacity transitions and disables haptic vibration.
- `@media (prefers-reduced-transparency: reduce)`: Replaces glass surfaces with opaque `--tone-bg-popover` and solid `--tone-border-strong`.
- `@media (prefers-contrast: more)`: Boosts secondary/muted ink contrast, sharpens borders, forces solid focus outlines, and removes glass translucency.
- `@media (forced-colors: active)`: Maps surfaces, switches, links, and focus outlines to system `Canvas` / `CanvasText` / `Highlight` / `LinkText`.
- `@media print`: Enforces crisp `#ffffff` paper / `#000000` ink, removes shadows and glass blur, and hides floating chrome (`.tone-scroll-header`, `.tone-floating-bar`, `.tone-no-print`).

---

## 3. Typography, Micro-Typography & CJK Rules

- **UI Sans (`--tone-font-sans`) & Display (`--tone-font-display`)**: `"Inter Variable", "Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "HarmonyOS Sans SC", "MiSans", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei UI", sans-serif`. Enables `font-optical-sizing: auto` and OpenType features `"cv02", "cv03", "cv04", "cv11", "calt"` on `:root` and Tone surfaces for disambiguated glyphs (`1`, `l`, `I`, `4`, `6`, `9`). Avoids blocking webfont downloads on heavy full CJK fonts by preferring local OS CJK sans stacks.
- **Monospace (`--tone-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "PingFang SC", "HarmonyOS Sans SC", "Microsoft YaHei UI", "Noto Sans SC", monospace`. `.tone-code-surface` applies `font-variant-numeric: slashed-zero`, and `.tone-code-literal` disables ligatures (`font-variant-ligatures: none`) for unambiguous IDs, keys, and CLI tokens.
- **Leading, Tracking & Weight Tokens**:
  - Leading: `--tone-leading-none` (`1`), `--tone-leading-tight` (`1.2`), `--tone-leading-snug` (`1.35`), `--tone-leading-normal` (`1.5`), `--tone-leading-relaxed` (`1.65`).
  - Tracking: `--tone-tracking-tighter` (`-0.03em`), `--tone-tracking-tight` (`-0.02em`), `--tone-tracking-normal` (`0em`), `--tone-tracking-wide` (`0.02em`).
  - Weight: `--tone-weight-regular` (`400`), `--tone-weight-medium` (`500`), `--tone-weight-semibold` (`600`), `--tone-weight-bold` (`700`).
- **Sans-Serif Tabular KPIs & Typographic Minus**: Always render KPI numbers in `--tone-font-sans` + `.tone-tabular`, never `font-mono`. Format numbers with `formatToneNumber(value, { locale, compact, decimals, currency, percent, fallback, asciiMinus })` to emit true typographic minus `−` (`\u2212`), localized compact notation (`万`/`亿` or `K`/`M`/`B`), and `—` for null/NaN.
- **Long-Form Prose (`ToneProse` / `.tone-prose`)**: Refined Markdown and AI response typography covering `h1`–`h4`, `p`, `ul`/`ol`, `blockquote`, `table`, inline `code`, `pre`, `hr`, and `a`, constrained to `--tone-measure-prose` (`65ch`) with CJK-friendly line-height and phrase wrapping.
- **Relative Font Ladder**: Switch `[data-tone-font-size="13|14|15|16"]` to re-evaluate all 9 `--tone-text-*` tokens locally without altering root `rem` spacing:

| Token (`tokens.css`) | Formula | Default (`14px`) | Role |
| :--- | :--- | :--- | :--- |
| `--tone-text-2xs` | `calc(var(--tone-ui-font-size) - 5px)` | `9px` | Micro counters |
| `--tone-text-xs` | `calc(var(--tone-ui-font-size) - 3px)` | `11px` | Keycaps, table headers, timestamps |
| `--tone-text-sm` | `calc(var(--tone-ui-font-size) - 2px)` | `12px` | Badges, compact labels |
| `--tone-text-caption` | `calc(var(--tone-ui-font-size) - 1px)` | `13px` | Table cells, sidebar links, inputs |
| `--tone-text-base` | `var(--tone-ui-font-size)` | `14px` | Body text, form labels |
| `--tone-text-lg` | `calc(var(--tone-ui-font-size) + 2px)` | `16px` | Card/modal titles, mobile input floor |
| `--tone-text-xl` | `calc(var(--tone-ui-font-size) + 4px)` | `18px` | Section headings |
| `--tone-text-2xl` | `calc(var(--tone-ui-font-size) + 10px)` | `24px` | Page titles, KPI figures |
| `--tone-text-3xl` | `calc(var(--tone-ui-font-size) + 16px)` | `30px` | Compact display headlines |
| `--tone-text-display-sm` | `clamp(1.75rem, 1.35rem + 1.5vw, 2.5rem)` | `28–40px` | Editorial directory & sub-hero titles |
| `--tone-text-display-md` | `clamp(2.125rem, 1.5rem + 2.4vw, 3.5rem)` | `34–56px` | Portal & showcase headlines |
| `--tone-text-display-lg` | `clamp(2.5rem, 1.65rem + 3.4vw, 4.5rem)` | `40–72px` | Flagship brand hero display titles |

- **CJK Engineering & Editorial Helpers**: `.tone-display-heading` and `.tone-display-title` use `text-wrap: balance` and ease `:lang(zh)` tracking (`-0.005em` / `-0.015em` with `1.16` line-height on display titles) so Chinese headlines never crowd. `.tone-eyebrow` switches `:lang(zh)` tracking to `0.04em` without uppercase transforms, `.tone-index-no` renders `tabular-nums` sans ordinals (`01`/`02`), and `.tone-editorial-row` scopes calm `90ms` row tint strictly to fine pointers. Apply `.tone-wrap-phrase` on multi-line Chinese prose, avoid italics on Chinese glyphs, and guard every Enter-to-submit handler with `if (e.nativeEvent.isComposing || e.keyCode === 229) return;`.

---

## 4. Cross-Platform Responsive Fallbacks, Haptics & Craft Utilities

### 4.1 Mobile Adaptive Fallback Matrix (`< 768px`)

| Component | Desktop (`>= 768px`) | Mobile (`< 768px`) | Control Prop |
| :--- | :--- | :--- | :--- |
| **`ToneAppShell`** | Collapsible `ToneSidebarNav` + `ToneScrollHeader` + scrollable content well | `ToneMobileHeader` (`52px`) + scrollable content + optional `ToneBottomTabBar` (`bar` / `floating`) | `sidebar`, `bottomTabs`, `container` |
| **`ToneSheet`** | Side slide-over (`right` / `left`) | Bottom sheet (`side="bottom"`) with drag handle (`--tone-sheet-handle-w` × `--tone-sheet-handle-h`), multi-stop `snapPoints`, optional `scaleBackground` depth cue, `drag="y"` dismiss (`> 90px` or `> 400px/s`), and `--tone-safe-bottom` padding | `side="bottom"`, `snapPoints`, `scaleBackground` |
| **`ToneSelect`** | Portal floating popover | Bottom `ToneSheet` picker with `>= 44px` touch rows | `mobileSheet` (default `true`) |
| **`ToneDateRangePicker`** | Portal dual-calendar popover | Bottom `ToneSheet` date range selector | Automatic via `useToneIsMobile()` |
| **`ToneDataTable`** | Tabular grid with sortable headers, optional server-side `manual` pagination/sorting/search/selection, `loading` skeletons, and `enableColumnVisibility` | Stacked bordered cards (first column as card title, remaining fields as label/value rows) | `mobileView="cards" \| "scroll"` (default `"cards"`) |
| **Destructive Confirm** | Centered `ToneConfirmDialog` | Bottom `ToneActionSheet` (with `"warning"` haptic cue) | Breakpoint switch |

### 4.2 Touch, Scrollbar, Retina & Safe-Area Utilities (`tokens.css`)

- `.tone-touch-target`: Expands small icon hit areas to `max(100%, 44px)` via a centered `::after` pseudo-element without changing visual layout.
- `.tone-scrollbar`: 6px thin neutral scrollbar with transparent track and subtle hover thumb across Light & Dark.
- `.tone-hairline-retina`: Crisp `0.5px` Retina border optimization on 2x/3x displays.
- `.tone-pt-safe` / `.tone-pb-safe`: Applies `var(--tone-safe-top)` / `var(--tone-safe-bottom)` padding for notched devices.
- `.tone-overscroll-contain`: Prevents scroll chaining inside drawers, sheets, and mobile containers.
- `.tone-tap-highlight-none`: Removes grey mobile tap flashes (`-webkit-tap-highlight-color: transparent`).
- `.tone-no-scrollbar` + `.tone-scroll-fade-r`: Hides native scrollbars and feathers clipped horizontal tab rails.
- `.tone-concentric-host` & `.tone-radius-concentric`: Automatically keeps inner nested corner radii optically concentric with their parent (`max(calc(var(--tone-parent-radius) - var(--tone-parent-pad)), 2px)`).
- `.tone-progressive-blur-top` / `.tone-progressive-blur-bottom`, `.tone-precision-grid`, `.tone-tactile-bevel`: Multi-stop masked edge blur overlays (auto-degraded under solid/reduced-transparency/contrast/print modes), architectural 24px neutral grid planes, and 1px optical press bevels.
- `triggerToneHaptic(kind?)` & `triggerToneSound(kind?, options?)`: SSR-safe haptic and zero-asset Web Audio micro-acoustic cues (`tick | toggle-on | toggle-off | confirm | error | pop`) honoring `prefers-reduced-motion`. Sound synthesis is strictly opt-in (default `false` via `ToneSoundProvider` / `setToneSoundEnabled(true)`) and softly clamped (`8–24ms` low-saturation sine/triangle oscillators).
- `useToneVisualViewport()`: Tracks mobile virtual keyboard height and updates `--tone-keyboard-inset` for sticky composers and bottom sheets.

---

## 5. Motion, Portal Stack & Accessibility

All transitions target GPU-composited properties (`transform`, `opacity`, `clip-path`, `stroke-dashoffset`) with zero lingering `filter: blur(0px)` containing blocks.

| Duration Token (`tokens.css`) | Default | Role |
| :--- | :---: | :--- |
| `--tone-dur-instant` | `75ms` | Inline icon swaps |
| `--tone-dur-micro` (alias `--tone-dur-fast`) | `110ms` | Hover states, `:active` `scale(0.97)` |
| `--tone-dur-control` (alias `--tone-dur-base`) | `160ms` | Tooltip enter, checkbox draw, dialog exit |
| `--tone-dur-surface` (alias `--tone-dur-panel`) | `220ms` | Popover/dialog enter, sheet exit |
| `--tone-dur-sheet` | `300ms` | `ToneSheet` & `ToneDrawer` slide |
| `--tone-dur-spring` | `360ms` | CSS `linear()` spring container |
| `--tone-dur-roll` | `480ms` | `ToneRollingNumber` & `ToneToaster` stack |

- `:root` defines cubic-bezier fallbacks (`--tone-ease-out`, `--tone-ease-in-out`, `--tone-ease-drawer`, `--tone-ease-spring`, `--tone-ease-spring-snappy`, `--tone-ease-spring-soft`); `@supports (animation-timing-function: linear(0, 1))` upgrades springs to analytical harmonic curves.
- `TonePortalProvider` + `TonePortal` isolates overlays from ancestor `overflow-hidden` and `transform` layers; `useModalStack` dynamically aligns modal/popover layers with `--tone-z-modal` (`50`) and `--tone-z-popover` (`60`), while `ToneScrollHeader` / `ToneMobileHeader` use `--tone-z-header` (`30`), `ToneFloatingBar` / `ToneBottomTabBar` / `ToneFloatingDock` use `--tone-z-dock` (`40`), and `ToneToaster` uses `--tone-z-toast` (`70`).
- `useDialogA11y` handles Focus Trap, focus restore, scroll lock, and top-of-stack `Escape` arbitration; `ToneDialog` / `ToneSheet` wire `aria-labelledby`, `aria-describedby`, `role="dialog" | "alertdialog"`, and `ToneConfirmDialog` locks dismissal while `loading`.
- `ToneLocaleProvider` + `useToneLocale()` (default `"zh"`, supports `"zh" | "en"`) provides default bilingual localization across dialogs, sheets, inputs, selects, stateful buttons, charts, and docks (still overridable per component via `locale`).
- Form inputs (`ToneInput`, `ToneTextarea`, `ToneTagInput`, `TonePromptComposer`, `ToneCommandDialog`, `ToneFloatingDock`) enforce a `16px` mobile font-size floor (preventing iOS Safari focus auto-zoom) and sync error borders via `ToneField` `aria-invalid`; `ToneSelect`, `ToneCombobox`, `ToneDatePicker`, and `ToneDateRangePicker` downgrade to bottom `ToneSheet` pickers below `768px`.

---

## 6. Component, Fluid, Editorial, Ecosystem & Block Inventory (200+ Exports)

Runtime primitives (`primitives.tsx`), cross-platform extensions (`extensions.tsx`), modular editorial showcase primitives (`editorial.tsx`), optional ecosystem slices (`ai-stream.tsx`, `data-grid.tsx`), production business templates (`blocks.tsx`), and the single-standard showcase (`showcase.tsx`) stay cleanly separated:

| Module & Group | Exports |
| :--- | :--- |
| **Infrastructure, Glass, Sound & Motion (`primitives.tsx`)** | `toneCn`, `formatToneNumber`, `isToneSoundEnabled`, `setToneSoundEnabled`, `triggerToneSound`, `ToneSoundProvider`, `useToneSound`, `triggerToneHaptic`, `ToneLocaleProvider`, `useToneLocale`, `ToneGlassSurfaceContext`, `useIsomorphicLayoutEffect`, `useToneMediaQuery`, `useToneIsMobile`, `useToneVisualViewport`, `useToneGlassGlint`, `useToneLiquidRefraction`, `ToneGlass`, `ToneGlassPill`, `ToneProgressiveBlur`, `ToneScrollHeader`, `TonePortalProvider`, `TonePortal`, `useModalStack`, `useDialogA11y`, `useFloatingPosition`, `ToneMark`, `ToneSealDot`, `ToneMotionRoot`, `TONE_SPRING_FLUID`, `TonePresence`, `ToneSceneReveal`, `ToneRevealItem`, `ToneTransitionPanel`, `ToneAnimatedBar`, `ToneAnimatedList`, `ToneAnimatedItem`, `ToneHoverHighlight`, `ToneTextMorph`, `ToneStatefulButton`, `ToneMorphCard`, `ToneFloatingBar`, `useReducedMotion`, `usePresence`, `useSlidingIndicator` |
| **Unified 1.5px Icons & 24 Animated SVG Icons (`primitives.tsx`)** | `ToneIcon`, `TONE_ICON_STROKE`, `TONE_ICON_SIZES`, `TONE_NATIVE_ICON_MAP`, `ToneAnimatedIcon`, `TONE_ANIMATED_ICONS`, `ToneIconBell`, `ToneIconTrash`, `ToneIconSend`, `ToneIconSearch`, `ToneIconSettings`, `ToneIconRefresh`, `ToneIconCopy`, `ToneIconCheck`, `ToneIconSparkles`, `ToneIconSunMoon`, `ToneIconLock`, `ToneIconMenu`, `ToneIconHeart`, `ToneIconBookmark`, `ToneIconFolder`, `ToneIconTerminal`, `ToneIconDownload`, `ToneIconUpload`, `ToneIconEye`, `ToneIconZap`, `ToneIconShield`, `ToneIconPlus`, `ToneIconArrowRight`, `ToneIconLayers` |
| **Forms & Base UI Controls (`primitives.tsx`)** | `ToneButton` (`variant="glass"` + tactile bevel), `ToneCopyButton`, `ToneSegmentedControl` (`surface="glass"`), `ToneInput`, `ToneTextarea`, `ToneSelect` (Base UI + mobile sheet), `ToneCombobox`, `ToneCheckbox` (Base UI), `ToneRadioGroup` (Base UI), `ToneSwitch` (Base UI), `ToneSlider` (Base UI + `marks`), `ToneOtpInput`, `ToneTagInput`, `ToneDatePicker` |
| **Navigation & Base UI Overlays (`primitives.tsx`)** | `ToneTabs` (Base UI), `ToneBreadcrumb`, `TonePagination`, `ToneCollapsible` (Base UI), `ToneAccordion` (Base UI), `ToneSidebarNav`, `ToneDensityToggle`, `ToneFontSizeControl`, `ToneStepper`, `ToneDialog` (Base UI), `ToneConfirmDialog` (Base UI AlertDialog), `ToneSheet` (multi-snap `snapPoints` + `scaleBackground`), `ToneDrawer`, `ToneCommandDialog`, `ToneDropdownMenu` (Base UI Menu + submenus), `TonePopover` (Base UI), `ToneHoverCard` (Base UI PreviewCard), `ToneContextMenu` (Base UI), `ToneTooltipProvider` & `ToneTooltip` (Base UI), `ToneAlert`, `ToneToaster`, `useToneToast`, `toneToast` |
| **Data, Prose, Assets & Core AI (`primitives.tsx`)** | `ToneCard`, `ToneCardHeader`, `ToneCardTitle`, `ToneCardContent`, `ToneCardFooter`, `ToneKpiCard`, `ToneProse`, `ToneBadge`, `ToneAvatar` (Architectural SVG), `ToneAvatarGroup`, `ToneProgress`, `ToneSkeleton`, `ToneRollingNumber` (per-digit vertical drum + `formatToneNumber`), `ToneDataTable`, `ToneTimeline`, `ToneFileDropzone`, `ToneTreeView`, `ToneCodeBlock`, `ToneEmptyIllustration` (7 variants), `ToneEmptyState`, `ToneKbd`, `ToneSeparator`, `ToneThinkingShimmer`, `TonePromptComposer`, `ToneChatMessage`, `ToneToolTrace`, `ToneApprovalCard` |
| **Fluid Single-Surface Interactions (`extensions.tsx` / `fluid.json`)** | `ToneFluidTray` (Family-style height-morphing single-surface tray), `ToneDynamicPill` (Dynamic Island expandable status pill), `ToneSelectionToolbar` (floating text-selection action bar) |
| **Brand, Portal & Editorial Showcase (`extensions.tsx` / `editorial.json`)** | `ToneEditorialHero` (fluid Display hero), `ToneEditorialSection` (two-track architectural rail shell), `ToneIndexedList` (`01`/`02` tabular-nums hairline rows), `ToneFeatureStage` (keyboard arrow-nav showcase stage with 2px active bar), `ToneDirectoryHeader` (avatar group + sans tabular KPIs), `ToneDirectoryBar` (count-badged filter chips & search), `ToneShowcaseCard` (border-brighten editorial card), `ToneActionTile` (high-contrast monochrome `--tone-primary` / surface tiles), `ToneMarquee` (pause-on-hover strip with reduced-motion static fallback) |
| **Page Layout Shells & Patterns (`extensions.tsx`)** | `ToneAppShell`, `TonePageHeader`, `ToneSettingsSection`, `ToneField`, `ToneFieldGroup`, `ToneSplitPane`, `ToneStatusView`, `ToneDateRangePicker`, `ToneFilterBar`, `ToneShortcutProvider`, `useToneShortcut`, `ToneShortcutSheet` |
| **Mobile, Desktop & Glass Shells (`extensions.tsx`)** | `ToneMobileHeader`, `ToneBottomTabBar` (`bar` & `floating` capsule), `ToneFloatingDock` (keyboard arrow nav + `locale`), `ToneActionSheet`, `ToneSwipeRow` (sibling auto-close + keyboard nav), `TonePullRefresh` (pointer capture + selectable resting text), `ToneDesktopTitlebar` (Electron/Tauri drag regions, `nativeTrafficLights`, Windows action buttons) |
| **8-Step SVG Charts (`extensions.tsx`)** | `ToneLineAreaChart` (8-step palette, smart decimal/negative Y-ticks, clamped tooltips, keyboard nav + `aria-live`), `ToneBarChart` (vertical/horizontal single & grouped up to 8 series, negative baseline + typographic `−`, keyboard nav), `ToneSparkline`, `ToneDonutChart` (8-step palette), `ToneHeatmapGrid`, `ToneBreakdownBar` (interactive horizontal segmented proportion/milestone bar with dot-legend & `formatToneNumber`) |
| **AI Agent Suite (`extensions.tsx`)** | `ToneReasoningPanel`, `ToneCitationChip`, `ToneSourcesBar`, `ToneDiffViewer`, `ToneAgentTree`, `ToneTokenMeter`, `ToneAgentPlanCard` |
| **Optional Ecosystem Slices (`ai-stream.json`, `data-grid.json`)** | `ToneStreamMarkdown` (Streamdown zero-flicker streaming Markdown), `ToneInlineReview` (inline AI diff accept/revert review banner), `ToneVirtualDataGrid` (`@tanstack/react-table` v9 + `@tanstack/react-virtual` 2,000+ row sorting, filtering, resizing, sticky pinning & mobile cards) |
| **5 Production Business Blocks (`blocks.json`)** | `ToneAuthGlassBlock` (Email ↔ OTP ↔ Passkey verified Liquid Glass flow), `ToneSettingsWorkspaceBlock` (AppShell + Density / Font / Glass / Micro-Acoustics), `ToneAiWorkspaceBlock` (Sessions + DynamicPill + Reasoning + StreamMarkdown + InlineReview), `ToneAnalyticsDashboardBlock` (Rolling KPIs + Bar/Line Charts + FilterBar + VirtualDataGrid), `ToneEditorialPortalBlock` (Brand & Community Portal: Hero + Feature Stage + Directory Bar + Indexed List + Breakdown Metrics) |

---

## 7. Cross-Platform Delivery & Modular Registry

1. **Web — shadcn v3 Custom Registry (Complete or 12 Lightweight Modular Slices)**:
   - Complete core suite: `npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/all.json`
   - Base tokens + Tailwind v4 bridge: `npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json`
   - Core lightweight slices (0–2 minimal deps):
     - `glass.json` (0 deps: `ToneGlass`, `ToneGlassPill`, `ToneProgressiveBlur`, `ToneScrollHeader`, `useToneGlassGlint`)
     - `avatar.json` (0 deps: `ToneAvatar` Architectural SVG, `ToneAvatarGroup`)
     - `empty-state.json` (0 deps: `ToneEmptyIllustration` 7 variants, `ToneEmptyState`)
     - `icons.json` (`motion`: `ToneIcon`, `TONE_ICON_STROKE`, `TONE_ICON_SIZES`, `TONE_NATIVE_ICON_MAP`, 24 animated SVG icons)
     - `charts.json` (`motion`: `ToneLineAreaChart`, `ToneBarChart`, `ToneSparkline`, `ToneDonutChart`, `ToneHeatmapGrid`, `ToneBreakdownBar`)
     - `mobile.json` (`lucide-react`, `motion`: `ToneMobileHeader`, `ToneBottomTabBar`, `ToneFloatingDock`, `ToneActionSheet`, `ToneSwipeRow`, `TonePullRefresh`, `ToneDesktopTitlebar`)
     - `ai.json` (`lucide-react`, `motion`: `ToneReasoningPanel`, `ToneCitationChip`, `ToneSourcesBar`, `ToneDiffViewer`, `ToneAgentTree`, `ToneTokenMeter`, `ToneAgentPlanCard`)
     - `fluid.json` (`lucide-react`, `motion`: `ToneFluidTray`, `ToneDynamicPill`, `ToneSelectionToolbar`)
     - `editorial.json` (`lucide-react` + `primitives.json`: `ToneEditorialHero`, `ToneEditorialSection`, `ToneIndexedList`, `ToneFeatureStage`, `ToneDirectoryHeader`, `ToneDirectoryBar`, `ToneShowcaseCard`, `ToneActionTile`, `ToneMarquee`)
   - Optional ecosystem & production block slices (isolated dependencies, never forced into `extensions.tsx`):
     - `ai-stream.json` (`streamdown`, `lucide-react`, `motion`: `ToneStreamMarkdown`, `ToneInlineReview`)
     - `data-grid.json` (`@tanstack/react-table`, `@tanstack/react-virtual`, `lucide-react`: `ToneVirtualDataGrid`)
     - `blocks.json` (`lucide-react` + registry deps: `ToneAuthGlassBlock`, `ToneSettingsWorkspaceBlock`, `ToneAiWorkspaceBlock`, `ToneAnalyticsDashboardBlock`, `ToneEditorialPortalBlock`)
2. **Native Platforms (Generated Directly from `tokens.css`)**:
   - **iOS / macOS SwiftUI**: `/r/tone/native/ToneTokens.swift` — Light/Dark `Color` palette (including `inkDisabled`, `bgDisabled`, 8-step `chart1`–`chart8`), `ToneTokens.Radius.concentricDefault` & `concentricRadius()`, `ToneTokens.Spacing`, `ToneTokens.ZIndex`, `ToneTokens.Icon`, `ToneTokens.Typography`, `ToneTokens.Glass` (incl. `blurEdgeSm`/`Md`/`Lg`), `ToneTokens.Craft` (`gridLine`, `bevelHighlight`, `bevelShadow`), `ToneSFSymbol` (32 semantic SF Symbols), `ToneHaptics`, `ToneSound`, and `ToneGlassSurfaceModifier` / `View.toneGlassSurface()` (iOS 26 `.glassEffect()` + legacy material + `accessibilityReduceTransparency` fallback).
   - **Android Jetpack Compose**: `/r/tone/native/ToneTheme.kt` — `lightColorScheme`, `darkColorScheme`, `ToneExtendedColors` + `LocalToneColors` + `ToneTheme.colors`, `ToneTokens.Radius.concentricDefault` & `concentricRadius()`, `ToneTokens.Spacing`, `ToneTokens.ZIndex`, `ToneTokens.Icon`, `ToneTokens.Typography`, `ToneTokens.Glass` (`blurEdgeSm`/`Md`/`Lg`), `ToneTokens.Craft`, `ToneMaterialIcon` (32 semantic Material Symbols), `ToneHaptics`, `ToneSoundKind`, `toneGlassBorderBrush()`, and `Modifier.toneGlassSurface()`.
   - **WeChat Mini Program**: `/r/tone/native/tone.wxss` — `page` custom properties (including Spacing, Z-Index, Icon, Disabled, 8-step Charts, Concentric Radius, Progressive Edge Blur, Grid & Bevel), `@media (prefers-color-scheme: dark)` & `.tone-dark`, `@supports (backdrop-filter: blur(1px))` glass fills & `.tone-glass::before` Fresnel rim, `.tone-concentric-host`, `.tone-radius-concentric`, `.tone-precision-grid`, `.tone-progressive-blur-top`/`.tone-progressive-blur-bottom`, `.tone-prose`, `.tone-scrollbar`, `.tone-scroll-header`, `.tone-touch-target`, `@media (prefers-contrast: more)`, and `@media print`.
3. **AI Discovery & Remote MCP**: Query `/r/tone/llms.txt`, `/r/tone/manifest.json` (with per-component modular `installCommand` mapping across primitives, extensions, ecosystem slices, and blocks), or Remote MCP tools `search_components`, `get_component_spec`, and `get_design_tokens({ slug: "tone", format: "css" | "tailwind-v4" | "shadcn" | "dtcg" | "figma" | "swiftui" | "compose" | "miniprogram" })`.

---

## 8. Anti-Slop & Liquid Glass Redlines

### A. Visual, Copy, Icon, Liquid Glass & Mobile Redlines

1. **NEVER** write design jargon, parenthetical explanations, instructional filler, or redundant micro-subtitles beneath titles, KPIs, or switches. Micro-text is permitted only for live data, counts, statuses, timestamps, or validation errors.
2. **NEVER** paint `--tone-primary` with brand colors or gradients; keep primary controls solid monochrome (`#09090b` Light / `#fafafa` Dark) and confine `--tone-accent` to links, carets, selection, focus halos, unread dots, and `--tone-chart-4`.
3. **NEVER** apply Liquid Glass (`ToneGlass`, `.tone-glass*`, `backdrop-filter`) to content cards (`ToneCard`), data tables, inputs, prose, or code blocks; confine it strictly to floating chrome, never stack glass on glass, never add neon/rainbow glass glow, keep text-bearing glass on `regular`/`elevated`, and always honor `prefers-reduced-transparency: reduce`.
4. **NEVER** mix arbitrary icon stroke weights (`2px` vs `1.5px`) or omit `absoluteStrokeWidth`; standardize all UI icons on `ToneIcon` / `TONE_ICON_STROKE = 1.5` and align overlay stacking strictly to `--tone-z-*` tokens.
5. **NEVER** use dark `--tone-danger` (`#f87171`) as a white-text button background; solid destructive actions must use `--tone-danger-solid` (`#dc2626`) + `--tone-ink-on-danger` (`#ffffff`, `4.83:1` AA).
6. **NEVER** render KPI figures in `--tone-font-mono`, introduce serif or Songti fonts, omit `isComposing` checks on Enter-to-submit inputs, stack candy badges, leave bottom white bands in Dark mode, or force horizontal table scrolling on 390px screens when `ToneDataTable` card fallback applies.

### B. The 10 Motion Anti-Slop Iron Laws

| Rule | Forbidden | Required Standard |
| :--- | :--- | :--- |
| **1. Frequency** | Animating keyboard `⌘K` open or high-frequency row hover `> 120ms` | `⌘K` opens at `0ms`; row hover stays `0–90ms` background tint |
| **2. Curves** | `ease-in` or bouncy overshoots `> 3%` | `--tone-ease-out`, `--tone-ease-drawer`, or damped springs `<= 2%` |
| **3. Physics** | Scaling dialogs from `scale(0)` or detaching popovers from triggers | Enter from `scale(0.96–0.985)`; position via `useFloatingPosition` + `TonePortal` |
| **4. Performance** | `transition: all`, lingering `filter: blur(0px)`, or layout-prop animations | Animate GPU properties only; clear `filter` to `"none"` at rest |
| **5. Interruptibility** | `@keyframes` on reversible interactive states | Use springs or stateful CSS transitions |
| **6. Decoration** | Scroll parallax or fake `0 -> target` count-ups on load | Render immediately; roll `ToneRollingNumber` only on live updates |
| **7. Gimmicks** | Neon glow rings, rainbow borders, 3D tilt cards | Zero decorative gimmicks |
| **8. Card Hover** | Lifting cards upward or enlarging on hover | `.tone-hover-card` brightens border only |
| **9. Touch** | Sticky mobile `:hover` or sub-44px hit targets | Scope hover to `@media (hover: hover) and (pointer: fine)` and apply `.tone-touch-target` |
| **10. Accessibility** | Missing `prefers-reduced-motion` or modal focus escape | Collapse transforms/blur to `120ms` opacity, mute haptics, and enforce `useDialogA11y` Focus Trap |
