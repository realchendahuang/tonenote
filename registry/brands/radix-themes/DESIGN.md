# DESIGN.md — Radix Themes & Radix Colors 12-Step System (Clean-Room Specification)

> Unofficial clean-room open-source token study normalized from **Radix Themes (`github.com/radix-ui/themes` & `radix-ui.com/themes`, MIT)** and **Radix Colors (`github.com/radix-ui/colors`, MIT)**. Captures the optical precision and perceptual engineering that define the Radix ecosystem: the canonical 12-step Slate neutral scale (`#FCFCFD` Light ↔ `#111113` Dark), Iris (`#5B5BD6`) and Indigo (`#3E63DD`) signature accents calibrated to WCAG 2.1 AA+, translucent glass-surface `classic` / `surface` / `soft` cards and controls, crisp micro-typography, and keyboard-first interactive workflows. All scenes illustrate the fictional clean-room design token studio **ScaleFrame Studio (标尺帧工坊)** with zero Radix trademarks.

---

## 1. Philosophy & Visual Thesis: 12-Step Perceptual Precision Meets Optical Glass Craft

Most UI color systems assign shades empirically — picking a light background here, a slightly darker border there, and hoping dark mode survives inversion. When interfaces scale into complex developer studios, multi-pane inspectors, or translucent overlays, empirical palettes inevitably fray: borders vanish against tinted cards, soft badges lose legibility in dark mode, and hover states either feel invisible or jarring.

**Radix Themes** solves this structurally by building every component directly atop **Radix Colors' 12-step perceptual scale**. Instead of naming shades by abstract weight (`100..900`), every step in the 12-step ladder carries a strict functional contract:

1. **Deterministic 12-Step Perceptual Semantics**:
   - **Steps 1–2 (`--rdx-slate-1`, `--rdx-slate-2`, `--rdx-iris-1`, `--rdx-iris-2`)**: Application canvas (`#FCFCFD` Light / `#111113` Dark) and subtle panel surfaces (`#F9F9FB` Light / `#18191B` Dark) engineered with a cool, blue-leaning Slate undertone that harmonizes organically with Iris and Indigo.
   - **Steps 3–5 (`--rdx-slate-3`..`--rdx-slate-5`, `--rdx-iris-3`..`--rdx-iris-5`)**: Rest, hover, and active/selected UI element fills (`#F0F0F3` → `#E8E8EC` → `#E0E1E6` Light; `#212225` → `#272A2D` → `#2E3135` Dark).
   - **Steps 6–8 (`--rdx-slate-6`..`--rdx-slate-8`, `--rdx-iris-6`..`--rdx-iris-8`)**: Subtle structural dividers (`6`), interactive control borders (`7`), and hover/focus border strength (`8`).
   - **Steps 9–10 (`--rdx-iris-9` `#5B5BD6`, `--rdx-iris-10`, `--rdx-indigo-9` `#3E63DD`)**: Highest-chroma solid action fills and their hover states, mathematically balanced so white foreground text maintains WCAG 2.1 AA legibility in both Light (`5.37:1` / `6.16:1`) and Dark (`5.37:1` / `4.79:1`) polarities.
   - **Steps 11–12 (`--rdx-slate-11`, `--rdx-slate-12`, `--rdx-iris-11`, `--rdx-iris-12`)**: Calibrated low-contrast secondary/muted text and razor-sharp high-contrast primary text.
