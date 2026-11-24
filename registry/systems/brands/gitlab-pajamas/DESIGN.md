# DESIGN.md — GitLab Pajamas DevSecOps Design System Specification

> Unofficial open-source token normalization of the **GitLab Pajamas Design System** (`design.gitlab.com`, `gitlab.com/gitlab-org/gitlab-ui`, MIT). Engineered for single-application DevSecOps workflows across Plan, Code, Build, Secure, Deploy, and Operate. Anchored by neutral Light surfaces (`#FFFFFF` / `#FBFBFD` / `#ECECEF`, border `#DCDCDE`) and charcoal-violet Dark surfaces (`#18171D` / `#1F1E24` / `#28272D`), energized by **Tanuki Orange** (`#FC6D26`), **Flame Red-Orange** (`#E24329`), **Tanuki Gold** (`#FCA326`), **GitLab Purple** (`#6B4FBB` / `#7759C2`), **Pajamas Confirm Blue** (`#1F75CB`), **Passed Green** (`#108548`), and **Danger Red** (`#DD2B0E`), paired with `Plus Jakarta Sans` + `Inter` (GitLab Sans foundation) and `JetBrains Mono` (GitLab Mono foundation).

---

## 1. Philosophy & DevSecOps Lifecycle Architecture

GitLab Pajamas is built around **efficiency, clarity, and trust under high engineering density**. Unlike consumer apps that lean on dramatic blur or oversized hero cards, Pajamas provides a calm, neutral workbench so CI/CD statuses, SAST security findings, and Merge Request approval rules command immediate visual attention:

1. **Neutral Light Workbench + Charcoal-Violet Dark Mode**: Light Mode (`:root`, default) pairs pure `#FFFFFF` structured panels (`--glp-bg-surface`) over a subtle `#FBFBFD` canvas (`--glp-bg-canvas`) and `#ECECEF` control wells (`--glp-bg-subtle`) separated by crisp `1px` `#DCDCDE` hairlines (`--glp-border`). Dark Mode (`.dark`) steps into tinted charcoal-violet (`#18171D` → `#1F1E24` → `#28272D`) so long code-review sessions stay glare-free and never collapse into harsh `#000000`.
2. **Purpose-Bound Signal Color System**:
   - **Tanuki Warm Trio (`#FC6D26` / `#E24329` / `#FCA326`)**: Reserved for brand ribbons, release highlights, priority indicators, and manual deployment signals—never used raw as small text on white backgrounds.
   - **GitLab Purple (`#6B4FBB` / `#7759C2`)**: Anchors DevSecOps governance, AI Duo / policy badges, Super Sidebar active states, and Code Owner approvals.
   - **Pajamas Confirm Blue (`#1F75CB`)**: Drives primary confirmation CTAs (`Merge`, `Create Runner`, `Save Changes`), active keyboard focus rings, and `Running` pipeline states.
   - **Passed Green (`#108548`) & Danger Red (`#DD2B0E`)**: Carry strict semantic meaning for CI/CD job outcomes, security scans, and destructive actions.
3. **Structured App Chrome (`Super Sidebar` + `MR Widgets` + `Pipeline DAG`)**: Navigation stays anchored in a predictable left **Super Sidebar** grouped by DevSecOps lifecycle stages (`Plan`, `Code`, `Build`, `Secure`, `Deploy`, `Operate`) with live counters, while Merge Requests stack modular horizontal widgets (Pipeline Mini-Graph → Approvals → Security SAST Diff → Code Review Threads).

---

## 2. Exact Color & Surface Architecture (`:root` Light Default + `.dark`)

Every surface, brand signal, CI/CD status, and ink step is calibrated symmetrically across Light Mode (`:root`, default) and Dark Mode (`.dark`):

