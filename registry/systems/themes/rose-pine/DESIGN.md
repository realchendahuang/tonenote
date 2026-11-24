# DESIGN.md — Rosé Pine / Soho Pine Press (`rose-pine`)

> Clean-room poetic literary-developer design system inspired by the three official **Rosé Pine** palettes — **Main** twilight velvet (`#191724`), **Moon** nocturnal indigo (`#232136`), and **Dawn** warm unbleached parchment (`#faf4ed`) — paired with low-saturation botanical-Soho pigments (Love, Pine, Foam, Gold, Iris, Rose), bookbinder double-hairline frames, silk-ribbon bookmarks, and Fraunces × DM Sans × JetBrains Mono typography.

---

## 1. Philosophy & Visual Thesis: All Natural Pine, Faux Fur, and Soho Broadsheet Calm

Where conventional developer themes compete through stark obsidian or neon cyberpunk glare, **Rosé Pine** brings the tactile intimacy of a **candlelit Soho independent bookshop and linen-bound literary press** into digital interfaces.

### Non-Negotiable Soho Pine Craft Laws

1. **Three-Edition Palette Fidelity (Main · Moon · Dawn)**: Every surface, ink, and pigment honors the official Rosé Pine tri-edition lineage:
   - **Main** (`#191724` Base / `#1f1d2e` Surface / `#26233a` Overlay) for deep plum-charcoal twilight sessions.
   - **Moon** (`#232136` Base / `#2a273f` Surface / `#393552` Overlay) for softer nocturnal indigo dusk with brighter Pine (`#3e8fb0`) and coral-tinted Rose (`#ea9a97`).
   - **Dawn** (`#faf4ed` Base / `#fffaf3` Surface / `#f2e9e1` Overlay) for sunlit unbleached parchment inked in muted iris-slate (`#3d3857` / `#575279`).
2. **Poetic Pigment Restraint Over Chromatic Noise**: **Love** (`--rpn-love`), **Pine** (`--rpn-pine`), **Foam** (`--rpn-foam`), **Gold** (`--rpn-gold`), **Iris** (`--rpn-iris`), and **Rose** (`--rpn-rose`) stay softly desaturated so poetry stanzas, essays, and CSS/Lua/Ghostty files never shimmer or tire eyes.
3. **Live Edition Galley Flipping + Silk-Ribbon Mood Tinting**:
   - Apply `.rpn-edition-main`, `.rpn-edition-moon`, or `.rpn-edition-dawn` onto `.rpn-edition-canvas` (via `<RpnFolioFrame edition={...}>` or `<RpnCssWindow edition={...}>`) to flip live galley proofs between Main `#191724`, Moon `#232136`, and Dawn `#faf4ed` without interrupting host polarity.
   - Apply `.rpn-mood-love`, `.rpn-mood-pine`, `.rpn-mood-foam`, `.rpn-mood-iris`, or `.rpn-mood-gold` onto `.rpn-root` so silk-ribbon bookmarks, primary buttons, focus rings, and ambient corner washes shift harmoniously.
4. **Bookbinder Literary × Code Craft**: Presented through the fictional independent workshop **Soho Pine Press (松风诗社)** using centered Fraunces italic broadsheet mastheads, double-hairline `.rpn-folio-frame` enclosures, notched `.rpn-silk-ribbon` tabs, `.rpn-drop-cap` essay openings, and tabular JetBrains Mono specimen sheets.

---

## 2. Color & Surface Hierarchy

### 2.1 Dual-Polarity Host Tokens (`.dark` Main Default ↔ `:root` Dawn Light)

Every token below maps 1:1 to `tokens.css`:

