# DESIGN.md — Grafana Observability Design System (SignalBoard Ops Spec)

> Unofficial clean-room open-source study inspired by **Grafana Saga** and **`@grafana/ui`** (`github.com/grafana/grafana`, `developers.grafana.com/ui/`). Grounded in deep observability graphite (`#111217` / `#181b1f` / `#22252b`) for Dark Mode and crisp `#f4f5f5` / `#ffffff` for Light Mode, Grafana Flame Orange (`#ff9830` / `#f46800`, with WCAG AA `#9e3b00` light ink), Telemetry Sky (`#5794f2` / `#3274d9`), Health Emerald (`#73bf69` / `#37872d`), and Alert Crimson (`#f2495c` / `#c4162a`), paired with sharp `2px–4px` dense telemetry panels. All workspace entities (`SignalBoard Ops` / 信标监控台) and metrics are clean-room open-source assets with zero Grafana logos.

---

## 1. Philosophy: Instrument-Grade Signal Over Chrome

Observability dashboards live on NOC wall monitors and on-call laptops at 3:00 AM. Every pixel of interface chrome must recede so anomalous spikes, threshold crossings, and PromQL expressions command instant eye fixation:

1. **Three-Tier Graphite Depth (`#111217` → `#181b1f` → `#22252b`)**: Instead of heavy drop shadows or glossy glassmorphism, Dark Mode separates canvas (`--gfn-bg` / `--gfn-bg-canvas`), panel cards (`--gfn-bg-panel`), hover/control tracks (`--gfn-bg-panel-hover` / `--gfn-bg-subtle`), and recessed PromQL query wells (`--gfn-bg-code`) using crisp `1px` borders (`--gfn-border`) and calibrated luminance steps.
2. **Sharp `2px–4px` Dense Panel Geometry**: Telemetry panels maximize plot area. Compact headers, `2px` input/chip radii (`--gfn-radius-xs` / `--gfn-radius-sm`), and `4px` panel corners (`--gfn-radius-md`) allow tightly tiled multi-panel grids without visual softness or wasted whitespace.
3. **Multi-Series Semantic Telemetry Spectrum**: Every plotted series and threshold maps cleanly onto Flame Orange (`--gfn-flame`), Telemetry Sky (`--gfn-sky`), Health Emerald (`--gfn-emerald`), Warning Amber (`--gfn-amber`), Alert Crimson (`--gfn-crimson`), and Series Purple (`--gfn-purple`), with AA-calibrated ink overrides in Light Mode.

---

## 2. Complete Color & Surface Token Architecture (`.dark` Default + `:root` Light)

