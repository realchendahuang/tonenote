# DESIGN.md — Vuetify 3 Blueprint Studio System (Clean-Room Specification)

> Unofficial clean-room open-source token study normalized from **Vuetify 3 (`github.com/vuetifyjs/vuetify` & `vuetifyjs.com`, MIT)** targeting Vue's flagship Blueprint application framework identity. Expresses crisp architectural structure that stands clearly apart from pastel organic `material-3`: sharp neutral application chrome (`#F5F7FA` / `#FFFFFF` / `#E8EEF5` Light ↔ `#121212` / `#1E1E1E` / `#282C34` Dark), signature **Blueprint Cobalt** (`#1867C0` Light AA / `#6EC1FF` Dark) paired with **Blueprint Teal** (`#00796B` Light / `#4DB6AC` Dark), explicit **four-tier elevation shadows** (`elevation-1` through `elevation-8`), architectural `4px`–`8px` corners, and Vuetify's signature application trio: **NavigationDrawer + AppBar shell**, **DataIterator**, and inverted **Snackbar** ergonomics. All scenes operate within the fictional clean-room Vue studio **VeloDeck Studio (蓝图应用工坊 · velodeck.example)** with zero Vuetify trademarks.

---

## 1. Philosophy & Visual Thesis: Structured Application Blueprints

Production Vue 3 business applications—admin consoles, multi-tenant studios, catalog managers, and developer portals—need far more than isolated buttons. They need a cohesive **application shell grammar** where the top AppBar, collapsible NavigationDrawer, card elevation hierarchy, DataIterator collection grid, and bottom Snackbar feedback bar work together effortlessly out of the box.

**Vuetify 3 Blueprint Studio** codifies that disciplined application framework philosophy while separating itself unambiguously from soft, lavender-tinted consumer Material 3 kits:

1. **Crisp Neutral Chrome & Explicit Elevation Shadows (`elevation-1` to `elevation-8`)**:
   - In Light mode, neutral cool-gray application canvas (`--vtf-bg` `#F5F7FA`) frames pure white `v-card` sheets (`--vtf-bg-card` `#FFFFFF`) lifted by true multi-layer ambient + penumbra elevation shadows (`--vtf-elevation-1`, `--vtf-elevation-2`, `--vtf-elevation-4`, `--vtf-elevation-8`).
   - In Dark mode, canonical dark surface `#121212` (`--vtf-bg`) steps upward into `#1E1E1E` cards (`--vtf-bg-card`) and `#282C34` AppBar/Drawer rails (`--vtf-bg-muted`), reinforced by deep shadows and subtle `1px` top/perimeter rim highlights so hierarchy remains crystal clear even on calibrated OLED displays.
2. **Blueprint Cobalt & Teal Duality**:
   - **Blueprint Cobalt** (`--vtf-primary`) carries Vuetify's unmistakable architectural identity: `#1867C0` with `#FFFFFF` ink (`5.61:1` AA+) in Light mode, inverting cleanly to luminous `#6EC1FF` with deep navy ink `--vtf-ink-on-primary` `#071A2E` (`8.97:1` AAA) in Dark mode.
   - **Blueprint Teal** (`--vtf-secondary`) acts as the disciplined framework secondary action and confirmation accent (`#00796B` with `#FFFFFF` at `5.32:1` in Light; `#4DB6AC` with `#06211E` at `6.91:1` in Dark), distinguishing secondary utilities from primary navigation commits without rainbow clutter.
3. **Architectural `4px`–`8px` Geometry & Roboto Clarity**:
   - Rather than 28px organic squircles or bubbly shapes, Vuetify Blueprint commits to tight `4px` buttons and inputs (`--vtf-radius-sm`), `6px` snackbars and popovers (`--vtf-radius-md`), and `8px` elevated cards (`--vtf-radius-lg`) typeset in canonical **Roboto** (`--vtf-font-sans`) with tracked medium-bold action labels.
