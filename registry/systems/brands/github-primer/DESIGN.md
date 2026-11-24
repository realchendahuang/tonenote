# DESIGN.md — GitHub Primer Engineering & Code-Review System (`@primer/primitives` v8+)

> Unofficial clean-room study grounded verbatim in **`@primer/primitives` v8+** official theme stylesheets (`light`, `dark`, `dark-dimmed`, `dark-high-contrast`, and `diffBlob` scales), live **`primer.style`** motion measurements (`80ms–120ms cubic-bezier(0.65, 0, 0.35, 1)`), and GitHub's official open-source **`Mona Sans`** typeface. All repositories (`foundry-org/edge-runtime`), pull requests, and contributors are fictional clean-room assets.

---

## 1. Utilitarian Engineering Architecture

GitHub Primer is built for **fast scanning, keyboard accessibility, and multi-hour code-review comfort** over decorative spectacle:

1. **Quad-Theme Precision (`Light` + 3 Official `Dark` Themes)**:
   - **Dark Default (`#0d1117` canvas / `#151b23` subtle / `#3d444d` border / `#f0f6fc` ink)**: Modern midnight workspace balancing crisp syntax contrast without pure black halation.
   - **Dark Dimmed (`#212830` canvas / `#262c36` subtle / `#3d444d` border / `#d1d7e0` ink)**: Low-contrast slate-blue dark mode calibrated for daytime review comfort.
   - **Dark High Contrast (`#010409` canvas / `#151b23` subtle / `#b7bdc8` crisp border / `#ffffff` ink)**: High-contrast accessibility mode featuring stark structural borders and lifted luminance semantics.
   - **Crisp Light (`#ffffff` canvas / `#f6f8fa` subtle / `#d1d9e0` border / `#1f2328` ink)**: Clean daylight readability with subtle `1px` box headers and soft tinted diff blobs.
2. **Strict `6px` Corner Geometry**: Buttons, repo cards, diff containers, branch dropdowns, skeletons, and inputs lock onto `--prm-radius: 6px`, reserving `9999px` pills strictly for **State Pills** (`Open / Merged / Closed / Draft`), **Issue Labels**, and **Tab Counters**.
3. **Unmistakable Engineering Semantics**:
   - **Action Green (`#1f883d` Light / `#238636` Dark)** = Primary constructive git actions (`Merge pull request`, `New issue`, `Submit review`) and `Open` state pills.
   - **Link Blue (`#0969da` Light / `#4493f8` Dark Default / `#478be6` Dark Dimmed / `#74b9ff` Dark HC)** = Code paths, branch refs, and hunk metadata, paired with `--prm-focus` (`#0969da` / `#1f6feb` / `#316dca` / `#409eff`) `2px solid` keyboard focus outlines.
   - **Merged Purple (`#8250df` Light / `#8957e5` Dark)** = `Merged` pull requests and completed workflows.
   - **Danger Red (`#cf222e` Light / `#f85149` Dark)** = `Closed / Failed` checks, destructive revocations, and diff deletions.

---

## 2. Four-Theme Official Token Matrix (`@primer/primitives` v8+)

| Semantic Role                             | Crisp Light (`:root`) | Dark Default (`.dark`) | Dark Dimmed (`.prm-theme-dark-dimmed`) | Dark High Contrast (`.prm-theme-dark-hc`) |
| :---------------------------------------- | :-------------------- | :--------------------- | :------------------------------------- | :---------------------------------------- |
| **Canvas (`--prm-bg`)**                   | `#ffffff`             | `#0d1117`              | `#212830`                              | `#010409`                                 |
| **Subtle Surface (`--prm-bg-subtle`)**    | `#f6f8fa`             | `#151b23`              | `#262c36`                              | `#151b23`                                 |
| **Inset Surface (`--prm-bg-inset`)**      | `#f6f8fa`             | `#010409`              | `#151b23`                              | `#010409`                                 |
| **Border (`--prm-border`)**               | `#d1d9e0`             | `#3d444d`              | `#3d444d`                              | `#b7bdc8`                                 |
| **Primary Ink (`--prm-fg`)**              | `#1f2328`             | `#f0f6fc`              | `#d1d7e0`                              | `#ffffff`                                 |
| **Muted Ink (`--prm-fg-muted`)**          | `#59636e`             | `#9198a1`              | `#9198a1`                              | `#b7bdc8`                                 |
| **Action Green (`--prm-green`)**          | `#1f883d`             | `#238636`              | `#347d39`                              | `#006222` (`fg #2bd853`)                  |
| **Link Blue (`--prm-blue-fg`)**           | `#0969da`             | `#4493f8`              | `#478be6`                              | `#74b9ff`                                 |
| **Focus Outline (`--prm-focus`)**         | `#0969da`             | `#1f6feb`              | `#316dca`                              | `#409eff`                                 |
| **Merged Purple (`--prm-purple`)**        | `#8250df`             | `#8957e5`              | `#8256d0`                              | `#6921d7` (`fg #d3abff`)                  |
| **Danger Red (`--prm-red-fg`)**           | `#d1242f`             | `#f85149`              | `#f47067`                              | `#ff9492`                                 |
| **Diff Add Line (`--prm-diff-add-line`)** | `#dafbe1`             | `rgba(46,160,67,0.16)` | `rgba(70,149,74,0.18)`                 | `rgba(43,216,83,0.22)`                    |
| **Diff Del Line (`--prm-diff-del-line`)** | `#ffebe9`             | `rgba(248,81,73,0.15)` | `rgba(229,83,75,0.18)`                 | `rgba(255,106,105,0.22)`                  |

