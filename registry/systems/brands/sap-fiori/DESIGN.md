# DESIGN.md — SAP Fiori Horizon Enterprise ERP System

> Unofficial clean-room open-source study grounded in **SAP Fiori Morning Horizon & Evening Horizon** (`SAP/fundamental-styles` and `SAP/ui5-webcomponents`, `Apache-2.0`). Models both **Morning Horizon Light Mode** (`:root` — `#f5f6f7` mist-blue canvas, `#ffffff` generous `12px` cards, `#1d2d3e` deep slate-navy ink, `#0064d9` Horizon Blue) and **Evening Horizon Dark Mode** (`.dark` — `#12171c` slate-navy canvas, `#1d232a` / `#242c35` elevated surfaces, `#4db1ff` sky-blue emphasis paired with `#0d1620` dark ink). All scenarios belong to the fictional European industrial ERP _NordWerk Supply ERP_, using open-source `Plus Jakarta Sans`, `Inter`, `IBM Plex Mono`, and `Noto Sans SC`, with zero SAP trademarks or proprietary `72` typeface binaries.

---

## 1. Philosophy & Visual Thesis: Friendly European Precision for High-Stakes ERP

Traditional enterprise resource planning software often suffered from cramped gray grids and harsh borders that fatigued procurement specialists and plant controllers. SAP Fiori Horizon reimagines European enterprise software around **calm spatial breathing room, crisp semantic signals, and predictable floorplan architecture**:

1. **Morning Mist & Evening Slate Dual Polarity**: Instead of stark `#ffffff`-on-`#ffffff` glare, Morning Horizon grounds the viewport on a cool mist-blue canvas (`--fri-bg: #f5f6f7`) that lets pure white `12px` cards (`--fri-surface: #ffffff`) lift cleanly with whisper-soft shadows (`--fri-shadow-card`). Evening Horizon mirrors that exact depth relationship across deep slate-navy layers (`--fri-bg: #12171c` → `--fri-surface: #1d232a` → `--fri-surface-alt: #242c35`).
2. **Generous `12px` Card & `8px` Control Geometry**: Horizon intentionally softens industrial sharpness with `--fri-radius-card: 12px` across Launchpad cards, KPI tiles, and Object Page sections, paired with `--fri-radius-control: 8px` on buttons, inputs, and dropdowns — approachable yet unmistakably structured.
3. **Floorplan-First ERP Workflows**: Every enterprise task maps to a recognizable Fiori floorplan: **Launchpad Home** (role-based KPI tiles and To-Dos), **Analytical List Page (ALP)** (visual cross-filtering KPI strip above a filterable analytical ledger table), and **Object Page** (dynamic header KPIs with anchor tabs and approval timeline).
4. **Object Status & Numeric Content Clarity**: Procurement exceptions, OTIF percentages, and warehouse shortfalls communicate instantly through semantic Object Status pills (`--fri-positive-soft`, `--fri-critical-soft`, `--fri-negative-soft`, `--fri-info-soft`) paired with bold tabular KPI numbers and directional deltas.
5. **Horizon Bottom-Accented Controls (`.fri-input`)**: Form fields pair crisp full borders (`--fri-border`) with a decisive `2px` bottom rule (`--fri-border-strong`) that turns Horizon Blue (`--fri-blue`) on focus and shifts cleanly to `--fri-negative` with a soft rose wash on validation errors.

---

## 2. Color & Surface Hierarchy: Morning Horizon & Evening Horizon

All `--fri-*` tokens in `tokens.css` are engineered for effortless daylight and low-light ERP operation while guaranteeing WCAG 2.1 AA (`>= 4.5:1`) contrast across every text, badge, button, and muted pairing.

