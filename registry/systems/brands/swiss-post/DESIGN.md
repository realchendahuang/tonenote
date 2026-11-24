# DESIGN.md — Swiss Post Modernist Wayfinding Design System (`swiss-post`)

> Unofficial clean-room open-source study inspired by the **Swiss Post Design System** (`design-system.post.ch`, `github.com/swisspost/design-system`, and `post.ch`). Built around fictional logistics network **Helvetia Parcel (瑞士速递网络)** using open-source web fonts (`DM Sans`, `Noto Sans SC`, `JetBrains Mono`) with zero Swiss Post cross trademarks or proprietary Swiss Post Sans / Frutiger font binaries.

---

## 1. Design Philosophy: International Typographic Style Meets National Logistics

Swiss postal signage is engineered for split-second legibility across snow-dusted railway platforms, 24/7 station parcel lockers, high-speed automated sorting hubs (Härkingen, Daillens, Frauenfeld), handheld depot scanners, and four official federal languages (**Deutsch · Français · Italiano · English**). Every interface surface derives its authority from four modernist pillars:

1. **The Ironclad Yellow-Black Polarity Law (`#ffcc00` + `#050505`)**: Swiss Signal Yellow (`--swp-yellow`) is never decorative wallpaper—it is a high-visibility civic beacon strictly locked to pure jet black (`--swp-ink-on-yellow: #050505`). Together they achieve **`13.4:1` WCAG AAA** contrast, cutting effortlessly through sunlight glare on parcel terminals and dark night-depot screens alike. **White text (`#ffffff`) on Signal Yellow is strictly prohibited** (`1.56:1` catastrophic legibility failure).
2. **Crisp `2px` Architectural Geometry**: Rejecting bubbly `24px` consumer SaaS pills and soft floating drop-shadows, parcel cards, consignment tables, customs calculators, locker tiles, and signage badges adhere strictly to `--swp-radius-xs` (`2px`), `--swp-radius-sm` (`2px`), and `--swp-radius-md` (`4px`), anchored by bold `2px` borders (`--swp-border-strong`) and optional `4px` yellow top signage rails.
3. **Disciplined Swiss Neutral Tiers Across Day & Night Depots**: Light Mode organizes density across pure postal white (`--swp-bg-canvas: #ffffff`), warm Swiss limestone (`--swp-bg-subtle: #f0efed`), and structural rail grey (`--swp-bg-muted: #e4e3df`). Dark Mode (`color-scheme: dark`) pivots to warm night-depot charcoal (`#141412` / `#1f1f1c` / `#2b2b27`) so `#ffcc00` Signal Yellow remains electric without sterile blue-black harshness.
4. **Multilingual Wayfinding & Tabular Precision**: Because Swiss federal logistics operates simultaneously across German, French, Italian, and English labels of varying word length, layouts avoid fragile single-line chrome, pair bold geometric-humanist headings (`DM Sans`) with strict tabular numerals (`.swp-tabular` + `JetBrains Mono`) for consignment IDs, CH postal codes (`CH-8001`), weights, and CHF customs duties.

---

## 2. Complete Color Token Architecture (`:root` + `.dark`)

Every color value is exposed via scoped `--swp-*` CSS custom properties in `tokens.css`. Never substitute raw hex colors inside application components when a semantic token exists (the sole intentional invariant is `#050505` jet black paired directly on `#ffcc00` Signal Yellow).

### 2.1 Surface, Brand & Ink Token Table

