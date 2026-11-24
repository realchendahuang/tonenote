# DESIGN.md — Storybook UI Component Workshop System (Clean-Room Specification)

> Unofficial clean-room open-source design study grounded in **Storybook (`github.com/storybookjs/storybook` & `storybook.js.org`, MIT)** and the `@storybook/theming` Manager UI architecture. Captures the energetic precision of the world's most widely adopted isolated UI component workshop: vibrant **Coral-Pink** (`#C41455` Light AA / `#FF6B9E` Dark) paired with **Secondary Cyan-Blue** (`#026AA7` Light AA / `#4DC4FF` Dark), cool blue-gray explorer chrome (`#F6F9FC` Light ↔ `#1B1C1D` Dark) framing an isolated component preview stage (`#FFFFFF` Light ↔ `#161718` Dark), and the signature **3-Pane Component Explorer + Canvas Toolbar + Bottom Controls / Actions / A11y Addon Inspector** ergonomics. All scenes illustrate the fictional clean-room component workshop **StoryBench (组件故事台)** with zero Storybook trademarks.

---

## 1. Philosophy & Visual Thesis: The Isolated Component Workshop

Building UI components directly inside a full-stack application mixes business state, routing, API latency, and edge-case visual states into an unrepeatable tangle. **Storybook** pioneered a distinct category of developer interface to solve this: the **isolated component workshop**. Rather than behaving like a generic dashboard or a passive documentation website, the workshop UI acts like an optical bench and instrument panel framing a single living component under test:

1. **Dual-Accent Workshop Chromatic Grammar (Coral-Pink + Cyan-Blue)**:
   - Most monochrome developer tools communicate solely through gray values, which makes multi-pane inspection harder when developers jump rapidly between component hierarchy, canvas overlays, and live event streams.
   - Storybook's iconic palette pairs warm, energetic **Coral-Pink** with cool, analytical **Cyan-Blue** — assigning each hue a non-overlapping semantic job:
     - **Coral-Pink (`--sbk-primary`)** anchors brand identity, primary publishing/deployment CTAs, and workshop badges. Critically, raw decorative coral (`#FF4785`) fails WCAG 2.1 AA with white text (`3.26:1`). Therefore this specification calibrates Light primary to **`#C41455`** (`5.87:1` w/ `#FFFFFF`) and Dark primary to **`#FF6B9E`** paired with deep berry-ink **`#16060D`** (`7.36:1`) — preserving Storybook's unmistakable energetic coral spirit while guaranteeing rock-solid legibility across both polarities.
     - **Secondary Cyan-Blue (`--sbk-secondary` / `--sbk-cyan-ink`)** drives active state and inspection focus: the selected Story bookmark in the sidebar explorer, active Canvas toolbar overlays (Grid, Outline, Viewport), active bottom Addon tab underlines, and keyboard focus halos (`--sbk-border-focus`). Calibrated to **`#026AA7`** (`5.80:1` w/ `#FFFFFF`) in Light mode and **`#4DC4FF`** (`8.99:1` w/ `#071A26`, `8.66:1` on `#1B1C1D`) in Dark mode.
     - **Component Purple (`--sbk-comp-ink`)** marks Component parent folders in the Explorer tree (`#6D28D9` Light / `#C4B5FD` Dark), giving engineers instant three-way visual parsing between Components (purple), Stories (cyan), and Autodocs pages (neutral slate).
2. **Cool Manager Chrome Framing a Neutral Stage**:
   - The surrounding 3-pane workshop shell sits on cool blue-tinted Light chrome (`--sbk-bg` `#F6F9FC`, subtle `#EDF3F8`) or matte charcoal Dark chrome (`--sbk-bg` `#1B1C1D`, surface `#222425`), clearly distinguished by `1px` `--sbk-border` hairlines from the pure **Isolated Canvas Stage** (`--sbk-bg-canvas` `#FFFFFF` Light / `#161718` Dark).
   - Because the stage itself stays achromatic (with optional `.sbk-canvas-grid` dot rulers and `.sbk-outline-debug` layout boxes), any component tested inside the canvas renders with true color fidelity.
