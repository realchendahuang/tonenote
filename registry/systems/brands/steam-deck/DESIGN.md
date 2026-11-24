# DESIGN.md — Steam Deck OS Design System (DeckCore OS Handheld Spec)

> Unofficial clean-room design system study inspired by **SteamOS 3 Gaming Mode** handheld UI grammar (`steamdeck.com`, `store.steampowered.com/steamdeck`). Engineered for portable console launchers, Big Art Mode horizontal capsule carousels, L1/R1 shoulder-tabbed game library grids, live MangoHud/Gamescope FPS/TDP performance overlays, and two-pane NVMe/microSD & back-grip settings consoles: `#0e141b` / `#171a21` / `#1b2838` / `#2a3f5a` atmospheric slate-navy depth paired with extrapolated `#eef3f8` / `#ffffff` steam-mist Light mode, `#1a9fff` Electric Steam Blue focus (`#0a64c2` Light AA), `Verified` (`#59bf40` disc) / `Playable` (`#f5b700` disc) / `Unsupported` compatibility taxonomy, persistent controller glyph prompt bars, and mathematically verified WCAG 2.1 AA contrast across every surface, hover state, badge, and telemetry readout. All product copy (`DeckCore OS` / 掌核 OS) and game titles are clean-room fictional entities containing zero Valve, Steam, or third-party trademarks.

---

## 1. Philosophy & Visual Thesis: Portable Console Depth with PC Engineering Honesty

A handheld PC console sits at an extraordinary intersection: it must feel as immediate, focused, and visual as a living-room console navigated purely by thumbs and shoulder bumpers, yet never hide the underlying PC engineering telemetry—shader caches, Proton compatibility layers, TDP wattage envelopes, frametime stability, and removable microSD partitions—that enthusiasts tune on the fly. Steam Deck OS achieves this balance through four visual laws:

1. **Atmospheric Slate-Navy Depth (`#0e141b` → `#171a21` → `#1b2838` → `#2a3f5a`)**: Pure `#000000` feels harsh next to vibrant game box art on 7–8 inch handheld displays, while flat neutral gray loses the maritime steel depth of PC game libraries. The DeckCore OS elevation ladder steps cleanly from `#0e141b` (`--stm-bg`, deep slate canvas) and `#171a21` (`--stm-header-bg`, top status & bottom glyph bars) through `#1b2838` (`--stm-surface`, library bays) to `#2a3f5a` (`--stm-surface-elevated`, focused drawers and control decks), topped by an electric-blue canopy (`--stm-hero-glow`) and hero artwork scrim (`--stm-scrim`). For bright daylight companion usage, `:root` Light Mode mirrors the exact cool-slate tonal temperature onto steam-mist `#eef3f8` and pure `#ffffff` cards.
2. **Big Art Capsules & Unmistakable Focus Outline**: Game artwork is the star of Gaming Mode. Horizontal home capsules and 2:3 vertical library covers carry bespoke vector box art with zero generic placeholder icons. The focused capsule elevates with a crisp white outline in Dark (`--stm-capsule-ring` + `--stm-shadow-capsule-focus`, switching to Electric Blue in Light) while a persistent bottom bar maps `DECK`, `[A]`, `[B]`, `[X]`, `[Y]`, `[L1]`/`[R1]`, and `•••` Quick Access to immediate actions.
3. **Zero-Ambiguity Compatibility Taxonomy (`Verified` / `Playable` / `Unsupported`)**: Every capsule carries an unmistakable corner compatibility disc (`--stm-verified-disc` emerald check, `--stm-playable-disc` amber `i`, or `--stm-danger` crimson `✕`) paired with full accessible pills (`--stm-verified-ink`, `--stm-playable-ink`, `--stm-danger-ink`) inside detail drawers so readiness parses in under a second.
4. **Slide-In Quick Access (`•••`) & Live MangoHud Honesty**: Power-user telemetry belongs one button press away in a slide-in right blade (`--stm-surface-hud`, `#111a24` dark / `#f5f9fc` light). Live 4-level MangoHud overlays, SVG frametime polylines, 40/60/90Hz frame limits, 3W–15W TDP sliders, FSR sharpness, and fan curves render in strict tabular monospace (`--stm-font-mono`, `.stm-tabular`) so live adjustments never cause jitter.

