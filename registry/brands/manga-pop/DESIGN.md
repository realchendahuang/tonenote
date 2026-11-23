# DESIGN.md — Manga Halftone Pop (`manga-pop`)

> Clean-room Japanese print manga & pop-art graphic design system rooted in **60 LPI radial-gradient halftone screentones, `2.5px` sumi ink comic panel gutters, solid `4px 4px 0` hard offset shadows, `-3deg` skewed impact ribbons, speed-line starburst badges, and expressive dialogue callout bubbles** — crafted for bilingual (`zh` / `en`) editorial anthologies, storyboard production desks, and interactive comic studios.

---

## 1. Aesthetic Doctrine: Printed Ink Contrast & Koma Rhythm

Manga Halftone Pop treats every viewport as a freshly printed **anthology spread from an independent Tokyo press (_Koma Press_)**. Instead of soft glass blur or floating SaaS cards, hierarchy emerges from **ink weight, screentone dot density, asymmetric multi-panel grids, and zero-blur offset geometry**.

### Non-Negotiable Print Laws

1. **Pure-CSS Radial-Gradient Halftone Screentones**: Background texture and panel shading are rendered strictly via pure-CSS radial-gradient dot matrices (`.mng-halftone`, `.mng-halftone-dense`, `.mng-halftone-pop`) referencing `--mng-dot-color`, `--mng-dot-dense-color`, and `--mng-dot-accent`. Zero bitmap PNG overlays or broken pattern URLs — dots scale razor-sharp across every DPR from `390px` mobile to widescreen monitors.
2. **Heavy `2.5px` Ink Borders & `4px 4px 0` Hard Offset Shadows**: Every primary card and comic frame uses `.mng-panel` (`--mng-border-width: 2.5px`, `--mng-border`, and solid `--mng-shadow` / `--mng-shadow-pop`). In Light mode, jet sumi black (`#111114`) frames sit firmly on comic paper (`#fffdf7`). In Dark mode (`.dark`), Midnight Ink pages (`#111114`) invert to crisp off-white ink-highlight borders (`#f4f1e8`) backed by vivid vermilion (`#e61938`) and electric yellow (`#ffd500`) hard offset shadows — never flat grey wireframes.
3. **Skewed `-3deg` Dynamic Ribbons & Speed-Line Starbursts**: Editorial callouts, issue tags, and SFX alerts break the rectilinear grid with `.mng-ribbon` (`rotate(-3deg) skewX(-3deg)`) and `<MngStarburst>` multi-point SVG impact polygons with converging focus speed lines.
4. **Expressive Manga Callout Bubbles**: Dialogue, internal monologues, and dramatic editor shouts use `<MngSpeechBubble>` with distinct silhouettes (`speech` oval with sharp ink tail, `thought` dashed cloud-dot chain, and `shout` high-tension vermilion/yellow impact box).

---

## 2. Dual-Mode Color System & WCAG AA Contrast Ledger

Every foreground/background pair in both official modes (`:root` Comic Paper and `.dark` Midnight Ink Page) is mathematically calibrated to exceed **>= 4.5:1 WCAG AA contrast** (and AAA where possible):

| Token                  | `:root` (Comic Paper) | `.dark` (Midnight Ink) | Verified Contrast Pair & Ratio                   | Role                                         |
| :--------------------- | :-------------------- | :--------------------- | :----------------------------------------------- | :------------------------------------------- |
| `--mng-bg`             | `#fffdf7`             | `#111114`              | Base page canvas                                 | Primary print sheet / dark ink page          |
| `--mng-bg-surface`     | `#f7f3e6`             | `#1a1a20`              | Secondary surface                                | Screentone panel strips & control bars       |
| `--mng-bg-elevated`    | `#ffffff`             | `#23232b`              | Card & dialog fill                               | Elevated koma panels & form cards            |
| `--mng-ink`            | `#111114`             | `#fffdf7`              | `18.6:1` (Light) / `15.3:1` (Dark) on elevated   | Headlines, dialogue & primary copy           |
| `--mng-ink-secondary`  | `#2a2a30`             | `#d7d4cb`              | `12.9:1` (Light) / `10.5:1` (Dark) on surface    | Editorial synopsis & desk instructions       |
| `--mng-ink-muted`      | `#52525c`             | `#a3a098`              | `7.06:1` (Light) / `5.99:1` (Dark) on elevated   | Koma numbering, LPI telemetry & hints        |
| `--mng-vermilion`      | `#e61938`             | `#e61938`              | `4.53:1` with `--mng-on-vermilion` (`#fffdf7`)   | Primary CTA fill, shout stamps & dark shadow |
| `--mng-vermilion-text` | `#c4102b`             | `#ff6b81`              | `5.50:1` (Light) / `5.67:1` (Dark) on surface    | AA text accents, alerts & validation copy    |
| `--mng-yellow`         | `#ffd500`             | `#ffd500`              | `13.28:1` AAA with `--mng-on-yellow` (`#111114`) | Electric yellow ribbons, starbursts & pills  |
| `--mng-yellow-text`    | `#7a5c00`             | `#ffd500`              | `5.68:1` (Light) / `10.92:1` (Dark) on surface   | AA amber/yellow inline metadata text         |
| `--mng-cyan-text`      | `#00658f`             | `#67d5ff`              | `5.67:1` (Light) / `9.30:1` (Dark) on surface    | Non-photo blue storyboard draft tags         |
| `--mng-border`         | `#111114`             | `#f4f1e8`              | `> 15:1` border definition                       | `2.5px` manga panel borders & dividers       |

