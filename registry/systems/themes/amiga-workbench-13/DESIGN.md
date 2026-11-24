# DESIGN.md — Amiga Workbench 1.3 (`amiga-workbench-13`)

> Clean-room computing-history design system celebrating the **iconic 1985–1988 Commodore Amiga Workbench 1.3 4-color graphical desktop** — built around unmistakable **Amiga Blue (`#0055aa` / `#004488`)**, **crisp window white (`#ffffff`)**, **deep pixel black (`#000000`)**, and **vivid Workbench Orange (`#ff8822` Dark / `#b84a00` Light AA)**, brought to life through **Intuition depth-arrangement gadgets**, **Topaz-inspired monospace clarity**, **3.5-inch floppy disk & drawer icons**, and **AmigaDOS 1.3 CLI workflows** inside the fictional multitasking workstation **CopperBench 1.3**（铜板工作台 1.3 · `DF0:`）.

---

## 1. Philosophy & Visual Thesis: 1985 Four-Color Preemptive Multitasking, Distinct from Classic Mac 1-Bit & MS-DOS Turbo TUI

When the Commodore Amiga 1000 shipped in July 1985, its **Workbench 1.x** desktop stunned engineers and artists alike. Unlike single-tasking monochrome desktops or text-only character grids, Workbench ran on a true preemptive multitasking kernel (`Exec`) backed by custom graphics coprocessors (`Agnus`, `Denise`, `Copper`, and `Blitter`) capable of dragging independent video screens up and down in real time. To keep `640×200` high-resolution color crisp on 1980s RGB monitors and composite televisions simultaneously, Workbench 1.3 disciplined the entire operating system down to **four uncompromising colors**:

- **Amiga Blue (`#0055aa` / `#004488`)** formed the calm, luminous desktop ocean and recessed window fields — deeply saturated enough to eliminate CRT flicker yet bright enough to carry crisp black drop shadows and pure white typography.
- **Crisp White (`#ffffff`)** anchored active Intuition titlebars, primary legible typography, floppy disk shutters, and open drawer frames.
- **Deep Pixel Black (`#000000`)** drew uncompromising `2px` window borders, twin titlebar rails, proportional scrollbar wells, and hard zero-blur drop shadows (`4px 4px 0px #000000`).
- **Workbench Orange (`#ff8822` in Dark / `#b84a00` calibrated Light AA)** fired exclusively when the user touched something alive: the active pointer, an open selected floppy drawer, a highlighted Workbench gadget, or an active disk-write operation.

**Amiga Workbench 1.3** translates that disciplined 1985 visual grammar into a modern accessible web interface — clearly distinct from neighboring `retro-computing` movements:

- **Distinct from Classic 1-Bit Mac OS (`classic-mac-1bit`)**: System 1–6 relies on pure 1-bit monochrome (`#ffffff` / `#000000`), `2×2` pixel checkerboard dither wallpaper, 6-stripe horizontal titlebars, and rounded double-outlined OK pill buttons. Amiga Workbench 1.3 is **4-color chromatic and strictly orthogonal (`0px` corners)**: deep Amiga Blue (`#004488` / `#0055aa`) desktop strata, pure white inverted titlebars with **overlapping dual-square depth-arrangement gadgets** on the top-right, vivid Workbench Orange (`#ff8822`) icon selection states, and crisp Topaz monospace clarity.
- **Distinct from MS-DOS Turbo TUI (`msdos-pascal`)**: Turbo Vision lives inside an `80×25` VGA character-cell text grid (`#0000aa` cobalt, double-line CP437 box drawing, `#00aaaa` cyan dialogs, red hotkey accelerators, and `F1–F10` strips). Amiga Workbench 1.3 is a **true bitmapped graphical windowing system (Intuition)** with proportional mouse-driven windows, 3.5-inch floppy & drawer visual icons (`DF0:`, `RAM Disk:`), draggable memory screen bars, and graphical Preferences panels alongside its AmigaDOS Shell.
- **Distinct from Retro OS (`retro-os`) & Windows XP Luna (`winxp-luna`)**: Mid-1990s Win95 gray bevels and 2001 glossy Luna gradients rely on shaded 3D gray slabs and soft blue-green gradients. Amiga Workbench 1.3 predates 3D chiseling completely — its flat 4-color `2px` crisp raster frames and high-contrast white/black/orange state flips read with modernist poster clarity even forty years later.

