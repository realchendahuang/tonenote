# DESIGN.md — Steam Deck OS Design System (DeckCore OS Handheld Spec)

> Unofficial clean-room design system study inspired by **SteamOS** and **Big Picture Mode** handheld gaming UI grammar (`steamdeck.com`, `store.steampowered.com`). Engineered for portable console launchers, dense gamepad-first game libraries, live Gamescope-style FPS/TDP performance overlays, and NVMe/microSD hardware management consoles: `#0e141b` / `#1b2838` / `#2a3f5a` atmospheric slate-navy depth paired with extrapolated `#eef3f8` / `#ffffff` steam-mist Light mode, `#1a9fff` electric Steam Blue focus (`#0a64c2` Light AA), `Verified` / `Playable` / `Unsupported` compatibility taxonomy, persistent `[A][B][X][Y]` controller glyph prompt bars, and mathematically verified WCAG 2.1 AA contrast across every surface, hover state, badge, and telemetry readout. All product copy (`DeckCore OS` / 掌核 OS) and game entries are clean-room fictional entities containing zero Valve, Steam, or third-party trademarks.

---

## 1. Philosophy & Visual Thesis: Portable Console Depth with PC Engineering Honesty

A handheld PC console sits at an extraordinary intersection: it must feel as immediate, focused, and relaxing as a living-room game console controlled solely by thumbs and shoulder bumpers, yet never hide the underlying PC engineering telemetry—shader caches, Proton compatibility layers, TDP wattage envelopes, frametime stability, and removable microSD partitions—that enthusiasts rely on to squeeze four hours of smooth 45 FPS gameplay out of a battery-powered APU. Steam Deck OS achieves this balance through four core visual laws:

1. **Atmospheric Slate-Navy Depth (`#0e141b` → `#1b2838` → `#2a3f5a`)**: Pure `#000000` black feels harsh on handheld IPS and OLED displays in dim rooms, while flat neutral gray loses the signature maritime steel warmth of PC gaming libraries. The DeckCore OS elevation ladder steps cleanly from `#0e141b` (`--stm-bg`, deep slate backdrop) through `#1b2838` (`--stm-surface`, library shelves and hardware panels) to `#2a3f5a` (`--stm-surface-elevated`, focused tiles and quick-action decks), topped by an atmospheric radial electric-blue canopy (`--stm-hero-glow`) behind the active title. For bright daytime usage or companion web dashboards, `:root` Light Mode mirrors the exact cool-slate tonal temperature onto steam-mist `#eef3f8` and pure `#ffffff` cards.
2. **Unmistakable Gamepad Focus & `[A][B][X][Y]` Action Grammar**: Handheld players rarely hover with a mouse cursor. Focus is spatial, continuous, and decisive: the selected card or control claims a crisp `2px` high-contrast focus rim (`--stm-border-focus`) separated by a clean inner cutout (`--stm-shadow-focus`), while a persistent bottom controller prompt bar maps `[A]` (Confirm / Launch), `[B]` (Back / Dismiss), `[X]` (Options / Performance HUD), `[Y]` (Search / Filter), and `[LB]`/`[RB]` (Category Shoulders) to concrete actions at every screen depth.
3. **Zero-Ambiguity Compatibility Taxonomy (`Verified` / `Playable` / `Unsupported`)**: On portable PC hardware, knowing whether a title boots cleanly with controller prompts and legible 800p fonts matters more than promotional blurbs. Three instantly scannable semantic pills—emerald `Verified` (`--stm-verified-ink`), amber `Playable` (`--stm-playable-ink`), and crimson `Unsupported` (`--stm-danger-ink`)—sit directly on every game card and library row with explicit icon shapes (`✓`, `i`, `✕`) so colorblind users never rely on hue alone.
4. **Live Gamescope Performance HUD Honesty**: Power-user telemetry belongs one button press away in a dark translucent-feel slate drawer (`--stm-surface-hud`, `#111a24` dark / `#f5f9fc` light). Live FPS counters, frametime sparklines (`16.6ms`), TDP wattage limits (`3W–15W`), GPU clock sliders, FSR scaling filters, and battery countdowns render in strict tabular monospace (`--stm-font-mono`, `.stm-tabular`) so live adjustments never cause jitter or re-layout.

