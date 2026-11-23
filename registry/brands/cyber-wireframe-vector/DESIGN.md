# DESIGN.md — Cyber Wireframe Vector (`cyber-wireframe-vector`)

> Clean-room 1982 calligraphic vector graphics & oscilloscope visual movement honoring **Vectrex home vector CRT displays, early-1980s Tron wireframe cinematography, and Tektronix 4010 direct-view storage-tube terminals** — built on deep cathode pitch-black (`#05080c` / `#0a1118`), razor-thin `1px` Phosphor Cyan (`#3bf4fb`) and Vector Emerald (`#47f58b`) pure-outline polygons, perspective 3D horizon wire meshes (`<VctHorizonMesh>`), live XY Lissajous oscilloscope plots (`<VctScopePlot>`), zero-solid-fill line-art discipline, and a crisp **Technical Blueprint-Drafting Light Mode** (`#f2f7fa` / `#ffffff`) inside the fictional **VECTRA-82**（矢量 82 示波器与三维线框控制台）platform.

---

## 1. Philosophy & Visual Thesis: 1982 Pure-Outline Calligraphic Wireframe, Distinct from Chamfered Sci-Fi HUDs & Synthwave Outrun

**Cyber Wireframe Vector** revives the purest mathematical chapter of computer graphics history: the era when screens did not paint raster pixel grids or filled gradient slabs, but instead steered a focused electron beam directly from vertex `(X1, Y1)` to vertex `(X2, Y2)` across an evacuated pitch-black cathode tube.

Every pixel of illumination on a Vectrex CRT, a Tektronix 4010 storage oscilloscope, or a 1982 wireframe light-cycle sequence existed **only where the beam drew a 1px vector line**. That physical constraint forged an unmistakable visual grammar sharply distinct from adjacent sci-fi movements:

- **Distinct from Arwes Sci-Fi Frame (`arwes-scifi-frame`) & Tactical HUD**: Modern sci-fi HUDs wrap UI modules in solid translucent teal plates (`#08252d`), heavy `45°` beveled octagons, solar amber tactical fills, and humanist sans-serif dashboards. Cyber Wireframe Vector enforces **zero-solid-fill line-art discipline**: every container, button, badge, polyhedron, and oscilloscope frame is hollow (`1px` razor perimeter over cathode black `#05080c` / `#0a1118`), anchored by sharp `2px` orthogonal vertices and `+` crosshair registration ticks rather than solid tinted slabs or chunky military chamfers.
- **Distinct from SynthWave '84 Outrun (`synthwave-outrun`)**: Outrun dwells in twilight indigo (`#262335`), sunset magenta (`#ff7edb`), chrome gold (`#fede5d`), and segmented sunset discs. Cyber Wireframe Vector strips away warm dusk nostalgia completely, plunging into **pitch cathode black (`#05080c`)** illuminated exclusively by cold **Phosphor Cyan (`#3bf4fb`)** and scientific **Vector Emerald (`#47f58b`)** electron beams.
- **Distinct from Architectural Blueprint CAD (`blueprint-cad`)**: Architectural cyanotypes use saturated Prussian blue (`#0a2540`) plates, architectural wall floorplans, and ISO engineering title blocks. Cyber Wireframe Vector focuses on **3D wireframe polyhedra, perspective horizon wire meshes, X-Y oscilloscope harmonic traces, and calligraphic vector display lists** — translating cleanly into **Technical Blueprint-Drafting Light Mode (`:root`)** where glowing CRT beams become crisp deep cyan (`#005568`) and oscilloscope emerald (`#065e33`) plotter ink strokes on clean drafting paper (`#f2f7fa` / `#ffffff`).

### Five Non-Negotiable VECTRA-82 Calligraphic Laws