4. **Signature Application Shell Trio (`NavigationDrawer + AppBar`, `DataIterator`, `Snackbar`)**:
   - **NavigationDrawer + AppBar**: Persistent Cobalt/surface AppBar paired with a collapsible side NavigationDrawer that toggles seamlessly between full label navigation (`220px`) and compact icon rail (`60px`) on desktop or responsive bar on mobile.
   - **DataIterator**: Flexible dataset presenter allowing operators to flip identical filtered/sorted/paginated items between elevated **Card Grid** view and dense **Table** view without losing selection or page state.
   - **Snackbar**: Inverted high-contrast bottom toast bar (`#1E242E` in Light / `#EDF2F7` in Dark) announcing mutations with an accessible one-click **Undo** action (`--vtf-snackbar-action`).

---

## 2. Color & Surface Hierarchy (`tokens.css` Canonical Map)

Every neutral plane, Blueprint Cobalt & Teal pair, inverted Snackbar token, semantic framework status, elevation shadow, and motion variable declared in `tokens.css` is documented exhaustively below across Light (`:root`) and Dark (`.dark`) polarities.

| Semantic Role                   | Token (`tokens.css`)                                                                  | Light (`:root`)                               | Dark (`.dark`)                                | Vuetify Blueprint Application Usage                                               |
| :------------------------------ | :------------------------------------------------------------------------------------ | :-------------------------------------------- | :-------------------------------------------- | :-------------------------------------------------------------------------------- |
| **Root Application Canvas**     | `--vtf-bg` / `--vtf-bg-canvas`                                                        | `#f5f7fa` / `#f5f7fa`                         | `#121212` / `#121212`                         | Crisp neutral app shell canvas (L) and canonical Material/Vuetify dark ground (D) |
| **Subtle Code / Rail Surface**  | `--vtf-bg-subtle`                                                                     | `#edf1f7`                                     | `#181a1f`                                     | NavigationDrawer background, code preview wells, and AppBar secondary bands       |
| **Elevated `v-card` Surface**   | `--vtf-bg-card`                                                                       | `#ffffff`                                     | `#1e1e1e`                                     | Primary elevated sheets, DataIterator cards, login forms, and config panels       |
| **Popover & Menu Sheet**        | `--vtf-bg-popover`                                                                    | `#ffffff`                                     | `#242830`                                     | Elevated floating menus, dropdown lists, and blueprint inspector popovers         |
| **Muted Track & Table Header**  | `--vtf-bg-muted`                                                                      | `#e8eef5`                                     | `#282c34`                                     | Table headers, inactive tab tracks, rail badge chips, and loading skeletons       |
| **Interactive Hover Surface**   | `--vtf-bg-hover`                                                                      | `#dce5f0`                                     | `#323842`                                     | Drawer route hover, table row hover, and text/outlined button hover wash          |
| **Dialog Backdrop Scrim**       | `--vtf-scrim`                                                                         | `rgba(20, 26, 36, 0.46)`                      | `rgba(0, 0, 0, 0.74)`                         | Calibrated backdrop dimming isolating active modal dialogs                        |
| **Blueprint Cobalt Primary**    | `--vtf-primary`                                                                       | `#1867c0`                                     | `#6ec1ff`                                     | Signature elevated CTA, AppBar accent, active switch track, and active page       |
| **Cobalt Hover & Active**       | `--vtf-primary-hover` / `--vtf-primary-active`                                        | `#1355a1` / `#0f4482`                         | `#91d1ff` / `#4db0fa`                         | Tactile elevation shift maintaining `>= 7.39:1` AAA contrast on hover             |
| **Ink on Blueprint Cobalt**     | `--vtf-ink-on-primary`                                                                | `#ffffff`                                     | `#071a2e`                                     | Polarity-inverted foreground ink (`5.61:1` L / `8.97:1` D AAA)                    |
| **Cobalt Ink & Tonal Surface**  | `--vtf-primary-ink` / `--vtf-primary-soft` / `--vtf-primary-border`                   | `#1459a8` / `#eaf3fc` / `#b3d4f5`             | `#8fd0ff` / `#112a45` / `#265c94`             | Tonal buttons, active NavigationDrawer item, and primary Chips (`>= 6.19:1`)      |
| **Blueprint Teal Secondary**    | `--vtf-secondary` / `--vtf-secondary-hover`                                           | `#00796b` / `#006156`                         | `#4db6ac` / `#75cbc3`                         | Secondary framework action button, clone/sync triggers (`>= 5.32:1`)              |
| **Ink on Blueprint Teal**       | `--vtf-ink-on-secondary`                                                              | `#ffffff`                                     | `#06211e`                                     | Crisp label ink over Teal actions (`5.32:1` L / `6.91:1` D)                       |
| **Teal Ink & Soft Chip**        | `--vtf-secondary-ink` / `--vtf-secondary-soft` / `--vtf-secondary-border`             | `#00695c` / `#e6f5f3` / `#9ad8d0`             | `#75cbc3` / `#0f2e2b` / `#216b64`             | Secondary tonal badges, Blueprint feature pills, and active toggles (`>= 5.90:1`) |
| **Primary Content Ink**         | `--vtf-ink`                                                                           | `#141a24`                                     | `#f3f6fa`                                     | AppBar headings, `v-card` titles, DataIterator titles, and input text             |
| **Secondary Content Ink**       | `--vtf-ink-secondary`                                                                 | `#364152`                                     | `#cdd5e0`                                     | Body prose, API prop descriptions, and review comments                            |
| **Muted & Disabled Ink**        | `--vtf-ink-muted` / `--vtf-ink-disabled`                                              | `#4b586b` / `#6b788b`                         | `#9fb0c4` / `#6f7c8e`                         | Table headers, timestamps, pagination counters (`>= 5.33:1` on hover)             |
| **Blueprint Borders & Input**   | `--vtf-border` / `--vtf-border-strong` / `--vtf-input`                                | `#d8e1ec` / `#b8c6d8` / `#b8c6d8`             | `#2d333d` / `#414a58` / `#414a58`             | Outlined card borders, drawer divider seams, and outlined text inputs             |
| **Keyboard Focus Ring**         | `--vtf-ring`                                                                          | `#1867c0`                                     | `#6ec1ff`                                     | Crisp Blueprint Cobalt keyboard focus halo paired with `--vtf-shadow-focus`       |
| **Info Status Semantics**       | `--vtf-info` / `--vtf-info-ink` / `--vtf-info-soft` / `--vtf-info-border`             | `#0b6ea8` / `#095d8f` / `#e9f5fc` / `#abd7f2` | `#64c2f7` / `#8fd5fa` / `#102a3b` / `#1e628c` | Blueprint preset info alerts and framework notice chips (`>= 6.37:1`)             |
| **Success Status Semantics**    | `--vtf-success` / `--vtf-success-ink` / `--vtf-success-soft` / `--vtf-success-border` | `#1e7a34` / `#18662b` / `#eaf7ed` / `#a7deb5` | `#66d17a` / `#8ee09d` / `#112e18` / `#226b34` | Active deployment chips, passing checks, and auth confirmations (`>= 6.40:1`)     |
| **Warning Status Semantics**    | `--vtf-warning` / `--vtf-warning-ink` / `--vtf-warning-soft` / `--vtf-warning-border` | `#965000` / `#804300` / `#fff5e5` / `#f2cc91` | `#ffb74d` / `#ffd180` / `#33230c` / `#805519` | Deprecation flags, pending migration banners, and quota notices (`>= 7.15:1`)     |
| **Danger Solid & Soft Tokens**  | `--vtf-danger` / `--vtf-danger-hover` / `--vtf-danger-ink` / `--vtf-danger-soft`      | `#c62828` / `#a81f1f` / `#b22222` / `#fdecec` | `#b71c1c` / `#cc2828` / `#ff8a8a` / `#361517` | Destructive buttons and inline `role="alert"` form errors (`>= 5.38:1`)           |
| **Inverted Snackbar Surface**   | `--vtf-snackbar-bg` / `--vtf-snackbar-ink` / `--vtf-snackbar-action`                  | `#1e242e` / `#f5f7fa` / `#7cc8ff`             | `#edf2f7` / `#141a24` / `#1355a1`             | High-contrast inverted bottom toast notification + Undo action (`>= 6.56:1`)      |
| **Structured Elevation Ladder** | `--vtf-elevation-1` / `--vtf-elevation-2` / `--vtf-elevation-4` / `--vtf-elevation-8` | Ambient + penumbra shadow steps               | Dark shadow + subtle `1px` surface rim        | Resting cards (`1`), raised buttons (`2`), AppBar (`4`), Snackbar/modals (`8`)    |
| **Radii & Standard Motion**     | `--vtf-radius-sm` / `--vtf-radius-lg` / `--vtf-dur-fast` / `--vtf-dur-snackbar`       | `4px` / `8px` / `140ms` / `200ms`             | `4px` / `8px` / `140ms` / `200ms`             | Architectural Blueprint corners and smooth elevation/drawer transitions           |

