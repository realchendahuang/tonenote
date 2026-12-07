# DESIGN.md — Tone UI v12.0 Physical WebGL2 Liquid Glass & Architectural Studio Specification

> **Tone UI (`TN-BRAND-111`, v12.0)** is an MIT-licensed design system for `React 19 + Tailwind CSS v4 + @base-ui/react + lucide-react + motion/react` (zero Radix UI). It pairs a **Razor-Clean Monochrome Architectural Neutral Studio** (`#fbfbfc` / `#ececee` / `#ffffff` Light and `#08090a` / `#121315` / `#0d0e10` Dark, 1px hairline rails, and radial-faded 40px `.tone-optical-grid` refraction backdrops) with a **Real Singleton Idle-`0-rAF` WebGL2 Liquid Glass Physics Engine** inspired by Apple iOS 26 / macOS Tahoe Liquid Glass and `bilalgursen/liquid-glass` (MIT). Tone UI enforces one unmistakable design rule: **"Glass on controls, overlays & focal media cards; plain razor-clean neutral panels for layouts."** Zero pastel gradient fog, zero fake CSS rainbow prism borders, and zero milky blur-card spam. Tone UI ships a **production Web component suite** across **5 layers (L0–L4)**—**81 standalone atomic `ui/*.json` primitives**, **15 modular shadcn v3 Registry slices**, and **10 data-driven production business Blocks**—alongside **native Liquid Glass & token bridges** for SwiftUI (iOS 26 `.glassEffect()`), Jetpack Compose, and WeChat Mini Program.

---

## 1. Visual System Architecture & Three Core Pillars

1. **Physical WebGL2 Liquid Glass + Razor-Clean Architectural Neutral Studio**:
   - **Monochrome Architectural Ground (Zero Pastel Fog)**:
     * Light: `--tone-bg` (`#fbfbfc`), `--tone-bg-stage` (`#ececee`), `--tone-bg-surface` / `--tone-bg-card` (`#ffffff`), `--tone-bg-subtle` (`#f3f3f5`), `--tone-rail` (`rgba(10, 20, 40, 0.075)`), `--tone-rivet` (`rgba(10, 20, 40, 0.18)`), and `--tone-optical-grid-line` (`rgba(0, 0, 0, 0.1)`).
     * Dark: `--tone-bg` (`#08090a`), `--tone-bg-stage` (`#121315`), `--tone-bg-surface` / `--tone-bg-card` (`#0d0e10`), `--tone-bg-subtle` (`#131416`), `--tone-rail` (`rgba(220, 230, 255, 0.08)`), `--tone-rivet` (`rgba(220, 230, 255, 0.22)`), and `--tone-optical-grid-line` (`rgba(255, 255, 255, 0.1)`).
     * **Optical Stage Utilities**: `.tone-liquid-canvas` renders a pure flat studio ground (`var(--tone-bg)`), `.tone-stage` provides a quiet showcase panel (`var(--tone-bg-stage)`), `.tone-optical-grid` paints a radial-faded 40px hairline DOM grid that captures cleanly into `liquid-snapshot.ts` so transparent WebGL2 lenses visibly bend straight lines, and `.tone-arch-rail` / `.tone-arch-rivet` provide 1px studio rails with 7px corner intersection markers.
   - **Strict Material Discipline (Glass vs Plain Neutral)**:
     * **Plain Architectural Neutral Panels**: Default `ToneCard`, sidebars, data tables, virtual grids, standard form wells, code blocks (`.tone-code-surface`), dropzones, and prose panels stay crisp, opaque, zero-blur architectural neutral surfaces framed by 1px translucent borders (`--tone-border`, `--tone-rail`).
     * **Physical WebGL2 Liquid Glass (`glass.json`)**: Reserved for interactive controls (`ToneSwitch` drag/flick switch, `ToneSlider` 12px track water-droplet slider, domed WebGL2 `ToneCheckbox`, `ToneSegmentedControl`, `ToneTabs` pill indicator, `ToneSlideToConfirm` incl. `384×96px` monochrome `fill={false}` hero, `ToneButton`, single-body `ToneButtonGroup`, `ToneInput surface="glass"`, clear-trigger `ToneSelect`), floating sculptural overlays (`ToneDialog` / `ToneConfirmDialog` / `ToneCommandDialog` with `rounded-[38px]`/`30px` + `ToneDialogAction`, `ToneLiquidPopup`-driven `TonePopover` / `ToneDropdownMenu` / `ToneContextMenu` / `ToneSelect`, `ToneToaster` arrival ripple, `ToneSheet`, `ToneDynamicPill`, `ToneFloatingDock`, `ToneScrollHeader`), and explicit focal media/showcase glass cards (`<ToneCard variant="glass">`).
   - **Singleton Idle-`0-rAF` WebGL2 Engine, Full-Screen Optical Waves & 5 Calibrated Presets (`ToneLiquidLayer`, `ToneLiquidPopup`)**:
     * Real physical optics: 40% pointer-tracking `cursorLight`, environmental edge `MIRROR` reflection, internal press `GLOW` (plus `data-tone-glass-item` / `data-tone-glass-pick` parent glass illumination), elastic `PULL` with `releaseBounce: 0.40`, `COHESION`, underdamped liquid drop springs (`hoverX ω17/ζ0.42`, `hoverY ω12/ζ0.34`, `press ω16/ζ0.60`), clean optical `dispersion = 0.12` (zero fake CSS rainbow borders), and strict **Idle 0-rAF** when settled.
     * **Full-Screen Optical Wave & Gather Engine (`liquid-sweep.ts`, re-exported via `glass.json`)**: `toneSweepPage(change, { look: "band" | "wave" })` sweeps a WebGL2 refractive crest across Light↔Dark theme toggles (`band`, with warm amber-crimson-indigo / cool ice-cyan-cobalt cosine palettes and synchronous `flushToneCssTransitions()`) and Hero navigation (`wave`), while `toneGatherPage` / `tonePullPage` deliver drag-coupled page leaning and subtle Toast arrival ripples — all interruptible on input and synchronously bypassed under `prefers-reduced-motion: reduce`.
     * **`preset="clear"`**: `blur=0`, `tint=0` (Light) / `0.08` (Dark), `dispersion=0.12`, `refraction=1.05`, `bendMode="edge"`, `mirror=1`, `swell=true`, `pull=true`, `cursorLight=true` — crystal-clear optical bevel visibly bending `.tone-optical-grid` and text.
     * **`preset="tinted"`**: `blur=0`, `edgeClear=0.02` silicon-gloss translucent tint with full WebGL2 edge bending, swell, pull, and cursor-tracking rim light.
     * **`preset="card"`**: `bendMode="radial"`, `blur=3`, `tint=0.85` Light / `0.62` Dark, `outlineWidth=0.1`, `borderWidth=0.95`, `saturation=1.5`, zero harsh dark outline in Light mode, soft CSS ambient shadow (`--tone-glass-card-shadow`).
     * **`preset="dialog"`**: `rounded-[38px]`, `bendMode="radial"`, `blur=10.25`, `frostMix=0.89` (11% sharp refracted backdrop bleeds through), `0.3px` optical hairline, `--tone-glass-dialog-shadow`, `.tone-dialog-motion` (`--tone-ease-dialog-spring` `0.92 → 1` `560ms` `linear()` spring), borderless interior spacing, `Cmd+.` dismiss, and `ToneDialogAction` pills (`data-tone-glass-pick=""`). All modal backdrops & popups carry `data-tone-glass-skip=""` to prevent self-snapshotting dark scrims.
     * **`preset="pill"` & `ToneLiquidPopup`**: Floating docks, scroll bars, dynamic pills (`blur=6`, `frostMix=0.85`), and `stretch`/`morph` liquid blob menus (`uBlob`/`uBlobNeck`) paired with 4-slice `-z-10` progressive edge blur (`.tone-edge-blur-top` / `.tone-edge-blur-bottom`).
     * **White Pill → Magnifying Droplet Controls**: `ToneSlider` (`12px` track, `49.5×25.5px` → `91.9×45px` `1.86×` droplet, `PRESS_LEAD=22`, `showDragTooltip=false`, zero pointer focus ring), `ToneSwitch` (`64×28px`, drag + flick `0.11 px/ms`, `1.55×` droplet), `ToneCheckbox` (domed `26.4px` 0-frost WebGL2 cap + spring checkmark via `useToneLiquidCap`), `ToneSegmentedControl`, `ToneTabs`, and `ToneSlideToConfirm` (`size="hero"` `384×96px` monochrome `fill={false}` track) rest on Apple-calibrated soft neutral tracks (`--tone-switch-track`: `#c6c5c9` Light / `#34353b` Dark) with sky-blue active fill (`--tone-control-accent`: `#3291ff`). Resting thumbs attenuate internal shadow/rim by `clear = 1 - frost` for 100% pure luminous white rest pills.
   - **Seamless Handover & Accessibility Fallbacks**: `[data-tone-glass-host][data-tone-glass-ready="true"]` strips CSS fallback backgrounds/borders once WebGL2 paints its first frame while preserving CSS ambient shadow when requested. All glass surfaces automatically degrade under `@supports` without `backdrop-filter`, `prefers-reduced-transparency: reduce`, `prefers-contrast: more`, `forced-colors: active`, `@media print`, and explicit `data-tone-surface="solid"`.
