# DESIGN.md — Tone UI v12.0 Brand House Design System Specification

> **Tone UI (`TN-BRAND-111`, v12.0)** is an MIT-licensed reusable **Brand House Design System** for `React 19 + Tailwind CSS v4 + @base-ui/react + lucide-react + motion/react` (zero Radix UI, pure CSS refined floating glass). Grounded in proven open-source foundations rather than ad-hoc palettes, Tone UI combines **Radix Colors `Sand` 14-step warm-neutral surfaces**, **Flexoki 600/400 ink-calibrated accents** (90/9/1 color restraint), **modern bilingual sans-serif typography** (zero Songti/serif in UI, zero `Cal Sans`), **Apple G² continuous squircle geometry** (`corner-shape: superellipse(1.75)` + concentric radii), **Shadow-Border & dark 1px top specular catchlights**, **three-tier information density** (`compact` / `default` / `spacious`), and **pure CSS refined floating glass strictly on overlays**. Tone UI ships **110 standalone atomic `ui/*.json` primitives**, **14 modular shadcn v3 Registry slices**, **10 business Blocks**, dynamic OKLCH theme overrides (`/r/tone/theme.json`), W3C DTCG 2025.10 + Figma Variables JSON, Remote MCP compliance auditing, and native token bridges (SwiftUI, Jetpack Compose, WeChat Mini Program).
>
> **Normative levels (RFC 2119)**: `MUST` (mandatory redline enforced in CI & MCP), `SHOULD` (strong default; justify exceptions), `MAY` (optional enhancement).  
> **Live Interactive System (5 Groups · 39 Specs)**: `https://tonenote.chendahuang.com/en/system` ([中文](https://tonenote.chendahuang.com/zh/system)) · **Components**: `https://tonenote.chendahuang.com/en/components` ([中文](https://tonenote.chendahuang.com/zh/components))

---

## 1. Brand Identity, Boundary & Design Philosophy ("Simple, not simplistic; restrained, not loud" · 简约不简单，克制不放肆)

### 1.1 Brand vs. Product Surface Boundary
- **Brand / Marketing / Docs Surfaces** `MAY` use fluid display typography (`--tone-text-display-*`), subtle `.tone-optical-grid` / `.tone-precision-grid` architectural backdrops, and focal `ToneGlass` vessels.
- **Product Workspaces (SaaS / Admin / AI Studio)** `MUST` stay 90% opaque Radix Sand neutral, keep page headings at or below `--tone-text-2xl`, avoid decorative grid textures behind forms/tables, and restrict `ToneGlass` strictly to floating overlays.

### 1.2 Official Brand House Emblem (`ToneMark` / Brand Kit)
- **Letter-Agnostic Geometry**: Framed in an Apple G² continuous squircle (`cornerRadius = 7.2` on a `30×30` frame inside `32×32`, `smoothing = 0.6`), containing two architectural monochrome pillars (`100%` ink + `24%` muted pillar) and a single `1%` functional brand accent dot. Renaming `TONE_BRAND_HOUSE` never conflicts with the emblem.
- **Clearspace & Min Size**: `MUST` preserve `>= 0.25×` icon width clearspace on all sides. Minimum digital size `16×16px`; recommended navbar size `24–28px`; print minimum `6mm`.
- **Official Variants**: Light (`logo.svg`), Dark (`logo-dark.svg`), Monochrome (`logo-mono.svg`), adaptive `favicon.svg`, full-bleed dark `apple-touch-icon.png`, and 1200×630 Radix Sand `og-image.png`. `MUST NOT` stretch, rotate, add neon glow/gradients, or recolor multiple shapes.

### 1.3 Voice, Tone & Bilingual UX Writing
- **Zero AI-Slop Eyebrows, Explanatory Subtitles & Redundant Microcopy (`MUST NOT`)**: Never stack ALL-CAPS wide-tracked micro-eyebrow labels (`text-xs uppercase tracking-wider`, decorative `01 · XXX` numbered prefixes) above headings, and never pad faint-gray explanatory subtitles, manual-style helper sentences, or "look-at-this" captions beneath headings, cards, menu items, settings rows, or canvases (*"How X looks in light mode"*, *"Try clicking below"*, *"Manage your settings here"*). Show, don't tell: let whitespace, typography hierarchy, and real interface states speak. When a section needs an identifier, use a plain-case 1–3 word noun at readable size (`--tone-text-sm` / `--tone-text-caption` or a proper heading) — never a sentence or ALL-CAPS micro-tag.
- **Constant Voice**: **Direct** (action and fact first), **Precise** (real numbers & nouns), **Calm** (zero exclamation spam or cutesy anthropomorphism).
- **Dynamic Tone**: Brief confirmation (`Saved` / `已保存`); errors `MUST` state **what happened + why + how to fix**; empty states pair one factual line with one direct action.
- **Action Verb Discipline**: Prefer concrete `<Verb> <Object>` (`Delete project` / `删除项目`, `Save changes` / `保存变更`) over vague `OK` / `Submit`. Distinguish `Delete` (irreversible) vs `Remove` (unlink), `Cancel` (abort flow) vs `Close` (dismiss read-only panel).
- **Bilingual & Data Formatting (`modules/format.ts`)**: Use `formatToneNumber` so negatives emit true typographic minus `−` (`U+2212`), missing values emit em-dash `—`, and compact units localize deterministically (`万 / 亿 / 万亿` in zh; `K / M / B / T` in en). Rely on CSS `text-autospace: normal` and `text-spacing-trim: trim-start` for CJK-Latin harmony.

### 1.4 Core Visual Pillars
1. **90 / 9 / 1 Color Restraint (Radix Sand × Flexoki Ink)**:
   - **90% Calm Warm-Neutral Ground**: Light `#fdfdfc` (`--tone-bg`), `#f9f9f8` (`--tone-bg-subtle`), `#f3f3f2` (`--tone-bg-stage`), `#ffffff` (`--tone-bg-surface`); Dark `#111110` (`--tone-bg`), `#181817` (`--tone-bg-subtle`), `#222220` (`--tone-bg-stage`), `#151514` (`--tone-bg-surface`).
   - **9% Monochrome Typographic & Border Hierarchy**: Primary CTAs remain pure monochrome ink (`--tone-primary`: `#1a1a17` Light / `#f0f0ec` Dark, `>= 15:1` AAA contrast).
   - **1% Functional Brand Touchpoint**: A single Flexoki-calibrated ink accent per product (default **Flexoki Orange**: `#bc5215` Light / `#da702c` Dark) reserved for active states, carets, focus rings, key indicators, and intentional brand emphasis. Never scatter multiple high-chroma hues across one layout.
   - **6 Authoritative Open-Source Presets** (`TONE_ACCENT_PRESETS`): `terracotta` (Flexoki Orange), `obsidian` (Radix Sand 12 Monochrome), `cobalt` (Flexoki Blue `#205ea6` / `#4385be`), `forest` (Flexoki Cyan `#24837b` / `#3aa99f`), `indigo` (Flexoki Purple `#5e409d` / `#8b7ec8`), and `crimson` (Flexoki Red `#af3029` / `#dc6054`), plus arbitrary `#RRGGBB` OKLCH derivation with chroma clamping.
2. **Apple G² Continuous Corners (Squircle) & Concentric Radius Law**:
   - All rectangular cards, inputs, controls, and overlays default to **`--tone-corner-shape: superellipse(1.75)`** (`--tone-corner-smoothing: 0.65`), matching Apple `CALayerCornerCurve.continuous` / Figma 60% smoothing in Chromium 139+ with exact SVG Bézier parity (`getAppleSquirclePath`) cross-browser.
   - Pills, capsules, avatars, and circular controls `MUST` preserve true `corner-shape: round`.
   - Nested surfaces `MUST` obey `R_inner = max(2px, R_outer - padding)` via `--tone-radius-concentric`.
3. **Surface Materiality, Shadow-Borders & Dark 1px Specular Catchlights**:
   - **Plain Neutral Panels for Layouts**: Default cards, sidebars, tables, forms, code blocks, and prose panels stay crisp, opaque, zero-blur neutral surfaces.
   - **Pure CSS Refined Glass Strictly on Overlays (4 Tiers)**: `Substrate` (sticky bars), `Vessel` (showcase media), `Lens` (floating pill controls), `Floating` (dialogs, popovers, command palettes, docks) — with automatic solid degradation under `data-tone-surface="solid"`, `prefers-reduced-transparency`, `prefers-contrast: more`, `forced-colors`, and `@media print`.
   - **Light Shadow-Border & Dark 1px Top Specular Rim**: Warm ink outline shadows (`--tone-shadow-border`, `--tone-shadow-xs`, `--tone-shadow-card`) in Light; `--tone-specular-top` (`inset 0 1px 0 0 rgba(255, 255, 255, 0.075)`) in Dark.
4. **Modern Bilingual Sans-Serif Typography (Zero Serif UI, Zero `Cal Sans`)**:
   - `Tone CJK Sans` (`PingFang SC` / `HarmonyOS Sans SC` / `MiSans` / `Source Han Sans SC` / `Noto Sans SC` / `Hiragino Sans GB`, strict CJK `unicode-range`, `size-adjust: 95.5%`, `ascent-override: 93%`, `descent-override: 22%`, `line-gap-override: 0%`) placed ahead of `Geist Variable` so Geist's narrow `U+3008–U+301C` glyphs (`《》「」【】`) never hijack East Asian punctuation, paired with `:lang(zh)`-scoped `Tone CJK Punct` (`U+2014/2018-2019/201C-201D/2026` for unbroken `——`, centered `……`, and CJK quotes) and `Tone CJK Fallback` (calibrated `Microsoft YaHei UI` for offline Windows). External apps consuming `tokens.css` `SHOULD` load `Geist` + `Geist Mono` (via `geist` package, self-hosted WOFF2, or Google Fonts).
   - Disciplined **`400 / 500 / 600` weights** (avoid `700–900` bloat, `font-synthesis-weight: none`), tight display tracking (`--tone-tracking-tighter: -0.028em` EN / `-0.008em` ZH), **`15px` default body** (`--tone-ui-font-size`, scoped overrides via `[data-tone-font-size="13"|"14"|"15"|"16"]`), language-calibrated leading (`1.62 EN` / `1.76–1.82 ZH`, `40ic` CJK prose measure), OpenType `"ss03" 1` (Geist Alt `l`) for sans, `"ss09" 1, "zero" 1` with `letter-spacing: 0; text-autospace: no-autospace; text-spacing-trim: space-all;` for `Geist Mono` / `kbd` (`2ch` alignment), and `tabular-nums` strictly for metrics, tables, and timestamps (never running prose).
   - **Minimum Typography Floor (`MUST`)**: Hard physical `12px` floor across all product UI (`MUST NOT` use sub-12px micro-text such as `8px–11.5px` or deprecated `--tone-text-2xs`, which is locked to `12px` strictly as a legacy compatibility alias). Primary body copy, cards, and main controls `MUST` use `14px–15px` (`--tone-text-caption` / `--tone-text-base`); secondary text, forms, and tables `MUST` use `13px–14px` (`--tone-text-sm` / `--tone-text-caption`); `12px` (`--tone-text-xs`) is reserved strictly for standalone badges, `<kbd>` keycaps, and chart axis ticks — never sentences, table cells, or form labels.

---

## 2. Three-Tier Design Token Architecture (`tokens.css`) & WCAG 2.1 Verification

Tone UI enforces a strict three-tier reference chain aligned with **W3C DTCG 2025.10**:
1. **Tier 1 · Primitive** (`--tone-neutral-0..950`, `--tone-space-*`, `--tone-dur-*`): Raw scales. Product UI `MUST NOT` consume primitive color steps directly.
2. **Tier 2 · Semantic** (`--tone-bg-*`, `--tone-ink-*`, `--tone-accent-*`, `--tone-border-*`, `--tone-shadow-*`, `--tone-z-*`): Default consumption layer for all L1–L4 components and product surfaces. Named strictly by **intent**, never appearance.
3. **Tier 3 · Component** (`--tone-switch-track`, `--tone-glass-floating-*`, `--tone-input-trough`): Scoped physical exceptions only.

All semantic tokens in `tokens.css` and `deriveToneOklchTheme()` pass strict **WCAG 2.1 AA / AAA contrast** verification across Light (`:root`) and Dark (`.dark`, `[data-theme="dark"]`, `[data-tone-mode="dark"]`):
- Primary text & buttons (`--tone-ink` / `--tone-primary`): **`>= 15:1` (AAA)** in both modes.
- Secondary/muted inks (`--tone-ink-secondary`, `--tone-ink-muted`): **`>= 4.5:1` (AA)** on canvas and card surfaces.
- All 6 Flexoki/Radix presets & arbitrary custom HEX derivations: **`>= 4.5:1` (AA)** for both solid fills (`--tone-accent-solid` + `--tone-ink-on-accent`) and accent ink (`--tone-accent-ink` on `--tone-bg`).

### 2.1 Core Light & Dark Token Table

| Role | CSS Token (`tokens.css`) | Light (`:root`) | Dark (`.dark` / `[data-tone-mode="dark"]`) | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **Radix Sand Ladder 0–150** | `--tone-neutral-0` / `--tone-neutral-50` / `--tone-neutral-100` / `--tone-neutral-150` | `#ffffff` / `#fdfdfc` / `#f9f9f8` / `#f3f3f2` | Same | Warm-neutral architectural canvas stops (Tier 1) |
| **Radix Sand Ladder 200–700** | `--tone-neutral-200` .. `--tone-neutral-700` | `#e3e3e0` .. `#494844` | Same | Hairline borders & secondary ink stops (Tier 1) |
| **Radix Sand Ladder 800–950** | `--tone-neutral-800` / `--tone-neutral-850` / `--tone-neutral-900` / `--tone-neutral-950` | `#2e2d2a` / `#222220` / `#1a1a17` / `#111110` | Same | Deep warm obsidian surfaces & primary ink (Tier 1) |
| **Canvas & Surfaces** | `--tone-bg` / `--tone-bg-subtle` / `--tone-bg-stage` / `--tone-bg-surface` / `--tone-bg-card` | `#fdfdfc` / `#f9f9f8` / `#f3f3f2` / `#ffffff` / `#ffffff` | `#111110` / `#181817` / `#222220` / `#151514` / `#151514` | 90% calm warm-neutral ground |
| **Content Inks** | `--tone-ink` / `--tone-ink-secondary` / `--tone-ink-muted` / `--tone-ink-faint` | `#1a1a17` / `#4e4d49` / `#65645f` / `#7c7b75` | `#f0f0ec` / `#cfcdc6` / `#a8a69e` / `#84827a` | WCAG AA/AAA text hierarchy |
| **Monochrome Primary CTA** | `--tone-primary` / `--tone-ink-on-primary` / `--tone-secondary` / `--tone-ink-on-secondary` | `#1a1a17` / `#fdfdfc` · `#f3f3f2` / `#1a1a17` | `#f0f0ec` / `#111110` · `#222220` / `#f0f0ec` | Restrained 9% monochrome actions |
| **1% Brand Accent (Default)** | `--tone-accent` / `--tone-accent-solid` / `--tone-ink-on-accent` / `--tone-accent-ink` / `--tone-accent-soft` / `--tone-accent-border` | `#bc5215` / `#bc5215` / `#ffffff` / `#a84610` / `#fbf2eb` / `#edd4c2` | `#da702c` / `#da702c` / `#111110` / `#e28244` / `rgba(218,112,44,.15)` / `rgba(218,112,44,.34)` | Flexoki Orange 600/400 (AA verified) |
| **Borders & Catchlights** | `--tone-border` / `--tone-border-subtle` / `--tone-border-strong` / `--tone-ring` / `--tone-specular-top` | `#e3e3e0` / `rgba(26,26,23,.06)` / `#d8d8d3` / `rgba(188,82,21,.28)` / `inset 0 1px 0 rgba(255,255,255,.9)` | `#2e2d2a` / `rgba(240,240,236,.075)` / `#3e3d39` / `rgba(218,112,44,.36)` / `inset 0 1px 0 rgba(255,255,255,.075)` | Warm hairlines & dark 1px top catchlight |
| **Semantic Status (Flexoki)** | `--tone-success` / `--tone-warning` / `--tone-danger` / `--tone-info` / `--tone-ai` | `#24837b` / `#ad8301` / `#af3029` / `#205ea6` / `#5e409d` | `#3aa99f` / `#d0a215` / `#dc6054` / `#4385be` / `#8b7ec8` | Harmonized ink status colors (zero neon) |
| **Data Visualization** | `--tone-chart-1..8` / `--tone-chart-seq-1..5` / `--tone-chart-div-neg/mid/pos` | 3 neutral + 5 Flexoki · 5-step sequential · diverging | Dark calibrated equivalents | Color-blind conscious dual-encoded charts |
| **Typography & Scale** | `--tone-font-sans` / `--tone-font-mono` / `--tone-ui-font-size` / `--tone-text-caption` / `--tone-text-sm` / `--tone-text-xs` | Geist + Tone CJK / Geist Mono / `15px` / `14px` / `13px` / `12px` floor (`--tone-text-2xs` deprecated) | Same | Bilingual sans-serif, `400/500/600` weights, hard `12px` floor |
| **Apple Continuous Geometry** | `--tone-radius-sm` / `--tone-radius-md` / `--tone-radius-lg` / `--tone-radius-xl` / `--tone-radius-pill` / `--tone-corner-shape` | `6px` / `10px` / `16px` / `22px` / `9999px` / `superellipse(1.75)` | Same | Single locked Apple G² continuous squircle + 5-step concentric ladder |
| **Shadow-Border & Focus** | `--tone-shadow-border` / `--tone-shadow-xs` / `--tone-shadow-card` / `--tone-shadow-popover` / `--tone-shadow-focus` | Warm ink outline + layered shadow / double-ring focus | Dark top specular + deep elevation / double-ring focus | Crisp depth without heavy black borders |
| **Layout, Breakpoints & Z** | `--tone-bp-sm..2xl` / `--tone-page-px` / `--tone-grid-gutter` / `--tone-z-base..tooltip` | `640..1536px` (`TONE_BREAKPOINTS`) / `clamp(16px, 1rem + 1.5vw, 32px)` / `20px` / `0..80` | Same | Responsive grid, `@container` (`.tone-container`), safe-area (`.tone-px-safe`) & Portal layering |

### 2.2 Three-Tier Information Density (`[data-tone-density]`)
Keep **one consistent density tier per page** via container attribute `data-tone-density`:
- **`compact`** (dense tables, issue lists, developer consoles): `--tone-control-h: 30px`, `--tone-row-py: 6px`, `--tone-card-p: 14px`, `--tone-gap-field: 8px`, `--tone-gap-section: 18px`.
- **`default`** (standard SaaS workspaces, settings, AI Studio): `--tone-control-h: 36px`, `--tone-row-py: 10px`, `--tone-card-p: 20px`, `--tone-gap-field: 12px`, `--tone-gap-section: 24px`.
- **`spacious`** (touch mobile, onboarding, brand editorial): `--tone-control-h: 44px`, `--tone-row-py: 14px`, `--tone-card-p: 24px`, `--tone-gap-field: 16px`, `--tone-gap-section: 32px`.

### 2.3 Iconography, Layering & Data Visualization Rules
- **Iconography (`ToneIcon`)**: `lucide-react` normalized to optical `1.5px` (`absoluteStrokeWidth`), 5 sizes (`12 / 14 / 16 / 20 / 24px`), 3 weights (`outline`, `duotone` at `14%` fill, `filled`), 24 animated icons, and 32 cross-platform mappings (`TONE_NATIVE_ICON_MAP`: Lucide ↔ SF Symbols ↔ Material Symbols). Custom SVG icons `MUST` sit on a `24×24` grid with `2px` optical inset and `1.5px` rounded stroke.
- **Z-Index Ladder**: `base (0) < sticky (20) < header (30) < dock (40) < modal (50) < popover (60) < toast (70) < tooltip (80)`. Popovers sit above modals so nested selects never clip. `MUST NOT` use arbitrary `z-[999]` / `z-[9999]`.
- **Data Visualization**: Never encode meaning by hue alone — combine color with line dash, point marker, explicit `+`/`−` sign, or direct labels. Keep gridlines faint (`--tone-border-subtle`), align numbers with `tabular-nums`, and break lines on missing data rather than faking `0`.

---

## 3. Interaction Craft, Motion, Sensory & Accessibility Resilience

- **Motion Restraint**: 7-step duration ladder (`75 / 110 / 160 / 220 / 300 / 360 / 440ms`); conventional UI `MUST` stay `<= 250ms` with exit faster than enter (`160ms` enter / `110ms` exit). Zero-transition (`0ms`) for high-frequency keyboard list highlights (`⌘K`, arrow navigation) and table re-filtering. Four damped springs (`SNAPPY`, `FLUID`, `TACTILE`, `GENTLE`) synchronized 1:1 between CSS `linear()` and `motion-tokens.ts`.
- **Page & Route Transitions (`page-transition.tsx`, `tokens.css`)**: Navigation chrome `MUST` stay anchored during route transitions (`.tone-vt-persist-header`, `.tone-vt-persist-sidebar`) while only the content well (`.tone-vt-main`) transitions under `data-tone-nav-dir="sibling" | "forward" | "back" | "none"`. Sibling/tab routes cross-fade in `180ms` (`--tone-dur-page-enter`) with `0px` travel; hierarchical drill-in/back settle over `14px` (`--tone-page-travel`, `180ms` enter / `120ms` exit); high-frequency filters/sorts stay `0ms`. Use `TonePageTransition`, `useToneViewTransition`, `startToneViewTransition`, and `resolveToneNavDirection` on Web (mapped to SwiftUI `NavigationStack` / `TabView`, Compose `NavHost` `fadeIn`/`slideInHorizontally`, and MiniProgram `wx.navigateTo`/`wx.switchTab`), with automatic `120ms` opacity-only fallback under `prefers-reduced-motion: reduce`.
- **8-State Priority Order**: `disabled (0.45 opacity, blocks input) > loading (width-locked, aria-busy) > error (--tone-danger + inline message) > active (scale 0.98 + bevel) > focus-visible (double-ring --tone-shadow-focus) > selected (--tone-bg-selected) > hover (@media (hover: hover)) > rest`.
- **Keyboard, IME & Touch**: Support `⌘K`, `/`, and stack-ordered `Esc`. All text/prompt inputs `MUST` guard `isComposing` (CJK IME safety) and keep a `16px` mobile floor (`text-[16px] sm:...`) to prevent iOS Safari focus zoom. Touch targets on coarse pointers `MUST` be `>= 44×44px` via `.tone-touch-target`, and secondary hover actions `MUST` use `.tone-hover-reveal` so they remain discoverable under `@media (hover: none), (pointer: coarse)`.
- **Micro-Acoustics & Haptics (`modules/format.ts`)**: 6 zero-asset 8–24ms Web Audio cues (`tick`, `toggle-on`, `toggle-off`, `confirm`, `error`, `pop`) — **silent by default** (strict opt-in), 25ms throttle, auto-muted under `prefers-reduced-motion`, mapped 1:1 to native `ToneHaptics` in SwiftUI and Compose.
- **5-Layer Accessibility, Print & RTL Resilience**: Native CSS handling for `prefers-reduced-motion`, `prefers-reduced-transparency`, `prefers-contrast: more`, `forced-colors: active`, and `@media print` (white-paper strip + `break-inside: avoid`). Prefer logical properties (`ps-/pe-/ms-/me-`) and `.tone-rtl-flip` for directional icons under `dir="rtl"`.
- **AI-Native UX Contract**: Use `--tone-ai` (never neon gradients), pause auto-scroll when users scroll up during streaming, keep reasoning collapsible, make tool calls inspectable, and require structured Diff/Approval cards (`ToneApprovalCard`) before destructive or external writes.
- **Scrollbar Discipline (`tokens.css`, `scroll-area.tsx`)**: Never leave raw browser scrollbars or ad-hoc `[scrollbar-width:thin]` on Tone UI surfaces. Hide scrollbars completely on navigation rails, sidebars, and horizontal tab strips with `.tone-no-scrollbar` (optionally paired with `.tone-scroll-fade-r` for horizontal edge feathering). For scrollable content wells, code blocks, popovers, and panels, use `.tone-scrollbar` (6px transparent track, hover/focus-revealed `--tone-border-strong` thumb) or `<ToneScrollArea>` for cross-platform edge-faded scrolling.

---

## 4. Pattern Decision Trees

1. **Feedback Escalation**: Local field/card error → `Inline Error` / `Callout` / `Alert`; global account/system condition → top `Banner`; transient non-blocking confirmation → `Toast` (3–5s, optional Undo, never critical errors); irreversible or blocking decision → `ConfirmDialog`.
2. **Loading Continuity**: `< 150ms` or toggles → Optimistic UI; button actions (`150ms–3s`) → width-locked `ToneButton loading`; initial page/list fetch → layout-matched `Skeleton` (delay `~200ms`); determinate uploads/exports → `Progress` / `ProgressRing`.
3. **Form Validation**: Validate on `onBlur` / `onSubmit` first ("reward early, punish late"); once a field enters `error`, revalidate live on `onChange` to clear immediately when valid.
4. **Destructive Confirmation**: Reversible → instant action + `Toast` Undo; irreversible single item → `ConfirmDialog` (`variant="destructive"`, focus defaults to Cancel); workspace-wide irreversible → name confirmation or `ToneSlideToConfirm`.

---

## 5. Anti-Slop Redlines (Enforced in CI & MCP `audit_ui_compliance`)

Every screen built with Tone UI `MUST` enforce these non-negotiable redlines:

1. **Zero AI-Slop Eyebrows & Explanatory Subtitles (`MUST NOT`)**: `MUST NOT` stack ALL-CAPS wide-tracked micro-eyebrows (`text-xs uppercase tracking-wider`, decorative `01 · XXX` prefixes) above section titles, nor pad faint-gray explanatory subtitles, manual-style descriptions, or "show-and-tell" captions beneath headings, cards, menu items, settings rows, or canvases (*"How this looks on a light page"*, *"Click here to try"*, *"Manage your settings here"*). Show, don't tell — let visual hierarchy, real content, concise 1–3 word noun labels, and direct actions speak.
2. **Minimum Typography Floor (`MUST`, `TONE-009`)**: `MUST NOT` use sub-12px micro-text (`< 12px`, including `8px / 9px / 10px / 10.5px / 11px / 11.5px` and deprecated `--tone-text-2xs`) anywhere in product UI, and `MUST NOT` combine `uppercase` + `tracking-*` on `12px` / `text-xs` labels. Keep primary copy and controls at `14px–15px` (`--tone-text-caption` / `--tone-text-base`) and secondary metadata, forms, and tables at `13px–14px` (`--tone-text-sm` / `--tone-text-caption`); reserve `12px` (`--tone-text-xs`) strictly for compact standalone badges, `<kbd>` keycaps, and chart axis ticks.
3. **Space Over Nested Borders (`MUST NOT` Wireframe Nesting)**: `MUST NOT` wrap bordered cards inside bordered stage frames inside bordered control bars. Separate structure with generous whitespace, typography weight, and soft tonal fills (`--tone-bg-subtle` canvas + clean `--tone-bg-surface` / `--tone-shadow-xs` cards), reserving visible borders strictly for interactive controls and table dividers.
4. **Zero Hand-Picked Ad-Hoc Colors or Primitive Leakage**: Consume `--tone-*` **semantic** tokens exclusively. `MUST NOT` hardcode hex/rgb colors, use `--tone-neutral-*` directly in app components, or scatter pastel gradient fogs / multi-hue neon glows.
5. **Zero Serif/Songti UI Shortcuts, Zero `Cal Sans`, Zero Heavy Weight Bloat**: `MUST NOT` introduce Songti/Serif fonts, `Cal Sans`, or `font-extrabold`/`font-black` (`800–900`) into product UI. Stay strictly on `--tone-font-sans` (`400 / 500 / 600`, `15px` base) with `tabular-nums` for figures.
6. **Zero Heavy WebGL2 Glass or Blur-Card Spam**: Reserve `ToneGlass` strictly for floating overlays (headers, docks, popovers, dialogs, command palettes). Keep layout panels crisp opaque neutral (`--tone-bg-surface`).
7. **Zero Layout-Shifting Interactions, Zero `transition-all`, Zero Stripped Focus, Zero Sluggish Page Slides**: `MUST NOT` use `transition-all`, arbitrary giant `z-[999]`/`z-[9999]`, raw `outline-none` without `:focus-visible` recovery (`--tone-shadow-focus`), or 400ms+ 100vw full-viewport desktop page slides / flashing navigation chrome. Keep button loading width-locked and honor `prefers-reduced-motion`.
8. **Concentric & Continuous Geometry Always**: `MUST NOT` nest identical radii inside a padded container (`R_outer = R_inner + pad`), and preserve `round` curvature on pills and avatars while keeping rectangular panels on `--tone-corner-shape`.