| Token               | `.dark` (Default — Rosé Pine Main) | `:root` (Rosé Pine Dawn)         | Architectural & Poetic Role                                   |
| :------------------ | :--------------------------------- | :------------------------------- | :------------------------------------------------------------ |
| `--rpn-bg`          | `#191724` (Main Base)              | `#faf4ed` (Dawn Base)            | Primary twilight or parchment canvas (`.rpn-root`)            |
| `--rpn-bg-deep`     | `#13111c` (Deep Twilight)          | `#ede3d8` (Warm Linen Well)      | Recessed trays, tab tracks, inputs (`.rpn-panel-deep`)        |
| `--rpn-bg-surface`  | `#1f1d2e` (Main Surface)           | `#fffdf9` (Warm Cream Card)      | Primary `12px` cards, folio sheets (`.rpn-card`)              |
| `--rpn-bg-elevated` | `#26233a` (Main Overlay)           | `#f2e9e1` (Dawn Overlay)         | Table headers, secondary interactive surfaces                 |
| `--rpn-ink`         | `#e0def4` (Main Text)              | `#3d3857` (Calibrated Dawn Ink)  | Primary headings, verses, focal readouts                      |
| `--rpn-ink-sub`     | `#c4c1de` (Subtle Lavender)        | `#575279` (Official Dawn Text)   | Essay paragraphs, summaries, secondary labels                 |
| `--rpn-ink-muted`   | `#a39ec2` (Calibrated Muted)       | `#605a7e` (Calibrated Dawn Mute) | Line numbers, folio stamps, dates, comments                   |
| `--rpn-rule`        | `#2e2a45`                          | `#dfdad9`                        | Standard `1px` card border & ledger divider                   |
| `--rpn-rule-strong` | `#433e5f`                          | `#c8bebc`                        | Resting input strokes, double-hairline outer frame            |
| `--rpn-rule-faint`  | `#252238`                          | `#ebe3da`                        | Delicate internal horizontal dividers & inner bookbinder rule |
| `--rpn-love`        | `#eb6f92`                          | `#b4637a`                        | Signature rose-crimson silk accent & validation stroke        |
| `--rpn-love-text`   | `#f188a6`                          | `#933c56`                        | AA-verified Love labels, errors & rubric marks                |
| `--rpn-love-fill`   | `#eb6f92`                          | `#99415b`                        | Solid Love CTA fill paired strictly with `--rpn-on-love`      |
| `--rpn-on-love`     | `#191724`                          | `#fffdf9`                        | Foreground ink strictly on `--rpn-love-fill`                  |
| `--rpn-love-soft`   | `rgba(235, 111, 146, 0.14)`        | `rgba(153, 65, 91, 0.11)`        | Soft blush wash for badges and ambient hero glow              |
| `--rpn-pine`        | `#31748f`                          | `#286983`                        | Deep natural pine structural accent                           |
| `--rpn-pine-text`   | `#7eb8cf`                          | `#215a70`                        | AA-verified Pine links, syntax keywords, status tags          |
| `--rpn-pine-fill`   | `#2a657d`                          | `#256078`                        | Solid Pine button fill paired with `--rpn-on-pine`            |
| `--rpn-on-pine`     | `#f7f5fc`                          | `#fffdf9`                        | Foreground ink strictly on `--rpn-pine-fill`                  |
| `--rpn-pine-soft`   | `rgba(49, 116, 143, 0.2)`          | `rgba(37, 96, 120, 0.11)`        | Translucent pine wash for selected rows & tags                |
| `--rpn-foam`        | `#9ccfd8`                          | `#56949f`                        | Mist-aqua botanical highlight                                 |
| `--rpn-foam-text`   | `#9ccfd8`                          | `#266470`                        | AA-verified Foam badges & CSS property names                  |
| `--rpn-foam-fill`   | `#9ccfd8`                          | `#2a6975`                        | Solid Foam button fill paired with `--rpn-on-foam`            |
| `--rpn-on-foam`     | `#191724`                          | `#fffdf9`                        | Foreground ink strictly on `--rpn-foam-fill`                  |
| `--rpn-foam-soft`   | `rgba(156, 207, 216, 0.14)`        | `rgba(42, 105, 117, 0.11)`       | Subtle mist wash for ambient corner light & pills             |
| `--rpn-gold`        | `#f6c177`                          | `#ea9d34`                        | Warm candlelit ochre highlight                                |
| `--rpn-gold-text`   | `#f6c177`                          | `#7d4f08`                        | AA-verified Gold citations, colophon stamps & strings         |
| `--rpn-gold-fill`   | `#f6c177`                          | `#875609`                        | Solid Gold button fill paired with `--rpn-on-gold`            |
| `--rpn-on-gold`     | `#191724`                          | `#fffdf9`                        | Foreground ink strictly on `--rpn-gold-fill`                  |
| `--rpn-gold-soft`   | `rgba(246, 193, 119, 0.14)`        | `rgba(135, 86, 9, 0.11)`         | Soft ochre wash for draft markers & footnotes                 |
| `--rpn-iris`        | `#c4a7e7`                          | `#907aa9`                        | Soft violet literary accent                                   |
| `--rpn-iris-text`   | `#c4a7e7`                          | `#624d7d`                        | AA-verified Iris selectors, kickers & salon badges            |
| `--rpn-iris-fill`   | `#c4a7e7`                          | `#675182`                        | Solid Iris button fill paired with `--rpn-on-iris`            |
| `--rpn-on-iris`     | `#191724`                          | `#fffdf9`                        | Foreground ink strictly on `--rpn-iris-fill`                  |
| `--rpn-iris-soft`   | `rgba(196, 167, 231, 0.14)`        | `rgba(103, 81, 130, 0.11)`       | Soft iris wash for salon commentary pills                     |
| `--rpn-rose`        | `#ebbcba`                          | `#d7827e`                        | Dusty petal accent stroke & epigraph tint                     |
| `--rpn-rose-text`   | `#ebbcba`                          | `#8f4340`                        | AA-verified dusty-rose inline highlight                       |
| `--rpn-rose-soft`   | `rgba(235, 188, 186, 0.14)`        | `rgba(143, 67, 64, 0.11)`        | Delicate rose highlight tint                                  |
| `--rpn-accent`      | `var(--rpn-love)`                  | `var(--rpn-love)`                | Active silk mood stroke (cascaded via `.rpn-mood-*`)          |
| `--rpn-accent-text` | `var(--rpn-love-text)`             | `var(--rpn-love-text)`           | Active silk mood AA text token                                |
| `--rpn-accent-fill` | `var(--rpn-love-fill)`             | `var(--rpn-love-fill)`           | Active silk mood CTA fill                                     |
| `--rpn-on-accent`   | `var(--rpn-on-love)`               | `var(--rpn-on-love)`             | Foreground ink strictly on `--rpn-accent-fill`                |
| `--rpn-accent-soft` | `var(--rpn-love-soft)`             | `var(--rpn-love-soft)`           | Active silk mood translucent tint                             |

