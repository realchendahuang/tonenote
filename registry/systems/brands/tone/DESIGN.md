# DESIGN.md — Tone UI v10.0 Unified Liquid Glass & Cross-Platform Specification

> **Tone UI (`TN-BRAND-111`, v10.0)** is an MIT-licensed, opinionated single-standard cross-platform design system built on `React 19 + Tailwind CSS v4 + lucide-react + motion/react`. It pairs opaque pure `#FFFFFF` / `#09090B` content planes with a **zero-config Apple Liquid Glass optical layer** strictly on floating chrome, shipping **75+ web and mobile components**, **24 animated SVG icons**, **architectural soft-tint & ambient SVG avatars**, **minimalist SVG empty-state illustrations**, **scroll-aware glass headers**, **automatic mobile adaptive fallbacks**, **modular shadcn v3 Custom Registry packages**, and **native token exports** (including SwiftUI iOS 26 `.glassEffect()`).

---

## 1. Visual System Architecture

1. **One Unified Standard (Zero-Config Liquid Glass Chrome vs. Opaque Content Planes)**:
   - **Content Plane (`#FFFFFF` Light / `#09090B` & `#111113` Dark)**: Page canvases, cards, tables, forms, code blocks, and prose stay 100% opaque with `#e4e4e7` 1px borders (`--tone-border`) in Light and translucent borders + `--tone-specular-top` in Dark.
   - **Zero-Config Liquid Glass Chrome**: Floating navigation, `ToneScrollHeader` (flush & borderless at top, floating into glass on scroll), `ToneFloatingDock`, `ToneBottomTabBar(variant="floating")`, `ToneFloatingBar`, `ToneCommandDialog`, `TonePopover`, `ToneDropdownMenu`, `ToneContextMenu`, `ToneDialog`, `ToneSheet`, `ToneDrawer`, `ToneToaster`, and `TonePromptComposer` render Apple Liquid Glass out of the box (`--tone-glass-*`, 45° neutral Fresnel rim, neutral desktop cursor glint, `@supports` opaque backdrop-filter fallback, reactive `prefers-reduced-transparency` fallback, automatic CSS + `ToneGlassSurfaceContext` nested glass-on-glass guard, and explicit `data-tone-surface="solid"` opt-out on self or ancestor).
2. **Monochrome Primary Controls & Independent Functional Accent**:
   - Primary buttons and active segmented pills stay solid monochrome (`--tone-primary` `#09090b` / `#ffffff` in Light; `#fafafa` / `#09090b` in Dark, **`19.90:1` / `19.06:1` AAA**).
   - Destructive buttons use `--tone-danger-solid` (`#dc2626`) with `--tone-ink-on-danger` (`#ffffff`, **`4.83:1` AA** in both modes), while `--tone-danger` (`#dc2626` Light / `#f87171` Dark) serves dots and icons.
   - `--tone-accent` (`#0b7fff` Light / `#4099ff` Dark) is reserved for links, focus halos (`--tone-ring`), unread dots, and chart highlights (`--tone-chart-4`).
3. **Built-In Visual Assets & Cross-Platform Reach**:
   - `ToneAvatar` renders zero-dependency deterministic soft-tint architectural SVG avatars and ambient discs (`showInitials={false}`) with adaptive Light/Dark surface palettes and CJK last-2-char initials.
   - `ToneEmptyState` ships 4 built-in semantic-token SVG illustrations (`empty`, `search`, `inbox`, `error`).
   - Mobile viewports (`< 768px`) automatically downgrade floating selectors to drag-to-dismiss bottom sheets and data tables to bordered card lists, paired with floating capsule mobile tab bars and native token exports.

---

## 2. Color, Surface, Chart & Multi-Platform Token Architecture (`tokens.css`)

All CSS custom properties in `tokens.css` pass strict WCAG 2.1 AA/AAA verification across Light (`:root`, canvas luminance `1.000`) and Dark (`.dark, [data-theme="dark"], [data-tn-mode="dark"]`, canvas luminance `0.003`, separation **`0.997`**). In the Tailwind CSS v4 bridge (`tone-tailwind.css`), standard shadcn hover-wash tokens map to neutral `--tone-bg-hover` / `--tone-ink` while functional blue stays explicitly available via `--tone-accent`.

### 2.1 Light / Dark Semantic Token Table

