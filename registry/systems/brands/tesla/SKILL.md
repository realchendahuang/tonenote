# Tesla Ultra-Reductive EV HMI — AI Coding Skill (`tesla`)

Use this skill to design electric vehicle Design Studio configurators, 35/65 center-touchscreen HMIs, battery & Supercharger telemetry consoles, Solar + Powerwall home energy diagrams, and vehicle security panels grounded in **ultra-reductive EV minimalism**: pitch-black `#000000` / `#14171d` / `#1f232b` cabin dark surfaces (and `#ffffff` / `#f4f4f4` daylight surfaces), precision Electric Blue (`#3e6ae1` light / `#6d92ff` dark), crisp `4px` flat geometric buttons, and clean vector EV telemetry.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before building components. Always consume semantic `--tsl-*` CSS variables:

| Role                        | CSS Token (`tokens.css`)                                                            | Cabin Dark (`.dark`, Default)                 | Daylight Light (`:root`)                      |
| :-------------------------- | :---------------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- |
| Canvas / Surface / Elevated | `--tsl-bg-canvas` / `--tsl-bg-surface` / `--tsl-bg-elevated`                        | `#000000` / `#14171d` / `#1f232b`             | `#ffffff` / `#f4f4f4` / `#ffffff`             |
| Dark Showroom Stage         | `--tsl-stage-bg` / `--tsl-stage-ink` / `--tsl-stage-muted`                          | `#050608` / `#f4f6f9` / `#98a2b3`             | `#08090c` / `#f4f6f9` / `#98a2b3`             |
| Subtle Control Well         | `--tsl-bg-subtle` / `--tsl-bg-hover`                                                | `#232833` / `#2c3240`                         | `#ebebec` / `#e4e5e7`                         |
| Electric Blue CTA / Ink     | `--tsl-electric` / `--tsl-ink-on-electric`                                          | `#6d92ff` / `#060b16`                         | `#3e6ae1` / `#ffffff`                         |
| Monochrome Solid Action     | `--tsl-solid-bg` / `--tsl-solid-fg`                                                 | `#f4f6f9` / `#0b0d12`                         | `#171a20` / `#ffffff`                         |
| Ink Hierarchy (1 / 2 / 3)   | `--tsl-ink` / `--tsl-ink-secondary` / `--tsl-ink-muted`                             | `#f4f6f9` / `#b5bcc9` / `#7f8898`             | `#171a20` / `#393c41` / `#5c5e62`             |
| EV & Home Energy Status     | `--tsl-charge` / `--tsl-solar` / `--tsl-warning` / `--tsl-danger`                   | `#34d399` / `#fbbf24` / `#fbbf24` / `#ff5c70` | `#12a150` / `#d97706` / `#d97706` / `#e31937` |
| Flat Geometric Radii        | `--tsl-radius-sm` / `--tsl-radius-md` / `--tsl-radius-lg`                           | `4px` / `8px` / `12px`                        | same                                          |
| Motion                      | `--tsl-dur-snap` (`140ms`), `--tsl-dur-mode` (`240ms`), `--tsl-dur-gauge` (`320ms`) | `--tsl-ease-drive` & `--tsl-ease-snap`        | same                                          |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                               | Read first                       | Key primitives & patterns                                                                                                                                                                                     |
| :------------------------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 4px flat buttons, driving viz, energy flow, 7-state boundaries | `primitives.tsx`                 | `<TeslaHeader>`, `<VoltaicSilhouette>`, `<AutopilotLaneViz>`, `<EnergyEcosystemFlowSvg>`, `<EvBatteryGauge>`, `<TeslaButton>`, `<TeslaTextField>`, `<TeslaSwitch>`, `<TeslaBadge>`, `<TeslaDriveSelector>`    |
| Flagship EV showroom & Design Studio configurator              | `examples/landing.tsx`           | Dark studio hero stage with model switch (`Model S-7`/`Y-5`/`Cyber-X`), 3 tabular performance specs, `Cash/Lease/Finance` switcher, paint/wheel/interior options, Wall Connector, and Solar+Powerwall section |
| 35/65 center-touchscreen cockpit & Supercharger planner        | `examples/workspace.tsx`         | Left top-down Autopilot lane canvas + PRND gear selector & latches; right battery charge-limit slider, dual-zone climate, drive mode console, filterable V4 Supercharger grid, and bottom cabin dock          |
| Trip energy telemetry, Home Solar flow & voice HMI             | `examples/content-or-chat.tsx`   | Projected vs Rated SVG battery curve with elevation/aero/regen impact deltas, interactive Solar + Powerwall 3 energy-flow tab, and cabin voice command thread                                                 |
| Phone Key pairing, PIN-to-Drive, safety & OTA notes            | `examples/auth-and-settings.tsx` | UWB Phone Key & NFC Key Card inventory, validated VIN + 4-digit PIN-to-Drive form, Sentry/Overheat/Walk-Away switches, Speed Limit slider, and OTA firmware release notes                                     |

---

## Step 3: Interactive States & Cockpit Boundaries

1. **Keyboard Focus**: Every 4px button, climate stepper, gear button, drive-mode segment, slider, and input MUST display a clear focus outline via `--tsl-border-focus` and `--tsl-shadow-focus`.
2. **Tabular Telemetry Discipline**: Apply `.tsl-tabular` (`tabular-nums`) to every range (`km`), speed (`km/h`), battery percentage (`%`), climate temperature (`°C`), charging rate (`kW`), and price estimate.
3. **Loading & Error Boundaries**: Use `<TeslaButton loading>` (embedded `<TeslaSpinner>`) during vehicle wake-up / order locks and `<TeslaSkeleton>` while telemetry refreshes; validate PIN-to-Drive & VIN entries with `.tsl-input-error`, `aria-invalid="true"`, and `role="alert"`.
4. **Reduced Motion**: Collapse `.tsl-charge-flow`, `.tsl-reveal`, and transitions cleanly under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't Anti-Examples

- **DO** use flat `4px` geometric buttons (`--tsl-radius-sm`) with Electric Blue (`--tsl-electric`) or stark monochrome (`--tsl-solid-bg`):
  ```tsx
  <TeslaButton variant="electric">Order Now</TeslaButton>
  ```
- **DON'T** add chrome gradients, neon glow rings, or skeuomorphic analog dials to an EV cockpit:
  ```tsx
  {
    /* BAD: glossy racing skeuomorphism destroys reductive EV clarity */
  }
  <button className="rounded-full bg-gradient-to-r from-cyan-400 to-blue-600 shadow-lg">
    Start
  </button>;
  ```
- **DO** keep cabin dark backgrounds anchored at pure `#000000` (`--tsl-bg-canvas`) with `#14171d` (`--tsl-bg-surface`) cockpit modules and `#060b16` (`--tsl-ink-on-electric`) dark ink on `#6d92ff` dark-mode Electric Blue buttons.
- **DON'T** put white text on `#6d92ff` in `.dark` mode or overcrowd configurators with noisy promotional banners.

---

## Step 5: Host Adoption Checklist

- Preserve the host app's routing, vehicle telemetry store, and API adapters.
- Load `Plus Jakarta Sans`, `Inter`, `Noto Sans SC`, and `JetBrains Mono` from `pack.json` so Chinese and English EV telemetry share clean geometric alignment.
- Keep all emblems clean-room (`VoltaicMark` or host marque — zero Tesla T-logo or proprietary trademarks).
- Verify Dark (`.dark`, default) and Light (`:root`) polarities, narrow-viewport layout safety (`min-w-0`), empty Supercharger filter reset, and PIN-to-Drive validation errors before shipping.