### Five Non-Negotiable CopperBench 1.3 Workbench Laws

1. **Four-Color Dominance (`Blue` + `White` + `Black` + `Orange`)**: In `.dark` (default), immerse the screen in Amiga Blue (`#004488` desktop canvas, `#0055aa` classic blue stripe, `#00366e` Intuition window body, `#00234a` AmigaDOS CLI recess), crisp `#ffffff` titlebars & primary ink, `#000000` hard borders/shadows, and `#ff8822` Workbench Orange active states. In `:root` (Light Mode), preserve the exact 4-color identity on a bright technical-manual sheet (`#f4f7fb` / `#ffffff`) crowned by `#0055aa` Amiga Blue titlebars, `#000000` ink, and `#b84a00` AA-deepened Workbench Orange.
2. **Authentic Intuition Window Chrome (`<AmgWindow>`)**: Every primary window displays a top-left square close gadget, twin horizontal titlebar rails (`.amg-title-rails`) framing the monospace title, and top-right **front/back overlapping dual-square depth-arrangement gadgets** — the single most recognizable hardware-accelerated GUI signature of 1985 Amiga computing.
3. **Two-State Floppy Disk & Drawer Metaphor (`<AmgFloppyTile>`)**: Desktop objects represent physical `880 KB` 3.5-inch floppy disks (`DF0:CopperBench`), `RAM Disk:`, drawers (`Utilities`, `Prefs`, `System`), and `Shell` CLI terminals. Selecting an icon flips it cleanly into a vivid Workbench Orange highlight with an inverted open-drawer indicator rather than subtle modern hover shadows.
4. **Topaz-Style Orthogonal Monospace Precision**: Never decorate Workbench chrome with soft rounded SaaS cards (`16px` radius), glassmorphism blur, or bouncy spring physics. Maintain crisp `0px` window and control corners (`--amg-radius-window: 0px`, `--amg-radius-ctrl: 0px`), `2px` solid framing, and stepped hardware Blitter transitions (`steps(2, end)`).
5. **Dual-Mode Mathematical Accessibility**: Classic raw `#ff8822` orange text on `#0055aa` blue (`3.6:1`) or on `#ffffff` paper (`2.4:1`) fails WCAG 2.1 AA for small UI copy. `amiga-workbench-13` preserves `#ff8822` for dark solid fills (with `#000000` ink at `8.80:1`) and decorative icons while calibrating `--amg-orange-text` (`#ffba70` Dark / `#8f3800` Light) and `--amg-orange-fill` (`#b84a00` Light w/ `#ffffff` at `5.23:1`) so **every rendered text/surface and soft-badge pair clears `>= 4.69:1`**.

---

## 2. Color & Surface Hierarchy: Classic Amiga Blue (`.dark`) & Technical Sheet Light (`:root`)

All visual tokens live strictly under the `--amg-*` namespace in `tokens.css`, with explicit `color-scheme: light;` on `:root` and `color-scheme: dark;` on `.dark` (default). Every surface tier, titlebar chrome variable, foreground ink, semantic status hue, button fill, and translucent soft badge matches `tokens.css` 1-to-1 and clears `>= 4.69:1` WCAG 2.1 AA.

