# DESIGN.md — Frosted Acrylic Fluent (`frosted-acrylic-fluent`)

> Independent Windows 11 Fluent 2 desktop design language built around **calm long-lived Mica window bases (`--acr-mica`)**, **translucent frosted Acrylic flyouts (`--acr-pane`, `22px` blur with subtle tactile grain)**, crisp **`1px` specular top-left bevels and Reveal Highlight border rims (`--acr-rim-top`, `--acr-rim-reveal`)**, signature **`3px` vertical rounded Fluent Cobalt navigation pills**, and centered floating translucent taskbar geometry — realized inside the fictional **FluentDesk 11**（流光桌面 11）desktop environment.

---

## 1. Philosophy & Visual Thesis: Calm Mica Window Shells Paired with Translucent Acrylic Flyouts

Modern translucent desktop interfaces lose composure when every container blurs at the same opacity or borrows oversized floating bubbles from spatial headsets. **Frosted Acrylic Fluent** distinguishes between two complementary optical materials anchored in Fluent 2 desktop craft:

- **Mica (`.acr-mica` & `.acr-mica-alt`) for Long-Lived App Windows**: Calm, high-opacity (`90%–92%`) wallpaper-tinted surfaces for File Explorer windows, tab strips, Focus Clock shells, and WinUI 3 Settings panels. Mica softly inherits the daylight Bloom ribbon or dark midnight sapphire mood without fatiguing eyes during sustained work.
- **Frosted Acrylic (`.acr-pane` & `.acr-layer`) for Transient Overlays & Widgets**: Luminous `78%–88%` translucent frost (`22px` Gaussian blur + `145%` saturation + isolated micro-noise grain) reserved for Quick Settings flyouts, Desktop Widgets boards, Start Menu panels, Details Inspectors, and the centered floating Taskbar dock (`.acr-taskbar`).

Within the tactile-optical cluster, Frosted Acrylic Fluent occupies a distinct architectural territory:

- **Distinct from Spatial Vision Glass (`spatial-vision-glass`)**: Instead of `28px` concentric squircles floating in dark space, Frosted Acrylic Fluent uses crisp `12px` desktop windows (`--acr-radius-pane`), `10px` cards (`--acr-radius-card`), `8px` controls (`--acr-radius-ctrl`), left Navigation Panes with `3px` vertical Fluent Cobalt accent pills, and WinUI 3 Settings Expander Cards.
- **Distinct from Win7 Aero Glass (`win7-aero-glass`)**: Contains zero wet mirror gloss bands, zero split chrome gradients, and zero glowing ruby window buttons — optical hierarchy comes from matte frosted diffusion and `1px` specular top-left bevel edges.
- **Distinct from Aurora Glassmorphism (`aurora-glass`)**: Replaces saturated neon pink/cyan wallpaper blobs with serene Bloom ribbon daylight mist (`#ebf0f6`) and midnight sapphire slate (`#10151c`), accented strictly by Fluent Cobalt (`#005a9e` / `#62b8ff`) and Focus Teal (`#0b6b63` / `#4ce0c6`).

### Five FluentDesk 11 Material & Craft Laws

1. **Strict Separation of Mica Windows vs. Acrylic Flyouts**: Frame persistent desktop applications (`File Explorer`, `Focus & Clock`, `WinUI Settings`) in `.acr-mica` with `.acr-mica-alt` tab/header strips. Reserve `.acr-pane` and `.acr-taskbar` for transient overlays, Widgets boards, Quick Settings, and floating docks.
2. **Isolated Micro-Noise & Reveal Overlays**: Every `.acr-pane`, `.acr-layer`, and `.acr-reveal` container establishes `position: relative; isolation: isolate; overflow: hidden;` so subtle surface grain (`::before`) and directional reveal sheen (`::after`) paint strictly behind content at `z-index: -1` with `pointer-events: none`.
3. **Unmistakable `3px` Vertical Rounded Accent Pill Indicator**: Active items in left Navigation Panes (`<AcrNavItem>`) and selected tiles display a `3px` wide, rounded vertical pill in `--acr-accent` nestled along the leading edge, pairing immediate spatial wayfinding with calm neutral hover surfaces (`--acr-nav-hover`, `--acr-nav-active`).
4. **Directional `1px` Specular Bevel + Reveal Highlight Rim**: Overhead light catches the top and left `1px` edges (`--acr-rim-top`) while outer boundaries stay subtle (`--acr-rim-edge`). On hover or keyboard focus, `.acr-reveal` lifts its edge toward `--acr-rim-reveal` and brushes a quiet diagonal `--acr-reveal-sheen` across interactive controls.
5. **Verified WCAG 2.1 AA Readability Across Light & Dark Modes**: Every foreground ink token (`--acr-ink`, `--acr-ink-sub`, `--acr-ink-muted`), filled CTA, hover fill, and alpha-composited status badge clears WCAG 2.1 AA (`>= 5.18:1`) across both Daylight Bloom Light (`:root`, default) and Midnight Slate Dark (`.dark`).