### Elevation Layering Rules

1. **Purposeful Elevation Assignment**:
   - `elevation={0}`: Flat outlined containers framed by `1px solid var(--vtf-border)` (e.g., code blocks, embedded spec sheets).
   - `elevation={1}` (`--vtf-elevation-1`): Standard resting DataIterator cards and workspace modules.
   - `elevation={2}` (`--vtf-elevation-2`): Elevated primary buttons, featured cards, and hovered interactive panels.
   - `elevation={4}` (`--vtf-elevation-4`): Sticky AppBar chrome and active elevated cards.
   - `elevation={8}` (`--vtf-elevation-8`): Floating bottom Snackbar toasts and high-priority popovers.
2. **Dark Elevation Clarity**: Because shadows become less visible against `#121212`, Dark-mode elevation tokens pair deeper ambient shadows with crisp `0 0 0 1px rgba(255, 255, 255, 0.05..0.10)` rim highlights so every plane stays unmistakably separated.

---

## 3. Typography & CJK Discipline

Vuetify 3 Blueprint preserves **Roboto's** clean, engineered humanist geometry across application chrome, dense DataIterator grids, and technical documentation:

- **Application Sans (`--vtf-font-sans`)**: `"Roboto", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Roboto's open apertures and steady rhythm make AppBar titles, NavigationDrawer routes, and uppercase-accented Blueprint buttons instantly recognizable while pairing smoothly with Simplified Chinese sans glyphs.
- **Blueprint & Config Monospace (`--vtf-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`. Typesets `createVuetify({ blueprint })` blocks, CSS elevation values, API prop signatures (`v-data-iterator`), and tabular pagination counts with `.vtf-tabular`.

| Typographic Role              | Font Stack        | Size / Weight           | Line Height | Tracking  | Blueprint Framework Usage                                  |
| :---------------------------- | :---------------- | :---------------------- | :---------- | :-------- | :--------------------------------------------------------- |
| **Hero / Studio Headline**    | `--vtf-font-sans` | `24px–32px` / `700`     | `1.16`      | `-0.02em` | Showcase titles, application landing headers               |
| **AppBar & Card Title**       | `--vtf-font-sans` | `15px–18px` / `700`     | `1.3`       | `-0.01em` | Top AppBar title, `<VuetifyCard>` headers                  |
| **Body & API Description**    | `--vtf-font-sans` | `13px–14px` / `400`     | `1.6`       | `0`       | Card descriptions, API docs prose, team comments           |
| **Elevated Action Button**    | `--vtf-font-sans` | `12px–13px` / `500–700` | `1.3`       | `0.02em`  | Elevated/Flat/Tonal Blueprint CTA labels                   |
| **Drawer Route & Chip Label** | `--vtf-font-sans` | `12px–13px` / `500`     | `1.35`      | `0`       | NavigationDrawer links, filter Chips, tabs                 |
| **Props, Slots & Elevation**  | `--vtf-font-mono` | `11.5px–12.5px` / `500` | `1.45`      | `0`       | `createVuetify()` code, `elevation-4`, pagination counters |

### Bilingual CJK Typography Contract

1. **Balanced Leading for Technical Chinese**: Keep `1.6`–`1.68` line-height on multi-line Chinese descriptions, API notes, and Snackbar explanations so CJK glyphs never crowd monospace Vue prop names.
2. **Half-Width Spacing Around Framework Terms**: Always insert clean spaces between Chinese text and Vue/Vuetify terms or numbers (for example, `切换 NavigationDrawer 窄轨模式`, `支持 elevation-1 至 elevation-8 海拔阶梯`, `亮色对比度 5.61:1`). Never italicize CJK characters.
3. **Crisp Action Brevity**: Keep AppBar triggers, Drawer labels, and Snackbar actions brief (`撤销` / `UNDO`, `收起导航` / `Rail`, `卡片视图` / `Grid`) with `whitespace-nowrap` so shell headers stay clean on `390px` viewports.
4. **Full-Opacity Ink Discipline**: Never apply opacity classes to dim Chinese or English descriptions; always select `--vtf-ink`, `--vtf-ink-secondary`, or `--vtf-ink-muted`.

---

## 4. Layout Rhythm, Geometry & 390px Safety

Vuetify's signature application shell establishes predictable spatial landmarks across every viewport width:

1. **Architectural Blueprint Radii**:
   - `--vtf-radius-sm` (`4px`): Buttons, text inputs, NavigationDrawer items, dense table checkboxes.
   - `--vtf-radius-md` (`6px`): Snackbars, alert callouts, segmented tabs, code containers.
   - `--vtf-radius-lg` (`8px`): Standard `<VuetifyCard>` panels, AppBar shell frame, login card.
   - `--vtf-radius-pill` (`9999px`): Filter Chips (`<VuetifyChip>`), switch tracks, rail notification badges.
2. **NavigationDrawer + AppBar + DataIterator Shell**:
   - **AppBar**: `52px`–`56px` elevated bar (`--vtf-elevation-4`) housing the Drawer collapse toggle, `<VeloDeckMark>`, view switcher (`Grid / Table`), and primary Cobalt action.
   - **NavigationDrawer**: Collapsible sidebar smoothly transitioning (`180ms`) between full `216px` labeled navigation and `60px` icon-rail mode on `md+` screens, stacking cleanly into a horizontal wrap strip on mobile `< 768px` so zero horizontal overflow ever occurs at `390px`.
   - **DataIterator**: Responsive `grid-cols-1 sm:grid-cols-2 xl:grid-cols-3` elevated card grid toggling seamlessly to an `overflow-x-auto` structured data table with pagination controls.
3. **390px & 540px Responsive Safety Checklist**:
   - Every scene wrapper locks `min-h-full w-full overflow-x-hidden`.
   - Every grid/flex child inside AppBars, NavigationDrawers, and DataIterators enforces `min-w-0`.
   - Every Table view and API props matrix resides inside an explicit `overflow-x-auto` container (`min-w-[540px]`).
   - Bottom `<VuetifySnackbar>` renders cleanly inside the container width (`w-full sm:w-auto sm:min-w-[320px] max-w-full`) so mobile screens never clip the Undo action button.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Blueprint Primitives (`primitives.tsx`)

- **`VeloDeckMark`**: Clean-room geometric architectural V-chevron blueprint emblem rendered exclusively with `--vtf-primary`, `--vtf-secondary`, and `--vtf-ink-on-primary` (zero Vuetify trademarks).
- **`VuetifyButton`**: Seven Blueprint variants — `elevated` (Cobalt with `--vtf-elevation-2` lifting to `--vtf-elevation-4` on hover), `flat` (zero-shadow Cobalt), `tonal` (`--vtf-primary-soft` + `--vtf-primary-ink`), `outlined`, `text`, `secondary` (Blueprint Teal), and `danger` — across `xs | sm | md | lg` sizes with `loading` (`<VuetifySpinner>`), `disabled`, and `.vtf-focus`.
- **`VuetifyCard`**: Supports explicit `elevation={0 | 1 | 2 | 4 | 8}` prop mapping directly to `--vtf-elevation-*` shadow tokens (plus crisp border when `elevation={0}`).
- **`VuetifyChip`**: Filterable and tonal pill chips across `primary`, `secondary`, `info`, `success`, `warning`, `danger`, and `neutral` tones.
- **`VuetifySnackbar`**: Signature inverted high-contrast notification bar (`--vtf-snackbar-bg` / `--vtf-snackbar-ink` / `--vtf-snackbar-action`) with `.vtf-snackbar-in` entrance, optional Undo callback button, and dismiss button.
- **`VuetifyInput`**, **`VuetifySwitch`**, **`VuetifyTabs`**, **`VuetifyAlert`**, **`VuetifySkeleton`**, and **`VuetifySpinner`**: Accessible form and feedback primitives with `aria-invalid`, `role="alert"`, `.vtf-input-error`, and `.vtf-skeleton`.

### Interactive Variant & State Matrix

| Component                         | Default State                                                            | Hover State                                                              | Active / Focus-Visible                                       | Disabled / Loading / Error                                                    |
| :-------------------------------- | :----------------------------------------------------------------------- | :----------------------------------------------------------------------- | :----------------------------------------------------------- | :---------------------------------------------------------------------------- |
| **`VuetifyButton` (`elevated`)**  | `--vtf-primary` fill, `--vtf-ink-on-primary`, `--vtf-elevation-2`, `4px` | Shifts to `--vtf-primary-hover` + lifts to `--vtf-elevation-4` (`140ms`) | `--vtf-primary-active` + `--vtf-shadow-focus`                | `disabled`: `opacity-50`, `cursor-not-allowed`; `loading`: `<VuetifySpinner>` |
| **`VuetifyButton` (`tonal`)**     | `--vtf-primary-soft` fill, `--vtf-primary-ink` (`>= 6.19:1`), borderless | Deepens slightly with `--vtf-primary-border` edge                        | `.vtf-focus` Cobalt ring                                     | Low-emphasis actions inside cards and toolbars                                |
| **`VuetifyButton` (`secondary`)** | `--vtf-secondary` Teal fill, `--vtf-ink-on-secondary` (`>= 5.32:1`)      | Shifts to `--vtf-secondary-hover` (`>= 7.38:1`) + `--vtf-elevation-2`    | `.vtf-focus` Cobalt ring                                     | Secondary clone, sync, and Snackbar demo triggers                             |
| **`VuetifyButton` (`outlined`)**  | `--vtf-bg-card`, `1px` `--vtf-border-strong`, `--vtf-ink`                | Washes softly into `--vtf-bg-hover` (`>= 10.88:1`)                       | `.vtf-focus` ring                                            | View toggle, rail toggle, pagination buttons                                  |
| **`VuetifyCard`**                 | `--vtf-bg-card`, `8px` radius, explicit `--vtf-elevation-1..8`           | Elevated cards remain crisp; zero neon border glow                       | Focused child inputs display `--vtf-shadow-focus`            | `elevation={0}` renders flat `1px` `--vtf-border` sheet                       |
| **`VuetifySnackbar`**             | Inverted `--vtf-snackbar-bg`, `--vtf-snackbar-ink`, `--vtf-elevation-8`  | Action button (`--vtf-snackbar-action`) highlights cleanly               | `.vtf-snackbar-in` (`200ms`) entrance; Undo/Close accessible | `role="status"` live announcement                                             |
| **`VuetifyInput`**                | `--vtf-bg-card`, `1px` `--vtf-input`, `4px` radius                       | Border tightens to `--vtf-border-strong`                                 | `--vtf-ring` + `--vtf-shadow-focus`                          | `.vtf-input-error` (`--vtf-danger` + `--vtf-shadow-danger`) + `role="alert"`  |

### Motion Choreography

| Token / Keyframe                         | Timing & Curve                                                 | Role                                                                       |
| :--------------------------------------- | :------------------------------------------------------------- | :------------------------------------------------------------------------- |
| `--vtf-dur-fast` + `.vtf-ctrl`           | `140ms` `--vtf-ease-standard` (`cubic-bezier(0.4, 0, 0.2, 1)`) | Elevation shadow lift on buttons, hover washes, and input focus rings      |
| `--vtf-dur-drawer` + `.vtf-ctrl`         | `180ms` `--vtf-ease-standard`                                  | Smooth NavigationDrawer expansion/collapse between `216px` and `60px` rail |
| `--vtf-dur-snackbar` + `vtf-snackbar-in` | `200ms` `--vtf-ease-standard`                                  | Clean `10px` upward reveal for inverted bottom Snackbar toasts             |
| `vtf-spin` / `vtf-shimmer`               | `650ms` linear / `1400ms` ease-in-out                          | Async button loading spinner and DataIterator skeleton cards               |

All transitions and keyframe animations collapse cleanly to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every rendered foreground/background pair across Light (`:root`) and Dark (`.dark`)—including Blueprint Cobalt primary rest/hover/active states, Teal secondary buttons, inverted Snackbar bars, muted table headers over hovered surfaces, and all semantic status banners—has been mathematically audited against WCAG 2.1 AA (`>= 4.5:1` normal text, minimum system ratio **`5.32:1`**):

- **Blueprint Cobalt Primary Verification**:
  - **Light Mode**: `--vtf-ink-on-primary` (`#FFFFFF`) on `--vtf-primary` (`#1867C0`) = **`5.61:1` (AA+)**; on `--vtf-primary-hover` (`#1355A1`) = **`7.39:1` (AAA)**; on `--vtf-primary-active` (`#0F4482`) = **`9.68:1` (AAA)**. Tonal chip `--vtf-primary-ink` (`#1459A8`) on `--vtf-primary-soft` (`#EAF3FC`) = **`6.19:1`**, on `--vtf-bg-card` (`#FFFFFF`) = **`6.94:1`**.
  - **Dark Mode**: `--vtf-ink-on-primary` (`#071A2E`) on `--vtf-primary` (`#6EC1FF`) = **`8.97:1` (AAA)**; on `--vtf-primary-hover` (`#91D1FF`) = **`10.67:1` (AAA)**; on `--vtf-primary-active` (`#4DB0FA`) = **`7.45:1` (AAA)**. Tonal chip `--vtf-primary-ink` (`#8FD0FF`) on `--vtf-primary-soft` (`#112A45`) = **`8.77:1`**, on `--vtf-bg-card` (`#1E1E1E`) = **`10.03:1`**.