| Token (`tokens.css`)        | `.dark` Amiga Blue (Default)    | `:root` Technical Sheet Light   | CopperBench 1.3 Role                                                |
| :-------------------------- | :------------------------------ | :------------------------------ | :------------------------------------------------------------------ |
| `--amg-bg`                  | `#004488` (Workbench Deep Blue) | `#f4f7fb` (Technical Ice Sheet) | Primary Workbench desktop backdrop (`.amg-root`)                    |
| `--amg-bg-deep`             | `#00234a` (Shell Abyss Blue)    | `#e3ecf6` (Recessed Blueprint)  | AmigaDOS CLI terminal wells, input fields & code recesses           |
| `--amg-bg-card`             | `#00366e` (Intuition Window)    | `#ffffff` (Crisp Window White)  | Interior field of framed `0px` `.amg-window` containers             |
| `--amg-bg-surface`          | `#002d5c` (Drawer Inspector)    | `#e9f0f8` (Light Drawer Tray)   | Secondary `.amg-tray` inspector strips & tab bar tracks             |
| `--amg-bg-active`           | `#001f42` (Active Sector Band)  | `#d8e5f4` (Selected Sheet Row)  | Highlighted file table rows & active command selection bands        |
| `--amg-ink`                 | `#ffffff` (Crisp Topaz White)   | `#000000` (Deep Pixel Black)    | Primary headlines, file names, shell prompts & active copy          |
| `--amg-ink-sub`             | `#e3efff` (Phosphor Ice Sub)    | `#1c2838` (Dark Cobalt Slate)   | Secondary descriptions, manual prose & preference explanations      |
| `--amg-ink-muted`           | `#bfd9ff` (AA Sky Blue Mute)    | `#384b63` (AA Technical Slate)  | Sector timestamps, block counts, helper captions (`>= 6.67:1`)      |
| `--amg-border`              | `#6ea8e5` (Copper Grid Blue)    | `#8fa6c2` (Drafting Blue Rule)  | Interior table gridlines, inspector rules & secondary dividers      |
| `--amg-border-strong`       | `#ffffff` (Crisp Window Frame)  | `#000000` (Hard Pixel Frame)    | Primary `2px` outer Intuition window rims, inputs & gadget boxes    |
| `--amg-border-faint`        | `#1e5fa3` (Subtle Scanline)     | `#cbd9ea` (Soft Sheet Divider)  | Quiet horizontal separators between directory entries               |
| `--amg-chrome-bg`           | `#ffffff` (Inverted White Bar)  | `#0055aa` (Classic Amiga Blue)  | Active Intuition titlebar & top Workbench memory screen bar         |
| `--amg-chrome-ink`          | `#000000` (Hard Black Chrome)   | `#ffffff` (Crisp White Chrome)  | Active titlebar text, rail strokes & depth-arrangement gadgets      |
| `--amg-chrome-inactive-bg`  | `#0055aa` (Classic Amiga Blue)  | `#e3ecf6` (Recessed Sheet Bar)  | Inactive background window titlebar when sent behind via depth      |
| `--amg-chrome-inactive-ink` | `#ffffff` (Crisp White Label)   | `#1c2838` (Slate Inactive Ink)  | Readable titlebar text on inactive depth-pushed windows             |
| `--amg-shadow-hard`         | `4px 4px 0px #000000`           | `3px 3px 0px #000000`           | Zero-blur orthogonal raster drop shadow on `.amg-window`            |
| `--amg-blue`                | `#0055aa` (Iconic Amiga Blue)   | `#0055aa` (Iconic Amiga Blue)   | Authentic 1985 desktop swatch, floppy casing & blue-mode border     |
| `--amg-blue-text`           | `#b8dcff` (AA Luminous Blue)    | `#004488` (AA Deep Amiga Blue)  | Accessible directory labels, volume tags & blue soft badges         |
| `--amg-blue-fill`           | `#ffffff` (w/ `#000000` ink)    | `#0055aa` (w/ `#ffffff` ink)    | Secondary high-contrast inverted button fill (`--amg-on-blue`)      |
| `--amg-orange`              | `#ff8822` (Workbench Orange)    | `#b84a00` (AA Kiln Orange)      | Active gadget focus ring, open-drawer border & primary swatch       |
| `--amg-orange-text`         | `#ffba70` (AA Warm Apricot)     | `#8f3800` (AA Burnt Orange)     | Guaranteed AA orange text across all surfaces & soft washes         |
| `--amg-orange-fill`         | `#ff8822` (w/ `#000000` ink)    | `#b84a00` (w/ `#ffffff` ink)    | Solid Workbench Orange primary CTA & active tab (`--amg-on-orange`) |
| `--amg-orange-soft`         | `rgba(255, 136, 34, 0.13)`      | `rgba(184, 74, 0, 0.11)`        | Translucent orange wash inside active badges & selected tiles       |
| `--amg-cyan`                | `#7ee7ff` (Copper Sky Cyan)     | `#005c7a` (Deep Register Cyan)  | Chip-RAM telemetry rim & secondary accent indicator                 |
| `--amg-cyan-text`           | `#a8f1ff` (AA Bright Cyan)      | `#004e68` (AA Deep Cyan Ink)    | Chip/Fast memory readouts, Copper register labels & info chips      |
| `--amg-green`               | `#8cf5a8` (Disk-Ready Green)    | `#176938` (Write-Enable Green)  | Validated Kickstart ROM checksum rim & mounted disk status          |
| `--amg-green-text`          | `#a8ffbe` (AA Phosphor Green)   | `#145c31` (AA Forest Green)     | Verified mount status, `rwed` flags & checksum pass alerts          |
| `--amg-red`                 | `#ff8a8a` (Guru Alert Coral)    | `#b31b1b` (Guru Crimson Frame)  | Flashing Guru Meditation fault frame & invalid input border         |
| `--amg-red-text`            | `#ffc4c4` (AA Alert Rose)       | `#9c1414` (AA Crimson Alert)    | Accessible `role="alert"` validation errors & Guru hex codes        |
| `--amg-red-fill`            | `#b81414` (w/ `#ffffff` ink)    | `#b31b1b` (w/ `#ffffff` ink)    | Destructive reset / Guru recovery action fill (`--amg-on-red`)      |
| `--amg-accent-fill`         | `var(--amg-orange-fill)`        | `var(--amg-orange-fill)`        | Live-switchable CTA & active tab fill paired with `--amg-on-accent` |
| `--amg-accent-text`         | `var(--amg-orange-text)`        | `var(--amg-orange-text)`        | Live-switchable AA text highlight across every Workbench scene      |

