# DESIGN.md — IBM Carbon Design System & Carbon for AI (Enterprise Precision Spec)

> Unofficial clean-room study grounded in **`@carbon/themes` v11** (official `White`, `Gray 10`, `Gray 90`, and `Gray 100` themes), **`@carbon/motion`**, live **`carbondesignsystem.com`** specifications (strict `0px` border-radius discipline and `70ms` / `110ms` / `150ms` `cubic-bezier(0.2, 0, 0.38, 0.9)` transitions), and **Carbon for AI (`AILabel`)**.

---

## 1. Philosophy & Visual Thesis: `0px` Enterprise Precision & The 2x Grid

IBM Carbon rejects decorative consumer softness in favor of architectural legibility built for mission-critical enterprise consoles, sovereign hybrid clouds, financial ledgers, and accountable AI governance platforms:

1. **Strict `0px` Sharp Corners (`--cbn-radius: 0px`)**: Buttons, inputs, search fields, data tables, modals, notifications, tiles, skeletons, and AI explainability popovers maintain uncompromising `0px` corners. Only operational status tags (`CarbonTag`) and horizontal toggle switches (`CarbonToggle`) use pill radii so status indicators separate instantly from structural chrome.
2. **2x Grid Cadence (`8px` Mini-Unit / `16px` Base Module)**: Every component and layout locks to `--cbn-grid-unit` (`8px`) and `--cbn-grid-gutter` (`16px` narrow / `32px` standard / `1px` condensed gutters, `.cbn-2x-grid-bg`). Adjacent capability tiles sit flush edge-to-edge along `1px` structural hairlines rather than floating as detached rounded bubbles.
3. **Asymmetric Action Buttons**: Primary, secondary, and danger Carbon buttons align copy flush-left and anchor directional icons (`ArrowRight`, `Add`, `Download`) to the right edge — establishing immediate visual scanning vectors across dense enterprise toolbars.
4. **Persistent `48px` Dark UI Shell (`#161616`)**: Even in Light Theme applications (`White` or `Gray 10`), the global navigation header remains anchored in Carbon Gray 100 (`--cbn-shell-bg: #161616`) with `--cbn-shell-border` (`#393939`) dividers, creating an unmistakable spatial ceiling above dense operational workspaces.

---

## 2. Color & Surface Hierarchy: Four Official Themes (`@carbon/themes` v11)

Instead of drop shadows, Carbon ships **four official themes** (`White`, `Gray 10`, `Gray 90`, `Gray 100`) that communicate nesting depth via calibrated neutral layer steps. In Light themes (`White` & `Gray 10`), nested layers alternate `#ffffff ↔ #f4f4f4` while table headers and progress tracks sit on `--cbn-layer-accent-01` (`#e0e0e0`). In Dark themes (`Gray 90` & `Gray 100`), each nested layer steps monotonically lighter.

