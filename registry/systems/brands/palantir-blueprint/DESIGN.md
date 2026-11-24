# DESIGN.md — Palantir Blueprint Design System (Aegis Ontology Workbench Spec)

> Unofficial clean-room open-source study inspired by **Palantir Blueprint** (`github.com/palantir/blueprint`, `blueprintjs.com/docs/`, Apache-2.0). Built for desktop-class ultra-dense intelligence, ontology modeling, and industrial data-operations workbenches: cool slate-dark surface layering (`#1c2127` / `#252a31` / `#2f343c` / `#14181d`) paired with crisp cool-gray Light Mode (`#f6f7f9` / `#ffffff` / `#edeff2` / `#e5e8eb`), `30px` compact desktop controls, subtle tactile bevel and inset depth, four operational intents, and monospace entity data tags. All entities (`Aegis Ontology Workbench` / 盾构本体工作台) and telemetry streams are clean-room fictional assets with zero Palantir trademarks.

---

## 1. Philosophy & Visual Thesis: Desktop-Class Analytical Density

Consumer web design optimizes for single-action conversion and generous breathing room. Intelligence and data-operations workbenches solve the opposite problem: an operator must inspect dozens of linked ontology objects, cross-filter sensor fusion tables, trace lineage hashes, and validate security markings inside a single viewport without losing spatial orientation.

1. **Four-Tier Cool Slate-Dark Depth (`#1c2127` → `#252a31` → `#2f343c`, recessed `#14181d`)**: Instead of flat pitch-black voids or blurred glass cards, Blueprint organizes desktop panes along cool blue-slate luminance steps. Recessed input wells (`--blp-surface-inset`) sink darker than the canvas, toolbars and data panels sit on `--blp-surface`, and popovers or selected inspector cards step up to `--blp-surface-elevated`.
2. **Uncompromising `30px` Control Ergonomics**: Standard desktop buttons, select menus, search inputs, segmented button groups, and table toolbars lock to `--blp-control-h` (`30px`), with `--blp-control-h-sm` (`24px`) for inline cell actions and `--blp-control-h-lg` (`38px`) reserved for primary form submits. Sharp `2px–3px` radii (`--blp-radius-xs`, `--blp-radius-sm`) keep dense rows crisp and grid-aligned.
3. **Micro-Bevel & Inset Tactility**: Interactive desktop controls should feel physically clickable even at `30px` height. Buttons carry `--blp-shadow-bevel` (a subtle `1px` top highlight and bottom rim shadow), while text inputs and query bars carry `--blp-shadow-inset` so writable fields read instantaneously differently from read-only cells.
4. **Intent-Driven Operational Semantics**: Color never decorates empty chrome. Saturated intent fills (`--blp-primary`, `--blp-success`, `--blp-warning`, `--blp-danger`, `--blp-indigo`) appear only on actionable CTAs, callout accents, graph relation edges, and monospace entity tags.

---

## 2. Color & Surface Hierarchy (`.dark` Default + `:root` Light)

Every surface, intent fill, soft tint, and text ink token is defined symmetrically across Dark Mode (`.dark`, default desktop posture) and Light Mode (`:root`, high-ambient control room posture):

