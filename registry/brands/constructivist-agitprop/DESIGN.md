# DESIGN.md — Constructivist Agitprop (`constructivist-agitprop`)

> Clean-room avant-garde graphic communication system rooted in **Russian Constructivist poster and book typography (1919–1934): Alexander Rodchenko's photomontage broadsheets, El Lissitzky's diagonal _Red Wedge_ geometry, and modular exhibition kiosks** — engineered for bilingual (`zh` / `en`) cultural archives, print-press studios, bold editorial platforms, and interactive poster compositors.

---

## 1. Philosophy & Visual Thesis: Diagonal Vector Tension & Duotone Force

Where De Stijl pursues serene horizontal-vertical equilibrium and Bauhaus balances workshop modularity, **Constructivist Agitprop** is pure **kinetic graphic velocity**. Every layout behaves like an urgent 1924 woodblock-and-lithograph broadsheet fresh off a two-drum press: **piercing diagonal wedges**, **compressed monumental all-caps headlines**, **stark duotone newsprint + vermilion red + soot carbon ink**, and **rotated callout bands** that propel the reader's eye directly toward the primary call to action.

### How Constructivist Agitprop Contrasts with De Stijl & Bauhaus

| Dimension             | Constructivist Agitprop (`constructivist-agitprop`)                                                                                                          | De Stijl / Bauhaus (Distinct Lineages)                                  |
| :-------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------- |
| **Axis & Energy**     | Aggressive **18°–45° diagonal wedges**, directional chevrons (`.cnv-wedge-right`), and slightly tilted stamp banners                                         | De Stijl forbids all diagonals; Bauhaus uses calm balanced poster grids |
| **Pigment Restraint** | Strictly **two-ink letterpress drama**: Newsprint Kraft (`#efe6d5`) + Soot Carbon (`#141312`) + Vermilion Red (`#c92a1d`) with restrained Press Ochre stamps | Full blue/red/yellow primary color triads                               |
| **Surface Material**  | Uncoated coarse newsprint paper with subtle halftone screen dots (`.cnv-halftone`) and diagonal overprint hatch bands (`.cnv-diagonal-band`)                 | Smooth architectural linen white or bone gallery paper                  |
| **Typography Voice**  | Condensed shouting woodtype (`Anton` + `Barlow Condensed`) paired with `Space Mono` plate registries                                                         | Geometric circular sans (`Jost`) or square rectilinear blocks           |

### Non-Negotiable Constructivist Laws

1. **Two-Ink + Newsprint Discipline**: Let `#efe6d5` kraft paper, `#141312` carbon ink, and `#c92a1d` vermilion red carry 95% of every composition. Introduce Press Signal Ochre (`--cnv-ochre`) solely as a secondary registration seal or high-priority stamp — never add cyan, purple, or pastel blue.
2. **Diagonal Tension Inside Safe Containers**: Rotated callout strips (`-2deg` or `-1.5deg`), diagonal SVG wedges, and `.cnv-wedge-right` directional pointers create unmistakable avant-garde movement — always bounded inside `overflow-x-hidden` parents so angled edges never trigger horizontal scrollbars on `390px` viewports.
3. **Hard Offset Letterpress Depth (`--cnv-shadow-press`)**: Cards, broadsheet panels, and buttons sit over sharp `5px 5px 0` solid carbon or vermilion shadows with zero blur and `0px` cut edges (`--cnv-radius-cut`).
4. **Clean-Room Cultural Copy**: Preserve the authentic graphic power of 1919–1934 Constructivist publishing (books, cinema posters, architecture kiosks, typography workshops) through the fictional collective _Red Wedge Press 24_ — zero political propaganda or historical state emblems.

---

## 2. Color & Surface Hierarchy (Dual-Polarity Token Table)

Both **Kraft Newsprint Paper (`:root`, default Light Mode)** and **Soot Carbon Nocturne (`.dark`)** enforce strict duotone print clarity while separating raw decorative vermilion (`--cnv-red`) from AA-verified button fills (`--cnv-red-fill`) and readable text ink (`--cnv-red-text`).

