# DESIGN.md — Solarized Precision Scientific Workstation (`solarized-precision`)

> Clean-room aesthetic movement specification rooted in **Ethan Schoonover's CIELAB-symmetric sixteen-color Solarized architecture** — unifying warm daylight solar parchment (`#fdf6e3` / `#eee8d5`), nocturnal deep teal-slate (`#002b36` / `#073642`), eight perceptually balanced scientific accent hues, optical `6px` instrument cards, and long-form bilingual (`zh` / `en`) technical reading ergonomics under the fictional **HelioLab Scientific**（曦尺科研工作台）workbench.

---

## 1. Philosophy & Visual Thesis: Perceptual CIELAB Symmetry Without Glare

Most dual-mode themes treat Light Mode and Dark Mode as unrelated skins — blinding pure white `#ffffff` during the day and harsh pitch black `#000000` at night. **Solarized Precision** descends from Ethan Schoonover's mathematical 2011 breakthrough: anchoring both light and dark workspaces on symmetric `L*` steps in the **CIELAB perceptual color space** so switching between daylight research and late-night computation preserves identical relative visual weight, accent salience, and eye comfort.

Rather than chasing flashy neon bloom or decorative glass gradients, Solarized Precision treats the browser viewport as an **optical bench and archival research folio**. Subtle warm cream paper tones (`--sol-bg: #fdf6e3`) absorb harsh ambient reflections during eight-hour reading sessions, while deep marine-slate (`--sol-bg: #002b36`) eliminates stark white-on-black halation when analyzing telemetry in dim laboratories.

### Non-Negotiable Optical Workstation Laws

1. **Symmetric Four-Tier Surface Elevation (`bg` → `card` → `highlight` → `recess`)**: Never flatten data tables, code cells, and marginalia notes onto one uniform tone. Use `--sol-bg` as the primary field with faint `48px` calibration gridlines (`.sol-root`), `--sol-bg-card` for active reading sheets and forms (`.sol-card`), `--sol-bg-highlight` for recessed instrument trays and active highlight bands (`.sol-panel`), and `--sol-bg-recess` for terminal gutters and notebook header chrome.
2. **Dual-Layer Accent Discipline (Canonical Swatch vs. AA Text Token)**: Classic Solarized accent hexes (`#2aa198`, `#268bd2`, `#cb4b16`, `#859900`, `#b58900`) remain iconic for border highlights, chart series, and optical channel dots (`--sol-cyan`, `--sol-blue`, `--sol-orange`), while every readable label, syntax capture, badge, and CTA fill resolves through its WCAG 2.1 AA-calibrated sibling (`--sol-cyan-text`, `--sol-blue-text`, `--sol-violet-text`, `--sol-orange-text`, `--sol-accent-fill`).
3. **Live 4-Channel Optical Switching**: Analysts can re-key their workstation focus among **Cyan** (`.sol-accent-cyan`), **Blue** (`.sol-accent-blue`), **Violet** (`.sol-accent-violet`), and **Orange** (`.sol-accent-orange`) without breaking polarity contrast or visual harmony.
4. **Long-Form Editorial Serif × Tabular Monospace Counterpoint**: Combine `Newsreader` (`.sol-serif`) for scientific headings, theorems, and monograph titles with `IBM Plex Mono` (`.sol-mono`) for equations, CIELAB coordinates, Julia/Python cells, and numeric matrices, bound together by neutral `IBM Plex Sans` + CJK sans UI chrome.

---

## 2. Color & Surface Hierarchy: CIELAB Light (`:root`) & Dark (`.dark`) Architecture

All semantic tokens live exclusively under the `--sol-*` namespace in `tokens.css` with explicit `color-scheme: light;` on `:root` and `color-scheme: dark;` on `.dark`. Every text, badge, syntax, and button token is calibrated to exceed WCAG 2.1 AA across all surface steps.

