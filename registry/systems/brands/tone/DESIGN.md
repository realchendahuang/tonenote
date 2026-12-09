# DESIGN.md — Tone UI v12.0 Brand House Design System Specification

> **Tone UI (`TN-BRAND-111`, v12.0)** is an MIT-licensed reusable **Brand House Design System** for `React 19 + Tailwind CSS v4 + @base-ui/react + lucide-react + motion/react` (zero Radix UI, zero WebGL2 DOM snapshots). Grounded in proven open-source foundations rather than ad-hoc palettes, Tone UI combines **Radix Colors `Sand` 12-step warm-neutral surfaces**, **Flexoki 600/400 ink-calibrated accents** (90/9/1 color restraint), **modern bilingual sans-serif typography** (zero Songti/serif in UI, zero `Cal Sans`), **Apple G² continuous squircle geometry** (`corner-shape: superellipse(1.75)` + concentric radii), **Shadow-Border & dark 1px top specular catchlights**, and **pure CSS refined floating glass strictly on overlays**. Tone UI ships **81 standalone atomic `ui/*.json` primitives**, **14 modular shadcn v3 Registry slices**, **10 business Blocks**, dynamic OKLCH theme overrides (`/r/tone/theme.json`), and native token bridges (SwiftUI, Jetpack Compose, WeChat Mini Program).

---

## 1. Core Design Philosophy ("简约不简单，克制不放肆")

1. **90 / 9 / 1 Color Restraint (Radix Sand × Flexoki Ink)**:
   - **90% Calm Warm-Neutral Ground**: Light `#fdfdfc` (`--tone-bg`), `#f9f9f8` (`--tone-bg-subtle`), `#f3f3f2` (`--tone-bg-stage`), `#ffffff` (`--tone-bg-surface`); Dark `#111110` (`--tone-bg`), `#181817` (`--tone-bg-subtle`), `#222220` (`--tone-bg-stage`), `#151514` (`--tone-bg-surface`).
   - **9% Monochrome Typographic & Border Hierarchy**: Primary CTAs remain pure monochrome ink (`--tone-primary`: `#1a1a17` Light / `#f0f0ec` Dark, `>= 15:1` AAA contrast).
   - **1% Functional Brand Touchpoint**: A single Flexoki-calibrated ink accent per product (default **Flexoki Orange**: `#bc5215` Light / `#da702c` Dark) reserved for active states, carets, focus rings, key indicators, and intentional brand emphasis. Never scatter multiple high-chroma hues across one layout.
   - **6 Authoritative Open-Source Presets** (`TONE_ACCENT_PRESETS`): `terracotta` (Flexoki Orange), `obsidian` (Radix Sand 12 Monochrome), `cobalt` (Flexoki Blue `#205ea6` / `#4385be`), `forest` (Flexoki Cyan `#24837b` / `#3aa99f`), `indigo` (Flexoki Purple `#5e409d` / `#8b7ec8`), and `crimson` (Flexoki Red `#af3029` / `#dc6054`), plus arbitrary `#RRGGBB` OKLCH derivation with chroma clamping.

2. **Apple G² Continuous Corners (Squircle) & Concentric Radius Law**:
   - All rectangular cards, inputs, controls, and overlays default to **`--tone-corner-shape: superellipse(1.75)`** (`--tone-corner-smoothing: 0.6`), matching Apple `CALayerCornerCurve.continuous` / Figma 60% smoothing in Chromium 139+ with zero-JS native borders, shadows, and backdrop blur, plus exact SVG path generation (`getAppleSquirclePath`) for cross-browser parity.
   - Pills, capsules, avatars, and circular controls preserve true `corner-shape: round`.
   - Nested surfaces obey the concentric equation: `R_inner = max(2px, R_outer - padding)` via `--tone-radius-concentric`.

3. **Surface Materiality, Shadow-Borders & Dark 1px Specular Catchlights**:
   - **Plain Neutral Panels for Layouts**: Default cards, sidebars, tables, forms, code blocks, and prose panels stay crisp, opaque, zero-blur neutral surfaces.
   - **Pure CSS Refined Glass Strictly on Overlays**: Floating headers, command palettes, popovers, docks, and dialogs use compositor-only `backdrop-filter` with automatic degradation under `data-tone-surface="solid"`, `prefers-reduced-transparency`, `prefers-contrast: more`, and `@media print`.
   - **Light Shadow-Border Craft**: Crisp warm-ink outline shadows (`--tone-shadow-border`, `--tone-shadow-xs`, `--tone-shadow-card`) prevent harsh gray boxes.
   - **Dark 1px Top Specular Rim**: Elevated dark cards and popovers receive `--tone-specular-top` (`inset 0 1px 0 0 rgba(255, 255, 255, 0.075)`) for tactile depth against `#111110`.

