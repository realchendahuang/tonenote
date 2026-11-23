# DESIGN.md — Nintendo Switch OS Tactile Launcher (Kibō Pocket OS Spec)

> Unofficial clean-room design language study inspired by **iconic joyful tactile hybrid console OS launchers, Basic White / Basic Black system themes, and handheld digital storefronts** (`nintendo.com`). Built on clean matte Basic White (`#ebebeb`) and Basic Black (`#2d2d2d`) launcher canvases, dual Joy-Con Crimson (`#cc0010` Light AA / `#ff5964` Dark) and Aqua Cyan (`#007799` Light AA / `#1ad6ff` Dark) accents, the unmistakable animated pulsing Aqua focus ring (`@keyframes nsw-aqua-pulse`), rounded-square software tiles (`14px`), circular system dock buttons, and crisp controller-button footer legends. All platform entities (`Kibō Pocket OS` / 奇博掌机桌面), original game titles (`Breeze Island DX`, `Prism Kart Turbo`, `Starlight Kitchen Co-op`, `Tidepool Tactics`, `Acorn Rhythm`), and friend codes (`KB-4820-9173-6504`) are clean-room fictional domains with zero Nintendo trademarks or first-party IP.

---

## 1. Philosophy & Visual Thesis: Joyful Matte Clarity for Play Anywhere

Modern living-room gaming consoles often chase dark, moody cinema glass—layering translucent smoke, radial HDR blooms, and dense achievement feeds over full-bleed dark art. The hybrid handheld console OS philosophy deliberately goes in the exact opposite direction: it treats the operating system as a **quiet, instantly responsive matte toy-instrument** that gets out of the player's way in half a second, whether held six inches from a child's eyes in bright sunlight or docked to a living-room television across the sofa.

1. **Basic White (`#ebebeb`) & Basic Black (`#2d2d2d`) Matte Plastic Canvases**: Rather than pure harsh `#ffffff` backgrounds or ink-black `#000000` voids, Light Mode (`:root`, Basic White default) sits on a calm, glare-free matte light-grey canvas (`--nsw-bg: #ebebeb`) so pure white rounded-square game tiles (`--nsw-surface: #ffffff`) and circular system dock buttons pop effortlessly without heavy shadows. Dark Mode (`.dark`, Basic Black) adopts authentic matte charcoal (`--nsw-bg: #2d2d2d`) paired with soft dark-slate cards (`--nsw-surface: #363636`) and raised keycaps (`--nsw-surface-elevated: #404040`)—preserving tactile physicality without OLED halation or glossy glassmorphism.
2. **Dual Joy-Con Accents With Strict Functional Roles (`Crimson` + `Aqua Cyan`)**: The iconic twin-rail handheld silhouette inspires two clearly separated chromatic voices. **Joy-Con Crimson** (`--nsw-primary`: `#cc0010` Light AA / `#ff5964` Dark) anchors storefront browsing, digital purchase buttons, wishlist hearts, discount badges, and Right-Rail (`R`) player accents. **Joy-Con Aqua Cyan** (`--nsw-aqua`: `#007799` Light AA / `#1ad6ff` Dark; decorative `--nsw-brand-aqua`: `#00c3e3` / `#1ad6ff`) owns spatial navigation—driving the signature **animated pulsing Aqua focus ring**, selected game-tile highlights, active system settings indicators, and Left-Rail (`L`) player accents.
3. **Unmistakable Spatial HOME Menu Grammar**: Every player immediately recognizes the four horizontal strata of the launcher:
   - **Status Header**: Circular player profile avatars on the top-left; crisp tabular clock (`19:42`), Wi-Fi signal indicator, and battery percentage pill (`86%`) on the top-right.
   - **Rounded-Square Game Tile Shelf**: Bold `14px` rounded-square software cartridges arranged in a clean horizontal shelf, with the focused title caption floating clearly above the active tile inside its breathing Aqua cursor ring.
   - **Circular System Utility Dock**: Centered circular tactile icon buttons (`News`, `Store`, `Album`, `Controllers`, `Settings`, `Sleep`) spaced comfortably for both thumb-touch and D-pad cursor hopping.
   - **Controller-Button Footer Legend**: A hairline-separated matte footer bar anchored by high-contrast circular physical keycap glyphs (`A` Launch / Confirm, `B` Back, `X` Close Software, `Y` Change Sort, `+` Software Info) so every interactive affordance is self-explanatory at a glance.
