# Teenage Engineering Stockholm Field System — AI Coding Skill (`teenage-engineering`)

Use this skill to design and build portable synthesizer interfaces, step-sequencer workspaces, hardware companion apps, and minimalist industrial consoles grounded in **Teenage Engineering's Stockholm Field System, OP-1, and EP-133 industrial UI grammar**: matte bead-blasted anodized aluminum (`#EAEAE6` / `#F6F6F3` / `#FFFFFF` / `#DEDED8`) in Light flipping seamlessly to obsidian matte anodized aluminum (`#141416` / `#1C1C20` / `#26262B` / `#0E0E10`) in Dark, four color-coded rotary encoder channels (Signal Orange, Cobalt, Ochre, Mint), `1px` silk-screen micro-labels, and flush pitch-black OLED vector screens (`#09090B`).

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before authoring UI. Consume `--tge-*` semantic tokens exclusively — never reach for raw utility palette colors or warm beige Braun tones:

| Role                         | CSS Token (`tokens.css`)                                                           | Light (`:root`)                               | Dark (`.dark`)                                |
| :--------------------------- | :--------------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- |
| Anodized Aluminum / Obsidian | `--tge-bg` / `--tge-surface` / `--tge-elevated`                                    | `#eaeae6` / `#f6f6f3` / `#ffffff`             | `#141416` / `#1c1c20` / `#26262b`             |
| Recessed Well & Hover        | `--tge-recessed` / `--tge-hover`                                                   | `#deded8` / `#d4d4cd`                         | `#0e0e10` / `#2e2e35`                         |
| Flush OLED Viewport & Grid   | `--tge-oled` / `--tge-oled-grid` / `--tge-oled-ink`                                | `#09090b` / `#1e1e24` / `#f4f4f1`             | `#09090b` / `#1e1e24` / `#f4f4f1`             |
| Signal & Primary Action      | `--tge-signal` / `--tge-primary` / `--tge-on-primary`                              | `#ff5719` / `#cc3d00` / `#ffffff`             | `#ff5719` / `#ff5719` / `#120703`             |
| Inline Signal & Soft Surface | `--tge-primary-ink` / `--tge-primary-soft` / `--tge-primary-border`                | `#a83000` / `#fff1eb` / `#f5a687`             | `#ff7a47` / `#2e150b` / `#6e3118`             |
| Silk-Screen Neutral Inks     | `--tge-ink` / `--tge-ink-secondary` / `--tge-ink-muted`                            | `#141416` / `#3d3d42` / `#54545b`             | `#f4f4f1` / `#c8c8ce` / `#a0a0aa`             |
| 1px Machined Seams           | `--tge-hairline` / `--tge-line` / `--tge-line-strong`                              | `#d0d0c9` / `#babab2` / `#96968e`             | `#2a2a30` / `#3c3c44` / `#565660`             |
| Four Encoder Channel Inks    | `--tge-primary-ink` / `--tge-cobalt-ink` / `--tge-ochre-ink` / `--tge-mint-ink`    | `#a83000` / `#114aa1` / `#7a4f00` / `#0c5e3f` | `#ff7a47` / `#6eb3ff` / `#f5c754` / `#5ee2b1` |
| OLED Vector Trace Colors     | `--tge-oled-orange` / `--tge-oled-cobalt` / `--tge-oled-ochre` / `--tge-oled-mint` | `#ff6b35` / `#5ca8ff` / `#f5c242` / `#3ee0a4` | same (invariant high-contrast OLED screen)    |
| Radii & Mechanical Snap      | `--tge-radius-xs` / `--tge-radius-sm` / `--tge-dur-snap`                           | `2px` / `4px` / `90ms`                        | same                                          |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                  | Read first                       | Key primitives & patterns                                                                                                                                                                                                                                                                           |
| :------------------------------------------------ | :------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Aluminum surfaces, buttons, encoders & OLED frame | `primitives.tsx`                 | `<KlangverkMark>`, `<TgeButton variant="primary \| secondary \| outline \| ghost \| danger" loading>`, `<TgeBadge tone="signal \| cobalt \| ochre \| mint \| danger \| neutral">`, `<TgePanel>`, `<TgeEncoderKnob>`, `<TgeOledScreen>`, `<TgeInput>`, `<TgeSwitch>`, `<TgeBanner>`, `<TgeSkeleton>` |
| Portable synthesizer showcase & live oscilloscope | `examples/landing.tsx`           | `1px` machined hardware header, rig selector (`KV-1 FIELD \| KV-133 BEAT \| KV-6 MIX`), live flush `--tge-oled` waveform display, four-encoder parameter strip, and silk-screen spec ledger                                                                                                         |
| Interactive 16-step sequencer & 4-encoder deck    | `examples/workspace.tsx`         | Clickable `16 × 4` polyrhythmic step grid, Signal Orange/Cobalt/Ochre/Mint rotary encoder controls, 4-track tape deck switcher, live OLED playhead view, and `overflow-x-auto` MIDI patch table                                                                                                     |
| Synth engine patch library & field session notes  | `examples/content-or-chat.tsx`   | Filterable patch archive (`ALL \| FM \| PULSE \| DRUM \| TAPE`), four-encoder coordinate sheet, OLED harmonic bar spectrum, and appendable field recording memo log                                                                                                                                 |
| Firmware serial pairing & USB-C / MIDI settings   | `examples/auth-and-settings.tsx` | Validated `KV1-XXXX-XXXX` serial pairing form with `role="alert"` inline feedback, 32-bit float audio / BLE MIDI / tape write-protect toggles, and battery/flash telemetry                                                                                                                          |

