# DESIGN.md — Teenage Engineering Stockholm Field System (Clean-Room Specification)

> Unofficial 100% clean-room industrial design specification inspired by **Teenage Engineering's Stockholm Field System (`OP-1 Field`, `TX-6`, `TP-7`, `CM-15`) and `EP-133 K.O. II`** (`teenage.engineering`). Captures contemporary Scandinavian portable synthesizer and precision audio-hardware grammar: bead-blasted cool anodized aluminum (`#EAEAE6` / `#F6F6F3` / `#FFFFFF` / `#DEDED8`) in Light seamlessly flipping to matte obsidian anodized aluminum (`#141416` / `#1C1C20` / `#26262B` / `#0E0E10`) in Dark, four color-coded rotary encoder channels (Signal Orange, Cobalt, Ochre, Mint), crisp `1px` machined seams with uppercase silk-screen micro-labels, and an invariant flush pitch-black OLED vector oscilloscope (`#09090B`). All interactive demonstrations use the fictional Stockholm portable audio ecosystem **Klangverk Field Audio (声场工坊)** with zero Teenage Engineering trademarks or patented CAD geometry.

---

## 1. Philosophy & Visual Thesis: Scandinavian Precision Meets Playful Graphic Engineering

Portable synthesizers and pocket field instruments live at an unusual intersection of aerospace CNC machining and immediate creative play. Unlike warm 1960s German kitchen/hi-fi functionalism (characterized by cream-beige housings, tall beveled switches, and muted olive indicators) or stark binary dot-matrix smartphone operating systems, Teenage Engineering's Stockholm aesthetic fuses ultra-flat anodized metal architecture with crisp, color-coded graphic feedback. Four disciplined design tenets govern every pixel of this system:

1. **Cool Bead-Blasted Anodized Aluminum & Matte Obsidian Dual Polarity**:
   - **Light (`:root`)** models raw bead-blasted aluminum milled from a single CNC block: `--tge-bg` (`#eaeae6`) forms the structural chassis deck, `--tge-surface` (`#f6f6f3`) marks flat keycap islands and module tiles, `--tge-elevated` (`#ffffff`) carries crisp technical datasheets and modal dialogs, and `--tge-recessed` (`#deded8`) defines encoder wells, table headers, and inset switch trays. Every neutral stays cool-neutral rather than cream or yellow-warm.
   - **Dark (`.dark`)** flips cleanly into black-anodized obsidian aluminum: `--tge-bg` (`#141416`) establishes the matte stage, `--tge-surface` (`#1c1c20`) holds instrument panels, `--tge-elevated` (`#26262b`) raises active cards and inspectors, and `--tge-recessed` (`#0e0e10`) carves deep recessed channels for step tracks and encoder beds. Zero component-level color branches are required when toggling polarity.
2. **Four-Channel Color-Coded Rotary Encoder Architecture**:
   - Portable synthesizers have dozens of synthesis parameters but tiny physical footprints. Stockholm hardware solves cognitive load by permanently assigning four distinct physical colors to four endless rotary encoders—and mirroring those exact four colors inside the OLED screen's parameter curves, bars, and vector nodes.
   - This specification formalizes that mapping into WCAG-verified semantic tokens: **Channel A — Signal Orange** (`--tge-primary` / `--tge-signal` / `--tge-oled-orange`) for primary cutoff, recording, and critical triggers; **Channel B — Cobalt** (`--tge-cobalt` / `--tge-oled-cobalt`) for resonance, carrier waveforms, and MIDI routing; **Channel C — Ochre** (`--tge-ochre` / `--tge-oled-ochre`) for tape drive, envelope decay, and modulation peaks; and **Channel D — Mint** (`--tge-mint` / `--tge-oled-mint`) for LFO rate, sync lock, and healthy hardware telemetry.
