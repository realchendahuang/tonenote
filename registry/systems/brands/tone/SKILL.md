# Tone UI (`tone`, v1.1)

**Progressive-Disclosure-First, Framework-Agnostic Brand House Design System**: a pure Web Core (`@tone-ui/tokens` + `@tone-ui/css` `@layer` recipes & `.tone-app` CSS gravity floor + zero-framework `@tonenote/core` + `Tone DOM Contract v1`) paired with tiered framework delivery — **React 19 Full Tier** (`@base-ui/react` + `motion/react`), **Vue 3 / Nuxt Core Tier** (`@tone-ui/vue` SFCs + GenUI runtime + `@tone-ui/sdk` Vue adapter), **Vanilla HTML / JS Core Runtime** (`tone.css` + `tone-vanilla.js` + `tone-sdk.js`), and **Svelte 5 CSS & Contract Blueprint** (`tone.css` + `Tone DOM Contract v1`), plus **Constrained Generative UI** (`@tone-ui/json-render`) and native token & GenUI packages for **iOS SwiftUI**, **Android Jetpack Compose**, and **WeChat Mini Program**.

Foundations: **Radix Colors `Sand`** warm-alabaster canvas (`#f7f7f5` Light lifting `#ffffff` cards / `#111110` Dark with `1px` specular rim) · **Pure Ink Monochrome** default accent (`#1a1a17` Light / `#eeeeec` Dark, AAA `>= 16:1`, plus curated OKLCH presets) · **WCAG + APCA 4-tier ink ladder** & **WCAG 1.4.11 >= 3:1 control borders** · **Self-hosted Flagship Bilingual Typography** (`Instrument Sans` + `Inter v4.1 opsz` + **MiSans VF** default / **HarmonyOS Sans** / **OPPO Sans 4.0** / **System Native** + `IBM Plex Mono`) · **Apple G² continuous squircle** (`--tone-corner-shape`) · **Three-tier density** (`compact` / `default` / `spacious`) · **Pure CSS overlay-only glass**.

> **Charter**: **Simple, not simplistic; restrained, not loud** (简约不简单，克制不放肆) — 90% warm-neutral ground, 9% monochrome ink hierarchy, max 1% accent; plain neutral layout panels; pure CSS glass strictly on overlays; **hard `12px` typography floor, `400/500/600` weights only, zero ALL-CAPS tracked eyebrows, zero explanatory filler subtitles, zero half-migrated palettes**.

## Progressive Disclosure Retrieval (L0 -> L1 -> L2 -> L3)

**Anti-Bloat Rule (`MUST`)**: **NEVER** dump 170 KB `tokens.css` or 20–90 KB `docs/<slug>.md` into model context. Start small at L0 and pull only the exact L1/L2 cards required for the active file batch:

| Level | Path (`https://tonenote.chendahuang.com`) | Purpose |
| :--- | :--- | :--- |
| **L0** | `/r/tone/start.md` (`<= 2.5 KB`) · `/r/tone/lite.md` (`<= 4.5 KB`) | Task Triage Router & 5 redlines · Golden-15 narrow menu + `.tone-app` floor for fast/small models |
| **L1** | `/r/tone/guides/{align,critic}.md` · `/r/tone/stacks/{react,vue,svelte,html,native}.md` | 4-phase alignment protocol, `Generator != Critic` rubric, and per-stack setup |
| **L1** | `/r/tone/index/intents.md` · `/r/tone/index/{layout,forms,data,feedback,navigation,ai,blocks}.md` | Bilingual (ZH/EN) intent router & auto-generated scenario catalogs |
| **L1** | `/r/tone/tokens/{core,typography,elevation,motion}.md` · `/r/tone/rules/{color,typography,layout,copy,motion,a11y}.md` | Core 15 tokens (`< 1.5 KB`), split token sheets, and topic rule cards |
| **L2** | `/r/tone/api/<slug>.md` · `/r/tone/recipes/{index,settings,dashboard,list-detail,auth,modal-form,landing}.md` · `/r/tone/retrieval-map.json` | AST-verified slim component APIs (~1.8 KB, no full TSX source), 6 copy-paste screens, and machine map |
| **L3** | `/r/tone/docs/<slug>.md` · `/r/tone/manifest.json` · `/r/tone/llms.txt` · `/packs/tone/DESIGN.md` | Full source code & complete specification (load **only** when editing component internals) |

## CSS Gravity Floor & Self-Healing (`.tone-app` + `tone.css` + `tailwind-v4.css`)

