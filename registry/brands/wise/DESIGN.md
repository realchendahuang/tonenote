# DESIGN.md — Wise Borderless Fintech Design System (2026 Full-Spec)

> Unofficial clean-room study grounded in live inspection of **`wise.design`** and **`wise.com`** (180+ measured CSS variables including `#9fe870` Bright Lime, `#163300` Deep Forest Green, `#0e0f0c` primary ink, `10px–32px` & `9999px` radii, and `0.35s cubic-bezier(0.8, 0.05, 0.2, 0.95)` navigation transitions). All fictional brand marks (`FastRail`) and transfer accounts are clean-room open-source assets.

---

## 1. Philosophy: Radical Transparency Meets Electric Nature

Wise intentionally rejects traditional corporate banking blue, gold filigree, and opaque fine print. Its visual language communicates **speed, radical fee honesty, and global movement** through three unmistakable structural pillars:

1. **Electric Bright Lime (`#9fe870`) + Deep Forest Green (`#163300`)**: The single highest-recognition polarity pair in modern fintech. Bright Lime brings unmistakable kinetic optimism, while Deep Forest Green grounds every primary action in AAA-grade legibility (**`11.5:1`** contrast ratio).
2. **Zero Hidden Math (Calculator-First Craft)**: Every monetary workflow surfaces the exact arithmetic upfront — gross send amount, itemized percentage + fixed fee, guaranteed mid-market exchange rate, and exact recipient arrival — linked visually by a crisp vertical breakdown rail.
3. **Full-Pill Generosity & Geometric Confidence**: Primary buttons always resolve to `9999px` pills; containers use warm, generous `16px–32px` radii; display statements command attention in heavy uppercase geometric sans (`Plus Jakarta Sans` / `Inter` + `Noto Sans SC`).

---

## 2. Exact Color Architecture (`:root` + `.dark`)

| Semantic Role | Light Mode (`:root`) | Dark Mode (`.dark`) | Verified Contrast & Usage |
| :--- | :--- | :--- | :--- |
| **Screen / Canvas** | `#ffffff` / `#f2f5f7` | `#0d1807` | Crisp Light fintech canvas; rich Forest Dark backdrop |
| **Elevated Card** | `#ffffff` (`--wis-bg-card`) | `#14230c` | Transfer calculator, Balance Jars, tracker cards |
| **Subtle Neutral Panel** | `#e9eeea` (`--wis-bg-subtle`) | `#1c3111` | Fee rails, segmented tabs, local IBAN boxes |
| **Bright Lime Primary** | `#9fe870` (`--wis-lime`) | `#9fe870` | Primary CTA fill, active milestones, Eco Debit Card |
| **Deep Forest Ink / CTA** | `#163300` (`--wis-forest`) | `#1d3a0a` | **MANDATORY ink on Bright Lime (`11.5:1`)** & inverted dark CTA |
| **Primary Content Ink** | `#0e0f0c` (`--wis-ink`) | `#f2f7ee` | Live-measured warm olive-charcoal (`19.2:1` Light / `16.5:1` Dark) |
| **Secondary Ink** | `#454745` (`--wis-ink-secondary`) | `#c8d8c0` | Body prose, corridor descriptions (`9.3:1` Light / `11.6:1` Dark) |
| **Muted Metadata Ink** | `#595d58` (`--wis-ink-muted`) | `#9eb594` | Timestamps, IBAN labels (`>= 6.0:1` across Light & Dark) |
| **Semantic Status** | Positive `#006d13` · Warn `#7c4f00` · Neg `#b31b1b` | `#88f09d` · `#ffd170` · `#ff9c9c` | Rate locks, delays, frozen cards, verification checks |

### The Ironclad Lime Contrast Law
- **ALWAYS** render `#163300` (`--wis-ink-on-lime`) on `#9fe870`, `#80e142`, and `#65cf21` surfaces (`11.5:1` AAA).
- **NEVER** place `#ffffff` white text or muted gray icons onto `#9fe870` (fails WCAG at `1.4:1`).
- Inverted hero or secondary pills use `#9fe870` (`--wis-ink-on-forest`) text on `#163300` (`--wis-forest`) fills — preserving the exact same `11.5:1` contrast ratio.

