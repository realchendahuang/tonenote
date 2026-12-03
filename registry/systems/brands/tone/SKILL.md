# Tone UI — AI Coding Skill (`tone`, v10.0)

Build responsive web, desktop, and mobile interfaces using **Tone UI (`TN-BRAND-111`, v10.0)** on `React 19 + Tailwind CSS v4 + lucide-react + motion/react`. Ships **one unified visual standard**: opaque `#FFFFFF` / `#09090B` content planes paired with a **zero-config Apple Liquid Glass floating chrome layer**, **75+ production components**, **24 animated SVG icons**, **Liquid Orb SVG default avatars**, **minimalist SVG empty-state illustrations**, **scroll-aware glass headers**, **automatic mobile adaptive fallbacks**, **modular shadcn v3 Custom Registry packages**, and **native iOS 26 `.glassEffect()` / Android / Mini Program token exports**.

### Install & Native Token Endpoints

```bash
# Complete suite
npx shadcn@latest add https://tonenote.cherrybook.cc/r/tone/all.json

# Lightweight modular on-demand installs
npx shadcn@latest add https://tonenote.cherrybook.cc/r/tone/glass.json
npx shadcn@latest add https://tonenote.cherrybook.cc/r/tone/avatar.json
npx shadcn@latest add https://tonenote.cherrybook.cc/r/tone/empty-state.json
npx shadcn@latest add https://tonenote.cherrybook.cc/r/tone/icons.json
npx shadcn@latest add https://tonenote.cherrybook.cc/r/tone/charts.json
npx shadcn@latest add https://tonenote.cherrybook.cc/r/tone/mobile.json
npx shadcn@latest add https://tonenote.cherrybook.cc/r/tone/ai.json

# Full pack download
npx tonenote pull tone --cjk
```

**Cross-Platform Native Token Exports**:
- **iOS / macOS SwiftUI (native iOS 26 `.glassEffect()` + `.toneGlassSurface()`)**: `https://tonenote.cherrybook.cc/r/tone/native/ToneTokens.swift`
- **Android Jetpack Compose (`ToneTokens.Glass` + Material 3)**: `https://tonenote.cherrybook.cc/r/tone/native/ToneTheme.kt`
- **WeChat Mini Program (`page` vars + `.tone-glass` utilities)**: `https://tonenote.cherrybook.cc/r/tone/native/tone.wxss`

> **Context Discipline**: Start from `/r/tone/llms.txt` and `/r/tone/manifest.json`, or call Remote MCP tools `search_components` and `get_component_spec`, instead of loading whole source files.

---

## Step 1: Core Token, Mobile Safe-Area & Shell Quick Map (`tokens.css`)

Read `DESIGN.md` and `tokens.css` before writing UI. Consume `--tone-*` custom properties exclusively — never hardcode literal colors:

| Role | CSS Token (`tokens.css`) | Light (`:root`) | Dark (`.dark`, `[data-theme="dark"]`, `[data-tn-mode="dark"]`) |
| :--- | :--- | :--- | :--- |
| Canvas, Card & Sidebar | `--tone-bg` / `--tone-bg-card` / `--tone-bg-sidebar` | `#ffffff` / `#ffffff` / `#ffffff` | `#09090b` / `#111113` / `#09090b` |
| Subtle, Muted, Popover & Bubble | `--tone-bg-subtle` / `--tone-bg-muted` / `--tone-bg-popover` / `--tone-bg-bubble` | `#fafafa` / `#f4f4f5` / `#ffffff` / `#f4f4f5` | `#141416` / `#27272a` / `#18181b` / `#18181b` |
| Neutral Inks | `--tone-ink` / `--tone-ink-secondary` / `--tone-ink-muted` / `--tone-ink-faint` | `#09090b` / `#3f3f46` / `#52525b` / `#63636b` | `#fafafa` / `#d4d4d8` / `#a1a1aa` / `#8e8e96` |
| Monochrome Primary Action | `--tone-primary` / `--tone-primary-hover` / `--tone-ink-on-primary` | `#09090b` / `#27272a` / `#ffffff` | `#fafafa` / `#e4e4e7` / `#09090b` |
| Secondary Tonal Action | `--tone-secondary` / `--tone-secondary-hover` / `--tone-ink-on-secondary` | `#f4f4f5` / `#e4e4e7` / `#09090b` | `#27272a` / `#3f3f46` / `#fafafa` |
| Functional Accent | `--tone-accent` / `--tone-accent-ink` / `--tone-accent-soft` / `--tone-ring` | `#0b7fff` / `#0066dd` / `#eff6ff` / `rgba(11,127,255,.28)` | `#4099ff` / `#7dc0ff` / `rgba(64,153,255,.14)` / `rgba(64,153,255,.35)` |
| Borders & Top Specular | `--tone-border` / `--tone-border-strong` / `--tone-border-hover` / `--tone-specular-top` | `#e4e4e7` / `#d4d4d8` / `#a1a1aa` / `inset 0 1px 0 0 rgba(255,255,255,.85)` | `rgba(255,255,255,.10/.18/.24)` / `inset 0 1px 0 0 rgba(255,255,255,.06)` |
| Status & Solid Danger CTA | `--tone-danger` / `--tone-danger-solid` / `--tone-ink-on-danger` / `--tone-success-ink` | `#dc2626` / `#dc2626` / `#ffffff` / `#15803d` | `#f87171` / `#dc2626` / `#ffffff` / `#6ee7b7` |
| Chart Scale | `--tone-chart-1` / `--tone-chart-2` / `--tone-chart-3` / `--tone-chart-4` / `--tone-chart-5` | `#09090b` / `#52525b` / `#a1a1aa` / `#0b7fff` / `#15803d` | `#fafafa` / `#a1a1aa` / `#52525b` / `#4099ff` / `#4ade80` |
| Relative Font Scale | `--tone-ui-font-size` / `--tone-text-xs`..`--tone-text-3xl` | `14px` default via `[data-tone-font-size="13\|14\|15\|16"]` | Bind root `fontSize: "var(--tone-text-base)"` |
| Density Scale | `--tone-row-py` / `--tone-card-p` / `--tone-control-h` | `10/20/36px` comfortable | `micro` `5/12/28`, `compact` `6/14/30`, `spacious` `14/26/40` |
| Mobile Safe Area | `--tone-safe-top` / `--tone-safe-bottom` / `--tone-safe-left` / `--tone-safe-right` | `env(safe-area-inset-*, 0px)` | Shared across light and dark |
| Desktop & Mobile Shells | `--tone-titlebar-h` / `--tone-traffic-lights-w` / `--tone-mobile-header-h` / `--tone-mobile-tabbar-h` / `--tone-sheet-handle-w` / `--tone-sheet-handle-h` | `38px` / `78px` / `52px` / `56px` / `36px` / `4px` | Shared across light and dark |
| Liquid Glass Optical | `--tone-glass-bg` / `--tone-glass-bg-clear` / `--tone-glass-bg-elevated` / `--tone-glass-border` / `--tone-glass-specular` | `rgba(255,255,255,.72/.48/.84)` / `rgba(9,9,11,.085)` / `rgba(255,255,255,.96)` | `rgba(22,22,26,.68/.44)` · `rgba(20,20,24,.82)` / `rgba(255,255,255,.14/.30)` |

---

## Step 2: Unified Single-Standard & Ergonomic Attributes

Tone UI renders its canonical **pure `#FFFFFF` / `#09090B` + monochrome primary + `#0B7FFF`/`#4099FF` accent + floating Liquid Glass** standard with **zero configuration**—never invent theme-knob skinning cockpits or multi-option switchers in app headers. Only apply ergonomic attributes when genuinely needed:

| Attribute | Values | Scope |
| :--- | :--- | :--- |
| `data-tone-font-size` | `13` · `14` (default) · `15` · `16` | Scales `--tone-text-2xs` through `--tone-text-3xl` locally without changing root `rem` |
| `data-tone-density` | `compact` (also `[data-density="compact"]`) | Tightens `--tone-row-py`, `--tone-card-p`, `--tone-control-h` for dense data tables |
| `data-tone-surface` | `solid` (opt-out) | Switches floating chrome from default Liquid Glass back to solid opaque surfaces |

---

## Step 3: Cross-Platform Responsive Fallbacks & Exports

### Automatic Mobile Fallbacks (`< 768px`)

1. **`useToneMediaQuery(query)` & `useToneIsMobile(breakpointPx = 768)`**: SSR-safe viewport hooks exported from `./primitives`.
2. **`ToneSheet side="bottom"`**: Renders top drag handle (`--tone-sheet-handle-w` / `--tone-sheet-handle-h`), supports drag-to-dismiss via `motion/react` `drag="y"`, and includes `--tone-safe-bottom` clearance.
3. **`ToneSelect` & `ToneDateRangePicker`**: On mobile viewports, `ToneSelect` with `mobileSheet !== false` and `ToneDateRangePicker` automatically switch from floating Popovers to bottom `ToneSheet` pickers with `>= 44px` option rows.
4. **`ToneDataTable`**: Defaults to `mobileView="cards"`. Below `768px`, each row renders as a stacked bordered card showing the primary column as header and remaining fields in key/value rows instead of forcing horizontal scroll. Pass `mobileView="scroll"` to keep horizontal table scroll.
5. **Mobile Navigation & Confirmation**: Below `md`, swap desktop sidebars for `ToneMobileHeader` + `ToneBottomTabBar`, apply `.tone-pb-safe` on sticky footers, and trigger `ToneActionSheet` for destructive confirmations.

