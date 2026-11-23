# DESIGN.md — Xbox Dashboard & Fluent Gaming Design System (EmeraldBox OS Console Spec)

> Unofficial clean-room design system study inspired by **Xbox Dashboard**, **Game Pass Library**, **Microsoft Fluent 2**, and **Xbox Accessibility Guidelines (XAGs)** (`xbox.com`, `fluent2.microsoft.design`, `learn.microsoft.com/en-us/gaming/accessibility/guidelines`). Engineered for living-room console home hubs, Quick Resume multi-title switching, subscription library shelves, 3-tab Guide voice/achievement overlay blades, and inclusive hardware management: deep matte console carbon (`#101010` / `#1a1a1a` / `#242424` Dark default) symmetrically paired with official Studio Light (`#f3f4f3` / `#ffffff` / `#e7eae7`), unmistakable Xbox Emerald (`#107c10` Light AA / `#52c443` Dark), crisp glowing emerald focus tile rims, circular Achievement Gamerscore (`G`) pills, and mathematically verified WCAG 2.1 AA (`>= 4.5:1`) contrast across every surface, hover wash, badge, and telemetry gauge. All system copy (**EmeraldBox OS** / 翠盒主机系统), subscription branding (**Emerald Pass**), and game titles are clean-room fictional entities containing zero Microsoft, Xbox, or third-party franchise trademarks.

---

## 1. Philosophy & Visual Thesis: Matte Living-Room Authority with Fluent Spatial Precision

A modern living-room gaming dashboard lives three meters away from the player on a 65-inch OLED television—and seconds later shifts onto a 390px mobile companion app for remote installs and party invites. Unlike translucent cobalt console glass or utilitarian PC-handheld slate-navy decks, **Xbox Dashboard & Fluent Gaming** anchors itself in matte architectural carbon, decisive emerald focus geometry, and frictionless instant-resume ergonomics.

Four visual principles define the EmeraldBox OS experience:

1. **Deep Matte Console Carbon (`#101010` → `#1a1a1a` → `#242424`) + Official Studio Light (`#f3f4f3` → `#ffffff`)**: Pure `#000000` swallows card edges and creates OLED smearing when scrolling horizontal game shelves, whereas blue-tinted navy drifts into handheld PC aesthetics. True console carbon steps neutrally from `#101010` (`--xbx-bg`, main living-room backdrop) through `#1a1a1a` (`--xbx-surface`, game tiles and library cards) to `#242424` (`--xbx-surface-elevated`, command decks and hovered shelves), with `#161616` (`--xbx-surface-blade`) grounding the slide-over Console Guide blade. In official Studio Light mode (`:root`), the same neutral matte discipline flips onto `#f3f4f3` studio stone and pure `#ffffff` tiles for daylight legibility and companion apps.
2. **Unmistakable Xbox Emerald & Glowing Focus Tile Rims**: On a console controlled by a thumbstick and D-pad, spatial focus is the single most critical interface element. Instead of faint gray outlines, the focused game tile claims a crisp `2px` luminous Xbox Emerald border (`--xbx-border-focus`), separated from the card artwork by an explicit `2px` inner carbon/white cutout and surrounded by a calibrated emerald halo (`--xbx-shadow-focus` pulsing gently toward `--xbx-shadow-focus-peak`). In Light mode, Xbox Emerald locks to authentic `#107c10` (with `#ffffff` text at `5.37:1` AA); in Dark mode, primary interactive emerald lifts to vibrant `#52c443` (with deep carbon `#091408` ink at `8.37:1` AAA) while solid `PASS` stamps retain `#107c10` + `#ffffff` (`5.37:1`).
3. **Achievement Gamerscore (`G`), Quick Resume & Subscription Fluency**: Three iconic console concepts sit at the top level of information architecture:
   - **Gamerscore (`G`) Medallions**: Circular golden `G` badges paired with rock-steady tabular scores (`48,720 G` / `+100 G` Rare Diamond unlock) celebrate player progression with unmistakable warmth (`--xbx-gold` / `--xbx-gold-ink`).
   - **Quick Resume (`QR`) Continuity**: Suspended games display live slot chips (`4s Resume · Saved State`) so players can hop between four active worlds without rebooting title screens.
   - **Emerald Pass & Cloud Taxonomy**: Compact rectangular `PASS`, `DAY ONE`, `X|S`, and `CLOUD` badges (`--xbx-brand-emerald`, `--xbx-cloud-ink`) clarify how each game can be launched immediately—downloaded locally or streamed instantaneously.
