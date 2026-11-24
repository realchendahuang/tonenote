# DESIGN.md — Wise Borderless Fintech Design System (2026 Full-Spec)

> Unofficial clean-room study grounded in live inspection of **`wise.design`** and **`wise.com`** (`.np-theme-personal` Light, `.np-theme-personal--dark` Olive Charcoal Dark, and `.np-theme-personal--forest-green` Accent surfaces; `#9fe870` Bright Lime, `#163300` Deep Forest Green, `#0e0f0c` primary ink, `10px–32px` & `9999px` radii, and `0.35s cubic-bezier(0.8, 0.05, 0.2, 0.95)` navigation transitions). All fictional brand marks (`FastRail`) and transfer accounts are clean-room open-source assets.

---

## 1. Philosophy: Radical Transparency Meets Electric Nature

Wise intentionally rejects legacy corporate banking blue, gold filigree, and opaque fine print. Its visual language communicates **speed, radical fee honesty, and global movement** through three unmistakable structural pillars:

1. **Electric Bright Lime (`#9fe870`) + Deep Forest Green (`#163300`)**: The single highest-recognition polarity pair in modern fintech. Bright Lime brings kinetic clarity, while Deep Forest Green grounds every primary action in AAA-grade legibility (**`11.5:1`** contrast ratio).
2. **Three Distinct Official Surfaces (`Light`, `Dark`, and `Forest Accent`)**: Live `wise.com` separates normal **Light Mode** (`#ffffff` screen + `rgba(22, 51, 0, 0.08)` neutral tint), official **Dark Mode** (`#121511` olive charcoal screen + `#1e211d` elevated cards), and standalone **Forest Accent** section bands (`.wis-surface-forest` — `#163300` backdrop + `#223d0d` elevated card) used for high-impact guarantees and active selections.
3. **Zero Hidden Math & Full-Pill Generosity**: Every monetary workflow surfaces gross amount, itemized fee, guaranteed mid-market exchange rate, and exact recipient arrival upfront. Primary buttons always resolve to `9999px` full pills; cards use warm `16px–32px` radii; display statements command attention in bold uppercase geometric sans.

---

## 2. Exact Color Architecture (`:root` + `.dark` + `.wis-surface-forest`)

| Semantic Role                                             | Light Mode (`:root`)                     | Dark Mode (`.dark`)            | Live Official Usage                                                             |
| :-------------------------------------------------------- | :--------------------------------------- | :----------------------------- | :------------------------------------------------------------------------------ |
| **Screen / Canvas (`--wis-bg-canvas`)**                   | `#ffffff`                                | `#121511`                      | `.np-theme-personal` pure white; `.np-theme-personal--dark` deep olive charcoal |
| **Elevated Card (`--wis-bg-elevated` / `--wis-bg-card`)** | `#ffffff`                                | `#1e211d`                      | Transfer calculator, Balance Jars, tracker cards                                |
| **Subtle Neutral Panel (`--wis-bg-subtle`)**              | `rgba(22, 51, 0, 0.08)`                  | `rgba(255, 255, 255, 0.1)`     | Fee rails, segmented pills, local IBAN boxes                                    |
| **Bright Lime Primary (`--wis-lime`)**                    | `#9fe870` (hover `#80e142`)              | `#9fe870` (hover `#b2ef8a`)    | Primary CTA fill, active milestones, Eco Debit Card                             |
| **Forest Accent Surface (`.wis-surface-forest`)**         | `#163300` (elevated `#223d0d`)           | `#163300` (elevated `#223d0d`) | Standalone Forest guarantee banners, active jar card, `#9fe870` ink (`11.5:1`)  |
| **Primary Content Ink (`--wis-ink`)**                     | `#0e0f0c`                                | `#f3f5f1`                      | Live Wise primary content ink (`19.2:1` Light / `17.4:1` Dark)                  |
| **Secondary Ink (`--wis-ink-secondary`)**                 | `#454745`                                | `#e8ebe6`                      | Live Wise secondary ink for prose & corridor descriptions                       |
| **Tertiary / Muted Ink (`--wis-ink-muted`)**              | `#6a6c6a`                                | `#cacfc7`                      | Live Wise tertiary ink for timestamps, IBAN & field labels                      |
| **Sentiment Positive (`--wis-positive`)**                 | `#054d28`                                | `#bae5a0`                      | Live Wise positive sentiment for arrivals, rate locks, savings                  |
| **Sentiment Warning (`--wis-warning`)**                   | `#ffd11a` (`--wis-warning-ink: #5c4800`) | `#fadc65`                      | Live Wise warning sentiment for clearing delays & threshold alerts              |
| **Sentiment Negative (`--wis-negative`)**                 | `#cb272f`                                | `#ffa8ad`                      | Live Wise negative sentiment for frozen cards & form validation errors          |

### The Ironclad Lime Contrast Law

