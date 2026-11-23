# Audi UI Progressive Cockpit Grammar — AI Coding Skill (`audi-ui`)

Use this skill to build dark-first virtual cockpit dashboards, electric quattro radial telemetry workspaces, 800V predictive efficiency co-pilots, progressive flagship showcases, and digital vehicle key calibration portals grounded in **Audi UI Progressive Cockpit** (`audi.com`, `audi.com/ci/en/guides/user-interface/introduction.html`, `audi.com/en/innovation/e-mobility/`) visual grammar: pure architectural obsidian (`#000000` / `#141414` / `#1e1e1e` / `#2b2b2b`) and crisp gallery white (`#ffffff` / `#f5f5f5` / `#ebebeb` / `#e4e4e4`), signature **Progressive Laser Red** (`#ff5c77` Dark AA / `#bb0a30` Light AA), razor `1px` horizontal structural rules, `0px–2px` machined corner geometry, `Space Grotesk` + `Inter` + `JetBrains Mono` + `Noto Sans SC` typography, and interactive SVG quattro/e-tron radial telemetry rings under the clean-room platform **Vorsprung Drive OS / Ingolstadt Mobility** (`《精进智驾座舱》`).

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before implementing any screen. Bind every surface tier, ink level, Progressive Laser Red action, radial telemetry stroke, horizontal rule, and focus ring to the `--aud-*` custom properties so both Architectural Obsidian Dark (`.dark`, official default) and Gallery White Light (`:root`, official daylight mode) remain mathematically WCAG 2.1 AA (`>= 4.5:1`) compliant:

| Role                         | CSS Token (`tokens.css`)                                                    | Dark (`.dark`, Default)           | Light (`:root`, Gallery)          |
| :--------------------------- | :-------------------------------------------------------------------------- | :-------------------------------- | :-------------------------------- |
| Architectural Canvas / Plate | `--aud-bg` / `--aud-surface`                                                | `#000000` / `#141414`             | `#ffffff` / `#f5f5f5`             |
| Elevated / Hover / Inset     | `--aud-surface-elevated` / `--aud-surface-hover` / `--aud-surface-inset`    | `#1e1e1e` / `#2b2b2b` / `#0a0a0a` | `#ebebeb` / `#e4e4e4` / `#fafafa` |
| Achromatic Ink Hierarchy     | `--aud-ink` / `--aud-ink-secondary` / `--aud-ink-muted`                     | `#f5f5f5` / `#cfcfcf` / `#a3a3a3` | `#0a0a0a` / `#333333` / `#525252` |
| Progressive Laser Red CTA    | `--aud-primary` / `--aud-ink-on-primary` / `--aud-primary-ink`              | `#ff5c77` / `#140408` / `#ff8fa2` | `#bb0a30` / `#ffffff` / `#990726` |
| Monochrome Architectural CTA | `--aud-mono-btn-bg` / `--aud-mono-btn-hover` / `--aud-mono-btn-fg`          | `#ffffff` / `#e0e0e0` / `#000000` | `#000000` / `#262626` / `#ffffff` |
| quattro Vector Blue          | `--aud-quattro` / `--aud-ink-on-quattro` / `--aud-quattro-ink`              | `#58b8ff` / `#041320` / `#8fd0ff` | `#0c5aa6` / `#ffffff` / `#094682` |
| e-tron Recuperation Emerald  | `--aud-regen` / `--aud-ink-on-regen` / `--aud-regen-ink`                    | `#34d399` / `#031911` / `#6ee7b7` | `#0b6e4f` / `#ffffff` / `#08563d` |
| Thermal Pre-Heat Amber       | `--aud-thermal` / `--aud-ink-on-thermal` / `--aud-thermal-ink`              | `#f5b942` / `#1c1202` / `#fad07a` | `#854d0e` / `#ffffff` / `#6e3f09` |
| Razor Rules & Ring Track     | `--aud-rule` / `--aud-rule-strong` / `--aud-ring-track`                     | `#2e2e2e` / `#f5f5f5` / `#262626` | `#d4d4d4` / `#0a0a0a` / `#dedede` |
| Precision Geometry           | `--aud-radius-none` (`0px`), `--aud-radius-xs` (`2px`), `--aud-radius-pill` | `0px` plates, `2px` controls      | same                              |
| Progressive Typography       | `--aud-font-display` / `--aud-font-sans` / `--aud-font-mono`                | `Space Grotesk` + `Inter` + CJK   | same                              |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                       | Read first                       | Key primitives & interaction patterns                                                                                                                                                                                                                                                                                                              |
| :----------------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Telemetry rings, razor rules, cockpit switchgear       | `primitives.tsx`                 | `<VorsprungMark>`, `<AudRule laserLead>`, `<AudSectionHeader>`, `<AudButton>` (`default`, `primary`, `mono`, `regen`, `danger`, `ghost`), `<AudBadge>` (`laser`, `quattro`, `regen`, `thermal`, `danger`, `neutral`), `<AudTelemetryRing>`, `<AudTorqueSplitBar>`, `<AudInput error>`, `<AudSwitch>`                                               |
| Flagship EV showcase & Matrix LED optics               | `examples/landing.tsx`           | Architectural obsidian hero over razor `1px` rules, 3-trim powertrain selector (`Performance`, `Grand Tourer LR`, `Ingolstadt Track`) updating KPI strip and live radial telemetry, interactive Matrix LED optical beam SVG switcher, and `overflow-x-auto` spec matrix                                                                            |
| Signature Virtual Cockpit & quattro Telemetry OS       | `examples/workspace.tsx`         | 5-mode Drive Select (`Efficiency`, `Comfort`, `Auto`, `Dynamic`, `Individual`) driving four live `<AudTelemetryRing>` gauges (quattro F/R split, recuperation kW, 800V SoC %, thermal range), custom front-axle bias slider, searchable/filterable CAN-FD diagnostics table (`overflow-x-auto`), empty-state reset, and calibration lock inspector |
| Predictive 800V efficiency route & voice co-pilot      | `examples/content-or-chat.tsx`   | Intercity corridor selector (`Alpine Pass`, `Zurich Autobahn`, `Hamburg Express`), battery thermal pre-conditioning switch, interactive cockpit voice prompt stream, radial arrival SoC & descent regen projections, and waypoint charging schedule table                                                                                          |
| Digital vehicle key verification & cockpit calibration | `examples/auth-and-settings.tsx` | Validated Driver ID email & vehicle pairing-code form (`aria-invalid` + `role="alert"`), 120Hz instrument cluster density preset (`Minimal`, `Progressive`, `Track`), five cockpit/optics switches, and owner/co-driver/valet permission table                                                                                                     |

