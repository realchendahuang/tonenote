# HeroUI Luminous Fluid System — AI Coding Skill (`heroui`)

Use this skill to craft modern Tailwind CSS and React Aria SaaS interfaces, developer platforms, AI gateway consoles, and luminous dark/light web applications grounded in **HeroUI's clean-room visual grammar**: pure obsidian `#000000` and stepped Zinc content layers (`#18181B` / `#27272A` / `#3F3F46` / `#52525B`) mirrored by crisp `#FFFFFF` / `#F4F4F5` light planes, translucent frosted-glass chips (`.hru-glass-chip`), springy pill tabs (`--hru-radius-pill`), and vibrant `#006FEE` cobalt / orchid / emerald semantic glow tokens.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before implementing UI. Consume `--hru-*` CSS variables exclusively:

| Role                        | CSS Token (`tokens.css`)                                                            | Light (`:root`)                               | Dark (`.dark`)                                |
| :-------------------------- | :---------------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- |
| Canvas / Surface / Elevated | `--hru-bg-canvas` / `--hru-bg-surface` / `--hru-bg-elevated`                        | `#f4f4f5` / `#ffffff` / `#ffffff`             | `#000000` / `#18181b` / `#27272a`             |
| 4-Step Zinc Content Ladder  | `--hru-content-1` .. `--hru-content-4`                                              | `#ffffff` / `#f4f4f5` / `#e4e4e7` / `#d4d4d8` | `#18181b` / `#27272a` / `#3f3f46` / `#52525b` |
| Translucent Frosted Glass   | `--hru-glass-bg` / `--hru-glass-chip` / `--hru-glass-border`                        | `rgba(255,255,255,0.78)` / `0.72` / `0.10`    | `rgba(24,24,27,0.72)` / `0.68` / `0.12`       |
| Vibrant Cobalt Primary      | `--hru-primary` / `--hru-ink-on-primary` / `--hru-primary-ink`                      | `#006fee` / `#ffffff` / `#005bc4`             | `#006fee` / `#ffffff` / `#5ea2ff`             |
| Orchid Secondary Glow       | `--hru-orchid` / `--hru-ink-on-orchid` / `--hru-orchid-ink`                         | `#7828c8` / `#ffffff` / `#6020a0`             | `#ae7ede` / `#190829` / `#c996f9`             |
| Neutral Zinc Ink Ladder     | `--hru-ink` / `--hru-ink-secondary` / `--hru-ink-muted`                             | `#18181b` / `#3f3f46` / `#52525b`             | `#fafafa` / `#d4d4d8` / `#a1a1aa`             |
| Semantic Status Inks        | `--hru-emerald-ink` / `--hru-warning-ink` / `--hru-danger-ink`                      | `#0d7441` / `#945200` / `#c20e4d`             | `#45d483` / `#f7b750` / `#ff70a2`             |
| Fluid Radii & Spring Motion | `--hru-radius-sm` (`8px`) / `--hru-radius-md` (`12px`) / `--hru-radius-lg` (`14px`) | `--hru-ease-spring` (`220ms`)                 | same                                          |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                   | Read first                       | Key primitives & patterns                                                                                                                                                                                                                                |
| :------------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shadow/flat buttons, blur chips, pill tabs, inputs | `primitives.tsx`                 | `<LuminaPrismMark>`, `<HeroButton variant="solid \| shadow \| bordered \| flat \| light \| ghost">`, `<HeroChip variant="glass \| flat \| dot \| bordered">`, `<HeroTabs>`, `<HeroCard>`, `<HeroInput>`, `<HeroSwitch>`, `<HeroAlert>`, `<HeroSkeleton>` |
| Developer platform hero & luminous capability grid | `examples/landing.tsx`           | Pure obsidian / crisp white hero, frosted blur chips (`.hru-glass-chip`), springy runtime pill switcher, glowing cobalt/orchid shadow CTAs, and 3-column live telemetry cards                                                                            |
| Edge deployment workbench & detail inspector       | `examples/workspace.tsx`         | Environment pill tabs (`Production \| Preview \| Canary`), translucent region filter chips, bulk promote/rollback actions, `overflow-x-auto` table, empty-state reset, and detail sheet                                                                  |
| AI gateway prompt studio & live trace inspector    | `examples/content-or-chat.tsx`   | Springy model pill switcher, interactive prompt & reply stream, frosted latency/token blur chips, and toggleable JSON/Headers payload inspector                                                                                                          |
| Passkey/email sign-in & glass/motion preferences   | `examples/auth-and-settings.tsx` | Dual-mode Passkey / Email sign-in with inline `aria-invalid` validation, frosted surface toggle, spring motion selector, API scope switches, and guarded danger zone                                                                                     |

