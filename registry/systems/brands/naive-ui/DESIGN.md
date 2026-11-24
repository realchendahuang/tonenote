# DESIGN.md — Naive UI Precision Enterprise System (Clean-Room Specification)

> Unofficial clean-room open-source token study normalized from **Naive UI (`github.com/tusen-ai/naive-ui` & `naiveui.com`, MIT)**. Captures the signature precision that defines APAC's beloved Vue 3 enterprise UI system: unmistakable emerald-mint accents (`#18A058` Light graphic / `#117D44` AA Light text fill / `#63E2B7` authentic Dark mint), ultra-crisp `#FFFFFF` and `#101014` (`#18181C` card) neutral surfaces, whisper-thin `1px` structural hairlines, restrained `3px` micro-radii, a four-level button hierarchy (`primary / secondary / tertiary / quaternary`), and effortless bilingual CJK/Latin technical clarity across high-density data tables. All product flows use the fictional clean-room platform **QingLian Cloud Ops (清澜智算平台)** with zero TuSimple or Naive UI trademarks.

---

## 1. Philosophy & Visual Thesis: Surgical Clarity in Emerald-Mint & Hairline Neutrals

Enterprise cloud consoles, distributed inference schedulers, and bilingual APAC engineering tools display hundreds of simultaneous telemetry metrics, region identifiers, status flags, and configuration overrides. Heavy drop shadows, saturated multi-color chrome, or oversized rounded pills quickly exhaust visual bandwidth. Naive UI answers this challenge with four unmistakable architectural commitments:

1. **Unmistakable Emerald-Mint Polarity (`#18A058` / `#63E2B7`)**: Where Western enterprise systems overwhelmingly default to cobalt blue, Naive UI claims a cool, botanical emerald-mint voice. In Light mode, crisp emerald accents (`--nve-emerald-bright` `#18A058` for marks/borders and `--nve-primary` `#117D44` for WCAG AA text-bearing actions) stand out instantaneously over pure `#FFFFFF` planes; in Dark mode, luminous `#63E2B7` mint glows with effortless surgical legibility over `#101014` and `#18181C` obsidian panels.
2. **Whisper-Thin `1px` Hairlines Over Heavy Shadows**: Elevation in Naive UI is expressed primarily through crisp `1px` borders (`--nve-border` `#E0E0E6` and `--nve-divider` `#EFEFF5` in Light; `#2D2D33` and `#25252B` in Dark) rather than cloudy shadows. Tables, inspector cards, and toolbar frames read like fine architectural drafting sheets.
3. **Restrained `3px` Micro-Radii (`--nve-radius-sm: 3px`)**: Naive UI's signature `3px` corner radius softens sharp industrial vertices just enough to feel modern and approachable while maintaining tight horizontal and vertical edge alignment across compact data tables, inline filter inputs, and tag clusters.
4. **Four-Tier Subtle Button Grammar & CJK/Latin Technical Parity**: Naive UI introduces an exceptionally refined button ladder — `primary` (solid emerald), `secondary` (soft emerald wash), `tertiary` (soft neutral tint), and `quaternary` (borderless ghost), plus `dashed` and `error` — paired with balanced `Inter` + `PingFang SC` / `Noto Sans SC` typography so Chinese and English technical copy align on the exact same optical baseline.

---

## 2. Color & Surface Hierarchy (`tokens.css` Canonical Map)

Every neutral surface, hairline border, emerald-mint primary stop, and semantic feedback pair in `tokens.css` is calibrated across Light (`:root`) and Dark (`.dark`) with mathematically verified WCAG 2.1 AA+ contrast ratios.

