# Elastic EUI Observability UI — AI Coding Skill (`elastic-eui`)

Use this skill to build high-density observability consoles, log explorers, APM service catalogs, and alerting forms grounded in **Elastic UI Framework (EUI)**: crisp `#f7f8fc` canvas with `#ffffff` `6px` panels (dark `#141519` / `#1d1e24`), signature Elastic Blue (`#006bb4` / `#36a2ef`), Elastic Mint (`#017d73` / `#54b399`), and Elastic Pink (`#d36086` / `#f04e98`), live KQL query filter pills, SVG log histograms, and expandable JSON trace drawers.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before implementing UI code. Reference these semantic CSS variables instead of raw hex literals:

| Role                      | CSS Token (`tokens.css`)                                                    | Light (`:root`, Default)          | Dark (`.dark`)                    |
| :------------------------ | :-------------------------------------------------------------------------- | :-------------------------------- | :-------------------------------- |
| Page Canvas               | `--eui-bg-canvas` / `--eui-bg`                                              | `#f7f8fc`                         | `#141519`                         |
| Compact 6px Panel         | `--eui-bg-panel`                                                            | `#ffffff`                         | `#1d1e24`                         |
| Subtle Header / Pill      | `--eui-bg-subtle`                                                           | `#eff2f8`                         | `#252730`                         |
| JSON Trace Code Well      | `--eui-bg-code`                                                             | `#f5f7fb`                         | `#16171d`                         |
| Elastic Blue CTA / Ink    | `--eui-blue` / `--eui-ink-on-blue`                                          | `#006bb4` / `#ffffff`             | `#36a2ef` / `#09131c`             |
| Elastic Mint / Pink       | `--eui-mint` / `--eui-pink`                                                 | `#017d73` / `#d36086`             | `#54b399` / `#f04e98`             |
| Warning / Danger          | `--eui-amber` / `--eui-danger`                                              | `#c88a04` / `#bd271e`             | `#f5a700` / `#f86b63`             |
| Ink Hierarchy (1 / 2 / 3) | `--eui-ink` / `--eui-ink-secondary` / `--eui-ink-muted`                     | `#1a1c21` / `#424957` / `#5a6375` | `#dfe5ef` / `#b5becd` / `#98a2b3` |
| Borders                   | `--eui-border` / `--eui-border-strong`                                      | `#d3dae6` / `#b6c2d6`             | `#343741` / `#494e5c`             |
| Radii                     | `--eui-radius-sm` / `--eui-radius-md` / `--eui-radius-lg`                   | `4px` / `6px` / `8px`             | same                              |
| Motion                    | `--eui-dur-fast` (`120ms`), `--eui-dur-drawer` (`180ms`), `--eui-ease-snap` | `cubic-bezier(0.2, 0, 0, 1)`      | same                              |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                      | Read first                       | Key primitives & interaction patterns                                                                                                                                                                                                 |
| :---------------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Telemetry panels, KQL pills, 7-state fields & buttons | `primitives.tsx`                 | `<EuiButton variant="primary \| secondary \| ghost \| danger" loading>`, `<EuiPanel>`, `<EuiBadge tone="blue \| mint \| pink \| amber \| danger \| neutral">`, `<EuiKqlPill>`, `<EuiTextField error>`, `<EuiSwitch>`, `<EuiSkeleton>` |
| APM platform overview & SLO sparkline                 | `examples/landing.tsx`           | High-density observability hero, multi-series SVG request/error chart, live KQL shortcut bar, and cluster health KPIs                                                                                                                 |
| Service & index catalog with empty-state recovery     | `examples/workspace.tsx`         | Dense searchable service table, severity filter tabs, latency bars, and zero-match recovery banner                                                                                                                                    |
| KQL log explorer, histogram & JSON trace drawer       | `examples/content-or-chat.tsx`   | Live KQL search bar with syntax filter pills (`status:500 AND service:checkout`), clickable stacked SVG time-series log histogram, and expandable JSON trace drawer                                                                   |
| Alert rule validation & ingest token settings         | `examples/auth-and-settings.tsx` | Validated alert threshold and ingest token form (`aria-invalid` + `role="alert"`), retention switches, and cluster verification                                                                                                       |

---

## Step 3: 7-State Interactive Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every button, KQL pill, histogram bucket button, switch, and input MUST display a clear focus outline via `.eui-focus-ring` or `.eui-input-shell` bound to `--eui-border-focus` and `--eui-shadow-focus`.
2. **Loading & Query Execution**: Show `<EuiButton loading>` (embedded `<EuiSpinner>`) during KQL refreshes or alert rule tests, and `<EuiSkeleton>` for loading rows.
3. **Inline Validation Errors**: Validate alert thresholds, webhook URLs, and token names inline; set `aria-invalid="true"`, `.eui-input-error`, and a `role="alert"` message in `--eui-danger-ink`.
4. **Disabled & Empty Recovery**: Clearly dim disabled buttons (`opacity-45`) and present a clean empty-state card with a one-click reset CTA whenever KQL filters yield zero hits.
5. **Reduced Motion**: Respect `@media (prefers-reduced-motion: reduce)` across `.eui-btn-motion`, `.eui-drawer-in`, `.eui-pulse-live`, `.eui-spinner`, and `.eui-skeleton`.

---

## Step 4: Do / Don't TSX Anti-Examples

- **DO** use compact `6px` panels, `--eui-blue` primary buttons with `--eui-ink-on-blue`, and monospace KQL pills:
  ```tsx
  <EuiPanel className="p-4">
    <EuiKqlPill field="status" value="500" tone="pink" />
    <EuiButton variant="primary">Refresh Query</EuiButton>
  </EuiPanel>
  ```
- **DON'T** use bloated marketing radii or illegible white text on bright sky blue in dark mode:
  ```tsx
  {
    /* BAD: oversized radius and hardcoded contrast bug */
  }
  <div className="rounded-[28px] bg-[#36a2ef] p-8 text-white">Logs</div>;
  ```
- **DO** apply `.eui-tabular` and `--eui-font-mono` to every timestamp, trace ID, HTTP status, and metric column.
- **DON'T** dump unformatted single-line JSON strings into table cells—open structured trace payloads inside an expandable drawer panel.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's existing router, query state, observability SDK, and TypeScript models.
- Load `Inter`, `JetBrains Mono`, and `Noto Sans SC` from the URLs declared in `brand.json`.
- Keep all brand marks clean-room (`MetricPulseMark` or host brand emblem — zero Elastic logos or trademarks).
- Verify both Light (`:root`) and Dark (`.dark`) themes, `390px` mobile horizontal safety (`min-w-0` + `overflow-x-auto` on tables/JSON), keyboard focus, and form validation errors before finishing.
