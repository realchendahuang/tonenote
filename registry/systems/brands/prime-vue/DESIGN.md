# DESIGN.md — PrimeVue v4 Aura Design System (Clean-Room Specification)

> Unofficial clean-room open-source token study normalized from **PrimeVue v4 (`github.com/primefaces/primevue` & `primevue.org`, MIT)** targeting the canonical **Aura** theme preset. Captures PrimeVue's enterprise Vue 3 design language built around a three-tier CSS variable architecture (`Primitive → Semantic → Component`): crisp **Aura Emerald** (`#047857` Light AA / `#34D399` Dark), airy neutral Light Slate surfaces (`#F8FAFC` / `#FFFFFF` / `#EEF2F6`) transitioning smoothly into calm Aura Zinc Dark planes (`#09090B` / `#18181B` / `#27272A`), and flagship enterprise interaction patterns anchored by **DataTable Inline Filters**, **TreeSelect**, **SplitButton**, and **Pass-Through (`pt`)** DOM customization. All live scenes operate within the fictional clean-room enterprise platform **AuraGrid Enterprise (灵境组件台 · auragrid.example)** with zero PrimeTek or PrimeVue trademarks.

---

## 1. Philosophy & Visual Thesis: Three-Tier Token Enterprise Clarity

Enterprise Vue applications routinely manage hundreds of inventory records, nested organizational permissions, multi-format report exports, and strict corporate branding rules. Lightweight marketing kits lack dense data widgets, whereas legacy SASS component suites lock teams into rigid CSS overrides that break on every upgrade.

**PrimeVue v4 Aura** solves both challenges simultaneously through an **open-source CSS variable design token engine** paired with rich, accessible enterprise primitives:

1. **Three-Tier Token Architecture (`Primitive → Semantic → Component`)**:
   - Instead of sprinkling arbitrary hex literals across stylesheets, Aura cleanly layers raw color scales (`Emerald`, `Slate`, `Zinc`) beneath semantic roles (`--prv-bg`, `--prv-bg-card`, `--prv-primary`, `--prv-primary-soft`, `--prv-border`) and component states (`SplitButton` divider, `TreeSelect` selected node, `DataTable` inline filter row).
   - Flipping `.dark` swaps surface planes cleanly from crisp enterprise Light Slate (`#F8FAFC` canvas / `#FFFFFF` cards / `#EEF2F6` filter header band) to calm Aura Zinc obsidian (`#09090B` canvas / `#18181B` cards / `#27272A` muted wells) without neon glow or midnight-blue tint bleed—making Aura immediately distinct from dark-first midnight developer portals.
2. **Crisp Aura Emerald Calibrated for Strict WCAG 2.1 AA**:
   - Emerald is PrimeVue v4 Aura's unmistakable brand accent, signaling active filters, selected tree branches, confirmed actions, and keyboard focus rings.
   - To ensure every button label and focus badge clears WCAG 2.1 AA with generous margin, Light mode maps `--prv-primary` to Emerald-700 (`#047857` carrying `#FFFFFF` at **`5.48:1`**), while Dark mode elevates `--prv-primary` to luminous Emerald-400 (`#34D399` carrying deep emerald ink `--prv-ink-on-primary` `#042014` at **`8.94:1` AAA**).
3. **Signature Enterprise Trio (`DataTable Inline Filters`, `TreeSelect` & `SplitButton`)**:
   - **DataTable Inline Column Filters**: Filter controls live directly inside the `<thead>` filter sub-row above the exact column they filter—eliminating modal filter dialogs and keeping analysts anchored to live tabular results.
   - **Hierarchical TreeSelect**: Collapsible department/category trees allow single-click branch expansion and node selection inside a compact popover trigger with selection counts and crisp emerald highlight washes (`--prv-primary-soft`).
   - **SplitButton**: Pairs a one-click default commit action (`Export CSV`) with a `1px` internal hairline divider and chevron trigger opening secondary variants (`Export JSON`, `Print Spec`, `Sync Webhook`), preventing toolbar button sprawl.
