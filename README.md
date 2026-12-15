<div align="center">

<a href="https://tonenote.chendahuang.com/en">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./apps/web/public/logo-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./apps/web/public/logo.svg" />
    <img src="./apps/web/public/logo.svg" width="68" height="68" alt="Tone UI Brand Mark" />
  </picture>
</a>

# Tone UI

**Pure-static, AI-native open-source design system for React 19, Vue 3, Vanilla CSS, and coding agents.**

*Simple, not simplistic; restrained, not loud — Radix Sand · Pure Ink & OKLCH · Apple G² Squircle · Overlay-Only CSS Glass*

<p>
  <strong>English</strong> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="https://tonenote.chendahuang.com/en">Live Site</a> ·
  <a href="https://tonenote.chendahuang.com/en/components">Components (188)</a> ·
  <a href="https://tonenote.chendahuang.com/en/system">Design System (40)</a> ·
  <a href="https://tonenote.chendahuang.com/en/ai">For AI</a> ·
  <a href="./CHANGELOG.md">Changelog</a>
</p>

<p>
  <a href="https://github.com/realchendahuang/tonenote/actions/workflows/ci.yml">
    <img src="https://github.com/realchendahuang/tonenote/actions/workflows/ci.yml/badge.svg" alt="CI" />
  </a>
  <a href="./CHANGELOG.md">
    <img src="https://img.shields.io/badge/Version-v1.0.0-1a1a17?style=flat-square" alt="Version v1.0.0" />
  </a>
  <a href="https://tonenote.chendahuang.com/en">
    <img src="https://img.shields.io/badge/Docs-tonenote.chendahuang.com-cc3a1d?style=flat-square" alt="Live Documentation" />
  </a>
  <a href="https://tonenote.chendahuang.com/en/components">
    <img src="https://img.shields.io/badge/React%2019-Tailwind%20v4%20%C2%B7%20Base%20UI-4e4d49?style=flat-square" alt="React 19 · Tailwind v4 · Base UI" />
  </a>
  <a href="https://github.com/realchendahuang/tonenote/stargazers">
    <img src="https://img.shields.io/github/stars/realchendahuang/tonenote?style=flat-square&color=cc3a1d" alt="GitHub Stars" />
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/github/license/realchendahuang/tonenote?style=flat-square&color=1a1a17" alt="MIT License" />
  </a>
</p>

<br />

<a href="https://tonenote.chendahuang.com/en">
  <img src="./docs/assets/demo-walkthrough.webp" alt="Tone UI 18-Scene Interactive Walkthrough" width="100%" />
</a>

<p>
  <sub>
    18-scene interactive exhibition — Apple G² squircles, OKLCH contrast, bilingual typography, overlay glass, tactile controls, SVG charts & AI Agent Studio ·
    <a href="https://tonenote.chendahuang.com/en">Explore live ↗</a> ·
    <a href="./docs/assets/demo-walkthrough.mp4">Full 1080p MP4 (2.3 MB)</a>
  </sub>
</p>

</div>

---

**Tone UI (`TN-BRAND-111`, v1.0)** is an MIT-licensed, **100% pure-static** (zero Cloudflare Worker runtime, zero SSR) Brand House Design System compiled from a single zero-drift token schema (`packages/tokens/src/schema/`).

It ships a framework-agnostic Web Core (`@tone-ui/tokens`, `@tone-ui/css`, `@tonenote/core`, `@tone-ui/sdk`, `@tone-ui/json-render`) alongside a **React 19 + Tailwind CSS v4 + `@base-ui/react` + `motion/react`** Full Tier (zero Radix UI, zero WebGL2), a **Vue 3** Core Tier, **native mobile token bridges**, and an **ETag-synced Agent Skill** backed by a **24-rule offline compliance auditor**.

---

## Why Tone UI

