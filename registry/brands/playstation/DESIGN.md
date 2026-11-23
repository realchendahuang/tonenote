# DESIGN.md — PlayStation Console Spatial Cobalt Design System

> Unofficial clean-room open-source study inspired by **modern PlayStation 5 console spatial UI** and community `DESIGN.md` analysis (`VoltAgent/awesome-design-md`). Captures cinematic obsidian (`#090d16` / `#111827`) bathed in cobalt blue (`#0070d1`) and deep royal (`#00439c`) ambient radial bloom, frost console white light polarity (`#f4f7fc` / `#ffffff` with `#0052a3` cobalt ink), luminous `2px` spatial focus rings, translucent smoked-glass activity cards (`16px–24px`), four-tier trophy badges, and horizontal game-tile navigation under the fictional console hub **AegisPlay Hub** (神盾主机中心).

---

## 1. Philosophy: 10-Foot Cinematic Spatial Clarity

A living-room console dashboard is navigated directionally from across the room and must evoke excitement without sacrificing instant focus clarity:

1. **Cobalt Ambient Light Over Deep Obsidian**: Dark mode grounds the viewport in cinematic navy-obsidian (`#090d16`) and smoked slate (`#111827`) lit by atmospheric radial blooms of `#0070d1` (`--psx-bloom-primary`) and `#00439c` (`--psx-bloom-royal`). Light mode transitions cleanly into Frost Console White (`#f4f7fc` / `#ffffff`) anchored by authoritative `#0052a3` cobalt controls.
2. **Unmistakable `2px` Luminous Spatial Focus**: Controller D-pad and keyboard focus never hides behind faint gray outlines. Focused game tiles, buttons, and cards acquire a crisp `2px` luminous edge (`--psx-focus-ring`) wrapped in an outer cobalt glow (`--psx-shadow-focus`).
3. **Smoked-Glass Activity Cards (`16px–24px`)**: Resumable game chapters, speedrun objectives, and party status cards float in frosted smoked glass (`.psx-smoked-glass`, `--psx-bg-glass`) with generous `16px–24px` corners.
4. **Honest Trophy Tier Hierarchy**: Bronze, Silver, Gold, and Platinum badges carry distinct metallic accents calibrated for >= `4.5:1` AA legibility on both obsidian glass and frost white cards.

---

## 2. Exact Color Architecture (`.dark` Obsidian + `:root` Frost White)

Every foreground/background pair is verified for **WCAG AA (`>= 4.5:1`)**:

| Semantic Role            | CSS Token                              | Dark Mode (`.dark`, Default)     | Light Mode (`:root`)            | Console Spatial Role                                |
| :----------------------- | :------------------------------------- | :------------------------------- | :------------------------------ | :-------------------------------------------------- |
| **Root Canvas**          | `--psx-bg-canvas` / `--psx-bg`         | `#090d16`                        | `#f4f7fc`                       | Full-screen cinematic obsidian / frost white canvas |
| **Elevated Card**        | `--psx-bg-card`                        | `#111827`                        | `#ffffff`                       | Library tiles, settings sheets, game drawers        |
| **Smoked Glass Surface** | `--psx-bg-glass`                       | `rgba(17, 24, 39, 0.72)`         | `rgba(255, 255, 255, 0.84)`     | Translucent activity cards & HUD bars               |
| **Subtle Pill Well**     | `--psx-bg-subtle`                      | `rgba(255, 255, 255, 0.08)`      | `#e7eef9`                       | Secondary buttons, storage tracks, legend pills     |
| **Cobalt Primary / Ink** | `--psx-cobalt` / `--psx-ink-on-cobalt` | `#0070d1` / `#ffffff` (`5.15:1`) | `#0052a3` / `#ffffff` (`7.7:1`) | Play / Resume CTA, active toggle tracks             |
| **Deep Royal Ambient**   | `--psx-royal`                          | `#00439c`                        | `#00439c`                       | Secondary radial bloom depth & cover art accents    |
| **Primary Ink**          | `--psx-ink`                            | `#f8fafc`                        | `#0b1220`                       | Game titles, active headers                         |
| **Secondary Ink**        | `--psx-ink-secondary`                  | `#cbd5e1`                        | `#394861`                       | Activity descriptions, trophy goals                 |
| **Muted Ink**            | `--psx-ink-muted`                      | `#94a3b8`                        | `#52637d`                       | Playtime timestamps, shortcut captions (`>= 5.0:1`) |
| **Luminous Focus Ring**  | `--psx-focus-ring`                     | `#ffffff`                        | `#0052a3`                       | Crisp 2px D-pad spatial focus indicator             |
| **Trophy Bronze**        | `--psx-trophy-bronze`                  | `#f0a868`                        | `#a05a1c`                       | Common achievement tier                             |
| **Trophy Silver**        | `--psx-trophy-silver`                  | `#dbe4f0`                        | `#475569`                       | Rare achievement tier                               |
| **Trophy Gold**          | `--psx-trophy-gold`                    | `#fde047`                        | `#9a6700`                       | Ultra-rare milestone tier                           |
| **Trophy Platinum**      | `--psx-trophy-platinum`                | `#7dd3fc`                        | `#0369a1`                       | 100% completion mastery tier                        |

