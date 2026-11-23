# DESIGN.md — JetBrains Ring UI Design System (Forgeline DevSuite Spec)

> Unofficial clean-room token-normalized study grounded in **JetBrains Ring UI** (`github.com/JetBrains/ring-ui`, `jetbrains.github.io/ring-ui/`, Apache-2.0), the **IntelliJ New UI / Islands** dark-and-light surface hierarchy, and **JetBrains Mono** (`github.com/JetBrains/JetBrainsMono`, SIL OFL-1.1). Engineered for web-based IDE companions, structured issue trackers, CI/CD build pipeline inspectors, and VCS permission consoles: `#1e1f22` / `#2b2d30` / `#393b40` dark island surfaces paired with crisp `#f7f8fa` / `#ffffff` Light mode, `#3574f0` Islands cobalt focus indicators, `28px–32px` compact toolbars, Query Assist syntax bars, and verified WCAG 2.1 AA contrast across every text, badge, and button state. All entities (`Forgeline DevSuite` / 锻线研发套件) are clean-room fictional domains with zero JetBrains trademarks or product logos.

---

## 1. Philosophy & Visual Thesis: Islands Precision for Full-Day Engineering

Developer web tools sit side-by-side with desktop IDEs for eight to ten hours a day. When an issue tracker, CI/CD pipeline console, or code review workspace feels like an inflated marketing dashboard—full of 48px pill buttons, pastel hero banners, and low-contrast gray borders—engineers lose spatial memory every time they Alt-Tab out of their editor. JetBrains Ring UI and the IntelliJ Islands aesthetic resolve that friction by bringing desktop IDE ergonomics directly to the browser.

1. **Separated "Islands" Surface Architecture (`#1e1f22` → `#2b2d30` → `#393b40`)**: Rather than carving a single flat sheet with heavy black gridlines, the workspace places floating functional islands (`--jbr-surface`) on a deeper neutral canvas (`--jbr-bg`) with disciplined `6px–8px` outer radii (`--jbr-radius-md`, `--jbr-radius-lg`) and hairline `1px` borders (`--jbr-border`). Recessed inputs, Query Assist search wells, and compiler log panes sink into `--jbr-surface-inset` (`#18191c` dark / `#f0f1f4` light) so writable syntax bars and log streams detach immediately from surrounding chrome.
2. **Compact `28px–32px` IDE Toolbar Discipline**: Standard buttons, segmented view switches, branch pickers, and Query Assist bars lock to `--jbr-control-h` (`28px`) or `--jbr-control-h-lg` (`32px`), with `--jbr-control-h-sm` (`24px`) reserved for inline table actions and build-stage triggers. This compact cadence exposes 25–35% more vertical issue rows and compiler log lines inside a standard 14-inch laptop viewport without cramping click targets.
3. **Islands Cobalt Focus Discipline (`#3574f0` + AA `#2a63d4`)**: Color serves exclusively as operational telemetry. Pure neutral slates carry 90% of the visual field; Islands Cobalt (`--jbr-brand-cobalt: #3574f0`) highlights active tool-window tabs, keyboard focus borders, and query syntax operators, while AA-calibrated `--jbr-primary` (`#2a63d4`) powers solid action CTAs so white labels maintain `5.48:1` legibility even at `12px` font size.
4. **Structured Syntax Over Freeform Search**: Signature Ring UI interfaces elevate plain text boxes into typed developer instruments—Query Assist bars with syntax-highlighted `field: value` chips, monospace issue keys (`CORE-2418`), tabular build durations (`02m 18s`), and connected build-chain cards where failing stages surface their exact exit code before an engineer even opens the full log.

---

## 2. Color & Surface Hierarchy (`.dark` Default + `:root` Light)

Every surface, brand cobalt accent, semantic build state, ink tier, border, and shadow token is mirrored symmetrically across Dark Mode (`.dark`, default IntelliJ New UI posture) and Light Mode (`:root`, crisp IntUI Light posture). All 25 semantic color and geometry token rows below map 1:1 to `tokens.css`:

| CSS Token (`tokens.css`)                     | Dark Mode (`.dark`, Default)            | Light Mode (`:root`)                    | Developer Workbench Semantic Role                                                             |
| :------------------------------------------- | :-------------------------------------- | :-------------------------------------- | :-------------------------------------------------------------------------------------------- |
| `--jbr-bg`                                   | `#1e1f22`                               | `#f7f8fa`                               | Primary IDE workspace canvas backdrop beneath floating islands                                |
| `--jbr-surface`                              | `#2b2d30`                               | `#ffffff`                               | Island panels, tool windows, issue tables, pipeline stage cards                               |
| `--jbr-surface-elevated`                     | `#393b40`                               | `#ebecf0`                               | Secondary toolbar strips, active tab trays, button surfaces, skeleton shimmers                |
| `--jbr-surface-hover`                        | `#43454a`                               | `#dfe1e5`                               | Compact table row hover washes and secondary button hover fill                                |
| `--jbr-surface-inset`                        | `#18191c`                               | `#f0f1f4`                               | Recessed Query Assist input wells, VCS URL fields, search strips                              |
| `--jbr-surface-code`                         | `#1a1b1e`                               | `#f2f3f6`                               | Compiler log consoles, stack trace viewers, artifact checksum blocks                          |
| `--jbr-ink`                                  | `#f2f3f5`                               | `#1e1f22`                               | Primary headings, issue summaries, active stage names, form values                            |
| `--jbr-ink-secondary`                        | `#c6c9d2`                               | `#494b57`                               | Body prose, build descriptions, reviewer comments, property values                            |
| `--jbr-ink-muted`                            | `#a5aab8`                               | `#5b5f6e`                               | Table column headers, branch metadata, timestamps, helper text                                |
| `--jbr-brand-cobalt`                         | `#3574f0`                               | `#3574f0`                               | Signature Islands Cobalt accent for tab underlines, SVG strokes, brand indicator              |
| `--jbr-primary` / `--jbr-primary-hover`      | `#2a63d4` / `#316de0`                   | `#2a63d4` / `#2253b8`                   | AA-calibrated solid cobalt primary CTA fill and hover state                                   |
| `--jbr-primary-ink` / `--jbr-primary-soft`   | `#96bdff` / `rgba(53, 116, 240, 0.2)`   | `#2155bd` / `rgba(53, 116, 240, 0.14)`  | Query syntax keys, clickable issue IDs, active pill badges, selection washes                  |
| `--jbr-ink-on-primary`                       | `#ffffff`                               | `#ffffff`                               | High-contrast label ink on `--jbr-primary` and `--jbr-primary-hover`                          |
| `--jbr-success` / `--jbr-success-hover`      | `#207a43` / `#25874b`                   | `#207a43` / `#196336`                   | Passing build verification CTA and green merge action fill                                    |
| `--jbr-success-ink` / `--jbr-success-soft`   | `#7ee0a4` / `rgba(56, 168, 99, 0.18)`   | `#1b6a3a` / `rgba(32, 122, 67, 0.13)`   | Passing test badges, merged PR pills, healthy runner tags (`--jbr-ink-on-success`: `#ffffff`) |
| `--jbr-warning` / `--jbr-warning-hover`      | `#e08b1f` / `#f09c32`                   | `#e08b1f` / `#c87814`                   | Caution / flaky-test action fill (`--jbr-ink-on-warning`: `#18191c` dark / `#1e1f22` light)   |
| `--jbr-warning-ink` / `--jbr-warning-soft`   | `#fcc46f` / `rgba(224, 139, 31, 0.18)`  | `#7e4908` / `rgba(224, 139, 31, 0.16)`  | Queued runner tags, flaky warning banners, deprecation notices                                |
| `--jbr-danger` / `--jbr-danger-hover`        | `#c9343b` / `#d63e45`                   | `#c9343b` / `#ad282f`                   | Cancel build / revoke PAT destructive CTA (`--jbr-ink-on-danger`: `#ffffff`)                  |
| `--jbr-danger-ink` / `--jbr-danger-soft`     | `#ffa3a7` / `rgba(227, 84, 91, 0.18)`   | `#b0262d` / `rgba(201, 52, 59, 0.13)`   | Failed build stage badges, compiler errors, inline `role="alert"` validation text             |
| `--jbr-purple` / `--jbr-purple-ink`          | `#9d7cf0` / `#d1c0ff`                   | `#7346c9` / `#5e35ad`                   | Release branch tags, feature-flag metadata, VCS tag pills (`--jbr-purple-soft` wash)          |
| `--jbr-border` / `--jbr-border-strong`       | `#393b40` / `#4e5157`                   | `#d3d5db` / `#b4b8c2`                   | `1px` island boundaries, toolbar dividers, secondary button outlines                          |
| `--jbr-border-focus` / `--jbr-border-danger` | `#6b9eff` / `rgba(255, 163, 167, 0.55)` | `#3574f0` / `rgba(201, 52, 59, 0.55)`   | Active keyboard focus rim and invalid form input frame                                        |
| `--jbr-divider`                              | `rgba(255, 255, 255, 0.1)`              | `rgba(30, 31, 34, 0.1)`                 | Hairline separators between issue rows, inspector sections, and toolbar groups                |
| `--jbr-shadow-card` / `--jbr-shadow-popover` | Subtle dark depth + 4% top hairline     | Subtle crisp ambient drop + 6% hairline | Island card separation vs floating Query Assist autocomplete popovers                         |
| `--jbr-shadow-focus` / `--jbr-shadow-danger` | `0 0 0 2px rgba(107, 158, 255, 0.48)`   | `0 0 0 2px rgba(53, 116, 240, 0.42)`    | Non-shifting `2px` outer focus halo and destructive error ring                                |

