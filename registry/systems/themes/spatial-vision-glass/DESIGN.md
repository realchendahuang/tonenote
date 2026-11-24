# DESIGN.md — Spatial Vision Glass (`spatial-vision-glass`)

> Clean-room spatial computing frosted glass design movement built around **neutral multi-plane `24px` frosted glass architecture (`backdrop-filter: blur(24px) saturate(135%)`)**, crisp `1px` top-left specular light rims (`--vsn-rim-top`), detached floating bottom pill ornament bars (`<VsnOrnamentBar>`), floating window grabber capsules, and serene gaze-focus specular luminance (`--vsn-gaze-glow`) — realized inside the fictional **Lumina Spatial Studio**（穹境空间工作室）dual-polarity spatial environment across **Deep Atmospheric Obsidian-Glass Dark (`.dark`)** and **Airy Daylight-Mist Light (`:root`)**.

---

## 1. Philosophy & Visual Thesis: Neutral Spatial Frosted Glass Architecture, Distinct from Rainbow Aurora & Glossy Desktop Aero

**Spatial Vision Glass** codifies the calm optical discipline of contemporary spatial computing interfaces — floating windows suspended in physical space that adapt gracefully to real ambient light rather than shouting over the room with neon gradients or heavy opaque chrome.

Within the optical glass family, Spatial Vision Glass occupies an unmistakable architectural niche strictly separate from neighboring glass aesthetics:

- **Distinct from Aurora Glassmorphism (`aurora-glass`)**: Aurora Glass relies on vibrant, slow-drifting violet, cyan, and magenta atmospheric mesh blobs glowing beneath panels. Spatial Vision Glass intentionally eliminates rainbow wallpaper and chroma-saturated gradients. Its backdrop (`--vsn-bg` + `--vsn-ambient-room`) behaves like a serene architectural room — quiet smoked obsidian air in dark mode (`#0e1217`) and diffused daylight architectural mist in light mode (`#e6ecf2`) — letting pure optical translucency, rim geometry, and luminance establish depth.
- **Distinct from Win7 Aero Glass (`win7-aero-glass`)**: 2009 desktop Aero Glass uses crisp `6px` rectangular borders, diagonal glossy light streaks, split-bevel blue gradients, glowing ruby-red close buttons, and dark docked taskbars. Spatial Vision Glass uses generous **concentric capsule and squircle geometry** (`28px` floating windows, `20px` nested platters, `14px` recessed wells, `999px` floating ornaments), **matte `24px` optical frosting** instead of wet specular plastic, and **detached bottom pill ornament bars** floating beneath the primary window with a minimal spatial grabber bar.
- **Distinct from Flat Mobile OS Chrome**: Rather than framing content with opaque edge-to-edge navigation bars or heavy black dividers, Spatial Vision Glass organizes information across **four calibrated Z-planes (`Z0` → `Z3`)**: the quiet environmental room (`Z0`), the primary `24px` frosted window (`Z1`), elevated nested platters (`Z2`), and detached floating pill ornaments or monochrome active capsules (`Z3`).

### Five Non-Negotiable Spatial Vision Glass Laws

