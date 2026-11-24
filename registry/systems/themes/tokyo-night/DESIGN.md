# DESIGN.md — Tokyo Night Skyline IDE Workbench (`tokyo-night`)

> Clean-room architectural developer movement system rooted in **Folke Lemaitre's `tokyonight.nvim` midnight-indigo spectrum** — uniting deep Tokyo harbor canvases (`#1a1b26` Night / `#24283b` Storm / `#16161e` Deep Chrome), soft periwinkle text (`#c0caf5`), crisp electric skyline highlights (`#7aa2f7` Blue, `#bb9af7` Violet, `#73daca` Teal, `#e0af68` Amber), and **Tokyo Night Day** overcast light mode (`#e1e2e7` / `#f0f1f5` with `#2a324b` deep indigo ink) under the fictional **YoruGrid Workspace**（夜轨研发台）.

---

## 1. Philosophy & Visual Thesis: Poised Midnight Indigo, Never Tacky Cyberpunk

Inspired by the calm nocturnal skyline of Tokyo viewed through high-floor rain-washed glass — rather than chaotic arcade neon — **Tokyo Night** elevates developer UIs through **layered architectural indigo depth**. Instead of harsh pitch black `#000000`, the editor canvas rests in `#1a1b26` midnight indigo while sidebars, floats, and diagnostics step cleanly across `#16161e` (Deep), `#1f2335` (Card), `#24283b` (Storm), and `#292e42` (Active Highlight).

On top of that disciplined atmospheric base, cool electric blues (`#7aa2f7`), nocturnal violets (`#bb9af7`), harbor teals (`#73daca`), and warm streetlamp ambers (`#e0af68`) demarcate LSP diagnostics, Lua functions, Treesitter nodes, and Telescope filters with quiet urban elegance. During daylight hours, **Tokyo Night Day** (`:root`) preserves the exact structural cadence on serene overcast slate-silver (`#e1e2e7` / `#f0f1f5`) inked in deep `#2a324b` navy.

### Non-Negotiable YoruGrid Skyline Laws

1. **Five-Step Indigo Depth Stack (`deep` → `bg` → `card` → `surface` → `storm`)**: Never collapse floating diagnostics, code splits, and statuslines into one flat dark rectangle. Anchor recessed titlebars on `--tkn-bg-deep` (`#16161e` / `#d5d6db`), the main field on `--tkn-bg` (`#1a1b26` / `#e1e2e7`), cards on `--tkn-bg-card` (`#1f2335` / `#ffffff`), Storm panels on `--tkn-bg-surface` (`#24283b` / `#f0f1f5`), and active focus bands on `--tkn-bg-storm` (`#292e42` / `#e9eaef`).
2. **Zero Muddy Cyberpunk Haze**: Avoid loud magenta scanlines, blurred drop shadows, or blinding neon text bloom. Rely on crisp `1px` `--tkn-border` hairlines (`#292e42` / `#c4c8da`), `8px` architectural panes, and restrained top-edge ambient illumination on `.tkn-root`.
3. **Live 4-Accent Skyline Switching**: Engineers re-tint primary CTAs, active tabs, and focus outlines live among **Electric Blue** (`.tkn-accent-blue`), **Skyline Violet** (`.tkn-accent-violet`), **Harbor Teal** (`.tkn-accent-teal`), and **Shinjuku Amber** (`.tkn-accent-amber`) without losing AA compliance in Night or Day polarity.
4. **Neovim & LSP First-Class Realism**: Code buffers (`<TknLspWindow>`) model genuine `lazy.nvim`, `lualine.nvim`, and Treesitter highlight groups with crisp `JetBrains Mono` alignment and live diagnostic counters.

---

## 2. Color & Surface Hierarchy: Tokyo Night (`.dark`) & Tokyo Night Day (`:root`)

All visual variables are isolated strictly under `--tkn-*` in `tokens.css` with explicit `color-scheme: dark;` on `.dark` and `color-scheme: light;` on `:root`. Every text, muted label, syntax token, badge, and CTA pairing exceeds WCAG 2.1 AA (`>= 4.5:1`) across every elevation tier.