| Semantic Role              | CSS Token                                    | Light (`:root`)       | Dark (`.dark`)            | Usage & WCAG Contrast Notes                            |
| :------------------------- | :------------------------------------------- | :-------------------- | :------------------------ | :----------------------------------------------------- |
| **Root Canvas**            | `--swp-bg` / `--swp-bg-canvas`               | `#ffffff`             | `#141412`                 | Primary document canvas (`>= 17.5:1` with primary ink) |
| **Parcel Card Surface**    | `--swp-bg-card`                              | `#ffffff`             | `#1f1f1c`                 | Tracking cards, customs calculator, locker picker      |
| **Subtle Stone Well**      | `--swp-bg-subtle`                            | `#f0efed`             | `#1f1f1c`                 | Filter bars, tariff summary wells, secondary panels    |
| **Muted Structural Rail**  | `--swp-bg-muted`                             | `#e4e3df`             | `#2b2b27`                 | Skeleton loaders, inactive progress rails, slots       |
| **Interactive Hover Well** | `--swp-bg-hover`                             | `#e9e8e4`             | `#2d2d28`                 | Ghost button & neutral row hover state                 |
| **Swiss Signal Yellow**    | `--swp-yellow`                               | `#ffcc00`             | `#ffcc00`                 | Primary CTA, signage header band, active hub pins      |
| **Yellow Hover / Active**  | `--swp-yellow-hover` / `--swp-yellow-active` | `#f0bf00` / `#d9ac00` | `#ffd633` / `#e6b800`     | Pressed & hovered Signal Yellow buttons                |
| **Soft Yellow Highlight**  | `--swp-yellow-soft`                          | `#fff6cc`             | `rgba(255, 204, 0, 0.16)` | Active consignment row & current scan stage fill       |
| **Ink on Signal Yellow**   | `--swp-ink-on-yellow`                        | `#050505`             | `#050505`                 | **Mandatory `13.4:1` WCAG AAA jet-black ink**          |
| **Sub-Ink on Yellow**      | `--swp-ink-on-yellow-sub`                    | `#292824`             | `#1f1e1a`                 | Secondary metadata on Signal Yellow (`10.2:1` AAA)     |
| **Contrast Black CTA**     | `--swp-black` / `--swp-black-hover`          | `#050505` / `#242421` | `#f7f6f2` / `#e4e3df`     | High-authority secondary controls & nav actions        |
| **Ink on Contrast Black**  | `--swp-ink-on-black`                         | `#ffffff`             | `#050505`                 | Inverted button & badge label (`19.7:1` Light)         |
| **Primary Content Ink**    | `--swp-ink`                                  | `#050505`             | `#f7f6f2`                 | Headlines, consignment numbers, totals                 |
| **Secondary Content Ink**  | `--swp-ink-secondary`                        | `#474642`             | `#d4d3cd`                 | Descriptions, hub routes, body copy (`9.4:1` Light)    |
| **Muted Metadata Ink**     | `--swp-ink-muted`                            | `#666560`             | `#a3a199`                 | Timestamps, form hints, column headers (`>= 5.8:1`)    |

### 2.2 Structural Borders, Focus Rings & Elevation Tokens

| Semantic Role         | CSS Token               | Light (`:root`)                        | Dark (`.dark`)                         | Purpose                                               |
| :-------------------- | :---------------------- | :------------------------------------- | :------------------------------------- | :---------------------------------------------------- |
| **Standard Border**   | `--swp-border`          | `#d4d3cd`                              | `#363630`                              | Card outlines, input resting strokes, dividers        |
| **Strong Structural** | `--swp-border-strong`   | `#050505`                              | `#737268`                              | Active selection frames, primary inputs, header rules |
| **Subtle Hairline**   | `--swp-border-subtle`   | `#e4e3df`                              | `#2b2b27`                              | Internal list separators & card footers               |
| **Focus Border**      | `--swp-border-focus`    | `#050505`                              | `#ffcc00`                              | High-contrast keyboard active field border            |
| **Dual Focus Halo**   | `--swp-shadow-focus`    | `0 0 0 2px #ffffff, 0 0 0 4px #050505` | `0 0 0 2px #141412, 0 0 0 4px #ffcc00` | Unmistakable keyboard focus ring across all controls  |
| **Card Shadow**       | `--swp-shadow-card`     | `0 1px 2px rgba(5, 5, 5, 0.06)`        | `0 2px 8px rgba(0, 0, 0, 0.45)`        | Subtle resting plane separation                       |
| **Elevated Shadow**   | `--swp-shadow-elevated` | `0 8px 24px -8px rgba(5, 5, 5, 0.14)`  | `0 12px 28px rgba(0, 0, 0, 0.6)`       | Priority interactive panels (tariff engine, lockers)  |