| Semantic Role                  | Token (`tokens.css`)                                         | Light (`:root`)                   | Dark (`.dark`)                    | Enterprise Console Usage                                                                                      |
| :----------------------------- | :----------------------------------------------------------- | :-------------------------------- | :-------------------------------- | :------------------------------------------------------------------------------------------------------------ |
| **Root Base Backdrop**         | `--nve-bg`                                                   | `#ffffff`                         | `#101014`                         | Document root backdrop and top application navigation bar                                                     |
| **Workspace Canvas**           | `--nve-bg-canvas`                                            | `#f7f8fa`                         | `#101014`                         | Subtle outer console frame showcasing `#FFFFFF` / `#18181C` cards                                             |
| **Card & Table Surface**       | `--nve-bg-surface`                                           | `#ffffff`                         | `#18181c`                         | Primary data tables, KPI panels, ConfigProvider cards, auth forms                                             |
| **Elevated Modal / Drawer**    | `--nve-bg-elevated`                                          | `#ffffff`                         | `#222227`                         | Elevated node telemetry drawers, floating popovers, nested inspector cards                                    |
| **Subtle Control Fill**        | `--nve-bg-subtle`                                            | `#f3f4f6`                         | `#202026`                         | `tertiary` neutral buttons, code blocks, segmented wells, skeleton tracks                                     |
| **Row / Control Hover Fill**   | `--nve-bg-hover`                                             | `#eceef2`                         | `#2a2a31`                         | Hovered table rows, `quaternary` hover wash, neutral interactive highlight                                    |
| **Table Header Surface**       | `--nve-bg-table-head`                                        | `#fafafc`                         | `#1d1d22`                         | Sticky `NDataTable` header band separating column labels from row data                                        |
| **Signature Emerald Graphic**  | `--nve-emerald-bright`                                       | `#18a058`                         | `#63e2b7`                         | Iconic Naive UI emerald/mint for marks, active focus edges, progress tracks                                   |
| **Primary Solid Action**       | `--nve-primary`                                              | `#117d44`                         | `#63e2b7`                         | `primary` solid buttons, checked checkboxes, active switches                                                  |
| **Primary Hover / Active**     | `--nve-primary-hover` / `--nve-primary-active`               | `#0e6b3a` / `#0a562e`             | `#7fe7c4` / `#4bc69d`             | Precision hover and pressed fills maintaining AA/AAA label legibility                                         |
| **Ink on Primary Fill**        | `--nve-ink-on-primary`                                       | `#ffffff`                         | `#081c14`                         | Guaranteed WCAG AA/AAA foreground text on `--nve-primary` (`5.20 / 11.03`)                                    |
| **Primary Inline Ink**         | `--nve-primary-ink` / `--nve-primary-ink-soft`               | `#117d44` / `#0c6b39`             | `#63e2b7` / `#7fe7c4`             | Text links, active sort icons, `secondary` emerald button & tag labels                                        |
| **Primary Soft Wash & Border** | `--nve-primary-soft` / `--nve-primary-border`                | `#e8f7ef` / `#8bd5ae`             | `#112720` / `#255d4a`             | `secondary` buttons, selected table rows, active emerald badges                                               |
| **Strong Text (`textColor1`)** | `--nve-ink`                                                  | `#1f2225`                         | `#f2f2f5`                         | Page headings, table primary identifiers, form labels, KPI figures                                            |
| **Normal Text (`textColor2`)** | `--nve-ink-secondary`                                        | `#333639`                         | `#c8c9d0`                         | Body descriptions, table secondary columns, SRE incident log entries                                          |
| **Muted Text (`textColor3`)**  | `--nve-ink-muted`                                            | `#555b63`                         | `#9ea2ad`                         | Table column headers, timestamps, input descriptions, token metadata                                          |
| **Disabled Control Ink**       | `--nve-ink-disabled`                                         | `#a3a8b0`                         | `#636770`                         | Strictly non-interactive disabled labels and inactive placeholder chrome                                      |
| **Hairline Border & Divider**  | `--nve-border` / `--nve-divider`                             | `#e0e0e6` / `#efeff5`             | `#2d2d33` / `#25252b`             | Outer `1px` card/input/table frames and ultra-fine inner row dividers                                         |
| **Strong Border & Focus Edge** | `--nve-border-strong` / `--nve-border-focus`                 | `#c8cad2` / `#18a058`             | `#3f3f47` / `#63e2b7`             | Unchecked checkbox outlines, dashed button borders, focused emerald rim                                       |
| **Info Status Pair**           | `--nve-info` / `--nve-info-soft` / `--nve-info-ink`          | `#2080f0` / `#eaf4ff` / `#115cc4` | `#70c0e8` / `#13253a` / `#70c0e8` | Canary rollouts, regional routing badges, info alerts (`--nve-info-border`)                                   |
| **Success Status Pair**        | `--nve-success` / `--nve-success-soft` / `--nve-success-ink` | `#18a058` / `#e8f7ef` / `#0c6b39` | `#63e2b7` / `#112720` / `#7fe7c4` | Healthy compute nodes, passed audits, verified quotas (`--nve-success-border`)                                |
| **Warning Status Pair**        | `--nve-warning` / `--nve-warning-soft` / `--nve-warning-ink` | `#f0a020` / `#fef6e7` / `#945200` | `#f2c97d` / `#302411` / `#f2c97d` | Thermal throttle warnings, elevated latency alerts (`--nve-warning-border`)                                   |
| **Error / Danger Pair**        | `--nve-danger` / `--nve-danger-soft` / `--nve-danger-ink`    | `#c42545` / `#fcebef` / `#b51f3e` | `#c42545` / `#35161f` / `#f28b9f` | Destructive triggers (`--nve-danger-hover`, `--nve-ink-on-danger`), inline validation (`--nve-danger-border`) |

