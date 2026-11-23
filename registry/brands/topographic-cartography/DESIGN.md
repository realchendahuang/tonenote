# DESIGN.md — Topographic Cartography (`topographic-cartography`)

> Clean-room scientific cartographic design system rooted in **USGS 7.5-Minute Quadrangle Map Standards, the Swiss Federal Office of Topography (swisstopo) National Map Series, and Eduard Imhof's _Cartographic Relief Presentation_ (1965)** — engineered for bilingual (`zh` / `en`) geospatial atlases, alpine survey bureaus, environmental field ledgers, elevation workbenches, and disciplined print-editorial interfaces.

---

## 1. Philosophy & Visual Thesis: Hypsometric Clarity, Dual-Weight Contours & Scientific Print Precision

Classical topographic maps represent one of the highest achievements in information design. Confronted with the problem of rendering three-dimensional alpine terrain, river basins, timberlines, roads, and geodetic triangulation beacons onto a flat sheet of paper without visual chaos, nineteenth- and twentieth-century national survey offices — most notably the **U.S. Geological Survey (USGS)** and Switzerland's **swisstopo** under cartographer **Eduard Imhof** — forged a graphic language of extraordinary discipline. Rather than painting loud saturated patches across the landscape, Imhof taught that altitude must whisper: subtle **hypsometric tints** step gently from cool valley sage (`#e5ecdc`) upward to warm parchment ridges (`#f6f2e6`) and glacier-washed alpine troughs (`#dfe9f0`), leaving full contrast available for razor-fine **sepia contour lines**, crisp **alpine blue hydrography (`#1c5d8c`)**, and engraved charcoal-pine typography (`#182321`).

This movement translates printed quadrangle cartography into modern digital interfaces while refusing the clichés of neon sci-fi HUDs and generic flat SaaS dashboards. Every screen behaves like a calibrated survey sheet bound inside a **double-ruled neatline collar**, anchored by tabular latitude/longitude margin rulers (`46°32'18"N · 07°59'04"E`), representative fraction scale bars (`1:25,000`), and magnetic declination compass roses. When daylight field study shifts to nocturnal survey operations, the system transitions seamlessly into **Night-Survey Tactical Mode (`.dark`)** on deep geodetic slate (`#11181b` / `#182226`), where luminous hydrography cyan (`#6eb8e8`) and index contour amber (`#cfa870`) maintain effortless legibility without eye-searing neon glare.

### Topographic Cartography vs. Generic Map Apps & Sci-Fi HUDs (Mandatory Distinction)

| Dimension               | Topographic Cartography (`topographic-cartography`)                                                                                                                                       | Generic Dark GIS / Cyberpunk HUD (Forbidden Here)                                                         |
| :---------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------- |
| **Emotional Register**  | **Scientific print authority, alpine expedition calm, Swiss editorial rigor**                                                                                                             | Aggressive gaming radar, glowing hacker matrix, cluttered consumer pin maps                               |
| **Color Hierarchy**     | **Imhof hypsometric strata**: sage lowland (`#e5ecdc`) → warm parchment ridge (`#f6f2e6`) → alpine hydrography (`#1c5d8c`), or night tactical slate (`#11181b` / `#182226`)               | Pitch black `#000000` canvas flooded with neon lime `#00ff88`, hot magenta, or saturated rainbow heatmaps |
| **Line & Relief Craft** | **Pure-SVG dual-weight contours** (`20m` intermediate `--tpo-contour` + `100m` index `--tpo-contour-index`), hairline lat/lon graticules, and `1px` double-ruled map neatlines            | Blurry drop shadows, frosted glass cards (`backdrop-blur-xl`), or thick cartoon strokes                   |
| **Typographic Voice**   | **Copperplate serif (`Source Serif 4`)** for peaks, water bodies, and atlas plates paired with **tabular monospace (`JetBrains Mono`)** for DMS coordinates, scale ratios, and benchmarks | Uniform generic geometric sans with misaligned proportional numbers                                       |
| **Spatial Framing**     | **Map-sheet collar discipline**: coordinate tick rulers, graphic scale bars, corner registration marks, and `2px` trimmed-sheet corners (`--tpo-radius-plate`)                            | Pillowy `rounded-3xl` floating cards and edge-to-edge unframed banners                                    |

### Non-Negotiable Cartographic Laws