3. **Closed-Loop Real-Time Addon Inspection (`Controls`, `Actions`, `A11y`)**:
   - Storybook's most enduring UX breakthrough is the bottom **Addon Inspector** docked right underneath the live preview canvas:
     - **Controls**: Auto-generated interactive prop controls (booleans, strings, select pills, numbers) that mutate the staged component synchronously with zero page reload.
     - **Actions**: Timestamped event logger capturing `onClick`, `onChange`, and custom events directly from the isolated component.
     - **A11y**: Live WCAG 2.1 AA audit breakdown categorized into **Passes** (`--sbk-success-ink`), **Incomplete** (`--sbk-warning-ink`), and **Violations** (`--sbk-danger-ink`), turning accessibility verification into an always-on engineering loop.

---

## 2. Color & Surface Hierarchy (`tokens.css` Canonical Map)

Every surface plane, Coral-Pink primary stop, Cyan-Blue interactive stop, text ink tier, A11y status token, and workbench shadow in `tokens.css` is paired across Light (`:root`) and Dark (`.dark`) with mathematically verified WCAG 2.1 AA+ contrast ratios.

| Semantic Role                   | Token (`tokens.css`)                                                                  | Light (`:root`)                               | Dark (`.dark`)                                | 3-Pane Workshop & Addon Usage                                                             |
| :------------------------------ | :------------------------------------------------------------------------------------ | :-------------------------------------------- | :-------------------------------------------- | :---------------------------------------------------------------------------------------- |
| **Explorer & Manager Shell**    | `--sbk-bg`                                                                            | `#f6f9fc`                                     | `#1b1c1d`                                     | Outer 3-pane workshop backdrop and Component Explorer sidebar background                  |
| **Isolated Preview Canvas**     | `--sbk-bg-canvas`                                                                     | `#ffffff`                                     | `#161718`                                     | Neutral component preview stage and Autodocs canvas surface                               |
| **Addon & Card Surface**        | `--sbk-bg-surface`                                                                    | `#ffffff`                                     | `#222425`                                     | Bottom Controls/Actions/A11y addon panes, docs cards, and modal panels                    |
| **Canvas Toolbar Bar**          | `--sbk-bg-toolbar`                                                                    | `#ffffff`                                     | `#222425`                                     | Sticky top bar carrying Canvas/Docs mode, zoom, viewport, grid & outline tools            |
| **Subtle Track & Table Head**   | `--sbk-bg-subtle`                                                                     | `#edf3f8`                                     | `#292c2e`                                     | Segmented switch wells, ArgTypes table headers, code preview troughs, skeletons           |
| **Interactive Hover Surface**   | `--sbk-bg-hover`                                                                      | `#e3ecf4`                                     | `#323639`                                     | Hovered sidebar explorer nodes, ghost toolbar buttons, and hovered Controls rows          |
| **Canvas Blueprint Dot**        | `--sbk-canvas-dot`                                                                    | `rgba(30, 36, 43, 0.14)`                      | `rgba(243, 245, 247, 0.14)`                   | Subtle `16px` grid dots rendered when `.sbk-canvas-grid` overlay is active                |
| **Coral-Pink Primary CTA**      | `--sbk-primary`                                                                       | `#c41455`                                     | `#ff6b9e`                                     | Signature brand mark fill, primary workshop CTA (`5.87:1` L / `7.36:1` D)                 |
| **Brand Decorative Accents**    | `--sbk-brand-pink` / `--sbk-brand-blue`                                               | `#ff4785` / `#1ea7fd`                         | `#ff4785` / `#1ea7fd`                         | Iconic Storybook hot-pink & dodger-blue brand hairlines, dots, and ornamental accents     |
| **Coral Hover & Active**        | `--sbk-primary-hover` / `--sbk-primary-active`                                        | `#a80f47` / `#8c0b3a`                         | `#ff85af` / `#f5558c`                         | Interactive primary button states preserving `>= 6.15:1` contrast across modes            |
| **Ink on Coral Primary**        | `--sbk-ink-on-primary`                                                                | `#ffffff`                                     | `#16060d`                                     | Pure white on Light `#C41455` flipping to deep berry-ink on Dark `#FF6B9E`                |
| **Coral Inline & Soft Ink**     | `--sbk-primary-ink` / `--sbk-primary-ink-soft`                                        | `#b8124e` / `#b0104a`                         | `#ff6b9e` / `#ff99bc`                         | Brand accent links, coral badges, and soft-coral button labels (`>= 5.60:1`)              |
| **Coral Soft Wash & Border**    | `--sbk-primary-soft` / `--sbk-primary-soft-hover` / `--sbk-primary-border`            | `#fdf0f5` / `#fae0ea` / `#f3b5cc`             | `#361625` / `#451b2f` / `#782748`             | Tinted coral highlight pills, featured workshop notices, and soft triggers                |
| **Secondary Cyan-Blue CTA**     | `--sbk-secondary` / `--sbk-secondary-hover`                                           | `#026aa7` / `#025688`                         | `#4dc4ff` / `#70d0ff`                         | Active sidebar Story pill, secondary solid controls (`5.80:1` L / `8.99:1` D)             |
| **Ink on Cyan Secondary**       | `--sbk-ink-on-secondary`                                                              | `#ffffff`                                     | `#071a26`                                     | Polarity-aware foreground over `--sbk-secondary` (`#FFF` L ↔ `#071A26` D)                 |
| **Cyan Inline & Soft Ink**      | `--sbk-cyan-ink` / `--sbk-cyan-ink-soft`                                              | `#026aa7` / `#025b91`                         | `#4dc4ff` / `#7cd4ff`                         | Active Addon tab label & underline, active toolbar toggles, `.sbk-outline-debug`          |
| **Cyan Soft Wash & Border**     | `--sbk-cyan-soft` / `--sbk-cyan-soft-hover` / `--sbk-cyan-border`                     | `#e8f6fe` / `#d4eefc` / `#9bd6f8`             | `#102838` / `#16354a` / `#1d577a`             | Active toolbar button pills, Story bookmark badges, and hovered soft-cyan buttons         |
| **Primary Content Ink**         | `--sbk-ink`                                                                           | `#1e242b`                                     | `#f3f5f7`                                     | Component titles, Controls values, Autodocs headings (`14.80:1` L / `15.62:1` D)          |
| **Secondary Content Ink**       | `--sbk-ink-secondary`                                                                 | `#3b4652`                                     | `#cfd6de`                                     | Body specifications, Action payloads, ArgTypes descriptions (`>= 8.60:1`)                 |
| **Muted & Disabled Ink**        | `--sbk-ink-muted` / `--sbk-ink-disabled`                                              | `#52606d` / `#798796`                         | `#a6b0bb` / `#6c7680`                         | Explorer group headings, timestamps, captions (`>= 5.40:1`); disabled chrome              |
| **Workbench Hairline Borders**  | `--sbk-border` / `--sbk-border-strong`                                                | `#d8e2ec` / `#bccad8`                         | `#33373b` / `#464c52`                         | Crisp `1px` 3-pane dividers, toolbar seams, input outlines, and table rules               |
| **Keyboard Focus Border**       | `--sbk-border-focus`                                                                  | `#026aa7`                                     | `#4dc4ff`                                     | Analytical cyan focus border paired with `--sbk-shadow-focus`                             |
| **A11y Pass Green Scale**       | `--sbk-success` / `--sbk-success-ink` / `--sbk-success-soft` / `--sbk-success-border` | `#146c43` / `#146c43` / `#e7f7ef` / `#9adab8` | `#5be598` / `#5be598` / `#122b1e` / `#235c3d` | A11y Passes badge count, test-runner passing dots, valid token alerts (`>= 5.82:1`)       |
| **A11y Incomplete Amber Scale** | `--sbk-warning` / `--sbk-warning-ink` / `--sbk-warning-soft` / `--sbk-warning-border` | `#d97706` / `#9a5200` / `#fff6e0` / `#f5cc7a` | `#fbbf24` / `#fbbf24` / `#2f230b` / `#694c14` | A11y Incomplete advisories, manual review warnings (`>= 5.45:1`)                          |
| **A11y Violation Red Scale**    | `--sbk-danger` / `--sbk-danger-hover` / `--sbk-ink-on-danger`                         | `#c62828` / `#a61e1e` / `#ffffff`             | `#c62828` / `#dc2626` / `#ffffff`             | Destructive clear/reset CTAs and severe error buttons (`>= 4.83:1`)                       |
| **A11y Violation Soft Status**  | `--sbk-danger-ink` / `--sbk-danger-soft` / `--sbk-danger-border`                      | `#b71c1c` / `#fdecec` / `#f3b4b4`             | `#fca5a5` / `#361618` / `#7a292e`             | A11y Violations counter pills and inline validation alerts (`>= 5.75:1`)                  |
| **Component Node Purple**       | `--sbk-comp-ink` / `--sbk-comp-soft` / `--sbk-comp-border`                            | `#6d28d9` / `#f3effe` / `#d0bbfc`             | `#c4b5fd` / `#251c3b` / `#4c3582`             | Component folder icons & badges distinguishing Components from cyan Stories (`>= 6.29:1`) |
| **Workbench Elevation & Radii** | `--sbk-shadow-pane` / `--sbk-shadow-stage` / `--sbk-radius-md` / `--sbk-radius-lg`    | Crisp `6px`/`8px` framing                     | Dark stage contrast ring                      | Separates floating preview stages and Autodocs canvases from `--sbk-bg` chrome            |

