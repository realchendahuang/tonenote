# DESIGN.md — Dyson Engineering & Clean-Room Aerodynamics System (Clean-Room Specification)

> Unofficial clean-room design system specification inspired by **Dyson's British industrial engineering aesthetic (`dyson.com`)**. Translates physical aerodynamic machinery, Colors-Materials-Finishes (CMF) precision, and clean-room laboratory instrumentation into a rigorous dual-polarity UI system: matte carbon and brushed nickel elevation planes (`#F2F3F5` / `#FFFFFF` / `#E5E7EB` Light Lab ↔ `#18191B` / `#202226` / `#2A2D33` Dark Chassis), high-contrast **Engineered Fuchsia-Magenta** (`#B0135B` Light AA / `#FF6EB0` Dark) and **Brushed Copper** (`#92491B` Light / `#E3945E` Dark) hardware accents, interactive cutaway cyclone and HEPA H13 particle diagrams, and dense tabular specification matrices. All live scenes operate within the fictional clean-room laboratory domain **AeroVortex Labs (气旋工程实验室 · aerovortex.example)** using open-source typography and zero Dyson trademarks or proprietary imagery.

---

## 1. Philosophy & Visual Thesis: Form Follows Airflow

Most consumer hardware interfaces drift into one of two tired extremes: sterile monochrome spec brochures devoid of tactile materiality, or flashy lifestyle banners that bury real mechanical metrics behind lifestyle gradients and vague marketing adjectives. **Dyson Engineering** resolves that divide through a strict British industrial design thesis: **strip away every cosmetic shroud until airflow, physics, and measured performance become the visual identity itself.**

Every token, diagram, and interactive control in this system directly reflects the physical architecture of precision electromechanical machinery:

1. **Matte Carbon & Brushed Nickel Clean-Room Planes**:
   - In Light mode (the default clean-room laboratory blueprint polarity), cool brushed nickel benches (`--dys-bg` `#F2F3F5`) support stark white technical specification sheets (`--dys-bg-card` `#FFFFFF`) and machined aluminum recessed channels (`--dys-bg-muted` `#E5E7EB`). Nothing is warm-cream or pastel; every neutral step reads like bead-blasted aluminum and optical laboratory glass.
   - In Dark mode (the anodized matte carbon hardware chassis polarity), deep matte carbon (`--dys-bg` `#18191B`) houses machined graphite instrument decks (`--dys-bg-card` `#202226`) and precision recessed dial wells (`--dys-bg-muted` `#2A2D33`). Avoiding pure `#000000` eliminates OLED edge halation while faithfully echoing matte polycarbonate and anodized graphite housings.
2. **CMF Accents as Physical Actuators (Fuchsia-Magenta & Brushed Copper)**:
   - On precision hardware, chromatic color is never arbitrary wallpaper—it marks human touchpoints, release catches, acoustic seal rings, and motor stators.
   - **Engineered Fuchsia-Magenta** (`--dys-primary`) serves as the unmistakable active actuator: calibrated to `#B0135B` in Light mode (`6.80:1` against `#FFFFFF`) and lifted to luminous `#FF6EB0` in Dark mode (`7.56:1` AAA against deep carbon ink `#180610`).
   - **Brushed Copper** (`--dys-copper`) serves as the secondary metallic edition and thermal/acoustic highlight: `#92491B` in Light (`6.58:1` with `#FFFFFF`) and `#E3945E` in Dark (`7.81:1` AAA with `#1A0E06`), mirroring copper-wound hyper-speed motor assemblies and special-edition anodized hardware trims.
   - **HEPA Laser Cyan** (`--dys-hepa`) isolates optical particle-counter telemetry (`0.1 µm` diffraction laser readings) cleanly from primary controls so operators distinguish live diagnostic data from interactive switches at a glance.
3. **Cutaway Engineering Storytelling Over Decorative Blobs**:
   - Rather than abstract floating mesh gradients or generic hero cards, interfaces foreground **interactive cutaway schematics** (`<DysonAirflowDiagram>`): transparent polycarbonate housing lines, animated laminar flow vectors (`.dys-airflow-stream`), concentric radial cyclone chambers, and sealed HEPA H13 pleated arrays that users can click directly to inspect airflow velocity (`m/s`), pressure drop (`Pa`), and capture efficiency (`99.97%`).
