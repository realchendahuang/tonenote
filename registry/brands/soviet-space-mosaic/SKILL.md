# Soviet Space Mosaic — AI Coding Skill (`soviet-space-mosaic`)

Use this skill to build **aerospace heritage museums, astronomical observatories, monumental architectural archives, engineering telemetry showcases, and bold cosmic editorial interfaces** rooted in mid-century Cosmonaut smalt glass tile mosaics — uniting Cosmic Cobalt tilework, Cosmonaut Vermilion, Sputnik Brass-Gold, angular orbital trajectories, and monumental geometric slab typography across Travertine Stone and Orbital Basalt polarity.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All architectural travertine surfaces, orbital basalt night planes, and mid-century smalt tile pigments resolve cleanly across `:root` (Architectural Travertine — default Light) and `.dark` (Deep Orbital Basalt):

| Token                                          | `:root` (Travertine Light) | `.dark` (Orbital Basalt) | Role                                                                 |
| :--------------------------------------------- | :------------------------- | :----------------------- | :------------------------------------------------------------------- |
| `--svm-bg`                                     | `#f5f1e6`                  | `#101521`                | Architectural travertine stone / orbital basalt canvas (`.svm-root`) |
| `--svm-bg-surface`                             | `#ebe4d4`                  | `#171f30`                | Secondary filter headers, masonry ledges, and table heads            |
| `--svm-bg-elevated`                            | `#fdfbf5`                  | `#202b42`                | Framed `.svm-monument-frame` panels, mission plaques, and inputs     |
| `--svm-bg-recess`                              | `#dfd6c2`                  | `#090c14`                | Recessed empty bays, switch wells, and orbital loader channels       |
| `--svm-bg-band`                                | `#e5ecf7`                  | `#1a2844`                | Cosmic cobalt wash band for pavilion headers                         |
| `--svm-ink`                                    | `#141924`                  | `#f4f0e4`                | Deep basalt ink / warm travertine starlight (`15.58:1` / `16.01:1`)  |
| `--svm-ink-secondary`                          | `#283142`                  | `#d4d8e4`                | Exhibition essays, mural specifications, and form notes              |
| `--svm-ink-muted`                              | `#4b5466`                  | `#a4adc0`                | Orbital telemetry, apogee specs, captions (`>= 5.27:1` / `6.27:1`)   |
| `--svm-on-ink`                                 | `#fdfbf5`                  | `#101521`                | Inverse foreground strictly inside solid `--svm-ink` blocks          |
| `--svm-border` / `--svm-border-strong`         | `#c2b8a3` / `#141924`      | `#3a4866` / `#f2c554`    | Inner grout lines & monumental `2px` perimeter borders               |
| `--svm-cobalt` / `--svm-on-cobalt`             | `#14428a` / `#fdfbf5`      | `#7ab6ff` / `#090c14`    | Cosmic Cobalt smalt CTA fill (`9.33:1` / `9.27:1` AAA)               |
| `--svm-cobalt-text`                            | `#14428a`                  | `#94c4ff`                | AAA-verified cobalt telemetry codes, links, and active labels        |
| `--svm-vermilion` / `--svm-on-vermilion`       | `#b82218` / `#fdfbf5`      | `#ff7b70` / `#090c14`    | Cosmonaut Vermilion accent & error border (`6.19:1` / `7.74:1`)      |
| `--svm-vermilion-text`                         | `#a61e14`                  | `#ff948b`                | AA-verified vermilion alerts (`role="alert"`) and launch stamps      |
| `--svm-brass` / `--svm-on-brass`               | `#8a5a00` / `#fdfbf5`      | `#f2c554` / `#090c14`    | Sputnik Brass-Gold CTA fill (`5.73:1` / `12.00:1`)                   |
| `--svm-brass-tile` / `--svm-on-brass-tile`     | `#d9a426` / `#141924`      | `#f2c554` / `#090c14`    | Luminous metallic smalt gold tile slab (`>= 7.80:1` AAA)             |
| `--svm-pine` / `--svm-on-pine`                 | `#126152` / `#fdfbf5`      | `#58dcb8` / `#090c14`    | Telemetry Pine verified clearance fill (`7.10:1` / `11.49:1` AAA)    |
| `--svm-border-width` / `--svm-radius-monument` | `2px` / `2px`              | `2px` / `2px`            | Crisp carved architectural slab geometry                             |
| `--svm-dur-detent`                             | `130ms`                    | `130ms`                  | Solid stone-tile detent press (`--svm-ease-orbit`)                   |

