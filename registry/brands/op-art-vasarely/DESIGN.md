# DESIGN.md — Op Art Vasarely (`op-art-vasarely`)

> Clean-room historical visual movement design system celebrating **1960s Victor Vasarely, Bridget Riley, and MoMA _The Responsive Eye_ (1965) Op Art kinetic illusion** — engineered for bilingual (`zh` / `en`) perceptual art museums, kinetic sculpture archives, generative mathematics laboratories, geometric exhibition platforms, and high-precision optical editorial interfaces.

---

## 1. Philosophy & Visual Thesis: Retinal Moire Precision, Stepped-Checker Deformation & Surgical Focal Squares

When the Museum of Modern Art opened _**The Responsive Eye**_ in February 1965, **Op Art** transformed the human retina itself into an active architectural stage. **Victor Vasarely** pioneered the _Alphabet Plastique_ — modular unit-squares containing nested circles, lozenges, and rhombi whose mathematical scaling warped flat grids into bulging _Vega_ spheres and isometric optical reliefs — while **Bridget Riley** demonstrated that pure high-contrast monochrome sine waves, stepped checkerboard transitions, and micro-shifted parallel stripes could generate unmistakable kinetic shimmer without a single moving mechanical part.

**Op Art Vasarely (`op-art-vasarely`)** translates that 1960s perceptual rigor into a modern, WCAG-compliant UI movement. Rather than flooding screens with chaotic strobe patterns that fatigue readers, the system establishes a strict spatial contract between **high-contrast optical frames** and **serene monochrome reading planes**. Outer exhibition walls and geometric showcase plates deploy pure-CSS monochrome checker fields (`.opa-checker-field`), vertical moire interference gratings (`.opa-moire-vertical`), rhythmic stepped wave stripes (`.opa-moire-wave`), and axonometric coordinate grids (`.opa-axon-grid`), while every data card, essay column, and form surface locks onto solid stark gallery white (`#ffffff`) or cool optical stone (`#f4f4f6`) bounded by crisp **`2px` sharp-cornered optical rules (`--opa-border-strong`, `0px` radius)**.

Color is deployed like a laser pointer in a darkroom: a disciplined monochrome black-and-white architecture punctuated by **Vasarely Cobalt (`#1240a8` / `#73a9ff`)**, **Kinetic Vermilion (`#c21c18` / `#ff7a70`)**, **Parallax Emerald (`#0b6b50` / `#52dfa8`)**, and **Optical Gold (`#f2c21a` locked strictly to `#0c0d10` ink)** focal squares. In **Optical Chamber Obsidian Mode (`.dark`)**, the gallery shifts into deep matte optical black (`#0c0d10` / `#14161c` / `#1c1f28`) with luminous chalk keylines (`#f7f7f9`) and electric nocturnal cobalt/vermilion offset framing — preserving razor-sharp geometric parity at every breakpoint.

### Op Art Vasarely vs. Kinetic Swiss Poster & Pop Art Ben-Day (Mandatory Distinction)

Because all three movements belong to the `art-pop` lineage of the 1960s, explicit structural boundaries preserve `op-art-vasarely` as pure perceptual geometry:

