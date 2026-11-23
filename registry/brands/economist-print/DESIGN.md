# DESIGN.md — Economist Print & Data Design System (The Weekly Ledger Editorial Spec)

> Unofficial clean-room design system study inspired by iconic analytical weekly newsmagazine architecture and data-journalism grammar (`economist.com`, `design-system.economist.com`, `economist.com/graphic-detail`). Engineered for weekly cover briefings, multi-desk editorial edition planners, Graphic Detail statistical essays, and subscriber digest portals: signature Economist Red masthead flag (`#c81010` Light AA / `#ff5c5c` Dark CTA), `2px` red top-rule section markers with short bookmark tabs, analytical steel-teal (`#0d6e78` / `#4cc3cf`) & policy cobalt (`#1a568c` / `#70b5f9`) data-chart palettes, bright crisp archival newsprint (`#ffffff` / `#f4f3ee`) symmetrically inverted to deep ink-slate Dark Mode (`#121417` / `#191c21`), and mathematically verified WCAG 2.1 AA (`>= 4.5:1`) contrast across every surface, hover state, button, pill, and chart annotation. All publication copy (**The Weekly Ledger** / 每周评论周刊) and statistical datasets are clean-room fictional artifacts containing zero Economist Group trademarks or proprietary fonts.

---

## 1. Philosophy & Visual Thesis: Analytical Authority Through Print Discipline and Honest Charts

An authoritative analytical weekly does not shout like a breaking-news wire, nor does it lounge like a lifestyle blog. Its readers pay for synthesis, macroeconomic perspective, and visual arguments backed by clean statistical evidence. Where daily broadsheets compete through multi-pillar color bands or salmon-tinted financial newsprint, **Economist Print & Data** derives its unmistakable visual power from radical restraint: pure bright paper, pitch-sharp charcoal serif prose, one surgical red flag that stamps every section and chart, and a cool steel-teal-and-cobalt statistical palette engineered so readers grasp a ten-year economic trend in three seconds flat.

Four architectural laws govern every pixel of this system:

1. **The Red Masthead Flag & `2px` Top-Rule Cadence**: Red is never decorative wallpaper. It appears in exactly three disciplined roles: (a) the solid rectangular masthead nameplate (`--ecn-flag-bg`: `#c81010` with `#ffffff` serif lettering), (b) the crisp `2px` horizontal top-rule (`--ecn-rule-accent`) and short `24px × 6px` top-left bookmark rectangle (`--ecn-tab-mark-w` × `--ecn-tab-mark-h`) crowning every major section header and Graphic Detail chart plate, and (c) high-priority primary editorial actions (`--ecn-primary`) and highlight data series. Because red is hoarded so carefully, a single `2px` stroke immediately organizes an entire multi-column page without heavy boxed card borders.
2. **Bright Newsprint & Warm Archival Chart Paper (`#ffffff` / `#f4f3ee`)**: Unlike salmon-pink financial broadsheets or dark broadcast studios, the reading plane stays clean pure white (`--ecn-bg`: `#ffffff`) to maximize long-form serif legibility and negative space. Only analytical callouts, Graphic Detail chart boxes, and The World in Brief sidebars step down onto warm archival paper (`--ecn-surface`: `#f4f3ee`), separating statistical exhibits from running prose with effortless quietness. In `.dark` Night Edition mode, this exact warmth-vs-neutrality contrast translates to deep ink-slate (`#121417`) paired with charcoal-slate chart plates (`#191c21`) and archival off-white ink (`#f2f1ec`).
3. **Graphic Detail Data-Journalism Grammar**: Every inline SVG statistical chart obeys strict print cartography rules pioneered by weekly analytical journalism:
   - Crown every chart plate with a `2px` `--ecn-rule-accent` rule and a solid `24px × 6px` red bookmark tab at the upper-left corner.
   - Pair a bold sans-serif chart headline (`--ecn-font-sans`, `700`) directly with a muted subtitle stating exact units (`% of GDP`, `Index, 2020 = 100`, `Annualised %`).
   - Draw **horizontal-only** hairline dotted gridlines (`--ecn-chart-grid`) anchored by a solid `1px` baseline (`--ecn-chart-axis`), **never** vertical gridlines or outer 4-sided plot boxes.
   - Align Y-axis numerical ticks cleanly along the **right edge** in tabular monospace (`--ecn-font-mono`, `.ecn-tabular`) so the reader's eye lands immediately on the latest data point on the right.
   - Use the restrained analytical series order: **Steel-Teal (`--ecn-teal`)**, **Policy Cobalt (`--ecn-cobalt`)**, **Highlight Red (`--ecn-primary`)**, **Slate-Blue (`--ecn-slate-series`)**, and **Warm Ochre (`--ecn-ochre`)**.
   - Anchor every plate with an explicit bottom `Source:` footnote in `--ecn-ink-muted`.