Typography: `--svm-font-display` (`Chakra Petch` + `IBM Plex Sans` + CJK), `--svm-font-sans` (`IBM Plex Sans` + CJK), `--svm-font-mono` (`IBM Plex Mono`, `tabular-nums`). Utilities: `.svm-root`, `.svm-display`, `.svm-mono`, `.svm-tessera-grid`, `.svm-cobalt-mosaic`, `.svm-orbital-grid`, `.svm-monument-frame`, `.svm-recess`, `.svm-transition`, `.svm-mural-settle`, `.svm-orbit-sweep`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<SvmPavilionMark>`, `<SvmIcon>`, `<SvmBrassFrieze>`, `<SvmMissionPlaque>`, `<SvmMosaicMural>`, `<SvmMonumentFrame>`, `<SvmButton>`, `<SvmInput>`, `<SvmBadge>`, `<SvmLoader>`, `<SvmTabs>`, `<SvmSwitch>`.

1. **Architectural Grout Discipline**: Major pavilion panels mount inside `<SvmMonumentFrame>` (`2px` `--svm-border-strong` border, `2px` chamfered corner, `--svm-shadow-monument`), separated by brass-inlaid orbital friezes (`<SvmBrassFrieze>`).
2. **Focus-Visible**: Every interactive control declares `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--svm-cobalt)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45`.
4. **Loading**: `<SvmButton loading>` announces `aria-busy="true"` with a crisp spinner; standalone telemetry scanning renders `<SvmLoader />` (`.svm-orbit-sweep`).
5. **Error**: `<SvmInput error="..." />` marks `aria-invalid={true}`, borders in `var(--svm-vermilion)`, and announces `role="alert"` copy in `var(--svm-vermilion-text)`.
6. **Empty**: Render an `.svm-recess` tessera-gridded vault chamber with an orbital icon and one-click reset button to restore filtered space-mosaic records.

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Travertine/basalt architectural frame, Cosmic Cobalt tile action, tabular orbital telemetry
<SvmMonumentFrame code="ZOP-61-01" orbit="APOGEE 327 KM · 64.9°" title="Sputnik Orbital Frieze" band="band">
  <p className="svm-mono text-xs text-[var(--svm-cobalt-text)]">ZVEZDA ORBITAL PAVILION · SMALT GLASS</p>
  <SvmButton variant="cobalt">Inspect Tesserae</SvmButton>
</SvmMonumentFrame>

// DON'T: Soft rounded glass bubbles, white ink on bright brass gold, or 1920s tilted propaganda newsprint
<div className="rounded-3xl bg-[#d9a426] text-white shadow-xl backdrop-blur-md">
  <span>Fails WCAG contrast and violates mid-century architectural smalt mosaic monumentality</span>
</div>
```

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every scene root in `<div className="svm-root min-h-full w-full overflow-x-hidden">` so `5px` monumental offset shadows never trigger horizontal scroll.
- Route every cobalt tile, vermilion plume, brass inlay, and grout seam strictly through `--svm-*` tokens so Travertine Daylight (`:root`) and Orbital Basalt (`.dark`) invert cleanly with zero contrast regressions.
- Apply `min-w-0` on every flex/grid column and wrap mural catalog tables inside `overflow-x-auto` (`min-w-[600px]`) for `390px` mobile safety.
