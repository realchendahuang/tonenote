# DESIGN.md — Maritime Nautical Chart (`maritime-nautical-chart`)

> Clean-room historical hydrographic design system rooted in **19th- and 20th-Century British Admiralty Sea Charts, Mercator Rhumb-Line Compass Roses, Tabular Depth Soundings, and Lighthouse Sector Pilotage Folios** — engineered for bilingual (`zh` / `en`) maritime atlases, oceanographic workspaces, coastal survey ledgers, navigation workbenches, and disciplined print-editorial publications.

---

## 1. Philosophy & Visual Thesis: Bathymetric Calm, Rhumb-Line Geometry & Admiralty Print Precision

Few printed instruments carry life-or-death responsibility with as much quiet elegance as an **Admiralty hydrographic sea chart**. For two centuries, naval hydrographers solved a relentless editorial challenge: how to display shifting coastal shoals, drying sandbanks, submerged reefs, deep-water fairways, lighthouse flash sectors, tidal stream vectors, and hundreds of exact depth soundings on one calm sheet that a navigator can read instantaneously in bright sea glare or under dim night-bridge illumination.

Their graphic solution remains timeless. Instead of heavy saturated blues that drown out text, printed sea charts reserve pale, breathable **bathymetric seafoam (`#F2F6F3`)** for navigable deep water, soft **sandbank buff (`#EDE6D1`)** for drying intertidal land, and whisper-quiet **5-fathom shoal tint (`#DCE9F0`)** for coastal depth contours. Against this calm paper plane, crisp **maritime navy copperplate ink (`#143A5C`)** draws coastlines, soundings, and concentric **rhumb-line compass roses**, while **lighthouse signal crimson (`#B02520`)** marks beacon sectors, magnetic north needles, and critical hazards.

**Maritime Nautical Chart (`maritime-nautical-chart`)** translates this print-hydrographic discipline into modern digital products without falling into glowing sci-fi sonar clichés. Every screen sits inside a calibrated **Admiralty neatline collar (`.nrt-neatline`)** bordered by alternating latitude-minute ticks (`.nrt-minute-collar`), tabular depth soundings (`14.6m · 50°04'18"N`), and pure-SVG compass bearings. When operations transition to the bridge at night, **Night Bridge Hydrographic Mode (`.dark`)** lowers canvas luminance to deep trench slate (`#0D1821` / `#142330`), lifting chart ink to luminous ivory (`#EBF3F7`), nocturnal chart cyan-blue (`#82C4FA`), and calm beacon coral (`#FF8078`) with zero eye-searing neon bloom.

### Maritime Nautical Chart vs. Sci-Fi Sonar HUD & Generic Blue SaaS (Mandatory Distinction)

| Dimension               | Maritime Nautical Chart (`maritime-nautical-chart`)                                                                                                                            | Generic Blue SaaS / Neon Sonar Radar (Forbidden Here)                                           |
| :---------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------- |
| **Emotional Register**  | **Admiralty survey composure, oceanic clarity, quiet cartographic authority**                                                                                                  | Aggressive military submarine radar, flashy neon sweep rings, generic corporate blue SaaS cards |
| **Color Hierarchy**     | **Bathymetric seafoam (`#f2f6f3`)**, **sandbank buff (`#ede6d1`)**, **maritime navy (`#143a5c`)**, and **lighthouse crimson (`#b02520`)**, shifting to `#0d1821` & `#82c4fa`   | Pitch-black `#000000` with blinding `#00ffaa` neon arcs or loud saturated ocean-blue gradients  |
| **Line & Symbol Craft** | **Pure-SVG rhumb compass roses (`NrtCompassRose`)**, **copperplate 1.5px strokes**, **dashed bathymetric contours**, and **alternating minute collars (`.nrt-minute-collar`)** | Thick cartoon waves, glossy `backdrop-blur-xl` floating cards, or spinning neon radar beams     |
| **Typographic Voice**   | **Copperplate italic serif (`Cormorant Garamond`)** for straits, bays, and chart titles paired with **tabular monospace (`JetBrains Mono`)** for soundings & light codes       | Uniform geometric sans with proportional numbers that misalign decimal sounding columns         |
| **Spatial Framing**     | **Calibrated Mercator neatline frames** with `2px` trimmed sheet corners (`--nrt-radius-chart`), graphic nautical-mile scale bars, and clear coordinate headers                | Pillowy `rounded-3xl` boxes and edge-to-edge unframed marketing banners                         |

