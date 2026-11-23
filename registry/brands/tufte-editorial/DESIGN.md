# DESIGN.md — Tufte Editorial & Sidenote Press (`tufte-editorial`)

> Clean-room monograph and quantitative editorial design system rooted in **Edward Tufte's book typography, `tufte-css` asymmetric marginalia grids, warm archival rag paper, word-sized inline sparklines, and direct-labeled slopegraphs** — crafted for bilingual (`zh` / `en`) essays, research monographs, and publication desks under the fictional imprint _Folio Monograph_ (笺注辑刊).

---

## 1. Aesthetic Doctrine: High Data-Ink Ratio & Spatial Marginalia

Tufte Editorial treats the digital viewport as a **finely typeset quarto monograph**. Instead of trapping commentary in distant endnotes or wrapping every paragraph in bordered software cards, ideas unfold across an unhurried asymmetric page: a crisp **62% primary prose measure** paired with an open **38% right margin** reserved for numbered **sidenotes**, unnumbered **marginnotes**, figure captions, and small quantitative plates.

### Non-Negotiable Monograph Laws

1. **True Right-Margin Sidenotes & Marginnotes**: Commentary belongs right next to the sentence that invokes it. Desktop spreads render `.tft-sidenote-grid` (`minmax(0, 1.68fr) minmax(240px, 1fr)`), pairing crimson superscript numerals (`1`, `2`, `3`) directly with right-margin annotations. Below `1024px` (including `390px` mobile), sidenotes collapse gracefully into interactive inline disclosure blocks rather than overflowing horizontally.
2. **Maximum Data-Ink Ratio (Zero Chartjunk)**: Every pixel of ink in a graphic must represent information. Sparklines (`TufteSparkline`) sit inline at cap-height inside prose with a subtle interquartile normal band (`--tft-bg-band`) and a single terracotta crimson endpoint dot. Slopegraphs (`TufteSlopegraph`) compare two epochs directly via clean connecting lines and inline numeric labels — zero axis boxes, zero colored legend boxes, zero heavy gridlines.
3. **Warm Archival Rag Paper & Letterpress Restraint**: Light mode uses sun-warmed cream paper (`#fffff8`) rather than sterile `#ffffff` glare, paired with deep `#111111` ink and terracotta crimson (`#a00000`) sparingly reserved for marginalia indices, focal data points, and active rules. Dark mode honors late-night reading with warm charcoal rag (`#151513`) and linen ink (`#e8e6df`).
4. **Small-Caps Section Lead-Ins (`.tft-newthought`)**: Sections and essay movements open with small-caps lead-in phrases (`font-variant-caps: small-caps; letter-spacing: 0.06em`) instead of oversized pill badges or screaming uppercase banners.

---

## 2. Dual-Mode Rag Paper Color Architecture

Every text, marginalia, and data-ink pairing exceeds **>= 5.5:1 WCAG AA+** contrast across both Archival Rag Paper (`:root`) and Night Charcoal (`.dark`):