1. **Zero-Solid-Fill Pure Line-Art Discipline**: Never decorate panels with soft opaque gradients, frosted glass blur, or pastel card fills. Structural hierarchy emerges from razor-thin `1px` wireframes (`--vct-border`, `--vct-border-strong`, `--vct-beam`), hollow viewport interiors (`--vct-bg-card`), and corner `+` vertex registration marks. Reserve inverted beam fill (`--vct-beam-fill` paired with `--vct-on-beam`) strictly for active selected tabs, primary execution triggers, and checked switch thumbs.
2. **Deep Cathode Pitch-Black Void & Luminous Dual-Beam Phosphors**: Dark mode (`.dark`, default) locks the outer tube canvas to `#05080c` (`--vct-bg`) and primary wireframe planes to `#0a1118` (`--vct-bg-card`) so `1px` Phosphor Cyan (`#3bf4fb`) and Vector Emerald (`#47f58b`) lines cut across darkness with instantaneous optical clarity and `>= 11:1` primary contrast.
3. **Live Dual-Beam Switching (Phosphor Cyan ↔ Vector Emerald)**: Users toggle the active CRT phosphor emitter live between **Phosphor Cyan** (`.vct-beam-cyan`, honoring 1982 wireframe cinematography) and **Vector Emerald** (`.vct-beam-emerald`, honoring Tektronix 4010 storage-tube oscilloscopes) without ever dropping below `5.72:1` contrast in either dark or light mode.
4. **Perspective 3D Horizon Wire Mesh & Real Vector Geometry**: Inline pure-outline SVG polyhedra (`<VctPolyMark>`, `<VctHorizonMesh>`) and live mathematical XY Lissajous oscilloscope curves (`<VctScopePlot>`) serve as authentic vector instruments — drawn exclusively with `fill="none"` and `1px–1.35px` strokes over faint coordinate graticules (`--vct-graticule`).
5. **Crisp Technical Blueprint-Drafting Light Polarity**: Switching to daylight engineering mode (`:root`) transforms the cathode screen into an engineering pen-plotter sheet (`#f2f7fa` canvas, `#ffffff` hollow drafting plates, `#061822` plotter ink, `#005568` drafting cyan, `#065e33` drafting emerald) while preserving the exact `1px` hollow wireframe geometry and `+` vertex ticks.

---

## 2. Color & Surface Hierarchy: Deep Cathode CRT (`.dark`) & Technical Drafting Light (`:root`)

All design tokens live strictly under `--vct-*` inside `tokens.css`, with explicit `color-scheme: dark;` on `.dark` (default) and `color-scheme: light;` on `:root`. Every surface, ink, hollow badge, and inverted beam CTA has been mathematically verified to surpass `>= 5.72:1` WCAG 2.1 AA across all elevation steps — including worst-case active table rows (`--vct-bg-active`).

