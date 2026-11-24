# PlayStation 5 Console Spatial UI — AI Coding Skill (`playstation`)

Use this skill to build living-room console launchers, Welcome Hub dashboards, smoked-glass Activity Card drawers, Control Center docks, game libraries, and hardware settings aligned to **official PlayStation 5 UX & PlayStation.com design tokens**: deep obsidian `#080b12` / `#121722` bathed in PlayStation Blue `#0070d1` & royal `#00439c` radial bloom, Store Commerce Orange `#d53b00`, Plus Tier Gold `#ffce21`, frost white light mode `#f4f7fc`, airy SST-inspired light display headers (`300–400`), `2px` luminous spatial focus rings, and clean-room geometric action legends.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before authoring components. Consume semantic tokens instead of raw hex literals:

| Role                    | CSS Token (`tokens.css`)                                                                      | Dark (`.dark`, Default)                       | Light (`:root`)                               |
| :---------------------- | :-------------------------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- |
| Root Canvas             | `--psx-bg-canvas` / `--psx-bg`                                                                | `#080b12`                                     | `#f4f7fc`                                     |
| Card / Smoked Glass     | `--psx-bg-card` / `--psx-bg-glass`                                                            | `#121722` / `rgba(18,23,34,0.76)`             | `#ffffff` / `rgba(255,255,255,0.86)`          |
| Subtle Pill Well        | `--psx-bg-subtle` / `--psx-bg-hover`                                                          | `rgba(255,255,255,0.08)` / `0.14`             | `#e8effa` / `#dbe6f6`                         |
| PlayStation Blue        | `--psx-cobalt` / `--psx-ink-on-cobalt`                                                        | `#0070d1` / `#ffffff`                         | `#0052a3` / `#ffffff`                         |
| Hero Primary Pill       | `--psx-cta-primary` / `--psx-ink-on-cta`                                                      | `#ffffff` / `#080b12`                         | `#0b1220` / `#ffffff`                         |
| Store Commerce / Gold   | `--psx-commerce` / `--psx-plus-gold`                                                          | `#d53b00` / `#ffce21`                         | `#b83200` / `#8f6200`                         |
| Content Ink (1 / 2 / 3) | `--psx-ink` / `--psx-ink-secondary` / `--psx-ink-muted`                                       | `#f8fafc` / `#cbd5e1` / `#98a6bc`             | `#0b1220` / `#394861` / `#52637d`             |
| Spatial Focus Ring      | `--psx-focus-ring` / `--psx-shadow-focus`                                                     | `#ffffff` + cobalt halo                       | `#0052a3` + cobalt halo                       |
| Trophy Tiers            | `--psx-trophy-bronze` / `--psx-trophy-silver` / `--psx-trophy-gold` / `--psx-trophy-platinum` | `#f0a868` / `#dbe4f0` / `#ffce21` / `#7dd3fc` | `#995417` / `#475569` / `#8c5e00` / `#0369a1` |
| Radii                   | `--psx-radius-sm` / `--psx-radius-md` / `--psx-radius-lg` / `--psx-radius-pill`               | `10px` / `16px` / `24px` / `9999px`           | same                                          |
| Motion                  | `--psx-dur-focus` (`180ms`), `--psx-dur-card` (`280ms`), `--psx-dur-bloom` (`420ms`)          | `cubic-bezier(0.22, 1, 0.36, 1)`              | same                                          |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                               | Read first                       | Key primitives & interaction patterns                                                                                                                                                                                                                                                         |
| :------------------------------------------------------------- | :------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Bespoke key-art tiles, smoked glass, Control Dock, 7-state lab | `primitives.tsx`                 | `<ConsoleGameArt variant="tile \| backdrop">`, `<ConsoleButton variant="white \| cobalt \| glass \| commerce \| ghost \| danger" loading>`, `<ConsoleGlassCard focused>`, `<ConsoleControlDock>`, `<ConsoleTrophyBadge>`, `<ConsoleLegendBar>`, `<ConsoleTextField error>`, `<ConsoleSwitch>` |
| PS5 Home Screen, Welcome Hub & Control Center overlay          | `examples/landing.tsx`           | Games/Media top bar, keyboard-navigable square cover-art tile rail (`.psx-tile-active`), reactive full-bleed backdrop, Welcome Hub widgets, and toggleable Control Center drawer                                                                                                              |
| Game library, Store deals, SSD breakdown & download queue      | `examples/workspace.tsx`         | Collection / Installed / Plus / Store Deals / Platinum tabs, segmented 825GB NVMe storage meter, live download progress simulator, `#d53b00` Store discounts, and zero-match recovery                                                                                                         |
| Activity Cards, spoiler-safe Game Help PiP & Party Voice       | `examples/content-or-chat.tsx`   | Keyboard `← / →` tile switcher, smoked-glass Activity Cards with ETA + instant hot-resume, toggleable PiP Official Game Help hint card, Party Voice squad widget, and bottom Control Center dock                                                                                              |
| Console system settings, 120Hz/VRR & DualSense haptics         | `examples/auth-and-settings.tsx` | Two-pane PS5 settings menu, real Online ID + 4-digit passcode PIN validation (`aria-invalid` + `role="alert"`), 4K/120Hz/VRR calibration, DualSense adaptive trigger intensity, and Tempest 3D Audio                                                                                          |

