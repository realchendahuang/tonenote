# Maritime Nautical Chart — AI Coding Skill (`maritime-nautical-chart`)

Use this skill to build **hydrographic atlases, maritime logistics ledgers, oceanographic dashboards, coastal pilotage guides, and precision editorial workspaces** rooted in Admiralty sea charts — uniting pale bathymetric seafoam and sandbank paper (`#F2F6F3` Light / `#0D1821` Dark), rhumb-line SVG compass roses, tabular depth-sounding numerals, lighthouse signal crimson, and maritime navy ink (`#143A5C` Light / `#82C4FA` Dark).

---

## 1. Verified Token Quick Reference (`tokens.css`)

All bathymetric surfaces, copperplate navy inks, and lighthouse signal accents resolve cleanly across `:root` (Daylight Admiralty Chart — default Light) and `.dark` (Night Bridge Hydrographic Plot):

| Token                                  | `:root` (Admiralty Light) | `.dark` (Night Bridge Dark) | Role                                                                  |
| :------------------------------------- | :------------------------ | :-------------------------- | :-------------------------------------------------------------------- |
| `--nrt-bg`                             | `#f2f6f3`                 | `#0d1821`                   | Pale bathymetric seafoam canvas / night bridge trench slate           |
| `--nrt-bg-surface`                     | `#e6eee9`                 | `#142330`                   | Shallow shelf margin bands, filter bars, and pilotage headers         |
| `--nrt-bg-elevated`                    | `#f9fcf9`                 | `#1c2f40`                   | Chart folio frames (`.nrt-neatline`) and illuminated plot cards       |
| `--nrt-bg-sandbank`                    | `#ede6d1`                 | `#23261d`                   | Drying shoal and sandbank buff tint band                              |
| `--nrt-bg-shoal`                       | `#dce9f0`                 | `#122a3d`                   | 5-fathom bathymetric contour tint band                                |
| `--nrt-bg-recess`                      | `#dde6e0`                 | `#081118`                   | Recessed sounding wells, compass binnacles, and switch channels       |
| `--nrt-ink`                            | `#102230`                 | `#ebf3f7`                   | Primary Admiralty copperplate ink (`14.88:1` L / `15.98:1` D)         |
| `--nrt-ink-secondary`                  | `#274154`                 | `#c3d6e2`                   | Pilotage essays and Notice to Mariners body copy                      |
| `--nrt-ink-muted`                      | `#425b6b`                 | `#98b2c4`                   | Tabular soundings, bearings, and coordinates (`>= 5.73:1` / `6.21:1`) |
| `--nrt-on-ink`                         | `#f9fcf9`                 | `#0d1821`                   | Inverse ivory/trench ink inside `--nrt-ink` CTA slabs                 |
| `--nrt-border` / `--nrt-border-strong` | `#bccbc3` / `#5c7482`     | `#284154` / `#4d6e85`       | Rhumb divider hairline & outer chart neatline frame                   |
| `--nrt-navy` / `--nrt-on-navy`         | `#143a5c` / `#f9fcf9`     | `#82c4fa` / `#081118`       | Maritime navy primary CTA (`11.36:1` Light / `10.17:1` Dark)          |
| `--nrt-navy-text`                      | `#143a5c`                 | `#99cffb`                   | AA-verified maritime links, active tabs, and soft navy badges         |
| `--nrt-signal` / `--nrt-on-signal`     | `#b02520` / `#f9fcf9`     | `#ff8078` / `#0d1821`       | Lighthouse signal crimson hazard & error fill (`6.49:1` / `7.36:1`)   |
| `--nrt-signal-text`                    | `#961d18`                 | `#ff9993`                   | AA-verified lighthouse alerts (`role="alert"`) and hazard tags        |
| `--nrt-kelp` / `--nrt-on-kelp`         | `#1d5c4c` / `#f9fcf9`     | `#6ad1b3` / `#081118`       | Starboard buoy safe-water status fill (`7.56:1` / `10.31:1`)          |
| `--nrt-brass` / `--nrt-on-brass`       | `#7d5616` / `#f9fcf9`     | `#e8be6b` / `#0d1821`       | Sextant brass datum badge fill (`6.32:1` / `10.27:1`)                 |
| `--nrt-radius-chart`                   | `2px`                     | `2px`                       | Precision Admiralty chart-sheet corner geometry                       |
| `--nrt-dur-bearing`                    | `320ms`                   | `320ms`                     | Liquid-damped binnacle curve (`--nrt-ease-compass`)                   |