- **Zero-Drift Single Token Schema** — One TypeScript schema deterministically builds modular CSS layers, Tailwind CSS v4 bindings, shadcn theme variables, W3C DTCG 2025.10 (`tokens.json`), Figma Variables, SwiftUI, Jetpack Compose, and WeChat Mini Program WXSS.
- **90 / 9 / 1 Radix Sand × Pure Ink & OKLCH** — Warm alabaster Light (`#F7F7F5` canvas lifting `#FFFFFF` paper) and warm obsidian Dark (`#111110` lifting `#191918` / `#222220` with a `1px` top specular catchlight), paired with Pure Ink Monochrome (`obsidian`, AAA `>= 16:1`), 5 calibrated presets (`terracotta`, `cobalt`, `forest`, `indigo`, `crimson`), and WCAG-verified OKLCH derivation for any `#RRGGBB`.
- **Apple G² Continuous Corners & Overlay-Only CSS Glass** — Rectangular surfaces use `corner-shape: superellipse(1.75)` with exact SVG Bézier parity (`getAppleSquirclePath`) and concentric nesting `R_inner = max(2px, R_outer - pad)`. Layout panels stay opaque neutral; pure CSS glass is strictly scoped to **3 overlay primitives** (`.tone-glass-bar`, `.tone-glass-floating`, `.tone-glass-pill-active`) with automatic 5-layer accessibility degradation.
- **Flagship Self-Hosted Bilingual Typography & Spatial Motion** — `Instrument Sans` + `Inter v4.1 opsz` + host-bundled CJK presets (**MiSans VF** default, switchable **HarmonyOS Sans**, **OPPO Sans 4.0**, or **System Native**) + `IBM Plex Mono` (`zero/ss03`), locked `400 / 500 / 600` weights, `>= 12px` floor, 3-tier density (`compact | default | spacious`), and View Transitions spatial routing (`180ms / 120ms`, `0px` sibling / `14px` hierarchical travel).
- **Zero-Radix Multi-Framework Delivery** — **110 standalone L1 atomic React primitives**, **14 modular slices**, **10 L4 production page blocks**, **37 official Vue 3 SFCs**, zero-build Vanilla CSS/ESM runtime, headless `@tone-ui/sdk`, and **26-component** `@tone-ui/json-render` constrained Generative UI.
- **Human + AI-Native Dual-Track Distribution** — **468 prerendered static HTML routes** for humans (**40 interactive specs**, **188 live demos**) plus a 4-level **Progressive Disclosure** tree (`L0`–`L3`), zero-dependency browser `tone-inspector.js`, and standalone offline `tone.mjs` enforcing **24 RFC 2119 rules (`TONE-001`–`TONE-024`)**.

---

## Quick Start

### React 19 + Tailwind CSS v4 (`shadcn` v3 Registry)

```bash
# 1. Install L0 neutral canvas tokens (writes src/styles/tone-tokens.css & src/styles/tone-tailwind.css)
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json

# 2. Optional: install self-hosted fonts & a curated static OKLCH accent preset
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/fonts.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/themes/terracotta.json

# 3. Add individual L1 atomic primitives on demand (writes to src/components/ui/*.tsx)
pnpm dlx shadcn@latest add \
  https://tonenote.chendahuang.com/r/tone/button.json \
  https://tonenote.chendahuang.com/r/tone/segmented-control.json \
  https://tonenote.chendahuang.com/r/tone/dialog.json \
  https://tonenote.chendahuang.com/r/tone/page-transition.json

# 4. Optional: install L2–L4 slices, Headless SDK, or Generative UI
pnpm dlx shadcn@latest add \
  https://tonenote.chendahuang.com/r/tone/shells.json \
  https://tonenote.chendahuang.com/r/tone/sdk.json \
  https://tonenote.chendahuang.com/r/tone/json-render.json \
  https://tonenote.chendahuang.com/r/tone/blocks.json
```

Register the `@tone` namespace in `components.json` to install via `@tone/<name>`:

```json
{
  "registries": {
    "@tone": "https://tonenote.chendahuang.com/r/tone/{name}.json"
  }
}
```

### AI Coding Agents (Live-Sync Skill & 24-Rule Offline Auditor)

Install once globally — syncs automatically against `https://tonenote.chendahuang.com` via HTTP `ETag` (`304 Not Modified`), pulls slim L0–L2 progressive context cards on demand, derives custom OKLCH themes locally, and audits code 100% offline:

```bash
# Universal one-liner (Antigravity / Claude Code / Cursor / Codex / ~/.agents/skills)
curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh

# Or via Agent Skills discovery (/.well-known/skills/index.json)
npx skills add https://tonenote.chendahuang.com

# Or via @tonenote/cli
npx @tonenote/cli skill install --global

# Run offline 24-rule RFC 2119 compliance audit (TONE-001–TONE-024)
node ~/.agents/skills/tone-ui/scripts/tone.mjs scan src/ --write-plan
node ~/.agents/skills/tone-ui/scripts/tone.mjs fix src/ --write
node ~/.agents/skills/tone-ui/scripts/tone.mjs audit src/ --align --receipt
```