2. **High-Contrast Controls & Calibrated Functional Accent**:
   - Primary buttons use pure obsidian (`--tone-primary` `#09090b` / `#ffffff`) in Light and pure frost-white (`#fafafa` / `#09090b`) in Dark (`>= 19:1` AAA) with subtle tactile bevel (`--tone-bevel-primary`).
   - Destructive fills anchor on `--tone-danger-solid` (`#dc2626`) with `--tone-ink-on-danger` (`#ffffff`, **`4.83:1` AA** in both modes), while `--tone-danger` (`#dc2626` Light / `#f87171` Dark) serves dots and icons.
   - `--tone-accent` (`#0b7fff` Light / `#4099ff` Dark) and `--tone-control-accent` (`#3291ff`) power links, carets (`caret-color`), active switch/slider fills, focus halos (`--tone-ring`), unread dots, and chart highlights (`--tone-chart-4`). Solid accent fills use `--tone-accent-solid` + `--tone-ink-on-accent`; accent text uses `--tone-accent-ink`.
3. **CJK-First Engineering, Unified 1.5px Optical Icons & Cross-Form-Factor Adaptation**:
   - Self-hosted `Geist Variable` + metric-calibrated `Tone CJK Sans` (`size-adjust: 96%` inside `tokens.css`) and `Geist Mono Variable` (`ss09` slashed zero, unscaled CJK fallback for `2ch` code alignment), plus `--tone-font-kbd` for keycap baseline accuracy.
   - `ToneIcon` enforces `TONE_ICON_STROKE = 1.5`, `absoluteStrokeWidth = true`, standardized optical sizes (`xs: 12` to `xl: 24`), and `TONE_NATIVE_ICON_MAP` mapping 32 semantic keys 1:1 to Apple SF Symbols and Google Material Symbols; all 24 animated icons honor `useReducedMotion()`.
   - `ToneAppShell` combines architectural neutral sidebars/inspectors with a floating Liquid Glass scroll header; below `768px`, selects/pickers/menus downgrade to bottom Liquid Glass `ToneSheet` / `ToneActionSheet` and data tables to clean mobile card lists.

---

## 2. Color, Studio Ground, Glass, Spacing, Z-Index & Chart Token Architecture (`tokens.css`)

All CSS custom properties in `tokens.css` pass strict WCAG 2.1 AA/AAA verification across Light (`:root`, `--tone-bg` `#fbfbfc`) and Dark (`.dark, [data-theme="dark"], [data-tn-mode="dark"], [data-tone-mode="dark"]`, `--tone-bg` `#08090a`). In the Tailwind CSS v4 bridge (`tone-tailwind.css`), shadcn hover-wash tokens map to neutral `--tone-bg-hover` / `--tone-ink`, while studio ground, stage, rail, control track, and optical glass variables are exposed directly via `@theme inline`.

### 2.1 Light / Dark Architectural Studio & Physical Glass Token Table

