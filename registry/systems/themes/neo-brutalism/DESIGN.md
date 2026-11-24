# DESIGN.md — Neo-Brutalism / Raw High-Contrast (`neo-brutalism`)

> A clean-room architectural specification for **Neo-Brutalism (`TN-THEME-002`)** — uniting raw indie print-zine honesty, `2px–3px` solid ink borders, zero-blur hard offset drop shadows, vivid flat pop-art color blocks, and unmistakable mechanical press-into-shadow physics.

---

## 1. Philosophy & Visual Thesis: Zero Blur, Zero Apology, Maximum Clarity

Modern Neo-Brutalism rejects glossy SaaS sameness, cloudy diffused shadows, and timid translucent blurs. Instead, it treats the viewport like a **risograph-printed indie zine and physical rubber-stamp desk**:

1. **Thick Structural Ink Borders (`--brt-border-w: 2.5px`, `--brt-border-heavy: 3px`)**: Every card, button, badge, input, progress bar, and toggle is framed in solid `#111111` (Light) or `#f5f5f0` (Dark) ink (`--brt-border-ink`). Hierarchy emerges from stroke weight, solid pop fills, and hard offset shadow distance — never `1px` faint gray hairlines or frosted glass.
2. **Zero-Blur Hard Offset Shadows (`--brt-shadow-xs`..`xl`)**: Shadow blur radius is strictly **`0px`** (`2px 2px 0`, `3px 3px 0`, `4px 4px 0`, `6px 6px 0`, `8px 8px 0`). Shadows signify physical stamped blocks resting cleanly behind the surface.
3. **Calm Substrate Anchor (65–75% Neutral Rule)**: Loud graphic punch requires breathing room. Anchor `65%–75%` of every screen in warm Newsprint Cream (`#fffdf5` Light) or Deep Comic Charcoal (`#141413` Dark) with clean `--brt-surface` cards so Acid Yellow, Electric Cyan, Hot Coral, Mint Lime, and Royal Violet pop blocks hit with editorial precision rather than visual chaos.

---

## 2. Color & Surface Hierarchy (Newsprint Light & Comic Charcoal Dark)

| Token (`tokens.css`)                       | Light Mode (`:root` Default)      | Dark Mode (`.dark`)               | Zine & Structural Role                                                |
| :----------------------------------------- | :-------------------------------- | :-------------------------------- | :-------------------------------------------------------------------- |
| `--brt-bg`                                 | `#fffdf5` (Newsprint Cream)       | `#141413` (Comic Charcoal)        | Full-page substrate & `.brt-dot-grid` editorial backdrop              |
| `--brt-surface`                            | `#ffffff`                         | `#1e1e1b`                         | Primary cards, Kanban tasks, forms, invoice ledgers                   |
| `--brt-surface-alt`                        | `#f4efe1`                         | `#282824`                         | Recessed column tracks, code readouts, table header rows              |
| `--brt-ink`                                | `#111111`                         | `#f5f5f0`                         | Poster headlines, primary body copy, active labels                    |
| `--brt-ink-secondary`                      | `#3c3c36`                         | `#cfcfc5`                         | Secondary article copy, task descriptions                             |
| `--brt-ink-muted`                          | `#5a5a52`                         | `#a6a69c`                         | Timestamps, sprint metadata, caption footnotes                        |
| `--brt-border-ink`                         | `#111111`                         | `#f5f5f0`                         | `2px–3px` structural frames & zero-blur hard offset shadows           |
| `--brt-inverse-bg` / `--brt-inverse-ink`   | `#111111` / `#fffdf5`             | `#f5f5f0` / `#111111`             | Manifesto ticker ribbons, high-impact dark/light stamp badges         |
| `--brt-on-pop` / `--brt-on-pop-muted`      | `#111111` / `#444440`             | `#111111` / `#444440`             | **Mandatory black ink** on every vivid pop color block in BOTH modes  |
| `--brt-chip-paper` / `--brt-sticker-paper` | `#fffdf5` / `#ffffff`             | `#fffdf5` / `#ffffff`             | Printed paper backing inside zine stickers & die-cut chips            |
| `--brt-yellow`                             | `#ffde00` (Acid Yellow)           | `#ffde00` (Acid Yellow)           | Primary CTA buttons, featured pricing tier, upvote highlights         |
| `--brt-cyan`                               | `#00d9ff` (Electric Cyan)         | `#00d9ff` (Electric Cyan)         | Secondary triggers, `3px` focus rings (`.brt-focusable`), launch tags |
| `--brt-coral`                              | `#ff5c5c` (Hot Coral)             | `#ff5c5c` (Hot Coral)             | `P0 BLOCKER` stamps, urgent alerts, destructive buttons               |
| `--brt-mint`                               | `#7bf1a8` (Mint Lime)             | `#7bf1a8` (Mint Lime)             | `SHIPPED` / `PAID` status stamps, positive progress fills             |
| `--brt-violet`                             | `#a78bfa` (Royal Violet)          | `#b69cff` (Royal Violet)          | Creator replies, maker tools, secondary category badges               |
| `--brt-pink`                               | `#ff90e8` (Zine Pink)             | `#ff90e8` (Zine Pink)             | Featured community sticker accents & limited drops                    |
| `--brt-shadow-xs` / `--brt-shadow-sm`      | `2px 2px 0` / `3px 3px 0`         | `2px 2px 0` / `3px 3px 0`         | Compact tags, chips, `.brt-box-sm`, `.brt-pressable-sm`               |
| `--brt-shadow-md`                          | `4px 4px 0 var(--brt-border-ink)` | `4px 4px 0 var(--brt-border-ink)` | Standard `.brt-box` cards & `.brt-pressable` buttons                  |
| `--brt-shadow-lg` / `--brt-shadow-xl`      | `6px 6px 0` / `8px 8px 0`         | `6px 6px 0` / `8px 8px 0`         | Featured hero blocks (`.brt-box-lg`), pricing slabs & modals          |