4. **Zero-Friction Toyetic Accessibility**: Joyful design must still be rigorously accessible. Raw vivid Joy-Con Cyan (`#00c3e3`) looks wonderful as a `3px` glowing cursor ring, but white text on `#00c3e3` yields only `2.16:1` contrast. Therefore, every filled Aqua button and text label shifts cleanly to WCAG AA-calibrated `--nsw-aqua` (`#007799` Light = `5.12:1` / `#1ad6ff` Dark = `10.02:1` with `#051d24`), while Joy-Con Crimson buttons use `#cc0010` (`5.87:1` Light) and `#ff5964` (`6.45:1` Dark with `#1a0406`).

---

## 2. Color & Surface Hierarchy (`:root` Basic White + `.dark` Basic Black)

Every matte console surface, dual Joy-Con accent ramp, semantic game status token, ink tier, border, and pulsing Aqua cursor shadow mirrors symmetrically across Basic White (`:root`, default) and Basic Black (`.dark`). All 31 semantic token rows below map 1:1 to `tokens.css`:

| CSS Token (`tokens.css`)                         | Light Mode (`:root`, Basic White)        | Dark Mode (`.dark`, Basic Black)         | Hybrid Handheld Console Semantic Role                                                     |
| :----------------------------------------------- | :--------------------------------------- | :--------------------------------------- | :---------------------------------------------------------------------------------------- |
| `--nsw-bg`                                       | `#ebebeb`                                | `#2d2d2d`                                | Signature Basic White / Basic Black matte console launcher canvas                         |
| `--nsw-surface`                                  | `#ffffff`                                | `#363636`                                | Crisp rounded-square game tiles, circular dock buttons, storefront cards, settings panes  |
| `--nsw-surface-elevated`                         | `#dedede`                                | `#404040`                                | Secondary tactile buttons, storage meter tracks, inactive filter pills, skeletons         |
| `--nsw-surface-hover`                            | `#d4d4d4`                                | `#4a4a4a`                                | Pointer hover fill on secondary buttons, sidebar menu items, and album rows               |
| `--nsw-surface-inset`                            | `#e2e2e2`                                | `#222222`                                | Recessed Friend Code & Parental PIN input wells, search bars, download track grooves      |
| `--nsw-surface-code`                             | `#e5e5e5`                                | `#262626`                                | Monospace firmware badge strip, Friend Code blocks (`KB-4820-9173-6504`), file sizes      |
| `--nsw-ink`                                      | `#1f2328`                                | `#f5f5f7`                                | High-legibility matte ink for software titles, settings headings, keycap legends          |
| `--nsw-ink-secondary`                            | `#42474e`                                | `#d4d7dc`                                | Game descriptions, patch-note body prose, parental control guidance                       |
| `--nsw-ink-muted`                                | `#4d535c`                                | `#c2c7d0`                                | Playtime hours, publisher names, release dates, microSD capacity captions                 |
| `--nsw-brand-crimson`                            | `#e60012`                                | `#ff5964`                                | Decorative Right Joy-Con grip stripe, Store icon tint, unread news badge dot              |
| `--nsw-primary` / `--nsw-primary-hover`          | `#cc0010` / `#ab000d`                    | `#ff5964` / `#ff757e`                    | AA-calibrated Joy-Con Crimson primary CTA (`Launch`, `Purchase`, `Redeem`) & hover        |
| `--nsw-primary-ink` / `--nsw-primary-soft`       | `#a8000d` / `rgba(230, 0, 18, 0.11)`     | `#ffb8bd` / `rgba(255, 89, 100, 0.14)`   | Crimson discount badge text, eShop active sidebar row wash, Right-Rail badges             |
| `--nsw-ink-on-primary`                           | `#ffffff`                                | `#1a0406`                                | High-contrast button foreground on `--nsw-primary` and `--nsw-primary-hover`              |
| `--nsw-brand-aqua`                               | `#00c3e3`                                | `#1ad6ff`                                | Signature animated pulsing Aqua focus ring & Left Joy-Con grip indicator                  |
| `--nsw-aqua` / `--nsw-aqua-hover`                | `#007799` / `#00627e`                    | `#1ad6ff` / `#4be0ff`                    | AA-calibrated Joy-Con Aqua CTA (`Check Updates`, `Pair Grip`, `Apply Theme`) & hover      |
| `--nsw-aqua-ink` / `--nsw-aqua-soft`             | `#005c78` / `rgba(0, 195, 227, 0.12)`    | `#80ebff` / `rgba(26, 214, 255, 0.14)`   | Floating focused game title text, active settings category highlight, Left-Rail pills     |
| `--nsw-ink-on-aqua`                              | `#ffffff`                                | `#051d24`                                | High-contrast foreground paired with `--nsw-aqua` and `--nsw-aqua-hover`                  |
| `--nsw-success` / `--nsw-success-hover`          | `#177a3f` / `#126232`                    | `#38d97c` / `#5be395`                    | Connected online friend status, completed download action, verified battery fill          |
| `--nsw-success-ink` / `--nsw-success-soft`       | `#106131` / `rgba(30, 168, 85, 0.12)`    | `#85f2ac` / `rgba(40, 199, 111, 0.14)`   | Online co-op ready pill, download complete badge, cloud save synced alert                 |
| `--nsw-ink-on-success`                           | `#ffffff`                                | `#061e10`                                | Foreground paired with `--nsw-success`                                                    |
| `--nsw-warning` / `--nsw-warning-hover`          | `#f5a623` / `#de9112`                    | `#f5b025` / `#ffc147`                    | Low-battery / storage threshold button fill (`--nsw-ink-on-warning`: `#1f1600`)           |
| `--nsw-warning-ink` / `--nsw-warning-soft`       | `#754300` / `rgba(245, 158, 11, 0.14)`   | `#ffd97d` / `rgba(245, 158, 11, 0.14)`   | Local wireless sleep notice, limited-time sale countdown badge, archive reminder          |
| `--nsw-danger` / `--nsw-danger-hover`            | `#cc0010` / `#ab000d`                    | `#ff5964` / `#ff757e`                    | Delete save data / Parental PIN error fill (`--nsw-ink-on-danger`: `#ffffff` / `#1a0406`) |
| `--nsw-danger-ink` / `--nsw-danger-soft`         | `#a8000d` / `rgba(230, 0, 18, 0.11)`     | `#ffb8bd` / `rgba(255, 89, 100, 0.14)`   | Inline `role="alert"` Parental PIN / Friend Code error copy & archive warning             |
| `--nsw-border` / `--nsw-border-strong`           | `#cccccc` / `#a6a6a6`                    | `#4e4e4e` / `#6b6b6b`                    | Hairline footer divider, resting game tile edges, system settings column divider          |
| `--nsw-border-focus` / `--nsw-border-focus-alt`  | `#00c3e3` / `#007799`                    | `#1ad6ff` / `#7ceeff`                    | Two breathing color stops driving the pulsing Aqua focus cursor                           |
| `--nsw-border-danger` / `--nsw-divider`          | `rgba(204, 0, 16, 0.6)` / `14%` ink      | `rgba(255, 89, 100, 0.65)` / `14%` ink   | Invalid form field border and horizontal settings row hairline dividers                   |
| `--nsw-shadow-tile`                              | `0 2px 6px rgba(0, 0, 0, 0.08)`          | `0 4px 10px rgba(0, 0, 0, 0.32)`         | Crisp physical cartridge elevation for resting game tiles and dock buttons                |
| `--nsw-shadow-focus` / `--nsw-shadow-focus-peak` | `3px #00c3e3` ↔ `3px #007799` outer aqua | `3px #1ad6ff` ↔ `3px #7ceeff` outer aqua | Signature pulsing Aqua focus ring oscillation (`@keyframes nsw-aqua-pulse`)               |
| `--nsw-shadow-danger`                            | `0 0 0 3px rgba(204, 0, 16, 0.28)`       | `0 0 0 3px rgba(255, 89, 100, 0.34)`     | Accessible red focus halo for invalid Parental PIN or eShop code fields                   |

