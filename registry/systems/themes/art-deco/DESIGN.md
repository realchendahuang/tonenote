# DESIGN.md — Art Deco Luxury / 1920s Geometric Grandeur (`TN-THEME-014`)

> A clean-room architectural design specification for **Art Deco Luxury (`art-deco`)** — translating 1925 Parisian decorative metalwork, Chrysler Building ziggurat symmetry, sunburst geometry, brushed champagne gold foil, and stately curtain-reveal motion into ultra-legible contemporary luxury digital craft.

---

## 1. Visual Manifesto: Architectural Symmetry, Gilded Restraint, Timeless Poise

Authentic **Art Deco** is neither medieval clutter nor generic "dark mode with random yellow borders." Its enduring authority comes from strict geometric discipline derived from 1920s skyscrapers, ocean liners, and haute horlogerie salons:

1. **Bilateral Symmetry & Centered Marquee Hierarchy**: Major hero banners, chapter dividers, and keycard crests align along a composed central axis framed by hairline diamond dividers (`——— ◇ ◆ ◇ ———`) and wide-tracked uppercase metadata (`letter-spacing: 0.22em`).
2. **Double-Line Stepped & Chamfered Ornamental Frames**: Never use generic pill corners (`rounded-full`) on architectural panels. Every significant container employs either a **Double-Line Stepped Ziggurat Frame** (outer gold rule + inset double hairline + stepped corner brackets) or a **45° Chamfered Octagonal Plaque** (`.dco-chamfer`).
3. **Sunburst Radial Geometry**: Radiating fan rays and concentric Chrysler arches (`<DcoSunburst />`) sit softly behind marquee headers at calibrated opacity (`0.13–0.15`), establishing monumental depth without interfering with text contrast.
4. **Composed Stately Motion**: Luxury never rushes or bounces. Panels unfold via **Stately Curtain Reveals** (`480ms cubic-bezier(0.25, 0.8, 0.25, 1)`) while metallic surfaces shift gently across a brushed gold gradient.

---

## 2. Exact Color Architecture (Midnight Salon Dark & Grand Ballroom Light)

Dark Mode is the signature default (`defaultMode: "dark"`), while Light Mode transforms the experience into a sun-drenched **Grand Ballroom Cream** salon with strictly WCAG AA+ Burnished Antique Gold:

| Role                      | Dark Mode (Default — Midnight Salon)          | Light Mode (Grand Ballroom)                          | Usage & WCAG Contrast                                    |
| :------------------------ | :-------------------------------------------- | :--------------------------------------------------- | :------------------------------------------------------- |
| **Canvas Ground**         | `#0d0f12` (Midnight Onyx)                     | `#f6f1e4` (Grand Ballroom Cream)                     | Full-page backdrop with subtle radial emerald glaze      |
| **Architectural Emerald** | `#09221d` (Chrysler Emerald)                  | `#09221d` (Prestige Feature) / `#e3ece7` (Soft Tint) | Signature salon headers, keycards, prestige plaques      |
| **Card Surface**          | `#141b1a` (Velvet Slate)                      | `#fbf8f0` (Alabaster Ivory)                          | Framed editorial cards, reservation ledgers, auth panels |
| **Recessed Surface**      | `#1a2422` (`--dco-surface-alt`)               | `#ebe2ce` (Warm Limestone)                           | Input wells, nested itinerary strips, spec matrices      |
| **Primary Text**          | `#f4eedd` (Pearl Ivory · `16.4:1`)            | `#121413` (Obsidian Ink · `16.8:1`)                  | Headings, primary copy, active numerals                  |
| **Secondary Text**        | `#cfc6b2` (`11.2:1`)                          | `#393c38` (`9.8:1`)                                  | Prose paragraphs, concierge descriptions                 |
| **Muted Metadata**        | `#9e9684` (`6.3:1`)                           | `#5a5547` (`6.4:1`)                                  | Captions, table labels, timestamps                       |
| **Structural Gold**       | `#d4af37` (Brushed Champagne Gold)            | `#9a731c` (Burnished Antique Gold)                   | Double-line stepped borders, sunburst rays, emblems      |
| **Small Gold Text**       | `#e8c968` (`--dco-gold-ink`, `11.5:1 AAA`)    | `#7a580e` (`--dco-gold-ink`, `5.8:1 AA+`)            | Wide-tracked `0.22em` metadata, badges, accent links     |
| **Gold Foil Surface**     | `--dco-foil-gradient` (`#b68e22` → `#f3d98b`) | `--dco-foil-gradient` (`#c8a035` → `#f1d88a`)        | Primary chamfered buttons & gilded plaque fills          |
| **Ink on Gold Foil**      | `#0d0f12` (`--dco-on-gold`, `8.9:1 AAA`)      | `#121413` (`--dco-on-gold`, `9.1:1 AAA`)             | High-contrast text locked onto brushed gold fills        |

