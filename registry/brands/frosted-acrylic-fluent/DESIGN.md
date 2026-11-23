# DESIGN.md — Frosted Acrylic Fluent (`frosted-acrylic-fluent`)

> Clean-room architectural frosted-acrylic aesthetic movement built around **sculpted translucent acrylic panes (`backdrop-filter: blur(22px) saturate(145%)`)**, procedural **SVG micro-noise surface grain (`--acr-noise-texture`) isolated cleanly at `z-index: -1`**, crisp **`1px` specular top-left bevels and reveal-highlight border rims (`--acr-rim-top`, `--acr-rim-reveal`)**, and cool **Daylight Acrylic Mist (`:root`)** / **Twilight Slate Smoked Acrylic (`.dark`)** depth layering — realized inside the fictional **Vero Surface Lab**（微光亚克力工坊）workspace and optical material studio.

---

## 1. Philosophy & Visual Thesis: Architectural Frosted Acrylic with Micro-Noise & Reveal Rims, Distinct from Spatial Headsets & Glossy Desktop Aero

Modern translucent interfaces fail when they treat blur as decoration rather than physical material. Pure Gaussian backdrop blur without surface grain feels slippery and plastic; arbitrary glowing gradients behind text destroy typographic legibility; and oversized rounded bubbles obscure the structural discipline of a precision desktop tool.

**Frosted Acrylic Fluent** anchors digital translucency in real architectural acrylic — sandblasted polymethyl methacrylate (PMMA) panels cut to tight tolerances, backlit gently by cool skylight or twilight architectural slate, where microscopic surface scatter diffuses color cleanly and light grazes crisp `1px` chamfered edges whenever a pointer or keyboard focus approaches.

Within the tactile-optical cluster, Frosted Acrylic Fluent holds a strictly defined architectural territory distinct from adjacent glass and translucent movements:

- **Distinct from Spatial Vision Glass (`spatial-vision-glass`)**: Spatial computing windows float inside pitch obsidian air using generous `28px` concentric squircle corners, detached floating `999px` pill ornament bars, and horizontal grabber capsules. Frosted Acrylic Fluent is grounded in **architectural desktop precision**: crisp `12px` primary panes (`--acr-radius-pane`), `10px` nested layer tiles (`--acr-radius-card`), `8px` controls (`--acr-radius-ctrl`), inline fluent command ribbons with `2px` bottom active indicator bars, and procedural micro-noise grain that gives flat panes unmistakable physical tooth.
- **Distinct from Win7 Aero Glass (`win7-aero-glass`)**: Late-2000s glossy desktop Aero Glass celebrates wet mirror reflections, diagonal white reflection stripes, split-bevel blue button gradients, heavy drop shadows, and glowing ruby window close buttons. Frosted Acrylic Fluent contains **zero wet gloss streaks, zero split plastic gradients, and zero heavy chrome bezels** — its optical character comes from matte acid-etched acrylic diffusion (`3.2%–4.0%` SVG fractal noise) and quiet `1px` specular top-left light edges.
- **Distinct from Aurora Glassmorphism (`aurora-glass`)**: Ambient glassmorphism floats saturated violet, magenta, and cyan pastel blobs behind semi-transparent white cards. Frosted Acrylic Fluent bans rainbow neon wallpaper outright, calibrating its environmental backdrop (`--acr-ambient-backdrop`) strictly in **cool architectural daylight mist (`#ebf0f6`)** and **twilight architectural slate (`#10151c`)** accented by disciplined Fluent Cobalt (`#005a9e` / `#62b8ff`) and Optical Calibration Teal (`#0b6b63` / `#4ce0c6`).
- **Distinct from Porcelain Celadon Glaze (`porcelain-celadon-glaze`) & Stained Glass (`stained-glass-tiffany`)**: Ceramic glazes emphasize warm kiln vitrine sheen and hairline craquelure fissures, while leaded stained glass frames saturated jewel tones inside dark lead mullions. Frosted Acrylic Fluent remains resolutely **cool, mineral-neutral, machined, and architectural** — engineered for sustained desktop focus across multi-pane workspaces, data inspectors, and calibration consoles.

### Five Non-Negotiable Vero Surface Lab Acrylic Laws

