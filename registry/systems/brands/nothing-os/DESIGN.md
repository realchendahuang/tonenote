# DESIGN.md — Nothing OS 3.0 Industrial Monochrome & Glyph Hardware System

> Comprehensive specification for **Nothing OS 3.0** (`nothing.tech/pages/nothing-os-3`) and **`nothing.tech`**, unifying pure OLED monochrome polarity, circular dot-matrix telemetry (`Doto` + 5×7 LED SVG arrays), **Inter** system UI readability, addressable **Glyph Interface** rear-panel light choreography, and strict **Signal Red** (`#d71921`) functional discipline across dark (default) and architectural light modes.

---

## 1. Industrial Lineage & Radical Monochrome Philosophy

Nothing OS treats the smartphone display not as a decorative billboard, but as an active instrument panel bonded directly to transparent, machined hardware. Influenced by London industrial minimalism and Dieter Rams-era functional clarity, the visual system strips away ambient color noise so users decode system state at a glance:

1. **Zero Ambient Ornament**: No decorative gradients, no multi-layered SaaS elevation shadows, no translucent neon blurs, and no chromatic icon badges competing for attention.
2. **Pure OLED Polarity**: In dark mode (the native OS default), the canvas drops to true `#000000` so inactive OLED pixels physically shut off, framing `#111111`, `#1b1b1d`, and `#262629` matte hardware tiles with crisp `1px` hairlines (`--nth-border`) and dotted dividers (`.nth-dot-divider`).
3. **Architectural Spec-Sheet Light Mode**: On `nothing.tech` product and documentation surfaces, `:root` flips cleanly to architectural stone `#f4f4f4` (`--nth-bg`) with pure `#ffffff` matte cards (`--nth-surface`) and `#000000` stark ink (`--nth-ink`).
4. **Mindful Glanceable Communication**: Both the front dot-matrix widgets and rear-panel **Glyph Interface** LED zones prioritize ambient, glanceable progress (timers, charging level, ride-share ETA, Essential contacts) over screen-time disruption.
5. **Nothing OS 3.0 Typography Maturation**: OS 3.0 intentionally ended the practice of setting every settings row in dot-matrix glyphs. Everyday interface chrome, menus, and transcripts moved to crisp **Inter**, elevating circular dot-matrix numerals (`Doto` and `<DotMatrixDisplay />`) back into unmistakable focal readouts.

---

## 2. Complete Dual-Mode Color & Semantic Token Matrix

Every custom property below corresponds 1:1 with `tokens.css` across `.dark` (default OLED mode) and `:root` (architectural light mode).

### 2.1 Surface, Ink, Border & Inverted CTA Tokens

