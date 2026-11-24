# DESIGN.md — Tesla Ultra-Reductive EV Minimalism (Clean-Room Specification)

> Unofficial clean-room open-source study inspired by **Tesla.com** (`tesla.com`, `/models`, `/supercharger`, `/powerwall`) and minimalist EV center-touchscreen HMI architecture: pitch-black `#000000` / `#14171d` / `#1f232b` cabin dark surfaces, `#ffffff` / `#f4f4f4` daylight canvases, `#3e6ae1` / `#6d92ff` Electric Blue actions, `4px` flat geometric buttons, 35/65 driving-visualization touchscreen zoning, vector battery charge-limit meters, Solar + Powerwall home energy flows, and bare-minimal Design Studio configurators. All entities use the original **Voltaic Motors (伏特电驱)** marque with zero Tesla T-logo or proprietary trademarks.

---

## 1. Visual Philosophy & First-Principles Grammar

An electric vehicle is software wrapped around battery physics. Every decorative bevel, chrome dial, drop shadow, or marketing banner competes with glanceable safety-critical data such as speed, lane trajectory, remaining range, charging velocity, and cabin climate. This system distills Tesla's web showroom and in-cabin touchscreen into five uncompromising rules:

1. **True Pitch-Black Cabin Dark Mode (`#000000`) & Daylight Polarity (`#ffffff` / `#f4f4f4`)**: Nighttime cabin displays must never emit washed-out gray glare onto the windshield. Anchoring `--tsl-bg-canvas` at `#000000` lets `--tsl-bg-surface` (`#14171d`) and `--tsl-bg-elevated` (`#1f232b`) cards separate purely by crisp luminance steps and whisper-thin borders. Daylight mode flips cleanly to `#ffffff` and `#f4f4f4` (`--tsl-bg-surface`) without changing layout hierarchy.
2. **Persistent Dark Showroom Stage (`--tsl-stage-bg`)**: Flagship vehicle hero panels retain a studio-black backdrop (`#08090c` light / `#050608` dark) with centered display typography, three decisive tabular performance metrics (`Range`, `0–100 km/h`, `Top Speed`), and dual flat `4px` CTAs (`Order Now` / `Demo Drive`).
3. **Flat `4px` Geometric Precision**: Primary actions, payment tabs (`Cash / Lease / Finance`), drive-mode segments (`Chill / Standard / Track`), PRND gear buttons, and paint/wheel tiles resolve strictly to crisp `4px` (`--tsl-radius-sm`) rectangles. No glossy gradients, no bouncy pills, no chrome bezels.
4. **35/65 Center-Touchscreen Zoning**: Cabin workspaces dedicate the left ~35% column to continuous driving state (PRND strip, large tabular speedometer, speed-limit sign, and top-down `AutopilotLaneViz` lane visualization) while the right ~65% column houses interactive charging, dual-zone climate, drive dynamics, and Supercharger routing anchored by a persistent bottom climate-and-app dock.
5. **Unified Vehicle + Home Energy Language**: Battery telemetry (`--tsl-charge`), solar generation (`--tsl-solar`), and vehicle charging (`--tsl-electric`) share identical hairline vector charts and monospace tabular kW/kWh units across both Trip Energy curves and Solar + Powerwall 3 energy-flow diagrams.

---

## 2. Complete Design Token Reference (`tokens.css`)

Every surface, ink, semantic accent, border, typography stack, radius, shadow, and motion curve is defined in `tokens.css` under the `--tsl-*` namespace:

