# Neo-Brutalism / Raw High-Contrast — Executable AI Skill (`neo-brutalism`)

Use this skill when building indie creator storefronts, launch Kanban boards, zine editorial feeds, or high-contrast billing desks in the **Neo-Brutalism** movement: `2px–3px` solid ink borders, `0px`-blur hard offset shadows, Newsprint Cream (`#fffdf5`) & Comic Charcoal (`#141413`) canvases, flat pop-art blocks locked to `#111111` ink, and physical press-into-shadow mechanics.

---

## 1. Verified Token Quick Reference (`tokens.css`)

| CSS Variable                                                                  | Light (`:root`)                                | Dark (`.dark`)                    | Role                                                    |
| :---------------------------------------------------------------------------- | :--------------------------------------------- | :-------------------------------- | :------------------------------------------------------ |
| `--brt-bg` / `--brt-surface` / `--brt-surface-alt`                            | `#fffdf5` / `#ffffff` / `#f4efe1`              | `#141413` / `#1e1e1b` / `#282824` | Newsprint/charcoal backdrop, cards & recessed tracks    |
| `--brt-ink` / `--brt-ink-secondary` / `--brt-ink-muted`                       | `#111111` / `#3c3c36` / `#5a5a52`              | `#f5f5f0` / `#cfcfc5` / `#a6a69c` | Typography hierarchy                                    |
| `--brt-border-ink` / `--brt-on-pop` / `--brt-on-pop-muted`                    | `#111111` / `#111111` / `#444440`              | `#f5f5f0` / `#111111` / `#444440` | Structural borders & immutable dark ink on vivid fills  |
| `--brt-inverse-bg` / `--brt-inverse-ink`                                      | `#111111` / `#fffdf5`                          | `#f5f5f0` / `#111111`             | Inverted stamp badges & dark buttons                    |
| `--brt-yellow` / `--brt-cyan` / `--brt-coral`                                 | `#ffde00` / `#00d9ff` / `#ff5c5c`              | `#ffde00` / `#00d9ff` / `#ff5c5c` | Primary CTA, focus ring/secondary & error/blocker fills |
| `--brt-mint` / `--brt-violet` / `--brt-pink`                                  | `#7bf1a8` / `#a78bfa` / `#ff90e8`              | `#7bf1a8` / `#b69cff` / `#ff90e8` | Paid/shipped status, maker accents & zine stickers      |
| `--brt-shadow-xs` / `--brt-shadow-sm` / `--brt-shadow-md` / `--brt-shadow-lg` | `2px` / `3px` / `4px` / `6px` hard `0` blur    | Same with `#f5f5f0` ink           | Physical offset block shadows                           |
| `--brt-dur-press` / `--brt-dur-snap` / `--brt-dur-stamp`                      | `75ms` / `95ms` / `140ms`                      | Same                              | Mechanical press & stepped stamp timing                 |
| `--brt-ease-snap` / `--brt-ease-step`                                         | `cubic-bezier(0.2, 0, 0, 1)` / `steps(3, end)` | Same                              | Zero-bounce translation & print-stamp frame jump        |

Core utility classes: `.brt-canvas`, `.brt-dot-grid`, `.brt-box-sm`, `.brt-box`, `.brt-box-lg`, `.brt-pressable-sm`, `.brt-pressable`, `.brt-pressable-lg`, `.brt-focusable`, `.brt-stripes`, `.brt-marquee-track`, `.brt-stamp-enter`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<BrtMark>`, `<BrtIcon>`, `<BrtSticker>`, `<BrtButton>`, `<BrtSpinner>`, `<BrtCard>`, `<BrtStickerTag>`, `<BrtInput>`, `<BrtSwitch>`, `<BrtProgressBar>`.

| State             | Required Neo-Brutalist Implementation                                                                                                                                                  |
| :---------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Default**       | `2px–3px solid var(--brt-border-ink)` border + zero-blur hard offset shadow + `2.25px` chunky `<BrtIcon>`.                                                                             |
| **Hover**         | `.brt-pressable` pre-presses halfway into its shadow (`translate(2px, 2px)` + `2px 2px 0`); never floats up.                                                                           |
| **Active**        | Bottoms out flush (`translate(4px, 4px)` + `box-shadow: 0 0 0`) in `75ms` (`--brt-dur-press`).                                                                                         |
| **Focus-Visible** | High-contrast `focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--brt-cyan)]` (plus yellow fill with `--brt-on-pop` ink on focused `<BrtInput>`). |
| **Disabled**      | `disabled:opacity-55 disabled:cursor-not-allowed`; press mechanics gated by `:not(:disabled)`.                                                                                         |
| **Loading**       | `<BrtButton loading>` marks `aria-busy="true"` with stepped 3-block bars; standalone waits use `<BrtSpinner role="status" />`.                                                         |
| **Error**         | `<BrtInput error="..." />` sets `aria-invalid="true"`, fills with `--brt-coral` + `--brt-on-pop` ink, and stamps a `role="alert"` coral banner via `.brt-stamp-enter`.                 |

---

## 3. Movement Do / Don't Code Examples

### DO: Semantic pop-ink lock, zero-blur shadows & coral validation alerts

```tsx
<BrtCard tone="surface" shadow="lg" className="space-y-4 p-5">
  <BrtInput label="CREATOR EMAIL" value={email} error={emailError} onChange={...} />
  <BrtButton variant="yellow" loading={verifying}>ENTER CREATOR DESK</BrtButton>
</BrtCard>
```

### DON'T: Hardcoded `#111111`/`#fffdf5` Tailwind classes, soft blur shadows, or white text on yellow

```tsx
// WRONG: breaks dark mode border/card polarity, destroys zero-blur craft, fails contrast
<div className="rounded-xl border border-[#111111] bg-[#fffdf5] shadow-lg">
  <button className="bg-[#ffde00] text-white">Submit</button>
</div>
```

---

## 4. Host Integration & Anti-Breakage Checklist

1. **Zero Hardcoded Hexes in TSX**: Always use `var(--brt-on-pop)`, `var(--brt-border-ink)`, `var(--brt-surface)`, and `var(--brt-chip-paper)` so `.dark` switches newsprint borders cleanly to `#f5f5f0` while keeping `#111111` locked on vivid fills.
2. **65% Breathing Ratio**: Anchor 65%+ of every screen on `--brt-bg` / `--brt-surface` so Acid Yellow, Cyan, Coral, and Mint carry poster punch without visual fatigue.
3. **Marquee & Tilt Containment**: Wrap `.brt-marquee-track` and tilted `<BrtStickerTag>` elements inside `overflow-x-hidden` containers with `min-w-0` grid columns.
4. **Fonts & Reduced Motion**: Import `Syne`, `Space Grotesk`, `JetBrains Mono`, and `Noto Sans SC`; preserve `@media (prefers-reduced-motion: reduce)` for `.brt-marquee-track` and `.brt-stamp-enter`.
5. **Product Copy Discipline**: Keep auth, billing, and editorial copy centered on indie creator payouts and publishing — never use CSS parameter names (`hard-shadow-0px`, `0px blur`) as user credentials or headlines.
