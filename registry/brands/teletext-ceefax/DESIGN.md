# DESIGN.md — 1980s Teletext Ceefax (`teletext-ceefax`)

> Clean-room broadcast design system celebrating **1980s European Teletext magazines (BBC Ceefax / World System Teletext), pitch-black CRT screens, the unmistakable 8-color RGB palette, `P100` 3-digit page-number jump bars, 2×3 block-mosaic banners, and 4-color Fastext remote keys** — implemented through the fictional broadcaster _TELEFAX 800_ (电文广播 800).

---

## 1. Aesthetic Doctrine: 40×24 Character-Cell Broadcast Discipline

Before the web existed, millions of households checked headlines, financial quotes, football scores, and regional weather through **40-column × 24-row broadcast Teletext pages** decoded from vertical blanking intervals of analog television. Every design rule in `teletext-ceefax` derives from that joyful constraint: **pitch `#000000` canvas**, **strictly quantized 8-color primary semantics**, **zero-radius rectangular character blocks**, and **instant 3-digit page jumping (`P100`–`P888`)**.

### Non-Negotiable Broadcast Laws

1. **Authentic 8-Color Semantic Coding**: Teletext never wastes pixels on gradients or subtle gray hierarchy. Every color has a clear editorial duty: **Yellow** (`--ttx-yellow`) carries headlines and page numbers; **Cyan** (`--ttx-cyan`) structures subheads and numbered index lines; **Green** (`--ttx-green`) reports live clocks, stock quotes, and status checks; **Magenta** (`--ttx-magenta`) flags special bulletins; **Red** (`--ttx-red`) signals breaking alerts and validation errors; **Blue** (`--ttx-blue-fill`) anchors double-height section header bands; **White** (`--ttx-ink`) delivers crisp body stories on **Pitch Black** (`--ttx-bg`).
2. **`P100` 3-Digit Page-Number Jump Bar (`TtxHeaderBar`)**: Every screen opens with the iconic top broadcast line — live page code (`P100`), station masthead (`TELEFAX 800`), interactive 3-digit page jump input, and green tabular broadcast clock (`MON 23 NOV 16:42:08`).
3. **2×3 Block-Mosaic Header Banners (`TtxMosaicBanner`)**: Major sections announce themselves with high-contrast blue/yellow header bands framed by pure-CSS 2×3 checkerboard mosaic strips (`.ttx-mosaic-strip`) evoking classic Teletext separated graphics characters.
4. **4-Color Fastext Remote Footer Keys (`TtxFastextBar`)**: Every magazine screen terminates with the four unmistakable remote-control shortcut buttons — **RED / GREEN / YELLOW / BLUE** — arranged cleanly in a 2×2 mobile / 4-column desktop bar for immediate one-click navigation.

---

## 2. Dual-Mode 8-Color Architecture (CRT Dark & Archival Broadcast Print)

Default `.dark` mode delivers full 1980s CRT broadcast energy on pure `#000000`. Switching to `:root` light mode enters **Archival Broadcast Print Mode** (`#f3f2ea` warm archival transcript stock) where all 8 Teletext inks are recalibrated to maintain **>= 4.5:1 WCAG AA contrast** without losing their primary chromatic identity.

| Token               | `.dark` (CRT Broadcast — Default) | `:root` (Archival Print Mode)        | Broadcast Editorial Role                      |
| :------------------ | :-------------------------------- | :----------------------------------- | :-------------------------------------------- |
| `--ttx-bg`          | `#000000` (Pitch CRT Black)       | `#f3f2ea` (Archival Broadcast Paper) | Primary television frame / transcript sheet   |
| `--ttx-bg-surface`  | `#0d0e15` (Raster Cell Slate)     | `#e7e5da` (Index Newsprint)          | Magazine index cards & toolbars               |
| `--ttx-bg-elevated` | `#171926` (Overlay Box)           | `#ffffff` (Transcript Card)          | Focused story pane & form fields              |
| `--ttx-ink`         | `#ffffff` (Phosphor White)        | `#111217` (Broadcast Ink)            | Body copy & news paragraphs (> 16:1)          |
| `--ttx-yellow`      | `#ffff00` (Broadcast Yellow)      | `#855c00` (Archival Ochre)           | Lead headlines & active page markers          |
| `--ttx-cyan`        | `#00ffff` (Broadcast Cyan)        | `#006675` (Archival Teal)            | Subheads, directory links, weather data       |
| `--ttx-green`       | `#00ff00` (Broadcast Green)       | `#0a6e24` (Archival Signal Green)    | Live clock, city stock ticks, OK status       |
| `--ttx-magenta`     | `#ff5cff` (Broadcast Magenta)     | `#99008a` (Archival Magenta)         | Bulletins, TV highlights, special promos      |
| `--ttx-red`         | `#ff5555` (Broadcast Red)         | `#bf1515` (Archival Red)             | Breaking flashes, errors & RED Fastext key    |
| `--ttx-blue-fill`   | `#2255ff` (Ceefax Header Blue)    | `#1440cc` (Archival Band Blue)       | Double-height header bands & BLUE Fastext key |

---

## 3. Typography Stack: Pixel Mosaic × 40-Column Bilingual Monospace

- **Pixel Broadcast Display (`--ttx-font-pixel`)**: `"Silkscreen", "IBM Plex Mono", ui-monospace, monospace` — powers double-height `TELEFAX 800` mastheads, `P100`–`P888` page badges, and Fastext key legends.
- **40-Column Character Monospace (`--ttx-font-mono`, `--ttx-font-ui`)**: `"IBM Plex Mono", "PingFang SC", "Noto Sans SC", ui-monospace, monospace` with `font-variant-numeric: tabular-nums` — locks bilingual Chinese/English broadcast stories, dotted page indexes (`101 NEWS .........`), and stock prices to a tight monospace cadence.

---

## 4. `2.0px` Chunky Broadcast Icons & Block-Mosaic Weather Plates

- **Icon Calibration (`TtxIcon`)**: `lucide-react` locked to a sturdy `2.0px` stroke across `14px`–`22px` sizes so glyphs visually match pixel typography and solid 8-color Fastext blocks.
- **Pixel-Mosaic Weather Map (`TtxPixelWeatherMap`)**: Clean-room blocky SVG regional map rendered entirely in orthogonal grid squares (zero smooth Bézier curves!) displaying clickable regional broadcast hubs (`LDN`, `MAN`, `EDI`, `BEL`, `DUB`) with yellow temperature blocks and cyan wind readouts.

---

## 5. Discrete Stepped Motion & Anti-Slop Redlines

| Token             | Value                 | Purpose                                                       |
| :---------------- | :-------------------- | :------------------------------------------------------------ |
| `--ttx-dur-step`  | `90ms steps(3, end)`  | Fastext key presses, page index hover inversions, toggles     |
| `--ttx-dur-scan`  | `240ms steps(3, end)` | Character-ROM redraw when switching between P100–P888 pages   |
| `.ttx-flash-code` | `950ms steps(1, end)` | Authentic Teletext `FLASH` control code on live breaking tags |

- **Anti-Slop Redlines**: Never use rounded pill buttons (`border-radius` stays `0px` via `--ttx-radius`), never apply glossy blurs or smooth elastic springs, never place bright `#ffff00` or `#00ffff` text directly on light `#f3f2ea` archival paper (always bind to `--ttx-yellow` / `--ttx-cyan`), and always keep Fastext bars responsive (`grid-cols-2 sm:grid-cols-4`) for clean `390px` mobile layouts.