4. **Sharp `0px` Editorial Rules Over Consumer Pill Bloat**: Editorial columns, cover briefs, desk tables, and chart exhibits retain strict `0px` sharp corners (`--ecn-radius-none`), divided by `1px` `--ecn-rule-hairline` column and row rules. Only tactile interactive controls—buttons, segmented tabs, and inputs—adopt an ultra-subtle `2px` (`--ecn-radius-xs`) or `3px` (`--ecn-radius-sm`) bevel so interactive affordances remain clearly distinguishable from static print hairlines.

---

## 2. Color & Surface Hierarchy (`:root` Light Default + `.dark` Night Edition)

Every background plane, red masthead token, analytical chart series hue, semantic status pair, print ink level, hairline rule, and focus shadow is symmetrically calibrated across Light Mode (`:root`, official print default) and extrapolated Night Edition Dark Mode (`.dark`). All 28 semantic token rows below map 1:1 to `tokens.css`:

| CSS Token (`tokens.css`)                      | Light Mode (`:root`, Default)         | Dark Mode (`.dark`, Extrapolated)       | Analytical Weekly & Data-Journalism Semantic Role                                            |
| :-------------------------------------------- | :------------------------------------ | :-------------------------------------- | :------------------------------------------------------------------------------------------- |
| `--ecn-bg`                                    | `#ffffff`                             | `#121417`                               | Primary crisp newsprint reading plane beneath long-form essays and frontpage grids           |
| `--ecn-surface`                               | `#f4f3ee`                             | `#191c21`                               | Archival paper plate for Graphic Detail SVG charts, World in Brief rails, pull-quote boxes   |
| `--ecn-surface-elevated`                      | `#ebe9e1`                             | `#22272e`                               | Table column header strips, secondary button rest fills, audio scrubber tracks, skeletons    |
| `--ecn-surface-hover`                         | `#e2dfd5`                             | `#2a3038`                               | Interactive ledger row hover wash, secondary button hover state, desk filter hover           |
| `--ecn-surface-inset`                         | `#f9f8f5`                             | `#0e1013`                               | Recessed search wells, subscriber print-key input fields, chart interactive readout wells    |
| `--ecn-surface-card`                          | `#ffffff`                             | `#191c21`                               | Crisp print story modules and bordered desk inspection sheets                                |
| `--ecn-ink`                                   | `#121212`                             | `#f2f1ec`                               | Primary serif headlines, body prose, active chart titles, tabular numeric figures            |
| `--ecn-ink-secondary`                         | `#36383c`                             | `#cfd3d9`                               | Article standfirsts, deck summaries, chart subtitles, story budget notes                     |
| `--ecn-ink-muted`                             | `#52565c`                             | `#a5adb8`                               | Issue datelines, reading durations, `Source:` footnotes, table captions, helper hints        |
| `--ecn-flag-bg` / `--ecn-flag-ink`            | `#c81010` / `#ffffff`                 | `#c81010` / `#ffffff`                   | Iconic rectangular red masthead nameplate preserved at `5.94:1` AA across both polarities    |
| `--ecn-primary` / `--ecn-primary-hover`       | `#c81010` / `#a60c0c`                 | `#ff5c5c` / `#ff7878`                   | Primary editorial CTA fill, highlight SVG data line, and active focus accent                 |
| `--ecn-ink-on-primary`                        | `#ffffff`                             | `#121417`                               | Polarity-calibrated label ink guaranteed >= `5.94:1` on `--ecn-primary` and hover states     |
| `--ecn-primary-ink` / `--ecn-primary-soft`    | `#a80c0c` / `rgba(200, 16, 16, 0.1)`  | `#ff9494` / `rgba(255, 92, 92, 0.16)`   | Section kickers (`LEADERS`, `BRIEFING`), active tab text, soft red category chips            |
| `--ecn-teal` / `--ecn-teal-hover`             | `#0d6e78` / `#09555d`                 | `#4cc3cf` / `#6cd3de`                   | Primary Graphic Detail steel-teal chart series stroke/bar and analytical action fill         |
| `--ecn-ink-on-teal` / `--ecn-teal-ink`        | `#ffffff` / `#0a575f`                 | `#0b171a` / `#75dce6`                   | High-contrast ink on solid teal controls and inline steel-teal chart series labels           |
| `--ecn-teal-soft`                             | `rgba(13, 110, 120, 0.11)`            | `rgba(76, 195, 207, 0.15)`              | Soft analytical pill backdrop for Graphic Detail tags and verified-dataset indicators        |
| `--ecn-cobalt` / `--ecn-cobalt-hover`         | `#1a568c` / `#13426d`                 | `#70b5f9` / `#8ec6fc`                   | Secondary policy cobalt SVG chart series stroke/bar and macro-benchmark callouts             |
| `--ecn-ink-on-cobalt` / `--ecn-cobalt-ink`    | `#ffffff` / `#144570`                 | `#0b141f` / `#8fc8ff`                   | Label ink on solid cobalt tags and inline cobalt legend text (`--ecn-cobalt-soft` tint)      |
| `--ecn-slate-series`                          | `#4e6d84`                             | `#9db9cf`                               | Tertiary muted slate-blue chart series for OECD average or historical baseline curves        |
| `--ecn-ochre` / `--ecn-ochre-ink`             | `#8f5600` / `#6e4200`                 | `#f2bd63` / `#f5c573`                   | Fourth data series, editorial review-pending badges, and forecast bands (`--ecn-ochre-soft`) |
| `--ecn-success` / `--ecn-success-ink`         | `#156f3d` / `#11562f`                 | `#4ccc84` / `#7de8aa`                   | Print-locked edition confirmation, verified fact-check chips (`--ecn-success-soft` wash)     |
| `--ecn-danger` / `--ecn-danger-hover`         | `#b80e0e` / `#940a0a`                 | `#d92b2b` / `#b81f1f`                   | Destructive archive withdrawal CTA (`--ecn-ink-on-danger`: `#ffffff`, `--ecn-danger-ink`)    |
| `--ecn-ink-btn-bg` / `--ecn-ink-btn-hover`    | `#121212` / `#2b2d30`                 | `#f2f1ec` / `#dedcd4`                   | High-authority charcoal/ivory editorial subscribe & print-lock button (`--ecn-ink-btn-fg`)   |
| `--ecn-border` / `--ecn-border-strong`        | `#d7d5cc` / `#9c9a90`                 | `#2e343d` / `#515a68`                   | `1px` crisp newsprint box borders, input frames, table row dividers, segmented rails         |
| `--ecn-rule-hairline` / `--ecn-rule-accent`   | `#dfddd5` / `#c81010`                 | `#282d35` / `#ff5c5c`                   | Vertical column dividers and signature `2px` red top-rule crowning sections & chart plates   |
| `--ecn-chart-grid` / `--ecn-chart-axis`       | `rgba(18, 18, 18, 0.14)` / `#52565c`  | `rgba(242, 241, 236, 0.16)` / `#a5adb8` | Horizontal-only dotted SVG chart gridlines, zero baseline rule, and right-aligned Y ticks    |
| `--ecn-border-focus` / `--ecn-shadow-focus`   | `#121212` / `2px white + 4px #c81010` | `#ff7878` / `2px dark + 4px #ff7878`    | Unmistakable print-red keyboard focus ring that never displaces column or table alignment    |
| `--ecn-shadow-card` / `--ecn-shadow-elevated` | `0 1px 0` hairline / subtle drop      | `0 1px 0` deep / composed drop          | Quiet separation for inspection drawers without glossy SaaS shadow bloom                     |