| Semantic Role                    | Token (`tokens.css`)                                            | Morning Horizon (`:root`)         | Evening Horizon (`.dark`)         | Verified Contrast & ERP Usage                                                           |
| :------------------------------- | :-------------------------------------------------------------- | :-------------------------------- | :-------------------------------- | :-------------------------------------------------------------------------------------- |
| **Canvas Background**            | `--fri-bg`                                                      | `#f5f6f7`                         | `#12171c`                         | Launchpad & ALP mist-blue / slate-navy canvas (`12.96:1` / `15.22:1` AAA)               |
| **Card & Table Surface**         | `--fri-surface`                                                 | `#ffffff`                         | `#1d232a`                         | `12px` KPI cards, analytical tables, form containers (`14.03:1` / `13.37:1`)            |
| **Alternate / Header Band**      | `--fri-surface-alt`                                             | `#eaecee`                         | `#242c35`                         | Table headers, recessed summary strips, `.fri-skeleton` bars                            |
| **Shell Bar Surface**            | `--fri-shell-bg`                                                | `#ffffff`                         | `#181e25`                         | Top ERP Shell Bar with `--fri-shadow-shell` separation                                  |
| **Row Hover / Selected**         | `--fri-surface-hover` / `--fri-surface-selected`                | `#eef1f4` / `#e8f3ff`             | `#2a3440` / `#14293d`             | Analytical table row hover wash & selected cross-filter state                           |
| **Horizon Primary Blue**         | `--fri-blue` / `--fri-blue-hover`                               | `#0064d9` / `#0054b8`             | `#4db1ff` / `#70c2ff`             | Emphasized action CTAs, active tabs, selected KPI rings                                 |
| **Primary Button Ink**           | `--fri-ink-on-blue`                                             | `#ffffff`                         | `#0d1620`                         | **`5.49:1` AA** (Morning) / **`7.85:1` AAA** (Evening — never white on `#4db1ff`!)      |
| **Interactive Link & Soft Wash** | `--fri-blue-ink` / `--fri-blue-soft` / `--fri-blue-soft-ink`    | `#0064d9` / `#e8f3ff` / `#0054b8` | `#6ec1ff` / `#14293d` / `#8aceff` | Links (`5.49:1` / `8.10:1`), default button hovers, info strips (`6.32:1` / `8.73:1`)   |
| **Primary Navy Ink**             | `--fri-ink`                                                     | `#1d2d3e`                         | `#eaecee`                         | Card titles, KPI values, ledger quantities (`14.03:1` / `13.37:1` AAA)                  |
| **Secondary Body Ink**           | `--fri-ink-secondary`                                           | `#42576b`                         | `#c4d0dc`                         | Filter labels, line-item notes, timeline copy (`6.91:1` / `9.02:1` AA/AAA)              |
| **Muted Caption Ink**            | `--fri-ink-muted`                                               | `#4a5f74`                         | `#9cacbc`                         | Plant metadata, timestamps, field hints (`5.58:1` on `#eaecee` / `6.08:1` on `#242c35`) |
| **Structural Borders & Focus**   | `--fri-border` / `--fri-border-strong` / `--fri-focus`          | `#d5dce3` / `#6a7d90` / `#0064d9` | `#35414f` / `#697c91` / `#6ec1ff` | Card frames, `2px` input underlines, `2px` keyboard focus ring                          |
| **Positive Semantic**            | `--fri-positive` / `--fri-positive-soft` / `--fri-positive-ink` | `#256f3a` / `#e9f6ec` / `#1e5f32` | `#4db86a` / `#132c1d` / `#7be098` | Released POs, on-time shipments (`6.89:1` Light / `9.22:1` Dark)                        |
| **Critical / Attention**         | `--fri-critical` / `--fri-critical-soft` / `--fri-critical-ink` | `#c35500` / `#fff3e4` / `#8d3c00` | `#f59b38` / `#33220d` / `#ffb966` | Pending approvals, buffer warnings (`6.91:1` Light / `9.00:1` Dark)                     |
| **Negative / Exception**         | `--fri-negative` / `--fri-negative-soft` / `--fri-negative-ink` | `#aa0808` / `#ffeaea` / `#aa0808` | `#ff7a7a` / `#3a1719` / `#ff8d8d` | Blocked invoices, stockouts, destructive CTAs (`6.63:1` Light / `7.18:1` Dark)          |
| **Negative CTA Ink**             | `--fri-ink-on-negative`                                         | `#ffffff`                         | `#1a0b0c`                         | High-contrast ink on solid `--fri-negative` buttons (`>= 6.6:1`)                        |
| **Informative Semantic**         | `--fri-info` / `--fri-info-soft` / `--fri-info-ink`             | `#0064d9` / `#e8f3ff` / `#0054b8` | `#6ec1ff` / `#14293d` / `#8aceff` | ERP sync banners, scheduled MRP runs (`6.32:1` Light / `8.73:1` Dark)                   |
| **Neutral Status Pill**          | `--fri-neutral-soft` / `--fri-neutral-ink`                      | `#edf0f3` / `#475a6e`             | `#27313b` / `#c4d0dc`             | Draft orders, archived revisions (`6.21:1` Light / `8.44:1` Dark)                       |

