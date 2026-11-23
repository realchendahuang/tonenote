# Steam Deck OS Handheld UI Grammar — AI Coding Skill (`steam-deck`)

Use this skill to build handheld gaming launchers, Big Picture library grids, Gamescope-style FPS/TDP performance overlays, and controller-first storage/profile dashboards grounded in **Steam Deck OS** (`steamdeck.com`, `store.steampowered.com`) visual grammar: `#0e141b` / `#1b2838` / `#2a3f5a` atmospheric slate-navy depth (paired with crisp `#eef3f8` / `#ffffff` steam-mist Light mode), `#1a9fff` electric Steam Blue focus (`#0a64c2` Light AA), `Verified` / `Playable` / `Unsupported` compatibility pills, persistent `[A][B][X][Y]` controller glyph prompt bars, and `Barlow` + `Inter` + `JetBrains Mono` typography.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before writing UI code. Bind every surface, ink, badge, focus halo, and HUD widget to semantic tokens so Dark (`.dark`, default) and Light (`:root`) polarities invert cleanly:

| Role                        | CSS Token (`tokens.css`)                                                        | Dark (`.dark`, Default)                 | Light (`:root`, Extrapolated)           |
| :-------------------------- | :------------------------------------------------------------------------------ | :-------------------------------------- | :-------------------------------------- |
| Handheld Canvas Backdrop    | `--stm-bg`                                                                      | `#0e141b`                               | `#eef3f8`                               |
| Library Bay / Elevated Card | `--stm-surface` / `--stm-surface-elevated`                                      | `#1b2838` / `#2a3f5a`                   | `#ffffff` / `#e1ebf4`                   |
| Input Well / HUD Overlay    | `--stm-surface-inset` / `--stm-surface-hud`                                     | `#0a0f15` / `#111a24`                   | `#e6eff7` / `#f5f9fc`                   |
| Electric Steam Blue CTA     | `--stm-primary` / `--stm-ink-on-primary` / `--stm-primary-ink`                  | `#1a9fff` / `#08131e` / `#99d6ff`       | `#0a64c2` / `#ffffff` / `#064c96`       |
| Compatibility Tiers         | `--stm-verified` / `--stm-playable` / `--stm-danger`                            | `#1f7a3b` / `#e5a922` / `#cf3641`       | `#1c7438` / `#d49312` / `#c42b37`       |
| Compatibility Soft Inks     | `--stm-verified-ink` / `--stm-playable-ink` / `--stm-danger-ink`                | `#86eba6` / `#fbd06b` / `#ffb3ba`       | `#125a29` / `#6e4603` / `#9e1c27`       |
| Telemetry Cyan Accent       | `--stm-telemetry` / `--stm-telemetry-ink`                                       | `#26c6da` / `#7aeaf8`                   | `#0891b2` / `#085868`                   |
| Content Ink Hierarchy       | `--stm-ink` / `--stm-ink-secondary` / `--stm-ink-muted`                         | `#f0f6fc` / `#c8d7e8` / `#b2c6dc`       | `#0e1721` / `#33465b` / `#475c73`       |
| Borders & Focus Rim         | `--stm-border` / `--stm-border-strong` / `--stm-border-focus` / `--stm-divider` | `#2d435e` / `#46658a` / `#5cc0ff` / 11% | `#c6d6e6` / `#9ab4cf` / `#0a64c2` / 11% |
| Handheld Control Heights    | `--stm-control-h-sm` / `--stm-control-h` / `--stm-control-h-lg`                 | `28px` / `36px` / `42px`                | same                                    |
| Slate Radii & Motion        | `--stm-radius-sm` (`5px`), `--stm-radius-lg` (`12px`), `--stm-ease-deck`        | `cubic-bezier(0.2, 0.8, 0.2, 1)`        | same                                    |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                          | Read first                       | Key primitives & interaction patterns                                                                                                                                                                                            |
| :-------------------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Handheld buttons, Verified pills, glyph bars, HUD shells  | `primitives.tsx`                 | `<StmButton variant="default \| primary \| verified \| playable \| danger \| ghost" loading>`, `<StmPanel>`, `<StmCompatBadge status="verified \| playable \| unsupported">`, `<StmGlyphBar>`, `<StmInput error>`, `<StmSwitch>` |
| Big Picture home shelf & recent play focus carousel       | `examples/landing.tsx`           | Atmospheric slate-navy hero with `--stm-hero-glow`, gamepad-focusable recent-play carousel, compatibility quick-summary, system battery/Wi-Fi HUD header, and persistent `[A][B][X][Y]` bottom prompt bar                        |
| Dense handheld library grid & Proton detail inspector     | `examples/workspace.tsx`         | Filterable library grid by compatibility tier & NVMe/microSD volume, live search well, Proton/cloud-sync detail sheet, installation progress, and one-click zero-match recovery                                                  |
| Live Gamescope-style FPS / TDP / frametime HUD overlay    | `examples/content-or-chat.tsx`   | Overlay Level 0–4 selector, live FPS cap (`30/40/45/60/90 Hz`), TDP watt limit slider (`3W–15W`), interactive frametime bar sparkline, FSR scaling filter selector, and per-game performance profile toggle                      |
| Handheld profile, NVMe/microSD storage & back-grip layout | `examples/auth-and-settings.tsx` | Validated DeckCore device hostname & 4-digit Lock PIN form (`aria-invalid` + `role="alert"`), storage volume capacity table (`overflow-x-auto`), L4/L5/R4/R5 grip bindings, and SteamOS-style channel switches                   |