### Non-Negotiable Admiralty Hydrographic Laws

1. **Bathymetric Restraint Preserves Sounding Clarity**: Water and shoal washes (`--nrt-bg`, `--nrt-bg-surface`, `--nrt-bg-sandbank`, `--nrt-bg-shoal`) stay low-chroma so dense tabular depth soundings (`8.4`, `14.6`, `22.5`) and lighthouse characteristics (`Fl(2) W 10s`) read immediately at a glance.
2. **Strict Navigational Color Semantics**: Maritime navy (`--nrt-navy`) governs fairways, primary actions, active tabs, and focus outlines; lighthouse crimson (`--nrt-signal`) marks light sectors, magnetic north needles, hazards, and validation errors; starboard kelp (`--nrt-kelp`) denotes verified safe clearances and published Notices to Mariners; sextant brass (`--nrt-brass`) marks tidal datums and archival editions.
3. **Rhumb-Line & Compass Honesty**: Compass roses declare concentric true-north outer rings (`000°–360°`) and magnetic-variation inner rings with smooth fluid-damped rotation (`--nrt-ease-compass`), never arbitrary spinning decorative graphics.
4. **Datum & Unit Transparency**: Every hydrographic plate and workbench states its vertical datum (`LAT` — Lowest Astronomical Tide, or `MLLW`), projection (`MERCATOR · WGS 84`), representative scale (`1:25,000`), and sounding unit (`METRES` or `FATHOMS`) in aligned tabular monospace (`.nrt-mono`).
5. **Daylight Chart Table & Night Bridge Readiness**: Light Mode (`:root`) emulates matte rag-paper Admiralty charts spread under daylight chartroom skylights; Dark Mode (`.dark`) adapts cleanly to night-watch bridge tables (`#0D1821`) with full WCAG 2.1 AA contrast across every pair.

---

## 2. Color & Surface Hierarchy (Dual-Polarity Token Table)

Both **Daylight Admiralty Seafoam Chart (`:root`, default Light Mode)** and **Night Bridge Hydrographic Plot (`.dark`)** map every bathymetric band, ink level, and navigational accent to mathematically verified **WCAG 2.1 AA (`>= 5.22:1`)** tokens matching `tokens.css` verbatim.