| Token (`tokens.css`)  | `.dark` Cathode CRT (Default)    | `:root` Technical Drafting Light  | Vector Console Role                                         |
| :-------------------- | :------------------------------- | :-------------------------------- | :---------------------------------------------------------- |
| `--vct-bg`            | `#05080c` (Cathode Pitch Void)   | `#f2f7fa` (Drafting Sheet)        | Primary viewport canvas with `32px` graticule (`.vct-root`) |
| `--vct-bg-deep`       | `#030508` (Recessed Beam Tube)   | `#e6eff5` (Plotter Bed)           | Recessed oscilloscope chamber, inputs & opcode trays        |
| `--vct-bg-card`       | `#0a1118` (CRT Viewport Plane)   | `#ffffff` (Hollow Drafting Plate) | Primary `1px` `.vct-wireframe` polygon container            |
| `--vct-bg-surface`    | `#0f1924` (Secondary Frame)      | `#edf4f8` (Instrument Bay)        | Elevated tab rails, inspection summaries & filter bars      |
| `--vct-bg-active`     | `#152534` (Focused Beam Row)     | `#dfecf4` (Selected Drafting Row) | Active vertex matrix row, highlighted opcode line           |
| `--vct-ink`           | `#ebfeff` (Phosphor Core White)  | `#061822` (Technical Plotter Ink) | Primary display headings, active labels & coordinates       |
| `--vct-ink-sub`       | `#bfe8ee` (Secondary Beam White) | `#1a3545` (Drafting Slate Ink)    | Body copy, calibration descriptions & table values          |
| `--vct-ink-muted`     | `#91bdca` (AA Graticule Label)   | `#395466` (AA Drafting Mute)      | Coordinate axis ticks, helper text, metadata (`>=6.62:1`)   |
| `--vct-border`        | `#1d3c4d` (Inactive Wire Line)   | `#9ebcc9` (Light Drafting Rule)   | Secondary `1px` grid dividers & table separators            |
| `--vct-border-strong` | `#306a80` (Polygon Frame Line)   | `#4b7a91` (Drafting Perimeter)    | Primary `1px` hollow wireframe container & input rim        |
| `--vct-border-faint`  | `#122633` (Faint Tube Division)  | `#d2e3ec` (Subtle Paper Grid)     | Inner graticule subdivisions & subtle row rules             |
| `--vct-cyan`          | `#3bf4fb` (Phosphor Cyan)        | `#00768f` (Drafting Cyan Line)    | Default vector beam edge, wireframe stroke & focus ring     |
| `--vct-cyan-text`     | `#3bf4fb` (AA Phosphor Cyan)     | `#005568` (AA Deep Cyan Ink)      | Readable cyan opcodes, active cyan badges & links           |
| `--vct-cyan-fill`     | `#3bf4fb` (w/ `#05080c` ink)     | `#005568` (w/ `#ffffff` ink)      | Inverted primary cyan execution trigger (`--vct-on-cyan`)   |
| `--vct-cyan-soft`     | `rgba(59, 244, 251, 0.1)`        | `rgba(0, 85, 104, 0.08)`          | Subtle phosphor highlight behind active cyan rows/badges    |
| `--vct-cyan-glow`     | `0 0 12px rgba(59,244,251,0.34)` | `0 0 0 1px rgba(0,85,104,0.34)`   | Focused cyan wireframe perimeter glow (non-text)            |
| `--vct-emerald`       | `#47f58b` (Vector Emerald)       | `#0b7c46` (Drafting Emerald Line) | Oscilloscope secondary beam, horizon wire & nominal rim     |
| `--vct-emerald-text`  | `#47f58b` (AA Vector Emerald)    | `#065e33` (AA Deep Emerald Ink)   | Oscilloscope readouts, healthy telemetry & emerald mode     |
| `--vct-emerald-fill`  | `#47f58b` (w/ `#05080c` ink)     | `#065e33` (w/ `#ffffff` ink)      | Inverted emerald trigger fill (`--vct-on-emerald`)          |
| `--vct-emerald-soft`  | `rgba(71, 245, 139, 0.1)`        | `rgba(6, 94, 51, 0.08)`           | Subtle emerald trace wash for active status pills           |
| `--vct-amber`         | `#ffd15c` (Beam Overdrive)       | `#9c5600` (Drafting Amber Line)   | Warning border & frame-budget overdrive edge                |
| `--vct-amber-text`    | `#ffd15c` (AA Beam Amber)        | `#784100` (AA Deep Amber Ink)     | High vertex-count & beam refresh advisory text              |
| `--vct-amber-fill`    | `#ffd15c` (w/ `#05080c` ink)     | `#784100` (w/ `#ffffff` ink)      | Advisory override CTA fill (`--vct-on-amber`)               |
| `--vct-crimson`       | `#ff6b78` (Deflection Fault)     | `#c42336` (Drafting Redline)      | Validation error border & beam-clipping frame               |
| `--vct-crimson-text`  | `#ff8f99` (AA Soft Fault)        | `#9e1828` (AA Deep Redline)       | Error `role="alert"` copy & Anti-Slop violations            |
| `--vct-crimson-fill`  | `#ff7582` (w/ `#05080c` ink)     | `#9e1828` (w/ `#ffffff` ink)      | Emergency beam reset CTA fill (`--vct-on-crimson`)          |
| `--vct-beam`          | `var(--vct-cyan)`                | `var(--vct-cyan)`                 | Live-switchable active beam stroke (Cyan / Emerald)         |
| `--vct-beam-text`     | `var(--vct-cyan-text)`           | `var(--vct-cyan-text)`            | Live-switchable AA active beam foreground label             |
| `--vct-beam-fill`     | `var(--vct-cyan-fill)`           | `var(--vct-cyan-fill)`            | Live-switchable active trigger fill (`--vct-on-beam`)       |
| `--vct-beam-soft`     | `var(--vct-cyan-soft)`           | `var(--vct-cyan-soft)`            | Live-switchable subtle hollow-badge tint                    |