---

## 2. Color & Surface Hierarchy (`.dark` Default + `:root` Light)

Every surface, electric blue primary token, compatibility status tier, telemetry cyan indicator, ink level, hairline border, and focus halo is symmetrically defined across Dark Mode (`.dark`, default handheld posture) and extrapolated Steam-Mist Light Mode (`:root`, daylight companion posture). All 26 semantic token rows below map 1:1 to `tokens.css`:

| CSS Token (`tokens.css`)                     | Dark Mode (`.dark`, Default)              | Light Mode (`:root`, Extrapolated)      | Handheld OS & Big Picture Semantic Role                                                        |
| :------------------------------------------- | :---------------------------------------- | :-------------------------------------- | :--------------------------------------------------------------------------------------------- |
| `--stm-bg`                                   | `#0e141b`                                 | `#eef3f8`                               | Primary handheld workspace canvas beneath library shelves and settings panes                   |
| `--stm-surface`                              | `#1b2838`                                 | `#ffffff`                               | Library cards, game detail sheets, storage summary cards, bottom glyph bars                    |
| `--stm-surface-elevated`                     | `#2a3f5a`                                 | `#e1ebf4`                               | Secondary control wells, hovered shelves, button defaults, segmented tab tracks                |
| `--stm-surface-hover`                        | `#2f4663`                                 | `#d3e1ef`                               | Interactive row hover wash and elevated secondary button hover surface                         |
| `--stm-surface-inset`                        | `#0a0f15`                                 | `#e6eff7`                               | Recessed search input wells, PIN entry fields, frametime sparkline plots                       |
| `--stm-surface-hud`                          | `#111a24`                                 | `#f5f9fc`                               | Live FPS/TDP Gamescope-style performance overlay strip and Quick Access Menu drawer            |
| `--stm-ink`                                  | `#f0f6fc`                                 | `#0e1721`                               | Primary titles, active game headings, HUD numeric readouts, form input values                  |
| `--stm-ink-secondary`                        | `#c8d7e8`                                 | `#33465b`                               | Game descriptions, Proton compatibility notes, hardware setting summaries                      |
| `--stm-ink-muted`                            | `#b2c6dc`                                 | `#475c73`                               | Playtime metadata, microSD timestamps, table column headers, helper descriptions               |
| `--stm-brand-blue`                           | `#1a9fff`                                 | `#1a9fff`                               | Signature electric Steam Blue for active tab stripes, SVG reticles, non-text focus accents     |
| `--stm-primary` / `--stm-primary-hover`      | `#1a9fff` / `#47b2ff`                     | `#0a64c2` / `#0852a0`                   | Primary Launch/Install CTA fill and hover state (polarity-calibrated for WCAG AA)              |
| `--stm-ink-on-primary`                       | `#08131e`                                 | `#ffffff`                               | High-contrast label ink on `--stm-primary` and `--stm-primary-hover`                           |
| `--stm-primary-ink` / `--stm-primary-soft`   | `#99d6ff` / `rgba(26, 159, 255, 0.16)`    | `#064c96` / `rgba(10, 100, 194, 0.12)`  | Active navigation links, Proton tags, selected chip text, subtle selection washes              |
| `--stm-verified` / `--stm-verified-hover`    | `#1f7a3b` / `#196631`                     | `#1c7438` / `#155d2c`                   | Solid `Verified` badge/CTA fill (`--stm-ink-on-verified`: `#ffffff`)                           |
| `--stm-verified-ink` / `--stm-verified-soft` | `#86eba6` / `rgba(56, 184, 97, 0.16)`     | `#125a29` / `rgba(28, 116, 56, 0.12)`   | Soft `Verified` compatibility pills, 60fps locked indicators, cloud-synced status chips        |
| `--stm-playable` / `--stm-playable-hover`    | `#e5a922` / `#f0bc42`                     | `#d49312` / `#bd820e`                   | Solid `Playable` caution CTA fill (`--stm-ink-on-playable`: `#0e141b` / `#0e1721`)             |
| `--stm-playable-ink` / `--stm-playable-soft` | `#fbd06b` / `rgba(229, 169, 34, 0.16)`    | `#6e4603` / `rgba(212, 147, 18, 0.15)`  | Soft `Playable` compatibility pills, shader pre-cache alerts, battery-saver hints              |
| `--stm-danger` / `--stm-danger-hover`        | `#cf3641` / `#b82b35`                     | `#c42b37` / `#a5222d`                   | Destructive Uninstall/Format CTA and `[B]` back glyph fill (`--stm-ink-on-danger`: `#ffffff`)  |
| `--stm-danger-ink` / `--stm-danger-soft`     | `#ffb3ba` / `rgba(224, 69, 80, 0.16)`     | `#9e1c27` / `rgba(196, 43, 55, 0.12)`   | Soft `Unsupported` badges, thermal throttle warnings, inline `role="alert"` error text         |
| `--stm-telemetry` / `--stm-telemetry-ink`    | `#26c6da` / `#7aeaf8`                     | `#0891b2` / `#085868`                   | Live frametime graph stroke, TDP wattage meter fill, FSR active badge (`--stm-telemetry-soft`) |
| `--stm-border` / `--stm-border-strong`       | `#2d435e` / `#46658a`                     | `#c6d6e6` / `#9ab4cf`                   | `1px` panel seams, library card edges, controller glyph rings, button outlines                 |
| `--stm-border-focus` / `--stm-border-danger` | `#5cc0ff` / `rgba(255, 158, 166, 0.55)`   | `#0a64c2` / `rgba(196, 43, 55, 0.55)`   | High-visibility D-pad/keyboard focus rim and invalid settings input frame                      |
| `--stm-divider`                              | `rgba(240, 246, 252, 0.11)`               | `rgba(14, 23, 33, 0.11)`                | Crisp hairline rules separating HUD rows, storage volumes, and controller legend groups        |
| `--stm-hero-glow`                            | Radial electric blue top bloom (24% peak) | Radial steam-mist top highlight (14%)   | Atmospheric canopy behind the active hero game banner without muddying text contrast           |
| `--stm-shadow-card` / `--stm-shadow-hud`     | Deep slate elevation + crisp top edge     | Clean daylight drop + hairline ring     | Separates floating Gamescope HUD overlay panels cleanly above active library content           |
| `--stm-shadow-focus` / `--stm-shadow-danger` | `2px` cutout + `4px` electric blue halo   | `2px` white cutout + `4px` AA blue halo | Unmistakable gamepad selection indicator that never shifts box layout                          |