| Role | CSS Token (`tokens.css`) | Light (`:root`) | Dark (`.dark` / `[data-theme="dark"]` / `[data-tone-mode="dark"]`) | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Zinc Neutral Ladder 0–150** | `--tone-neutral-0` / `--tone-neutral-50` / `--tone-neutral-100` / `--tone-neutral-150` | `#ffffff` / `#fafafa` / `#f4f4f5` / `#ececef` | Same | Unified 14-step Zinc-aligned ladder |
| **Zinc Neutral Ladder 200–700** | `--tone-neutral-200` / `--tone-neutral-300` / `--tone-neutral-400` / `--tone-neutral-500` / `--tone-neutral-600` / `--tone-neutral-700` | `#e4e4e7` .. `#3f3f46` | Same | Hairline borders and ink rungs |
| **Zinc Neutral Ladder 800–950** | `--tone-neutral-800` / `--tone-neutral-850` / `--tone-neutral-900` / `--tone-neutral-950` | `#27272a` / `#18181b` / `#111113` / `#09090b` | Same | Deep obsidian anchor rungs |
| **Studio Ground & Stage** | `--tone-bg` / `--tone-canvas-base` / `--tone-bg-stage` / `--tone-bg-surface` / `--tone-bg-card` / `--tone-bg-subtle` | `#fbfbfc` / `#fbfbfc` / `#ececee` / `#ffffff` / `#ffffff` / `#f3f3f5` | `#08090a` / `#08090a` / `#121315` / `#0d0e10` / `#0d0e10` / `#131416` | Pure monochrome architectural canvas (zero gradient fog) |
| **Rails, Rivets & Optical Grid** | `--tone-rail` / `--tone-rivet` / `--tone-optical-grid-line` / `--tone-grid-line` | `rgba(10,20,40,.075)` / `rgba(10,20,40,.18)` / `rgba(0,0,0,.1)` / `rgba(9,9,11,.045)` | `rgba(220,230,255,.08)` / `rgba(220,230,255,.22)` / `rgba(255,255,255,.1)` / `rgba(255,255,255,.055)` | 1px studio rails, 7px corner rivets, 40px `.tone-optical-grid` |
| **Apple-Calibrated Controls** | `--tone-switch-track` / `--tone-control-accent` / `--tone-bg-recessed` / `--tone-bg-muted` / `--tone-bg-hover` / `--tone-bg-selected` | `#c6c5c9` / `#3291ff` / `#ececee` / `rgba(10,20,40,.055)` / `rgba(10,20,40,.045)` / `rgba(50,145,255,.1)` | `#34353b` / `#3291ff` / `#121315` / `rgba(255,255,255,.07)` / `rgba(255,255,255,.065)` / `rgba(50,145,255,.16)` | Soft neutral tracks + sky-blue active fill (never harsh black tracks) |
| **Elevated Surfaces & Scrim** | `--tone-bg-sidebar` / `--tone-bg-elevated` / `--tone-bg-popover` / `--tone-bg-input` / `--tone-scrim` | `#fbfbfc` / `#ffffff` / `#ffffff` / `#ffffff` / `rgba(0,0,0,.22)` | `#08090a` / `#17181c` / `#141519` / `#121315` / `rgba(0,0,0,.56)` | Crisp opaque architectural planes & accessible fallbacks |
| **Content Inks & Disabled** | `--tone-ink` / `--tone-ink-secondary` / `--tone-ink-muted` / `--tone-ink-faint` / `--tone-ink-disabled` / `--tone-opacity-disabled` | `#09090b` / `#3f3f46` / `#52525b` / `#63636b` / `#a1a1aa` / `0.45` | `#fafafa` / `#e0e0e6` / `#b0b0ba` / `#9898a4` / `#5e5e69` / `0.45` | Verified WCAG 2.1 AA/AAA legibility |
| **Primary & Secondary** | `--tone-primary` / `--tone-ink-on-primary` / `--tone-secondary` / `--tone-ink-on-secondary` | `#09090b` / `#ffffff` · `#f4f4f5` / `#09090b` | `#fafafa` / `#09090b` · `#27272a` / `#fafafa` | `>= 19:1` AAA monochrome actions |
| **Functional Accent** | `--tone-accent` / `--tone-accent-solid` / `--tone-accent-ink` / `--tone-ink-on-accent` / `--tone-accent-soft` / `--tone-accent-border` / `--tone-selection-bg` | `#0b7fff` / `#0066dd` / `#0066dd` / `#ffffff` / `#eff6ff` / `#bfdbfe` / `rgba(11,127,255,.18)` | `#4099ff` / `#4099ff` / `#7dc0ff` / `#09090b` / `rgba(64,153,255,.14)` / `rgba(64,153,255,.3)` / `rgba(64,153,255,.28)` | Links, carets, focus rings, AA solid fills, P3/OKLCH progressive upgrade |
| **Achromatic Glass Fallbacks** | `--tone-glass-bg` / `--tone-glass-bg-clear` / `--tone-glass-bg-elevated` / `--tone-glass-bar-bg` / `--tone-glass-blur` / `--tone-glass-blur-clear` | `rgba(255,255,255,.72/.32/.84)` · `rgba(251,251,252,.84)` · `14px/4px` | `rgba(24,25,28,.66/.34)` · `rgba(28,29,34,.78)` · `rgba(8,9,10,.82)` · `14px/4px` | Pure achromatic optical fallbacks before WebGL2 mounts |
| **Glass Card & Dialog Elevation** | `--tone-glass-card-shadow` / `--tone-glass-dialog-shadow` / `--tone-glass-specular` / `--tone-glass-caustic` / `--tone-glass-vessel-border` / `--tone-glass-floating-border` | Soft dual-layer ambient shadow · `rgba(255,255,255,.92)` · `transparent` card rim · `rgba(0,0,0,.08)` dialog rim | Deep obsidian elevation · `rgba(255,255,255,.42)` · `rgba(255,255,255,.22)` card rim · `rgba(255,255,255,.2)` dialog rim | Preserved over WebGL2 via `data-tone-glass-shadow="css"` |
| **Glass Tier Tokens** | `--tone-glass-substrate-bg` / `--tone-glass-vessel-bg` / `--tone-glass-lens-bg` / `--tone-glass-floating-bg` / `--tone-glass-nested-bg` / `--tone-blur-edge-sm` .. `--tone-blur-edge-lg` | `rgba(255,255,255,.86/.82/.58/.78/.76)` · edge blur `8/16/28px` | `rgba(13,14,16,.86)` / `rgba(40,40,42,.64)` / `rgba(28,29,34,.56)` / `rgba(14,15,18,.78)` / `rgba(255,255,255,.08)` | Achromatic tier fallbacks + progressive edge blur |
| **Borders & Focus** | `--tone-border` / `--tone-border-subtle` / `--tone-border-strong` / `--tone-border-hover` / `--tone-ring` / `--tone-specular-top` | `rgba(10,20,40,.085/.055/.145/.22)` · `rgba(50,145,255,.32)` | `rgba(255,255,255,.10/.065/.20/.28)` · `rgba(64,153,255,.35)` | Crisp translucent borders, focus ring, top catchlight |
| **Semantic Status Groups** | `--tone-success` / `--tone-warning` / `--tone-danger` / `--tone-danger-solid` / `--tone-ink-on-danger` / `--tone-info` / `--tone-ai` | `#16a34a` / `#d97706` / `#dc2626` / `#dc2626` / `#ffffff` / `#2563eb` / `#7c3aed` | `#34d399` / `#fbbf24` / `#f87171` / `#dc2626` / `#ffffff` / `#60a5fa` / `#a78bfa` | Verified WCAG AA fills & status dots |
| **8-Step Colorblind-Safe Charts** | `--tone-chart-1` .. `--tone-chart-8` | `#09090b` / `#52525b` / `#767680` / `#0b7fff` / `#15803d` / `#d97706` / `#7c3aed` / `#0e7490` | `#fafafa` / `#a1a1aa` / `#71717a` / `#4099ff` / `#22c55e` / `#fbbf24` / `#a78bfa` / `#22d3ee` | High-legibility charts over clean neutral surfaces |
| **Radii, Spacing, Z-Index & Icons** | `--tone-radius-xs` .. `--tone-radius-3xl` / `--tone-radius-concentric` / `--tone-space-0-5` .. `--tone-space-16` / `--tone-z-base` .. `--tone-z-tooltip` / `--tone-icon-xs` .. `--tone-icon-xl` / `--tone-icon-stroke` | `4`–`24px` + concentric · `2`–`64px` · `0`–`80` · `12`–`24px` (`1.5`) | Same | Concentric nesting, 4px grid, modal stack, 1.5px optical icons |

