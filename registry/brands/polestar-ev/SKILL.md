# Polestar EV Minimal Architecture — AI Coding Skill (`polestar-ev`)

Use this skill to design Gothenburg Scandinavian minimalist electric vehicle web configurators, hairline technical specification matrices, lifecycle carbon transparency dossiers, and matte-graphite Android Automotive HMI cockpits grounded in **Polestar EV Minimal**: gallery white (`#ffffff` / `#f4f4f2`) and architectural graphite (`#101112` / `#1a1b1d`), a single disciplined Swedish Gold performance accent (`#946600` Light AA / `#e5b332` Dark), uncompromising `0px` zero-radius geometry, and `Inter` + `IBM Plex Mono` typography.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before implementing UI code. Bind every surface, border, ink, and performance accent to these semantic tokens rather than hardcoding hex literals:

| Role                       | CSS Token (`tokens.css`)                                                     | Light (`:root`, Default)            | Dark (`.dark`)                    |
| :------------------------- | :--------------------------------------------------------------------------- | :---------------------------------- | :-------------------------------- |
| Gallery / Cockpit Canvas   | `--pls-bg`                                                                   | `#f4f4f2`                           | `#101112`                         |
| Exhibition Surface / Hover | `--pls-surface` / `--pls-surface-elevated` / `--pls-surface-hover`           | `#ffffff` / `#eaeae6` / `#e0e0db`   | `#1a1b1d` / `#242629` / `#2e3034` |
| Input Well & Ledger Code   | `--pls-surface-inset` / `--pls-surface-code`                                 | `#ededeb` / `#ecece8`               | `#141517` / `#161719`             |
| Primary Graphite CTA       | `--pls-primary` / `--pls-primary-hover` / `--pls-ink-on-primary`             | `#101112` / `#26282b` / `#ffffff`   | `#f4f4f2` / `#ffffff` / `#101112` |
| Single Swedish Gold Accent | `--pls-gold-brand` / `--pls-gold` / `--pls-gold-ink` / `--pls-ink-on-gold`   | `#d4a017` / `#946600` / `#755000`   | `#e5b332` / `#e5b332` / `#f0c44d` |
| EV Telemetry Semantics     | `--pls-success` / `--pls-info` / `--pls-danger`                              | `#1b7a4a` / `#246394` / `#c42525`   | `#3fd488` / `#6cb4ee` / `#ff7070` |
| Ink Hierarchy              | `--pls-ink` / `--pls-ink-secondary` / `--pls-ink-muted`                      | `#101112` / `#3a3c40` / `#54565b`   | `#f4f4f2` / `#c2c4c8` / `#9fa3ab` |
| Hairlines & Focus Border   | `--pls-border` / `--pls-border-strong` / `--pls-border-focus`                | `#d4d4cf` / `#101112` / `#946600`   | `#2c2e33` / `#555860` / `#e5b332` |
| Strict Zero-Radius Scale   | `--pls-radius-none` / `--pls-control-h-sm` / `--pls-control-h`               | `0px` / `32px` / `40px` (`48px` lg) | same                              |
| Nordic Detent Motion       | `--pls-dur-fast` (`150ms`), `--pls-dur-panel` (`240ms`), `--pls-ease-nordic` | `cubic-bezier(0.2, 0, 0, 1)`        | same                              |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                             | Read first                       | Key primitives & interaction patterns                                                                                                                                                               |
| :----------------------------------------------------------- | :------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0px Graphite/Gold buttons, hairline spec cells, HMI switches | `primitives.tsx`                 | `<PlsButton variant="primary \| gold \| secondary \| ghost \| danger" loading>`, `<PlsPanel>`, `<PlsSpecCell>`, `<PlsBadge>`, `<PlsAlert>`, `<PlsSegmented>`, `<PlsInput error>`, `<PlsSwitch>`     |
| Gallery-white flagship EV hero & finish selector             | `examples/landing.tsx`           | Stark `#f4f4f2`/`#ffffff` zero-radius gallery layout, exterior paint swatch bar, hairline WLTP/power/tCO2e matrix, and single Swedish Gold Performance Pack callout                                 |
| Minimalist vehicle configurator & range telemetry bench      | `examples/workspace.tsx`         | Interactive powertrain, Swedish Gold Performance Pack, wheel aero, and bio-weave interior configurator updating live WLTP range (`km`), `0–100 km/h`, `tCO2e`, and `overflow-x-auto` spec breakdown |
| Product Sustainability Declaration & HMI OTA release dossier | `examples/content-or-chat.tsx`   | Cradle-to-gate carbon accounting breakdown (`Materials`, `Battery`, `Production`, `Logistics`), blockchain cobalt/mica batch inspector, OTA changelog, and `overflow-x-auto` carbon ledger table    |
| HMI cockpit drive preferences & handover VIN verification    | `examples/auth-and-settings.tsx` | One-Pedal Drive & steering-feel hairline selectors, DC charge limit & heat-pump pre-conditioning toggles, and validated reservation/VIN pairing form (`aria-invalid` + `role="alert"`)              |

