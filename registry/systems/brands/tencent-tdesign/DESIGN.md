# DESIGN.md — Tencent TDesign Cross-Platform System (Clean-Room Specification)

> Unofficial clean-room open-source token study normalized from **Tencent TDesign (`github.com/Tencent/tdesign` & `github.com/Tencent/tdesign-common`, MIT)**. Captures Tencent's cross-platform enterprise visual grammar: disciplined `#0052D9` brand blue (`#699EF5` in Dark Mode), breathable `#F3F3F3` / `#FFFFFF` (`#181818` / `#242424` Dark) neutral planes, a strict `8px` spacing rhythm, `3px / 6px / 9px` multi-terminal radii, and unified Desktop + Mobile H5 + Mini-Program control semantics. All workspace scenarios use the fictional clean-room hub **HarborGrid Cloud (港湾云枢)** with zero Tencent or TDesign trademarks.

---

## 1. Philosophy & Visual Thesis: Inclusive Clarity Across Web, Mobile, and Mini-Programs

Large enterprise ecosystems rarely live inside a single desktop browser tab—operators configure cloud pipelines on wide monitors while field managers approve rollouts inside mobile H5 screens and Mini-Programs. TDesign bridges these worlds under a single calm, structured grammar built on four principles:

1. **Disciplined `#0052D9` Institutional Blue**: Deeper and calmer than hyper-electric SaaS blues, `#0052D9` (`--tds-brand`) delivers **`6.54:1`** contrast with white labels right out of the box—projecting reliability across multi-tenant dashboards, payment clearances, and cross-terminal alerts without visual fatigue.
2. **Breathable `#F3F3F3` / `#181818` Neutral Separation**: Instead of stacking heavy borders or blurred elevation cards, TDesign rests pure white `#FFFFFF` containers (`--tds-bg-container`) cleanly over a calm `#F3F3F3` neutral page floor (`--tds-bg-page`). Dark mode mirrors this exact depth step across `#181818` → `#242424` → `#2C2C2C`.
3. **Structured `8px` Spacing Rhythm**: Every padding inset, card gap, table cell, and mobile touch block aligns cleanly to multiples of `8px` (`--tds-space-1: 4px`, `--tds-space-2: 8px`, `--tds-space-3: 16px`, `--tds-space-4: 24px`, `--tds-space-5: 32px`), producing effortless breathing room even inside high-density release matrices.
4. **Unified Desktop & Mini-Program Semantics**: Buttons, status tags, form inputs, and progress banners share identical semantic token names and feedback rules across desktop (`3px–6px` radii) and Mini-Program touch cards (`9px–12px` radii), minimizing cognitive switching for cross-terminal users.

---

## 2. Color & Surface Hierarchy (`tokens.css` Canonical Map)

All neutral surfaces, brand tones, and semantic alert tokens in `tokens.css` are normalized from `tdesign-common` and verified to clear WCAG 2.1 AA across both `:root` (Light) and `.dark` (Dark).