### 2.2 Canonical Tri-Edition Reference Tokens (Main · Moon · Dawn)

All three official Rosé Pine palettes are exposed directly on `:root` for specimen tables, edition ribbons, and multi-target config exporters:

| Semantic Slot    | Main Token & Hex                    | Moon Token & Hex                    | Dawn Token & Hex                    |
| :--------------- | :---------------------------------- | :---------------------------------- | :---------------------------------- |
| **Base**         | `--rpn-main-base` (`#191724`)       | `--rpn-moon-base` (`#232136`)       | `--rpn-dawn-base` (`#faf4ed`)       |
| **Surface**      | `--rpn-main-surface` (`#1f1d2e`)    | `--rpn-moon-surface` (`#2a273f`)    | `--rpn-dawn-surface` (`#fffaf3`)    |
| **Overlay**      | `--rpn-main-overlay` (`#26233a`)    | `--rpn-moon-overlay` (`#393552`)    | `--rpn-dawn-overlay` (`#f2e9e1`)    |
| **Muted (Raw)**  | `--rpn-main-muted-raw` (`#6e6a86`)  | `--rpn-moon-muted-raw` (`#6e6a86`)  | `--rpn-dawn-muted-raw` (`#9893a5`)  |
| **Subtle (Raw)** | `--rpn-main-subtle-raw` (`#908caa`) | `--rpn-moon-subtle-raw` (`#908caa`) | `--rpn-dawn-subtle-raw` (`#797593`) |
| **Text**         | `--rpn-main-text` (`#e0def4`)       | `--rpn-moon-text` (`#e0def4`)       | `--rpn-dawn-text-raw` (`#575279`)   |
| **Love**         | `--rpn-main-love` (`#eb6f92`)       | `--rpn-moon-love` (`#eb6f92`)       | `--rpn-dawn-love` (`#b4637a`)       |
| **Gold**         | `--rpn-main-gold` (`#f6c177`)       | `--rpn-moon-gold` (`#f6c177`)       | `--rpn-dawn-gold` (`#ea9d34`)       |
| **Rose**         | `--rpn-main-rose` (`#ebbcba`)       | `--rpn-moon-rose` (`#ea9a97`)       | `--rpn-dawn-rose` (`#d7827e`)       |
| **Pine**         | `--rpn-main-pine` (`#31748f`)       | `--rpn-moon-pine` (`#3e8fb0`)       | `--rpn-dawn-pine` (`#286983`)       |
| **Foam**         | `--rpn-main-foam` (`#9ccfd8`)       | `--rpn-moon-foam` (`#9ccfd8`)       | `--rpn-dawn-foam` (`#56949f`)       |
| **Iris**         | `--rpn-main-iris` (`#c4a7e7`)       | `--rpn-moon-iris` (`#c4a7e7`)       | `--rpn-dawn-iris` (`#907aa9`)       |