| Token                 | `:root` (Kraft Newsprint Paper)      | `.dark` (Soot Carbon Nocturne) | Press & Structural Role                                    |
| :-------------------- | :----------------------------------- | :----------------------------- | :--------------------------------------------------------- |
| `--cnv-bg`            | `#efe6d5` (Kraft Newsprint)          | `#141312` (Soot Carbon Black)  | Primary uncoated broadsheet canvas (`.cnv-root`)           |
| `--cnv-bg-surface`    | `#e4d8c1` (Aged Broadsheet)          | `#1e1c1a` (Press Ink Dark)     | Secondary print trays, filter bars, and inactive tabs      |
| `--cnv-bg-elevated`   | `#f7f1e5` (Fresh Proof Sheet)        | `#282522` (Lead Type Slate)    | Primary content panels, form cards, and active inspectors  |
| `--cnv-bg-press`      | `#d8c8ab` (Pressed Stock)            | `#0d0c0b` (Deep Press Well)    | Switch channels and recessed registration strips           |
| `--cnv-ink`           | `#141312` (Soot Carbon Ink)          | `#efe6d5` (Kraft Newsprint)    | Monumental display headlines and primary copy              |
| `--cnv-ink-secondary` | `#2f2c28` (Charcoal Proof)           | `#d5cab6` (Warm Newsprint)     | Body commentary, curatorial essays, and table cells        |
| `--cnv-ink-muted`     | `#575045` (Sepia Lead)               | `#aca18e` (Aged Stock Ink)     | Plate metadata, print dates, and edition counts            |
| `--cnv-on-ink`        | `#efe6d5`                            | `#141312`                      | High-contrast inverse text inside solid `--cnv-ink` bands  |
| `--cnv-rule`          | `#141312`                            | `#e6dcc8`                      | `3px` (`--cnv-rule-width`) heavy broadsheet frame rules    |
| `--cnv-rule-subtle`   | `#bfb299`                            | `#433d36`                      | Interior hairline row separators inside press tables       |
| `--cnv-red`           | `#c92a1d` (Constructivist Vermilion) | `#dc382b` (Luminous Vermilion) | Signature diagonal wedges, SVG arrows, error frames        |
| `--cnv-red-fill`      | `#b82317`                            | `#c2271b`                      | AA-calibrated vermilion CTA button & stamp fill            |
| `--cnv-red-text`      | `#9c1e14`                            | `#ff7e73`                      | AA-calibrated vermilion kickers, labels, and form alerts   |
| `--cnv-on-red`        | `#faf6ee`                            | `#faf6ee`                      | Crisp cream ink strictly paired with `--cnv-red-fill`      |
| `--cnv-red-soft`      | `rgba(201, 42, 29, 0.13)`            | `rgba(220, 56, 43, 0.22)`      | Tinted vermilion wash for active table rows & callouts     |
| `--cnv-ochre`         | `#e0a526` (Press Signal Ochre)       | `#e0a526` (Press Signal Ochre) | Secondary stamp accent for registration marks & highlights |
| `--cnv-ochre-fill`    | `#e0a526`                            | `#e0a526`                      | High-contrast ochre callout badge & CTA fill               |
| `--cnv-ochre-text`    | `#6e4c07`                            | `#f0be4f`                      | AA-calibrated ochre label text on light/dark paper         |
| `--cnv-on-ochre`      | `#141312`                            | `#141312`                      | Mandatory carbon ink paired with `--cnv-ochre-fill`        |
| `--cnv-ochre-soft`    | `rgba(224, 165, 38, 0.24)`           | `rgba(224, 165, 38, 0.22)`     | Subtle warm stamp tint for edition tags                    |
| `--cnv-shadow-press`  | `5px 5px 0 #141312`                  | `5px 5px 0 #c92a1d`            | Signature zero-blur letterpress offset shadow              |
| `--cnv-shadow-red`    | `5px 5px 0 #c92a1d`                  | `5px 5px 0 #e6dcc8`            | Overprint offset shadow for primary hero broadsheets       |

---

## 3. Typography & CJK Discipline

Constructivist posters communicate from across a public square before inviting closer inspection. Display headlines compress tightly with tall condensed letterforms (`Anton` and `Barlow Condensed`), while Simplified Chinese resolves directly into bold geometric sans weights (`PingFang SC` / `Noto Sans SC` 700–900) so bilingual banners strike with equal visual mass.

| Role                    | Token / Class                             | Scale & Leading           | Weight & Tracking                                  | Usage                                                              |
| :---------------------- | :---------------------------------------- | :------------------------ | :------------------------------------------------- | :----------------------------------------------------------------- |
| **Broadsheet Display**  | `--cnv-font-display` (`.cnv-display`)     | `34px–58px` / `0.94–1.04` | `400` (`Anton`) / `900` CJK, `0.02em`, `UPPERCASE` | Hero poster slogans, exhibition titles, composite mastheads        |
| **Condensed Subhead**   | `--cnv-font-condensed` (`.cnv-condensed`) | `18px–26px` / `1.12`      | `700–800`, `0.04em`, `UPPERCASE`                   | Section headers, angled callout ribbons, card titles               |
| **Editorial UI Sans**   | `--cnv-font-ui`                           | `13px–15px` / `1.55–1.65` | `400–600`, `0`                                     | Bilingual curatorial copy, archive summaries, form fields          |
| **Press Registry Mono** | `--cnv-font-mono` (`.cnv-mono`)           | `10px–13px` / `1.4`       | `400–700`, `0.1em`, `tabular-nums`                 | Plate IDs (`PR24-01`), ink counts (`2-INK`), wedge angles (`-30°`) |