---

## 3. Typography & CJK Discipline

An international analytical weekly must balance incisive British-journalism serif prose with razor-sharp statistical chart captions and clean bilingual Simplified Chinese typography on the same page.

- **Authoritative Editorial Serif (`--ecn-font-serif`)**: `"Source Serif 4", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", Georgia, serif`. Source Serif 4 captures crisp wedge-serif contrast and poised optical weight for weekly cover leaders, Briefing headlines, pull-quotes, and long-form analytical paragraphs. Placing `"PingFang SC"`, `"Noto Sans SC"`, and `"Hiragino Sans GB"` ahead of `Georgia` ensures Simplified Chinese headlines and essays render in crisp modern editorial sans-serif rather than thin, low-legibility legacy Songti bitmap fonts on macOS and Windows.
- **Data-Journalism & UI Sans (`--ecn-font-sans`)**: `"IBM Plex Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. IBM Plex Sans brings structured neo-grotesque discipline to red section kickers (`LEADERS`, `FINANCE & ECONOMICS`), Graphic Detail chart titles, axis legends, navigation strips, desk planner controls, and bilingual CJK metadata.
- **Statistical & Issue Index Mono (`--ecn-font-mono`)**: `"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`. Every chart Y-axis tick (`3.0%`), year label (`2020–2026`), GDP delta (`+1.8 pp`), story word-count budget (`1,450 words`), audio timestamp (`04:18 / 11:40`), and issue volume identifier (`VOL. 441 · NO. 9418`) uses `--ecn-font-mono` paired with `.ecn-tabular` (`font-variant-numeric: tabular-nums`) so numeric columns align down to the sub-pixel.
- **Bilingual Measure & Line-Height Discipline**: Keep long-form prose constrained to `60ch–68ch` (`max-w-prose`), set English uppercase kickers to `11px` bold (`tracking-[0.08em]`, `line-height: 1.2`), and give Simplified Chinese essay paragraphs generous `line-height: 1.72` with `letter-spacing: 0` so dense analytical hanzi paragraphs remain calm and fatigue-free across 2,000-character briefs.

