# Siemens iX Industrial SCADA — AI Coding Skill (`siemens-ix`)

Use this skill to craft SCADA plant consoles, PLC fleet monitors, PID setpoint tuners, and shift-operator control rooms grounded in **Siemens Industrial Experience (iX)** (`ix.siemens.io`): deep-navy dark surfaces (`#000028` / `#161634` / `#23233c` / `#37374d`), daylight shop-floor aluminum (`#f3f3f0` / `#ffffff`), vivid Industrial Teal (`#00cccc` with `#000028` ink = `10.1:1` AAA), Dynamic Mint (`#00ffb9`), collapsible left `ix-menu` rail, and `2px–4px` rectilinear precision.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before writing UI code. Consume `--smx-*` CSS variables exclusively:

| Role                      | CSS Token (`tokens.css`)                                                    | Light (`:root`)                                        | Dark (`.dark`, Default)           |
| :------------------------ | :-------------------------------------------------------------------------- | :----------------------------------------------------- | :-------------------------------- |
| Canvas / Panel / Elevated | `--smx-bg-canvas` / `--smx-bg-surface` / `--smx-bg-elevated`                | `#f3f3f0` / `#ffffff` / `#fafaf8`                      | `#000028` / `#23233c` / `#37374d` |
| Header / Menu Rail        | `--smx-bg-header` / `--smx-bg-rail`                                         | `#e8e8e3` / `#e2e2dc`                                  | `#161634` / `#10102c`             |
| Content Ink (1 / 2 / 3)   | `--smx-ink` / `--smx-ink-secondary` / `--smx-ink-muted`                     | `#000028` / `#2e2e4f` / `#50506e`                      | `#ffffff` / `#d7d7e6` / `#9d9db8` |
| Industrial Teal CTA       | `--smx-teal` / `--smx-ink-on-teal`                                          | `#00cccc` / `#000028`                                  | `#00cccc` / `#000028`             |
| Live Teal / Mint Ink      | `--smx-teal-ink` / `--smx-mint-ink`                                         | `#006161` / `#005c43`                                  | `#33e0e0` / `#4dffcd`             |
| Alarm / Warning / Info    | `--smx-alarm-ink` / `--smx-warning-ink` / `--smx-info-ink`                  | `#b80f29` / `#7a5800` / `#005c75`                      | `#ff7a8a` / `#ffe46b` / `#5ce0f5` |
| Borders & Focus           | `--smx-border` / `--smx-border-focus`                                       | `#d0d0d9` / `#006e6e`                                  | `#3d3d59` / `#00ffb9`             |
| Geometry & Motion         | `--smx-radius-sm` / `--smx-radius-md` / `--smx-dur-fast` / `--smx-ease-plc` | `2px` / `4px` / `110ms` / `cubic-bezier(0.2, 0, 0, 1)` | same                              |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                 | Read first                       | Key primitives & patterns                                                                                                                                                        |
| :----------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| App shell, P&ID schematic, waveforms, event rows | `primitives.tsx`                 | `<SmxAppShell>`, `<SmxPidTopologySvg>`, `<SmxTelemetryTrendSvg>`, `<SmxEventListItem>`, `<SmxPanel>`, `<SmxBadge>`, `<SmxButton loading>`, `<SmxTextField error>`, `<SmxSwitch>` |
| Plant-wide SCADA overview & alarm ACK            | `examples/landing.tsx`           | Collapsible `ix-menu` shell, plant KPI strip, clickable P&ID topology linked to dual-channel load waveform, and ACK-able `ix-event-list`                                         |
| PLC device inventory & diagnostics               | `examples/workspace.tsx`         | Hall & severity category chips, dense PLC table, empty-state filter reset, live signal waveform inspector, and diagnostic ACK                                                    |
| Closed-loop PID & setpoint tuner                 | `examples/content-or-chat.tsx`   | Dynamic SVG PID step-response chart driven by valve/pressure/Kp sliders, thermal guardrails, and OPC-UA audit log                                                                |
| Shift operator clearance & alarm policy          | `examples/auth-and-settings.tsx` | Validated OPS badge & hardware token (`aria-invalid` + `role="alert"`), active shift roster, and interlock policy toggles                                                        |

---

## Step 3: Interactive States & Anti-Slop Rules

1. **AAA Teal Polarity**: Always pair `--smx-teal` (`#00cccc`) fills with `--smx-ink-on-teal` (`#000028`) text — never white text on teal.
2. **Keyboard Focus & Errors**: Apply `--smx-border-focus` + `--smx-shadow-focus` on focus-visible; mark invalid PLC registers with `.smx-input-error`, `aria-invalid="true"`, and `role="alert"`.
3. **Tabular Precision**: Lock all RPM, MW, bar, and DB register columns with `.smx-tabular` and `--smx-font-mono`.
4. **Reduced Motion**: Collapse `.smx-relay`, `.smx-live-dot`, `.smx-spinner`, and `.smx-skeleton` cleanly under `prefers-reduced-motion: reduce`.
5. **Clean-Room Identity**: Keep all emblems clean-room (`TurbineMark` / host SCADA suite — zero Siemens trademarks or proprietary Siemens Sans binaries).
