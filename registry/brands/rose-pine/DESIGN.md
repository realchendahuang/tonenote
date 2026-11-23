# DESIGN.md — Rosé Pine / Soho Pine Atelier (`rose-pine`)

> Clean-room poetic literary-developer design system rooted in **Rosé Pine Main twilight surfaces, warm Rosé Pine Dawn parchment, low-saturation botanical-Soho pigments (Love, Pine, Foam, Gold, Iris, Rose), plush `12px` cards, and optical-size serif × monospace craftsmanship** — engineered for bilingual (`zh` / `en`) writing workbenches, indie publishing tools, and serene developer environments.

---

## 1. Philosophy & Visual Thesis: All Natural Pine, Faux Fur, and Soho Calm

Where conventional developer themes compete through clinical cool blues or neon cyberpunk contrast, **Rosé Pine** brings the tactile intimacy of a **candlelit Soho studio and morning linen reading table** into digital craft. Its dark mode (**Main**: `#191724` / `#1f1d2e` / `#26233a`) wraps code and prose in deep plum-charcoal velvet; its daylight counterpart (**Dawn**: `#faf4ed` / `#fffdf9` / `#f2e9e1`) softens every surface into unbleached warm parchment inked in muted iris-slate (`#3d3857` / `#575279`).

### Non-Negotiable Soho Pine Craft Laws

1. **Poetic Pigment Restraint Over Chromatic Noise**: The six signature accents — **Love** (`--rpn-love`), **Pine** (`--rpn-pine`), **Foam** (`--rpn-foam`), **Gold** (`--rpn-gold`), **Iris** (`--rpn-iris`), and **Rose** (`--rpn-rose`) — deliberately stay low in saturation so long-form manuscripts, CSS files, and markdown notes never shimmer or strain eyes after hours of writing.
2. **Seamless Dual-Polarity Soul (Main ↔ Dawn)**: Light mode is never a harsh white inversion of dark mode. Dawn replaces twilight velvet with sunlit cream-parchment (`#faf4ed`) and steps every pigment deeper (`--rpn-love-text`, `--rpn-pine-text`, `--rpn-foam-text`, `--rpn-gold-text`, `--rpn-iris-text`) so poetic warmth and `>= 5.08:1` WCAG AA readability coexist effortlessly.
3. **Live Poetic Mood Tinting**: By scoping `.rpn-mood-love`, `.rpn-mood-pine`, `.rpn-mood-foam`, `.rpn-mood-iris`, or `.rpn-mood-gold` onto `.rpn-root`, buttons, active tabs, focus rings, and ambient hero washes shift tone harmoniously without altering structural hierarchy.
4. **Literary × Code Typographic Harmony**: Through the clean-room indie studio **Soho Pine Atelier (松风诗社工作台)**, Fraunces editorial headings sit beside calm DM Sans bilingual prose and JetBrains Mono CSS variable sheets inside `12px` soft-bordered cards.

---

## 2. Color & Surface Hierarchy

Rosé Pine defaults to **Main Dark Mode (`.dark`)** and switches seamlessly to **Dawn Light Mode (`:root`)**. Every token in the table below maps 1:1 to `tokens.css`.

