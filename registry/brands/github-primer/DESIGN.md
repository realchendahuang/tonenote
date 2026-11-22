# DESIGN.md — GitHub Primer Engineering & Code-Review System (2026 Full-Spec)

> Unofficial clean-room study grounded in live CSS inspection of **`primer.style`** (2,236 measured custom properties), **`github.com`**, and **`@primer/primitives`** themes (Light, Dark Default, Dark Dimmed, Dark High Contrast, and `diffBlob` color scales). All repositories (`foundry-org/edge-runtime`), pull requests, and contributors are fictional clean-room assets.

---

## 1. Utilitarian Engineering Architecture (Why Primer Scales Globally)

GitHub Primer is the world's benchmark design system for code collaboration. Every pixel prioritizes **fast scanning, keyboard accessibility, and multi-hour code-review comfort** over marketing spectacle:

1. **Quad-Theme Precision (`Light` + 3 Live `Dark` Sub-Themes)**:
   - **Dark Default (`#0d1117` canvas / `#161b22` subtle / `#30363d` border)**: The iconic modern GitHub midnight workspace, engineered for rich syntax contrast without pure `#000000` halation.
   - **Dark Dimmed (`#22272e` canvas / `#2d333b` subtle / `#444c56` border)**: A softer, slate-blue low-contrast dark mode designed for extended daytime review sessions with reduced eye fatigue.
   - **Dark High Contrast (`#0a0c10` canvas / `#161b22` subtle / `#7a828e` crisp border / `#ffffff` ink)**: WCAG AAA accessibility mode featuring stark visible structural borders and high-luminance state semantics.
   - **Crisp Light (`#ffffff` canvas / `#f6f8fa` subtle / `#d1d9e0` border / `#1f2328` ink)**: Clean engineering clarity with subtle `1px` box-headers and soft tinted diff blobs.
2. **Strict `6px` Corner Geometry**: Buttons, repo cards, diff containers, branch dropdowns, and inputs lock onto `--prm-radius: 6px` (`0.375rem`), reserving `9999px` pills strictly for **State Pills** (`Open / Merged / Closed / Draft`), **Issue Labels**, and **Tab Counters**.
3. **Unmistakable Engineering Semantics**:
   - **Action Green (`#1f883d` Light / `#238636` Dark)** = Primary constructive git actions (`Merge pull request`, `New issue`, `Submit review`) and `Open` state pills.
   - **Link Blue (`#0969da` Light / `#2f81f7` Dark)** = Code paths, branch refs, hunk headers, and sharp `2px solid` keyboard focus rings.
   - **Merged Purple (`#8250df` Light / `#8957e5` Dark)** = `Merged` pull requests and completed workflows.
   - **Danger Red (`#cf222e` Light / `#f85149` Dark)** = `Closed / Failed` checks, destructive deletes, and diff deletions.

---

## 2. Four-Theme Token Matrix (`:root`, `.dark`, `.prm-theme-dark-dimmed`, `.prm-theme-dark-hc`)

| Semantic Role | Crisp Light (`:root`) | Dark Default (`.dark`) | Dark Dimmed | Dark High Contrast |
| :--- | :--- | :--- | :--- | :--- |
| **Canvas (`--prm-bg`)** | `#ffffff` | `#0d1117` | `#22272e` | `#0a0c10` |
| **Subtle Header (`--prm-bg-subtle`)** | `#f6f8fa` | `#161b22` | `#2d333b` | `#161b22` |
| **Border (`--prm-border`)** | `#d1d9e0` | `#30363d` | `#444c56` | `#7a828e` |
| **Primary Ink (`--prm-fg`)** | `#1f2328` | `#e6edf3` | `#cdd9e5` | `#ffffff` |
| **Muted Ink (`--prm-fg-muted`)** | `#59636e` | `#9198a1` | `#909dab` | `#c9d1d9` |
| **Action Green (`--prm-green`)** | `#1f883d` | `#238636` | `#347d39` | `#006222` (`fg #2bd853`) |
| **Link Blue (`--prm-blue-fg`)** | `#0969da` | `#2f81f7` | `#539bf5` | `#71b7ff` |
| **Merged Purple (`--prm-purple`)** | `#8250df` | `#8957e5` | `#8256d0` | `#6921d7` (`fg #d3abff`) |
| **Danger Red (`--prm-red-fg`)** | `#d1242f` | `#f85149` | `#f47067` | `#ff9492` |
| **Diff Add Line (`--prm-diff-add-line`)** | `#dafbe1` | `rgba(46,160,67,0.16)` | `rgba(70,149,74,0.18)` | `rgba(43,216,83,0.22)` |
| **Diff Del Line (`--prm-diff-del-line`)** | `#ffebe9` | `rgba(248,81,73,0.15)` | `rgba(229,83,75,0.18)` | `rgba(255,106,105,0.22)` |

