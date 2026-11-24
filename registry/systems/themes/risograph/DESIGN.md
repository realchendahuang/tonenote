# DESIGN.md — Risograph Print / Halftone Overprint (`TN-THEME-013`)

> A clean-room aesthetic movement specification for **Risograph Print (`risograph`)** — capturing the analog warmth of uncoated recycled paper, vibrant soy-ink drum pigments, real 2-plate color overprint blending, deliberate mechanical misregistration (`0px–6px`), CSS halftone dot screens, and technical registration crop marks (`⊕`).

---

## 1. Visual Manifesto: Stencil-Duplicator Magic on Uncoated Paper

Unlike smooth digital CMYK or glossy UI gradients, a real **Risograph stencil duplicator** pushes translucent, soy-based spot inks one drum at a time through micro-perforated master stencils onto thirsty, uncoated paper. That physical process creates four unmistakable aesthetic signatures:

1. **Translucent Overprint Chemistry**: You never mix colors in a digital picker — you layer two separate ink drums. When **Fluorescent Pink `#ff48b0`** passes over **Risograph Cobalt `#0078bf`** on warm cream paper (`#f7f3e8`) using `mix-blend-mode: multiply`, the intersection automatically blooms into authentic deep violet. Pink + Sunflower Yellow yields electric tangerine; Cobalt + Yellow yields lush botanical green.
2. **Deliberate Mechanical Misregistration (`0px–6px`)**: Because each drum requires a separate paper pass through rubber feed rollers, Plate B naturally drifts `1px–4px` from Plate A. Rather than hiding that drift, Risograph editorial craft celebrates subtle misregistration on display typography, halftone shapes, and spot stamps — while keeping dense body prose strictly aligned (`0px`) for effortless reading.
3. **Halftone Dot Screens (Zero Smooth Airbrush)**: Shading is built strictly from pure CSS radial-gradient dot matrices (`20%`, `45%`, `70%`, angled 45° dual-grid screens), giving depth and tactile print grain without a single external image file.
4. **Pressroom Technical Honesty**: Corner trim brackets, registration crosshairs (`⊕`), colophon edition codes (`ED. 042/150`), LPI screen ratings (`70 LPI`), and paper stock gsm tags frame every showcase like an independent art-book fair specimen.

---

## 2. Exact Color Architecture (Warm Recycled Paper & Midnight Press)

### Substrates & Structural Ink

| Role              | Light Mode (Default — Recycled Stock) | Dark Mode (Midnight Press Proof)  | Usage                                    |
| :---------------- | :------------------------------------ | :-------------------------------- | :--------------------------------------- |
| **Paper Canvas**  | `#f7f3e8` (`--rso-paper`)             | `#14141c` (`--rso-paper`)         | Full-page uncoated stippled substrate    |
| **Pressed Sheet** | `#fcf9f1` (`--rso-surface`)           | `#1e1e2a` (`--rso-surface`)       | Primary proof cards, forms, zine pages   |
| **Recycled Alt**  | `#efe9d8` (`--rso-surface-alt`)       | `#272738` (`--rso-surface-alt`)   | Secondary trays, drum bays, spec strips  |
| **Soy Black Ink** | `#1c1b29` (`--rso-ink`)               | `#f4efe2` (`--rso-ink`)           | Body copy, primary rules, crop brackets  |
| **Secondary Ink** | `#434156` (`--rso-ink-secondary`)     | `#d2ccbe` (`--rso-ink-secondary`) | Supporting editorial copy & descriptions |
| **Muted Ink**     | `#5c5970` (`--rso-ink-muted`)         | `#a6a0b5` (`--rso-ink-muted`)     | Colophon metadata, LPI notes, timestamps |

### Authentic Soy-Ink Drum Palette & WCAG Contrast Discipline

Pure spot drums are preserved at exact hex values for plates, overprint artwork, halftones, and solid fills:

| Soy-Ink Drum         | Token          | Spot Hex  | Text On Solid Drum                              |
| :------------------- | :------------- | :-------- | :---------------------------------------------- |
| **Fluorescent Pink** | `--rso-pink`   | `#ff48b0` | `#1c1b29` (`--rso-on-light-drum`, `5.5:1 AA`)   |
| **Risograph Cobalt** | `--rso-blue`   | `#0078bf` | `#ffffff` (`--rso-on-blue`, `4.8:1 AA`)         |
| **Sunflower Yellow** | `--rso-yellow` | `#ffd800` | `#1c1b29` (`--rso-on-light-drum`, `12.4:1 AAA`) |
| **Kelly Green**      | `--rso-green`  | `#00a95c` | `#1c1b29` (`--rso-on-light-drum`, `5.5:1 AA`)   |
| **Bright Red**       | `--rso-red`    | `#f15060` | `#1c1b29` (`--rso-on-light-drum`, `4.9:1 AA`)   |

