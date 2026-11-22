# Neo-Oriental Zen / Song Dynasty Minimalism & Wabi-Sabi — AI Coding Skill (`neo-oriental`)

Use this skill when designing quiet, contemplative East-Asian editorial interfaces inspired by **Song Dynasty ceramic minimalism, Xuan paper warmth, square cinnabar chop seals, window-lattice hairlines, and wabi-sabi restraint**.

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Xuan Paper (`#f4f1ea`) vs Inkstone (`#131412`) polarity, mineral pigment restraint (Celadon `#63827a`, Cinnabar `#b5382a`, Muted Gold `#b29152`), CJK font-safety rules (zero legacy Songti), and Anti-Slop redlines.
2. `tokens.css` — All `--zen-*` variables across `:root` and `.dark`, `.zen-paper`, `.zen-lattice-frame`, `.zen-vertical-rail`, `.zen-seal-yang` / `.zen-seal-yin`, `.zen-quote-wash`, and `560ms cubic-bezier(0.22, 1, 0.36, 1)` ink-breath motion tokens.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Cinnabar seals, lattice frames, vertical rails, mineral palette, 1.25px icons, motion lab | `primitives.tsx` | `<ZenCinnabarSeal relief="yang"\|"yin">`, `<ZenLatticeFrame>`, `<ZenVerticalIndexRail>`, `<ZenActionButton>`, `<ZenIcon>` (`1.25px`), 6 `<ZenSpecimenGlyph>` SVGs, interactive Seal Maker & Ink-Breath Motion Lab |
| Tea house / architecture / vessel exhibition hero | `examples/landing.tsx` | Asymmetric Xuan paper exhibition hero, desktop vertical index rail (`壹·贰·叁`), live seasonal palette switcher (春茗 Celadon / 秋山 Ochre / 寒墨 Ink), Cinnabar Seal anchor, and 3-vessel gallery strip |
| Curator archive, catalog ledger, tasting & provenance notes | `examples/workspace.tsx` | Hairline 3-column ceramic & incense archive with category index, kiln provenance sheet with Cinnabar authentication stamp, interactive sensory balance meters, and live curator note composer |
| Monograph reader, long-form essay, cultural journal | `examples/content-or-chat.tsx` | Wide-margin reader with Ambient Reading Pace toggle (`Calm` / `Study` / `Meditate`), chapter rail, margin Cinnabar seals, ink-wash quote blocks, and clickable marginalia footnotes |
| Member invitation pass, print & packaging spec settings | `examples/auth-and-settings.tsx` | Live embossed salon invitation pass with custom courtesy name & 2-char chop seal verification, paired with interactive paper GSM, ink density, seal relief, and layout craft controls |

---

## Step 3: Non-Negotiable Execution Rules

1. **Preserve Negative Space (留白)**: Give headings, margins, and framed vessels generous breathing room (`p-5` to `p-8`, crisp `1px` dividers instead of heavy shadows).
2. **Use Cinnabar Seals with Restraint**: One authentic `<ZenCinnabarSeal>` (Yang relief or Yin intaglio) anchors an entire section or document—never spam red buttons across every card.
3. **Font Safety on CJK**: Pair `Cormorant Garamond` with `"PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`; never fall back to stiff legacy Songti on UI copy.
4. **Responsive Vertical Rails**: Use `.zen-vertical-rail` (`writing-mode: vertical-rl` at `md:` and above) so mobile (`390px`) stays horizontal with strictly `0px` horizontal overflow, and place `min-w-0` on every grid child.
5. **Slow Ink-Breath Motion Only**: Apply `560ms cubic-bezier(0.22, 1, 0.36, 1)` for reveals and `360ms` for seal impressions; never use bouncy spring curves.
