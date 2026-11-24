# DESIGN.md — Airbnb Hospitality Design System (`airbnb`)

> Clean-room design system specification inspired by **Airbnb's Design Language System (DLS)**, live inspection of `airbnb.com`, and the **2025 Summer Release** visual refinement — combining editorial gallery restraint, softer `16px–20px` geometry, and warm, trustworthy hospitality craft.
>
> **Mode Provenance**: Light Mode (`#ffffff`) is **official** (`airbnb.com`). Consumer Airbnb web does **not** ship an official Dark Mode; the `.dark` (`#121212` / `#1e1e1e`) palette included in `tokens.css` is an **extrapolated ToneNote extension** designed for parity and accessible contrast.

---

## 1. Core Philosophy: Photography-First Editorial Restraint + 2025 Softness

Airbnb's visual authority comes from knowing **what not to decorate**. Because real homes, sunlit architecture, and human hosts are the emotional hero, the surrounding UI behaves like a luminous modern architectural gallery:

1. **Pure White Gallery Canvas + Surgical Rausch Coral Voltage**:
   - Almost every pixel of the page is serene white (`#ffffff` official light / `#121212` extrapolated obsidian dark), warm charcoal ink (`#222222` / `#f7f7f7`), muted slate (`#6a6a6a` / `#b0b0b0`), and whisper-thin `1px` hairlines (`#dddddd` / `#2e2e2e`).
   - **Rausch Coral Pink (`#ff385c`)** — and its official live-measured Reserve gradient `linear-gradient(to right, #e61e4d 0%, #e31c5f 50%, #d70466 100%)` — is rationed strictly to the circular Search orb, primary Reserve/Checkout buttons, saved wishlist hearts, and brand accents. Never flood backgrounds or secondary tabs in coral!
2. **2025 Summer Release Geometry (`16px` Cards / `20px` Modals & Icon-Paired Navigation)**:
   - Airbnb's 2025 Summer Release softened discovery imagery and container geometry from tighter `12px` corners to welcoming **`16px`** (`--abb-radius-card`) on frameless media frames and **`20px`** (`--abb-radius-modal`) on modal dialogs (`.abb-modal-sheet`), while elevating **Homes · Experiences · Services** top navigation with clear hospitality icons and crisp active underlines.
   - Listing cards in discovery grids remain strictly **frameless** (zero gray card borders or resting box shadows). Elevation shadows (`--abb-shadow-floating`, `--abb-shadow-modal`) are reserved exclusively for floating chrome: the 3-Segment Search Pill, popovers, sticky Booking Price Breakdown cards, and centered modal dialogs.
3. **The Iconic 3-Segment Floating Search Pill & `2px` Active Category Rail**:
   - Centered inside the header, the `rounded-full` floating search capsule divides cleanly into **Where · Dates · Who** separated by hairline vertical dividers, terminating in a tactile Rausch Coral circular search orb (`#ff385c`).
   - Directly below, a calm horizontal **Category Icon Filter Rail** highlights the active category by shifting from `#6a6a6a` to `#222222` alongside a crisp **`2px` solid bottom rule** — never noisy pill fills.

---

## 2. Color Token Architecture & Mode Provenance

| Semantic Role        | Light Mode (`:root` · Official)                                      | Dark Mode (`.dark` · Extrapolated) | Usage                                                    |
| :------------------- | :------------------------------------------------------------------- | :--------------------------------- | :------------------------------------------------------- |
| **Gallery Canvas**   | `#ffffff` (`--abb-bg`)                                               | `#121212`                          | Edge-to-edge discovery grid & detail canvas              |
| **Elevated Surface** | `#ffffff` (`--abb-surface`)                                          | `#1e1e1e`                          | Floating search pill, booking price card, auth modal     |
| **Soft Tint Fill**   | `#f7f7f7` (`--abb-surface-soft`) / `#f2f2f2` (`--abb-surface-hover`) | `#262626` / `#2d2d2d`              | Segment hover highlight, calendar cells, `.abb-skeleton` |
| **Primary Ink**      | `#222222` (`--abb-ink`)                                              | `#f7f7f7`                          | Listing titles, prices, active category icons, headings  |
| **Muted Slate Ink**  | `#6a6a6a` (`--abb-ink-muted`)                                        | `#b0b0b0`                          | Dates, distances, fee descriptions, inactive rail items  |
| **Hairline Border**  | `#dddddd` (`--abb-border`)                                           | `#2e2e2e`                          | Structural dividers, input stacks, floating card frames  |
| **Rausch Coral**     | `#ff385c` (`--abb-rausch`) / hover `#e00b41`                         | `#ff385c` / hover `#ff5272`        | Search orb, saved heart fill, active progress accents    |
| **Reserve Gradient** | `--abb-rausch-gradient` (`#e61e4d → #d70466`)                        | `#ff385c → #d70466`                | Primary checkout / Reserve / Continue CTAs               |
| **Verified Emerald** | `#008a05` (`--abb-teal`, soft `#ecfaee`)                             | `#2dd46a` (soft `#143321`)         | Identity verified checkmarks, instant book confirmations |
| **Validation Error** | `#c13515` (`--abb-error`, soft `#fff4ed`)                            | `#ff8c7a` (soft `#3a1f1b`)         | Inline form validation errors & alert banners            |

