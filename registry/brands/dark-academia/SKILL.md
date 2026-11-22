# Dark Academia / Scholarly Archive — AI Coding Skill (`dark-academia`)

Use this skill when building **heritage university library portals, rare manuscript catalogs, annotated academic reading rooms, scholarly archives, and literary fellowship spaces** with authentic Dark Academia craft.

---

## Step 1: Read the Foundation First (Mandatory)

1. `DESIGN.md` — Oxford Espresso (`#16120f`) / Walnut Study (`#211b16`) / Hunter Pine (`#1b3022`) / Aged Parchment (`#ece2ce`) / Antique Brass (`#c9a25e`) Dark Mode palette, Vellum Library (`#f4ede0`) / Deep Oxblood (`#7a2323`) / Burnished Brass (`#7a5a18`) AA-calibrated Light Mode palette, Library Index Card Catalog rules, Roman numeral indices, classical Latin serif + modern CJK sans pairing, and candlelight folio motion.
2. `tokens.css` — All `--aca-*` light/dark tokens (`:root` + `.dark` with `color-scheme: dark`), `.aca-ruled-card`, `.aca-pine-panel`, `.aca-folio-frame`, `.aca-serif`, `.aca-smallcaps`, and `@keyframes aca-*`.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Ruled library index cards, Roman numeral tabs, brass buttons, copperplate plates, footnote badges, motion lab | `primitives.tsx` | `<AcademiaIndexCard>`, `<AcademiaOrnamentalRule>`, `<AcademiaRomanTabs>`, `<AcademiaButton>`, `<AcademiaBadge>`, `<AcademiaFolioPlate>`, `<AcademiaBrassToggle>`, `<AcademiaIcon>` (`1.4px`) |
| Collegiate library homepage, exhibition cover, lecture schedule | `examples/landing.tsx` | Roman numeral volume masthead, Hunter Pine heraldic crest banner, ruled index-card highlights (`MS. 408.B`), interactive seminar seat ledger |
| Searchable archive, card catalog cabinet, citation builder | `examples/workspace.tsx` | Filterable Library Index Card Catalog drawer with bottom rod-punch perforations, shelf call numbers, reading-room call-slip queue, and Chicago/MLA/BibTeX provenance inspector |
| Annotated scholarly treatise, reading room, marginalia notes | `examples/content-or-chat.tsx` | Illuminated drop cap, clickable superscript citations `[1]–[5]` synced with live Margin Footnotes rail, reading width toggle, and live commonplace marginalia composer |
| Archivist Fellow sign-in, study preferences, ex-libris card | `examples/auth-and-settings.tsx` | Fellow Reader's Ticket login ledger, study desk toggles (margin notes, Roman indexing, vault alerts), and live wax-seal Ex-Libris admission charter |

---

## Step 3: Non-Negotiable Execution Rules

1. **Preserve Library Index Card Craft**: Render catalog items with horizontal ink rulings (`.aca-ruled-card`), a crimson margin rule, tabular shelf codes (`MS. 408.B`), and the centered bottom rod-punch hole.
2. **Use Roman Numerals & Antique Brass Restraint**: Prefix major sections with `I · II · III` and `--aca-brass-text`, pairing Hunter Pine (`#1b3022`) and Deep Oxblood (`#7a2323`) strictly for institutional crests, wax seals, and rubric citations.
3. **Keep CJK Crisp (Zero Legacy CJK Serif)**: Always pair `Cormorant Garamond` / `EB Garamond` directly with `"PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` so Chinese prose and headings never fall back to stiff legacy CJK serif fonts.
4. **Enforce WCAG AA & Responsive Safety**: Maintain >= 4.5:1 text contrast in both Dark (`#16120f`) and Light (`#f4ede0`) modes, put `min-w-0` on every grid child, and use `inline-flex items-center gap-1.5` on every icon+text button or badge.