1. **Hypsometric Restraint Over Saturated Heatmaps**: Altitude bands (`--tpo-bg-lowland`, `--tpo-bg-surface`, `--tpo-bg`, `--tpo-bg-alpine`) differ by deliberate, low-chroma steps so contour engravings, hydrography streams, and tabular benchmark labels always command immediate figure-ground clarity.
2. **Dual-Weight Contour Hierarchy**: Never draw every elevation line at one thickness. Every fifth contour acts as a bold **index contour** (`--tpo-contour-index`, `1.4px–1.6px`) carrying an inline elevation numeral (`2,800m`, `3,000m`), while four finer **intermediate contours** (`--tpo-contour`, `0.85px–1.0px`) weave between them.
3. **Hydrography Owns Blue, Relief Owns Sepia, Benchmarks Own Beacon Red**: Color carries strict cartographic semantics — `--tpo-hydro` (`#1c5d8c` Light / `#6eb8e8` Dark) marks water features, primary actions, and keyboard focus; `--tpo-sepia` (`#7a5329` / `#d4aa6e`) marks terrain contours and elevation strata; `--tpo-pine` (`#2e5a3c` / `#7ec296`) marks woodland zones and verified survey states; `--tpo-beacon` (`#a83424` / `#f0806e`) marks trigonometric stations (`▲ 3,463 m`) and validation errors.
4. **Coordinate Collar & Scale Honesty**: Every major plate declares its quadrangle identifier (`QUAD 1249`), representative fraction (`1:25,000`), contour interval (`CI 20M`), and coordinate datum (`WGS 84` / `CH1903+`) in aligned tabular monospace so spatial context is never ambiguous.
5. **Dual-Polarity Field Readiness**: Light Mode (`:root`) reproduces cotton-rag lithographic survey sheets read outdoors in alpine sunlight; Dark Mode (`.dark`) serves night-survey operations inside field tents and observatory rooms (`#11181b` / `#182226`) with zero inverted polarity artifacts.

---

## 2. Color & Surface Hierarchy (Dual-Polarity Token Table)

Both **Daylight Topographic Sheet (`:root`, default Light Mode)** and **Night-Survey Tactical Relief Map (`.dark`)** pair strictly semantic surface tiers with mathematically verified **WCAG 2.1 AA (`>= 4.5:1`)** foreground inks across every elevation tint, button fill, hover state, and badge surface.