### Wireframe Surface Pairing Rules

- **Hollow Container Hierarchy**: Seat `.vct-wireframe` (`--vct-bg-card` + `1px` `--vct-border-strong`) and `.vct-wireframe-active` (`1px` `--vct-beam` + `--vct-beam-glow`) over `.vct-root` (`--vct-bg` with faint `32px` `--vct-graticule` lines). Recess oscilloscope chambers, coordinate input fields, and opcode streams into `.vct-chamber` (`--vct-bg-deep` + `1px` `--vct-border`).
- **Strictly Controlled Phosphor Wash**: `--vct-cyan-soft`, `--vct-emerald-soft`, `--vct-amber-soft`, and `--vct-crimson-soft` stay at `8%–11%` opacity so badges and active selections never look like opaque modern pill cards.
- **Non-Text Wire Mesh Tokens**: `--vct-grid-line`, `--vct-grid-horizon`, `--vct-graticule`, `--vct-cyan-glow`, `--vct-emerald-glow`, and `--vct-beam-glow` belong exclusively to perspective meshes, graticules, and `1px` container perimeter glows — never apply them to body copy.

---

## 3. Typography & CJK Discipline: Orbitron Vector Display × IBM Plex Sans × JetBrains Mono / Share Tech Mono

Calligraphic CRT displays rendered characters as crisp angular polylines. Cyber Wireframe Vector translates that heritage into modern bilingual legibility by pairing **Orbitron** angular display headlines with **IBM Plex Sans** technical prose, **JetBrains Mono / Share Tech Mono** coordinate readouts, and explicit Simplified Chinese sans-serif fallbacks (`"PingFang SC", "Noto Sans SC", "Hiragino Sans GB"`) so CJK labels stay razor sharp alongside vector numerals.

