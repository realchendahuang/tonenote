# Spatial Vision Glass — AI Coding Skill (`spatial-vision-glass`)

Use this skill to craft **spatial computing frosted glass interfaces, 3D architectural stage inspectors, calm volumetric media studios, and optical calibration decks** built around neutral `24px` frosted glass panels, crisp `1px` top-left specular light rims, floating detached bottom pill ornament bars, and serene gaze-focus specular glow.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, glass planes, specular rims, inks, and optical accents resolve automatically between `.dark` (Deep Atmospheric Obsidian-Glass — default) and `:root` (Airy Daylight-Mist Light):

| Token                  | `.dark` (Obsidian Glass)    | `:root` (Daylight Mist)     | Role                                                   |
| :--------------------- | :-------------------------- | :-------------------------- | :----------------------------------------------------- |
| `--vsn-bg`             | `#0e1217`                   | `#e6ecf2`                   | Primary viewport spatial stage (`.vsn-root`)           |
| `--vsn-bg-deep`        | `#090c10`                   | `#dae2eb`                   | Recessed passthrough well & depressed rail             |
| `--vsn-bg-card`        | `#1a2029`                   | `#f3f6fa`                   | Opaque calibrated glass surface fallback               |
| `--vsn-bg-surface`     | `#222934`                   | `#edf1f7`                   | Secondary frosted platter opaque reference             |
| `--vsn-bg-elevated`    | `#2b3442`                   | `#ffffff`                   | Highest elevated ornament & focus sheet                |
| `--vsn-glass`          | `rgba(30, 36, 46, 0.72)`    | `rgba(255, 255, 255, 0.72)` | Z1 primary `24px` frosted window (`.vsn-glass-window`) |
| `--vsn-glass-elevated` | `rgba(42, 50, 62, 0.7)`     | `rgba(255, 255, 255, 0.84)` | Z2 nested frosted platter (`.vsn-glass-platter`)       |
| `--vsn-glass-pill`     | `rgba(42, 50, 62, 0.82)`    | `rgba(248, 251, 255, 0.88)` | Z3 detached floating bottom pill ornament bar          |
| `--vsn-glass-recessed` | `rgba(14, 18, 24, 0.64)`    | `rgba(218, 226, 235, 0.74)` | Recessed search input & segmented control track        |
| `--vsn-rim-top`        | `rgba(255, 255, 255, 0.44)` | `rgba(255, 255, 255, 0.96)` | Crisp `1px` specular top-left light rim                |
| `--vsn-rim-edge`       | `rgba(255, 255, 255, 0.16)` | `rgba(148, 163, 184, 0.42)` | Ambient outer glass perimeter hairline                 |
| `--vsn-rim-strong`     | `rgba(255, 255, 255, 0.28)` | `rgba(100, 116, 139, 0.56)` | Focused input & interactive rim elevation              |
| `--vsn-ink`            | `#f5f7fa`                   | `#0f1722`                   | Primary headings & spatial metric figures              |
| `--vsn-ink-sub`        | `#d0d8e2`                   | `#2b3847`                   | Body copy, descriptions & spatial notes                |
| `--vsn-ink-muted`      | `#b6c2d2`                   | `#435263`                   | Distance units, metadata & captions (`>=5.31:1` peak)  |
| `--vsn-neutral-fill`   | `#f0f4f8`                   | `#1c2633`                   | Luminance-first active pill (`--vsn-on-neutral`)       |
| `--vsn-accent-text`    | `#9eceff`                   | `#144b87`                   | AA optical sapphire highlight & links                  |
| `--vsn-accent-fill`    | `#8cc4ff`                   | `#144b87`                   | Primary optical CTA (`--vsn-on-accent`)                |
| `--vsn-jade-text`      | `#7cebc4`                   | `#0d5e48`                   | Nominal tracking & acoustic lock badge                 |
| `--vsn-amber-text`     | `#f8cb7d`                   | `#7c4204`                   | Proximity caution & low-light advisory                 |
| `--vsn-crimson-text`   | `#ff9da4`                   | `#9b1c26`                   | Optic validation error & boundary alert                |
| `--vsn-radius-window`  | `28px`                      | `28px`                      | Concentric spatial floating window corner              |
| `--vsn-blur-panel`     | `24px`                      | `24px`                      | Frosted backdrop blur radius                           |

Typography: `--vsn-font-display` (`Plus Jakarta Sans` + CJK sans), `--vsn-font-ui` (`Inter` + CJK sans), `--vsn-font-mono` (`JetBrains Mono`, `tabular-nums`). Utilities: `.vsn-root`, `.vsn-glass-window`, `.vsn-glass-platter`, `.vsn-glass-recessed`, `.vsn-ornament-bar`, `.vsn-gaze-focus`, `.vsn-display`, `.vsn-mono`, `.vsn-transition`, `.vsn-plane-settle`, `.vsn-gaze-breath`, `.vsn-aperture-spin`.

---

## 2. Core Primitives & 7-State Rules (`primitives.tsx`)

Exported primitives: `<VsnPrismMark>`, `<VsnGlassWindow>`, `<VsnOrnamentBar>`, `<VsnGazeCard>`, `<VsnIcon>`, `<VsnLoader>`, `<VsnButton>`, `<VsnBadge>`, `<VsnInput>`, `<VsnToggle>`, `<VsnTabs>`.

1. **Concentric Spatial Nesting**: Pair `28px` outer frosted windows (`--vsn-radius-window`) with `20px` nested platters (`--vsn-radius-card`), `14px` recessed inputs (`--vsn-radius-ctrl`), and `999px` floating ornaments & controls (`--vsn-radius-pill`).
2. **Gaze-Focus Specular Glow**: Apply `.vsn-gaze-focus` to interactive platters and pill actions so hover/focus illuminates a soft top-down neutral specular sheen (`--vsn-gaze-glow`) alongside `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vsn-accent)]`.
3. **Disabled / Loading / Error**: `<VsnButton>` dims to `opacity-45` when disabled and displays `<VsnLoader>` + `aria-busy` while loading; `<VsnInput error="..." />` applies `--vsn-crimson` border, `aria-invalid`, and announces `role="alert"` in `--vsn-crimson-text`.

---

## 3. Do / Don't Guardrails

```tsx
// DO: Layer neutral frosted windows with 1px specular rims and a detached bottom pill ornament bar
<div className="vsn-root min-h-full w-full overflow-x-hidden">
  <VsnGlassWindow showGrabber>
    <VsnGazeCard>Optical Surface</VsnGazeCard>
  </VsnGlassWindow>
  <VsnOrnamentBar items={navItems} activeId={active} onSelect={setActive} />
</div>

// DON'T: Flood spatial glass with neon rainbow aurora blobs or low-contrast translucent white text on light mist
<div className="bg-gradient-to-r from-fuchsia-600 via-cyan-400 to-lime-400">
  <span className="text-white/40">Unreadable neon glass</span>
</div>
```

---

## 4. Integration Checklist

- Mount `.vsn-root` on the scene shell so atmospheric neutral room light (`--vsn-ambient-room`) frames translucent panels cleanly in both `.dark` and `:root`.
- Keep every color strictly bound to `var(--vsn-*)` tokens with zero hardcoded dark-only or light-only hex literals in React scenes.
- Wrap all spatial tables and JSON calibration blocks in `overflow-x-auto` inside `min-w-0` containers for clean `390px` viewports.
