# DESIGN.md — Winamp Hi-Fi Deck (`winamp-hi-fi`)

> Clean-room tactile desktop audio rack design system inspired by **late-90s classic desktop audio decks, brushed aluminum hi-fi amplifiers, recessed phosphor spectrum LCD displays, and 10-band metallic graphic equalizers** — built for bilingual (`zh` / `en`) music players, mastering visualizers, internet radio consoles, and audio-engineering suites under the fictional studio _SonicDeck 2.9_ (声浪机架 2.9).

---

## 1. Aesthetic Doctrine: Machined Brushed Metal & Recessed Phosphor Glass

Winamp Hi-Fi Deck treats software as **stackable rackmount audio hardware**. Every module snaps together along crisp horizontal rack seams with corner hex rivets, horizontal titlebar grip grooves, and tactile 1px metallic bevels (`--amp-shadow-bevel`). Information splits cleanly into two physical layers:

1. **Machined Metallic Chassis Layer**: Brushed titanium gunmetal (`#232730` / `#2f3542` / `#181b22`) in default Dark Mode, or classic brushed silver aluminum (`#e4e7ec` / `#d5dae2` / `#f2f4f8`) in Light Mode. All chassis buttons carry laser-etched legends and physical micro-switch depth.
2. **Recessed Black Phosphor LCD Layer (`#060906`)**: Regardless of whether the faceplate is dark gunmetal or silver aluminum, active audio telemetry lives behind sunken smoked glass (`--amp-lcd-bg`). Inside this recessed bezel, vivid phosphor green (`#00e676`) spectrum bars, amber (`#ffaa00`) peak hold caps, and clip-red (`#ff4757`) overload segments glow with unmistakable hi-fi clarity.

### Non-Negotiable Hardware Laws

- **Authentic Dual Faceplates**: Dark Mode honors iconic titanium gunmetal desktop decks, while Light Mode channels silver brushed aluminum hi-fi receivers — never a generic flat white web dashboard.
- **Segmented Phosphor Spectrum & Bitrate Readout**: Timecode (`02:48`), sample rate (`44 KHZ`), bitrate (`320 KBPS`), and mono/stereo indicators render in tabular monospace inside recessed `.amp-lcd` panels.
- **Tactile Beveled Transport Keys (`◀◀ ▶ ⏸ ■ ▶▶`)**: Transport controls feature crisp `2px` chamfered corners (`--amp-radius-key`), inset top-left highlights, bottom-right shadows, and a `1px` mechanical depress on click.
- **Interactive 10-Band Metallic EQ Faders**: Vertical precision slots (`60Hz` through `16K`) with center `0dB` calibration marks and brushed metallic thumb caps let users sculpt audio response directly on screen.

---

## 2. Dual-Mode Hardware Color Architecture

Every foreground/background pair across titanium gunmetal, brushed silver aluminum, and recessed black LCD strictly satisfies **>= 4.5:1 WCAG AA contrast**.