| Token                 | `:root` (Admiralty Light)                                                    | `.dark` (Night Bridge Dark)                                            | Hydrographic Material & Role                                                 |
| :-------------------- | :--------------------------------------------------------------------------- | :--------------------------------------------------------------------- | :--------------------------------------------------------------------------- |
| `--nrt-bg`            | `#f2f6f3` (Bathymetric Seafoam)                                              | `#0d1821` (Deep Trench Midnight Slate)                                 | Primary chart sheet canvas applied to `.nrt-root`                            |
| `--nrt-bg-surface`    | `#e6eee9` (Shallow Shelf Wash)                                               | `#142330` (Bridge Chart Table)                                         | Chart margins, pilotage filter bars, and folio table headers                 |
| `--nrt-bg-elevated`   | `#f9fcf9` (Chart Folio Cartouche)                                            | `#1c2f40` (Illuminated Plotted Plate)                                  | Elevated Admiralty neatline panels (`.nrt-neatline`) and cartouche drawers   |
| `--nrt-bg-sandbank`   | `#ede6d1` (Drying Sandbank Buff)                                             | `#23261d` (Nocturnal Shoal Buff)                                       | Intertidal sandbank & coastal headland elevation tint band                   |
| `--nrt-bg-shoal`      | `#dce9f0` (5-Fathom Contour Blue)                                            | `#122a3d` (Deep Bathymetric Channel)                                   | Shallow coastal contour wash and active tidal telemetry band                 |
| `--nrt-bg-recess`     | `#dde6e0` (Recessed Sounding Well)                                           | `#081118` (Compass Binnacle Pit)                                       | Recessed switch tracks, empty chart wells, and loader frames (`.nrt-recess`) |
| `--nrt-ink`           | `#102230` (Admiralty Copperplate Ink)                                        | `#ebf3f7` (Luminous Chart Ivory)                                       | Primary chart titles, channel names, and table cell values                   |
| `--nrt-ink-secondary` | `#274154` (Pilotage Note Ink)                                                | `#c3d6e2` (Pilotage Slate Chalk)                                       | Sailing directions, hydrographic remarks, and editorial paragraphs           |
| `--nrt-ink-muted`     | `#425b6b` (Sounding & Rhumb Ink)                                             | `#98b2c4` (Night Coordinate Silver)                                    | Lat/lon ticks, fathom units, and chart metadata (`>= 5.73:1` / `6.21:1`)     |
| `--nrt-on-ink`        | `#f9fcf9`                                                                    | `#0d1821`                                                              | Inverse foreground strictly paired with `--nrt-ink` action slabs             |
| `--nrt-border`        | `#bccbc3` (Fine Rhumb Meridian)                                              | `#284154` (Night Meridian Seam)                                        | Inner sounding-table rules, legend dividers, and subtle box edges            |
| `--nrt-border-strong` | `#5c7482` (Admiralty Neatline Collar)                                        | `#4d6e85` (Bridge Neatline Collar)                                     | Outer chart frames, minute collar ticks, and form input borders              |
| `--nrt-rhumb`         | `rgba(20, 58, 92, 0.14)`                                                     | `rgba(130, 196, 250, 0.12)`                                            | Faint Mercator rhumb coordinate mesh (`.nrt-rhumb-bg`)                       |
| `--nrt-accent`        | `#143a5c` (Maritime Navy Ink)                                                | `#82c4fa` (Nocturnal Chart Cyan-Blue)                                  | Canonical primary brand accent alias for system exporters                    |
| `--nrt-on-accent`     | `#f9fcf9`                                                                    | `#081118`                                                              | High-contrast foreground strictly paired with `--nrt-accent`                 |
| `--nrt-navy`          | `#143a5c` (Maritime Navy Ink)                                                | `#82c4fa` (Nocturnal Chart Cyan-Blue)                                  | Primary CTA fill, rhumb courses, active switches, and keyboard focus rings   |
| `--nrt-navy-hover`    | `#0d2942` (Deep Channel Navy)                                                | `#9ed2fc` (Bright Bridge Cyan)                                         | Hover/active fill for primary maritime actions (`14.38:1` Light)             |
| `--nrt-navy-text`     | `#143a5c` (AA Admiralty Navy Ink)                                            | `#99cffb` (AA Bridge Cyan Ink)                                         | AA-verified nautical links, depth readouts, and soft navy badges             |
| `--nrt-on-navy`       | `#f9fcf9`                                                                    | `#081118`                                                              | Foreground ink strictly paired with `--nrt-navy` button fills                |
| `--nrt-navy-soft`     | `rgba(20, 58, 92, 0.11)`                                                     | `rgba(130, 196, 250, 0.16)`                                            | Soft channel wash for active chart rows and coordinate badges                |
| `--nrt-signal`        | `#b02520` (Lighthouse Signal Crimson)                                        | `#ff8078` (Lighthouse Night Flare)                                     | Beacon light sectors, shoal danger alerts, and validation error outlines     |
| `--nrt-signal-hover`  | `#8c1b17`                                                                    | `#ff9a94`                                                              | Hover/active fill for signal-crimson controls                                |
| `--nrt-signal-text`   | `#961d18` (AA Lighthouse Crimson Ink)                                        | `#ff9993` (AA Night Flare Ink)                                         | AA-verified light codes (`Fl(2) W 10s`), `role="alert"`, and hazard badges   |
| `--nrt-on-signal`     | `#f9fcf9`                                                                    | `#0d1821`                                                              | Foreground ink strictly paired with `--nrt-signal` fills                     |
| `--nrt-signal-soft`   | `rgba(176, 37, 32, 0.11)`                                                    | `rgba(255, 128, 120, 0.16)`                                            | Translucent crimson wash for lighthouse warnings and error banners           |
| `--nrt-kelp`          | `#1d5c4c` (Starboard Buoy Kelp)                                              | `#6ad1b3` (Starboard Night Beacon)                                     | Safe-water fairway clearances and verified Notices to Mariners actions       |
| `--nrt-kelp-hover`    | `#14473a`                                                                    | `#87dec4`                                                              | Hover/active tone for starboard safe-water controls                          |
| `--nrt-kelp-text`     | `#184e40` (AA Starboard Kelp Ink)                                            | `#81dbc0` (AA Night Beacon Ink)                                        | AA-verified safe clearance notices and soft kelp badges                      |
| `--nrt-on-kelp`       | `#f9fcf9`                                                                    | `#081118`                                                              | Foreground ink strictly paired with `--nrt-kelp` fills                       |
| `--nrt-kelp-soft`     | `rgba(29, 92, 76, 0.11)`                                                     | `rgba(106, 209, 179, 0.16)`                                            | Soft safe-water tint for cleared fairway badges                              |
| `--nrt-brass`         | `#7d5616` (Sextant Brass Ochre)                                              | `#e8be6b` (Binnacle Lamp Brass)                                        | Tidal datum tags, historical survey notes, and instrument highlights         |
| `--nrt-brass-hover`   | `#61410e`                                                                    | `#f1ce86`                                                              | Hover/active tone for sextant brass controls                                 |
| `--nrt-brass-text`    | `#69460e` (AA Sextant Brass Ink)                                             | `#efcb81` (AA Binnacle Brass Ink)                                      | AA-verified tidal datum labels and archival survey notes                     |
| `--nrt-on-brass`      | `#f9fcf9`                                                                    | `#0d1821`                                                              | Foreground ink strictly paired with `--nrt-brass` fills                      |
| `--nrt-brass-soft`    | `rgba(125, 86, 22, 0.12)`                                                    | `rgba(232, 190, 107, 0.16)`                                            | Warm brass tint for tidal datum and sandbank tags                            |
| `--nrt-shadow-chart`  | `0 10px 24px -16px rgba(16, 34, 48, 0.24), 0 1px 3px rgba(16, 34, 48, 0.08)` | `0 14px 32px -16px rgba(0, 0, 0, 0.72), 0 2px 6px rgba(0, 0, 0, 0.45)` | Crisp paper chart-folio elevation without heavy drop blur                    |
| `--nrt-shadow-recess` | `inset 0 2px 6px rgba(16, 34, 48, 0.09)`                                     | `inset 0 2px 8px rgba(0, 0, 0, 0.56)`                                  | Shallow engraved inset well for `.nrt-recess` binnacle panels                |

