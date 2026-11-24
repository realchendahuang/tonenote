# DESIGN.md — USWDS Civic Public-Service Design System

> Unofficial clean-room open-source study normalized from the public-domain **U.S. Web Design System (USWDS)** (`uswds/uswds`, `CC0-1.0`). Models USWDS's **official Light Mode** (`:root` — `0–90` luminance-graded palette anchored in Federal Blue `#005ea2`, Authority Navy `#162e51`, Civic Red `#b50909`, and `4px` `#2491ff` keyboard focus outlines) plus an **extrapolated High-Contrast Dark Mode** (`.dark` — grade-90 `#161b22` canvas, `#1f252e` / `#28303b` bands, and Blue-30v `#73b3e7` paired with `#0c1a2a` ink). All scenes represent the fictional clean-room agency _CivicWorks Public Services_ (`civicworks.example`) using open-source `Public Sans`, `Merriweather`, `IBM Plex Mono`, and `Noto Sans SC`, with zero real U.S. government flags or official federal seals.

---

## 1. Philosophy & Visual Thesis: Universal Public Trust & The 0–90 Magic Number

Public-service portals cannot opt out of users with low vision, slow rural broadband, keyboard-only navigation, or aging hardware. USWDS strips away commercial SaaS ornamentation in favor of **radical clarity, plain language, and mathematical accessibility**:

1. **The 0–90 Luminance-Graded "Magic Number"**: Every color family in USWDS maps to perceptual luminance grades from `0` (pure white) to `90` (near-black). Any foreground/background pairing separated by **at least 50 grade points** guarantees WCAG 2.1 AA (`>= 4.5:1`), while a **70-point gap** guarantees AAA (`>= 7:1`).
2. **Official Website Banner Discipline (`UsaBanner`)**: Every portal opens with a compact top trust bar (`--usw-bg-alt`) explaining in plain language how citizens verify an official domain and HTTPS encryption before entering personal information.
3. **Authority Serif + Utilitarian Sans Pairing**: Bold `Merriweather` serif headlines (`--usw-font-serif`) project institutional trustworthiness and legal gravity, while `Public Sans` (`--usw-font-sans`) — created specifically by USWDS — powers crisp forms, step counters, and instructions.
4. **Unmistakable `4px` Keyboard Focus (`--usw-focus`) & `8px` Left-Bar Alerts (`.usw-alert`)**: Rather than subtle 1px rings that disappear on bright monitors, every interactive control commands a thick `4px solid var(--usw-focus)` outline (`2px` offset). System notices and form error summaries carry an unmistakable `8px` semantic left bar (`--usw-border-w-alert`) paired with solid iconography.
5. **High-Completion Accessible Civic Forms**: Complex benefit applications break down into a **Step Indicator (`UsaStepIndicator`)** with segmented bars, large clickable **Tile Radios**, explicit `Required (*)` markers, memorable date fields, and a top **Error Summary** alert when fields fail validation.

---

## 2. Color & Surface Hierarchy: 0–90 Luminance Grades Across Light & Dark Modes

All `--usw-*` tokens in `tokens.css` map USWDS's grade architecture into verified Light (`:root`) and extrapolated Dark (`.dark`) pairings exceeding **WCAG 2.1 AA (`>= 5.8:1`)**.

