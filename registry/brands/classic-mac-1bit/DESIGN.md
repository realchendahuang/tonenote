# DESIGN.md — Classic 1-Bit Mac OS / DeskSystem 6.0 (`classic-mac-1bit`)

> Clean-room monochrome desktop design system rooted in **1984–1991 Classic Macintosh System 1–6 graphical interfaces and `sakofchit/system.css`** — engineered around strict 1-bit `#ffffff` / `#000000` polarity, pure-CSS 2x2 pixel checkerboard dithering, 6-stripe horizontal titlebars, hard 2px pixel shadows, and double-outlined default OK pill buttons for bilingual (`zh` / `en`) desktop tools.

---

## 1. Aesthetic Doctrine: Zero-Gray, Zero-Blur 1-Bit Craft

In 1984, a 9-inch 512x342 monochrome CRT had exactly **two pixel states: ink on or phosphor off**. Every perception of depth, hierarchy, focus, disabled texture, and surface material had to be invented purely through **1px black rules, 2x2 checkerboard dithering, solid video-reverse inversion, and hard pixel drop shadows**. _DeskSystem 6.0_ distills that discipline into modern CSS without a single raster sprite or blurred box-shadow.

### Non-Negotiable 1-Bit Laws

1. **Pure 1-Bit Polarity (`21:1` Contrast)**: Light mode (`:root`, default) pairs pure paper-white window planes (`--mac-bg: #ffffff`) with razor-black 1-bit ink (`--mac-ink: #000000`). Dark mode (`.dark`) cleanly inverts polarity into crisp phosphor-white ink (`#ffffff`) on jet-black CRT glass (`#000000`), preserving a full **21:1 WCAG AAA contrast ratio** across all primary controls and **> 11:1** on muted timestamps (`--mac-ink-muted`).
2. **Pure-CSS 2x2 Pixel Checkerboard Dither (`.mac-dither-desktop`)**: Desktop space behind windows is never a flat gray tint — it is rendered using layered pure-CSS 45-degree linear gradients repeating on a crisp 4px tile (`--mac-dither-subtle` / `--mac-dither-a` / `--mac-dither-b`). Control Panels can also switch to 25% stipple dots (`.mac-dither-stipple`), diagonal pinstripes (`.mac-dither-diagonal`), or weave grids (`.mac-dither-weave`).
3. **Iconic 6-Stripe Horizontal Titlebar (`.mac-titlebar-stripes`)**: An active System 6 window declares focus immediately via six 1px horizontal rules spanning its titlebar (`repeating-linear-gradient(180deg, var(--mac-ink) 0 1px, transparent 1px 2px)` clipped to `11px`), interrupted cleanly by a centered white title block and a left-aligned 13x13px Close Box. Inactive windows drop their stripes to plain white.
4. **Hard Pixel Drop Shadows & Double-Outlined Default Pill**: Every window casts an unblurred `2px 2px 0 0` pixel shadow (`--mac-shadow-window`); system dialogs add an inset double-rule border and `3px 3px 0 0` shadow (`--mac-shadow-dialog`). Primary confirmation buttons wear the unmistakable 3px outer pill ring (`.mac-btn-default-ring`, `--mac-radius-pill: 9px`) signaling "Press Return to Confirm."

---

## 2. Dual-Polarity Color Architecture

Both Light and Dark modes are strictly monochromatic — zero hue drift, zero translucent glass, and **>= 11:1 contrast** on every legible text role.

