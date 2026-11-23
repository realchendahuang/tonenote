# Uber Base Monochrome Mobility — AI Coding Skill (`uber-base`)

Use this skill to craft mobility booking flows, fleet dispatch consoles, pickup-dropoff route timelines, and rider safety settings inspired by **Uber Base Web**: radical `#000000` & `#ffffff` contrast, `#f6f6f6` / `#eeeeee` soft gray input wells (dark `#000000` / `#141414` / `#262626`), confident `8px` rectangular solid black CTAs, zero decorative gradients, bold geometric sans typography, and `#276ef1` strictly reserved for live routes and focus states.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` first. Always bind the exact semantic CSS tokens below rather than raw hex literals:

| Role                      | CSS Token (`tokens.css`)                                                  | Light (`:root`, Default)          | Dark (`.dark`)                    |
| :------------------------ | :------------------------------------------------------------------------ | :-------------------------------- | :-------------------------------- |
| Root Canvas               | `--ubr-bg-canvas` / `--ubr-bg`                                            | `#ffffff`                         | `#000000`                         |
| Elevated Sheet / Card     | `--ubr-bg-card`                                                           | `#ffffff`                         | `#141414`                         |
| Soft Gray Input Well      | `--ubr-bg-well`                                                           | `#f6f6f6`                         | `#262626`                         |
| Subtle Secondary Surface  | `--ubr-bg-subtle`                                                         | `#eeeeee`                         | `#1f1f1f`                         |
| Primary CTA Fill / Ink    | `--ubr-primary` / `--ubr-ink-on-primary`                                  | `#000000` / `#ffffff`             | `#ffffff` / `#000000`             |
| Live Route & Focus Blue   | `--ubr-route` / `--ubr-route-ink`                                         | `#276ef1` / `#1e56c2`             | `#276ef1` / `#7ea8ff`             |
| Ink Hierarchy (1 / 2 / 3) | `--ubr-ink` / `--ubr-ink-secondary` / `--ubr-ink-muted`                   | `#000000` / `#404040` / `#5e5e5e` | `#ffffff` / `#cfcfcf` / `#a6a6a6` |
| Status Accents            | `--ubr-positive` / `--ubr-warning` / `--ubr-danger`                       | `#05944f` / `#ffc043` / `#e11900` | `#3aa76d` / `#ffc043` / `#f25138` |
| Radii                     | `--ubr-radius-sm` / `--ubr-radius-md` / `--ubr-radius-lg`                 | `8px` / `12px` / `16px`           | same                              |
| Motion                    | `--ubr-dur-fast` (`130ms`), `--ubr-dur-tier` (`200ms`), `--ubr-ease-snap` | `cubic-bezier(0.2, 0, 0, 1)`      | same                              |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                           | Read first                       | Key primitives & interaction patterns                                                                                                                                                      |
| :--------------------------------------------------------- | :------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 8px monochrome CTAs, `#f6f6f6` input wells, 7-state fields | `primitives.tsx`                 | `<BaseButton variant="primary \| secondary \| tertiary \| danger" loading>`, `<BaseCard>`, `<BaseInputWell error>`, `<BaseBadge>`, `<BaseSwitch>`, `<BaseRouteTimeline>`, `<BaseSkeleton>` |
| Monochrome mobility hero & live route vector map           | `examples/landing.tsx`           | Stark black-and-white hero, pickup/dropoff input wells, clean-room SVG street grid with `#276ef1` route line, and quick ETA estimator                                                      |
| Fleet dispatch board with empty-state recovery             | `examples/workspace.tsx`         | Live rider trip queue, status filters, plate/zone search, driver telemetry strip, and zero-match recovery button                                                                           |
| Pickup-dropoff route timeline & vehicle tier fare selector | `examples/content-or-chat.tsx`   | Interactive origin/destination route switcher, `<BaseRouteTimeline>`, 4-tier vehicle selector (`MetroX`, `MetroComfort`, `MetroBlack`, `MetroGreen EV`), and live fare breakdown           |
| Rider PIN verification, phone validation & safety settings | `examples/auth-and-settings.tsx` | Real phone + 4-digit PIN validation (`aria-invalid` + `role="alert"`), ride-check and quiet-ride switches, and corporate payment selector                                                  |

---

## Step 3: 7-State Interactive Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every button, vehicle tier card, switch, and input well MUST display a crisp `#276ef1` focus ring via `.ubr-focus-ring` or `.ubr-input-shell` using `--ubr-border-focus` and `--ubr-shadow-focus`.
2. **Loading & Dispatching**: Use `<BaseButton loading>` (embedded `<BaseSpinner>`) when confirming a pickup or validating a rider PIN, and `<BaseSkeleton>` while fare quotes refresh.
3. **Inline Validation Errors**: Validate phone numbers, pickup addresses, and 4-digit PINs before advancing; set `aria-invalid="true"`, `.ubr-input-error`, and a clear `role="alert"` hint in `--ubr-danger-ink`.
4. **Disabled & Empty Recovery**: Visually dim disabled buttons (`opacity-45 cursor-not-allowed`) and offer a one-click reset CTA whenever fleet filters return zero trips.
5. **Reduced Motion**: Collapse transitions cleanly under `@media (prefers-reduced-motion: reduce)` across `.ubr-btn-motion`, `.ubr-beacon-ping`, `.ubr-card-in`, `.ubr-spinner`, and `.ubr-skeleton`.

---

## Step 4: Do / Don't TSX Anti-Examples

- **DO** keep primary actions solid black `8px` rectangles (`--ubr-primary`) and reserve `--ubr-route` (`#276ef1`) strictly for live route paths and focus rings:
  ```tsx
  <BaseInputWell label="Pickup location" placeholder="Terminal 2 Curb B" />
  <BaseButton variant="primary">Request MetroX</BaseButton>
  ```
- **DON'T** add decorative gradients, rounded full-pill CTAs, or paint primary buttons blue:
  ```tsx
  {
    /* BAD: off-brand gradient and blue CTA */
  }
  <button className="rounded-full bg-gradient-to-r from-[#276ef1] to-indigo-600 text-white">
    Book Ride
  </button>;
  ```
- **DO** mark origins with circles (`●`), destinations with squares (`■`), and format every fare and ETA with `.ubr-tabular`.
- **DON'T** hardcode `#000000` or `#ffffff` directly in JSX styles—use `--ubr-*` variables so dark mode inverts seamlessly.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's existing router, map SDK, pricing engine, and TypeScript models.
- Load `Plus Jakarta Sans`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` from the URLs declared in `brand.json` (never include proprietary Uber Move font binaries).
- Keep all brand marks clean-room (`MetroRideMark` or host brand emblem — zero Uber logos or trademarks).
- Verify Light (`:root`) and Dark (`.dark`) inversion, `390px` mobile stacking (`min-w-0`), keyboard focus rings, and form validation errors before shipping.
