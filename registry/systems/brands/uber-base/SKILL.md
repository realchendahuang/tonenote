# Uber Base Monochrome Mobility — AI Coding Skill (`uber-base`)

Use this skill to craft mobility booking experiences, fleet dispatch consoles, pickup-dropoff route timelines, and rider safety workflows aligned to **Uber Base Web (`baseweb.design`) & Uber.com**: pure `#000000` top nav bar, radical `#000000` & `#ffffff` contrast, `#f6f6f6` / `#eeeeee` soft gray input wells (dark `#000000` / `#141414` / `#262626`), confident `8px` rectangular solid black CTAs, 4px spacing grid, zero decorative gradients, and `#276ef1` strictly reserved for live routes and focus states.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` first. Bind semantic CSS tokens instead of raw hex literals:

| Role                      | CSS Token (`tokens.css`)                                                   | Light (`:root`, Default)                      | Dark (`.dark`)                                |
| :------------------------ | :------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- |
| Root Canvas               | `--ubr-bg-canvas` / `--ubr-bg`                                             | `#ffffff`                                     | `#000000`                                     |
| Global Nav / Footer       | `--ubr-nav-bg` / `--ubr-nav-ink` / `--ubr-nav-muted`                       | `#000000` / `#ffffff` / `#b8b8b8`             | `#0a0a0a` / `#ffffff` / `#b0b0b0`             |
| Elevated Sheet / Card     | `--ubr-bg-card`                                                            | `#ffffff`                                     | `#141414`                                     |
| Soft Gray Input Well      | `--ubr-bg-well` / `--ubr-bg-subtle`                                        | `#f6f6f6` / `#eeeeee`                         | `#262626` / `#1f1f1f`                         |
| Primary CTA Fill / Ink    | `--ubr-primary` / `--ubr-ink-on-primary`                                   | `#000000` / `#ffffff`                         | `#ffffff` / `#000000`                         |
| Live Route & Focus Blue   | `--ubr-route` / `--ubr-route-ink`                                          | `#276ef1` / `#1e56c2`                         | `#276ef1` / `#7ea8ff`                         |
| Architectural Map Tokens  | `--ubr-map-land` / `--ubr-map-park` / `--ubr-map-water` / `--ubr-map-road` | `#f3f3f3` / `#e4f0e8` / `#dce8fa` / `#ffffff` | `#151515` / `#12241b` / `#0f2036` / `#242424` |
| Ink Hierarchy (1 / 2 / 3) | `--ubr-ink` / `--ubr-ink-secondary` / `--ubr-ink-muted`                    | `#000000` / `#404040` / `#5e5e5e`             | `#ffffff` / `#cfcfcf` / `#a6a6a6`             |
| Status Accents            | `--ubr-positive` / `--ubr-warning` / `--ubr-danger`                        | `#05944f` / `#ffc043` / `#e11900`             | `#3aa76d` / `#ffc043` / `#f25138`             |
| Radii                     | `--ubr-radius-sm` / `--ubr-radius-md` / `--ubr-radius-lg`                  | `8px` / `12px` / `16px`                       | same                                          |
| Motion                    | `--ubr-dur-fast` (`130ms`), `--ubr-dur-tier` (`200ms`), `--ubr-ease-snap`  | `cubic-bezier(0.2, 0, 0, 1)`                  | same                                          |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                          | Read first                       | Key primitives & interaction patterns                                                                                                                                                                           |
| :-------------------------------------------------------- | :------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 8px CTAs, `#f6f6f6` wells, vehicle silhouettes, city map  | `primitives.tsx`                 | `<BaseUberNavBar>`, `<BaseButton variant="primary \| secondary \| tertiary \| danger" loading>`, `<BaseCard>`, `<BaseInputWell error>`, `<BaseVehicleSilhouette>`, `<BaseCityMapCanvas>`, `<BaseRouteTimeline>` |
| Uber.com mobility home, Suggestions tiles & dark footer   | `examples/landing.tsx`           | Pure `#000000` nav bar, Ride/Package/Reserve mode tabs, swapable pickup/dropoff wells, interactive `<BaseCityMapCanvas>`, `#f6f6f6` Suggestions grid, Driver/Business section, and full black footer            |
| Live city fleet dispatch console & trip map inspector     | `examples/workspace.tsx`         | Operational KPIs, status filters, plate/street search, interactive selected-trip map + driver telemetry drawer, and zero-match recovery CTA                                                                     |
| Route timeline, 4-tier silhouettes & live driver en-route | `examples/content-or-chat.tsx`   | Preset routes, `<BaseRouteTimeline>`, 4-tier vehicle selector with `<BaseVehicleSilhouette>`, payment & split-fare controls, and confirmed driver ETA card                                                      |
| Rider PIN auth, trusted contacts & RideCheck safety       | `examples/auth-and-settings.tsx` | Validated mobile + 4-digit PIN form (`aria-invalid` + `role="alert"`), emergency trusted contacts list, RideCheck safety toggles, and business receipt profile                                                  |

---

## Step 3: 7-State Interactive Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every button, vehicle tier card, switch, and input well MUST display a crisp `#276ef1` focus ring via `.ubr-focus-ring` or `.ubr-input-shell` using `--ubr-border-focus` and `--ubr-shadow-focus`.
2. **Loading & Dispatching**: Use `<BaseButton loading>` (`<BaseSpinner>`) when confirming a pickup or validating a rider PIN, and `<BaseSkeleton>` while fare quotes refresh.
3. **Inline Validation Errors**: Validate phone numbers, pickup addresses, and 4-digit PINs before advancing; set `aria-invalid="true"`, `.ubr-input-error`, and a clear `role="alert"` hint in `--ubr-danger-ink`.
4. **Disabled & Empty Recovery**: Visually dim disabled buttons (`opacity-45 cursor-not-allowed`) and offer a one-click reset CTA whenever fleet filters return zero trips.
5. **Reduced Motion**: Collapse transitions cleanly under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't TSX Anti-Examples

- **DO** anchor pages with pure-black nav chrome, `8px` solid black primary buttons, `#f6f6f6` wells, and `#276ef1` strictly on live routes:
  ```tsx
  <BaseInputWell label="Pickup location" placeholder="Terminal 2 Curb B" />
  <BaseButton variant="primary">See prices</BaseButton>
  ```
- **DON'T** add decorative gradients or paint primary booking CTAs blue:
  ```tsx
  {
    /* BAD: off-brand gradient and blue primary booking CTA */
  }
  <button className="rounded-full bg-gradient-to-r from-[#276ef1] to-indigo-600 text-white">
    Book Ride
  </button>;
  ```
- **DO** mark origins with circles (`●`), destinations with squares (`■`), and format every fare and ETA with `.ubr-tabular`.
- **DON'T** hardcode `#000000` or `#ffffff` on adaptive cards—use `--ubr-*` variables so dark mode inverts seamlessly.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's existing router, map SDK, pricing engine, and TypeScript models.
- Load `DM Sans`, `Plus Jakarta Sans`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` from the URLs declared in `pack.json` (never include proprietary Uber Move font binaries).
- Keep all brand marks clean-room (`MetroRideMark`, `<BaseVehicleSilhouette />`, `<BaseCityMapCanvas />` — zero Uber logos or trademarks).
- Verify Light (`:root`) and Dark (`.dark`) inversion, mobile stacking (`min-w-0`), keyboard focus rings, and form validation errors before shipping.