| Token (`tokens.css`)  | `:root` Light (Solar Parchment — Default) | `.dark` Dark (Nocturnal Teal-Slate) | Workstation Role                                        |
| :-------------------- | :---------------------------------------- | :---------------------------------- | :------------------------------------------------------ |
| `--sol-bg`            | `#fdf6e3` (Base3 Parchment)               | `#002b36` (Base03 Deep Slate)       | Primary viewport canvas with subtle calibration grid    |
| `--sol-bg-highlight`  | `#eee8d5` (Base2 Sand)                    | `#073642` (Base02 Elevated Teal)    | Highlight trays, segmented tabs, marginalia panels      |
| `--sol-bg-card`       | `#fffdf5` (Bright Ivory Folio)            | `#052f3a` (Instrument Panel Slate)  | Primary `.sol-card` containers, forms, matrix cards     |
| `--sol-bg-recess`     | `#e5dec9` (Warm Gutter Linen)             | `#00212b` (Abyssal Gutter Chrome)   | Notebook titlebars, input wells, recessed log strips    |
| `--sol-ink`           | `#3d5259` (Calibrated Deep Slate)         | `#c0cfd0` (Soft Optical Silver)     | Primary headlines, monograph prose, active table rows   |
| `--sol-ink-sub`       | `#4b6168` (Calibrated Slate Sub)          | `#9fb0b1` (Solarized Base1+)        | Body descriptions, abstracts, technical explanations    |
| `--sol-ink-muted`     | `#50646b` (AA Caption Slate)              | `#8ca0a2` (Calibrated Base0+)       | Line numbers, timestamps, footnotes, equation labels    |
| `--sol-border`        | `#d8d0ba` (Parchment Hairline)            | `#144856` (Slate Hairline)          | Card frames, table cell dividers, toolbar seams         |
| `--sol-border-strong` | `#bdb49c` (Calibrated Rule)               | `#255d6c` (Active Calibration Rule) | Input borders, outlined buttons, active window frames   |
| `--sol-border-faint`  | `#e7e0cb` (Grid Mesh Line)                | `#0d3c48` (Nocturnal Grid Mesh)     | `48px` optical background grid & subtle row separators  |
| `--sol-cyan`          | `#2aa198` (Canonical Cyan)                | `#2aa198` (Canonical Cyan)          | Default optical channel border, icon ring, chart series |
| `--sol-cyan-text`     | `#146e67` (AA Deep Teal Ink)              | `#3bc4b9` (AA Luminous Cyan)        | Readable Cyan copy, syntax constants, default badges    |
| `--sol-cyan-fill`     | `#146e67` (paired w/ `#fdf6e3`)           | `#3bc4b9` (paired w/ `#002b36`)     | Primary Cyan CTA fill (`--sol-on-cyan` foreground)      |
| `--sol-blue`          | `#268bd2` (Canonical Blue)                | `#268bd2` (Canonical Blue)          | Function accent ring, wavelength marker, channel dot    |
| `--sol-blue-text`     | `#15639c` (AA Cobalt Ink)                 | `#5cb3eb` (AA Sky Telemetry)        | Readable Blue copy, function names, active citations    |
| `--sol-violet`        | `#6c71c4` (Canonical Violet)              | `#6c71c4` (Canonical Violet)        | Spectral channel indicator, type signature accent       |
| `--sol-violet-text`   | `#4e52a3` (AA Indigo Ink)                 | `#a3a7ef` (AA Periwinkle Ink)       | Readable Violet copy, mathematical symbols, badges      |
| `--sol-orange`        | `#cb4b16` (Canonical Orange)              | `#cb4b16` (Canonical Orange)        | Thermal alert border, warm accent channel dot           |
| `--sol-orange-text`   | `#a83c0f` (AA Burnt Sienna)               | `#f28455` (AA Solar Coral)          | Readable Orange copy, keywords, experimental warnings   |
| `--sol-green-text`    | `#546300` (AA Moss Olive)                 | `#a4bd1a` (AA Verified Lime)        | Converged simulation status, string literals, DO rules  |
| `--sol-yellow-text`   | `#7d5e00` (AA Archival Ochre)             | `#d9a91b` (AA Calibration Gold)     | Type annotations, pending states, warning readouts      |
| `--sol-magenta-text`  | `#a42162` (AA Deep Carmine)               | `#ef76b0` (AA Spectral Rose)        | Special operators, spectral band tags, annotations      |
| `--sol-red-text`      | `#b32422` (AA Laboratory Crimson)         | `#f67875` (AA Alert Vermilion)      | Validation alerts, diverged runs, DON'T redline markers |
| `--sol-accent-fill`   | `var(--sol-cyan-fill)` (dynamic)          | `var(--sol-cyan-fill)` (dynamic)    | Active live-switchable primary CTA and active tab fill  |
| `--sol-accent-text`   | `var(--sol-cyan-text)` (dynamic)          | `var(--sol-cyan-text)` (dynamic)    | Active live-switchable inline highlight & focus text    |

