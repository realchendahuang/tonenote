# Solarized Precision — AI Coding Skill (`solarized-precision`)

Use this skill to craft **scientific computing workbenches, computational notebooks, technical documentation portals, long-form monograph readers, and optical data matrices** rooted in Ethan Schoonover's CIELAB-symmetric Solarized Light (`#fdf6e3`) and Solarized Dark (`#002b36`) palette with WCAG 2.1 AA contrast calibration.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, inks, and live optical accent channels resolve through `:root` (Light — default) and `.dark` (Dark), plus live channel classes (`.sol-accent-cyan`, `.sol-accent-blue`, `.sol-accent-violet`, `.sol-accent-orange`):

| Token                 | `:root` (Solarized Light) | `.dark` (Solarized Dark) | Role                                           |
| :-------------------- | :------------------------ | :----------------------- | :--------------------------------------------- |
| `--sol-bg`            | `#fdf6e3`                 | `#002b36`                | Primary CIELAB parchment / teal-slate canvas   |
| `--sol-bg-highlight`  | `#eee8d5`                 | `#073642`                | Secondary tray, tab track, marginalia box      |
| `--sol-bg-card`       | `#fffdf5`                 | `#052f3a`                | Precision `6px` `.sol-card` container          |
| `--sol-bg-recess`     | `#e5dec9`                 | `#00212b`                | Code chrome titlebar & recessed input well     |
| `--sol-ink`           | `#3d5259`                 | `#c0cfd0`                | Primary headlines & monograph prose            |
| `--sol-ink-sub`       | `#4b6168`                 | `#9fb0b1`                | Secondary body copy & descriptions             |
| `--sol-ink-muted`     | `#50646b`                 | `#8ca0a2`                | Line numbers, captions, footnotes (`>= 4.7:1`) |
| `--sol-border`        | `#d8d0ba`                 | `#144856`                | Card rules & tabular grid dividers             |
| `--sol-cyan-text`     | `#146e67`                 | `#3bc4b9`                | AA Cyan channel text & default highlight       |
| `--sol-blue-text`     | `#15639c`                 | `#5cb3eb`                | AA Blue channel text & function tokens         |
| `--sol-violet-text`   | `#4e52a3`                 | `#a3a7ef`                | AA Violet channel text & mathematical symbols  |
| `--sol-orange-text`   | `#a83c0f`                 | `#f28455`                | AA Orange channel text & keywords              |
| `--sol-green-text`    | `#546300`                 | `#a4bd1a`                | AA Green string literals & verified status     |
| `--sol-red-text`      | `#b32422`                 | `#f67875`                | AA Red validation alerts & errors              |
| `--sol-accent-fill`   | `var(--sol-cyan-fill)`    | `var(--sol-cyan-fill)`   | Active primary CTA fill (`--sol-on-accent`)    |
| `--sol-radius-card`   | `6px`                     | `6px`                    | Precision laboratory card corner radius        |
| `--sol-dur-calibrate` | `200ms`                   | `200ms`                  | Optical damping curve (`--sol-ease-optical`)   |

Typography: `--sol-font-serif` (`Newsreader` + CJK serif), `--sol-font-ui` (`IBM Plex Sans` + CJK sans), `--sol-font-mono` (`IBM Plex Mono`, `tabular-nums`). Utilities: `.sol-root`, `.sol-card`, `.sol-panel`, `.sol-serif`, `.sol-mono`, `.sol-transition`, `.sol-cursor-pulse`, `.sol-spectrum-spin`, `.sol-toast-rise`.

---

## 2. Core Primitives & 7-State Rules (`primitives.tsx`)

Exported primitives: `<SolPrismMark>`, `<SolIcon>`, `<SolLoader>`, `<SolButton>`, `<SolBadge>`, `<SolInput>`, `<SolToggle>`, `<SolTabs>`, `<SolChannelPicker>`, `<SolNotebookCell>`.

1. **Default / Hover / Active**: `6px` cards (`--sol-radius-card`), `4px` controls (`--sol-radius-ctrl`), and critically damped `120ms`/`200ms` optical transitions via `.sol-transition`.
2. **Focus-Visible**: Every control applies `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sol-accent)]`.
3. **Disabled / Loading**: `<SolButton>` disables cleanly (`opacity-45`) and supports `loading` (`aria-busy` + `<SolLoader size="xs" />`).
4. **Error & Empty**: `<SolInput error="..." />` marks `aria-invalid={true}` with a `--sol-red` border and `role="alert"` copy in `--sol-red-text`. Filterable tables always provide a one-click reset empty state.

---

## 3. Do / Don't Implementation Guardrails

```tsx
// DO: Scope the root with .sol-root + live channel class and use AA -text tokens
<div className={`sol-root sol-accent-${channel} min-h-full w-full overflow-x-hidden`}>
  <SolChannelPicker value={channel} onChange={setChannel} locale="en" />
  <SolButton variant="accent">Run Spectral Calibration</SolButton>
</div>

// DON'T: Drop raw #ffffff/#000000 or uncalibrated bright #2aa198 small copy on #eee8d5
<div className="bg-white text-black">
  <span className="text-[#2aa198]">Fails WCAG AA on light parchment</span>
</div>
```

---

## 4. Integration Checklist

- Mount `.sol-root` plus `.sol-accent-<channel>` (`cyan` | `blue` | `violet` | `orange`) at the view root.
- Load `Newsreader`, `IBM Plex Sans`, `IBM Plex Mono`, and `Noto Sans SC` from `brand.json`.
- Enforce `min-w-0` on grid/flex children and `overflow-x-auto` on tables and `<SolNotebookCell>` buffers to guarantee zero overflow at `390px`.