---

## Step 3: 7-State Interactive Boundary Rules

1. **Spatial Keyboard Focus (`focus-visible`)**: Every square tile, pill CTA, Activity Card, Control Center icon, and input MUST render a crisp `2px` luminous focus halo via `.psx-spatial-focus`, `.psx-tile-active`, or `.psx-input-shell` using `--psx-focus-ring` and `--psx-shadow-focus`.
2. **Loading & Downloads**: Use `<ConsoleButton loading>` (`<ConsoleSpinner>`) when launching or installing games, and `<ConsoleSkeleton>` for loading Activity Card streams.
3. **Inline Validation Errors**: Validate Online IDs and 4-digit console passcodes before submission; attach `aria-invalid="true"`, `.psx-input-error`, and a clear `role="alert"` message in `--psx-danger-ink`.
4. **Disabled & Empty Recovery**: Dim disabled controls (`opacity-45 cursor-not-allowed`) and provide a one-click filter reset CTA whenever searches return zero games.
5. **Reduced Motion**: Collapse spatial scale and glow transitions safely under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't TSX Anti-Examples

- **DO** pair airy light-weight SST-style titles with square cover-art tiles, `2px` luminous focus rings, and crisp hero pill CTAs:
  ```tsx
  <ConsoleGlassCard focused className="p-5">
    <h2 style={{ fontFamily: "var(--psx-font-display)" }} className="text-2xl font-light">
      Starfall Odyssey
    </h2>
    <ConsoleButton variant="white">Play Game</ConsoleButton>
  </ConsoleGlassCard>
  ```
- **DON'T** fall back to generic solid squares with a stock gamepad icon or neon cyberpunk clashes:
  ```tsx
  {
    /* BAD: generic stock icon tile and off-brand neon border */
  }
  <div className="rounded-sm border-2 border-lime-400 bg-fuchsia-950 p-4 text-lime-300">
    Start Game
  </div>;
  ```
- **DO** enforce `.psx-tabular` on trophy totals, download MB/s, SSD storage GB, and frame-rate tags, and keep `--psx-commerce` strictly on Store pricing/discount triggers.
- **DON'T** copy trademarked PlayStation logos or proprietary DualSense symbols; use clean-room `AegisPlayMark`, original `<ConsoleGameArt />`, and geometric glyphs in `<ConsoleLegendBar />`.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's existing router, gamepad/keyboard bindings, catalog store, and TypeScript models.
- Load `Plus Jakarta Sans` (`300–700`), `Inter`, `JetBrains Mono`, and `Noto Sans SC` from the URLs declared in `pack.json`.
- Keep all brand marks, cover art, and controller glyphs clean-room (`AegisPlayMark`, `ConsoleGameArt`, and `ConsoleLegendBar`).
- Verify Dark (`.dark`) obsidian cobalt and Light (`:root`) frost white modes, `390px` mobile stacking (`min-w-0`), keyboard navigation, and inline form validation states before finishing.
