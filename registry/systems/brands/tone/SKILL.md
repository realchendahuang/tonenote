# Tone UI (`tone`, v12.0)

Opinionated single-standard spatial craft design system for `React 19 + Tailwind CSS v4 + @base-ui/react + lucide-react + motion/react` (zero Radix UI): opaque Zinc-aligned `#FFFFFF` / `#09090B`–`#1D1D22` paper content planes paired with neutral Apple Liquid Glass floating chrome (CSS `backdrop-filter` + 45° Fresnel rim by default, zero RGB chromatic dispersion, opt-in `optical="refraction"`), `Geist Variable` + `Geist Mono Variable` (`ss09` slashed-zero) + metric-calibrated `Tone CJK Sans`, and native token & glass bridges for SwiftUI (iOS 26 `.glassEffect()`), Jetpack Compose, and WeChat Mini Program.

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

Tone UI delivers a **production Web component suite** (79 standalone atomic `ui/*.json` primitives + 14 modular slices + 10 data-driven business Blocks) plus **native token & glass bridges** for iOS, Android, and WeChat Mini Program:

```bash
# L0 · Base tokens + Tailwind v4 bridge (always first)
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json

# L1 · Install individual atomic UI primitives on demand (79 available)
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/button.json
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/split-button.json
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/inline-edit.json
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/time-picker.json
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/tree-select.json
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/callout.json
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/toc.json
# Also: progress-ring, lightbox, mention-input, color-picker, rating, carousel, avatar, empty-state

# L0 / L2 / L3 / L4 · 14 Modular Slices
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/icons.json       # L0: 1.5px ToneIcon + 24 animated icons
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/glass.json       # L2: Neutral Liquid Glass & ToneProgressiveBlur
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/fluid.json       # L2: FluidTray, DynamicPill, SelectionToolbar
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/shells.json      # L2: ToneAppShell, TonePageHeader, ToneSettingsSection
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/mobile.json      # L2: Mobile & desktop glass shells
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/patterns.json    # L3: SaaS workbench (Inspector, MasterDetail, Kanban, FilterBar, RBAC, Billing)
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/ai.json          # L3: AI Agent Studio (ArtifactCanvas, ChatThread, ToolCallCard, AgentGraph, DiffViewer)
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/ai-stream.json   # L3: Streamdown streaming Markdown & InlineReview
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/charts.json      # L3: 8-step + colorblind-safe SVG charts (Line/Bar/Combo/Heatmap/Funnel/Gauge)
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/data-grid.json   # L3: TanStack 2,000+ row virtualized data grid
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/editorial.json   # L3: Brand portal & knowledge suite (Hero, SlashMenu, AnnotationThread, BookmarkCard)
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/blocks.json      # L4: 10 data-driven production business Blocks

# Complete core suite or full pack pull
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/all.json
npx @tonenote/cli pull tone --cjk
```

Native token & glass bridges:
- **SwiftUI (iOS 26 `.glassEffect()` + 4-tier `ToneGlassClarity`)**: `https://tonenote.chendahuang.com/r/tone/native/ToneTokens.swift`
- **Jetpack Compose (Material 3 + `ToneGlassClarity` + `reduceTransparency` + Android 12+ `RenderEffect`/Haze reference)**: `https://tonenote.chendahuang.com/r/tone/native/ToneTheme.kt`
- **WeChat Mini Program (WXSS + `@supports` glass + solid opt-out)**: `https://tonenote.chendahuang.com/r/tone/native/tone.wxss`

## Core Tokens (`tokens.css`)

Consume `--tone-*` variables exclusively—never hardcode literal colors:

| Role | Tokens | Light | Dark |
| :--- | :--- | :--- | :--- |
| Surface | `--tone-bg` / `--tone-bg-recessed` / `--tone-bg-sidebar` | `#ffffff` / `#f4f4f5` / `#fafafa` | `#09090b` / `#0c0c0f` / `#111114` |
| Card & Popover | `--tone-bg-card` / `--tone-bg-popover` / `--tone-bg-muted` | `#ffffff` / `#ffffff` / `#f4f4f5` | `#131316` / `#1d1d22` / `#27272a` |
| Ink | `--tone-ink` / `--tone-ink-secondary` / `--tone-ink-muted` | `#09090b` / `#3f3f46` / `#52525b` | `#fafafa` / `#d4d4d8` / `#a1a1aa` |
| Primary | `--tone-primary` / `--tone-ink-on-primary` | `#09090b` / `#ffffff` | `#fafafa` / `#09090b` |
| Accent | `--tone-accent` / `--tone-accent-solid` / `--tone-accent-ink` / `--tone-ink-on-accent` | `#0b7fff` / `#0066dd` / `#0066dd` / `#ffffff` | `#4099ff` / `#4099ff` / `#7dc0ff` / `#09090b` |
| Border | `--tone-border` / `--tone-border-strong` / `--tone-specular-top` | `#e4e4e7` / `#d4d4d8` / top highlight | `rgba(255,255,255,.10/.18)` / top highlight |
| Status | `--tone-danger-solid` / `--tone-ink-on-danger` / `--tone-success-ink` | `#dc2626` / `#ffffff` / `#15803d` | `#dc2626` / `#ffffff` / `#6ee7b7` |
| Radii | `--tone-radius-xs` .. `--tone-radius-2xl` / `--tone-radius-concentric` | `4/6/8/10/12/16px` / nested auto | Same |
| Type | `--tone-font-sans` / `--tone-font-mono` / `--tone-font-kbd` | `Geist Variable` + `Tone CJK Sans` / `Geist Mono Variable` (`ss09`) | Same |

## Ergonomic Attributes (Single Standard)

| Attribute | Values | Purpose |
| :--- | :--- | :--- |
| `data-tone-font-size` | `13` · `14` · `15` · `16` (`compact` · `comfortable` · `large`) | Local UI text scale (`10px` `2xs` floor + `20px` `xl-plus` rung) |
| `data-tone-density` | `compact` | Tighter table/control spacing |
| `data-tone-surface` | `solid` | Explicit opaque-chrome accessibility opt-out |
| `data-tone-motion` | `fluid` · `crisp` · `instant` | Global transition cadence |

## Guardrails

1. **Opaque Paper Content, Neutral Glass Chrome**: Keep cards, tables, forms, prose, and code 100% opaque. Use Liquid Glass only for floating bars, docks, dialogs, sheets, popovers, and toasts. Default glass is neutral (zero RGB chromatic dispersion); use `optical="refraction"` only for isolated desktop hero/pill chrome. Never nest glass on glass.
2. **Monochrome Primary & Calibrated Accent**: Keep `--tone-primary` monochrome; use `--tone-accent-ink` for accent text on light/dark paper, `--tone-accent-solid` + `--tone-ink-on-accent` for solid accent fills, and `--tone-danger-solid` + `--tone-ink-on-danger` for destructive buttons.
3. **Geist + CJK Discipline & 1.5px Icons**: Use `--tone-font-sans` + `.tone-tabular` + `formatToneNumber` for KPIs (never `font-mono` or serif), align UI icons to `ToneIcon` (`1.5px` + `absoluteStrokeWidth`), and guard every Enter-to-submit input with IME composition checks.
4. **Clean Motion & Mobile Fallbacks**: Render overlays via `TonePortal`, never use `transition-all`, open `⌘K` at `0ms`, respect `prefers-reduced-motion` / `prefers-reduced-transparency` / `prefers-contrast: more`, set `min-h-dvh` + `var(--tone-bg)` on root views, and rely on bottom `ToneSheet` pickers and card-view tables below `768px`.
5. **Concise Product Copy**: Keep application UI labels direct and plain—no design-system jargon or explanatory filler subtitles.