| Dimension                 | Op Art Vasarely (`op-art-vasarely`)                                                                                              | Kinetic Swiss Poster (`kinetic-swiss-poster`)                                 | Pop Art Ben-Day (`pop-art-benday`)                                                           |
| :------------------------ | :------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------- |
| **Historical Core**       | **1965 MoMA _The Responsive Eye_**: Vasarely _Vega_ spheres, Riley monochrome waves, Paris GRAV optics                           | 1960s Basel & Zurich music posters (Josef Muller-Brockmann, Armin Hofmann)    | 1960s New York gallery silkscreens (Roy Lichtenstein Ben-Day dots, Warhol editions)          |
| **Primary Visual Engine** | **Stepped-checker warps, moire interference gratings, isometric cube grids**, and nested geometric unit-squares                  | Monumental edge-cropped grotesk numerals and diagonal typographic rhythm bars | Staggered 45° chromatic Ben-Day halftone dots, `3px` comic keyplates, and 2×2 print quads    |
| **Chromatic Restraint**   | **Monochrome black/white optical skeleton** punctured by surgical **Cobalt & Vermilion focal squares**                           | Stark chalk white & obsidian with concert cobalt and signal vermilion stripes | Saturated primary triad (Cobalt, Vermilion, Canary Yellow, Magenta) across full color blocks |
| **Typography Character**  | **Avant-garde geometric display (`Syne`)** + crisp perceptual sans (`Plus Jakarta Sans`) + tabular phase mono (`JetBrains Mono`) | Heavy neo-grotesque `Archivo` 900 + `Space Grotesk` oversized numerals        | Heavy commercial `Archivo Black` + `Work Sans` gallery copy + `IBM Plex Mono`                |
| **Motion Philosophy**     | **Discrete phase-step snapping** (`120ms`) and vestibular-safe controlled calibration — zero strobe                              | Acoustic tempo crescendos and rotated diagonal stage reveals                  | Tactile silkscreen squeegee press-snap and registration plate pop                            |

### Non-Negotiable Op Art Vasarely Laws

1. **Monochrome Skeleton First, Chromatic Focal Squares Second**: Maintain 80%+ of every viewport in razor-crisp monochrome (`--opa-bg`, `--opa-bg-surface`, `--opa-ink`, `--opa-border-strong`). Reserve **Vasarely Cobalt (`--opa-cobalt`)** and **Kinetic Vermilion (`--opa-vermilion`)** for optical focal squares, primary controls, parity states, and interactive handles so chromatic focus commands instant visual pull.
2. **Vestibular & Photosensitive Safety Above Novelty**: High-contrast optical lines must NEVER flash, blink, or oscillate rapidly (`> 3 Hz`). Keep pure-CSS moire and checker fields at low-opacity architectural contrast (`--opa-moire-line`, `--opa-checker-cell`) on outer wall backdrops, confine high-contrast black/white SVG illusions inside bounded `<OpaIllusionPlate>` viewports, and collapse all motion to `0.01ms` under `prefers-reduced-motion: reduce`.
3. **Zero-Radius Mathematical Orthogonality (`0px` Corners)**: Every optical chamber frame, focal button, input well, tab bar, and swatch square asserts sharp `0px` corners (`--opa-radius-frame`, `--opa-radius-control`) and crisp `2px` rules (`--opa-border-width`). Never soften Op Art with rounded pill bubbles or frosted glass blur.
4. **Optical Gold Strictly Paired with `#0c0d10` Obsidian Ink**: Whenever `--opa-gold` (`#f2c21a`) renders as a focal slab or highlight badge, pair it exclusively with `--opa-on-gold` (`#0c0d10`) to sustain **`11.57:1` (AAA)** legibility in both Light and Dark modes.
5. **Mathematical Coordinate Honesty**: Anchor every exhibition header, archive ledger, and studio plate in clean tabular optical coordinates (`FREQ 18 HZ`, `PHASE 45°`, `PARITY +1`, `ACL-65-04`) formatted in `--opa-font-mono` so the interface feels genuinely authored inside a 1965 Paris perceptual research atelier.

---

## 2. Color & Surface Hierarchy (Dual-Polarity Token Table)

Both **Optical Gallery Stark White (`:root`, default Light Mode)** and **Optical Chamber Obsidian (`.dark`)** maintain complete semantic parity under the strict `--opa-*` prefix. Every single token row below mirrors `tokens.css` verbatim with zero drift:

| Token                   | `:root` (Optical Gallery White)                                                              | `.dark` (Optical Chamber Obsidian)  | Optical Material & UI Role                                               |
| :---------------------- | :------------------------------------------------------------------------------------------- | :---------------------------------- | :----------------------------------------------------------------------- |
| `--opa-bg`              | `#ffffff` (Optical Gallery White)                                                            | `#0c0d10` (Chamber Obsidian)        | Primary page canvas (`.opa-root`)                                        |
| `--opa-bg-surface`      | `#f4f4f6` (Architectural Plaster)                                                            | `#14161c` (Darkroom Pedestal)       | Secondary filter trays, ledger table heads, and control strips           |
| `--opa-bg-elevated`     | `#ffffff` (Mounted Plate Plane)                                                              | `#1c1f28` (Illuminated Plate Slab)  | Framed `.opa-frame` gallery cards, inputs, and optical plates            |
| `--opa-bg-recess`       | `#e6e7ec` (Recessed Calibration Well)                                                        | `#060709` (Deep Optical Void)       | Recessed empty states, switch channels, and loader tracks                |
| `--opa-bg-band`         | `#edf0f7` (Cool Cobalt Phase Wash)                                                           | `#161d2e` (Nocturnal Phase Band)    | Subtle tinted header strip for chamber frames                            |
| `--opa-ink`             | `#0c0d10` (Optical Obsidian Ink)                                                             | `#f7f7f9` (Optical Chalk White)     | Primary headlines, grid titles, and high-contrast plate fills            |
| `--opa-ink-secondary`   | `#24262e` (Catalog Body Ink)                                                                 | `#d2d4dc` (Secondary Optical Chalk) | Exhibition essays, parameter notes, and form descriptions                |
| `--opa-ink-muted`       | `#4b4e59` (Graphite Calibration Ink)                                                         | `#a4a8b5` (Muted Telemetry Slate)   | Coordinates, phase captions, and secondary metadata                      |
| `--opa-on-ink`          | `#ffffff`                                                                                    | `#0c0d10`                           | Inverse foreground strictly inside solid `--opa-ink` blocks              |
| `--opa-border`          | `#c5c8d1` (Hairline Ledger Rule)                                                             | `#383d4d` (Subtle Chamber Rule)     | Internal table row separators and secondary divisions                    |
| `--opa-border-strong`   | `#0c0d10` (2px Optical Keyline)                                                              | `#f7f7f9` (2px Luminous Keyline)    | Outer `.opa-frame` borders, button boundaries, and input frames          |
| `--opa-moire-line`      | `rgba(12, 13, 16, 0.1)`                                                                      | `rgba(247, 247, 249, 0.11)`         | Subtle neutral line channel for `.opa-moire-vertical` & `.opa-axon-grid` |
| `--opa-checker-cell`    | `rgba(12, 13, 16, 0.08)`                                                                     | `rgba(247, 247, 249, 0.08)`         | Subtle monochrome parity cell channel for `.opa-checker-field`           |
| `--opa-moire-cobalt`    | `rgba(18, 64, 168, 0.16)`                                                                    | `rgba(115, 169, 255, 0.18)`         | Secondary cobalt interference channel for moire gratings                 |
| `--opa-accent`          | `#1240a8` (Vasarely Cobalt)                                                                  | `#73a9ff` (Luminous Cobalt)         | Canonical primary brand accent alias for system exports                  |
| `--opa-on-accent`       | `#ffffff`                                                                                    | `#060709`                           | High-contrast ink strictly paired with `--opa-accent`                    |
| `--opa-cobalt`          | `#1240a8` (Vasarely Cobalt)                                                                  | `#73a9ff` (Nocturnal Cobalt)        | Primary focal square CTA fill, active switch track, and focus ring       |
| `--opa-cobalt-hover`    | `#0d3182` (Deep Cobalt Hover)                                                                | `#91bcff` (Bright Cobalt Hover)     | Hover/active state fill for cobalt optical controls                      |
| `--opa-cobalt-text`     | `#0f3794` (AAA Cobalt Text Ink)                                                              | `#8cb9ff` (AAA Night Cobalt Ink)    | Verified cobalt links, coordinates, and active phase tags                |
| `--opa-on-cobalt`       | `#ffffff`                                                                                    | `#060709`                           | Foreground ink strictly paired with `--opa-cobalt` fills                 |
| `--opa-cobalt-soft`     | `rgba(18, 64, 168, 0.11)`                                                                    | `rgba(115, 169, 255, 0.16)`         | Translucent cobalt tint for optical topology badges                      |
| `--opa-vermilion`       | `#c21c18` (Kinetic Vermilion)                                                                | `#ff7a70` (Nocturnal Vermilion)     | Secondary focal square CTA fill and validation error borders             |
| `--opa-vermilion-hover` | `#9e1512` (Deep Vermilion Hover)                                                             | `#ff968e` (Bright Vermilion Hover)  | Hover/active state fill for vermilion focal actions                      |
| `--opa-vermilion-text`  | `#ad1713` (AA Vermilion Text)                                                                | `#ff948c` (AA Night Vermilion)      | Verified vermilion alerts (`role="alert"`) and parity badges             |
| `--opa-on-vermilion`    | `#ffffff`                                                                                    | `#060709`                           | Foreground ink strictly paired with `--opa-vermilion` fills              |
| `--opa-vermilion-soft`  | `rgba(194, 28, 24, 0.11)`                                                                    | `rgba(255, 122, 112, 0.16)`         | Soft vermilion wash for alert and kinetic status tags                    |
| `--opa-emerald`         | `#0b6b50` (Parallax Emerald)                                                                 | `#52dfa8` (Luminous Emerald)        | Calibration-verified action fill and optical lock indicator              |
| `--opa-emerald-hover`   | `#08523d` (Deep Emerald Hover)                                                               | `#75e8bc` (Bright Emerald Hover)    | Hover/active fill for emerald confirmation controls                      |
| `--opa-emerald-text`    | `#095c44` (AAA Emerald Text)                                                                 | `#6ce6b7` (AAA Night Emerald)       | Verified calibration-passed notices and active archive badges            |
| `--opa-on-emerald`      | `#ffffff`                                                                                    | `#060709`                           | Foreground ink strictly paired with `--opa-emerald` fills                |
| `--opa-emerald-soft`    | `rgba(11, 107, 80, 0.11)`                                                                    | `rgba(82, 223, 168, 0.16)`          | Translucent emerald tint for calibrated status chips                     |
| `--opa-gold`            | `#f2c21a` (Optical Gold)                                                                     | `#f2c21a` (Optical Gold)            | High-visibility focal square slab (`11.57:1` AAA w/ `#0c0d10`)           |
| `--opa-gold-hover`      | `#deb00f` (Deep Gold Hover)                                                                  | `#ffd447` (Bright Gold Hover)       | Hover/active fill for optical gold callout controls                      |
| `--opa-gold-text`       | `#735200` (AA Ochre-Gold Text)                                                               | `#f2c21a` (AAA Luminous Gold)       | Verified gold-family text over light or dark planes                      |
| `--opa-on-gold`         | `#0c0d10`                                                                                    | `#0c0d10`                           | Mandatory obsidian foreground strictly paired with `--opa-gold`          |
| `--opa-gold-soft`       | `rgba(242, 194, 26, 0.24)`                                                                   | `rgba(242, 194, 26, 0.16)`          | Soft gold tint for prototype and special-study chips                     |
| `--opa-shadow-frame`    | `4px 4px 0 #0c0d10`                                                                          | `4px 4px 0 #73a9ff`                 | Hard zero-blur geometric offset shadow for `.opa-frame` panels           |
| `--opa-shadow-control`  | `3px 3px 0 #0c0d10`                                                                          | `3px 3px 0 #f7f7f9`                 | Tactile discrete offset shadow for buttons and focal plaques             |
| `--opa-shadow-focal`    | `5px 5px 0 #1240a8`                                                                          | `5px 5px 0 #ff7a70`                 | Signature chromatic focal offset shadow for featured plates              |
| `--opa-font-display`    | `"Syne", "Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` | Same                                | Geometric avant-garde exhibition headlines                               |
| `--opa-font-sans`       | `"Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`         | Same                                | Perceptual essays, catalog body, and UI controls                         |
| `--opa-font-mono`       | `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace`                                | Same                                | Tabular optical coordinates, phase values, and plate codes               |
| `--opa-radius-frame`    | `0px`                                                                                        | `0px`                               | Razor-sharp orthogonal chamber frame corners                             |
| `--opa-radius-control`  | `0px`                                                                                        | `0px`                               | Razor-sharp orthogonal button, input, and badge corners                  |
| `--opa-border-width`    | `2px`                                                                                        | `2px`                               | Uniform optical keyline perimeter thickness                              |
| `--opa-icon-stroke`     | `1.9`                                                                                        | `1.9`                               | Calibrated mathematical icon stroke weight                               |
| `--opa-dur-snap`        | `120ms`                                                                                      | `120ms`                             | Discrete press-snap and switch inversion duration                        |
| `--opa-dur-phase`       | `240ms`                                                                                      | `240ms`                             | Phase filter, tab selection, and focal toggle duration                   |
| `--opa-dur-plate`       | `360ms`                                                                                      | `360ms`                             | Plate calibration settle duration (`.opa-phase-settle`)                  |
| `--opa-ease-kinetic`    | `cubic-bezier(0.22, 1, 0.36, 1)`                                                             | `cubic-bezier(0.22, 1, 0.36, 1)`    | Decisive zero-overshoot geometric deceleration curve                     |

