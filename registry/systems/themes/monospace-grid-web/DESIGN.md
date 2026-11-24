# DESIGN.md — Monospace Grid Web (`monospace-grid-web`)

> Clean-room austere plain-text hypertext movement inspired by **`owickstrom/the-monospace-web` (`MIT`)** and **`Gioni06/terminal.css` (`MIT`)** — engineered for bilingual (`zh` / `en`) specification sheets, RFC ledgers, technical monographs, and character-grid tools under the clean-room identity **Monogrid Almanac** (等宽格志).

---

## 1. Philosophy & Visual Thesis: Strict `1ch × 1lh` Character-Grid Hypertext

Where nostalgic CRT terminal skins simulate glowing green phosphor glass (`retro-terminal`) and proportional academic papers imitate metal serif typesetting (`latex-paper`), **Monospace Grid Web** asks a sharper modernist question: _what happens when a modern web interface obeys the exact discipline of a pure monospace character cell (`1ch` wide × `1lh` tall) with zero visual ornamentation?_

1. **Universal `1ch × 1lh` Grid Discipline (`.mgw-grid-debug`)**: One monospace font stack (`--mgw-font-mono`) and one fixed baseline line-height (`--mgw-lh: 1.5rem`) govern every heading, table row, rule, and margin. A live toggleable character-grid debug ruler (`background-size: 1ch var(--mgw-lh)`) lets authors inspect vertical and horizontal cell snap directly on screen.
2. **Absolute Zero Ornamentation (`--mgw-radius: 0px`)**: Zero rounded corners, zero drop shadows, zero gradients, and zero backdrop blur. Hierarchy arises strictly from crisp `2px` architectural borders (`--mgw-border`), `4px double` structural callouts (`.mgw-box-double`), Unicode box-drawing borders (`┌─┬─┐`, `├─┼─┤`, `└─┴─┘`), and binary ink-on-paper contrast.
3. **Plain-Text Hypertext Control Grammar**: Actions read as literal bracketed commands (`[ FILTER ]`, `[ EXPORT ]`, `[ RESET ]`) that flip instantaneously to hard inverted ink (`--mgw-ink` background + `--mgw-on-ink` foreground) on hover or activation. Progress and diagnostics render as literal ASCII cell meters (`[████████░░] 80%`) and directory trees (`├──`, `└──`).
4. **Authentic Dual Polarity (Drafting Paper Light Default × Matte Graphite Dark)**: Default Light mode (`:root`) delivers razor-sharp carbon black `#111111` on pure drafting paper `#ffffff` (`18.8:1` contrast) accented by classic hypertext reference blue `#0044aa`. Switching to `.dark` inverts cleanly into matte graphite `#0e0f0e` with chalk-white `#ededeb` ink (`16.5:1` contrast) — zero fake phosphor bloom.

---

## 2. Color & Surface Hierarchy (Drafting Paper Light vs Matte Graphite Dark)

Every ink level, border rule, hypertext link, and errata status token in `tokens.css` is mathematically calibrated for **>= 4.5:1 WCAG 2.1 AA contrast** across both polarities.

| Token (`tokens.css`)  | Light Mode (`:root` — Default Drafting Paper) | Dark Mode (`.dark` — Matte Graphite Sheet) | Character-Grid & Editorial Role                     |
| :-------------------- | :-------------------------------------------- | :----------------------------------------- | :-------------------------------------------------- |
| `--mgw-bg`            | `#ffffff`                                     | `#0e0f0e`                                  | Primary plain-text canvas                           |
| `--mgw-bg-surface`    | `#f5f5f2`                                     | `#161816`                                  | Table headers, spec strips, sidebars, callouts      |
| `--mgw-bg-elevated`   | `#ffffff`                                     | `#1c1e1c`                                  | Box-framed panels (`.mgw-box`, `.mgw-box-double`)   |
| `--mgw-bg-sunken`     | `#ecece7`                                     | `#090a09`                                  | Form inputs, ASCII diagram wells, code quotes       |
| `--mgw-grid-line`     | `rgba(17, 17, 17, 0.1)`                       | `rgba(237, 237, 235, 0.1)`                 | Live `1ch × 1lh` debug character-cell grid lines    |
| `--mgw-ink`           | `#111111`                                     | `#ededeb`                                  | Primary headings, body text, solid inverted buttons |
| `--mgw-ink-secondary` | `#343430`                                     | `#c4c4be`                                  | Monograph paragraphs, RFC notes, metadata values    |
| `--mgw-ink-muted`     | `#575751`                                     | `#989890`                                  | Footnote indices, timestamps, box-line dividers     |
| `--mgw-on-ink`        | `#ffffff`                                     | `#0e0f0e`                                  | High-contrast text on solid `--mgw-ink` inversion   |
| `--mgw-link`          | `#0044aa`                                     | `#82bfff`                                  | Hypertext references, active anchors, focus outline |
| `--mgw-link-soft`     | `#e6effc`                                     | `#132538`                                  | Active row selection wash & link badge surface      |
| `--mgw-ok`            | `#165c32`                                     | `#72e09d`                                  | Ratified RFC badges, valid checksum statuses        |
| `--mgw-ok-soft`       | `#e2f2e8`                                     | `#112b1c`                                  | Soft background for ratified/passed notices         |
| `--mgw-warn`          | `#7d4700`                                     | `#f2be6b`                                  | Draft warnings, deprecations, caution markers       |
| `--mgw-warn-soft`     | `#f7eedb`                                     | `#2e220d`                                  | Soft background for draft/review notices            |
| `--mgw-err`           | `#992416`                                     | `#ff9485`                                  | Validation errors (`[ERROR]`) & alert borders       |
| `--mgw-err-soft`      | `#fae6e3`                                     | `#361714`                                  | Error callout wash for accessible alert boxes       |
| `--mgw-border`        | `#111111`                                     | `#d8d8d2`                                  | Primary 2px crisp box rules & button borders        |
| `--mgw-border-subtle` | `#b8b8b0`                                     | `#424542`                                  | Internal table hairlines & quiet rule dividers      |
| `--mgw-focus`         | `#0044aa`                                     | `#82bfff`                                  | Crisp 2px square keyboard `focus-visible` ring      |