4. **Modern Bilingual Sans-Serif Typography (Zero Serif UI, Zero `Cal Sans`)**:
   - `Geist Variable` + `-apple-system` / `SF Pro` + `Tone CJK Sans` (`PingFang SC` / `HarmonyOS Sans SC` / `MiSans` / `Noto Sans SC`, `size-adjust: 100%` natural scale) + `Geist Mono Variable`.
   - Disciplined **`400 / 500 / 600` weights** (avoid heavy 700–900 bloat), tight display tracking (`--tone-tracking-tighter: -0.028em`), **`15px` default body** (`--tone-ui-font-size`), `1.65–1.8` CJK line height, OpenType `"cv02", "cv03", "cv04", "cv11", "ss03"`, and `tabular-nums` for metrics/tables/timestamps.

5. **Tactile Micro-Physics, Width-Locked Loading & Keyboard-First Craft**:
   - Complete 8-state control lifecycle (`rest / hover / active / focus-visible / selected / disabled / loading / error`).
   - Buttons apply tactile press feedback (`active:scale-[0.98]`), **width-locked loading** (children stay in layout at `opacity-0` while spinner centers absolutely—zero horizontal layout shift), and crisp double-ring keyboard focus (`--tone-shadow-focus: 0 0 0 2px var(--tone-bg), 0 0 0 4px var(--tone-accent)`) strictly on `:focus-visible`.
   - Thin adaptive scrollbars on `html` and `.tone-scrollbar`, Flexoki semi-transparent `::selection`, and `ToneIcon` at uniform `1.5px–1.75px` optical stroke.

---

## 2. Design Token Architecture (`tokens.css`) & WCAG 2.1 Verification

All semantic tokens in `tokens.css` and `deriveToneOklchTheme()` pass strict **WCAG 2.1 AA / AAA contrast** verification across Light (`:root`) and Dark (`.dark`, `[data-theme="dark"]`, `[data-tone-mode="dark"]`):
- Primary text & buttons (`--tone-ink` / `--tone-primary`): **`>= 15:1` (AAA)** in both modes.
- Secondary/muted inks (`--tone-ink-secondary`, `--tone-ink-muted`): **`>= 4.5:1` (AA)** on canvas and card surfaces.
- All 6 Flexoki/Radix presets & arbitrary custom HEX derivations: **`>= 4.5:1` (AA)** for both solid fills (`--tone-accent-solid` + `--tone-ink-on-accent`) and accent ink (`--tone-accent-ink` on `--tone-bg`).

### 2.1 Core Light & Dark Token Table

