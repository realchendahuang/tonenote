<div align="center">

<a href="https://tonenote.chendahuang.com/en">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./apps/web/public/logo-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./apps/web/public/logo.svg" />
    <img src="./apps/web/public/logo.svg" width="68" height="68" alt="Tone UI Brand Mark" />
  </picture>
</a>

# Tone UI

**Open-Source Brand House Design System · Simple, not simplistic; restrained, not loud**

*Radix Sand × Flexoki 90/9/1 · Apple G² Continuous Corners · Base UI + Tailwind CSS v4 · W3C DTCG & Remote MCP*

**English** · [简体中文](./README.zh-CN.md) · [Live Site](https://tonenote.chendahuang.com/en) · [Design System (39 Specs)](https://tonenote.chendahuang.com/en/system) · [Components (189 Demos)](https://tonenote.chendahuang.com/en/components) · [Master Spec](./docs/05-brand-design-system-spec.md)

<p>
  <a href="https://github.com/realchendahuang/tonenote/actions/workflows/ci.yml">
    <img src="https://github.com/realchendahuang/tonenote/actions/workflows/ci.yml/badge.svg" alt="CI" />
  </a>
  <a href="https://tonenote.chendahuang.com/en">
    <img src="https://img.shields.io/badge/Docs-tonenote.chendahuang.com-bc5215?style=flat-square" alt="Live Documentation" />
  </a>
  <a href="./CHANGELOG.md">
    <img src="https://img.shields.io/badge/Version-v12.0-1a1a17?style=flat-square" alt="Version v12.0" />
  </a>
  <a href="https://tonenote.chendahuang.com/en/components">
    <img src="https://img.shields.io/badge/Stack-React%2019%20%C2%B7%20Tailwind%20v4%20%C2%B7%20Base%20UI-4e4d49?style=flat-square" alt="React 19 · Tailwind v4 · Base UI" />
  </a>
  <a href="https://github.com/realchendahuang/tonenote/stargazers">
    <img src="https://img.shields.io/github/stars/realchendahuang/tonenote?style=flat-square&color=bc5215" alt="GitHub Stars" />
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/github/license/realchendahuang/tonenote?style=flat-square&color=1a1a17" alt="MIT License" />
  </a>
</p>

<a href="https://tonenote.chendahuang.com/en">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-overview-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-overview-light.png" />
    <img src="./docs/assets/preview-overview-light.png" alt="Tone UI Overview" width="100%" />
  </picture>
</a>

</div>

---

**Tone UI (`TN-BRAND-111`, v12.0)** is an open-source Brand House Design System built for modern Web, desktop, and AI-native applications on **`React 19 + Tailwind CSS v4 + @base-ui/react + lucide-react + motion/react`** (zero Radix UI, zero WebGL2 DOM-snapshot bloat).

Grounded in **90% Radix Sand warm-neutral architectural surfaces + 9% monochrome ink hierarchy + 1% Flexoki / OKLCH brand accent**, Tone UI ships from a single source of truth to **shadcn/ui v3 Registry**, **W3C DTCG 2025.10**, **Figma Variables JSON**, **SwiftUI / Jetpack Compose / WeChat Mini Program native bridges**, and a **Streamable HTTP Remote MCP** server with RFC 2119 compliance auditing.

---

## Preview

| Light Mode (`#FDFDFC` Radix Sand) | Dark Mode (`#111110` Warm Charcoal) |
| :---: | :---: |
| ![Tone UI Overview Light](./docs/assets/preview-overview-light.png) | ![Tone UI Overview Dark](./docs/assets/preview-overview-dark.png) |
| *Interactive Overview & Overlay Glass* | *Warm Dark Ground + 1px Top Specular Catchlight* |
| ![Design System Spec Light](./docs/assets/preview-system-light.png) | ![Design System Spec Dark](./docs/assets/preview-system-dark.png) |
| *Design System (`/system`) · 5 Groups, 39 Single-Topic Specs* | *Live OKLCH Accent Switcher & Surface Layer Anatomy* |
| ![Components Workbench Light](./docs/assets/preview-components-light.png) | ![Components Workbench Dark](./docs/assets/preview-components-dark.png) |
| *Component Workbench (`/components`) · 189 Live Demos* | *110 Atomic Primitives · 14 Modular Slices · 10 Production Blocks* |

---

## Core Philosophy & Five Signatures

> **Charter**: *Plain architectural neutral panels for layouts; pure CSS refined glass strictly for overlays; 90/9/1 Radix Sand × Flexoki color restraint; zero redundant explanatory copy.*

1. **90/9/1 Radix Sand × Flexoki Palette + Dynamic OKLCH Engine**
   - Warm-neutral grounds (`#fdfdfc` / `#ffffff` Light, `#111110` / `#151514` Dark) paired with **6 hand-calibrated WCAG 2.1 AA presets** (`terracotta`, `obsidian`, `cobalt`, `forest`, `indigo`, `crimson`), plus real-time OKLCH derivation for any custom `#RRGGBB` across 11 light/dark semantic tokens.
2. **Apple G² Continuous Curvature & Concentric Radii Law**
   - Rectangular panels, interactive controls, and the letter-agnostic Brand House emblem default to `corner-shape: superellipse(1.75)` (with cross-browser exact Bézier fallback `getAppleSquirclePath`), locking a 5-step radius ladder (`6 / 10 / 16 / 22 / 9999px`) and concentric nesting `R_inner = max(2px, R_outer - pad)`. Pills, switches, and avatars preserve pure `round` arcs.
3. **Three-Tier Density, Overlay-Only Pure CSS Glass & 5-Layer Resilience**
   - Container-scoped `[data-tone-density="compact" | "default" | "spacious"]` controls height, spacing, and rhythm alongside 6 responsive breakpoints and an 8-tier Z-index system.
   - Layout panels stay solid with zero blur (Light Shadow-Border + Dark `1px` top specular catchlight); 4-tier pure CSS glass (`Substrate / Vessel / Lens / Floating`) is strictly confined to overlays, with automatic degradation for `data-tone-surface="solid"`, `prefers-reduced-motion`, `prefers-reduced-transparency`, `prefers-contrast: more`, `forced-colors`, and `@media print`.
4. **Modern Bilingual Sans Typography, Spatial Transitions & Tactile Micro-Craft**
   - `Geist Variable` + `Tone CJK Sans` (`size-adjust: 95.5%` optical harmony, `1.62 EN` / `1.76–1.82 ZH` leading, zero blocking CJK webfonts, serif & `Cal Sans` banned) + `Geist Mono Variable` (`ss09` slashed zero), locked to `400 / 500 / 600` weights and `15px` default body (supporting `data-tone-font-size="13|14|15|16"`).
   - Width-locked anti-jitter Loading buttons, double-ring `:focus-visible`, spatial route transitions (`TonePageTransition` + View Transitions API: `180ms / 120ms`, `0px` sibling / `14px` hierarchical travel), CJK IME `isComposing` guards, `formatToneNumber`, and opt-in Web Audio micro-acoustics.
5. **Human + AI-Native Dual-Track Delivery**
   - **For Humans**: 5 groups, **40 interactive single-topic specifications** at [System (`/en/system`)](https://tonenote.chendahuang.com/en/system) and **189 live demos** at [Components (`/en/components`)](https://tonenote.chendahuang.com/en/components) — all **470 pages prerendered as pure static HTML** (zero Worker, zero SSR).
   - **For AI Agents**: Live-Synced Global Agent Skill (`/.well-known/skills/index.json` + `/skill/install.sh` via ETag), standalone offline 17-rule `tone.mjs` CLI (`sync`, `init`, `doc`, `theme`, `audit`), AST-generated `/r/tone/registry.json`, `/r/tone/manifest.json`, `/r/tone/llms.txt`, `/r/tone/docs/<name>.md`, `/r/tone/audit-rules.json`, `/packs/tone/SKILL.md`, `/packs/tone/DESIGN.md`, `/packs/tone/tone-sdk.js`, `/r/tone/catalog.json`, `/r/tone/a2ui-catalog.json`, W3C DTCG `tokens.json`, and `figma-variables.json`.

---

## L0–L4 Five-Layer Architecture

| Layer | Role | Registry Artifacts | Highlights |
| :--- | :--- | :--- | :--- |
| **L0 · Foundations** | Architectural neutral canvas, OKLCH tokens, density, typography, icons & motion | `base.json`, `theme.json`, `utils.json`, `portal.json`, `format.json`, `motion.json`, `icons.json` | Radix Sand + Flexoki semantic tokens, 3-tier Density, Geist + Tone CJK, `ToneIcon` (1.5px stroke + 24 animated icons + 32 cross-platform mappings), Web Audio micro-acoustics |
| **L1 · Atomic Primitives** | Zero-Radix, zero-WebGL2 Base UI primitives | **110 atomic `ui/*.json`** + `avatar.json`, `empty-state.json` | `ToneButton` (width-locked Loading + `primary`/`accent`/`glass`), `ToneSwitch`, `ToneSlider`, `ToneCheckbox`, `ToneSegmentedControl`, `ToneTabs`, `ToneDialog`, `ToneCommandDialog`, `ToneSelect`, `ToneCard`, `TonePageTransition`, `ToneTreeView`, `ToneFileDropzone`, `ToneRichTextEditor`, `ToneWheelPicker` |
| **L2 · Refined Glass & Shells** | Pure CSS overlay glass, fluid chrome & cross-platform shells | `glass.json`, `fluid.json`, `shells.json`, `mobile.json` | `ToneGlass`, `ToneGlassPill`, `ToneProgressiveBlur`, `ToneScrollHeader`, `ToneSlideToConfirm`, `ToneActionButton`, `ToneAppShell`, `ToneBottomTabBar`, `ToneFloatingDock` |
| **L3 · Vertical Domain Kits** | Four production vertical kits | `patterns.json`, `ai.json`, `ai-stream.json`, `charts.json`, `data-grid.json`, `editorial.json` | SaaS workbench kits, AI Agent Studio (`ArtifactCanvas`, `ChatThread`, `ToolCallCard`, `DiffViewer`, `StreamMarkdown`), colorblind-safe SVG charts, TanStack virtualized grid, editorial & portal kits |
| **L4 · Production Blocks** | End-to-end application page templates | `blocks.json` (**10 Blocks**) | `ToneAuthGlassBlock`, `ToneSettingsWorkspaceBlock`, `ToneAiWorkspaceBlock`, `ToneAnalyticsDashboardBlock`, `ToneEditorialPortalBlock`, `ToneAgentStudioBlock`, `ToneIssueWorkspaceBlock`, `ToneBillingTeamBlock`, `ToneOnboardingWizardBlock`, `ToneKnowledgeDocsBlock` |

---

## Quick Start

### 1. shadcn/ui v3 Registry (Recommended for Web)

```bash
# 1) Install L0 architectural neutral canvas tokens (Radix Sand, Density, Breakpoints, Apple G² & Tailwind v4 bridge)
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json

# 2) Optional: pull a curated static OKLCH preset (or generate any #RRGGBB offline via `tone.mjs theme`)
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/themes/terracotta.json

# 3) Install any individual L1 atomic primitive (writes to src/components/ui/*.tsx)
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/button.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/segmented-control.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/switch.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/dialog.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/page-transition.json

# 4) Install L2–L4 modular slices on demand
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/glass.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/shells.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/ai.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/blocks.json
```

Configure the `@tone` registry namespace in `components.json` to install via `@tone/<name>`:

```json
{
  "registries": {
    "@tone": "https://tonenote.chendahuang.com/r/tone/{name}.json"
  }
}
```

### 2. Native Token Bridges (SwiftUI / Jetpack Compose / WeChat Mini Program)

```bash
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTokens.swift -o ToneTokens.swift
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTheme.kt -o ToneTheme.kt
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/tone.wxss -o tone.wxss
```

### 3. Live-Sync Agent Skill (Pure-Static SSOT), Offline Audit & W3C DTCG

Install the official global Agent Skill once — it stays permanently synced with `https://tonenote.chendahuang.com` via HTTP `ETag` (`304 Not Modified`), fetches AST-verified component source on demand, generates custom OKLCH themes locally, and runs all 17 RFC 2119 compliance rules 100% offline before delivery:

```bash
# One-line universal installer (Antigravity / Claude Code / Cursor / Codex / ~/.agents/skills)
curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh

# Or via Agent Skills discovery (/.well-known/skills/index.json)
npx skills add https://tonenote.chendahuang.com

# Or via @tonenote/cli
npx @tonenote/cli skill install --global
```

- **Agent Skills Discovery**: [`/.well-known/skills/index.json`](https://tonenote.chendahuang.com/.well-known/skills/index.json) · [`/skill/install.sh`](https://tonenote.chendahuang.com/skill/install.sh)
- **Offline 17-Rule Compliance Catalog (`TONE-001`–`TONE-017`)**: [`/r/tone/audit-rules.json`](https://tonenote.chendahuang.com/r/tone/audit-rules.json) · `node ~/.agents/skills/tone-ui/scripts/tone.mjs audit src/`
- **Compact AI Index & Skill Pack**: [`/r/tone/llms.txt`](https://tonenote.chendahuang.com/r/tone/llms.txt) · [`/r/tone/manifest.json`](https://tonenote.chendahuang.com/r/tone/manifest.json) · [`/packs/tone/SKILL.md`](https://tonenote.chendahuang.com/packs/tone/SKILL.md) · [`/packs/tone/DESIGN.md`](https://tonenote.chendahuang.com/packs/tone/DESIGN.md)
- **Headless SDK & Generative UI**: [`/packs/tone/tone-sdk.js`](https://tonenote.chendahuang.com/packs/tone/tone-sdk.js) · [`/r/tone/catalog.json`](https://tonenote.chendahuang.com/r/tone/catalog.json) · [`/r/tone/a2ui-catalog.json`](https://tonenote.chendahuang.com/r/tone/a2ui-catalog.json)
- **Design Tool Exchange**: [`/packs/tone/tokens.json`](https://tonenote.chendahuang.com/packs/tone/tokens.json) (W3C DTCG 2025.10) · [`/packs/tone/figma-variables.json`](https://tonenote.chendahuang.com/packs/tone/figma-variables.json)

---

## Local Development & Verification

```bash
pnpm install
pnpm run generate:assets
pnpm run build:registry
pnpm run validate:registry -- --strict
pnpm run check
pnpm run typecheck:tsc
pnpm run build
pnpm run deploy
```

See [CONTRIBUTING.md](./CONTRIBUTING.md) for contribution guidelines and [CHANGELOG.md](./CHANGELOG.md) for version history and deprecation policies.

---

## Star History

<a href="https://www.star-history.com/#realchendahuang/tonenote&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=realchendahuang/tonenote&type=Date&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=realchendahuang/tonenote&type=Date" />
    <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=realchendahuang/tonenote&type=Date" />
  </picture>
</a>

---

## License

Released under the [MIT License](./LICENSE).
