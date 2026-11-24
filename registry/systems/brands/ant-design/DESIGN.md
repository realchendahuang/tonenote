# DESIGN.md — Ant Design 5 (Dynamic Seed Token Enterprise Standard)

> Unofficial clean-room study grounded in official **Ant Design v5** (`antd/es/theme` `defaultAlgorithm`, `darkAlgorithm`, `compactAlgorithm`): `#f5f5f5` layout canvas, `#ffffff` `8px` cards, `#141414`/`#1f1f1f`/`#262626` dark hierarchy, `#1677ff` Daybreak Blue (`hover #4096ff`, `active #0958d9`; Dark `#1668dc` / `#3c89e8` / `#1554ad`), official `32px/14px` Default vs `28px/12px` Compact density, `6px` control radius, and `cubic-bezier(0.645, 0.045, 0.355, 1)` motion grammar.

---

## 1. Philosophy & Visual Thesis: Seed → Map → Alias Enterprise Architecture

Ant Design 5 replaced static Less variable overrides with a deterministic **three-tier algorithmic design-token pipeline** engineered for high-density middle-platform consoles, cloud management portals, and multi-tenant B2B software:

1. **Seed Tokens (Intent Layer)**: Atomic brand inputs — `--ant-seed-primary` (`#1677ff`), `--ant-radius` (`6px` controls / `8px` cards), and `--ant-font-base` (`14px`) — capture intent without sprawling hardcoded overrides.
2. **Map Tokens (Algorithmic Derivation)**: Theme algorithms (`defaultAlgorithm`, `darkAlgorithm`, `compactAlgorithm`) expand each Seed into balanced Light and Dark ramps where **hover lightens toward step 5** (`#1677ff → #4096ff` in Light; `#1668dc → #3c89e8` in Dark) and **active deepens toward step 7** (`#0958d9` in Light; `#1554ad` in Dark).
3. **Density Tokens (Official Compact Algorithm)**: Toggling `[data-ant-density="compact"]` scales `--ant-control-h` (`32px → 28px`), `--ant-control-h-lg` (`40px → 36px`), `--ant-font-base` (`14px → 12px`), `--ant-card-pad` (`20px → 12px`), `--ant-cell-py` (`12px → 8px`), and `--ant-section-gap` (`16px → 12px`) atomically across every form, ProTable, and card.

---

## 2. Color & Surface Hierarchy: Official Seed Presets & Neutral Ladder

### Four Official Seed Presets (`[data-ant-seed="blue|purple|green|volcano"]`)

| Seed Preset                         | Seed Hex (`--ant-seed-primary`) | Light Action / Hover / Active     | Dark Action / Hover / Active      | Soft Surface (`--ant-primary-bg` L / D) |
| :---------------------------------- | :------------------------------ | :-------------------------------- | :-------------------------------- | :-------------------------------------- |
| **拂晓蓝 · Daybreak Blue (`blue`)** | `#1677ff`                       | `#1677ff` / `#4096ff` / `#0958d9` | `#1668dc` / `#3c89e8` / `#1554ad` | `#e6f4ff` / `#111a2c`                   |
| **酱紫 · Golden Purple (`purple`)** | `#722ed1`                       | `#722ed1` / `#9254de` / `#531dab` | `#642ab5` / `#854eca` / `#51258f` | `#f9f0ff` / `#1a1325`                   |
| **极光绿 · Polar Green (`green`)**  | `#52c41a`                       | `#389e0d` / `#52c41a` / `#237804` | `#3c8618` / `#49aa19` / `#274916` | `#f6ffed` / `#162312`                   |
| **火山红 · Volcano (`volcano`)**    | `#fa541c`                       | `#d4380d` / `#fa541c` / `#ad2102` | `#d84a1b` / `#e87040` / `#aa3e19` | `#fff2e8` / `#2b1611`                   |

> **Palette Naming Precision**: In official Ant Design v5, `#fa541c` is **Volcano (`火山红`, `volcano-6`)**, while **Sunset Orange (`日暮橙`, `orange-6`)** is `#fa8c16`. Never mislabel `#fa541c` as Sunset Orange.

