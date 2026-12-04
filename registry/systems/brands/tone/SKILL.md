# Tone UI — AI Coding Skill (`tone`, v12.0)

Build responsive web, desktop, and mobile interfaces using **Tone UI (`TN-BRAND-111`, v12.0)** on `React 19 + Tailwind CSS v4 + @base-ui/react + lucide-react + motion/react` (zero Radix UI). Ships **one unified visual standard**: Zinc-aligned opaque `#FFFFFF` / `#09090B` content planes paired with a **zero-config Apple Liquid Glass floating chrome layer**, **progressive edge blur** (`ToneProgressiveBlur`), **concentric nested radii** & **1px tactile bevels**, **opt-in zero-asset Web Audio micro-acoustics** (`ToneSoundProvider` / `triggerToneSound`), **Fluid single-surface interactions** (`ToneFluidTray`, `ToneDynamicPill`, `ToneSelectionToolbar`), **Streamdown streaming Markdown** (`ToneStreamMarkdown`, `ToneInlineReview`), **TanStack 2,000+ row virtualized data grids** (`ToneVirtualDataGrid`), **4 production business Blocks**, **Inter Variable + CJK micro-typography**, **unified 1.5px optical icons** + 24 animated icons, **8-step neutral charts**, **11 modular shadcn v3 Custom Registry slices**, and **native SwiftUI iOS 26 `.glassEffect()` / Jetpack Compose / WeChat Mini Program exports**.

### Install & Native Token Endpoints

```bash
# Complete core suite
npx shadcn@latest add https://tonenote.cherrybook.cc/r/tone/all.json

# Lightweight modular on-demand slices
npx shadcn@latest add https://tonenote.cherrybook.cc/r/tone/glass.json       # 0 deps: Liquid Glass + ToneProgressiveBlur
npx shadcn@latest add https://tonenote.cherrybook.cc/r/tone/avatar.json      # 0 deps: Architectural SVG Avatars
npx shadcn@latest add https://tonenote.cherrybook.cc/r/tone/empty-state.json # 0 deps: 7 SVG Empty States
npx shadcn@latest add https://tonenote.cherrybook.cc/r/tone/icons.json       # 1.5px ToneIcon + 24 Animated Icons
npx shadcn@latest add https://tonenote.cherrybook.cc/r/tone/charts.json      # 8-step SVG Charts incl. ToneBarChart
npx shadcn@latest add https://tonenote.cherrybook.cc/r/tone/mobile.json      # Mobile & Desktop Glass Shells
npx shadcn@latest add https://tonenote.cherrybook.cc/r/tone/ai.json          # AI Agent Workbench Suite
npx shadcn@latest add https://tonenote.cherrybook.cc/r/tone/fluid.json       # Fluid Tray, Dynamic Pill & Selection Toolbar

# Optional ecosystem & production block slices
npx shadcn@latest add https://tonenote.cherrybook.cc/r/tone/ai-stream.json   # Streamdown Markdown + ToneInlineReview
npx shadcn@latest add https://tonenote.cherrybook.cc/r/tone/data-grid.json   # TanStack Table v9 + Virtual 2,000+ Row Grid
npx shadcn@latest add https://tonenote.cherrybook.cc/r/tone/blocks.json      # 4 Production Business Blocks

# Full pack download
npx @tonenote/cli pull tone --cjk
```

**Cross-Platform Native Token Exports** (also available via Remote MCP `get_design_tokens({ slug: "tone", format: "swiftui" | "compose" | "miniprogram" })`):
- **iOS / macOS SwiftUI (iOS 26 `.glassEffect()` + Concentric Radius + Progressive Blur + `Craft` + `ToneSFSymbol` + `ToneHaptics` + `ToneSound` + Dynamic Type)**: `https://tonenote.cherrybook.cc/r/tone/native/ToneTokens.swift`
- **Android Jetpack Compose (`LocalToneColors` + Concentric Radius + Progressive Blur + `Craft` + `ToneMaterialIcon` + `ToneHaptics` + `ToneSound` + `Modifier.toneGlassSurface`)**: `https://tonenote.cherrybook.cc/r/tone/native/ToneTheme.kt`
- **WeChat Mini Program (Concentric Radius + Progressive Blur + Precision Grid + `@supports` glass + `.tone-prose` + `.tone-scrollbar` + `@media print`/`prefers-contrast`)**: `https://tonenote.cherrybook.cc/r/tone/native/tone.wxss`

