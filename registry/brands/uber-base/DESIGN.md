# DESIGN.md — Uber Base Monochrome Mobility Design System

> Unofficial clean-room open-source study inspired by **Uber Base Web** (`uber/baseweb` and `baseweb.design`). Captures radical `#000000` & `#ffffff` monochromatic clarity, `#f6f6f6` / `#eeeeee` soft gray input wells (`#000000` / `#141414` / `#262626` in dark mode), confident `8px` rectangular solid black CTAs, zero decorative gradients, bold geometric sans typography, and `#276ef1` strictly reserved for live routes and focus rings under the fictional mobility brand **MetroRide Dispatch** (都市即行).

---

## 1. Philosophy: Uncompromising Black-and-White Wayfinding

When a rider requests a car at a rainy airport curb or a dispatcher triages live city trips, ornamentation gets in the way. Base Web strips chrome down to **maximum contrast and physical-world signage clarity**:

1. **Pure `#000000` & `#ffffff` Polarity (`21:1` AAA)**: Primary surfaces never muddy with tinted pastels. Light mode sits on `#ffffff` with `#f6f6f6` recessed input wells and `#000000` primary actions; dark mode anchors to `#000000` with `#141414` elevated sheets, `#262626` wells, and crisp inverted `#ffffff` primary CTAs.
2. **Zero Decorative Gradients**: Surfaces communicate hierarchy strictly through luminance steps, `1px` structural rules (`--ubr-border`), and confident `2px` active selection outlines (`--ubr-border-strong`).
3. **Single Functional Signal (`#276ef1`)**: Cobalt route blue (`--ubr-route`) is reserved strictly for live GPS path lines, active vehicle telemetry beacons, and keyboard focus rings (`--ubr-border-focus`).
4. **Physical Wayfinding Geometry**: Origin points render as hollow/solid circles (`●`), destinations render as sharp squares (`■`), and primary actions always sit inside confident `8px` rectangular blocks (`--ubr-radius-sm`).

---

## 2. Exact Color Architecture (`:root` Light + `.dark` Pure Black)

Every surface and ink combination meets or exceeds **WCAG AA (`>= 4.5:1`)** across both polarities:

| Semantic Role               | CSS Token                                               | Light Mode (`:root`, Default)     | Dark Mode (`.dark`)               | Mobility Usage                                      |
| :-------------------------- | :------------------------------------------------------ | :-------------------------------- | :-------------------------------- | :-------------------------------------------------- |
| **Root Canvas**             | `--ubr-bg-canvas` / `--ubr-bg`                          | `#ffffff`                         | `#000000`                         | Primary screen backdrop                             |
| **Card / Sheet Surface**    | `--ubr-bg-card`                                         | `#ffffff`                         | `#141414`                         | Fare picker sheets, fleet cards, auth panels        |
| **Soft Gray Input Well**    | `--ubr-bg-well`                                         | `#f6f6f6`                         | `#262626`                         | Pickup/dropoff address inputs, PIN fields           |
| **Subtle Secondary Pill**   | `--ubr-bg-subtle`                                       | `#eeeeee`                         | `#1f1f1f`                         | Secondary buttons, inactive filter tabs             |
| **Hover Surface**           | `--ubr-bg-hover`                                        | `#e2e2e2`                         | `#333333`                         | Row hovers and pressed secondary wells              |
| **Primary CTA Fill / Ink**  | `--ubr-primary` / `--ubr-ink-on-primary`                | `#000000` / `#ffffff` (`21:1`)    | `#ffffff` / `#000000` (`21:1`)    | Confirm pickup, dispatch vehicle, continue          |
| **Live Route / Focus Blue** | `--ubr-route` / `--ubr-route-ink`                       | `#276ef1` / `#1e56c2`             | `#276ef1` / `#7ea8ff`             | Active street route path, GPS beacon, focus halo    |
| **Content Ink (1 / 2 / 3)** | `--ubr-ink` / `--ubr-ink-secondary` / `--ubr-ink-muted` | `#000000` / `#404040` / `#5e5e5e` | `#ffffff` / `#cfcfcf` / `#a6a6a6` | Headlines, street addresses, ETA captions           |
| **Positive Status**         | `--ubr-positive` / `--ubr-positive-ink`                 | `#05944f` / `#046b39`             | `#3aa76d` / `#74d4a0`             | EV zero-emission tier, driver arrived, verified PIN |
| **Warning Status**          | `--ubr-warning` / `--ubr-warning-ink`                   | `#ffc043` / `#7a4f00`             | `#ffc043` / `#ffd77a`             | High-demand surge notice, traffic delay             |
| **Danger Status**           | `--ubr-danger` / `--ubr-danger-ink`                     | `#e11900` / `#b81400`             | `#f25138` / `#ff9482`             | Cancelled dispatch, invalid phone/PIN errors        |

