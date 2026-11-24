# DESIGN.md — Retro 90s Desktop (`retro-os`)

> Clean-room aesthetic movement system celebrating **1990s personal computer pixel-bevel GUIs** (Classic System 7 horizontal pinstripe chrome + 95-era 4-edge 3D battleship-gray dialogs, VGA checkerboard dithering, and Poolsuite-style retro desktop revival) — engineered for sharp bilingual (`zh` / `en`) legibility across desktop and `390px` mobile screens.

---

## 1. The Tactile 90s Desktop Philosophy

Before flat cards, Gaussian blur, and 24px rounded pills existed, 1990s operating systems communicated interactive depth on crisp low-DPI CRT displays using **exact 2px four-edge pixel bevels**. Every pixel of border light and shadow carried semantic meaning:

- **Raised (`ros-bevel-raised`) = Clickable or Structural Chrome**: Buttons, windows, taskbar bars, scroll thumbs, and dialog tabs catch light on their top and left edges (`#ffffff` outer, `#dfdfdf` inner) and cast hard shadow on their bottom and right edges (`#808080` inner, `#000000` outer).
- **Sunken (`ros-bevel-sunken`) = Editable or Content Well**: Listboxes, file explorers, text inputs, LCD displays, and pressed buttons reverse those exact four edges so content recedes cleanly below the window surface.
- **Strict `0px` Corners Everywhere**: Every window, button, tab, icon selection box, scrollbar button, and menu popup stays strictly rectangular (`--ros-radius: 0px`).
- **Dotted `1px` Inner Focus Rect**: Pressing or focusing a control renders an unmistakable `1px dotted` outline inset inside the button face alongside a `1px` downward-right label nudge (`translate(1px, 1px)`).

---

## 2. Live Era Toggle & Calibrated Light / Dark Polarities

`retro-os` supports two iconic 1990s titlebar eras switchable live on any window or desktop shell, plus calibrated Light and Dark themes:

### Dual Titlebar Eras (`RosEraMode`)

1. **95 Navy Gradient (`win95`)**: Classic horizontal active titlebar gradient (`#000080` → `#1084d0` in Light Mode; `#1e40af` → `#2b6cb0` in Dark Mode) with crisp white pixel title, left 16px program glyph, and right-aligned raised bevel control squares (`_`, `□`, `×`).
2. **Classic Pinstripe (`sys7`)**: Authentic horizontal 1px alternating stripes across the titlebar (`.ros-titlebar-pinstripe`) interrupted by a centered solid title plate, classic left close square, right zoom square, and crisp `1px` perimeter frame with a hard `2px 2px 0` shadow.

### Light Mode (Default — Classic Teal & Battleship Gray) vs Dark Mode (Midnight Slate & Cool Bevel)

| Semantic Token     | Light Mode (Default) | Dark Mode (`.dark`) | Role                                                |
| :----------------- | :------------------- | :------------------ | :-------------------------------------------------- |
| `--ros-desktop`    | `#008080`            | `#1a202c`           | Desktop workspace backdrop                          |
| `--ros-chrome`     | `#c0c0c0`            | `#2b303a`           | Window body, toolbars, buttons, taskbar             |
| `--ros-well`       | `#ffffff`            | `#141820`           | Sunken listboxes, inputs, Notepad & Explorer canvas |
| `--ros-ink`        | `#000000`            | `#eef2f7`           | Primary UI ink (`>11:1` on chrome & wells)          |
| `--ros-ink-muted`  | `#3a3a3a`            | `#a8b3c4`           | Secondary hints (`>5.5:1` WCAG AA)                  |
| `--ros-bevel-hi-1` | `#ffffff`            | `#5b6578`           | Top & left outer 1px highlight bevel                |
| `--ros-bevel-hi-2` | `#dfdfdf`            | `#414958`           | Top & left inner 1px highlight bevel                |
| `--ros-bevel-lo-1` | `#808080`            | `#181c24`           | Bottom & right inner 1px shadow bevel               |
| `--ros-bevel-lo-2` | `#000000`            | `#090b0f`           | Bottom & right outer 1px shadow bevel               |
| `--ros-selection`  | `#000080`            | `#1e40af`           | Active folder/row selection & Start menu banner     |

> **Contrast Rule**: On `#008080` Teal desktop wallpaper, desktop icon captions use `#ffffff` with a crisp `1px 1px 0 #000000` pixel shadow (and switch to solid `#000080` navy fill + dotted focus border when selected). Never place `#808080` shadow gray text directly over `#c0c0c0` chrome for readable metadata.

---

## 3. Typography, Dither Textures & Pixel Iconography

- **Pixel Display (`--ros-font-pixel`)**: `"Silkscreen", "IBM Plex Mono", "Noto Sans SC", monospace` for Start button labels, retro headers, and compact badges.
- **System UI & Bilingual CJK (`--ros-font-ui`)**: `"IBM Plex Mono", "Noto Sans SC", "PingFang SC", "Microsoft YaHei", monospace` with `tabular-nums` so file sizes, timestamps, and control labels align cleanly with **zero Songti fallback**.
- **Hardware LCD (`--ros-font-lcd`)**: `"VT323", "IBM Plex Mono", monospace` reserved for CD track counters, synthesizer kHz readouts, and modem baud status.
- **Checkerboard Dither Patterns**:
  - `.ros-dither-checker`: 50% classic pixel checkerboard for scrollbar tracks, disabled overlays, and retro swatches.
  - `.ros-dither-desktop`: Subtle 4px teal/slate halftone desktop wallpaper option.
  - `.ros-dither-diagonal`: Crisp diagonal pixel weave for panel callouts.
- **Clean-Room 16px Pixel Glyphs (`RosPixelGlyph`)**: Bespoke pixel-aligned `<svg shapeRendering="crispEdges">` icons (`floppy`, `folder`, `computer`, `cd`, `notepad`, `modem`, `speaker`, `chip`, `globe`, `trash`) paired with `lucide-react` at `2px` square-cap miter strokes. Strictly zero trademarked OS logos.

---

## 4. Zero-Transition (`0ms`) Snap vs CRT-Frame Motion Discipline

| Mechanism          | Curve & Duration           | Authentic 90s Use Case                                                 |
| :----------------- | :------------------------- | :--------------------------------------------------------------------- |
| Instant UI Snap    | `0ms` (`transition: none`) | Button bevel press, Start menu popup, tab selection, icon highlight    |
| Stepped Pixel EQ   | `900ms steps(6, end)`      | CD / Synth player equalizer bars stepping cleanly on discrete LED rows |
| Hardware LED Blink | `640ms steps(1, end)`      | Floppy drive read LED and modem carrier indicator                      |
| Segmented Progress | `1400ms steps(6, end)`     | Classic chunky navy progress blocks `[■][■][■][ ]`                     |

---

## 5. Anti-Slop Redlines & Mobile `390px` Discipline

- **DO NOT** soften pixel bevels with `border-radius > 0px`, blurred `box-shadow` glows, or `backdrop-filter: blur()`.
- **DO NOT** animate button hovers or menu reveals with smooth `ease-out` fades or modern spring bounces — 90s desktop interaction is instantaneous (`0ms`).
- **DO NOT** use trademarked OS boot flags, copyrighted system icons, or legacy CJK Songti fonts.
- **ALWAYS** apply `min-w-0` on every grid child and wrap wide file tables or toolbars with responsive flex wrapping so `390px` mobile viewports stay strictly at `0px` horizontal overflow.
