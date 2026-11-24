# DESIGN.md — Arco Design Enterprise System (Clean-Room Specification)

> Unofficial clean-room open-source token study normalized from **Arco Design (`github.com/arco-design/arco-design` & `arco.design`, MIT)**. Captures ByteDance's enterprise and creator operations visual grammar: sharp geometric Arco Blue (`#165DFF` Light / `#6AA1FF` Dark), razor-crisp `2px–4px` control geometry, the calibrated `#F7F8FA` / `#FFFFFF` / `#F2F3F5` (`#17171A` / `#232324` / `#2A2A2B` Dark) neutral gray ladder, and high-craft bilingual CJK/Latin information density. All product flows use the fictional clean-room platform **PrismCloud Studio (棱镜云创作中台)** with zero ByteDance or Arco trademarks.

---

## 1. Philosophy & Visual Thesis: Geometric Precision for High-Density Bilingual Operations

Modern enterprise and creator-distribution platforms manage thousands of campaigns, permissions, analytics queries, and release artifacts simultaneously in mixed Chinese and English. Arco Design answers this operational complexity through four tightly disciplined pillars:

1. **Sharp `2px–4px` Architectural Geometry**: Where consumer interfaces soften corners to `12px–24px`, Arco locks atomic controls (buttons, inputs, tags, checkboxes) to `2px` (`--arc-radius-xs`) and data cards to `4px` (`--arc-radius-sm`). The resulting grid aligns table columns, filter rows, and inspector drawers with ruler-like precision.
2. **High-Velocity Geometric Blue (`#165DFF`)**: A cool, saturated cobalt-blue primary accent cuts cleanly across neutral `#F7F8FA` and `#FFFFFF` planes, keeping primary calls to action unambiguous even inside 10-column Pro tables without flooding the viewport with color.
3. **Four-Step Neutral Gray Depth Ladder**: Rather than relying on heavy drop shadows, Arco builds visual elevation from calibrated gray steps (`--arc-fill-1` `#F7F8FA`, `--arc-fill-2` `#F2F3F5`, `--arc-fill-3` `#E5E6EB`, `--arc-fill-4` `#C9CDD4` in Light; `4%–16%` translucent white fills over `#17171A` / `#232324` / `#2A2A2B` in Dark).
4. **Native CJK/Latin Density Parity**: Typography, table row heights (`mini`, `small`, `default`), and `tabular-nums` alignment are tuned jointly for Simplified Chinese and Latin scripts so bilingual operators scan numbers, labels, and status pills at identical vertical rhythm.

---

## 2. Color & Surface Hierarchy (`tokens.css` Canonical Map)

All neutral surfaces, fill wells, brand blues, and semantic status tokens in `tokens.css` are paired across Light (`:root`) and Dark (`.dark`) with mathematically verified WCAG 2.1 AA+ contrast ratios.

