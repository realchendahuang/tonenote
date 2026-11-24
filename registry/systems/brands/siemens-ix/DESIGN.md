# DESIGN.md — Siemens iX Industrial SCADA Design System

> Unofficial clean-room open-source study grounded in **Siemens Industrial Experience (iX)** (`ix.siemens.io` & `github.com/siemens/ix`, MIT). All plant equipment, OPC-UA addresses, and control rooms belong to the fictional clean-room suite **TurbineOS SCADA** with zero Siemens corporate trademarks or proprietary Siemens Sans binaries.

---

## 1. Philosophy: Zero-Fatigue Control Room Hierarchy

Industrial SCADA operators monitor high-voltage turbines, pressurized steam loops, and PLC interlocks across 12-hour shifts in dimly lit control rooms or bright aluminum shop floors. Siemens iX establishes calm visual discipline so genuine faults cut through immediately:

1. **Deep-Navy Industrial Ladder (`.dark` Default) + Daylight Aluminum (`:root`)**: Dark Mode layers Deep Navy (`#000028`, `--smx-bg-canvas`), Rail Navy (`#10102c`, `--smx-bg-rail`), Header Navy (`#161634`, `--smx-bg-header`), SCADA Panel (`#23233c`, `--smx-bg-surface`), and Elevated Inspector (`#37374d`, `--smx-bg-elevated`). Shop-floor Light Mode switches cleanly to Daylight Aluminum (`#f3f3f0`) and `#ffffff` panels with `#000028` deep navy ink.
2. **Vivid Industrial Teal (`#00cccc`) & Dynamic Mint (`#00ffb9`)**: Primary interactive controls fill with `--smx-teal` (`#00cccc`) paired strictly with `--smx-ink-on-teal` (`#000028`, **`10.1:1` AAA**). Live machine heartbeats glow in `--smx-mint` (`#00ffb9`).
3. **Authentic `ix-application` Shell**: Every SCADA view mounts inside `SmxAppShell` — pairing a persistent top `ix-application-header` with a collapsible vertical left `ix-menu` rail accented by `3px` Industrial Teal active indicators.

---

## 2. Exact Color Architecture & WCAG AA/AAA Contrast Matrix

| Semantic Role                | Token (`tokens.css`)                                                                 | Light Mode (`:root`)                           | Dark Mode (`.dark`, Default)                   | Contrast & Industrial Role                                 |
| :--------------------------- | :----------------------------------------------------------------------------------- | :--------------------------------------------- | :--------------------------------------------- | :--------------------------------------------------------- |
| **Base Canvas**              | `--smx-bg` / `--smx-bg-canvas`                                                       | `#f3f3f0`                                      | `#000028`                                      | Main control-room & shop-floor backdrop                    |
| **SCADA Surface / Elevated** | `--smx-bg-surface` / `--smx-bg-elevated`                                             | `#ffffff` / `#fafaf8`                          | `#23233c` / `#37374d`                          | Equipment cards, P&ID frames, node inspectors              |
| **Header & Menu Rail**       | `--smx-bg-header` / `--smx-bg-rail`                                                  | `#e8e8e3` / `#e2e2dc`                          | `#161634` / `#10102c`                          | Top `ix-application-header` & vertical `ix-menu` rail      |
| **Subtle / Hover**           | `--smx-bg-subtle` / `--smx-bg-hover`                                                 | `#e4e4de` / `rgba(0,0,40,0.06)`                | `#2d2d47` / `rgba(0,204,204,0.12)`             | Switch tracks, skeleton blocks, table hover                |
| **Primary Ink**              | `--smx-ink`                                                                          | `#000028`                                      | `#ffffff`                                      | KPI numerals & machine titles (`17.6:1` / `19.6:1` AAA)    |
| **Secondary / Muted Ink**    | `--smx-ink-secondary` / `--smx-ink-muted`                                            | `#2e2e4f` / `#50506e`                          | `#d7d7e6` / `#9d9db8`                          | Diagnostics & timestamps (`7.2:1` Light / `7.6:1` Dark)    |
| **Industrial Teal CTA**      | `--smx-teal` / `--smx-teal-hover` / `--smx-ink-on-teal`                              | `#00cccc` / `#00b3b3` / `#000028`              | `#00cccc` / `#26e0e0` / `#000028`              | Primary SCADA actions (`10.1:1` AAA on `#00cccc`)          |
| **Teal / Mint AA Ink**       | `--smx-teal-ink` / `--smx-mint-ink`                                                  | `#006161` / `#005c43`                          | `#33e0e0` / `#4dffcd`                          | Live register addresses & nominal status text (`>= 6.8:1`) |
| **Critical Alarm**           | `--smx-alarm` / `--smx-alarm-ink` / `--smx-alarm-soft`                               | `#e61938` / `#b80f29` / `rgba(230,25,56,0.11)` | `#ff2640` / `#ff7a8a` / `rgba(255,38,64,0.18)` | Hard interlock trips & E-stop buttons                      |
| **Warning / Info**           | `--smx-warning-ink` / `--smx-info-ink`                                               | `#7a5800` / `#005c75`                          | `#ffe46b` / `#5ce0f5`                          | Bearing drift warnings & maintenance notices               |
| **Borders & Focus**          | `--smx-border` / `--smx-border-strong` / `--smx-border-focus` / `--smx-border-alarm` | `#d0d0d9` / `#8787a2` / `#006e6e` / `#cc1430`  | `#3d3d59` / `#5c5c7a` / `#00ffb9` / `#ff2640`  | 1px technical frames & keyboard focus rings                |