1. **Luminance-First Hierarchy Over Chromatic Saturation**: In a spatial computing environment, brightness and frosted opacity — not neon rainbow accents — direct the eye. Primary active pills and selected navigation items default to high-contrast monochrome luminance (`--vsn-neutral-fill` with `--vsn-on-neutral`), reserving Optical Ice Azure (`--vsn-accent`), Spatial Calibration Jade (`--vsn-jade`), Proximity Amber (`--vsn-amber`), and Alert Crimson (`--vsn-crimson`) strictly for focused intent, live telemetry, and validation states.
2. **Directional `1px` Top-Left Specular Rim Lighting**: Glass suspended under overhead architectural light catches illumination along its top and left bevels before softening around the bottom-right perimeter. Every `.vsn-glass-window`, `.vsn-glass-platter`, and `.vsn-ornament-bar` pairs `--vsn-rim-edge` with brighter `border-top-color: var(--vsn-rim-top)` and `border-left-color: var(--vsn-rim-top)` plus an interior `inset 1px 1px 0` specular hairline inside `--vsn-shadow-window` and `--vsn-shadow-ornament`.
3. **Detached Floating Bottom Pill Ornaments & Window Grabber**: Navigation bars, media transport strips, and spatial tool selectors should never crowd the inner frame of a floating glass window. Detach them as a `999px` capsule (`.vsn-ornament-bar` / `<VsnOrnamentBar>`) floating with breathing space beneath the main frosted glass pane, accompanied by a serene horizontal window grabber bar (`--vsn-grabber-bg`) indicating spatial drag affordance.
4. **Serene Gaze-Focus Specular Glow (Zero Jarring Scale Jumps)**: Eye-tracked spatial controls acknowledge attention quietly. Hovering or focusing a `.vsn-gaze-focus` platter illuminates a localized top-down radial light sheen (`--vsn-gaze-glow`) and crisp rim elevation (`--vsn-rim-strong`) over `150ms` (`--vsn-dur-gaze`) without bouncing, tilting aggressively, or shifting sibling layout metrics.
5. **Dual-Polarity Environmental Consistency**: Spatial optics must survive sunlit white concrete studios as gracefully as dimly lit evening screening rooms. Switching between `.dark` (Deep Atmospheric Obsidian-Glass) and `:root` (Airy Daylight-Mist) preserves the exact concentric geometry, `24px` blur depth, and `1px` specular edge logic while keeping every single rendered ink and badge above `5.05:1` WCAG 2.1 AA contrast.

---

## 2. Color & Surface Hierarchy: Deep Atmospheric Obsidian-Glass (`.dark`) & Airy Daylight-Mist (`:root`)

All design tokens live exclusively under the `--vsn-*` namespace in `tokens.css`, paired with explicit `color-scheme: dark;` on `.dark` (default) and `color-scheme: light;` on `:root`. Opaque surface tokens (`--vsn-bg`, `--vsn-bg-deep`, `--vsn-bg-card`, `--vsn-bg-surface`, `--vsn-bg-elevated`) provide deterministic reference values for high-contrast themes and solid fallback contexts, while translucent optical layers (`--vsn-glass`, `--vsn-glass-elevated`, `--vsn-glass-pill`, `--vsn-glass-recessed`) composite smoothly atop `--vsn-ambient-room` via `backdrop-filter: blur(var(--vsn-blur-panel)) saturate(135%)`.