### Complete Neutral & Semantic Token Reference (`tokens.css`)

| Token (`tokens.css`)                          | Light (`:root` Default)     | Dark (`.dark`)                   | Enterprise Console Role                                               |
| :-------------------------------------------- | :-------------------------- | :------------------------------- | :-------------------------------------------------------------------- |
| `--ant-bg-layout`                             | `#f5f5f5`                   | `#141414`                        | Root middle-platform layout backdrop                                  |
| `--ant-bg-container`                          | `#ffffff`                   | `#1f1f1f`                        | `.ant-card` surfaces, ProTables, `.ant-input` wells                   |
| `--ant-bg-elevated`                           | `#ffffff`                   | `#262626`                        | Right-docked `AntDrawer`, modals, dropdown popups                     |
| `--ant-bg-spotlight`                          | `#fafafa`                   | `#1a1a1a`                        | ProTable header bands, subtle recessed summaries                      |
| `--ant-bg-fill` / `--ant-bg-fill-hover`       | `rgba(0,0,0,0.04)` / `0.06` | `rgba(255,255,255,0.06)` / `0.1` | Neutral tag pills, hover tracks, `.ant-skeleton` fill                 |
| `--ant-text`                                  | `rgba(0, 0, 0, 0.88)`       | `rgba(255, 255, 255, 0.88)`      | Primary headings, table cells, form input values                      |
| `--ant-text-secondary`                        | `rgba(0, 0, 0, 0.65)`       | `rgba(255, 255, 255, 0.65)`      | Field labels, secondary descriptions, table subtitles                 |
| `--ant-text-tertiary`                         | `rgba(0, 0, 0, 0.45)`       | `rgba(255, 255, 255, 0.55)`      | Placeholder hints and low-emphasis disabled chrome                    |
| `--ant-text-on-primary`                       | `#ffffff`                   | `#ffffff`                        | Foreground ink on solid `--ant-primary` & `--ant-error-solid`         |
| `--ant-border` / `--ant-border-secondary`     | `#d9d9d9` / `#f0f0f0`       | `#424242` / `#303030`            | Control outlines (`--ant-border`) & card/table dividers (`secondary`) |
| `--ant-primary` / `--ant-primary-hover`       | `#1677ff` / `#4096ff`       | `#1668dc` / `#3c89e8`            | Primary CTA fill & lighter step-5 hover                               |
| `--ant-primary-active` / `--ant-primary-text` | `#0958d9` / `#0958d9`       | `#1554ad` / `#69b1ff`            | Pressed primary CTA & accessible inline link/tag ink                  |
| `--ant-primary-bg` / `--ant-primary-border`   | `#e6f4ff` / `#91caff`       | `#111a2c` / `#15395b`            | Tinted batch-selection alert, active menu pill & focus border         |
| `--ant-success` / `--ant-success-text`        | `#52c41a` / `#389e0d`       | `#49aa19` / `#95de64`            | Healthy status dot, check icons & success tag/alert ink               |
| `--ant-success-bg` / `--ant-success-border`   | `#f6ffed` / `#b7eb8f`       | `#162312` / `#274916`            | Success `AntAlert` and `AntTag` surface & outline                     |
| `--ant-warning` / `--ant-warning-text`        | `#faad14` / `#ad6800`       | `#d89614` / `#ffd666`            | Degraded status dot & warning alert/tag ink                           |
| `--ant-warning-bg` / `--ant-warning-border`   | `#fffbe6` / `#ffe58f`       | `#2b2111` / `#594214`            | Warning `AntAlert` and `AntTag` surface & outline                     |
| `--ant-error` / `--ant-error-text`            | `#ff4d4f` / `#cf1322`       | `#dc4446` / `#ff9c9e`            | Destructive borders, validation alerts & error text ink               |
| `--ant-error-bg` / `--ant-error-border`       | `#fff2f0` / `#ffccc7`       | `#2c1618` / `#58181c`            | Error `AntAlert` and `AntTag` surface & outline                       |
| `--ant-info` / `--ant-info-text`              | `#1677ff` / `#0958d9`       | `#1668dc` / `#69b1ff`            | Informational status dot & alert/tag ink                              |