3. **Flush Pitch-Black OLED Oscilloscope Invariance (`#09090B`)**:
   - On a physical Field instrument, the all-glass flush OLED screen remains pitch black regardless of whether the aluminum chassis around it sits in bright Stockholm sunlight or a dark performance studio.
   - Accordingly, `--tge-oled` (`#09090b`) and its subtle reticle grid `--tge-oled-grid` (`#1e1e24`) stay permanently pitch black in both Light and Dark themes. All typography and vector traces inside OLED frames draw strictly from `--tge-oled-ink` (`#f4f4f1`), `--tge-oled-muted` (`#a1a1aa`), and the four luminous OLED vector tokens (`--tge-oled-orange`, `--tge-oled-cobalt`, `--tge-oled-ochre`, `--tge-oled-mint`), guaranteeing `7.02:1` to `18.05:1` instrument legibility in every viewing mode.
4. **1px Machined Seams & Laser-Etched Silk-Screen Discipline**:
   - Structure is articulated by razor-sharp `1px` seams (`--tge-hairline`, `--tge-line`, `--tge-line-strong`) and tight mechanical corner radii (`2px`–`6px`) rather than hazy consumer drop shadows or glassmorphic blur.
   - Every hardware zone carries concise uppercase monospace silk-screen micro-labels (`.tge-silk` — e.g., `SYNTH · 01`, `TAPE · 4TRK`, `ENC-A / CUTOFF`, `BPM 124.0`, `32-BIT FLOAT`) locked to `.tge-tabular` (`font-variant-numeric: tabular-nums`) so numeric readouts never jitter while knobs rotate or sequencers step.

---

## 2. Color & Surface Hierarchy (`tokens.css` Canonical Map)

Every color, surface tier, encoder channel, OLED vector ink, and hairline token declared in `tokens.css` is authored 100% clean-room and mathematically verified against WCAG 2.1 AA (`>= 4.5:1`) across both Light (`:root`) and Dark (`.dark`) polarities.

