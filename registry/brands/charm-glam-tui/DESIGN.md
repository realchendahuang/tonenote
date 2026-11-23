# DESIGN.md — Charm Glam TUI (`charm-glam-tui`)

> Clean-room 2020s "Glamorous CLI" terminal aesthetic movement inspired by **`charmbracelet/lipgloss` (`MIT`)**, **`charmbracelet/bubbletea` (`MIT`)**, and **`charmbracelet/huh` (`MIT`)** — engineered for bilingual (`zh` / `en`) interactive TUI workbenches, fuzzy list runners, Glamour-style markdown viewers, and Huh-inspired terminal forms under the clean-room identity **VelvetCLI Studio** (丝绒终端).

---

## 1. Philosophy & Visual Thesis: Modern Truecolor Joy Inside Rounded Unicode Frames

Command-line aesthetics evolved dramatically in the 2020s. Rather than mimicking 1980s VGA cobalt blue compilers (`msdos-pascal`), green phosphor CRT tubes (`retro-terminal`), or austere black-and-white character grids (`monospace-grid-web`), **Charm Glam TUI** celebrates **modern 24-bit truecolor terminal ergonomics** — tactile, expressive, joyful, and laser-focused on keyboard speed:

1. **Rounded Unicode Box Frames (`╭──╮`, `│`, `╰──╯`) with Inline Title Pills**: Containers greet the user with friendly rounded Lipgloss Unicode borders (`ChmBox` supporting `rounded`, `thick`, and `normal` border tokens) paired with vivid orchid-magenta (`--chm-orchid`) or electric violet (`--chm-violet`) title pills embedded cleanly in the top border rail.
2. **Vivid Orchid-to-Violet-to-Mint Gradient Progress Bars (`--chm-grad-bar`)**: Long-running CLI deployments and asset builds shine with horizontal multi-stop truecolor gradients (`#ff6bc4 → #a06dff → #35e5a8`), reinforced by rhythmic Braille spinner indicators (`⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏`) so progress feels alive without visual clutter.
3. **Active Left-Rail List Cursor (`┃ ▸`) & Interactive Keycap Help Footers**: Navigation uses the unmistakable Bubbletea split-list grammar — a thick vertical orchid bar (`┃`) plus triangle cursor (`▸`) highlighting the focused row, anchored at the bottom by a structured interactive help footer (`↑/↓ navigate • enter select • / filter • ? help • q quit`) where every keycap is crisp and clickable.
4. **Authentic `AdaptiveColor` Dual Polarity (Obsidian-Plum Dark Default × Alabaster-Lilac Light)**: Lipgloss pioneered declarative `AdaptiveColor{Light, Dark}` pairs so terminal apps look gorgeous on both dark and light shells. `.dark` (default) renders deep obsidian-plum `#111019` with neon orchid `#ff6bc4` and cyber mint `#35e5a8`; `:root` shifts into clean alabaster-lilac `#faf8ff` with rich plum-magenta `#a61b74` and deep emerald `#046c4e` — both strictly verified for WCAG 2.1 AA.

---

## 2. Color & Surface Hierarchy (AdaptiveColor Light vs Obsidian-Plum Dark)

Every surface, ink level, Lipgloss accent badge, and keycap token in `tokens.css` is calibrated for **>= 4.5:1 WCAG 2.1 AA contrast** across both terminal polarities.

