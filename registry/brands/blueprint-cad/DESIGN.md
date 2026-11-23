# DESIGN.md — Architectural Blueprint CAD (`blueprint-cad`)

> Clean-room architectural drafting & CAD design system rooted in **19th-century Prussian blue cyanotype blueprints, mid-century diazo white-print vellum sheets, ISO 128 technical lineweights, and vector CAD floorplan drafting** — built for bilingual (`zh` / `en`) structural specification plates, drawing registries, and multi-layer architectural inspection consoles.

---

## 1. Aesthetic Doctrine: Orthogonal Instrument Discipline

Architectural Blueprint CAD treats every screen as a **precision-plotted A1 engineering sheet** laid flat on a drafting table. Visual hierarchy is never achieved through soft shadows, glass blurs, or decorative gradients. Instead, authority comes from **orthogonal hairline borders**, a **pure-CSS dual-scale coordinate drafting grid (`20px` fine / `100px` major)**, **corner registration crosshairs**, **dashed dimension lines with 30° CAD arrowheads (`1240 mm`)**, and a **structured bottom-right engineering Title Block (`SCALE 1:50 · REV C`)**.

### Four Non-Negotiable Drafting Laws

1. **Pure-CSS Dual-Scale Coordinate Grid (`20px` / `100px`)**: Every sheet background (`.bpt-root`, `.bpt-grid`) renders four stacked CSS linear gradients — `20px` minor drafting subdivisions (`--bpt-grid-minor`) nested cleanly inside `100px` major structural axes (`--bpt-grid-major`). Dense inspection plates (`.bpt-grid-dense`) step down to `10px` / `50px` without a single raster image.
2. **True Dual-Medium Color Physics (Cyanotype Dark × Diazo White-Print Light)**:
   - **Dark Mode (Default — Prussian Cyanotype)**: Deep ferric ferrocyanide blue (`#0a2540` canvas, `#0d3b66` drafting bay, `#071c32` deep viewport) crossed by chalk-white hairlines (`#f4f9ff`) and luminous cyan vector dimensions (`#5ce1ff`).
   - **Light Mode (Diazo White-Print Vellum)**: Cool architectural diazo paper (`#edf4fc` canvas, `#e1ecf8` vellum panel) inked in crisp Prussian blue (`#0a2540` / `#0d3b66`) with cobalt dimension lines (`#0a4b82`) and redline pencil markups (`#c62828`).
3. **Corner Registration Crosshairs & Coordinate Margins**: Primary blueprint sheets (`<BlueprintSheetFrame>`) carry 4 corner registration crosshairs (`.bpt-crosshair`) and coordinate reference strips (`A · B · C · D` along the horizontal rail, `1 · 2 · 3 · 4` along the vertical rail) so users orient spatially like reading a folded construction plate.
4. **Structured Engineering Title Block & Dimensioning Standards**: Every plate anchors its metadata in a bottom-right hairline table (`<BlueprintTitleBlock>`) listing Firm (_Vektor Drafting Atelier_), Project, Sheet Code (`A-101`), Scale (`1:50`), Revision (`REV C`), and Drafter Stamp, while key spatial spans are articulated with `<BlueprintDimensionLine>` (`1240 mm`, `6400 mm`, `±2.0 mm`).

---

## 2. Dual-Medium Color & WCAG AA Contrast Architecture

Every ink, muted annotation, CAD accent, tolerance badge, and redline alert token is mathematically calibrated to exceed **>= 4.5:1 WCAG AA contrast** across both Cyanotype Dark and Diazo Light surfaces.

| Token                 | `.dark` (Prussian Cyanotype)          | `:root` (Diazo White-Print)           | Minimum Contrast  | Engineering Role                                  |
| :-------------------- | :------------------------------------ | :------------------------------------ | :---------------- | :------------------------------------------------ |
| `--bpt-bg`            | `#0a2540` (Deep Cyanotype)            | `#edf4fc` (Diazo Paper)               | Base Canvas       | Primary drafting plate & coordinate grid          |
| `--bpt-bg-surface`    | `#0d3b66` (Prussian Bay)              | `#e1ecf8` (Drafting Vellum)           | Surface Layer     | Schedule tables, layer controls & spec cards      |
| `--bpt-bg-elevated`   | `#12487a` (Backlit Panel)             | `#f8fbff` (Bright Title Card)         | Elevated Layer    | Active callout inspector & Title Block cells      |
| `--bpt-bg-plate`      | `#071c32` (Deep Plate)                | `#f5f9fe` (Viewport Vellum)           | SVG Plate         | Architectural floorplan & elevation canvas        |
| `--bpt-ink`           | `#f4f9ff` (Chalk White)               | `#0a2540` (Prussian Ink)              | `>= 8.8:1` (AAA)  | Sheet headlines, structural titles & wall strokes |
| `--bpt-ink-secondary` | `#cfe4fa` (Soft Chalk)                | `#183d63` (Technical Pen)             | `>= 7.2:1` (AAA)  | Engineering notes, callout specs & descriptions   |
| `--bpt-ink-muted`     | `#9ec4e8` (Axis Chalk)                | `#33587d` (Slate Prussian)            | `>= 5.1:1` (AA+)  | Grid coordinates, scale labels & table headers    |
| `--bpt-cyan-text`     | `#7ee8ff` (Vector Cyan)               | `#0a4b82` (Diazo Cobalt)              | `>= 6.6:1` (AA+)  | Active dimensions (`1240 mm`), links & tabs       |
| `--bpt-cyan-fill`     | `#5ce1ff` (`--bpt-on-cyan` `#071c32`) | `#0d3b66` (`--bpt-on-cyan` `#f4f9ff`) | `>= 10.8:1` (AAA) | Primary drafting CTA & active tab fills           |
| `--bpt-amber-text`    | `#ffe08a` (Tolerance Yellow)          | `#7d4900` (Diazo Ochre)               | `>= 6.2:1` (AA+)  | MEP conduit indicators & revision highlights      |
| `--bpt-redline-text`  | `#ffb3b3` (Light Redline)             | `#9e1b1b` (Redline Pencil)            | `>= 5.5:1` (AA+)  | Validation `role="alert"` & structural hold notes |

