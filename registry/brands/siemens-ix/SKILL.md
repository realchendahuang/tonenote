# Siemens iX Industrial SCADA — AI Coding Skill (`siemens-ix`)

Use this skill to craft industrial SCADA dashboards, manufacturing line monitors, PLC parameter inspectors, and plant alarm consoles grounded in **Siemens Industrial Experience (iX)** (`ix.siemens.io`): classic deep navy surfaces (`#000028` / `#23233c` / `#37374d`) with daylight aluminum light mode (`#f3f3f0` / `#ffffff`), vivid teal-cyan (`#00cccc`) primary controls paired with deep navy ink (`#000028`), dynamic mint (`#00ffb9`) active indicators, and crisp `2px–4px` engineering geometry.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before writing UI code. Consume semantic CSS custom properties instead of raw hex literals:

| Role                             | CSS Token (`tokens.css`)                                                    | Light (`:root`)                                        | Dark (`.dark`)                    |
| :------------------------------- | :-------------------------------------------------------------------------- | :----------------------------------------------------- | :-------------------------------- |
| Base Canvas                      | `--smx-bg-canvas` / `--smx-bg`                                              | `#f3f3f0`                                              | `#000028`                         |
| Panel / Elevated Deck            | `--smx-bg-surface` / `--smx-bg-elevated`                                    | `#ffffff` / `#fafaf8`                                  | `#23233c` / `#37374d`             |
| Header / Subtle Well             | `--smx-bg-header` / `--smx-bg-subtle`                                       | `#e8e8e3` / `#e4e4de`                                  | `#161634` / `#2d2d47`             |
| Primary Teal / Ink on Teal       | `--smx-teal` / `--smx-ink-on-teal`                                          | `#00cccc` / `#000028`                                  | `#00cccc` / `#000028`             |
| Dynamic Mint / AA Mint Ink       | `--smx-mint` / `--smx-mint-ink`                                             | `#00ffb9` / `#006147`                                  | `#00ffb9` / `#4dffcd`             |
| Content Ink (1 / 2 / 3)          | `--smx-ink` / `--smx-ink-secondary` / `--smx-ink-muted`                     | `#000028` / `#2e2e4f` / `#565675`                      | `#ffffff` / `#d7d7e6` / `#9d9db8` |
| Alarm Strip (Crit / Warn / Info) | `--smx-alarm-ink` / `--smx-warning-ink` / `--smx-info-ink`                  | `#b80f29` / `#7a5800` / `#005f78`                      | `#ff7a8a` / `#ffe46b` / `#5ce0f5` |
| Radii & Motion                   | `--smx-radius-sm` / `--smx-radius-md` / `--smx-dur-fast` / `--smx-ease-plc` | `2px` / `4px` / `110ms` / `cubic-bezier(0.2, 0, 0, 1)` | same                              |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                            | Read first                       | Key primitives & interaction patterns                                                                                                                                                                                           |
| :---------------------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Teal/navy buttons, alarm badges, PLC inputs, live mint dots | `primitives.tsx`                 | `<SmxButton variant="primary \| secondary \| outline \| alarm" loading>`, `<SmxTextField error>`, `<SmxBadge tone="mint \| alarm \| warning \| info \| neutral">`, `<SmxPanel>`, `<SmxSwitch>`, `<SmxSpinner>`, `<SmxSkeleton>` |
| Plant floor SCADA overview & alarm strip                    | `examples/landing.tsx`           | TurbineOS SCADA header, Critical/Warning/Info alarm summary bar, high-density machine telemetry cards, and live plant OEE gauge                                                                                                 |
| Filterable PLC node inventory & line monitor                | `examples/workspace.tsx`         | Multi-filter PLC table (severity + line + search), empty-state recovery action, and machine health & OPC-UA node inspector                                                                                                      |
| Interactive device parameter inspector & setpoint tuner     | `examples/content-or-chat.tsx`   | Live turbine/compressor selector, steam valve & RPM PID setpoint sliders, real-time thermal bar, and interlock write log                                                                                                        |
| Operator badge auth & alarm escalation settings             | `examples/auth-and-settings.tsx` | Validated operator badge & PLC write-token form (`aria-invalid` + `role="alert"`), audible horn & interlock toggles                                                                                                             |

---

## Step 3: Interactive States & Boundary Rules

1. **Keyboard Focus (`focus-visible`)**: Every button, alarm filter tab, slider, input, and toggle switch MUST display a sharp `2px` focus halo via `--smx-border-focus` and `--smx-shadow-focus`.
2. **Loading & PLC Write Cycles**: Show `<SmxButton loading>` (embedded `<SmxSpinner>`) during PLC register writes or diagnostics, and `<SmxSkeleton>` while live OPC-UA tags poll.
3. **Inline Validation Errors**: Validate badge IDs, setpoint bounds, and write tokens explicitly; apply `.smx-input-error` (`--smx-border-alarm` + `--smx-shadow-alarm`), `aria-invalid="true"`, and a `role="alert"` message in `--smx-alarm-ink`.
4. **Reduced Motion**: Collapse `.smx-relay`, `.smx-live-dot`, `.smx-spinner`, and `.smx-skeleton` cleanly under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't Anti-Examples

- **DO** pair `--smx-teal` (`#00cccc`) primary CTAs exclusively with `--smx-ink-on-teal` (`#000028`, `10.1:1` AAA) and `4px` corners (`--smx-radius-md`):
  ```tsx
  <SmxButton variant="primary">Commit PLC Setpoint</SmxButton>
  ```
- **DON'T** put white text on `#00cccc` or `#00ffb9`, or style SCADA buttons as soft consumer bubbles:
  ```tsx
  {
    /* BAD: 2.1:1 contrast failure white-on-teal & off-brand consumer pill */
  }
  <button className="rounded-3xl bg-[#00cccc] text-white">Commit</button>;
  ```
- **DO** use `--smx-mint-ink` and `--smx-teal-ink` for text labels on `#ffffff` daylight surfaces so every label clears WCAG AA (`>= 5.5:1`).
- **DO** apply `.smx-tabular` and `--smx-font-mono` to every RPM, bar pressure, megawatt output, and PLC register address.
- **DON'T** introduce decorative purple gradients or drop-shadow glow blobs on industrial telemetry decks.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's existing router, state store, telemetry transport (OPC-UA/MQTT/WebSocket), and TypeScript interfaces.
- Load `Inter`, `IBM Plex Mono`, and `Noto Sans SC` via the URLs in `brand.json`.
- Keep all emblems clean-room (`TurbineMark` or host factory identity — zero Siemens trademarks).
- Verify Dark (`.dark`, default control room) and Light (`:root`, daylight floor) modes, `390px` mobile horizontal safety (`min-w-0` + scrollable tables), keyboard navigation, and inline form alerts before finishing.
