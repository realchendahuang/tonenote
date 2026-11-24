# DESIGN.md — Elastic EUI Borealis Design System (Kibana & Search AI Spec)

> Unofficial **100% clean-room** MIT study inspired by the **Elastic UI Framework (EUI) Borealis** theme (`eui.elastic.co`, `github.com/elastic/eui`, `@elastic/eui`) and **Kibana Observability & Discover**. Captures crisp `#f7f8fc` / `#ffffff` / `#eff2f8` light and `#141519` / `#1d1e24` / `#252730` dark high-density surfaces, `6px` `EuiPanel` geometry, the Borealis Blue (`#0b64dd` / `#489bff`), Pink (`#bc1e70` / `#f04e98`), Teal (`#008b87` / `#2cb8b3`), Success (`#008a5e`), Warning (`#facb3d`), and Danger (`#c61e25`) color system, Kibana header breadcrumbs + collapsible navigation rail, interactive KQL & ES|QL builders, Lens SVG histograms, and APM distributed trace waterfalls. Zero upstream `SSPL-1.0 / Elastic-2.0` source files or Elastic brand logos copied.

---

## 1. Philosophy & Visual Thesis: High-Density Telemetry Under Incident Load

When a site reliability engineer triages an elevated checkout 5xx spike across 12 Elasticsearch nodes, decorative padding, giant rounded marketing cards, and ambiguous status colors slow down root-cause isolation. Elastic EUI Borealis optimizes for **signal-to-chrome ratio, scannable tabular density, and fast query pivoting**:

1. **Crisp Layered 6px Panels (`#f7f8fc` → `#ffffff` → `#eff2f8`, Dark `#141519` → `#1d1e24` → `#252730`)**: Pure white `6px` `EuiPanel` containers rest on a subtle cool canvas separated by crisp `1px` structural borders (`--eui-border`) and understated `--eui-shadow-panel` elevation. In dark mode, obsidian-slate `#141519` frames `#1d1e24` panels without pure-black harshness.
2. **Borealis Semantic Signal Architecture**:
   - **Borealis Blue (`--eui-primary`)**: `#0b64dd` in light mode (`#ffffff` ink) and `#489bff` in dark mode (paired with `#071324` deep ink for high legibility!) drives primary query execution, selected KQL pills, active tabs, and focus halos.
   - **Borealis Pink (`--eui-accent`)**: `#bc1e70` light / `#f04e98` dark distinguishes 5xx error spikes, trace fault markers, and SIEM anomalies without blurring into destructive validation crimson (`--eui-danger`).
   - **Borealis Teal (`--eui-teal`)**: `#008b87` light / `#2cb8b3` dark anchors secondary chart series, vector-search metrics, and distributed APM spans.
   - **Success Green (`--eui-success`)**: `#008a5e` light / `#34c38f` dark marks healthy shards, passing SLOs, and 2xx throughput.
   - **Warning Gold (`--eui-warning`)**: `#facb3d` paired strictly with `#1a1400` dark ink on filled badges/bars and `#7e5200` (`--eui-warning-ink`) for text on light cards.
   - **Critical Danger (`--eui-danger`)**: `#c61e25` light / `#f86b63` dark governs firing alerts, destructive actions, and inline form validation errors.
3. **Kibana Application Chrome**: Operational consoles consistently pair a compact `48px` top header bar (`--eui-chrome-bg`) carrying clickable breadcrumb trails (`Observability / APM / Services`) and a Quick Time Picker (`Last 15m / 1h / 24h`) with a collapsible left navigation rail (`--eui-rail-bg`).
4. **Query-First Exploration**: KQL filter pills (`service.name:checkout`, `http.response.status_code:500`) and ES|QL piped queries (`FROM logs-* | STATS ...`) live directly above interactive Lens SVG histograms so engineers move from aggregate spikes to individual JSON documents in two clicks.

---

## 2. Exact Borealis Color Architecture (`:root` Light + `.dark` Obsidian Slate)

