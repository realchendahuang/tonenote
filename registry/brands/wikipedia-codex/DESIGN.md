# DESIGN.md — Wikipedia Codex Encyclopedic Design System

> Unofficial clean-room open-source study inspired by the **Wikimedia Codex Design System** (`github.com/wikimedia/codex` & `doc.wikimedia.org/codex/latest/`) and Vector 2022 reading architecture. Pairs calm encyclopedic white (`#ffffff`), subtle `#f8f9fa` Infobox/TOC surfaces, `#eaecf0` crisp `1px` borders, official Wikimedia Night Mode (`#101418` / `#202122` / `#27292d`), progressive blue (`#3366cc` / `#6b9eff`), visited purple (`#795cb2` / `#a799e0`), destructive red (`#d73333` / `#ff6b6b`), and disciplined `2px` Codex geometry. All examples belong to the fictional clean-room encyclopedia **OpenPedia Commons** with an original geometric folio mark and zero Wikipedia puzzle-globe logos.

---

## 1. Philosophy: Neutrality, Verifiability & Long-Form Calm

Encyclopedic interfaces exist to get out of the way of verified knowledge. Where consumer apps chase glossy gradients, oversized cards, and theatrical motion, Wikimedia Codex practices **radical neutrality**:

1. **Content-First Neutrality**: The reading surface stays pure white (`#ffffff`) in Light Mode and low-glare slate (`#101418`) in official Wikimedia Night Mode. Structural chrome—Table of Contents rails, right-hand Infoboxes, notice banners, and tab bars—retreats into `#f8f9fa` (`#202122` dark) bounded by razor-thin `1px` borders (`#eaecf0` / `#3a3d42`).
2. **Semantic Precision Over Decoration**: Color is rationed exclusively for meaning. Progressive blue (`#3366cc` / `#6b9eff`) signals navigable links and primary constructive actions; visited purple (`#795cb2` / `#a799e0`) preserves reading history across research sessions; destructive red (`#d73333` / `#ff6b6b`) marks reverts, deletions, missing redlinks, and validation errors.
3. **Verifiable Provenance**: Every factual claim connects to clickable inline footnotes (`[1]`, `[2]`, `[3]`) with instant citation preview and target highlight, while every article change is inspectable through structured Wikitext revision diffs with explicit byte deltas (`+248` / `-64`).

---

## 2. Color Architecture & WCAG AA/AAA Contrast Matrix

Every foreground/background pairing meets or exceeds **WCAG 2.1 AA (`>= 4.5:1`)** across both Light Mode (`:root`) and official Wikimedia Night Mode (`.dark`).