Typography: `--nrt-font-serif` (`Cormorant Garamond` + `Noto Serif SC` + CJK), `--nrt-font-sans` (`IBM Plex Sans` + CJK), `--nrt-font-mono` (`JetBrains Mono`, `tabular-nums`). Utilities: `.nrt-root`, `.nrt-serif`, `.nrt-mono`, `.nrt-rhumb-bg`, `.nrt-bathymetry-bar`, `.nrt-minute-collar`, `.nrt-neatline`, `.nrt-recess`, `.nrt-transition`, `.nrt-chart-unroll`, `.nrt-sounding-sweep`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<NrtAdmiraltySeal>`, `<NrtIcon>`, `<NrtCompassRose>`, `<NrtSoundingScale>`, `<NrtSeaChartPlate>`, `<NrtChartFrame>`, `<NrtButton>`, `<NrtInput>`, `<NrtBadge>`, `<NrtLoader>`, `<NrtTabs>`, `<NrtSwitch>`.

1. **Admiralty Neatline Framing**: Anchor primary panels inside `<NrtChartFrame>` with crisp `1px` `--nrt-border-strong` collars, alternating `.nrt-minute-collar` latitude strips, and tabular coordinates — never neon sonar rings or blurred glass overlays.
2. **Focus-Visible**: Every interactive control uses `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nrt-navy)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45`.
4. **Loading**: `<NrtButton loading>` sets `aria-busy="true"` with a calm spinner; standalone chart loads use `<NrtLoader />` (`.nrt-sounding-sweep` scan bar inside a `.nrt-recess` binnacle slot).
5. **Error**: `<NrtInput error="..." />` marks `aria-invalid={true}`, outlines in `var(--nrt-signal)`, and renders `role="alert"` copy in `var(--nrt-signal-text)`.
6. **Empty**: Render a recessed `.nrt-recess` chart well with a clear icon and a one-click reset action to restore filtered folios.

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Admiralty neatline frame, italic sea-channel serif, tabular depth soundings & maritime navy CTA
<NrtChartFrame chartNo="NHO-1842 · BA 417" coords="50°04'18&quot;N 005°42'36&quot;W" title="Northreach Sound">
  <p className="nrt-mono text-xs text-[var(--nrt-navy-text)]">SOUNDINGS IN METRES · DATUM LAT</p>
  <NrtButton variant="navy">Plot Rhumb Bearing</NrtButton>
</NrtChartFrame>

// DON'T: Glowing sci-fi sonar UI, pill-rounded glassy cards, or hardcoded dark hexes
<div className="rounded-3xl bg-[#00e5ff]/10 shadow-[0_0_24px_#00e5ff] backdrop-blur-xl">
  <span>Violates classical Admiralty hydrographic print discipline</span>
</div>
```

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every scene root in `<div className="nrt-root min-h-full w-full overflow-x-hidden">`.
- Route all seafoam/sandbank fills, rhumb lines, compass strokes, and badges strictly through `--nrt-*` tokens so Daylight Admiralty (`:root`) and Night Bridge (`.dark`) invert cleanly.
- Place `min-w-0` on every flex/grid column and wrap depth-sounding tables in `overflow-x-auto` (`min-w-[560px]`) so `390px` viewports stay free of page-level horizontal scroll.
