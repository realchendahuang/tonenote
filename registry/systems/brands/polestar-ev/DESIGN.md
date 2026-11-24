# DESIGN.md — Polestar EV Minimal Architecture (Nordstjärna Mobility Spec)

> Unofficial clean-room design language study inspired by **Gothenburg Scandinavian minimalist electric vehicle web configurators and matte-graphite Android Automotive HMI cockpits** (`polestar.com`). Built around stark gallery white (`#ffffff` / `#f4f4f2`) and architectural graphite (`#101112` / `#1a1b1d`), a single disciplined Swedish Gold performance accent (`#946600` Light AA / `#e5b332` Dark), uncompromising `0px` zero-radius hairline specification matrices, and radical carbon/range transparency. All vehicle models (`Nordstjärna Mobility` / 北辰电动 — `NS-02`, `NS-03`, `NS-04`), material batch codes (`SE-GBG-4418`, `NO-BATT-902`), and HMI firmware strings (`NS-OS 3.4.2`) are clean-room fictional domains with zero Polestar trademarks or logos.

---

## 1. Philosophy & Visual Thesis: Gothenburg Architectural Reductionism

Most automotive and EV interfaces fall into one of two predictable tropes: dark sci-fi telemetry dashboards overloaded with neon blue gauges, or aggressive racing configurators drenched in crimson gradients and shadowed plastic cards. The Gothenburg Scandinavian minimalist EV language takes the opposite path—treating both the online vehicle configurator and the in-cabin cockpit HMI like a quiet contemporary industrial design museum where materials, aerodynamics, and lifecycle carbon numbers speak without theatrical ornament.

1. **Gallery White Daylight & Cockpit Graphite Darkness (`#f4f4f2` / `#ffffff` ↔ `#101112` / `#1a1b1d`)**: In Light Mode (`:root`, default), the interface rests on a subtle warm limestone gallery canvas (`--pls-bg: #f4f4f2`) paired with pure exhibition white architectural planes (`--pls-surface: #ffffff`) and matte archival grey steps (`--pls-surface-elevated: #eaeae6`). In Dark Mode (`.dark`), surfaces invert into an authentic low-glare in-cabin HMI palette—deep architectural graphite (`--pls-bg: #101112`), matte instrument slate (`--pls-surface: #1a1b1d`), and machined dark bezel panels (`--pls-surface-elevated: #242629`). There are **zero** soft blurred elevation shadows (`--pls-shadow-none: none`); hierarchy is achieved exclusively through tonal surface stepping, negative space, and crisp `1px` architectural hairlines.
2. **A Single Disciplined Swedish Gold Accent (`--pls-gold-brand` / `--pls-gold` / `--pls-gold-ink`)**: On the physical vehicle, Swedish Gold appears in only three calibrated places—the seatbelts, the Öhlins dual-flow valve dampers, and the Brembo brake calipers and valve caps of the Performance Pack. The digital interface honors that exact restraint: 95%+ of every screen remains purely achromatic graphite and gallery white. Swedish Gold enters strictly to signal Performance Pack upgrades, active keyboard focus halos, and precision engineering callouts—calibrated to `#946600` (`5.05:1` with white) in Light Mode and `#e5b332` (`9.74:1` with `#101112`) in Dark Mode so accessibility never compromises brand discipline.
3. **Uncompromising `0px` Zero-Radius Hairline Matrices (`--pls-radius-none: 0px`)**: Every button, configurator option cell, material swatch container, HMI drive-mode tile, alert strip, and input frame terminates in a razor-sharp `0px` right angle. Rather than floating disconnected rounded cards in midair, related technical specifications—WLTP range, `0–100 km/h` acceleration, battery chemistry, charging peak, and cradle-to-gate `tCO2e`—lock together inside shared `1px` `--pls-border` architectural grids, echoing Swiss-Nordic industrial spec plaques stenciled directly onto chassis sheet metal.
4. **Radical Engineering & Lifecycle Transparency**: Scandinavian hardware minimalism refuses vague marketing superlatives ("Ultimate Eco Luxury!"). Every interactive surface foregrounds verifiable engineering telemetry: exact `km` range impact when upgrading from `19" Aero` to `21" Forged` wheels, itemized `tCO2e` lifecycle carbon figures broken down by aluminum, steel, battery cells, and sea logistics, and traceable cobalt/mica blockchain batch identifiers. Even error states and charging limits read like calm instrument readouts rather than emotional popups.

