# DESIGN.md — Dracula Gothic Synth Workbench (`dracula-vampire`)

> Clean-room gothic-synth developer movement specification inspired by **GitHub's most-ported open-source dark palette (`dracula/dracula-theme`)** and its **Alucard high-contrast daylight counterpart** — unifying twilight charcoal-indigo canvases (`#282a36` / `#44475a`), electric vampire purple (`#bd93f9`), synth pink (`#ff79c6`), spectral cyan (`#8be9fd`), and neon green (`#50fa7b`) with warm Alucard ivory (`#fffbeb` / `#f5f2e8`) for bilingual (`zh` / `en`) IDE tooling under **Nocturne IDE**（夜帷代码殿堂）.

---

## 1. Philosophy & Visual Thesis: High-Clarity Gothic Synth Without Visual Noise

Born from a late-night editor theme crafted to stay vivid across 400+ terminals, shells, and IDEs, **Dracula Gothic Synth** strikes an iconic balance between theatrical nocturnal personality and razor-sharp developer legibility. Instead of muddy pitch black, `#282a36` twilight slate softens screen contrast while `#44475a` elevates active code selections, tabs, and structural hairlines. Against that cool nocturnal stage, crisp `#f8f8f2` moonlight foreground ink and electric pastel-neon accents make keywords (`#ff79c6`), functions (`#50fa7b`), types (`#8be9fd`), constants (`#bd93f9`), and strings (`#f1fa8c`) immediately distinguishable at a single glance.

Crucially, Dracula's modern ecosystem does not abandon daylight developers: **Alucard Light Mode** (`:root`) translates the exact gothic-synth color grammar onto sunlit warm parchment (`#fffbeb` / `#f5f2e8`) inked in `#1f1f29` obsidian and rich jewel-toned purple, magenta, deep cyan, and emerald inks — maintaining the unmistakable Dracula personality without washing out under studio lighting.

### Non-Negotiable Nocturne IDE Laws

1. **Twilight Charcoal Hierarchy (`deep` → `bg` → `card` → `surface` → `sel`)**: Never collapse editor chrome into flat black. Layer `--drc-bg-deep` (`#21222c` / `#ede8d9`) for recessed titlebars and gutters, `--drc-bg` (`#282a36` / `#fffbeb`) for the canvas, `--drc-bg-card` (`#2e303e` / `#ffffff`) for `8px` `.drc-card` containers, `--drc-bg-surface` (`#323544` / `#f5f2e8`) for recessed trays, and `--drc-bg-sel` (`#44475a` / `#e7e2d3`) for active selection bands.
2. **Restrained Rim Glow (`--drc-glow-accent`)**: Reserve luminous purple/pink accents for active card outlines, focused interactive badges, and syntax captures. Never smear heavy neon `text-shadow` bloom across prose or tables.
3. **Live 4-Accent Vampire Switching**: Developers switch focal highlights seamlessly among **Purple** (`.drc-accent-purple`), **Pink** (`.drc-accent-pink`), **Cyan** (`.drc-accent-cyan`), and **Green** (`.drc-accent-green`), updating buttons, badges, cursors, and tabs across both Dracula Dark and Alucard Light simultaneously.
4. **Canonical Syntax Token Fidelity**: Preserve Dracula's universally recognized syntax mapping — Pink for keywords, Green for function declarations, Cyan for types & italic parameters, Purple for constants & booleans, Orange for arguments, and Yellow for strings.

---

## 2. Color & Surface Hierarchy: Dracula Dark (`.dark`) & Alucard Light (`:root`)

All tokens live strictly under `--drc-*` in `tokens.css` with explicit `color-scheme: dark;` on `.dark` and `color-scheme: light;` on `:root`. Every text, muted, badge, syntax, and button pair is verified `>= 4.5:1` WCAG 2.1 AA across canvas, card, and `#44475a` selection layers.