| Semantic Role                     | Token (`tokens.css`)                                                               | Light (`:root`)                               | Dark (`.dark`)                                | Stockholm Hardware & Field Synth Usage                                                      |
| :-------------------------------- | :--------------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- | :------------------------------------------------------------------------------------------ |
| **Anodized Chassis Floor**        | `--tge-bg`                                                                         | `#eaeae6`                                     | `#141416`                                     | Root CNC bead-blasted aluminum (Light) / obsidian matte aluminum (Dark) chassis deck        |
| **Primary Keydeck / Panel**       | `--tge-surface`                                                                    | `#f6f6f3`                                     | `#1c1c20`                                     | Instrument panels, sequencer chassis cards, firmware settings blocks, top control bar       |
| **Elevated Datasheet / Overlay**  | `--tge-elevated`                                                                   | `#ffffff`                                     | `#26262b`                                     | Rotary knob caps, clean spec sheets, modal overlays, active detail cards                    |
| **Recessed Well & Tray**          | `--tge-recessed`                                                                   | `#deded8`                                     | `#0e0e10`                                     | Table headers, encoder socket trays, inactive step wells, skeleton bars                     |
| **Interactive Hover Surface**     | `--tge-hover`                                                                      | `#d4d4cd`                                     | `#2e2e35`                                     | Pointer hover states on flat aluminum keys, table rows, and ghost utility triggers          |
| **Flush OLED Screen & Grid**      | `--tge-oled` / `--tge-oled-grid`                                                   | `#09090b` / `#1e1e24`                         | `#09090b` / `#1e1e24`                         | Invariant pitch-black flush glass oscilloscope, harmonic analyzer & step-playhead screen    |
| **Pure Signal Orange Marker**     | `--tge-signal`                                                                     | `#ff5719`                                     | `#ff5719`                                     | Non-text active REC LED dots, encoder ring rim, motion progress bars, active playhead ticks |
| **Primary Action Fill**           | `--tge-primary`                                                                    | `#cc3d00`                                     | `#ff5719`                                     | Solid primary CTA buttons, armed sequencer steps, active transport switches                 |
| **Primary Hover / Active**        | `--tge-primary-hover` / `--tge-primary-active`                                     | `#a83200` / `#8a2900`                         | `#ff723d` / `#e0460d`                         | Tactile pointer hover and pressed-keycap states on Signal Orange controls                   |
| **Ink on Primary Fill**           | `--tge-on-primary`                                                                 | `#ffffff`                                     | `#120703`                                     | Verified AA/AA+ foreground ink paired with `--tge-primary` across Light & Dark              |
| **Inline Signal Action Ink**      | `--tge-primary-ink`                                                                | `#a83000`                                     | `#ff7a47`                                     | Channel A text readouts, active tabs, inline links, signal-orange badge text                |
| **Signal Soft Fill & Border**     | `--tge-primary-soft` / `--tge-primary-border`                                      | `#fff1eb` / `#f5a687`                         | `#2e150b` / `#6e3118`                         | Selected synth patch rows, Channel A badges, armed tape alerts                              |
| **Primary Silk-Screen Ink**       | `--tge-ink`                                                                        | `#141416`                                     | `#f4f4f1`                                     | Hardware model headings, primary control legends, active input values                       |
| **Secondary Technical Ink**       | `--tge-ink-secondary`                                                              | `#3d3d42`                                     | `#c8c8ce`                                     | Operating manual copy, secondary button labels, parameter descriptions                      |
| **Muted Metadata Ink**            | `--tge-ink-muted`                                                                  | `#54545b`                                     | `#a0a0aa`                                     | 1px silk-screen micro-labels, column headers, Hz/dB units, firmware timestamps              |
| **Disabled Chrome Ink**           | `--tge-ink-disabled`                                                               | `#8a8a92`                                     | `#65656f`                                     | Strictly reserved for non-interactive disabled controls and muted placeholders              |
| **1px Machined Hairline**         | `--tge-hairline`                                                                   | `#d0d0c9`                                     | `#2a2a30`                                     | Module seams, grid dividers, horizontal table rules, panel framing                          |
| **Interactive Control Line**      | `--tge-line` / `--tge-line-strong`                                                 | `#babab2` / `#96968e`                         | `#3c3c44` / `#565660`                         | Keycap and input outlines (`line`) stepping up on hover (`line-strong`)                     |
| **Focus Border & Dual Ring**      | `--tge-border-focus` / `--tge-shadow-focus`                                        | `#cc3d00` / `2px+4px`                         | `#ff7a47` / `2px+4px`                         | High-visibility dual-halo keyboard focus ring across all interactive hardware controls      |
| **Encoder B — Cobalt Channel**    | `--tge-cobalt` / `--tge-cobalt-ink` / `--tge-cobalt-soft` / `--tge-cobalt-border`  | `#1456b8` / `#114aa1` / `#ebf3ff` / `#99c2ff` | `#4a9eff` / `#6eb3ff` / `#10243d` / `#255185` | Resonance encoder dial, MIDI clock badges, carrier synth engine tags                        |
| **Encoder C — Ochre Channel**     | `--tge-ochre` / `--tge-ochre-ink` / `--tge-ochre-soft` / `--tge-ochre-border`      | `#8a5a00` / `#7a4f00` / `#fef6e4` / `#e8c77b` | `#f0b429` / `#f5c754` / `#2b2009` / `#614914` | Tape drive encoder dial, headroom warning banners, punch-in FX state tags                   |
| **Encoder D — Mint Channel**      | `--tge-mint` / `--tge-mint-ink` / `--tge-mint-soft` / `--tge-mint-border`          | `#0f6e4a` / `#0c5e3f` / `#eaf8f2` / `#8ad6b8` | `#34d399` / `#5ee2b1` / `#0e2920` / `#1e5946` | LFO rate encoder dial, USB-C audio sync lock, verified firmware badges                      |
| **Destructive & Overwrite Alert** | `--tge-danger` / `--tge-danger-hover` / `--tge-on-danger`                          | `#c41e2e` / `#a11724` / `#ffffff`             | `#c92434` / `#d93242` / `#ffffff`             | Tape wipe, factory reset, and destructive patch erase buttons                               |
| **Danger Soft Telemetry Pair**    | `--tge-danger-ink` / `--tge-danger-soft` / `--tge-danger-border`                   | `#b01928` / `#fef0f1` / `#f0a8b0`             | `#ff808c` / `#331216` / `#6e242c`             | Invalid serial key alerts (`--tge-shadow-danger`), MIDI buffer drop banners                 |
| **OLED Neutral Readouts**         | `--tge-oled-ink` / `--tge-oled-muted`                                              | `#f4f4f1` / `#a1a1aa`                         | `#f4f4f1` / `#a1a1aa`                         | Primary vector numerals and secondary axis ticks inside `--tge-oled` screens                |
| **OLED 4-Channel Vector Traces**  | `--tge-oled-orange` / `--tge-oled-cobalt` / `--tge-oled-ochre` / `--tge-oled-mint` | `#ff6b35` / `#5ca8ff` / `#f5c242` / `#3ee0a4` | `#ff6b35` / `#5ca8ff` / `#f5c242` / `#3ee0a4` | Live oscilloscope curves, harmonic bars, envelope handles, and step indicators on OLED      |

