# Tone UI (`tone`, v12.0)

**Framework-Agnostic AI-Native Brand House Design System**: a pure Web Core (`@tone-ui/tokens` + `@tone-ui/css` `@layer` recipes + zero-framework `@tone-ui/core` + unified `Tone DOM Contract v1`) paired with thin adapters for **React 19** (`@base-ui/react` + `motion/react`), **Vue 3 / Nuxt** (`reka-ui` / `shadcn-vue` + `motion-v`), **Svelte 5** (`bits-ui`), and **Vanilla HTML / JS** (zero-build progressive enhancement), plus native bridges for **iOS SwiftUI**, **Android Jetpack Compose**, and **WeChat Mini Program**.

Foundations: **Radix Colors `Sand`** warm-alabaster canvas (`#f7f7f5` Light lifting `#ffffff` cards with whisper-soft elevation / `#111110` Dark with `1px` specular rim) · **Pure Ink Monochrome** default accent (`#1a1a17` Light / `#eeeeec` Dark, AAA `>= 16:1`, plus 5 curated color presets & OKLCH derivation) · **WCAG + APCA 4-tier ink ladder** & **WCAG 1.4.11 ≥ 3:1 control borders** · **Curated Flagship Bilingual Typography** (`Instrument Sans` + `Inter v4.1 opsz` + **MiSans VF** default / switchable **HarmonyOS Sans**, **OPPO Sans 4.0**, **System Native** at `100%` scale + `IBM Plex Mono`) · **Sculptural desktop controls** (`40×22` Switch, `6px` Slider + `18px` orb, `16px` Checkbox) · **Apple G² continuous squircle** (`corner-shape: superellipse(1.75)`) · **Three-tier density** (`compact` / `default` / `spacious`) · **Pure CSS overlay-only glass**.

> **Charter**: **Simple, not simplistic; restrained, not loud** (简约不简单，克制不放肆) — Warm-alabaster canvas lifting pure white cards via subtle elevation; plain warm-neutral panels for layouts; pure CSS glass strictly for floating overlays; 90% warm-neutral ground, 9% monochrome ink hierarchy, default pure ink monochrome accent (or max 1% custom brand hue); **hard `12px` typography floor (`14px–15px` body), zero ALL-CAPS wide-tracked eyebrows, zero explanatory subtitles, zero half-migrated legacy colors**.

## Mandatory 4-Step Execution Protocol (Zero Half-Migrations · Zero AI-Slop Copy)

1. **Inventory First & Load Base Tokens**:
   - Before editing an existing project, **enumerate every UI/style file in scope** so you never stop halfway after restyling only 1–2 files.
   - Fetch `https://tonenote.chendahuang.com/packs/tone/tokens.css` (or full pure CSS bundle `https://tonenote.chendahuang.com/packs/tone/tone.css` with `@layer tone.tokens, tone.base, tone.components, tone.utilities`).
2. **Full Semantic & Component Migration (No Mixed Palettes)**:
   - **React 19**: Install standalone single-component items via `npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/<slug>.json` (`@base-ui/react` + `motion/react` + `lucide-react`; zero `@radix-ui/*`, zero `asChild`; non-overlay primitives use zero-dep `@/lib/tone-runtime`, and kit components extract single-component closures without full-slice bloat).
   - **Vue 3 / Nuxt**: Load `tone.css` + `tailwind-v4.css`, install Vue SFC adapters from `https://tonenote.chendahuang.com/r/tone-vue/<name>.json` (or `@tone-ui/vue`), and map complex primitives to `reka-ui` + `motion-v` + `lucide-vue-next` — **never copy `@base-ui/react` or JSX into `.vue` files**.
   - **Svelte 5 / Other Frameworks**: Load `tone.css` + `tokens.css`, follow `Tone DOM Contract v1` (`https://tonenote.chendahuang.com/r/tone/contracts.json`), and pair with `bits-ui` + `lucide-svelte`.
   - **Vanilla HTML / Astro / HTMX**: Load `https://tonenote.chendahuang.com/packs/tone/tone.css` and optional `https://tonenote.chendahuang.com/packs/tone/tone-vanilla.js` (or zero-build headless primitives + Agent/WebMCP runtime via `https://tonenote.chendahuang.com/packs/tone/tone-sdk.js`).
   - **Runtime SDK & Constrained Generative UI**: Install `@tone-ui/sdk` via `npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/sdk.json` (14 headless behaviors, composed primitives, React/Vanilla adapters, and Agent/WebMCP bridge) and `@tone-ui/json-render` via `npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/json-render.json` (declarative JSON Spec renderer + dual catalogs).
   - **Browse Index & Fetch Real Single-Component Docs (Never Guess Props or Token Names)**: Fetch `https://tonenote.chendahuang.com/r/tone/llms.txt` and `https://tonenote.chendahuang.com/r/tone/contracts.json`, then read `https://tonenote.chendahuang.com/r/tone/docs/<slug>.md` (React) or `https://tonenote.chendahuang.com/r/tone-vue/<name>.json` (Vue 3) for every component you use. Eliminate **every** leftover Tailwind default color (`bg-white`, `bg-gray-*`, `text-slate-*`, `border-zinc-*`, `text-blue-*`) and hardcoded `#hex`/`rgb()`.
