# DESIGN.md — MS-DOS Turbo TUI (`msdos-pascal`)

> Clean-room text-mode aesthetic movement rooted in **Borland Turbo Pascal IDEs, Norton Commander dual-pane file managers, Turbo Vision cyan dialogs, and IBM dot-matrix fanfold printouts** — built for bilingual (`zh` / `en`) developer workbenches, command consoles, and nostalgic retro-computing interfaces under the clean-room entity **TurboBox 5.5**.

---

## 1. Aesthetic Doctrine: 80×25 VGA Text-Mode Clarity

MS-DOS Turbo TUI treats the viewport as a disciplined **16-color VGA character-cell buffer** where every pixel belongs to a crisp monospace grid. Hierarchy is never created with translucent glass blurs, drop-shadow softness, or pill badges; instead, authority comes from **unmistakable cobalt blue (`#0000aa`)**, **double-line ASCII box frames (`border-style: double`)**, **cyan modal overlays (`#00aaaa`)**, **red-accelerator silver menu bars (`#b8b8b8` + `#aa0000`)**, and **hard `8px 8px 0` black character-cell drop shadows**.

### Non-Negotiable Text-Mode Laws

1. **Unmistakable Cobalt Canvas & Cyan Dialog Layering**: The primary editor and dual-pane workspace live on deep VGA cobalt (`#0000aa` / `#000088`). Modal alerts, license registration boxes, and F1 reference overlays lift strictly onto solid cyan (`#00aaaa`) with black ink (`#000000`) and a hard `8px 8px 0 #000000` shadow representing offset character cells.
2. **Double-Line Box Frames & Strict `0px` Geometry**: Windows, code editors, and file panes use `border-style: double; border-width: 4px;` (`.dos-frame-double`) to evoke Code Page 437 box-drawing glyphs (`╔═══╗`). Every control, input, tab, and badge holds strict `0px` corners (`--dos-radius: 0px`).
3. **Top Red-Accelerator Menu Bar & Bottom F1–F10 Strip**: Every application shell opens with a `#b8b8b8` top menu bar highlighting single-key mnemonics in `#aa0000` (`F`ile · `E`dit · `S`earch · `R`un · `C`ompile · `O`ptions · `H`elp) and closes with a grounded function-key legend (`F1 Help · F2 Save · F3 Open · F9 Run · F10 Menu`).
4. **Authentic Light Mode — IBM Dot-Matrix Fanfold Paper**: Rather than inverting cobalt arbitrarily, Light Mode (`:root`) shifts to vintage continuous-feed dot-matrix printout paper (`#f2f4f0`) with subtle green-bar tractor bands (`--dos-fanfold-stripe`) and crisp cobalt ribbon ink (`#000088`).

---

## 2. Dual-Mode Color Architecture (VGA Cobalt CRT × Fanfold Printout)

Every color pairing is audited to sustain **>= 4.5:1 WCAG AA contrast** across dark cobalt CRT screens and bright fanfold paper sheets.

| Token                 | `.dark` (VGA Cobalt — Default) | `:root` (Fanfold Paper)       | Text-Mode Role                                  |
| :-------------------- | :----------------------------- | :---------------------------- | :---------------------------------------------- |
| `--dos-bg`            | `#0000aa` (DOS Cobalt Blue)    | `#f2f4f0` (IBM Fanfold Paper) | Root desktop canvas & alternating bar ground    |
| `--dos-bg-surface`    | `#000088` (Deep Cobalt Pane)   | `#eaeee6` (Fanfold Card)      | Double-framed editor & commander panes          |
| `--dos-bg-deep`       | `#000075` (Midnight Well)      | `#e3e8de` (Green-Bar Band)    | Sunken watch console & log output wells         |
| `--dos-bg-dialog`     | `#00aaaa` (Turbo Cyan)         | `#d8e7e7` (Archival Teal)     | Floating modal dialog overlays                  |
| `--dos-bg-menubar`    | `#b8b8b8` (VGA Silver)         | `#d6dad2` (Perforated Strip)  | Top command menu bar & F-key legend             |
| `--dos-ink`           | `#ffffff` (VGA Bright White)   | `#000088` (Cobalt Ribbon Ink) | Primary editor text & file names (> 9.4:1)      |
| `--dos-ink-muted`     | `#abc6ff` (Ice Cobalt)         | `#3c4878` (Slate Cobalt)      | Line numbers, timestamps, byte totals (> 5.5:1) |
| `--dos-ink-on-dialog` | `#000000` (Jet Black)          | `#00212b` (Deep Teal Ink)     | Dialog copy & checkbox labels (> 7.9:1)         |
| `--dos-hotkey`        | `#aa0000` (Accelerator Red)    | `#aa0000` (Ribbon Red)        | Single-letter keyboard shortcut cues            |
| `--dos-yellow-ink`    | `#ffff55` (Bright VGA Yellow)  | `#705000` (Archival Ochre)    | Active Pascal syntax keywords & cursor accent   |
| `--dos-green-fill`    | `#00aa00` (DOS Command Green)  | `#000088` (Cobalt Fill)       | Primary `[ OK ]` / `[ Run ]` button fill        |
| `--dos-error-bg`      | `#aa0000` (Alert Crimson)      | `#aa0000` (Alert Crimson)     | Validation error banner with `--dos-on-error`   |

---

## 3. Monospace Character-Grid Typography

- **Primary Grid Font (`--dos-font-mono` / `--dos-font-ui`)**: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, "PingFang SC", "Noto Sans SC", monospace` with `font-variant-numeric: tabular-nums`.
- Tabular alignment guarantees that dual-pane file columns (`FILENAME.PAS`, byte size, `11-23-92`), memory telemetry (`612K FREE`), line numbers (`001`–`024`), and function-key slots line up like an authentic 80-column text buffer while keeping Simplified Chinese crisp and readable.

---

## 4. `2.0px` Character-Grid Iconography & ASCII Controls

- **Icon Calibration (`DosIcon`)**: `lucide-react` strokes standardized at `2.0px` (`14px` menu bar, `16px` file panes, `18px` window bars) to match the solid visual weight of `4px double` borders.
- **ASCII Interactive Controls**: Checkboxes render literal `[X]` / `[ ]` brackets (`DosCheckbox`), radios render `(•)` / `( )` (`DosRadioGroup`), and progress meters draw solid `▓` / `░` character cells (`DosProgressBar`).

---

## 5. Stepped VGA Motion & Anti-Slop Redlines

| Token             | Value                 | Purpose                                                 |
| :---------------- | :-------------------- | :------------------------------------------------------ |
| `--dos-dur-snap`  | `60ms steps(2, end)`  | Instant menu selection highlight & directory row switch |
| `--dos-dur-blink` | `530ms steps(2, end)` | Authentic hardware VGA block cursor blink (`█`)         |
| `--dos-dur-sweep` | `900ms steps(4, end)` | Compilation stripe progress sweep in dialog modals      |

- **Anti-Slop Redlines**: Never use `rounded-md` or `rounded-full` corners, never substitute soft translucent drop shadows for hard `8px 8px 0` shadows, never place bright `#ffff55` text directly onto `#f2f4f0` fanfold paper (always resolve syntax highlights through `--dos-yellow-ink`), and always add `min-w-0` + `overflow-x-hidden` so `390px` screens never break horizontal bounds.