### Surface Layering & Intuition Chrome Discipline

- **Window-to-Desktop Separation**: Every `.amg-window` rests over `.amg-root` (`#004488` Dark / `#f4f7fb` Light) with a `2px` `--amg-border-strong` border and hard pixel drop shadow (`--amg-shadow-hard`). Inside the window, `.amg-tray` groups secondary inspectors while `.amg-recess` sinks AmigaDOS Shell outputs and form inputs cleanly into `--amg-bg-deep` (`#00234a` Dark / `#e3ecf6` Light).
- **Active vs. Depth-Pushed Titlebars**: Clicking a window's top-right depth gadget toggles it between active chrome (`--amg-chrome-bg` `#ffffff` with `#000000` ink in Dark; `#0055aa` with `#ffffff` ink in Light) and inactive recessed chrome (`--amg-chrome-inactive-bg` `#0055aa` in Dark; `#e3ecf6` in Light), preserving instant Z-order clarity with zero blur or translucent scrims.
- **Four-Color Swatch Integrity**: Keep the primary UI 90% within the canonical quartet (`Amiga Blue`, `White`, `Black`, `Workbench Orange`); reserve `--amg-green-text` and `--amg-red-text` strictly for functional disk-ready status, Kickstart validation, and authentic Guru Meditation hardware fault simulations.

---

## 3. Typography & CJK Discipline: Silkscreen × IBM Plex Mono × IBM Plex Sans

The original Amiga ROM burned the **Topaz 8** (`8×8` / `8×9`) fixed-width typeface directly into Kickstart so every screen bar, window title, AmigaDOS command, and disk label shared crisp orthogonal alignment. Because proprietary Topaz binaries are excluded and raw bitmap fonts cannot render dense Simplified Chinese gracefully, **CopperBench 1.3** pairs three open-source Google Fonts with explicit CJK fallbacks (`"PingFang SC", "Noto Sans SC", "Hiragino Sans GB"`):

- **Raster Display (`--amg-font-display`)**: `"Silkscreen", "IBM Plex Mono", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", monospace` (`.amg-display`). Gives top Workbench screen bars (`COPPERBENCH 1.3`), Intuition window titles, disk volume headers (`DF0:`), and Guru Meditation plaques unmistakable 1985 8-pixel raster character.
- **Topaz-Inspired Monospace (`--amg-font-mono`)**: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, "PingFang SC", "Noto Sans SC", monospace` (`.amg-mono`, `font-variant-numeric: tabular-nums`). Drives `1.DF0:>` AmigaDOS Shell sessions, `880 KB` sector tables, `rwed` file protection flags, hex memory addresses (`$0000AAC0`), and `S:Startup-Sequence` listings in exact column alignment.
- **Bilingual Technical Manual Sans (`--amg-font-ui`)**: `"IBM Plex Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`. Keeps longer Simplified Chinese and English preference hints, drawer annotations, and form descriptions crisp and fatigue-free on both Amiga Blue dark and technical-sheet light canvases.

