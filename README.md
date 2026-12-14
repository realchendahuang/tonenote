<div align="center">

<a href="https://tonenote.chendahuang.com/en">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./apps/web/public/logo-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./apps/web/public/logo.svg" />
    <img src="./apps/web/public/logo.svg" width="68" height="68" alt="Tone UI Brand Mark" />
  </picture>
</a>

# Tone UI

**Pure-Static, AI-Native Brand House Design System · Simple, not simplistic; restrained, not loud**

*Radix Sand × Pure Ink Monochrome & OKLCH 90/9/1 · Apple G² Continuous Corners · Base UI + Tailwind CSS v4 · Progressive Disclosure AI Skill*

**English** · [简体中文](./README.zh-CN.md) · [Live Site](https://tonenote.chendahuang.com/en) · [Design System (40 Specs)](https://tonenote.chendahuang.com/en/system) · [Components (188 Demos)](https://tonenote.chendahuang.com/en/components) · [Design Constitution](./registry/systems/brands/tone/DESIGN.md)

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

**Tone UI (`TN-BRAND-111`, v12.0)** is an MIT-licensed, **100% pure-static** (zero Cloudflare Worker runtime, zero SSR) Brand House Design System built on a zero-drift token schema (`packages/tokens/src/schema/`) and framework-agnostic Web Core (`@tone-ui/tokens` + `@tone-ui/css` + `@tonenote/core` + `@tone-ui/sdk` + `@tone-ui/json-render`), with Full-tier **`React 19 + Tailwind CSS v4 + @base-ui/react + lucide-react + motion/react`** components (zero Radix UI, zero WebGL2 bloat).

Grounded in **90% Radix Sand warm-neutral surfaces + 9% monochrome ink hierarchy + 1% Pure Ink Monochrome / OKLCH brand accent**, Tone UI ships deterministically from one source of truth to **shadcn/ui v3 Registry**, **shadcn-vue Registry**, **W3C DTCG 2025.10**, **Figma Variables JSON**, **SwiftUI / Jetpack Compose / WeChat Mini Program native bridges**, and a **Progressive Disclosure Live-Sync Agent Skill** with a **24-rule offline compliance CLI (`tone.mjs`)**.

---

## Preview

| Light Mode (`#F7F7F5` Radix Sand) | Dark Mode (`#111110` Warm Obsidian) |
| :---: | :---: |
| ![Tone UI Overview Light](./docs/assets/preview-overview-light.png) | ![Tone UI Overview Dark](./docs/assets/preview-overview-dark.png) |
| *Interactive Overview & Overlay Glass* | *Warm Dark Ground + 1px Top Specular Catchlight* |
| ![Design System Spec Light](./docs/assets/preview-system-light.png) | ![Design System Spec Dark](./docs/assets/preview-system-dark.png) |
| *Design System (`/system`) · 5 Groups, 40 Single-Topic Specs* | *Live OKLCH Accent Switcher & Surface Layer Anatomy* |
| ![Components Workbench Light](./docs/assets/preview-components-light.png) | ![Components Workbench Dark](./docs/assets/preview-components-dark.png) |
| *Component Workbench (`/components`) · 188 Live Demos* | *110 Atomic Primitives · Modular Slices · 10 Production Blocks* |

---

## Core Philosophy & Five Signatures

> **Charter**: *Plain architectural neutral panels for layouts; pure CSS refined glass strictly on overlays; 90/9/1 Radix Sand × Pure Ink Monochrome & OKLCH restraint; zero redundant explanatory copy.*

1. **90/9/1 Radix Sand × Pure Ink Monochrome + Dynamic OKLCH Engine**
   - Warm-neutral grounds (`#F7F7F5` canvas lifting `#FFFFFF` cards in Light; `#111110` canvas lifting `#191918` / `#222220` surfaces in Dark) paired with **Pure Ink Monochrome (`obsidian`)** default (`#1A1A17` / `#EEEEEC`, AAA `>= 16:1`), **5 additional hand-calibrated color presets** (`terracotta`, `cobalt`, `forest`, `indigo`, `crimson`), and real-time OKLCH derivation for any custom `#RRGGBB` in `@tonenote/core`.
2. **Apple G² Continuous Curvature & Concentric Radii Law**
   - Rectangular panels, interactive controls, and the letter-agnostic Brand House emblem default to `corner-shape: superellipse(1.75)` (with cross-browser exact Bézier fallback `getAppleSquirclePath`), locking a 5-step radius ladder (`6 / 10 / 16 / 22 / 9999px`) and concentric nesting `R_inner = max(2px, R_outer - pad)`. Pills, switches, and avatars preserve pure `round` arcs.
3. **Three-Tier Density, 3 Overlay-Only Pure CSS Glass Primitives & 5-Layer Resilience**
   - Container-scoped `[data-tone-density="compact" | "default" | "spacious"]` controls height, spacing, and rhythm alongside 6 responsive breakpoints and an 8-tier Z-index system (`0..80`).
   - Layout panels stay opaque with zero blur (Light Shadow-Border + Dark `1px` top specular catchlight); strictly **3 overlay-only pure CSS glass primitives** (`.tone-glass-bar`, `.tone-glass-floating`, `.tone-glass-pill-active`) exist, automatically degrading for `data-tone-surface="solid"`, `prefers-reduced-motion`, `prefers-reduced-transparency`, `prefers-contrast: more`, `forced-colors`, and `@media print`.
4. **Flagship Bilingual Sans Typography, Spatial Transitions & Tactile Micro-Craft**
   - `Instrument Sans` + `Inter v4.1 opsz` + curated self-hosted flagship CJK presets (**MiSans VF** default, switchable to **HarmonyOS Sans**, **OPPO Sans 4.0**, or **System Native**) + `IBM Plex Mono` (`zero/ss03`), natural 100% proportions, locked `400 / 500 / 600` weights, `>= 12px` floor, and `15px` default body (`data-tone-font-size="13|14|15|16"`).
   - Width-locked anti-jitter Loading buttons, double-ring `:focus-visible`, spatial route transitions (`TonePageTransition` + View Transitions API: `180ms / 120ms`, `0px` sibling / `14px` hierarchical travel), CJK IME `isComposing` guards, `formatToneNumber`, and opt-in Web Audio micro-acoustics.
5. **Human + AI-Native Pure-Static Dual-Track Delivery**
   - **For Humans**: 5 groups, **40 interactive single-topic specifications** at [System (`/en/system`)](https://tonenote.chendahuang.com/en/system) and **188 live demos** at [Components (`/en/components`)](https://tonenote.chendahuang.com/en/components) — all **468 pages prerendered as pure static HTML** (zero Worker, zero SSR).
   - **For AI Agents**: 4-level **Progressive Disclosure** tree (`L0 /r/tone/start.md`, `L1 /r/tone/lite.md`, `/r/tone/slug-index.json`, `L2 /r/tone/api/<slug>.md`, 6 golden recipes, `L3 /r/tone/docs/<slug>.md` & `/packs/tone/DESIGN.md`), Live-Synced Global Agent Skill (`/.well-known/skills/index.json` + `/skill/install.sh` via ETag), standalone offline **24-rule** `tone.mjs` CLI (`TONE-001`–`TONE-024`: `start`, `lite`, `api`, `recipe`, `guide`, `scan`, `fix`, `audit --align --receipt`, `theme`, `init --gate`, `verify`), zero-dependency browser `tone-inspector.js`, `@tone-ui/sdk`, `@tone-ui/json-render` + dual catalogs (`/r/tone/catalog.json`, `/r/tone/a2ui-catalog.json`), W3C DTCG `tokens.json`, and `figma-variables.json`.

---

## Multi-Framework Delivery Tiers

| Platform / Stack | Support Tier | Primary Artifacts & Endpoints |
| :--- | :--- | :--- |
| **React 19 + Tailwind CSS v4** | **Full Tier** | **110 atomic L1 UI primitives** + L2–L4 slices (`/r/tone/registry.json`), `@tone-ui/sdk` (`/r/tone/sdk.json`), `@tone-ui/json-render` (`/r/tone/json-render.json`), `@base-ui/react` + `motion/react` + `lucide-react` |
| **Vue 3 / Nuxt** | **Core Tier** | **37 official Vue SFCs** + reactive composables with live OKLCH `applyTheme` + `@tone-ui/sdk` Vue adapter (`/r/tone-vue/registry.json`, `/r/tone-vue/composables.json`, `/r/tone-vue/sdk.json`) |
| **Vanilla HTML / JS** | **Core Runtime** | Layered pure CSS (`/packs/tone/tone.css`, `/packs/tone/tone.min.css`), zero-build ESM runtimes (`/packs/tone/tone-vanilla.js`, `/packs/tone/tone-sdk.js`), visual inspector (`/packs/tone/tone-inspector.js`), Tone DOM Contract v1 (`/r/tone/contracts.json`) |
| **Svelte 5** | **CSS & Contract Blueprint** | Uses `tone.css` / `tone.min.css` + `tone-sdk.js` + `Tone DOM Contract v1` (`/r/tone/stacks/svelte.md`, `/r/tone/contracts.json`; no official `.svelte` component package yet) |
| **iOS / Android / Mini Program** | **Native Token Bridges** | SwiftUI (`/r/tone/native/ToneTokens.swift`), Jetpack Compose (`/r/tone/native/ToneTheme.kt`), WeChat WXSS (`/r/tone/native/tone.wxss`) |

---

## L0–L4 Five-Layer React Architecture

| Layer | Role | Registry Artifacts | Highlights |
| :--- | :--- | :--- | :--- |
| **L0 · Foundations** | Architectural neutral canvas, OKLCH tokens, density, typography, icons, motion & headless SDK | `base.json`, `theme.json`, `themes/*.json`, `fonts*.json`, `utils.json`, `portal.json`, `format.json`, `motion.json`, `icons.json`, `sdk.json` | Radix Sand + Pure Ink Monochrome & OKLCH tokens, 3-tier Density, Instrument Sans / Inter v4.1 / MiSans VF / IBM Plex Mono, `ToneIcon` (1.5px stroke + 24 animated icons + 32 cross-platform mappings), `@tone-ui/sdk` |
| **L1 · Atomic Primitives** | Zero-Radix, zero-WebGL2 Base UI primitives | **110 atomic `ui/*.json`** + `avatar.json`, `empty-state.json` | `ToneButton` (6 variants `primary/secondary/ghost/destructive/link/accent` + width-locked Loading), `ToneSwitch`, `ToneSlider`, `ToneCheckbox`, `ToneSegmentedControl`, `ToneTabs`, `ToneDialog`, `ToneCommandDialog`, `ToneSelect`, `ToneCard`, `TonePageTransition`, `ToneTreeView`, `ToneFileDropzone`, `ToneRichTextEditor`, `ToneWheelPicker` |
| **L2 · Refined Glass & Shells** | Pure CSS overlay glass, fluid chrome & cross-platform shells | `glass.json`, `fluid.json`, `shells.json`, `mobile.json` | `ToneGlass`, `ToneGlassPill`, `ToneProgressiveBlur`, `ToneScrollHeader`, `ToneSlideToConfirm`, `ToneActionButton`, `ToneAppShell`, `ToneBottomTabBar`, `ToneFloatingDock` |
| **L3 · Vertical Domain Kits** | Production vertical kits & constrained Generative UI | `patterns.json`, `ai.json`, `ai-stream.json`, `charts.json`, `data-grid.json`, `editorial.json`, `json-render.json` | SaaS workbench kits, AI Agent Studio (`ArtifactCanvas`, `ChatThread`, `ToolCallCard`, `DiffViewer`, `StreamMarkdown`), colorblind-safe SVG charts, TanStack virtualized grid, `@tone-ui/json-render` 26-component generative renderer |
| **L4 · Production Blocks** | End-to-end application page templates | `blocks.json` (**10 Blocks**) | `ToneAuthGlassBlock`, `ToneSettingsWorkspaceBlock`, `ToneAiWorkspaceBlock`, `ToneAnalyticsDashboardBlock`, `ToneEditorialPortalBlock`, `ToneAgentStudioBlock`, `ToneIssueWorkspaceBlock`, `ToneBillingTeamBlock`, `ToneOnboardingWizardBlock`, `ToneKnowledgeDocsBlock` |

---

## Quick Start

### 1. shadcn/ui v3 Registry (React 19)

```bash
# 1) Install L0 neutral canvas tokens (writes src/styles/tone-tokens.css & src/styles/tone-tailwind.css)
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json

# 2) Optional: install self-hosted fonts & a curated static OKLCH accent preset
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/fonts.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/themes/terracotta.json

# 3) Install any individual L1 atomic primitive (writes to src/components/ui/*.tsx)
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/button.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/segmented-control.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/switch.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/dialog.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/page-transition.json

# 4) Install L2–L4 slices, Headless SDK, or Generative UI on demand
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/sdk.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/json-render.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/shells.json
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

### 2. Vue 3 / Nuxt (`shadcn-vue`) & Native Token Bridges

```bash
# Vue 3 Core Tier (base + composables with OKLCH applyTheme + SDK adapter + SFCs)
npx shadcn-vue@latest add \
  https://tonenote.chendahuang.com/r/tone-vue/base.json \
  https://tonenote.chendahuang.com/r/tone-vue/composables.json \
  https://tonenote.chendahuang.com/r/tone-vue/sdk.json \
  https://tonenote.chendahuang.com/r/tone-vue/button.json

# Native Token Bridges (SwiftUI / Jetpack Compose / WeChat Mini Program)
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTokens.swift -o ToneTokens.swift
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTheme.kt -o ToneTheme.kt
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/tone.wxss -o tone.wxss
```

### 3. Live-Sync Agent Skill, Progressive Disclosure & Offline 24-Rule Audit

Install the official global Agent Skill once — it stays synced with `https://tonenote.chendahuang.com` via HTTP `ETag` (`304 Not Modified`), loads compact L0–L2 cards on demand, generates custom OKLCH themes locally, and runs all **24 RFC 2119 compliance rules (`TONE-001`–`TONE-024`)** 100% offline:

```bash
# One-line universal installer (Antigravity / Claude Code / Cursor / Codex / ~/.agents/skills)
curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh

# Or via Agent Skills discovery (/.well-known/skills/index.json)
npx skills add https://tonenote.chendahuang.com

# Or via @tonenote/cli
npx @tonenote/cli skill install --global
```

- **Progressive Disclosure Entrypoints (L0 → L2)**: [`/r/tone/start.md`](https://tonenote.chendahuang.com/r/tone/start.md) · [`/r/tone/lite.md`](https://tonenote.chendahuang.com/r/tone/lite.md) · [`/r/tone/slug-index.json`](https://tonenote.chendahuang.com/r/tone/slug-index.json) · [`/r/tone/recipes/index.md`](https://tonenote.chendahuang.com/r/tone/recipes/index.md) · [`/r/tone/api/<slug>.md`](https://tonenote.chendahuang.com/r/tone/api/button.md)
- **Offline 24-Rule Compliance Catalog (`TONE-001`–`TONE-024`)**: [`/r/tone/audit-rules.json`](https://tonenote.chendahuang.com/r/tone/audit-rules.json) · `node ~/.agents/skills/tone-ui/scripts/tone.mjs audit src/ --align --receipt`
- **Full AI Indexes & Constitution (L3)**: [`/llms.txt`](https://tonenote.chendahuang.com/llms.txt) · [`/r/tone/llms.txt`](https://tonenote.chendahuang.com/r/tone/llms.txt) · [`/packs/tone/SKILL.md`](https://tonenote.chendahuang.com/packs/tone/SKILL.md) · [`/packs/tone/DESIGN.md`](https://tonenote.chendahuang.com/packs/tone/DESIGN.md)
- **Headless SDK, Inspector & Generative UI**: [`/packs/tone/tone-sdk.js`](https://tonenote.chendahuang.com/packs/tone/tone-sdk.js) · [`/packs/tone/tone-inspector.js`](https://tonenote.chendahuang.com/packs/tone/tone-inspector.js) · [`/r/tone/catalog.json`](https://tonenote.chendahuang.com/r/tone/catalog.json) · [`/r/tone/a2ui-catalog.json`](https://tonenote.chendahuang.com/r/tone/a2ui-catalog.json)
- **Design Tool Exchange**: [`/packs/tone/tokens.json`](https://tonenote.chendahuang.com/packs/tone/tokens.json) (W3C DTCG 2025.10) · [`/packs/tone/figma-variables.json`](https://tonenote.chendahuang.com/packs/tone/figma-variables.json)

---

## Local Development & Verification

```bash
pnpm install
pnpm run build:registry
pnpm run validate:registry -- --strict
pnpm run check
pnpm run build
pnpm run verify:visual
pnpm run verify:snapshots
pnpm run deploy
```

See [CONTRIBUTING.md](./CONTRIBUTING.md) for contribution guidelines, [docs/08-zero-drift-architecture.md](./docs/08-zero-drift-architecture.md) & [docs/07-framework-agnostic-architecture.md](./docs/07-framework-agnostic-architecture.md) for active architecture blueprints, and [CHANGELOG.md](./CHANGELOG.md) for version history and deprecation policies.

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