2. **Material Depth Through `classic`, `surface`, and `soft`**: Rather than flat monochrome boxes, Radix Themes distinguishes interactive hierarchy through subtle optical materiality:
   - **`classic`**: Combines a vibrant solid fill (or clean panel surface) with a razor-thin top inner specular highlight and grounding bottom bevel (`--rdx-shadow-classic` / `--rdx-shadow-classic-card`), evoking physical tactile precision without dated heavy skeuomorphism.
   - **`surface`**: Translucent glass-surface cards and controls (`.rdx-glass` on `--rdx-bg-glass` with `backdrop-filter: blur(12px) saturate(140%)`) resting over whisper-soft Iris/Indigo atmospheric ambient gradients (`--rdx-glass-glow`) and crisp `1px` `--rdx-border` hairlines.
   - **`soft`**: Alpha-composited translucent washes (`--rdx-primary-soft` `rgba(91, 91, 214, 0.10)` Light / `rgba(124, 124, 240, 0.18)` Dark) that adapt naturally across both opaque and translucent surfaces while keeping `--rdx-primary-ink-soft` cleanly above `5.77:1`.
3. **Optical Micro-Typography & Keyboard Mastery**: Inspired by precision desktop software, Radix Themes favors refined `11px–13px` micro-labels, crisp `<kbd>` shortcut keycaps, `1.5px` optical icons, compact segmented switches, and zero-jitter `tabular-nums` alignment across every token readout.

---

## 2. Color & Surface Hierarchy (`tokens.css` Canonical Map)

Every 12-step Slate stop, 12-step Iris stop, Indigo accent, translucent glass plane, semantic status token, and optical shadow in `tokens.css` is paired across Light (`:root`) and Dark (`.dark`) with mathematically verified contrast ratios.