- Load `https://tonenote.chendahuang.com/packs/tone/tone.css` (or `tokens.css` + `tailwind-v4.css`) and add class `.tone-app` to the application root.
- **Bare-HTML Semantic Floor (`@layer tone.base`)**: Inside `.tone-app`, bare semantic HTML tags (`h1`–`h4`, `p`, `a`, `button`, `input`, `select`, `textarea`, `table`, `dialog`, `hr`, `fieldset`, `details`, `code`, `pre`, `kbd`) automatically inherit Radix Sand surfaces, warm hairlines, `400/500/600` weights, `>= 12px` floor, Apple G² squircle geometry, double-ring `:focus-visible`, and Light/Dark parity.
- **Slot Recipes & Nested-Card Self-Healing (`@layer tone.components`)**: Use coarse layout helpers (`.tone-page`, `.tone-stack`, `.tone-section`, `.tone-section-header`, `.tone-settings-group`, `.tone-settings-row`, `.tone-metric-grid`, `.tone-toolbar`, `.tone-empty-state`); nested `.tone-card .tone-card` / `[data-slot="card"] [data-slot="card"]` automatically self-heal into borderless recessed `--tone-bg-subtle` surfaces.
- **Tailwind v4 Gravity Bridge (`/packs/tone/tailwind-v4.css`)**: Maps Tone radii, shadows, fonts, and semantic colors into `@theme` so even default Tailwind utility habits pull cleanly into Tone UI physics.

## Universal 4-Phase Alignment & Critic Protocol (Zero IDE Lock-In)

Works identically with shell access or in zero-shell web chat (full protocol at `/r/tone/guides/align.md`):

1. **Phase 1 — Foundation + Full File Inventory**:
   - Load `tone.css` / `tokens.css` + `tailwind-v4.css`, self-host fonts (`/r/tone/fonts.json` or offline GitHub Releases `fonts-v1` tarballs; **never** hotlink `tonenote.chendahuang.com/fonts/*`), and enable `.tone-app` + Light/Dark polarity.
   - Enumerate **every** UI/style file in scope before editing any page (CLI: `tone.mjs scan src/ --write-plan` + deterministic cleanup `tone.mjs fix src/ --write`; zero-shell: maintain an explicit file checklist).
2. **Phase 2 — Anchor Page (Prove the Standard)**:
   - Migrate 1 primary screen 100% end-to-end using slim `/r/tone/api/<slug>.md` cards (or `/r/tone/recipes/*.md`). Replace hand-styled raw controls with real `Tone*` components or `.tone-*` contract classes; eliminate all Tailwind default palettes (`bg-white`, `bg-gray-*`, `text-slate-*`, `border-zinc-*`, `text-blue-*`), default radii/shadows (`rounded-lg`, `shadow-sm`), and hardcoded `#hex`/`rgb()`.
3. **Phase 3 — Scoped Batch Rollout (1–3 Files Per Turn)**:
   - Migrate remaining inventoried files in order (Shared UI -> App shells -> Feature pages -> Overlays) at **1–3 files per turn** so zero files are skimmed or left half-migrated.
   - **React 19**: `npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/<slug>.json` (`@base-ui/react` + `motion/react` + `lucide-react`; zero `@radix-ui/*`, zero `asChild`).
   - **Vue 3 / Nuxt (Core Tier · 37 SFCs)**: `https://tonenote.chendahuang.com/r/tone-vue/<name>.json` + `/r/tone-vue/sdk.json` (`@tone-ui/vue` + `@tone-ui/sdk` Vue adapter + `lucide-vue-next`; never paste JSX into `.vue`).
   - **Svelte 5 (CSS & Contract Blueprint) / Vanilla HTML (Core Runtime)**: Follow `Tone DOM Contract v1` (`/r/tone/contracts.json`), `tone.css` / `tone.min.css`, and optional `tone-vanilla.js` / `tone-sdk.js` (no official `.svelte` component package is shipped yet).
   - **Headless SDK & Constrained Generative UI**: `/r/tone/sdk.json` (`@tone-ui/sdk`) and `/r/tone/json-render.json` (`@tone-ui/json-render` with compiled static catalogs at `/r/tone/catalog.json`, `/r/tone/a2ui-catalog.json`, and `/r/tone/openui-library.json`).
