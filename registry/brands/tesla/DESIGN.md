# DESIGN.md — Tesla Ultra-Reductive EV Minimalism (Clean-Room Specification)

> Unofficial clean-room open-source study inspired by **Tesla.com** and minimalist EV center-touchscreen HMI design patterns (referenced via `VoltAgent/awesome-design-md`): stark `#000000` / `#14171d` / `#1f232b` cabin dark surfaces, `#ffffff` / `#f4f4f4` daylight canvases, `#3e6ae1` / `#6d92ff` Electric Blue actions, `4px` flat geometric buttons, clean SVG battery charge-limit meters, dual-zone climate & drive-mode consoles (`Chill / Standard / Track`), and bare-minimal configurators. All vehicle entities use the fictional **Voltaic Motors (伏特电驱)** marque with zero Tesla T-logo or trademarks.

---

## 1. Philosophy: Hardware-First Reductive Software

An electric vehicle is software wrapped around battery physics. Every decorative bevel, drop shadow, or chrome gauge competes with glanceable safety-critical data like remaining range, charging velocity, and climate state. This design language strips interfaces down to four uncompromising principles:

1. **True Pitch-Black Cabin Dark Mode (`#000000`)**: Cabin touchscreens operate at night where washed-out gray chrome creates windshield glare. Anchoring `--tsl-bg-canvas` at `#000000` lets `#14171d` (`--tsl-bg-surface`) and `#1f232b` (`--tsl-bg-elevated`) cockpit cards float subtly without glowing borders.
2. **Flat `4px` Geometric Precision**: Primary actions, segmented drive modes (`Chill / Standard / Track`), and configurator choices resolve to flat `4px` rectangles (`--tsl-radius-sm`) filled either with Electric Blue (`--tsl-electric`) or stark monochrome (`--tsl-solid-bg`). No glossy gradients, no pill bloat.
3. **Typography & Vector Telemetry Carry the Composition**: Large, calm tabular numerals (`514 km`, `2.6 s`, `21.5°C`, `250 kW`) and clean geometric SVG battery packs replace ornate dashboards.
4. **Zero-Clutter Configurator & Cockpit Hierarchy**: Order configurators show one vehicle visual, three decisive performance figures, and crisp option tiles — never sidebars full of secondary promos.

---

## 2. Exact Color Architecture (`.dark` Default + `:root` Daylight)

| Semantic Role | Token | Cabin Dark (`.dark`, Default) | Daylight Light (`:root`) | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Main Canvas** | `--tsl-bg-canvas` | `#000000` | `#ffffff` | Full-bleed cabin & configurator backdrop |
| **Cockpit Surface** | `--tsl-bg-surface` | `#14171d` | `#f4f4f4` | Primary cards, climate panels, charger list |
| **Elevated Panel** | `--tsl-bg-elevated` | `#1f232b` | `#ffffff` | Nested selectors, configurator summary, modal tiles |
| **Subtle Control Well** | `--tsl-bg-subtle` | `#232833` | `#ebebec` | Segmented tracks, inactive pills, skeletons |
| **Electric Blue Primary** | `--tsl-electric` | `#6d92ff` | `#3e6ae1` | Primary order CTA, active drive mode, route line |
| **Ink on Electric Blue** | `--tsl-ink-on-electric` | `#060b16` | `#ffffff` | Guaranteed AA/AAA foreground contrast |
| **Monochrome Solid CTA** | `--tsl-solid-bg` / `--tsl-solid-fg` | `#f4f6f9` / `#0b0d12` | `#171a20` / `#ffffff` | High-contrast secondary actions & unlock controls |
| **Primary Ink** | `--tsl-ink` | `#f4f6f9` | `#171a20` | Model titles, speed/range readouts, cabin headings |
| **Secondary Ink** | `--tsl-ink-secondary` | `#b5bcc9` | `#393c41` | Subtitles, route stops, option descriptions |
| **Muted Ink** | `--tsl-ink-muted` | `#7f8898` | `#5c5e62` | Metric units (`Wh/km`), VIN labels, timestamps |
| **Charge Green** | `--tsl-charge` | `#34d399` | `#12a150` | SVG battery charge fill, active Supercharging |
| **Warning Amber** | `--tsl-warning` | `#fbbf24` | `#d97706` | Cold battery preconditioning, low tire alerts |
| **Critical Red** | `--tsl-danger` | `#ff5c70` | `#e31937` | PIN-to-Drive validation errors, Sentry alarm |

---

## 3. Typography & Glanceable Tabular Numerals

- **Display Stack (`--tsl-font-display`)**: `"Plus Jakarta Sans", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Model headings and key range readouts use crisp `600–700` weight, tight `-0.03em` tracking, and calm architectural spacing.
- **Cabin UI Stack (`--tsl-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif` — clean legibility across climate controls, charging schedules, and order summaries.
- **Telemetry Monospace (`--tsl-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — used for VIN codes, OTA firmware versions (`2026.18.4`), kW flow rates, and Wh/km efficiency metrics.
- **Strict `.tsl-tabular` Rule**: Every live battery percentage, charge-limit km readout, temperature value, and order total MUST carry `font-variant-numeric: tabular-nums` so interactive sliders never cause horizontal jitter.

---

## 4. Flat 4px Control Geometry & Hairlines

- `--tsl-radius-sm` (`4px`): Every flat geometric button, text input, drive-mode segment, and paint selector tile.
- `--tsl-radius-md` (`8px`): Cockpit telemetry cards, climate control modules, and charger station cards.
- `--tsl-radius-lg` (`12px`): Hero vehicle canvas and full-width battery charge-limit console shell.
- Surfaces separate via tonal step shifts (`#000000` -> `#14171d` -> `#1f232b`) and whisper-thin `1px` `--tsl-border` hairlines rather than heavy elevation shadows.

---

## 5. Motion Signature & Cockpit Restraint

| Token | Value | Role |
| :--- | :--- | :--- |
| `--tsl-dur-snap` | `140ms` `--tsl-ease-snap` | Immediate touch-target feedback on 4px buttons and climate steppers |
| `--tsl-dur-mode` | `240ms` `--tsl-ease-drive` | Smooth transition between `Chill / Standard / Track` drive modes & `.tsl-reveal` cards |
| `--tsl-dur-gauge` | `320ms` `--tsl-ease-drive` | SVG battery charge-limit bar interpolation |

Live charging pulses (`.tsl-charge-flow`) remain slow (`1.8s`), subtle, and collapse automatically under `@media (prefers-reduced-motion: reduce)`.

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **NEVER** render skeuomorphic carbon-fiber textures, neon Tron glow halos, or radial tachometer dials — communicate EV physics through calm, flat vector bars and tabular numerals.
- **NEVER** place pure white `#ffffff` text over dark-mode `#6d92ff` Electric Blue fills — always enforce `--tsl-ink-on-electric` (`#060b16` Dark / `#ffffff` Light).
- **NEVER** round primary action buttons into oversized consumer capsules; keep crisp `4px` (`--tsl-radius-sm`) flat geometry throughout.
- **NEVER** let Simplified Chinese headlines fall back to serif Songti fonts.
