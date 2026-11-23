# DESIGN.md — One Dark Atom (`one-dark-atom`)

> Clean-room open-source developer movement honoring **Atom's MIT-licensed `one-dark-ui` / `one-dark-syntax` themes and the VS Code One Dark Pro syntax tradition** (normalized via MIT-licensed `tinted-theming/schemes` Base16 OneDark YAML) — pairing cool desaturated slate dark surfaces (`#282c34` Editor Slate / `#21252b` Sidebar Well / `#2c313a` Card / `#333842` Command Tray / `#3e4451` Active Line with `#abb2bf` / `#dfe4ed` chalk ink) and its celebrated low-glare six-hue syntax palette (**One Sky `#61afef`**, **One Coral `#e06c75`**, **One Sage `#98c379`**, **One Lavender `#c678dd`**, **One Gold `#e5c07b`**, and **One Cyan `#56b6c2`**) with crisp **Atom One Light** (`#fafafa` / `#eaeaeb` with `#383a42` graphite ink) inside the fictional hackable editor **ProtonLab**（质子工坊 · `ODK-14`）.

---

## 1. Philosophy & Visual Thesis: Cool Desaturated Slate & Pastel-Balanced Syntax, Distinct from Monokai Classic & Dracula

When GitHub released the **Atom One Dark** UI and syntax themes (`atom/one-dark-ui` and `atom/one-dark-syntax`, both MIT-licensed) in 2015 — later cemented across tens of millions of VS Code installations as **One Dark Pro** — it permanently reshaped how modern developers think about dark-mode ergonomics. Instead of high-saturation neon primaries over pure black or warm olive charcoal, One Dark introduced **scientific perceptual balance**:

- **Cool Desaturated Slate (`#282c34` canvas / `#21252b` chrome)** sits gently around hue `220°` with low chroma (`13%` saturation). It feels composed and modern without drifting into icy midnight blue (`#0f172a`), and its two-tier chrome contrast (`#21252b` recessed Tree-View sidebar & tab well framing a `#282c34` open editor buffer) creates instant spatial calm without drop-shadow clutter.
- **Chalk-Balanced Pastel Syntax (`#e06c75` coral, `#98c379` sage, `#61afef` sky, `#c678dd` lavender, `#e5c07b` gold, `#56b6c2` cyan)** distributes every syntax role across six evenly spaced hues of comparable perceived brightness so no single keyword screams louder than the surrounding logic during marathon coding sessions.
- **Atom One Light (`:root` `#fafafa` / `#eaeaeb`)** mirrors the exact same chrome hierarchy for daylight environments: a recessed cool-paper `#eaeaeb` Tree-View and status bar framing crisp `#fafafa` / `#ffffff` buffers inked in graphite `#383a42`, with all six syntax hues deepened cleanly into WCAG 2.1 AA daylight pigments.

**One Dark Atom** stands sharply apart from neighboring `retro-computing` editor movements:

- **Distinct from Monokai Classic (`monokai-classic`)**: Wimer Hazenberg's 2006 Monokai sits on **warm olive charcoal (`#272822` / `#1e1f1c`)** with electric, punchy neon accents (`#a6e22e` lime, `#f92672` hot magenta, `#fd971f` amber) and TextMate/Sublime minimap density strips. **One Dark Atom** inhabits **cool blue-gray slate (`#282c34` / `#21252b`)** with calm, evenly weighted pastel syntax hues (`#61afef` sky, `#e06c75` coral, `#98c379` sage, `#c678dd` lavender), **Tree-View file explorers with Git status badges**, **3px vertical Git diff gutter bars**, `2px` top-accented editor tabs, and `⌘⇧P` command palettes.
- **Distinct from Dracula Vampire (`dracula-vampire`) & Tokyo Night (`tokyo-night`)**: Dracula leans on rich nocturnal purple-plum (`#282a36` / `#bd93f9`) with theatrical gothic energy; Tokyo Night leans into deep indigo-navy neon signage (`#1a1b26`). One Dark Atom stays unmistakably **neutral cool slate (`#282c34`)** — the ergonomic baseline of the modern open-source IDE era.
- **Distinct from Gruvbox Retro (`gruvbox-retro`)**: Gruvbox celebrates warm earthy sepia-brown (`#282828`) and vintage parchment (`#fbf1c7`). One Dark Atom pairs cool slate dark with crisp neutral-white Atom One Light (`#fafafa`), prioritizing clarity across long TypeScript, Rust, and Git diff reviews.