3. **Dedicated Copy Diet Pass (Mandatory Subtraction Pass)**:
   - After wiring layout and components, run a **separate subtraction pass** across every edited file and delete all redundant subtitles, card descriptions, settings helper sentences, `01 ·` numbered eyebrows, ALL-CAPS wide-tracked micro-tags, `<p className="text-xs">`, and decorative badges unless removing the text makes an action ambiguous.
   - Check every section against the ❌ vs ✅ redline block below before saving.
4. **Hard Compliance Gate (`0 MUST` Before Reporting Done)**:
   - Run `node <skill-dir>/scripts/tone.mjs audit <target-dir>` (100% offline 17-rule audit; rule catalog at `https://tonenote.chendahuang.com/r/tone/audit-rules.json`) and fix **every** `MUST` violation (`TONE-001`–`TONE-017`) across **every** file in scope before reporting completion.
   - **Source Repository**: `https://github.com/realchendahuang/tonenote` (Web Core under `packages/{tokens,css,core,vanilla,vue}`, React reference under `registry/systems/brands/tone/modules/`).

## ❌ AI Slop vs ✅ Tone UI (Copy & Migration Redlines)

```tsx
// ❌ NEVER ship half-migrated colors, eyebrows, or explanatory filler subtitles
<section className="bg-white border border-gray-200 p-6">
  <span className="text-xs uppercase tracking-wider text-gray-400">01 · WORKSPACE</span>
  <h2 className="text-lg font-bold text-slate-900">Team Settings</h2>
  <p className="text-xs text-[var(--tone-ink-muted)] opacity-70">
    Manage your team preferences, roles, and notification settings here.
  </p>
</section>

// ✅ Tone UI: pure semantic tokens, 400/500/600 weights, zero filler microcopy
<section className="rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-shadow-card)]">
  <h2 className="text-[18px] font-semibold text-[var(--tone-ink)]">Team settings</h2>
  {/* Let the controls themselves speak — no decorative eyebrow or explanatory sentence */}
</section>
```

## Multi-Framework Adapter Matrix

| Capability | React 19 (Reference) | Vue 3 / Nuxt | Svelte 5 | Vanilla HTML |
| :--- | :--- | :--- | :--- | :--- |
| **Tokens & Recipes** | `tokens.css` + `tone.css` + `tailwind-v4.css` | Identical | Identical | `tone.css` |
| **Pure TS Core** | `@tone-ui/core` | Identical | Identical | `tone-vanilla.js` |
| **Headless Primitives** | `@base-ui/react` | `reka-ui` (`shadcn-vue`) | `bits-ui` | Native `<dialog>` / Popover + `tone-vanilla.js` |
| **Motion & Spring** | `motion/react` + `@starting-style` | `motion-v` + `<Transition>` | Svelte `transition:` | CSS `@starting-style` + WAAPI |
| **Icons (`1.5px`)** | `lucide-react` | `lucide-vue-next` | `lucide-svelte` | `lucide` SVG / Iconify |
| **Registry** | `/r/tone/<slug>.json` | `/r/tone-vue/<name>.json` | `/r/tone/contracts.json` | `/packs/tone/tone.css` |

## Context Files