### Surface Separation Contract

1. **Shell vs. Stage Contrast**: Always place the isolated component preview inside `--sbk-bg-canvas` (`#FFFFFF` Light / `#161718` Dark), surrounded by `--sbk-bg` (`#F6F9FC` Light / `#1B1C1D` Dark) shell chrome and framed with `1px solid var(--sbk-border)` plus `--sbk-shadow-stage`.
2. **Never Blend Coral and Cyan on the Same Control**: A single button or tab belongs either to the **Coral-Pink** brand action tier (`--sbk-primary`) or the **Cyan-Blue** active inspection tier (`--sbk-secondary` / `--sbk-cyan-soft`). Combining both hues inside a single gradient breaks workshop clarity.

---

## 3. Typography & CJK Discipline

Storybook's Manager UI pairs warm, approachable **Nunito Sans** with crisp engineering monospace so sidebar component trees, Autodocs guides, and dense ArgTypes tables remain welcoming yet exact:

- **Manager Humanist Sans (`--sbk-font-sans`)**: `"Nunito Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Open apertures and bold `700`/`800` weights give Story headings and Explorer folders unmistakable presence, while PingFang SC and Noto Sans SC ensure balanced Simplified Chinese rendering with zero Songti serif fallback.
- **CSF, ArgTypes & Action Monospace (`--sbk-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Used for prop types (`"primary" | "secondary"`), default values, Action event timestamps (`14:22:08.140`), viewport pixel readouts (`390 × 640`), and `.storybench/manager.ts` code snippets. Always pair with `.sbk-tabular` on badge counts and timestamps.