1. **Strict Layer Isolation for Micro-Noise & Reveal Overlays (`isolation: isolate` + `z-index: -1`)**: Surface tactility must never compromise ink contrast or intercept pointer events. Every `.acr-pane`, `.acr-layer`, and `.acr-reveal` container establishes a dedicated stacking context via `position: relative; isolation: isolate; overflow: hidden;` so the procedural SVG micro-noise grain (`::before`) and directional reveal sheen (`::after`) always paint strictly beneath foreground content at `z-index: -1` with `pointer-events: none`.
2. **Directional `1px` Specular Bevel + Reveal-Highlight Rim**: Overhead skylight catches the upper and left edges of cut acrylic first. Every translucent plane pairs subtle perimeter framing (`--acr-rim-edge`) with crisp `border-top-color: var(--acr-rim-top)` and `border-left-color: var(--acr-rim-top)` plus interior `inset 1px 1px 0` highlights inside `--acr-shadow-pane`. On hover or keyboard focus, `.acr-reveal` illuminates its perimeter toward `--acr-rim-reveal` and paints a subtle diagonal `--acr-reveal-sheen` without layout jitter.
3. **Four-Plane Architectural Depth Ladder (`Z0` → `Z3`)**: Never flatten translucent panels onto a single undifferentiated plane. Separate the environmental canvas (`Z0`: `--acr-bg` + `--acr-ambient-backdrop`), recessed input/code wells (`Z0-`: `--acr-pane-recessed`), primary frosted acrylic panes (`Z1`: `--acr-pane`, `22px` blur), elevated nested interactive tiles (`Z2`: `--acr-pane-elevated`, `16px` blur), and high-contrast command pills or active selection bars (`Z3`: `--acr-accent-fill` / `--acr-neutral-fill`).
4. **Controlled Cool-Daylight & Twilight-Slate Chroma Discipline**: Let calibrated neutrality carry 90% of every viewport. Reserve Fluent Cobalt (`--acr-accent`) for primary actions, active command indicators, and keyboard focus rings; reserve Optical Teal (`--acr-teal`), Caution Amber (`--acr-amber`), and Alert Crimson (`--acr-crimson`) exclusively for status telemetry, optical budget advisories, and validation alerts.
5. **Mathematically Verified Dual-Polarity Readability (`>= 5.18:1` WCAG 2.1 AA)**: Translucent frosted panes can silently fail contrast checks when background gradients or reveal sheens shift underneath light text. Every ink token (`--acr-ink`, `--acr-ink-sub`, `--acr-ink-muted`), filled action button, hover fill, and alpha-composited soft badge in Vero Surface Lab is mathematically audited across both Cool Daylight Light (`:root`, default) and Twilight Slate Dark (`.dark`) — including worst-case active rows and peak reveal sheen — clearing `5.18:1` everywhere.

---

## 2. Color & Surface Hierarchy: Cool Daylight Acrylic Mist (`:root`) & Twilight Slate Smoked Acrylic (`.dark`)

All color, translucent plane, specular rim, micro-noise, shadow, typography, geometry, and motion tokens are scoped strictly under `--acr-*` in `tokens.css`, declaring explicit `color-scheme: light;` on `:root` (default) and `color-scheme: dark;` on `.dark`. Opaque surface tokens (`--acr-bg`, `--acr-bg-deep`, `--acr-bg-card`, `--acr-bg-surface`, `--acr-bg-active`) provide deterministic fallback references for solid surfaces and theme exporters, while translucent optical layers (`--acr-pane`, `--acr-pane-elevated`, `--acr-pane-recessed`) composite cleanly with `backdrop-filter: blur(var(--acr-blur-pane)) saturate(145%)`.

