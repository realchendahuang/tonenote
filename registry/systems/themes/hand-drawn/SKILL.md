# Hand-Drawn Sketch & Paper Notebook — Executable AI Skill (`hand-drawn`)

Use this skill when designing collaborative whiteboards, indie notebooks, study journals, or brainstorming workspaces in the **Hand-Drawn Sketch** movement: warm cream dot/grid paper (`#fcfaf2`) and Slate Chalkboard (`#1c1e24`) polarity, organic wobbly pen contours, four highlighter marker washes with calibrated dark-mode inks, washi masking tape, and playful pencil-bounce physics.

---

## 1. Verified Token Quick Reference (`tokens.css`)

| CSS Variable                                                      | Light (`:root`)                               | Dark (`.dark`)                                | Role                                              |
| :---------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- | :------------------------------------------------ |
| `--skt-bg` / `--skt-bg-surface` / `--skt-bg-elevated`             | `#fcfaf2` / `#f5f0e1` / `#fffef9`             | `#1c1e24` / `#252831` / `#2c303b`             | Paper sheet, kraft tray & pinned index slip       |
| `--skt-ink` / `--skt-ink-secondary` / `--skt-ink-muted`           | `#1f2328` / `#434952` / `#5b626d`             | `#f4f2ea` / `#d5d2c8` / `#a4a8b3`             | Graphite / chalk typography hierarchy             |
| `--skt-stroke` / `--skt-stroke-soft`                              | `#24292f` / `#9aa0a6`                         | `#e4e1d6` / `#5f6474`                         | `2px` wobbly ink outlines & dashed dividers       |
| `--skt-accent` / `--skt-accent-ink` / `--skt-pen-red`             | `#1d4ed8` / `#fffef9` / `#b91c1c`             | `#7cc4fa` / `#16181e` / `#fca5a5`             | Focus pen ring, spinner badge & red-pen error ink |
| `--skt-hl-yellow` / `--skt-hl-yellow-ink`                         | `#fff07c` / `#1f2328`                         | `#4b4218` / `#fef08a`                         | Butter highlighter fill & foreground ink          |
| `--skt-hl-mint` / `--skt-hl-mint-ink`                             | `#b7f4d8` / `#143326`                         | `#163f31` / `#a7f3d0`                         | Mint marker fill & success slip ink               |
| `--skt-hl-coral` / `--skt-hl-coral-ink`                           | `#ffc2d1` / `#3c1421`                         | `#4c202d` / `#fecdd3`                         | Coral priority / error surface & foreground ink   |
| `--skt-hl-sky` / `--skt-hl-sky-ink`                               | `#bae6fd` / `#102a43`                         | `#17374c` / `#bae6fd`                         | Sky diagram node fill & ink                       |
| `--skt-shadow` / `--skt-shadow-sm`                                | `3px 3px 0px #24292f` / `2px 2px 0px #24292f` | `3px 3px 0px #0d0f14` / `2px 2px 0px #0d0f14` | Hard ink offset shadow (zero blur)                |
| `--skt-radius-wobble` / `--skt-radius-neat` / `--skt-radius-wild` | Dual-axis organic pen radii                   | Same                                          | Sketch roughness contour presets                  |
| `--skt-dur-jot` / `--skt-dur-bounce` / `--skt-dur-draw`           | `140ms` / `340ms` / `460ms`                   | Same                                          | Press offset, pencil spring & SVG stroke draw     |

