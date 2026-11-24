# DESIGN.md — Charm Glam TUI (`charm-glam-tui`)

> Clean-room 2020s "Glamorous CLI" terminal aesthetic movement inspired by **`charmbracelet/lipgloss` (`MIT`)**, **`charmbracelet/bubbletea` (`MIT`)**, **`charmbracelet/gum` (`MIT`)**, **`charmbracelet/glamour` (`MIT`)**, and **`charmbracelet/huh` (`MIT`)** — engineered for bilingual (`zh` / `en`) interactive TUI workbenches, fuzzy list runners, Glamour-style Markdown readers, and Huh? interactive terminal forms under the clean-room identity **VelvetCLI Studio** (丝绒终端).

---

## 1. Philosophy & Visual Thesis: Canonical Charm Truecolor Joy Inside Unicode Frames

Command-line aesthetics transformed in the 2020s. Rather than echoing 1980s VGA cobalt blue compilers (`msdos-pascal`), green phosphor CRT monitors (`retro-terminal`), or austere monochrome grids (`monospace-grid-web`), **Charm Glam TUI** distills **modern 24-bit truecolor Charmbracelet ergonomics**:

1. **Multi-Style Lip Gloss Unicode Box Frames (`╭╮`, `┏┓`, `╔╗`, `┌┐`)**: Containers support all four canonical Lip Gloss border styles — `rounded` (`╭─╮` / `╰─╯`), `thick` (`┏━┓` / `┗━┛`), `double` (`╔═╗` / `╚═╝`), and `normal` (`┌─┐` / `└─┘`) — anchored in **Charm Violet (`#7D56F4`)** with inline title rails and adjustable padding.
2. **Canonical Charm Palette & Truecolor Progress Bars (`--chm-grad-bar`)**: Calibrated directly to Charmbracelet's signature colors — **Charm Violet `#7D56F4`**, **Charm Pink `#FF75B5`**, **Gum Rose `#F25D94`**, **Charm Mint `#04B575`**, and **Warm Cream `#FFFDF5`** — flowing smoothly across `#FF75B5 → #7D56F4 → #04B575` gradient bars paired with multi-mode Bubbletea spinners (Braille `⠋`, Dot `⣾`, Pulse `█▓▒░`).
3. **Active Left-Rail List Cursor (`┃ ▸`) & Tactile Keycap Help Footers**: Navigation follows Bubbletea's split-list grammar — a 3px Charm Pink vertical rail (`┃`) and triangle pointer (`▸`) marking the active item, paired with `<ChmKeycap>` footer shortcuts (`↑/↓ • enter • / • ? • q`) clickable by mouse or keyboard.
4. **Authentic `AdaptiveColor` Dual Polarity (Velvet Dark Default × Warm Cream Light)**: `.dark` renders deep Velvet Dark (`#17151f` / `#1f1c2b` / `#282438`) with Warm Cream (`#fffdf5`) ink and vivid Charm accents; `:root` shifts to Warm Cream Light (`#fffdf5` / `#f7f4ec`) with Deep Plum ink (`#1d1829`) and AA-darkened Orchid/Violet/Mint text tokens (`#9c1b5f`, `#4d27b5`, `#046041`).

---

## 2. Color & Surface Hierarchy (AdaptiveColor Warm Cream Light vs Velvet Dark)

Every surface, ink level, semantic badge, and keycap token in `tokens.css` is calibrated for **>= 4.5:1 WCAG 2.1 AA contrast** across both terminal polarities.

