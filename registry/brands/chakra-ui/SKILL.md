# Chakra UI v3 Modular Accessible System — AI Coding Skill (`chakra-ui`)

Use this skill to author calm, modular, WAI-ARIA-first React portals, recipe playgrounds, slide-over drawer inspectors, and anchored popover consoles grounded in **Chakra UI v3 & Ark UI's semantic CSS-variable architecture**: unmistakable calm Chakra Teal (`--chk-teal-heritage` `#319795` / `--chk-teal-600` `#0D9488`, AA-calibrated to `--chk-primary` `#0F766E` in Light and `#2DD4BF` in Dark), crisp Zinc light (`#FAFAFA` / `#FFFFFF`) and deep `#09090B` / `#111114` / `#18181B` dark planes, composable `solid | subtle | surface | outline` recipes, and crisp dual-offset focus rings.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before implementing UI. Consume `--chk-*` CSS custom properties exclusively:

| Role                            | CSS Token (`tokens.css`)                                                  | Light (`:root`)                   | Dark (`.dark`)                    |
| :------------------------------ | :------------------------------------------------------------------------ | :-------------------------------- | :-------------------------------- |
| Canvas / Surface / Elevated     | `--chk-bg-canvas` / `--chk-bg-surface` / `--chk-bg-elevated`              | `#fafafa` / `#ffffff` / `#ffffff` | `#09090b` / `#111114` / `#18181b` |
| Subtle & Hover Wells            | `--chk-bg-subtle` / `--chk-bg-hover`                                      | `#f4f4f5` / `#e4e4e7`             | `#1f1f24` / `#27272a`             |
| Heritage & v3 Graphic Teal      | `--chk-teal-heritage` / `--chk-brand-accent`                              | `#319795` / `#0d9488`             | `#319795` / `#14b8a6`             |
| AA Solid Primary Fill & Ink     | `--chk-primary` / `--chk-ink-on-primary`                                  | `#0f766e` / `#ffffff`             | `#2dd4bf` / `#042f2e`             |
| Subtle & Surface Recipe Fill    | `--chk-primary-soft` / `--chk-primary-ink-soft`                           | `#f0fdfa` / `#115e59`             | `#0d2b2a` / `#5eead4`             |
| Outline & Ghost Ink / Border    | `--chk-primary-ink` / `--chk-primary-border`                              | `#0f766e` / `#5eead4`             | `#2dd4bf` / `#115e59`             |
| Zinc Neutral Ink Ladder         | `--chk-ink` / `--chk-ink-secondary` / `--chk-ink-muted`                   | `#18181b` / `#3f3f46` / `#52525b` | `#fafafa` / `#d4d4d8` / `#a1a1aa` |
| Semantic Status Inks            | `--chk-success-ink` / `--chk-warning-ink` / `--chk-danger-ink`            | `#15803d` / `#92400e` / `#b91c1c` | `#4ade80` / `#fbbf24` / `#fca5a5` |
| Modular Radius Ladder           | `--chk-radius-xs` .. `--chk-radius-lg`                                    | `4px` / `6px` / `8px` / `12px`    | same                              |
| Accessible Focus & Drawer Curve | `--chk-shadow-focus`, `--chk-dur-drawer` (`220ms`), `--chk-ease-standard` | Teal dual-offset focus ring       | Obsidian-offset bright teal ring  |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                | Read first                       | Key primitives & patterns                                                                                                                                                                                                                                         |
| :---------------------------------------------- | :------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Composable recipes, Drawer & Popover lab        | `primitives.tsx`                 | `<KinetixMark>`, `<ChakraButton variant="solid \| subtle \| surface \| outline \| ghost \| danger" loading>`, `<ChakraBadge>`, `<ChakraCard>`, `<ChakraInput error>`, `<ChakraSwitch>`, `<ChakraSegmented>`, `<ChakraAlert>`, `<ChakraPopover>`, `<ChakraDrawer>` |
| Modular component portal & live recipe switcher | `examples/landing.tsx`           | Interactive `solid / subtle / surface / outline` recipe preview bar, `pnpm / npm / bun` CLI install tabs, anchored accessible Popover demo, Chakra Teal 50–900 swatch strip, and filterable Ark-powered component cards                                           |
| Accessible Drawer & Popover recipe workbench    | `examples/workspace.tsx`         | Signature slide-over `<ChakraDrawer>` API & WAI-ARIA inspector, anchored `<ChakraPopover>` filter popover, `overflow-x-auto` component recipe inventory table, empty-state reset, and live state-machine badges                                                   |
| `defineRecipe` playground & A11y review stream  | `examples/content-or-chat.tsx`   | Real-time `solid / subtle / surface / outline` recipe & size sandbox with generated semantic CSS-variable readout, paired with an accessible design review thread and live comment composer                                                                       |
| Workspace auth & ChakraProvider policy settings | `examples/auth-and-settings.tsx` | Dual-mode Token / Email login with inline `role="alert"` validation, global default recipe selector, dual-offset focus-ring policy toggle, drawer focus-trap preferences, and Teal ramp preview                                                                   |