| Token (`tokens.css`)   | `.dark` Obsidian Glass (Default) | `:root` Daylight Mist           | Spatial Optical Role                                             |
| :--------------------- | :------------------------------- | :------------------------------ | :--------------------------------------------------------------- |
| `--vsn-bg`             | `#0e1217` (Obsidian Void)        | `#e6ecf2` (Daylight Mist)       | Z0 primary spatial canvas (`.vsn-root`)                          |
| `--vsn-bg-deep`        | `#090c10` (Deep Shadow Bay)      | `#dae2eb` (Cool Mist Well)      | Recessed passthrough bay & depressed divider well                |
| `--vsn-bg-card`        | `#1a2029` (Calibrated Smoke)     | `#f3f6fa` (Calibrated Frost)    | Opaque Z1 surface reference & fallback card fill                 |
| `--vsn-bg-surface`     | `#222934` (Elevated Slate)       | `#edf1f7` (Secondary Frost)     | Opaque Z2 nested platter reference surface                       |
| `--vsn-bg-elevated`    | `#2b3442` (Active Lift Plane)    | `#ffffff` (Pure Specular)       | Highest elevation popover, active track & lift tier              |
| `--vsn-glass`          | `rgba(30, 36, 46, 0.72)`         | `rgba(255, 255, 255, 0.72)`     | Z1 primary `24px` frosted window (`.vsn-glass-window`)           |
| `--vsn-glass-elevated` | `rgba(42, 50, 62, 0.7)`          | `rgba(255, 255, 255, 0.84)`     | Z2 nested interactive glass platter (`.vsn-glass-platter`)       |
| `--vsn-glass-pill`     | `rgba(42, 50, 62, 0.82)`         | `rgba(248, 251, 255, 0.88)`     | Z3 detached floating bottom pill ornament (`.vsn-ornament-bar`)  |
| `--vsn-glass-recessed` | `rgba(14, 18, 24, 0.64)`         | `rgba(218, 226, 235, 0.74)`     | Recessed search input, toggle track & code readout tray          |
| `--vsn-rim-top`        | `rgba(255, 255, 255, 0.44)`      | `rgba(255, 255, 255, 0.96)`     | Directional `1px` top-left specular glass edge highlight         |
| `--vsn-rim-edge`       | `rgba(255, 255, 255, 0.16)`      | `rgba(148, 163, 184, 0.42)`     | Ambient outer glass perimeter hairline & table rules             |
| `--vsn-rim-strong`     | `rgba(255, 255, 255, 0.28)`      | `rgba(100, 116, 139, 0.56)`     | Gaze-hovered platter edge & active input perimeter               |
| `--vsn-grabber-bg`     | `rgba(226, 232, 240, 0.48)`      | `rgba(71, 85, 105, 0.42)`       | Detached horizontal spatial window drag grabber pill             |
| `--vsn-ink`            | `#f5f7fa` (Optical White)        | `#0f1722` (Obsidian Ink)        | Primary display titles, metric readouts & active labels          |
| `--vsn-ink-sub`        | `#d0d8e2` (Silver Mist)          | `#2b3847` (Architectural Slate) | Secondary body descriptions, room notes & form labels            |
| `--vsn-ink-muted`      | `#b6c2d2` (AA Frost Mute)        | `#435263` (AA Mist Slate)       | Distance units, table metadata, helper captions (`>=5.31:1`)     |
| `--vsn-neutral-fill`   | `#f0f4f8` (w/ `#0e1217` ink)     | `#1c2633` (w/ `#ffffff` ink)    | Luminance-first active ornament pill (`--vsn-on-neutral`)        |
| `--vsn-accent`         | `#8cc4ff` (Ice Azure Rim)        | `#1d5fa6` (Sapphire Rim)        | Focus-visible ring, active slider track & spatial focus rim      |
| `--vsn-accent-text`    | `#9eceff` (AA Ice Azure)         | `#144b87` (AA Deep Sapphire)    | Readable links, spatial tags & calibration telemetry             |
| `--vsn-accent-fill`    | `#8cc4ff` (w/ `#0b1118` ink)     | `#144b87` (w/ `#ffffff` ink)    | High-emphasis optical action pill (`--vsn-on-accent`)            |
| `--vsn-accent-soft`    | `rgba(140, 196, 255, 0.14)`      | `rgba(20, 75, 135, 0.11)`       | Translucent sapphire badge & acoustic zone wash                  |
| `--vsn-jade`           | `#5ee2b4` (Calibration Jade)     | `#14755b` (Studio Jade)         | Nominal optical tracking ring & status dot                       |
| `--vsn-jade-text`      | `#7cebc4` (AA Frost Jade)        | `#0d5e48` (AA Deep Jade)        | Verified sensor locks, active passkey & healthy telemetry        |
| `--vsn-jade-fill`      | `#5ee2b4` (w/ `#0b1118` ink)     | `#0d5e48` (w/ `#ffffff` ink)    | Confirmed spatial lock button (`--vsn-on-jade`)                  |
| `--vsn-jade-soft`      | `rgba(94, 226, 180, 0.14)`       | `rgba(13, 94, 72, 0.11)`        | Nominal tracking pill wash                                       |
| `--vsn-amber`          | `#f5be64` (Warm Optical Amber)   | `#9a5408` (Studio Ochre)        | Proximity caution border & acoustic ceiling warning              |
| `--vsn-amber-text`     | `#f8cb7d` (AA Warm Amber)        | `#7c4204` (AA Deep Ochre)       | Low-light advisory & distance threshold label                    |
| `--vsn-amber-fill`     | `#f5be64` (w/ `#0b1118` ink)     | `#7c4204` (w/ `#ffffff` ink)    | Caution override CTA (`--vsn-on-amber`)                          |
| `--vsn-amber-soft`     | `rgba(245, 190, 100, 0.14)`      | `rgba(124, 66, 4, 0.11)`        | Advisory badge fill                                              |
| `--vsn-crimson`        | `#ff8089` (Optical Crimson)      | `#bd2833` (Studio Crimson)      | Invalid passkey rim & tracking boundary alert                    |
| `--vsn-crimson-text`   | `#ff9da4` (AA Soft Crimson)      | `#9b1c26` (AA Deep Crimson)     | Validation `role="alert"` copy & boundary redlines               |
| `--vsn-crimson-fill`   | `#ff8089` (w/ `#0b1118` ink)     | `#9b1c26` (w/ `#ffffff` ink)    | Destructive reset / emergency recenter fill (`--vsn-on-crimson`) |
| `--vsn-crimson-soft`   | `rgba(255, 128, 137, 0.14)`      | `rgba(155, 28, 38, 0.11)`       | Alert badge wash                                                 |