---

## 2. Color & Surface Hierarchy (`:root` Gallery White + `.dark` Cockpit Graphite)

Every gallery plane, graphite ink tier, Swedish Gold caliper token, technical EV telemetry status, hairline border, and offset focus halo mirrors symmetrically across Light Mode (`:root`, official web configurator default) and Dark Mode (`.dark`, official cockpit HMI polarity). All 28 semantic token rows below map 1:1 to `tokens.css`:

| CSS Token (`tokens.css`)                     | Light Mode (`:root`, Default)          | Dark Mode (`.dark`)                     | Gothenburg EV Web & HMI Semantic Role                                                   |
| :------------------------------------------- | :------------------------------------- | :-------------------------------------- | :-------------------------------------------------------------------------------------- |
| `--pls-bg`                                   | `#f4f4f2`                              | `#101112`                               | Warm gallery limestone canvas (Light) / low-glare cockpit HMI graphite (Dark)           |
| `--pls-surface`                              | `#ffffff`                              | `#1a1b1d`                               | Primary architectural panels, hairline spec matrices, vehicle configurator stage        |
| `--pls-surface-elevated`                     | `#eaeae6`                              | `#242629`                               | Secondary spec bands, unselected trim cells, hairline segmented tracks, skeletons       |
| `--pls-surface-hover`                        | `#e0e0db`                              | `#2e3034`                               | Tactile pointer hover state on secondary controls, option cells, and table rows         |
| `--pls-surface-inset`                        | `#ededeb`                              | `#141517`                               | Recessed VIN / reservation input wells, charge-limit slider rails, swatch trays         |
| `--pls-surface-code`                         | `#ecece8`                              | `#161719`                               | Monospace spec plaque readouts, OTA build numbers, blockchain material batch IDs        |
| `--pls-ink`                                  | `#101112`                              | `#f4f4f2`                               | Architectural primary ink for display headlines, WLTP range numerals, and active values |
| `--pls-ink-secondary`                        | `#3a3c40`                              | `#c2c4c8`                               | Technical body copy, material provenance notes, configurator package descriptions       |
| `--pls-ink-muted`                            | `#54565b`                              | `#9fa3ab`                               | Uppercase spec labels, unit denominators (`kWh/100km`, `tCO2e`), footnotes, timestamps  |
| `--pls-primary`                              | `#101112`                              | `#f4f4f2`                               | High-contrast primary CTA fill (`Configure`, `Lock Build`, `Confirm Handover`)          |
| `--pls-primary-hover`                        | `#26282b`                              | `#ffffff`                               | Mechanical detent hover fill for primary architectural buttons                          |
| `--pls-primary-soft`                         | `rgba(16, 17, 18, 0.08)`               | `rgba(244, 244, 242, 0.1)`              | Subtle neutral wash for selected filter rows and active hairline table strips           |
| `--pls-ink-on-primary`                       | `#ffffff`                              | `#101112`                               | Crisp inverted text & arrow glyph foreground inside `--pls-primary` controls            |
| `--pls-gold-brand`                           | `#d4a017`                              | `#e5b332`                               | Decorative Swedish Gold caliper strip, safety-belt datum bar, active trim indicator     |
| `--pls-gold`                                 | `#946600`                              | `#e5b332`                               | WCAG AA-calibrated Swedish Gold Performance Pack button fill                            |
| `--pls-gold-hover`                           | `#7a5400`                              | `#f0c44d`                               | Hover state for Swedish Gold Performance Pack CTA                                       |
| `--pls-gold-soft`                            | `rgba(212, 160, 23, 0.13)`             | `rgba(229, 179, 50, 0.18)`              | Tinted Swedish Gold badge backdrop and Performance Pack highlight strip                 |
| `--pls-gold-ink`                             | `#755000`                              | `#f0c44d`                               | High-contrast Swedish Gold text for performance badges, caliper labels, and telemetry   |
| `--pls-ink-on-gold`                          | `#ffffff`                              | `#101112`                               | Button label foreground on `--pls-gold` and `--pls-gold-hover`                          |
| `--pls-success` / `--pls-success-hover`      | `#1b7a4a` / `#15623b`                  | `#3fd488` / `#62e0a0`                   | Active DC fast-charge confirmation, verified renewable battery supply CTA               |
| `--pls-success-ink` / `--pls-success-soft`   | `#155e39` / `rgba(27, 122, 74, 0.12)`  | `#6be3a4` / `rgba(46, 194, 118, 0.16)`  | Verified low-carbon badge text, optimal regenerative braking status, OTA ready pill     |
| `--pls-ink-on-success`                       | `#ffffff`                              | `#081f13`                               | Button foreground paired with `--pls-success`                                           |
| `--pls-info` / `--pls-info-hover`            | `#246394` / `#1c4f78`                  | `#6cb4ee` / `#8cc6f5`                   | Thermal pre-conditioning and cold-weather heat-pump telemetry fill                      |
| `--pls-info-ink` / `--pls-info-soft`         | `#1a4c73` / `rgba(36, 99, 148, 0.12)`  | `#89c4f4` / `rgba(63, 149, 219, 0.16)`  | Climate pre-conditioning badge, OTA firmware info callout, aerodynamic coefficient note |
| `--pls-ink-on-info`                          | `#ffffff`                              | `#071724`                               | Button foreground paired with `--pls-info`                                              |
| `--pls-danger` / `--pls-danger-hover`        | `#c42525` / `#a11c1c`                  | `#ff7070` / `#ff8f8f`                   | Critical safety interlock, cancel reservation, or validation error fill                 |
| `--pls-danger-ink` / `--pls-danger-soft`     | `#a81c1c` / `rgba(196, 37, 37, 0.12)`  | `#ff9b9b` / `rgba(230, 76, 76, 0.16)`   | Invalid VIN/order diagnostic `role="alert"` copy, critical battery fault banners        |
| `--pls-ink-on-danger`                        | `#ffffff`                              | `#1f0505`                               | Button foreground paired with `--pls-danger`                                            |
| `--pls-border` / `--pls-border-strong`       | `#d4d4cf` / `#101112`                  | `#2c2e33` / `#555860`                   | Internal `1px` spec-matrix hairlines vs outer architectural framing and active borders  |
| `--pls-border-focus` / `--pls-border-danger` | `#946600` / `rgba(196, 37, 37, 0.65)`  | `#e5b332` / `rgba(255, 112, 112, 0.65)` | Keyboard focus border lock and invalid form field outline                               |
| `--pls-divider`                              | `rgba(16, 17, 18, 0.12)`               | `rgba(244, 244, 242, 0.12)`             | Subtle interior row separators inside carbon ledgers and HMI preference stacks          |
| `--pls-shadow-none` / `--pls-shadow-focus`   | `none` / `2px` white + `4px` `#946600` | `none` / `2px` `#101112` + `4px` gold   | Zero decorative card drop shadows; crisp architectural double-offset focus frame        |