| Typographic Role              | Font Stack        | Size / Weight           | Line Height | Tracking   | Storybook Workshop Interface Usage                                 |
| :---------------------------- | :---------------- | :---------------------- | :---------- | :--------- | :----------------------------------------------------------------- |
| **Autodocs / Portal Title**   | `--sbk-font-sans` | `22px–30px` / `800`     | `1.18`      | `-0.025em` | Workshop portal headline, Autodocs component title                 |
| **Pane & Section Heading**    | `--sbk-font-sans` | `14px–16px` / `700`     | `1.34`      | `-0.015em` | Autodocs subsections, QA thread headers, auth card titles          |
| **Explorer Tree & Tab Label** | `--sbk-font-sans` | `12.5px–13.5px` / `600` | `1.4`       | `0`        | Component/Story tree rows, bottom Controls/Actions/A11y tabs       |
| **Body & QA Review Copy**     | `--sbk-font-sans` | `13px–14px` / `400`     | `1.58–1.66` | `0`        | Autodocs narrative prose, ArgTypes descriptions, QA comments       |
| **Toolbar & Control Label**   | `--sbk-font-sans` | `11.5px–12.5px` / `600` | `1.35`      | `0`        | Zoom selector, viewport pills, grid/outline buttons, status badges |
| **Explorer Group Caption**    | `--sbk-font-sans` | `10.5px–11px` / `700`   | `1.35`      | `0.06em`   | Uppercase sidebar root categories (`FOUNDATIONS`, `COMPONENTS`)    |
| **Args, CSF & Event Logs**    | `--sbk-font-mono` | `11px–12.5px` / `500`   | `1.48`      | `0`        | Prop types, Action JSON payloads, Show Code drawers, timestamps    |