---

## 3. Typography & CJK Discipline

Naive UI is widely celebrated across Chinese and Japanese enterprise teams because its typographic rhythm treats Simplified Chinese and Latin telemetry as equal citizens rather than bolting CJK onto a Western marketing display stack:

- **APAC Bilingual Technical Sans (`--nve-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Produces crisp, even strokes from `12px` compact table cells up to `24px` console headers with zero Songti serif fallback.
- **Tabular Telemetry Monospace (`--nve-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Always paired with `.nve-tabular` (`font-variant-numeric: tabular-nums`) across cluster IDs (`sh-east-04`), GPU memory footprints, QPS throughput, P99 latency (`18.4 ms`), and `GlobalThemeOverrides` token keys.

| Typographic Role           | Font Stack        | Size / Weight           | Line Height | Tracking  | Enterprise Console Usage                                           |
| :------------------------- | :---------------- | :---------------------- | :---------- | :-------- | :----------------------------------------------------------------- |
| **Console Page Heading**   | `--nve-font-sans` | `20px–24px` / `600–700` | `1.3`       | `-0.02em` | Portal banner headers and top-level cluster view titles            |
| **Card / Drawer Title**    | `--nve-font-sans` | `15px–16px` / `600`     | `1.45`      | `-0.01em` | `NaiveCard` headings, telemetry drawer headers, auth panel titles  |
| **Standard Body & Table**  | `--nve-font-sans` | `14px` / `400–500`      | `1.55–1.65` | `0`       | Form inputs, large table rows, bilingual SRE incident descriptions |
| **Compact / Medium Table** | `--nve-font-sans` | `12px–13px` / `400–500` | `1.45`      | `0`       | High-density `compact` and `medium` `NDataTable` rows, filter bars |
| **Telemetry & Theme Keys** | `--nve-font-mono` | `11px–13px` / `500`     | `1.4`       | `0`       | Cluster IDs, QPS/P99 cells, CSS variable names (`.nve-tabular`)    |

### Bilingual CJK Clarity Guidelines

1. Keep `1.6`–`1.68` line-height on multi-line Chinese operational alerts and SRE incident notes so dense characters breathe comfortably beside `3px` status tags and inline monospace IDs.
2. Insert clean visual breathing room between Chinese prose and embedded English/numeric metrics (e.g., `亚太区 18.4 ms 低延迟集群`) and never italicize Chinese glyphs.
3. Align numeric columns (`GPU %`, `QPS`, `P99`) right-aligned or strictly fixed-width with `.nve-tabular` so scanning 10+ rows of live metrics requires zero horizontal eye recalibration.

---

## 4. Layout Rhythm, Geometry & 390px Safety

1. **Hairline-Framed Modular Surface Architecture**: A crisp `52px` top navigation bar sits on `--nve-bg-surface` bounded by a single `1px` `--nve-border` bottom rule over `--nve-bg-canvas` (`#F7F8FA` Light / `#101014` Dark). Cards use `1px` `--nve-border` hairlines and whisper-quiet `--nve-shadow-card`, keeping the interface ultra-clean even at maximum data density.
2. **Restrained `3px` Micro-Radius Hierarchy**:
   - `--nve-radius-xs` (`2px`): Checkboxes, tiny status indicator ticks, micro progress bars.
   - `--nve-radius-sm` (`3px`): Naive UI's universal signature radius across buttons, text inputs, selects, tags, cards, alerts, and table frames.
   - `--nve-radius-md` (`4px`): Elevated inspection drawers and modal shells (`--nve-shadow-elevated`).
   - `--nve-radius-pill` (`9999px`): Exclusively for `NaiveSwitch` tracks, round status dots, and circular avatars.
3. **Three-Tier High-Density Table Rhythm**: Operators switch seamlessly between `compact` (`py-1.5 text-xs`), `medium` (`py-2.5 text-xs`), and `large` (`py-3.5 text-sm`) while preserving sticky `--nve-bg-table-head` headers and crisp `1px` `--nve-divider` row separators.
4. **390px / 540px Responsive Safety**:
   - Every scene root enforces `overflow-x-hidden` and `w-full`.
   - Split layouts (`lg:grid-cols-12`) collapse smoothly into vertical stacks on mobile viewports, with `min-w-0` on every flex/grid item so long node hostnames or token strings truncate cleanly.
   - All dense data tables and token override matrices live inside dedicated `overflow-x-auto` scroll wrappers so `390px` viewports remain completely free of page-level horizontal scroll.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- `QingLianMark`: Clean-room geometric emerald triangular-grid emblem using `--nve-primary` and `--nve-ink-on-primary` (zero TuSimple or Naive UI trademarks).
- `NaiveButton`: Six authentic variants — `primary`, `secondary` (soft emerald tint), `tertiary` (soft neutral tint), `quaternary` (borderless ghost), `dashed` (dotted frame), and `error` (crimson destructive) — across `sm | md | lg` sizes with `loading` (`<NaiveSpinner>`), `disabled`, and `.nve-focus`.
- `NaiveTag`, `NaiveCard`, `NaiveInput`, `NaiveSwitch`, `NaiveAlert`, and `NaiveSkeleton`: Full interactive state coverage including `.nve-input-error` + `aria-invalid="true"` + `role="alert"` validation and subtle shimmer skeletons.

### Component State Matrix

| Component                        | Default                                                                   | Hover                                                    | Active / Focus-Visible                                                      | Disabled / Loading / Error                                                                |
| :------------------------------- | :------------------------------------------------------------------------ | :------------------------------------------------------- | :-------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------- |
| **`NaiveButton` (`primary`)**    | `--nve-primary` bg, `--nve-ink-on-primary` ink, `3px` (`--nve-radius-sm`) | Shifts to `--nve-primary-hover` (`120ms`, `.nve-ctrl`)   | Shifts to `--nve-primary-active`; `.nve-focus` renders `--nve-shadow-focus` | `disabled`: `opacity-50`, `cursor-not-allowed`; `loading`: `aria-busy` + `<NaiveSpinner>` |
| **`NaiveButton` (`secondary`)**  | `--nve-primary-soft` bg, `--nve-primary-ink-soft` ink, transparent border | Soft emerald tint deepens subtly                         | Crisp emerald `--nve-shadow-focus` halo                                     | Preserves soft emerald readability across Light (`5.97:1`) and Dark (`10.58:1`)           |
| **`NaiveButton` (`tertiary`)**   | `--nve-bg-subtle` bg, `--nve-ink-secondary` ink, transparent border       | Steps smoothly to `--nve-bg-hover`                       | Focused emerald rim via `.nve-focus`                                        | Clean neutral contrast without border noise                                               |
| **`NaiveButton` (`quaternary`)** | Transparent bg & border, `--nve-ink-secondary` ink                        | Reveals `--nve-bg-hover` wash (`120ms`)                  | Focused emerald rim via `.nve-focus`                                        | Ideal for inline table row actions and drawer close buttons                               |
| **`NaiveInput`**                 | `--nve-bg-surface`, `1px` `--nve-border`, `3px` radius                    | Border illuminates toward `--nve-border-focus` (`120ms`) | `--nve-border-focus` + `--nve-shadow-focus`                                 | `.nve-input-error` sets `--nve-danger` border + `--nve-shadow-danger` + `role="alert"`    |
| **`NaiveSwitch`**                | `--nve-border-strong` track (off) / `--nve-primary` (on), pill track      | Subtle opacity polish                                    | `.nve-focus` emerald halo                                                   | `disabled`: muted opacity, `cursor-not-allowed`                                           |

### Motion Choreography

| Token / Keyframe                     | Timing & Curve                                                 | Role                                                                               |
| :----------------------------------- | :------------------------------------------------------------- | :--------------------------------------------------------------------------------- |
| `--nve-dur-fast` + `.nve-ctrl`       | `120ms` `--nve-ease-standard` (`cubic-bezier(0.4, 0, 0.2, 1)`) | Whisper-thin border emerald illumination, button fill hover, table row highlight   |
| `--nve-dur-base` + `nve-fade-in`     | `200ms` `--nve-ease-standard`                                  | Filter view transitions, ConfigProvider override group swap, inline alert entrance |
| `--nve-dur-drawer` + `nve-drawer-in` | `240ms` `--nve-ease-standard`                                  | Slide-in node telemetry inspector panel entrance                                   |
| `nve-spin` / `nve-shimmer`           | `750ms` linear / `1400ms` ease                                 | Async button spinner and high-density table skeleton hydration                     |

All transitions and keyframe animations collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background combination in both Light (`:root`) and Dark (`.dark`) is mathematically verified to exceed WCAG 2.1 AA (`>= 4.5:1` for normal text):

- **Emerald-Mint Light vs. Dark Polarity Calibration**:
  - In Light mode, raw Naive UI emerald (`--nve-emerald-bright` `#18A058`) achieves `3.38:1` against `#FFFFFF` — meeting `>= 3.0:1` for non-text graphics (brand marks, focus rims, progress bars, status dots) while falling under `4.5:1` for small button text. Therefore, text-bearing `--nve-primary` calibrates along the exact same emerald hue to `#117D44` (**`5.20:1` AA** with `#FFFFFF`), `#0E6B3A` on hover (**`6.60:1`**), and `#0A562E` on press (**`8.81:1` AAA**). Soft `secondary` buttons and tags pair `--nve-primary-ink-soft` (`#0C6B39`) over `--nve-primary-soft` (`#E8F7EF`) at **`5.97:1`**.
  - In Dark mode, `--nve-primary` preserves Naive UI's exact luminous mint (`#63E2B7`) paired exclusively with deep forest ink `--nve-ink-on-primary` (`#081C14`) for **`11.03:1` AAA** (`11.91:1` on hover `#7FE7C4`, `8.31:1` on active `#4BC69D`). Inline emerald links and icons reach **`11.84:1`** on `#101014` and **`11.04:1`** on `#18181C`; soft dark badges pair `--nve-primary-ink-soft` (`#7FE7C4`) over `--nve-primary-soft` (`#112720`) at **`10.58:1` AAA**.
- **Neutral Text Ladder Verification**:
  - Light: `--nve-ink` (`#1F2225`) on `#FFFFFF` = **`15.98:1`**, on `#F7F8FA` = **`15.04:1`**; `--nve-ink-secondary` (`#333639`) on `#FFFFFF` = **`12.16:1`**; `--nve-ink-muted` (`#555B63`) on `#FFFFFF` = **`6.86:1`**, on `#F7F8FA` = **`6.45:1`**, on `#F3F4F6` = **`6.23:1`** (note: raw gray `rgb(118,124,130)` falls near `4.3:1` on subtle backgrounds, so readable metadata routes through `--nve-ink-muted` `#555B63`, reserving `--nve-ink-disabled` `#A3A8B0` strictly for disabled chrome).
  - Dark: `--nve-ink` (`#F2F2F5`) on `#101014` = **`16.99:1`**, on `#18181C` = **`15.84:1`**, on `#222227` = **`14.17:1`**; `--nve-ink-secondary` (`#C8C9D0`) on `#222227` = **`9.59:1`**; `--nve-ink-muted` (`#9EA2AD`) on `#18181C` = **`6.93:1`**, on `#222227` = **`6.20:1`**.
- **Semantic Feedback Pairs**:
  - Info (`5.63:1` L / `7.68:1` D), Success (`5.97:1` L / `10.58:1` D), Warning (`5.64:1` L / `9.69:1` D), Error soft (`5.66:1` L / `6.97:1` D), and Solid Error button (`5.68:1` L & D).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** place `#FFFFFF` text on Dark-mode `--nve-primary` (`#63E2B7`, only `1.60:1`) or on raw Light `--nve-emerald-bright` (`#18A058`, `3.38:1`) — always route text-bearing primary buttons through `--nve-primary` + `--nve-ink-on-primary` (`5.20:1` Light / `11.03:1` Dark).
2. **NEVER** replace Naive UI's signature `3px` micro-radii (`--nve-radius-sm`) with puffy `14px–24px` consumer rounded corners or heavy diffused drop shadows that destroy hairline precision.
3. **NEVER** wash Dark mode into flat `#000000` or generic blue-slate — preserve Naive UI's exact neutral obsidian ladder (`#101014` base / `#18181C` card / `#222227` elevated) framed by whisper-thin `1px` borders.
4. **NEVER** use disabled gray (`--nve-ink-disabled`) for readable column headers, timestamps, or helper text — always consume `--nve-ink-muted` (`>= 6.20:1`).
5. **NEVER** hardcode literal hex colors inside interactive scenes that break Light/Dark polarity switches — express every surface, divider, and semantic tint through `--nve-*` tokens.
6. **NEVER** render dense multi-column `NDataTable` layouts without `overflow-x-auto` wrappers and `min-w-0` parent containers, which causes `390px` horizontal clipping.
7. **NEVER** include TuSimple or Naive UI proprietary trademarks, and never permit Simplified Chinese console copy to fall back to Songti serif typefaces.
