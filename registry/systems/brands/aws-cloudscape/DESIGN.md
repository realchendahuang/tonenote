# DESIGN.md — AWS Cloudscape Cloud-Scale Console Design System

> Clean-room open-source token normalization study grounded in **AWS Cloudscape Design System** (`cloudscape-design/components` and `cloudscape-design/design-tokens`, both `Apache-2.0`). Captures Cloudscape Visual Refresh's persistent slate-blue top bar (`#0f1b2a`), `16px` rounded containers, stacked full-width **Alert Flashbars**, collapsible navigation & help drawers, pill buttons, and high-density **Split-Panel Resource Tables** under the fictional platform **StrataGrid Cloud** (层格云控制台). Proprietary Amazon Ember fonts and AWS marks are completely replaced with open web fonts and geometric mesh emblems.

---

## 1. Philosophy: Operational Clarity Across Thousands of Cloud Resources

Cloud infrastructure operators routinely manage hundreds of VPC subnets, Kubernetes node groups, IAM roles, and regional clusters from a single console window. Cloudscape's Visual Refresh architecture eliminates navigation disorientation while preserving dense analytical throughput:

1. **Persistent Slate-Blue Global Top Bar (`--cld-nav-bg`)**: Both Light and Dark modes anchor the viewport with an unmistakable deep slate-blue global header (`#0f1b2a` Light / `#0a121d` Dark) carrying global region selector, account identifier, and service search.
2. **Visual Refresh Container Clarity (`16px` Radii + Calm Backdrops)**: Individual service cards, data tables, and configuration sections live inside clean `16px` (`--cld-radius-lg`) containers (`--cld-surface`) resting on a calm light mist (`#f4f6f8`) or deep navy-slate (`#0f1b2a`) canvas, visually separating operational groups without heavy dark borders.
3. **Alert Flashbar Broadcasts & Contextual Drawers**: System-wide rollout notices, quota warnings, and provisioning confirmations surface as full-width stacked **Flashbars** (`CldFlashbar`) directly beneath the top bar, while left navigation drawers and right Help Panels slide open without destroying table filters.
4. **High-Density Split-Panel Inspection**: Selecting any compute instance or database cluster row reveals a live **Split Panel** (`Details`, `Monitoring`, `Security`, `Tags`) immediately alongside or below the resource table, preventing constant full-page context switches during incident triage.

---

## 2. Color & Surface Hierarchy (`:root` Light + `.dark` Deep Navy-Slate)

Every semantic surface, ink, button, and Flashbar pairing in `tokens.css` is verified to satisfy **WCAG 2.1 AA (`>= 4.5:1`)** across both Light and Dark polarities:

| Semantic Role                | CSS Token (`tokens.css`)                                  | Light Mode (`:root`, Default)     | Dark Mode (`.dark`)               | Console Role                                              |
| :--------------------------- | :-------------------------------------------------------- | :-------------------------------- | :-------------------------------- | :-------------------------------------------------------- |
| **Global Top Bar BG**        | `--cld-nav-bg`                                            | `#0f1b2a`                         | `#0a121d`                         | Persistent cloud console header chrome                    |
| **Global Top Bar Border**    | `--cld-nav-border`                                        | `#23344a`                         | `#23344a`                         | Header bottom rule and vertical dividers                  |
| **Global Top Bar Ink**       | `--cld-nav-ink` / `--cld-nav-ink-muted`                   | `#f2f5f8` / `#a9bbd0`             | `#f2f5f8` / `#9eb1c7`             | Service switcher, region badge, account ID                |
| **Console Canvas**           | `--cld-bg`                                                | `#f4f6f8`                         | `#0f1b2a`                         | AppLayout root backdrop behind containers                 |
| **Primary Card Surface**     | `--cld-surface`                                           | `#ffffff`                         | `#162436`                         | `16px` service widgets, tables, drawers, split panels     |
| **Secondary Well / Header**  | `--cld-surface-alt`                                       | `#fafafa`                         | `#1c2d42`                         | Table header bands, KPI tiles, skeleton fills             |
| **Row Hover Wash**           | `--cld-surface-hover`                                     | `#eef3f8`                         | `#233750`                         | Interactive table rows & drawer navigation hover          |
| **Row Selected Fill**        | `--cld-surface-selected`                                  | `#eaf3fc`                         | `#182d47`                         | Highlighted table row bound to open Split Panel           |
| **CLI / JSON Code Well**     | `--cld-bg-code`                                           | `#f5f7fa`                         | `#0c1623`                         | CLI snippets, IAM policy JSON, subnet CIDR previews       |
| **Console Primary Blue**     | `--cld-blue` / `--cld-blue-hover`                         | `#0972d3` / `#033160`             | `#539fe5` / `#89bdee`             | Primary pill button, active radio/checkbox, tab bar       |
| **Ink on Primary Blue**      | `--cld-ink-on-blue`                                       | `#ffffff`                         | `#000716`                         | Label & icon ink over `--cld-blue` CTA fills              |
| **Blue Soft & Link Ink**     | `--cld-blue-soft` / `--cld-blue-ink`                      | `#eaf3fc` / `#065fb0`             | `#182d47` / `#8ac4f8`             | Info Flashbar, active drawer links, resource links        |
| **Service Highlight Orange** | `--cld-orange` / `--cld-orange-soft` / `--cld-orange-ink` | `#ec7211` / `#fff4eb` / `#a84300` | `#ff9900` / `#36220c` / `#ffb347` | Service cube badges, forecast bars, active help triggers  |
| **Healthy / Running**        | `--cld-green` / `--cld-green-soft` / `--cld-green-ink`    | `#037f0c` / `#e9f7ec` / `#036b12` | `#29ad32` / `#143022` / `#6be088` | Running instances, passed health checks, success Flashbar |
| **Warning / Degraded**       | `--cld-amber` / `--cld-amber-soft` / `--cld-amber-ink`    | `#8d5400` / `#fdf3e3` / `#804d00` | `#f5a700` / `#352814` / `#f5c45e` | Quota approaching limit, pending maintenance notices      |
| **Critical / Error**         | `--cld-red` / `--cld-red-soft` / `--cld-red-ink`          | `#d91515` / `#fceced` / `#b5121b` | `#ff7a76` / `#3b1b22` / `#ff9692` | Impaired nodes, inline form errors, critical Flashbar     |
| **Primary Ink**              | `--cld-ink`                                               | `#000716`                         | `#edf2f7`                         | Headings, table resource names, active input text         |
| **Secondary Ink**            | `--cld-ink-secondary`                                     | `#414d5c`                         | `#b8c7d9`                         | Table prose, drawer labels, Help Panel explanations       |
| **Muted Metadata Ink**       | `--cld-ink-muted`                                         | `#596573`                         | `#9eb1c7`                         | Field hints, timestamps, region subtitles                 |
| **Structural Borders**       | `--cld-border` / `--cld-border-strong`                    | `#d5dbdb` / `#879596`             | `#2e4259` / `#4e6785`             | Container hairlines, table dividers, input borders        |
| **Focus & Error Borders**    | `--cld-border-focus` / `--cld-border-danger`              | `#0972d3` / `#d91515`             | `#8ac4f8` / `#ff7a76`             | Keyboard focus ring and invalid CIDR/IAM outlines         |

---

## 3. Typography & CJK Discipline

Cloudscape relies on open-aperture humanist legibility for English operational prose paired with crisp modern Simplified Chinese sans-serif and monospace infrastructure identifiers:

- **Console UI Stack (`--cld-font-sans`)**: `"Open Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif`. Open counters keep dense table headers (`实例 ID`, `可用区`, `网络吞吐`) readable even at `12px–13px` without degrading to Songti.
- **Infrastructure Identifier Stack (`--cld-font-mono`)**: `"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Strictly combined with `.cld-tabular` (`font-variant-numeric: tabular-nums`) across instance IDs (`sg-09a4f2c1`), CIDR ranges (`10.24.0.0/16`), vCPU percentages, latency metrics, and CLI commands.

| Role                          | Token             | Size / Line-Height   | Weight | Console Usage                                                |
| :---------------------------- | :---------------- | :------------------- | :----- | :----------------------------------------------------------- |
| **Service Hub Title**         | `--cld-font-sans` | `24px–34px` / `1.2`  | `700`  | Console home hero and service overview titles                |
| **Container Header**          | `--cld-font-sans` | `16px–18px` / `1.3`  | `700`  | Data table headers, Split Panel titles, wizard sections      |
| **Table Column Header**       | `--cld-font-sans` | `12px` / `1.35`      | `700`  | Sortable resource table columns and drawer group headers     |
| **Dense Table Cell & Body**   | `--cld-font-sans` | `13px–14px` / `1.55` | `400`  | Instance specs, runbook steps (`1.68` for CJK paragraphs)    |
| **Helper / Field Constraint** | `--cld-font-sans` | `11px–12px` / `1.45` | `500`  | CIDR syntax hints, quota limits, Flashbar timestamps         |
| **Resource ID & CLI**         | `--cld-font-mono` | `11px–13px` / `1.5`  | `500`  | ARNs, subnets, instance IDs, shell commands (`.cld-tabular`) |

---

## 4. Layout Rhythm, Container Geometry & 390px Mobile Safety

Cloudscape Visual Refresh pairs generous `16px` container framing with crisp `8px` controls and full-pill primary actions:

| Token               | Value    | Application                                                                           |
| :------------------ | :------- | :------------------------------------------------------------------------------------ |
| `--cld-radius-xs`   | `4px`    | Inline code chips, skeleton bars, status pills                                        |
| `--cld-radius-sm`   | `6px`    | Compact segmented toggles, table tags, filter chips                                   |
| `--cld-radius-md`   | `8px`    | Text inputs, Alert Flashbars, drawer navigation items, CLI boxes                      |
| `--cld-radius-lg`   | `16px`   | Signature Cloudscape Visual Refresh cards, tables, Split Panels (`--cld-shadow-card`) |
| `--cld-radius-pill` | `9999px` | Signature Cloudscape primary and normal pill buttons                                  |

**390px / 540px Narrow Viewport Safety**:

- Every scene wraps in `w-full overflow-x-hidden` with `min-w-0` on every grid and flex child so long ARNs, VPC IDs, or Flashbar descriptions wrap cleanly with zero horizontal page scroll.
- Collapsible left navigation drawers and right Help Panels collapse automatically on mobile viewports (`< 1024px`) into clean toggleable panels above or below the active table.
- All dense compute instance and service quota tables live inside `overflow-x-auto` horizontal scroll frames so `390px` viewports keep columns crisp without text smashing.

---

## 5. Component Rules, 7-State Matrix & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- `StrataGridMark`: Clean-room isometric cloud-mesh emblem in `--cld-blue` and `--cld-ink-on-blue`.
- `CldIcon`: `lucide-react` wrapper calibrated to `1.75px` operational stroke width (`xs: 12px`, `sm: 14px`, `md: 16px`, `lg: 20px`).
- `CldButton`: Cloudscape pill button (`primary`, `normal`, `link`, `danger`) with `loading` (`CldSpinner`) and `disabled` states.
- `CldContainer`: Visual Refresh `16px` card container with optional crisp header band (`--cld-surface-alt`) and actions slot.
- `CldBreadcrumbs` & `CldKeyValuePairs`: Multi-level console breadcrumb trail and structured tabular metadata pairs.
- `CldFlashbar`: Stacked full-width dismissible alert banner (`info`, `success`, `warning`, `error`) with `role="status"` / `role="alert"` semantics and `.cld-flash-in`.
- `CldStatusIndicator`: Operational status badge combining semantic dot/icon and AA-verified label (`running`, `warning`, `error`, `info`, `stopped`).
- `CldTextField`, `CldSwitch`, `CldSpinner`, and `CldSkeleton`.

### 7-State Interactive Matrix

| Control                        | Default                                                                 | Hover                        | Active / Selected                                     | Focus-Visible                                       | Loading / Disabled / Error                                                                                              |
| :----------------------------- | :---------------------------------------------------------------------- | :--------------------------- | :---------------------------------------------------- | :-------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------- |
| **`CldButton` (Primary Pill)** | `--cld-blue` fill, `--cld-ink-on-blue` ink, `9999px` pill               | `--cld-blue-hover` (`115ms`) | `translateY(1px)` via `.cld-btn-motion`               | `.cld-focus-ring`: `--cld-shadow-focus` double ring | `loading`: `aria-busy="true"` + `CldSpinner`; `disabled`: `opacity-45`                                                  |
| **`CldButton` (Normal Pill)**  | `--cld-surface`, `1.5px solid var(--cld-blue-ink)`, `--cld-blue-ink`    | `--cld-blue-soft` wash       | Pressed shift (`115ms`)                               | `.cld-focus-ring`                                   | `disabled`: muted outline & `cursor-not-allowed`                                                                        |
| **`CldFlashbar`**              | `8px` radius, semantic `-soft` fill + `1px` status border + `-ink` text | Close icon highlight         | Dismisses cleanly without layout jolt                 | `.cld-focus-ring` on dismiss button                 | Enters via `.cld-flash-in` (`160ms`)                                                                                    |
| **`CldTextField`**             | `--cld-surface` bg, `1px` `--cld-border-strong`, `8px` radius           | Border darkens               | `.cld-input-shell:focus-within`: `--cld-shadow-focus` | High-contrast focus halo                            | `error`: `aria-invalid="true"`, `.cld-input-error` (`--cld-border-danger` + `--cld-shadow-danger`), `role="alert"` copy |

### Motion Tokens & Reduced-Motion Safety

| Token                 | Value                        | Usage                                                                                           |
| :-------------------- | :--------------------------- | :---------------------------------------------------------------------------------------------- |
| `--cld-dur-fast`      | `115ms`                      | Pill button feedback, table row hover/select, switch toggle                                     |
| `--cld-dur-flash`     | `160ms`                      | Alert Flashbar entry (`.cld-flash-in` / `cld-flash-in`)                                         |
| `--cld-dur-drawer`    | `180ms`                      | Side navigation drawer, Help Panel, and Split Panel reveal (`.cld-drawer-in` / `cld-drawer-in`) |
| `--cld-ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Deterministic zero-overshoot settle                                                             |

