# Nintendo Switch Tactile Console OS — AI Coding Skill (`nintendo-switch`)

Use this skill to craft joyful, glare-free hybrid handheld console launchers, digital storefronts, game news & screenshot albums, and split-pane system settings grounded in **Nintendo Switch OS**: matte Basic White (`#ebebeb`) & Basic Black (`#2d2d2d`) canvases, dual Joy-Con Crimson (`#cc0010` Light AA / `#ff5964` Dark) & Aqua Cyan (`#007799` Light AA / `#1ad6ff` Dark) accents, the signature animated pulsing Aqua focus ring, rounded-square game tile shelves, and crisp controller-button footer legends.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before implementing UI code. Always bind surfaces, dual Joy-Con accents, focus rings, and text colors through these semantic tokens:

| Role                          | CSS Token (`tokens.css`)                                                  | Light (`:root`, Basic White)      | Dark (`.dark`, Basic Black)       |
| :---------------------------- | :------------------------------------------------------------------------ | :-------------------------------- | :-------------------------------- |
| Basic White / Black Canvas    | `--nsw-bg`                                                                | `#ebebeb`                         | `#2d2d2d`                         |
| Game Tile / Elevated / Hover  | `--nsw-surface` / `--nsw-surface-elevated` / `--nsw-surface-hover`        | `#ffffff` / `#dedede` / `#d4d4d4` | `#363636` / `#404040` / `#4a4a4a` |
| Input Well & Code Strip       | `--nsw-surface-inset` / `--nsw-surface-code`                              | `#e2e2e2` / `#e5e5e5`             | `#222222` / `#262626`             |
| Joy-Con Crimson Primary CTA   | `--nsw-brand-crimson` / `--nsw-primary` / `--nsw-primary-ink`             | `#e60012` / `#cc0010` / `#a8000d` | `#ff5964` / `#ff5964` / `#ffb8bd` |
| Joy-Con Aqua Cyan Focus & CTA | `--nsw-brand-aqua` / `--nsw-aqua` / `--nsw-aqua-ink`                      | `#00c3e3` / `#007799` / `#005c78` | `#1ad6ff` / `#1ad6ff` / `#80ebff` |
| Primary & Aqua Button Inks    | `--nsw-ink-on-primary` / `--nsw-ink-on-aqua`                              | `#ffffff` / `#ffffff`             | `#1a0406` / `#051d24`             |
| Console Semantic Statuses     | `--nsw-success` / `--nsw-warning` / `--nsw-danger`                        | `#177a3f` / `#f5a623` / `#cc0010` | `#38d97c` / `#f5b025` / `#ff5964` |
| Ink Hierarchy                 | `--nsw-ink` / `--nsw-ink-secondary` / `--nsw-ink-muted`                   | `#1f2328` / `#42474e` / `#4d535c` | `#f5f5f7` / `#d4d7dc` / `#c2c7d0` |
| Borders & Pulsing Aqua Stops  | `--nsw-border` / `--nsw-border-focus` / `--nsw-border-focus-alt`          | `#cccccc` / `#00c3e3` / `#007799` | `#4e4e4e` / `#1ad6ff` / `#7ceeff` |
| Radii & Tactile Control Scale | `--nsw-radius-tile` / `--nsw-radius-pill` / `--nsw-control-h`             | `14px` / `9999px` / `42px`        | same                              |
| Rail-Click Motion             | `--nsw-dur-snap` (`130ms`), `--nsw-dur-tile` (`190ms`), `--nsw-ease-snap` | `cubic-bezier(0.22, 1, 0.36, 1)`  | same                              |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                              | Read first                       | Key primitives & interaction patterns                                                                                                                                                        |
| :------------------------------------------------------------ | :------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dual Joy-Con buttons, pulsing aqua game tiles, legend footer  | `primitives.tsx`                 | `<NswButton variant="crimson \| aqua \| surface \| ghost \| danger" loading>`, `<NswGameTile focused>`, `<NswSystemIconBtn>`, `<NswActionLegend>`, `<NswBadge>`, `<NswSwitch>`, `<NswInput>` |
| Iconic HOME Menu launcher, game shelf & circular utility dock | `examples/landing.tsx`           | Status header (avatar, clock, Wi-Fi, 86% battery), keyboard/click game tile shelf with `.nsw-aqua-cursor` pulsing ring, floating game title, 6 circular HOME buttons, and controller footer  |
| Digital eShop catalog, discount ribbons & microSD queue       | `examples/workspace.tsx`         | Crimson category sidebar, filterable software catalog cards, wishlist hearts, interactive download queue progress, and `overflow-x-auto` storage breakdown table                             |
| Console news channel feed & capture album inspector           | `examples/content-or-chat.tsx`   | Subscribed channel articles, co-op tournament alerts, interactive screenshot album viewer with trim/share actions, and `overflow-x-auto` patch schedule table                                |
| Split-pane System Settings, controller grips & Parental PIN   | `examples/auth-and-settings.tsx` | Left-rail System Settings navigation, Basic White/Black preview, Left Aqua / Right Crimson controller grip pairing & rumble check, and validated Parental PIN / Friend Code form             |

