# DESIGN.md — Microsoft Fluent 2 Cross-Platform Design System (Official Alignment Spec)

> Unofficial clean-room study aligned to **`fluent2.microsoft.design`** and **Fluent UI v9 (`@fluentui/tokens`)**: `Segoe UI Variable` type stack, `100ms cubic-bezier(0.33, 0, 0.67, 1)` standard transitions, Mica & Acrylic dual materials, crisp Fluent 2 **Stroke** borders with calm neutral hover (zero deprecated Fluent 1 Reveal Highlight), monotonic Dark Mode neutral surface progression (`#1f1f1f → #292929 → #333333 → #3d3d3d`), official **`TabList`** (`FluentTabList`), Communication Blue (`#0f6cbd` / `#115ea3` / `#479ef5`), and `Shadow2`–`Shadow64` dual-layer elevation.

---

## 1. Philosophy & Visual Thesis: Calm Atmospheric Materials & Stroke Hierarchy

Microsoft Fluent 2 evolved past Fluent 1's pointer-tracking spotlight borders into a calm, cross-platform productivity architecture anchored by **Mica**, **Acrylic**, and disciplined **Stroke** layering:

1. **Mica vs. Acrylic — Strict Material Separation**:
   - **Mica (`.fl2-mica-canvas`)**: An opaque, low-contrast ambient window canvas (`#f3f3f3` Light / `#1f1f1f` Dark) infused with whisper-subtle sky-indigo-teal tints (`--fl2-mica-tint-a/b/c`). Mica belongs strictly to long-lived application bases, navigation panes, and workspace roots.
   - **Acrylic (`.fl2-acrylic`, `.fl2-acrylic-thin`)**: A frosted translucent surface (`blur(28px) saturate(1.55)` over `rgba(252,252,252,0.78)` Light / `rgba(44,44,44,0.76)` Dark) sealed with a `1px` specular inner top rim (`--fl2-acrylic-border`) and `Shadow16`. Reserve Acrylic strictly for transient surfaces — command flyouts, Copilot side panes, and sign-in dialogs.
   - **Stroke-Layered Solid Cards (`.fl2-card`, `.fl2-card-interactive`)**: Primary documents, grouped settings, and feature tiles sit on opaque elevated surfaces (`--fl2-surface-2`: `#ffffff` Light / `#292929` Dark) framed by `--fl2-stroke-2`. On hover, interactive tiles calm-shift to `--fl2-surface-hover` + `--fl2-stroke-1` + `Shadow8` — never Fluent 1 radial light sweeps.
2. **Monotonic Dark Mode Elevation (`@fluentui/tokens`)**:
   - In `.dark`, neutral surfaces **step lighter monotonically as elevation rises** so layered UI remains clear without harsh white outlines: `--fl2-surface-1 (#1f1f1f)` → `--fl2-surface-2 (#292929)` → `--fl2-surface-3 (#333333)` → `--fl2-surface-4 (#3d3d3d)`.
3. **Communication Blue Restraint (`#0f6cbd` / `#115ea3` / `#479ef5`)**:
   - Light Mode deploys `#0f6cbd` across primary buttons, active `TabList` underline bars, `3px × 16px` vertical nav-rail indicators, and `2px` animated input bottom rules.
   - Dark Mode splits solid button fill (`--fl2-brand: #115ea3` paired with `#ffffff` ink) from luminous foreground accents (`--fl2-brand-fg: #479ef5` for links, active `TabList` bars, and focus outlines).

---

## 2. Color & Surface Hierarchy (Complete Dual-Mode Token Table)