| Semantic Role             | Token (`tokens.css`)                                                                  | Dark (`.dark`, Default)                                      | Light (`:root`)                                            | Telemetry Usage                                               |
| :------------------------ | :------------------------------------------------------------------------------------ | :----------------------------------------------------------- | :--------------------------------------------------------- | :------------------------------------------------------------ |
| **Canvas Backdrop**       | `--gfn-bg` / `--gfn-bg-canvas`                                                        | `#111217`                                                    | `#f4f5f5`                                                  | Root NOC dashboard grid canvas                                |
| **Telemetry Panel**       | `--gfn-bg-panel` / `--gfn-bg-panel-hover`                                             | `#181b1f` / `#22252b`                                        | `#ffffff` / `#eef0f3`                                      | Time-series charts, threshold gauges, alert tables            |
| **Subtle & Code Wells**   | `--gfn-bg-subtle` / `--gfn-bg-code`                                                   | `#22252b` / `#14161b`                                        | `#ebedf0` / `#f7f8fa`                                      | Time pickers, template variable chips, PromQL editor inputs   |
| **Flame Orange Accent**   | `--gfn-flame` / `--gfn-flame-hover` / `--gfn-flame-soft`                              | `#ff9830` / `#f46800` / `rgba(255,152,48,0.16)`              | `#f46800` / `#d85a00` / `rgba(244,104,0,0.12)`             | Brand highlight, secondary series curve, PromQL badges        |
| **Flame Text & Fill Ink** | `--gfn-flame-ink` / `--gfn-ink-on-flame`                                              | `#ff9830` / `#111217`                                        | `#9e3b00` / `#181b1f`                                      | Guaranteed AA contrast on Flame labels and Flame CTA buttons  |
| **Telemetry Sky CTA**     | `--gfn-sky` / `--gfn-sky-hover` / `--gfn-sky-bright`                                  | `#5794f2` / `#6ea4f7` / `#5794f2`                            | `#3274d9` / `#245db8` / `#5794f2`                          | Primary Run Query CTAs, primary series curve, focus borders   |
| **Sky Soft & Text Ink**   | `--gfn-sky-soft` / `--gfn-sky-ink` / `--gfn-ink-on-sky`                               | `rgba(87,148,242,0.16)` / `#80b3ff` / `#111217`              | `rgba(50,116,217,0.12)` / `#1f60c4` / `#ffffff`            | Active time-range pill, legend pills, Sky button ink          |
| **Health Emerald**        | `--gfn-emerald` / `--gfn-emerald-bright` / `--gfn-emerald-soft` / `--gfn-emerald-ink` | `#73bf69` / `#73bf69` / `rgba(115,191,105,0.16)` / `#73bf69` | `#37872d` / `#73bf69` / `rgba(55,135,45,0.12)` / `#2a6a22` | Healthy targets, normal gauge threshold band, SLO compliance  |
| **Warning Amber**         | `--gfn-amber` / `--gfn-amber-soft` / `--gfn-amber-ink`                                | `#fade2a` / `rgba(250,222,42,0.15)` / `#fade2a`              | `#d97706` / `rgba(217,119,6,0.13)` / `#9a5200`             | Pending alerts, elevated saturation gauge band                |
| **Alert Crimson**         | `--gfn-crimson` / `--gfn-crimson-bright` / `--gfn-crimson-soft` / `--gfn-crimson-ink` | `#f2495c` / `#f2495c` / `rgba(242,73,92,0.18)` / `#ff7383`   | `#c4162a` / `#f2495c` / `rgba(196,22,42,0.12)` / `#b01224` | Firing alerts, 5xx spike series, critical thresholds          |
| **Auxiliary Series Hue**  | `--gfn-purple`                                                                        | `#b877d9`                                                    | `#8f3bb8`                                                  | Fourth plotted telemetry series in dense multi-line graphs    |
| **Content Ink Ladder**    | `--gfn-ink` / `--gfn-ink-secondary` / `--gfn-ink-muted`                               | `#ccccdc` / `#a4a9b8` / `#8f96a8`                            | `#181b1f` / `#464c54` / `#606770`                          | Panel titles, axis labels, timestamps, muted metadata         |
| **Borders & Plot Lines**  | `--gfn-border` / `--gfn-border-strong` / `--gfn-border-focus` / `--gfn-border-danger` | `#2c3235` / `#3e454d` / `#5794f2` / `rgba(242,73,92,0.5)`    | `#dce1e7` / `#c0c7d0` / `#3274d9` / `rgba(196,22,42,0.45)` | 1px panel separators, active focus halos, validation errors   |
| **Chart Grid & Track**    | `--gfn-grid-line` / `--gfn-gauge-track`                                               | `rgba(204,204,220,0.08)` / `#262a31`                         | `rgba(24,27,31,0.08)` / `#e1e5eb`                          | SVG horizontal gridlines and semi-circle gauge background arc |

### Contrast Guardrails

- **Light Mode Flame Ink**: Never render `#ff9830` directly as small text on `#ffffff` or `#f4f5f5`. Always use `--gfn-flame-ink` (`#9e3b00`, `6.8:1+` AA+) for Light Mode text labels, and pair `--gfn-flame` (`#f46800`) buttons with `--gfn-ink-on-flame` (`#181b1f`) for crisp daytime button legibility.
- **Dark Mode Luminous Buttons**: Because `#ff9830` and `#5794f2` carry high luminance against `#111217`, filled buttons flip `--gfn-ink-on-flame` and `--gfn-ink-on-sky` to deep graphite `#111217`.

---

## 3. Typography & Bilingual Numeric Precision

