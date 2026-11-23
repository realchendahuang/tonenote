# DESIGN.md — Art Nouveau · Atelier Floréal (`art-nouveau`)

> Clean-room Belle Époque visual design system inspired by **1890s Parisian stone lithograph posters (Alphonse Mucha), Viennese Secession botanical ornament, and Hector Guimard wrought-iron conservatory architecture** — engineered for bilingual (`zh` / `en`) exhibition galleries, lithograph archives, interactive print presses, and collector salons.

---

## 1. Aesthetic Doctrine: The Organic Whiplash Curve vs. Art Deco Geometry

Art Nouveau (_Style Nouveau_, _Jugendstil_, _Secessionsstil_) rejects industrial rigidity in favor of **nature's continuous structural energy**. Every card, arch, divider, and emblem in this pack obeys the **Whiplash Curve (_coup de fouet_)** — an asymmetric, tapering botanical S-curve drawn from iris stems, curling tendrils, and cast-iron glasshouse ribs.

### How Art Nouveau Stays Unmistakably Distinct from Art Deco

| Dimension             | Art Nouveau (`art-nouveau`)                                                                                                                                 | Art Deco (Banned Here)                                                     |
| :-------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------- |
| **Line & Structure**  | Flowing cubic Bezier S-curves, asymmetrical botanical tendrils, circular Mucha halo arches (`--nvu-radius-arch`)                                            | 90° stepped ziggurats, straight sunburst rays, rigid parallel chevrons     |
| **Surface Material**  | Warm Ivory Parchment (`#f7f1e3`) and Aged Vellum (`#ede3cc`) with subtle rag-paper fibers (`--nvu-paper-fiber`) and soft vignette (`--nvu-vignette`)        | High-gloss obsidian lacquer, hard chrome mirrors, razor-sharp `0px` bevels |
| **Color Temperament** | Muted, mineral, sunlit pigments: Botanical Sage (`#4a6b53`), Antique Ochre Gold (`#b88b32`), Venetian Terracotta (`#a64636`), Peacock Verdigris (`#355d63`) | High-contrast jet black paired with electric metallic yellow-gold          |
| **Typography**        | Lyrical, flared calligraphic serif (`Cormorant Garamond`) paired with carved Roman caps (`Cinzel`)                                                          | Condensed geometric sans-serifs and stepped inline display lettering       |

### Non-Negotiable Botanical Laws

1. **Curved Whiplash Arches & Corner Tendrils**: Major focal panels (`NvuWhiplashFrame`) crown their layout with a hand-crafted SVG organic arch canopy and four mirrored botanical corner scrolls, surrounded by a double-ruled lithograph mat border (`.nvu-botanical-border`).
2. **Pure-CSS Rag Parchment & Midnight Conservatory**: Canvas warmth comes from layered CSS radial paper fibers and subtle edge vignetting inside `.nvu-root` — zero external bitmap textures, zero heavy blur filters.
3. **Color-Separation Lithograph Integrity**: Spot illustrations (`NvuLithoSpecimen`) decompose cleanly into authentic stone-lithography passes (sepia keyline, sage ground, antique ochre halo, terracotta petals, and optional 24K gold-leaf starlets), turning color separation itself into a tactile interactive medium.

---

## 2. Dual-Mode Color Architecture & Verified WCAG AA Contrast

Both **Warm Ivory Parchment (`:root`, default)** and **Deep Midnight Botanical (`.dark`)** strictly separate _decorative pigment tokens_ (`--nvu-sage`, `--nvu-ochre`, `--nvu-terracotta`) from _AA-calibrated text tokens_ (`--nvu-sage-text`, `--nvu-ochre-text`, `--nvu-terracotta-text`) and _solid fill/ink pairs_. Every readable text pairing exceeds **WCAG AA >= 4.5:1** (minimum verified ratio **5.21:1** across all surface tiers).