| Semantic Role | Token (`tokens.css`) | Light (`:root`) | Dark (`.dark`) | Verified Contrast |
| :--- | :--- | :--- | :--- | :--- |
| **Reading Canvas** | `--wki-bg` / `--wki-bg-canvas` | `#ffffff` | `#101418` | Base surface |
| **Infobox & TOC Surface** | `--wki-bg-infobox` / `--wki-bg-toc` | `#f8f9fa` | `#202122` | Subtle structural well |
| **Elevated / Interactive Surface** | `--wki-bg-elevated` / `--wki-bg-hover` | `#ffffff` / `#eaecf0` | `#27292d` | Controls & popovers |
| **Primary Reading Ink** | `--wki-ink` | `#202122` | `#eaecf0` | `16.1:1` Light / `15.5:1` Dark (AAA) |
| **Emphasized Heading Ink** | `--wki-ink-emphasized` | `#101418` | `#f8f9fa` | `18.6:1` Light / `17.5:1` Dark (AAA) |
| **Subtle / Secondary Ink** | `--wki-ink-subtle` | `#54595d` | `#a2a9b1` | `7.0:1` Light / `7.7:1` Dark (AAA) |
| **Muted / Metadata Ink** | `--wki-ink-muted` | `#64696e` | `#969ea6` | `5.5:1` Light / `6.7:1` Dark (AA+) |
| **Progressive Blue (Links & Primary)** | `--wki-progressive` | `#3366cc` | `#6b9eff` | `5.58:1` Light / `7.08:1` Dark |
| **Ink on Progressive Fill** | `--wki-ink-on-progressive` | `#ffffff` | `#101418` | `5.58:1` Light / `7.08:1` Dark |
| **Visited Link Purple** | `--wki-visited` | `#795cb2` | `#a799e0` | `5.05:1` Light / `7.3:1` Dark |
| **Destructive Red (Revert / Redlink)** | `--wki-destructive` | `#d73333` | `#ff6b6b` | `4.68:1` Light / `6.2:1` Dark |
| **Ink on Destructive Fill** | `--wki-ink-on-destructive` | `#ffffff` | `#101418` | `4.68:1` Light / `6.2:1` Dark |
| **Success (Patrolled / Verified)** | `--wki-success-ink` on `--wki-success-bg` | `#115e4b` / `#dff2eb` | `#7ce0c4` / `#132a24` | `6.9:1` Light / `9.8:1` Dark |
| **Warning (Citation Needed)** | `--wki-warning-ink` on `--wki-warning-bg` | `#6a4d09` / `#fdf2d5` | `#f2cf79` / `#2b2413` | `7.1:1` Light / `9.6:1` Dark |
| **Error (Inline Alert / Validation)** | `--wki-error-ink` on `--wki-error-bg` | `#b32424` / `#fee7e6` | `#ff9999` / `#31191a` | `5.36:1` Light / `7.4:1` Dark |
| **Subtle Border / Heading Rule** | `--wki-border` / `--wki-border-heading` | `#eaecf0` / `#a2a9b1` | `#3a3d42` / `#54595d` | Crisp `1px` separation |
| **Interactive Control Border** | `--wki-border-interactive` | `#72777d` | `#72777d` | `4.54:1` Light / `3.9:1` Dark |

### Night Mode Polarity Principle
In `.dark`, primary progressive buttons (`--wki-progressive` = `#6b9eff`) and primary destructive buttons (`--wki-destructive` = `#ff6b6b`) automatically flip their button label ink to `#101418` via `--wki-ink-on-progressive` and `--wki-ink-on-destructive`. This preserves vivid legibility without forcing low-contrast white text onto bright night-mode fills.

---

## 3. Wikimedia Codex Button Architecture (Action × Weight)

Wikimedia Codex organizes interactive buttons along a strict **Action × Weight** matrix so contributors never confuse a primary publish action with a neutral tool or an irreversible revert:

1. **`progressive` (Primary Constructive Action)**: Filled with `--wki-progressive` (`#3366cc` / `#6b9eff`) and `--wki-ink-on-progressive` text, hovering to `--wki-progressive-hover` and depressing to `--wki-progressive-active`. Reserved for publishing an edit, patrolling a revision, signing in, or launching a primary search. Limit to one primary progressive button per viewport region.
2. **`destructive` (Primary Irreversible Action)**: Filled with `--wki-destructive` (`#d73333` / `#ff6b6b`) and `--wki-ink-on-destructive` text, hovering to `--wki-destructive-hover`. Reserved strictly for rollback, page deletion, account disconnect, or discarding unsaved Wikitext changes.
3. **`normal` (Standard Neutral Action)**: Framed button using `--wki-bg-subtle` (`#f8f9fa` / `#202122`), `1px solid` `--wki-border-interactive` (`#72777d`), and `--wki-ink` text, hovering to `--wki-bg-elevated` / `--wki-bg-hover`. Default choice for Diff view toggles, Preview, Watch, and Cancel.
4. **`quiet` (Frameless Utility Action)**: Transparent fill and transparent border until hover (`--wki-bg-hover`) or active (`--wki-bg-active`). Used for dense toolbars, TOC collapse toggles, citation preview dismiss triggers, and secondary table actions.

All four button variants share Codex's crisp `--wki-radius-base` (`2px`), `1px` structural stroke geometry, visible keyboard focus halo (`--wki-shadow-focus`), and non-jumping `loading` (`aria-busy="true"`) + `disabled` states.

---

## 4. Typography & Encyclopedic Hierarchy

