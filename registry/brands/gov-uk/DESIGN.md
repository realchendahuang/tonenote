# DESIGN.md — GOV.UK Design System (Global Accessibility Benchmark Spec)

> Unofficial clean-room study grounded in live inspection of **`design-system.service.gov.uk`** and **GOV.UK Frontend v5** (measured `#ffffff` canvas, `#0b0c0c` primary ink, `#f3f2f1` secondary panel, `#ffdd00` Focus Yellow with `box-shadow: 0 -2px #ffdd00, 0 4px #0b0c0c`, `#00703c` Start Green with `2px` `#002d18` shadow, `#1d70b8` GOV Blue links with `1px → 3px` hover underline thickness, and `5px` `#d4351c` error frames).

---

## 1. Public Service Philosophy: "Do Less, Include Everyone"

The GOV.UK Design System is the world's most rigorously tested civic accessibility standard. Unlike commercial SaaS interfaces that compete for visual novelty, GOV.UK strips away every decorative distraction so citizens under stress, on slow connections, using screen readers, keyboard-only navigation, or 400% screen magnification can complete essential public tasks on the first try:

1. **Uncompromising `0px` Sharp Corners (`--gov-radius: 0px`)**: Every button, text input, radio box, phase banner tag, error summary, notification banner, and summary list row stays strictly square. Clarity comes from bold typography, clear borders, and predictable alignment—never decorative pill shapes or frosted glass.
2. **Signature High-Visibility Focus Yellow (`#ffdd00`) + `4px` Bottom Black Underline**: Standard subtle browser focus rings disappear against busy layouts or for users with low vision. GOV.UK turns focused links and buttons solid **`#ffdd00`** with **`#0b0c0c`** text and a heavy **`4px`** contrasting bottom underline (`box-shadow: 0 -2px #ffdd00, 0 4px #0b0c0c` in Light; `0 4px #ffffff` in Dark), while text inputs combine a **`3px` solid `#ffdd00` outer outline** with an **`inset 0 0 0 2px #0b0c0c` double border**.
3. **One Thing Per Page (Question Page Pattern)**: Complex multi-field civic forms are split into focused single-question screens (`Step 1 of 4`) followed by an auditable **Check your answers** `Summary List` and an unmistakable solid **`#00703c` Confirmation Panel**.
4. **Honest Tactile Affordance Without Drop Shadows**: Primary Start/Submit buttons (`#00703c`) sit on a crisp **`2px` `#002d18` bottom edge (`box-shadow: 0 2px 0 #002d18`)** that depresses `2px` on `:active`. All other elevation is flat and border-driven.

---

## 2. Color System & Guaranteed WCAG AA/AAA Contrast

Every foreground/background pair is mathematically verified to exceed WCAG 2.2 AA (`>= 4.5:1`), with core reading text exceeding AAA (`>= 7:1`):

| Semantic Token | Light Mode (`:root`) | Dark Mode (`.dark`) | Role & Verified Contrast |
| :--- | :--- | :--- | :--- |
| **`--gov-bg`** | `#ffffff` | `#0b0c0c` | Primary stark page canvas |
| **`--gov-surface`** | `#f3f2f1` | `#16181a` | Secondary panel, footer, summary cards |
| **`--gov-ink`** | `#0b0c0c` | `#ffffff` | Body text & headings (`19.6:1` AAA) |
| **`--gov-ink-secondary`** | `#505a5f` | `#c2c7cc` | Hints, captions, metadata (`7.0:1` Light / `11.5:1` Dark) |
| **`--gov-focus`** | `#ffdd00` + `#0b0c0c` ink | `#ffdd00` + `#0b0c0c` ink | Global keyboard focus highlight (`15.1:1` AAA) |
| **`--gov-green`** | `#00703c` (`shadow #002d18`) | `#00703c` (`shadow #00381e`) | Start / Submit CTA & Confirmation Panel (`6.13:1` with white) |
| **`--gov-blue`** | `#1d70b8` (`hover #003078`) | `#6cb4ee` (`hover #a5d3f8`) | Underlined links & brand chrome (`5.15:1` Light / `9.4:1` Dark) |
| **`--gov-red`** | `#d4351c` | `#ff7a66` (`solid #c42d15`) | `5px` Error Summary border, invalid inputs & messages (`5.05:1` / `7.7:1`) |

### Link Underline Craft (Live Measured)
- Default state: `text-decoration: underline; text-decoration-thickness: max(1px, 0.0625rem); text-underline-offset: 0.1578em; text-decoration-skip-ink: none;`
- Hover state: `text-decoration-thickness: max(3px, 0.1875rem, 0.12em);` — thickening the underline rather than removing it guarantees color-blind users always perceive interactivity.
- Focus state: underline disappears cleanly and is replaced by `#ffdd00` block fill + `4px` solid underline bar.

---

## 3. Error Recovery Architecture (`Error Summary` + `5px` Left Rail)

When validation fails in a GOV.UK service, errors are never hidden inside fleeting toasts:
1. **Top-of-page `Error Summary` (`5px solid var(--gov-red)`)**: Renders immediately above the H1 with `role="alert"` and `tabIndex={-1}`, listing every error in page order as bold underlined anchor links.
2. **Direct Anchor Focus Jump**: Clicking any link in the Error Summary scrolls to and programmatically `.focus()`es the offending input so the `#ffdd00` focus halo immediately locks onto the field to fix.
3. **Inline Field Error Group (`5px` Left Border)**: Each invalid question wraps in `.gov-form-group-error` (`border-left: 5px solid var(--gov-red); padding-left: 15px;`), displaying an explicit plain-language error message (`Error: Enter your full name`) directly between the hint text and the `2px` red-bordered control.

---

## 4. Typography & Reading-Level Clarity

- **Latin Sans (`Atkinson Hyperlegible`)**: Clean-room open-source substitute for GDS Transport, crafted by the Braille Institute for unmistakable glyph differentiation (`I / l / 1`, `O / 0`) and generous x-height.
- **Modern CJK Pairing (`PingFang SC`, `Noto Sans SC`, `Microsoft YaHei`)**: Ensures crisp Simplified Chinese civic legibility with zero legacy Songti fallback.
- **Monospace (`IBM Plex Mono`)**: Used strictly for reference codes (`HDJ2123F`), postcodes, security OTPs, and accessibility audit specifications.
- **Line Measure Discipline**: Body prose constrains to `<= 66ch` (`2/3` column on desktop) with generous `1.5` line height and `19px` desktop / `16px` mobile reading comfort.

---

## 5. Restrained Utilitarian Motion & Anti-Slop Redlines

GOV.UK treats superfluous motion as a vestibular accessibility barrier:
- **Focus State**: `0ms` instantaneous snap (`#ffdd00`) — never ease or fade keyboard focus.
- **Button Press**: `80ms` color transition + deterministic `2px` vertical depress on `:active`.
- **Disclosures (`Details` / `Accordion`)**: Instant or `<= 140ms` opacity reveal, disabled automatically under `@media (prefers-reduced-motion: reduce)`.
- **DO NOT** round GOV.UK buttons, inputs, or error summaries into SaaS pills.
- **DO NOT** replace inline `Error Summary` banners with disappearing corner toast notifications.
- **DO NOT** remove underlines from body links or rely solely on color to signal links or form errors.
- **DO NOT** use proprietary UK Royal Crown emblems or unlicensed GDS Transport binary font files.