### Dynamic Channel Cascade

Applying `.sol-accent-cyan`, `.sol-accent-blue`, `.sol-accent-violet`, or `.sol-accent-orange` on `.sol-root` rebinds `--sol-accent`, `--sol-accent-text`, `--sol-accent-fill`, `--sol-on-accent`, and `--sol-accent-soft` atomically across Light and Dark modes without re-declaring component styles.

---

## 3. Typography & CJK Discipline: Editorial Serif × Optical Sans × Tabular Mono

Solarized Precision treats typography as an instrument of comprehension across bilingual (`zh` / `en`) research prose, dense simulation tables, and executable source code:

- **Editorial & Monograph Display (`--sol-font-serif`)**: `"Newsreader", "Songti SC", "Noto Serif SC", Georgia, serif` — applied via `.sol-serif` for page titles, monograph chapter heads, and pull-quotes. Optical sizing keeps italic annotations and theorem headers crisp across 1x and Retina monitors while falling back gracefully to refined Chinese Songti serifs.
- **Laboratory Interface Sans (`--sol-font-ui`)**: `"IBM Plex Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — anchors body paragraphs, sidebar navigation, forms, and bilingual descriptions with balanced x-height and clear CJK/Latin weight alignment.
- **Computation & Coordinate Monospace (`--sol-font-mono`)**: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace` — applied via `.sol-mono` with `font-variant-numeric: tabular-nums` so floating-point metrics (`0.0042`, `L*=97`, `ΔE=0.14`), equation indices, and code gutters align vertically without horizontal jitter.

| Typographic Role           | Font Variable      | Scale / Leading                       | Weight    | Bilingual CJK Guidance                                              |
| :------------------------- | :----------------- | :------------------------------------ | :-------- | :------------------------------------------------------------------ |
| **Monograph / Hero H1**    | `--sol-font-serif` | `clamp(2rem, 4.4vw, 3.3rem)` / `1.12` | `600–700` | Tight `-0.015em` Latin tracking; natural `0em` CJK spacing          |
| **Section Heading H2**     | `--sol-font-serif` | `24px–30px` / `1.22`                  | `600`     | Pair with `10px–11px` uppercase `--sol-font-mono` kicker above      |
| **Long-Form Body Prose**   | `--sol-font-ui`    | `15px–16px` / `1.8`                   | `400`     | Cap measure at `62ch–70ch` (`max-w-prose`) for fatigue-free reading |
| **Workbench UI & Cards**   | `--sol-font-ui`    | `13px–14px` / `1.6`                   | `400–600` | Always set `min-w-0` on flex items to prevent CJK string clipping   |
| **Tabular Data & Code**    | `--sol-font-mono`  | `11px–12.5px` / `1.7`                 | `400–600` | Enforce `tabular-nums` and `overflow-x-auto` inside notebook frames |
| **Micro Indices & Badges** | `--sol-font-mono`  | `10px–11px` / `1.3`                   | `600`     | `tracking-[0.08em]` uppercase for catalog IDs & channel tags        |

---

## 4. Layout Rhythm, Optical Grid & `390px` Mobile Safety

1. **Disciplined `1200px` Editorial Container & `48px` Background Mesh**: Wrap primary workbench canvases in `max-w-[1200px] mx-auto px-4 sm:px-8` atop `.sol-root`, whose faint `48px` optical grid (`--sol-border-faint`) imparts laboratory drafting-sheet structure without competing with text contrast.
2. **Asymmetric Research Splits**: On desktop (`lg:grid-cols-12`), pair a 7-column or 8-column reading/matrix core with a 4-column or 5-column marginalia/inspector column (`gap-6`). On mobile (`< 768px`), every split collapses gracefully into a single-column stack with clear `1px` `--sol-border` separation.
3. **`390px` & `540px` Zero-Overflow Engineering**:
   - Every root scene wrapper uses `min-h-full w-full overflow-x-hidden`.
   - Every CSS grid and flex child carries `min-w-0` so long URLs, TOML paths, or equation strings truncate or scroll internally instead of widening the page.
   - Multi-column simulation tables (`examples/workspace.tsx`) and `<SolNotebookCell>` code buffers wrap their scrollable interior in `overflow-x-auto` while keeping outer card chrome flush within `390px`.
   - Control clusters (`<SolChannelPicker>`, `<SolTabs>`, filter chips) use `flex-wrap` so controls flow cleanly onto two tidy rows on compact phones.

