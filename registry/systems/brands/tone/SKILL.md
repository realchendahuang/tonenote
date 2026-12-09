# Tone UI (`tone`, v12.0)

**Brand House Design System** built on proven open-source foundations: **Radix Colors `Sand` 12-step warm-neutral surfaces + Flexoki 600/400 ink-calibrated accents (90/9/1 restraint) + Modern Bilingual Sans (`Geist Variable` + `Tone CJK Sans`, 400/500/600 weights, 15px body) + Apple G² Continuous Squircle (`corner-shape: superellipse(1.68)`) & Concentric Radii + Shadow-Border & Dark 1px Specular Rim + Pure CSS Refined Floating Glass**. Zero WebGL2 snapshots, zero Radix UI dependency, zero Songti/Cal Sans, zero redundant explanatory copy.

> **Charter**: **简约不简单，克制不放肆** — Plain warm-neutral panels for layouts; pure CSS glass strictly for floating overlays; 90% neutral ground, 9% monochrome hierarchy, max 1% Flexoki brand accent; zero explanatory filler subtitles.

## Explore First

Start from the machine indexes and install only what you need:
- **Live System & Theme Studio**: `https://tonenote.chendahuang.com`
- **Registry Index**: `https://tonenote.chendahuang.com/r/tone/registry.json`
- **Compact AI Guide**: `https://tonenote.chendahuang.com/r/tone/llms.txt`
- **Component Manifest (L0–L4)**: `https://tonenote.chendahuang.com/r/tone/manifest.json`
- **Design Spec**: `DESIGN.md`
- **Design Tokens**: `tokens.css`
- **Remote MCP**: `https://tonenote.chendahuang.com/mcp` (`search_components`, `get_component_spec`, `get_design_tokens`, `audit_ui_compliance`)

## 5-Layer Architecture & On-Demand Installation

Tone UI ships **81 standalone atomic `ui/*.json` primitives**, **14 modular slices**, **10 business Blocks**, dynamic OKLCH/Flexoki theme overrides, and native token bridges:

```bash
# L0 · Radix Sand + Flexoki tokens, Apple G² corner-shape & Tailwind v4 bridge (always first)
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json

# Optional · Dynamic theme override (presets: terracotta|obsidian|cobalt|forest|indigo|crimson or #RRGGBB)
pnpm dlx shadcn@latest add "https://tonenote.chendahuang.com/r/tone/theme.json?accent=terracotta&tint=pure&radius=balanced&surface=glass"

# L1 · Atomic primitives on demand
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/button.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/card.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/dialog.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/input.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/segmented-control.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/tabs.json

# L2 / L3 / L4 · Modular Slices
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/glass.json      # L2: Pure CSS ToneGlass, ScrollHeader, ProgressiveBlur
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/shells.json     # L2: ToneAppShell, TonePageHeader, ToneSettingsSection
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/patterns.json   # L3: SaaS workbench suite
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/ai.json         # L3: AI Agent Studio suite
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/editorial.json  # L3: Portal & long-form prose suite
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/blocks.json     # L4: 10 business Blocks
```

Native token bridges:
- **SwiftUI**: `https://tonenote.chendahuang.com/r/tone/native/ToneTokens.swift`
- **Jetpack Compose**: `https://tonenote.chendahuang.com/r/tone/native/ToneTheme.kt`
- **WeChat Mini Program**: `https://tonenote.chendahuang.com/r/tone/native/tone.wxss`

## Non-Negotiable Rules

1. **Consume `--tone-*` tokens exclusively**: Ground (`--tone-bg`, `--tone-bg-surface`, `--tone-bg-subtle`), inks (`--tone-ink`, `--tone-ink-secondary`, `--tone-ink-muted`), monochrome primary (`--tone-primary`, `--tone-ink-on-primary`), 1% Flexoki accent (`--tone-accent`, `--tone-accent-solid`, `--tone-accent-soft`, `--tone-accent-ink`), borders (`--tone-border`, `--tone-shadow-border`, `--tone-specular-top`), and Apple G² geometry (`--tone-corner-shape`, `--tone-radius-concentric`).
2. **Zero redundant subtitles or filler copy**: Omit explanatory subtitles beneath headings and marketing puffery inside cards.
3. **Typography discipline**: Keep `--tone-font-sans` (`400 / 500 / 600`, `15px` base, `tabular-nums` for figures); never use serif/Songti in UI or `Cal Sans`.
4. **Interaction polish**: Width-locked button loading, tactile `active:scale-[0.98]`, double-ring `:focus-visible` (`--tone-shadow-focus`), explicit transitions (never `transition-all`), and full `prefers-reduced-motion` support.
