# Kiwi.com Orbit Travel & Booking System — AI Coding Skill (`kiwicom-orbit`)

Use this skill to craft calm, ultra-scannable travel search portals, multi-carrier flight/rail itinerary cards, baggage and guarantee badges, multi-leg route timelines, and accessible booking steppers grounded in **Kiwi.com Orbit** (`kiwicom/orbit` & `@kiwicom/orbit-design-tokens`, MIT): unmistakable Kiwi Product Teal (`#00a58e` accent / WCAG AA calibrated `#007f6d` Light & `#2cd1ba` Dark CTAs), Cloud Light `#f5f7f9` & deep Ink `#252a31` surfaces, cohesive midnight-slate Dark mode, and `Roboto` + `JetBrains Mono` typography.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before implementing UI code. Consume these semantic tokens instead of hardcoding polarity-bound hex literals:

| Role                      | CSS Token (`tokens.css`)                                                            | Light (`:root`, Default)                                  | Dark (`.dark`)                                            |
| :------------------------ | :---------------------------------------------------------------------------------- | :-------------------------------------------------------- | :-------------------------------------------------------- |
| Cloud / Terminal Canvas   | `--orb-bg`                                                                          | `#f5f7f9`                                                 | `#11161c`                                                 |
| Itinerary Card / Elevated | `--orb-surface` / `--orb-surface-elevated`                                          | `#ffffff` / `#e8edf1`                                     | `#19212a` / `#222d39`                                     |
| Search / Input Well       | `--orb-surface-inset` / `--orb-surface-code`                                        | `#eef2f6` / `#eff3f6`                                     | `#0d1217` / `#141b23`                                     |
| Product Teal Accent & CTA | `--orb-brand-teal` / `--orb-primary` / `--orb-primary-ink`                          | `#00a58e` / `#007f6d` / `#006e5e`                         | `#00a58e` / `#2cd1ba` / `#5eead4`                         |
| Primary Button Foreground | `--orb-ink-on-primary`                                                              | `#ffffff`                                                 | `#081f1c`                                                 |
| Travel Semantic Fills     | `--orb-info` / `--orb-success` / `--orb-warning` / `--orb-danger` / `--orb-bundle`  | `#0169bc` / `#1e7c30` / `#f29b1d` / `#c91c1c` / `#5d3fd3` | `#0169bc` / `#1e7c30` / `#f29b1d` / `#c91c1c` / `#9c82f7` |
| Orbit Ink Hierarchy       | `--orb-ink` / `--orb-ink-secondary` / `--orb-ink-muted`                             | `#252a31` / `#455365` / `#536378`                         | `#f1f5f8` / `#c4d0dc` / `#98aabf`                         |
| Borders & Dividers        | `--orb-border` / `--orb-border-strong` / `--orb-border-focus` / `--orb-divider`     | `#d6dee6` / `#bac7d5` / `#00a58e` / 10%                   | `#2c3947` / `#3e4f63` / `#48dec9` / 10%                   |
| Touch Targets & Radii     | `--orb-control-h-sm` / `--orb-control-h` / `--orb-control-h-lg` / `--orb-radius-lg` | `32px` / `40px` / `44px` / `12px`                         | same                                                      |
| Motion                    | `--orb-dur-fast` (`140ms`), `--orb-dur-card` (`200ms`), `--orb-ease-orbit`          | `cubic-bezier(0.22, 1, 0.36, 1)`                          | same                                                      |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                           | Read first                       | Key primitives & interaction patterns                                                                                                                                                                                |
| :--------------------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Product Teal CTAs, baggage/carrier badges, alerts, stepper | `primitives.tsx`                 | `<OrbButton variant="primary \| secondary \| info \| success \| warning \| danger \| subtle" loading>`, `<OrbCard>`, `<OrbBadge>`, `<OrbAlert>`, `<OrbStepper>`, `<OrbSegmented>`, `<OrbInput error>`, `<OrbSwitch>` |
| Travel search hub & curated interlining destinations       | `examples/landing.tsx`           | Cloud Light search bar with trip-type selector, origin/destination swap button, curated multi-carrier deal cards, and transparent guarantee trust band                                                               |
| Itinerary search results, filter sidebar & bundle selector | `examples/workspace.tsx`         | Interactive stops/baggage/carrier filter controls, Best/Cheapest/Fastest sort bar, Orbit itinerary cards with route connectors, fare bundle selector, and zero-match recovery                                        |
| Multi-leg route timeline & baggage specification breakdown | `examples/content-or-chat.tsx`   | Expandable multi-leg flight + rail timeline (`PRG → ZRH → NRT`), self-transfer layover warning, virtual interlining protection callout, and `overflow-x-auto` per-leg baggage dimension table                        |
| Four-step booking stepper, passenger form & fare breakdown | `examples/auth-and-settings.tsx` | Interactive 4-step `<OrbStepper>`, validated passenger name/passport/email fields (`aria-invalid` + `role="alert"`), checked-baggage & disruption-protection toggles, and tabular fare summary                       |