| Token                 | `:root` (Daylight Map Sheet)                                                 | `.dark` (Night-Survey Tactical)                                       | Cartographic Material & Role                                            |
| :-------------------- | :--------------------------------------------------------------------------- | :-------------------------------------------------------------------- | :---------------------------------------------------------------------- |
| `--tpo-bg`            | `#f6f2e6` (Warm Parchment Ridge)                                             | `#11181b` (Night Tactical Slate)                                      | Primary topographic sheet canvas (`.tpo-root`)                          |
| `--tpo-bg-surface`    | `#ece7d8` (Collar Legend Band)                                               | `#182226` (Survey Instrument Tray)                                    | Secondary legend bands, filter bars, and sheet margins                  |
| `--tpo-bg-elevated`   | `#fbf9f1` (Cotton Rag Plate)                                                 | `#202d32` (Elevated Night Chart)                                      | Elevated map frames, inset cartouches, and datum drawers                |
| `--tpo-bg-lowland`    | `#e5ecdc` (Hypsometric Sage Lowland)                                         | `#172521` (Night Valley Moss)                                         | Hypsometric valley tint (`0–600m`) and lowland status bands             |
| `--tpo-bg-recess`     | `#dfe5d4` (Survey Datum Well)                                                | `#0c1214` (Recessed Compass Pit)                                      | Recessed switch channels, empty states, and profile wells               |
| `--tpo-bg-alpine`     | `#dfe9f0` (Glacial Basin Wash)                                               | `#14232e` (Night Glacial Basin)                                       | High-altitude snowline & hydrography showcase backdrop                  |
| `--tpo-ink`           | `#182321` (Engraved Pine-Charcoal)                                           | `#edf0e8` (Luminous Parchment Ink)                                    | Primary map sheet headings, plate titles, and table cells               |
| `--tpo-ink-secondary` | `#2f3e3a` (Field-Note Ink)                                                   | `#c6cfc8` (Secondary Field Chalk)                                     | Survey descriptions, relief commentary, and body essays                 |
| `--tpo-ink-muted`     | `#4a5a54` (Coordinate Tick Ink)                                              | `#99a9a3` (Night Graticule Ink)                                       | DMS coordinates, contour intervals, and metadata (`>= 5.66:1`)          |
| `--tpo-on-ink`        | `#fbf9f1`                                                                    | `#11181b`                                                             | Inverse parchment/slate ink inside `--tpo-ink` CTA slabs                |
| `--tpo-border`        | `#c5bfa9` (Fine Graticule Rule)                                              | `#2c3d43` (Night Grid Seam)                                           | Inner hairline gridlines, row separators, and legend dividers           |
| `--tpo-border-strong` | `#6b6656` (Map Neatline Collar)                                              | `#536970` (Night Neatline Collar)                                     | Outer quadrangle frame rules, ruler ticks, and input edges              |
| `--tpo-contour`       | `#9a7d56` (20m Contour Sepia)                                                | `#8d7452` (Night Contour Ochre)                                       | Intermediate `20m` elevation contour stroke inside SVGs                 |
| `--tpo-contour-index` | `#664928` (100m Index Sepia)                                                 | `#cfa870` (Night Index Amber)                                         | Bold `100m` index contour stroke and inline altitude numerals           |
| `--tpo-graticule`     | `rgba(28, 93, 140, 0.14)`                                                    | `rgba(110, 184, 232, 0.11)`                                           | Subtle latitude/longitude coordinate grid overlay (`.tpo-graticule-bg`) |
| `--tpo-accent`        | `#1c5d8c` (Alpine Hydrography)                                               | `#6eb8e8` (Night Hydro Cyan)                                          | Canonical primary brand accent alias for system exports                 |
| `--tpo-on-accent`     | `#fbf9f1`                                                                    | `#0c1214`                                                             | High-contrast foreground strictly paired with `--tpo-accent`            |
| `--tpo-hydro`         | `#1c5d8c` (Alpine Blue Hydrography)                                          | `#6eb8e8` (Night Hydrography Blue)                                    | Rivers, glaciers, primary action buttons, and focus outlines            |
| `--tpo-hydro-hover`   | `#15496f` (Deep Glacial Hover)                                               | `#88c7ef` (Bright Cyan Hover)                                         | Hover/active state for hydrography primary actions                      |
| `--tpo-hydro-text`    | `#175079` (AA Hydrography Ink)                                               | `#83c4ee` (AA Night Hydro Ink)                                        | AA-verified blue river labels, links, and active tab text               |
| `--tpo-on-hydro`      | `#fbf9f1`                                                                    | `#0c1214`                                                             | Foreground ink strictly paired with `--tpo-hydro` fills                 |
| `--tpo-hydro-soft`    | `rgba(28, 93, 140, 0.11)`                                                    | `rgba(110, 184, 232, 0.16)`                                           | Soft hydrography tint for glacier/river badges and active cells         |
| `--tpo-sepia`         | `#7a5329` (Relief Sepia Fill)                                                | `#d4aa6e` (Night Relief Amber)                                        | Elevation index CTA fill and active terrain markers                     |
| `--tpo-sepia-hover`   | `#61401e`                                                                    | `#e0bc86`                                                             | Hover/active state for sepia relief buttons                             |
| `--tpo-sepia-text`    | `#6a461f` (AA Contour Ink)                                                   | `#e0b97e` (AA Night Amber Ink)                                        | AA-verified contour elevation callouts and datum tags                   |
| `--tpo-on-sepia`      | `#fbf9f1`                                                                    | `#11181b`                                                             | Foreground ink strictly paired with `--tpo-sepia` fills                 |
| `--tpo-sepia-soft`    | `rgba(122, 83, 41, 0.12)`                                                    | `rgba(212, 170, 110, 0.16)`                                           | Warm hypsometric badge wash on sheet surfaces                           |
| `--tpo-pine`          | `#2e5a3c` (USGS Woodland Pine)                                               | `#7ec296` (Night Survey Sage)                                         | Woodland vegetation zone fill and verified calibration actions          |
| `--tpo-pine-hover`    | `#22452d`                                                                    | `#96d1ab`                                                             | Hover/active state for woodland pine controls                           |
| `--tpo-pine-text`     | `#264d33` (AA Woodland Ink)                                                  | `#8fd0a6` (AA Night Sage Ink)                                         | AA-verified forest zone badges and verified survey notices              |
| `--tpo-on-pine`       | `#f6f2e6`                                                                    | `#0c1214`                                                             | Foreground ink strictly paired with `--tpo-pine` fills                  |
| `--tpo-pine-soft`     | `rgba(46, 90, 60, 0.12)`                                                     | `rgba(126, 194, 150, 0.16)`                                           | Subtle valley woodland tint for terrain tags                            |
| `--tpo-beacon`        | `#a83424` (Survey Beacon Red)                                                | `#f0806e` (Night Beacon Coral)                                        | Triangulation benchmark triangles (`▲`) and critical errors             |
| `--tpo-beacon-hover`  | `#87271a`                                                                    | `#f59788`                                                             | Hover/active state for beacon alert buttons                             |
| `--tpo-beacon-text`   | `#962c1e` (AA Beacon Ink)                                                    | `#f69686` (AA Night Coral Ink)                                        | AA-verified validation alerts (`role="alert"`) and hazard notes         |
| `--tpo-on-beacon`     | `#fbf9f1`                                                                    | `#11181b`                                                             | Foreground ink strictly paired with `--tpo-beacon` fills                |
| `--tpo-beacon-soft`   | `rgba(168, 52, 36, 0.11)`                                                    | `rgba(240, 128, 110, 0.16)`                                           | Tinted wash for triangulation warnings and error callouts               |
| `--tpo-shadow-sheet`  | `0 10px 24px -16px rgba(24, 35, 33, 0.24), 0 1px 3px rgba(24, 35, 33, 0.08)` | `0 14px 32px -16px rgba(0, 0, 0, 0.7), 0 2px 6px rgba(0, 0, 0, 0.42)` | Subtle lithographic paper plate elevation                               |
| `--tpo-shadow-recess` | `inset 0 2px 6px rgba(24, 35, 33, 0.09)`                                     | `inset 0 2px 8px rgba(0, 0, 0, 0.52)`                                 | Shallow engraved inset shadow for datum wells (`.tpo-recess`)           |

