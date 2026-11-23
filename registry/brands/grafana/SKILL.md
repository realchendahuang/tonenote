# Grafana Observability UI — AI Coding Skill (`grafana`)

Use this skill to craft NOC dashboards, multi-series Prometheus time-series monitors, semi-circle threshold gauges, PromQL explorers, and alerting configurations grounded in **Grafana Saga / `@grafana/ui`**: deep observability graphite (`#111217` / `#181b1f` / `#22252b`) in Dark Mode and crisp `#f4f5f5` / `#ffffff` in Light Mode, Grafana Flame Orange (`#ff9830` / `#f46800`, AA `#c24d00` light ink), Sky (`#5794f2`), Emerald (`#73bf69`), Crimson (`#f2495c`), and sharp `2px–4px` dense telemetry panel cards.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before implementing UI code. Consume these semantic CSS tokens instead of hardcoding raw hex values:

| Role                      | CSS Token (`tokens.css`)                                                   | Dark (`.dark`, Default)                          | Light (`:root`)                               |
| :------------------------ | :------------------------------------------------------------------------- | :----------------------------------------------- | :-------------------------------------------- |
| Deep Canvas               | `--gfn-bg-canvas` / `--gfn-bg`                                             | `#111217`                                        | `#f4f5f5`                                     |
| Sharp Telemetry Panel     | `--gfn-bg-panel`                                                           | `#181b1f`                                        | `#ffffff`                                     |
| Interactive / Code Well   | `--gfn-bg-subtle` / `--gfn-bg-code`                                        | `#22252b` / `#14161b`                            | `#ebedf0` / `#f7f8fa`                         |
| Flame Orange Accent       | `--gfn-flame` / `--gfn-flame-ink` / `--gfn-ink-on-flame`                   | `#ff9830` / `#ff9830` / `#111217`                | `#f46800` / `#c24d00` / `#ffffff`             |
| Telemetry Sky Primary     | `--gfn-sky` / `--gfn-sky-ink` / `--gfn-ink-on-sky`                         | `#5794f2` / `#80b3ff` / `#111217`                | `#3274d9` / `#1f60c4` / `#ffffff`             |
| Health / Warn / Alert     | `--gfn-emerald` / `--gfn-amber` / `--gfn-crimson`                          | `#73bf69` / `#fade2a` / `#f2495c`                | `#37872d` / `#d97706` / `#c4162a`             |
| Ink Hierarchy (1 / 2 / 3) | `--gfn-ink` / `--gfn-ink-secondary` / `--gfn-ink-muted`                    | `#ccccdc` / `#a4a9b8` / `#828899`                | `#181b1f` / `#464c54` / `#606770`             |
| Borders & Grid Axes       | `--gfn-border` / `--gfn-border-strong` / `--gfn-grid-line`                 | `#2c3235` / `#3e454d` / `rgba(204,204,220,0.08)` | `#dce1e7` / `#c0c7d0` / `rgba(24,27,31,0.08)` |
| Sharp Radii               | `--gfn-radius-xs` / `--gfn-radius-sm` / `--gfn-radius-md`                  | `2px` / `2px` / `4px`                            | same                                          |
| Motion                    | `--gfn-dur-fast` (`100ms`), `--gfn-dur-panel` (`160ms`), `--gfn-ease-snap` | `cubic-bezier(0.2, 0, 0, 1)`                     | same                                          |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                      | Read first                       | Key primitives & interaction patterns                                                                                                                                                                             |
| :---------------------------------------------------- | :------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dense panels, gauges, time-series SVG, 7-state fields | `primitives.tsx`                 | `<GfnButton variant="primary \| flame \| secondary \| ghost \| danger" loading>`, `<GfnPanel>`, `<GfnThresholdGauge>`, `<GfnTimeSeriesSvg>`, `<GfnBadge>`, `<GfnTextField error>`, `<GfnSwitch>`, `<GfnSkeleton>` |
| SRE telemetry overview & live window switcher         | `examples/landing.tsx`           | Deep graphite NOC hero, time-range selector (`15m`/`1h`/`6h`/`24h`), multi-series throughput/latency SVG panel, and three semi-circle threshold gauges                                                            |
| Multi-panel cluster dashboard & empty recovery        | `examples/workspace.tsx`         | Template variable selectors (`prod-eu-1`/`prod-us-east`), alert severity filters, dense panel grid, and one-click zero-match recovery banner                                                                      |
| Interactive PromQL query explorer                     | `examples/content-or-chat.tsx`   | Editable PromQL expression bar, preset PromQL chips, async run-query spinner, isolatable multi-series SVG graph, and Prometheus label sample table                                                                |
| Prometheus data source & alerting contact config      | `examples/auth-and-settings.tsx` | Validated HTTPS scrape URL & threshold form (`aria-invalid` + `role="alert"`), TLS/exemplar toggles, and service account credential card                                                                          |

