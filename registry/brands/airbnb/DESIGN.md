# DESIGN.md — Airbnb Hospitality Design System (`airbnb`)

> Clean-room design system specification inspired by **Airbnb's Design Language System (DLS)** and live inspection of `airbnb.com` (`--palette-rausch600`, `--palette-rausch-gradient-linear-gradient`, `--dls-button_border-radius`, and `--motion-standard-curve-animation-timing-function`) — combining editorial gallery restraint with warm, trustworthy hospitality craft.

---

## 1. Core Philosophy: Photography-First Editorial Restraint

Airbnb's visual authority comes from knowing **what not to decorate**. Because real homes, sunlit architecture, and human hosts are the emotional hero, the surrounding UI behaves like a luminous modern architectural gallery:

1. **Pure White Canvas + Surgical Rausch Coral Voltage**:
   - Almost every pixel of the page is serene white (`#ffffff` light / `#121212` obsidian dark), warm charcoal ink (`#222222` / `#f7f7f7`), muted slate (`#6a6a6a` / `#b0b0b0`), and whisper-thin `1px` hairlines (`#dddddd` / `#2e2e2e`).
   - **Rausch Coral Pink (`#ff385c`)** — and its official live-measured Reserve gradient `linear-gradient(to right, #e61e4d 0%, #e31c5f 50%, #d70466 100%)` — is rationed strictly to the circular Search orb, primary Reserve/Checkout buttons, saved wishlist hearts, and brand accents. Never flood backgrounds or secondary tabs in coral!
2. **Frameless `12px` Rounded Listing Cards (Zero Resting Drop Shadows)**:
   - Listing cards in discovery grids never sit inside heavy gray bordered boxes or drop-shadow cards. The `12px` rounded image container sits directly on the canvas with crisp editorial typography stacked cleanly below: Bold location title + inline star rating (`★ 4.96`), muted distance/dates, and bold underlined nightly rate (`¥1,280 / night`).
   - Elevation shadows (`0 6px 16px rgba(0, 0, 0, 0.12)`) are reserved exclusively for **floating interactive surfaces**: the 3-Segment Search Pill, popovers, sticky Booking Price Breakdown cards, and clean Auth modals.
3. **The Iconic 3-Segment Floating Search Pill & `2px` Active Category Rail**:
   - Centered inside the header, the `rounded-full` floating search capsule divides cleanly into **Where · Dates · Guests** separated by hairline vertical dividers, terminating in a tactile Rausch Coral circular search orb (`#ff385c`).
   - Directly below, a calm horizontal **Category Icon Filter Rail** (`All`, `Architectural`, `Coastal`, `Cabins`, `Courtyards`, `Design`) highlights the active category by shifting from `#6a6a6a` to `#222222` alongside a crisp **`2px` solid bottom rule** — never noisy pill fills.

---

## 2. Live-Measured Color Token Architecture

| Semantic Role | Light Mode (`:root`) | Dark Mode (`.dark`) | Usage |
| :--- | :--- | :--- | :--- |
| **Gallery Canvas** | `#ffffff` (`--abb-bg`) | `#121212` | Edge-to-edge discovery grid & detail canvas |
| **Elevated Surface** | `#ffffff` (`--abb-surface`) | `#1e1e1e` | Floating search pill, booking price card, auth modal |
| **Soft Tint Fill** | `#f7f7f7` / `#f2f2f2` | `#262626` / `#2d2d2d` | Segment hover highlight, calendar cells, subtle callouts |
| **Primary Ink** | `#222222` (`--abb-ink`) | `#f7f7f7` | Listing titles, prices, active category icons, headings |
| **Muted Slate Ink** | `#6a6a6a` (`--abb-ink-muted`) | `#b0b0b0` | Dates, distances, fee descriptions, inactive rail items |
| **Hairline Border** | `#dddddd` (`--abb-border`) | `#2e2e2e` | Structural dividers, input stacks, floating card frames |
| **Rausch Coral** | `#ff385c` / hover `#e00b41` | `#ff385c` / hover `#ff5272` | Search orb, saved heart fill, active progress accents |
| **Reserve Gradient** | `#e61e4d → #e31c5f → #d70466` | `#ff385c → #e61e4d → #d70466` | Primary checkout / Reserve / Continue CTAs |
| **Verified Emerald** | `#008a05` (soft `#ecfaee`) | `#2dd46a` (soft `#143321`) | Identity verified checkmarks, instant book confirmations |

---

## 3. Warm Geometric Typography & `1.75px` Hospitality Icons

- **Display & Headings (`--abb-font-display`)**: `"Plus Jakarta Sans", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, sans-serif` — captures Airbnb Cereal VF's warm geometric circular counters and calm `600/700` weight discipline without proprietary binary fonts or Songti on CJK.
- **Body & Listing Meta (`--abb-font-sans`)**: `"Inter", "Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", sans-serif` — calibrated to live `airbnb.com` `14px / 20px` body rhythm and crisp weight contrast (`600` location title vs `400` date line).
- **Tabular Pricing (`--abb-font-mono`)**: `"JetBrains Mono", ui-monospace, monospace` with `tabular-nums` for nightly pricing, calendar rates, star averages (`4.96`), and transparent tax/service fee totals.
- **1.75px Hospitality Iconography (`AbbIcon`)**: Clean `1.75px` rounded linear strokes (`lucide-react`) keep the category rail, amenity checklists, and host messaging toolbar crisp and airy alongside full-bleed architectural imagery.

---

## 4. Measured Warm Ease-Out Motion Choreography

| Token | Measured Spec | Role |
| :--- | :--- | :--- |
| `--abb-ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` (live `airbnb.com`) | All search pill elevation lifts, hover transitions, and tab indicator slides |
| `--abb-dur-press` | `150ms` (`scale(0.97)`) | Poised tactile confirmation on primary gradient CTAs and stepper buttons |
| `--abb-dur-shadow` | `200ms var(--abb-ease-standard)` | Search capsule & floating booking card shadow transitions |
| `--abb-dur-move` | `250ms var(--abb-ease-standard)` | Category underline reveal, guest dropdown open, media hover scale (`1.03`) |
| `abb-heart-pop` | `340ms cubic-bezier(0.34, 1.56, 0.64, 1)` | Playful single-beat spring pop reserved strictly for saving a stay to Wishlists |

---

## 5. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** wrap resting discovery listing cards in gray card borders or heavy drop shadows — keep listing cards frameless (`12px` rounded media + clean text directly on the white/obsidian canvas).
- **DO NOT** paint whole page headers, badges, or category pills in `#ff385c` — Rausch Coral loses its luxury hospitality voltage if overused.
- **DO NOT** hide taxes or cleaning fees until the final step — model Airbnb's transparent total-price toggle and clear itemized Booking Price Breakdown card.
- **DO NOT** copy the trademarked Airbnb Bélo emblem — use the clean-room geometric roofline & arch mark (`AbbRoofMark`) and clean-room architectural SVG vignettes.