---

## 3. Typography & CJK Discipline

Topographic typography inherits the classic three-voice hierarchy established by Swiss and American national surveys: **engraved serif** for map-sheet titles and geographic features (traditionally italicized for hydrography such as _Rhône Glacier_ or _Aare Basin_), **clean editorial sans-serif** for dense legends and multi-paragraph field reports, and **tabular monospace** for coordinates, scale ratios, magnetic declination, and benchmark elevations.

| Role                         | Token / Class                     | Scale & Leading           | Weight & Tracking                          | Cartographic Usage                                                |
| :--------------------------- | :-------------------------------- | :------------------------ | :----------------------------------------- | :---------------------------------------------------------------- |
| **Cartographic Title Serif** | `--tpo-font-serif` (`.tpo-serif`) | `26px–46px` / `1.04–1.14` | `600–700`, `-0.015em`                      | Atlas banners, quadrangle names, italic river & peak captions     |
| **Survey Legend UI Sans**    | `--tpo-font-sans`                 | `13px–15px` / `1.60–1.68` | `400–600`, `0`                             | Field memos, terrain notes, filter labels, form explanations      |
| **Coordinate & Datum Mono**  | `--tpo-font-mono` (`.tpo-mono`)   | `10px–13px` / `1.40`      | `400–600`, `0.08em–0.14em`, `tabular-nums` | Lat/lon (`46°32'18"N`), RF (`1:25,000`), benchmarks (`▲ 3,463 m`) |

### Exact Font Stacks (`tokens.css`)

- `--tpo-font-serif`: `"Source Serif 4", "Noto Serif SC", "PingFang SC", "Hiragino Sans GB", Georgia, serif`
- `--tpo-font-sans`: `"IBM Plex Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--tpo-font-mono`: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace`
- All web fonts load through `brand.json` Google Fonts URLs with `display=swap`; zero CSS `@import` statements appear inside `tokens.css`, and zero local binary font assets are bundled.

### Bilingual (`zh` / `en`) Typesetting Rules

1. **CJK Serif Pairing**: When rendering Chinese mountain ranges or bureau titles (e.g., `阿尔卑斯冰斗主峰图幅`) inside `.tpo-serif`, apply `leading-[1.24]` rather than ultra-tight Latin display leading (`0.98`) so horizontal strokes and diacritics remain open and stately.
2. **Tabular Elevation Alignment**: Always pair `▲ 3,463 m`, `46°32'18"N 07°59'04"E`, and `CI 20m` with `.tpo-mono` (`font-variant-numeric: tabular-nums`) so multi-row benchmark tables align vertically down to the decimal point in both Chinese and English modes.
3. **Uppercase Restraint**: Apply `uppercase` and wide letter-spacing (`0.12em–0.16em`) only to short Latin datum collars (`QUAD 1249 · WGS 84`); keep Chinese labels at comfortable `0.04em–0.08em` tracking.

