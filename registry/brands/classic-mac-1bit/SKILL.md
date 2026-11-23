# Classic 1-Bit Mac OS — AI Coding Skill (`classic-mac-1bit`)

Use this skill to build **1-bit monochrome desktop interfaces, retro file managers, bitmap pixel editors, control panels, and distraction-free utilities** modeled on 1984–1991 System 1–6 computing (_DeskSystem 6.0_).

---

## 1. Verified Token Quick Reference (`tokens.css`)

All planes, borders, dithers, and shadows resolve cleanly across `:root` (Paper White & Black Ink — default) and `.dark` (Phosphor White on Jet Black):

| Token                 | `:root` (Light)       | `.dark` (Inverted CRT)      | Role                                               |
| :-------------------- | :-------------------- | :-------------------------- | :------------------------------------------------- |
| `--mac-bg`            | `#ffffff`             | `#000000`                   | Window interior, menu bar, dialog plane            |
| `--mac-bg-surface`    | `#ffffff`             | `#0a0a0a`                   | Inset wells, list panes, Control Panel cards       |
| `--mac-bg-invert`     | `#000000`             | `#ffffff`                   | Selected rows, active menu fills, pressed buttons  |
| `--mac-ink`           | `#000000`             | `#ffffff`                   | Primary text, 1px rules, 6-stripe titlebars (21:1) |
| `--mac-ink-invert`    | `#ffffff`             | `#000000`                   | Reversed text on `--mac-bg-invert` (21:1)          |
| `--mac-ink-muted`     | `#3a3a3a`             | `#cccccc`                   | Secondary file timestamps & field hints (> 11:1)   |
| `--mac-border`        | `#000000`             | `#ffffff`                   | Crisp 1px–3px window frames & control outlines     |
| `--mac-dither-a`      | `#000000`             | `#ffffff`                   | Foreground dot for pure 1-bit checkerboard tiles   |
| `--mac-dither-b`      | `#ffffff`             | `#000000`                   | Background dot for pure 1-bit checkerboard tiles   |
| `--mac-dither-subtle` | `rgba(0, 0, 0, 0.24)` | `rgba(255, 255, 255, 0.28)` | Desktop 2x2 checkerboard & diagonal wallpaper ink  |
| `--mac-shadow-window` | `2px 2px 0 0 #000000` | `2px 2px 0 0 #ffffff`       | Hard zero-blur System 6 window shadow              |
| `--mac-shadow-dialog` | `3px 3px 0 0 #000000` | `3px 3px 0 0 #ffffff`       | Alert dialog hard drop shadow                      |
| `--mac-radius-window` | `0px`                 | `0px`                       | Square 90-degree bitmap window corners             |
| `--mac-radius-btn`    | `6px`                 | `6px`                       | Standard rounded button cap                        |
| `--mac-radius-pill`   | `9px`                 | `9px`                       | Outer 3px ring for default OK pill buttons         |
| `--mac-dur-snap`      | `80ms`                | `80ms`                      | Instant 1-bit inversion (`--mac-ease-step`)        |

Typography: `--mac-font-display` (`Silkscreen` + CJK sans), `--mac-font-pixel` (`VT323`), `--mac-font-mono` (`IBM Plex Mono`, `tabular-nums`), `--mac-font-ui`. Utilities: `.mac-root`, `.mac-dither-desktop`, `.mac-dither-solid`, `.mac-dither-stipple`, `.mac-titlebar-stripes`, `.mac-window-frame`, `.mac-dialog-frame`, `.mac-btn-default-ring`, `.mac-cursor-blink`, `.mac-watch-tick`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<MacBitmapMark>`, `<MacIcon>`, `<MacPixelIcon>`, `<MacWatchLoader>`, `<MacMenuBar>`, `<MacWindow>`, `<MacButton>`, `<MacBadge>`, `<MacInput>`, `<MacCheckbox>`, `<MacRadio>`, `<MacScrollbar>`.

1. **Default / Hover / Active**: Buttons invert directly between `--mac-bg` / `--mac-ink` and `--mac-bg-invert` / `--mac-ink-invert` over `--mac-dur-snap` (`80ms`) using `--mac-ease-step` (`steps(2, end)`). Never add soft gradients, blur shadows, or elastic bounces.
2. **Default Action Pill**: Pass `variant="default"` to `<MacButton>` for primary confirmation actions (OK / Sign In / Save) to render the iconic 3px outer ring separated by a 2px gap.
3. **Focus-Visible**: Every interactive button, checkbox, radio, input, menu button, and close box applies `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mac-border)]`.
4. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-45` paired with crisp outline geometry on `<MacButton>` and `<MacInput>`.
5. **Loading**: Pass `loading` to `<MacButton>` (sets `aria-busy` and swaps in `<MacWatchLoader size="xs" />`), or render `<MacWatchLoader label="..." />` for floppy disk reads. Honors `prefers-reduced-motion`.
6. **Error**: `<MacInput error="..." />` switches to a bold `2px` inverted-badge error state, sets `aria-invalid={true}`, and prints a crisp `role="alert"` message with a 1-bit diamond stop emblem.
7. **Empty**: Display an in-world System 6 recovery dialog inside `.mac-window-frame` with a double-outlined reset action (see `examples/workspace.tsx`).

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Frame views with 6-stripe titlebars, hard 2px shadows, and double-outlined default pills
<MacWindow title="About DeskSystem 6.0" active showCloseBox>
  <p className="text-xs leading-relaxed text-[var(--mac-ink)]">Total Memory: 1,024K</p>
  <div className="mt-4 flex justify-end gap-2">
    <MacButton variant="standard">Cancel</MacButton>
    <MacButton variant="default">OK</MacButton>
  </div>
</MacWindow>

// DON'T: Add colored SaaS gradients, blurred drop shadows, or translucent glass panels
<div className="rounded-2xl bg-gradient-to-r from-indigo-500 to-cyan-400 shadow-2xl backdrop-blur-md">
  <span>Breaks 1-bit monochrome discipline</span>
</div>
```

- **Do** keep all copy inside _DeskSystem 6.0_ (HD-40MB, LocalTalk, NotePad, Control Panel, 1,024K RAM).
- **Don't** include Apple logos, proprietary Chicago/Geneva font binaries, chromatic accent colors, or blurred shadows.

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap the view root in `<div className="mac-root mac-dither-desktop min-h-full w-full overflow-x-hidden">` so the 2x2 pixel checkerboard frames every floating window.
- Load `Silkscreen`, `VT323`, `IBM Plex Mono`, and `Noto Sans SC` from the URLs declared in `brand.json`.
- Add `min-w-0` to every grid and flex child inside `<MacWindow>` so 6-stripe titlebars and file rows never cause horizontal overflow on `390px` viewports.
- Validate credentials strictly before transitioning sign-in state (see `examples/auth-and-settings.tsx` email, `MAC-*` station ID, and password length checks).
