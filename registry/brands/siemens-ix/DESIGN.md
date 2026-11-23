# DESIGN.md — Siemens iX Industrial SCADA Design System

> Unofficial clean-room study inspired by the open-source **Siemens Industrial Experience (iX)** design system (`ix.siemens.io` & `github.com/siemens/ix`). All factory units, OPC-UA register tags, and rotary emblems belong to the clean-room fictional plant suite **TurbineOS SCADA** with zero Siemens trademarks.

---

## 1. Philosophy: Industrial Precision Meets High-Density Clarity

Manufacturing plants, power turbines, and grid control rooms demand interfaces that remain instantly legible across 24-hour multi-monitor shifts and bright tablet floor inspections. This system pairs unmistakable German industrial color coding with rectilinear switchboard discipline:

1. **Classic Deep Navy Ladder (`.dark`) + Daylight Aluminum (`:root`)**: Control-room dark mode grounds operations on deep midnight navy `#000028` (`--smx-bg-canvas`), lifts structured PLC dashboards onto `#23233c` (`--smx-bg-surface`), and distinguishes active parameter drawers on `#37374d` (`--smx-bg-elevated`). Bright factory-floor mode switches to warm technical aluminum `#f3f3f0` (`--smx-bg-canvas`) and pure white `#ffffff` (`--smx-bg-surface`) with `#000028` ink.
2. **Vivid Industrial Teal (`#00cccc`) & Dynamic Mint (`#00ffb9`)**: Primary interactive controls stand out cleanly in `--smx-teal` (`#00cccc`) paired strictly with `--smx-ink-on-teal` (`#000028`, **`10.1:1`** AAA contrast — never white-on-teal). Live machine heartbeats and active nominal channels illuminate in `--smx-mint` (`#00ffb9`).
3. **Sharp `2px–4px` Geometry & Structured Alarm Hierarchy**: Panels snap to tight `2px` (`--smx-radius-sm`) and `4px` (`--smx-radius-md`) corners, while machine faults surface exclusively through a disciplined `Critical` / `Warning` / `Info` alarm severity strip.

---

## 2. Exact Color Architecture (`.dark` Control Room + `:root` Daylight Floor)

| Semantic Role             | Token (`tokens.css`)                                          | Dark Control Room (`.dark`)       | Daylight Floor (`:root`)          | Contrast & SCADA Role                                           |
| :------------------------ | :------------------------------------------------------------ | :-------------------------------- | :-------------------------------- | :-------------------------------------------------------------- |
| **Base Canvas**           | `--smx-bg-canvas` / `--smx-bg`                                | `#000028`                         | `#f3f3f0`                         | Deep midnight navy floor / technical aluminum daylight ground   |
| **SCADA Panel**           | `--smx-bg-surface`                                            | `#23233c`                         | `#ffffff`                         | PLC tables, line KPI cards, alarm strips                        |
| **Elevated Inspector**    | `--smx-bg-elevated`                                           | `#37374d`                         | `#fafaf8`                         | Active parameter panels & device drawers                        |
| **Top Bar / Subtle Well** | `--smx-bg-header` / `--smx-bg-subtle`                         | `#161634` / `#2d2d47`             | `#e8e8e3` / `#e4e4de`             | Header rails, skeleton slots, meter tracks                      |
| **Primary Ink**           | `--smx-ink`                                                   | `#ffffff`                         | `#000028`                         | Telemetry readouts & titles (`19.5:1` Dark / `17.6:1` Light)    |
| **Secondary Ink**         | `--smx-ink-secondary`                                         | `#d7d7e6`                         | `#2e2e4f`                         | Machine specs & descriptions (`13.8:1` Dark / `11.5:1` Light)   |
| **Muted Metadata**        | `--smx-ink-muted`                                             | `#9d9db8`                         | `#565675`                         | Units, register tags, timestamps (`6.9:1` Dark / `6.4:1` Light) |
| **Primary Teal CTA**      | `--smx-teal` / `--smx-ink-on-teal`                            | `#00cccc` / `#000028`             | `#00cccc` / `#000028`             | Unmistakable high-contrast action button (`10.1:1` AAA)         |
| **Dynamic Mint Live**     | `--smx-mint` / `--smx-mint-ink`                               | `#00ffb9` / `#4dffcd`             | `#00ffb9` / `#006147`             | Running machine LEDs & AA-safe nominal status copy              |
| **Critical Alarm**        | `--smx-alarm` / `--smx-alarm-ink`                             | `#ff2640` / `#ff7a8a`             | `#e61938` / `#b80f29`             | Unacknowledged faults, emergency stops, form validation errors  |
| **Warning / Info**        | `--smx-warning-ink` / `--smx-info-ink`                        | `#ffe46b` / `#5ce0f5`             | `#7a5800` / `#005f78`             | Thermal/pressure advisories and maintenance notices             |
| **Borders & Focus**       | `--smx-border` / `--smx-border-strong` / `--smx-border-focus` | `#3d3d59` / `#5c5c7a` / `#00ffb9` | `#d0d0d9` / `#8c8ca6` / `#007575` | Crisp 1px panel dividers & high-visibility keyboard focus       |