### Reusable Exports

Wrap apps in `<ToneMotionRoot>`, `<TonePortalProvider>`, `<ToneTooltipProvider>`, and `<ToneToaster>`:

- **Infrastructure, Glass & Motion (`./primitives`)**: `toneCn`, `useIsomorphicLayoutEffect`, `useToneMediaQuery`, `useToneIsMobile`, `useToneGlassGlint`, `ToneGlass`, `ToneGlassPill`, `ToneScrollHeader`, `TonePortalProvider`, `TonePortal`, `useModalStack`, `useDialogA11y`, `useFloatingPosition`, `ToneMark`, `ToneSealDot`, `ToneMotionRoot`, `TonePresence`, `ToneSceneReveal`, `ToneRevealItem`, `ToneTransitionPanel`, `ToneAnimatedBar`, `ToneAnimatedList`, `ToneAnimatedItem`, `ToneHoverHighlight`, `ToneTextMorph`, `ToneStatefulButton`, `ToneMorphCard`, `ToneFloatingBar`, `useReducedMotion`, `usePresence`, `useSlidingIndicator`
- **24 Animated SVG Icons (`./primitives`)**: `ToneAnimatedIcon`, `TONE_ANIMATED_ICONS`, `ToneIconBell`, `ToneIconTrash`, `ToneIconSend`, `ToneIconSearch`, `ToneIconSettings`, `ToneIconRefresh`, `ToneIconCopy`, `ToneIconCheck`, `ToneIconSparkles`, `ToneIconSunMoon`, `ToneIconLock`, `ToneIconMenu`, `ToneIconHeart`, `ToneIconBookmark`, `ToneIconFolder`, `ToneIconTerminal`, `ToneIconDownload`, `ToneIconUpload`, `ToneIconEye`, `ToneIconZap`, `ToneIconShield`, `ToneIconPlus`, `ToneIconArrowRight`, `ToneIconLayers`
- **Core UI & Visual Assets (`./primitives`)**: `ToneButton` (`variant="glass"`), `ToneCopyButton`, `ToneSegmentedControl` (`surface="glass"`), `ToneInput`, `ToneTextarea`, `ToneSelect`, `ToneCombobox`, `ToneCheckbox`, `ToneRadioGroup`, `ToneSwitch`, `ToneSlider`, `ToneOtpInput`, `ToneTagInput`, `ToneDatePicker`, `ToneTabs`, `ToneBreadcrumb`, `TonePagination`, `ToneCollapsible`, `ToneAccordion`, `ToneSidebarNav`, `ToneDensityToggle`, `ToneFontSizeControl`, `ToneStepper`, `ToneDialog`, `ToneConfirmDialog`, `ToneSheet`, `ToneDrawer`, `ToneCommandDialog`, `ToneDropdownMenu`, `TonePopover`, `ToneHoverCard`, `ToneContextMenu`, `ToneTooltipProvider`, `ToneTooltip`, `ToneAlert`, `ToneToaster`, `useToneToast`, `toneToast`, `ToneCard`, `ToneCardHeader`, `ToneCardTitle`, `ToneCardContent`, `ToneCardFooter`, `ToneKpiCard`, `ToneBadge`, `ToneAvatar` (Liquid Orb SVG), `ToneAvatarGroup`, `ToneProgress`, `ToneSkeleton`, `ToneRollingNumber`, `ToneDataTable`, `ToneTimeline`, `ToneFileDropzone`, `ToneTreeView`, `ToneCodeBlock`, `ToneEmptyIllustration`, `ToneEmptyState`, `ToneKbd`, `ToneSeparator`, `ToneThinkingShimmer`, `TonePromptComposer`, `ToneChatMessage`, `ToneToolTrace`, `ToneApprovalCard`
- **Mobile, Desktop & Glass Shells (`./extensions`)**: `ToneMobileHeader`, `ToneBottomTabBar` (`bar` & `floating`), `ToneFloatingDock`, `ToneActionSheet`, `ToneSwipeRow`, `TonePullRefresh`, `ToneDesktopTitlebar`
- **Patterns, Charts & AI Suite (`./extensions`)**: `ToneField`, `ToneFieldGroup`, `ToneSplitPane`, `ToneStatusView`, `ToneDateRangePicker`, `ToneFilterBar`, `ToneShortcutProvider`, `useToneShortcut`, `ToneShortcutSheet`, `ToneLineAreaChart`, `ToneSparkline`, `ToneDonutChart`, `ToneHeatmapGrid`, `ToneReasoningPanel`, `ToneCitationChip`, `ToneSourcesBar`, `ToneDiffViewer`, `ToneAgentTree`, `ToneTokenMeter`, `ToneAgentPlanCard`
- **CSS Utilities (`tokens.css`)**: `.tone-surface`, `.tone-card`, `.tone-glass`, `.tone-glass-clear`, `.tone-glass-elevated`, `.tone-glass-interactive`, `.tone-glass-btn`, `.tone-glass-pill-active`, `.tone-chrome-glass`, `.tone-chrome-glass-elevated`, `.tone-chrome-glass-bar`, `.tone-chrome-glass-footer`, `.tone-scroll-header`, `.tone-radius-inner`, `.tone-hairline`, `.tone-display-heading`, `.tone-tabular`, `.tone-wrap-phrase`, `.tone-focus`, `.tone-no-scrollbar`, `.tone-scroll-fade-r`, `.tone-touch-target`, `.tone-pt-safe`, `.tone-pb-safe`, `.tone-overscroll-contain`, `.tone-tap-highlight-none`, `.tone-press`, `.tone-pressable`, `.tone-hover-card`, `.tone-floating-bar`, `.tone-code-surface`, `.tone-drawer-handle`, `.tone-dropzone`, `.tone-seg-indicator`, `.tone-switch`, `.tone-switch-thumb`, `.tone-checkbox-path`, `.tone-popover-panel`, `.tone-tooltip-panel`, `.tone-toast-stack`, `.tone-toast`, `.tone-digit-window`, `.tone-digit-track`, `.tone-shimmer-text`, `.tone-stream-caret`, `.tone-skeleton`, `.tone-spinner`