### 2.2 WCAG 2.1 AA/AAA Contrast Matrix

- **Light (Studio Ground `--tone-bg` `#fbfbfc` & Surface `#ffffff`)**:
  - `--tone-ink` `#09090b` on `#fbfbfc` = **`19.24:1` (AAA)**; on `#ffffff` = **`19.90:1` (AAA)**
  - `--tone-ink-secondary` `#3f3f46` on `#fbfbfc` = **`10.10:1` (AAA)**; on `#ffffff` = **`10.44:1` (AAA)**
  - `--tone-ink-muted` `#52525b` on `#fbfbfc` = **`7.47:1` (AAA)**; on `#ffffff` = **`7.73:1` (AAA)**
  - `--tone-ink-faint` `#63636b` on `#fbfbfc` = **`5.76:1` (AA+)**; on `#ffffff` = **`5.95:1` (AA+)**
  - `--tone-ink-on-primary` `#ffffff` on `--tone-primary` `#09090b` = **`19.90:1` (AAA)**
  - `--tone-ink-on-accent` `#ffffff` on `--tone-accent-solid` `#0066dd` = **`5.32:1` (AA)**
  - `--tone-ink-on-danger` `#ffffff` on `--tone-danger-solid` `#dc2626` = **`4.83:1` (AA)**
- **Dark (Studio Ground `--tone-bg` `#08090a` & Surface `#0d0e10`)**:
  - `--tone-ink` `#fafafa` on `#08090a` = **`19.09:1` (AAA)**; on `#0d0e10` = **`18.50:1` (AAA)**
  - `--tone-ink-secondary` `#e0e0e6` on `#08090a` = **`15.16:1` (AAA)**; on `#0d0e10` = **`14.69:1` (AAA)**
  - `--tone-ink-muted` `#b0b0ba` on `#08090a` = **`9.27:1` (AAA)**; on `#0d0e10` = **`8.98:1` (AAA)**
  - `--tone-ink-faint` `#9898a4` on `#08090a` = **`6.99:1` (AA+)**; on `#0d0e10` = **`6.77:1` (AA+)**
  - `--tone-ink-on-primary` `#09090b` on `--tone-primary` `#fafafa` = **`19.06:1` (AAA)**
  - `--tone-ink-on-accent` `#09090b` on `--tone-accent-solid` `#4099ff` = **`7.07:1` (AAA)**
  - `--tone-ink-on-danger` `#ffffff` on `--tone-danger-solid` `#dc2626` = **`4.83:1` (AA)**

### 2.3 Ergonomic Scoped Attributes & Accessibility Modes

Tone UI ships **one architectural studio + physical WebGL2 Liquid Glass standard**—do not build multi-skin option cockpits. Four ergonomic/accessibility attributes are provided:

| Attribute | Values | Effect |
| :--- | :--- | :--- |
| `data-tone-font-size` | `13`, `14` (default), `15`, `16` (aliases `compact`, `comfortable`, `large`) | Re-evaluates `--tone-text-2xs` through `--tone-text-3xl` locally without mutating root `rem` |
| `data-tone-density` | `compact` (also `dense`, `spacious`) | Tightens or expands `--tone-row-py`, `--tone-card-p`, `--tone-control-h` |
| `data-tone-surface` | `solid` (accessibility opt-out) | Switches all Liquid Glass overlays, controls, and glass cards to crisp opaque `--tone-bg-popover` / `--tone-bg-card` surfaces and disables WebGL2 refraction |
| `data-tone-motion` | `fluid` (default), `crisp`, `instant` | Adjusts `--tone-dur-instant` .. `--tone-dur-roll` cadence globally |

Built-in CSS media adaptations:
- `@media (prefers-reduced-motion: reduce)`: Collapses transforms and blur sweeps to calm `120ms` opacity transitions and disables haptic vibration.
- `@media (prefers-reduced-transparency: reduce)`: Replaces Liquid Glass surfaces and WebGL2 lenses with opaque `--tone-bg-popover` / `--tone-bg-card` and solid `--tone-border-strong`.
- `@media (prefers-contrast: more)`: Boosts secondary/muted ink contrast, sharpens borders across Light and Dark, forces solid focus outlines, and disables glass translucency.
- `@media (forced-colors: active)`: Maps surfaces, switches, links, and focus outlines to system `Canvas` / `CanvasText` / `Highlight` / `LinkText`.
- `@media print`: Enforces crisp `#ffffff` paper / `#000000` ink, clears glass blur, and hides floating chrome (`.tone-scroll-header`, `.tone-floating-bar`, `.tone-no-print`).

