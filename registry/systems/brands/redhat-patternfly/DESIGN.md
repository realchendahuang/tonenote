# DESIGN.md — Red Hat PatternFly Hybrid-Cloud Console System

> Unofficial clean-room open-source study normalized from **Red Hat PatternFly v6** (`patternfly/patternfly`, `MIT`). Models both **official Light Mode** (`:root` — `#f2f2f2` cool industrial canvas, `#ffffff` elevated cards and slide-out drawers, `#151515` persistent charcoal masthead, `#0066cc` PatternFly Blue, `#c9190b` crimson status accent) and **official Dark Mode** (`.dark` — `#151515` obsidian canvas, `#1f2226` / `#292d33` layered containers, `#73bcf7` Sky Blue paired with `#11161c` dark ink). All scenarios model the fictional clean-room hybrid-cloud platform _StrataMesh Cloud_ using SIL OFL `Red Hat Display`, `Red Hat Text`, `Red Hat Mono`, and `Noto Sans SC`, with zero proprietary Red Hat or OpenShift trademarks.

---

## 1. Philosophy & Visual Thesis: Industrial Hybrid-Cloud Clarity

Red Hat PatternFly is built for platform engineers, site reliability teams, and Kubernetes cluster operators who live inside dense multi-cluster consoles for hours at a time. Rather than chasing fragile consumer marketing trends or glowing glassmorphism, PatternFly organizes high-density infrastructure workflows through five structural pillars:

1. **Persistent Charcoal Masthead (`--pfy-masthead-bg: #151515`)**: Even in Light Mode, the top `56px` console shell anchors the viewport in industrial charcoal separated by a crisp `3px` crimson brand strip (`--pfy-red-bar: #ee0000`). Operators instantly distinguish global cluster switching, perspective selectors, and RBAC identity from the active workspace canvas below.
2. **Cool Industrial Neutral Layers**: Spatial hierarchy uses calibrated cool grays rather than heavy blur shadows. Light Mode rests cards (`--pfy-surface: #ffffff`) on a cool neutral canvas (`--pfy-bg: #f2f2f2`) with recessed topology wells (`--pfy-surface-inset: #e8eaed`). Dark Mode reverses into monotonically lifted slate layers (`--pfy-bg: #151515` → `--pfy-surface: #1f2226` → `--pfy-surface-alt: #292d33`).
3. **Topology-First Spatial Debugging (`.pfy-topology-grid` & `.pfy-drawer-panel`)**: Kubernetes deployments, gateways, worker pods, and operators are rendered as clickable technical nodes on a dotted engineering canvas. Selecting any workload slides open a structured right-hand Drawer panel displaying live pod counts, CPU/memory telemetry, and operational tabs without navigating away from the graph.
4. **Status Precision Without Color-Only Dependency**: Every operational alert uses a `3px` top semantic accent bar paired with an explicit icon and structured title; every workload state combines semantic pill labels (`--pfy-success-soft`, `--pfy-warning-soft`, `--pfy-danger-soft`, `--pfy-purple-soft`) with clear text labels and tabular counters.
5. **Rational PatternFly v6 Geometry**: Containers step deliberately from `4px` (`--pfy-radius-sm`) on buttons and form inputs to `8px` (`--pfy-radius-md`) on alert/popover frames, `12px` (`--pfy-radius-lg`) on primary cards, and `999px` (`--pfy-radius-pill`) strictly on compact status labels and badge counters.

---

## 2. Color & Surface Hierarchy: Cool Industrial Layers & Dual-Mode Contrast

Every semantic token in `tokens.css` normalizes PatternFly v6's global token taxonomy into the `--pfy-*` namespace and enforces WCAG 2.1 AA (`>= 4.5:1`) across both official Light and Dark polarities.