---

## Step 3: 7-State Interactive Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every button, time-range chip, legend series toggle, switch, and PromQL input MUST show a crisp `2px` focus ring using `--gfn-border-focus` and `--gfn-shadow-focus`.
2. **Loading & Query Execution**: Show `<GfnButton loading>` (embedded `<GfnSpinner>`) when executing PromQL queries or testing data sources, and `<GfnSkeleton>` while panel series hydrate.
3. **Inline Validation Errors**: Validate Prometheus scrape URLs (`https://`), scrape intervals, and alert rule names inline with `.gfn-input-error`, `aria-invalid="true"`, and a `role="alert"` message in `--gfn-crimson-ink`.
4. **Disabled & Empty States**: Dim disabled controls cleanly (`opacity-45`) and render a structured empty-state recovery panel with a reset CTA whenever cluster or severity filters return zero panels.
5. **Reduced Motion**: Respect `@media (prefers-reduced-motion: reduce)` across `.gfn-btn-motion`, `.gfn-gauge-arc`, `.gfn-panel-in`, `.gfn-pulse-live`, `.gfn-spinner`, and `.gfn-skeleton`.

---

## Step 4: Do / Don't TSX Anti-Examples

- **DO** wrap charts and gauges inside sharp `2px–4px` `<GfnPanel>` frames and apply `--gfn-flame-ink` (`#c24d00` in Light, `#ff9830` in Dark) for orange text:
  ```tsx
  <GfnPanel
    title="Ingress Latency p99"
    badge={
      <GfnBadge tone="flame" dot>
        PromQL
      </GfnBadge>
    }
  >
    <GfnThresholdGauge value={82} unit="%" label="CPU Saturation" />
  </GfnPanel>
  ```
- **DON'T** inflate dashboard panels into soft `24px` marketing cards or place pale orange `#ff9830` text on white backgrounds:
  ```tsx
  {
    /* BAD: bloated radius and WCAG AA contrast failure on light mode */
  }
  <div className="rounded-3xl bg-white text-[#ff9830] p-8">CPU 82%</div>;
  ```
- **DO** enforce `.gfn-tabular` and `--gfn-font-mono` on every timestamp, metric value, threshold percentage, and PromQL selector.
- **DON'T** omit threshold zones on gauges or render unlabeled lines without an interactive series legend.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's existing router, Prometheus/OpenTelemetry client, dashboard schema, and state layer.
- Load `Inter`, `JetBrains Mono`, and `Noto Sans SC` from the URLs declared in `brand.json`.
- Keep all emblems clean-room (`SignalBoardMark` or host brand emblem — zero Grafana logos or trademarks).
- Verify both Dark (`.dark`, default) and Light (`:root`) modes, `390px` mobile horizontal safety (`min-w-0` + `overflow-x-auto` on tables/PromQL rows), keyboard focus, and form validation errors before shipping.