### Exact Font Stacks (`tokens.css`)

- `--cnv-font-display`: `"Anton", "Barlow Condensed", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--cnv-font-condensed`: `"Barlow Condensed", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--cnv-font-ui`: `"Space Grotesk", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--cnv-font-mono`: `"Space Mono", ui-monospace, "SF Mono", Menlo, monospace`
- All web fonts load via `brand.json` Google Fonts URLs (`display=swap`); zero `@import` inside `tokens.css` and zero local binary font files.

---

## 4. Layout Rhythm, Geometry & 390px Mobile Safety

1. **Diagonal Thrust Over Rigid Grid Scaffolding**: Anchor primary hero sections in an asymmetric `7 / 5` or `8 / 4` two-column broadsheet frame (`.cnv-press-frame`) intersected by a bold diagonal vermilion wedge SVG or a rotated uppercase callout band (`-rotate-1`).
2. **Paper Grain & Overprint Texture Layering**: Combine `.cnv-halftone` (subtle `10px` radial lithograph screen dots) on the outer canvas with `.cnv-diagonal-band` (`-35deg` red stripe hatch) on header rails, empty states, and section dividers.
3. **Cut-Edge `0px` Geometry (`--cnv-radius-cut`)**: Every card, button, badge, and input holds crisp guillotine-cut `0px` corners, reserving polygonal diagonals solely for `.cnv-wedge-right` pointer badges and SVG plates.
4. **390px & 540px Narrow Viewport Safety**:
   - Every view wraps inside `<div className="cnv-root min-h-full w-full overflow-x-hidden">`, preventing any rotated callout strip or `5px` offset shadow from causing horizontal overflow.
   - All grid and flex items carry `min-w-0` so oversized uppercase `Anton` headlines wrap gracefully on narrow screens.
   - Multi-column press ledgers sit inside `overflow-x-auto` containers with a structured `min-w-[540px]` table.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **`CnvBroadsheetPanel`**: Heavy `3px` (`--cnv-rule-width`) letterpress frame with optional diagonal stripe header bar, vermilion or carbon offset shadow (`--cnv-shadow-press` / `--cnv-shadow-red`), and monospace plate stamp.
- **`CnvButton`**: Sharp `0px` letterpress action block in `red`, `ink`, `ochre`, `surface`, and `wedge` (polygonal directional pointer via `.cnv-wedge-right`) variants; collapses its `5px` offset shadow to `--cnv-shadow-strike` in `90ms` on press.
- **`CnvInput`**: Heavy `3px`-bordered input field switching to `--cnv-red` with `aria-invalid="true"` and an immediate vermilion `role="alert"` stamp on validation failure.
- **`CnvBadge`**: Crisp uppercase stamp with optional polygonal wedge silhouette (`wedge` prop) and high-contrast duotone ink.
- **`CnvTabs` & `CnvSwitch`**: Heavy carbon-framed tab strips and square mechanical toggle latches with vermilion active states.
- **`CnvLoader`**: Angled `-18deg` vermilion press-roller sweep bar (`.cnv-press-sweep`) honoring `prefers-reduced-motion`.
- **`CnvIcon` & `CnvAgitPlate`**: Bold `2.2px` (`--cnv-icon-stroke`) `lucide-react` icons paired with six clean-room Constructivist SVG compositions (`red-wedge`, `megaphone-beam`, `diagonal-press`, `photomontage-frame`, `kiosk-tower`, `gear-axis`).

### Seven-State Interaction Matrix

| Component       | Default                                    | Hover                              | Active / Focus-Visible                                                              | Disabled / Loading / Error                                                |
| :-------------- | :----------------------------------------- | :--------------------------------- | :---------------------------------------------------------------------------------- | :------------------------------------------------------------------------ |
| **`CnvButton`** | `3px` `--cnv-rule`, `--cnv-shadow-press`   | Shifts `-1px, -1px` crisp emphasis | Strikes to `translate(4px, 4px)` + `--cnv-shadow-strike`; `2px` `--cnv-red` outline | `disabled`: `opacity: 0.45`; `loading`: `aria-busy="true"` + inline sweep |
| **`CnvInput`**  | `--cnv-bg-elevated`, `3px` `--cnv-rule`    | High-contrast border               | Focus outline `2px solid var(--cnv-red)` (`2px` offset)                             | `error`: `--cnv-red` border + `role="alert"` in `--cnv-red-text`          |
| **`CnvSwitch`** | `--cnv-bg-press` track, `3px` `--cnv-rule` | Carbon frame crisp                 | Active fill `--cnv-red-fill`, cream latch block shifts right                        | `disabled`: `opacity: 0.45`, `cursor-not-allowed`                         |
| **`CnvTabs`**   | `--cnv-bg-surface`, `3px` divider          | Surface steps to elevated          | Active tab fills `--cnv-red-fill` or `--cnv-ink` with inverse ink                   | Keyboard `focus-visible` outline in `--cnv-red`                           |