| Token (`tokens.css`)                                  | White (`:root`)       | Gray 10 (`.cbn-theme-g10`) | Gray 90 (`.cbn-theme-g90`) | Gray 100 (`.dark` / `.cbn-theme-g100`) | Operational Role                                                        |
| :---------------------------------------------------- | :-------------------- | :------------------------- | :------------------------- | :------------------------------------- | :---------------------------------------------------------------------- |
| `--cbn-bg`                                            | `#ffffff`             | `#f4f4f4`                  | `#262626`                  | `#161616`                              | Primary page canvas and console root                                    |
| `--cbn-bg-subtle`                                     | `#f4f4f4`             | `#e8e8e8`                  | `#333333`                  | `#1e1e1e`                              | Subtle inset strips and muted backplates                                |
| `--cbn-layer-01`                                      | `#f4f4f4`             | `#ffffff`                  | `#393939`                  | `#262626`                              | First-level cards, KPI tiles, DataTable body, side rail                 |
| `--cbn-layer-02`                                      | `#ffffff`             | `#f4f4f4`                  | `#525252`                  | `#393939`                              | Expanded detail rows, drawers, contained tab panels                     |
| `--cbn-layer-03`                                      | `#f4f4f4`             | `#ffffff`                  | `#6f6f6f`                  | `#525252`                              | Third-level nested containers                                           |
| `--cbn-layer-hover-01`                                | `#e8e8e8`             | `#e8e8e8`                  | `#474747`                  | `#333333`                              | Layer 01 table row & interactive tile hover wash                        |
| `--cbn-layer-hover-02`                                | `#e8e8e8`             | `#e8e8e8`                  | `#636363`                  | `#474747`                              | Layer 02 nested interactive hover wash                                  |
| `--cbn-layer-selected-01`                             | `#e0e0e0`             | `#e0e0e0`                  | `#525252`                  | `#393939`                              | Selected DataTable row and active navigation rail item                  |
| `--cbn-layer-accent-01`                               | `#e0e0e0`             | `#e0e0e0`                  | `#525252`                  | `#393939`                              | DataTable header bands, `.cbn-skeleton` bars, gauge tracks              |
| `--cbn-field-01` / `--cbn-field-02`                   | `#f4f4f4` / `#ffffff` | `#ffffff` / `#f4f4f4`      | `#393939` / `#525252`      | `#262626` / `#393939`                  | Text input & select backgrounds paired with bottom border               |
| `--cbn-shell-bg` / `--cbn-shell-ink`                  | `#161616` / `#f4f4f4` | `#161616` / `#f4f4f4`      | `#161616` / `#f4f4f4`      | `#161616` / `#f4f4f4`                  | Persistent `48px` global enterprise header                              |
| `--cbn-ink`                                           | `#161616`             | `#161616`                  | `#f4f4f4`                  | `#f4f4f4`                              | Primary headings, table values, active controls                         |
| `--cbn-ink-secondary`                                 | `#525252`             | `#525252`                  | `#c6c6c6`                  | `#c6c6c6`                              | Body descriptions, secondary table metadata                             |
| `--cbn-ink-helper`                                    | `#6f6f6f`             | `#6f6f6f`                  | `#c6c6c6`                  | `#a8a8a8`                              | Input helper hints, timestamps, audit metadata                          |
| `--cbn-ink-on-color`                                  | `#ffffff`             | `#ffffff`                  | `#ffffff`                  | `#ffffff`                              | Label ink on `--cbn-blue-60`, `--cbn-btn-secondary`, `--cbn-btn-danger` |
| `--cbn-border-subtle`                                 | `#e0e0e0`             | `#c6c6c6`                  | `#525252`                  | `#393939`                              | `1px` table dividers, card hairlines, tab underlines                    |
| `--cbn-border-strong`                                 | `#8d8d8d`             | `#8d8d8d`                  | `#8d8d8d`                  | `#6f6f6f`                              | Input bottom rules, checkbox borders, high-emphasis dividers            |
| `--cbn-blue-60` / `--cbn-blue-60-hover`               | `#0f62fe` / `#0353e9` | `#0f62fe` / `#0353e9`      | `#0f62fe` / `#0353e9`      | `#0f62fe` / `#0353e9`                  | Primary CTA, batch action bar, active tab & left rail bar               |
| `--cbn-link` / `--cbn-link-hover`                     | `#0f62fe` / `#0043ce` | `#0f62fe` / `#0043ce`      | `#78a9ff` / `#a6c8ff`      | `#78a9ff` / `#a6c8ff`                  | Inline links and ghost action text                                      |
| `--cbn-btn-secondary`                                 | `#393939`             | `#393939`                  | `#6f6f6f`                  | `#6f6f6f`                              | Secondary solid enterprise button fill                                  |
| `--cbn-focus` / `--cbn-focus-inset`                   | `#0f62fe` / `#ffffff` | `#0f62fe` / `#ffffff`      | `#ffffff` / `#161616`      | `#ffffff` / `#161616`                  | `2px` high-visibility inset keyboard focus ring (`.cbn-focus`)          |
| `--cbn-support-error` / `--cbn-support-error-ink`     | `#da1e28` / `#a2191f` | `#da1e28` / `#a2191f`      | `#ff8389` / `#ffb3b8`      | `#fa4d56` / `#ffb3b8`                  | Critical alerts, inline form errors, `--cbn-btn-danger` (`#da1e28`)     |
| `--cbn-support-success` / `--cbn-support-success-ink` | `#24a148` / `#0e6027` | `#24a148` / `#0e6027`      | `#42be65` / `#a7f0ba`      | `#42be65` / `#a7f0ba`                  | Healthy cluster status & operational confirmations                      |
| `--cbn-support-warning` / `--cbn-support-warning-ink` | `#f1c21b` / `#8e6a00` | `#f1c21b` / `#8e6a00`      | `#f1c21b` / `#fddc69`      | `#f1c21b` / `#fddc69`                  | Degraded warnings & audit alerts                                        |
| `--cbn-support-info` / `--cbn-support-info-ink`       | `#0043ce` / `#0043ce` | `#0043ce` / `#0043ce`      | `#4589ff` / `#a6c8ff`      | `#4589ff` / `#a6c8ff`                  | Informational notifications & Carbon for AI indicators                  |
| `--cbn-ai-label-ink` / `--cbn-ai-label-border`        | `#0043ce` / `#78a9ff` | `#0043ce` / `#78a9ff`      | `#a6c8ff` / `#4589ff`      | `#a6c8ff` / `#4589ff`                  | Carbon for AI `AILabel` badge & `.cbn-ai-surface` perimeter             |