---

## 3. Typography, Micro-Typography & CJK Engineering

- **UI Sans (`--tone-font-sans`) & Display (`--tone-font-display`)**: `"Geist Variable", "Geist", "Tone CJK Sans", -apple-system, BlinkMacSystemFont, "PingFang SC", "HarmonyOS Sans SC", "MiSans", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei UI", sans-serif`. `Tone CJK Sans` is declared directly inside `tokens.css` via `@font-face` (`size-adjust: 96%` + CJK `unicode-range`) for optical x-height parity with zero heavy webfont blocking, enhanced with `text-autospace: normal` and `text-spacing-trim: trim-start`.
- **Monospace (`--tone-font-mono`)**: `"Geist Mono Variable", "Geist Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "PingFang SC", "HarmonyOS Sans SC", "Microsoft YaHei UI", "Noto Sans SC", monospace`. Preserves strict `2ch` CJK tabular alignment in code blocks and diffs; `.tone-code-surface` applies `ss09` slashed-zero (`0` vs `O`), and `.tone-code-literal` disables ligatures.
- **Keycap Stack (`--tone-font-kbd`)**: Aligns macOS modifier symbols (`⌘`, `⌥`, `⇧`, `↵`) cleanly on baseline.
- **Sans-Serif Tabular KPIs & Typographic Minus**: Always render KPI numbers in `--tone-font-sans` + `.tone-tabular` (never `font-mono`). Format numbers with `formatToneNumber(...)` to emit true typographic minus `−` (`\u2212`), localized compact units (`万`/`亿`/`万亿` or `K`/`M`/`B`/`T`), and `—` for null/NaN.
- **Long-Form Prose (`ToneProse` / `.tone-prose`)**: Driven by `--tone-prose-leading` (`1.65` Latin / `1.75` `:lang(zh)`) and constrained to `--tone-measure-prose` (`65ch` / `40ic` CJK).
- **Relative Font Ladder**: Switch `[data-tone-font-size="13|14|15|16"]` to re-evaluate `--tone-text-2xs` (`10px` floor) through `--tone-text-3xl` (`30px`) locally, plus fluid display tiers `--tone-text-display-sm`, `--tone-text-display-md`, and `--tone-text-display-lg`.
- **CJK Engineering**: Guard every Enter-to-submit handler with `if (e.nativeEvent.isComposing || e.keyCode === 229) return;`, avoid italics on Chinese glyphs, and apply `.tone-wrap-phrase` on multi-line CJK prose.

---

## 4. Cross-Platform Responsive Fallbacks, Haptics & Craft Utilities

### 4.1 Mobile Adaptive Fallback Matrix (`< 768px`)

| Component | Desktop (`>= 768px`) | Mobile (`< 768px`) | Control Prop |
| :--- | :--- | :--- | :--- |
| **`ToneAppShell`** | Architectural neutral `ToneSidebarNav` & `inspector` framed by 1px `--tone-rail` + floating Liquid Glass `ToneScrollHeader` | `ToneMobileHeader` (`52px`) + mobile left `ToneSheet` glass drawer + floating Liquid Glass `ToneBottomTabBar` | `sidebar`, `inspector`, `bottomTabs`, `container` |
| **`ToneSheet` & `ToneDrawer`** | Side slide-over Liquid Glass panel (`right` / `left`) | Bottom Liquid Glass sheet (`side="bottom"`) with drag handle, `snapPoints`, `scaleBackground`, swipe-to-dismiss, and `--tone-safe-bottom` | `side="bottom"`, `snapPoints`, `scaleBackground` |
| **`ToneSelect` / `ToneCombobox` / `ToneTreeSelect` / `ToneTimePicker`** | Portal Liquid Glass popover | Bottom Liquid Glass `ToneSheet` picker with `>= 44px` touch rows | `mobileSheet` (default `true`) |
| **`ToneDatePicker` / `ToneDateRangePicker`** | Portal Liquid Glass calendar popover | Bottom Liquid Glass `ToneSheet` calendar selector | Automatic via `useToneIsMobile()` |
| **`ToneDropdownMenu` / `ToneContextMenu` / `ToneSplitButton`** | Portal Liquid Glass menu with nested submenus | Bottom Liquid Glass `ToneActionSheet` / `ToneSheet` menu | Automatic via `useToneIsMobile()` |
| **`ToneDataTable` & `ToneVirtualDataGrid`** | Clean neutral tabular grid with sorting, filtering, pinning & sticky headers | Stacked architectural neutral cards | `mobileView="cards" \| "scroll"` (default `"cards"`) |

### 4.2 Touch, Scrollbar, Concentric Geometry & Craft Utilities

- `.tone-touch-target`: Expands small icon hit areas to `max(100%, 44px)` via a centered `::after` pseudo-element.
- `.tone-stage`, `.tone-optical-grid`, `.tone-arch-rail`, `.tone-arch-rivet`: Quiet neutral showcase stages, 40px radial-faded refraction grids, 1px hairline rails, and 7px corner rivets.
- `.tone-scrollbar`, `.tone-hairline-retina`, `.tone-pt-safe` / `.tone-pb-safe`, `.tone-overscroll-contain`, `.tone-tap-highlight-none`, `.tone-no-scrollbar`, `.tone-scroll-fade-r`.
- `.tone-concentric-host` & `.tone-radius-concentric`: Keeps nested corner radii optically concentric with parent padding (`--tone-parent-radius`, `--tone-parent-pad`).
- `.tone-progressive-blur-top` / `.tone-progressive-blur-bottom`, `.tone-edge-blur-top` / `.tone-edge-blur-bottom` (4-slice `-z-10` progressive edge feathering), `.tone-dialog-motion` (`--tone-ease-dialog-spring`), `.tone-precision-grid`, `.tone-tactile-bevel`.
- `triggerToneHaptic(kind?)` & `triggerToneSound(kind?, options?)`: SSR-safe haptic and zero-asset Web Audio micro-acoustic cues, strictly opt-in (`ToneSoundProvider` default off).
- `useToneVisualViewport()`: Tracks mobile virtual keyboard height and updates `--tone-keyboard-inset`.

