# DESIGN.md — Figma UI3 Precision Design-Tool System (Official Alignment Spec)

> Unofficial clean-room study grounded in **Figma UI3**, **Figma Plugin CSS Variables** (`figma.com/plugin-docs/css-variables/`), and **Figma Simple Design System (SDS)**: clean solid neutral Figma Design canvas (`#1e1e1e` Dark / `#e5e5e5` Light — never a FigJam dot-grid), floating `13px`-radius `240px` `#2c2c2c` panels (`#ffffff` Light), centered floating bottom island tool dock, signature **`24px`** compact controls & scrubbable property wells, official dual-accent variables (Dark `#0c8ce9` / `#8a38f5`; Light `#0d99ff` / `#9747ff`), and snappy `120ms` canvas micro-motion.

---

## 1. Design Philosophy: Maximize the Clean Canvas, Float the Chrome

Figma UI3 separates editor chrome from viewport walls so design artboards occupy maximum visual area:

1. **Pure Solid Neutral Canvas (No FigJam Dot-Grid)**:
   - Figma Design uses a calm, distraction-free **solid neutral canvas** (`.fig-canvas`: **`#1e1e1e`** in Dark Mode, **`#e5e5e5`** in Light Mode). Dot grids belong exclusively to FigJam whiteboards—never apply radial dots to Figma Design editors.
   - The `240px` Left Layers panel, `240px` Right Properties Inspector, and bottom-center **Tool Dock Island** (`border-radius: 13px`) float cleanly over the canvas via `--fig-shadow-panel` / `--fig-shadow-dock`.
2. **Official Dual-Accent Plugin Variable Semantics**:
   - **Selection / Brand Blue (`--fig-blue`)**: **`#0d99ff`** (Light) / **`#0c8ce9`** (Dark) signals *geometry and primary actions*—regular Frames, vector bounding boxes, `8px × 8px` white-filled (`--fig-handle-bg`) corner resize handles, bottom dimension pills, active tool dock buttons, and primary Publish CTAs.
   - **Component Purple (`--fig-purple`)**: **`#9747ff`** (Light) / **`#8a38f5`** (Dark) signals *reusable system entities*—Master Components (`❖` 4-diamond glyph), Component Variant containers (dashed `1px` purple frame `.fig-variant-box`), linked Instances (`◇`), and Variable/Token bindings.
3. **Signature `24px` Instrument Density (`--fig-control-h: 24px`)**:
   - UI3's hallmark density lives in **`24px`-tall** inset input wells (`.fig-input-well`, `#383838` Dark / `#f0f0f0` Light, `5px` radius) and compact `24px` inspector buttons displaying `11px` tabular numerals (`font-variant-numeric: tabular-nums`) prefixed with draggable axis labels (`X`, `Y`, `W`, `H`, `R`, `%`).

---

## 2. Exact Surface, Variable & Semantic Token Reference

| Role Token | Dark Mode (Default) | Light Mode | Official Figma Variable / Role |
| :--- | :--- | :--- | :--- |
| **`--fig-canvas`** | `#1e1e1e` | `#e5e5e5` | Pure solid Figma Design artboard canvas |
| **`--fig-panel`** | `#2c2c2c` | `#ffffff` | Floating 240px Layers, Inspector & bottom Tool Dock |
| **`--fig-well`** | `#383838` | `#f0f0f0` | Compact **`24px`** property inputs & segmented tracks |
| **`--fig-well-hover`** | `#444444` | `#e8e8e8` | Hover state for `24px` inspector controls |
| **`--fig-ink` / `secondary` / `muted`** | `#ffffff` / `#d9d9d9` / `#a6a6a6` | `#1e1e1e` / `#4a4a4a` / `#6e6e6e` | Panel headers, property values, axis labels |
| **`--fig-blue` / `fg`** | **`#0c8ce9`** / `#7cc4fa` | **`#0d99ff`** / `#0066cc` | Official plugin `figma-color-bg-brand` (frames, 8px handles, active tool) |
| **`--fig-purple` / `fg`** | **`#8a38f5`** / `#d1a8ff` | **`#9747ff`** / `#7227cf` | Official plugin `figma-color-bg-component` (`❖` masters, variants, `◇` instances) |
| **`--fig-error` / `fg`** | `#f24822` / `#ff9982` | `#e03e1a` / `#c22e0e` | Form validation errors & destructive alerts |
| **`--fig-control-h`** | `24px` | `24px` | Default UI3 inspector button & input well height |

---

## 3. Typography, Boundary States & `120ms` Canvas Motion

- **Typeface Strategy**: Figma UI3 introduced proprietary **Figma Sans** for editor chrome. This clean-room study uses open-source **`Inter`** (`--fig-font-sans`) paired with `PingFang SC` / `Noto Sans SC` (zero Songti) and **`JetBrains Mono`** (`--fig-font-mono`) for hex codes, coordinates, and variable paths.
- **Boundary States**:
  - **Loading**: `<FigmaButton loading>` embeds `<FigmaSpinner>` (`aria-busy="true"`); `<FigmaSkeleton>` renders `5px`-radius muted inspector bars.
  - **Validation Error**: `<FigmaTextField error="..." />` applies `.fig-input-well-error` (`--fig-error` border + `1px` crisp ring), `aria-invalid`, and inline error text.
  - **Focus Ring**: `.fig-focus:focus-visible` renders a crisp `2px solid var(--fig-blue)` focus ring.
- **Motion Tokens**:
  - `--fig-dur-instant`: `60ms cubic-bezier(0.2, 0, 0, 1)` — tool dock clicks & row hovers.
  - `--fig-dur-snap`: `120ms cubic-bezier(0.2, 0, 0, 1)` — selection frames, `24px` input focus, switches.
  - `--fig-dur-panel`: `180ms cubic-bezier(0.22, 1.15, 0.36, 1)` — pinned canvas comments (`.fig-pin-pop`).
  - `--fig-dur-cursor`: `260ms cubic-bezier(0.2, 0, 0, 1)` — multiplayer cursor glides.

---

## 4. Anti-Slop Redlines

- **DO NOT** paint a FigJam dot-grid behind Figma Design editors—keep `.fig-canvas` solid `#1e1e1e` (Dark) or `#e5e5e5` (Light).
- **DO NOT** bloat default inspector inputs or buttons to `28px`–`40px`—Figma UI3's unmistakable craft comes from **`24px`** (`--fig-control-h`) compact controls and `11px` tabular numerals.
- **DO NOT** reuse Light `#0d99ff`/`#9747ff` blindly in Dark Mode—use official Dark variables `#0c8ce9` (`--fig-blue`) and `#8a38f5` (`--fig-purple`).
- **DO NOT** hardcode Tailwind `bg-white` on handles or switches; consume `--fig-handle-bg` and `--fig-switch-thumb`.
- **DO NOT** embed proprietary Figma logos or Figma Sans font binaries.