### Vue 3 / Nuxt, Vanilla HTML & Native Bridges

```bash
# Vue 3 / Nuxt Core Tier (shadcn-vue: base + OKLCH composables + SDK adapter + SFCs)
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

For zero-build Vanilla HTML/JS, load [`/packs/tone/tone.min.css`](https://tonenote.chendahuang.com/packs/tone/tone.min.css) and [`/packs/tone/tone-vanilla.js`](https://tonenote.chendahuang.com/packs/tone/tone-vanilla.js) (or [`/packs/tone/tone-sdk.js`](https://tonenote.chendahuang.com/packs/tone/tone-sdk.js)) and add `.tone-app` to your root container.

---

## Visual Showcase

| Light Mode (`#F7F7F5` Radix Sand) | Dark Mode (`#111110` Warm Obsidian) |
| :---: | :---: |
| ![Tone UI Overview Light](./docs/assets/preview-overview-light.png) | ![Tone UI Overview Dark](./docs/assets/preview-overview-dark.png) |
| *Interactive Overview (`/en`) · 18-Scene Kinetic Deck & G² Squircle Blueprint* | *Warm Dark Ground + 1px Top Specular Catchlight* |
| ![Components Workbench Light](./docs/assets/preview-components-light.png) | ![Components Workbench Dark](./docs/assets/preview-components-dark.png) |
| *Component Workbench (`/en/components`) · 188 Live Demos Bento Showcase* | *110 Atomic Primitives · 14 Modular Slices · 10 Production Blocks* |
| ![Design System Spec Light](./docs/assets/preview-system-light.png) | ![Design System Spec Dark](./docs/assets/preview-system-dark.png) |
| *Design System (`/en/system/tokens`) · 5 Groups, 40 Single-Topic Specs* | *Live OKLCH Token Chain & 6 Calibrated Open-Source Palettes* |
| ![For AI Hub Light](./docs/assets/preview-ai-light.png) | ![For AI Hub Dark](./docs/assets/preview-ai-dark.png) |
| *For AI Hub (`/en/ai`) · L0–L3 Progressive Disclosure Prompts* | *ETag-Synced Skill Installer & 24-Rule Offline Auditor* |

---

## Multi-Framework Delivery Tiers

| Platform / Stack | Support Tier | Primary Artifacts & Endpoints |
| :--- | :--- | :--- |
| **React 19 + Tailwind CSS v4** | **Full Tier** | **220 registry items** (**110 atomic L1 UI primitives** + 14 L2–L4 slices + 10 blocks + presets), `@tone-ui/sdk` (`/r/tone/sdk.json`), `@tone-ui/json-render` (`/r/tone/json-render.json`), `@base-ui/react` + `motion/react` + `lucide-react` |
| **Vue 3 / Nuxt** | **Core Tier** | **37 official Vue SFCs** + reactive composables with live OKLCH `applyTheme` + `@tone-ui/sdk` Vue adapter (`/r/tone-vue/registry.json`, `/r/tone-vue/composables.json`, `/r/tone-vue/sdk.json`) |
| **Vanilla HTML / JS** | **Core Runtime** | Layered pure CSS (`/packs/tone/tone.css`, `/packs/tone/tone.min.css`), zero-build ESM runtimes (`/packs/tone/tone-vanilla.js`, `/packs/tone/tone-sdk.js`), visual inspector (`/packs/tone/tone-inspector.js`), Tone DOM Contract v1 (`/r/tone/contracts.json`) |
| **Svelte 5** | **CSS & Contract Blueprint** | Uses `tone.css` / `tone.min.css` + `tone-sdk.js` + `Tone DOM Contract v1` (`/r/tone/stacks/svelte.md`, `/r/tone/contracts.json`; no official `.svelte` component package yet) |
| **iOS / Android / Mini Program** | **Native Token Bridges** | SwiftUI (`/r/tone/native/ToneTokens.swift`), Jetpack Compose (`/r/tone/native/ToneTheme.kt`), WeChat WXSS (`/r/tone/native/tone.wxss`) |

---

## L0–L4 Layered React Architecture