---

## 3. Typography & CJK Discipline

Every glyph in `monospace-grid-web` shares one disciplined monospace family (`--mgw-font-mono`) so Latin characters, numbers, punctuation, and Unicode box drawings lock cleanly to `1ch` increments while CJK characters align gracefully at exact double-cell (`2ch`) width:

- **Unified Character-Grid Stack (`--mgw-font-mono`)**: `"JetBrains Mono", "IBM Plex Mono", ui-monospace, "SF Mono", Menlo, "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", monospace` with `font-variant-numeric: tabular-nums` and `--mgw-lh: 1.5rem`.
- **Prose Measure Control**: Long technical essays cap comfortably at `60ch–80ch` (configurable live in `examples/auth-and-settings.tsx`) so readers scan dense lines effortlessly without eye drift.

| Role                          | Token             | Size / Line-Height             | Weight & Treatment         | Plain-Text Usage                                     |
| :---------------------------- | :---------------- | :----------------------------- | :------------------------- | :--------------------------------------------------- |
| **Document Title (`# H1`)**   | `--mgw-font-mono` | `20px–28px` / `1.5rem–2.25rem` | `700`, uppercase optional  | Spec sheet masthead & monograph title block          |
| **Section Heading (`## H2`)** | `--mgw-font-mono` | `15px–17px` / `1.5rem`         | `700`, prefixed `#` / `##` | Box-frame titles, ledger headers, essay chapters     |
| **Body & Table Cells**        | `--mgw-font-mono` | `13px–14px` / `1.5rem`         | `400–500`, `tabular-nums`  | RFC tables, footnotes, ASCII trees, body copy        |
| **Metadata & Key Caps**       | `--mgw-font-mono` | `11px–12px` / `1.5rem`         | `600`, uppercase           | `[DRAFT]`, `[RATIFIED]`, timestamps, `[1]` citations |

---

## 4. Layout Rhythm, Unicode Framing & `390px` Mobile Safety

1. **Specification Header Table**: Lead editorial and manifesto pages with a crisp grid-ruled metadata header (`DOCUMENT | EDITION | GRID | LICENSE`) echoing `the-monospace-web`'s unmistakable opening table.
2. **ASCII Diagrams & Box-Framed Callouts**: Wrap literal ASCII diagrams (`┌──┐ → └──┘`) in `overflow-x-auto` `<pre>` containers with `leading-[1.35]` so multi-line diagrams remain pixel-aligned even on `390px` phones.
3. **`390px` & `540px` Responsive Discipline**: Every multi-column split collapses to a single column below `lg` (`grid-cols-1 lg:grid-cols-12`); every flex/grid item carries `min-w-0`; all data tables sit inside `overflow-x-auto` containers; long URLs and RFC identifiers wrap or truncate without forcing page-wide horizontal scroll.

---

## 5. Component Rules, Interactive States & Stepped Stillness

### Canonical Primitives (`primitives.tsx`)

- **Core Exports**: `MgwMonogram`, `MgwIcon`, `MgwBox`, `MgwButton`, `MgwInput`, `MgwTag`, `MgwAsciiMeter`, `MgwTabs`, `MgwToggle`.
- **Box Framing Modes (`MgwBox`)**: Supports `borderStyle="single"` (`.mgw-box`, `2px solid`), `borderStyle="double"` (`.mgw-box-double`, `4px double`), and `borderStyle="unicode"` (rendered with literal top/bottom Unicode box-drawing rails `┌─ ... ─┐` and `└─ ... ─┘`).

### 7-State Control Matrix

