# Tone UI (`tone`, v12.0)

Cross-platform design system built on `React 19 + Tailwind CSS v4 + @base-ui/react + lucide-react + motion/react` (zero Radix UI): opaque `#FFFFFF` / `#09090B` content planes paired with zero-config Liquid Glass floating chrome.

## Explore First

Do not load full source files upfront. Start from the indexes and fetch only what the task needs:
- **Registry Index**: `https://tonenote.chendahuang.com/r/tone/llms.txt`
- **Component Manifest**: `https://tonenote.chendahuang.com/r/tone/manifest.json`
- **Design Spec**: `DESIGN.md`
- **Design Tokens**: `tokens.css`
- **Remote MCP**: `https://tonenote.chendahuang.com/mcp` (`search_components`, `get_component_spec`, `get_design_tokens`)

## Install & Native Exports

```bash
# Full core suite
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/all.json

# On-demand modular slices
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/glass.json       # Liquid Glass & ToneProgressiveBlur
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/avatar.json      # SVG Avatars
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/empty-state.json # SVG Empty States
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/icons.json       # 1.5px ToneIcon + 24 animated icons
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/charts.json      # 8-step SVG charts
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/mobile.json      # Mobile & desktop shells
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/ai.json          # AI workbench suite
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/fluid.json       # Fluid tray, pill & toolbar
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/editorial.json   # Brand & portal primitives
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/ai-stream.json   # Streamdown Markdown & inline review
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/data-grid.json   # TanStack virtualized data grid
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/blocks.json      # 5 business blocks

# Full pack pull
npx @tonenote/cli pull tone --cjk
```

Native token exports:
- **SwiftUI**: `https://tonenote.chendahuang.com/r/tone/native/ToneTokens.swift`
- **Jetpack Compose**: `https://tonenote.chendahuang.com/r/tone/native/ToneTheme.kt`
- **WeChat Mini Program**: `https://tonenote.chendahuang.com/r/tone/native/tone.wxss`

## Core Tokens (`tokens.css`)

Consume `--tone-*` variables exclusively—never hardcode literal colors:

| Role | Tokens | Light | Dark |
| :--- | :--- | :--- | :--- |
| Surface | `--tone-bg` / `--tone-bg-card` / `--tone-bg-subtle` | `#ffffff` / `#ffffff` / `#fafafa` | `#09090b` / `#111113` / `#141416` |
| Ink | `--tone-ink` / `--tone-ink-secondary` / `--tone-ink-muted` | `#09090b` / `#3f3f46` / `#52525b` | `#fafafa` / `#d4d4d8` / `#a1a1aa` |
| Primary | `--tone-primary` / `--tone-ink-on-primary` | `#09090b` / `#ffffff` | `#fafafa` / `#09090b` |
| Accent | `--tone-accent` / `--tone-accent-ink` / `--tone-ring` | `#0b7fff` / `#0066dd` / `rgba(11,127,255,.28)` | `#4099ff` / `#7dc0ff` / `rgba(64,153,255,.35)` |
| Border | `--tone-border` / `--tone-border-strong` / `--tone-specular-top` | `#e4e4e7` / `#d4d4d8` / top highlight | `rgba(255,255,255,.10/.18)` / top highlight |
| Status | `--tone-danger-solid` / `--tone-ink-on-danger` / `--tone-success-ink` | `#dc2626` / `#ffffff` / `#15803d` | `#dc2626` / `#ffffff` / `#6ee7b7` |
| Type | `--tone-font-sans` / `--tone-font-mono` / `--tone-text-base` | Inter Variable + CJK sans / `14px` | Same |

## Ergonomic Attributes

| Attribute | Values | Purpose |
| :--- | :--- | :--- |
| `data-tone-font-size` | `13` · `14` · `15` · `16` | Local UI text scale |
| `data-tone-density` | `compact` | Tighter table/control spacing |
| `data-tone-surface` | `solid` | Opt out of glass on chrome |
| `data-tone-glass-clarity` | `clear` · `regular` · `frosted` · `tinted` | Glass blur/opacity preset |

## Guardrails

1. **Opaque Content, Glass Chrome**: Keep cards, tables, forms, prose, and code 100% opaque (`#ffffff` / `#09090b`). Use Liquid Glass only for floating bars, docks, dialogs, sheets, popovers, and toasts. Never nest glass on glass.
2. **Monochrome Primary & 1.5px Icons**: Keep `--tone-primary` monochrome, use `--tone-danger-solid` for destructive buttons, align icons to `1.5px` `absoluteStrokeWidth`, and use `.tone-tabular` for numbers.
3. **Clean Motion & Overlays**: Render overlays via `TonePortal`, never use `transition: all`, open keyboard `⌘K` at `0ms`, and guard Enter-to-submit with IME composition checks.
4. **Full-Height & Mobile Ready**: Set `min-h-dvh` + `var(--tone-bg)` on root views; rely on automatic bottom-sheet pickers and card-view tables below `768px`.
5. **Concise Copy**: Keep UI labels direct and plain—no design-system jargon or explanatory filler subtitles.
