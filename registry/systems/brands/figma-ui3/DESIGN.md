# DESIGN.md — Figma UI3 Precision Design-Tool System (Official Alignment Spec)

> Unofficial clean-room study grounded in **Figma UI3**, **Figma Plugin CSS Variables** (`developers.figma.com/docs/plugins/css-variables/`), and **Figma Simple Design System (SDS)**: clean solid neutral Figma Design canvas (`#1e1e1e` Dark / `#e5e5e5` Light — never a FigJam dot-grid), floating `13px`-radius `240px` `#2c2c2c` panels (`#ffffff` Light), centered floating bottom island tool dock, signature **`24px`** compact controls & scrubbable property wells, official dual-accent variables (Dark `#0c8ce9` / `#8a38f5`; Light `#0d99ff` / `#9747ff`), and snappy `120ms` canvas micro-motion.

---

## 1. Philosophy & Visual Thesis: Maximize the Clean Canvas, Float the Chrome

Figma UI3 detaches editor chrome from viewport edges so design artboards claim maximum uninterrupted space while every inspection control stays one glance away:

1. **Pure Solid Neutral Canvas (No FigJam Dot-Grid)**:
   - Figma Design uses a calm, distraction-free **solid neutral canvas** (`.fig-canvas`: **`#1e1e1e`** in Dark Mode, **`#e5e5e5`** in Light Mode). Dot grids belong exclusively to FigJam whiteboards — never paint radial dot matrices behind Figma Design editors.
   - The `240px` Left Layers panel, `240px` Right Properties Inspector, and bottom-center **Tool Dock Island** (`--fig-radius-panel: 13px`) float cleanly over the canvas via `--fig-shadow-panel` and `--fig-shadow-dock`.
2. **Official Dual-Accent Plugin Variable Semantics**:
   - **Selection / Brand Blue (`--fig-blue`)**: `#0c8ce9` (Dark) / `#0d99ff` (Light) signals _geometry and primary editor actions_ — regular Frames, vector bounding boxes, `8px × 8px` white-filled (`--fig-handle-bg`) corner resize handles, bottom dimension pills, active tool dock buttons, and primary Publish flows.
   - **Component Purple (`--fig-purple`)**: `#8a38f5` (Dark) / `#9747ff` (Light) signals _reusable system entities_ — Master Components (`❖` 4-diamond glyph), Component Variant containers (dashed `1px` purple frame `.fig-variant-box`), linked Instances (`◇`), and Design Variable bindings.
3. **Signature `24px` Instrument Density (`--fig-control-h: 24px`)**:
   - UI3's unmistakable tactile craft lives in **`24px`-tall** inset property wells (`.fig-input-well`, `#383838` Dark / `#f0f0f0` Light, `--fig-radius-control: 5px`) and compact `24px` buttons displaying `11px` tabular numerals prefixed with scrubbable axis glyphs (`X`, `Y`, `W`, `H`, `R`, `%`).

---

## 2. Color & Surface Hierarchy (Complete Dual-Mode Token Table)

