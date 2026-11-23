# Amiga Workbench 1.3 — AI Coding Skill (`amiga-workbench-13`)

Use this skill to design **1985 4-color multitasking desktops, Intuition window interfaces, floppy disk drawer managers, AmigaDOS CLI shells, and crisp retro-computing dashboards** rooted in the classic Amiga Workbench 1.3 palette: Amiga Blue (`#0055aa` / `#004488`), crisp white (`#ffffff`), deep black (`#000000`), and vivid Workbench Orange (`#ff8822` Dark / `#b84a00` Light AA).

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, inks, Intuition chrome, and 4-color Workbench highlights resolve through `.dark` (Amiga Blue Desktop — default) and `:root` (Crisp Technical Sheet Light), plus live accent classes (`.amg-accent-orange`, `.amg-accent-blue`):

| Token                 | `.dark` (Amiga Blue)     | `:root` (Light Sheet)    | Role                                                      |
| :-------------------- | :----------------------- | :----------------------- | :-------------------------------------------------------- |
| `--amg-bg`            | `#004488`                | `#f4f7fb`                | Primary Workbench desktop canvas (`.amg-root`)            |
| `--amg-bg-deep`       | `#00234a`                | `#e3ecf6`                | Recessed AmigaDOS CLI wells & inputs (`.amg-recess`)      |
| `--amg-bg-card`       | `#00366e`                | `#ffffff`                | Framed `0px` `.amg-window` interior                       |
| `--amg-bg-surface`    | `#002d5c`                | `#e9f0f8`                | Secondary `.amg-tray` inspector & tab tracks              |
| `--amg-bg-active`     | `#001f42`                | `#d8e5f4`                | Selected drawer row & focused file table band             |
| `--amg-ink`           | `#ffffff`                | `#000000`                | Primary headlines, file names & Topaz buffer copy         |
| `--amg-ink-sub`       | `#e3efff`                | `#1c2838`                | Secondary prose, drawer annotations & preference hints    |
| `--amg-ink-muted`     | `#bfd9ff`                | `#384b63`                | AA-calibrated sector metadata & timestamps (`>= 6.67:1`)  |
| `--amg-border`        | `#6ea8e5`                | `#8fa6c2`                | Interior table grids & tray dividers                      |
| `--amg-border-strong` | `#ffffff`                | `#000000`                | Crisp `2px` outer Intuition window frames & gadget rims   |
| `--amg-chrome-bg`     | `#ffffff`                | `#0055aa`                | Active window titlebar & screen-bar background            |
| `--amg-chrome-ink`    | `#000000`                | `#ffffff`                | High-contrast titlebar text & depth-gadget strokes        |
| `--amg-blue`          | `#0055aa`                | `#0055aa`                | Iconic 1985 Amiga Blue desktop stripe & brand swatch      |
| `--amg-blue-text`     | `#b8dcff`                | `#004488`                | AA Amiga Blue readable text & directory labels            |
| `--amg-orange`        | `#ff8822`                | `#b84a00`                | Vivid Workbench Orange active gadget & focus ring         |
| `--amg-orange-text`   | `#ffba70`                | `#8f3800`                | AA Workbench Orange readable labels & soft badges         |
| `--amg-orange-fill`   | `#ff8822`                | `#b84a00`                | Solid Workbench Orange CTA fill (`--amg-on-orange` ink)   |
| `--amg-red-text`      | `#ffc4c4`                | `#9c1414`                | AA Guru Meditation alert & form validation messages       |
| `--amg-accent-fill`   | `var(--amg-orange-fill)` | `var(--amg-orange-fill)` | Live-switchable CTA & active tab fill (`--amg-on-accent`) |
| `--amg-radius-window` | `0px`                    | `0px`                    | Strict orthogonal raster window corners                   |
| `--amg-dur-snap`      | `60ms`                   | `60ms`                   | Instant hardware Blitter snap (`--amg-ease-raster`)       |

Typography: `--amg-font-display` (`Silkscreen` + `IBM Plex Mono` + CJK), `--amg-font-ui` (`IBM Plex Sans` + CJK), `--amg-font-mono` (`IBM Plex Mono` + CJK, `tabular-nums`). Utilities: `.amg-root`, `.amg-window`, `.amg-tray`, `.amg-recess`, `.amg-title-rails`, `.amg-display`, `.amg-mono`, `.amg-transition`, `.amg-caret-step`, `.amg-disk-seek`, `.amg-guru-flash`.

---

## 2. Core Primitives & 7-State Rules (`primitives.tsx`)

Exported primitives: `<AmgDiskMark>`, `<AmgIcon>`, `<AmgLoader>`, `<AmgButton>`, `<AmgBadge>`, `<AmgInput>`, `<AmgToggle>`, `<AmgTabs>`, `<AmgAccentPicker>`, `<AmgScreenBar>`, `<AmgWindow>`, `<AmgFloppyTile>`.

1. **Intuition Window Anatomy**: Always mount primary panes inside `<AmgWindow>` with its top-left square close gadget, split horizontal rails (`.amg-title-rails`), and top-right dual overlapping front/back depth-arrangement gadgets.
2. **Focus-Visible**: Every interactive button, input, toggle, and floppy tile uses `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--amg-accent)]`.
3. **Disabled / Loading / Error**: `<AmgButton>` applies `opacity-45` when disabled and `aria-busy` + stepped `<AmgLoader>` when seeking disk sectors; `<AmgInput error="..." />` marks `aria-invalid` and prints `role="alert"` in `--amg-red-text`.

---

## 3. Do / Don't Guardrails

```tsx
// DO: Pair .amg-root with <AmgWindow> and semantic --amg-* tokens across Light & Dark
<div className="amg-root amg-accent-orange min-h-full w-full overflow-x-hidden">
  <AmgWindow title="DF0:CopperBench1.3" active>
    <AmgButton variant="accent">Execute Startup-Sequence</AmgButton>
  </AmgWindow>
</div>

// DON'T: Put raw #ff8822 bright orange text on white light-mode paper or blur the window frame
<div className="rounded-2xl bg-white backdrop-blur-md">
  <span className="text-[#ff8822]">Low-contrast orange text on white paper</span>
</div>
```

---

## 4. Integration Checklist

- Wrap every page root in `.amg-root` + `.amg-accent-orange` (or `.amg-accent-blue`) with `min-h-full w-full overflow-x-hidden`.
- Load `Silkscreen`, `IBM Plex Mono`, `IBM Plex Sans`, and `Noto Sans SC` via `brand.json` `fontImportUrls`.
- Keep all directory sector tables and AmigaDOS Shell buffers wrapped in `overflow-x-auto` inside `min-w-0` columns so `390px` viewports stay completely overflow-free.