Paper surface utilities: `.skt-paper-dots`, `.skt-paper-grid`, `.skt-paper-plain`, `.skt-wobble`, `.skt-wobble-alt`, `.skt-wobble-neat`, `.skt-wobble-wild`, `.skt-bounce`, `.skt-wiggle`, `.skt-pop`, `.skt-stroke-draw`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<SketchMark>`, `<SketchIcon>`, `<SketchUnderline>`, `<SketchArrow>`, `<SketchDoodle>`, `<SketchHighlight>`, `<SketchTape>`, `<SketchButton>`, `<SketchSpinner>`, `<SketchInput>`, `<SketchPaperSwitcher>`, `<SketchStickyNote>`, `<SketchToggle>`, `<SketchPaperSurface>` (plus `HIGHLIGHTER_TOKENS`, `roughnessClass`).

| State             | Required Hand-Drawn Implementation                                                                                                                                                           |
| :---------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Default**       | `.skt-wobble` / `.skt-wobble-neat` `2px` ink borders + hard offset `--skt-shadow-sm` + `2px` rounded `<SketchIcon>`.                                                                         |
| **Hover**         | Subtle `-translate-y-0.5` lift on buttons; tilted `<SketchStickyNote>` gently levels toward `0deg`.                                                                                          |
| **Active**        | Physical pen-press `active:translate-x-[2px] active:translate-y-[2px] active:shadow-none` in `140ms`.                                                                                        |
| **Focus-Visible** | Mandatory `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--skt-accent)]` on buttons/toggles and `focus-within:outline-2` on `<SketchInput>`.             |
| **Disabled**      | `disabled:opacity-45 disabled:cursor-not-allowed`.                                                                                                                                           |
| **Loading**       | `<SketchButton loading>` marks `aria-busy="true"` with an inline `.skt-stroke-draw` SVG scribble; standalone waits render `<SketchSpinner role="status" />`.                                 |
| **Error**         | `<SketchInput error="..." />` sets `aria-invalid="true"`, shifts outline/fill to `--skt-pen-red` / `--skt-hl-coral`, and announces via `role="alert"` in `--skt-pen-red` with `.skt-wiggle`. |

---

## 3. Movement Do / Don't Code Examples

### DO: Paired highlighter fill + ink tokens, hard ink shadows & red-pen validation

```tsx
<SketchPaperSurface paper="dots">
  <div className="skt-wobble p-5" style={{ backgroundColor: "var(--skt-bg-elevated)", boxShadow: "var(--skt-shadow)" }}>
    <SketchInput label="Notebook Email" value={email} error={emailError} onChange={...} />
    <SketchButton variant="yellow" loading={stamping}>Stamp Paper Slip</SketchButton>
  </div>
</SketchPaperSurface>
```

### DON'T: Blurry shadows, glassmorphism, or Light-Mode bright yellow with white text in Dark Mode

```tsx
// WRONG: destroys analog notebook materiality and breaks dark chalkboard legibility
<div className="rounded-xl bg-white/70 shadow-xl backdrop-blur-md">
  <span className="bg-[#fff07c] text-white">Important Note</span>
</div>
```

---

## 4. Host Integration & Anti-Breakage Checklist

1. **Chalkboard Polarity Safety**: Always pair `--skt-hl-yellow`, `--skt-hl-mint`, `--skt-hl-coral`, and `--skt-hl-sky` with `--skt-hl-yellow-ink`, `--skt-hl-mint-ink`, `--skt-hl-coral-ink`, and `--skt-hl-sky-ink` via `HIGHLIGHTER_TOKENS`; never place white text on raw `#fff07c`.
2. **Tilt Overflow Protection**: Keep sticky-note rotations within `±1.5deg` inside padded containers with `overflow-x-hidden` on `<SketchPaperSurface>` to avoid horizontal scroll on narrow screens.
3. **Fonts**: Load `Architects Daughter`, `Patrick Hand`, `JetBrains Mono`, and `Noto Sans SC` from `pack.json`; keep Chinese prose clean in sans-serif (`--skt-font-body`).
4. **Reduced Motion**: Preserve the `@media (prefers-reduced-motion: reduce)` block in `tokens.css` so `.skt-wiggle`, `.skt-pop`, and `.skt-stroke-draw` settle cleanly.
5. **Product Copy Discipline**: Express pen sizes in physical nib units (`0.4mm`, `0.7mm`, `1.2mm`) and keep checklists/tips grounded in real sketching & studying rather than CSS specs.