| Token (`tokens.css`)                         | Dark Mode (`.dark` Default)         | Light Mode (`:root`)                | Editor Role & Variable Alignment                                             |
| :------------------------------------------- | :---------------------------------- | :---------------------------------- | :--------------------------------------------------------------------------- |
| `--fig-canvas`                               | `#1e1e1e`                           | `#e5e5e5`                           | Pure solid Figma Design artboard canvas (`.fig-canvas`)                      |
| `--fig-panel`                                | `#2c2c2c`                           | `#ffffff`                           | Floating `240px` Layers, Properties Inspector & bottom Tool Dock             |
| `--fig-panel-elevated`                       | `#333333`                           | `#ffffff`                           | Elevated dropdown menus, comment threads, Variables modals                   |
| `--fig-well`                                 | `#383838`                           | `#f0f0f0`                           | Signature `24px` scrubbable input wells & segmented tracks                   |
| `--fig-well-hover`                           | `#444444`                           | `#e8e8e8`                           | Hover fill for `24px` property wells & `.fig-skeleton` bars                  |
| `--fig-well-active`                          | `#4d4d4d`                           | `#e2e2e2`                           | Pressed / active state inside inset inspector controls                       |
| `--fig-hover` / `--fig-active`               | `rgba(255,255,255,0.06)` / `0.11`   | `rgba(0,0,0,0.05)` / `0.09`         | Layer tree row hover & ghost icon button presses                             |
| `--fig-ink`                                  | `#ffffff`                           | `#1e1e1e`                           | Panel titles, active layer names, coordinate values                          |
| `--fig-ink-secondary`                        | `#d9d9d9`                           | `#4a4a4a`                           | Property labels, section captions, thread bodies                             |
| `--fig-ink-muted`                            | `#a6a6a6`                           | `#6e6e6e`                           | Scrubbable axis prefixes (`X`, `Y`, `W`, `H`), shortcut hints                |
| `--fig-ink-tertiary`                         | `#949494`                           | `#737373`                           | Placeholder text and inactive layer affordances                              |
| `--fig-border` / `--fig-border-strong`       | `rgba(255,255,255,0.09)` / `0.17`   | `rgba(0,0,0,0.1)` / `0.18`          | `1px` panel outlines & hovered input well borders                            |
| `--fig-divider`                              | `#3e3e3e`                           | `#e6e6e6`                           | Horizontal inspector section separators (`Auto Layout`, `Fill`, `Stroke`)    |
| `--fig-blue` / `--fig-blue-hover`            | `#0c8ce9` / `#0d99ff`               | `#0d99ff` / `#007be5`               | Selection frames, `8px` resize handles, active bottom dock pill              |
| `--fig-blue-fg` / `--fig-blue-soft`          | `#7cc4fa` / `rgba(12,140,233,0.22)` | `#0066cc` / `rgba(13,153,255,0.12)` | Accessible blue link/badge text & selected layer row wash                    |
| `--fig-blue-on-fill`                         | `#ffffff`                           | `#ffffff`                           | High-contrast icon/label ink over brand blue fills                           |
| `--fig-purple` / `--fig-purple-bright`       | `#8a38f5` / `#9747ff`               | `#9747ff` / `#a864ff`               | Master Component (`❖`), Variant dashed frame (`.fig-variant-box`), Variables |
| `--fig-purple-fg` / `--fig-purple-soft`      | `#d1a8ff` / `rgba(138,56,245,0.22)` | `#7227cf` / `rgba(151,71,255,0.11)` | Accessible purple text ink & component layer selection wash                  |
| `--fig-purple-on-fill`                       | `#ffffff`                           | `#ffffff`                           | Foreground ink on solid `--fig-purple` component pills                       |
| `--fig-green` / `--fig-green-soft`           | `#14ae5c` / `rgba(20,174,92,0.2)`   | `#0d8a4b` / `rgba(15,169,88,0.12)`  | Dev Mode Ready-for-Dev badges & resolved review checks                       |
| `--fig-error` / `--fig-error-fg`             | `#f24822` / `#ff9982`               | `#e03e1a` / `#c22e0e`               | Form validation error rings (`.fig-input-well-error`) & destructive alerts   |
| `--fig-coral` / `--fig-amber` / `--fig-cyan` | `#f24e1e` / `#ffcd29` / `#1abcfe`   | `#e5481b` / `#c27803` / `#0b8ec9`   | Multiplayer colored cursor tags & canvas critique pins                       |
| `--fig-handle-bg` / `--fig-switch-thumb`     | `#ffffff` / `#ffffff`               | `#ffffff` / `#ffffff`               | `8px × 8px` corner selection handles & toggle switch knobs                   |

---

## 3. Typography & Hierarchy: Precision `11px`–`12px` Inspector Craft