| Token                    | Dark Mode (`.dark`, Default OLED) | Light Mode (`:root`, `nothing.tech`) | Functional Role                                                     |
| :----------------------- | :-------------------------------- | :----------------------------------- | :------------------------------------------------------------------ |
| `--nth-bg`               | `#000000`                         | `#f4f4f4`                            | Pure OLED screen void / architectural paper-stone canvas            |
| `--nth-surface`          | `#111111`                         | `#ffffff`                            | Primary matte hardware widget tile & card shell                     |
| `--nth-surface-elevated` | `#1b1b1d`                         | `#e6e6e6`                            | Recessed control well, pill track, secondary hardware chamber       |
| `--nth-surface-pressed`  | `#262629`                         | `#d8d8dc`                            | Active pressed switch detent & tactile hover fill                   |
| `--nth-surface-subtle`   | `rgba(255, 255, 255, 0.05)`       | `rgba(89, 90, 90, 0.05)`             | Ultra-quiet interactive tint on matte surfaces                      |
| `--nth-invert-bg`        | `#ffffff`                         | `#000000`                            | High-contrast monochrome primary CTA & active tile fill             |
| `--nth-invert-bg-hover`  | `#e6e6e6`                         | `#1b1b1d`                            | Hover detent for inverted monochrome pills                          |
| `--nth-invert-ink`       | `#000000`                         | `#ffffff`                            | Ink inside inverted monochrome pills & active chips                 |
| `--nth-invert-ink-muted` | `#525256`                         | `#a0a0a4`                            | Secondary label inside inverted monochrome modules                  |
| `--nth-ink`              | `#ffffff`                         | `#000000`                            | Primary display headings, active numerals, icon strokes             |
| `--nth-ink-body`         | `#e4e4e7`                         | `#1f1f22`                            | Body copy, voice transcripts, hardware descriptions                 |
| `--nth-ink-secondary`    | `#b2b2b8`                         | `#525256`                            | Supporting labels, widget subtitles, secondary specs                |
| `--nth-ink-muted`        | `#8c8c94`                         | `#6e6e73`                            | Micro technical metadata, coordinates, firmware timestamps          |
| `--nth-border`           | `rgba(255, 255, 255, 0.12)`       | `rgba(0, 0, 0, 0.12)`                | Crisp `1px` machined hardware seam                                  |
| `--nth-border-strong`    | `rgba(255, 255, 255, 0.24)`       | `rgba(0, 0, 0, 0.24)`                | Emphasized outline key & active tile frame                          |
| `--nth-border-dotted`    | `rgba(255, 255, 255, 0.22)`       | `rgba(0, 0, 0, 0.22)`                | Dotted technical separator (`.nth-dot-divider` / `.nth-dot-border`) |

### 2.2 Signal Red & Glyph LED Telemetry Tokens

| Token                  | Dark Mode (`.dark`)         | Light Mode (`:root`)        | Functional Role                                                             |
| :--------------------- | :-------------------------- | :-------------------------- | :-------------------------------------------------------------------------- |
| `--nth-signal`         | `#d71921`                   | `#d71921`                   | Signal Red live hardware indicator (REC, active switch pip, Essential LED)  |
| `--nth-signal-hover`   | `#ef232b`                   | `#ef232b`                   | Hover step for live Signal Red action button                                |
| `--nth-signal-pressed` | `#b81d13`                   | `#b81d13`                   | Active depressed state for Signal Red recording trigger                     |
| `--nth-signal-soft`    | `rgba(215, 25, 33, 0.16)`   | `rgba(215, 25, 33, 0.1)`    | Subtle alert callout wash for critical PIN/hardware errors                  |
| `--nth-signal-border`  | `rgba(215, 25, 33, 0.44)`   | `rgba(215, 25, 33, 0.32)`   | Crisp boundary hairline around error or Essential state blocks              |
| `--nth-signal-ink`     | `#ffffff`                   | `#ffffff`                   | Foreground text/icon on solid `--nth-signal` surfaces                       |
| `--nth-dot-grid`       | `rgba(255, 255, 255, 0.14)` | `rgba(0, 0, 0, 0.14)`       | Radial dot-matrix backdrop pattern (`.nth-dot-grid`, `.nth-dot-grid-dense`) |
| `--nth-led-lit`        | `#ffffff`                   | `#000000`                   | Active circular LED dot inside `<DotMatrixDisplay />`                       |
| `--nth-led-dim`        | `rgba(255, 255, 255, 0.14)` | `rgba(0, 0, 0, 0.12)`       | Unlit matrix dot aperture for spatial matrix continuity                     |
| `--nth-led-signal`     | `#d71921`                   | `#d71921`                   | Signal-accented dot-matrix character (e.g. clock colon, REC dot)            |
| `--nth-glyph-chamber`  | `#080809`                   | `#111111`                   | Recessed dark polycarbonate chamber housing rear-panel Glyph LEDs           |
| `--nth-glyph-lit`      | `#ffffff`                   | `#ffffff`                   | Illuminated diffused white Glyph LED strip inside chamber                   |
| `--nth-glyph-unlit`    | `rgba(255, 255, 255, 0.12)` | `rgba(255, 255, 255, 0.14)` | Dormant unpowered LED diffuser strip                                        |
| `--nth-glyph-glow`     | `rgba(255, 255, 255, 0.6)`  | `rgba(255, 255, 255, 0.45)` | Restrained micro-diffuser bloom on illuminated rear-panel strips            |