---

## 3. Typography & CJK Discipline

Scandinavian EV documentation pairs Swiss-inspired Neo-Grotesque editorial headlines with chassis-stenciled technical monospace readouts (`610 km WLTP`, `17.8 kWh/100km`, `19.4 tCO2e`, `NS-04 DM`) and balanced Simplified Chinese descriptions without losing visual stillness:

- **Primary Editorial & HMI Sans (`--pls-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Emulates the crisp neutrality of Unica77—combining disciplined `500`/`600` semi-bold weights with tight display tracking (`-0.03em` to `-0.035em`) on headlines while switching gracefully to `"PingFang SC"`, `"Noto Sans SC"`, and `"Hiragino Sans GB"` for Chinese material specifications, delivery instructions, and sustainability prose.
- **Chassis Spec Plaque & Telemetry Mono (`--pls-font-mono`)**: `"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`. Reserved for uppercase matrix eyebrows (`0.12em`–`0.16em` letter-spacing), WLTP range metrics, charging curves (`200 kW DC`), lifecycle carbon disclosures (`tCO2e`), VIN identifiers (`NS4-GBG-2026-0842`), and HMI firmware versions (`NS-OS 3.4.2`).
- **Bilingual Rhythm & CJK Line-Height**: Latin-only uppercase micro-labels sit tightly at `10px–11px` with `line-height: 1.3`, while Simplified Chinese explanations of battery material provenance, One-Pedal Drive tuning, and handover policies expand to `13px–14px` with `line-height: 1.62` and generous vertical breathing room so dense engineering prose never feels cramped.
- **Strict Tabular Telemetry Figures (`.pls-tabular`)**: Every range countdown, acceleration figure, wheel diameter delta (`-28 km`), carbon ledger row, and EUR/CNY configuration total MUST carry `.pls-tabular` (`font-variant-numeric: tabular-nums`) so switching between `Single Motor` and `Dual Motor + Performance Pack` updates numbers in place without layout jitter.

| Type Role                         | Font Token        | Size / Line-Height   | Weight    | Gothenburg EV Web & HMI Application                                                 |
| :-------------------------------- | :---------------- | :------------------- | :-------- | :---------------------------------------------------------------------------------- |
| **Gallery Display Statement**     | `--pls-font-sans` | `26px–36px` / `1.06` | `600`     | Hero architectural statement (`Pure form.`), vehicle designation (`NS-04 Fastback`) |
| **Primary Telemetry Metric**      | `--pls-font-mono` | `22px–30px` / `1.1`  | `500–600` | Live WLTP range (`610 km`), `0–100 km/h` (`3.8 s`), total carbon (`19.4 tCO2e`)     |
| **Section & Matrix Heading**      | `--pls-font-sans` | `15px–18px` / `1.3`  | `600`     | Configurator step titles, Product Sustainability Declaration chapter headers        |
| **Body Prose & Material Copy**    | `--pls-font-sans` | `13px–14px` / `1.6`  | `400–500` | Bio-attributed upholstery details, OTA release notes, handover checklist copy       |
| **Stenciled Spec Eyebrow / Code** | `--pls-font-mono` | `10px–11px` / `1.35` | `500–600` | `WLTP COMBINED`, `CRADLE-TO-GATE`, `SE-GBG-4418`, `VIN`, `200 KW PEAK DC`           |

---

## 4. Layout Rhythm, Density & 390px Safety

1. **Zero-Radius Grid Architecture**: Every layout builds from crisp `1px` `--pls-border` hairline grids rather than floating spaced-out cards. Related metrics collapse shared borders cleanly (`grid divide-y sm:divide-y-0 sm:divide-x`) so the page reads like a machined blueprint or exhibition plaque.
2. **Instrument-Grade Control Heights**: Standardize touch targets on `--pls-control-h-sm` (`32px`) for compact filter tabs and spec toggles, `--pls-control-h` (`40px`) for primary buttons and segmented HMI selectors, and `--pls-control-h-lg` (`48px`) for prominent flagship configurator submits and glove-friendly cockpit inputs. Every control uses `--pls-radius-none` (`0px`).
3. **Asymmetric Gallery Split**: Flagship showcase and configurator views pair an expansive visual/telemetry stage (`lg:col-span-7` or `lg:col-span-8`) alongside a disciplined vertical specification & option rail (`lg:col-span-5` or `lg:col-span-4`). Whitespace is treated as structural concrete—never filled with redundant marketing badges or promotional popups.
4. **390px & 540px Mobile Overflow Safety**:
   - Every scene root enforces `overflow-x-hidden` while all CSS Grid and Flexbox columns carry `min-w-0` so long Chinese labels or monospace VIN codes wrap or truncate cleanly without forcing horizontal scrollbars.
   - All multi-column technical specification sheets, cradle-to-gate `tCO2e` carbon ledgers, and vehicle pricing summaries sit inside `overflow-x-auto` containers with crisp hairline `border` framing and `whitespace-nowrap` tabular numeric columns.
   - Multi-cell horizontal metric strips collapse cleanly from `grid-cols-4` / `grid-cols-3` down to `grid-cols-2` or single-column stacks on `390px` viewports while preserving crisp horizontal `--pls-divider` separation.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **Clean-Room Architectural Emblem & Icons**: `NordAxisMark` (opposing `90°` Gothenburg surveyor brackets enclosing a `4px` square Swedish Gold datum point — zero Polestar chevron trademarks) and `PlsIcon` wrapping `lucide-react` at crisp `1.5px` strokes (`xs:14px`, `sm:16px`, `md:18px`, `lg:22px`).
- **Zero-Radius Action Controls**: `PlsButton` (`primary` Graphite solid, `gold` Swedish Gold Performance CTA, `secondary` hairline framed surface, `ghost` borderless ink action, `danger` critical interlock) across `sm (32px)`, `md (40px)`, and `lg (48px)` with `--pls-radius-none` (`0px`), `.pls-btn-motion`, `.pls-focus-ring`, and embedded `PlsSpinner`.
- **Specification & HMI Primitives**: `PlsPanel` (`--pls-surface` + `1px` `--pls-border` + `0px` corners + optional hairline header bar with Swedish Gold datum accent), `PlsSpecCell` (stenciled monospace eyebrow + large tabular metric + unit + optional delta indicator), `PlsBadge` (`neutral`, `gold`, `success`, `info`, `danger` — sharp `0px` architectural tags with optional `3px` left bar), `PlsSegmented` (`0px` hairline mutually exclusive selectors for powertrain, drive feel, and steering weight), `PlsSwitch` (sharp `0px` machined rocker toggle with square sliding thumb — zero soft rounded pills!), `PlsInput` (`48px` validated order/VIN input with `aria-invalid` and `role="alert"`), `PlsAlert` (left `3px` accent bar callouts), and `PlsSkeleton`.

### 7-State Interactive Boundary Matrix

| Component                 | Default                                                            | Hover                           | Focus-Visible                                                    | Active / Selected                                             | Disabled / Loading / Error                                                   |
| :------------------------ | :----------------------------------------------------------------- | :------------------------------ | :--------------------------------------------------------------- | :------------------------------------------------------------ | :--------------------------------------------------------------------------- |
| **`PlsButton` Primary**   | `--pls-primary` + `--pls-ink-on-primary` (`18.9:1` L / `17.2:1` D) | `--pls-primary-hover` (`150ms`) | `.pls-focus-ring`: `--pls-border-focus` + `--pls-shadow-focus`   | Instant tactile contrast lock                                 | `opacity-45 cursor-not-allowed`; `loading` shows `PlsSpinner` + `aria-busy`  |
| **`PlsButton` Gold**      | `--pls-gold` + `--pls-ink-on-gold` (`5.05:1` L / `9.74:1` D)       | `--pls-gold-hover` (`150ms`)    | Double-offset Swedish Gold ring (`--pls-shadow-focus`)           | Solid detent press, zero scale bounce                         | Strictly reserved for Performance Pack & telemetry lock actions              |
| **`PlsButton` Secondary** | `--pls-surface` + `1px` `--pls-border-strong` + `--pls-ink`        | `--pls-surface-hover` (`150ms`) | `--pls-shadow-focus` offset frame                                | Inverted Graphite fill or `2px` `--pls-gold-brand` stripe     | Exact `32px / 40px / 48px` height locked across all states                   |
| **`PlsInput`**            | `--pls-surface-inset` + `1px` `--pls-border` (`48px` H, `0px`)     | `--pls-border-strong`           | `.pls-input-shell:focus-within` gold border + double-offset halo | Caret active in `--pls-ink`                                   | `.pls-input-error` (`--pls-danger` + `--pls-shadow-danger`) + `role="alert"` |
| **`PlsSwitch` Rocker**    | `0px` matte track (`--pls-surface-elevated`) + square thumb        | `--pls-border-strong`           | `.pls-focus-ring` around `0px` track                             | Track flips to `--pls-primary` or `--pls-gold` + crisp detent | `aria-checked`, explicit ON/OFF status text (never color-only)               |
| **`PlsSegmented` Option** | Hairline cell on `--pls-surface-elevated` (`--pls-ink-secondary`)  | `--pls-surface-hover`           | `.pls-focus-ring` inside matrix cell                             | Solid `--pls-primary` fill + `--pls-ink-on-primary` ink       | `aria-pressed="true"`, zero horizontal shift on text bolding                 |

### Nordic Mechanical Detent Motion Choreography

| Token               | Value                        | Choreography Role                                                                                      |
| :------------------ | :--------------------------- | :----------------------------------------------------------------------------------------------------- |
| `--pls-dur-fast`    | `150ms`                      | Button hover inversions, `0px` rocker switch detents, segmented drive-mode toggles (`.pls-btn-motion`) |
| `--pls-dur-panel`   | `240ms`                      | Configurator spec matrix swaps, carbon dossier detail drawers, HMI view transitions (`.pls-panel-in`)  |
| `--pls-ease-nordic` | `cubic-bezier(0.2, 0, 0, 1)` | Crisp, dry mechanical deceleration with zero elastic bounce or playful overshoot                       |

All transitions and prefixed keyframes (`pls-panel-in`, `pls-telemetry-pulse`, `pls-spin`, `pls-shimmer`) collapse to `0.01ms` and `1` iteration under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every rendered foreground/background pair across Light Mode (`:root`, default Gallery White) and Dark Mode (`.dark`, Cockpit HMI Graphite) is mathematically verified to exceed **WCAG 2.1 AA (`>= 4.5:1`)**, including muted technical eyebrows over elevated limestone/slate surfaces, hover states, and alpha-composited Swedish Gold caliper badges:

- **Light Mode (`:root`, Default Gallery White) Surface & Ink Contrast**:
  - `--pls-ink` (`#101112`) on `--pls-bg` (`#f4f4f2`) = **`17.16:1`** (AAA); on `--pls-surface` (`#ffffff`) = **`18.90:1`**; on `--pls-surface-elevated` (`#eaeae6`) = **`15.67:1`**; on `--pls-surface-hover` (`#e0e0db`) = **`14.27:1`**.
  - `--pls-ink-secondary` (`#3a3c40`) on `--pls-bg` (`#f4f4f2`) = **`10.03:1`**; on `--pls-surface-elevated` (`#eaeae6`) = **`9.16:1`**.
  - `--pls-ink-muted` (`#54565b`) on `--pls-bg` (`#f4f4f2`) = **`6.67:1`**; on `--pls-surface` (`#ffffff`) = **`7.34:1`**; on `--pls-surface-elevated` (`#eaeae6`) = **`6.09:1`**; on `--pls-surface-hover` (`#e0e0db`) = **`5.55:1`**; on `--pls-surface-inset` (`#ededeb`) = **`6.27:1`**.
- **Dark Mode (`.dark`, Cockpit HMI Graphite) Surface & Ink Contrast**:
  - `--pls-ink` (`#f4f4f2`) on `--pls-bg` (`#101112`) = **`17.16:1`** (AAA); on `--pls-surface` (`#1a1b1d`) = **`15.65:1`**; on `--pls-surface-elevated` (`#242629`) = **`13.78:1`**.
  - `--pls-ink-secondary` (`#c2c4c8`) on `--pls-surface-elevated` (`#242629`) = **`8.69:1`**.
  - `--pls-ink-muted` (`#9fa3ab`) on `--pls-bg` (`#101112`) = **`7.47:1`**; on `--pls-surface` (`#1a1b1d`) = **`6.81:1`**; on `--pls-surface-elevated` (`#242629`) = **`6.00:1`**; on `--pls-surface-hover` (`#2e3034`) = **`5.23:1`**.
- **Architectural Primary & Swedish Gold CTAs (Both Polarities)**:
  - Light Primary: `--pls-ink-on-primary` (`#ffffff`) on `--pls-primary` (`#101112`) = **`18.90:1`** (hover `#26282b` = **`14.78:1`**).
  - Dark Primary: `--pls-ink-on-primary` (`#101112`) on `--pls-primary` (`#f4f4f2`) = **`17.16:1`** (hover `#ffffff` = **`18.90:1`**).
  - Light Swedish Gold: `--pls-ink-on-gold` (`#ffffff`) on `--pls-gold` (`#946600`) = **`5.05:1`** (hover `#7a5400` = **`6.78:1`**). Decorative `--pls-gold-brand` (`#d4a017`) is strictly restricted to non-text caliper bars, focus indicators, and graphic strokes.
  - Dark Swedish Gold: `--pls-ink-on-gold` (`#101112`) on `--pls-gold` (`#e5b332`) = **`9.74:1`** (hover `#f0c44d` = **`11.44:1`**).
  - EV Telemetry Buttons: Light `--pls-success` (`#1b7a4a` + `#ffffff` = **`5.34:1`**), `--pls-info` (`#246394` + `#ffffff` = **`6.39:1`**), `--pls-danger` (`#c42525` + `#ffffff` = **`5.77:1`**); Dark `--pls-success` (`#3fd488` + `#081f13` = **`9.04:1`**), `--pls-info` (`#6cb4ee` + `#071724` = **`8.12:1`**), `--pls-danger` (`#ff7070` + `#1f0505` = **`7.21:1`**).
- **Alpha-Composited Hairline Badges & Diagnostic Strips**:
  - Light mode badges composited over worst-case `--pls-surface-elevated` (`#eaeae6`): Swedish Gold `--pls-gold-ink` (`#755000` over `--pls-gold-soft`) = **`5.50:1`** (`6.51:1` over `#ffffff`), Success `--pls-success-ink` (`#155e39`) = **`5.56:1`**, Info `--pls-info-ink` (`#1a4c73`) = **`6.36:1`**, Danger `--pls-danger-ink` (`#a81c1c`) = **`5.09:1`**.
  - Dark mode badges composited over worst-case `--pls-surface-elevated` (`#242629`): Swedish Gold `--pls-gold-ink` (`#f0c44d` over `--pls-gold-soft`) = **`6.29:1`**, Success `--pls-success-ink` (`#6be3a4`) = **`7.13:1`**, Info `--pls-info-ink` (`#89c4f4`) = **`6.48:1`**, Danger `--pls-danger-ink` (`#ff9b9b`) = **`6.35:1`**.
- **Light/Dark Polarity Luminance Separation**: Gallery Limestone `#f4f4f2` (`L=0.903`) vs Cockpit Graphite `#101112` (`L=0.005`) yields a `0.898` relative luminance separation with zero polarity inversion.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** apply consumer rounded corners (`8px`, `12px`, `16px`, `rounded-full`) to buttons, configurator cards, switches, or spec matrices — this Gothenburg minimalist system is defined by uncompromising `0px` (`--pls-radius-none`) architectural edges and `1px` hairlines.
2. **NEVER** add soft blurred card drop shadows (`box-shadow: 0 10px 30px rgba(...)`) or glassmorphic backdrop-blurs — separation comes solely from Gallery White / Limestone / Graphite tonal planes and `1px` `--pls-border` grids.
3. **NEVER** flood the viewport with Swedish Gold backgrounds or secondary rainbow accents — Swedish Gold is a single surgical accent reserved for Performance Pack calipers, active trim strips, and keyboard focus frames. Never render white text on decorative `#d4a017` (`--pls-gold-brand`); always use `--pls-gold` + `--pls-ink-on-gold`.
4. **NEVER** mimic Porsche racing red (`#d5001c`) lap-timer aesthetics or Tesla black-cabin neon blue (`#6d92ff`) supercharger gauges — keep the visual voice calm, gallery-white-first, architectural, and grounded in lifecycle carbon and material honesty.
5. **NEVER** hardcode `#ffffff`, `#101112`, or `#f4f4f2` inline styles inside interactive scenes — route all colors through `--pls-*` CSS variables so Gallery Light and Cockpit Dark switch seamlessly.
6. **NEVER** omit `overflow-x-auto` around technical specification tables or `tCO2e` carbon ledgers, and never omit `.pls-tabular` on WLTP range, kWh consumption, pricing, or VIN readouts.
7. **NEVER** use Polestar chevron star logos, Volvo branding, or real vehicle photography — always render the clean-room `NordAxisMark` emblem and fictional Nordstjärna Mobility models (`NS-02`, `NS-03`, `NS-04`).
