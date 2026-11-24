# DESIGN.md — Tactile Industrial / Braun Hardware-as-UI (`tactile-industrial`)

> Clean-room functionalist design system inspired by **Dieter Rams' Ten Principles for Good Design**, classic German studio audio instrumentation, and contemporary pocket modular synthesizers.

---

## 1. Aesthetic Philosophy: Hardware Honesty ("Less, But Better")

Tactile Industrial treats the software viewport as a **precision machined physical instrument** rather than an abstract floating canvas. Every surface, bevel, perforation, and indicator earns its place through clear mechanical affordance:

1. **Physical Chassis Polarity**:
   - **Light Mode (Bead-Blasted Warm Aluminum)**: A warm light aluminum enclosure (`#e9e7e2`) with recessed control wells (`#dcd9d2`), bone-white matte keycaps (`#f5f3ee`), charcoal function keys (`#2a2c30`), and deeply inset dark glass LCD wells (`#1c201e`) displaying crisp bone-green (`#d7e5c6`) and signal-orange (`#ff5500`) readouts.
   - **Dark Mode (Anodized Matte Gunmetal)**: A matte gunmetal chassis (`#18191b` / `#232528`) with fine machined top chamfers (`rgba(255,255,255,0.08)`), deep black recessed bays (`#131416`), and high-legibility dark LCD matrices (`#0f1311`).
2. **Functional Color Coding (Rams Principle)**:
   - Color is **never** decorative. The chassis and controls stay strictly neutral aluminum, bone, and charcoal.
   - **Braun Signal Orange (`#ff4f00`)**: Reserved exclusively for primary power, record arm, confirm, and critical primary actions.
   - **Instrument Olive / Green (`#2e8b57`)**: Reserved strictly for active armed LEDs, synced transport indicators, and healthy diagnostic states.
   - **Warning Ochre (`#d99b00`)**: Reserved strictly for caution banners, +48V phantom warnings, and signal headroom alerts.
3. **Tactile Machined Details**:
   - **Speaker Grille Perforations (`.ind-grille`)**: Geometric dot arrays machined directly into passive chassis space for acoustic texture and visual balance.
   - **Recessed Micro-LED Pips**: Tiny `7px–8px` circular lenses seated in dark bezels that remain understated ash when unlit and cast a tight realistic halo when energized.
   - **3D Beveled Keycaps**: Stacked edge shadows create tangible `3px` vertical relief; pressing physically depresses the cap `2px` downward (`translateY(2px)`), collapsing the bottom edge shadow.
   - **Knurled Rotary Encoders**: Stepped circular aluminum knobs surrounded by calibrated radial tick marks and a crisp index indicator that clicks discretely between detents.
   - **Silk-Screened Panel Markings (`.ind-silk`)**: `10px` uppercase monospace legends (`CH-01`, `GAIN dB`, `SYNC`, `REV 4.2`) printed directly onto the faceplate above or beneath controls.

---

## 2. Exact Color Token Architecture

| Semantic Role        | Light Mode (Aluminum)            | Dark Mode (Gunmetal) | Hardware Purpose                                          |
| :------------------- | :------------------------------- | :------------------- | :-------------------------------------------------------- |
| **Chassis Base**     | `#e9e7e2` (`--ind-bg`)           | `#18191b`            | Outer bead-blasted / anodized housing                     |
| **Faceplate Module** | `#eeece7` (`--ind-bg-panel`)     | `#232528`            | Framed instrument bay with `1px` seam + top chamfer       |
| **Recessed Well**    | `#dcd9d2` (`--ind-bg-well`)      | `#131416`            | Inset channel fader bays, keypad troughs, spec wells      |
| **LCD Display Well** | `#1c201e` (`--ind-lcd-bg`)       | `#0f1311`            | Recessed dark display with `#d7e5c6` / `#ff5500` readouts |
| **Bone Keycap**      | `#f5f3ee` (`--ind-key-bone`)     | `#303338`            | Neutral stepped keys, sequencer pads, numeric keys        |
| **Charcoal Keycap**  | `#2a2c30` (`--ind-key-charcoal`) | `#222428`            | Secondary utility keys (`STOP`, `CLR`, `MUTE`)            |
| **Signal Orange**    | `#ff4f00` (`--ind-orange`)       | `#ff550a`            | Primary power, record, enter, confirm                     |
| **Armed Olive**      | `#2e8b57` (`--ind-olive`)        | `#38a86a`            | Active armed LEDs, synced clock, self-test pass           |
| **Warning Ochre**    | `#d99b00` (`--ind-ochre`)        | `#e8b010`            | Caution callouts, clip peak meter zone                    |
| **Primary Ink**      | `#18191b` (`--ind-ink`)          | `#ecebe6`            | Faceplate headings & technical manual body                |
| **Silk-Screen Ink**  | `#4d5056` (`--ind-ink-silk`)     | `#a3a7ae`            | `10px` uppercase monospace engravings                     |