| Token                                           | `:root` (Ivory Parchment) | `.dark` (Midnight Botanical) | Verified AA Contrast & Role                                                   |
| :---------------------------------------------- | :------------------------ | :--------------------------- | :---------------------------------------------------------------------------- |
| `--nvu-bg`                                      | `#f7f1e3`                 | `#161a17`                    | Primary rag parchment / midnight conservatory canvas                          |
| `--nvu-bg-surface`                              | `#ede3cc`                 | `#202721`                    | Aged vellum cards, filter bars, lithograph mats                               |
| `--nvu-bg-elevated`                             | `#fbf7ee`                 | `#283129`                    | Elevated arch frames, form cards, inspector drawers                           |
| `--nvu-bg-recessed`                             | `#e3d5b7`                 | `#111512`                    | Recessed switch tracks & pressed herbarium trays                              |
| `--nvu-ink`                                     | `#231d16`                 | `#f3ecdc`                    | **14.81:1** light / **11.43:1** dark elevated — headlines & primary ink       |
| `--nvu-ink-secondary`                           | `#473d31`                 | `#d2c8b4`                    | **8.31:1** light surface / **8.11:1** dark elevated — body notes              |
| `--nvu-ink-muted`                               | `#5f5243`                 | `#aea48e`                    | **5.93:1** light surface (**5.21:1** recessed) / **5.44:1** dark elevated     |
| `--nvu-sage-text`                               | `#2d4c36`                 | `#94c4a0`                    | **7.49:1** light surface / **6.83:1** dark elevated — botanical labels        |
| `--nvu-sage-fill` / `--nvu-on-sage`             | `#4a6b53` / `#fbf7ee`     | `#7aa887` / `#131814`        | **5.58:1** light / **6.66:1** dark — primary CTA buttons & active tabs        |
| `--nvu-ochre-text`                              | `#704d0b`                 | `#e3bc68`                    | **5.97:1** light surface / **7.47:1** dark elevated — gilded metadata         |
| `--nvu-ochre-fill` / `--nvu-on-ochre`           | `#b88b32` / `#1d1710`     | `#d4a94e` / `#161a17`        | **5.73:1** light / **8.03:1** dark — gilded seal buttons                      |
| `--nvu-terracotta-text`                         | `#8a2f21`                 | `#ed9482`                    | **6.56:1** light surface / **5.87:1** dark elevated — alerts & proofing tags  |
| `--nvu-terracotta-fill` / `--nvu-on-terracotta` | `#a64636` / `#fbf7ee`     | `#e07d6a` / `#161a17`        | **5.53:1** light / **6.12:1** dark — wax-seal actions                         |
| `--nvu-peacock-text`                            | `#224a50`                 | `#8bc6cc`                    | **7.61:1** light surface / **7.07:1** dark elevated — secondary pigment notes |

---

## 3. Typography Stack: Belle Époque Calligraphic Serif × Warm Editorial Sans

Fonts load exclusively through Google Fonts URLs declared in `brand.json` (zero binary font files, zero CSS imports inside `tokens.css`).

- **Display Calligraphic Serif (`--nvu-font-display`)**: `"Cormorant Garamond", "Cinzel", "PingFang SC", "Noto Sans SC", Georgia, serif` — high-contrast lyrical strokes and graceful italics bring 1898 exhibition poster titles to life.
- **Engraved Poster Capitals (`--nvu-font-engraved`)**: `"Cinzel", "Cormorant Garamond", Georgia, serif` with `0.14em` uppercase tracking (`.nvu-engraved`) — reserved for archway eyebrows, Roman numerals, and atelier seals.
- **Editorial UI Sans (`--nvu-font-ui`)**: `"Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — humane, open counters that preserve bilingual readability inside archive tables, drawer notes, and patron forms.
- **Archival Edition Mono (`--nvu-font-mono`)**: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace` with `tabular-nums` — aligns edition fractions (`14/60`), catalog IDs (`FLR-1898-01`), stone counts, and paper gsm weights.

---

## 4. `1.45px` Copperplate Iconography & Organic Botanical Plates

- **Calibrated Stroke Weight (`--nvu-icon-stroke: 1.45`)**: `<NvuIcon>` wraps `lucide-react` icons at `1.55px` (`14px` xs), `1.45px` (`16px–18px` sm/md), and `1.35px` (`22px` lg) — visually matching hand-engraved copperplate nibs and delicate wrought-iron vine profiles.
- **Four Clean-Room Botanical Lithograph Plates (`NvuLithoSpecimen`)**: _Iris of Dawn_, _Haloed Lily_, _Twilight Wisteria_, and _Autumn Poppy_, combinable with three organic frame styles (_Mucha Halo Arch_, _Guimard Ironwork Arch_, _Secession Vine Cartouche_) and five independent color-separation ink switches.

---

## 5. Unfurling Botanical Motion & Anti-Slop Redlines

| Token                 | Value                            | Purpose                                                                |
| :-------------------- | :------------------------------- | :--------------------------------------------------------------------- |
| `--nvu-dur-fast`      | `180ms`                          | Tendril hover color shifts, tab glides, toggle transitions             |
| `--nvu-dur-base`      | `320ms`                          | Theme switches, specimen card focus lifts, drawer reveal               |
| `--nvu-dur-bloom`     | `520ms`                          | Lithograph sheet entrance (`nvu-vine-unfurl`, `translateY(10px -> 0)`) |
| `--nvu-ease-whiplash` | `cubic-bezier(0.22, 1, 0.36, 1)` | Graceful S-curve deceleration without elastic bounce                   |

### Anti-Slop Redlines

1. **Zero Art Deco Confusion**: Never introduce hard `0px` chamfered corners, geometric chevron borders, or stepped ziggurat headers — Art Nouveau is fundamentally curved, organic, and botanical.
2. **Zero Low-Contrast Gold Text**: Decorative gold (`--nvu-ochre`, `#b88b32`) must never be used for body or label copy on ivory parchment; always use `--nvu-ochre-text` (`#704d0b` light / `#e3bc68` dark).
3. **Zero Neon Glassmorphism**: Shadows stay warm and sepia-tinted (`--nvu-shadow-card`); never add cyan/magenta glows or translucent neon blurs.
4. **390px Mobile Safety**: Every grid and flex item declares `min-w-0`, root views declare `overflow-x-hidden`, and decorative SVG arches scale responsively via `viewBox` so narrow viewports never clip or scroll horizontally.
