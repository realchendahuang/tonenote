# Datadog Ops & APM Observability — AI Coding Skill (`datadog-ops`)

Use this skill to build high-density full-stack observability platforms, distributed-trace APM flamegraph consoles, SLO error-budget burn-rate monitors, live log-tailing studios, and Agent API key governance screens grounded in **Datadog Ops & APM Observability** (`datadoghq.com`, `datadoghq.com/product/apm/`, `docs.datadoghq.com`) visual grammar: signature **Observability Violet** (`#632ca6` Light AAA / `#b388ff` Dark AAA), technical slate daylight canvases (`#f5f6fa` / `#ffffff`) paired with crisp on-call nocturnal dark surfaces (`#0e1017` / `#161924`), four-lane trace flamegraph bars, SVG SLO burn-rate arc gauges, and structured tag-query studios.

---

## Step 1: Read the Design Foundation & Token Map

Inspect `DESIGN.md` and `tokens.css` before implementing any screen. Bind every panel surface, flamegraph bar, SLO burn gauge, severity badge, and query bar strictly to `--ddg-*` CSS variables so Light (`:root`, default) and On-Call Dark (`.dark`) polarities remain verified WCAG 2.1 AA (`>= 5.28:1`):

| Role                         | CSS Token (`tokens.css`)                                                       | Light (`:root`, Default)                         | Dark (`.dark`, On-Call)                             |
| :--------------------------- | :----------------------------------------------------------------------------- | :----------------------------------------------- | :-------------------------------------------------- |
| Telemetry Canvas / Panel     | `--ddg-bg` / `--ddg-surface`                                                   | `#f5f6fa` / `#ffffff`                            | `#0e1017` / `#161924`                               |
| Elevated / Hover / Inset     | `--ddg-surface-elevated` / `--ddg-surface-hover` / `--ddg-surface-inset`       | `#edf0f7` / `#e2e6f0` / `#eef0f6`                | `#1f2433` / `#282e40` / `#0a0c12`                   |
| Telemetry Ink Hierarchy      | `--ddg-ink` / `--ddg-ink-secondary` / `--ddg-ink-muted`                        | `#14161f` / `#373c4d` / `#52586b`                | `#f2f4fa` / `#ccd2e3` / `#a4adc4`                   |
| Observability Violet Primary | `--ddg-primary` / `--ddg-ink-on-primary` / `--ddg-primary-ink`                 | `#632ca6` / `#ffffff` / `#4d1e88`                | `#b388ff` / `#120826` / `#ceb0ff`                   |
| Solid Ops Ink Action         | `--ddg-ink-btn-bg` / `--ddg-ink-btn-hover` / `--ddg-ink-btn-fg`                | `#1a1d2b` / `#2d3247` / `#ffffff`                | `#f2f4fa` / `#d8ddeb` / `#0e1017`                   |
| SLO & Log Severity Semantics | `--ddg-ok` / `--ddg-warn` / `--ddg-danger`                                     | `#117a4d` / `#9a5400` / `#c62828`                | `#4cd495` / `#f5b841` / `#ff6b6b`                   |
| 4-Lane Trace Flamegraph Hues | `--ddg-span-http` / `--ddg-span-db` / `--ddg-span-cache` / `--ddg-span-worker` | `#632ca6` / `#0f766e` / `#1d5fa8` / `#9a5400`    | `#b388ff` / `#4fd1c5` / `#6cb4ff` / `#f5b841`       |
| Panel Frames & Chart Grid    | `--ddg-border` / `--ddg-border-strong` / `--ddg-chart-grid`                    | `#d8dde8` / `#9aa3b8` / `rgba(20, 22, 31, 0.12)` | `#2a3042` / `#4e5873` / `rgba(242, 244, 250, 0.14)` |
| Compact Ops Control Geometry | `--ddg-control-h-sm` / `--ddg-control-h` / `--ddg-radius-sm`                   | `28px` / `34px` / `4px`                          | same                                                |
| Telemetry Typography Stacks  | `--ddg-font-display` / `--ddg-font-sans` / `--ddg-font-mono`                   | `Plus Jakarta Sans` + `Inter` + `JetBrains Mono` | same                                                |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                           | Read first                       | Key primitives & interaction patterns                                                                                                                                                                                                                                           |
| :--------------------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Observability Violet buttons, flamegraph bars, SLO gauges  | `primitives.tsx`                 | `<HoundTraceMark>`, `<DdgButton variant="default \| primary \| ink \| ok \| danger \| ghost" loading>`, `<DdgBadge tone="violet \| ok \| warn \| danger \| db \| cache \| neutral">`, `<DdgFlamegraphBar>`, `<DdgSloBurnGauge>`, `<DdgQueryInput>`, `<DdgSwitch>`, `<DdgAlert>` |
| Full-stack observability platform hero & host calculator   | `examples/landing.tsx`           | Unified APM / Logs / Infra / SLO telemetry lens switcher, interactive distributed trace flamegraph preview, fleet host-count pricing/ingestion simulator, and four-pillar architecture grid                                                                                     |
| Signature APM distributed-trace flamegraph & SLO burn desk | `examples/workspace.tsx`         | Multi-row clickable `<DdgFlamegraphBar>` waterfall across HTTP/DB/Cache/Worker lanes, span latency & SQL tag inspector, dual `<DdgSloBurnGauge>` burn-rate monitors (1h/6h/24h windows), env/time selectors, and service latency table                                          |
| Facet-filtered live log tail & structured metric studio    | `examples/content-or-chat.tsx`   | Structured tag query input (`service:checkout-api status:error`), live-tail stream pause/resume, severity facet checkboxes (`ERROR`/`WARN`/`INFO`), expandable JSON payload frame inspector, and on-call notebook notes                                                         |
| Agent API key validation & monitor alert routing controls  | `examples/auth-and-settings.tsx` | Validated Agent API Key & App Key form (`aria-invalid` + `role="alert"`), SLO burn-rate & PII-scrubbing switches, log index retention selector (`7d`/`15d`/`30d`), and ingestion quota breakdown table                                                                          |

