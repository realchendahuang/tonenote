# Xbox Dashboard & Fluent Gaming Console Grammar — AI Coding Skill (`xbox-fluent`)

Use this skill to build living-room console home dashboards, Quick Resume instant-switch hubs, Game Pass subscription shelves, Guide party/achievement overlay blades, and XAG-compliant console settings grounded in **Xbox Dashboard & Fluent Gaming** (`xbox.com`, `fluent2.microsoft.design`, `learn.microsoft.com/en-us/gaming/accessibility/guidelines`): deep matte console carbon (`#101010` / `#1a1a1a` / `#242424` Dark default) paired with crisp Studio Light (`#f3f4f3` / `#ffffff`), unmistakable Xbox Emerald (`#107c10` Light AA / `#52c443` Dark), glowing focus tile rims, circular Achievement Gamerscore (`G`) pills, and `Plus Jakarta Sans` + `Inter` + `JetBrains Mono` typography.

---

## Step 1: Read the Design Foundation & Token Map

Read `DESIGN.md` and `tokens.css` before implementing UI components. Bind every surface, focus tile rim, Gamerscore pill, and Guide overlay to `--xbx-*` semantic tokens so Dark (`.dark`, default) and Light (`:root`) polarities invert with guaranteed WCAG 2.1 AA contrast:

| Role                           | CSS Token (`tokens.css`)                                                        | Dark (`.dark`, Default)                 | Light (`:root`, Official)               |
| :----------------------------- | :------------------------------------------------------------------------------ | :-------------------------------------- | :-------------------------------------- |
| Matte Console Canvas           | `--xbx-bg`                                                                      | `#101010`                               | `#f3f4f3`                               |
| Tile Deck / Elevated Control   | `--xbx-surface` / `--xbx-surface-elevated`                                      | `#1a1a1a` / `#242424`                   | `#ffffff` / `#e7eae7`                   |
| Hover / Inset / Guide Blade    | `--xbx-surface-hover` / `--xbx-surface-inset` / `--xbx-surface-blade`           | `#2e2e2e` / `#0a0a0a` / `#161616`       | `#dce0dc` / `#ebeeeb` / `#f8f9f8`       |
| Xbox Emerald Primary CTA       | `--xbx-primary` / `--xbx-ink-on-primary` / `--xbx-primary-ink`                  | `#52c443` / `#091408` / `#80e872`       | `#107c10` / `#ffffff` / `#0b5a0b`       |
| Solid Brand Emerald Stamp      | `--xbx-brand-emerald` / `--xbx-ink-on-emerald`                                  | `#107c10` / `#ffffff`                   | `#107c10` / `#ffffff`                   |
| Achievement Gamerscore (`G`)   | `--xbx-gold` / `--xbx-ink-on-gold` / `--xbx-gold-ink`                           | `#f2b824` / `#101010` / `#ffd975`       | `#d4980b` / `#101210` / `#634400`       |
| Cloud Gaming Accent            | `--xbx-cloud` / `--xbx-ink-on-cloud` / `--xbx-cloud-ink`                        | `#4db2ff` / `#081421` / `#8ecfff`       | `#0f62a4` / `#ffffff` / `#0c4e82`       |
| Destructive / Alert Semantics  | `--xbx-danger` / `--xbx-ink-on-danger` / `--xbx-danger-ink`                     | `#d63641` / `#ffffff` / `#ffa1a8`       | `#c4202b` / `#ffffff` / `#9c161f`       |
| Console Ink Hierarchy          | `--xbx-ink` / `--xbx-ink-secondary` / `--xbx-ink-muted`                         | `#f3f5f3` / `#ccd2cc` / `#a4aea4`       | `#101210` / `#343b34` / `#4b544b`       |
| Borders & Glowing Focus Rim    | `--xbx-border` / `--xbx-border-strong` / `--xbx-border-focus` / `--xbx-divider` | `#323632` / `#4e564e` / `#52c443` / 11% | `#cfd5cf` / `#9aa59a` / `#107c10` / 11% |
| Console Tile Geometry & Motion | `--xbx-radius-md` (`10px`), `--xbx-control-h` (`38px`), `--xbx-ease-fluent`     | `cubic-bezier(0.16, 0.84, 0.24, 1)`     | same                                    |

---

## Step 2: Progressive Few-Shot Lookup