| Token                   | Daylight (`:root`)                   | Cabin Dark (`.dark`, Default)         | Role                                                           |
| :---------------------- | :----------------------------------- | :------------------------------------ | :------------------------------------------------------------- |
| `--tsl-bg`              | `#ffffff`                            | `#000000`                             | Root document background                                       |
| `--tsl-bg-canvas`       | `#ffffff`                            | `#000000`                             | Primary full-bleed canvas                                      |
| `--tsl-bg-surface`      | `#f4f4f4`                            | `#14171d`                             | Standard cockpit & configurator cards                          |
| `--tsl-bg-elevated`     | `#ffffff`                            | `#1f232b`                             | Nested option tiles, telemetry wells, elevated forms           |
| `--tsl-bg-subtle`       | `#ebebec`                            | `#232833`                             | Segmented tracks, ghost buttons, inputs, skeletons             |
| `--tsl-bg-hover`        | `#e4e5e7`                            | `#2c3240`                             | Hover state for subtle control wells                           |
| `--tsl-stage-bg`        | `#08090c`                            | `#050608`                             | Persistent dark studio showroom hero backdrop                  |
| `--tsl-stage-surface`   | `#12151c`                            | `#11141b`                             | Dark showroom nested stage panel                               |
| `--tsl-stage-border`    | `rgba(255, 255, 255, 0.12)`          | `rgba(255, 255, 255, 0.12)`           | Hairline divider inside dark showroom stage                    |
| `--tsl-stage-ink`       | `#f4f6f9`                            | `#f4f6f9`                             | Primary typography inside dark showroom stage                  |
| `--tsl-stage-muted`     | `#98a2b3`                            | `#98a2b3`                             | Secondary telemetry labels inside dark showroom stage          |
| `--tsl-electric`        | `#3e6ae1`                            | `#6d92ff`                             | Signature Electric Blue primary action & Autosteer lane accent |
| `--tsl-electric-hover`  | `#335bc8`                            | `#86a5ff`                             | Electric Blue hover fill                                       |
| `--tsl-electric-soft`   | `rgba(62, 106, 225, 0.11)`           | `rgba(109, 146, 255, 0.16)`           | Selected option tile / active driver message tint              |
| `--tsl-electric-border` | `rgba(62, 106, 225, 0.36)`           | `rgba(109, 146, 255, 0.44)`           | Active electric border emphasis                                |
| `--tsl-ink-on-electric` | `#ffffff`                            | `#060b16`                             | Guaranteed WCAG AA/AAA foreground over `--tsl-electric`        |
| `--tsl-solid-bg`        | `#171a20`                            | `#f4f6f9`                             | Monochrome solid CTA & active gear fill                        |
| `--tsl-solid-fg`        | `#ffffff`                            | `#0b0d12`                             | High-contrast ink on `--tsl-solid-bg`                          |
| `--tsl-ink`             | `#171a20`                            | `#f4f6f9`                             | Primary titles, speedometers, range numerals                   |
| `--tsl-ink-secondary`   | `#393c41`                            | `#b5bcc9`                             | Body descriptions, option details, release notes               |
| `--tsl-ink-muted`       | `#5c5e62`                            | `#7f8898`                             | Units (`km`, `Wh/km`), VIN captions, timestamps                |
| `--tsl-border`          | `rgba(23, 26, 32, 0.1)`              | `rgba(255, 255, 255, 0.1)`            | Standard 1px card & section hairline                           |
| `--tsl-border-strong`   | `rgba(23, 26, 32, 0.22)`             | `rgba(255, 255, 255, 0.2)`            | Input outlines, outline buttons, battery housing               |
| `--tsl-border-focus`    | `#3e6ae1`                            | `#6d92ff`                             | Keyboard focus ring color                                      |
| `--tsl-border-danger`   | `rgba(227, 25, 55, 0.45)`            | `rgba(255, 92, 112, 0.5)`             | Validation error & stop-charge border                          |
| `--tsl-charge`          | `#12a150`                            | `#34d399`                             | Active battery fill, Powerwall flow, Supercharge status        |
| `--tsl-charge-soft`     | `rgba(18, 161, 80, 0.12)`            | `rgba(52, 211, 153, 0.15)`            | Positive confirmation & charging badge background              |
| `--tsl-charge-ink`      | `#0d7a3c`                            | `#6ee7b7`                             | Accessible charge status text                                  |
| `--tsl-solar`           | `#d97706`                            | `#fbbf24`                             | Solar Roof generation bus & range slider accent                |
| `--tsl-solar-soft`      | `rgba(217, 119, 6, 0.12)`            | `rgba(251, 191, 36, 0.16)`            | Solar telemetry node background                                |
| `--tsl-warning`         | `#d97706`                            | `#fbbf24`                             | Preconditioning, seat-heater active, wait-time warnings        |
| `--tsl-warning-soft`    | `rgba(217, 119, 6, 0.12)`            | `rgba(251, 191, 36, 0.15)`            | Warning badge background                                       |
| `--tsl-warning-ink`     | `#9a5202`                            | `#fde68a`                             | Accessible warning text                                        |
| `--tsl-danger`          | `#e31937`                            | `#ff5c70`                             | PIN-to-Drive validation errors, Sentry alarm, defrost active   |
| `--tsl-danger-soft`     | `rgba(227, 25, 55, 0.1)`             | `rgba(255, 92, 112, 0.16)`            | Error field & danger button surface                            |
| `--tsl-danger-ink`      | `#bf122c`                            | `#ff8a99`                             | Accessible inline error message ink                            |
| `--tsl-font-display`    | `Plus Jakarta Sans` + CJK sans       | same                                  | Model titles, showroom headers, hero range numerals            |
| `--tsl-font-sans`       | `Inter` + CJK sans                   | same                                  | Cockpit controls, climate labels, configurator copy            |
| `--tsl-font-mono`       | `JetBrains Mono` + monospace         | same                                  | PRND strip, kW/Wh/km metrics, VIN codes, OTA versions          |
| `--tsl-radius-sm`       | `4px`                                | `4px`                                 | Flat buttons, inputs, option tiles, badges, segments           |
| `--tsl-radius-md`       | `8px`                                | `8px`                                 | Cockpit modules, driving viz container, cabin dock             |
| `--tsl-radius-lg`       | `12px`                               | `12px`                                | Hero showcase containers                                       |
| `--tsl-shadow-card`     | `0 1px 2px rgba(23, 26, 32, 0.04)`   | `0 0 0 1px rgba(255, 255, 255, 0.06)` | Whisper-flat card separation                                   |
| `--tsl-shadow-focus`    | `0 0 0 2px rgba(62, 106, 225, 0.28)` | `0 0 0 2px rgba(109, 146, 255, 0.36)` | Keyboard focus halo                                            |
| `--tsl-shadow-danger`   | `0 0 0 2px rgba(227, 25, 55, 0.22)`  | `0 0 0 2px rgba(255, 92, 112, 0.3)`   | Validation error focus ring                                    |
| `--tsl-dur-snap`        | `140ms`                              | `140ms`                               | Immediate flat button & climate stepper snap                   |
| `--tsl-dur-mode`        | `240ms`                              | `240ms`                               | Drive mode, payment tab, and card reveal transitions           |
| `--tsl-dur-gauge`       | `320ms`                              | `320ms`                               | SVG battery charge-limit bar interpolation                     |
| `--tsl-ease-snap`       | `cubic-bezier(0.2, 0, 0, 1)`         | same                                  | Instant crisp control response                                 |
| `--tsl-ease-drive`      | `cubic-bezier(0.22, 1, 0.36, 1)`     | same                                  | Damped non-overshooting electric torque glide                  |