| CSS Token (`tokens.css`)                      | Light Mode (`:root`, Default)         | Dark Mode (`.dark`)                     | DevSecOps UI Role                                                                       |
| :-------------------------------------------- | :------------------------------------ | :-------------------------------------- | :-------------------------------------------------------------------------------------- |
| `--glp-bg`                                    | `#ffffff`                             | `#18171d`                               | Primary page background (Pure White light / Charcoal-Violet dark)                       |
| `--glp-bg-canvas`                             | `#fbfbfd`                             | `#18171d`                               | Application workspace canvas, Super Sidebar rail, widget header strip                   |
| `--glp-bg-surface`                            | `#ffffff`                             | `#1f1e24`                               | Primary cards (`GlCard`), MR widgets, pipeline DAG stage columns, input surfaces        |
| `--glp-bg-subtle`                             | `#ececef`                             | `#28272d`                               | Weight badges, table headers, manual status fills, secondary control wells              |
| `--glp-bg-hover`                              | `#f2f1f6`                             | `#302f36`                               | Super Sidebar item hover, MR list row hover, default button hover                       |
| `--glp-bg-code`                               | `#f7f6fa`                             | `#141318`                               | `.gitlab-ci.yml` editors, inline diffs, commit SHAs, job log traces                     |
| `--glp-indigo` / `--glp-indigo-vivid`         | `#6b4fbb` / `#7759c2`                 | `#a989f5` / `#b69af7`                   | GitLab Purple primary brand / Duo accent (`--glp-indigo-hover`: `#5943b6`/`#bca3f8`)    |
| `--glp-indigo-ink` / `--glp-indigo-soft`      | `#5943b6` / `#f3effe`                 | `#c6b0fa` / `rgba(169, 137, 245, 0.16)` | Code Owner tags, active sidebar badges, MR IID highlights                               |
| `--glp-ink-on-indigo`                         | `#ffffff`                             | `#18171d`                               | High-contrast ink over `--glp-indigo` (`6.07:1` Light / `6.43:1` Dark)                  |
| `--glp-orange` / `--glp-flame` / `--glp-gold` | `#fc6d26` / `#e24329` / `#fca326`     | `#fc6d26` / `#f0654e` / `#fca326`       | Tanuki brand ribbon, geometric prism emblem, release & manual play highlights           |
| `--glp-orange-ink` / `--glp-orange-soft`      | `#ad3d00` / `#fff1e8`                 | `#ffa070` / `rgba(252, 109, 38, 0.16)`  | AA-safe orange pill text, priority scoped labels, release metrics                       |
| `--glp-blue` / `--glp-blue-hover`             | `#1f75cb` / `#1068bf`                 | `#63a6e9` / `#83baf0`                   | Pajamas Confirm CTA fill (`Merge`, `Save`), Running stage ring                          |
| `--glp-blue-ink` / `--glp-blue-soft`          | `#1068bf` / `#e9f3fc`                 | `#83baf0` / `rgba(99, 166, 233, 0.16)`  | Running status pills, info alerts, link text (`--glp-ink-on-blue`: `#ffffff`/`#18171d`) |
| `--glp-passed` / `--glp-passed-ink`           | `#108548` / `#0d6d3b`                 | `#52b87a` / `#70d498`                   | Passed CI stages, Open MR badges, clean SAST gates (`--glp-passed-soft`)                |
| `--glp-warning` / `--glp-warning-ink`         | `#ab6100` / `#8a4b00`                 | `#e99b40` / `#f5b762`                   | Passed with warnings, pending approvals, medium CVEs (`--glp-warning-soft`)             |
| `--glp-failed` / `--glp-failed-hover`         | `#dd2b0e` / `#c41f05`                 | `#f57f6c` / `#f79585`                   | Danger Red destructive actions, Failed jobs, Critical SAST (`--glp-ink-on-failed`)      |
| `--glp-failed-ink` / `--glp-failed-soft`      | `#c41f05` / `#fcf1ef`                 | `#ff9f8f` / `rgba(245, 127, 108, 0.18)` | Failed job text, form validation errors, removed diff lines                             |
| `--glp-manual` / `--glp-manual-ink`           | `#5e5d64` / `#4c4b51`                 | `#a4a3a8` / `#c8c7cc`                   | Manual deployment actions waiting for operator trigger (`--glp-manual-soft`)            |
| `--glp-ink`                                   | `#1f1e24`                             | `#ececef`                               | Primary headings, MR titles, active breadcrumb leaf, code lines                         |
| `--glp-ink-secondary`                         | `#4c4b51`                             | `#c4c3c8`                               | Body prose, review comments, job names, secondary button text                           |
| `--glp-ink-muted`                             | `#5e5d64`                             | `#9e9da5`                               | Breadcrumb ancestors, commit timestamps, helper hints, sidebar section labels           |
| `--glp-border` / `--glp-border-strong`        | `#dcdcde` / `#bfbfc3`                 | `#3a3840` / `#535158`                   | `1px` card hairlines, Super Sidebar divider, input outlines                             |
| `--glp-border-focus` / `--glp-border-danger`  | `#1f75cb` / `rgba(221, 43, 14, 0.45)` | `#63a6e9` / `rgba(245, 127, 108, 0.5)`  | Keyboard focus outline and invalid form field highlight                                 |
| `--glp-connector`                             | `#bfbfc3`                             | `#535158`                               | SVG edges and horizontal hairlines linking CI/CD pipeline stage nodes                   |