| Token (`tokens.css`)  | `.dark` Dracula (Default)       | `:root` Alucard Light        | IDE Workbench Role                                |
| :-------------------- | :------------------------------ | :--------------------------- | :------------------------------------------------ |
| `--drc-bg`            | `#282a36` (Canonical Twilight)  | `#fffbeb` (Alucard Ivory)    | Root workspace canvas (`.drc-root`)               |
| `--drc-bg-deep`       | `#21222c` (Deep Crypt Chrome)   | `#ede8d9` (Alucard Gutter)   | Code window chrome, footer bars, input wells      |
| `--drc-bg-card`       | `#2e303e` (Nocturne Card)       | `#ffffff` (Crisp Folio Card) | Primary `8px` `.drc-card` containers & forms      |
| `--drc-bg-surface`    | `#323544` (Elevated Tray)       | `#f5f2e8` (Warm Alabaster)   | Secondary `.drc-surface` panels, tab tracks       |
| `--drc-bg-sel`        | `#44475a` (Current Line)        | `#e7e2d3` (Selection Linen)  | Highlighted code lines, active rows, hover states |
| `--drc-ink`           | `#f8f8f2` (Moonlight White)     | `#1f1f29` (Obsidian Ink)     | Primary headings, source text, table titles       |
| `--drc-ink-sub`       | `#d6d7e2` (Soft Silver Ink)     | `#3b3c4f` (Charcoal Slate)   | Body paragraphs, port descriptions, settings      |
| `--drc-ink-muted`     | `#b6bfdf` (AA Comment Blue)     | `#57596f` (AA Alucard Slate) | Code comments, line numbers, meta timestamps      |
| `--drc-border`        | `#44475a` (Selection Rule)      | `#d9d3c3` (Parchment Rule)   | Standard card borders, table grid dividers        |
| `--drc-border-strong` | `#5c607a` (Elevated Rule)       | `#bdb5a2` (Control Outline)  | Input borders, outlined buttons, window frames    |
| `--drc-purple`        | `#bd93f9` (Vampire Purple)      | `#644ac9` (Alucard Purple)   | Default brand accent border & swatch dot          |
| `--drc-purple-text`   | `#ceaefc` (AA Selection Purple) | `#6132c2` (AA Royal Purple)  | Readable purple text, constants, default badges   |
| `--drc-purple-fill`   | `#bd93f9` (w/ `#191a21`)        | `#6132c2` (w/ `#ffffff`)     | Primary purple CTA fill (`--drc-on-purple`)       |
| `--drc-pink`          | `#ff79c6` (Synth Pink)          | `#a31467` (Alucard Magenta)  | Keyword accent ring & secondary synth swatch      |
| `--drc-pink-text`     | `#ff94d3` (AA Selection Pink)   | `#a81866` (AA Deep Magenta)  | Readable pink copy, language keywords, tags       |
| `--drc-cyan`          | `#8be9fd` (Spectral Cyan)       | `#036a96` (Alucard Cyan)     | Type highlight ring & cool synth swatch           |
| `--drc-cyan-text`     | `#8be9fd` (AA Spectral Cyan)    | `#0c6a80` (AA Deep Petrol)   | Readable cyan copy, types, interface tokens       |
| `--drc-green`         | `#50fa7b` (Neon Green)          | `#14710a` (Alucard Green)    | Function ring & live healthy port indicator       |
| `--drc-green-text`    | `#50fa7b` (AA Neon Green)       | `#147239` (AA Deep Emerald)  | Function names, passing CI badges, DO rules       |
| `--drc-orange-text`   | `#ffb86c` (Synth Amber)         | `#9c4706` (AA Burnt Ochre)   | Parameters, decorators, warning status pills      |
| `--drc-yellow-text`   | `#f1fa8c` (Moonlight Yellow)    | `#7c5a00` (AA Archival Gold) | String literals, pending port states              |
| `--drc-red-text`      | `#ff9e9e` (AA Alert Rose)       | `#bf1d2d` (AA Vampire Red)   | Form validation alerts, broken build badges       |
| `--drc-accent-fill`   | `var(--drc-purple-fill)`        | `var(--drc-purple-fill)`     | Dynamic live-switchable CTA & active tab fill     |
| `--drc-accent-text`   | `var(--drc-purple-text)`        | `var(--drc-purple-text)`     | Dynamic live-switchable AA text highlight         |