---

## Step 3: 7-State Interactive Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every button, Drive Select tab, custom axle-bias slider, switch, and input MUST apply `.aud-focus` (`--aud-shadow-focus`: `2px` surface cutout + `4px` laser-red ring) so cockpit controls remain unmistakably operable via steering wheel or keyboard navigation without layout shift.
2. **Loading & Async Calibration**: Render `<AudButton loading>` (with `<AudSpinner>`) during sensor calibration, ECU lock writes, or UWB key pairing verification, and `<AudSkeleton>` while loading OTA telemetry frames.
3. **Inline Validation Errors**: Invalid Driver ID emails or malformed pairing codes (`ING-2026-84Q2`) MUST attach `.aud-input-error`, `aria-invalid="true"`, and a `role="alert"` diagnostic line inked in `--aud-danger-ink`.
4. **Disabled & Empty States**: Render disabled controls at `opacity-45` with `cursor-not-allowed`; when CAN-FD bus filtering yields zero nodes, present a clean architectural empty state with a single-click Reset Bus Filters button.
5. **Reduced Motion**: Collapse `.aud-ctrl`, `.aud-input-shell`, `.aud-panel-in`, `.aud-beam-dot`, `.aud-spinner`, and `.aud-skeleton` to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't TSX Anti-Examples

- **DO** separate cockpit modules with razor `1px` `--aud-rule` dividers, use `0px` module plates paired with `2px` controls (`--aud-radius-xs`), and bind primary laser-red CTAs to `--aud-primary` + `--aud-ink-on-primary`:
  ```tsx
  <AudRule laserLead />
  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
    <AudTelemetryRing
      value={64}
      displayValue="36:64"
      unit="F/R %"
      label="quattro Torque Split"
      tone="laser"
      secondaryPct={36}
      secondaryTone="quattro"
    />
  </div>
  <AudButton variant="primary" size="sm">Engage Dynamic</AudButton>
  ```
- **DON'T** put pure white `#ffffff` text on Dark Mode Progressive Laser Red (`#ff5c77`, which drops to `3.05:1` and fails WCAG 2.1 AA!) or apply rounded consumer SaaS cards (`rounded-2xl`) and neon box shadows:
  ```tsx
  {
    /* BAD: fails Dark Mode WCAG AA and breaks architectural cockpit geometry */
  }
  <div className="rounded-2xl bg-[#0e0e12] shadow-[0_0_24px_#ff5c77]">
    <button className="rounded-full bg-[#ff5c77] text-white">Dynamic</button>
  </div>;
  ```
  Always pair `--aud-primary` with `--aud-ink-on-primary` (`6.71:1` Dark with `#140408`; `6.56:1` Light with `#ffffff`) and preserve pure achromatic `#000000` / `#141414` obsidian surfaces without blue tint or fuzzy glow.
- **DO** render all torque splits, recuperation kW, battery SoC, voltage, and thermal metrics with `--aud-font-mono` and `.aud-tabular`, and wrap every multi-column diagnostic or charging table inside `overflow-x-auto`.
- **DON'T** draw four interlocking rings, use Audi trademarks or proprietary Audi Type binaries, or bleed Porsche cool-slate/4px racing-red or Polestar warm limestone/gold styling into this system — keep all brand assets strictly inside clean-room **Vorsprung Drive OS / Ingolstadt Mobility**.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's live vehicle telemetry WebSocket feeds, CAN-FD adapters, route planners, and digital-key authentication endpoints.
- Load `Space Grotesk`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` via `fontImportUrls` in `brand.json`; never duplicate `@import url(...)` inside `tokens.css`.
- Verify both Architectural Obsidian Dark (`.dark`, default) and Gallery White Light (`:root`) polarities, `390px` narrow-column safety (`overflow-x-hidden`, `min-w-0`, `overflow-x-auto` tables), SVG `<AudTelemetryRing>` responsiveness, and accessible `role="alert"` validation before release.