| Semantic Role              | Token (`tokens.css`)                                          | Light (`:root`)                   | Dark (`.dark`)                    | Enterprise Platform Usage                                     |
| :------------------------- | :------------------------------------------------------------ | :-------------------------------- | :-------------------------------- | :------------------------------------------------------------ |
| **Base Background**        | `--arc-bg`                                                    | `#ffffff`                         | `#17171a`                         | Root document backdrop and header shell                       |
| **Workspace Canvas**       | `--arc-bg-canvas`                                             | `#f7f8fa`                         | `#17171a`                         | Outer console backdrop framing modular `4px` cards            |
| **Card / Table Surface**   | `--arc-bg-surface`                                            | `#ffffff`                         | `#232324`                         | Pro tables, filter cards, metric tiles, auth forms            |
| **Elevated Popup / Panel** | `--arc-bg-elevated`                                           | `#ffffff`                         | `#2a2a2b`                         | Popovers, nested inspector wells, elevated strips             |
| **Side Inspection Drawer** | `--arc-bg-drawer`                                             | `#ffffff`                         | `#232324`                         | Right-hand asset inspection and release approval drawers      |
| **Fill Step 1 (Subtle)**   | `--arc-fill-1`                                                | `#f7f8fa`                         | `rgba(255, 255, 255, 0.04)`       | Table header rows, inset code blocks, hover wells             |
| **Fill Step 2 (Control)**  | `--arc-fill-2`                                                | `#f2f3f5`                         | `rgba(255, 255, 255, 0.08)`       | Secondary buttons, inactive tags, segmented tracks, skeletons |
| **Fill Step 3 (Hover)**    | `--arc-fill-3`                                                | `#e5e6eb`                         | `rgba(255, 255, 255, 0.12)`       | Hovered neutral buttons, active filter pill tracks            |
| **Fill Step 4 (Active)**   | `--arc-fill-4`                                                | `#c9cdd4`                         | `rgba(255, 255, 255, 0.16)`       | Pressed neutral triggers and dense toggle wells               |
| **Primary Arco Blue**      | `--arc-primary`                                               | `#165dff`                         | `#6aa1ff`                         | Primary CTA, active checkboxes, checked switches              |
| **Primary Hover / Active** | `--arc-primary-hover` / `--arc-primary-active`                | `#0e4ad9` / `#0a38b5`             | `#86b4ff` / `#5290ff`             | High-contrast hover and pressed primary button states         |
| **Ink on Primary**         | `--arc-ink-on-primary`                                        | `#ffffff`                         | `#09152e`                         | Guaranteed AA/AAA foreground label on `--arc-primary`         |
| **Primary Inline Ink**     | `--arc-primary-ink` / `--arc-primary-ink-soft`                | `#165dff` / `#124ce0`             | `#6aa1ff` / `#86b4ff`             | Text buttons, active tab indicators, blue tag labels          |
| **Primary Soft Tint**      | `--arc-primary-soft` / `--arc-primary-border`                 | `#e8f3ff` / `#94bfff`             | `#162542` / `#2c4c8a`             | Selected table rows, active nav pills, tinted alerts          |
| **Primary Content Ink**    | `--arc-ink`                                                   | `#1d2129`                         | `#f2f3f5`                         | Headings, table cell values, primary form copy                |
| **Secondary Ink**          | `--arc-ink-secondary`                                         | `#4e5969`                         | `#c9cdd4`                         | Descriptions, drawer copy, filter group labels                |
| **Muted Metadata Ink**     | `--arc-ink-muted`                                             | `#556072`                         | `#a3a9b5`                         | Table headers, timestamps, input helper hints                 |
| **Borders & Focus Ring**   | `--arc-border` / `--arc-border-strong` / `--arc-border-focus` | `#e5e6eb` / `#c9cdd4` / `#165dff` | `#333335` / `#48484c` / `#6aa1ff` | Structural `1px` dividers, input frames, active focus edge    |
| **Success Status Pair**    | `--arc-success-soft` / `--arc-success-ink`                    | `#e8ffea` / `#006e26`             | `#122b1a` / `#5edb7d`             | Published releases, healthy pipelines, verified badges        |
| **Warning Status Pair**    | `--arc-warning-soft` / `--arc-warning-ink`                    | `#fff7e8` / `#994600`             | `#30210d` / `#ffb65c`             | Quota warnings, pending reviews, rate-limit tags              |
| **Danger Fill & Pair**     | `--arc-danger` / `--arc-danger-soft` / `--arc-danger-ink`     | `#cb2634` / `#ffece8` / `#c71d1d` | `#c92a2a` / `#36181a` / `#ff8f8f` | Destructive buttons (`--arc-ink-on-danger`), form errors      |
| **Creator Purple Pair**    | `--arc-purple-soft` / `--arc-purple-ink`                      | `#f5e8ff` / `#5a1eb8`             | `#25183b` / `#c69bff`             | Experiment channels, beta release flags, creator tiers        |

---

## 3. Typography & CJK Discipline