---

## Step 3: Semantic Token Discipline & Industrial Restraint

1. **Cool Neutral Aluminum vs. Warm Mid-Century Hardware**: Anchor Light mode in crisp Stockholm anodized aluminum (`--tge-bg`: `#eaeae6`, `--tge-surface`: `#f6f6f3`, `--tge-recessed`: `#deded8`) and Dark mode in matte obsidian (`#141416` / `#1c1c20` / `#26262b`). Never drift into warm beige or consumer glossy grays.
2. **WCAG AA Signal Orange Polarity**: Never put white text on raw `--tge-signal` (`#ff5719`, `3.21:1` failure). In Light mode, route solid CTA buttons to `--tge-primary` (`#cc3d00` + `#ffffff` = `4.96:1` AA) and inline labels to `--tge-primary-ink` (`#a83000`, `>= 5.03:1` even on recessed wells). In Dark mode, pair luminous `--tge-primary` (`#ff5719`) with deep charcoal `--tge-on-primary` (`#120703` = `6.27:1` AA+).
3. **Color-Coded Encoder Parameter Binding**: Maintain strict semantic mapping across all four rotary channels — Signal Orange (`--tge-primary` / `--tge-oled-orange`), Cobalt (`--tge-cobalt` / `--tge-oled-cobalt`), Ochre (`--tge-ochre` / `--tge-oled-ochre`), and Mint (`--tge-mint` / `--tge-oled-mint`) — so each dial color matches its exact vector trace inside `--tge-oled`.
4. **Flush OLED Invariance**: Keep embedded oscilloscope and step-sequencer screens anchored on `--tge-oled` (`#09090b`) in both Light and Dark themes, using `--tge-oled-ink` (`#f4f4f1`) and `--tge-oled-muted` (`#a1a1aa`) for guaranteed high-contrast instrument legibility.
5. **1px Seams, Tight Radii & Narrow-Viewport Safety**: Separate modules with `1px solid` `--tge-hairline` and `--tge-line`, cap radii at `2px–6px`, enforce `.tge-tabular` on BPM/Hz/dB numerals, and wrap multi-column sequencer or MIDI tables in `overflow-x-auto` with `min-w-0` containers.

---

## Step 4: Do / Don't Anti-Examples

- **DO** use calibrated `--tge-primary` + `--tge-on-primary` for active hardware keys and preserve crisp `4px` geometry:
  ```tsx
  <TgeButton variant="primary" size="md">
    Arm Tape Track 01
  </TgeButton>
  ```
- **DON'T** put white labels on raw `#ff5719`, wrap instrument panels in heavy drop shadows, or use bubbly pill radii on machined buttons:
  ```tsx
  {
    /* BAD: 3.21:1 WCAG failure and consumer glassmorphism */
  }
  <button className="rounded-full bg-[#ff5719] text-white shadow-2xl backdrop-blur-md">
    Arm Track
  </button>;
  ```
- **DO** bind rotary encoder colors (`--tge-primary`, `--tge-cobalt`, `--tge-ochre`, `--tge-mint`) identically to their corresponding OLED vector graph parameters (`--tge-oled-orange`, `--tge-oled-cobalt`, `--tge-oled-ochre`, `--tge-oled-mint`).
- **DON'T** embed Teenage Engineering wordmarks, OP-1 silhouettes, or patented hardware drawings — use clean-room `<KlangverkMark>` or the host application's identity.

---

## Step 5: Host Adoption Checklist

- Keep host application routing, WebAudio/WebMIDI engines, and auth hooks untouched; bind `--tge-*` CSS custom properties cleanly at the theme layer.
- Load `Space Grotesk`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` from `brand.json` font URLs so Scandinavian hardware labels, bilingual field manuals, and tabular OLED readouts align crisply.
- Verify Light (`:root`), Dark (`.dark`), `390px` horizontal safety (`overflow-x-hidden` on root, `overflow-x-auto` on tables, `min-w-0` on flex/grid children), and WCAG 2.1 AA contrast across every state.
