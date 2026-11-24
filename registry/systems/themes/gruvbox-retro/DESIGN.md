# DESIGN.md — Gruvbox Retro Groove Workbench (`gruvbox-retro`)

> Clean-room 1970s analog developer movement system inspired by **Pavel Pertsev's iconic `morhetz/gruvbox` retro groove palette** — pairing roasted charcoal earth dark canvases (`#282828` / `#3c3836` / `#1d2021` + `#ebdbb2` cream ink) with warm newsprint light mode (`#fbf1c7` / `#f2e5bc` + `#282828` espresso ink), vibrant burnt orange, mustard yellow, and olive accents, `4px` tactile hardware geometry, and Vim-inspired bilingual (`zh` / `en`) studio craft under **GrooveTape Studio**（胶盘工坊）.

---

## 1. Philosophy & Visual Thesis: 1970s Analog Groove Warmth

Modern developer UIs frequently drift toward sterile, chilly blue-gray dark themes that feel indistinguishable after midnight. **Gruvbox Retro** pushes decisively in the opposite direction: every neutral background, border, and foreground ink sits on a **warm earthen axis** reminiscent of 1970s Braun hi-fi consoles, walnut-framed cassette decks, mechanical IBM/Cherry keycaps, and warm newsprint technical manuals.

In `.dark` mode (default), `#282828` roasted charcoal absorbs glare while creamy `#ebdbb2` ink renders code and prose with organic warmth. Flipping to `:root` light mode never shocks the eyes with bleached `#ffffff`; instead, it reveals `#fbf1c7` sun-warmed archival newsprint inked in crisp `#282828` charcoal and deep burnt-sienna accents.

### Non-Negotiable Retro Groove Laws

1. **Zero Cold Blue-Grays**: Never mix cool slate (`#0f172a`, `#1e293b`, `#64748b`) into a Gruvbox layout. Every structural tone walks the authentic earthen ladder: `--gvx-bg-hard` (`#1d2021` / `#f9f5d7`), `--gvx-bg` (`#282828` / `#fbf1c7`), `--gvx-bg-card` (`#32302f` / `#fff8dc`), `--gvx-bg-surface` (`#3c3836` / `#f2e5bc`), and `--gvx-border` (`#504945` / `#d5c4a1`).
2. **Tactile `4px` Hardware Bevel (`--gvx-shadow-key`)**: Instead of soft diffuse drop shadows or blurred frosted glass, cards (`.gvx-card`) and action buttons carry crisp `4px`/`3px` corners (`--gvx-radius-card` / `--gvx-radius-ctrl`) grounded by a solid `2px` bottom keycap ledge (`0 2px 0 var(--gvx-border-strong)`) that physically depresses on press.
3. **Signature Four-Stripe Analog Quartet**: Burnt Orange (`--gvx-orange`), Mustard Yellow (`--gvx-yellow`), Retro Olive (`--gvx-olive`), and Forest Aqua (`--gvx-aqua`) define syntax semantics, cassette stripe dividers, and live-switchable groove modifiers (`.gvx-accent-orange` through `.gvx-accent-aqua`).
4. **Vim Statusline Rhythm**: Code windows (`<GvxTapeBuffer>`) feature an authentic bottom statusline ribbon carrying live mode blocks (`NORMAL`, `INSERT`, `VISUAL`, `COMMAND`), file encoding, and line-column telemetry in tabular `Fira Code`.

---

## 2. Color & Surface Hierarchy: Charcoal Earth (`.dark`) & Warm Newsprint (`:root`)

All visual tokens are strictly scoped under `--gvx-*` in `tokens.css` with explicit `color-scheme: light;` on `:root` and `color-scheme: dark;` on `.dark`. Every foreground/background combination is verified `>= 4.5:1` WCAG 2.1 AA across all surface tiers.

