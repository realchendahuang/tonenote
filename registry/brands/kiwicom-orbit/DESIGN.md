# DESIGN.md — Kiwi.com Orbit Design System (Wayfare Transit Spec)

> Unofficial clean-room token-normalized study grounded in **Kiwi.com Orbit** (`github.com/kiwicom/orbit`, `orbit.kiwi`, `@kiwicom/orbit-design-tokens`, MIT). Engineered for high-trust multi-carrier travel search, virtual-interlining itinerary comparison, baggage/carrier badge clarity, multi-leg route timelines, and step-by-step booking checkout: unmistakable Kiwi Product Teal (`#00a58e` accent paired with WCAG 2.1 AA calibrated `#007f6d` Light and `#2cd1ba` Dark CTAs), crisp Cloud Light (`#f5f7f9`) and deep Ink (`#252a31`) surfaces, cohesive midnight-slate Dark mode (`#11161c` / `#19212a` / `#222d39`), and `Roboto` + `JetBrains Mono` wayfinding typography. All entities (`Wayfare Transit` / 远途航旅) and carrier codes (`NORD-412`, `AERO-708`, `VELO-29`) are clean-room fictional domains with zero Kiwi.com or airline trademarks.

---

## 1. Philosophy & Visual Thesis: Low-Anxiety Clarity for Complex Journeys

Booking multi-leg travel is one of the highest-stress consumer workflows on the web. Travelers juggle time zones, virtual interlining self-transfers, strict cabin-bag dimensions, transit visas, and changing fare buckets—often on a `390px` phone screen in a crowded departure hall. Kiwi.com Orbit earned international acclaim by stripping away promotional travel clutter and treating every booking screen like precision airport wayfinding signage.

1. **Cloud Light Canvas & Crisp White Itinerary Islands (`#f5f7f9` → `#ffffff` → `#e8edf1`)**: Orbit separates every selectable journey onto a clean `--orb-surface` card (`#ffffff` light / `#19212a` dark) with soft `--orb-radius-lg` (`12px`) corners and subtle `--orb-shadow-card` depth over a cool Cloud Light canvas (`--orb-bg: #f5f7f9`). Elevated secondary filters and baggage pills step gently to Cloud Normal (`--orb-surface-elevated: #e8edf1`), keeping visual hierarchy effortless without heavy dark dividers.
2. **Signature Product Teal Calibrated for Real Accessibility (`#00a58e` + AA `#007f6d` / `#2cd1ba`)**: Kiwi Product Teal (`--orb-brand-teal: #00a58e`) gives Orbit its unmistakable travel identity—appearing on active route connectors, booking stepper rails, focus outlines, and brand accents. Because raw `#00a58e` with white text measures only `3.15:1` (failing WCAG AA for normal button labels), Orbit's primary action fill shifts cleanly to `--orb-primary` (`#007f6d`, `4.93:1` on white) in Light Mode and luminous `#2cd1ba` with deep pine ink `--orb-ink-on-primary` (`#081f1c`, `8.94:1`) in Dark Mode.
3. **Wayfinding Hierarchy for Multi-Leg Information**: Every itinerary card answers four questions in under two seconds: _When do I leave and arrive?_ (bold tabular clocks + monospace IATA codes), _How do legs connect?_ (dashed route rail + stop count badge), _What is included?_ (explicit cabin/checked baggage and disruption-protection badges), and _What is the true total price?_ (right-aligned tabular fare + single primary CTA).
4. **Honest Semantic Signals Over Urgency Dark Patterns**: Color communicates operational travel reality—never fake countdown timers. Info Blue (`--orb-info`) marks Virtual Interlining Guarantees, Success Green (`--orb-success`) confirms direct flights and included baggage, Warning Amber (`--orb-warning`) flags tight self-transfer layovers or terminal changes, Danger Red (`--orb-danger`) warns of transit visa checks or invalid passport fields, and Bundle Violet (`--orb-bundle`) distinguishes flexible Plus fare tiers.

---

## 2. Color & Surface Hierarchy (`:root` Light Default + `.dark` Midnight Terminal)

Every Cloud surface, Product Teal action fill, travel status ramp, ink tier, border, and shadow token is mirrored symmetrically across Light Mode (`:root`, official Orbit default) and Dark Mode (`.dark`, cohesive midnight-terminal slate). All 27 semantic token rows below map 1:1 to `tokens.css`:

| CSS Token (`tokens.css`)                      | Light Mode (`:root`, Default)           | Dark Mode (`.dark`)                     | Travel & Booking Semantic Role                                                            |
| :-------------------------------------------- | :-------------------------------------- | :-------------------------------------- | :---------------------------------------------------------------------------------------- |
| `--orb-bg`                                    | `#f5f7f9`                               | `#11161c`                               | Cloud Light / Midnight Slate page backdrop framing itinerary cards                        |
| `--orb-surface`                               | `#ffffff`                               | `#19212a`                               | Primary itinerary cards, route timelines, booking checkout panels                         |
| `--orb-surface-elevated`                      | `#e8edf1`                               | `#222d39`                               | Cloud Normal filter chips, secondary buttons, baggage allowance trays, skeletons          |
| `--orb-surface-hover`                         | `#dce3ea`                               | `#2b3847`                               | Interactive chip hover, row hover, and secondary button hover fill                        |
| `--orb-surface-inset`                         | `#eef2f6`                               | `#0d1217`                               | Recessed origin/destination search fields, passenger form wells, stepper track            |
| `--orb-surface-code`                          | `#eff3f6`                               | `#141b23`                               | Monospace PNR locator boxes, IATA flight code strips, fare breakdown totals               |
| `--orb-ink`                                   | `#252a31`                               | `#f1f5f8`                               | Deep Orbit Ink for departure times, airport names, prices, and headings                   |
| `--orb-ink-secondary`                         | `#455365`                               | `#c4d0dc`                               | Carrier details, baggage dimensions, transfer instructions, body prose                    |
| `--orb-ink-muted`                             | `#536378`                               | `#98aabf`                               | Flight durations, terminal numbers, tax footnotes, secondary helper text                  |
| `--orb-brand-teal`                            | `#00a58e`                               | `#00a58e`                               | Signature Kiwi Product Teal for route rails, active stepper lines, focus borders          |
| `--orb-primary` / `--orb-primary-hover`       | `#007f6d` / `#006b5c`                   | `#2cd1ba` / `#48dec9`                   | AA-calibrated primary booking CTA fill and hover state                                    |
| `--orb-primary-ink` / `--orb-primary-soft`    | `#006e5e` / `rgba(0, 165, 142, 0.13)`   | `#5eead4` / `rgba(0, 165, 142, 0.18)`   | Teal text links, included baggage badges, active step labels, selection washes            |
| `--orb-ink-on-primary`                        | `#ffffff`                               | `#081f1c`                               | High-contrast button foreground on `--orb-primary` and `--orb-primary-hover`              |
| `--orb-info` / `--orb-info-hover`             | `#0169bc` / `#00589e`                   | `#0169bc` / `#0a78cf`                   | Disruption-protection & guarantee CTA fill (`--orb-ink-on-info`: `#ffffff`)               |
| `--orb-info-ink` / `--orb-info-soft`          | `#015ca6` / `rgba(1, 114, 203, 0.13)`   | `#80c5ff` / `rgba(45, 148, 232, 0.18)`  | Virtual interlining badges, rail-link tags, boarding info callouts                        |
| `--orb-success` / `--orb-success-hover`       | `#1e7c30` / `#186627`                   | `#1e7c30` / `#218434`                   | Confirmed ticket & direct-route positive action (`--orb-ink-on-success`: `#ffffff`)       |
| `--orb-success-ink` / `--orb-success-soft`    | `#1b6e2a` / `rgba(40, 161, 56, 0.13)`   | `#7ee391` / `rgba(62, 201, 88, 0.18)`   | Direct-flight pills, free cancellation tags, verified passport status                     |
| `--orb-warning` / `--orb-warning-hover`       | `#f29b1d` / `#df860a`                   | `#f29b1d` / `#ffa933`                   | Self-transfer & tight layover warning CTA (`--orb-ink-on-warning`: `#1d2228` / `#11161c`) |
| `--orb-warning-ink` / `--orb-warning-soft`    | `#804900` / `rgba(242, 155, 29, 0.16)`  | `#ffc566` / `rgba(242, 155, 29, 0.18)`  | Self-transfer layover alerts, terminal-change badges, low-seat notices                    |
| `--orb-danger` / `--orb-danger-hover`         | `#c91c1c` / `#ad1515`                   | `#c91c1c` / `#d92626`                   | Cancel booking / critical alert fill (`--orb-ink-on-danger`: `#ffffff`)                   |
| `--orb-danger-ink` / `--orb-danger-soft`      | `#b01818` / `rgba(210, 28, 28, 0.13)`   | `#ffa1a1` / `rgba(232, 84, 84, 0.18)`   | Visa requirement warnings, missed-connection notices, inline `role="alert"` validation    |
| `--orb-bundle` / `--orb-bundle-ink`           | `#5d3fd3` / `#4c2fb8`                   | `#9c82f7` / `#cfc2ff`                   | Flexible Plus fare bundle badges and priority boarding chips (`--orb-bundle-soft` tint)   |
| `--orb-border` / `--orb-border-strong`        | `#d6dee6` / `#bac7d5`                   | `#2c3947` / `#3e4f63`                   | Itinerary card outlines, dashed route connectors, input control frames                    |
| `--orb-border-focus` / `--orb-border-danger`  | `#00a58e` / `rgba(201, 28, 28, 0.55)`   | `#48dec9` / `rgba(255, 161, 161, 0.55)` | Keyboard focus border and invalid passenger field border                                  |
| `--orb-divider`                               | `rgba(37, 42, 49, 0.1)`                 | `rgba(241, 245, 248, 0.1)`              | Soft horizontal dividers separating route legs and checkout line items                    |
| `--orb-shadow-card` / `--orb-shadow-elevated` | Soft Cloud Light lift (`8%` Ink shadow) | Crisp dark card depth + 4% hairline     | Resting itinerary cards vs active selected fare drawers and dropdowns                     |
| `--orb-shadow-focus` / `--orb-shadow-danger`  | `0 0 0 3px rgba(0, 165, 142, 0.34)`     | `0 0 0 3px rgba(72, 222, 201, 0.38)`    | High-visibility `3px` teal focus halo and destructive validation glow                     |