All tokens map symmetrically across EUI Borealis Light (`:root`, default) and Dark (`.dark`):

| Semantic Role                  | CSS Token (`tokens.css`)                                | Light Mode (`:root`, Default)         | Dark Mode (`.dark`)                    | Console Application                                                                  |
| :----------------------------- | :------------------------------------------------------ | :------------------------------------ | :------------------------------------- | :----------------------------------------------------------------------------------- |
| **Page Canvas**                | `--eui-bg` / `--eui-bg-canvas`                          | `#f7f8fc`                             | `#141519`                              | Root Kibana & platform backdrop                                                      |
| **Compact 6px Panel**          | `--eui-bg-panel`                                        | `#ffffff`                             | `#1d1e24`                              | Histograms, APM cards, data grids, trace drawers                                     |
| **Subtle Well / Table Header** | `--eui-bg-subtle`                                       | `#eff2f8`                             | `#252730`                              | Table headers, stat tiles, inactive pills, skeletons                                 |
| **Interactive Hover**          | `--eui-bg-hover`                                        | `#e5ebf5`                             | `#2e313d`                              | Active row hover washes and ghost hover states                                       |
| **Code & JSON Well**           | `--eui-bg-code`                                         | `#f4f6fa`                             | `#17181e`                              | KQL input wells, ES                                                                  | QL snippets, JSON document viewers |
| **Kibana Header & Rail**       | `--eui-chrome-bg` / `--eui-rail-bg`                     | `#ffffff` / `#f4f6fb`                 | `#181920` / `#181920`                  | Top breadcrumb header bar and collapsible left nav rail                              |
| **Borealis Primary Blue**      | `--eui-primary` / `--eui-primary-hover`                 | `#0b64dd` / `#084db0`                 | `#489bff` / `#6cb0ff`                  | Primary buttons, active time windows, progress bars                                  |
| **Primary Soft & Ink**         | `--eui-primary-soft` / `--eui-primary-ink`              | `rgba(11, 100, 221, 0.1)` / `#0952b8` | `rgba(72, 155, 255, 0.16)` / `#7cb7ff` | Active tabs, KQL pills (`--eui-ink-on-primary`: `#ffffff` / `#071324`)               |
| **Borealis Accent Pink**       | `--eui-accent` / `--eui-accent-ink`                     | `#bc1e70` / `#9b165b`                 | `#f04e98` / `#ff8cc0`                  | 5xx error spikes, APM error markers (`--eui-accent-soft`, `--eui-ink-on-accent`)     |
| **Borealis Teal**              | `--eui-teal` / `--eui-teal-ink`                         | `#008b87` / `#006b68`                 | `#2cb8b3` / `#67ded9`                  | Secondary telemetry series, span bars (`--eui-teal-soft`, `--eui-ink-on-teal`)       |
| **Success Green**              | `--eui-success` / `--eui-success-ink`                   | `#008a5e` / `#006b49`                 | `#34c38f` / `#66e0b3`                  | Healthy shards, passing SLOs (`--eui-success-soft`)                                  |
| **Warning Gold**               | `--eui-warning` / `--eui-warning-ink`                   | `#facb3d` / `#7e5200`                 | `#facb3d` / `#fdd96b`                  | Latency warnings, 4xx bars (`--eui-warning-soft`, `--eui-ink-on-warning`: `#1a1400`) |
| **Critical Danger**            | `--eui-danger` / `--eui-danger-ink`                     | `#c61e25` / `#a4181e`                 | `#f86b63` / `#ff9a94`                  | Firing alerts, inline validation errors (`--eui-danger-soft`, `--eui-ink-on-danger`) |
| **Content Ink (1 / 2 / 3)**    | `--eui-ink` / `--eui-ink-secondary` / `--eui-ink-muted` | `#1a1c21` / `#424957` / `#576071`     | `#dfe5ef` / `#b5becd` / `#98a2b3`      | Primary values, descriptions, field metadata                                         |
| **Structural Borders**         | `--eui-border` / `--eui-border-strong`                  | `#d3dae6` / `#b6c2d6`                 | `#343741` / `#494e5c`                  | `1px` panel edges, data grid dividers, input outlines                                |
| **Focus & Danger Borders**     | `--eui-border-focus` / `--eui-border-danger`            | `#0b64dd` / `#c61e25`                 | `#489bff` / `#f86b63`                  | Keyboard focus border and invalid input outline                                      |

