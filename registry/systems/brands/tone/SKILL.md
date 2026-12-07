# Tone UI (`tone`, v12.0)

**Physical WebGL2 Liquid Glass + Razor-Clean Architectural Neutral Studio** design system for `React 19 + Tailwind CSS v4 + @base-ui/react + lucide-react + motion/react` (zero Radix UI): monochrome studio ground (`#fbfbfc` / `#ececee` / `#ffffff` Light and `#08090a` / `#121315` / `#0d0e10` Dark, 1px hairline rails, radial-faded 40px `.tone-optical-grid`, 4-slice `.tone-edge-blur-top`/`.tone-edge-blur-bottom`) paired with a singleton idle-`0-rAF` WebGL2 liquid optical engine (`clear`, `tinted`, `card`, `dialog`, `pill` presets, `ToneLiquidPopup`, `cursorLight` 40% rim lean, `MIRROR`, `GLOW`, `PULL`, `COHESION`, underdamped liquid drop springs, clean optical `dispersion = 0.12`) and full-screen optical waves (`toneSweepPage`, `toneGatherPage`, `tonePullPage`), Apple-calibrated soft control tracks (`#c6c5c9` / `#34353b` + `#3291ff`) with pure-white-pill-to-magnifying-droplet controls (`ToneSlider`, drag/flick `ToneSwitch`, domed WebGL2 `ToneCheckbox`, single-body `ToneButtonGroup`, `ToneInput surface="glass"`, `384×96px` monochrome `ToneSlideToConfirm`), `Geist Variable` + `Geist Mono Variable` (`ss09`) + metric-calibrated `Tone CJK Sans`, and native bridges for SwiftUI (iOS 26 `.glassEffect()`), Jetpack Compose, and WeChat Mini Program.

> **Golden Rule**: **Glass on controls, overlays & focal media cards; plain razor-clean neutral panels for layouts.** Zero pastel gradient fog, zero fake CSS rainbow borders, zero milky blur-card spam.

## Explore First

Do not load full source files upfront. Start from the machine indexes and install only the layer you need:
- **Homepage**: `https://tonenote.chendahuang.com`
- **Registry Index**: `https://tonenote.chendahuang.com/r/tone/registry.json`
- **Compact AI Guide**: `https://tonenote.chendahuang.com/r/tone/llms.txt`
- **Component Manifest (L0–L4)**: `https://tonenote.chendahuang.com/r/tone/manifest.json`
- **Design Spec**: `DESIGN.md`
- **Design Tokens**: `tokens.css`
- **Remote MCP**: `https://tonenote.chendahuang.com/mcp` (`search_components`, `get_component_spec`, `get_design_tokens`, `audit_ui_compliance`)

## 5-Layer Architecture & On-Demand Installation

Tone UI delivers a **production Web component suite** (81 standalone atomic `ui/*.json` primitives + 15 modular slices + 10 data-driven business Blocks) plus **native Liquid Glass & studio token bridges** for iOS, Android, and WeChat Mini Program:

```bash
# L0 · Architectural studio tokens, .tone-stage, .tone-optical-grid & Tailwind v4 bridge (always first)
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json

# L1 · Install individual atomic UI primitives on demand (81 available; WebGL2 controls auto-resolve glass.json)
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/button.json
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/card.json
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/dialog.json
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/switch.json
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/slider.json
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/segmented-control.json
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/tabs.json
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/arc-slider.json
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/preset-tile.json
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/callout.json
# Also: split-button, inline-edit, time-picker, progress-ring, tree-select, lightbox, mention-input, color-picker, toc, rating, carousel, avatar, empty-state

# L0 / L2 / L3 / L4 · Modular Slices
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/icons.json      # L0: 1.5px ToneIcon + 24 animated icons
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/glass.json      # L2: Singleton idle-0-rAF WebGL2 engine, ToneLiquidLayer/Popup/Checkbox, toneSweepPage/toneGatherPage, ToneSlideToConfirm (384x96 hero), ToneGlass
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/fluid.json      # L2: FluidTray, DynamicPill, SelectionToolbar
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/shells.json     # L2: ToneAppShell, TonePageHeader, ToneSettingsSection
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/mobile.json     # L2: Mobile & desktop shells
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/patterns.json   # L3: SaaS workbench (Inspector, MasterDetail, Kanban, FilterBar, RBAC, Billing)
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/ai.json         # L3: AI Agent Studio (ArtifactCanvas, ChatThread, ToolCallCard, AgentGraph, DiffViewer)
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/ai-stream.json  # L3: Streamdown streaming Markdown & InlineReview
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/charts.json     # L3: 8-step + colorblind-safe SVG charts (Line/Bar/Combo/Heatmap/Funnel/Gauge)
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/data-grid.json  # L3: TanStack 2,000+ row virtualized data grid
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/editorial.json  # L3: Brand portal & knowledge suite (Hero, SlashMenu, AnnotationThread, BookmarkCard)
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/blocks.json     # L4: 10 data-driven production business Blocks

# Complete suite or full pack pull (glass-liquid.json stays available as a lightweight re-export to glass.json)
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/all.json
npx @tonenote/cli pull tone --cjk
```

Native optical & studio bridges:
- **SwiftUI (iOS 26 `.glassEffect()` + `ToneLiquidPreset` + `ToneStageBackground`)**: `https://tonenote.chendahuang.com/r/tone/native/ToneTokens.swift`
- **Jetpack Compose (Material 3 + `ToneLiquidPreset` + `toneStageSurface` + `reduceTransparency` + Android 12+ `RenderEffect`/Haze)**: `https://tonenote.chendahuang.com/r/tone/native/ToneTheme.kt`
- **WeChat Mini Program (WXSS + `.tone-stage` / `.tone-optical-grid` + achromatic `@supports` glass + solid opt-out)**: `https://tonenote.chendahuang.com/r/tone/native/tone.wxss`

## Core Tokens (`tokens.css`)

Consume `--tone-*` variables and `.tone-stage` / `.tone-optical-grid` / `.tone-arch-rail` classes exclusively—never hardcode literal colors:

| Role | Tokens | Light | Dark |
| :--- | :--- | :--- | :--- |
| Studio Ground & Stage | `--tone-bg` / `--tone-bg-stage` / `--tone-bg-surface` / `--tone-bg-subtle` | `#fbfbfc` / `#ececee` / `#ffffff` / `#f3f3f5` | `#08090a` / `#121315` / `#0d0e10` / `#131416` |
| Rails & Optical Grid | `--tone-rail` / `--tone-rivet` / `--tone-optical-grid-line` | `rgba(10,20,40,.075)` / `rgba(10,20,40,.18)` / `rgba(0,0,0,.1)` | `rgba(220,230,255,.08)` / `rgba(220,230,255,.22)` / `rgba(255,255,255,.1)` |
| Apple-Calibrated Controls | `--tone-switch-track` / `--tone-control-accent` | `#c6c5c9` / `#3291ff` | `#34353b` / `#3291ff` |
| Optical Glass Fallbacks | `--tone-glass-bg` / `--tone-glass-vessel-bg` / `--tone-glass-floating-bg` / `--tone-glass-card-shadow` / `--tone-glass-dialog-shadow` | Pure achromatic translucent fill + soft ambient shadows | Obsidian achromatic fill + deep elevation shadows |
| Ink | `--tone-ink` / `--tone-ink-secondary` / `--tone-ink-muted` | `#09090b` / `#3f3f46` / `#52525b` | `#fafafa` / `#e0e0e6` / `#b0b0ba` |
| Primary & Accent | `--tone-primary` / `--tone-ink-on-primary` / `--tone-accent` / `--tone-accent-solid` / `--tone-accent-ink` | `#09090b` / `#ffffff` · `#0b7fff` / `#0066dd` / `#0066dd` | `#fafafa` / `#09090b` · `#4099ff` / `#4099ff` / `#7dc0ff` |
| Status | `--tone-danger-solid` / `--tone-ink-on-danger` / `--tone-success-ink` | `#dc2626` / `#ffffff` / `#15803d` | `#dc2626` / `#ffffff` / `#6ee7b7` |
| Radii & Type | `--tone-radius-xs` .. `--tone-radius-3xl` / `--tone-radius-concentric` / `--tone-font-sans` / `--tone-font-mono` / `--tone-font-kbd` | `4`–`24px` · `Geist Variable` + `Tone CJK Sans` / `Geist Mono Variable` (`ss09`) | Same |