### Bilingual CJK Typography Contract

1. **Readable Chinese Autodocs & QA Notes**: Apply `1.6`–`1.68` line-height to multi-line Simplified Chinese specifications and visual QA discussions so CJK glyphs breathe cleanly beside inline monospace prop names.
2. **Crisp CJK/Latin Spacing**: Insert spaces around Latin component names, addon identifiers, and numbers inside Chinese text (e.g., `底部 Controls 与 A11y 检查器`, `亮色珊瑚粉 5.87:1 AA 达标`), and never apply italic styles to Simplified Chinese.
3. **Compact Explorer & Toolbar Labels**: Keep sidebar Story names and toolbar pill labels concise (`2–5` Chinese characters or `1–2` English words) with `whitespace-nowrap` so the Canvas toolbar wraps gracefully on `390px` viewports.
4. **High-Contrast Tree Captions**: Render Explorer group labels and secondary metadata using `--sbk-ink-muted` (`#52606D` Light / `#A6B0BB` Dark) so even hovered rows (`--sbk-bg-hover`) stay cleanly above `5.40:1`.

---

## 4. Layout Rhythm, Geometry & 390px Safety

Storybook's spatial identity centers on **the 3-pane workshop frame** that scales gracefully from wide engineering monitors down to `390px` mobile screens:

1. **Workbench Radius Ladder**:
   - `--sbk-radius-xs` (`3px`): Inline prop type chips, tiny A11y status dots.
   - `--sbk-radius-sm` (`4px`): Explorer Story rows, compact toolbar icon buttons, `<kbd>` chips.
   - `--sbk-radius-md` (`6px`): Primary Coral and Cyan buttons, text inputs, segmented toggles.
   - `--sbk-radius-lg` (`8px`): Canvas stage frame, Autodocs `<Canvas>` blocks, addon cards, alert callouts.
   - `--sbk-radius-xl` (`12px`): Outer 3-pane workshop shell and featured portal showcase panels.
   - `--sbk-radius-pill` (`9999px`): Switch tracks, Addon tab count pills, and A11y result badges.
2. **3-Pane Architecture Geometry**:
   - **Left Pane — Component Explorer (`lg:col-span-3`)**: Sits on `--sbk-bg` with search filter input at top, followed by collapsible purple Component groups containing cyan Story bookmark rows and neutral Docs items. Clicking any Story updates the stage and active URL/breadcrumb indicator immediately.
   - **Top-Right Pane — Canvas Toolbar + Isolated Stage (`lg:col-span-9`)**: Top toolbar (`--sbk-bg-toolbar`, `1px` bottom `--sbk-border`) houses Canvas/Docs mode tabs, Zoom level (`75% / 100% / 125%`), Viewport frame preset (`Desktop / Tablet / Mobile`), Dot Grid (`.sbk-canvas-grid`), and Bounding Outline (`.sbk-outline-debug`). Beneath it sits the isolated preview stage centered cleanly with visual viewport feedback.
   - **Bottom-Right Pane — Addon Inspector**: Docked directly beneath the stage with cyan-underlined horizontal tabs (`Controls`, `Actions`, `A11y`) plus live `.sbk-tabular` counters.