### 2.3 Live Edition Galley Proof Tokens (`.rpn-edition-main`, `.rpn-edition-moon`, `.rpn-edition-dawn`)

Scope any `.rpn-edition-canvas` container with `.rpn-edition-main`, `.rpn-edition-moon`, or `.rpn-edition-dawn` to drive live galley proofs through:

| Live Edition Token                     | Main                                     | Moon                                       | Dawn                                        | Role inside Galley Proof Canvas    |
| :------------------------------------- | :--------------------------------------- | :----------------------------------------- | :------------------------------------------ | :--------------------------------- |
| `--rpn-ed-bg`                          | `#191724`                                | `#232136`                                  | `#faf4ed`                                   | Live galley backdrop               |
| `--rpn-ed-surface`                     | `#1f1d2e`                                | `#2a273f`                                  | `#fffaf3`                                   | Nested stanza / code surface       |
| `--rpn-ed-overlay`                     | `#26233a`                                | `#393552`                                  | `#f2e9e1`                                   | Header bar, swatch tile, pill well |
| `--rpn-ed-ink`                         | `#e0def4`                                | `#e0def4`                                  | `#3d3857`                                   | Primary verse & code text          |
| `--rpn-ed-ink-sub`                     | `#c4c1de`                                | `#c8c5e2`                                  | `#575279`                                   | Secondary prose inside canvas      |
| `--rpn-ed-ink-muted`                   | `#a39ec2`                                | `#aba6ca`                                  | `#605a7e`                                   | Line numbers, comments, stamps     |
| `--rpn-ed-rule`                        | `#2e2a45`                                | `#44415a`                                  | `#dfdad9`                                   | Galley hairlines & code borders    |
| `--rpn-ed-love` / `--rpn-ed-love-text` | `#eb6f92` / `#f188a6`                    | `#eb6f92` / `#f38ba8`                      | `#b4637a` / `#933c56`                       | Love silk ribbon & AA text         |
| `--rpn-ed-pine` / `--rpn-ed-pine-text` | `#31748f` / `#7eb8cf`                    | `#3e8fb0` / `#83c2dc`                      | `#286983` / `#215a70`                       | Pine ribbon & AA text              |
| `--rpn-ed-foam` / `--rpn-ed-foam-text` | `#9ccfd8` / `#9ccfd8`                    | `#9ccfd8` / `#a4d5de`                      | `#56949f` / `#266470`                       | Foam ribbon & AA text              |
| `--rpn-ed-gold` / `--rpn-ed-gold-text` | `#f6c177` / `#f6c177`                    | `#f6c177` / `#f6c177`                      | `#ea9d34` / `#7d4f08`                       | Gold ribbon & AA text              |
| `--rpn-ed-iris` / `--rpn-ed-iris-text` | `#c4a7e7` / `#c4a7e7`                    | `#c4a7e7` / `#cbb2eb`                      | `#907aa9` / `#624d7d`                       | Iris ribbon & AA text              |
| `--rpn-ed-rose` / `--rpn-ed-rose-text` | `#ebbcba` / `#ebbcba`                    | `#ea9a97` / `#f0b1ae`                      | `#d7827e` / `#8f4340`                       | Rose flourish & AA text            |
| `--rpn-ed-wash`                        | `rgba(235, 111, 146, 0.13)`              | `rgba(196, 167, 231, 0.14)`                | `rgba(180, 99, 122, 0.09)`                  | Subtle ambient wash in top-left    |
| `--rpn-ed-shadow`                      | `0 18px 38px -22px rgba(8, 6, 16, 0.85)` | `0 18px 38px -22px rgba(13, 11, 24, 0.82)` | `0 16px 32px -22px rgba(87, 82, 121, 0.22)` | Folio proof elevation shadow       |

