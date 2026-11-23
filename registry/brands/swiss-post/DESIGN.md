# DESIGN.md — Swiss Post Modernist Wayfinding Design System (`swiss-post`)

> Unofficial clean-room open-source study inspired by the **Swiss Post Design System** (`design-system.post.ch` and `github.com/swisspost/design-system`). Built around fictional logistics network **Helvetia Parcel (瑞士速递网络)** using open-source web fonts (`Inter`, `Noto Sans SC`, `JetBrains Mono`) with zero Swiss Post cross trademarks or proprietary font binaries.

---

## 1. Philosophy: International Typographic Style Meets National Logistics

Swiss postal signage is engineered for instant legibility on rain-soaked parcel lockers, railway platforms, sorting depots, and handheld scanners. Every visual decision obeys three modernist rules:

1. **Swiss Signal Yellow (`#ffcc00`) Strictly Paired with Pure Jet Black (`#050505`)**: Achieving **`13.4:1` WCAG AAA** contrast, Signal Yellow drives immediate visual capture for primary CTAs, wayfinding bands (`.swp-signage-band`), and active locker markers—while pure jet black guarantees crisp readability. **White text on Signal Yellow is strictly prohibited** (`1.56:1` severe contrast failure).
2. **Crisp `2px` Sharp Parcel Geometry**: Rejecting bubbly `24px` consumer SaaS pills, parcel cards, consignment tables, buttons, and customs calculators adopt disciplined `--swp-radius-sm` (`2px`) and `--swp-radius-md` (`4px`) corners framed by crisp borders and Swiss modular grids.
3. **Architectural Neutral Tiers Across Light & Night Depots**: Light Mode rests on pure postal white (`#ffffff`), warm stone (`#f0efed`), and architectural grey (`#e4e3df`). Dark Mode shifts to warm night-depot charcoal (`#141412` / `#1f1f1c` / `#2b2b27`) so `#ffcc00` Signal Yellow cuts through without harsh neon glare.

---

## 2. Exact Color Architecture (`:root` + `.dark`)

| Semantic Role              | CSS Token                                 | Light (`:root`)       | Dark (`.dark`)        | Usage & Contrast                                    |
| :------------------------- | :---------------------------------------- | :-------------------- | :-------------------- | :-------------------------------------------------- |
| **Primary Canvas**         | `--swp-bg-canvas` / `--swp-bg`            | `#ffffff`             | `#141412`             | Page background                                     |
| **Parcel Card**            | `--swp-bg-card`                           | `#ffffff`             | `#1f1f1c`             | Tracking cards, customs calculator, locker picker   |
| **Subtle Stone Well**      | `--swp-bg-subtle`                         | `#f0efed`             | `#1f1f1c`             | Filter bars, summary panels, secondary rows         |
| **Muted Structural Rail**  | `--swp-bg-muted`                          | `#e4e3df`             | `#2b2b27`             | Skeletons, inactive bars, locker slots              |
| **Swiss Signal Yellow**    | `--swp-yellow`                            | `#ffcc00`             | `#ffcc00`             | Primary buttons, signage bands, active parcel pins  |
| **Ink on Signal Yellow**   | `--swp-ink-on-yellow`                     | `#050505`             | `#050505`             | **Mandatory `13.4:1` AAA jet-black pairing**        |
| **Contrast Black CTA**     | `--swp-black` / `--swp-ink-on-black`      | `#050505` / `#ffffff` | `#f7f6f2` / `#050505` | High-authority secondary controls & signage stamps  |
| **Primary Ink**            | `--swp-ink`                               | `#050505`             | `#f7f6f2`             | Headlines, consignment codes, totals                |
| **Secondary / Muted Ink**  | `--swp-ink-secondary` / `--swp-ink-muted` | `#474642` / `#666560` | `#d4d3cd` / `#a3a199` | Routing notes, hub timestamps, labels               |
| **Success / Delivered**    | `--swp-success`                           | `#146b3a`             | `#4ade80`             | Delivered parcels, cleared customs, available slots |
| **Warning / Customs Hold** | `--swp-warning`                           | `#b35c00`             | `#fbbf24`             | Customs clearance & pickup countdowns               |
| **Danger / Exception**     | `--swp-danger`                            | `#c4122e`             | `#ff6b81`             | Validation alerts, damaged/delayed exceptions       |
| **Info / Routing Hub**     | `--swp-info`                              | `#005b96`             | `#6ec6ff`             | Depot scans & sorting notifications                 |