---

## 4. Layout Rhythm, Geometry & 390px Mobile Safety

1. **Double-Ruled Neatline Framing (`.tpo-neatline`)**: Major content surfaces adopt a crisp `1px` `--tpo-border-strong` border paired with `2px` trimmed-sheet corners (`--tpo-radius-plate: 2px`), an inner hairline collar divider (`--tpo-border`), and `.tpo-ruler-ticks` margin bands. This gives every screen unmistakable printed-quadrangle structure without heavy cartoon outlines.
2. **Coordinate Graticule Backdrop (`.tpo-graticule-bg`)**: Page shells and map chambers may layer a delicate `48px × 48px` `--tpo-graticule` crosshair mesh over `--tpo-bg`, echoing latitude/longitude meridians while staying faint enough never to impair body copy contrast.
3. **Hypsometric Legend Bands (`.tpo-hypsometric-bar`)**: Horizontal altitude gradient strips smoothly illustrate the progression from lowland sage (`--tpo-bg-lowland`) through parchment (`--tpo-bg`) to alpine glacial blue (`--tpo-bg-alpine`), grounding data visualizers in authentic Imhof color logic.
4. **Asymmetric Survey Proportions**: Primary landing and workbench layouts compose on `7 / 5` or `8 / 4` desktop grids (`lg:grid-cols-12`) with `20px–24px` (`gap-5` / `gap-6`) gutters, keeping interactive map plates generous while docking compact coordinate legends beside them.
5. **390px & 540px Mobile Safety**:
   - Every scene root renders `<div className="tpo-root min-h-full w-full overflow-x-hidden">`.
   - Every grid column and flex container child declares `min-w-0` so long coordinate strings (`46°32'18"N 07°59'04"E`) and bilingual headings wrap gracefully without expanding viewport width.
   - Multi-column benchmark ledgers wrap inside `<div className="overflow-x-auto">` with an explicit inner table minimum width (`min-w-[580px]`) so narrow phones scroll the ledger cleanly inside its neatline frame.
   - Touch controls (`TpoButton`, `TpoTabs`, `TpoSwitch`) maintain `>= 36px–44px` hit areas and `flex-wrap` toolbar groups so buttons never collide at `390px`.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **`TpoSurveyMark`**: Clean-room Meridian Topographic Bureau emblem uniting a cardinal compass rose, triangulation triangle, and crossed graticule hairlines.
- **`TpoIcon`**: Standardized `lucide-react` wrapper enforcing `1.5px` (`--tpo-icon-stroke`) copperplate engraving weight across `xs` (`14px`), `sm` (`16px`), `md` (`18px`), and `lg` (`22px`) tiers.
- **`TpoCompassRose`**: Crisp pure-SVG cardinal compass rose displaying true north (`N`), optional magnetic declination needle (`+3.4°E`), and graduated azimuth ring.
- **`TpoScaleBar`**: Alternating black/parchment graphic survey scale bar displaying representative fraction (`1:25,000`), metric intervals (`0`, `500m`, `1 km`), and datum tag.
- **`TpoContourPlate`**: Six clean-room scientific topographic map SVG plates (`alpine-massif`, `glacial-cirque`, `river-delta`, `col-traverse`, `ridge-profile`, `night-radar-quad`) supporting live contour interval density (`10m` / `20m` / `50m`), snowline altitude tinting, hydrography stream toggle, and graticule tick overlay.
- **`TpoMapFrame`**: Signature double-ruled quadrangle card displaying sheet code (`QUAD 1249`), coordinate header, optional `.tpo-ruler-ticks` top ruler, and hypsometric header band (`parchment`, `lowland`, `alpine`, or `surface`).
- **`TpoButton`**: Trimmed `2px` (`--tpo-radius-control`) cartographic action control in six variants (`hydro`, `ink`, `sepia`, `pine`, `beacon`, `sheet`), three sizes (`sm`, `md`, `lg`), and accessible `loading` state (`aria-busy="true"`).
- **`TpoInput`**: Precision coordinate/text input with optional mono datum prefix, `focus-visible` alpine hydrography ring, and accessible validation error banner (`aria-invalid="true"` + `role="alert"` in `--tpo-beacon-text`).
- **`TpoBadge`**: Crisp `2px` quadrangle metadata stamp in six semantic tones (`hydro`, `sepia`, `pine`, `beacon`, `lowland`, `sheet`).
- **`TpoTabs`, `TpoSwitch` & `TpoLoader`**: Tabbed quadrangle selectors with `2px` bottom hydrography benchmark ticks, recessed survey-layer toggle switches, and a slow `1600ms` calibrated sighting-rule loader (`.tpo-survey-sweep`).

