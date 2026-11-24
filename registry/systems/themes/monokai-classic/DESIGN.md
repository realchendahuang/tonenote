# DESIGN.md — Monokai Classic Native Code Studio (`monokai-classic`)

> Clean-room developer aesthetic movement honoring **Wimer Hazenberg's iconic 2006 Monokai color scheme** (normalized via MIT-licensed `tinted-theming/schemes` Base16 Monokai YAML) — pairing warm olive-charcoal dark surfaces (`#272822` Charcoal Canvas / `#1e1f1c` Gutter Chrome / `#2d2e27` Card / `#36372f` Tray / `#3e3d32` Active Selection) and its unmistakable syntax quintet (**Vivid Lime `#a6e22e`**, **Hot Magenta `#f92672`**, **Electric Cyan `#66d9ef`**, **Warm Amber `#fd971f`**, **Sublime Violet `#ae81ff`**, and **Classic Straw `#e6db74`**) with crisp **Monokai Light Paper** (`#fafafa` / `#f0f0ec` with deepened `#272822` ink) inside the fictional **TextCraft Studio**（织码工坊）multi-cursor editor.

---

## 1. Philosophy & Visual Thesis: Warm Olive Charcoal, Zero-Latency Craft & Instant Syntax Separation

Created by **Wimer Hazenberg in 2006** for TextMate and cemented in developer history by Sublime Text, **Monokai** remains one of the highest-signal dark color systems ever designed for reading code at speed. Its secret is chromatic restraint on the canvas paired with surgical hue separation in the foreground:

- Rather than cold blue-black (`#0b1120`) or harsh pure OLED black (`#000000`), Monokai's background sits in **warm olive-tinted dark charcoal (`#272822`)** — subtly earthy, never muddy brown like 1970s Gruvbox, and immediately calming to the eye across eight-hour editing sessions.
- Against that low-glare `#272822` stage and `#f8f8f2` alabaster prose, five high-velocity hues split code into unmistakable semantic lanes: **Hot Magenta (`#f92672`)** marks control keywords and tags, **Vivid Lime (`#a6e22e`)** lights up function and class definitions, **Electric Cyan (`#66d9ef`)** distinguishes italic storage types and built-ins, **Warm Amber (`#fd971f`)** flags parameters, **Sublime Violet (`#ae81ff`)** highlights constants, and **Classic Straw (`#e6db74`)** carries string literals.
- In bright daylight rooms, **Monokai Light Paper (`:root`)** flips the polarity onto crisp studio drafting paper (`#fafafa` main field, `#f0f0ec` recessed gutter, `#ffffff` pure cards) while preserving the exact warm-olive charcoal ink (`#272822`) and deepening every syntax hue into print-sharp olive-lime (`#436606`), crimson-magenta (`#b0124b`), deep cyan (`#0b677a`), burnt amber (`#8c4500`), and royal violet (`#5b32a8`).

### Non-Negotiable TextCraft Studio Monokai Laws

1. **Five-Step Warm Charcoal Depth (`deep` → `bg` → `card` → `surface` → `active`)**: Separate editor gutters, buffer panes, command trays, and multi-cursor selections cleanly without shadows or frosted blur. Place recessed gutters, minimap rails, and inputs in `--mnk-bg-deep` (`#1e1f1c` / `#f0f0ec`), primary canvas in `--mnk-bg` (`#272822` / `#fafafa`), cards in `--mnk-bg-card` (`#2d2e27` / `#ffffff`), secondary trays in `--mnk-bg-surface` (`#36372f` / `#f3f3ef`), and active selection lines in `--mnk-bg-active` (`#3e3d32` / `#e7e7e0`).
2. **Zero Glassmorphism & Zero Neon Halo**: Monokai belongs to lightning-fast native C++ text editors. Reject frosted blur, heavy gradient buttons, and glowing text shadows in favor of `1px` olive-slate hairlines (`--mnk-border`, `--mnk-border-strong`), `6px` panels, and `4px` crisp controls.
3. **Italic Electric Cyan Storage Types**: One of Monokai's most beloved typographic signatures is rendering `storage.type` and `variable.parameter` tokens (`function`, `interface`, `class`, `src`) in **italic monospace** (`IBM Plex Mono` italic). Support toggling italic syntax scopes live inside `<MnkEditorWindow>`.
4. **Live 4-Hue Spectrum Switching**: Developers switch the workspace's active UI accent live among **Vivid Lime** (`.mnk-accent-lime`), **Hot Magenta** (`.mnk-accent-magenta`), **Electric Cyan** (`.mnk-accent-cyan`), and **Warm Amber** (`.mnk-accent-amber`) while maintaining strict WCAG 2.1 AA contrast across every solid button and soft badge.
5. **Authentic Editor Minimap & Multi-Cursor Detail**: Pair `<MnkEditorWindow>` code buffers with a slim vertical syntax-density minimap column and optional multi-cursor highlight bands (`--mnk-bg-active` + `--mnk-accent` left border) so every screen feels unmistakably like a classic TextMate/Sublime workbench.