| Semantic Role                     | Token (`tokens.css`)                                         | Light Mode (`:root`)              | Dark Mode (`.dark`)               | Verified Contrast & Console Usage                                                      |
| :-------------------------------- | :----------------------------------------------------------- | :-------------------------------- | :-------------------------------- | :------------------------------------------------------------------------------------- |
| **Console Canvas**                | `--pfy-bg`                                                   | `#f2f2f2`                         | `#151515`                         | Primary page canvas (`16.31:1` AAA with `--pfy-ink`)                                   |
| **Primary Card / Drawer**         | `--pfy-surface`                                              | `#ffffff`                         | `#1f2226`                         | Cards, workload tables, slide-out drawers (`18.26:1` / `14.26:1`)                      |
| **Alternate / Secondary Surface** | `--pfy-surface-alt`                                          | `#f5f5f5`                         | `#292d33`                         | Table headers, secondary panels, nested drawer strips                                  |
| **Recessed Well / Topology**      | `--pfy-surface-inset`                                        | `#e8eaed`                         | `#191c20`                         | Topology dot-grid canvas, `.pfy-skeleton` bars, CLI code wells                         |
| **Interactive Hover / Selected**  | `--pfy-surface-hover` / `--pfy-surface-selected`             | `#eaecef` / `#e7f1fa`             | `#32373f` / `#162a3d`             | Table row hover washes and active selected nodes/rows                                  |
| **Persistent Masthead Bg**        | `--pfy-masthead-bg` / `--pfy-masthead-surface`               | `#151515` / `#212427`             | `#0f1114` / `#1c2026`             | Global console header bar and cluster switcher pill                                    |
| **Masthead Ink & Muted**          | `--pfy-masthead-ink` / `--pfy-masthead-muted`                | `#f2f2f2` / `#b8bec6`             | `#f2f2f2` / `#b8bec6`             | `16.31:1` / `9.76:1` AAA contrast inside dark header chrome                            |
| **PatternFly Primary Blue**       | `--pfy-blue` / `--pfy-blue-hover`                            | `#0066cc` / `#004d99`             | `#73bcf7` / `#92ccf9`             | Primary CTA fills, active tabs, selected topology node rings                           |
| **Primary Button Ink**            | `--pfy-ink-on-blue`                                          | `#ffffff`                         | `#11161c`                         | **`5.57:1` AA** (Light) / **`8.88:1` AAA** (Dark — never white on `#73bcf7`!)          |
| **Interactive Link & Soft Wash**  | `--pfy-blue-ink` / `--pfy-blue-soft` / `--pfy-blue-soft-ink` | `#0066cc` / `#e7f1fa` / `#004d99` | `#73bcf7` / `#162a3d` / `#92ccf9` | Inline links (`5.57:1` / `7.81:1`) and selected blue chips (`7.28:1` / `8.53:1`)       |
| **Crimson Danger & Brand Bar**    | `--pfy-red` / `--pfy-red-hover` / `--pfy-red-bar`            | `#c9190b` / `#a30000` / `#ee0000` | `#ff7a70` / `#ff9a92` / `#ee0000` | Destructive CTAs (`5.79:1` / `7.19:1` with `--pfy-ink-on-red`) & `3px` masthead stripe |
| **Primary Ink**                   | `--pfy-ink`                                                  | `#151515`                         | `#f2f2f2`                         | Page titles, metric figures, table values (`18.26:1` / `14.26:1` AAA)                  |
| **Secondary Body Ink**            | `--pfy-ink-secondary`                                        | `#444950`                         | `#c7ccd1`                         | Descriptions, drawer copy, runbook prose (`8.10:1` / `8.56:1` AAA)                     |
| **Muted Metadata Ink**            | `--pfy-ink-muted`                                            | `#4f555d`                         | `#a2aab3`                         | Timestamps, namespace tags, helper text (`6.25:1` / `5.89:1` AA)                       |
| **Borders & Focus Ring**          | `--pfy-border` / `--pfy-border-strong` / `--pfy-focus`       | `#d2d6dc` / `#6a7078` / `#0066cc` | `#3b4048` / `#737b86` / `#73bcf7` | Card seams, input underlines, `2px` keyboard focus ring                                |
| **Success Status**                | `--pfy-success` / `--pfy-success-soft` / `--pfy-success-ink` | `#2e7d32` / `#e9f5e8` / `#1e4f18` | `#5ba352` / `#172e19` / `#86e07e` | Ready pods, healthy clusters (`8.55:1` Light / `9.00:1` Dark)                          |
| **Warning Status**                | `--pfy-warning` / `--pfy-warning-soft` / `--pfy-warning-ink` | `#c58c00` / `#fdf7e7` / `#795600` | `#f0ab00` / `#33260c` / `#f5c75d` | Scaling drift, pending rollouts (`6.24:1` Light / `9.28:1` Dark)                       |
| **Danger Status**                 | `--pfy-danger` / `--pfy-danger-soft` / `--pfy-danger-ink`    | `#c9190b` / `#faeae8` / `#a30000` | `#ff7a70` / `#3a1818` / `#ff948c` | CrashLoopBackOff, failed probes (`7.04:1` Light / `7.45:1` Dark)                       |
| **Info Status**                   | `--pfy-info` / `--pfy-info-soft` / `--pfy-info-ink`          | `#0066cc` / `#e7f1fa` / `#004d99` | `#73bcf7` / `#162a3d` / `#92ccf9` | Cluster upgrades, reconciliation notices (`7.28:1` Light / `8.53:1` Dark)              |
| **Operator / Mesh Purple**        | `--pfy-purple` / `--pfy-purple-soft` / `--pfy-purple-ink`    | `#6753ac` / `#f2edfa` / `#4c2c92` | `#b2a3ff` / `#271d3d` / `#c8b0ff` | Service mesh policies & OperatorHub badges (`8.77:1` Light / `8.36:1` Dark)            |