---

## 3. Typography, Display Hierarchy & Tabular Discipline

Elastic surfaces span Search AI Platform landing pages and ultra-dense Kibana consoles:

- **Display Stack (`--eui-font-display`)**: `"Plus Jakarta Sans", "Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Tight `-0.028em` tracking gives Elastic platform hero headings and dashboard titles crisp geometric clarity.
- **UI & Table Stack (`--eui-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. High x-height keeps `11px–13px` Kibana navigation items, breadcrumbs, and dense table cells legible at a glance.
- **Query & Trace Monospace (`--eui-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Exclusively carries KQL filters, ES|QL queries, timestamps (`14:16:42.819`), HTTP status codes, trace IDs, and structured JSON payloads.
- **Tabular Alignment (`.eui-tabular`)**: Always enforce `.eui-tabular` on `EuiStat` tiles, latency percentiles (`p50 / p95 / p99`), shard counts, and histogram axis labels so numbers align vertically while live streams refresh.

| Type Role                 | Font Token           | Size / Line-Height   | Weight    | Application                                             |
| :------------------------ | :------------------- | :------------------- | :-------- | :------------------------------------------------------ |
| **Platform Hero Display** | `--eui-font-display` | `30px–44px` / `1.08` | `700`     | Search AI Platform landing headline                     |
| **Kibana Page Title**     | `--eui-font-display` | `20px–24px` / `1.2`  | `700`     | APM Services, Discover, and Stack Management `<h1>`     |
| **EuiStat KPI Value**     | `--eui-font-mono`    | `18px–24px` / `1.15` | `700`     | Throughput, Error Rate, SLO Budget, Latency percentiles |
| **Panel Header / Tab**    | `--eui-font-sans`    | `13px–14px` / `1.35` | `600–700` | Panel titles, callout headings, active navigation tabs  |
| **Data Grid Row & Copy**  | `--eui-font-sans`    | `12px–13px` / `1.45` | `400–500` | Service rows, alert summaries, settings labels          |
| **KQL / ES\|QL / JSON**   | `--eui-font-mono`    | `11px–12px` / `1.55` | `400–500` | Query bars, filter pills, trace spans, JSON documents   |

---

## 4. Compact `6px` Panel Radii, Elevation & Kibana Chrome Anatomy

| Token               | Value    | Usage                                                            |
| :------------------ | :------- | :--------------------------------------------------------------- |
| `--eui-radius-xs`   | `4px`    | KQL filter pills, HTTP status badges, inline code tags           |
| `--eui-radius-sm`   | `4px`    | Buttons, text fields, switches, progress tracks, stat wells      |
| `--eui-radius-md`   | `6px`    | Signature `EuiPanel`, Lens chart containers, callouts, data grid |
| `--eui-radius-lg`   | `8px`    | Elevated slide-over drawers, toast notifications, hero frames    |
| `--eui-radius-pill` | `9999px` | Live stream pulse dots, switch thumbs, health indicators         |

- **Elevation Restraint**: Standard panels use `1px solid var(--eui-border)` with `--eui-shadow-panel`; floating inspection drawers and Kibana toast notifications elevate to `--eui-shadow-drawer`.
- **Kibana Breadcrumb & Rail Layout**: Desktop consoles render a flush `48px` top chrome bar (`--eui-chrome-bg`) paired with a `224px` collapsible left rail (`--eui-rail-bg`) grouping `Analytics` (`Discover`, `Dashboard`, `Lens`), `Observability` (`APM`, `Logs`, `SLOs`), and `Management` (`Stack Management`, `Fleet`). On compact viewports, the rail folds behind a single menu button and all tables and JSON blocks stay inside `overflow-x-auto` containers (`min-w-0` on every grid track).

---

## 5. Signature EUI Primitives, 7-State Matrix & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **Brand & Icons**: `BorealisPulseMark` (clean-room geometric telemetry icon), `EuiIcon` (`lucide-react` at `1.75px` stroke width), `EuiSpinner`, `EuiSkeleton`.
- **Buttons & Tabs**: `EuiButton` (`primary`, `secondary`, `danger`, `success`, `empty` / `EuiButtonEmpty`), `EuiTabs` (crisp bottom-indicator navigation strip).
- **Status & Feedback**: `EuiBadge` (`primary`, `accent`, `teal`, `success`, `warning`, `danger`, `neutral`, plus `solid`), `EuiHealth` (dot + label health readout), `EuiCallOut` (left-accented Borealis status callout), `EuiToast` (dismissible Kibana floating notification).
- **Observability Displays**: `EuiPanel`, `EuiStat` (tabular KPI readout), `EuiProgress` (horizontal latency / error-budget bar), `EuiCodeBlock` (ES|QL / KQL / JSON block with copy trigger), `EuiKqlPill` (interactive toggle/remove filter pill), `EuiHeaderBar` (Kibana breadcrumb header chrome).
- **Forms**: `EuiTextField` (with `aria-invalid`, `aria-describedby`, `role="alert"`), `EuiSelect`, `EuiSwitch`.

### 7-State Interactive Boundary Matrix

| Component                     | Default                                                  | Hover                           | Focus-Visible                               | Active / Selected                     | Disabled / Loading / Error                                                          |
| :---------------------------- | :------------------------------------------------------- | :------------------------------ | :------------------------------------------ | :------------------------------------ | :---------------------------------------------------------------------------------- |
| **`EuiButton` (Primary)**     | `--eui-primary` bg, `--eui-ink-on-primary`, `4px` radius | `--eui-primary-hover` (`120ms`) | `--eui-border-focus` + `--eui-shadow-focus` | `translateY(1px)` press snap          | `opacity-45`; `loading` renders `EuiSpinner` + `aria-busy`                          |
| **`EuiButton` (Empty/Ghost)** | Transparent bg, `--eui-primary-ink`                      | `--eui-primary-soft`            | `--eui-shadow-focus`                        | Soft primary press                    | Clean dim without layout shift                                                      |
| **`EuiKqlPill`**              | Soft tone bg, `1px` tone border, monospace `field:value` | Subtle highlight                | `.eui-focus-ring`                           | Active border; disabled strikethrough | Removable `X` button with accessible `aria-label`                                   |
| **`EuiTextField`**            | `--eui-bg-panel` bg, `1px` `--eui-border-strong`         | Subtle border contrast          | `--eui-border-focus` + `--eui-shadow-focus` | Caret active                          | `.eui-input-error` (`--eui-border-danger` + `--eui-shadow-danger`) + `role="alert"` |
| **`EuiTabs`**                 | Bottom border hairline, `--eui-ink-secondary`            | `--eui-ink`                     | `.eui-focus-ring`                           | `2px` bottom `--eui-primary` bar      | Clean keyboard navigation                                                           |

### Motion Choreography

| Token              | Value                        | Role                                                         |
| :----------------- | :--------------------------- | :----------------------------------------------------------- |
| `--eui-dur-fast`   | `120ms`                      | Button press (`translateY(1px)`), KQL pill toggle, row hover |
| `--eui-dur-drawer` | `180ms`                      | JSON trace drawer & toast reveal (`.eui-drawer-in`)          |
| `--eui-dur-chart`  | `260ms`                      | Lens SVG histogram bar height transition                     |
| `--eui-ease-snap`  | `cubic-bezier(0.2, 0, 0, 1)` | Decisive zero-overshoot settle                               |
| `--eui-ease-io`    | `ease-in-out`                | Smooth color & shimmer transitions                           |

All transitions and keyframes (`eui-drawer-in`, `eui-pulse-live`, `eui-spin`, `eui-shimmer`) collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Verification

Every ink, surface, button, warning badge, and dark-mode primary pairing passes **WCAG 2.1 AA (`>= 4.5:1`)** across both `:root` (Light) and `.dark` (Obsidian Slate):

| Pair Checked                                                      | Light Mode Ratio               | Dark Mode Ratio                   | Grade |
| :---------------------------------------------------------------- | :----------------------------- | :-------------------------------- | :---- |
| `--eui-ink` on `--eui-bg`                                         | `16.06:1`                      | `14.41:1`                         | AAA   |
| `--eui-ink` on `--eui-bg-panel`                                   | `17.05:1`                      | `13.13:1`                         | AAA   |
| `--eui-ink-muted` on `--eui-bg`                                   | `5.97:1`                       | `7.08:1`                          | AA+   |
| `--eui-ink-muted` on `--eui-bg-panel`                             | `6.33:1`                       | `6.45:1`                          | AA+   |
| `--eui-ink-on-primary` on `--eui-primary`                         | `5.41:1` (`#fff` on `#0b64dd`) | `6.57:1` (`#071324` on `#489bff`) | AA+   |
| `--eui-primary-ink` on `--eui-bg-panel`                           | `7.21:1` (`#0952b8`)           | `7.97:1` (`#7cb7ff`)              | AAA   |
| `--eui-accent-ink` on `--eui-bg-panel`                            | `7.90:1` (`#9b165b`)           | `6.92:1` (`#ff8cc0`)              | AA+   |
| `--eui-teal-ink` on `--eui-bg-panel`                              | `6.36:1` (`#006b68`)           | `9.23:1` (`#67ded9`)              | AA+   |
| `--eui-success-ink` on `--eui-bg-panel`                           | `6.56:1` (`#006b49`)           | `9.12:1` (`#66e0b3`)              | AA+   |
| `--eui-ink-on-warning` (`#1a1400`) on `--eui-warning` (`#facb3d`) | `11.95:1`                      | `11.95:1`                         | AAA   |
| `--eui-warning-ink` on `--eui-bg-panel`                           | `6.79:1` (`#7e5200`)           | `10.85:1` (`#fdd96b`)             | AA+   |
| `--eui-ink-on-danger` on `--eui-danger`                           | `5.81:1`                       | `6.74:1`                          | AA+   |
| `--eui-danger-ink` on `--eui-bg-panel`                            | `7.70:1` (`#a4181e`)           | `7.30:1` (`#ff9a94`)              | AAA   |

Light-to-dark canvas relative luminance separation is `0.932` (`#f7f8fc` vs `#141519`).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** place white text on dark-mode Borealis Sky (`#489bff`) or Warning Gold (`#facb3d`) fills — always pair them with `--eui-ink-on-primary` (`#071324` in `.dark`) and `--eui-ink-on-warning` (`#1a1400`).
2. **NEVER** inflate EUI panels into `24px–32px` glossy marketing cards or wash dashboards with neon gradients — preserve crisp `6px` (`--eui-radius-md`) panels and subtle `1px` borders.
3. **NEVER** render raw `#facb3d` as small body text on light backgrounds — always route text through `--eui-warning-ink` (`#7e5200`).
4. **NEVER** omit `.eui-tabular` and `--eui-font-mono` on timestamps, trace IDs, HTTP status codes, KQL predicates, or APM span durations.
5. **NEVER** stuff unformatted raw JSON strings inside table cells — present structured documents inside expandable `Table` / `JSON` inspection tabs.
6. **NEVER** copy source code, CSS bundles, or official logos from `elastic/eui` (`SSPL-1.0 / Elastic-2.0`) — keep every line clean-room authored under MIT.
7. **NEVER** drop Kibana breadcrumb navigation or responsive horizontal guards (`overflow-x-auto`, `min-w-0`) across operational consoles.
