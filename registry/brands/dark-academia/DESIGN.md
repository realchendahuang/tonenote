# DESIGN.md — Dark Academia / Scholarly Archive (`dark-academia`)

> Clean-room atmospheric university library & rare manuscript design system grounded in **Oxford mahogany reading rooms, nineteenth-century card-catalog cabinets, leather-bound folios, and Renaissance marginalia** — tailored for bilingual (`zh` / `en`) research portals, archival indexes, and long-form scholarly reading rooms.

---

## 1. Aesthetic Doctrine: Candlelight Gravity & Archival Order

Dark Academia treats digital space as a **quiet, timber-lined university archive** where permanence outweighs novelty. Instead of floating neon cards or hyper-rounded SaaS pills, visual hierarchy relies on **warm espresso and vellum paper layers**, **ruled library index cards**, **Roman numeral chapter markers**, and **antique brass hairlines**.

### Non-Negotiable Scholarly Laws
1. **Library Index Card Catalog Craft**: Catalog records are styled after physical oak-drawer library cards — complete with horizontal ruled ink lines (`.aca-ruled-card`), a subtle vertical crimson margin rule, monospace archival call numbers (`MS. 408.B`, `CODEX IX`), and the iconic centered **bottom rod-punch perforation hole**.
2. **Roman Numeral Indexing (`I · II · III · IV`)**: Volumes, reading-room sections, and navigation chapters lead with tracked Roman numerals paired with small-caps labels (`SECTIO I · MANUSCRIPTA`), lending immediate collegiate cadence.
3. **Clickable Academic Citations & Margin Footnotes**: Long-form texts pair unobtrusive superscript markers (`[1]–[5]`) with a synchronized **Margin Footnotes & Glossarium Rail**, echoing classical annotated editions and commonplace books.
4. **Sharp Folio Geometry (`2px`–`3px`)**: Cards, bookplates, buttons, and reading-room ledgers maintain crisp leather-bound edges (`--aca-radius-folio: 2px`, `--aca-radius-card: 3px`) with double brass-and-walnut framing rather than inflated consumer corner radii.

---

## 2. Dual-Polarity Palette: Oxford Espresso & Vellum Library

Every foreground/background pair is calibrated to meet or exceed **WCAG AA (>= 4.5:1)** in both Dark Mode (the signature candlelight default) and Light Mode (daylit vellum reading table).

| Token | Dark Mode (Default — Oxford Espresso) | Light Mode (Vellum Library) | Scholarly Role |
| :--- | :--- | :--- | :--- |
| `--aca-bg` | `#16120f` (Oxford Espresso) | `#f4ede0` (Vellum Library) | Primary reading room canvas |
| `--aca-bg-surface` | `#211b16` (Walnut Study) | `#e9dfc9` (Folio Linen) | Secondary shelf rail, drawer mat, and marginalia column |
| `--aca-bg-elevated` | `#2a221c` (Aged Oak Desk) | `#fbf7ef` (Archival Cotton) | Index cards, folio sheets, and Fellow admission charter |
| `--aca-bg-pine` | `#1b3022` (Hunter Pine) | `#1b3022` (Hunter Pine) | Collegiate heraldic bands, bankers-lamp panels (`--aca-on-pine` > 10.9:1) |
| `--aca-ink` | `#ece2ce` (Aged Parchment Ink) | `#231a14` (Sepia Ink) | Primary headings, catalog titles, and drop caps (> 11.8:1) |
| `--aca-ink-secondary` | `#d2c5ad` (Tinted Vellum) | `#3e3026` (Chestnut Ink) | Long-form scholarly prose and catalog abstracts (> 8.9:1) |
| `--aca-ink-muted` | `#a89982` (Faded Folio) | `#5c4b3c` (Worn Leather) | Captions, dates, shelf metadata, and provenance (> 5.4:1) |
| `--aca-brass` | `#c9a25e` (Antique Brass) | `#9a732a` (Burnished Brass) | Double folio rules, ornamental corner brackets, dividers |
| `--aca-brass-text` | `#d6b270` (Gilded Brass) | `#63460c` (Deep Burnished Brass Ink) | High-contrast AA+ Roman numerals, kickers, and badges (> 5.7:1) |
| `--aca-oxblood` | `#8e2c2c` (Wax Seal Oxblood) | `#7a2323` (Deep Oxblood) | Wax seal badges, reservation accents, rare-vault alerts |
| `--aca-oxblood-text` | `#e07b72` (Rubric Ink) | `#7a2323` (Deep Oxblood) | Clickable superscript footnote numbers & rubric annotations (> 5.0:1) |

---

## 3. Typography Craft: Classical Latin Serifs × Crisp Modern CJK

- **Display Serif (`--aca-font-display`)**: `"Cormorant Garamond", "EB Garamond", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
  - Unlocks Renaissance Garalde elegance, expressive italic epigraphs, and old-style figures (`font-feature-settings: "onum" 1`) for Latin headings and Roman numerals.
  - **Zero Legacy CJK Serif Rule**: Chinese UI headings and body text intentionally fall through to `"PingFang SC"` / `"Noto Sans SC"` so bilingual scholarly screens remain refined and clean instead of rendering stiff legacy CJK serif glyphs.
- **UI & Metadata (`--aca-font-ui`)**: `"Inter", "PingFang SC", "Noto Sans SC", sans-serif` for small-caps eyebrow tags (`letter-spacing: 0.16em`), filter controls, and compact catalog drawer tabs.
- **Archival Call Numbers (`--aca-font-mono`)**: `"JetBrains Mono", ui-monospace, Menlo, monospace` with `tabular-nums` for manuscript codes (`MS. 408.B`), shelf coordinates, and folio collation specs.

---

## 4. `1.4px` Nib Iconography & Copperplate Engraved Plates

- **Icon Strategy (`AcademiaIcon`)**: `lucide-react` calibrated to `1.4px` stroke width (`1.5px` at `14px`, `1.4px` at `16px–18px`, `1.3px` at `22px`), echoing fine copperplate compass instruments and fountain-pen nib lines.
- **Clean-Room Folio Plates (`AcademiaFolioPlate`)**: Six bespoke architectural and scholarly SVG engravings (*Vaulted Cloister*, *Brass Astrolabe*, *Chained Codex*, *Botanical Herbarium*, *Celestial Orrery*, *Library Archway*) drawn exclusively with `--aca-brass`, `--aca-ink`, and `--aca-oxblood` strokes.

---

## 5. Candlelight Motion Signature & Restraint

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--aca-dur-rule` | `200ms cubic-bezier(0.22, 1, 0.36, 1)` | Brass hairline underlines, catalog card focus borders |
| `--aca-dur-drawer` | `360ms cubic-bezier(0.22, 1, 0.36, 1)` | Index-card drawer switch & footnote margin rail highlight |
| `--aca-dur-folio` | `480ms cubic-bezier(0.22, 1, 0.36, 1)` | Manuscript spread fade-in (`translateY(10px → 0)`) |
| `--aca-dur-candelabra` | `640ms cubic-bezier(0.22, 1, 0.36, 1)` | Centered ornamental brass rule draw (`scaleX(0 → 1)`) |

- Every animation respects `prefers-reduced-motion: reduce`.
- **Anti-Slop Redlines**: Never use bright neon accents, bubbly `rounded-full` pills on catalog cards, bouncy springs, or legacy CJK serif fonts on Chinese text. Preserve quiet library contrast, ruled card authenticity, and unbroken `min-w-0` responsive grid discipline down to `390px` viewports.