- **ALWAYS** render `#163300` (`--wis-ink-on-lime`) on `#9fe870`, `#80e142`, and `#65cf21` surfaces (`11.5:1` AAA).
- **NEVER** place `#ffffff` white text or muted gray icons onto `#9fe870` (fails WCAG at `1.4:1`).
- Forest Accent bands (`.wis-surface-forest`) render `#ffffff` headlines, `#e8ebe6` body copy, and `#9fe870` (`--wis-ink-on-forest`) accents on `#163300` (`--wis-forest`) fills.

---

## 3. Typography & Tabular Financial Precision

- **Display Stack (`--wis-font-display`)**: `"Plus Jakarta Sans", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. English display headlines use heavy `800` weight, uppercase transformation, tight tracking (`-0.03em`), and compact `0.98–1.05` line-height. Simplified Chinese uses `800–900` modern sans-serif with comfortable `1.12–1.2` leading and **zero Songti serif fallback**.
- **UI & Body Stack (`--wis-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif` — matches `wise.com`'s live `Inter` + `Noto Sans SC` pairing.
- **Account & Reference Stack (`--wis-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — used strictly for IBANs, SWIFT/BIC codes, ACH routing numbers, and transfer reference IDs.
- **Tabular Currency Rule (`.wis-tabular`)**: Every calculator figure, mid-market exchange rate, fee deduction, Jar balance, and ETA countdown MUST apply `font-variant-numeric: tabular-nums` so numbers stay rock-steady during live edits.

---

## 4. Measured Radii & Geometry Hierarchy

Directly measured from `wise.com` CSS custom properties:

- `--wis-radius-sm`: **`10px`** — inputs, currency dropdowns, inline breakdown badges
- `--wis-radius-md`: **`16px`** — Balance Jar cards, activity rows, debit card body
- `--wis-radius-lg`: **`24px`** — primary Transfer Calculator shell, tracker timeline panel
- `--wis-radius-xl`: **`32px`** — hero feature containers and Forest Accent guarantee banners
- `--wis-radius-pill`: **`9999px`** — EVERY primary, secondary, and filter button

---

## 5. Motion Choreography (Live-Measured `wise.com` Curves)

| Token            | Value                                      | Measured Role                                                                    |
| :--------------- | :----------------------------------------- | :------------------------------------------------------------------------------- |
| `--wis-dur-snap` | `150ms ease-in-out`                        | Full-pill button color shift + crisp `scale(1.018)` hover / `scale(0.982)` press |
| `--wis-dur-swap` | `240ms cubic-bezier(0.2, 0, 0, 1)`         | Currency pair swap arrow `180deg` rotation                                       |
| `--wis-dur-ring` | `300ms ease-in-out`                        | Live-measured `wise.com` calculator input inset focus ring                       |
| `--wis-dur-nav`  | `350ms cubic-bezier(0.8, 0.05, 0.2, 0.95)` | Live-measured `wise.com` navigation pill glide                                   |
| `--wis-dur-step` | `420ms cubic-bezier(0.2, 0, 0, 1)`         | Transfer tracker milestone reveal & confirmation transition                      |

All animations collapse cleanly under `@media (prefers-reduced-motion: reduce)`.

---

## 6. Iconography, Interactive States & Clean-Room Emblems

- **1.85px Calibrated Utility Icons (`WiseIcon` over `lucide-react`)**: Crisp rounded-cap icons at `14px`, `16px`, `18px`, and `22px`, always paired via `inline-flex items-center gap-1.5` inside buttons and status pills.
- **Core Interactive & Boundary States**: Every control supports keyboard `:focus-visible` rings (`--wis-border-focus`), loading feedback (`WiseButton loading`, `WiseSpinner`, `WiseSkeleton`), and inline negative validation (`WiseTextField` with `.wis-input-error` and `aria-invalid`).
- **Geometric Currency Circles (`WiseCurrencyEmblem`)**: Minimal circular SVG emblems for `USD`, `EUR`, `GBP`, `JPY`, `CNY`, and `SGD` plus clean-room `FastRailMark` (zero Wise trademarks).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

- **NEVER** put white text (`#ffffff`) on Bright Lime (`#9fe870` / `#80e142`). Always enforce `#163300` Deep Forest Green ink (`--wis-ink-on-lime`).
- **NEVER** confuse Wise's official Dark Mode (`#121511` / `#1e211d` olive charcoal) with its standalone Forest Accent section surface (`.wis-surface-forest`, `#163300` / `#223d0d`) — keep app canvases grounded in `#121511` in `.dark`, and reserve `#163300` for intentional Forest accent blocks.
- **NEVER** revert Light Mode canvases to legacy pre-2023 cool blue-gray banking tints or corporate banking blue (`#0052cc` / `#1d4ed8`) CTAs.
- **NEVER** hide transfer fees inside an inflated exchange rate — always show explicit fee deduction + mid-market rate lines.
- **NEVER** use sharp `0px–4px` corporate rectangular buttons — primary actions belong in full `9999px` capsules.
- **NEVER** let Simplified Chinese headlines fall back to Songti serif.
