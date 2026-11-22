# DESIGN.md — Retro Terminal / Phosphor CRT TUI (`retro-terminal`)

> Clean-room aesthetic movement system inspired by **DEC VT220 / IBM 3270 phosphor CRT terminals**, **POSIX `tmux` / `htop` / curses TUI layouts**, and **dot-matrix greenbar fanfold paper terminals** — crafted for crisp bilingual (`zh` / `en`) readability at every viewport width.

---

## 1. Character-Cell TUI Philosophy

An authentic Text-Based User Interface (TUI) treats the entire screen as a disciplined **fixed-width character grid**. Rather than relying on rounded cards, elevation shadows, or photographic backdrops, structure emerges from **Unicode box-drawing frames**, **monospace alignment**, and **ANSI reverse-video selection blocks**.

### Core Structural Rules
1. **Strict `0px` Corners Everywhere**: Panes, buttons (`[ RUN ]`), status tags (`[INFO]`), progress bars (`[████████░░]`), and inputs never use rounded corners.
2. **Monospace Everywhere (`--tui-font-mono`)**: Headings, labels, tables, logs, timestamps, and interactive commands share `"JetBrains Mono", "IBM Plex Mono", "Noto Sans SC", monospace` with `font-variant-numeric: tabular-nums` so every column aligns vertically down to the pixel.
3. **Unicode Box-Drawing Frames**: Single-line (`┌─┐│└─┘`) panes frame secondary panels and telemetry blocks; double-line (`╔═╗║╚═╝`) frames elevate modal prompts, active REPL focus, and system mastheads.
4. **ANSI SGR 7 Reverse-Video States**: Active tabs, selected process rows, focused footer keys (`[F1]`), and primary commands flip instantly to solid `--tui-accent` fill with `--tui-accent-ink` foreground (`0ms` snap).

---

## 2. Live Phosphor CRT Modes + Retro Paper-Terminal Light Mode

Most terminal themes collapse in Light Mode. `retro-terminal` solves both polarities with historical authenticity:

- **Dark Mode (Default — Phosphor CRT Chassis)**: Deep cathode-tube dark chassis (`#070a08` / `#0c120e`) supporting three live-switchable phosphor emulsions:
  - **P31 Phosphor Green (`.tui-phosphor-green`)**: Accent `#33ff66`, Primary Ink `#cffad8`, Muted `#659e75`, Glow `0 0 8px rgba(51, 255, 102, 0.28)`.
  - **P3 Phosphor Amber (`.tui-phosphor-amber`)**: Chassis `#0b0804`, Accent `#ffb000`, Primary Ink `#ffe7ad`, Muted `#b0893d`.
  - **VT Phosphor Cyan (`.tui-phosphor-cyan`)**: Chassis `#050a0d`, Accent `#38e8ff`, Primary Ink `#d4f8ff`, Muted `#5da3b5`.
- **Light Mode (Retro Paper-Terminal / Dot-Matrix Fanfold)**: Classic greenbar continuous tractor-feed printout (`#f3f2ea` paper + `#e7ebe1` alternating row bands) paired with dark ribbon ink (`#112217`, `>14:1` contrast) and calibrated terminal ribbon accents (`#0b7a3b` emerald, `#9a4d00` sepia-amber, `#036985` cyan blueprint — all `>5.0:1` WCAG AA!).

| Role | Dark CRT (P31 Green) | Dark CRT (P3 Amber) | Dark CRT (VT Cyan) | Light Fanfold Paper |
| :--- | :--- | :--- | :--- | :--- |
| `--tui-bg` | `#070a08` | `#0b0804` | `#050a0d` | `#f3f2ea` |
| `--tui-bg-alt` | `#0c120e` | `#140f07` | `#0a141a` | `#e7ebe1` |
| `--tui-ink` | `#cffad8` | `#ffe7ad` | `#d4f8ff` | `#112217` |
| `--tui-ink-muted` | `#659e75` | `#b0893d` | `#5da3b5` | `#496051` |
| `--tui-accent` | `#33ff66` | `#ffb000` | `#38e8ff` | `#0b7a3b` |
| `--tui-accent-ink` | `#070a08` | `#0b0804` | `#050a0d` | `#faf9f3` |

### Tasteful Scanline Restraint
- `.tui-scanlines` is **toggleable** and rendered with subtle `3px` raster spacing at gentle `0.55` opacity (`pointer-events: none`) so characters remain razor-sharp with zero bloom blur or eye fatigue.

---

## 3. Character-Cell Telemetry, Icons & Mobile Overflow Safety

- **Icons & Glyphs**: Pair Unicode status markers (`■`, `▶`, `◉`, `░`, `▓`, `┌─┐`) with `lucide-react` calibrated to `1.75px` square-cap mono strokes (`.tui-icon-mono`).
- **ASCII Meters & Sparklines**: Build progress meters with block fills (`[████████░░░░] 67%`) and sparklines with eight-level Unicode bar characters (`▁▂▃▄▅▆▇█`).
- **Mobile `390px` Zero-Overflow Guarantee**: Never let rigid 80-column ASCII banners or wide `htop` tables push the document wider than `390px`. Always wrap ASCII art and data tables in `overflow-x-auto max-w-full` containers and use responsive CSS borders paired with Unicode corner headers (`┌─[ TITLE ]─`) for fluid panes.

---

## 4. Discrete `steps()` Motion Discipline

| Token | Value | Terminal Role |
| :--- | :--- | :--- |
| `--tui-dur-snap` | `0ms` | Instant ANSI reverse-video highlight on row select, button focus, or tab switch |
| `--tui-dur-tick` | `120ms` | Discrete Braille/pipe spinner cadence (`⠋⠙⠹⠸⠼⠴⠦⠧` / `| / - \`) |
| `--tui-dur-blink` | `1060ms steps(1, end)` | Authentic VT220 hardware block cursor blink (`█`) |
| `--tui-dur-type` | `1200ms steps(18, end)` | Stepped typewriter command/log reveal with zero interpolation blur |

- All animations collapse cleanly under `prefers-reduced-motion: reduce`.

---

## 5. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** drown text in heavy neon `text-shadow` bloom or thick opaque scanlines that destroy contrast and make 12px monospace unreadable.
- **DO NOT** fake "hacker green" with neon `#00ff00` on pure `#000000` for body paragraphs — use calibrated phosphor primary ink (`#cffad8` / `#ffe7ad` / `#d4f8ff`) for body prose and reserve saturated phosphor (`#33ff66` / `#ffb000` / `#38e8ff`) for accents, prompts, and active blocks.
- **DO NOT** mix rounded pill badges, soft drop shadows, or elastic CSS springs into a TUI layout.
- **DO NOT** let uncontained `<pre>` ASCII art cause horizontal page overflow on narrow (`390px`) mobile screens.