| Component                 | Default                                                                            | Hover                                                                         | Active / Focus-Visible                            | Disabled / Loading / Error                                                               |
| :------------------------ | :--------------------------------------------------------------------------------- | :---------------------------------------------------------------------------- | :------------------------------------------------ | :--------------------------------------------------------------------------------------- |
| **`MgwButton` (Outline)** | `[ LABEL ]`, `2px` `--mgw-border`, `--mgw-bg` fill, `--mgw-ink` text, `0px` radius | Hard binary inversion: `--mgw-ink` bg + `--mgw-on-ink` text (`60ms steps(2)`) | Direct click + `2px` `--mgw-focus` square outline | `disabled`: `opacity: 0.45`, `cursor-not-allowed`; `loading`: `[ ... ]` + stepped cursor |
| **`MgwButton` (Solid)**   | `--mgw-ink` fill + `--mgw-on-ink` text                                             | Inverts cleanly back to `--mgw-bg` + `--mgw-ink`                              | Immediate lock + `2px` `--mgw-focus` outline      | Consistent contrast in both modes                                                        |
| **`MgwInput`**            | `--mgw-bg-sunken`, `2px` `--mgw-border-subtle`, `0px` corners                      | Border elevates to `--mgw-border`                                             | `2px` `--mgw-focus` square outline                | `aria-invalid="true"`, `--mgw-err` border + `[ERROR]` `role="alert"` in `--mgw-err`      |
| **`MgwAsciiMeter`**       | Literal 16-cell `[██████████░░░░░░]` bar with numeric percentage                   | —                                                                             | Instant discrete cell updates                     | Zero motion distraction                                                                  |

### Stepped Motion Tokens

| Token              | Value                                           | Purpose                                                            |
| :----------------- | :---------------------------------------------- | :----------------------------------------------------------------- |
| `--mgw-dur-invert` | `60ms` with `--mgw-ease-step` (`steps(2, end)`) | Hard ink-on-paper button & tab inversion                           |
| `--mgw-dur-blink`  | `900ms` with `--mgw-ease-step`                  | Optional stepped block cursor (`mgw-cursor-blink`) on prompt lines |

Under `@media (prefers-reduced-motion: reduce)`, `.mgw-cursor-blink` becomes static (`opacity: 1`) and transitions drop to `0.01ms`.

---

## 6. WCAG 2.1 AA Contrast & Dual-Polarity Verification

Every ink, link, status badge, and button state exceeds **WCAG 2.1 AA (>= 4.5:1 normal text, >= 3:1 borders)** in both polarities:

- **Light Mode (`:root` — Default Drafting Paper)**:
  - `--mgw-ink` (`#111111`) on `--mgw-bg` (`#ffffff`) = **`18.88:1`** (AAA); on `--mgw-bg-surface` (`#f5f5f2`) = **`17.28:1`**.
  - `--mgw-ink-secondary` (`#343430`) on `#ffffff` = **`12.46:1`**; `--mgw-ink-muted` (`#575751`) on `#ffffff` = **`7.29:1`** and on `#f5f5f2` = **`6.67:1`**.
  - Semantic text on soft tags: `--mgw-link` (`#0044aa`) on `#e6effc` = **`7.92:1`**; `--mgw-ok` (`#165c32`) on `#e2f2e8` = **`7.14:1`**; `--mgw-warn` (`#7d4700`) on `#f7eedb` = **`6.62:1`**; `--mgw-err` (`#992416`) on `#fae6e3` = **`6.48:1`**.
- **Dark Mode (`.dark` — Matte Graphite Sheet)**:
  - `--mgw-ink` (`#ededeb`) on `--mgw-bg` (`#0e0f0e`) = **`16.50:1`** (AAA); on `--mgw-bg-elevated` (`#1c1e1c`) = **`14.24:1`**.
  - `--mgw-ink-secondary` (`#c4c4be`) on `#1c1e1c` = **`9.81:1`**; `--mgw-ink-muted` (`#989890`) on `#1c1e1c` = **`6.10:1`**.
  - Semantic text on dark soft tags: `--mgw-link` (`#82bfff`) on `#132538` = **`8.12:1`**; `--mgw-ok` (`#72e09d`) on `#112b1c` = **`9.45:1`**; `--mgw-warn` (`#f2be6b`) on `#2e220d` = **`8.94:1`**; `--mgw-err` (`#ff9485`) on `#361714` = **`7.52:1`**.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** add `border-radius`, `box-shadow`, CSS gradients, or `backdrop-filter: blur(...)` anywhere in `monospace-grid-web` — `--mgw-radius` is strictly `0px` across every button, input, tag, and box.
2. **DO NOT** mix proportional sans-serif or serif fonts into body prose or headings — pure monospace (`--mgw-font-mono`) is the entire foundation of the `1ch × 1lh` rhythm.
3. **DO NOT** turn this movement into a glowing green CRT retro-terminal or a DOS blue-screen compiler — keep the palette austere architectural paper white (`#ffffff`) / matte graphite (`#0e0f0e`).
4. **DO NOT** let ASCII art or wide RFC tables push past `390px` viewports — always wrap `<pre>` blocks and `<table>` elements in `overflow-x-auto`.
5. **DO NOT** animate reading text with smooth fade/slide choreography; keep controls binary and instantaneous (`60ms steps(2, end)`).
6. **DO NOT** hardcode light-mode hex values inside JSX surfaces or omit `role="alert"` on invalid inputs.