---

## 3. Typography & CJK Discipline: Red Hat Display, Text & Mono

PatternFly pairs three purpose-built open-source SIL OFL Red Hat font families so large cluster metrics, dense operational labels, and monospaced YAML telemetry each carry optimal optical rhythm:

- **Display Stack (`--pfy-font-display`)**: `"Red Hat Display", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif` — reserved for page titles (`24px–32px`), masthead product wordmarks, and KPI headline figures.
- **UI Body Stack (`--pfy-font-sans`)**: `"Red Hat Text", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif` — engineered with slightly wider letterfit and generous counters for `13px–15px` dense tables, form labels, and alert descriptions.
- **Telemetry Mono (`--pfy-font-mono`)**: `"Red Hat Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` — always paired with `.pfy-tabular` (`font-variant-numeric: tabular-nums`) for pod counts (`3 / 3`), CPU millicores (`640m`), memory (`1.42 GiB`), namespaces, and CLI commands.
- **CJK Mixed-Script Safety**: Putting `"PingFang SC"`, `"Noto Sans SC"`, and `"Hiragino Sans GB"` directly after each Latin family prevents Chinese enterprise dashboards from falling back to mismatched serif/Songti fonts. Maintain `1.5–1.65` line-height for Chinese runbook paragraphs and keep uppercase tracking strictly to Latin abbreviations (`RBAC`, `YAML`, `OAuth`).

| Type Role                 | Token                | Size / Line-Height   | Weight    | Console Usage                                                    |
| :------------------------ | :------------------- | :------------------- | :-------- | :--------------------------------------------------------------- |
| **Console Page Title**    | `--pfy-font-display` | `24px–30px` / `1.22` | `600–700` | Cluster overview headings, Drawer title headers                  |
| **KPI Metric Figure**     | `--pfy-font-display` | `26px–34px` / `1.1`  | `700`     | Node counts, pod health ratios (with `.pfy-tabular`)             |
| **Card / Section Header** | `--pfy-font-display` | `16px–18px` / `1.32` | `600`     | Card headers, Operator catalog titles, Alert headings            |
| **Operational Body**      | `--pfy-font-sans`    | `14px` / `1.5`       | `400–500` | Table cells, form labels, troubleshooting guidance               |
| **Metadata / Helper**     | `--pfy-font-sans`    | `12px` / `1.45`      | `400–500` | Namespace tags, timestamps (`--pfy-ink-muted`), field hints      |
| **Telemetry / YAML**      | `--pfy-font-mono`    | `12px–13px` / `1.5`  | `400–500` | Pod hashes, container images, `oc`/`kubectl` diagnostic snippets |

---

## 4. Layout Rhythm, Geometry & 390px Mobile Safety

