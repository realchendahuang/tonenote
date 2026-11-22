# DESIGN.md — Modern Accessible Neumorphism / Soft UI (`TN-BRAND-010`)

> A clean-room architectural specification for **Modern Accessible Neumorphism (Soft UI)** — honoring the sculptural monochromatic relief of physical molded silicone and milled matte aluminum while strictly solving classic 2019 Neumorphism's contrast and affordance failures.

---

## 1. Visual Philosophy: Sculpted From One Substrate

Unlike flat cards pasted *on top of* a canvas (Material Elevation) or sharp ink stickers stamped *onto* paper (Neo-Brutalism), **Neumorphism extrudes every UI element directly from the background substrate itself**. A directional ambient light positioned at the **top-left (`145°`)** casts:

1. A soft **highlight catch** along the top and left bevel (`-x -y blur`).
2. A cool **ambient shadow** along the bottom and right bevel (`+x +y blur`).

### The Luminance Headroom Law (Non-Negotiable)
- **NEVER** place Neumorphic surfaces on pure `#ffffff` (white has zero headroom for a brighter top-left highlight) or pure `#000000` (black has zero headroom for a deeper bottom-right shadow).
- **Light Mode Substrate**: Calibrated cool clay mist `#e6ebf2` (`L ≈ 92%`), allowing `#ffffff` highlights above and `#c5cedb` cool slate shadows below.
- **Dark Mode Substrate**: Calibrated matte silicone charcoal `#232730` (`L ≈ 16%`), allowing `#2d323e` warm-cool edge catches above and `#171a20` deep wells below.

---

## 2. The Four-Surface Relief Physics

Every interactive control and container belongs to exactly one of four physical relief states:

| Surface State | CSS Class | Shadow & Gradient Physics | Canonical Usage |
| :--- | :--- | :--- | :--- |
| **1. Flat Extruded** | `.neu-flat` | Dual outer shadow (`-8px -8px 16px` light + `8px 8px 16px` dark), flat substrate fill | Cards, control decks, default resting buttons, sidebar containers |
| **2. Debossed / Pressed** | `.neu-inset` | Dual inner shadow (`inset 6px 6px 12px` dark + `inset -6px -6px 12px` light) | Text inputs, active pressed buttons, slider troughs, progress wells, toggle tracks |
| **3. Convex Dome** | `.neu-convex` | `145deg` subtle bright-to-dim gradient (`#f2f6fb → #d5dde8` / `#292e39 → #1e222a`) + dual outer shadow | Tactile play/pause hardware buttons, rotary dial knobs, primary tactile hubs |
| **4. Concave Dish** | `.neu-concave` | `145deg` dim-to-bright inner slope (`#d3dbe6 → #f4f7fc` / `#1d2028 → #2a2f3a`) + outer contour | Recessed speaker platters, thermostat wells, biometric touch targets |

---

## 3. Modern Accessible Discipline (Solving Classic Soft UI)

Classic 2019 Neumorphism failed production accessibility audits because pale gray text sat on pale gray surfaces and clickable buttons melted into static cards. This specification enforces **four non-negotiable accessibility upgrades**:

1. **>= 7:1 WCAG AAA Primary Ink**:
   - Light mode primary body text uses `#2b3445` (`10.3:1` contrast against `#e6ebf2`) and headings use `#1b2332` (`13.5:1`). Secondary metadata stays at `#4e5c73` (`5.6:1`) — never pale `#a0aec0`.
   - Dark mode primary text uses `#e6ecf5` (`12.4:1` against `#232730`) and secondary text uses `#a8b4ca` (`7.1:1`).
2. **1px Edge-Defining Border Whispers**:
   - Every extruded and inset control carries a subtle `1px solid var(--neu-edge-whisper)` or `var(--neu-edge-subtle)` hairline so element silhouettes remain unmistakable on low-contrast displays and under bright ambient glare.
3. **Vivid Hardware LED Semantics**:
   - Active states NEVER rely solely on shadow inversion. Pair pressed/active states with vivid **Cobalt LED (`#3b6ff5` light / `#5c8dff` dark)**, **Emerald LED (`#10b981` / `#22d399`)**, or **Amber (`#d97706` / `#f59e0b`)** status pips, illuminated progress arcs, and icon color transitions.
4. **Unmistakable Keyboard Focus Rings**:
   - `.neu-focusable:focus-visible` renders a crisp `2px solid var(--neu-accent)` outline with `3px` offset so keyboard navigation never gets lost in soft shadows.

---

## 4. Typography & CJK Discipline

- **Display**: `"Plus Jakarta Sans", "Inter", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif` — soft rounded terminals harmonize with `18px–26px` pillow radii without feeling cartoonish.
- **UI Body**: `"Inter", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif` — high x-height keeps dense thermostat and audio readouts legible.
- **Telemetry Mono**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — strictly `font-variant-numeric: tabular-nums` for temperatures (`22.5°C`), equalizer frequencies (`910 Hz`), power watts (`48W`), and CSS shadow vectors.
- **Zero Songti Rule**: Never declare bare `serif` in CJK fallbacks; Chinese glyphs stay uniformly crisp in modern sans-serif across `400`–`700` weights.

---

## 5. Tactile Iconography & Overdamped Press-Depth Motion

- **Iconography (`NeuIcon` over `lucide-react`)**: Soft-rounded `1.85px` standard stroke (`1.95px` at `14px` micro labels, `1.75px` at `22px` dial hubs). Icons adopt resting slate and ignite to Cobalt or Emerald when active.
- **Motion Signature (`--neu-ease-press: cubic-bezier(0.22, 0.61, 0.36, 1)`)**:
  - Physical silicone buttons **do not jump upward or bounce like rubber**. When pressed, a button holds its XY position while its Z-axis elevation smoothly collapses from `--neu-elev-sm` into `--neu-inset-sm` (`120ms–180ms`) with a restrained `scale(0.985)` compression.
  - All transitions and LED standby pulses collapse cleanly under `@media (prefers-reduced-motion: reduce)`.

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** use pure `#ffffff` or `#000000` as the canvas background.
- **DO NOT** set low-contrast gray-on-gray text below `4.5:1` contrast.
- **DO NOT** wrap every single paragraph, icon, and list divider in deep `16px` shadows — group related items inside one calm `.neu-flat` container and reserve deep extrusion/inset strictly for interactive hardware controls, inputs, and key focal sculptures.
- **DO NOT** mix hard Neo-Brutalist black drop shadows or harsh neon rainbow borders into a monochromatic Soft UI surface.
- **DO NOT** animate hover states by floating cards `8px` into the air with spring overshoot — preserve physical groundedness in the clay plane.