- **Compact Index**: `https://tonenote.chendahuang.com/r/tone/llms.txt`
- **Unified DOM Contracts**: `https://tonenote.chendahuang.com/r/tone/contracts.json`
- **Single-Component Docs & Source**: `https://tonenote.chendahuang.com/r/tone/docs/<slug>.md`
- **Vue 3 Registry**: `https://tonenote.chendahuang.com/r/tone-vue/registry.json` & `/r/tone-vue/<name>.json`
- **Tokens & CSS Bundles**: `/packs/tone/tokens.css` · `/packs/tone/tone.css` · `/packs/tone/tone-vanilla.js` · `/packs/tone/tone-sdk.js`
- **Runtime SDK & Generative UI Registry**: `https://tonenote.chendahuang.com/r/tone/sdk.json` (`@tone-ui/sdk`) · `https://tonenote.chendahuang.com/r/tone/json-render.json` (`@tone-ui/json-render`)
- **Compiled Generative UI Catalogs**: `https://tonenote.chendahuang.com/r/tone/catalog.json` (Tone JSON Render Schema + constrained LLM prompt) · `https://tonenote.chendahuang.com/r/tone/a2ui-catalog.json` (Google A2UI 1.0 Draft 2020-12)
- **Self-Hosted Fonts (`@tone/fonts`)**: `https://tonenote.chendahuang.com/r/tone/fonts.json` (default `misans`) · `fonts-harmony.json` · `fonts-oppo.json` · `fonts-system.json` (via npm) · **Offline / Non-npm Archives**: `https://github.com/realchendahuang/tonenote/releases/tag/fonts-v1` (**never hotlink `tonenote.chendahuang.com/fonts/*`**)
- **Full Design Spec**: `https://tonenote.chendahuang.com/packs/tone/DESIGN.md`
- **Compliance Audit Rules (17 Rules)**: `https://tonenote.chendahuang.com/r/tone/audit-rules.json`
- **Static Theme Presets & Offline OKLCH Generator**: `https://tonenote.chendahuang.com/r/tone/theme.json` (`obsidian`) · `/r/tone/themes/{terracotta,cobalt,forest,indigo,crimson}.json` · arbitrary `#RRGGBB` / canvas via `node <skill-dir>/scripts/tone.mjs theme --accent "#d95d39" --canvas sand`

## Non-Negotiable Rules (RFC 2119 `MUST`)

### 1. Semantic Tokens, 4-Tier Ink & Control Borders (`TONE-006` / `TONE-011` / `TONE-012` / `TONE-015` / `TONE-016` / `TONE-017`)
- Consume `--tone-*` semantic tokens exclusively; never hardcode `#hex`/`rgb()`/`hsl()`, never leave Tailwind default color classes (`bg-white`, `bg-gray-*`, `text-slate-*`, `border-zinc-*`, `text-blue-*`), never use raw `--tone-neutral-*` steps, and never hallucinate undeclared token names (verify exact names in `tokens.css`).
- **4-Tier Ink Discipline (WCAG + APCA)**:
  - `--tone-ink`: headings, primary body copy, active states.
  - `--tone-ink-secondary`: default ink for **all legible interactive labels** (sidebar nav, header links, inactive tabs, filter pills, breadcrumbs, pagination, table headers, clear/load-more actions).
  - `--tone-ink-muted`: section group labels, counts, timestamps, card subtitles only.
  - `--tone-ink-faint`: input placeholders and quiet decorative icons only (never readable nav/prose).
- **Zero Double-Dimming (`MUST NOT`)**: Never stack `opacity-40..80` onto `--tone-ink-muted` or `--tone-ink-faint` (breaks WCAG AA). Use `--tone-ink-disabled` for disabled states.
- **WCAG 1.4.11 Control Borders & Tactile Hairlines (`MUST`)**: Keep `--tone-border-control` (`>= 3.0:1` on `bg`/`surface`/`input`) on bare indicators (`ToneCheckbox`, `ToneRadioGroup`) paired with `--tone-input-trough`; pair `--tone-border-control-soft` + `--tone-input-trough` on inputs/textareas (deepening to `--tone-border-control` on hover and `--tone-control-accent` on focus); use elevated `--tone-bg-surface` + `--tone-border-strong` + `--tone-shadow-xs` on standalone `outline` buttons; reserve `--tone-border` for quiet decorative dividers.
- **Polarity Safety (`TONE-016`)**: Never pair inverting `--tone-ink-on-primary` / `--tone-bevel-primary` with non-inverting colored surfaces (`--tone-accent*`, `--tone-danger*`, `--tone-success*`, `--tone-warning*`, `--tone-info*`, `--tone-ai*`); always use `--tone-ink-on-accent` / `--tone-bevel-solid`.

