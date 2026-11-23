# De Stijl Neoplastic — AI Coding Skill (`de-stijl-neoplastic`)

Use this skill to build **orthogonal museum archives, Neoplastic grid compositors, architectural furniture catalogs, and hyper-rational modernist tools** built exclusively from `3px`/`4px` black gridlines, asymmetric cadmium red / ultramarine blue / chrome yellow rectilinear planes, stark canvas white / obsidian dark surfaces, and zero curves or diagonals.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, ink, orthogonal beams, and WCAG 2.1 AA primary plane pairs resolve through `:root` (Stark Canvas White — default) and `.dark` (Nocturne Obsidian):

| Token                                   | `:root` (Light Default) | `.dark` (Nocturne Obsidian) | Role                                                         |
| :-------------------------------------- | :---------------------- | :-------------------------- | :----------------------------------------------------------- |
| `--dst-bg`                              | `#f8f7f2`               | `#0e0e0e`                   | Primary gallery canvas                                       |
| `--dst-bg-surface`                      | `#edebe3`               | `#171717`                   | Secondary modular bays & tabs                                |
| `--dst-bg-elevated`                     | `#ffffff`               | `#212120`                   | Elevated form cells & inspectors                             |
| `--dst-bg-neutral`                      | `#dcd9ce`               | `#2b2b29`                   | Counterbalance neutral planes & switch tracks                |
| `--dst-ink`                             | `#0d0d0d`               | `#f8f7f2`                   | Primary headlines, numerals & body copy                      |
| `--dst-ink-secondary`                   | `#2c2b28`               | `#d8d5cc`                   | Supporting copy & catalog descriptions                       |
| `--dst-ink-muted`                       | `#54524b`               | `#a8a499`                   | Metadata & proportion specs                                  |
| `--dst-on-ink`                          | `#f8f7f2`               | `#0e0e0e`                   | Inverse ink inside solid `--dst-ink` blocks                  |
| `--dst-grid`                            | `#0d0d0d`               | `#eceae2`                   | `3px` (`--dst-grid-line`) / `4px` (`--dst-grid-thick`) beams |
| `--dst-grid-subtle`                     | `#c6c3b7`               | `#3b3a36`                   | Interior hairline dividers inside cells                      |
| `--dst-red-fill` / `--dst-on-red`       | `#bf1b17` / `#ffffff`   | `#bf1b17` / `#ffffff`       | Cadmium red CTA plane (`6.20:1` AA+)                         |
| `--dst-red-text`                        | `#a81815`               | `#ff7d78`                   | AA cadmium red eyebrows & form alerts                        |
| `--dst-blue-fill` / `--dst-on-blue`     | `#1245a8` / `#ffffff`   | `#1a52bf` / `#ffffff`       | Ultramarine CTA plane (`8.60:1` / `6.99:1`)                  |
| `--dst-blue-text`                       | `#103a8f`               | `#7db0ff`                   | AA ultramarine tags & links                                  |
| `--dst-yellow-fill` / `--dst-on-yellow` | `#f2c314` / `#0d0d0d`   | `#f2c314` / `#0d0d0d`       | Chrome yellow action plane (`11.65:1` AAA)                   |
| `--dst-yellow-text`                     | `#735500`               | `#f5cf42`                   | AA ochre/chrome metadata labels                              |
| `--dst-radius-none`                     | `0px`                   | `0px`                       | Mandatory zero-curve geometry everywhere                     |
| `--dst-dur-lock`                        | `100ms`                 | `100ms`                     | Axial lock duration (`--dst-ease-ortho`)                     |

Typography: `--dst-font-display` (`Jost` + `Archivo Black` + CJK sans), `--dst-font-ui` (`DM Sans`), `--dst-font-mono` (`IBM Plex Mono`, `tabular-nums`). Utilities: `.dst-root`, `.dst-display`, `.dst-mono`, `.dst-ortho-mesh`, `.dst-beam-box`, `.dst-beam-thick`, `.dst-plane-shadow`, `.dst-transition`, `.dst-plane-settle`, `.dst-beam-scan`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<DstNeoplasticMark>`, `<DstIcon>`, `<DstOrthoPlate>`, `<DstGridFrame>`, `<DstPlaneButton>`, `<DstOrthoInput>`, `<DstPlaneBadge>`, `<DstOrthoLoader>`, `<DstOrthoTabs>`, `<DstOrthoSwitch>`.

1. **Zero Curves & Zero Diagonals**: Every button, badge, switch thumb, loader, and input uses `border-radius: var(--dst-radius-none)` (`0px`). Never use `rounded-full` or diagonal CSS transforms.
2. **Focus-Visible**: Every interactive control enforces `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dst-blue)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45` on buttons, inputs, and switches.
4. **Loading**: Pass `loading` to `<DstPlaneButton>` (`aria-busy="true"`) or render `<DstOrthoLoader />` (pure horizontal axial scanning bar, zero circular spinners).
5. **Error**: `<DstOrthoInput error="..." />` sets `aria-invalid={true}`, switches border to `var(--dst-red)`, and displays a `role="alert"` line in `var(--dst-red-text)`.
6. **Empty**: Frame empty search results inside a `3px` `--dst-grid` box with a three-plane neutral/primary proportion bar and a one-click reset CTA.

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Pure 0px orthogonal frame, chrome yellow paired with --dst-on-yellow, AA --dst-yellow-text label
<DstGridFrame accent="yellow" code="LN17-04" title="SCHRÖDER PLAN">
  <p className="dst-mono text-xs text-[var(--dst-yellow-text)]">BEAM 4PX · RATIO 3:5:8</p>
  <DstPlaneButton variant="yellow">Inspect Composition</DstPlaneButton>
</DstGridFrame>

// DON'T: Circles, rounded pills, rotated badges, blurred shadows, or yellow text on white
<div className="rounded-xl shadow-md rotate-2 bg-[#ffffff]">
  <span className="rounded-full text-[#f2c314]">Violates De Stijl orthogonal & WCAG laws</span>
</div>
```

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every root view in `<div className="dst-root min-h-full w-full overflow-x-hidden">`.
- Keep all CSS custom properties strictly under `--dst-*` so both Light (`:root`) and Dark (`.dark`) polarities swap cleanly without hardcoded hex overrides.
- Place `min-w-0` on every asymmetric grid child and wrap data tables in `overflow-x-auto` so `3px`/`4px` beams never clip at `390px` mobile width.
- Always validate inputs with clear `role="alert"` feedback before advancing studio authentication states.