| Token               | `.dark` (Default — Rosé Pine Main) | `:root` (Rosé Pine Dawn)         | Architectural & Poetic Role                                       |
| :------------------ | :--------------------------------- | :------------------------------- | :---------------------------------------------------------------- |
| `--rpn-bg`          | `#191724` (Main Base)              | `#faf4ed` (Dawn Base)            | Primary twilight or parchment canvas (`.rpn-root`)                |
| `--rpn-bg-deep`     | `#13111c` (Deep Twilight)          | `#ede3d8` (Warm Linen Well)      | Code buffers, recessed trays, colophon strips (`.rpn-panel-deep`) |
| `--rpn-bg-surface`  | `#1f1d2e` (Main Surface)           | `#fffdf9` (Warm Cream Card)      | Primary `12px` cards, manuscript sheets, modals (`.rpn-card`)     |
| `--rpn-bg-elevated` | `#26233a` (Main Overlay)           | `#f2e9e1` (Dawn Overlay)         | Table headers, tab tracks, secondary interactive pills            |
| `--rpn-ink`         | `#e0def4` (Main Text)              | `#3d3857` (Calibrated Dawn Ink)  | Primary headings, verses, focal readouts                          |
| `--rpn-ink-sub`     | `#c4c1de` (Subtle Lavender)        | `#575279` (Official Dawn Text)   | Body paragraphs, essay prose, manuscript summaries                |
| `--rpn-ink-muted`   | `#a39ec2` (Calibrated Muted)       | `#605a7e` (Calibrated Dawn Mute) | Line numbers, dates, subtle CSS comments, metadata                |
| `--rpn-rule`        | `#2e2a45`                          | `#dfdad9`                        | Standard `1px` card border & ledger row separator                 |
| `--rpn-rule-strong` | `#433e5f`                          | `#c8bebc`                        | Resting input strokes, toggles, active pill frames                |
| `--rpn-rule-faint`  | `#252238`                          | `#ebe3da`                        | Delicate internal horizontal dividers                             |
| `--rpn-love`        | `#eb6f92` (Main Love)              | `#b4637a` (Dawn Love)            | Signature rose-crimson accent stroke & error indicator            |
| `--rpn-love-text`   | `#f188a6`                          | `#933c56`                        | AA-verified Love labels, active errors, CSS properties            |
| `--rpn-love-fill`   | `#eb6f92`                          | `#99415b`                        | Solid Love CTA fill paired strictly with `--rpn-on-love`          |
| `--rpn-on-love`     | `#191724`                          | `#fffdf9`                        | Foreground ink strictly on `--rpn-love-fill`                      |
| `--rpn-love-soft`   | `rgba(235, 111, 146, 0.14)`        | `rgba(153, 65, 91, 0.11)`        | Soft blush wash for badges and ambient hero glow                  |
| `--rpn-pine`        | `#31748f` (Main Pine)              | `#286983` (Dawn Pine)            | Deep natural pine structural accent                               |
| `--rpn-pine-text`   | `#7eb8cf`                          | `#215a70`                        | AA-verified Pine links, syntax functions, status labels           |
| `--rpn-pine-fill`   | `#2a657d`                          | `#256078`                        | Solid Pine button fill paired with `--rpn-on-pine`                |
| `--rpn-on-pine`     | `#f7f5fc`                          | `#fffdf9`                        | Foreground ink strictly on `--rpn-pine-fill`                      |
| `--rpn-pine-soft`   | `rgba(49, 116, 143, 0.2)`          | `rgba(37, 96, 120, 0.11)`        | Translucent pine wash for selected rows & tags                    |
| `--rpn-foam`        | `#9ccfd8` (Main Foam)              | `#56949f` (Dawn Foam)            | Mist-aqua botanical highlight                                     |
| `--rpn-foam-text`   | `#9ccfd8`                          | `#266470`                        | AA-verified Foam badges & CSS value strings                       |
| `--rpn-foam-fill`   | `#9ccfd8`                          | `#2a6975`                        | Solid Foam button fill paired with `--rpn-on-foam`                |
| `--rpn-on-foam`     | `#191724`                          | `#fffdf9`                        | Foreground ink strictly on `--rpn-foam-fill`                      |
| `--rpn-foam-soft`   | `rgba(156, 207, 216, 0.14)`        | `rgba(42, 105, 117, 0.11)`       | Subtle mist wash for ambient corner light & pills                 |
| `--rpn-gold`        | `#f6c177` (Main Gold)              | `#ea9d34` (Dawn Gold)            | Warm candlelit ochre highlight                                    |
| `--rpn-gold-text`   | `#f6c177`                          | `#7d4f08`                        | AA-verified Gold citations, draft markers, CSS strings            |
| `--rpn-gold-fill`   | `#f6c177`                          | `#875609`                        | Solid Gold button fill paired with `--rpn-on-gold`                |
| `--rpn-on-gold`     | `#191724`                          | `#fffdf9`                        | Foreground ink strictly on `--rpn-gold-fill`                      |
| `--rpn-gold-soft`   | `rgba(246, 193, 119, 0.14)`        | `rgba(135, 86, 9, 0.11)`         | Soft amber-gold wash for draft annotations                        |
| `--rpn-iris`        | `#c4a7e7` (Main Iris)              | `#907aa9` (Dawn Iris)            | Soft violet literary accent                                       |
| `--rpn-iris-text`   | `#c4a7e7`                          | `#624d7d`                        | AA-verified Iris tags, selectors & section kickers                |
| `--rpn-iris-fill`   | `#c4a7e7`                          | `#675182`                        | Solid Iris button fill paired with `--rpn-on-iris`                |
| `--rpn-on-iris`     | `#191724`                          | `#fffdf9`                        | Foreground ink strictly on `--rpn-iris-fill`                      |
| `--rpn-iris-soft`   | `rgba(196, 167, 231, 0.14)`        | `rgba(103, 81, 130, 0.11)`       | Soft iris wash for salon commentary pills                         |
| `--rpn-rose`        | `#ebbcba` (Main Rose)              | `#d7827e` (Dawn Rose)            | Dusty petal accent stroke                                         |
| `--rpn-rose-text`   | `#ebbcba`                          | `#8f4340`                        | AA-verified dusty-rose inline highlight                           |
| `--rpn-rose-soft`   | `rgba(235, 188, 186, 0.14)`        | `rgba(143, 67, 64, 0.11)`        | Delicate rose highlight tint                                      |
| `--rpn-accent-fill` | `var(--rpn-love-fill)`             | `var(--rpn-love-fill)`           | Live active mood CTA fill (cascaded via `.rpn-mood-*`)            |
| `--rpn-accent-text` | `var(--rpn-love-text)`             | `var(--rpn-love-text)`           | Live active mood AA text token                                    |

