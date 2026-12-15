# Changelog

All notable changes to **Tone UI** (`tonenote`) are documented in this file.

## Versioning & Release Scope Policy

- Tone UI follows **Semantic Versioning (SemVer)** for **Design System releases only**:
  - **MAJOR**: Breaking component API changes or removed semantic CSS tokens (always shipped with a migration table).
  - **MINOR**: New components, semantic tokens, density modes, native bridge additions, or offline compliance audit rules.
  - **PATCH**: Visual craft refinements (e.g. optical/shadow calibrations), accessibility fixes, contrast adjustments, and bug fixes.
- **Release Scope (Design System vs. Documentation Site)**:
  - **Counts as a release**: Changes to downstream design-system deliverables — `packages/tokens`, `tokens.css` / `@tone-ui/css`, React Registry components, `@tone-ui/vue`, `@tone-ui/vanilla`, `@tone-ui/sdk`, `@tone-ui/json-render`, native token bridges, `SKILL.md` / `DESIGN.md`, and `tone.mjs` compliance rules.
  - **Does NOT bump version or cut a release**: Documentation site (`apps/web`) landing-page tweaks, copy/screenshot refreshes, SEO/OG metadata, or build/test tooling updates (these deploy continuously to `tonenote.chendahuang.com` without polluting version history).
- **Independent Asset Releases (`fonts-v*`)**: Offline WOFF2 font archives are published under independent `fonts-v*` tags (e.g. `fonts-v1`, marked non-latest) so binary font bundles stay decoupled from design-system SemVer releases.
- **Deprecation Window**: Deprecated tokens or component props remain functional with `@deprecated` compatibility aliases for at least **one full MINOR release cycle** before removal.

---

## [1.0.0] — 2026-12-15 — First Public Pure-Static Zero-Drift Multi-Framework & AI-Native Release

### Added

- **100% Pure-Static SSG Pipeline (468 Prerendered Routes, Zero Worker / Zero SSR)**: Replaced Cloudflare Worker runtime with build-time static prerendering (`scripts/prerender-static.ts`, `scripts/site-meta.ts`) emitting localized `/en/*`, `/zh/*`, `404.html`, `sitemap.xml`, `robots.txt`, `_headers`, `_redirects`, and static `/packs/tone/*` + `/r/tone/*` assets.
- **Zero-Drift Token Schema & Modular CSS Architecture**: Consolidated all color, elevation, glass, and geometry tokens into `packages/tokens/src/schema/` (`palettes.ts`, `elevation.ts`, `glass.ts`, `geometry.ts`, `validate.ts`) and modular stylesheets `registry/systems/brands/tone/styles/00-layers.css`–`07-a11y-print.css` generating `tokens.css`, `tailwind-v4.css`, `shadcn-theme.css`, W3C DTCG 2025.10 `tokens.json`, Figma Variables, and native bridges (`ToneTokens.swift`, `ToneTheme.kt`, `tone.wxss`).
- **Framework-Agnostic Web Core, Vue 3 Core Tier, `@tone-ui/sdk` & `@tone-ui/json-render`**:
  - Layered pure CSS core (`tone.css`, `tone.min.css`) with `.tone-app` bare-HTML gravity floor and nested-card self-healing.
  - Zero-dependency browser ESM runtimes (`tone-vanilla.js`, `tone-sdk.js`) and standalone visual inspector (`tone-inspector.js`).
  - Vue 3 Core Tier (`@tone-ui/vue`): 37 SFC adapters implementing `Tone DOM Contract v1` (`/r/tone/contracts.json`), reactive composables with live OKLCH `applyTheme`, and `/r/tone-vue/sdk.json`.
  - Constrained 26-component Generative UI engine (`@tone-ui/json-render`) with RFC 6902 streaming specs and dual catalogs (`/r/tone/catalog.json`, `/r/tone/a2ui-catalog.json`).
- **4-Level Progressive Disclosure AI Retrieval & 24-Rule Offline Auditor (`TONE-001`–`TONE-024`)**:
  - Shipped compact L0–L2 retrieval artifacts (`/r/tone/start.md`, `/r/tone/lite.md`, `/r/tone/slug-index.json`, `/r/tone/api/<slug>.md`, 6 golden recipes, stack & task guides, `/r/tone/retrieval-map.json`) alongside L3 full-source docs.
  - Shipped standalone offline `tone.mjs` (`/.well-known/skills/tone-ui/scripts/tone.mjs` + `/skill/install.sh`) with 24 RFC 2119 rules (`TONE-001`–`TONE-024`), `scan`, `fix`, `audit --align --receipt`, `theme`, `init --gate`, and headless `verify`.
- **110 Atomic Primitives, 10 Business Blocks & 40-Topic Specification Hub**:
  - Delivered 110 standalone `ui/*.json` primitives (including `TonePageTransition`, `ToneTreeView`, `ToneFileDropzone`, `ToneRichTextEditor`, `ToneWheelPicker`) plus 10 L4 production blocks and 40 single-topic system specifications.
  - Added real-browser physical rendering gate (`pnpm run verify:visual`) and golden screenshot regression (`pnpm run verify:snapshots`) across Light + Dark × Desktop + Mobile.
- **Flagship Self-Hosted Bilingual Typography**: Upgraded typography stack to `Instrument Sans` + `Inter v4.1 opsz` + curated flagship CJK presets (**MiSans VF** default, switchable **HarmonyOS Sans**, **OPPO Sans 4.0**, or **System Native**) + `IBM Plex Mono`, distributed via static `/r/tone/fonts*.json` presets and independent `fonts-v1` offline tarballs.
- **Three-Tier Information Density, Breakpoints & Apple G² Brand Kit**: Added `[data-tone-density="compact"|"default"|"spacious"]`, `--tone-bp-sm..2xl`, `[data-tone-font-size="13"|"14"|"15"|"16"]`, and the letter-agnostic Apple G² Brand House emblem kit.

### Refined & Calibrated

- **Radix Sand × Pure Ink Monochrome 90/9/1 Default**: Calibrated warm alabaster light ground (`#F7F7F5` lifting `#FFFFFF` cards) and warm obsidian dark ground (`#111110` lifting `#191918` / `#222220`) with Pure Ink Monochrome (`obsidian`) default accent (`#1A1A17` / `#EEEEEC`, AAA `>= 16:1`) plus 5 curated color presets and OKLCH custom derivation.
- **3-Primitive Overlay-Only Glass Law & Clear Light Liquid Pill Optics**: Strictly scoped glass to `.tone-glass-bar`, `.tone-glass-floating`, and `.tone-glass-pill-active`; calibrated light `.tone-glass-pill-active` optics with a luminous caustic bottom bounce, clean white inner rim, whisper-light hairline border (`0.055`), and airy diffused drop shadow (`0.048`) to eliminate murky bottom shadows on warm-sand and pure-white surfaces.
- **Iconic 1.5px Stroke Charter & 6-Variant Button Ceiling**: Replaced status dots and pastel notice washes with 1.5px optical linear icons and warm-sand neutral paper; locked `ToneButton` to `primary | secondary | ghost | destructive | link | accent`.
- **Unified Registry CSS Targets (`src/styles/*`)**: Aligned React (`base.json`, `fonts*.json`, `theme.json`, `themes/*.json`) and Vue (`tone-vue/base.json`) stylesheet targets to `src/styles/` and redirected legacy `/packs/tone/native/*` paths to canonical `/r/tone/native/*`.