| Layer | Role | Registry Artifacts | Highlights |
| :--- | :--- | :--- | :--- |
| **L0 · Foundations** | Neutral canvas tokens, OKLCH theming, density, typography, icons, motion & headless SDK | `base.json`, `theme.json`, `themes/*.json`, `fonts*.json`, `utils.json`, `portal.json`, `format.json`, `motion.json`, `icons.json`, `sdk.json` | Radix Sand + Pure Ink Monochrome & OKLCH tokens, 3-tier Density, Instrument Sans / Inter v4.1 / MiSans VF / IBM Plex Mono, `ToneIcon` (1.5px stroke + 24 animated icons + 32 cross-platform mappings), `@tone-ui/sdk` |
| **L1 · Atomic Primitives** | Zero-Radix, zero-WebGL2 Base UI primitives | **110 atomic `ui/*.json`** + `avatar.json`, `empty-state.json` | `ToneButton` (6 variants `primary/secondary/ghost/destructive/link/accent` + width-locked Loading), `ToneStatefulButton`, `ToneSwitch`, `ToneSlider`, `ToneCheckbox`, `ToneSegmentedControl`, `ToneTabs`, `ToneDialog`, `ToneCommandDialog`, `ToneSelect`, `ToneCard`, `TonePageTransition`, `ToneTreeView`, `ToneFileDropzone`, `ToneRichTextEditor`, `ToneWheelPicker` |
| **L2 · Overlay Glass & Shells** | Pure CSS overlay glass, fluid chrome & cross-platform shells | `glass.json`, `fluid.json`, `shells.json`, `mobile.json` | `ToneGlass`, `ToneGlassPill`, `ToneProgressiveBlur`, `ToneScrollHeader`, `ToneSlideToConfirm`, `ToneFluidTray`, `ToneDynamicPill`, `ToneSelectionToolbar`, `ToneAppShell`, `ToneBottomTabBar`, `ToneFloatingDock` |
| **L3 · Vertical Domain Kits** | Production vertical kits & constrained Generative UI | `patterns.json`, `ai.json`, `ai-stream.json`, `charts.json`, `data-grid.json`, `editorial.json`, `json-render.json` | SaaS workbench kits, AI Agent Studio (`ArtifactCanvas`, `ChatThread`, `ToolCallCard`, `DiffViewer`, `StreamMarkdown`), colorblind-safe SVG charts, TanStack virtualized grid, `@tone-ui/json-render` 26-component generative renderer |
| **L4 · Production Blocks** | End-to-end application page templates | `blocks.json` (**10 Blocks**) | `ToneAuthGlassBlock`, `ToneSettingsWorkspaceBlock`, `ToneAiWorkspaceBlock`, `ToneAnalyticsDashboardBlock`, `ToneEditorialPortalBlock`, `ToneAgentStudioBlock`, `ToneIssueWorkspaceBlock`, `ToneBillingTeamBlock`, `ToneOnboardingWizardBlock`, `ToneKnowledgeDocsBlock` |

---

## AI-Native Endpoints & Design Exchange

