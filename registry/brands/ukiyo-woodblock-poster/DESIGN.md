# DESIGN.md — Ukiyo Woodblock Poster (`ukiyo-woodblock-poster`)

> Clean-room historical printmaking visual movement celebrating **Edo-period polychrome woodblock posters (_nishiki-e_, Utagawa Hiroshige & Utagawa Kuniyoshi) — aged mulberry washi paper, Prussian Berlin blue (_bero-ai_), persimmon vermilion (_shu-iro_), vertical red cartouche title seals, and hand-wiped _bokashi_ graded horizon bands** — engineered for bilingual (`zh` / `en`) museum exhibitions, fine-art publishers, cultural broadsheets, woodblock archives, and expressive editorial interfaces.

---

## 1. Philosophy & Visual Thesis: Mulberry Washi Paper, Prussian Bokashi Horizons & Vertical Red Cartouche Seals

During the 1830s–1860s in Edo, master printmakers **Utagawa Hiroshige** and **Utagawa Kuniyoshi** revolutionized polychrome woodblock publishing (_nishiki-e_) into dramatic, high-impact visual posters. The arrival of imported synthetic **Prussian Berlin blue (_bero-ai_, `#1b3f6e`)** allowed carvers and printers to wipe deep atmospheric **_bokashi_ horizon bands** across dampened **aged mulberry _kozo_ washi paper (`#f4ebd7`)**, anchored by razor-crisp _sumi_ keyblock borders (`#1b1d24`), vivid **persimmon vermilion (`#b03118`)** focal temples and bridges, and unmistakable **vertical red cartouche title seals** (_tanzaku_ / _shikishi_ labels) pinned into the upper corner of every _oban_ poster sheet.

**Ukiyo Woodblock Poster (`ukiyo-woodblock-poster`)** brings that exhibition-poster composition — NOT a dark IDE colorscheme — into a disciplined, WCAG-verified dual-polarity UI movement:

1. **Aged Mulberry Washi Nishiki-e (`:root`, Default Light Mode)**: Warm fibrous mulberry paper (`#f4ebd7` / `#ebe0c7` / `#faf4e6` / `#e0d2b4`) printed with deep _sumi_ keyblock ink (`#1b1d24`, **`14.19:1` AAA**), **Prussian Berlin Blue (`#1b3f6e`)**, **Persimmon Vermilion (`#b03118`)**, **Botanical Pine (`#205a40`)**, and **Ki-hada Ochre (`#7d5308`)**, framed by pure-CSS _bokashi_ horizon washes (`.uky-bokashi-sky`, `.uky-bokashi-dawn`).
2. **Indigo Night Lacquer Exhibition (`.dark`, Official Dark Mode)**: Moonlit gallery lacquer slate (`#181a20` / `#20242d` / `#292e3a` / `#111318`) preserving Edo atmospheric serenity with warm washi chalk typography (`#f4ebd7`, **`14.67:1` AAA**), luminous **Nocturnal Prussian Blue (`#82b4f5`)**, **Persimmon Coral-Vermilion (`#ff876b`)**, **Pine Celadon (`#72d6a4`)**, and **Gilt Ochre (`#f0c465`)**.

### Ukiyo Woodblock Poster vs. Kanagawa Wave & Neo-Oriental (Mandatory Distinction)

Because ToneNote already houses `kanagawa-wave` (`TN-BRAND-120`) and `neo-oriental`, explicit architectural boundaries make `ukiyo-woodblock-poster` unmistakably distinct:

