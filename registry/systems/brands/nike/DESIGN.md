# DESIGN.md — Nike Bold Athletic Retail & Editorial Design System (2026 Full-Spec)

> Unofficial clean-room open-source study inspired by **Nike.com's** bold retail and editorial visual language (`#ffffff` / `#f5f5f5` gallery-stark product plinths, `#111111` / `#1d1d1f` dark mode, thunderous condensed uppercase display typography, solid `#111111` `9999px` full-pill CTAs, kinetic Volt Lime `#ceff00` strictly paired with `#111111` ink, and Infrared `#e11d48` drop badges). All fictional brand marks (**STRIDE LAB** / 疾步实验室) and footwear silhouettes are clean-room open-source assets.

---

## 1. Philosophy: Gallery Silence Meets Thunderous Motion

Iconic athletic retail succeeds by stripping away visual clutter so only two elements command the room: **monumental condensed typography** and **the footwear silhouette resting on an architectural plinth**.

1. **Stark Gallery Plinths (`#ffffff` + `#f5f5f5` Light / `#111111` + `#1d1d1f` Dark)**: Product photography and vector footwear silhouettes never fight decorative gradients or ornate boxes. They sit on calm, matte `#f5f5f5` (`--nke-bg-plinth`) gallery slabs against pure `#ffffff` (`--nke-bg-canvas`) whitespace—inverting seamlessly in `.dark` to `#1d1d1f` plinths on `#111111` pitch black.
2. **Thunderous Condensed Uppercase Headlines**: Campaign headlines hit like stadium poster prints—tight, monumental uppercase display type (`Anton` / `Oswald` + `Noto Sans SC` 900, `--nke-font-display`) with razor-compressed `0.94` leading (`.nke-display-shout`).
3. **High-Contrast Solid Pill CTAs + Kinetic Volt & Infrared Signals**: Primary actions are grounded in unmistakable `9999px` full-pill black buttons (`--nke-cta-bg` `#111111` / `--nke-cta-ink` `#ffffff`, inverted in dark mode). Kinetic **Volt Lime (`#ceff00`, `--nke-volt`)** and **Infrared (`#e11d48`, `--nke-infrared`)** puncture the monochrome field exclusively for member drops, low-stock urgency, and race-day callouts.

---

## 2. Exact Color Architecture (`:root` Default Light + `.dark`)

| Semantic Role                                                     | Light Mode (`:root`, Default) | Dark Mode (`.dark`)   | Retail & Editorial Role                                          |
| :---------------------------------------------------------------- | :---------------------------- | :-------------------- | :--------------------------------------------------------------- |
| **Gallery Canvas (`--nke-bg-canvas` / `--nke-bg`)**               | `#ffffff`                     | `#111111`             | Storefront page viewport & editorial breathing room              |
| **Product Plinth (`--nke-bg-plinth`)**                            | `#f5f5f5`                     | `#1d1d1f`             | Matte footwear plinths, drop stages, spec callouts               |
| **Card / Subtle Well (`--nke-bg-card` / `--nke-bg-subtle`)**      | `#ffffff` / `#ececec`         | `#18181a` / `#26262b` | Size-grid shells, search wells, inactive filter pills            |
| **Solid Full-Pill CTA (`--nke-cta-bg` / `--nke-cta-ink`)**        | `#111111` / `#ffffff`         | `#ffffff` / `#111111` | `Add to Bag`, `Enter Member Drop`, `Shop Release`                |
| **Kinetic Volt Lime (`--nke-volt` / `--nke-ink-on-volt`)**        | `#ceff00` / `#111111`         | `#ceff00` / `#111111` | Member drop spotlight pills & active race telemetry (`17.6:1`)   |
| **Infrared Drop (`--nke-infrared` / `--nke-infrared-ink`)**       | `#e11d48` / `#be123c`         | `#fb3765` / `#ff7f9d` | Limited-edition badges, low-stock alerts, validation errors      |
| **Heritage Shoebox Orange (`--nke-orange` / `--nke-orange-ink`)** | `#fa5400` / `#9e3500`         | `#ff6b2c` / `#ff9866` | Authentic `"Just In"` & `"Member Access"` retail product kickers |
| **Primary Ink (`--nke-ink`)**                                     | `#111111`                     | `#ffffff`             | Display shouts, footwear titles, prices, selected sizes          |
| **Secondary Ink (`--nke-ink-secondary`)**                         | `#555555`                     | `#b8b8c0`             | Subtitle descriptions, runner category labels                    |
| **Muted Ink (`--nke-ink-muted`)**                                 | `#757575`                     | `#8a8a94`             | Sold-out size tiles, SKU codes, legal footnotes                  |
| **Positive Status (`--nke-positive` / `--nke-positive-ink`)**     | `#15803d` / `#14532d`         | `#4ade80` / `#86efac` | In-stock confirmations, draw entry verified                      |