| Token (`tokens.css`)  | Light Mode (`:root` — Warm Cream) | Dark Mode (`.dark` — Velvet Dark) | Glamorous CLI & Surface Role                            |
| :-------------------- | :-------------------------------- | :-------------------------------- | :------------------------------------------------------ |
| `--chm-bg`            | `#fffdf5`                         | `#17151f`                         | Primary terminal viewport canvas                        |
| `--chm-bg-surface`    | `#f7f4ec`                         | `#1f1c2b`                         | Standard Lip Gloss Unicode frame interior               |
| `--chm-bg-elevated`   | `#ffffff`                         | `#282438`                         | Elevated detail cards, dropdown panes, modals           |
| `--chm-bg-sunken`     | `#efeae0`                         | `#110f17`                         | Code fences, prompt inputs, progress troughs            |
| `--chm-bg-chrome`     | `#eae3d6`                         | `#2c273e`                         | Terminal header rails & bottom keycap help bar          |
| `--chm-ink`           | `#1d1829`                         | `#fffdf5`                         | Primary headings, active rows, Warm Cream dark ink      |
| `--chm-ink-secondary` | `#3e3554`                         | `#d5cde6`                         | Descriptions, Markdown paragraphs, table values         |
| `--chm-ink-muted`     | `#574e6b`                         | `#ada4c9`                         | Keycap help hints, timestamps, muted metadata           |
| `--chm-primary`       | `#5a32c9`                         | `#7d56f4`                         | Primary Charm Violet action & semantic anchor           |
| `--chm-on-primary`    | `#fffdf5`                         | `#fffdf5`                         | High-contrast Warm Cream text on `--chm-primary`        |
| `--chm-violet`        | `#5a32c9`                         | `#7d56f4`                         | Canonical Charm Violet frame & command badge fill       |
| `--chm-violet-text`   | `#4d27b5`                         | `#b89bff`                         | AA-calibrated violet headings, labels & Go syntax       |
| `--chm-violet-soft`   | `#ede8fc`                         | `#261b47`                         | Violet callout box & chip wash                          |
| `--chm-on-violet`     | `#fffdf5`                         | `#fffdf5`                         | High-contrast ink on solid `--chm-violet` buttons       |
| `--chm-pink`          | `#b31d6b`                         | `#ff75b5`                         | Canonical Charm Pink cursor bar (`┃`) & primary buttons |
| `--chm-pink-text`     | `#9c1b5f`                         | `#ff99c9`                         | AA-calibrated Charm Pink labels & active tabs           |
| `--chm-pink-soft`     | `#fce8f3`                         | `#38182c`                         | Selected list row wash & pink pill surface              |
| `--chm-on-pink`       | `#fffdf5`                         | `#17151f`                         | High-contrast ink on solid `--chm-pink` buttons         |
| `--chm-orchid`        | `#b31d6b`                         | `#ff75b5`                         | Legacy alias mapped directly to `--chm-pink`            |
| `--chm-orchid-text`   | `#9c1b5f`                         | `#ff99c9`                         | Legacy text alias mapped to `--chm-pink-text`           |
| `--chm-orchid-soft`   | `#fce8f3`                         | `#38182c`                         | Legacy soft wash alias mapped to `--chm-pink-soft`      |
| `--chm-on-orchid`     | `#fffdf5`                         | `#17151f`                         | Legacy on-fill alias mapped to `--chm-on-pink`          |
| `--chm-rose`          | `#b8205b`                         | `#f25d94`                         | Canonical Gum Rose accent & interactive highlight       |
| `--chm-rose-text`     | `#9c174b`                         | `#ff96bc`                         | AA-calibrated Gum Rose badge & callout text             |
| `--chm-rose-soft`     | `#fde8ef`                         | `#391627`                         | Gum Rose pill wash                                      |
| `--chm-on-rose`       | `#fffdf5`                         | `#17151f`                         | High-contrast ink on `--chm-rose`                       |
| `--chm-mint`          | `#046c49`                         | `#04b575`                         | Canonical Charm Mint passing checks & gradient tail     |
| `--chm-mint-text`     | `#046041`                         | `#56ebb1`                         | AA-calibrated success labels & verified badges          |
| `--chm-mint-soft`     | `#ddf5eb`                         | `#0d2e23`                         | Success pill & verified callout background              |
| `--chm-on-mint`       | `#fffdf5`                         | `#071b14`                         | High-contrast ink on solid `--chm-mint`                 |
| `--chm-cream`         | `#fffdf5`                         | `#fffdf5`                         | Canonical Charm Warm Cream swatch token                 |
| `--chm-peach`         | `#964a00`                         | `#ffb86c`                         | Queued stages & caution indicators                      |
| `--chm-peach-text`    | `#7e3d00`                         | `#ffd099`                         | AA-calibrated warning ink                               |
| `--chm-peach-soft`    | `#fcefd9`                         | `#362410`                         | Caution pill wash                                       |
| `--chm-coral`         | `#b31d3c`                         | `#ff6e84`                         | Huh? validation error border & failed stage badge       |
| `--chm-coral-text`    | `#961431`                         | `#ff9ead`                         | Accessible error alert text (`role="alert"`)            |
| `--chm-coral-soft`    | `#fde6eb`                         | `#3b161e`                         | Error pill surface                                      |
| `--chm-grad-bar`      | `#c72476→#6439db→#048056`         | `#ff75b5→#7d56f4→#04b575`         | Canonical Pink → Violet → Mint gradient progress fill   |
| `--chm-border`        | `#6c46db`                         | `#7d56f4`                         | Primary Lip Gloss Unicode frame stroke                  |
| `--chm-border-subtle` | `#d6cec0`                         | `#3d3657`                         | Internal dividers, inactive rows, table rules           |
| `--chm-focus`         | `#9c1b5f`                         | `#ff99c9`                         | Keyboard `focus-visible` outline across all controls    |
| `--chm-keycap-bg`     | `#ffffff`                         | `#2e2942`                         | Tactile `<ChmKeycap>` surface fill                      |
| `--chm-keycap-border` | `#b9afc7`                         | `#594f7d`                         | Tactile `<ChmKeycap>` border & 2px bottom bevel         |

