# DESIGN.md — Dark Academia / Scholarly Archive (`dark-academia`)

> Clean-room atmospheric university library & rare manuscript design system grounded in **Oxford mahogany reading rooms, nineteenth-century card-catalog cabinets, leather-bound folios, and Renaissance marginalia** — engineered for bilingual (`zh` / `en`) research portals, archival indexes, and long-form scholarly reading rooms.

---

## 1. Philosophy & Visual Thesis: Candlelight Gravity & Archival Order

Dark Academia treats digital space as a **quiet, timber-lined university archive** where permanence, bibliographic provenance, and calm reading cadence outweigh consumer novelty. Instead of floating neon cards, glossy blurs, or hyper-rounded SaaS pills, visual hierarchy relies on **warm Oxford espresso and vellum paper strata**, **ruled library index cards**, **Roman numeral chapter markers**, and **antique brass hairlines**.

### Non-Negotiable Scholarly Laws

1. **Library Index Card Catalog Craft (`.aca-ruled-card`)**: Catalog records emulate physical oak-drawer library cards — complete with horizontal ruled lines (`--aca-card-line`), a `28px` left vertical crimson margin rule (`--aca-card-margin`), monospace archival shelf marks (`MS. 408.B`, `CODEX IX`), and the centered **bottom rod-punch perforation hole** filled with `--aca-punch-bg`.
2. **Roman Numeral Indexing (`I · II · III · IV`)**: Volumes, reading-room sections, and navigation chapters lead with tracked Roman numerals paired with uppercase small-caps labels (`.aca-smallcaps`, `11px`, `letter-spacing: 0.16em`), lending immediate collegiate cadence without decorative bloat.
3. **Clickable Academic Citations & Margin Footnotes**: Long-form treatises pair unobtrusive superscript markers (`[1]`–`[5]` in `--aca-oxblood-text`) with a synchronized **Margin Footnotes & Glossarium Rail**, echoing classical annotated editions and commonplace books.
4. **Sharp Folio Geometry (`2px`–`3px`)**: Cards, bookplates, buttons, and reading-room ledgers maintain crisp stitched-binding corners (`--aca-radius-folio: 2px`, `--aca-radius-card: 3px`) with double brass-and-walnut frames (`.aca-folio-frame`) rather than inflated consumer corner radii.

---

## 2. Color & Surface Hierarchy (Dual-Polarity Token Table)

Dark Academia defaults to **Oxford Espresso Dark Mode (`.dark`)** — a candlelight mahogany reading room — and switches seamlessly to **Vellum Library Light Mode (`:root`)** — a daylit archival cotton reading table. The Hunter Pine surface (`--aca-bg-pine: #1b3022`, `.aca-pine-panel`) stays permanently dark in both polarities to anchor collegiate heraldic headers and bankers-lamp callouts.

