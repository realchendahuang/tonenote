# Porsche Design System — AI Coding Skill (`porsche`)

Use this skill to build automotive configurators, luxury engineering showcases, factory allocation trackers, and cockpit telemetry panels grounded in **Porsche Design System** (`designsystem.porsche.com`): stark `#ffffff` / `#eeeff2` Light and `#0e0e12` / `#212225` Dark monochrome surfaces, inverted `#010205` / `#fbfcff` primary buttons with crisp `4px` corners, strict Racing Red (`#d5001c`) restraint for alerts and brake calipers, and tabular performance specification grids.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before writing UI code. Consume the exact CSS tokens below:

| Role                    | CSS Token (`tokens.css`)                                                         | Light (`:root`)                              | Dark (`.dark`)                                |
| :---------------------- | :------------------------------------------------------------------------------- | :------------------------------------------- | :-------------------------------------------- |
| Canvas / Ground         | `--prs-bg-canvas` / `--prs-bg`                                                   | `#ffffff`                                    | `#0e0e12`                                     |
| Surface / Elevated      | `--prs-bg-surface` / `--prs-bg-elevated`                                         | `#eeeff2` / `#f7f7f9`                        | `#212225` / `#2b2c31`                         |
| Primary CTA Fill / Ink  | `--prs-cta-bg` / `--prs-cta-fg`                                                  | `#010205` / `#fbfcff`                        | `#fbfcff` / `#010205`                         |
| Content Ink (1 / 2 / 3) | `--prs-ink` / `--prs-ink-secondary` / `--prs-ink-muted`                          | `#010205` / `#3b3d44` / `#5e616a`            | `#fbfcff` / `#cfd1d8` / `#989ba6`             |
| Reserved Racing Red     | `--prs-racing-red` / `--prs-racing-red-ink` / `--prs-racing-red-soft`            | `#d5001c` / `#b80018` / `rgba(213,0,28,0.1)` | `#d5001c` / `#ff6b7d` / `rgba(213,0,28,0.22)` |
| Semantic Status         | `--prs-success-ink` / `--prs-warning-ink` / `--prs-info-ink`                     | `#12610b` / `#755800` / `#1d4ec2`            | `#7ae072` / `#fbd970` / `#92b4ff`             |
| Borders & Focus         | `--prs-border` / `--prs-border-strong` / `--prs-border-focus`                    | `#d8d9de` / `#6b6d76` / `#1a44ea`            | `#34363d` / `#626570` / `#6893ff`             |
| Radii & Motion          | `--prs-radius-sm` / `--prs-radius-md` / `--prs-dur-short` / `--prs-dur-moderate` | `4px` / `8px` / `250ms` / `400ms`            | same                                          |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                                     | Read first                       | Key primitives & interaction patterns                                                                                                                                                                |
| :------------------------------------------------------------------- | :------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 4px contrast buttons, racing-red alerts, error fields, motion tracks | `primitives.tsx`                 | `<PorscheButton variant="primary \| secondary \| ghost \| danger" loading>`, `<PorscheTextField error>`, `<PorscheTag>`, `<PorscheCard>`, `<PorscheSwitch>`, `<PorscheSpinner>`, `<PorscheSkeleton>` |
| Editorial model showcase & performance specs                         | `examples/landing.tsx`           | Generous whitespace hero, clean-room coupe silhouette SVG, kinetic `0–100 km/h · 2.8 s` spec strip, and chassis highlights                                                                           |
| Factory build-slot & order tracking workbench                        | `examples/workspace.tsx`         | Allocation table with series/stage filters, working empty-state reset recovery, and option-code spec inspector                                                                                       |
| Paint, forged wheel & acoustic drive-mode configurator               | `examples/content-or-chat.tsx`   | Live exterior paint selector, 3 forged wheel designs, brake caliper tinting, and `Normal / Sport / Sport Plus / Track` drive switcher                                                                |
| Driver ID sign-in & cockpit telemetry preferences                    | `examples/auth-and-settings.tsx` | Validated Driver ID & factory commission code form (`aria-invalid` + `role="alert"` in `--prs-racing-red-ink`) and unit/warning switches                                                             |

---

## Step 3: Interactive States & Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every button, configurator swatch, segmented drive mode, and form input MUST expose a crisp offset focus ring via `--prs-border-focus` and `--prs-shadow-focus`.
2. **Loading & Build Calculation**: Show `<PorscheButton loading>` (`<PorscheSpinner>`) while saving configurations or validating build slots, and `<PorscheSkeleton>` while WLTP / pricing data updates.
3. **Inline Validation Errors**: Apply `.prs-input-error` (`--prs-border-error` + `--prs-shadow-error`), `aria-invalid="true"`, and a concise `role="alert"` message in `--prs-racing-red-ink`.
4. **Reduced Motion**: Collapse transitions and `.prs-reveal` / `.prs-spinner` / `.prs-skeleton` cleanly under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't Anti-Examples

- **DO** use inverted monochrome contrast (`--prs-cta-bg` + `--prs-cta-fg`) with crisp `4px` corners (`--prs-radius-sm`):
  ```tsx
  <PorscheButton variant="primary">Configure GT-91</PorscheButton>
  ```
- **DON'T** turn primary marketing buttons Racing Red or wrap controls in bubbly 28px pills:
  ```tsx
  {
    /* BAD: violates Racing Red restraint & sharp 4px German geometry */
  }
  <button className="rounded-full bg-[#d5001c] text-white">Configure</button>;
  ```
- **DO** keep `--prs-racing-red` strictly scoped to critical alerts, ceramic/steel caliper indicators, redline RPM warnings, and invalid form boundaries.
- **DO** pair `.prs-tabular` and `--prs-font-mono` with every acceleration split, torque curve, and option price.
- **DON'T** clutter cards with heavy drop shadows or colored gradient meshes — rely on `#ffffff` vs `#eeeff2` (or `#0e0e12` vs `#212225`) tonal stepping and generous whitespace.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's existing router, state store, backend API, and TypeScript types.
- Load `Space Grotesk`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` from `brand.json`.
- Keep all brand emblems clean-room (`StuttgartMark` / host brand identity — zero Porsche crest or proprietary Porsche Next font files).
- Verify Light (`:root`, default) and Dark (`.dark`) modes, `390px` mobile stacking (`min-w-0`), keyboard focus visibility, and racing-red validation states before shipping.
