# DESIGN.md — Modern Accessible Neumorphism / Soft UI (`neumorphism`)

> A clean-room architectural specification for **Modern Accessible Neumorphism (`TN-THEME-001`)** — honoring the sculptural monochromatic relief of molded silicone and milled matte aluminum while rigorously solving classic 2019 Soft UI's contrast, edge-definition, and interactive affordance failures.

---

## 1. Philosophy & Visual Thesis: Sculpted From One Substrate

Unlike flat cards layered _above_ a canvas (Material Elevation) or heavy ink stickers stamped _onto_ paper (Neo-Brutalism), **Neumorphism extrudes every control directly out of the background plane itself**. A directional top-left ambient light (`145°`) casts:

1. A crisp **highlight catch** along top-left bevels (`-x -y blur` in `--neu-shadow-light`).
2. A cool **ambient shadow** along bottom-right bevels (`+x +y blur` in `--neu-shadow-dark`).

### The Luminance Headroom Law (Non-Negotiable)

- **NEVER** build Neumorphism on pure `#ffffff` (zero luminance headroom for a brighter top-left light catch) or pure `#000000` (zero headroom for a deeper bottom-right cast shadow).
- **Light Mode Substrate (`--neu-bg: #e6ebf2`)**: Calibrated cool clay mist (`L ≈ 92%`), giving full optical headroom for `#ffffff` light catches above and `#c5cedb` cool slate shadows below.
- **Dark Mode Substrate (`--neu-bg: #232730`)**: Calibrated matte silicone charcoal (`L ≈ 16%`), pairing `#2d323e` warm-cool edge catches above with `#171a20` deep shadow wells below.

---

## 2. Color, Dual-Light & Four-Surface Relief Token Table

### Complete Dual-Mode Token Reference (`tokens.css`)

| Token (`tokens.css`)                                   | Light Mode (`:root` Default)        | Dark Mode (`.dark`)                 | Sculptural & Accessible Role                              |
| :----------------------------------------------------- | :---------------------------------- | :---------------------------------- | :-------------------------------------------------------- |
| `--neu-bg`                                             | `#e6ebf2` (Clay Mist)               | `#232730` (Dark Silicone)           | Primary unified canvas & relief extrusion plane           |
| `--neu-bg-subtle` / `--neu-bg-deep`                    | `#edf1f7` / `#dce3ec`               | `#282d37` / `#1d2028`               | Subtle tonal bands & recessed backing wells               |
| `--neu-shadow-light`                                   | `#ffffff`                           | `#2d323e`                           | Top-left (`145°`) ambient highlight vector                |
| `--neu-shadow-dark` / `--neu-shadow-dark-deep`         | `#c5cedb` / `#b7c2d2`               | `#171a20` / `#111318`               | Bottom-right ambient shadow & deep recess cast            |
| `--neu-grad-convex-start` / `end`                      | `#f2f6fb` / `#d5dde8`               | `#292e39` / `#1e222a`               | `145deg` bright-to-dim slope for `.neu-convex` domes      |
| `--neu-grad-concave-start` / `end`                     | `#d3dbe6` / `#f4f7fc`               | `#1d2028` / `#2a2f3a`               | `145deg` dim-to-bright slope for `.neu-concave` dishes    |
| `--neu-edge-whisper`                                   | `rgba(255, 255, 255, 0.72)`         | `rgba(255, 255, 255, 0.065)`        | Accessible `1px` extruded perimeter highlight             |
| `--neu-edge-subtle` / `--neu-divider`                  | `rgba(166,179,198,0.36)` / `0.42`   | `rgba(255,255,255,0.09)` / `0.08`   | Recessed control outlines & section hairlines             |
| `--neu-ink-strong`                                     | `#1b2332`                           | `#f4f7fc`                           | Display headings, active thermostat readouts              |
| `--neu-ink`                                            | `#2b3445`                           | `#e6ecf5`                           | Primary body copy, hardware labels, active controls       |
| `--neu-ink-secondary`                                  | `#4e5c73`                           | `#a8b4ca`                           | Subheadings, form labels, secondary telemetry             |
| `--neu-ink-muted`                                      | `#617089`                           | `#8c98b0`                           | Decorative metadata & large-scale captions                |
| `--neu-accent` / `--neu-accent-strong`                 | `#3b6ff5` / `#2558e0`               | `#5c8dff` / `#4478f6`               | Cobalt LED state, `.neu-accent-btn` gradient & focus ring |
| `--neu-accent-hi` / `--neu-accent-soft`                | `#60a5fa` / `rgba(59,111,245,0.14)` | `#8ab0ff` / `rgba(92,141,255,0.18)` | Illuminated dial arcs & active badge washes               |
| `--neu-teal` / `--neu-teal-hi`                         | `#10b981` / `#34d399`               | `#22d399` / `#5eead4`               | Active eco/audio-on Emerald LED pips & status meters      |
| `--neu-amber` / `--neu-coral`                          | `#d97706` / `#e11d48`               | `#f59e0b` / `#fb7185`               | Warm standby LEDs, thermal caution & error states         |
| `--neu-focus-ring`                                     | `rgba(59, 111, 245, 0.55)`          | `rgba(92, 141, 255, 0.65)`          | Unmistakable `:focus-visible` halo (`.neu-focusable`)     |
| `--neu-elev-sm` / `--neu-elev-md` / `--neu-elev-lg`    | `±4px` / `±8px` / `±12px` dual cast | `±4px` / `±8px` / `±12px` dual cast | Small buttons, standard `.neu-flat` cards, hero decks     |
| `--neu-inset-sm` / `--neu-inset-md` / `--neu-inset-lg` | `±3px` / `±6px` / `±9px` dual inset | `±3px` / `±6px` / `±9px` dual inset | Pressed buttons, `.neu-inset` inputs, slider troughs      |

