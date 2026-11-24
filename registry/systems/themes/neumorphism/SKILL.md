# Neumorphism / Accessible Soft UI — Executable AI Skill (`neumorphism`)

Use this skill when designing smart-home consoles, acoustic hardware companions, Hi-Fi players, or tactile settings decks in the **Modern Accessible Neumorphism** movement: calibrated monochromatic clay/silicone substrates (`#e6ebf2` light / `#232730` dark — never pure `#fff` or `#000`), 4-surface relief physics (`flat`, `inset`, `convex`, `concave`), `1px` edge whispers, `>= 7:1` ink contrast, and vivid Cobalt/Emerald LED status pips.

---

## 1. Verified Token Quick Reference (`tokens.css`)

| CSS Variable                                                | Light (`:root`)                                      | Dark (`.dark`)                                  | Role                                                          |
| :---------------------------------------------------------- | :--------------------------------------------------- | :---------------------------------------------- | :------------------------------------------------------------ |
| `--neu-bg`                                                  | `#e6ebf2`                                            | `#232730`                                       | Calibrated clay/silicone substrate with light/shadow headroom |
| `--neu-shadow-light` / `--neu-shadow-dark`                  | `#ffffff` / `#c5cedb`                                | `#2d323e` / `#171a20`                           | Dual-light 145deg highlight and cast shadow                   |
| `--neu-edge-whisper` / `--neu-edge-subtle`                  | `rgba(255,255,255,0.72)` / `rgba(166,179,198,0.36)`  | `rgba(255,255,255,0.065)` / `0.09`              | `1px` accessible contour whispers                             |
| `--neu-ink-strong` / `--neu-ink` / `--neu-ink-secondary`    | `#1b2332` / `#2b3445` / `#4e5c73`                    | `#f4f7fc` / `#e6ecf5` / `#a8b4ca`               | High-contrast accessible slate ink (`>= 5.6–13.5:1`)          |
| `--neu-ink-muted`                                           | `#617089`                                            | `#8c98b0`                                       | Metadata, units & standby labels                              |
| `--neu-accent` / `--neu-accent-strong` / `--neu-focus-ring` | `#3b6ff5` / `#2558e0` / `rgba(59,111,245,0.55)`      | `#5c8dff` / `#4478f6` / `rgba(92,141,255,0.65)` | Cobalt LED active state, primary pill & focus ring            |
| `--neu-teal` / `--neu-amber` / `--neu-coral`                | `#10b981` / `#d97706` / `#e11d48`                    | `#22d399` / `#f59e0b` / `#fb7185`               | Connected, standby & validation error LED/text                |
| `--neu-elev-sm` / `--neu-elev-md` / `--neu-elev-lg`         | `±4px` / `±8px` / `±12px` dual outer shadows         | Same with dark tokens                           | Extruded relief elevation tiers                               |
| `--neu-inset-sm` / `--neu-inset-md` / `--neu-inset-lg`      | `±3px` / `±6px` / `±9px` dual inset shadows          | Same with dark tokens                           | Debossed inputs, troughs & pressed wells                      |
| `--neu-dur-press` / `--neu-dur-invert` / `--neu-ease-press` | `120ms` / `180ms` / `cubic-bezier(0.22,0.61,0.36,1)` | Same                                            | Overdamped silicone Z-axis shadow inversion                   |

Surface utility classes: `.neu-canvas`, `.neu-flat-sm`, `.neu-flat`, `.neu-flat-lg`, `.neu-inset-sm`, `.neu-inset`, `.neu-inset-lg`, `.neu-convex`, `.neu-concave`, `.neu-pressable`, `.neu-pressable-convex`, `.neu-accent-btn`, `.neu-focusable`, `.neu-led-pulse`, `.neu-disc-spinning`, `.neu-panel-enter`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<NeuMark>`, `<NeuIcon>`, `<NeuLedDot>`, `<NeuSurface>`, `<NeuButton>`, `<NeuSpinner>`, `<NeuToggle>`, `<NeuSlider>`, `<NeuInput>`, `<NeuSegmentedControl>`, `<NeuBadge>`, `<NeuReliefMedallion>`.

| State             | Required Neumorphism Implementation                                                                                                                                                                                |
| :---------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Default**       | Extruded `.neu-flat` / `.neu-convex` or recessed `.neu-inset-sm` on `--neu-bg` with `1px` `--neu-edge-whisper` and `1.85px` `<NeuIcon>`.                                                                           |
| **Hover**         | Subtle shadow lift (`--neu-elev-sm` -> `--neu-elev-md`) on `.neu-pressable`; keep XY position grounded (no float jump).                                                                                            |
| **Active**        | Z-axis collapse from outer extrusion into `--neu-inset-sm` + `scale(0.985)` in `120–180ms`; zero bounce.                                                                                                           |
| **Focus-Visible** | Mandatory `focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--neu-accent)]` + `.neu-focusable` glow ring (`--neu-focus-ring`) on buttons, toggles, sliders, tabs, and inputs. |
| **Disabled**      | `disabled:opacity-50 disabled:cursor-not-allowed`; shadow inversion disabled via `:not(:disabled)`.                                                                                                                |
| **Loading**       | `<NeuButton loading>` marks `aria-busy="true"` with a `.neu-led-pulse` dot; standalone waits use `<NeuSpinner role="status" />`.                                                                                   |
| **Error**         | `<NeuInput error="..." />` sets `aria-invalid="true"`, highlights the debossed trough border in `--neu-coral` with a Coral `<NeuLedDot>`, and animates a `role="alert"` message via `.neu-panel-enter`.            |

---

## 3. Movement Do / Don't Code Examples

### DO: Calibrated substrate, debossed validation & vivid LED affordance

```tsx
<NeuSurface relief="flat" depth="lg" className="space-y-4 rounded-[28px] p-6">
  <NeuInput label="Bridge Email" value={email} error={emailError} onChange={...} />
  <NeuButton variant="accent" loading={submitting}>Verify &amp; Unlock Bridge</NeuButton>
</NeuSurface>
```

### DON'T: Pure white/black canvas, low-contrast gray-on-gray text, or hovering cards

```tsx
// WRONG: kills top-left highlight headroom, fails WCAG contrast, breaks tactile stillness
<div className="bg-[#ffffff] text-[#9aa4b2] shadow-[8px_8px_16px_#d1d9e6] hover:-translate-y-2">
  Unreadable soft-gray card
</div>
```

---

## 4. Host Integration & Anti-Breakage Checklist

1. **Preserve Luminance Headroom**: Never mount neumorphic surfaces directly on pure `#ffffff` or `#000000` — always wrap screens in `.neu-canvas` (`#e6ebf2` light / `#232730` dark) so both light and dark dual-shadows remain clearly sculpted.
2. **Restraint on Shadow Density**: Limit deep outer shadows (`--neu-elev-lg`) to primary consoles; render dense list rows inside a single recessed `.neu-inset-sm` well separated by `--neu-divider`.
3. **Accessible Affordance**: Pair interactive states with `--neu-edge-whisper`, high-contrast `--neu-ink-strong`, and vivid `<NeuLedDot>` accents so clickable targets never disappear in sunlight.
4. **Fonts & Reduced Motion**: Import `Plus Jakarta Sans`, `Inter`, `JetBrains Mono`, and `Noto Sans SC`; keep `@media (prefers-reduced-motion: reduce)` active for `.neu-led-pulse`, `.neu-disc-spinning`, and `.neu-panel-enter`.
5. **Product Copy Discipline**: Express hardware settings in real acoustic/haptic terminology (SNR, room nodes, rim optics) rather than exposing CSS contrast ratios or pixel border measurements.