---

## 3. Typography & CJK Discipline

Charm Glam TUI anchors functional terminal panes in razor-sharp monospace while pairing a playful geometric display header for top-level VelvetCLI banners:

- **Primary Terminal Stack (`--chm-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", monospace` with `tabular-nums` — aligns rounded, thick, double, and normal Unicode box characters (`╭ ╮ ┏ ┓ ╔ ╗`), Braille/Dot spinners, and CJK terminal rows without jitter.
- **Glam Sticker Display (`--chm-font-display`)**: `"Space Grotesk", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — reserved selectively for showcase headlines and hero intro titles.

| Role                       | Token                | Size / Leading        | Weight & Tracking | Glamorous TUI Usage                                      |
| :------------------------- | :------------------- | :-------------------- | :---------------- | :------------------------------------------------------- |
| **CLI Showcase Headline**  | `--chm-font-display` | `26px–40px` / `1.14`  | `700`, `-0.02em`  | VelvetCLI landing hero & Glamour H1 headings             |
| **Lip Gloss Frame Header** | `--chm-font-mono`    | `11px–12px` / `1.3`   | `700`, `0.04em`   | Inline top-rail title stickers (`╭─ charm · glam ─╮`)    |
| **Fuzzy List & Markdown**  | `--chm-font-mono`    | `12px–14px` / `1.55`  | `400–600`, `0`    | `┃ ▸` list items, Markdown prose, Huh? CLI form controls |
| **Tactile Keycap Footer**  | `--chm-font-mono`    | `10.5px–11px` / `1.3` | `700`, `0.02em`   | `↑/↓ • enter • / • ? • q` bottom shortcut bar            |

---

## 4. Component Primitives, States & Event-Loop Motion

### Canonical Exports (`primitives.tsx`)

- **Core Primitives**: `ChmBadgeMark`, `ChmIcon`, `ChmKeycap`, `ChmBox`, `ChmButton`, `ChmInput`, `ChmPill`, `ChmGradientBar`, `ChmSpinner`, `ChmTabs`, `ChmToggle`, `ChmHelpFooter`.
- **Four Lip Gloss Border Styles (`ChmBox`)**: `rounded` (`╭─╮`), `thick` (`┏━┓`), `double` (`╔═╗`), and `normal` (`┌─┐`), plus configurable `padding` (`compact` | `cozy` | `roomy`) and `accent` (`violet` | `pink` | `rose` | `mint`).
- **Three Spinner Modes (`ChmSpinner`)**: `braille` (`⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏`), `dot` (`⣾⣽⣻⢿⡿⣟⣯⣷`), and `pulse` (`█▓▒░▒▓`), automatically halting to a calm bullet under `prefers-reduced-motion: reduce`.

### Bubbletea Event-Loop Motion Scale

| Token               | Value                         | Motion Role                                                     |
| :------------------ | :---------------------------- | :-------------------------------------------------------------- |
| `--chm-dur-hop`     | `100ms` with `--chm-ease-tea` | `┃ ▸` list cursor hops, button hover tints, toggle switches     |
| `--chm-dur-reveal`  | `180ms` with `--chm-ease-tea` | Panel mounts (`chm-panel-in`) & tab reveals                     |
| `--chm-dur-bar`     | `240ms` with `--chm-ease-tea` | Pink → Violet → Mint gradient bar progression                   |
| `--chm-dur-shimmer` | `1600ms ease-in-out infinite` | Subtle gradient flow on running pipelines (`chm-grad-animated`) |

---

## 5. WCAG 2.1 AA Contrast & Dual-Polarity Verification

All text, keycap, pill, button, and validation pairings exceed **4.5:1 WCAG 2.1 AA** across both `.dark` (Velvet Dark) and `:root` (Warm Cream Light):

- **Dark Mode (`.dark` — Default Velvet Dark)**:
  - `--chm-ink` (`#fffdf5`) on `--chm-bg` (`#17151f`) = **`17.64:1`** (AAA); on `--chm-bg-surface` (`#1f1c2b`) = **`15.86:1`** (AAA); on `--chm-bg-elevated` (`#282438`) = **`13.97:1`**.
  - `--chm-ink-muted` (`#ada4c9`) on `--chm-bg` (`#17151f`) = **`7.58:1`** (AAA); on `--chm-bg-elevated` (`#282438`) = **`6.00:1`** (AA).
  - Semantic text on dark soft chips: `--chm-pink-text` (`#ff99c9`) on `#38182c` = **`7.86:1`**; `--chm-violet-text` (`#b89bff`) on `#261b47` = **`6.78:1`**; `--chm-mint-text` (`#56ebb1`) on `#0d2e23` = **`10.22:1`**; `--chm-coral-text` (`#ff9ead`) on `#3b161e` = **`7.79:1`**.
  - Solid buttons: `--chm-on-violet` (`#fffdf5`) on `--chm-violet` (`#7d56f4`) = **`4.59:1`** (AA); `--chm-on-pink` (`#17151f`) on `--chm-pink` (`#ff75b5`) = **`6.94:1`** (AA+); `--chm-on-mint` (`#071b14`) on `--chm-mint` (`#04b575`) = **`6.52:1`**.
- **Light Mode (`:root` — Warm Cream Light)**:
  - `--chm-ink` (`#1d1829`) on `--chm-bg` (`#fffdf5`) = **`17.16:1`** (AAA); on `--chm-bg-surface` (`#f7f4ec`) = **`15.81:1`** (AAA).
  - `--chm-ink-muted` (`#574e6b`) on `--chm-bg` (`#fffdf5`) = **`7.90:1`** (AAA); on `--chm-bg-surface` (`#f7f4ec`) = **`7.27:1`**.
  - Semantic text on light soft chips: `--chm-pink-text` (`#9c1b5f`) on `#fce8f3` = **`6.69:1`**; `--chm-violet-text` (`#4d27b5`) on `#ede8fc` = **`7.56:1`**; `--chm-mint-text` (`#046041`) on `#ddf5eb` = **`6.73:1`**.
  - Solid buttons: `--chm-on-violet` (`#fffdf5`) on `--chm-violet` (`#5a32c9`) = **`7.22:1`** (AAA); `--chm-on-pink` (`#fffdf5`) on `--chm-pink` (`#b31d6b`) = **`6.29:1`**; `--chm-on-mint` (`#fffdf5`) on `--chm-mint` (`#046c49`) = **`6.27:1`**.

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** substitute generic neon purple/pink hexes in place of the canonical Charm palette (`#7D56F4` Violet, `#FF75B5` Pink, `#F25D94` Gum Rose, `#04B575` Mint, `#FFFDF5` Warm Cream).
2. **DO NOT** regress Charm Glam TUI into 1980s DOS `#0000aa` blue screens or green CRT phosphor scanlines — honor 2020s truecolor Lip Gloss frames (`╭╮`, `┏┓`, `╔╗`, `┌┐`).
3. **DO NOT** omit the interactive keycap help footer (`↑/↓ • enter • / • ?`) or the `┃ ▸` active list cursor rail in Bubbletea-inspired screens.
4. **DO NOT** render raw `#FF75B5` or `#04B575` text directly onto Light Mode `#FFFDF5` cream backgrounds — route all prose and labels through calibrated AdaptiveColor text tokens (`--chm-pink-text`, `--chm-violet-text`, `--chm-mint-text`).
5. **DO NOT** allow long Go code fences, build tables, or Unicode header rails to force horizontal scrolling on narrow viewports — enforce `min-w-0`, `truncate`, `flex-wrap`, and `overflow-x-auto`.
6. **DO NOT** embed copyrighted Charmbracelet mascot art or logos — ship all clean-room demonstrations under **VelvetCLI Studio**.