4. **Measurement-First Typography & Engineered Spec Matrices**:
   - Claims are proven with numbers, not slogans. Oversized geometric figures (`125,000 RPM`, `280 AW`, `61 dBA`, `0.1 µm`) anchored in rigid `1px` specification grids (`<DysonSpecMatrix>`) create unmistakable British industrial authority across both English and Simplified Chinese layouts.

---

## 2. Color & Surface Hierarchy (`tokens.css` Canonical Map)

Every color, surface plane, hardware CMF actuator, optical particle telemetry accent, border, elevation shadow, and motion parameter declared in `tokens.css` is mapped exhaustively below across Light (`:root`) and Dark (`.dark`) polarities.

| Semantic Role                    | Token (`tokens.css`)                                                                  | Light (`:root`)                               | Dark (`.dark`)                                | Aerodynamics & CMF Application Usage                                                    |
| :------------------------------- | :------------------------------------------------------------------------------------ | :-------------------------------------------- | :-------------------------------------------- | :-------------------------------------------------------------------------------------- |
| **Root Bench / Chassis Canvas**  | `--dys-bg` / `--dys-bg-canvas`                                                        | `#f2f3f5` / `#f2f3f5`                         | `#18191b` / `#18191b`                         | Primary brushed-nickel laboratory bench (L) and matte carbon chassis ground (D)         |
| **Subtle Inset & Rail Surface**  | `--dys-bg-subtle`                                                                     | `#e8eaee`                                     | `#121315`                                     | Recessed header strips, wind-tunnel telemetry tracks, and technical sidebars            |
| **Spec Sheet & Instrument Card** | `--dys-bg-card`                                                                       | `#ffffff`                                     | `#202226`                                     | Elevated specification cards, cutaway diagram frames, and lab console modules           |
| **Popover & Floating Inspector** | `--dys-bg-popover`                                                                    | `#ffffff`                                     | `#24272c`                                     | Stage callout drawers, telemetry popovers, and elevated modal surfaces                  |
| **Machined Well & Table Header** | `--dys-bg-muted`                                                                      | `#e5e7eb`                                     | `#2a2d33`                                     | Segmented Eco/Auto/Boost tracks, spec matrix headers, and skeleton bars                 |
| **Interactive Hover Surface**    | `--dys-bg-hover`                                                                      | `#dfe2e7`                                     | `#33373f`                                     | Table row hover state, ghost button hover wash, and unselected stage hover              |
| **Modal Backdrop Scrim**         | `--dys-scrim`                                                                         | `rgba(20, 21, 23, 0.48)`                      | `rgba(6, 7, 8, 0.72)`                         | Calibrated backdrop dimming isolating modal inspection dialogs                          |
| **Engineered Fuchsia Primary**   | `--dys-primary`                                                                       | `#b0135b`                                     | `#ff6eb0`                                     | Signature mechanical release CTA, active mode accent, and active cutaway stage          |
| **Fuchsia Hover & Active**       | `--dys-primary-hover` / `--dys-primary-active`                                        | `#910e4a` / `#750a3a`                         | `#ff8ac0` / `#f5539e`                         | Tactile mechanical press states maintaining `>= 6.17:1` contrast in both modes          |
| **Ink on Fuchsia Primary**       | `--dys-ink-on-primary`                                                                | `#ffffff`                                     | `#180610`                                     | High-contrast label and icon ink over `--dys-primary` (`6.80:1` L / `7.56:1` D)         |
| **Fuchsia Text & Soft Tag**      | `--dys-primary-ink` / `--dys-primary-soft` / `--dys-primary-border`                   | `#9e1051` / `#fce8f1` / `#efb6d0`             | `#ff85bd` / `#381628` / `#8a2c5b`             | Inline engineering callouts, Boost badges, and active filter chips (`>= 6.78:1`)        |
| **Brushed Copper CMF Action**    | `--dys-copper` / `--dys-copper-hover`                                                 | `#92491b` / `#783b14`                         | `#e3945e` / `#eca87a`                         | Secondary metallic CMF hardware button, stator accents, and thermal stage controls      |
| **Ink on Brushed Copper**        | `--dys-ink-on-copper`                                                                 | `#ffffff`                                     | `#1a0e06`                                     | Crisp label ink over copper actuators (`6.58:1` L / `7.81:1` D)                         |
| **Copper Text & Soft Badge**     | `--dys-copper-ink` / `--dys-copper-soft` / `--dys-copper-border`                      | `#854116` / `#fbf0e8` / `#e5c0a6`             | `#f0aa7b` / `#332014` / `#84502e`             | Edition labels, acoustic baffle highlights, and CMF spec pills (`>= 6.77:1`)            |
| **Matte Carbon Solid Action**    | `--dys-carbon` / `--dys-carbon-hover` / `--dys-ink-on-carbon`                         | `#18191b` / `#2a2d33` / `#f7f8fa`             | `#f2f3f5` / `#dcdfe5` / `#141517`             | Inverted high-authority engineering CTA (`16.56:1` L / `16.46:1` D AAA)                 |
| **Primary Content Ink**          | `--dys-ink`                                                                           | `#141517`                                     | `#f2f3f5`                                     | Display metrics (`125,000 RPM`), technical headings, and primary table data             |
| **Secondary Content Ink**        | `--dys-ink-secondary`                                                                 | `#373a40`                                     | `#cfd3da`                                     | Whitepaper technical paragraphs, acoustic summaries, and stage descriptions             |
| **Muted & Disabled Ink**         | `--dys-ink-muted` / `--dys-ink-disabled`                                              | `#50545d` / `#6f7480`                         | `#a4aab6` / `#757b87`                         | Spec matrix units, timestamps, axis labels (`>= 5.12:1` even on hover); disabled        |
| **Machined Hairlines & Input**   | `--dys-border` / `--dys-border-strong` / `--dys-input`                                | `#d5d9e0` / `#b6bcc7` / `#b6bcc7`             | `#32363e` / `#464b56` / `#464b56`             | `1px` crisp schematic rules, table cell dividers, and control outer edges               |
| **Keyboard Focus Ring**          | `--dys-ring`                                                                          | `#b0135b`                                     | `#ff6eb0`                                     | High-visibility Engineered Fuchsia keyboard focus halo paired with `--dys-shadow-focus` |
| **HEPA Optical Laser Telemetry** | `--dys-hepa` / `--dys-hepa-ink` / `--dys-hepa-soft` / `--dys-hepa-border`             | `#0b6b78` / `#095d68` / `#e6f6f8` / `#9fd9e0` | `#4fd9ea` / `#7ae6f3` / `#112e33` / `#256873` | PM0.1 laser diffraction indicators, airflow velocity paths, and HEPA H13 tags           |
| **Clean Air Success Status**     | `--dys-success` / `--dys-success-ink` / `--dys-success-soft` / `--dys-success-border` | `#0a6c4b` / `#085d40` / `#e7f7f0` / `#9fdec4` | `#4adea8` / `#7aeac0` / `#102e23` / `#236e53` | Optimal AQI status, passed acoustic ceiling checks, and verified seal badges            |
| **Thermal / Filter Warning**     | `--dys-warning` / `--dys-warning-ink` / `--dys-warning-soft` / `--dys-warning-border` | `#935008` / `#7f4306` / `#fef4e6` / `#f0ca93` | `#f5b851` / `#f9cf7e` / `#33250e` / `#7d591e` | Filter replacement notices, VOC spike advisories, and pressure-drop alerts              |
| **Fault & Destructive Action**   | `--dys-danger` / `--dys-danger-hover` / `--dys-ink-on-danger`                         | `#b81d2c` / `#991623` / `#ffffff`             | `#b81d2c` / `#cc2636` / `#ffffff`             | Thermal shutoff triggers, factory reset buttons, and invalid calibration actions        |
| **Fault Soft Alert Tokens**      | `--dys-danger-ink` / `--dys-danger-soft` / `--dys-danger-border`                      | `#a51927` / `#fdecef` / `#f0b4bc`             | `#ff8c97` / `#36161b` / `#8a2c38`             | Inline `role="alert"` serial validation banners and failed test run pills               |
| **Radii & Elevation Shadows**    | `--dys-radius-sm` / `--dys-radius-lg` / `--dys-shadow-card` / `--dys-shadow-panel`    | `4px` / `8px` / crisp bench lift              | `4px` / `8px` / anodized chassis ring         | Precision machined corner geometry and restrained depth stratification                  |
| **Motion & Airflow Timing**      | `--dys-dur-fast` / `--dys-dur-panel` / `--dys-dur-flow` / `--dys-ease-machined`       | `120ms` / `180ms` / `1400ms`                  | `120ms` / `180ms` / `1400ms`                  | Mechanical detent transitions, panel entrance, and laminar SVG dash flow                |

