# DESIGN.md — De Stijl Neoplastic (`de-stijl-neoplastic`)

> Clean-room Dutch modernist visual system rooted in **De Stijl / Neoplasticism (1917–1931): Piet Mondrian's pure orthogonal compositions, Theo van Doesburg's rectilinear journal typography, and Gerrit Rietveld's asymmetric primary-plane furniture and architecture** — engineered for bilingual (`zh` / `en`) spatial archives, grid layout compositors, museum catalogs, and hyper-rational studio workspaces.

---

## 1. Philosophy & Visual Thesis: Pure Orthogonal Equilibrium

De Stijl (_The Style_, founded in Leiden in 1917) pushed modernist abstraction past figurative ornament and past even Bauhaus's circles and diagonals into **Neoplasticism (_Nieuwe Beelding_)**: a universal plastic language reduced exclusively to **straight horizontal (`0°`) and vertical (`90°`) structural beams**, **asymmetric rectangular planes**, and the **three irreducible primary pigments** (cadmium red, ultramarine blue, chrome yellow) counterbalanced by **non-colors** (canvas white, plaster grey, and carbon black).

### How De Stijl Stays Unmistakably Distinct from Bauhaus

| Dimension               | De Stijl Neoplastic (`de-stijl-neoplastic`)                                                                         | Bauhaus (`bauhaus`, Prohibited Here)                                                       |
| :---------------------- | :------------------------------------------------------------------------------------------------------------------ | :----------------------------------------------------------------------------------------- |
| **Permitted Geometry**  | **Strictly rectangles and 90° orthogonals** — zero circles, zero triangles, zero 45° diagonals                      | Combines squares with Kandinsky circles (`9999px`) and 45° diagonal Constructivist hatches |
| **Grid Beam Weight**    | Heavy **`3px` (`--dst-grid-line`) and `4px` (`--dst-grid-thick`)** uninterrupted black beams extending edge-to-edge | `2.5px` poster frames paired with circular switch thumbs and geometric medallions          |
| **Surface Contrast**    | Stark gallery linen white (`#f8f7f2`) and deep obsidian (`#0e0e0e`) with pure rectilinear cells                     | Warmer aged exhibition poster bone (`#f5f1e6`) with diagonal stripe accents                |
| **Spatial Equilibrium** | Asymmetric dynamic equilibrium achieved strictly through varying rectangle proportions (`3:5:8`, `2:3:5`)           | Poster-centric tension relying on slanted axes and circular focal emblems                  |

### Non-Negotiable Neoplastic Laws

1. **Zero Curves, Zero Diagonals (`--dst-radius-none: 0px`)**: Not a single rounded corner, circular pill, round avatar, or tilted line may appear anywhere in the UI. Every button, input, tab, status indicator, toggle thumb, and loader cell is an uncompromising 90° rectangle.
2. **Continuous `3px` / `4px` Orthogonal Gridlines (`--dst-grid`)**: Surfaces do not float in empty space with blurred shadows; they lock into a single rectilinear lattice defined by `--dst-grid-line` (`3px`) interior beams and `--dst-grid-thick` (`4px`) outer master frames.
3. **Asymmetric Primary Plane Discipline**: Primary colors (`--dst-red`, `--dst-blue`, `--dst-yellow`) function as calibrated architectural weights, never decorative wallpaper. Roughly 70–80% of every viewport remains calm non-color canvas (`--dst-bg`, `--dst-bg-surface`, `--dst-bg-elevated`), letting a single cadmium red block or ultramarine column anchor the entire visual hierarchy.
4. **Axial-Only Motion**: Motion happens exclusively along X or Y axes (`--dst-ease-ortho`). Spinning circles, diagonal wipes, and elastic springs violate the stillness and mathematical equilibrium of Neoplasticism.

---

## 2. Color & Surface Hierarchy (Dual-Polarity Token Table)

Both **Stark Canvas White (`:root`, default Light Mode)** and **Nocturne Obsidian (`.dark`)** maintain exact visual parity between architectural non-colors and high-contrast primary planes. Decorative pigment fills are cleanly separated from AA-verified text tokens so yellow, red, and blue never fail legibility on either canvas.

