# DESIGN.md — Astro UXDS Aerospace Ground-Control Design System

> Unofficial clean-room study inspired by the open-source **Astro Space UX Design System** (`astrouxds.com` & `github.com/RocketCommunicationsInc/astro`). All satellite identifiers, ground stations, and mission branding belong to the fictional clean-room entity **Orbital Telemetry Network (OTN)** with zero military or US Space Force insignia.

---

## 1. Philosophy & Visual Thesis: Zero-Ambiguity Space Operations Under Fatigue

Satellite ground-control teams operate 24/7 across darkened operations floors and sunlit transportable ground terminals. Every pixel in Astro UXDS exists to reduce cognitive load, prevent alarm fatigue during 12-hour shifts, and cleanly separate **interactive controls** from **mission health semantics**:

1. **Three-Step Deep Telemetry Ladder**: Dark operations rest on `#101923` (`--ast-bg-canvas`), lift structured instruments onto `#172635` (`--ast-bg-surface`), and stage active drawers or inspectable decks on `#1b2d3e` (`--ast-bg-elevated`), topped by the `#14212e` (`--ast-bg-header`) Global Status Bar. Daylight operations invert cleanly to `#eef3f8` (`--ast-bg-canvas`) and `#ffffff` (`--ast-bg-surface`) without losing structural stratification.
2. **Strict Separation of Blue Controls vs. 6-Tier Status Semantics**: Interactive Telemetry Blue (`--ast-accent`: `#4dacff` in `.dark`, `#005a8f` in `:root`) is reserved exclusively for clickable actions, active tab bars, selected antenna channels, and keyboard focus. Mission health NEVER uses interactive blue; instead it speaks exclusively through the canonical **6-tier geometric status symbol palette**.
3. **Tactical `3px` Precision & Stationary Numerals**: Controls terminate in sharp `2px–4px` corners (`--ast-radius-sm` / `--ast-radius-md` / `--ast-radius-lg`), `1px` steel-blue hairlines (`--ast-border`), and fixed-width tabular telemetry readouts (`--ast-font-mono` + `.ast-tabular`) so rapidly ticking UTC clocks, DOY counters, and elevation angles never jitter horizontally.

---

## 2. Color & Surface Hierarchy (`.dark` Default + `:root` Daylight)

### Core Telemetry Surfaces, Inks & Interactive Tokens