---

## Step 3: Interactive States & Polarity Discipline

1. **Cobalt Button vs. Inline Link Contrast**: Solid and Shadow cobalt buttons use `--hru-primary` (`#006FEE`) paired with `--hru-ink-on-primary` (`#FFFFFF`, `4.66:1` AA) in both themes. Inline blue text, links, and active flat tags MUST use `--hru-primary-ink` (`#005BC4` Light / `#5EA2FF` Dark) or `--hru-primary-ink-soft` (`#0050AD` Light / `#80B8FF` Dark) so contrast stays `>= 5.74:1` over both `#F4F4F5` and `#27272A`.
2. **Dark Semantic Solid Buttons**: In `.dark`, bright Orchid (`--hru-orchid: #AE7EDE`) and Emerald (`--hru-emerald: #17C964`) solid buttons MUST pair with dark ink tokens (`--hru-ink-on-orchid: #190829` and `--hru-ink-on-emerald: #042211`), never white text.
3. **React Aria Focus & Tactile Press**: Apply `.hru-focus` (double offset ring via `--hru-shadow-focus`) and `.hru-press` (`scale(0.97)` on active) to interactive buttons, pill tabs, and switches; apply `.hru-input-error` + `aria-invalid="true"` + `role="alert"` on invalid inputs.
4. **Frosted Glass Readability**: Restrict `.hru-glass` and `.hru-glass-chip` to headers, floating status badges, and subtle hero overlays where underlying contrast remains cleanly legible; keep dense tables and form inputs on solid `--hru-content-1` / `--hru-content-2`.

---

## Step 4: Do / Don't Anti-Examples

- **DO** pair `--hru-primary` shadow buttons with `--hru-shadow-primary` glow and tactile `.hru-press` compression:
  ```tsx
  <HeroButton variant="shadow" color="primary" size="md">
    Deploy Edge Function
  </HeroButton>
  ```
- **DON'T** put raw `#006FEE` text directly on dark `#18181B` cards or light `#F4F4F5` wells (falls below `4.5:1`):
  ```tsx
  {
    /* BAD: raw #006FEE text on #18181B fails AA at 3.80:1 */
  }
  <a style={{ color: "#006fee" }}>Inspect trace</a>;
  ```
- **DO** route inline links and flat chips through `--hru-primary-ink` / `--hru-primary-ink-soft` and wrap tables in `overflow-x-auto`.
- **DON'T** copy HeroUI Pro commercial templates or embed HeroUI logos — author clean-room scenes using `<LuminaPrismMark>` or the host product emblem.

---

## Step 5: Host Adoption Checklist

- Preserve the host repository's router, API client, and state management while wiring `--hru-*` design tokens.
- Load `Inter`, `Noto Sans SC`, and `JetBrains Mono` via the font stylesheet URLs in `brand.json`.
- Verify both Dark (`.dark`, default) and Light (`:root`) themes, `390px` mobile horizontal safety (`overflow-x-hidden` root, `min-w-0` flex/grid items, `overflow-x-auto` tables), and `prefers-reduced-motion` collapse before shipping.