### Five Non-Negotiable ProtonLab One Dark Laws

1. **Two-Tier Slate Depth (`#21252b` Chrome × `#282c34` Buffer)**: Always recess Tree-View sidebars, tab wells, input boxes, and bottom status bars into `--odk-bg-deep` (`#21252b` Dark / `#eaeaeb` Light) so the primary `--odk-bg` (`#282c34` Dark / `#fafafa` Light) editor canvas and `--odk-bg-card` (`#2c313a` / `#ffffff`) panes breathe effortlessly.
2. **2px Accent Top-Border Active Tabs & Git Gutter Bars**: Active file tabs carry a crisp `2px` `--odk-accent` top bar on `--odk-bg` seamlessly merging into the buffer below; edited lines display `3px` vertical Git diff bars in `--odk-sage` (added), `--odk-gold` (modified), or `--odk-coral` (deleted) right beside line numbers.
3. **Live 4-Hue Spectrum Customization**: Developers tune the editor's active UI accent live among **One Sky** (`.odk-accent-sky`, default `#61afef`), **One Lavender** (`.odk-accent-lavender`, `#c678dd`), **One Sage** (`.odk-accent-sage`, `#98c379`), and **One Coral** (`.odk-accent-coral`, `#e06c75`) while maintaining strict WCAG 2.1 AA across every solid button and soft badge.
4. **One Dark Pro Italic Keywords & Comments**: Load `JetBrains Mono` with genuine italic weights (`400;500`) so developers can toggle classic **One Dark Pro Italic** mode on lavender control-flow keywords and chalk comments without distorting Simplified Chinese prose.
5. **Mathematical AA Calibration Over Raw Theme Pitfalls**: Upstream Atom comments (`#5c6370` on `#282c34` = `2.70:1`) and raw One Light sage/gold (`#50a14f` = `3.15:1`, `#c18401` = `2.98:1` on `#fafafa`) fail WCAG 2.1 AA. `one-dark-atom` retains every authentic hex on decorative borders/gutters/swatches while routing readable labels through verified `--odk-ink-muted` (`#abb2bf` Dark / `#585b68` Light) and `--odk-*-text` tokens so **100% of Dark & Light pairs clear `>= 4.58:1`**.

---

## 2. Color & Surface Hierarchy: Cool Slate Dark (`.dark`) & Atom One Light (`:root`)

All visual tokens live strictly under the `--odk-*` namespace inside `tokens.css`, with explicit `color-scheme: dark;` on `.dark` (default) and `color-scheme: light;` on `:root`. Every single entry below matches `tokens.css` 1-to-1 and clears `>= 4.58:1` WCAG 2.1 AA across all five surface tiers and alpha-composited soft badges.