---

## 5. Motion, Portal Stack & Accessibility

All transitions target GPU-composited properties (`transform`, `opacity`, `clip-path`, `stroke-dashoffset`) with zero lingering `filter: blur(0px)` containing blocks. The unified singleton WebGL2 engine enforces **Idle 0-rAF**—its animation loop halts completely once liquid drop springs, pull offsets, cursor-light trails, and press-glow bursts settle.

| Duration Token (`tokens.css`) | Default (`fluid`) | Role |
| :--- | :---: | :--- |
| `--tone-dur-instant` | `75ms` | Inline icon swaps |
| `--tone-dur-micro` | `110ms` | Hover rim brightening, `:active` `scale(0.97)` |
| `--tone-dur-control` | `160ms` | Tooltip enter, checkbox draw, dialog exit |
| `--tone-dur-surface` | `220ms` | Popover/dialog enter, sheet exit |
| `--tone-dur-sheet` | `300ms` | `ToneSheet` & `ToneDrawer` slide |
| `--tone-dur-spring` | `360ms` | CSS `linear()` spring container |
| `--tone-dur-roll` | `440ms` | `ToneRollingNumber` & `ToneToaster` stack |

- `TonePortalProvider` + `TonePortal` isolates floating glass overlays from ancestor `overflow-hidden` and `transform` layers; `useModalStack` aligns stacking with `--tone-z-modal` through `--tone-z-tooltip`.
- `useDialogA11y` handles Focus Trap, focus restore, scroll lock, and top-of-stack `Escape` arbitration.
- `ToneLocaleProvider` + `useToneLocale()` (default `"zh"`, supports `"zh" | "en"`) provides bilingual defaults across components.
- All 14 form controls integrate with `useToneFieldContext()` / `useToneFormError()` and enforce a `16px` mobile font-size floor to prevent iOS Safari focus auto-zoom.

---

## 6. 5-Layer Component Architecture & Inventory (L0–L4)