> **Context Discipline**: Start from `/r/tone/llms.txt` and `/r/tone/manifest.json`, or call Remote MCP tools `search_components`, `get_component_spec` (which returns modular install commands), and `get_design_tokens`, instead of loading whole source files.

---

## Step 1: Core Token, Spacing, Z-Index, Icon & Shell Quick Map (`tokens.css`)

Read `DESIGN.md` and `tokens.css` before writing UI. Consume `--tone-*` custom properties exclusively — never hardcode literal colors:

| Role | CSS Token (`tokens.css`) | Light (`:root`) | Dark (`.dark`, `[data-theme="dark"]`, `[data-tn-mode="dark"]`) |
| :--- | :--- | :--- | :--- |
| Canvas, Card & Sidebar | `--tone-bg` / `--tone-bg-card` / `--tone-bg-sidebar` | `#ffffff` / `#ffffff` / `#ffffff` | `#09090b` / `#111113` / `#09090b` |
| Subtle, Muted, Popover & Disabled | `--tone-bg-subtle` / `--tone-bg-muted` / `--tone-bg-popover` / `--tone-bg-disabled` | `#fafafa` / `#f4f4f5` / `#ffffff` / `#f4f4f5` | `#141416` / `#27272a` / `#18181b` / `#18181b` |
| Neutral Inks & Disabled | `--tone-ink` / `--tone-ink-secondary` / `--tone-ink-muted` / `--tone-ink-faint` / `--tone-ink-disabled` / `--tone-opacity-disabled` | `#09090b` / `#3f3f46` / `#52525b` / `#63636b` / `#a1a1aa` / `0.45` | `#fafafa` / `#d4d4d8` / `#a1a1aa` / `#8e8e96` / `#52525b` / `0.45` |
| Monochrome Primary Action | `--tone-primary` / `--tone-primary-hover` / `--tone-ink-on-primary` | `#09090b` / `#27272a` / `#ffffff` | `#fafafa` / `#e4e4e7` / `#09090b` |
| Secondary Tonal Action | `--tone-secondary` / `--tone-secondary-hover` / `--tone-ink-on-secondary` | `#f4f4f5` / `#e4e4e7` / `#09090b` | `#27272a` / `#3f3f46` / `#fafafa` |
| Functional Accent & Selection | `--tone-accent` / `--tone-accent-ink` / `--tone-accent-soft` / `--tone-ring` / `--tone-selection-bg` | `#0b7fff` / `#0066dd` / `#eff6ff` / `rgba(11,127,255,.28)` / `rgba(11,127,255,.18)` | `#4099ff` / `#7dc0ff` / `rgba(64,153,255,.14)` / `rgba(64,153,255,.35)` / `rgba(64,153,255,.28)` |
| Borders & Top Specular | `--tone-border` / `--tone-border-strong` / `--tone-border-hover` / `--tone-specular-top` | `#e4e4e7` / `#d4d4d8` / `#a1a1aa` / `inset 0 1px 0 0 rgba(255,255,255,.85)` | `rgba(255,255,255,.10/.18/.24)` / `inset 0 1px 0 0 rgba(255,255,255,.06)` |
| Status & Solid Danger CTA | `--tone-danger` / `--tone-danger-solid` / `--tone-ink-on-danger` / `--tone-success-ink` | `#dc2626` / `#dc2626` / `#ffffff` / `#15803d` | `#f87171` / `#dc2626` / `#ffffff` / `#6ee7b7` |
| 8-Step Chart Scale | `--tone-chart-1`..`--tone-chart-8` | `#09090b` / `#52525b` / `#a1a1aa` / `#0b7fff` / `#15803d` / `#d97706` / `#7c3aed` / `#0e7490` | `#fafafa` / `#a1a1aa` / `#52525b` / `#4099ff` / `#4ade80` / `#fbbf24` / `#a78bfa` / `#22d3ee` |
| Typography Stacks & Metrics | `--tone-font-sans` / `--tone-font-display` / `--tone-font-mono` / `--tone-leading-normal` / `--tone-tracking-tight` / `--tone-weight-semibold` | Inter Variable + local CJK sans; `1.5` / `-0.02em` / `600` | Enables `cv02`/`cv03`/`cv04`/`cv11` + `font-optical-sizing: auto` |
| Relative Font Scale | `--tone-ui-font-size` / `--tone-text-xs`..`--tone-text-3xl` | `14px` default via `[data-tone-font-size="13\|14\|15\|16"]` | Bind root `fontSize: "var(--tone-text-base)"` |
| Spacing & Layout | `--tone-space-0-5`..`--tone-space-16` / `--tone-gap-inline` / `--tone-gap-field` / `--tone-gap-section` / `--tone-page-px` / `--tone-container-xl` / `--tone-measure-prose` | `2px`..`64px` / `6px` / `12px` / `24px` / `20px` / `1280px` / `65ch` | Shared across light and dark |
| Z-Index & Icons | `--tone-z-base` / `--tone-z-sticky` / `--tone-z-header` / `--tone-z-dock` / `--tone-z-modal` / `--tone-z-popover` / `--tone-z-toast` / `--tone-z-tooltip` / `--tone-icon-xs`..`--tone-icon-xl` / `--tone-icon-stroke` | `0/20/30/40/50/60/70/80` · `12/14/16/20/24px` · `1.5` | Align every overlay to `--tone-z-*` and icons to `1.5px` |
| Density Scale | `--tone-row-py` / `--tone-card-p` / `--tone-control-h` | `10/20/36px` comfortable | `6/14/30px` via `[data-tone-density="compact"]` |
| Mobile Safe Area & Shells | `--tone-safe-top` / `--tone-safe-bottom` / `--tone-titlebar-h` / `--tone-mobile-header-h` / `--tone-mobile-tabbar-h` / `--tone-sheet-handle-w` | `env(safe-area-inset-*, 0px)` · `38/52/56/36px` | Shared across light and dark |
| Liquid Glass Optical | `--tone-glass-bg` / `--tone-glass-bg-clear` / `--tone-glass-bg-elevated` / `--tone-glass-bar-bg` / `--tone-glass-fill` / `--tone-glass-border` / `--tone-glass-specular` | `rgba(255,255,255,.66/.34/.84/.72)` / `rgba(9,9,11,.08)` / `rgba(255,255,255,.96)` | `rgba(24,24,27,.56)` · `rgba(255,255,255,.07)` · `rgba(24,24,27,.76)` · `rgba(17,17,19,.72)` / `rgba(255,255,255,.14/.52)` |
| Spatial Craft & Edge Blur | `--tone-parent-radius` / `--tone-parent-pad` / `--tone-radius-concentric` / `--tone-blur-edge-sm`..`--tone-blur-edge-lg` / `--tone-grid-line` / `--tone-bevel-primary` / `--tone-bevel-pressed` / `--tone-keyboard-inset` | `12px`/`6px`/`max(calc(parent - pad), 2px)` · `8/16/28px` · `rgba(9,9,11,.045)` · `0px` | Dark grid `rgba(255,255,255,.055)` & dark 1px optical bevel |