| Semantic Role                 | Token (`tokens.css`)                                   | Light (`:root`)                       | Dark (`.dark`)                           | Cross-Platform Usage                                              |
| :---------------------------- | :----------------------------------------------------- | :------------------------------------ | :--------------------------------------- | :---------------------------------------------------------------- |
| **Base Document Background**  | `--tds-bg`                                             | `#ffffff`                             | `#181818`                                | Root viewport background and navigation bar shell                 |
| **Breathable Page Floor**     | `--tds-bg-page`                                        | `#f3f3f3`                             | `#181818`                                | Outer workspace canvas cradling modular containers                |
| **Primary Container**         | `--tds-bg-container`                                   | `#ffffff`                             | `#242424`                                | Cards, rollout tables, form panels, mini-program shells           |
| **Secondary Container**       | `--tds-bg-secondary`                                   | `#f3f3f3`                             | `#2c2c2c`                                | Table header rows, inset telemetry blocks, filter trays           |
| **Component Resting Fill**    | `--tds-bg-component`                                   | `#eeeeee`                             | `#383838`                                | Inactive pills, skeleton placeholders, switch tracks              |
| **Elevated Floating Surface** | `--tds-bg-elevated`                                    | `#ffffff`                             | `#2c2c2c`                                | Popovers, side drawers, floating confirmation cards               |
| **Brand Blue Fill**           | `--tds-brand`                                          | `#0052d9`                             | `#699ef5`                                | Primary `base` buttons, active switches, rollout bars             |
| **Brand Hover / Active**      | `--tds-brand-hover` / `--tds-brand-active`             | `#0044b5` / `#003491`                 | `#85b1f8` / `#528cf0`                    | Tactile hover and active press states on brand controls           |
| **Ink on Brand Fill**         | `--tds-ink-on-brand`                                   | `#ffffff`                             | `#071429`                                | Guaranteed AA+ foreground contrast on `--tds-brand`               |
| **Brand Inline Text**         | `--tds-brand-ink` / `--tds-brand-ink-soft`             | `#0052d9` / `#0047bd`                 | `#699ef5` / `#85b1f8`                    | Text buttons, active tab labels, blue tag inks                    |
| **Brand Soft Surface**        | `--tds-brand-soft` / `--tds-brand-border`              | `#f2f3ff` / `#b5c7ff`                 | `#16243d` / `#2a4a80`                    | Active navigation highlights, selected rows, info banners         |
| **Primary Content Ink**       | `--tds-ink`                                            | `#181818`                             | `#f3f3f3`                                | Headings, table cell labels, active form text                     |
| **Secondary Content Ink**     | `--tds-ink-secondary`                                  | `#4b4b4b`                             | `#c4c4c4`                                | Explanatory paragraphs, card subtitles, secondary stats           |
| **Muted Metadata Ink**        | `--tds-ink-muted`                                      | `#595959`                             | `#a8a8a8`                                | Table column headers, timestamps, input helper hints              |
| **Disabled Chrome Ink**       | `--tds-ink-disabled`                                   | `#8b8b8b`                             | `#6e6e6e`                                | Strictly for disabled controls & inactive decorative icons        |
| **Component Borders**         | `--tds-border` / `--tds-stroke`                        | `#dcdcdc` / `#e7e7e7`                 | `#4b4b4b` / `#333333`                    | Control outlines (`border`) & subtle hairline dividers (`stroke`) |
| **Focus Border & Halo**       | `--tds-border-focus` / `--tds-shadow-focus`            | `#0052d9` / `2px rgba(0,82,217,0.24)` | `#699ef5` / `2px rgba(105,158,245,0.34)` | Crisp keyboard focus ring on inputs, tabs, and buttons            |
| **Success Semantic Pair**     | `--tds-success-soft` / `--tds-success-ink`             | `#e3f9e9` / `#146b46`                 | `#132b20` / `#5cd69c`                    | Healthy services, completed rollouts, verified badges             |
| **Warning Semantic Pair**     | `--tds-warning-soft` / `--tds-warning-ink`             | `#fff1e9` / `#8f4700`                 | `#301f10` / `#ffae63`                    | Gray-release holds, pending approvals, quota alerts               |
| **Error Solid & Soft Pair**   | `--tds-error` / `--tds-error-soft` / `--tds-error-ink` | `#c42e27` / `#fff0ed` / `#b52520`     | `#c42e27` / `#361818` / `#ff8f8a`        | Destructive triggers (`--tds-ink-on-error`), validation alerts    |

---

## 3. Typography & CJK Discipline

