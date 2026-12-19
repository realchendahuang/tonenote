<div align="center">

<a href="https://tonenote.chendahuang.com/en">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./apps/web/public/logo-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./apps/web/public/logo.svg" />
    <img src="./apps/web/public/logo.svg" width="60" height="60" alt="Tone UI" />
  </picture>
</a>

# Tone UI

**No purple gradients. No filler subtitles.**

*AI-native design system for humans and coding agents.*

<p>
  <strong>English</strong> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="https://tonenote.chendahuang.com/en">Live Site →</a> ·
  <a href="https://tonenote.chendahuang.com/en/components">Components</a> ·
  <a href="https://tonenote.chendahuang.com/en/system/principles">11 Principles</a> ·
  <a href="https://tonenote.chendahuang.com/en/ai">For AI</a>
</p>

<p>
  <a href="https://github.com/realchendahuang/tonenote/actions/workflows/ci.yml">
    <img src="https://github.com/realchendahuang/tonenote/actions/workflows/ci.yml/badge.svg" alt="CI" />
  </a>
  <a href="https://github.com/realchendahuang/tonenote/releases">
    <img src="https://img.shields.io/github/v/release/realchendahuang/tonenote?style=flat-square&color=09090b&label=release" alt="Latest Release" />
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
    <img src="./docs/assets/preview-overview-light.png" alt="Tone UI — No purple gradients. No filler subtitles." width="100%" />
  </picture>
</a>

</div>

---

Ask an AI to design an interface and you usually get the same result: purple gradients, cards inside cards, glowing status pills, and subtitles that repeat the heading.

**Tone UI (v1.3)** says no to all of that. It gives humans and coding agents one calm, neutral design language — built on 11 plainspoken principles, bilingual typography, and real-browser checks that catch sloppy UI before it ships.

---

## 11 Design Principles

> *Simple, not simplistic; restrained, not loud.*

| # | Principle | What it means |
| :--- | :--- | :--- |
| `01` | **Occam's Razor** | If removing an element leaves clarity and action intact, cut it. |
| `02` | **Separation of Concerns** | One page, one job. Keep banners and upsells out of daily work. |
| `03` | **Essential First** | Put real work up front. Hide inferred defaults quietly; unfold advanced options only when asked. |
| `04` | **Space Over Chrome** | Separate with whitespace and alignment, not boxes inside boxes. Glass belongs only on floating layers. |
| `05` | **Single Focus** | One primary action per screen. 90% neutral ground, 9% ink, ≤ 1% accent color. |
| `06` | **Intuition First** | If shape or a familiar icon makes an action obvious, don't explain it in words. |
| `07` | **Clear Copy** | Show choices instead of making people remember them. No filler subtitles or fake `Acme` text — label actions `Verb + Object`. |
| `08` | **Conventions & Consistency** | Keep familiar shortcuts (`⌘K`, `Esc`) and speak one consistent visual language everywhere. |
| `09` | **Instant Feedback** | Fast, quiet, interruptible motion (`≤ 250ms`). Anchors never jump, numbers never jitter, loading buttons never shift width. |
| `10` | **Forgiveness** | Reversible actions get Undo. Irreversible actions show the consequence first. Empty states and errors always point a way out. |
| `11` | **Accessible by Default** | Clear in Light and Dark, visible keyboard focus, comfortable 44px touch targets, IME-safe typing. |