---

## 5. Component Rules, 7-State Boundaries & Optical Motion

### Canonical Primitives (`primitives.tsx`)

- `<SolPrismMark>`: Clean-room geometric CIELAB meridian prism emblem built solely with `--sol-*` tokens.
- `<SolIcon>`: Calibrated `1.6px` `lucide-react` wrapper (`xs: 14px / 1.7px`, `sm: 16px / 1.6px`, `md: 18px / 1.6px`, `lg: 22px / 1.5px`).
- `<SolChannelPicker>`: Accessible `role="radiogroup"` toggling `.sol-accent-cyan`, `.sol-accent-blue`, `.sol-accent-violet`, and `.sol-accent-orange` live.
- `<SolNotebookCell>`: Recessed `--sol-bg-recess` titlebar with syntax-calibrated line numbers (`--sol-ink-muted`), execution status tag, and scrollable `overflow-x-auto` code buffer supporting all 8 Solarized syntax tones.
- `<SolButton>`, `<SolBadge>`, `<SolInput>`, `<SolToggle>`, `<SolTabs>`, `<SolLoader>`: Full accessible laboratory control primitives using `--sol-radius-ctrl` (`4px`), `--sol-radius-card` (`6px`), and `--sol-radius-pill` (`999px`).

### Interactive State Matrix

| Component       | Default                                                                          | Hover                                                          | Active / Focus-Visible                                                           | Disabled / Loading / Error                                                          |
| :-------------- | :------------------------------------------------------------------------------- | :------------------------------------------------------------- | :------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------- |
| **`SolButton`** | `4px` corner, `--sol-accent-fill` + `--sol-on-accent` (or `surface` / `outline`) | Subtle `90%` opacity or `--sol-accent` hairline lift (`120ms`) | `2px` `--sol-accent` focus ring (`2px` offset)                                   | `disabled`: `opacity-45 cursor-not-allowed`; `loading`: `aria-busy` + `<SolLoader>` |
| **`SolInput`**  | `--sol-bg-recess`, `1px` `--sol-border-strong`, `4px` radius                     | Border steps cleanly to `--sol-ink-muted`                      | `2px` `--sol-accent` focus outline (`2px` offset)                                | `error`: `--sol-red` border + `aria-invalid` + `role="alert"` in `--sol-red-text`   |
| **`SolTabs`**   | `--sol-bg-highlight` track (`6px` radius), `1px` `--sol-border`                  | Inactive label lifts to `--sol-ink`                            | Selected tab fills `--sol-accent-fill` with `--sol-on-accent` ink                | Keyboard focusable `role="tab"` with `aria-selected`                                |
| **`SolToggle`** | `role="switch"` pill track (`--sol-bg-recess`)                                   | Border responds to `--sol-accent`                              | Checked track washes in `--sol-accent-soft` with solid `--sol-accent-fill` thumb | `2px` `--sol-accent` focus ring; `120ms` thumb glide                                |

### Critically Damped Optical Motion

| Token                 | Value                              | Role                                                             |
| :-------------------- | :--------------------------------- | :--------------------------------------------------------------- |
| `--sol-dur-snap`      | `120ms`                            | Button hover detents, switch thumb translation, badge selection  |
| `--sol-dur-calibrate` | `200ms`                            | Light/Dark polarity cross-fade and 4-channel accent re-tinting   |
| `--sol-dur-settle`    | `320ms`                            | Status toast arrival (`.sol-toast-rise`: `translateY(4px -> 0)`) |
| `--sol-ease-optical`  | `cubic-bezier(0.25, 0.8, 0.25, 1)` | Critically damped optical deceleration with zero bounce          |

Keyframes (`sol-cursor-pulse`, `sol-spectrum-spin`, `sol-toast-rise`) collapse cleanly to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Verification

Standard upstream Solarized text colors (`base00 #657b83` on `base3 #fdf6e3` at `4.14:1`, or `base0 #839496` on `base02 #073642` at `4.11:1`) fall marginally shy of strict WCAG 2.1 AA `4.5:1` for small UI text. `solarized-precision` preserves exact canonical `#fdf6e3` / `#eee8d5` / `#002b36` / `#073642` surfaces and canonical hue angles while calibrating every foreground token (`--sol-ink*`, `--sol-*-text`, `--sol-*-fill`) so **100% of text, button, badge, and syntax pairings clear `>= 4.5:1` across every surface tier in both modes**:

- **Light Mode (`:root` — `#fdf6e3` Canvas / `#eee8d5` Highlight / `#fffdf5` Card)**:
  - `--sol-ink` (`#3d5259`): **`7.64:1`** on `#fdf6e3`, **`6.72:1`** on `#eee8d5`.
  - `--sol-ink-sub` (`#4b6168`): **`6.07:1`** on `#fdf6e3`, **`5.34:1`** on `#eee8d5`.
  - `--sol-ink-muted` (`#50646b`): **`5.78:1`** on `#fdf6e3`, **`5.08:1`** on `#eee8d5`.
  - Calibrated Accent Texts on `#fdf6e3` / `#eee8d5`: Cyan `#146e67` (**`5.63:1` / `4.96:1`**), Blue `#15639c` (**`5.91:1` / `5.20:1`**), Violet `#4e52a3` (**`6.36:1` / `5.60:1`**), Orange `#a83c0f` (**`5.87:1` / `5.17:1`**), Green `#546300` (**`6.16:1` / `5.42:1`**), Yellow `#7d5e00` (**`5.61:1` / `4.93:1`**), Red `#b32422` (**`6.10:1` / `5.37:1`**).
  - Button Contrast (`--sol-on-accent: #fdf6e3` on `--sol-*-fill`): Cyan **`5.63:1`**, Blue **`5.91:1`**, Violet **`6.36:1`**, Orange **`5.87:1`**, Red **`6.10:1`**.
- **Dark Mode (`.dark` — `#002b36` Canvas / `#073642` Highlight / `#00212b` Recess)**:
  - `--sol-ink` (`#c0cfd0`): **`9.32:1`** on `#002b36`, **`8.07:1`** on `#073642`.
  - `--sol-ink-sub` (`#9fb0b1`): **`6.71:1`** on `#002b36`, **`5.81:1`** on `#073642`.
  - `--sol-ink-muted` (`#8ca0a2`): **`5.44:1`** on `#002b36`, **`4.71:1`** on `#073642`.
  - Calibrated Accent Texts on `#002b36` / `#073642`: Cyan `#3bc4b9` (**`6.99:1` / `6.06:1`**), Blue `#5cb3eb` (**`6.55:1` / `5.67:1`**), Violet `#a3a7ef` (**`6.74:1` / `5.84:1`**), Orange `#f28455` (**`5.95:1` / `5.15:1`**), Green `#a4bd1a` (**`7.06:1` / `6.11:1`**), Yellow `#d9a91b` (**`6.89:1` / `5.97:1`**), Red `#f67875` (**`5.75:1` / `4.98:1`**).
  - Button Contrast (`--sol-on-accent: #002b36` on `--sol-*-fill`): Cyan **`6.99:1`**, Blue **`6.55:1`**, Violet **`6.74:1`**, Orange **`5.95:1`**, Red **`5.75:1`**.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** introduce sterile pure white `#ffffff` canvas backgrounds in Light Mode or pitch-black `#000000` backgrounds in Dark Mode — Solarized lives or dies by its warm `#fdf6e3` solar parchment and `#002b36` oceanic teal-slate anchors.
2. **DO NOT** set small UI copy or syntax text directly in uncalibrated raw `#2aa198` or `#b58900` against `#eee8d5` light trays — always route text through `--sol-cyan-text`, `--sol-yellow-text`, and their AA-verified siblings.
3. **DO NOT** wrap scientific panels in heavy neon outer glows, `backdrop-filter` glassmorphism, or consumer `20px+` bubbly border radii — keep geometry locked to `6px` cards (`--sol-radius-card`) and `4px` controls (`--sol-radius-ctrl`).
4. **DO NOT** hardcode dark-only or light-only hex values inside React scenes (`primitives.tsx` or `examples/*.tsx`) — every surface, ink, rule, and syntax token must resolve via `var(--sol-*)` so polarity flips cleanly.
5. **DO NOT** let uncontained tabular matrices or long code formulas overflow `390px` viewports — always pair `min-w-0` containers with `overflow-x-auto` table and code wrappers.
6. **DO NOT** add bouncy spring animations to reading columns or data tables — preserve calm optical damping (`--sol-ease-optical`) and full `prefers-reduced-motion` compliance.