---

## Step 3: 7-State Interactive Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every `32px–44px` booking CTA, filter chip, baggage toggle, stepper tab, and form field MUST expose `.orb-focus-ring` via `--orb-border-focus` and `--orb-shadow-focus`.
2. **Loading & Fare Refresh**: Use `<OrbButton loading>` (with `<OrbSpinner>`) while recalculating live seat availability or checking baggage fees, and `<OrbSkeleton>` when itinerary results hydrate.
3. **Inline Validation Errors**: Invalid passport numbers, contact emails, or date ranges MUST apply `.orb-input-error`, `aria-invalid="true"`, and a `role="alert"` line in `--orb-danger-ink`.
4. **Disabled & Empty States**: Render unavailable fare options with `opacity-45` + `cursor-not-allowed`, and render a calm recovery alert with a one-click filter reset when no itineraries match active stops or baggage filters.
5. **Reduced Motion**: Collapse `.orb-btn-motion`, `.orb-input-shell`, `.orb-card-in`, `.orb-pulse-fare`, `.orb-spinner`, and `.orb-skeleton` to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't TSX Anti-Examples

- **DO** pair AA-calibrated Product Teal buttons (`--orb-primary` + `--orb-ink-on-primary`) with tabular IATA codes and clear baggage badges:
  ```tsx
  <OrbCard>
    <OrbBadge tone="primary">Cabin Bag 8kg Included</OrbBadge>
    <OrbButton variant="primary" size="md">
      Select Itinerary · €428
    </OrbButton>
  </OrbCard>
  ```
- **DON'T** put white text on raw `#00a58e` (`3.15:1` fails WCAG AA!) or white text on amber layover warning fills (`--orb-warning`):
  ```tsx
  {
    /* BAD: white text on #00a58e fails WCAG AA (3.15:1) */
  }
  <button className="bg-[#00a58e] text-white px-4 py-2">Book Now</button>;
  ```
  Always use `--orb-primary` (`#007f6d` with `#ffffff` = `4.93:1` in Light; `#2cd1ba` with `#081f1c` = `8.94:1` in Dark), reserve `--orb-brand-teal` (`#00a58e`) for route lines, active borders, and decorative accents, and pair `--orb-warning` with `--orb-ink-on-warning`.
- **DO** wrap every per-leg baggage spec or fare breakdown table in `overflow-x-auto` and apply `.orb-tabular` + `--orb-font-mono` to IATA codes, departure/arrival clocks, and currency totals.
- **DON'T** include Kiwi.com or real airline trademarks — always use clean-room `WayfareArcMark` and fictional Wayfare Transit routes.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's booking API, currency formatter, and checkout router.
- Load `Roboto`, `JetBrains Mono`, and `Noto Sans SC` via the font URLs in `brand.json`.
- Verify both Light (`:root`, default) and Dark (`.dark`) modes, `390px` horizontal safety (`overflow-x-auto` tables + `min-w-0` itinerary columns), focus rings, and inline validation alerts before shipping.