### The Ironclad Yellow-Black Contrast Law

- **ALWAYS** pair `--swp-yellow` (`#ffcc00`), `--swp-yellow-hover`, and `--swp-yellow-active` exclusively with `--swp-ink-on-yellow` (`#050505`) at **`13.4:1` AAA**.
- **NEVER** render `#ffffff` white labels, icons, or light grey secondary text over `#ffcc00`.

---

## 3. Swiss Modernist Typography & Tabular Precision

- **Signage Display Stack (`--swp-font-display`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Heavy `800–900` weights with tight `-0.03em` tracking emulate Swiss railway and postal wayfinding boards while keeping Simplified Chinese clean and modern.
- **Body & UI Stack (`--swp-font-sans`)**: Identical clean neo-grotesk pairing for seamless bilingual legibility.
- **Consignment & Tariff Monospace (`--swp-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`. Strictly applied to consignment IDs (`HP-99.40.8214.03`), postal codes (`CH-8001`), weights (`2.40 kg`), dimensions, and `CHF` customs calculations.
- **Tabular Rule (`.swp-tabular`)**: Every tariff figure, VAT calculation (`8.1%`), locker compartment count, and hub timestamp enforces `font-variant-numeric: tabular-nums`.

---

## 4. Sharp `2px` Parcel Geometry & Core Logistics Patterns

- **Sharp Structural Radii**: `--swp-radius-xs` (`2px`), `--swp-radius-sm` (`2px`), and `--swp-radius-md` (`4px`) keep cards crisp and modular like stamped shipping labels.
- **Top Yellow Signage Accent**: Feature cards optionally carry a `4px` solid `--swp-yellow` top strip for instant visual anchoring without noisy drop shadows.
- **Core Workflows**:
  - **Customs & Postage Tariff Calculator**: Live domestic / EU / international rate engine calculating base postage, `8.1%` Swiss VAT, and customs clearance fees.
  - **Real-Time Consignment Tracker**: 5-stage hub scan timeline (`Drop-off -> Härkingen Hub -> Customs -> Out for Delivery -> MyBox Locker`) with live status simulation and delivery redirection.
  - **24/7 MyBox Post-Office Locker Selector**: Station-based compartment availability (`S / M / L`) with instant locker reservation.

---

## 5. Mechanical Motion Choreography

- **Timings**: `--swp-dur-snap` (`120ms`), `--swp-dur-select` (`180ms`), `--swp-dur-scan` (`220ms`) driven by `--swp-ease-grid` (`cubic-bezier(0.2, 0, 0, 1)`).
- **Zero Fluff**: Motion behaves like a Swiss split-flap departure board—crisp, immediate, never rubbery. Keyframes (`swp-scan-slide`, `swp-beacon`, `swp-spinner`, `swp-skeleton`) halt cleanly under `@media (prefers-reduced-motion: reduce)`.

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **NEVER** place white text (`#ffffff`) or pale icons on `#ffcc00` Swiss Signal Yellow.
- **NEVER** turn parcel cards or primary logistics buttons into soft `24px` / `9999px` consumer bubbles—honor `2px–4px` sharp Swiss geometry.
- **NEVER** bury tracking numbers or CHF customs fees in variable-width body copy; render them with `--swp-font-mono` and `.swp-tabular`.
- **NEVER** include the Swiss Post cross trademark, PostHorn symbol, or proprietary Frutiger binaries.