| Token (`tokens.css`)  | `.dark` One Dark Slate (Default)   | `:root` Atom One Light          | ProtonLab IDE Role                                                |
| :-------------------- | :--------------------------------- | :------------------------------ | :---------------------------------------------------------------- |
| `--odk-bg`            | `#282c34` (One Dark Slate)         | `#fafafa` (One Light Canvas)    | Primary viewport & editor buffer canvas (`.odk-root`)             |
| `--odk-bg-deep`       | `#21252b` (Atom Sidebar Well)      | `#eaeaeb` (Light Sidebar Well)  | Tree-View explorer, tab strip, bottom status bar & input wells    |
| `--odk-bg-card`       | `#2c313a` (Elevated Slate Card)    | `#ffffff` (Pure Light Card)     | Primary `6px` `.odk-card` panels, package specs & license forms   |
| `--odk-bg-surface`    | `#333842` (Command Tray)           | `#f0f0f1` (Light Command Tray)  | Elevated `.odk-tray` palettes, tab tracks & toolbar surfaces      |
| `--odk-bg-active`     | `#3e4451` (Active Selection)       | `#e5e5e6` (Light Active Line)   | Focused code line, hovered Tree-View item & selected table row    |
| `--odk-ink`           | `#dfe4ed` (Crisp Chalk Ink)        | `#383a42` (One Light Graphite)  | Primary headlines, active file tabs & source identifiers          |
| `--odk-ink-sub`       | `#c6ccd7` (Balanced Chalk Sub)     | `#4f525e` (Slate Subtext Ink)   | Secondary prose, package descriptions & settings explanations     |
| `--odk-ink-muted`     | `#abb2bf` (Canonical Atom Chalk)   | `#585b68` (AA Graphite Comment) | Code comments, gutter line numbers & status metrics (`>= 4.58:1`) |
| `--odk-border`        | `#3b4048` (Slate Pane Rule)        | `#d4d5d9` (Cool Paper Rule)     | Card frames, Tree-View dividers & table gridlines                 |
| `--odk-border-strong` | `#4f5666` (Control Perimeter)      | `#b1b3bc` (Crisp Input Rim)     | Input borders, outlined buttons & IDE window frames               |
| `--odk-border-faint`  | `#2f343e` (Subtle Gutter Hairline) | `#e5e6e8` (Quiet Row Divider)   | Subtle horizontal dividers inside directory trees & diff rows     |
| `--odk-sky`           | `#61afef` (One Sky Blue)           | `#4078f2` (Atom Light Blue)     | Default active tab `2px` top indicator, focus outline & dot       |
| `--odk-sky-text`      | `#91ccfa` (AA Luminous Sky)        | `#1d52bf` (AA Deep Sky Blue)    | Function names, active links & default sky soft badges            |
| `--odk-sky-fill`      | `#61afef` (w/ `#1b1f26` ink)       | `#1d52bf` (w/ `#ffffff` ink)    | Primary sky CTA fill paired with `--odk-on-sky`                   |
| `--odk-coral`         | `#e06c75` (One Coral Red)          | `#e45649` (Atom Light Red)      | Deleted Git gutter bar, invalid input rim & coral swatch dot      |
| `--odk-coral-text`    | `#ffb0b7` (AA Luminous Coral)      | `#ae271c` (AA Deep Coral Red)   | JSX tags, properties, deleted diff text & `role="alert"` errors   |
| `--odk-coral-fill`    | `#c23b47` (w/ `#ffffff` ink)       | `#ae271c` (w/ `#ffffff` ink)    | Solid coral CTA fill paired with `--odk-on-coral`                 |
| `--odk-sage`          | `#98c379` (One Sage Green)         | `#50a14f` (Atom Light Green)    | Added Git gutter bar, verified package rim & sage swatch dot      |
| `--odk-sage-text`     | `#b5da99` (AA Bright Sage)         | `#266924` (AA Deep Forest Sage) | String literals, Git `+` diff lines & verified status badges      |
| `--odk-sage-fill`     | `#98c379` (w/ `#1b1f26` ink)       | `#266924` (w/ `#ffffff` ink)    | Solid sage CTA fill paired with `--odk-on-sage`                   |
| `--odk-lavender`      | `#c678dd` (One Lavender)           | `#a626a4` (Atom Light Purple)   | Keyword indicator ring & second spectrum swatch dot               |
| `--odk-lavender-text` | `#e7b9f5` (AA Luminous Lavender)   | `#851c84` (AA Deep Plum)        | Control keywords (`export`, `return`, `async`) & lavender chips   |
| `--odk-lavender-fill` | `#c678dd` (w/ `#1b1f26` ink)       | `#851c84` (w/ `#ffffff` ink)    | Solid lavender CTA fill paired with `--odk-on-lavender`           |
| `--odk-gold`          | `#e5c07b` (One Gold)               | `#c18401` (Atom Light Gold)     | Modified Git gutter bar & warning indicator border                |
| `--odk-gold-text`     | `#f0d69e` (AA Bright Gold)         | `#7a5100` (AA Deep Ochre)       | TypeScript classes, interfaces, modified Git filenames            |
| `--odk-cyan`          | `#56b6c2` (One Cyan)               | `#0184bc` (Atom Light Cyan)     | Operator & regex indicator border                                 |
| `--odk-cyan-text`     | `#8cd9e3` (AA Bright Cyan)         | `#006478` (AA Deep Teal Cyan)   | Built-in operators, escape sequences & startup-time metrics       |
| `--odk-accent-fill`   | `var(--odk-sky-fill)`              | `var(--odk-sky-fill)`           | Live-switchable CTA & active tab fill (`--odk-on-accent`)         |
| `--odk-accent-text`   | `var(--odk-sky-text)`              | `var(--odk-sky-text)`           | Live-switchable AA text highlight across all ProtonLab scenes     |
| `--odk-accent-soft`   | `var(--odk-sky-soft)`              | `var(--odk-sky-soft)`           | Translucent soft wash for active chips & palette rows             |