---

## 3. Typography & Zero-Songti CJK Discipline

- **Marquee Display**: `"Cinzel", "Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif` — engraved Roman capitals for Latin salon titles (`MAISON AURELIA · 1928`) paired seamlessly with refined `PingFang SC` / `Noto Sans SC` for Chinese headings (**zero bare `serif` / zero Songti!**).
- **Refined UI Body**: `"Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif` — clean geometric elegance at `14px–15px` (`line-height: 1.72` on bilingual prose).
- **Horology & Ledger Mono**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — `tabular-nums` for caliber references (`CAL. 1928-A`), suite numbers (`SUITE 4208`), vintage years, and private passcodes.
- **Wide-Tracked Metadata (`.dco-meta`)**: Strictly `letter-spacing: 0.22em; text-transform: uppercase;` on small `10px–11px` eyebrow tags and chapter markers.

---

## 4. `1.25px` Geometric Diamond Iconography & Stately Motion

- **Iconography (`DcoIcon` over `lucide-react`)**: Precision `1.25px` hairline stroke (`1.35px` at `14px`) harmonized with fine double-line gold moldings and watch-dial indices.
- **Sunburst Emblem Kit (`DcoEmblem`)**: Six clean-room architectural crests (`sunburst`, `spire`, `fan-arch`, `diamond-crest`, `tourbillon`, `salon-key`) constructed with pure bilateral SVG vector symmetry.
- **Motion System**:
  - Stately Curtain Reveal (`--dco-ease-curtain`): `480ms cubic-bezier(0.25, 0.8, 0.25, 1)` — smooth horizontal clip-path & vertical poise when entering tabs, suites, or monograph chapters.
  - Gilded Sheen (`--dco-ease-gild`): `720ms cubic-bezier(0.33, 1, 0.68, 1)` — subtle brushed metallic specular glide across chamfered gold buttons on hover.
  - Crown Detent (`--dco-dur-detent`): `240ms` crisp linear-decelerating settle for diamond toggle switches.

---

## 5. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** set bright champagne yellow `#d4af37` or `#f3d98b` as small text on Light Cream `#f6f1e4` (fails WCAG contrast!) — always use `--dco-gold-ink` (`#7a580e`) for small light-mode gold labels and `#121413` Obsidian Ink on solid gold buttons.
- **DO NOT** use bubbly pill buttons (`rounded-full`) or playful spring bounce animations — use `45°` chamfered plaques (`.dco-chamfer-sm`) and composed `480ms` deceleration.
- **DO NOT** emit bare `serif` on Chinese headlines (prevents jarring Songti fallback) — keep `Cinzel` followed immediately by `"Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", sans-serif`.
- **DO NOT** let sunburst SVG rays or double-line ornaments push mobile `390px` viewports into horizontal scroll — clip every ornamental backdrop inside `overflow-hidden` and put `min-w-0` on every grid child.
- **DO NOT** clutter every text row with metallic gradients — keep 75%+ of the viewport calm Velvet Slate / Chrysler Emerald / Ballroom Cream so gold foil accents feel rare and precious.