---

## 3. Typography & Engineering Scanability

GitLab Pajamas adopts a clean utilitarian sans + monospace pairing with geometric display accents for marketing/platform headers:

- **Display Headings (`--glp-font-display`, `.glp-display`)**: `"Plus Jakarta Sans", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Used for landing `H1` titles and lifecycle section headers (`24px–42px`, weight `700`, `-0.03em` tracking).
- **GitLab Sans UI Stack (`--glp-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Mirrors GitLab Sans's Inter lineage across Super Sidebar navigation, Merge Request headers, approval matrices, alerts, and Simplified Chinese copy (`12px–15px`).
- **GitLab Mono Code Stack (`--glp-font-mono`, `.glp-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Mirrors GitLab Mono's JetBrains Mono lineage for `.gitlab-ci.yml`, MR IIDs (`!1842`), pipeline IDs (`#904218`), branch refs (`feat/mtls-rotation → main`), inline code diffs, and runner tags.
- **Tabular Numerals (`.glp-tabular`)**: Enforced on every job duration (`01m 42s`), approval ratio (`2/2`), DORA lead time, issue weight badge, and diff stat (`+142 −28`).

| Type Role                  | Font Token           | Size / Line-Height   | Weight    | DevSecOps Surface                                               |
| :------------------------- | :------------------- | :------------------- | :-------- | :-------------------------------------------------------------- |
| **Platform Hero Display**  | `--glp-font-display` | `28px–42px` / `1.12` | `700`     | DevSecOps landing hero `H1`, lifecycle section banners          |
| **Workspace / MR Heading** | `--glp-font-sans`    | `18px–22px` / `1.28` | `700`     | MR title (`!1842`), Pipelines page header, Settings `H1`        |
| **Widget Header & Action** | `--glp-font-sans`    | `13px–14px` / `1.4`  | `600`     | MR widget titles, Super Sidebar items, `GlButton` labels        |
| **Metadata & Breadcrumb**  | `--glp-font-sans`    | `11px–12px` / `1.45` | `400–500` | Breadcrumbs, helper text, review timestamps (`--glp-ink-muted`) |
| **CI YAML / Diff / Ref**   | `--glp-font-mono`    | `11px–12px` / `1.55` | `400–600` | `.gitlab-ci.yml`, code diffs, commit SHAs, runner tokens        |

---

## 4. Super Sidebar, Pipeline DAG & Merge Request Widget Anatomy

### Radii & Elevation Discipline

- `--glp-radius-sm` (`4px`): `GlButton`, `GlFormInput`, `GlBadge`, `GlLabel` (scoped `scope::value` pills), status chips, weight badges.
- `--glp-radius-md` (`6px`): `GlCard`, `GlAlert`, Merge Request widgets, pipeline DAG stage cards, runner tables.
- `--glp-radius-lg` (`8px`): Top-level feature containers and code-diff drawers.
- `--glp-radius-pill` (`9999px`): Circular CI/CD stage status nodes (`GlPipelineMiniGraph`), toggle switch tracks, and sidebar numeric counters.
- Elevation relies on crisp `1px` `--glp-border` hairlines with subtle `--glp-shadow-card` and `--glp-shadow-elevated` reserved for primary interactive focus cards.

### Signature DevSecOps Patterns

1. **Super Sidebar**: Fixed left navigation rail (`220px–240px` on desktop, horizontal scroll rail on narrow screens) organized into `Plan`, `Code`, `Build`, `Secure`, `Deploy`, and `Operate` with pinned item counters.
2. **CI/CD Pipeline Stage DAG**: Stage columns (`Lint → Test → SAST/DAST → Package → Staging → Prod`) linked by crisp `--glp-connector` edges, supporting individual job retry, manual play triggers, and a live monospace job-trace drawer.
3. **Merge Request Widget Stack**: Modular vertically stacked cards inside a single MR page: (a) Pipeline Mini-Graph status bar, (b) Code Owners & Security Approvals (`2/2`) with Approve/Revoke + Merge controls, (c) Expandable SAST Vulnerability Diff widget, and (d) Inline Code Diff Review Threads with live reply & resolve toggles.
4. **Scoped Labels (`scope::value`)**: Two-tone `4px` segmented badges separating namespace scope (`workflow`, `priority`, `security`, `env`) from active value (`in-review`, `p1`, `sast-clean`, `prod`).

---

## 5. Canonical Primitives & 7-State Interactive Matrix

All core Pajamas components live in `primitives.tsx`:

- `TanukiPrismMark` (and `ForgeFlowMark` alias): clean-room 5-facet geometric prism emblem in `#E24329` / `#FC6D26` / `#FCA326`.
- `GlButton` (`confirm`, `indigo`, `default`, `dashed`, `danger`), `GlBadge` (`passed`, `running`, `failed`, `manual`, `warning`, `indigo`, `orange`), `GlLabel` (scoped `scope::value`), `GlAlert` (`info`, `success`, `warning`, `danger`, `tip`), `GlPipelineMiniGraph` (connected circular stage chain), `GlWeightBadge`, `GlFormInput` (inline validation with `aria-invalid`, `aria-describedby`, `role="alert"`), `GlToggle`, `GlTabs`, `GlCard`, `GlBreadcrumb`, `GlSpinner`, and `GlSkeleton`.

| Component                  | Default                                                 | Hover                      | Focus-Visible                               | Active / Selected                          | Disabled / Loading / Error                                                   |
| :------------------------- | :------------------------------------------------------ | :------------------------- | :------------------------------------------ | :----------------------------------------- | :--------------------------------------------------------------------------- |
| **`GlButton` (`confirm`)** | `--glp-blue` fill, `--glp-ink-on-blue` ink, `4px`       | `--glp-blue-hover` (120ms) | Dual halo `--glp-shadow-focus`              | Crisp active press                         | `opacity-45`; `loading` renders `GlSpinner` + `aria-busy`                    |
| **`GlButton` (`default`)** | `--glp-bg-surface` fill, `--glp-border-strong` rim      | `--glp-bg-hover`           | Dual halo `--glp-shadow-focus`              | Subtle active tint                         | `disabled:cursor-not-allowed disabled:opacity-45`                            |
| **`GlFormInput`**          | `--glp-bg-surface` fill, `1px` `--glp-border-strong`    | `--glp-ink-muted` outline  | `--glp-border-focus` + `--glp-shadow-focus` | Live cursor                                | `.glp-input-error` (`--glp-failed` + `--glp-shadow-danger`) + `role="alert"` |
| **`GlPipelineMiniGraph`**  | Circular stage status node + `--glp-connector` line     | Slight border elevation    | `.glp-focus-ring`                           | `2px` `--glp-indigo` halo (`aria-pressed`) | Running node spins smoothly via `.glp-running-ring`                          |
| **`GlTabs`**               | Bottom `--glp-border` rule, `--glp-ink-secondary` label | `--glp-ink` text           | `.glp-focus-ring`                           | `2px` `--glp-blue` bottom active indicator | Clean `role="tab"` + `aria-selected` semantics                               |

---

## 6. Motion Choreography & Reduced Motion

| Token                | Value                       | Role                                                                        |
| :------------------- | :-------------------------- | :-------------------------------------------------------------------------- |
| `--glp-dur-fast`     | `120ms` (`--glp-ease-snap`) | Button states, scoped filter chips, Super Sidebar hover, dual-ring focus    |
| `--glp-dur-panel`    | `180ms` (`--glp-ease-snap`) | MR approval widgets, SAST diff drawers, job trace reveals (`.glp-panel-in`) |
| `--glp-dur-pipeline` | `240ms` (`--glp-ease-snap`) | Pipeline DAG stage node focus transitions (`.glp-stage-node`)               |

All transitions and keyframes (`glp-panel-in`, `glp-running-ring`, `glp-spin`, `glp-shimmer`) collapse immediately under `@media (prefers-reduced-motion: reduce)`.

---

## 7. WCAG 2.1 AA Contrast Verification Table

Every foreground/background pairing across Light Mode (`:root`, default) and Dark Mode (`.dark`) clears **WCAG 2.1 AA (`>= 4.5:1`)**:

| Mode & Pairing                                                         | Hex Pair                                       | Contrast Ratio                       | Rating |
| :--------------------------------------------------------------------- | :--------------------------------------------- | :----------------------------------- | :----- |
| **Light**: `--glp-ink` on `--glp-bg` / `--glp-bg-canvas`               | `#1f1e24` on `#ffffff` / `#fbfbfd`             | **16.54:1** / **16.01:1**            | AAA    |
| **Light**: `--glp-ink-muted` on `--glp-bg` / `--glp-bg-canvas`         | `#5e5d64` on `#ffffff` / `#fbfbfd`             | **6.51:1** / **6.30:1**              | AA+    |
| **Light**: `--glp-ink-muted` on `--glp-bg-subtle`                      | `#5e5d64` on `#ececef`                         | **5.52:1**                           | AA     |
| **Light CTA (Confirm Blue)**: `--glp-ink-on-blue` on `--glp-blue`      | `#ffffff` on `#1f75cb`                         | **4.70:1**                           | AA     |
| **Light CTA (GitLab Purple)**: `--glp-ink-on-indigo` on `--glp-indigo` | `#ffffff` on `#6b4fbb`                         | **6.07:1**                           | AA+    |
| **Light CTA (Passed Green)**: `#ffffff` on `--glp-passed`              | `#ffffff` on `#108548`                         | **4.70:1**                           | AA     |
| **Light CTA (Danger Red)**: `--glp-ink-on-failed` on `--glp-failed`    | `#ffffff` on `#dd2b0e`                         | **4.74:1**                           | AA     |
| **Light Orange Badge**: `--glp-orange-ink` on `--glp-orange-soft`      | `#ad3d00` on `#fff1e8`                         | **5.52:1**                           | AA     |
| **Light Passed Badge**: `--glp-passed-ink` on `--glp-passed-soft`      | `#0d6d3b` on `#ecf4ee`                         | **5.74:1**                           | AA     |
| **Light Failed Badge**: `--glp-failed-ink` on `--glp-failed-soft`      | `#c41f05` on `#fcf1ef`                         | **5.35:1**                           | AA     |
| **Dark**: `--glp-ink` on `--glp-bg` / `--glp-bg-surface`               | `#ececef` on `#18171d` / `#1f1e24`             | **15.11:1** / **14.03:1**            | AAA    |
| **Dark**: `--glp-ink-muted` on `--glp-bg` / `--glp-bg-surface`         | `#9e9da5` on `#18171d` / `#1f1e24`             | **6.63:1** / **6.16:1**              | AA+    |
| **Dark**: `--glp-ink-muted` on `--glp-bg-subtle`                       | `#9e9da5` on `#28272d`                         | **5.51:1**                           | AA     |
| **Dark CTA (Confirm Blue)**: `--glp-ink-on-blue` on `--glp-blue`       | `#18171d` on `#63a6e9`                         | **6.92:1**                           | AA+    |
| **Dark CTA (GitLab Purple)**: `--glp-ink-on-indigo` on `--glp-indigo`  | `#18171d` on `#a989f5`                         | **6.43:1**                           | AA+    |
| **Dark Signal Inks on `--glp-bg-surface`**: Orange / Passed / Failed   | `#ffa070` / `#70d498` / `#ff9f8f` on `#1f1e24` | **8.28:1** / **9.11:1** / **8.36:1** | AAA    |

---

## 8. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** render raw Tanuki Orange `--glp-orange` (`#fc6d26`) as small body or pill text on white `#FFFFFF` / `#FBFBFD` surfaces (`2.85:1` failure) — always route Light Mode orange text through `--glp-orange-ink` (`#ad3d00`, `5.52:1+`), keeping `#FC6D26` for graphic accents, borders, and emblems.
2. **NEVER** use pure `#000000` black in Dark Mode — always use Pajamas's charcoal-violet ladder (`#18171D` → `#1F1E24` → `#28272D`).
3. **NEVER** inflate crisp `4px` Pajamas status badges (`Passed` / `Running` / `Failed` / `Manual`) or scoped labels (`workflow::in-review`) into oversized consumer marketing pills.
4. **NEVER** omit the Super Sidebar rail on DevSecOps workspace/settings pages or wrap product headers inside floating boxed demo cards.
5. **NEVER** ship CI/CD pipeline DAGs, `.gitlab-ci.yml` editors, or inline code diffs without `overflow-x-auto` containers and `--glp-font-mono` + `.glp-tabular` styling.
6. **NEVER** ship Runner registration or Protected Branch forms without `aria-invalid`, `role="alert"`, and dual-ring `--glp-shadow-focus`.
7. **NEVER** copy official GitLab fox/tanuki trademarks — always use clean-room `TanukiPrismMark` geometry.