| Role | CSS Token (`tokens.css`) | Light (`:root`) | Dark (`.dark` / `[data-tone-mode="dark"]`) | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **Radix Sand Ladder 0–150** | `--tone-neutral-0` / `--tone-neutral-50` / `--tone-neutral-100` / `--tone-neutral-150` | `#ffffff` / `#fdfdfc` / `#f9f9f8` / `#f3f3f2` | Same | Warm-neutral architectural canvas stops |
| **Radix Sand Ladder 200–700** | `--tone-neutral-200` / `--tone-neutral-300` / `--tone-neutral-400` / `--tone-neutral-500` / `--tone-neutral-600` / `--tone-neutral-700` | `#e3e3e0` .. `#494844` | Same | Hairline borders & secondary ink stops |
| **Radix Sand Ladder 800–950** | `--tone-neutral-800` / `--tone-neutral-850` / `--tone-neutral-900` / `--tone-neutral-950` | `#2e2d2a` / `#222220` / `#1a1a17` / `#111110` | Same | Deep warm obsidian surfaces & primary ink |
| **Canvas & Surfaces** | `--tone-bg` / `--tone-bg-subtle` / `--tone-bg-stage` / `--tone-bg-surface` / `--tone-bg-card` | `#fdfdfc` / `#f9f9f8` / `#f3f3f2` / `#ffffff` / `#ffffff` | `#111110` / `#181817` / `#222220` / `#151514` / `#151514` | 90% calm warm-neutral ground |
| **Content Inks** | `--tone-ink` / `--tone-ink-secondary` / `--tone-ink-muted` / `--tone-ink-faint` | `#1a1a17` / `#4e4d49` / `#65645f` / `#7c7b75` | `#f0f0ec` / `#c8c6be` / `#a8a69e` / `#84827a` | WCAG AA/AAA text hierarchy |
| **Monochrome Primary CTA** | `--tone-primary` / `--tone-ink-on-primary` / `--tone-secondary` / `--tone-ink-on-secondary` | `#1a1a17` / `#fdfdfc` · `#f3f3f2` / `#1a1a17` | `#f0f0ec` / `#111110` · `#222220` / `#f0f0ec` | Restrained 9% monochrome actions |
| **1% Brand Accent (Default)** | `--tone-accent` / `--tone-accent-solid` / `--tone-ink-on-accent` / `--tone-accent-ink` / `--tone-accent-soft` / `--tone-accent-border` | `#bc5215` / `#bc5215` / `#ffffff` / `#a84610` / `#fbf2eb` / `#edd4c2` | `#da702c` / `#da702c` / `#111110` / `#e28244` / `rgba(218,112,44,.15)` / `rgba(218,112,44,.34)` | Flexoki Orange 600/400 (AA verified) |
| **Borders & Catchlights** | `--tone-border` / `--tone-border-subtle` / `--tone-border-strong` / `--tone-ring` / `--tone-specular-top` | `#e3e3e0` / `rgba(26,26,23,.06)` / `#d8d8d3` / `rgba(188,82,21,.28)` / `inset 0 1px 0 rgba(255,255,255,.9)` | `#2e2d2a` / `rgba(240,240,236,.075)` / `#3e3d39` / `rgba(218,112,44,.36)` / `inset 0 1px 0 rgba(255,255,255,.075)` | Warm hairlines & dark 1px top catchlight |
| **Semantic Status (Flexoki)** | `--tone-success` / `--tone-warning` / `--tone-danger` / `--tone-info` / `--tone-ai` | `#24837b` / `#ad8301` / `#af3029` / `#205ea6` / `#5e409d` | `#3aa99f` / `#d0a215` / `#dc6054` / `#4385be` / `#8b7ec8` | Harmonized ink status colors (zero neon) |
| **Typography & Scale** | `--tone-font-sans` / `--tone-font-mono` / `--tone-ui-font-size` / `--tone-leading-normal` / `--tone-leading-relaxed` | Geist + Tone CJK / Geist Mono / `15px` / `1.65` / `1.75` | Same | Bilingual sans-serif, `400/500/600` weights |
| **Apple Continuous Geometry** | `--tone-radius-sm` / `--tone-radius-md` / `--tone-radius-lg` / `--tone-radius-xl` / `--tone-radius-pill` / `--tone-corner-shape` | `6px` / `10px` / `16px` / `22px` / `9999px` / `superellipse(1.75)` | Same | Single locked Apple G² continuous squircle + 5-step concentric ladder |
| **Shadow-Border & Focus** | `--tone-shadow-border` / `--tone-shadow-xs` / `--tone-shadow-card` / `--tone-shadow-popover` / `--tone-shadow-focus` | Warm ink outline + layered shadow / double-ring focus | Dark top specular + deep elevation / double-ring focus | Crisp depth without heavy black borders |

---

## 3. Anti-Slop Redlines & Copy Discipline

Every screen built with Tone UI MUST enforce these non-negotiable redlines:

1. **Zero Redundant Explanatory Copy**: Never add self-praising hero subtitles, marketing filler cards, or obvious explanatory captions under headings ("Manage your settings here", "A powerful next-gen platform..."). Let hierarchy, concise labels, and direct actions speak.
2. **Zero Hand-Picked Ad-Hoc Colors or Rainbow Spam**: Consume `--tone-*` semantic tokens exclusively. Never hardcode `#0b7fff`, `#09090b`, `#fbfbfc`, pastel gradient fogs, or multi-hue neon glows.
3. **Zero Serif/Songti UI Shortcuts & Zero `Cal Sans`**: Never introduce Songti/Serif fonts or `Cal Sans` into product UI or CJK headings. Stay strictly on `--tone-font-sans` with `400 / 500 / 600` weights and `>= 15px` body readability.
4. **Zero Heavy WebGL2 Glass or Blur-Card Spam**: Reserve `ToneGlass` strictly for floating overlays (headers, docks, popovers, dialogs, command palettes). Keep layout panels crisp opaque neutral (`--tone-bg-surface`).
5. **Zero Layout-Shifting Interactions & Zero `transition-all`**: Use explicit `transition-[background-color,border-color,color,box-shadow,transform]`, keep button loading width-locked, honor `prefers-reduced-motion`, and restrict focus rings strictly to `:focus-visible`.
6. **Concentric & Continuous Geometry Always**: Never nest identical radii inside a padded container (`R_outer = R_inner + pad`), and preserve `round` curvature on pills and avatars while keeping rectangular panels on `--tone-corner-shape`.