- **Bilingual Enterprise Sans (`--arc-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif` — keeps Simplified Chinese and Latin baselines crisp from `12px` compact table cells up to `24px` workspace headings, with zero Songti serif fallback.
- **Technical Monospace (`--arc-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — used with `.arc-tabular` (`font-variant-numeric: tabular-nums`) for asset IDs (`AST-9042`), token keys, version semver stamps, and quota figures.

| Role                      | Font Stack        | Size / Weight       | Leading | Enterprise Usage                                                    |
| :------------------------ | :---------------- | :------------------ | :------ | :------------------------------------------------------------------ |
| **Workspace Header**      | `--arc-font-sans` | `20px–24px` / `700` | `1.3`   | Portal hero heading, top-level console title (`-0.02em`)            |
| **Card / Drawer Title**   | `--arc-font-sans` | `15px–16px` / `600` | `1.45`  | Section cards, filter blocks, right inspection drawer headers       |
| **Body & Default Table**  | `--arc-font-sans` | `14px` / `400–500`  | `1.55`  | Form inputs, default table rows, review comments (`1.68` CJK prose) |
| **Compact / Small Table** | `--arc-font-sans` | `12px–13px` / `500` | `1.45`  | `mini` / `small` Pro table density, badges, action links            |
| **Identifiers & Metrics** | `--arc-font-mono` | `12px–13px` / `500` | `1.4`   | Campaign IDs, CSS variables, latency counters (`.arc-tabular`)      |

---

## 4. Layout Rhythm, Geometry & 390px Safety

1. **Crisp Modular Framing**: Top `56px` utility navigation on `--arc-bg-surface` over a `--arc-bg-canvas` (`#F7F8FA` / `#17171A`) grid holding `1px`-bordered `4px`-radius cards separated by consistent `16px` gutters.
2. **Signature `2px–4px` Radius Scale**:
   - `--arc-radius-xs` (`2px`): Buttons, inputs, select triggers, checkboxes, status tags, skeleton lines.
   - `--arc-radius-sm` (`4px`): Cards, Pro table containers, alert banners, segmented switches.
   - `--arc-radius-md` (`6px`): Side inspection drawers, modal panels, hero showcase frames.
   - `--arc-radius-pill` (`9999px`): Exclusively for toggle switches, status dots, and circular avatars.
3. **Three-Tier Table Density**: Operators switch smoothly across `mini` (`py-1.5 text-xs`), `small` (`py-2.5 text-xs`), and `default` (`py-3.5 text-sm`) without changing border structure or horizontal alignment.
4. **390px / 540px Responsive Safety**: All top-level scene wrappers set `overflow-x-hidden`, flex/grid cards carry `min-w-0`, filter toolbars wrap cleanly on small screens, and Pro data tables live inside dedicated `overflow-x-auto` scroll frames.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- `PrismArcMark`: Clean-room geometric prism SVG mark (zero ByteDance/Arco trademarks).
- `ArcoButton`: Six semantic variants — `primary`, `secondary` (`--arc-fill-2`), `outline`, `dashed`, `text`, and `danger` — across `sm | md | lg` sizes with `loading` (`<ArcoSpinner>`), `disabled`, and `.arc-focus`.
- `ArcoTag`, `ArcoCard`, `ArcoInput`, `ArcoSwitch`, `ArcoAlert`, and `ArcoSkeleton`: Complete 7-state coverage including `.arc-input-error` + `aria-invalid` validation and shimmer skeleton tracks.

### Component State Matrix

| Component                      | Default                                                                         | Hover                                                  | Active / Focus-Visible                                                    | Disabled / Loading / Error                                                                |
| :----------------------------- | :------------------------------------------------------------------------------ | :----------------------------------------------------- | :------------------------------------------------------------------------ | :---------------------------------------------------------------------------------------- |
| **`ArcoButton` (`primary`)**   | `--arc-primary` bg, `--arc-ink-on-primary` ink, `2px` radius                    | Shifts to `--arc-primary-hover` (`120ms`, `.arc-ctrl`) | Shifts to `--arc-primary-active`; `.arc-focus` shows `--arc-shadow-focus` | `disabled`: muted opacity; `loading`: `aria-busy="true"` + `<ArcoSpinner>`                |
| **`ArcoButton` (`secondary`)** | `--arc-fill-2` bg, `--arc-ink` text, transparent border                         | Steps to `--arc-fill-3`                                | Steps to `--arc-fill-4` + `--arc-shadow-focus`                            | Maintains readable contrast in both polarities                                            |
| **`ArcoInput`**                | `--arc-fill-1` or `--arc-bg-surface`, `1px` `--arc-border-strong`, `2px` radius | Border darkens toward `--arc-primary-border`           | Border `--arc-border-focus` + `--arc-shadow-focus`                        | `.arc-input-error` applies `--arc-danger` border + `--arc-shadow-danger` + `role="alert"` |
| **`ArcoSwitch`**               | `--arc-fill-3` track (off) / `--arc-primary` (on), pill track                   | Subtle contrast reinforcement                          | `.arc-focus` renders `--arc-shadow-focus`                                 | `disabled`: reduced opacity, `cursor-not-allowed`                                         |

### Motion Choreography

| Token / Keyframe                     | Timing & Curve                                                     | Role                                                                                 |
| :----------------------------------- | :----------------------------------------------------------------- | :----------------------------------------------------------------------------------- |
| `--arc-dur-fast`                     | `120ms` `--arc-ease-standard` (`cubic-bezier(0.34, 0.69, 0.1, 1)`) | Fill step transitions (`--arc-fill-2` → `--arc-fill-3`), button hover, row highlight |
| `--arc-dur-base` + `arc-fade-up`     | `180ms` `--arc-ease-standard`                                      | Tab panel reveal, inline alert entrance, filter chip toggle                          |
| `--arc-dur-drawer` + `arc-drawer-in` | `220ms` `--arc-ease-standard`                                      | Right-hand asset inspection drawer entrance                                          |
| `arc-spin` / `arc-shimmer`           | `700ms` / `1400ms`                                                 | Async button spinner and Pro table skeleton hydration                                |

All transitions and keyframes automatically collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background pair in both Light (`:root`) and Dark (`.dark`) is verified to exceed `4.5:1` for normal text:

- **Neutral Text Ladder**:
  - Light: `--arc-ink` (`#1D2129`) on `#FFFFFF` = **`16.13:1`** (AAA), on `#F7F8FA` = **`15.18:1`**; `--arc-ink-secondary` (`#4E5969`) on `#FFFFFF` = **`7.10:1`**, on `#F7F8FA` = **`6.68:1`**; `--arc-ink-muted` (`#556072`) on `#F2F3F5` = **`5.73:1`** (note: raw gray-6 `#86909C` falls to `3.22:1`, so readable metadata uses `--arc-ink-muted` `#556072`, reserving `#86909C` strictly for `--arc-ink-disabled`).
  - Dark: `--arc-ink` (`#F2F3F5`) on `#232324` = **`14.14:1`** (AAA), on `#17171A` = **`16.11:1`**; `--arc-ink-secondary` (`#C9CDD4`) on `#232324` = **`9.85:1`**; `--arc-ink-muted` (`#A3A9B5`) on `#2A2A2B` = **`6.08:1`**.
- **Arco Blue Polarity**:
  - Light: `#FFFFFF` on `--arc-primary` (`#165DFF`) = **`5.19:1`** (AA), on hover (`#0E4AD9`) = **`7.00:1`** (AAA), on active (`#0A38B5`) = **`9.35:1`**; inline `--arc-primary-ink-soft` (`#124CE0`) on `--arc-primary-soft` (`#E8F3FF`) = **`5.96:1`**.
  - Dark: `--arc-ink-on-primary` (`#09152E`) on `--arc-primary` (`#6AA1FF`) = **`7.04:1`** (AAA), on hover (`#86B4FF`) = **`8.62:1`**, on active (`#5290FF`) = **`5.86:1`**; inline `--arc-primary-ink` (`#6AA1FF`) on `#232324` = **`6.10:1`**; `--arc-primary-ink-soft` (`#86B4FF`) on `#162542` = **`7.25:1`**.
- **Semantic Status Badges & Destructive Actions**:
  - Success (`6.11:1` L / `8.59:1` D), Warning (`6.10:1` L / `8.97:1` D), Danger soft (`5.08:1` L / `7.35:1` D), Solid Danger button (`5.43:1` L / `5.46:1` D), Purple (`7.73:1` L / `7.49:1` D).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** place white text on Dark-mode `--arc-primary` (`#6AA1FF`) — always pair with `--arc-ink-on-primary` (`#09152E`, `7.04:1` AAA).
2. **NEVER** inflate Arco buttons, inputs, or cards into `16px–24px` consumer pills — preserve sharp `2px` (`--arc-radius-xs`) and `4px` (`--arc-radius-sm`) geometric discipline.
3. **NEVER** use raw disabled gray (`#86909C`) for readable table headers, form hints, or timestamps — route all legible metadata through `--arc-ink-muted` (`>= 5.7:1`).
4. **NEVER** omit `overflow-x-auto` around dense Pro tables or `min-w-0` on grid/flex containers, which causes `390px` mobile clipping.
5. **NEVER** stack heavy diffused drop shadows onto every workspace card — rely on `1px` `--arc-border` hairlines and the `#F7F8FA` / `#FFFFFF` (`#17171A` / `#232324`) surface ladder.
6. **NEVER** ship ByteDance or Arco logos or proprietary brand assets — keep all emblems clean-room (`PrismArcMark`).
7. **NEVER** allow Simplified Chinese headlines or dense table rows to degrade into Songti serif fonts.