| Token (`tokens.css`)  | `.dark` Tokyo Night (Default) | `:root` Tokyo Night Day     | Workspace Role                                 |
| :-------------------- | :---------------------------- | :-------------------------- | :--------------------------------------------- |
| `--tkn-bg`            | `#1a1b26` (Night Canvas)      | `#e1e2e7` (Day Overcast)    | Primary viewport canvas (`.tkn-root`)          |
| `--tkn-bg-deep`       | `#16161e` (Harbor Deep)       | `#d5d6db` (Recessed Slate)  | Buffer titlebars, status strips, input wells   |
| `--tkn-bg-card`       | `#1f2335` (Indigo Card)       | `#ffffff` (Crisp Day Card)  | Primary `8px` `.tkn-card` containers & forms   |
| `--tkn-bg-surface`    | `#24283b` (Storm Panel)       | `#f0f1f5` (Elevated Mist)   | Secondary `.tkn-storm` panels, tab tracks      |
| `--tkn-bg-storm`      | `#292e42` (Active Highlight)  | `#e9eaef` (Hover Rail)      | Active code line, hovered table rows, chips    |
| `--tkn-ink`           | `#c0caf5` (Soft Periwinkle)   | `#2a324b` (Deep Indigo Ink) | Primary headlines, buffer code, active rows    |
| `--tkn-ink-sub`       | `#a9b1d6` (Storm Lavender)    | `#3f4968` (Slate Subtext)   | Body copy, plugin summaries, settings text     |
| `--tkn-ink-muted`     | `#98a3cb` (AA Comment Blue)   | `#4f5a78` (AA Overcast Ink) | Code comments, line numbers, LSP timestamps    |
| `--tkn-border`        | `#292e42` (Indigo Hairline)   | `#c4c8da` (Silver Hairline) | Card borders, table grid rules, dividers       |
| `--tkn-border-strong` | `#3b4261` (Storm Perimeter)   | `#9aa2be` (Control Border)  | Input borders, outlined buttons, window frames |
| `--tkn-blue`          | `#7aa2f7` (Electric Blue)     | `#2e7de9` (Daylight Blue)   | Default skyline accent ring & swatch dot       |
| `--tkn-blue-text`     | `#86abfa` (AA Electric Blue)  | `#2450ad` (AA Royal Cobalt) | Readable blue copy, functions, default badges  |
| `--tkn-blue-fill`     | `#7aa2f7` (w/ `#16161e`)      | `#2450ad` (w/ `#ffffff`)    | Primary blue CTA fill (`--tkn-on-blue`)        |
| `--tkn-violet`        | `#bb9af7` (Skyline Violet)    | `#7847bd` (Daylight Violet) | Keyword ring & secondary skyline swatch        |
| `--tkn-violet-text`   | `#bb9af7` (AA Neon Violet)    | `#63389c` (AA Deep Violet)  | Keywords, Lua module tags, violet accent copy  |
| `--tkn-teal`          | `#73daca` (Harbor Teal)       | `#118c74` (Daylight Teal)   | Property ring & cool accent channel dot        |
| `--tkn-teal-text`     | `#73daca` (AA Harbor Teal)    | `#0e665f` (AA Deep Teal)    | Properties, healthy LSP indicators, teal text  |
| `--tkn-amber`         | `#e0af68` (Shinjuku Amber)    | `#8c6c3e` (Daylight Ochre)  | Warning indicator border & warm swatch dot     |
| `--tkn-amber-text`    | `#e0af68` (AA Warm Amber)     | `#7d4f06` (AA Deep Amber)   | Constants, numbers, LSP warnings, amber text   |
| `--tkn-cyan-text`     | `#7dcfff` (Skyline Cyan)      | `#0d5f80` (AA Deep Cyan)    | Types, constructors, namespace tokens          |
| `--tkn-green-text`    | `#9ece6a` (Park Emerald)      | `#2e641d` (AA Deep Forest)  | String literals, synced badges, DO checklists  |
| `--tkn-rose-text`     | `#f88298` (AA Neon Rose)      | `#ad1d3b` (AA Crimson Rose) | LSP errors, form validation alerts, redlines   |
| `--tkn-accent-fill`   | `var(--tkn-blue-fill)`        | `var(--tkn-blue-fill)`      | Dynamic live-switchable CTA & active tab fill  |
| `--tkn-accent-text`   | `var(--tkn-blue-text)`        | `var(--tkn-blue-text)`      | Dynamic live-switchable AA text highlight      |