| Token                 | `:root` (Stark Canvas White)    | `.dark` (Nocturne Obsidian)    | Architectural Role & Surface Layer                                       |
| :-------------------- | :------------------------------ | :----------------------------- | :----------------------------------------------------------------------- |
| `--dst-bg`            | `#f8f7f2` (Canvas Linen White)  | `#0e0e0e` (Nocturne Obsidian)  | Primary orthogonal gallery canvas (`.dst-root`)                          |
| `--dst-bg-surface`    | `#edebe3` (Gallery Plaster)     | `#171717` (Charcoal Plane)     | Secondary structural bays, filter strips, and inactive tabs              |
| `--dst-bg-elevated`   | `#ffffff` (Pure Titanium White) | `#212120` (Slate Plane)        | Elevated composition cards, form cells, and active inspectors            |
| `--dst-bg-neutral`    | `#dcd9ce` (Studio Grey Plane)   | `#2b2b29` (Graphite Plane)     | Non-color structural counterbalance blocks & switch tracks               |
| `--dst-ink`           | `#0d0d0d` (Pure Carbon Ink)     | `#f8f7f2` (Stark Linen White)  | Display headlines, active labels, and primary numerals                   |
| `--dst-ink-secondary` | `#2c2b28` (Drafting Charcoal)   | `#d8d5cc` (Warm Chalk)         | Supporting descriptions, manifesto copy, and table rows                  |
| `--dst-ink-muted`     | `#54524b` (Stone Graphite)      | `#a8a499` (Muted Linen)        | Secondary metadata, catalog dates, and dimension coordinates             |
| `--dst-on-ink`        | `#f8f7f2`                       | `#0e0e0e`                      | Foreground ink inside solid `--dst-ink` anchor blocks                    |
| `--dst-grid`          | `#0d0d0d`                       | `#eceae2`                      | `3px` / `4px` orthogonal grid beams (`.dst-beam-box`, `.dst-beam-thick`) |
| `--dst-grid-subtle`   | `#c6c3b7`                       | `#3b3a36`                      | Interior hairline table dividers inside framed planes                    |
| `--dst-red`           | `#d4201c` (Cadmium Red)         | `#e0322d` (Luminous Cadmium)   | Primary red plane fill, active markers, and validation outlines          |
| `--dst-red-fill`      | `#bf1b17`                       | `#bf1b17`                      | AA-calibrated solid cadmium red CTA & badge fill                         |
| `--dst-red-text`      | `#a81815`                       | `#ff7d78`                      | AA-calibrated red eyebrow text, labels, and form alerts                  |
| `--dst-on-red`        | `#ffffff`                       | `#ffffff`                      | Foreground ink strictly paired with `--dst-red-fill`                     |
| `--dst-red-soft`      | `rgba(212, 32, 28, 0.11)`       | `rgba(224, 50, 45, 0.22)`      | Subtle red plane wash for highlighted alerts and cells                   |
| `--dst-blue`          | `#1245a8` (Ultramarine Blue)    | `#2563eb` (Bright Ultramarine) | Primary blue plane fill & keyboard `focus-visible` outlines              |
| `--dst-blue-fill`     | `#1245a8`                       | `#1a52bf`                      | AA-calibrated ultramarine CTA & active tab background                    |
| `--dst-blue-text`     | `#103a8f`                       | `#7db0ff`                      | AA-calibrated blue category indices and technical links                  |
| `--dst-on-blue`       | `#ffffff`                       | `#ffffff`                      | Foreground ink strictly paired with `--dst-blue-fill`                    |
| `--dst-blue-soft`     | `rgba(18, 69, 168, 0.11)`       | `rgba(37, 99, 235, 0.22)`      | Soft blue highlight plane for selected rows                              |
| `--dst-yellow`        | `#f2c314` (Chrome Yellow)       | `#f2c314` (Chrome Yellow)      | Signature chrome yellow rectilinear plane fill                           |
| `--dst-yellow-fill`   | `#f2c314`                       | `#f2c314`                      | High-impact yellow action plane paired with `--dst-on-yellow`            |
| `--dst-yellow-text`   | `#735500` (Deep Ochre Ink)      | `#f5cf42` (Bright Chrome)      | AA-calibrated yellow metadata labels on light/dark planes                |
| `--dst-on-yellow`     | `#0d0d0d`                       | `#0d0d0d`                      | Mandatory jet-black ink inside `--dst-yellow-fill` surfaces              |
| `--dst-yellow-soft`   | `rgba(242, 195, 20, 0.24)`      | `rgba(242, 195, 20, 0.2)`      | Soft chrome wash for ratio highlights & status callouts                  |
| `--dst-shadow-plane`  | `4px 4px 0 #0d0d0d`             | `4px 4px 0 #eceae2`            | Zero-blur rectilinear plane elevation (`.dst-plane-shadow`)              |