| Dimension                      | Ukiyo Woodblock Poster (`ukiyo-woodblock-poster`)                                                                                                    | Kanagawa Wave (`kanagawa-wave` — Separate)                                                      | Neo-Oriental (`neo-oriental` — Separate)                                  |
| :----------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------ |
| **Default Polarity & Purpose** | **Light-first Edo exhibition poster & publisher system** (`#f4ebd7` mulberry washi default)                                                          | **Dark-default developer / Neovim editor theme** (`#1f1f28` sumi ink default, GLSL/Lua buffers) | Serene contemporary Chinese ink-and-celadon literary aesthetic            |
| **Historical Inspiration**     | **Hiroshige _100 Famous Views of Edo_ & Kuniyoshi triptych broadsheets** (`#1b3f6e` Berlin blue + `#b03118` persimmon vermilion)                     | Hokusai _Great Wave_ mineral palette adapted into Tommaso Laurenzi's Neovim syntax theme        | Song Dynasty celadon porcelain, xuan paper, and minimalist calligraphy    |
| **Signature Visual Motifs**    | **Vertical red cartouche title seals (`writing-mode: vertical-rl`)**, **horizontal _bokashi_ graded sky washes**, and _kento_ registration L-notches | Syntax-highlighted code editors, dark sumi panels, and carp-yellow developer accents            | Wide negative space, vermilion seal stamps, and misty mountain ink washes |
| **Typography Voice**           | **Carved Edo serif `Shippori Mincho`** + `Noto Serif SC` + `Plus Jakarta Sans` + `IBM Plex Mono` (`12-BLOCK · OBAN`)                                 | `Spectral` + `Plus Jakarta Sans` + `JetBrains Mono` coding buffers                              | Classical Songti / Mingti poetic typography                               |
| **Interaction Metaphor**       | **Multi-block _nishiki-e_ overprinting** (Sumi keyblock, Prussian blue, Persimmon vermilion, Bokashi wash toggles)                                   | Code-editor buffer tabs, shader parameter tuning, and terminal palettes                         | Calm long-form reading and gallery contemplation                          |

### Non-Negotiable Ukiyo Woodblock Poster Laws

1. **Mulberry Washi Light First, Night Lacquer Dark Second**: Lead with authentic aged mulberry washi paper (`#f4ebd7` / `#faf4e6`) rather than clinical stark `#ffffff` or dark IDE gray. When Dark Mode activates, transition cleanly into Indigo Night Lacquer (`#181a20`) with luminous `#82b4f5` Prussian Blue and `#ff876b` Persimmon Vermilion.
2. **Vertical Red Cartouche Seals (`UkyCartoucheSeal`)**: Signature poster headers and print inspection plaques anchor their identity with an authentic double-framed vertical Persimmon Vermilion cartouche (`writing-mode: vertical-rl`) carrying crisp warm mulberry paper calligraphy (`--uky-on-vermilion`).
3. **Atmospheric Bokashi Horizon Bands Over Flat Gradients**: Express Edo printmaking atmosphere using restrained top-and-bottom _bokashi_ washes (`.uky-bokashi-sky`, `.uky-bokashi-dawn`) combined with faint _kozo_ laid-paper fiber lines (`.uky-washi-grain`) strictly on outer canvas margins — keeping elevated content sheets opaque and effortlessly legible.
4. **Kento Registration & Carved Keyblock Rules (`2px`)**: Frame every _oban_ print card (`.uky-sheet-frame`) in crisp `2px` `--uky-border-strong` boundaries at taut `2px` corners (`--uky-radius-sheet`), accented by zero-blur Prussian or Persimmon offset shadows (`--uky-shadow-print`) and tabular _kento_ block-count strips (`12-BLOCK · OBAN 39×26 CM`).
5. **Strict Multi-Pigment WCAG AA Discipline**: Every mineral pigment — Prussian Berlin Blue, Persimmon Vermilion, Botanical Pine, and Ki-hada Ochre — is tuned separately for Light and Dark polarity so zero soft badges, buttons, or muted metadata ever dip below `4.5:1` (`min = 4.77:1`).

---

## 2. Color & Surface Hierarchy (Dual-Polarity Token Table)

Both **Aged Mulberry Washi Nishiki-e (`:root`, default Light Mode)** and **Indigo Night Lacquer Exhibition (`.dark`)** maintain complete semantic parity under the strict `--uky-*` prefix. Every token row below matches `tokens.css` verbatim with zero drift:

| Token                    | `:root` (Aged Mulberry Washi)                                                        | `.dark` (Indigo Night Lacquer)       | Woodblock Material & UI Role                                  |
| :----------------------- | :----------------------------------------------------------------------------------- | :----------------------------------- | :------------------------------------------------------------ |
| `--uky-bg`               | `#f4ebd7` (Aged Mulberry Washi)                                                      | `#181a20` (Indigo Night Lacquer)     | Primary page canvas (`.uky-root`)                             |
| `--uky-bg-surface`       | `#ebe0c7` (Pressed Kozo Margin)                                                      | `#20242d` (Dark Lacquer Tray)        | Secondary filter panels, catalog strips, and table heads      |
| `--uky-bg-elevated`      | `#faf4e6` (Mounted Oban Sheet)                                                       | `#292e3a` (Illuminated Lacquer Card) | Framed `.uky-sheet-frame` print cards, plaques, and inputs    |
| `--uky-bg-recess`        | `#e0d2b4` (Recessed Block Drawer)                                                    | `#111318` (Deep Sumi Recess)         | Empty drawers, switch wells, and baren loader channels        |
| `--uky-bg-band`          | `#e6ecf4` (Prussian Bokashi Wash)                                                    | `#1e283b` (Moonlit Indigo Band)      | Tinted header band for featured poster frames                 |
| `--uky-ink`              | `#1b1d24` (Carved Sumi Keyblock)                                                     | `#f4ebd7` (Mulberry Washi Chalk)     | Primary headlines, carved borders, and print outlines         |
| `--uky-ink-secondary`    | `#2f333e` (Catalog Sumi Body)                                                        | `#d8d0be` (Warm Paper Chalk)         | Exhibition essays, block notes, and form copy                 |
| `--uky-ink-muted`        | `#4e525f` (Diluted Sumi Wash)                                                        | `#a9a69d` (Muted Washi Ash)          | Block counts, oban dimensions, and helper labels              |
| `--uky-on-ink`           | `#faf4e6`                                                                            | `#181a20`                            | Inverse foreground strictly inside solid `--uky-ink` slabs    |
| `--uky-border`           | `#c5b699` (Kozo Fold Rule)                                                           | `#3d4454` (Lacquer Seam Rule)        | Inner ledger dividers and secondary frame seams               |
| `--uky-border-strong`    | `#1b1d24` (2px Sumi Keyline)                                                         | `#f4ebd7` (2px Washi Keyline)        | Outer `.uky-sheet-frame` perimeters and control boxes         |
| `--uky-fiber-line`       | `rgba(27, 29, 36, 0.06)`                                                             | `rgba(244, 235, 215, 0.06)`          | Subtle mulberry laid-paper fiber grain (`.uky-washi-grain`)   |
| `--uky-bokashi-blue`     | `rgba(27, 63, 110, 0.19)`                                                            | `rgba(130, 180, 245, 0.18)`          | Prussian blue _bokashi_ horizon band (`.uky-bokashi-sky`)     |
| `--uky-bokashi-red`      | `rgba(176, 49, 24, 0.16)`                                                            | `rgba(255, 135, 107, 0.16)`          | Persimmon vermilion dawn horizon band (`.uky-bokashi-dawn`)   |
| `--uky-accent`           | `#1b3f6e` (Prussian Berlin Blue)                                                     | `#82b4f5` (Nocturnal Prussian)       | Canonical primary brand accent alias for system exports       |
| `--uky-on-accent`        | `#faf4e6`                                                                            | `#111318`                            | High-contrast ink strictly paired with `--uky-accent`         |
| `--uky-prussian`         | `#1b3f6e` (Prussian Berlin Blue)                                                     | `#82b4f5` (Moonlit Berlin Blue)      | Primary CTA fill, active switch track, and focus outline      |
| `--uky-prussian-hover`   | `#132f54` (Deep Indigo Hover)                                                        | `#9ec6fa` (Bright Berlin Hover)      | Hover/active press fill for Prussian blue actions             |
| `--uky-prussian-text`    | `#1b3f6e` (AAA Prussian Ink)                                                         | `#97c1f8` (AAA Night Prussian)       | Verified Prussian links, catalog codes, and active tags       |
| `--uky-on-prussian`      | `#faf4e6`                                                                            | `#111318`                            | Foreground ink strictly paired with `--uky-prussian` fills    |
| `--uky-prussian-soft`    | `rgba(27, 63, 110, 0.11)`                                                            | `rgba(130, 180, 245, 0.16)`          | Soft Prussian tint for _bero-ai_ edition chips                |
| `--uky-vermilion`        | `#b03118` (Persimmon Vermilion)                                                      | `#ff876b` (Nocturnal Persimmon)      | Vertical cartouche seal fill, CTA accent, and error borders   |
| `--uky-vermilion-hover`  | `#8f2612` (Deep Persimmon)                                                           | `#ffa08a` (Bright Persimmon)         | Hover/active fill for vermilion seal buttons                  |
| `--uky-vermilion-text`   | `#a12b14` (AA Vermilion Ink)                                                         | `#ff9b85` (AA Night Persimmon)       | Verified vermilion alerts (`role="alert"`) and seal notes     |
| `--uky-on-vermilion`     | `#faf4e6`                                                                            | `#111318`                            | Foreground ink strictly paired with `--uky-vermilion` fills   |
| `--uky-vermilion-soft`   | `rgba(176, 49, 24, 0.11)`                                                            | `rgba(255, 135, 107, 0.16)`          | Soft persimmon wash for seal-verified and alert badges        |
| `--uky-pine`             | `#205a40` (Botanical Pine)                                                           | `#72d6a4` (Nocturnal Pine)           | Verified first-impression CTA fill and botanical plate hue    |
| `--uky-pine-hover`       | `#184732` (Deep Pine Hover)                                                          | `#92e0b9` (Bright Pine Hover)        | Hover/active fill for pine confirmation buttons               |
| `--uky-pine-text`        | `#1c5039` (AAA Pine Ink)                                                             | `#88ddb3` (AAA Night Pine)           | Verified first-state confirmation notices and pine tags       |
| `--uky-on-pine`          | `#faf4e6`                                                                            | `#111318`                            | Foreground ink strictly paired with `--uky-pine` fills        |
| `--uky-pine-soft`        | `rgba(32, 90, 64, 0.11)`                                                             | `rgba(114, 214, 164, 0.16)`          | Translucent pine wash for verified guild status chips         |
| `--uky-ochre`            | `#7d5308` (Ki-hada Ochre)                                                            | `#f0c465` (Gilt Night Ochre)         | Warm botanical ochre CTA fill and lantern accent              |
| `--uky-ochre-hover`      | `#634105` (Deep Ochre Hover)                                                         | `#f6d388` (Bright Ochre Hover)       | Hover/active fill for ochre woodblock controls                |
| `--uky-ochre-text`       | `#734c07` (AA Ochre Ink)                                                             | `#f3cd7a` (AAA Night Ochre)          | Verified ochre edition badges and autumn woodblock tags       |
| `--uky-on-ochre`         | `#faf4e6`                                                                            | `#111318`                            | Foreground ink strictly paired with `--uky-ochre` fills       |
| `--uky-ochre-soft`       | `rgba(125, 83, 8, 0.12)`                                                             | `rgba(240, 196, 101, 0.16)`          | Soft ochre tint for archival collector proof badges           |
| `--uky-shadow-print`     | `4px 4px 0 #1b3f6e`                                                                  | `4px 4px 0 #82b4f5`                  | Crisp zero-blur Prussian offset shadow for `.uky-sheet-frame` |
| `--uky-shadow-seal`      | `3px 3px 0 #1b1d24`                                                                  | `3px 3px 0 #ff876b`                  | Tactile woodblock stamp shadow for buttons and cartouches     |
| `--uky-shadow-vermilion` | `4px 4px 0 #b03118`                                                                  | `4px 4px 0 #ff876b`                  | Signature persimmon offset shadow for featured prints         |
| `--uky-font-display`     | `"Shippori Mincho", "Noto Serif SC", "PingFang SC", "Hiragino Sans GB", serif`       | Same                                 | Carved Edo woodblock display titles & vertical cartouches     |
| `--uky-font-sans`        | `"Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` | Same                                 | Bilingual exhibition essays, ledgers, and UI labels           |
| `--uky-font-mono`        | `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace`                         | Same                                 | Tabular block counts, oban sizes, and guild codes             |
| `--uky-radius-sheet`     | `2px`                                                                                | `2px`                                | Crisp hand-trimmed _oban_ sheet perimeter                     |
| `--uky-radius-control`   | `2px`                                                                                | `2px`                                | Carved woodblock button, badge, and input corners             |
| `--uky-border-width`     | `2px`                                                                                | `2px`                                | Uniform _sumi_ keyblock border thickness                      |
| `--uky-icon-stroke`      | `1.75`                                                                               | `1.75`                               | Chiseled `lucide-react` stroke calibration                    |
| `--uky-dur-stamp`        | `130ms`                                                                              | `130ms`                              | Tactile baren stamp press duration                            |
| `--uky-dur-block`        | `260ms`                                                                              | `260ms`                              | Overprint pigment block toggle duration                       |
| `--uky-dur-print`        | `380ms`                                                                              | `380ms`                              | Serene woodblock print reveal (`.uky-print-settle`)           |
| `--uky-ease-baren`       | `cubic-bezier(0.22, 0.9, 0.32, 1)`                                                   | `cubic-bezier(0.22, 0.9, 0.32, 1)`   | Poised hand-rubbed deceleration curve                         |

