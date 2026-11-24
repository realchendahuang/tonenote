# DESIGN.md — Revolut Neo Obsidian Neobank Design System (2026 Full-Spec)

> Unofficial clean-room open-source study aligned to **Revolut's official Web & Mobile App** (`revolut.com`, `revolut.com/cards/`, `revolut.com/currency-converter/`): `#000000` / `#16181c` / `#22252b` obsidian dark steps, `#f7f7f7` / `#ffffff` light frost polarity, inverted `9999px` full-pill CTAs, `#0075eb` electric cobalt links, Aeonik Pro-inspired wide geometric balance typography (`Plus Jakarta Sans` + `DM Sans`), live interbank FX converter, plan tier comparator, and Metal / Chroma / Disposable virtual cards. All contrast pairs satisfy **WCAG AA (`>= 4.5:1`)**. All fictional marks (`VeloBank Neo` / 极速新银行) and mock ledgers are clean-room open-source assets.

---

## 1. Design Philosophy: Zero-Friction Obsidian & Physical Card Craft

Modern consumer banking replaced mahogany-and-navy legacy portals with a **dark-first, thumb-ready instrument panel**. Every surface in this system obeys three strict visual laws:

1. **Three-Step Obsidian Elevation (`#000000` -> `#16181c` -> `#22252b`)**: In Dark Mode (the flagship surface), the screen canvas drops to true OLED black (`#000000`) so balances and virtual card hardware float forward. Primary containers rise cleanly to `#16181c` (`--rvl-bg-card`), while interactive wells, chips, and secondary buttons step up to `#22252b` (`--rvl-bg-elevated`). Light Mode mirrors this clarity with `#f7f7f7` frost canvas (`--rvl-bg-canvas`) and pure `#ffffff` floating cards.
2. **Inverted Full-Pill Authority (`9999px`)**: Primary buttons reject loud multi-color gradients in favor of razor-sharp monochrome inversion—pure `#ffffff` fill with `#000000` ink in dark mode (`21:1` contrast) and `#191c1f` fill with `#ffffff` ink in light mode. Electric Cobalt (`#0075eb`, `--rvl-cobalt`) is deployed with precision for interactive text links, active toggles, focus halos, and FX trend lines.
3. **Tactile Card Materiality Over Flat Chrome**: Because the surrounding chrome stays disciplined and monochrome, the user's virtual card becomes the unmistakable emotional centerpiece—switching effortlessly between brushed obsidian **Metal** (`--rvl-metal-bg`), iridescent **Chroma** (`--rvl-chroma-bg`), and single-use coral **Disposable** (`--rvl-disposable-bg`) finishes.

---

## 2. Exact Color Architecture (`.dark` Default + `:root` Light Frost)

| Semantic Role                                                     | Dark Mode (`.dark`, Default) | Light Mode (`:root`)  | Surface Responsibility                                 |
| :---------------------------------------------------------------- | :--------------------------- | :-------------------- | :----------------------------------------------------- |
| **Canvas (`--rvl-bg-canvas` / `--rvl-bg`)**                       | `#000000`                    | `#f7f7f7`             | App viewport & obsidian backdrop                       |
| **Card Surface (`--rvl-bg-card`)**                                | `#16181c`                    | `#ffffff`             | Pocket cards, spend feed groups, security panels       |
| **Elevated Well (`--rvl-bg-elevated` / `--rvl-bg-subtle`)**       | `#22252b`                    | `#ffffff` / `#eceef2` | Quick action wells, segmented tabs, input fills        |
| **Inverted Primary CTA (`--rvl-cta-bg` / `--rvl-cta-ink`)**       | `#ffffff` / `#000000`        | `#191c1f` / `#ffffff` | Primary full-pill actions (`Add money`, `Exchange`)    |
| **Secondary Pill (`--rvl-secondary-bg` / `--rvl-secondary-ink`)** | `#22252b` / `#ffffff`        | `#e7eaef` / `#191c1f` | Supporting actions (`Details`, `Analytics`)            |
| **Electric Cobalt (`--rvl-cobalt` / `--rvl-cobalt-ink`)**         | `#0075eb` / `#5cb0ff`        | `#0075eb` / `#0066cc` | Interactive links, active switches, live FX curves     |
| **Primary Ink (`--rvl-ink`)**                                     | `#ffffff`                    | `#191c1f`             | Hero balances, merchant names, headings                |
| **Secondary Ink (`--rvl-ink-secondary`)**                         | `#a4acb8`                    | `#515861`             | Currency subtitles, timestamps, descriptions           |
| **Muted Ink (`--rvl-ink-muted`)**                                 | `#78808d`                    | `#757d87`             | Micro metadata, masked card hints, table labels        |
| **Positive Telemetry (`--rvl-positive` / `--rvl-positive-ink`)**  | `#2ee59d` / `#52f0b2`        | `#00a86b` / `#007a4d` | Incoming deposits, cashback, FX gains                  |
| **Warning Telemetry (`--rvl-warning` / `--rvl-warning-ink`)**     | `#fbbf24` / `#fcd34d`        | `#d97706` / `#92400e` | Pending authorizations, weekend FX surcharge notices   |
| **Negative Telemetry (`--rvl-negative` / `--rvl-negative-ink`)**  | `#ff6b6b` / `#ff8e8e`        | `#dc2626` / `#b91c1c` | Frozen cards, declined charges, form validation errors |

