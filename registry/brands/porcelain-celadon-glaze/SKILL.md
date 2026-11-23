# Porcelain Celadon Glaze — AI Coding Skill (`porcelain-celadon-glaze`)

Use this skill to craft **museum conservation archives, ceramic gallery catalogs, refined craft-editorial workspaces, and tactile-optical cultural showcases** grounded in fine Jingdezhen crackle-glaze porcelain and Song/Longquan celadon optical sheen — featuring Pale Jade-Porcelain Daylight (`:root` default: `#edf3f0` canvas / `#f9fcfb` kaolin cards / `#1b4d7a` kiln cobalt glaze) and Dark Kiln-Vitrine Gallery (`.dark`: `#121a18` canvas / `#182421` illuminated plinths / `#7ec0f5` luminous cobalt), paired with delicate inline SVG craquelure hairlines and top-left ceramic specular rims.

---

## 1. Verified Token Quick Reference (`tokens.css`)

All surfaces, ceramic specular rims, craquelure hairlines, inks, and firing accents resolve seamlessly between `:root` (Pale Jade-Porcelain Daylight — default) and `.dark` (Dark Kiln-Vitrine Gallery):

| Token                 | `:root` (Pale Celadon Light) | `.dark` (Dark Kiln Vitrine) | Role                                                              |
| :-------------------- | :--------------------------- | :-------------------------- | :---------------------------------------------------------------- |
| `--prc-bg`            | `#edf3f0`                    | `#121a18`                   | Primary pale jade-porcelain / dark vitrine canvas (`.prc-root`)   |
| `--prc-bg-deep`       | `#e1ebe6`                    | `#0b1110`                   | Recessed display tray, inputs & JSON chambers (`.prc-tray`)       |
| `--prc-bg-card`       | `#f9fcfb`                    | `#182421`                   | Vitrified porcelain vitrine card (`.prc-vitrine-card`)            |
| `--prc-bg-surface`    | `#e6f0eb`                    | `#202f2b`                   | Secondary ceramic plinth, tab rail & swatch track (`.prc-plinth`) |
| `--prc-bg-active`     | `#d6e6df`                    | `#273a35`                   | Selected specimen row & active exhibition plinth                  |
| `--prc-ink`           | `#11211d`                    | `#eef6f3`                   | Primary display titles, accession figures & vessel names          |
| `--prc-ink-sub`       | `#293f39`                    | `#cce0d9`                   | Provenance descriptions, table values & conservation notes        |
| `--prc-ink-muted`     | `#3b554e`                    | `#a5c4ba`                   | Firing units, humidity captions & axis metadata (`>= 6.26:1`)     |
| `--prc-border`        | `#bcd0c7`                    | `#2e453f`                   | Standard ceramic card perimeter & archive table rules             |
| `--prc-border-strong` | `#6f8e81`                    | `#47685f`                   | Emphasized input borders, foot-ring dividers & toggle tracks      |
| `--prc-border-faint`  | `#d8e5df`                    | `#21332e`                   | Delicate interior plinth rules & row separators                   |
| `--prc-rim-specular`  | `rgba(255, 255, 255, 0.94)`  | `rgba(218, 240, 232, 0.24)` | Directional `1px` top-left ceramic glaze specular rim             |
| `--prc-crackle-line`  | `rgba(56, 86, 78, 0.16)`     | `rgba(176, 214, 202, 0.16)` | Delicate ice-silver inline SVG craquelure hairline                |
| `--prc-crackle-gold`  | `rgba(138, 102, 42, 0.2)`    | `rgba(235, 192, 113, 0.22)` | Subtle golden-thread _jin-si_ inline SVG craquelure hairline      |
| `--prc-cobalt`        | `#1b4d7a`                    | `#7ec0f5`                   | Kiln cobalt glaze border, focus outline & active ceramic ring     |
| `--prc-cobalt-text`   | `#154168`                    | `#95ccf8`                   | AA kiln cobalt readable text, accession codes & soft badges       |
| `--prc-cobalt-fill`   | `#1b4d7a`                    | `#7ec0f5`                   | Primary kiln cobalt CTA fill paired with `--prc-on-cobalt`        |
| `--prc-cobalt-hover`  | `#143c60`                    | `#9cd1fa`                   | Hover state for kiln cobalt CTA fills (`>= 10.91:1`)              |
| `--prc-on-cobalt`     | `#f7fbf9`                    | `#0b1419`                   | High-contrast ink over `--prc-cobalt-fill`                        |
| `--prc-celadon-text`  | `#124d3f`                    | `#94e3cc`                   | AA Longquan celadon jade status & nominal conservation labels     |
| `--prc-celadon-fill`  | `#175b4b`                    | `#7fd8be`                   | Secondary Longquan celadon fill paired with `--prc-on-celadon`    |
| `--prc-ochre-text`    | `#693e06`                    | `#f2cf8c`                   | AA golden-thread _jin-si_ firing & study advisory text            |
| `--prc-cinnabar-text` | `#881b1f`                    | `#fbadb1`                   | AA cinnabar kiln-seal validation `role="alert"` copy              |
| `--prc-radius-card`   | `16px`                       | `16px`                      | Turned porcelain vitrine card corner radius                       |
| `--prc-dur-glaze`     | `420ms`                      | `420ms`                     | Unhurried vitrine entrance settle duration                        |