### Carbon for AI: `AILabel` & Explainable Intelligence

> Carbon v11 standardized the official component name as **`AILabel`** (`CarbonAiLabel`, `.cbn-ai-label-btn`), paired with `.cbn-ai-surface`.

- **Gradient Shimmer Border & Blue Aura Wash (`.cbn-ai-surface`)**: AI-powered containers combine a `1.5px` animated border (`--cbn-ai-border-start` → `--cbn-ai-border-strong` → `--cbn-blue-30` → `--cbn-ai-border-end`) with a bottom-up inner aura shadow (`--cbn-ai-inner-shadow`) anchored in IBM Blue 50 (`--cbn-blue-50: #4589ff`).
- **Accountable Explainability Popover**: Every AI forecast, runbook summary, or anomaly card carries a crisp `0px` `AI` badge (`CarbonAiLabel`) opening a popover (`--cbn-ai-popover-bg`, `--cbn-ai-popover-shadow`) disclosing **Model Name & Version**, **Grounded Confidence Score**, **Cited Sources**, and a deterministic **Revert to manual** action.

---

## 3. Typography & Hierarchy: IBM Plex Sans + IBM Plex Mono + Modern CJK

- **Latin Sans & Display (`--cbn-font-sans`)**: `"IBM Plex Sans", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", system-ui, -apple-system, sans-serif` — pairs expressive Light (`300`) large display headings with compact `14px` Regular (`400`) and Semibold (`600`) operational labels.
- **Monospace Telemetry (`--cbn-font-mono`)**: `"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` with `font-variant-numeric: tabular-nums` across latencies, cluster IDs, audit SHAs, API keys, and CLI documentation tabs.
- **CJK Safety Rule**: `"PingFang SC"`, `"Noto Sans SC"`, and `"Microsoft YaHei"` follow `"IBM Plex Sans"` immediately so Simplified Chinese enterprise UI never degrades to legacy Songti.