Dedicated `*-ink` tokens enforce **WCAG AA+ (`>= 4.8:1`)** contrast whenever a spot color is used as small UI text on Light or Dark substrates:

| Text Ink Token     | Light Paper (`:root`) | Dark Press (`.dark`) | Usage                                   |
| :----------------- | :-------------------- | :------------------- | :-------------------------------------- |
| `--rso-pink-ink`   | `#b8156b`             | `#ff77c4`            | Pink metadata labels & links            |
| `--rso-blue-ink`   | `#005b94`             | `#64bfff`            | Cobalt proof specs & active states      |
| `--rso-yellow-ink` | `#7d6100`             | `#ffe14d`            | Warm accent notes on uncoated paper     |
| `--rso-green-ink`  | `#006f3b`             | `#47e097`            | Approved proof & eco-ink badges         |
| `--rso-red-ink`    | `#b52131`             | `#ff7c89`            | Validation alerts & urgent press stamps |

---

## 3. Dual-Mode Overprint Blending (`multiply` vs `screen`)

Always wrap overlapping ink plates in `.rso-isolate` (`isolation: isolate`) so blend modes composite strictly against the paper card beneath rather than bleeding unexpectedly into browser chrome:

- **Light Mode**: `.rso-overprint-layer` applies `mix-blend-mode: multiply; opacity: 0.92;`. Overlapping Pink `#ff48b0` + Cobalt `#0078bf` darkens naturally into rich Riso Violet — exactly like physical soy ink soaking into warm recycled paper.
- **Dark Mode**: `.dark .rso-overprint-layer` switches to `mix-blend-mode: screen; opacity: 0.88;`. On Midnight Press `#14141c`, `multiply` would vanish into black, whereas `screen` recreates backlit darkroom film-positive proofing where Pink + Blue blooms into luminous neon lilac.

---

## 4. Typography & CJK Editorial Discipline (Zero Songti)

- **Exhibition Display**: `"Syne", "Space Grotesk", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif` — wide artistic headlines (`700–800`) suitable for dual-plate overprint shadows (`RsoOverprintText`).
- **Studio Body Sans**: `"Space Grotesk", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif` — crisp geometric clarity at `14px–16px` (`line-height: 1.68` on Chinese paragraphs).
- **Press Colophon Mono**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — `tabular-nums` for edition counts (`042 / 150`), misregistration coordinates (`+2px / +2px`), paper weight (`150 GSM`), and drum inventory percentages.
- **Zero Songti Rule**: Never specify bare `serif` on Chinese headlines or copy. Pair `Syne` / `Space Grotesk` with `"PingFang SC"` and `"Noto Sans SC"` so CJK titles remain punchy and contemporary.

---

## 5. `2px` Stencil Iconography & Drum-Feed Motion

- **Iconography (`RsoIcon`)**: Uses `lucide-react` calibrated to `strokeWidth: 2` (`2.1px` at `14px` micro crop tags) so icons match `1.5px` ink rules and remain crisp beside dotted halftone fills.
- **Dual-Plate Spot Stamps (`RsoStamp`)**: Six clean-room printmaker stamps (`drum`, `registration`, `halftone-sun`, `scissors-crop`, `zine-fold`, `ink-drop`) constructed from overlapping spot-ink shapes that respond to Light/Dark blend mode.
- **Mechanical Motion**:
  - Paper Sheet Feed (`--rso-ease-feed`): `260ms cubic-bezier(0.22, 1, 0.36, 1)` — crisp deceleration like paper sliding onto a drying rack.
  - Plate Registration Jolt (`--rso-ease-step`): `140ms steps(3, end)` — tactile mechanical snap when switching ink plates or isolating proof channels.
  - Press Button Impression: `90ms` physical press collapsing its `3px 3px 0` hard ink shadow flush to `0px`.

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** use raw `#ffd800` yellow or `#ff48b0` pink as small body text on `#f7f3e8` light paper — always use the calibrated `--rso-*-ink` tokens for legible text.
- **DO NOT** use `mix-blend-mode: multiply` over `#14141c` Dark Mode canvases (ink vanishes!) — always let `.rso-overprint-layer` switch to `screen` in `.dark`.
- **DO NOT** apply misregistration offset (`> 0px`) to body paragraphs, form labels, or table numbers — reserve misregistration strictly for hero display headings, poster graphics, and interactive lab specimens.
- **DO NOT** allow crop marks or shifted plates to exceed container bounds (`0px` horizontal overflow at `390px` mobile width; always place `min-w-0` on grid children and `overflow-hidden` on overprint stages).
- **DO NOT** use glossy glassmorphism blurs (`backdrop-filter: blur`), smooth neon SaaS gradients, or Songti fallbacks.