1. **Structured Console Shell**: Every full-page console begins with the `56px` dark Masthead (`--pfy-masthead-bg`) crowned by a `3px` `--pfy-red-bar` rule, followed by a crisp white/dark Page Header Breadcrumb & Action Bar (`--pfy-surface`, `1px solid var(--pfy-border)`), and a `16px–24px` padded `--pfy-bg` work area.
2. **8px Modular Rhythm**: Align toolbar controls, card padding (`16px–20px`), grid gaps (`16px`), and drawer sections on `4px`/`8px` increments so dense operator panels feel orderly without wasting horizontal monitor space.
3. **Topology Split & Drawer Containment**: On desktop (`lg:`), the topology canvas occupies the primary flex column (`min-w-0 flex-1`) while the slide-out `.pfy-drawer-panel` docks cleanly at `360px–400px` with `--pfy-shadow-drawer` and `1px` left `--pfy-border`. On narrow viewports (`390px`–`540px`), the drawer stacks cleanly below the topology canvas so neither graph nor controls clip horizontally.
4. **390px & 540px Safety Rules**: Apply `overflow-x-hidden` on root scene wrappers, `min-w-0` on every CSS Grid and Flex child, `flex-wrap` on masthead/filter toolbars, and mandatory `overflow-x-auto` containers around every workload, RBAC, and event data table.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- `ClusterHexMark`, `PfyIcon`, `PfyMasthead`, `PfyButton` (`primary | secondary | tertiary | danger`), `PfyLabel` (`blue | green | gold | red | purple | grey`), `PfyAlert` (`info | success | warning | danger`), `PfyTextField`, `PfyTabs`, `PfySwitch`, `PfySpinner`, `PfySkeleton`.

### Interactive 7-State Matrix

| Component                              | Default                                                                   | Hover                                      | Active / Focus-Visible                                            | Disabled / Loading / Error                                                        |
| :------------------------------------- | :------------------------------------------------------------------------ | :----------------------------------------- | :---------------------------------------------------------------- | :-------------------------------------------------------------------------------- |
| **`PfyButton` (Primary)**              | `--pfy-blue` fill, `--pfy-ink-on-blue` ink, `--pfy-radius-sm`             | `--pfy-blue-hover` (`100ms`)               | `--pfy-blue-active`; `2px solid var(--pfy-focus)` (`2px` offset)  | `disabled` (`opacity-50`); `loading` (`aria-busy="true"` + `PfySpinner`)          |
| **`PfyButton` (Secondary / Tertiary)** | Outline `--pfy-blue` or `--pfy-surface` with `--pfy-border`               | `--pfy-blue-soft` or `--pfy-surface-hover` | `.pfy-focus` `2px` ring                                           | Parity disabled & loading states                                                  |
| **`PfyTextField` (`.pfy-input`)**      | `--pfy-surface`, `1px` `--pfy-border`, `2px` bottom `--pfy-border-strong` | Bottom edge shifts to `--pfy-blue`         | Full `--pfy-blue` border + `2px` `--pfy-focus` ring               | `.pfy-input-error` (`--pfy-danger`), `aria-invalid="true"`, inline `role="alert"` |
| **`PfyAlert`**                         | `--pfy-surface` card, `3px` top semantic accent stripe, `1px` border      | Dismiss icon button hover wash             | `.pfy-focus` on action & dismiss buttons                          | Inline expandable details or action link                                          |
| **Topology Node & Drawer**             | Circular/rounded workload badge on `.pfy-topology-grid`                   | Crisp `--pfy-blue` border highlight        | Double ring `--pfy-blue` selection + `.pfy-drawer-panel` slide-in | Live replica scaling & degraded/warning status ring                               |

### Deterministic Motion Tokens