| Semantic Role                              | Token (`tokens.css`)                                                  | Light Mode (`:root`)              | Dark Mode (`.dark`)               | Verified Contrast & Civic Usage                                                         |
| :----------------------------------------- | :-------------------------------------------------------------------- | :-------------------------------- | :-------------------------------- | :-------------------------------------------------------------------------------------- |
| **Page Canvas (Grade 0 / 90)**             | `--usw-bg`                                                            | `#ffffff`                         | `#161b22`                         | Primary document canvas (`17.22:1` / `15.42:1` AAA with `--usw-ink`)                    |
| **Banner / Alternate Band (Grade 5 / 85)** | `--usw-bg-alt`                                                        | `#f0f0f0`                         | `#1f252e`                         | Official banner bar, table headers, subtle stripes (`15.11:1` / `13.74:1`)              |
| **Contrast Panel (Grade 10 / 80)**         | `--usw-bg-contrast`                                                   | `#e6e6e6`                         | `#28303b`                         | Recessed callout wells, `.usw-skeleton` bars, base buttons                              |
| **Card / Form Surface**                    | `--usw-surface` / `--usw-surface-hover`                               | `#ffffff` / `#e8edf2`             | `#1b2129` / `#252e3a`             | Service cards, Tile Radios, form inputs & hover tints                                   |
| **Authority Navy Hero Band**               | `--usw-hero-bg` / `--usw-hero-surface`                                | `#162e51` / `#1f3c66`             | `#0f1c2e` / `#182b45`             | Portal hero banner, civic identifier footer (`13.60:1` / `15.27:1` AAA)                 |
| **Hero Ink & Muted**                       | `--usw-hero-ink` / `--usw-hero-muted`                                 | `#ffffff` / `#c7d9ec`             | `#f0f2f5` / `#b5cde3`             | Hero headline & plain-language subhead (`9.43:1` / `10.45:1` AAA)                       |
| **Federal Primary Blue (60v / 30v)**       | `--usw-primary` / `--usw-primary-hover`                               | `#005ea2` / `#1a4480`             | `#73b3e7` / `#97c8ef`             | Primary CTAs, active step segments, selected Tile Radio borders                         |
| **Primary CTA Ink**                        | `--usw-ink-on-primary`                                                | `#ffffff`                         | `#0c1a2a`                         | **`6.72:1` AA+** (Light) / **`7.80:1` AAA** (Dark — never white on `#73b3e7`!)          |
| **Interactive Link & Soft Wash**           | `--usw-primary-ink` / `--usw-primary-soft` / `--usw-primary-soft-ink` | `#005ea2` / `#eff6fb` / `#004b82` | `#73b3e7` / `#13293e` / `#97c8ef` | Links (`6.72:1` / `7.69:1`), selected tile fill (`8.26:1` / `8.36:1`)                   |
| **Civic Red Action (60v)**                 | `--usw-red` / `--usw-red-hover` / `--usw-ink-on-red`                  | `#b50909` / `#8b0a03` / `#ffffff` | `#ff7a70` / `#ff9a92` / `#1b0b0b` | Secondary emergency/destructive actions (`6.98:1` / `7.52:1` AAA)                       |
| **Primary Ink (Grade 90 / 5)**             | `--usw-ink`                                                           | `#1b1b1b`                         | `#f0f2f5`                         | Body headings, form labels, tabular figures (`17.22:1` / `15.42:1` AAA)                 |
| **Secondary Prose Ink (Grade 70)**         | `--usw-ink-secondary`                                                 | `#3d4551`                         | `#cfd5dd`                         | Program explanations, legal eligibility rules (`9.68:1` / `9.02:1` AAA)                 |
| **Muted Hint Ink (Grade 60)**              | `--usw-ink-muted`                                                     | `#4c525b`                         | `#a3adb9`                         | Field hints, timestamps, table metadata (`6.31:1` on `#e6e6e6` / `5.86:1` on `#28303b`) |
| **Sturdy Borders & 4px Focus**             | `--usw-border` / `--usw-border-strong` / `--usw-focus`                | `#c9c9c9` / `#565c65` / `#2491ff` | `#3b4554` / `#818d9e` / `#58a6ff` | Card frames, high-contrast input borders, `4px` keyboard focus ring                     |
| **Success 8px Alert**                      | `--usw-success` / `--usw-success-soft` / `--usw-success-ink`          | `#00a91c` / `#ecf3ec` / `#1a5e20` | `#45c458` / `#132c19` / `#7ee088` | Approved benefits, submission receipts (`6.98:1` Light / `9.20:1` Dark)                 |
| **Warning 8px Alert**                      | `--usw-warning` / `--usw-warning-soft` / `--usw-warning-ink`          | `#ffbe2e` / `#faf3d1` / `#6e4c00` | `#ffbe2e` / `#33270d` / `#ffd262` | Approaching deadlines, missing documents (`6.97:1` Light / `10.19:1` Dark)              |
| **Error 8px Alert**                        | `--usw-error` / `--usw-error-soft` / `--usw-error-ink`                | `#d54309` / `#f4e3db` / `#9c1e0b` | `#ff7a70` / `#3b1914` / `#ff9684` | Validation summaries & field errors (`6.47:1` Light / `7.45:1` Dark)                    |
| **Info 8px Alert**                         | `--usw-info` / `--usw-info-soft` / `--usw-info-ink`                   | `#00bde3` / `#e7f6f8` / `#005470` | `#4ccce8` / `#112b33` / `#7cdbf0` | Program guidance & eligibility notices (`7.57:1` Light / `9.35:1` Dark)                 |