4. **Pass-Through (`pt`) Structural Transparency**:
   - PrimeVue's Pass-Through (`pt`) model exposes every internal DOM section (`root`, `header`, `bodyRow`, `paginator`) for declarative styling without forked wrappers—a first-class engineering pattern demonstrated interactively across this pack's documentation and theme studio scenes.

---

## 2. Color & Surface Hierarchy (`tokens.css` Canonical Map)

Every surface plane, Aura Emerald primary token, contrast button pair, severity palette, border, elevation shadow, and motion variable in `tokens.css` is documented completely below across Light (`:root`) and Dark (`.dark`) polarities.

| Semantic Role                     | Token (`tokens.css`)                                                                  | Light (`:root`)                               | Dark (`.dark`)                                | PrimeVue v4 Aura Application Usage                                              |
| :-------------------------------- | :------------------------------------------------------------------------------------ | :-------------------------------------------- | :-------------------------------------------- | :------------------------------------------------------------------------------ |
| **Root Application Canvas**       | `--prv-bg` / `--prv-bg-canvas`                                                        | `#f8fafc` / `#f8fafc`                         | `#09090b` / `#09090b`                         | Airy Slate-50 enterprise shell (L) and neutral Zinc-950 dark ground (D)         |
| **Subtle Sidebar / Filter Rail**  | `--prv-bg-subtle`                                                                     | `#f1f5f9`                                     | `#111114`                                     | Secondary panels, Pass-Through JSON code troughs, and top bars                  |
| **Aura Card & DataTable Shell**   | `--prv-bg-card`                                                                       | `#ffffff`                                     | `#18181b`                                     | Elevated `8px`/`12px` Aura cards, DataTable body rows, and auth panels          |
| **Popover, TreeSelect & Menu**    | `--prv-bg-popover`                                                                    | `#ffffff`                                     | `#1f1f24`                                     | SplitButton dropdown menu, TreeSelect popup panel, and overlays                 |
| **Table Header & Paginator Well** | `--prv-bg-muted`                                                                      | `#eef2f6`                                     | `#27272a`                                     | DataTable `<thead>` filter row, segmented tab rails, and skeletons              |
| **Interactive Row Hover Wash**    | `--prv-bg-hover`                                                                      | `#e2e8f0`                                     | `#323238`                                     | Hovered DataTable rows, TreeSelect hovered nodes, and ghost buttons             |
| **Modal Overlay Scrim**           | `--prv-scrim`                                                                         | `rgba(15, 23, 42, 0.44)`                      | `rgba(0, 0, 0, 0.72)`                         | Calibrated backdrop scrim isolating floating dialogs                            |
| **Aura Emerald Primary Fill**     | `--prv-primary`                                                                       | `#047857`                                     | `#34d399`                                     | Primary CTA, SplitButton main half, active switch track, active paginator       |
| **Primary Hover & Active**        | `--prv-primary-hover` / `--prv-primary-active`                                        | `#065f46` / `#064e3b`                         | `#6ee7b7` / `#10b981`                         | Crisp interactive feedback maintaining `>= 6.78:1` AA+ contrast                 |
| **Ink on Aura Emerald**           | `--prv-ink-on-primary`                                                                | `#ffffff`                                     | `#042014`                                     | Polarity-inverted foreground ink (`5.48:1` L / `8.94:1` D AAA)                  |
| **Emerald Ink & Soft Highlight**  | `--prv-primary-ink` / `--prv-primary-soft` / `--prv-primary-border`                   | `#046c4e` / `#ecfdf5` / `#a7f3d0`             | `#6ee7b7` / `#092c22` / `#065f46`             | Selected TreeSelect branch, active filter chip, and highlight row (`>= 6.11:1`) |
| **Aura Contrast Action**          | `--prv-contrast` / `--prv-contrast-hover` / `--prv-ink-on-contrast`                   | `#18181b` / `#27272a` / `#ffffff`             | `#fafafa` / `#e4e4e7` / `#09090b`             | High-contrast monochrome Aura `severity="contrast"` button (`>= 14.89:1`)       |
| **Secondary Neutral Action**      | `--prv-secondary` / `--prv-secondary-hover` / `--prv-ink-on-secondary`                | `#f1f5f9` / `#e2e8f0` / `#1e293b`             | `#27272a` / `#3f3f46` / `#fafafa`             | Low-emphasis tonal buttons, TreeSelect badge counts, and reset triggers         |
| **Primary Content Ink**           | `--prv-ink`                                                                           | `#0f172a`                                     | `#fafafa`                                     | Headings, DataTable cell titles, TreeSelect node labels, input values           |
| **Secondary Content Ink**         | `--prv-ink-secondary`                                                                 | `#334155`                                     | `#d4d4d8`                                     | Descriptions, Pass-Through explanatory prose, and review comments               |
| **Muted & Disabled Ink**          | `--prv-ink-muted` / `--prv-ink-disabled`                                              | `#475569` / `#64748b`                         | `#a1a1aa` / `#71717a`                         | Column headers, helper hints, timestamps (`>= 4.97:1` on hover); disabled       |
| **Aura Borders & Input Edge**     | `--prv-border` / `--prv-border-strong` / `--prv-input`                                | `#e2e8f0` / `#cbd5e1` / `#cbd5e1`             | `#27272a` / `#3f3f46` / `#3f3f46`             | `1px` crisp table borders, SplitButton center seam, input outlines              |
| **Keyboard Focus Ring**           | `--prv-ring`                                                                          | `#047857`                                     | `#34d399`                                     | Accessible Aura Emerald focus outline paired with `--prv-shadow-focus`          |
| **Severity: Info**                | `--prv-info` / `--prv-info-ink` / `--prv-info-soft` / `--prv-info-border`             | `#0369a1` / `#035b8c` / `#eff8ff` / `#bae6fd` | `#38bdf8` / `#7dd3fc` / `#0c2436` / `#075985` | Schema notices, Pass-Through docs callouts, and info Tags (`>= 6.79:1`)         |
| **Severity: Success**             | `--prv-success` / `--prv-success-ink` / `--prv-success-soft` / `--prv-success-border` | `#047857` / `#046c4e` / `#ecfdf5` / `#a7f3d0` | `#34d399` / `#6ee7b7` / `#092c22` / `#065f46` | In-stock Tags, synced preset banners, and passed checks (`>= 6.11:1`)           |
| **Severity: Warn**                | `--prv-warning` / `--prv-warning-ink` / `--prv-warning-soft` / `--prv-warning-border` | `#9a4d05` / `#854104` / `#fff7ed` / `#fed7aa` | `#fbbf24` / `#fde068` / `#2d2009` / `#854d0e` | Low-stock advisories, deprecated token alerts, and warn Tags (`>= 7.18:1`)      |
| **Severity: Danger Action**       | `--prv-danger` / `--prv-danger-hover` / `--prv-ink-on-danger`                         | `#c81e1e` / `#a81818` / `#ffffff`             | `#b91c1c` / `#cf2222` / `#ffffff`             | Destructive solid buttons and irreversible delete confirmations (`>= 5.38:1`)   |
| **Severity: Danger Soft**         | `--prv-danger-ink` / `--prv-danger-soft` / `--prv-danger-border`                      | `#b41b1b` / `#fef2f2` / `#fecaca`             | `#fca5a5` / `#2d1215` / `#7f1d1d`             | Out-of-stock Tags, inline `role="alert"` form errors (`>= 6.17:1`)              |
| **Radii & Elevation Shadows**     | `--prv-radius-sm` / `--prv-radius-md` / `--prv-shadow-card` / `--prv-shadow-popover`  | `6px` / `8px` / subtle lift                   | `6px` / `8px` / crisp dark ring               | Disciplined Aura control geometry and popover layering                          |
| **Motion Timing Tokens**          | `--prv-dur-fast` / `--prv-dur-menu` / `--prv-ease-aura`                               | `120ms` / `150ms` / Aura ease                 | `120ms` / `150ms` / Aura ease                 | Control transitions and SplitButton / TreeSelect popup reveals                  |

