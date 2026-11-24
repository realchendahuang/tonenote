# Figma UI3 Design Editor — Agent Execution Protocol (`figma-ui3`)

> **Use when**: Building collaborative design canvases, `24px` high-density property inspectors, token/variable managers, or floating-panel creative tools aligned to **Figma UI3**.
> **Mode provenance**: Both Dark (default) and Light modes match official Figma Plugin CSS Variables.

---

## 1. Verified Token Quick Reference (`tokens.css`)

| Role                            | CSS Variable                                               | Dark (`.dark`, Default)                         | Light (`:root`)                   |
| :------------------------------ | :--------------------------------------------------------- | :---------------------------------------------- | :-------------------------------- |
| Solid Design Canvas             | `--fig-canvas`                                             | `#1e1e1e`                                       | `#e5e5e5`                         |
| Floating 240px Panel / Dock     | `--fig-panel`                                              | `#2c2c2c`                                       | `#ffffff`                         |
| Compact 24px Input Well         | `--fig-well` / `--fig-well-hover`                          | `#383838` / `#444444`                           | `#f0f0f0` / `#e8e8e8`             |
| Brand / Selection Blue          | `--fig-blue` / `--fig-blue-fg`                             | `#0c8ce9` / `#7cc4fa`                           | `#0d99ff` / `#0066cc`             |
| Component Purple                | `--fig-purple` / `--fig-purple-fg`                         | `#8a38f5` / `#d1a8ff`                           | `#9747ff` / `#7227cf`             |
| Validation Error                | `--fig-error` / `--fig-error-fg`                           | `#f24822` / `#ff9982`                           | `#e03e1a` / `#c22e0e`             |
| Primary / Secondary / Muted Ink | `--fig-ink` / `-secondary` / `-muted`                      | `#ffffff` / `#d9d9d9` / `#a6a6a6`               | `#1e1e1e` / `#4a4a4a` / `#6e6e6e` |
| Control Height                  | `--fig-control-h` / `--fig-control-h-lg`                   | `24px` / `28px`                                 | `24px` / `28px`                   |
| Radii                           | `--fig-radius-control` / `-tool` / `-panel`                | `5px` / `6px` / `13px`                          | `5px` / `6px` / `13px`            |
| Canvas Snap Motion              | `--fig-dur-instant` / `--fig-dur-snap` / `--fig-ease-snap` | `60ms` / `120ms` / `cubic-bezier(0.2, 0, 0, 1)` | Same                              |

---

## 2. Reusable Primitives & Reference Scenes

- **Core primitives (`primitives.tsx`)**: `<FigmaSelectionFrame>` (`8px` corner handles + dimension pill), `<FigmaToolDock>`, `<FigmaScrubInput>` (`24px` drag-scrubbable), `<FigmaTextField>` (`24px`/`28px` with `error`), `<FigmaButton>` (`blue | purple | secondary | ghost`, supports `loading`), `<FigmaBadge>`, `<FigmaLayerGlyph>`, `<FigmaMultiplayerCursor>`, `<FigmaSwitch>`, `<FigmaSegmented>`, `<FigmaSpinner>`, `<FigmaSkeleton>`, `<FigmaIcon>` (`1.25px`), `<FigmaVectorMark>`.
- **Reference compositions**:
  - Canvas Hero: `examples/landing.tsx` (solid `.fig-canvas`, selectable artboard, `24px` mini-inspector, floating bottom dock).
  - Mini Design Editor: `examples/workspace.tsx` (`240px` floating Layers tree, solid Canvas nodes, `240px` live `24px`-well Inspector).
  - Multiplayer Critique: `examples/content-or-chat.tsx` (numbered canvas comment pins `.fig-pin-pop`, filterable thread sidebar).
  - Variables Publish & Team Auth: `examples/auth-and-settings.tsx` (Light/Dark variable diff table, validated team workspace sign-in).

---

## 3. Interaction & Boundary State Rules

1. **Solid Canvas + Floating Chrome**: Render Figma Design editors on `.fig-canvas` (solid `#1e1e1e` Dark / `#e5e5e5` Light—never FigJam dot grids) and float `13px`-radius `.fig-panel` chrome above with `--fig-shadow-panel`.
2. **24px Instrument Density**: Default inspector inputs (`.fig-input-well`) and compact controls (`size="sm"`) MUST stay `24px` (`var(--fig-control-h)`) with `11px` tabular numerals.
3. **Dual-Accent Separation**: Reserve `--fig-blue` (`#0c8ce9` Dark / `#0d99ff` Light) for frames, selection handles, active tools, and primary actions; reserve `--fig-purple` (`#8a38f5` Dark / `#9747ff` Light) strictly for Master Components (`❖`), Variants (`.fig-variant-box`), Instances (`◇`), and Variable bindings.
4. **Loading, Error & Focus**: Use `<FigmaButton loading>` (embedded `<FigmaSpinner>`), `<FigmaSkeleton>` (`5px` bars), `<FigmaTextField error="..." />` (`.fig-input-well-error` + `aria-invalid`), and `.fig-focus` (`2px solid var(--fig-blue)`).

---

## 4. Do / Don't Anti-Examples

### 1) Canvas Background (Figma Design vs. FigJam)

```css
/* DON'T: add FigJam dot-grid patterns to a Figma Design editor canvas */
.canvas {
  background-image: radial-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px);
}

/* DO: use a clean solid neutral Figma Design canvas (#1e1e1e Dark / #e5e5e5 Light) */
.fig-canvas {
  background-color: var(--fig-canvas);
}
```

### 2) Signature 24px Compact Controls

```css
/* DON'T: inflate UI3 inspector wells to 28px–36px SaaS form heights */
.fig-input-well {
  height: 28px;
}

/* DO: lock UI3 property wells to 24px (--fig-control-h) with tabular numerals */
.fig-input-well {
  height: var(--fig-control-h);
  font-variant-numeric: tabular-nums;
}
```

### 3) Official Dark Mode Variable Calibration

```css
/* DON'T: hardcode Light #0d99ff / #9747ff in Dark Mode */
.dark {
  --fig-blue: #0d99ff;
  --fig-purple: #9747ff;
}

/* DO: align Dark Mode to official Figma plugin variables (#0c8ce9 / #8a38f5) */
.dark {
  --fig-blue: #0c8ce9;
  --fig-purple: #8a38f5;
}
```

---

## 5. Host Project Adoption Checklist

- [ ] Load `Inter`, `JetBrains Mono`, and `Noto Sans SC` from `fontImportUrls` (open-source substitute for proprietary Figma Sans).
- [ ] Import `tokens.css` once globally and verify Light canvas renders `#e5e5e5` and Dark canvas renders `#1e1e1e` with zero dot-grid artifacts.
- [ ] Verify inspector wells and compact buttons measure `24px` (`--fig-control-h`) and resize handles / switches use semantic variables (`--fig-handle-bg` / `--fig-switch-thumb`).
- [ ] Verify Light vs. Dark accent shifts cleanly (`#0d99ff` ↔ `#0c8ce9`, `#9747ff` ↔ `#8a38f5`).
- [ ] Verify team sign-in rejects invalid/empty work email with an inline `--fig-error` validation message.
