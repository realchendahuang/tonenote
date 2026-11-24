# DESIGN.md — Element Plus Enterprise Back-Office System (Clean-Room Specification)

> Unofficial clean-room open-source token study normalized from **Element Plus (`github.com/element-plus/element-plus`, MIT)**. Captures the canonical APAC Vue enterprise back-office grammar: signature `#409EFF` Element Blue visual signaling paired with WCAG 2.1 AA calibrated interactive fills and inks, crisp `#F5F7FA` / `#FFFFFF` Light and `#0A0A0A` / `#141414` / `#1D1E1F` Dark neutral stratification, uniform `4px` rounded form geometry, collapsible tree-filtered CRUD data tables, bordered Descriptions metadata grids, and classic light-tint semantic status tags. All interactive workspace demonstrations use the fictional clean-room enterprise platform **Qingzhou Ops ERP (青舟企业中台)** with zero Element Plus or Ele.me trademarks.

---

## 1. Philosophy & Visual Thesis: High-Throughput Clarity for APAC Enterprise Back-Office Operations

Enterprise back-office systems across supply chain, ERP finance, retail fulfillment, and multi-tenant SaaS operations live under relentless operational density. Operators spend eight hours a day navigating organizational trees, auditing multi-column purchase orders, editing multi-field permission forms, and triaging approval queues. Element Plus became the defining visual grammar of APAC Vue administration platforms by prioritizing four non-negotiable engineering principles:

1. **Recognizable `#409EFF` Signal Paired with Disciplined WCAG AA Calibration**: The bright sky-azure `#409EFF` (`--elp-brand-signal`) is immediately recognizable as the signature visual cue of Element's theme-chalk design language—illuminating focus outlines, active tree selection indicators, SLA progress bars, and Dark-mode solid buttons (where `#409EFF` paired with deep navy ink `#081829` delivers a crisp **`6.44:1`** contrast ratio). In Light mode, raw white text over `#409EFF` only reaches `2.79:1`, which strains eyes during prolonged table editing. Therefore, this normalized specification preserves `#409EFF` strictly for non-text signals and Dark fills, while routing Light-mode text-bearing primary buttons to `--elp-primary` (`#1A6FD1`, **`4.95:1`** with `#FFFFFF`) and inline links/plain tags to `--elp-primary-ink` (`#1868C7`, **`5.46:1`** on white and **`4.96:1`** on `#ECF5FF`).
2. **Crisp `#F5F7FA` / `#141414` Neutral Surface Hierarchy**: Back-office workspaces succeed when chrome stays cool, predictable, and glare-free. Light mode seats pure white `#FFFFFF` (`--elp-bg`) cards and table containers on a calm `#F5F7FA` (`--elp-bg-page`) canvas, with `#F0F2F5` (`--elp-bg-fill`) anchoring table headers and inset wells. Dark mode mirrors Element Plus's official `dark/css-vars.css` ladder: `#0A0A0A` (`--elp-bg-page`) outer canvas, `#141414` (`--elp-bg`) primary surfaces, `#1D1E1F` (`--elp-bg-overlay`) elevated cards and drawers, and `#262727` (`--elp-bg-fill`) table headers and skeleton wells.
3. **Structured `4px` Control Geometry & Predictable Form Density**: Unlike marketing sites filled with oversized pill buttons or consumer cards with `24px` corners, enterprise forms demand tight visual alignment between labels, inputs, select dropdowns, buttons, and table borders. Locking inputs, buttons, tags, and alert panels to `--elp-radius-sm` (`4px`) and supporting three exact control heights (`--elp-control-sm: 28px`, `--elp-control-md: 32px`, `--elp-control-lg: 40px`) allows engineers to pack 12+ filter fields and action buttons into a single toolbar without visual jitter.
4. **Canonical Tree + CRUD + Descriptions + Stepper Information Architecture**: Element Plus's enduring productivity comes from repeatable composite patterns: a collapsible left department/region tree synced to a paginated CRUD table, light-tint bordered semantic tags (`#F0F9EB`, `#FDF6EC`, `#FEF0F0`, `#ECF5FF`) that signal record status without screaming for attention, bordered Descriptions key-value grids for read-only audit metadata, and crisp approval Steppers that clarify multi-department ownership.

