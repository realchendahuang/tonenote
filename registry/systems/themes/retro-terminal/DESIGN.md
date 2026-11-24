# DESIGN.md — Retro Terminal / Phosphor CRT TUI (`retro-terminal`)

> Clean-room aesthetic movement system inspired by **DEC VT220 / IBM 3270 phosphor CRT terminals**, **POSIX `tmux` / `htop` / curses TUI layouts**, and **dot-matrix greenbar fanfold paper terminals** — crafted for razor-sharp bilingual (`zh` / `en`) readability across desktop consoles and `390px` mobile screens.

---

## 1. Philosophy & Visual Thesis: Character-Cell TUI Architecture

An authentic Text-Based User Interface (TUI) treats the entire viewport as a disciplined **fixed-width character grid**. Instead of relying on rounded cards, soft elevation shadows, or glassmorphism blurs, spatial hierarchy emerges solely from **Unicode box-drawing frames**, **strict monospace alignment**, and **ANSI SGR 7 reverse-video selection blocks**.

### Non-Negotiable Character-Cell Laws

1. **Strict `0px` Corners Everywhere (`--tui-radius: 0px`, `--tui-shadow: none`)**: Panes, buttons (`[ RUN ]`), status tags (`[INFO]`), progress meters (`[████████░░]`), scroll regions, and text prompts NEVER use rounded corners or drop shadows.
2. **Monospace Everywhere (`--tui-font-mono`)**: Headings, navigation bars, tables, logs, timestamps, and interactive commands share `"JetBrains Mono", "IBM Plex Mono", "Noto Sans SC", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace` with `font-variant-numeric: tabular-nums` (`.tui-root`) so columns lock vertically down to the pixel.
3. **Unicode Box-Drawing Frames**: Single-line (`┌─┐│└─┘`) panes frame secondary panels and telemetry tiles; double-line (`╔═╗║╚═╝`) frames elevate modal SSH prompts, active REPL focus, and system mastheads.
4. **ANSI SGR 7 Reverse-Video States (`.tui-reverse`)**: Active tabs, selected `htop` rows, focused `[F1]`–`[Q]` footer keys, and primary commands flip atomically (`0ms` snap) to solid `--tui-accent` fill with `--tui-accent-ink` foreground.

---

## 2. Color & Surface Hierarchy: Three Phosphor CRTs + Greenbar Fanfold Light Mode

Most terminal themes collapse in Light Mode. `retro-terminal` solves both polarities with hardware authenticity — **three live-switchable Phosphor CRT emulsions in `.dark`** paired with a **Dot-Matrix Greenbar Fanfold Paper Light Mode (`:root`)**:

| Token (`tokens.css`)   | Dark P31 Green (`.dark` / `.tui-phosphor-green`) | Dark P3 Amber (`.dark .tui-phosphor-amber`) | Dark VT Cyan (`.dark .tui-phosphor-cyan`) | Light Fanfold (`:root` Default Green) | Terminal Role                                                        |
| :--------------------- | :----------------------------------------------- | :------------------------------------------ | :---------------------------------------- | :------------------------------------ | :------------------------------------------------------------------- |
| `--tui-bg`             | `#070a08`                                        | `#0b0804`                                   | `#050a0d`                                 | `#f3f2ea`                             | Root CRT phosphor chassis / continuous tractor-feed paper            |
| `--tui-bg-alt`         | `#0c120e`                                        | `#140f07`                                   | `#0a141a`                                 | `#e7ebe1`                             | Alternating greenbar zebra band (`.tui-zebra-row`)                   |
| `--tui-bg-panel`       | `#090e0b`                                        | `#0f0b05`                                   | `#081015`                                 | `#faf9f3`                             | Inner Unicode box-drawn pane interior                                |
| `--tui-bg-header`      | `#101a14`                                        | `#1c1409`                                   | `#0d1c24`                                 | `#dfe5d9`                             | Top tmux status bar & pane title strip                               |
| `--tui-ink`            | `#cffad8`                                        | `#ffe7ad`                                   | `#d4f8ff`                                 | `#112217`                             | Primary terminal prose, process rows, REPL output                    |
| `--tui-ink-secondary`  | `#8dcf9f`                                        | `#e2b85c`                                   | `#84d6e8`                                 | `#2a4031`                             | Secondary log descriptions, man-page body                            |
| `--tui-ink-muted`      | `#659e75`                                        | `#b0893d`                                   | `#5da3b5`                                 | `#496051`                             | Timestamps, PID metadata, inactive keycap hints                      |
| `--tui-accent`         | `#33ff66`                                        | `#ffb000`                                   | `#38e8ff`                                 | `#0b7a3b`                             | Active prompt, `.tui-reverse` fill, focused border                   |
| `--tui-accent-dim`     | `rgba(51, 255, 102, 0.14)`                       | `rgba(255, 176, 0, 0.14)`                   | `rgba(56, 232, 255, 0.14)`                | `rgba(11, 122, 59, 0.12)`             | Subtle active pane header wash & selected filter chip                |
| `--tui-accent-ink`     | `#070a08`                                        | `#0b0804`                                   | `#050a0d`                                 | `#faf9f3`                             | High-contrast reverse-video text inside `--tui-accent`               |
| `--tui-border`         | `#2c7041`                                        | `#825906`                                   | `#1e7082`                                 | `#112217`                             | Active pane perimeter & Unicode frame rules                          |
| `--tui-border-muted`   | `#1b4227`                                        | `#4a3307`                                   | `#12434f`                                 | `#8a9c8f`                             | Inactive split-pane dividers & grid rules                            |
| `--tui-ok`             | `#33ff66`                                        | `#33ff66`                                   | `#33ff66`                                 | `#0b7a3b`                             | `[OK]` service healthy status tag                                    |
| `--tui-info`           | `#38e8ff`                                        | `#38e8ff`                                   | `#38e8ff`                                 | `#036985`                             | `[INFO]` kernel & network log severity                               |
| `--tui-warn`           | `#ffb000`                                        | `#ffb000`                                   | `#ffb000`                                 | `#9a5200`                             | `[WARN]` threshold alerts & caution prompts                          |
| `--tui-err`            | `#ff5c5c`                                        | `#ff5c5c`                                   | `#ff5c5c`                                 | `#b91c1c`                             | `[ERR]` fatal fault logs & rejected SSH fingerprints                 |
| `--tui-glow`           | `0 0 8px rgba(51,255,102,0.28)`                  | `0 0 8px rgba(255,176,0,0.28)`              | `0 0 8px rgba(56,232,255,0.28)`           | `none`                                | Restrained phosphor text bloom (`.tui-glow`)                         |
| `--tui-scanline-color` | `rgba(0, 0, 0, 0.34)`                            | `rgba(0, 0, 0, 0.34)`                       | `rgba(0, 0, 0, 0.34)`                     | `rgba(17, 34, 23, 0.05)`              | Toggleable `3px` raster overlay (`.tui-scanlines` at `0.55` opacity) |

> **Light Ribbon Variants**: In Light Mode, `.tui-phosphor-amber` shifts `--tui-accent` to `#9a4d00` (with `--tui-bg-alt: #eee8da`) and `.tui-phosphor-cyan` shifts `--tui-accent` to `#036985` (with `--tui-bg-alt: #e3ecee`), preserving classic ink-ribbon print legibility across all three palettes.

---

## 3. Typography & Character-Cell Grid Discipline

- **Single Monospace Stack (`--tui-font-mono`)**: `"JetBrains Mono", "IBM Plex Mono", "Noto Sans SC", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace` — never introduce proportional sans-serif or display serif fonts into a TUI screen.
- **CJK Alignment Note**: Pairing `"Noto Sans SC"` directly after `"JetBrains Mono"` and `"IBM Plex Mono"` keeps bilingual Simplified Chinese labels crisp at `12px–14px` with clean 2:1 full-width/half-width rhythm and zero serif degradation.

| Role                          | Size / Line-Height   | Weight    | Styling & Delimiters                                                                      |
| :---------------------------- | :------------------- | :-------- | :---------------------------------------------------------------------------------------- |
| **ASCII Masthead Banner**     | `10px–13px` / `1.15` | `600–700` | Contained in `overflow-x-auto max-w-full`, accented with `.tui-glow` in Dark              |
| **Pane Title Strip**          | `12px–13px` / `1.3`  | `700`     | Bracketed uppercase (`┌─[ 01:SYS-TELEMETRY ]─`)                                           |
| **Table / REPL / Log Stream** | `12px–13px` / `1.55` | `400–500` | `tabular-nums`, alternating `.tui-zebra-row`, severity tags (`[INFO]`, `[WARN]`, `[ERR]`) |
| **Command Button & Key Hint** | `12px` / `1.2`       | `600–700` | Square brackets (`[ EXECUTE ]`, `[F1] HELP`, `[Y/n]`)                                     |
| **Status Footer Bar**         | `11px–12px` / `1.3`  | `500–600` | Fixed bottom tmux strip listing function keys & session clock                             |