| Type Role                           | Font Token         | Size / Line-Height   | Weight    | Editorial & Data-Journalism Application                                          |
| :---------------------------------- | :----------------- | :------------------- | :-------- | :------------------------------------------------------------------------------- |
| **Cover Leader / Essay Headline**   | `--ecn-font-serif` | `28px–38px` / `1.12` | `700`     | Weekly cover headline, Graphic Detail feature title (`.ecn-serif-heading`)       |
| **Section & Story Headline**        | `--ecn-font-serif` | `18px–22px` / `1.2`  | `700`     | Secondary column headlines, World in Brief lead title, pull-quote statements     |
| **Long-Form Analytical Prose**      | `--ecn-font-serif` | `15px–17px` / `1.7`  | `400`     | Essay paragraphs, cover leader narrative, editorial desk briefing copy           |
| **Chart Title & Section Kicker**    | `--ecn-font-sans`  | `11px–15px` / `1.3`  | `600–700` | Red uppercase desk kickers (`LEADERS`), Graphic Detail chart titles, UI buttons  |
| **Axis Ticks, Deltas & Issue Meta** | `--ecn-font-mono`  | `11px–12px` / `1.35` | `500–600` | Right-aligned SVG Y-axis ticks, GDP basis points, word budgets, `Source:` stamps |

