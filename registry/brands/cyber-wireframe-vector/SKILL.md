# Cyber Wireframe Vector — AI Coding Skill (`cyber-wireframe-vector`)

Use this skill to craft **1982 Vectrex / Tron / Tektronix oscilloscope consoles, 3D calligraphic wireframe editors, pure-outline vector diagnostics, and technical blueprint-drafting interfaces** governed by deep cathode pitch-black (`#05080c` / `#0a1118`), razor-thin `1px` Phosphor Cyan (`#3bf4fb`) & Vector Emerald (`#47f58b`) polygons, zero solid fills, and crisp technical drafting light mode (`#f2f7fa` / `#ffffff`).

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, hollow wireframes, inks, and live dual-beam channels resolve via `.dark` (Cathode Pitch-Black CRT — default), `:root` (Technical Blueprint-Drafting Light), and channel classes (`.vct-beam-cyan`, `.vct-beam-emerald`):

| Token                 | `.dark` (Cathode CRT)  | `:root` (Drafting Light) | Role                                                 |
| :-------------------- | :--------------------- | :----------------------- | :--------------------------------------------------- |
| `--vct-bg`            | `#05080c`              | `#f2f7fa`                | Primary cathode / drafting canvas (`.vct-root`)      |
| `--vct-bg-deep`       | `#030508`              | `#e6eff5`                | Recessed oscilloscope graticule & input chamber      |
| `--vct-bg-card`       | `#0a1118`              | `#ffffff`                | Hollow `1px` `.vct-wireframe` viewport container     |
| `--vct-bg-surface`    | `#0f1924`              | `#edf4f8`                | Secondary vector instrument frame                    |
| `--vct-bg-active`     | `#152534`              | `#dfecf4`                | Focused vertex row & active opcode line              |
| `--vct-ink`           | `#ebfeff`              | `#061822`                | Primary vector titles & coordinate numerals          |
| `--vct-ink-sub`       | `#bfe8ee`              | `#1a3545`                | Technical descriptions & beam parameters             |
| `--vct-ink-muted`     | `#91bdca`              | `#395466`                | Graticule captions & helper copy (`>=6.62:1`)        |
| `--vct-border`        | `#1d3c4d`              | `#9ebcc9`                | Inactive `1px` wireframe divider                     |
| `--vct-border-strong` | `#306a80`              | `#4b7a91`                | Emphasized `1px` polygon frame perimeter             |
| `--vct-cyan-text`     | `#3bf4fb`              | `#005568`                | AA Phosphor Cyan text & default vector beam          |
| `--vct-cyan-fill`     | `#3bf4fb`              | `#005568`                | Inverted active cyan trigger (`--vct-on-cyan`)       |
| `--vct-emerald-text`  | `#47f58b`              | `#065e33`                | AA Vector Emerald oscilloscope trace & status        |
| `--vct-emerald-fill`  | `#47f58b`              | `#065e33`                | Inverted active emerald trigger (`--vct-on-emerald`) |
| `--vct-amber-text`    | `#ffd15c`              | `#784100`                | AA beam overdrive & timing warning                   |
| `--vct-crimson-text`  | `#ff8f99`              | `#9e1828`                | AA deflection fault & validation alert               |
| `--vct-beam`          | `var(--vct-cyan)`      | `var(--vct-cyan)`        | Active beam border & focus ring                      |
| `--vct-beam-text`     | `var(--vct-cyan-text)` | `var(--vct-cyan-text)`   | Active beam AA readable label                        |
| `--vct-radius-frame`  | `2px`                  | `2px`                    | Sharp calligraphic corner geometry                   |
| `--vct-dur-sweep`     | `5.6s`                 | `5.6s`                   | Perspective 3D wire-mesh sweep cycle                 |

Typography: `--vct-font-display` (`Orbitron` + CJK sans), `--vct-font-ui` (`IBM Plex Sans` + CJK sans), `--vct-font-mono` (`JetBrains Mono`, `Share Tech Mono`, `tabular-nums`). Utilities: `.vct-root`, `.vct-wireframe`, `.vct-wireframe-active`, `.vct-chamber`, `.vct-display`, `.vct-mono`, `.vct-transition`, `.vct-horizon-plane`, `.vct-mesh-sweep`, `.vct-beam-blink`, `.vct-vector-spin`, `.vct-frame-draw`.

---

## 2. Core Primitives & Pure-Outline 7-State Rules (`primitives.tsx`)

Exported primitives: `<VctPolyMark>`, `<VctWireframeBox>`, `<VctHorizonMesh>`, `<VctScopePlot>`, `<VctBeamPicker>`, `<VctIcon>`, `<VctLoader>`, `<VctButton>`, `<VctBadge>`, `<VctInput>`, `<VctToggle>`, `<VctTabs>`.

1. **Zero-Solid-Fill Wireframe Discipline**: Cards, inputs, badges, and default buttons use hollow interiors (`--vct-bg-card` or `transparent`) framed by razor-thin `1px` outlines (`--vct-border-strong` or `--vct-beam`) with sharp `2px` vertices and optional corner `+` ticks. Reserve inverted beam fill (`--vct-beam-fill` + `--vct-on-beam`) strictly for active selected tabs or primary triggers.
2. **Focus-Visible**: Every interactive element displays `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vct-beam)]`.
3. **Disabled / Loading / Error**: `<VctButton>` drops to `opacity-45` when disabled and swaps in `<VctLoader>` + `aria-busy` while loading; `<VctInput error="..." />` marks `aria-invalid` and renders `role="alert"` in `--vct-crimson-text`.

---

## 3. Do / Don't Guardrails

```tsx
// DO: Scope .vct-root + dual-beam channel and build hollow 1px wireframe panels with vertex crosshairs
<div className={`vct-root ${vctBeamClass(beam)} min-h-full w-full overflow-x-hidden`}>
  <VctWireframeBox active showCrosshairs>
    <VctButton variant="outline">EXECUTE DRAW_VEC</VctButton>
  </VctWireframeBox>
</div>

// DON'T: Paint solid neon gradient blobs or raw #3bf4fb phosphor text over drafting-light paper
<div className="rounded-3xl bg-gradient-to-r from-cyan-500 to-emerald-400">
  <span className="text-[#3bf4fb]">Violates pure line-art & contrast</span>
</div>
```

---

## 4. Integration Checklist

- Mount `.vct-root` and `.vct-beam-<channel>` (`cyan` | `emerald`) on every scene root.
- Load `Orbitron`, `IBM Plex Sans`, `JetBrains Mono`, `Share Tech Mono`, and `Noto Sans SC` via `brand.json`.
- Wrap all vertex matrices, opcode streams, and JSON deflection configs in `overflow-x-auto` inside `min-w-0` containers for clean `390px` viewports.