4. **Phase 4 — Copy Diet + Independent Critic + Runtime/Static Verification**:
   - Run a **dedicated subtraction pass** deleting ALL-CAPS tracked eyebrows, `01 ·` prefixes, `<p className="text-xs">`, and explanatory filler subtitles.
   - Run the adversarial **Independent Design Critic** (`/r/tone/guides/critic.md`, `Generator != Critic` 8-item binary rubric).
   - **Zero-Dependency Browser Inspector (any browser, any stack, zero Node)**: Load `https://tonenote.chendahuang.com/packs/tone/tone-inspector.js` via DevTools console or `<script>` to inspect live tokens, fonts, WCAG contrast, nested borders, and overflow, and copy the Markdown critique report.
   - **Optional Offline Skill CLI (`tone.mjs`)**:
     ```bash
     node <skill-dir>/scripts/tone.mjs start
     node <skill-dir>/scripts/tone.mjs lite
     node <skill-dir>/scripts/tone.mjs api button dialog
     node <skill-dir>/scripts/tone.mjs recipe settings
     node <skill-dir>/scripts/tone.mjs guide align
     node <skill-dir>/scripts/tone.mjs scan src/ --write-plan
     node <skill-dir>/scripts/tone.mjs fix src/ --write
     node <skill-dir>/scripts/tone.mjs audit src/ --align --receipt
     node <skill-dir>/scripts/tone.mjs init --gate
     node <skill-dir>/scripts/tone.mjs verify http://localhost:3000
     ```

## ❌ AI Slop vs ✅ Tone UI (Copy & Migration Redlines)

```tsx
// ❌ NEVER ship half-migrated colors, eyebrows, or explanatory filler subtitles
<section className="bg-white border border-gray-200 rounded-lg p-6">
  <span className="text-xs uppercase tracking-wider text-gray-400">01 · WORKSPACE</span>
  <h2 className="text-lg font-bold text-slate-900">Team Settings</h2>
  <p className="text-xs text-[var(--tone-ink-muted)] opacity-70">
    Manage your team preferences, roles, and notification settings here.
  </p>
</section>

// ✅ Tone UI: pure semantic tokens, .tone-card (16px radius-lg), 400/500/600 weights, zero filler microcopy
<section className="tone-card p-5">
  <h2 className="text-[18px] font-semibold text-[var(--tone-ink)]">Team settings</h2>
</section>
```

## Multi-Framework Adapter Matrix

| Capability | React 19 (Full Tier) | Vue 3 / Nuxt (Core Tier · 37 SFCs) | Vanilla HTML (Core Runtime) | Svelte 5 (CSS & Contract Blueprint) |
| :--- | :--- | :--- | :--- | :--- |
| **Tokens & Floor** | `tokens.css` + `tone.css` + `tailwind-v4.css` | `tone.css` + `tone.min.css` | `tone.css` / `tone.min.css` + `.tone-app` | `tone.css` / `tone.min.css` + `.tone-app` |
| **Pure TS Core** | `@tonenote/core` | `@tonenote/core` (`lib/tone-core.ts`) | `tone-vanilla.js` / `tone-sdk.js` | `@tonenote/core` / `tone-sdk.js` |
| **Headless Primitives** | `@base-ui/react` + `@tone-ui/sdk` | `@tone-ui/vue` SFCs + `@tone-ui/sdk` Vue adapter | Native `<dialog>` / Popover + `tone-sdk.js` | `Tone DOM Contract v1` + `tone-sdk.js` |
| **Motion & Icons** | `motion/react` · `lucide-react` (`1.5px`) | CSS springs · `lucide-vue-next` (`1.5px`) | `@starting-style` · Lucide SVG (`1.5px`) | Svelte `transition:` · `lucide-svelte` (`1.5px`) |
| **Registry / Spec** | `/r/tone/<slug>.json` · `/r/tone/api/<slug>.md` | `/r/tone-vue/<name>.json` · `/r/tone-vue/sdk.json` | `/r/tone/stacks/html.md` · `/r/tone/contracts.json` | `/r/tone/stacks/svelte.md` · `/r/tone/contracts.json` |

## Constrained Generative UI & Protocol Architecture (`@tone-ui/json-render`)

Tone UI ships a zero-drift, security-hardened Generative UI runtime built strictly on standard Flat Element Map JSON (`{ root, elements, state }`) + RFC 6902 JSONL patch streams (never ad-hoc positional DSLs; always inline array props for data and charts):