### Semantic Surface Pairing Guide

- **Atom IDE Shell Anatomy**: Wrap `<OdkWorkbenchPane>` with a `#21252b` (`--odk-bg-deep`) top tab bar, left Tree-View sidebar, and bottom status line framing a `#282c34` (`--odk-bg`) editor plane and `#3e4451` (`--odk-bg-active`) focused code line.
- **Dark Coral Button Precision**: Because raw `#e06c75` sits in a mid-luminance band where white text falls to `3.3:1`, solid coral buttons use `--odk-coral-fill: #c23b47` with `#ffffff` (`5.26:1` AA!) while keeping authentic `#e06c75` on borders, Git deletion gutters, and swatch dots.
- **Git Status Semantics**: Follow Atom's timeless Git color coding consistently across Tree-View filenames and diff gutters — `--odk-sage` for untracked/added, `--odk-gold` for modified, and `--odk-coral` for deleted/conflicts.

---

## 3. Typography & CJK Discipline: Plus Jakarta Sans × Inter × JetBrains Mono (Italic-Ready)

Atom's modern Electron interface paired crisp neutral UI sans-serifs across its Tree-View and command palette with a legible monospace editor buffer where **One Dark Pro Italic** styling subtly separates comments and control keywords from concrete identifiers. Every font variable appends Simplified Chinese sans fallbacks (`"PingFang SC", "Noto Sans SC", "Hiragino Sans GB"`):