### 2.3 Typography, Geometry & Motion Tokens

| Token                 | Value                                                                                                     | Purpose                                                                                  |
| :-------------------- | :-------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------- |
| `--nth-font-dot`      | `"Doto", "Space Mono", ui-monospace, monospace`                                                           | Circular dot-matrix display font for hero numerals, clocks, and Glyph headers            |
| `--nth-font-sans`     | `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif` | Official Nothing OS 3.0 primary UI & CJK sans-serif family                               |
| `--nth-font-serif`    | `"IBM Plex Serif", Georgia, "PingFang SC", "Noto Sans SC", sans-serif`                                    | Retro-digital display serif referencing Colophon `NType 82` (Latin display accents only) |
| `--nth-font-mono`     | `"Space Mono", "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`                          | Technical uppercase spec labels, firmware IDs, Hz/dB/W telemetry                         |
| `--nth-radius-xs`     | `3px`                                                                                                     | Micro badge corner & dot-grid tag                                                        |
| `--nth-radius-sm`     | `4px`                                                                                                     | Hardware keycap & dense technical chip                                                   |
| `--nth-radius-md`     | `8px`                                                                                                     | Key-shaped action button (`shape="key"`), input fields                                   |
| `--nth-radius-tile`   | `24px`                                                                                                    | Standard OS 3.0 matte widget tile                                                        |
| `--nth-radius-widget` | `28px`                                                                                                    | Outer 2×2 modular homescreen frame & backplate housing                                   |
| `--nth-radius-pill`   | `9999px`                                                                                                  | Full capsule buttons, circular 48px toggles, segmented controls                          |
| `--nth-hit-min`       | `48px`                                                                                                    | Minimum hardware tactile tap target for toggles & PIN keys                               |
| `--nth-dur-press`     | `120ms`                                                                                                   | Physical micro-switch depression (`scale(0.96)`)                                         |
| `--nth-dur-snap`      | `150ms`                                                                                                   | Monochrome inversion & border snap                                                       |
| `--nth-dur-slide`     | `200ms`                                                                                                   | Switch thumb travel & segmented indicator slide                                          |
| `--nth-dur-glyph`     | `500ms`                                                                                                   | Diffused rear-panel Glyph LED fade sweep                                                 |
| `--nth-dur-blink`     | `1000ms`                                                                                                  | Stepped 1Hz REC dot & clock colon tick                                                   |
| `--nth-ease-standard` | `cubic-bezier(0.4, 0, 0.2, 1)`                                                                            | Measured `nothing.tech` transition curve                                                 |
| `--nth-ease-detent`   | `cubic-bezier(0.2, 0.8, 0.2, 1)`                                                                          | Crisp mechanical switch detent with zero overshoot                                       |
| `--nth-ease-step`     | `steps(4, end)`                                                                                           | Discrete digital LED / matrix stepping                                                   |

---

## 3. WCAG AA / AAA Accessibility & Contrast Verification

Every foreground/background pair is calibrated to pass **WCAG 2.1 AA** (with primary monochrome surfaces reaching **WCAG AAA** `>= 18:1` contrast) and preserves a strong light-to-dark luminance separation (`Delta L > 0.85`):