---

## 4. Layout Rhythm, Density & 390px Safety

1. **Print Column Grid & Top-Rule Hierarchy**: Pages organize visually from top to bottom along a crisp editorial spine: (a) narrow masthead strip carrying `<WeeklyLedgerMark>` in solid `--ecn-flag-bg` on the left and weekly volume/date metadata on the right, (b) horizontal desk navigation rail separated by `1px` `--ecn-rule-hairline` borders, (c) asymmetric multi-column content grids (`lg:grid-cols-12` splitting 8 columns of lead essay or Graphic Detail exhibit against 4 columns of World in Brief or Story Inspector), and (d) explicit `2px` `--ecn-rule-accent` top-rules separating every thematic block.
2. **Compact Analytical Control Dimensions**: Utility controls maintain crisp print economy—`--ecn-control-h-sm` (`28px`) for chart metric toggles, year-range chips, and inline table actions; `--ecn-control-h` (`36px`) for desk search inputs, edition selectors, and primary actions; and `--ecn-control-h-lg` (`42px`) for subscriber authentication submits. Corners lock to `--ecn-radius-none` (`0px`) on all editorial cards, chart plates, and tables, and `--ecn-radius-xs` (`2px`) on tactile buttons and inputs.
3. **Bookmark-Tab Chart Plates**: Every `<EcnChartPlate>` sits inside `--ecn-surface` (`#f4f3ee` Light / `#191c21` Dark), topped by a continuous `2px` `--ecn-rule-accent` bar with the signature `24px × 6px` (`--ecn-tab-mark-w` × `--ecn-tab-mark-h`) solid red rectangle hanging cleanly from the upper-left corner—providing instant visual recognition of statistical journalism even inside compact mobile viewports.
4. **390px & 540px Narrow Viewport Safety**:
   - Every scene root enforces `overflow-x-hidden` while all CSS Grid tracks and flex items apply `min-w-0` so long headlines, bilingual section labels, and international correspondent datelines wrap cleanly with zero horizontal scrollbar spillover.
   - Multi-column editorial desk budgets, word-count tables, and reading-density matrices ALWAYS wrap inside `overflow-x-auto` containers with crisp `min-w-[600px]` or `min-w-[540px]` inner tables so tabular numeric alignment stays intact on 390px phones.
   - Inline SVG data charts declare responsive `viewBox` coordinates with `w-full h-auto` and readable `10px–11px` labels so right-aligned Y-axis ticks and legend chips never collide or clip at `390px` width.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **Clean-Room Masthead & Iconography**: `WeeklyLedgerMark` (signature `--ecn-flag-bg` rectangular red nameplate with crisp serif `The Weekly Ledger` stack or compact `WL` monogram—zero Economist Group logos) and `EcnIcon` wrapping `lucide-react` at calibrated `1.6px` print hairline strokes (`xs:12px`, `sm:14px`, `md:16px`, `lg:20px`).
- **Editorial Rules & Chart Plates**: `EcnSectionRule` (`2px` `--ecn-rule-accent` top-rule + optional `24px × 6px` red bookmark tab + uppercase red kicker + serif section heading), `EcnChartPlate` (archival `--ecn-surface` statistical exhibit box with red top-tab, bold sans title, italic/muted unit subtitle, legend slot, responsive SVG viewport, and bottom `Source:` footnote), and `EcnStatRule` (key macroeconomic readout strip with hairline top border and tabular mono figure).
- **Controls & Feedback**: `EcnButton` (`default`, `primary`, `ink`, `teal`, `danger`, `ghost`) across `sm (28px)`, `md (36px)`, `lg (42px)` with `.ecn-ctrl`, `.ecn-focus`, and `EcnSpinner`; `EcnBadge` (`red`, `teal`, `cobalt`, `ochre`, `success`, `neutral`); `EcnDeskTabs` (horizontal editorial section rail with `2px` bottom/top red rule on the active desk); `EcnInput` (recessed validated field with `aria-invalid`, `.ecn-input-error`, and `role="alert"`); `EcnSwitch`; `EcnAlert`; and `EcnSkeleton`.