- **1982 Vector Display (`--vct-font-display`)**: `"Orbitron", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` (`.vct-display`) — geometric chamfered strokes echo 1982 wireframe title cards while remaining clean down to `15px` console subheaders.
- **Technical Blueprint UI Sans (`--vct-font-ui`)**: `"IBM Plex Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — engineered crisp neutrality for bilingual explanations, calibration descriptions, and accessible form helpers across pitch-black CRT and white drafting paper.
- **Vector Coordinate & Opcode Mono (`--vct-font-mono`)**: `"JetBrains Mono", "Share Tech Mono", ui-monospace, "SF Mono", Menlo, monospace` (`.vct-mono`, `font-variant-numeric: tabular-nums`) — enforces rock-solid column alignment for `X/Y/Z` coordinates, microsecond beam times (`142 µs`), refresh rates (`60.0 Hz`), harmonic ratios (`3:4`), and opcodes (`MOVE_ABS`, `DRAW_VEC`, `SYNC_BEAM`).

| Typographic Role           | Font Variable        | Size / Leading                        | Weight    | Bilingual CJK & Calligraphic Guidance                              |
| :------------------------- | :------------------- | :------------------------------------ | :-------- | :----------------------------------------------------------------- |
| **Vector Console Hero H1** | `--vct-font-display` | `clamp(1.8rem, 4.2vw, 3rem)` / `1.12` | `700–800` | Crisp `0.03em` Latin tracking; `1.18` leading for Chinese titles   |
| **Viewport Header H2**     | `--vct-font-display` | `18px–24px` / `1.24`                  | `600–700` | Pair with uppercase `--vct-font-mono` opcode eyebrow (`VECTRA-82`) |
| **Wireframe Module H3**    | `--vct-font-display` | `14px–16px` / `1.32`                  | `600`     | Keep concise (`<= 2` lines); zero heavy blurred `text-shadow`      |
| **Technical Body Copy**    | `--vct-font-ui`      | `13px–15px` / `1.65`                  | `400–500` | Always set `min-w-0` on flex/grid containers for safe CJK wrap     |
| **Coordinates & Opcodes**  | `--vct-font-mono`    | `11.5px–12.5px` / `1.7`               | `400–600` | Strict `tabular-nums` + `overflow-x-auto` in opcode chambers       |
| **Hollow Vector Badges**   | `--vct-font-mono`    | `10px–11px` / `1.3`                   | `600`     | Sharp `2px` hollow `1px` frames; use AA `--vct-*-text` inks        |

### Bilingual Technical Legibility Rules

1. Never stretch Chinese text with wide Latin tracking (`tracking-[0.14em]`); keep wide tracking strictly on short uppercase English vector tags (`DRAW_VEC`, `60.0 HZ`, `CRT LOCK`).
2. Keep hardware opcodes (`MOVE_ABS`, `DRAW_VEC`, `SYNC_BEAM`, `VCT82-*`) untranslated in `--vct-font-mono` badges paired with natural Simplified Chinese UI labels.
3. Preserve zero blurred text halo on `12px–14px` body prose and coordinate tables so high-stroke Chinese characters remain razor crisp on `#05080c` pitch black.

---

## 4. Layout Rhythm, Orthogonal Vector Grid & `390px` Mobile Safety

VECTRA-82 treats every web page as a calibrated oscilloscope and CAD drafting plate anchored to a `32px` coordinate graticule — collapsing predictably from `1200px` console displays down to `390px` mobile viewports with zero horizontal clipping.

1. **Centered Vector Console Container (`max-w-[1180px]`)**: Wrap every scene inside `.vct-root min-h-full w-full overflow-x-hidden` with `max-w-[1180px] mx-auto px-4 sm:px-8 py-6 sm:py-9` so the `32px` graticule backdrop visibly frames every hollow `1px` wireframe box.
2. **Orthogonal 12-Column Console Splits**: Desktop views (`lg:grid-cols-12`, `gap-5` / `gap-6`) pair 7-column or 8-column primary wireframe stages, display-list tables, and XY oscilloscope canvases against 5-column or 4-column telemetry specs, opcode streams, and deflection calibration consoles. Below `1024px`, panels stack cleanly into full-width `1px` wireframe frames.
3. **Sharp `2px` Calligraphic Geometry (`--vct-radius-frame: 2px`, `--vct-radius-ctrl: 2px`)**:
   - Every wireframe panel, button, input, tab strip, and status tag uses crisp `2px` sharp architectural corners — never rounded `16px–24px` consumer cards or pill buttons.
   - Panel padding maintains crisp instrument density (`p-4 sm:p-5` for sub-panels, `p-5 sm:p-6` for primary viewports).
   - Corner `+` vertex registration marks sit at `top-1.5 left-2` / `top-1.5 right-2` / `bottom-1.5 left-2` / `bottom-1.5 right-2` with `pointer-events-none` and `aria-hidden="true"` so they never intercept taps or crowd text at `390px`.
