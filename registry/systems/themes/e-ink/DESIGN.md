# DESIGN.md — E-Ink Paper / Electrophoretic Calm Computing (`e-ink`)

> Clean-room open-source aesthetic movement study paying homage to **Kindle Paperwhite / Scribe**, **reMarkable 2**, and **Daylight Computer DC-1** — translating physical microcapsule e-paper craft into distraction-free, sunlit-legible bilingual (`zh` / `en`) web interfaces.

---

## 1. Aesthetic Doctrine: Zero-Distraction Electrophoretic Paper

Unlike emissive OLED displays that shout with saturated gradients, glass blurs, and 60fps bouncing springs, an **E-Ink display is reflective physical ink suspended in microcapsules**. It emits no blue light, consumes power only when particles flip, and remains completely still until the reader deliberately turns a page or touches stylus to paper.

### Four Sacred E-Paper Laws

1. **Strict 16-Level Achromatic Grayscale (`G0`–`G15`)**: Zero hue saturation anywhere in the UI. Never use blue hyperlinks, green success badges, red error alerts, or pastel tags. Communicate hierarchy solely through carbon-ink polarity inversion (`#141413` on `#f7f5f0`), solid `1px`/`2px` frames, dotted underlines, typographic scale, and Bayer `4×4` halftone dithering.
2. **Zero Drop Shadows, Zero Smooth Gradients, Zero Blurs**: Flat reflective ink has no simulated depth. `box-shadow: none`, `backdrop-filter: none`, and smooth color gradients are strictly banned. Separate regions with razor-crisp `1px` hairlines (`--ink-border-hair`) and `1.5px` / `2px` carbon borders (`--ink-border`).
3. **Authentic 180ms Refresh Physics**: E-paper updates in discrete steps rather than fluid motion. Turning a book page, switching a notebook template, or triggering **Full Refresh (`Regal GC16`)** performs a toggleable **180ms brief monochrome inversion blink** (`filter: invert(1)` via `steps(1, end)`), purging residual ghosting. Fast sketching and scrolling switch to **Fast A2 Mode** (`45ms`, no flash).
4. **Stillness Preserves Attention & Battery**: Zero ambient background motion, zero pulsing notification dots, zero hover elevation. Every element stays motionless until interacted with.

---

## 2. Warm Matte E-Paper Light & Night Inverted Polarity

Both polarities maintain strictly achromatic, warm paper tones calibrated for high WCAG AA/AAA readability (`>= 5.5:1` across all body and muted copy).

| Token               | Light Mode (Warm Matte E-Paper) | Dark Mode (Night Inverted Paper) | Structural Role                                             |
| :------------------ | :------------------------------ | :------------------------------- | :---------------------------------------------------------- |
| `--ink-bg`          | `#eeece6`                       | `#161615`                        | Outer e-reader bezel & canvas background                    |
| `--ink-page`        | `#f7f5f0`                       | `#1e1e1c`                        | Primary reading page, notebook sheet, card body             |
| `--ink-surface`     | `#e4e2db`                       | `#272724`                        | Toolbars, hardware status bars, secondary wells             |
| `--ink-primary`     | `#141413` (Pure Carbon Ink)     | `#e8e6e0` (Inverted Paper Ink)   | Headlines, book prose, active inverted surfaces             |
| `--ink-secondary`   | `#383734`                       | `#c7c5be`                        | Long-form secondary prose (`> 9.5:1` contrast)              |
| `--ink-muted`       | `#575652`                       | `#9e9c94`                        | Captions, page counts, telemetry (`> 5.6:1`)                |
| `--ink-on-solid`    | `#f7f5f0`                       | `#141413`                        | Foreground glyph/text inside inverted buttons & active tabs |
| `--ink-border`      | `#141413`                       | `#e8e6e0`                        | Primary `1.5px` / `2px` solid structural borders            |
| `--ink-border-hair` | `#b8b6ae`                       | `#3d3d38`                        | Internal hairline rules, book dividers, list rows           |

