# Tactile Industrial (`tactile-industrial`) — Executable AI Coding Skill

Use this skill when building hardware-as-UI interfaces inspired by **Dieter Rams functionalism, German studio instrumentation, and pocket modular synthesizers**: bead-blasted warm aluminum (`light`) / anodized matte gunmetal (`dark`) chassis, recessed dark LCD display wells, 3D beveled keycaps with physical `2px` press travel, discrete knurled rotary dials, and strict functional color coding.

---

## 1. Verified Token Quick Reference (`tokens.css`)

| Role               | CSS Variable                                             | Light (Aluminum)                  | Dark (Gunmetal)                   | Usage                                                                  |
| :----------------- | :------------------------------------------------------- | :-------------------------------- | :-------------------------------- | :--------------------------------------------------------------------- |
| Chassis Canvas     | `--ind-bg` / `--ind-bg-chassis`                          | `#e9e7e2` / `#e1ded7`             | `#18191b` / `#1e2023`             | Outer enclosure & instrument bays                                      |
| Faceplate / Well   | `--ind-bg-panel` / `--ind-bg-well`                       | `#eeece7` / `#dcd9d2`             | `#232528` / `#131416`             | `.ind-panel` modules & `.ind-well` troughs                             |
| Recessed LCD       | `--ind-lcd-bg` / `--ind-lcd-ink`                         | `#1c201e` / `#d7e5c6`             | `#0f1311` / `#dff0c9`             | `.ind-lcd` dark glass + `--ind-lcd-orange`                             |
| Keycap Surfaces    | `--ind-key-bone` / `--ind-key-charcoal`                  | `#f5f3ee` / `#2a2c30`             | `#303338` / `#222428`             | Neutral & utility keycaps (`.ind-keycap-bone`, `.ind-keycap-charcoal`) |
| Functional Signals | `--ind-orange` / `--ind-olive` / `--ind-ochre`           | `#ff4f00` / `#2e8b57` / `#d99b00` | `#ff550a` / `#38a86a` / `#e8b010` | Power/Record · Armed LED · Caution only                                |
| Accessible Ink     | `--ind-ink` / `--ind-ink-secondary` / `--ind-ink-silk`   | `#18191b` / `#43464b` / `#4d5056` | `#ecebe6` / `#bcbec3` / `#a3a7ae` | Headings, body, `.ind-silk` legends                                    |
| Seams & Motion     | `--ind-seam` / `--ind-dur-press` / `--ind-ease-detent`   | `#c5c1b8` / `65ms`                | `#32353b` / `65ms`                | `cubic-bezier(0.2, 0.9, 0.3, 1)` zero-overshoot                        |
| Radii & Fonts      | `--ind-radius-sm/md/lg` / `--ind-font-display/sans/mono` | `5px` / `8px` / `12px`            | `5px` / `8px` / `12px`            | Space Grotesk + Inter + JetBrains Mono                                 |

> **Utility Classes**: `.ind-chassis`, `.ind-panel`, `.ind-well`, `.ind-lcd`, `.ind-grille`, `.ind-silk`, `.ind-keycap` + `.ind-keycap-bone`/`.ind-keycap-charcoal`/`.ind-keycap-orange`, `.ind-dial-cap`, `.ind-rocker-thumb`, `.ind-led-pulse`, `.ind-lcd-boot`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Verified exports: `IndChassisMark`, `IndIcon`, `IndSilkLabel`, `IndLedPip`, `IndKeycap`, `IndSpinner`, `IndInput`, `IndRotaryDial`, `IndRockerSwitch`, `IndSpeakerGrille`, `IndLcdScreen`, `IndVuMeter`, `IndHardwareSpecimen`.

