# DESIGN.md — Cassette Futurism · ORBIT-7 Flight Systems (`cassette-futurism`)

> Clean-room industrial & aerospace hardware design system inspired by **1970s–80s Cassette Futurism, Apollo-era command-module flight decks, magnetic data-tape terminals, and open-source retro hardware studies (`NovusGFX/retro-design-system`)** — engineered for bilingual (`zh` / `en`) telemetry decks, data-cassette archives, ground-link terminals, and physical switchboards.

---

## 1. Aesthetic Doctrine: Molded ABS Tactility & Magnetic Data Precision

Cassette Futurism imagines a physical, serviceable future built from **injection-molded putty-beige ABS shells, stamped aluminum bezels, recessed phosphor CRT wells, and spinning magnetic data cassettes**. Every interface behaves like a benchtop spacecraft instrument panel where mechanical state is legible at a glance.

### Non-Negotiable Hardware Laws

1. **Molded Putty-Beige ABS & Night Flight-Deck Slate**: Light mode (`:root`, default) uses warm molded putty surfaces (`#ddd8cb` / `#cfc9b8` / `#ebe7dc`) with crisp charcoal silkscreen ink (`#1a1b19`). Dark mode (`.dark`) shifts seamlessly to night flight-deck slate (`#181a1c` / `#232629` / `#2d3135`) with warm phosphor cream ink (`#ece7da`).
2. **Pure-CSS Recessed Ribbed Vent Grilles (`.cst-vent-grille`)**: Spacecraft consoles dissipate heat and house cabin intercom speakers through machined parallel louver slits. Both horizontal (`.cst-vent-grille`) and vertical (`.cst-vent-grille-vertical`) vents render in pure CSS gradients with bevel highlights and zero raster images.
3. **Dual-Spool Magnetic Data Cassette Transport (`CstTapeReel`)**: Progress indicators become living hardware decks. Left supply and right take-up tape pack radii scale dynamically with percentage progress while 6-tooth hubs spin smoothly via `@keyframes cst-reel-spin` and `@keyframes cst-reel-spin-reverse` across `play`, `ff`, `rew`, and `idle` states.
4. **Physical Flip Switches & Illuminated Annunciator LEDs**: Binary settings use physical metallic toggle bats recessed into switch plates (`CstFlipSwitch`) paired with hardware status LEDs (`CstLed`) in burnt signal orange (`#d9480f`), phosphor amber (`#f59f00`), and olive telemetry green (`#2f9e44`).

---

## 2. Dual-Mode Color Architecture (WCAG AA >= 4.5:1 Verified)

Raw hardware indicator hues (`#d9480f`, `#f59f00`, `#2f9e44`) are reserved for stripes, borders, LED caps, and dark phosphor wells. Every text label and interactive button uses an AA-calibrated semantic token so both Light and Dark decks exceed **4.5:1 WCAG AA** contrast.