---

## 3. Typography & CJK Discipline: Clean-Room Open Stack

Because SAP's `72` font family is proprietary, this clean-room study pairs three high-legibility open-source web fonts with calibrated Simplified Chinese sans fallbacks:

- **Display & KPI Stack (`--fri-font-display`)**: `"Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif` — renders warm, authoritative `24px–32px` KPI figures, Launchpad titles, and Object Page headers.
- **Operational Body Stack (`--fri-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif` — engineered for high-density `13px–14px` ERP tables, Filter Bars, and multi-column material forms.
- **Ledger & Code Mono (`--fri-font-mono`)**: `"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` — paired with `.fri-tabular` (`font-variant-numeric: tabular-nums`) across EUR amounts, plant identifiers (`DE-MUC-04`), PO numbers (`PO-2026-88410`), and ISO timestamps so decimal points align cleanly down every column.
- **CJK Mixed-Script Safety**: Chinese plant names, supplier notes, and bilingual ERP notices immediately resolve to `"PingFang SC"`, `"Noto Sans SC"`, or `"Hiragino Sans GB"`, avoiding Songti serif drift and holding `1.5–1.65` line height in Object Page commentary.

| Type Role                         | Token                | Size / Line-Height   | Weight    | ERP Usage                                                     |
| :-------------------------------- | :------------------- | :------------------- | :-------- | :------------------------------------------------------------ |
| **Object Page / Launchpad Title** | `--fri-font-display` | `22px–28px` / `1.22` | `700`     | Floorplan headings, PO contract identifiers                   |
| **Semantic KPI Numeral**          | `--fri-font-display` | `26px–32px` / `1.08` | `800`     | OTIF %, Euro spend totals, open order counts (`.fri-tabular`) |
| **Card / Section Header**         | `--fri-font-display` | `15px–17px` / `1.32` | `700`     | `12px` card titles, Filter Bar headings, To-Do card labels    |
| **Table Cell & Control Label**    | `--fri-font-sans`    | `13px–14px` / `1.45` | `400–600` | Analytical ledger rows, buttons, dropdowns                    |
| **Field Hint & Metadata**         | `--fri-font-sans`    | `12px` / `1.45`      | `400–500` | Plant sub-labels, supplier IDs (`--fri-ink-muted`)            |
| **Order ID / Currency Figure**    | `--fri-font-mono`    | `12px–13px` / `1.45` | `500–600` | PO numbers, SKUs, EUR/USD monetary figures (`.fri-tabular`)   |

---

## 4. Layout Rhythm, Geometry & 390px Mobile Safety

1. **Shell Bar + Floorplan Canvas**: Every full-page Fiori application starts with a calm `56px` Shell Bar (`--fri-shell-bg`, `--fri-shadow-shell`) holding the clean-room `HorizonPrismMark`, product title, optional plant context pill, and user avatar badge, followed by a subtle header band and a padded `--fri-bg` card grid (`16px` mobile / `24px` desktop).
2. **Card & Control Spacing Scale**: Group KPI tiles in responsive `1 / 2 / 4`-column CSS grids (`gap-4`), keeping `16px–20px` internal padding inside every `12px` `.fri-card` so white space separates financial numbers cleanly without cramping.
3. **Analytical List Page (ALP) Ergonomics**: Stack the collapsible Filter Bar card above the interactive Visual KPI Strip and Analytical Table card. Selecting any KPI tile cross-filters the table below with an explicit active ring (`--fri-blue`) and a one-click reset button.
4. **390px & 540px Mobile Resilience**: Every root wrapper enforces `overflow-x-hidden`; all grid/flex containers specify `min-w-0`; filter bars wrap cleanly (`flex-wrap`); and every Analytical Table, line-item ledger, and audit log sits inside a dedicated `overflow-x-auto` wrapper.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- `HorizonPrismMark`, `FriIcon`, `FriShellBar`, `FriButton` (`emphasized | default | transparent | negative`), `FriObjectStatus` (`positive | critical | negative | info | neutral`), `FriKpiTile`, `FriMessageStrip`, `FriTextField`, `FriSwitch`, `FriBusyDots`, `FriSkeleton`.

### Interactive 7-State Matrix

| Component                               | Default                                                                | Hover                                   | Active / Focus-Visible                                                            | Disabled / Loading / Error                                                                    |
| :-------------------------------------- | :--------------------------------------------------------------------- | :-------------------------------------- | :-------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------- |
| **`FriButton` (Emphasized)**            | `--fri-blue` fill, `--fri-ink-on-blue` ink, `8px` radius               | `--fri-blue-hover` (`120ms`)            | `--fri-blue-active`; `2px solid var(--fri-focus)` (`2px` offset)                  | `disabled` (`opacity-50`); `loading` (`aria-busy="true"` + `FriBusyDots`)                     |
| **`FriButton` (Default / Transparent)** | `--fri-surface` with `--fri-border` or transparent                     | `--fri-blue-soft` + `--fri-blue` border | `.fri-focus` `2px` ring                                                           | Parity disabled & loading states                                                              |
| **`FriKpiTile`**                        | `12px` `.fri-card`, tabular numeric figure + semantic delta            | `--fri-shadow-hover` + crisp border     | Active cross-filter highlights `2px` `--fri-blue` ring + `--fri-surface-selected` | Clear filter reset pill                                                                       |
| **`FriTextField` (`.fri-input`)**       | `8px` radius, `1px` `--fri-border`, `2px` bottom `--fri-border-strong` | Border highlights `--fri-blue`          | Full `--fri-blue` border + `2px` `--fri-focus` ring                               | `.fri-input-error` (`--fri-negative` + `--fri-negative-soft`), `aria-invalid`, `role="alert"` |
| **`FriMessageStrip`**                   | `8px` radius, tinted semantic surface (`-soft`), `1px` semantic border | Dismiss button subtle hover             | `.fri-focus` on close & action controls                                           | Dismissible or persistent compliance alert                                                    |

### Calm Horizon Motion Tokens

| Token                | Value                               | Purpose                                                            |
| :------------------- | :---------------------------------- | :----------------------------------------------------------------- |
| `--fri-dur-fast`     | `120ms`                             | Button fills, filter chips, input focus border shifts              |
| `--fri-dur-normal`   | `180ms`                             | `12px` card hover shadow lift, tab indicator shifts                |
| `--fri-dur-sheet`    | `220ms`                             | Side-sheet and approval panel entrance (`@keyframes fri-sheet-in`) |
| `--fri-ease-horizon` | `cubic-bezier(0.22, 0.61, 0.36, 1)` | Smooth European enterprise deceleration with zero bounce           |

All transitions and keyframes (`fri-sheet-in`, `fri-busy-dot`, `fri-skeleton-pulse`) drop to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every Morning Horizon (`:root`) and Evening Horizon (`.dark`) text, KPI, button, and Object Status pairing exceeds **WCAG 2.1 AA (`>= 4.5:1`)**:

- **Morning Horizon (`:root`) Verified Ratios**:
  - `--fri-ink` (`#1d2d3e`) on `--fri-surface` (`#ffffff`) = **`14.03:1`** (AAA) and on `--fri-bg` (`#f5f6f7`) = **`12.96:1`** (AAA).
  - `--fri-ink-secondary` (`#42576b`) on `--fri-bg` (`#f5f6f7`) = **`6.91:1`** (AA+); `--fri-ink-muted` (`#4a5f74`) on `--fri-surface-alt` (`#eaecee`) = **`5.58:1`** (AA).
  - `--fri-ink-on-blue` (`#ffffff`) on `--fri-blue` (`#0064d9`) = **`5.49:1`** (AA); `--fri-ink-on-negative` (`#ffffff`) on `--fri-negative` (`#aa0808`) = **`7.92:1`** (AAA).
  - Object Status badges: Positive `#1e5f32` on `#e9f6ec` (**`6.89:1`**), Critical `#8d3c00` on `#fff3e4` (**`6.91:1`**), Negative `#aa0808` on `#ffeaea` (**`6.63:1`**), Info `#0054b8` on `#e8f3ff` (**`6.32:1`**), Neutral `#475a6e` on `#edf0f3` (**`6.21:1`**).
- **Evening Horizon (`.dark`) Polarity Discipline**:
  - Never place `#ffffff` text over Evening Horizon Sky Blue (`#4db1ff`) — it fails WCAG AA at `2.3:1`. Always pair `--fri-blue` (`#4db1ff`) with `--fri-ink-on-blue` (`#0d1620`) for **`7.85:1` AAA**, and `--fri-negative` (`#ff7a7a`) with `--fri-ink-on-negative` (`#1a0b0c`) for **`7.51:1` AAA**.
  - Dark surfaces: `--fri-ink` (`#eaecee`) on `--fri-surface` (`#1d232a`) = **`13.37:1`** (AAA); `--fri-ink-secondary` (`#c4d0dc`) on `--fri-surface-alt` (`#242c35`) = **`9.02:1`** (AAA); `--fri-ink-muted` (`#9cacbc`) on `--fri-surface-alt` (`#242c35`) = **`6.08:1`** (AA).
  - Evening Horizon Object Status badges all exceed **`7.18:1` AAA** (`#7be098`/`#132c1d` = `9.22:1`, `#ffb966`/`#33220d` = `9.00:1`, `#ff8d8d`/`#3a1719` = `7.18:1`, `#8aceff`/`#14293d` = `8.73:1`).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** crush Horizon cards down to sharp `0px` corners or heavy black borders — preserve `--fri-radius-card: 12px` and airy mist-blue / slate-navy canvas separation.
2. **DO NOT** render white text (`#ffffff`) on Evening Horizon `#4db1ff` primary buttons or `#ff7a7a` negative buttons — always pair them with `--fri-ink-on-blue` and `--fri-ink-on-negative`.
3. **DO NOT** use raw neon gradients, glassmorphic dark blobs, or consumer floating pills inside ERP tables and Object Pages — keep Horizon surfaces solid, matte, and scannable.
4. **DO NOT** display monetary EUR figures, stock quantities, or OTIF percentages in proportional sans without `.fri-tabular` — misaligned columns break rapid financial scanning.
5. **DO NOT** omit `overflow-x-auto` around Analytical List Page or line-item tables — wide ERP ledgers must scroll horizontally without breaking `390px` viewports.
6. **DO NOT** ship proprietary SAP trademarks, SAP logos, or `72` typeface binaries — always use clean-room `HorizonPrismMark` and open-source web fonts.
7. **DO NOT** animate KPI tiles or approval dialogs with elastic spring bounce — keep transitions strictly calm within `120ms–220ms` (`--fri-ease-horizon`).
