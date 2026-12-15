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

## [1.1.0] — 2026-12-15 — Tone GenUI 2.0: Full-Stack Multi-Framework, Protocol, Channel & Native Generative UI

### Added

- **58-Component Constrained Generative UI Catalog & Compact Prompt Compiler (`@tone-ui/json-render`)**:
  - Expanded default `toneCatalog` and real React `toneRegistry` from 26 core primitives (`toneCoreCatalog`) to **58 real Tone UI components** across 8 canonical categories (`layout`, `feedback`, `input`, `navigation`, `data`, `charts`, `overlay`, `ai`), with declarative `Tabs` `slot` panel routing, `Form` submit validation gates, inline array data/chart props, and `catalog.extend({ components, actions, functions })`.
  - Switched `catalog.prompt()` default output to single-line TypeScript compact signatures with feature-gated section pruning and `includeGroups` / `includeComponents` subsetting (~69% token reduction vs. `format: "verbose"`).
- **Framework-Agnostic Core Runtime, True Streaming & Self-Healing Repair (`@tone-ui/json-render/core` & `./stream`)**:
  - Extracted zero-dependency `createToneRendererRuntime`, `$repeat` (`$item`/`$index` closure freezing), 18 whitelisted pure `$fn` functions, declarative field validation (zero model-controlled `new RegExp`), and a local observability `ToneGenUIEventBus`.
  - Delivered line-buffered incremental streaming (`createToneStreamParser`, `consumeToneSpecReadableStream`) with Markdown + fenced ` ```tone-ui ` mixing, single-line error isolation, monotonic silent skipping while `isStreaming`, `ToneElementErrorBoundary` last-valid-frame retention, structural memoization, and pure Web Standard `TransformStream` self-healing repair (`createToneRepairStream`, `buildToneRepairPrompt`).
- **Chat × ArtifactCanvas × HITL Tools (`@tone-ui/json-render/chat`)**:
  - Added `ToneGenUIMessage` (mixed streaming Markdown, inline `ToneSpecRenderer`, one-click `ToneArtifactCanvas` inspection with Myers diff & version history, persisted form state, and action continuation) plus Vercel AI SDK-compatible `createToneGenUITools` separating non-blocking `present` from HITL-blocking `prompt`.
- **Vue 3 & Vanilla DOM GenUI Renderers (`@tone-ui/vue/genui`, `@tone-ui/vanilla`)**:
  - Shipped Vue 3 `ToneSpecRenderer` + `useToneSpecRuntime` wired to all 37 official Tone Vue SFCs + full 58-component semantic fallbacks and `onErrorCaptured` frame preservation.
  - Shipped zero-dependency Vanilla DOM `mountToneSpec` keyed reconciler adhering to `Tone DOM Contract v1` with zero `innerHTML`.
- **W3C WebMCP Bidirectional Bridge (`@tone-ui/json-render/webmcp`)**:
  - Added opt-in `agent={toneAgent}` on `ToneSpecRenderer` and `attachToneSpecToAgent(runtime, agent)` exposing Surface-level live snapshots, bound-field-only `setField`, `validateForm`, and risk-mapped Catalog Actions (`read -> safe`, `write -> confirm`, `destructive -> destructive`) under one fail-closed human approval gate.
- **100% Pure-Static Offline GenUI DevTools (`@tone-ui/json-render/devtools`)**:
  - Shipped `ToneGenUIDevtools` (embedded live on `/ai` with real 58-component `toneCatalog` + `toneRegistry`) featuring `mulberry32` deterministic stream replay, batch-vs-stream convergence verification (`converged`/`diverged`), 5 inspection tabs, group-filtered prompt token budget comparison, JS `Proxy` mock action sandbox with interactive destructive approval, and live WebMCP telemetry — zero CDN, zero network calls, zero telemetry.
- **Standard Google A2UI v1.0 & AG-UI Protocol Adapters (`@tone-ui/json-render/a2ui` & `./ag-ui`)**:
  - Added bidirectional Google A2UI v1.0 runtime adapter (`createSurface`, `surfaceUpdate`, `dataModelUpdate`, `beginRendering`, `deleteSurface`, `userAction`) and zero-dependency AG-UI SSE/event stream adapter (`createToneAgUiAdapter`, `createAgUiSseParser`) with prototype-pollution and URL safety guards.
- **Zero-Dependency OpenUI 4-Layer Compatibility (`@tone-ui/json-render/openui` & `/r/tone/openui-library.json`)**:
  - Added dependency-injected `createToneOpenUILibrary` (React & Vue), zero-prompt-rewrite `OPENUI_COMPONENT_COMPAT_MAP` (77 aliases), `fromOpenUIParseResult -> ToneSpec` security-sanitized converter, static `/r/tone/openui-library.json` endpoint, and standalone `examples/openui-tone-ui/` integration template with zero `@openuidev/*` hard dependencies.
- **8 Native IM & Email Channel Compilers (`@tone-ui/json-render/channels`)**:
  - Added Anti-LCD universal spec engine (`createToneChannelEngine`, `createMemoryChannelStore`) with normalized 3-primitive interactions and zero-LLM in-place card updates targeting **Feishu Card JSON 2.0**, **DingTalk Interactive Card**, **WeCom Template Card**, **Slack Block Kit**, **Discord Components V2**, **Microsoft Teams Adaptive Cards 1.5**, **Telegram Bot Rich/Keyboard** (with 64B UTF-8 callback codec), and **Email Inline-CSS HTML** (sourced directly from Radix Sand single-source token palettes).
- **Native GenUI Packages (SwiftUI, Jetpack Compose, WeChat Mini Program) & Zero-Dep CLI GenUI (`@tonenote/cli`)**:
  - Shipped standalone native GenUI packages (`packages/native-swift/`, `packages/native-kotlin/`, `packages/native-miniprogram/`) covering full 58-component rendering, native Canvas charts, RFC 6902 streaming, `$fn` pure functions, and fail-closed approval gates.
  - Enhanced `@tonenote/cli` (zero dependencies) with automatic coding-agent environment detection, idempotent `tonenote init-agent` marker injection, and offline `tonenote genui prompt` / `tonenote genui validate` subcommands.

---

## [1.0.1] — 2026-12-15 — Floating Overlay Glass Legibility & Mobile Compositor Fix

### Fixed & Calibrated

- **Floating Overlay Glass Opacity & Blur Calibration (`.tone-glass-floating`)**: Raised default floating overlay opacity from `0.74` to `0.88` (Light `rgba(255, 255, 255, 0.88)`) and `0.90` (Dark `rgba(28, 28, 26, 0.9)`) with deeper `24px` frosted diffusion (`--tone-glass-floating-blur: 24px`) so dense popovers, dialogs, command palettes, menus, and theme panels never let underlying page text bleed through. Re-calibrated `clear < regular < frosted < tinted` clarity stops monotonically and added compile-time schema invariants in `packages/tokens/src/schema/validate.ts`.
- **Zero-Backdrop-Root & Scroll-Layer Isolation on Animated Overlays**: Eliminated ancestor `opacity < 1` Backdrop Root traps and same-element `overflow-y: auto` + `backdrop-filter` mobile Safari/Chromium compositor displacement bugs by merging animated `.tone-glass-floating` shells with finite opacity tweens (`160ms` enter / `110ms` exit) and isolating vertical scrolling inside dedicated inner scroll containers (`GlobalThemeStudio`, `ToneFloatingBar`, `TonePromptComposer`, `ToneChart` tooltips, `ToneChatThread`, `ToneDynamicPill`, `ToneSelectionToolbar`).
- **Cascaded Host Positioning (`:where([data-tone-glass-host])`)**: Lowered `[data-tone-glass-host]` specificity to zero so `fixed` / `absolute` floating overlay surfaces never collide with `position: relative` in layered or standalone CSS imports.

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