[Try the interactive Do / Avoid flip cards →](https://tonenote.chendahuang.com/en/system/principles)

---

## Look Around

| Light | Dark |
| :---: | :---: |
| ![Components Light](./docs/assets/preview-components-light.png) | ![Components Dark](./docs/assets/preview-components-dark.png) |
| *194 live interactive component demos* | *Clean dark elevation with zero glare* |
| ![Principles Light](./docs/assets/preview-principles-light.png) | ![Principles Dark](./docs/assets/preview-principles-dark.png) |
| *Principles & Craft · interactive Do / Avoid cards* | *27 design system specs across 5 groups* |
| ![Tokens Light](./docs/assets/preview-system-light.png) | ![Tokens Dark](./docs/assets/preview-system-dark.png) |
| *Monochrome by default · AAA 19.9:1 contrast* | *Dark mode · AAA 18.9:1 & live OKLCH palettes* |
| ![For AI Light](./docs/assets/preview-ai-light.png) | ![For AI Dark](./docs/assets/preview-ai-dark.png) |
| *Built for agents · loads only what the task needs* | *Offline checks & ready-to-copy prompts* |

---

## Built for Real Products

- **Calm by default, flexible when you want.** Ships on crisp pure white (`#ffffff`) and glare-free obsidian (`#0a0a0b`), with optional warm sand, cool slate, and paper canvases plus 5 calibrated accent palettes.
- **Native to both English and Chinese.** Self-hosted Instrument Sans, Inter, IBM Plex Mono, and selectable Chinese typefaces (MiSans, HarmonyOS Sans, OPPO Sans) with balanced spacing and readable sizes.
- **Checks its own work.** Runs 52 automated checks across code, live layout, contrast, mobile ergonomics, and motion — so AI changes don't quietly drift into clutter.
- **One source, every stack.** Full React 19 and Vue 3 component libraries, zero-build CSS for HTML and docs sites, constrained Generative UI, and matching token exports for iOS, Android, Flutter, React Native, HarmonyOS, and WeChat Mini Programs.

---

## Quick Start

### With your AI coding agent

Works with Claude Code, Cursor, Codex, Antigravity, Windsurf, Cline, Roo Code, OpenCode, and DeepSeek Harness.

```bash
npx skills add realchendahuang/tonenote
```

Then just ask for the UI you want:

```text
Build a billing and team settings page with Tone UI in Light and Dark mode.
Follow the 11 design principles, and verify the page before finishing.
```

### With React & Tailwind CSS

```bash
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json
pnpm dlx shadcn@latest add \
  https://tonenote.chendahuang.com/r/tone/button.json \
  https://tonenote.chendahuang.com/r/tone/dialog.json \
  https://tonenote.chendahuang.com/r/tone/segmented-control.json
```

---

## Honest Comparisons

Tone UI isn't right for every project. We keep honest side-by-side comparisons showing where other tools genuinely lead — and when **not** to pick Tone UI:

- **[Tone UI vs. shadcn/ui vs. Base UI vs. Oil UI vs. Impeccable](./docs/comparisons/tone-ui-vs-shadcn-base-ui-oil-ui-impeccable.md)** ([Live ↗](https://tonenote.chendahuang.com/en/comparisons))
- **[Tone UI vs. OpenUI vs. Vercel `json-render` vs. Google A2UI vs. AG-UI](./docs/comparisons/tone-ui-vs-openui-json-render-a2ui-ag-ui.md)**

---

<details>
<summary><strong>More details: CLI, Vue 3, Vanilla, Native, GenUI, privacy & local dev</strong></summary>

### Offline Skill CLI (`tone.mjs`)

Runs locally with zero npm dependencies (`Node.js 18+`; browser checks use `Node.js 22+` and local Chrome/Chromium/Edge). Never uploads your source code.

```bash
node ~/.agents/skills/tone-ui/scripts/tone.mjs principles [p0|p1|<code|id>]
node ~/.agents/skills/tone-ui/scripts/tone.mjs scan src/ --write-plan
node ~/.agents/skills/tone-ui/scripts/tone.mjs fix src/ --write
node ~/.agents/skills/tone-ui/scripts/tone.mjs audit src/ --align --receipt
node ~/.agents/skills/tone-ui/scripts/tone.mjs verify http://localhost:3000 --review-pack --sheet --motion
node ~/.agents/skills/tone-ui/scripts/tone.mjs compare .tone/verify
node ~/.agents/skills/tone-ui/scripts/tone.mjs init --target auto --gate
node ~/.agents/skills/tone-ui/scripts/tone.mjs check-update
```

`check-update` checks only `/.well-known/skills/index.json` (10m throttle, 2s timeout, silent inside `.git`) and never overwrites files unless you pass `--update` (SHA-256 verified). Disable with `TONE_NO_UPDATE_CHECK=1`.

### Alternative installers

```bash
npx skills add https://tonenote.chendahuang.com
curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh
npx @tonenote/cli skill install --global
```

### Stacks & delivery tiers

| Stack | Highlights |
| :--- | :--- |
| **React 19 + Tailwind CSS v4** | **234** registry items (**116** atomic UI, **14** modular slices, **10** blocks), `@tone-ui/sdk`, **59-component** `@tone-ui/json-render` (built on `@base-ui/react` + `motion/react`) |
| **Vue 3 / Nuxt** | **38** official SFCs (**43** items in `/r/tone-vue/registry.json`), Tailwind v4 bridge, OKLCH composables, GenUI, Takumi OG |
| **Vanilla / HTMX / Docs / SolidJS** | `tone.min.css`, `tone-vanilla.js`, `tone-sdk.js`, `tone-inspector.js`, VitePress / Starlight / Fumadocs bridges |
| **Native & Mini Program** | SwiftUI, Jetpack Compose, Flutter, React Native, HarmonyOS ArkUI, WeChat WXSS (`/r/tone/native/*`) |

```bash
# Vue 3
npx shadcn-vue@latest add \
  https://tonenote.chendahuang.com/r/tone-vue/base.json \
  https://tonenote.chendahuang.com/r/tone-vue/button.json

# Native tokens
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTokens.swift -o ToneTokens.swift
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTheme.kt -o ToneTheme.kt
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/tone.wxss -o tone.wxss
```

Add `@tone` to `components.json` for short installs:

```json
{
  "registries": {
    "@tone": "https://tonenote.chendahuang.com/r/tone/{name}.json"
  }
}
```

Key endpoints (`https://tonenote.chendahuang.com`): `/r/tone/start.md` · `/r/tone/lite.md` · `/r/tone/llms.txt` · `/packs/tone/SKILL.md` · `/packs/tone/DESIGN.md` · `/r/tone/catalog.json` · `/packs/tone/tokens.json` (W3C DTCG) · `/packs/tone/figma-variables.json` · [OpenUI × AG-UI example](./examples/openui-tone-ui/README.md).

### Local development

Requires `Node.js >= 22` and `pnpm >= 10`.

```bash
pnpm install
pnpm run dev                            # Build registry & start local workbench
pnpm run build:registry                 # Compile tokens, CSS, registry, tone.mjs & AI docs
pnpm run validate:registry -- --strict  # Zero-drift validation
pnpm run check                          # Typecheck + oxlint + oxfmt + Vitest
pnpm run build                          # Production build + 10-locale SSG prerender
pnpm run test:e2e                       # Playwright E2E suite
pnpm run verify:gate                    # Real-browser visual (16) + motion (12) gate
pnpm run deploy                         # Full build, checks & Cloudflare deploy
```

### Documentation

- [Design Constitution (`DESIGN.md`)](./registry/systems/brands/tone/DESIGN.md) · [Principles source (`principles.ts`)](./packages/core/src/principles.ts) · [Changelog](./CHANGELOG.md) · [Contributing](./CONTRIBUTING.md)

</details>

---

## Acknowledgments

Built with gratitude on top of [Oil UI](https://github.com/oil-oil/oil-ui), [Base UI](https://base-ui.com), [shadcn/ui](https://ui.shadcn.com), [shadcn-vue](https://www.shadcn-vue.com), [components.build](https://www.components.build), [Radix Colors](https://www.radix-ui.com/colors), [Apple HIG](https://developer.apple.com/design/human-interface-guidelines), [Emil Kowalski](https://emilkowal.ski), [Rauno Freiberg](https://rauno.me), [Vercel `json-render`](https://github.com/vercel-labs/json-render), [`skills.sh`](https://skills.sh), [Impeccable](https://github.com/pbakaus/impeccable), [Tailwind CSS v4](https://tailwindcss.com), [Motion](https://motion.dev), [Lucide](https://lucide.dev), **Instrument Sans**, **Inter**, **IBM Plex Mono**, **MiSans VF**, **HarmonyOS Sans**, and **OPPO Sans 4.0**. ([Full credits ↗](https://tonenote.chendahuang.com/en/about#acknowledgments))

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

[MIT](./LICENSE)