### Seven-State Interaction Matrix

| Component       | Default                                                             | Hover                              | Active / Focus-Visible                                                           | Disabled / Loading / Error                                                                        |
| :-------------- | :------------------------------------------------------------------ | :--------------------------------- | :------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------ |
| **`TpoButton`** | `1px` `--tpo-border-strong`, `2px` trimmed sheet corner             | Deepens to `-hover` tone (`160ms`) | Subtle downward press; `2px` `--tpo-hydro` outline (`2px` offset)                | `disabled`: `opacity: 0.45`, `cursor-not-allowed`; `loading`: `aria-busy="true"` + inline spinner |
| **`TpoInput`**  | `--tpo-bg-elevated`, `1px` `--tpo-border-strong`, subtle inset well | Border crispens                    | `2px solid var(--tpo-hydro)` focus ring                                          | `error`: `--tpo-beacon` border + `role="alert"` message in `--tpo-beacon-text`                    |
| **`TpoSwitch`** | `.tpo-recess` track, `1px` `--tpo-border-strong`                    | Border shifts to `--tpo-hydro`     | Active track fills `--tpo-hydro`; brass/parchment vernier thumb glides (`280ms`) | `disabled`: `opacity: 0.45`, `cursor-not-allowed`                                                 |
| **`TpoTabs`**   | `--tpo-bg-surface`, `1px` `--tpo-border`                            | Text sharpens to `--tpo-ink`       | Active tab lifts to `--tpo-bg-elevated` with `2px` `--tpo-hydro` benchmark rule  | `focus-visible`: `2px` `--tpo-hydro` outline                                                      |

### Calibrated Sighting-Compass Motion (`--tpo-ease-survey`)

| Token              | Value                                         | Cartographic Behavior                                                                |
| :----------------- | :-------------------------------------------- | :----------------------------------------------------------------------------------- |
| `--tpo-dur-tick`   | `160ms` with `cubic-bezier(0.22, 1, 0.36, 1)` | Crisp coordinate tick, button tone, and border focus transitions (`.tpo-transition`) |
| `--tpo-dur-plate`  | `280ms` with `cubic-bezier(0.22, 1, 0.36, 1)` | Quadrangle tab switching, compass needle settling, and layer switch glide            |
| `--tpo-dur-relief` | `440ms` with `cubic-bezier(0.22, 1, 0.36, 1)` | Measured map-plate reveal (`.tpo-plate-reveal`) and snowline relief transitions      |

All animations and transitions collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)` so motion-sensitive surveyors experience instant, stable updates.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every rendered foreground/background combination — across parchment ridges, lowland sage bands, recessed datum wells, alpine glacier basins, tinted badges, and dark night-survey tactical plates — is mathematically verified at or above **WCAG 2.1 AA (`>= 4.5:1`)** for normal text and UI controls:

- **Daylight Topographic Sheet (`:root`, Light Mode)**:
  - Primary ink `--tpo-ink` (`#182321`) on `--tpo-bg` (`#f6f2e6`) = **`14.42:1`** (AAA); on `--tpo-bg-lowland` (`#e5ecdc`) = **`13.34:1`** (AAA); on `--tpo-bg-surface` (`#ece7d8`) = **`13.06:1`** (AAA).
  - Secondary ink `--tpo-ink-secondary` (`#2f3e3a`) on `--tpo-bg` (`#f6f2e6`) = **`10.03:1`** (AAA).
  - Muted coordinate ink `--tpo-ink-muted` (`#4a5a54`) on `--tpo-bg` (`#f6f2e6`) = **`6.51:1`** (AA+); on `--tpo-bg-lowland` (`#e5ecdc`) = **`6.03:1`**; even on the darkest light recess `--tpo-bg-recess` (`#dfe5d4`) = **`5.66:1`** (AA+).
  - Alpine Blue Hydrography: `--tpo-on-hydro` (`#fbf9f1`) on `--tpo-hydro` (`#1c5d8c`) = **`6.65:1`** (`9.00:1` on `--tpo-hydro-hover`); `--tpo-hydro-text` (`#175079`) on `--tpo-bg` = **`7.63:1`** and on `--tpo-bg-alpine` (`#dfe9f0`) = **`6.93:1`** (`5.91:1` inside `--tpo-hydro-soft` badge wash).
  - Contour Sepia, Woodland Pine & Beacon Red: `--tpo-on-sepia` on `--tpo-sepia` = **`6.43:1`**; `--tpo-on-pine` on `--tpo-pine` = **`7.10:1`** (`7.92:1` for `--tpo-pine-text` on sage lowland); `--tpo-on-beacon` on `--tpo-beacon` = **`6.26:1`** (`7.01:1` for `--tpo-beacon-text` on parchment).
