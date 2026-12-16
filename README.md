<div align="center">

<a href="https://tonenote.chendahuang.com/en">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./apps/web/public/logo-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./apps/web/public/logo.svg" />
    <img src="./apps/web/public/logo.svg" width="68" height="68" alt="Tone UI Brand Mark" />
  </picture>
</a>

# Tone UI

**Open-source Brand House design system for human engineers and AI coding agents — one zero-drift token schema compiled across React 19, Vue 3, Vanilla CSS, native mobile, constrained GenUI, and offline compliance gates.**

*Simple, not simplistic; restrained, not loud — Radix Sand 90/9/1 · Pure Ink & OKLCH · Apple G² Squircle · Overlay-Only CSS Glass*

<p>
  <strong>English</strong> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="https://tonenote.chendahuang.com/en">Live Site →</a> ·
  <a href="#quick-start">Quick Start (90s)</a> ·
  <a href="#core-workflows">Core Workflows</a> ·
  <a href="./docs/comparisons/tone-ui-vs-shadcn-base-ui-oil-ui-impeccable.md">Honest Comparison</a> ·
  <a href="./CHANGELOG.md">Changelog</a>
</p>

<p>
  <a href="https://github.com/realchendahuang/tonenote/actions/workflows/ci.yml">
    <img src="https://github.com/realchendahuang/tonenote/actions/workflows/ci.yml/badge.svg" alt="CI" />
  </a>
  <a href="https://github.com/realchendahuang/tonenote/releases">
    <img src="https://img.shields.io/github/v/release/realchendahuang/tonenote?style=flat-square&color=1a1a17&label=release" alt="Latest Release" />
  </a>
  <a href="https://tonenote.chendahuang.com/en/components">
    <img src="https://img.shields.io/badge/Workbench-188_live_demos-cc3a1d?style=flat-square" alt="188 Live Demos" />
  </a>
  <a href="./docs/comparisons/tone-ui-vs-shadcn-base-ui-oil-ui-impeccable.md">
    <img src="https://img.shields.io/badge/Comparison-5_tools_compared-4e4d49?style=flat-square" alt="5 Tools Compared" />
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
  <img src="./docs/assets/demo-walkthrough.webp" alt="Tone UI 23-Scene Interactive Walkthrough" width="100%" />
</a>

<p>
  <sub>
    23-scene interactive exhibition — Apple G² squircles, OKLCH contrast, bilingual typography, overlay glass, tactile controls, SVG charts & AI Agent Studio ·
    <a href="https://tonenote.chendahuang.com/en">Explore live ↗</a> ·
    <a href="./docs/assets/demo-walkthrough.mp4">Full 1080p MP4 (2.3 MB)</a>
  </sub>
</p>

</div>

---

**Tone UI (`TN-BRAND-111`, v1.2)** is a 100% MIT open-source, **pure-static** Brand House design system compiled from one TypeScript schema (`packages/tokens/src/schema/`). It stops AI-generated UI from drifting into default Tailwind slop — delivering consistent, calm product interfaces for both human teams and coding agents across Claude Code, Cursor, Codex, Antigravity, Windsurf, Cline, Roo Code, OpenCode, and DeepSeek Harness.

---

## Core Workflows

