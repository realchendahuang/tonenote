# DESIGN.md — Figma UI3 Precision Design-Tool System (Full-Spec)

> Unofficial clean-room study grounded in live inspection of **`figma.com`** typography tokens and **Figma UI3**'s signature spatial workspace architecture: infinite `#1e1e1e` dot-grid canvas (`#f5f5f5` Light), floating `13px`-radius `240px` `#2c2c2c` panels (`#ffffff` Light), centered floating bottom island tool dock, ultra-compact `28px` scrubbable `11px–12px` input wells, `#0d99ff` Selection Blue bounding boxes with `8px` corner handles, `#9747ff` Component Variant Purple semantics, and snappy `120ms` canvas micro-motion.

---

## 1. Design Philosophy: Maximize the Canvas, Float the Chrome

Figma UI3 fundamentally rethinks creative tool ergonomics by detaching inspector chrome from viewport edges so the canvas breathes underneath:

1. **Floating Panels Over an Infinite Dot-Grid Canvas**:
   - Instead of wall-to-wall docked sidebars, UI3 floats the `240px` Left Layers panel, `240px` Right Properties Inspector, and bottom-center **Tool Dock Island** (`border-radius: 13px`) slightly inset over the `#1e1e1e` dark dot-grid canvas (`#f5f5f5` in Light Mode).
   - Every floating container receives a crisp dual-part elevation (`--fig-shadow-panel`: soft dark lift + `1px` crisp rim ring) so panels never bleed into dark artboards.
2. **Strict Dual-Accent Color Grammar (`#0d99ff` vs `#9747ff`)**:
   - **Selection Blue (`#0d99ff`)** signals *geometry and action*: regular Frames, vector bounding boxes, `8px × 8px` white-filled corner resize handles, bottom dimension pills (`320 × 200`), active tool dock buttons, and primary Publish CTAs.
   - **Component Purple (`#9747ff`)** signals *reusable system entities*: Master Components (`❖` 4-diamond glyph), Component Variant containers (dashed `1px` purple frame `.fig-variant-box`), linked Instances (`◇` hollow diamond), and Variable/Token badges. Never mix these two hues arbitrarily!
3. **Ultra-Compact Precision Instrument Density**:
   - Properties live inside `28px`-tall inset input wells (`.fig-input-well`, `#383838` Dark / `#f0f0f0` Light, `5px` radius) displaying `11px–12px` `Inter` tabular numerals (`font-variant-numeric: tabular-nums`) prefixed with crisp single-letter micro-labels (`X`, `Y`, `W`, `H`, `R`, `%`).
   - Clicking or dragging the prefix label scrubs numeric values directly, echoing direct manipulation across the canvas.

---

## 2. Exact Surface, Selection & Multiplayer Token Reference

| Role Token | Dark Mode (Default) | Light Mode | Usage |
| :--- | :--- | :--- | :--- |
| `--fig-canvas` | `#1e1e1e` | `#f5f5f5` | Infinite dot-grid artboard canvas |
| `--fig-panel` | `#2c2c2c` | `#ffffff` | Floating 240px Layers, Inspector & bottom Tool Dock |
| `--fig-well` | `#383838` | `#f0f0f0` | Compact `28px` property inputs, segmented wells |
| `--fig-well-hover` | `#444444` | `#e8e8e8` | Hover state for compact inspector controls |
| `--fig-ink` / `secondary` / `muted` | `#ffffff` / `#d9d9d9` / `#a6a6a6` | `#1e1e1e` / `#4a4a4a` / `#6e6e6e` | Panel headers, property values, axis labels |
| `--fig-blue` / `fg` | `#0d99ff` / `#66beff` | `#0d99ff` / `#0066cc` | Selection frames, 8px handles, active tool pill |
| `--fig-purple` / `fg` | `#9747ff` / `#c699ff` | `#8638e5` / `#7227cf` | Master Components `❖`, Variants, Instances `◇` |
| **Multiplayer Cursors** | Coral `#f24e1e` · Green `#14ae5c` · Amber `#ffcd29` · Cyan `#1abcfe` | Darkened accessible Light equivalents | Live collaborator cursor pointers & pinned comment badges |

---

## 3. Geometry, Typography & `1.25px` Tool Iconography

- **Type Stack (`--fig-font-sans`)**: `"Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", "Helvetica Neue", sans-serif` paired with `--fig-font-mono` (`"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace`) for hex colors, coordinates, and CSS variables (zero Songti on CJK).
- **UI3 Precision Type Scale**:
  - Canvas Hero Headline (Marketing/Landing): `36px–56px / 1.08`, weight `600`, tracking `-0.03em`
  - Panel Section Title: `11px`–`12px`, weight `600`, color `--fig-ink`
  - Inspector Input / Layer Row: `11.5px` (`--fig-ink`), `tabular-nums`, line-height `1.3`
  - Micro Coordinates / Shortcuts / Dimension Pills: `10.5px`–`11px`, monospace
- **Radius Ladder**:
  - `5px` (`--fig-radius-control`): `28px` input wells, compact buttons, layer row selections
  - `6px` (`--fig-radius-tool`): Active `32×32px` tool dock buttons, component variant boxes
  - `13px` (`--fig-radius-panel`): Floating Layers, Inspector, and Bottom Island Tool Dock
  - `16px` (`--fig-radius-modal`): Design System Variables / Publish modals and Team Auth dialogs
- **Iconography (`1.25px`)**: `<FigmaIcon>` calibrates `lucide-react` vector tools to `1.25px` stroke width (`14px` inspector / `16px` dock), accompanied by authentic custom SVG `<FigmaLayerGlyph>` (`frame`, `component`, `instance`, `auto-layout`, `text`, `vector`).

---

## 4. Snappy `120ms` Canvas Micro-Motion

| Token | Value | Role |
| :--- | :--- | :--- |
| `--fig-dur-instant` | `60ms cubic-bezier(0.2, 0, 0, 1)` | Tool dock clicks, layer row hover highlight |
| `--fig-dur-snap` | `120ms cubic-bezier(0.2, 0, 0, 1)` | Selection bounding box focus, inspector well border, toggle switches |
| `--fig-dur-panel` | `180ms cubic-bezier(0.22, 1.15, 0.36, 1)` | Pinned canvas comment pop (`.fig-pin-pop`), modal entrance |
| `--fig-dur-cursor` | `260ms cubic-bezier(0.2, 0, 0, 1)` | Smooth multiplayer cursor pointer interpolation |

---

## 5. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** bloat inspector inputs to `44px` consumer heights — Figma UI3's unmistakable instrument identity relies on compact `28px` input wells with `11px–12px` tabular numerals.
- **DO NOT** confuse Selection Blue (`#0d99ff`) with Component Purple (`#9747ff`) — regular artboards and action buttons use Blue; Components (`❖`), Variants, and Variable bindings use Purple.
- **DO NOT** drop floating panel borders or shadows on `#1e1e1e` — every floating panel needs crisp `1px` edge definition (`--fig-shadow-panel`) so it lifts cleanly off the dot-grid canvas.
- **DO NOT** let `240px` sidebars break `390px` mobile viewports — stack floating panels vertically with `min-w-0` on narrow screens so horizontal overflow remains strictly `0px`.
- **DO NOT** include proprietary Figma logos or Songti fonts on CJK copy.