| Token (`tokens.css`)  | Light Mode (`:root` — Adaptive Alabaster) | Dark Mode (`.dark` — Default Obsidian Plum) | Glamorous CLI & Surface Role                       |
| :-------------------- | :---------------------------------------- | :------------------------------------------ | :------------------------------------------------- |
| `--chm-bg`            | `#faf8ff`                                 | `#111019`                                   | Primary terminal viewport canvas                   |
| `--chm-bg-surface`    | `#f2eefc`                                 | `#181624`                                   | Standard Lipgloss rounded frame interior           |
| `--chm-bg-elevated`   | `#ffffff`                                 | `#201d30`                                   | Elevated detail cards, dropdown panes, modals      |
| `--chm-bg-sunken`     | `#eae4f7`                                 | `#0c0b12`                                   | Code fences, prompt inputs, progress troughs       |
| `--chm-bg-chrome`     | `#e5ddf7`                                 | `#252138`                                   | Terminal header bars & bottom help footer strip    |
| `--chm-ink`           | `#1b152b`                                 | `#f4f1ff`                                   | Primary headings, active list items, body copy     |
| `--chm-ink-secondary` | `#3b3154`                                 | `#cdc5e6`                                   | Descriptions, markdown paragraphs, table values    |
| `--chm-ink-muted`     | `#584d73`                                 | `#a399c4`                                   | Help footer labels, timestamps, muted borders      |
| `--chm-orchid`        | `#a61b74`                                 | `#ff6bc4`                                   | Signature orchid cursor bar (`┃`), primary buttons |
| `--chm-orchid-text`   | `#8f1463`                                 | `#ff94d4`                                   | AA-calibrated orchid labels, active tab accents    |
| `--chm-orchid-soft`   | `#fce8f5`                                 | `#36182c`                                   | Selected list row tint & orchid badge wash         |
| `--chm-on-orchid`     | `#ffffff`                                 | `#1b0915`                                   | High-contrast ink on solid `--chm-orchid` pills    |
| `--chm-violet`        | `#5a2cc9`                                 | `#a06dff`                                   | Secondary frame highlights & command badges        |
| `--chm-violet-text`   | `#4c22b0`                                 | `#c3a3ff`                                   | AA-calibrated violet links & syntax keywords       |
| `--chm-violet-soft`   | `#ede7fc`                                 | `#261b42`                                   | Violet callout box & tab chip wash                 |
| `--chm-on-violet`     | `#ffffff`                                 | `#140b26`                                   | High-contrast ink on solid `--chm-violet` badges   |
| `--chm-mint`          | `#046c4e`                                 | `#35e5a8`                                   | Completed builds, passing checks, gradient end     |
| `--chm-mint-text`     | `#045e44`                                 | `#6ef0c2`                                   | AA-calibrated success labels & verified badges     |
| `--chm-mint-soft`     | `#dcf5ec`                                 | `#0f3026`                                   | Success badge & ready banner surface               |
| `--chm-peach`         | `#944800`                                 | `#ffb86c`                                   | Queued pipelines, warnings, highlight ticks        |
| `--chm-peach-text`    | `#7d3c00`                                 | `#ffd099`                                   | AA-calibrated warning ink                          |
| `--chm-coral`         | `#b31b3c`                                 | `#ff6e84`                                   | Validation error borders & failed build pills      |
| `--chm-coral-text`    | `#961431`                                 | `#ff9ead`                                   | Accessible error alerts (`role="alert"`)           |
| `--chm-border`        | `#805ad5`                                 | `#8b68d6`                                   | Primary rounded Unicode frame perimeter stroke     |
| `--chm-border-subtle` | `#cbbfe8`                                 | `#36304f`                                   | Internal dividers, inactive rows, table rules      |
| `--chm-focus`         | `#8f1463`                                 | `#ff94d4`                                   | Keyboard `focus-visible` ring across controls      |

---

## 3. Typography & CJK Discipline

Charm Glam TUI anchors functional terminal panes in razor-sharp monospace while permitting a tasteful geometric display voice for top-level VelvetCLI showcase banners:

- **Primary Terminal Stack (`--chm-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", monospace` with `tabular-nums` — preserves clean alignment for rounded Unicode corners (`╭ ╮ ╰ ╯`), Braille spinners (`⠋`), fuzzy list columns, and keycap hints across Latin and Simplified Chinese.
- **Glam Sticker Display (`--chm-font-display`)**: `"Space Grotesk", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — reserved selectively for showcase headlines and hero intro titles so the CLI retains unmistakable modern design-studio polish.

| Role                          | Token                | Size / Leading       | Weight & Tracking | Glamorous TUI Usage                                    |
| :---------------------------- | :------------------- | :------------------- | :---------------- | :----------------------------------------------------- |
| **CLI Showcase Headline**     | `--chm-font-display` | `26px–40px` / `1.15` | `700`, `-0.02em`  | VelvetCLI landing hero & feature callouts              |
| **Lipgloss Frame Title Pill** | `--chm-font-mono`    | `11px–12px` / `1.3`  | `700`, `0.04em`   | Inline top-rail title stickers (`╭─ VelvetCLI ─╮`)     |
| **Fuzzy List & Markdown**     | `--chm-font-mono`    | `12px–14px` / `1.55` | `400–600`, `0`    | `┃ ▸` list items, markdown paragraphs, Huh form fields |
| **Keycap Help Footer**        | `--chm-font-mono`    | `11px` / `1.35`      | `600`, `0.02em`   | `↑/↓ navigate • enter select • / filter • ? help`      |

---

## 4. Layout Rhythm, Rounded Unicode Chrome & `390px` Mobile Safety

1. **Terminal Viewport Framing**: Every scene rests cleanly inside a rounded Unicode `ChmBox` (`borderStyle="rounded"`) or twin split-pane Lipgloss layout (`grid-cols-1 lg:grid-cols-12`) capped by an interactive `<ChmHelpFooter />` keycap bar along the bottom edge.
2. **Active Rail Discipline**: Inside interactive lists (`examples/workspace.tsx`), highlight the selected item with a crisp `3px` left border (`--chm-orchid`), `▸` cursor glyph, and `--chm-orchid-soft` tint while keeping inactive rows clean and scannable.
3. **`390px` & `540px` Responsive Discipline**: Every flex and grid child carries `min-w-0`; keycap help footers wrap gracefully (`flex-wrap gap-x-3 gap-y-1.5`) without clipping on `390px` screens; build tables and fenced code blocks sit inside `overflow-x-auto` containers.

---

## 5. Component Rules, Interactive States & Snappy Event-Loop Motion

### Canonical Primitives (`primitives.tsx`)

- **Core Exports**: `ChmBadgeMark`, `ChmIcon`, `ChmBox`, `ChmButton`, `ChmInput`, `ChmPill`, `ChmGradientBar`, `ChmSpinner`, `ChmTabs`, `ChmToggle`, `ChmHelpFooter`.
- **Three Lipgloss Border Styles (`ChmBox`)**: Switch cleanly between `rounded` (`╭─╮` / `╰─╯`, default), `thick` (`┏━┓` / `┗━┛`), and `normal` (`┌─┐` / `└─┘`) — mirrored live in `examples/auth-and-settings.tsx`.

### 7-State Control Matrix

| Component                 | Default                                                             | Hover                                               | Active / Focus-Visible                     | Disabled / Loading / Error                                                         |
| :------------------------ | :------------------------------------------------------------------ | :-------------------------------------------------- | :----------------------------------------- | :--------------------------------------------------------------------------------- |
| **`ChmButton` (Orchid)**  | Solid `--chm-orchid` fill + `--chm-on-orchid` ink, `4px` radius     | `brightness(1.08)` (`100ms`)                        | Crisp press + `2px` `--chm-focus` outline  | `disabled`: `opacity: 0.45`; `loading`: live `<ChmSpinner />` + `aria-busy`        |
| **`ChmButton` (Outline)** | `--chm-bg-elevated`, `1.5px` `--chm-border`, `--chm-ink`            | Shifts to `--chm-orchid-soft` + `--chm-orchid-text` | Crisp focus ring (`--chm-focus`)           | Consistent Light/Dark AdaptiveColor contrast                                       |
| **`ChmInput`**            | `--chm-bg-sunken`, `1.5px` `--chm-border-subtle`, `>` prompt prefix | Border brightens to `--chm-border`                  | `2px` `--chm-focus` ring                   | `aria-invalid="true"`, `--chm-coral` border + `role="alert"` in `--chm-coral-text` |
| **`ChmGradientBar`**      | `--chm-bg-sunken` track + `--chm-grad-bar` orchid-to-mint fill      | —                                                   | Smooth `240ms` `--chm-ease-tea` fill glide | Animated shimmer (`chm-grad-animated`); stops under `prefers-reduced-motion`       |

### Bubbletea Event-Loop Motion Scale

| Token               | Value                         | Motion Role                                                     |
| :------------------ | :---------------------------- | :-------------------------------------------------------------- |
| `--chm-dur-hop`     | `100ms` with `--chm-ease-tea` | `┃ ▸` list cursor hops, button hover tints, toggle switches     |
| `--chm-dur-reveal`  | `180ms` with `--chm-ease-tea` | Panel mounts (`chm-panel-in`) & tab transitions                 |
| `--chm-dur-bar`     | `240ms` with `--chm-ease-tea` | Orchid-to-mint gradient bar width progression                   |
| `--chm-dur-shimmer` | `1600ms ease-in-out infinite` | Subtle gradient flow on running pipelines (`chm-grad-animated`) |

---

## 6. WCAG 2.1 AA Contrast & Dual-Polarity Verification

All text, keycap, pill, button, and error pairings are mathematically verified to exceed **4.5:1 WCAG 2.1 AA** across both `.dark` (Obsidian Plum) and `:root` (Adaptive Alabaster):

- **Dark Mode (`.dark` — Default Obsidian Plum)**:
  - `--chm-ink` (`#f4f1ff`) on `--chm-bg-surface` (`#181624`) = **`16.08:1`** (AAA); on `--chm-bg-elevated` (`#201d30`) = **`14.54:1`**.
  - `--chm-ink-secondary` (`#cdc5e6`) on `#201d30` = **`10.22:1`**; `--chm-ink-muted` (`#a399c4`) on `#201d30` = **`6.48:1`**.
  - Semantic text on dark soft chips: `--chm-orchid-text` (`#ff94d4`) on `#36182c` = **`7.84:1`**; `--chm-violet-text` (`#c3a3ff`) on `#261b42` = **`7.52:1`**; `--chm-mint-text` (`#6ef0c2`) on `#0f3026` = **`10.48:1`**; `--chm-peach-text` (`#ffd099`) on `#362410` = **`9.95:1`**; `--chm-coral-text` (`#ff9ead`) on `#3b161e` = **`7.79:1`**.
  - Solid buttons: `--chm-on-orchid` (`#1b0915`) on `--chm-orchid` (`#ff6bc4`) = **`7.74:1`**; `--chm-on-violet` (`#140b26`) on `--chm-violet` (`#a06dff`) = **`6.02:1`**.
- **Light Mode (`:root` — Adaptive Alabaster)**:
  - `--chm-ink` (`#1b152b`) on `--chm-bg-elevated` (`#ffffff`) = **`17.61:1`** (AAA); on `--chm-bg-surface` (`#f2eefc`) = **`15.49:1`**.
  - `--chm-ink-secondary` (`#3b3154`) on `#f2eefc` = **`10.67:1`**; `--chm-ink-muted` (`#584d73`) on `#f2eefc` = **`6.85:1`**.
  - Semantic text on light soft chips: `--chm-orchid-text` (`#8f1463`) on `#fce8f5` = **`6.93:1`**; `--chm-violet-text` (`#4c22b0`) on `#ede7fc` = **`7.88:1`**; `--chm-mint-text` (`#045e44`) on `#dcf5ec` = **`6.92:1`**; `--chm-peach-text` (`#7d3c00`) on `#fcefdc` = **`6.81:1`**; `--chm-coral-text` (`#961431`) on `#fde6eb` = **`6.88:1`**.
  - Solid buttons: `--chm-on-orchid` (`#ffffff`) on `--chm-orchid` (`#a61b74`) = **`6.48:1`**; `--chm-on-violet` (`#ffffff`) on `--chm-violet` (`#5a2cc9`) = **`7.18:1`**.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** regress Charm Glam TUI into 1980s DOS `#0000aa` blue screens, red accelerator menu bars, or CRT phosphor scanlines — honor the 2020s truecolor orchid/violet/mint palette and rounded `╭──╮` Unicode frames.
2. **DO NOT** strip out the interactive keycap help footer (`↑/↓ • enter • / • ? • q`) or the `┃ ▸` active list cursor — they are the functional signature of Bubbletea/Lipgloss TUIs.
3. **DO NOT** use raw neon `#ff6bc4` or `#35e5a8` text on Light Mode `#faf8ff` backgrounds — always route text through the calibrated `AdaptiveColor` tokens (`--chm-orchid-text`, `--chm-mint-text`, `--chm-violet-text`).
4. **DO NOT** allow long command snippets, build tables, or Unicode header rails to force horizontal scrolling on `390px` viewports — enforce `min-w-0`, `truncate`, and `overflow-x-auto`.
5. **DO NOT** leave continuous Braille spinners spinning when `prefers-reduced-motion: reduce` is active — render a clean static marker instead.
6. **DO NOT** embed copyrighted Charmbracelet mascot art or trademarks — build all scenes under the clean-room identity **VelvetCLI Studio**.
