<div align="center">

<a href="https://tonenote.chendahuang.com/en">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./apps/web/public/logo-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./apps/web/public/logo.svg" />
    <img src="./apps/web/public/logo.svg" width="64" height="64" alt="Tone UI Brand Mark" />
  </picture>
</a>

# Tone UI

**AI-native design system for humans and coding agents.**

*Pure Neutral (`#ffffff` / `#0a0a0b`) · 11 Design Principles · 52 Automated Checks · React 19, Vue 3, Vanilla & Native*

<p>
  <strong>English</strong> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="https://tonenote.chendahuang.com/en">Live Site →</a> ·
  <a href="#design-system-11-core-principles">Design Principles</a> ·
  <a href="#quick-start">Quick Start</a> ·
  <a href="./docs/comparisons/tone-ui-vs-shadcn-base-ui-oil-ui-impeccable.md">Comparison</a> ·
  <a href="./CHANGELOG.md">Changelog</a>
</p>

<p>
  <a href="https://github.com/realchendahuang/tonenote/actions/workflows/ci.yml">
    <img src="https://github.com/realchendahuang/tonenote/actions/workflows/ci.yml/badge.svg" alt="CI" />
  </a>
  <a href="https://github.com/realchendahuang/tonenote/releases">
    <img src="https://img.shields.io/github/v/release/realchendahuang/tonenote?style=flat-square&color=09090b&label=release" alt="Latest Release" />
  </a>
  <a href="https://tonenote.chendahuang.com/en/system/principles">
    <img src="https://img.shields.io/badge/Principles-7_P0_%2B_4_P1-09090b?style=flat-square" alt="11 Design Principles" />
  </a>
  <a href="https://tonenote.chendahuang.com/en/components">
    <img src="https://img.shields.io/badge/Components-194_live_demos-3f3f46?style=flat-square" alt="194 Live Demos" />
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/github/license/realchendahuang/tonenote?style=flat-square&color=09090b" alt="MIT License" />
  </a>
</p>

<br />

<a href="https://tonenote.chendahuang.com/en">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-overview-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-overview-light.png" />
    <img src="./docs/assets/preview-overview-light.png" alt="Tone UI — No purple gradients. No filler subtitles. Eleven design principles." width="100%" />
  </picture>
</a>

</div>

---

**Tone UI (`TN-BRAND-111`, v1.3)** is an MIT-licensed, pure-static design system compiled from one TypeScript schema (`packages/tokens/src/schema/`). It stops AI-generated UI from drifting into purple gradients, nested cards, and filler subtitles — delivering one calm, verifiable product language for human engineers and coding agents across Claude Code, Cursor, Codex, Antigravity, Windsurf, Cline, Roo Code, OpenCode, and DeepSeek Harness.

---

## Design System: 11 Core Principles

> *Simple, not simplistic; restrained, not loud.* The first seven **P0** axioms govern mental models and visual order with veto power; the four **P1** rules govern interaction craft and inclusive access.