---

## 2. Color & Surface Hierarchy (`.dark` Default + `:root` Light)

Every surface, Electric Steam Blue token, compatibility tier, telemetry cyan indicator, ink level, hairline border, and focus halo is symmetrically defined across Dark Mode (`.dark`, default handheld posture) and extrapolated Steam-Mist Light Mode (`:root`, daylight companion posture). All semantic token rows below map 1:1 to `tokens.css`:

| CSS Token (`tokens.css`)                            | Dark Mode (`.dark`, Default)            | Light Mode (`:root`, Extrapolated)     | SteamOS Gaming Mode Semantic Role                                                                   |
| :-------------------------------------------------- | :-------------------------------------- | :------------------------------------- | :-------------------------------------------------------------------------------------------------- |
| `--stm-bg`                                          | `#0e141b`                               | `#eef3f8`                              | Primary handheld workspace canvas beneath library shelves and settings panes                        |
| `--stm-header-bg`                                   | `#171a21`                               | `#e2ebf4`                              | Top system status chrome, QAM far-right icon rail, and bottom controller glyph bar                  |
| `--stm-surface`                                     | `#1b2838`                               | `#ffffff`                              | Library cards, game detail sheets, storage summary cards, settings panes                            |
| `--stm-surface-elevated`                            | `#2a3f5a`                               | `#e1ebf4`                              | Secondary control wells, selected settings rail items, button defaults, segmented tab tracks        |
| `--stm-surface-hover`                               | `#2f4663`                               | `#d3e1ef`                              | Interactive row hover wash and elevated secondary button hover surface                              |
| `--stm-surface-inset`                               | `#0a0f15`                               | `#e6eff7`                              | Recessed search wells, PIN entry fields, frametime sparkline plots, rear controller diagram         |
| `--stm-surface-hud`                                 | `#111a24`                               | `#f5f9fc`                              | Live FPS/TDP Gamescope performance HUD panels and Quick Access Menu (`•••`) drawer                  |
| `--stm-overlay-backdrop` / `--stm-scrim`            | Dark veil / deep slate hero scrim       | Soft daylight veil / steam-mist scrim  | Separates slide-in Quick Access Menu overlays and ensures hero artwork text readability             |
| `--stm-ink`                                         | `#f0f6fc`                               | `#0e1721`                              | Primary titles, active game headings, HUD numeric readouts, form input values                       |
| `--stm-ink-secondary`                               | `#c8d7e8`                               | `#33465b`                              | Game descriptions, Proton compatibility notes, hardware setting summaries                           |
| `--stm-ink-muted`                                   | `#b2c6dc`                               | `#475c73`                              | Playtime metadata, microSD timestamps, table column headers, helper descriptions                    |
| `--stm-brand-blue`                                  | `#1a9fff`                               | `#1a9fff`                              | Signature Electric Steam Blue for top accent stripes, SVG reticles, non-text focus accents          |
| `--stm-primary` / `--stm-primary-hover`             | `#1a9fff` / `#47b2ff`                   | `#0a64c2` / `#0852a0`                  | Primary Play/Install CTA fill and hover state (polarity-calibrated for WCAG AA)                     |
| `--stm-ink-on-primary`                              | `#08131e`                               | `#ffffff`                              | High-contrast label ink on `--stm-primary` and `--stm-primary-hover`                                |
| `--stm-primary-ink` / `--stm-primary-soft`          | `#99d6ff` / `rgba(26, 159, 255, 0.16)`  | `#064c96` / `rgba(10, 100, 194, 0.12)` | Active navigation links, Proton tags, selected chip text, subtle selection washes                   |
| `--stm-verified` / `--stm-verified-hover`           | `#1f7a3b` / `#196631`                   | `#1c7438` / `#155d2c`                  | Solid `Verified` badge/CTA fill (`--stm-ink-on-verified`: `#ffffff`)                                |
| `--stm-verified-disc`                               | `#59bf40`                               | `#1f7a3b`                              | Crisp SteamOS circular Verified checkmark disc placed over game box-art capsules                    |
| `--stm-verified-ink` / `--stm-verified-soft`        | `#86eba6` / `rgba(89, 191, 64, 0.16)`   | `#125a29` / `rgba(28, 116, 56, 0.12)`  | Soft `Verified` compatibility pills, 90Hz locked indicators, cloud-synced status chips              |
| `--stm-playable` / `--stm-playable-hover`           | `#e5a922` / `#f0bc42`                   | `#d49312` / `#bd820e`                  | Solid `Playable` caution CTA fill (`--stm-ink-on-playable`: `#0e141b` / `#0e1721`)                  |
| `--stm-playable-disc`                               | `#f5b700`                               | `#d49312`                              | Crisp SteamOS circular Playable `i` disc placed over game box-art capsules                          |
| `--stm-playable-ink` / `--stm-playable-soft`        | `#fbd06b` / `rgba(245, 183, 0, 0.16)`   | `#6e4603` / `rgba(212, 147, 18, 0.15)` | Soft `Playable` compatibility pills, TDP warning notices, night mode readouts                       |
| `--stm-danger` / `--stm-danger-hover`               | `#cf3641` / `#b82b35`                   | `#c42b37` / `#a5222d`                  | Destructive Uninstall/Format CTA and `[B]` back glyph fill (`--stm-ink-on-danger`: `#ffffff`)       |
| `--stm-danger-ink` / `--stm-danger-soft`            | `#ffb3ba` / `rgba(224, 69, 80, 0.16)`   | `#9e1c27` / `rgba(196, 43, 55, 0.12)`  | Soft `Unsupported` badges, thermal throttle warnings, inline `role="alert"` error text              |
| `--stm-telemetry` / `--stm-telemetry-ink`           | `#26c6da` / `#7aeaf8`                   | `#0891b2` / `#085868`                  | Live frametime SVG polyline stroke, shader cache segment, FSR active badge (`--stm-telemetry-soft`) |
| `--stm-border` / `--stm-border-strong`              | `#2d435e` / `#46658a`                   | `#c6d6e6` / `#9ab4cf`                  | `1px` panel seams, capsule borders, controller glyph rings, button outlines                         |
| `--stm-border-focus` / `--stm-capsule-ring`         | `#5cc0ff` / `#ffffff`                   | `#0a64c2` / `#0a64c2`                  | High-visibility control focus rim and SteamOS white focused-capsule outline                         |
| `--stm-border-danger` / `--stm-divider`             | `rgba(255, 158, 166, 0.55)` / 11% white | `rgba(196, 43, 55, 0.55)` / 11% ink    | Invalid form field frame and subtle panel section dividers                                          |
| `--stm-shadow-card` / `--stm-shadow-hud`            | Deep slate elevation + crisp top edge   | Clean daylight drop + hairline ring    | Separates floating Quick Access HUD panels cleanly above active library content                     |
| `--stm-shadow-focus` / `--stm-shadow-capsule-focus` | Blue cutout halo / white capsule glow   | Blue cutout halo / electric blue lift  | Unmistakable gamepad selection indicator for buttons and focused Big Art capsules                   |
| `--stm-shadow-danger`                               | `0 0 0 2px rgba(255, 158, 166, 0.42)`   | `0 0 0 2px rgba(196, 43, 55, 0.34)`    | Invalid PIN / hostname input highlight ring                                                         |

