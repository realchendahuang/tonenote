# DESIGN.md — Tone UI v1.3 Indexed L3 Design Constitution

> **Tone UI (`TN-BRAND-111`, v1.3)** is an MIT-licensed, **Framework-Agnostic Brand House Design System** built on a pure Web Core (`@tone-ui/tokens`, `@tone-ui/css` `@layer` recipes, `@tonenote/core`, `Tone DOM Contract v1`) with tiered adapters for **React 19** (`@base-ui/react` + `motion/react`), **Vue 3 / Nuxt**, **Vanilla HTML/JS**, **Svelte 5**, and 6 native token bridges (SwiftUI, Compose, Flutter, React Native, ArkUI, WeChat Mini Program).
>
> **RFC 2119**: `MUST` (CI & offline `tone.mjs audit` redline), `SHOULD` (strong default), `MAY` (optional).
> **Live Specs**: `https://tonenote.chendahuang.com/en/guidelines` ([中文](https://tonenote.chendahuang.com/zh/guidelines)) · **Components**: `https://tonenote.chendahuang.com/en/components` ([中文](https://tonenote.chendahuang.com/zh/components))

---

## 0. Indexed L0–L3 SSOT Retrieval Map (Progressive Disclosure)

This file is the **L3 Architectural Constitution** — invariants, math, and contracts only. Never dump raw `tokens.css` or `docs/<slug>.md` into context; load the narrowest L0–L2 SSOT card first:

| Level | Pure-Static Endpoints (`/r/tone/*`) | CLI (`tone.mjs`) | Scope |
| :--- | :--- | :--- | :--- |
| **L0** | `start.md` (`<= 2.5 KB`) · `lite.md` (`<= 4.5 KB`) · `principles.json` | `start` · `lite` · `principles` | 5 redlines, 5-path router, Golden-15 floor, 11 principles |
| **L1** | `tokens/{core,typography,elevation,motion}.md` · `rules/{color,typography,layout,copy,motion,a11y}.md` | `tokens <card>` · `rule <topic>` | Semantic tokens, scales, elevation, motion, split rule sheets |
| **L1** | `guides/{align,genui,review-dispatch,multi-agent,critic,ux-walkthrough,workdir}.md` · `stacks/*` · `index/*` | `guide <name>` · `stack` · `index` | Workflows, GenUI, blind review/UX isolation, stack & intent catalog |
| **L2** | `api/<slug>.md` · `recipes/{index,settings,dashboard,list-detail,auth,modal-form,landing}.md` · `contracts.json` | `api <slug...>` · `recipe [name]` | AST-verified Props, 1-line install, DOM Contract v1, `ToneNote` screens |
| **L3** | `/packs/tone/DESIGN.md` (this file) · `docs/<slug>.md` · `manifest.json` · `llms.txt` | `doc <slug> --internals` | Invariant constitution & full TSX source (Path E internals only) |

---

## 1. 11-Principle Constitution, Surface Boundary & UX Writing

### 1.1 The 11 Design Principles ("Simple, not simplistic; restrained, not loud" · 简约不简单，克制不放肆)

> **Conflict Precedence (`MUST`)**: The **7 P0 Supreme Axioms** (`P0-01`–`P0-07`) hold veto power over decoration, concept sprawl, filler copy, and redundant chrome — whenever any choice conflicts with P0, **P0 wins**. The **4 P1 Interaction & Inclusion Rules** (`P1-08`–`P1-11`) enforce conventions, calm motion, forgiving recovery, and accessibility across all **53 automated checks**.

- **`P0-01` · Occam's Razor (奥卡姆剃刀)** [`TONE-013`, `TONE-020`, `TONE-024`, `TONE-VIS-STATUS-SLOP`]: Every container, icon, badge, divider, subtitle, and concept `MUST` be irreplaceable; if removing it preserves comprehension and action, delete it.
- **`P0-02` · Separation of Concerns (关注点分离)** [`TONE-005`, `TONE-VIS-STUCK`]: One core concern per screen; never mix unrelated workflows or marketing banners into active work; separate showcase pages from daily workspaces.
- **`P0-03` · Essential First, Advanced on Demand (渐进披露)** [`TONE-VIS-STUCK`, `TONE-VIS-DIALOG-ACTIONS`]: Put real work and frequent controls above the fold (`1440×900`); keep auto-inferred defaults silent in Settings; reveal conditional/advanced options via `ToneCollapse` or `ToneSheet`.
- **`P0-04` · Space Over Chrome & Honest Surfaces (层次分明)** [`TONE-007`, `TONE-008`, `TONE-018`, `TONE-020`, `TONE-023`, `TONE-VIS-NESTED-CARD`, `TONE-VIS-DARK-ELEVATION`, `TONE-VIS-TRACK-PROPORTION`, `TONE-VIS-G2`]: Group with proximity, whitespace, shared rails, and concentric G² squircles; ban nested bordered cards; keep static layout surfaces (`.tone-card`, sidebars, forms, tables) opaque neutral paper and apply ONE unified Pure-CSS Liquid Glass engine strictly to overlays, chrome bars, and glass pills (`.tone-glass-bar`, `.tone-glass-floating`, `.tone-glass-pill-active`).
- **`P0-05` · Single Focus & 90/9/1 (单一焦点)** [`TONE-006`, `TONE-011`, `TONE-015`, `TONE-016`, `TONE-023`, `TONE-024`, `TONE-VIS-STATUS-SLOP`, `TONE-VIS-WEIGHT-BALANCE`]: One primary CTA per viewport; 90% pure neutral ground, 9% monochrome ink, `<= 1%` functional accent; color strictly for focus and real exceptions.
- **`P0-06` · Intuition First (直觉优先)** [`TONE-013`, `TONE-024`, `TONE-VIS-STATUS-SLOP`]: Let form, placement, and `1.5px` universal icons speak without helper prose; reserve text for ambiguity or irreversible risk (preserve `aria-label`).
- **`P0-07` · Recognition Over Recall & Clear Copy (清晰可辨)** [`TONE-009`, `TONE-013`, `TONE-VIS-BILINGUAL-LEAK`]: Clear affordances and visible choices; omit filler subtitles and ALL-CAPS eyebrows (`01 ·`); ban clichés (`Acme`/`Lorem ipsum`/`示例标题`); label actions `<Verb> <Object>`.
- **`P1-08` · Conventions & Consistency (习惯一致)** [`TONE-014`, `TONE-017`, `TONE-019`, `TONE-021`, `TONE-022`, `TONE-VIS-TOKENS`, `TONE-VIS-RAW-CONTROL`]: Honor external conventions (`⌘K`, `Esc`, logo home); enforce the 9 single-aesthetic charters and `Delete` (irreversible) vs `Remove` (unlink).
- **`P1-09` · Instant Feedback & Calm Motion (即时反馈)** [`TONE-001`, `TONE-020`, `TONE-MOT-001`–`003`, `TONE-MOT-005`–`009`, `TONE-MOT-011`–`012`]: Routine transitions `<= 250ms` with faster exits (`--tone-ease-exit`) and full interruptibility; `0ms` keyboard/filter switches; width-locked loading; top-anchor tabbed/collapsible containers (`<= 1px` trigger shift — never `my-auto`/`place-items-center`/`flex-col justify-center`); `font-sans tone-tabular` live metrics; full `reduced`/`instant` fidelity.
- **`P1-10` · Forgiveness & Safe Recovery (容错可逆)** [`TONE-013`, `TONE-019`, `TONE-VIS-DIALOG-ACTIONS`, `TONE-MOT-006`]: Ban native `alert`/`confirm`/`prompt`; execute reversible actions immediately with Undo `ToneToaster`/`ToneToast`; guard irreversible changes with `ToneConfirmDialog` / `ToneAlertDialog` or `ToneApprovalCard`; pair empty/error states with recovery actions.
- **`P1-11` · Accessible by Default (人人可用)** [`TONE-002`–`004`, `TONE-009`, `TONE-010`, `TONE-012`, `TONE-VIS-FONT`, `TONE-VIS-CONTRAST`, `TONE-VIS-TYPOGRAPHY`, `TONE-VIS-OVERFLOW`, `TONE-VIS-MOBILE-ERGONOMICS`, `TONE-VIS-TIGHT-LEADING`, `TONE-MOT-004`, `TONE-MOT-010`]: WCAG AA in Light & Dark, `>= 12px` floor, `400/500/600` weights, unclipped double-ring `.tone-focus`/`.tone-focus-inset`, `>= 44px` touch targets, `@media (hover: hover)` sticky-hover guards, `16px` mobile inputs, nested overlay `Esc` isolation, logical RTL properties (`ms-`/`me-`/`ps-`/`pe-`/`border-s`/`rounded-s`), and CJK IME `isComposing || keyCode === 229` guards.

### 1.2 Surface Boundary, Emblem & UX Writing
- **Brand vs. Product (Dogfood-Only)**: Marketing/docs `MAY` use `--tone-text-display-*` and `.tone-optical-grid`/`.tone-precision-grid`, yet `MUST` obey identical glass and component charters. Workspaces stay 90% opaque neutral, headings `<= --tone-text-2xl`, live work above the fold, details in `ToneSheet`.
- **Emblem (`ToneMark`)**: Swiss `T` in `32×32` viewBox (`24×20` centered, detached right cap `x=21.5..28`, `2.5px` gap), nested `0.76×` in Apple G² squircle (`r=7.2` on `30×30`). Min clearspace `>= 0.25×`, min digital `16px` (`24–28px` navbar). Never stretch, rotate, or glow.
- **Voice & Formatting (`/r/tone/rules/copy.md`)**: Direct, precise, calm. Errors state **what + why + fix**; use `formatToneNumber` (`−` minus, `—` missing, `万/亿/万亿` vs `K/M/B/T`); use realistic non-round data (`1,482`, `+1.83%`, `37 ms`) in one coherent domain (official reference universe: `ToneNote`, `tonenote.app`). Never justify UI with vague adjectives — map directly to tokens, density, rails, 90/9/1, or explicit motion contracts.

---

## 2. Color System, Polarity Rules & Token Architecture

Tokens compile from `packages/tokens/src/schema/` (`palettes.ts`, `elevation.ts`, `glass.ts`, `geometry.ts`, `motion.ts`) in W3C DTCG 2025.10 tiers (full ladders: `/r/tone/tokens/core.md`, `/r/tone/tokens/elevation.md`):
- **Tier 1 Primitive** (`--tone-neutral-0..950`, `--tone-space-*`, `--tone-dur-*`): Never consume `--tone-neutral-*` directly in product UI (`TONE-006`).
- **Tier 2 Semantic** (`--tone-bg-*`, `--tone-ink-*`, `--tone-accent-*`, `--tone-border-*`, `--tone-shadow-*`, `--tone-z-*`): Default layer across Light (`:root`) and Dark (`.dark`, `[data-theme="dark"]`, `[data-tn-mode="dark"]`, `[data-tone-mode="dark"]`).
- **Tier 3 Component** (`--tone-switch-track`, `--tone-glass-floating-*`, `--tone-input-trough`): Scoped physical exceptions only.

**90/9/1 & Polarity Isolation (`TONE-016` `MUST`)**:
- Default canvas is **Pure Architectural Neutral** (`#ffffff` Light / `#0a0a0b` Dark; optional `sand`/`slate`/`paper` via `deriveToneOklchTheme()`). Default accent is **Pure Ink Monochrome (`obsidian`)**; 5 curated Radix presets (`terracotta`, `cobalt`, `forest`, `indigo`, `crimson`) and custom OKLCH `#RRGGBB` guarantee **WCAG 2.1 AA `>= 4.5:1`** on solid fills and accent ink.
- **Strict Polarity Rule**: `MUST NOT` pair inverting `--tone-ink-on-primary` or `--tone-bevel-primary` with non-inverting colored surfaces (`--tone-accent*`, `--tone-danger*`, `--tone-success*`, `--tone-warning*`, `--tone-info*`, `--tone-ai*`). Always use `--tone-ink-on-accent` (or `--tone-ink-on-danger`) + `--tone-bevel-solid` on colored fills.

| Role | Semantic Tokens (`tokens.css`) | Light (`:root`) | Dark (`.dark`) | Contract & Contrast |
| :--- | :--- | :--- | :--- | :--- |
| **Ground & Surfaces** | `--tone-bg` / `--tone-bg-subtle` / `--tone-bg-stage` / `--tone-bg-card` | `#ffffff` / `#fafafa` / `#f4f4f5` / `#ffffff` | `#0a0a0b` / `#121213` / `#222225` / `#171719` | Monotonic dark ladder (`bg < recessed <= subtle < surface < popover <= elevated`) |
| **4-Tier Ink** | `--tone-ink` / `--tone-ink-secondary` / `--tone-ink-muted` / `--tone-ink-faint` | `#09090b` / `#323236` / `#505056` / `#64646b` | `#fafafa` / `#d4d4d8` / `#b4b4ba` / `#94949b` | WCAG 2.1 AA + APCA-W3 (`>= 18:1` primary; `--tone-ink-secondary` for all nav/labels; zero `opacity-*` haze) |
| **Primary / Accent** | `--tone-primary` / `--tone-ink-on-primary` · `--tone-accent-solid` / `--tone-ink-on-accent` | `#09090b` / `#ffffff` · `#09090b` / `#ffffff` | `#fafafa` / `#0a0a0b` · `#fafafa` / `#0a0a0b` | Inverting monochrome primary vs non-inverting colored accent (`>= 4.5:1` AA) |
| **Borders & Focus** | `--tone-border` / `--tone-border-strong` / `--tone-border-control` / `--tone-shadow-focus` | `#e8e8eb` / `#d4d4d8` / `#8c8c91` / double-ring | `#262629` / `#3f3f44` / `#6d6d73` / double-ring | Control borders meet WCAG 1.4.11 `>= 3.0:1` across 4 canvases × 6 grounds |
| **Archival Status** | `--tone-success` / `--tone-warning` / `--tone-danger` / `--tone-info` / `--tone-ai` | `#1a7e64` / `#b87700` / `#ce2d32` / `#2563a8` / `#5b5bd6` | `#237f66` / `#ffc53d` / `#cb3c41` / `#1273c4` / `#6262d5` | AA-calibrated archival hues (zero neon; solid fills hold `>= 4.5:1`) |
| **Geometry & Glass** | `--tone-radius-sm..xl` / `--tone-g2-scale` / `--tone-radius-pill` / `--tone-corner-shape` / `--tone-specular-top` | `6/10/16/22px` nominal (`×1.55` G² = `9.3/15.5/24.8/34.1px`) / `9999px` / `superellipse(1.75)` | Same + `inset 0 1px 0 rgba(255,255,255,.06)` | G² rects (`superellipse(1.75)`), capsules (`superellipse(1.06)`), 1:1 circles (`round`), `rounded-[inherit]` (`corner-shape: inherit`) |
| **Z-Index Ladder** | `--tone-z-base` .. `--tone-z-tooltip` | `0 < 20 < 30 < 40 < 50 < 60 < 70 < 80` | Same | `base < sticky < header < dock < modal < popover < toast < tooltip` (zero `z-[999]`) |

**Multi-Axis Physics, Icons & Charts**:
- `[data-tone-density]` (`compact` 30px / `default` 36px / `spacious` 44px), `[data-tone-font-size="12".."20"]` (`--tone-font-scale` `0.8–1.3333×`, compensating `--tone-leading-body` & control min-height without mutating `html { font-size }`), `[data-tone-font-weight="light"|"normal"|"bold"]`, `[data-tone-radius="none"|"sm"|"md"|"lg"|"full"]`, and `[data-tone-studio-isolated="true"]`. Archetypes: `tone`, `swiss`, `editorial`, `crisp`.
- **Icons (`ToneIcon`)**: `lucide-react` optical `1.5px` (`absoluteStrokeWidth`), sizes `12/14/16/20/24px`, 42 Lucide ↔ SF/Material mappings; custom SVGs on `24×24` grid (`2px` inset, `1.5px` stroke).
- **Charts**: `--tone-chart-1..8`, `--tone-chart-seq-1..5`, `--tone-chart-div-neg/mid/pos`; dual-encode with dash/marker/sign/label; faint `--tone-border-subtle` grid; `tabular-nums`; break on missing data.

---

## 3. G² Continuous Corners, Elevation & 3-Primitive Glass Law

### 3.1 Apple G² Continuous Squircle Math (`MUST`)
- **Default Continuous Rects & Optical Compensation (`--tone-g2-scale`)**: `@layer tone.base` sets `--tone-corner-shape: superellipse(1.75)` (`--tone-corner-smoothing: 0.65`, `::before`/`::after { corner-shape: inherit }`, and `[class*="rounded-[inherit]"] { corner-shape: inherit }`), matching Apple `CALayerCornerCurve.continuous` / Figma 60% in Chromium 139+ with SVG Bézier parity (`getAppleSquirclePath`). Because `superellipse(1.75)` packs inside the uncompensated border-radius box (shrinking 45° softness by 36.4%), `@supports (corner-shape: squircle)` applies **`--tone-g2-scale`** optical compensation (`--tone-radius-{sm,md,lg,xl}: calc(Npx * var(--tone-g2-scale))`) while preserving exact nominal `6/10/16/22px` (`--tone-g2-scale: 1`) on non-`corner-shape` browsers (Safari/Firefox) and `[data-tone-corner-mode="round"]`.
- **5-Tier Parametric Radii**: `none` (`0px` / `round`, `--tone-g2-scale: 1`, `--tone-radius-concentric: 0px`), `sm` (`3/5/8/12px` × `1.35` / `superellipse(1.5)`), `md` (`6/10/16/22px` × `1.55` = `9.3/15.5/24.8/34.1px` / `superellipse(1.75)`), `lg` (`8/14/20/28px` × `1.65` / `superellipse(1.9)`), `full` (`12/18/26/34px` × `1.75` / `superellipse(2)`).
- **Control Size-to-Radius Ladder**: Scale interactive control radii monotonically with control height using pure `--tone-radius-*` tokens — `xs` (`28px`) → `--tone-radius-sm`, `sm` (`32px`) → `calc(var(--tone-radius-md) * 0.8)`, `md` (`36px`) → `--tone-radius-md`, `lg`/`icon-lg` (`42–44px`) → `calc(var(--tone-radius-md) * 1.2)`.
- **Capsules vs. True Circles (`TONE-018` `MUST` / `TONE-VIS-G2`)**: Horizontal pills/capsules/tracks `MUST` use `rounded-[var(--tone-radius-pill)]` (`.tone-corner-capsule` -> `corner-shape: superellipse(1.06)`). Reserve `rounded-full` (`.tone-corner-round` -> `corner-shape: round`) strictly for 1:1 circles (avatars, radio dots, switch/slider thumbs, circular spinners, square circular icon buttons). Never use raw Tailwind `rounded-{xs..4xl}`, `rounded-[Npx]`, or inline `borderRadius` pixel literals.
- **G²-Scaled Concentric Nesting**: Nested surfaces `MUST` obey `R_inner = max(2px, R_outer - pad * var(--tone-g2-scale, 1))` via `--tone-radius-concentric` so inner and outer arcs stay mathematically parallel in both `corner-shape` and `round` browsers.

### 3.2 Elevation, Opaque Layout Paper & Unified Pure-CSS Liquid Glass (`TONE-007` `MUST`)
- **Opaque Layout Paper (`0px` Blur)**: Static content surfaces — cards (`.tone-card`), sidebars, tables, forms, code blocks, and AI canvases — stay crisp opaque neutral (`--tone-bg` / `--tone-bg-card` / `--tone-bg-surface` + `1px` hairline + neutral shadows; Dark adds monotonic luminance + `--tone-specular-top`, zero `backdrop-filter`).
- **Unified 3-Role Pure-CSS Overlay Liquid Glass**: Overlays, chrome bars, and glass controls share ONE refined Pure-CSS Liquid Glass engine — `.tone-glass-bar` (sticky headers/bars, `background-image: none` zero glare), `.tone-glass-floating` (`<ToneGlass>`, `<ToneGlassPill>`, dialogs, popovers, menus, sheets, toasts, drawers, with 135° pure achromatic Fresnel rim using `corner-shape: inherit`), and `.tone-glass-pill-active` (liquid droplet active switcher capsule with `superellipse(1.06)` + gliding magnification). Four calibrated monotonic `clarity` stops (`clear | regular | frosted | tinted` — `10px / 20px / 26px / 32px` floating blur) maintain AA ink contrast across Light and Dark, locking dark `brightness: 1`, top-gradient alpha `<= 0.06`, and dark saturate `<= 150%`. `.tone-edge-blur-*` remains an opt-in scroll-edge feathering helper.
- **Automatic Solid Degradation**: Cleanly degrades to opaque neutral surfaces (`backdrop-filter: none`, Fresnel rims hidden) under `data-tone-surface="solid"`, `prefers-reduced-transparency`, `prefers-contrast: more`, `forced-colors`, `@media print`, and nested-glass deduplication.
- **Permanently Retired**: Tier 2 `Vessel` / layout-card glass (`.tone-glass-vessel`, `tier="vessel"`, `preset="card"`), WebGL2 liquid-glass APIs (`TONE-008`), prismatic pill sheen, and split "media-only frost" bifurcation.

---

## 4. Bilingual Typography Stack & Accessibility Floor

Full rules: `/r/tone/tokens/typography.md`, `/r/tone/rules/typography.md`, `/r/tone/rules/a11y.md`.
- **Self-Hosted 4-Role Stack (`TONE-002` / `TONE-010`)**: Bundle via `/r/tone/fonts.json` (`fonts-{harmony,oppo,system}.json`); `MUST NOT` hotlink `tonenote.chendahuang.com/fonts/*` or use serif/Songti/`Cal Sans`:
  - `--tone-font-display`: `Instrument Sans Variable` (`>= 24px`) + active CJK preset.
  - `--tone-font-sans`: `Inter Variable v4.1` (`opsz 14–32`, `"cv02" 1, "cv03" 1, "cv04" 1`) + host-bundled **MiSans VF** default (or **HarmonyOS Sans** / **OPPO Sans 4.0** / **System Native**, strict CJK `unicode-range`, `ascent-override: 97%`, `descent-override: 24%`, `:lang(zh)` punctuation routing).
  - `--tone-font-mono`: `IBM Plex Mono` (`"zero" 1, "ss03" 1`) strictly for code, CLI, paths, hex, `<kbd>`, OTP, logs. UI numbers use `font-sans tone-tabular`.
- **3-Tier Weights & Antialiasing (`TONE-003`)**: Global `-webkit-font-smoothing: antialiased; font-synthesis-weight: none;`. Default UI (`[data-tone-font-weight="normal"]`) enforces `400 / 500 / 600` (`600` headings/KPIs, `500` form labels on `--tone-ink-secondary`/buttons/active tabs, `400` body & single-line Switch/Checkbox/Radio); explicit user-toggled `light` / `bold` weight-axis presets remap the scale optically. Use `--tone-tracking-display`/`--tone-tracking-heading`/`--tone-tracking-body` (`-0.024em` EN / `-0.004em` ZH).
- **`>= 12px` Floor & Mobile/IME/RTL Safety (`TONE-009` / `P1-11`)**: Hard `12px` minimum (deprecated `--tone-text-2xs` locked to `12px`; body `14–15px`; secondary `13–14px`; `12px` strictly badges/`<kbd>`/chart ticks — never `<p>` or `uppercase tracking-*` eyebrows). Keep `16px` mobile inputs (`text-[16px] sm:...`, incl. `ToneOtpInput`/`ToneNumberField` proxy inputs), `>= 44×44px` `.tone-touch-target`, `@media (hover: hover)` sticky-hover guards, `.tone-hover-reveal`, `.tone-focus-inset`/`focus-visible:z-10` inside `overflow-hidden`, nested overlay `Esc` isolation, logical RTL classes (`ms-`/`me-`/`ps-`/`pe-`/`border-s`/`rounded-s`/`text-start`), CJK `whitespace-nowrap` widow prevention, and `isComposing || keyCode === 229` IME guards (`TONE-019`).

---

## 5. 9 Single-Aesthetic Component Family Locks (`MUST`)

Enforced across React, `@tone-ui/css`, `@tone-ui/vue`, and all product/doc screens (`TONE-007`, `TONE-021`–`TONE-024`):
1. **Surface & Glass (`TONE-007`)**: Static layout cards, sidebars, forms, and tables stay crisp opaque paper (`0px` blur); overlays, bars, and glass controls share ONE unified Pure-CSS Liquid Glass engine (`.tone-glass-bar`, `.tone-glass-floating`, `.tone-glass-pill-active` with 4-stop `clarity` and automatic solid fallback — zero layout-card glass).
2. **Buttons (`TONE-021`)**: 6-variant ceiling: `primary | secondary | ghost | destructive | link | accent`. `secondary` is elevated paper (demoting inside overlays). Retired: `outline`, `soft*`, `glass`, `seal`, `danger`, `ToneDialogAction`, `ToneActionButton`.
3. **Form & Picker Triggers (`TONE-021`)**: All 15 inputs/pickers share opaque `.tone-field-surface` (`--tone-radius-md`, `--tone-border-control-soft`, `--tone-bg-input`, `--tone-input-trough`). Retired: `surface="glass"|"subtle"`.
4. **Horizontal Switchers vs. Vertical Nav (`TONE-021` / `022`)**: Horizontal switchers (`Tabs`, `SegmentedControl`, `ToggleGroup`, `Toolbar`, `Pagination`) use Zero-Track Airy Liquid Droplet Glass (`.tone-glass-pill-active` + `--tone-radius-pill`; retired: `solid`, `underline`/`line`, `rounded="default"`, gray troughs `--tone-control-track`). Vertical nav uses `.tone-nav-item-active` (`--tone-radius-md` + `--tone-bg-selected`); command items use `0ms` `--tone-bg-hover`.
5. **Cards & Accordion (`TONE-021`)**: Cards standardize on `--tone-radius-lg` (`16px`) vs overlays (`--tone-radius-xl` `22px`). `ToneCard` allows `default | subtle` only (retired: `glass`, `outline`, `soft`, `elevated`, `xl`/`2xl`/`3xl` card radii). `Accordion` is Quiet Hairline Flush only (retired: `glass`, `cards`, `bordered`).
6. **Iconic `1.5px` Stroke Over Dots (`TONE-021` / `024`)**: Semantic `ToneBadge` and iconic neutral badges render chromeless inline + `1.5px` icon; bare `neutral` stays monochrome chip. KPI deltas use chromeless `1.5px` arrows. Block notices (`.tone-alert-surface`, `.tone-banner`), toasts, timelines, and `@mention` use calm neutral paper (`destructive` adds `--tone-danger-border`, zero left stripes) + `1.5px` icons (`Cpu` for `ai`). Empty views use borderless `.tone-empty-well` / `.tone-empty-state`. Retired: `dot`/`.tone-badge-dot`, pastel inline boxes, `Badge variant=*`, pulsing dots, `Sparkles`/`Wand2`. `--tone-*-soft` highlights belong strictly to code Diff lines and `<mark>`.
7. **Tables & AI Primitives**: Hairline tables inside `.tone-card` (zero zebra/vertical rules, `font-sans tone-tabular`). Opaque de-purpled AI surfaces (`PromptComposer`, `ArtifactCanvas`, `ToneApprovalCard`), pause auto-scroll on user scroll-up, require approval before destructive writes.
8. **Overlays, Checkboxes, Spinners & Collapse (`TONE-021` / `023`)**: Overlays default to `.tone-glass-floating` (solid fallback solely via `[data-tone-surface="solid"]`, zero local `surface="solid"` forks); unblurred `.tone-modal-scrim`; `.tone-overlay-close` dismiss; reuse `ToneCheckbox`, `ToneSpinner`, and `ToneCollapse`.
9. **Dogfood-Only (`TONE-022`)**: Zero website exemption; ban deep `[&_[data-slot=...]]` skin hacks, consumer hand-rolled `.tone-glass-pill-active` buttons, raw native controls, and pastel `blur-3xl` glow orbs.

---

## 6. Motion Physics, Spatial Navigation & Pattern Trees

Full motion spec: `/r/tone/tokens/motion.md`, `/r/tone/rules/motion.md`. All CSS `linear()`, React, Vanilla, SwiftUI, and Compose presets compile from `packages/tokens/src/schema/motion.ts` (**never** use `visualDuration` in `motion/react` — 20% cross-platform speed drift).

| Preset | Analytical Parameters (`response` / `ζ` / `settle`) | Frame 1 (`16ms`) | Frame 2 (`33ms`) | Frame 3 (`50ms`) | Overshoot | Selection Rule |
| :--- | :--- | ---: | ---: | ---: | ---: | :--- |
| `TONE_EASE_OUT` @ `160ms` | `cubic-bezier(0.23, 1, 0.32, 1)` | **39.8%** | **69.5%** | **85.7%** | `0.00%` | **Default** clicks, switches, tabs, collapses |
| `TONE_EASE_OUT` @ `220ms` | `cubic-bezier(0.23, 1, 0.32, 1)` | **29.9%** | **55.7%** | **73.6%** | `0.00%` | **Default** popovers, menus, medium overlays |
| `TONE_EASE_DIALOG` @ `230ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | **37.3%** | **63.0%** | **78.1%** | `0.00%` | **Default** dialog entrances (`--tone-dur-press-out`) |
| `TONE_SPRING_SNAPPY` | `k=520, c=38, m=0.9` · `0.261s, ζ=0.878, 240ms` | **5.9%** | **19.8%** | **36.0%** | `0.31%` | Shared-element & interruptible state handoffs |
| `TONE_SPRING_TACTILE` | `k=500, c=30, m=0.8` · `0.251s, ζ=0.750, 290ms` | **6.5%** | **22.3%** | **40.8%** | `2.84%` | Velocity-carrying releases (switch, drag, press) |
| `TONE_SPRING_FLUID` | `k=420, c=34, m=0.85` · `0.283s, ζ=0.900, 260ms` | **5.1%** | **17.4%** | **32.1%** | `0.15%` | Drawer gesture releases & continuous relays |
| `TONE_SPRING_GENTLE` | `k=320, c=34, m=1.0` · `0.351s, ζ=0.950, 370ms` | **3.4%** | **12.1%** | **23.0%** | `0.01%` | Calm large-stage settles only |

- **Pace, Press & 3-State Degradation**: Routine UI `<= 250ms` (`75/110/160/220/300/440ms`); exits 30–40% faster (`--tone-ease-exit`); stagger `<= 160ms`; asymmetric press `90ms` down / `230ms` release (`--tone-dur-press-in`/`--tone-dur-press-out`, scales `0.98`/`0.95`/`0.99`). Three states (`useToneMotionMode`): `"normal"`, `"reduced"` (`0ms` transform/scale + `scale: none` + `120ms` opacity — zero `1ms` hacks), `"instant"` (`data-tone-motion="instant"`: true `0ms`).
- **6 Anti-Accident Redlines (`TONE-MOT-001`–`012`)**: (1) Zero scale-from-zero (`>= 0.95`) & `> 25%` aspect morph guard (`toneMorphClip`, `<LayoutGroup>`, numeric `borderRadius`); (2) Pre-hidden scroll reveals & seamless `-50%` marquee; (3) Zero spatial/timed leaks in `reduced`/`instant`; (4) Interruptible `transitionend`/WAAPI exits (zero bare `setTimeout` unmount); (5) Zero layout-prop reflow (`ToneCollapse` `0fr -> 1fr`) & `<= 1px` trigger vertical anchor stability; (6) Modal `aria-modal`/`Esc`/focus-return/scroll-lock & `<= 100ms` LoAF.
- **Spatial Page Transitions (`page-transition.tsx`)**: Anchor `.tone-vt-persist-header` / `.tone-vt-persist-sidebar`; transition `.tone-vt-main` only under `:root[data-tone-nav-dir]`: `sibling` `180ms/120ms, 0px`; `forward`/`back` `180ms/120ms, 14px` (`--tone-page-travel`); `none` `0ms`. Never run 400ms+ 100vw page slides or fade persistent chrome.
- **States, Acoustics, Resilience & Scrollbars**: Priority `disabled > loading > error > active > focus-visible > selected > hover > rest`. 6 opt-in Web Audio cues (`silent` by default, 25ms throttle, muted in reduced/instant). Native CSS resilience (`reduced-motion`, `reduced-transparency`, `contrast: more`, `forced-colors`, `print`, RTL `ps-/pe-`/`.tone-rtl-flip`). Scrollbars: `.tone-no-scrollbar` (rails/tabs) or `.tone-scrollbar` / `<ToneScrollArea>` (panels).
- **Pattern Decision Trees**: *Feedback* (field -> Inline/`Alert`; global -> `Banner`; transient -> `Toast` + Undo; blocking -> `ConfirmDialog`) · *Loading* (`<150ms` optimistic; `150ms–3s` width-locked button; fetch (>200ms) -> `Skeleton` (min 300ms, `ToneSkeletonRegion`); determinate -> `Progress`) · *Validation* (`onBlur`/`onSubmit` first, live `onChange` once invalid) · *Destructive* (reversible -> Undo `Toast`; single irreversible -> `ConfirmDialog`; workspace -> name confirm / `ToneSlideToConfirm`).

---

## 7. Anti-Slop Redlines (`TONE-001`–`TONE-024`)

| Rule | Level | Mandatory Invariant |
| :--- | :--- | :--- |
| `TONE-001` | `MUST` | Ban `transition-all` / `transition: all` |
| `TONE-002` / `010` | `MUST` | Ban serif/Songti/`Cal Sans` UI fonts and hotlinking `tonenote.chendahuang.com/fonts/*` |
| `TONE-003` / `009` / `012` | `MUST` | Enforce `400/500/600` weights, `>= 12px` floor (zero `--tone-text-2xs` / micro uppercase eyebrows), zero `opacity-*` haze on muted/faint ink |
| `TONE-004` / `005` | `MUST` | Require `:focus-visible` recovery with `outline-none`; consume `--tone-z-*` only |
| `TONE-006` / `011` / `015` / `016` / `017` | `MUST` | Semantic `--tone-*` only: ban raw `--tone-neutral-*`, Tailwind default palettes, hardcoded colors, polarity mismatches, undefined `var(--tone-*)` |
| `TONE-007` / `008` / `023` | `MUST` | Opaque layout paper (`.tone-card`/forms/tables); unified Pure-CSS Liquid Glass strictly on overlays/bars/pills (`.tone-glass-bar`/`.tone-glass-floating`/`.tone-glass-pill-active`); ban `Vessel`/card glass, WebGL2 glass APIs, neon `drop-shadow(0 0 ...)`, inline `backdropFilter` |
| `TONE-013` | `MUST` | Ban `12px` `<p>` captions, `01 ·` eyebrows, ALL-CAPS wide tracking, filler subtitles, and dummy clichés (`Acme`/`Lorem ipsum`/`示例标题`) |
| `TONE-014` | `MUST` | Ban `@radix-ui/*` and `asChild` — use `@base-ui/react` explicit `render` prop |
| `TONE-018` | `MUST` (G²) / `SHOULD` (shadows, `MUST` `--align`) | Enforce Apple G² continuous geometry in all modes: ban raw Tailwind radii (`rounded-xs..4xl`, `rounded-[Npx]`), inline/CSS `borderRadius` pixel literals, stale `superellipse(1.35)`, and non-circular `rounded-full` capsules; replace default Tailwind shadows (`shadow-xs..2xl`) with `--tone-shadow-*` tokens |
| `TONE-019` | `SHOULD` (`MUST` `--align`) | Adopt `Tone*` primitives; ban native `window.alert/confirm/prompt` & bare `alert/confirm/prompt` (use `ToneToaster` + Undo / `ToneConfirmDialog`); require CJK IME `isComposing` Enter guards |
| `TONE-020` | `SHOULD` (`MUST` `--align`) | Ban nested border-in-border cards AND vertical-centering jump hazards (`my-auto`/`place-items-center`/`items-center`/`flex-col justify-center`) wrapping `ToneTabs`, `ToneCollapsible`, `ToneAccordion`, `ToneCollapse`, or `role="tablist"` |
| `TONE-021` / `022` / `024` | `MUST` | Enforce 9 component charters; ban deep `[&_[data-slot=...]]` skin hacks, hand-rolled tablist/pill switchers, pastel inline boxes, `.tone-badge-dot`, pulsing dots, `Sparkles`/`Wand2` |

---

## 8. Component Engineering, Cross-Framework Core, SDK & GenUI

- **Base UI & `components.build` Contract (`MUST`)**: 4-layer taxonomy (`Primitive -> Component -> Block -> Template`) with composable compound parts; semantic `data-slot` + `data-state`/`data-disabled`/`data-loading`/`data-invalid` (zero `*ClassName` explosions); Base UI `render` prop polymorphism (zero `@radix-ui/*` / `asChild`); dual-mode controlled + uncontrolled state; `toneCn(..., className)` merged last atop `@layer tone.tokens, tone.base, tone.components, tone.utilities`; full `React.ComponentProps` + `ref` forwarding + JSDoc AST metadata.
- **Cross-Framework Web Core & `Tone DOM Contract v1` (`/r/tone/contracts.json`)**:
  - `@tone-ui/tokens` (CSS, Tailwind v4, shadcn, DTCG, Figma, 6 native bridges) + `@tone-ui/css` (`/packs/tone/tone.css` + VitePress/Starlight/Fumadocs bridges; in Tailwind v4 import `@import "./styles/tone.css" layer(components);`) + zero-framework `@tonenote/core`.
  - Tiered adapters: **React 19** (`/r/tone/*.json`), **Vue 3 / Nuxt** (`/r/tone-vue/*.json`), **Vanilla HTML/HTMX/Solid** (`tone.css` + `tone-vanilla.js` + `tone-sdk.js`), **Svelte 5** (CSS & Contract Blueprint), **Desktop/CSP** (`/r/tone/stacks/desktop.md`).
  - Shared contract: `.tone-<component>` / `.tone-<component>-<part>`, `data-variant`/`data-size`/`data-radius`/`data-tone-*`, `data-state`/`data-disabled`/`data-loading`/`data-invalid`/`data-side`/`data-orientation`.
- **`@tone-ui/sdk` & `@tone-ui/json-render` (`/r/tone/guides/genui.md`)**:
  - `@tone-ui/sdk` (`/r/tone/sdk.json`, `/packs/tone/tone-sdk.js`): 14 headless behaviors, 3 composed primitives (`Picker`/`Dialog`/`Tabs`), React/Vue/Solid/Vanilla compilers, opt-in `createToneAgent` + W3C WebMCP bridge.
  - `@tone-ui/json-render` (`/r/tone/json-render.json`, static catalogs `/r/tone/{catalog,a2ui-catalog,openui-library}.json`): compact TS prompts, shared `createToneRendererRuntime` with `dirtyPaths` protection, line-buffered ```` ```tone-ui ```` streaming, `ToneElementErrorBoundary`, strict security allowlist (zero `dangerouslySetInnerHTML`/`__proto__`/`render`/`asChild`/`on*`/unsafe URLs/model `RegExp`, fail-closed approval on `destructive` actions), offline `ToneGenUIDevtools`, 8 IM/Email channel compilers, and native GenUI (`native-swift`/`kotlin`/`miniprogram`).

---

## 9. CSS Gravity Floor, 53-Rule Audit Gate & Dual-CLI Workflow

- **CSS Gravity Floor (`/packs/tone/tone.css`, `/packs/tone/tailwind-v4.css`)**: `.tone-app` (`@layer tone.base`) styles bare HTML elements with neutral surfaces, `400/500/600` weights, `>= 12px` floor, Apple G² corners, double-ring `:focus-visible`, and Light/Dark parity. Layout slots: `.tone-page`, `.tone-stack`, `.tone-section`, `.tone-section-header`, `.tone-settings-group`, `.tone-settings-row`, `.tone-metric-grid`, `.tone-toolbar`, `.tone-empty-state`. Self-healing `.tone-card .tone-card` / `[data-slot="card"] [data-slot="card"]` automatically collapse nested borders to recessed `--tone-bg-subtle`.
- **Three-Layer Orthogonal Gate (53 Rules)**:
  - **Layer 1 Static (24 · `TONE-001`–`024`)**: Offline ~20ms `tone.mjs audit <dir> [--align --receipt]` across `.tsx`/`.vue`/`.svelte`/`.html`/`.css` + HTML `<script>` syntax + SHA-256 receipts (with `TONE-018` G² continuous geometry enforced as `MUST` by default).
  - **Layer 2 Runtime Visual (17 · `TONE-VIS-*`, incl. `TONE-VIS-G2`)**: Zero-dep `/packs/tone/tone-inspector.js` (also run headless by native Node 22+ CDP `tone.mjs verify`) auditing tokens, fonts, hit-stack WCAG AA contrast (`oklch()`/`::placeholder`), typography/weight balance, nested cards, raw controls, overflow, dark elevation, status slop, stuck hero content, mobile `16px` inputs & bottom-nav density, unclipped dialog actions, tracks, leading, bilingual leaks, and live Apple G² `corner-shape` / `--tone-g2-scale` / capsule-vs-circle geometry (`TONE-VIS-G2`).
  - **Layer 3 Runtime Motion (12 · `TONE-MOT-001`–`012`)**: `tone.mjs verify --motion` inspects real CDP animations across `normal` / `reduced` / `instant` for scale-from-zero, non-uniform stretch, scroll flash-replay, reduced/instant leaks, overlay enter/exit/rapid-stuck/desync, layout-prop transitions & `> 1px` trigger vertical jumps, modal a11y, native dialogs, and LoAF jank.
- **Unified Dual-CLI `init` & Blind Review**: Both `npx @tonenote/cli init` (Pack `<slug>`, offline Guardrail/Gate `--gate`, Global Skill `--skill`) and `node tone.mjs init` (offline Guardrail/Gate) share identical `--target`/`--agent`/`--hosts` aliases. Keep author dispatch (`/r/tone/guides/review-dispatch.md`) isolated from reviewer/UX rubrics (`critic.md` `--role reviewer`, `ux-walkthrough.md` `--role ux`) via sanitized `tone.mjs handoff` packets, and keep scratch files under `.tone/` (`/r/tone/guides/workdir.md`).