| Token (`tokens.css`)     | `:root` Cool Daylight Mist (Default)       | `.dark` Twilight Slate Acrylic             | Architectural Optical Role                                         |
| :----------------------- | :----------------------------------------- | :----------------------------------------- | :----------------------------------------------------------------- |
| `--acr-bg`               | `#ebf0f6` (Daylight Acrylic Mist)          | `#10151c` (Twilight Slate Void)            | Z0 root architectural canvas (`.acr-root`)                         |
| `--acr-bg-deep`          | `#dde5ee` (Recessed Slate Well)            | `#0a0e14` (Recessed Carbon Well)           | Depressed telemetry tray & nested divider well                     |
| `--acr-bg-card`          | `#f6f9fc` (Calibrated Acrylic Frost)       | `#19212c` (Smoked Acrylic Slate)           | Opaque Z1 acrylic panel reference & fallback fill                  |
| `--acr-bg-surface`       | `#eef3f8` (Elevated Mist Surface)          | `#212b38` (Elevated Twilight Surface)      | Opaque Z2 nested layer & secondary deck surface                    |
| `--acr-bg-active`        | `#dfe9f4` (Selected Daylight Stratum)      | `#283546` (Selected Twilight Stratum)      | Selected table row, active list entry & pressed band               |
| `--acr-pane`             | `rgba(250, 252, 255, 0.78)`                | `rgba(27, 36, 48, 0.78)`                   | Z1 primary `22px` frosted acrylic window (`.acr-pane`)             |
| `--acr-pane-elevated`    | `rgba(255, 255, 255, 0.88)`                | `rgba(36, 48, 64, 0.84)`                   | Z2 nested elevated interactive tile (`.acr-layer`)                 |
| `--acr-pane-recessed`    | `rgba(221, 229, 238, 0.74)`                | `rgba(12, 17, 24, 0.72)`                   | Recessed text input, search bar & JSON code tray (`.acr-well`)     |
| `--acr-border`           | `#c5d2e0` (Cool Slate Seam)                | `#2c3a4c` (Twilight Structural Seam)       | Standard pane divider, table rule & input perimeter                |
| `--acr-border-strong`    | `#8fa6bf` (Machined Edge Slate)            | `#465b75` (Illuminated Rim Slate)          | Emphasized outlined control & active switch track                  |
| `--acr-border-faint`     | `#d8e2ec` (Fine Hairline Rule)             | `#202b38` (Subtle Interior Rule)           | Internal metric dividers & secondary table row hairlines           |
| `--acr-rim-top`          | `rgba(255, 255, 255, 0.96)`                | `rgba(255, 255, 255, 0.34)`                | Directional `1px` top-left specular skylight rim                   |
| `--acr-rim-edge`         | `rgba(132, 152, 176, 0.42)`                | `rgba(203, 219, 238, 0.16)`                | Ambient outer perimeter edge around frosted acrylic panes          |
| `--acr-rim-reveal`       | `rgba(0, 90, 158, 0.52)`                   | `rgba(98, 184, 255, 0.56)`                 | Hover & focus `1px` Reveal-Highlight illuminated rim               |
| `--acr-noise-texture`    | Inline SVG `feTurbulence` (`0.85` freq)    | Inline SVG `feTurbulence` (`0.85` freq)    | Procedural matte acrylic micro-noise surface grain (`z-index: -1`) |
| `--acr-noise-opacity`    | `0.032`                                    | `0.04`                                     | Calibrated micro-noise intensity preserving crystal ink sharpness  |
| `--acr-reveal-sheen`     | `135deg` white/cobalt specular sweep       | `135deg` ice/sky low-alpha sweep           | Directional hover/focus reveal sheen painted behind content        |
| `--acr-ambient-backdrop` | Cool architectural skylight radial washes  | Deep twilight sky-and-teal radial washes   | Subtle environmental light gradients behind translucent panes      |
| `--acr-shadow-pane`      | Soft daylight lift + `inset 1px 1px` bevel | Deep twilight cast + `inset 1px 1px` bevel | Primary Z1 frosted acrylic elevation & inner rim shadow            |
| `--acr-shadow-tile`      | Crisp tile lift + top specular hairline    | Compact dark tile cast + top hairline      | Secondary Z2 nested acrylic tile elevation shadow                  |
| `--acr-ink`              | `#0f1824` (Deep Slate Obsidian)            | `#f0f5fa` (Crisp Optical Frost White)      | Primary display headlines, numeric metrics & active labels         |
| `--acr-ink-sub`          | `#263547` (Architectural Graphite)         | `#c9d5e3` (Cool Mist Silver)               | Body copy, technical notes, form labels & table values             |
| `--acr-ink-muted`        | `#405166` (AA Cool Slate Mute)             | `#aebfd2` (AA Twilight Silver Mute)        | Units, metadata, timestamps & captions (`>= 5.18:1` peak)          |
| `--acr-neutral-fill`     | `#1b2736` (w/ `#ffffff` ink)               | `#edf3fa` (w/ `#0f151d` ink)               | High-contrast neutral command fill paired with `--acr-on-neutral`  |
| `--acr-on-neutral`       | `#ffffff` (Pure Skylight White)            | `#0f151d` (Deep Carbon Slate)              | Guaranteed high-contrast foreground on `--acr-neutral-fill`        |
| `--acr-accent`           | `#005a9e` (Fluent Cobalt Azure)            | `#62b8ff` (Luminous Reveal Sky)            | Focus-visible outline, 2px active command bar & focus border       |
| `--acr-accent-text`      | `#004e8c` (AA Deep Fluent Cobalt)          | `#85c9ff` (AA Luminous Reveal Sky)         | Readable accent links, active tab labels & cobalt soft badges      |
| `--acr-accent-fill`      | `#005a9e` (w/ `#ffffff` ink)               | `#62b8ff` (w/ `#09131e` ink)               | Primary CTA button fill paired with `--acr-on-accent`              |
| `--acr-accent-hover`     | `#00477d` (Deepened Cobalt Hover)          | `#82c8ff` (Brightened Sky Hover)           | Interactive hover state for primary cobalt/sky CTAs (`>= 9.56:1`)  |
| `--acr-on-accent`        | `#ffffff` (Pure Skylight White)            | `#09131e` (Deep Twilight Ink)              | Guaranteed high-contrast ink on `--acr-accent-fill`                |
| `--acr-accent-soft`      | `rgba(0, 90, 158, 0.1)`                    | `rgba(98, 184, 255, 0.14)`                 | Translucent cobalt/sky badge wash (`>= 5.35:1` composited)         |
| `--acr-teal`             | `#0b6b63` (Optical Calibration Teal)       | `#4ce0c6` (Luminous Frost Teal)            | Nominal optical lock indicator & verification dot                  |
| `--acr-teal-text`        | `#085c55` (AA Deep Calibration Teal)       | `#72ebd6` (AA Luminous Frost Teal)         | Verified surface badges, passkey confirmation & healthy metrics    |
| `--acr-teal-fill`        | `#0b6b63` (w/ `#ffffff` ink)               | `#4ce0c6` (w/ `#081513` ink)               | Positive confirmation fill paired with `--acr-on-teal`             |
| `--acr-teal-soft`        | `rgba(11, 107, 99, 0.1)`                   | `rgba(76, 224, 198, 0.14)`                 | Translucent teal verification badge wash                           |
| `--acr-amber`            | `#8a4b00` (Architectural Caution Ochre)    | `#f5b958` (Warm Twilight Amber)            | Blur-budget warning border & telemetry caution indicator           |
| `--acr-amber-text`       | `#753f00` (AA Deep Caution Ochre)          | `#f9cc80` (AA Warm Twilight Amber)         | Caution labels, GPU blur advisories & amber soft badges            |
| `--acr-amber-fill`       | `#8a4b00` (w/ `#ffffff` ink)               | `#f5b958` (w/ `#171005` ink)               | Advisory action fill paired with `--acr-on-amber`                  |
| `--acr-amber-soft`       | `rgba(138, 75, 0, 0.1)`                    | `rgba(245, 185, 88, 0.14)`                 | Translucent amber advisory pill interior                           |
| `--acr-crimson`          | `#a81c28` (Fluent Alert Crimson)           | `#ff8590` (Luminous Coral Crimson)         | Invalid key rim & destructive action border                        |
| `--acr-crimson-text`     | `#941621` (AA Deep Alert Crimson)          | `#ffa3ac` (AA Luminous Coral Ink)          | Accessible `role="alert"` diagnostic copy & critical badges        |
| `--acr-crimson-fill`     | `#a81c28` (w/ `#ffffff` ink)               | `#ff8590` (w/ `#1c080b` ink)               | Destructive reset / revoke CTA paired with `--acr-on-crimson`      |
| `--acr-crimson-soft`     | `rgba(168, 28, 40, 0.1)`                   | `rgba(255, 133, 144, 0.14)`                | Translucent crimson alert badge wash                               |