---

## Step 2: Unified Single-Standard & Ergonomic Attributes

Tone UI renders its canonical **Zinc-aligned `#FFFFFF` / `#09090B` + monochrome primary + `#0B7FFF`/`#4099FF` accent (progressive OKLCH) + floating Liquid Glass** standard with **zero configuration**—never invent theme-knob skinning cockpits or multi-option switchers in app headers. Only apply ergonomic attributes when genuinely needed:

| Attribute | Values | Scope |
| :--- | :--- | :--- |
| `data-tone-font-size` | `13` · `14` (default) · `15` · `16` | Scales `--tone-text-2xs` through `--tone-text-3xl` locally without changing root `rem` |
| `data-tone-density` | `compact` (also `[data-density="compact"]`) | Tightens `--tone-row-py`, `--tone-card-p`, `--tone-control-h` for dense data tables |
| `data-tone-surface` | `solid` (opt-out) | Switches floating chrome to opaque surfaces on both self (`[data-tone-surface="solid"].tone-glass`) and descendants; nested glass inside glass overlays degrades automatically via CSS + `ToneGlassSurfaceContext` |
| `data-tone-glass-clarity` | `clear` · `regular` (default) · `frosted` · `tinted` | Apple macOS/iOS-style optical clarity presets (`6px/24%` Clear -> `36px/88%` Tinted); or pass continuous `frost={0..100}`, `dispersion`, and adaptive `tone="auto\|light\|dark"` to `<ToneGlass>` |

---

## Step 3: Cross-Platform Responsive Fallbacks, Icons, Prose & Exports

### Automatic Mobile Fallbacks (`< 768px`)

