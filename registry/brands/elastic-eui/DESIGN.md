# DESIGN.md — Elastic EUI High-Density Observability Design System

> Unofficial clean-room open-source study inspired by the **Elastic UI Framework** (`elastic/eui` and `eui.elastic.co`). Captures crisp `#f7f8fc` / `#ffffff` light and `#141519` / `#1d1e24` dark telemetry panels, compact `6px` radii, the signature Elastic Blue (`#006bb4` / `#36a2ef`), Elastic Mint (`#017d73` / `#54b399`), and Elastic Pink (`#d36086` / `#f04e98`) triad, live KQL query filter bars, SVG log histograms, and expandable JSON trace drawers under the fictional platform **MetricPulse APM** (脉动可观测平台).

---

## 1. Philosophy: High-Density Clarity Under Incident Load

When an on-call engineer investigates a checkout latency spike at 3:00 AM, decorative whitespace and oversized marketing cards slow down root-cause isolation. Elastic EUI optimizes for **rapid visual parsing and dense structured telemetry**:

1. **Crisp Surface Separation**: Light mode places pure white `6px` cards (`#ffffff`) onto a subtle cool mist canvas (`#f7f8fc`) with `#d3dae6` hairlines; dark mode pairs `#1d1e24` panels over `#141519` obsidian slate with `#343741` structural dividers.
2. **Functional Three-Accent Data Grammar**: Elastic Blue (`--eui-blue`) drives primary actions and interactive selection; Elastic Mint (`--eui-mint`) signals healthy throughput and 2xx responses; Elastic Pink (`--eui-pink`) highlights error anomalies and anomalous latency buckets without colliding with standard red alert banners (`--eui-danger`).
3. **Structured Query First**: Filter bars use monospaced KQL syntax pills (`status:500 AND service:checkout`) directly above time-series histograms so operators pivot from overview to raw JSON spans in two clicks.

---

## 2. Exact Color Architecture (`:root` Light + `.dark` Slate)

Every ink and surface pairing meets or exceeds **WCAG AA (`>= 4.5:1`)**:

| Semantic Role                  | CSS Token                                               | Light Mode (`:root`, Default)     | Dark Mode (`.dark`)               | Telemetry Role                                      |
| :----------------------------- | :------------------------------------------------------ | :-------------------------------- | :-------------------------------- | :-------------------------------------------------- |
| **Page Canvas**                | `--eui-bg-canvas` / `--eui-bg`                          | `#f7f8fc`                         | `#141519`                         | Root dashboard backdrop                             |
| **Compact 6px Panel**          | `--eui-bg-panel`                                        | `#ffffff`                         | `#1d1e24`                         | Histograms, KQL bars, service tables, trace drawers |
| **Subtle Well / Table Header** | `--eui-bg-subtle`                                       | `#eff2f8`                         | `#252730`                         | Filter pills, code chips, compact KPI wells         |
| **Row Hover**                  | `--eui-bg-hover`                                        | `#e5ebf5`                         | `#2e313d`                         | Active table row and secondary control hover        |
| **JSON Trace Code Well**       | `--eui-bg-code`                                         | `#f5f7fb`                         | `#16171d`                         | Expandable JSON document & stack trace viewer       |
| **Elastic Blue Primary**       | `--eui-blue` / `--eui-ink-on-blue`                      | `#006bb4` / `#ffffff` (`5.75:1`)  | `#36a2ef` / `#09131c` (`7.1:1`)   | Primary query actions, active buckets, focus rings  |
| **Elastic Mint Healthy**       | `--eui-mint` / `--eui-mint-ink`                         | `#017d73` / `#01665e`             | `#54b399` / `#7fd0ba`             | Healthy SLOs, 2xx request histograms                |
| **Elastic Pink Anomaly**       | `--eui-pink` / `--eui-pink-ink`                         | `#d36086` / `#9f2751`             | `#f04e98` / `#f792c0`             | 5xx error spikes, trace fault markers               |
| **Warning Amber**              | `--eui-amber` / `--eui-amber-ink`                       | `#c88a04` / `#7e5400`             | `#f5a700` / `#fbd36d`             | Degraded latency & 4xx warning bars                 |
| **Critical Danger**            | `--eui-danger` / `--eui-danger-ink`                     | `#bd271e` / `#9e1f17`             | `#f86b63` / `#fca5a0`             | Alert firing states & inline validation errors      |
| **Content Ink (1 / 2 / 3)**    | `--eui-ink` / `--eui-ink-secondary` / `--eui-ink-muted` | `#1a1c21` / `#424957` / `#5a6375` | `#dfe5ef` / `#b5becd` / `#98a2b3` | Primary data, table prose, field metadata           |
| **Structural Borders**         | `--eui-border` / `--eui-border-strong`                  | `#d3dae6` / `#b6c2d6`             | `#343741` / `#494e5c`             | Crisp 1px panel, table, and input dividers          |