---

## 2. Color & Surface Hierarchy: Warm Charcoal (`.dark`) & Monokai Light (`:root`)

All visual tokens are strictly prefixed under `--mnk-*` inside `tokens.css`, with explicit `color-scheme: dark;` on `.dark` and `color-scheme: light;` on `:root`. Upstream Monokai comments (`#75715e` on `#272822`, `3.24:1`) and raw hot magenta text (`#f92672` on `#3e3d32`, `3.23:1`) fall short of strict `4.5:1` WCAG AA for small text; `monokai-classic` preserves all canonical hexes for decorative swatches/dots/borders while introducing mathematically verified `-text`, `-fill`, and `-soft` tokens so **100% of rendered combinations clear `>= 4.5:1` across both dark and light polarities**.

| Token (`tokens.css`)  | `.dark` Monokai Charcoal (Default) | `:root` Monokai Light Paper    | Studio Role                                                     |
| :-------------------- | :--------------------------------- | :----------------------------- | :-------------------------------------------------------------- |
| `--mnk-bg`            | `#272822` (Warm Charcoal)          | `#fafafa` (Drafting Paper)     | Primary viewport canvas (`.mnk-root`)                           |
| `--mnk-bg-deep`       | `#1e1f1c` (Sublime Gutter)         | `#f0f0ec` (Recessed Gutter)    | Sidebar gutters, minimap column, input wells, tab bars          |
| `--mnk-bg-card`       | `#2d2e27` (Editor Card)            | `#ffffff` (Pure Paper Card)    | Primary `6px` `.mnk-card` containers, license forms, specs      |
| `--mnk-bg-surface`    | `#36372f` (Elevated Tray)          | `#f3f3ef` (Light Paper Tray)   | Secondary `.mnk-tray` panels, tab tracks, status strips         |
| `--mnk-bg-active`     | `#3e3d32` (Active Selection)       | `#e7e7e0` (Paper Selection)    | Active code lines, multi-cursor bands, hovered table rows       |
| `--mnk-ink`           | `#f8f8f2` (Alabaster Ink)          | `#272822` (Monokai Charcoal)   | Primary headlines, source identifiers, active row titles        |
| `--mnk-ink-sub`       | `#d8d8cc` (Warm Alabaster)         | `#414239` (Charcoal Subtext)   | Secondary descriptions, package summaries, setting notes        |
| `--mnk-ink-muted`     | `#b4b2a1` (AA Calibrated Comment)  | `#5a5b50` (AA Olive Comment)   | Code comments, line numbers, parse timestamps, helper text      |
| `--mnk-border`        | `#434237` (Olive Hairline)         | `#d8d8cf` (Paper Hairline)     | Card borders, table grid rules, minimap dividers                |
| `--mnk-border-strong` | `#5c5b4d` (Control Perimeter)      | `#b6b6aa` (Crisp Control Rim)  | Input borders, outlined buttons, editor window frames           |
| `--mnk-border-faint`  | `#33342c` (Subtle Gutter Rule)     | `#e8e8e0` (Soft Paper Rule)    | Row separators and quiet interior dividers                      |
| `--mnk-lime`          | `#a6e22e` (Vivid Lime)             | `#659112` (Print Lime)         | Default Monokai accent ring, swatch dot & active caret          |
| `--mnk-lime-text`     | `#a6e22e` (AA Vivid Lime)          | `#436606` (AA Deep Olive Lime) | Functions, class names, synced badges, default active text      |
| `--mnk-lime-fill`     | `#a6e22e` (w/ `#1e1f1c` ink)       | `#436606` (w/ `#ffffff` ink)   | Solid lime CTA fill paired with `--mnk-on-lime`                 |
| `--mnk-magenta`       | `#f92672` (Hot Magenta)            | `#d9165c` (Print Crimson)      | Keyword accent ring, swatch dot & error border                  |
| `--mnk-magenta-text`  | `#ff8ab3` (AA Luminous Magenta)    | `#b0124b` (AA Deep Crimson)    | Keywords, operators, form validation alerts, redline flags      |
| `--mnk-magenta-fill`  | `#c91456` (w/ `#ffffff` ink)       | `#b0124b` (w/ `#ffffff` ink)   | Solid magenta CTA fill paired with `--mnk-on-magenta`           |
| `--mnk-cyan`          | `#66d9ef` (Electric Cyan)          | `#0e859c` (Studio Cyan)        | Storage-type indicator ring & third spectrum swatch dot         |
| `--mnk-cyan-text`     | `#66d9ef` (AA Electric Cyan)       | `#0b677a` (AA Deep Cerulean)   | Italic types, built-in classes, latency readouts                |
| `--mnk-cyan-fill`     | `#66d9ef` (w/ `#1e1f1c` ink)       | `#0b677a` (w/ `#ffffff` ink)   | Solid cyan CTA fill paired with `--mnk-on-cyan`                 |
| `--mnk-amber`         | `#fd971f` (Warm Amber)             | `#b85c00` (Burnt Amber)        | Parameter indicator ring, warning border & fourth swatch dot    |
| `--mnk-amber-text`    | `#ffad47` (AA Bright Amber)        | `#8c4500` (AA Deep Ochre)      | Function parameters, warnings, build flags                      |
| `--mnk-amber-fill`    | `#fd971f` (w/ `#1e1f1c` ink)       | `#8c4500` (w/ `#ffffff` ink)   | Solid amber CTA fill paired with `--mnk-on-amber`               |
| `--mnk-violet-text`   | `#ccb0ff` (AA Sublime Violet)      | `#5b32a8` (AA Deep Violet)     | Numeric constants, booleans (`true`/`false`), hex literals      |
| `--mnk-straw-text`    | `#e6db74` (AA Classic Straw)       | `#6e5504` (AA Warm Mustard)    | Quoted string literals, YAML values, file paths                 |
| `--mnk-accent-fill`   | `var(--mnk-lime-fill)`             | `var(--mnk-lime-fill)`         | Live-switchable CTA & active tab fill (`--mnk-on-accent`)       |
| `--mnk-accent-text`   | `var(--mnk-lime-text)`             | `var(--mnk-lime-text)`         | Live-switchable AA text highlight across every interactive view |
| `--mnk-accent-soft`   | `var(--mnk-lime-soft)`             | `var(--mnk-lime-soft)`         | Translucent soft wash for badges, active pickers & chips        |