---

## 3. Typography & CJK Discipline

Edo woodblock posters balance chiseled vertical title cartouches and expressive Mincho headings with calm, ultra-legible catalog metadata so bilingual East Asian and Latin copy share natural poise.

| Role                      | Token / Utility                       | Scale & Leading           | Weight & Tracking                          | Woodblock Exhibition Usage                                                         |
| :------------------------ | :------------------------------------ | :------------------------ | :----------------------------------------- | :--------------------------------------------------------------------------------- |
| **Carved Mincho Display** | `--uky-font-display` (`.uky-display`) | `24px–46px` / `1.08–1.20` | `600–800`, `0.01em`                        | Print series titles, vertical red cartouche seals, and mastheads                   |
| **Museum Catalog Sans**   | `--uky-font-sans`                     | `13px–15px` / `1.60–1.70` | `500–700`, `0`                             | Curatorial notes, pigment provenance, filter bars, and forms                       |
| **Kento & Edition Mono**  | `--uky-font-mono` (`.uky-mono`)       | `10px–13px` / `1.42`      | `500–700`, `0.08em–0.12em`, `tabular-nums` | Block counts (`12-BLOCK`), sheet size (`OBAN 39×26 CM`), guild IDs (`ANH-1856-04`) |

### Exact Font Stacks (`tokens.css`)