---

## 3. Typography & CJK Discipline

Handheld console interfaces compress desktop PC depth onto a 7–8 inch `1280×800` screen while mixing English game titles, Linux Proton build strings (`Proton 9.0-4`), numeric performance telemetry (`11.1ms · 90 FPS · 11W`), and Simplified Chinese system labels on the same baseline.

- **Handheld Display Stack (`--stm-font-display`)**: `"Barlow", "Fira Sans", "Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Barlow and Fira Sans echo Motiva Sans's semi-condensed industrial geometry for crisp Big Art hero titles and capsule headings.
- **System & Library Prose Stack (`--stm-font-sans`)**: `"Fira Sans", "Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Placing `"PingFang SC"`, `"Noto Sans SC"`, and `"Hiragino Sans GB"` immediately behind Latin fonts guarantees crisp Sans-Serif CJK rendering across macOS, Linux SteamOS web views, and Windows.
- **Performance Telemetry Stack (`--stm-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`. Every FPS cap (`90 FPS`), frametime sample (`11.1ms`), TDP limit (`11W`), GPU clock (`1200 MHz`), shader cache size (`14.2 GB`), and controller keycap (`L1`, `R1`, `•••`) renders in JetBrains Mono with `.stm-tabular` (`font-variant-numeric: tabular-nums`) so numbers stay rock-steady as sliders move.

| Type Role                       | Font Token           | Size / Line-Height   | Weight    | Handheld Console Application                                                |
| :------------------------------ | :------------------- | :------------------- | :-------- | :-------------------------------------------------------------------------- |
| **Hero Title / Shelf Heading**  | `--stm-font-display` | `28px–40px` / `1.05` | `700–800` | Focused Big Art banner headline, active title inspector, OLED display title |
| **Section / Drawer Heading**    | `--stm-font-display` | `14px–18px` / `1.22` | `700`     | Library shelf title, Quick Access (`•••`) blade header, settings rail title |
| **Card Title & Action Label**   | `--stm-font-sans`    | `13px–14px` / `1.35` | `600`     | Capsule titles, `36px` button labels, L1/R1 shoulder tabs, form labels      |
| **Body & Compatibility Notes**  | `--stm-font-sans`    | `12px–13px` / `1.55` | `400–500` | Verified notes, What's New patch summaries, grip binding descriptions       |
| **Telemetry HUD & Glyph Strip** | `--stm-font-mono`    | `10px–12px` / `1.3`  | `500–700` | Live FPS/TDP MangoHud readouts, frametime ms, NVMe/SD GB, controller glyphs |

---

## 4. Layout Rhythm, Density & Narrow Viewport Safety

1. **Thumb-Friendly Handheld Control Heights**: Standard buttons, shoulder tabs, and inputs lock to `--stm-control-h` (`36px`); primary hero `Play` CTAs step up to `--stm-control-h-lg` (`42px`); compact inline HUD toggles and filter tags lock to `--stm-control-h-sm` (`28px`).
2. **Industrial Matte Radius Scale**: Use `--stm-radius-xs` (`3px`) for monospace telemetry chips and compatibility micro-tags, `--stm-radius-sm` (`5px`) for buttons and input wells, `--stm-radius-md` (`8px`) for game capsules and sub-cards, `--stm-radius-lg` (`12px`) for top-level panels and Quick Access drawers, and `--stm-radius-pill` (`9999px`) strictly for circular controller face glyphs (`A`/`B`/`X`/`Y`), compatibility discs, live dots, and switch thumbs.
3. **Persistent Top Status & Bottom Glyph Bars**: Every core screen opens with the top system status bar (`Search`, `Downloads`, `Wi-Fi 6E`, `78%`, `Clock`, `•••`) and closes with the SteamOS controller glyph strip (`DECK`, `A Play`, `B Back`, `X Options`, `••• Quick Access`).
4. **Responsive Safety Across Mobile & Handheld Viewports**: Every root shell enforces `overflow-x-hidden`, every grid/flex child uses `min-w-0`, horizontal capsule carousels scroll smoothly inside their track, and multi-column storage tables always wrap inside `overflow-x-auto`.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **Clean-Room Brand Mark, Cover Art & Iconography**: `DeckCoreMark` (geometric handheld aperture reticle), `StmGameArt` (8 bespoke multi-layered vector cover illustrations), and `StmIcon` wrapping `lucide-react` at `1.75px` stroke width.
- **Handheld Controls**: `StmButton` (`default`, `primary`, `verified`, `playable`, `danger`, `ghost`), `StmSwitch`, `StmInput` (validated field with `aria-invalid` and `role="alert"`), `StmShoulderTabs` (`L1`/`R1` or `LB`/`RB` category switcher), `StmStatusBar`, and `StmSkeleton`.
- **Signature Deck Primitives**: `StmCompatDisc` (circular green checkmark / yellow `i` / crimson `✕` capsule overlay), `StmCompatBadge`, `StmGlyph` & `StmGlyphBar` (`A`/`B`/`X`/`Y`/`L1`/`R1`/`LB`/`RB`/`DECK`/`•••`), `StmPanel`, `StmTelemetryStat`, and `StmAlert`.

### Motion Choreography

| Token             | Value                            | Choreography Role                                                                          |
| :---------------- | :------------------------------- | :----------------------------------------------------------------------------------------- |
| `--stm-dur-fast`  | `120ms`                          | Gamepad capsule focus ring snap, button hover, shoulder tab switch, filter chip toggle     |
| `--stm-dur-panel` | `180ms`                          | Quick Access Menu (`•••`) slide-in (`.stm-qam-slide`) and drawer reveal (`.stm-drawer-in`) |
| `--stm-dur-hud`   | `240ms`                          | NVMe/microSD storage bar sweep and performance telemetry transitions                       |
| `--stm-ease-deck` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Crisp handheld console glide with immediate tactile response and zero elastic overshoot    |

All custom keyframes (`stm-drawer-in`, `stm-qam-slide`, `stm-hud-pulse`, `stm-spin`, `stm-shimmer`) honor `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background pair across Dark Mode (`.dark`, default) and Light Mode (`:root`, steam-mist companion) is mathematically verified to meet or exceed **WCAG 2.1 AA (`>= 4.5:1`)** across all surfaces, buttons, hover states, and compatibility pills:

- **Dark Mode (`.dark`, Default)**: `--stm-ink` (`#f0f6fc`) on `--stm-bg` (`#0e141b`) = **`17.00:1`**; on `--stm-surface` (`#1b2838`) = **`13.71:1`**; `--stm-ink-muted` (`#b2c6dc`) on `--stm-surface-hover` (`#2f4663`) = **`5.51:1`**.
- **Light Mode (`:root`, Extrapolated)**: `--stm-ink` (`#0e1721`) on `--stm-bg` (`#eef3f8`) = **`16.17:1`**; on `--stm-surface` (`#ffffff`) = **`18.05:1`**; `--stm-ink-muted` (`#475c73`) on `--stm-surface-hover` (`#d3e1ef`) = **`5.18:1`**.
- **Electric Steam Blue Polarity Pairing**: Dark `--stm-primary` (`#1a9fff`) pairs with `--stm-ink-on-primary` (`#08131e`) for **`6.64:1`** (never `#ffffff`, which fails at `2.82:1`); Light `--stm-primary` (`#0a64c2`) pairs with `#ffffff` for **`5.81:1`**.
- **Light/Dark Polarity Luminance Separation**: Light canvas `#eef3f8` (`L=0.891`) vs Dark canvas `#0e141b` (`L=0.007`) provides **`0.884`** relative luminance separation.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** place `#ffffff` white text directly on `#1a9fff` Electric Steam Blue (`2.82:1` fails WCAG AA) or on amber `--stm-playable` — always pair `--stm-primary` with `--stm-ink-on-primary` and `--stm-playable` with `--stm-ink-on-playable`.
2. **NEVER** replace authentic Big Art Mode game capsules with generic 4-KPI stat card boxes or uniform plain icons inside colored squares.
3. **NEVER** leak QA or specification copy (`WCAG`, contrast ratios, viewport pixel checks, or clean-room self-narration) into product screens — keep every screen 100% authentic to the handheld OS experience.
4. **NEVER** hardcode dark `#0e141b` or light `#ffffff` fills onto UI chrome inside interactive components; bind chrome surfaces, borders, and text to `--stm-*` variables so Dark and Light polarities invert cleanly.
5. **NEVER** format live FPS counters, frametime ms, TDP watts, battery ETAs, or microSD capacities in proportional sans-serif — enforce `--stm-font-mono` and `.stm-tabular`.
6. **NEVER** include Valve, Steam, or Steam Deck trademark logos or third-party copyrighted game artwork — always use `DeckCoreMark` and original clean-room `StmGameArt` capsules.
