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

## [Unreleased]

### Added

- **Authentic Apple G² Optical Compensation (`--tone-g2-scale`) & 53-Rule 4-Layer Gate**:
  - Added `@supports (corner-shape: squircle)` optical compensation (`--tone-g2-scale`: `1.35` / `1.55` / `1.65` / `1.75` across `sm` / `md` / `lg` / `full` radius tiers, calibrated in `packages/tokens/src/schema/geometry.ts`, `tokens.css`, and `theme-engine.ts`) so Chromium 139+ `superellipse(1.75)` corners match Apple `CALayerCornerCurve.continuous` 45° softness without pinching while preserving exact nominal `6/10/16/22px` fallbacks on Safari/Firefox.
  - Added monotonic size-to-radius control proportions (`xs` `--tone-radius-sm`, `sm` `*0.8`, `md` `--tone-radius-md`, `lg`/`icon-lg` `*1.2`), `[class*="rounded-[inherit]"] { corner-shape: inherit }`, and G²-scaled concentric nesting (`--tone-radius-concentric` subtracting `pad * var(--tone-g2-scale, 1)`).
  - Promoted `TONE-018` Apple G² continuous geometry (raw Tailwind radii `rounded-xs..4xl`/`rounded-[Npx]`, inline/CSS `borderRadius` pixel literals, stale `superellipse(1.35)`, non-circular `rounded-full` capsules) to default **`MUST`** across all audit modes, added the 17th runtime visual guard **`TONE-VIS-G2`** (bringing the catalog to **53 orthogonal rules**: 24 static + 17 runtime visual + 12 runtime motion), and added permanent `[Lock G² · Geometry]` + `g2-geometry-gate.test.ts` CI gates.
- **Tactile Spring Physics, Motion Primitives & Charter-Compliant Variants**:
  - Shipped shared GPU-composited tactile & motion utilities (`.tone-lift`, `.tone-check-box`, `.tone-mark-pop`, `.tone-pop-in`, `.tone-rise-in`, `.tone-slide-in`, `.tone-swap-in`, `.tone-chevron`, `.tone-nudge`, `toneOverlayMotion`) with strict `<= 250ms` timing, dark-mode specular hairlines, and `!important` reduced/instant-motion guarantees.
  - Added charter-compliant variants across core, form, overlay, mobile, editorial, data, and AI families (`Input`/`Textarea`/`Select` `surface="soft"|"underline"`, `Checkbox` `variant="soft"|"card"|"pill"`, `RadioGroup` `variant="pill"`, `Switch`/`Rating` `success`/`danger` tones, `Spinner` `ring|dots|bars`, `Avatar` `ring|bordered` + group `spread`, `ListCell` `inset|card`, `Timeline`/`Stepper` `compact|card`, `BottomTabBar` `floating|docked`, `ConfirmDialog` `warning`, `Drawer` `inset`, `EmptyState` `compact|card`, `StatusView` `compact|inline`, `QrCode` `card|minimal`, `CitationChip` `default|pill|inline`, `VirtualDataGrid` `density`, `Kbd` `subtle|solid`, `Separator` `fade`, `SidebarNav` `compact|inset`, `Form`/`Fieldset` `density` + `subtle` + `formError`).
- **AI-Native Component Detail Experience**:
  - Streamlined component detail pages to a pure interactive preview stage paired with a 10-locale one-click AI Prompt card pointing directly to `/r/tone/api/<slug>.md` and `/packs/tone/SKILL.md`.

### Fixed

- Fixed Chromium/Blink selector-list invalidation from mixed `::-moz-range-thumb` rules in `07-a11y-print.css` (restoring true circular `round`/`superellipse(1)` on 1:1 avatars, radio rings, and thumbs), removed conflicting `transition-*` overrides on `.tone-pressable` / `.tone-lift` controls, eliminated frozen reduced-motion skeleton glare stripes, and calibrated Dark-mode polarity on semantic switch thumbs and inverted tooltips.

---

## [1.3.0] — 2026-12-19 — 11-Principle SSOT (`P0-06` Intuition First), Pure Architectural Neutral Default, 10-Locale Engine, Offline `tone.mjs principles` & Stronger Static Compliance Guards

### Added