| Token (`tokens.css`)                                     | Light Mode (`:root` Default)                  | Dark Mode (`.dark`, Monotonic)                | Fluent UI v9 Surface / Semantic Role                         |
| :------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- | :----------------------------------------------------------- |
| `--fl2-mica-base` / `--fl2-mica-alt`                     | `#f3f3f3` / `#eceef2`                         | `#1f1f1f` / `#1a1a1a`                         | Root Mica window canvas & recessed workspace strip           |
| `--fl2-surface-1`                                        | `#f5f5f5`                                     | `#1f1f1f`                                     | Level 1 base / recessed neutral layer                        |
| `--fl2-surface-2`                                        | `#ffffff`                                     | `#292929`                                     | Level 2 primary `.fl2-card`, document sheets, inputs         |
| `--fl2-surface-3`                                        | `#fafafa`                                     | `#333333`                                     | Level 3 secondary raised trays, card headers                 |
| `--fl2-surface-4`                                        | `#f0f0f0`                                     | `#3d3d3d`                                     | Level 4 top nested chips, `.fl2-skeleton` placeholders       |
| `--fl2-surface-hover` / `--fl2-surface-pressed`          | `#f5f5f5` / `#e0e0e0`                         | `#333333` / `#2e2e2e`                         | Interactive card & button neutral hover/pressed fills        |
| `--fl2-surface-selected`                                 | `#ebebeb`                                     | `#3d3d3d`                                     | Active navigation rail item & selected list row              |
| `--fl2-acrylic-bg` / `--fl2-acrylic-thin-bg`             | `rgba(252,252,252,0.78)` / `0.64`             | `rgba(44,44,44,0.76)` / `rgba(38,38,38,0.64)` | Frosted transient flyouts, Copilot panes & dialogs           |
| `--fl2-ink-1`                                            | `#242424`                                     | `#ffffff`                                     | Primary headings, document prose, active nav labels          |
| `--fl2-ink-2`                                            | `#424242`                                     | `#d6d6d6`                                     | Secondary body copy, ribbon commands, persona roles          |
| `--fl2-ink-3` / `--fl2-ink-4`                            | `#616161` / `#707070`                         | `#adadad` / `#999999`                         | Helper captions, timestamps, subtle metadata                 |
| `--fl2-stroke-1` / `--fl2-stroke-2`                      | `#d1d1d1` / `#e0e0e0`                         | `#666666` / `#3d3d3d`                         | Interactive/hovered control stroke vs resting card divider   |
| `--fl2-stroke-control-bottom`                            | `#b3b3b3`                                     | `rgba(255, 255, 255, 0.18)`                   | Subtle physical bottom bevel stroke on `.fl2-input-shell`    |
| `--fl2-stroke-focus`                                     | `#0f6cbd`                                     | `#479ef5`                                     | `2px` `.fl2-focus` outline & focused input bottom accent bar |
| `--fl2-brand` / `--fl2-brand-on-fill`                    | `#0f6cbd` / `#ffffff`                         | `#115ea3` / `#ffffff`                         | Solid primary button & compound CTA fill + label ink         |
| `--fl2-brand-hover` / `--fl2-brand-pressed`              | `#115ea3` / `#0c3b5e`                         | `#0f6cbd` / `#0c3b5e`                         | Primary CTA hover & pressed transitions                      |
| `--fl2-brand-fg` / `--fl2-brand-tint`                    | `#0f6cbd` / `#ebf3fc`                         | `#479ef5` / `rgba(71,158,245,0.16)`           | Inline brand links, active nav icons & soft brand badges     |
| `--fl2-success-bg` / `--fl2-success-fg`                  | `#f1faf1` / `#0e700e`                         | `rgba(84,176,84,0.16)` / `#7fd67f`            | Success banners, sync confirmation badges                    |
| `--fl2-warning-bg` / `--fl2-warning-fg`                  | `#fff9f5` / `#bc4b09`                         | `rgba(242,198,97,0.16)` / `#f8d277`           | Quota & pending review warning callouts                      |
| `--fl2-danger-bg` / `--fl2-danger-fg`                    | `#fdf3f4` / `#b10e1c`                         | `rgba(220,98,109,0.18)` / `#f08e97`           | `.fl2-input-error` underline, destructive alerts             |
| `--fl2-info-bg` / `--fl2-info-fg`                        | `#ebf3fc` / `#0f6cbd`                         | `rgba(71,158,245,0.16)` / `#77b7f7`           | Informational tips & sync banners                            |
| `--fl2-presence-available` / `busy` / `away` / `offline` | `#107c10` / `#c50f1f` / `#eaa300` / `#616161` | `#54b054` / `#dc626d` / `#f2c661` / `#adadad` | Live 5-state avatar `FluentPresenceBadge` indicators         |

