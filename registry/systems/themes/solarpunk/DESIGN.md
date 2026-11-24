# DESIGN.md — Solarpunk Conservatory (`solarpunk`)

> Clean-room eco-futurist design system inspired by **Art Nouveau botanical conservatories, warm sunlit limestone stonework, cooperative solar microgrid telemetry, and neighborhood civic commons** — built for bilingual (`zh` / `en`) renewable energy hubs, greenhouse schedules, and shared resource portals around _Helios Commons_.

---

## 1. Aesthetic Doctrine: Sunlit Limestone × Botanical Glasshouse

Solarpunk Conservatory rejects sterile gray tech dashboards and dystopian neon darkness alike. Every screen reads as a **sun-warmed limestone terrace enclosed under arched conservatory glass**: light passes through delicate brass mullions onto travertine stone, emerald foliage, honey-gold solar collectors, and kiln-fired terracotta planters.

### Non-Negotiable Architectural Principles

1. **Sunlit Warm Limestone & Twilight Conservatory Dual Modes**: The default Light canvas (`--slr-bg`, `#faf7ee`) and travertine card stone (`--slr-bg-surface`, `#f1ebd8`) emulate sunlit mineral plaster rather than bleached `#ffffff` glare. Switching to Dark mode transforms the terrace into a **Twilight Conservatory** (`#111c17` / `#192922`) illuminated by bioluminescent leaf emerald (`#34d399`) and warm lantern honey gold (`#facc15`).
2. **Arched Botanical-Glass Dome Geometry (`--slr-radius-dome`)**: Signature container headers and feature modules adopt the conservatory arch profile (`border-radius: 28px 28px 14px 14px` via `.slr-dome-card`), crowned with a subtle pure-CSS skylight sheen (`.slr-conservatory-glass`) and repeating botanical mullion ribs (`.slr-mullion-band`).
3. **Living Microgrid Telemetry Without Visual Noise**: Solar kilowatts, wind harvest, battery reserves, and rainwater cistern volume render inside calibrated semicircular SVG arc gauges (`SlrMicrogridGauge`) paired with tabular `JetBrains Mono` readouts. Every indicator communicates actionable neighborhood stewardship rather than decorative clutter.
4. **Civic Warmth With Strict AA Legibility**: Raw honey yellow and bright terracotta never sit directly as small text on cream stone. Instead, every accent family separates its vivid graphic stroke/fill token from its WCAG AA calibrated text token (`--slr-emerald-text`, `--slr-honey-text`, `--slr-clay-text`, `--slr-cistern-text`).

---

## 2. Dual-Mode Color Architecture & Verified WCAG AA Contrast

Every surface, ink tier, semantic label, and button fill pair enforces **>= 5.0:1 contrast** across both Sunlit Limestone (Light) and Twilight Conservatory (Dark) modes.

| Token                 | `:root` (Sunlit Limestone)                | `.dark` (Twilight Conservatory)           | Verified AA Contrast  | Architectural Role                                |
| :-------------------- | :---------------------------------------- | :---------------------------------------- | :-------------------- | :------------------------------------------------ |
| `--slr-bg`            | `#faf7ee`                                 | `#111c17`                                 | Base canvas           | Primary sunlit terrace / night conservatory floor |
| `--slr-bg-surface`    | `#f1ebd8`                                 | `#192922`                                 | Secondary stone       | Travertine panels, shift lists, toolbars          |
| `--slr-bg-elevated`   | `#fffdf7`                                 | `#21352c`                                 | Raised glass deck     | Focused cards, dialogs, form containers           |
| `--slr-bg-canopy`     | `#e6eedf`                                 | `#16261f`                                 | Filtered foliage      | Soft botanical callouts and active strips         |
| `--slr-ink`           | `#16261d`                                 | `#eef4ec`                                 | `14.75:1` / `15.63:1` | Headlines, telemetry values, primary labels       |
| `--slr-ink-secondary` | `#2f4538`                                 | `#c5d6cb`                                 | `8.68:1` / `8.60:1`   | Descriptions, bylaws, greenhouse care notes       |
| `--slr-ink-muted`     | `#4a5e52`                                 | `#96b0a1`                                 | `5.84:1` / `5.60:1`   | Metadata, shift timestamps, secondary captions    |
| `--slr-emerald`       | `#147a42`                                 | `#34d399`                                 | Graphic accent        | Gauge arcs, live grid dots, canopy borders        |
| `--slr-emerald-text`  | `#0e6334`                                 | `#5eeab4`                                 | `6.17:1` / `8.63:1`   | AA-calibrated emerald badges & positive status    |
| `--slr-emerald-fill`  | `#147a42` (`--slr-on-emerald`: `#faf7ee`) | `#34d399` (`--slr-on-emerald`: `#0b1912`) | `5.04:1` / `9.40:1`   | Primary cooperative action CTA                    |
| `--slr-honey`         | `#d99000`                                 | `#facc15`                                 | Graphic accent        | Solar harvest arcs, sunbeam highlights            |
| `--slr-honey-text`    | `#855300`                                 | `#fde047`                                 | `5.45:1` / `9.89:1`   | AA-calibrated solar telemetry labels              |
| `--slr-honey-fill`    | `#d99000` (`--slr-on-honey`: `#16261d`)   | `#facc15` (`--slr-on-honey`: `#111c17`)   | `5.97:1` / `11.41:1`  | Solar dispatch & highlight CTA buttons            |
| `--slr-clay`          | `#c25932`                                 | `#e67e55`                                 | Graphic accent        | Peak-load warnings & validation error rings       |
| `--slr-clay-text`     | `#9b3a18`                                 | `#f69f7b`                                 | `5.85:1` / `6.31:1`   | Form validation alerts & terracotta tags          |
| `--slr-clay-fill`     | `#b54b25` (`--slr-on-clay`: `#fffdf7`)    | `#e06b3f` (`--slr-on-clay`: `#111c17`)    | `5.16:1` / `5.28:1`   | Alert / terracotta action button                  |
| `--slr-cistern-text`  | `#125d6b`                                 | `#7dd3fc`                                 | `6.28:1` / `7.82:1`   | Rainwater cistern & aquaponics telemetry copy     |