### 2.3 Logistics Semantic Status Tokens

| Status Category          | Accent Token          | Soft Background Token | High-Contrast Text Token | Light / Dark Accent Values     | Usage                                      |
| :----------------------- | :-------------------- | :-------------------- | :----------------------- | :----------------------------- | :----------------------------------------- |
| **Delivered / Cleared**  | `--swp-success`       | `--swp-success-soft`  | `--swp-success-ink`      | `#146b3a` / `#4ade80`          | Delivered parcels, MyBox ready, VAT paid   |
| **Customs Hold / Timer** | `--swp-warning`       | `--swp-warning-soft`  | `--swp-warning-ink`      | `#b35c00` / `#fbbf24`          | Border clearance review, 7-day locker hold |
| **Exception / Error**    | `--swp-danger`        | `--swp-danger-soft`   | `--swp-danger-ink`       | `#c4122e` / `#ff6b81`          | Invalid CH-PLZ, damaged parcel, redelivery |
| **Error Ring Shadow**    | `--swp-shadow-danger` | —                     | —                        | `rgba(196,18,46,0.2)` / `0.25` | Invalid text field outline highlight       |
| **Hub Scan / Dispatch**  | `--swp-info`          | `--swp-info-soft`     | `--swp-info-ink`         | `#005b96` / `#6ec6ff`          | Sorting center scans & routing advisories  |

### 2.4 WCAG 2.1 AA / AAA Verification Matrix

All core foreground/background combinations exceed WCAG AA (`>= 4.5:1` for normal copy, `>= 3.0:1` for UI accents) and reach AAA on primary signage surfaces:

- **Signal Yellow Primary CTA (Light & Dark)**: `#050505` on `#ffcc00` = **`13.4:1` (AAA)**
- **Primary Canvas Body Copy (Light)**: `#050505` on `#ffffff` = **`20.3:1` (AAA)**; `#666560` muted ink on `#ffffff` = **`5.88:1` (AA)**
- **Night Depot Canvas Body Copy (Dark)**: `#f7f6f2` on `#141412` = **`17.1:1` (AAA)**; `#a3a199` muted ink on `#141412` = **`7.22:1` (AAA)**
- **Card Surface Contrast (Dark)**: `#f7f6f2` on `#1f1f1c` = **`15.4:1` (AAA)**
- **Light / Dark Polarity Luminance Separation**: Light canvas `#ffffff` (`L = 1.000`) vs. Dark canvas `#141412` (`L = 0.007`), separation `0.993 >> 0.200`.

---

## 3. Typography System & Tabular Precision

To faithfully mirror the clean geometric-humanist authority of **Swiss Post Sans / Frutiger** without bundling proprietary font binaries, the system pairs **DM Sans** (open-source geometric-humanist sans with clean circular counters and decisive heavy weights) with **Noto Sans SC** and **JetBrains Mono**:

| Token                | Font Stack                                                                                | Weights Used               | Application                                               |
| :------------------- | :---------------------------------------------------------------------------------------- | :------------------------- | :-------------------------------------------------------- |
| `--swp-font-display` | `"DM Sans", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif` | `700`, `800`, `900`        | Hero headlines, hub signage titles, tariff grand totals   |
| `--swp-font-sans`    | `"DM Sans", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif` | `400`, `500`, `600`, `700` | Navigation links, service copy, forms, footer menus       |
| `--swp-font-mono`    | `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`              | `400`, `600`, `700`        | Consignment IDs (`HP-99.40.8214.03`), `CH-8001`, CHF sums |

### Typographic Hierarchy & Formatting Discipline