---

## Step 4: Non-Negotiable UI, Liquid Glass, Motion & Copy Guardrails

1. **Neutral Content Planes & Liquid Glass Chrome Boundary**: Keep content cards (`ToneCard`), tables, inputs, and prose 100% opaque `#ffffff` / `#09090b` (`#111113` cards). Confine Liquid Glass strictly to floating bars, docks, tab bars, popovers, menus, dialogs, sheets, toasts, and `⌘K`. Never stack glass on glass, never use neon/rainbow borders, keep text-bearing glass on `regular`/`elevated`, and honor `prefers-reduced-transparency: reduce`.
2. **Monochrome CTA & Status Hygiene**: Keep `--tone-primary` solid monochrome (`#09090b` Light / `#fafafa` Dark). Use `--tone-danger-solid` (`#dc2626`) + `--tone-ink-on-danger` (`#ffffff`) for solid destructive buttons. Render table statuses borderless with `<ToneBadge variant="plain" dot />`, KPI figures in `--tone-font-sans` + `.tone-tabular`, and guard Enter-to-submit inputs with `e.nativeEvent.isComposing || e.keyCode === 229`.
3. **Portal Overlays & Clean Compositing**: Render modals, sheets, and popovers through `TonePortal` + `useDialogA11y` / `useFloatingPosition`. Never write `transition: all`, never lift cards on hover, never leave `filter: blur(0px)` on page containers, and open keyboard `⌘K` at `0ms`.
4. **Full-Height Polarity & Mobile Ergonomics**: Set `min-h-dvh`, `backgroundColor: "var(--tone-bg)"`, and `fontSize: "var(--tone-text-base)"` on root scenes. Add `.tone-touch-target` on small icon buttons, `.tone-pb-safe` on sticky mobile bars, `.tone-overscroll-contain` on scroll containers, and `.tone-no-scrollbar .tone-scroll-fade-r` on horizontal tab rails.
5. **Direct Product Copy**: Write concise, plain UI labels. Never put design-system jargon, parenthetical explanations, instructional fluff, or explanatory micro-subtitles beneath headings, KPIs, or switches. Micro-text is allowed only for live data, counts, statuses, timestamps, or validation errors.

---

## Step 5: Pre-Delivery Checklist

- Zero hardcoded `#hex`, `rgb()`, or Tailwind gray/blue color classes; every color comes from `--tone-*` tokens.
- Both Light (`#ffffff` canvas) and Dark (`#09090b` canvas, `#111113` cards with `--tone-specular-top`, `#dc2626` solid danger button) render with zero bottom white band.
- Verify `data-tone-font-size="13|14|15|16"`, all 5 `data-tone-*` theme attributes, and `prefers-reduced-motion: reduce`.
- Verify `1440px` desktop and `390px` mobile: zero horizontal overflow, bottom-sheet fallbacks on `ToneSelect`/`ToneDateRangePicker`, card fallback on `ToneDataTable`, `>= 44px` touch targets, and safe-area padding.
