# PlayStation Console Spatial UI — AI Coding Skill (`playstation`)

Use this skill to craft gaming hubs, spatial media launchers, trophy vaults, and living-room console settings inspired by **modern PlayStation 5 spatial UI**: deep obsidian `#090d16` / `#111827` bathed in cobalt `#0070d1` & royal `#00439c` radial light bloom (frost console white `#f4f7fc` / `#ffffff` with `#0052a3` cobalt ink in light mode), luminous `2px` spatial focus rings, smoked-glass `16px–24px` activity cards, four-tier trophy badges, horizontal game-tile switchers, and clean-room geometric controller shortcut legends.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before authoring components. Consume these semantic tokens instead of raw hex literals:

| Role                    | CSS Token (`tokens.css`)                                                                      | Dark (`.dark`, Default)                       | Light (`:root`)                               |
| :---------------------- | :-------------------------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- |
| Root Canvas             | `--psx-bg-canvas` / `--psx-bg`                                                                | `#090d16`                                     | `#f4f7fc`                                     |
| Card / Smoked Glass     | `--psx-bg-card` / `--psx-bg-glass`                                                            | `#111827` / `rgba(17,24,39,0.72)`             | `#ffffff` / `rgba(255,255,255,0.84)`          |
| Subtle Pill Well        | `--psx-bg-subtle`                                                                             | `rgba(255,255,255,0.08)`                      | `#e7eef9`                                     |
| Cobalt Primary / Ink    | `--psx-cobalt` / `--psx-ink-on-cobalt`                                                        | `#0070d1` / `#ffffff`                         | `#0052a3` / `#ffffff`                         |
| Royal Depth Bloom       | `--psx-royal`                                                                                 | `#00439c`                                     | `#00439c`                                     |
| Content Ink (1 / 2 / 3) | `--psx-ink` / `--psx-ink-secondary` / `--psx-ink-muted`                                       | `#f8fafc` / `#cbd5e1` / `#94a3b8`             | `#0b1220` / `#394861` / `#52637d`             |
| Spatial Focus Ring      | `--psx-focus-ring` / `--psx-shadow-focus`                                                     | `#ffffff` + cobalt halo                       | `#0052a3` + cobalt halo                       |
| Trophy Tiers            | `--psx-trophy-bronze` / `--psx-trophy-silver` / `--psx-trophy-gold` / `--psx-trophy-platinum` | `#f0a868` / `#dbe4f0` / `#fde047` / `#7dd3fc` | `#a05a1c` / `#475569` / `#9a6700` / `#0369a1` |
| Radii                   | `--psx-radius-sm` / `--psx-radius-md` / `--psx-radius-lg` / `--psx-radius-pill`               | `10px` / `16px` / `24px` / `9999px`           | same                                          |
| Motion                  | `--psx-dur-focus` (`180ms`), `--psx-dur-card` (`280ms`), `--psx-ease-spatial`                 | `cubic-bezier(0.22, 1, 0.36, 1)`              | same                                          |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                                | Read first                       | Key primitives & interaction patterns                                                                                                                                                                                                                              |
| :-------------------------------------------------------------- | :------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Smoked-glass cards, 2px spatial focus, trophies, 7-state fields | `primitives.tsx`                 | `<ConsoleButton variant="cobalt \| glass \| ghost \| danger" loading>`, `<ConsoleGlassCard focused>`, `<ConsoleTrophyBadge tier="bronze \| silver \| gold \| platinum">`, `<ConsoleLegendBar>`, `<ConsoleTextField error>`, `<ConsoleSwitch>`, `<ConsoleSkeleton>` |
| Cobalt bloom home hero & game tile spotlight                    | `examples/landing.tsx`           | `.psx-cobalt-bloom` radial backdrop, interactive game-tile selector, resume activity cards, and geometric controller legend                                                                                                                                        |
| Game library, trophy vault & empty-state recovery               | `examples/workspace.tsx`         | Searchable console game library, 4-tier trophy progress meters, SSD capacity strip, and zero-match recovery CTA                                                                                                                                                    |
| Horizontal game-tile switcher & spatial activity cards          | `examples/content-or-chat.tsx`   | Keyboard-navigable horizontal game-tile hero switcher (`←` / `→` spatial focus), smoked-glass activity cards, trophy breakdown, and controller shortcut bar                                                                                                        |
| Online ID validation, parental PIN & 120Hz settings             | `examples/auth-and-settings.tsx` | Real Online ID + 4-digit parental PIN validation (`aria-invalid` + `role="alert"`), Performance/Fidelity display switcher, and 3D spatial audio toggles                                                                                                            |

---

## Step 3: 7-State Interactive Boundary Rules

1. **Spatial Keyboard Focus (`focus-visible`)**: Every button, game tile, activity card, input, and switch MUST render a crisp `2px` luminous focus halo via `.psx-spatial-focus` or `.psx-input-shell` using `--psx-focus-ring` and `--psx-shadow-focus`.
2. **Loading & Cloud Sync**: Use `<ConsoleButton loading>` (embedded `<ConsoleSpinner>`) when launching a title or syncing cloud saves, and `<ConsoleSkeleton>` for loading activity tiles.
3. **Inline Validation Errors**: Validate Online IDs and parental PINs explicitly before submission; attach `aria-invalid="true"`, `.psx-input-error`, and a clear `role="alert"` message in `--psx-danger-ink`.
4. **Disabled & Empty Recovery**: Visually dim disabled controls (`opacity-45 cursor-not-allowed`) and include a one-click reset CTA whenever library searches return zero games.
5. **Reduced Motion**: Collapse spatial scale and glow transitions safely under `@media (prefers-reduced-motion: reduce)` across `.psx-spatial-motion`, `.psx-card-reveal`, `.psx-ring-glow`, `.psx-spinner`, and `.psx-skeleton`.

---

## Step 4: Do / Don't TSX Anti-Examples

- **DO** pair smoked-glass `16px–24px` cards with luminous `2px` spatial focus and cobalt pill CTAs:
  ```tsx
  <ConsoleGlassCard focused className="p-5">
    <ConsoleTrophyBadge tier="platinum" count={1} />
    <ConsoleButton variant="cobalt">Play Now</ConsoleButton>
  </ConsoleGlassCard>
  ```
- **DON'T** replace cobalt spatial bloom with neon cyberpunk pink/lime clutter or sharp `2px` corporate boxes:
  ```tsx
  {
    /* BAD: off-brand neon clash and missing spatial focus */
  }
  <div className="rounded-sm border-2 border-lime-400 bg-fuchsia-950 p-4 text-lime-300">
    Start Game
  </div>;
  ```
- **DO** apply `.psx-tabular` to trophy counts, download GB metrics, and frame-rate tags, and use clean-room geometric glyphs in `<ConsoleLegendBar>`.
- **DON'T** include PlayStation trademark logos or hardcode dark-only hex colors directly in JSX.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's existing router, gamepad/keyboard bindings, catalog store, and TypeScript models.
- Load `Plus Jakarta Sans`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` from the URLs declared in `brand.json`.
- Keep all brand marks and controller glyphs clean-room (`AegisPlayMark` and geometric action indicators — zero PlayStation trademark logos).
- Verify Dark (`.dark`) cobalt obsidian and Light (`:root`) frost console white modes, `390px` mobile stacking (`min-w-0`), keyboard navigation, and inline form validation states before finishing.