| Token                 | `.dark` (Default — Oxford Espresso) | `:root` (Vellum Library)         | Architectural Role                                                      |
| :-------------------- | :---------------------------------- | :------------------------------- | :---------------------------------------------------------------------- |
| `--aca-bg`            | `#16120f` (Oxford Espresso)         | `#f4ede0` (Vellum Library)       | Primary reading room canvas with subtle top brass glow (`.aca-root`)    |
| `--aca-bg-surface`    | `#211b16` (Walnut Study)            | `#e9dfc9` (Folio Linen)          | Secondary shelf rail, drawer mat, and marginalia column                 |
| `--aca-bg-elevated`   | `#2a221c` (Aged Oak Desk)           | `#fbf7ef` (Archival Cotton)      | Index cards, folio sheets, modals, and Fellow admission charters        |
| `--aca-bg-pine`       | `#1b3022` (Hunter Pine)             | `#1b3022` (Hunter Pine)          | Collegiate heraldic bands & bankers-lamp panels (`.aca-pine-panel`)     |
| `--aca-on-pine`       | `#ece2ce`                           | `#f4ede0`                        | High-contrast ink on permanently dark Hunter Pine bands                 |
| `--aca-ink`           | `#ece2ce` (Aged Parchment)          | `#231a14` (Sepia Ink)            | Primary headings, catalog titles, and drop caps                         |
| `--aca-ink-secondary` | `#d2c5ad` (Tinted Vellum)           | `#3e3026` (Chestnut Ink)         | Long-form scholarly prose, abstracts, and footnote commentary           |
| `--aca-ink-muted`     | `#a89982` (Faded Folio)             | `#5c4b3c` (Worn Leather)         | Captions, collation dates, shelf metadata, and provenance               |
| `--aca-brass`         | `#c9a25e` (Antique Brass)           | `#9a732a` (Burnished Brass)      | Ornamental dividers, double folio frames, corner brackets               |
| `--aca-brass-text`    | `#d6b270` (Gilded Brass)            | `#63460c` (Deep Brass Ink)       | AA+ Roman numerals, chapter kickers, and inline brass badges            |
| `--aca-brass-fill`    | `#c9a25e`                           | `#7a5a18`                        | Solid brass primary buttons and active wax/brass tab fills              |
| `--aca-on-brass`      | `#16120f`                           | `#fbf7ef`                        | Foreground ink paired strictly with `--aca-brass-fill`                  |
| `--aca-brass-soft`    | `rgba(201, 162, 94, 0.14)`          | `rgba(122, 90, 24, 0.11)`        | Subtle brass highlight wash for active shelf drawers & pills            |
| `--aca-oxblood`       | `#8e2c2c` (Wax Seal Oxblood)        | `#7a2323` (Deep Oxblood)         | Wax seal medallions, closed-stack reservation CTAs, rare-vault tags     |
| `--aca-oxblood-text`  | `#e07b72` (Rubric Ink)              | `#7a2323` (Deep Oxblood)         | Clickable superscript citation markers, rubric notes, validation errors |
| `--aca-on-oxblood`    | `#f6efe2`                           | `#f8f2e6`                        | Foreground ink on `--aca-oxblood` seal badges and buttons               |
| `--aca-oxblood-soft`  | `rgba(142, 44, 44, 0.22)`           | `rgba(122, 35, 35, 0.1)`         | Soft crimson wash for highlighted footnotes and rubric callouts         |
| `--aca-pine-text`     | `#8bc09d`                           | `#1b3022`                        | Botanical / collegiate status text on default canvas surfaces           |
| `--aca-pine-soft`     | `rgba(27, 48, 34, 0.55)`            | `rgba(27, 48, 34, 0.11)`         | Soft pine wash for verified archive loan badges                         |
| `--aca-rule`          | `#3b3026`                           | `#c9bca3`                        | Standard `1px` ledger hairline border & inner folio outline             |
| `--aca-rule-strong`   | `#63513e`                           | `#8c7a5f`                        | Outer double-frame border, input resting strokes, card outlines         |
| `--aca-rule-faint`    | `#2e251e`                           | `#ddd2bc`                        | Subtle row separators inside reading lists and lending ledgers          |
| `--aca-card-line`     | `rgba(201, 162, 94, 0.14)`          | `rgba(122, 90, 24, 0.22)`        | `28px` repeating horizontal ink rulings on `.aca-ruled-card`            |
| `--aca-card-margin`   | `rgba(224, 123, 114, 0.34)`         | `rgba(122, 35, 35, 0.38)`        | Vertical left crimson margin rule (`28px` inset) on index cards         |
| `--aca-punch-bg`      | `#14100d`                           | `#d9ccb2`                        | Recessed fill for the bottom center catalog drawer rod-punch hole       |
| `--aca-shadow-card`   | `0 6px 20px rgba(0, 0, 0, 0.35)`    | `0 2px 0 rgba(35, 26, 20, 0.08)` | Grounded folio weight (paper-stack edge in light, walnut depth in dark) |

---

## 3. Typography & Hierarchy: Classical Latin Serifs × Crisp Modern CJK

Dark Academia relies on deliberate cross-script discipline: ornate Garalde serifs carry Latin titles, Roman numerals, and italic epigraphs, while Simplified Chinese falls through cleanly to modern sans-serif glyphs so bilingual reading screens stay sharp.

