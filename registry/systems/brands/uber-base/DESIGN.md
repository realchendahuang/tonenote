# DESIGN.md — Uber Base Monochrome Mobility Design System

> Unofficial clean-room open-source study aligned to **Uber Base Web** (`baseweb.design`, `uber/baseweb`) and **Uber.com** (`uber.com`). Captures the pure `#000000` global navigation header, radical `#000000` & `#ffffff` (`21:1` AAA) contrast surfaces, `#f6f6f6` / `#eeeeee` soft gray input wells (`#000000` / `#141414` / `#262626` dark polarity), confident `8px` rectangular solid black CTAs, 4px spatial baseline grid, zero decorative gradients, and `#276ef1` strictly reserved for live street routes and focus rings under the fictional mobility brand **MetroRide Dispatch** (都市即行).

---

## 1. Philosophy: Uncompromising Black-and-White Wayfinding

When a rider requests a car at a rainy airport curb or a dispatcher triages live city trips, ornamentation gets in the way. Uber Base strips chrome down to **maximum contrast and physical-world transit clarity**:

1. **Signature Pure Black Global Chrome + `21:1` Monochrome Surfaces**: Both the website top bar (`--ubr-nav-bg: #000000`) and primary actions maintain uncompromising black-and-white clarity. Light mode sits on `#ffffff` with `#f6f6f6` recessed input wells and `#000000` CTAs; dark mode anchors to `#000000` with `#141414` sheets, `#262626` wells, and crisp inverted `#ffffff` CTAs.
2. **Three-Layer Base Web Token Architecture**: Mirrors Base Web's separation of primitive hex stops, semantic role tokens (`--ubr-bg-well`, `--ubr-ink-secondary`, `--ubr-route`), and component-level interactive states across both polarities.
3. **Single Functional Signal (`#276ef1`)**: Uber Route Blue (`--ubr-route`) is reserved strictly for live GPS path lines, active vehicle telemetry beacons, and keyboard focus rings (`--ubr-border-focus`).
4. **Physical Wayfinding Geometry & 4px Grid**: Origin points render as circles (`●`), destinations render as sharp squares (`■`), primary actions sit inside confident `8px` rectangular blocks (`--ubr-radius-sm`), and spacing increments align strictly to multiples of `4px`.

---

## 2. Exact Color Architecture (`:root` Light + `.dark` Pure Black)

Every surface and ink combination meets or exceeds **WCAG AA (`>= 4.5:1`)** across both polarities:

| Semantic Role                 | CSS Token                                               | Light Mode (`:root`, Default)     | Dark Mode (`.dark`)               | Mobility Usage                                      |
| :---------------------------- | :------------------------------------------------------ | :-------------------------------- | :-------------------------------- | :-------------------------------------------------- |
| **Root Canvas**               | `--ubr-bg-canvas` / `--ubr-bg`                          | `#ffffff`                         | `#000000`                         | Primary screen backdrop                             |
| **Global Nav / Footer**       | `--ubr-nav-bg` / `--ubr-nav-ink` / `--ubr-nav-muted`    | `#000000` / `#ffffff` / `#b8b8b8` | `#0a0a0a` / `#ffffff` / `#b0b0b0` | Signature pure-black Uber header & footer bands     |
| **Card / Sheet Surface**      | `--ubr-bg-card`                                         | `#ffffff`                         | `#141414`                         | Fare picker sheets, fleet cards, auth panels        |
| **Soft Gray Input Well**      | `--ubr-bg-well`                                         | `#f6f6f6`                         | `#262626`                         | Pickup/dropoff address inputs, Suggestions tiles    |
| **Subtle Secondary Surface**  | `--ubr-bg-subtle` / `--ubr-bg-hover`                    | `#eeeeee` / `#e2e2e2`             | `#1f1f1f` / `#333333`             | Secondary buttons, inactive filter tabs, hover well |
| **Primary CTA Fill / Ink**    | `--ubr-primary` / `--ubr-ink-on-primary`                | `#000000` / `#ffffff` (`21:1`)    | `#ffffff` / `#000000` (`21:1`)    | See prices, request vehicle, confirm pickup         |
| **Live Route / Focus Blue**   | `--ubr-route` / `--ubr-route-ink`                       | `#276ef1` / `#1e56c2`             | `#276ef1` / `#7ea8ff`             | Active street route path, GPS beacon, focus halo    |
| **Architectural Map Surface** | `--ubr-map-land` / `--ubr-map-park` / `--ubr-map-water` | `#f3f3f3` / `#e4f0e8` / `#dce8fa` | `#151515` / `#12241b` / `#0f2036` | Clean vector street blocks, parks, river waterways  |
| **Architectural Map Roads**   | `--ubr-map-road` / `--ubr-map-arterial`                 | `#ffffff` / `#dfdfdf`             | `#242424` / `#323232`             | Primary street grid & arterial avenues              |
| **Content Ink (1 / 2 / 3)**   | `--ubr-ink` / `--ubr-ink-secondary` / `--ubr-ink-muted` | `#000000` / `#404040` / `#5e5e5e` | `#ffffff` / `#cfcfcf` / `#a6a6a6` | Headlines, street addresses, ETA captions           |
| **Positive Status**           | `--ubr-positive` / `--ubr-positive-ink`                 | `#05944f` / `#046b39`             | `#3aa76d` / `#74d4a0`             | EV zero-emission tier, driver arrived, verified PIN |
| **Warning Status**            | `--ubr-warning` / `--ubr-warning-ink`                   | `#ffc043` / `#7a4f00`             | `#ffc043` / `#ffd77a`             | High-demand surge notice, traffic delay             |
| **Danger Status**             | `--ubr-danger` / `--ubr-danger-ink`                     | `#e11900` / `#b81400`             | `#f25138` / `#ff9482`             | Cancelled dispatch, invalid phone/PIN errors        |