---

## 3. Typography & CJK Discipline

1960s Op Art exhibition monographs pair wide-aperture geometric display lettering with clinical neo-grotesque body copy and strictly aligned mathematical coordinates so typography reinforces rather than competes with optical geometry.

| Role                              | Token / Utility                       | Scale & Leading           | Weight & Tracking                          | Optical Atelier Usage                                                                |
| :-------------------------------- | :------------------------------------ | :------------------------ | :----------------------------------------- | :----------------------------------------------------------------------------------- |
| **Avant-Garde Geometric Display** | `--opa-font-display` (`.opa-display`) | `24px–48px` / `1.04–1.16` | `700–800`, `-0.02em`                       | Gallery wall titles, series headings, and focal manifesto lines                      |
| **Perceptual Catalog Sans**       | `--opa-font-sans`                     | `13px–15px` / `1.58–1.68` | `500–700`, `0`                             | Curatorial essays, plate annotations, form copy, and button labels                   |
| **Phase & Frequency Mono**        | `--opa-font-mono` (`.opa-mono`)       | `10px–13px` / `1.42`      | `500–700`, `0.08em–0.14em`, `tabular-nums` | Plate serials (`ACL-65-01`), grating frequency (`FREQ 18 HZ`), angular phase (`45°`) |

### Exact Font Stacks (`tokens.css`)

