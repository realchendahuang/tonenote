# Steam Deck OS Handheld UI Grammar — AI Coding Skill (`steam-deck`)

Use this skill to build SteamOS 3 Gaming Mode home shelves, L1/R1 shoulder-tabbed capsule library grids, live MangoHud/Gamescope FPS/TDP performance HUDs, and two-pane handheld storage & back-grip settings grounded in **Steam Deck OS** (`steamdeck.com`, `store.steampowered.com/steamdeck`) visual grammar: `#0e141b` / `#171a21` / `#1b2838` / `#2a3f5a` atmospheric slate-navy depth (paired with crisp `#eef3f8` / `#ffffff` steam-mist Light mode), `#1a9fff` Electric Steam Blue focus (`#0a64c2` Light AA), `Verified` (`#59bf40` disc) / `Playable` (`#f5b700` disc) / `Unsupported` compatibility badges, controller glyph prompt bars, and `Barlow` + `Fira Sans` + `Inter` + `JetBrains Mono` typography.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before writing UI code. Bind every chrome surface, ink, badge, focus ring, and HUD panel to semantic tokens so Dark (`.dark`, default) and Light (`:root`) polarities invert cleanly:

| Role                        | CSS Token (`tokens.css`)                                                             | Dark (`.dark`, Default)                       | Light (`:root`, Extrapolated)                 |
| :-------------------------- | :----------------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- |
| Handheld Canvas / Chrome    | `--stm-bg` / `--stm-header-bg`                                                       | `#0e141b` / `#171a21`                         | `#eef3f8` / `#e2ebf4`                         |
| Library Bay / Elevated Card | `--stm-surface` / `--stm-surface-elevated`                                           | `#1b2838` / `#2a3f5a`                         | `#ffffff` / `#e1ebf4`                         |
| Input Well / HUD Overlay    | `--stm-surface-inset` / `--stm-surface-hud`                                          | `#0a0f15` / `#111a24`                         | `#e6eff7` / `#f5f9fc`                         |
| Electric Steam Blue CTA     | `--stm-primary` / `--stm-ink-on-primary` / `--stm-primary-ink`                       | `#1a9fff` / `#08131e` / `#99d6ff`             | `#0a64c2` / `#ffffff` / `#064c96`             |
| Compatibility Discs & Fills | `--stm-verified-disc` / `--stm-playable-disc` / `--stm-danger`                       | `#59bf40` / `#f5b700` / `#cf3641`             | `#1f7a3b` / `#d49312` / `#c42b37`             |
| Compatibility Soft Inks     | `--stm-verified-ink` / `--stm-playable-ink` / `--stm-danger-ink`                     | `#86eba6` / `#fbd06b` / `#ffb3ba`             | `#125a29` / `#6e4603` / `#9e1c27`             |
| Telemetry Cyan Accent       | `--stm-telemetry` / `--stm-telemetry-ink`                                            | `#26c6da` / `#7aeaf8`                         | `#0891b2` / `#085868`                         |
| Content Ink Hierarchy       | `--stm-ink` / `--stm-ink-secondary` / `--stm-ink-muted`                              | `#f0f6fc` / `#c8d7e8` / `#b2c6dc`             | `#0e1721` / `#33465b` / `#475c73`             |
| Borders & Focus Rings       | `--stm-border` / `--stm-border-strong` / `--stm-border-focus` / `--stm-capsule-ring` | `#2d435e` / `#46658a` / `#5cc0ff` / `#ffffff` | `#c6d6e6` / `#9ab4cf` / `#0a64c2` / `#0a64c2` |
| Handheld Control Heights    | `--stm-control-h-sm` / `--stm-control-h` / `--stm-control-h-lg`                      | `28px` / `36px` / `42px`                      | same                                          |
| Slate Radii & Motion        | `--stm-radius-sm` (`5px`), `--stm-radius-lg` (`12px`), `--stm-ease-deck`             | `cubic-bezier(0.2, 0.8, 0.2, 1)`              | same                                          |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                         | Read first                       | Key primitives & interaction patterns                                                                                                                                                                      |
| :------------------------------------------------------- | :------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Buttons, Verified discs, vector capsules, glyph bars     | `primitives.tsx`                 | `<StmButton>`, `<StmGameArt>`, `<StmCompatDisc>`, `<StmCompatBadge>`, `<StmGlyphBar>`, `<StmShoulderTabs shoulderStyle="L1">`, `<StmStatusBar>`, `<StmInput error>`, `<StmSwitch>`                         |
| SteamOS Gaming Mode home & slide-in `•••` QAM overlay    | `examples/landing.tsx`           | Top system status bar, Big Art Mode hero backdrop crossfade, 6-title keyboard-focusable horizontal capsule carousel, What's New strip, toggleable right slide-in Quick Access (`•••`) performance drawer   |
| L1/R1 shoulder-tabbed vertical box-art library grid      | `examples/workspace.tsx`         | `Great on Deck` / `All Games` / `Installed` / `Collections` / `Non-Steam` shoulder tabs, interactive NVMe + microSD storage allocation bars, 2:3 vertical cover capsules, and Proton detail blade          |
| In-game 4-level MangoHud overlay & QAM workbench         | `examples/content-or-chat.tsx`   | Live simulated gameplay stage with 4-tier MangoHud FPS/frametime/GPU/TDP SVG polyline overlay controlled by `•••` frame limit, TDP, GPU clock, FSR sharpness, and fan curve controls                       |
| Two-pane system, 90Hz OLED, storage & back-grip settings | `examples/auth-and-settings.tsx` | Vertical SteamOS settings rail spanning Account & validated Family View PIN (`aria-invalid` + `role="alert"`), 90Hz OLED display calibration, NVMe→SD storage transfer, and interactive L4/L5/R4/R5 mapper |