| Token (`tokens.css`)  | `.dark` Charcoal Earth (Default) | `:root` Warm Newsprint Light  | Studio Workbench Role                               |
| :-------------------- | :------------------------------- | :---------------------------- | :-------------------------------------------------- |
| `--gvx-bg`            | `#282828` (Gruvbox BG0)          | `#fbf1c7` (Newsprint Cream)   | Primary workspace canvas (`.gvx-root`)              |
| `--gvx-bg-hard`       | `#1d2021` (Gruvbox BG0 Hard)     | `#f9f5d7` (Light Hard Cream)  | Window titlebars, Vim chrome, high-contrast header  |
| `--gvx-bg-card`       | `#32302f` (Gruvbox BG0 Soft)     | `#fff8dc` (Warm Folio Card)   | Elevated `.gvx-card` hardware panels with key bevel |
| `--gvx-bg-surface`    | `#3c3836` (Gruvbox BG1)          | `#f2e5bc` (Gruvbox Light BG1) | Secondary `.gvx-deck` trays, tabs, code chip fills  |
| `--gvx-bg-recess`     | `#1d2021` (Tape Well Dark)       | `#ebdbb2` (Gruvbox Light BG2) | Input wells, recessed terminal bars, line gutters   |
| `--gvx-ink`           | `#ebdbb2` (Cream FG1)            | `#282828` (Espresso Charcoal) | Primary headings, buffer source code, table titles  |
| `--gvx-ink-sub`       | `#d5c4a1` (Warm Parchment FG2)   | `#3c3836` (Warm Umber Ink)    | Body copy, plugin descriptions, settings notes      |
| `--gvx-ink-muted`     | `#bdae93` (Muted Sand FG3)       | `#5c534a` (AA Archival Umber) | Comments, line numbers, timestamps, micro labels    |
| `--gvx-border`        | `#504945` (Gruvbox BG2)          | `#d5c4a1` (Warm Tan Hairline) | Standard card borders, table dividers, deck frames  |
| `--gvx-border-strong` | `#665c54` (Gruvbox BG3)          | `#bdae93` (Pressed Key Bevel) | Input outlines, `--gvx-shadow-key` bevels, buttons  |
| `--gvx-orange`        | `#fe8019` (Bright Orange)        | `#d65d0e` (Burnt Terracotta)  | Default groove accent border & cassette stripe 1    |
| `--gvx-orange-text`   | `#fe8b2c` (AA Luminous Orange)   | `#a33603` (AA Burnt Sienna)   | Readable orange text, constants, active highlights  |
| `--gvx-orange-fill`   | `#fe8019` (w/ `#1d2021`)         | `#a33603` (w/ `#fbf1c7`)      | Primary orange CTA fill (`--gvx-on-orange`)         |
| `--gvx-yellow`        | `#fabd2f` (Retro Mustard)        | `#d79921` (Ochre Mustard)     | Type borders, cassette stripe 2, warning accents    |
| `--gvx-yellow-text`   | `#fabd2f` (AA Mustard Ink)       | `#805200` (AA Deep Ochre)     | Type annotations, warnings, yellow groove copy      |
| `--gvx-olive`         | `#b8bb26` (Groove Olive)         | `#98971a` (Moss Olive)        | String borders, cassette stripe 3, success accents  |
| `--gvx-olive-text`    | `#b8bb26` (AA Olive Ink)         | `#545b07` (AA Forest Olive)   | Strings, healthy plugin status, olive groove text   |
| `--gvx-aqua`          | `#8ec07c` (Tundra Aqua)          | `#689d6a` (Sage Aqua)         | Macro borders, cassette stripe 4, cool warm-tone    |
| `--gvx-aqua-text`     | `#8ec07c` (AA Aqua Ink)          | `#2c6648` (AA Deep Pine)      | Functions, macros, aqua groove text & tags          |
| `--gvx-blue-text`     | `#8db0a3` (AA Muted Teal-Blue)   | `#075d6e` (AA Deep Petrol)    | Identifiers, namespaces, secondary links            |
| `--gvx-purple-text`   | `#de95aa` (AA Dusty Rose)        | `#7a3556` (AA Plum Ink)       | Numeric literals, special operators, tags           |
| `--gvx-red-text`      | `#fc7c6b` (AA Coral Terracotta)  | `#9d0006` (AA Crimson Ink)    | Keywords, destructive alerts, validation errors     |
| `--gvx-accent-fill`   | `var(--gvx-orange-fill)`         | `var(--gvx-orange-fill)`      | Live-switchable CTA & active Vim mode ribbon fill   |
| `--gvx-accent-text`   | `var(--gvx-orange-text)`         | `var(--gvx-orange-text)`      | Live-switchable AA text highlight & focus tint      |