### Semantic Surface Pairing Guide

- **Editor Window Hierarchy**: Frame `<MnkEditorWindow>` with `--mnk-bg-deep` (`#1e1f1c` / `#f0f0ec`) on its tab strip, minimap rail, and footer statusline, while keeping the central source buffer on `--mnk-bg` (`#272822` / `#fafafa`) and active selection rows on `--mnk-bg-active` (`#3e3d32` / `#e7e7e0`).
- **Soft Syntax Badges**: `<MnkBadge>` combines `1px` `--mnk-<hue>` borders with `10%–13%` `--mnk-<hue>-soft` washes and `--mnk-<hue>-text` ink so even chips nested inside active selection rows exceed `4.55:1`.
- **Dark Magenta Button Precision**: Because raw `#f92672` has an awkward mid-luminance (`0.21`) where neither black nor white easily clears `4.5:1`, solid magenta buttons use `--mnk-magenta-fill: #c91456` paired with `#ffffff` (`5.65:1`!) while preserving vivid `#f92672` on border rims and swatch dots.

---

## 3. Typography & CJK Discipline: IBM Plex Sans × Inter × IBM Plex Mono (Italic-Ready)

Monokai's readability comes from crisp geometric sans chrome surrounding an expressive monospace code plane where **italic styles distinguish types and parameters from regular identifiers**. Every stack appends explicit Simplified Chinese sans-serif fallbacks (`"PingFang SC", "Noto Sans SC", "Hiragino Sans GB"`) so bilingual Chinese/English code studios stay razor-sharp.