---

## Step 3: 7-State Interactive Boundary Rules

1. **Controller & Keyboard Focus (`focus-visible`)**: Every button, game card, shoulder tab, compatibility filter chip, slider, and switch MUST use `.stm-focus-ring` (`--stm-border-focus` + `--stm-shadow-focus`) so D-pad and Tab navigation is unmistakable from arm's length.
2. **Loading & Async Execution**: Use `<StmButton loading>` (with `<StmSpinner>`) during game launch verification, shader precaching, or storage moves, and `<StmSkeleton>` when box-art metadata loads.
3. **Inline Validation Errors**: Invalid hostnames, non-4-digit PINs, or invalid offline auth codes MUST apply `.stm-input-error`, `aria-invalid="true"`, and a `role="alert"` message in `--stm-danger-ink`.
4. **Disabled & Empty States**: Render disabled controls at `opacity-45` with `cursor-not-allowed`, and show a clean recovery panel with a one-click Reset Filters CTA when library search returns zero games.
5. **Reduced Motion**: Collapse `.stm-deck-motion`, `.stm-input-shell`, `.stm-drawer-in`, `.stm-hud-pulse`, `.stm-spinner`, and `.stm-skeleton` to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't TSX Anti-Examples

- **DO** pair electric Steam Blue CTAs with `--stm-ink-on-primary` (which automatically switches from deep slate `#08131e` in Dark to crisp `#ffffff` in Light) and show explicit compatibility pills + glyph legends:
  ```tsx
  <StmPanel title="Valkyrie Drift EX" headerRight={<StmCompatBadge status="verified" />}>
    <StmButton variant="primary" size="md">
      Launch Title
    </StmButton>
  </StmPanel>
  ```
- **DON'T** put white text on raw `#1a9fff` in Dark mode (`2.82:1` fails WCAG AA!) or hardcode dark navy backgrounds into components:
  ```tsx
  {
    /* BAD: 2.82:1 contrast failure on #1a9fff and breaks Light polarity */
  }
  <button className="bg-[#1a9fff] text-white">Play Now</button>;
  ```
  Always bind fills to `--stm-primary` and foregrounds to `--stm-ink-on-primary` (`6.64:1` Dark / `5.81:1` Light).
- **DO** apply `.stm-tabular` and `--stm-font-mono` to FPS readouts, frametime milliseconds (`16.6ms`), TDP wattage (`11W`), battery ETA (`3h 42m`), and storage GB figures, and wrap every storage/partition table in `overflow-x-auto`.
- **DON'T** embed Valve, Steam, or Steam Deck trademarked logos or copyrighted game cover art — always use the clean-room `DeckCoreMark` and fictional DeckCore OS titles.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's game launcher IPC, storage mount APIs, and gamepad input hooks.
- Load `Barlow`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` using the stylesheet URLs in `brand.json`.
- Audit both Dark (`.dark`, default) and Light (`:root`) polarities, `390px` mobile/companion wrapping (`min-w-0` + `overflow-x-auto`), visible keyboard/gamepad focus halos, and accessible `role="alert"` validation before shipping.