---

## 2. Color & Surface Hierarchy (`tokens.css`)

All color, Mica, Acrylic, navigation state, rim, typography, geometry, and motion tokens use the `--acr-*` prefix in `tokens.css`, declaring explicit `color-scheme: light;` on `:root` and `color-scheme: dark;` on `.dark`.

| Token (`tokens.css`)     | `:root` Daylight Bloom (Default)           | `.dark` Midnight Sapphire Slate        | Desktop Optical Role                                                 |
| :----------------------- | :----------------------------------------- | :------------------------------------- | :------------------------------------------------------------------- |
| `--acr-bg`               | `#ebf0f6` (Daylight Bloom Mist)            | `#10151c` (Midnight Slate Canvas)      | Root desktop wallpaper canvas (`.acr-root`)                          |
| `--acr-bg-deep`          | `#dde5ee` (Recessed Slate Well)            | `#0a0e14` (Recessed Carbon Well)       | Progress tracks, recessed sliders & depressed wells                  |
| `--acr-bg-card`          | `#f6f9fc` (Solid Acrylic Fallback)         | `#19212c` (Solid Dark Slate Fallback)  | Opaque window card reference & solid-mode preview surface            |
| `--acr-bg-surface`       | `#eef3f8` (Elevated Mist Surface)          | `#212b38` (Elevated Twilight Surface)  | Expanded settings bodies, table headers & secondary surfaces         |
| `--acr-bg-active`        | `#dfe9f4` (Selected Daylight Stratum)      | `#283546` (Selected Dark Stratum)      | Selected explorer rows, active agenda items & focus task highlights  |
| `--acr-mica`             | `rgba(243, 247, 252, 0.9)`                 | `rgba(22, 29, 39, 0.9)`                | Long-lived Mica desktop application window shell (`.acr-mica`)       |
| `--acr-mica-alt`         | `rgba(233, 240, 248, 0.92)`                | `rgba(17, 23, 32, 0.92)`               | Tabbed window titlebar & top chrome strip (`.acr-mica-alt`)          |
| `--acr-taskbar`          | `rgba(246, 250, 255, 0.84)`                | `rgba(21, 28, 38, 0.84)`               | Centered floating translucent taskbar dock (`.acr-taskbar`)          |
| `--acr-pane`             | `rgba(250, 252, 255, 0.78)`                | `rgba(27, 36, 48, 0.78)`               | Transient `22px` frosted Acrylic flyout & widget board (`.acr-pane`) |
| `--acr-pane-elevated`    | `rgba(255, 255, 255, 0.88)`                | `rgba(36, 48, 64, 0.84)`               | Elevated widget cards, settings cards & reveal tiles (`.acr-layer`)  |
| `--acr-pane-recessed`    | `rgba(221, 229, 238, 0.74)`                | `rgba(12, 17, 24, 0.72)`               | Recessed search inputs, address breadcrumbs & switch wells           |
| `--acr-nav-hover`        | `rgba(15, 24, 36, 0.045)`                  | `rgba(255, 255, 255, 0.055)`           | Subtle pointer hover wash on `<AcrNavItem>` and taskbar icons        |
| `--acr-nav-active`       | `rgba(255, 255, 255, 0.76)`                | `rgba(255, 255, 255, 0.095)`           | Elevated active plate on selected `<AcrNavItem>` & active dock icon  |
| `--acr-border`           | `#c5d2e0` (Cool Slate Seam)                | `#2c3a4c` (Midnight Structural Seam)   | Standard divider, table rule & input perimeter                       |
| `--acr-border-strong`    | `#8fa6bf` (Machined Edge Slate)            | `#465b75` (Illuminated Rim Slate)      | Outlined buttons, checkboxes & off-state switch tracks               |
| `--acr-border-faint`     | `#d8e2ec` (Fine Hairline Rule)             | `#202b38` (Subtle Interior Rule)       | Internal settings dividers & row separators                          |
| `--acr-rim-top`          | `rgba(255, 255, 255, 0.96)`                | `rgba(255, 255, 255, 0.34)`            | Directional `1px` top-left specular skylight bevel                   |
| `--acr-rim-edge`         | `rgba(132, 152, 176, 0.42)`                | `rgba(203, 219, 238, 0.16)`            | Ambient outer hairline framing Mica and Acrylic planes               |
| `--acr-rim-reveal`       | `rgba(0, 90, 158, 0.52)`                   | `rgba(98, 184, 255, 0.56)`             | Hover & focus `1px` Reveal Highlight illuminated rim                 |
| `--acr-noise-texture`    | Inline SVG fractal grain                   | Inline SVG fractal grain               | Subtle matte acrylic surface grain (`z-index: -1`)                   |
| `--acr-noise-opacity`    | `0.032`                                    | `0.04`                                 | Calibrated grain intensity preserving crisp ink readability          |
| `--acr-reveal-sheen`     | `135deg` white/cobalt sweep                | `135deg` ice/sky low-alpha sweep       | Directional hover/focus reveal sheen behind tile content             |
| `--acr-ambient-backdrop` | Soft daylight Bloom radial washes          | Deep sapphire & cyan radial washes     | Ambient desktop lighting behind translucent windows                  |
| `--acr-shadow-pane`      | Soft daylight lift + `inset 1px 1px` bevel | Deep dark cast + `inset 1px 1px` bevel | Primary Mica/Acrylic window & taskbar elevation                      |
| `--acr-shadow-tile`      | Crisp card lift + top specular hairline    | Compact dark card cast + top hairline  | Secondary widget card & settings card elevation                      |
| `--acr-ink`              | `#0f1824` (Deep Slate Obsidian)            | `#f0f5fa` (Crisp Frost White)          | Headlines, active titles, clock numbers & file names                 |
| `--acr-ink-sub`          | `#263547` (Architectural Graphite)         | `#c9d5e3` (Cool Mist Silver)           | Body copy, descriptions, table values & settings labels              |
| `--acr-ink-muted`        | `#405166` (AA Cool Slate Mute)             | `#aebfd2` (AA Twilight Silver Mute)    | Timestamps, file sizes, captions & helper notes                      |
| `--acr-neutral-fill`     | `#1b2736` (w/ `#ffffff` ink)               | `#edf3fa` (w/ `#0f151d` ink)           | High-contrast neutral action fill (`--acr-on-neutral`)               |
| `--acr-on-neutral`       | `#ffffff` (Pure Daylight White)            | `#0f151d` (Deep Carbon Slate)          | High-contrast ink on `--acr-neutral-fill`                            |
| `--acr-accent`           | `#005a9e` (Fluent Cobalt Azure)            | `#62b8ff` (Luminous Reveal Sky)        | `3px` vertical nav pills, focus rings, sliders & active underlines   |
| `--acr-accent-text`      | `#004e8c` (AA Deep Fluent Cobalt)          | `#85c9ff` (AA Luminous Reveal Sky)     | Accent links, active icon tints & cobalt soft badges                 |
| `--acr-accent-fill`      | `#005a9e` (w/ `#ffffff` ink)               | `#62b8ff` (w/ `#09131e` ink)           | Primary buttons, active Quick Settings tiles & checked switches      |
| `--acr-accent-hover`     | `#00477d` (Deepened Cobalt Hover)          | `#82c8ff` (Brightened Sky Hover)       | Primary CTA hover fill                                               |
| `--acr-on-accent`        | `#ffffff` (Pure Daylight White)            | `#09131e` (Deep Twilight Ink)          | High-contrast ink on `--acr-accent-fill`                             |
| `--acr-accent-soft`      | `rgba(0, 90, 158, 0.1)`                    | `rgba(98, 184, 255, 0.14)`             | Soft cobalt/sky icon plates & accent badges                          |
| `--acr-teal`             | `#0b6b63` (Focus Session Teal)             | `#4ce0c6` (Luminous Frost Teal)        | Focus streak dots, cloud sync markers & active indicators            |
| `--acr-teal-text`        | `#085c55` (AA Deep Teal)                   | `#72ebd6` (AA Luminous Frost Teal)     | Verified passkey status, synced badges & healthy telemetry           |
| `--acr-teal-fill`        | `#0b6b63` (w/ `#ffffff` ink)               | `#4ce0c6` (w/ `#081513` ink)           | Positive progress fills & completed focus checkmarks                 |
| `--acr-on-teal`          | `#ffffff` (Pure Daylight White)            | `#081513` (Deep Pine Ink)              | High-contrast ink on `--acr-teal-fill`                               |
| `--acr-teal-soft`        | `rgba(11, 107, 99, 0.1)`                   | `rgba(76, 224, 198, 0.14)`             | Soft teal status badge fill                                          |
| `--acr-amber`            | `#8a4b00` (Warm Night Ochre)               | `#f5b958` (Warm Twilight Amber)        | Night Light & Energy Saver indicators                                |
| `--acr-amber-text`       | `#753f00` (AA Deep Ochre)                  | `#f9cc80` (AA Warm Twilight Amber)     | Streak pills, Night Light labels & caution tags                      |
| `--acr-amber-fill`       | `#8a4b00` (w/ `#ffffff` ink)               | `#f5b958` (w/ `#171005` ink)           | Warm accent fill paired with `--acr-on-amber`                        |
| `--acr-on-amber`         | `#ffffff` (Pure Daylight White)            | `#171005` (Deep Umber Ink)             | High-contrast ink on `--acr-amber-fill`                              |
| `--acr-amber-soft`       | `rgba(138, 75, 0, 0.1)`                    | `rgba(245, 185, 88, 0.14)`             | Soft amber badge wash                                                |
| `--acr-crimson`          | `#a81c28` (Fluent Alert Crimson)           | `#ff8590` (Luminous Coral Crimson)     | Validation error outlines & destructive actions                      |
| `--acr-crimson-text`     | `#941621` (AA Deep Alert Crimson)          | `#ffa3ac` (AA Luminous Coral Ink)      | Inline validation alerts & critical badges                           |
| `--acr-crimson-fill`     | `#a81c28` (w/ `#ffffff` ink)               | `#ff8590` (w/ `#1c080b` ink)           | Destructive action fill paired with `--acr-on-crimson`               |
| `--acr-on-crimson`       | `#ffffff` (Pure Daylight White)            | `#1c080b` (Deep Crimson Ink)           | High-contrast ink on `--acr-crimson-fill`                            |
| `--acr-crimson-soft`     | `rgba(168, 28, 40, 0.1)`                   | `rgba(255, 133, 144, 0.14)`            | Soft crimson alert badge wash                                        |