---

## Step 3: 7-State Interactive Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every button, flamegraph span bar, severity facet chip, time-window button, switch, and query input MUST apply `.ddg-focus` (`--ddg-shadow-focus`: `2px` background cutout + `4px` violet ring) so on-call engineers can triage entirely via keyboard without layout shift.
2. **Loading & Live Stream States**: Use `<DdgButton loading>` (rendering `<DdgSpinner>` with `aria-busy="true"`) during live query execution, monitor mute calls, or API key rotation, and `<DdgSkeleton>` while hydrating trace flamegraphs or metric histograms.
3. **Inline Validation Errors**: Invalid metric query syntax, malformed API key prefixes, or empty service tags MUST apply `.ddg-input-error`, `aria-invalid="true"`, and a `role="alert"` message inked in `--ddg-danger-ink`.
4. **Disabled & Empty States**: Disabled actions render at `opacity-45` with `cursor-not-allowed`; when log-tail queries match zero events, display a clean structured empty panel with a one-click Reset Query Facets button.
5. **Reduced Motion**: Collapse `.ddg-ctrl`, `.ddg-input-shell`, `.ddg-panel-in`, `.ddg-live-dot`, `.ddg-spinner`, and `.ddg-skeleton` to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't TSX Anti-Examples

- **DO** bind solid Observability Violet buttons and flamegraph bars to semantic paired ink tokens (`--ddg-primary` + `--ddg-ink-on-primary`, `--ddg-span-db` + `--ddg-ink-on-span-db`) and lock all durations and timestamps to `--ddg-font-mono` + `.ddg-tabular`:
  ```tsx
  <div
    style={{
      backgroundColor: "var(--ddg-surface-card)",
      borderColor: "var(--ddg-border)",
      borderRadius: "var(--ddg-radius-sm)",
    }}
    className="min-w-0 border p-3"
  >
    <DdgFlamegraphBar
      lane="http"
      label="POST /v2/checkout"
      durationMs={142.8}
      offsetPct={0}
      widthPct={100}
    />
    <DdgButton variant="primary" size="sm">
      Run Query
    </DdgButton>
  </div>
  ```
- **DON'T** put white text on Dark Mode `#b388ff` (`2.61:1` fails WCAG AA!), borrow Grafana's flame-orange dark shell, or imitate Sentry's persistent `#362d59` plum sidebar:
  ```tsx
  {
    /* BAD: fails dark contrast and mixes Grafana/Sentry visual grammars */
  }
  <div className="bg-[#111217] text-[#ff9830]">
    <button className="bg-[#b388ff] text-white">Query</button>
  </div>;
  ```
  Always pair `--ddg-primary` with `--ddg-ink-on-primary` (`8.60:1` Light / `7.24:1` Dark) and keep surfaces strictly within the `--ddg-bg` / `--ddg-surface` / `--ddg-surface-elevated` technical slate ladder.
- **DO** wrap every multi-column service latency table, log stream grid, and quota breakdown inside `overflow-x-auto` with `min-w-0` parent containers for `390px` viewport safety.
- **DON'T** reference Datadog trademarks, dog mascot icons, or proprietary fonts — author strictly inside clean-room **HoundTrace Telemetry**.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's OpenTelemetry OTLP ingest pipelines, distributed trace backends, and SSO/RBAC auth endpoints.
- Load `Plus Jakarta Sans`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` from `fontImportUrls` in `brand.json`.
- Verify both Light (`:root`, default) and On-Call Dark (`.dark`) polarities, `390px` narrow-column safety (`overflow-x-hidden`, `min-w-0`, `overflow-x-auto`), interactive flamegraph span inspection, SLO burn-rate gauges, and `role="alert"` validation prior to shipping.