| Surface | Canonical Pure-Static Endpoints |
| :--- | :--- |
| **Progressive Disclosure (L0 → L2)** | [`/r/tone/start.md`](https://tonenote.chendahuang.com/r/tone/start.md) · [`/r/tone/lite.md`](https://tonenote.chendahuang.com/r/tone/lite.md) · [`/r/tone/slug-index.json`](https://tonenote.chendahuang.com/r/tone/slug-index.json) · [`/r/tone/recipes/index.md`](https://tonenote.chendahuang.com/r/tone/recipes/index.md) · [`/r/tone/api/<slug>.md`](https://tonenote.chendahuang.com/r/tone/api/button.md) |
| **Full Indexes & Constitution (L3)** | [`/llms.txt`](https://tonenote.chendahuang.com/llms.txt) · [`/r/tone/llms.txt`](https://tonenote.chendahuang.com/r/tone/llms.txt) · [`/packs/tone/SKILL.md`](https://tonenote.chendahuang.com/packs/tone/SKILL.md) · [`/packs/tone/DESIGN.md`](https://tonenote.chendahuang.com/packs/tone/DESIGN.md) |
| **Compliance & Runtime Inspector** | [`/r/tone/audit-rules.json`](https://tonenote.chendahuang.com/r/tone/audit-rules.json) (`TONE-001`–`TONE-024`) · [`/packs/tone/tone-inspector.js`](https://tonenote.chendahuang.com/packs/tone/tone-inspector.js) · [`/.well-known/skills/index.json`](https://tonenote.chendahuang.com/.well-known/skills/index.json) |
| **Headless SDK & Generative UI** | [`/packs/tone/tone-sdk.js`](https://tonenote.chendahuang.com/packs/tone/tone-sdk.js) · [`/r/tone/catalog.json`](https://tonenote.chendahuang.com/r/tone/catalog.json) · [`/r/tone/a2ui-catalog.json`](https://tonenote.chendahuang.com/r/tone/a2ui-catalog.json) · [`/r/tone/contracts.json`](https://tonenote.chendahuang.com/r/tone/contracts.json) |
| **Design Tool Exchange** | [`/packs/tone/tokens.json`](https://tonenote.chendahuang.com/packs/tone/tokens.json) (W3C DTCG 2025.10) · [`/packs/tone/figma-variables.json`](https://tonenote.chendahuang.com/packs/tone/figma-variables.json) |

---

## Repository Structure

```text
tonenote/
├── packages/
│   ├── tokens/         # Sole design token schema (palettes, elevation, glass, geometry, validate)
│   ├── core/           # Framework-free TS kernel (OKLCH theme engine, 24-rule auditor, contracts)
│   ├── css/            # Framework-agnostic pure CSS @layer component recipes & auto-floor
│   ├── sdk/            # Headless behaviors, React/Vue/Vanilla adapters & Agent/WebMCP bridge
│   ├── json-render/    # 26-component constrained Generative UI engine & A2UI exporter
│   ├── vanilla/        # Zero-build progressive enhancement ESM runtime
│   ├── vue/            # Vue 3 / Nuxt Core Tier (37 official SFCs + composables)
│   └── cli/            # @tonenote/cli for browsing, pulling & installing Tone UI skills
├── registry/
│   └── systems/brands/tone/
│       ├── styles/     # Modular CSS source (00-layers.css .. 07-a11y-print.css)
│       ├── modules/    # React L0–L4 component source of truth (ui/*.tsx, slices, blocks)
│       ├── DESIGN.md   # Invariant Brand House design constitution
│       └── SKILL.md    # Invariant AI Agent skill constitution
├── apps/web/           # Pure-static documentation site, 40 system specs, 188 demos & Playwright suites
├── scripts/            # Deterministic token, registry, progressive-doc & SSG prerender pipelines
└── docs/               # Architecture blueprints & README visual assets
```

---

## Local Development & Quality Gates

Requires **Node.js `>= 22`** and **pnpm `>= 10`**.

```bash
pnpm install
pnpm run dev                         # Build registry & start local docs workbench
pnpm run build:registry              # Compile token schema, CSS layers, registries & AI docs
pnpm run validate:registry -- --strict  # Enforce zero-drift, schema & RFC 2119 compliance
pnpm run check                       # Typecheck (tsrs + tsc) + oxlint + oxfmt + Vitest
pnpm run build                       # Production bundle + 468-route pure-static SSG prerender
pnpm run verify:visual               # Real-browser rendering gate (Light/Dark × Desktop/Mobile)
pnpm run verify:snapshots            # Golden visual screenshot regression gate
pnpm run deploy                      # Full build + strict validation + visual gate + Cloudflare deploy
```

---

## Documentation & Resources

- **Live Documentation**: [tonenote.chendahuang.com/en](https://tonenote.chendahuang.com/en) ([中文版](https://tonenote.chendahuang.com/zh))
- **Design Constitution**: [registry/systems/brands/tone/DESIGN.md](./registry/systems/brands/tone/DESIGN.md)
- **Zero-Drift Architecture**: [docs/08-zero-drift-architecture.md](./docs/08-zero-drift-architecture.md)
- **Framework-Agnostic Architecture**: [docs/07-framework-agnostic-architecture.md](./docs/07-framework-agnostic-architecture.md)
- **Changelog & Versioning Policy**: [CHANGELOG.md](./CHANGELOG.md)
- **Contributing Guide**: [CONTRIBUTING.md](./CONTRIBUTING.md) ([简体中文](./CONTRIBUTING.zh-CN.md))

---

## Contributing

Contributions, bug reports, and design system proposals are welcome. Please read [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a pull request — all PRs run strict registry zero-drift validation, dual TypeScript checks, unit tests, Playwright E2E, physical contrast/alignment verification, and golden snapshot checks in [CI](https://github.com/realchendahuang/tonenote/actions/workflows/ci.yml).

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