---

## 3. Typography & CJK Discipline

FluentDesk 11 pairs geometric display clarity with precision interface sans and tabular monospace clocks/file metadata, declaring Simplified Chinese fallbacks (`"PingFang SC", "Noto Sans SC", "Hiragino Sans GB"`) across all UI stacks:

- **Display (`--acr-font-display`)**: `"Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` (`.acr-display`) for desktop titles, weather readouts, and section headings.
- **Interface (`--acr-font-ui`)**: `"IBM Plex Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` for navigation rails, file rows, settings descriptions, and notes.
- **Tabular Mono (`--acr-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` (`.acr-mono`, `tabular-nums`) for focus countdowns, taskbar clocks, file sizes, and passkeys.

Never drop body copy below `400` weight or headings below `600` weight over frosted surfaces, and never attenuate readable text with low opacity — always step hierarchy cleanly across `--acr-ink`, `--acr-ink-sub`, and `--acr-ink-muted`.

---

## 4. Layout Proportions & Mobile Safety

1. **Responsive Desktop-to-Mobile Reflow**: Every scene mounts `.acr-root min-h-full w-full overflow-x-hidden` wrapping centered desktop containers (`max-w-[1180px]`). Multi-pane Mica shells (`File Explorer`, `Focus & Media`, `WinUI Settings`) compose 12-column desktop layouts (`3 + 6 + 3` or `3 + 9`) that stack gracefully without horizontal overflow on narrow mobile screens.
2. **Disciplined Fluent Geometry**:
   - Window & flyout shells: `--acr-radius-pane` (`12px`), blur `--acr-blur-pane` (`22px`)
   - Cards & reveal tiles: `--acr-radius-card` (`10px`), blur `--acr-blur-layer` (`16px`)
   - Buttons, nav items, inputs & wells: `--acr-radius-ctrl` (`8px`)
   - Indicators, switches & sliders: `--acr-radius-pill` (`999px`)
   - Icon stroke calibration: `--acr-icon-stroke` (`1.65`)
3. **Overflow Containment**: Every grid/flex child carries `min-w-0`; tabular file lists wrap `<table>` in `overflow-x-auto`; command toolbars and tabs wrap cleanly via `flex-wrap`.

---

## 5. Core Primitives & Motion Signature (`primitives.tsx`)

- `<AcrPrismMark>`: Four-pane Fluent desktop emblem referencing `--acr-pane-elevated`, `--acr-border-strong`, `--acr-accent-fill`, and `--acr-teal-fill`.
- `<AcrAcrylicPane>`: Dual-surface desktop container supporting `surface="mica"` (long-lived windows) and `surface="acrylic"` (transient flyouts and widget boards), plus optional `padded={false}` for multi-pane window chrome.
- `<AcrNavItem>`: Authentic WinUI 3 NavigationViewItem with a `3px` vertical rounded Fluent Cobalt accent pill (`--acr-accent`) on the leading edge when active.
- `<AcrSettingsCard>`: WinUI 3 Settings Card with icon plate, title, subtitle, trailing switch/control slot, and optional smooth expandable sub-panel.
- `<AcrRevealTile>`, `<AcrCommandStrip>`, `<AcrButton>`, `<AcrBadge>`, `<AcrInput>`, `<AcrToggle>`, `<AcrTabs>`, `<AcrIcon>`, `<AcrSpinner>`: Full interactive control suite with `focus-visible` outlines, loading spinners, disabled attenuation, and inline validation alerts.
- **Motion Tokens**: `--acr-ease-fluent` (`cubic-bezier(0.16, 1, 0.3, 1)`), `--acr-dur-reveal` (`130ms`), `--acr-dur-shift` (`220ms`), `--acr-dur-enter` (`320ms`), `--acr-dur-breath` (`4.2s`), with `@media (prefers-reduced-motion: reduce)` collapsing transitions and prefixed keyframes (`acr-pane-reveal`, `acr-pulse-halo`, `acr-ring-spin`).

---

## 6. WCAG 2.1 AA Contrast Matrix & Light/Dark Verification

Both Light (`:root`, default) and Dark (`.dark`) themes pass WCAG 2.1 AA across all surface tiers, active states, filled buttons, and translucent badges:

| Pairing                                                                 | `:root` Daylight Bloom Ratio                   | `.dark` Midnight Slate Ratio                   | Status     |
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

Daylight Bloom (`#ebf0f6`, `L = 0.867`) vs. Midnight Slate (`#10151c`, `L = 0.008`) maintains a `0.859` luminance separation.

---

## 7. Anti-Slop Redlines & Fluent 2 Desktop Guardrails

1. **NO Meta-Copy or Fake Spec Inspectors Inside Desktop UI**: Never turn desktop applications into self-referential CSS token demos, contrast-ratio scoreboards, or fake terminal installer bars. Populate every shell with realistic user files, calendar events, weather, focus sessions, and WinUI settings.
2. **NO Flattening Mica and Acrylic into One Glass Layer**: Use `.acr-mica` / `.acr-mica-alt` for primary windows and tabs, and `.acr-pane` / `.acr-taskbar` for transient overlays, Quick Settings, Widgets, and docks.
3. **NO Unisolated Micro-Noise or Sheen Pseudo-Elements**: Always keep `isolation: isolate` on `.acr-pane`, `.acr-layer`, and `.acr-reveal` so `::before` grain and `::after` reveal sheen remain strictly at `z-index: -1` with `pointer-events: none`.
4. **NO Missing `3px` Vertical Navigation Indicator Pills**: Left Navigation Panes in File Explorer, Clock & Focus, and WinUI Settings must mark the active section with `<AcrNavItem>`'s signature `3px` vertical rounded Fluent Cobalt pill.
5. **NO Rainbow Neon Blobs or Glossy Plastic Streaks**: Anchor desktop backdrops in cool Bloom daylight mist or midnight sapphire slate with thin `1px` specular bevels — never carnival gradients or heavy glossy glass chrome.
6. **NO Low-Opacity Text Over Translucent Frost**: Bind all copy strictly to `--acr-ink`, `--acr-ink-sub`, `--acr-ink-muted`, or semantic `-text` / `-on-` tokens so WCAG AA legibility holds everywhere.
7. **NO Unprefixed Keyframes or CSS `@import`**: Keep all variables under `--acr-*`, classes under `.acr-*`, keyframes under `acr-*`, and load Google Fonts solely via `pack.json`.
