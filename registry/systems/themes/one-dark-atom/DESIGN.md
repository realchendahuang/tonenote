# DESIGN.md — One Dark Atom (`one-dark-atom`)

> Open-source hackable editor aesthetic grounded in **Atom's MIT-licensed `one-dark-ui` / `one-dark-syntax` themes and the VS Code One Dark Pro syntax tradition** (normalized via MIT-licensed `tinted-theming/schemes` Base16 OneDark YAML) — pairing cool desaturated slate dark surfaces (`#282c34` Editor Slate / `#21252b` Sidebar Well / `#2c313a` Card / `#333842` Command Tray / `#3e4451` Active Line with `#abb2bf` / `#dfe4ed` chalk ink and `#5c6370` canonical comment reference) and its celebrated six-hue syntax spectrum (**One Sky `#61afef`**, **One Coral `#e06c75`**, **One Sage `#98c379`**, **One Purple `#c678dd`**, **One Gold `#e5c07b`**, and **One Cyan `#56b6c2`**) with crisp **Atom One Light** (`#fafafa` / `#eaeaeb` with `#383a42` graphite ink) inside the fictional hackable editor **ProtonLab**.

---

## 1. Visual Thesis: Cool Desaturated Slate & Hackable Editor Chrome

When GitHub released **Atom One Dark** (`atom/one-dark-ui` and `atom/one-dark-syntax`, MIT) in 2015 — later adopted by tens of millions of developers as **One Dark Pro** — it established the modern cool-slate ergonomic baseline:

- **Two-Tier Cool Desaturated Slate (`#282c34` canvas / `#21252b` chrome)**: Sits around hue `220°` at low chroma (`13%` saturation). Recessing the Tree-View sidebar, tab bar, and bottom status bar into `#21252b` (`--odk-bg-deep`) lets the open `#282c34` (`--odk-bg`) editor buffer stand out naturally without drop-shadow clutter.
- **Balanced Six-Hue Pastel Syntax**: One Sky (`#61afef`), One Coral (`#e06c75`), One Sage (`#98c379`), One Purple (`#c678dd`), One Gold (`#e5c07b`), and One Cyan (`#56b6c2`) carry even perceived brightness across functions, tags, strings, keywords, types, and operators.
- **Atom One Light (`:root` `#fafafa` / `#eaeaeb`)**: Mirrors the exact same chrome hierarchy in daylight with `#383a42` graphite ink and deepened AA daylight syntax tokens.
- **Unmistakable Hackable Editor Grammar**: Collapsible Tree-View folders with Git M/A/D file badges, `2px` `--odk-accent` top-bordered active tabs, `3px` vertical Git gutter markers, floating `⌘⇧P` Command Palette overlays, `apm` package manager views, and live `config.cson` configuration export.

---

## 2. Color & Surface Token Architecture (`tokens.css`)

All visual tokens live strictly under `--odk-*` in `tokens.css`, with `color-scheme: light` on `:root` (Atom One Light) and `color-scheme: dark` on `.dark` (Atom One Dark, default), plus scoped `.odk-preview-dark` / `.odk-preview-light` live preview wrappers and `.odk-accent-sky`, `.odk-accent-lavender`, `.odk-accent-sage`, `.odk-accent-coral` accent modifiers.