| Token                 | `:root` (Archival Paper — Default) | `.dark` (Night Study Charcoal) | Editorial Role                                  |
| :-------------------- | :--------------------------------- | :----------------------------- | :---------------------------------------------- |
| `--tft-bg`            | `#fffff8` (Warm Rag Paper)         | `#151513` (Charcoal Rag)       | Primary reading spread canvas                   |
| `--tft-bg-surface`    | `#f7f5eb` (Folio Endpaper)         | `#1d1d1a` (Night Endpaper)     | Index panels, colophon cards, toolbars          |
| `--tft-bg-elevated`   | `#ffffff` (Plate White)            | `#262521` (Lifted Charcoal)    | Focused inputs, active inspection plates        |
| `--tft-bg-well`       | `#efeadd` (Inset Gutter)           | `#1a1916` (Recessed Slate)     | Table headers, epigraph wells                   |
| `--tft-ink`           | `#111111` (Letterpress Black)      | `#e8e6df` (Warm Linen)         | Headings, primary prose (> 15.6:1)              |
| `--tft-ink-secondary` | `#2e2d29` (Graphite Ink)           | `#c9c5b9` (Muted Linen)        | Sidenotes, epigraphs, citations (> 10.2:1)      |
| `--tft-ink-muted`     | `#59564e` (Archival Pewter)        | `#a19c8f` (Stone Gray)         | Running heads, edition codes (> 5.5:1)          |
| `--tft-rule`          | `#dedad0` (Hairline Rule)          | `#34332d` (Dark Rule)          | Section & table row dividers                    |
| `--tft-rule-strong`   | `#b4afa1` (Press Rule)             | `#58554b` (Strong Rule)        | Double title rules, form borders                |
| `--tft-crimson`       | `#a00000` (Terracotta Crimson)     | `#d9534f` (Warm Terracotta)    | Sparkline endpoint dots, active rules, errors   |
| `--tft-crimson-text`  | `#960000` (Deep Crimson Ink)       | `#f0807c` (Coral Rag Ink)      | Superscript numerals, alerts, links (> 5.6:1)   |
| `--tft-crimson-fill`  | `#8f1414` (Seal Crimson)           | `#c94440` (Press Crimson)      | Primary editorial CTA fill (`--tft-on-crimson`) |
| `--tft-slate`         | `#2c4c5e` (Iron-Gall Blue)         | `#89b7cf` (Chalk Slate)        | Comparative slopegraph & secondary data-ink     |
| `--tft-ochre`         | `#7d5014` (Raw Umber)              | `#dfb06a` (Warm Ochre)         | Archival edition tags & third data series       |
| `--tft-sage`          | `#2d5a42` (Botanical Sage)         | `#7ec29b` (Moss Ink)           | Verified plate & positive delta annotations     |

---

## 3. Book Typography & Bilingual Scholarly Pairing

- **Primary Book Serif (`--tft-font-serif`)**: `"Newsreader", "Cormorant Garamond", Georgia, "Noto Serif SC", "Songti SC", serif` — optical-size serif engineered for prolonged reading at `17px–19px` with generous `1.75–1.82` leading, harmonized with `Noto Serif SC` for bilingual Chinese monographs.
- **Half-Title & Epigraph Display (`--tft-font-display`)**: `"Cormorant Garamond", "Newsreader", Georgia, "Noto Serif SC", serif` — italic epigraphs and large unbolded chapter titles (`font-weight: 500`, zero heavy black-weight shoutiness).
- **Marginalia & Tabular Figures (`--tft-font-mono`)**: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace` with `font-variant-numeric: tabular-nums` — aligns sparkline ranges, slopegraph figures, plate numbers (`PL. IV`), and ISBN colophons cleanly.

---

## 4. `1.35px` Engraved Iconography & Clean-Room Quantitative Plates

- **Icon Calibration (`TufteIcon`)**: Wraps `lucide-react` at a fine `1.35px` copperplate stroke (`1.45px` at `13px`, `1.35px` at `15px–17px`, `1.25px` at `20px`) so icons never feel heavier than surrounding serif text.
- **Word-Sized Sparklines (`TufteSparkline`)**: Compact inline SVGs embedding time-series trends directly inside narrative prose, featuring a subtle interquartile band (`--tft-bg-band`), crisp `1.25px` data line, terracotta crimson end-point marker, and aligned final figure.
- **Direct-Labeled Slopegraphs (`TufteSlopegraph`)**: Two-column comparison charts connecting baseline and contemporary epochs with interactive hover/click focus — emphasizing rank shifts and rates of change using minimal ink.

---

## 5. Quiet Folio Motion & Anti-Slop Redlines

| Token                | Value                                  | Purpose                                                      |
| :------------------- | :------------------------------------- | :----------------------------------------------------------- |
| `--tft-dur-ink`      | `140ms cubic-bezier(0.22, 1, 0.36, 1)` | Editorial underline hover, tab switches, input focus         |
| `--tft-dur-sidenote` | `220ms cubic-bezier(0.22, 1, 0.36, 1)` | Sidenote focus highlight & mobile disclosure reveal          |
| `--tft-dur-folio`    | `340ms cubic-bezier(0.22, 1, 0.36, 1)` | Essay plate & slopegraph gentle vertical settle (`4px -> 0`) |

- **Anti-Slop Redlines**: Never trap prose inside elevated drop-shadow cards; never use neon gradients or loud pill CTAs in editorial margins; never add grid-caged charts with external legend boxes when direct labels suffice; always preserve `min-w-0` inside `.tft-sidenote-grid` so `390px` viewports stay completely overflow-free.
