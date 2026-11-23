# DESIGN.md — Grafana Observability Design System (SignalBoard Ops Spec)

> Unofficial clean-room open-source study inspired by **Grafana Saga** and **`@grafana/ui`** (`github.com/grafana/grafana`, `developers.grafana.com/ui/`). Grounded in deep observability graphite (`#111217` / `#181b1f` / `#22252b`) for Dark Mode and crisp `#f4f5f5` / `#ffffff` for Light Mode, Grafana Flame Orange (`#ff9830` / `#f46800`, with WCAG AA `#c24d00` light ink), Telemetry Sky (`#5794f2`), Health Emerald (`#73bf69`), and Alert Crimson (`#f2495c`), paired with sharp `2px–4px` dense telemetry panels. All workspace entities (`SignalBoard Ops` / 信标监控台) and metrics are clean-room open-source assets with zero Grafana logos.

---

## 1. Philosophy: Instrument-Grade Signal Over Chrome

Observability dashboards live on NOC wall monitors and on-call laptops at 3:00 AM. Every pixel of interface chrome must recede so anomalous spikes, threshold crossings, and PromQL expressions command instant eye fixation:

1. **Three-Tier Graphite Depth (`#111217` → `#181b1f` → `#22252b`)**: Instead of heavy drop shadows or glossy glassmorphism, Dark Mode separates canvas (`--gfn-bg-canvas`), panel cards (`--gfn-bg-panel`), and code/query wells (`--gfn-bg-subtle` / `--gfn-bg-code`) using calibrated 1px borders (`--gfn-border`) and slight luminance steps.
2. **Sharp `2px–4px` Dense Panel Geometry**: Telemetry panels maximize plot area. Compact headers, `2px` input/chip radii (`--gfn-radius-sm`), and `4px` panel corners (`--gfn-radius-md`) allow tightly tiled multi-panel grids without visual softness or wasted whitespace.
3. **Four-Color Semantic Telemetry Spectrum**: Every plotted series and threshold maps cleanly onto Flame Orange (`--gfn-flame`), Telemetry Sky (`--gfn-sky`), Health Emerald (`--gfn-emerald`), and Alert Crimson (`--gfn-crimson`), with AA-calibrated ink overrides in Light Mode (`--gfn-flame-ink: #c24d00`).

---

## 2. Exact Color Architecture (`.dark` Default + `:root` Light)

| Semantic Role                                                               | Dark Mode (`.dark`, Default)                          | Light Mode (`:root`)                                  | Telemetry Usage                                            |
| :-------------------------------------------------------------------------- | :---------------------------------------------------- | :---------------------------------------------------- | :--------------------------------------------------------- |
| **Canvas Backdrop (`--gfn-bg-canvas`)**                                     | `#111217`                                             | `#f4f5f5`                                             | Root NOC dashboard grid canvas                             |
| **Telemetry Panel (`--gfn-bg-panel`)**                                      | `#181b1f`                                             | `#ffffff`                                             | Time-series charts, threshold gauges, alert tables         |
| **Subtle / Hover Well (`--gfn-bg-subtle`)**                                 | `#22252b`                                             | `#ebedf0`                                             | Time pickers, template variable chips, table headers       |
| **PromQL Code Well (`--gfn-bg-code`)**                                      | `#14161b`                                             | `#f7f8fa`                                             | PromQL editor inputs and label selector cells              |
| **Flame Orange (`--gfn-flame` / `--gfn-flame-ink`)**                        | `#ff9830` / `#ff9830` (`--gfn-ink-on-flame: #111217`) | `#f46800` / `#c24d00` (`--gfn-ink-on-flame: #ffffff`) | Brand highlight, PromQL badges, warning thresholds         |
| **Telemetry Sky (`--gfn-sky` / `--gfn-sky-ink`)**                           | `#5794f2` / `#80b3ff` (`--gfn-ink-on-sky: #111217`)   | `#3274d9` / `#1f60c4` (`--gfn-ink-on-sky: #ffffff`)   | Primary Run Query CTAs, primary series curve, focus rings  |
| **Health Emerald (`--gfn-emerald` / `--gfn-emerald-ink`)**                  | `#73bf69` / `#73bf69`                                 | `#37872d` / `#2a6a22`                                 | Healthy targets, normal threshold band, SLO compliance     |
| **Alert Crimson (`--gfn-crimson` / `--gfn-crimson-ink`)**                   | `#f2495c` / `#ff7383`                                 | `#c4162a` / `#b01224`                                 | Firing alerts, 5xx error spike series, critical thresholds |
| **Warning Amber (`--gfn-amber` / `--gfn-amber-ink`)**                       | `#fade2a` / `#fade2a`                                 | `#d97706` / `#9a5200`                                 | Pending alerts, elevated saturation threshold band         |
| **Ink Hierarchy (`--gfn-ink` / `--gfn-ink-secondary` / `--gfn-ink-muted`)** | `#ccccdc` / `#a4a9b8` / `#828899`                     | `#181b1f` / `#464c54` / `#606770`                     | Panel titles, axis labels, timestamps, muted metadata      |
| **Borders & Gridlines (`--gfn-border` / `--gfn-grid-line`)**                | `#2c3235` / `rgba(204, 204, 220, 0.08)`               | `#dce1e7` / `rgba(24, 27, 31, 0.08)`                  | 1px panel separators and horizontal SVG chart axes         |