| Token                 | `.dark` One Dark Slate (Default) | `:root` Atom One Light | Editor UI Role                                              |
| :-------------------- | :------------------------------- | :--------------------- | :---------------------------------------------------------- |
| `--odk-bg`            | `#282c34`                        | `#fafafa`              | Primary viewport & editor buffer canvas (`.odk-root`)       |
| `--odk-bg-deep`       | `#21252b`                        | `#eaeaeb`              | Tree-View sidebar, tab bar, status bar & recessed inputs    |
| `--odk-bg-card`       | `#2c313a`                        | `#ffffff`              | Elevated `6px` `.odk-card` panels & settings sections       |
| `--odk-bg-surface`    | `#333842`                        | `#f0f0f1`              | Elevated `.odk-tray` trays, command rows & tab tracks       |
| `--odk-bg-active`     | `#3e4451`                        | `#e5e5e6`              | Focused editor line, active Tree-View file & selected item  |
| `--odk-ink`           | `#dfe4ed`                        | `#383a42`              | Primary headlines, active tab titles & source identifiers   |
| `--odk-ink-sub`       | `#c6ccd7`                        | `#4f525e`              | Secondary body prose, package summaries & descriptions      |
| `--odk-ink-muted`     | `#abb2bf`                        | `#585b68`              | Readable chalk comments, line numbers & status bar metadata |
| `--odk-comment`       | `#5c6370`                        | `#a0a1a7`              | Canonical Atom comment swatch reference (decorative/swatch) |
| `--odk-border`        | `#3b4048`                        | `#d4d5d9`              | Pane hairlines, Tree-View borders & table rules             |
| `--odk-border-strong` | `#4f5666`                        | `#b1b3bc`              | IDE window frames, input borders & command palette outline  |
| `--odk-border-faint`  | `#2f343e`                        | `#e5e6e8`              | Quiet internal dividers inside file lists & commit logs     |
| `--odk-sky`           | `#61afef`                        | `#4078f2`              | Default `2px` active tab top border, focus ring & dot       |
| `--odk-sky-text`      | `#91ccfa`                        | `#1d52bf`              | AA function tokens, active badges & links                   |
| `--odk-sky-fill`      | `#61afef`                        | `#1d52bf`              | Primary sky CTA fill paired with `--odk-on-sky`             |
| `--odk-coral`         | `#e06c75`                        | `#e45649`              | Deleted Git gutter bar, invalid input rim & coral dot       |
| `--odk-coral-text`    | `#ffb0b7`                        | `#ae271c`              | AA tags, properties, deleted diff rows & validation errors  |
| `--odk-coral-fill`    | `#c23b47`                        | `#ae271c`              | Solid coral CTA fill paired with `--odk-on-coral`           |
| `--odk-sage`          | `#98c379`                        | `#50a14f`              | Added Git gutter bar, staged badge rim & sage dot           |
| `--odk-sage-text`     | `#b5da99`                        | `#266924`              | AA strings, Git `+` diff rows & verified package status     |
| `--odk-sage-fill`     | `#98c379`                        | `#266924`              | Solid sage CTA fill paired with `--odk-on-sage`             |
| `--odk-lavender`      | `#c678dd`                        | `#a626a4`              | Purple syntax swatch & active lavender accent border        |
| `--odk-lavender-text` | `#e7b9f5`                        | `#851c84`              | AA italic control keywords (`export`, `return`, `import`)   |
| `--odk-lavender-fill` | `#c678dd`                        | `#851c84`              | Solid lavender CTA fill paired with `--odk-on-lavender`     |
| `--odk-gold`          | `#e5c07b`                        | `#c18401`              | Modified Git gutter bar & warning indicator border          |
| `--odk-gold-text`     | `#f0d69e`                        | `#7a5100`              | AA types, interfaces, CSON keys & modified Tree-View files  |
| `--odk-cyan`          | `#56b6c2`                        | `#0184bc`              | Operator & regex indicator swatch                           |
| `--odk-cyan-text`     | `#8cd9e3`                        | `#006478`              | AA operators, hunk headers & startup-ms metrics             |
| `--odk-accent`        | `var(--odk-sky)`                 | `var(--odk-sky)`       | Active live-switchable accent border & indicator            |
| `--odk-accent-text`   | `var(--odk-sky-text)`            | `var(--odk-sky-text)`  | Active live-switchable AA text highlight                    |
| `--odk-accent-fill`   | `var(--odk-sky-fill)`            | `var(--odk-sky-fill)`  | Active live-switchable CTA & active tab fill                |
| `--odk-on-accent`     | `var(--odk-on-sky)`              | `var(--odk-on-sky)`    | High-contrast ink on `--odk-accent-fill`                    |
| `--odk-accent-soft`   | `var(--odk-sky-soft)`            | `var(--odk-sky-soft)`  | Translucent tint wash for active chips & selected badges    |

---

## 3. Typography & Bilingual CJK Rules