| Semantic Role                | Token (`tokens.css`)                           | Dark Operations (`.dark` Default) | Daylight Operations (`:root`) | Operational Usage                                                                       |
| :--------------------------- | :--------------------------------------------- | :-------------------------------- | :---------------------------- | :-------------------------------------------------------------------------------------- |
| **Base Canvas**              | `--ast-bg` / `--ast-bg-canvas`                 | `#101923`                         | `#eef3f8`                     | Deep operations floor backdrop / daylight workspace ground                              |
| **Global Status Bar**        | `--ast-bg-header`                              | `#14212e`                         | `#e2ebf4`                     | Top mission banner anchoring UTC/DOY clock & constellation health                       |
| **Instrument Panel**         | `--ast-bg-surface`                             | `#172635`                         | `#ffffff`                     | Orbital contact tables, antenna panels, command queues                                  |
| **Elevated Deck**            | `--ast-bg-elevated`                            | `#1b2d3e`                         | `#f7fafc`                     | Active detail inspectors, modal sheets, telemetry metric tiles                          |
| **Subtle Data Well**         | `--ast-bg-subtle`                              | `#1e3246`                         | `#e6eef6`                     | Nested readout strips, `.ast-skeleton` placeholders, table header tracks                |
| **Interactive Hover Wash**   | `--ast-bg-hover`                               | `rgba(77, 172, 255, 0.12)`        | `rgba(0, 90, 143, 0.08)`      | Table row hover, selectable channel & menu row washes                                   |
| **Primary Ink**              | `--ast-ink`                                    | `#ffffff`                         | `#101923`                     | Primary telemetry values, vehicle callsigns, panel titles                               |
| **Secondary Ink**            | `--ast-ink-secondary`                          | `#d4e1ed`                         | `#2e4256`                     | Pass table cells, subsystem telemetry descriptions                                      |
| **Muted Metadata**           | `--ast-ink-muted`                              | `#93acc4`                         | `#50657a`                     | Column headers, DOY captions, MHz/degree units                                          |
| **Interactive Blue**         | `--ast-accent`                                 | `#4dacff`                         | `#005a8f`                     | Primary CTA fills, active tabs, selected antenna indicators                             |
| **Accent Hover / Active**    | `--ast-accent-hover` / `--ast-accent-active`   | `#74beff` / `#2e98f5`             | `#004670` / `#003554`         | Pointer hover and tactile pressed states on primary controls                            |
| **Accent Soft Wash**         | `--ast-accent-soft`                            | `rgba(77, 172, 255, 0.16)`        | `rgba(0, 90, 143, 0.11)`      | Selected row highlight, secondary tinted badges                                         |
| **Ink on Accent**            | `--ast-ink-on-accent`                          | `#08121c`                         | `#ffffff`                     | High-contrast label ink inside solid `--ast-accent` buttons                             |
| **Structural Hairlines**     | `--ast-border` / `--ast-border-strong`         | `#2a4259` / `#3d5d7a`             | `#c8d6e4` / `#93acc4`         | `1px` instrument dividers & resting control outlines                                    |
| **Focus & Critical Borders** | `--ast-border-focus` / `--ast-border-critical` | `#4dacff` / `#ff3838`             | `#005a8f` / `#c81e1e`         | Keyboard focus ring border (`.ast-input-ring`) & validation errors (`.ast-input-error`) |

### Canonical 6-Tier Mission Status Symbol System

Astro UXDS replaces ambiguous red/green dots with six ranked severity tiers, each pairing an exact chromatic fill with an unmistakable geometric shape and AA-calibrated text ink:

| Tier            | Fill Token              | Canonical Hex | Geometric Symbol                  | Dark Ink (`tokens.css`)                 | Light Ink (`tokens.css`)                | Soft Surface Token           |
| :-------------- | :---------------------- | :------------ | :-------------------------------- | :-------------------------------------- | :-------------------------------------- | :--------------------------- |
| **1. Critical** | `--ast-status-critical` | `#ff3838`     | Solid diamond with exclamation    | `--ast-status-critical-ink` (`#ff7a7a`) | `--ast-status-critical-ink` (`#b81414`) | `--ast-status-critical-soft` |
| **2. Serious**  | `--ast-status-serious`  | `#ffb302`     | Solid rounded square with bar     | `--ast-status-serious-ink` (`#ffc94d`)  | `--ast-status-serious-ink` (`#8a5600`)  | `--ast-status-serious-soft`  |
| **3. Caution**  | `--ast-status-caution`  | `#fce83a`     | Upward warning triangle           | `--ast-status-caution-ink` (`#fdf072`)  | `--ast-status-caution-ink` (`#6e5c00`)  | `--ast-status-caution-soft`  |
| **4. Normal**   | `--ast-status-normal`   | `#56f000`     | Solid circle with check           | `--ast-status-normal-ink` (`#82f542`)   | `--ast-status-normal-ink` (`#1f6b00`)   | `--ast-status-normal-soft`   |
| **5. Standby**  | `--ast-status-standby`  | `#2dccff`     | Framed square with center dot     | `--ast-status-standby-ink` (`#72dcff`)  | `--ast-status-standby-ink` (`#005c7a`)  | `--ast-status-standby-soft`  |
| **6. Off**      | `--ast-status-off`      | `#9ea7b0`     | Hollow ring with horizontal slash | `--ast-status-off-ink` (`#b9c2ca`)      | `--ast-status-off-ink` (`#4b5661`)      | `--ast-status-off-soft`      |