Interactive flip-card examples live at **[`/en/system/principles`](https://tonenote.chendahuang.com/en/system/principles)**. Source of truth: [`packages/core/src/principles.ts`](./packages/core/src/principles.ts).

| Code | Principle | Core Rule | Key Checks |
| :--- | :--- | :--- | :--- |
| **`P0-01`** | **Occam's Razor** | Every container, icon box, badge, divider, subtitle, and concept must earn its place; if removing it keeps clarity intact, cut it. | `TONE-013`, `TONE-020`, `TONE-024`, `TONE-VIS-STATUS-SLOP` |
| **`P0-02`** | **Separation of Concerns** | One clear concern per view. Separate showcase banners, billing upsells, and permissions from daily work. | `TONE-005`, `TONE-VIS-STUCK` |
| **`P0-03`** | **Essential First, Advanced on Demand** | Surface real work and frequent controls above the fold; apply inferred defaults silently in Settings; fold advanced options on demand. | `TONE-VIS-STUCK`, `TONE-VIS-DIALOG-ACTIONS` |
| **`P0-04`** | **Space Over Chrome & Honest Surfaces** | Group through whitespace, alignment, and concentric squircles — never nested card borders. Keep layout surfaces opaque; glass is overlay-only. | `TONE-007`, `TONE-008`, `TONE-018`, `TONE-020`, `TONE-023`, `TONE-VIS-NESTED-CARD`, `TONE-VIS-DARK-ELEVATION`, `TONE-VIS-TRACK-PROPORTION` |
| **`P0-05`** | **Single Focus & 90/9/1** | One primary CTA per view. 90% neutral ground, 9% monochrome ink, ≤ 1% functional accent — zero pastel status boxes or purple glows. | `TONE-006`, `TONE-011`, `TONE-015`, `TONE-016`, `TONE-023`, `TONE-024`, `TONE-VIS-STATUS-SLOP`, `TONE-VIS-WEIGHT-BALANCE` |
| **`P0-06`** | **Intuition First** | If layout, form, or a familiar `1.5px` icon shows the action at a glance, do not repeat it in words (keep `aria-label` for screen readers). | `TONE-013`, `TONE-024`, `TONE-VIS-STATUS-SLOP` |
| **`P0-07`** | **Recognition Over Recall & Clear Copy** | Make choices visible, drop filler subtitles and ALL-CAPS eyebrows, ban placeholder clichés (`Acme` / `Example`), label CTAs `<Verb> <Object>`. | `TONE-009`, `TONE-013`, `TONE-VIS-BILINGUAL-LEAK` |
| **`P1-08`** | **Conventions & Consistency** | Honor external conventions (`⌘K`, `Esc`, logo home) and enforce one unified component aesthetic, button order, and vocabulary (`Delete` vs. `Remove`). | `TONE-014`, `TONE-017`, `TONE-019`, `TONE-021`, `TONE-022`, `TONE-VIS-TOKENS`, `TONE-VIS-RAW-CONTROL` |
| **`P1-09`** | **Instant Feedback & Calm Motion** | Transitions `≤ 250ms` with faster exits (`--tone-ease-exit`), instant interruptibility, `0ms` keyboard/filter switches, top-anchored tabbed panels, `tabular-nums`, width-locked loading. | `TONE-001`, `TONE-MOT-001–003`, `TONE-MOT-005–009`, `TONE-MOT-011–012` |
| **`P1-10`** | **Forgiveness & Safe Recovery** | Execute reversible actions immediately with Undo; guard irreversible changes with clear consequence dialogs; every empty and error state offers a direct recovery path. | `TONE-013`, `TONE-VIS-DIALOG-ACTIONS`, `TONE-MOT-006` |
| **`P1-11`** | **Accessible by Default** | WCAG AA contrast in Light & Dark, `≥ 12px` floor (`14–15px` body, `400/500/600` weights), visible `.tone-focus` double ring, `≥ 44px` touch targets, `16px` mobile inputs, IME `isComposing` guard. | `TONE-002–004`, `TONE-009–010`, `TONE-012`, `TONE-VIS-FONT`, `TONE-VIS-CONTRAST`, `TONE-VIS-TYPOGRAPHY`, `TONE-VIS-OVERFLOW`, `TONE-VIS-MOBILE-ERGONOMICS`, `TONE-VIS-TIGHT-LEADING`, `TONE-MOT-004`, `TONE-MOT-010` |

Query any principle offline from the Skill CLI:

```bash
node ~/.agents/skills/tone-ui/scripts/tone.mjs principles [p0|p1|<code|id>] [--raw] [--json]
```

### Foundations

- **Pure Neutral 90/9/1 & OKLCH** — Default `neutral` canvas (`#ffffff` Light / `#0a0a0b` Dark; `sand`, `slate`, `paper` optional), monotonic dark elevation (`bg < recessed <= subtle < surface < popover <= stage`), Pure Ink Monochrome (`obsidian`, AAA `>= 18:1`), 5 calibrated OKLCH presets (`terracotta`, `cobalt`, `forest`, `indigo`, `crimson`), Apple G² continuous squircles, and **3-primitive overlay-only CSS glass**.
- **Self-Hosted Bilingual Typography** — `Instrument Sans` + `Inter v4.1 opsz` + self-hosted CJK presets (`MiSans VF` default, switchable `HarmonyOS Sans`, `OPPO Sans 4.0`, or `System Native`) + `IBM Plex Mono`, locked `400 / 500 / 600` weights, hard `>= 12px` floor, and 3-tier density (`compact | default | spacious`).
- **52 Orthogonal Checks** — **24** offline static RFC 2119 rules (`TONE-001`–`TONE-024`), **16** runtime DOM visual guards (`TONE-VIS-*`), and **12** runtime motion accident guards (`TONE-MOT-001`–`TONE-MOT-012`) via zero-Playwright Node 22+ CDP `tone.mjs verify [--motion]`.
- **Single-Schema Multi-Platform Output** — One TypeScript schema compiles CSS layers, Tailwind CSS v4 tokens, shadcn variables, docs-site bridges (VitePress / Starlight / Fumadocs), W3C DTCG 2025.10, Figma Variables, SwiftUI, Jetpack Compose, Flutter, React Native, HarmonyOS ArkUI, and WeChat WXSS.

---

## Visual Showcase

| Light (`#ffffff` Pure Neutral) | Dark (`#0a0a0b` Pure Obsidian) |
| :---: | :---: |
| ![Tone UI Overview Light](./docs/assets/preview-overview-light.png) | ![Tone UI Overview Dark](./docs/assets/preview-overview-dark.png) |
| *Home (`/en`) · Minimalist Hero & 11 Core Principles* | *Dark Polarity · Monotonic Elevation, Zero Glare* |
| ![Design Principles Light](./docs/assets/preview-principles-light.png) | ![Design Principles Dark](./docs/assets/preview-principles-dark.png) |
| *Principles (`/en/system/principles`) · 7 P0 + 4 P1 Interactive Flip Cards* | *Built-in Do / Avoid Examples Across 27 System Specs* |
| ![Components Workbench Light](./docs/assets/preview-components-light.png) | ![Components Workbench Dark](./docs/assets/preview-components-dark.png) |
| *Components (`/en/components`) · 194 Live Demos Bento Showcase* | *116 Atomic UI · 14 Modular Slices · 10 Blocks* |
| ![Tokens & Theming Light](./docs/assets/preview-system-light.png) | ![Tokens & Theming Dark](./docs/assets/preview-system-dark.png) |
| *Tokens (`/en/system/tokens`) · 3-Layer Chain & AAA 19.90:1* | *Dark Mode AAA 18.96:1 & Live OKLCH Palettes* |
| ![For AI Hub Light](./docs/assets/preview-ai-light.png) | ![For AI Hub Dark](./docs/assets/preview-ai-dark.png) |
| *For AI (`/en/ai`) · L0–L3 Progressive Disclosure (94% Saved)* | *Offline Skill CLI, CDP Verify & 59-Component GenUI* |

---

## Quick Start

Browse online first: **[194 live component demos](https://tonenote.chendahuang.com/en/components)** · **[27 system specs](https://tonenote.chendahuang.com/en/system)** · **[For AI Hub](https://tonenote.chendahuang.com/en/ai)**

### 1. Install the Agent Skill (Recommended)

```bash
npx skills add realchendahuang/tonenote
```

<details>
<summary>Alternative installers (origin URL, curl, @tonenote/cli, repo guardrails)</summary>

```bash
# Direct origin URL (/.well-known/skills/index.json)
npx skills add https://tonenote.chendahuang.com

# POSIX one-liner (auto-links Claude Code / Cursor / Codex / Antigravity / Windsurf / Cline / Roo / OpenCode)
curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh

# Via @tonenote/cli
npx @tonenote/cli skill install --global
npx @tonenote/cli init-agent --target auto

# Lock permanent repo guardrails + prebuild gate
node ~/.agents/skills/tone-ui/scripts/tone.mjs init --target auto --gate
```

</details>

Common prompts:

- **New screen:** `Use Tone UI to build a responsive billing & team settings workspace in Light and Dark modes. Follow the 11 design principles, pull only L0 and slim L2 API cards, and run tone.mjs audit before finishing.`
- **Full-repo align:** `Align src/ to Tone UI: run tone.mjs scan --write-plan, apply tone.mjs fix --write, migrate remaining raw controls, and finish with tone.mjs audit src/ --align --receipt and tone.mjs verify http://localhost:3000 --review-pack.`
- **Read-only review:** `Run a read-only Tone UI audit and visual + motion check on http://localhost:3000 without modifying source files; report every hard error with file/selector evidence.`

Offline `tone.mjs` commands:

```bash
node ~/.agents/skills/tone-ui/scripts/tone.mjs principles [p0|p1|<code|id>]
node ~/.agents/skills/tone-ui/scripts/tone.mjs scan src/ --write-plan
node ~/.agents/skills/tone-ui/scripts/tone.mjs fix src/ --write
node ~/.agents/skills/tone-ui/scripts/tone.mjs audit src/ --align --receipt
node ~/.agents/skills/tone-ui/scripts/tone.mjs verify http://localhost:3000 --review-pack --sheet --motion
node ~/.agents/skills/tone-ui/scripts/tone.mjs compare .tone/verify
node ~/.agents/skills/tone-ui/scripts/tone.mjs spring snappy
node ~/.agents/skills/tone-ui/scripts/tone.mjs check-update
```

### 2. Install React 19 Components (`shadcn` v3 Registry)

```bash
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json
pnpm dlx shadcn@latest add \
  https://tonenote.chendahuang.com/r/tone/button.json \
  https://tonenote.chendahuang.com/r/tone/dialog.json \
  https://tonenote.chendahuang.com/r/tone/segmented-control.json
```

Register `@tone` in `components.json` to install via `@tone/<name>`:

```json
{
  "registries": {
    "@tone": "https://tonenote.chendahuang.com/r/tone/{name}.json"
  }
}
```

<details>
<summary>Fonts, OKLCH presets, GenUI, Vue 3, Vanilla HTML & Native bridges</summary>

```bash
# Fonts, OKLCH preset, SDK, modular GenUI, and L4 blocks
pnpm dlx shadcn@latest add \
  https://tonenote.chendahuang.com/r/tone/fonts.json \
  https://tonenote.chendahuang.com/r/tone/themes/terracotta.json \
  https://tonenote.chendahuang.com/r/tone/sdk.json \
  https://tonenote.chendahuang.com/r/tone/json-render-core.json \
  https://tonenote.chendahuang.com/r/tone/blocks.json

# Vue 3 / Nuxt Core Tier (38 official SFCs, 43 registry items)
npx shadcn-vue@latest add \
  https://tonenote.chendahuang.com/r/tone-vue/base.json \
  https://tonenote.chendahuang.com/r/tone-vue/composables.json \
  https://tonenote.chendahuang.com/r/tone-vue/sdk.json \
  https://tonenote.chendahuang.com/r/tone-vue/og-image.json \
  https://tonenote.chendahuang.com/r/tone-vue/button.json

# Native Token Bridges
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTokens.swift -o ToneTokens.swift
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTheme.kt -o ToneTheme.kt
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/tone.wxss -o tone.wxss
```

For zero-build HTML/JS, load [`tone.min.css`](https://tonenote.chendahuang.com/packs/tone/tone.min.css) and [`tone-vanilla.js`](https://tonenote.chendahuang.com/packs/tone/tone-vanilla.js) (or [`tone-sdk.js`](https://tonenote.chendahuang.com/packs/tone/tone-sdk.js)) and add `.tone-app` to your root container. See [`examples/openui-tone-ui/README.md`](./examples/openui-tone-ui/README.md) for the runnable OpenUI × AG-UI demo.

</details>

---

## Delivery Tiers

| Platform / Stack | Tier | Primary Artifacts |
| :--- | :--- | :--- |
| **React 19 + Tailwind CSS v4** | **Full Tier** | **234 registry items** (**116** atomic UI, **14** modular slices, **10** blocks; **529** manifest exports), `@tone-ui/sdk`, **59-component** `@tone-ui/json-render`, `@base-ui/react` + `motion/react` |
| **Vue 3 / Nuxt** | **Core Tier** | **38 official Vue SFCs** (**43** items in `/r/tone-vue/registry.json`), Tailwind v4 bridge, OKLCH composables, GenUI, Takumi OG |
| **Vanilla / HTMX / Astro / SolidJS** | **Core Runtime** | `tone.css` / `tone.min.css`, docs bridges (`vitepress`, `starlight`, `fumadocs`), `tone-vanilla.js`, `tone-sdk.js`, `tone-inspector.js` |
| **Svelte 5 & Desktop / MV3** | **Blueprint** | `tone.css` + `tone-sdk.js` + `/r/tone/contracts.json` (`/r/tone/stacks/{svelte,desktop}.md`) |
| **iOS / Android / Flutter / RN / HarmonyOS / Mini Program** | **6 Native Bridges** | `ToneTokens.swift`, `ToneTheme.kt`, `ToneTokens.dart`, `ToneTokens.rn.ts`, `ToneTokens.ets`, `tone.wxss` + native GenUI (`packages/native-*`) |

<details>
<summary>L0–L4 Architecture, AI Endpoints & Repository Structure</summary>

### L0–L4 React Layers

| Layer | Role | Artifacts |
| :--- | :--- | :--- |
| **L0 · Foundations** | Neutral tokens, OKLCH theming, density, typography, icons, motion & headless SDK | `base.json`, `theme.json`, `themes/*.json`, `fonts*.json`, `motion.json`, `icons.json`, `sdk.json` |
| **L1 · Atomic Primitives** | Zero-Radix Base UI primitives | **116** atomic `ui/*.json` (`ToneButton`, `ToneSwitch`, `ToneSlider`, `ToneSegmentedControl`, `ToneTabs`, `ToneDialog`, `ToneCard`, `TonePageTransition`, ...) |
| **L2 · Glass & Shells** | Overlay-only CSS glass, fluid chrome & cross-platform shells | `glass.json`, `fluid.json`, `shells.json`, `mobile.json` |
| **L3 · Domain Kits & GenUI** | Vertical kits & constrained Generative UI | `patterns.json`, `ai.json`, `ai-stream.json`, `charts.json`, `data-grid.json`, `editorial.json`, `json-render.json` (**59** components) |
| **L4 · Production Blocks** | End-to-end page templates | `blocks.json` (**10** blocks: Auth, Settings, AI Workspace, Analytics, Editorial, Billing, Onboarding, Agent Studio, Knowledge Docs, Issue Workspace) |

### AI-Native Static Endpoints (`https://tonenote.chendahuang.com`)

| Surface | Endpoints |
| :--- | :--- |
| **Progressive Disclosure (`L0`→`L2`)** | `/r/tone/start.md` · `/r/tone/lite.md` · `/r/tone/guides/{align,genui,review-dispatch,critic,ux-walkthrough,workdir}.md` · `/r/tone/slug-index.json` · `/r/tone/recipes/index.md` · `/r/tone/api/<slug>.md` |
| **Constitution & Indexes (`L3`)** | `/llms.txt` · `/r/tone/llms.txt` · `/packs/tone/SKILL.md` · `/packs/tone/DESIGN.md` · `/r/tone/comparisons.md` · `/r/tone/comparisons-genui.md` |
| **Compliance & GenUI** | `/r/tone/audit-rules.json` · `/packs/tone/tone-inspector.js` · `/.well-known/skills/index.json` · `/r/tone/catalog.json` (`59`) · `/r/tone/a2ui-catalog.json` · `/r/tone/openui-library.json` |
| **Design Exchange** | `/packs/tone/tokens.json` (W3C DTCG 2025.10) · `/packs/tone/figma-variables.json` |

### Repository Structure

```text
tonenote/
├── packages/
│   ├── tokens/             # Sole token & motion physics schema
│   ├── core/               # 11 principles, OKLCH engine, 24-rule auditor, DOM contracts
│   ├── css/                # Pure CSS @layer recipes & .tone-app floor
│   ├── sdk/                # Headless behaviors, React/Vue/Vanilla adapters & WebMCP
│   ├── json-render/        # 59-component GenUI, A2UI/AG-UI/OpenUI & IM/Email compilers
│   ├── vanilla/            # Zero-build ESM runtime & 16-rule tone-inspector.js
│   ├── vue/                # Vue 3 / Nuxt Core Tier (38 SFCs)
│   ├── cli/                # @tonenote/cli
│   ├── native-swift/       # SwiftUI tokens & GenUI
│   ├── native-kotlin/      # Jetpack Compose tokens & GenUI
│   └── native-miniprogram/ # WeChat WXSS tokens & GenUI
├── registry/systems/brands/tone/  # Modular CSS, React L0–L4, DESIGN.md & SKILL.md
├── skills/tone-ui/         # Auto-synced mirror of /.well-known/skills/tone-ui/
├── apps/web/               # 10-locale static site, 27 system specs, 194 demos & E2E
├── scripts/                # Token, registry, CDP skill-cli, motion-audit & SSG pipelines
└── docs/                   # Architecture blueprints, comparisons & README screenshots
```

</details>

---

## Honest Comparisons

- **[Tone UI vs. shadcn/ui vs. Base UI vs. Oil UI vs. Impeccable](./docs/comparisons/tone-ui-vs-shadcn-base-ui-oil-ui-impeccable.md)** ([Live ↗](https://tonenote.chendahuang.com/en/comparisons)) — Side-by-side table crediting where each competitor leads and listing where Tone UI is the wrong pick.
- **[Tone UI (`@tone-ui/json-render`) vs. OpenUI vs. Vercel `json-render` vs. Google A2UI vs. AG-UI](./docs/comparisons/tone-ui-vs-openui-json-render-a2ui-ag-ui.md)** — Separating transport from payload/rendering, crediting each runtime honestly, and showing how they compose.

---

## Privacy, Compatibility & Local Development

- **Hosts**: Claude Code, Cursor, Codex CLI, Antigravity, Windsurf, Cline, Roo Code, OpenCode, DeepSeek Harness, and any `SKILL.md`-compatible agent.
- **Privacy**: `scan`, `fix`, `audit`, `theme`, `principles`, and `compare` run **100% locally offline** and never upload source code. `check-update` reads only `/.well-known/skills/index.json` (10m throttle, 2s timeout, silent in `.git`) and notifies only unless you pass `--update` (SHA-256 verified atomic swap). Set `TONE_NO_UPDATE_CHECK=1` to disable.
- **Requirements**: Offline CLI needs **Node.js 18+** (zero npm deps); real-browser `tone.mjs verify [--motion]` needs **Node.js 22+** + Chrome/Chromium/Edge; local repo development needs **Node.js `>= 22`** and **pnpm `>= 10`**.

```bash
pnpm install
pnpm run dev                            # Build registry & start local docs site
pnpm run build:registry                 # Compile tokens, CSS, registry, tone.mjs & AI docs
pnpm run validate:registry -- --strict  # Zero-drift & RFC 2119 validation
pnpm run check                          # Typecheck + oxlint + oxfmt + Vitest
pnpm run build                          # Production bundle + 10-locale SSG prerender
pnpm run test:e2e                       # Playwright E2E, a11y & Theme Studio suite
pnpm run verify:gate                    # Parallel visual (16) + motion (12) real-browser gate
pnpm run deploy                         # Build + strict validate + verify:gate + Cloudflare deploy
```

---

## Documentation & Acknowledgments

- **Docs**: [Live Site](https://tonenote.chendahuang.com/en) ([中文](https://tonenote.chendahuang.com/zh)) · [DESIGN.md](./registry/systems/brands/tone/DESIGN.md) · [GenUI Guide](https://tonenote.chendahuang.com/r/tone/guides/genui.md) · [CHANGELOG.md](./CHANGELOG.md) · [CONTRIBUTING.md](./CONTRIBUTING.md)
- **Credits** ([full list ↗](https://tonenote.chendahuang.com/en/about#acknowledgments)): [Oil UI](https://github.com/oil-oil/oil-ui) (native CDP verify, motion-audit philosophy, offline compare, 3-file blind review), [Base UI](https://base-ui.com), [shadcn/ui](https://ui.shadcn.com) & [shadcn-vue](https://www.shadcn-vue.com), [components.build](https://www.components.build), [Radix Colors](https://www.radix-ui.com/colors) (optional `sand` neutral scale), [Apple HIG](https://developer.apple.com/design/human-interface-guidelines), [Emil Kowalski](https://emilkowal.ski), [Rauno Freiberg](https://rauno.me), [Vercel `json-render`](https://github.com/vercel-labs/json-render), [`skills.sh`](https://skills.sh), [Impeccable](https://github.com/pbakaus/impeccable), [W3C DTCG 2025.10](https://www.designtokens.org), [Google A2UI](https://github.com/google/A2UI), [AG-UI](https://github.com/ag-ui-protocol/ag-ui), [OpenUI](https://github.com/thesysdev/openui), [Tailwind CSS v4](https://tailwindcss.com), [Motion](https://motion.dev), [TanStack](https://tanstack.com), [Lucide](https://lucide.dev), **Instrument Sans**, **Inter**, **IBM Plex Mono**, **MiSans VF**, **HarmonyOS Sans**, and **OPPO Sans 4.0**.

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