### 7-State Interactive Boundary Matrix

| Component                | Default                                                                     | Hover                                | Focus-Visible                                          | Active / Selected                                   | Disabled / Loading / Error                                                   |
| :----------------------- | :-------------------------------------------------------------------------- | :----------------------------------- | :----------------------------------------------------- | :-------------------------------------------------- | :--------------------------------------------------------------------------- |
| **`EcnButton` Primary**  | `--ecn-primary` (`#c81010` Light / `#ff5c5c` Dark) + `--ecn-ink-on-primary` | `--ecn-primary-hover` (`120ms`)      | `.ecn-focus`: `2px` cutout + `4px` red ring            | Composed `translate-y-[0.5px]` print press          | `opacity-45 cursor-not-allowed`; `loading` shows `EcnSpinner` + `aria-busy`  |
| **`EcnButton` Ink**      | `--ecn-ink-btn-bg` (`#121212` Light / `#f2f1ec` Dark) + `--ecn-ink-btn-fg`  | `--ecn-ink-btn-hover` (`120ms`)      | `--ecn-shadow-focus` high-contrast ring                | Crisp contrast hold                                 | Retains fixed `28px`/`36px`/`42px` height across idle & loading states       |
| **`EcnDeskTabs`**        | `--ecn-ink-secondary` on transparent bottom rule                            | `--ecn-ink` + `--ecn-surface-hover`  | `.ecn-focus` ring around tab button                    | `2px` `--ecn-rule-accent` bar + `--ecn-primary-ink` | Wraps cleanly with `flex-wrap` or horizontal scroll at `390px`               |
| **SVG Chart Point/Chip** | Series stroke (`--ecn-teal` / `--ecn-cobalt` / `--ecn-primary`)             | `--ecn-surface-hover` chip highlight | `.ecn-focus` on metric toggle & period button          | Highlighted SVG vertex ring + live readout banner   | Toggling off all series prevented or restored with calm prompt               |
| **`EcnInput` Field**     | `--ecn-surface-inset` + `1px` `--ecn-border`                                | `--ecn-border-strong`                | `.ecn-input-shell:focus-within` (`--ecn-shadow-focus`) | Live cursor + immediate budget count filter         | `.ecn-input-error` (`--ecn-danger` + `--ecn-shadow-danger`) + `role="alert"` |
| **`EcnSwitch`**          | `--ecn-surface-elevated` track + `1px` `--ecn-border-strong`                | `--ecn-surface-hover` track          | `.ecn-focus` crisp red halo                            | `--ecn-primary` active fill + high-contrast thumb   | Full keyboard toggle + explicit `role="switch"` and `aria-checked`           |

### Editorial Motion Choreography

| Token              | Value                              | Choreography Role                                                                         |
| :----------------- | :--------------------------------- | :---------------------------------------------------------------------------------------- |
| `--ecn-dur-fast`   | `120ms`                            | Desk tab selection, button hover color shifts, story-row highlights, switch state flip    |
| `--ecn-dur-chart`  | `180ms`                            | SVG bar height transitions, metric series visibility toggles, data-point inspector update |
| `--ecn-dur-reveal` | `220ms`                            | Editorial inspection sheet open, alert reveal, cover brief expansion (`.ecn-panel-in`)    |
| `--ecn-ease-print` | `cubic-bezier(0.22, 0.8, 0.24, 1)` | Composed deceleration modeled on heavy archival newsprint settling—zero elastic overshoot |