### Surface Layering & Material Pairing Rules

- **Canvas-to-Well Elevation Contract**: Mount primary shell containers in `.acr-pane` (`--acr-pane`, `22px` blur + `z-index: -1` SVG micro-noise) directly above `.acr-root` (`--acr-bg` + `--acr-ambient-backdrop`). Group interactive sub-cards inside `.acr-layer` (`--acr-pane-elevated`, `16px` blur). Carve search fields, segmented tab wells, CLI snippets, and live JSON previews downward into `.acr-well` (`--acr-pane-recessed`) so recessed controls immediately separate from floating acrylic glass.
- **Top-Left Specular Priority**: Keep bottom and right edges subtle (`--acr-rim-edge`) while illuminating top and left edges (`--acr-rim-top`). When a tile is hovered or focused via `.acr-reveal`, brighten the border toward `--acr-rim-reveal` so users feel light glancing off machined acrylic rather than seeing loud neon glow boxes.
- **Strict Separation of Structural vs. Readable Tokens**: Bind text exclusively to `--acr-ink`, `--acr-ink-sub`, `--acr-ink-muted`, `--acr-accent-text`, `--acr-teal-text`, `--acr-amber-text`, `--acr-crimson-text`, and `--acr-on-*`. Never render small copy using translucent rim tokens (`--acr-rim-top`, `--acr-rim-edge`, `--acr-rim-reveal`) or `--acr-noise-texture`.