---

## 3. Typography & CJK Discipline

Developer web interfaces interleave English technical terms, camelCase identifiers, Query Assist syntax (`#Unresolved subsystem: Compiler`), numeric build telemetry, and Simplified Chinese descriptions within the same line. Typography must maintain razor-sharp horizontal rhythm across both scripts:

- **Interface & Chrome Stack (`--jbr-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Inter's tall x-height and open apertures mirror IntelliJ New UI's native readability at compact `12px–13px` control sizes, while placing `"PingFang SC"`, `"Noto Sans SC"`, and `"Hiragino Sans GB"` immediately behind Inter prevents harsh serif/Songti fallbacks on macOS, Windows, and Linux.
- **Code, Query & Telemetry Stack (`--jbr-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`. Built specifically for reading source code and compiler output under SIL OFL-1.1, JetBrains Mono keeps issue keys (`CORE-2418`), Git branches (`release/26.2`), commit SHAs (`9a4c1ef`), exit codes, and Query Assist predicates effortlessly scannable.
- **Mixed CJK/Latin Line-Height Discipline**: English-only toolbar labels and table headers stay crisp at `line-height: 1.25–1.35`, whereas Chinese prose inside issue descriptions, build diagnostics, and permission summaries enforces `line-height: 1.55–1.65` with slightly open glyph breathing so dense paragraphs never collide vertically.
- **Strict Tabular Figures (`.jbr-tabular`)**: Apply `.jbr-tabular` (`font-variant-numeric: tabular-nums`) to every build number (`#4812`), duration (`02m 18s`), test pass counter (`1,428 / 1,430`), artifact byte size (`42.8 MB`), and runner utilization gauge so live refreshes never shift table columns horizontally.

| Type Role                       | Font Token        | Size / Line-Height  | Weight    | Engineering Workbench Application                                            |
| :------------------------------ | :---------------- | :------------------ | :-------- | :--------------------------------------------------------------------------- |
| **Suite Overview Heading**      | `--jbr-font-sans` | `20px–24px` / `1.2` | `600`     | Landing workspace title, project dashboard banner                            |
| **Island Tool-Window Title**    | `--jbr-font-sans` | `13px–14px` / `1.3` | `600`     | Island card headers, build stage titles, inspector pane headers              |
| **Toolbar & Table Row Label**   | `--jbr-font-sans` | `12px–13px` / `1.4` | `400–500` | `28px–32px` button text, issue titles, segmented tab labels, form labels     |
| **Dense Table TH / Micro Meta** | `--jbr-font-sans` | `11px` / `1.25`     | `600`     | Uppercase tracked table column headers, section captions (`--jbr-ink-muted`) |
| **Issue Key / Query / Log**     | `--jbr-font-mono` | `11px–12px` / `1.5` | `400–600` | `CORE-2418` keys, Query Assist syntax tokens, compiler stdout/stderr streams |

---

## 4. Layout Rhythm, Density & 390px Safety

1. **Three-Tier Compact Control Height Scale**: Standard toolbar buttons, select triggers, segmented tabs, and Query Assist inputs lock to `--jbr-control-h` (`28px`). Primary form submissions and top-level search bars step up to `--jbr-control-h-lg` (`32px`), while inline issue-row actions and compact build step buttons use `--jbr-control-h-sm` (`24px`).
2. **Islands Radius Hierarchy**: Use `--jbr-radius-xs` (`3px`) for monospace status pills and query tokens, `--jbr-radius-sm` (`4px`) for buttons, segmented switches, and recessed input fields, `--jbr-radius-md` (`6px`) for nested build stage cards and callout alerts, `--jbr-radius-lg` (`8px`) for top-level Islands panels sitting on `--jbr-bg`, and `--jbr-radius-pill` (`9999px`) strictly for live runner heartbeat dots and toggle thumbs.
3. **Islands Spatial Gutter Rhythm**: Separate adjacent tool-window islands with consistent `12px` (`gap-3`) canvas gutters so `--jbr-bg` breathes around every `--jbr-surface` panel. Avoid stacking multiple nested bordered cards deeper than two levels; inside an island, use `--jbr-divider` hairlines or `--jbr-surface-code` / `--jbr-surface-inset` wells instead of heavy outer frames.
4. **390px & 540px Narrow Viewport Safety**:
   - Every scene root applies `overflow-x-hidden` and every CSS Grid column / flex child enforces `min-w-0` so long commit SHAs, Git branch names, and Query Assist expressions truncate or wrap cleanly rather than blowing out the viewport width.
   - Multi-column issue trackers, build-agent quota matrices, and compiler log streams MUST sit inside `overflow-x-auto` containers with crisp horizontal scrolling on `390px` phones.
   - Compact `28px` toolbars and Query Assist filter chips use `flex-wrap` with clean `gap-1.5` vertical cadence when wrapping onto two rows at `390px`–`540px`.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **Clean-Room Brand Mark & Iconography**: `ForgelineMark` (geometric interlocking dual-ring node mark in Islands Cobalt, zero JetBrains logos) and `JbrIcon` wrapping `lucide-react` at calibrated `1.65px` stroke width (`xs:12px`, `sm:14px`, `md:16px`, `lg:20px`).
- **Compact `28px–32px` Controls**: `JbrButton` (`default`, `primary`, `success`, `warning`, `danger`, `ghost`) across `sm (24px)`, `md (28px)`, and `lg (32px)` sizes with `.jbr-btn-motion`, `.jbr-focus-ring`, and embedded `JbrSpinner`.
- **Islands Containers & Toolbars**: `JbrIsland` (floating `--jbr-surface` container with `--jbr-radius-lg`, compact header bar, optional cobalt active stripe), `JbrSegmentedTabs` (28px IDE tool-window mode switcher), and `JbrAlert` (four-tone operational banner with icon and action slot).
- **Developer Instruments**: `JbrQueryBar` (recessed `--jbr-surface-inset` Query Assist input pairing syntax tokens like `project: CORE` with live free-text search and clear/execute buttons), `JbrTag` (monospace status/subsystem pills with optional live dot and interactive `aria-pressed` filter state), `JbrInput` (recessed validated field with `aria-invalid` and inline `role="alert"`), `JbrSwitch`, and `JbrSkeleton`.

### 7-State Interactive Boundary Matrix

| Component                  | Default                                                          | Hover                           | Focus-Visible                                                  | Active / Selected                       | Disabled / Loading / Error                                                    |
| :------------------------- | :--------------------------------------------------------------- | :------------------------------ | :------------------------------------------------------------- | :-------------------------------------- | :---------------------------------------------------------------------------- |
| **`JbrButton` Default**    | `--jbr-surface-elevated` + `1px` `--jbr-border` + `--jbr-ink`    | `--jbr-surface-hover` (`100ms`) | `.jbr-focus-ring`: `--jbr-border-focus` + `--jbr-shadow-focus` | `--jbr-border-strong` crisp depression  | `opacity-45 cursor-not-allowed`; `loading` renders `JbrSpinner` + `aria-busy` |
| **`JbrButton` Primary**    | `--jbr-primary` (`#2a63d4`) + `--jbr-ink-on-primary` (`#ffffff`) | `--jbr-primary-hover` (`100ms`) | `--jbr-shadow-focus` outer cobalt halo                         | `brightness-95` crisp tactile feedback  | Preserves exact `28px` / `32px` height when switching to loading state        |
| **`JbrQueryBar` / Input**  | `--jbr-surface-inset` + `1px` `--jbr-border`                     | `--jbr-border-strong`           | `.jbr-input-shell:focus-within` cobalt rim + glow              | Caret active + syntax token highlight   | `.jbr-input-error` (`--jbr-danger` + `--jbr-shadow-danger`) + `role="alert"`  |
| **`JbrTag` (Interactive)** | Soft semantic tint + AA `-ink`, `--jbr-radius-xs`                | Elevated border contrast        | `.jbr-focus-ring`                                              | `aria-pressed="true"` + cobalt outline  | Compact `20px–22px` height with `.jbr-tabular`                                |
| **Issue / Runner Row**     | `--jbr-surface` + `1px` `--jbr-divider`                          | `--jbr-surface-hover` (`100ms`) | Keyboard button focus ring                                     | `--jbr-primary-soft` + `2px` cobalt bar | Zero-match empty island with one-click Reset Query CTA                        |

### Deterministic IDE Motion Choreography

| Token             | Value                        | Choreography Role                                                                                         |
| :---------------- | :--------------------------- | :-------------------------------------------------------------------------------------------------------- |
| `--jbr-dur-fast`  | `100ms`                      | Compact button hovers, segmented tab switches, query chip toggles (`.jbr-btn-motion`, `.jbr-input-shell`) |
| `--jbr-dur-panel` | `160ms`                      | Split detail island mounts, build log panel transitions (`.jbr-panel-in`)                                 |
| `--jbr-dur-build` | `240ms`                      | Build stage progress bar fill updates and pipeline dependency emphasis                                    |
| `--jbr-ease-snap` | `cubic-bezier(0.2, 0, 0, 1)` | Crisp desktop deceleration with zero spring overshoot or playful wobble                                   |

All custom transitions and keyframes (`jbr-panel-in`, `jbr-pulse-runner`, `jbr-spin`, `jbr-shimmer`) honor `@media (prefers-reduced-motion: reduce)` by collapsing duration to `0.01ms` and iteration count to `1`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background pair across Dark Mode (`.dark`, default) and Light Mode (`:root`) is mathematically verified to meet or exceed **WCAG 2.1 AA (`>= 4.5:1`)** for normal and small developer text (`11px–13px`), including muted metadata on elevated surfaces, hover button fills, and alpha-composited soft tags:

- **Dark Mode (`.dark`, Default) Surface & Ink Contrast**:
  - `--jbr-ink` (`#f2f3f5`) on `--jbr-bg` (`#1e1f22`) = **`14.84:1`** (AAA); on `--jbr-surface` (`#2b2d30`) = **`12.44:1`**; on `--jbr-surface-elevated` (`#393b40`) = **`10.10:1`**.
  - `--jbr-ink-secondary` (`#c6c9d2`) on `--jbr-surface` (`#2b2d30`) = **`8.34:1`**; on `--jbr-surface-elevated` (`#393b40`) = **`6.77:1`**.
  - `--jbr-ink-muted` (`#a5aab8`) on `--jbr-bg` (`#1e1f22`) = **`7.10:1`**; on `--jbr-surface` (`#2b2d30`) = **`5.95:1`**; on `--jbr-surface-elevated` (`#393b40`) = **`4.83:1`**; on `--jbr-surface-inset` (`#18191c`) = **`7.57:1`**.
- **Light Mode (`:root`) Surface & Ink Contrast**:
  - `--jbr-ink` (`#1e1f22`) on `--jbr-bg` (`#f7f8fa`) = **`15.51:1`** (AAA); on `--jbr-surface` (`#ffffff`) = **`16.48:1`**; on `--jbr-surface-elevated` (`#ebecf0`) = **`13.96:1`**.
  - `--jbr-ink-secondary` (`#494b57`) on `--jbr-surface` (`#ffffff`) = **`8.65:1`**; on `--jbr-surface-elevated` (`#ebecf0`) = **`7.33:1`**.
  - `--jbr-ink-muted` (`#5b5f6e`) on `--jbr-bg` (`#f7f8fa`) = **`5.98:1`**; on `--jbr-surface` (`#ffffff`) = **`6.35:1`**; on `--jbr-surface-elevated` (`#ebecf0`) = **`5.38:1`**; on `--jbr-surface-inset` (`#f0f1f4`) = **`5.62:1`**.
- **Solid Action CTAs & Hover States (Both Polarities)**:
  - Why `#3574f0` is split from `--jbr-primary`: raw Islands Cobalt `#3574f0` with `#ffffff` text measures `4.28:1`, which falls short of `4.5:1` for compact `12px` button labels. Therefore `--jbr-brand-cobalt` (`#3574f0`) drives non-text focus borders, active tab indicators, and vector strokes, while `--jbr-primary` (`#2a63d4`) delivers **`5.48:1`** with `--jbr-ink-on-primary` (`#ffffff`), Light hover `#2253b8` delivers **`7.01:1`**, and Dark hover `#316de0` delivers **`4.78:1`**.
  - Success `--jbr-ink-on-success` (`#ffffff`) on `--jbr-success` (`#207a43`) = **`5.35:1`** (Dark hover `#25874b` = **`4.52:1`**, Light hover `#196336` = **`7.34:1`**).
  - Warning `--jbr-ink-on-warning` (`#18191c` Dark / `#1e1f22` Light) on `--jbr-warning` (`#e08b1f`) = **`6.60:1`** Dark / **`6.19:1`** Light (never white text on amber!).
  - Danger `--jbr-ink-on-danger` (`#ffffff`) on `--jbr-danger` (`#c9343b`) = **`5.20:1`** (Dark hover `#d63e45` = **`4.53:1`**, Light hover `#ad282f` = **`6.72:1`**).
- **Alpha-Composited Tags & Callouts**:
  - Dark mode tags on `--jbr-surface-elevated` (`#393b40`, worst-case lighter dark backdrop): Primary `#96bdff` = **`4.93:1`**, Success `#7ee0a4` = **`5.52:1`**, Warning `#fcc46f` = **`5.46:1`**, Danger `#ffa3a7` = **`4.98:1`**, Purple `#d1c0ff` = **`5.24:1`** (all higher still on `--jbr-surface` `#2b2d30`).
  - Light mode tags on `--jbr-surface` (`#ffffff`): Primary `#2155bd` = **`5.69:1`** (and **`4.88:1`** even on `--jbr-surface-elevated`), Success `#1b6a3a` = **`5.55:1`**, Warning `#7e4908` = **`6.38:1`**, Danger `#b0262d` = **`5.47:1`**, Purple `#5e35ad` = **`6.71:1`**.
- **Light/Dark Polarity Luminance Separation**: Light canvas `#f7f8fa` (`L=0.937`) vs Dark canvas `#1e1f22` (`L=0.014`) yields a `0.924` relative luminance separation with zero polarity inversion.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** inflate IDE toolbars into `44px–48px` consumer pill buttons or `24px` rounded SaaS cards — preserve Ring UI's compact `28px–32px` control cadence (`--jbr-control-h`, `--jbr-control-h-lg`) and crisp `4px–8px` island radii.
2. **NEVER** render white button labels on raw `#3574f0` (`4.28:1`) or on `--jbr-warning` (`#e08b1f`) — always bind solid primary CTAs to `--jbr-primary` (`#2a63d4`) + `--jbr-ink-on-primary` and warning CTAs to `--jbr-ink-on-warning`.
3. **NEVER** wrap dark developer dashboards in neon cyan/magenta cyberpunk glow, glassmorphic blur backdrops, or playful `translateY(-4px)` bounce animations — IntelliJ Islands relies on crisp neutral slate steps (`#1e1f22` / `#2b2d30` / `#393b40`) and calm `100ms` transitions.
4. **NEVER** hardcode dark `#1e1f22` or light `#ffffff` literal inline styles inside interactive scenes; bind every surface, border, and text color to `--jbr-*` tokens so Light and Dark polarities switch seamlessly.
5. **NEVER** format issue keys (`CORE-2418`), Git branches, commit SHAs, or build durations in proportional sans-serif — enforce `--jbr-font-mono` and `.jbr-tabular`.
6. **NEVER** omit `overflow-x-auto` around multi-column issue or build-agent tables, or omit `aria-invalid` and `role="alert"` on validated VCS/token inputs.
7. **NEVER** include JetBrains trademarks, beam logos, or product marks (IntelliJ IDEA, YouTrack, TeamCity, Space) — always render the clean-room `ForgelineMark` and fictional Forgeline DevSuite engineering domain.