---

## 3. Typography & Geometric Wayfinding

- **Display Stack (`--ubr-font-display`)**: `"Plus Jakarta Sans", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Bold `700–800` weight with tight `-0.03em` tracking for immediate legibility on fares and hero statements.
- **UI Body Stack (`--ubr-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Clean neutral geometry for street names, vehicle descriptions, and ride-check controls.
- **Plate & PIN Monospace (`--ubr-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Used for license plates (`沪A·D8842`), 4-digit pickup PINs, trip IDs, and itemized fare prices.
- **Tabular Precision (`.ubr-tabular`)**: Enforce `font-variant-numeric: tabular-nums` on every ETA minute readout, distance km, and fare currency column.

---

## 4. `8px` Rectangular Geometry & Elevation

| Token               | Value    | Role                                                           |
| :------------------ | :------- | :------------------------------------------------------------- |
| `--ubr-radius-xs`   | `4px`    | Surge tags, license plate pills, destination square dots       |
| `--ubr-radius-sm`   | `8px`    | Signature solid rectangular CTAs, input wells, compact chips   |
| `--ubr-radius-md`   | `12px`   | Vehicle tier selector cards, dispatch queue items              |
| `--ubr-radius-lg`   | `16px`   | Map frame panels and booking sheets                            |
| `--ubr-radius-pill` | `9999px` | Origin circle waypoint dot, status indicators, toggle switches |

---

## 5. Motion Choreography & Restraint

| Token             | Value                        | Role                                                          |
| :---------------- | :--------------------------- | :------------------------------------------------------------ |
| `--ubr-dur-fast`  | `130ms`                      | Rectangular CTA press (`scale(0.985)`), input well focus ring |
| `--ubr-dur-tier`  | `200ms`                      | Vehicle tier `2px` selection outline snap                     |
| `--ubr-dur-enter` | `240ms`                      | Dispatch confirmation card entrance (`.ubr-card-in`)          |
| `--ubr-ease-snap` | `cubic-bezier(0.2, 0, 0, 1)` | Crisp flat deceleration with zero bounce                      |

All motion tokens and keyframes (`ubr-beacon-ping`, `ubr-card-in`, `ubr-spinner`, `ubr-skeleton`) respect `@media (prefers-reduced-motion: reduce)`.

---

## 6. Core Mobility Patterns & 7-State Boundaries

- **7-State Interactive Boundaries**: Every control covers default, hover, active press, keyboard `:focus-visible` (`--ubr-border-focus` `#276ef1` + `--ubr-shadow-focus`), `loading` (`UberSpinner` / `UberSkeleton`), `disabled`, and `error` (`aria-invalid="true"`, `.ubr-input-error`, and `role="alert"` inline remediation).
- **Pickup-Dropoff Route Rail**: Vertical connector linking a solid circle origin (`●`) to a solid square destination (`■`) with live travel distance and ETA badge.
- **Vehicle Tier Selector**: Flat cards separated by hairline borders, elevating the selected tier with an unmistakable `2px` solid `--ubr-border-strong` border and live fare total.

---

## 7. Anti-Slop Redlines

- **NEVER** add neon gradients, glassmorphism blurs, or decorative pastel backgrounds — Base Web is uncompromisingly flat and monochromatic.
- **NEVER** turn primary CTA buttons blue (`#276ef1`) — blue is strictly reserved for live route paths, GPS pins, and focus rings; primary buttons stay solid `#000000` (light) or `#ffffff` (dark).
- **NEVER** use pill-shaped primary buttons where `8px` rectangular blocks (`--ubr-radius-sm`) belong.
- **NEVER** drop tabular numerals on ETA countdowns or currency fares.