- `--opa-font-display`: `"Syne", "Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--opa-font-sans`: `"Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--opa-font-mono`: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace`
- Google Fonts load dynamically via `brand.json` with `display=swap`; `tokens.css` contains zero `@import url(...)` directives and zero local font binaries.

### Bilingual (`zh` / `en`) Typesetting Rules

1. **Crisp Modern Gothic CJK**: Chinese Op Art exhibition titles (`光动几何光学展厅`, `维加球面棋盘矩阵`) render in heavy `Noto Sans SC` (`700`–`900`) / `PingFang SC` at `leading-[1.22]`, harmonizing cleanly with `Syne` geometric display characters without decorative serifs or calligraphic flourishes.
2. **Tabular Coordinate Alignment**: Lock every catalog code (`ACL-65-04`), moire pitch (`12 LP/CM`), wave phase (`PHASE +30°`), and contrast metric (`19.43:1`) inside `.opa-mono` (`font-variant-numeric: tabular-nums`) so bilingual ledger columns remain vertically locked when switching languages.
3. **Measured Uppercase Discipline**: Apply `uppercase` + `tracking-[0.12em]` to short Latin exhibition headers and coordinate labels (`ATELIER CINETIQUE · PARIS 1965`); keep Chinese headings and badge text at natural tracking so CJK geometry stays compact and poised.

---

## 4. Layout Rhythm, Geometry & 390px Mobile Safety

1. **Orthogonal Grid Modularity**: Structure pages around strict `12-column` architectural grids (`lg:grid-cols-12`) separated by `24px` (`gap-6`) corridors, echoing Vasarely's modular square tessellations.
2. **Calm Reading Planes Inside Kinetic Walls**: Apply subtle pure-CSS optical fields (`.opa-checker-field`, `.opa-moire-vertical`, `.opa-axon-grid`) exclusively to the outer root canvas or bounded header strips. Keep every text block, table cell, and form field mounted on opaque `--opa-bg-elevated` or `--opa-bg-surface` panels framed by `2px` `--opa-border-strong`.
3. **Surgical Focal Square Anchors**: Place compact `12px–16px` Cobalt (`--opa-cobalt`), Vermilion (`--opa-vermilion`), and Gold (`--opa-gold`) square markers at card headers, phase scale bars, and active tab edges to establish instant visual rhythm across monochrome fields.
4. **390px & 540px Mobile Safety**:
   - Every scene root renders `<div className="opa-root min-h-full w-full overflow-x-hidden">` so `4px` / `5px` offset shadows never trigger horizontal page scroll.
   - Every flex and grid child declares `min-w-0` so wide uppercase `Syne` titles and coordinate chips wrap cleanly inside `390px` viewports.
   - Multi-column optical plate parameter tables sit inside `<div className="overflow-x-auto">` with an explicit inner table width (`min-w-[620px]`).
   - Action toolbars use `flex-wrap` with `gap-2` and `>= 36px` tap height so adjacent buttons remain comfortably tappable without overlapping offset shadows.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **`OpaOpticalMark`**: Clean-room Atelier Cinetique Lumiere (`ACL-65`) modular 3×3 stepped checker emblem featuring a nested Vasarely Cobalt optical core and Kinetic Vermilion focal accent.
- **`OpaIcon`**: Standardized `lucide-react` icon wrapper enforcing crisp `1.9px` (`--opa-icon-stroke`) mathematical stroke calibration across `xs` (`14px`), `sm` (`16px`), `md` (`18px`), and `lg` (`22px`).
- **`OpaPhaseScaleBar`**: Horizontal optical calibration strip pairing stepped monochrome parity tiles with Cobalt, Vermilion, Emerald, and Gold focal squares alongside tabular frequency/phase readouts.
- **`OpaFocalPlaque`**: Museum gallery plate plaque framed in `2px` `--opa-border-strong` with hard `--opa-shadow-control` displaying catalog code, series title, optical topology, parity count, and dimensions.
- **`OpaIllusionPlate`**: Six clean-room 1960s Op Art pure-SVG kinetic illusion artworks (`vega-sphere`, `riley-wave`, `checker-vortex`, `axon-cubes`, `diamond-parity`, `moire-grating`) supporting interactive density (`low` / `medium` / `high`), phase shift (`0°` / `30°` / `60°`), monochrome polarity inversion, and toggleable Cobalt / Vermilion focal squares.
- **`OpaChamberFrame`**: Signature `2px` bordered sharp-cornered exhibition card with header band tone (`white`, `surface`, `band`, `cobalt`, `ink`), catalog code, phase readout, and `--opa-shadow-frame`.
- **`OpaButton`**: Sharp `0px` (`--opa-radius-control`) `2px`-bordered kinetic button across seven variants (`cobalt`, `vermilion`, `emerald`, `gold`, `ink`, `chamber`, `ghost`), three sizes (`sm`, `md`, `lg`), discrete `translate(2px, 2px)` active snap, and `loading` state (`aria-busy="true"`).
- **`OpaInput`, `OpaBadge`, `OpaTabs`, `OpaSwitch` & `OpaLoader`**: Crisp `2px`-bordered optical inputs with accessible `role="alert"` vermilion validation copy, zero-radius focal badges, high-contrast parity tabs, crisp square optical switches, and a controlled `1400ms` moire scan loader (`.opa-moire-scan`).

### Seven-State Interaction Matrix

| Component       | Default                                                           | Hover                             | Active / Focus-Visible                                                                  | Disabled / Loading / Error                                                                  |
| :-------------- | :---------------------------------------------------------------- | :-------------------------------- | :-------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------ |
| **`OpaButton`** | `2px` `--opa-border-strong`, `0px` corner, `--opa-shadow-control` | Shifts to `-hover` tone (`120ms`) | Collapses shadow via `translate(2px, 2px)`; `2px` `--opa-cobalt` outline (`2px` offset) | `disabled`: `opacity: 0.45`, `cursor-not-allowed`; `loading`: `aria-busy="true"` + spinner  |
| **`OpaInput`**  | `--opa-bg-elevated`, `2px` `--opa-border-strong`, `0px` corner    | Crisp perimeter focus readiness   | `2px solid var(--opa-cobalt)` outline (`2px` offset)                                    | `error`: `aria-invalid`, `--opa-vermilion` border, `role="alert"` in `--opa-vermilion-text` |
| **`OpaSwitch`** | `.opa-recess` track, `2px` `--opa-border-strong`                  | Border highlights `--opa-cobalt`  | Active track snaps to `--opa-cobalt`; square optical thumb translates (`120ms`)         | `disabled`: `opacity: 0.45`, `cursor-not-allowed`                                           |
| **`OpaTabs`**   | `--opa-bg-surface`, `2px` `--opa-border-strong`                   | Label snaps to `--opa-ink`        | Active tab inverts into `--opa-ink` w/ `--opa-on-ink` or `--opa-cobalt` focal bar       | `focus-visible`: `2px` `--opa-cobalt` outline                                               |

### Discrete Phase-Step Motion (`--opa-ease-kinetic`)

| Token             | Value                                         | Perceptual Behavior                                                                       |
| :---------------- | :-------------------------------------------- | :---------------------------------------------------------------------------------------- |
| `--opa-dur-snap`  | `120ms` with `cubic-bezier(0.22, 1, 0.36, 1)` | Tactile offset-shadow collapse on button press and parity switch flip (`.opa-transition`) |
| `--opa-dur-phase` | `240ms` with `cubic-bezier(0.22, 1, 0.36, 1)` | Optical phase shift, density slider stepping, and tab activation                          |
| `--opa-dur-plate` | `360ms` with `cubic-bezier(0.22, 1, 0.36, 1)` | Calm vertical plate settle (`.opa-phase-settle`) when switching exhibition works          |

All motion collapses to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every rendered foreground/background pair across gallery white, plaster surface, recessed calibration wells, soft tinted badges, and obsidian darkrooms is mathematically audited via the W3C relative luminance formula at or above **WCAG 2.1 AA (`>= 4.5:1`)**:

- **Optical Gallery Stark White (`:root`, Light Mode)**:
  - Primary obsidian ink `--opa-ink` (`#0c0d10`) on `--opa-bg` (`#ffffff`) = **`19.43:1`** (AAA); `--opa-on-ink` (`#ffffff`) on `--opa-ink` = **`19.43:1`** (AAA).
  - Muted graphite `--opa-ink-muted` (`#4b4e59`) on `--opa-bg` (`#ffffff`) = **`8.29:1`** (AAA), and even on the darkest light recess `--opa-bg-recess` (`#e6e7ec`) = **`6.71:1`** (AA+).
  - Vasarely Cobalt: `--opa-on-cobalt` (`#ffffff`) on `--opa-cobalt` (`#1240a8`) = **`9.03:1`** (AAA; **`11.81:1`** hover); `--opa-cobalt-text` (`#0f3794`) on `#ffffff` = **`10.53:1`** (AAA), and inside `--opa-cobalt-soft` badge over `--opa-bg-surface` = **`7.99:1`** (AAA).
  - Kinetic Vermilion: `--opa-on-vermilion` (`#ffffff`) on `--opa-vermilion` (`#c21c18`) = **`6.05:1`** (AA+; **`8.17:1`** hover); `--opa-vermilion-text` (`#ad1713`) on `#ffffff` = **`7.22:1`** (AAA), and inside `--opa-vermilion-soft` badge over `--opa-bg-surface` = **`5.49:1`** (AA+).
  - Parallax Emerald & Optical Gold: `--opa-on-emerald` (`#ffffff`) on `--opa-emerald` (`#0b6b50`) = **`6.50:1`** (**`6.21:1`** inside soft badge); `--opa-on-gold` (`#0c0d10`) on `--opa-gold` (`#f2c21a`) = **`11.57:1`** (AAA; **`9.55:1`** hover; **`5.84:1`** for `--opa-gold-text` inside `--opa-gold-soft`).
