# DESIGN.md — Wikipedia Codex & Vector 2022 Design System (`wikipedia-codex`)

> Unofficial clean-room open-source study inspired by the **Wikimedia Codex Design System** (`doc.wikimedia.org/codex/latest/` and `github.com/wikimedia/design-codex`) and **Wikipedia Vector 2022** desktop reading architecture. Pairs radical encyclopedic neutrality (`#ffffff` / `#f8f9fa` / `#eaecf0` Light and `#101418` / `#202122` / `#27292d` official Wikimedia Night Mode), Option-to-Decision semantic tokens (`#3366cc` progressive blue, `#202122` base ink, `#795cb2` visited purple, `#d73333` destructive red), `2px` architectural radii, and three-column Vector 2022 article ergonomics. All examples belong to the fictional clean-room encyclopedia **OpenPedia** with an original geometric folio mark and zero Wikipedia puzzle-globe logos or Wikimedia trademarks.

---

## 1. Philosophy: Radical Neutrality, Verifiability & Long-Form Calm

Reference platforms serve a radically different contract from engagement-driven consumer apps. Readers arrive to verify a historical date, trace a mathematical derivation, cross-check primary bibliography, or audit a volunteer edit across hundreds of language editions. Every visual choice in **Wikimedia Codex** and **Vector 2022** obeys four enduring principles:

1. **Content-First Neutrality**: The prose canvas remains pure, distraction-free white (`#ffffff`) in Light Mode and low-glare slate (`#101418`) in official Wikimedia Night Mode. Structural chrome—Table of Contents rails, right-floated Infoboxes, Appearance toolbars, and tab bars—recedes into subtle grey wells (`#f8f9fa` Light / `#202122` Dark) bounded by razor-thin `1px` borders (`#eaecf0` / `#3a3d42`).
2. **Color Rationed Strictly for Semantics**: Saturation never decorates generic cards. Progressive blue (`#3366cc` / `#6b9eff`) encodes navigable internal articles and primary constructive actions; visited purple (`#795cb2` / `#a799e0`) lets researchers track reading paths across deep link graphs; destructive red (`#d73333` / `#ff6b6b`) signals missing redlinks, irreversible rollbacks, and inline validation errors.
3. **Verifiable Provenance Built Into the UI**: Claims attach directly to clickable superscript citations (`[1]`, `[2]`, `[3]`) with instant bibliographic preview popovers and target-row highlight flashes, while every edit exposes transparent `oldid` revision history, tabular byte deltas (`+248` / `-64`), and color-vision-accessible Wikitext diffs.
4. **Global Script Resilience & Low Bandwidth Restraint**: Controls keep flat `1px` geometry, crisp `2px` corners, zero heavy drop shadows or frosted blurs, and clean multi-script typography so pages read consistently across Latin, Simplified Chinese, Japanese, Arabic, Cyrillic, and mobile devices alike.

---

## 2. Codex Token Architecture: Option Tokens vs. Decision Tokens

Wikimedia Codex enforces a strict two-layer design-token hierarchy documented at `doc.wikimedia.org/codex/latest/design-tokens/overview.html`:

- **Option Tokens (Primitive Palette & Scale)**: Context-free raw values such as neutral grey steps (`white #ffffff`, `gray100 #f8f9fa`, `gray200 #eaecf0`, `gray400 #a2a9b1`, `gray500 #72777d`, `gray600 #54595d`, `gray700 #202122`, `gray900 #101418`), `blue600 #3366cc`, `blue700 #3056a9`, `red600 #d73333`, `green600 #177860`, and `yellow500 #ca982e`. Option tokens never appear directly inside component stylesheets because they cannot invert automatically in Night Mode.
- **Decision Tokens (Semantic Roles)**: Named strictly for _purpose_ (such as `color-base: #202122`, `color-progressive: #3366cc`, `background-color-base: #ffffff`, `background-color-interactive-subtle: #f8f9fa`, `border-color-subtle: #c8ccd1`). In this pack's `tokens.css`, every Codex decision role is namespaced cleanly under `--wki-*` across `:root` (Light) and `.dark` (official Wikimedia Night Mode).