| Typographic Role               | Font Variable        | Size / Leading                           | Weight    | Bilingual CJK Guidance                                                 |
| :----------------------------- | :------------------- | :--------------------------------------- | :-------- | :--------------------------------------------------------------------- |
| **Workbench Hero H1**          | `--amg-font-display` | `clamp(1.65rem, 3.8vw, 2.7rem)` / `1.16` | `700`     | Sharp `0.02em` Latin raster tracking; clean `1.22` line height for CJK |
| **Screen & Window Titlebar**   | `--amg-font-display` | `11.5px–13px` / `1.2`                    | `700`     | Truncate safely with `min-w-0 truncate` between close & depth boxes    |
| **Section Heading H2**         | `--amg-font-display` | `17px–22px` / `1.25`                     | `700`     | Pair under uppercase `--amg-font-mono` volume tag (`DF0:SYSTEM`)       |
| **Drawer & Floppy Label**      | `--amg-font-mono`    | `11px–12px` / `1.35`                     | `600`     | Center cleanly below 3.5-inch floppy vector tiles                      |
| **Technical Body Copy**        | `--amg-font-ui`      | `13px–14.5px` / `1.65`                   | `400–500` | Enforce `min-w-0` on flex/grid containers for effortless CJK wrap      |
| **AmigaDOS CLI & Sector Grid** | `--amg-font-mono`    | `11.5px–12.5px` / `1.7`                  | `400–600` | Strict `tabular-nums`; wrap tables & buffers in `overflow-x-auto`      |
| **Status & Protection Flags**  | `--amg-font-mono`    | `10px–11px` / `1.25`                     | `700`     | Compact `2px` square tags (`rwed`, `880 KB`, `NTSC 60Hz`)              |

### Bilingual Retro-Computing Conventions

1. Keep iconic AmigaOS volume prefixes and file protection bits (`DF0:`, `RAM Disk:`, `S:Startup-Sequence`, `DEVS:system-configuration`, `hsparwed` / `rwed`, `512K Chip / 512K Fast`, `Guru Meditation #00000004.0000AAC0`) verbatim in `--amg-font-mono` paired beside clear Simplified Chinese UI copy (`软盘卷标`, `前后台叠层按钮`, `铜协处理器`).
2. Never italicize `Silkscreen` pixel headers or Simplified Chinese prose — synthetic slanting destroys orthogonal pixel stems. Use weight (`700`) and crisp Workbench Orange inversion (`--amg-accent-fill` / `--amg-on-accent`) for emphasis instead.
3. Preserve generous `1.65` line height on Chinese preference panels and documentation callouts inside `.amg-window` bodies so high-contrast white-on-blue and black-on-white typography stays restful to scan.

---

## 4. Layout Rhythm, Window Chrome & `390px` Mobile Safety

A real 1985 Amiga Workbench `640×200` desktop balanced spacious open Amiga Blue desktop canvas against tight, purposeful Intuition windows and floppy icons. **CopperBench 1.3** honors that spatial clarity across `390px` smartphones, `540px` tablets, and `1200px` wide monitors:

1. **Disciplined `1200px` Workbench Stage**: Wrap every scene inside `max-w-[1200px] mx-auto px-4 sm:px-8` atop `.amg-root` (`min-h-full w-full overflow-x-hidden`), crowned by `<AmgScreenBar>` displaying `CopperBench release 1.3 · free memory` and live accent controls.
2. **Asymmetric 12-Column Window Grid (`lg:grid-cols-12`)**:
   - **Desktop Overview (`examples/landing.tsx`)**: Pairs an 8-column flagship Intuition desktop window (with live depth-layer swapping and interactive AmigaDOS boot strip) against a 4-column interactive desktop icon column (`DF0:CopperBench`, `RAM Disk:`, `Shell`, `Prefs`, `Utilities`).
   - **Floppy Drawer Manager (`examples/workspace.tsx`)**: Pairs an 8-column searchable directory & sector-block table window against a 4-column `Disk Info` OFS/FFS capacity inspector window.
   - **Shell & Copper Lab (`examples/content-or-chat.tsx`)**: Pairs a 7-column live `1.DF0:>` interactive AmigaDOS Shell against a 5-column `S:Startup-Sequence`, Copper 4-color scanline inspector, and Guru Meditation recovery simulator.