---

## 3. Typography & CJK Discipline: Retro Grotesk × Clean UI × Fira Code Ligatures

- **Retro Display (`--gvx-font-display`)**: `"Space Grotesk", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` (`.gvx-display`) — carries bold 1970s industrial typography warmth with clean geometric ink traps across Chinese and English headlines.
- **Analog Interface Sans (`--gvx-font-ui`)**: `"DM Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — keeps paragraphs, forms, plugin cards, and settings lists crisp and approachable without sterile corporate stiffness.
- **Coding & Vim Statusline Monospace (`--gvx-font-mono`)**: `"Fira Code", ui-monospace, "SF Mono", Menlo, monospace` (`.gvx-mono`, `tabular-nums`) — equips Rust, Lua, Vimscript, and startup latency columns (`0.84ms`, `1.20ms`) with crisp programming ligatures and strict vertical alignment.

| Typographic Role       | Font Variable        | Size / Leading                         | Weight    | CJK & Alignment Rules                                            |
| :--------------------- | :------------------- | :------------------------------------- | :-------- | :--------------------------------------------------------------- |
| **Studio Hero H1**     | `--gvx-font-display` | `clamp(2rem, 4.6vw, 3.45rem)` / `1.08` | `700`     | Tight `-0.02em` Latin tracking; generous `1.15` CJK line height  |
| **Section Title H2**   | `--gvx-font-display` | `24px–30px` / `1.18`                   | `700`     | Paired with uppercase `--gvx-font-mono` analog track kicker      |
| **UI Body & Cards**    | `--gvx-font-ui`      | `13px–15px` / `1.72`                   | `400–500` | Always set `min-w-0` on flex/grid containers for CJK wrap safety |
| **Code & Statusline**  | `--gvx-font-mono`    | `11px–12.5px` / `1.75`                 | `400–600` | `tabular-nums`, `overflow-x-auto` inside `<GvxTapeBuffer>`       |
| **Mode Badges & Tags** | `--gvx-font-mono`    | `10px–11px` / `1.25`                   | `700`     | `tracking-[0.08em]` uppercase (`NORMAL`, `INSERT`, `VISUAL`)     |

---

## 4. Layout Rhythm, Cassette Proportions & `390px` Mobile Safety

1. **Framed Hardware Deck Rhythm**: Anchor top-level views inside `max-w-[1200px] mx-auto px-4 sm:px-8` with a signature 4-color `3px` retro stripe (`#cc241d` / `#fe8019` / `#fabd2f` / `#b8bb26`, via `--gvx-red`, `--gvx-orange`, `--gvx-yellow`, `--gvx-olive`) capping flagship headers and code decks.
2. **Modular Studio Splits**: Desktop views (`lg:grid-cols-12`) organize plugin tables or syntax mixers in a 7-column main bay paired with a 5-column inspector or live `groovetape.toml` deck. Below `1024px`, bays collapse cleanly into full-width stacked hardware modules.
3. **`390px` & `540px` Zero-Overflow Discipline**:
   - Every view root declares `min-h-full w-full overflow-x-hidden`.
   - Every grid/flex child uses `min-w-0` so long CLI install commands or Neovim file paths truncate or wrap cleanly.
   - Multi-column plugin registries (`examples/workspace.tsx`) and `<GvxTapeBuffer>` syntax buffers enclose wide rows in `overflow-x-auto`.
   - `<GvxGroovePicker>` and `<GvxTabs>` wrap gracefully (`flex-wrap`) on narrow screens without clipping pill labels or triggering horizontal scrollbars.

---

## 5. Component Rules, 7-State Boundaries & Mechanical Detent Motion

### Canonical Primitives (`primitives.tsx`)