4. **`390px` & `540px` Zero-Overflow Safety Checklist**:
   - Every scene root enforces `min-h-full w-full overflow-x-hidden`.
   - Every grid item and flex wrapper carries `min-w-0` so long boot commands, vector opcodes, and JSON deflection profiles scroll cleanly inside `.vct-chamber` rather than widening the viewport.
   - Multi-column vertex matrices (`examples/workspace.tsx`), opcode buffers (`examples/content-or-chat.tsx`), and JSON exports (`examples/auth-and-settings.tsx`) always wrap wide content in `overflow-x-auto`.
   - Dual-beam switchers (`<VctBeamPicker>`), harmonic ratio selectors, and `<VctTabs>` use `flex-wrap` with balanced `gap-2` spacing for clean stacking at `390px`.

---

## 5. Component Rules, 7-State Boundaries & Calligraphic Beam Motion

### Canonical Primitives (`primitives.tsx`)

- `<VctPolyMark>`: Pure-outline hollow wireframe octahedral emblem (`fill="none"`, `1.2px` vector strokes using `--vct-beam` and `--vct-emerald`).
- `<VctWireframeBox>`: Signature zero-solid-fill `1px` wireframe container (`.vct-wireframe` / `.vct-wireframe-active`) with optional `[+]` corner vertex crosshairs and sharp `2px` vertices.
- `<VctHorizonMesh>`: Iconic 1982 perspective 3D horizon wire mesh (`.vct-horizon-plane` + `.vct-mesh-sweep`) topped by a pure-outline SVG mountain range and switchable 3D wireframe geometry (`octahedron` | `cycle-grid` | `torus`) with zero solid fills and reduced-motion pause support.
- `<VctScopePlot>`: Live mathematical XY Lissajous oscilloscope trace canvas rendering dual-beam `1px` Phosphor Cyan (`--vct-cyan`) and Vector Emerald (`--vct-emerald`) parametric curves over faint `--vct-border-faint` graticule axes.
- `<VctBeamPicker>`: Accessible `role="radiogroup"` toggling `.vct-beam-cyan` (Phosphor Cyan) and `.vct-beam-emerald` (Vector Emerald) live across the entire scene.
- `<VctIcon>`, `<VctLoader>`, `<VctButton>`, `<VctBadge>`, `<VctInput>`, `<VctToggle>`, `<VctTabs>`: Complete zero-fill 7-state wireframe control family.

### Interactive 7-State Matrix

| Component       | Default (Pure Outline)                                                                                  | Hover (Beam Energize)                                              | Active / Focus-Visible                                                           | Disabled / Loading / Error                                                                |
| :-------------- | :------------------------------------------------------------------------------------------------------ | :----------------------------------------------------------------- | :------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------- |
| **`VctButton`** | Hollow `1px` `--vct-beam` outline (`outline`) or inverted `--vct-beam-fill` (`solid`) with `2px` corner | Background lifts to `--vct-beam-soft` + `--vct-beam-glow` (`90ms`) | `2px` `--vct-beam` focus outline (`2px` offset) + crisp beam snap                | `disabled`: `opacity-45 cursor-not-allowed`; `loading`: `aria-busy` + `<VctLoader>`       |
| **`VctInput`**  | `.vct-chamber` (`--vct-bg-deep`), `1px` `--vct-border-strong`, `2px` corner                             | Rim energizes to `--vct-beam`                                      | `2px` `--vct-beam` focus outline (`2px` offset)                                  | `error`: `--vct-crimson` border + `aria-invalid` + `role="alert"` in `--vct-crimson-text` |
| **`VctTabs`**   | Hollow `1px` `--vct-border-strong` frame (`2px` corner)                                                 | Inactive label brightens to `--vct-ink`                            | Selected tab inverts cleanly to `--vct-beam-fill` + `--vct-on-beam`              | Full `role="tablist"` / `role="tab"` / `aria-selected` semantics                          |
| **`VctToggle`** | Hollow `2px` rectangular relay track (`1px` `--vct-border-strong`)                                      | Border energizes to `--vct-beam`                                   | Checked track fills `--vct-beam-soft` + crisp square `--vct-beam-fill` indicator | `90ms` beam relay snap (`--vct-ease-beam`)                                                |
| **`VctBadge`**  | Hollow `1px` hue border (`2px` corner) + subtle `8–11%` `--vct-*-soft` + `--vct-*-text`                 | Informational vector stamp (`>= 5.72:1` contrast)                  | Inherits focus outline when inside interactive triggers                          | Deflection faults strictly use `--vct-crimson` / `--vct-crimson-text`                     |