3. **Orthogonal `4px` / `8px` Spacing Grid**:
   - Major window-to-window rhythm: `space-y-6` (`24px`) or `gap-6` (`24px`).
   - Intuition window interior padding: `p-4 sm:p-5` (`16px–20px`), keeping `2px` `--amg-border-strong` boundaries sharp.
   - Control heights: `h-8` (`32px`) compact gadget actions, `h-10` (`40px`) primary Workbench buttons and Kickstart inputs.
4. **Zero Horizontal Overflow at `390px` & `540px`**:
   - Root container enforces `min-h-full w-full overflow-x-hidden`.
   - Every flex and grid child carrying file paths, CLI commands, or hex checksums applies `min-w-0` so long tokens wrap or scroll locally rather than pushing viewport width.
   - Multi-column floppy sector tables (`examples/workspace.tsx`), Shell transcripts (`examples/content-or-chat.tsx`), and configuration dumps (`examples/auth-and-settings.tsx`) live inside dedicated `overflow-x-auto` containers.
   - `<AmgTabs>`, `<AmgAccentPicker>`, and interactive command shortcut chips use `flex-wrap` for clean thumb wrapping on narrow mobile screens.

---

## 5. Component Rules, 7-State Boundaries & Hardware Motion

### Canonical Primitives (`primitives.tsx`)

- `<AmgDiskMark>`: Clean-room 4-color `3.5"` floppy disk & checkmark emblem rendered strictly with `var(--amg-*)` tokens (blue/white casing, metal shutter, vivid Workbench Orange write-protect tab).
- `<AmgScreenBar>`: Top 1985 Workbench screen bar showing `CopperBench release 1.3`, live `Chip / Fast RAM` readout (`412,680 free memory`), and optional screen-depth flip badge.
- `<AmgWindow>`: Signature Intuition window wrapper featuring:
  - Top-left square close gadget (`[■]`) with keyboard accessibility.
  - Twin horizontal split rails (`.amg-title-rails`) flanking the crisp Topaz title.
  - Top-right **dual overlapping front/back depth-arrangement gadgets** (`onToggleDepth`) that flip active vs. depth-pushed window chrome live.
  - Hard `0px` corners, `2px` `--amg-border-strong` frame, and crisp zero-blur `--amg-shadow-hard`.
- `<AmgFloppyTile>`: Two-state interactive desktop icon (3.5-inch floppy disk, RAM Disk, drawer folder, AmigaDOS Shell, Preferences) that snaps between standard blue/white framing and vivid Workbench Orange (`--amg-orange-fill` / `--amg-on-orange`) when selected.
- `<AmgButton>`, `<AmgBadge>`, `<AmgInput>`, `<AmgToggle>`, `<AmgTabs>`, `<AmgAccentPicker>`, `<AmgIcon>`, `<AmgLoader>`: Complete 7-state square-pixel Intuition controls.

### Interactive 7-State Matrix

| Component       | Default                                                                            | Hover                                           | Active / Focus-Visible                                                     | Disabled / Loading / Error                                                          |
| :-------------- | :--------------------------------------------------------------------------------- | :---------------------------------------------- | :------------------------------------------------------------------------- | :---------------------------------------------------------------------------------- |
| **`AmgButton`** | `0px` corner, `2px` `--amg-border-strong`, `--amg-accent-fill` + `--amg-on-accent` | Hard `1px` offset / border snap (`60ms` raster) | `2px` `--amg-accent` focus outline (`2px` offset) + crisp invert           | `disabled`: `opacity-45 cursor-not-allowed`; `loading`: `aria-busy` + `<AmgLoader>` |
| **`AmgInput`**  | `--amg-bg-deep` recess, `2px` `--amg-border-strong`, `0px` square corners          | Frame highlights to `--amg-accent`              | `2px` `--amg-accent` focus outline (`2px` offset)                          | `error`: `--amg-red` border + `aria-invalid` + `role="alert"` in `--amg-red-text`   |
| **`AmgTabs`**   | `--amg-bg-surface` strip, `2px` `--amg-border-strong`, `0px` corners               | Inactive tab lifts to `--amg-ink`               | Active tab fills `--amg-accent-fill` with `--amg-on-accent` ink            | Complete ARIA `tablist` / `tab` / `aria-selected` keyboard contract                 |
| **`AmgToggle`** | Square `0px` recessed `--amg-bg-deep` track + `2px` `--amg-border-strong`          | Perimeter snaps to `--amg-accent`               | Checked track washes `--amg-accent-soft` + solid `--amg-accent-fill` block | `60ms` zero-bounce Blitter flip (`--amg-ease-raster`)                               |
| **`AmgBadge`**  | `2px` crisp tag, `1px` `--amg-*` rim + `--amg-*-soft` fill + `--amg-*-text`        | Static telemetry stamp (`>= 4.69:1` contrast)   | Focusable only when embedded inside interactive filter bars                | Guru Meditation & validation alerts strictly consume `--amg-red` / `--amg-red-text` |