---

## 3. Typography & CJK Brutalist Discipline

- **Poster Display (`--brt-font-display`)**: `"Syne", "Space Grotesk", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif` — wide architectural `700–900` weights with tight display leading (`1.04–1.18`) and punchy `-0.03em` Latin tracking.
- **UI Body (`--brt-font-sans`)**: `"Space Grotesk", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif` — geometric ink-trap clarity at `500–700` weight across Kanban boards, zine threads, and billing tables.
- **Zine Stamp Mono (`--brt-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — bold uppercase stamps (`ISSUE #09`, `P0 BLOCKER`, `$19/MO`), tabular sprint counters, and invoice codes.
- **Zero Songti Rule**: Never emit legacy serif fallbacks on Chinese headings or body text — heavy `700` / `900` `Noto Sans SC` / `PingFang SC` carries authentic poster-print mass across CJK.

| Role                        | Token                | Size / Leading       | Weight & Tracking                | Usage                                                 |
| :-------------------------- | :------------------- | :------------------- | :------------------------------- | :---------------------------------------------------- |
| **Manifesto Hero Display**  | `--brt-font-display` | `36px–64px` / `1.05` | `800`, `-0.03em`                 | Indie creator landing headlines, issue cover titles   |
| **Section / Pricing Title** | `--brt-font-display` | `22px–30px` / `1.18` | `700–800`, `-0.02em`             | Feature headers, Kanban column headers, pricing tiers |
| **Card Title & Button**     | `--brt-font-sans`    | `14px–17px` / `1.3`  | `700`, `0`                       | Bold button labels, card headers, billing plans       |
| **Zine Prose & Comments**   | `--brt-font-sans`    | `14px–16px` / `1.6`  | `500`, `0`                       | Readable editorial paragraphs (`60ch–68ch` cap)       |
| **Stamp Badge & Ticker**    | `--brt-font-mono`    | `11px–13px` / `1.25` | `700–800`, `0.06em`, `UPPERCASE` | `PAID`, `P0`, `ISSUE #09`, marquee manifesto ribbons  |

---

## 4. Layout Rhythm, Geometry & Physical Press-Into-Shadow Mechanics

### Physical Press-Into-Shadow Mechanics (Signature Physics)

A Neo-Brutalist control NEVER fades softly or floats upward on hover. It behaves like a **mechanical keycap pressing physically into its solid shadow**:

- **`.brt-pressable` (`4px` standard buttons & cards)**:
  - Resting: `box-shadow: 4px 4px 0 var(--brt-border-ink); transform: translate(0, 0);`
  - Hover: `transform: translate(2px, 2px); box-shadow: 2px 2px 0 var(--brt-border-ink);`
  - Active / `[data-pressed="true"]`: `transform: translate(4px, 4px); box-shadow: 0px 0px 0 var(--brt-border-ink);` — bottoms out flush in `75ms`!
- **`.brt-pressable-sm` (`3px` compact chips/switches)**: `3px → 1.5px → 0px`.
- **`.brt-pressable-lg` (`6px` hero/pricing slabs)**: `6px → 4px → 0px` (`95ms`).

### Radius Discipline & Mobile `390px` Containment

- **Hard Geometry Scale**: `--brt-radius-none` (`0px` manifesto banners, ticker bars, progress tracks), `--brt-radius-sm` (`4px` buttons, inputs, task cards), `--brt-radius-md` (`8px` larger feature cards & auth panels), `--brt-radius-pill` (`9999px` strictly for tilted die-cut stickers and switches).
- **Overflow Guardrail**: Account for `4px–8px` offset shadows in container padding (`pr-2 pb-2`), wrap continuous `.brt-marquee-track` ribbons and tilted stickers (`rotate(-3deg)` / `rotate(3deg)`) inside strictly `overflow-hidden` shells, wrap wide invoice tables in `overflow-x-auto`, and place `min-w-0` on every grid child so `390px` viewports maintain `0px` horizontal overflow.

---

## 5. Component Rules, Interactive States & Zero-Ease Motion

### Canonical Primitives & `2.25px` Chunky Iconography

- **Primitives**: `BrtMark`, `BrtIcon`, `BrtSticker`, `BrtButton`, `BrtCard`, `BrtStickerTag`, `BrtInput`, `BrtSwitch`, `BrtProgressBar`, and `BrtSpinner`.
- **Chunky `2.25px` Icon Calibration**: Standard `1.5px` icons look spindly next to `2.5px–3px` borders. `BrtIcon` (`lucide-react`) enforces `2.4px` at `14px` sticker tags and `2.25px` at `16px–22px` controls, paired with clean-room `BrtSticker` flat-fill stamps (`starburst`, `bolt`, `megaphone`, `floppy`, `cursor`, `barcode`).

### Component State Matrix

| Component            | Default                                                                                                          | Hover                                                | Active / Focus-Visible                                                                               | Disabled / Loading / Error                                                             |
| :------------------- | :--------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------- | :--------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------- |
| **`BrtButton`**      | `.brt-pressable`, `2.5px` `--brt-border-ink`, `4px 4px 0` shadow, `--brt-yellow` / `--brt-cyan` + `--brt-on-pop` | Translates `(2px, 2px)`, shadow `2px 2px 0` (`75ms`) | Bottoms out `(4px, 4px)`, shadow `0px`; `.brt-focusable`: `3px solid var(--brt-cyan)` (`2px` offset) | `disabled`: muted opacity, flat shadow; `loading`: `aria-busy="true"` + `<BrtSpinner>` |
| **`BrtInput`**       | `--brt-surface`, `2.5px` `--brt-border-ink`, `3px 3px 0` shadow                                                  | Shadow shifts crisply                                | `.brt-focusable`: `3px solid var(--brt-cyan)` + subtle fill highlight                                | `aria-invalid="true"`, `--brt-coral` border wash & `role="alert"` stamp error          |
| **`BrtProgressBar`** | `2.5px` `--brt-border-ink` frame, `--brt-mint` / `--brt-yellow` fill + `.brt-stripes` diagonal hatch             | —                                                    | Crisp width update with tabular percentage stamp                                                     | No soft blur glow                                                                      |
| **`BrtSwitch`**      | Chunky `2.5px`-framed pill track, solid square/round thumb                                                       | Track tint shifts                                    | Active fill snaps to `--brt-mint` or `--brt-yellow` (`75ms`)                                         | `role="switch"`, `aria-checked`, `.brt-focusable`                                      |

### Mechanical Step & Snap Motion Tokens

| Token               | Value   | Curve (`tokens.css`)                             | Role                                                                |
| :------------------ | :------ | :----------------------------------------------- | :------------------------------------------------------------------ |
| `--brt-dur-press`   | `75ms`  | `--brt-ease-snap` (`cubic-bezier(0.2, 0, 0, 1)`) | `.brt-pressable` / `.brt-pressable-sm` mechanical keycap bottom-out |
| `--brt-dur-snap`    | `95ms`  | `--brt-ease-snap`                                | Large `.brt-pressable-lg` slab depression & switch snap             |
| `--brt-dur-stamp`   | `140ms` | `--brt-ease-step` (`steps(3, end)`)              | Rubber-stamp pop entrance (`.brt-stamp-enter`)                      |
| `--brt-dur-marquee` | `20s`   | `linear infinite`                                | Continuous manifesto ribbon marquee (`.brt-marquee-track`)          |

All transitions and animations collapse cleanly to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA/AAA Contrast & Polarity Rules

Raw graphic boldness NEVER compromises readability. Every substrate pair and every vivid pop fill is mathematically verified to exceed **WCAG 2.1 AA/AAA (`>= 6:1` across all pop colors)**:

- **Newsprint Light & Comic Charcoal Dark Substrates**:
  - Light (`:root`): `--brt-ink` (`#111111`) on `--brt-bg` (`#fffdf5`) = **`18.54:1`** (AAA); `--brt-ink-secondary` (`#3c3c36`) = **`10.90:1`**; `--brt-ink-muted` (`#5a5a52`) on `#fffdf5` = **`6.83:1`** and on `--brt-surface-alt` (`#f4efe1`) = **`6.06:1`**.
  - Dark (`.dark`): `--brt-ink` (`#f5f5f0`) on `--brt-bg` (`#141413`) = **`16.86:1`**; `--brt-ink-secondary` (`#cfcfc5`) on `--brt-surface` (`#1e1e1b`) = **`10.65:1`**; `--brt-ink-muted` (`#a6a69c`) on `#1e1e1b` = **`6.81:1`**; inverted `--brt-inverse-ink` (`#111111`) on `--brt-inverse-bg` (`#f5f5f0`) = **`17.27:1`**.
- **The Mandatory `--brt-on-pop` (`#111111`) Law (Both Light & Dark Modes)**:
  - Every vivid pop color carries `#111111` black ink even when `.dark` is active — preventing unreadable white-on-yellow/cyan/mint buttons:
    - `#111111` on `--brt-yellow` (`#ffde00`) = **`14.12:1`** (AAA)
    - `#111111` on `--brt-mint` (`#7bf1a8`) = **`13.48:1`** (AAA)
    - `#111111` on `--brt-cyan` (`#00d9ff`) = **`11.12:1`** (AAA)
    - `#111111` on `--brt-pink` (`#ff90e8`) = **`9.36:1`** (AAA)
    - `#111111` on `--brt-violet` (`#a78bfa`) = **`6.94:1`** (AA+)
    - `#111111` on `--brt-coral` (`#ff5c5c`) = **`6.24:1`** (AA+)

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** add soft shadow blur (`blur > 0px` like `0 8px 24px rgba(...)`) or glassmorphism (`backdrop-filter: blur`) anywhere in Neo-Brutalism — every shadow MUST be `0px` blur solid `--brt-border-ink`.
2. **DO NOT** place `#ffffff` text on Acid Yellow (`#ffde00`), Mint Lime (`#7bf1a8`), Electric Cyan (`#00d9ff`), Hot Coral (`#ff5c5c`), or Zine Pink (`#ff90e8`) — strictly enforce `#111111` (`--brt-on-pop`) in both Light and Dark modes.
3. **DO NOT** float buttons upward on hover (`hover:-translate-y-1`) — Neo-Brutalist controls press _down-right into_ their offset shadow (`translate(2px, 2px)` → `translate(4px, 4px)` flush).
4. **DO NOT** drown every paragraph in competing neon fills — keep `65%–75%` of the layout anchored in `--brt-bg` (`#fffdf5` / `#141413`) and `--brt-surface` so pop accents land with impact.
5. **DO NOT** let rotated stickers, offset shadows, or `.brt-marquee-track` banners cause horizontal scroll on `390px` mobile screens — enforce `overflow-hidden` wrappers and `min-w-0` grid children.
6. **DO NOT** pair `2.5px` heavy borders with spindly `1.25px` icons or dreamy `500ms` elastic spring bounces — keep `BrtIcon` at `2.25px` and snaps at `75ms–140ms`.