---

## 3. Typography & Cross-Platform `Segoe UI Variable` Hierarchy

- **Primary UI Sans (`--fl2-font-sans`)**: `"Segoe UI Variable", "Segoe UI", "Segoe UI Web (West European)", "Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", "Microsoft YaHei UI", sans-serif` — renders native Segoe UI Variable on Windows and transitions effortlessly to Inter + PingFang SC / Noto Sans SC on macOS, Linux, and mobile (**zero Songti**).
- **Technical Monospace (`--fl2-font-mono`)**: `"JetBrains Mono", "Cascadia Mono", ui-monospace, "SF Mono", Consolas, monospace` with `tabular-nums` for shadow ramp names, motion bezier readouts, version tags, and document telemetry.

| Fluent 2 Type Ramp         | Size / Line-Height   | Weight            | Usage                                                                        |
| :------------------------- | :------------------- | :---------------- | :--------------------------------------------------------------------------- |
| **Display / Title 1**      | `28px–40px` / `1.2`  | `600`, `-0.02em`  | Productivity suite hero headlines, welcome banners                           |
| **Title 2 / Title 3**      | `20px–24px` / `1.28` | `600`, `-0.015em` | Workspace page titles, document headings                                     |
| **Subtitle 1 / 2**         | `16px–18px` / `1.38` | `600`, `-0.01em`  | Grouped settings headers, Copilot side-pane header                           |
| **Body 1 / Body 1 Strong** | `14px` / `1.43`      | `400` / `600`     | Primary document prose, button labels, `TabList` labels                      |
| **Caption 1 / Caption 2**  | `12px` / `1.33`      | `400–500`         | Secondary descriptions (`FluentCompoundButton`), timestamps, presence labels |

---

## 4. Layout Rhythm, `Shadow2`–`Shadow64` Elevation & Radius Hierarchy

### Dual-Layer Elevation Ramp (`tokens.css`)

- `--fl2-shadow-2`: resting `.fl2-card`, Command Ribbon bars (`0 0 2px + 0 1px 2px`).
- `--fl2-shadow-4`: elevated interactive cards and floating badges.
- `--fl2-shadow-8`: hovered `.fl2-card-interactive`, `.fl2-acrylic-thin` tooltips; `--fl2-shadow-brand-8` for emphasized brand surfaces.
- `--fl2-shadow-16`: `.fl2-acrylic` Copilot side panes, context menus, command flyouts.
- `--fl2-shadow-28`: organization sign-in dialogs and priority panels.
- `--fl2-shadow-64`: top-level modal sheets above `--fl2-smoke-backdrop`.

### Layout Cadence & Radius Scale

- **Productivity Suite Shell**: Top `FluentRibbonBar` + `240px` left navigation pane on `.fl2-mica-canvas` (active item marked by a `3px × 16px` rounded vertical pill in `--fl2-brand-fg`) + opaque `--fl2-surface-2` main document canvas + optional right-docked `320px–360px` `.fl2-acrylic` Copilot side pane. Collapse cleanly on `< 768px` down to `390px` with `min-w-0` on flex/grid containers and `overflow-x-auto` on ribbon/table strips.
- **Radius Ladder**: `--fl2-radius-none` (`0px`), `--fl2-radius-sm` (`2px`), `--fl2-radius-md` (`4px` buttons, `.fl2-input-shell`, `.fl2-skeleton`), `--fl2-radius-lg` (`8px` `.fl2-card`, grouped settings rows), `--fl2-radius-xl` (`12px` Acrylic dialogs & flyouts), `--fl2-radius-pill` (`9999px` avatars, presence badges, switches).