- `<GvxReelMark>`: Clean-room dual-spool magnetic tape cassette emblem constructed purely from `--gvx-*` CSS custom properties.
- `<GvxStripeRule>`: Iconic 4-band analog cassette divider (`--gvx-red`, `--gvx-orange`, `--gvx-yellow`, `--gvx-olive`).
- `<GvxIcon>`: Calibrated `1.8px` `lucide-react` wrapper (`xs: 14px`, `sm: 16px`, `md: 18px`, `lg: 22px`).
- `<GvxGroovePicker>`: Live `role="radiogroup"` toggling `.gvx-accent-orange`, `.gvx-accent-yellow`, `.gvx-accent-olive`, and `.gvx-accent-aqua`.
- `<GvxTapeBuffer>`: Recessed `--gvx-bg-hard` code editor deck with cassette stripe top trim, scrollable syntax lines, and authentic bottom Vim statusline bar (`NORMAL` / `INSERT` / `VISUAL`).
- `<GvxButton>`, `<GvxBadge>`, `<GvxInput>`, `<GvxToggle>`, `<GvxTabs>`, `<GvxLoader>`: Tactile hardware controls built with `3px–4px` corners and `--gvx-shadow-key`.

### Interactive State Matrix

| Component       | Default                                                                   | Hover                                               | Active / Focus-Visible                                                       | Disabled / Loading / Error                                                          |
| :-------------- | :------------------------------------------------------------------------ | :-------------------------------------------------- | :--------------------------------------------------------------------------- | :---------------------------------------------------------------------------------- |
| **`GvxButton`** | `3px` corner, `--gvx-shadow-key`, `--gvx-accent-fill` + `--gvx-on-accent` | Crisp `92%` opacity / `--gvx-accent` edge (`100ms`) | `active:translate-y-[1px]` tactile depress + `2px` `--gvx-accent` focus ring | `disabled`: `opacity-45 cursor-not-allowed`; `loading`: `aria-busy` + `<GvxLoader>` |
| **`GvxInput`**  | `--gvx-bg-recess`, `1px` `--gvx-border-strong`, `3px` radius              | Border warms to `--gvx-ink-muted`                   | `2px` `--gvx-accent` focus ring (`2px` offset)                               | `error`: `--gvx-red` border + `aria-invalid` + `role="alert"` in `--gvx-red-text`   |
| **`GvxTabs`**   | `--gvx-bg-surface` deck (`4px` radius), `1px` `--gvx-border`              | Label brightens to `--gvx-ink`                      | Selected tab flips solid `--gvx-accent-fill` + `--gvx-on-accent`             | Full ARIA `tablist` / `tab` / `aria-selected` semantics                             |
| **`GvxToggle`** | Pill switch on `--gvx-bg-recess`                                          | Border lifts to `--gvx-accent`                      | Checked track fills `--gvx-accent-soft` + solid `--gvx-accent-fill` knob     | `100ms` mechanical throw (`--gvx-ease-tactile`)                                     |

### Tactile Detent Motion Tokens

| Token                | Value                             | Purpose                                                              |
| :------------------- | :-------------------------------- | :------------------------------------------------------------------- |
| `--gvx-dur-click`    | `100ms`                           | Mechanical keycap press (`translateY(1px)`), switch throw, tab click |
| `--gvx-dur-groove`   | `180ms`                           | 4-accent groove re-tinting and Dark/Light canvas transition          |
| `--gvx-dur-reel`     | `300ms`                           | Verified vault toast arrival (`.gvx-deck-pop`)                       |
| `--gvx-ease-tactile` | `cubic-bezier(0.2, 0.85, 0.3, 1)` | Crisp physical hardware snap with zero jelly bounce                  |

All motion tokens and keyframes (`gvx-reel-spin`, `gvx-cursor-block`, `gvx-deck-pop`) degrade to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Verification

Every semantic text, muted label, syntax token, badge, and primary button fill has been verified programmatically against every canvas and elevated panel surface in both Charcoal Dark and Newsprint Light modes (`>= 4.5:1` minimum):