| Workflow | What you get | Primary Entry |
| :--- | :--- | :--- |
| **AI Agent UI design & full-repo alignment** | Progressive `L0`–`L3` context cards, 5-path task routing, 3-file blind critic isolation, deterministic Tailwind→Tone codemod, **52-rule** 3-layer gate (`24` static + `16` visual + `12` motion), zero-Playwright CDP `verify [--motion]`, `spring`, and offline `compare` | `npx skills add realchendahuang/tonenote` |
| **React 19 + Tailwind CSS v4 apps** | **221 shadcn v3 registry items** (**110** atomic L1 primitives, **14** L2–L4 slices, **10** L4 production blocks + Next.js Satori OG `/r/tone/og-image.json`) on `@base-ui/react` + `motion/react` (zero Radix UI) | `pnpm dlx shadcn@latest add .../r/tone/base.json` |
| **Vue 3 / Nuxt, Vanilla/HTMX, SolidJS & Docs** | **37 official Vue 3 SFCs** + OKLCH composables + Vue GenUI + Nuxt Takumi OG (`/r/tone-vue/og-image.json`), `tone.min.css` / `tone-vanilla.js` (`autoInit()`) / `tone-sdk.js` (`@tone-ui/sdk/solid`), VitePress/Starlight/Fumadocs CSS bridges, and `Tone DOM Contract v1` | `npx shadcn-vue@latest add .../r/tone-vue/base.json` |
| **Constrained Generative UI (`@tone-ui/json-render`)** | **58 allowlisted components**, compact TS-signature prompt compiler, streaming self-healing (`lastValidChildren` + `dirtyPaths`), HITL approval, W3C WebMCP, Google A2UI 1.0, AG-UI, OpenUI ([example](./examples/openui-tone-ui/README.md)), and 8 IM/Email card compilers ([guide](https://tonenote.chendahuang.com/r/tone/guides/genui.md)) | `pnpm dlx shadcn@latest add .../r/tone/json-render-core.json` *(or `json-render-openui.json`)* |
| **iOS, Android, Flutter, RN, HarmonyOS & Mini Program** | Single-schema SwiftUI (`ToneTokens.swift`), Jetpack Compose (`ToneTheme.kt`), Flutter (`ToneTokens.dart`), React Native (`ToneTokens.rn.ts`), HarmonyOS ArkUI (`ToneTokens.ets`), WeChat WXSS (`tone.wxss`), and native GenUI packages (`packages/native-*`) | `/r/tone/native/{ToneTokens.swift,ToneTheme.kt,ToneTokens.dart,ToneTokens.rn.ts,ToneTokens.ets,tone.wxss}` |

---

## Quick Start

**Explore online first (zero install):** Browse all **[188 live interactive component demos](https://tonenote.chendahuang.com/en/components)**, read the **[40 interactive design system specs](https://tonenote.chendahuang.com/en/system)**, or copy a ready-to-use prompt from the **[For AI Hub](https://tonenote.chendahuang.com/en/ai)**.

**Run locally (~90 seconds):**

### Track A · AI Coding Agents (Recommended)

#### 1. Install the live-sync Agent Skill (cross-platform: macOS / Linux / Windows)

```bash
npx skills add realchendahuang/tonenote
```

Or paste this directly into an agent that installs skills:

```text
Install the Tone UI skill for me by running: npx skills add realchendahuang/tonenote
```

<details>
<summary>Alternative installers (origin URL, POSIX curl, @tonenote/cli, multi-host rule sync, or manual)</summary>

- **Direct origin URL (`/.well-known/skills/index.json`)**:
  ```bash
  npx skills add https://tonenote.chendahuang.com
  ```

- **POSIX one-liner** (auto-links detected Claude Code / Cursor / Codex / Antigravity / Windsurf / Cline / Roo / OpenCode roots):
  ```bash
  curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh
  ```
- **Via `@tonenote/cli`** (also installs `tonenote init-agent` & offline `tonenote genui`):
  ```bash
  npx @tonenote/cli skill install --global
  npx @tonenote/cli init-agent --target auto
  ```
- **Lock permanent repo guardrails + prebuild gate**:
  ```bash
  node ~/.agents/skills/tone-ui/scripts/tone.mjs init --target auto --gate
  ```
- **Manual install**: Download `/.well-known/skills/tone-ui/SKILL.md` and `/.well-known/skills/tone-ui/scripts/tone.mjs` from `https://tonenote.chendahuang.com` into `~/.agents/skills/tone-ui/`.

</details>

#### 2. Send a prompt for any UI task

- **New screen (progressive L0→L2):**
  ```text
  Use Tone UI to build a responsive billing & team settings workspace in Light and Dark modes. Pull only the L0 router and slim L2 API cards you need, then run the offline audit before finishing.
  ```
- **Align an existing project (zero half-migrations):**
  ```text
  Align src/ to Tone UI completely: run tone.mjs scan --write-plan, apply tone.mjs fix --write, migrate remaining raw controls, and finish with tone.mjs audit src/ --align --receipt and tone.mjs verify http://localhost:3000 --review-pack.
  ```
- **Read-only visual & motion review:**
  ```text
  Use Tone UI to run a read-only audit and real-browser visual + motion verification on http://localhost:3000 (leave source files untouched) and summarize every hard error with file/selector evidence.
  ```
- **Custom brand OKLCH theme:**
  ```text
  Derive a WCAG-verified Tone UI OKLCH theme for brand color #d95d39 on a warm Sand canvas and compare it offline against obsidian and cobalt presets using tone.mjs compare.
  ```

#### 3. Offline Skill CLI (`tone.mjs`) at a glance

```bash
# Safe read-only update check (<=2s timeout, 10m throttle, silent in .git; pass --update to verify SHA-256 & upgrade)
node ~/.agents/skills/tone-ui/scripts/tone.mjs check-update

# Inventory, codemod & 24-rule RFC 2119 offline compliance gate (TONE-001–TONE-024)
node ~/.agents/skills/tone-ui/scripts/tone.mjs scan src/ --write-plan
node ~/.agents/skills/tone-ui/scripts/tone.mjs fix src/ --write
node ~/.agents/skills/tone-ui/scripts/tone.mjs audit src/ --align --receipt

# Zero-Playwright Node 22+ CDP visual (16 TONE-VIS-*) & motion (12 TONE-MOT-*) verification
node ~/.agents/skills/tone-ui/scripts/tone.mjs verify http://localhost:3000 --review-pack --sheet --motion

# Offline single-file comparator (Before/After, Light/Dark, or 6 official OKLCH presets)
node ~/.agents/skills/tone-ui/scripts/tone.mjs compare .tone/verify
node ~/.agents/skills/tone-ui/scripts/tone.mjs compare index.html --themes obsidian,terracotta,cobalt

# Single-source cross-platform spring physics (CSS linear(), Motion React, SwiftUI, Jetpack Compose)
node ~/.agents/skills/tone-ui/scripts/tone.mjs spring snappy
```

### Track B · React 19 + Tailwind CSS v4 (`shadcn` v3 Registry)

```bash
# 1. Install L0 neutral canvas tokens (writes src/styles/tone-tokens.css & src/styles/tone-tailwind.css)
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json

# 2. Add atomic L1 primitives on demand (writes to src/components/ui/*.tsx)
pnpm dlx shadcn@latest add \
  https://tonenote.chendahuang.com/r/tone/button.json \
  https://tonenote.chendahuang.com/r/tone/dialog.json \
  https://tonenote.chendahuang.com/r/tone/segmented-control.json
```

Register the `@tone` namespace in `components.json` to install via `@tone/<name>`:

```json
{
  "registries": {
    "@tone": "https://tonenote.chendahuang.com/r/tone/{name}.json"
  }
}
```

<details>
<summary>Fonts, OKLCH presets, L2–L4 slices, Vue 3, Vanilla HTML & Native bridges</summary>

```bash
# Optional React L0 fonts, static OKLCH accent preset, SDK, modular GenUI slices, and L4 blocks
pnpm dlx shadcn@latest add \
  https://tonenote.chendahuang.com/r/tone/fonts.json \
  https://tonenote.chendahuang.com/r/tone/themes/terracotta.json \
  https://tonenote.chendahuang.com/r/tone/sdk.json \
  https://tonenote.chendahuang.com/r/tone/json-render-core.json \
  https://tonenote.chendahuang.com/r/tone/blocks.json

# Modular GenUI slices (writes to @/lib/tone-json-render/*; full bundle: /r/tone/json-render.json)
pnpm dlx shadcn@latest add \
  https://tonenote.chendahuang.com/r/tone/json-render-openui.json \
  https://tonenote.chendahuang.com/r/tone/json-render-protocols.json \
  https://tonenote.chendahuang.com/r/tone/json-render-channels.json \
  https://tonenote.chendahuang.com/r/tone/json-render-devtools.json

# Vue 3 / Nuxt Core Tier (shadcn-vue: base + Tailwind v4 bridge + OKLCH composables + SDK + GenUI + Takumi OG + 37 SFCs)
npx shadcn-vue@latest add \
  https://tonenote.chendahuang.com/r/tone-vue/base.json \
  https://tonenote.chendahuang.com/r/tone-vue/composables.json \
  https://tonenote.chendahuang.com/r/tone-vue/sdk.json \
  https://tonenote.chendahuang.com/r/tone-vue/og-image.json \
  https://tonenote.chendahuang.com/r/tone-vue/button.json

# Native Token Bridges (SwiftUI / Jetpack Compose / WeChat Mini Program)
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTokens.swift -o ToneTokens.swift
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTheme.kt -o ToneTheme.kt
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/tone.wxss -o tone.wxss
```

For zero-build Vanilla HTML/JS, load [`/packs/tone/tone.min.css`](https://tonenote.chendahuang.com/packs/tone/tone.min.css) and [`/packs/tone/tone-vanilla.js`](https://tonenote.chendahuang.com/packs/tone/tone-vanilla.js) (or [`/packs/tone/tone-sdk.js`](https://tonenote.chendahuang.com/packs/tone/tone-sdk.js)) and add `.tone-app` to your root container. For a runnable OpenUI × AG-UI demo app, see [`examples/openui-tone-ui/README.md`](./examples/openui-tone-ui/README.md) and [`/r/tone/guides/genui.md`](https://tonenote.chendahuang.com/r/tone/guides/genui.md).

</details>

---

## Why Tone UI

- **Zero-Drift Single Token & Physics Schema** — One TypeScript schema (`packages/tokens/src/schema/`, including single-source spring physics & exit curves) deterministically compiles CSS layers, Tailwind CSS v4 bindings, shadcn theme variables, docs-site bridges (VitePress / Starlight / Fumadocs), W3C DTCG 2025.10 (`tokens.json`), Figma Variables, SwiftUI, Jetpack Compose, Flutter, React Native, HarmonyOS ArkUI, and WeChat WXSS.
- **90 / 9 / 1 Radix Sand × Pure Ink & OKLCH** — Warm alabaster Light (`#F7F7F5` lifting `#FFFFFF` paper) and warm obsidian Dark (`#111110` lifting `#191918` / `#222220` with a `1px` top specular rim), Pure Ink Monochrome default (`obsidian`, AAA `>= 16:1`), 5 curated OKLCH presets (`terracotta`, `cobalt`, `forest`, `indigo`, `crimson`), Apple G² continuous squircles, and **3-primitive overlay-only CSS glass** with automatic accessibility fallback.
- **Flagship Self-Hosted Bilingual Typography** — `Instrument Sans` + `Inter v4.1 opsz` + self-hosted CJK presets (**MiSans VF** default, switchable **HarmonyOS Sans**, **OPPO Sans 4.0**, or **System Native**) + `IBM Plex Mono`, locked `400 / 500 / 600` weights, hard `>= 12px` floor, and 3-tier container density (`compact | default | spacious`).
- **52 Orthogonal Checks (Static + Real-Browser Visual & Motion)** — **24** offline static RFC 2119 rules (`TONE-001`–`TONE-024`), **16** runtime visual DOM guards (`TONE-VIS-*`, hit-stack contrast, nested cards, status-dot/pastel slop, mobile ergonomics, dialog action visibility), and **12** runtime motion accident guards (`TONE-MOT-001`–`TONE-MOT-012`) via zero-Playwright Node 22+ CDP `tone.mjs verify [--motion]`.
- **Progressive Disclosure & 3-File Blind Critic Isolation** — Agents start at slim `L0` (`/r/tone/start.md`, `<= 2.5 KB`) instead of dumping full source docs; independent review separates `guides/review-dispatch.md` (builder) from `guides/critic.md` and `guides/ux-walkthrough.md` (isolated reviewer), with `.tone/.gitignore` auto-isolation so intermediate screenshots never pollute git diffs.
- **58-Component Constrained Generative UI (`@tone-ui/json-render`)** — Flat Element Map JSON + RFC 6902 JSONL streaming with self-healing repair, compact TS-signature prompts, fail-closed `destructive` action approvals, offline DevTools, W3C WebMCP, Google A2UI 1.0, AG-UI, OpenUI, and native IM/Email card compilers (Feishu, Slack, Discord, Teams, Telegram, DingTalk, WeCom, Email).

---

## Visual Showcase

| Light Mode (`#F7F7F5` Radix Sand) | Dark Mode (`#111110` Warm Obsidian) |
| :---: | :---: |
| ![Tone UI Overview Light](./docs/assets/preview-overview-light.png) | ![Tone UI Overview Dark](./docs/assets/preview-overview-dark.png) |
| *Interactive Overview (`/en`) · 23-Scene Kinetic Deck & G² Squircle Blueprint* | *Warm Dark Ground + 1px Top Specular Catchlight* |
| ![Components Workbench Light](./docs/assets/preview-components-light.png) | ![Components Workbench Dark](./docs/assets/preview-components-dark.png) |
| *Component Workbench (`/en/components`) · 188 Live Demos Bento Showcase* | *110 Atomic Primitives · 14 Modular Slices · 10 Production Blocks* |
| ![Design System Spec Light](./docs/assets/preview-system-light.png) | ![Design System Spec Dark](./docs/assets/preview-system-dark.png) |
| *Design System (`/en/system/tokens`) · 5 Groups, 40 Single-Topic Specs* | *Live OKLCH Token Chain & 6 Calibrated Open-Source Palettes* |
| ![For AI Hub Light](./docs/assets/preview-ai-light.png) | ![For AI Hub Dark](./docs/assets/preview-ai-dark.png) |
| *For AI Hub (`/en/ai`) · L0–L3 Progressive Disclosure & Offline GenUI DevTools* | *Zero-Playwright CDP Verify & 52-Rule Three-Layer Gate* |

---

## Honest Comparison & Choosing the Right Tool

- **[Tone UI vs. shadcn/ui vs. Base UI vs. Oil UI vs. Impeccable](./docs/comparisons/tone-ui-vs-shadcn-base-ui-oil-ui-impeccable.md)** ([Live web page ↗](https://tonenote.chendahuang.com/en/comparisons)) — An objective 5-way table with licenses, dependencies, install commands, a **`Stronger here`** column crediting where competitors genuinely lead (`Base UI` on unstyled freedom, `shadcn/ui` on ecosystem scale, `Oil UI` on 0→1 divergent art-direction comparison, `Impeccable` on style-agnostic refinement & SARIF CI), and a clear list of **where Tone UI is the wrong pick**. Written by the Tone UI maintainers; verified `2026-12-16`.
- **[Generative UI Runtimes: Tone UI (`@tone-ui/json-render`) vs. OpenUI vs. Vercel `json-render` vs. Google A2UI vs. AG-UI](./docs/comparisons/tone-ui-vs-openui-json-render-a2ui-ag-ui.md)** — An objective 5-way comparison separating transport (`AG-UI`) from payload/rendering layers, crediting `OpenUI` on raw output token compactness (~20–35% shorter), `Vercel json-render` on JSON-render npm adoption, `Google A2UI v1.0` on cross-trust-boundary multi-agent standardization, and `AG-UI` on transport ubiquity — plus when **not** to pick `@tone-ui/json-render` and how they compose together. Verified `2026-12-16`.

---

## Multi-Framework Delivery Tiers

| Platform / Stack | Support Tier | Primary Artifacts & Endpoints |
| :--- | :--- | :--- |
| **React 19 + Tailwind CSS v4** | **Full Tier** | **221 registry items** (**110** atomic L1 UI primitives + **14** L2–L4 slices + **10** blocks + Next.js Satori OG `/r/tone/og-image.json` + presets), `@tone-ui/sdk`, **58-component** `@tone-ui/json-render`, `@base-ui/react` + `motion/react` + `lucide-react` |
| **Vue 3 / Nuxt** | **Core Tier** | **37 official Vue SFCs** (`42` registry items in `/r/tone-vue/registry.json`), Tailwind v4 `layer(components)` bridge, live OKLCH `applyTheme` composables, `@tone-ui/sdk` Vue adapter, `/r/tone-vue/genui.json`, and Nuxt OG Image Takumi card (`/r/tone-vue/og-image.json`) |
| **Vanilla / HTMX / Turbo / Astro / SolidJS** | **Core Runtime** | Layered pure CSS (`tone.css`, `tone.min.css`), docs-site CSS bridges (`/packs/tone/bridges/{vitepress,starlight,fumadocs}.css`), `tone-vanilla.js` (`autoInit()` hypermedia re-bind), `tone-sdk.js` (incl. `@tone-ui/sdk/solid`), `tone-inspector.js`, `Tone DOM Contract v1` |
| **Svelte 5 & Desktop / MV3** | **CSS & Contract Blueprint** | Svelte 5 (`tone.css` + `tone-sdk.js` + `/r/tone/contracts.json`, `/r/tone/stacks/svelte.md`); Electron / Tauri / Chrome MV3 strict-CSP & Shadow DOM guide (`/r/tone/stacks/desktop.md`) |
| **iOS / Android / Flutter / RN / HarmonyOS / Mini Program** | **6 Native Token Bridges & GenUI** | SwiftUI (`ToneTokens.swift`, `packages/native-swift/`), Jetpack Compose (`ToneTheme.kt`, `packages/native-kotlin/`), Flutter (`ToneTokens.dart`), React Native (`ToneTokens.rn.ts`), HarmonyOS ArkUI (`ToneTokens.ets`), WeChat WXSS (`tone.wxss`, `packages/native-miniprogram/`) |

<details>
<summary>L0–L4 React Architecture, AI-Native Endpoints & Repository Structure</summary>

### L0–L4 Layered React Architecture

| Layer | Role | Registry Artifacts | Highlights |
| :--- | :--- | :--- | :--- |
| **L0 · Foundations** | Neutral canvas tokens, OKLCH theming, density, typography, icons, motion & headless SDK | `base.json`, `theme.json`, `themes/*.json`, `fonts*.json`, `utils.json`, `portal.json`, `format.json`, `motion.json`, `icons.json`, `sdk.json` | Radix Sand + Pure Ink Monochrome & OKLCH tokens, 3-tier Density, single-source spring physics, `ToneIcon` (1.5px stroke + 24 animated icons + 32 cross-platform mappings), `@tone-ui/sdk` |
| **L1 · Atomic Primitives** | Zero-Radix, zero-WebGL2 Base UI primitives | **110 atomic `ui/*.json`** + `avatar.json`, `empty-state.json` | `ToneButton` (6 variants + width-locked Loading), `ToneStatefulButton`, `ToneSwitch`, `ToneSlider`, `ToneSegmentedControl`, `ToneTabs`, `ToneDialog`, `ToneCommandDialog`, `ToneSelect`, `ToneCard`, `TonePageTransition`, `ToneTreeView`, `ToneFileDropzone`, `ToneRichTextEditor`, `ToneWheelPicker` |
| **L2 · Overlay Glass & Shells** | Pure CSS overlay glass, fluid chrome & cross-platform shells | `glass.json`, `fluid.json`, `shells.json`, `mobile.json` | `ToneGlass`, `ToneGlassPill`, `ToneProgressiveBlur`, `ToneScrollHeader`, `ToneSlideToConfirm`, `ToneFluidTray`, `ToneDynamicPill`, `ToneSelectionToolbar`, `ToneAppShell`, `ToneBottomTabBar`, `ToneFloatingDock` |
| **L3 · Vertical Domain Kits** | Production vertical kits & constrained Generative UI | `patterns.json`, `ai.json`, `ai-stream.json`, `charts.json`, `data-grid.json`, `editorial.json`, `json-render.json` | SaaS workbench kits, AI Agent Studio (`ArtifactCanvas`, `ChatThread`, `ToolCallCard`, `DiffViewer`, `StreamMarkdown`), colorblind-safe SVG charts, TanStack virtualized grid, **58-component** `@tone-ui/json-render` |
| **L4 · Production Blocks** | End-to-end application page templates | `blocks.json` (**10 Blocks**) | `ToneAuthGlassBlock`, `ToneSettingsWorkspaceBlock`, `ToneAiWorkspaceBlock`, `ToneAnalyticsDashboardBlock`, `ToneEditorialPortalBlock`, `ToneAgentStudioBlock`, `ToneIssueWorkspaceBlock`, `ToneBillingTeamBlock`, `ToneOnboardingWizardBlock`, `ToneKnowledgeDocsBlock` |

### AI-Native Pure-Static Endpoints

| Surface | Canonical Endpoints (`https://tonenote.chendahuang.com`) |
| :--- | :--- |
| **Progressive Disclosure (`L0` → `L2`)** | `/r/tone/start.md` · `/r/tone/lite.md` · `/r/tone/guides/{align,genui,review-dispatch,critic,ux-walkthrough,workdir}.md` · `/r/tone/slug-index.json` · `/r/tone/recipes/index.md` · `/r/tone/api/<slug>.md` |
| **Full Indexes & Constitution (`L3`)** | `/llms.txt` · `/r/tone/llms.txt` · `/packs/tone/SKILL.md` · `/packs/tone/DESIGN.md` · `/r/tone/comparisons.md` · `/r/tone/comparisons-genui.md` |
| **Compliance & Runtime Inspector** | `/r/tone/audit-rules.json` · `/packs/tone/tone-inspector.js` · `/.well-known/skills/index.json` |
| **Headless SDK & Generative UI** | `/packs/tone/tone-sdk.js` · `/r/tone/json-render-{core,openui,protocols,channels,devtools}.json` · `/r/tone/catalog.json` (`58` components) · `/r/tone/a2ui-catalog.json` · `/r/tone/openui-library.json` · `/r/tone/contracts.json` |
| **Design Tool Exchange** | `/packs/tone/tokens.json` (W3C DTCG 2025.10) · `/packs/tone/figma-variables.json` |

### Repository Structure

```text
tonenote/
├── packages/
│   ├── tokens/             # Sole design token & motion physics schema
│   ├── core/               # Framework-free TS kernel (OKLCH, 24-rule auditor, motion-kit, DOM contracts)
│   ├── css/                # Framework-agnostic pure CSS @layer component recipes & .tone-app floor
│   ├── sdk/                # Headless behaviors, React/Vue/Vanilla adapters & W3C WebMCP bridge
│   ├── json-render/        # 58-component constrained Generative UI, A2UI/AG-UI/OpenUI & IM/Email compilers
│   ├── vanilla/            # Zero-build ESM runtime, mountToneSpec & 16-rule tone-inspector.js
│   ├── vue/                # Vue 3 / Nuxt Core Tier (37 official SFCs + composables + GenUI)
│   ├── cli/                # @tonenote/cli (multi-host skill install, init-agent, offline genui prompt/validate)
│   ├── native-swift/       # SwiftUI native tokens & GenUI runtime
│   ├── native-kotlin/      # Jetpack Compose native tokens & GenUI runtime
│   └── native-miniprogram/ # WeChat Mini Program WXSS tokens & GenUI runtime
├── registry/systems/brands/tone/  # Modular CSS source, React L0–L4 source, DESIGN.md & SKILL.md
├── skills/tone-ui/         # Auto-synced mirror of /.well-known/skills/tone-ui/ (`npx skills add realchendahuang/tonenote`)
├── apps/web/               # Multi-locale pure-static docs site, 40 system specs, 188 demos & Playwright E2E
├── scripts/                # Deterministic token, registry, CDP skill-cli, motion-audit & SSG pipelines
└── docs/                   # Architecture blueprints, honest 5-way comparison & README assets
```

</details>

---

## Compatibility, Privacy & Boundaries

- **Compatible hosts**: Claude Code, Cursor, Codex CLI, Antigravity, Windsurf, Cline, Roo Code, OpenCode, DeepSeek Harness, and any `SKILL.md`-compatible agent.
- **Runtime requirements**: Core CSS recipes and progressive Markdown docs need zero runtime dependencies. Offline `tone.mjs` (`audit`, `scan`, `fix`, `theme`, `compare`, `check-update`) requires **Node.js 18+** (zero npm dependencies). Optional real-browser `tone.mjs verify [--motion]` uses **Node.js 22+** and local Chrome/Chromium/Edge via native CDP (falls back to Playwright or zero-dependency `tone-inspector.js` when unavailable — never fabricates visual verification results).
- **Privacy & update transparency**: `scan`, `fix`, `audit`, `theme`, and `compare` run **100% locally offline** and never upload project source code. `tone.mjs check-update` reads only `https://tonenote.chendahuang.com/.well-known/skills/index.json` at most once every 10 minutes (`2s` timeout, `1h` failure backoff, silent inside `.git` checkouts) and **notifies only** — nothing is downloaded or overwritten unless you explicitly pass `--update` (which verifies SHA-256 checksums and runs `node --check` under an allowlisted env before atomic replacement). `tone.mjs sync` updates cached progressive docs only unless `--self-update` is passed. Cache lives in `~/.cache/tone-ui` (`XDG_CACHE_HOME` when set; `%LOCALAPPDATA%\tone-ui` on Windows); set `TONE_NO_UPDATE_CHECK=1` to disable update checks completely.
- **Scope & workspace hygiene**: Focused strictly on UI systems, tokens, components, and frontend craft. Does not alter backend APIs or unrelated business logic, leaves files untouched on read-only reviews, and automatically creates `.tone/.gitignore` so verification artifacts stay out of your git status.

---

## Local Development & Quality Gates

Requires **Node.js `>= 22`** and **pnpm `>= 10`**.

```bash
pnpm install
pnpm run dev                            # Build registry & start local docs workbench
pnpm run build:registry                 # Compile token schema, CSS layers, registries, tone.mjs & AI docs
pnpm run validate:registry -- --strict  # Enforce zero-drift, schema, checksums & RFC 2119 compliance
pnpm run check                          # Typecheck (tsrs + tsc) + oxlint + oxfmt + Vitest
pnpm run build                          # Production bundle + pure-static multi-locale SSG prerender
pnpm run verify:visual                  # Real-browser visual gate (Light/Dark × Desktop/Mobile)
pnpm run verify:motion                  # Real-browser motion safety gate (12 TONE-MOT-* rules)
pnpm run verify:snapshots               # Golden visual screenshot regression gate
pnpm run deploy                         # Full build + strict validation + visual & motion gates + Cloudflare deploy
```

---

## Documentation & Contributing

- **Live Documentation**: [tonenote.chendahuang.com/en](https://tonenote.chendahuang.com/en) ([中文版](https://tonenote.chendahuang.com/zh))
- **Honest Comparisons**: [Design Systems & AI Skills (5-Way)](./docs/comparisons/tone-ui-vs-shadcn-base-ui-oil-ui-impeccable.md) · [Generative UI Runtimes (5-Way)](./docs/comparisons/tone-ui-vs-openui-json-render-a2ui-ag-ui.md)
- **Design Constitution & AI Guides**: [registry/systems/brands/tone/DESIGN.md](./registry/systems/brands/tone/DESIGN.md) · [Generative UI Guide (`/r/tone/guides/genui.md`)](https://tonenote.chendahuang.com/r/tone/guides/genui.md) · [OpenUI × AG-UI Example](./examples/openui-tone-ui/README.md)
- **Architecture Blueprints**: [GenUI 2.0 Architecture (`docs/09`)](./docs/09-generative-ui-architecture.md) · [Zero-Drift Architecture (`docs/08`)](./docs/08-zero-drift-architecture.md) · [Framework-Agnostic Architecture (`docs/07`)](./docs/07-framework-agnostic-architecture.md)
- **Changelog & Versioning Policy**: [CHANGELOG.md](./CHANGELOG.md) · **Contributing**: [CONTRIBUTING.md](./CONTRIBUTING.md) ([简体中文](./CONTRIBUTING.zh-CN.md))

---

## Acknowledgments

Tone UI stands on the shoulders of generous open-source communities and design-engineering pioneers ([full web credits ↗](https://tonenote.chendahuang.com/en/about#acknowledgments)):

- **[Oil UI](https://github.com/oil-oil/oil-ui)** *(MIT)* — Deeply inspired our zero-Playwright Node 22+ native CDP browser engine (`tone.mjs verify`), hit-stack contrast & runtime visual DOM guards, accident-only motion audit (`oil-motion-effect` -> `TONE-MOT-001..012`), analytical spring physics & zero-dependency WAAPI primitives, offline single-file HTML comparator (`tone.mjs compare`), 3-file physically isolated blind review protocol (`review-dispatch` / `critic` / `ux-walkthrough`), `.tone/.gitignore` workspace hygiene, non-blocking SHA-256 update checks (`check-update`), single-universe realistic demo data (`Alder Grid`), and the honest competitor comparison & 90-second onboarding format.
- **[Base UI](https://base-ui.com)** *(MIT)* — Accessible, unstyled React 19 interaction primitives (`@base-ui/react`), `render` polymorphism, and `data-state` state machines powering Tone UI's React Full Tier.
- **[shadcn/ui](https://ui.shadcn.com)** & **[shadcn-vue](https://www.shadcn-vue.com)** *(MIT)* — Open copy-paste component ownership model, Registry v3 protocol, and `@tone` namespace distribution.
- **[components.build](https://www.components.build)** — Modern component engineering specification (compound composition, `data-slot`/`data-state` contracts, controllable state, styling precedence, and TypeScript prop forwarding) localized in `/system/component-architecture`.
- **[Radix Colors](https://www.radix-ui.com/colors)** *(MIT)* — Perceptually calibrated Radix Sand warm-neutral foundation behind Tone UI's 90/9/1 Light (`#F7F7F5`) and Warm Obsidian Dark (`#111110`) elevation ramps.
- **[Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines)**, **[Emil Kowalski](https://emilkowal.ski)** & **[Rauno Freiberg](https://rauno.me)** — Architectural inspiration for the 40-topic spec taxonomy, Apple G² continuous squircles, concentric radii, overlay glass optics, and calm speed-first (`<= 250ms`) tactile motion craft.
- **[Vercel `json-render`](https://github.com/vercel-labs/json-render)**, **[`skills.sh`](https://skills.sh)** & **[Impeccable](https://github.com/pbakaus/impeccable)** *(Apache-2.0)* — Flat Element Map + RFC 6902 streaming Generative UI paradigm, cross-host `skills/` & `/.well-known/skills` discovery, and style-agnostic anti-slop review benchmarks.
- **Open Standards & Ecosystem** — [W3C DTCG 2025.10](https://www.designtokens.org), [W3C WebMCP](https://github.com/webmachinelearning/webmcp), [Google A2UI v1.0](https://github.com/google/A2UI), [AG-UI](https://github.com/ag-ui-protocol/ag-ui), [OpenUI](https://github.com/thesysdev/openui), [Tailwind CSS v4](https://tailwindcss.com), [Motion](https://motion.dev), [TanStack](https://tanstack.com), [Lucide](https://lucide.dev), and the authors of **Instrument Sans**, **Inter**, **IBM Plex Mono**, **MiSans VF**, **HarmonyOS Sans**, and **OPPO Sans 4.0**.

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