---

## 5. Component Rules, Interactive States & Fast-Out/Slow-In Motion

### Official Fluent 2 Primitives & `1.5px` System Iconography

- **Primitives**: `FluentPrismMark`, `FluentIcon`, `FluentCard`, `FluentButton`, `FluentCompoundButton`, `FluentTabList`, `FluentRibbonBar`, `FluentPersona`, `FluentPresenceBadge`, `FluentBadge`, `FluentSwitch`, `FluentInput`, `FluentSpinner`, and `FluentSkeleton`.
- **Official Naming Law**: Always use `TabList` (`FluentTabList`), never deprecated Fluent UI v8 `Pivot`.
- **Icon Calibration (`1.5px` Rounded Stroke)**: `FluentIcon` (`lucide-react`) uses `1.6px` at `14px` badges, `1.5px` at `16px–18px` ribbons/nav rails, and `1.45px` at `22px` compound buttons. Active nav icons switch from `--fl2-ink-2` to `--fl2-brand-fg`.

### Component State & Boundary Matrix

| Component                              | Default                                                                       | Hover                                                              | Active / Focus-Visible                                                                   | Disabled / Loading / Error                                                                             |
| :------------------------------------- | :---------------------------------------------------------------------------- | :----------------------------------------------------------------- | :--------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------- |
| **`FluentButton` (Primary)**           | `--fl2-brand` bg, `--fl2-brand-on-fill` ink, `4px` radius                     | `--fl2-brand-hover` (`100ms`, `.fl2-control`)                      | `--fl2-brand-pressed` + `scale(0.985)` (`50ms`); `.fl2-focus` `2px` `--fl2-stroke-focus` | `disabled`: muted surface + `--fl2-ink-disabled`; `loading`: `aria-busy="true"` + `<FluentSpinner>`    |
| **`FluentCard` (Interactive)**         | `.fl2-card-interactive`: `--fl2-surface-2`, `--fl2-stroke-2`, `Shadow2`       | `--fl2-surface-hover`, `--fl2-stroke-1`, `Shadow8` (`100ms–200ms`) | Pressed surface tint + `.fl2-focus` ring                                                 | Zero Reveal Highlight cursor spotlights                                                                |
| **`FluentInput` (`.fl2-input-shell`)** | `--fl2-surface-2`, `--fl2-stroke-1`, bottom `--fl2-stroke-control-bottom`     | Subtle stroke shift (`100ms`)                                      | `::after` expands `2px` `--fl2-stroke-focus` underline (`scaleX(0 → 1)` in `200ms`)      | `.fl2-input-error`: `--fl2-danger-fg` border & underline, `aria-invalid="true"`, inline `role="alert"` |
| **`FluentTabList`**                    | Horizontal tab strip, `--fl2-ink-2` resting labels                            | `--fl2-surface-subtle-hover`                                       | Selected item shows `3px` rounded bottom `--fl2-brand-fg` indicator (`200ms`)            | Keyboard ArrowLeft/ArrowRight navigation                                                               |
| **`FluentPersona` & `Presence`**       | Circular avatar + `FluentPresenceBadge` SVG (Available/Busy/Away/DND/Offline) | `--fl2-surface-subtle-hover`                                       | Distinct geometric status glyphs inside presence dot                                     | Color + shape redundancy (check, solid, clock, dash, ring)                                             |

### Fast-Out / Slow-In Motion Ladder

| Token                       | Value             | Curve (`tokens.css`)                                       | Intended Role                                                      |
| :-------------------------- | :---------------- | :--------------------------------------------------------- | :----------------------------------------------------------------- |
| `--fl2-dur-ultrafast`       | `50ms`            | `--fl2-ease-standard` (`cubic-bezier(0.33, 0, 0.67, 1)`)   | Tactile press compression (`scale(0.985)`), check marks            |
| `--fl2-dur-fast`            | `100ms`           | `--fl2-ease-standard`                                      | Button hovers, Stroke upgrades, row selection washes               |
| `--fl2-dur-normal`          | `200ms`           | `--fl2-ease-decelerate` (`cubic-bezier(0.1, 0.9, 0.2, 1)`) | `TabList` underline glide, input bottom bar expand, `Shadow8` lift |
| `--fl2-dur-slow` / `slower` | `300ms` / `500ms` | `--fl2-ease-decelerate`                                    | Acrylic flyout reveal (`.fl2-flyout-enter`), connected panels      |