| Pairing                                 | Dark Mode (`.dark`)    | Dark Ratio        | Light Mode (`:root`)   | Light Ratio       | Gate Status       |
| :-------------------------------------- | :--------------------- | :---------------- | :--------------------- | :---------------- | :---------------- |
| `--nth-ink` on `--nth-bg`               | `#ffffff` on `#000000` | **21.00:1** (AAA) | `#000000` on `#f4f4f4` | **19.09:1** (AAA) | PASS (`>= 4.5:1`) |
| `--nth-ink` on `--nth-surface`          | `#ffffff` on `#111111` | **18.88:1** (AAA) | `#000000` on `#ffffff` | **21.00:1** (AAA) | PASS (`>= 4.5:1`) |
| `--nth-ink-body` on `--nth-surface`     | `#e4e4e7` on `#111111` | **14.84:1** (AAA) | `#1f1f22` on `#ffffff` | **16.50:1** (AAA) | PASS (`>= 4.5:1`) |
| `--nth-ink-muted` on `--nth-bg`         | `#8c8c94` on `#000000` | **6.29:1** (AA+)  | `#6e6e73` on `#f4f4f4` | **4.61:1** (AA)   | PASS (`>= 4.5:1`) |
| `--nth-signal-ink` on `--nth-signal`    | `#ffffff` on `#d71921` | **5.18:1** (AA)   | `#ffffff` on `#d71921` | **5.18:1** (AA)   | PASS (`>= 4.5:1`) |
| `--nth-invert-ink` on `--nth-invert-bg` | `#000000` on `#ffffff` | **21.00:1** (AAA) | `#ffffff` on `#000000` | **21.00:1** (AAA) | PASS (`>= 4.5:1`) |

**Accessibility Enforcement Rules**:

- All interactive controls expose a `2px solid var(--nth-signal)` `:focus-visible` ring with `2px` offset.
- Primary switches, quick tiles, and numeric PIN buttons enforce `min-height: var(--nth-hit-min)` (`48px`) for thumb accuracy.
- Non-color cues accompany every Signal Red state: blinking REC badges pair red dots with explicit `REC` text; active toggles pair red LED pips with thumb displacement and `aria-checked="true"`; errors render `role="alert"` copy alongside `--nth-signal-border`.
- `@media (prefers-reduced-motion: reduce)` collapses every `.nth-*` animation and transition duration to `0.01ms !important`.

---

## 4. Signal Red (`#d71921`) Functional Rationing Protocol

`#d71921` is the sole chromatic frequency permitted inside Nothing OS. Its perceptual impact relies entirely on scarcity:

| State / Context                                         | Signal Red Permitted?  | Visual Implementation                                                             |
| :------------------------------------------------------ | :--------------------- | :-------------------------------------------------------------------------------- |
| Active voice / video recording                          | **Yes**                | `6px–8px` blinking dot (`.nth-rec-blink`) + live `REC` badge + peak waveform bars |
| Essential Notification / Priority Contact               | **Yes**                | Dedicated upper-right Glyph Essential LED pip + pinned badge indicator            |
| Active hardware switch detent                           | **Yes**                | Embedded `6px` LED indicator dot inside active toggle track or knob               |
| Critical auth / PIN error                               | **Yes**                | `--nth-signal` border hairline, `--nth-signal-soft` well, `role="alert"` readout  |
| Clock colon / matrix punctuation accent                 | **Selective**          | `signalChars=":"` or `"."` on `<DotMatrixDisplay />` hero readouts                |
| Marketing banners, full-bleed hero cards, passive links | **Strictly Forbidden** | Use pure monochrome `--nth-invert-bg` / `--nth-invert-ink` instead                |

---

## 5. Nothing OS 3.0 Four-Font Typography Architecture

Nothing OS 3.0 refined Nothing's typographic voice into four distinct, non-overlapping functional registers:

1. **Circular Dot-Matrix Display (`--nth-font-dot` + `<DotMatrixDisplay />`)**
   - Stack: `"Doto", "Space Mono", ui-monospace, monospace` paired with programmatic 5×7 circular-dot SVG `<DotMatrixDisplay />`.
   - Authentic circular LED apertures replace blocky 8-bit pixel fonts (`Silkscreen` and `Press Start 2P` are explicitly prohibited).
   - **OS 3.0 Scope**: Hero clock numerals (`09:41`), weather telemetry (`19°`), hardware spec callouts (`120HZ`, `33LED`, `45W`), brand mark, and Glyph console status headers. Never apply to multi-sentence paragraphs or settings rows.
2. **System UI Sans-Serif (`--nth-font-sans`)**
   - Stack: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif`.
   - Mirrors Nothing OS 3.0's official migration to `Inter` for crystal-clear daily interface legibility, dense preference menus, notifications, and voice-note transcripts.
   - CJK typography stays exclusively on clean modern sans-serif (`PingFang SC` / `Noto Sans SC`); Songti/serif CJK is never used.
3. **Retro-Digital Display Serif (`--nth-font-serif`)**
   - Stack: `"IBM Plex Serif", Georgia, "PingFang SC", "Noto Sans SC", sans-serif`.
   - Accurately reflects Colophon Foundry's `NType 82` heritage—a 1980s mainframe/typewriter-inspired retro-digital serif—used sparingly for editorial hardware statements and packaging numerals on Latin headlines while preserving modern sans fallback for CJK.
4. **Technical Telemetry Monospace (`--nth-font-mono`)**
   - Stack: `"Space Mono", "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`.
   - Set in `10px–12px`, uppercase, `letter-spacing: 0.1em–0.14em`, with `font-variant-numeric: tabular-nums` for coordinates (`LON 51.50°N`), firmware builds (`OS 3.2`), dB/Hz audio levels, battery percentages, and audio scrub timestamps.

---

## 6. Glyph Interface Rear-Panel LED Hardware Specification

The **Glyph Interface** translates digital notifications into physical diffused-white LED choreography across the transparent backplate (`--nth-glyph-chamber`):

### 6.1 Addressable Rear-Panel LED Zones

| Zone ID                            | Rear-Panel Position                            | Physical Geometry                                                 | Live Functional Mapping                                                              |
| :--------------------------------- | :--------------------------------------------- | :---------------------------------------------------------------- | :----------------------------------------------------------------------------------- |
| **Zone A · Camera Halo**           | Upper-left around dual-camera module           | Split C-shaped curved light diffuser                              | Ringtone rhythm synchronization & Fill Light mode                                    |
| **Zone B · Essential Slash**       | Upper-right diagonal above coil                | Angled micro-LED bar + corner red indicator                       | Stays steadily lit until unread Essential contact/app notification is cleared        |
| **Zone C · Timer & Live Progress** | Right-flank segmented arc around charging coil | Multi-segment linear-arc diffuser (16 addressable micro-segments) | Glyph Timer countdown depletion, volume level bar, & live Uber/delivery ETA progress |
| **Zone D · Coil Ring**             | Center concentric wireless-charging halo       | Broken circular ring enclosing exposed Qi induction trace         | Audio beat visualization, reverse-charging pulse, & Flip-to-Glyph confirmation       |
| **Zone E · Charge Meter**          | Lower center above USB-C port                  | Vertical segmented progress bar + bottom exclamation dot          | Live wired charging percentage when cable connects or phone is gently shaken         |

### 6.2 Light-to-Sound Choreography & Chamber Physics

- **Chamber Ground**: Always render rear-panel Glyph visualizers inside `--nth-glyph-chamber` (`#080809` dark / `#111111` light) so pure white LED segments (`--nth-glyph-lit`) retain authentic polycarbonate contrast in both light and dark modes.
- **Luminance Scaling**: LED opacity scales smoothly between `10%` and `100%` without color-shifting into grey-blue or neon cyan.
- **Decay Curve**: Segments fade using `--nth-dur-glyph` (`500ms`) with `--nth-ease-standard` (`cubic-bezier(0.4, 0, 0.2, 1)`), matching physical silicone-diffused micro-LED persistence, while countdown steps and audio peaks lock to `--nth-ease-step` (`steps(4, end)`).

