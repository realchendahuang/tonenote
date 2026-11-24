# DESIGN.md — Qwen Violet-Indigo & Live Artifacts Design System

> Unofficial open-source design study grounded in **Qwen Chat** (`chat.qwen.ai`), **Qwen3** open-weight releases (`qwenlm.github.io`, `github.com/QwenLM/Qwen3`), and **DashScope** studio surfaces. Captures Qwen's cool lavender-neutral surface ladder (`#ffffff` / `#f7f8fc` / `#f2f3f9` / `#eaeaf4` Light; `#111218` / `#181a22` / `#21232e` / `#2a2d3b` Dark), signature Qwen Violet-Indigo (`#615ced` Light / `#7873f5` Dark), tunable **Thinking-Budget** (`0K` / `4K` / `16K` / `32K` tokens) controls, and synchronized **Live Artifacts** split-pane rendering. Uses the hexagonal prism emblem `QwenPrismMark` with zero proprietary Qwen trademark assets.

---

## 1. Philosophy & Visual Thesis: Prismatic Clarity, Tunable Reasoning

Qwen's product aesthetic bridges approachable bilingual chat and serious open-weight engineering workbenches through **cool lavender-tinted neutrality paired with crisp violet-indigo precision**:

1. **Cool Lavender-Neutral Surfaces**: Rather than stark sterile gray or warm parchment, Qwen's chrome carries a subtle indigo-lavender undertone. Light Mode steps cleanly from `#ffffff` (`--qw-bg-canvas`) → `#f7f8fc` (`--qw-bg-sidebar`) → `#f2f3f9` (`--qw-bg-surface`) → `#eaeaf4` (`--qw-bg-subtle`) with `#e3e5f0` hairlines; Dark Mode steps through `#111218` → `#181a22` → `#21232e` → `#2a2d3b` with `#313445` borders.
2. **Focused Violet-Indigo Signal (`#615ced` / `#7873f5`)**: Qwen Indigo directs attention to high-agency actions — active model selector pills (`Qwen3-Max`, `Qwen3-Coder`, `Qwen-VL`, `QwQ-Thinking`), the active Thinking-Budget step, circular send buttons, and synced Artifact cards — never smeared across full-screen rainbow gradients.
3. **Explicit Thinking Budget + Live Artifacts Split**: Reasoning depth is user-controllable (`0K` direct, `4K` light, `16K` balanced, `32K` extended) and paired with a dedicated right-hand split pane that renders interactive HTML/TSX Artifacts live alongside syntax-clean code.

---

## 2. Color & Surface Hierarchy (Complete `:root` + `.dark` Token Table)

