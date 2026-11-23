# DESIGN.md — LaTeX Academic Paper (`latex-academic`)

> Clean-room scholarly publishing & mathematical typesetting design system rooted in **Donald Knuth's TeX and Computer Modern heritage, AMS-LaTeX theorem-proof structures, booktabs typographic rules, and semantic `latex-css` web monographs** — crafted for bilingual (`zh` / `en`) scientific journals, preprint archives, and interactive proof readers.

---

## 1. Aesthetic Doctrine: Mathematical Authority Without Ornament

LaTeX Academic Paper treats the viewport as an **archival rag-paper mathematical monograph** (_Annals of Formal Computation_). Authority is earned purely through typographic precision, structural hierarchy, and quiet restraint: **centered title, author, and abstract blocks**, **booktabs `1.5px` / `0.75px` rules**, **numbered `Theorem 1.1` / `Lemma` / `Definition` environments**, **flush-right equation numbers `(1.1)`**, **clickable hyperref `[1]` citations**, and a **flush-right Halmos QED tombstone `□`**.

### Non-Negotiable Typesetting Laws

1. **Centered Title / Author / Abstract Frontmatter**: Every monograph opens with a centered serif title, author roster with institutional affiliations in muted roman, publication date / DOI stamp in monospace, and a narrower indented **Abstract** inset framed by crisp horizontal rules.
2. **Structured Mathematical Environments (`Theorem`, `Lemma`, `Definition`, `Proof □`)**:
   - **Theorems & Lemmas** render their body prose in scholarly italic (`STIX Two Text`), anchored by a bold upright header (`Theorem 1.1 (Spectral Gap).`) and a crisp `2px` vertical left rule (`--ltx-theorem-accent` or `--ltx-lemma-accent`).
   - **Definitions** render in upright roman with a subtle pine accent (`--ltx-definition-accent`) to distinguish axiomatic terminology from proved claims.
   - **Proofs** open with an italic _Proof._ lead-in, allow step-by-step expansion for long derivations, and always conclude with a flush-right Halmos QED box `□` (`--ltx-qed`).
3. **Flush-Right Numbered Display Equations `(1.1)`**: Display equations sit centered in `--ltx-font-math` with semantic fraction bars, summation limits, and integral glyphs, paired with a tabular monospace tag `(1.1)` aligned cleanly to the right margin. On narrow `390px` viewports, only the inner formula row scrolls horizontally (`overflow-x-auto`) while the equation number remains legible.
4. **Interactive Hyperref `[1]` Citations & Two-Column Journal Toggle**: Inline bracketed citations render in academic cobalt (`--ltx-cobalt`) and jump directly to their numbered bibliography entry, triggering a subtle `ltx-cite-flash` wash. Readers can toggle between **Single-Column Preprint** (`1-col`, optimal for dense derivations) and **Two-Column Journal** (`.ltx-twocol`, classic IEEE/AMS proceedings flow at `>= 768px`, gracefully collapsing to one column on mobile).

---

## 2. Dual-Mode Color & WCAG AA Contrast Matrix

Every foreground/background pairing in both Crisp Rag Manuscript (`:root`) and Nocturne Seminar Desk (`.dark`) exceeds **>= 5.4:1 WCAG AA** contrast (well above the 4.5:1 requirement for body prose and 3.0:1 for large display titles).

| Token                     | `:root` (Light Manuscript — Default) | `.dark` (Dark Manuscript)   | Verified Contrast   | Scholarly Role                          |
| :------------------------ | :----------------------------------- | :-------------------------- | :------------------ | :-------------------------------------- |
| `--ltx-bg`                | `#ffffff` (Rag Paper)                | `#121316` (Nocturne Folio)  | Canvas base         | Primary manuscript background           |
| `--ltx-bg-paper`          | `#fcfcfb` (Proof Sheet)              | `#17191d` (Desk Sheet)      | Subtle inset        | Framed monograph & abstract sheet       |
| `--ltx-bg-surface`        | `#f6f7f9` (Callout Tint)             | `#1b1d23` (Slate Inset)     | Elevated base       | Theorem boxes, toolbars, archive rows   |
| `--ltx-bg-elevated`       | `#ffffff` (Card Sheet)               | `#22252d` (Drawer Slate)    | Focused panel       | Citation footnote drawer & form card    |
| `--ltx-bg-code`           | `#f3f4f6` (Listing Gray)             | `#16181d` (Listing Dark)    | Code block          | TeX macro & BibTeX code listings        |
| `--ltx-ink`               | `#0d0d0d` (Pure Carbon)              | `#e9ebf0` (Chalk Rag)       | `19.4:1` / `15.6:1` | Titles, equations, primary headings     |
| `--ltx-ink-secondary`     | `#2a2c32` (Proof Graphite)           | `#c6cbd6` (Silver Ink)      | `14.0:1` / `11.4:1` | Body paragraphs & proof derivations     |
| `--ltx-ink-muted`         | `#525660` (Folio Gray)               | `#969eae` (Slate Mist)      | `7.4:1` / `6.8:1`   | Running headers, dates, DOI labels      |
| `--ltx-cobalt`            | `#1a4b8c` (Hyperref Cobalt)          | `#7ab3ff` (Luminous Cobalt) | `8.7:1` / `8.7:1`   | Citations `[1]`, internal refs, buttons |
| `--ltx-crimson`           | `#9b1c1c` (Errata Crimson)           | `#f87171` (Proof Alert Red) | `7.8:1` / `6.9:1`   | Validation errors, errata notices       |
| `--ltx-definition-accent` | `#166534` (Axiom Pine)               | `#6ee7a8` (Axiom Sage)      | `7.1:1` / `11.7:1`  | Definition callouts & verified badges   |
| `--ltx-rule-strong`       | `#1a1c20` (Heavy Rule)               | `#c9ceda` (Chalk Rule)      | `>= 10:1`           | Booktabs `\toprule` & `\bottomrule`     |