---

## 3. WCAG AA Contrast & Polarity Verification

All primary surface/foreground pairings meet or exceed WCAG 2.1 AA thresholds in both `.dark` (default) and `:root` (daylight):

- **Daylight (`:root`)**:
  - Canvas `#ffffff` vs Primary Ink `#171a20`: **17.4:1** (AAA)
  - Surface `#f4f4f4` vs Primary Ink `#171a20`: **15.8:1** (AAA)
  - Canvas `#ffffff` vs Muted Ink `#5c5e62`: **6.5:1** (AA+)
  - Electric Blue `#3e6ae1` vs Ink `#ffffff`: **4.78:1** (AA)
- **Cabin Dark (`.dark`, default)**:
  - Canvas `#000000` vs Primary Ink `#f4f6f9`: **19.3:1** (AAA)
  - Surface `#14171d` vs Primary Ink `#f4f6f9`: **16.5:1** (AAA)
  - Canvas `#000000` vs Muted Ink `#7f8898`: **5.9:1** (AA+)
  - Electric Blue `#6d92ff` vs Ink `#060b16`: **6.8:1** (AA+)

---

## 4. Typography & Tabular Telemetry Discipline

- **Display Stack (`--tsl-font-display`)**: `"Plus Jakarta Sans", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Model headings (`36–48px`) use `600` weight and tight `-0.03em` tracking inspired by Universal Sans / Gotham geometric neutrality.
- **Cabin UI Stack (`--tsl-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif` — clean legibility at `12–14px` across climate readouts, Supercharger stalls, and settings toggles.
- **Telemetry Monospace (`--tsl-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — dedicated to PRND gear indicators, VIN serials, kW charging output, Wh/km efficiency, and firmware strings (`v2026.18.4`).
- **Strict `.tsl-tabular` Rule**: Every live range (`km`), battery percentage (`%`), climate temperature (`°C`), speed (`km/h`), charging power (`kW`), and order total MUST carry `.tsl-tabular` (`font-variant-numeric: tabular-nums`) so slider sweeps never jitter horizontally.

