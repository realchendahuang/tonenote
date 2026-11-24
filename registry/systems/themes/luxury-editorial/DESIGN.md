# DESIGN.md — Luxury Print Editorial & High-Fashion Broadsheet (`luxury-editorial`)

> Clean-room museum-grade editorial design system inspired by **European architectural quarterlies, high-fashion broadsheets, and bespoke collector monographs** — crafted for bilingual (`zh` / `en`) digital reading rooms, maison catalogs, and salon memberships.

---

## 1. Aesthetic Doctrine: Quiet Monumentality & Paper Ceremony

Luxury Print Editorial treats the viewport not as an application dashboard, but as an **archival cotton-rag broadsheet**. Authority comes from silence, proportion, and paper margin — never from loud color fills, glossy gradients, or floating drop shadows.

### Non-Negotiable Broadsheet Laws

1. **Double-Rule Broadsheet Masthead**: Every issue or primary section opens with the iconic print press double-rule (`3px solid` above a `1px solid` hairline separated by a crisp `3px–4px` channel), anchoring the page with the unmistakable gravitas of a fine-press quarterly.
2. **Razor Corners (`0px`–`2px`) & Zero Drop Shadows**: Containers, plates, inputs, buttons, and tabs stay strictly sharp (`0px`, or `2px` maximum on fine stationery fields). Never float panels with `box-shadow` or blur glass; depth is constructed exclusively through hairline borders, tonal ivory steps, and generous vertical whitespace (`64px+` between major chapters).
3. **Multi-Column Hairline Rhythm (`column-rule`)**: Editorial spreads separate dispatches and margin commentary with crisp `1px` vertical hairlines (`--lux-rule-subtle`), echoing broadsheet column gutters without boxed-card clutter.
4. **Classical Print Details**: Opening paragraphs carry **Drop Caps**, visual plates carry **italicized serif captions**, and long-form essays pair superscript reference numbers with a serene **Footnote Margin Rail**.

---

## 2. Archival Palette: Ivory, Obsidian, Champagne Gold & Bordeaux

Color discipline is the soul of editorial luxury: over 92% of the layout breathes in warm archival ivory and pure obsidian ink (or velvet noir and archival bone in Dark Mode). **Champagne Gold** and **Bordeaux** enter strictly as razor-restrained punctuation — like foil embossing or a wax ribbon on a monograph spine.

| Token                 | Light Mode (Archival Ivory)     | Dark Mode (Velvet Noir)     | Editorial Role                                         |
| :-------------------- | :------------------------------ | :-------------------------- | :----------------------------------------------------- |
| `--lux-bg`            | `#faf8f4` (Archival Warm Ivory) | `#0d0d0c` (Velvet Noir)     | Primary cotton-rag page canvas                         |
| `--lux-bg-surface`    | `#f2eee6` (Cotton Rag)          | `#151412` (Noir Surface)    | Recessed folio shelf / margin rail / plate mat         |
| `--lux-bg-elevated`   | `#ffffff` (Gallery Plate White) | `#1c1a17` (Archival Dark)   | Collector certificate / focused plate panel            |
| `--lux-ink`           | `#111111` (Pure Obsidian Ink)   | `#f4f1ea` (Archival Bone)   | Headlines, drop caps, primary rules (> 17:1)           |
| `--lux-ink-secondary` | `#383530` (Warm Charcoal)       | `#cdc7bc` (Parchment Gray)  | Long-form editorial essay prose (> 10.5:1)             |
| `--lux-ink-muted`     | `#6c6860` (Muted Ash)           | `#9a9488` (Warm Slate)      | Italic captions, kickers, metadata (> 4.7:1)           |
| `--lux-rule`          | `#111111`                       | `#f4f1ea`                   | Primary `3px` / `1px` masthead & chapter rules         |
| `--lux-rule-subtle`   | `#d6cfc2`                       | `#332f29`                   | Multi-column `column-rule` & hairline inputs           |
| `--lux-gold`          | `#a88950` (Champagne Gold)      | `#c9ab70` (Luminous Gold)   | Foil borders, salon dividers, ornamental rules         |
| `--lux-gold-text`     | `#7c6230` (Deep Gilt)           | `#d7be89` (Warm Gilt)       | WCAG AA+ small-caps labels & kicker text (> 5.4:1)     |
| `--lux-bordeaux`      | `#7a1f2b` (Bordeaux)            | `#9e2a3a` (Velvet Bordeaux) | Collector badges, edition seals, editorial accent CTA  |
| `--lux-bordeaux-text` | `#7a1f2b`                       | `#e47c88`                   | High-contrast inline citations & active footnote index |