---

## 3. Typography & Living-Room Hierarchy

- **Display Stack (`--psx-font-display`)**: `"Plus Jakarta Sans", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Confident `700–800` weight with clean `-0.025em` tracking for cinematic title headers.
- **HUD & Activity Stack (`--psx-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Calm legibility on translucent glass cards.
- **Telemetry & Performance Stack (`--psx-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Used for `4K · 120Hz`, trophy percentages (`84%`), SSD GB readouts, and Online ID handles.
- **Tabular Alignment (`.psx-tabular`)**: Always enforce `font-variant-numeric: tabular-nums` on trophy counts, playtime hours, and download progress meters.

---

## 4. Spatial Radii & Elevation

| Token               | Value    | Role                                                             |
| :------------------ | :------- | :--------------------------------------------------------------- |
| `--psx-radius-sm`   | `10px`   | Input fields, filter chips, compact shortcut pills               |
| `--psx-radius-md`   | `16px`   | Horizontal game tiles, smoked-glass activity cards, library rows |
| `--psx-radius-lg`   | `24px`   | Hero showcase stages and settings control panels                 |
| `--psx-radius-pill` | `9999px` | Primary Play/Resume CTAs, trophy pills, toggle tracks            |

---

## 5. Spatial Motion Choreography

| Token                | Value                            | Interaction Role                                                              |
| :------------------- | :------------------------------- | :---------------------------------------------------------------------------- |
| `--psx-dur-focus`    | `180ms`                          | Luminous `2px` focus ring lock & subtle vertical lift (`.psx-spatial-active`) |
| `--psx-dur-card`     | `280ms`                          | Smoked-glass activity card entrance (`.psx-card-reveal`)                      |
| `--psx-dur-bloom`    | `420ms`                          | Ambient cobalt radial backdrop shift across selected game tiles               |
| `--psx-ease-spatial` | `cubic-bezier(0.22, 1, 0.36, 1)` | Silk-smooth deceleration suited to living-room screens                        |

All transitions and animations (`psx-card-reveal`, `psx-ring-glow`, `psx-spinner`, `psx-skeleton`) honor `@media (prefers-reduced-motion: reduce)`.

---

## 6. Signature Console Primitives & 7-State Rules

- **7-State Interactive Boundaries**: Every control exposes default, hover, press (`scale(0.98)`), luminous `2px` `:focus-visible` halo (`--psx-shadow-focus`), `loading` (`ConsoleSpinner` / `ConsoleSkeleton`), `disabled`, and inline `error` (`aria-invalid="true"`, `.psx-input-error`, and `role="alert"`).
- **Clean-Room Controller Shortcut Legend (`ConsoleLegendBar`)**: Displays directional navigation and action bindings (`Confirm`, `Back`, `Activities`, `Options`) using crisp clean-room geometric glyphs (`◆`, `◎`, `▸`, `≡`) with zero trademarked console symbols.

---

## 7. Anti-Slop Redlines

- **NEVER** dilute dark obsidian with muddy gray cards or neon pink/green cyberpunk clashes — keep ambient light faithfully within Cobalt (`#0070d1`) and Royal (`#00439c`).
- **NEVER** drop the `2px` luminous focus ring on tile switchers or pill buttons — directional focus visibility is the soul of console UI.
- **NEVER** render trademark PlayStation logos or proprietary button iconography — stick strictly to clean-room AegisPlay Hub marks and geometric glyphs.