---

## Step 3: 7-State Interactive Boundary Rules

1. **Pulsing Aqua Focus (`focus-visible` & Selected Tile)**: Focused game tiles carry `.nsw-aqua-cursor` (`@keyframes nsw-aqua-pulse` oscillating between `--nsw-shadow-focus` and `--nsw-shadow-focus-peak`), while every interactive button, dock icon, and setting row exposes `.nsw-focus-ring`.
2. **Loading & Download Hydration**: Use `<NswButton loading>` (with `<NswSpinner>`) while launching software or verifying redeem codes, and `<NswSkeleton>` while storefront tiles or capture thumbnails load.
3. **Inline Validation Errors**: Invalid 4-digit Parental PINs or `KB-XXXX-XXXX-XXXX` Friend Codes MUST apply `.nsw-input-error`, `aria-invalid="true"`, and a `role="alert"` message in `--nsw-danger-ink`.
4. **Disabled & Empty States**: Unavailable offline multiplayer modes or empty wishlists render at `opacity-45 cursor-not-allowed` or show a cheerful empty-state card with a one-click reset button.
5. **Reduced Motion**: Collapse `.nsw-btn-motion`, `.nsw-tile-motion`, `.nsw-input-shell`, `.nsw-aqua-cursor`, `.nsw-tile-in`, `.nsw-spinner`, and `.nsw-skeleton` to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't TSX Anti-Examples

- **DO** pair AA-calibrated Joy-Con Crimson (`--nsw-primary` + `--nsw-ink-on-primary`) and Aqua Cyan (`--nsw-aqua` + `--nsw-ink-on-aqua`) with the crisp controller-button footer legend:
  ```tsx
  <NswGameTile title="Breeze Island DX" focused onSelect={handleSelect} />
  <NswButton variant="crimson" size="md">
    Launch Software
  </NswButton>
  <NswActionLegend items={[{ keyCap: "A", label: "Start" }, { keyCap: "+", label: "Options" }]} />
  ```
- **DON'T** put white text on raw neon cyan `#00c3e3` (`2.16:1` fails WCAG AA!) or flood Basic White `#ebebeb` with dark sci-fi smoked glass and radial neon bloom:
  ```tsx
  {
    /* BAD: white text on raw #00c3e3 fails WCAG AA (2.16:1) */
  }
  <button className="bg-[#00c3e3] text-white px-4 py-2 rounded-lg">Launch</button>;
  ```
  Always use `--nsw-aqua` (`#007799` + `#ffffff` = `5.12:1` in Light; `#1ad6ff` + `#051d24` = `10.02:1` in Dark) for Aqua buttons, reserve `--nsw-brand-aqua` (`#00c3e3`) for pulsing focus rings and decorative left-rail indicators, and use `--nsw-primary` (`#cc0010` / `#ff5964`) for Crimson actions.
- **DO** wrap every storage breakdown and patch-schedule table in `overflow-x-auto` and apply `.nsw-tabular` + `--nsw-font-mono` to battery %, clock, prices, and file sizes.
- **DON'T** use Nintendo logos, Switch Joy-Con click trademarks, or first-party character names — use clean-room `KiboDockMark` and original Kibō Pocket OS titles.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's game library data model, keyboard/gamepad navigation hook, and storefront checkout state.
- Load `Nunito`, `JetBrains Mono`, and `Noto Sans SC` via `fontImportUrls` in `brand.json`.
- Verify both Basic White Light (`:root`, default) and Basic Black Dark (`.dark`) modes, `390px` mobile safety (`overflow-x-auto` tables + horizontally scrollable or responsive tile shelf), pulsing aqua focus rings, and inline validation alerts before shipping.