- **Night-Survey Tactical Relief Map (`.dark`, Dark Mode)**:
  - Luminous ink `--tpo-ink` (`#edf0e8`) on `--tpo-bg` (`#11181b`) = **`15.58:1`** (AAA); on `--tpo-bg-surface` (`#182226`) = **`14.07:1`** (AAA); on `--tpo-bg-elevated` (`#202d32`) = **`12.29:1`** (AAA).
  - Muted graticule ink `--tpo-ink-muted` (`#99a9a3`) on `--tpo-bg` (`#11181b`) = **`7.31:1`** (AAA); on `--tpo-bg-surface` (`#182226`) = **`6.61:1`**; on `--tpo-bg-elevated` (`#202d32`) = **`5.77:1`** (AA+).
  - Night Accents: `--tpo-on-hydro` (`#0c1214`) on `--tpo-hydro` (`#6eb8e8`) = **`8.71:1`** (`10.31:1` hover); `--tpo-hydro-text` (`#83c4ee`) on elevated = **`7.48:1`** (`5.46:1` inside `--tpo-hydro-soft` badge); `--tpo-on-sepia` on `--tpo-sepia` = **`8.35:1`**; `--tpo-on-pine` on `--tpo-pine` = **`9.03:1`**; `--tpo-on-beacon` on `--tpo-beacon` = **`6.85:1`** (`5.06:1` inside `--tpo-beacon-soft` badge).
- **Light/Dark Luminance Separation**: Light parchment canvas `#f6f2e6` (`L = 0.891`) vs. dark night-survey canvas `#11181b` (`L = 0.009`) achieves an unambiguous `0.882` polarity separation.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** turn Topographic Cartography into a neon cyberpunk radar HUD — strictly forbid `#000000` voids, glowing `#00ff88` wireframe grids, bloom `drop-shadow` glows, or flashing sonar pings.
2. **DO NOT** use pillowy SaaS cards (`rounded-2xl`, `rounded-3xl`) or translucent glassmorphism (`backdrop-blur`) — survey plates are opaque cotton-rag lithographs with crisp `2px` trimmed edges (`--tpo-radius-plate`) and clean `1px` neatlines.
3. **DO NOT** flatten altitude hierarchy by painting loud rainbow heatmaps over UI surfaces — always step subtly through Imhof's sage lowland (`--tpo-bg-lowland`), warm parchment (`--tpo-bg`), and pale glacier blue (`--tpo-bg-alpine`).
4. **DO NOT** set proportional sans-serif text for lat/lon coordinates, contour elevations, or representative fractions — always enforce `.tpo-mono` (`tabular-nums`) so geodetic tables never jitter horizontally.
5. **DO NOT** use intermediate sepia contour color (`--tpo-contour`, `#9a7d56`) for small body copy in Light Mode; use `--tpo-sepia-text` (`#6a461f`) or `--tpo-contour-index` (`#664928`) to guarantee `>= 4.5:1` contrast.
6. **DO NOT** hardcode polarity-breaking raw hex values in interactive TSX scenes (`primitives.tsx` or `examples/*.tsx`); route every surface, stroke, and label through `--tpo-*` tokens so Light and Night-Survey Dark swap seamlessly.
7. **DO NOT** omit `min-w-0` on coordinate columns or `overflow-x-auto` on benchmark tables, and **DO NOT** reference copyrighted third-party map tiles or official agency seals — compose every plate clean-room via `TpoContourPlate` under the fictional _Meridian Topographic Bureau (MTB-47)_.
