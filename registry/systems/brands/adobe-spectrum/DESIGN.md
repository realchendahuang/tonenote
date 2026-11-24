# DESIGN.md — Adobe Spectrum 2 Creative-Suite Design System

> Clean-room open-source token normalization study grounded in **Adobe Spectrum 2** (`adobe/spectrum-design-data` W3C DTCG JSON and `adobe/spectrum-css`, both `Apache-2.0`). Models the four-step achromatic neutral surface hierarchy, cobalt-indigo focus grammar (`#3b63fb` / `#5c85ff`), dual pill-versus-action-button geometry, and precision creative asset inspector workflows under the fictional studio **ChromaForge Studio** (色域工坊). Proprietary Adobe Clean typefaces and official Adobe trademarks are fully replaced with open web fonts and geometric studio marks.

---

## 1. Philosophy: Achromatic Precision Around Color-Critical Craft

Creative software interfaces live next to photography, wide-gamut Display P3 vector artwork, LUT color wheels, and typography specimens. If the application chrome carries blue-tinted grays or heavy decorative gradients, the human visual system experiences simultaneous contrast illusions that distort color grading judgments. Spectrum 2 solves this through four architectural pillars:

1. **Zero-Tint Four-Step Neutral Surfaces**: Every canvas, inspector panel, tool rail, and recessed slider track sits on strictly achromatic neutral grays (`#ffffff → #f8f8f8 → #f3f3f3 → #e9e9e9` in Light; `#1b1b1b → #222222 → #2c2c2c → #393939` in Dark). The interface stays perceptually neutral so the artwork inside `--spc-bg-artboard` commands 100% of chromatic attention.
2. **Dual-Track Geometry (Pill CTAs vs. `8px` Studio Tools)**: Spectrum 2 modernized primary workflow calls-to-action (`Export Artboard`, `Publish Library`, `Approve Proof`) into unmistakable **full-pill (`--spc-radius-pill: 9999px`)** buttons with generous horizontal padding, while dense tool rails, blend-mode toggles, and property inspector buttons remain compact **`8px` (`--spc-radius-md`)** action buttons so grids align cleanly.
3. **Cobalt-Indigo Focus & Interactive Signal**: Rather than scattering saturated colors across headers, `--spc-accent` (`#3b63fb` Light / `#5c85ff` Dark) is reserved for active primary pills, selected canvas layers, slider fills, and crisp two-ring keyboard focus indicators (`--spc-shadow-focus`).
4. **Precision Inspector Ergonomics**: Creative assets require fast numerical manipulation (`X`, `Y`, `W`, `H`, `Opacity`, `Blend Mode`, `Color Profile`) without modal interruption. Sliders, monospaced numeric readouts (`.spc-tabular`), and collapsible inspector groups keep live adjustments immediate and deterministic.

---

## 2. Color & Surface Hierarchy (`:root` Light + `.dark` Neutral Charcoal)

Every surface, border, ink, and semantic badge token in `tokens.css` is normalized for dual-polarity fidelity and verified to meet or exceed **WCAG 2.1 AA (`>= 4.5:1`)** for all readable text pairings:

| Semantic Role                       | CSS Token (`tokens.css`)                                        | Light Mode (`:root`, Default)         | Dark Mode (`.dark`)                     | Studio Usage                                             |
| :---------------------------------- | :-------------------------------------------------------------- | :------------------------------------ | :-------------------------------------- | :------------------------------------------------------- |
| **Base Workspace Canvas**           | `--spc-bg`                                                      | `#f8f8f8`                             | `#1b1b1b`                               | Root studio viewport and tool chrome backdrop            |
| **Elevated Panel (Gray 25 / L1)**   | `--spc-layer-1`                                                 | `#ffffff`                             | `#222222`                               | Property inspectors, primary cards, review modals        |
| **Secondary Inset (Gray 75 / L2)**  | `--spc-layer-2`                                                 | `#f3f3f3`                             | `#2c2c2c`                               | Left tool rails, secondary tabs, input wells             |
| **Recessed Track (Gray 100 / L3)**  | `--spc-layer-3`                                                 | `#e9e9e9`                             | `#393939`                               | Slider tracks, active neutral wells, skeleton bars       |
| **Pressed Surface (Gray 200 / L4)** | `--spc-layer-4`                                                 | `#e1e1e1`                             | `#494949`                               | Pressed neutral controls and strong divider fills        |
| **Artboard Stage**                  | `--spc-bg-artboard`                                             | `#efefef`                             | `#141414`                               | Recessed framing stage surrounding live vector artwork   |
| **Primary Cobalt Accent**           | `--spc-accent`                                                  | `#3b63fb`                             | `#5c85ff`                               | Primary pill CTA fill, active sliders, selected pins     |
| **Accent Hover / Active**           | `--spc-accent-hover` / `--spc-accent-active`                    | `#274dea` / `#1d3fd4`                 | `#7ca0ff` / `#4771f5`                   | Interactive pointer hover and pressed CTA states         |
| **Accent Soft Wash**                | `--spc-accent-soft`                                             | `#edf1ff`                             | `#222b44`                               | Active tool-rail highlight, selected asset ring wash     |
| **Accent Readable Ink**             | `--spc-accent-ink`                                              | `#2144d6`                             | `#94b4ff`                               | Inline links, active tab labels, badge text on soft fill |
| **Ink on Accent Fill**              | `--spc-ink-on-accent`                                           | `#ffffff`                             | `#091026`                               | Button label & icon ink over `--spc-accent`              |
| **Keyboard Focus Ring**             | `--spc-focus` / `--spc-focus-halo`                              | `#3b63fb` / `rgba(59, 99, 251, 0.24)` | `#7ca0ff` / `rgba(124, 160, 255, 0.34)` | High-visibility `:focus-visible` halo & input glow       |
| **Positive Status**                 | `--spc-positive` / `--spc-positive-soft` / `--spc-positive-ink` | `#077d4d` / `#e6f7ef` / `#076a41`     | `#34c384` / `#183328` / `#6ee0a8`       | Proof approved, color profile synced, export ready       |
| **Notice / Warning**                | `--spc-notice` / `--spc-notice-soft` / `--spc-notice-ink`       | `#c46d00` / `#fef3e1` / `#8a4b00`     | `#eba026` / `#382a16` / `#f7c266`       | Out-of-gamut CMYK warning, missing linked font alert     |
| **Negative / Destructive**          | `--spc-negative` / `--spc-negative-soft` / `--spc-negative-ink` | `#d73220` / `#fdecec` / `#b41d1d`     | `#f76d63` / `#3d1e20` / `#ff9b95`       | Validation errors, destructive asset purge actions       |
| **Studio Magenta Tag**              | `--spc-magenta` / `--spc-magenta-soft` / `--spc-magenta-ink`    | `#c9257e` / `#fcebf4` / `#9b1c64`     | `#ee6bb3` / `#3b1d30` / `#f598cc`       | Review annotation pins, spot-color swatch highlights     |
| **Primary Content Ink**             | `--spc-ink`                                                     | `#131313`                             | `#f2f2f2`                               | Headings, layer names, primary input text                |
| **Secondary Content Ink**           | `--spc-ink-secondary`                                           | `#464646`                             | `#c8c8c8`                               | Inspector property labels, prose descriptions            |
| **Muted Metadata Ink**              | `--spc-ink-muted`                                               | `#595959`                             | `#b4b4b4`                               | Timestamps, pixel units (`px`), keyboard shortcut hints  |
| **Disabled Ink**                    | `--spc-ink-disabled`                                            | `#8f8f8f`                             | `#757575`                               | Inactive controls (never used for readable body copy)    |
| **Structural Borders**              | `--spc-border` / `--spc-border-strong`                          | `#dadada` / `#b8b8b8`                 | `#3a3a3a` / `#565656`                   | `1px` panel edges, table hairlines, input outlines       |
| **Semantic Borders**                | `--spc-border-focus` / `--spc-border-negative`                  | `#3b63fb` / `#d73220`                 | `#7ca0ff` / `#f76d63`                   | Focused field perimeter and invalid form field outline   |

---

