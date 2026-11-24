# Claymorphism / Soft-3D Matte Clay — Executable AI Skill (`claymorphism`)

Use this skill when crafting habit studios, friendly onboarding, micro-learning flashcards, or playful companion apps in the **Claymorphism** movement: inflated matte-ceramic blocks shaped by triple-layer shadows, pillow corners (`18px–32px`), editorial pastel glazes over Cloud Cream (`#f6f3ff`) or Velvet Indigo (`#1a1829`), and squishy spring physics.

---

## 1. Verified Token Quick Reference (`tokens.css`)

| CSS Variable                                                                  | Light (`:root`)                                      | Dark (`.dark`)                                | Role                                        |
| :---------------------------------------------------------------------------- | :--------------------------------------------------- | :-------------------------------------------- | :------------------------------------------ |
| `--cly-bg` / `--cly-bg-warm`                                                  | `#f6f3ff` / `#faf7f2`                                | `#1a1829` / `#201d33`                         | Gradient canvas backdrop (`.cly-canvas`)    |
| `--cly-surface` / `--cly-surface-soft`                                        | `#ffffff` / `#efeafd`                                | `#25223a` / `#1e1b30`                         | Inflated `.cly-card` & recessed `.cly-tray` |
| `--cly-ink` / `--cly-ink-secondary` / `--cly-ink-muted`                       | `#26213d` / `#514a70` / `#68608a`                    | `#f5f2ff` / `#cac3e6` / `#a89fcb`             | Warm plum-slate ink hierarchy               |
| `--cly-lavender` / `--cly-lavender-deep` / `--cly-lavender-soft`              | `#8b7cf6` / `#6b5ae0` / `#ece8ff`                    | `#8b7cf6` / `#6b5ae0` / `#312b54`             | Primary CTA clay glaze & soft surface       |
| `--cly-peach` / `--cly-peach-deep` / `--cly-peach-soft` / `--cly-peach-ink`   | `#ff8a70` / `#e36246` / `#ffeae4` / `#9c341d`        | `#ff8a70` / `#e06348` / `#4a2d31` / `#ffd4ca` | Streak nudges & form validation alerts      |
| `--cly-mint` / `--cly-mint-deep` / `--cly-mint-soft` / `--cly-mint-ink`       | `#4cc9b0` / `#2ea890` / `#def7f1` / `#136353`        | `#4cc9b0` / `#2ea890` / `#204244` / `#b6f5e8` | Completion states & progress ring fill      |
| `--cly-butter` / `--cly-butter-deep` / `--cly-butter-soft`                    | `#ffd166` / `#e2ac2c` / `#fff4d6`                    | `#ffd166` / `#dca428` / `#483d24`             | XP badges & reward highlights               |
| `--cly-on-accent` / `--cly-on-mint` / `--cly-on-butter`                       | `#ffffff` / `#122b26` / `#2e2100`                    | Same                                          | Polarity-safe foreground inks on clay fills |
| `--cly-shadow-card` / `--cly-shadow-pill` / `--cly-shadow-tray`               | 3-layer specular + tinted inset + float              | Velvet-rim dark 3-layer stack                 | Volumetric clay elevation & concave trays   |
| `--cly-radius-sm` / `--cly-radius-md` / `--cly-radius-lg` / `--cly-radius-xl` | `18px` / `22px` / `28px` / `32px`                    | Same                                          | Generous pillow corner scale                |
| `--cly-dur-press` / `--cly-dur-spring` / `--cly-ease-squish`                  | `120ms` / `380ms` / `cubic-bezier(0.34,1.56,0.64,1)` | Same                                          | Polymer compression & elastic rebound       |

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<ClayBrandOrb>`, `<ClayIcon>`, `<ClaySpotToken>`, `<ClayCard>`, `<ClayButton>`, `<ClayBadge>`, `<ClayToggle>`, `<ClayInput>`, `<ClaySpinner>`, `<ClayProgressRing>`.

| State             | Required Claymorphism Implementation                                                                                                                                                                                            |
| :---------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Default**       | Inflated `.cly-card` / `<ClayCard>` (`22–32px` radius) with triple-layer shadow and chunky `2.25px` `<ClayIcon>`.                                                                                                               |
| **Hover**         | `.cly-squish` floats upward gently (`translateY(-2px) scale(1.015)`) over `--cly-dur-lift`.                                                                                                                                     |
| **Active**        | Tactile clay squish (`translateY(2px) scale(0.955, 0.925)`) in `120ms` (`--cly-dur-press`).                                                                                                                                     |
| **Focus-Visible** | Mandatory `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cly-lavender)]` on buttons/toggles and `focus-within:border-[var(--cly-lavender)]` on `<ClayInput>`.                             |
| **Disabled**      | `disabled:opacity-55 disabled:cursor-not-allowed`; hover/active compression suppressed via `:not(:disabled)`.                                                                                                                   |
| **Loading**       | `<ClayButton loading>` marks `aria-busy="true"` with floating clay beads; standalone waits render `<ClaySpinner role="status" />`.                                                                                              |
| **Error**         | `<ClayInput error="..." />` sets `aria-invalid="true"`, tints the recessed tray to `--cly-peach-soft` + `--cly-peach` border, and renders a `role="alert"` message in `--cly-peach-ink` (optionally paired with `.cly-wiggle`). |

---

## 3. Movement Do / Don't Code Examples

### DO: Semantic clay variables, concave inputs & deep ink on bright pastels

```tsx
<ClayCard tone="cream" radius="xl" className="space-y-4 p-5">
  <ClayInput label="Nickname" value={name} error={nameError} onChange={...} />
  <ClayButton tone="butter" loading={saving}>
    <ClayIcon icon={Sparkles} size="sm" /> Claim Streak
  </ClayButton>
</ClayCard>
```

### DON'T: Muddy gray drop shadows, sharp borders, or white text on Butter Yellow

```tsx
// WRONG: loses 3D clay volume, fails contrast on pastel yellow, breaks dark mode
<div className="rounded-md bg-[#ffffff] shadow-[0_8px_16px_rgba(0,0,0,0.35)]">
  <button className="bg-[#ffd166] text-white">Save</button>
</div>
```

---

## 4. Host Integration & Anti-Breakage Checklist

1. **Three-Layer Shadow Integrity**: Always apply `.cly-card`, `.cly-pill`, `.cly-tray`, or `--cly-shadow-card` / `--cly-shadow-pill` / `--cly-shadow-tray` variables so both Light and `.dark` automatically switch between sunlit white specular rims and subtle velvet highlights.
2. **Ink Contrast Lock**: Never place white ink on `--cly-butter` or `--cly-mint-hi`; bind foreground text to `--cly-on-butter`, `--cly-on-mint`, and `--cly-on-accent`.
3. **Fonts**: Import `Nunito`, `Plus Jakarta Sans`, `JetBrains Mono`, and `Noto Sans SC` from `pack.json`; keep CJK prose in modern sans (no Songti).
4. **Reduced Motion**: Respect `@media (prefers-reduced-motion: reduce)` in `tokens.css` so `.cly-float`, `.cly-pop`, and `.cly-wiggle` settle immediately for sensitive users.
5. **Product Copy Discipline**: Keep quizzes, flashcards, and habit cards focused on real daily habits and learning topics rather than CSS shadow or contrast theory.