All animations (`cld-drawer-in`, `cld-flash-in`, `cld-spin`, `cld-shimmer`, `cld-pulse`) collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Verification

Every console token pairing in `tokens.css` meets or exceeds **WCAG 2.1 AA (`>= 4.5:1`)**:

- **Light Mode (`:root`)**:
  - Persistent TopNav: `--cld-nav-ink` (`#f2f5f8`) on `--cld-nav-bg` (`#0f1b2a`) = **`15.85:1`** (AAA).
  - Body ink: `--cld-ink` (`#000716`) on `--cld-bg` (`#f4f6f8`) = **`18.60:1`**; `--cld-ink-secondary` (`#414d5c`) on `--cld-surface` (`#ffffff`) = **`8.60:1`**; `--cld-ink-muted` (`#596573`) on `--cld-surface-alt` (`#fafafa`) = **`5.69:1`**.
  - Primary pill CTA: `--cld-ink-on-blue` (`#ffffff`) on `--cld-blue` (`#0972d3`) = **`4.82:1`** (AA).
  - Flashbars & StatusIndicators: Info `#065fb0` on `#eaf3fc` = **`5.72:1`**; Success `#036b12` on `#e9f7ec` = **`6.09:1`**; Warning `#804d00` on `#fdf3e3` = **`6.41:1`**; Error `#b5121b` on `#fceced` = **`5.99:1`**.
- **Dark Mode (`.dark`)**:
  - Body ink: `--cld-ink` (`#edf2f7`) on `--cld-bg` (`#0f1b2a`) = **`15.40:1`**; `--cld-ink-secondary` (`#b8c7d9`) on `--cld-surface-alt` (`#1c2d42`) = **`8.12:1`**; `--cld-ink-muted` (`#9eb1c7`) on `--cld-surface-alt` (`#1c2d42`) = **`6.36:1`**.
  - Primary pill CTA: `--cld-ink-on-blue` (`#000716`) on `--cld-blue` (`#539fe5`) = **`7.16:1`** (AAA — never place white text on `#539fe5`!).
  - Flashbars & StatusIndicators: Info `#8ac4f8` on `#182d47` = **`7.53:1`**; Success `#6be088` on `#143022` = **`8.57:1`**; Warning `#f5c45e` on `#352814` = **`8.83:1`**; Error `#ff9692` on `#3b1b22` = **`7.34:1`**.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** replace the persistent slate-blue TopNav (`--cld-nav-bg: #0f1b2a`) with a plain white marketing navbar in Light mode — the dark slate ceiling is Cloudscape's primary structural anchor.
2. **NEVER** render white text on dark-mode Cloudscape Blue (`#539fe5`) — always pair `--cld-blue` with `--cld-ink-on-blue` (`#ffffff` Light / `#000716` Dark).
3. **NEVER** use raw sharp `0px` containers or neon cyberpunk glows — Cloudscape Visual Refresh uses calm `16px` containers (`--cld-radius-lg`) and `9999px` pill buttons (`--cld-radius-pill`).
4. **NEVER** hide operational alerts inside tiny floating corner toasts when a full-width dismissible `CldFlashbar` is appropriate for console-level events.
5. **NEVER** omit `overflow-x-auto` on high-density instance or quota tables — Cloudscape tables must remain scannable and horizontally safe at `390px`.
6. **NEVER** use proportional numerals for CIDR blocks, instance IDs, vCPU ratios, or storage GiB — enforce `--cld-font-mono` and `.cld-tabular`.
7. **NEVER** embed AWS smile logos, Amazon Ember font binaries, or proprietary AWS service icons — keep every mark clean-room (`StrataGridMark`).
