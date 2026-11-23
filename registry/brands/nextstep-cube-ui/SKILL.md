# NeXTSTEP Cube UI — AI Coding Skill (`nextstep-cube-ui`)

Use this skill to craft **1989 NeXTSTEP architectural grayscale interfaces, Display PostScript vector studios, Miller Column file browsers, Interface Builder inspectors, and precision workstation dashboards** grounded in 4-shade architectural gray (`#ffffff` / `#d6d6d6` / `#8a8a8a` / `#000000`) paired with obsidian magnesium-cube Display PostScript Dark (`#141417` / `#1e1e23`).

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, chiseled 3D bevel faces, pure-black titlebars, and monochrome/NeXTdimension accents resolve through `:root` (MegaPixel 4-Shade Light — default) and `.dark` (Obsidian Cube Dark), plus `.nxt-mode-mono` and `.nxt-mode-dimension`:

| Token                        | `:root` (4-Shade Gray) | `.dark` (Obsidian Cube) | Role                                                      |
| :--------------------------- | :--------------------- | :---------------------- | :-------------------------------------------------------- |
| `--nxt-bg`                   | `#d6d6d6`              | `#141417`               | Primary architectural workstation desktop (`.nxt-root`)   |
| `--nxt-bg-deep`              | `#c4c4c4`              | `#0c0c0e`               | Recessed Miller scroll wells & command strips             |
| `--nxt-bg-card`              | `#ffffff`              | `#1e1e23`               | Sunken document canvas, inputs & PostScript artboards     |
| `--nxt-bg-surface`           | `#e4e4e4`              | `#28282f`               | Raised chiseled `.nxt-window` body & `.nxt-bevel-raised`  |
| `--nxt-bg-active`            | `#bdbdbd`              | `#33333c`               | Selected Miller column row & pressed bevel highlight      |
| `--nxt-gray-mid`             | `#8a8a8a`              | `#4e4e58`               | Classic 3rd gray shade: bevel shadow & inactive chrome    |
| `--nxt-ink`                  | `#000000`              | `#f4f4f6`               | Primary headlines, menu commands & active file names      |
| `--nxt-ink-sub`              | `#1f1f1f`              | `#d8d8df`               | Secondary inspector notes & PostScript annotations        |
| `--nxt-ink-muted`            | `#3a3a3a`              | `#b2b2bc`               | AA-calibrated byte counts & coordinates (`>= 5.79:1`)     |
| `--nxt-bevel-light`          | `#ffffff`              | `#525260`               | Top-left `2px` chiseled 3D highlight edge                 |
| `--nxt-bevel-dark`           | `#525252`              | `#070709`               | Bottom-right `2px` chiseled 3D chamfer edge               |
| `--nxt-titlebar-bg`          | `#000000`              | `#000000`               | Iconic pure-black centered active titlebar                |
| `--nxt-titlebar-ink`         | `#ffffff`              | `#f4f4f6`               | High-contrast centered title text & miniaturize/close     |
| `--nxt-titlebar-inactive-bg` | `#8a8a8a`              | `#363640`               | Inactive titlebar strip (`6.08:1` w/ `#000000` ink)       |
| `--nxt-cobalt-text`          | `#14397a`              | `#96c4ff`               | AA NeXTdimension Cobalt links & vector coordinates        |
| `--nxt-emerald-text`         | `#0f4429`              | `#8ee0b4`               | AA verified NetInfo session & healthy Mach process badge  |
| `--nxt-crimson-text`         | `#851414`              | `#ffa8a8`               | AA validation error alerts & destructive warnings         |
| `--nxt-accent-fill`          | `var(--nxt-mono-fill)` | `var(--nxt-mono-fill)`  | Live-switchable CTA & active tab fill (`--nxt-on-accent`) |
| `--nxt-radius-window`        | `0px`                  | `0px`                   | Strict architectural `0px` orthogonal corners             |
| `--nxt-dur-press`            | `75ms`                 | `75ms`                  | Crisp mechanical bevel press (`--nxt-ease-machined`)      |

Typography: `--nxt-font-ui` (`Inter` + CJK), `--nxt-font-serif` (`Source Serif 4` + CJK), `--nxt-font-mono` (`IBM Plex Mono` + CJK, `tabular-nums`). Utilities: `.nxt-root`, `.nxt-window`, `.nxt-bevel-raised`, `.nxt-bevel-sunken`, `.nxt-dock-tile`, `.nxt-serif`, `.nxt-mono`, `.nxt-transition`, `.nxt-menu-slide`, `.nxt-disc-spin`.

---

## 2. Core Primitives & 7-State Rules (`primitives.tsx`)

Exported primitives: `<NxtCubeMark>`, `<NxtIcon>`, `<NxtLoader>`, `<NxtButton>`, `<NxtBadge>`, `<NxtInput>`, `<NxtToggle>`, `<NxtTabs>`, `<NxtModePicker>`, `<NxtWindow>`, `<NxtFloatingMenu>`, `<NxtDockTile>`.

1. **Chiseled 3D Bevel Discipline**: Raised controls apply `.nxt-bevel-raised` (`2px` white top-left, `2px` dark bottom-right, `1px` black frame); recessed inputs, document wells, and Miller scroll columns apply `.nxt-bevel-sunken`. Default dialog actions include the iconic `↵` return key badge.
2. **Focus-Visible**: Every interactive button, menu item, dock tile, and input renders `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nxt-accent)]`.
3. **Disabled / Loading / Error**: `<NxtButton>` renders `opacity-45` when disabled and `aria-busy` + `<NxtLoader>` when loading; `<NxtInput error="..." />` marks `aria-invalid` and renders `role="alert"` in `--nxt-crimson-text`.

---

## 3. Do / Don't Guardrails

```tsx
// DO: Frame workstation views with pure-black <NxtWindow>, vertical <NxtFloatingMenu> & 64×64 <NxtDockTile>
<div className="nxt-root nxt-mode-mono min-h-full w-full overflow-x-hidden">
  <NxtWindow title="Workspace — /LocalApps" active>
    <NxtButton variant="primary" showReturn>Open Package</NxtButton>
  </NxtWindow>
</div>

// DON'T: Add a horizontal macOS/Windows top menu bar or blur the 4-shade bevels with glassmorphism
<header className="rounded-2xl bg-white/70 backdrop-blur-lg">File Edit View</header>
```

---

## 4. Integration Checklist

- Mount `.nxt-root` + `.nxt-mode-mono` (or `.nxt-mode-dimension`) with `min-h-full w-full overflow-x-hidden`.
- Load `Inter`, `Source Serif 4`, `IBM Plex Mono`, and `Noto Sans SC` from `brand.json`.
- Wrap Miller Column strips and Objective-C bundle tables in `overflow-x-auto` inside `min-w-0` columns so `390px` viewports stay clean and overflow-free.