### Optical Layering & Glass Pairing Rules

- **Z0 → Z1 → Z2 → Z3 Depth Progression**: Place `.vsn-glass-window` (`--vsn-glass`, `24px` blur) directly over `.vsn-root` (`--vsn-bg` + `--vsn-ambient-room`). Nest interactive platters inside `.vsn-glass-platter` (`--vsn-glass-elevated`) and sink editable inputs, filter rails, and JSON calibration viewers into `.vsn-glass-recessed` (`--vsn-glass-recessed`). Float navigation and media decks outside the main container inside `.vsn-ornament-bar` (`--vsn-glass-pill`, `28px` blur).
- **Specular vs. Ambient Hairlines**: Never apply uniform heavy dark borders around translucent panels. Use `--vsn-rim-edge` on all four sides and elevate only top and left edges to `--vsn-rim-top` so panels feel cut from real optical crystal catching overhead light.
- **Decorative Optical Tokens**: `--vsn-gaze-glow`, `--vsn-ambient-room`, `--vsn-shadow-window`, `--vsn-shadow-ornament`, and `--vsn-grabber-bg` are strictly structural lighting layers; never bind them to readable foreground text.

---

## 3. Typography & CJK Discipline: Plus Jakarta Sans × Inter × JetBrains Mono

Translucent `24px` frosted glass lowers micro-contrast behind letterforms whenever a user shifts their gaze across varying room textures. Spatial Vision Glass therefore demands **wide-aperture humanist and geometric sans-serifs paired with clean Simplified Chinese fallbacks (`"PingFang SC", "Noto Sans SC", "Hiragino Sans GB"`)** — avoiding thin hairline weights (`300` or lower) and delicate high-contrast serifs that break apart on frosted glass.