---

## 3. Typography & CJK Discipline

Handheld console UI blends friendly Japanese/Western rounded sans-serif legibility with ultra-clear system telemetry (24-hour clock `19:42`, battery `86%`, software versions `Ver. 1.4.2`, storage sizes `6.8 GB`, and Friend Codes `KB-4820-9173-6504`):

- **Friendly Rounded Console Sans (`--nsw-font-sans`)**: `"Nunito", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Echoes the open apertures and subtle rounded terminals of UD Shin Go—delivering joyful warmth at `700`/`800` weights for focused game titles and storefront badges while rendering Simplified Chinese menus, news stories, and parental guidance cleanly via `"PingFang SC"`, `"Noto Sans SC"`, and `"Hiragino Sans GB"`.
- **Console Status, Firmware & Code Mono (`--nsw-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`. Reserved for system status clock, battery percentage, download transfer speeds (`42.8 MB/s`), storage capacities, controller keycap glyphs (`A`, `B`, `X`, `Y`, `+`, `L`, `R`), and 12-digit Friend Codes.
- **Bilingual Line-Height & Handheld Distance Legibility**: Short launcher labels, game-tile titles, and controller legend hints sit tightly at `1.25–1.35`, while multi-line Chinese news bulletins, game synopses, and parental restriction instructions keep `line-height: 1.6` so reading on a compact handheld screen never causes eye strain.
- **Strict Tabular Numerals (`.nsw-tabular`)**: Always apply `.nsw-tabular` (`font-variant-numeric: tabular-nums`) to download progress bars (`68%`), remaining minutes, battery percentages, prices (`¥298` / `$49.99`), and microSD space tables so dynamic updates stay rock-solid.

| Type Role                         | Font Token        | Size / Line-Height      | Weight    | Hybrid Handheld Console OS Application                                     |
| :-------------------------------- | :---------------- | :---------------------- | :-------- | :------------------------------------------------------------------------- |
| **Focused Floating Game Title**   | `--nsw-font-sans` | `20px–26px` / `1.15`    | `800`     | Active tile title hovering above the HOME shelf in `--nsw-aqua-ink`        |
| **Storefront / Settings Heading** | `--nsw-font-sans` | `17px–20px` / `1.25`    | `700–800` | eShop section headers, System Settings detail pane titles, News headlines  |
| **Card Title & Menu Item**        | `--nsw-font-sans` | `14px–15px` / `1.35`    | `700`     | Sidebar settings items, game catalog titles, alert headings, switch labels |
| **Body Prose & Helper Copy**      | `--nsw-font-sans` | `12.5px–13.5px` / `1.6` | `500–600` | News paragraphs, software descriptions, controller pairing instructions    |
| **Keycap / Clock / Storage Mono** | `--nsw-font-mono` | `11px–12px` / `1.3`     | `600–700` | `19:42`, `86%`, `Ver. 19.2.0`, `KB-4820-9173-6504`, `A / B / X / Y / +`    |

---

## 4. Layout Rhythm, Density & 390px Safety

1. **Thumb-Friendly Console Control Targets**: Size interactive controls for effortless touch and directional-pad navigation: `--nsw-control-h-sm` (`34px`) for compact category chips and sort toggles, `--nsw-control-h` (`42px`) for primary storefront buttons and settings actions, and `--nsw-control-h-lg` (`48px`) for prominent launch CTAs and PIN/Friend-Code inputs.
2. **Tactile Rounded-Square Radii**: Pair `--nsw-radius-sm` (`6px`) for discount ribbons and compact chips, `--nsw-radius-md` (`10px`) for primary buttons, alerts, and input shells, `--nsw-radius-tile` (`14px`) for the iconic rounded-square software tiles and cards, and `--nsw-radius-pill` (`9999px`) for circular HOME utility dock icons, controller keycap circles (`A`/`B`/`X`/`Y`), avatar medallions, and capsule toggle switches.
3. **Persistent Hairline Header & Controller Footer Rhythm**: Every launcher and system scene anchors itself between a clean top status/header bar and a matte bottom hairline controller-button legend (`--nsw-divider`)—giving immediate handheld OS recognition without crowding the central content canvas.
4. **390px & 540px Mobile Overflow Safety**:
   - Every scene root enforces `overflow-x-hidden` while flex/grid columns carry `min-w-0` so game titles, sidebar items, and controller legends wrap cleanly at `390px`.
   - The horizontal rounded-square game tile shelf adapts smoothly (`grid-cols-2 sm:grid-cols-3 lg:grid-cols-5` or clean responsive shelf wrapping) with generous padding around `.nsw-aqua-cursor` so the `7px` pulsing Aqua focus halo never clips against parent edges.
   - All microSD storage breakdown tables and game patch-schedule tables sit inside `overflow-x-auto` wrappers with crisp `whitespace-nowrap` tabular figures.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **Clean-Room Platform Mark & Icons**: `KiboDockMark` (twin matte rail strips — Left Aqua `--nsw-brand-aqua` and Right Crimson `--nsw-brand-crimson` — flanking a square matte handheld bezel, zero Nintendo Switch trademarks) and `NswIcon` wrapping `lucide-react` at friendly `2.0px` rounded strokes (`xs:14px`, `sm:16px`, `md:20px`, `lg:24px`).
- **Tactile Console Controls**: `NswButton` (`crimson` primary storefront/launch CTA, `aqua` system/pairing CTA, `surface` matte elevated button, `ghost`, `danger`) across `sm (34px)`, `md (42px)`, and `lg (48px)` with `.nsw-btn-motion`, `.nsw-focus-ring`, and embedded `NswSpinner`.
- **Signature Launcher Primitives**:
  - `NswGameTile`: Rounded-square (`14px`) software cartridge tile with clean-room vector cover art, playtime badge, and `.nsw-aqua-cursor` animated pulsing Aqua focus ring + subtle `scale(1.03)` lift when focused!
  - `NswSystemIconBtn`: Circular (`48px` / `52px`) HOME Menu utility dock button with crisp icon glyph, optional crimson notification dot, and Aqua focus ring on selection.
  - `NswActionLegend`: Authentic matte hairline footer bar rendering circular solid keycap badges (`A`, `B`, `X`, `Y`, `+`, `L/R`) paired with clear bilingual action labels.
  - `NswBadge`, `NswCard`, `NswSwitch` (joyful capsule toggle), `NswInput` (`48px` validated Friend Code / Parental PIN input with `aria-invalid` and `role="alert"`), `NswAlert`, and `NswSkeleton`.

### 7-State Interactive Boundary Matrix

| Component               | Default                                                               | Hover                               | Focus-Visible / Selected                                        | Active / Pressed                               | Disabled / Loading / Error                                                   |
| :---------------------- | :-------------------------------------------------------------------- | :---------------------------------- | :-------------------------------------------------------------- | :--------------------------------------------- | :--------------------------------------------------------------------------- |
| **`NswGameTile`**       | `--nsw-surface` + `1px` `--nsw-border` + `--nsw-shadow-tile` (`14px`) | Subtle lift + `--nsw-border-strong` | `.nsw-aqua-cursor`: pulsing `3px–7px` Aqua halo + `scale(1.03)` | Tactile click detent (`scale(0.98)`)           | Cartridge icon badge if ejected; `NswSkeleton` during library sync           |
| **`NswButton` Crimson** | `--nsw-primary` + `--nsw-ink-on-primary` (`5.87:1` L / `6.45:1` D)    | `--nsw-primary-hover` (`130ms`)     | `.nsw-focus-ring` (`--nsw-shadow-focus`)                        | Quick snap press (`130ms`)                     | `opacity-45 cursor-not-allowed`; `loading` shows `NswSpinner` + `aria-busy`  |
| **`NswButton` Aqua**    | `--nsw-aqua` + `--nsw-ink-on-aqua` (`5.12:1` L / `10.02:1` D)         | `--nsw-aqua-hover` (`130ms`)        | `.nsw-focus-ring` (`--nsw-shadow-focus`)                        | Quick snap press (`130ms`)                     | Dedicated to system sync, controller pairing, and calibration                |
| **`NswSystemIconBtn`**  | Circular `--nsw-surface` + `--nsw-shadow-tile` (`--nsw-radius-pill`)  | `--nsw-surface-hover`               | `.nsw-aqua-cursor` pulsing ring + floating tooltip caption      | Active Aqua border + icon tint                 | Crimson badge dot for unread News / Store deals                              |
| **`NswInput`**          | `--nsw-surface-inset` + `1px` `--nsw-border` (`48px` H, `10px`)       | `--nsw-border-strong`               | `.nsw-input-shell:focus-within` Aqua border + `3px` halo        | Caret active in `--nsw-ink`                    | `.nsw-input-error` (`--nsw-danger` + `--nsw-shadow-danger`) + `role="alert"` |
| **`NswSwitch`**         | Capsule track (`--nsw-surface-elevated`) + circular thumb             | `--nsw-border-strong`               | `.nsw-focus-ring` Aqua ring                                     | Flips to `--nsw-aqua` or `--nsw-primary` track | `aria-checked`, explicit ON/OFF caption                                      |

### Joyful Rail-Click Motion Choreography

| Token             | Value                            | Choreography Role                                                                                             |
| :---------------- | :------------------------------- | :------------------------------------------------------------------------------------------------------------ |
| `--nsw-dur-snap`  | `130ms`                          | Joy-Con button click feedback, capsule toggle flips, wishlist hearts, category tab clicks (`.nsw-btn-motion`) |
| `--nsw-dur-tile`  | `190ms`                          | Game tile directional focus lift (`scale 1.03`), album preview swaps, card entries (`.nsw-tile-motion`)       |
| `--nsw-ease-snap` | `cubic-bezier(0.22, 1, 0.36, 1)` | Crisp, bright physical click settle evoking detachable handheld rails without sluggish float                  |
| `nsw-aqua-pulse`  | `1600ms` infinite ease-in-out    | Iconic gentle breathing pulse between `--nsw-shadow-focus` and `--nsw-shadow-focus-peak` on focused tiles     |

All transitions and prefixed keyframes (`nsw-aqua-pulse`, `nsw-tile-in`, `nsw-spin`, `nsw-shimmer`) collapse to `0.01ms` and `1` iteration under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background pair across Basic White (`:root`, default) and Basic Black (`.dark`) is mathematically calibrated to exceed **WCAG 2.1 AA (`>= 4.5:1`)** across canvas, card, elevated tray, hover, button, and alpha-composited badge surfaces:

- **Light Mode (`:root`, Basic White) Surface & Ink Contrast**:
  - `--nsw-ink` (`#1f2328`) on `--nsw-bg` (`#ebebeb`) = **`13.25:1`** (AAA); on `--nsw-surface` (`#ffffff`) = **`15.80:1`**; on `--nsw-surface-elevated` (`#dedede`) = **`11.74:1`**.
  - `--nsw-ink-secondary` (`#42474e`) on `--nsw-bg` (`#ebebeb`) = **`7.85:1`**; on `--nsw-surface-elevated` (`#dedede`) = **`6.96:1`**.
  - `--nsw-ink-muted` (`#4d535c`) on `--nsw-bg` (`#ebebeb`) = **`6.51:1`**; on `--nsw-surface` (`#ffffff`) = **`7.76:1`**; on `--nsw-surface-elevated` (`#dedede`) = **`5.77:1`**; on `--nsw-surface-hover` (`#d4d4d4`) = **`5.23:1`**.