---

## 3. Typography & CJK Discipline

International travel interfaces combine Latin airport names, three-letter IATA codes (`PRG`, `ZRH`, `NRT`), 24-hour timetable clocks (`08:40 → 23:15+1`), currency figures (`€428`), and Simplified Chinese baggage/visa explanations within every single card:

- **Primary Travel Interface Stack (`--orb-font-sans`)**: `"Roboto", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Roboto is Orbit's official web and Android typeface—delivering friendly geometric curves, crisp medium (`500`) and bold (`700`) weight separation, and natural bilingual pairing with `"PingFang SC"`, `"Noto Sans SC"`, and `"Hiragino Sans GB"` so Chinese itinerary notes never fall back to jagged serif glyphs.
- **Timetable, IATA & Locator Stack (`--orb-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`. Used for three-letter IATA airport codes (`PRG`), flight numbers (`NORD-412`), booking PNR locators (`WF-849KQ`), baggage dimension specs (`55 × 40 × 23 cm`), and terminal/gate codes (`T2 · B14`).
- **CJK Line-Height & Scannability**: Keep short timetable labels and badges tight (`1.25–1.35`), while Chinese layover advisories, self-transfer instructions, and fare refund rules maintain `line-height: 1.6` so anxious travelers can read multi-clause policies effortlessly on small screens.
- **Strict Tabular Figures (`.orb-tabular`)**: Apply `.orb-tabular` (`font-variant-numeric: tabular-nums`) to every departure/arrival clock, flight duration (`14h 35m`), baggage weight (`23 kg`), and price (`€428`) so stacked itinerary cards align down to the pixel.

| Type Role                       | Font Token        | Size / Line-Height   | Weight    | Travel & Booking Application                                             |
| :------------------------------ | :---------------- | :------------------- | :-------- | :----------------------------------------------------------------------- |
| **Search Hub Display Heading**  | `--orb-font-sans` | `22px–28px` / `1.2`  | `700`     | Travel hub hero headline, booking confirmation title                     |
| **Itinerary Departure / Price** | `--orb-font-sans` | `17px–20px` / `1.2`  | `700`     | Primary flight times (`08:40`), right-aligned fare totals (`€428`)       |
| **Card Title & Leg City**       | `--orb-font-sans` | `14px–15px` / `1.35` | `600–700` | Route headers (`Prague → Tokyo`), booking stepper titles, alert headings |
| **Body, Baggage & Form Label**  | `--orb-font-sans` | `12px–13px` / `1.55` | `400–500` | Transfer explanations, input labels, filter checkboxes, fare inclusions  |
| **IATA / Flight / Spec Mono**   | `--orb-font-mono` | `11px–12px` / `1.4`  | `500–600` | `PRG`, `ZRH`, `NRT`, `NORD-412`, `55×40×23 cm`, PNR booking locators     |

---

## 4. Layout Rhythm, Density & 390px Safety

1. **Ergonomic Travel Touch Targets**: Unlike ultra-compact IDE tools, Orbit sizes controls for thumb-friendly travel booking across desktop and mobile: `--orb-control-h-sm` (`32px`) for compact filter pills and secondary actions, `--orb-control-h` (`40px`) for standard booking buttons and sort tabs, and `--orb-control-h-lg` (`44px`) for primary search submits, route-swap controls, and checkout form inputs.
2. **Friendly Geometric Radii**: Use `--orb-radius-sm` (`6px`) for badges, inputs, and standard buttons, `--orb-radius-md` (`8px`) for nested fare-bundle options and alert strips, `--orb-radius-lg` (`12px`) for top-level itinerary cards and booking containers, and `--orb-radius-pill` (`9999px`) for baggage chips, live fare-lock pills, and toggle switches.
3. **Itinerary Card Split Rhythm**: On desktop (`md:`/`lg:`), pair a left multi-leg route visual (`flex-1 min-w-0`) with a dashed vertical divider and a dedicated right-hand price & CTA column (`md:w-[196px]`). On `390px`–`540px` viewports, stack the fare column cleanly underneath with a horizontal `--orb-divider` so departure clocks, IATA tags, and prices never collide.
4. **390px & 540px Mobile Overflow Safety**:
   - Every scene wrapper sets `overflow-x-hidden` and all CSS Grid / Flexbox children carry `min-w-0`.
   - Per-leg baggage specification tables and itemized fare breakdown tables sit inside `overflow-x-auto` containers with crisp horizontal scrolling.
   - Multi-step `<OrbStepper>` headers wrap gracefully or render compact numbered step pills on narrow screens without clipping step labels.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **Clean-Room Brand Mark & Icons**: `WayfareArcMark` (dual orbital arc with teal waypoint dot, zero Kiwi.com or airline marks) and `OrbIcon` wrapping `lucide-react` at `1.75px` wayfinding stroke width (`xs:14px`, `sm:16px`, `md:18px`, `lg:22px`).
- **Travel Action Controls**: `OrbButton` (`primary`, `secondary`, `info`, `success`, `warning`, `danger`, `subtle`) across `sm (32px)`, `md (40px)`, and `lg (44px)` with `.orb-btn-motion`, `.orb-focus-ring`, and embedded `OrbSpinner`.
- **Itinerary & Booking Primitives**: `OrbCard` (`--orb-surface` + `--orb-radius-lg` + `--orb-shadow-card` + optional teal active outline), `OrbBadge` (carrier, baggage, direct, self-transfer, and Plus bundle pills with icon & interactive filter support), `OrbAlert` (four-tone travel advisory banners for disruption protection, self-transfer layovers, and visa alerts), `OrbStepper` (interactive 4-step booking progress bar with completed/active/upcoming states), `OrbSegmented` (trip-type and Best/Cheapest/Fastest sort switcher), `OrbInput` (44px validated passenger/route field with `aria-invalid` and `role="alert"`), `OrbSwitch`, and `OrbSkeleton`.

### 7-State Interactive Boundary Matrix

| Component                  | Default                                                            | Hover                           | Focus-Visible                                                  | Active / Selected                                  | Disabled / Loading / Error                                                   |
| :------------------------- | :----------------------------------------------------------------- | :------------------------------ | :------------------------------------------------------------- | :------------------------------------------------- | :--------------------------------------------------------------------------- |
| **`OrbButton` Primary**    | `--orb-primary` + `--orb-ink-on-primary` (`4.93:1` L / `8.94:1` D) | `--orb-primary-hover` (`140ms`) | `.orb-focus-ring`: `--orb-border-focus` + `--orb-shadow-focus` | Subtle press settle                                | `opacity-45 cursor-not-allowed`; `loading` shows `OrbSpinner` + `aria-busy`  |
| **`OrbButton` Secondary**  | `--orb-surface-elevated` + `1px` `--orb-border` + `--orb-ink`      | `--orb-surface-hover` (`140ms`) | `--orb-shadow-focus` `3px` teal halo                           | `--orb-primary-soft` + teal border                 | Maintains exact `32px/40px/44px` height in all states                        |
| **`OrbInput`**             | `--orb-surface-inset` + `1px` `--orb-border-strong` (`44px` H)     | `--orb-border-focus`            | `.orb-input-shell:focus-within` teal border + `3px` ring       | Caret active                                       | `.orb-input-error` (`--orb-danger` + `--orb-shadow-danger`) + `role="alert"` |
| **`OrbBadge` Interactive** | Semantic soft tint + AA `-ink`, `--orb-radius-pill`                | Subtle border emphasis          | `.orb-focus-ring`                                              | `aria-pressed="true"` + teal border                | Clear icon + text label (never color-only meaning)                           |
| **`OrbStepper` Step**      | Numbered circle + muted label (`--orb-surface-elevated`)           | `--orb-surface-hover`           | `.orb-focus-ring`                                              | Completed `--orb-primary` check / Active teal ring | Keyboard navigable across completed & current checkout stages                |

### Calm Wayfinding Motion Choreography

| Token              | Value                            | Choreography Role                                                                                         |
| :----------------- | :------------------------------- | :-------------------------------------------------------------------------------------------------------- |
| `--orb-dur-fast`   | `140ms`                          | Button hover fills, baggage toggle switches, sort tab transitions (`.orb-btn-motion`, `.orb-input-shell`) |
| `--orb-dur-card`   | `200ms`                          | Multi-leg timeline drawer reveals and step view entries (`.orb-card-in`)                                  |
| `--orb-ease-orbit` | `cubic-bezier(0.22, 1, 0.36, 1)` | Confident, gentle ease-out deceleration tailored for scanning itineraries without eye strain              |

All transitions and keyframes (`orb-card-in`, `orb-pulse-fare`, `orb-spin`, `orb-shimmer`) collapse to `0.01ms` and `1` iteration under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background pair across Light Mode (`:root`, default) and Dark Mode (`.dark`) is mathematically calibrated to exceed **WCAG 2.1 AA (`>= 4.5:1`)** for all normal and small travel UI copy, including muted flight durations on elevated chips, hover button fills, and alpha-composited baggage badges:

- **Light Mode (`:root`, Default) Surface & Ink Contrast**:
  - `--orb-ink` (`#252a31`) on `--orb-bg` (`#f5f7f9`) = **`13.45:1`** (AAA); on `--orb-surface` (`#ffffff`) = **`14.44:1`**; on `--orb-surface-elevated` (`#e8edf1`) = **`12.25:1`**.
  - `--orb-ink-secondary` (`#455365`) on `--orb-surface` (`#ffffff`) = **`7.84:1`**; on `--orb-surface-elevated` (`#e8edf1`) = **`6.65:1`**.
  - `--orb-ink-muted` (`#536378`) on `--orb-bg` (`#f5f7f9`) = **`5.71:1`**; on `--orb-surface` (`#ffffff`) = **`6.13:1`**; on `--orb-surface-elevated` (`#e8edf1`) = **`5.20:1`**; on `--orb-surface-inset` (`#eef2f6`) = **`5.45:1`**.