---

## 3. Typography & CJK Discipline: Public Sans + Merriweather Authority

USWDS's typographic voice pairs institutional dignity with effortless form scanning:

- **Authority Serif (`--usw-font-serif`)**: `"Merriweather", "Noto Serif SC", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", Georgia, serif` — applied specifically to portal hero headlines, major page titles (`H1`), and statutory section titles to distinguish official public guidance from UI controls.
- **Civic Interface Sans (`--usw-font-sans`)**: `"Public Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif` — powers all navigation, buttons, form labels, step indicators, alerts, and plain-language body prose.
- **Reference Code Mono (`--usw-font-mono`)**: `"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` — paired with `.usw-tabular` (`font-variant-numeric: tabular-nums`) on confirmation receipts (`CW-2026-90412`), fiscal amounts, postal codes, and filing dates.
- **CJK Mixed-Script Discipline**: Keep Chinese public-service instructions at `15px–16px` with `1.65–1.72` line height within a `60–68ch` reading measure so citizens viewing at `200%` zoom never lose tracking across dense civic clauses.

| Type Role                     | Token              | Size / Line-Height   | Weight    | Public-Service Usage                                                |
| :---------------------------- | :----------------- | :------------------- | :-------- | :------------------------------------------------------------------ |
| **Portal Hero / Page Title**  | `--usw-font-serif` | `26px–36px` / `1.22` | `700–900` | Hero banner headline, major benefit program titles                  |
| **Section Authority Heading** | `--usw-font-serif` | `18px–22px` / `1.3`  | `700`     | Step headings, eligibility section headers                          |
| **UI Component & Label**      | `--usw-font-sans`  | `14px–16px` / `1.45` | `600–700` | Form labels, Tile Radio titles, Alert titles, buttons               |
| **Plain-Language Body**       | `--usw-font-sans`  | `14px–15px` / `1.62` | `400`     | Instructions, banner explanation, statutory notes                   |
| **Field Hint & Metadata**     | `--usw-font-sans`  | `12px–13px` / `1.5`  | `400–500` | Format hints (`MM / DD / YYYY`), agency footers (`--usw-ink-muted`) |
| **Case ID & Filing Date**     | `--usw-font-mono`  | `12px–13px` / `1.45` | `500–600` | Receipt codes, grant amounts, audit logs (`.usw-tabular`)           |

---

## 4. Layout Rhythm, Geometry & 390px Mobile Safety