| Role                                             | Token             | Size / Line-Height   | Weight    | Enterprise Usage                                                           |
| :----------------------------------------------- | :---------------- | :------------------- | :-------- | :------------------------------------------------------------------------- |
| **Fluid Display (`productive-heading-06/07`)**   | `--cbn-font-sans` | `36px–48px` / `1.14` | `300`     | Platform portal headlines, executive telemetry hero titles                 |
| **Section Heading (`productive-heading-03/04`)** | `--cbn-font-sans` | `20px–28px` / `1.28` | `400`     | Console section headers, IAM drawer headers                                |
| **Component / Card Heading (`01/02`)**           | `--cbn-font-sans` | `14px–16px` / `1.38` | `600`     | DataTable headers, KPI tile labels, modal titles                           |
| **Body Compact (`body-compact-01`)**             | `--cbn-font-sans` | `14px` / `1.43`      | `400`     | Dense DataTable cells, IAM matrices, button labels                         |
| **Helper / Legal (`helper-text-01`)**            | `--cbn-font-sans` | `12px` / `1.34`      | `400`     | Form helper text (`--cbn-ink-helper`), validation errors, audit timestamps |
| **Code & Telemetry (`code-01`)**                 | `--cbn-font-mono` | `12px–13px` / `1.45` | `400–500` | Latencies, SHAs, RBAC role IDs, CLI flags (`tabular-nums`)                 |

---

## 4. Layout Rhythm, Geometry & Density

1. **Persistent `48px` Shell + Left Rail**: Begin every console with the `48px` `--cbn-shell-bg` header bar; pair with a `256px` collapsible left rail on `--cbn-layer-01` separated by `1px solid var(--cbn-border-subtle)` and marked on active items by a `3px` solid left `--cbn-blue-60` bar.
2. **2x Grid Edge-to-Edge Tiling**: Lay out capability matrices and telemetry KPIs in `1px` condensed grids (using `--cbn-border-subtle` as shared seams) or `16px` (`--cbn-grid-gutter`) / `32px` standard gutters.
3. **Dense Table & Mobile Resilience**: DataTables use `48px` standard or `32px` compact row heights with header bands on `--cbn-layer-accent-01`, row bodies on `--cbn-layer-01`, and expanded details stepping to `--cbn-layer-02`. Always wrap wide enterprise DataTables in `overflow-x-auto` and apply `min-w-0` to grid tracks so `390px` viewports never overflow.
4. **Zero-Radius Architecture**: Keep `--cbn-radius: 0px` across containers, inputs, buttons, popovers, notifications, and `.cbn-skeleton` bars; permit pill radii strictly on `CarbonTag` and `CarbonToggle`.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives & `1.5px` Iconography

- **Primitives**: `CarbonGridMark`, `CarbonIcon`, `CarbonButton`, `CarbonTag`, `CarbonAiLabel`, `CarbonAiSurface`, `CarbonToggle`, `CarbonTabs`, `CarbonNotification`, `CarbonInput`, `CarbonSpinner`, and `CarbonSkeleton`.
- **Icon Grid**: Calibrate `CarbonIcon` (`lucide-react`) to `--cbn-icon-stroke: 1.5` across `--cbn-icon-sm` (`16px` buttons/tables), `--cbn-icon-md` (`20px` UI shell/rail), `--cbn-icon-lg` (`24px` headers), and `--cbn-icon-xl` (`32px` tiles at `1.4px`). Active rail icons snap to `--cbn-blue-60` (Light) or `--cbn-blue-40` (Dark).

### Component State & Boundary Matrix