- **Dark Mode (`.dark`) Surface & Ink Contrast**:
  - `--orb-ink` (`#f1f5f8`) on `--orb-bg` (`#11161c`) = **`16.58:1`** (AAA); on `--orb-surface` (`#19212a`) = **`14.82:1`**; on `--orb-surface-elevated` (`#222d39`) = **`12.75:1`**.
  - `--orb-ink-secondary` (`#c4d0dc`) on `--orb-surface` (`#19212a`) = **`10.37:1`**; on `--orb-surface-elevated` (`#222d39`) = **`8.92:1`**.
  - `--orb-ink-muted` (`#98aabf`) on `--orb-bg` (`#11161c`) = **`7.65:1`**; on `--orb-surface` (`#19212a`) = **`6.84:1`**; on `--orb-surface-elevated` (`#222d39`) = **`5.88:1`**; on `--orb-surface-inset` (`#0d1217`) = **`7.92:1`**.
- **Product Teal & Semantic CTAs (Both Polarities)**:
  - Light Primary: `--orb-ink-on-primary` (`#ffffff`) on `--orb-primary` (`#007f6d`) = **`4.93:1`** (hover `#006b5c` = **`6.45:1`**). Raw `#00a58e` (`--orb-brand-teal`) is strictly reserved for non-text route connectors, active borders, and vector icons.
  - Dark Primary: `--orb-ink-on-primary` (`#081f1c`) on `--orb-primary` (`#2cd1ba`) = **`8.94:1`** (hover `#48dec9` = **`10.28:1`**) — luminous midnight-cabin legibility without glare.
  - Info Guarantee: `--orb-ink-on-info` (`#ffffff`) on `--orb-info` (`#0169bc`) = **`5.60:1`** (Light hover `#00589e` = **`7.27:1`**, Dark hover `#0a78cf` = **`4.56:1`**).
  - Success Direct: `--orb-ink-on-success` (`#ffffff`) on `--orb-success` (`#1e7c30`) = **`5.28:1`** (Light hover `#186627` = **`7.08:1`**, Dark hover `#218434` = **`4.71:1`**).
  - Warning Self-Transfer: `--orb-ink-on-warning` (`#1d2228` Light / `#11161c` Dark) on `--orb-warning` (`#f29b1d`) = **`7.23:1`** Light / **`8.21:1`** Dark (never white text on amber!).
  - Danger Critical: `--orb-ink-on-danger` (`#ffffff`) on `--orb-danger` (`#c91c1c`) = **`5.73:1`** (Light hover `#ad1515` = **`7.32:1`**, Dark hover `#d92626` = **`4.93:1`**).