- **Spatial Display (`--vsn-font-display`)**: `"Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` (`.vsn-display`) — smooth circular bowls echo concentric `28px` glass window corners and `999px` pill ornaments while staying crisp at `600–700` weight.
- **Optical UI Sans (`--vsn-font-ui`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — generous x-height and open counters preserve effortless legibility at `13px–15px` over translucent frosted panels in both Chinese and English.
- **Optical Telemetry Mono (`--vsn-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` (`.vsn-mono`, `font-variant-numeric: tabular-nums`) — locks viewing distances (`1.85 m`), blur depths (`24 px`), angular accuracy (`±0.2°`), refresh cadences (`90 Hz`), and passkey strings (`LMN-9402-OPTIC`) into steady tabular columns.

| Typographic Role               | Font Variable                       | Size / Leading                           | Weight    | Bilingual CJK & Spatial Legibility Guidance                         |
| :----------------------------- | :---------------------------------- | :--------------------------------------- | :-------- | :------------------------------------------------------------------ |
| **Spatial Stage Hero H1**      | `--vsn-font-display`                | `clamp(1.85rem, 4.2vw, 3.1rem)` / `1.10` | `600–700` | Tight `-0.02em` Latin tracking; generous `1.18` leading for Chinese |
| **Window Header H2**           | `--vsn-font-display`                | `20px–26px` / `1.24`                     | `600–700` | Pair with subtle `--vsn-font-mono` depth eyebrow (`Z1 · 1.85M`)     |
| **Platter Card Title H3**      | `--vsn-font-display`                | `15px–17px` / `1.32`                     | `600`     | Keep concise (`<= 2` lines); never use `300` ultralight over glass  |
| **Spatial Body & Notes**       | `--vsn-font-ui`                     | `13px–15px` / `1.66`                     | `400–500` | Always set `min-w-0` on flex/grid containers for clean CJK wrapping |
| **Distance & Optical Metrics** | `--vsn-font-mono`                   | `11.5px–13px` / `1.6`                    | `500–600` | Strict `tabular-nums`; wrap JSON & data tables in `overflow-x-auto` |
| **Ornament Pill & Badges**     | `--vsn-font-ui` / `--vsn-font-mono` | `10.5px–12px` / `1.3`                    | `600`     | Keep ornament pills scannable (1–2 words); use AA `--vsn-*-text`    |

### Bilingual Glass Typography Guidelines

1. **Zero Ultralight Fonts Over Frosted Glass**: Never drop below `font-weight: 400` for body copy or `font-weight: 500` for `11px–12px` captions over `--vsn-glass`, because translucent blur blurs sub-pixel anti-aliasing on delicate strokes.
2. **Scoped Letter-Spacing**: Apply `tracking-[0.12em]` only to short uppercase Latin telemetry labels (`Z1 · WINDOW`, `BLUR 24PX`, `OPTIC OK`), never to Chinese headlines or navigation pills.
3. **Calm Information Density**: Leave generous interior breathing space (`16px–24px` padding) around mixed Chinese/English architectural specifications so the translucent glass surface reads as a calm physical object rather than a crowded spreadsheet.

---

## 4. Layout Rhythm, Spatial Depth & `390px` Mobile Safety

Lumina Spatial Studio organizes every scene as a composed spatial viewport suspended inside atmospheric room lighting — scaling gracefully from `1200px` desktop panoramic canvases down to `390px` mobile viewports with zero horizontal overflow or clipped ornaments.

1. **Centered Spatial Stage (`max-w-[1180px]`)**: Wrap every scene inside `.vsn-root min-h-full w-full overflow-x-hidden` with `max-w-[1180px] mx-auto px-4 sm:px-8 py-6 sm:py-9` so floating windows remain visually framed by `--vsn-ambient-room` light rather than slamming edge-to-edge against the viewport border.
2. **Concentric Radius Progression (`28px` → `20px` → `14px` → `999px`)**:
   - Primary floating spatial windows (`<VsnGlassWindow>`): `--vsn-radius-window` (`28px`) with `p-5 sm:p-7` interior margin.
   - Nested glass platters (`<VsnGazeCard>`): `--vsn-radius-card` (`20px`) with `p-4 sm:p-5` interior padding so outer and inner corners stay mathematically concentric (`28px - 8px ≈ 20px`).
   - Recessed search inputs, toggle rows, and inspection trays: `--vsn-radius-ctrl` (`14px`).
   - Action pills, badges, segmented tabs, and floating ornament docks: `--vsn-radius-pill` (`999px`).
3. **Detached Bottom Ornament Spacing**: Position `<VsnOrnamentBar>` `16px–20px` (`mt-4` / `mt-5`) beneath its parent `<VsnGlassWindow>`, centered horizontally with `max-w-full flex-wrap justify-center` so even on `390px` phones all ornament pills remain fully tappable without forcing horizontal page scroll.
4. **`390px` & `540px` Zero-Overflow Safety Checklist**:
   - Every scene root enforces `min-h-full w-full overflow-x-hidden`.
   - Every CSS Grid column and flex wrapper declares `min-w-0` so long architectural titles, passkey tokens, and JSON configuration payloads wrap or scroll cleanly within their glass tray.
   - Multi-column spatial object tables (`examples/workspace.tsx`) and live JSON calibration outputs (`examples/auth-and-settings.tsx`) always sit inside `overflow-x-auto` containers.
   - Floating ornament bars, filter chips, and header control groups always use `flex-wrap` with balanced `gap-2` spacing so controls stack harmoniously at `390px` and `540px`.

---

## 5. Component Rules, 7-State Boundaries & Optical Gaze Motion

### Canonical Primitives (`primitives.tsx`)

- `<VsnPrismMark>`: Clean-room concentric frosted optical aperture SVG emblem built exclusively with `--vsn-*` CSS variables.
- `<VsnGlassWindow>`: Z1 floating frosted glass window container applying `.vsn-glass-window` (`24px` blur, `28px` corner, crisp `1px` top-left specular rim `--vsn-rim-top`), optional subtle top ambient header strip, and optional detached spatial window grabber handle (`--vsn-grabber-bg`) + close dot beneath the frame.
- `<VsnOrnamentBar>`: Iconic Z3 detached floating bottom pill ornament bar (`.vsn-ornament-bar`, `28px` blur, `999px` capsule) rendering accessible interactive spatial tabs/actions with monochrome luminance active state (`--vsn-neutral-fill` + `--vsn-on-neutral`) and gaze-focus sheen.
- `<VsnGazeCard>`: Z2 elevated nested glass platter (`.vsn-glass-platter` + `.vsn-gaze-focus`) responding to hover and keyboard focus with a serene top-down specular highlight (`--vsn-gaze-glow`) and crisp `--vsn-rim-strong` lift.
- `<VsnIcon>`: Calibrated `1.6px` `lucide-react` optical wrapper (`xs: 14px / 1.7px`, `sm: 16px / 1.6px`, `md: 18px / 1.6px`, `lg: 22px / 1.5px`).
- `<VsnButton>`, `<VsnBadge>`, `<VsnInput>`, `<VsnToggle>`, `<VsnTabs>`, `<VsnLoader>`: Complete 7-state spatial glass controls with full ARIA attributes and focus-visible rings.

### Interactive 7-State Matrix

| Component       | Default                                                                                                              | Hover (Gaze Attention)                                              | Active / Focus-Visible                                                      | Disabled / Loading / Error                                                                |
| :-------------- | :------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------ | :-------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------- |
| **`VsnButton`** | `999px` capsule (`neutral` = `--vsn-neutral-fill`, `accent` = `--vsn-accent-fill`, `glass` = `--vsn-glass-elevated`) | `.vsn-gaze-focus` specular sheen + `--vsn-rim-strong` rim (`150ms`) | `2px` `--vsn-accent` outline (`2px` offset) + subtle `scale-[0.985]` settle | `disabled`: `opacity-45 cursor-not-allowed`; `loading`: `aria-busy` + `<VsnLoader>`       |
| **`VsnInput`**  | `.vsn-glass-recessed` well, `14px` corner, `1px` `--vsn-rim-edge`                                                    | Rim lifts to `--vsn-rim-strong`                                     | `2px` `--vsn-accent` focus ring (`2px` offset)                              | `error`: `--vsn-crimson` border + `aria-invalid` + `role="alert"` in `--vsn-crimson-text` |
| **`VsnTabs`**   | `.vsn-glass-recessed` capsule track (`999px`), `1px` `--vsn-rim-edge`                                                | Inactive tab text brightens to `--vsn-ink`                          | Selected tab illuminates `--vsn-neutral-fill` with `--vsn-on-neutral`       | Full `role="tablist"`, `role="tab"`, `aria-selected` keyboard accessibility               |
| **`VsnToggle`** | Recessed `--vsn-glass-recessed` capsule with `1px` `--vsn-rim-strong`                                                | Specular rim brightens cleanly                                      | Checked track adopts `--vsn-accent-soft` + solid `--vsn-accent-fill` thumb  | `150ms` smooth glide (`--vsn-ease-spatial`)                                               |
| **`VsnBadge`**  | `999px` optical pill, `1px` calibrated border + `--vsn-*-soft` fill + `--vsn-*-text`                                 | Informational pill (`>= 5.05:1` contrast)                           | Inherits focus outline when embedded in interactive triggers                | Tracking loss & validation errors strictly use `--vsn-crimson` / `--vsn-crimson-text`     |

### Serene Optical Gaze Motion Tokens

| Token                | Value                            | Role                                                                      |
| :------------------- | :------------------------------- | :------------------------------------------------------------------------ |
| `--vsn-dur-gaze`     | `150ms`                          | Gaze-focus top-down specular sheen, rim elevation, toggle glide           |
| `--vsn-dur-panel`    | `240ms`                          | Ornament pill active switch, glass opacity transitions & mode cross-fade  |
| `--vsn-dur-reveal`   | `340ms`                          | Spatial window weightless vertical settle (`.vsn-plane-settle`)           |
| `--vsn-dur-breath`   | `4.8s`                           | Slow ambient optical calibration breathing dot (`.vsn-gaze-breath`)       |
| `--vsn-ease-spatial` | `cubic-bezier(0.22, 1, 0.36, 1)` | Calm zero-overshoot deceleration inspired by optical eye-tracking comfort |
| `--vsn-blur-panel`   | `24px`                           | Primary frosted glass window backdrop blur radius                         |
| `--vsn-blur-pill`    | `28px`                           | Detached floating bottom pill ornament backdrop blur radius               |
| `--vsn-icon-stroke`  | `1.6`                            | Default optical icon lineweight across spatial platters and ornaments     |

Every animation (`vsn-plane-settle`, `vsn-gaze-breath`, `vsn-aperture-spin`) and gaze transition collapses cleanly to `0.01ms` and `animation-iteration-count: 1` inside `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Verification

Translucent glass interfaces routinely break accessibility when faint white text sits over light frosted panels or when mid-gray muted captions sink into dark smoked glass. `spatial-vision-glass` calibrates both its opaque surface ladder AND every alpha-composited glass plane (`--vsn-glass`, `--vsn-glass-elevated`, `--vsn-glass-pill`, `--vsn-glass-recessed`) so **100% of rendered ink, button, and soft-badge pairs achieve `>= 5.05:1` WCAG 2.1 AA** across both polarities — with a **light/dark canvas luminance separation of `0.826`** (well above the `0.20` minimum):

- **Dark Mode (`.dark` — Deep Atmospheric Obsidian-Glass `#0e1217` Canvas / `#090c10` Deep / `#1a2029` Card / `#222934` Surface / `#2b3442` Elevated / Composited Z1–Z3 Glass & Peak Gaze Glow)**:
  - `--vsn-ink` (`#f5f7fa`): **`17.51:1`** on `#0e1217`, **`15.26:1`** on `#1a2029`, **`15.43:1`** on composited Z1 `--vsn-glass`, **`13.05:1`** on composited Z2 `--vsn-glass-elevated`, **`8.93:1`** at absolute peak `--vsn-gaze-glow` over Z2 glass, **`11.70:1`** on `#2b3442`.
  - `--vsn-ink-sub` (`#d0d8e2`): **`13.07:1`** on `#0e1217`, **`11.51:1`** on composited Z1 `--vsn-glass`, **`9.74:1`** on composited Z2 `--vsn-glass-elevated`, **`6.66:1`** at peak `--vsn-gaze-glow` over Z2 glass.
  - `--vsn-ink-muted` (`#b6c2d2`): **`10.41:1`** on `#0e1217`, **`9.17:1`** on composited Z1 `--vsn-glass`, **`7.76:1`** on composited Z2 `--vsn-glass-elevated`, **`5.31:1`** at peak `--vsn-gaze-glow` over Z2 glass, **`6.96:1`** on `#2b3442`.
  - Calibrated `-text` accents on worst-case `#2b3442` / soft badge over `#2b3442` / peak `--vsn-gaze-glow`:
    - Optical Ice Azure `#9eceff`: **`7.61:1`** (soft badge: **`5.63:1`**, peak gaze glow: **`5.81:1`**)
    - Calibration Jade `#7cebc4`: **`8.69:1`** (soft badge: **`6.32:1`**, peak gaze glow: **`6.63:1`**)
    - Warm Amber `#f8cb7d`: **`8.27:1`** (soft badge: **`6.09:1`**, peak gaze glow: **`6.31:1`**)
    - Optical Crimson `#ff9da4`: **`6.34:1`** (soft badge: **`5.08:1`**, peak gaze glow: **`4.84:1`**)
  - Solid Spatial Pills: Monochrome active capsule `#0e1217` on `--vsn-neutral-fill` (`#f0f4f8`) **`17.00:1`**; `#0b1118` on `--vsn-accent-fill` (`#8cc4ff`) **`10.34:1`**, `--vsn-jade-fill` (`#5ee2b4`) **`11.75:1`**, `--vsn-amber-fill` (`#f5be64`) **`11.22:1`**, `--vsn-crimson-fill` (`#ff8089`) **`7.86:1`**.
- **Light Mode (`:root` — Airy Daylight-Mist `#e6ecf2` Canvas / `#dae2eb` Deep / `#f3f6fa` Card / `#edf1f7` Surface / `#ffffff` Elevated / Composited Frost Glass)**:
  - `--vsn-ink` (`#0f1722`): **`15.13:1`** on `#e6ecf2`, **`13.77:1`** on `#dae2eb`, **`16.62:1`** on `#f3f6fa`, **`17.17:1`** on composited Z1 `--vsn-glass`, **`17.88:1`** on composited Z2 `--vsn-glass-elevated`, **`14.62:1`** on composited `--vsn-glass-recessed`.
  - `--vsn-ink-sub` (`#2b3847`): **`10.03:1`** on `#e6ecf2`, **`9.13:1`** on `#dae2eb`, **`11.38:1`** on composited Z1 `--vsn-glass`, **`9.69:1`** on composited `--vsn-glass-recessed`.
  - `--vsn-ink-muted` (`#435263`): **`6.72:1`** on `#e6ecf2`, **`6.12:1`** on `#dae2eb`, **`7.63:1`** on composited Z1 `--vsn-glass`, **`6.49:1`** on composited `--vsn-glass-recessed`.
  - Calibrated `-text` accents on worst-case `#dae2eb` / soft badge over `#dae2eb`:
    - Deep Optical Sapphire `#144b87`: **`6.73:1`** (soft badge: **`5.69:1`**)
    - Deep Calibration Jade `#0d5e48`: **`5.92:1`** (soft badge: **`5.05:1`**)
    - Deep Studio Amber `#7c4204`: **`6.09:1`** (soft badge: **`5.18:1`**)
    - Deep Optical Crimson `#9b1c26`: **`6.21:1`** (soft badge: **`5.18:1`**)
  - Solid Daylight-Mist Pills: `#ffffff` on `--vsn-neutral-fill` (`#1c2633`) **`15.28:1`**; `#ffffff` on `--vsn-accent-fill` (`#144b87`) **`8.80:1`**, `--vsn-jade-fill` (`#0d5e48`) **`7.74:1`**, `--vsn-amber-fill` (`#7c4204`) **`7.96:1`**, `--vsn-crimson-fill` (`#9b1c26`) **`8.11:1`**.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** saturate the spatial backdrop with vibrant rainbow, purple-pink, or cyan-lime aurora mesh gradients — Spatial Vision Glass is **neutral optical frost** suspended in calm architectural light (`#0e1217` Obsidian Void / `#e6ecf2` Daylight Mist), never colorful `aurora-glass`.
2. **DO NOT** revert to 2009 rectangular `4px–6px` desktop frames, glossy diagonal reflection streaks, or ruby close buttons — maintain generous concentric squircle windows (`--vsn-radius-window: 28px`), nested platters (`--vsn-radius-card: 20px`), and detached `999px` floating bottom pill ornaments.
3. **DO NOT** omit the directional `1px` top-left specular rim (`--vsn-rim-top`) on translucent windows or ornaments — flat gray translucent boxes without specular rim lighting read as foggy web modals rather than spatial optical glass.
4. **DO NOT** paint low-opacity white text (`rgba(255,255,255,0.45)`) over frosted glass or leave dark-mode ice hues (`#8cc4ff`, `#5ee2b4`) directly on Daylight-Mist Light surfaces — always consume semantic `--vsn-ink*` and `--vsn-*-text` variables.
5. **DO NOT** hardcode dark-only or light-only hex literals inside React scenes (`primitives.tsx` or `examples/*.tsx`); every foreground, border, glass plane, and icon must resolve through `var(--vsn-*)`.
6. **DO NOT** attach oversized elastic spring bounce or dramatic `scale(1.08)` hover jumps to spatial platters — gaze focus is serene top-down specular illumination (`--vsn-gaze-glow`) and subtle rim brightening (`150ms`), keeping adjacent layout geometry completely steady.
7. **DO NOT** allow detached ornament bars, 3D scene tables, or passkey calibration forms to overflow `390px` viewports — enforce `overflow-x-hidden` on scene roots, `min-w-0` on grid/flex parents, `flex-wrap` on pill bars, and `overflow-x-auto` on tabular data and JSON previews.