---

## 3. Typography & CJK Discipline

De Stijl typography echoes Theo van Doesburg's 1917 block-constructed letterforms while honoring modern bilingual reading clarity. Latin titles use stark geometric sans-serifs; Simplified Chinese resolves directly to crisp modern sans weights (`PingFang SC` / `Noto Sans SC`) with zero legacy Songti fallback.

| Role                     | Token / Class                         | Scale & Leading           | Weight & Tracking                   | Usage                                                              |
| :----------------------- | :------------------------------------ | :------------------------ | :---------------------------------- | :----------------------------------------------------------------- |
| **Neoplastic Display**   | `--dst-font-display` (`.dst-display`) | `30px–52px` / `0.98–1.08` | `700–800`, `-0.02em`, `UPPERCASE`   | Exhibition mastheads, composition titles, spatial statements       |
| **Section Header**       | `--dst-font-display` (`.dst-display`) | `20px–26px` / `1.15`      | `700`, `-0.015em`                   | Grid bay titles, studio manifestos, archive headings               |
| **UI Body Sans**         | `--dst-font-ui`                       | `13px–15px` / `1.55–1.65` | `400–600`, `0`                      | Bilingual curatorial descriptions, forms, controls, inspector copy |
| **Grid Coordinate Mono** | `--dst-font-mono` (`.dst-mono`)       | `10px–13px` / `1.4`       | `500–700`, `0.12em`, `tabular-nums` | Catalog IDs (`LN17-01`), beam widths (`4PX`), area percentages     |

### Exact Font Stacks (`tokens.css`)