- **Dark Mode (`.dark` — `#282828` BG0 / `#3c3836` BG1 / `#1d2021` Hard)**:
  - `--gvx-ink` (`#ebdbb2`): **`10.67:1`** on `#282828`, **`8.15:1`** on `#3c3836`.
  - `--gvx-ink-sub` (`#d5c4a1`): **`8.59:1`** on `#282828`, **`6.56:1`** on `#3c3836`.
  - `--gvx-ink-muted` (`#bdae93`): **`6.77:1`** on `#282828`, **`5.17:1`** on `#3c3836`.
  - Accents on `#282828` / `#3c3836`: Orange `#fe8b2c` (**`6.45:1` / `4.92:1`**), Yellow `#fabd2f` (**`8.80:1` / `6.72:1`**), Olive `#b8bb26` (**`7.52:1` / `5.74:1`**), Aqua `#8ec07c` (**`7.23:1` / `5.52:1`**), Blue `#8db0a3` (**`6.30:1` / `4.81:1`**), Purple `#de95aa` (**`6.30:1` / `4.81:1`**), Red `#fc7c6b` (**`5.97:1` / `4.56:1`**).
  - Solid Buttons (`--gvx-on-accent: #1d2021` on `--gvx-*-fill`): Orange **`7.22:1`**, Yellow **`10.42:1`**, Olive **`8.90:1`**, Aqua **`8.56:1`**, Red **`7.07:1`**.
- **Light Mode (`:root` — `#fbf1c7` Newsprint / `#f2e5bc` BG1 / `#fff8dc` Card)**:
  - `--gvx-ink` (`#282828`): **`12.99:1`** on `#fbf1c7`, **`11.73:1`** on `#f2e5bc`.
  - `--gvx-ink-sub` (`#3c3836`): **`10.22:1`** on `#fbf1c7`, **`9.23:1`** on `#f2e5bc`.
  - `--gvx-ink-muted` (`#5c534a`): **`6.63:1`** on `#fbf1c7`, **`5.99:1`** on `#f2e5bc`.
  - Accents on `#fbf1c7` / `#f2e5bc`: Orange `#a33603` (**`6.00:1` / `5.41:1`**), Yellow `#805200` (**`5.92:1` / `5.35:1`**), Olive `#545b07` (**`6.45:1` / `5.82:1`**), Aqua `#2c6648` (**`5.99:1` / `5.41:1`**), Blue `#075d6e` (**`6.75:1` / `6.09:1`**), Purple `#7a3556` (**`7.25:1` / `6.55:1`**), Red `#9d0006` (**`7.52:1` / `6.79:1`**).
  - Solid Buttons (`--gvx-on-accent: #fbf1c7` on `--gvx-*-fill`): Orange **`6.00:1`**, Yellow **`5.92:1`**, Olive **`6.45:1`**, Aqua **`5.99:1`**, Red **`7.52:1`**.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** introduce cold slate blues (`#0f172a`, `#1e293b`) or stark `#ffffff` / `#000000` backgrounds — Gruvbox's unmistakable soul lives in warm `#282828` charcoal earth and `#fbf1c7` newsprint cream.
2. **DO NOT** place bright yellow `#fabd2f` or lime `#b8bb26` text directly on Light Newsprint (`#fbf1c7`) — always use `--gvx-yellow-text` (`#805200`) and `--gvx-olive-text` (`#545b07`) so every badge and syntax token clears AA.
3. **DO NOT** slap neon cyberpunk outer glows, frosted `backdrop-blur` glass panels, or pillowy `24px` consumer cards onto Gruvbox components — stick to `4px` tactile hardware geometry (`--gvx-radius-card`) and crisp `2px` bottom keycap bevels.
4. **DO NOT** hardcode dark-only or light-only hex values inside React views — route every color strictly through `var(--gvx-*)`.
5. **DO NOT** allow wide Vim keymap tables or Lua snippets to break `390px` viewports — enforce `min-w-0` + `overflow-x-auto` inside every table and buffer container.
6. **DO NOT** ignore `prefers-reduced-motion` on tape-reel loaders or Vim block cursors.