- **Optical Chamber Obsidian (`.dark`, Dark Mode)**:
  - Optical chalk `--opa-ink` (`#f7f7f9`) on `--opa-bg` (`#0c0d10`) = **`18.16:1`** (AAA); muted slate `--opa-ink-muted` (`#a4a8b5`) on the lightest dark elevation `--opa-bg-elevated` (`#1c1f28`) = **`6.93:1`** (AA+).
  - Dark Focal Accents: `--opa-on-cobalt` (`#060709`) on `--opa-cobalt` (`#73a9ff`) = **`8.49:1`** (AAA; **`6.86:1`** inside soft badge); `--opa-on-vermilion` (`#060709`) on `--opa-vermilion` (`#ff7a70`) = **`7.94:1`** (AAA; **`6.63:1`** inside soft badge); `--opa-on-emerald` (`#060709`) on `--opa-emerald` (`#52dfa8`) = **`11.98:1`** (AAA; **`8.36:1`** inside soft badge); `--opa-on-gold` (`#0c0d10`) on `--opa-gold` (`#f2c21a`) = **`11.57:1`** (AAA; **`7.67:1`** inside soft badge).
- **Light/Dark Polarity Luminance Separation**: Optical Gallery White `#ffffff` (`L = 1.000`) vs. Chamber Obsidian `#0c0d10` (`L = 0.004`) achieves an unmistakable **`0.996`** luminance separation.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** strobe, flash, or endlessly pulse high-contrast black-and-white stripes across full-screen containers — Op Art kinetic rigor relies on controlled mathematical geometry and user-driven phase controls, never vestibular-hostile strobing.
2. **DO NOT** place body copy directly over high-contrast checkerboards or moire interference lines — always mount prose, tables, and form controls on solid `--opa-bg-elevated` or `--opa-bg-surface` frames.
3. **DO NOT** round optical frames into pillowy `rounded-2xl` / `rounded-3xl` cards, apply translucent `backdrop-blur` glassmorphism, or use blurry gray drop shadows — enforce sharp `0px` corners (`--opa-radius-frame`) and hard geometric offset shadows (`--opa-shadow-frame`).
4. **DO NOT** place white text (`#ffffff`) on Optical Gold (`#f2c21a`) — gold slabs MUST strictly pair with `#0c0d10` (`--opa-on-gold`) to uphold **`11.57:1` AAA** legibility.
5. **DO NOT** blur `op-art-vasarely` into comic halftone dots (`pop-art-benday`) or giant diagonal concert numerals (`kinetic-swiss-poster`) — stay faithful to Vasarely unit-squares, Vega spherical deformation, Riley sine-wave moire, and surgical Cobalt/Vermilion focal squares.
6. **DO NOT** hardcode polarity-breaking raw hex colors inside interactive TSX scenes (`primitives.tsx` or `examples/*.tsx`); route every stroke, checker fill, and focal accent through `--opa-*` tokens so Gallery White and Chamber Obsidian invert flawlessly.
7. **DO NOT** omit `overflow-x-hidden` on scene roots, `min-w-0` on grid/flex columns, or `overflow-x-auto` on parameter tables — sharp offset shadows must never trigger horizontal scroll on `390px` viewports.
