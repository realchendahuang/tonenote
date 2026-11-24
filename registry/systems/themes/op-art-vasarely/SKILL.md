# Op Art Vasarely — AI Coding Skill (`op-art-vasarely`)

Use this skill to build **perceptual art galleries, kinetic sculpture archives, generative mathematics studios, optical research showcases, and high-contrast geometric editorial interfaces** rooted in 1960s Victor Vasarely & Bridget Riley Op Art — uniting monochrome optical moire and stepped-checker illusions, razor-sharp `2px` zero-radius framing, and surgical cobalt/vermilion optical focal squares across Gallery White and Chamber Obsidian polarity.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All optical gallery planes, moire pattern channels, and Vasarely focal square pigments resolve cleanly across `:root` (Optical Gallery Stark White — default Light) and `.dark` (Optical Chamber Obsidian):

| Token                                       | `:root` (Gallery White) | `.dark` (Chamber Obsidian) | Role                                                                |
| :------------------------------------------ | :---------------------- | :------------------------- | :------------------------------------------------------------------ |
| `--opa-bg`                                  | `#ffffff`               | `#0c0d10`                  | Primary stark optical canvas (`.opa-root`)                          |
| `--opa-bg-surface`                          | `#f4f4f6`               | `#14161c`                  | Secondary ledger headers, control strips, and filter trays          |
| `--opa-bg-elevated`                         | `#ffffff`               | `#1c1f28`                  | Framed `.opa-frame` optical plates, cards, and inputs               |
| `--opa-bg-recess`                           | `#e6e7ec`               | `#060709`                  | Recessed empty chambers, switch wells, and loader tracks            |
| `--opa-bg-band`                             | `#edf0f7`               | `#161d2e`                  | Cool cobalt-tinted phase header band                                |
| `--opa-ink`                                 | `#0c0d10`               | `#f7f7f9`                  | Primary optical obsidian/chalk ink (`19.43:1` / `18.16:1` AAA)      |
| `--opa-ink-secondary`                       | `#24262e`               | `#d2d4dc`                  | Exhibition essays, plate metadata, and form guidance                |
| `--opa-ink-muted`                           | `#4b4e59`               | `#a4a8b5`                  | Phase telemetry, captions, coordinates (`>= 6.71:1` / `6.93:1`)     |
| `--opa-on-ink`                              | `#ffffff`               | `#0c0d10`                  | Inverse foreground strictly inside `--opa-ink` slabs                |
| `--opa-border` / `--opa-border-strong`      | `#c5c8d1` / `#0c0d10`   | `#383d4d` / `#f7f7f9`      | Inner table divisions & bold `2px` sharp geometric outer frames     |
| `--opa-cobalt` / `--opa-on-cobalt`          | `#1240a8` / `#ffffff`   | `#73a9ff` / `#060709`      | Vasarely Cobalt primary focal CTA (`9.03:1` / `8.49:1` AAA)         |
| `--opa-cobalt-text`                         | `#0f3794`               | `#8cb9ff`                  | AA/AAA-verified cobalt coordinates, links, and active labels        |
| `--opa-vermilion` / `--opa-on-vermilion`    | `#c21c18` / `#ffffff`   | `#ff7a70` / `#060709`      | Kinetic Vermilion focal accent & error border (`6.05:1` / `7.94:1`) |
| `--opa-vermilion-text`                      | `#ad1713`               | `#ff948c`                  | AA-verified vermilion alerts (`role="alert"`) and parity tags       |
| `--opa-emerald` / `--opa-on-emerald`        | `#0b6b50` / `#ffffff`   | `#52dfa8` / `#060709`      | Parallax Emerald verified calibration fill (`6.50:1` / `11.98:1`)   |
| `--opa-gold` / `--opa-on-gold`              | `#f2c21a` / `#0c0d10`   | `#f2c21a` / `#0c0d10`      | Optical Gold focal slab strictly w/ `#0c0d10` (`11.57:1` AAA)       |
| `--opa-border-width` / `--opa-radius-frame` | `2px` / `0px`           | `2px` / `0px`              | Uncompromising razor-sharp 1960s perceptual geometry                |
| `--opa-dur-snap`                            | `120ms`                 | `120ms`                    | Discrete phase-step inversion snap (`--opa-ease-kinetic`)           |

Typography: `--opa-font-display` (`Syne` + `Plus Jakarta Sans` + CJK), `--opa-font-sans` (`Plus Jakarta Sans` + CJK), `--opa-font-mono` (`JetBrains Mono`, `tabular-nums`). Utilities: `.opa-root`, `.opa-display`, `.opa-mono`, `.opa-checker-field`, `.opa-moire-vertical`, `.opa-moire-wave`, `.opa-axon-grid`, `.opa-frame`, `.opa-recess`, `.opa-transition`, `.opa-phase-settle`, `.opa-moire-scan`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<OpaOpticalMark>`, `<OpaIcon>`, `<OpaPhaseScaleBar>`, `<OpaFocalPlaque>`, `<OpaIllusionPlate>`, `<OpaChamberFrame>`, `<OpaButton>`, `<OpaInput>`, `<OpaBadge>`, `<OpaLoader>`, `<OpaTabs>`, `<OpaSwitch>`.

1. **Perceptual Framing Discipline**: Major exhibition cards use `<OpaChamberFrame>` with `2px` `--opa-border-strong` boundaries, `0px` corners, hard offset shadows (`--opa-shadow-frame`), and optional restrained monochrome moire headers — keep reading containers solid (`--opa-bg-elevated`) so moire never vibrates behind prose.
2. **Focus-Visible**: Every interactive control declares `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--opa-cobalt)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45`.
4. **Loading**: `<OpaButton loading>` announces `aria-busy="true"` with a crisp geometric spinner; standalone calibration renders `<OpaLoader />` (`.opa-moire-scan`).
5. **Error**: `<OpaInput error="..." />` declares `aria-invalid={true}`, highlights in `var(--opa-vermilion)`, and outputs `role="alert"` copy in `var(--opa-vermilion-text)`.
6. **Empty**: Render an `.opa-recess` checker-framed chamber with a calibration icon and one-click reset button to restore filtered Op Art plates.

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Sharp 2px monochrome optical frame, calm reading surface, surgical Vasarely Cobalt focal action
<OpaChamberFrame code="ACL-65-01" phase="FREQ 18 HZ · 45°" title="Vega Spherical Parity" band="band">
  <p className="opa-mono text-xs text-[var(--opa-cobalt-text)]">ATELIER CINETIQUE LUMIERE · 1965</p>
  <OpaButton variant="cobalt">Invert Parity</OpaButton>
</OpaChamberFrame>

// DON'T: Soft rounded pills, glassmorphism blur, rapid strobing text, or raw white text on gold
<div className="rounded-3xl bg-[#f2c21a] text-white shadow-2xl backdrop-blur-lg">
  <span>Fails WCAG contrast and destroys 1960s Op Art geometric discipline</span>
</div>
```

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every scene root in `<div className="opa-root min-h-full w-full overflow-x-hidden">` so `4px`–`5px` hard offset shadows never trigger horizontal scroll.
- Route every monochrome plane, moire rule, and focal square strictly through `--opa-*` tokens so Gallery White (`:root`) and Chamber Obsidian (`.dark`) invert cleanly with zero contrast regressions.
- Apply `min-w-0` on every flex/grid column and wrap optical parameter ledgers inside `overflow-x-auto` (`min-w-[600px]`) for `390px` mobile safety.