| CSS Token (`tokens.css`)                     | Dark Mode (`.dark`, Default)                              | Light Mode (`:root`)                                | Workbench Semantic Role                                                                    |
| :------------------------------------------- | :-------------------------------------------------------- | :-------------------------------------------------- | :----------------------------------------------------------------------------------------- |
| `--blp-bg`                                   | `#1c2127`                                                 | `#f6f7f9`                                           | Primary desktop workbench canvas backdrop                                                  |
| `--blp-surface`                              | `#252a31`                                                 | `#ffffff`                                           | Toolbar strips, ontology tables, inspector panes                                           |
| `--blp-surface-elevated`                     | `#2f343c`                                                 | `#edeff2`                                           | Elevated sub-cards, popovers, button backgrounds, skeleton bars                            |
| `--blp-surface-hover`                        | `#383e47`                                                 | `#e5e8eb`                                           | Table row hover washes and active beveled control hover                                    |
| `--blp-surface-inset`                        | `#14181d`                                                 | `#e5e8eb`                                           | Recessed text inputs, query wells, sunken numeric fields                                   |
| `--blp-surface-code`                         | `#171b21`                                                 | `#f0f2f5`                                           | Monospace query blocks, lineage SHA diffs, audit payloads                                  |
| `--blp-ink`                                  | `#f6f7f9`                                                 | `#1c2127`                                           | Primary headings, active cell values, entity titles                                        |
| `--blp-ink-secondary`                        | `#c5cbd3`                                                 | `#404854`                                           | Body descriptions, inspector property values, secondary labels                             |
| `--blp-ink-muted`                            | `#a2acb9`                                                 | `#586270`                                           | Table column headers, timestamps, coordinate metadata, helper hints                        |
| `--blp-primary` / `--blp-primary-hover`      | `#2d72d2` / `#215db0`                                     | `#2d72d2` / `#215db0`                               | Primary Cobalt intent CTA fill and active toggle bar                                       |
| `--blp-primary-ink` / `--blp-primary-soft`   | `#8abbff` / `rgba(76, 144, 240, 0.18)`                    | `#184a90` / `rgba(45, 114, 210, 0.13)`              | Primary text links, cobalt entity tags, active query highlights                            |
| `--blp-ink-on-primary`                       | `#ffffff`                                                 | `#ffffff`                                           | Foreground text on `--blp-primary` and `--blp-primary-hover`                               |
| `--blp-success` / `--blp-success-hover`      | `#1c6e42` / `#155934`                                     | `#1c6e42` / `#155934`                               | Verified sync CTA, healthy pipeline status fill                                            |
| `--blp-success-ink` / `--blp-success-soft`   | `#72ca9b` / `rgba(50, 164, 103, 0.18)`                    | `#165a36` / `rgba(28, 110, 66, 0.13)`               | Verified integrity tags, green lineage badges (`--blp-ink-on-success`: `#ffffff`)          |
| `--blp-warning` / `--blp-warning-hover`      | `#ec9a3c` / `#d9822b`                                     | `#ec9a3c` / `#d9822b`                               | Elevated watch-list action fill (`--blp-ink-on-warning`: `#111418` dark / `#1c2127` light) |
| `--blp-warning-ink` / `--blp-warning-soft`   | `#fbb360` / `rgba(236, 154, 60, 0.18)`                    | `#77450d` / `rgba(217, 130, 43, 0.16)`              | Degraded telemetry tags, anomaly review callouts                                           |
| `--blp-danger` / `--blp-danger-hover`        | `#c23030` / `#a82a2a`                                     | `#c23030` / `#a82a2a`                               | Revoke/quarantine destructive CTA (`--blp-ink-on-danger`: `#ffffff`)                       |
| `--blp-danger-ink` / `--blp-danger-soft`     | `#fa999c` / `rgba(231, 106, 110, 0.18)`                   | `#a82a2a` / `rgba(194, 48, 48, 0.13)`               | Critical fault tags, inline validation alerts, restricted clearance badges                 |
| `--blp-indigo` / `--blp-indigo-ink`          | `#9179f2` / `#c2b3fc`                                     | `#624ac6` / `#5139a6`                               | Synthetic sensor-fusion relations (`--blp-indigo-soft` badge wash)                         |
| `--blp-border` / `--blp-border-strong`       | `#383e47` / `#4f5866`                                     | `#d3d8de` / `#abb3bf`                               | `1px` structural panel frames, beveled button rims, active dividers                        |
| `--blp-border-focus` / `--blp-border-danger` | `#8abbff` / `rgba(250, 153, 156, 0.55)`                   | `#2d72d2` / `rgba(194, 48, 48, 0.55)`               | Keyboard focus ring border and invalid form control rim                                    |
| `--blp-divider` / `--blp-grid-line`          | `rgba(255, 255, 255, 0.12)` / `rgba(246, 247, 249, 0.07)` | `rgba(17, 20, 24, 0.12)` / `rgba(28, 33, 39, 0.08)` | Toolbar vertical separators and SVG graph coordinate gridlines                             |