---

## 3. Typography & CJK Discipline

Admiralty chart typography balances three classical editorial registers: **engraved copperplate serif (`Cormorant Garamond`)** for chart cartouches and italicized hydrographic names (_Northreach Sound_, _Gannet Shoal_), **neutral pilotage sans (`IBM Plex Sans`)** for sailing directions and UI controls, and **strictly tabular monospace (`JetBrains Mono`)** for depth soundings, bearings, coordinates, and lighthouse flash characteristics.

| Role                          | Token / Class                     | Scale & Leading           | Weight & Tracking                          | Hydrographic Usage                                                      |
| :---------------------------- | :-------------------------------- | :------------------------ | :----------------------------------------- | :---------------------------------------------------------------------- |
| **Admiralty Cartouche Serif** | `--nrt-font-serif` (`.nrt-serif`) | `24px–44px` / `1.06–1.18` | `600–700`, italic for seas & channels      | Chart titles, coastal headland names, italicized strait designations    |
| **Pilotage & Notice UI Sans** | `--nrt-font-sans`                 | `13px–15px` / `1.60–1.68` | `400–600`, `0`                             | Sailing directions, Notice to Mariners copy, filter labels, forms       |
| **Soundings & Bearing Mono**  | `--nrt-font-mono` (`.nrt-mono`)   | `10px–13px` / `1.40`      | `400–700`, `0.08em–0.14em`, `tabular-nums` | Depth soundings (`14.6m`), courses (`248°T`), light codes (`Fl(2) 10s`) |

### Exact Font Stacks (`tokens.css`)