All transitions and animations collapse cleanly to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every neutral tier, Communication Blue control, and semantic callout is verified mathematically to exceed **WCAG 2.1 AA (`>= 4.5:1` normal text, `>= 3:1` UI borders & icons)** across Light and Dark themes:

- **Neutral Ink Hierarchy**:
  - Light (`:root`): `--fl2-ink-1` (`#242424`) on `#ffffff` = **`15.52:1`**; `--fl2-ink-2` (`#424242`) = **`10.05:1`**; `--fl2-ink-3` (`#616161`) on `#ffffff` = **`6.19:1`** and on `--fl2-mica-base` (`#f3f3f3`) = **`5.58:1`**.
  - Dark (`.dark`): `--fl2-ink-1` (`#ffffff`) on `--fl2-surface-2` (`#292929`) = **`14.55:1`**; `--fl2-ink-2` (`#d6d6d6`) = **`10.01:1`**; `--fl2-ink-3` (`#adadad`) = **`6.48:1`**.
- **Communication Blue Dual-Token Polarity Rule**:
  - Light Mode: `--fl2-brand` (`#0f6cbd`) achieves **`5.38:1`** both with `#ffffff` (`--fl2-brand-on-fill`) on solid buttons AND as `--fl2-brand-fg` text on `#ffffff` cards.
  - Dark Mode: Never fill a button with bright `--fl2-brand-fg` (`#479ef5`) + white text (only `2.83:1` — fails AA!). Always fill Dark primary buttons with `--fl2-brand` (`#115ea3`, **`6.66:1`** with `#ffffff`) and use `--fl2-brand-fg` (`#479ef5`, **`5.18:1`** on `#292929`) strictly for links, focus outlines, and active icons.
- **Semantic Callouts & Badges**:
  - Light: Success `#0e700e` on `#f1faf1` (**`5.89:1`**), Warning `#bc4b09` on `#fff9f5` (**`4.85:1`**), Danger `#b10e1c` on `#fdf3f4` (**`6.55:1`**), Info `#0f6cbd` on `#ebf3fc` (**`4.81:1`**).
  - Dark on `#292929`: Success `#7fd67f` (**`8.19:1`**), Warning `#f8d277` (**`10.03:1`**), Danger `#f08e97` (**`6.25:1`**).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** revive deprecated Fluent 1 `Reveal Highlight` cursor-following border spotlights on Fluent 2 cards — use calm Stroke upgrades (`--fl2-stroke-2 → --fl2-stroke-1`), neutral hover tints, and `Shadow8`.
2. **DO NOT** invert Dark Mode elevation by making elevated cards darker than the base canvas — strictly preserve monotonic lightening (`#1f1f1f → #292929 → #333333 → #3d3d3d`).
3. **DO NOT** use `#479ef5` (`--fl2-brand-fg`) as a filled button background with white text in Dark Mode — always use `--fl2-brand` (`#115ea3`) for filled Dark buttons.
4. **DO NOT** use legacy Fluent UI v8 `Pivot` naming — use Fluent 2's official `TabList` (`FluentTabList`).
5. **DO NOT** flood primary document reading areas or dense settings forms with heavy Acrylic blur — reserve `.fl2-acrylic` strictly for transient flyouts, Copilot panes, and dialogs.
6. **DO NOT** apply bouncy spring overshoot to desktop controls, embed proprietary Microsoft / Windows / Office logos, or allow Simplified Chinese copy to fall back to Songti serif.