- **Interface Sans (`--fig-font-sans`)**: `"Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", "Helvetica Neue", sans-serif` — clean-room open-source replacement for proprietary Figma Sans preserving crisp `11px–12px` inspector geometry across Latin and Simplified Chinese (zero Songti).
- **Coordinate & Token Monospace (`--fig-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` — drives hex fills (`#0C8CE9`), token paths (`color/bg/brand`), CSS values, and keyboard shortcuts (`⇧A`).

| Role                          | Token                                 | Size / Line-Height   | Weight & Feature          | Editor Surface                                                      |
| :---------------------------- | :------------------------------------ | :------------------- | :------------------------ | :------------------------------------------------------------------ |
| **Modal / Showcase Title**    | `--fig-font-sans`                     | `16px–24px` / `1.25` | `600`, `-0.02em`          | Variables Publish modal header, canvas hero headings                |
| **Panel Section Header**      | `--fig-font-sans`                     | `11px–12px` / `1.35` | `600`, `0`                | `Layout`, `Appearance`, `Fill`, `Stroke`, `Effects` titles          |
| **Layer Row & Button**        | `--fig-font-sans`                     | `11px–12px` / `1.35` | `400–500`, `0`            | Layer tree rows, `24px` primary/secondary buttons                   |
| **Scrubbable Property Value** | `--fig-font-sans` / `--fig-font-mono` | `11px` / `1.2`       | `400–500`, `tabular-nums` | `X`, `Y`, `W`, `H`, corner radius, opacity inside `.fig-input-well` |
| **Canvas Dimension Pill**     | `--fig-font-mono`                     | `10px–11px` / `1.2`  | `500`, `tabular-nums`     | Centered `320 × 240` pill below selected artboard bounding box      |

---

## 4. Layout Rhythm, Floating Chrome & Radius Hierarchy

1. **Floating `240px` Three-Zone Editor Shell**:
   - Surround `.fig-canvas` with `12px` outer breathing margins cradling a `240px` floating Left Layers panel (`.fig-panel`), flexible center artboard stage (`min-w-0`), `240px` floating Right Properties Inspector (`.fig-panel`), and centered bottom floating Tool Dock Island (`.fig-dock`).
   - On narrow viewports (`< 768px` down to `390px`), stack inspector panels cleanly below the canvas with `min-w-0` and `overflow-x-auto` on variable diff tables so nothing clips horizontally.
2. **Tight `24px` Inspector Rhythm**:
   - Default control height is `--fig-control-h` (`24px`), with `--fig-control-h-lg` (`28px`) reserved strictly for modal CTAs and top-bar Share/Publish buttons.
   - Inspector sections separate via `1px solid var(--fig-divider)` with `12px` internal horizontal padding and `8px` vertical gaps between 2-column scrubbable coordinate rows (`grid-cols-2 gap-1.5`).
3. **Exact UI3 Radius & Elevation Ladder**:
   - `--fig-radius-xs` (`3px`): tiny tags, `8px` bounding-box dimension chips.
   - `--fig-radius-control` (`5px`): `24px` input wells (`.fig-input-well`), inspector buttons, `.fig-skeleton`.
   - `--fig-radius-tool` (`6px`): `32×32px` bottom dock active tool highlight pill & `.fig-variant-box`.
   - `--fig-radius-panel` (`13px`): floating `240px` Layers/Inspector panels & bottom Tool Dock Island.
   - `--fig-radius-modal` (`16px`): Variables Publish modal and Team SSO dialog (`--fig-shadow-modal`).
   - `--fig-radius-pill` (`9999px`): multiplayer cursor chips, switches, comment pin badges.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives & `1.25px` Vector Iconography

- **Primitives**: `FigmaVectorMark`, `FigmaIcon`, `FigmaLayerGlyph`, `FigmaButton`, `FigmaBadge`, `FigmaTextField`, `FigmaScrubInput`, `FigmaSelectionFrame`, `FigmaToolDock`, `FigmaMultiplayerCursor`, `FigmaSwitch`, `FigmaSegmented`, `FigmaSpinner`, and `FigmaSkeleton`.
- **Ultra-Crisp `1.25px` Vector Tool Icons**: Calibrate `FigmaIcon` (`lucide-react`) to `1.35px` at `12px` layer tree icons, `1.25px` at `14px–16px` inspector controls and bottom dock tools, and `1.3px` at `18px` modal headers. Pair with bespoke geometric `FigmaLayerGlyph` marks (`#` Frame, `❖` Component, `◇` Instance, Auto-Layout arrows).
- **Selection Bounding Box (`FigmaSelectionFrame`)**: Selected frames outline in `1px solid var(--fig-blue)` (or `--fig-purple` for Components) with four `8px × 8px` corner handles (`--fig-handle-bg` fill, `1.5px` stroke in selection accent) and a bottom-center dimension badge.

### Component State & Boundary Matrix

| Component                                 | Default                                                            | Hover                                                     | Active / Focus-Visible                                                        | Disabled / Loading / Error                                                    |
| :---------------------------------------- | :----------------------------------------------------------------- | :-------------------------------------------------------- | :---------------------------------------------------------------------------- | :---------------------------------------------------------------------------- |
| **`FigmaScrubInput` / `.fig-input-well`** | `24px` height, `--fig-well` bg, `transparent` border, `5px` radius | `--fig-well-hover` + `1px` `--fig-border-strong` (`60ms`) | `:focus-within`: `--fig-panel` bg, `1px` `--fig-blue` + `1px` blue halo       | `.fig-input-well-error`: `--fig-error` border + ring, `aria-invalid="true"`   |
| **`FigmaButton` (Primary)**               | `24px` / `28px`, solid brand fill, `--fig-blue-on-fill` ink        | `--fig-blue-hover` (`60ms`, `.fig-snap`)                  | `scale(0.97)` press; `.fig-focus`: `2px solid var(--fig-blue)` (`2px` offset) | `disabled`: `opacity: 0.45`; `loading`: `aria-busy="true"` + `<FigmaSpinner>` |
| **`FigmaToolDock` Item**                  | `32×32px`, transparent bg, `--fig-ink-secondary` icon              | `--fig-hover` wash (`60ms`)                               | Active tool: `--fig-blue` `6px` pill + `--fig-blue-on-fill` icon              | Keyboard shortcut tooltip (`V`, `F`, `T`, `C`)                                |
| **`FigmaSwitch`**                         | `--fig-well` track (`9999px`), `--fig-switch-thumb` knob           | `--fig-well-hover`                                        | Active track `--fig-blue` (`120ms` snap)                                      | `role="switch"`, `aria-checked`, `.fig-focus`                                 |
| **`FigmaSkeleton`**                       | `5px` radius bars in `--fig-well-hover`                            | —                                                         | `1400ms` calm opacity pulse (`0.45 ↔ 0.9`)                                    | Collapses under `prefers-reduced-motion: reduce`                              |

### Snappy `120ms` Canvas Micro-Motion

| Token               | Value   | Curve (`tokens.css`)                                   | Intended Interaction                                                             |
| :------------------ | :------ | :----------------------------------------------------- | :------------------------------------------------------------------------------- |
| `--fig-dur-instant` | `60ms`  | `--fig-ease-snap` (`cubic-bezier(0.2, 0, 0, 1)`)       | Tool dock clicks, layer row hovers, well hover tint                              |
| `--fig-dur-snap`    | `120ms` | `--fig-ease-snap` (`cubic-bezier(0.2, 0, 0, 1)`)       | Selection frames, `24px` input focus rings, button press (`.fig-snap`), switches |
| `--fig-dur-panel`   | `180ms` | `--fig-ease-pin` (`cubic-bezier(0.22, 1.15, 0.36, 1)`) | Pinned canvas comments reveal (`.fig-pin-pop` — sole tactile overshoot)          |
| `--fig-dur-cursor`  | `260ms` | `--fig-ease-snap` (`cubic-bezier(0.2, 0, 0, 1)`)       | Smooth multiplayer collaborator cursor glides                                    |

All transitions and animations collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Direct-manipulation tools balance compact visual density with unambiguous **WCAG 2.1 AA (`>= 4.5:1` text, `>= 3:1` non-text UI indicators)** across both `.dark` and `:root`:

- **Neutral Inspector Text Hierarchy**:
  - Dark (`.dark`): `--fig-ink` (`#ffffff`) on `--fig-panel` (`#2c2c2c`) = **`13.97:1`**; `--fig-ink-secondary` (`#d9d9d9`) on `#2c2c2c` = **`9.89:1`**; `--fig-ink-muted` (`#a6a6a6`) on `#2c2c2c` = **`5.74:1`** and inside `--fig-well` (`#383838`) = **`4.82:1`**.
  - Light (`:root`): `--fig-ink` (`#1e1e1e`) on `--fig-panel` (`#ffffff`) = **`16.67:1`**; `--fig-ink-secondary` (`#4a4a4a`) on `#ffffff` = **`8.86:1`**; `--fig-ink-muted` (`#6e6e6e`) on `#ffffff` = **`5.10:1`** (note: on `#f0f0f0` wells `#6e6e6e` sits at `4.47:1`, so keep essential text inside wells in `--fig-ink` or `--fig-ink-secondary` and reserve `--fig-ink-muted` for `X`/`Y`/`W`/`H` axis icons/affordances).
- **Selection Blue vs. Text-Bearing Primary Controls (Critical Guardrail)**:
  - Figma's official plugin canvas accent `--fig-blue` (`#0d99ff` Light, `#0c8ce9` Dark) is calibrated for **selection frames, resize outlines, and `32×32px` icon pills** (`>= 3:1` graphic UI contrast in Dark), whereas placing small `11px–12px` `#ffffff` text directly onto `#0d99ff` (`2.99:1`) or `#0c8ce9` (`3.53:1`) falls below WCAG AA `4.5:1`!
  - **Mandatory AA Rule**: Always use `--fig-blue-fg` (`#0066cc` on `#ffffff` = **`5.57:1`** in Light; `#7cc4fa` on `#2c2c2c` = **`7.40:1`** in Dark) for blue text links, badges, and selected layer labels. For text-bearing primary blue buttons, pair white text with a deepened AA blue fill (`>= 4.5:1`, e.g., `--fig-blue-fg` `#0066cc` in Light) or ensure button labels pass `>= 4.5:1`.
- **Component Purple & Error Text Pairings**:
  - Component Purple text uses `--fig-purple-fg`: **`7.22:1`** Light (`#7227cf` on `#ffffff`) and **`7.15:1`** Dark (`#d1a8ff` on `#2c2c2c`); solid purple pills with `--fig-purple-on-fill` (`#ffffff`) pass AA in both modes (**`4.51:1`** Light `#9747ff` / **`5.30:1`** Dark `#8a38f5`).
  - Validation errors use `--fig-error-fg`: **`5.69:1`** Light (`#c22e0e` on `#ffffff`) and **`6.74:1`** Dark (`#ff9982` on `#2c2c2c`).
- **Dual-Mode Token Discipline**: Never hardcode raw Light/Dark hex codes (`#2c2c2c`, `#ffffff`, `#0d99ff`) in TSX components; always reference `--fig-panel`, `--fig-handle-bg`, `--fig-switch-thumb`, and `--fig-blue-fg` so Dark ↔ Light switching stays spotless.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** paint a FigJam dot-grid behind Figma Design editors — keep `.fig-canvas` solid `#1e1e1e` (Dark) or `#e5e5e5` (Light).
2. **DO NOT** bloat default inspector inputs or buttons to `32px–40px` consumer SaaS heights — UI3's unmistakable density comes from **`24px`** (`--fig-control-h`) compact controls and `11px` tabular numerals.
3. **DO NOT** place small `#ffffff` text directly on low-contrast Light `#0d99ff` (`2.99:1`) or Dark `#0c8ce9` (`3.53:1`) backgrounds — reserve `--fig-blue` for vector selection frames/handles/dock icons and enforce `>= 4.5:1` (`--fig-blue-fg` / deepened fills) on text-bearing buttons and badges.
4. **DO NOT** reuse Light `#0d99ff` / `#9747ff` blindly in Dark Mode — respect official Dark plugin variables `#0c8ce9` (`--fig-blue`) and `#8a38f5` (`--fig-purple`).
5. **DO NOT** hardcode Tailwind `bg-white` or raw hex literals on handles, switches, or panels — consume `--fig-handle-bg`, `--fig-switch-thumb`, and `--fig-panel`.
6. **DO NOT** attach bouncy springs or hover-lift translations to layer rows, bounding boxes, or inspector panels — reserve subtle overshoot (`--fig-ease-pin`) solely for pinned canvas comments.
7. **DO NOT** embed proprietary Figma wordmarks, 5-shape logos, or Figma Sans font binaries — use clean-room `FigmaVectorMark` and open-source Inter + JetBrains Mono.