- **Technical Display (`--mnk-font-display`)**: `"IBM Plex Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` (`.mnk-display`) — engineered humanist geometry with crisp terminals suited for command palettes, editor headings, and bilingual release notes.
- **Workstation UI Sans (`--mnk-font-ui`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — clean, compact legibility for TextMate package registries, license inputs, and toggle descriptions.
- **Italic-Capable Monospace (`--mnk-font-mono`)**: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace` (`.mnk-mono`, `tabular-nums`) — loaded with both regular (`400;500;600;700`) and true italic (`400;500`) weights so cyan `interface`/`function` keywords and amber parameters carry Monokai's authentic TextMate italic cadence.

| Typographic Role             | Font Variable        | Size / Leading                        | Weight    | Bilingual CJK Guidance                                             |
| :--------------------------- | :------------------- | :------------------------------------ | :-------- | :----------------------------------------------------------------- |
| **Studio Hero H1**           | `--mnk-font-display` | `clamp(2rem, 4.5vw, 3.4rem)` / `1.08` | `700`     | Tight `-0.02em` Latin tracking; open `1.14` line height for CJK    |
| **Section Heading H2**       | `--mnk-font-display` | `22px–28px` / `1.2`                   | `700`     | Pair with uppercase `--mnk-font-mono` scope kicker (`11px`)        |
| **Workbench Card Title H3**  | `--mnk-font-display` | `15px–17px` / `1.3`                   | `600–700` | Concise bilingual headings with zero decorative text shadows       |
| **Interface Body Copy**      | `--mnk-font-ui`      | `13px–15px` / `1.68`                  | `400–500` | Enforce `min-w-0` on flex/grid containers for seamless CJK wrap    |
| **Editor Buffers & Scopes**  | `--mnk-font-mono`    | `11.5px–12.5px` / `1.75`              | `400–600` | True italics on cyan types / amber params; `overflow-x-auto`       |
| **Package Badges & Metrics** | `--mnk-font-mono`    | `10px–11px` / `1.3`                   | `600`     | Uppercase `tracking-[0.06em]` with strict `tabular-nums` alignment |

### Bilingual Editorial Rules

1. Keep TextMate scope selectors (`storage.type.ts`, `entity.name.function`, `source.yaml`, `Preferences.sublime-settings`) verbatim in `--mnk-font-mono` badges beside clear Simplified Chinese explanations.
2. Reserve italic styling exclusively for Latin monospace syntax tokens (`italic` class on cyan types and amber parameters) — never italicize Simplified Chinese body prose or headings, where synthetic slanting hurts stroke clarity.
3. Maintain `1.65–1.72` line height on Chinese settings copy so dense warm-charcoal and light-paper surfaces remain effortless to scan.

---

## 4. Layout Rhythm, Editor Chrome & `390px` Mobile Safety

TextCraft Studio channels the crisp horizontal efficiency of a native multi-pane code editor while guaranteeing zero horizontal overflow across `390px` smartphones, `540px` tablets, and `1200px` desktop displays.

1. **Disciplined `1200px` Editor Frame**: Wrap every scene in `max-w-[1200px] mx-auto px-4 sm:px-8` over a clean, distraction-free `.mnk-root` canvas (`--mnk-bg`).
2. **12-Column Split-Pane Ratios**: Desktop layouts (`lg:grid-cols-12`, `gap-6`) pair 7-column package benchmark tables or code buffers against 5-column Base16 YAML inspectors, multi-cursor controls, or live `Preferences.sublime-settings` exporters — collapsing cleanly to stacked full-width cards below `1024px`.
3. **Dense-Yet-Calm Rhythm (`4px` / `8px` Grid)**:
   - Section cadence: `mb-10` to `mb-12` (`40px–48px`).
   - Card padding: `p-4 sm:p-5` (`16px–20px`) with crisp `1px` `--mnk-border` boundaries.
   - Control heights: `h-8` (`32px`) compact toolbar actions, `h-10` (`40px`) primary buttons and license inputs.
4. **`390px` & `540px` Zero-Overflow Guarantee**:
   - Root wrapper applies `min-h-full w-full overflow-x-hidden`.
   - Every flex/grid container includes `min-w-0` so long scope selectors, file paths, and CLI commands truncate or scroll inside their tray instead of widening the document.
   - Package benchmark tables (`examples/workspace.tsx`) and `<MnkEditorWindow>` code planes wrap horizontally wide rows in `overflow-x-auto`; the decorative right minimap column hides cleanly (`hidden sm:flex`) on ultra-narrow viewports so code lines keep maximum readable width at `390px`.
   - `<MnkSpectrumPicker>` and `<MnkTabs>` use `flex-wrap` for effortless touch wrapping on small screens.

---

## 5. Component Rules, 7-State Boundaries & Native Motion

### Canonical Primitives (`primitives.tsx`)

- `<MnkBracketMark>`: Clean-room dual-cursor syntax bracket emblem built strictly from `--mnk-*` variables (charcoal/paper well + lime/magenta/cyan/amber syntax marks).
- `<MnkIcon>`: Calibrated `1.65px` `lucide-react` wrapper (`xs: 14px / 1.75px`, `sm: 16px / 1.65px`, `md: 18px / 1.65px`, `lg: 22px / 1.55px`).
- `<MnkSpectrumPicker>`: Accessible `role="radiogroup"` switching live among `.mnk-accent-lime`, `.mnk-accent-magenta`, `.mnk-accent-cyan`, and `.mnk-accent-amber`.
- `<MnkEditorWindow>`: Authentic TextMate/Sublime buffer shell featuring active file tab chrome (`--mnk-bg-deep`), gutter line numbers, `--mnk-bg-active` selection rows (with optional multi-cursor accent rail), optional italic cyan/amber tokens, a right-side syntax-density minimap (`hidden sm:flex`), `overflow-x-auto` code scroll, and bottom native statusline.
- `<MnkButton>`, `<MnkBadge>`, `<MnkInput>`, `<MnkToggle>`, `<MnkTabs>`, `<MnkLoader>`: Complete 7-state native editor controls built on `6px` panels, `4px` controls, and `999px` indicator pills.

### Interactive 7-State Matrix

| Component       | Default                                                                         | Hover                                               | Active / Focus-Visible                                                    | Disabled / Loading / Error                                                                |
| :-------------- | :------------------------------------------------------------------------------ | :-------------------------------------------------- | :------------------------------------------------------------------------ | :---------------------------------------------------------------------------------------- |
| **`MnkButton`** | `4px` corner, `--mnk-accent-fill` + `--mnk-on-accent` (or `tray` / `outline`)   | `92%` opacity / `--mnk-accent` border lift (`90ms`) | `2px` `--mnk-accent` focus outline (`2px` offset)                         | `disabled`: `opacity-45 cursor-not-allowed`; `loading`: `aria-busy` + `<MnkLoader>`       |
| **`MnkInput`**  | `--mnk-bg-deep` gutter well, `1px` `--mnk-border-strong`, `4px` radius          | Rim lifts to `--mnk-ink-muted`                      | `2px` `--mnk-accent` focus ring (`2px` offset)                            | `error`: `--mnk-magenta` border + `aria-invalid` + `role="alert"` in `--mnk-magenta-text` |
| **`MnkTabs`**   | `--mnk-bg-surface` track (`6px` radius), `1px` `--mnk-border`                   | Inactive label lifts to `--mnk-ink`                 | Selected tab fills `--mnk-accent-fill` with `--mnk-on-accent`             | Complete ARIA `tablist` / `tab` / `aria-selected` semantics                               |
| **`MnkToggle`** | Recessed `--mnk-bg-deep` switch pill with `1px` `--mnk-border-strong`           | Rim tints `--mnk-accent`                            | Checked track washes `--mnk-accent-soft` + solid `--mnk-accent-fill` knob | `90ms` instant native detent (`--mnk-ease-native`)                                        |
| **`MnkBadge`**  | `999px` pill, `1px` `--mnk-*` border + `--mnk-*-soft` fill + `--mnk-*-text` ink | Static scope chip (`>= 4.55:1` contrast)            | Focusable only when placed inside interactive filter controls             | Validation & parse error chips strictly consume `--mnk-magenta` / `--mnk-magenta-text`    |

### Zero-Latency Native Motion Tokens

| Token                | Value                            | Role                                                                |
| :------------------- | :------------------------------- | :------------------------------------------------------------------ |
| `--mnk-dur-snap`     | `90ms`                           | Instant button hovers, toggle flips, table row selection highlights |
| `--mnk-dur-spectrum` | `170ms`                          | Live 4-hue spectrum cross-fade & Charcoal Dark ↔ Light Paper switch |
| `--mnk-dur-toast`    | `260ms`                          | License confirmation & status reveal (`.mnk-status-reveal`)         |
| `--mnk-ease-native`  | `cubic-bezier(0.2, 0.9, 0.3, 1)` | Crisp native-application deceleration with zero bounce overshoot    |

All keyframes (`mnk-caret-blink`, `mnk-spin`, `mnk-status-reveal`) collapse cleanly to `0.01ms` and `animation-iteration-count: 1` inside `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Verification

Classic Monokai's original comment olive (`#75715e` on `#272822`, `3.24:1`) and raw hot magenta (`#f92672` on `#3e3d32`, `3.23:1`) are famous pitfalls when transferred naively into web applications — and naive light modes that copy `#a6e22e` lime or `#e6db74` straw onto `#fafafa` paper collapse below `1.5:1`. `monokai-classic` retains the authentic `#272822`, `#1e1f1c`, `#3e3d32`, `#f8f8f2`, `#a6e22e`, `#f92672`, `#66d9ef`, `#fd971f`, `#ae81ff`, and `#e6db74` palette architecture while calibrating every foreground `-text`, `-muted`, `-fill`, and `-soft` token so **100% of dark and light surface pairings clear `>= 4.5:1` WCAG 2.1 AA** (with light/dark background luminance separation of `0.935`, far above the `0.20` minimum):

- **Dark Mode (`.dark` — `#272822` Charcoal / `#1e1f1c` Gutter / `#2d2e27` Card / `#36372f` Tray / `#3e3d32` Active)**:
  - `--mnk-ink` (`#f8f8f2`): **`13.94:1`** on `#272822`, **`15.54:1`** on `#1e1f1c`, **`12.86:1`** on `#2d2e27`, **`11.29:1`** on `#36372f`, **`10.27:1`** on `#3e3d32`.
  - `--mnk-ink-sub` (`#d8d8cc`): **`10.34:1`** on `#272822`, **`8.38:1`** on `#36372f`, **`7.62:1`** on `#3e3d32`.
  - `--mnk-ink-muted` (`#b4b2a1`): **`6.95:1`** on `#272822`, **`5.63:1`** on `#36372f`, **`5.12:1`** on `#3e3d32`.
  - Calibrated `-text` syntax hues on `#272822` / `#36372f` / `#3e3d32`:
    - Vivid Lime `#a6e22e`: **`9.58:1` / `7.76:1` / `7.06:1`** (soft badge on `#3e3d32`: **`5.39:1`**)
    - Luminous Magenta `#ff8ab3`: **`6.75:1` / `5.47:1` / `4.97:1`** (soft badge on `#3e3d32`: **`4.62:1`**)
    - Electric Cyan `#66d9ef`: **`9.01:1` / `7.30:1` / `6.64:1`** (soft badge on `#3e3d32`: **`5.15:1`**)
    - Bright Amber `#ffad47`: **`8.01:1` / `6.49:1` / `5.90:1`** (soft badge on `#3e3d32`: **`4.82:1`**)
    - Sublime Violet `#ccb0ff`: **`7.94:1` / `6.43:1` / `5.85:1`** (soft badge on `#3e3d32`: **`4.90:1`**)
    - Classic Straw `#e6db74`: **`10.44:1` / `8.46:1` / `7.69:1`** (soft badge on `#3e3d32`: **`5.74:1`**)
  - Solid Native Buttons (`--mnk-on-*` on `--mnk-*-fill`): Lime **`10.68:1`** (`#1e1f1c` on `#a6e22e`), Magenta **`5.65:1`** (`#ffffff` on `#c91456`), Cyan **`10.04:1`**, Amber **`7.59:1`**, Violet **`5.82:1`**, Straw **`11.63:1`**.
- **Light Mode (`:root` — Monokai Light Paper `#fafafa` Canvas / `#f0f0ec` Gutter / `#ffffff` Card / `#f3f3ef` Tray / `#e7e7e0` Active)**:
  - `--mnk-ink` (`#272822`): **`14.24:1`** on `#fafafa`, **`14.86:1`** on `#ffffff`, **`13.36:1`** on `#f3f3ef`, **`11.96:1`** on `#e7e7e0`.
  - `--mnk-ink-sub` (`#414239`): **`9.75:1`** on `#fafafa`, **`9.15:1`** on `#f3f3ef`, **`8.19:1`** on `#e7e7e0`.
  - `--mnk-ink-muted` (`#5a5b50`): **`6.60:1`** on `#fafafa`, **`6.20:1`** on `#f3f3ef`, **`5.55:1`** on `#e7e7e0`.
  - Calibrated `-text` syntax hues on `#fafafa` / `#f3f3ef` / `#e7e7e0`:
    - Deep Olive Lime `#436606`: **`6.40:1` / `6.01:1` / `5.38:1`** (soft badge on `#e7e7e0`: **`4.70:1`**)
    - Deep Crimson Magenta `#b0124b`: **`6.63:1` / `6.22:1` / `5.57:1`** (soft badge on `#e7e7e0`: **`4.72:1`**)
    - Deep Cerulean Cyan `#0b677a`: **`6.22:1` / `5.83:1` / `5.22:1`** (soft badge on `#e7e7e0`: **`4.55:1`**)
    - Deep Burnt Amber `#8c4500`: **`6.78:1` / `6.36:1` / `5.70:1`** (soft badge on `#e7e7e0`: **`4.94:1`**)
    - Deep Royal Violet `#5b32a8`: **`8.16:1` / `7.65:1` / `6.85:1`**
    - Deep Warm Straw `#6e5504`: **`6.79:1` / `6.37:1` / `5.70:1`** (soft badge on `#e7e7e0`: **`4.97:1`**)
  - Solid Paper Buttons (`#ffffff` on `--mnk-*-fill`): Lime **`6.68:1`**, Magenta **`6.92:1`**, Cyan **`6.49:1`**, Amber **`7.08:1`**, Violet **`8.51:1`**, Straw **`7.08:1`**.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** swap Monokai's signature warm olive charcoal (`#272822` / `#1e1f1c` / `#3e3d32`) for generic cool slate (`#0f172a`) or pure `#000000` black — the warm olive undertone is what separates Monokai from every generic dark IDE.
2. **DO NOT** render raw `#75715e` comments on dark charcoal (`3.24:1` fail) or drop luminous `#a6e22e` / `#e6db74` / `#66d9ef` dark-mode syntax hues directly onto `#fafafa` light paper — always route readable copy through `--mnk-ink-muted` and `--mnk-*-text`.
3. **DO NOT** wrap classic Monokai surfaces in heavy glass blur, rainbow outer neon glow, or overly soft `20px` SaaS pill cards — keep the geometry razor-sharp (`6px` panes, `4px` controls, `1px` olive-slate hairlines).
4. **DO NOT** italicize Simplified Chinese UI copy or headings; reserve italic styling strictly for Latin monospace `storage.type` and parameter tokens inside code buffers.
5. **DO NOT** hardcode polarity-breaking dark or light hex literals inside React scenes (`primitives.tsx` or `examples/*.tsx`); consume only `var(--mnk-*)`.
6. **DO NOT** allow multi-column TextMate benchmark tables or long YAML scopes to overflow `390px` mobile screens — always pair `min-w-0` parent containers with `overflow-x-auto` wrappers and hide non-essential minimap columns on small phones.
7. **DO NOT** ignore `prefers-reduced-motion` on blinking multi-cursor carets or benchmark spinners.
