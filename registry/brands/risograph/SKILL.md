# Risograph Print / Halftone Overprint — AI Coding Skill (`risograph`)

Use this skill when building independent art-book fair showcases, print-studio job workspaces, zine editorial spreads, or tactile analog-print web apps grounded in **Risograph stencil-duplicator craft (`TN-BRAND-028`)**.

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Uncoated warm recycled paper (`#f7f3e8`) & Midnight Press (`#14141c`), 5 authentic soy-ink drums (`#ff48b0`, `#0078bf`, `#ffd800`, `#00a95c`, `#f15060`), Light `multiply` vs Dark `screen` overprint chemistry, WCAG `*-ink` text rules, and Anti-Slop redlines.
2. `tokens.css` — All `--rso-*` tokens, `.rso-canvas` paper stipple, `.rso-overprint-layer`, `.rso-halftone-20/45/70/angled` pure CSS radial-gradient screens, `.rso-btn` press physics, and `@keyframes rso-*`.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Overprint lab, misregistration slider, crop frames, halftone swatches, drum pills, 2px icons & motion lab | `primitives.tsx` | `<RsoCropFrame>`, `<RsoOverprintText>`, `<RsoMisregSlider>`, `<RsoDrumPill>`, `<RsoButton>`, `<RsoSwitch>`, `<RsoIcon>` (`2px`), 6 dual-plate `<RsoStamp>` graphics, Interactive Overprint & Misregistration Lab (`0–6px`), Drum-Feed Motion Lab |
| Art book fair / zine press landing page with live ink customization | `examples/landing.tsx` | Interactive 2-Drum Ink Switcher (Plate A + Plate B with live overprint hue name), real-time `0px–6px` Misregistration Slider shifting hero typography & halftone poster art, crop-marked zine edition cards |
| Print studio job queue, drum inventory & press estimator | `examples/workspace.tsx` | Clickable Soy-Ink Drum Cartridges (mount into Slot A / Slot B with live ml level), interactive Print-Run Cost & Sheet Estimator, halftone proof queue cards with clickable production stage cycling |
| Zine spread & poster proof showcase with layer separation | `examples/content-or-chat.tsx` | Illustrated dual-plate zine spread + essay with live **Plate Isolation Switcher** (`Plate A` / `Plate B` / `Overprint`), real-time misregistration control, and pressroom reader annotations |
| Pre-press specs, paper stock swatches & member sign-in | `examples/auth-and-settings.tsx` | Interactive Paper Stock Selector (Munken 120g / Recycled Kraft 150g / Cotton Rag 240g / Newsprint 80g), pre-press halftone & trapping toggles, crop-marked Studio Member Sign-In card |

---

## Step 3: Non-Negotiable Risograph Execution Rules

1. **Real Dual-Mode Overprint**: Always wrap overlapping ink elements in `.rso-isolate` and apply `.rso-overprint-layer` (`mix-blend-mode: multiply` in Light Mode, auto-switching to `screen` in `.dark`). Never fake overprint with flat muddy grays.
2. **Respect Misregistration Boundaries**: Use live `0px–6px` plate offsets on display headlines, poster geometry, and proof labs; keep paragraphs, inputs, and tabular figures crisp at `0px`.
3. **Enforce WCAG Soy-Ink Legibility**:
   - On solid Fluorescent Pink `#ff48b0`, Sunflower Yellow `#ffd800`, Kelly Green `#00a95c`, and Bright Red `#f15060`, lock button/tag ink to `--rso-on-light-drum` (`#1c1b29` / `#14141c`).
   - On solid Risograph Cobalt `#0078bf`, use crisp paper white `--rso-on-blue` (`#fcf9f1`).
   - For small colored labels on paper backgrounds, use `--rso-*-ink` tokens (`>= 4.8:1` contrast).
4. **Pure CSS Halftones & Crop Marks**: Build dot textures with CSS `radial-gradient` (`.rso-halftone-*`) and trim marks with clean SVG/CSS — zero external bitmap URLs and zero mobile `390px` overflow (`min-w-0` on every grid child).
5. **Typography & Clean-Room Craft**: Use `Syne` + `Space Grotesk` + `JetBrains Mono` + `Noto Sans SC` (zero Songti on CJK) and zero proprietary printer brand logos.