- **Compact Prompt Compilation & Catalog Extensibility**: `catalog.prompt()` defaults to single-line TypeScript signatures with feature-gated section pruning and group/component subsetting (preserving verbose fallback), plus `catalog.extend()` for domain additions.
- **Framework-Agnostic Core, Streaming Tolerance & Self-Healing (`./core`, `./stream`)**: Zero-dependency `createToneRendererRuntime` drives React, Vue (`@tone-ui/vue/genui`), and Vanilla (`@tone-ui/vanilla`) renderers with line-buffered Markdown + fenced `tone-ui` streaming, single-line error isolation, silent forward-ref skipping while streaming, per-node last-valid-frame `ToneElementErrorBoundary`, `$repeat` (`$item`/`$index`), whitelisted pure `$fn` helpers, declarative field validation (zero model-controlled `RegExp`), local `ToneGenUIEventBus`, and pure Web `TransformStream` self-healing (`createToneRepairStream`).
- **Chat × ArtifactCanvas × HITL (`./chat`) & W3C WebMCP (`./webmcp`)**: `ToneGenUIMessage` pairs streaming Markdown, inline GenUI, and `ToneArtifactCanvas` inspection with non-blocking `present` vs. HITL-blocking `prompt` tool adapters. Explicit opt-in (`agent={toneAgent}` / `attachToneSpecToAgent`) bridges live GenUI Surfaces to `@tone-ui/sdk` + W3C WebMCP (`navigator.modelContext`) with bound-field-only writes and unified fail-closed approval for `destructive` actions.
- **Pure-Static Offline DevTools (`./devtools`)**: `ToneGenUIDevtools` delivers deterministic `mulberry32` stream replay, batch-vs-stream convergence checks, prompt token comparison, and JS `Proxy` mock-action/approval sandboxing with zero external CDN or telemetry.
- **Open Standards & Ecosystem Bridges (`./a2ui`, `./ag-ui`, `./openui`, `./channels`)**: Native bidirectional Google A2UI v1.0 runtime adapter, zero-dependency AG-UI SSE event stream adapter, zero-hard-dependency OpenUI compatibility bridge & `/r/tone/openui-library.json` manifest, and Anti-LCD native compilation to IM & Email channels (Feishu Card JSON 2.0, DingTalk, WeCom, Slack Block Kit, Discord Components V2, Teams Adaptive Cards 1.5, Telegram Bot, and Radix Sand inline-CSS Email HTML) with zero-LLM in-place updates.
- **Native Platforms & Zero-Dep CLI**: Independent native GenUI packages (`packages/native-swift/` SwiftUI, `packages/native-kotlin/` Jetpack Compose, `packages/native-miniprogram/` WeChat Mini Program) mirror the exact spec, security, and approval contract; `@tonenote/cli` detects coding-agent environments automatically and provides offline `tonenote init-agent`, `tonenote genui prompt`, and `tonenote genui validate`.

## Non-Negotiable Rules (RFC 2119 `MUST` · `TONE-001`–`TONE-024`)

### 1. Semantic Tokens, 4-Tier Ink, Control Borders & Polarity
- Consume verified `--tone-*` semantic tokens exclusively; never hardcode `#hex`/`rgb()`/`hsl()`, never leave Tailwind default palettes (`bg-white`, `bg-gray-*`, `text-slate-*`, `border-zinc-*`, `text-blue-*`), never use raw `--tone-neutral-*` steps, and never invent undeclared `--tone-*` variables.
- **4-Tier Ink Ladder**: `--tone-ink` (headings/body/active) · `--tone-ink-secondary` (all legible nav, tabs, form labels, table headers) · `--tone-ink-muted` (counts/timestamps/metadata only) · `--tone-ink-faint` (placeholders and quiet icons only). **Never** stack `opacity-*` double-dimming onto `--tone-ink-muted` or `--tone-ink-faint`; use `--tone-ink-disabled` for disabled states.
- **WCAG 1.4.11 Control Borders**: Keep `--tone-border-control` (`>= 3.0:1`) on bare indicators (`ToneCheckbox`, `ToneRadioGroup`) paired with `--tone-input-trough`; pair `.tone-field-surface` (`--tone-border-control-soft` + `--tone-input-trough`) on all form inputs & picker triggers; reserve `--tone-border` for quiet dividers.
- **Polarity Safety (`TONE-016`)**: Never pair inverting `--tone-ink-on-primary` / `--tone-bevel-primary` with colored surfaces (`--tone-accent*`, `--tone-danger*`, `--tone-success*`, `--tone-warning*`, `--tone-info*`, `--tone-ai*`); always use `--tone-ink-on-accent` / `--tone-bevel-solid`.

