# Win7 Aero Glass — AI Coding Skill (`win7-aero-glass`)

Use this skill to build **2009 Windows 7 Aero Glass desktop shells, Libraries file explorers, Windows Media players, desktop sidebar gadgets, UAC credential prompts, and Window Color personalization studios** rooted in **Windows 7 Aero Glass** and **`khang-nd/7.css`** under the fictional identity **PrismGlass 7** (凌镜视窗 7).

---

## 1. Verified Token Quick Reference (`tokens.css`)

All translucent glass frames, curved specular titlebars, caption clusters, Explorer command bars, and smoked glass superbars resolve across `:root` (Daylit Sky-Aurora Glass — Default) and `.dark` (Midnight Slate Glass):

| Token                  | `:root` (Sky Glass)         | `.dark` (Midnight Slate) | Role                                              |
| :--------------------- | :-------------------------- | :----------------------- | :------------------------------------------------ |
| `--w7a-bg`             | `#dbe9f6`                   | `#0b121c`                | Desktop backdrop canvas                           |
| `--w7a-bg-surface`     | `#eef4fa`                   | `#121c29`                | Sidebar trees, details strips, panels             |
| `--w7a-bg-client`      | `#ffffff`                   | `#172333`                | Crisp opaque window interior & lists              |
| `--w7a-bg-sunken`      | `#f5f8fc`                   | `#0f1722`                | Inputs, search wells, progress tracks             |
| `--w7a-glass-frame`    | `rgba(154, 202, 240, 0.76)` | `rgba(24, 42, 64, 0.84)` | Translucent outer DWM glass border                |
| `--w7a-glass-specular` | `radial-gradient(...)`      | `radial-gradient(...)`   | Curved top-half specular highlight on titlebars   |
| `--w7a-glass-border`   | `#2f5f8c`                   | `#4d78a6`                | 1px outer glass perimeter hairline                |
| `--w7a-title-ink`      | `#0c1d30`                   | `#f0f7ff`                | Window caption text with `--w7a-title-halo`       |
| `--w7a-ink`            | `#111c29`                   | `#edf5ff`                | Primary client headings & filenames               |
| `--w7a-ink-secondary`  | `#2c3e52`                   | `#c5d6ea`                | Dialog body copy & metadata                       |
| `--w7a-ink-muted`      | `#495d72`                   | `#93adc9`                | Hints, byte counts, timestamps                    |
| `--w7a-accent`         | `#0c5ea8`                   | `#5cbfff`                | Aero azure selection & focus outline              |
| `--w7a-accent-text`    | `#0a5296`                   | `#7ccdff`                | High-contrast azure text & links                  |
| `--w7a-emerald`        | `#0b7a38`                   | `#34d67c`                | Shimmering emerald progress bar fill              |
| `--w7a-ruby`           | `#c42318`                   | `#f56c63`                | Ruby close accent, low-space drives, error border |
| `--w7a-ruby-text`      | `#a11910`                   | `#ff9c94`                | Accessible alert ink (`role="alert"`)             |
| `--w7a-radius-window`  | `7px`                       | `7px`                    | Architectural glass frame corner radius           |
| `--w7a-dur-window`     | `220ms`                     | `220ms`                  | DWM window reveal (`--w7a-ease-dwm`)              |

Typography: `--w7a-font-ui` (`Inter`, `IBM Plex Sans` + CJK sans), `--w7a-font-mono` (`JetBrains Mono`, `tabular-nums`). Utilities: `.w7a-root`, `.w7a-glass-window`, `.w7a-glass-titlebar`, `.w7a-client-pane`, `.w7a-cmdbar`, `.w7a-cap-btn`, `.w7a-close-btn`, `.w7a-btn`, `.w7a-btn-primary`, `.w7a-superbar`, `.w7a-start-orb`, `.w7a-progress-sheen`.

---

## 2. Core Primitives & Control Rules (`primitives.tsx`)

Exported components: `<AeroPrismOrb>`, `<AeroIcon>`, `<AeroWindow>`, `<AeroButton>`, `<AeroInput>`, `<AeroBadge>`, `<AeroProgressBar>`, `<AeroTabs>`, `<AeroToggle>`, `<AeroSuperbar>`, `<AeroAuroraBackdrop>`.

1. **Translucent Frame + Curved Specular Titlebar + Opaque Client Well**: Wrap application chrome in `<AeroWindow>` so the diagonal-glint frame (`--w7a-glass-frame`) and curved specular titlebar (`--w7a-glass-specular`) enclose a sharp opaque `.w7a-client-pane` interior. Use `peekGhost` for authentic Aero Peek ghosting and `headerExtras` for Explorer glass address strips.
2. **Flush Joined Caption Cluster**: Every `<AeroWindow>` renders flush top-anchored `_`, `□`, and wider glowing ruby `×` caption buttons; never substitute macOS dots.
3. **Smoked Superbar & Raised Start Orb**: `<AeroSuperbar>` anchors a raised Start Orb, pinned glass plates with hover Aero Peek preview tooltips, a system tray clock, and a right-edge Show Desktop glass sliver.
4. **Focus, Loading & Motion**: Every interactive control uses `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--w7a-focus)]`. `<AeroButton loading>` sets `aria-busy` and shows an inline spinner; `<AeroProgressBar>` sweeps `w7a-progress-sheen` and halts under `prefers-reduced-motion`.
5. **Validation & Empty States**: `<AeroInput error="..." />` marks invalid fields with `--w7a-ruby` borders and displays an inline alert in `--w7a-ruby-text`. Filterable Explorer views always include a reset action when empty.

---

## 3. Movement-Specific Do / Don't Examples

```tsx
// DO: Nest crisp opaque client content inside curved-specular AeroWindow + split-gloss AeroButton
<AeroWindow title="Libraries — Pictures" statusLeft="9 items">
  <div className="p-4">
    <AeroButton variant="primary">Apply Glass Color</AeroButton>
  </div>
</AeroWindow>

// DON'T: Blur dense text directly on raw wallpaper or use flat borderless pills
<div className="rounded-3xl bg-white/20 backdrop-blur-xl">
  <button className="rounded-full bg-sky-500 text-white">Flat Pill</button>
</div>
```

---

## 4. Host Integration & Responsive Checklist

- Wrap every scene root in `<div className="w7a-root min-h-full w-full overflow-x-hidden">`.
- Load `Inter`, `IBM Plex Sans`, `JetBrains Mono`, and `Noto Sans SC` via `pack.json` `fontImportUrls`.
- Put `min-w-0` on all grid/flex children and `overflow-x-auto` on Explorer file tables so every window scales cleanly on narrow viewports.
- Verify all Light (`:root`) and Dark (`.dark`) text pairs stay >= 4.5:1 without hardcoded light-only hex values inside JSX surfaces.