### The Four-Surface Relief Physics

| Surface State             | CSS Class                                        | Shadow & Surface Formula                                        | Canonical Hardware Usage                                    |
| :------------------------ | :----------------------------------------------- | :-------------------------------------------------------------- | :---------------------------------------------------------- |
| **1. Flat Extruded**      | `.neu-flat-sm` / `.neu-flat` / `.neu-flat-lg`    | Dual outer shadow (`--neu-elev-*`) + `1px` `--neu-edge-whisper` | Control decks, audio panels, resting buttons, grouped cards |
| **2. Debossed / Pressed** | `.neu-inset-sm` / `.neu-inset` / `.neu-inset-lg` | Dual inset shadow (`--neu-inset-*`) + `1px` `--neu-edge-subtle` | Text inputs, pressed buttons, slider troughs, toggle tracks |
| **3. Convex Dome**        | `.neu-convex`                                    | `145deg` bright-to-dim gradient + `--neu-elev-md`               | Tactile play/pause hardware buttons, rotary dial hubs       |
| **4. Concave Dish**       | `.neu-concave`                                   | `145deg` dim-to-bright inner slope + `--neu-elev-md`            | Recessed speaker platters, thermostat wells, biometric pads |

---

## 3. Typography & Hardware Telemetry Hierarchy