Typography: `--prc-font-display` (`Cormorant Garamond` + `Noto Serif SC` + CJK serif fallbacks), `--prc-font-ui` (`DM Sans` + `PingFang SC` / `Noto Sans SC`), `--prc-font-mono` (`IBM Plex Mono`, `tabular-nums`). Utilities: `.prc-root`, `.prc-vitrine-card`, `.prc-vitrine-active`, `.prc-plinth`, `.prc-tray`, `.prc-display`, `.prc-mono`, `.prc-transition`, `.prc-vitrine-settle`, `.prc-glaze-breath`, `.prc-kiln-spin`.

---

## 2. Core Primitives & 7-State Ceramic Rules (`primitives.tsx`)

Exported primitives: `<PrcKilnSealMark>`, `<PrcCraquelureBackdrop>`, `<PrcVitrineCard>`, `<PrcGlazeSwatchBar>`, `<PrcIcon>`, `<PrcSpinner>`, `<PrcButton>`, `<PrcBadge>`, `<PrcInput>`, `<PrcToggle>`, `<PrcTabs>`.

1. **Isolated Ceramic Sheen & Craquelure Layering**: Every `.prc-vitrine-card` and `.prc-vitrine-active` declares `isolation: isolate` with its `::before` glaze sheen fixed at `z-index: -1; pointer-events: none;`. `<PrcCraquelureBackdrop>` mounts strictly beneath card content (`-z-10 pointer-events-none`) so delicate crackle lines never obscure text or intercept clicks.
2. **Focus-Visible & Keyboard Safety**: Every interactive button, tab, switch, plinth selector, and input renders `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--prc-cobalt)]`.
3. **7-State Boundaries (Zero Text Opacity Dimming)**: `<PrcButton>` uses solid hover fills (`--prc-cobalt-hover`, `--prc-celadon-hover`) rather than dimming active text with `opacity-80` or `opacity-90`; disabled buttons attenuate cleanly to `opacity-45`, loading buttons set `aria-busy="true"` + `<PrcSpinner>`, and `<PrcInput error="..." />` marks `aria-invalid="true"` with a `role="alert"` message in `--prc-cinnabar-text`.

---

## 3. Do / Don't Guardrails

```tsx
// DO: Scope .prc-root and consume semantic AA ceramic tokens with isolated craquelure layers
<div className="prc-root min-h-full w-full overflow-x-hidden">
  <PrcVitrineCard active craquelure craquelureVariant="mixed">
    <PrcBadge tone="celadon">1,245 °C · RU-YAO</PrcBadge>
    <PrcButton variant="cobalt">Reserve Viewing</PrcButton>
  </PrcVitrineCard>
</div>

// DON'T: Stack unisolated glare overlays over text, hardcode polarity hexes, or fade text opacity
<div className="bg-white text-black relative">
  <div className="absolute inset-0 z-20 bg-white/60" />
  <span className="text-[#7ec0f5] opacity-80">Unreadable light-blue text on white</span>
</div>
```

---

## 4. Integration Checklist

- Mount `.prc-root` on every scene container so overhead vitrine lighting (`--prc-vitrine-light`) frames ceramic cards across both `:root` Daylight and `.dark` Kiln-Vitrine modes.
- Load `Cormorant Garamond`, `DM Sans`, `IBM Plex Mono`, `Noto Serif SC`, and `Noto Sans SC` dynamically via `brand.json` (`fontImportUrls`) — never insert `@import url(...)` into `tokens.css`.
- Keep zero hardcoded light-only or dark-only hexes in React scenes; wrap every archive ledger table and JSON vitrine config inside `overflow-x-auto` within `min-w-0` parents for clean `390px` mobile rendering.