---

## 5. Layout Grammar & Signature Primitives

- **`TeslaHeader`**: Centered global navigation (`Vehicles · Energy · Charging · Discover · Shop`) with clean Voltaic wordmark and minimal right utility icons; adapts seamlessly between dark showroom stages (`darkStage`) and daylight canvases.
- **`VoltaicSilhouette`**: Studio-lit multi-layer aerodynamic fastback SVG reacting dynamically to exterior paint hex (`bodyColor`) and wheel spec (`aero` vs `turbine`).
- **`AutopilotLaneViz`**: Left-pane 35% touchscreen driving visualization displaying PRND state, large tabular speed, speed-limit sign, lead/adjacent vehicle wireframes, and glowing `--tsl-electric` Autosteer path.
- **`EvBatteryGauge`**: Vector battery pack housing with live fill, 80% daily dashed marker, and sliding charge-limit needle interpolated over `--tsl-dur-gauge`.
- **`EnergyEcosystemFlowSvg`**: Live Solar Roof → Powerwall 3 → Home Load → Wall Connector EV → Utility Grid power-flow schematic with automatic net export/import calculation.

---

## 6. Motion Signature & Accessibility

- **Torque Without Overshoot**: Buttons snap in `140ms` (`--tsl-dur-snap`, `--tsl-ease-snap`), mode transitions settle in `240ms` (`--tsl-dur-mode`), and battery bar widths glide over `320ms` (`--tsl-dur-gauge`, `--tsl-ease-drive`).
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` collapses `.tsl-btn`, `.tsl-charge-flow`, `.tsl-reveal`, `.tsl-spinner`, and `.tsl-skeleton` to `0.01ms` instantaneously.
- **Keyboard & Touch Clarity**: Every interactive control uses visible `--tsl-border-focus` / `--tsl-shadow-focus` halos, `role="switch"` on toggles, `aria-invalid` + `role="alert"` on VIN/PIN validation errors, and clean empty-state recovery on filterable charger lists.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

- **NEVER** render skeuomorphic carbon-fiber textures, neon Tron glow halos, glossy chrome bevels, or radial analog tachometer dials — communicate EV physics through calm flat vector graphics and tabular numerals.
- **NEVER** place pure white `#ffffff` text over dark-mode `#6d92ff` Electric Blue fills — always enforce `--tsl-ink-on-electric` (`#060b16` Dark / `#ffffff` Light).
- **NEVER** round primary buttons or option tiles into oversized consumer capsules; preserve `4px` (`--tsl-radius-sm`) flat geometry throughout.
- **NEVER** let Simplified Chinese headlines fall back to serif Songti fonts.
- **NEVER** inject self-referential spec/QA copy (contrast ratios, viewport dimensions, or design-system commentary) into live vehicle showroom or touchscreen screens.
