# Architectural Blueprint CAD — AI Coding Skill (`blueprint-cad`)

Use this skill to build **architectural drafting consoles, structural drawing registries, interactive CAD floorplan/elevation layer inspectors, engineering specification sheets, and licensed engineer stamp portals** grounded in Prussian blue cyanotype plates and Diazo white-print vellum.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All drafting surfaces, technical pen inks, grids, and architectural SVG layers resolve through `.dark` (Prussian Cyanotype Plate — default mode) and `:root` (Diazo White-Print Vellum — light mode):

| Token                 | `.dark` (Cyanotype — Default) | `:root` (Diazo White-Print) | Role                                                 |
| :-------------------- | :---------------------------- | :-------------------------- | :--------------------------------------------------- |
| `--bpt-bg`            | `#0a2540`                     | `#edf4fc`                   | Primary drafting canvas with `20px` / `100px` grid   |
| `--bpt-bg-surface`    | `#0d3b66`                     | `#e1ecf8`                   | Specification panels, toolbars, schedule cards       |
| `--bpt-bg-elevated`   | `#12487a`                     | `#f8fbff`                   | Focused inspector panels & Title Block cells         |
| `--bpt-bg-plate`      | `#071c32`                     | `#f5f9fe`                   | Architectural SVG floorplan & elevation plate        |
| `--bpt-ink`           | `#f4f9ff`                     | `#0a2540`                   | Primary drafting headlines & structural linework     |
| `--bpt-ink-secondary` | `#cfe4fa`                     | `#183d63`                   | Structural descriptions & schedule notes             |
| `--bpt-ink-muted`     | `#9ec4e8`                     | `#33587d`                   | Coordinate margins, scale codes & secondary metadata |
| `--bpt-rule`          | `rgba(214,236,255,0.28)`      | `rgba(10,37,64,0.24)`       | Standard `1px` cell dividers & table rules           |
| `--bpt-rule-strong`   | `rgba(244,249,255,0.62)`      | `rgba(10,37,64,0.56)`       | Double sheet borders & Title Block outer frames      |
| `--bpt-grid-minor`    | `rgba(173,218,255,0.1)`       | `rgba(13,59,102,0.09)`      | Pure-CSS `20px` fine coordinate grid lines           |
| `--bpt-grid-major`    | `rgba(220,240,255,0.24)`      | `rgba(10,37,64,0.22)`       | Pure-CSS `100px` major axis grid lines               |
| `--bpt-cyan`          | `#5ce1ff`                     | `#0d5c9e`                   | Active CAD vector accent & focus ring                |
| `--bpt-cyan-text`     | `#7ee8ff`                     | `#0a4b82`                   | AA+ dimension readouts & active callout labels       |
| `--bpt-cyan-fill`     | `#5ce1ff`                     | `#0d3b66`                   | Primary engineering action button (`--bpt-on-cyan`)  |
| `--bpt-amber-text`    | `#ffe08a`                     | `#7d4900`                   | MEP conduit badges & tolerance callout copy          |
| `--bpt-redline`       | `#ff6b6b`                     | `#c62828`                   | Engineer redline markup & validation borders         |
| `--bpt-redline-text`  | `#ffb3b3`                     | `#9e1b1b`                   | Accessible `role="alert"` redline error text         |
| `--bpt-dur-snap`      | `100ms`                       | `100ms`                     | Plotter detent snap (`--bpt-ease-plotter`)           |

Typography: `--bpt-font-display` (`Space Grotesk` + CJK sans), `--bpt-font-ui` (`Inter`), `--bpt-font-mono` (`IBM Plex Mono`, `tabular-nums`). Utilities: `.bpt-root`, `.bpt-grid`, `.bpt-grid-dense`, `.bpt-dim-rule`, `.bpt-crosshair`, `.bpt-transition`, `.bpt-plot-reveal`, `.bpt-reticle-spin`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<BlueprintCompassMark>`, `<BlueprintIcon>`, `<BlueprintSheetFrame>`, `<BlueprintDimensionLine>`, `<BlueprintTitleBlock>`, `<BlueprintButton>`, `<BlueprintInput>`, `<BlueprintBadge>`, `<BlueprintLoader>`, `<BlueprintToggle>`, `<BlueprintLayerToggle>`, `<BlueprintTabs>`, `<BlueprintFloorplanSvg>`.

1. **Default / Hover / Active**: Strictly orthogonal geometry (`--bpt-radius-none` `0px` on plates/tables, `--bpt-radius-sharp` `2px` on interactive inputs/buttons) and `100ms` plotter transitions via `.bpt-transition`. Zero soft rounded SaaS pills or bouncy springs.
2. **Focus-Visible**: Every interactive button, layer toggle, tab, input, and SVG callout node (`D-01`..`D-05`) applies `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bpt-cyan)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45` on `<BlueprintButton>` and `<BlueprintInput>`.
4. **Loading**: Pass `loading` to `<BlueprintButton>` (sets `aria-busy` and mounts `<BlueprintLoader size="xs" />`), or render `<BlueprintLoader label="..." />` during sheet plotting. Honors `prefers-reduced-motion`.
5. **Error**: `<BlueprintInput error="..." />` switches border to `var(--bpt-redline)`, sets `aria-invalid={true}`, and renders an accessible `role="alert"` redline message in `var(--bpt-redline-text)`.
6. **Empty**: Display a clear coordinate-bordered recovery panel on `--bpt-bg-surface` with a one-click reset button when sheet registry filters match zero drawings (see `examples/workspace.tsx`).

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Frame plates with corner registration crosshairs, semantic SVG layer tokens, and a Title Block
<BlueprintSheetFrame sheetCode="A-101" showCoordinates>
  <BlueprintDimensionLine measurement="1240 mm" label="CORRIDOR BAY" tone="cyan" />
  <BlueprintTitleBlock
    firm="VEKTOR DRAFTING ATELIER"
    project="PAVILION K-04"
    sheetCode="A-101"
    scale="1:50"
    revision="REV C"
  />
</BlueprintSheetFrame>

// DON'T: Use glowing neon drop shadows, rounded-full marketing pills, or uncalibrated hex ink
<div className="rounded-3xl bg-[#0a2540] shadow-[0_0_40px_cyan]">
  <span className="text-[#5ce1ff] bg-[#edf4fc]">Fails WCAG AA contrast in Diazo light mode</span>
</div>
```

- **Do** keep all copy 100% in-world (_Vektor Drafting Atelier_, structural schedules, tolerances `±2.0 mm`, `SCALE 1:50 · REV C`, MEP conduit layers, `VKT-*` engineer licenses).
- **Don't** hardcode dark-only white text without `--bpt-ink`, embed proprietary CAD brand logos, or omit `min-w-0` inside responsive drafting grids.

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every scene root in `<div className="bpt-root min-h-full w-full overflow-x-hidden">` so the pure-CSS dual-scale `20px` / `100px` coordinate drafting grid fills the viewport cleanly.
- Load `Space Grotesk`, `Inter`, `IBM Plex Mono`, and `Noto Sans SC` via the font URLs declared in `brand.json`.
- Add `min-w-0` to every grid/flex child and keep Title Block tables and SVG plates fluid (`w-full`) so `390px` mobile screens never experience horizontal overflow.
- Validate license authorization fields (`VKT-*` stamp ID, email, passkey length) before switching engineer approval states (see `examples/auth-and-settings.tsx`).