| Role                      | Token / Utility                            | Size & Leading            | Weight & Tracking            | Usage                                                                                    |
| :------------------------ | :----------------------------------------- | :------------------------ | :--------------------------- | :--------------------------------------------------------------------------------------- |
| **Folio Display**         | `--aca-font-display` (`.aca-serif`)        | `36px–56px` / `1.08–1.14` | `500–600`, `-0.015em`        | Masthead titles, Roman chapter spreads, hero statements (`"liga" 1, "kern" 1, "onum" 1`) |
| **Epigraph Italic**       | `--aca-font-display` (`.aca-serif-italic`) | `18px–24px` / `1.45`      | `400–500`, `0`               | Latin mottos, manuscript subtitles, block quotations                                     |
| **Scholarly Prose**       | `--aca-font-prose` (`.aca-prose`)          | `16px–18px` / `1.72–1.8`  | `400`, `0`                   | Long-form treatises capped at `60ch–68ch` measure                                        |
| **Small-Caps Kicker**     | `--aca-font-ui` (`.aca-smallcaps`)         | `11px` / `1.3`            | `500`, `0.16em`, `UPPERCASE` | `SECTIO I · MANUSCRIPTA`, catalog metadata labels, form field headers                    |
| **UI Controls & Notes**   | `--aca-font-ui`                            | `13px–14px` / `1.5`       | `400–600`, `0`               | Filter drawers, loan slips, buttons, margin footnote definitions                         |
| **Archival Call Numbers** | `--aca-font-mono` (`.aca-mono`)            | `12px–13px` / `1.45`      | `400–500`, `tabular-nums`    | Manuscript shelf marks (`MS. 408.B`), folio collation specs, dates                       |

### Exact Font Stacks (`tokens.css`)

- `--aca-font-display`: `"Cormorant Garamond", "EB Garamond", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--aca-font-prose`: `"EB Garamond", "Cormorant Garamond", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--aca-font-ui`: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--aca-font-mono`: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace`
- **Zero Legacy CJK Serif Rule**: Never place Songti / SimSun before `"PingFang SC"` / `"Noto Sans SC"`; Latin uses Cormorant/EB Garamond while CJK resolves cleanly to crisp sans-serif weights.

---

## 4. Layout Rhythm, Geometry & Density

1. **Archival Page Proportions**: Structure long-form spreads as a **two-column reading folio** (`minmax(0, 1fr) 300px–340px`) pairing a `60ch–68ch` primary treatise column with a synchronized Margin Footnotes rail; collapse cleanly to a single stacked column below `lg` (`1024px`).
2. **Card Catalog Grid**: Arrange ruled index cards (`AcademiaIndexCard`) in responsive `1 → 2 → 3` column grids with `20px–24px` gutters and `28px` internal line rhythm aligned to `.aca-ruled-card`. Every grid item MUST carry `min-w-0` so long monospace call numbers or bilingual titles never cause horizontal overflow down to `390px` viewports.
3. **Radius & Framing Hierarchy**:
   - Folio buttons, inputs, tabs, and badges: `--aca-radius-folio` (`2px`).
   - Library index cards and drawer sheets: `--aca-radius-card` (`3px`).
   - Prestigious charters & hero folios: `.aca-folio-frame` (`1px solid var(--aca-rule-strong)` plus `1px solid var(--aca-rule)` inset at `outline-offset: -5px`).
4. **Elevation Restraint**: Never float cards with heavy consumer blur shadows in Light Mode (`--aca-shadow-card` is a crisp `0 2px 0` paper-stack step); in Dark Mode, reserve soft umber depth (`0 6px 20px rgba(0, 0, 0, 0.35)`) for elevated oak-desk cards only.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Component Blueprints