3. **390px / 540px Responsive Safety Checklist**:
   - Every scene wrapper enforces `min-h-full w-full overflow-x-hidden`.
   - Below `1024px`, the 3-pane `lg:grid-cols-12` grid stacks cleanly in natural workflow order (Explorer → Canvas Toolbar + Stage → Bottom Addons) with `min-w-0` on every column so no child overflows horizontally.
   - Controls tables, ArgTypes specification tables, A11y audit tables, and CSF code blocks are always enclosed inside `overflow-x-auto` scroll containers.
   - Canvas toolbars and Addon tab bars use `flex-wrap` with comfortable gaps so mobile viewports at `390px` reach every toggle cleanly.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **`StoryBenchMark`**: Clean-room layered bookmark-stage geometric mark rendered using `--sbk-primary` and `--sbk-ink-on-primary` (zero Storybook trademarks).
- **`StoryButton`**: Seven calibrated workbench variants — `primary` (Coral-Pink), `secondary` (Cyan-Blue), `soft-coral`, `soft-cyan`, `outline`, `ghost`, and `danger` — across `xs | sm | md | lg` sizes with `loading` (`<StorySpinner>`), `disabled`, `.sbk-ctrl` transitions, and `.sbk-focus` cyan halos.
- **`StoryBadge`**: Semantic status pills across `coral`, `cyan`, `component` (purple), `neutral`, `success` (A11y Pass), `warning` (A11y Incomplete), and `danger` (A11y Violation).
- **`StoryPane`**, **`StoryInput`**, **`StorySwitch`**, **`StorySegmented`**, **`StoryAddonTab`**, **`StoryAlert`**, and **`StorySkeleton`**: Complete workshop primitives implementing `aria-selected`, `aria-invalid`, `role="alert"`, `.sbk-input-error`, and `.sbk-skeleton`.

### Interactive Variant & State Matrix

| Component                        | Default State                                                                         | Hover State                                                     | Active / Focus-Visible                                                   | Disabled / Loading / Error                                                                |
| :------------------------------- | :------------------------------------------------------------------------------------ | :-------------------------------------------------------------- | :----------------------------------------------------------------------- | :---------------------------------------------------------------------------------------- |
| **`StoryButton` (`primary`)**    | `--sbk-primary` coral fill (`#C41455` L / `#FF6B9E` D), `--sbk-ink-on-primary` ink    | Transitions to `--sbk-primary-hover` (`110ms`, `.sbk-ctrl`)     | `--sbk-primary-active` + cyan `--sbk-shadow-focus` halo                  | `disabled`: `opacity-50`, `cursor-not-allowed`; `loading`: `aria-busy` + `<StorySpinner>` |
| **`StoryButton` (`secondary`)**  | `--sbk-secondary` cyan fill (`#026AA7` L / `#4DC4FF` D), `--sbk-ink-on-secondary` ink | Shifts to `--sbk-secondary-hover` (`7.81:1` L / `10.26:1` D)    | `.sbk-focus` cyan ring                                                   | Secondary solid triggers & active Story pills                                             |
| **`StoryButton` (`soft-coral`)** | `--sbk-primary-soft` wash, `--sbk-primary-ink-soft` ink, `1px` `--sbk-primary-border` | Deepens to `--sbk-primary-soft-hover` (`5.60:1` L / `7.26:1` D) | `.sbk-focus` ring                                                        | Low-glare coral workshop triggers                                                         |
| **`StoryButton` (`soft-cyan`)**  | `--sbk-cyan-soft` wash, `--sbk-cyan-ink-soft` ink, `1px` `--sbk-cyan-border`          | Deepens to `--sbk-cyan-soft-hover` (`6.00:1` L / `8.27:1` D)    | `.sbk-focus` ring                                                        | Active toolbar grid/outline/viewport toggles                                              |
| **`StoryButton` (`outline`)**    | `--sbk-bg-surface`, `1px` `--sbk-border-strong`, `--sbk-ink`                          | Soft fill `--sbk-bg-hover`                                      | `.sbk-focus` ring                                                        | Neutral toolbar & Show Code triggers                                                      |
| **`StoryAddonTab`**              | Transparent bg, `--sbk-ink-muted` label, `.sbk-tabular` pill count                    | Label shifts to `--sbk-ink`, subtle `--sbk-bg-hover`            | Active: `--sbk-cyan-ink` label + `2px` bottom `--sbk-cyan-ink` indicator | Cleanly switches Controls / Actions / A11y views                                          |
| **`StoryInput`**                 | `--sbk-bg-surface`, `1px` `--sbk-border-strong`, `6px` radius                         | Border sharpens                                                 | `--sbk-border-focus` cyan + `--sbk-shadow-focus`                         | `.sbk-input-error` (`--sbk-danger`) + `role="alert"` message                              |