- **11-Principle Single Source of Truth (`7 P0 + 4 P1`: `P0-01`–`P0-07`, `P1-08`–`P1-11`)**:
  - Added **`P0-06 · Intuition First (直觉优先)`** to `@tonenote/core` (`packages/core/src/principles.ts`), shifting `recognition-and-clarity` to `P0-07` and `P1-08`–`P1-11`, synced across `/system/principles`, homepage flip cards, `/r/tone/principles.json`, `SKILL.md`, `DESIGN.md`, `review.md`, `start.md`, `lite.md`, `r/tone/llms.txt`, `skill.mjs`, `entry.ts`, and all 10 site locales.
  - Added offline **`tone.mjs principles [p0|p1|<code|id>] [--raw] [--json]`** CLI subcommand backed directly by bundled `TONE_PRINCIPLES` (zero network required).
  - Auto-generated `review.md` and `r/tone/llms.txt` (upgraded from 5 hardcoded rules to 11 SSOT rules) and `start.md` directly from `TONE_PRINCIPLES`, eliminating copy drift across AI delivery artifacts.
- **10-Locale Content Engine & GenUI Comparison Route**:
  - Shipped full 10-locale content infrastructure (`zh`, `en`, `zh-tw`, `ja`, `ko`, `de`, `fr`, `es`, `pt`, `ar` with RTL support), consolidated `/skill` into `/ai`, and split `/comparisons/genui` with enhanced SEO/JSON-LD.

### Changed