- `--dst-font-display`: `"Jost", "Archivo Black", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--dst-font-ui`: `"DM Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--dst-font-mono`: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace`
- All web fonts load through Google Fonts (`display=swap`) configured in `brand.json`, with zero CSS `@import` directives inside `tokens.css` and zero local binary font files.

---

## 4. Layout Rhythm, Geometry & 390px Mobile Safety

1. **Asymmetric 12-Column Grid Construction**: Reject monotonous equal 3-column SaaS card grids. Compose major screens with deliberate unequal spans (`7 / 5`, `8 / 4`, or `5 / 4 / 3`) locked inside shared `4px` outer frames (`--dst-grid-thick`) and separated by `3px` internal beams (`--dst-grid-line`).
2. **Absolute `0px` Corner Discipline (`--dst-radius-none`)**: Every interactive and structural primitive enforces `border-radius: var(--dst-radius-none)` (`0px`). Even boolean toggles (`DstOrthoSwitch`) slide a sharp square thumb inside a sharp rectangular channel, and badges (`DstPlaneBadge`) lead with a `6px × 6px` square color chip instead of a round dot.
3. **Subtle Architectural Construction Mesh (`.dst-ortho-mesh`)**: Optional background scaffolding draws a quiet `40px × 40px` orthogonal graph (`--dst-blueprint-line`) with strictly horizontal and vertical hairlines — never dot matrices or diagonal hatching.
4. **390px & 540px Narrow Viewport Safety**:
   - Every root scene wraps content in `<div className="dst-root min-h-full w-full overflow-x-hidden">`.
   - Every CSS grid and flexbox child declares `min-w-0` so bold `4px` frames and uppercase bilingual display headings wrap cleanly without horizontal clipping.
   - Multi-column specification tables always sit inside `overflow-x-auto` containers with crisp `min-w-[560px]` inner tables so narrow viewports scroll the table locally without breaking the page frame.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **`DstGridFrame`**: Framed architectural container with `3px` (`--dst-grid-line`) or `4px` (`--dst-grid-thick`) `--dst-grid` borders, an optional left or top primary plane stripe (`red`, `blue`, `yellow`, `ink`, or `none`), and zero border-radius.
- **`DstPlaneButton`**: Rectilinear action block with `ink`, `red`, `blue`, `yellow`, `surface`, and `ghost` variants; hard `--dst-shadow-plane` offset that snaps cleanly to `--dst-shadow-press` (`translate(3px, 3px)`) on active press.
- **`DstOrthoInput`**: Sharp `3px`-bordered input field switching border to `--dst-blue` on focus and `--dst-red` on `error` (paired with `aria-invalid="true"` and `role="alert"`).
- **`DstOrthoSwitch`**: Strict 90° rectangular toggle track (`role="switch"`, `aria-checked`) with a sharp square sliding thumb — never circular.
- **`DstOrthoTabs`**: Connected `3px` rectilinear tab strip where active tabs flood with `--dst-ink` / `--dst-blue-fill` / `--dst-red-fill` and crisp inverse ink.
- **`DstOrthoLoader`**: Pure axial scanning bar (`.dst-beam-scan`) or stepping square block (`.dst-square-step`) — zero circular spinners.
- **`DstIcon` & `DstOrthoPlate`**: `lucide-react` icons locked at `--dst-icon-stroke: 2` plus six pure-orthogonal SVG architectural plates (`tableau-01`, `rietveld-chair`, `schroder-facade`, `counter-plane`, `red-corner`, `yellow-beam`).

### Seven-State Interaction Matrix

| Component            | Default                                                    | Hover                                   | Active / Focus-Visible                                                                     | Disabled / Loading / Error                                                                             |
| :------------------- | :--------------------------------------------------------- | :-------------------------------------- | :----------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------- |
| **`DstPlaneButton`** | `3px` `--dst-grid` border, `--dst-shadow-plane`            | Planar contrast shift (`100ms`)         | Press snaps to `--dst-shadow-press`; `2px` `--dst-blue` outline (`2px` offset)             | `disabled`: `opacity: 0.45`, `cursor-not-allowed`; `loading`: `aria-busy="true"` + inline axial loader |
| **`DstOrthoInput`**  | `--dst-bg-elevated`, `3px` `--dst-grid`, `0px` radius      | Border crisp at `--dst-grid`            | Focus ring `2px solid var(--dst-blue)`                                                     | `error`: `--dst-red` border + `role="alert"` in `--dst-red-text`                                       |
| **`DstOrthoSwitch`** | `--dst-bg-neutral` track, `3px` `--dst-grid`, square thumb | Thumb edge highlights                   | Active track fills `--dst-blue-fill` or `--dst-red-fill`; square thumb slides along X axis | `disabled`: `opacity: 0.45`                                                                            |
| **`DstOrthoTabs`**   | `--dst-bg-surface`, `3px` shared grid divider              | Background steps to `--dst-bg-elevated` | Solid `--dst-ink` or `--dst-blue-fill` plane fill with inverse ink                         | Keyboard focus outline `2px solid var(--dst-blue)`                                                     |

### Axial Motion Tokens (`--dst-ease-ortho`)

| Token              | Value                                        | Purpose                                                                            |
| :----------------- | :------------------------------------------- | :--------------------------------------------------------------------------------- |
| `--dst-dur-lock`   | `100ms` with `cubic-bezier(0.16, 1, 0.3, 1)` | Button detent lock (`--dst-shadow-press`) and color plane swap (`.dst-transition`) |
| `--dst-dur-shift`  | `200ms` with `cubic-bezier(0.16, 1, 0.3, 1)` | Rectangular switch thumb translation and tab selection                             |
| `--dst-dur-reveal` | `340ms` with `cubic-bezier(0.16, 1, 0.3, 1)` | Axial panel entrance (`.dst-plane-settle`: `translateY(6px → 0)`)                  |

All animations and transitions collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every readable foreground/background pairing in both Stark Canvas White (`:root`) and Nocturne Obsidian (`.dark`) is mathematically verified to exceed **WCAG 2.1 AA (`>= 4.5:1`)** across `--dst-bg`, `--dst-bg-surface`, and `--dst-bg-elevated`:

- **Non-Color Ink Hierarchy**:
  - Light (`:root`): `--dst-ink` (`#0d0d0d`) on `--dst-bg` (`#f8f7f2`) = **`18.12:1`** (AAA); `--dst-ink-muted` (`#54524b`) on `--dst-bg-surface` (`#edebe3`) = **`6.67:1`** (AA+).
  - Dark (`.dark`): `--dst-ink` (`#f8f7f2`) on `--dst-bg` (`#0e0e0e`) = **`18.00:1`** (AAA); `--dst-ink-muted` (`#a8a499`) on `--dst-bg-elevated` (`#212120`) = **`6.47:1`** (AA+).