### 2. Density, Layering & Space Over Nested Borders
- Set at most one `[data-tone-density="compact"|"default"|"spacious"]` per view.
- Use `--tone-z-base..tooltip` (`0..80`); never arbitrary `z-[999]` / `z-[9999]`.
- Separate sections with whitespace, weight, and tonal fills (`--tone-bg-subtle` + `--tone-bg-surface`) — never nest bordered frames inside bordered frames.

### 3. Zero AI-Slop Eyebrows & Explanatory Subtitles (`MUST NOT`, `TONE-009` / `TONE-013`)
- Never stack ALL-CAPS wide-tracked eyebrows (`uppercase tracking-wider/widest`, decorative `01 · XXX` prefixes) above headings.
- Never use `text-xs` / `12px` on `<p>` paragraphs or pad faint explanatory subtitles / "show-and-tell" captions (*"Manage your settings here"*, *"在这里管理您的…"* , *"点击下方…"* ) under headings, cards, settings rows, or canvases.
- Write concrete `<Verb> <Object>` labels (`Save changes`, `Delete project`) and format figures via `formatToneNumber` (true minus `−`, `—` for missing values).

### 4. Typography Constitution, Weight Charter, Tracking & Built-in Cross-OS Fonts (`TONE-009` / `TONE-010`)
- **Hard `12px` Floor**: Never use `< 12px` text (`8px–11.5px` or deprecated `--tone-text-2xs`), and never combine `uppercase` + `tracking-*` on `12px` labels. Use `14px–15px` for primary copy, `13px–14px` for secondary metadata/forms/tables, and `12px` strictly for compact badges, `<kbd>`, and chart ticks.
- **3-Tier Weight Charter (`400 / 500 / 600` only; never `800–900`)**:
  - `600` (`font-semibold`): Strictly page/section/card headings and hero KPI figures.
  - `500` (`font-medium`): Form field labels (`ToneLabel` / `ToneFieldLabel` / `ToneSlider` unified on `--tone-ink-secondary`), buttons, active tabs, and compound option titles **only when a `description` subtitle is present**.
  - `400` (`font-normal`): All body copy, **single-line Switch / Checkbox / Radio options**, list rows, and table cells.
- **`font-mono` vs `tone-tabular` Boundary**: Reserve `--tone-font-mono` (`IBM Plex Mono`, `letter-spacing: 0`, `zero`/`ss03`) strictly for code, CLI commands, file paths, hex colors, version tags, `<kbd>`, OTP slots, and structured logs. All ordinary UI numbers (slider percentages, counters, sizes, metrics, progress) **MUST** use `font-sans tone-tabular` (`tabular-nums`) instead of `font-mono`. Reserve `--tone-font-display` (`Instrument Sans`) for `>= 24px` display headings and hero figures.
- **Language-Aware Tracking & Global Antialiasing**: Use `--tone-tracking-display` / `--tone-tracking-heading` / `--tone-tracking-body` (Latin tight optical tracking; `:lang(zh)` resets heading/body tracking to `0em` so square CJK glyphs never crowd and inline English tokens never stretch). Keep global `-webkit-font-smoothing: antialiased` / `-moz-osx-font-smoothing: grayscale` paired with solid 4-tier Ink and `100%` natural CJK scale so macOS CoreGraphics never bloats `500/600` CJK strokes.
- **Built-in Curated Cross-OS Fonts (Free Commercial Use — Dual Channel)**:
  - **Node / React / Vue / Next.js / Vite (npm)**: Run `shadcn add https://tonenote.chendahuang.com/r/tone/fonts.json` (default Xiaomi MiSans VF · or `fonts-harmony.json` Huawei HarmonyOS Sans · `fonts-oppo.json` OPPO Sans 4.0 · `fonts-system.json` OS Native) to bundle `@fontsource-variable/instrument-sans`, `inter-ui`, `@luzixu/mi-sans` / `@luzixu/harmonyos-sans` / `@luzixu/oppo-sans`, and `@ibm/plex-mono` directly into the host app.
  - **Static HTML / Non-npm / Offline Fallback (GitHub Releases `fonts-v1`)**: Extract self-contained archives (with relative CSS + official vendor `LICENSE` files) directly into `public/fonts/`: `curl -fsSL https://github.com/realchendahuang/tonenote/releases/download/fonts-v1/tone-fonts-latin-mono.tar.gz | tar -xz -C public/fonts` plus `tone-fonts-cjk-misans.tar.gz` (or `cjk-harmony` / `cjk-oppo`). **Never hotlink `tonenote.chendahuang.com/fonts/*`**, credit Xiaomi MiSans in product attribution, and never use serif/Songti UI or `Cal Sans`.