### 2.1 Complete Semantic Decision Token Matrix & WCAG AA/AAA Audit

Every foreground/background pairing satisfies or exceeds **WCAG 2.1 AA (`>= 4.5:1`)** across both Light Mode (`:root`) and official Wikimedia Night Mode (`.dark`):

| Codex Decision Concept                | Pack Token (`tokens.css`)                                                           | Light (`:root`)                               | Dark (`.dark`)                                | Verified Contrast & Usage                                                    |
| :------------------------------------ | :---------------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- | :--------------------------------------------------------------------------- |
| `background-color-base`               | `--wki-bg` / `--wki-bg-canvas` / `--wki-bg-base`                                    | `#ffffff`                                     | `#101418`                                     | Main article reading canvas (`L=1.00` Light / `L=0.006` Dark)                |
| `background-color-interactive-subtle` | `--wki-bg-subtle` / `--wki-bg-infobox` / `--wki-bg-toc`                             | `#f8f9fa`                                     | `#202122`                                     | Infoboxes, sticky TOC, Appearance panel, normal buttons                      |
| `background-color-neutral-subtle`     | `--wki-bg-elevated` / `--wki-bg-neutral`                                            | `#ffffff` / `#eaecf0`                         | `#27292d`                                     | Floating citation popovers, table headers, hover wells                       |
| `background-color-interactive`        | `--wki-bg-hover` / `--wki-bg-active` / `--wki-bg-disabled`                          | `#eaecf0` / `#dadde3` / `#eaecf0`             | `#27292d` / `#35383e` / `#27292d`             | Quiet/normal hover, pressed, and disabled button fills                       |
| `color-base`                          | `--wki-ink`                                                                         | `#202122`                                     | `#eaecf0`                                     | Body prose, table values, input text (`16.1:1` Light / `15.5:1` Dark, AAA)   |
| `color-emphasized`                    | `--wki-ink-emphasized`                                                              | `#101418`                                     | `#f8f9fa`                                     | Ruled serif headings, Infobox titles (`18.6:1` Light / `17.5:1` Dark, AAA)   |
| `color-subtle`                        | `--wki-ink-subtle` / `--wki-ink-secondary`                                          | `#54595d`                                     | `#a2a9b1`                                     | Subtitles, edit summaries, captions (`7.0:1` Light / `7.7:1` Dark, AAA)      |
| `color-placeholder` / Metadata        | `--wki-ink-muted`                                                                   | `#64696e`                                     | `#969ea6`                                     | Timestamps, `oldid`, portal stats (`5.5:1` Light / `6.7:1` Dark, AA+)        |
| `color-disabled` / Inverted           | `--wki-ink-disabled` / `--wki-ink-inverted`                                         | `#72777d` / `#ffffff`                         | `#72777d` / `#101418`                         | Disabled controls and inverted surface labels                                |
| `color-progressive`                   | `--wki-progressive`                                                                 | `#3366cc`                                     | `#6b9eff`                                     | Active wiki links, primary constructive CTA (`5.58:1` Light / `7.08:1` Dark) |
| `color-progressive--hover/active`     | `--wki-progressive-hover` / `--wki-progressive-active`                              | `#3056a9` / `#233566`                         | `#8bb4ff` / `#528bff`                         | Link & progressive button hover/press states                                 |
| `background-color-progressive-subtle` | `--wki-progressive-subtle` / `--wki-progressive-border`                             | `#eaf3ff` / `#6485d1`                         | `#192942` / `#4a78d4`                         | Active TOC row, citation chips, selected patrol items                        |
| `color-inverted` on Progressive       | `--wki-ink-on-progressive`                                                          | `#ffffff`                                     | `#101418`                                     | `5.58:1` Light / `7.08:1` Dark (AAA in Night Mode)                           |
| `color-visited`                       | `--wki-visited` / `--wki-visited-hover`                                             | `#795cb2` / `#5e4491`                         | `#a799e0` / `#c1b5f0`                         | Visited encyclopedic links (`5.05:1` Light / `7.3:1` Dark)                   |
| `color-destructive`                   | `--wki-destructive` / `--wki-destructive-hover` / `--wki-destructive-active`        | `#d73333` / `#b32424` / `#9f2020`             | `#ff6b6b` / `#ff8a8a` / `#eb5252`             | Redlinks, Undo/Rollback buttons (`4.68:1` Light / `6.2:1` Dark)              |
| `background-color-destructive-subtle` | `--wki-destructive-subtle` / `--wki-destructive-border` / `--wki-destructive-ink`   | `#fee7e6` / `#d73333` / `#b32424`             | `#31191a` / `#ff6b6b` / `#ff9999`             | Error alerts & destructive validation surfaces                               |
| `color-inverted` on Destructive       | `--wki-ink-on-destructive`                                                          | `#ffffff`                                     | `#101418`                                     | High-contrast label inside filled destructive buttons                        |
| `border-color-subtle` / Dividers      | `--wki-border` / `--wki-border-subtle` / `--wki-border-divider`                     | `#eaecf0` / `#eaecf0` / `#c8ccd1`             | `#3a3d42` / `#3a3d42` / `#54595d`             | Panel hairlines, table cells, Infobox perimeter                              |
| Heading Rule & Control Stroke         | `--wki-border-heading` / `--wki-border-interactive` / `--wki-border-strong`         | `#a2a9b1` / `#72777d` / `#72777d`             | `#54595d` / `#72777d` / `#72777d`             | `1px` serif heading underline & interactive control outlines                 |
| Focus Ring Border                     | `--wki-border-focus`                                                                | `#3366cc`                                     | `#6b9eff`                                     | Paired with `--wki-shadow-focus` inset/outer focus ring                      |
| Message: Notice                       | `--wki-notice-bg` / `--wki-notice-border` / `--wki-notice-ink`                      | `#eaecf0` / `#72777d` / `#202122`             | `#202122` / `#72777d` / `#eaecf0`             | Neutral editorial guidance & sandbox banners                                 |
| Message: Success                      | `--wki-success` / `--wki-success-bg` / `--wki-success-border` / `--wki-success-ink` | `#177860` / `#dff2eb` / `#099979` / `#115e4b` | `#53c7a7` / `#132a24` / `#2e8c73` / `#7ce0c4` | Patrolled revisions, consensus resolved (`6.9:1` / `9.8:1`)                  |
| Message: Warning                      | `--wki-warning` / `--wki-warning-bg` / `--wki-warning-border` / `--wki-warning-ink` | `#ab7f2a` / `#fdf2d5` / `#ca982e` / `#6a4d09` | `#e5b84b` / `#2b2413` / `#9e741f` / `#f2cf79` | Citation needed, unpatrolled count, undo drafts (`7.1:1` / `9.6:1`)          |
| Message: Error                        | `--wki-error-bg` / `--wki-error-border` / `--wki-error-ink`                         | `#fee7e6` / `#d73333` / `#b32424`             | `#31191a` / `#ff6b6b` / `#ff9999`             | Edit conflict & form validation alerts (`5.36:1` / `7.4:1`)                  |

