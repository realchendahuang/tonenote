# Retro Terminal / Phosphor CRT TUI — AI Coding Skill (`retro-terminal`)

Use this skill when building authentic **Character-Cell Terminal UIs (TUI)**: `0px` corners, Unicode box-drawing borders (`┌─┐│└─┘`, `╔═╗`), monospace-everywhere alignment, live-switchable **P31 Green / P3 Amber / VT Cyan** phosphor modes, optional subtle CRT scanlines, and a crisp **Retro Paper-Terminal (Greenbar Fanfold)** Light Mode.

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Character-cell grid laws, P31/P3/VT Dark CRT + Fanfold Light Paper color tokens, ANSI SGR 7 reverse-video states, mobile `390px` ASCII overflow safety, and discrete `steps()` motion rules.
2. `tokens.css` — Scoped `--tui-*` tokens (`:root` fanfold paper + `.dark` CRT chassis + `.tui-phosphor-{green,amber,cyan}` overrides), `.tui-scanlines`, `.tui-reverse`, `.tui-cursor-blink`, and prefixed `@keyframes tui-*`.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Phosphor switcher, CRT scanline toggle, Unicode boxes, ASCII meters/spinners, `steps()` motion lab | `primitives.tsx` | `<TuiShell>`, `<TuiPhosphorToolbar>`, `<TuiBox variant="single\|double">`, `<TuiButton>`, `<TuiProgressBar>`, `<TuiSpinner>`, `<TuiTag>`, `<TuiAsciiGlyph>`, `steps()` Motion Lab |
| CLI / systems toolkit landing page | `examples/landing.tsx` | Responsive `overflow-x-auto` ASCII banner, live interactive prompt (`help`, `status`, `ls`, `theme`, `scanlines`, `clear`), copyable install snippet tabs |
| `tmux` / `htop` multi-pane dashboard & process telemetry | `examples/workspace.tsx` | `tmux` header bar, CPU/MEM/GPU ASCII meters & live sparklines, sortable/selectable process table, interactive `[F1] HELP [F2] THEME [Q] RESET` footer |
| Terminal log stream & Agent REPL session | `examples/content-or-chat.tsx` | Filterable `[INFO] [WARN] [ERR] [OK]` severity log stream with expandable payload frames + interactive Agent REPL prompt |
| SSH key handshake, `[Y/n]` prompt, `.tuirc` settings | `examples/auth-and-settings.tsx` | Interactive `[Y/n]` SSH fingerprint challenge, phosphor/cursor/scanline toggles, live-generated `config.toml` readout |

---

## Step 3: Non-Negotiable Retro Terminal Execution Rules

1. **Zero Radius & Monospace Everywhere**: Keep `border-radius: 0px` across every box, button, badge, and input, and set all copy in `--tui-font-mono` with `tabular-nums`.
2. **Support All 3 Phosphors + Fanfold Light Mode**: Wrap views in `<TuiShell phosphor={...} scanlines={...}>` so P31 Green (`#33ff66`), P3 Amber (`#ffb000`), VT Cyan (`#38e8ff`), and Light Fanfold Paper (`#f3f2ea` + `#112217`) all hold AA+ contrast.
3. **Protect Mobile `390px` Zero Overflow**: Always place wide `<pre>` ASCII art, code lines, and `htop` tables inside `overflow-x-auto max-w-full` containers.
4. **Reverse-Video & Discrete `steps()` Only**: Highlight active controls with solid `--tui-accent` / `--tui-accent-ink` inversion (`0ms` snap) and animate cursors/spinners strictly via `steps()`, never CSS springs.
5. **Tasteful Scanlines**: Keep scanlines subtle and user-toggleable (`opacity: 0.55`, `pointer-events: none`) so dense monospace text remains effortless to read.