- `--nrt-font-serif`: `"Cormorant Garamond", "Noto Serif SC", "PingFang SC", "Hiragino Sans GB", Georgia, serif`
- `--nrt-font-sans`: `"IBM Plex Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--nrt-font-mono`: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace`
- Fonts load strictly via `brand.json` Google Fonts URLs with `display=swap`; zero `@import` statements appear in `tokens.css` and zero binary font files are bundled.

### Bilingual (`zh` / `en`) Typesetting Rules

1. **CJK Hydrographic Titles**: Render Chinese sea-chart cartouches (e.g., `北岬海峡与浅滩等深水文图`) inside `.nrt-serif` at `leading-[1.24]` and `font-semibold` or `font-bold` so `Noto Serif SC` maintains open elegance beside italic Latin subtitles.
2. **Tabular Depth & Bearing Alignment**: Always wrap numeric depths (`14.6 m` / `8.0 fm`), tidal offsets (`+2.4 m LAT`), magnetic bearings (`248°T / 251°M`), and chart numbers (`BA 1842`) in `.nrt-mono` (`font-variant-numeric: tabular-nums`) so sounding ledgers never drift horizontally.
3. **Uppercase Collar Restraint**: Limit uppercase tracking (`0.12em–0.16em`) to short Latin chart metadata (`SOUNDINGS IN METRES · DATUM LAT`) and keep Chinese badges at relaxed `0.04em–0.08em` tracking.

---

## 4. Layout Rhythm, Geometry & 390px Mobile Safety

1. **Double-Ruled Admiralty Neatline (`.nrt-neatline`)**: Primary chart sheets use `1px` `--nrt-border-strong` frames, `2px` trimmed sheet corners (`--nrt-radius-chart: 2px`), and alternating `14px` `.nrt-minute-collar` latitude-tick header bands.
2. **Mercator Rhumb-Line Mesh (`.nrt-rhumb-bg`)**: Page shells apply a calm `52px × 52px` `--nrt-rhumb` hairline grid over `--nrt-bg`, giving workspaces clear hydrographic orientation without degrading copy contrast.
3. **Bathymetric Legend Strips (`.nrt-bathymetry-bar`)**: Horizontal depth strips transition seamlessly from drying sandbank buff (`--nrt-bg-sandbank`) across coastal seafoam (`--nrt-bg`) to 5-fathom contour blue (`--nrt-bg-shoal`).
4. **Asymmetric Chart Table Proportions**: Landing and pilotage workbench scenes compose on `7 / 5` desktop grids (`lg:grid-cols-12`) with `20px–24px` (`gap-5` / `gap-6`) gutters, keeping interactive sea charts and compass roses roomy beside tabular sounding panels.
5. **390px & 540px Mobile Safety Guarantees**:
   - Every scene root renders `<div className="nrt-root min-h-full w-full overflow-x-hidden">`.
   - Every flex and grid child specifies `min-w-0` so long coordinate strings (`50°04'18"N 005°42'36"W`) and bilingual headings wrap gracefully without widening the page.
   - Multi-column sounding and light-list tables wrap inside `<div className="overflow-x-auto">` with an explicit inner table minimum width (`min-w-[560px]`), confining horizontal scroll strictly inside the chart frame.
   - Toolbar clusters, folio tabs, and button bars use `flex-wrap` with `>= 34px–44px` tap targets for clean `390px` touch ergonomics.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **`NrtAdmiraltySeal`**: Clean-room Northreach Hydrographic Office emblem uniting an engraved admiralty anchor, cardinal compass cross, and crimson bearing pip.