### Motion Choreography

| Token / Keyframe                     | Timing & Curve                                                   | Role                                                                  |
| :----------------------------------- | :--------------------------------------------------------------- | :-------------------------------------------------------------------- |
| `--sbk-dur-fast` + `.sbk-ctrl`       | `110ms` `--sbk-ease-standard` (`cubic-bezier(0.2, 0.8, 0.2, 1)`) | Sidebar tree hover, toolbar toggle highlight, Controls switch glide   |
| `--sbk-dur-addon` + `sbk-addon-in`   | `150ms` `--sbk-ease-standard`                                    | Bottom Controls / Actions / A11y addon panel crisp `5px` entrance     |
| `--sbk-dur-stage` + `sbk-canvas-pop` | `180ms` `--sbk-ease-standard`                                    | Isolated Canvas stage refresh when switching active Story or Viewport |
| `sbk-spin` / `sbk-shimmer`           | `650ms` linear / `1250ms` ease-in-out                            | Async snapshot sync spinner and Autodocs loading skeleton bars        |

All transitions and keyframe animations collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background combination across Light (`:root`) and Dark (`.dark`) — including Coral-Pink buttons, Cyan-Blue active tabs, Component purple badges, A11y status pills, and muted text over hovered rows — is mathematically verified `>= 4.5:1`:

- **Coral-Pink Dual-Polarity Calibration**:
  - **Light Mode**: `--sbk-ink-on-primary` (`#FFFFFF`) on `--sbk-primary` (`#C41455`) = **`5.87:1` (AA+)**; hover (`#A80F47`) = **`7.44:1` (AAA)**; active (`#8C0B3A`) = **`9.44:1` (AAA)**. Inline `--sbk-primary-ink` (`#B8124E`) on `--sbk-bg` (`#F6F9FC`) = **`6.14:1`**. Soft coral `--sbk-primary-ink-soft` (`#B0104A`) on `--sbk-primary-soft` (`#FDF0F5`) = **`6.28:1`** and on hover (`#FAE0EA`) = **`5.60:1`**.
  - **Dark Mode**: `--sbk-ink-on-primary` (`#16060D`) on `--sbk-primary` (`#FF6B9E`) = **`7.36:1` (AAA)**; hover (`#FF85AF`) = **`8.66:1` (AAA)**; active (`#F5558C`) = **`6.15:1` (AA+)**. Inline `--sbk-primary-ink` (`#FF6B9E`) on `--sbk-bg` (`#1B1C1D`) = **`6.38:1`** and on `--sbk-bg-surface` (`#222425`) = **`5.83:1`**. Soft coral `--sbk-primary-ink-soft` (`#FF99BC`) on `--sbk-primary-soft` (`#361625`) = **`8.36:1`** and on hover (`#451B2F`) = **`7.26:1`**.