---

## 3. Typography & CJK Discipline: Plus Jakarta Sans × IBM Plex Sans × JetBrains Mono

Micro-noise acrylic translucency introduces subtle luminance texture behind glyph stems. To keep bilingual Chinese and English interfaces razor-sharp at every zoom level, **Frosted Acrylic Fluent** pairs structured geometric-humanist sans-serifs with engineered monospace telemetry and explicit Simplified Chinese system and web fallbacks (`"PingFang SC", "Noto Sans SC", "Hiragino Sans GB"`):

- **Architectural Display (`--acr-font-display`)**: `"Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` (`.acr-display`). Balanced geometric bowls and clean horizontal terminals echo `12px` acrylic panes and `1px` specular bevels without soft toy-like inflation.
- **Precision Fluent Interface Sans (`--acr-font-ui`)**: `"IBM Plex Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`. Crisp stroke modulation and generous open counters keep labels, table cells, validation diagnostics, and toggle descriptions crisp over frosted acrylic grain in both daylight mist and twilight slate.
- **Optical Material Telemetry Mono (`--acr-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` (`.acr-mono`, `font-variant-numeric: tabular-nums`). Locks Gaussian blur radii (`22 px`), grain opacity (`3.2%`), luminance ratios (`15.58:1`), backdrop saturation (`145%`), and workspace keys (`VRO-4820-ACRYLIC`) into perfectly aligned tabular columns.

| Typographic Role              | Font Variable                       | Size / Leading                            | Weight    | Bilingual CJK & Frosted Surface Guidance                                         |
| :---------------------------- | :---------------------------------- | :---------------------------------------- | :-------- | :------------------------------------------------------------------------------- |
| **Studio Stage Hero H1**      | `--acr-font-display`                | `clamp(1.75rem, 3.8vw, 2.75rem)` / `1.12` | `600–700` | Tight `-0.018em` Latin tracking; natural `0` tracking & `1.18` leading for CJK   |
| **Acrylic Pane Header H2**    | `--acr-font-display`                | `19px–24px` / `1.24`                      | `600–700` | Pair above with uppercase `--acr-font-mono` layer eyebrow (`Z1 · ACRYLIC`)       |
| **Layer Tile Title H3**       | `--acr-font-display`                | `15px–17px` / `1.3`                       | `600`     | Concise 1–2 line titles; never drop below `500` weight over frosted grain        |
| **Fluent Body & Notes**       | `--acr-font-ui`                     | `13px–14.5px` / `1.65`                    | `400–500` | Cap long prose near `56ch`; enforce `min-w-0` on parent flex/grid columns        |
| **Optical Telemetry Readout** | `--acr-font-mono`                   | `11.5px–14px` / `1.5`                     | `500–600` | Strict `tabular-nums`; wrap specs & JSON previews in `.acr-well overflow-x-auto` |
| **Command Ribbon & Badges**   | `--acr-font-ui` / `--acr-font-mono` | `11px–12px` / `1.25`                      | `600`     | Compact `6px` badge radius or `8px` fluent command items; zero text opacity      |

### Bilingual Architectural CJK Guardrails

1. **Never Use Hairline Weights (`100`–`300`) on Acrylic**: Sub-pixel anti-aliasing against a `22px` blurred backdrop + `3.2%` micro-noise grain erodes ultralight strokes, especially on dense Simplified Chinese characters (`微光亚克力`, `漫反射棱边`, `折射率`). Enforce `>= 400` for body copy, `>= 500` for small captions, and `>= 600` for headings and command labels.
2. **Scope Wide Letter-Spacing Strictly to Latin Eyebrows**: Apply `tracking-[0.1em]`–`tracking-[0.12em]` exclusively to short uppercase Latin telemetry labels (`VERO SURFACE LAB`, `Z1 · 22PX FROST`, `REVEAL RIM`), keeping Chinese labels at neutral letter-spacing for natural visual cohesion.
3. **Zero Text-Opacity Attenuation**: Never dim readable labels with `opacity-70` or `opacity-85` over translucent panes. Always step down hierarchy explicitly through `--acr-ink` → `--acr-ink-sub` → `--acr-ink-muted` so contrast remains mathematically deterministic across both polarities.

---

## 4. Layout Rhythm, Architectural Pane Proportions & `390px` Mobile Safety

Vero Surface Lab layouts translate the crisp composure of an architectural drafting table and precision desktop workspace into responsive grids that maintain tight visual geometry from wide studio displays down to `390px` mobile screens:

1. **Centered Architectural Shell (`max-w-[1160px]`)**: Every scene mounts `.acr-root min-h-full w-full overflow-x-hidden` wrapping `mx-auto max-w-[1160px] px-4 py-6 sm:px-8 sm:py-9` with disciplined `space-y-5` or `space-y-6` vertical cadence.
2. **Asymmetric 12-Column Desktop Composition**: Wide layouts (`lg:grid-cols-12 gap-5` or `gap-6`) pair `7:5` or `8:4` divisions — primary frosted acrylic stages, searchable layer tables, and optical calibration sliders on the left, balanced against live Z0–Z3 elevation visualizers, material detail cards, and studio review streams on the right. Below `1024px`, all grids collapse seamlessly to single-column stacking.
3. **Disciplined Fluent Radius Hierarchy**:
   - Primary frosted acrylic panes (`.acr-pane`): `--acr-radius-pane` (`12px`)
   - Nested interactive layer tiles (`.acr-layer`): `--acr-radius-card` (`10px`)
   - Controls, buttons, inputs, recessed wells (`.acr-well`), and command items: `--acr-radius-ctrl` (`8px`)
   - Status indicator dots and switch tracks: `--acr-radius-pill` (`999px`)
   - Never mix `28px` headset bubbles or `0px` raw brutalist rectangles inside the same acrylic shell.
4. **Fluent `2px` Active Indicator Bar Signature**: Active command-strip items, selected tabs, and highlighted reveal tiles mark selection with a razor-sharp `2px` bar in `--acr-accent` (`#005a9e` Light / `#62b8ff` Dark) anchored along the bottom or left edge — providing immediate architectural wayfinding without thick neon outlines.
5. **`390px` & `540px` Mobile Zero-Overflow Checklist**:
   - Every scene root enforces `min-h-full w-full overflow-x-hidden`.
   - Every flex/grid container and child panel carries `min-w-0` so long material codes, Chinese/English spec strings, and JSON keys never stretch document width.
   - Multi-column tables (`examples/workspace.tsx`) wrap `<table className="w-full min-w-[560px] ...">` inside an explicit `<div className="overflow-x-auto">`.
   - Optical telemetry readouts and JSON calibration exports (`examples/auth-and-settings.tsx`) always live inside `.acr-well overflow-x-auto`.
   - Command ribbons (`<AcrCommandStrip>`), `<AcrTabs>`, filter bars, and CTA groups all use `flex-wrap` so controls reflow neatly at `390px`.

---

## 5. Component Rules, 7-State Boundaries & Reveal Motion

### Canonical Frosted Acrylic Primitives (`primitives.tsx`)

- `<AcrPrismMark>`: Clean-room geometric layered acrylic SVG mark referencing only `--acr-pane-elevated`, `--acr-accent-soft`, `--acr-accent`, `--acr-rim-top`, and `--acr-ink`.
- `<AcrAcrylicPane>`: Primary Z1 frosted acrylic shell (`.acr-pane .acr-pane-reveal`) featuring `isolation: isolate`, procedural micro-noise grain (`::before` at `z-index: -1`), crisp `1px` top-left specular bevel (`--acr-rim-top`), and optional header eyebrow/title/actions slot.
- `<AcrRevealTile>`: Interactive Z2 acrylic layer tile (`.acr-layer .acr-reveal`) illuminating a directional `1px` reveal border (`--acr-rim-reveal`) and isolated diagonal sheen (`::after` at `z-index: -1`) on hover/focus, with a crisp `2px` left or top active accent indicator when selected.
- `<AcrCommandStrip>`: Compact architectural fluent toolbar combining translucent acrylic framing with tactile icon-plus-label command buttons and a crisp `2px` bottom `--acr-accent` active indicator bar.
- `<AcrButton>`, `<AcrBadge>`, `<AcrInput>`, `<AcrToggle>`, `<AcrTabs>`, `<AcrIcon>`, `<AcrSpinner>`: Complete 7-state accessible control suite supporting `focus-visible`, `aria-busy`, `aria-invalid`, `role="alert"`, `role="switch"`, and `role="tablist"`.

### Strict 7-State Interactive Contract

| Control State        | Visual & Accessibility Implementation                                                                                                                                                                                                      |
| :------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Default**          | Primary buttons render in `--acr-accent-fill` + `--acr-on-accent`; neutral commands use `--acr-neutral-fill` + `--acr-on-neutral`; frosted acrylic buttons sit on `--acr-pane-elevated` with `--acr-rim-edge` + `--acr-rim-top` bevels.    |
| **Hover**            | Fast `130ms` (`--acr-dur-reveal`) fluent transition (`--acr-ease-fluent`) shifting primary fills to `--acr-accent-hover`, illuminating `.acr-reveal` borders to `--acr-rim-reveal`, and lifting table rows smoothly to `--acr-bg-surface`. |
| **Focus-Visible**    | Mandatory crisp `2px` solid ring (`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)]`) plus reveal sheen illumination for keyboard navigators.                                              |
| **Active / Pressed** | Subtle architectural detent (`active:scale-[0.985]`) delivering tactile confirmation without springy overshoot.                                                                                                                            |
| **Selected**         | Active command strip & tab buttons display a crisp `2px` `--acr-accent` bar with `--acr-accent-text` on `--acr-accent-soft`; selected table rows anchor cleanly on `--acr-bg-active`.                                                      |
| **Loading**          | `<AcrButton loading />` disables interaction, sets `aria-busy="true"`, and renders the inline rotating `<AcrSpinner>` (`.acr-ring-spin`) beside action copy.                                                                               |
| **Disabled & Error** | Disabled controls step cleanly to `opacity-45` with `cursor-not-allowed`; invalid `<AcrInput>` shifts its border to `--acr-crimson`, declares `aria-invalid="true"`, and announces a `role="alert"` diagnostic in `--acr-crimson-text`.    |

### Architectural Reveal Motion Doctrine

- **Primary Curve**: `cubic-bezier(0.16, 1, 0.3, 1)` (`--acr-ease-fluent`) — rapid, decisive initial response followed by calm zero-overshoot architectural settling.
- **Prefixed Keyframes**:
  - `acr-pane-reveal` (`--acr-dur-enter: 320ms`): understated `6px` vertical settle when frosted panes mount.
  - `acr-pulse-halo` (`--acr-dur-breath: 4.2s`): quiet luminance pulse reserved strictly for live `6px` status indicator dots.
  - `acr-ring-spin` (`0.95s`): linear rotation for `<AcrSpinner>` during optical profile synchronization.
- **Reduced-Motion Compliance**: `@media (prefers-reduced-motion: reduce)` immediately collapses `.acr-root`, `.acr-reveal`, `.acr-reveal::after`, `.acr-transition`, and all three `acr-*` animations to `0.01ms` and single iteration.

---

## 6. WCAG 2.1 AA Contrast Matrix & Dual-Polarity Verification

Both polarities — **Cool Daylight Acrylic Mist (`:root`, default)** and **Twilight Slate Smoked Acrylic (`.dark`)** — have been mathematically audited across EVERY elevation surface (`--acr-bg`, `--acr-bg-deep`, `--acr-bg-card`, `--acr-bg-surface`, `--acr-bg-active`), alpha-composited translucent frosted planes (`--acr-pane`, `--acr-pane-elevated`, `--acr-pane-recessed`), worst-case peak reveal sheen (`8%` white overlay on `--acr-bg-active`), and every alpha-composited soft badge:

| Pairing                                                                 | `:root` Cool Daylight Mist Ratio               | `.dark` Twilight Slate Ratio                   | Status     |
| :---------------------------------------------------------------------- | :--------------------------------------------- | :--------------------------------------------- | :--------- |
| Primary Ink (`--acr-ink`) on Canvas (`--acr-bg`)                        | `#0f1824` on `#ebf0f6` → **15.58:1**           | `#f0f5fa` on `#10151c` → **16.71:1**           | Pass (AAA) |
| Primary Ink (`--acr-ink`) on Active Row (`--acr-bg-active`)             | `#0f1824` on `#dfe9f4` → **14.53:1**           | `#f0f5fa` on `#283546` → **11.34:1**           | Pass (AAA) |
| Secondary Ink (`--acr-ink-sub`) on Active Row (`--acr-bg-active`)       | `#263547` on `#dfe9f4` → **10.16:1**           | `#c9d5e3` on `#283546` → **8.36:1**            | Pass (AAA) |
| Muted Ink (`--acr-ink-muted`) on Active Row (`--acr-bg-active`)         | `#405166` on `#dfe9f4` → **6.61:1**            | `#aebfd2` on `#283546` → **6.63:1**            | Pass (AA+) |
| Muted Ink (`--acr-ink-muted`) on Deep / Peak Reveal Sheen               | `#405166` on `#dde5ee` → **6.38:1**            | `#aebfd2` on peak reveal → **5.18:1**          | Pass (AA+) |
| Primary CTA (`--acr-on-accent` on `--acr-accent-fill`)                  | `#ffffff` on `#005a9e` → **7.10:1**            | `#09131e` on `#62b8ff` → **8.74:1**            | Pass (AAA) |
| Primary Hover CTA (`--acr-on-accent` on `--acr-accent-hover`)           | `#ffffff` on `#00477d` → **9.56:1**            | `#09131e` on `#82c8ff` → **10.37:1**           | Pass (AAA) |
| Neutral Command (`--acr-on-neutral` on `--acr-neutral-fill`)            | `#ffffff` on `#1b2736` → **15.11:1**           | `#0f151d` on `#edf3fa` → **16.42:1**           | Pass (AAA) |
| Accent Soft Badge (`--acr-accent-text` on `--acr-accent-soft` / active) | `#004e8c` on `10%` over `#dfe9f4` → **5.99:1** | `#85c9ff` on `14%` over `#283546` → **5.35:1** | Pass (AA+) |
| Teal Soft Badge (`--acr-teal-text` on `--acr-teal-soft` / active)       | `#085c55` on `10%` over `#dfe9f4` → **5.58:1** | `#72ebd6` on `14%` over `#283546` → **6.30:1** | Pass (AA+) |
| Amber Soft Badge (`--acr-amber-text` on `--acr-amber-soft` / active)    | `#753f00` on `10%` over `#dfe9f4` → **6.02:1** | `#f9cc80` on `14%` over `#283546` → **6.19:1** | Pass (AA+) |
| Crimson Alert (`--acr-crimson-text` on `--acr-crimson-soft` / active)   | `#941621` on `10%` over `#dfe9f4` → **6.05:1** | `#ffa3ac` on `14%` over `#283546` → **5.24:1** | Pass (AA+) |

### Polarity Separation Guarantee

- Cool Daylight Acrylic Mist (`#ebf0f6`, relative luminance `L = 0.867`) vs. Twilight Slate Smoked Acrylic (`#10151c`, relative luminance `L = 0.008`) establishes a clean **`0.859` luminance separation**, ensuring immediate clarity across sunlit studios and evening editing suites.
- Every scene and primitive binds colors strictly through `var(--acr-*)` custom properties with zero hardcoded light-only or dark-only utility classes or hex literals.

---

## 7. Anti-Slop Redlines & Architectural Acrylic Guardrails

Avoid these seven failure modes that collapse **Frosted Acrylic Fluent** into muddy glassmorphism templates or illegible blur soup:

1. **NO Unisolated Micro-Noise or Sheen Pseudo-Elements**: Never paint `::before` noise textures or `::after` reveal gradients without `isolation: isolate` on the parent and `z-index: -1; pointer-events: none;` on the pseudo-element. Overlays sitting above foreground text cloud ink contrast and block click events.
2. **NO Rainbow Aurora Blobs Behind Frosted Panes**: Never place bright neon pink, violet, or lime radial blobs behind `--acr-pane`. Acrylic translucency should sample cool architectural daylight (`--acr-ambient-backdrop`) or quiet twilight slate, never carnival gradients.
3. **NO Heavy Wet-Plastic Bevel Gradients or Mirror Streaks**: Do not paint 45-degree glossy reflection bands or chunky `3px` metallic window chrome over acrylic tiles. Specular optics in Frosted Acrylic Fluent stay razor-thin (`1px` `--acr-rim-top` + `1px` `--acr-rim-reveal`).
4. **NO Oversized `28px–36px` Bubble Geometry on Desktop Panes**: Keep panes crisp at `12px` (`--acr-radius-pane`), tiles at `10px` (`--acr-radius-card`), and controls at `8px` (`--acr-radius-ctrl`). Inflated pill cards blur the boundary between architectural acrylic and spatial headset interfaces.
5. **NO Unverified Low-Opacity Text Over Translucent Frost**: Never render labels with `opacity-50` or low-alpha gray hexes over `rgba(...)` panes. Bind every text string to `--acr-ink`, `--acr-ink-sub`, `--acr-ink-muted`, or `--acr-*-text` so contrast stays `>= 5.18:1` even at peak hover sheen.
6. **NO Clipped Tables or Horizontal Document Overflow at `390px`**: Every layer specification table, optical formula strip, and JSON calibration preview must live inside `min-w-0` + `overflow-x-auto` containers while the scene root enforces `overflow-x-hidden`.
7. **NO Unprefixed CSS Keyframes or Redundant `@import` Statements**: Keep every CSS variable under `--acr-*`, every utility class under `.acr-*`, every keyframe under `acr-*`, and load web fonts strictly via `brand.json` (`fontImportUrls`) with zero `@import url(...)` rules in `tokens.css`.