---

## 3. Typography & Wide Geometric Balance Hierarchy

- **Balance & Hero Display (`--rvl-font-display`)**: `"Plus Jakarta Sans", "DM Sans", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Mirrors **Aeonik Pro**'s wide geometric grotesque proportions (`600–700` weight, tight `-0.035em` tracking) for billboard headlines and account balances with crisp Simplified Chinese pairing.
- **Product UI & Spend Rows (`--rvl-font-sans`)**: `"Inter", "Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif` — keeps merchant titles, pocket labels, and security settings immediately scannable at `13px–15px`.
- **Card Numbers & Routing (`--rvl-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — isolates last-4 PAN digits, expiry dates, disposable CVV regeneration timers, and SWIFT/IBAN codes.
- **Stationary Tabular Digits (`.rvl-tabular`)**: Every balance, spend delta, FX rate, and spend-cap meter applies `font-variant-numeric: tabular-nums` so numbers align cleanly across rows and live ticks.

---

## 4. Geometry, Virtual Card Proportions & Shadows

- `--rvl-radius-sm`: **`12px`** — text fields, search wells, merchant avatar squares
- `--rvl-radius-md`: **`18px`** — multi-currency pocket tiles, analytics callouts
- `--rvl-radius-card`: **`20px`** — physical-ratio virtual cards (`Metal`, `Chroma`, `Disposable`)
- `--rvl-radius-lg`: **`24px`** — flagship balance shells and grouped ledger containers
- `--rvl-radius-pill`: **`9999px`** — every primary, secondary, and filter button

Elevation relies on subtle surface stepping (`--rvl-bg-card` vs `--rvl-bg-elevated`) and crisp `1px` hairlines (`--rvl-border`), avoiding blurred colored drop shadows.

---

## 5. Motion Choreography & Restraint

| Token             | Value                            | Role                                                                            |
| :---------------- | :------------------------------- | :------------------------------------------------------------------------------ |
| `--rvl-dur-press` | `130ms`                          | Full-pill button press (`scale(0.975)`) and tactile hover lift                  |
| `--rvl-dur-card`  | `260ms`                          | Virtual card material switch (`Metal` / `Chroma` / `Disposable`) and focus halo |
| `--rvl-dur-sheet` | `320ms`                          | Incoming spend-feed row entrance (`.rvl-feed-in`)                               |
| `--rvl-ease-neo`  | `cubic-bezier(0.22, 1, 0.36, 1)` | Primary swift deceleration curve across cards and action pills                  |
| `--rvl-ease-snap` | `cubic-bezier(0.2, 0, 0, 1)`     | Crisp border, switch, and color state transitions                               |

All animations (`rvl-sheen`, `rvl-feed-in`, `rvl-pulse`, `rvl-spin`, `rvl-shimmer`) disable gracefully under `@media (prefers-reduced-motion: reduce)`.

---

## 6. Interactive Boundaries & Clean-Room Identity

- **7-State Control Discipline**: Every interactive control handles default, hover, active press, keyboard `:focus-visible` (`--rvl-border-focus` + `--rvl-shadow-focus`), `disabled`, `loading` (`<RvlSpinner>` / `<RvlSkeleton>`), and inline `error` (`aria-invalid="true"` + `role="alert"` + `.rvl-input-error`).
- **Clean-Room Entity**: All examples use **VeloBank Neo (极速新银行)** and the geometric `VeloBankMark` vector emblem, with zero Revolut R-logo assets or commercial font binaries.

---

## 7. Anti-Slop Redlines

- **NEVER** wash the obsidian dark canvas (`#000000`) into flat washed-out gray (`#1e293b` Tailwind slate) — preserve true `#000000` / `#16181c` / `#22252b` depth.
- **NEVER** turn primary CTAs into generic rainbow gradients; keep primary actions crisp inverted monochrome pills (`--rvl-cta-bg` / `--rvl-cta-ink`) and let the virtual card carry color richness.
- **NEVER** omit `tabular-nums` on balances or real-time FX conversion rates.
- **NEVER** let empty search/filter results render a blank box — always provide an explicit recovery CTA.