- **`AcademiaIndexCard`**: Combines `.aca-ruled-card`, `3px` corners (`--aca-radius-card`), `pl-10` clearance past the `28px` crimson vertical margin rule, top-right `--aca-font-mono` shelf mark, and a centered bottom `12px` circular perforation punched in `--aca-punch-bg` with a `1px` `--aca-rule-strong` ring.
- **`AcademiaRomanTabs`**: Horizontal ledger tab strip prefixed with Roman numerals (`I`, `II`, `III`) in `--aca-brass-text`; active tabs underline with `2px solid var(--aca-brass)` and a subtle `--aca-brass-soft` wash.
- **`AcademiaFootnoteRef` & Margin Rail**: Clicking an inline superscript (`[1]`) sets `aria-pressed="true"`, switches the corresponding margin entry to `--aca-oxblood-soft` with a `2px` left `--aca-oxblood` rule, and scrolls smoothly if needed.
- **`AcademiaFolioPlate` & `AcademiaIcon`**: `lucide-react` icons locked to `--aca-icon-stroke: 1.4` (`1.5px` at `14px`, `1.4px` at `16px–18px`, `1.3px` at `22px`), paired with clean-room copperplate SVG plates (_Vaulted Cloister_, _Brass Astrolabe_, _Chained Codex_, _Botanical Herbarium_, _Celestial Orrery_, _Library Archway_) drawn strictly in `--aca-brass`, `--aca-ink`, and `--aca-oxblood`.

### Component State Matrix

| Component                            | Default                                                      | Hover                                                       | Active / Focus-Visible                                  | Disabled / Loading / Error                                                      |
| :----------------------------------- | :----------------------------------------------------------- | :---------------------------------------------------------- | :------------------------------------------------------ | :------------------------------------------------------------------------------ |
| **`AcademiaButton` (Primary Brass)** | `--aca-brass-fill` bg, `--aca-on-brass` ink, `2px` radius    | Subtle brightness / border shift to `--aca-brass` (`200ms`) | `2px` `--aca-brass` focus ring (`2px` offset)           | `disabled`: `opacity: 0.45`; `loading`: `aria-busy="true"` + `.aca-loading-bar` |
| **`AcademiaButton` (Oxblood Seal)**  | `--aca-oxblood` bg, `--aca-on-oxblood` ink                   | Deepens border to `--aca-brass`                             | `2px` `--aca-oxblood-text` focus ring                   | `disabled`: `opacity: 0.45`                                                     |
| **`AcademiaField` (Ledger Input)**   | `--aca-bg-elevated`, `1px` `--aca-rule-strong`, `2px` radius | Border lifts to `--aca-brass`                               | `border-color: var(--aca-brass)` + focus outline        | `aria-invalid="true"`, `--aca-oxblood-text` border & `role="alert"` note        |
| **`AcademiaBrassToggle`**            | `--aca-bg-surface` track, `1px` `--aca-rule-strong`          | Track rule warms to `--aca-brass`                           | Active track `--aca-brass-fill`, thumb `--aca-on-brass` | `role="switch"`, `aria-checked`, keyboard `Space`/`Enter`                       |
| **`AcademiaLoadingBar`**             | Thin `2px` track in `--aca-rule-faint`                       | —                                                           | `.aca-loading-bar` sweeping `1300ms` brass bar          | Collapses under `prefers-reduced-motion: reduce`                                |

### Candlelight Motion Signature (`--aca-ease-folio`)

| Token                  | Value                                         | Purpose                                                                       |
| :--------------------- | :-------------------------------------------- | :---------------------------------------------------------------------------- |
| `--aca-dur-rule`       | `200ms` with `cubic-bezier(0.22, 1, 0.36, 1)` | Brass hairline underlines, catalog card border highlights (`.aca-transition`) |
| `--aca-dur-drawer`     | `360ms` with `cubic-bezier(0.22, 1, 0.36, 1)` | Index-card drawer switch & footnote margin rail focus                         |
| `--aca-dur-folio`      | `480ms` with `cubic-bezier(0.22, 1, 0.36, 1)` | Manuscript spread reveal (`.aca-folio-settle`: `translateY(10px → 0)`)        |
| `--aca-dur-candelabra` | `640ms` with `cubic-bezier(0.22, 1, 0.36, 1)` | Centered ornamental brass rule draw (`.aca-brass-draw`: `scaleX(0 → 1)`)      |