- **Primary Plane Fill & Ink Pairs**:
  - Cadmium Red CTA: `--dst-on-red` (`#ffffff`) on `--dst-red-fill` (`#bf1b17`) = **`6.20:1`** in both Light and Dark modes.
  - Ultramarine Blue CTA: `--dst-on-blue` (`#ffffff`) on `--dst-blue-fill` (`#1245a8` Light / `#1a52bf` Dark) = **`8.60:1`** Light / **`6.99:1`** Dark.
  - Chrome Yellow Plane: `--dst-on-yellow` (`#0d0d0d`) on `--dst-yellow-fill` (`#f2c314`) = **`11.65:1`** (AAA) in both modes.
- **Colored Text Tokens**:
  - `--dst-red-text`: `#a81815` on `#edebe3` = **`6.30:1`** (Light); `#ff7d78` on `#212120` = **`6.55:1`** (Dark).
  - `--dst-blue-text`: `#103a8f` on `#edebe3` = **`8.79:1`** (Light); `#7db0ff` on `#212120` = **`7.18:1`** (Dark).
  - `--dst-yellow-text`: `#735500` on `#edebe3` = **`5.81:1`** (Light); `#f5cf42` on `#212120` = **`10.89:1`** (Dark).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** use any non-zero `border-radius` (`rounded`, `rounded-md`, `rounded-full`) anywhere — not even on switch thumbs, status dots, badges, or loading indicators. De Stijl forbids curves completely.
2. **DO NOT** introduce diagonal lines, rotated badges (`rotate-*`), skewed banners, triangles, or 45° stripes — those belong to Constructivism or Bauhaus, never Neoplasticism.
3. **DO NOT** add blurred drop shadows (`shadow-sm`, `shadow-lg`), glassmorphism (`backdrop-blur`), or multi-stop color gradients — every plane is flat matte pigment bounded by `3px` or `4px` `--dst-grid` beams.
4. **DO NOT** set white text on chrome yellow (`--dst-yellow-fill`) or place raw `#f2c314` text directly on white canvas (`--dst-bg`); always pair yellow fills with `--dst-on-yellow` (`#0d0d0d`) and yellow labels with `--dst-yellow-text`.
5. **DO NOT** hardcode raw hex color literals inside interactive scene components (`examples/*.tsx` or `primitives.tsx`) — every surface, beam, and ink must route through `--dst-*` variables so Light and Dark polarity switching remains seamless.
6. **DO NOT** omit `min-w-0` on asymmetric grid columns or `overflow-x-auto` on tabular archive specs; `390px` viewports must never suffer horizontal page overflow.
7. **DO NOT** reproduce copyrighted Mondrian paintings or estate logos — construct original clean-room orthogonal compositions via `DstOrthoPlate` and the fictional `Atelier Lijn 17` archive.