### The Ironclad Volt Contrast Law

- **ALWAYS** render `#111111` (`--nke-ink-on-volt`) on `#ceff00` (`--nke-volt`) surfaces in BOTH Light and Dark modes (`17.6:1` WCAG AAA).
- **NEVER** render `#ffffff` white text or pale gray labels onto `#ceff00` Volt Lime (fails legibility at `1.1:1`).

---

## 3. Typography & Stadium Poster Hierarchy

- **Monumental Display (`--nke-font-display`)**: `"Anton", "Oswald", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif` — reserved for hero campaign headlines and major drop banners with uppercase transformation and `0.94` line-height (`.nke-display-shout`). Simplified Chinese titles lock into `900` heavy modern sans-serif with zero serif fallback.
- **Condensed Subhead (`--nke-font-condensed`)**: `"Oswald", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif` — powers footwear model titles, section headers, and biomechanical metric callouts.
- **Retail Body & Size Grids (`--nke-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif` — crisp neutrality for color names, shipping notes, and checkout forms.
- **Telemetry & SKU Monospace (`--nke-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — drives countdown timers, SKU identifiers (`SL-26-VLT`), and `US / EU` unit toggles with `.nke-tabular` (`tabular-nums`).

---

## 4. Radii, Plinth Cadence & Size-Grid Ergonomics

- `--nke-radius-none`: **`0px`** — full-bleed campaign dividers
- `--nke-radius-sm`: **`6px`** — US/EU size selector tiles, text inputs, micro drop tags
- `--nke-radius-md`: **`12px`** — `#f5f5f5` footwear product plinths and catalog cards
- `--nke-radius-lg`: **`20px`** — flagship drop launch panels
- `--nke-radius-pill`: **`9999px`** — EVERY primary, secondary, and filter button

Selected size tiles lock cleanly with a `2px` solid `--nke-ink` border, while out-of-stock sizes show reduced opacity, diagonal slash or muted strikethrough, and `disabled` semantics.

---

## 5. Motion Choreography (Sprint-Block Precision)

| Token                | Value                           | Purpose                                                                 |
| :------------------- | :------------------------------ | :---------------------------------------------------------------------- |
| `--nke-dur-snap`     | `140ms`                         | Full-pill CTA press (`scale(0.975)`) and size tile selection snap       |
| `--nke-dur-plinth`   | `260ms`                         | Sneaker colorway swap and keyboard focus ring transition                |
| `--nke-dur-reveal`   | `380ms`                         | Editorial headline and drop card entrance (`.nke-sprint-in`)            |
| `--nke-ease-kinetic` | `cubic-bezier(0.16, 1, 0.3, 1)` | Explosive initial acceleration settling smoothly into gallery stillness |
| `--nke-ease-snap`    | `cubic-bezier(0.2, 0, 0, 1)`    | Fast color and border lock-ins                                          |

All animations (`nke-sprint-in`, `nke-drop-pulse`, `nke-spin`, `nke-shimmer`) honor `@media (prefers-reduced-motion: reduce)`.

---

## 6. Clean-Room Identity & Interactive Boundaries

- **7-State Interactive Discipline**: All buttons, size matrices, switches, and inputs implement default, hover, active press, keyboard `:focus-visible` (`--nke-border-focus` + `--nke-shadow-focus`), `disabled`, `loading` (`<NkeSpinner>` / `<NkeSkeleton>`), and inline `error` (`aria-invalid="true"` + `role="alert"` + `.nke-input-error`).
- **Clean-Room Entity**: All demos operate under **STRIDE LAB (疾步实验室)** with the geometric `StrideLabMark` emblem and color-reactive clean-room runner SVG silhouettes—zero Swoosh vectors or Nike slogans.

---

## 7. Anti-Slop Redlines

- **NEVER** put white text on `#ceff00` Volt Lime—enforce `#111111` ink unconditionally (`--nke-ink-on-volt`).
- **NEVER** dilute `#ffffff` / `#f5f5f5` gallery plinths with beige gradients, glassmorphism blur, or pastel SaaS borders.
- **NEVER** use sharp rectangular `4px` primary buttons—primary retail actions belong in crisp `9999px` full pills.
- **NEVER** let countdown timers or US/EU size buttons shift width on tick—enforce `.nke-tabular`.
