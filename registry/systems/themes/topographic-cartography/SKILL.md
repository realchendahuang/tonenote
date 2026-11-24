# Topographic Cartography — AI Coding Skill (`topographic-cartography`)

Use this skill to build **scientific geospatial atlases, field-survey workspaces, alpine elevation dashboards, environmental archives, and high-precision editorial publications** rooted in USGS 7.5-minute quadrangle maps and Swisstopo / Eduard Imhof topographic relief cartography — uniting crisp pure-SVG contour lines, hypsometric altitude tint scales, alpine blue hydrography, coordinate margin rulers, and a tactical night-survey dark mode.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All hypsometric altitude bands, contour weights, and cartographic accents resolve cleanly across `:root` (Daylight Topographic Sheet — default) and `.dark` (Night-Survey Tactical Map):

| Token                                   | `:root` (Daylight Map Sheet) | `.dark` (Night-Survey Tactical) | Role                                                             |
| :-------------------------------------- | :--------------------------- | :------------------------------ | :--------------------------------------------------------------- |
| `--tpo-bg`                              | `#f6f2e6`                    | `#11181b`                       | Warm parchment ridge canvas / night tactical slate               |
| `--tpo-bg-surface`                      | `#ece7d8`                    | `#182226`                       | Survey collar, filter bars, and map legend trays                 |
| `--tpo-bg-elevated`                     | `#fbf9f1`                    | `#202d32`                       | Elevated map plates, inset boxes, and datum cards                |
| `--tpo-bg-lowland`                      | `#e5ecdc`                    | `#172521`                       | Hypsometric sage lowland elevation band (`0–600m`)               |
| `--tpo-bg-recess`                       | `#dfe5d4`                    | `#0c1214`                       | Recessed compass/coordinate wells and switch tracks              |
| `--tpo-bg-alpine`                       | `#dfe9f0`                    | `#14232e`                       | High-altitude glacial & hydrography basin wash                   |
| `--tpo-ink`                             | `#182321`                    | `#edf0e8`                       | Primary engraved map typography (`14.42:1` / `15.58:1`)          |
| `--tpo-ink-secondary`                   | `#2f3e3a`                    | `#c6cfc8`                       | Editorial field notes and legend body copy                       |
| `--tpo-ink-muted`                       | `#4a5a54`                    | `#99a9a3`                       | Coordinate ticks, scale labels (`>= 5.66:1` / `5.77:1`)          |
| `--tpo-on-ink`                          | `#fbf9f1`                    | `#11181b`                       | Inverse ink inside engraved charcoal CTA slabs                   |
| `--tpo-border` / `--tpo-border-strong`  | `#c5bfa9` / `#6b6656`        | `#2c3d43` / `#536970`           | Hairline graticule seam & outer map neatline border              |
| `--tpo-contour` / `--tpo-contour-index` | `#9a7d56` / `#664928`        | `#8d7452` / `#cfa870`           | `20m` intermediate contour & `100m` index contour                |
| `--tpo-hydro` / `--tpo-on-hydro`        | `#1c5d8c` / `#fbf9f1`        | `#6eb8e8` / `#0c1214`           | Alpine blue hydrography primary CTA (`6.65:1` / `8.71:1`)        |
| `--tpo-hydro-text`                      | `#175079`                    | `#83c4ee`                       | AA hydrography links, rivers, and active states                  |
| `--tpo-sepia` / `--tpo-on-sepia`        | `#7a5329` / `#fbf9f1`        | `#d4aa6e` / `#11181b`           | Contour sepia badge & elevation highlight fill                   |
| `--tpo-sepia-text`                      | `#6a461f`                    | `#e0b97e`                       | AA sepia elevation labels and contour numerals                   |
| `--tpo-pine` / `--tpo-on-pine`          | `#2e5a3c` / `#f6f2e6`        | `#7ec296` / `#0c1214`           | USGS woodland green fill & verified status (`7.10:1` / `9.03:1`) |
| `--tpo-beacon` / `--tpo-on-beacon`      | `#a83424` / `#fbf9f1`        | `#f0806e` / `#11181b`           | Triangulation station & error alert fill (`6.26:1` / `6.85:1`)   |
| `--tpo-radius-plate`                    | `2px`                        | `2px`                           | Precision trimmed map-sheet corner geometry                      |
| `--tpo-dur-plate`                       | `280ms`                      | `280ms`                         | Damped compass transition (`--tpo-ease-survey`)                  |