| Semantic Role                          | Token (`tokens.css`)                                                                  | Light (`:root`)                                      | Dark (`.dark`)                                            | 12-Step & Glass Material Usage                                                              |
| :------------------------------------- | :------------------------------------------------------------------------------------ | :--------------------------------------------------- | :-------------------------------------------------------- | :------------------------------------------------------------------------------------------ |
| **Slate Steps 1–2 (Canvas/Surface)**   | `--rdx-slate-1` / `--rdx-slate-2`                                                     | `#fcfcfd` / `#f9f9fb`                                | `#111113` / `#18191b`                                     | Cool-tinted app canvas (`1`) and subtle secondary card/panel planes (`2`)                   |
| **Slate Steps 3–5 (Element States)**   | `--rdx-slate-3` / `--rdx-slate-4` / `--rdx-slate-5`                                   | `#f0f0f3` / `#e8e8ec` / `#e0e1e6`                    | `#212225` / `#272a2d` / `#2e3135`                         | Segmented tracks, `<kbd>` fills, resting/hovered/active neutral controls                    |
| **Slate Steps 6–8 (Hairline Borders)** | `--rdx-slate-6` / `--rdx-slate-7` / `--rdx-slate-8`                                   | `#d9d9e0` / `#cdced6` / `#b9bbc6`                    | `#363a3f` / `#43484e` / `#5a6169`                         | Hairline card seams (`6`), input borders (`7`), hovered strong borders (`8`)                |
| **Slate Steps 9–10 (Solid Neutral)**   | `--rdx-slate-9` / `--rdx-slate-10`                                                    | `#8b8d98` / `#80838d`                                | `#696e77` / `#777b84`                                     | Decorative neutral anchors, disabled icons, scrollbar thumbs                                |
| **Slate Steps 11–12 (Neutral Text)**   | `--rdx-slate-11` / `--rdx-slate-12`                                                   | `#585c65` / `#1c2024`                                | `#b0b4ba` / `#edeef0`                                     | Calibrated muted metadata (`11`) and crisp primary typography (`12`)                        |
| **Iris Steps 1–4 (Tinted Surfaces)**   | `--rdx-iris-1` / `--rdx-iris-2` / `--rdx-iris-3` / `--rdx-iris-4`                     | `#fdfdff` / `#f8f8ff` / `#f0f1fe` / `#e6e7ff`        | `#13131e` / `#171625` / `#202248` / `#262a65`             | Iris-tinted swatch cards, active row surfaces, and soft-scale references                    |
| **Iris Steps 5–8 (Chromatic Borders)** | `--rdx-iris-5` / `--rdx-iris-6` / `--rdx-iris-7` / `--rdx-iris-8`                     | `#dadcff` / `#cbcdff` / `#b8baf8` / `#9b9ef0`        | `#303374` / `#3d3e82` / `#4a4a95` / `#5958b1`             | Pressed soft fills (`5`), chromatic dividers (`6–7`), focus/outline strokes (`8`)           |
| **Iris Steps 9–12 (Solid & Text)**     | `--rdx-iris-9` / `--rdx-iris-10` / `--rdx-iris-11` / `--rdx-iris-12`                  | `#5b5bd6` / `#5151cd` / `#4c48b8` / `#272962`        | `#5b5bd6` / `#6464db` / `#b1a9ff` / `#e0dffe`             | Signature Iris solid fills (`9–10`), AA inline links (`11`), high-contrast Iris ink (`12`)  |
| **Root & Application Canvas**          | `--rdx-bg` / `--rdx-bg-canvas`                                                        | `#fcfcfd` / `#fcfcfd`                                | `#111113` / `#111113`                                     | Primary page canvas matching Radix Slate Step 1 in both polarities                          |
| **Opaque & Translucent Glass Cards**   | `--rdx-bg-surface` / `--rdx-bg-glass`                                                 | `#ffffff` / `rgba(255, 255, 255, 0.86)`              | `#18191b` / `rgba(24, 25, 27, 0.84)`                      | `classic` opaque cards and `.rdx-glass` `surface` translucent cards over `--rdx-glass-glow` |
| **Elevated, Subtle & Hover Planes**    | `--rdx-bg-elevated` / `--rdx-bg-subtle` / `--rdx-bg-hover`                            | `#ffffff` / `#f0f0f3` / `#e8e8ec`                    | `#212225` / `#212225` / `#272a2d`                         | Floating inspector sheets, `soft` card interiors, hovered table rows                        |
| **Primary Brand & Solid Action**       | `--rdx-brand-accent` / `--rdx-primary`                                                | `#5b5bd6` / `#5b5bd6`                                | `#7c7cf0` / `#5b5bd6`                                     | `classic` and `solid` primary buttons, active switch tracks (`5.37:1` w/ white)             |
| **Primary Hover & Active**             | `--rdx-primary-hover` / `--rdx-primary-active`                                        | `#5151cd` / `#4646ba`                                | `#6464db` / `#5151cd`                                     | Hover and pressed states maintaining `>= 4.79:1` AA in Dark and `6.16:1` in Light           |
| **Ink on Primary Fill**                | `--rdx-ink-on-primary`                                                                | `#ffffff`                                            | `#ffffff`                                                 | Pure optical white label ink on Iris 9/10 across both Light and Dark                        |
| **Primary Inline & Soft Ink**          | `--rdx-primary-ink` / `--rdx-primary-ink-soft`                                        | `#4c48b8` / `#4c48b8`                                | `#b1a9ff` / `#c4beff`                                     | `outline`, `ghost`, and `soft` button text, active links, active scale indices              |
| **Alpha Soft Wash & Hover**            | `--rdx-primary-soft` / `--rdx-primary-soft-hover`                                     | `rgba(91, 91, 214, 0.1)` / `rgba(91, 91, 214, 0.16)` | `rgba(124, 124, 240, 0.18)` / `rgba(124, 124, 240, 0.26)` | Translucent `soft` button & badge backdrops verified after alpha compositing (`>= 5.77:1`)  |
| **Primary Semantic Borders**           | `--rdx-primary-border` / `--rdx-primary-border-strong`                                | `#b8baf8` / `#9b9ef0`                                | `#4a4a95` / `#7c7cf0`                                     | `surface` tinted triggers and crisp `outline` button frames                                 |
| **Secondary Indigo Accent**            | `--rdx-indigo-9` / `--rdx-indigo-10` / `--rdx-indigo-soft` / `--rdx-indigo-ink`       | `#3e63dd` / `#3a5bc7` / `#edf2fe` / `#3451b2`        | `#3e63dd` / `#5472e4` / `#1b2447` / `#9eb1ff`             | Companion Indigo `#3E63DD` tags, dual-accent telemetry pills (`--rdx-indigo-border`)        |
| **Primary & Secondary Content Ink**    | `--rdx-ink` / `--rdx-ink-secondary`                                                   | `#1c2024` / `#454952`                                | `#edeef0` / `#d2d6dc`                                     | Primary headings, table values, descriptive body text (`15.98:1` L / `16.25:1` D)           |
| **Muted & Disabled Content Ink**       | `--rdx-ink-muted` / `--rdx-ink-disabled`                                              | `#585c65` / `#8b8d98`                                | `#b0b4ba` / `#696e77`                                     | Column headers, scale role captions (`>= 5.48:1`), disabled chrome (`--rdx-ink-disabled`)   |
| **Borders & Focus Halo Edge**          | `--rdx-border` / `--rdx-border-strong` / `--rdx-border-focus`                         | `#d9d9e0` / `#b9bbc6` / `#5b5bd6`                    | `#363a3f` / `#43484e` / `#b1a9ff`                         | Glass card hairlines, input frames, active keyboard focus boundary                          |
| **Jade Success Scale**                 | `--rdx-success` / `--rdx-success-soft` / `--rdx-success-ink` / `--rdx-success-border` | `#29a383` / `#e6f7ed` / `#18794e` / `#8eceaa`        | `#29a383` / `#122b23` / `#3dd68c` / `#205745`             | AA/AAA verification badges, stable scale status, passing contrast indicators                |
| **Amber Warning Scale**                | `--rdx-warning` / `--rdx-warning-soft` / `--rdx-warning-ink` / `--rdx-warning-border` | `#ffc53d` / `#fff7e0` / `#945200` / `#f3ba63`        | `#ffc53d` / `#2e220b` / `#ffca16` / `#6b4e16`             | Scaling advisories, alpha-compositing notices, experimental token flags                     |
| **Ruby Danger Scale**                  | `--rdx-danger` / `--rdx-danger-hover` / `--rdx-danger-soft` / `--rdx-danger-ink`      | `#c4284d` / `#a81f40` / `#feebef` / `#ca244d`        | `#c4284d` / `#d13459` / `#3b1219` / `#ff949d`             | Destructive triggers (`--rdx-ink-on-danger`), inline validation (`--rdx-danger-border`)     |
| **Cyan Auxiliary Scale**               | `--rdx-cyan` / `--rdx-cyan-soft` / `--rdx-cyan-ink` / `--rdx-cyan-border`             | `#00a2c7` / `#def7f9` / `#0d6f88` / `#7dd3e4`        | `#00a2c7` / `#102a33` / `#4ccce6` / `#1e5768`             | Translucent backdrop / glass-panel tags and keyboard primitive metadata                     |
| **Classic Bevel & Glass Elevation**    | `--rdx-shadow-classic` / `--rdx-shadow-classic-card` / `--rdx-shadow-surface`         | Tactile inset bevel + luminous surface glow          | Crisp obsidian bevel + subtle Iris glass halo             | Signature Radix depth system paired with `--rdx-shadow-focus` and `--rdx-shadow-danger`     |