- **UI Stack (`--gfn-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Panel titles stay compact at `13px–14px` semibold (`600`), maximizing vertical density across NOC wallboards.
- **PromQL & Metrics Stack (`--gfn-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Mandatory for PromQL expressions, metric selectors (`http_requests_total{status="500"}`), RFC3339 timestamps, and scrape intervals.
- **Strict Tabular Alignment (`.gfn-tabular`)**: Every gauge readout, axis tick, p99 latency figure, and firing duration enforces `font-variant-numeric: tabular-nums` so streaming refreshes never jitter horizontally.
- **CJK Craft**: Keep dashboard titles, cluster pills, and legend labels crisp (`2–6` Chinese characters or `1–2` English words), use `1.55–1.62` line-height on Chinese descriptions, and never italicize Chinese glyphs.

---

## 4. Sharp Geometry, Elevation & Responsive Safety

| Token                                 | Value    | Role                                                                           |
| :------------------------------------ | :------- | :----------------------------------------------------------------------------- |
| `--gfn-radius-xs` / `--gfn-radius-sm` | `2px`    | Buttons, inputs, PromQL chips, time-range segments, alert state tags           |
| `--gfn-radius-md`                     | `4px`    | Primary telemetry panel cards (`GfnPanel`), modals, and validation banners     |
| `--gfn-radius-pill`                   | `9999px` | Reserved strictly for tiny live heartbeat status dots and toggle switch thumbs |

- **Shadows**: Minimal panel lift (`--gfn-shadow-panel`), stepping to `--gfn-shadow-elevated` on active inspection modals; keyboard focus uses `--gfn-shadow-focus` and error rings use `--gfn-shadow-danger`.
- **Visualization Grammar**:
  - **SVG Time-Series Panels (`GfnTimeSeriesSvg`)**: Plot `1.75px` vector polylines with subtle translucent area fills, dashed critical threshold lines, hairline `--gfn-grid-line` axes, interactive time-bucket hover/focus scrubbers, and clickable series legend filters.
  - **Semi-Circle Threshold Gauges (`GfnThresholdGauge`)**: Render a `180°` outer threshold band (Emerald → Amber → Crimson) framing a bold inner arc over `--gfn-gauge-track` with a centered tabular readout.
- **390px–1440px Safety**: Every scene container enforces `w-full overflow-x-hidden`; PromQL editors, metric tables, and label chips wrap or scroll inside `overflow-x-auto` containers with `min-w-0` grid children.

---

## 5. Motion Choreography & Restraint

| Token                                 | Value                              | Role                                                                               |
| :------------------------------------ | :--------------------------------- | :--------------------------------------------------------------------------------- |
| `--gfn-dur-fast` + `--gfn-ease-snap`  | `100ms cubic-bezier(0.2, 0, 0, 1)` | Toolbar buttons, time-range toggles, series legend switches                        |
| `--gfn-dur-panel` + `--gfn-ease-snap` | `160ms cubic-bezier(0.2, 0, 0, 1)` | Panel reveal (`.gfn-panel-in`), focus ring, gauge threshold color shift            |
| `--gfn-dur-chart` + `--gfn-ease-snap` | `240ms cubic-bezier(0.2, 0, 0, 1)` | Semi-circle threshold gauge arc stroke-dashoffset interpolation (`.gfn-gauge-arc`) |

All transitions and keyframes (`gfn-panel-in`, `gfn-pulse-live`, `gfn-spin`, `gfn-shimmer`) collapse cleanly under `@media (prefers-reduced-motion: reduce)`.

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **NEVER** bloat telemetry panels with `16px–32px` marketing card corners or heavy neon blur glows — keep corners sharp at `2px–4px` with clean 1px `--gfn-border` framing.
- **NEVER** render bright `#ff9830` text on light `#ffffff` or `#f4f5f5` surfaces — always use `--gfn-flame-ink` (`#9e3b00`).
- **NEVER** draw unlabeled charts without Y-axis grid context, units, or interactive series legends.
- **NEVER** omit `aria-invalid`, `role="alert"`, or keyboard `:focus-visible` rings on PromQL editors, data source URL forms, or alert controls.
- **NEVER** copy proprietary Grafana swirl logos or trademarks — always use clean-room `SignalBoardMark` geometry.