| Token (`tokens.css`) | Light Mode (`:root` Default) | Dark Mode (`.dark`) | Product & Workbench Role |
| :-- | :-- | :-- | :-- |
| `--qw-bg` / `--qw-bg-canvas` | `#ffffff` | `#111218` | Primary viewport canvas, thread backdrop, studio shell |
| `--qw-bg-sidebar` | `#f7f8fc` | `#181a22` | Collapsible chat history rail, Live Artifacts preview stage |
| `--qw-bg-surface` | `#f2f3f9` | `#21232e` | Composer well, form inputs, segmented switches, metric tiles |
| `--qw-bg-subtle` | `#eaeaf4` | `#2a2d3b` | Inline code chips, neutral badges, `.qw-skeleton` |
| `--qw-bg-elevated` | `#ffffff` | `#21232e` | Floating cards, preview frames, active segment pills |
| `--qw-bg-hover` | `#e6e8f4` | `#2b2e3d` | Sidebar active thread row, hover washes |
| `--qw-bg-bubble` | `#f0efff` | `#27254a` | Right-aligned user prompt bubble in chat |
| `--qw-bg-code` / `--qw-bg-code-banner` | `#f7f8fc` / `#edeef7` | `#0d0e14` / `#1b1d28` | Artifact source panel body & file header bar |
| `--qw-ink` / `--qw-ink-body` | `#14151f` / `#222434` | `#f3f4fa` / `#dfe1ee` | Primary headings/UI ink & assistant reading prose |
| `--qw-ink-secondary` | `#474a5e` | `#c2c5d8` | Reasoning trace paragraphs, inactive pills, descriptions |
| `--qw-ink-muted` / `--qw-ink-placeholder` | `#5a5d72` / `#7d8096` | `#a4a8bd` / `#757990` | AA-calibrated captions & timestamps; placeholder strictly for input hints |
| `--qw-primary` / `--qw-primary-hover` | `#615ced` / `#514bd8` | `#7873f5` / `#615ced` | Primary buttons, circular send disc, active budget segment |
| `--qw-primary-active` / `--qw-primary-fg` | `#433dc4` / `#ffffff` | `#8b87f8` / `#ffffff` | Pressed primary fill & crisp white foreground ink |
| `--qw-primary-text` | `#514bd8` | `#a29eff` | Active model pills, inline links, active tab text, Artifact version tags |
| `--qw-primary-soft` / `--qw-primary-soft-hover` | `#f0efff` / `#e5e3ff` | `#27254a` / `#322f5e` | Active model pill fill, synced Artifact card backing, soft buttons |
| `--qw-primary-border` / `--qw-think-rail` | `#c8c5fb` / `#c8c5fb` | `#4d498c` / `#4d498c` | Active pill perimeter & collapsible thinking-budget left vertical rail |
| `--qw-success` / `--qw-success-ink` / `--qw-success-soft` | `#16a34a` / `#15803d` / `#eafaf0` | `#22c55e` / `#6ee79a` / `#153323` | Healthy inference SLA, verified auth, Apache-2.0 ready badges |
| `--qw-warning` / `--qw-warning-ink` / `--qw-warning-soft` | `#d97706` / `#b45309` / `#fef6e7` | `#f59e0b` / `#fcd34d` / `#342510` | GPU utilization alert threshold, low token-bucket warning |
| `--qw-danger` / `--qw-danger-ink` / `--qw-danger-soft` | `#dc2626` / `#b91c1c` / `#fef2f2` | `#ef4444` / `#fca5a5` / `#3d1519` | Form validation alerts (`.qw-input-error`), revoked DashScope keys |
| `--qw-border` / `--qw-border-strong` / `--qw-border-subtle` | `#e3e5f0` / `#cdd0e2` / `rgba(20,21,31,0.06)` | `#313445` / `#43475e` / `rgba(255,255,255,0.07)` | Split dividers, resting inputs, card hairlines |
| `--qw-border-focus` / `--qw-border-danger` | `#615ced` / `rgba(220,38,38,0.4)` | `#a29eff` / `rgba(239,68,68,0.45)` | Focus rings & error perimeters |
| `--qw-ambient-top` / `--qw-ambient-side` / `--qw-grid-line` | Soft iris wash + `4.5%` grid | Deep indigo wash + `4.5%` grid | `.qw-prism-horizon` landing entry atmosphere |

---

## 3. Typography & Bilingual Hierarchy