---

## 3. Typography & CJK Discipline

Stockholm hardware manuals and field apps communicate across two registers simultaneously: crisp Scandinavian geometric display typography for model numbers and headlines, and razor-accurate monospace silk-screen micro-labels for BPM clocks, filter frequencies, step addresses, and MIDI CC routes. Bilingual Simplified Chinese + English interfaces must maintain the same machined visual tension without softening into ornamental serif scripts.

- **Hardware Model & Display Grotesk (`--tge-font-display`)**: `"Space Grotesk", "Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, sans-serif` — geometric apertures and clean square proportions echo anodized laser-etched hardware typography while keeping Chinese titles crisp on modern Hei/Gothic strokes.
- **Interface & Field Manual Sans (`--tge-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif` — handles bilingual parameter explanations, calibration prompts, and firmware descriptions at high density.
- **Silk-Screen Micro-Labels & OLED Telemetry (`--tge-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — always paired with `.tge-tabular` (`font-variant-numeric: tabular-nums`) on BPM clocks (`124.0 BPM`), filter cutoffs (`2.42 kHz`), track gain (`-3.5 dB`), step numbers (`01`–`16`), and serial keys (`KV1-4820-FIELD`).

| Typographic Role              | Font Stack           | Size / Weight           | Line-Height | Field Synth Console Role                                                         |
| :---------------------------- | :------------------- | :---------------------- | :---------- | :------------------------------------------------------------------------------- |
| **Hardware Model Hero**       | `--tge-font-display` | `24px–32px` / `700`     | `1.12`      | Product headers (`KV-1 FIELD`), OLED primary BPM figure (`-0.025em` tracking)    |
| **Module & Section Title**    | `--tge-font-display` | `15px–18px` / `600`     | `1.35`      | Sequencer rack headers, patch deck titles, calibration panel headings            |
| **Manual Prose & Controls**   | `--tge-font-sans`    | `13px–14px` / `400–500` | `1.55`      | Bilingual engineering notes, switch descriptions, form inputs (`1.68` CJK prose) |
| **1px Silk-Screen Micro-Tag** | `--tge-font-mono`    | `10px–11px` / `600`     | `1.35`      | Uppercase faceplate legends (`.tge-silk`, `0.1em` tracking, e.g. `ENC-A / CUT`)  |
| **OLED & Table Telemetry**    | `--tge-font-mono`    | `11.5px–13px` / `500`   | `1.45`      | MIDI CC routes, Hz/dB values, serial validation keys, timecodes (`.tge-tabular`) |

### Bilingual CJK & Silk-Screen Alignment Rules

1. **Zero Ornamental Serif Drift**: Both Latin and Simplified Chinese copy remain strictly within geometric sans-serif and monospace stacks. Never introduce Songti or editorial serifs into an anodized synthesizer chassis.
2. **Concise Silk-Screen Legends + Breathing Chinese Subtitles**: Keep physical-style faceplate labels short (`SYNTH · 01`, `TRK 1–4`, `BPM`, `MIDI CC`), placing bilingual Chinese explanations beneath or beside them with clear `gap-1.5` spacing and `leading-relaxed` so CJK characters never crowd `1px` seams.
3. **Tabular Width Lock on Every Live Value**: Rotary encoder percentages (`68%`), filter cutoffs (`1,840 Hz`), BPM counters (`124.0`), and step addresses (`01`–`16`) must carry `.tge-tabular` and `whitespace-nowrap shrink-0` so rapid interaction never shifts neighboring layout columns.

---

## 4. Layout Rhythm, Geometry & 390px Safety

Teenage Engineering instruments feel machined on a strict millimeter grid: flat modules lock edge-to-edge along `1px` seams, keycaps sit in orderly orthogonal rows, and every corner radius stays intentionally crisp.

1. **Disciplined Machined Radius Scale**:
   - `--tge-radius-xs` (`2px`): Sequencer step pads, silk-screen micro badges, OLED reticle labels, skeleton lines.
   - `--tge-radius-sm` (`4px`): Scissor-switch action buttons, text inputs, OLED frame window, compact alert banners.
   - `--tge-radius-md` (`6px`): Primary `<TgePanel>` instrument modules, encoder decks, MIDI route tables.
   - `--tge-radius-lg` (`10px`): Outer showcase chassis frames and hero hardware modules.
   - `--tge-radius-pill` (`9999px`): Circular rotary encoder rings (`<TgeEncoderKnob>`), hardware toggle switches (`<TgeSwitch>`), and REC LED dots.
2. **Flat Machined Depth Over Decorative Shadows**:
   - Interactive keycaps use only a crisp `1px` bottom machined edge `--tge-shadow-key` (`0 1px 0 rgba(20,20,22,0.14)` Light / `rgba(0,0,0,0.55)` Dark) that flattens on press, while module cards sit cleanly within `1px solid` `--tge-hairline` and subtle `--tge-shadow-panel`.
   - Never apply soft consumer box-shadows (`shadow-xl`), colored neon underglows, or frosted glass blur over anodized metal surfaces.
3. **390px & 540px Narrow-Viewport Safety**:
   - Every scene root enforces `overflow-x-hidden` and every flex/grid column declares `min-w-0` so long MIDI routing specs, patch tags, or 16-step rows never push the viewport past `390px`.
   - The `16 × 4` step-sequencer matrix and MIDI/patch tables wrap in dedicated `overflow-x-auto` containers with controlled minimum column widths (`min-w-[540px]` / `min-w-[600px]`) so mobile musicians pan cleanly across all 16 steps without squashing tap targets or breaking outer chassis alignment.
   - Four-encoder strips adapt cleanly (`grid-cols-2 sm:grid-cols-4`), and split-pane inspector layouts collapse into vertical stacks below `lg` (`1024px`).

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- `KlangverkMark`: Clean-room geometric quad-encoder & audio-pulse emblem driven by `--tge-ink`, `--tge-bg`, and `--tge-signal` (zero Teenage Engineering trademarks).
- `TgeButton`: Five machined keycap variants — `primary` (WCAG-calibrated Signal Orange), `secondary` (recessed aluminum/obsidian key with `1px` hairline seam), `outline` (crisp `--tge-surface` with `--tge-line` border), `ghost` (borderless utility key), and `danger` (high-contrast overwrite/wipe crimson) — covering `sm | md | lg`, `loading` (`<TgeSpinner>`), `disabled`, and `.tge-focus`.
- `TgeBadge`: Silk-screen telemetry badges (`signal`, `cobalt`, `ochre`, `mint`, `danger`, `neutral`) supporting monospace formatting and optional pulsing REC LED dot.
- `TgePanel`: Precision `1px`-seamed instrument module container (`surface` | `elevated` | `recessed`) with optional silk-screen top rail and right-aligned status slot.
- `TgeEncoderKnob`: Iconic interactive rotary encoder ring primitive colored by channel (`signal` | `cobalt` | `ochre` | `mint`) with physical angle indicator needle, stepped `-` / `+` tactile buttons, and `.tge-tabular` value readout.
- `TgeOledScreen`: Reusable flush pitch-black `--tge-oled` (`#09090b`) oscilloscope frame with subtle `--tge-oled-grid` lines, silk-screen status bar, and guaranteed high-contrast `--tge-oled-*` vector typography.
- `TgeInput`, `TgeSwitch`, `TgeBanner`, `TgeSpinner`, and `TgeSkeleton`: Complete interactive state coverage with explicit `aria-invalid`, `role="alert"`, and dual-ring `.tge-focus` accessibility.

### Component State Matrix

| Component                   | Default                                                         | Hover                                                           | Active / Focus-Visible                                                         | Disabled / Loading / Error                                                                         |
| :-------------------------- | :-------------------------------------------------------------- | :-------------------------------------------------------------- | :----------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------- |
| **`TgeButton` (`primary`)** | `--tge-primary` bg, `--tge-on-primary` ink, `4px` radius        | Shifts to `--tge-primary-hover` (`90ms`, `.tge-ctrl`)           | Compresses `translateY(1px)` to `--tge-primary-active`; `.tge-focus` dual ring | `disabled`: `opacity: 0.52` + `cursor-not-allowed`; `loading`: `aria-busy="true"` + `<TgeSpinner>` |
| **`TgeButton` (`outline`)** | `--tge-surface` bg, `1px` `--tge-line`, `--tge-ink` ink         | Shifts to `--tge-hover`, outline deepens to `--tge-line-strong` | Locks to `--tge-border-focus` + `--tge-shadow-focus`                           | Preserves sharp `1px` seam outline while disabled                                                  |
| **`TgeEncoderKnob`**        | Circular `--tge-elevated` cap ringed by channel color (`2.5px`) | Stepper controls highlight in `--tge-hover` (`90ms`)            | Angle tick rotates smoothly (`90ms`); focus locks `--tge-shadow-focus`         | Readout stays locked in `.tge-tabular` `--tge-font-mono` with zero layout shift                    |
| **`TgeInput`**              | `--tge-elevated` bg, `1px` `--tge-line`, `4px` radius           | Border deepens to `--tge-line-strong` (`90ms`)                  | Snaps to `--tge-border-focus` + dual-ring `--tge-shadow-focus`                 | `.tge-input-error` applies `--tge-danger` border + `--tge-shadow-danger` + `role="alert"`          |
| **`TgeSwitch`**             | `--tge-line-strong` off / `--tge-primary` on, circular pill     | Smooth `90ms` track color shift                                 | `.tge-focus` dual halo around switch track                                     | `disabled`: locked thumb at reduced opacity                                                        |
| **`TgeBadge`**              | Semantic `*-soft` bg, `1px` `*-border`, `*-ink`, `2px` radius   | Stationary silk-screen tag unless interactive filter            | Interactive filter badges expose `.tge-focus`                                  | Guaranteed `>= 6.16:1` contrast on soft tint in Light and `>= 6.62:1` in Dark                      |

### Critically Damped Mechanical Motion Choreography

Scandinavian portable instruments respond with the crisp snap of low-profile scissor switches and precision endless encoders—zero spongy elastic bounce:

| Token / Animation                  | Timing & Easing                                         | Role                                                                                       |
| :--------------------------------- | :------------------------------------------------------ | :----------------------------------------------------------------------------------------- |
| `--tge-dur-snap`                   | `90ms` `--tge-ease-snap` (`cubic-bezier(0.2, 0, 0, 1)`) | Keycap actuation, sequencer step pad toggles, encoder rotation ticks, switch slides        |
| `--tge-dur-panel` + `tge-panel-in` | `150ms` `--tge-ease-snap`                               | Patch detail card transitions, firmware diagnostic banners, OLED mode swaps                |
| `tge-rec-pulse`                    | `1600ms` ease-in-out infinite                           | Single live transport REC LED pip when tape/sequencer recording is armed                   |
| `tge-spin` / `tge-shimmer`         | `650ms` linear / `1300ms` snap-ease                     | USB firmware transfer spinner (`<TgeSpinner>`) and recessed loading bars (`<TgeSkeleton>`) |

All animations and transitions automatically collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background pair across anodized aluminum Light (`:root`), obsidian Dark (`.dark`), and the invariant flush OLED screen (`--tge-oled`)—including muted silk-screen labels, primary buttons, hover/active states, four encoder channel badges, and error alerts—is mathematically verified to exceed WCAG 2.1 AA (`>= 4.5:1`):

- **Bead-Blasted Anodized Aluminum Neutrals (Light `:root`)**:
  - `--tge-ink` (`#141416`) on `--tge-elevated` (`#FFFFFF`) = **`18.40:1`** (AAA), on `--tge-surface` (`#F6F6F3`) = **`16.99:1`** (AAA), on `--tge-bg` (`#EAEAE6`) = **`15.25:1`** (AAA), on `--tge-recessed` (`#DEDED8`) = **`13.62:1`** (AAA), on `--tge-hover` (`#D4D4CD`) = **`12.35:1`** (AAA).
  - `--tge-ink-secondary` (`#3D3D42`) on `#EAEAE6` = **`8.95:1`** (AAA), on `#DEDED8` = **`7.99:1`** (AAA), on `#D4D4CD` = **`7.25:1`** (AAA).
  - `--tge-ink-muted` (`#54545B`) on `#FFFFFF` = **`7.51:1`** (AAA), on `#F6F6F3` = **`6.94:1`** (AA+), on `#EAEAE6` = **`6.23:1`** (AA+), on `#DEDED8` = **`5.56:1`** (AA+), on `#D4D4CD` = **`5.04:1`** (AA).
- **Obsidian Matte Anodized Neutrals (Dark `.dark`)**:
  - `--tge-ink` (`#F4F4F1`) on `--tge-recessed` (`#0E0E10`) = **`17.50:1`** (AAA), on `--tge-bg` (`#141416`) = **`16.70:1`** (AAA), on `--tge-surface` (`#1C1C20`) = **`15.41:1`** (AAA), on `--tge-elevated` (`#26262B`) = **`13.67:1`** (AAA), on `--tge-hover` (`#2E2E35`) = **`12.23:1`** (AAA).
  - `--tge-ink-secondary` (`#C8C8CE`) on `#1C1C20` = **`10.20:1`** (AAA), on `#26262B` = **`9.04:1`** (AAA), on `#2E2E35` = **`8.09:1`** (AAA).
  - `--tge-ink-muted` (`#A0A0AA`) on `#141416` = **`7.10:1`** (AAA), on `#1C1C20` = **`6.55:1`** (AA+), on `#26262B` = **`5.81:1`** (AA+), on `#2E2E35` = **`5.20:1`** (AA).
- **Signal Orange Dual-Polarity Calibration**:
  - **Light**: `--tge-on-primary` (`#FFFFFF`) on `--tge-primary` (`#CC3D00`) = **`4.96:1`** (AA), on hover `#A83200` = **`6.73:1`** (AA+), on active `#8A2900` = **`8.76:1`** (AAA). Inline `--tge-primary-ink` (`#A83000`) on `#FFFFFF` = **`6.80:1`**, on `#F6F6F3` = **`6.28:1`**, on `#EAEAE6` = **`5.64:1`**, on `#DEDED8` = **`5.03:1`**, on `--tge-primary-soft` (`#FFF1EB`) = **`6.16:1`**.
  - **Dark**: `--tge-on-primary` (`#120703`) on signature `--tge-primary` (`#FF5719`) = **`6.27:1`** (AA+), on hover `#FF723D` = **`7.31:1`** (AAA), on active `#E0460D` = **`4.78:1`** (AA). Inline `--tge-primary-ink` (`#FF7A47`) on `#141416` = **`7.12:1`**, on `#1C1C20` = **`6.57:1`**, on `#26262B` = **`5.83:1`**, on `--tge-primary-soft` (`#2E150B`) = **`6.62:1`**.
- **Encoder Channels & Destructive Semantic Pairs**:
  - **Cobalt (Channel B)**: Light `--tge-cobalt-ink` (`#114AA1`) on `#EAEAE6` = **`6.91:1`** & on `--tge-cobalt-soft` (`#EBF3FF`) = **`7.46:1`**; Dark `#6EB3FF` on `#26262B` = **`6.85:1`** & on `#10243D` = **`7.12:1`**.
  - **Ochre (Channel C)**: Light `--tge-ochre-ink` (`#7A4F00`) on `#EAEAE6` = **`5.91:1`** & on `--tge-ochre-soft` (`#FEF6E4`) = **`6.63:1`**; Dark `#F5C754` on `#26262B` = **`9.45:1`** & on `#2B2009` = **`10.04:1`**.
  - **Mint (Channel D)**: Light `--tge-mint-ink` (`#0C5E3F`) on `#EAEAE6` = **`6.48:1`** & on `--tge-mint-soft` (`#EAF8F2`) = **`7.14:1`**; Dark `#5EE2B1` on `#26262B` = **`9.32:1`** & on `#0E2920` = **`10.08:1`**.
  - **Danger (Wipe / Invalid Serial)**: Light `#FFFFFF` on `--tge-danger` (`#C41E2E`) = **`5.88:1`**, `--tge-danger-ink` (`#B01928`) on `#FEF0F1` = **`6.28:1`**; Dark `#FFFFFF` on `#C92434` = **`5.55:1`** (hover `#D93242` = **`4.68:1`**), `--tge-danger-ink` (`#FF808C`) on `#331216` = **`7.04:1`**.
- **Flush Pitch-Black OLED Viewport (`#09090B`)**:
  - `--tge-oled-ink` (`#F4F4F1`) = **`18.05:1`** (AAA), `--tge-oled-muted` (`#A1A1AA`) = **`7.76:1`** (AAA), `--tge-oled-orange` (`#FF6B35`) = **`7.02:1`** (AAA), `--tge-oled-cobalt` (`#5CA8FF`) = **`8.05:1`** (AAA), `--tge-oled-ochre` (`#F5C242`) = **`12.01:1`** (AAA), `--tge-oled-mint` (`#3EE0A4`) = **`11.75:1`** (AAA).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER render white text (`#FFFFFF`) over raw `--tge-signal` (`#FF5719`)**: `#FFFFFF` on `#FF5719` measures `3.21:1` and fails WCAG 2.1 AA for button and body copy. Route Light primary actions through `--tge-primary` (`#CC3D00` + `#FFFFFF`) and Dark primary actions through `--tge-primary` (`#FF5719` + `--tge-on-primary` `#120703`).
2. **NEVER confuse Stockholm anodized aluminum with warm 1960s beige-olive Braun hardware**: Keep surfaces crisp cool-neutral (`#EAEAE6` / `#F6F6F3` Light and `#141416` / `#1C1C20` Dark) and preserve the flush pitch-black OLED viewport (`#09090B`) rather than green-tinted retro LCD screens.
3. **NEVER break four-channel encoder color consistency**: Signal Orange, Cobalt, Ochre, and Mint are functional parameter-binding channels—never decorative rainbow gradients. A Cobalt encoder dial must always map to Cobalt curves and badges, never arbitrary accent mixing.
4. **NEVER wrap flat machined panels in consumer glassmorphism, rounded-full pills, or glowing drop shadows**: Stockholm hardware earns tactile authority from razor-sharp `1px` `--tge-hairline` seams, `2px`–`6px` corners, and crisp keycap alignment—never `backdrop-blur` fog or orange outer-glow halos.
5. **NEVER use `--tge-ink-disabled` (`#8A8A92` / `#65656F`) for legible silk-screen legends, column headers, or helper text**: All readable technical metadata must map to `--tge-ink-muted` (`>= 5.04:1` AA).
6. **NEVER allow 16-step sequencer grids or MIDI routing tables to break `390px` viewports**: Always wrap dense step grids and data tables inside `overflow-x-auto` containers with `overflow-x-hidden` on scene roots and `min-w-0` on flex/grid panels.
7. **NEVER embed Teenage Engineering trademarks, official OP-1/EP-133 wordmarks, or patented industrial CAD outlines**: Anchor all clean-room interfaces to `<KlangverkMark>` or the host product's own identity.