---

## Step 3: Composable Recipe & Accessibility Discipline

1. **Teal Contrast Split**: Iconic `#319795` (`--chk-teal-heritage`, `3.51:1` vs white) and `#0D9488` (`--chk-brand-accent`, `3.74:1` vs white) belong to brand marks, active focus rings, and decorative accents. Every text-bearing `solid` primary button MUST use `--chk-primary` (`#0F766E` with `#FFFFFF` = `5.47:1` AA in Light; `#2DD4BF` with `--chk-ink-on-primary` `#042F2E` = `7.77:1` AAA in Dark).
2. **Four-Tier Composable Recipe Hierarchy**: Reserve `solid` for the single high-emphasis CTA per section, `surface` (`--chk-primary-soft` + `1px` `--chk-primary-border` + `--chk-primary-ink-soft`) for tactile bordered teal triggers, `subtle` for borderless soft-washed triggers, and `outline` for clean wireframe alternatives.
3. **Dual-Offset Focus Rings & Ark Overlays**: Apply `.chk-ctrl` and `.chk-focus` (`--chk-shadow-focus`) to all buttons, inputs, switches, and drawer/popover triggers. Always expose `aria-expanded` on Popover triggers, `role="dialog"` + `aria-modal="true"` on Drawers, and `.chk-input-error` + `aria-invalid="true"` + `role="alert"` on invalid fields.
4. **Zinc Dark Plane Separation**: Step `.dark` layers cleanly across `#09090B` (`--chk-bg-canvas`), `#111114` (`--chk-bg-surface`), `#18181B` (`--chk-bg-elevated`), and `#27272A` (`--chk-border` / `--chk-bg-hover`) so Drawers and Popovers float cleanly without harsh borders or pure-black flatness.

---

## Step 4: Do / Don't Anti-Examples

- **DO** compose `solid`, `surface`, and `outline` recipes with `--chk-*` tokens:
  ```tsx
  <div className="flex flex-wrap items-center gap-2">
    <ChakraButton variant="solid" size="sm">
      Inspect Recipe
    </ChakraButton>
    <ChakraButton variant="surface" size="sm">
      Open Drawer
    </ChakraButton>
    <ChakraButton variant="outline" size="sm">
      Copy Tokens
    </ChakraButton>
  </div>
  ```
- **DON'T** put white text onto raw `#319795`, `#0D9488`, or Dark `#2DD4BF` fills:
  ```tsx
  {
    /* BAD: #FFFFFF on #2DD4BF is only 1.94:1 and #FFFFFF on #319795 is 3.51:1 */
  }
  <button className="rounded-md bg-[#2dd4bf] px-4 py-2 text-white">Publish</button>;
  ```
- **DO** keep contrast ratios, bundle sizes, and WAI-ARIA audit metrics aligned with `.chk-tabular`.
- **DON'T** embed Chakra UI's official lightning logo — use clean-room `<KinetixMark>` or the host product emblem.

---

## Step 5: Host Adoption Checklist

- Keep the host app's router, data layer, and state management intact while mapping surfaces and recipes to `--chk-*` custom properties.
- Load `Inter`, `Noto Sans SC`, and `JetBrains Mono` from `brand.json` font URLs so bilingual Chinese/English labels and recipe code stay crisp.
- Verify Light (`:root`), Dark (`.dark`), all four core recipe variants (`solid`, `subtle`, `surface`, `outline`), Drawer/Popover keyboard close ergonomics, `390px` horizontal safety (`overflow-x-auto` on tables, `min-w-0` on flex/grid containers), and WCAG 2.1 AA contrast across every interactive state.