1. **`useToneMediaQuery(query)`, `useToneIsMobile(breakpointPx = 768)` & `useToneVisualViewport()`**: SSR-safe viewport and mobile virtual-keyboard inset hooks exported from `./primitives`.
2. **`ToneAppShell`, `TonePageHeader` & `ToneSettingsSection`**: Standard responsive page layout shells exported from `./extensions` — desktop sidebar + `ToneScrollHeader` + optional `--tone-container-xl` content well automatically adapt to `ToneMobileHeader` + `ToneBottomTabBar` below `768px`.
3. **`ToneSheet side="bottom"`**: Renders top drag handle (`--tone-sheet-handle-w` / `--tone-sheet-handle-h`), supports multi-stop `snapPoints`, optional `scaleBackground` depth cue, drag-to-dismiss via `motion/react` `drag="y"`, and `--tone-safe-bottom` clearance.
4. **`ToneSelect`, `ToneCombobox`, `ToneDatePicker` & `ToneDateRangePicker`**: On mobile viewports (`mobileSheet !== false`), automatically switch from floating Popovers to bottom `ToneSheet` pickers with `>= 44px` touch rows.
5. **`ToneDataTable` & `ToneVirtualDataGrid`**: Both default to `mobileView="cards"` below `768px`, turning rows into stacked bordered cards instead of forcing horizontal scroll. Pass `mobileView="scroll"` to preserve horizontal scroll.
6. **Unified 1.5px Icons, Prose, Formatting, Haptics & Opt-In Micro-Acoustics**: Use `<ToneIcon icon={Search} size="md" weight="outline|duotone|filled" />` (`TONE_ICON_STROKE = 1.5` + `absoluteStrokeWidth`), render Markdown/AI output in `<ToneProse>` or `<ToneStreamMarkdown>`, format numbers with `formatToneNumber` (typographic minus `−`, compact `万/亿`/`K/M/B`, `—` fallback), dispatch haptics via `triggerToneHaptic`, and opt into zero-asset Web Audio cues (`8–24ms`) via `<ToneSoundProvider enabled>` + `triggerToneSound`.

### Reusable Exports

Wrap apps in `<ToneMotionRoot>`, `<ToneLocaleProvider>`, `<ToneSoundProvider>`, `<TonePortalProvider>`, `<ToneTooltipProvider>`, and `<ToneToaster>`:

- **Infrastructure, Glass, Sound & Motion (`./primitives`)**: `toneCn`, `formatToneNumber`, `isToneSoundEnabled`, `setToneSoundEnabled`, `triggerToneSound`, `ToneSoundProvider`, `useToneSound`, `triggerToneHaptic`, `ToneLocaleProvider`, `useToneLocale`, `ToneGlassSurfaceContext`, `useIsomorphicLayoutEffect`, `useToneMediaQuery`, `useToneIsMobile`, `useToneVisualViewport`, `useToneGlassGlint`, `useToneLiquidRefraction`, `ToneGlass`, `ToneGlassPill`, `ToneProgressiveBlur`, `ToneScrollHeader`, `TonePortalProvider`, `TonePortal`, `useModalStack`, `useDialogA11y`, `useFloatingPosition`, `ToneMark`, `ToneSealDot`, `ToneMotionRoot`, `TONE_SPRING_FLUID`, `TonePresence`, `ToneSceneReveal`, `ToneRevealItem`, `ToneTransitionPanel`, `ToneAnimatedBar`, `ToneAnimatedList`, `ToneAnimatedItem`, `ToneHoverHighlight`, `ToneTextMorph`, `ToneStatefulButton`, `ToneMorphCard`, `ToneFloatingBar`, `useReducedMotion`, `usePresence`, `useSlidingIndicator`
- **Unified 1.5px Icons & 24 Animated SVG Icons (`./primitives`)**: `ToneIcon`, `TONE_ICON_STROKE`, `TONE_ICON_SIZES`, `TONE_NATIVE_ICON_MAP`, `ToneAnimatedIcon`, `TONE_ANIMATED_ICONS`, `ToneIconBell`, `ToneIconTrash`, `ToneIconSend`, `ToneIconSearch`, `ToneIconSettings`, `ToneIconRefresh`, `ToneIconCopy`, `ToneIconCheck`, `ToneIconSparkles`, `ToneIconSunMoon`, `ToneIconLock`, `ToneIconMenu`, `ToneIconHeart`, `ToneIconBookmark`, `ToneIconFolder`, `ToneIconTerminal`, `ToneIconDownload`, `ToneIconUpload`, `ToneIconEye`, `ToneIconZap`, `ToneIconShield`, `ToneIconPlus`, `ToneIconArrowRight`, `ToneIconLayers`
- **Base UI Core Controls, Prose & Visual Assets (`./primitives`)**: `ToneButton` (`variant="glass"`), `ToneCopyButton`, `ToneSegmentedControl` (`surface="glass"`), `ToneInput`, `ToneTextarea`, `ToneSelect`, `ToneCombobox`, `ToneCheckbox`, `ToneRadioGroup`, `ToneSwitch`, `ToneSlider` (`marks`), `ToneOtpInput`, `ToneTagInput`, `ToneDatePicker`, `ToneTabs`, `ToneBreadcrumb`, `TonePagination`, `ToneCollapsible`, `ToneAccordion`, `ToneSidebarNav`, `ToneDensityToggle`, `ToneFontSizeControl`, `ToneStepper`, `ToneDialog`, `ToneConfirmDialog`, `ToneSheet` (`snapPoints`, `scaleBackground`), `ToneDrawer`, `ToneCommandDialog`, `ToneDropdownMenu` (with submenus), `TonePopover`, `ToneHoverCard`, `ToneContextMenu`, `ToneTooltipProvider`, `ToneTooltip`, `ToneAlert`, `ToneToaster`, `useToneToast`, `toneToast`, `ToneCard`, `ToneCardHeader`, `ToneCardTitle`, `ToneCardContent`, `ToneCardFooter`, `ToneKpiCard`, `ToneProse`, `ToneBadge`, `ToneAvatar` (Architectural SVG), `ToneAvatarGroup`, `ToneProgress`, `ToneSkeleton`, `ToneRollingNumber`, `ToneDataTable`, `ToneTimeline`, `ToneFileDropzone`, `ToneTreeView`, `ToneCodeBlock`, `ToneEmptyIllustration` (`empty | search | inbox | error | offline | forbidden | not-found`), `ToneEmptyState`, `ToneKbd`, `ToneSeparator`, `ToneThinkingShimmer`, `TonePromptComposer`, `ToneChatMessage`, `ToneToolTrace`, `ToneApprovalCard`
- **Fluid Interactions, Page Layout Shells & Patterns (`./extensions` & `./fluid`)**: `ToneFluidTray`, `ToneDynamicPill`, `ToneSelectionToolbar`, `ToneAppShell`, `TonePageHeader`, `ToneSettingsSection`, `ToneField`, `ToneFieldGroup`, `ToneSplitPane`, `ToneStatusView`, `ToneDateRangePicker`, `ToneFilterBar`, `ToneShortcutProvider`, `useToneShortcut`, `ToneShortcutSheet`
- **Mobile, Desktop & Glass Shells (`./extensions`)**: `ToneMobileHeader`, `ToneBottomTabBar` (`bar` & `floating`), `ToneFloatingDock`, `ToneActionSheet`, `ToneSwipeRow`, `TonePullRefresh`, `ToneDesktopTitlebar`
- **8-Step Charts & AI Suite (`./extensions`)**: `ToneLineAreaChart`, `ToneBarChart`, `ToneSparkline`, `ToneDonutChart`, `ToneHeatmapGrid`, `ToneReasoningPanel`, `ToneCitationChip`, `ToneSourcesBar`, `ToneDiffViewer`, `ToneAgentTree`, `ToneTokenMeter`, `ToneAgentPlanCard`
- **Optional Ecosystem Slices & Business Blocks (`./ai-stream`, `./data-grid`, `./blocks`)**: `ToneStreamMarkdown`, `ToneInlineReview`, `ToneVirtualDataGrid`, `ToneAuthGlassBlock`, `ToneSettingsWorkspaceBlock`, `ToneAiWorkspaceBlock`, `ToneAnalyticsDashboardBlock`
- **CSS Utilities (`tokens.css`)**: `.tone-surface`, `.tone-card`, `.tone-glass`, `.tone-glass-clear`, `.tone-glass-elevated`, `.tone-glass-interactive`, `.tone-glass-btn`, `.tone-glass-pill-active`, `.tone-chrome-glass`, `.tone-chrome-glass-elevated`, `.tone-chrome-glass-bar`, `.tone-chrome-glass-footer`, `.tone-scroll-header`, `.tone-progressive-blur-top`, `.tone-progressive-blur-bottom`, `.tone-concentric-host`, `.tone-radius-concentric`, `.tone-radius-inner`, `.tone-precision-grid`, `.tone-tactile-bevel`, `.tone-hairline`, `.tone-hairline-retina`, `.tone-display-heading`, `.tone-tabular`, `.tone-wrap-phrase`, `.tone-prose`, `.tone-scrollbar`, `.tone-code-surface`, `.tone-code-literal`, `.tone-focus`, `.tone-no-scrollbar`, `.tone-scroll-fade-r`, `.tone-touch-target`, `.tone-pt-safe`, `.tone-pb-safe`, `.tone-overscroll-contain`, `.tone-tap-highlight-none`, `.tone-press`, `.tone-pressable`, `.tone-hover-card`, `.tone-floating-bar`, `.tone-drawer-handle`, `.tone-dropzone`, `.tone-seg-indicator`, `.tone-switch`, `.tone-switch-thumb`, `.tone-checkbox-path`, `.tone-popover-panel`, `.tone-tooltip-panel`, `.tone-toast-stack`, `.tone-toast`, `.tone-digit-window`, `.tone-digit-track`, `.tone-shimmer-text`, `.tone-stream-caret`, `.tone-skeleton`, `.tone-spinner`, `.tone-no-print`