---

## 3. Warm Geometric Typography & `1.75px` Hospitality Icons

- **Display & Headings (`--abb-font-display`)**: `"Plus Jakarta Sans", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif` — captures Airbnb Cereal VF's warm geometric circular counters and calm `600/700` weight discipline without proprietary binary fonts or Songti on CJK.
- **Body & Listing Meta (`--abb-font-sans`)**: `"Inter", "Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif` — calibrated to live `airbnb.com` `14px / 20px` body rhythm and crisp weight contrast (`600` location title vs `400` date line).
- **Tabular Pricing (`--abb-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` with `tabular-nums` for nightly pricing, calendar rates, star averages (`4.97`), and transparent tax/service fee totals.
- **1.75px Hospitality Iconography (`<AbbIcon>`)**: Clean `1.75px` rounded linear strokes (`lucide-react`) keep the category rail, top navigation, amenity checklists, and host messaging toolbar crisp and airy alongside full-bleed architectural imagery.

---

## 4. Measured Warm Ease-Out Motion & Interactive Edge States

| Token / Class         | Measured Spec                                    | Role                                                                            |
| :-------------------- | :----------------------------------------------- | :------------------------------------------------------------------------------ |
| `--abb-ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` (live `airbnb.com`) | All search pill elevation lifts, hover transitions, and tab indicator slides    |
| `--abb-dur-press`     | `150ms` (`scale(0.97)`)                          | Poised tactile confirmation on primary gradient CTAs and stepper buttons        |
| `--abb-dur-shadow`    | `200ms var(--abb-ease-standard)`                 | Search capsule & floating booking card shadow transitions                       |
| `--abb-dur-move`      | `250ms var(--abb-ease-standard)`                 | Category underline reveal, guest dropdown open, media hover scale (`1.03`)      |
| `.abb-heart-pop`      | `340ms cubic-bezier(0.34, 1.56, 0.64, 1)`        | Playful single-beat spring pop reserved strictly for saving a stay to Wishlists |
| `.abb-skeleton`       | `1.5s` pulse on `--abb-surface-hover`            | Loading shimmer placeholder rendered via `<AbbSkeleton>`                        |

### Core Edge States

- **`loading`**: `<AbbButton loading>` locks interaction (`aria-busy="true"`, `disabled`) and renders a crisp inline `Loader2` spinner without layout shift; pending listings render `<AbbSkeleton>`.
- **`error`**: `<AbbInput error="...">` switches border to `var(--abb-error)`, sets `aria-invalid="true"`, and renders an accessible `role="alert"` inline message.
- **`focus-visible`**: All interactive controls apply a `2px` `var(--abb-ink)` outline (`outline-offset: 2px`) on keyboard navigation.
- **Centered Auth Modal (`.abb-modal-sheet`)**: Sign-in overlays use `role="dialog"`, `aria-modal="true"`, backdrop click & `Escape` key dismissal, and real field validation before dispatch.

---

## 5. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** wrap resting discovery listing cards in gray card borders or heavy drop shadows — keep listing cards frameless (`16px` rounded media + clean text directly on the white/obsidian canvas).
- **DO NOT** paint whole page headers, badges, or category pills in `#ff385c` — Rausch Coral loses its luxury hospitality voltage if overused.
- **DO NOT** pin an always-visible login card onto the left half of an account settings page — follow real Airbnb by keeping Account & Preferences clean and launching Sign-In inside a centered modal on demand.
- **DO NOT** claim `.dark` is an official consumer `airbnb.com` mode — always disclose that Dark Mode is an extrapolated extension while Light Mode is official.
- **DO NOT** copy the trademarked Airbnb Bélo emblem — use the clean-room geometric roofline & arch mark (`<AbbRoofMark>`) and clean-room architectural SVG vignettes.