1. **Mandatory Top-of-Page Hierarchy**: Every civic page opens with the compact **Official Website Banner (`UsaBanner`)** on `--usw-bg-alt`, followed by the crisp agency header (`CivicKeystoneMark` + site title + utility controls), and then the main content band.
2. **Generous Form & Reading Measure**: Restrict multi-step civic forms and eligibility instructions to readable `max-w-2xl` / `max-w-3xl` columns with spacious `16px–24px` vertical field spacing (`space-y-5`) so touch targets and error states never collide.
3. **Sturdy `0px` / `4px` Structural Geometry**: Buttons resolve to crisp `4px` (`--usw-radius-sm`), while inputs (`.usw-input`) and `8px` left-bar Alerts (`.usw-alert`) stay clean architectural `0px` rectangles — reinforcing seriousness and clarity.
4. **390px & 540px Mobile Safety**: Root containers enforce `overflow-x-hidden`; every grid column and flex item uses `min-w-0`; memorable date fields (`Month / Day / Year`) and step bars wrap cleanly; and every grant case table or security audit log sits inside an `overflow-x-auto` container.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- `CivicKeystoneMark`, `UswIcon`, `UsaBanner`, `UsaHeader` (with `4px` bottom-bordered primary `<nav>`), `UsaSummaryBox`, `UsaGrantAllocationSvg`, `UsaIdentifierFooter`, `UsaButton` (`primary | secondary | outline | base`), `UsaAlert` (`info | success | warning | error`), `UsaStepIndicator`, `UsaTextField`, `UsaTileRadio`, `UsaSwitch`, `UsaSpinner`, `UsaSkeleton`.

### Interactive 7-State Matrix

| Component                         | Default                                                             | Hover                             | Active / Focus-Visible                                                       | Disabled / Loading / Error                                                      |
| :-------------------------------- | :------------------------------------------------------------------ | :-------------------------------- | :--------------------------------------------------------------------------- | :------------------------------------------------------------------------------ |
| **`UsaButton` (Primary)**         | `--usw-primary`, `--usw-ink-on-primary`, `4px` radius               | `--usw-primary-hover` (`100ms`)   | `--usw-primary-active`; `4px solid var(--usw-focus)` (`2px` offset)          | `disabled` (`opacity-50`); `loading` (`aria-busy="true"` + `UsaSpinner`)        |
| **`UsaTextField` (`.usw-input`)** | `0px` radius, `1px solid var(--usw-border-strong)`, `--usw-surface` | Border darkens to `--usw-ink`     | `4px solid var(--usw-focus)` (`2px` offset)                                  | `.usw-input-error` (`2px` `--usw-error`), `aria-invalid`, inline `role="alert"` |
| **`UsaTileRadio`**                | `2px` `--usw-border` clickable card (`4px` radius)                  | Border highlights `--usw-primary` | Selected: `2px` `--usw-primary` + `--usw-primary-soft` fill + bold checkmark | Keyboard navigable via `role="radiogroup"`                                      |
| **`UsaAlert` (`.usw-alert`)**     | `8px` left semantic stripe + `-soft` background + `-ink` heading    | Action link hover underline       | `4px` `--usw-focus` outline                                                  | `role="alert"` on error summary banners                                         |
| **`UsaStepIndicator`**            | Equal-width horizontal segments (`8px` tall) + bold step counter    | Stationary (zero distraction)     | Completed/current segments fill `--usw-primary`                              | Inline step validation blocks advancing with clear error alert                  |

### Section 508 Motion Tokens

| Token              | Value                        | Purpose                                                           |
| :----------------- | :--------------------------- | :---------------------------------------------------------------- |
| `--usw-dur-fast`   | `100ms`                      | Button fills, input borders, Tile Radio selection                 |
| `--usw-dur-normal` | `160ms`                      | Official Website Banner expand/collapse disclosure                |
| `--usw-dur-step`   | `200ms`                      | Multi-step civic form panel transition (`@keyframes usw-step-in`) |
| `--usw-ease-civic` | `cubic-bezier(0.2, 0, 0, 1)` | Decisive zero-overshoot public-service transition                 |

All transitions and keyframes (`usw-step-in`, `usw-spin`, `usw-skeleton-pulse`) drop to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every Light (`:root`) and Dark (`.dark`) text, alert, hero, and button pairing achieves **WCAG 2.1 AA+ (`>= 5.86:1`)** — comfortably exceeding statutory Section 508 minimums:

- **Light Mode Verified Ratios**:
  - `--usw-ink` (`#1b1b1b`) on `--usw-bg` (`#ffffff`) = **`17.22:1`** (AAA) and on `--usw-bg-alt` (`#f0f0f0`) = **`15.11:1`** (AAA).
  - `--usw-ink-secondary` (`#3d4551`) on `#ffffff` = **`9.68:1`** (AAA); `--usw-ink-muted` (`#4c525b`) on `--usw-bg-contrast` (`#e6e6e6`) = **`6.31:1`** (AA+).
  - `--usw-ink-on-primary` (`#ffffff`) on `--usw-primary` (`#005ea2`) = **`6.72:1`** (AA+); `--usw-ink-on-red` (`#ffffff`) on `--usw-red` (`#b50909`) = **`6.98:1`** (AA+); `--usw-hero-ink` (`#ffffff`) on `--usw-hero-bg` (`#162e51`) = **`13.60:1`** (AAA).
  - 8px Left-Bar Alerts: Success `#1a5e20`/`#ecf3ec` (**`6.98:1`**), Warning `#6e4c00`/`#faf3d1` (**`6.97:1`**), Error `#9c1e0b`/`#f4e3db` (**`6.47:1`**), Info `#005470`/`#e7f6f8` (**`7.57:1`** AAA).
- **Dark Mode Polarity Rules**:
  - Placing `#ffffff` over Dark Mode Blue-30v (`#73b3e7`) fails WCAG AA (`2.3:1`). Always pair `--usw-primary` (`#73b3e7`) with `--usw-ink-on-primary` (`#0c1a2a`) for **`7.80:1` AAA**, and `--usw-red` (`#ff7a70`) with `--usw-ink-on-red` (`#1b0b0b`) for **`7.52:1` AAA**.
  - Dark reading surfaces: `--usw-ink` (`#f0f2f5`) on `--usw-bg` (`#161b22`) = **`15.42:1`** (AAA); `--usw-ink-secondary` (`#cfd5dd`) on `--usw-bg-contrast` (`#28303b`) = **`9.02:1`** (AAA); `--usw-ink-muted` (`#a3adb9`) on `--usw-bg-contrast` (`#28303b`) = **`5.86:1`** (AA).
  - All dark 8px alerts surpass **`7.45:1` AAA** (`#7ee088`/`#132c19` = `9.20:1`, `#ffd262`/`#33270d` = `10.19:1`, `#ff9684`/`#3b1914` = `7.45:1`, `#7cdbf0`/`#112b33` = `9.35:1`).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** strip or shrink the `4px` keyboard focus outline (`--usw-border-w-focus: 4px`, `--usw-focus`) — high-visibility focus is a non-negotiable USWDS civic mandate.
2. **DO NOT** replace `8px` left-bar `.usw-alert` notices with rounded floating pastel toasts or drop-shadow marketing banners.
3. **DO NOT** render white text (`#ffffff`) on Dark Mode `#73b3e7` buttons or raw `#ffbe2e` yellow text on white canvases — always route through `--usw-ink-on-primary` and `--usw-warning-ink`.
4. **DO NOT** use placeholder text inside inputs as a replacement for visible `<label>` and explicit format hints — placeholders disappear on typing and fail Section 508 cognitive checks.
5. **DO NOT** wrap case registry tables without `overflow-x-auto` or compress radio controls below comfortable `44px` touch targets.
6. **DO NOT** decorate civic pages with glassmorphic gradients, floating hover bounces, or ambiguous jargon — write plain language first.
7. **DO NOT** display real U.S. government flags, federal agency seals, or `.gov` claims in clean-room demos — use the fictional `CivicWorks Public Services` (`civicworks.example`) and `CivicKeystoneMark`.