---

## 3. Typographic Hierarchy: Computer Modern Spirit × Bilingual CJK

- **Primary Serif & Display (`--ltx-font-serif`, `--ltx-font-display`)**: `"STIX Two Text", "EB Garamond", "Noto Serif SC", "Songti SC", Georgia, serif`. STIX Two Text delivers the sharp terminals, balanced x-height, and mathematical crispness of Computer Modern while keeping digital screens razor-sharp; `Noto Serif SC` ensures Chinese mathematical monographs share the exact same print gravity.
- **Mathematical Notation (`--ltx-font-math`)**: `"STIX Two Text", "Cambria Math", "EB Garamond", "Times New Roman", serif` — italicizes variable glyphs (_x_, _n_, _λ_), keeps standard operators (`lim`, `sup`, `det`, `log`) upright, and separates subscripts/superscripts cleanly.
- **TeX & BibTeX Monospace (`--ltx-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` with `tabular-nums` — reserved strictly for equation tags `(1.1)`, citation brackets `[1]`, BibTeX entries, ISSN/DOI identifiers, and TeX control sequences (`\begin{theorem}`).
- **Small Caps & Running Folios (`.ltx-smallcaps`)**: Applied to `ABSTRACT`, journal running headers (_Annals of Formal Computation · Vol. 42_), and section labels.

---

## 4. `1.45px` Scientific Engraving Iconography & Mathematical Diagrams

- **Icon Calibration (`LatexIcon`)**: `lucide-react` calibrated to `1.45px` stroke width (`1.55px` at `13px`, `1.45px` at `15px–17px`, `1.35px` at `20px`) so icons echo copperplate geometric diagrams and booktabs hairlines without competing with serif text.
- **Bespoke Emblems & Figures**: `LatexSealMark` renders a clean-room geometric monograph colophon (concentric double-rule compass emblem with an inscribed serif `∑` / `T` motif); display equations and convergence diagrams use clean semantic HTML/SVG math markup with crisp fraction rules and coordinate axes.

---

## 5. Restrained Motion Grammar & Anti-Slop Redlines

| Token             | Value                                  | Purpose                                                              |
| :---------------- | :------------------------------------- | :------------------------------------------------------------------- |
| `--ltx-dur-ink`   | `140ms cubic-bezier(0.22, 1, 0.36, 1)` | Link underlines, citation hovers, tab switches, focus borders        |
| `--ltx-dur-ref`   | `220ms cubic-bezier(0.22, 1, 0.36, 1)` | Theme transitions & citation drawer focus shifts                     |
| `--ltx-dur-proof` | `280ms cubic-bezier(0.22, 1, 0.36, 1)` | Proof step unfolding (`ltx-proof-unfold`, `4px` settle, zero bounce) |

### Anti-Slop Redlines

- **No SaaS Chrome**: Never add glossy drop shadows, pastel pill clouds, marketing hero gradients, or emoji bullet points. Academic authority lives in crisp hairlines (`--ltx-rule`), white space, and typographic proportion.
- **No Unchecked Contrast**: Never use raw default browser `#0000ee` blue on dark mode or faint `#999999` footnotes on white paper — always reference `--ltx-cobalt`, `--ltx-ink-muted`, and `--ltx-crimson`.
- **No Overflow on 390px**: Every grid container child carries `min-w-0`, every wide display equation scrolls cleanly within its formula track, and `.ltx-twocol` stays single-column below `768px`.