- `--uky-font-display`: `"Shippori Mincho", "Noto Serif SC", "PingFang SC", "Hiragino Sans GB", serif`
- `--uky-font-sans`: `"Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--uky-font-mono`: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace`
- All Google Fonts load through `brand.json` (`display=swap`); zero `@import url(...)` directives appear in `tokens.css`, and zero binary fonts are bundled.

### Bilingual (`zh` / `en`) Typesetting Rules

1. **Authentic Vertical CJK Cartouche Seals**: Vertical red cartouche title seals (`<UkyCartoucheSeal />`) apply `.uky-vertical-seal` (`writing-mode: vertical-rl; text-orientation: upright;`) with `Shippori Mincho` / `Noto Serif SC` `700`–`800` so Chinese and Japanese print titles (`隅田川夕立`, `红叶五重塔`, `名所江户`) read authentically down the carved vermilion column while short English seals render cleanly in tracked uppercase.
2. **Tabular Oban Metadata**: Always render woodblock counts (`12-BLOCK`), registration codes (`ANH-1856-01`), paper gsm (`KOZO 95 GSM`), and impression editions (`1ST STATE`) inside `.uky-mono` (`tabular-nums`).
3. **Calm Serif-to-Sans Cadence**: Reserve `Shippori Mincho` + `Noto Serif SC` for exhibition headings and cartouche seals; set body paragraphs and table rows in `Plus Jakarta Sans` + `Noto Sans SC` for crisp scanning on mobile screens.

---

## 4. Layout Rhythm, Geometry & 390px Mobile Safety

1. **Oban Poster Framing & Vertical Cartouche Pairing**: Mount featured woodblock compositions inside `.uky-sheet-frame` (`2px` borders, `2px` corners, `--uky-shadow-print`), accompanied by a compact vertical `<UkyCartoucheSeal />` pinned beside the masthead or inside the upper-right print margin.
2. **Bokashi Horizon Margins**: Apply `.uky-bokashi-sky` or `.uky-bokashi-dawn` strictly to the outer `.uky-root` page shell so graded Prussian blue and persimmon vermilion horizons softly kiss the top and bottom of the exhibition wall while keeping every interior sheet crisp.
3. **Kento Registration Bar (`UkyKentoBar`)**: Anchor edition essays and studio plates with a four-pigment _nishiki-e_ swatch bar (Prussian Blue, Persimmon Vermilion, Botanical Pine, Ki-hada Ochre) flanked by geometric L-notch _kento_ registration ticks.
4. **390px & 540px Mobile Safety**:
   - Every scene root renders `<div className="uky-root min-h-full w-full overflow-x-hidden">`, preventing `4px` offset shadows from causing horizontal scroll.
   - Every flex/grid column declares `min-w-0` so vertical seals and bilingual serif titles adapt cleanly on `390px` viewports.
   - Multi-column woodblock edition registries wrap inside `<div className="overflow-x-auto">` with an explicit inner table width (`min-w-[600px]`).
   - Action toolbars use `flex-wrap` with `gap-2` and `min-h-9`–`min-h-11` button heights for effortless touch interaction.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **`UkyHanmotoMark`**: Clean-room Asakusa Nishiki-e Hanmoto (`ANH-1856`) double-bordered publisher _mon_ seal combining a Persimmon Vermilion inner square, Prussian Blue horizon wave, and carved mulberry register lines.
- **`UkyIcon`**: Standardized `lucide-react` wrapper calibrated at `1.75px` (`--uky-icon-stroke`) across `xs` (`14px`), `sm` (`16px`), `md` (`18px`), and `lg` (`22px`).
- **`UkyCartoucheSeal`**: Signature Edo vertical red title cartouche featuring double carved borders, `.uky-vertical-seal` upright vertical typesetting (`writing-mode: vertical-rl`), and high-contrast `--uky-vermilion` / `--uky-on-vermilion` ink (`5.80:1` L / `7.90:1` D).
- **`UkyKentoBar`**: Polychrome _nishiki-e_ registration bar pairing Prussian Blue, Persimmon Vermilion, Botanical Pine, and Ki-hada Ochre pigment chips with L-shaped _kento_ registration glyphs and tabular block counts.
- **`UkyWoodblockPrint`**: Six clean-room Edo polychrome pure-SVG woodblock posters (`sumida-bridge-rain`, `red-maple-pagoda`, `carp-waterfall-banner`, `moon-pine-harbor`, `lantern-street-kabuki`, `crane-cloud-triptych`) supporting independent multi-block toggles (Sumi Keyblock, Prussian Berlin Blue, Persimmon Vermilion, Bokashi Sky Band) plus an optional corner vertical red cartouche title seal!
- **`UkySheetFrame`**: Signature `2px`-bordered _oban_ sheet container with header band tone (`washi`, `surface`, `band`, `prussian`, `vermilion`), edition code, block spec, and `--uky-shadow-print`.
- **`UkyButton`**: Crisp `2px`-cornered `2px`-bordered woodblock button across seven variants (`prussian`, `vermilion`, `pine`, `ochre`, `ink`, `washi`, `ghost`), three sizes (`sm`, `md`, `lg`), tactile stamp press (`translate(2px, 2px)`), and `loading` state (`aria-busy="true"`).
- **`UkyInput`, `UkyBadge`, `UkyTabs`, `UkySwitch` & `UkyLoader`**: Mulberry-washi inputs with accessible `role="alert"` Persimmon Vermilion alerts, crisp stamp badges, Prussian active tab bars, tactile switches, and a `1400ms` baren pass loader (`.uky-baren-pass`).

### Seven-State Interaction Matrix

| Component       | Default                                                        | Hover                             | Active / Focus-Visible                                                            | Disabled / Loading / Error                                                                  |
| :-------------- | :------------------------------------------------------------- | :-------------------------------- | :-------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------ |
| **`UkyButton`** | `2px` `--uky-border-strong`, `2px` corner, `--uky-shadow-seal` | Deepens pigment (`130ms`)         | Stamps `translate(2px, 2px)` collapsing shadow; `2px` `--uky-prussian` outline    | `disabled`: `opacity: 0.45`, `cursor-not-allowed`; `loading`: `aria-busy="true"` + spinner  |
| **`UkyInput`**  | `--uky-bg-elevated`, `2px` `--uky-border-strong`, `2px` corner | Crisp sumi edge                   | `2px solid var(--uky-prussian)` focus outline (`2px` offset)                      | `error`: `aria-invalid`, `--uky-vermilion` border, `role="alert"` in `--uky-vermilion-text` |
| **`UkySwitch`** | `.uky-recess` track, `2px` `--uky-border-strong`               | Border shifts to `--uky-prussian` | Active track fills `--uky-prussian`; square block thumb glides (`130ms`)          | `disabled`: `opacity: 0.45`, `cursor-not-allowed`                                           |
| **`UkyTabs`**   | `--uky-bg-surface`, `2px` `--uky-border-strong`                | Label snaps to `--uky-ink`        | Active tab presses into `--uky-prussian` w/ `--uky-on-prussian` (`>= 8.67:1` AAA) | `focus-visible`: `2px` `--uky-prussian` outline                                             |

### Baren Hand-Pressed Motion (`--uky-ease-baren`)

| Token             | Value                                           | Printmaking Behavior                                                              |
| :---------------- | :---------------------------------------------- | :-------------------------------------------------------------------------------- |
| `--uky-dur-stamp` | `130ms` with `cubic-bezier(0.22, 0.9, 0.32, 1)` | Tactile seal press collapse and block toggle snap (`.uky-transition`)             |
| `--uky-dur-block` | `260ms` with `cubic-bezier(0.22, 0.9, 0.32, 1)` | Pigment plate isolation, edition filtering, and tab switch                        |
| `--uky-dur-print` | `380ms` with `cubic-bezier(0.22, 0.9, 0.32, 1)` | Calm woodblock sheet settle (`.uky-print-settle`) when unveiling an _oban_ poster |

All motion collapses to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every ink/washi and nocturnal lacquer combination — including Prussian Berlin Blue, Persimmon Vermilion, Botanical Pine, and Ki-hada Ochre across solid buttons, hovers, soft badges, and recessed drawers — is mathematically audited via the W3C relative luminance formula at or above **WCAG 2.1 AA (`>= 4.5:1`)**:

- **Aged Mulberry Washi Nishiki-e (`:root`, Light Mode)**:
  - Carved sumi ink `--uky-ink` (`#1b1d24`) on `--uky-bg` (`#f4ebd7`) = **`14.19:1`** (AAA); `--uky-on-ink` (`#faf4e6`) on `--uky-ink` = **`15.34:1`** (AAA).
  - Diluted sumi muted ink `--uky-ink-muted` (`#4e525f`) on `--uky-bg` (`#f4ebd7`) = **`6.57:1`** (AA+), on `--uky-bg-elevated` (`#faf4e6`) = **`7.10:1`** (AAA), and even on the darkest light recess `--uky-bg-recess` (`#e0d2b4`) = **`5.21:1`** (AA).
  - **Prussian Berlin Blue (`#1b3f6e`)**: `--uky-on-prussian` (`#faf4e6`) on `--uky-prussian` = **`9.66:1`** (AAA; **`12.26:1`** hover); `--uky-prussian-text` on `--uky-bg` = **`8.93:1`** (AAA), and inside `--uky-prussian-soft` badge over `--uky-bg-surface` = **`6.76:1`** (AA+).
  - **Persimmon Vermilion (`#b03118`)**: `--uky-on-vermilion` (`#faf4e6`) on `--uky-vermilion` = **`5.80:1`** (AA+; **`7.80:1`** hover); `--uky-vermilion-text` (`#a12b14`) on `--uky-bg` = **`6.17:1`**, and inside `--uky-vermilion-soft` over surface = **`4.77:1`** (AA).
  - **Botanical Pine & Ki-hada Ochre**: `--uky-on-pine` on `--uky-pine` (`#205a40`) = **`7.37:1`** (AAA; **`6.05:1`** inside soft badge); `--uky-on-ochre` on `--uky-ochre` (`#7d5308`) = **`6.15:1`** (**`4.94:1`** inside soft badge).