### Surface Stratification Protocol

1. **Bench → Sheet → Channel Discipline**: Never flatten the laboratory canvas and cards into an identical value. In Light mode, `--dys-bg` (`#F2F3F5`) frames `--dys-bg-card` (`#FFFFFF`) cards, while `--dys-bg-muted` (`#E5E7EB`) recesses segmented switches and matrix header bands. In Dark mode, `--dys-bg` (`#18191B`) anchors `--dys-bg-card` (`#202226`) instrument decks and `--dys-bg-muted` (`#2A2D33`) dial wells.
2. **Precision 1px Rules Over Thick Drop Shadows**: Industrial hardware panels meet along razor-crisp `1px solid var(--dys-border)` seams. Elevation tokens (`--dys-shadow-xs`, `--dys-shadow-card`) remain tightly constrained to prevent soft consumer-app blur from diluting mechanical crispness.
3. **10% Chromatic CMF Cap**: Across any screen, `--dys-primary` (Fuchsia-Magenta), `--dys-copper` (Brushed Copper), and `--dys-hepa` (Laser Cyan) collectively occupy at most 10–15% of visual area—making every active motor mode, release action, and airflow vector unmistakably legible.

---

## 3. Typography & CJK Discipline

British precision hardware typography achieves authority through clean geometric display shapes paired with hyper-legible tabular instrumentation readouts:

- **Industrial Display (`--dys-font-display`)**: `"Space Grotesk", "Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Space Grotesk's engineered geometric ink traps and crisp circular bowls evoke stamped aluminum model plates and exhibition wall titles while maintaining strong legibility for oversized RPM and micron numbers.
- **Specification & Lab UI Sans (`--dys-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Drives dense engineering spec matrices, lab engineer review logs, form labels, and multi-paragraph technical dossiers with neutral precision.
- **Instrumentation Monospace (`--dys-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`. Reserved for telemetry counters (`125,000 RPM`, `280 AW`, `61.4 dBA`), micron sizes (`0.1 µm`), pressure differentials (`-14.2 kPa`), serial identifiers (`AV-V15-8842-UK`), and spec indices (`SPEC-01`). Always pair with `.dys-tabular` (`font-variant-numeric: tabular-nums`).

| Typographic Role               | Font Stack           | Size / Weight           | Line Height | Tracking   | Clean-Room Interface Usage                                         |
| :----------------------------- | :------------------- | :---------------------- | :---------- | :--------- | :----------------------------------------------------------------- |
| **Hero Engineering Headline**  | `--dys-font-display` | `26px–36px` / `700`     | `1.12`      | `-0.03em`  | Showroom model titles, cutaway banner headings                     |
| **Oversized Telemetry Metric** | `--dys-font-display` | `24px–32px` / `700`     | `1.05`      | `-0.025em` | Live RPM, Airwatts, PM0.1 capture KPI tiles (`.dys-tabular`)       |
| **Instrument Deck Title**      | `--dys-font-display` | `16px–19px` / `600`     | `1.28`      | `-0.02em`  | `<DysonCard>` module titles, cutaway stage titles                  |
| **Technical Body & Dossier**   | `--dys-font-sans`    | `13.5px–14.5px` / `400` | `1.62`      | `0`        | Fluid dynamics whitepaper copy, engineer review comments           |
| **Control & Mode Label**       | `--dys-font-sans`    | `12px–13px` / `600`     | `1.35`      | `0.01em`   | Eco/Auto/Boost switches, CMF edition selectors, buttons            |
| **Spec Index & Unit Stamp**    | `--dys-font-mono`    | `10.5px–12px` / `600`   | `1.4`       | `0.08em`   | `SPEC-01`, `STAGE 03`, `HEPA H13`, uppercase technical stamps      |
| **Tabular Matrix Value**       | `--dys-font-mono`    | `12px–13px` / `500`     | `1.45`      | `0`        | Spec matrix cells, chamber logs, serial numbers, firmware versions |

### Bilingual CJK Typography Contract

1. **Breathable Line Leading for Technical Chinese**: Technical Chinese engineering copy (`径向多级气旋分离阵列`, `密闭式 HEPA H13 级微粒滤网`) requires `1.62`–`1.7` line-height in dossiers and alerts so high-stroke technical terminology remains effortless to scan alongside English physical units.
2. **Half-Width Spacing Around SI Units**: Always insert clean spaces between Simplified Chinese prose and Latin acronyms or physical units (for example, `每分钟 125,000 转数字马达`, `捕获 99.97% 小至 0.1 µm 微粒`, `夜间声学上限 44 dBA`). Never apply italic styles to CJK text.
3. **Zero Fallback to Serif Songti**: Both `--dys-font-display` and `--dys-font-sans` explicitly declare `"PingFang SC", "Noto Sans SC", "Hiragino Sans GB"` ahead of generic `sans-serif`, preserving modern geometric industrial parity across macOS, Linux, Windows, and mobile browsers.
4. **Compact Segmented Mode Labels**: Keep hardware control buttons and mode pills concise (`Eco 节能` / `Auto 自动` / `Boost 强效`) with `whitespace-nowrap` so segmented switch bars wrap or compress cleanly down to `390px` viewports.

---

## 4. Layout Rhythm, Geometry & 390px Safety

Clean-room hardware interfaces reflect precision CAD drawing plates: orthogonal grids, explicit index codes (`SPEC-01`, `STAGE 02`), disciplined `4px` base spacing, and compact machined radii.

1. **Machined Corner Radius Ladder**:
   - `--dys-radius-xs` (`2px`): Technical spec stamps, stage callout markers, micro status tags.
   - `--dys-radius-sm` (`4px`): Buttons, text inputs, mechanical segmented switches, table checkboxes.
   - `--dys-radius-md` (`6px`): Inline alert callouts, telemetry readout chips, filter buttons.
   - `--dys-radius-lg` (`8px`): Standard `<DysonCard>` instrument panels, spec matrices, auth cards.
   - `--dys-radius-xl` (`12px`): Primary cutaway airflow schematic viewport and showroom showcase frame.
   - `--dys-radius-pill` (`9999px`): Toggle switch tracks, rotor indicators, and circular particle badges.
2. **Showroom & Telemetry Console Cadence**:
   - **Header Strip**: Compact `52px` anodized top bar with `<AeroVortexMark>`, product code stamp (`AV-X15 PRO`), active CMF edition indicator, and crisp primary CTA.
   - **Cutaway Split**: Responsive 12-column desktop split (`grid-cols-1 lg:grid-cols-12`) pairing the interactive `<DysonAirflowDiagram>` cutaway chamber (7 columns) with live tabular RPM/Airwatts/dBA performance controls (5 columns).
   - **Engineered Spec Matrix**: Crisp `1px`-bordered specification grid separating metric labels (`--dys-ink-muted`), measured values (`--dys-ink` monospace `.dys-tabular`), and laboratory tolerance notes.
3. **390px & 540px Responsive Safety Rules**:
   - Every scene root enforces `min-h-full w-full overflow-x-hidden`.
   - Every flex/grid column holding technical metrics, SVG schematics, or serial codes sets `min-w-0` so wide strings never push past mobile margins.
   - `<DysonAirflowDiagram>` renders inside a responsive `viewBox="0 0 640 260"` SVG with `w-full h-auto` and clickable stage buttons wrapped in `grid-cols-2 sm:grid-cols-4`, ensuring effortless touch interaction at `390px`.
   - Every specification matrix, wind-tunnel run table, and firmware warranty table lives inside an explicit `overflow-x-auto` container with `whitespace-nowrap` tabular metric columns.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Clean-Room Primitives (`primitives.tsx`)

- **`AeroVortexMark`**: Clean-room geometric radial impeller emblem rendered exclusively with `--dys-carbon`, `--dys-primary`, and `--dys-copper` tokens (zero Dyson wordmarks or logos).
- **`DysonButton`**: Six precision hardware variants — `primary` (Engineered Fuchsia-Magenta), `copper` (Brushed Copper CMF), `carbon` (Matte Carbon inverted solid), `outline` (`1px` machined hairline), `ghost`, and `danger` — across `xs | sm | md | lg` sizes with `loading` (`<DysonSpinner>`), `disabled`, hover/active state feedback, and `.dys-focus` keyboard rings.
- **`DysonCard`**: `1px` `--dys-border` technical panel featuring an optional monospace `indexCode` corner stamp (`SPEC-01`) and subtle `--dys-shadow-card` lift.
- **`DysonAirflowDiagram`**: Signature interactive 4-stage cutaway SVG schematic (`01 Primary Intake` → `02 Radial Cyclone` → `03 Sealed HEPA H13` → `04 Acoustic Diffuser`). Clicking any stage updates the highlighted vector chamber, animated laminar flow path (`.dys-airflow-stream`), and tabular pressure/velocity readout.
- **`DysonSpecMatrix`**: Precision bilingual engineering table with `overflow-x-auto`, monospace `.dys-tabular` value column, and status tolerances.
- **`DysonSegmented`**, **`DysonBadge`**, **`DysonInput`**, **`DysonSwitch`**, **`DysonAlert`**, **`DysonSkeleton`**, and **`DysonSpinner`**: Complete accessible control kit supporting `aria-invalid`, `role="alert"`, `.dys-input-error`, and `.dys-skeleton`.

### Interactive Variant & State Matrix

| Component                     | Default State                                                            | Hover State                                               | Active / Focus-Visible                                                        | Disabled / Loading / Error                                                                |
| :---------------------------- | :----------------------------------------------------------------------- | :-------------------------------------------------------- | :---------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------- |
| **`DysonButton` (`primary`)** | `--dys-primary` fill, `--dys-ink-on-primary` ink, `4px` radius           | Shifts to `--dys-primary-hover` (`8.88:1` L / `9.00:1` D) | `--dys-primary-active` + `--dys-shadow-focus`                                 | `disabled`: `opacity-50`, `cursor-not-allowed`; `loading`: `aria-busy` + `<DysonSpinner>` |
| **`DysonButton` (`copper`)**  | `--dys-copper` fill, `--dys-ink-on-copper` ink (`6.58:1` L / `7.81:1` D) | Shifts to `--dys-copper-hover` (`8.63:1` L / `9.42:1` D)  | `.dys-focus` Engineered Fuchsia ring                                          | Brushed Copper edition actions & acoustic/thermal presets                                 |
| **`DysonButton` (`carbon`)**  | `--dys-carbon` fill, `--dys-ink-on-carbon` ink (`>= 16.46:1` AAA)        | Shifts to `--dys-carbon-hover` (`>= 12.99:1` AAA)         | `.dys-focus` ring                                                             | Primary dark hardware specification commits                                               |
| **`DysonButton` (`outline`)** | `--dys-bg-card`, `1px` `--dys-border-strong`, `--dys-ink`                | Washes cleanly into `--dys-bg-hover` (`>= 10.75:1`)       | `.dys-focus` ring + `--dys-ring` border                                       | Filter resets, diagram toggles, secondary triggers                                        |
| **`DysonButton` (`danger`)**  | `--dys-danger` fill, `--dys-ink-on-danger` (`#FFFFFF`, `6.46:1`)         | Shifts to `--dys-danger-hover` (`8.42:1` L / `5.39:1` D)  | `.dys-focus` ring                                                             | Calibration purge & thermal fault override                                                |
| **`DysonSegmented`**          | `--dys-bg-muted` track, `1px` `--dys-border`, `4px` radius               | Inactive detent highlights in `--dys-bg-hover`            | Selected detent lifts onto `--dys-bg-card` with `--dys-primary` indicator bar | Eco / Auto / Boost power mode selector                                                    |
| **`DysonInput`**              | `--dys-bg-card`, `1px` `--dys-input`, `--dys-ink`, `4px` radius          | Border tightens to `--dys-border-strong`                  | `--dys-ring` border + `--dys-shadow-focus`                                    | `.dys-input-error` (`--dys-danger` + `--dys-shadow-danger`) + `role="alert"`              |
| **`DysonAirflowDiagram`**     | Interactive cutaway chamber with `--dys-border` housing                  | Stage button highlights with `--dys-border-strong`        | Active chamber illuminates in `--dys-primary` / `--dys-hepa` / `--dys-copper` | Respects `prefers-reduced-motion` by halting `.dys-airflow-stream`                        |

### Motion Choreography

| Token / Keyframe                      | Timing & Curve                                                    | Role                                                                        |
| :------------------------------------ | :---------------------------------------------------------------- | :-------------------------------------------------------------------------- |
| `--dys-dur-fast` + `.dys-ctrl`        | `120ms` `--dys-ease-machined` (`cubic-bezier(0.2, 0.9, 0.25, 1)`) | Crisp mechanical button detents, mode switches, and hairline focus locks    |
| `--dys-dur-panel` + `dys-panel-in`    | `180ms` `--dys-ease-machined`                                     | Subtle `4px` vertical rise when revealing cutaway stage telemetry cards     |
| `--dys-dur-flow` + `dys-airflow-dash` | `1400ms` linear continuous loop                                   | Laminar airflow streamlines gliding through cutaway cyclone and HEPA stages |
| `dys-rotor-spin` / `dys-shimmer`      | `650ms` linear / `1500ms` ease-in-out                             | Precision motor-rotor loading spinner and sensor calibration skeleton bars  |

Under `@media (prefers-reduced-motion: reduce)`, `.dys-ctrl` transitions and every keyframe (`dys-airflow-dash`, `dys-rotor-spin`, `dys-panel-in`, `dys-shimmer`) immediately collapse to `0.01ms` and single-iteration static state so users sensitive to motion still see every highlighted airflow chamber clearly.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background pair across both Light (`:root`) and Dark (`.dark`) polarities—including hover fills, active presses, muted lab captions over hover rows, and soft semantic status pills—has been mathematically audited against WCAG 2.1 AA (`>= 4.5:1` for normal text) with wide safety headroom (minimum rendered ratio **`5.12:1`** across the entire system):

- **Engineered Fuchsia-Magenta Primary Verification**:
  - **Light Mode**: `--dys-ink-on-primary` (`#FFFFFF`) on `--dys-primary` (`#B0135B`) = **`6.80:1` (AA+)**; on `--dys-primary-hover` (`#910E4A`) = **`8.88:1` (AAA)**; on `--dys-primary-active` (`#750A3A`) = **`11.28:1` (AAA)**. Soft badge `--dys-primary-ink` (`#9E1051`) on `--dys-primary-soft` (`#FCE8F1`) = **`6.78:1`**, on `--dys-bg-card` (`#FFFFFF`) = **`7.93:1`**.
  - **Dark Mode**: `--dys-ink-on-primary` (`#180610`) on `--dys-primary` (`#FF6EB0`) = **`7.56:1` (AAA)**; on `--dys-primary-hover` (`#FF8AC0`) = **`9.00:1` (AAA)**; on `--dys-primary-active` (`#F5539E`) = **`6.17:1` (AA+)**. Soft badge `--dys-primary-ink` (`#FF85BD`) on `--dys-primary-soft` (`#381628`) = **`7.11:1`**, on `--dys-bg-card` (`#202226`) = **`7.09:1`**.
- **Brushed Copper & Matte Carbon Action Verification**:
  - **Light Copper**: `#FFFFFF` on `--dys-copper` (`#92491B`) = **`6.58:1`**, on `--dys-copper-hover` (`#783B14`) = **`8.63:1`**; `--dys-copper-ink` (`#854116`) on `--dys-copper-soft` (`#FBF0E8`) = **`6.77:1`**.
  - **Dark Copper**: `#1A0E06` on `--dys-copper` (`#E3945E`) = **`7.81:1` (AAA)**, on `--dys-copper-hover` (`#ECA87A`) = **`9.42:1` (AAA)**; `--dys-copper-ink` (`#F0AA7B`) on `--dys-copper-soft` (`#332014`) = **`7.91:1`**.
  - **Matte Carbon Solid**: Light `--dys-ink-on-carbon` (`#F7F8FA`) on `--dys-carbon` (`#18191B`) = **`16.56:1` (AAA)**; Dark `#141517` on `#F2F3F5` = **`16.46:1` (AAA)**.
- **Neutral Surface & Muted Ink Ladder Verification**:
  - **Light Mode**: `--dys-ink` (`#141517`) reaches **`18.27:1`** on `#FFFFFF` and **`16.46:1`** on `#F2F3F5`. `--dys-ink-muted` (`#50545D`) achieves **`7.59:1`** on `#FFFFFF`, **`6.83:1`** on `#F2F3F5`, **`6.13:1`** on `#E5E7EB`, and **`5.84:1`** even on `#DFE2E7` hovered surfaces.
  - **Dark Mode**: `--dys-ink` (`#F2F3F5`) reaches **`15.84:1`** on `#18191B` and **`14.35:1`** on `#202226`. `--dys-ink-muted` (`#A4AAB6`) achieves **`7.54:1`** on `#18191B`, **`6.83:1`** on `#202226`, **`5.92:1`** on `#2A2D33`, and **`5.12:1`** on `#33373F` hovered controls.
- **Optical Particle & Semantic Status Verification**:
  - **HEPA Laser Cyan**: Light `#095D68` on `#E6F6F8` = **`6.81:1`**; Dark `#7AE6F3` on `#112E33` = **`9.87:1`**.
  - **Clean Air Success**: Light `#085D40` on `#E7F7F0` = **`7.15:1`**; Dark `#7AEAC0` on `#102E23` = **`9.99:1`**.
  - **Warning Advisory**: Light `#7F4306` on `#FEF4E6` = **`7.13:1`**; Dark `#F9CF7E` on `#33250E` = **`10.10:1`**.
  - **Fault / Danger**: `#FFFFFF` on `--dys-danger` (`#B81D2C`) = **`6.46:1`** in both modes; hover `#991623` (L) = **`8.42:1`** and `#CC2636` (D) = **`5.39:1`**; soft badge **`6.65:1`** (L) / **`7.34:1`** (D).
- **Polarity Separation Verification**: Light clean-room bench (`#F2F3F5`, relative luminance `0.896`) vs Dark matte carbon chassis (`#18191B`, relative luminance `0.010`) produces a crisp `0.886` luminance separation.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** render white `#FFFFFF` text on Dark-mode luminous Engineered Fuchsia (`#FF6EB0`) or Anodized Copper (`#E3945E`) — both fail WCAG 2.1 AA dramatically (`2.75:1` / `2.49:1`). Always bind foreground labels strictly to `--dys-ink-on-primary` (`#180610`) and `--dys-ink-on-copper` (`#1A0E06`).
2. **NEVER** apply opacity utilities (`opacity-80`, `opacity-75`) onto colored badge text or muted engineering captions—dimming ink can silently drag contrast below `4.5:1`. Use the pre-audited ink tokens (`--dys-ink`, `--dys-ink-secondary`, `--dys-ink-muted`) directly at full opacity.
3. **NEVER** drown clean-room hardware layouts in neon cyberpunk glow, purple-pink mesh hero gradients, or playful rounded `28px` pill cards. Precision aerodynamics demands crisp `4px`–`8px` machined corners, `1px` `--dys-border` hairlines, and surgical CMF restraint.
4. **NEVER** omit `.dys-tabular` (`font-variant-numeric: tabular-nums`) on live RPM, Airwatts, PM0.1, or dBA gauges—proportional numerals wobble horizontally when users toggle Eco / Auto / Boost modes.
5. **NEVER** render a specification matrix, particle chamber test table, or firmware warranty table without an `overflow-x-auto` wrapper and `min-w-0` parent flex/grid guards; wide technical units must remain clean on `390px` viewports.
6. **NEVER** substitute stock lifestyle photos or official Dyson trademarks/wordmarks for clean-room cutaway schematics—keep all demonstrations strictly inside the fictional **AeroVortex Labs (aerovortex.example)** engineering domain.
7. **NEVER** ignore `@media (prefers-reduced-motion: reduce)` on SVG airflow loops (`.dys-airflow-stream`) or rotor spinners; continuous vector animation must halt instantly when vestibular comfort is requested.
