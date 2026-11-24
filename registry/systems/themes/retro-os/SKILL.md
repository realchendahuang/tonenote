# Retro 90s Desktop — AI Coding Skill (`retro-os`)

Use this skill to build **1990s personal computer desktop interfaces** powered by authentic 4-edge `2px` raised/sunken pixel bevels, strict `0px` corners, dual-era chrome (`95 Navy Gradient` & `System 7 Pinstripe`), VGA checkerboard dithering, and zero-transition (`0ms`) instant-snap interactions.

---

## 1. Verified Token Quick Reference (`tokens.css`)

| Token                                     | `:root` (Classic Teal & Gray) | `.dark` (Midnight Cool-Bevel) | Role                                     |
| :---------------------------------------- | :---------------------------- | :---------------------------- | :--------------------------------------- |
| `--ros-desktop`                           | `#008080`                     | `#1a202c`                     | Desktop workspace canvas                 |
| `--ros-chrome`                            | `#c0c0c0`                     | `#2b303a`                     | Window body, toolbars, buttons, taskbar  |
| `--ros-well`                              | `#ffffff`                     | `#141820`                     | Sunken inputs, listboxes, file panes     |
| `--ros-ink`                               | `#000000`                     | `#eef2f7`                     | Primary UI ink (`>11:1`)                 |
| `--ros-ink-muted`                         | `#3a3a3a`                     | `#a8b3c4`                     | Secondary captions (`>5.5:1` AA)         |
| `--ros-bevel-hi-1` / `--ros-bevel-hi-2`   | `#ffffff` / `#dfdfdf`         | `#5b6578` / `#414958`         | Top/left `2px` raised highlight stops    |
| `--ros-bevel-lo-1` / `--ros-bevel-lo-2`   | `#808080` / `#000000`         | `#181c24` / `#090b0f`         | Bottom/right `2px` shadow stops          |
| `--ros-selection` / `--ros-selection-end` | `#000080` / `#1084d0`         | `#1e40af` / `#2b6cb0`         | Active titlebar gradient & selected rows |
| `--ros-lcd-bg` / `--ros-lcd-ink`          | `#08120a` / `#5cff7a`         | `#070d0a` / `#5cff7a`         | Sunken audio deck & status LCD           |
| `--ros-ok` / `--ros-err`                  | `#006b2e` / `#a80000`         | `#4ade80` / `#f87171`         | Confirmation & validation alert ink      |
| `--ros-radius` / `--ros-dur-snap`         | `0px` / `0ms`                 | `0px` / `0ms`                 | Sharp corners & instant click response   |

Typography: `--ros-font-pixel` (`Silkscreen`), `--ros-font-ui` (`IBM Plex Mono` + `Noto Sans SC`), `--ros-font-lcd` (`VT323`). Utilities: `.ros-root`, `.ros-bevel-raised`, `.ros-bevel-sunken`, `.ros-bevel-tray`, `.ros-bevel-groove`, `.ros-window-sys7`, `.ros-titlebar-win95`, `.ros-titlebar-pinstripe`, `.ros-btn`, `.ros-dotted-focus`, `.ros-dither-checker`, `.ros-dither-desktop`, `.ros-dither-diagonal`, `.ros-led-blink`, `.ros-eq-bar`, `.ros-block-sweep`.

---

## 2. Core Primitives & 7-State Boundary Rules (`primitives.tsx`)

Exported components: `<RosPixelGlyph>`, `<RosIcon>`, `<RosShell>`, `<RosButton>`, `<RosLoader>`, `<RosInput>`, `<RosBevelWell>`, `<RosGroupBox>`, `<RosEraToolbar>` (keep in design-system showcases; never block app hero screens with a skin switcher toolbar), `<RosWindow>`, `<RosDesktopIcon>`, `<RosProgressBlocks>`, `<RosTaskbar>`.

1. **Default / Hover / Active**: `<RosButton>` snaps in `0ms` (`transition: none`), reversing its 4-edge bevel on press and nudging `.ros-btn-inner` by `translate(1px, 1px)`.
2. **Focus-Visible**: Every button, close box, desktop icon, tab, and `<RosInput>` renders a `1px dotted` inner focus rect (`focus-visible:outline-1 focus-visible:outline-dotted` / `.ros-dotted-focus`).
3. **Disabled**: `disabled:cursor-not-allowed disabled:opacity-55` prevents active press bevel inversion.
4. **Loading**: Pass `loading` to `<RosButton>` (renders blinking LED square + `aria-busy`) or mount `<RosLoader label="..." />` which animates `.ros-block-sweep` (`steps(6, end)`).
5. **Error**: `<RosInput error="..." />` outlines the sunken input in `var(--ros-err)`, sets `aria-invalid={true}`, and displays a `role="alert"` alert line.
6. **Empty / Offline**: Display explicit sunken well status messages (`<RosBevelWell>`) for empty directories or offline logon modes.

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Use 4-edge bevel utilities, semantic LCD tokens, and validated sunken inputs
<RosWindow era="win95" icon="globe" title="Enter Network Password">
  <RosInput label="User name:" value={user} error={errors.user} />
  <RosButton type="submit" defaultAction loading={isChecking}>OK</RosButton>
</RosWindow>

// DON'T: Add border-radius, smooth easing, or low-contrast #808080 labels on #c0c0c0 chrome
<button className="rounded-lg transition-all duration-300 text-[#808080] bg-[#c0c0c0]">
  Breaks 0px bevel craft and fails contrast
</button>
```

- **Do** keep desktop icon labels readable on `#008080` teal via `var(--ros-desktop-ink)` + `var(--ros-desktop-shadow)`.
- **Don't** place `<RosEraToolbar>` across the top of business app pages or expose design-system jargon (`0px radius`, `Light Mode`, `TOKENS.CSS`) in user copy.

---

## 4. Host Integration & Anti-Breakage Checklist

- Wrap screens in `<RosShell wallpaper="teal">` (or `"dither"` / `"checker"`) with `overflow-x-hidden` and `min-w-0` on every grid child.
- Load `Silkscreen`, `IBM Plex Mono`, `VT323`, and `Noto Sans SC` from `pack.json`.
- Validate all logon/configuration inputs before setting connected states (see `examples/auth-and-settings.tsx`).
- Keep `RosTaskbar` Start Menu popups capped to `max-w-[calc(100vw-24px)]` so `390px` viewports stay overflow-free.