- **Dark Mode (`.dark`, Basic Black) Surface & Ink Contrast**:
  - `--nsw-ink` (`#f5f5f7`) on `--nsw-bg` (`#2d2d2d`) = **`12.65:1`** (AAA); on `--nsw-surface` (`#363636`) = **`11.10:1`**; on `--nsw-surface-elevated` (`#404040`) = **`9.52:1`**; on `--nsw-surface-hover` (`#4a4a4a`) = **`8.14:1`**.
  - `--nsw-ink-secondary` (`#d4d7dc`) on `--nsw-surface-elevated` (`#404040`) = **`7.19:1`**.
  - `--nsw-ink-muted` (`#c2c7d0`) on `--nsw-bg` (`#2d2d2d`) = **`8.12:1`**; on `--nsw-surface` (`#363636`) = **`7.12:1`**; on `--nsw-surface-elevated` (`#404040`) = **`6.11:1`**; on `--nsw-surface-hover` (`#4a4a4a`) = **`5.22:1`**.
- **Dual Joy-Con Crimson & Aqua CTAs (Both Polarities)**:
  - Light Crimson Primary: `--nsw-ink-on-primary` (`#ffffff`) on `--nsw-primary` (`#cc0010`) = **`5.87:1`** (hover `#ab000d` = **`7.67:1`**).
  - Dark Crimson Primary: `--nsw-ink-on-primary` (`#1a0406`) on `--nsw-primary` (`#ff5964`) = **`6.45:1`** (hover `#ff757e` = **`7.61:1`**).
  - Light Aqua Cyan CTA: `--nsw-ink-on-aqua` (`#ffffff`) on `--nsw-aqua` (`#007799`) = **`5.12:1`** (hover `#00627e` = **`6.89:1`**). Raw `--nsw-brand-aqua` (`#00c3e3`) is strictly limited to non-text pulsing focus halos and decorative left-rail indicators.
  - Dark Aqua Cyan CTA: `--nsw-ink-on-aqua` (`#051d24`) on `--nsw-aqua` (`#1ad6ff`) = **`10.02:1`** (hover `#4be0ff` = **`11.10:1`**).
  - Console Semantics: Light `--nsw-success` (`#177a3f` + `#ffffff` = **`5.40:1`**), `--nsw-warning` (`#f5a623` + `#1f1600` = **`8.83:1`**); Dark `--nsw-success` (`#38d97c` + `#061e10` = **`9.48:1`**), `--nsw-warning` (`#f5b025` + `#1f1600` = **`9.48:1`**).