---

## 2. Color & Surface Hierarchy (`tokens.css` Canonical Map)

Every color, surface, border, ink, and semantic tag token declared in `tokens.css` is normalized from Element Plus's theme-chalk variable hierarchy and mathematically verified against WCAG 2.1 AA (`>= 4.5:1`) in both `:root` (Light) and `.dark` (Dark).

| Semantic Role                  | Token (`tokens.css`)                                                | Light (`:root`)                   | Dark (`.dark`)                    | Enterprise Back-Office Usage                                                                  |
| :----------------------------- | :------------------------------------------------------------------ | :-------------------------------- | :-------------------------------- | :-------------------------------------------------------------------------------------------- |
| **Primary Card / Surface**     | `--elp-bg`                                                          | `#ffffff`                         | `#141414`                         | Main card surfaces, CRUD table rows, form panels, top toolbars                                |
| **Workspace Page Canvas**      | `--elp-bg-page`                                                     | `#f5f7fa`                         | `#0a0a0a`                         | Outer back-office viewport backdrop cradling modular white/dark cards                         |
| **Elevated Overlay Surface**   | `--elp-bg-overlay`                                                  | `#ffffff`                         | `#1d1e1f`                         | Popovers, row detail drawers, floating approval cards, dropdown menus                         |
| **Table Header & Well Fill**   | `--elp-bg-fill`                                                     | `#f0f2f5`                         | `#262727`                         | Table `<thead>` bands, Descriptions label cells, skeleton blocks, switch tracks               |
| **Subtle Inset Fill**          | `--elp-bg-fill-light`                                               | `#f5f7fa`                         | `#1d1e1f`                         | Zebra hover tints, recessed metric wells, code/audit metadata boxes                           |
| **Interactive Hover Fill**     | `--elp-bg-hover`                                                    | `#e6e9ef`                         | `#2f3032`                         | Neutral button hovers, inactive tree row hover states, pagination hover                       |
| **Signature Brand Signal**     | `--elp-brand-signal`                                                | `#409eff`                         | `#409eff`                         | Non-text progress bars, active tree indicator stripes, focus border cues                      |
| **Primary Action Fill**        | `--elp-primary`                                                     | `#1a6fd1`                         | `#409eff`                         | Solid primary buttons, active pagination page pill, active switch track                       |
| **Primary Hover / Active**     | `--elp-primary-hover` / `--elp-primary-active`                      | `#145bb0` / `#0f498f`             | `#66b1ff` / `#338ae6`             | Pointer hover and active press states on solid primary controls                               |
| **Ink on Primary Fill**        | `--elp-on-primary`                                                  | `#ffffff`                         | `#081829`                         | Guaranteed AA+ label contrast on `--elp-primary` across both polarities                       |
| **Inline Primary Link Ink**    | `--elp-primary-ink`                                                 | `#1868c7`                         | `#66b1ff`                         | Text links, plain blue buttons, active tabs, selected tree node labels                        |
| **Soft Primary Tint & Border** | `--elp-primary-soft` / `--elp-primary-border`                       | `#ecf5ff` / `#b3d8ff`             | `#182636` / `#2a598a`             | Selected table rows, active tree node pills, informational alert banners                      |
| **Primary Content Ink**        | `--elp-ink`                                                         | `#303133`                         | `#e5eaf3`                         | Page titles, table primary columns, form values, Descriptions values                          |
| **Regular Body Ink**           | `--elp-ink-regular`                                                 | `#4d5054`                         | `#cfd3dc`                         | Form field labels, table body text, approval prose, button default labels                     |
| **Muted Metadata Ink**         | `--elp-ink-muted`                                                   | `#595d64`                         | `#a3a6ad`                         | Table column headers, helper descriptions, timestamps, pagination counters                    |
| **Disabled Chrome Ink**        | `--elp-ink-disabled`                                                | `#8f9399`                         | `#6c6e72`                         | Strictly reserved for non-interactive disabled labels and inactive placeholders               |
| **Base Control Border**        | `--elp-border`                                                      | `#dcdfe6`                         | `#4c4d4f`                         | Input fields, default buttons, select triggers, bordered Descriptions tables                  |
| **Light & Lighter Dividers**   | `--elp-border-light` / `--elp-border-lighter`                       | `#e4e7ed` / `#ebeef5`             | `#414243` / `#363637`             | Card outlines (`light`) and horizontal CRUD table row dividers (`lighter`)                    |
| **Strong / Focus Border**      | `--elp-border-strong` / `--elp-border-focus`                        | `#c0c4cc` / `#409eff`             | `#58585b` / `#66b1ff`             | Input hover depth (`strong`) and active keyboard focus outlines (`focus`)                     |
| **Success Signal & Solid**     | `--elp-success-signal` / `--elp-success`                            | `#67c23a` / `#257518`             | `#67c23a` / `#67c23a`             | Healthy status dots (`signal`), dark-effect badges (`--elp-on-success`)                       |
| **Success Light-Tint Pair**    | `--elp-success-soft` / `--elp-success-ink` / `--elp-success-border` | `#f0f9eb` / `#216e16` / `#b3e19d` | `#1a2915` / `#85d65c` / `#356123` | Active status tags, approved workflow nodes, SLA met confirmation banners                     |
| **Warning Signal & Solid**     | `--elp-warning-signal` / `--elp-warning`                            | `#e6a23c` / `#9c5900`             | `#e6a23c` / `#e6a23c`             | Pending indicator dots (`signal`), dark-effect badges (`--elp-on-warning`)                    |
| **Warning Light-Tint Pair**    | `--elp-warning-soft` / `--elp-warning-ink` / `--elp-warning-border` | `#fdf6ec` / `#8a4f00` / `#f3d19e` | `#2d2312` / `#f0b960` / `#6b4d1b` | Pending approval tags, low-stock warnings, audit review alert banners                         |
| **Danger Solid & Hover**       | `--elp-danger` / `--elp-danger-hover` / `--elp-on-danger`           | `#c93535` / `#ad2828` / `#ffffff` | `#c93535` / `#d13838` / `#ffffff` | Destructive freeze/reject buttons and high-severity dark tags                                 |
| **Danger Light-Tint Pair**     | `--elp-danger-soft` / `--elp-danger-ink` / `--elp-danger-border`    | `#fef0f0` / `#b82929` / `#fab6b6` | `#331919` / `#ff8f8f` / `#6e2e2e` | Frozen account tags, form validation banners, rejected workflow steps (`--elp-danger-signal`) |
| **Info Neutral Tag Pair**      | `--elp-info-soft` / `--elp-info-ink` / `--elp-info-border`          | `#f4f4f5` / `#4f545c` / `#d3d4d6` | `#222326` / `#b4b8c0` / `#45474d` | Archived records, draft states, neutral category metadata pills                               |