---

## 3. Typography & CJK Discipline

Rosé Pine pairs a soft, literary optical-size serif for Latin headlines with an airy geometric-humanist sans for bilingual prose and crisp monospace for CSS tokens.

| Typographic Role        | Token / Utility                       | Scale & Leading          | Weight & Tracking         | Functional Usage                                        |
| :---------------------- | :------------------------------------ | :----------------------- | :------------------------ | :------------------------------------------------------ |
| **Poetic Display**      | `--rpn-font-display` (`.rpn-display`) | `28px–44px` / `1.12–1.2` | `500–600`, `-0.02em`      | Atelier hero statements, essay titles, colophon headers |
| **Editorial Subhead**   | `--rpn-font-display` (`.rpn-display`) | `18px–22px` / `1.3`      | `500–600`, `-0.015em`     | Card titles, chapter headers, salon panels              |
| **Bilingual Prose**     | `--rpn-font-ui`                       | `14px–16px` / `1.7–1.8`  | `400–500`, `0`            | Essays (`max-w-[64ch]`), descriptions, salon replies    |
| **Interface Controls**  | `--rpn-font-ui`                       | `12px–13px` / `1.45`     | `500–600`, `0`            | Buttons, mood pickers, navigation tabs, form labels     |
| **CSS & Colophon Mono** | `--rpn-font-mono` (`.rpn-mono`)       | `11.5px–13px` / `1.55`   | `400–600`, `tabular-nums` | CSS custom properties, line numbers, edition stamps     |

### Exact Font Stacks & Bilingual Rules