---

## 3. Typography & High-Density Tabular Precision

- **UI & Panel Headings (`--eui-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Compact headings (`14px–24px`) with tight `-0.02em` tracking keep vertical chrome minimal so charts stay above the fold.
- **KQL, Trace IDs & JSON (`--eui-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Used strictly for KQL expressions, HTTP codes, timestamps (`14:22:09.418`), latency values (`412 ms`), and JSON document drawers.
- **Tabular Alignment (`.eui-tabular`)**: Every metric tile, table number, bucket count, and timestamp applies `font-variant-numeric: tabular-nums`.

---

## 4. Compact `6px` Panel Radii & Elevation

| Token               | Value    | Usage                                              |
| :------------------ | :------- | :------------------------------------------------- |
| `--eui-radius-xs`   | `4px`    | KQL filter pills, HTTP status tags, inline inputs  |
| `--eui-radius-sm`   | `4px`    | Compact toolbar buttons, switches, code cells      |
| `--eui-radius-md`   | `6px`    | Signature EUI panels, histogram cards, data tables |
| `--eui-radius-lg`   | `8px`    | Top-level drawer frames and modal sheets           |
| `--eui-radius-pill` | `9999px` | Live pulse dots and status count badges            |

---

## 5. Motion Choreography & Incident Restraint

| Token              | Value                        | Role                                                            |
| :----------------- | :--------------------------- | :-------------------------------------------------------------- |
| `--eui-dur-fast`   | `120ms`                      | Filter pill toggle, button press (`translateY(1px)`), row hover |
| `--eui-dur-drawer` | `180ms`                      | Expandable JSON trace drawer reveal (`.eui-drawer-in`)          |
| `--eui-dur-chart`  | `260ms`                      | SVG time-series histogram bar update                            |
| `--eui-ease-snap`  | `cubic-bezier(0.2, 0, 0, 1)` | Crisp zero-overshoot settle                                     |

All motion tokens and keyframes (`eui-drawer-in`, `eui-pulse-live`, `eui-spinner`, `eui-skeleton`) collapse safely under `@media (prefers-reduced-motion: reduce)`.

---

## 6. Signature Observability Components & 7-State Rules

- **7-State Interactive Boundaries**: Every control exposes default, hover, active press, keyboard `:focus-visible` (`--eui-border-focus` + `--eui-shadow-focus`), `loading` (`EuiSpinner` / `EuiSkeleton`), `disabled`, and inline `error` (`aria-invalid="true"`, `.eui-input-error`, and `role="alert"`).
- **KQL Filter Pill Bar (`EuiKqlPill`)**: Renders `field:value` pairs in monospace with one-click toggle/remove controls so users refine log streams cleanly.
- **SVG Time-Series Histogram & JSON Drawer**: Clicking any bar filters logs to that interval; clicking any log row opens a structured JSON trace drawer without losing scroll context.

---

## 7. Anti-Slop Redlines

- **NEVER** inflate observability panels with `24px–32px` marketing radii or floating glassmorphic gradients — keep EUI panels crisp at `6px` (`--eui-radius-md`).
- **NEVER** put white text on light-blue `#36a2ef` in dark mode; always use `--eui-ink-on-blue` (`#09131c` in `.dark`, `#ffffff` in `:root`).
- **NEVER** obscure KQL filters or timestamps with variable-width proportional numerals — always enforce `.eui-tabular` and `--eui-font-mono`.