### Contrast Guardrails

- **Light Mode Flame Ink**: Never render `#ff9830` directly as small text on `#ffffff` or `#f4f5f5` (only `2.1:1`). Always use `--gfn-flame-ink` (`#c24d00`, `4.7:1+` AA) for Light Mode text and labels, reserving `#f46800` (`--gfn-flame`) for thick strokes, icons, and filled buttons paired with `--gfn-ink-on-flame` (`#ffffff`).
- **Dark Mode Bright Buttons**: Because `#ff9830` and `#5794f2` are luminous in Dark Mode, filled buttons switch `--gfn-ink-on-flame` and `--gfn-ink-on-sky` to deep graphite `#111217` for effortless legibility.

---

## 3. Typography & Numeric Precision

- **UI Stack (`--gfn-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Panel titles stay crisp at `13px–14px` semibold (`600`), leaving room for dense multi-column grids.
- **PromQL & Metrics Stack (`--gfn-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Used for PromQL expressions, metric selectors (`http_requests_total{status="500"}`), RFC3339 timestamps, and scrape intervals.
- **Strict Tabular Alignment (`.gfn-tabular`)**: Every gauge readout, axis tick, p99 latency figure, and firing duration applies `font-variant-numeric: tabular-nums` so streaming refreshes never jitter horizontally.

---

## 4. Sharp Geometry & Visualization Grammar

- `--gfn-radius-xs` / `--gfn-radius-sm`: **`2px`** — buttons, inputs, PromQL chips, time-range segments, alert state tags.
- `--gfn-radius-md`: **`4px`** — primary telemetry panel cards (`GfnPanel`), modals, and validation banners.
- `--gfn-radius-pill`: **`9999px`** — reserved strictly for tiny live heartbeat status dots and toggle switch thumbs.
- **SVG Time-Series Panels (`GfnTimeSeriesSvg`)**: Plot crisp `1.75px` vector polylines with subtle translucent area fills, dashed critical threshold lines, hairline `--gfn-grid-line` axes, interactive time-bucket hover/focus scrubbers, and clickable series legend filters.
- **Semi-Circle Threshold Gauges (`GfnThresholdGauge`)**: Render a `180°` outer threshold band (Emerald → Amber → Crimson) framing a bold inner arc over `--gfn-gauge-track` with a centered tabular readout.

---

## 5. Motion Choreography & Restraint

| Token             | Value                              | Role                                                                               |
| :---------------- | :--------------------------------- | :--------------------------------------------------------------------------------- |
| `--gfn-dur-fast`  | `100ms cubic-bezier(0.2, 0, 0, 1)` | Toolbar buttons, time-range toggles, series legend switches                        |
| `--gfn-dur-panel` | `160ms cubic-bezier(0.2, 0, 0, 1)` | Panel reveal (`.gfn-panel-in`), focus ring, gauge threshold color shift            |
| `--gfn-dur-chart` | `240ms cubic-bezier(0.2, 0, 0, 1)` | Semi-circle threshold gauge arc stroke-dashoffset interpolation (`.gfn-gauge-arc`) |

All transitions and keyframes (`gfn-panel-in`, `gfn-pulse-live`, `gfn-spin`, `gfn-shimmer`) collapse cleanly under `@media (prefers-reduced-motion: reduce)`.

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **NEVER** bloat telemetry panels with `16px–32px` marketing card corners or heavy neon blur glows — keep corners sharp at `2px–4px` with clean 1px `--gfn-border` framing.
- **NEVER** render bright `#ff9830` text on light `#ffffff` or `#f4f5f5` surfaces — always use `--gfn-flame-ink` (`#c24d00`).
- **NEVER** draw unlabeled charts without Y-axis grid context, units, or interactive series legends.
- **NEVER** omit `aria-invalid`, `role="alert"`, or keyboard `:focus-visible` rings on PromQL editors, data source URL forms, or alert controls.
- **NEVER** copy proprietary Grafana swirl logos or trademarks — always use clean-room `SignalBoardMark` geometry.
