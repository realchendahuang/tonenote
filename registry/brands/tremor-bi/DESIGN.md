# DESIGN.md — Tremor BI Executive Analytics System (Clean-Room Specification)

> Unofficial 100% clean-room open-source study inspired by **Tremor (`github.com/tremorlabs/tremor` & `tremor.so`, Apache-2.0)**. Commercial Tremor Blocks templates are strictly excluded; all KPI architectures, multi-series SVG charts, ledgers, and tokens are authored from first principles to capture Tremor Raw's executive BI and financial analytics grammar: crisp `1px` hairline-bordered Slate cards (`#F8FAFC` / `#FFFFFF` Light and `#090E1A` / `#0F172A` Dark), strict `tabular-nums` delta badges, interactive sparkline/area/bar/donut visualizations, and an electric blue `#2563EB` / emerald / amber / rose semantic palette. All business workflows use the fictional financial intelligence platform **Meridian Ledger BI (子午财务分析平台)** with zero Tremor trademarks.

---

## 1. Philosophy & Visual Thesis: Hairline Clarity & Zero-Noise Financial Signal

Executive BI tools fail when visual chrome competes with data ink. CFOs, RevOps directors, and treasury analysts scan dozens of KPI tiles, rolling cash-flow curves, cohort retention percentages, and regional variance tables in seconds. Tremor BI solves this information challenge through four non-negotiable architectural principles:

1. **Hairline-Bordered Slate Neutrality**: Rather than painting dashboards with heavy drop shadows or colored card headers, Tremor BI lifts pure `#FFFFFF` KPI cards (`--trm-bg-surface`) over a cool Slate-50 canvas (`--trm-bg-canvas` `#F8FAFC`) separated solely by crisp `1px` `--trm-border` (`#E2E8F0`) hairlines and a razor-thin `0 1px 2px` shadow (`--trm-shadow-card`). In Dark mode, surfaces step cleanly from deep Slate-950 (`#090E1A`) to Slate-900 (`#0F172A`) cards and Slate-800 (`#1E293B`) recessed tracks, eliminating glare during extended review sessions.
2. **Tabular-Nums Financial Rigor**: Every headline figure (`$48.6M`), basis-point spread (`+140 bps`), delta percentage (`+14.2%`), and ledger cell enforces `.trm-tabular` (`font-variant-numeric: tabular-nums`). When executives toggle reporting periods (`30D` / `90D` / `12M`) or drill into regions, decimal points stay vertically pinned with zero horizontal flutter.
3. **Semantic Five-Series Data Grammar**: Color exists to encode analytical meaning—never decoration. Electric Blue (`#2563EB` Light / `#60A5FA` Dark) leads primary series and revenue actuals; Emerald (`#059669` / `#34D399`) marks positive variance and healthy SLA blocks; Amber (`#D97706` / `#FBBF24`) flags watch thresholds and forecast bands; Rose (`#BE123C` / `#FDA4AF`) isolates negative deltas and churn alerts; Violet and Cyan differentiate secondary product cohorts cleanly.
4. **Composable Micro-Visualizations**: Executive clarity emerges when macroscopic charts (`AreaChart`, `BarChart`, `DonutChart`) sit seamlessly beside inline micro-visuals—`TremorSparkline` trend curves inside KPI tiles, `TremorBarList` horizontal attribution bars, and `TremorTracker` 30-day settlement health strips—all sharing identical `6px–8px` radii and `1px` hairline frames.

---

## 2. Color & Surface Hierarchy (`tokens.css` Canonical Map)

Every surface, neutral Slate ink, financial delta badge, and multi-series chart stroke in `tokens.css` is calibrated across Light (`:root`) and Dark (`.dark`) for guaranteed WCAG 2.1 AA+ legibility. All interactive scenes reference `--trm-*` CSS variables exclusively so polarity switches atomically.

