# E-Ink Paper / Electrophoretic Calm Computing — Executable AI Skill (`e-ink`)

Use this skill when building distraction-free e-book readers, digital paper notebooks, or calm monochrome device interfaces in the **E-Ink Paper** movement: strict 16-level achromatic grayscale (`G0–G15`), zero color saturation, zero drop shadows/gradients/blurs, Bayer 4×4 halftone dithering, and authentic toggleable `180ms` Regal GC16 refresh flashes.

---

## 1. Verified Token Quick Reference (`tokens.css`)

| CSS Variable                                              | Light (`:root`)                   | Dark (`.dark`)                    | Role                                              |
| :-------------------------------------------------------- | :-------------------------------- | :-------------------------------- | :------------------------------------------------ |
| `--ink-bg` / `--ink-page`                                 | `#eeece6` / `#f7f5f0`             | `#161615` / `#1e1e1c`             | Outer bezel canvas & matte reading sheet          |
| `--ink-surface` / `--ink-surface-deep`                    | `#e4e2db` / `#d6d4cc`             | `#272724` / `#32322e`             | Toolbars, status wells & pressed troughs          |
| `--ink-primary` / `--ink-secondary` / `--ink-muted`       | `#141413` / `#383734` / `#575652` | `#e8e6e0` / `#c7c5be` / `#9e9c94` | Pure carbon ink hierarchy (all >= 5.5:1)          |
| `--ink-on-solid`                                          | `#f7f5f0`                         | `#141413`                         | Inverted foreground ink inside solid carbon fills |
| `--ink-border` / `--ink-border-mid` / `--ink-border-hair` | `#141413` / `#7d7b74` / `#b8b6ae` | `#e8e6e0` / `#7d7b74` / `#3d3d38` | `1.5px` frames, mid dividers & `1px` hairlines    |
| `--ink-highlight-bg`                                      | `#dad8cf`                         | `#34342f`                         | Achromatic passage highlight & error field tint   |
| `--ink-g0` … `--ink-g15`                                  | `#141413` … `#f7f5f0`             | `#e8e6e0` … `#161615`             | 16 discrete 4-bit electrophoretic luminance steps |
| `--ink-radius-none` / `--ink-radius-sm` / `--ink-shadow`  | `0px` / `2px` / `none`            | Same                              | Flat matte paper geometry (zero shadows)          |
| `--ink-dur-instant` / `--ink-dur-a2` / `--ink-dur-regal`  | `0ms` / `45ms` / `180ms`          | Same                              | Polarity snap, Fast A2 update, Regal GC16 flash   |
| `--ink-ease-step`                                         | `steps(1, end)`                   | Same                              | Discrete electrophoretic inversion stepping       |

Typography stacks: `--ink-font-book` (`Newsreader` + CJK sans), `--ink-font-sans` (`Inter` + CJK sans), `--ink-font-mono` (`JetBrains Mono`). Utility classes: `.ink-root`, `.ink-book`, `.ink-sans`, `.ink-mono`, `.ink-frame`, `.ink-frame-hair`, `.ink-dither-light`, `.ink-dither-dense`, `.ink-paper-ruled`, `.ink-paper-dot`, `.ink-paper-grid`, `.ink-refresh-flash`, `.ink-refresh-a2`, `.ink-snap`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<EInkMark>`, `<EInkIcon>`, `<EInkRefreshSurface>`, `<EInkButton>`, `<EInkLoader>`, `<EInkInput>`, `<EInkBadge>`, `<EInkSegmented>`, `<EInkSwitch>`, `<EInkStatusBar>`, `<EInkBookPlate>`.

| State             | Required E-Ink Implementation                                                                                                                                                                             |
| :---------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Default**       | Zero-shadow `.ink-frame` (`1.5px solid var(--ink-border)`) or `.ink-frame-hair` (`1px`) with `1.5px` monochrome `<EInkIcon>`.                                                                             |
| **Hover**         | Instant `0ms` polarity flip (`--ink-primary` <-> `--ink-page`) via `.ink-snap`; zero elevation lift or glow.                                                                                              |
| **Active**        | Immediate solid carbon inversion (`bg-[var(--ink-primary)] text-[var(--ink-on-solid)]`).                                                                                                                  |
| **Focus-Visible** | Mandatory crisp `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink-border)]` across buttons, inputs, and switches.                                                  |
| **Disabled**      | `disabled:opacity-45 disabled:cursor-not-allowed`; no hover inversion.                                                                                                                                    |
| **Loading**       | `<EInkButton loading>` sets `aria-busy="true"` with stepped 3-bar ink blocks; standalone waits render `<EInkLoader role="status" />` (never smooth spinning gradients).                                   |
| **Error**         | Strictly achromatic! `<EInkInput error="..." />` sets `aria-invalid="true"`, switches to dashed border + `--ink-highlight-bg` tint, and announces via a dashed monochrome `role="alert"` box (never red). |

---

## 3. Movement Do / Don't Code Examples

### DO: Monochrome inversion, stepped loading & achromatic dashed alerts

```tsx
<EInkRefreshSurface refreshSignal={signal} flashEnabled={flash} mode="regal">
  <div className="ink-frame space-y-4 p-5">
    <EInkInput label="Passcode" value={pin} error={pinError} onChange={...} />
    <EInkButton variant="ink" loading={syncing}>Unlock &amp; Sync</EInkButton>
  </div>
</EInkRefreshSurface>
```

### DON'T: Chromatic accents, shadows, blurs, or bouncing transitions

```tsx
// WRONG: violates all four E-Paper laws (hue, shadow, blur, spring motion)
<div className="rounded-2xl bg-white/80 shadow-lg backdrop-blur-md">
  <p className="text-red-600">Invalid passcode</p>
  <button className="bg-blue-600 text-white transition-transform hover:-translate-y-1">
    Unlock
  </button>
</div>
```

---

## 4. Host Integration & Anti-Breakage Checklist

1. **Zero Chromatic Leakage**: Audit every state (`error`, `success`, `focus`, `active`) to confirm zero hue saturation; use dashed borders, polarity inversion, and `.ink-dither-light` instead of color.
2. **Toggleable Flash & Reduced Motion**: Always provide a visible `Flash ON/OFF` toggle beside `<EInkRefreshSurface>` and preserve `@media (prefers-reduced-motion: reduce)` so `filter: invert(1)` disables automatically.
3. **Typography Discipline**: Import `Newsreader`, `Inter`, `JetBrains Mono`, and `Noto Sans SC`; pair `Newsreader` with CJK sans (`PingFang SC` / `Noto Sans SC`) so Chinese prose never falls back to browser Songti.
4. **Stillness & Battery Ethos**: Ban ambient background loops, pulsing indicators, and smooth hover lifts; every surface remains still until the reader acts.
5. **Product Copy Discipline**: Frame reading excerpts and showcase copy around books, typography, and offline reading craft rather than raw CSS border pixel values.