### 2.2 Main Page Iconic Three-Pastel Portal Palette

Wikipedia's iconic Main Page visually separates its curated daily columns using restrained low-chroma architectural pastels that transform cleanly into deep botanical, maritime, and plum night surfaces in `.dark`:

| Main Page Region                    | Background Token    | Header Band Token        | Perimeter Border Token     | Light / Dark Tints                                                     |
| :---------------------------------- | :------------------ | :----------------------- | :------------------------- | :--------------------------------------------------------------------- |
| **Featured Article & Did You Know** | `--wki-bg-portal-a` | `--wki-bg-portal-a-head` | `--wki-bg-portal-a-border` | `#f5fffa` / `#cef2e0` / `#a3bfb1` -> `#151f1c` / `#1b312a` / `#2e5347` |
| **In the News & On This Day**       | `--wki-bg-portal-b` | `--wki-bg-portal-b-head` | `--wki-bg-portal-b-border` | `#f5faff` / `#cedff2` / `#a3b0bf` -> `#151c26` / `#1d2b3e` / `#334a69` |
| **Today's Featured Picture**        | `--wki-bg-portal-c` | `--wki-bg-portal-c-head` | `--wki-bg-portal-c-border` | `#faf5ff` / `#ddcef2` / `#afa3bf` -> `#1c1824` / `#2b223a` / `#4d3f66` |