| Layer & Module | Slice / Registry Items | Key Exports |
| :--- | :--- | :--- |
| **L0 · Foundations & Utilities** | `base.json`, `utils.json`, `portal.json`, `format.json`, `motion.json`, `icons.json` | Architectural studio tokens (`#fbfbfc`/`#08090a`), `.tone-stage`, `.tone-optical-grid`, `.tone-arch-rail`, Apple-calibrated `--tone-switch-track` & `--tone-control-accent`, Tailwind v4 `@theme inline` bridge, `toneCn`/`cn`, `formatToneNumber`, `ToneSoundProvider`/`triggerToneSound`, `triggerToneHaptic`, `ToneLocaleProvider`, `TonePortalProvider`/`TonePortal`, `useModalStack`, `useDialogA11y`, `useToneIsMobile`, `useToneVisualViewport`, `ToneMotionRoot`, `TONE_SPRING_*`, `ToneIcon` (1.5px + 32 native mappings), `ToneAnimatedIcon` & 24 animated icons |
| **L1 · Atomic Primitives (81 `ui/*.json` + 2 visual slices)** | Individual `<name>.json` + `avatar.json`, `empty-state.json` | **WebGL2 Liquid Glass Controls**: `ToneSwitch` (`64×28px`, drag + flick), `ToneSlider` (`12px` track, `1.86×` droplet, `PRESS_LEAD=22`, zero pointer focus ring, `showDragTooltip=false`), `ToneCheckbox` (domed 0-frost WebGL2 crystal cap + spring checkmark), `ToneArcSlider`, `ToneSegmentedControl` & `ToneTabs` (travelling magnifying `ToneLiquidLens`), `ToneButton` (`clear`/`tinted` WebGL2 refraction + luminous charcoal `primary`), `ToneButtonGroup` (single-body WebGL2 capsule), `ToneInput` (`surface="glass"` clear 0-blur refraction), `ToneSelect` (clear WebGL2 trigger + `ToneLiquidPopup`), `ToneSplitButton`, `ToneCopyButton`, `ToneStatefulButton`, `ToneToggle`, `ToneToggleGroup`, `TonePresetTile` / `TonePresetTileGroup` <br> **Architectural Neutral Containers & Form Controls**: `ToneCard` (clean neutral default + `variant="glass"` radial WebGL2 glass card), `ToneKpiCard`, `ToneInputGroup`, `ToneTextarea`, `ToneInlineEdit`, `ToneNumberField`, `ToneOtpInput`, `ToneTagInput`, `ToneMentionInput`, `ToneColorPicker`, `ToneRating`, `ToneCombobox`, `ToneTreeSelect`, `ToneCascader`, `ToneCalendar`, `ToneDatePicker`, `ToneTimePicker`, `ToneDateTimePicker`, `ToneCheckboxGroup`, `ToneRadioGroup`, `ToneFileDropzone`, `ToneField`, `ToneForm`, `ToneFieldset`, `ToneLabel` <br> **Sculptural Overlays, Navigation & Data**: `ToneDialog` / `ToneDialogAction` / `ToneConfirmDialog` / `ToneCommandDialog` (`rounded-[38px]`/`30px` WebGL2 `preset="dialog"` + `data-tone-glass-skip=""`), `ToneSheet`, `ToneDrawer`, `ToneDropdownMenu`, `ToneContextMenu`, `ToneMenubar`, `ToneNavigationMenu`, `TonePopover`, `ToneHoverCard`, `ToneTooltip`, `ToneToolbar`, `ToneBreadcrumb`, `TonePagination`, `ToneCollapsible`, `ToneAccordion` (incl. `variant="glass"`), `ToneStepper`, `ToneTreeView`, `ToneSidebarNav`, `ToneToc`, `ToneAlert`, `ToneBanner`, `ToneCallout`, `ToneBadge` (incl. `variant="glass"`), `ToneProgress`, `ToneProgressRing`, `ToneMeter`, `ToneSpinner`, `ToneSkeleton`, `ToneToaster` (arrival ripple + blur dissolve), `ToneEmptyIllustration`/`ToneEmptyState`, `ToneStatusView`, `ToneTable`, `ToneDataTable`, `ToneDescriptions`, `ToneTimeline`, `ToneCodeBlock`, `ToneProse`, `ToneRollingNumber`, `ToneKbd`, `ToneSeparator`, `ToneScrollArea`, `ToneAspectRatio`, `ToneAvatar`/`ToneAvatarGroup`, `ToneLightbox`, `ToneImageCompare`, `ToneCarousel`, `ToneTransitionPanel`, `ToneAnimatedList` |
| **L2 · Physical WebGL2 Liquid Glass Engine, Waves, Fluid & Shells** | `glass.json` (plus `glass-liquid.json` compat re-export), `fluid.json`, `shells.json`, `mobile.json` | `ToneLiquidLayer` (`preset?: "clear" \| "tinted" \| "card" \| "dialog" \| "pill"`), `TONE_LIQUID_PRESETS`, `ToneLiquidPopup`, `ToneLiquidSurface`, `ToneLiquidLens`, `ToneLiquidCheckbox`, `useToneLiquidCap`, `ToneLiquidSegmentedControl`, `ToneLiquidActionButton`, `ToneSlideToConfirm` (incl. `384×96px` monochrome `fill={false}` `size="hero"`), `ToneLiquidSlider`, `ToneLiquidSwitch`, `toneSweepPage`, `toneGatherPage`, `toneLeanPage`, `tonePullPage`, `TONE_SWEEP_PALETTES`, `flushToneCssTransitions`, `getToneLiquidEngine`, `ToneGlass`, `ToneGlassPill`, `ToneSpatialStage` (incl. `opticalGrid`), `ToneSpatialPin`, `ToneProgressiveBlur`, `ToneScrollHeader`, `ToneGlassSwap`, `ToneGlassReveal`, `ToneFluidTray`, `ToneDynamicPill`, `ToneSelectionToolbar`, `ToneAppShell`, `TonePageHeader`, `ToneSettingsSection`, `ToneMobileHeader`, `ToneBottomTabBar`, `ToneFloatingDock`, `ToneActionSheet`, `ToneSwipeRow`, `TonePullRefresh`, `ToneDesktopTitlebar` |
| **L3 · Vertical Domain Kits** | `patterns.json`, `ai.json`, `ai-stream.json`, `charts.json`, `data-grid.json`, `editorial.json` | **SaaS Operations (`patterns`)**: `ToneSplitPane`, `ToneDateRangePicker`, `ToneFilterBar`, `ToneShortcutProvider`/`Sheet`/`Recorder`, `TonePropertyInspector`, `ToneMasterDetail`, `ToneNotificationCenter`, `ToneActivityFeed`, `ToneKanbanBoard`, `TonePermissionMatrix`, `ToneApiKeyList`, `TonePricingTable` <br> **AI Agent Studio (`ai` + `ai-stream`)**: `TonePromptComposer`, `ToneModelSwitcher`, `ToneChatMessage`, `ToneChatThread`, `ToneToolTrace`, `ToneToolCallCard`, `ToneApprovalCard`, `ToneReasoningPanel`, `ToneCitationChip`, `ToneSourcesBar`, `ToneDiffViewer`, `ToneAgentTree`, `ToneAgentGraph`, `ToneTokenMeter`, `ToneContextTray`, `ToneAgentPlanCard`, `ToneArtifactCanvas`, `ToneStreamMarkdown`, `ToneInlineReview` <br> **Data Visualization (`charts` + `data-grid`)**: `ToneLineAreaChart`, `ToneBarChart`, `ToneComboChart`, `ToneSparkline`, `ToneDonutChart`, `ToneHeatmapGrid`, `ToneMatrixHeatmap`, `ToneFunnelChart`, `ToneRadialGauge`, `ToneBreakdownBar`, `ToneChartSyncProvider`, `ToneChartCard`, `ToneVirtualDataGrid` <br> **Editorial & Knowledge (`editorial`)**: `ToneEditorialHero`, `ToneEditorialSection`, `ToneIndexedList`, `ToneFeatureStage`, `ToneDirectoryHeader`, `ToneDirectoryBar`, `ToneShowcaseCard`, `ToneActionTile`, `ToneMarquee`, `ToneSlashMenu`, `ToneAnnotationThread`, `ToneDocumentHeader`, `ToneBookmarkCard` |
| **L4 · Production Business Blocks (10 Templates)** | `blocks.json` | `ToneAuthGlassBlock`, `ToneSettingsWorkspaceBlock`, `ToneAiWorkspaceBlock`, `ToneAnalyticsDashboardBlock`, `ToneEditorialPortalBlock`, `ToneAgentStudioBlock`, `ToneIssueWorkspaceBlock`, `ToneBillingTeamBlock`, `ToneOnboardingWizardBlock`, `ToneKnowledgeDocsBlock` |

---

## 7. Web Delivery & Native Optical Bridges

1. **Web — Production Component Suite (shadcn v3 Custom Registry)**:
   - Install architectural studio tokens & Tailwind v4 bridge: `npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json`
   - Install any of the **81** atomic UI primitives individually: `npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/<component>.json` (WebGL2 controls automatically resolve `glass.json`)
   - Install modular slices (`glass`, `avatar`, `empty-state`, `icons`, `charts`, `mobile`, `shells`, `patterns`, `ai`, `fluid`, `editorial`, `ai-stream`, `data-grid`, `blocks`; `glass-liquid.json` kept as a lightweight re-export compatibility slice) or the full suite (`all.json`).
