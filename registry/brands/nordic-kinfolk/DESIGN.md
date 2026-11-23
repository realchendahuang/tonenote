# DESIGN.md — Nordic Kinfolk (`nordic-kinfolk`)

> Clean-room Scandinavian slow-living & architectural minimalism design system inspired by **Nordic print quarterlies, Copenhagen quiet homewares ateliers, and natural-material craft** — built for bilingual (`zh` / `en`) seasonal lookbooks, calm daily ritual planners, and long-form editorial reading rooms under the original studio identity **Fjord & Linen (峡湾素舍)**.

---

## 1. Aesthetic Doctrine: Architectural Silence & Tactile Materiality

Nordic Kinfolk treats the screen as an **unhurried broadsheet spread laid across a sunlit birch table**. Rather than competing for attention through saturation or elevation shadows, hierarchy emerges from **generous architectural whitespace**, **crisp `1px` hairline rules**, **woven warm oat-linen tones**, and **quiet mineral accents**.

### Non-Negotiable Nordic Craft Laws

1. **Warm Oat Linen Instead of Sterile White**: Light Mode never blasts pure `#ffffff` across the viewport. Its resting canvas is Warm Oat Linen (`#f6f3ee`), stepped gently into Stone Flax (`#ede7dd`) trays and Unbleached Paper (`#fcfbf8`) sheets, topped by a micro-scale pure-CSS linen weave (`.nrd-linen-weave`).
2. **Smoked Birch & Charcoal Wool Dark Mode**: Dark Mode preserves warmth instead of cold slate black, stepping from Smoked Birch (`#161614`) through Charcoal Wool (`#21201d`) to Elevated Timber (`#2a2925`) with warm oat ink (`#f2eee7`).
3. **Hairline `1px` Architectural Framing**: Sections divide cleanly with quiet `1px` rules (`--nrd-rule`) and generous vertical padding (`py-10` to `py-16`). Rounded bubbles, heavy drop shadows, and glossy gradients are explicitly banned.
4. **Three Natural Mineral Pigments**: Color is applied like glazed stoneware on linen — **Muted Fjord Slate** (`#4a5560`), **Nordic Sage** (`#546b5c`), and **Raw Clay** (`#8c6249`) — each paired with an AA-calibrated `*-text` token for effortless legibility in both light and dark modes.

---

## 2. Dual-Mode Color Architecture (Oat Linen & Smoked Birch)

Every foreground/background pair across both modes is calibrated to exceed **>= 4.5:1 WCAG AA contrast** (with body copy exceeding **>= 7.0:1 AAA**).

| Token                 | Light Mode (Warm Oat Linen)   | Dark Mode (Smoked Birch)    | Architectural Role                          |
| :-------------------- | :---------------------------- | :-------------------------- | :------------------------------------------ |
| `--nrd-bg`            | `#f6f3ee` (Warm Oat Linen)    | `#161614` (Smoked Birch)    | Primary broadsheet canvas                   |
| `--nrd-bg-surface`    | `#ede7dd` (Stone Flax)        | `#21201d` (Charcoal Wool)   | Secondary ritual trays, archive sidebars    |
| `--nrd-bg-elevated`   | `#fcfbf8` (Unbleached Paper)  | `#2a2925` (Elevated Timber) | Lookbook plates, editorial notes, forms     |
| `--nrd-bg-tint`       | `#e6dfd3` (Raw Flax Wash)     | `#32302b` (Warm Ash Wash)   | Quiet hover washes & table headers          |
| `--nrd-ink`           | `#24211c` (Deep Birch Ink)    | `#f2eee7` (Oat Paper White) | Primary serif headings & prose (> 13:1)     |
| `--nrd-ink-secondary` | `#47423b` (Weathered Umber)   | `#cdc6bb` (Muted Linen)     | Extended essay copy & notes (> 8.5:1)       |
| `--nrd-ink-muted`     | `#5f584e` (Limestone Gray)    | `#a69f93` (Dry Ash)         | Issue numbers, dates, metadata (> 5.5:1)    |
| `--nrd-rule`          | `#d9d1c5` (Linen Hairline)    | `#35332e` (Timber Hairline) | `1px` architectural grid & section dividers |
| `--nrd-slate`         | `#4a5560` (Muted Fjord Slate) | `#7c8d9e` (Fjord Mist)      | Primary action fill & focus anchor          |
| `--nrd-slate-text`    | `#3a444f` (Deep Fjord Ink)    | `#a9b9c8` (Fjord Fog Ink)   | AA+ slate tags & links (> 7.5:1)            |
| `--nrd-sage`          | `#546b5c` (Nordic Sage)       | `#7a9985` (Pine Moss)       | Botanical status, ritual completion         |
| `--nrd-sage-text`     | `#3b5143` (Deep Pine Ink)     | `#a3c0ad` (Pale Moss Ink)   | AA+ sage labels & indicators (> 7.2:1)      |
| `--nrd-clay`          | `#8c6249` (Raw Clay)          | `#ba8b6f` (Kiln Clay)       | Ceramic highlights & seasonal index ticks   |
| `--nrd-clay-text`     | `#704a34` (Fired Clay Ink)    | `#d8af96` (Warm Terracotta) | AA+ clay chapter tags (> 6.8:1)             |
| `--nrd-error-text`    | `#852f23` (Iron Oxide Red)    | `#eba094` (Soft Rust)       | Accessible form validation alerts           |