---

## 3. Typography & CJK Discipline

| Typographic Role         | Token / Utility                       | Scale & Leading           | Weight & Tracking            | Functional Usage                                                                |
| :----------------------- | :------------------------------------ | :------------------------ | :--------------------------- | :------------------------------------------------------------------------------ |
| **Broadsheet Display**   | `--rpn-font-display` (`.rpn-display`) | `28px–48px` / `1.14–1.2`  | `500–600 italic`, `-0.02em`  | Centered mastheads, poetry titles, essay headlines, drop caps (`.rpn-drop-cap`) |
| **Editorial Subhead**    | `--rpn-font-display` (`.rpn-display`) | `18px–22px` / `1.3`       | `500–600 italic`, `-0.015em` | Stanza headers, folio cards, salon panels                                       |
| **Bilingual Prose**      | `--rpn-font-ui`                       | `14.5px–16px` / `1.6–1.9` | `400–500`, `0`               | Essays (`54ch` compact / `64ch` airy), marginalia, salon notes                  |
| **Interface Controls**   | `--rpn-font-ui`                       | `12px–13px` / `1.45`      | `500–600`, `0`               | Buttons, edition ribbons, silk bookmarks, tabs, form labels                     |
| **Spec & Colophon Mono** | `--rpn-font-mono` (`.rpn-mono`)       | `10.5px–13px` / `1.55`    | `400–600`, `tabular-nums`    | CSS/Lua/Ghostty outputs, hex swatches, folio stamps                             |