All animations (`ecn-panel-in`, `ecn-pulse`, `ecn-spin`, `ecn-shimmer`) and `.ecn-ctrl` / `.ecn-input-shell` transitions collapse to `0.01ms` and single iteration under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every rendered text, heading, kicker, button, hover state, alpha-composited badge, and SVG chart label pair across Light Mode (`:root`, default) and Night Edition Dark Mode (`.dark`) is mathematically verified to meet or exceed **WCAG 2.1 AA (`>= 4.5:1`)** across the entire surface ladder (including hover surfaces):

- **Light Mode (`:root`, Default) Surface & Ink Verification**:
  - `--ecn-ink` (`#121212`) on `--ecn-bg` (`#ffffff`) = **`18.73:1`** (AAA); on `--ecn-surface` (`#f4f3ee`) = **`16.92:1`**; on `--ecn-surface-elevated` (`#ebe9e1`) = **`15.50:1`**; on `--ecn-surface-hover` (`#e2dfd5`) = **`14.12:1`**.
  - `--ecn-ink-secondary` (`#36383c`) on `--ecn-bg` (`#ffffff`) = **`11.75:1`** (AAA); on `--ecn-surface` (`#f4f3ee`) = **`10.61:1`**; on `--ecn-surface-hover` (`#e2dfd5`) = **`8.86:1`**.
  - `--ecn-ink-muted` (`#52565c`) on `--ecn-bg` (`#ffffff`) = **`7.38:1`** (AAA); on `--ecn-surface` (`#f4f3ee`) = **`6.67:1`**; on `--ecn-surface-hover` (`#e2dfd5`) = **`5.54:1`** (AA).
  - Solid CTAs & Flag: `--ecn-ink-on-primary` (`#ffffff`) on `--ecn-primary` / `--ecn-flag-bg` (`#c81010`) = **`5.94:1`** (AA); on `--ecn-primary-hover` (`#a60c0c`) = **`7.84:1`** (AAA); `--ecn-ink-on-teal` (`#ffffff`) on `--ecn-teal` (`#0d6e78`) = **`5.97:1`**; `--ecn-ink-on-cobalt` (`#ffffff`) on `--ecn-cobalt` (`#1a568c`) = **`7.63:1`**; `--ecn-ink-btn-fg` (`#ffffff`) on `--ecn-ink-btn-bg` (`#121212`) = **`18.73:1`**.
  - Alpha-composited badges & kickers (even composited over worst-case `--ecn-surface-hover` `#e2dfd5`): `--ecn-primary-ink` (`#a80c0c`) >= **`4.92:1`** (`7.71:1` on `#ffffff`); `--ecn-teal-ink` (`#0a575f`) >= **`5.38:1`** (`8.26:1` on `#ffffff`); `--ecn-cobalt-ink` (`#144570`) >= **`6.37:1`** (`9.93:1` on `#ffffff`); `--ecn-ochre-ink` (`#6e4200`) >= **`5.54:1`**; `--ecn-success-ink` (`#11562f`) >= **`5.69:1`**.