- **Display (`--odk-font-display`)**: `"Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` (`.odk-display`)
- **IDE Chrome UI (`--odk-font-ui`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- **Italic-Ready Monospace (`--odk-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, "PingFang SC", "Noto Sans SC", monospace` (`.odk-mono`, `tabular-nums`)

Confine true italics strictly to Latin monospace keywords and comments when One Dark Pro Italics is enabled; never italicize Simplified Chinese headings or interface labels.

---

## 4. Core Primitives & Motion Tokens

Exported primitives in `primitives.tsx`: `<OdkOrbitMark>`, `<OdkIcon>`, `<OdkLoader>`, `<OdkButton>`, `<OdkBadge>`, `<OdkInput>`, `<OdkToggle>`, `<OdkTabs>`, `<OdkHuePicker>`, `<OdkCommandPalette>`, `<OdkSyntaxSextet>`, `<OdkWorkbenchPane>`.

| Motion Token        | Value                            | Purpose                                                          |
| :------------------ | :------------------------------- | :--------------------------------------------------------------- |
| `--odk-dur-snap`    | `110ms`                          | Tab activation, Tree-View hover & switch detents                 |
| `--odk-dur-theme`   | `180ms`                          | Accent hue switch & One Dark ↔ One Light surface transitions     |
| `--odk-dur-palette` | `240ms`                          | Floating `⌘⇧P` Command Palette drop reveal (`.odk-palette-drop`) |
| `--odk-ease-ide`    | `cubic-bezier(0.22, 1, 0.36, 1)` | Composed ease-out curve with zero distracting bounce             |

All keyframe animations (`odk-caret-pulse`, `odk-orbit-spin`, `odk-palette-drop`) honor `@media (prefers-reduced-motion: reduce)`.

---

## 5. WCAG 2.1 AA Contrast Verification

Raw Atom One Dark comments (`#5c6370` on `#282c34` = `2.70:1`) and raw Atom One Light sage/gold (`#50a14f` = `3.15:1`, `#c18401` = `2.98:1` on `#fafafa`) fall below WCAG 2.1 AA for small text. `one-dark-atom` keeps every canonical hex on swatches, borders, and gutter bars (`--odk-comment`, `--odk-sky`, `--odk-coral`, `--odk-sage`, `--odk-lavender`, `--odk-gold`, `--odk-cyan`) while routing readable text through calibrated `-text` and `--odk-ink-muted` tokens so 100% of Dark & Light foreground/background pairs clear `>= 4.58:1` WCAG 2.1 AA:

- **Dark Mode (`.dark`, `#282c34` canvas / `#21252b` deep / `#2c313a` card / `#3e4451` active)**:
  - `--odk-ink` (`#dfe4ed`) on `--odk-bg` (`#282c34`): `10.97:1`; on `--odk-bg-card` (`#2c313a`): `10.17:1`.
  - `--odk-ink-muted` (`#abb2bf`) on `--odk-bg`: `6.57:1`; on `--odk-bg-active` (`#3e4451`): `4.58:1`.
  - Syntax `-text` tokens on `--odk-bg`: Sky `8.48:1`, Coral `8.10:1`, Sage `9.48:1`, Lavender `8.82:1`, Gold `10.18:1`, Cyan `9.32:1`.
  - Solid buttons (`--odk-on-sky` `#1b1f26` on `--odk-sky-fill` `#61afef`): `7.53:1`; Coral (`#ffffff` on `#c23b47`): `5.26:1`.
- **Light Mode (`:root`, `#fafafa` canvas / `#eaeaeb` deep / `#ffffff` card / `#e5e5e6` active)**:
  - `--odk-ink` (`#383a42`) on `--odk-bg` (`#fafafa`): `10.89:1`; on `--odk-bg-card` (`#ffffff`): `11.37:1`.
  - `--odk-ink-muted` (`#585b68`) on `--odk-bg`: `6.45:1`; on `--odk-bg-active` (`#e5e5e6`): `5.30:1`.
  - Syntax `-text` tokens on `--odk-bg`: Sky `7.18:1`, Coral `6.69:1`, Sage `6.53:1`, Lavender `7.61:1`, Gold `6.79:1`, Cyan `6.47:1`.
- **Light/Dark Luminance Separation**: `#fafafa` (`L = 0.956`) vs `#282c34` (`L = 0.025`) = `0.931` delta (`>= 0.20` required).

---

## 6. Anti-Slop Redlines

1. **DO NOT** warm `#282c34` / `#21252b` cool slate into olive charcoal or pure `#000000` black.
2. **DO NOT** render readable small copy directly in `#5c6370` (`--odk-comment`) on `#282c34` or pale `#98c379` on `#fafafa`; always use `--odk-ink-muted` and `-text` tokens.
3. **DO NOT** replace Atom's crisp `6px` cards (`--odk-radius-card`), `4px` controls (`--odk-radius-ctrl`), and `2px` active tab bars with oversized pill cards or blurred neon glow.
4. **DO NOT** hardcode light/dark polarity hex literals in React scene files (`examples/*.tsx` or `primitives.tsx`); consume `--odk-*` CSS variables and `.odk-preview-dark` / `.odk-preview-light` scopes.
5. **DO NOT** let wide code buffers or diff hunks trigger outer horizontal overflow on narrow mobile screens — apply `min-w-0` on grid cells and wrap buffers in `overflow-x-auto`.