4. **Xbox Accessibility Guidelines (XAGs) Built Into the Foundation**: Following Microsoft's XAG 101 (text legibility), XAG 102 (contrast), and XAG 112–113 (UI focus navigation), every control enforces generous living-room hit heights (`38px–44px`), strict `>= 4.5:1` AA contrast across all states, explicit text labels alongside icons (never hue-only voice or status dots), and full `@media (prefers-reduced-motion: reduce)` stabilization.

---

## 2. Color & Surface Hierarchy (`.dark` Default + `:root` Studio Light)

Every matte carbon tier, Studio Light stone step, Xbox Emerald primary pair, Achievement Gold accent, Cloud Play Blue indicator, ink level, hairline divider, and glowing focus halo is symmetrically authored across Dark Mode (`.dark`, official living-room default) and Light Mode (`:root`, official Studio Light theme). All 28 semantic token rows below map 1:1 to `tokens.css`:

| CSS Token (`tokens.css`)                          | Dark Mode (`.dark`, Default)               | Light Mode (`:root`, Official)         | Console Dashboard & Fluent Gaming Semantic Role                                               |
| :------------------------------------------------ | :----------------------------------------- | :------------------------------------- | :-------------------------------------------------------------------------------------------- |
| `--xbx-bg`                                        | `#101010`                                  | `#f3f4f3`                              | Primary matte console backdrop behind recent-game shelves and library grids                   |
| `--xbx-surface`                                   | `#1a1a1a`                                  | `#ffffff`                              | Game tiles, Quick Resume slot cards, achievement list rows, storage summary panels            |
| `--xbx-surface-elevated`                          | `#242424`                                  | `#e7eae7`                              | Secondary command buttons, Guide tab tracks, download queue strips, skeleton bars             |
| `--xbx-surface-hover`                             | `#2e2e2e`                                  | `#dce0dc`                              | Interactive button hover fill, table row highlight, unfocused tile pointer wash               |
| `--xbx-surface-inset`                             | `#0a0a0a`                                  | `#ebeeeb`                              | Recessed library search wells, Gamertag/passkey fields, party chat input shells               |
| `--xbx-surface-blade`                             | `#161616`                                  | `#f8f9f8`                              | Slide-over Console Guide overlay blade housing Party Voice, Achievements, and Quick Resume    |
| `--xbx-ink`                                       | `#f3f5f3`                                  | `#101210`                              | Primary game headlines, Gamertag display, active Guide titles, tabular speed & GB readouts    |
| `--xbx-ink-secondary`                             | `#ccd2cc`                                  | `#343b34`                              | Achievement unlock descriptions, Quick Resume state notes, XAG accessibility explanations     |
| `--xbx-ink-muted`                                 | `#a4aea4`                                  | `#4b544b`                              | Release metadata, last-played timestamps, party ping, table column headers, helper text       |
| `--xbx-brand-emerald` / `--xbx-ink-on-emerald`    | `#107c10` / `#ffffff`                      | `#107c10` / `#ffffff`                  | Classic Xbox Green `PASS` stamp & `[A]` face-button glyph locked at `5.37:1` AA in both modes |
| `--xbx-primary` / `--xbx-primary-hover`           | `#52c443` / `#6cd65e`                      | `#107c10` / `#0b610b`                  | Primary Launch/Resume CTA fill and hover state calibrated for instant 10-foot recognition     |
| `--xbx-ink-on-primary`                            | `#091408`                                  | `#ffffff`                              | Polarity-calibrated label ink guaranteed >= `5.37:1` on `--xbx-primary` and hover states      |
| `--xbx-primary-ink` / `--xbx-primary-soft`        | `#80e872` / `rgba(82, 196, 67, 0.16)`      | `#0b5a0b` / `rgba(16, 124, 16, 0.12)`  | Soft `QUICK RESUME` pills, online presence text, active Guide tab ink, voice speaking ring    |
| `--xbx-gold` / `--xbx-gold-hover`                 | `#f2b824` / `#fac948`                      | `#d4980b` / `#bf8706`                  | Circular Gamerscore (`G`) medallion fill, Rare Diamond achievement accent, `[Y]` glyph        |
| `--xbx-ink-on-gold`                               | `#101010`                                  | `#101210`                              | High-contrast dark ink strictly paired with `--xbx-gold` (`>= 7.43:1` AAA in both modes)      |
| `--xbx-gold-ink` / `--xbx-gold-soft`              | `#ffd975` / `rgba(242, 184, 36, 0.16)`     | `#634400` / `rgba(212, 152, 11, 0.16)` | Soft Gamerscore totals (`48,720 G`), Rare Diamond badges, milestone progress pills            |
| `--xbx-cloud` / `--xbx-cloud-hover`               | `#4db2ff` / `#73c4ff`                      | `#0f62a4` / `#0b4e84`                  | Cloud Play instant-stream CTA fill and `[X]` controller prompt glyph                          |
| `--xbx-ink-on-cloud`                              | `#081421`                                  | `#ffffff`                              | High-contrast ink on `--xbx-cloud` buttons (`8.06:1` Dark / `6.36:1` Light)                   |
| `--xbx-cloud-ink` / `--xbx-cloud-soft`            | `#8ecfff` / `rgba(77, 178, 255, 0.16)`     | `#0c4e82` / `rgba(15, 98, 164, 0.12)`  | Soft `CLOUD` badges, remote-play status labels, `X                                            | S` optimization callouts |
| `--xbx-danger` / `--xbx-danger-hover`             | `#d63641` / `#ba2933`                      | `#c4202b` / `#a31822`                  | Uninstall / Leave Party destructive CTA and `[B]` back glyph (`--xbx-ink-on-danger`: `#fff`)  |
| `--xbx-danger-ink` / `--xbx-danger-soft`          | `#ffa1a8` / `rgba(214, 54, 65, 0.18)`      | `#9c161f` / `rgba(196, 32, 43, 0.12)`  | Muted microphone alerts, storage full warnings, inline `role="alert"` validation errors       |
| `--xbx-border` / `--xbx-border-strong`            | `#323632` / `#4e564e`                      | `#cfd5cf` / `#9aa59a`                  | `1px` matte tile seams, secondary button frames, Guide dividers, storage partition borders    |
| `--xbx-border-focus` / `--xbx-border-danger`      | `#52c443` / `rgba(255, 161, 168, 0.58)`    | `#107c10` / `rgba(196, 32, 43, 0.55)`  | Signature emerald focus tile border and invalid passkey/Gamertag field outline                |
| `--xbx-divider`                                   | `rgba(243, 245, 243, 0.11)`                | `rgba(16, 18, 16, 0.11)`               | Subtle horizontal separators inside Quick Resume lists, Guide blades, and footer prompt bars  |
| `--xbx-hero-glow`                                 | Emerald top radial canopy (20% peak)       | Soft emerald daylight wash (12% peak)  | Living-room atmospheric top glow behind the active hero game without reducing ink contrast    |
| `--xbx-shadow-card` / `--xbx-shadow-blade`        | Deep matte drop + emerald-tinted rim       | Clean daylight drop + hairline border  | Elevates floating Console Guide overlay blade cleanly above main dashboard tiles              |
| `--xbx-shadow-focus`                              | `2px` cutout + `4px #52c443` + glow        | `2px` cutout + `4px #107c10` + glow    | Signature glowing focus tile rim visible from across a living room                            |
| `--xbx-shadow-focus-peak` / `--xbx-shadow-danger` | Luminous emerald breath peak / danger ring | Deepened emerald peak / crimson ring   | Target keyframe for `.xbx-tile-active` focus breathing and error input highlight              |