- **Display Stack (`--qw-font-display`)**: `"Plus Jakarta Sans", "Inter", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", system-ui, -apple-system, sans-serif` — clean geometric proportions for bilingual hero titles, studio headers, and model family names.
- **UI & Chat Prose Stack (`--qw-font-sans`)**: `"Inter", "Plus Jakarta Sans", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", system-ui, -apple-system, sans-serif` — balanced legibility across chat threads, collapsible thinking blocks, and compact parameter drawers.
- **Code & Token Telemetry Stack (`--qw-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — paired with `.qw-tabular` for thinking-budget tiers (`0K` / `4K` / `16K` / `32K`), Artifact HTML/TSX source panes, DashScope base URLs, and TPS/TTFT readouts.

| Role | Token / Utility | Size / Leading | Weight & Tracking | Usage |
| :-- | :-- | :-- | :-- | :-- |
| **Entry Display H1** | `--qw-font-display` | `30px–42px` / `1.18` | `600`, `-0.03em` | Landing headline over `.qw-prism-horizon` |
| **Workbench Heading** | `--qw-font-display` | `18px–22px` / `1.28` | `600`, `-0.02em` | Studio titles, DashScope settings headers |
| **Chat Reading Prose** | `--qw-font-sans` | `14.5px` / `1.72` | `400`, `0` | Bubble-free assistant responses on `--qw-bg-canvas` |
| **Thinking Readout** | `--qw-font-sans` | `13px` / `1.68` | `400`, `0` | Collapsible reasoning steps in `--qw-ink-secondary` |
| **Model Pills & Controls** | `--qw-font-sans` | `12px–13.5px` / `1.4` | `500`, `0` | `QwModelPill`, Preview/Code tabs, form controls |
| **Code & Telemetry** | `--qw-font-mono` + `.qw-tabular` | `11px–12.5px` / `1.6` | `400–600`, `tabular-nums` | Live Artifacts code pane, budget tiers, API endpoints |

---

## 4. Layout Rhythm, Geometry & Elevation

1. **Radii Scale**:
   - `--qw-radius-sm` (`8px`): inputs, sidebar items, Preview/Code toggle segments, inline badges, code copy actions.
   - `--qw-radius-md` (`12px`): clickable Artifact cards, fenced code panes, KPI metric tiles, thinking-budget drawer.
   - `--qw-radius-lg` (`16px`): user prompt bubbles, preview frames, auth & settings cards (`--qw-shadow-card`).
   - `--qw-radius-composer` (`20px`): signature floating Qwen composer housing the inline thinking-budget control (`--qw-shadow-composer`).
   - `--qw-radius-pill` (`9999px`): `QwModelPill`, starter prompt chips, send disc, status badges, toggle switches.
2. **Signature Split Layout (Chat + Live Artifacts)**: Collapsible `236px` `--qw-bg-sidebar` rail + flexible chat thread pane + `42%` right-hand **Live Artifacts Split Preview** over `--qw-bg-sidebar` with instant Preview/Code toggle and full-width expand control.
3. **Artifacts Studio Split**: Dedicated `50/50` workbench pairing syntax-clean HTML/TSX code + DashScope/vLLM parameter controls on the left with a responsive Desktop/Mobile interactive preview stage on the right.

---

## 5. Component Rules, 7-State Matrix & Motion Choreography

- **Canonical Primitives**: `QwenPrismMark`, `QW_MODELS`, `QwIcon`, `QwButton`, `QwModelPill`, `QwThinkingBudgetSlider`, `QwSendButton`, `QwThinkingBlock`, `QwTextField`, `QwBadge`, `QwSwitch`, `QwCard`, `QwSpinner`, `QwSkeleton`.

| Component | Default | Hover | Active / Focus-Visible | Disabled / Loading / Error |
| :-- | :-- | :-- | :-- | :-- |
| **`QwButton` (`primary`)** | `--qw-primary` fill, `--qw-primary-fg` ink | `--qw-primary-hover` (`120ms`) | `scale(0.975)` (`.qw-control`); `--qw-shadow-focus` | `disabled`: `opacity: 0.45`; `loading`: `<QwSpinner>` |
| **`QwModelPill`** | `--qw-bg-elevated`, `1px` `--qw-border`, `--qw-ink-secondary` | Subtle tint (`120ms`) | Active (`aria-pressed="true"`): `--qw-primary-soft` + `--qw-primary-border` + `--qw-primary-text` | Compact variant hides context window on tight widths |
| **`QwThinkingBudgetSlider`** | Segmented `0K` / `4K` / `16K` / `32K` + range track | Pill highlight (`120ms`) | Selected tier fills `--qw-primary` + `--qw-primary-fg`; accessible `aria-valuetext` | `0K` cleanly signals zero thinking-token direct mode |
| **`QwTextField`** | `--qw-bg-surface`, `1px` `--qw-border` | Border sharpens (`120ms`) | `.qw-composer-ring`: `--qw-border-focus` + `--qw-shadow-focus` | `.qw-input-error`: `--qw-danger` + `--qw-shadow-danger`, `aria-invalid`, `role="alert"` |
| **`QwThinkingBlock`** | Collapsed chip with token usage & duration | Soft surface hover | `aria-expanded="true"` reveals trace via `.qw-msg-in` beside `--qw-think-rail` | Active reasoning indicator pulses with `.qw-think-pulse` |

### Motion Tokens

- `--qw-dur-fast` (`120ms`) with `--qw-ease-io` / `--qw-ease-prism`: model pills, budget steps, button press scale.
- `--qw-dur-base` (`180ms`): focus ring expansion (`--qw-shadow-focus`), Preview/Code tab switch.
- `--qw-dur-panel` (`240ms`) with `--qw-ease-prism` (`cubic-bezier(0.22, 1, 0.36, 1)`): chat turn entrance (`.qw-msg-in`) and Live Artifacts split-panel slide-in (`.qw-panel-in`).
- Every animation and transition collapses to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Discipline

Every foreground/background pair across both `:root` and `.dark` is mathematically verified against **WCAG 2.1 AA (`>= 4.5:1` normal text, `>= 3.0:1` UI components)**:

- **Light Mode (`:root`)**:
  - `--qw-ink` (`#14151f`) on `--qw-bg` (`#ffffff`) = **`18.15:1`** (AAA); `--qw-ink-body` (`#222434`) on `#ffffff` = **`15.33:1`** (AAA).
  - `--qw-ink-secondary` (`#474a5e`) on `#ffffff` = **`8.72:1`** (AAA); on `--qw-bg-surface` (`#f2f3f9`) = **`7.87:1`** (AAA).
  - `--qw-ink-muted` (`#5a5d72`) on `#ffffff` = **`6.47:1`** (AA+); on `--qw-bg-surface` (`#f2f3f9`) = **`5.85:1`** (AA). `--qw-ink-placeholder` (`#7d8096`) is strictly restricted to non-essential input placeholders.
  - `--qw-primary-fg` (`#ffffff`) on `--qw-primary` (`#615ced`) = **`4.93:1`** (AA normal text & UI controls).
  - `--qw-primary-text` (`#514bd8`) on `#ffffff` = **`6.27:1`** (AA+); on `--qw-primary-soft` (`#f0efff`) = **`5.52:1`** (AA).
  - Semantic status pills: `--qw-success-ink` on `--qw-success-soft` = **`4.64:1`**; `--qw-warning-ink` on `--qw-warning-soft` = **`4.67:1`**; `--qw-danger-ink` on `--qw-danger-soft` = **`5.91:1`**.
- **Dark Mode (`.dark`)**:
  - `--qw-ink` (`#f3f4fa`) on `--qw-bg` (`#111218`) = **`17.03:1`** (AAA); `--qw-ink-body` (`#dfe1ee`) on `#111218` = **`14.37:1`** (AAA).
  - `--qw-ink-secondary` (`#c2c5d8`) on `#111218` = **`10.92:1`** (AAA); `--qw-ink-muted` (`#a4a8bd`) on `#111218` = **`7.93:1`** (AAA) and on `--qw-bg-surface` (`#21232e`) = **`6.63:1`** (AA+).
  - `--qw-primary-text` (`#a29eff`) on `#111218` = **`7.90:1`** (AAA) and on `--qw-primary-soft` (`#27254a`) = **`6.12:1`** (AA+).
  - `--qw-primary-fg` (`#ffffff`) on `--qw-primary` (`#7873f5`) = **`3.77:1`** (passes WCAG UI component contrast `>= 3.0:1`).
  - Semantic status pills: `--qw-success-ink` on `--qw-success-soft` = **`8.86:1`**; `--qw-warning-ink` on `--qw-warning-soft` = **`10.27:1`**; `--qw-danger-ink` on `--qw-danger-soft` = **`8.38:1`**.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** drown interfaces in loud neon purple-pink-cyan AI gradients — keep lavender tinting subtle inside `--qw-bg-sidebar`, `--qw-primary-soft`, and `.qw-prism-horizon`, reserving solid `#615ced` / `#7873f5` for high-signal controls.
2. **DO NOT** hardcode raw light-mode hex literals inside scene components — always consume semantic `--qw-*` CSS custom properties so `:root` and `.dark` polarities flip without broken surfaces.
3. **DO NOT** use `--qw-ink-placeholder` (`#7d8096` / `#757990`) for readable metadata, token counts, or timestamps — always use `--qw-ink-muted` or `--qw-ink-secondary`.
4. **DO NOT** collapse the **Thinking-Budget** readout and the final answer into identical visual styling — keep reasoning traces collapsible behind `--qw-think-rail` in `--qw-ink-secondary`, visually distinct from primary prose and clickable Artifact cards.
5. **DO NOT** render raw unformatted Markdown syntax inside UI strings — author structured semantic elements (`<strong>`, `<code>`, fenced `<pre>`) directly.
6. **DO NOT** drop `min-w-0` or `overflow-x-auto` on split panes, code panels, or endpoint snippets — narrow viewports must remain strictly free of horizontal overflow.
7. **DO NOT** copy official Qwen or Alibaba Cloud proprietary trademark SVGs — use `QwenPrismMark` or the host application's own brand mark.