---

## 3. Typography & CJK Discipline

Handheld console interfaces compress desktop PC depth onto a 7-inch `1280×800` screen (or a `390px` companion viewport) while blending English game subtitles, Linux Proton build strings (`Proton 9.0-4`), numeric performance telemetry (`11.2W · 16.6ms · 68°C`), and Simplified Chinese system labels on the same horizontal line.

- **Handheld Display Stack (`--stm-font-display`)**: `"Barlow", "Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Barlow's crisp, slightly narrow industrial geometry keeps long game titles (`VALKYRIE DRIFT EX`, `ASHEN ORBIT: DIRECTOR'S CUT`) bold and legible inside compact handheld shelf tiles without awkward mid-word line breaks.
- **System & Library Prose Stack (`--stm-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Placing `"PingFang SC"`, `"Noto Sans SC"`, and `"Hiragino Sans GB"` right behind Inter guarantees crisp Sans-Serif CJK rendering across macOS, Linux SteamOS web views, and Windows without unintended serif fallback.
- **Performance Telemetry Stack (`--stm-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`. Every FPS cap (`45 FPS`), frametime sample (`22.2ms`), TDP limit (`10W`), GPU clock (`1100 MHz`), shader cache size (`4.2 GB`), and controller glyph keycap (`[LB]`, `[RB]`) renders in JetBrains Mono with `.stm-tabular` (`font-variant-numeric: tabular-nums`) so numbers never jitter horizontally as sliders move.
- **CJK Line-Height & Tracking Rule**: Keep English uppercase telemetry micro-labels tightly tracked (`tracking-[0.08em]`, `line-height: 1.2`), while Simplified Chinese compatibility explanations, offline mode notices, and storage descriptions maintain relaxed `line-height: 1.55–1.65` with zero negative letter-spacing so multi-stroke hanzi characters never crowd vertically.

| Type Role                       | Font Token           | Size / Line-Height   | Weight    | Handheld Console Application                                                |
| :------------------------------ | :------------------- | :------------------- | :-------- | :-------------------------------------------------------------------------- |
| **Hero Title / Shelf Heading**  | `--stm-font-display` | `24px–32px` / `1.08` | `700–800` | Focused game banner headline, home shelf title, OLED display mode header    |
| **Section / Drawer Heading**    | `--stm-font-display` | `16px–18px` / `1.22` | `700`     | Library shelf title, Quick Access Performance HUD header, storage bay label |
| **Card Title & Action Label**   | `--stm-font-sans`    | `13px–14px` / `1.35` | `600`     | Game card titles, `36px` button labels, shoulder category tabs, form labels |
| **Body & Compatibility Notes**  | `--stm-font-sans`    | `12px–13px` / `1.55` | `400–500` | Verified checklist details, cloud sync notes, controller mapping hints      |
| **Telemetry HUD & Glyph Strip** | `--stm-font-mono`    | `11px–12px` / `1.3`  | `500–700` | Live FPS/TDP counters, frametime ms, NVMe/microSD GB, `[A][B][X][Y]` pills  |

---

## 4. Layout Rhythm, Density & 390px Safety

1. **Thumb-Friendly Handheld Control Heights**: Unlike tiny `24px` desktop mouse toolbars, handheld console controls accommodate both touchscreens and rapid D-pad navigation. Standard buttons, segmented shoulder tabs, and search inputs lock to `--stm-control-h` (`36px`); primary hero `Launch` CTAs step up to `--stm-control-h-lg` (`42px`); compact inline HUD toggles and compatibility filter pills lock to `--stm-control-h-sm` (`28px`).
2. **Industrial Matte Radius Scale**: Avoid overly bubbly consumer pill cards. Use `--stm-radius-xs` (`3px`) for monospace telemetry chips and compatibility micro-tags, `--stm-radius-sm` (`5px`) for buttons, input wells, and progress tracks, `--stm-radius-md` (`8px`) for game library tiles and performance sub-cards, `--stm-radius-lg` (`12px`) for top-level hardware panels and Quick Access drawers, and `--stm-radius-pill` (`9999px`) strictly for circular controller face glyphs (`A`/`B`/`X`/`Y`), live status dots, and switch thumbs.
3. **Persistent Bottom Prompt Bar Discipline**: Every core handheld screen anchors its lower edge with a calm `--stm-surface` / `--stm-border` prompt strip displaying the active screen's controller verbs (`[A] Launch`, `[B] Back`, `[X] Performance HUD`, `[Y] Filter`, `[LB][RB] Switch Shelf`). Prompts remain wrapped cleanly (`flex-wrap`) so nothing clips on narrow viewports.
4. **390px & 540px Narrow Viewport Safety**:
   - Every scene wrapper applies `overflow-x-hidden` and every CSS Grid column / flex card child enforces `min-w-0` so long game titles, Proton build identifiers, and Linux mount paths (`/run/media/mmcblk0p1`) truncate or wrap cleanly with zero horizontal scrollbar leakage.
   - Multi-column storage partition tables (`NVMe 512GB` / `microSDXC 1TB`) and back-grip controller mapping tables ALWAYS wrap inside `overflow-x-auto` containers.
   - Library card grids scale cleanly from `1` column at `390px` to `2` columns at `sm`/`md` and `3` columns on desktop, while side-by-side Performance HUD + live viewport previews stack cleanly without hiding active telemetry sliders.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **Clean-Room Brand Mark & Iconography**: `DeckCoreMark` (geometric concentric handheld reticle + electric blue aperture arc, zero Steam/Valve trademarks) and `StmIcon` wrapping `lucide-react` at calibrated `1.75px` stroke width (`xs:12px`, `sm:14px`, `md:16px`, `lg:20px`).
- **Handheld Buttons & Switches**: `StmButton` (`default`, `primary`, `verified`, `playable`, `danger`, `ghost`) across `sm (28px)`, `md (36px)`, and `lg (42px)` with `.stm-deck-motion`, `.stm-focus-ring`, and embedded `StmSpinner`; `StmSwitch` for instant OS feature toggles (Per-Game Profile, Allow Tearing, Half-Rate Shading, Offline Mode).
- **Signature Deck Primitives**: `StmCompatBadge` (`verified`, `playable`, `unsupported` with explicit geometric icons `CheckCircle2` / `Info` / `AlertTriangle` and AA soft inks), `StmGlyph` & `StmGlyphBar` (circular `A`/`B`/`X`/`Y` face buttons and rectangular `LB`/`RB`/`≡` shoulder/menu keycaps), `StmPanel` (elevated `--stm-surface` or `--stm-surface-hud` hardware container), `StmShoulderTabs` (`[LB]` / `[RB]` navigable category bar), `StmTelemetryStat` (tabular monospace HUD tile), `StmAlert`, `StmInput` (recessed validated field with `aria-invalid` and `role="alert"`), and `StmSkeleton`.

### 7-State Interactive Boundary Matrix

| Component                 | Default                                                                     | Hover / D-Pad Highlight         | Focus-Visible                                                  | Active / Selected                               | Disabled / Loading / Error                                                   |
| :------------------------ | :-------------------------------------------------------------------------- | :------------------------------ | :------------------------------------------------------------- | :---------------------------------------------- | :--------------------------------------------------------------------------- |
| **`StmButton` Primary**   | `--stm-primary` (`#1a9fff` Dark / `#0a64c2` Light) + `--stm-ink-on-primary` | `--stm-primary-hover` (`120ms`) | `.stm-focus-ring`: `--stm-border-focus` + `--stm-shadow-focus` | Crisp `scale-[0.99]` tactile detent             | `opacity-45 cursor-not-allowed`; `loading` shows `StmSpinner` + `aria-busy`  |
| **`StmButton` Default**   | `--stm-surface-elevated` + `1px` `--stm-border` + `--stm-ink`               | `--stm-surface-hover` (`120ms`) | `--stm-shadow-focus` cutout halo                               | `--stm-border-strong` press depth               | Preserves exact `28px`/`36px`/`42px` height when transitioning to loading    |
| **Library Game Tile**     | `--stm-surface` + `1px` `--stm-border` + `StmCompatBadge`                   | `--stm-surface-elevated` lift   | `2px` `--stm-border-focus` + electric blue outer glow          | `--stm-primary-soft` banner + active `[A] Play` | Zero-match empty panel with one-click Reset Library Filters action           |
| **`StmInput` Field**      | `--stm-surface-inset` + `1px` `--stm-border`                                | `--stm-border-strong`           | `.stm-input-shell:focus-within` halo                           | Caret active + live filter count update         | `.stm-input-error` (`--stm-danger` + `--stm-shadow-danger`) + `role="alert"` |
| **`StmSwitch` & Sliders** | `--stm-surface-elevated` track + `--stm-border-strong`                      | High-contrast track rim         | `.stm-focus-ring`                                              | `--stm-primary` active fill + crisp thumb       | Keyboard Space/Enter & Arrow keys supported with live `aria-checked` state   |

### Handheld Motion Choreography

| Token             | Value                            | Choreography Role                                                                            |
| :---------------- | :------------------------------- | :------------------------------------------------------------------------------------------- |
| `--stm-dur-fast`  | `120ms`                          | Gamepad tile focus lock, button hover, shoulder tab switch, compatibility filter chip toggle |
| `--stm-dur-panel` | `180ms`                          | Quick Access Performance HUD drawer entry, game detail inspector reveal (`.stm-drawer-in`)   |
| `--stm-dur-hud`   | `240ms`                          | TDP wattage bar fill, NVMe/microSD storage allocation bar sweep, frametime bar transitions   |
| `--stm-ease-deck` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Crisp handheld console glide with immediate tactile response and zero elastic overshoot      |

All animations (`stm-drawer-in`, `stm-hud-pulse`, `stm-spin`, `stm-shimmer`) and transitions honor `@media (prefers-reduced-motion: reduce)` by collapsing durations to `0.01ms` and iterations to `1`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background pair across Dark Mode (`.dark`, default handheld mode) and Light Mode (`:root`, steam-mist companion mode) is mathematically verified to meet or exceed **WCAG 2.1 AA (`>= 4.5:1`)** across all six surfaces (including hover washes and elevated shelves), all solid buttons and hover states, and all alpha-composited compatibility pills:

- **Dark Mode (`.dark`, Default) Surface & Ink Ladder**:
  - `--stm-ink` (`#f0f6fc`) on `--stm-bg` (`#0e141b`) = **`17.00:1`** (AAA); on `--stm-surface` (`#1b2838`) = **`13.71:1`**; on `--stm-surface-elevated` (`#2a3f5a`) = **`9.86:1`**; on `--stm-surface-hover` (`#2f4663`) = **`8.86:1`**.
  - `--stm-ink-secondary` (`#c8d7e8`) on `--stm-bg` (`#0e141b`) = **`12.64:1`**; on `--stm-surface` (`#1b2838`) = **`10.19:1`**; on `--stm-surface-elevated` (`#2a3f5a`) = **`7.33:1`**.
  - `--stm-ink-muted` (`#b2c6dc`) on `--stm-bg` (`#0e141b`) = **`10.58:1`**; on `--stm-surface` (`#1b2838`) = **`8.53:1`**; on `--stm-surface-elevated` (`#2a3f5a`) = **`6.13:1`**; on `--stm-surface-hover` (`#2f4663`) = **`5.51:1`**; on `--stm-surface-inset` (`#0a0f15`) = **`10.99:1`**; on `--stm-surface-hud` (`#111a24`) = **`10.03:1`**.
- **Light Mode (`:root`, Extrapolated) Surface & Ink Ladder**:
  - `--stm-ink` (`#0e1721`) on `--stm-bg` (`#eef3f8`) = **`16.17:1`** (AAA); on `--stm-surface` (`#ffffff`) = **`18.05:1`**; on `--stm-surface-elevated` (`#e1ebf4`) = **`14.95:1`**.
  - `--stm-ink-secondary` (`#33465b`) on `--stm-surface` (`#ffffff`) = **`9.69:1`**; on `--stm-surface-elevated` (`#e1ebf4`) = **`8.02:1`**.
  - `--stm-ink-muted` (`#475c73`) on `--stm-bg` (`#eef3f8`) = **`6.17:1`**; on `--stm-surface` (`#ffffff`) = **`6.89:1`**; on `--stm-surface-elevated` (`#e1ebf4`) = **`5.71:1`**; on `--stm-surface-hover` (`#d3e1ef`) = **`5.18:1`**; on `--stm-surface-inset` (`#e6eff7`) = **`5.93:1`**.
- **Electric Steam Blue & Solid Action Buttons (Why Polarity-Aware Ink Matters)**:
  - Raw `#ffffff` white text on Electric Steam Blue `#1a9fff` measures only **`2.82:1`**—a severe WCAG AA failure for `Play` and `Install` buttons. DeckCore OS solves this cleanly without muting the signature `#1a9fff` glow in Dark Mode: Dark `--stm-primary` (`#1a9fff`) pairs with deep slate `--stm-ink-on-primary` (`#08131e`) for **`6.64:1`** (hover `#47b2ff` = **`8.09:1`**), while Light `--stm-primary` steps to calibrated `#0a64c2` paired with `#ffffff` for **`5.81:1`** (hover `#0852a0` = **`7.71:1`**).
  - `Verified` CTA: `--stm-ink-on-verified` (`#ffffff`) on `--stm-verified` (`#1f7a3b` Dark / `#1c7438` Light) = **`5.38:1`** Dark / **`5.83:1`** Light (hovers **`7.03:1`** / **`7.97:1`**).
  - `Playable` CTA: `--stm-ink-on-playable` (`#0e141b` Dark / `#0e1721` Light) on `--stm-playable` (`#e5a922` Dark / `#d49312` Light) = **`8.84:1`** Dark / **`6.86:1`** Light (hovers **`10.56:1`** / **`5.47:1`**).
  - `Danger` CTA & `[B]` glyph: `--stm-ink-on-danger` (`#ffffff`) on `--stm-danger` (`#cf3641` Dark / `#c42b37` Light) = **`4.93:1`** Dark / **`5.60:1`** Light (hovers **`6.11:1`** / **`7.33:1`**).
- **Alpha-Composited Compatibility & Telemetry Pills (Including Hover Washes)**:
  - Dark Mode over `--stm-surface-elevated` (`#2a3f5a`) / worst-case `--stm-surface-hover` (`#2f4663`): `--stm-primary-ink` (`#99d6ff`) on `--stm-primary-soft` = **`5.53:1`** / **`5.03:1`**; `--stm-verified-ink` (`#86eba6`) on `--stm-verified-soft` = **`5.86:1`** / **`5.35:1`**; `--stm-playable-ink` (`#fbd06b`) on `--stm-playable-soft` = **`5.64:1`** / **`5.15:1`**; `--stm-danger-ink` (`#ffb3ba`) on `--stm-danger-soft` = **`5.79:1`** / **`5.29:1`**; `--stm-telemetry-ink` (`#7aeaf8`) on `--stm-telemetry-soft` = **`5.86:1`** / **`5.34:1`**.
  - Light Mode over `--stm-surface` (`#ffffff`) / worst-case `--stm-surface-hover` (`#d3e1ef`): `--stm-primary-ink` (`#064c96`) = **`7.09:1`** / **`5.45:1`**; `--stm-verified-ink` (`#125a29`) = **`7.02:1`** / **`5.39:1`**; `--stm-playable-ink` (`#6e4603`) = **`7.24:1`** / **`5.58:1`**; `--stm-danger-ink` (`#9e1c27`) = **`6.59:1`** / **`5.00:1`**; `--stm-telemetry-ink` (`#085868`) = **`7.00:1`** / **`5.37:1`**.
- **Light/Dark Polarity Luminance Separation**: Light canvas `#eef3f8` (`L=0.891`) vs Dark canvas `#0e141b` (`L=0.007`) provides **`0.884`** relative luminance separation with zero polarity ambiguity.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** place `#ffffff` white text directly on `#1a9fff` electric Steam Blue (`2.82:1` fails WCAG AA) or on amber `--stm-playable` (`#e5a922`) — always pair `--stm-primary` with `--stm-ink-on-primary` and `--stm-playable` with `--stm-ink-on-playable`.
2. **NEVER** replace the signature `#0e141b` / `#1b2838` / `#2a3f5a` atmospheric slate-navy ladder with generic pure `#000000` black + neon magenta/rainbow RGB "gamer" gradients — SteamOS feels like matte anodized industrial hardware, not an RGB keyboard ad.
3. **NEVER** communicate `Verified`, `Playable`, or `Unsupported` compatibility with bare color dots alone — always pair color with explicit text labels and distinct icon geometry (`✓`, `i`, `✕`).
4. **NEVER** hardcode dark `#0e141b` or light `#ffffff` inline hex values inside interactive components or examples; bind every fill, text color, and hairline border to `--stm-*` variables so Dark and Light modes switch cleanly.
5. **NEVER** format live FPS counters, frametime ms, TDP watts, battery countdowns, or microSD capacities in proportional sans-serif — enforce `--stm-font-mono` and `.stm-tabular`.
6. **NEVER** omit `overflow-x-auto` around multi-column storage partition or grip-binding tables, or omit `aria-invalid` and `role="alert"` on validated device PIN/hostname forms.
7. **NEVER** include Valve, Steam, or Steam Deck trademark logos or third-party game art — always render the clean-room `DeckCoreMark` and fictional DeckCore OS titles.