### 2. Geometry, Container Hierarchy & 9 Component Family Visual Charters (`TONE-007` / `TONE-018`–`TONE-024`)
- Set at most one `[data-tone-density="compact"|"default"|"spacious"]` per view; use `--tone-z-base` through `--tone-z-tooltip` (`0..80`, never `z-[999]` / `z-[9999]`).
- Separate sections with whitespace and tonal fills (`--tone-bg-subtle` / `--tone-bg-card`) — never nest bordered cards inside bordered cards (`TONE-020`) or bypass `--tone-radius-*` / `--tone-shadow-*` with Tailwind default geometry (`TONE-018`).
- **Overlay-Only Glass (3 Primitives Only; Tier 2 `Vessel` Retired · `TONE-007` `MUST`)**: Only `.tone-glass-bar` (sticky bars), `.tone-glass-floating` (dialogs, popovers, menus, floating bars, docks, toasts), and `.tone-glass-pill-active` (horizontal switcher/pagination active droplet). Permanently ban `.tone-glass-vessel`, `tier="vessel"`, `preset="card"`, glass cards/inputs/badges/accordions/buttons, neon `drop-shadow(0 0 ...)`, and inline `backdropFilter:` double-blur (`TONE-023`).
- **Button Ceiling (6 Variants · `TONE-021`)**: Strictly `primary | secondary | ghost | destructive | link | accent` (`secondary` is the sole elevated paper neutral secondary button). Ban `outline`, `soft`, `soft-accent`, `soft-danger`, `glass`, `seal`, `danger`.
- **Form Fields & Pickers**: All input & picker triggers share `.tone-field-surface` (opaque recessed `--tone-bg-input` + `--tone-input-trough`); ban `surface="glass"|"subtle"` and default glass on `Select`.
- **Horizontal Switchers vs. Vertical Nav**: Horizontal tabs, segmented controls, toggle groups, filter strips, and pagination use solely **Zero-Track Airy Liquid Droplet Glass** (`.tone-glass-pill-active` + `radius-pill` + `corner-shape: round`, inactive `--tone-ink-secondary`, circular ghost pagination nav); ban `appearance="solid"`, `underline`/`line`, `rounded="default"`, gray troughs, and black chips. Vertical sidebars/trees/TOCs use solely `.tone-nav-item-active` (`radius-md` + `--tone-bg-selected` + `font-medium`).
- **Cards (`16px`) vs. Overlays (`22px`) & Accordion**: Architectural cards (`.tone-card` + `data-slot="card"`) lock to `--tone-radius-lg` (`16px`) + `--tone-shadow-card` + Dark `--tone-specular-top`, allowing only `default | subtle` (ban `glass`/`outline`/`soft`/`elevated`); floating overlays/dialogs/drawers keep `--tone-radius-xl` (`22px`). Accordion keeps solely quiet hairline `flush` (ban `glass`/`cards`/`bordered`).
- **Iconic 1.5px Stroke Over Dots & Zero Pastel Slop (`TONE-021` / `TONE-024`)**: Semantic `ToneBadge` tones (`accent|info|success|warning|destructive|ai`) and iconic badges (`icon={...}`) render **chromeless inline** (`transparent`, zero border, zero dot) led by a `13px`/`14px` `1.5px` optical linear micro-icon (`TONE_STATUS_ICON_MAP` — monochrome by default, exception-only hue on `warning` icon & `destructive` icon+ink); bare `tone="neutral"` stays a quiet warm-sand monochrome metadata chip. KPI deltas use chromeless `1.5px` arrows (`ArrowUpRight`/`ArrowDownRight`) + `tone-tabular`. Block notices (`.tone-alert-surface`, `.tone-banner`) stay calm warm-sand neutral paper (`--tone-bg-subtle` + `1px --tone-border`, zero pastel washes, zero 2px/3px left stripes; `destructive` adds `--tone-danger-border`) with `15px` `1.5px` linear icons (`Cpu` for `ai`, never `Sparkles`/`Wand2`). Toasts, timelines, AI traces, and `@mention` kinds replace all solid/pulsing status dots with `1.5px` icons or `ToneSpinner`. Reserve `--tone-*-soft` strictly for code Diff `+`/`−` lines and prose `<mark>`. Empty/status views (`.tone-empty-well` / `.tone-empty-state`) use solely a borderless `--tone-bg-subtle` well (zero dashed borders).
- **Tables, AI, Overlays & Dogfood-Only (`TONE-022`)**: Data tables use minimalist horizontal hairlines inside `.tone-card` (no zebra striping, no vertical `border-r`, ordinary numbers in `font-sans tone-tabular`); AI composers & in-page workflow blocks stay opaque paper. Overlays default to `.tone-glass-floating` with solid fallback exclusively via `[data-tone-surface="solid"]`; reuse `ToneCheckbox`, `ToneSpinner`, and `ToneCollapse` (zero `height: auto`). Zero website/showcase exemption: ban `[&_[data-slot=...]]` skin hacks and hand-copied `.tone-glass-pill-active` buttons.