| Component                               | Default                                                                                  | Hover                                                  | Active / Focus-Visible                                                                      | Disabled / Loading / Error                                                                      |
| :-------------------------------------- | :--------------------------------------------------------------------------------------- | :----------------------------------------------------- | :------------------------------------------------------------------------------------------ | :---------------------------------------------------------------------------------------------- |
| **`CarbonButton` (Primary)**            | `--cbn-blue-60` bg, `--cbn-ink-on-color` ink, `0px` radius                               | `--cbn-blue-60-hover` (`70ms`)                         | `.cbn-focus`: `2px solid var(--cbn-focus)` (`-2px` offset) + `3px` `--cbn-focus-inset` halo | `disabled`: muted layer + `--cbn-ink-disabled`; `loading`: `aria-busy="true"` + `CarbonSpinner` |
| **`CarbonButton` (Secondary / Danger)** | `--cbn-btn-secondary` or `--cbn-btn-danger`, `--cbn-ink-on-color`                        | `--cbn-btn-secondary-hover` / `--cbn-btn-danger-hover` | `.cbn-focus` dual inset ring                                                                | `disabled` / `loading` state parity                                                             |
| **`CarbonInput`**                       | `--cbn-field-01` bg, `1px` bottom `--cbn-border-strong`, `0px` radius                    | `--cbn-field-hover-01`                                 | `2px` `--cbn-focus` outline                                                                 | `aria-invalid="true"`, `2px` bottom `--cbn-support-error`, inline `role="alert"` copy           |
| **DataTable Row & Batch Bar**           | `--cbn-layer-01`, `1px` bottom `--cbn-border-subtle`                                     | `--cbn-layer-hover-01` (`110ms`, `.cbn-row-motion`)    | Selected: `--cbn-layer-selected-01`; batch toolbar swaps to `--cbn-blue-60`                 | Expanded drawer reveals `.cbn-disclosure` (`0fr → 1fr`) on `--cbn-layer-02`                     |
| **`CarbonNotification`**                | `0px`, `3px` left accent stripe (`--cbn-support-error` / `success` / `warning` / `info`) | Dismiss hover wash                                     | `.cbn-focus` on dismiss button                                                              | Paired with `-bg` and `-ink` semantic tokens                                                    |

### Dual-Track Deterministic Motion (`@carbon/motion`)

| Token                      | Duration          | Curve (`tokens.css`)                                                 | Enterprise Usage                                                                     |
| :------------------------- | :---------------- | :------------------------------------------------------------------- | :----------------------------------------------------------------------------------- |
| `--cbn-dur-fast-01`        | `70ms`            | `--cbn-ease-productive-standard` (`cubic-bezier(0.2, 0, 0.38, 0.9)`) | Buttons (`.cbn-btn-motion`), checkboxes, toggles, `AILabel` hover                    |
| `--cbn-dur-fast-02`        | `110ms`           | `--cbn-ease-productive-standard` (`cubic-bezier(0.2, 0, 0.38, 0.9)`) | Table row washes (`.cbn-row-motion`), focus rings, tab switches                      |
| `--cbn-dur-moderate-01`    | `150ms`           | `--cbn-ease-productive-entrance` (`cubic-bezier(0, 0, 0.38, 0.9)`)   | Row disclosure (`.cbn-disclosure`), AI explainability popover (`.cbn-popover-enter`) |
| `--cbn-dur-moderate-02`    | `240ms`           | `--cbn-ease-expressive-entrance` (`cubic-bezier(0, 0, 0.3, 1)`)      | Documentation drawers (`.cbn-drawer-enter`), toast notifications                     |
| `--cbn-dur-slow-01` / `02` | `400ms` / `700ms` | `--cbn-ease-expressive-standard` (`cubic-bezier(0.4, 0.14, 0.3, 1)`) | Major panel transitions, batch toolbar swaps, page reveals                           |

All motion tokens and keyframes (`.cbn-ai-surface::before`, `.cbn-spinner`, `.cbn-skeleton`, `.cbn-bar-pulse`) drop to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

IBM Carbon enforces **WCAG 2.1 AA (`>= 4.5:1` normal text, `>= 3:1` UI borders & large text)** across all four themes (`White`, `Gray 10`, `Gray 90`, `Gray 100`):

