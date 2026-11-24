# Memphis Pop / 1980s Ettore Sottsass Geometry — Executable AI Skill (`memphis-pop`)

Use this skill when building festival hubs, exhibition passes, creative schedules, or joyful postmodern editorial pages in the **Memphis Pop** movement: bright cream (`#fffcf2`) and night-indigo (`#171626`) poster walls, pure CSS Polka/Zebra/Terrazzo/Grid patterns, crisp `2px` ink borders with hard offset shadows, strict on-fill contrast locks, and snappy pop-bounce spring choreography.

---

## 1. Verified Token Quick Reference (`tokens.css`)

| CSS Variable                                              | Light (`:root`)                                     | Dark (`.dark`)                    | Role                                                 |
| :-------------------------------------------------------- | :-------------------------------------------------- | :-------------------------------- | :--------------------------------------------------- |
| `--mem-bg` / `--mem-surface` / `--mem-surface-alt`        | `#fffcf2` / `#ffffff` / `#f5efe0`                   | `#171626` / `#222038` / `#2c2a48` | Poster backdrop, `.mem-card` & input surface         |
| `--mem-ink` / `--mem-ink-secondary` / `--mem-ink-muted`   | `#181828` / `#3d3c56` / `#555470`                   | `#f6f5ff` / `#d2d0ec` / `#a9a6cb` | Typography hierarchy                                 |
| `--mem-border` / `--mem-shadow-ink`                       | `#181828` / `#181828`                               | `#f6f5ff` / `#090814`             | `2px` poster borders & hard offset shadow ink        |
| `--mem-yellow` / `--mem-on-yellow`                        | `#ffd23f` / `#181828`                               | `#ffd23f` / `#181828`             | Canary pop fill & locked dark ink                    |
| `--mem-coral` / `--mem-on-coral` / `--mem-coral-ink`      | `#ff4d6d` / `#181828` / `#a81038`                   | `#ff4d6d` / `#181828` / `#ff9bb0` | Coral pop fill, on-fill dark ink & alert text        |
| `--mem-teal` / `--mem-on-teal` / `--mem-teal-ink`         | `#2ec4b6` / `#181828` / `#0d635c`                   | `#2ec4b6` / `#181828` / `#6ef0e2` | Teal mint fill & verified status ink                 |
| `--mem-tangerine` / `--mem-on-tangerine`                  | `#ff8c42` / `#181828`                               | `#ff8c42` / `#181828`             | Tangerine fill & locked dark ink                     |
| `--mem-royal-fill` / `--mem-royal` / `--mem-on-royal`     | `#2d4ae0` / `#3a5aff` / `#ffffff`                   | `#2d4ae0` / `#3a5aff` / `#ffffff` | Royal button fill, outline accent & locked white ink |
| `--mem-berry` / `--mem-on-berry`                          | `#c9184a` / `#ffffff`                               | `#c9184a` / `#ffffff`             | Deep berry fill & locked white ink                   |
| `--mem-shadow-sm` / `--mem-shadow-md` / `--mem-shadow-lg` | `3px` / `5px` / `7px` hard offset                   | Same with `#090814` ink           | Zero-blur graphic elevation scale                    |
| `--mem-dur-press` / `--mem-dur-spring` / `--mem-ease-pop` | `95ms` / `320ms` / `cubic-bezier(0.34,1.56,0.64,1)` | Same                              | Crisp stamp collapse & elastic pop rebound           |

Pure CSS pattern classes: `.mem-canvas`, `.mem-pattern-polka`, `.mem-pattern-zebra`, `.mem-pattern-terrazzo`, `.mem-pattern-grid`, `.mem-card`, `.mem-pop-btn`, `.mem-squiggle-anim`, `.mem-pop-in`, `.mem-tilt-float`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<MemBrandMark>`, `<MemSquiggleDivider>`, `<MemZebraRibbon>`, `<MemIcon>`, `<MemShapeStamp>`, `<MemCard>`, `<MemButton>`, `<MemSpinner>`, `<MemInput>`, `<MemBadge>`, `<MemToggle>`.

| State             | Required Memphis Pop Implementation                                                                                                                                                               |
| :---------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Default**       | Crisp `2px solid var(--mem-border)` outline + hard `--mem-shadow-sm` / `--mem-shadow-md` + `2.25px` bold `<MemIcon>`.                                                                             |
| **Hover**         | `.mem-pop-btn` pops up-left (`translate(-2px, -2px)`) expanding to `--mem-shadow-md`.                                                                                                             |
| **Active**        | Physical stamp press (`translate(2px, 2px)`) collapsing shadow to `0` in `95ms` (`--mem-dur-press`).                                                                                              |
| **Focus-Visible** | Mandatory `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mem-royal)]` across buttons, inputs, and switches.                                                 |
| **Disabled**      | `disabled:opacity-55 disabled:cursor-not-allowed`; hover/active translation disabled via `:not(:disabled)`.                                                                                       |
| **Loading**       | `<MemButton loading>` sets `aria-busy="true"` with geometric dot/diamond markers; standalone waits use `<MemSpinner role="status" />`.                                                            |
| **Error**         | `<MemInput error="..." />` sets `aria-invalid="true"`, tints fill/border to `--mem-coral-soft` / `--mem-coral` with a coral offset shadow, and announces via `role="alert"` in `--mem-coral-ink`. |

---

## 3. Movement Do / Don't Code Examples

### DO: Locked on-fill contrast tokens, patterns in margins, solid prose cards

```tsx
<MemCard tone="paper" ribbon className="space-y-4 p-5">
  <MemInput label="Ticket Serial" value={code} error={codeError} onChange={...} />
  <MemButton tone="yellow" loading={verifying}>Activate Pass</MemButton>
</MemCard>
```

### DON'T: White ink on Canary Yellow, blurred shadows, or patterns under dense prose

```tsx
// WRONG: fails contrast on Canary Yellow, breaks dark border polarity, muddies 80s print aesthetic
<div className="mem-pattern-terrazzo rounded-xl shadow-lg">
  <button className="bg-[#ffd23f] text-white">Activate</button>
</div>
```

---

## 4. Host Integration & Anti-Breakage Checklist

1. **Two-Tier Contrast Lock**: Always pair `--mem-on-yellow` / `--mem-on-coral` / `--mem-on-teal` / `--mem-on-tangerine` (`#181828`) on bright hues, and `--mem-on-royal` / `--mem-on-berry` (`#ffffff`) on deep hues.
2. **Dark Border Polarity**: Always bind borders to `var(--mem-border)` (`#181828` light -> `#f6f5ff` dark) rather than fixed dark hex strokes so frames stay razor-crisp on Night-Indigo.
3. **Pattern Containment**: Confine `.mem-pattern-polka`, `.mem-pattern-zebra`, `.mem-pattern-terrazzo`, and `.mem-pattern-grid` fills to hero bands, zebra ribbons, and ticket frames; always place readable copy inside solid `.mem-card` containers.
4. **Fonts & Motion**: Load `Bricolage Grotesque`, `Space Grotesk`, `JetBrains Mono`, and `Noto Sans SC`; preserve `@media (prefers-reduced-motion: reduce)` for `.mem-squiggle-anim`, `.mem-pop-in`, and `.mem-tilt-float`.
5. **Product Copy Discipline**: Ground exhibition talks, creator interviews, and quizzes in 1980s Milan art/print culture rather than WCAG contrast math or CSS token internals.