## 3. Typography & CJK Discipline

Spectrum 2 balances editorial clarity in studio overview headings with compact, high-density inspector typography that remains crisp across bilingual English and Simplified Chinese UIs:

- **Primary UI Stack (`--spc-font-sans`)**: `"Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif`. Clean humanist-geometric terminals echo Spectrum 2's friendly clarity while ensuring Simplified Chinese inspector controls (`不透明度`, `混合模式`, `色彩配置文件`) render cleanly without falling back to legacy Songti.
- **Coordinate & Color Readout Stack (`--spc-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Strictly paired with `.spc-tabular` (`font-variant-numeric: tabular-nums`) on pixel dimensions (`1440 × 900`), hex values (`#3B63FB`), ICC profile IDs, opacity percentages (`88%`), and keyboard shortcuts (`⌘K`).

| Role                         | Token             | Size / Line-Height   | Weight | Studio Context                                                 |
| :--------------------------- | :---------------- | :------------------- | :----- | :------------------------------------------------------------- |
| **Studio Display Heading**   | `--spc-font-sans` | `28px–40px` / `1.14` | `700`  | Overview hero headlines (`-0.025em` Latin / `0em` CJK)         |
| **Panel & View Title**       | `--spc-font-sans` | `16px–20px` / `1.3`  | `700`  | Inspector workspace headers, review board titles               |
| **Section / Group Label**    | `--spc-font-sans` | `12px–14px` / `1.4`  | `600`  | Collapsible inspector headings (`Transform`, `Fill`, `Export`) |
| **Body & Review Prose**      | `--spc-font-sans` | `13px–14px` / `1.65` | `400`  | Feedback comments, settings guidance (`1.68` for CJK copy)     |
| **Compact Caption / Helper** | `--spc-font-sans` | `11px–12px` / `1.45` | `500`  | Field hints, asset dimensions, review timestamps               |
| **Monospace Telemetry**      | `--spc-font-mono` | `11px–13px` / `1.45` | `500`  | Hex color codes, coordinates, blend ratios (`.spc-tabular`)    |

---

## 4. Layout Rhythm, Radius Grammar & 390px Mobile Safety

Spectrum 2 uses an `8px` spatial cadence (`8px / 12px / 16px / 24px`) paired with clearly stratified corner radii so users distinguish primary workflows from dense tool controls at a glance:

| Token               | Value    | Application                                                                     |
| :------------------ | :------- | :------------------------------------------------------------------------------ |
| `--spc-radius-xs`   | `4px`    | Color swatch chips, inline code tokens, skeleton bars                           |
| `--spc-radius-sm`   | `6px`    | Compact status badges, review pin pills, micro tags                             |
| `--spc-radius-md`   | `8px`    | Studio ActionButtons, text inputs, tool-rail icons, slider wells                |
| `--spc-radius-lg`   | `12px`   | Inspector panels, asset preview cards, elevated surfaces (`--spc-shadow-panel`) |
| `--spc-radius-xl`   | `16px`   | Floating review popovers, hero stage frames (`--spc-shadow-popover`)            |
| `--spc-radius-pill` | `9999px` | Signature Spectrum 2 primary, secondary, and negative CTA buttons & switches    |

**Mobile & Narrow-Viewport (`390px` / `540px`) Discipline**:

- Wrap every root scene in `w-full overflow-x-hidden` and place `min-w-0` on every flex or CSS grid column (`lg:col-span-*`) so long ICC profile identifiers or asset filenames truncate cleanly instead of blowing out horizontal scroll.
- Keep desktop 3-column studio layouts (`tool rail + artboard grid + right inspector`) gracefully collapsing to single-column stacked panels below `lg` (`1024px`), with tool rails switching to `flex-wrap` horizontal strips on mobile.
- Wrap all multi-column license, export preset, and seat tables inside `overflow-x-auto` containers with `min-w-[540px]` inner tables so narrow viewports scroll tables cleanly without breaking page layout.

---

## 5. Component Rules, 7-State Interactive Matrix & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- `ChromaForgeMark`: Clean-room geometric layered prism studio mark using `--spc-accent` and `--spc-magenta`.
- `SpectrumIcon`: Calibrated `lucide-react` wrapper (`xs: 12px`, `sm: 14px`, `md: 16px`, `lg: 20px`) with balanced `1.75px` studio stroke width.
- `SpectrumButton`: Full-pill (`--spc-radius-pill`) workflow CTA supporting `accent`, `secondary`, `quiet`, and `negative` variants plus `loading` (`SpectrumSpinner`) and `disabled` states.
- `SpectrumActionButton`: Compact `8px` (`--spc-radius-md`) toggleable studio tool button for toolbars, alignment switches, and inspector actions (`selected` highlights into `--spc-accent-soft` + `--spc-accent-ink`).
- `SpectrumPanel`: Neutral surface container supporting `level={1 | 2}` and `elevated` shadow (`--spc-shadow-panel` / `--spc-shadow-popover`).
- `SpectrumBadge`: AA-verified semantic status pill (`accent`, `positive`, `notice`, `negative`, `magenta`, `neutral`) with optional pulse dot (`.spc-pulse`).
- `SpectrumTextField`, `SpectrumSlider`, `SpectrumSwitch`, `SpectrumSpinner`, and `SpectrumSkeleton`.

### 7-State Interactive Matrix

| Control                     | Default                                                          | Hover                               | Active / Selected                                                                            | Focus-Visible                                                                              | Loading / Disabled / Error                                                                                                                                 |
| :-------------------------- | :--------------------------------------------------------------- | :---------------------------------- | :------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`SpectrumButton` (Pill)** | `--spc-accent` fill, `--spc-ink-on-accent` text, `9999px` pill   | `--spc-accent-hover` (`130ms`)      | `scale(0.985)` via `.spc-btn-motion`                                                         | `.spc-focus-ring`: `2px` inner gap + `2px` `--spc-focus` outer halo (`--spc-shadow-focus`) | `loading`: `aria-busy="true"` + `SpectrumSpinner`; `disabled`: `opacity-45 cursor-not-allowed`                                                             |
| **`SpectrumActionButton`**  | `--spc-layer-2` or transparent, `8px` radius (`--spc-radius-md`) | `--spc-layer-3` neutral wash        | `selected`: `--spc-accent-soft` fill + `--spc-accent-ink` text + `--spc-border-focus` border | `.spc-focus-ring` double halo                                                              | `disabled`: `opacity-45`, zero scale press                                                                                                                 |
| **`SpectrumTextField`**     | `--spc-layer-1` bg, `1px` `--spc-border-strong`, `8px` radius    | `--spc-border-strong` crisp outline | `.spc-input-shell:focus-within`: `--spc-border-focus` + `--spc-focus-halo`                   | Full shell focus highlight                                                                 | `error`: `aria-invalid="true"`, `.spc-input-error` (`--spc-border-negative` + `--spc-shadow-negative`), inline `role="alert"` copy in `--spc-negative-ink` |
| **`SpectrumSwitch`**        | `--spc-layer-3` pill track, `--spc-layer-1` thumb                | `--spc-layer-4` track tint          | Checked: `--spc-accent` track with smooth `130ms` thumb translation                          | `.spc-focus-ring`                                                                          | `disabled`: muted track & `cursor-not-allowed`                                                                                                             |

### Motion Tokens & Reduced-Motion Safety

| Token                 | Value                        | Role                                                                                |
| :-------------------- | :--------------------------- | :---------------------------------------------------------------------------------- |
| `--spc-dur-fast`      | `130ms`                      | Pill buttons, ActionButton toggles, swatch selection, switch thumbs                 |
| `--spc-dur-normal`    | `180ms`                      | Floating review popovers and inspector cards (`.spc-popover-in` / `spc-popover-in`) |
| `--spc-dur-panel`     | `240ms`                      | Artboard preview transitions and tab swaps                                          |
| `--spc-ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Crisp studio settle with zero distracting bounce                                    |
| `--spc-ease-io`       | `ease-in-out`                | Opacity pulse (`spc-pulse`) and loading shimmer (`spc-shimmer`)                     |

All animations (`spc-popover-in`, `spc-spin`, `spc-shimmer`, `spc-pulse`) and transitions collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Verification

Every ink, button, and semantic badge pair in `tokens.css` is mathematically audited across both `:root` (Light) and `.dark` (Dark) polarities:

- **Light Mode (`:root`)**:
  - `--spc-ink` (`#131313`) on `--spc-bg` (`#f8f8f8`) = **`17.50:1`** (AAA); `--spc-ink-secondary` (`#464646`) on `--spc-layer-2` (`#f3f3f3`) = **`8.51:1`**; `--spc-ink-muted` (`#595959`) on `--spc-layer-2` (`#f3f3f3`) = **`6.31:1`** and on `--spc-layer-3` (`#e9e9e9`) = **`5.77:1`**.
  - Primary pill CTA: `--spc-ink-on-accent` (`#ffffff`) on `--spc-accent` (`#3b63fb`) = **`4.81:1`** (AA).
  - Semantic soft badges: Accent `--spc-accent-ink` (`#2144d6`) on `--spc-accent-soft` (`#edf1ff`) = **`6.51:1`**; Positive `#076a41` on `#e6f7ef` = **`6.01:1`**; Notice `#8a4b00` on `#fef3e1` = **`6.19:1`**; Negative `#b41d1d` on `#fdecec` = **`5.87:1`**; Magenta `#9b1c64` on `#fcebf4` = **`6.68:1`**.
- **Dark Mode (`.dark`)**:
  - `--spc-ink` (`#f2f2f2`) on `--spc-bg` (`#1b1b1b`) = **`15.39:1`** (AAA); `--spc-ink-secondary` (`#c8c8c8`) on `--spc-layer-2` (`#2c2c2c`) = **`8.35:1`**; `--spc-ink-muted` (`#b4b4b4`) on `--spc-layer-3` (`#393939`) = **`5.57:1`**.
  - Primary pill CTA: `--spc-ink-on-accent` (`#091026`) on `--spc-accent` (`#5c85ff`) = **`5.62:1`** (AA — never use `#ffffff` over bright `#5c85ff`!).
  - Semantic soft badges: Accent `#94b4ff` on `#222b44` = **`6.83:1`**; Positive `#6ee0a8` on `#183328` = **`8.35:1`**; Notice `#f7c266` on `#382a16` = **`8.51:1`**; Negative `#ff9b95` on `#3d1e20` = **`7.38:1`**; Magenta `#f598cc` on `#3b1d30` = **`7.30:1`**.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** tint Spectrum's neutral grays with blue, purple, or warm cream casts — creative studio surfaces (`--spc-bg`, `--spc-layer-1`, `--spc-layer-2`, `--spc-layer-3`) MUST remain strictly achromatic so designers can evaluate artwork colors accurately.
2. **NEVER** make tool-rail ActionButtons full-pill (`9999px`) or square off primary CTAs to `0px` — preserve Spectrum 2's clear geometric split between `9999px` pill workflow CTAs (`--spc-radius-pill`) and `8px` tool controls (`--spc-radius-md`).
3. **NEVER** put pure white text (`#ffffff`) on dark-mode Cobalt Accent (`#5c85ff`) — always pair `--spc-accent` with `--spc-ink-on-accent` (`#ffffff` in Light, `#091026` in Dark).
4. **NEVER** use raw warning orange (`--spc-notice`) or light gray (`--spc-ink-disabled`) for readable body or label text — always route through `-ink` tokens (`--spc-notice-ink`, `--spc-ink-muted`).
5. **NEVER** hardcode polarity-breaking hex fills (`bg-white`, `text-black`, `bg-[#f8f8f8]`) inside interactive scenes — every surface and text color must flow through `--spc-*` custom properties.
6. **NEVER** wrap artboard coordinates, hex color values, or opacity percentages in proportional numerals — enforce `--spc-font-mono` and `.spc-tabular` so dragging sliders never jitters adjacent labels.
7. **NEVER** embed proprietary Adobe logos, Creative Cloud icons, or Adobe Clean font files — keep all studio emblems clean-room (`ChromaForgeMark`) and fonts strictly open-source.