---

## 3. Typography & CJK Discipline: Sharp Geometric Display × Neutral UI × Fira Code

- **Display Headings (`--drc-font-display`)**: `"Outfit", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` (`.drc-display`) — delivers crisp nocturnal geometric poise with clean stroke modulation across Chinese and English headlines.
- **Workbench UI Sans (`--drc-font-ui`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — keeps dense theme port matrices, search inputs, and preference panels visually transparent so Dracula's vibrant palette takes center stage.
- **Syntax & Spec Monospace (`--drc-font-mono`)**: `"Fira Code", ui-monospace, "SF Mono", Menlo, monospace` (`.drc-mono`, `tabular-nums`) — displays ligatures (`=>`, `!==`, `::`), hex tokens (`#BD93F9`), and port counts (`412`) with rock-solid column stability.

| Typographic Role          | Font Variable        | Scale / Leading                       | Weight    | Bilingual CJK Guidance                                         |
| :------------------------ | :------------------- | :------------------------------------ | :-------- | :------------------------------------------------------------- |
| **Nocturne Hero H1**      | `--drc-font-display` | `clamp(2rem, 4.7vw, 3.5rem)` / `1.07` | `700`     | Tight `-0.02em` Latin tracking; open CJK line height `1.14`    |
| **Section Heading H2**    | `--drc-font-display` | `24px–30px` / `1.2`                   | `700`     | Pair with uppercase `--drc-font-mono` purple/pink kicker       |
| **UI Body & Tables**      | `--drc-font-ui`      | `13px–15px` / `1.7`                   | `400–500` | Keep `min-w-0` on flex/grid containers so CJK never overflows  |
| **Code & Token Specs**    | `--drc-font-mono`    | `11.5px–12.5px` / `1.75`              | `400–600` | Italicize comments/types optionally; enforce `overflow-x-auto` |
| **Pills & Status Badges** | `--drc-font-mono`    | `10px–11px` / `1.3`                   | `600`     | Uppercase `tracking-[0.06em]` with `1px` accent perimeter      |

---

## 4. Layout Rhythm, IDE Proportions & `390px` Mobile Safety

1. **Balanced `1200px` Multi-Pane Grid**: Top-level Nocturne IDE scenes anchor inside `max-w-[1200px] mx-auto px-4 sm:px-8` over `.drc-root`'s subtle dual radial ambient wash (`--drc-accent-soft` + `--drc-pink-soft`).
2. **Modular 7/5 & 6/6 Split Panes**: Desktop (`lg:grid-cols-12`) pairs hero narratives with live `<DrcSyntaxWindow>` previews, or searchable port registries with instant token inspectors. Below `1024px`, panels stack cleanly with generous vertical rhythm.
3. **`390px` & `540px` Zero-Overflow Guarantee**:
   - Root wrapper strictly applies `min-h-full w-full overflow-x-hidden`.
   - Every grid and flex child carries `min-w-0` so long repository commands or CSS variable names truncate or scroll safely.
   - Multi-column port tables (`examples/workspace.tsx`) and `<DrcSyntaxWindow>` code buffers wrap inner scrollable blocks in `overflow-x-auto`.
   - `<DrcAccentPicker>` and `<DrcTabs>` use `flex-wrap` so controls never clip on compact mobile screens.

---

## 5. Component Rules, 7-State Boundaries & Synth-Snap Motion

### Canonical Primitives (`primitives.tsx`)

- `<DrcCrescentMark>`: Clean-room geometric nocturnal crescent-and-prism SVG emblem built exclusively with `--drc-*` tokens (zero copyrighted mascot art).
- `<DrcIcon>`: Calibrated `1.75px` `lucide-react` wrapper (`xs: 14px`, `sm: 16px`, `md: 18px`, `lg: 22px`).
- `<DrcAccentPicker>`: Accessible `role="radiogroup"` switching `.drc-accent-purple`, `.drc-accent-pink`, `.drc-accent-cyan`, and `.drc-accent-green` live.
- `<DrcSyntaxWindow>`: Recessed `--drc-bg-deep` window chrome with red/yellow/green status dots, highlighted current line option (`--drc-bg-sel`), line numbers in `--drc-ink-muted`, and full Dracula syntax token highlighting.
- `<DrcButton>`, `<DrcBadge>`, `<DrcInput>`, `<DrcToggle>`, `<DrcTabs>`, `<DrcLoader>`: Complete 7-state IDE controls (`8px` cards, `6px` controls, `999px` pills).

### Interactive State Matrix

| Component       | Default                                                                          | Hover                                                  | Active / Focus-Visible                                                    | Disabled / Loading / Error                                                          |
| :-------------- | :------------------------------------------------------------------------------- | :----------------------------------------------------- | :------------------------------------------------------------------------ | :---------------------------------------------------------------------------------- |
| **`DrcButton`** | `6px` corner, `--drc-accent-fill` + `--drc-on-accent` (or `surface` / `outline`) | `92%` opacity / `--drc-glow-accent` hairline (`110ms`) | `2px` `--drc-accent` focus ring (`2px` offset)                            | `disabled`: `opacity-45 cursor-not-allowed`; `loading`: `aria-busy` + `<DrcLoader>` |
| **`DrcInput`**  | `--drc-bg-deep`, `1px` `--drc-border-strong`, `6px` radius                       | Border steps to `--drc-ink-muted`                      | `2px` `--drc-accent` focus ring (`2px` offset)                            | `error`: `--drc-red` border + `aria-invalid` + `role="alert"` in `--drc-red-text`   |
| **`DrcTabs`**   | `--drc-bg-surface` bar (`8px` radius), `1px` `--drc-border`                      | Label lifts to `--drc-ink`                             | Selected tab fills `--drc-accent-fill` with `--drc-on-accent`             | Full `role="tablist"` / `role="tab"` / `aria-selected` accessibility                |
| **`DrcToggle`** | Pill switch on `--drc-bg-deep`                                                   | Border tints `--drc-accent`                            | Checked track washes `--drc-accent-soft` + solid `--drc-accent-fill` knob | `110ms` synth snap (`--drc-ease-synth`)                                             |

### Synth-Snap Motion Tokens

| Token              | Value                            | Role                                                            |
| :----------------- | :------------------------------- | :-------------------------------------------------------------- |
| `--drc-dur-bite`   | `110ms`                          | Button clicks, toggle throws, active row hover highlights       |
| `--drc-dur-synth`  | `200ms`                          | Live 4-accent re-tinting and Dark ↔ Alucard polarity cross-fade |
| `--drc-dur-veil`   | `320ms`                          | Toast banner reveal (`.drc-veil-in`: `translateY(5px -> 0)`)    |
| `--drc-ease-synth` | `cubic-bezier(0.22, 1, 0.36, 1)` | Crisp exponential synth deceleration with zero wobble           |

All animations (`drc-fang-pulse`, `drc-moon-spin`, `drc-veil-in`) reduce cleanly to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Verification

Upstream Dracula's muted comment color (`#6272a4` on `#282a36` at `3.19:1`) and raw red on `#44475a` (`3.77:1`) fall below WCAG 2.1 AA for small text. `dracula-vampire` retains exact `#282a36`, `#44475a`, `#f8f8f2`, `#bd93f9`, `#ff79c6`, `#8be9fd`, and `#50fa7b` canonical hues while calibrating every text and muted token so **100% of pairs pass `>= 4.5:1` even on `#44475a` selection lines and `#f5f2e8` Alucard surfaces**:

- **Dark Mode (`.dark` — `#282a36` Canvas / `#44475a` Selection / `#21222c` Deep)**:
  - `--drc-ink` (`#f8f8f2`): **`13.78:1`** on `#282a36`, **`8.86:1`** on `#44475a`.
  - `--drc-ink-sub` (`#d6d7e2`): **`9.95:1`** on `#282a36`, **`6.40:1`** on `#44475a`.
  - `--drc-ink-muted` (`#b6bfdf`): **`7.82:1`** on `#282a36`, **`5.01:1`** on `#44475a`.
  - Accents on `#282a36` / `#44475a`: Purple `#ceaefc` (**`7.52:1` / `4.83:1`**), Pink `#ff94d3` (**`7.36:1` / `4.73:1`**), Cyan `#8be9fd` (**`10.29:1` / `6.61:1`**), Green `#50fa7b` (**`10.38:1` / `6.67:1`**), Orange `#ffb86c` (**`8.36:1` / `5.37:1`**), Yellow `#f1fa8c` (**`12.74:1` / `8.19:1`**), Red `#ff9e9e` (**`7.21:1` / `4.64:1`**).
  - Solid Buttons (`--drc-on-accent: #191a21` on `--drc-*-fill`): Purple **`7.19:1`**, Pink **`7.27:1`**, Cyan **`12.53:1`**, Green **`12.63:1`**, Red **`8.78:1`**.
- **Light Mode (`:root` — Alucard `#fffbeb` Ivory / `#f5f2e8` Alabaster / `#ffffff` Card)**:
  - `--drc-ink` (`#1f1f29`): **`15.86:1`** on `#fffbeb`, **`14.57:1`** on `#f5f2e8`.
  - `--drc-ink-sub` (`#3b3c4f`): **`10.67:1`** on `#fffbeb`, **`9.80:1`** on `#f5f2e8`.
  - `--drc-ink-muted` (`#57596f`): **`6.69:1`** on `#fffbeb`, **`6.14:1`** on `#f5f2e8`.
  - Accents on `#fffbeb` / `#f5f2e8`: Purple `#6132c2` (**`7.43:1` / `6.82:1`**), Pink `#a81866` (**`6.84:1` / `6.28:1`**), Cyan `#0c6a80` (**`5.84:1` / `5.36:1`**), Green `#147239` (**`5.70:1` / `5.23:1`**), Orange `#9c4706` (**`5.74:1` / `5.27:1`**), Yellow `#7c5a00` (**`5.90:1` / `5.42:1`**), Red `#bf1d2d` (**`5.99:1` / `5.50:1`**).
  - Solid Buttons (`#ffffff` on `--drc-*-fill`): Purple **`7.79:1`**, Pink **`7.17:1`**, Cyan **`6.12:1`**, Green **`5.97:1`**, Red **`6.28:1`**.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** replace `#282a36` Dracula twilight slate with flat `#000000` black or wash out Alucard Light Mode with sterile `#ffffff`-only flat pages lacking warm `#fffbeb` / `#f5f2e8` parchment hierarchy.
2. **DO NOT** use raw `#6272a4` comments or raw `#bd93f9` / `#ff79c6` / `#50fa7b` text directly on Alucard light surfaces — always resolve copy via `--drc-ink-muted` and `--drc-*-text`.
3. **DO NOT** drown cards in garish multi-layer cyberpunk neon blurs or animated rainbow borders — keep `--drc-glow-accent` razor-subtle and purposeful.
4. **DO NOT** hardcode dark-only or light-only hex values inside React scenes (`primitives.tsx` or `examples/*.tsx`); every color must flow through `var(--drc-*)`.
5. **DO NOT** let wide port tables or syntax buffers break `390px` mobile layouts — always wrap inner tables and `<pre>` rows in `overflow-x-auto` with `min-w-0` parent containers.
6. **DO NOT** include trademarked third-party vampire mascot artwork; use clean-room geometric emblems (`<DrcCrescentMark>`) and original Nocturne IDE domain copy.