| Semantic Role                | Token (`tokens.css`)                                                                                                 | Light (`:root`)                                                       | Dark (`.dark`)                                                        | Executive BI Usage                                                        |
| :--------------------------- | :------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------- | :-------------------------------------------------------------------- | :------------------------------------------------------------------------ |
| **Document Base**            | `--trm-bg`                                                                                                           | `#ffffff`                                                             | `#090e1a`                                                             | Root document backdrop and dark obsidian-slate bed                        |
| **Dashboard Canvas**         | `--trm-bg-canvas`                                                                                                    | `#f8fafc`                                                             | `#090e1a`                                                             | Outer BI grid canvas framing hairline KPI cards                           |
| **KPI & Chart Card**         | `--trm-bg-surface`                                                                                                   | `#ffffff`                                                             | `#0f172a`                                                             | Primary KPI cards, chart shells, ledger tables                            |
| **Elevated Panel**           | `--trm-bg-elevated`                                                                                                  | `#ffffff`                                                             | `#1e293b`                                                             | Tooltips, drilldown drawers, active segmented thumb                       |
| **Subtle Recessed Well**     | `--trm-bg-subtle`                                                                                                    | `#f1f5f9`                                                             | `#1e293b`                                                             | Table header rows, segmented rails, BarList tracks                        |
| **Muted Track Fill**         | `--trm-bg-muted`                                                                                                     | `#e2e8f0`                                                             | `#334155`                                                             | Empty progress tracks, skeleton shimmer bars                              |
| **Primary Electric Blue**    | `--trm-primary`                                                                                                      | `#2563eb`                                                             | `#60a5fa`                                                             | Primary CTA buttons, active toggles, lead chart series                    |
| **Primary Hover / Active**   | `--trm-primary-hover` / `--trm-primary-active`                                                                       | `#1d4ed8` / `#1e40af`                                                 | `#93c5fd` / `#3b82f6`                                                 | High-contrast hover and pressed primary triggers                          |
| **Ink on Primary**           | `--trm-ink-on-primary`                                                                                               | `#ffffff`                                                             | `#08142b`                                                             | Verified AA/AAA foreground over `--trm-primary` (`5.17:1` L / `7.21:1` D) |
| **Primary Inline Ink**       | `--trm-primary-ink` / `--trm-primary-ink-soft`                                                                       | `#1d4ed8` / `#1d4ed8`                                                 | `#60a5fa` / `#93c5fd`                                                 | Drilldown links, active filter counts, blue tags                          |
| **Primary Soft & Border**    | `--trm-primary-soft` / `--trm-primary-border`                                                                        | `#eff6ff` / `#bfdbfe`                                                 | `#122340` / `#1e3a8a`                                                 | Selected ledger rows, info callouts, soft blue pills                      |
| **Primary Slate Ink**        | `--trm-ink`                                                                                                          | `#0f172a`                                                             | `#f8fafc`                                                             | Headline KPI totals, page titles, primary ledger cells                    |
| **Secondary Slate Ink**      | `--trm-ink-secondary`                                                                                                | `#334155`                                                             | `#cbd5e1`                                                             | Narrative executive commentary, chart legend labels                       |
| **Muted Metadata Ink**       | `--trm-ink-muted`                                                                                                    | `#475569`                                                             | `#94a3b8`                                                             | Card subtitles, axis tick labels, table column headers                    |
| **Disabled Slate Ink**       | `--trm-ink-disabled`                                                                                                 | `#94a3b8`                                                             | `#64748b`                                                             | Strictly reserved for non-interactive disabled controls                   |
| **Hairline Borders & Focus** | `--trm-border` / `--trm-border-strong` / `--trm-border-focus`                                                        | `#e2e8f0` / `#cbd5e1` / `#2563eb`                                     | `#1e293b` / `#334155` / `#60a5fa`                                     | Card hairlines, chart gridlines, input outlines, focus                    |
| **Emerald Positive Delta**   | `--trm-emerald` / `--trm-ink-on-emerald` / `--trm-emerald-soft` / `--trm-emerald-ink` / `--trm-emerald-border`       | `#047857` / `#ffffff` / `#ecfdf5` / `#047857` / `#a7f3d0`             | `#10b981` / `#042219` / `#09271e` / `#34d399` / `#065f46`             | Positive YoY/QoQ growth badges, healthy SLA blocks                        |
| **Amber Watch Delta**        | `--trm-amber` / `--trm-amber-soft` / `--trm-amber-ink` / `--trm-amber-border`                                        | `#d97706` / `#fffbeb` / `#92400e` / `#fde68a`                         | `#f59e0b` / `#2b1d08` / `#fbbf24` / `#78350f`                         | Flat/moderate variance badges, latency watch blocks                       |
| **Rose Negative Delta**      | `--trm-rose` / `--trm-rose-hover` / `--trm-ink-on-rose` / `--trm-rose-soft` / `--trm-rose-ink` / `--trm-rose-border` | `#be123c` / `#9f1239` / `#ffffff` / `#fff1f2` / `#be123c` / `#fecdd3` | `#be123c` / `#e11d48` / `#ffffff` / `#31101b` / `#fda4af` / `#881337` | Negative margin deltas, churn alerts, destructive buttons                 |
| **Violet Cohort Accent**     | `--trm-violet` / `--trm-violet-soft` / `--trm-violet-ink` / `--trm-violet-border`                                    | `#6d28d9` / `#f5f3ff` / `#6d28d9` / `#ddd6fe`                         | `#a78bfa` / `#1f163b` / `#c4b5fd` / `#4c1d95`                         | Enterprise cohort tags, CFO AI analyst badges                             |
| **Cyan Treasury Accent**     | `--trm-cyan` / `--trm-cyan-soft` / `--trm-cyan-ink` / `--trm-cyan-border`                                            | `#0e7490` / `#ecfeff` / `#0e7490` / `#a5f3fc`                         | `#22d3ee` / `#0b2833` / `#67e8f9` / `#155e75`                         | Multi-currency liquidity badges, settlement tags                          |
| **Chart Series 1–5**         | `--trm-series-1` / `--trm-series-2` / `--trm-series-3` / `--trm-series-4` / `--trm-series-5`                         | `#2563eb` / `#059669` / `#d97706` / `#7c3aed` / `#0891b2`             | `#60a5fa` / `#34d399` / `#fbbf24` / `#a78bfa` / `#22d3ee`             | Multi-series AreaChart, BarChart, DonutChart & Sparklines                 |
| **Elevation & Focus Halos**  | `--trm-shadow-card` / `--trm-shadow-elevated` / `--trm-shadow-focus` / `--trm-shadow-danger`                         | Razor hairline lift + offset focus ring                               | Deep slate card shadow + sky focus ring                               | KPI cards, inspection drawers, keyboard focus & errors                    |