### Strict Pop-Color Pairing Rules

- **Electric Yellow (`--mng-yellow`, `#ffd500`)**: ALWAYS pair with jet black ink (`--mng-on-yellow`, `#111114`) for `13.28:1` AAA readability. NEVER render `#ffd500` text directly on comic paper (`#fffdf7`) — use `--mng-yellow-text` (`#7a5c00`) or place jet-black text inside a solid `--mng-yellow` pill.
- **Pop Vermilion (`--mng-vermilion`, `#e61938`)**: ALWAYS pair solid vermilion fills with pure paper white (`--mng-on-vermilion`, `#fffdf7`, `4.53:1`). For inline vermilion text on cream or dark surfaces, always use `--mng-vermilion-text` (`#c4102b` light / `#ff6b81` dark).

---

## 3. Typography Architecture: Comic Shout × Modern Bilingual Editorial

- **Comic Impact Display (`--mng-font-comic`)**: `"Bangers", "Space Grotesk", "PingFang SC", "Noto Sans SC", sans-serif` — reserved strictly for SFX onomatopoeia stamps (`DON!!`, `ZAP!!`, `BAM!!`), starburst badges, and cover logotypes with generous `0.05em` letter-spacing.
- **Editorial Display & UI (`--mng-font-display`, `--mng-font-ui`)**: `"Space Grotesk", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — delivers tight geometric punch for bilingual titles, speech bubbles, and studio toolbars without visual clutter.
- **Registration & Folio Mono (`--mng-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` with `tabular-nums` — locks chapter indices (`CH. 014`), panel tags (`KOMA 01`), screentone density specs (`60 LPI · 45°`), and deadline countdowns into crisp alignment.

---

## 4. `2.2px` G-Pen Iconography & Clean-Room Manga Artwork

- **Icon Calibration (`MngIcon`)**: Wraps `lucide-react` at a bold `2.2px` baseline (`--mng-icon-stroke`) scaled subtly across sizes (`2.3px` at `14px`, `2.2px` at `16px`, `2.1px` at `18px`, `2.0px` at `22px`) so icons carry the exact visual heft of a manga G-pen nib against `2.5px` panel frames.
- **Clean-Room Panel Artwork (`MngPanelArt`)**: Six modular vector comic scenes (_Shibuya Dash_, _Rooftop Duel_, _Midnight Ramen_, _Mecha Hangar_, _Subway Rush_, _Shrine Rain_) drawn in crisp ink silhouettes, electric yellow/vermilion focal hits, pure-CSS screentones, and optional converging SVG radial speed-lines.

---

## 5. Snap-Cut Panel Motion & Anti-Slop Redlines

| Token               | Value                                  | Purpose                                                               |
| :------------------ | :------------------------------------- | :-------------------------------------------------------------------- |
| `--mng-dur-snap`    | `120ms cubic-bezier(0.22, 1, 0.36, 1)` | Button hard-shadow press (`+2px, +2px`), toggle switches, SFX cycling |
| `--mng-dur-panel`   | `220ms cubic-bezier(0.22, 1, 0.36, 1)` | Panel layout transitions, active tab snaps, bubble updates            |
| `--mng-dur-slam`    | `320ms cubic-bezier(0.22, 1, 0.36, 1)` | Stamp approvals & panel reveal slams (`.mng-panel-slam`)              |
| `--mng-ease-impact` | `cubic-bezier(0.22, 1, 0.36, 1)`       | Crisp comic cut deceleration — zero floaty drift or elastic jelly     |

### Anti-Slop Redlines

- **Zero Blurry SaaS Elevation**: Never use `box-shadow: 0 20px 40px rgba(...)` or `backdrop-blur` glassmorphism on manga panels; elevation is strictly solid `0px`-blur ink offset (`--mng-shadow`, `--mng-shadow-sm`, `--mng-shadow-lg`, `--mng-shadow-pop`).
- **Zero Low-Contrast Neon-on-Paper**: Never write `#ffd500` yellow text onto `#fffdf7` paper, and never use `#e61938` small body text on cream surfaces when `--mng-vermilion-text` is required.
- **Zero External Raster Screentones or Copyrighted IP**: Never load PNG dot overlays or reference trademarked manga characters/publishers; keep every scene anchored in _Koma Press_ clean-room studio lore.
- **Mobile 390px Discipline**: Place `min-w-0` on every flex/grid child and wrap views in `overflow-x-hidden` so tilted `.mng-ribbon` callouts and starburst badges never create horizontal scrollbar bleed.