---

## Step 3: Interactive Boundary & Accessibility Rules

1. **Controller & Keyboard Focus**: Every interactive button, capsule, shoulder tab, slider, and switch MUST expose `.stm-focus-ring` (`--stm-border-focus` + `--stm-shadow-focus`), and focused game capsules elevate with `--stm-capsule-ring` + `--stm-shadow-capsule-focus`.
2. **Loading & Async States**: Use `<StmButton loading>` (with `<StmSpinner>`) during launch/save actions and `<StmSkeleton>` while library artwork hydrates.
3. **Inline Validation Errors**: Invalid hostnames or non-4-digit Family View PINs MUST apply `.stm-input-error`, `aria-invalid="true"`, and a `role="alert"` message in `--stm-danger-ink`.
4. **Reduced Motion**: Collapse `.stm-deck-motion`, `.stm-input-shell`, `.stm-drawer-in`, `.stm-qam-slide`, `.stm-hud-pulse`, `.stm-spinner`, and `.stm-skeleton` to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't TSX Anti-Examples

- **DO** pair Electric Steam Blue CTAs with `--stm-ink-on-primary` (`#08131e` in Dark for `6.64:1`, `#ffffff` in Light for `5.81:1`) and showcase games with bespoke `<StmGameArt>` + `<StmCompatDisc>`:
  ```tsx
  <StmButton variant="primary" size="lg">
    Play
  </StmButton>
  ```
- **DON'T** put white text on raw `#1a9fff` in Dark mode (`2.82:1` fails WCAG AA!) or print QA/spec copy inside product scenes:
  ```tsx
  {
    /* BAD: 2.82:1 contrast failure and breaks Light polarity */
  }
  <button className="bg-[#1a9fff] text-white">Play Now</button>;
  ```
- **DO** format FPS, frametime ms, TDP watts, battery ETA, and storage GB in `--stm-font-mono` with `.stm-tabular`, and wrap multi-column storage tables in `overflow-x-auto`.
- **DON'T** include Valve, Steam, or Steam Deck trademark logos or third-party game art — use `DeckCoreMark` and clean-room `StmGameArt` illustrations.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's game launcher IPC, storage mount APIs, and controller input hooks.
- Load `Barlow`, `Fira Sans`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` via the font URLs in `pack.json`.
- Audit both Dark (`.dark`, default) and Light (`:root`) polarities, narrow-viewport wrapping (`min-w-0` + `overflow-x-auto`), visible gamepad/keyboard focus rings, and accessible `role="alert"` validation before shipping.