| Token                 | Light Mode (`:root`, Default) | Dark Mode (`.dark`, Inverted CRT) | System 6 Role                                          |
| :-------------------- | :---------------------------- | :-------------------------------- | :----------------------------------------------------- |
| `--mac-bg`            | `#ffffff` (Paper White)       | `#000000` (Jet CRT Black)         | Window interiors, top menu bar, modal dialogs          |
| `--mac-bg-surface`    | `#ffffff` (Clean Plane)       | `#0a0a0a` (Recessed CRT)          | List rows, Control Panel cards, inspector wells        |
| `--mac-bg-invert`     | `#000000` (Solid Ink)         | `#ffffff` (Phosphor White)        | Selected files, active menus, pressed buttons          |
| `--mac-ink`           | `#000000` (1-Bit Ink)         | `#ffffff` (Phosphor Ink)          | Primary headings, labels, 6-stripe titlebars (21:1)    |
| `--mac-ink-invert`    | `#ffffff` (Paper Reverse)     | `#000000` (Void Reverse)          | Reversed labels inside active selections (21:1)        |
| `--mac-ink-muted`     | `#3a3a3a` (Halftone Ink)      | `#cccccc` (Halftone Phosphor)     | File byte counts, creation dates, input hints (> 11:1) |
| `--mac-border`        | `#000000` (1-Bit Rule)        | `#ffffff` (Phosphor Rule)         | Window outlines, input frames, double pill rings       |
| `--mac-shadow-window` | `2px 2px 0 0 #000000`         | `2px 2px 0 0 #ffffff`             | Zero-blur pixel window depth                           |
| `--mac-shadow-menu`   | `1px 2px 0 0 #000000`         | `1px 2px 0 0 #ffffff`             | Pulldown menu cast edge                                |

---

## 3. Bitmap Typography × Crisp Bilingual Pairing

- **Bitmap Display (`--mac-font-display`)**: `"Silkscreen", "IBM Plex Mono", "PingFang SC", "Noto Sans SC", monospace` — delivers authentic blocky pixel proportions for window titles, menu bar items, and dialog captions while delegating CJK headings to crisp modern sans-serif.
- **CRT Pixel Numerals (`--mac-font-pixel`)**: `"VT323", "IBM Plex Mono", ui-monospace, monospace` — ideal for large memory readouts (`1,024K`), menu-bar clocks (`9:41 AM`), and 12x12 pixel canvas coordinate counters.
- **Structured UI & Monospace (`--mac-font-ui` / `--mac-font-mono`)**: `"IBM Plex Mono", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", monospace` with `tabular-nums` so file sizes (`42K`), byte totals, and bilingual Chinese/English Finder rows align column-for-column.

---

## 4. 2px Miter Iconography & Clean-Room 1-Bit Bitmaps

- **Icon Calibration (`MacIcon`)**: `lucide-react` icons locked to `--mac-icon-stroke: 2` with crisp geometric weight so line icons harmonize beside 1px window frames and pixel typography.
- **Original 1-Bit Pixel Sprites (`MacBitmapMark`, `MacPixelIcon`, `MacWatchLoader`)**: Clean-room SVG bitmaps drawn on integer pixel grids — a smiling monochrome CRT desktop emblem, 3.5-inch floppy disk, tabbed folder, dog-eared document, ribbed trash can, and rotating wristwatch busy cursor. Zero Apple trademarks or copyrighted classic icons.

---

## 5. Stepped Binary Motion & Anti-Slop Redlines

| Token             | Value                      | Purpose                                                  |
| :---------------- | :------------------------- | :------------------------------------------------------- |
| `--mac-dur-snap`  | `80ms` (`--mac-ease-step`) | Instant 1-bit video-reverse button press & row highlight |
| `--mac-dur-blink` | `530ms` (`steps(2, end)`)  | Classic NotePad & input insertion-bar blink              |
| `--mac-dur-watch` | `960ms` (`steps(8, end)`)  | 8-tick mechanical wristwatch loader for disk I/O         |

- **Anti-Slop Redlines**:
  - Never introduce chromatic colors, drop-shadow blur radii, backdrop blur, or CSS gradients that simulate smooth shading.
  - Never replace the 6-stripe titlebar with traffic-light dots (those belong to Mac OS X, 17 years later!).
  - Never omit `min-w-0` on flex/grid containers inside windows so `390px` narrow viewports maintain clean wrapping with zero horizontal scrollbars.
  - Always honor `prefers-reduced-motion` by halting blinking cursors and wristwatch ticks.