All transitions and animations drop to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/surface pairing is verified mathematically to exceed **WCAG 2.1 AA (`>= 4.5:1` normal text, `>= 3:1` UI borders & large display)** across both Oxford Espresso (`.dark`) and Vellum Library (`:root`):

- **Primary & Secondary Reading Text**:
  - Dark (`.dark`): `--aca-ink` (`#ece2ce`) on `--aca-bg` (`#16120f`) = **`14.49:1`** (AAA); `--aca-ink-secondary` (`#d2c5ad`) on `#16120f` = **`10.94:1`**; `--aca-ink-muted` (`#a89982`) on elevated `--aca-bg-elevated` (`#2a221c`) = **`5.61:1`**.
  - Light (`:root`): `--aca-ink` (`#231a14`) on `--aca-bg` (`#f4ede0`) = **`14.67:1`** (AAA); `--aca-ink-secondary` (`#3e3026`) on `#f4ede0` = **`10.89:1`**; `--aca-ink-muted` (`#5c4b3c`) on `--aca-bg-surface` (`#e9dfc9`) = **`6.28:1`**.
- **Brass, Oxblood & Pine Semantic Pairings**:
  - Never use decorative `--aca-brass` (`#9a732a`) for small light-mode body text; always use `--aca-brass-text` (`#63460c` on `#f4ede0` = **`7.48:1`**, on `#e9dfc9` = **`6.58:1`**) in Light Mode and `#d6b270` on `#2a221c` (**`7.78:1`**) in Dark Mode.
  - Solid fills always pair with dedicated ink tokens: `--aca-on-brass` on `--aca-brass-fill` (**`5.95:1`** Light / **`7.82:1`** Dark), `--aca-on-oxblood` on `--aca-oxblood` (**`9.00:1`** Light / **`7.21:1`** Dark), and `--aca-on-pine` on `--aca-bg-pine` (**`12.09:1`** Light / **`10.95:1`** Dark).
  - Rubric annotations (`--aca-oxblood-text`) deliver **`8.62:1`** in Light Mode (`#7a2323` on `#f4ede0`) and **`5.39:1`** in Dark Mode (`#e07b72` on `#2a221c`).
- **Hunter Pine Scoped Override Rule**: Inside `.aca-pine-panel` (permanently dark `#1b3022`), `tokens.css` automatically remaps `--aca-brass-text` to `#ebd19a` so gilded headings stay readable even when the outer page is in Light Mode. Never place Light-mode sepia ink inside `.aca-pine-panel`.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** introduce neon cyan, electric purple, or glowing glassmorphism gradients — every color must belong to the espresso, vellum, walnut, hunter pine, brass, and oxblood archive spectrum.
2. **DO NOT** inflate corner radii (`rounded-xl`, `rounded-2xl`, or pill-shaped catalog cards) — adhere strictly to `--aca-radius-folio` (`2px`) and `--aca-radius-card` (`3px`).
3. **DO NOT** apply decorative `--aca-brass` (`#9a732a`) directly to Light-mode small text; always select `--aca-brass-text` (`#63460c`) or `--aca-brass-fill` + `--aca-on-brass`.
4. **DO NOT** render Simplified Chinese copy in legacy Songti / SimSun serif fonts — keep `--aca-font-display` and `--aca-font-prose` falling cleanly into `"PingFang SC"` / `"Noto Sans SC"`.
5. **DO NOT** add bouncy spring overshoot, hover-lift floating cards (`hover:-translate-y-2`), or scroll-jacking animations; scholarly motion settles calmly on `cubic-bezier(0.22, 1, 0.36, 1)`.
6. **DO NOT** omit `min-w-0` on grid children or allow ruled card margins and wide call-slip tables to overflow `390px` mobile viewports.
7. **DO NOT** embed trademarked university seals or proprietary institutional crests — use clean-room `AcademiaCrestMark` and `AcademiaFolioPlate` geometric engravings.