---

## 3. Typography & Orbital Tabular Precision

- **UI Sans & Display (`--ast-font-sans`, `--ast-font-display`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif` — high x-height legibility for dense telemetry labels, status bar readouts, and bilingual Chinese/English operations copy without serif fallback.
- **Telemetry Monospace (`--ast-font-mono`)**: `"Roboto Mono", "IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — mandatory for UTC mission clocks (`2026-327 14:22:09 UTC`), DOY counters, NORAD-style vehicle IDs (`OTN-402`), azimuth/elevation pairs (`AZ 142.4° / EL 48.2°`), and S-band carrier frequencies (`2247.50 MHz`).

| Role                       | Font Token           | Size / Line-Height   | Weight & Tracking            | Discipline                                                       |
| :------------------------- | :------------------- | :------------------- | :--------------------------- | :--------------------------------------------------------------- |
| **Mission Banner Title**   | `--ast-font-display` | `20px–28px` / `1.2`  | `600–700`, `-0.015em`        | Sentence case, zero decorative italics                           |
| **Panel Header / Section** | `--ast-font-sans`    | `13px–15px` / `1.3`  | `600`, `-0.01em`             | Anchored inside panel title strip above `1px` `--ast-border`     |
| **Telemetry Micro-Label**  | `--ast-font-sans`    | `11px` / `1.3`       | `600`, `0.08em`, `UPPERCASE` | Column headers, DOY/UTC labels, antenna channel IDs              |
| **Body & Triage Log**      | `--ast-font-sans`    | `13px–14px` / `1.5`  | `400–500`, `0`               | Concise operational copy, zero marketing adjectives              |
| **Live Readouts & Clocks** | `--ast-font-mono`    | `12px–20px` / `1.25` | `500–600`, `.ast-tabular`    | Strictly stationary width (`font-variant-numeric: tabular-nums`) |

---

## 4. Layout Rhythm, Geometry & Density

1. **Global Status Bar Ceiling**: Anchor every mission console with a full-width top bar on `--ast-bg-header` carrying the clean-room `OtnMark`, live `AstroClock` (UTC + DOY), and compact 6-tier subsystem health pills before any page body begins.
2. **High-Density Multi-Pane Console Grid**: Organize pass schedules and command consoles on an `8px / 12px / 16px` tactical spacing scale (`12px–16px` panel padding, `12px–16px` grid gaps) using `12-column` or `1fr + 340px–380px` inspector splits. Every wide contact table MUST live inside an `overflow-x-auto` container with `min-w-0` on parent flex/grid items so `390px` mobile views never break horizontally.
3. **Tactical Corner Radii Scale**:
   - `--ast-radius-sm` (`2px`): compact severity chips, inline keycaps, table tags.
   - `--ast-radius-md` (`3px`): buttons (`AstroButton`), inputs (`AstroTextField`), panels (`AstroPanel`).
   - `--ast-radius-lg` (`4px`): elevated inspector drawers and alert banners.
   - `--ast-radius-pill` (`9999px`): strictly reserved for `AstroSwitch` toggle tracks.
4. **Elevation Discipline**: Flat `1px` hairline separation (`--ast-border` / `--ast-border-strong`) carries 90% of structural hierarchy; reserve `--ast-shadow-panel` and `--ast-shadow-elevated` for stacked decks and active inspector panels — never fuzzy neon outer glows.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Component Blueprints & Iconography

- **Primitives**: Compose operational screens from `AstroPanel`, `AstroButton`, `AstroTextField`, `AstroBadge`, `AstroSwitch`, `AstroClock`, `AstroStatusSymbol`, `AstroSpinner`, and `AstroSkeleton`.
- **Icon Calibration (`1.75px` Technical Stroke)**: Use `lucide-react` calibrated to `1.85px` at `14px` table glyphs, `1.75px` at `16px–18px` toolbars and Global Status Bar controls, and `1.65px` at `22px` subsystem badges. Active orbital channels highlight in `--ast-accent` paired with a `2px` bottom or left indicator bar.
- **Shape-Redundant Status Badges**: Whenever presenting any of the 6 severity tiers (`ASTRO_STATUS_ORDER`), pair the canonical geometric `<AstroStatusSymbol>` glyph (rendered in the tier fill token) with the text label rendered in the tier's `-ink` token over its `-soft` wash.

### 7-State Interactive Accessibility Matrix

| Component                           | Default                                                             | Hover                                   | Active / Focus-Visible                                                                       | Disabled / Loading / Error                                                                                   |
| :---------------------------------- | :------------------------------------------------------------------ | :-------------------------------------- | :------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------- |
| **`AstroButton` (Primary)**         | `--ast-accent` fill, `--ast-ink-on-accent` ink, `3px` radius        | `--ast-accent-hover` (`120ms`)          | `--ast-accent-active`; `.ast-input-ring` applies `--ast-border-focus` + `--ast-shadow-focus` | `disabled`: `opacity: 0.5`; `loading`: `aria-busy="true"` + `<AstroSpinner>`                                 |
| **`AstroButton` (Outline / Ghost)** | Transparent / `--ast-bg-elevated`, `1px` `--ast-border-strong`      | `--ast-bg-hover` + `--ast-border-focus` | Pressed border snap + `--ast-shadow-focus`                                                   | `disabled`: `opacity: 0.5`, pointer disabled                                                                 |
| **`AstroTextField`**                | `--ast-bg-canvas` / `--ast-bg-surface`, `1px` `--ast-border-strong` | Border shifts to `--ast-border-focus`   | `.ast-input-ring`: `--ast-border-focus` + `--ast-shadow-focus`                               | `.ast-input-error`: `--ast-border-critical` + `--ast-shadow-critical`, `aria-invalid="true"`, `role="alert"` |
| **`AstroSwitch`**                   | `--ast-bg-subtle` track (`9999px`), `1px` `--ast-border-strong`     | Border shifts to `--ast-accent`         | Active track `--ast-accent`, crisp thumb                                                     | `role="switch"`, `aria-checked`, keyboard `Space`/`Enter`                                                    |
| **Loading Surface**                 | `<AstroSkeleton>` (`.ast-skeleton` on `--ast-bg-subtle`)            | —                                       | Subtle `1.4s` opacity breathe (`0.45 ↔ 0.85`)                                                | Collapses cleanly under `prefers-reduced-motion`                                                             |

### Restrained Tactical Motion (`--ast-ease-tactical`)

| Token             | Value                                        | Intended Surface                                                                      |
| :---------------- | :------------------------------------------- | :------------------------------------------------------------------------------------ |
| `--ast-dur-snap`  | `120ms` with `cubic-bezier(0.2, 0, 0, 1)`    | Button states, table row highlights, tab indicator snaps (`.ast-tactical-transition`) |
| `--ast-dur-state` | `180ms` with `cubic-bezier(0.2, 0, 0, 1)`    | Focus shadow transition, status badge state swaps, switch toggles                     |
| `--ast-dur-sweep` | `2400ms` with `linear` (`--ast-ease-linear`) | Live uplink carrier indicator pulse (`.ast-uplink-pulse`)                             |

All transitions and animations (`.ast-tactical-transition`, `.ast-uplink-pulse`, `.ast-spinner`, `.ast-skeleton`) collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every core ink, interactive control, and 6-tier status label is calibrated mathematically for **WCAG 2.1 AA (`>= 4.5:1` text, `>= 3:1` non-text UI)** in both `.dark` and `:root`:

- **Primary & Secondary Telemetry Ink**:
  - Dark (`.dark`): `--ast-ink` (`#ffffff`) on `--ast-bg` (`#101923`) = **`17.72:1`**; `--ast-ink-secondary` (`#d4e1ed`) on `--ast-bg-surface` (`#172635`) = **`11.57:1`**; `--ast-ink-muted` (`#93acc4`) on `--ast-bg-elevated` (`#1b2d3e`) = **`5.99:1`**.
  - Light (`:root`): `--ast-ink` (`#101923`) on `--ast-bg` (`#eef3f8`) = **`15.87:1`**; `--ast-ink-secondary` (`#2e4256`) on `--ast-bg-surface` (`#ffffff`) = **`10.35:1`**; `--ast-ink-muted` (`#50657a`) on `#eef3f8` = **`5.40:1`**.
- **Interactive Blue Polarity Swap (Critical Rule)**:
  - In `.dark`, `--ast-accent` (`#4dacff`) is high luminance, so button text MUST use dark `--ast-ink-on-accent` (`#08121c` on `#4dacff` = **`7.78:1`**) — NEVER white.
  - In `:root` Daylight Mode, `--ast-accent` deepens to `#005a8f` so white `--ast-ink-on-accent` (`#ffffff`) achieves **`7.34:1`**.
- **6-Tier Status Ink Calibration**:
  - Always render text labels with the dedicated `-ink` token while reserving raw canonical fills (`#ff3838`, `#ffb302`, `#fce83a`, `#56f000`, `#2dccff`, `#9ea7b0`) strictly for `<AstroStatusSymbol>` vector glyphs and indicator pips:
    - Light on `#ffffff`: Critical `#b81414` (**`6.67:1`**), Serious `#8a5600` (**`6.16:1`**), Caution `#6e5c00` (**`6.58:1`**), Normal `#1f6b00` (**`6.64:1`**), Standby `#005c7a` (**`7.47:1`**), Off `#4b5661` (**`7.49:1`**).
    - Dark on `#172635`: Critical `#ff7a7a` (**`6.09:1`**), Serious `#ffc94d` (**`10.05:1`**), Caution `#fdf072` (**`13.10:1`**), Normal `#82f542` (**`11.05:1`**), Standby `#72dcff` (**`9.81:1`**), Off `#b9c2ca` (**`8.52:1`**).
- **Color-Blind Redundancy**: Never convey spacecraft health through color alone; every status badge must display its distinct geometric `<AstroStatusSymbol>` shape alongside text.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** decorate space consoles with purple/magenta sci-fi neon gradients, frosted glassmorphism blurs, or glowing holographic borders — authentic ground control prioritizes dark-adapted contrast, crisp `1px` hairlines, and visual quiet.
2. **DO NOT** place `#ffffff` text on dark-mode `--ast-accent` (`#4dacff`), or render raw `#fce83a` / `#56f000` / `#2dccff` text directly on Daylight `#ffffff` panels — always use `--ast-ink-on-accent` and the calibrated `-ink` status tokens.
3. **DO NOT** replace the 6-tier geometric `<AstroStatusSymbol>` shapes with uniform colored circles — color-blind operators rely on diamond, square, triangle, circle, framed-square, and slashed-ring silhouettes.
4. **DO NOT** use `--ast-accent` Interactive Blue to signify healthy or standby spacecraft status — keep blue controls strictly separate from operational health tiers.
5. **DO NOT** allow live UTC clocks, elevation angles, or countdown timers to render without `--ast-font-mono` + `.ast-tabular`, and never apply bouncy springs or hover-lift translations to telemetry panels.
6. **DO NOT** inflate button or panel radii beyond `2px–4px` (`--ast-radius-sm` / `--ast-radius-md` / `--ast-radius-lg`) outside `AstroSwitch` tracks.
7. **DO NOT** include real military, defense contractor, or US Space Force emblems — keep every mission screen clean-room under `Orbital Telemetry Network (OTN)` and `OtnMark`.