---

## 3. Typography & CJK Discipline

Radix Themes is distinguished by its razor-sharp optical micro-typography — compact enough to render rich 12-step token tables and keyboard command strips without clutter, yet calmly spaced so bilingual Simplified Chinese / Latin engineering teams read without visual fatigue:

- **Optical Interface Sans (`--rdx-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Tight negative letter-spacing (`-0.025em` on headings, `-0.01em` on card titles) echoes Radix Themes' signature editorial polish while PingFang SC and Noto Sans SC prevent fallback to serif Songti glyphs.
- **Scale & Telemetry Monospace (`--rdx-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Combined with `.rdx-tabular` (`font-variant-numeric: tabular-nums`) on every step number (`01..12`), contrast ratio (`5.37:1`), hex code (`#5B5BD6`), and keyboard cap (`⌘`, `↑↓`, `↵`).

| Typographic Role              | Font Stack        | Size / Weight         | Line Height | Tracking   | Radix Studio Interface Usage                                           |
| :---------------------------- | :---------------- | :-------------------- | :---------- | :--------- | :--------------------------------------------------------------------- |
| **Studio Hero Title**         | `--rdx-font-sans` | `22px–28px` / `700`   | `1.18`      | `-0.025em` | Portal headlines, primary theme showcase titles                        |
| **Glass Panel Heading**       | `--rdx-font-sans` | `14px–16px` / `600`   | `1.36`      | `-0.015em` | `classic` / `surface` card titles, 12-step inspector headers           |
| **Body & Specification Copy** | `--rdx-font-sans` | `13.5px–14px` / `400` | `1.58–1.66` | `-0.005em` | RFC commentary, scale contracts, descriptive form guidance             |
| **Micro-Control & Table**     | `--rdx-font-sans` | `11.5px–13px` / `500` | `1.42`      | `0`        | Compact button labels, segmented triggers, 12-step table cells         |
| **Step Indices & Keycaps**    | `--rdx-font-mono` | `10.5px–12px` / `500` | `1.38`      | `0.01em`   | `slate-1..12`, `iris-9`, `rgba(...)`, keyboard shortcut `<kbd>` badges |

### Bilingual CJK Pairing Rules

1. Preserve generous `1.6`–`1.68` line-height on multi-line Simplified Chinese specifications inside glass cards and RFC threads so CJK characters never crowd inline monospace token chips.
2. Add crisp spacing between Chinese text and numeric/Latin tokens (e.g., `12 阶 Slate 中性色`, `5.37:1 AA 对比度`) and never italicize CJK characters.
3. Keep button and segmented labels compact (`2–5` Chinese characters or `1–2` English words) with `whitespace-nowrap` so Radix's compact control geometry wraps cleanly on `390px` viewports.
4. Keep micro-captions (`11px`–`12px`) strictly on `--rdx-ink-muted` (`#585C65` Light / `#B0B4BA` Dark) rather than `--rdx-ink-disabled`, preserving `>= 5.48:1` legibility even at dense inspector sizes.

---

## 4. Layout Rhythm, Geometry & 390px Safety

Radix Themes balances tactile precision with luminous breathing room across desktop studios and narrow `390px` screens:

1. **Atmospheric Canvas & Glass Surface Layering**: Pages sit on `--rdx-bg-canvas` (`#FCFCFD` Light / `#111113` Dark) lightly washed by `--rdx-glass-glow` so `.rdx-glass` translucent `surface` cards visibly refract soft Iris/Indigo tone without sacrificing text contrast. Sticky top bars rest on `.rdx-glass` separated by a single `1px` `--rdx-border` hairline.
2. **Radix Themes 5-Step Radius Ladder**:
   - `--rdx-radius-1` (`3px`): Micro swatch cells, inline step badges.
   - `--rdx-radius-2` (`4px`): Compact `<kbd>` shortcut keycaps, dense tags, segmented tabs.
   - `--rdx-radius-3` (`6px`): Canonical default radius for `classic`, `solid`, `soft`, `surface`, and `outline` buttons and text inputs.
   - `--rdx-radius-4` (`8px`): Alert banners, nested inspector wells, code previews.
   - `--rdx-radius-5` (`12px`): Primary `classic` / `surface` / `soft` cards and hero showcase containers.
   - `--rdx-radius-pill` (`9999px`): Switch tracks, status indicators, and pill badges.
3. **12-Step Interactive Scale Strip Geometry**: When rendering the signature 12-step Slate or Iris ruler, use a responsive grid (`grid-cols-4 sm:grid-cols-6 lg:grid-cols-12`) so each step tile stays tappable (`>= 40px` height) on mobile while expanding into a crisp horizontal 12-column optical strip on desktop.
4. **390px / 540px Responsive Safety Contract**:
   - Every scene root enforces `w-full overflow-x-hidden`.
   - Every multi-column split layout (`lg:grid-cols-12`) collapses cleanly to single-column cards below `1024px`, with `min-w-0` on every flex/grid child so long CSS variable names or translucent `rgba(...)` strings truncate cleanly instead of causing horizontal scrollbars.
   - All variant comparison matrices and token audit tables sit inside `overflow-x-auto` containers with sensible minimum widths.
   - Segmented controls, variant bars, and filter strips use `flex-wrap` so mobile users at `390px` reach every control effortlessly.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **`ScaleFrameMark`**: Clean-room concentric graduated reticle SVG built on `--rdx-primary` and `--rdx-ink-on-primary` (zero Radix trademarks).
- **`RadixButton`**: Seven authentic variants — `classic`, `solid`, `soft`, `surface`, `outline`, `ghost`, and `danger` — across `xs | sm | md | lg` sizes with `loading` (`<RadixSpinner>`), `disabled`, `0.5px` optical `.rdx-ctrl` press feedback, and `.rdx-focus` halo rings.
- **`RadixCard`**: Three core Radix Themes card materials — `classic` (opaque surface + `--rdx-shadow-classic-card` inset bevel), `surface` (translucent `.rdx-glass` blur + hairline border + `--rdx-shadow-surface`), and `soft` (recessed Slate Step 3 fill `--rdx-bg-subtle`).
- **`RadixBadge`**: Supports `soft`, `surface`, `outline`, and `solid` appearances across `iris | indigo | neutral | success | warning | danger | cyan` scales.
- **`RadixInput`, `RadixSwitch`, `RadixSegmented`, `RadixKbd`, `RadixAlert`, and `RadixSkeleton`**: Complete keyboard-first form and feedback primitives with `.rdx-input-error`, `aria-invalid="true"`, `role="alert"`, and subtle shimmer skeletons.

### Material & Variant State Matrix

| Component                     | Default                                                                                     | Hover                                                                 | Active / Focus-Visible                                          | Disabled / Loading / Error                                                                |
| :---------------------------- | :------------------------------------------------------------------------------------------ | :-------------------------------------------------------------------- | :-------------------------------------------------------------- | :---------------------------------------------------------------------------------------- |
| **`RadixButton` (`classic`)** | `--rdx-primary` bg, `--rdx-ink-on-primary` ink, `--rdx-shadow-classic` bevel, `6px`         | Transitions to `--rdx-primary-hover` (`90ms`, `.rdx-ctrl`)            | `translateY(0.5px)` + `--rdx-primary-active`; `.rdx-focus` ring | `disabled`: `opacity-50`, `cursor-not-allowed`; `loading`: `aria-busy` + `<RadixSpinner>` |
| **`RadixButton` (`solid`)**   | Flat `--rdx-primary` fill, `--rdx-ink-on-primary` white label, clean borderless edge        | Smooth shift to `--rdx-primary-hover` (`6.16:1` L / `4.79:1` D)       | `translateY(0.5px)` + `--rdx-primary-active` + focus halo       | Crisp zero-bevel solid trigger for dense toolbars                                         |
| **`RadixButton` (`soft`)**    | Alpha `--rdx-primary-soft` wash, `--rdx-primary-ink-soft` ink, transparent border           | Deepens to `--rdx-primary-soft-hover` (`5.77:1` L / `7.02:1` D)       | `translateY(0.5px)` + `--rdx-shadow-focus`                      | Adapts seamlessly over both opaque Slate and translucent `.rdx-glass` cards               |
| **`RadixButton` (`surface`)** | `.rdx-glass` / `--rdx-bg-glass` + `1px` `--rdx-primary-border`, `--rdx-primary-ink` ink     | Washes tint with `--rdx-primary-soft` + `--rdx-primary-border-strong` | `translateY(0.5px)` + crisp Iris focus halo                     | Luminous semi-translucent secondary control                                               |
| **`RadixButton` (`outline`)** | Transparent bg, `1px` `--rdx-primary-border-strong`, `--rdx-primary-ink` label              | Gently tints interior with `--rdx-primary-soft`                       | `translateY(0.5px)` + `--rdx-shadow-focus`                      | High-legibility wireframe action across both polarities                                   |
| **`RadixCard` (`surface`)**   | `.rdx-glass` (`--rdx-bg-glass`, `blur(12px)`), `1px` `--rdx-border`, `--rdx-shadow-surface` | Hairline border subtly sharpens when interactive                      | Supports keyboard focus ring for selectable scale cards         | Preserves `>= 15.30:1` primary and `>= 5.94:1` muted contrast after compositing           |

### Motion Choreography

| Token / Keyframe                   | Timing & Curve                                                  | Role                                                                 |
| :--------------------------------- | :-------------------------------------------------------------- | :------------------------------------------------------------------- |
| `--rdx-dur-fast` + `.rdx-ctrl`     | `90ms` `--rdx-ease-standard` (`cubic-bezier(0.2, 0.8, 0.2, 1)`) | Instant bevel press (`0.5px`), button & row hover state transitions  |
| `--rdx-dur-base`                   | `140ms` `--rdx-ease-standard`                                   | Segmented indicator swaps, switch thumb glide, focus ring bloom      |
| `--rdx-dur-panel` + `rdx-panel-in` | `180ms` `--rdx-ease-standard`                                   | Translucent glass inspector panel subtle `4px` rise & scale entrance |
| `rdx-spin` / `rdx-shimmer`         | `620ms` linear / `1250ms` ease                                  | Async button spinner and 12-step table loading skeleton bars         |

All transitions, press translations, and keyframe animations collapse cleanly to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background pair across Light (`:root`) and Dark (`.dark`) — including solid hover states, translucent `.rdx-glass` cards composited over canvas, and alpha-composited `soft` badges/buttons — is mathematically verified to exceed WCAG 2.1 AA (`>= 4.5:1`):

- **Signature Iris (`#5B5BD6`) & Indigo (`#3E63DD`) Solid Fill Verification**:
  - Light `classic` / `solid`: `--rdx-ink-on-primary` (`#FFFFFF`) on `--rdx-primary` (`#5B5BD6`) = **`5.37:1` (AA)**; hover `--rdx-primary-hover` (`#5151CD`) = **`6.16:1` (AA+)**; active `--rdx-primary-active` (`#4646BA`) = **`7.38:1` (AAA)**.
  - Dark `classic` / `solid`: `--rdx-ink-on-primary` (`#FFFFFF`) on `--rdx-primary` (`#5B5BD6`) = **`5.37:1` (AA)**; hover `--rdx-primary-hover` (`#6464DB`) = **`4.79:1` (AA)** — carefully calibrated rather than raw `#6E6ADE` (`4.39:1`), ensuring hover states never dip below `4.5:1`; active `--rdx-primary-active` (`#5151CD`) = **`6.16:1` (AA+)**.
  - Companion Indigo `#3E63DD` vs `#FFFFFF` = **`5.21:1` (AA)**; Indigo soft tags score **`6.32:1`** in Light (`#3451B2` on `#EDF2FE`) and **`7.33:1`** in Dark (`#9EB1FF` on `#1B2447`).
- **Alpha-Composited Translucent `soft` & Glass `surface` Verification**:
  - Light `soft` rest (`rgba(91, 91, 214, 0.10)` composited over `#FFFFFF` → `#EFEFFB`) with `--rdx-primary-ink-soft` (`#4C48B8`) = **`6.29:1` (AA+)**; Light `soft` hover (`0.16` alpha → `#E5E5F8`) = **`5.77:1` (AA)**.
  - Dark `soft` rest (`rgba(124, 124, 240, 0.18)` composited over `#18191B` → `#2A2B41`) with `--rdx-primary-ink` (`#B1A9FF`) = **`6.57:1`** and `--rdx-primary-ink-soft` (`#C4BEFF`) = **`7.95:1` (AAA)**; Dark `soft` hover (`0.26` alpha → `#323352`) with `#C4BEFF` = **`7.02:1` (AAA)**.
  - Translucent `.rdx-glass` `surface` cards (`rgba(255, 255, 255, 0.86)` over `#FCFCFD` → `#FFFFFF` Light; `rgba(24, 25, 27, 0.84)` over `#111113` → `#17181A` Dark) preserve **`16.39:1`** / **`15.30:1`** for `--rdx-ink` and **`5.94:1`** / **`8.53:1`** for `--rdx-ink-muted`.
- **12-Step Slate Neutral Text Verification**:
  - Light: `--rdx-ink` (`#1C2024`) on `#FCFCFD` = **`15.98:1`**, on `#F0F0F3` = **`14.41:1`**; `--rdx-ink-secondary` (`#454952`) on `#F0F0F3` = **`7.93:1`**; `--rdx-ink-muted` (`#585C65`) on `#FCFCFD` = **`6.66:1`**, on `#F0F0F3` = **`6.00:1`**, on `#E8E8EC` = **`5.48:1`**.
  - Dark: `--rdx-ink` (`#EDEEF0`) on `#111113` = **`16.25:1`**, on `#18191B` = **`15.15:1`**, on `#212225` = **`13.70:1`**; `--rdx-ink-secondary` (`#D2D6DC`) on `#212225` = **`10.90:1`**; `--rdx-ink-muted` (`#B0B4BA`) on `#111113` = **`9.06:1`**, on `#212225` = **`7.64:1`**, on `#272A2D` = **`6.93:1`**.
- **Semantic Status Scale Verification**:
  - Jade Success (`4.86:1` L / `8.02:1` D), Amber Warning (`5.66:1` L / `10.16:1` D), Ruby Danger soft (`4.74:1` L / `7.75:1` D), Solid Ruby CTA (`5.59:1` rest / `7.27:1` L hover / `4.87:1` D hover), and Cyan (`5.15:1` L / `7.91:1` D).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** over-brighten Dark-mode solid Iris hover fills past `#6464DB` (such as `#6E6ADE` at `4.39:1`) with white text — every resting, hover, and pressed state MUST stay `>= 4.5:1`.
2. **NEVER** violate the 12-step perceptual role contract by placing readable text on Steps `9–10` neutral gray (`--rdx-slate-9` `#8B8D98` / `#696E77`); reserve Steps `11–12` (`--rdx-ink-muted` / `--rdx-ink`) for all readable text.
3. **NEVER** render translucent `.rdx-glass` `surface` cards over high-frequency noisy images or saturated backdrops that degrade `--rdx-ink-muted` contrast — pair `.rdx-glass` exclusively with calm Slate Step 1 canvas and subtle `--rdx-glass-glow`.
4. **NEVER** replace Radix's distinctive `classic` / `surface` / `soft` material vocabulary with flat, undifferentiated monochrome buttons or omit `<RadixKbd>` focus/keyboard affordances.
5. **NEVER** hardcode literal polarity-breaking hex values inside interactive scenes or leave 12-step matrices / variant tables without `overflow-x-auto` and `min-w-0` responsive guards, which break `390px` mobile viewports.
6. **NEVER** drop `tabular-nums` (`.rdx-tabular`) on step indices (`01..12`), scaling readouts, or contrast ratios, which creates distracting horizontal jitter during interactive inspection.
7. **NEVER** ship official Radix logos or trademarks, and never let Simplified Chinese technical prose fall back to Songti serif typefaces.
