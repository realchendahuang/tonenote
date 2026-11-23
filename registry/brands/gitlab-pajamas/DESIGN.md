# DESIGN.md — GitLab Pajamas DevSecOps Design System (ForgeFlow Spec)

> Unofficial clean-room open-source study inspired by **GitLab Pajamas Design System** (`design.gitlab.com`, `gitlab.com/gitlab-org/gitlab-ui`). Grounded in clean neutral DevSecOps surfaces (`#ffffff` / `#fbfafd` / `#ececef` in Light Mode; `#18171d` / `#1f1e24` / `#28272d` in Dark Mode), GitLab Indigo (`#6b4fbb` / `#a989f5` dark) and warm pipeline orange (`#fc6d26` / WCAG AA `#c44700` light ink), crisp `4px` status pills (`Passed` / `Running` / `Failed` / `Manual`), connected circular CI/CD stage pipeline chains, Merge Request approval widgets, and issue weight badges. All workspace entities (`ForgeFlow DevSecOps` / 熔流研发台) are clean-room open-source assets with zero GitLab fox/tanuki logos.

---

## 1. Philosophy: Calm Engineering Structure Across the Entire DevSecOps Lifecycle

From issue triage to SAST security gates and production deployment, Pajamas prioritizes **calm visual predictability, unambiguous pipeline legibility, and strict semantic contrast**:

1. **Neutral Warm-Cool Surface Ladder**: Light Mode pairs a subtle `#fbfafd` canvas (`--glp-bg-canvas`) with pure `#ffffff` structured cards (`--glp-bg-surface`) and `#ececef` secondary wells (`--glp-bg-subtle`). Dark Mode pivots to Pajamas's signature charcoal-indigo scale (`#18171d` → `#1f1e24` → `#28272d`), avoiding harsh pure black.
2. **Indigo Governance + Warm Pipeline Energy**: GitLab Indigo (`--glp-indigo`: `#6b4fbb` Light / `#a989f5` Dark) anchors focus halos, security compliance indicators, and brand actions; warm orange (`--glp-orange`: `#fc6d26`, paired with AA `#c44700` `--glp-orange-ink` in Light Mode) highlights active release tracks and priority milestones; Confirm Blue (`--glp-blue`: `#1f75cb` / `#63a6e9`) governs primary merge and running-job affordances.
3. **Connected Circular Pipeline Chains & Crisp `4px` Status Grammar**: Every CI/CD stage renders as a distinct circular status node bridged by a `1.5px` `--glp-connector` line, immediately paired with `4px`-radius `Passed`, `Running`, `Failed`, and `Manual` pills plus tabular Issue Weight badges.

---

## 2. Exact Color Architecture (`:root` Light Default + `.dark`)

| Semantic Role                                                               | Light Mode (`:root`, Default)                          | Dark Mode (`.dark`)                                    | DevSecOps Usage                                           |
| :-------------------------------------------------------------------------- | :----------------------------------------------------- | :----------------------------------------------------- | :-------------------------------------------------------- |
| **Page Canvas (`--glp-bg-canvas`)**                                         | `#fbfafd`                                              | `#18171d`                                              | Root repository, issue queue, and MR shell                |
| **Card Surface (`--glp-bg-surface`)**                                       | `#ffffff`                                              | `#1f1e24`                                              | MR approval widget, pipeline summary cards, runner forms  |
| **Subtle Well (`--glp-bg-subtle`)**                                         | `#ececef`                                              | `#28272d`                                              | Weight badges, table headers, Manual status fills         |
| **Code / Ref Well (`--glp-bg-code`)**                                       | `#f7f6fa`                                              | `#141318`                                              | Branch refs, commit SHAs, job log snippets                |
| **GitLab Indigo (`--glp-indigo` / `--glp-indigo-ink`)**                     | `#6b4fbb` / `#5943b6` (`--glp-ink-on-indigo: #ffffff`) | `#a989f5` / `#c6b0fa` (`--glp-ink-on-indigo: #18171d`) | Focus rings, brand CTAs, code owner / policy badges       |
| **Pipeline Orange (`--glp-orange` / `--glp-orange-ink`)**                   | `#fc6d26` / `#c44700`                                  | `#fc6d26` / `#ff9c69`                                  | Release highlights, priority labels, pipeline accents     |
| **Confirm Blue (`--glp-blue` / `--glp-blue-ink`)**                          | `#1f75cb` / `#1068bf` (`--glp-ink-on-blue: #ffffff`)   | `#63a6e9` / `#83baf0` (`--glp-ink-on-blue: #18171d`)   | Primary Approve / Merge buttons, Running pipeline state   |
| **Passed (`--glp-passed` / `--glp-passed-ink`)**                            | `#108548` / `#0d6d3b`                                  | `#52b87a` / `#6fd196`                                  | Passed jobs, satisfied approval rules, merge-ready state  |
| **Failed (`--glp-failed` / `--glp-failed-ink`)**                            | `#dd2b0e` / `#c91c00`                                  | `#f57f6c` / `#ff9b8b`                                  | Failed stages, blocked SAST gates, form validation alerts |
| **Warning (`--glp-warning` / `--glp-warning-ink`)**                         | `#ab6100` / `#8f4700`                                  | `#e99b40` / `#f3b366`                                  | Passed with warnings, pending security review             |
| **Manual (`--glp-manual` / `--glp-manual-ink`)**                            | `#626168` / `#4c4b51`                                  | `#a4a3a8` / `#c8c7cc`                                  | Manual deployment gates waiting for operator trigger      |
| **Ink Hierarchy (`--glp-ink` / `--glp-ink-secondary` / `--glp-ink-muted`)** | `#1f1e24` / `#4c4b51` / `#626168`                      | `#ececef` / `#bfbfc3` / `#9a99a0`                      | MR headings, review threads, timestamps, metadata         |
| **Borders (`--glp-border` / `--glp-border-strong`)**                        | `#dcdcde` / `#bfbfc3`                                  | `#3a3840` / `#535158`                                  | 1px card dividers, input outlines, stage node borders     |