---

## Step 3: 7-State Interactive Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every `0px` button, exterior finish swatch, segmented option, toggle switch, and input shell MUST apply `.pls-focus-ring` using `--pls-border-focus` and `--pls-shadow-focus` (double-ring offset in Swedish Gold).
2. **Loading & Recalculation**: Use `<PlsButton loading>` (with `<PlsSpinner>`) when locking a vehicle configuration or syncing OTA cockpit state, and `<PlsSkeleton>` for hydrating WLTP telemetry cells.
3. **Inline Validation Errors**: Invalid order codes, VIN identifiers, or contact emails MUST activate `.pls-input-error`, `aria-invalid="true"`, and a `role="alert"` diagnostic message in `--pls-danger-ink`.
4. **Disabled & Empty States**: Unavailable wheel/drivetrain pairings render at `opacity-45 cursor-not-allowed` with an explanatory hairline note; filtered battery batches with zero matches render a calm reset callout.
5. **Reduced Motion**: Collapse `.pls-btn-motion`, `.pls-input-shell`, `.pls-panel-in`, `.pls-telemetry-pulse`, `.pls-spinner`, and `.pls-skeleton` to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't TSX Anti-Examples

- **DO** enforce strict `0px` zero-radius geometry (`--pls-radius-none`), hairline `1px` cell borders (`--pls-border`), and reserve Swedish Gold strictly for performance caliper tags and focus rings:
  ```tsx
  <PlsPanel hairlineHeader title="NS-04 · Dual Motor">
    <PlsBadge tone="gold">Swedish Gold Performance Pack</PlsBadge>
    <PlsButton variant="primary" size="md">
      Lock Configuration →
    </PlsButton>
  </PlsPanel>
  ```
- **DON'T** round corners to `12px`/`16px` consumer pills, add glowing colored drop shadows, or use raw `#d4a017` gold as a button background with white text (`2.47:1` fails WCAG AA!):
  ```tsx
  {
    /* BAD: rounded pill + drop shadow + raw #d4a017 white text fails WCAG AA */
  }
  <button className="rounded-full bg-[#d4a017] text-white shadow-lg px-5 py-2">Order Now</button>;
  ```
  Always use `--pls-primary` + `--pls-ink-on-primary` for standard actions, `--pls-gold` (`#946600` Light = `5.05:1` / `#e5b332` Dark = `9.74:1`) + `--pls-ink-on-gold` for Performance Pack actions, and `--pls-radius-none` (`0px`) on every structural box.
- **DO** apply `.pls-tabular` and `--pls-font-mono` to every WLTP range, kWh/100km efficiency readout, tCO2e carbon ledger cell, and VIN code, wrapping tables in `overflow-x-auto`.
- **DON'T** embed Polestar chevron logos or trademarks — always use clean-room `NordAxisMark` and fictional Nordstjärna Mobility vehicles (`NS-02`, `NS-03`, `NS-04`).

---

## Step 5: Host Adoption Checklist

- Preserve the host application's configurator pricing engine, localization layer, and backend reservation router.
- Load `Inter`, `IBM Plex Mono`, and `Noto Sans SC` via the font URLs in `brand.json`.
- Verify both Gallery White Light (`:root`, default) and Cockpit Graphite Dark (`.dark`) polarities, `0px` hairline alignment at `390px` mobile widths (`overflow-x-auto` tables + `min-w-0` matrix cells), Swedish Gold focus rings, and inline validation alerts before shipping.
