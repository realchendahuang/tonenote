# Retro 90s Desktop — AI Coding Skill (`retro-os`)

Use this skill when building authentic **1990s personal computer desktop GUIs** — featuring 4-edge 2px 3D pixel bevels, live **Classic Pinstripe vs 95 Navy Gradient** titlebar switching, checkerboard dither textures, sunken white listboxes, and `0ms` instant-snap controls.

---

## Step 1: Read the Foundation First (Mandatory)

1. `DESIGN.md` — 4-edge 2px raised/sunken bevel physics, Light Mode Teal (`#008080`) + Battleship Gray (`#c0c0c0`) vs Dark Mode Midnight Slate (`#1a202c`) + Cool Bevel (`#2b303a`), dual titlebar eras, contrast rules, and Anti-Slop redlines.
2. `tokens.css` — All `--ros-*` color/bevel tokens, `.ros-bevel-raised`, `.ros-bevel-sunken`, `.ros-titlebar-win95`, `.ros-titlebar-pinstripe`, `.ros-btn` (with 1px dotted inner focus rect), `.ros-dither-*` textures, and stepped `ros-*` CRT keyframes.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Reusable windows, 4-edge bevel controls, pixel glyphs, dither swatches, motion lab | `primitives.tsx` | `<RosShell>`, `<RosWindow era="win95" | "sys7">`, `<RosButton>`, `<RosBevelWell>`, `<RosGroupBox>`, `<RosTaskbar>`, `<RosPixelGlyph>`, Bevel Inspector & 0ms vs CRT Motion Lab |
| Retro desktop showcase hero, floating windows, live Era Switcher | `examples/landing.tsx` | Poolsuite-grade desktop canvas, selectable desktop icons, live Classic Pinstripe ↔ 95 Navy Gradient switcher, system telemetry mini-window, working Start Menu taskbar |
| Multi-window desktop workspace, File Explorer, Start Menu popup | `examples/workspace.tsx` | Split directory tree + sunken white file listbox (`Icon` / `Details` views), clickable floppy/folder icons, disk block utility, interactive Start Menu popup |
| Retro Audio CD / Synth Radio player & pixel Paint / Note Pad | `examples/content-or-chat.tsx` | Sunken black LCD track readout (`VT323`), live stepped pixel equalizer bars, transport bevel buttons, interactive VGA 16-color Pixel Paint canvas & Notepad |
| Tabbed Control Panel dialog & 95 Network Logon dialog | `examples/auth-and-settings.tsx` | Classic overlapping bevel tabs (`Display / Sound / Modem`) with live CRT monitor preview, modem handshake stepper, and 95-style Network Logon dialog |

---

## Step 3: Non-Negotiable Execution Rules

1. **Preserve Authentic 4-Edge 2px Bevels**: Never replace `.ros-bevel-raised` / `.ros-bevel-sunken` with flat 1px gray borders or blurred shadows. Keep `border-radius: 0px` everywhere.
2. **Zero-Transition Tactile Honesty (`0ms`)**: Buttons, menus, tabs, and icon selections snap instantaneously with `1px` pressed offset and `1px dotted` inner focus rects; use `steps()` strictly for pixel equalizers, floppy LEDs, and block progress meters.
3. **High Contrast in Both Modes**: On `#c0c0c0` chrome use `#000000` / `#222222` / `#3a3a3a` (never unreadable `#808080` gray text); in Dark Mode use `#eef2f7` / `#a8b3c4` over `#2b303a` chrome and `#141820` sunken wells.
4. **Clean-Room & Responsive (`390px` Safe)**: Zero proprietary OS logos; zero Songti on CJK (`Noto Sans SC` + `IBM Plex Mono` / `Silkscreen`); apply `min-w-0` on every grid child.