- **Alpha-Composited Badges & Channel Pills (Worst-Case Elevated Backdrops)**:
  - Light mode composited over `--nsw-surface-elevated` (`#dedede`): Crimson `--nsw-primary-ink` (`#a8000d` over `--nsw-primary-soft`) = **`4.87:1`** (`6.46:1` over `#ffffff`), Aqua `--nsw-aqua-ink` (`#005c78` over `--nsw-aqua-soft`) = **`5.17:1`**, Success `--nsw-success-ink` (`#106131`) = **`5.07:1`**, Warning `--nsw-warning-ink` (`#754300`) = **`5.66:1`**.
  - Dark mode composited over `--nsw-surface-elevated` (`#404040`): Crimson `--nsw-primary-ink` (`#ffb8bd` over `--nsw-primary-soft`) = **`5.48:1`** (`6.27:1` over `#363636`), Aqua `--nsw-aqua-ink` (`#80ebff` over `--nsw-aqua-soft`) = **`5.79:1`**, Success `--nsw-success-ink` (`#85f2ac`) = **`6.07:1`**, Warning `--nsw-warning-ink` (`#ffd97d`) = **`6.06:1`**.
- **Light/Dark Polarity Luminance Separation**: Basic White `#ebebeb` (`L=0.831`) vs Basic Black `#2d2d2d` (`L=0.026`) creates a clean `0.805` luminance gap with zero polarity inversion.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** place white text on raw neon Joy-Con Aqua `#00c3e3` (`2.16:1` fails WCAG AA) or white text on `--nsw-warning` amber fills — bind Aqua buttons strictly to `--nsw-aqua` + `--nsw-ink-on-aqua` and reserve `--nsw-brand-aqua` for pulsing focus halos and decorative left-rail grips.
2. **NEVER** replace matte Basic White (`#ebebeb`) / Basic Black (`#2d2d2d`) with dark obsidian smoked glass, HDR cobalt radial blooms, or cyberpunk neon glows — that belongs to living-room cinema consoles, not a joyful matte tactile handheld OS.
3. **NEVER** omit the signature pulsing Aqua focus cursor (`.nsw-aqua-cursor`) on the active HOME game tile or omit the matte controller-button footer legend (`A` / `B` / `X` / `Y` / `+`) on launcher and system screens.
4. **NEVER** use sharp `0px` brutalist corners on game tiles or circular system utility dock buttons — software cartridges must keep their tactile `--nsw-radius-tile` (`14px`) geometry and utility dock items must remain crisp `--nsw-radius-pill` circles.
5. **NEVER** hardcode literal `#ebebeb`, `#2d2d2d`, or `#ffffff` inline styles inside interactive scenes — always route every surface, border, and ink through `--nsw-*` variables so Basic White and Basic Black invert seamlessly.
6. **NEVER** omit `overflow-x-auto` around storage or patch-schedule tables, or omit `aria-invalid` and `role="alert"` on Parental PIN and Friend Code validation fields.
7. **NEVER** include Nintendo logos, Switch snap emblems, or trademarked Mario/Zelda/Pokémon character art — always render clean-room `KiboDockMark` and original Kibō Pocket OS software titles.