- **Signage Display (`32px–48px`)**: Weight `800–900`, tight `-0.03em` tracking, line-height `1.05`. Never wrap headlines in italic or decorative gradient text fills.
- **Section Headings (`20px–28px`)**: Weight `800–900`, `-0.02em` tracking, always left-aligned to reinforce the Swiss International Style vertical axis.
- **Kicker & Wayfinding Labels (`10px–12px`)**: Rendered in `--swp-font-mono`, uppercase, `0.06em–0.12em` tracking, bold (`700–800`), functioning like physical mailbag routing tags.
- **Mandatory Tabular Numerals (`.swp-tabular`)**: Every consignment reference, weight (`2.40 kg`), dimension (`34 × 24 × 16 cm`), VAT rate (`8.1%`), CHF tariff total, and compartment count (`14 FREE`) enforces `font-variant-numeric: tabular-nums` so columns never jitter during interactive updates.

---

## 4. Official `post.ch` Shell Grammar & Modular Grid

Authentic Swiss Post web applications follow a distinctive top-down structural rhythm rather than generic centered SaaS boxes:

1. **Full-Bleed Signal Yellow Signage Header (`.swp-signage-band`)**:
   - Anchored at the viewport top with a crisp `2px solid #050505` bottom rule.
   - Left zone: Directional `HelvetiaParcelMark` emblem locked inside a `#050505` square alongside the bold wordmark.
   - Center `<nav>`: Explicit horizontal postal task links (`Send · Receive · Track · MyBox 24/7 · Customs`) rendered strictly in `#050505` with an active `3px` black underline indicator.
   - Right utility zone: Compact Swiss 4-language switcher (`DE · FR · IT · EN`) where the active locale inverts cleanly to `#050505` fill with `#ffcc00` text, followed by a high-contrast black CTA (`Ship a Parcel`).
2. **Asymmetric 12-Column Swiss Grid**:
   - Uses `max-w-6xl` containers with `7/5` and `5/7` splits paired against strong horizontal hairlines so dense operational controls (lookup input, tariff sliders, sorting corridor map) breathe cleanly across desktop and `390px` mobile viewports (`min-w-0` on every flex/grid child).
3. **Sharp `2px` Parcel Cards (`--swp-radius-xs`, `--swp-radius-sm`, `--swp-radius-md`)**:
   - Primary cards carry an optional `4px` solid `--swp-yellow` top strip (`accentTop`) echoing physical shipping labels and railway timetables.
4. **Multi-Column Civic Postal Footer**:
   - Grounded in subtle stone (`--swp-bg-subtle`) with a bold `2px` top structural rule (`--swp-border-strong`), organizing links into 4 operational columns (**Private Customers**, **Business & Customs**, **MyBox & Branches**, **About Helvetia Parcel**) plus the federal 4-language bar and statutory links.

---

## 5. Signature Logistics Visualizations & Core Workflows

### 5.1 Swiss National Sorting Corridor SVG Schematic

To move beyond static text boxes, postal portals and dispatch workspaces feature an interactive **Swiss National Sorting Corridor SVG Map** connecting Switzerland's real rail-parcel backbone:

- **Primary Hubs**: `Genève Cornavin (CH-1201)` ↔ `Bern Bahnhof (CH-3011)` ↔ `Härkingen National Hub (CH-4622)` ↔ `Basel SBB Customs (CH-4051)` & `Zürich HB / Mülligen (CH-8001)`.
- **Visual Grammar**: Crisp `2px` jet-black trunk rails, `#ffcc00` Signal Yellow active routing segments, square hub badges (`2px` radius) for national sorting hubs, circular pins for station terminals, and subtle alpine topographic contour strokes (`--swp-border`) in the background.
- **Interactivity**: Selecting any hub node surfaces live parcel throughput, evening drop-off cut-off (`18:00` Priority), electric fleet coverage, and 24/7 MyBox capacity without leaving the viewport.