---

## 3. Typography & Bilingual Enterprise Hierarchy

- **System Enterprise Sans (`--ant-font-sans`)**: `-apple-system, BlinkMacSystemFont, "Inter", "PingFang SC", "Noto Sans SC", "Segoe UI", "Microsoft YaHei", sans-serif` — mirrors `ant.design`'s crisp native `14px/22px` Chinese and Latin UI rhythm with zero legacy Songti fallback.
- **Enterprise Tabular Mono (`--ant-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` with `font-variant-numeric: tabular-nums` for release versions, tenant IDs, Seed hex values, and ProTable quotas.

| Role                         | Token             | Default Size / Leading                | Compact Size | Enterprise Usage                                             |
| :--------------------------- | :---------------- | :------------------------------------ | :----------- | :----------------------------------------------------------- |
| **Portal / Hero Title**      | `--ant-font-sans` | `24px–32px` / `1.28`                  | `22px–28px`  | Cloud portal titles, top-level console headings (`600`)      |
| **Card / Drawer Header**     | `--ant-font-sans` | `16px` / `1.5`                        | `14px`       | `.ant-card` headers, right-docked `AntDrawer` titles (`600`) |
| **Body & ProTable Cells**    | `--ant-font-sans` | `14px` (`--ant-font-base`) / `1.57`   | `12px`       | Table data cells, form controls, Steps titles (`400–500`)    |
| **Secondary / Tag / Helper** | `--ant-font-sans` | `12px–13px` (`--ant-font-sm`) / `1.5` | `12px`       | Validation hints, `AntTag` labels, pagination counts         |
| **IDs, Versions & Quotas**   | `--ant-font-mono` | `12px–13px` / `1.45`                  | `11px–12px`  | Release SHAs, cluster quotas, API latencies (`tabular-nums`) |

---

## 4. Layout Rhythm, Geometry & Dual-Density Rules

1. **Middle-Platform Shell**: Top `64px` navigation header on `--ant-bg-container` (`1px` bottom `--ant-border-secondary`) over a `--ant-bg-layout` canvas cradling modular `8px`-radius `.ant-card` blocks separated by `--ant-section-gap` (`16px` Default / `12px` Compact).
2. **Official Dual-Density Matrix (`Default` vs `[data-ant-density="compact"]`)**:
   - Control Height: `--ant-control-h` `32px → 28px`, `--ant-control-h-lg` `40px → 36px`.
   - Padding: `--ant-control-px` `15px → 11px`, `--ant-card-pad` `20px → 12px`, `--ant-cell-py` `12px → 8px`, `--ant-cell-px` `16px → 12px`.
   - Never fabricate arbitrary compact heights (`24px` or `26px`); adhere strictly to Ant Design v5's `28px / 12px` compact spec.
3. **Radii & Subtle Three-Layer Shadows**:
   - `--ant-radius-sm` (`4px` tags, `.ant-skeleton`, small chips), `--ant-radius` (`6px` buttons, `.ant-input`, selects), `--ant-radius-lg` (`8px` `.ant-card`, modals, alerts).
   - Cards rest flat with `1px solid var(--ant-border-secondary)` and whisper-soft `--ant-shadow-card`; reserve `--ant-shadow-drawer` for right-docked `AntDrawer` panels and `--ant-shadow-popup` for dropdown menus and notifications.
4. **Responsive ProTable Safety**: Always wrap ProTable grids in `overflow-x-auto` and apply `min-w-0` to card and filter bar flex items so narrow `390px` viewports never overflow horizontally.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Middle-Platform Blueprints & `1.65px` Iconography

- **Primitives**: `AntThemeScope`, `AntSeedToolbar`, `AntPrismMark`, `AntIcon`, `AntButton`, `AntTag`, `AntStatusDot`, `AntAlert`, `AntInputField`, `AntSteps`, `AntDrawer`, `AntSpinner`, and `AntSkeleton`.
- **ProTable Operations Pattern**: Top multi-field filter `.ant-card` → Toolbar with built-in Default/Compact (`32px`/`28px`) toggle → Tinted batch-selection alert bar (`--ant-primary-bg` + `--ant-primary-border`) → Data table with `.ant-status-processing` animated `AntStatusDot` indicators & pagination → Right-docked `AntDrawer` (`.ant-drawer-enter`, `300ms`).
- **Steps Release Wizard (`AntSteps`)**: Circular numbered nodes advancing deterministically across `wait` (`--ant-border`) → `process` (`--ant-primary`) → `finish` (`--ant-primary-bg` check icon).
- **Iconography (`1.65px` Outlined Grid)**: Calibrate `AntIcon` (`lucide-react`) to `1.75px` at `14px` inline/table icons, `1.65px` at `16px` buttons/alerts, and `1.6px` at `20px` card/drawer headers.

### Component State Matrix

| Component                          | Default                                                                 | Hover                                                              | Active / Focus-Visible                                                                                                | Disabled / Loading / Error                                             |
| :--------------------------------- | :---------------------------------------------------------------------- | :----------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------- |
| **`AntButton` (Primary)**          | `--ant-primary` bg, `--ant-text-on-primary` ink, `--ant-primary-shadow` | **Lightens** to `--ant-primary-hover` (`200ms`, `.ant-btn-motion`) | **Deepens** to `--ant-primary-active`; `.ant-focus` applies `2px` `--ant-primary-border` + `3px` `--ant-primary-ring` | `disabled`: muted fill; `loading`: `aria-busy="true"` + `<AntSpinner>` |
| **`AntInputField` (`.ant-input`)** | `--ant-bg-container`, `1px` `--ant-border`, `6px` radius                | Border shifts to `--ant-primary-hover` (`200ms`)                   | Border `--ant-primary` + `2px` `--ant-primary-ring`                                                                   | `success                                                               | warning | error`status borders + trailing icon +`aria-invalid` + helper text |
| **`AntAlert` / `AntTag`**          | Semantic `-bg` fill + `1px` `-border` + `-text` ink                     | —                                                                  | Optional dismiss trigger with `.ant-focus`                                                                            | Pairs leading status icon with concise actionable copy                 |
| **`AntDrawer`**                    | Right-docked `--ant-bg-elevated` + `--ant-shadow-drawer`                | —                                                                  | Enters via `.ant-drawer-enter` (`300ms` `--ant-ease-out-circ`)                                                        | Traps focus cleanly, closes on `Escape`                                |
| **`AntStatusDot`**                 | `6px` circular semantic dot (`success` / `warning` / `error` / `info`)  | —                                                                  | `processing` adds `.ant-status-processing::after` `1.2s` pulse ring                                                   | Stops pulsing under `prefers-reduced-motion`                           |

### Live-Measured Ant Design 5 Motion Curves

| Token                  | Curve                                  | Duration                   | Enterprise Surface                                                              |
| :--------------------- | :------------------------------------- | :------------------------- | :------------------------------------------------------------------------------ |
| `--ant-ease-in-out`    | `cubic-bezier(0.645, 0.045, 0.355, 1)` | `--ant-dur-mid` (`200ms`)  | Buttons, inputs, density resizes, card borders, tabs                            |
| `--ant-ease-out-circ`  | `cubic-bezier(0.08, 0.82, 0.17, 1)`    | `--ant-dur-slow` (`300ms`) | Right-docked `AntDrawer` slide-in (`.ant-drawer-enter`) & modals                |
| `--ant-ease-out-back`  | `cubic-bezier(0.12, 0.4, 0.29, 1.46)`  | `--ant-dur-mid` (`200ms`)  | Floating notifications & popovers (`.ant-notice-enter` — sole subtle overshoot) |
| `--ant-ease-out-quint` | `cubic-bezier(0.23, 1, 0.32, 1)`       | `--ant-dur-mid` (`200ms`)  | Select menus & dropdown popups                                                  |
| `--ant-dur-fast`       | `100ms`                                | `--ant-ease-out`           | Quick checkbox toggles and subtle hover tint responses                          |

All transitions and keyframes collapse cleanly to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Enterprise middle-platform applications must maintain **WCAG 2.1 AA (`>= 4.5:1` for normal readable text, `>= 3:1` for non-text UI controls and large headings)** across both Light (`defaultAlgorithm`) and Dark (`darkAlgorithm`):

- **Neutral Text & Opacity Discipline**:
  - `--ant-text` (`rgba(0,0,0,0.88)` Light / `rgba(255,255,255,0.88)` Dark) and `--ant-text-secondary` (`0.65` alpha) deliver high readability across `#ffffff` / `#f5f5f5` and `#1f1f1f` / `#141414` surfaces.
  - **Tertiary Ink Guardrail**: Light `--ant-text-tertiary` (`rgba(0, 0, 0, 0.45)`, ~`3.31:1` on `#ffffff`) sits below `4.5:1`; use `--ant-text-secondary` for all readable timestamps, field labels, and table metadata, reserving `--ant-text-tertiary` strictly for decorative placeholders or disabled states.
- **Seed Color & Button Contrast Guardrails**:
  - Inline links & primary tags use `--ant-primary-text`: Daybreak Blue `#0958d9` on `#ffffff` (**`6.16:1`**) and on `#e6f4ff` (**`5.50:1`**) in Light; `#69b1ff` on `#1f1f1f` (**`7.33:1`**) in Dark.
  - Solid primary buttons with `--ant-text-on-primary` (`#ffffff`): Dark Daybreak Blue `#1668dc` (**`5.19:1`**), Light Purple `#722ed1` (**`6.94:1`**), and Light Volcano `#d4380d` (**`4.80:1`**) pass AA directly. Note that classic Light `#1677ff` (`4.10:1`) and Light Green `#389e0d` (`3.46:1`) fall slightly under `4.5:1` for `12px–14px` white text — prefer `14px` semibold / active-step darkened fills (`#0958d9` = `6.16:1`, `#237804` = `5.57:1`) when strict WCAG AA normal-text compliance is enforced.
- **Semantic Alert & Tag Contrast**:
  - Dark mode semantic pairs comfortably exceed AAA: Success `#95de64` on `#162312` (**`10.06:1`**), Warning `#ffd666` on `#2b2111` (**`11.34:1`**), Error `#ff9c9e` on `#2c1618` (**`8.50:1`**).
  - Light Error `#cf1322` on `#fff2f0` achieves **`5.10:1`**. Note that default Light `--ant-success-text` (`#389e0d` on `#f6ffed` = `3.37:1`) and `--ant-warning-text` (`#ad6800` on `#fffbe6` = `4.25:1`) are lighter than `4.5:1` — when building accessible badges or alerts, step text ink darker (e.g., `green-7` `#237804` / `gold-8` `#874d00`) so every semantic tag clears `>= 4.5:1`.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** darken Ant Design v5 primary buttons on hover — official hover MUST **lighten** (`#1677ff → #4096ff` in Light; `#1668dc → #3c89e8` in Dark) while `:active` deepens (`#0958d9` / `#1554ad`).
2. **DO NOT** reuse Dark Mode `#1668dc` as Light Mode primary blue, or mislabel Volcano `#fa541c` as Sunset Orange (`#fa8c16`).
3. **DO NOT** invent arbitrary compact heights (`24px` or `26px`) — official Ant Design v5 Compact density is strictly **`28px`** (`--ant-control-h`) with **`12px`** (`--ant-font-base`).
4. **DO NOT** use `--ant-text-tertiary` (`rgba(0,0,0,0.45)`) for essential captions or table data — route readable secondary copy through `--ant-text-secondary`.
5. **DO NOT** clutter end-user business pages with floating theme-switcher toolbars; restrict `AntSeedToolbar` experimentation to component labs and tenant appearance settings.
6. **DO NOT** apply bouncy `--ant-ease-out-back` overshoot to ProTable rows, buttons, or inputs — reserve it exclusively for floating notifications (`.ant-notice-enter`).
7. **DO NOT** embed Ant Group trademarks — use the clean-room geometric `AntPrismMark`.