### 2.3 Official Wikimedia Night Mode Polarity Principle

In `.dark` (official Wikimedia Night Mode on `#101418`), raw `#3366cc` progressive blue drops below `3.5:1` contrast, while raw `#ffffff` ink over bright night-mode `#6b9eff` fills drops below `2.7:1`. Codex resolves both directions simultaneously: `--wki-progressive` brightens to `#6b9eff` (`7.08:1` against `#101418`), and primary filled buttons invert their label ink to `#101418` via `--wki-ink-on-progressive` and `--wki-ink-on-destructive`.

---

## 3. Wikimedia Codex Button Architecture (Action × Weight)

Codex structures buttons along two orthogonal axes—**Action** (`default`, `progressive`, `destructive`) and **Weight** (`primary`, `normal`, `quiet`)—so contributors distinguish publishing an edit, toggling a neutral tool, or rolling back vandalism instantaneously:

1. **`progressive` (Primary Constructive Action)**: Filled with `--wki-progressive` (`#3366cc` / `#6b9eff`) and `--wki-ink-on-progressive` text, transitioning to `--wki-progressive-hover` and `--wki-progressive-active`. Strictly rationed to one primary constructive commitment per region (`Publish changes`, `Mark as patrolled`, `Log in`).
2. **`destructive` (Primary Irreversible Action)**: Filled with `--wki-destructive` (`#d73333` / `#ff6b6b`) and `--wki-ink-on-destructive` text, shifting to `--wki-destructive-hover` and `--wki-destructive-active`. Reserved exclusively for `Undo revision`, rollback, deletion, or session sign-out.
3. **`normal` (Standard Framed Neutral Action)**: `--wki-bg-subtle` fill, `1px solid` `--wki-border-interactive` stroke, `--wki-ink` bold text, hovering to `--wki-bg-hover`. Default treatment for `Search`, `Side-by-side / Inline diff`, `Cancel`, and filter chips.
4. **`quiet` (Frameless Utility Action)**: Transparent fill and border at rest, surfacing `--wki-bg-hover` on hover and `--wki-bg-active` on press. Ideal for Watch star toggles, menu icons, and popover dismiss buttons without adding visual chrome.

Every variant shares `--wki-radius-base` (`2px`), sharp keyboard focus (`--wki-shadow-focus`), non-jumping `loading` (`aria-busy="true"` + `<WkiSpinner>`), and explicit `disabled` rendering (`--wki-bg-disabled` + `--wki-ink-disabled`).

---

## 4. Vector 2022 Three-Column Encyclopedic Layout Grammar

Vector 2022 modernized Wikipedia desktop reading by constraining prose line length (~60–75 characters) inside a clean **three-column balanced grid** flanked by collapsible utility rails:

1. **Global Vector Header & Codex TypeaheadSearch**: Top bar housing the menu drawer button, clean-room geometric `OpenPediaMark` + serif wordmark, integrated **TypeaheadSearch** input with instant live suggestion dropdown (`--wki-shadow-popover`), and compact personal links (`Donate`, `Create account`, `Log in` or `Watch`).
2. **Column 1 — Left Sticky Table of Contents (`--wki-bg-toc`)**: Pinned rail displaying `(Top)` and numbered article sections (`1 Historical development`, `2 Mechanical architecture`, `3 Harbor calibration`, `4 Digital succession`, `5 References`), equipped with a native `hide / show` toggle and a `2px` `--wki-progressive` active left rail.
3. **Column 2 — Constrained Center Article + Right-Floated Infobox**:
   - Opens with a full-width ruled serif `<h1>` (`.wki-heading-ruled`), followed by left namespace tabs (`Article` / `Talk`) and right view tabs (`Read` / `Edit` / `View history`).
   - Inside the reading body, the **Infobox** (`--wki-bg-infobox`, `272px` wide on desktop, stacked full-width on `390px` mobile) floats right (`float: right`) so encyclopedic prose wraps organically around the structured schematic diagram and classification table.
   - Tabular data uses authentic `1px` gridded `wikitable` tables (`--wki-bg-neutral` header, `--wki-border-divider` outer frame).
   - Ends with a collapsible `References` section where superscript citation clicks jump smoothly and trigger the `.wki-citation-target` highlight flash.
