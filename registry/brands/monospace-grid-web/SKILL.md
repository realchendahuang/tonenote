# Monospace Grid Web — AI Coding Skill (`monospace-grid-web`)

Use this skill to build **strict `1ch × 1lh` character-grid websites, RFC specification ledgers, plain-text technical monographs, and Unicode box-framed tools** inspired by **`owickstrom/the-monospace-web` (`MIT`)** and **`Gioni06/terminal.css` (`MIT`)** under the clean-room identity **Monogrid Almanac** (等宽格志).

---

## 1. Verified Token Quick Reference (`tokens.css`)

All character-grid containers, bracket buttons, and plain-text tables adapt cleanly across `:root` (Drafting Paper Light — Default) and `.dark` (Matte Graphite Sheet):

| Token                 | `:root` (Drafting Paper) | `.dark` (Matte Graphite) | Role                                   |
| :-------------------- | :----------------------- | :----------------------- | :------------------------------------- |
| `--mgw-bg`            | `#ffffff`                | `#0e0f0e`                | Primary plain-text canvas              |
| `--mgw-bg-surface`    | `#f5f5f2`                | `#161816`                | Table headers, spec strips, sidebars   |
| `--mgw-bg-elevated`   | `#ffffff`                | `#1c1e1c`                | Box-framed panels (`.mgw-box`)         |
| `--mgw-bg-sunken`     | `#ecece7`                | `#090a09`                | Inputs, ASCII diagram wells            |
| `--mgw-ink`           | `#111111`                | `#ededeb`                | Primary headings, prose, solid buttons |
| `--mgw-ink-secondary` | `#343430`                | `#c4c4be`                | Monograph copy & metadata values       |
| `--mgw-ink-muted`     | `#575751`                | `#989890`                | Footnote numbers, timestamps, captions |
| `--mgw-on-ink`        | `#ffffff`                | `#0e0f0e`                | Text on inverted `--mgw-ink` controls  |
| `--mgw-link`          | `#0044aa`                | `#82bfff`                | Hypertext references & active anchors  |
| `--mgw-ok`            | `#165c32`                | `#72e09d`                | Ratified status & valid checks         |
| `--mgw-warn`          | `#7d4700`                | `#f2be6b`                | Draft warnings & review labels         |
| `--mgw-err`           | `#992416`                | `#ff9485`                | `[ERROR]` alert ink & invalid borders  |
| `--mgw-border`        | `#111111`                | `#d8d8d2`                | Crisp 2px box rules & button borders   |
| `--mgw-lh`            | `1.5rem`                 | `1.5rem`                 | Exact baseline line-height grid unit   |
| `--mgw-radius`        | `0px`                    | `0px`                    | Strict zero rounded corners            |

Typography: `--mgw-font-mono` (`JetBrains Mono`, `IBM Plex Mono` + CJK fallbacks). Utilities: `.mgw-root`, `.mgw-grid-debug`, `.mgw-box`, `.mgw-box-double`, `.mgw-btn`, `.mgw-btn-solid`, `.mgw-cursor-blink`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<MgwMonogram>`, `<MgwIcon>`, `<MgwBox>`, `<MgwButton>`, `<MgwInput>`, `<MgwTag>`, `<MgwAsciiMeter>`, `<MgwTabs>`, `<MgwToggle>`.

1. **Zero Radius & Hard Inversion**: Every `<MgwButton>` renders bracketed text (`[ LABEL ]`) at `0px` radius and flips instantaneously (`60ms steps(2)`) to inverted ink on hover.
2. **Live `1ch × 1lh` Grid Overlay**: Toggle `.mgw-grid-debug` on any section or root wrapper to visualize exact character-cell alignment.
3. **Focus-Visible**: Every interactive control uses `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mgw-focus)]`.
4. **Error & Empty**: `<MgwInput error="..." />` sets `aria-invalid`, borders in `--mgw-err`, and displays a `[ERROR]` `role="alert"` banner. Filter tables always offer a `[ RESET ]` action when empty.

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Use strict 0px MgwBox + bracketed MgwButton + overflow-x-auto ASCII/tables
<MgwBox borderStyle="unicode" title="SPECIFICATION 01">
  <MgwButton variant="solid">RATIFY RFC</MgwButton>
</MgwBox>

// DON'T: Add rounded pills, drop shadows, or proportional sans-serif cards
<div className="rounded-xl shadow-md font-sans bg-white">
  <button className="rounded-full bg-indigo-600 text-white">Submit</button>
</div>
```

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every scene root in `<div className="mgw-root min-h-full w-full overflow-x-hidden">`.
- Load `JetBrains Mono`, `IBM Plex Mono`, and `Noto Sans SC` via `brand.json` `fontImportUrls`.
- Wrap all `<pre>` ASCII schematics and `<table>` RFC ledgers in `overflow-x-auto` with `min-w-0` on grid/flex parents for clean `390px` rendering.
- Keep `border-radius: 0px`, zero gradients, and zero drop shadows across both Light and Dark modes.