2. **Native Platforms — Studio & Liquid Glass Bridges (Generated from `tokens.css`)**:
   - **iOS / macOS SwiftUI**: `https://tonenote.chendahuang.com/r/tone/native/ToneTokens.swift` — Adaptive Light/Dark studio `Color` palette (`#fbfbfc`/`#ececee` & `#08090a`/`#121315`), `ToneTokens.Canvas` (`ground`, `stage`, `rail`, `switchTrack`, `controlAccent`), `ToneStageBackground`, `ToneLiquidPreset` (`clear`, `tinted`, `card`, `dialog`, `pill`), `ToneGlassTier`, `ToneGlassClarity`, `concentricRadius()`, `ToneSFSymbol`, `ToneHaptics`, `ToneSound`, and `View.toneGlassSurface(preset:)` wired directly to hardware iOS 26 / macOS 26 `.glassEffect()` with achromatic hairline fallback and `accessibilityReduceTransparency` opaque degradation.
   - **Android Jetpack Compose**: `https://tonenote.chendahuang.com/r/tone/native/ToneTheme.kt` — Material 3 `ColorScheme`, `LocalToneColors`, `ToneTokens.Canvas`, `Modifier.toneStageSurface()`, `ToneLiquidPreset`, `ToneGlassTier`, `ToneGlassClarity`, `Modifier.toneGlassSurface(preset, ..., reduceTransparency)`, and `Modifier.toneGlassBackdropBlur` (Android 12+ `RenderEffect.createBlurEffect` + Haze guidance).
   - **WeChat Mini Program**: `https://tonenote.chendahuang.com/r/tone/native/tone.wxss` — `page` studio custom properties, `.tone-stage`, `.tone-optical-grid`, clean neutral `.tone-card`, achromatic `@supports (backdrop-filter)` `.tone-glass*` classes, `.tone-surface-solid` opt-out, `.tone-concentric-host`, `.tone-progressive-blur-top`/`.tone-progressive-blur-bottom`, `.tone-prose`, `@media (prefers-contrast: more)`, and `@media print`.
3. **AI Discovery & Remote MCP**: Query `https://tonenote.chendahuang.com/r/tone/llms.txt`, `https://tonenote.chendahuang.com/r/tone/manifest.json`, or Remote MCP (`https://tonenote.chendahuang.com/mcp`) tools `search_components`, `get_component_spec`, `get_design_tokens`, and `audit_ui_compliance`.

---

## 8. Anti-Slop & Physical Liquid Glass Redlines

### A. Visual, Copy, Icon, Liquid Glass & Mobile Redlines

1. **NEVER** wrap pages in pastel pink/purple/blue orb gradients or ambient color fog. Anchor every page on clean monochrome `--tone-bg` (`#fbfbfc` Light / `#08090a` Dark), showcase interactive glass controls inside `.tone-stage` (`#ececee` / `#121315`), and place `.tone-optical-grid` behind clear WebGL2 lenses so optical refraction is crisp and undeniable.
2. **NEVER** spam milky CSS `backdrop-filter` glass onto standard layout cards, tables, sidebars, inputs, or code blocks. Follow the Golden Rule strictly: **Glass on controls, overlays & focal media cards (`<ToneCard variant="glass">`); plain razor-clean neutral panels for layouts.**
3. **NEVER** draw fake CSS rainbow/neon borders or harsh dark outlines on light glass cards. Let WebGL2 physical optical dispersion (`0.12`), pointer-tracking `cursorLight`, environmental `MIRROR`, and achromatic hairlines handle edge definition.
4. **NEVER** use harsh jet-black tracks on switches or sliders; use Apple-calibrated `--tone-switch-track` (`#c6c5c9` / `#34353b`) with `--tone-control-accent` (`#3291ff`) and crisp white resting pills that swell `1.5×` into clear magnifying droplets on press/drag.
5. **NEVER** mount `<ToneLiquidLayer>` inside an `overflow-hidden` host or omit `data-tone-glass-skip=""` on modal backdrops/popups — keep `data-tone-glass-host` `overflow-visible` so WebGL2 swell and ambient shadows never clip, tag floating overlays & scrims with `data-tone-glass-skip=""` so glass never snapshots its own scrim, and use `ToneDialogAction` (`data-tone-glass-pick=""`) inside dialogs instead of double-nested glass buttons.
6. **NEVER** write design jargon, parenthetical explanations, instructional filler, or redundant micro-subtitles inside application UIs. Keep product UI copy direct and plain.
7. **NEVER** mix arbitrary icon stroke weights (`2px` vs `1.5px`) or omit `absoluteStrokeWidth`; standardize all UI icons on `ToneIcon` / `TONE_ICON_STROKE = 1.5` and align overlay stacking strictly to `--tone-z-base` .. `--tone-z-tooltip`.
8. **NEVER** render KPI figures in `--tone-font-mono`, introduce serif or Songti fonts, omit `isComposing` checks on Enter-to-submit inputs, stack candy badges, leave bottom white bands in Dark mode, or force horizontal table scrolling on 390px screens when card fallback applies.

### B. The 10 Motion Anti-Slop Iron Laws

| Rule | Forbidden | Required Standard |
| :--- | :--- | :--- |
| **1. Frequency** | Animating keyboard `⌘K` open or high-frequency row hover `> 120ms` | `⌘K` opens at `0ms`; row hover stays `0–90ms` background tint |
| **2. Curves** | `ease-in` or arbitrary cartoon bounce on layout panels | `--tone-ease-out`, `--tone-ease-drawer`, damped UI springs `<= 2.8%`, and calibrated underdamped liquid droplet springs on WebGL2 controls |
| **3. Physics** | Scaling dialogs from `scale(0)` or detaching popovers from triggers | Enter from `scale(0.96–0.985)`; position via `useFloatingPosition` + `TonePortal` |
| **4. Performance** | `transition-all`, idle `requestAnimationFrame` loops, or layout-prop animations | Animate GPU properties only; WebGL2 engine enforces strict Idle `0-rAF` |
| **5. Interruptibility** | `@keyframes` on reversible interactive states | Use springs or stateful CSS transitions |
| **6. Decoration** | Scroll parallax or fake `0 -> target` count-ups on load | Render immediately; roll `ToneRollingNumber` only on live updates |
| **7. Gimmicks** | Pastel gradient fog, fake CSS rainbow prism borders, 3D tilt cards | Physical WebGL2 refraction (`dispersion = 0.12`), `cursorLight`, and achromatic hairlines only |
| **8. Card Hover** | Lifting cards upward or enlarging on hover | `.tone-hover-card` subtly brightens border/rim only |
| **9. Touch** | Sticky mobile `:hover` or sub-44px hit targets | Scope hover to `@media (hover: hover) and (pointer: fine)` and apply `.tone-touch-target` |
| **10. Accessibility** | Missing `prefers-reduced-motion`, `prefers-reduced-transparency`, or modal focus escape | Collapse transforms/blur to `120ms` opacity, mute haptics, degrade glass cleanly (`data-tone-surface="solid"` / OS preference), honor `useReducedMotion()`, and enforce `useDialogA11y` Focus Trap |