4. **Column 3 — Right Sticky Appearance Tools Panel (`--wki-bg-subtle`)**: Live radio controls for **Text** (`Small` / `Standard` / `Large`), **Width** (`Standard` / `Wide`), and **Color** (`Automatic` / `Light` / `Dark`), plus compact Page Tools (`What links here`, `Cite this page`, `Download as PDF`, `Printable version`).

---

## 5. Typography & Bilingual Reference Hierarchy

| Role                         | Stack Token (`tokens.css`)                                                                      | Size                                   | Weight    | Line-Height           | Usage                                                                                    |
| :--------------------------- | :---------------------------------------------------------------------------------------------- | :------------------------------------- | :-------- | :-------------------- | :--------------------------------------------------------------------------------------- |
| **Article Title `<h1>`**     | `--wki-font-serif` (`EB Garamond`, `Newsreader`, `Linux Libertine`, `Georgia`, `Noto Serif SC`) | `30–32px` / `24px`                     | `400`     | `1.2`                 | Always paired with `1px solid` `--wki-border-heading` bottom rule (`.wki-heading-ruled`) |
| **Section Heading `<h2>`**   | `--wki-font-serif`                                                                              | `20–21px`                              | `400`     | `1.3`                 | Major article sections & portal headers with bottom rule                                 |
| **Encyclopedic Body Prose**  | `--wki-font-sans` (`Inter`, `PingFang SC`, `Noto Sans SC`)                                      | `14.5px` (`13px` small / `16px` large) | `400`     | `1.7` (`1.62`–`1.78`) | Long-form bilingual reading with low eye fatigue                                         |
| **Controls, Tabs & Infobox** | `--wki-font-sans`                                                                               | `12–13px`                              | `500–600` | `1.45`                | Buttons, TOC entries, Infobox labels, Message banners                                    |
| **Wikitext, Diffs & IDs**    | `--wki-font-mono` (`JetBrains Mono`)                                                            | `11–12px`                              | `400–600` | `1.6`                 | Wikitext source, side-by-side diffs, `oldid`, byte deltas (`+248` / `-64`), ISBN/ISSN    |

Always pair numeric columns, article totals, timestamps, and byte deltas with `.wki-tabular` (`font-variant-numeric: tabular-nums`) so Watchlist queues and revision tables align cleanly.

---

## 6. Component Anatomy: Citations, Revision Diffs, Banners & Inputs

### 6.1 Interactive Footnote Citations (`<WkiCitationChip>`)

- Rendered as compact superscript triggers (`[1]`, `[2]`, `[3]`) on `--wki-progressive-subtle` with `--wki-progressive` ink (`--wki-radius-base` `2px`), inverting to solid `--wki-progressive` when active.
- Clicking opens a floating citation card (`.wki-popover-in`, `--wki-radius-md` `4px`, `--wki-shadow-popover`) showing authors, year, italicized title, journal, and ISBN/ISSN, plus a `Jump to References` action that scrolls to the numbered entry and pulses `.wki-citation-target` (`--wki-citation-highlight` + `3px` `--wki-citation-highlight-border`) via `@keyframes wki-citation-flash`.

### 6.2 Color-Vision-Accessible Wikitext Revision Diffs

Standard red/green git diffs fail red-green colorblind patrollers. Wikimedia intentionally pairs **warm amber-parchment removals** with **clear progressive ice-blue additions**:

- **Removed lines (`.wki-diff-del`)**: `--wki-diff-del-bg` (`#feeec8` / `#332714`), `3px` `--wki-diff-del-border`, darker inline changed token highlight `--wki-diff-del-mark` (`#ffd980` / `#59411b`), explicit `−` prefix, and negative byte delta in `--wki-diff-del-ink`.
- **Added lines (`.wki-diff-add`)**: `--wki-diff-add-bg` (`#d8ecff` / `#15253a`), `3px` `--wki-diff-add-border`, darker inline token highlight `--wki-diff-add-mark` (`#a3d3ff` / `#22416b`), explicit `+` prefix, and positive byte delta in `--wki-diff-add-ink`.
- Supports both **Side-by-Side** (`2-column` desktop grid) and **Inline** stacked diff modes for `390px` mobile inspection.

### 6.3 Codex Message Banners, Validated Inputs & Switches

- **`<WkiNoticeBanner>`**: `1px` semantic border, `2px` radius (`--wki-radius-base`), `18px` leading icon, optional bold title, and optional dismiss trigger (`role="alert"` on errors; `role="status"` on notice/warning/success).
- **`<WkiTextField>`**: Crisp `1px` `--wki-border-interactive` outline, `--wki-radius-base` (`2px`), `.wki-input-ring` focus highlight (`--wki-shadow-focus`), and `.wki-input-error` (`--wki-destructive` + `--wki-shadow-error`) paired with `aria-invalid="true"` and inline `role="alert"` feedback.
- **`<WkiSwitch>`**: The single pill-shaped component in Codex (`--wki-radius-pill` `9999px`), transitioning smoothly over `--wki-dur-medium` (`200ms`) between `--wki-bg-subtle` and `--wki-progressive`.

---

## 7. Motion Restraint & Compact Iconography

- **Silent Motion Discipline**: Zero hover-lift (`translateY`), zero spring overshoot, zero decorative entrance animations on encyclopedic prose, Infobox rows, or diff tables.
  - `--wki-dur-fast` (`100ms`) with `--wki-ease-system` (`cubic-bezier(0.2, 0, 0, 1)`): button, link, tab, and focus transitions.
  - `--wki-dur-medium` (`200ms`): `WkiSwitch` thumb glide and `.wki-popover-in` (`3px` micro-fade).
  - `--wki-dur-highlight` (`1200ms`): `@keyframes wki-citation-flash` target fade.
  - `@keyframes wki-spin` and `@keyframes wki-shimmer` power `<WkiSpinner>` and `<WkiSkeleton>`.
  - `@media (prefers-reduced-motion: reduce)` collapses all transitions and animations to `0.01ms`.
- **Compact Utility Icons (`<WkiIcon>`)**: `1.75px` neutral strokes (`xs: 14px`, `sm: 16px`, `md: 18px`, `lg: 20px`) inheriting semantic ink color—always secondary to text labels.

---

## 8. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER render generic SaaS 4-KPI hero dashboards or rounded `16px–24px` pill buttons** in place of Wikipedia's Main Page twin pastel boxes, three-column Vector 2022 reading shell, and strict `2px` (`--wki-radius-base`) Codex control geometry.
2. **NEVER omit the `1px` horizontal rule (`--wki-border-heading`)** beneath article `<h1>` and primary `<h2>` serif headings.
3. **NEVER collapse link states into a single color**: active (`--wki-progressive`), visited (`--wki-visited`), and missing redlink (`--wki-destructive`) links communicate graph structure and reading history.
4. **NEVER place raw `#ffffff` text on `#6b9eff` (`--wki-progressive`) or `#ff6b6b` (`--wki-destructive`) in `.dark` mode**; always use `--wki-ink-on-progressive` and `--wki-ink-on-destructive`.
5. **NEVER inject self-referential design-system or WCAG/contrast specification copy** into encyclopedia articles, Main Page facts, or Talk threads—keep all product scenes authentically encyclopedic.
6. **NEVER use the Wikipedia puzzle-globe logo or Wikimedia trademarks**; use the clean-room geometric `OpenPediaMark` or host brand emblem.