### CRT Deflection Motion Tokens

| Token               | Value                           | Role                                                                         |
| :------------------ | :------------------------------ | :--------------------------------------------------------------------------- |
| `--vct-dur-snap`    | `90ms`                          | Instant electron-beam hover energize, relay toggle & button snap             |
| `--vct-dur-beam`    | `180ms`                         | Phosphor Cyan ↔ Vector Emerald beam & polarity transition                    |
| `--vct-dur-draw`    | `260ms`                         | Wireframe panel crisp entrance settle (`.vct-frame-draw`)                    |
| `--vct-dur-sweep`   | `5.6s`                          | Continuous linear 3D perspective horizon wire-mesh sweep (`.vct-mesh-sweep`) |
| `--vct-ease-beam`   | `cubic-bezier(0.16, 1, 0.3, 1)` | Sharp magnetic-deflection deceleration with zero spring bounce               |
| `--vct-icon-stroke` | `1.45`                          | Razor-thin calligraphic stroke width matching `1px` polygon frames           |

All animations (`vct-mesh-sweep`, `vct-beam-blink`, `vct-vector-spin`, `vct-frame-draw`) and transitions collapse to `0.01ms` and `animation-iteration-count: 1` inside `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Verification

Retro vector green-on-black and cyan-on-black interfaces frequently break down when exported to daylight mode (leaving blinding `#3bf4fb` or `#47f58b` text unreadable on white backgrounds) or when muted graticule captions disappear into dark surfaces. `cyber-wireframe-vector` calibrates every single dark cathode token and light drafting ink so **100% of foreground, button, active-row, and hollow-badge pairs achieve `>= 5.72:1` WCAG 2.1 AA** across both polarities — with a **light/dark canvas luminance separation of `0.921`** (more than 4.6× the `0.20` polarity threshold):

- **Dark Mode (`.dark` — Deep Cathode CRT `#05080c` Void / `#030508` Deep / `#0a1118` Card / `#0f1924` Surface / `#152534` Active)**:
  - `--vct-ink` (`#ebfeff`): **`19.26:1`** on `#05080c`, **`19.58:1`** on `#030508`, **`18.22:1`** on `#0a1118`, **`17.01:1`** on `#0f1924`, **`14.97:1`** on `#152534`.
  - `--vct-ink-sub` (`#bfe8ee`): **`15.28:1`** on `#05080c`, **`14.46:1`** on `#0a1118`, **`13.50:1`** on `#0f1924`, **`11.88:1`** on `#152534`.
  - `--vct-ink-muted` (`#91bdca`): **`9.88:1`** on `#05080c`, **`9.34:1`** on `#0a1118`, **`8.72:1`** on `#0f1924`, **`7.68:1`** on `#152534`.
  - Calibrated `-text` phosphor beams on worst-case `#152534` / hollow soft badge over `#152534`:
    - Phosphor Cyan `#3bf4fb`: **`11.53:1`** (soft badge: **`8.95:1`**)
    - Vector Emerald `#47f58b`: **`10.92:1`** (soft badge: **`8.59:1`**)
    - Beam Overdrive Amber `#ffd15c`: **`10.79:1`** (soft badge: **`8.56:1`**)
    - Deflection Crimson `#ff8f99`: **`7.16:1`** (soft badge: **`6.20:1`**)
  - Inverted Active Beam Buttons (`--vct-on-*` `#05080c` on `--vct-*-fill`): Cyan **`14.83:1`**, Emerald **`14.05:1`**, Amber **`13.88:1`**, Crimson **`7.76:1`**.