---

## 3. Typography & High-Density Telemetry Tables

- **Industrial UI Sans (`--smx-font-sans` & `--smx-font-display`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Compact section headers (`12px–14px` bold uppercase with `0.06em` tracking) maximize vertical real estate for live machine data.
- **PLC & Register Monospace (`--smx-font-mono`)**: `"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Strictly paired with `.smx-tabular` (`font-variant-numeric: tabular-nums`) on turbine RPM (`3,000 RPM`), steam pressure (`142.6 bar`), output (`184.2 MW`), and OPC-UA addresses (`DB104.DBD12`).

---

## 4. Geometry, Elevation & Relay Motion

- **Rectilinear Radii**: `--smx-radius-sm` (`2px` — alarm badges, inline register chips), `--smx-radius-md` (`4px` — SCADA buttons, inputs, telemetry cards), `--smx-radius-pill` (`9999px` — switch track and live status LED only).
- **Flat Switchboard Elevation**: Panels separate through tonal stepping (`#000028` → `#23233c` → `#37374d`) and 1px `--smx-border` lines, backed by crisp uncolored `--smx-shadow-card` / `--smx-shadow-elevated`.
- **Relay Damping**: `--smx-dur-fast` (`110ms`) and `--smx-dur-base` (`180ms`) with `--smx-ease-plc` (`cubic-bezier(0.2, 0, 0, 1)`). Live running indicators pulse calmly via `.smx-live-dot` (`--smx-dur-pulse`: `2000ms`), collapsing under `prefers-reduced-motion: reduce`.

---

## 5. Interactive States & Anti-Slop Redlines

- **7-State Boundaries**: Complete coverage across default, hover (`--smx-teal-hover` / `--smx-bg-hover`), active, focus-visible (`--smx-shadow-focus`), disabled, loading (`<SmxSpinner>` / `<SmxSkeleton>`), and error (`.smx-input-error` + `--smx-border-alarm` + `aria-invalid` + `role="alert"`).
- **Anti-Slop Redlines**:
  - **NEVER** render white text on `#00cccc` Teal or `#00ffb9` Mint fills — always enforce `#000028` Deep Navy ink (`--smx-ink-on-teal`).
  - **NEVER** use raw `#00ffb9` text on `#ffffff` light mode panels — use `--smx-mint-ink` (`#006147`) for AA legibility.
  - **NEVER** dilute industrial dark navy (`#000028`) into generic slate gray or consumer glassmorphism.
  - **NEVER** include Siemens corporate logos or trademarks — keep all plant visuals clean-room (`TurbineOS SCADA`).