- `--rpn-font-display`: `"Fraunces", Georgia, "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", serif`
- `--rpn-font-ui`: `"DM Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--rpn-font-mono`: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace`
- **Bilingual Rhythm Discipline**: Simplified Chinese resolves cleanly through `"PingFang SC"` / `"Noto Sans SC"` without brittle Songti stroke collapse; keep Chinese body copy at `1.75–1.9` line-height for effortless night reading.

---

## 4. Layout Rhythm, Geometry & 390px Mobile Safety

1. **Plush Bookbinder Geometry**:
   - Editorial cards and galley canvases use `--rpn-radius-card` (`12px`) with `1px solid` `--rpn-rule` framing and `--rpn-shadow-card`.
   - Bookbinder enclosures (`.rpn-folio-frame`) add a `4px` inner paper margin and secondary hairline rule.
   - Interactive controls, inputs, and segmented tabs use `--rpn-radius-ctrl` (`8px`); badges, toggles, and edition ribbons use `--rpn-radius-pill` (`999px`).
   - Icon stroke weight is calibrated via `--rpn-icon-stroke` (`1.55`).
2. **390px & Narrow Viewport Safety**:
   - Every view root locks horizontal bounds with `min-h-full w-full overflow-x-hidden`.
   - All grid and flex children declare `min-w-0` so long hex tables, code buffers, and bilingual headlines never break viewport width.
   - Tables and `<RpnCssWindow>` code sheets wrap inside `overflow-x-auto` containers while ribbons, bookmarks, and tabs wrap cleanly with `flex-wrap`.

---

## 5. Canonical Primitives, 7-State Matrix & Soho Motion

### Canonical Primitives (`primitives.tsx`)

- **`RpnAtelierMark`**: Clean-room crescent-pine & rose-petal emblem drawn strictly with `--rpn-bg-deep`, `--rpn-rule-strong`, `--rpn-gold`, `--rpn-foam-soft`, `--rpn-foam`, and `--rpn-accent`.
- **`RpnEditionRibbon`**: Accessible `role="radiogroup"` 3-edition switcher (`Main #191724`, `Moon #232136`, `Dawn #faf4ed`).
- **`RpnFolioFrame`**: Double-hairline bookbinder folio card supporting optional `edition` live canvas flipping, `folioStamp`, `colophon`, and pinned corner silk ribbon (`ribbonMood`).
- **`RpnSilkBookmark`**: Notched `.rpn-silk-ribbon` bookmark button linking literary stanzas and stylesheet sections to active mood pigments.
- **`RpnMoodPicker`**, **`RpnIcon`**, **`RpnLoader`**, **`RpnButton`**, **`RpnBadge`**, **`RpnInput`**, **`RpnToggle`**, **`RpnTabs`**, **`RpnCssWindow`**: Full 7-state accessibility coverage including `aria-invalid`, `role="alert"`, `role="switch"`, `aria-busy`, and optional live edition rendering.

### Soho Velvet Motion (`--rpn-ease-soho`)

| Token              | Value                                      | Purpose                                                                 |
| :----------------- | :----------------------------------------- | :---------------------------------------------------------------------- |
| `--rpn-dur-tap`    | `150ms` (`cubic-bezier(0.22, 1, 0.36, 1)`) | Tactile button detents & silk bookmark hover                            |
| `--rpn-dur-glide`  | `240ms` (`cubic-bezier(0.22, 1, 0.36, 1)`) | Live Main/Moon/Dawn canvas flips & mood cross-fades (`.rpn-transition`) |
| `--rpn-dur-settle` | `400ms` (`cubic-bezier(0.22, 1, 0.36, 1)`) | Folio cards & salon notes rising gently (`.rpn-velvet-rise`)            |

Unique `rpn-` prefixed keyframes: `rpn-velvet-rise`, `rpn-ink-breathe`, `rpn-quill-spin`, and `rpn-ribbon-sway`. All animations and transitions collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Verification

Every host foreground/surface pairing is verified mathematically across `--rpn-bg`, `--rpn-bg-deep`, `--rpn-bg-surface`, and `--rpn-bg-elevated` in both `.dark` (Main) and `:root` (Dawn), achieving **>= 5.08:1** everywhere:

- **Rosé Pine Main (`.dark`)**:
  - `--rpn-ink` (`#e0def4`) on `--rpn-bg` (`#191724`) = **`13.39:1`** (AAA); worst-case on `--rpn-bg-elevated` (`#26233a`) = **`11.51:1`**.
  - `--rpn-ink-sub` (`#c4c1de`) on `#191724` = **`10.11:1`** (`8.69:1` on `#26233a`); `--rpn-ink-muted` (`#a39ec2`) on `#191724` = **`6.92:1`** (`5.94:1` on `#26233a`).
  - Poetic pigment text on `#191724` (and worst-case `#26233a`): `--rpn-love-text` (`#f188a6`) **`7.41:1`** (`6.37:1`), `--rpn-pine-text` (`#7eb8cf`) **`8.11:1`** (`6.97:1`), `--rpn-foam-text` (`#9ccfd8`) **`10.37:1`** (`8.91:1`), `--rpn-gold-text` (`#f6c177`) **`10.77:1`** (`9.26:1`), `--rpn-iris-text` (`#c4a7e7`) **`8.43:1`** (`7.25:1`), `--rpn-rose-text` (`#ebbcba`) **`10.45:1`** (`8.99:1`).
  - Solid dark CTA pairs: `--rpn-on-love`/`--rpn-love-fill` **`6.07:1`**, `--rpn-on-pine`/`--rpn-pine-fill` **`5.96:1`**, `--rpn-on-foam`/`--rpn-foam-fill` **`10.37:1`**, `--rpn-on-gold`/`--rpn-gold-fill` **`10.77:1`**, `--rpn-on-iris`/`--rpn-iris-fill` **`8.43:1`**.