- **Blueprint Teal Secondary Verification**:
  - **Light Mode**: `#FFFFFF` on `#00796B` = **`5.32:1` (AA+)**, hover `#006156` = **`7.38:1` (AAA)**; soft chip `#00695C` on `#E6F5F3` = **`5.90:1`**.
  - **Dark Mode**: `#06211E` on `#4DB6AC` = **`6.91:1` (AA+)**, hover `#75CBC3` = **`8.91:1` (AAA)**; soft chip `#75CBC3` on `#0F2E2B` = **`7.67:1`**.
- **Inverted Snackbar Verification**:
  - **Light Mode**: `--vtf-snackbar-ink` (`#F5F7FA`) on `--vtf-snackbar-bg` (`#1E242E`) = **`14.53:1` (AAA)**; `--vtf-snackbar-action` (`#7CC8FF`) on `#1E242E` = **`8.58:1` (AAA)**.
  - **Dark Mode**: `--vtf-snackbar-ink` (`#141A24`) on `--vtf-snackbar-bg` (`#EDF2F7`) = **`15.50:1` (AAA)**; `--vtf-snackbar-action` (`#1355A1`) on `#EDF2F7` = **`6.56:1` (AA+)**.
- **Neutral Surface & Muted Ink Verification**:
  - **Light Mode**: `--vtf-ink` (`#141A24`) achieves **`17.46:1`** on `#FFFFFF` and **`16.27:1`** on `#F5F7FA`. `--vtf-ink-muted` (`#4B586B`) reaches **`7.22:1`** on `#FFFFFF`, **`6.73:1`** on `#F5F7FA`, **`6.18:1`** on `#E8EEF5`, and **`5.68:1`** on `#DCE5F0` hovered rows.
  - **Dark Mode**: `--vtf-ink` (`#F3F6FA`) achieves **`17.28:1`** on `#121212` and **`15.38:1`** on `#1E1E1E`. `--vtf-ink-muted` (`#9FB0C4`) reaches **`8.46:1`** on `#121212`, **`7.53:1`** on `#1E1E1E`, **`6.32:1`** on `#282C34`, and **`5.33:1`** on `#323842` hovered rows.
