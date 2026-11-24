# Organic Biophilic / Botanical Earth — Executable AI Skill (`biophilic`)

Use this skill when building sustainable wellness, botanical apothecary, plant-care, or mindful journaling UIs in the **Organic Biophilic** movement: unbleached Warm Linen (`#f6f2ea`) and Forest Dusk (`#121a14`) surfaces, Sage Leaf & Terracotta earth pigments, asymmetric pebble/leaf container radii, and calm physiological breathing cadence.

---

## 1. Verified Token Quick Reference (`tokens.css`)

| CSS Variable                                                   | Light (`:root`)                                         | Dark (`.dark`)                    | Role                                                 |
| :------------------------------------------------------------- | :------------------------------------------------------ | :-------------------------------- | :--------------------------------------------------- |
| `--bio-bg`                                                     | `#f6f2ea`                                               | `#121a14`                         | Linen canvas / twilight forest floor                 |
| `--bio-surface`                                                | `#fcfaf5`                                               | `#1c2820`                         | Primary pebble/leaf card surface                     |
| `--bio-surface-alt`                                            | `#ebe4d6`                                               | `#243329`                         | Oat clay trays, recessed inputs & metric strips      |
| `--bio-ink`                                                    | `#1d2e22`                                               | `#ece6da`                         | Primary deep moss / warm sand text                   |
| `--bio-ink-secondary`                                          | `#3e5044`                                               | `#c6bfb0`                         | Editorial body prose and field notes                 |
| `--bio-ink-muted`                                              | `#4a5c50`                                               | `#a3aea1`                         | Timestamps, coordinates, muted metadata              |
| `--bio-sage` / `--bio-on-sage`                                 | `#3f6249` / `#ffffff`                                   | `#88b895` / `#121a14`             | Primary action fill & polarity-locked foreground     |
| `--bio-terracotta` / `--bio-on-terracotta`                     | `#b85a3a` / `#ffffff`                                   | `#df886a` / `#121a14`             | Warm secondary CTA, harvest tags & validation alerts |
| `--bio-sage-soft` / `--bio-sage-ink`                           | `#dfeae1` / `#294732`                                   | `#203427` / `#b8e0c2`             | Calm success banners & botanical pills               |
| `--bio-terracotta-soft` / `--bio-terracotta-ink`               | `#f4e3da` / `#873c22`                                   | `#3a251e` / `#f4b69e`             | Error tint surface & accessible terracotta alert ink |
| `--bio-border` / `--bio-border-strong`                         | `rgba(29,46,34,0.14)` / `0.24`                          | `rgba(236,230,218,0.13)` / `0.24` | Hairline vessel seams & input outlines               |
| `--bio-radius-pebble` / `--bio-radius-leaf`                    | `28px 18px 28px 18px` / `32px 12px 32px 12px`           | Same                              | Signature asymmetric organic vessel curves           |
| `--bio-dur-press` / `--bio-dur-settle` / `--bio-dur-circadian` | `180ms` / `340ms` / `520ms`                             | Same                              | Unhurried tactile timing scale                       |
| `--bio-ease-breathe` / `--bio-ease-settle`                     | `cubic-bezier(0.37, 0, 0.23, 1)` / `(0.22, 1, 0.36, 1)` | Same                              | Lung-cadence & damped hover easing                   |

Typography stacks: `--bio-font-display` (`Fraunces` + `Plus Jakarta Sans` + CJK sans), `--bio-font-sans` (`Plus Jakarta Sans` + CJK sans), `--bio-font-mono` (`JetBrains Mono`).

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<BioBrandLeaf>`, `<BioContourRings>`, `<BioIcon>`, `<BioLeafSprig>`, `<BioCard>`, `<BioButton>`, `<BioBadge>`, `<BioToggle>`, `<BioInput>`, `<BioSpinner>`, `<BioBreathingOrb>`.

| State             | Required Biophilic Implementation                                                                                                                                                        |
| :---------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Default**       | Asymmetric `.bio-pebble` / `.bio-leaf` / `.bio-stone` shells over `.bio-canvas`, paired with `1.65px` rounded `<BioIcon>`.                                                               |
| **Hover**         | `.bio-interactive` lifts gently (`translateY(-2px)`) over `340ms var(--bio-ease-settle)` with `--bio-shadow-float`.                                                                      |
| **Active**        | Soft stone settle (`scale(0.985)`) in `180ms` (`--bio-dur-press`); zero elastic bounce.                                                                                                  |
| **Focus-Visible** | Mandatory `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bio-sage)]` on buttons, inputs, and switches.                                             |
| **Disabled**      | `disabled:opacity-55 disabled:cursor-not-allowed`; `.bio-interactive:hover:not(:disabled)` suppresses lift.                                                                              |
| **Loading**       | `<BioButton loading>` sets `aria-busy="true"` with an inline `.bio-ripple` botanical dot; standalone waits use `<BioSpinner role="status" />`.                                           |
| **Error**         | `<BioInput error="..." />` sets `aria-invalid="true"`, switches border/fill to `--bio-terracotta` / `--bio-terracotta-soft`, and announces via `role="alert"` in `--bio-terracotta-ink`. |

---

## 3. Movement Do / Don't Code Examples

### DO: Polarity-locked accents, asymmetric vessels & accessible validation

```tsx
<BioCard tone="linen" shape="pebble" className="p-5">
  <BioInput
    label="Sanctuary Email"
    value={email}
    error={emailError}
    onChange={(e) => setEmail(e.target.value)}
  />
  <BioButton tone="sage" loading={saving} style={{ color: "var(--bio-on-sage)" }}>
    <BioIcon icon={Sprout} size="xs" /> Save Ritual
  </BioButton>
</BioCard>
```

### DON'T: Harsh black borders, neon greens, uniform rectangles or hardcoded white text

```tsx
// WRONG: breaks dark mode ink contrast and shatters calm earth materiality
<div className="rounded-lg border-2 border-[#000000] bg-[#ffffff]">
  <button className="bg-[#00ff66] text-white animate-bounce">Save</button>
</div>
```

---

## 4. Host Integration & Anti-Breakage Checklist

1. **Scope & Polarity**: Import `tokens.css` before rendering `.bio-canvas`; toggle `.dark` on the host wrapper so `--bio-on-sage` and `--bio-on-terracotta` automatically invert from `#ffffff` to `#121a14`.
2. **Fonts**: Load `Fraunces`, `Plus Jakarta Sans`, `JetBrains Mono`, and `Noto Sans SC` via the URLs declared in `pack.json`; never fall back to Songti for Chinese UI copy.
3. **Responsive Safety**: Place `min-w-0` on every flex/grid column holding `<BioCard>` or `<BioInput>` and `overflow-x-hidden` on `.bio-canvas` so mobile viewports stay free of horizontal scroll.
4. **Reduced Motion**: Keep all ambient `.bio-breathe-idle`, `.bio-sway`, and `.bio-ripple` classes paired with the `@media (prefers-reduced-motion: reduce)` override in `tokens.css`.
5. **Product Copy Discipline**: Keep all user-facing screens grounded in wellness, gardening, or botanical journaling language — keep token specs and contrast ratios inside documentation.