- **Secondary Cyan-Blue Calibration**:
  - **Light Mode**: `#FFFFFF` on `--sbk-secondary` (`#026AA7`) = **`5.80:1`**; hover (`#025688`) = **`7.81:1`**. Inline `--sbk-cyan-ink` (`#026AA7`) on `#F6F9FC` = **`5.49:1`**. Soft cyan `--sbk-cyan-ink-soft` (`#025B91`) on `#E8F6FE` = **`6.55:1`** and on `#D4EEFC` = **`6.00:1`**.
  - **Dark Mode**: `#071A26` on `--sbk-secondary` (`#4DC4FF`) = **`8.99:1`**; hover (`#70D0FF`) = **`10.26:1`**. Inline `--sbk-cyan-ink` (`#4DC4FF`) on `#1B1C1D` = **`8.66:1`** and on `#222425` = **`7.91:1`**. Soft cyan `--sbk-cyan-ink-soft` (`#7CD4FF`) on `#102838` = **`9.20:1`** and on `#16354A` = **`8.27:1`**.
- **Workbench Neutral Text Ladder**:
  - **Light Mode**: `--sbk-ink` (`#1E242B`) = **`15.64:1`** on `#FFFFFF`, **`14.80:1`** on `#F6F9FC`, **`13.09:1`** on `#E3ECF4` hover. `--sbk-ink-secondary` (`#3B4652`) = **`8.60:1`** on `#EDF3F8`. `--sbk-ink-muted` (`#52606D`) = **`6.11:1`** on `#F6F9FC`, **`5.77:1`** on `#EDF3F8`, **`5.40:1`** on `#E3ECF4` hover.
  - **Dark Mode**: `--sbk-ink` (`#F3F5F7`) = **`16.42:1`** on `#161718`, **`15.62:1`** on `#1B1C1D`, **`11.16:1`** on `#323639` hover. `--sbk-ink-secondary` (`#CFD6DE`) = **`9.59:1`** on `#292C2E`. `--sbk-ink-muted` (`#A6B0BB`) = **`7.82:1`** on `#1B1C1D`, **`6.45:1`** on `#292C2E`, **`5.54:1`** on `#323639` hover.
- **A11y & Component Kind Semantic Badges**:
  - Pass Green (`5.82:1` L / `9.43:1` D), Incomplete Amber (`5.45:1` L / `9.21:1` D), Violation Red soft (`5.75:1` L / `8.61:1` D), Solid Danger CTA (`5.62:1` rest / `7.43:1` L hover / `4.83:1` D hover), and Component Purple (`6.29:1` L / `8.70:1` D).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** render white text on raw Storybook pink (`#FF4785` = `3.26:1`) or Dark coral (`#FF6B9E` = `2.68:1`) — always pair Light `--sbk-primary` (`#C41455`) with `#FFFFFF` (`5.87:1`) and Dark `--sbk-primary` (`#FF6B9E`) with `--sbk-ink-on-primary` (`#16060D`, `7.36:1`).
2. **NEVER** render white text on bright Dark cyan (`#4DC4FF`) — always pair Dark `--sbk-secondary` with `--sbk-ink-on-secondary` (`#071A26`, `8.99:1`).
3. **NEVER** collapse Storybook's unmistakable 3-pane workshop identity (Component Explorer + Canvas Toolbar & Isolated Stage + bottom Controls/Actions/A11y Addons) into a generic marketing SaaS landing page or undifferentiated flat dashboard.
4. **NEVER** paint the isolated preview stage (`--sbk-bg-canvas`) with heavy brand gradients that corrupt component color testing — keep the stage achromatic with optional `.sbk-canvas-grid` dot rulers and `.sbk-outline-debug` layout guides.
5. **NEVER** leave Controls, ArgTypes, or A11y tables outside `overflow-x-auto` wrappers or omit `min-w-0` on 3-pane columns, which causes horizontal scroll overflow at `390px` mobile widths.
6. **NEVER** drop `.sbk-tabular` on Addon tab badges (`Controls`, `Actions`, `A11y`) or event timestamps, which causes distracting jitter while logging live component actions.
7. **NEVER** ship official Storybook "S" logos or wordmark trademarks, and never let Simplified Chinese Autodocs prose fall back to serif Songti fonts.
