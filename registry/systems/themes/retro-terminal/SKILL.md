# Retro Terminal / Phosphor CRT TUI — AI Coding Skill (`retro-terminal`)

Use this skill to build **POSIX character-cell TUIs, tmux/htop telemetry consoles, streaming log viewers, SSH handshake flows, and developer CLIs** spanning dark phosphor CRT emulsions (`P31 Green`, `P3 Amber`, `VT Cyan`) and dot-matrix greenbar fanfold light paper.

---

## 1. Verified Token Quick Reference (`tokens.css`)

| Token                                   | `.dark` (P31 Green CRT)           | `.dark .tui-phosphor-amber`       | `.dark .tui-phosphor-cyan`        | `:root` (Fanfold Paper)           | Role                             |
| :-------------------------------------- | :-------------------------------- | :-------------------------------- | :-------------------------------- | :-------------------------------- | :------------------------------- |
| `--tui-bg`                              | `#070a08`                         | `#0b0804`                         | `#050a0d`                         | `#f3f2ea`                         | Terminal chassis / fanfold paper |
| `--tui-bg-alt`                          | `#0c120e`                         | `#140f07`                         | `#0a141a`                         | `#e7ebe1`                         | Alternating zebra row band       |
| `--tui-bg-panel`                        | `#090e0b`                         | `#0f0b05`                         | `#081015`                         | `#faf9f3`                         | Boxed `.TuiBox` body surface     |
| `--tui-bg-header`                       | `#101a14`                         | `#1c1409`                         | `#0d1c24`                         | `#dfe5d9`                         | Pane title & tmux bar backdrop   |
| `--tui-ink`                             | `#cffad8`                         | `#ffe7ad`                         | `#d4f8ff`                         | `#112217`                         | Primary readable terminal ink    |
| `--tui-ink-muted`                       | `#659e75`                         | `#b0893d`                         | `#5da3b5`                         | `#496051`                         | Timestamps & secondary metadata  |
| `--tui-accent`                          | `#33ff66`                         | `#ffb000`                         | `#38e8ff`                         | `#0b7a3b`                         | Reverse-video fill & prompts     |
| `--tui-accent-ink`                      | `#070a08`                         | `#0b0804`                         | `#050a0d`                         | `#faf9f3`                         | Text over `--tui-accent` block   |
| `--tui-ok` / `--tui-warn` / `--tui-err` | `#33ff66` / `#ffb000` / `#ff5c5c` | `#33ff66` / `#ffb000` / `#ff5c5c` | `#33ff66` / `#ffb000` / `#ff5c5c` | `#0b7a3b` / `#9a5200` / `#b91c1c` | Log severity badges & alerts     |
| `--tui-radius` / `--tui-dur-snap`       | `0px` / `0ms`                     | `0px` / `0ms`                     | `0px` / `0ms`                     | `0px` / `0ms`                     | Zero corners & instant invert    |

Typography: `--tui-font-mono` (`JetBrains Mono`, `IBM Plex Mono`, `Noto Sans SC`, `tabular-nums`). Utilities: `.tui-root`, `.tui-phosphor-green` / `.tui-phosphor-amber` / `.tui-phosphor-cyan`, `.tui-scanlines`, `.tui-glow`, `.tui-reverse`, `.tui-zebra-row`, `.tui-icon-mono`, `.tui-cursor-blink`, `.tui-typewriter-reveal`, `.tui-raster-bar`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<TuiShell>`, `<TuiPhosphorToolbar>` (design-system showcase only; replace with a natural TTY/tmux session header on app screens), `<TuiIcon>`, `<TuiBox>`, `<TuiButton>`, `<TuiInput>`, `<TuiTag>`, `<TuiProgressBar>`, `<TuiSpinner>`, `<TuiAsciiGlyph>`, `<TuiKeyHint>`.

1. **Default / Hover / Active**: `<TuiButton>` snaps in `0ms` to ANSI SGR 7 reverse-video (`--tui-accent` fill + `--tui-accent-ink` text).
2. **Focus-Visible**: Every interactive button, toolbar toggle, and `<TuiInput>` uses `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--tui-accent)]`.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45`.
4. **Loading**: Pass `loading` to `<TuiButton>` (renders inline `<TuiSpinner inheritColor />` + `aria-busy`), or mount `<TuiSpinner variant="braille" | "ascii" | "blocks" />` (`120ms` discrete steps).
5. **Error**: `<TuiInput error="..." />` borders the cell in `var(--tui-err)`, sets `aria-invalid={true}`, and outputs a `role="alert"` `[ERR]` diagnostic line.
6. **Empty**: Display explicit bracketed empty feedback (e.g. `(0 matching log lines)`) inside bordered `--tui-bg` panes.

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Use Unicode box panes, calibrated phosphor ink, and validated terminal inputs
<TuiBox variant="double" active title="SSH AUTH">
  <TuiInput prefix="key>" type="password" value={pass} error={passError} />
  <TuiButton type="submit" variant="primary" loading={verifying}>[ UNLOCK ]</TuiButton>
</TuiBox>

// DON'T: Use raw neon #00ff00 body text, rounded pills, or uncontained wide <pre> blocks
<div className="rounded-full shadow-lg bg-black text-[#00ff00]">
  <pre>80-column banner without overflow-x-auto breaks 390px viewports</pre>
</div>
```

- **Do** wrap every `<pre>` ASCII banner and `htop` table in `w-full overflow-x-auto`.
- **Don't** place `<TuiPhosphorToolbar>` across the top of production CLI/monitoring screens or leak design-system meta copy into terminal logs.

---

## 4. Host Integration & Anti-Breakage Checklist

- **Few-Shot Reference Scenes**: CLI Landing (`examples/landing.tsx`), tmux Telemetry & `htop` Console (`examples/workspace.tsx`), Streaming Log Viewer (`examples/content-or-chat.tsx`), SSH Handshake & `rc` Config (`examples/auth-and-settings.tsx`), Primitives Lab (`primitives.tsx`).
- Wrap screens in `<TuiShell phosphor="green" scanlines>` so `.tui-root`, `.tui-scanlines`, and `overflow-x-hidden` stay self-contained.
- Load `JetBrains Mono`, `IBM Plex Mono`, and `Noto Sans SC` from `pack.json`, keeping `0px` border radius and `tabular-nums` alignment across every pane.
- Always validate interactive CLI prompts (`[Y/n]`, SSH passphrases) with `<TuiInput error={...} />` and `role="alert"` diagnostics before transitioning session state.
- Apply `min-w-0` on every grid child and `overflow-x-auto` on wide ASCII tables so narrow viewports never clip.
- Honor `prefers-reduced-motion: reduce` on `.tui-cursor-blink`, `.tui-typewriter-reveal`, and `.tui-raster-bar`.