### 5.2 Real-Time Customs & Postage Tariff Engine

- Supports **CH Domestic**, **EU Cross-Border**, and **Global Priority** zones across `<= 2kg`, `<= 10kg`, and `<= 30kg` weight tiers with live Priority Express toggle.
- Automatically computes itemized **Base Postage**, **Priority Surcharge**, **Customs Clearance Fee**, and **8.1% Swiss Import VAT** whenever cross-border declared goods exceed the `CHF 65` threshold, pinning the final sum in a `#ffcc00` / `#050505` tabular badge.

### 5.3 24/7 MyBox Locker Selector & 5-Stage Consignment Tracker

- Station picker lists live compartment counts across `S / M / L` sizes, disabling exhausted sizes cleanly while updating reservation confirmation notices in real time.
- Consignment timeline renders 5 deterministic stages (`Accepted -> Härkingen Hub -> Depot Van -> MyBox Locker -> Collected`) with live simulated scan advancement and instant delivery redirection (`MyBox Locker`, `Doorstep Drop-Off`, `Next Business Day`).

---

## 6. Mechanical Motion Choreography & Interactive States

Swiss Post motion mirrors an electromechanical SBB/postal split-flap display—immediate, crisp, and completely free of spring overshoot:

| Token              | Value                        | Usage                                               |
| :----------------- | :--------------------------- | :-------------------------------------------------- |
| `--swp-dur-snap`   | `120ms`                      | Button hover/active inversions, tab switches, focus |
| `--swp-dur-select` | `180ms`                      | Locker tile & hub node selection transitions        |
| `--swp-dur-scan`   | `220ms`                      | Consignment lookup card & scan timeline entry       |
| `--swp-ease-grid`  | `cubic-bezier(0.2, 0, 0, 1)` | Decisive deceleration with zero elastic bounce      |

### Keyframes & Accessibility Discipline

- **Scoped Keyframes**: `swp-scan-slide` (subtle `5px` upward settle), `swp-beacon` (live transit dot pulse), `swp-spin` (loading spinner), and `swp-skeleton` (tabular placeholder shimmer).
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` collapses `.swp-snap` transitions and all 4 keyframe animations to `0.01ms` immediately.
- **Validation & Focus**: All interactive controls apply `.swp-snap` to expose `--swp-shadow-focus` on `:focus-visible`. Invalid inputs apply `.swp-input-error`, `aria-invalid="true"`, and a concrete `role="alert"` message styled in `--swp-danger-soft` / `--swp-danger-ink`.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

- **NEVER** place white text (`#ffffff`) or pale grey icons on `#ffcc00` Swiss Signal Yellow (`1.56:1` contrast failure). Always pair `#ffcc00` exclusively with `#050505` jet black (`13.4:1` AAA).
- **NEVER** inflate buttons or parcel cards into bubbly `24px` or `9999px` consumer SaaS pills—preserve disciplined `2px–4px` sharp Swiss geometry (`--swp-radius-sm`, `--swp-radius-md`).
- **NEVER** fall back to generic `Inter`-only typography or bury consignment IDs, `CH-PLZ` codes, and `CHF` currency amounts inside variable-width body copy; enforce `--swp-font-sans` (`DM Sans`), `--swp-font-mono` (`JetBrains Mono`), and `.swp-tabular`.
- **NEVER** leak self-referential specification jargon (contrast ratios, viewport pixel counts, grid specs, or clean-room disclaimers) inside end-user product UI screens.
- **NEVER** embed official Swiss Post cross trademarks, PostHorn logos, or proprietary Swiss Post Sans / Frutiger font binaries; always use the clean-room `HelvetiaParcelMark` directional parcel emblem.

---

## 8. Component Anatomy & Reference Implementation Matrix

Each primitive exported from `primitives.tsx` enforces Swiss Post's contrast polarity, `2px` sharp geometry, and keyboard accessibility out of the box:

| Component      | Variants / Props                                                                            | Visual Contract                                                                                   | Accessibility Guarantee                                                           |
| :------------- | :------------------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------------------ | :-------------------------------------------------------------------------------- |
| `SwpButton`    | `yellow` · `black` · `outline` · `ghost` · `danger` · `sm/md/lg` · `loading`                | `2px` radius (`--swp-radius-sm`), `2px` solid borders, `#050505` jet-black text on `--swp-yellow` | Minimum `36px–48px` tap target, `aria-busy`, `<SwpSpinner>`, `--swp-shadow-focus` |
| `SwpTextField` | `id` · `label` · `hint` · `error` · `disabled`                                              | `2px` `--swp-border-strong` frame; error applies `.swp-input-error` + `4px` left danger rail      | Linked `aria-describedby` (`hint` + `error`), `aria-invalid`, `role="alert"`      |
| `SwpBadge`     | `yellow` · `black` · `success` · `warning` · `error` · `info` · `neutral` · `dot` · `pulse` | Crisp `2px` rectangular stamp echoing sorting bin labels                                          | High-contrast semantic ink paired with soft backgrounds                           |
| `SwpCard`      | `accentTop` · `subtle` · `elevated`                                                         | `2px` parcel container with optional `4px` solid `--swp-yellow` top wayfinding bar                | Semantic card boundaries remain crisp in both `:root` and `.dark`                 |
| `SwpSwitch`    | `checked` · `onChange` · `ariaLabel`                                                        | Square-chamfered industrial toggle inverting cleanly to `--swp-yellow`                            | `role="switch"`, `aria-checked`, keyboard toggle & focus halo                     |
| `SwpNotice`    | `success` · `warning` · `error` · `info` · `title`                                          | Left `4px` solid semantic stripe + soft surface tint                                              | Explicit icon + bold title + concrete remediation text                            |
| `SwpSkeleton`  | `className`                                                                                 | `--swp-bg-muted` shimmer block (`swp-shimmer`)                                                    | `aria-hidden="true"`, collapses under reduced motion                              |

---

## 9. Dark Mode Night Depot & Multilingual Resilience

### 9.1 Night Depot Surface Strategy (`.dark`)

Automated Swiss parcel hubs run their peak sorting waves between `21:00` and `05:00 CET`. Dark Mode therefore uses warm night-depot charcoals (`--swp-bg-canvas: #141412`, `--swp-bg-card: #1f1f1c`, `--swp-bg-muted: #2b2b27`) rather than cold blue-black OLED palettes:

- **Signal Yellow Invariance**: `--swp-yellow` stays `#ffcc00` and `--swp-ink-on-yellow` stays `#050505` across both modes so depot operators never re-learn primary action affordances at night.
- **Inverted Secondary Actions**: `--swp-black` flips to warm ivory `#f7f6f2` with `--swp-ink-on-black: #050505`, maintaining crisp authority without disappearing into the `#141412` canvas.
- **Luminous Focus Ring**: `--swp-border-focus` shifts from `#050505` to `#ffcc00`, ensuring keyboard navigation stands out instantly on dark sorting terminals.

### 9.2 Four-Language Federal Expansion (`DE · FR · IT · EN` + `ZH`)

German (`Sendungen verfolgen`, `Zoll & Tarife`) and French (`Suivre un envoi`, `Douane & Tarifs`) labels frequently expand `25–35%` wider than English equivalents. Follow three defensive layout rules:

1. Allow navigation strips, status filter bars, and CTA rows to wrap naturally (`flex-wrap`) with generous gaps rather than clipping text inside fixed pixel widths.
2. Separate alphanumeric telemetry (`HP-99.40.8214.03`, `CH-8001`, `CHF 46.20`) into dedicated `--swp-font-mono` / `.swp-tabular` columns so localized prose never shifts numeric alignment.
3. Place `min-w-0` on every flex and grid container inside narrow mobile cards so long compound German nouns or postal station names wrap cleanly without horizontal scroll overflow.