Additional structural glass tokens — `--slr-glass-top`, `--slr-glass-bottom`, `--slr-glass-highlight`, `--slr-dome-shadow`, `--slr-rule`, `--slr-rule-strong`, `--slr-rule-faint`, and `--slr-mullion` — unify border weights and conservatory reflections across both themes.

---

## 3. Arched Botanical-Glass Dome Geometry & Surface Materiality

- **Dome Arch Crown (`--slr-radius-dome`)**: `28px 28px 14px 14px` gives major hero frames, greenhouse zone modules, and microgrid consoles an immediately recognizable glasshouse vault silhouette without sacrificing crisp rectangular bottom alignment.
- **Standard Cards & Controls**: Secondary cards use `--slr-radius-card` (`16px`), inputs and buttons use `--slr-radius-control` (`10px`), and status capsules use `--slr-radius-pill` (`9999px`).
- **Warm Limestone Grain (`.slr-limestone-grain`)**: Pure-CSS dual radial stipple dots add tactile stone warmth at zero image cost and gracefully scale across desktop and `390px` viewports.
- **Mullion Header Bands (`.slr-mullion-band`)**: Subtle `24px` vertical rib lines along the top edge of `SlrDomeCard` evoke Victorian and Solarpunk iron-and-glass conservatory vaults.

---

## 4. Typography Stack: Organic Serif × Civic Sans × Telemetry Mono

- **Display Serif (`--slr-font-display`)**: `"Fraunces", "Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", Georgia, serif` — soft, sculpted optical serifs evoke botanical specimen plates and hand-cast conservatory plaques, set with `-0.02em` tracking via `.slr-display`.
- **Civic UI Sans (`--slr-font-ui`)**: `"Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — generous counters and warm humanist proportions keep bilingual shift rosters, member onboarding, and neighborhood bulletins effortless to scan.
- **Microgrid Telemetry Mono (`--slr-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` with `font-variant-numeric: tabular-nums` via `.slr-mono` — locks alignment for solar output (`42.8 kW`), battery reserves (`88%`), cistern levels (`18,400 L`), and co-op resident IDs (`HLC-042`).

---

## 5. `1.65px` Ironwork Iconography & Clean-Room Emblems

- **Calibrated Stroke (`SlrIcon`, `--slr-icon-stroke`)**: Wraps `lucide-react` at a baseline `1.65px` stroke (`1.75px` at `14px`, `1.65px` at `16px–18px`, `1.55px` at `22px`), balancing refined glasshouse mullion weight with clear mobile visibility.
- **Conservatory Mark (`SlrConservatoryMark`)**: Clean-room geometric SVG combining an arched botanical glass dome, rising solar disc, and central leaf stem — zero third-party trademarks.
- **Microgrid Arc Gauge (`SlrMicrogridGauge`)**: Clean-room semicircular SVG arc meter with animated stroke dashoffset (`--slr-dur-sunbeam`), radial tick calibration, and tabular center telemetry.

---

## 6. Louver & Sunbeam Motion Grammar

| Token               | Value                         | Role                                                          |
| :------------------ | :---------------------------- | :------------------------------------------------------------ |
| `--slr-dur-tap`     | `160ms` (`--slr-ease-canopy`) | Tactile shift toggles, pill tabs, and button hovers           |
| `--slr-dur-louver`  | `280ms` (`--slr-ease-canopy`) | Conservatory louver switches, mode shifts, card hover lift    |
| `--slr-dur-bloom`   | `420ms` (`--slr-ease-canopy`) | Gentle `.slr-bloom-rise` entry reveal (`translateY(8px → 0)`) |
| `--slr-dur-sunbeam` | `680ms` (`--slr-ease-canopy`) | Smooth SVG microgrid arc sweep when sliders adjust            |

All keyframes (`slr-bloom-rise`, `slr-sun-pulse`, `slr-turbine-spin`) and transitions collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 7. Anti-Slop Redlines

1. **Never put raw `#d99000` or `#facc15` as small body text on cream stone**: Always use `--slr-honey-text` (`#855300` light / `#fde047` dark) so contrast exceeds `5.4:1`.
2. **Never flatten the conservatory silhouette into generic flat SaaS rectangles**: Feature `.slr-dome-card` (`border-radius: 28px 28px 14px 14px`) with sunlit skylight highlights and mullion ribs on primary cards and telemetry consoles.
3. **Never substitute sterile `#ffffff` / `#000000` extremes**: Anchor canvases in warm limestone (`--slr-bg`: `#faf7ee`) and twilight conservatory foliage (`#111c17`).
4. **Never break `390px` mobile layouts**: Keep `overflow-x-hidden` on `.slr-root` and `min-w-0` on every flex/grid child so bilingual schedules and SVG gauges stack without horizontal overflow.