---

## 3. Typography & Geometric Transit Hierarchy

- **Display Stack (`--ubr-font-display`)**: `"DM Sans", "Plus Jakarta Sans", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Mirrors **Uber Move Display** with confident `700` weight and tight `-0.035em` tracking for immediate legibility on headlines and fares.
- **UI Body Stack (`--ubr-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Mirrors **Uber Move Text** for street addresses, Suggestions tiles, and rider instructions.
- **Plate & PIN Monospace (`--ubr-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Mirrors **Uber Move Mono** for license plates, 4-digit pickup PINs, trip IDs, and tabular fare breakdowns (`.ubr-tabular`).

---

## 4. `8px` Rectangular Geometry & Elevation

| Token               | Value    | Role                                                         |
| :------------------ | :------- | :----------------------------------------------------------- |
| `--ubr-radius-xs`   | `4px`    | Surge tags, license plate pills, destination square markers  |
| `--ubr-radius-sm`   | `8px`    | Signature solid rectangular CTAs, input wells, compact chips |
| `--ubr-radius-md`   | `12px`   | Suggestions flat tiles, vehicle tier cards, dispatch rows    |
| `--ubr-radius-lg`   | `16px`   | Map frame panels and booking sheets                          |
| `--ubr-radius-pill` | `9999px` | Top-bar Sign Up button, Suggestions Details pills, toggles   |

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

- **7-State Interactive Boundaries**: Every control covers default, hover, active press, keyboard `:focus-visible` (`--ubr-border-focus` `#276ef1` + `--ubr-shadow-focus`), `loading` (`BaseSpinner` / `BaseSkeleton`), `disabled`, and `error` (`aria-invalid="true"`, `.ubr-input-error`, and `role="alert"` inline remediation).
- **Pickup-Dropoff Route Rail**: Vertical connector linking a solid circle origin (`●`) to a solid square destination (`■`) with live travel distance and ETA badge.
- **Custom Geometric Vehicle Silhouettes (`BaseVehicleSilhouette`)**: Flat side-profile vector icons distinguish everyday sedan (`MetroX`), electric (`MetroGreen`), extra legroom (`MetroComfort`), and executive (`MetroBlack`) tiers cleanly.

---

## 7. Anti-Slop Redlines

- **NEVER** add neon gradients, glassmorphism blurs, or decorative pastel backgrounds — Base Web is uncompromisingly flat and monochromatic.
- **NEVER** turn primary booking CTA buttons blue (`#276ef1`) — blue is strictly reserved for live route paths, GPS pins, and focus rings; primary buttons stay solid `#000000` (light) or `#ffffff` (dark).
- **NEVER** replace the pure-black website header or flat `#f6f6f6` Suggestions tiles with generic 3-column SaaS feature boxes.
- **NEVER** drop tabular numerals on ETA countdowns or currency fares.