---

## 7. Modular Widget Geometry, Surface Textures & Responsive Grid

### 7.1 Dual Radius Register

- **Hardware Web & Technical Controls (`nothing.tech`)**: Sharp machined keys using `--nth-radius-xs` (`3px`), `--nth-radius-sm` (`4px`), and `--nth-radius-md` (`8px`).
- **OS 3.0 Homescreen Modules**: Generous matte hardware tiles using `--nth-radius-tile` (`24px`), `--nth-radius-widget` (`28px`), and full `--nth-radius-pill` (`9999px`) circular toggles.
- Never mix soft `12px–16px` generic SaaS cards with Nothing's polarized sharp-key / circular-widget dichotomy.

### 7.2 Surface Texture Utilities (`tokens.css`)

- `.nth-dot-grid`: `16px × 16px` radial dot matrix for hero tiles, audio recorder decks, and technical spec backdrops.
- `.nth-dot-grid-dense`: `10px × 10px` dense radial matrix for compact status cards and viewfinder telemetry panels.
- `.nth-dot-divider` / `.nth-dot-border`: `1px dotted var(--nth-border-dotted)` replacing solid gray dividers where hardware section seams meet.

### 7.3 Responsive Discipline

- All outer scene wrappers enforce `w-full overflow-x-hidden`; every grid/flex child holding text, dot-matrix SVGs, or waveform bars applies `min-w-0`.
- `<DotMatrixDisplay />` scales cleanly via `max-w-full h-auto` so narrow mobile viewports (`390px`) render crisp dot arrays with zero horizontal scroll clipping.

---

## 8. Component Primitives & Required Boundary States

| Primitive (`primitives.tsx`)         | Variants & Key Props                                                                                                   | Required Interaction & Boundary States                                                                                                                                           |
| :----------------------------------- | :--------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NothingButton`                      | `variant="solid" \| "outline" \| "ghost" \| "signal"`, `shape="pill" \| "key"`, `size="sm" \| "md" \| "lg"`, `loading` | `.nth-snap` `scale(0.96)` press detent, `loading` swaps icon for `<NothingSpinner>` with `aria-busy="true"`, `disabled` locks opacity at `0.45`, `2px` `--nth-signal` focus ring |
| `NothingInput`                       | `label`, `hint`, `error`, standard HTML `<input>` attributes                                                           | `aria-invalid`, `--nth-signal-border` error outline, `role="alert"` inline feedback, uppercase mono label                                                                        |
| `NothingHardwareToggle`              | `checked`, `onChange`, `label`, `description`                                                                          | `role="switch"`, embedded `#d71921` active LED pip, `.nth-toggle-thumb` `200ms` slide, `>= 48px` row height                                                                      |
| `NothingSegmentedControl`            | `options`, `value`, `onChange`                                                                                         | `role="tablist"`, inverted monochrome active pill (`--nth-invert-bg` / `--nth-invert-ink`), crisp detent transition                                                              |
| `NothingWidgetTile`                  | `dotGrid`, `dottedBorder`, `radius`                                                                                    | Shadow-free matte tile (`--nth-surface`), optional `.nth-dot-grid` background or `.nth-dot-border` frame                                                                         |
| `DotMatrixDisplay` & `DotMatrixIcon` | `value`, `height`, `signalChars`, `dimColon`, `kind`                                                                   | Programmatic 5×7 & 7×7 circular-dot SVG engine with unlit `--nth-led-dim` grid apertures                                                                                         |
| `GlyphRingSimulator`                 | `pattern`, `brightness`, `isPlaying`, `progress`                                                                       | Interactive LED ring & chamber simulator supporting `pulse`, `essential`, `timer`, `battery`, and `silent` profiles                                                              |
| `NothingSpinner` & `NothingSkeleton` | `size`, `rounded="pill" \| "key" \| "tile"`                                                                            | Discrete `steps(8, end)` rotational LED tick (`.nth-spinner`) and stepped `steps(4, end)` shimmer (`.nth-skeleton`)                                                              |