- **Article & Section Serif (`--wki-font-serif`)**: `"EB Garamond", "Newsreader", "Linux Libertine", Georgia, "Noto Serif SC", serif`. Every main article `<h1>` and primary `<h2>` section heading uses `.wki-heading-ruled`—classical book serif paired with a crisp `1px solid` `--wki-border-heading` (`#a2a9b1` / `#54595d`) bottom rule.
- **Neutral Reading & UI Sans (`--wki-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`. Used for running prose (`14px`–`16px`, generous `1.6`–`1.7` line height), Infobox tables, Table of Contents trees, tabs, and Simplified Chinese paragraphs.
- **Wikitext & Diff Monospace (`--wki-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`. Paired with `.wki-tabular` (`tabular-nums`) for revision IDs, byte deltas (`+248` / `-64`), timestamps, ISBN/ISSN identifiers, and side-by-side Wikitext diffs.

---

## 5. Geometry, Infobox Tables, Citations & Revision Diffs

- **Subtle `2px` Radii (`--wki-radius-base`)**: Buttons, text inputs, Codex Message banners, diff cells, and citation chips strictly use `2px` corners. Floating citation preview popovers allow `--wki-radius-md` (`4px`) with `--wki-shadow-popover`. Only Codex `ToggleSwitch` tracks use `--wki-radius-pill` (`9999px`).
- **Right-Hand Structured Infobox**: Floats on the right column (`270px`–`310px` on desktop, full width stacked at `390px` mobile) on `--wki-bg-infobox` (`#f8f9fa` / `#202122`) with `1px solid` `--wki-border-divider`, bold centered title header, clean-room SVG schematic diagram, and tight `key / value` rows separated by `--wki-border`.
- **Interactive `[1]` Footnote Citations**: Rendered as superscript progressive-blue triggers (`<WkiCitationChip>`). Activating a citation opens a crisp popover preview (`.wki-popover-in`) with source metadata and jumps smoothly to the numbered Reference entry, pulsing `.wki-citation-target` (`--wki-citation-highlight`) via `@keyframes wki-citation-flash`.
- **Wikitext Revision Diffs**: Follow Wikimedia's iconic color-coded contrast—removed lines in warm amber-parchment (`.wki-diff-del`, `--wki-diff-del-bg`, `--wki-diff-del-mark`) with `-` markers and red byte delta (`--wki-diff-del-ink`), and added lines in clear progressive ice-blue (`.wki-diff-add`, `--wki-diff-add-bg`, `--wki-diff-add-mark`) with `+` markers and green byte delta (`--wki-diff-add-ink`). This avoids red/green ambiguity for color-vision-deficient reviewers.

---

## 6. Motion Restraint & Iconography

- **Zero Theatricality**: Codex avoids springs, hover lift (`translateY`), and parallax. Control state shifts resolve in `--wki-dur-fast` (`100ms`) with `--wki-ease-system` (`cubic-bezier(0.2, 0, 0, 1)`). Toggle switches and citation popovers use `--wki-dur-medium` (`200ms`). Citation jump highlights fade over `--wki-dur-highlight` (`1200ms`). All animations collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.
- **Compact Utility Icons (`WkiIcon`)**: `1.75px` neutral strokes (`14px` / `16px` / `18px` / `20px`) paired with explicit text labels so navigation, patrolling, and citation actions remain unambiguous at every zoom level.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

- **NEVER** render rounded `16px–24px` pill buttons, neon glow shadows, glassmorphism blurs, or decorative marketing gradients on encyclopedia controls—respect `2px` Codex geometry.
- **NEVER** omit the `1px` horizontal rule (`--wki-border-heading`) beneath article `<h1>` and major `<h2>` serif headings.
- **NEVER** swap visited links (`--wki-visited`) or redlinks (`--wki-destructive`) to the same color as active links (`--wki-progressive`)—link state encodes knowledge graph status.
- **NEVER** use raw white text on `--wki-progressive` (`#6b9eff`) or `--wki-destructive` (`#ff6b6b`) in `.dark` mode; always use `--wki-ink-on-progressive` and `--wki-ink-on-destructive`.
- **NEVER** use the Wikipedia puzzle-globe trademark; use the clean-room geometric `OpenPediaMark` or host brand emblem.