- **Default / Hover / Active**: `<IndKeycap variant="bone" | "charcoal" | "orange">` maintains `3px` stacked relief (`--ind-shadow-key-bone`, `--ind-shadow-key-charcoal`, `--ind-shadow-key-orange`) and visibly depresses `translateY(2px)` on press (`65ms`).
- **Focus-Visible**: Every interactive keycap, encoder, rocker switch, and input carries an explicit `2px` `--ind-orange` focus ring (`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ind-orange)]`).
- **Disabled**: Native `disabled` lowers opacity to `0.55`, disables press travel, and shows `cursor-not-allowed`.
- **Loading**: Pass `loading` to `<IndKeycap>` (sets `aria-busy="true"`, depresses keycap, pulses ochre/orange LED pip) or mount `<IndSpinner tone="ochre" label="SCANNING BUS…" />` (`role="status"`).
- **Error / Validation**: Use `<IndInput error="..." />` to illuminate a pulsing Signal Orange LED pip, set `aria-invalid="true"`, border the well in `--ind-orange`, and display a `role="alert"` diagnostic readout (`--ind-orange-tint` / `--ind-orange-ink`).

---

## 3. Movement Do / Don't Code Examples

```tsx
// DO: Neutral chassis + functional Signal Orange primary action + recessed LCD + real fault validation
<section className="ind-panel p-4" style={{ borderRadius: "var(--ind-radius-lg)" }}>
  <IndLcdScreen title="CH-01 MONITOR" status="ARMED" statusTone="olive">
    <div className="tabular-nums text-sm text-[var(--ind-lcd-ink)]">-12.4 dBFS · 48kHz</div>
  </IndLcdScreen>
  <IndInput label="SERVICE PIN" value={pin} error={pinErr} onChange={onPinChange} />
  <IndKeycap variant="orange" loading={busy} onClick={commit}>COMMIT CALIBRATION</IndKeycap>
</section>

// DON'T: Decorative rainbow gradients, blurred glass cards, rubbery overshoot, or non-tabular LCD counters
<button className="rounded-full bg-gradient-to-r from-purple-500 to-pink-500 backdrop-blur-md transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]">
  Start
</button>
```

---

## 4. Progressive Few-Shot Lookup

- **Faceplate landing & live LCD transport**: `examples/landing.tsx` (`IndLcdScreen`, `IndRotaryDial`, 5-key transport deck)
- **Modular rack, faders & step sequencer**: `examples/workspace.tsx` (16-step pad matrix, `IndVuMeter`, BPM clock)
- **Field recorder & annotated technical manual**: `examples/content-or-chat.tsx` (interactive `[A]`–`[D]` callouts, ochre caution box)
- **PIN lock, rocker calibration & firmware self-test**: `examples/auth-and-settings.tsx` (`IndInput` + 3×4 keypad validation, `IndRockerSwitch`, `IndSpinner`)

---

## 5. Host Integration & Anti-Breakage Checklist

1. **Import `tokens.css` once** at host app root and toggle `.dark` on `<html>` to switch smoothly between Light Aluminum (`#e9e7e2`) and Dark Gunmetal (`#18191b`).
2. **Load web fonts** from `pack.json` `fontImportUrls` (`Space Grotesk`, `Inter`, `JetBrains Mono`, `Noto Sans SC`); never render CJK text in Songti.
3. **Never hardcode light/dark hexes** inside TSX components — bind surfaces, borders, LEDs, and LCD readouts strictly to `--ind-*` variables.
4. **Enforce `tabular-nums`** on every meter, frequency, gain, timecode, and PIN readout so live telemetry never shifts horizontally.
5. **Respect `prefers-reduced-motion: reduce`**: `tokens.css` collapses `.ind-keycap`, `.ind-dial-cap`, `.ind-led-pulse`, and `.ind-lcd-boot` transitions automatically; keep custom motion on `--ind-ease-detent` (`cubic-bezier(0.2, 0.9, 0.3, 1)`).
6. **Zero third-party hardware trademarks**: use `<IndChassisMark>` and `<IndHardwareSpecimen>` clean-room SVG graphics only.