| Role | CSS Token (`tokens.css`) | Light (`:root`) | Dark (`.dark`, `[data-theme="dark"]`, `[data-tn-mode="dark"]`) | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Neutral Ladder 0–150** | `--tone-neutral-0` / `--tone-neutral-50` / `--tone-neutral-100` / `--tone-neutral-150` | `#ffffff` / `#f8f8f8` / `#f2f2f2` / `#ececec` | `#ffffff` / `#f8f8f8` / `#f2f2f2` / `#ececec` | Neutral reference scale |
| **Neutral Ladder 200–400** | `--tone-neutral-200` / `--tone-neutral-300` / `--tone-neutral-400` | `#e5e5e5` / `#d4d4d4` / `#a3a3a3` | `#e5e5e5` / `#d4d4d4` / `#a3a3a3` | Border and mid-gray rungs |
| **Neutral Ladder 500–700** | `--tone-neutral-500` / `--tone-neutral-600` / `--tone-neutral-700` | `#737373` / `#595959` / `#3f3f3f` | `#737373` / `#595959` / `#3f3f3f` | Ink reference rungs |
| **Neutral Ladder 800–950** | `--tone-neutral-800` / `--tone-neutral-850` / `--tone-neutral-900` / `--tone-neutral-950` | `#262626` / `#1e1e1e` / `#161616` / `#0a0a0a` | `#262626` / `#1e1e1e` / `#161616` / `#0a0a0a` | Dark reference rungs |
| **Canvas, Surface & Card** | `--tone-bg` / `--tone-bg-surface` / `--tone-bg-card` | `#ffffff` / `#ffffff` / `#ffffff` | `#09090b` / `#111113` / `#111113` | Base page and card planes |
| **Sidebar, Recessed & Subtle** | `--tone-bg-sidebar` / `--tone-bg-recessed` / `--tone-bg-subtle` | `#ffffff` / `#fafafa` / `#fafafa` | `#09090b` / `#0c0c0e` / `#141416` | Sidebars, headers, code wells |
| **Muted, Elevated, Popover & Input** | `--tone-bg-muted` / `--tone-bg-elevated` / `--tone-bg-popover` / `--tone-bg-input` | `#f4f4f5` / `#ffffff` / `#ffffff` / `#ffffff` | `#27272a` / `#18181b` / `#18181b` / `#09090b` | Skeletons, popovers, inputs |
| **Interactive Washes & Bubble** | `--tone-bg-hover` / `--tone-bg-selected` / `--tone-bg-active` / `--tone-bg-bubble` | `rgba(9,9,11,.04)` / `#f4f4f5` / `rgba(9,9,11,.07)` / `#f4f4f5` | `rgba(255,255,255,.055/.09/.12)` / `#18181b` | Row hover, selection, chat bubbles |
| **Scrim** | `--tone-scrim` | `rgba(9, 9, 11, 0.28)` | `rgba(0, 0, 0, 0.58)` | Modal and sheet backdrop (opaque scrim, zero backdrop blur) |
| **Content Inks** | `--tone-ink` / `--tone-ink-secondary` / `--tone-ink-muted` / `--tone-ink-faint` | `#09090b` / `#3f3f46` / `#52525b` / `#63636b` | `#fafafa` / `#d4d4d8` / `#a1a1aa` / `#8e8e96` | Full WCAG AA/AAA across every surface |
| **Monochrome Primary CTA** | `--tone-primary` / `--tone-primary-hover` / `--tone-primary-active` / `--tone-ink-on-primary` | `#09090b` / `#27272a` / `#000000` / `#ffffff` | `#fafafa` / `#e4e4e7` / `#ffffff` / `#09090b` | `19.90:1` Light / `19.06:1` Dark AAA |
| **Secondary Action** | `--tone-secondary` / `--tone-secondary-hover` / `--tone-ink-on-secondary` | `#f4f4f5` / `#e4e4e7` / `#09090b` | `#27272a` / `#3f3f46` / `#fafafa` | `>= 13.5:1` AAA |
| **Functional Accent** | `--tone-accent` / `--tone-accent-hover` / `--tone-accent-ink` / `--tone-accent-soft` / `--tone-accent-border` | `#0b7fff` / `#0066dd` / `#0066dd` / `#eff6ff` / `#bfdbfe` | `#4099ff` / `#60aaff` / `#7dc0ff` / `rgba(64,153,255,.14)` / `rgba(64,153,255,.3)` | Links, focus halos, unread dots, chart highlight (`--tone-chart-4`) |
| **Borders & Focus** | `--tone-border` / `--tone-border-subtle` / `--tone-border-strong` / `--tone-border-hover` / `--tone-ring` / `--tone-ring-neutral` / `--tone-specular-top` | `#e4e4e7` / `#f4f4f5` / `#d4d4d8` / `#a1a1aa` / `rgba(11,127,255,.28)` / `rgba(9,9,11,.14)` / `inset 0 1px 0 0 rgba(255,255,255,.85)` | `rgba(255,255,255,.10/.065/.18/.24)` / `rgba(64,153,255,.35)` / `rgba(255,255,255,.16)` / `inset 0 1px 0 0 rgba(255,255,255,.06)` | 1px borders, focus ring, dark top highlight |
| **Success Status** | `--tone-success` / `--tone-success-ink` / `--tone-success-soft` / `--tone-success-border` | `#16a34a` / `#15803d` / `#f2fbf5` / `#dcfce7` | `#34d399` / `#6ee7b7` / `rgba(52,211,153,.12)` / `rgba(52,211,153,.22)` | Status dots, positive deltas, diff additions |
| **Warning Status** | `--tone-warning` / `--tone-warning-ink` / `--tone-warning-soft` / `--tone-warning-border` | `#d97706` / `#a16207` / `#fefaf0` / `#fef3c7` | `#fbbf24` / `#fcd34d` / `rgba(251,191,36,.12)` / `rgba(251,191,36,.22)` | Pending states and notices |
| **Danger & Solid Destructive** | `--tone-danger` / `--tone-danger-solid` / `--tone-danger-ink` / `--tone-danger-soft` / `--tone-danger-border` / `--tone-ink-on-danger` | `#dc2626` / `#dc2626` / `#b91c1c` / `#fef5f5` / `#fee2e2` / `#ffffff` | `#f87171` / `#dc2626` / `#fca5a5` / `rgba(248,113,113,.12)` / `rgba(248,113,113,.22)` / `#ffffff` | Solid CTA uses `--tone-danger-solid` + `#ffffff` (`4.83:1` AA) |
| **Info Status** | `--tone-info` / `--tone-info-ink` / `--tone-info-soft` / `--tone-info-border` | `#2563eb` / `#1d4ed8` / `#f0f6ff` / `#dbeafe` | `#60a5fa` / `#93c5fd` / `rgba(96,165,250,.12)` / `rgba(96,165,250,.22)` | Info cues and metadata |
| **AI Status** | `--tone-ai` / `--tone-ai-ink` / `--tone-ai-soft` / `--tone-ai-border` | `#7c3aed` / `#6d28d9` / `#f7f4ff` / `#ede9fe` | `#a78bfa` / `#c4b5fd` / `rgba(167,139,250,.12)` / `rgba(196,181,253,.22)` | Agent reasoning and skill dots |
| **Chart Scale** | `--tone-chart-1` / `--tone-chart-2` / `--tone-chart-3` / `--tone-chart-4` / `--tone-chart-5` | `#09090b` / `#52525b` / `#a1a1aa` / `#0b7fff` / `#15803d` | `#fafafa` / `#a1a1aa` / `#52525b` / `#4099ff` / `#4ade80` | Neutral series plus accent `--tone-chart-4` and goal green |
| **Desktop & Mobile Shells** | `--tone-titlebar-h` / `--tone-traffic-lights-w` / `--tone-mobile-header-h` / `--tone-mobile-tabbar-h` / `--tone-sheet-handle-w` / `--tone-sheet-handle-h` | `38px` / `78px` / `52px` / `56px` / `36px` / `4px` | Same | Desktop titlebar, mobile bars, bottom sheet handle |
| **Safe-Area Insets** | `--tone-safe-top` / `--tone-safe-bottom` / `--tone-safe-left` / `--tone-safe-right` | `env(safe-area-inset-*, 0px)` | Same | iOS / Android notch and home indicator clearance |
| **Liquid Glass Optical** | `--tone-glass-bg` / `--tone-glass-bg-clear` / `--tone-glass-bg-elevated` / `--tone-glass-bar-bg` / `--tone-glass-fill` / `--tone-glass-border` / `--tone-glass-specular` | `rgba(255,255,255,.66/.34/.84/.72)` / `rgba(9,9,11,.08)` / `rgba(255,255,255,.96)` | `rgba(24,24,27,.56)` · `rgba(255,255,255,.07)` · `rgba(24,24,27,.76)` · `rgba(17,17,19,.72)` / `rgba(255,255,255,.14/.52)` | Floating chrome only (crystal glass + Snell bezel refraction + restrained RGB dispersion `±0–3.2px`, `blur 18/10px`, `saturate 185%`, `data-tone-glass-clarity`, adaptive `tone`) |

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