### Architectural SVG Layer Pen Tokens

The interactive floorplan and section elevation component (`<BlueprintFloorplanSvg>`) reads semantic CSS custom properties directly inside SVG strokes and fills so switching between Prussian Cyanotype and Diazo White-Print re-inks every CAD layer cleanly:

- `--bpt-svg-wall` & `--bpt-svg-wall-fill`: `0.50mm` structural concrete walls and columns.
- `--bpt-svg-axis`: `0.18mm` dash-dot structural column grid axes (`A–D`, `1–3`).
- `--bpt-svg-dim`: `0.25mm` dashed CAD dimension lines (`1240 mm`, `6400 mm`) with 30° arrows.
- `--bpt-svg-mep`: `0.35mm` electrical lighting busways and HVAC supply plenum ducts.
- `--bpt-svg-furn`: `0.20mm` interior drafting benches, stair treads, and studio cabinetry.
- `--bpt-svg-callout`: `0.35mm` interactive structural callout bubbles (`D-01`..`D-05`).

---

## 3. Typography Stack: Architectural Lettering × Tabular Coordinates

- **Display Sans (`--bpt-font-display`)**: `"Space Grotesk", "Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — crisp geometric letterforms inspired by technical Leroy lettering guides and DIN architectural stencils, paired cleanly with modern sans-serif CJK typography.
- **UI Specification Sans (`--bpt-font-ui`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — optimizes dense bilingual schedule tables, tolerance paragraphs, and form validation copy.
- **Coordinate & Dimension Monospace (`--bpt-font-mono`)**: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace` with `font-variant-numeric: tabular-nums` — locks alignment across sheet numbers (`A-101`, `S-204`), dimensions (`1240 mm`), elevations (`+03.600`), scales (`SCALE 1:50`), and license stamps (`VKT-PE-056`).

---

## 4. `1.4px` Rapidograph Iconography & Interactive CAD Plates

- **Icon Calibration (`BlueprintIcon`)**: All `lucide-react` glyphs are tuned to `--bpt-icon-stroke` (`1.4px`, stepping from `1.5px` at `14px` to `1.3px` at `22px`) to echo `0.35mm` technical drawing pens without clashing against `1px` coordinate borders.
- **Interactive Architectural SVG (`BlueprintFloorplanSvg`)**: Renders a complete multi-layer architectural drawing of _Pavilion K-04 Studio_ in both **Floorplan (`+03.600`)** and **Section Elevation (`SECTION A–A`)** projections, supporting live layer isolation, metric/imperial unit conversion (`mm` / `in`), and clickable callout inspection (`D-01`..`D-05`).

---

## 5. Pen-Plotter Motion & Anti-Slop Redlines

| Token             | Value                                  | Purpose                                                  |
| :---------------- | :------------------------------------- | :------------------------------------------------------- |
| `--bpt-dur-snap`  | `100ms cubic-bezier(0.2, 0.9, 0.2, 1)` | Button presses, tab detents, checkbox & switch snaps     |
| `--bpt-dur-layer` | `180ms cubic-bezier(0.2, 0.9, 0.2, 1)` | CAD layer visibility toggles & callout focus transitions |
| `--bpt-dur-plot`  | `280ms cubic-bezier(0.2, 0.9, 0.2, 1)` | Blueprint sheet panel arrival (`translateY(4px → 0)`)    |
| `--bpt-dur-trace` | `420ms cubic-bezier(0.2, 0.9, 0.2, 1)` | Plotter bar calibration & elevation datum redraws        |

### Strict Anti-Slop Redlines

- **Zero Soft SaaS Bloat**: Ban `rounded-2xl` / `rounded-full` card containers, blurred glassmorphism cards, ambient neon glows, and elastic bounce animations. Corners remain `0px` (`--bpt-radius-none`) on architectural frames and `2px` (`--bpt-radius-sharp`) on tactile controls.
- **Zero Low-Contrast Cyan on Diazo Paper**: Never render dark-mode `#5ce1ff` text directly on `#edf4fc` Diazo light paper — always consume `--bpt-cyan-text` (`#0a4b82` light / `#7ee8ff` dark).
- **390px Mobile Discipline**: Every grid column and flex item must carry `min-w-0`, every sheet container must prevent horizontal scroll (`overflow-x-hidden`), and coordinate rails must remain legible down to `390px` viewport widths.
- **Clean-Room Fidelity**: Keep all copy anchored in _Vektor Drafting Atelier_ (维工制图所) with zero proprietary CAD vendor trademarks or binary font files.