---

## 3. Typography Stack: Editorial Serif × Quiet Humanist Sans

- **Display & Pull-Quote Serif (`--nrd-font-serif`)**: `"Cormorant Garamond", Georgia, "Times New Roman", "PingFang SC", "Noto Sans SC", serif` — used generously at `28px–56px` with regular (`400`) and medium (`500`) weights rather than heavy bolding, preserving the poise of printed Nordic quarterlies.
- **Interface & Long-Form Body (`--nrd-font-ui`)**: `"DM Sans", "Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — comfortable `14px–16px` line height (`1.7–1.85`) for calm bilingual reading.
- **Archival Index Monospace (`--nrd-font-mono`)**: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace` with `tabular-nums` — reserved for uppercase wide-tracked (`0.16em`) issue numbers (`NO. 14`), dimensions (`Ø 180mm`), and breathing/steeping ritual clocks.

---

## 4. `1.35px` Drafting Iconography & Minimalist Ceramic Plates

- **Calibrated Icon Wrapper (`NrdIcon`)**: Wraps `lucide-react` at a quiet `1.35px` baseline stroke (`1.45px` at `14px`, `1.35px` at `16px–18px`, `1.25px` at `22px`) so interface glyphs feel drawn with a fine drafting pen.
- **Clean-Room Editorial Plates (`NrdEditorialPlate`)**: Four minimalist architectural & homeware vector compositions (_Stoneware Vessel_, _Birch Window Light_, _Fjord Horizon_, _Linen Loom_) built purely from CSS tokens and subtle geometric light planes — automatically adapting between Warm Oat Linen and Smoked Birch.

---

## 5. Unhurried Daylight Motion & Anti-Slop Redlines

| Token                 | Value                                  | Purpose                                                 |
| :-------------------- | :------------------------------------- | :------------------------------------------------------ |
| `--nrd-dur-hairline`  | `180ms cubic-bezier(0.22, 1, 0.36, 1)` | Hairline border & subtle ink tint shifts                |
| `--nrd-dur-toggle`    | `280ms cubic-bezier(0.22, 1, 0.36, 1)` | Ritual checkbox switches & tab underlines               |
| `--nrd-dur-settle`    | `480ms cubic-bezier(0.22, 1, 0.36, 1)` | Lookbook detail panels & canvas theme transitions       |
| `--nrd-dur-editorial` | `700ms cubic-bezier(0.22, 1, 0.36, 1)` | Editorial plate fade-and-settle (`translateY(8px → 0)`) |

- **Anti-Slop Redlines**: Never crowd layouts with dense SaaS metric pills, never use vibrant neon accents or pure `#000000`/`#ffffff` harsh contrast, never apply elastic bounce animations, and always place `min-w-0` on grid/flex containers so `390px` viewports hold spacious vertical balance with zero horizontal overflow.