---

## 3. Typography & CJK Discipline

Executive BI dashboards blend dense financial figures, compact bilingual labels (`ARR 净留存率`, `Gross Margin 毛利率`), and SQL metric definitions. Every script tier must scan effortlessly at a glance:

- **Executive Analytics Sans (`--trm-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Inter provides razor-sharp numeral apertures and weight contrast (`500` labels vs. `700` KPI metrics), while PingFang SC and Noto Sans SC align Chinese executive terms cleanly on the exact same baseline without Songti fallback.
- **Financial Ledger & Query Monospace (`--trm-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Combined with `.trm-tabular` (`font-variant-numeric: tabular-nums`) on currency columns, basis-point deltas, account identifiers (`ACC-4012`), chart axis ticks, and SQL metric specs.

| Typographic Role              | Font Token                            | Size / Weight           | Line Height / Tracking  | Applied Context                                          |
| :---------------------------- | :------------------------------------ | :---------------------- | :---------------------- | :------------------------------------------------------- |
| **KPI Hero Figure**           | `--trm-font-sans` / `--trm-font-mono` | `24px–30px` / `700`     | `1.15` / `-0.025em`     | Primary KPI card metric value (always `.trm-tabular`)    |
| **Dashboard Page Title**      | `--trm-font-sans`                     | `18px–22px` / `700`     | `1.28` / `-0.02em`      | Top executive overview & drilldown headers               |
| **Card & Chart Title**        | `--trm-font-sans`                     | `14px–16px` / `600`     | `1.4` / `-0.01em`       | Chart panel headings, BarList titles, briefing sections  |
| **Body & Briefing Copy**      | `--trm-font-sans`                     | `13px–14px` / `400–500` | `1.58` (CJK `1.66`)     | CFO narrative insights, callout text, settings help      |
| **Table Headers & Axis**      | `--trm-font-sans`                     | `11px–12px` / `500–600` | `1.35`                  | Column headers, chart axis labels, KPI subtitles         |
| **Delta Pills & Account IDs** | `--trm-font-mono`                     | `11px–12.5px` / `600`   | `1.35` (`.trm-tabular`) | `+14.2%`, `ACC-4012`, SQL metrics, settlement timestamps |

**CJK Executive Copy Rules**: Never break currency abbreviations or percentage deltas mid-line (`whitespace-nowrap` on `.trm-tabular` badges and totals), maintain `1.6`+ line height on Chinese executive commentary paragraphs, and pair bilingual terminology cleanly (`净美元留存率 NDR`).

---

## 4. Layout Rhythm, Geometry & 390px Responsive Safety

Tremor BI grids rely on predictable modular cadence so financial stakeholders never hunt for controls across screens.

1. **Structured Top Bar & 12-Column Analytics Grid**:
   - Headers render on solid `--trm-bg-surface` with a crisp `1px` `--trm-border` bottom rule (`px-4 py-3 sm:px-6`), keeping reporting timeframe selectors (`30D / 90D / 12M`) immediately accessible at top-right.
   - Executive KPI rows snap cleanly from 1 column (`390px`), to 2 columns (`sm:grid-cols-2`), to 4 columns (`lg:grid-cols-4`) with consistent `gap-4` (`16px`) gutters.
   - Primary charts pair in `lg:grid-cols-12` splits (typically `8 + 4` for AreaChart + BarList or Ledger + Inspection Drawer).
2. **Functional Dashboard Radius Scale**:
   - `--trm-radius-sm` (`6px`): Buttons, inputs, segmented control pills, table checkboxes, Tracker blocks (`4px–6px`), legend chips.
   - `--trm-radius-md` (`8px`): KPI cards (`TremorCard`), chart containers, alert callouts, table frames.
   - `--trm-radius-lg` (`10px`): Right-hand inspection drawers, modal panels, executive briefing shells.
   - `--trm-radius-pill` (`9999px`): Delta variance pills (`TremorDeltaBadge`), toggle switches (`TremorSwitch`), live series dots.
3. **390px / 540px Responsive Safety**:
   - Every scene root enforces `min-h-full w-full overflow-x-hidden`.
   - Every grid/flex card carries `min-w-0` so long account names, bilingual headers, and SVG viewBoxes scale fluidly without pushing the viewport wider than `390px`.
   - All SVG visualizations use explicit responsive `viewBox` coordinates with `w-full h-auto` or fixed height + `w-full` containers.
   - Every multi-column financial ledger wraps in a dedicated `overflow-x-auto` container with `min-w-[620px]` table width so numeric columns stay aligned and horizontally scrollable on compact screens.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **`MeridianPulseMark`**: Clean-room ascending financial bar emblem SVG rendered strictly with `--trm-primary` and `--trm-emerald` (zero Tremor trademarks).
- **`TremorCard`**: Hairline `1px` `--trm-border` card on `--trm-bg-surface` with `--trm-radius-md` (`8px`) and `--trm-shadow-card`.
- **`TremorDeltaBadge`**: Five canonical financial variance badges (`increase`, `moderateIncrease`, `unchanged`, `moderateDecrease`, `decrease`) displaying directional arrows and `.trm-tabular` delta strings in calibrated Emerald, Amber, or Rose pairs.
- **`TremorSparkline`**: Clean inline SVG trend curve with gradient area wash driven by `--trm-series-*` tokens.
- **`TremorBarList`**: Ranked horizontal bar attribution chart showing category labels, proportional `--trm-primary-soft` fill bars, and right-aligned `.trm-tabular` currency totals.
- **`TremorTracker`**: Interactive 14-to-30 block SLA/settlement health strip with clickable/hoverable day inspection readout.
- **`TremorButton`, `TremorSegmented`, `TremorInput`, `TremorSwitch`, `TremorCallout`, `TremorSpinner`, `TremorSkeleton`**: Full 7-state interactive primitives with `.trm-focus`, `.trm-input-error`, `aria-invalid`, and `role="alert"`.

### Component State Matrix

| Component                        | Default State                                                               | Hover State                                                    | Active & Focus-Visible                                                      | Disabled / Loading / Error                                                              |
| :------------------------------- | :-------------------------------------------------------------------------- | :------------------------------------------------------------- | :-------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------- |
| **`TremorButton` (`primary`)**   | `--trm-primary` bg, `--trm-ink-on-primary` ink, `6px` radius                | Shifts cleanly to `--trm-primary-hover` (`120ms`, `.trm-ctrl`) | Shifts to `--trm-primary-active`; `.trm-focus` renders `--trm-shadow-focus` | `disabled`: `opacity-50 cursor-not-allowed`; `loading`: `<TremorSpinner>` + `aria-busy` |
| **`TremorButton` (`secondary`)** | `--trm-bg-surface`, `1px` `--trm-border-strong`, `--trm-ink`                | Subtle fill lift to `--trm-bg-subtle`                          | Border strengthens + `--trm-shadow-focus`                                   | Maintains high contrast in both Light and Dark                                          |
| **`TremorSegmented`**            | `--trm-bg-subtle` track (`6px` radius), inactive text `--trm-ink-secondary` | Inactive label sharpens to `--trm-ink`                         | Active segment elevates to `--trm-bg-surface` with `--trm-shadow-card`      | Keyboard navigable `role="tablist"` / `aria-selected`                                   |
| **`TremorInput`**                | `--trm-bg-surface`, `1px` `--trm-border-strong`, `6px` radius               | Border darkens cleanly                                         | Border locks to `--trm-border-focus` + `--trm-shadow-focus`                 | `.trm-input-error` applies `--trm-rose` border + `--trm-shadow-danger` + `role="alert"` |
| **`TremorTracker` Block**        | Semantic color block (`--trm-emerald` / `--trm-amber` / `--trm-rose`)       | Slight vertical lift (`-translate-y-0.5`) and focus highlight  | Selects block and pins exact settlement date + SLA readout below            | Keyboard-accessible `<button>` elements with `aria-label`                               |

### Motion Choreography

| Token / Keyframe                                    | Timing & Curve                                               | Role & Usage                                                                  |
| :-------------------------------------------------- | :----------------------------------------------------------- | :---------------------------------------------------------------------------- |
| `--trm-dur-fast`                                    | `120ms` `--trm-ease-standard` (`cubic-bezier(0.2, 0, 0, 1)`) | Button fills, table row hover, series legend chip toggles                     |
| `--trm-dur-base` + `trm-fade-in`                    | `180ms` `--trm-ease-standard`                                | Period tab switches, callout banner reveals, analyst replies                  |
| `--trm-dur-chart` + `trm-bar-grow` / `trm-slide-in` | `260ms` `--trm-ease-standard`                                | Grouped SVG bar growth on timeframe updates and right inspection drawer glide |
| `trm-spin` / `trm-shimmer`                          | `720ms` / `1400ms`                                           | Report export spinner and KPI card skeleton hydration                         |

All transitions and `@keyframes` automatically collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every text, KPI numeral, delta pill, button, and chart legend pair in `tokens.css` is verified to exceed WCAG 2.1 AA (`>= 4.5:1` for normal text, `>= 3.0:1` for graphical UI) across both Light (`:root`) and Dark (`.dark`) themes:

- **Slate Neutral Ink Hierarchy**:
  - **Light (`:root`)**: `--trm-ink` (`#0F172A`) on `#FFFFFF` = **`17.85:1`** (AAA), on `#F8FAFC` = **`17.06:1`** (AAA); `--trm-ink-secondary` (`#334155`) on `#F8FAFC` = **`9.90:1`** (AAA); `--trm-ink-muted` (`#475569`) on `#F8FAFC` = **`7.24:1`** (AAA), on `#F1F5F9` (`--trm-bg-subtle`) = **`6.92:1`** (AA).
  - **Dark (`.dark`)**: `--trm-ink` (`#F8FAFC`) on `#090E1A` = **`18.42:1`** (AAA), on `#0F172A` = **`17.06:1`** (AAA), on `#1E293B` = **`13.98:1`** (AAA); `--trm-ink-secondary` (`#CBD5E1`) on `#1E293B` = **`9.85:1`** (AAA); `--trm-ink-muted` (`#94A3B8`) on `#090E1A` = **`7.52:1`** (AAA), on `#0F172A` = **`6.96:1`** (AA), on `#1E293B` = **`5.71:1`** (AA).
- **Electric Blue Primary Polarity**:
  - **Light**: `#FFFFFF` (`--trm-ink-on-primary`) on `--trm-primary` (`#2563EB`) = **`5.17:1`** (AA); inline `--trm-primary-ink` (`#1D4ED8`) on `#F8FAFC` = **`6.41:1`** (AA), on `#EFF6FF` (`--trm-primary-soft`) = **`6.16:1`** (AA).
  - **Dark**: `#08142B` (`--trm-ink-on-primary`) on `--trm-primary` (`#60A5FA`) = **`7.21:1`** (AAA); inline `--trm-primary-ink` (`#60A5FA`) on `#0F172A` = **`7.02:1`** (AAA), on `#1E293B` = **`5.75:1`** (AA); `--trm-primary-ink-soft` (`#93C5FD`) on `--trm-primary-soft` (`#122340`) = **`8.69:1`** (AAA).
- **Financial Delta Badges & Semantic Callouts**:
  - **Emerald (Positive)**: Light solid `#FFFFFF` on `#047857` = **`5.48:1`** (AA), soft `#047857` on `#ECFDF5` = **`5.21:1`** (AA); Dark `#34D399` on `#09271E` = **`8.27:1`** (AAA), `#042219` on `#10B981` = **`7.18:1`** (AAA).
  - **Amber (Watch)**: Light `#92400E` on `#FFFBEB` = **`6.84:1`** (AA); Dark `#FBBF24` on `#2B1D08` = **`9.81:1`** (AAA).
  - **Rose (Negative / Destructive)**: Solid `#FFFFFF` on `#BE123C` = **`6.29:1`** (AA) in both themes; Light soft `#BE123C` on `#FFF1F2` = **`5.72:1`** (AA); Dark soft `#FDA4AF` on `#31101B` = **`9.10:1`** (AAA).
  - **Violet & Cyan Series Badges**: Violet (`6.48:1` L / `9.20:1` D) and Cyan (`5.15:1` L / `10.61:1` D).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** place white text on Dark-mode `--trm-primary` (`#60A5FA`, only `2.55:1`) — always consume `--trm-ink-on-primary` (`#08142B`, `7.21:1` AAA).
2. **NEVER** render financial KPI figures, delta percentages, or ledger currency columns without `.trm-tabular` (`font-variant-numeric: tabular-nums`), which causes jarring horizontal shifting when periods toggle.
3. **NEVER** wrap executive KPI cards in bloated `20px+` consumer pill corners or heavy neon drop-shadow halos — preserve Tremor's disciplined `6px–8px` radii and `1px` `--trm-border` hairline frames.
4. **NEVER** hardcode static Light-only hex colors inside SVG charts (gridlines, axis ticks, tooltip boxes) — always bind SVG strokes, fills, and typography to `--trm-series-*`, `--trm-border`, and `--trm-ink-muted`.
5. **NEVER** omit `overflow-x-auto` around financial tables or `min-w-0` on KPI grid cards, which causes mobile clipping at `390px`.
6. **NEVER** replicate commercial Tremor Blocks templates or embed Tremor logos — author clean-room BI scenes with `<MeridianPulseMark>` or the host enterprise emblem.
7. **NEVER** use raw disabled gray (`--trm-ink-disabled`) for readable chart axis labels, table headers, or footnotes — route all legible metadata through `--trm-ink-muted` (`>= 5.71:1`).
