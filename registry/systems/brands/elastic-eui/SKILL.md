# Elastic EUI Borealis Observability UI — AI Coding Skill (`elastic-eui`)

Use this skill to craft Elastic Search AI Platform landing pages, Kibana Observability & APM consoles, Discover KQL log explorers, and Stack Management alerting consoles grounded in **Elastic UI Framework (EUI) Borealis**: crisp `#f7f8fc` / `#ffffff` / `#eff2f8` light and `#141519` / `#1d1e24` / `#252730` dark `6px` panels, Borealis Blue (`#0b64dd` / `#489bff`), Pink (`#bc1e70`), Teal (`#008b87`), Success (`#008a5e`), Warning (`#facb3d`), and Danger (`#c61e25`), Kibana breadcrumb chrome, interactive KQL/ES|QL bars, Lens SVG histograms, and APM trace waterfalls.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before implementing UI code. Reference these semantic CSS variables instead of hardcoding hex literals:

| Role                      | CSS Token (`tokens.css`)                                                         | Light (`:root`, Default)                      | Dark (`.dark`)                                |
| :------------------------ | :------------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- |
| Page Canvas & Panel       | `--eui-bg` / `--eui-bg-canvas` / `--eui-bg-panel`                                | `#f7f8fc` / `#ffffff`                         | `#141519` / `#1d1e24`                         |
| Subtle Well & Code Well   | `--eui-bg-subtle` / `--eui-bg-code`                                              | `#eff2f8` / `#f4f6fa`                         | `#252730` / `#17181e`                         |
| Kibana Header & Rail      | `--eui-chrome-bg` / `--eui-rail-bg`                                              | `#ffffff` / `#f4f6fb`                         | `#181920` / `#181920`                         |
| Borealis Primary & On-Ink | `--eui-primary` / `--eui-primary-ink` / `--eui-ink-on-primary`                   | `#0b64dd` / `#0952b8` / `#ffffff`             | `#489bff` / `#7cb7ff` / `#071324`             |
| Borealis Pink & Teal      | `--eui-accent` / `--eui-teal`                                                    | `#bc1e70` / `#008b87`                         | `#f04e98` / `#2cb8b3`                         |
| Success, Warning & Danger | `--eui-success` / `--eui-warning` (`--eui-ink-on-warning`) / `--eui-danger`      | `#008a5e` / `#facb3d` (`#1a1400`) / `#c61e25` | `#34c38f` / `#facb3d` (`#1a1400`) / `#f86b63` |
| Ink Hierarchy (1 / 2 / 3) | `--eui-ink` / `--eui-ink-secondary` / `--eui-ink-muted`                          | `#1a1c21` / `#424957` / `#576071`             | `#dfe5ef` / `#b5becd` / `#98a2b3`             |
| Borders & Focus           | `--eui-border` / `--eui-border-strong` / `--eui-border-focus`                    | `#d3dae6` / `#b6c2d6` / `#0b64dd`             | `#343741` / `#494e5c` / `#489bff`             |
| Typography                | `--eui-font-display` / `--eui-font-sans` / `--eui-font-mono`                     | Plus Jakarta Sans / Inter / JetBrains Mono    | same                                          |
| Radii & Motion            | `--eui-radius-sm` (`4px`), `--eui-radius-md` (`6px`), `--eui-dur-fast` (`120ms`) | `cubic-bezier(0.2, 0, 0, 1)`                  | same                                          |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                           | Read first                       | Key primitives & interaction patterns                                                                                                                                            |
| :--------------------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| EUI buttons, callouts, stats, progress, code blocks, tabs  | `primitives.tsx`                 | `<EuiButton>`, `<EuiButtonEmpty>`, `<EuiBadge>`, `<EuiHealth>`, `<EuiCallOut>`, `<EuiHeaderBar>`, `<EuiKqlPill>`, `<EuiStat>`, `<EuiProgress>`, `<EuiCodeBlock>`, `<EuiTabs>`    |
| Elastic Search AI Platform landing & ES\|QL switcher       | `examples/landing.tsx`           | EUI header nav, display `<h1>` hero, live ES\|QL/KQL workload switcher (Logs / APM / Vector / SIEM), interactive Lens SVG histogram & latency chart, architecture strip & footer |
| Kibana Observability & APM Console with trace waterfall    | `examples/workspace.tsx`         | Kibana header + collapsible left nav rail + breadcrumb bar + time picker (`15m/1h/24h`) + Lens request/error histogram + APM distributed trace waterfall + service table         |
| Kibana Discover KQL builder & Table/JSON document explorer | `examples/content-or-chat.tsx`   | Kibana breadcrumb chrome, interactive KQL query bar & field filter pills, SVG time-bucket histogram, field statistics sidebar, and Table/JSON expandable log inspector           |
| Kibana Stack Management alerting, SLOs & Fleet API keys    | `examples/auth-and-settings.tsx` | Tabbed Kibana settings shell, validated alert rule & SLO editor, Fleet ingest API key generator/revoker, dismissible Kibana toast notification, and EUI switches                 |

---

## Step 3: 7-State Interactive Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every button, tab, KQL pill, histogram bucket, switch, and input MUST expose `.eui-focus-ring` or `.eui-input-shell` bound to `--eui-border-focus` and `--eui-shadow-focus`.
2. **Loading & Query Refresh**: Display `<EuiButton loading>` (`<EuiSpinner>` + `aria-busy`) while executing KQL refreshes or saving alert rules, and `<EuiSkeleton>` for pending rows.
3. **Inline Validation Errors**: Invalid fields set `aria-invalid="true"`, `.eui-input-error`, and a `role="alert"` message in `--eui-danger-ink`.
4. **Disabled & Empty Recovery**: Dim disabled actions (`opacity-45`) and render a clean `<EuiCallOut>` recovery banner when queries match zero rows.
5. **Reduced Motion**: Collapse `.eui-btn-motion`, `.eui-drawer-in`, `.eui-pulse-live`, `.eui-spinner`, and `.eui-skeleton` under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't TSX Anti-Examples

- **DO** use `6px` `EuiPanel` frames, Borealis primary buttons with `--eui-ink-on-primary`, and monospace KQL pills:
  ```tsx
  <EuiPanel className="p-4">
    <EuiKqlPill field="http.response.status_code" value="500" tone="accent" />
    <EuiButton variant="primary">Run Query</EuiButton>
  </EuiPanel>
  ```
- **DON'T** put white text on `#489bff` in dark mode or `#facb3d` warning fills, and never inflate cards to `28px`:
  ```tsx
  {
    /* BAD: low contrast white-on-yellow and non-EUI pill card */
  }
  <div className="rounded-[28px] bg-[#facb3d] p-8 text-white">Warning</div>;
  ```
- **DO** apply `.eui-tabular` and `--eui-font-mono` to timestamps, trace IDs, latency percentiles, and KQL expressions.
- **DON'T** copy SSPL/Elastic-2.0 upstream files or trademarks — keep `BorealisPulseMark` and clean-room strokes throughout.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's existing router, query state, observability SDK, and TypeScript models.
- Load `Plus Jakarta Sans`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` via the URL in `pack.json`.
- Verify both Light (`:root`) and Dark (`.dark`) modes, narrow viewport horizontal safety (`min-w-0` + `overflow-x-auto` on tables/JSON), keyboard focus, and inline form errors before shipping.