---

## 3. Authentic Code Diff Engine Architecture

A genuine GitHub Primer interface is immediately recognizable by its **Diff Blob grammar**:

- **Hunk Header (`@@ -42,8 +42,11 @@`)**: Tinted blue (`--prm-diff-hunk-bg`) with a stronger gutter column (`--prm-diff-hunk-gutter`) and muted monospace context.
- **Addition (`+`) & Deletion (`−`) Gutters**: Dedicated dual-column old/new tabular line numbers shaded deeper than the code line (`--prm-diff-add-gutter` / `--prm-diff-del-gutter`) so eyes instantly scan diffs vertically.
- **Unified vs Split Toggle**: Seamlessly switches between compact single-stream review and side-by-side old/new code comparison, both wrapped in `min-w-0 overflow-x-auto` so `390px` mobile screens stay locked at zero horizontal overflow.
- **Inline Review Thread**: Embedded directly beneath any diff hunk inside a crisp `6px` bordered review card supporting live replies and `Resolve conversation` collapse.

---

## 4. Official `Mona Sans` Typography, Octicon Calibration & Boundary States

- **Display & UI Sans (`--prm-font-display`, `--prm-font-sans`)**: `"Mona Sans", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` — authentic open-source GitHub Mona Sans loaded from Google Fonts, with clean modern CJK fallback (zero Songti).
- **Code & Diff Stack (`--prm-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, "SF Mono", Menlo, monospace` with `.prm-tabular` (`tabular-nums`) for line numbers, commit SHAs, diff counts (`+48 −12`), and SSH key fingerprints.
- **Octicon-Calibrated `1.5px` Icons (`PrimerIcon`)**: `16px` primary optical grid with `1.5px` stroke keeps dense repository trees, PR tabs, and button counters crisp without heavy strokes.
- **Boundary States**:
  - **Focus-Visible**: `.prm-focus` / `.prm-btn:focus-visible` renders an immediate `2px solid var(--prm-focus)` outline.
  - **Loading**: `PrimerSpinner` (`.prm-spinner`), `PrimerButton` `loading` prop (`aria-busy="true"`), and `6px` `PrimerSkeleton` (`.prm-skeleton`).
  - **Validation Error**: `PrimerInput` applies `aria-invalid="true"`, switches border to `var(--prm-red-fg)`, and renders a `role="alert"` inline error message.

---

## 5. Utilitarian Motion Choreography (Live `primer.style` Measurements)

| Token             | Value                                  | Engineering Purpose                                                    |
| :---------------- | :------------------------------------- | :--------------------------------------------------------------------- |
| `--prm-dur-fast`  | `80ms cubic-bezier(0.65, 0, 0.35, 1)`  | Live `primer.style` button color, fill, bg & border transitions        |
| `--prm-dur-base`  | `120ms cubic-bezier(0.65, 0, 0.35, 1)` | Unified/Split diff toggle, tab indicator, branch selector active state |
| `--prm-dur-panel` | `180ms cubic-bezier(0.33, 1, 0.68, 1)` | Inline review comment box, merge box state change, dropdown reveal     |

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** mix deprecated Primer v7 dark hexes (`#161b22`, `#30363d`, `#e6edf3`, `#58a6ff`, `#22272e`, `#0a0c10`) with current v8+ functional tokens.
- **DO NOT** apply neon glows, heavy blurred drop shadows, or bubbly `20px` card radii — Primer relies on crisp `1px` borders, `6px` radii, and disciplined surface contrast.
- **DO NOT** bounce buttons, code diffs, or file trees with spring overshoot — adhere strictly to `80ms–120ms` utilitarian curves.
- **DO NOT** use proprietary GitHub Octocat logos — use the clean-room `PrimerForgeMark` geometric git-fork emblem.