### Hardware Blitter & Raster Motion Tokens

| Token               | Value           | Role                                                            |
| :------------------ | :-------------- | :-------------------------------------------------------------- |
| `--amg-dur-snap`    | `60ms`          | Instant gadget press, button inversion & floppy tile selection  |
| `--amg-dur-depth`   | `120ms`         | Intuition window depth-gadget layer swap                        |
| `--amg-dur-caret`   | `520ms`         | Stepped AmigaDOS Shell block cursor blink (`amg-caret-step`)    |
| `--amg-ease-raster` | `steps(2, end)` | Authentic discrete hardware raster redraw — zero elastic easing |

Every keyframe (`amg-caret-step`, `amg-disk-seek`, `amg-guru-flash`) collapses automatically to `0.01ms` and `animation-iteration-count: 1` inside `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Verification

Naive 1985 retro themes fail modern web accessibility in two classic places: dropping raw `#ff8822` orange text directly onto `#0055aa` blue (`3.6:1`) or onto `#ffffff` paper (`2.4:1`), and using thin gray comments that vanish on blue CRT backdrops. `amiga-workbench-13` keeps the iconic 4-color palette (`#004488`, `#0055aa`, `#ffffff`, `#000000`, `#ff8822`, `#b84a00`) while mathematically calibrating every foreground `-text`, `-muted`, `-fill`, and alpha-composited `-soft` token so **100% of Dark and Light pairings clear `>= 4.69:1` WCAG 2.1 AA** (with a massive light/dark background luminance separation of `0.868`, far above the `0.20` threshold):

- **Dark Mode (`.dark` — Classic Amiga Blue `#004488` Canvas / `#00366e` Window / `#002d5c` Tray / `#00234a` Shell / `#001f42` Active)**:
  - `--amg-ink` (`#ffffff`): **`9.62:1`** on `#004488`, **`12.16:1`** on `#00366e`, **`13.97:1`** on `#002d5c`, **`15.97:1`** on `#00234a`, **`16.65:1`** on `#001f42` (and **`7.29:1`** on iconic `#0055aa` inactive chrome!).
  - `--amg-ink-sub` (`#e3efff`): **`8.27:1`** on `#004488`, **`10.45:1`** on `#00366e`, **`13.73:1`** on `#00234a`.
  - `--amg-ink-muted` (`#bfd9ff`): **`6.67:1`** on `#004488`, **`8.43:1`** on `#00366e`, **`9.68:1`** on `#002d5c`, **`11.07:1`** on `#00234a`.
  - Active Inverted Titlebar (`#000000` `--amg-chrome-ink` on `#ffffff` `--amg-chrome-bg`): **`21.00:1`** (AAA).
  - Calibrated `-text` hues on `#004488` canvas / soft badges over `#004488`:
    - Workbench Orange Text `#ffba70`: **`5.74:1`** on `#004488` (soft badge `rgba(255,136,34,0.13)` on `#004488`: **`5.20:1`**).
    - Amiga Blue Text `#b8dcff`: **`6.77:1`** on `#004488` (soft badge `rgba(255,255,255,0.14)` on `#004488`: **`4.69:1`**).
    - Copper Cyan Text `#a8f1ff`: **`7.77:1`** on `#004488` (soft badge on `#004488`: **`6.20:1`**).
    - Disk-Ready Green Text `#a8ffbe`: **`8.17:1`** on `#004488` (soft badge on `#004488`: **`6.47:1`**).
    - Guru Alert Red Text `#ffc4c4`: **`6.23:1`** on `#004488` (soft badge on `#004488`: **`5.25:1`**).
  - Solid Workbench Buttons (`--amg-on-*` on `--amg-*-fill`): Workbench Orange **`8.80:1`** (`#000000` on `#ff8822`), Inverted White **`21.00:1`** (`#000000` on `#ffffff`), Copper Cyan **`15.49:1`**, Disk Green **`16.82:1`**, Guru Red **`6.53:1`** (`#ffffff` on `#b81414`).