- **Product Display (`--odk-font-display`)**: `"Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` (`.odk-display`). Brings smooth modern geometry to ProtonLab hero headings, package overview titles, and release badges.
- **IDE Chrome Sans (`--odk-font-ui`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`. Keeps Tree-View directories, `⌘⇧P` command palettes, status bars, and settings forms razor-clean at compact `12px–14px` sizes.
- **One Dark Pro Monospace (`--odk-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, "PingFang SC", "Noto Sans SC", monospace` (`.odk-mono`, `font-variant-numeric: tabular-nums`). Loaded with true italic (`400;500`) weights so italic lavender keywords and chalk comments match the beloved VS Code One Dark Pro look cleanly.

| Typographic Role             | Font Variable        | Size / Leading                         | Weight    | Bilingual CJK Guidance                                              |
| :--------------------------- | :------------------- | :------------------------------------- | :-------- | :------------------------------------------------------------------ |
| **Workbench Hero H1**        | `--odk-font-display` | `clamp(1.9rem, 4.3vw, 3.2rem)` / `1.1` | `700–800` | Tight `-0.02em` Latin tracking; open `1.16` leading for CJK titles  |
| **Section Heading H2**       | `--odk-font-display` | `20px–26px` / `1.22`                   | `700`     | Pair under uppercase `--odk-font-mono` package scope tag (`11px`)   |
| **Pane & Card Heading H3**   | `--odk-font-display` | `15px–17px` / `1.3`                    | `600–700` | Clean bilingual titles with zero ornamental text shadows            |
| **IDE Chrome & Body Copy**   | `--odk-font-ui`      | `13px–14.5px` / `1.65`                 | `400–500` | Always set `min-w-0` on flex/grid containers for clean CJK wrapping |
| **Code Buffers & Diffs**     | `--odk-font-mono`    | `11.5px–12.5px` / `1.75`               | `400–600` | Optional true italic on Latin keywords/comments; `overflow-x-auto`  |
| **Status Bar & Scope Chips** | `--odk-font-mono`    | `10.5px–11.5px` / `1.3`                | `600`     | Strict `tabular-nums` for `Ln 14, Col 28`, startup ms & downloads   |

### Bilingual Developer Editorial Rules

1. Keep canonical Atom / VS Code identifiers (`one-dark-ui`, `one-dark-syntax`, `base16-onedark.yaml`, `apm install`, `settings.json`, `⌘⇧P`, `UTF-8`, `LF`) verbatim in `--odk-font-mono` beside clear Simplified Chinese copy (`树状文件浏览器`, `Git 行号变更槽`, `命令面板`).
2. Apply italic styling (`italic` class) exclusively to Latin monospace syntax comments and keywords when the user toggles **One Dark Pro Italic** on — never italicize Simplified Chinese UI copy or headings.
3. Maintain `1.65` line height on Chinese preference notes and package summaries so cool slate `#282c34` and bright `#fafafa` surfaces stay restful across long sessions.

---

## 4. Layout Rhythm, Tree-View Chrome & `390px` Mobile Safety

Modern hackable editors organize dense developer information into clear, docked zones without feeling cramped. **ProtonLab** preserves that IDE discipline across `390px` phones, `540px` tablets, and `1200px` desktop displays:

1. **Disciplined `1200px` Editor Container**: Wrap every scene in `max-w-[1200px] mx-auto px-4 sm:px-8` inside `.odk-root` (`min-h-full w-full overflow-x-hidden`).
2. **12-Column Split-Pane Proportions (`lg:grid-cols-12`, `gap-6`)**:
   - **Landing (`examples/landing.tsx`)**: Pairs a crisp hero copy & live 4-hue accent switcher with a full-featured `<OdkWorkbenchPane>` displaying Tree-View sidebar, `2px` sky-topped file tabs, Git diff gutter bars, and docked statusline, followed by 4 One Dark Pro engineering pillars.
   - **APM Registry (`examples/workspace.tsx`)**: Pairs a 7-column searchable/sortable package benchmark table with a 5-column live Base16 OneDark YAML & `one-dark-ui` token inspector.
   - **Syntax & Diff Lab (`examples/content-or-chat.tsx`)**: Pairs a 7-column multi-buffer `<OdkWorkbenchPane>` (switching `editor.tsx`, `base16-onedark.yaml`, and `git-diff.patch`) with a 5-column interactive `⌘⇧P` Command Palette filter and 6-hue scope breakdown.
3. **Clean `4px` / `8px` IDE Rhythm**:
   - Section cadence: `space-y-6` to `space-y-8`.
   - Card padding: `p-4 sm:p-5` framed by `1px` `--odk-border` hairlines and `6px` corners (`--odk-radius-card`).
   - Control heights: `h-8` (`32px`) toolbar actions, `h-10` (`40px`) primary buttons and publisher inputs.
4. **Zero Horizontal Overflow at `390px` & `540px`**:
   - Root wrapper applies `min-h-full w-full overflow-x-hidden`.
   - Every flex/grid column includes `min-w-0` so long `apm` install commands and package names scroll locally or truncate cleanly.
   - Inside `<OdkWorkbenchPane>`, the left Tree-View sidebar hides gracefully (`hidden sm:flex`) on ultra-narrow mobile screens so source code lines enjoy full readable width inside their `overflow-x-auto` buffer.
   - All APM benchmark tables and `settings.json` previews wrap in `overflow-x-auto`; `<OdkHuePicker>` and `<OdkTabs>` use `flex-wrap`.

---

## 5. Component Rules, 7-State Boundaries & Electron IDE Motion

### Canonical Primitives (`primitives.tsx`)

- `<OdkOrbitMark>`: Clean-room orbital proton/atom ring emblem drawn purely from `var(--odk-*)` tokens (cool slate core + sky, lavender, sage, and coral orbital nodes).
- `<OdkIcon>`: Balanced `1.6px` `lucide-react` wrapper (`xs: 14px / 1.7px`, `sm: 16px / 1.6px`, `md: 18px / 1.6px`, `lg: 22px / 1.5px`).
- `<OdkHuePicker>`: Accessible `role="radiogroup"` switching live among `.odk-accent-sky`, `.odk-accent-lavender`, `.odk-accent-sage`, and `.odk-accent-coral`.
- `<OdkWorkbenchPane>`: Authentic Atom / VS Code IDE pane featuring:
  - `--odk-bg-deep` tab bar with crisp `2px` `--odk-accent` top edge on the active file tab.
  - Optional collapsible Tree-View sidebar (`hidden sm:flex`) with Git status color badges (`M` gold, `A` sage, `D` coral).
  - Source buffer on `--odk-bg` with `3px` vertical Git gutter indicators (`added` / `modified` / `deleted`), `--odk-bg-active` focused row, optional **One Dark Pro Italic** scopes, and `overflow-x-auto` safety.
  - Bottom `--odk-bg-deep` status bar (`main*`, `UTF-8`, `LF`, active language, `Ln/Col`).
- `<OdkButton>`, `<OdkBadge>`, `<OdkInput>`, `<OdkToggle>`, `<OdkTabs>`, `<OdkLoader>`: Full 7-state IDE controls.

### Interactive 7-State Matrix

| Component       | Default                                                                       | Hover                                             | Active / Focus-Visible                                                    | Disabled / Loading / Error                                                            |
| :-------------- | :---------------------------------------------------------------------------- | :------------------------------------------------ | :------------------------------------------------------------------------ | :------------------------------------------------------------------------------------ |
| **`OdkButton`** | `4px` corner, `--odk-accent-fill` + `--odk-on-accent` (or `tray` / `outline`) | `92%` opacity / `--odk-accent` rim lift (`110ms`) | `2px` `--odk-accent` focus outline (`2px` offset)                         | `disabled`: `opacity-45 cursor-not-allowed`; `loading`: `aria-busy` + `<OdkLoader>`   |
| **`OdkInput`**  | `--odk-bg-deep` well, `1px` `--odk-border-strong`, `4px` radius               | Border rises toward `--odk-ink-muted`             | `2px` `--odk-accent` focus outline (`2px` offset)                         | `error`: `--odk-coral` border + `aria-invalid` + `role="alert"` in `--odk-coral-text` |
| **`OdkTabs`**   | `--odk-bg-surface` track (`6px` radius), `1px` `--odk-border`                 | Inactive tab text brightens to `--odk-ink`        | Selected tab fills `--odk-accent-fill` with `--odk-on-accent` ink         | Complete ARIA `tablist` / `tab` / `aria-selected` semantics                           |
| **`OdkToggle`** | Recessed `--odk-bg-deep` pill switch with `1px` `--odk-border-strong`         | Perimeter highlights `--odk-accent`               | Checked track washes `--odk-accent-soft` + solid `--odk-accent-fill` knob | Smooth `110ms` IDE detent (`--odk-ease-ide`)                                          |
| **`OdkBadge`**  | `999px` chip, `1px` `--odk-*` border + `--odk-*-soft` fill + `--odk-*-text`   | Static token badge (`>= 4.65:1` contrast)         | Focusable only inside interactive filter controls                         | Token & validation errors strictly consume `--odk-coral` / `--odk-coral-text`         |

### Smooth Electron IDE Motion Tokens

| Token               | Value                            | Role                                                                |
| :------------------ | :------------------------------- | :------------------------------------------------------------------ |
| `--odk-dur-snap`    | `110ms`                          | Tab switches, Tree-View hover states & toggle flips                 |
| `--odk-dur-theme`   | `180ms`                          | Live 4-hue accent cross-fade & One Dark ↔ One Light polarity switch |
| `--odk-dur-palette` | `240ms`                          | `⌘⇧P` command palette entry slide (`.odk-palette-drop`)             |
| `--odk-ease-ide`    | `cubic-bezier(0.22, 1, 0.36, 1)` | Composed exponential ease-out with zero bounce overshoot            |

All keyframes (`odk-caret-pulse`, `odk-orbit-spin`, `odk-palette-drop`) collapse cleanly to `0.01ms` and `animation-iteration-count: 1` inside `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Verification

Classic Atom One Dark comments (`#5c6370` on `#282c34` = `2.70:1`) and raw Atom One Light strings/classes (`#50a14f` = `3.15:1`, `#c18401` = `2.98:1` on `#fafafa`) fail strict WCAG 2.1 AA when copied verbatim into web UI copy. `one-dark-atom` honors all canonical One Dark (`#282c34`, `#21252b`, `#3e4451`, `#abb2bf`, `#61afef`, `#e06c75`, `#98c379`, `#c678dd`, `#e5c07b`, `#56b6c2`) and One Light (`#fafafa`, `#eaeaeb`, `#383a42`) architecture while calibrating every foreground `-text`, `-muted`, `-fill`, and alpha-composited `-soft` pair so **100% of Dark & Light combinations clear `>= 4.58:1` WCAG 2.1 AA** (with light/dark background luminance separation of `0.931`, vastly exceeding the `0.20` threshold):

- **Dark Mode (`.dark` — Cool Slate `#282c34` Canvas / `#21252b` Deep / `#2c313a` Card / `#333842` Surface / `#3e4451` Active)**:
  - `--odk-ink` (`#dfe4ed`): **`10.97:1`** on `#282c34`, **`12.18:1`** on `#21252b`, **`10.17:1`** on `#2c313a`, **`9.05:1`** on `#333842`, **`7.54:1`** on `#3e4451`.
  - `--odk-ink-sub` (`#c6ccd7`): **`8.59:1`** on `#282c34`, **`5.91:1`** on `#3e4451`.
  - `--odk-ink-muted` (`#abb2bf` — canonical Atom chalk!): **`6.57:1`** on `#282c34`, **`7.30:1`** on `#21252b`, **`5.42:1`** on `#333842`, **`4.58:1`** on `#3e4451`.
  - Calibrated `-text` syntax hues on `#282c34` / worst-case soft badge over `#3e4451`:
    - One Sky Text `#91ccfa`: **`8.48:1`** on `#282c34` (soft badge on `#3e4451`: **`5.06:1`**).
    - One Coral Text `#ffb0b7`: **`8.10:1`** on `#282c34` (soft badge on `#3e4451`: **`4.79:1`**).
    - One Sage Text `#b5da99`: **`9.48:1`** on `#282c34` (soft badge on `#3e4451`: **`5.43:1`**).
    - One Lavender Text `#e7b9f5`: **`8.82:1`** on `#282c34` (soft badge on `#3e4451`: **`5.07:1`**).
    - One Gold Text `#f0d69e`: **`10.18:1`** on `#282c34` (soft badge on `#3e4451`: **`5.64:1`**).
    - One Cyan Text `#8cd9e3`: **`9.32:1`** on `#282c34` (soft badge on `#3e4451`: **`5.41:1`**).
  - Solid Dark Buttons (`--odk-on-*` on `--odk-*-fill`): Sky **`7.53:1`** (`#1b1f26` on `#61afef`), Coral **`5.26:1`** (`#ffffff` on `#c23b47`), Sage **`9.02:1`**, Lavender **`5.61:1`**, Gold **`9.97:1`**, Cyan **`7.74:1`**.
- **Light Mode (`:root` — Atom One Light `#fafafa` Canvas / `#eaeaeb` Deep / `#ffffff` Card / `#f0f0f1` Surface / `#e5e5e6` Active)**:
  - `--odk-ink` (`#383a42`): **`10.89:1`** on `#fafafa`, **`11.37:1`** on `#ffffff`, **`9.89:1`** on `#f0f0f1`, **`8.94:1`** on `#e5e5e6`.
  - `--odk-ink-sub` (`#4f525e`): **`7.50:1`** on `#fafafa`, **`6.16:1`** on `#e5e5e6`.
  - `--odk-ink-muted` (`#585b68`): **`6.45:1`** on `#fafafa`, **`5.86:1`** on `#f0f0f1`, **`5.30:1`** on `#e5e5e6`.
  - Calibrated `-text` syntax hues on `#fafafa` / worst-case soft badge over `#e5e5e6`:
    - Deep One Sky `#1d52bf`: **`7.18:1`** on `#fafafa` (soft badge on `#e5e5e6`: **`5.05:1`**).
    - Deep One Coral `#ae271c`: **`6.69:1`** on `#fafafa` (soft badge on `#e5e5e6`: **`4.94:1`**).
    - Deep One Sage `#266924`: **`6.53:1`** on `#fafafa` (soft badge on `#e5e5e6`: **`4.93:1`**).
    - Deep One Lavender `#851c84`: **`7.61:1`** on `#fafafa` (soft badge on `#e5e5e6`: **`5.34:1`**).
    - Deep One Gold `#7a5100`: **`6.79:1`** on `#fafafa` (soft badge on `#e5e5e6`: **`5.02:1`**).
    - Deep One Cyan `#006478`: **`6.47:1`** on `#fafafa` (soft badge on `#e5e5e6`: **`4.81:1`**).
  - Solid Light Buttons (`#ffffff` on `--odk-*-fill`): Sky **`7.50:1`**, Coral **`6.98:1`**, Sage **`6.82:1`**, Lavender **`7.95:1`**, Gold **`7.09:1`**, Cyan **`6.76:1`**.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** warm up One Dark's signature cool slate (`#282c34` / `#21252b`) into olive charcoal (`#272822`, Monokai) or pure OLED black (`#000000`) — the cool `220°` low-chroma slate is the soul of Atom One Dark.
2. **DO NOT** render raw `#5c6370` dark comments (`2.70:1` fail) or copy dark pastel `#98c379` / `#e5c07b` / `#61afef` hues directly onto `#fafafa` Atom One Light surfaces — always consume `--odk-ink-muted` and `--odk-*-text`.
3. **DO NOT** inflate editor panes with `24px` pill radii, heavy glassmorphism blur, or neon purple drop-shadow halos; keep Atom UI crisp (`6px` cards, `4px` controls, `1px` `--odk-border` hairlines, `2px` `--odk-accent` top tab bars).
4. **DO NOT** italicize Simplified Chinese copy or UI headings; confine italic styling strictly to Latin monospace keywords and comments when One Dark Pro Italic is toggled on.
5. **DO NOT** hardcode dark or light polarity hex literals inside React scene files (`primitives.tsx` or `examples/*.tsx`); consume exclusively `var(--odk-*)` tokens.
6. **DO NOT** allow Tree-View sidebars, APM benchmark tables, or Git diff buffers to break `390px` mobile viewports — hide optional Tree-View sidebars on extra-small screens (`hidden sm:flex`), apply `min-w-0` on grid cells, and wrap wide code/table blocks in `overflow-x-auto`.
7. **DO NOT** ignore `prefers-reduced-motion` on blinking code carets, orbital loaders, or `⌘⇧P` command palette drops.
