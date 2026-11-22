# Luxury Print Editorial — AI Coding Skill (`luxury-editorial`)

Use this skill when designing **museum-grade editorial publications, architectural quarterlies, luxury maison lookbooks, long-form monographs, and private patron salons** grounded in print broadsheet discipline.

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Broadsheet double-rule masthead laws, `0px`–`2px` razor corners, zero-shadow doctrine, Archival Warm Ivory (`#faf8f4`) / Velvet Noir (`#0d0d0c`) tokens, Champagne Gold (`#a88950`) & Bordeaux (`#7a1f2b`) restraint, high-contrast Latin serif + crisp modern CJK sans pairing, `1.25px` hairline icons, and `520ms` slow velvet motion.
2. `tokens.css` — All `--lux-*` light/dark variables (`:root` + `.dark`), `.lux-double-rule-top`, `.lux-multicolumn`, `.lux-dropcap-letter`, `.lux-smallcaps`, `.lux-velvet-fade`, and prefixed `@keyframes lux-*`.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Double-rule mastheads, serif scale & drop caps, engraved plates, `1.25px` hairline icons, slow velvet motion | `primitives.tsx` | `<LuxuryDoubleRule>`, `<LuxuryDropCap>`, `<LuxuryPullQuote>`, `<LuxuryEditorialPlate>`, `<LuxuryButton>`, `<LuxuryRuleToggle>`, `<LuxuryIcon>` (`1.25px`), Slow Velvet Motion Lab |
| Fashion / architecture quarterly cover, editorial landing hero | `examples/landing.tsx` | Broadsheet double-rule masthead with interactive issue switcher, `64px+` vertical silence hero, drop-cap lead, 3-column hairline dispatches, salon calendar |
| Curated maison lookbook, exhibition catalog, collector archive | `examples/workspace.tsx` | Interactive issue index rail, multi-category collection grid with vertical hairlines, private folio bookmark drawer, provenance specimen inspector |
| Long-form feature essay, literary journal, critical monograph | `examples/content-or-chat.tsx` | Drop-cap essay opening, double-rule pull-quotes, interactive clickable footnote margin rail (`[1]–[4]`), broadsheet 2-column / classic single-column reading toggle |
| Private patron auth, print subscription & colophon settings | `examples/auth-and-settings.tsx` | Hairline-underline salon sign-in, collector hardcover/broadsheet tier selector, archival packaging toggles, live colophon certificate preview |

---

## Step 3: Non-Negotiable Luxury Editorial Execution Rules

1. **Anchor Every Page with a Broadsheet Double-Rule Masthead**: Pair a `3px solid` rule over a `1px solid` hairline (`<LuxuryDoubleRule>`) with tracked small-caps volume/issue metadata.
2. **Enforce Razor `0px`–`2px` Geometry & Zero Drop Shadows**: Separate columns and cards exclusively via `1px` hairlines (`--lux-rule-subtle`), `column-rule`, and tonal paper contrast — never `shadow-*` or rounded bubbles.
3. **Keep CJK Crisp & Modern**: Combine `Cormorant Garamond` / `Playfair Display` strictly with `"PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` so Chinese headlines and prose remain razor-crisp without legacy CJK serif fallbacks.
4. **Restrain Champagne Gold & Bordeaux**: Let Ivory + Obsidian (or Velvet Noir + Bone) occupy >92% of the layout; reserve `--lux-gold` / `--lux-bordeaux` for seals, active indicators, and quiet editorial punctuation.
5. **Honor Slow Velvet Motion (`520ms cubic-bezier(0.22, 1, 0.36, 1)`)**: Keep icon strokes at `1.25px` and animations calm, unhurried, and zero-bounce.