- **Rosé Pine Dawn (`:root`)**:
  - `--rpn-ink` (`#3d3857`) on `--rpn-bg` (`#faf4ed`) = **`10.11:1`** (AAA); worst-case on `--rpn-bg-deep` (`#ede3d8`) = **`8.72:1`**.
  - `--rpn-ink-sub` (`#575279`) on `#faf4ed` = **`6.66:1`** (`5.74:1` on `#ede3d8`); `--rpn-ink-muted` (`#605a7e`) on `#faf4ed` = **`5.90:1`** (`5.08:1` on `#ede3d8`).
  - Dawn pigment text on `#faf4ed` (and worst-case `#ede3d8`): `--rpn-love-text` (`#933c56`) **`6.36:1`** (`5.49:1`), `--rpn-pine-text` (`#215a70`) **`6.96:1`** (`6.00:1`), `--rpn-foam-text` (`#266470`) **`6.13:1`** (`5.28:1`), `--rpn-gold-text` (`#7d4f08`) **`6.42:1`** (`5.54:1`), `--rpn-iris-text` (`#624d7d`) **`6.68:1`** (`5.76:1`), `--rpn-rose-text` (`#8f4340`) **`6.31:1`** (`5.45:1`).
  - Solid light CTA pairs: `--rpn-on-love`/`--rpn-love-fill` **`6.34:1`**, `--rpn-on-pine`/`--rpn-pine-fill` **`6.84:1`**, `--rpn-on-foam`/`--rpn-foam-fill` **`6.12:1`**, `--rpn-on-gold`/`--rpn-gold-fill` **`6.14:1`**, `--rpn-on-iris`/`--rpn-iris-fill` **`6.72:1`**.

---

## 7. Anti-Slop Redlines

1. **DO NOT** replace Main's signature plum base (`#191724`) or Moon's indigo base (`#232136`) with stark `#000000`, or replace Dawn's warm parchment (`#faf4ed`) with clinical cold `#ffffff`.
2. **DO NOT** drop cookie-cutter CLI install bars or generic SaaS KPI boxes onto Rosé Pine landing views — anchor pages with centered Fraunces italic mastheads, bookbinder folio frames, live Main/Moon/Dawn galley proofs, and silk-ribbon bookmarks.
3. **DO NOT** use raw Dawn Gold (`#ea9d34`), Dawn Foam (`#56949f`), or Dawn Rose (`#d7827e`) directly as Light-mode body text — always reference `--rpn-gold-text`, `--rpn-foam-text`, and `--rpn-rose-text` (or `--rpn-ed-gold-text` / `--rpn-ed-foam-text` / `--rpn-ed-rose-text` inside live edition canvases).
4. **DO NOT** place raw Main Pine (`#31748f`) or raw Muted (`#6e6a86`) as small dark-mode copy directly over `#191724` or `#26233a`; use `--rpn-pine-text` (`#7eb8cf`) and `--rpn-ink-muted` (`#a39ec2`) for AA readability.
5. **DO NOT** inject neon pink glows, electric cyan drop shadows, or harsh cyberpunk gradients into Rosé Pine surfaces.
6. **DO NOT** leave code buffers or specimen tables unwrapped; isolate horizontal overflow with `overflow-x-auto` and apply `min-w-0` to every grid/flex child for narrow-viewport stability.
7. **DO NOT** leak technical audit copy or placeholder disclaimers inside editorial UI scenes; keep every screen grounded in authentic literary press and developer typesetting copy.