- **Display (`--neu-font-display`)**: `"Plus Jakarta Sans", "Inter", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif` — soft geometric terminals harmonize naturally with `18px–26px` pillow radii without feeling cartoonish.
- **UI Body (`--neu-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif` — open apertures preserve crisp readability across cool clay and matte charcoal substrates (**zero Songti on CJK**).
- **Telemetry Mono (`--neu-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — enforces `font-variant-numeric: tabular-nums` across temperatures (`22.5°C`), equalizer frequencies (`910 Hz`), power wattage (`48W`), and live CSS shadow vectors.

| Role                       | Token                | Size / Leading       | Weight & Tracking     | Usage                                                      |
| :------------------------- | :------------------- | :------------------- | :-------------------- | :--------------------------------------------------------- |
| **Acoustic / Device Hero** | `--neu-font-display` | `30px–48px` / `1.14` | `700`, `-0.025em`     | Hardware deck headlines, smart-home showcase titles        |
| **Dial / Metric Focal**    | `--neu-font-mono`    | `24px–36px` / `1.15` | `600`, `tabular-nums` | Center thermostat temperature, dB gain, BPM readouts       |
| **Deck & Card Heading**    | `--neu-font-display` | `16px–20px` / `1.3`  | `600`, `-0.01em`      | Room control tiles, EQ rack titles, auth panel headers     |
| **UI Body & Controls**     | `--neu-font-sans`    | `13px–15px` / `1.5`  | `400–600`, `0`        | Form labels, button copy, haptic settings descriptions     |
| **Telemetry Micro-Label**  | `--neu-font-mono`    | `11px–12px` / `1.35` | `500`, `0.06em`       | EQ band frequencies (`60Hz`–`16kHz`), shadow pixel vectors |

---

## 4. Layout Rhythm, Relief Restraint & Radius Scale

1. **Relief Breathing Room Rule**: Extruded dual-shadows (`--neu-elev-md` = `±8px 16px`, `--neu-elev-lg` = `±12px 24px`) require generous spatial separation so adjacent shadows never muddy each other. Space sibling `.neu-flat` decks by `20px–28px` (`gap-5` / `gap-7`) and pad parent cards by `20px–28px`.
2. **Grouping Discipline (Anti-Clutter Law)**: Never extrude every individual paragraph, divider, or static metadata label. Group related controls inside ONE calm `.neu-flat` chassis and reserve deep extrusion/inset strictly for interactive buttons, rotary dials, recessed slider troughs, and text inputs.
3. **Pillow Radius Scale**:
   - `--neu-radius-sm` (`12px`): compact buttons, inputs, segmented switches, badges.
   - `--neu-radius-md` (`18px`): standard `.neu-flat` cards, room control tiles, EQ strips.
   - `--neu-radius-lg` (`26px`): flagship audio decks, auth panels, main showcase consoles.
   - `--neu-radius-pill` (`9999px`): rotary thermostat dials, convex play domes, toggle tracks, slider thumbs.
4. **Mobile `390px` Containment**: Keep circular dials and 5-band EQ racks constrained inside `min-w-0` responsive grids so outer `12px–24px` shadows never trigger horizontal page scrolling on `390px` viewports.

---

## 5. Component Rules, Interactive States & Overdamped Press Motion

### Canonical Primitives & `1.85px` Soft-Rounded Iconography

- **Primitives**: `NeuMark`, `NeuIcon`, `NeuLedDot`, `NeuSurface`, `NeuButton`, `NeuToggle`, `NeuSlider`, `NeuInput`, `NeuSegmentedControl`, `NeuBadge`, `NeuReliefMedallion`, and `NeuSpinner`.
- **Soft-Rounded `1.85px` Icons (`NeuIcon`)**: `lucide-react` calibrated to `1.95px` at `14px` micro labels, `1.85px` at `16px–18px` buttons/tiles, and `1.75px` at `22px` dial hubs. Resting icons sit in `--neu-ink-secondary` and ignite to Cobalt (`--neu-accent`) or Emerald (`--neu-teal`) alongside a glowing `NeuLedDot` when active.

### Component State & Hardware Accessibility Matrix

| Component                          | Default                                                                             | Hover                                           | Active / Focus-Visible                                                                                                                      | Disabled / Loading / Error                                                   |
| :--------------------------------- | :---------------------------------------------------------------------------------- | :---------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------ | :--------------------------------------------------------------------------- |
| **`NeuButton` (`.neu-pressable`)** | `--neu-elev-sm`, `1px` `--neu-edge-whisper`, `12px` radius                          | `--neu-elev-md` + `--neu-edge-subtle` (`120ms`) | Collapses Z-axis to `--neu-inset-sm` + `scale(0.985)` (`180ms`); `.neu-focusable`: `2px` `--neu-accent` (`3px` offset) + `--neu-focus-ring` | `disabled`: flat low opacity; `loading`: `aria-busy="true"` + `<NeuSpinner>` |
| **`NeuButton` (Convex Dome)**      | `.neu-pressable-convex`: `145deg` convex gradient + `--neu-elev-md`                 | Subtle rim clarity                              | Inverts to concave gradient + `--neu-inset-md` + `scale(0.975)`                                                                             | Hardware play/pause detent feel                                              |
| **`NeuButton` (Cobalt Accent)**    | `.neu-accent-btn`: `--neu-accent → --neu-accent-strong` + `#ffffff` ink             | `brightness(1.05)`                              | Inset dark cobalt shadow + `scale(0.978)` + `.neu-focusable`                                                                                | High-salience primary submit CTA                                             |
| **`NeuInput`**                     | `.neu-inset-sm` recessed trough + `1px` `--neu-edge-subtle`                         | Border hint warms                               | `.neu-focusable` `2px` Cobalt outline + halo                                                                                                | `aria-invalid="true"`, `--neu-coral` border & inline `role="alert"` copy     |
| **`NeuSlider` (`.neu-range`)**     | Recessed `.neu-inset` trough + `22px` convex thumb bordered in `2px` `--neu-accent` | Cursor pointer                                  | Thumb compresses to `scale(0.92)` while scrubbing                                                                                           | Full keyboard arrow increment support                                        |

### Overdamped Silicone Motion Ladder

| Token              | Value    | Curve (`tokens.css`)                                         | Tactile Role                                               |
| :----------------- | :------- | :----------------------------------------------------------- | :--------------------------------------------------------- |
| `--neu-dur-press`  | `120ms`  | `--neu-ease-press` (`cubic-bezier(0.22, 0.61, 0.36, 1)`)     | Tactile `scale(0.985)` compression & slider thumb squeeze  |
| `--neu-dur-invert` | `180ms`  | `--neu-ease-press`                                           | Smooth Z-axis shadow inversion (extruded → debossed)       |
| `--neu-dur-settle` | `240ms`  | `--neu-ease-settle` (`cubic-bezier(0.25, 0.46, 0.45, 0.94)`) | Toggle/slider settle & panel entrance (`.neu-panel-enter`) |
| `--neu-dur-dial`   | `340ms`  | `--neu-ease-press`                                           | Rotary thermostat & equalizer dial sweeps                  |
| `--neu-dur-led`    | `2800ms` | `--neu-ease-settle` infinite                                 | Calm hardware standby LED pulse (`.neu-led-pulse`)         |

All transitions and animations (`.neu-led-pulse`, `.neu-disc-spinning`, `.neu-panel-enter`) collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA/AAA Contrast & Modern Accessible Soft UI Rules

Classic 2019 Neumorphism failed production accessibility because pale gray text vanished into pale substrates and controls lacked silhouettes. Modern Accessible Neumorphism enforces **four mandatory WCAG 2.1 upgrades**:

1. **AAA Primary Typography Contrast**:
   - Light (`:root` on `--neu-bg: #e6ebf2`): `--neu-ink-strong` (`#1b2332`) = **`13.15:1`** (AAA); `--neu-ink` (`#2b3445`) = **`10.44:1`** (AAA); `--neu-ink-secondary` (`#4e5c73`) = **`5.65:1`** (AA+).
   - Dark (`.dark` on `--neu-bg: #232730`): `--neu-ink-strong` (`#f4f7fc`) = **`13.93:1`** (AAA); `--neu-ink` (`#e6ecf5`) = **`12.59:1`** (AAA); `--neu-ink-secondary` (`#a8b4ca`) = **`7.15:1`** (AAA); `--neu-ink-muted` (`#8c98b0`) = **`5.15:1`** (AA).
2. **Light Muted Ink Guardrail**:
   - Notice Light `--neu-ink-muted` (`#617089`) on `#e6ebf2` evaluates to `4.19:1` (just shy of `4.5:1` for small body text). Always use **`--neu-ink-secondary`** (`#4e5c73`, **`5.65:1`**) for all essential Light-mode labels, helper hints, and timestamps — or darken muted ink to `>= 4.5:1` — reserving `#617089` strictly for large headings or non-essential decorative chrome.
3. **Accessible Accent & LED Contrast**:
   - Light Cobalt primary `.neu-accent-btn` gradient ends in `--neu-accent-strong` (`#2558e0`, **`5.91:1`** with `#ffffff` and **`4.94:1`** as text on `#e6ebf2`); Dark `--neu-accent` (`#5c8dff`, **`4.78:1`**) and `--neu-teal` (`#22d399`, **`7.72:1`**) read sharply against `#232730`.
   - Active states NEVER rely solely on shadow depth — always pair debossed states with an illuminated `NeuLedDot`, colored icon shift, or high-contrast `1px` `--neu-edge-whisper` / `--neu-edge-subtle` silhouette plus `.neu-focusable` keyboard rings.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** set the Neumorphic canvas to pure `#ffffff` or pure `#000000` — both destroy dual-light luminance headroom (`#e6ebf2` Light and `#232730` Dark are mandatory).
2. **DO NOT** ship classic 2019 low-contrast gray-on-gray typography (`< 4.5:1`) or rely solely on soft shadows to signal clickable buttons — enforce `1px` edge whispers, `>= 5.6:1` readable inks (`--neu-ink` / `--neu-ink-secondary`), Cobalt/Emerald LED pips, and `.neu-focusable` rings.
3. **DO NOT** wrap every individual text row, icon, and list item in deep `16px` shadows — consolidate related hardware controls inside one calm `.neu-flat` container and reserve extrusion/inset for interactive surfaces.
4. **DO NOT** float Neumorphic cards upward on hover with bouncy springs — convey physical tactility exclusively through **Z-axis shadow inversion** (extruded → debossed) and subtle `scale(0.985)` silicone damping.
5. **DO NOT** mix hard Neo-Brutalist black offset borders, neon rainbow gradients, or Songti CJK serif fallbacks into Soft UI surfaces.
6. **DO NOT** omit `tabular-nums` (`--neu-font-mono`) on thermostat temperatures, equalizer frequencies, wattage meters, or shadow-vector controls.
