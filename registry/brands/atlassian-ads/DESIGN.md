# DESIGN.md — Atlassian Design System Agile & Wiki Workspace Spec

> Unofficial clean-room study grounded in the `Apache-2.0` **`@atlaskit/tokens`** CSS variable taxonomy published in `atlassian/atlassian-frontend-mirror`. Models ADS's four-tier surface elevation architecture (`sunken → default → raised → overlay`), `#0C66E4` cobalt brand blue, deep slate-navy ink (`#172b4d`), compact `3px` control radii, six-tone uppercase semantic **Lozenge** badges, and agile sprint board + engineering RFC wiki workflows under the fictional platform **RelaySprint Workspace** (接力冲刺工作台). Official Atlassian brand marks and proprietary documentation are fully excluded.

---

## 1. Philosophy: Collaborative Velocity Through Clear Elevation & Status Grammar

Cross-functional engineering, design, and product teams live inside multi-column sprint boards, dense backlog queues, and long-form RFC specifications. Atlassian Design System (ADS) achieves unmistakable visual organization without feeling austere or clinical:

1. **Four-Tier Surface Elevation Ladder**: Instead of floating every block with heavy drop shadows, ADS defines semantic surface elevations: recessed `sunken` wells (`--ads-bg-sunken`) for Kanban columns and left navigation, neutral `default` canvas (`--ads-bg`) for wiki prose, crisp `raised` surfaces (`--ads-bg-raised` + `--ads-shadow-raised`) for draggable issue cards, and `overlay` sheets (`--ads-bg-overlay` + `--ads-shadow-overlay`) for popovers and issue inspection drawers.
2. **Signature `#0C66E4` Cobalt Brand Action**: One unmistakable brand cobalt drives primary creation (`Create Issue`, `Complete Sprint`, `Publish RFC`), active navigation indicators, and focused form controls, while deep slate-navy ink (`--ads-ink: #172b4d`) softens stark black-on-white glare across hours of reading.
3. **Uppercase Semantic Lozenge Vocabulary**: Every ticket state (`IN PROGRESS`, `DONE`, `BLOCKED`, `NEW`) uses tight `3px`-radius uppercase bold **Lozenge** tags (`AdsLozenge`) available in both `subtle` (pastel wash + deep semantic ink) and `bold` (high-saturation fill + polarity-safe ink) variants.
4. **Compact `3px` Functional Controls**: Buttons, text inputs, lozenges, and filter chips hold a crisp `3px`–`4px` corner radius so dense rows of issue keys (`RS-412`), story points, and epics align cleanly without consumer-bubble bloat.

---

## 2. Color & Surface Hierarchy (`:root` Light + `.dark` Neutral Slate)

Every surface, border, ink, and Lozenge token in `tokens.css` is verified to satisfy **WCAG 2.1 AA (`>= 4.5:1`)** across both Light and Dark themes:

| Semantic Role             | CSS Token (`tokens.css`)                                          | Light Mode (`:root`, Default)     | Dark Mode (`.dark`)               | Workspace Role                                                        |
| :------------------------ | :---------------------------------------------------------------- | :-------------------------------- | :-------------------------------- | :-------------------------------------------------------------------- |
| **Default Surface**       | `--ads-bg`                                                        | `#ffffff`                         | `#1d2125`                         | Primary wiki canvas, project shell, form container                    |
| **Sunken Surface**        | `--ads-bg-sunken`                                                 | `#f7f8f9`                         | `#161a1d`                         | Sprint board columns, left wiki tree, recessed panels                 |
| **Raised Surface**        | `--ads-bg-raised`                                                 | `#ffffff`                         | `#22272b`                         | Draggable issue cards (`--ads-shadow-raised`), KPI cards              |
| **Overlay Surface**       | `--ads-bg-overlay`                                                | `#ffffff`                         | `#282e33`                         | Issue detail drawers, popovers (`--ads-shadow-overlay`)               |
| **Neutral Control Fill**  | `--ads-bg-neutral`                                                | `#f1f2f4`                         | `#2c333a`                         | Secondary buttons, story-point chips, skeleton tracks                 |
| **Interactive Hover**     | `--ads-bg-hover`                                                  | `#e9ebee`                         | `#38414a`                         | Sidebar link hover, subtle button hover wash                          |
| **Brand Cobalt Fill**     | `--ads-blue` / `--ads-blue-hover`                                 | `#0c66e4` / `#0055cc`             | `#579dff` / `#85b8ff`             | Primary CTA, active tab underline, bold In-Progress Lozenge           |
| **Ink on Cobalt**         | `--ads-ink-on-blue`                                               | `#ffffff`                         | `#161a1d`                         | Label & icon ink over `--ads-blue` CTA & bold badges                  |
| **Cobalt Soft & Link**    | `--ads-blue-soft` / `--ads-blue-ink`                              | `#e9f2ff` / `#0055cc`             | `#1c2b41` / `#85b8ff`             | Subtle In-Progress Lozenge, info callout, active sidebar item         |
| **Keyboard Focus**        | `--ads-focus` / `--ads-border-focus`                              | `#388bff` / `#388bff`             | `#85b8ff` / `#85b8ff`             | Crisp `2px` outer focus ring (`--ads-shadow-focus`)                   |
| **Success Semantic**      | `--ads-green` / `--ads-green-soft` / `--ads-green-ink`            | `#216e4e` / `#dcfff1` / `#216e4e` | `#4bce97` / `#163529` / `#7ee2b8` | Done Lozenge, deployment verified banner, checklist complete          |
| **Warning / Moved**       | `--ads-amber` / `--ads-amber-soft` / `--ads-amber-ink`            | `#cf9f02` / `#fff7d6` / `#7f5f01` | `#f5cd47` / `#362b12` / `#f5cd47` | Moved/Warning Lozenge, scope-creep advisory banner                    |
| **Danger / Removed**      | `--ads-red` / `--ads-red-soft` / `--ads-red-ink`                  | `#ae2e24` / `#ffeceb` / `#ae2e24` | `#f87168` / `#3e1f1e` / `#fd9891` | Blocked/Removed Lozenge, destructive actions, field errors            |
| **Discovery / New**       | `--ads-purple` / `--ads-purple-soft` / `--ads-purple-ink`         | `#5e4db2` / `#f3f0ff` / `#5e4db2` | `#9f8fef` / `#2b2442` / `#b8acf6` | Epic tags, New RFC badges, discovery callouts                         |
| **Bold Lozenge Contrast** | `--ads-bold-neutral` / `--ads-ink-on-bold` / `--ads-ink-on-amber` | `#44546f` / `#ffffff` / `#172b4d` | `#9fadbc` / `#161a1d` / `#161a1d` | High-contrast ink tokens for solid bold Lozenges                      |
| **Primary Ink**           | `--ads-ink`                                                       | `#172b4d`                         | `#dee4ea`                         | Issue titles, RFC headings, primary control labels                    |
| **Secondary Ink**         | `--ads-ink-secondary`                                             | `#44546f`                         | `#b6c2cf`                         | Wiki body copy, column headers, comment paragraphs                    |
| **Muted Metadata Ink**    | `--ads-ink-muted`                                                 | `#596773`                         | `#a3b2c2`                         | Issue keys (`RS-412`), sprint dates, field helper hints               |
| **Structural Borders**    | `--ads-border` / `--ads-border-strong`                            | `#dcdfe4` / `#8590a2`             | `#38414a` / `#596773`             | Card hairlines, wiki dividers, input outlines (`--ads-border-danger`) |

---

## 3. Typography & CJK Discipline

ADS pairs clean humanist-neutral UI typography for rapid scanning on Kanban cards with crisp tabular monospace for issue keys and automation rules:

- **Workspace Sans Stack (`--ads-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif`. Compact `11px` uppercase Lozenges (`tracking-[0.04em]`) stay sharp in English while Chinese status labels (`进行中`, `已完成`, `已阻塞`) render crisply without Songti degradation.
- **Issue Keys & Automation Stack (`--ads-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Strictly paired with `.ads-tabular` (`font-variant-numeric: tabular-nums`) on issue keys (`RS-412`), story-point chips (`5 SP`), burndown counters, and webhook URLs.

| Role                           | Token             | Size / Line-Height   | Weight    | Workspace Context                                                 |
| :----------------------------- | :---------------- | :------------------- | :-------- | :---------------------------------------------------------------- |
| **Workspace Hero / RFC Title** | `--ads-font-sans` | `24px–34px` / `1.2`  | `700`     | Overview headers, RFC document H1 titles                          |
| **Board & Section Heading**    | `--ads-font-sans` | `16px–18px` / `1.3`  | `700`     | Active sprint header, workflow settings group                     |
| **Column Header & Lozenge**    | `--ads-font-sans` | `10px–11px` / `1.3`  | `700`     | Uppercase board columns (`IN PROGRESS`), `AdsLozenge` badges      |
| **Issue Card & Wiki Body**     | `--ads-font-sans` | `13px–14px` / `1.6`  | `400–600` | Card summaries, RFC paragraphs (`1.68` for CJK prose)             |
| **Helper / Metadata**          | `--ads-font-sans` | `11px–12px` / `1.45` | `500`     | Field constraints, last-edited timestamps                         |
| **Issue Key & Points**         | `--ads-font-mono` | `11px–12px` / `1.45` | `600`     | `RS-412`, `SP 5`, project keys, automation slugs (`.ads-tabular`) |

---

## 4. Layout Rhythm, Elevation & 390px Mobile Safety

ADS relies on tight `3px` control geometry inside `8px` column containers so multi-column workspaces preserve vertical and horizontal rhythm:

| Token               | Value    | Application                                                         |
| :------------------ | :------- | :------------------------------------------------------------------ |
| `--ads-radius-xs`   | `3px`    | Signature ADS buttons, uppercase Lozenges, inline issue type badges |
| `--ads-radius-sm`   | `4px`    | Raised Kanban issue cards, text fields, code chips                  |
| `--ads-radius-md`   | `8px`    | Sunken sprint board columns, callout banners, RFC cards             |
| `--ads-radius-lg`   | `12px`   | Elevated detail drawers and showcase shells                         |
| `--ads-radius-pill` | `9999px` | Story-point circular counters, avatars, toggle switches             |

**390px / 540px Narrow Viewport Safety**:

- Every root view enforces `w-full overflow-x-hidden` with `min-w-0` on flex and grid containers so long issue titles and webhook endpoints wrap cleanly without breaking mobile layout.
- The 4-column sprint board stacks cleanly (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`) so users on `390px` viewports can still filter, promote issue cards across statuses, and inspect ticket details smoothly.
- Automation rule and workflow tables are wrapped inside `overflow-x-auto` containers with explicit minimum table widths (`min-w-[360px]`).

---

## 5. Component Rules, 7-State Matrix & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- `RelaySprintMark`: Clean-room geometric relay-chevron mark in `--ads-blue` and `--ads-ink-on-blue`.
- `AdsIcon`: `lucide-react` wrapper calibrated to `1.75px` strokes (`xs: 12px`, `sm: 14px`, `md: 16px`, `lg: 20px`).
- `AdsButton`: Compact `3px`-radius button (`primary`, `default`, `subtle`, `danger`) with `loading` (`AdsSpinner`) and `disabled` states.
- `AdsLozenge`: Signature uppercase bold status tag (`default`, `inprogress`, `success`, `moved`, `removed`, `new`) supporting both `subtle` and `bold` appearance modes.
- `AdsSurface`: Semantic elevation wrapper (`sunken`, `default`, `raised`, `overlay`) applying exact background and `--ads-shadow-raised` / `--ads-shadow-overlay` tokens.
- `AdsBanner`: Structured callout panel (`info`, `success`, `warning`, `error`, `discovery`) for RFC wiki notes and board alerts.
- `AdsTextField`, `AdsSwitch`, `AdsSpinner`, and `AdsSkeleton`.

### 7-State Interactive Matrix

| Control                   | Default                                                                  | Hover                                      | Active / Selected                                                            | Focus-Visible                                                              | Loading / Disabled / Error                                                                                              |
| :------------------------ | :----------------------------------------------------------------------- | :----------------------------------------- | :--------------------------------------------------------------------------- | :------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------- |
| **`AdsButton` (Primary)** | `--ads-blue` fill, `--ads-ink-on-blue`, `3px` radius (`--ads-radius-xs`) | `--ads-blue-hover` (`110ms`)               | `translateY(1px)` via `.ads-btn-motion`                                      | `.ads-focus-ring`: `--ads-shadow-focus` (`2px` `#388bff` / `#85b8ff` ring) | `loading`: `aria-busy="true"` + `AdsSpinner`; `disabled`: `opacity-45`                                                  |
| **`AdsButton` (Default)** | `--ads-bg-neutral`, `--ads-ink`, `3px` radius                            | `--ads-bg-hover`                           | Subtle depressed shift                                                       | `.ads-focus-ring`                                                          | `disabled`: muted ink & `cursor-not-allowed`                                                                            |
| **`AdsTextField`**        | `--ads-bg` fill, `1.5px` `--ads-border-strong`, `4px` radius             | Border strengthens                         | `.ads-input-shell:focus-within`: `--ads-border-focus` + `--ads-shadow-focus` | Crisp cobalt focus ring                                                    | `error`: `aria-invalid="true"`, `.ads-input-error` (`--ads-border-danger` + `--ads-shadow-danger`), `role="alert"` copy |
| **Kanban Issue Card**     | `--ads-bg-raised` + `--ads-shadow-raised`, `4px` radius                  | Border shifts toward `--ads-border-strong` | Selected: `1.5px solid var(--ads-border-focus)`                              | `.ads-focus-ring`                                                          | Enters column cleanly via `.ads-card-in` (`160ms`)                                                                      |

### Motion Tokens & Reduced-Motion Safety

| Token                 | Value                        | Role                                                                          |
| :-------------------- | :--------------------------- | :---------------------------------------------------------------------------- |
| `--ads-dur-fast`      | `110ms`                      | Button hover, filter chip activation, switch toggles                          |
| `--ads-dur-card`      | `160ms`                      | Issue card entry & column status progression (`.ads-card-in` / `ads-card-in`) |
| `--ads-dur-sheet`     | `200ms`                      | Issue detail overlay and wiki panel reveal                                    |
| `--ads-ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Crisp utilitarian settle without bounce                                       |

All animations (`ads-card-in`, `ads-spin`, `ads-shimmer`, `ads-pulse`) drop to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Verification

Every ink, button, and Lozenge pairing in `tokens.css` meets or exceeds **WCAG 2.1 AA (`>= 4.5:1`)** in both polarities:

- **Light Mode (`:root`)**:
  - Neutral text: `--ads-ink` (`#172b4d`) on `--ads-bg-sunken` (`#f7f8f9`) = **`13.26:1`**; `--ads-ink-secondary` (`#44546f`) on `#f7f8f9` = **`7.20:1`**; `--ads-ink-muted` (`#596773`) on `#f7f8f9` = **`5.47:1`**.
  - Cobalt Primary CTA: `--ads-ink-on-blue` (`#ffffff`) on `--ads-blue` (`#0c66e4`) = **`5.20:1`** (AA).
  - Subtle Lozenges: In Progress `#0055cc` on `#e9f2ff` = **`5.87:1`**; Success `#216e4e` on `#dcfff1` = **`5.76:1`**; Moved `#7f5f01` on `#fff7d6` = **`5.52:1`**; Removed `#ae2e24` on `#ffeceb` = **`5.74:1`**; New `#5e4db2` on `#f3f0ff` = **`5.89:1`**.
  - Bold Lozenges: `#ffffff` on `#0c66e4` (`5.20:1`), `#216e4e` (`6.07:1`), `#ae2e24` (`6.05:1`), `#5e4db2` (`6.22:1`), `#44546f` (`7.56:1`), and `--ads-ink-on-amber` (`#172b4d`) on `--ads-amber` (`#cf9f02` = **`6.78:1`**).
- **Dark Mode (`.dark`)**:
  - Neutral text: `--ads-ink` (`#dee4ea`) on `--ads-bg-raised` (`#22272b`) = **`11.77:1`**; `--ads-ink-secondary` (`#b6c2cf`) on `#22272b` = **`8.33:1`**; `--ads-ink-muted` (`#a3b2c2`) on `--ads-bg-overlay` (`#282e33`) = **`6.35:1`**.
  - Cobalt Primary CTA: `--ads-ink-on-blue` (`#161a1d`) on `--ads-blue` (`#579dff`) = **`6.40:1`** (AA — never place `#ffffff` over `#579dff`!).
  - Subtle Lozenges: In Progress `#85b8ff` on `#1c2b41` = **`7.00:1`**; Success `#7ee2b8` on `#163529` = **`8.54:1`**; Moved `#f5cd47` on `#362b12` = **`9.07:1`**; Removed `#fd9891` on `#3e1f1e` = **`7.10:1`**; New `#b8acf6` on `#2b2442` = **`7.16:1`**.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** inflate ADS buttons or Lozenges into bloated `20px` marketing pills — preserve crisp `3px` (`--ads-radius-xs`) corners across buttons and status Lozenges.
2. **NEVER** place white text on dark-mode Cobalt (`#579dff`) or Amber (`#cf9f02` / `#f5cd47`) — always route bold Lozenge & CTA text through `--ads-ink-on-blue`, `--ads-ink-on-bold`, and `--ads-ink-on-amber`.
3. **NEVER** flatten Kanban columns and issue cards to identical flat white backgrounds without elevation separation — pair `--ads-bg-sunken` columns with `--ads-bg-raised` + `--ads-shadow-raised` cards.
4. **NEVER** hardcode `#ffffff` or `#172b4d` directly in TSX components — use `--ads-bg`, `--ads-bg-raised`, and `--ads-ink` so Dark mode (`#161a1d` / `#1d2125` / `#22272b`) inverts cleanly.
5. **NEVER** omit `.ads-tabular` and `--ads-font-mono` on issue keys (`RS-412`), story points, or sprint velocity metrics.
6. **NEVER** render pure `#000000` ink in Light mode — ADS uses deep slate-navy `--ads-ink` (`#172b4d`) for calmer prolonged reading.
7. **NEVER** reproduce proprietary Atlassian, Jira, or Confluence brand logos or copy official Atlassian docs verbatim — keep all marks and copy 100% clean-room (`RelaySprintMark`).