---

## 3. Typography & High-Density Readability

- **Technical Display & UI (`--smx-font-display` & `--smx-font-sans`)**: `"IBM Plex Sans", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif` — clean DIN-inspired neo-grotesque clarity without soft consumer curves.
- **OPC-UA & Telemetry Monospace (`--smx-font-mono`)**: `"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — locked with `.smx-tabular` (`tabular-nums`) across MW outputs, bar pressures, RPMs, and `DB101.DBD04` register tags.

---

## 4. Signature Siemens iX Components & Relay Motion

- **Core Industrial Primitives (`primitives.tsx`)**:
  - `SmxAppShell` — Full `ix-application` frame combining `ix-application-header` and collapsible `ix-menu` rail.
  - `SmxPidTopologySvg` — Interactive Combined-Cycle Steam Turbine P&ID diagram highlighting active, warning, and tripped equipment.
  - `SmxTelemetryTrendSvg` — Dual-channel industrial SVG waveform chart with warning dashed limit line.
  - `SmxEventListItem` — Official 4px severity left-border `ix-event-list` row with one-click ACK.
- **Sharp Engineering Geometry**: `--smx-radius-sm` (`2px`) and `--smx-radius-md` (`4px`); `--smx-dur-fast` (`110ms`) and `--smx-dur-base` (`180ms`) along `--smx-ease-plc` (`cubic-bezier(0.2, 0, 0, 1)`). Collapses cleanly under `prefers-reduced-motion: reduce`.

---

## 5. Interactive States & Anti-Slop Redlines

- **7-State Coverage**: All buttons, category chips, sliders, inputs, and switches implement default, hover, active, focus-visible (`--smx-shadow-focus`), disabled, loading (`<SmxSpinner>` / `<SmxSkeleton>`), and error (`.smx-input-error` + `aria-invalid` + `role="alert"`).
- **Anti-Slop Redlines**:
  - **NEVER** render white text (`#ffffff`) directly on `#00cccc` Industrial Teal buttons — ALWAYS use `--smx-ink-on-teal` (`#000028`, `10.1:1` AAA).
  - **NEVER** omit the collapsible left `ix-menu` rail on primary SCADA application views.
  - **NEVER** soften industrial dashboards with pill cards or pastel glass blur — maintain sharp `2px–4px` rectilinear boundaries.
  - **NEVER** include Siemens corporate logos or Siemens Sans binaries — use clean-room `TurbineMark` and _TurbineOS SCADA_.
