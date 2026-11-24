# DESIGN.md — PlayStation 5 Console Spatial Design System

> Unofficial clean-room open-source study aligned to the **official PlayStation 5 console UX**, **PlayStation.com web visual language**, and **Sony Design PS5 UI case study** (`playstation.com`, `playstation.com/en-us/ps5/`, `sony.com/en/SonyInfo/design/stories/ps5/`). Captures cinematic obsidian (`#080b12` / `#121722`) bathed in PlayStation Blue (`#0070d1`) and deep royal (`#00439c`) ambient radial bloom, Store Commerce Orange (`#d53b00`), Plus Tier Gold (`#ffce21`), frost console white light polarity (`#f4f7fc` / `#ffffff` with `#0052a3` AA ink), Sony SST-inspired light-display typography (`300`/`500`/`600`), luminous `2px` spatial focus rings, smoked-glass Activity Cards, and Control Center overlays under the fictional console hub **AegisPlay Hub** (神盾主机中心).

---

## 1. Philosophy: Zero-Wait 10-Foot Living-Room Immersion

Sony designed the PlayStation 5 interface around two core principles: **instant resumption** (removing menu friction via Activity Cards and the Control Center) and **10-foot living-room clarity** (dynamic text scaling, unmistakable focus edges, and restrained contrast):

1. **PlayStation Blue Ambient Bloom over Deep Obsidian**: Dark mode grounds living-room OLED/LED screens in true console obsidian (`#080b12`) and smoked slate (`#121722`), illuminated by PlayStation Blue (`#0070d1`, `--psx-bloom-primary`) and deep royal (`#00439c`, `--psx-bloom-royal`). Light mode transitions cleanly to Frost Console White (`#f4f7fc` / `#ffffff`) with AA-calibrated `#0052a3` ink.
2. **Sony SST Light-to-Medium Typographic Cadence**: Unlike heavy marketing banners, PS5 headlines breathe at `300`–`400` light/regular weights (`font-light` / `font-normal`) while pill CTAs, Activity Card labels, and controller legends stay crisp at `500`–`600` weight so hierarchy holds even when enlarged for accessibility.
3. **Unmistakable `2px` Luminous Spatial Focus**: Directional D-pad and keyboard focus locks onto top-left square game tiles (`.psx-tile-active`) and Activity Cards (`.psx-spatial-active`) with a solid `2px` white ring wrapped in a PlayStation Blue halo (`--psx-shadow-focus`).
4. **Full-Bleed Reactive Backdrops + Smoked-Glass Overlays**: Selecting a square game tile crossfades the entire full-bleed hero artwork, while Activity Cards, Welcome Hub widgets, and the Control Center float in frosted smoked glass (`.psx-smoked-glass`, `--psx-bg-glass`, `16px–24px` radii).
5. **Restrained Commerce & Tier Accents**: Official PlayStation Store Commerce Orange (`#d53b00`, `--psx-commerce`) is reserved strictly for Store discounts and purchase actions, while Plus Tier Gold (`#ffce21`, `--psx-plus-gold`) marks subscription catalog titles and Gold trophies.

---

## 2. Exact Color Architecture (`.dark` Obsidian + `:root` Frost White)

Every foreground/background pair satisfies **WCAG AA (`>= 4.5:1`)** contrast ratios:

| Semantic Role             | CSS Token                                 | Dark Mode (`.dark`, Default)      | Light Mode (`:root`)             | Official PS5 / Web Role                              |
| :------------------------ | :---------------------------------------- | :-------------------------------- | :------------------------------- | :--------------------------------------------------- |
| **Root Canvas**           | `--psx-bg-canvas` / `--psx-bg`            | `#080b12`                         | `#f4f7fc`                        | Full-screen OLED obsidian / frost white web canvas   |
| **Elevated Card**         | `--psx-bg-card` / `--psx-bg-elevated`     | `#121722` / `#192130`             | `#ffffff` / `#ffffff`            | Library tiles, settings panes, Control Center panels |
| **Smoked Glass Surface**  | `--psx-bg-glass`                          | `rgba(18, 23, 34, 0.76)`          | `rgba(255, 255, 255, 0.86)`      | Activity Cards, Welcome Hub widgets, PiP Game Help   |
| **Subtle Pill Well**      | `--psx-bg-subtle` / `--psx-bg-hover`      | `rgba(255,255,255,0.08)` / `0.14` | `#e8effa` / `#dbe6f6`            | Secondary pills, SSD tracks, settings rows           |
| **PlayStation Blue**      | `--psx-cobalt` / `--psx-ink-on-cobalt`    | `#0070d1` / `#ffffff` (`5.15:1`)  | `#0052a3` / `#ffffff` (`7.7:1`)  | Active states, PlayStation Blue CTA, progress bars   |
| **Hero Primary Pill**     | `--psx-cta-primary` / `--psx-ink-on-cta`  | `#ffffff` / `#080b12` (`19.2:1`)  | `#0b1220` / `#ffffff` (`18.4:1`) | High-contrast primary Play pill on full-bleed hero   |
| **Royal Ambient Depth**   | `--psx-royal`                             | `#00439c`                         | `#00439c`                        | Secondary radial bloom depth & cover art accents     |
| **Store Commerce Orange** | `--psx-commerce` / `--psx-commerce-ink`   | `#d53b00` / `#ff9c73`             | `#b83200` / `#9e2b00`            | PlayStation Store deals, Add to Cart, pre-order tags |
| **Plus Tier Gold**        | `--psx-plus-gold` / `--psx-plus-gold-ink` | `#ffce21` / `#ffe066`             | `#8f6200` / `#7a5200`            | Subscription catalog badges & membership highlights  |
| **Primary Ink**           | `--psx-ink`                               | `#f8fafc` (`18.4:1`)              | `#0b1220` (`17.6:1`)             | SST light headlines, focused titles                  |
| **Secondary Ink**         | `--psx-ink-secondary`                     | `#cbd5e1` (`12.6:1`)              | `#394861` (`8.9:1`)              | Activity descriptions, Game Help text                |
| **Muted Ink**             | `--psx-ink-muted`                         | `#98a6bc` (`7.6:1`)               | `#52637d` (`5.7:1`)              | Playtime timestamps, shortcut captions               |
| **Luminous Focus Ring**   | `--psx-focus-ring`                        | `#ffffff`                         | `#0052a3`                        | Crisp `2px` D-pad spatial focus indicator            |
| **Trophy Bronze**         | `--psx-trophy-bronze`                     | `#f0a868`                         | `#995417`                        | Common achievement tier                              |
| **Trophy Silver**         | `--psx-trophy-silver`                     | `#dbe4f0`                         | `#475569`                        | Rare achievement tier                                |
| **Trophy Gold**           | `--psx-trophy-gold`                       | `#ffce21`                         | `#8c5e00`                        | Ultra-rare milestone tier                            |
| **Trophy Platinum**       | `--psx-trophy-platinum`                   | `#7dd3fc`                         | `#0369a1`                        | 100% completion mastery tier                         |