- **Indigo Night Lacquer Exhibition (`.dark`, Dark Mode)**:
  - Mulberry chalk `--uky-ink` (`#f4ebd7`) on `--uky-bg` (`#181a20`) = **`14.67:1`** (AAA); muted ash `--uky-ink-muted` (`#a9a69d`) on lightest dark elevation `--uky-bg-elevated` (`#292e3a`) = **`5.58:1`** (AA+).
  - **Nocturnal Pigments**: `--uky-on-prussian` (`#111318`) on `--uky-prussian` (`#82b4f5`) = **`8.67:1`** (AAA; **`6.08:1`** inside soft badge); `--uky-on-vermilion` on `--uky-vermilion` (`#ff876b`) = **`7.90:1`** (AAA; **`5.75:1`** inside soft badge); `--uky-on-pine` on `--uky-pine` (`#72d6a4`) = **`10.50:1`** (AAA; **`6.75:1`** inside soft badge); `--uky-on-ochre` on `--uky-ochre` (`#f0c465`) = **`11.32:1`** (AAA; **`7.05:1`** inside soft badge).
- **Light/Dark Polarity Luminance Separation**: Aged Mulberry Washi `#f4ebd7` (`L = 0.836`) vs. Indigo Night Lacquer `#181a20` (`L = 0.010`) delivers an unmistakable **`0.825`** luminance separation.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** turn `ukiyo-woodblock-poster` into a dark code-editor palette (`kanagawa-wave`) — this movement is a **light-default Edo exhibition poster & publisher system** rooted in aged mulberry washi (`#f4ebd7`), vertical red cartouche seals, and _bokashi_ horizon bands.
2. **DO NOT** dilute aged mulberry washi with blurry SaaS glassmorphism (`backdrop-blur`), neon glow text shadows, or pillowy `rounded-3xl` bubbles — preserve crisp `2px` hand-trimmed _oban_ sheet edges and solid ink registration shadows.
3. **DO NOT** wash dense _bokashi_ gradients directly behind body paragraphs — apply `.uky-bokashi-sky` / `.uky-bokashi-dawn` to the outer canvas margin and SVG print skies while keeping prose mounted on solid `--uky-bg-elevated` washi cards.
4. **DO NOT** place muted beige text over light mulberry paper (`< 4.5:1`) — strictly use `--uky-ink`, `--uky-ink-secondary`, `--uky-ink-muted`, and calibrated `--uky-prussian-text`, `--uky-vermilion-text`, `--uky-pine-text`, and `--uky-ochre-text` tokens verified `>= 4.77:1`.
5. **DO NOT** hardcode raw light/dark polarity hex colors inside interactive TSX scenes (`primitives.tsx` or `examples/*.tsx`); route every washi sheet, Prussian wash, persimmon cartouche, and pine print block strictly through `--uky-*` custom properties.
6. **DO NOT** reduce active text opacity with `opacity-75` / `opacity-80` classes — preserve crisp carved sumi contrast on every visible label and vertical cartouche seal.
7. **DO NOT** omit `overflow-x-hidden` on scene roots, `min-w-0` on grid/flex children, or `overflow-x-auto` on woodblock catalog tables — registration shadows must never cause horizontal scroll on `390px` viewports.