- **Pure Architectural Neutral Default Palette & Refined Brand Mark**:
  - Switched the default canvas to zero-mud Pure Architectural Neutral (`#ffffff` Light / `#0a0a0b` Dark) with crisp contact shadows and Dark `1px` top specular rims; kept `sand`, `slate`, and `paper` as optional OKLCH presets.
  - Updated `ToneMark` geometric logo geometry and regenerated all brand icons/favicons (`logo-*.svg`, `favicon.*`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`).
- **GenUI Prompts, Recipes & Terminology Cleanup**:
  - Embedded the 11-principle Tone rules directly into `@tone-ui/json-render` `TONE_CATALOG_RULES` (`catalog.prompt()`).
  - Cleaned all 6 golden recipes (`settings`, `dashboard`, `list-detail`, `auth`, `modal-form`, `landing`) and `lite.md`: removed stale energy-grid domain copy (`Net arbitrage`, `peak-shaving`, `Grid telemetry`), invalid `<ToneCard radius="xl">`, dead `Close` button, vague `Reset` CTA, and mixed `site`/`workspace` wording.
  - Replaced stale `Radix Sand` / `warm-sand` / `Architectural Sand` references across bundler descriptions, native exporters, OpenUI adapter, and Email compiler, and removed cliché placeholders (`Acme Studio`, `name@company.com`, `acme-core`, `docs.acme.dev`).
- **Site & Agent CLI Parity**:
  - Updated `buildToneUiAgentGuide` (`zh`/`en`) and `buildProjectGuardrailBlock` (`tone.mjs init --gate`) to include all 4 P1 rules (`P1-08`–`P1-11`) while staying within the `1250B` `AGENTS.md` budget; fixed `/skill/review.md` link from `/skill` to `/ai`.

### Security & Static Compliance

- **Strengthened 3 Existing Static Audit Rules (52-Rule Catalog Unchanged)**:
  - `TONE-013`: added cliché placeholder detection (`Acme`, `Lorem ipsum`, `示例标题`, `name@company.com`).
  - `TONE-021`: banned non-card `<ToneCard radius="none|sm|xl|2xl|3xl|full">` (only `md | lg` allowed).
  - `TONE-019`: added blocking `window.alert`/`confirm`/`prompt()` detection and CJK IME `isComposing` Enter-to-submit checks on input components.
- Resolved `Lock C · Dogfood-Only` and `site-compliance.test.ts` findings on `principles-essay.tsx` counterexample cards (`font-serif`, focus recovery, `16px` mobile input floor).

---

## [1.2.1] — 2026-12-16 — Light Canvas De-Dirt Calibration

### Changed

- **Sand light canvas recalibrated to remove the gray-yellow cast on large surfaces while preserving the warm-alabaster identity**: `--tone-bg` `#f7f7f5` → `#fafaf9`, `--tone-bg-subtle` / `--tone-bg-sidebar` `#f2f2ef` → `#f7f7f5`, `--tone-bg-stage` / `--tone-bg-recessed` `#eeeeea` → `#f3f3f0`, and `--tone-border` `#e6e6e1` → `#e8e8e3`. Light glass bar fills follow the new canvas RGB `rgba(250, 250, 249, …)`.
- Regenerated all downstream artifacts (`tokens.css`, theme presets, native fallbacks, Satori/Takumi OG templates, `tone.mjs`, `SKILL.md`, DTCG/registry docs) through `pnpm run build:registry`; `theme-engine.ts` now guards accent inks against the Sand canvas bg from the single-source preset instead of a hardcoded hex.

### Verification

- `pnpm test` (552/552), `pnpm typecheck`, `pnpm lint`, `pnpm run verify:visual` (16 `TONE-VIS-*`), `pnpm run verify:motion` (12 `TONE-MOT-*`), and `pnpm run verify:snapshots` all pass with refreshed Light + Dark baselines.

---

## [1.2.0] — 2026-12-16 — Three-Layer 52-Rule CDP Verification, Single-Source Physics Motion, 3-File Blind Review, 10-Locale Site & 6 Native Bridges

### Added

- **Zero-Playwright Node 22+ Native CDP Engine, Offline Comparator & Cross-Platform Spring CLI (`tone.mjs`)**:
  - Added native WebSocket CDP browser runner (`scripts/skill-cli/{chrome,cdp-client,static-server,steps-engine,verify,workspace}.ts`) powering `tone.mjs verify [--review-pack] [--sheet] [--steps] [--compare] [--motion]` with automatic Playwright fallback, exit-code `75` timeout retry, dual-pass Chrome profile cleanup, WebP review-pack compression (`<= 1600px`), and automatic `.tone/.gitignore` workspace isolation (never mutating project root `.gitignore`).
  - Added pure-TypeScript offline single-file HTML comparator (`tone.mjs compare`) supporting migration Before/After diffs, Light/Dark side-by-side comparison, 6 official OKLCH presets, and `.tone/verify` evidence packs with CSP sandboxing and `data-vt="reshape"` anti-ghosting.
  - Added `tone.mjs spring [snappy|tactile|fluid|gentle|pressRelease|all|<k,d[,m]>|r:<sec>,b:<bounce>]` to emit single-source CSS `linear()`, Motion React, SwiftUI, and Jetpack Compose spring parameters with Tone UI restraint checks.
  - Added safe, non-blocking `tone.mjs check-update` (`2s` timeout, `10m` throttle, `1h` backoff, `.git` checkout silence, read-only by default; explicit `--update` verifies SHA-256 checksums in `/.well-known/skills/index.json` and runs `node --check` under an allowlisted env before atomic replacement) and tightened `tone.mjs sync` to read-only for local scripts unless `--self-update` is passed.
  - Added zero-execution HTML inline `<script>` syntax checking (`scripts/skill-cli/inline-js-check.ts`) inside `tone.mjs audit`.
  - Mirrored canonical `SKILL.md` and `scripts/tone.mjs` to repo-root `skills/tone-ui/` (byte-for-byte verified by `validate:registry`) to enable cross-platform `npx skills add realchendahuang/tonenote` alongside `npx skills add https://tonenote.chendahuang.com`.
- **52 Orthogonal Three-Layer Checks (`/r/tone/audit-rules.json`)**:
  - Upgraded `packages/vanilla/src/inspector.ts` (`v1.2.0`, headless IIFE inlined into `tone.mjs verify`) from 8 to **16 runtime visual DOM/CSS guards** (`TONE-VIS-*`) with `oklch()`/`color-mix()` color parsing + cache, `Range.getClientRects()` + `elementsFromPoint` hit-stack backdrop contrast, `::placeholder` & Dark `--tone-bg` fallback, and calibrated Tone UI guards for status-dot/pastel slop, weight balance, stuck hero elements, mobile input ergonomics, clipped dialog actions, track proportion, tight leading, and bilingual prose leaks.
  - Added shared **12-rule pure-accident runtime motion gate** (`scripts/motion-audit-core/`, `TONE-MOT-001`–`TONE-MOT-012`, `pnpm run verify:motion`, and `tone.mjs verify --motion`) testing `normal`, `prefers-reduced-motion: reduce`, and `data-tone-motion="instant"` with `RAF_CLOCK`, `LOAF_OBSERVER`, `10×` slow-mo contact sheets, rapid-toggle checks, and `30ms` timer-desync detection.
  - Exported all **52 orthogonal rules** (`24` static RFC 2119 + `16` runtime visual + `12` runtime motion) into `/r/tone/audit-rules.json`, fused `inspectToneDocument` into `apps/web/e2e/visual-audit.spec.ts`, and wired `verify:motion` into `pnpm run check:full` and `pnpm deploy`.
- **Single-Source Motion Physics Schema & Zero-Dependency WAAPI `motion-kit`**:
  - Created `packages/tokens/src/schema/motion.ts` (enforced by compile-time invariants in `validate.ts`) driving calibrated `linear()` CSS spring curves, `--tone-ease-exit` / `--tone-ease-exit-spatial` accelerating exits, and synchronized SwiftUI & Jetpack Compose `SpringSpec` exports.
  - Shipped `< 3.5 KB` zero-dependency WAAPI primitives (`packages/core/src/web/motion-kit.ts`: `toneSpring`, `tonePlay`, `tonePress`, `toneEnter`, `toneExit`, `toneStagger`, `toneFlip`, `toneMorphClip`, `toneDrag`).
- **Skill 2.0 Protocol, 3-File Blind Review Isolation & Single-Source Host Matrix**:
  - Upgraded `SKILL.md` / `DESIGN.md` and `scripts/build-progressive-docs.ts` with 5-path task intent triage (`start.md <= 2.5 KB`), read-only `allowed-tools` + prompt-injection data boundaries, and physical 3-file review separation (`guides/review-dispatch.md` for authors vs. `guides/critic.md` and `guides/ux-walkthrough.md` for isolated reviewers) plus `guides/workdir.md`.
  - Extracted canonical coding-agent host targets into `packages/core/src/hosts.ts` with automated 1:1 parity enforcement across `install.sh`, `tone.mjs init`, and `@tonenote/cli`.
- **Multi-Locale Site (10 Languages), 6 Native Token Bridges, New Website Hubs & Acknowledgments**:
  - Expanded website localization to 10 locales (`en`, `zh`, `ja`, `zh-tw`, `ko`, `fr`, `de`, `es`, `pt`, `ar`) and added interactive `/comparisons` (dual-track 5-way Design System + 5-way GenUI Runtime comparisons), `/skill`, and `/showcase` routes alongside `docs/09-generative-ui-architecture.md` and `docs/comparisons/tone-ui-vs-{shadcn-base-ui-oil-ui-impeccable,openui-json-render-a2ui-ag-ui}.md`.
  - Expanded single-source native token exports to **6 platforms** (adding Flutter `ToneTokens.dart`, React Native `ToneTokens.rn.ts`, and HarmonyOS ArkUI `ToneTokens.ets`), added modular GenUI registries (`json-render-{core,openui,protocols,channels,devtools}.json`), Next.js Satori & Nuxt Takumi OG cards, Vue GenUI (`/r/tone-vue/genui.json`), and VitePress/Starlight/Fumadocs CSS bridges.
  - Added dedicated **Acknowledgments** sections in `README.md`, `README.zh-CN.md`, and `/about#acknowledgments` crediting Oil UI (`oil-oil/oil-ui`), Base UI, shadcn/ui & shadcn-vue, components.build, Radix Colors, Apple HIG, Emil Kowalski & Rauno Freiberg, Vercel `json-render` / `skills.sh`, Impeccable, open standards, and open-source typography/icon ecosystems.

### Fixed & Calibrated

- **Motion & A11y Hardening**: Fixed `07-a11y-print.css` (`1ms -> 0ms` + 7 missing reduced-motion selectors), Vue 3 overlay exit transitions & `ToneDialog.vue` transform centering collision, Vanilla overlay/toast exit & focus/scroll locks + `--tone-indicator-*` CSS wiring, React `ToneSheet` modal scroll-lock/focus trap, `ToneMorphCard` aspect-ratio clip guard, `ToneAccordion`/`ToneCollapsible` zero-reflow CSS Grid `grid-template-rows` transitions, `.tone-nav-popup` compositor-only transitions, and `ToneMarquee` `:has(:focus-visible)` + offscreen `IntersectionObserver` pause.
- **Website, Demo Data & Bundle Craft**: Unified all component catalog demos and recipes onto the realistic `Alder Grid` (`桤木电网`) domain universe (clearing self-referential placeholders and stray `v1.0` strings), upgraded `/system/motion` with interactive First-Frame & 6-Guardrail labs, cleared remaining `TONE-024` decorative dots on `/about` & `/system/platforms`, synced `/ai` and Home scenes to the 52-rule CLI/CDP workflow, and minified embedded HTML/JS probes inside `tone.mjs` (`495.7 KB` → `442 KB`).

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