---

## 3. Typography & CJK Discipline: Architectural Display × Clean UI × JetBrains Mono

- **Urban Display (`--tkn-font-display`)**: `"Space Grotesk", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` (`.tkn-display`) — echoes crisp Tokyo metro signage and contemporary architectural lettering across Chinese and English headlines.
- **Workbench Interface Sans (`--tkn-font-ui`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — keeps dense LSP matrices, filter controls, and profile forms razor-clear without decorative distraction.
- **Neovim & LSP Monospace (`--tkn-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` (`.tkn-mono`, `tabular-nums`) — ensures millisecond diagnostic timings (`1.4ms`, `12.8ms`), Treesitter capture paths (`@keyword.function`), and Lua specs stay vertically locked.

| Typographic Role         | Font Variable        | Size / Leading                        | Weight    | Bilingual CJK Guidance                                         |
| :----------------------- | :------------------- | :------------------------------------ | :-------- | :------------------------------------------------------------- |
| **Skyline Hero H1**      | `--tkn-font-display` | `clamp(2rem, 4.7vw, 3.5rem)` / `1.07` | `700`     | Tight `-0.02em` Latin tracking; open CJK line height `1.14`    |
| **Section Heading H2**   | `--tkn-font-display` | `24px–30px` / `1.2`                   | `700`     | Pair with uppercase `--tkn-font-mono` skyline rail kicker      |
| **Workbench Copy**       | `--tkn-font-ui`      | `13px–15px` / `1.7`                   | `400–500` | Enforce `min-w-0` on grid/flex containers so CJK wraps cleanly |
| **Lua Buffers & Tables** | `--tkn-font-mono`    | `11.5px–12.5px` / `1.75`              | `400–600` | `tabular-nums` + `overflow-x-auto` inside `<TknLspWindow>`     |
| **LSP Signal Badges**    | `--tkn-font-mono`    | `10px–11px` / `1.3`                   | `600`     | Uppercase `tracking-[0.06em]` with crisp `1px` colored rules   |

---

## 4. Layout Rhythm, Architectural Panes & `390px` Mobile Safety

1. **Disciplined `1200px` Rail Layout**: Anchor primary scenes inside `max-w-[1200px] mx-auto px-4 sm:px-8` atop `.tkn-root`'s restrained midnight indigo glow (`--tkn-accent-soft` + `--tkn-teal-soft`).
2. **Split Buffer & Matrix Ratios**: Desktop (`lg:grid-cols-12`) pairs 7-column LSP tables or code buffers with 5-column highlight inspectors or live `tokyonight.lua` export cards (`gap-6`), collapsing smoothly to a single stacked column below `1024px`.
3. **`390px` & `540px` Zero-Overflow Guarantee**:
   - Root container applies `min-h-full w-full overflow-x-hidden`.
   - Every grid/flex child carries `min-w-0` so long Neovim plugin URLs or Lua keys truncate or scroll without pushing viewport width.
   - Multi-column LSP diagnostics tables (`examples/workspace.tsx`) and `<TknLspWindow>` buffers wrap wide rows in `overflow-x-auto`.
   - `<TknSkylinePicker>` and `<TknTabs>` wrap cleanly (`flex-wrap`) on narrow phones.

---

## 5. Component Rules, 7-State Boundaries & Rail-Glide Motion

### Canonical Primitives (`primitives.tsx`)

- `<TknSkylineMark>`: Clean-room geometric Tokyo tower & commuter-rail emblem built strictly from `--tkn-*` tokens.
- `<TknIcon>`: Calibrated `1.65px` `lucide-react` wrapper (`xs: 14px`, `sm: 16px`, `md: 18px`, `lg: 22px`).
- `<TknSkylinePicker>`: Live `role="radiogroup"` toggling `.tkn-accent-blue`, `.tkn-accent-violet`, `.tkn-accent-teal`, and `.tkn-accent-amber`.
- `<TknLspWindow>`: Deep `--tkn-bg-deep` Neovim buffer chrome with LSP diagnostic counters, active line highlight (`--tkn-bg-storm`), scrollable `overflow-x-auto` code lines, and bottom Lualine telemetry bar.
- `<TknButton>`, `<TknBadge>`, `<TknInput>`, `<TknToggle>`, `<TknTabs>`, `<TknLoader>`: Full 7-state Neovim workspace controls (`8px` cards, `6px` controls, `999px` pills).

### Interactive State Matrix

| Component       | Default                                                                          | Hover                                                | Active / Focus-Visible                                                    | Disabled / Loading / Error                                                          |
| :-------------- | :------------------------------------------------------------------------------- | :--------------------------------------------------- | :------------------------------------------------------------------------ | :---------------------------------------------------------------------------------- |
| **`TknButton`** | `6px` corner, `--tkn-accent-fill` + `--tkn-on-accent` (or `surface` / `outline`) | `92%` opacity / `--tkn-accent` border lift (`120ms`) | `2px` `--tkn-accent` focus outline (`2px` offset)                         | `disabled`: `opacity-45 cursor-not-allowed`; `loading`: `aria-busy` + `<TknLoader>` |
| **`TknInput`**  | `--tkn-bg-deep`, `1px` `--tkn-border-strong`, `6px` radius                       | Border lifts to `--tkn-ink-muted`                    | `2px` `--tkn-accent` focus ring (`2px` offset)                            | `error`: `--tkn-rose` border + `aria-invalid` + `role="alert"` in `--tkn-rose-text` |
| **`TknTabs`**   | `--tkn-bg-surface` bar (`8px` radius), `1px` `--tkn-border`                      | Inactive label lifts to `--tkn-ink`                  | Selected tab fills `--tkn-accent-fill` with `--tkn-on-accent`             | Complete ARIA `tablist` / `tab` / `aria-selected` semantics                         |
| **`TknToggle`** | Pill switch on `--tkn-bg-deep`                                                   | Border tints `--tkn-accent`                          | Checked track washes `--tkn-accent-soft` + solid `--tkn-accent-fill` knob | `120ms` rail snap (`--tkn-ease-rail`)                                               |

### Commuter-Rail Motion Tokens

| Token               | Value                            | Role                                                                  |
| :------------------ | :------------------------------- | :-------------------------------------------------------------------- |
| `--tkn-dur-rail`    | `120ms`                          | Button presses, toggle glides, row hover highlights                   |
| `--tkn-dur-skyline` | `210ms`                          | Live 4-accent skyline cross-fade & Night ↔ Day polarity switch        |
| `--tkn-dur-signal`  | `320ms`                          | Sync status banner reveal (`.tkn-rail-slide`: `translateY(5px -> 0)`) |
| `--tkn-ease-rail`   | `cubic-bezier(0.22, 1, 0.36, 1)` | Sleek commuter-rail deceleration with zero overshoot                  |

All animations (`tkn-signal-blink`, `tkn-orbit-spin`, `tkn-rail-slide`) collapse cleanly to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Verification

Upstream Tokyo Night muted comments (`#565f89` on `#1a1b26` at `2.92:1`) and bright light-day blues (`#2e7de9` on `#e1e2e7` at `3.19:1`) do not clear strict WCAG 2.1 AA `4.5:1` for body or caption copy. `tokyo-night` preserves exact canonical `#1a1b26`, `#24283b`, `#292e42`, `#c0caf5`, `#7aa2f7`, `#bb9af7`, `#73daca`, `#e1e2e7`, and `#f0f1f5` palette architecture while calibrating every foreground `-text` and `-muted` token so **100% of surface pairs exceed `>= 4.5:1` in both Night and Day modes**:

- **Dark Mode (`.dark` — `#1a1b26` Night / `#24283b` Storm / `#292e42` Highlight)**:
  - `--tkn-ink` (`#c0caf5`): **`10.59:1`** on `#1a1b26`, **`9.02:1`** on `#24283b`, **`8.00:1`** on `#292e42`.
  - `--tkn-ink-sub` (`#a9b1d6`): **`8.10:1`** on `#1a1b26`, **`6.90:1`** on `#24283b`, **`6.12:1`** on `#292e42`.
  - `--tkn-ink-muted` (`#98a3cb`): **`6.90:1`** on `#1a1b26`, **`5.88:1`** on `#24283b`, **`5.21:1`** on `#292e42`.
  - Accents on `#1a1b26` / `#24283b`: Blue `#86abfa` (**`7.52:1` / `6.40:1`**), Violet `#bb9af7` (**`7.39:1` / `6.30:1`**), Teal `#73daca` (**`10.26:1` / `8.75:1`**), Amber `#e0af68` (**`8.55:1` / `7.28:1`**), Cyan `#7dcfff` (**`9.96:1` / `8.49:1`**), Green `#9ece6a` (**`9.35:1` / `7.97:1`**), Rose `#f88298` (**`7.05:1` / `6.01:1`**).
  - Solid Buttons (`--tkn-on-accent: #16161e` on `--tkn-*-fill`): Blue **`7.14:1`**, Violet **`7.77:1`**, Teal **`10.80:1`**, Amber **`8.99:1`**, Rose **`6.80:1`**.
- **Light Mode (`:root` — Tokyo Night Day `#e1e2e7` Canvas / `#f0f1f5` Surface / `#ffffff` Card)**:
  - `--tkn-ink` (`#2a324b`): **`9.80:1`** on `#e1e2e7`, **`11.23:1`** on `#f0f1f5`.
  - `--tkn-ink-sub` (`#3f4968`): **`6.87:1`** on `#e1e2e7`, **`7.87:1`** on `#f0f1f5`.
  - `--tkn-ink-muted` (`#4f5a78`): **`5.29:1`** on `#e1e2e7`, **`6.06:1`** on `#f0f1f5`.
  - Accents on `#e1e2e7` / `#f0f1f5`: Blue `#2450ad` (**`5.74:1` / `6.58:1`**), Violet `#63389c` (**`6.30:1` / `7.22:1`**), Teal `#0e665f` (**`5.26:1` / `6.03:1`**), Amber `#7d4f06` (**`5.42:1` / `6.22:1`**), Cyan `#0d5f80` (**`5.47:1` / `6.27:1`**), Green `#2e641d` (**`5.49:1` / `6.29:1`**), Rose `#ad1d3b` (**`5.38:1` / `6.17:1`**).
  - Solid Buttons (`#ffffff` on `--tkn-*-fill`): Blue **`7.43:1`**, Violet **`8.15:1`**, Teal **`6.81:1`**, Amber **`7.02:1`**, Rose **`6.97:1`**.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** flatten Tokyo Night into pure `#000000` OLED black or muddy warm brown — its unmistakable architectural identity relies on cool midnight-indigo `#1a1b26` and `#24283b` Storm layering.
2. **DO NOT** put low-contrast raw `#565f89` comments on dark panes or bright `#7aa2f7` / `#73daca` text on Tokyo Night Day `#e1e2e7` — always route readable text through `--tkn-ink-muted` and `--tkn-*-text`.
3. **DO NOT** overwhelm surfaces with gaudy cyberpunk glitch animations, neon pink scanlines, or heavy frosted glass blur — Tokyo Night is refined, quiet, and architectural.
4. **DO NOT** hardcode dark-only or light-only hex literals in React scenes (`primitives.tsx` or `examples/*.tsx`); every color must consume `var(--tkn-*)`.
5. **DO NOT** allow wide LSP diagnostics tables or Lua configuration lines to overflow `390px` mobile screens — always combine `min-w-0` containers with `overflow-x-auto` table/buffer wrappers.
6. **DO NOT** ignore `prefers-reduced-motion` on blinking LSP cursors or orbit spinners.