---

## Step 4: Non-Negotiable UI, Icon, Liquid Glass, Motion & Copy Guardrails

1. **Neutral Content Planes & Liquid Glass Chrome Boundary**: Keep content cards (`ToneCard`), tables, inputs, prose, and code blocks 100% opaque `#ffffff` / `#09090b` (`#111113` cards). Confine Liquid Glass strictly to floating bars, docks, tab bars, popovers, menus, dialogs, sheets, toasts, and `⌘K`. Never stack glass on glass, never use neon/rainbow borders, keep text-bearing glass on `regular`/`elevated`, and honor `prefers-reduced-transparency: reduce`.
2. **Monochrome CTA, Optical Icons & Status Hygiene**: Keep `--tone-primary` solid monochrome (`#09090b` Light / `#fafafa` Dark). Use `--tone-danger-solid` (`#dc2626`) + `--tone-ink-on-danger` (`#ffffff`) for solid destructive buttons. Standardize UI icons on `ToneIcon` / `TONE_ICON_STROKE = 1.5` with `absoluteStrokeWidth`, align overlay layers to `--tone-z-*`, render table statuses borderless with `<ToneBadge variant="plain" dot />`, format numbers with `formatToneNumber` + `.tone-tabular`, and guard Enter-to-submit inputs with `e.nativeEvent.isComposing || e.keyCode === 229`.
3. **Portal Overlays & Clean Compositing**: Render modals, sheets, and popovers through `TonePortal` + `useDialogA11y` / `useFloatingPosition`. Never write `transition: all`, never lift cards on hover, never leave `filter: blur(0px)` on page containers, and open keyboard `⌘K` at `0ms`.
4. **Full-Height Polarity & Mobile Ergonomics**: Set `min-h-dvh`, `backgroundColor: "var(--tone-bg)"`, and `fontSize: "var(--tone-text-base)"` on root scenes. Apply `.tone-scrollbar` to scrollable panes, `.tone-touch-target` on small icon buttons, `.tone-pb-safe` on sticky mobile bars, `.tone-overscroll-contain` on scroll containers, and `.tone-no-scrollbar .tone-scroll-fade-r` on horizontal tab rails.
5. **Direct Product Copy**: Write concise, plain UI labels. Never put design-system jargon, parenthetical explanations, instructional fluff, or explanatory micro-subtitles beneath headings, KPIs, or switches. Micro-text is allowed only for live data, counts, statuses, timestamps, or validation errors.

---

## Step 5: Pre-Delivery Checklist

- Zero hardcoded `#hex`, `rgb()`, or Tailwind gray/blue color classes; every color, spacing, and z-index layer comes from `--tone-*` tokens.
- Both Light (`#ffffff` canvas) and Dark (`#09090b` canvas, `#111113` cards with `--tone-specular-top`, `#dc2626` solid danger button) render with zero bottom white band.
- Icons use `1.5px` `absoluteStrokeWidth` via `ToneIcon` / `TONE_ICON_STROKE`; KPIs use sans-serif `.tone-tabular` + `formatToneNumber`.
- Verify `data-tone-font-size="13|14|15|16"`, `data-tone-density="compact"`, `data-tone-surface="solid"`, `prefers-reduced-transparency: reduce`, `prefers-reduced-motion: reduce`, `prefers-contrast: more`, and `@media print`.
- Verify `1440px` desktop and `390px` mobile: zero horizontal overflow, bottom-sheet fallbacks on `ToneSelect`/`ToneDateRangePicker`, card fallback on `ToneDataTable`, `>= 44px` touch targets, and safe-area padding.