- **Neutral Text & Layer Stepping**:
  - White (`:root`): `--cbn-ink` (`#161616`) on `#ffffff` = **`18.10:1`** (AAA); `--cbn-ink-secondary` (`#525252`) on `#ffffff` = **`7.81:1`**; `--cbn-ink-helper` (`#6f6f6f`) on `#ffffff` = **`5.02:1`** and on `--cbn-layer-01` (`#f4f4f4`) = **`4.57:1`**.
  - Gray 100 (`.dark`): `--cbn-ink` (`#f4f4f4`) on `#161616` = **`16.45:1`**; `--cbn-ink-secondary` (`#c6c6c6`) on `--cbn-layer-01` (`#262626`) = **`8.86:1`**; `--cbn-ink-helper` (`#a8a8a8`) on `#262626` = **`6.36:1`**.
  - Gray 90 (`.cbn-theme-g90`): `--cbn-ink` (`#f4f4f4`) on `#262626` = **`13.76:1`**; `--cbn-ink-secondary` (`#c6c6c6`) on `#393939` = **`6.76:1`**.
  - Persistent UI Shell: `--cbn-shell-ink` (`#f4f4f4`) on `--cbn-shell-bg` (`#161616`) = **`16.45:1`**.
- **Interactive Controls & Links**:
  - Primary CTA `--cbn-ink-on-color` (`#ffffff`) on `--cbn-blue-60` (`#0f62fe`) = **`5.00:1`**; Danger CTA `#ffffff` on `--cbn-btn-danger` (`#da1e28`) = **`5.00:1`**; Secondary CTA `#ffffff` on `--cbn-btn-secondary` (`#393939`) = **`11.55:1`** in Light (and `#6f6f6f` = **`5.02:1`** in Dark).
  - Never use `--cbn-blue-60` (`#0f62fe`) for inline text links on Dark themes — always use `--cbn-link` (`#78a9ff` on `#262626` = **`6.43:1`**).
- **Operational Semantics & Carbon Tags**:
  - Always pair notification and badge text with dedicated `-ink` and `-bg` tokens: Light Error `#a2191f` on `#fff1f1` (**`7.09:1`**), Success `#0e6027` on `#defbe6` (**`7.00:1`**), Warning `#8e6a00` on `#fcf4d6` (**`4.52:1`**), Info `#0043ce` on `#edf5ff` (**`7.09:1`**), and `AILabel` `#0043ce` on `#d0e2ff` (**`5.94:1`**).
  - Never put raw `--cbn-support-warning` (`#f1c21b`) yellow text on White or Gray 10 canvases — use `--cbn-support-warning-ink` (`#8e6a00`) or `--cbn-tag-yellow-ink` (`#483700`) over `--cbn-tag-yellow-bg` (`#fddc69`).
- **Dual-Ring Focus Polarity**: `.cbn-focus` switches outer focus ring from `#0f62fe` (Light) to `#ffffff` (Dark) with an inverted `--cbn-focus-inset` inner ring so keyboard focus remains unmistakable on both neutral tiles and solid blue buttons.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** round Carbon buttons, inputs, tables, cards, modals, notifications, or `.cbn-skeleton` bars — any `border-radius > 0px` outside `CarbonTag` and `CarbonToggle` breaks authentic Carbon precision.
2. **DO NOT** float enterprise cards with thick soft blur shadows — communicate depth strictly through the four-theme surface ladder (`--cbn-bg` → `--cbn-layer-01` → `--cbn-layer-02` → `--cbn-layer-03`) and `1px` `--cbn-border-subtle` borders.
3. **DO NOT** mark AI surfaces with generic purple/pink gradients or `Sparkles` emojis — use Carbon for AI's calibrated blue `.cbn-ai-surface` border shimmer paired with a clickable `CarbonAiLabel` explainability popover.
4. **DO NOT** center button labels or place primary button icons on the left — preserve Carbon's asymmetric flush-left text with right-anchored directional icon alignment.
5. **DO NOT** render `#0f62fe` inline link text on Gray 90 / Gray 100 dark surfaces, or raw `#f1c21b` warning text on white backgrounds — always route through `--cbn-link` and `--cbn-support-warning-ink`.
6. **DO NOT** add elastic spring bounce or hover-lift animations (`translateY(-2px)`) to tables, buttons, or tiles — keep Productive motion strictly crisp and non-overshooting (`70ms–150ms`).
7. **DO NOT** embed proprietary IBM 8-bar logos — use clean-room `CarbonGridMark` and geometric 2x Grid schematics.