---

## 9. Mechanical Motion Choreography

Motion mimics tabletop synthesizers and physical micro-switches rather than rubber-band mobile bounce:

| Utility / Keyframe                                  | Timing Function                                      | Hardware Role                                               |
| :-------------------------------------------------- | :--------------------------------------------------- | :---------------------------------------------------------- |
| `.nth-snap`                                         | `150ms cubic-bezier(0.4, 0, 0.2, 1)` + `120ms` press | Tactile `scale(0.96)` hardware button click                 |
| `.nth-toggle-thumb`                                 | `200ms cubic-bezier(0.2, 0.8, 0.2, 1)`               | Linear-detent physical switch travel                        |
| `.nth-glyph-segment`                                | `500ms cubic-bezier(0.4, 0, 0.2, 1)`                 | Silicone-diffused Glyph LED luminance ramp                  |
| `.nth-eq-bar`                                       | `140ms steps(4, end)`                                | Stepped acoustic spectrum & voice-recorder waveform bar     |
| `nth-led-pulse` (`.nth-led-pulse`)                  | `1400ms` smooth pulse                                | Ambient Glyph standby breathing                             |
| `nth-rec-blink` (`.nth-rec-blink`)                  | `1000ms steps(2, end)`                               | Hard binary 1Hz recording LED blink                         |
| `nth-reveal` (`.nth-reveal`)                        | `200ms cubic-bezier(0.2, 0.8, 0.2, 1)`               | Subtle `6px` vertical settle for newly captured voice notes |
| `nth-scan-tick` (`.nth-scan-tick` / `.nth-spinner`) | `3200ms steps(16, end)` / `900ms steps(8, end)`      | Stepped clockwork radial LED sweep                          |
| `nth-shimmer` (`.nth-skeleton`)                     | `1300ms steps(4, end)`                               | Discrete quantized skeleton loading state                   |

---

## 10. Anti-Slop Redlines (Strictly Forbidden)

1. **NO Square 8-Bit Pixel Fonts**: Never substitute `Silkscreen`, `Press Start 2P`, or `VT323` for Nothing's circular dot-matrix apertures. Always use `Doto` (`--nth-font-dot`) or programmatic circular-dot SVGs (`<DotMatrixDisplay />`).
2. **NO Dot-Matrix Overuse in Body Copy**: Follow Nothing OS 3.0 legibility discipline—keep forms, transcripts, navigation links, and settings descriptions in `Inter` (`--nth-font-sans`).
3. **NO Decorative Signal Red Bloat**: Never flood cards, hero banners, or multi-stop gradients with `#d71921`, and never attach glowing cyberpunk halos to ordinary UI buttons.
4. **NO Hardcoded Polarity Colors on Adaptive Surfaces**: Route all surfaces, text, and borders through `--nth-*` semantic tokens so light (`#f4f4f4`) and dark (`#000000`) modes flip cleanly without contrast collapse.
5. **NO Soft SaaS Drop Shadows or Hover Float**: Hardware widget tiles remain planted on the canvas; elevation is communicated exclusively through tonal matte steps (`#000000` -> `#111111` -> `#1b1b1d`) and `1px` hairlines.
6. **NO Spec-Sheet Jargon Inside End-User Screens**: Product interfaces must speak as authentic hardware software (Phone, Audio, Glyph, Essential Recorder)—never embed accessibility audit labels, CSS variable names, or viewport pixel slogans inside UI copy.
7. **NO Proprietary Assets**: Never ship proprietary NDot/NType font binaries or trademarked hardware CAD files; compose all marks, dot arrays, and rear-panel schematics programmatically in SVG.