- **Light Mode (`:root` — Technical Sheet `#f4f7fb` Canvas / `#ffffff` Window / `#e9f0f8` Tray / `#e3ecf6` Recess / `#d8e5f4` Active)**:
  - `--amg-ink` (`#000000`): **`19.55:1`** on `#f4f7fb`, **`21.00:1`** on `#ffffff`, **`18.43:1`** on `#e9f0f8`, **`17.64:1`** on `#e3ecf6`, **`16.37:1`** on `#d8e5f4`.
  - `--amg-ink-sub` (`#1c2838`): **`14.12:1`** on `#f4f7fb`, **`11.82:1`** on `#d8e5f4`.
  - `--amg-ink-muted` (`#384b63`): **`8.51:1`** on `#f4f7fb`, **`7.12:1`** on `#d8e5f4`.
  - Active Amiga Blue Titlebar (`#ffffff` `--amg-chrome-ink` on `#0055aa` `--amg-chrome-bg`): **`7.29:1`** (AAA).
  - Calibrated `-text` hues on `#f4f7fb` / `#d8e5f4` (worst-case soft badge over `#d8e5f4`):
    - Deep Amiga Blue `#004488`: **`8.95:1`** on `#f4f7fb` / **`7.49:1`** on `#d8e5f4` (soft badge: **`6.45:1`**).
    - Deep Kiln Orange `#8f3800`: **`6.98:1`** on `#f4f7fb` / **`5.85:1`** on `#d8e5f4` (soft badge: **`5.21:1`**).
    - Deep Register Cyan `#004e68`: **`8.36:1`** on `#f4f7fb` / **`7.00:1`** on `#d8e5f4` (soft badge: **`6.20:1`**).
    - Write-Enable Green `#145c31`: **`7.50:1`** on `#f4f7fb` / **`6.28:1`** on `#d8e5f4` (soft badge: **`5.61:1`**).
    - Guru Crimson `#9c1414`: **`7.75:1`** on `#f4f7fb` / **`6.49:1`** on `#d8e5f4` (soft badge: **`5.70:1`**).
  - Solid Sheet Buttons (`#ffffff` on `--amg-*-fill`): Amiga Blue **`7.29:1`**, Workbench Orange AA **`5.23:1`** (`#ffffff` on `#b84a00`), Cyan **`7.29:1`**, Green **`6.65:1`**, Guru Red **`6.53:1`**.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** dilute Amiga Workbench 1.3's unmistakable 4-color discipline (`#0055aa` / `#004488` Blue, `#ffffff` White, `#000000` Black, `#ff8822` / `#b84a00` Orange) into generic teal/purple SaaS gradients or muddy gray Win95 bevels.
2. **DO NOT** round Intuition windows (`rounded-xl`, `rounded-2xl`), apply glassmorphic `backdrop-blur`, or soften hard pixel shadows (`--amg-shadow-hard`) into blurry ambient drops — Workbench 1.3 is strictly `0px` orthogonal raster geometry.
3. **DO NOT** place raw `#ff8822` orange text directly onto white light-mode windows (`2.4:1` failure) or onto `#0055aa` blue (`3.6:1` failure) — always route readable labels through `--amg-orange-text` and solid buttons through `--amg-orange-fill` + `--amg-on-orange`.
4. **DO NOT** omit the iconic top-right overlapping front/back depth-arrangement gadgets or split horizontal titlebar rails when rendering primary `<AmgWindow>` frames; those two elements are what immediately distinguish Amiga Workbench from Mac OS and Windows.
5. **DO NOT** hardcode dark or light polarity hex literals inside React scene files (`primitives.tsx` or `examples/*.tsx`); consume only `var(--amg-*)` CSS custom properties.
6. **DO NOT** allow `880 KB` directory tables, `rwed` protection grids, or `1.DF0:>` Shell commands to overflow `390px` viewports — always combine `overflow-x-hidden` on `.amg-root`, `min-w-0` on grid/flex parents, and `overflow-x-auto` around wide monospace surfaces.
7. **DO NOT** use bouncy spring curves or ignore `prefers-reduced-motion` on blinking AmigaDOS block carets, floppy-seek indicators, or Guru Meditation warning frames.