### Mechanical Press Motion Tokens (`--cnv-ease-press`)

| Token              | Value                                         | Purpose                                                            |
| :----------------- | :-------------------------------------------- | :----------------------------------------------------------------- |
| `--cnv-dur-strike` | `90ms` with `cubic-bezier(0.22, 1, 0.36, 1)`  | Button press depression and color stamp toggle (`.cnv-transition`) |
| `--cnv-dur-shift`  | `210ms` with `cubic-bezier(0.22, 1, 0.36, 1)` | Toggle latch translation and poster angle selector                 |
| `--cnv-dur-plate`  | `360ms` with `cubic-bezier(0.22, 1, 0.36, 1)` | Diagonal broadsheet panel entry (`.cnv-wedge-thrust`)              |

All animations and transitions reduce to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every text, badge, and button foreground/background pair in both **Kraft Newsprint Paper (`:root`)** and **Soot Carbon Nocturne (`.dark`)** exceeds **WCAG 2.1 AA (`>= 4.5:1`)**:

- **Carbon & Newsprint Ink Hierarchy**:
  - Light (`:root`): `--cnv-ink` (`#141312`) on `--cnv-bg` (`#efe6d5`) = **`14.98:1`** (AAA); `--cnv-ink-muted` (`#575045`) on `--cnv-bg-surface` (`#e4d8c1`) = **`5.78:1`** (AA+).
  - Dark (`.dark`): `--cnv-ink` (`#efe6d5`) on `--cnv-bg` (`#141312`) = **`14.98:1`** (AAA); `--cnv-ink-muted` (`#aca18e`) on `--cnv-bg-elevated` (`#282522`) = **`5.98:1`** (AA+).
- **Vermilion Red & Signal Ochre Pairings**:
  - Vermilion CTA: `--cnv-on-red` (`#faf6ee`) on `--cnv-red-fill` (`#b82317` Light / `#c2271b` Dark) = **`5.92:1`** Light / **`5.41:1`** Dark.
  - Vermilion Labels: `--cnv-red-text` (`#9c1e14` on `#e4d8c1` = **`5.83:1`** Light; `#ff7e73` on `#282522` = **`6.19:1`** Dark).
  - Signal Ochre CTA: `--cnv-on-ochre` (`#141312`) on `--cnv-ochre-fill` (`#e0a526`) = **`8.47:1`** (AAA) in both modes.
  - Signal Ochre Text: `--cnv-ochre-text` (`#6e4c07` on `#e4d8c1` = **`5.52:1`** Light; `#f0be4f` on `#282522` = **`8.93:1`** Dark).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** dilute the duotone palette with neon cyan, electric purple, soft blues, or rainbow gradients — stick rigorously to kraft newsprint, soot carbon black, vermilion red, and minimal press ochre.
2. **DO NOT** apply rounded SaaS corners (`rounded-lg`, `rounded-full`) or blurred elevation shadows (`shadow-lg`, `backdrop-blur`) — every surface has guillotine `0px` edges and hard solid letterpress offsets.
3. **DO NOT** let rotated banners or diagonal wedges overflow `390px` mobile screens — keep angles disciplined (`-1deg` to `-3deg` on HTML strips, SVG wedges contained inside `viewBox`) and always keep `overflow-x-hidden` on the root wrapper.
4. **DO NOT** use raw bright `#c92a1d` vermilion or `#e0a526` ochre as small light-mode body text; always route colored copy through `--cnv-red-text` (`#9c1e14`) and `--cnv-ochre-text` (`#6e4c07`).
5. **DO NOT** embed political propaganda slogans or historical state insignia — frame every scene around clean-room typography, book publishing, cinema posters, and architectural exhibition kiosks (_Red Wedge Press 24_).
6. **DO NOT** hardcode raw hex color values in React scenes (`primitives.tsx` or `examples/*.tsx`); use `--cnv-*` tokens exclusively so Light and Dark polarities switch cleanly.
7. **DO NOT** omit `overflow-x-auto` on tabular schedules or `min-w-0` on asymmetric grid columns.