---

## 3. Authentic Code Diff Engine Architecture

A genuine GitHub Primer interface is immediately recognizable by its **Diff Blob grammar**:

- **Hunk Header (`@@ -42,7 +42,9 @@`)**: Tinted blue (`--prm-diff-hunk-bg`) with a slightly stronger gutter column (`--prm-diff-hunk-gutter`) and muted monospace context.
- **Addition (`+`) & Deletion (`-`) Gutters**: Dedicated dual-column old/new tabular line numbers shaded deeper than the code line (`--prm-diff-add-gutter` / `--prm-diff-del-gutter`) so eyes instantly scan diffs vertically.
- **Unified vs Split Toggle**: Seamlessly switches between compact single-stream review and side-by-side old/new code comparison, both wrapped in `min-w-0 overflow-x-auto` so `390px` mobile screens never blow out horizontally.
- **Inline Review Thread**: Embedded directly beneath any diff hunk inside a crisp `6px` bordered review card supporting live replies and `Resolve conversation` state collapse.

---

## 4. Typography, Octicon Calibration & Keyboard Accessibility

- **Sans Stack (`--prm-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` (zero Songti on CJK).
- **Code & Diff Stack (`--prm-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, "SF Mono", Menlo, monospace` with `.prm-tabular` (`tabular-nums`) for line numbers, commit SHAs (`8f3c21a`), diff counts (`+48 −12`), and SSH key fingerprints.
- **Octicon-Calibrated `1.5px` Icons (`PrimerIcon`)**: `16px` primary optical grid with `1.5px` stroke keeps dense repository trees, PR tabs, and button counters crisp without heavy strokes.
- **Mandatory Focus Rings (`.prm-focus`)**: Every button, tab, diff toggle, and input receives an immediate `2px solid var(--prm-focus)` (`#0969da` / `#2f81f7`) keyboard outline.

---

## 5. Utilitarian Motion Choreography (Live `primer.style` Measurements)

| Token | Value | Engineering Purpose |
| :--- | :--- | :--- |
| `--prm-dur-fast` | `80ms cubic-bezier(0.65, 0, 0.35, 1)` | Measured live on `primer.style` buttons: color, fill, bg & border transitions |
| `--prm-dur-base` | `120ms cubic-bezier(0.65, 0, 0.35, 1)` | Unified/Split diff toggle, theme sub-switcher, branch selector active state |
| `--prm-dur-panel` | `180ms cubic-bezier(0.33, 1, 0.68, 1)` | Inline review comment box, merge box state change, dropdown reveal |

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** apply neon glows, heavy blurred drop shadows, or bubbly `20px` card radii — Primer relies on crisp `1px` borders, `6px` radii, and disciplined surface contrast.
- **DO NOT** bounce buttons, code diffs, or file trees with spring overshoot — adhere strictly to `80ms–120ms` utilitarian curves.
- **DO NOT** omit `min-w-0` on grid children wrapping `<pre>` or diff tables — `390px` mobile viewports must remain locked at `0px` horizontal overflow.
- **DO NOT** use proprietary GitHub Octocat logos — use the clean-room `PrimerForgeMark` geometric git-fork emblem.