Typography: `--tpo-font-serif` (`Source Serif 4` + `Noto Serif SC` + CJK), `--tpo-font-sans` (`IBM Plex Sans` + CJK), `--tpo-font-mono` (`JetBrains Mono`, `tabular-nums`). Utilities: `.tpo-root`, `.tpo-serif`, `.tpo-mono`, `.tpo-graticule-bg`, `.tpo-hypsometric-bar`, `.tpo-ruler-ticks`, `.tpo-neatline`, `.tpo-recess`, `.tpo-transition`, `.tpo-plate-reveal`, `.tpo-survey-sweep`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<TpoSurveyMark>`, `<TpoIcon>`, `<TpoCompassRose>`, `<TpoScaleBar>`, `<TpoContourPlate>`, `<TpoMapFrame>`, `<TpoButton>`, `<TpoInput>`, `<TpoBadge>`, `<TpoLoader>`, `<TpoTabs>`, `<TpoSwitch>`.

1. **Map Neatline Discipline**: Major panels use `<TpoMapFrame>` with crisp `1px` `--tpo-border-strong` outer collars, coordinate metadata (`46°32'N 07°59'E`), and hairline `.tpo-ruler-ticks` — never glossy blur cards or cartoonish offset shadows.
2. **Focus-Visible**: Every interactive control declares `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--tpo-hydro)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45`.
4. **Loading**: `<TpoButton loading>` sets `aria-busy="true"` with a vernier spinner; standalone plate loads render `<TpoLoader />` (`tpo-survey-sweep` animated scan bar inside a recessed datum slot).
5. **Error**: `<TpoInput error="..." />` marks `aria-invalid={true}`, outlines in `var(--tpo-beacon)`, and announces `role="alert"` in `var(--tpo-beacon-text)`.
6. **Empty**: Render a recessed `.tpo-recess` survey box with a compass/benchmark glyph and a one-click reset action to restore filtered quadrangles.

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Double-ruled map frame, tabular lat/lon coordinates, alpine hydrography primary CTA & hypsometric band
<TpoMapFrame sheetNo="QUAD 1249 · 1:25,000" coords="46°32'18&quot;N 07°59'04&quot;E" title="Aletsch Ridge">
  <p className="tpo-mono text-xs text-[var(--tpo-sepia-text)]">CONTOUR INTERVAL 20M · INDEX 100M</p>
  <TpoButton variant="hydro">Inspect Elevation Profile</TpoButton>
</TpoMapFrame>

// DON'T: Cyberpunk neon green radar glow, pill-rounded glassy SaaS cards, or hardcoded dark hex
<div className="rounded-3xl bg-[#00ff88]/10 shadow-[0_0_24px_#00ff88] backdrop-blur-xl">
  <span>Violates classical USGS/Swisstopo cartographic discipline</span>
</div>
```

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every view root in `<div className="tpo-root min-h-full w-full overflow-x-hidden">`.
- Route all map fills, contour strokes, and badges strictly through `--tpo-*` custom properties so Daylight Parchment (`:root`) and Night-Survey Tactical (`.dark`) invert cleanly with zero broken contrast.
- Place `min-w-0` on every flex/grid column and wrap benchmark coordinate ledgers in `overflow-x-auto` (`min-w-[560px]`) so `390px` viewports stay completely free of page-level horizontal scroll.