---

## 4. Layout Rhythm, tmux Panes & Mobile `390px` Overflow Safety

1. **Multi-Pane `tmux` Split Architecture**: Divide desktop workspaces into crisp `1px`-bordered tiled quadrants (`1fr 1fr` or `2fr 1fr`, `8px–12px` gaps) enclosed by a top status header (`--tui-bg-header`) and bottom function-key strip (`TuiKeyHint`: `[F1] HELP` · `[F5] REFRESH` · `[Q] QUIT`).
2. **Tasteful Scanline Restraint**: `.tui-scanlines` must always remain **toggleable** (`pointer-events: none`, `3px` repeating gradient at `0.55` opacity) so prolonged reading never suffers bloom blur or contrast loss.
3. **Mobile `390px` Zero-Overflow Mandate**: Rigid 80-column `<pre>` ASCII art and wide `htop` process tables are the #1 failure mode of terminal UIs on phones. Always:
   - Wrap `<pre>` ASCII banners and multi-column tables inside `overflow-x-auto max-w-full`.
   - Apply `min-w-0` on every grid/flex pane container (`TuiBox`).
   - Build responsive box borders with CSS `1px solid var(--tui-border)` paired with Unicode corner/title decorations (`┌─[ TITLE ]─`) instead of hardcoding fixed-character ASCII horizontal bars that shatter narrow viewports.

---

## 5. Component Rules, Interactive States & Discrete `steps()` Motion

### Canonical Primitives & Square-Cap Iconography

- **Primitives**: `TuiShell`, `TuiPhosphorToolbar`, `TuiBox`, `TuiButton`, `TuiInput`, `TuiTag`, `TuiProgressBar`, `TuiSpinner`, `TuiKeyHint`, `TuiIcon`, and `TuiAsciiGlyph`.
- **Icons & Block Meters**: Combine Unicode status glyphs (`■`, `▶`, `◉`, `░`, `▓`, `▁▂▃▄▅▆▇█`) with `TuiIcon` (`lucide-react` calibrated to `1.75px` with `.tui-icon-mono` enforcing `stroke-linecap: square; stroke-linejoin: miter`). Progress bars render discrete block cells (`[████████░░░░] 67%`).

### Component State Matrix

| Component                    | Default                                                                        | Hover                                                                 | Active / Focus-Visible                                                   | Disabled / Loading / Error                                                                               |
| :--------------------------- | :----------------------------------------------------------------------------- | :-------------------------------------------------------------------- | :----------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------- |
| **`TuiButton`**              | `0px` radius, `1px` `--tui-border`, bracketed `[ LABEL ]`                      | Instant `0ms` `.tui-reverse` (`--tui-accent` bg + `--tui-accent-ink`) | Solid `.tui-reverse` + `2px` `--tui-accent` outline (`1px` offset)       | `disabled`: muted `--tui-ink-muted` + `--tui-border-muted`; `loading`: `<TuiSpinner>` Braille/pipe cycle |
| **`TuiInput` / REPL Prompt** | `--tui-bg-panel`, `1px` `--tui-border-muted`, leading `$ ` or `> `             | Border snaps to `--tui-border`                                        | Border `--tui-accent` + blinking `█` block cursor (`.tui-cursor-blink`)  | Validation error highlights border in `--tui-err` with `[ERR]` inline prefix (`role="alert"`)            |
| **`TuiBox` (Pane)**          | `--tui-bg-panel`, `1px` `--tui-border-muted`, single-line header               | —                                                                     | Focused pane lifts border to `--tui-accent` or double-line `╔═╗` framing | Empty search displays `[ NO MATCHING RECORDS — RUN :reset ]`                                             |
| **`TuiTag` (Severity)**      | `[OK]` / `[INFO]` / `[WARN]` / `[ERR]` in `--tui-ok` / `info` / `warn` / `err` | Instant reverse-video on interactive filter tags                      | Active filter flips to solid severity fill + dark/light inverse ink      | Never rounded pills — strictly `0px` bracketed blocks                                                    |

### Discrete `steps()` Motion Discipline (Zero Smooth Easing)