### 3. Copy Diet, Hard `12px` Floor, Weight Charter & Self-Hosted Fonts
- **Copy Diet (`TONE-009` / `TONE-013`)**: Zero ALL-CAPS tracked eyebrows, zero `01 ·` prefixes, zero `<p className="text-xs">`, zero filler subtitles; write concrete `<Verb> <Object>` labels and format figures via `formatToneNumber` (`−`, `—`).
- **Hard `12px` Floor & 3-Tier Weight Charter (`400 / 500 / 600` only; never `700–900` body bloat)**: `600` headings & hero KPIs; `500` form field labels (`--tone-ink-secondary`), buttons, active tabs, compound options with `description`; `400` body copy, single-line Switch/Checkbox/Radio options, lists, and table cells.
- **`font-mono` vs `tone-tabular`**: Reserve `--tone-font-mono` (`IBM Plex Mono`) strictly for code, CLI commands, paths, hex, versions, `<kbd>`, OTP, and logs; ordinary UI numbers **MUST** use `font-sans tone-tabular`. Use `--tone-tracking-display` / `--tone-tracking-heading` / `--tone-tracking-body` (auto `0em` on `:lang(zh)`).
- **Self-Hosted Fonts**: Bundle locally via `/r/tone/fonts.json` (`fonts-harmony.json`, `fonts-oppo.json`, `fonts-system.json`) or GitHub Releases `fonts-v1` offline tarballs — **never** hotlink `tonenote.chendahuang.com/fonts/*`, and never use serif/Songti UI or `Cal Sans`.

### 4. Motion, Spatial Navigation, Scrollbars & Accessibility
- **Motion**: UI transitions `<= 250ms`, asymmetric press (`90ms`/`200ms`), width-locked loading, zero `transition-all` (`TONE-001`), three-state motion (`normal` / `reduced` / `instant`), `ToneCollapse`, and scoped `layoutId`.
- **Spatial Page Transitions**: Anchor `.tone-vt-persist-header` / `.tone-vt-persist-sidebar` and transition only `.tone-vt-main` (`sibling`: `180ms`/`0px`; `forward`/`back`: `180ms`/`120ms`/`14px` `--tone-page-travel`; `none`: `0ms`).
- **Focus, IME, Touch & Scrollbars**: Double-ring `:focus-visible` (`.tone-focus` / `--tone-shadow-focus`), CJK IME `isComposing` guards, `16px` mobile input floor, `>= 44×44px` `.tone-touch-target`, `.tone-hover-reveal`, `.tone-no-scrollbar` on nav rails, `.tone-scrollbar` / `<ToneScrollArea>` on content wells, and full `prefers-reduced-motion` / `prefers-reduced-transparency` / `prefers-contrast: more` / `forced-colors` / `@media print` resilience.

### 5. Component Engineering Contract (`components.build` × Base UI)
- Compose compound sub-components (`Root / Header / Title / Action / Content / Footer`) with `data-slot`, `data-state`, `data-disabled`, `data-loading`, `data-invalid` (aligned with `Tone DOM Contract v1`; never `*ClassName` state-prop explosions).
- Standardize React polymorphism strictly on Base UI **`render`** (`render={<a href="..." />}`) — never Radix `asChild` or `@radix-ui/*`.
- Support both controlled and uncontrolled state, merge consumer `className` last via `toneCn(...)`, extend `React.ComponentProps<"...">`, forward `ref` & `...props`, and follow pattern escalation (local error -> `Callout`; global -> `Banner`; transient -> `Toast`; irreversible -> `ConfirmDialog` / `ToneSlideToConfirm`).
- **Source Repository**: `https://github.com/realchendahuang/tonenote` · **Audit Rule Catalog**: `https://tonenote.chendahuang.com/r/tone/audit-rules.json` · **Static Theme Presets**: `/r/tone/theme.json` & `/r/tone/themes/{obsidian,terracotta,cobalt,forest,indigo,crimson}.json`.