| When building...                                             | Read first                       | Key primitives & interaction patterns                                                                                                                                                                                                                             |
| :----------------------------------------------------------- | :------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Glowing focus tiles, Gamerscore (`G`) pills, controller bars | `primitives.tsx`                 | `<EmeraldNexusMark>`, `<XbxButton variant="default \| primary \| emerald \| gold \| cloud \| danger \| ghost" loading>`, `<XbxGamerscorePill>`, `<XbxBadge tone="pass \| quick \| cloud \| gold \| danger">`, `<XbxPromptBar>`, `<XbxInput error>`, `<XbxSwitch>` |
| Console Home shelf & Quick Resume 4-second slot hub          | `examples/landing.tsx`           | Matte carbon canvas with `--xbx-hero-glow`, D-pad focusable recent-play tile strip with `.xbx-tile-active` glowing emerald rim, Quick Resume instant-switch cards, live Gamerscore header, and bottom `[A][B][X][Y]` bar                                          |
| Emerald Pass subscription library & active download queue    | `examples/workspace.tsx`         | Filterable library grid (`All`, `Day One`, `Cloud Play`, `X                                                                                                                                                                                                       | S Optimized`, `Quick Resume`), live 412 Mbps download queue strip, search input, Gamerscore completion inspector, and one-click empty-state filter reset |
| Signature 3-tab Console Guide: Party Voice & Achievements    | `examples/content-or-chat.tsx`   | Guide blade tab bar (`Party & LFG`, `Achievements (G)`, `Quick Resume`), interactive voice-channel mute/deafen roster + party chat composer, Rare Diamond (`+100 G`) achievement unlock simulator, and suspended title switcher                                   |
| Gamertag profile, Expansion Card storage & XAG accessibility | `examples/auth-and-settings.tsx` | Validated Gamertag & 6-digit console passkey form (`aria-invalid` + `role="alert"`), Internal NVMe & Storage Expansion Card capacity table (`overflow-x-auto`), XAG accessibility switches, and Energy Saver / Sleep selector                                     |

---

## Step 3: 7-State Interactive Boundary Rules

1. **10-Foot Controller & Keyboard Focus (`focus-visible`)**: Every dashboard tile, Guide tab, button, switch, and input MUST apply `.xbx-focus` (`--xbx-border-focus` + `--xbx-shadow-focus`), and the active hero game tile receives `.xbx-tile-active` so spatial focus is unmistakable from couch distance.
2. **Loading & Async Resume**: Use `<XbxButton loading>` (with `<XbxSpinner>`) during Quick Resume state restoration, Cloud stream handshakes, or Pass entitlement checks, and `<XbxSkeleton>` while game library box art hydrates.
3. **Inline Validation Errors**: Invalid Gamertag formats or non-6-digit console passkeys MUST apply `.xbx-input-error`, `aria-invalid="true"`, and a `role="alert"` message in `--xbx-danger-ink`.
4. **Disabled & Empty States**: Render disabled controls at `opacity-45` with `cursor-not-allowed`, and render a composed matte recovery card with a one-click Reset Library Filters action when search returns zero titles.
5. **Reduced Motion**: Collapse `.xbx-motion`, `.xbx-input-shell`, `.xbx-tile-active`, `.xbx-blade-in`, `.xbx-voice-dot`, `.xbx-spinner`, and `.xbx-skeleton` to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## Step 4: Do / Don't TSX Anti-Examples

- **DO** use `--xbx-primary` paired with `--xbx-ink-on-primary` (which automatically switches from `#091408` deep carbon in Dark mode to `#ffffff` in Light mode) and highlight Gamerscore achievements with `<XbxGamerscorePill>`:
  ```tsx
  <XbxPanel
    title="Starfall Horizon 6"
    headerRight={<XbxGamerscorePill score={48720} delta="+100" />}
  >
    <XbxButton variant="primary" size="md">
      Quick Resume
    </XbxButton>
  </XbxPanel>
  ```
- **DON'T** put white text on vibrant `#52c443` in Dark mode (`2.26:1` fails WCAG AA!) or hardcode `#101010` dark panels into Light mode:
  ```tsx
  {
    /* BAD: 2.26:1 contrast failure on #52c443 and breaks Studio Light polarity */
  }
  <button className="bg-[#52c443] text-white">Play Game</button>;
  ```
  Use `--xbx-primary` + `--xbx-ink-on-primary` (`8.37:1` Dark / `5.37:1` Light), or `--xbx-brand-emerald` (`#107c10`) + `--xbx-ink-on-emerald` (`#ffffff`, `5.37:1`) for compact solid `PASS` stamps.
- **DO** render Gamerscore totals (`48,720 G`), download rates (`412 Mbps`), frame-rate modes (`120Hz VRR`), and NVMe storage partitions with `--xbx-font-mono` + `.xbx-tabular`, and wrap every storage table in `overflow-x-auto`.
- **DON'T** embed Microsoft, Xbox, Game Pass, Halo, or Forza trademarked logos or copyrighted box art — always use the clean-room `EmeraldNexusMark` and fictional EmeraldBox OS titles.

---

## Step 5: Host Adoption Checklist

- Preserve the host application's game launch IPC, Quick Resume state hooks, voice chat WebRTC bindings, and cloud-streaming SDKs.
- Load `Plus Jakarta Sans`, `Inter`, `JetBrains Mono`, and `Noto Sans SC` via `brand.json` `fontImportUrls`.
- Verify both Dark (`.dark`, default) and Studio Light (`:root`) polarities, `390px` companion viewport wrapping (`overflow-x-hidden`, `min-w-0`, `overflow-x-auto` tables), glowing focus rims, and `role="alert"` validation before shipping.
