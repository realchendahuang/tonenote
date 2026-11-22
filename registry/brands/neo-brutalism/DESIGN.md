# DESIGN.md — Neo-Brutalism / Raw High-Contrast (`TN-BRAND-011`)

> A clean-room architectural specification for **Neo-Brutalism** — uniting raw print-zine honesty, `2px–3px` solid ink borders, zero-blur offset drop shadows, vivid flat pop-art surfaces, and unmistakable physical press-into-shadow mechanics.

---

## 1. Visual Manifesto: Zero Blur, Zero Apology, Maximum Clarity

Modern Neo-Brutalism rejects glossy SaaS sameness, cloudy diffused shadows, and timid pastel gradients. Instead, it treats the browser viewport like a **risograph-printed indie zine and physical stamp desk**:

1. **Thick Structural Ink Lines**: Every card, button, badge, input, and progress bar is framed in solid **`2px–3px solid #111111`** (Light) or **`#f5f5f0`** (Dark). Hierarchy comes from border thickness, solid color blocks, and offset shadow depth — never translucent glass or subtle 1px gray hairlines.
2. **Zero-Blur Hard Offset Shadows**: Shadow blur radius is strictly **`0px`** (`2px 2px 0`, `4px 4px 0`, `6px 6px 0`, `8px 8px 0`). The shadow represents physical block elevation stamped directly behind the element.
3. **High-Contrast Legibility Discipline**: Loud does **not** mean unreadable. Every vivid flat color block (`#ffde00`, `#00d9ff`, `#ff5c5c`, `#7bf1a8`, `#a78bfa`) pairs strictly with **`#111111` black ink (`--brt-on-pop`)** in *both* Light and Dark modes — achieving `12:1–16:1` WCAG AAA contrast and preventing unreadable white-on-yellow mistakes.

---

## 2. Exact Color Architecture (Newsprint Light & Comic Charcoal Dark)

| Role | Light Mode | Dark Mode | Usage |
| :--- | :--- | :--- | :--- |
| **Canvas Substrate** | `#fffdf5` (Warm Newsprint Cream) | `#141413` (Deep Comic Charcoal) | Full-page canvas, subtle dot-grid backgrounds |
| **Card Surface** | `#ffffff` (`--brt-surface`) | `#1e1e1b` (`--brt-surface`) | Editorial blocks, Kanban cards, forms, billing ledgers |
| **Secondary Paper** | `#f4efe1` (`--brt-surface-alt`) | `#282824` (`--brt-surface-alt`) | Recessed column tracks, code readouts, table headers |
| **Ink Frame & Shadow** | `#111111` (`--brt-border-ink`) | `#f5f5f0` (`--brt-border-ink`) | `2px–3px` structural borders + zero-blur hard shadows |
| **Acid Yellow** | `#ffde00` (`--brt-yellow`) | `#ffde00` (`--brt-yellow`) | Primary CTA buttons, featured pricing card, active highlights |
| **Electric Cyan** | `#00d9ff` (`--brt-cyan`) | `#00d9ff` (`--brt-cyan`) | Secondary triggers, focus rings, launch badges, active tags |
| **Hot Coral** | `#ff5c5c` (`--brt-coral`) | `#ff5c5c` (`--brt-coral`) | P0 blockers, urgent alert stamps, bold manifesto accents |
| **Mint Lime** | `#7bf1a8` (`--brt-mint`) | `#7bf1a8` (`--brt-mint`) | Shipped status, PAID invoice stamps, positive upvote bursts |
| **Royal Violet** | `#a78bfa` (`--brt-violet`) | `#b69cff` (`--brt-violet`) | Maker replies, creative tool accents, secondary badges |

---

## 3. Physical Press-Into-Shadow Mechanics (The Signature Feel)

A Neo-Brutalist button does **not** softly fade or float upward on hover. It behaves like a **physical mechanical keycap resting over a solid shadow block**:

- **Resting State**: `box-shadow: 4px 4px 0 var(--brt-border-ink); transform: translate(0, 0);`
- **Hover Pre-Press**: `transform: translate(2px, 2px); box-shadow: 2px 2px 0 var(--brt-border-ink);` — the button physically descends halfway into its shadow!
- **Active Bottom-Out**: `transform: translate(4px, 4px); box-shadow: 0px 0px 0 var(--brt-border-ink);` — the control hits the desk flush, eliminating the offset shadow completely in `75ms`.
- Large featured cards (`.brt-pressable-lg`) scale the exact same physics to `6px → 4px → 0px`.

---

## 4. Typography & CJK Brutalist Discipline

- **Poster Display**: `"Syne", "Space Grotesk", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif` — bold `700–900` weights, tight line-height (`1.04–1.18`), punchy letter-spacing (`-0.03em` on Latin, balanced crisp sans on CJK).
- **UI Body**: `"Space Grotesk", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif` — geometric character with crisp `500–700` legibility.
- **Zine Stamp Mono**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — uppercase badges (`ISSUE #09`, `P0 BLOCKER`, `$19/MO`), tabular metrics, and invoice IDs.
- **Zero Songti Rule**: Never emit bare `serif` on Chinese headlines or body copy. Heavy `700`/`900` `Noto Sans SC` / `PingFang SC` carries the raw poster-print authority across CJK.

---

## 5. Chunky `2.25px` Iconography & Zero-Ease Motion

- **Iconography (`BrtIcon` over `lucide-react`)**: Standard `2.25px` stroke width (`2.4px` at `14px` sticker tags) matches `2.5px` container borders so icons never look spindly beside thick frames.
- **Zine Spot Stickers (`BrtSticker`)**: Clean-room flat-fill SVG stamps (`starburst`, `bolt`, `megaphone`, `floppy`, `cursor`, `barcode`) using `2.5px` strokes and optional `-3deg`/`+3deg` playful sticker tilt.
- **Motion Signature**:
  - Snappy mechanical translation: `75ms–95ms cubic-bezier(0.2, 0, 0, 1)` (`--brt-ease-snap`).
  - Ink stamp entrance: `140ms steps(3, end)` (`--brt-ease-step`) for authentic print-frame punch.
  - Continuous manifesto ticker: smooth `linear` marquee inside strictly `overflow-hidden` tracks (zero page overflow!).

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** add `blur > 0px` (`box-shadow: 0 8px 24px rgba(...)`) anywhere in the system.
- **DO NOT** place white `#ffffff` text on Acid Yellow `#ffde00`, Mint Lime `#7bf1a8`, or Electric Cyan `#00d9ff` — always enforce `#111111` (`--brt-on-pop`).
- **DO NOT** let rotated stickers or marquee banners bleed past viewport boundaries (`0px` horizontal overflow at `390px` mobile width).
- **DO NOT** drown every paragraph in competing neon colors — anchor **65–75%** of the screen in calm newsprint `#fffdf5` / charcoal `#141413` and white/dark cards so Acid Yellow, Cyan, Coral, and Mint hit with maximum graphic impact.
- **DO NOT** use soft glassmorphism (`backdrop-filter: blur`) or rubbery spring overshoot.