- **`NrtIcon`**: Standardized `lucide-react` wrapper enforcing `--nrt-icon-stroke` (`1.5px`) copperplate drafting stroke across `xs` (`14px`), `sm` (`16px`), `md` (`18px`), and `lg` (`22px`) tiers.
- **`NrtCompassRose`**: Pure-SVG Admiralty rhumb-line compass rose featuring a graduated `000°–360°` true-north ring, inner magnetic variation circle (`3.2°W`), 16 rhumb lines, and an animated heading needle responding smoothly to live course changes.
- **`NrtSoundingScale`**: Alternating navy/ivory nautical-mile graphic scale bar paired with bathymetric depth swatch strip and datum indicator (`LAT` / `METRES` or `FATHOMS`).
- **`NrtSeaChartPlate`**: Six clean-room pure-SVG Admiralty hydrographic sea-chart plates (`strait-soundings`, `lighthouse-sector`, `sandbank-shoals`, `harbor-approach`, `tidal-stream-rose`, `night-bridge-plot`) supporting live rhumb-line rays, lighthouse crimson sector arcs, and dynamic tidal depth sounding numbers.
- **`NrtChartFrame`**: Signature Admiralty chart panel displaying chart number (`NHO-1842 · BA 417`), geographic coordinates, optional `.nrt-minute-collar` latitude strip, and bathymetric header band (`seafoam`, `sandbank`, `shoal`, or `surface`).
- **`NrtButton`**: Trimmed `2px` (`--nrt-radius-control`) pilotage control in six variants (`navy`, `ink`, `signal`, `kelp`, `brass`, `chart`), three sizes (`sm`, `md`, `lg`), and accessible `loading` state (`aria-busy="true"`).
- **`NrtInput`**: Precision coordinate/credential input with optional monospace prefix, `focus-visible` maritime navy outline, and `aria-invalid="true"` + `role="alert"` error messaging in `--nrt-signal-text`.
- **`NrtBadge`**: Crisp `2px` chart metadata stamp in six semantic tones (`navy`, `signal`, `kelp`, `brass`, `sandbank`, `chart`).
- **`NrtTabs`, `NrtSwitch` & `NrtLoader`**: Tabbed sea-zone selectors with `2px` bottom navy rules, recessed `.nrt-recess` toggle switches, and a `1700ms` lead-line sounding sweep progress bar (`.nrt-sounding-sweep`).

### Seven-State Interaction Matrix

| Component       | Default                                                         | Hover                                | Active / Focus-Visible                                                         | Disabled / Loading / Error                                                                        |
| :-------------- | :-------------------------------------------------------------- | :----------------------------------- | :----------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------ |
| **`NrtButton`** | `1px` `--nrt-border-strong`, `2px` trimmed sheet corner         | Shifts cleanly to `-hover` (`170ms`) | Subtle downward press; `2px` `--nrt-navy` outline (`2px` offset)               | `disabled`: `opacity: 0.45`, `cursor-not-allowed`; `loading`: `aria-busy="true"` + inline spinner |
| **`NrtInput`**  | `--nrt-bg-elevated`, `1px` `--nrt-border-strong`, recessed well | Border crispens                      | `2px solid var(--nrt-navy)` focus outline                                      | `error`: `--nrt-signal` border + `role="alert"` message in `--nrt-signal-text`                    |
| **`NrtSwitch`** | `.nrt-recess` binnacle track, `1px` `--nrt-border-strong`       | Border shifts to `--nrt-navy`        | Active track fills `--nrt-navy`; ivory vernier thumb glides smoothly (`320ms`) | `disabled`: `opacity: 0.45`, `cursor-not-allowed`                                                 |
| **`NrtTabs`**   | `--nrt-bg-surface`, `1px` `--nrt-border`                        | Label deepens to `--nrt-ink`         | Active tab lifts to `--nrt-bg-elevated` with `2px` `--nrt-navy` bottom rule    | `focus-visible`: `2px` `--nrt-navy` outline                                                       |

### Liquid-Damped Binnacle Compass Motion (`--nrt-ease-compass`)

| Token               | Value                                            | Navigational Behavior                                                              |
| :------------------ | :----------------------------------------------- | :--------------------------------------------------------------------------------- |
| `--nrt-dur-tick`    | `170ms` with `cubic-bezier(0.22, 0.92, 0.34, 1)` | Crisp degree-tick hover, button tone, and border focus updates (`.nrt-transition`) |
| `--nrt-dur-bearing` | `320ms` with `cubic-bezier(0.22, 0.92, 0.34, 1)` | Smooth compass-card heading rotation, folio tab changes, and toggle glides         |
| `--nrt-dur-chart`   | `460ms` with `cubic-bezier(0.22, 0.92, 0.34, 1)` | Calm Admiralty chart plate unroll reveal (`.nrt-chart-unroll`)                     |

Under `@media (prefers-reduced-motion: reduce)`, all transitions and animations (`.nrt-transition`, `.nrt-chart-unroll`, `.nrt-sounding-sweep`) drop to `0.01ms` so bridge officers see immediate static precision.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background pair across bathymetric seafoam sheets, drying sandbank buffs, 5-fathom shoal tints, recessed compass wells, alpha-composited status badges, and deep night-bridge plots is mathematically verified at or above **WCAG 2.1 AA (`>= 5.22:1`)**:

- **Daylight Admiralty Seafoam Chart (`:root`, Light Mode)**:
  - Primary copperplate ink `--nrt-ink` (`#102230`) on `--nrt-bg` (`#f2f6f3`) = **`14.88:1`** (AAA); secondary ink `--nrt-ink-secondary` (`#274154`) on `--nrt-bg` = **`9.77:1`** (AAA).
  - Muted sounding ink `--nrt-ink-muted` (`#425b6b`) on `--nrt-bg` (`#f2f6f3`) = **`6.55:1`** (AA+) and even over warm drying sandbank `--nrt-bg-sandbank` (`#ede6d1`) = **`5.73:1`** (AA+).
  - Maritime Navy Ink: `--nrt-on-navy` (`#f9fcf9`) on `--nrt-navy` (`#143a5c`) = **`11.36:1`** (`14.38:1` on `--nrt-navy-hover`); `--nrt-navy-text` (`#143a5c`) exceeds **`8.0:1`** across all light bathymetric tints.
  - Navigational Accents: `--nrt-on-signal` on `--nrt-signal` (`#b02520`) = **`6.49:1`** (`5.59:1` even for `--nrt-signal-text` inside `--nrt-signal-soft` over recessed wells); `--nrt-on-kelp` on `--nrt-kelp` (`#1d5c4c`) = **`7.56:1`**; `--nrt-on-brass` on `--nrt-brass` (`#7d5616`) = **`6.32:1`**.
- **Night Bridge Hydrographic Plot (`.dark`, Dark Mode)**:
  - Luminous chart ivory `--nrt-ink` (`#ebf3f7`) on `--nrt-bg` (`#0d1821`) = **`15.98:1`** (AAA).
  - Night coordinate ink `--nrt-ink-muted` (`#98b2c4`) on `--nrt-bg` (`#0d1821`) = **`8.12:1`** (AAA) and on `--nrt-bg-elevated` (`#1c2f40`) = **`6.21:1`** (AA+).
  - Night Accents: `--nrt-on-navy` (`#081118`) on `--nrt-navy` (`#82c4fa`) = **`10.17:1`**; `--nrt-on-signal` (`#0d1821`) on `--nrt-signal` (`#ff8078`) = **`7.36:1`** (`5.22:1` inside `--nrt-signal-soft` over elevated); `--nrt-on-kelp` on `--nrt-kelp` = **`10.31:1`**; `--nrt-on-brass` on `--nrt-brass` = **`10.27:1`**.
- **Light/Dark Luminance Separation**: Daylight seafoam `#f2f6f3` (`L = 0.913`) vs. night trench `#0d1821` (`L = 0.008`) yields an authoritative **`0.904`** luminance delta.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** turn Maritime Nautical Chart into a neon cyberpunk sonar radar — strictly ban pitch-black `#000000` backgrounds, glowing cyan/lime wireframe sweeps, or pulsing bloom shadows.
2. **DO NOT** wrap sea charts in pillowy `rounded-2xl` / `rounded-3xl` cards or translucent `backdrop-blur` glass — hydrographic folios are crisp opaque paper charts with `2px` trimmed corners (`--nrt-radius-chart`) and `1px` neatlines.
3. **DO NOT** paint heavy saturated ocean-blue backgrounds behind body copy — keep water surfaces in pale bathymetric seafoam (`--nrt-bg`) and subtle 5-fathom tint (`--nrt-bg-shoal`) so copperplate typography and soundings remain effortlessly legible.
4. **DO NOT** render depth soundings, bearings, coordinates, or light flash characteristics in proportional sans-serif — always apply `.nrt-mono` (`tabular-nums`) so decimals align cleanly across tables and chart plates.
5. **DO NOT** hardcode polarity-breaking raw hex values in interactive TSX scenes (`primitives.tsx` or `examples/*.tsx`); route every stroke, contour wash, and label through `--nrt-*` custom properties.
6. **DO NOT** omit `min-w-0` on flex/grid containers or `overflow-x-auto` on sounding ledgers — every chart screen must remain free of horizontal page scroll at `390px`.
7. **DO NOT** embed copyrighted third-party hydrographic tiles or official national hydrographic office seals — compose every sea chart clean-room via `NrtSeaChartPlate` under the fictional _Northreach Hydrographic Office (NHO-1842)_.