### Surface Stratification Rules

1. **Crisp Light-First Separation**: In Light mode, `--prv-bg` (`#F8FAFC`) surrounds pure white `--prv-bg-card` (`#FFFFFF`) surfaces framed by `1px solid var(--prv-border)` (`#E2E8F0`), while DataTable header rows and inline filter tracks step softly into `--prv-bg-muted` (`#EEF2F6`).
2. **Clean Popover Lift**: `PrimeSplitButton` menus and `PrimeTreeSelect` dropdown panels always elevate on `--prv-bg-popover` with `--prv-shadow-popover` and `1px solid var(--prv-border-strong)`, ensuring clear visual separation over busy DataTables.

---

## 3. Typography & CJK Discipline

PrimeVue v4 Aura favors clean, balanced neutral grotesque typography engineered for multi-column tables, hierarchical tree labels, and code configuration blocks:

- **Enterprise UI Sans (`--prv-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Provides crisp counters at `12px`–`14px` inside inline DataTable filter inputs, TreeSelect branches, and severity Tags, paired seamlessly with Simplified Chinese sans fallbacks.
- **Pass-Through & Token Monospace (`--prv-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`. Renders `definePreset(Aura, ...)`, `pt.bodyRow`, `$dt('emerald.500')`, SKU codes (`AG-2041`), prices, and paginator ranges with strict `.prv-tabular` alignment.

| Typographic Role               | Font Stack        | Size / Weight               | Line Height | Tracking   | Aura Enterprise Usage                                               |
| :----------------------------- | :---------------- | :-------------------------- | :---------- | :--------- | :------------------------------------------------------------------ |
| **Portal / Page Heading**      | `--prv-font-sans` | `22px–30px` / `700`         | `1.18`      | `-0.025em` | Aura showcase titles, workspace headers                             |
| **Card & Panel Title**         | `--prv-font-sans` | `15px–17px` / `600`         | `1.32`      | `-0.015em` | `<PrimeCard>` headings, auth forms, preset editors                  |
| **Body & Review Prose**        | `--prv-font-sans` | `13px–14px` / `400`         | `1.6`       | `0`        | Pass-Through documentation, architecture review thread              |
| **Button, SplitButton & Tree** | `--prv-font-sans` | `12.5px–13.5px` / `500–600` | `1.35`      | `-0.005em` | Action labels, TreeSelect node titles, tab items                    |
| **Table Head & Severity Tag**  | `--prv-font-sans` | `11px–12px` / `600`         | `1.35`      | `0.02em`   | DataTable column headers, severity status tags                      |
| **Token, SKU & `pt` Key**      | `--prv-font-mono` | `11.5px–12.5px` / `500`     | `1.45`      | `0`        | `definePreset` blocks, `pt` paths, SKU/price cells (`.prv-tabular`) |

### Bilingual CJK Typography Contract

1. **Readable Multi-Line Leading**: Maintain `1.6`–`1.68` line-height on multi-line Chinese documentation and review comments so CJK characters stay open next to inline monospace `pt` property chips.
2. **Half-Width Spacing Around Vue / Token Terms**: Separate Chinese copy cleanly from English identifiers and numbers (for example, `通过 Pass-Through (pt) 覆写 DataTable 节点`, `亮色对比度达 5.48:1`). Never apply italics to Chinese characters.
3. **Compact Filter & Action Copy**: Keep SplitButton labels, TreeSelect placeholders, and severity Tags concise (`导出 CSV` / `Export CSV`, `库存充足` / `IN STOCK`) with `whitespace-nowrap` so toolbars wrap cleanly on `390px` screens.
4. **Strict Neutral Contrast**: Never drop readable Chinese table headers or helper descriptions onto `--prv-ink-disabled`; bind all legible metadata to `--prv-ink-muted` (`#475569` Light / `#A1A1AA` Dark).

---

## 4. Layout Rhythm, Geometry & 390px Safety

Aura interfaces balance airy `16px`–`24px` outer spacing with crisp, scannable enterprise density inside data tables and toolbars:

1. **Aura Border Radius Ladder**:
   - `--prv-radius-xs` (`4px`): Compact severity Tags, TreeSelect node highlight pills, code badges.
   - `--prv-radius-sm` (`6px`): Canonical default for Aura buttons, SplitButtons, inputs, inline table filters, and switches.
   - `--prv-radius-md` (`8px`): Popover dropdown menus, Aura inline Messages, filter containers.
   - `--prv-radius-lg` (`12px`): `<PrimeCard>` outer frames, DataTable card wrappers, hero showcases.
   - `--prv-radius-pill` (`9999px`): Switch tracks, rounded Tag option, circular status dots.
2. **Enterprise DataTable + Toolbar Cadence**:
   - **Toolbar Row**: Left side pairs a collapsible `<PrimeTreeSelect>` department/category picker with active filter tags; right side anchors a `<PrimeSplitButton>` primary export action plus quick reset button.
   - **Inline Filter `<thead>`**: Column titles sit in Row 1; compact per-column text inputs and severity selectors sit directly below in Row 2, providing immediate column-level filtering with zero modal detours.
   - **Paginator Footer**: Displays `Showing X–Y of Z` in `.prv-tabular` monospace alongside previous/next page buttons and density selection.
3. **390px & 540px Responsive Safety Checklist**:
   - Every scene wrapper enforces `min-h-full w-full overflow-x-hidden`.
   - Every flex/grid column holding code snippets, TreeSelect triggers, or SplitButtons applies `min-w-0`.
   - Every DataTable and token specification table sits inside an explicit `overflow-x-auto` container (`min-w-[600px]`) so inline column filter inputs stay comfortably sized without clipping or causing page-level horizontal scroll.
   - SplitButton and TreeSelect dropdowns align right or left safely within viewport margins (`max-w-[calc(100vw-2rem)]`).

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Aura Primitives (`primitives.tsx`)

- **`AuraGridMark`**: Clean-room geometric hexagonal/grid emerald prism emblem rendered exclusively via `--prv-primary` and `--prv-ink-on-primary` (zero PrimeVue trademarks).
- **`PrimeButton`**: Six canonical Aura variants — `primary` (Aura Emerald), `secondary`, `outlined`, `text`, `contrast`, and `danger` — across `xs | sm | md | lg` sizes with `loading` (`<PrimeSpinner>`), `disabled`, hover feedback, and `.prv-focus`.
- **`PrimeSplitButton`**: Signature PrimeVue compound action pairing a primary commit button with a `1px` vertical seam and chevron menu trigger opening a keyboard/click-dismissible action popover (`.prv-menu-in`).
- **`PrimeTreeSelect`**: Signature PrimeVue hierarchical tree picker supporting nested expandable branches (`ChevronRight` / `ChevronDown`), node badges, selection pill display, and instant clear action.
- **`PrimeTag`**, **`PrimeCard`**, **`PrimeInput`**, **`PrimeSwitch`**, **`PrimeTabs`**, **`PrimeMessage`**, **`PrimeSkeleton`**, and **`PrimeSpinner`**: Full accessible enterprise primitive set with `aria-invalid`, `role="alert"`, `.prv-input-error`, and `.prv-skeleton`.

### Interactive Variant & State Matrix

| Component                      | Default State                                                                            | Hover State                                                                | Active / Focus-Visible                                                                                | Disabled / Loading / Error                                                   |
| :----------------------------- | :--------------------------------------------------------------------------------------- | :------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------- |
| **`PrimeButton` (`primary`)**  | `--prv-primary` fill, `--prv-ink-on-primary` ink, `6px`                                  | Transitions in `120ms` to `--prv-primary-hover` (`7.68:1` L / `11.28:1` D) | `--prv-primary-active` + `--prv-shadow-focus`                                                         | `disabled`: `opacity-50`, `cursor-not-allowed`; `loading`: `<PrimeSpinner>`  |
| **`PrimeButton` (`contrast`)** | `--prv-contrast` fill, `--prv-ink-on-contrast` (`>= 17.72:1` AAA)                        | Shifts to `--prv-contrast-hover` (`>= 14.89:1` AAA)                        | `.prv-focus` emerald ring                                                                             | High-emphasis monochrome enterprise commits                                  |
| **`PrimeButton` (`outlined`)** | `--prv-bg-card`, `1px` `--prv-border-strong`, `--prv-ink`                                | Washes softly into `--prv-bg-hover` (`>= 12.20:1`)                         | `.prv-focus` emerald halo                                                                             | Secondary actions, clear filters, paginator buttons                          |
| **`PrimeSplitButton`**         | Unified `6px` Emerald frame with left commit & right chevron separated by subtle divider | Each half independently highlights to `--prv-primary-hover`                | Chevron opens `.prv-menu-in` `--prv-bg-popover` menu (`--prv-shadow-popover`)                         | `aria-expanded` & `aria-haspopup="menu"` accessible states                   |
| **`PrimeTreeSelect`**          | `6px` input-like trigger showing selected node path + chevron                            | Border strengthens to `--prv-border-strong`                                | Opens expandable tree popover; selected leaf highlights in `--prv-primary-soft` + `--prv-primary-ink` | Supports clearing filter back to All Categories                              |
| **`PrimeInput`**               | `--prv-bg-card`, `1px` `--prv-input`, `6px` radius                                       | Border shifts to `--prv-border-strong`                                     | `--prv-ring` + `--prv-shadow-focus`                                                                   | `.prv-input-error` (`--prv-danger` + `--prv-shadow-danger`) + `role="alert"` |
| **`PrimeMessage`**             | Soft severity wash (`--prv-info-soft` / `success` / `warning` / `danger`) + `1px` border | Static diagnostic clarity                                                  | `role="alert"` on error severity                                                                      | Inline form & Pass-Through validation alerts                                 |

### Motion Choreography

| Token / Keyframe                 | Timing & Curve                                                 | Role                                                                                      |
| :------------------------------- | :------------------------------------------------------------- | :---------------------------------------------------------------------------------------- |
| `--prv-dur-fast` + `.prv-ctrl`   | `120ms` `--prv-ease-aura` (`cubic-bezier(0.2, 0.85, 0.25, 1)`) | Instant hover shifts, input border focus, and toggle transitions                          |
| `--prv-dur-menu` + `prv-menu-in` | `150ms` `--prv-ease-aura`                                      | Crisp `-4px` downward reveal + `0.985 -> 1` scale for SplitButton and TreeSelect popovers |
| `prv-spin` / `prv-shimmer`       | `650ms` linear / `1400ms` ease-in-out                          | Async button loading spinner and DataTable skeleton placeholders                          |

All transitions and keyframe animations collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every rendered foreground/background pair across Light (`:root`) and Dark (`.dark`)—including Aura Emerald primary rest/hover/active states, Contrast buttons, muted DataTable headers over hover rows, and all four PrimeVue severity palettes—has been mathematically audited against WCAG 2.1 AA (`>= 4.5:1` normal text, minimum system ratio **`4.97:1`**):

- **Aura Emerald Primary Verification**:
  - **Light Mode**: `--prv-ink-on-primary` (`#FFFFFF`) on `--prv-primary` (`#047857`) = **`5.48:1` (AA+)**; on `--prv-primary-hover` (`#065F46`) = **`7.68:1` (AAA)**; on `--prv-primary-active` (`#064E3B`) = **`9.72:1` (AAA)**. Soft TreeSelect highlight `--prv-primary-ink` (`#046C4E`) on `--prv-primary-soft` (`#ECFDF5`) = **`6.11:1`**, on `--prv-bg-card` (`#FFFFFF`) = **`6.44:1`**.
  - **Dark Mode**: `--prv-ink-on-primary` (`#042014`) on `--prv-primary` (`#34D399`) = **`8.94:1` (AAA)**; on `--prv-primary-hover` (`#6EE7B7`) = **`11.28:1` (AAA)**; on `--prv-primary-active` (`#10B981`) = **`6.78:1` (AA+)**. Soft highlight `--prv-primary-ink` (`#6EE7B7`) on `--prv-primary-soft` (`#092C22`) = **`9.88:1`**, on `--prv-bg-card` (`#18181B`) = **`11.62:1`**.
- **Aura Contrast & Secondary Action Verification**:
  - **Contrast CTA**: Light `#FFFFFF` on `#18181B` = **`17.72:1` (AAA)**, hover `#27272A` = **`14.89:1`**; Dark `#09090B` on `#FAFAFA` = **`19.06:1` (AAA)**, hover `#E4E4E7` = **`15.68:1`**.
- **Light Slate & Dark Zinc Surface Ladder Verification**:
  - **Light Mode**: `--prv-ink` (`#0F172A`) reaches **`17.85:1`** on `#FFFFFF` and **`17.06:1`** on `#F8FAFC`. `--prv-ink-muted` (`#475569`) reaches **`7.58:1`** on `#FFFFFF`, **`7.24:1`** on `#F8FAFC`, **`6.74:1`** on `#EEF2F6`, and **`6.15:1`** even on `#E2E8F0` hovered rows.
  - **Dark Mode**: `--prv-ink` (`#FAFAFA`) reaches **`19.06:1`** on `#09090B` and **`16.97:1`** on `#18181B`. `--prv-ink-muted` (`#A1A1AA`) achieves **`7.76:1`** on `#09090B`, **`6.91:1`** on `#18181B`, **`5.81:1`** on `#27272A`, and **`4.97:1`** on `#323238` hovered rows.
- **Severity Palette Verification**:
  - **Info**: Light `#035B8C` on `#EFF8FF` = **`6.79:1`**; Dark `#7DD3FC` on `#0C2436` = **`9.53:1`**.
  - **Success**: Light `#046C4E` on `#ECFDF5` = **`6.11:1`**; Dark `#6EE7B7` on `#092C22` = **`9.88:1`**.
  - **Warning**: Light `#854104` on `#FFF7ED` = **`7.18:1`**; Dark `#FDE068` on `#2D2009` = **`12.13:1`**.
  - **Danger**: Solid `#FFFFFF` on `#C81E1E` (L) = **`5.74:1`**, hover `#A81818` = **`7.48:1`**; Dark `#FFFFFF` on `#B91C1C` = **`6.47:1`**, hover `#CF2222` = **`5.38:1`**; soft Tags **`6.17:1`** (L) / **`9.15:1`** (D).
- **Polarity Separation Verification**: Light Slate-50 canvas (`#F8FAFC`, relative luminance `0.954`) vs Dark Zinc-950 canvas (`#09090B`, relative luminance `0.003`) provides a clean `0.951` luminance spread.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** place white `#FFFFFF` text onto Dark-mode Aura Emerald-400 (`#34D399`) or Light-mode uncalibrated Emerald-500 (`#10B981`, only `2.54:1` FAIL) — always use `--prv-primary` (`#047857` Light / `#34D399` Dark) paired exclusively with `--prv-ink-on-primary` (`#FFFFFF` Light / `#042014` Dark).
2. **NEVER** conflate PrimeVue Aura with dark-only midnight-navy neon Vue portals (`#020420` + radial emerald spotlights); Aura is light-first enterprise neutrality (`#F8FAFC` / `#FFFFFF` Light and crisp Zinc `#09090B` / `#18181B` Dark).
3. **NEVER** dim severity Tag labels, paginator captions, or inline filter headers with `opacity-80` / `opacity-75` utilities — always use the audited full-opacity ink tokens (`--prv-ink`, `--prv-ink-secondary`, `--prv-ink-muted`).
4. **NEVER** render a DataTable with inline column filters outside an explicit `overflow-x-auto` wrapper or drop `min-w-0` on parent flex/grid columns — narrow `390px` screens must scroll tables cleanly without breaking layout width.
5. **NEVER** omit `.prv-tabular` on SKU columns, inventory counts, pricing cells, or paginator totals.
6. **NEVER** embed PrimeTek or PrimeVue logos or trademarks — use clean-room `<AuraGridMark>` and the fictional **AuraGrid Enterprise (auragrid.example)** domain.
7. **NEVER** omit `@media (prefers-reduced-motion: reduce)` handling on `.prv-menu-in`, `.prv-spinner`, and `.prv-skeleton`.