- **Light Mode (`:root` — Crisp Technical Blueprint-Drafting `#f2f7fa` Sheet / `#e6eff5` Deep / `#ffffff` Plate / `#edf4f8` Surface / `#dfecf4` Active)**:
  - `--vct-ink` (`#061822`): **`16.75:1`** on `#f2f7fa`, **`15.52:1`** on `#e6eff5`, **`18.08:1`** on `#ffffff`, **`16.27:1`** on `#edf4f8`, **`15.02:1`** on `#dfecf4`.
  - `--vct-ink-sub` (`#1a3545`): **`11.87:1`** on `#f2f7fa`, **`12.81:1`** on `#ffffff`, **`11.53:1`** on `#edf4f8`, **`10.64:1`** on `#dfecf4`.
  - `--vct-ink-muted` (`#395466`): **`7.39:1`** on `#f2f7fa`, **`6.85:1`** on `#e6eff5`, **`7.97:1`** on `#ffffff`, **`7.17:1`** on `#edf4f8`, **`6.62:1`** on `#dfecf4`.
  - Calibrated drafting `-text` inks on worst-case `#dfecf4` / hollow soft badge over `#dfecf4`:
    - Deep Drafting Cyan `#005568`: **`6.98:1`** (soft badge: **`6.17:1`**)
    - Deep Oscilloscope Emerald `#065e33`: **`6.57:1`** (soft badge: **`5.82:1`**)
    - Deep Drafting Amber `#784100`: **`6.83:1`** (soft badge: **`5.95:1`**)
    - Deep Redline Crimson `#9e1828`: **`6.67:1`** (soft badge: **`5.72:1`**)
  - Solid Drafting Light Triggers (`#ffffff` on `--vct-*-fill`): Cyan **`8.40:1`**, Emerald **`7.90:1`**, Amber **`8.22:1`**, Crimson **`8.03:1`**.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** fill wireframe panels, SVG polyhedra, or buttons with solid opaque neon gradients, glossy bevels, or frosted glass blur — **zero solid fills / pure `1px` line-art discipline** is the defining law of Cyber Wireframe Vector.
2. **DO NOT** soften wireframe geometry with bubbly `16px–24px` consumer corner radii or floating drop shadows — lock every structural polygon, input, and badge to sharp `2px` calligraphic vertices (`--vct-radius-frame`, `--vct-radius-ctrl`).
3. **DO NOT** bleed raw dark-mode CRT phosphors (`#3bf4fb`, `#47f58b`, `#ffd15c`) onto Technical Drafting Light paper (`#f2f7fa` / `#ffffff`) — always route text, strokes, and active triggers through semantic `--vct-*-text`, `--vct-beam`, and `--vct-*-fill` variables.
4. **DO NOT** mix 1984 twilight purple (`#262335`) or sunset magenta (`#ff7edb`) into VECTRA-82 — keep the cathode tube strictly pitch black (`#05080c` / `#0a1118`) illuminated solely by Phosphor Cyan (`#3bf4fb`) and Vector Emerald (`#47f58b`).
5. **DO NOT** hardcode dark-only or light-only hex literals inside React scenes (`primitives.tsx` or `examples/*.tsx`); every rendered stroke, graticule, border, and ink must resolve through `var(--vct-*)`.
6. **DO NOT** apply thick blurry `text-shadow` bloom to `12px–14px` opcode lists, tables, or bilingual prose — keep subtle glow (`--vct-beam-glow`) strictly on `1px` active frame perimeters and SVG beam geometry.
7. **DO NOT** allow perspective horizon meshes, vertex coordinate matrices, or oscilloscope opcode buffers to overflow `390px` viewports — always pair `overflow-x-hidden` on scene roots with `min-w-0` grid cells and `overflow-x-auto` wrappers around tables and code trays, and pause `.vct-mesh-sweep` cleanly under `prefers-reduced-motion: reduce`.