### 2.3 Ergonomic Scoped Attributes

Tone UI ships **one unified visual standard** out of the box—do not build multi-skin option cockpits. Only three restrained ergonomic attributes are provided when a workspace genuinely needs them:

| Attribute | Values | Effect |
| :--- | :--- | :--- |
| `data-tone-font-size` | `13`, `14` (default), `15`, `16` | Re-evaluates `--tone-text-2xs` through `--tone-text-3xl` locally without mutating root `rem` |
| `data-tone-density` | `compact` (also `[data-density="compact"]`) | Tightens `--tone-row-py`, `--tone-card-p`, `--tone-control-h` for dense tables |
| `data-tone-surface` | `solid` (opt-out) | Switches floating chrome to opaque `--tone-bg-popover` on both self (`[data-tone-surface="solid"].tone-glass`) and descendants; nested glass inside `[data-tone-glass-surface="true"]` or `ToneGlassSurfaceContext` degrades automatically |

---

## 3. Typography, Relative Font Scale & CJK Rules

- **UI Sans (`--tone-font-sans`)**: `"Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "HarmonyOS Sans SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei UI", sans-serif`. Used for all headings, KPI figures, tables, forms, and prose.
- **Monospace (`--tone-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "PingFang SC", "Microsoft YaHei UI", "Noto Sans SC", monospace`. Includes CJK sans fallbacks so Chinese strings in code never fall back to Songti.
- **Sans-Serif Tabular KPIs**: Always render KPI numbers in `--tone-font-sans` + `.tone-tabular`, never `font-mono`.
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
| `--tone-text-3xl` | `calc(var(--tone-ui-font-size) + 16px)` | `30px` | Display headlines |

- **CJK Engineering**: Apply `.tone-wrap-phrase` on multi-line Chinese prose, avoid italics on Chinese glyphs, and guard every Enter-to-submit handler with `if (e.nativeEvent.isComposing || e.keyCode === 229) return;`.

---

## 4. Cross-Platform Responsive Fallbacks & Touch Utilities

### 4.1 Mobile Adaptive Fallback Matrix (`< 768px`)

| Component | Desktop (`>= 768px`) | Mobile (`< 768px`) | Control Prop |
| :--- | :--- | :--- | :--- |
| **`ToneSheet`** | Side slide-over (`right` / `left`) | Bottom sheet (`side="bottom"`) with drag handle (`--tone-sheet-handle-w` × `--tone-sheet-handle-h`), `drag="y"` dismiss (`> 90px` or `> 400px/s`), and `--tone-safe-bottom` padding | `side="bottom"` |
| **`ToneSelect`** | Portal floating popover | Bottom `ToneSheet` picker with `>= 44px` touch rows | `mobileSheet` (default `true`) |
| **`ToneDateRangePicker`** | Portal dual-calendar popover | Bottom `ToneSheet` date range selector | Automatic via `useToneIsMobile()` |
| **`ToneDataTable`** | Tabular grid with sortable headers, optional server-side `manual` pagination/sorting/search/selection, `loading` skeletons, and `enableColumnVisibility` | Stacked bordered cards (first column as card title, remaining fields as label/value rows) | `mobileView="cards" \| "scroll"` (default `"cards"`) |
| **App Navigation** | Collapsible `ToneSidebarNav` | Sticky `ToneMobileHeader` (`52px`) + bottom `ToneBottomTabBar` (`56px` + `--tone-safe-bottom`) | Breakpoint switch |
| **Destructive Confirm** | Centered `ToneConfirmDialog` | Bottom `ToneActionSheet` | Breakpoint switch |

### 4.2 Touch & Safe-Area Utilities (`tokens.css`)

- `.tone-touch-target`: Expands small icon hit areas to `max(100%, 44px)` via a centered `::after` pseudo-element without changing visual layout.
- `.tone-pt-safe` / `.tone-pb-safe`: Applies `var(--tone-safe-top)` / `var(--tone-safe-bottom)` padding for notched devices.
- `.tone-overscroll-contain`: Prevents scroll chaining inside drawers, sheets, and mobile containers.
- `.tone-tap-highlight-none`: Removes grey mobile tap flashes (`-webkit-tap-highlight-color: transparent`).
- `.tone-no-scrollbar` + `.tone-scroll-fade-r`: Hides native scrollbars and feathers clipped horizontal tab rails.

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
- `TonePortalProvider` + `TonePortal` isolates overlays from ancestor `overflow-hidden` and `transform` layers; `useModalStack` + `useDialogA11y` handles Focus Trap, focus restore, scroll lock, and top-of-stack `Escape` arbitration; `ToneDialog` / `ToneSheet` wire `aria-labelledby`, `aria-describedby`, `role="dialog" | "alertdialog"`, and `ToneConfirmDialog` locks dismissal while `loading`; `useFloatingPosition` handles viewport flip/shift.
- `ToneLocaleProvider` + `useToneLocale()` (default `"zh"`, supports `"zh" | "en"`) provides default bilingual localization across dialogs, sheets, inputs, selects, stateful buttons, and docks (still overridable per component via `locale`).
- Form inputs (`ToneInput`, `ToneTextarea`, `ToneTagInput`, `TonePromptComposer`, `ToneCommandDialog`, `ToneFloatingDock`) enforce a `16px` mobile font-size floor (preventing iOS Safari focus auto-zoom) and sync error borders via `ToneField` `aria-invalid`; `ToneSelect`, `ToneCombobox`, `ToneDatePicker`, and `ToneDateRangePicker` downgrade to bottom `ToneSheet` pickers below `768px`, while `ToneSelect`, `ToneCheckbox`, `ToneSwitch`, `ToneCombobox`, `ToneSlider`, and `ToneDatePicker` support `React.forwardRef` and native HTML `<form>` submission via `name`.
- Hover-only visual rules stay inside `@media (hover: hover) and (pointer: fine)`. `prefers-reduced-motion: reduce` disables transforms, blur, and sweeps while keeping `120ms` opacity feedback; `prefers-reduced-transparency: reduce` and `@supports` fallbacks guarantee solid readable chrome on every browser.

---

## 6. Component & Icon Inventory (75+ UI · 24 Icons)

Runtime primitives (`primitives.tsx`), cross-platform extensions (`extensions.tsx`), and the single-standard minimalist gallery (`showcase.tsx`) stay cleanly separated:

| Module & Group | Exports |
| :--- | :--- |
| **Infrastructure, Glass & Motion (`primitives.tsx`)** | `toneCn`, `ToneLocaleProvider`, `useToneLocale`, `ToneGlassSurfaceContext`, `useIsomorphicLayoutEffect`, `useToneMediaQuery`, `useToneIsMobile`, `useToneGlassGlint`, `useToneLiquidRefraction`, `ToneGlass`, `ToneGlassPill`, `ToneScrollHeader`, `TonePortalProvider`, `TonePortal`, `useModalStack`, `useDialogA11y`, `useFloatingPosition`, `ToneMark`, `ToneSealDot`, `ToneMotionRoot`, `TonePresence`, `ToneSceneReveal`, `ToneRevealItem`, `ToneTransitionPanel`, `ToneAnimatedBar`, `ToneAnimatedList`, `ToneAnimatedItem`, `ToneHoverHighlight`, `ToneTextMorph`, `ToneStatefulButton`, `ToneMorphCard`, `ToneFloatingBar`, `useReducedMotion`, `usePresence`, `useSlidingIndicator` |
| **24 Animated SVG Icons (`primitives.tsx`)** | `ToneAnimatedIcon`, `TONE_ANIMATED_ICONS`, `ToneIconBell`, `ToneIconTrash`, `ToneIconSend`, `ToneIconSearch`, `ToneIconSettings`, `ToneIconRefresh`, `ToneIconCopy`, `ToneIconCheck`, `ToneIconSparkles`, `ToneIconSunMoon`, `ToneIconLock`, `ToneIconMenu`, `ToneIconHeart`, `ToneIconBookmark`, `ToneIconFolder`, `ToneIconTerminal`, `ToneIconDownload`, `ToneIconUpload`, `ToneIconEye`, `ToneIconZap`, `ToneIconShield`, `ToneIconPlus`, `ToneIconArrowRight`, `ToneIconLayers` |
| **Forms & Inputs (`primitives.tsx`)** | `ToneButton` (`variant="glass"` included), `ToneCopyButton`, `ToneSegmentedControl` (`surface="glass"` included), `ToneInput`, `ToneTextarea`, `ToneSelect`, `ToneCombobox`, `ToneCheckbox`, `ToneRadioGroup`, `ToneSwitch`, `ToneSlider`, `ToneOtpInput`, `ToneTagInput`, `ToneDatePicker` |
| **Navigation & Overlays (`primitives.tsx`)** | `ToneTabs`, `ToneBreadcrumb`, `TonePagination`, `ToneCollapsible`, `ToneAccordion`, `ToneSidebarNav`, `ToneDensityToggle`, `ToneFontSizeControl`, `ToneStepper`, `ToneDialog`, `ToneConfirmDialog`, `ToneSheet`, `ToneDrawer`, `ToneCommandDialog`, `ToneDropdownMenu`, `TonePopover`, `ToneHoverCard`, `ToneContextMenu`, `ToneTooltipProvider`, `ToneTooltip`, `ToneAlert`, `ToneToaster`, `useToneToast`, `toneToast` |
| **Data, Assets & Core AI (`primitives.tsx`)** | `ToneCard`, `ToneCardHeader`, `ToneCardTitle`, `ToneCardContent`, `ToneCardFooter`, `ToneKpiCard`, `ToneBadge`, `ToneAvatar` (Architectural SVG), `ToneAvatarGroup`, `ToneProgress`, `ToneSkeleton`, `ToneRollingNumber`, `ToneDataTable`, `ToneTimeline`, `ToneFileDropzone`, `ToneTreeView`, `ToneCodeBlock`, `ToneEmptyIllustration`, `ToneEmptyState`, `ToneKbd`, `ToneSeparator`, `ToneThinkingShimmer`, `TonePromptComposer`, `ToneChatMessage`, `ToneToolTrace`, `ToneApprovalCard` |
| **Mobile, Desktop & Glass Shells (`extensions.tsx`)** | `ToneMobileHeader`, `ToneBottomTabBar` (`bar` & `floating` capsule), `ToneFloatingDock` (keyboard arrow nav + `locale`), `ToneActionSheet`, `ToneSwipeRow` (sibling auto-close + keyboard nav), `TonePullRefresh` (pointer capture + selectable resting text), `ToneDesktopTitlebar` (Electron/Tauri drag regions, `nativeTrafficLights`, Windows action buttons) |
| **Patterns (`extensions.tsx`)** | `ToneField`, `ToneFieldGroup`, `ToneSplitPane`, `ToneStatusView`, `ToneDateRangePicker`, `ToneFilterBar`, `ToneShortcutProvider`, `useToneShortcut`, `ToneShortcutSheet` |
| **SVG Charts (`extensions.tsx`)** | `ToneLineAreaChart` (smart decimal/negative Y-ticks, clamped tooltips, keyboard nav + `aria-live`), `ToneSparkline`, `ToneDonutChart`, `ToneHeatmapGrid` |
| **AI Agent Suite (`extensions.tsx`)** | `ToneReasoningPanel`, `ToneCitationChip`, `ToneSourcesBar`, `ToneDiffViewer`, `ToneAgentTree`, `ToneTokenMeter`, `ToneAgentPlanCard` |

---

## 7. Cross-Platform Delivery & Modular Registry

1. **Web — shadcn v3 Custom Registry (Complete or Lightweight On-Demand)**:
   - Complete suite: `npx shadcn@latest add https://tonenote.cherrybook.cc/r/tone/all.json`
   - Base tokens + Tailwind v4 bridge: `npx shadcn@latest add https://tonenote.cherrybook.cc/r/tone/base.json`
   - Lightweight modular packages (standalone, 5–52 KiB):
     - `glass.json` (`ToneGlass`, `ToneGlassPill`, `ToneScrollHeader`, `useToneGlassGlint`)
     - `avatar.json` (`ToneAvatar` Architectural SVG, `ToneAvatarGroup`)
     - `empty-state.json` (`ToneEmptyIllustration`, `ToneEmptyState`)
     - `icons.json` (24 animated SVG icons)
     - `charts.json` (`ToneLineAreaChart`, `ToneSparkline`, `ToneDonutChart`, `ToneHeatmapGrid`)
     - `mobile.json` (`ToneMobileHeader`, `ToneBottomTabBar`, `ToneFloatingDock`, `ToneActionSheet`, `ToneSwipeRow`, `TonePullRefresh`, `ToneDesktopTitlebar`)
     - `ai.json` (`ToneReasoningPanel`, `ToneCitationChip`, `ToneSourcesBar`, `ToneDiffViewer`, `ToneAgentTree`, `ToneTokenMeter`, `ToneAgentPlanCard`)
2. **Native Platforms (Generated Directly from `tokens.css`)**:
   - **iOS / macOS SwiftUI**: `/r/tone/native/ToneTokens.swift` — dynamic Light/Dark `Color` palette (including `bgHover`, `borderHover`, `*Soft` semantic tints), Dynamic Type font helpers, `ToneTokens.Glass`, and `ToneGlassSurfaceModifier` / `View.toneGlassSurface()` (differentiated `.regular` / `.clear` / `.elevated` iOS 26 `.glassEffect()` + legacy material fallback + `@Environment(\.accessibilityReduceTransparency)` opaque fallback).
   - **Android Jetpack Compose**: `/r/tone/native/ToneTheme.kt` — `lightColorScheme`, `darkColorScheme`, `ToneExtendedColors` + `LocalToneColors` (`CompositionLocalProvider`) + `ToneTheme.colors` accessor, `ToneTypography`, `ToneTokens.Glass`, `toneGlassBorderBrush()`, and `Modifier.toneGlassSurface()`.
   - **WeChat Mini Program**: `/r/tone/native/tone.wxss` — `page` custom properties, `@media (prefers-color-scheme: dark)` & `.tone-dark` base polarity, `@supports (backdrop-filter: blur(1px))` glass fills with brightness/contrast filters, `.tone-glass::before` Fresnel bevel rim, `.tone-scroll-header`, and `.tone-touch-target`.
3. **AI Discovery & Remote MCP**: Query `/r/tone/llms.txt`, `/r/tone/manifest.json` (with per-component modular `installCommand` mapping), or Remote MCP tools `search_components`, `get_component_spec`, and `get_design_tokens({ slug: "tone", format: "css" | "tailwind-v4" | "shadcn" | "dtcg" | "figma" | "swiftui" | "compose" | "miniprogram" })`.

---

## 8. Anti-Slop & Liquid Glass Redlines

### A. Visual, Copy, Liquid Glass & Mobile Redlines

1. **NEVER** write design jargon, parenthetical explanations, instructional filler, or redundant micro-subtitles beneath titles, KPIs, or switches. Micro-text is permitted only for live data, counts, statuses, timestamps, or validation errors.
2. **NEVER** paint `--tone-primary` with brand colors or gradients; keep primary controls solid monochrome (`#09090b` Light / `#fafafa` Dark) and confine `--tone-accent` to links, focus halos, unread dots, and `--tone-chart-4`.
3. **NEVER** apply Liquid Glass (`ToneGlass`, `.tone-glass*`, `backdrop-filter`) to content cards (`ToneCard`), data tables, inputs, or code blocks; confine it strictly to floating chrome, never stack glass on glass, never add neon/rainbow glass glow, keep text-bearing glass on `regular`/`elevated`, and always honor `prefers-reduced-transparency: reduce`.
4. **NEVER** use dark `--tone-danger` (`#f87171`) as a white-text button background; solid destructive actions must use `--tone-danger-solid` (`#dc2626`) + `--tone-ink-on-danger` (`#ffffff`, `4.83:1` AA).
5. **NEVER** render KPI figures in `--tone-font-mono`, introduce serif or Songti fonts, omit `isComposing` checks on Enter-to-submit inputs, stack candy badges, leave bottom white bands in Dark mode, or force horizontal table scrolling on 390px screens when `ToneDataTable` card fallback applies.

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
| **10. Accessibility** | Missing `prefers-reduced-motion` or modal focus escape | Collapse transforms/blur to `120ms` opacity and enforce `useDialogA11y` Focus Trap |