---

## 3. Typography & CJK Discipline

Living-room console typography must remain crisp at three-meter TV viewing distances while seamlessly uniting English game titles (`STARFALL HORIZON 6`), console capability tags (`X|S · 120Hz VRR`), Gamerscore counters (`48,720 G`), and Simplified Chinese dashboard labels (`快速恢复 · 翠盒通行证`) inside compact tiles and Guide blades.

- **Fluent Console Display Stack (`--xbx-font-display`)**: `"Plus Jakarta Sans", "Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Plus Jakarta Sans provides clean geometric-humanist authority reminiscent of Segoe UI Variable Display, holding hero game titles, section headers, and Gamertag badges bold and uncramped across 10-foot and mobile screens.
- **Dashboard & Guide UI Stack (`--xbx-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Placing `"PingFang SC"`, `"Noto Sans SC"`, and `"Hiragino Sans GB"` immediately after Inter guarantees razor-sharp Simplified Chinese rendering across macOS, Windows, and mobile webviews with zero mixed-serif drift.
- **Gamerscore & Telemetry Mono Stack (`--xbx-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`. Every Gamerscore counter (`48,720 G`), achievement unlock increment (`+100 G`), download bandwidth (`412 Mbps`), NVMe expansion capacity (`824 / 1000 GB`), party latency (`18 ms`), and controller glyph (`[A]`, `[X]`, `[Y]`, `[≡]`) renders in JetBrains Mono with `.xbx-tabular` (`font-variant-numeric: tabular-nums`) so numbers never shimmer as downloads or voice meters update.
- **XAG 101 Legibility & CJK Spacing Rule**: Maintain minimum `11px` for monospace telemetry badges and `13px–14px` for interactive UI copy; keep Simplified Chinese achievement descriptions and XAG accessibility descriptions at `line-height: 1.55–1.65` with zero negative letter-spacing so multi-stroke hanzi characters never crowd on high-contrast OLED screens.

| Type Role                          | Font Token           | Size / Line-Height   | Weight    | Living-Room Console Application                                                  |
| :--------------------------------- | :------------------- | :------------------- | :-------- | :------------------------------------------------------------------------------- |
| **Hero Title / Dashboard Heading** | `--xbx-font-display` | `24px–32px` / `1.08` | `700–800` | Active hero game title, dashboard welcome header, Guide blade top title          |
| **Shelf & Blade Section Heading**  | `--xbx-font-display` | `16px–19px` / `1.22` | `700`     | Quick Resume shelf heading, Emerald Pass library header, storage expansion title |
| **Tile Title & Command Label**     | `--xbx-font-sans`    | `13px–14px` / `1.35` | `600`     | Game card titles, `38px` Fluent button labels, Guide tabs, form labels           |
| **Achievement & XAG Body Copy**    | `--xbx-font-sans`    | `12px–13px` / `1.58` | `400–500` | Achievement unlock conditions, Quick Resume notes, party chat messages           |
| **Gamerscore, Mbps & Glyph Bar**   | `--xbx-font-mono`    | `11px–12px` / `1.3`  | `600–700` | `48,720 G`, `412 Mbps`, `120Hz VRR`, `4s Resume`, `[A][B][X][Y]` prompt legends  |

---

## 4. Layout Rhythm, Density & 390px Safety

1. **10-Foot Console Hit Targets**: Dashboard buttons, search fields, and Guide tabs never shrink into cramped desktop toolbars. Compact badge filters and inline mute controls anchor at `--xbx-control-h-sm` (`30px`), primary dashboard actions and inputs use `--xbx-control-h` (`38px`), and hero `Launch` / `Quick Resume` / `Save Profile` CTAs step up to `--xbx-control-h-lg` (`44px`).
2. **Matte Fluent Tile Geometry**: Use `--xbx-radius-xs` (`4px`) for rectangular capability stamps (`PASS`, `X|S`, `QUICK RESUME`), `--xbx-radius-sm` (`6px`) for buttons, input shells, and progress bars, `--xbx-radius-md` (`10px`) for focusable game tiles and Quick Resume cards, `--xbx-radius-lg` (`14px`) for top-level dashboard containers and Console Guide blades, and `--xbx-radius-pill` (`9999px`) strictly for circular Gamerscore `G` medallions, controller face buttons (`A`/`B`/`X`/`Y`), voice indicators, and toggle switches.
3. **Persistent Controller Prompt Footer**: Every primary console scene closes with a clean `<XbxPromptBar>` anchoring concrete controller verbs (`[A] Resume`, `[B] Back`, `[X] Guide`, `[Y] Search Pass`, `[≡] Options`) alongside live console hardware telemetry (`120Hz VRR · Quick Resume Ready`), wrapping effortlessly across narrow mobile viewports via `flex-wrap`.
4. **390px & 540px Narrow Viewport Safety**:
   - Every scene wrapper enforces `overflow-x-hidden` while all CSS Grid tracks and flex items apply `min-w-0` so long game titles, Gamertag handles (`EmeraldVanguard#4092`), and expansion drive names truncate or wrap with zero horizontal page scroll.
   - Multi-column storage tables (Internal 1TB NVMe / 1TB Expansion Card / USB Archive) ALWAYS sit inside `overflow-x-auto` containers with crisp `min-w-[540px]` inner tables so capacity bars and tabular GB values stay cleanly aligned at `390px`.
   - Horizontal recent-game tile rows adapt from responsive `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4` grids so every glowing emerald focus rim renders with full clearance and never clips at viewport edges.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **Clean-Room Console Mark & Iconography**: `EmeraldNexusMark` (geometric concentric emerald-arc console emblem—zero Xbox/Microsoft trademarks) and `XbxIcon` wrapping `lucide-react` at calibrated `1.8px` Fluent console strokes (`xs:12px`, `sm:14px`, `md:16px`, `lg:20px`).
- **Signature Console Primitives**: `XbxGamerscorePill` (circular golden `G` medallion + tabular score + optional `+100` delta), `XbxBadge` (`pass`, `quick`, `cloud`, `gold`, `danger`, `neutral`), `XbxPanel` (`--xbx-surface` or `--xbx-surface-blade` Fluent card with crisp header bar), `XbxGuideTabs` (controller-navigable Guide tab strip with emerald bottom highlight), `XbxGlyph` & `XbxPromptBar` (circular `A`/`B`/`X`/`Y` face buttons and rectangular `LB`/`RB`/`≡` bumpers/menu icons), `XbxStatTile` (tabular console telemetry card).
- **Controls & Validation**: `XbxButton` (`default`, `primary`, `emerald`, `gold`, `cloud`, `danger`, `ghost`) across `sm (30px)`, `md (38px)`, and `lg (44px)` with `.xbx-motion`, `.xbx-focus`, and `XbxSpinner`; `XbxInput` (recessed validated field with `.xbx-input-error`, `aria-invalid`, and `role="alert"`); `XbxSwitch`; `XbxAlert`; and `XbxSkeleton`.

### 7-State Interactive Boundary Matrix

| Component               | Default                                                                     | Hover / Pre-Focus                   | Focus-Visible                                           | Active / Selected                                             | Disabled / Loading / Error                                                   |
| :---------------------- | :-------------------------------------------------------------------------- | :---------------------------------- | :------------------------------------------------------ | :------------------------------------------------------------ | :--------------------------------------------------------------------------- |
| **`XbxButton` Primary** | `--xbx-primary` (`#52c443` Dark / `#107c10` Light) + `--xbx-ink-on-primary` | `--xbx-primary-hover` (`110ms`)     | `.xbx-focus`: `2px` cutout + `4px` glowing emerald halo | Crisp `scale-[0.99]` console detent                           | `opacity-45 cursor-not-allowed`; `loading` shows `XbxSpinner` + `aria-busy`  |
| **Dashboard Game Tile** | `--xbx-surface` + `1px` `--xbx-border`                                      | `--xbx-surface-elevated` lift       | `.xbx-focus` glowing emerald rim                        | `.xbx-tile-active` pulsing emerald border + active `RESUME`   | Zero-match library empty card with one-click Reset Filters button            |
| **`XbxGuideTabs`**      | `--xbx-ink-secondary` on `--xbx-surface-elevated` track                     | `--xbx-ink` + `--xbx-surface-hover` | `.xbx-focus` emerald halo                               | `--xbx-primary-soft` fill + `--xbx-primary-ink` + emerald bar | Full keyboard navigation & `aria-selected` tab semantics                     |
| **`XbxInput` Field**    | `--xbx-surface-inset` + `1px` `--xbx-border`                                | `--xbx-border-strong`               | `.xbx-input-shell:focus-within` (`--xbx-shadow-focus`)  | Active cursor + real-time library/Gamertag feedback           | `.xbx-input-error` (`--xbx-danger` + `--xbx-shadow-danger`) + `role="alert"` |
| **`XbxSwitch`**         | `--xbx-surface-elevated` track + `--xbx-border-strong`                      | `--xbx-surface-hover`               | `.xbx-focus` glowing emerald halo                       | `--xbx-primary` fill + high-contrast thumb                    | Keyboard Space/Enter support + `role="switch"` and `aria-checked`            |

### Fluent Console Motion Choreography

| Token               | Value                               | Choreography Role                                                                          |
| :------------------ | :---------------------------------- | :----------------------------------------------------------------------------------------- |
| `--xbx-dur-fast`    | `110ms`                             | D-pad focus rim snap between tiles, button hover shifts, Guide tab switching, mute toggles |
| `--xbx-dur-blade`   | `200ms`                             | Console Guide overlay blade reveal, achievement unlock toast entrance (`.xbx-blade-in`)    |
| `--xbx-dur-meter`   | `260ms`                             | Download progress bar sweep, Gamerscore completion meter fill, NVMe storage bar transition |
| `--xbx-ease-fluent` | `cubic-bezier(0.16, 0.84, 0.24, 1)` | Snappy Fluent deceleration built for 60/120Hz living-room responsiveness with zero bounce  |

All animations (`xbx-focus-breathe`, `xbx-blade-in`, `xbx-voice-pulse`, `xbx-spin`, `xbx-shimmer`) and transitions collapse to `0.01ms` and single iteration under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background combination across Dark Mode (`.dark`, official living-room default) and Studio Light Mode (`:root`, official daylight theme) is mathematically verified to meet or exceed **WCAG 2.1 AA (`>= 4.5:1`)** across the full surface ladder (including hover surfaces and Guide blades), all solid CTAs, and all alpha-composited status pills:

- **Dark Mode (`.dark`, Default) Surface & Ink Verification**:
  - `--xbx-ink` (`#f3f5f3`) on `--xbx-bg` (`#101010`) = **`17.37:1`** (AAA); on `--xbx-surface` (`#1a1a1a`) = **`15.93:1`**; on `--xbx-surface-elevated` (`#242424`) = **`14.12:1`**; on `--xbx-surface-hover` (`#2e2e2e`) = **`12.40:1`**.
  - `--xbx-ink-secondary` (`#ccd2cc`) on `--xbx-bg` (`#101010`) = **`12.38:1`** (AAA); on `--xbx-surface-hover` (`#2e2e2e`) = **`8.84:1`**.
  - `--xbx-ink-muted` (`#a4aea4`) on `--xbx-bg` (`#101010`) = **`8.31:1`** (AAA); on `--xbx-surface-hover` (`#2e2e2e`) = **`5.93:1`** (AA).
  - Solid CTAs & Medallions: `--xbx-ink-on-primary` (`#091408`) on `--xbx-primary` (`#52c443`) = **`8.37:1`** (AAA) and on `--xbx-primary-hover` (`#6cd65e`) = **`10.24:1`**; `--xbx-ink-on-emerald` (`#ffffff`) on `--xbx-brand-emerald` (`#107c10`) = **`5.37:1`** (AA); `--xbx-ink-on-gold` (`#101010`) on `--xbx-gold` (`#f2b824`) = **`10.56:1`** (AAA); `--xbx-ink-on-cloud` (`#081421`) on `--xbx-cloud` (`#4db2ff`) = **`8.06:1`** (AAA); `--xbx-ink-on-danger` (`#ffffff`) on `--xbx-danger` (`#d63641`) = **`4.71:1`** (AA).
  - Alpha-composited pills (even over worst-case `--xbx-surface-hover` `#2e2e2e`): `--xbx-primary-ink` (`#80e872`) >= **`6.63:1`** (`12.42:1` on `#101010`); `--xbx-gold-ink` (`#ffd975`) >= **`7.07:1`**; `--xbx-cloud-ink` (`#8ecfff`) >= **`6.08:1`**; `--xbx-danger-ink` (`#ffa1a8`) >= **`6.17:1`**.
- **Light Mode (`:root`, Official Studio Light) Surface & Ink Verification**:
  - `--xbx-ink` (`#101210`) on `--xbx-bg` (`#f3f4f3`) = **`17.07:1`** (AAA); on `--xbx-surface` (`#ffffff`) = **`18.73:1`**; on `--xbx-surface-elevated` (`#e7eae7`) = **`15.48:1`**; on `--xbx-surface-hover` (`#dce0dc`) = **`14.12:1`**.
  - `--xbx-ink-secondary` (`#343b34`) on `--xbx-bg` (`#f3f4f3`) = **`10.46:1`** (AAA); on `--xbx-surface-hover` (`#dce0dc`) = **`8.65:1`**.
  - `--xbx-ink-muted` (`#4b544b`) on `--xbx-bg` (`#f3f4f3`) = **`7.14:1`** (AAA); on `--xbx-surface-hover` (`#dce0dc`) = **`5.90:1`** (AA).
  - Solid CTAs & Medallions: `--xbx-ink-on-primary` (`#ffffff`) on `--xbx-primary` (`#107c10`) = **`5.37:1`** (AA) and on `--xbx-primary-hover` (`#0b610b`) = **`7.70:1`** (AAA); `--xbx-ink-on-gold` (`#101210`) on `--xbx-gold` (`#d4980b`) = **`7.43:1`** (AAA); `--xbx-ink-on-cloud` (`#ffffff`) on `--xbx-cloud` (`#0f62a4`) = **`6.36:1`** (AA); `--xbx-ink-on-danger` (`#ffffff`) on `--xbx-danger` (`#c4202b`) = **`5.85:1`** (AA).
  - Alpha-composited pills (composited over worst-case `--xbx-surface-hover` `#dce0dc`): `--xbx-primary-ink` (`#0b5a0b`) >= **`5.46:1`**; `--xbx-gold-ink` (`#634400`) >= **`6.02:1`**; `--xbx-cloud-ink` (`#0c4e82`) >= **`5.52:1`**; `--xbx-danger-ink` (`#9c161f`) >= **`5.15:1`**.
- **Polarity Separation Law**: Studio Light `--xbx-bg` (`#f3f4f3`, relative luminance `0.903`) and Dark Carbon `--xbx-bg` (`#101010`, relative luminance `0.005`) span a `0.898` luminance delta, guaranteeing zero ambiguity between living-room night and daytime studio modes.

---

## 7. Anti-Slop Redlines

Reject any generated screen or component that violates these console design guardrails:

1. **No White Text on Bright Dark-Mode Emerald (`#52c443`) or Gold (`#f2b824`)**: White on `#52c443` fails at `2.26:1` and white on `#f2b824` fails at `1.77:1`. Always pair `--xbx-primary` with `--xbx-ink-on-primary` (`#091408` Dark / `#ffffff` Light) and `--xbx-gold` with `--xbx-ink-on-gold` (`#101010` / `#101210`), reserving `#ffffff` on green strictly for `--xbx-brand-emerald` (`#107c10`, `5.37:1`).
2. **No Cobalt PlayStation Glass or Slate-Navy Handheld Drift**: Never paint dashboard backdrops with cobalt blue obsidian or slate-navy gradients—preserve true neutral matte console carbon (`#101010` / `#1a1a1a` / `#242424`) punctuated solely by Xbox Emerald (`#52c443` / `#107c10`), Gamerscore Gold, and Cloud Blue.
3. **No Invisible Focus States on Game Tiles**: Living-room console tiles MUST never rely solely on faint opacity hover; focused cards MUST exhibit a high-contrast `2px` `--xbx-border-focus` outline and `--xbx-shadow-focus` glowing emerald rim with clean cutout separation.
4. **No Hardcoded Dark Backgrounds Breaking Studio Light Mode**: Never hardcode `bg-[#101010]`, `text-white`, or dark translucent overlays inside scene TSX—bind every layer, Guide blade, and tile to `--xbx-*` CSS tokens so official Studio Light polarity renders cleanly.
5. **No Unstable Telemetry Numbers or Unwrapped Storage Tables**: Always render Gamerscore (`G`), Mbps download gauges, `120Hz VRR` chips, and SSD TB capacities in `--xbx-font-mono` + `.xbx-tabular`, and wrap every storage expansion table in `overflow-x-auto`.
6. **No Proprietary Trademarks or Copyrighted Game IP**: Never include Xbox sphere trademarks, Game Pass logos, Segoe proprietary fonts, or copyrighted franchises—build strictly inside the clean-room **EmeraldBox OS** / **Emerald Pass** domain using `EmeraldNexusMark` and fictional original game titles.