- `--rpn-font-display`: `"Fraunces", Georgia, "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", serif`
- `--rpn-font-ui`: `"DM Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--rpn-font-mono`: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace`
- **Bilingual Rhythm Discipline**: Simplified Chinese characters resolve cleanly through `"PingFang SC"` / `"Noto Sans SC"` without brittle Songti stroke collapse; keep Chinese body copy at `1.75` line-height for effortless evening reading in Main Dark Mode.

---

## 4. Layout Rhythm & 390px Mobile Safety

1. **Plush Tactile Geometry**:
   - Editorial cards and workbench containers use `--rpn-radius-card` (`12px`) with delicate `1px solid` `--rpn-rule` framing and gentle `--rpn-shadow-card`.
   - Interactive controls, inputs, and segmented tabs use `--rpn-radius-ctrl` (`8px`).
   - Poetic status badges and mood pills use `--rpn-radius-pill` (`999px`).
2. **Reading Measure & Asymmetric Grids**:
   - Cap long-form essays between `58ch` and `66ch` so lines flow comfortably alongside a `lg:col-span-5` marginalia or salon rail.
   - Maintain consistent `20px–24px` section rhythm (`space-y-6`) inside `max-w-6xl mx-auto px-4 sm:px-6`.
3. **390px & 540px Viewport Safety**:
   - Every view root locks horizontal bounds with `min-h-full w-full overflow-x-hidden`.
   - All grid and flex children declare `min-w-0` so CSS custom-property code panes, email addresses, and bilingual titles never break layout width.
   - Tables and `<RpnCssWindow>` code sheets wrap inside `overflow-x-auto` containers while mood pickers and tabs wrap naturally with `flex-wrap gap-2`.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **`RpnAtelierMark`**: Clean-room crescent-pine & rose-petal press mark drawn strictly with `--rpn-bg-deep`, `--rpn-accent`, `--rpn-foam`, and `--rpn-gold`.
- **`RpnMoodPicker`**: Live 5-pigment accent selector (`love`, `pine`, `foam`, `iris`, `gold`) updating `.rpn-mood-*` on `.rpn-root` in real time.
- **`RpnIcon`**: `lucide-react` calibrated to `--rpn-icon-stroke` (`1.55px`).
- **`RpnButton`**: Supports `accent`, `love`, `pine`, `foam`, `iris`, `gold`, `surface`, and `outline` variants plus `loading` (`aria-busy="true"` + `<RpnLoader />`) and `disabled`.
- **`RpnBadge`**, **`RpnInput`**, **`RpnToggle`**, **`RpnTabs`**, and **`RpnCssWindow`**: Full 7-state accessibility coverage including `aria-invalid`, `role="alert"`, `role="switch"`, and syntax-colored CSS variable blocks.

### Interactive 7-State Matrix

| State             | Specification                                                                                                                |
| :---------------- | :--------------------------------------------------------------------------------------------------------------------------- |
| **Default**       | `1px solid` `--rpn-rule` / `--rpn-rule-strong`, `--rpn-radius-ctrl` (`8px`), generous `h-9`/`h-10` hit areas                 |
| **Hover**         | Calm border tint to `--rpn-accent` or `opacity: 0.9` over `--rpn-dur-tap` (`150ms`)                                          |
| **Active**        | Soft tactile detent (`active:scale-[0.99]`), zero bouncy recoil                                                              |
| **Focus-Visible** | `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rpn-accent)]`                           |
| **Disabled**      | `disabled:opacity-45 disabled:cursor-not-allowed`                                                                            |
| **Loading**       | `aria-busy="true"` with `<RpnLoader />` (`rpn-quill-spin`, `role="status"`)                                                  |
| **Error / Empty** | `--rpn-love` border + `aria-invalid="true"` + `role="alert"` in `--rpn-love-text`; empty tables provide a single-click reset |

### Soho Velvet Motion (`--rpn-ease-soho`)

| Token              | Value                                      | Purpose                                                                 |
| :----------------- | :----------------------------------------- | :---------------------------------------------------------------------- |
| `--rpn-dur-tap`    | `150ms` (`cubic-bezier(0.22, 1, 0.36, 1)`) | Tactile button detents & link hover transitions                         |
| `--rpn-dur-glide`  | `240ms` (`cubic-bezier(0.22, 1, 0.36, 1)`) | Live 5-mood accent cross-fades & polarity shifts (`.rpn-transition`)    |
| `--rpn-dur-settle` | `400ms` (`cubic-bezier(0.22, 1, 0.36, 1)`) | Manuscript cards & salon replies rising into place (`.rpn-velvet-rise`) |

All motion (`rpn-velvet-rise`, `rpn-ink-breathe`, `rpn-quill-spin`, `.rpn-transition`) collapses to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Verification

Every foreground/surface pairing is verified mathematically across all four elevation surfaces (`--rpn-bg`, `--rpn-bg-deep`, `--rpn-bg-surface`, `--rpn-bg-elevated`) in both `.dark` (Main) and `:root` (Dawn), achieving **>= 5.08:1** everywhere:

- **Rosé Pine Main (`.dark`)**:
  - `--rpn-ink` (`#e0def4`) on `--rpn-bg` (`#191724`) = **`13.39:1`** (AAA); worst-case on `--rpn-bg-elevated` (`#26233a`) = **`11.51:1`**.
  - `--rpn-ink-sub` (`#c4c1de`) on `#191724` = **`10.11:1`** (`8.69:1` on `#26233a`); `--rpn-ink-muted` (`#a39ec2`) on `#191724` = **`6.92:1`** (`5.94:1` on `#26233a`).
  - Poetic pigment text on `#191724` (and worst-case `#26233a`): `--rpn-love-text` (`#f188a6`) **`7.41:1`** (`6.37:1`), `--rpn-pine-text` (`#7eb8cf`) **`8.11:1`** (`6.97:1`), `--rpn-foam-text` (`#9ccfd8`) **`10.37:1`** (`8.91:1`), `--rpn-gold-text` (`#f6c177`) **`10.77:1`** (`9.26:1`), `--rpn-iris-text` (`#c4a7e7`) **`8.43:1`** (`7.25:1`), `--rpn-rose-text` (`#ebbcba`) **`10.45:1`** (`8.99:1`).
  - Solid dark CTA pairs: `--rpn-on-love`/`--rpn-love-fill` **`6.07:1`**, `--rpn-on-pine`/`--rpn-pine-fill` **`5.96:1`**, `--rpn-on-foam`/`--rpn-foam-fill` **`10.37:1`**, `--rpn-on-gold`/`--rpn-gold-fill` **`10.77:1`**, `--rpn-on-iris`/`--rpn-iris-fill` **`8.43:1`**.