| Token                 | Light Mode (Default — Putty ABS)  | Dark Mode (`.dark` — Flight Slate) | Flight-Deck Role                                            |
| :-------------------- | :-------------------------------- | :--------------------------------- | :---------------------------------------------------------- |
| `--cst-bg`            | `#ddd8cb` (Molded Putty ABS)      | `#181a1c` (Night Flight Slate)     | Primary console canvas                                      |
| `--cst-bg-surface`    | `#cfc9b8` (Recessed Deck Beige)   | `#232629` (Console Housing)        | Hardware module housings (`.cst-chassis`)                   |
| `--cst-bg-elevated`   | `#ebe7dc` (Raised Faceplate)      | `#2d3135` (Anodized Panel)         | Raised cards, inputs & switchboard plates                   |
| `--cst-bg-well`       | `#151719` (Smoked Bay Well)       | `#0d0f11` (CRT Cavity Void)        | Recessed cassette deck & phosphor terminal                  |
| `--cst-ink`           | `#1a1b19` (Stenciled Charcoal)    | `#ece7da` (Warm Phosphor Cream)    | Primary display headers & data readouts (> 10:1)            |
| `--cst-ink-secondary` | `#3c3d38` (Engraved Charcoal)     | `#cdc7b8` (Secondary Cream)        | Body descriptions & labels on `--cst-bg-surface` (> 6.6:1)  |
| `--cst-ink-muted`     | `#595950` (Weathered Putty Ink)   | `#a29f93` (Muted Stencil)          | Spec captions on `--cst-bg` & `--cst-bg-elevated` (> 4.8:1) |
| `--cst-orange`        | `#d9480f` (Burnt Signal Orange)   | `#d9480f` (Burnt Signal Orange)    | Flight identification stripe & active borders               |
| `--cst-orange-text`   | `#962c05` (Deep Burnt Ink)        | `#ff8049` (Luminous Signal Orange) | AA+ technical codes & section tags (> 4.8:1)                |
| `--cst-orange-fill`   | `#c23d0a` (Keycap Orange)         | `#f06529` (Backlit Orange Cap)     | Primary CTA fill paired with `--cst-on-orange` (> 5.2:1)    |
| `--cst-amber`         | `#f59f00` (Phosphor Amber LED)    | `#f59f00` (Phosphor Amber LED)     | LED lens, read head & glowing well highlights               |
| `--cst-amber-text`    | `#734500` (Engraved Ochre)        | `#ffb833` (Warm Phosphor Amber)    | AA+ amber tags & meter annotations (> 4.9:1)                |
| `--cst-olive`         | `#2f9e44` (Olive Telemetry Green) | `#2f9e44` (Olive Telemetry Green)  | Nominal bus lock & verification LEDs                        |
| `--cst-olive-text`    | `#195c26` (Deep Olive Ink)        | `#5fd475` (Phosphor Green)         | AA+ nominal verification banners (> 4.9:1)                  |
| `--cst-alert`         | `#c92a2a` (Abort Red)             | `#f03e3e` (Fault Red LED)          | Form validation borders & interlock alerts                  |
| `--cst-alert-text`    | `#9b1c1c` (Alert Ink)             | `#ff8787` (Fault Readout Red)      | Accessible error & warning messages (> 5.1:1)               |

---

## 3. Stenciled Typography Stack & Chamfered Hierarchy

- **Display Headings (`--cst-font-display`)**: `"Chakra Petch", "Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — squared-off 45-degree chamfered letterforms echo stenciled bulkhead plates and aerospace bay headers while keeping CJK copy crisp in modern sans-serif.
- **Telemetry & Tape Monospace (`--cst-font-mono`)**: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace` with `font-variant-numeric: tabular-nums` — locks footage counters (`0418.4 FT`), mission elapsed timestamps (`MET 04:19:08`), baud rates (`9600 BAUD`), and uplink logs into unwavering columns.
- **Flight Manual UI Sans (`--cst-font-ui`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — ensures bilingual subsystem notes and validation prompts stay effortlessly readable across dense dashboards.

---

## 4. `1.75px` Silkscreened Iconography & Recessed Hardware Depth

- **Icon Calibration (`CstIcon`)**: `lucide-react` standardized at `1.75px` (`--cst-icon-stroke`) — `1.8px` at `14px`, `1.75px` at `16px–18px`, and `1.65px` at `22px` — mirroring durable paint-filled silkscreen legends on metal control faces.
- **Bevel Shadow Grammar**: Raised panels and tactile keycaps cast crisp inset top-left specular highlights and bottom-right dark chamfers (`--cst-bevel-raised`), while CRT screens, tape bays, inputs, and switch troughs sink cleanly into the shell via `--cst-bevel-recessed`.

---

## 5. Mechanical Relay Motion & Anti-Slop Redlines

| Token              | Value                                  | Mechanical Role                                    |
| :----------------- | :------------------------------------- | :------------------------------------------------- |
| `--cst-dur-switch` | `120ms cubic-bezier(0.2, 0.9, 0.3, 1)` | Physical toggle switch bat throws & keycap presses |
| `--cst-dur-latch`  | `200ms cubic-bezier(0.2, 0.9, 0.3, 1)` | Circuit-breaker detents & selector bank latches    |
| `--cst-dur-deck`   | `320ms cubic-bezier(0.2, 0.9, 0.3, 1)` | Phosphor terminal entry & authorization panel boot |
| `--cst-dur-reel`   | `2400ms linear`                        | Steady 15 IPS magnetic cassette spool revolution   |

- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` immediately halts tape spool rotation, LED pulsing, and panel boot animations to `0.01ms`.
- **Clean-Room Boundaries**: All screens belong to the fictional _ORBIT-7 Flight Systems_ program. Never include NASA logos, real government mission patches, glowing cyberpunk purple-cyan gradients, soft glassmorphism blurs, or elastic consumer springs. Always apply `min-w-0` to grid/flex children and `overflow-x-hidden` on `.cst-root` to preserve clean `390px` mobile layouts.