- **Dark Mode (`.dark`, Night Edition) Surface & Ink Verification**:
  - `--ecn-ink` (`#f2f1ec`) on `--ecn-bg` (`#121417`) = **`16.31:1`** (AAA); on `--ecn-surface` (`#191c21`) = **`15.05:1`**; on `--ecn-surface-elevated` (`#22272e`) = **`13.38:1`**; on `--ecn-surface-hover` (`#2a3038`) = **`11.98:1`**.
  - `--ecn-ink-secondary` (`#cfd3d9`) on `--ecn-bg` (`#121417`) = **`12.28:1`** (AAA); on `--ecn-surface-hover` (`#2a3038`) = **`9.02:1`**.
  - `--ecn-ink-muted` (`#a5adb8`) on `--ecn-bg` (`#121417`) = **`8.14:1`** (AAA); on `--ecn-surface-hover` (`#2a3038`) = **`5.87:1`** (AA).
  - Solid CTAs & Flag: `--ecn-ink-on-primary` (`#121417`) on `--ecn-primary` (`#ff5c5c`) = **`6.10:1`** (AA); on `--ecn-primary-hover` (`#ff7878`) = **`7.21:1`** (AAA); `--ecn-flag-ink` (`#ffffff`) on `--ecn-flag-bg` (`#c81010`) = **`5.94:1`**; `--ecn-ink-on-teal` (`#0b171a`) on `--ecn-teal` (`#4cc3cf`) = **`8.70:1`**; `--ecn-ink-on-cobalt` (`#0b141f`) on `--ecn-cobalt` (`#70b5f9`) = **`8.52:1`**; `--ecn-ink-on-danger` (`#ffffff`) on `--ecn-danger` (`#d92b2b`) = **`4.85:1`**.
  - Alpha-composited badges & chart labels (composited over worst-case `--ecn-surface-hover` `#2a3038`): `--ecn-primary-ink` (`#ff9494`) >= **`5.15:1`** (`8.71:1` on `#121417`); `--ecn-teal-ink` (`#75dce6`) >= **`6.22:1`**; `--ecn-cobalt-ink` (`#8fc8ff`) >= **`5.64:1`**; `--ecn-ochre-ink` (`#f5c573`) >= **`5.96:1`**; `--ecn-success-ink` (`#7de8aa`) >= **`6.62:1`**.
- **Polarity Separation Law**: Light canvas `--ecn-bg` (`#ffffff`, relative luminance `1.000`) and Dark canvas `--ecn-bg` (`#121417`, relative luminance `0.007`) maintain a `0.993` luminance delta—delivering zero-ambiguity polarity separation when toggled.

---

## 7. Anti-Slop Redlines

Reject any generated screen or component that commits any of these editorial anti-patterns:

1. **No White Text on Bright Dark-Mode Signal Red (`#ff5c5c`)**: White on `#ff5c5c` yields only `3.03:1` and fails WCAG AA. In Dark Mode, solid `--ecn-primary` buttons MUST use `--ecn-ink-on-primary` (`#121417`, `6.10:1`); reserve `#ffffff` text on red exclusively for the darker masthead flag `--ecn-flag-bg` (`#c81010`, `5.94:1`).
2. **No Salmon-Pink Broadsheet Backgrounds or Rainbow Pillar Bars**: Salmon-pink `#fff1e5` belongs to financial dailies, and 5-color pillar ribbons belong to daily broadsheets. Keep `--ecn-bg` pure crisp `#ffffff` and `--ecn-surface` quiet archival `#f4f3ee`, letting the `2px` red top-rule carry the editorial signature alone.
3. **No Sloppy SaaS Chart Clutter**: Never surround statistical charts with 4-sided grid boxes, vertical gridlines, neon gradients under area lines, 3D pie charts, or centered floating legends that obscure data curves. Use horizontal-only `--ecn-chart-grid` lines, right-aligned tabular Y-axis ticks, flat steel-teal/cobalt/red strokes, and an explicit bottom `Source:` footnote.
4. **No Bubbly Rounded Cards or Frosted Glassmorphism**: Analytical print architecture forbids `rounded-2xl` glass cards, drop-shadow floaty modals, and gradient hero blobs. Stick rigorously to `--ecn-radius-none` (`0px`) editorial plates and `1px` `--ecn-rule-hairline` dividers.
5. **No Unscoped Hardcoded Polarity Colors**: Never write raw `bg-white`, `text-black`, or `bg-[#f4f3ee]` inside scene components—every surface, border, SVG stroke, and text span MUST bind to `--ecn-*` tokens so Dark Mode inverts without blinding white rectangles or invisible dark text.
6. **No Legacy Songti CJK Degradation or Economist Trademarks**: Always keep `"PingFang SC", "Noto Sans SC", "Hiragino Sans GB"` immediately behind `Source Serif 4` and `IBM Plex Sans`, and never reproduce The Economist's trademarked masthead, proprietary Milo/Econ fonts, or real copyrighted articles—author exclusively inside the clean-room **The Weekly Ledger** domain.