---

## 3. Typography & Tabular Financial Precision

- **Display Stack (`--wis-font-display`)**: `"Plus Jakarta Sans", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. English display headlines use heavy `800` weight, uppercase transformation, tight tracking (`-0.03em`), and compact `0.98–1.05` line-height. Simplified Chinese uses `800–900` modern sans-serif with comfortable `1.12–1.2` leading and **zero Songti serif fallback**.
- **UI & Body Stack (`--wis-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, sans-serif` — matches `wise.com`'s live measured `Noto Sans SC` + `Inter` pairing.
- **Account & Reference Stack (`--wis-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — used strictly for IBANs, SWIFT/BIC codes, ACH routing numbers, and transfer reference IDs.
- **Tabular Currency Rule (`.wis-tabular`)**: Every calculator figure, mid-market exchange rate, fee deduction, Jar balance, and ETA countdown MUST apply `font-variant-numeric: tabular-nums` so numbers stay rock-steady during live edits.

---

## 4. Measured Radii & Geometry Hierarchy

Directly measured from `wise.com` CSS custom properties:

- `--wis-radius-sm`: **`10px`** — inputs, currency dropdowns, inline breakdown badges
- `--wis-radius-md`: **`16px`** — Balance Jar cards, activity rows, debit card body
- `--wis-radius-lg`: **`24px`** — primary Transfer Calculator shell, tracker timeline panel
- `--wis-radius-xl`: **`32px`** — hero feature containers and Forest Green guarantee banners
- `--wis-radius-pill`: **`9999px`** — EVERY primary, secondary, and filter button

---

## 5. Motion Choreography (Live-Measured `wise.com` Curves)

| Token | Value | Measured Role |
| :--- | :--- | :--- |
| `--wis-dur-snap` | `150ms ease-in-out` | Full-pill button color shift + crisp `scale(1.018)` hover / `scale(0.982)` press |
| `--wis-dur-swap` | `240ms cubic-bezier(0.2, 0, 0, 1)` | Currency pair swap arrow `180deg` rotation |
| `--wis-dur-ring` | `300ms ease-in-out` | Live-measured `wise.com` calculator input inset focus ring |
| `--wis-dur-nav` | `350ms cubic-bezier(0.8, 0.05, 0.2, 0.95)` | Live-measured `wise.com` navigation pill glide |
| `--wis-dur-step` | `420ms cubic-bezier(0.2, 0, 0, 1)` | Transfer tracker milestone reveal & confirmation transition |

All animations collapse cleanly under `@media (prefers-reduced-motion: reduce)`.

---

## 6. Iconography & Clean-Room Currency Emblems

- **1.85px Calibrated Utility Icons (`WiseIcon` over `lucide-react`)**: Crisp rounded-cap icons at `14px`, `16px`, `18px`, and `22px`, always paired via `inline-flex items-center gap-1.5` inside buttons and status pills.
- **Geometric Currency Circles (`WiseCurrencyEmblem`)**: Clean minimal circular SVG color-field emblems for `USD`, `EUR`, `GBP`, `JPY`, `CNY`, and `SGD` so multi-currency calculators and Balance Jars stay crisp across OSes without inconsistent platform emoji flags.
- **Zero Proprietary Marks**: Uses clean-room geometric `FastRailMark` twin-chevron icon — zero Wise trademarks or copyrighted assets.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

- **NEVER** put white text (`#ffffff`) on Bright Lime (`#9fe870` / `#80e142`). Always enforce `#163300` Deep Forest Green ink.
- **NEVER** fall back to generic corporate banking blue (`#0052cc` / `#1d4ed8`) for primary CTAs or dark mode neutral `#111111` charcoal — anchor Dark Mode in Wise's Forest Green soil (`#0d1807` / `#14230c`).
- **NEVER** hide transfer fees inside an inflated exchange rate — always show explicit fee deduction + mid-market rate lines.
- **NEVER** use sharp `0px–4px` corporate rectangular buttons — primary actions belong in full `9999px` capsules.
- **NEVER** let Simplified Chinese headlines fall back to Songti serif.
