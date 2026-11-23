# Tremor BI Executive Analytics System — AI Coding Skill (`tremor-bi`)

Use this skill to build executive BI consoles, SaaS revenue dashboards, cohort drilldowns, treasury monitors, and bilingual financial reporting surfaces grounded in **Tremor Raw's clean-room visual grammar**: crisp Slate-50/White (`#F8FAFC` / `#FFFFFF`) and Slate-950/900 (`#090E1A` / `#0F172A`) hairline-bordered KPI cards, strict `tabular-nums` delta pills, multi-series SVG sparklines/area/bar/donut charts, and the `#2563EB` Electric Blue / Emerald / Amber / Rose semantic series palette.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before implementing UI. Consume `--trm-*` CSS variables exclusively:

| Role                      | CSS Token (`tokens.css`)                                       | Light (`:root`)                                       | Dark (`.dark`)                                        |
| :------------------------ | :------------------------------------------------------------- | :---------------------------------------------------- | :---------------------------------------------------- |
| Canvas / Surface / Subtle | `--trm-bg-canvas` / `--trm-bg-surface` / `--trm-bg-subtle`     | `#f8fafc` / `#ffffff` / `#f1f5f9`                     | `#090e1a` / `#0f172a` / `#1e293b`                     |
| Electric Blue Primary     | `--trm-primary` / `--trm-ink-on-primary` / `--trm-primary-ink` | `#2563eb` / `#ffffff` / `#1d4ed8`                     | `#60a5fa` / `#08142b` / `#60a5fa`                     |
| Slate Ink Ladder          | `--trm-ink` / `--trm-ink-secondary` / `--trm-ink-muted`        | `#0f172a` / `#334155` / `#475569`                     | `#f8fafc` / `#cbd5e1` / `#94a3b8`                     |
| Hairline Borders          | `--trm-border` / `--trm-border-strong` / `--trm-border-focus`  | `#e2e8f0` / `#cbd5e1` / `#2563eb`                     | `#1e293b` / `#334155` / `#60a5fa`                     |
| Financial Delta Inks      | `--trm-emerald-ink` / `--trm-amber-ink` / `--trm-rose-ink`     | `#047857` / `#92400e` / `#be123c`                     | `#34d399` / `#fbbf24` / `#fda4af`                     |
| Five-Series Chart Palette | `--trm-series-1` .. `--trm-series-5`                           | `#2563eb`, `#059669`, `#d97706`, `#7c3aed`, `#0891b2` | `#60a5fa`, `#34d399`, `#fbbf24`, `#a78bfa`, `#22d3ee` |
| Analytical Radii & Motion | `--trm-radius-sm` (`6px`) / `--trm-radius-md` (`8px`)          | `--trm-ease-standard` (`120ms` / `260ms`)             | same                                                  |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                 | Read first                       | Key primitives & patterns                                                                                                                                                                                           |
| :----------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| KPI cards, delta pills, sparklines, bar lists    | `primitives.tsx`                 | `<MeridianPulseMark>`, `<TremorCard>`, `<TremorDeltaBadge>`, `<TremorSparkline>`, `<TremorBarList>`, `<TremorTracker>`, `<TremorButton>`, `<TremorSegmented>`, `<TremorInput>`, `<TremorSwitch>`, `<TremorCallout>` |
| Executive KPI overview & multi-series area chart | `examples/landing.tsx`           | 4-up hairline KPI cards with inline sparklines & delta badges, interactive period/series SVG AreaChart, ranked revenue BarList, and 30-day treasury SLA Tracker                                                     |
| Actual-vs-plan bar chart & regional ledger       | `examples/workspace.tsx`         | Grouped SVG BarChart comparing actuals vs plan, filterable regional margin table (`overflow-x-auto`) with empty-state reset, and right-hand account drilldown drawer                                                |
| CFO quarterly briefing & metric analyst Q&A      | `examples/content-or-chat.tsx`   | Executive narrative briefing paired with interactive SVG margin DonutChart, live BI metric analyst Q&A thread, and toggleable SQL metric definition inspector                                                       |
| SOX finance SSO & KPI threshold preferences      | `examples/auth-and-settings.tsx` | Dual-tab SOX SSO & credential login with inline validation (`aria-invalid` + `role="alert"`), base currency selector, anomaly alert switches, and scheduled digest toggles                                          |

---

## Step 3: Interactive States & Polarity Discipline

1. **Dark Primary Contrast Guardrail**: In `.dark`, `--trm-primary` rises to `#60A5FA` so primary controls and chart legends stay razor-crisp on `#0F172A`; foreground text on `--trm-primary` MUST consume `--trm-ink-on-primary` (`#08142B`, `7.21:1` AAA) — never white text.
2. **Strict Tabular Numerals**: Apply `.trm-tabular` (`font-variant-numeric: tabular-nums`) and `--trm-font-mono` (or tabular sans) on EVERY KPI total, delta percentage, chart axis tick, and ledger column so period toggles never shift column widths.
3. **Interactive SVG Charts**: Every chart must respond cleanly to user controls (timeframe switches, series toggles, or point selection) and derive all strokes, gridlines, and fills exclusively from `--trm-series-*`, `--trm-border`, and `--trm-ink-muted`.
4. **Hairline Border Restraint**: Build hierarchy from `1px` `--trm-border` rules and `--trm-bg-canvas` / `--trm-bg-surface` contrast rather than oversized drop shadows or glowing neon gradients.

---

## Step 4: Do / Don't Anti-Examples

- **DO** pair hairline KPI cards with `tabular-nums` figures, semantic delta pills, and compact sparklines:
  ```tsx
  <TremorCard className="p-4">
    <div className="flex items-center justify-between">
      <span className="text-xs text-[var(--trm-ink-muted)]">Net ARR</span>
      <TremorDeltaBadge type="increase" label="+14.2%" />
    </div>
    <div className="trm-tabular mt-2 text-2xl font-bold">$48.6M</div>
  </TremorCard>
  ```
- **DON'T** put white text on Dark-mode `--trm-primary` (`#60A5FA`) or use non-tabular proportional digits in financial columns:
  ```tsx
  {
    /* BAD: white on #60A5FA fails AA at 2.55:1 */
  }
  <button style={{ backgroundColor: "var(--trm-primary)", color: "#ffffff" }}>Export</button>;
  ```
- **DO** wrap every multi-column financial table in `overflow-x-auto` and preserve empty-state recovery controls.
- **DON'T** copy commercial Tremor Blocks templates or embed Tremor brand logos — use `<MeridianPulseMark>` or the host company mark.

---

## Step 5: Host Adoption Checklist

- Keep host application routers, BI query hooks, and export pipelines intact while wiring `--trm-*` CSS tokens.
- Load `Inter`, `Noto Sans SC`, and `JetBrains Mono` from `brand.json` font URLs for crisp CJK/Latin axis and table alignment.
- Verify Light (`:root`, default), Dark (`.dark`), interactive chart toggles, `390px` mobile horizontal safety (`overflow-x-hidden` shell, `overflow-x-auto` tables), and WCAG AA contrast before shipping.