### 16-Level Electrophoretic Ramp (`--ink-g0` … `--ink-g15`)

Real E-Ink Carta 1300 panels render 16 discrete luminance steps (4-bit grayscale). Surfaces, book cover halftone blocks, progress bars, and dithered illustrations derive exclusively from `--ink-g0` through `--ink-g15`.

---

## 3. Typography & Zero-Songti CJK Discipline

- **Book Prose (`--ink-font-book`)**: `"Newsreader", "PingFang SC", "Noto Sans SC", sans-serif`
  - Uses optical-size `Newsreader` for refined Latin literature and essays (`16px`–`22px`, line-height `1.65`–`1.95`, max reading measure `60ch`), while CJK prose renders in crisp `PingFang SC` / `Noto Sans SC` — **strictly prohibiting jagged browser default Songti (`SimSun` / `STSong`)** on UI and web reading views.
- **Interface & Controls (`--ink-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", sans-serif`
  - Crisp `12px`–`14px` geometric clarity engineered for monochrome 300 PPI toolbars, `Aa` typography drawers, and device settings.
- **Hardware Telemetry (`--ink-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`
  - `font-variant-numeric: tabular-nums` for `300 PPI`, `GC16 · 180ms`, `Page 02 / 04`, `94% · 41 DAYS`, and `4200K` frontlight readouts.

---

## 4. Monochrome Iconography & Bayer Halftone Textures

- **`EInkIcon` (`1.5px` stroke)**: Wraps `lucide-react` icons at crisp monochrome stroke weights (`14px / 1.6px`, `16px / 1.5px`, `18px / 1.5px`, `22px / 1.4px`). Active buttons and selected tools flip directly into **polarity inversion** (solid `--ink-primary` tile with `--ink-on-solid` glyph).
- **Halftone Dither Patterns (`.ink-dither-light`, `.ink-dither-dense`)**: Replace colorful thumbnails and shaded gradients with 1-bit stippled dot screens reminiscent of printed woodcuts, classic MacPaint, and high-DPI e-reader cover art.
- **Tactile Paper Templates**: `.ink-paper-ruled` (32px ruled ledger lines), `.ink-paper-dot` (20px architectural dot grid), and `.ink-paper-grid` (24px millimeter graph sheet) turn the workspace into a quiet digital notebook.

---

## 5. Electrophoretic Motion & Refresh Signature

| Mode                        | Token                       | Behavior                                                         | Use Case                                                              |
| :-------------------------- | :-------------------------- | :--------------------------------------------------------------- | :-------------------------------------------------------------------- |
| **Instant Polarity**        | `0ms` (`--ink-dur-instant`) | Immediate black/white inversion with zero transition curve       | Buttons, toggles, tabs, bookmarks, highlights                         |
| **Fast A2 Update**          | `45ms steps(1, end)`        | Brief crisp step-opacity snap without full inversion             | Freehand sketching, live font sliders, rapid list filters             |
| **Regal GC16 Full Refresh** | `180ms steps(1, end)`       | Authentic brief monochrome inversion flash (`filter: invert(1)`) | Page turns, chapter switches, template changes, manual ghosting purge |

- Always expose a visible user toggle (`Flash ON/OFF`) and honor `@media (prefers-reduced-motion: reduce)` by collapsing the flash animation to `0.01ms` with `filter: none`.

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** introduce ANY chromatic accent color (no blue links, no red badges, no green battery icons, no orange warmth glows).
- **DO NOT** apply `box-shadow`, `backdrop-filter: blur()`, or smooth linear/radial color gradients to cards, buttons, or modals.
- **DO NOT** use bouncy springs, hover scale-lifts, smooth 300ms color fades, or auto-scrolling carousels — keep the paper quiet and still.
- **DO NOT** use bare `serif` fallback on CJK UI text (which triggers thin, uneven browser Songti). Always pair `Newsreader` with `"PingFang SC", "Noto Sans SC", sans-serif`.