---

## 3. High-Contrast Typographic Craft (Crisp Modern CJK)

- **Display & Pull-Quote Serif (`--lux-font-display`)**: `"Cormorant Garamond", "Playfair Display", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
  - Latin display titles unlock the razor-thin hairlines and dramatic thick-thin contrast of Garalde/Didone print typography (`weight 400–600`, tight `-0.02em` tracking, generous `1.04` line-height).
  - **CJK Purity Rule**: Chinese glyphs intentionally fall through to `"PingFang SC"` / `"Noto Sans SC"` in light-to-medium weights (`300–500`) with measured tracking (`0.04em`–`0.08em`), achieving gallery-grade modern clarity with **zero stiff legacy CJK serif** rendering.
- **Italicized Captions (`.lux-serif-italic`)**: Plate figures, provenance dates, and epigraphs sit in italic `Cormorant Garamond` / refined light CJK beneath a `1px` top hairline.
- **Tracked Small-Caps Kickers (`.lux-smallcaps`)**: `11px`, uppercase, `0.18em` letter-spacing — used for issue numbers (`ISSUE NO. 42`), section eyebrows (`ATELIER MONOGRAPH`), and folio page indices.
- **Generous Breathing Room**: Major editorial bands maintain `64px+` (`py-16` / `space-y-16`) vertical silence so every headline and plate feels framed inside a museum room.

---

## 4. Ultra-Fine `1.25px` Hairline Iconography & Engraved Plates

- **Icon Calibration (`LuxuryIcon`)**: `lucide-react` calibrated to `1.25px` stroke width (`1.35px` at `14px`, `1.25px` at `16–18px`, `1.15px` at `22px`). Heavy `2px` SaaS icons clash against high-contrast serif hairlines and are never used.
- **Active State Treatment**: Avoid colorful icon badges or soft rounded pill backgrounds. Active icons transition cleanly to `--lux-gold-text` or `--lux-bordeaux-text` paired with a fine `1px` underline rule.
- **Clean-Room Architectural & Couture Plates (`LuxuryEditorialPlate`)**: Six bespoke line-engraving SVG plates (_Travertine Colonnade_, _Silk Drapery_, _Marble Plinth_, _Spiral Stair_, _Botanical Study_, _Atelier Plan_) render razor-clean architectural proportions on cotton paper or velvet noir with zero copyrighted stock photography.

---

## 5. Slow Velvet Motion Signature

| Token                | Value                                  | Purpose                                                            |
| :------------------- | :------------------------------------- | :----------------------------------------------------------------- |
| `--lux-dur-hairline` | `240ms cubic-bezier(0.22, 1, 0.36, 1)` | Link underline extension, hairline border & ink transitions        |
| `--lux-dur-velvet`   | `520ms cubic-bezier(0.22, 1, 0.36, 1)` | Editorial headlines, dispatches, and footnote fade-in (`12px → 0`) |
| `--lux-dur-curtain`  | `680ms cubic-bezier(0.22, 1, 0.36, 1)` | Plate engraving reveal via gentle vertical `clip-path` lift        |
| `--lux-dur-folio`    | `820ms cubic-bezier(0.22, 1, 0.36, 1)` | Broadsheet masthead double-rule horizontal draw (`scaleX(0 → 1)`)  |

- All animations honor `prefers-reduced-motion: reduce`.
- **Restraint Law**: Never apply spring bounce, elastic overshoot, rapid jitter, or floating card hover-lift. Every transition settles like heavy 220gsm cotton paper resting onto stone.

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** use legacy CJK serif fonts for Chinese copy — always pair Latin display serifs with crisp modern `PingFang SC` / `Noto Sans SC`.
- **DO NOT** add rounded pills (`rounded-full`, `rounded-xl`), drop shadows (`shadow-md`, `shadow-lg`), or neon gradients — maintain strict `0px`–`2px` razor geometry.
- **DO NOT** flood the page with Champagne Gold or Bordeaux backgrounds — keep accents razor-restrained on rules, seals, active markers, and singular edition buttons.
- **DO NOT** compress vertical rhythm into cramped dashboard cards — protect `64px+` band spacing, multi-column `column-rule` dividers, and generous prose margins (`max-w-[64ch]`).