---

## 3. Typography & Living-Room Hierarchy

- **Display Stack (`--psx-font-display`)**: `"Plus Jakarta Sans", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Mirrors Sony SST's airy editorial proportions using `300` (Light) and `400` (Regular) weights for hero game titles and section headers (`letter-spacing: -0.025em`) instead of cramped ultra-bold SaaS display headers.
- **HUD & Activity Stack (`--psx-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif` at `500–600` weight for pill buttons, Activity Card labels, and settings lists.
- **Telemetry & Performance Stack (`--psx-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` with `.psx-tabular` (`font-variant-numeric: tabular-nums`) for `4K · 120Hz · VRR`, NVMe SSD gigabytes, download speeds (`MB/s`), and trophy completion percentages.

---

## 4. Spatial Radii & Elevation

| Token               | Value    | Role                                                                |
| :------------------ | :------- | :------------------------------------------------------------------ |
| `--psx-radius-sm`   | `10px`   | Input fields, compact filter chips, DualSense selector buttons      |
| `--psx-radius-md`   | `16px`   | Square game tiles, smoked-glass Activity Cards, Welcome Hub widgets |
| `--psx-radius-lg`   | `24px`   | Full-bleed Home hero stage, Control Center overlays, settings panes |
| `--psx-radius-pill` | `9999px` | Play / Store pill CTAs, Games/Media tabs, trophy pills, toggles     |

---

## 5. Spatial Motion Choreography

| Token                | Value                            | Interaction Role                                                               |
| :------------------- | :------------------------------- | :----------------------------------------------------------------------------- |
| `--psx-dur-focus`    | `180ms`                          | Luminous `2px` focus ring lock & `scale(1.05)` tile lift (`.psx-tile-active`)  |
| `--psx-dur-card`     | `280ms`                          | Smoked-glass Activity Card & Control Center drawer reveal (`.psx-card-reveal`) |
| `--psx-dur-bloom`    | `420ms`                          | Full-bleed hero artwork & ambient cobalt radial crossfade                      |
| `--psx-ease-spatial` | `cubic-bezier(0.22, 1, 0.36, 1)` | Silk-smooth living-room deceleration with zero jitter                          |

All transitions and animations (`psx-card-reveal`, `psx-ring-glow`, `psx-spinner`, `psx-skeleton`) honor `@media (prefers-reduced-motion: reduce)`.

---

## 6. Signature PS5 UX Primitives & 7-State Rules

- **Top-Left Square Tile Rail + Full-Bleed Reactive Hero**: Focusing a tile via click or `← / →` keyboard arrows locks `.psx-tile-active` (`2px` white ring + cobalt halo) and updates the backdrop artwork, active chapter, and Activity Card preview.
- **Control Center Bottom Dock (`ConsoleControlDock`)**: Single-tap translucent utility dock exposing Home, Switcher, Notifications, Game Base, Music, Sound, Mic, Accessories, and Power controls without leaving gameplay.
- **Spoiler-Safe Activity Cards + PiP Game Help**: Cards surface mission progress, estimated completion time (`~18 min`), trophy tier, instant hot-resume, and optional pinned Picture-in-Picture hints.
- **7-State Interactive Boundaries**: Every control exposes default, hover, press (`scale(0.98)`), luminous `2px` `:focus-visible` halo (`--psx-shadow-focus`), `loading` (`ConsoleSpinner` / `ConsoleSkeleton`), `disabled`, and inline `error` (`aria-invalid="true"`, `.psx-input-error`, `role="alert"`).

---

## 7. Anti-Slop Redlines

- **NEVER** render generic solid-color squares with a single stock gamepad icon in place of full-bleed square game cover art — console launchers live and die by rich tile imagery and reactive backdrops.
- **NEVER** stack heavy `800`-weight SaaS marketing headings everywhere — preserve Sony SST's signature `300–400` light display contrast paired with `600`-weight pill actions.
- **NEVER** dilute PlayStation Blue (`#0070d1`) obsidian with neon purple/lime cyberpunk clutter; restrict orange (`#d53b00`) strictly to Store commerce and gold (`#ffce21`) strictly to Plus/Trophy accents.
- **NEVER** drop the `2px` luminous focus ring on tile switchers or pill controls, and **NEVER** copy trademarked PlayStation logos or DualSense button symbols verbatim.