## Ergonomic Attributes

| Attribute | Values | Purpose |
| :--- | :--- | :--- |
| `data-tone-font-size` | `13` · `14` · `15` · `16` (`compact` · `comfortable` · `large`) | Local UI text scale (`10px` `2xs` floor + `20px` `xl-plus` rung) |
| `data-tone-density` | `compact` · `dense` · `spacious` | Table and control spacing rhythm |
| `data-tone-surface` | `solid` | Accessible opaque surface opt-out across all glass overlays & controls |
| `data-tone-motion` | `fluid` · `crisp` · `instant` | Global transition cadence |

## Guardrails

1. **Glass Discipline (Zero Gradient Fog, Zero Blur-Card Spam)**:
   - Use pure monochrome `--tone-bg` (`#fbfbfc` / `#08090a`), `.tone-stage` (`#ececee` / `#121315`), 1px `.tone-arch-rail` borders, and `.tone-optical-grid` behind clear WebGL2 glass; never paint pastel multi-orb backgrounds or CSS rainbow prism rims.
   - Apply physical WebGL2 Liquid Glass (`ToneLiquidLayer` presets `clear` / `tinted` / `card` / `dialog` / `pill` + `ToneLiquidPopup`) to interactive controls (`ToneSwitch`, `ToneSlider`, domed `ToneCheckbox`, `ToneSegmentedControl`, `ToneTabs`, `ToneSlideToConfirm`, `ToneButton`, single-body `ToneButtonGroup`, `ToneInput surface="glass"`, `ToneSelect`), sculptural `rounded-[38px]`/`30px` dialogs & `⌘K` overlays (with `ToneDialogAction`), `ToneToaster` (arrival ripple via `toneGatherPage`), and explicit focal `<ToneCard variant="glass">`; keep regular cards, tables, sidebars, inputs, and code blocks crisp architectural neutral.
   - Mount `<ToneLiquidLayer>` as the first child of an `overflow-visible` `data-tone-glass-host` container so WebGL2 swell and ambient shadows never clip, mark floating backdrops/popups with `data-tone-glass-skip=""` to avoid self-snapshotting dark scrims, and mark interactive rows/dialog actions with `data-tone-glass-item=""` / `data-tone-glass-pick=""`.
2. **Legibility, Contrast & Calibrated Accent**: Maintain WCAG AA+ contrast in both Light and Dark modes; use `--tone-switch-track` (`#c6c5c9`/`#34353b`) + `--tone-control-accent` (`#3291ff`) for controls, `--tone-accent-ink` for accent text, `--tone-accent-solid` + `--tone-ink-on-accent` for solid accent fills, and `--tone-danger-solid` + `--tone-ink-on-danger` for destructive buttons.
3. **Geist + CJK Discipline & 1.5px Icons**: Use `--tone-font-sans` + `.tone-tabular` + `formatToneNumber` for KPIs (never `font-mono` or serif), align UI icons to `ToneIcon` (`1.5px` + `absoluteStrokeWidth`), and guard every Enter-to-submit input with IME composition checks.
4. **Clean Motion, Idle `0-rAF` & Mobile Fallbacks**: Render overlays via `TonePortal`, never use `transition-all`, open `⌘K` at `0ms`, respect `prefers-reduced-motion` / `prefers-reduced-transparency` / `prefers-contrast: more`, set `min-h-dvh` on root views, and rely on bottom Liquid Glass `ToneSheet` pickers and card-view tables below `768px`.
5. **Concise Product Copy**: Keep application UI labels direct and plain—no design-system jargon or explanatory filler subtitles.