| Token                 | Dark Mode (Default — Gunmetal) | Light Mode (Silver Aluminum)   | Hardware Role                               |
| :-------------------- | :----------------------------- | :----------------------------- | :------------------------------------------ |
| `--amp-bg`            | `#181b22` (Rack Void)          | `#d5dae2` (Brushed Aluminum)   | Outer studio bench backdrop                 |
| `--amp-bg-surface`    | `#232730` (Titanium Faceplate) | `#e4e7ec` (Silver Faceplate)   | Main rack unit housing                      |
| `--amp-bg-elevated`   | `#2f3542` (Machined Sub-Deck)  | `#f2f4f8` (Anodized Panel)     | Preset banks, inspector trays & cards       |
| `--amp-bg-well`       | `#12151b` (Chassis Well)       | `#c5ccd6` (Recessed Groove)    | Inset switch tracks & meter troughs         |
| `--amp-ink`           | `#eef2f8` (Laser Silver)       | `#141820` (Etched Graphite)    | Primary faceplate titles (> 11.4:1)         |
| `--amp-ink-secondary` | `#c5cedd` (Panel Legend)       | `#2e3545` (Technical Ink)      | Body specs & descriptions (> 8.1:1)         |
| `--amp-ink-muted`     | `#98a4b8` (Silkscreen Gray)    | `#4b5466` (Etched Slate)       | Scale ticks & secondary meta (> 5.2:1)      |
| `--amp-lcd-bg`        | `#060906` (Smoked Glass)       | `#060906` (Smoked Glass)       | Recessed spectrum & playlist LCD            |
| `--amp-lcd-ink`       | `#00e676` (Phosphor Green)     | `#00e676` (Phosphor Green)     | Active spectrum & elapsed digits (> 12.1:1) |
| `--amp-phosphor-text` | `#2df08d` (Bright LED Text)    | `#006b35` (Deep Studio Green)  | AA-calibrated green labels on chassis       |
| `--amp-amber`         | `#ffaa00` (Peak LED Amber)     | `#ffaa00` (Peak LED Amber)     | Peak caps, VU warm zone & badges            |
| `--amp-amber-text`    | `#ffc040` (Amber Readout)      | `#8c5200` (Burnished Amber)    | AA-calibrated amber labels on chassis       |
| `--amp-clip`          | `#ff4757` (Clip Overload Red)  | `#ff4757` (Clip Overload Red)  | Peak overload LED & error borders           |
| `--amp-clip-text`     | `#ff7a86` (Alert Rose)         | `#b81d2c` (Crimson Silkscreen) | Accessible validation & clip alerts         |

---

## 3. Typography Stack: Chamfered Hardware × Tabular Telemetry

- **Display Sans (`--amp-font-display`)**: `"Chakra Petch", "IBM Plex Sans", "PingFang SC", "Noto Sans SC", sans-serif` — angular chamfered letterforms echo precision-milled stereo brand badges (`SONICDECK 2.9`) and rack unit headers.
- **UI Sans (`--amp-font-ui`)**: `"IBM Plex Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — balanced technical sans for bilingual album liner notes, stream settings, and community radio posts.
- **Tabular LCD Monospace (`--amp-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` with `font-variant-numeric: tabular-nums` — locks timecode counters, `320 KBPS · 44 KHZ` badges, EQ frequency legends, and playlist indices into crisp columns with zero horizontal jitter.

---

## 4. `1.75px` Silkscreen Iconography & Live Spectrum Primitives

- **Icon Calibration (`AmpIcon`)**: `lucide-react` calibrated to `1.75px` stroke width (`1.85px` at `14px`, `1.75px` at `16px`, `1.7px` at `18px`, `1.6px` at `22px`) to match silkscreened legends printed onto anodized metal faceplates.
- **Hardware Components**: `<AmpRackChassis>` provides riveted stackable deck enclosures with titlebar grip grooves; `<AmpLcdPanel>` renders scanlined `#060906` recessed displays; `<AmpSpectrumBars>` draws segmented phosphor-to-amber-to-clip frequency columns; `<AmpEqFader>` delivers tactile vertical EQ sliders with calibrated `0dB` markings.

---

## 5. Micro-Switch Detent Motion & Anti-Slop Redlines

| Token             | Value                                  | Hardware Purpose                                          |
| :---------------- | :------------------------------------- | :-------------------------------------------------------- |
| `--amp-dur-click` | `90ms cubic-bezier(0.2, 0.9, 0.3, 1)`  | Transport key press, LED jewel toggle, active track click |
| `--amp-dur-latch` | `180ms cubic-bezier(0.2, 0.9, 0.3, 1)` | EQ preset morph, rack tab switch, audio output selector   |
| `--amp-dur-decay` | `320ms cubic-bezier(0.2, 0.9, 0.3, 1)` | VU peak-hold falloff & meter settle                       |

- **Anti-Slop Redlines**: Never place neon `#00e676` text directly on silver aluminum light-mode panels (always use `--amp-phosphor-text`), never replace crisp `2px–4px` beveled metal geometry with pill-shaped glassmorphism blobs, never reference proprietary skin artwork, and enforce `min-w-0` plus `overflow-x-hidden` so `390px` viewports remain rock-solid.