- **Alpha-Composited Travel Badges & Alerts**:
  - Light mode badges on `--orb-surface` (`#ffffff`): Primary `#006e5e` = **`5.37:1`** (and **`4.62:1`** even on `--orb-surface-elevated`), Info `#015ca6` = **`5.69:1`**, Success `#1b6e2a` = **`5.50:1`**, Warning `#804900` = **`6.46:1`**, Danger `#b01818` = **`5.67:1`**, Bundle `#4c2fb8` = **`7.14:1`**.
  - Dark mode badges on `--orb-surface-elevated` (`#222d39`, worst-case lighter dark backdrop): Primary `#5eead4` = **`7.33:1`**, Info `#80c5ff` = **`5.85:1`**, Success `#7ee391` = **`6.29:1`**, Warning `#ffc566` = **`6.48:1`**, Danger `#ffa1a1` = **`5.97:1`**, Bundle `#cfc2ff` = **`6.29:1`**.
- **Light/Dark Polarity Luminance Separation**: Cloud Light `#f5f7f9` (`L=0.928`) vs Midnight Slate `#11161c` (`L=0.008`) produces a `0.920` relative luminance gap with zero polarity inversion.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** place white text on raw Kiwi Product Teal `#00a58e` (`3.15:1` fails WCAG AA) or on `--orb-warning` (`#f29b1d`) — always bind primary buttons to `--orb-primary` + `--orb-ink-on-primary` and warning buttons to `--orb-ink-on-warning`.
2. **NEVER** manufacture fake travel-agency urgency ("ONLY 1 SEAT LEFT — HURRY!" blinking red banners or artificial countdown timers) — Orbit earns conversion through transparent layover durations, honest baggage specs, and clear disruption guarantees.
3. **NEVER** bury self-transfer warnings or cabin-bag size limits inside grey `10px` footnotes — elevate them using semantic `<OrbBadge>` and `<OrbAlert>` tokens with `>= 4.5:1` contrast.
4. **NEVER** format IATA airport codes (`PRG`, `ZRH`, `NRT`), flight clocks, baggage dimensions, or currency totals without `.orb-tabular` alignment.
5. **NEVER** hardcode literal `#ffffff` or `#252a31` inline styles inside interactive scenes — route every fill, border, and ink value through `--orb-*` variables so Light and Dark modes stay perfectly coherent.
6. **NEVER** omit `overflow-x-auto` around baggage dimension or fare breakdown tables, or omit `aria-invalid` and `role="alert"` on passport/contact checkout inputs.
7. **NEVER** embed Kiwi.com trademarks or real airline carrier logos — always render the clean-room `WayfareArcMark` emblem and fictional Wayfare Transit carriers (`NORD-412`, `AERO-708`, `VELO-29`).