| Token             | Value    | Timing Function                      | Terminal Role                                                                                  |
| :---------------- | :------- | :----------------------------------- | :--------------------------------------------------------------------------------------------- |
| `--tui-dur-snap`  | `0ms`    | Instant cut                          | ANSI SGR 7 reverse-video highlight on row select, button hover, tab switch                     |
| `--tui-dur-tick`  | `120ms`  | Discrete frame tick                  | Braille (`⠋⠙⠹⠸⠼⠴⠦⠧`) & ASCII pipe (`                                                           | / - \`) spinner progression |
| `--tui-dur-blink` | `1060ms` | `--tui-ease-step` (`steps(1, end)`)  | Authentic VT220 hardware block cursor blink (`.tui-cursor-blink`)                              |
| `--tui-dur-type`  | `1200ms` | `--tui-ease-type` (`steps(18, end)`) | Stepped typewriter output (`.tui-typewriter-reveal`) & raster progress bar (`.tui-raster-bar`) |

Under `@media (prefers-reduced-motion: reduce)`, cursors freeze solid (`opacity: 1`), typewriter clip paths clear immediately, and stepped bars complete instantly.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every phosphor emulsion in Dark Mode and every ink-ribbon variant in Light Mode is calibrated to exceed **WCAG 2.1 AA (`>= 4.5:1` body & muted telemetry, `>= 10:1` primary text)**:

- **Dark CRT Mode (All Three Phosphor Emulsions)**:
  - **P31 Green (`.tui-phosphor-green`)**: `--tui-ink` (`#cffad8`) on `#070a08` = **`17.35:1`**; `--tui-ink-secondary` (`#8dcf9f`) = **`10.95:1`**; `--tui-ink-muted` (`#659e75`) = **`6.35:1`**; reverse-video `#070a08` on `#33ff66` = **`14.81:1`**.
  - **P3 Amber (`.tui-phosphor-amber`)**: `--tui-ink` (`#ffe7ad`) on `#0b0804` = **`16.45:1`**; `--tui-ink-muted` (`#b0893d`) = **`6.18:1`**; reverse-video `#0b0804` on `#ffb000` = **`10.91:1`**.
  - **VT Cyan (`.tui-phosphor-cyan`)**: `--tui-ink` (`#d4f8ff`) on `#050a0d` = **`17.69:1`**; `--tui-ink-muted` (`#5da3b5`) = **`6.98:1`**; reverse-video `#050a0d` on `#38e8ff` = **`13.41:1`**.
  - **Error Severity**: `--tui-err` (`#ff5c5c`) on `#070a08` = **`6.57:1`**.
- **Light Dot-Matrix Fanfold Mode (`:root`)**:
  - `--tui-ink` (`#112217`) on `--tui-bg` (`#f3f2ea`) = **`14.78:1`**; `--tui-ink-secondary` (`#2a4031`) = **`9.97:1`**; `--tui-ink-muted` (`#496051`) = **`6.08:1`**.
  - Ribbon Accents on `#f3f2ea`: Green `#0b7a3b` (**`4.84:1`**, reverse-video `#faf9f3` on `#0b7a3b` = **`5.16:1`**), Amber `#9a4d00` (**`5.44:1`**), Cyan `#036985` (**`5.56:1`**), Warn `#9a5200` (**`5.22:1`**), Err `#b91c1c` (**`5.76:1`**).
- **Reverse-Video Polarity Rule**: Always pair `--tui-accent` backgrounds with `--tui-accent-ink` (`#070a08` Dark / `#faf9f3` Light) — never leave light text on neon `#33ff66` / `#ffb000` / `#38e8ff` CRT fills.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** drown terminal text in heavy neon `text-shadow` bloom or thick dark scanlines that drop legibility below WCAG AA — keep `--tui-glow` subtle (`0 0 8px ... 0.28`) and `.tui-scanlines` toggleable at `0.55` opacity.
2. **DO NOT** set long-form body paragraphs in saturated `#00ff00` on pure `#000000` — use calibrated primary phosphor ink (`#cffad8` / `#ffe7ad` / `#d4f8ff`) for prose and reserve saturated `--tui-accent` for prompts, active frames, and `.tui-reverse` selections.
3. **DO NOT** mix rounded pills (`border-radius > 0px`), soft drop shadows, glass blurs, proportional sans-serif fonts, or elastic CSS springs into any TUI component.
4. **DO NOT** let uncontained `<pre>` ASCII art or wide `htop` process tables push `390px` mobile viewports into horizontal page overflow — always wrap in `overflow-x-auto max-w-full` with `min-w-0` pane containers.
5. **DO NOT** break Light Mode by rendering bright neon green `#33ff66` on white paper — Light Mode MUST switch cleanly to the calibrated greenbar fanfold ribbon palette (`#f3f2ea` / `#112217` / `#0b7a3b`).
6. **DO NOT** hardcode smooth cubic-bezier easing on cursor blinks or typewriter streams — keep terminal animations strictly on discrete `steps()`.