---

## 3. Typography & CJK Discipline

Desktop analytical interfaces demand rapid horizontal scanning across mixed Latin identifiers, numeric telemetry, and Simplified Chinese operational labels:

- **UI & Inspector Stack (`--blp-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Compact `12px–14px` body sizes preserve desktop information density while avoiding hairline illegibility on standard DPI displays.
- **Monospace Data & Lineage Stack (`--blp-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Mandatory for entity RIDs (`rid.vessel.8841`), pipeline commit SHAs, ISO-8601 timestamps, classification codes (`TIER-2`), and DSL query expressions.
- **CJK Safety & Line-Height**: Putting `"PingFang SC"`, `"Noto Sans SC"`, and `"Hiragino Sans GB"` immediately behind `"Inter"` guarantees crisp sans-serif Chinese characters with zero Songti fallback. Chinese body sentences keep `line-height: 1.55` while dense `30px` table cells and tags lock to `1.25–1.35`.
- **Tabular Numeric Alignment (`.blp-tabular`)**: Always apply `.blp-tabular` (`font-variant-numeric: tabular-nums`) to latency counters, confidence scores, geospatial coordinates, and row indices so live updates never cause column jitter.

| Type Role                    | Font Token        | Size / Line-Height   | Weight    | Workbench Application                                                 |
| :--------------------------- | :---------------- | :------------------- | :-------- | :-------------------------------------------------------------------- |
| **Workbench Title**          | `--blp-font-sans` | `22px–26px` / `1.2`  | `600`     | Overview header, mission domain banner                                |
| **Pane / Card Header**       | `--blp-font-sans` | `13px–14px` / `1.3`  | `600`     | Split pane titles, inspector section bars, callout titles             |
| **Compact Control / Cell**   | `--blp-font-sans` | `12px–13px` / `1.35` | `400–500` | `30px` button labels, dense table rows, filter chips                  |
| **Metadata / Table TH**      | `--blp-font-sans` | `11px` / `1.25`      | `600`     | Uppercase tracked column headers, pane sub-labels (`--blp-ink-muted`) |
| **Entity Tag / RID / Query** | `--blp-font-mono` | `11px–12px` / `1.4`  | `500`     | Monospace tags, lineage commits, DSL query inputs                     |

---

## 4. Layout Rhythm, Density & 390px Safety

1. **Compact Control Cadence**: Default interactive controls use `--blp-control-h` (`30px`) with `8px–10px` horizontal padding; compact inline table actions use `--blp-control-h-sm` (`24px`); primary form submissions may step up to `--blp-control-h-lg` (`38px`).
2. **Tight Sharp Radii**: Keep `--blp-radius-xs` (`2px`) for micro badges and tag chips, `--blp-radius-sm` (`3px`) for buttons, inputs, and segmented controls, `--blp-radius-md` (`4px`) for workbench panels, callouts, and inspector drawers, and `--blp-radius-pill` (`9999px`) strictly for live heartbeat dots and toggle thumbs.
3. **Split-Pane Desktop Anatomy**: Pair a top `30px`-control workbench toolbar with a primary table or SVG graph canvas (`lg:col-span-8`) and an adjacent property inspector (`lg:col-span-4`) separated by `1px solid var(--blp-border)` and `--blp-shadow-card`.
4. **390px & 540px Mobile Overflow Safety**: Every scene container enforces `overflow-x-hidden`, every grid column applies `min-w-0`, all multi-column ontology tables and monospace lineage strips sit inside `overflow-x-auto` scroll wrappers, and toolbar button groups wrap cleanly (`flex-wrap`) so zero horizontal clipping occurs on narrow `390px` viewports.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **Clean-Room Emblem & Icons**: `AegisFacetMark` (geometric isometric hex-node lattice) and `BlpIcon` (`lucide-react` at `1.7px` stroke width across `xs:12px`, `sm:14px`, `md:16px`, `lg:20px`).
- **30px Beveled Controls**: `BlpButton` (`default`, `primary`, `success`, `warning`, `danger`, `minimal`) combining `.blp-bevel`, `.blp-btn-motion`, `.blp-focus-ring`, and embedded `BlpSpinner` loading states.
- **Dense Data Surfaces**: `BlpPanel` (compact header bar + `--blp-shadow-card`), `BlpCallout` (intent-tinted left stripe + icon + title), `BlpTag` (monospace entity tags with optional dot and interactive toggle), `BlpSegmentedControl` (beveled desktop mode switch).
- **Inset Form Primitives**: `BlpInputGroup` (recessed `--blp-surface-inset` + `.blp-inset`, `aria-invalid`, inline `role="alert"` error messaging), `BlpSwitch`, and `BlpSkeleton`.

### 7-State Interactive Boundary Matrix

| Component                 | Default                                                                   | Hover                          | Focus-Visible                                                  | Active / Selected                       | Disabled / Loading / Error                                                   |
| :------------------------ | :------------------------------------------------------------------------ | :----------------------------- | :------------------------------------------------------------- | :-------------------------------------- | :--------------------------------------------------------------------------- |
| **`BlpButton` (Default)** | `--blp-surface-elevated` + `--blp-shadow-bevel` + `1px` `--blp-border`    | `--blp-surface-hover` (`90ms`) | `.blp-focus-ring`: `--blp-border-focus` + `--blp-shadow-focus` | Inset press shadow                      | `opacity-45 cursor-not-allowed`; `loading` shows `BlpSpinner` + `aria-busy`  |
| **`BlpButton` (Intent)**  | `--blp-primary` / `success` / `warning` / `danger` + `--blp-shadow-bevel` | Matching `-hover` token        | `--blp-shadow-focus` outer halo                                | Pressed bevel                           | `disabled` dims cleanly; `loading` preserves `30px` height                   |
| **`BlpInputGroup`**       | `--blp-surface-inset` + `--blp-shadow-inset` + `1px` `--blp-border`       | `--blp-border-strong`          | `--blp-border-focus` + inset & focus ring                      | Caret active                            | `.blp-input-error` (`--blp-danger` + `--blp-shadow-danger`) + `role="alert"` |
| **`BlpTag` (Monospace)**  | Soft intent tint + calibrated `-ink` text, `--blp-radius-xs`              | Elevated border contrast       | `.blp-focus-ring` when interactive                             | `aria-pressed="true"` solid rim         | Compact `20px–22px` height with `.blp-tabular`                               |
| **Table Row**             | `--blp-surface` + `1px` `--blp-divider`                                   | `--blp-surface-hover` (`90ms`) | Keyboard row button focus ring                                 | `--blp-primary-soft` wash + left accent | Zero-match empty panel with one-click filter reset                           |

### Deterministic Desktop Motion

| Token             | Value                        | Choreography Role                                                                                    |
| :---------------- | :--------------------------- | :--------------------------------------------------------------------------------------------------- |
| `--blp-dur-fast`  | `90ms`                       | Beveled button hover, tag filter toggles, segmented switches (`.blp-btn-motion`, `.blp-input-shell`) |
| `--blp-dur-panel` | `150ms`                      | Inspector pane updates and callout mounts (`.blp-panel-in`)                                          |
| `--blp-dur-graph` | `220ms`                      | Directed SVG ontology graph node highlight and edge emphasis                                         |
| `--blp-ease-snap` | `cubic-bezier(0.2, 0, 0, 1)` | Crisp zero-overshoot deceleration across all desktop interactions                                    |

All transitions and keyframes (`blp-panel-in`, `blp-pulse-live`, `blp-spin`, `blp-shimmer`) collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background pair across Dark (`.dark`, default) and Light (`:root`) polarities exceeds **WCAG 2.1 AA (`>= 4.5:1`)** — including muted metadata on elevated surfaces and alpha-tinted monospace tags:

- **Dark Mode (`.dark`) Text & Surfaces**:
  - `--blp-ink` (`#f6f7f9`) on `--blp-surface` (`#252a31`) = **`13.47:1`** (AAA); on `--blp-surface-elevated` (`#2f343c`) = **`11.68:1`**.
  - `--blp-ink-secondary` (`#c5cbd3`) on `--blp-surface` (`#252a31`) = **`8.84:1`**; on `--blp-surface-elevated` (`#2f343c`) = **`7.67:1`**.
  - `--blp-ink-muted` (`#a2acb9`) on `--blp-surface` (`#252a31`) = **`6.28:1`**; on `--blp-surface-elevated` (`#2f343c`) = **`5.45:1`**.
- **Light Mode (`:root`) Text & Surfaces**:
  - `--blp-ink` (`#1c2127`) on `--blp-surface` (`#ffffff`) = **`16.20:1`**; on `--blp-surface-elevated` (`#edeff2`) = **`14.06:1`**.
  - `--blp-ink-secondary` (`#404854`) on `--blp-surface` (`#ffffff`) = **`9.24:1`**; on `--blp-surface-elevated` (`#edeff2`) = **`8.02:1`**.
  - `--blp-ink-muted` (`#586270`) on `--blp-surface` (`#ffffff`) = **`6.18:1`**; on `--blp-surface-elevated` (`#edeff2`) = **`5.37:1`**.
- **Intent CTAs (Both Polarities)**:
  - Primary `--blp-ink-on-primary` (`#ffffff`) on `--blp-primary` (`#2d72d2`) = **`4.72:1`** (and **`6.45:1`** on `--blp-primary-hover: #215db0`).
  - Success `--blp-ink-on-success` (`#ffffff`) on `--blp-success` (`#1c6e42`) = **`6.25:1`**.
  - Warning `--blp-ink-on-warning` (`#111418` Dark / `#1c2127` Light) on `--blp-warning` (`#ec9a3c`) = **`8.14:1`** Dark / **`7.14:1`** Light — never render white text on amber warning buttons!
  - Danger `--blp-ink-on-danger` (`#ffffff`) on `--blp-danger` (`#c23030`) = **`5.59:1`**.
- **Monospace Tags & Callout Text**:
  - Dark mode tags on `--blp-surface` (`#252a31`): Primary `#8abbff` = **`5.63:1`**, Success `#72ca9b` = **`5.65:1`**, Warning `#fbb360` = **`5.80:1`**, Danger `#fa999c` = **`5.43:1`**, Indigo `#c2b3fc` = **`5.79:1`**.
  - Light mode tags on `--blp-surface` (`#ffffff`): Primary `#184a90` = **`7.32:1`**, Success `#165a36` = **`6.82:1`**, Warning `#77450d` = **`6.80:1`**, Danger `#a82a2a` = **`5.67:1`**, Indigo `#5139a6` = **`6.98:1`**.
- **Popover Elevation**: Use `--blp-shadow-popover` strictly for floating drawers and overlays so foreground borders stay cleanly detached without washing out contrast.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** inflate desktop controls into `48px` consumer pill buttons or `20px` rounded SaaS cards — preserve Blueprint's `30px` (`--blp-control-h`) desktop toolbar density and sharp `2px–4px` radii.
2. **NEVER** flatten inputs and buttons onto the exact same elevation plane — buttons take `--blp-shadow-bevel` while writable inputs sink into `--blp-surface-inset` with `--blp-shadow-inset`.
3. **NEVER** put white text on `--blp-warning` (`#ec9a3c`) or raw bright `#8abbff` / `#72ca9b` tag ink on Light Mode surfaces — always pair intent fills with `--blp-ink-on-warning` and mode-aware `-ink` tokens.
4. **NEVER** render entity RIDs, timestamps, or numeric confidence values in proportional sans-serif — enforce `--blp-font-mono` and `.blp-tabular`.
5. **NEVER** decorate dark mode panels with neon cyan cyberpunk glow, purple mesh gradients, or elastic spring hover bounce (`translateY(-4px)`).
6. **NEVER** omit `overflow-x-auto` on ontology tables or `aria-invalid` / `role="alert"` on connector configuration inputs.
7. **NEVER** embed proprietary Palantir logos or trademarks — always use clean-room `AegisFacetMark` and fictional Aegis Ontology Workbench copy.