- **Rosé Pine Dawn (`:root`)**:
  - `--rpn-ink` (`#3d3857`) on `--rpn-bg` (`#faf4ed`) = **`10.11:1`** (AAA); worst-case on `--rpn-bg-deep` (`#ede3d8`) = **`8.72:1`**.
  - `--rpn-ink-sub` (`#575279`) on `#faf4ed` = **`6.66:1`** (`5.74:1` on `#ede3d8`); `--rpn-ink-muted` (`#605a7e`) on `#faf4ed` = **`5.90:1`** (`5.08:1` on `#ede3d8`).
  - Dawn pigment text on `#faf4ed` (and worst-case `#ede3d8`): `--rpn-love-text` (`#933c56`) **`6.36:1`** (`5.49:1`), `--rpn-pine-text` (`#215a70`) **`6.96:1`** (`6.00:1`), `--rpn-foam-text` (`#266470`) **`6.13:1`** (`5.28:1`), `--rpn-gold-text` (`#7d4f08`) **`6.42:1`** (`5.54:1`), `--rpn-iris-text` (`#624d7d`) **`6.68:1`** (`5.76:1`), `--rpn-rose-text` (`#8f4340`) **`6.31:1`** (`5.45:1`).
  - Solid light CTA pairs: `--rpn-on-love`/`--rpn-love-fill` **`6.34:1`**, `--rpn-on-pine`/`--rpn-pine-fill` **`6.84:1`**, `--rpn-on-foam`/`--rpn-foam-fill` **`6.12:1`**, `--rpn-on-gold`/`--rpn-gold-fill` **`6.14:1`**, `--rpn-on-iris`/`--rpn-iris-fill` **`6.72:1`**.

---

## 7. Anti-Slop Redlines

1. **DO NOT** replace Main's signature twilight base (`#191724`) with stark `#000000` or replace Dawn's warm parchment (`#faf4ed`) with clinical cold `#ffffff` backgrounds.
2. **DO NOT** use raw Dawn Gold (`#ea9d34`), Dawn Foam (`#56949f`), or Dawn Rose (`#d7827e`) directly as Light-mode body text — always reference `--rpn-gold-text`, `--rpn-foam-text`, and `--rpn-rose-text`.
3. **DO NOT** place raw Main Pine (`#31748f`) as small dark-mode text directly over `#191724` or `#26233a` (contrast drops below AA); use `--rpn-pine-text` (`#7eb8cf`) for dark-mode text and `--rpn-pine-fill` + `--rpn-on-pine` for filled buttons.
4. **DO NOT** inject neon pink glows, harsh synthetic cyan shadows, or hyper-saturated cyberpunk gradients into Rosé Pine surfaces.
5. **DO NOT** leave code panes or tables unwrapped; always isolate horizontal overflow with `overflow-x-auto` and apply `min-w-0` to every flex/grid child for `390px` safety.
6. **DO NOT** copy upstream trademarked Rosé Pine artwork; use the clean-room `RpnAtelierMark` emblem and original Soho Pine Atelier editorial copy.
