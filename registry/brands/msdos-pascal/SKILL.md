# MS-DOS Turbo TUI — AI Coding Skill (`msdos-pascal`)

Use this skill to build **classic MS-DOS text-mode IDEs, dual-pane file commanders, compiler watch consoles, floppy-disk license dialogs, and dot-matrix fanfold configuration panels** inspired by Borland Turbo Pascal, Norton Commander, and `TuiCss`.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, ink, double-line frames, and shadows resolve through `.dark` (Classic VGA Cobalt Blue — default) and `:root` (Vintage IBM Dot-Matrix Fanfold Paper):

| Token                 | `.dark` (DOS Cobalt) | `:root` (Fanfold Paper)           | Role                                        |
| :-------------------- | :------------------- | :-------------------------------- | :------------------------------------------ |
| `--dos-bg`            | `#0000aa`            | `#f2f4f0`                         | Primary workspace canvas / fanfold sheet    |
| `--dos-bg-surface`    | `#000088`            | `#eaeee6`                         | Framed editor & commander pane surface      |
| `--dos-bg-deep`       | `#000075`            | `#e3e8de`                         | Sunken code well & watch console interior   |
| `--dos-bg-dialog`     | `#00aaaa`            | `#d8e7e7`                         | Modal cyan dialog overlay                   |
| `--dos-bg-menubar`    | `#b8b8b8`            | `#d6dad2`                         | Top menu bar & bottom F1–F10 function strip |
| `--dos-ink`           | `#ffffff`            | `#000088`                         | Primary monospace text & window headers     |
| `--dos-ink-muted`     | `#abc6ff`            | `#3c4878`                         | Line numbers, byte counts & secondary meta  |
| `--dos-ink-on-dialog` | `#000000`            | `#00212b`                         | High-contrast body text inside cyan dialogs |
| `--dos-hotkey`        | `#aa0000`            | `#aa0000`                         | Red accelerator letter in menu bar & labels |
| `--dos-yellow`        | `#ffff55`            | `#fff1a8`                         | Active syntax highlight / focus indicator   |
| `--dos-yellow-ink`    | `#ffff55`            | `#705000`                         | AA-calibrated syntax highlight text         |
| `--dos-green-fill`    | `#00aa00`            | `#000088`                         | Primary DOS command button fill             |
| `--dos-error`         | `#ff8585`            | `#aa0000`                         | Validation error text on canvas             |
| `--dos-shadow-cell`   | `8px 8px 0 #000000`  | `8px 8px 0 rgba(0, 0, 102, 0.28)` | Hard character-cell drop shadow             |

Typography: `--dos-font-mono` (`IBM Plex Mono` + CJK fallback, `tabular-nums`), `--dos-radius` (`0px`), `--dos-dur-blink` (`530ms`), `--dos-ease-step` (`steps(2, end)`). Utilities: `.dos-root`, `.dos-mono`, `.dos-frame-double`, `.dos-frame-dialog`, `.dos-shadow`, `.dos-cursor-blink`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<DosLogoMark>`, `<DosIcon>`, `<DosMenuBar>`, `<DosFunctionKeyBar>`, `<DosWindow>`, `<DosButton>`, `<DosInput>`, `<DosCheckbox>`, `<DosRadioGroup>`, `<DosBadge>`, `<DosLoader>`, `<DosTabs>`, `<DosProgressBar>`.

1. **Default / Hover / Active**: Strict `0px` corners, `border-style: double`, and hard `4px 4px 0` button shadows that snap down `2px` on active press (`.dos-btn-press`).
2. **Focus-Visible**: High-contrast `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dos-yellow)]` on every button, input, tab, checkbox, and directory row.
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45` with flat un-pressed borders.
4. **Loading**: Pass `loading` to `<DosButton>` (sets `aria-busy` + `<DosLoader />`) or render `<DosLoader label="..." />` for compilation and floppy checksum steps. Honors `prefers-reduced-motion`.
5. **Error**: `<DosInput error="..." />` switches border to `var(--dos-error-bg)`, sets `aria-invalid={true}`, and outputs an accessible `role="alert"` banner using `--dos-error-bg` and `--dos-on-error`.
6. **Empty**: Render a bordered double-line recovery panel with explicit `[ Reset Filter ]` actions (see `examples/workspace.tsx`).

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Use double-line frames, hard 8px cell shadows, and semantic dialog tokens
<DosWindow title="COMPILE.PAS" variant="dialog" windowIndex={2}>
  <p className="dos-mono text-xs text-[var(--dos-ink-on-dialog)]">0 Errors · 4,820 Bytes</p>
  <DosButton variant="primary">OK</DosButton>
</DosWindow>

// DON'T: Apply rounded SaaS corners, soft blur shadows, or low-contrast yellow on white
<div className="rounded-xl bg-[#f2f4f0] text-[#ffff55] shadow-lg">
  Low-contrast yellow breaks light fanfold readability
</div>
```

- **Do** keep all copy 100% in-world (_TurboBox 5.5_, `C:\TURBOBOX`, `.PAS` / `.TPU`, `640K` RAM, `F9 Run`).
- **Don't** introduce smooth spring animations, glassmorphism, rounded pills, or proprietary vendor logos.

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap every full view in `<div className="dos-root min-h-full w-full overflow-x-hidden">`.
- Load `IBM Plex Mono` and `Noto Sans SC` via the URLs in `brand.json`.
- Put `min-w-0` on every flex/grid child and wrap horizontal directory tables or menu strips cleanly so `390px` viewports stay free of horizontal page overflow.
- Validate serial keys (`TB55-XXXX-XXXX`), operator handles, and passcodes before completing registration (see `examples/auth-and-settings.tsx`).
