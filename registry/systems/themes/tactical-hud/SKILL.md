# Sci-Fi Tactical HUD / Avionics FUI — Executable AI Skill (`tactical-hud`)

Use this skill when designing orbital telemetry hubs, autonomous fleet cockpits, encrypted comms terminals, or precision avionics calibration panels in the **Sci-Fi Tactical HUD** movement: dual-polarity Tactical Void (`#05090e` dark) and Daylight Avionics (`#ebf0f5` light), `45°` chamfered polygon bays, corner L-bracket reticles, tabular readouts, and disciplined Cyan/Amber/Crimson threat semantics.

---

## 1. Verified Token Quick Reference (`tokens.css`)

| CSS Variable                                                                     | Light (`:root`, Daylight Avionics)            | Dark (`.dark`, Tactical Void)                 | Role                                               |
| :------------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- | :------------------------------------------------- |
| `--hud-bg` / `--hud-bg-panel`                                                    | `#ebf0f5` / `#ffffff`                         | `#05090e` / `#0a121c`                         | Cockpit coordinate canvas & chamfered module fill  |
| `--hud-bg-elevated` / `--hud-bg-inset`                                           | `#f3f7fa` / `#dfe8f0`                         | `#101d2c` / `#03060a`                         | Active command bays & radar/input recessed wells   |
| `--hud-ink` / `--hud-ink-secondary` / `--hud-ink-muted`                          | `#0c1b2a` / `#304b65` / `#4f6982`             | `#e5f5fc` / `#9bbacc` / `#7093a8`             | Primary readouts, telemetry labels & coordinates   |
| `--hud-cyan` / `--hud-cyan-ink` / `--hud-on-accent`                              | `#0077b6` / `#005b8f` / `#ffffff`             | `#00f0ff` / `#47f5ff` / `#041018`             | Nominal posture, target lock & primary action      |
| `--hud-amber` / `--hud-amber-ink` / `--hud-on-amber`                             | `#b45309` / `#8f3f05` / `#ffffff`             | `#fcee0a` / `#fcee0a` / `#131103`             | Caution posture, scanning progress & advisory cues |
| `--hud-crimson` / `--hud-crimson-fill` / `--hud-crimson-ink` / `--hud-on-danger` | `#dc2626` / `#c81e1e` / `#b31919` / `#ffffff` | `#ff2a55` / `#c9183e` / `#ff6180` / `#ffffff` | Threat alerts, abort triggers & validation errors  |
| `--hud-green` / `--hud-green-ink`                                                | `#047857` / `#065f46`                         | `#00e676` / `#57ffa8`                         | Verified clearance & nominal subsystem lock        |
| `--hud-chamfer-sm` / `--hud-chamfer-md` / `--hud-chamfer-lg`                     | `8px` / `12px` / `18px`                       | Same                                          | Synchronized `45°` clip-path polygon cut sizes     |
| `--hud-dur-lock` / `--hud-dur-deploy` / `--hud-dur-radar`                        | `90ms` / `180ms` / `3600ms`                   | Same                                          | Target snap, module deploy & steady radar sweep    |
| `--hud-ease-lock`                                                                | `cubic-bezier(0.16, 1, 0.3, 1)`               | Same                                          | Zero-bounce avionics lock-on curve                 |

Geometry & animation utilities: `.hud-cockpit`, `.hud-cockpit-plain`, `.hud-chamfer-sm`, `.hud-chamfer`, `.hud-chamfer-lg`, `.hud-frame-shell`, `.hud-frame-inner`, `.hud-btn`, `.hud-radar-sweep`, `.hud-beacon`, `.hud-scan-line`, `.hud-lock-in`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<HudReticleMark>`, `<HudIcon>`, `<HudCornerBrackets>`, `<HudChamferPanel>`, `<HudBadge>`, `<HudButton>`, `<HudSpinner>`, `<HudInput>`, `<HudTelemetryBar>`, `<HudRadarScope>`, `<HudTacticalSpecimen>` (plus `threatToTone`).

| State             | Required Tactical HUD Implementation                                                                                                                                                          |
| :---------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Default**       | Edged `45°` `<HudChamferPanel>` (`1px` outer shell + inner clip) with `1.5px` angular `<HudIcon>` and `tabular-nums` monospace readouts.                                                      |
| **Hover**         | `hover:brightness-110` on `.hud-btn` over `90ms var(--hud-ease-lock)`; zero playful float bounce.                                                                                             |
| **Active**        | Decisive `scale(0.985)` compression in `90ms` (`--hud-dur-lock`).                                                                                                                             |
| **Focus-Visible** | Mandatory `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hud-cyan)]` across triggers, inputs, and clearance toggles.                                    |
| **Disabled**      | `disabled:opacity-45 disabled:cursor-not-allowed`.                                                                                                                                            |
| **Loading**       | `<HudButton loading>` marks `aria-busy="true"` with a `.hud-beacon` square; standalone waits use `<HudSpinner role="status" />`.                                                              |
| **Error**         | `<HudInput error="..." />` sets `aria-invalid="true"`, switches border/bg to `--hud-crimson` / `--hud-crimson-tint`, and mounts a `.hud-lock-in` `role="alert"` strip in `--hud-crimson-ink`. |

---

## 3. Movement Do / Don't Code Examples

### DO: Synchronized chamfer bays, threat tokens & tabular telemetry

```tsx
<HudChamferPanel chamfer="md" tone="cyan" reticles code="BIO-AUTH" title="BIOMETRIC CLEARANCE" innerClassName="space-y-4 p-5">
  <HudInput label="OPERATOR CALLSIGN" value={callsign} error={callsignError} onChange={...} />
  <HudButton variant="primary" loading={scanning}>INITIATE BIOMETRIC SCAN</HudButton>
</HudChamferPanel>
```

### DON'T: Soft bubbly cards, rainbow cyberpunk gradients, or raw neon yellow on light backgrounds

```tsx
// WRONG: breaks avionics legibility in daylight mode and violates angular FUI discipline
<div className="rounded-3xl bg-gradient-to-r from-fuchsia-500 to-cyan-400 shadow-2xl">
  <span className="text-[#fcee0a]">WARNING</span>
</div>
```

---

## 4. Host Integration & Anti-Breakage Checklist

1. **Dual-Polarity Signal Calibration**: Always bind signal colors to `--hud-cyan`, `--hud-amber`, `--hud-crimson`, `--hud-on-accent`, `--hud-on-amber`, and `--hud-on-danger` so Daylight Avionics (`:root`) automatically darkens neon signals for crisp outdoor readability.
2. **Tabular Telemetry Alignment**: Add `tabular-nums` and `font-mono` (`--hud-font-mono`) on every altitude, velocity, azimuth, or countdown figure so numbers never jitter horizontally on update.
3. **Edged Chamfer Integrity**: Always pair `.hud-frame-shell` (`padding: 1px`) with `.hud-frame-inner` using matching `.hud-chamfer-sm`, `.hud-chamfer`, or `.hud-chamfer-lg` classes so diagonal `45°` edges never lose their border stroke.
4. **Fonts & Reduced Motion**: Load `Orbitron`, `Chakra Petch`, `JetBrains Mono`, and `Noto Sans SC`; preserve `@media (prefers-reduced-motion: reduce)` for `.hud-radar-sweep`, `.hud-beacon`, and `.hud-scan-line`.
5. **Product Copy Discipline**: Frame copy in authentic orbital/avionics telemetry concepts rather than CSS `clip-path`, `px` grid sizes, or `dark mode` / `light mode` implementation notes.