- **Cross-Platform Enterprise Sans (`--tds-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif` — engineered so Simplified Chinese UI strings (`14px` body, `16px` container titles) share consistent visual x-height and baseline rhythm with Latin labels across desktop and Mini-Program viewports, with zero Songti fallback.
- **Telemetry & AppID Monospace (`--tds-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — paired with `.tds-tabular` (`font-variant-numeric: tabular-nums`) for Mini-Program AppIDs (`mp-8421`), release versions, rollout percentages, and latency budgets.

| Role                     | Font Stack        | Size / Weight       | Leading | Multi-Terminal Role                                            |
| :----------------------- | :---------------- | :------------------ | :------ | :------------------------------------------------------------- |
| **Portal Title**         | `--tds-font-sans` | `22px–28px` / `700` | `1.3`   | Hub hero headlines and workspace banners (`-0.015em`)          |
| **Container Heading**    | `--tds-font-sans` | `16px` / `600`      | `1.5`   | Card titles, mini-program module headers, drawer titles        |
| **Body & Table Cells**   | `--tds-font-sans` | `14px` / `400–500`  | `1.57`  | Standard forms, rollout table cells, handoff prose (`1.7` CJK) |
| **Metadata & Tags**      | `--tds-font-sans` | `12px` / `500`      | `1.5`   | Table headers, timestamps, status pills, input hints           |
| **Identifiers & Ratios** | `--tds-font-mono` | `12px–13px` / `500` | `1.45`  | AppIDs, rollout percentages, token names (`.tds-tabular`)      |

---

## 4. Layout Rhythm, Geometry & 390px Safety

1. **Strict `8px` Modular Spacing Grid**:
   - `--tds-space-1` (`4px`): Micro badge gaps and tight icon-label pairing.
   - `--tds-space-2` (`8px`): Segmented control padding, compact toolbar gaps.
   - `--tds-space-3` (`16px`): Default card gutter, table cell horizontal padding, mobile screen margin.
   - `--tds-space-4` (`24px`): Desktop container padding and section rhythm.
   - `--tds-space-5` (`32px`): Major portal hero breathing space.
2. **Three-Step Multi-Terminal Radius Hierarchy**:
   - `--tds-radius-sm` (`3px`): Compact desktop buttons, inputs, status tags, checkboxes, skeletons.
   - `--tds-radius-md` (`6px`): Enterprise cards, tables, alert banners, dropdowns.
   - `--tds-radius-lg` (`9px`): Mini-Program preview cards, modals, elevated panels.
   - `--tds-radius-xl` (`12px`): Bottom sheets and hero showcase frames.
   - `--tds-radius-pill` (`9999px`): Toggle switches and progress track capsules.
3. **390px / 540px Narrow Viewport Safety**: Every scene root enforces `overflow-x-hidden`, all grid columns and flex items carry `min-w-0`, terminal tabs wrap cleanly without cropping, and multi-column service rollout tables scroll cleanly inside `overflow-x-auto`.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- `HarborGridMark`: Clean-room interlocking square-grid SVG mark (zero Tencent/TDesign trademarks).
- `TdsButton`: Variants `base` (primary brand blue), `outline`, `dashed`, `text`, and `danger` across `sm | md | lg` sizes with `loading` (`<TdsSpinner>`), `disabled`, and `.tds-focus`.
- `TdsTag`, `TdsCard`, `TdsInput`, `TdsSwitch`, `TdsBanner`, and `TdsSkeleton`: Full 7-state coverage across desktop and mobile densities, including `.tds-input-error` + `aria-invalid` validation feedback.

### Component State Matrix

| Component                | Default                                                                 | Hover                                                | Active / Focus-Visible                                                  | Disabled / Loading / Error                                                              |
| :----------------------- | :---------------------------------------------------------------------- | :--------------------------------------------------- | :---------------------------------------------------------------------- | :-------------------------------------------------------------------------------------- |
| **`TdsButton` (`base`)** | `--tds-brand` bg, `--tds-ink-on-brand` ink, `3px` radius                | Shifts to `--tds-brand-hover` (`120ms`, `.tds-ctrl`) | Shifts to `--tds-brand-active`; `.tds-focus` shows `--tds-shadow-focus` | `disabled`: muted opacity; `loading`: `aria-busy="true"` + `<TdsSpinner>`               |
| **`TdsInput`**           | `--tds-bg-container`, `1px` `--tds-border`, `3px` radius                | Border deepens toward `--tds-brand-border`           | Border `--tds-border-focus` + `--tds-shadow-focus`                      | `.tds-input-error` applies `--tds-error` border + `--tds-shadow-error` + `role="alert"` |
| **`TdsCard`**            | `--tds-bg-container`, `1px` `--tds-stroke`, `6px` (`9px` mobile) radius | Flat crisp surface; zero bouncy card lift            | Interactive card buttons carry `.tds-focus`                             | Pairs cleanly with `<TdsSkeleton>` blocks during data fetch                             |
| **`TdsSwitch`**          | `--tds-bg-component` off / `--tds-brand` on, pill track                 | Smooth track transition (`120ms`)                    | `.tds-focus` halo around pill track                                     | `disabled`: reduced opacity + `cursor-not-allowed`                                      |

### TDesign Motion Choreography

| Token / Animation                 | Timing & Curve                                                   | Role                                                        |
| :-------------------------------- | :--------------------------------------------------------------- | :---------------------------------------------------------- |
| `--tds-dur-fast`                  | `120ms` `--tds-ease-standard` (`cubic-bezier(0.38, 0, 0.24, 1)`) | Button hovers, border focus shifts, table row highlight     |
| `--tds-dur-base` + `tds-panel-in` | `200ms` `--tds-ease-standard`                                    | Web / H5 / Mini-Program terminal view switch & banner entry |
| `--tds-dur-drawer`                | `240ms` `--tds-ease-standard`                                    | Side configuration panels and deployment checklists         |
| `tds-spin` / `tds-shimmer`        | `720ms` / `1450ms`                                               | Async release spinner and container loading skeletons       |

All transitions and keyframe animations collapse automatically under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every text, button, muted label, and semantic badge combination is mathematically verified to pass WCAG 2.1 AA (`>= 4.5:1`) in both Light (`:root`) and Dark (`.dark`):

- **Neutral Text & Surfaces**:
  - Light: `--tds-ink` (`#181818`) on `#FFFFFF` = **`17.76:1`** (AAA), on `#F3F3F3` = **`16.00:1`**; `--tds-ink-secondary` (`#4B4B4B`) on `#FFFFFF` = **`8.72:1`**; `--tds-ink-muted` (`#595959`) on `#F3F3F3` = **`6.31:1`** (AA+).
  - Dark: `--tds-ink` (`#F3F3F3`) on `#242424` = **`13.99:1`** (AAA), on `#181818` = **`16.00:1`**; `--tds-ink-secondary` (`#C4C4C4`) on `#242424` = **`8.90:1`**; `--tds-ink-muted` (`#A8A8A8`) on `#2C2C2C` = **`5.87:1`**.
- **TDesign Brand Blue Dual-Polarity**:
  - Light: `--tds-ink-on-brand` (`#FFFFFF`) on `--tds-brand` (`#0052D9`) = **`6.54:1`** (AA+), hover `#0044B5` = **`8.42:1`**, active `#003491` = **`11.05:1`**; inline `--tds-brand-ink-soft` (`#0047BD`) on `--tds-brand-soft` (`#F2F3FF`) = **`7.22:1`**.
  - Dark: `--tds-ink-on-brand` (`#071429`) on `--tds-brand` (`#699EF5`) = **`6.84:1`** (AA+), hover `#85B1F8` = **`8.45:1`**, active `#528CF0` = **`5.58:1`**; inline `--tds-brand-ink` (`#699EF5`) on `#242424` = **`5.77:1`**; `--tds-brand-ink-soft` (`#85B1F8`) on `#16243D` = **`7.12:1`**.
- **Semantic Status Badges & Destructive Actions**:
  - Success (`5.90:1` L / `8.29:1` D), Warning (`6.19:1` L / `8.64:1` D), Error soft (`5.83:1` L / `7.34:1` D), Solid Error CTA (`5.57:1` in both modes).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** place white text (`#FFFFFF`) on Dark-mode `--tds-brand` (`#699EF5`) — always pair with `--tds-ink-on-brand` (`#071429`, `6.84:1` AA+).
2. **NEVER** break the structured `8px` spacing cadence (`4/8/16/24/32px`) with cramped arbitrary padding or inconsistent card gutters.
3. **NEVER** replace TDesign's calm `#F3F3F3` / `#181818` neutral backdrop with saturated gradient wallpapers, glassmorphism blur, or neon glow borders.
4. **NEVER** use `--tds-ink-disabled` (`#8B8B8B` / `#6E6E6E`) for legible table headers, timestamps, or helper text — always route readable metadata to `--tds-ink-muted` (`>= 5.8:1`).
5. **NEVER** split Web and Mini-Program experiences into mismatched color vocabularies — both surfaces must pull from the exact same `--tds-*` semantic tokens.
6. **NEVER** embed Tencent or TDesign trademarks or penguin emblems — use clean-room `HarborGridMark` assets only.
7. **NEVER** let Simplified Chinese headlines or dense rollout tables fall back to Songti serif fonts or trigger horizontal overflow at `390px`.