| Token                 | Value                        | Purpose                                                       |
| :-------------------- | :--------------------------- | :------------------------------------------------------------ |
| `--pfy-dur-fast`      | `100ms`                      | Button fills, input bottom borders, tab active indicators     |
| `--pfy-dur-normal`    | `160ms`                      | Table row hover washes, switch slides, filter chips           |
| `--pfy-dur-drawer`    | `220ms`                      | Slide-out topology Drawer reveal (`@keyframes pfy-drawer-in`) |
| `--pfy-ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Monotonic industrial deceleration with zero overshoot         |

All transitions and keyframes (`pfy-drawer-in`, `pfy-topo-dash`, `pfy-spin`, `pfy-skeleton-pulse`) collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background pairing across Light (`:root`) and Dark (`.dark`) modes is audited to exceed **WCAG 2.1 AA (`>= 4.5:1`)** for body text and **`>= 3:1`** for graphical/UI boundaries:

- **Light Mode Verified Ratios**:
  - `--pfy-ink` (`#151515`) on `--pfy-surface` (`#ffffff`) = **`18.26:1`** (AAA) and on `--pfy-bg` (`#f2f2f2`) = **`16.31:1`** (AAA).
  - `--pfy-ink-secondary` (`#444950`) on `--pfy-bg` (`#f2f2f2`) = **`8.10:1`** (AAA); `--pfy-ink-muted` (`#4f555d`) on `--pfy-surface-inset` (`#e8eaed`) = **`6.25:1`** (AA+).
  - `--pfy-ink-on-blue` (`#ffffff`) on `--pfy-blue` (`#0066cc`) = **`5.57:1`** (AA); `--pfy-ink-on-red` (`#ffffff`) on `--pfy-red` (`#c9190b`) = **`5.79:1`** (AA).
  - Status badges: Success `#1e4f18` on `#e9f5e8` (**`8.55:1`**), Warning `#795600` on `#fdf7e7` (**`6.24:1`**), Danger `#a30000` on `#faeae8` (**`7.04:1`**), Info `#004d99` on `#e7f1fa` (**`7.28:1`**), Purple `#4c2c92` on `#f2edfa` (**`8.77:1`**).
- **Dark Mode Polarity Inversion Rule**:
  - Placing `#ffffff` over Dark Mode Sky Blue (`#73bcf7`) drops to `2.1:1` and fails WCAG AA. PatternFly Dark Mode MUST pair `--pfy-blue` (`#73bcf7`) with `--pfy-ink-on-blue` (`#11161c`) for **`8.88:1` AAA** legibility, and pair `--pfy-red` (`#ff7a70`) with `--pfy-ink-on-red` (`#151515`) for **`7.19:1` AAA** legibility.
  - Dark inks: `--pfy-ink` (`#f2f2f2`) on `--pfy-surface` (`#1f2226`) = **`14.26:1`**; `--pfy-ink-secondary` (`#c7ccd1`) on `--pfy-surface-alt` (`#292d33`) = **`8.56:1`**; `--pfy-ink-muted` (`#a2aab3`) on `--pfy-surface-alt` (`#292d33`) = **`5.89:1`**.
  - Dark status badges all exceed **`7.4:1` AAA** (`#86e07e`/`#172e19` = `9.00:1`, `#f5c75d`/`#33260c` = `9.28:1`, `#ff948c`/`#3a1818` = `7.45:1`, `#92ccf9`/`#162a3d` = `8.53:1`, `#c8b0ff`/`#271d3d` = `8.36:1`).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** paint consumer gradients, glowing neon cards, or frosted blur panels over the hybrid-cloud console — keep industrial neutral layers (`--pfy-bg`, `--pfy-surface`, `--pfy-surface-inset`) crisp and flat.
2. **DO NOT** render white text (`#ffffff`) on Dark Mode `--pfy-blue` (`#73bcf7`) or `--pfy-red` (`#ff7a70`) buttons — always consume `--pfy-ink-on-blue` and `--pfy-ink-on-red`.
3. **DO NOT** omit the persistent charcoal Masthead (`--pfy-masthead-bg`) or drown the console in crimson red — reserve `--pfy-red-bar` for the `3px` masthead stripe and `--pfy-danger` strictly for critical pod failures and destructive actions.
4. **DO NOT** represent Kubernetes status solely via colored dots without text labels or distinct icons — always pair status glyphs with explicit copy (`Running`, `Degraded`, `CrashLoopBackOff`).
5. **DO NOT** animate buttons or topology nodes with bouncy spring physics or `translateY` hover jumps — keep transitions strictly monotonic within `100ms–220ms`.
6. **DO NOT** render wide workload or RBAC tables without an `overflow-x-auto` wrapper — every table must remain clean at `390px` mobile widths.
7. **DO NOT** include proprietary Red Hat shadowman/fedora icons or OpenShift brand marks — use the clean-room `ClusterHexMark` geometric emblem.