- **Semantic Status Verification**:
  - **Info**: `6.37:1` (L) / `9.23:1` (D); **Success**: `6.40:1` (L) / `9.31:1` (D); **Warning**: `7.15:1` (L) / `10.59:1` (D); **Danger Solid**: `#FFFFFF` on `#C62828` (`5.62:1` L) / `#B71C1C` (`6.57:1` D) / hover `#CC2828` (`5.38:1` D); **Danger Soft**: `5.85:1` (L) / `7.25:1` (D).
- **Polarity Separation Verification**: Crisp Light app canvas (`#F5F7FA`, relative luminance `0.928`) vs canonical Dark ground (`#121212`, relative luminance `0.006`) achieves a `0.922` luminance span.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** render white text (`#FFFFFF`) onto Dark-mode luminous Blueprint Cobalt (`#6EC1FF`, `2.02:1` FAIL) or Dark Teal (`#4DB6AC`, `2.46:1` FAIL) — always bind button text strictly to `--vtf-ink-on-primary` (`#071A2E` D / `#FFFFFF` L) and `--vtf-ink-on-secondary` (`#06211E` D / `#FFFFFF` L).
2. **NEVER** collapse `vuetify-studio` into pastel lavender `material-3` surfaces (`#FEF7FF` / `#EADDFF`) or 28px organic flower shapes — preserve Vuetify's crisp architectural `#F5F7FA`/`#FFFFFF` + `#121212`/`#1E1E1E` neutrality, `4px`–`8px` corners, and explicit multi-level elevation shadows.
3. **NEVER** dim text inside Snackbars, NavigationDrawer routes, or DataIterator captions with `opacity-80` / `opacity-75` utilities — rely exclusively on the audited full-opacity ink tokens (`--vtf-ink`, `--vtf-ink-secondary`, `--vtf-ink-muted`, `--vtf-snackbar-ink`).
4. **NEVER** render a DataIterator Table view or API props reference without an `overflow-x-auto` wrapper and `min-w-0` parent flex/grid guards; wide framework matrices must stay completely safe on `390px` viewports.
5. **NEVER** omit `.vtf-tabular` on DataIterator counters, pagination totals, or elevation numbers.
6. **NEVER** embed official Vuetify or Vue trademarks/logos — keep all demonstrations cleanly inside the fictional **VeloDeck Studio (velodeck.example)** workspace using `<VeloDeckMark>`.
7. **NEVER** omit `@media (prefers-reduced-motion: reduce)` handling on `.vtf-ctrl`, `.vtf-snackbar-in`, `.vtf-spinner`, and `.vtf-skeleton`.