### 5. Interaction, Overlay Glass, Motion & Accessibility Craft
- Reserve `ToneGlass` strictly for floating overlays (never ordinary layout cards); keep button loading width-locked; avoid `transition-all`; guard CJK IME `isComposing`.
- Keep double-ring `:focus-visible` (`.tone-focus` + global zero-specificity `:where(...):focus-visible` fallback; never raw `outline-none` without visible focus recovery).
- **Three-State Motion (`useToneMotionMode` / `resolveToneTransition`)**: `"normal"` (`<= 250ms`, asymmetric press `90ms` in / `200ms` release), `"reduced"` (`prefers-reduced-motion: reduce` → calm `120ms` opacity-only), `"instant"` (`data-tone-motion="instant"` → true `0ms` everywhere). Use `ToneCollapse` for collapsible panels and obey the `layoutId` contract (scoped `<LayoutGroup>`, numeric inline `borderRadius`, `layout="position"` across font sizes, `AnimatePresence` around transient hover highlights).
- Honor `prefers-reduced-transparency`, `prefers-contrast: more`, `forced-colors`, and `@media print`.

### 6. Pattern Escalation & Scrollbar Discipline
- Local field error → `Inline Error` / `Callout`; global state → `Banner`; transient confirmation → `Toast` (never critical errors); irreversible action → `ConfirmDialog` / `ToneSlideToConfirm`.
- Never leave raw OS scrollbars or ad-hoc `[scrollbar-width:thin]`: use `.tone-no-scrollbar` on sidebars/tab rails, and `.tone-scrollbar` or `<ToneScrollArea>` on content wells, popovers, and code blocks.

### 7. Page & Route Transitions (Spatial Navigation)
- Anchor persistent chrome (`.tone-vt-persist-header`, `.tone-vt-persist-sidebar`) and transition only `.tone-vt-main` (`::view-transition-group(tone-main)` synced to `180ms`) via `TonePageTransition` / `useToneViewTransition` / `startToneViewTransition`.
- Peer/top-level routes (`/` ↔ `/system` ↔ `/components` ↔ `/ai`) → `sibling` (`180ms`/`0px`); hierarchical drill-in/back → `forward`/`back` (`180ms` enter / `120ms` exit, `14px` `--tone-page-travel`); filters/sorts/search → `none` (`0ms`). Never run 400ms+ 100vw full-page slides on desktop or fade persistent headers/sidebars.

### 8. Component Engineering Contract (`components.build` × Base UI)
- **Composition over Prop Soup (`MUST`)**: Compose compound sub-components (`Root / Header / Title / Action / Content / Footer`) instead of sprawling config-prop monoliths.
- **Data Attributes Contract (`MUST`)**: Identify semantic sub-parts with `data-slot` and drive states via `data-state`, `data-disabled`, `data-loading`, and `data-invalid` (aligned with `Tone DOM Contract v1`) — **never** invent `*ClassName` state-prop explosions (`openClassName`, `activeClassName`, `disabledIconClassName`).
- **Polymorphism — Base UI `render` Only (`MUST`)**: Tone UI uses `@base-ui/react` (zero Radix UI). Standardize on Base UI's **`render` prop** (`render={<a href="..." />}`) for polymorphic host swapping — **never** use Radix `asChild` or import `@radix-ui/*`.
- **Controllable State & Styling Precedence (`MUST`)**: Support both controlled (`value` + `onValueChange`, `open` + `onOpenChange`, `checked` + `onCheckedChange`) and uncontrolled (`defaultValue`, `defaultOpen`, `defaultChecked`) modes; expose a single consumer `className` merged **last** through `toneCn(base, variant, state, className)` using semantic `--tone-*` tokens only.
- **Types, A11y & Source Ownership (`MUST`)**: Extend `React.ComponentProps<"...">`, forward `...props` and `ref`, resolve native HTML attribute collisions (`Omit<..., "size" | "title">`), write concise JSDoc on public props for AST doc generation, enforce keyboard/ARIA parity + CJK IME `isComposing` + double-ring `:focus-visible`, and ship source-owned registry items with explicit `dependencies` / `registryDependencies` and 6-part docs (Preview, Install, Anatomy, Props, A11y, Do/Don't).