---

## 3. Typography & CJK Discipline

Element Plus is widely deployed across Simplified Chinese, Traditional Chinese, Japanese, and bilingual APAC administrative portals. Mixed CJK-Latin typography must preserve strict vertical rhythm across dense table rows, form labels, and tree nodes without falling back to incompatible system serifs.

- **CJK-First Administrative Sans (`--elp-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif` — aligns Inter's crisp Latin metrics with PingFang SC / Noto Sans SC so bilingual strings like `SKU 华东仓补货单 #PO-2026` sit on one clean optical baseline at `12px`, `13px`, and `14px`.
- **Order ID, SKU & Financial Monospace (`--elp-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — always paired with `.elp-tabular` (`font-variant-numeric: tabular-nums`) on purchase order numbers, warehouse batch codes, currency columns, and pagination ranges so columns never wobble horizontally as filters update.

| Typographic Role               | Font Stack        | Size / Weight           | Line-Height | Enterprise Back-Office Application                                                          |
| :----------------------------- | :---------------- | :---------------------- | :---------- | :------------------------------------------------------------------------------------------ |
| **Portal / Module Title**      | `--elp-font-sans` | `20px–24px` / `600–700` | `1.35`      | Top portal header titles and KPI headline figures (`-0.015em` tracking)                     |
| **Card & Drawer Header**       | `--elp-font-sans` | `15px–16px` / `600`     | `1.45`      | Panel headers, Descriptions group titles, approval summary bars                             |
| **Form & CRUD Table Body**     | `--elp-font-sans` | `13px–14px` / `400–500` | `1.57`      | Standard form values, table rows, tree node titles (`1.65` for long Chinese comments)       |
| **Table Header & Compact Tag** | `--elp-font-sans` | `12px` / `500–600`      | `1.45`      | Column labels, light-tint status tags, helper hints, pagination controls                    |
| **Monospace Codes & Totals**   | `--elp-font-mono` | `12px–13px` / `500`     | `1.45`      | Order IDs (`PO-88412`), SKU identifiers, department codes, CNY/USD amounts (`.elp-tabular`) |

### CJK Typographic Rules

1. **Avoid Excessive Letter-Spacing on Chinese Text**: Never apply `tracking-widest` or uppercase transforms to Simplified Chinese labels; reserve `+0.06em`–`+0.1em` tracking strictly for short English uppercase micro-headers (`ERP`, `SKU`, `SLA`).
2. **Prevent Table Header Wrapping Thrash**: Keep table header cells crisp (`whitespace-nowrap`) inside `overflow-x-auto` containers so 4-character Chinese headers like `采购单号`, `责任部门`, and `审批状态` never break awkwardly into two vertical characters.
3. **Consistent Required Field Marker**: Prefix required enterprise form labels with a crisp semantic `--elp-danger-ink` asterisk (`*`) spaced `4px` from the label, paired with explicit `aria-required="true"` semantics.

---

## 4. Layout Rhythm, Geometry & 390px Safety

Element Plus back-office layouts achieve calm predictability through a disciplined structural shell and tight control proportions:

1. **Control Height & Density Scale**:
   - `--elp-control-sm` (`28px`): Compact density for high-volume finance ledgers, inline table action buttons, and dense tree filter bars.
   - `--elp-control-md` (`32px`): Default Element Plus control height for standard inputs, primary buttons, select triggers, and pagination buttons.
   - `--elp-control-lg` (`40px`): Prominent login forms, primary portal search bars, and key approval CTA footers.
2. **Sharp, Consistent Corner Radii**:
   - `--elp-radius-xs` (`2px`): Checkboxes, tree branch active accent indicators, progress bar inner segments.
   - `--elp-radius-sm` (`4px`): Canonical Element Plus signature radius for buttons, inputs, status tags, alert boxes, and pagination items.
   - `--elp-radius-md` (`6px`): Standard dashboard cards, CRUD table outer containers, Descriptions metadata tables.
   - `--elp-radius-lg` (`8px`): Top-level modal dialogs, confirmation overlays, and hero portal summary shells.
   - `--elp-radius-pill` (`9999px`): Toggle switch tracks (`<ElpSwitch>`), live indicator dots, and progress bar capsules.
3. **Elevation Discipline**:
   - Standard workspace cards rely on `1px solid` `--elp-border-light` plus ultra-subtle `--elp-shadow-card` (`0 1px 4px rgba(48,49,51,0.05)` in Light; `rgba(0,0,0,0.42)` in Dark).
   - Reserve `--elp-shadow-elevated` strictly for floating dropdown menus, popovers, and modal overlays—never stack thick drop shadows onto static CRUD panels.
4. **390px & 540px Narrow-Viewport Safety**:
   - Every scene wrapper enforces `overflow-x-hidden` and every grid/flex child carries `min-w-0`.
   - On narrow viewports (`< 1024px`), the collapsible left department tree panel stacks cleanly above the CRUD table (or collapses via toggle button) instead of crushing table columns.
   - All multi-column CRUD tables and bordered Descriptions grids sit inside `overflow-x-auto` wrappers with sensible `min-w-[...]` widths so columns remain legible via smooth horizontal scrolling without blowing out viewport bounds.
   - Toolbar filter groups, batch action strips, and pagination footers use `flex-wrap` with `gap-2` to reflow cleanly at `390px` width.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- `QingzhouMark`: Clean-room geometric 4-cell modular enterprise SVG emblem referencing `--elp-primary`, `--elp-brand-signal`, and `--elp-on-primary` (zero Element Plus or Ele.me trademarks).
- `ElpButton`: Six canonical Element Plus variants — `primary` (solid calibrated blue), `default` (neutral bordered white/dark surface), `plain` (soft blue tint with blue border & ink), `dashed` (dotted neutral utility action), `text` (borderless inline table action), and `danger` (solid destructive crimson) — across `sm | md | lg` heights with `loading` (`<ElpSpinner>`), `disabled`, and `.elp-focus`.
- `ElpTag`: Iconic Element Plus status badges supporting four semantic tones (`primary`, `success`, `warning`, `danger`, `info`) across three authentic effects: `light` (soft pastel tint + matching border + AA ink), `plain` (card background + colored border + AA ink), and `dark` (high-contrast solid semantic fill + calibrated foreground ink).
- `ElpCard`: Crisp `6px`-radius panel with optional bordered header slot (resembling classic `el-card` header/body separation).
- `ElpInput`: `4px`-radius bordered text field supporting leading icon, required marker, helper text, live error message (`role="alert"` + `aria-invalid="true"` + `.elp-input-error`), and density sizing.
- `ElpSwitch`, `ElpAlert`, `ElpSpinner`, and `ElpSkeleton`: Full interactive state coverage for forms, inline operational notices, async loading buttons, and table loading placeholders.

### Component State Matrix

| Component                   | Default                                                       | Hover                                                                               | Active / Focus-Visible                                                       | Disabled / Loading / Error                                                                         |
| :-------------------------- | :------------------------------------------------------------ | :---------------------------------------------------------------------------------- | :--------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------- |
| **`ElpButton` (`primary`)** | `--elp-primary` bg, `--elp-on-primary` ink, `4px` radius      | Shifts to `--elp-primary-hover` (`120ms`, `.elp-ctrl`)                              | Shifts to `--elp-primary-active`; `.elp-focus` displays `--elp-shadow-focus` | `disabled`: `opacity: 0.55` + `cursor-not-allowed`; `loading`: `aria-busy="true"` + `<ElpSpinner>` |
| **`ElpButton` (`default`)** | `--elp-bg` bg, `1px` `--elp-border`, `--elp-ink-regular` ink  | Tints toward `--elp-primary-soft` with `--elp-primary-border` & `--elp-primary-ink` | Border locks to `--elp-border-focus` + `--elp-shadow-focus`                  | Maintains readable outline at reduced opacity without shifting height                              |
| **`ElpInput`**              | `--elp-bg` bg, `1px` `--elp-border`, `4px` radius             | Border deepens to `--elp-border-strong` (`120ms`)                                   | Border snaps to `--elp-border-focus` + `--elp-shadow-focus` halo             | `.elp-input-error` applies `--elp-danger` border + `--elp-shadow-danger` + `role="alert"`          |
| **`ElpTag` (`light`)**      | Semantic `*-soft` bg, `1px` `*-border`, `*-ink`, `4px` radius | Remains stationary unless interactive filter chip                                   | Filter tags expose `.elp-focus` outline                                      | Always enforces `>= 4.96:1` AA ink contrast on soft tint                                           |
| **`ElpSwitch`**             | `--elp-bg-fill` off / `--elp-primary` on, `9999px` capsule    | Subtle thumb elevation (`120ms`)                                                    | `.elp-focus` ring around pill track                                          | `disabled`: muted opacity + locked thumb                                                           |

### Theme-Chalk Motion Choreography

Element Plus motion feels efficient, quiet, and immediately responsive—never bouncy or theatrical:

| Token / Animation                  | Timing & Easing                                                        | Role                                                                                  |
| :--------------------------------- | :--------------------------------------------------------------------- | :------------------------------------------------------------------------------------ |
| `--elp-dur-fast`                   | `120ms` `--elp-ease-standard` (`cubic-bezier(0.645, 0.045, 0.355, 1)`) | Input borders, button hover fills, CRUD table row highlight                           |
| `--elp-dur-base`                   | `180ms` `--elp-ease-standard`                                          | Tree branch expand/collapse, tab indicator transitions, switch thumb slide            |
| `--elp-dur-panel` + `elp-panel-in` | `220ms` `--elp-ease-standard`                                          | Row inspector drawers, validation banners, approval confirmation states               |
| `elp-spin` / `elp-shimmer`         | `720ms` linear / `1400ms` ease                                         | Button loading indicator (`<ElpSpinner>`) and skeleton loading rows (`<ElpSkeleton>`) |

All transitions and keyframe animations collapse automatically to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background pair—including neutral body copy, table headers, muted metadata, solid buttons, light-tint tags, and destructive controls—has been mathematically audited to clear WCAG 2.1 AA (`>= 4.5:1`) in **both** Light (`:root`) and Dark (`.dark`) modes:

- **Neutral Text & Surfaces (Light `:root`)**:
  - `--elp-ink` (`#303133`) on `--elp-bg` (`#FFFFFF`) = **`13.02:1`** (AAA), on `--elp-bg-page` (`#F5F7FA`) = **`12.13:1`** (AAA).
  - `--elp-ink-regular` (`#4D5054`) on `#FFFFFF` = **`8.10:1`** (AAA), on `#F5F7FA` = **`7.55:1`** (AAA).
  - `--elp-ink-muted` (`#595D64`) on `#FFFFFF` = **`6.62:1`** (AA+), on `#F5F7FA` = **`6.16:1`** (AA+), on `--elp-bg-fill` (`#F0F2F5`) = **`5.90:1`** (AA+).
- **Neutral Text & Surfaces (Dark `.dark`)**:
  - `--elp-ink` (`#E5EAF3`) on `--elp-bg` (`#141414`) = **`15.26:1`** (AAA), on `--elp-bg-overlay` (`#1D1E1F`) = **`13.83:1`** (AAA), on `--elp-bg-fill` (`#262727`) = **`12.41:1`** (AAA).
  - `--elp-ink-regular` (`#CFD3DC`) on `#141414` = **`12.29:1`** (AAA), on `#1D1E1F` = **`11.13:1`** (AAA).
  - `--elp-ink-muted` (`#A3A6AD`) on `#141414` = **`7.56:1`** (AAA), on `#1D1E1F` = **`6.85:1`** (AA+), on `#262727` = **`6.15:1`** (AA+).
- **Primary Element Blue Dual-Polarity Calibration**:
  - **Light**: `--elp-on-primary` (`#FFFFFF`) on `--elp-primary` (`#1A6FD1`) = **`4.95:1`** (AA), hover `#145BB0` = **`6.66:1`**, active `#0F498F` = **`8.86:1`**. Inline `--elp-primary-ink` (`#1868C7`) on `#FFFFFF` = **`5.46:1`**, on `#F5F7FA` = **`5.09:1`**, on `--elp-primary-soft` (`#ECF5FF`) = **`4.96:1`**.
  - **Dark**: `--elp-on-primary` (`#081829`) on signature `--elp-primary` (`#409EFF`) = **`6.44:1`** (AA+), hover `#66B1FF` = **`7.93:1`**, active `#338AE6` = **`5.05:1`**. Inline `--elp-primary-ink` (`#66B1FF`) on `#141414` = **`8.16:1`**, on `#1D1E1F` = **`7.39:1`**, on `--elp-primary-soft` (`#182636`) = **`6.79:1`**.
- **Semantic Light-Tint Tags & Solid Status Buttons**:
  - **Success**: Light `--elp-success-ink` (`#216E16`) on `--elp-success-soft` (`#F0F9EB`) = **`5.88:1`** (Solid `--elp-on-success` `#FFFFFF` on `--elp-success` `#257518` = **`5.65:1`**); Dark `#85D65C` on `#1A2915` = **`8.58:1`** (Solid `#0B1C05` on `#67C23A` = **`7.75:1`**).
  - **Warning**: Light `--elp-warning-ink` (`#8A4F00`) on `--elp-warning-soft` (`#FDF6EC`) = **`6.12:1`** (Solid `#FFFFFF` on `#9C5900` = **`5.49:1`**); Dark `#F0B960` on `#2D2312` = **`8.68:1`** (Solid `#211504` on `#E6A23C` = **`8.42:1`**).
  - **Danger**: Light `--elp-danger-ink` (`#B82929`) on `--elp-danger-soft` (`#FEF0F0`) = **`5.59:1`** (Solid `--elp-on-danger` `#FFFFFF` on `--elp-danger` `#C93535` = **`5.19:1`**); Dark `#FF8F8F` on `#331919` = **`7.40:1`** (Solid `#FFFFFF` on `#C93535` = **`5.19:1`**).
  - **Info**: Light `--elp-info-ink` (`#4F545C`) on `--elp-info-soft` (`#F4F4F5`) = **`6.93:1`**; Dark `#B4B8C0` on `#222326` = **`7.90:1`**.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER place pure white text (`#FFFFFF`) on raw `#409EFF` (`--elp-brand-signal`)**: `#FFFFFF` over `#409EFF` measures `2.79:1` and fails WCAG 2.1 AA. Always use `--elp-primary` + `--elp-on-primary` for buttons and `--elp-primary-ink` for inline links and tags.
2. **NEVER use raw `#909399` or `--elp-ink-disabled` (`#8F9399` / `#6C6E72`) for legible metadata**: Table column headers, helper descriptions, timestamps, and pagination counters must use `--elp-ink-muted` (`#595D64` Light / `#A3A6AD` Dark, `>= 5.90:1`).
3. **NEVER inflate control corners into consumer pills or stack neon glows**: Buttons, inputs, tags, and dropdowns belong at `4px` (`--elp-radius-sm`) with crisp `1px` `--elp-border` dividers—never `rounded-full` primary action bars or glowing drop shadows.
4. **NEVER hardcode Light-only hex colors (`#FFFFFF`, `#F5F7FA`, `#303133`) inside interactive components**: Every scene surface, border, tag, and ink must resolve through `--elp-*` variables so toggling `.dark` flips cleanly into Element Plus's `#0A0A0A` / `#141414` / `#1D1E1F` dark ramp without blinding white patches.
5. **NEVER omit horizontal scroll containment on CRUD tables or Descriptions grids**: Always wrap multi-column tables inside `overflow-x-auto` and apply `min-w-0` on parent flex/grid panes so narrow `390px` viewports stay strictly free of document-level horizontal overflow.
6. **NEVER embed Element Plus, Element UI, or Ele.me trademarks**: Keep all product identities cleanly anchored to fictional enterprise domains (such as Qingzhou Ops ERP and `<QingzhouMark>`) or the adopting team's own brand.
7. **NEVER allow tabular financial figures or order counts to jitter**: Always pair numeric KPI cards, pagination totals, currency values, and SKU IDs with `--elp-font-mono` and `.elp-tabular`.