### Contrast Guardrails

- **Light Mode Orange Ink**: Pure `#fc6d26` falls below WCAG AA for small text on `#ffffff` (`2.85:1`). Always render Light Mode orange text and pill labels using `--glp-orange-ink` (`#c44700`, `4.9:1` AA), keeping `#fc6d26` for graphic accents, indicators, and icon fills.
- **Dark Mode Inverted Button Ink**: Because `#a989f5` and `#63a6e9` brighten in `.dark`, `--glp-ink-on-indigo` and `--glp-ink-on-blue` automatically switch to `#18171d` to sustain `> 7:1` AAA button contrast.

---

## 3. Typography & Engineering Scanability

- **UI Stack (`--glp-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Emphasizes crisp `13px–14px` body copy, `600` semibold widget headers, and clean Simplified Chinese parity.
- **Git & Pipeline Monospace (`--glp-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Used for MR IIDs (`!1842`), branch pairs (`feat/autoscaler → main`), commit SHAs, pipeline IDs (`#904218`), and Runner registration tokens.
- **Tabular Precision (`.glp-tabular`)**: Applied to every issue weight badge, approval fraction (`2/2`), job duration (`02m 14s`), and diff stat (`+148 −32`).

---

## 4. Radii & DevSecOps Component Anatomy

- `--glp-radius-sm`: **`4px`** — buttons, text inputs, `Passed`/`Running`/`Failed`/`Manual` status pills, issue weight badges, scoped labels.
- `--glp-radius-md`: **`6px`** — standard DevSecOps cards (`GlpCard`), Merge Request approval boxes, alert notices.
- `--glp-radius-lg`: **`8px`** — top-level overview panels and modal/drawer containers.
- `--glp-radius-pill`: **`9999px`** — strictly reserved for connected circular CI/CD stage nodes (`GlpPipelineChain`), user avatars, and switches.

---

## 5. Motion Choreography & Restraint

| Token                | Value                              | Role                                                         |
| :------------------- | :--------------------------------- | :----------------------------------------------------------- |
| `--glp-dur-fast`     | `120ms cubic-bezier(0.2, 0, 0, 1)` | Button states, status filter chips, dual-ring keyboard focus |
| `--glp-dur-panel`    | `180ms cubic-bezier(0.2, 0, 0, 1)` | Approval widget & job detail panel reveals (`.glp-panel-in`) |
| `--glp-dur-pipeline` | `240ms cubic-bezier(0.2, 0, 0, 1)` | Circular CI/CD stage selection feedback (`.glp-stage-node`)  |

All animations (`glp-panel-in`, `glp-running-ring`, `glp-spin`, `glp-shimmer`) collapse cleanly under `@media (prefers-reduced-motion: reduce)`.

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **NEVER** render `#fc6d26` as small text on light `#ffffff` / `#fbfafd` surfaces — always use `--glp-orange-ink` (`#c44700`).
- **NEVER** inflate Pajamas `4px` status pills (`Passed` / `Running` / `Failed` / `Manual`) into oversized `24px` consumer marketing badges.
- **NEVER** break the horizontal connector geometry between circular CI/CD pipeline stage nodes.
- **NEVER** omit `aria-invalid`, `role="alert"`, or dual-ring `--glp-shadow-focus` keyboard focus indicators on Runner forms or approval controls.
- **NEVER** include GitLab fox/tanuki logos or proprietary brand assets — always use clean-room `ForgeFlowMark` geometry.