---

## 3. Typography & Silk-Screen Hierarchy

- **Display / Faceplate Headings**: `"Space Grotesk", "Inter", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif` — geometric precision with tight `-0.025em` tracking. Zero Songti on CJK.
- **Technical Manual & Body**: `"Inter", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif` — neutral neo-grotesque clarity across dense spec paragraphs.
- **Silk-Screen & LCD Telemetry**: `"JetBrains Mono", ui-monospace, monospace` with `font-variant-numeric: tabular-nums` on every dB meter, BPM readout, frequency, step index, and PIN display so digits never jitter during live updates.
- **Scale Discipline**:
  - Instrument Model Title: `30px–44px`, weight `700`, tight tracking (`-0.03em`).
  - Rack Section Title: `15px–18px`, weight `600`.
  - Silk-Screen Legend (`.ind-silk`): `10px`, weight `600`, uppercase, `0.11em` tracking.
  - LCD Matrix Readout: `12px–24px` tabular monospace on `#1c201e` recessed glass.

---

## 4. Technical Drafting Iconography (`1.5px` Spec)

- **Base Library**: `lucide-react` wrapped by `IndIcon` to enforce calibrated technical line weights: `1.7px` at `12px` micro legends, `1.5px` at `15px–18px` keycaps and transport icons, `1.4px` at `22px` faceplate modules.
- **Active State Semantics**: Icons never morph into playful blobs. Active state is communicated by pairing the crisp icon with a lit recessed LED pip (`olive` or `orange`) and depressed keycap geometry.
- **Clean-Room Hardware Graphics (`IndHardwareSpecimen`)**: Six procedural geometric SVG components (speaker grille, knurled encoder, oscilloscope LCD, patch jack bay, rocker switch bank, hex fastener) crafted without any proprietary hardware brand marks.

---

## 5. Mechanical Detent Motion Choreography

| Token               | Value                                  | Mechanical Behavior                                         |
| :------------------ | :------------------------------------- | :---------------------------------------------------------- |
| `--ind-dur-press`   | `65ms cubic-bezier(0.2, 0.9, 0.3, 1)`  | Crisp physical micro-switch compression (`translateY(2px)`) |
| `--ind-dur-release` | `95ms cubic-bezier(0.2, 0.9, 0.3, 1)`  | Immediate spring-free keycap return                         |
| `--ind-dur-detent`  | `140ms cubic-bezier(0.2, 0.9, 0.3, 1)` | Discrete rotary dial detent click & rocker switch throw     |
| `--ind-dur-lcd`     | `220ms cubic-bezier(0.2, 0.9, 0.3, 1)` | Recessed LCD telemetry screen boot & mode switch            |
| `ind-led-pulse`     | `1400ms ease-in-out infinite`          | Armed standby heartbeat on live record/sync LEDs            |

- **Zero Overshoot Rule**: Mechanical switches click into detents — they never wobble like jelly. Honor `prefers-reduced-motion: reduce` by collapsing animations and transitions to instant state changes.

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** paint decorative rainbow gradients, purple AI glows, or multi-hue category tags across the chassis — honor Rams' strict functional palette (Neutral Aluminum/Gunmetal + Signal Orange / Armed Olive / Warning Ochre).
- **DO NOT** use floating blurred glassmorphism cards or giant `32px` bubble pills — industrial enclosures use crisp `3px–12px` machined corner radii and hairline panel seams.
- **DO NOT** simulate hardware buttons with flat borderless rectangles — keycaps must show tactile 3D relief and depress visibly (`2px`) when pressed.
- **DO NOT** let tabular numbers jump horizontally inside LCD readouts or drop below WCAG contrast on muted silk-screen labels.
