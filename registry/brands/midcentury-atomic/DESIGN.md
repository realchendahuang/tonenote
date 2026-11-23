# DESIGN.md — Midcentury Atomic (`midcentury-atomic`)

> Clean-room postwar modernist visual system rooted in **1950s–1960s Midcentury Modernism & the Atomic Age: Saul Bass's cut-paper film title cards, Palm Springs desert pavilion architecture, George Nelson starburst clocks, and warm teak hi-fi vinyl sleeves** — engineered for bilingual (`zh` / `en`) design studios, retro-modern galleries, music archives, and optimistic creative tools.

---

## 1. Philosophy & Visual Thesis: Warm Organic-Geometric Optimism

Midcentury Atomic occupies the sunlit bridge between **1920s Art Deco** (metallic luxury, mirrored chrome, stepped ziggurats) and **1980s Memphis Pop** (electric neon magenta, loud terrazzo squiggles, postmodern irony). Grounded in postwar California architecture and kinetic film titles (1950–1965), this movement marries **honest natural materials** (warm teak walnut, sunlit desert stucco, avocado wool) with **space-age geometric wit** (eight-point atomic starbursts, sweeping kidney boomerangs, breeze-block diamond screens, and hand-cut paper silhouettes).

### Bridging the Era Gap: Art Deco vs. Midcentury Atomic vs. Memphis Pop

| Dimension             | Art Deco (1920s)                                           | Midcentury Atomic (`midcentury-atomic`, 1950s–60s)                                                                                                                                       | Memphis Pop (1980s)                                            |
| :-------------------- | :--------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------- |
| **Core Shapes**       | Symmetrical stepped ziggurats, sunburst fans, razor bevels | **Asymmetric boomerangs, 8-point atomic starbursts, kidney pills, breeze-block diamonds**                                                                                                | Chaotic zigzags, thick squiggles, pastel confetti triangles    |
| **Color Temperament** | Glossy black obsidian + champagne gold metallic            | **Warm earthy-optimistic**: Palm Springs stucco (`#f6efe2`), teak walnut (`#2b1d14`), burnt tangerine (`#d4521e`), avocado olive (`#5c7328`), turquoise (`#16838c`), mustard (`#e3a829`) | Clashing electric cyan, hot pink, lemon yellow, black speckles |
| **Material Mood**     | Polished lacquer, brass inlay, marbled jazz halls          | **Matte cut-paper collage, oiled walnut grain, sunlit desert breeze blocks, vinyl sleeves**                                                                                              | Laminate Formica plastic, neon arcade acrylic                  |
| **Typography Voice**  | Condensed carved capitals & Art Deco inline display        | **Playful organic-geometric sans (`Bricolage Grotesque` + `Syne`) with cheeky uneven counters**                                                                                          | Loud chunky pop stickers and tilted display slabs              |

### Non-Negotiable Atomic Modern Laws

1. **Five-Hue Desert & Hi-Fi Harmony**: Anchor 75% of every view in sunlit stucco (`--mca-bg`, `--mca-bg-elevated`) or smoked walnut (`--mca-bg` in `.dark`), deploying burnt tangerine, avocado olive, turquoise, and mustard as crisp cut-paper focal accents framed in `2px` walnut borders (`--mca-border`).
2. **Cut-Paper Silhouettes & Breeze-Block Texture**: Pair crisp `6px` cut-paper cards (`--mca-radius-cut`) with organic kidney pills (`--mca-radius-kidney: 18px` / `--mca-radius-pill: 9999px`), subtle `32px` architectural breeze-block diamond grids (`.mca-breeze-grid`), and warm zero-blur offset edges (`--mca-shadow-cut`).
3. **Playful Geometric Iconography & SVG Plates**: Spot artworks (`McaAtomicMotif`) evoke Saul Bass title frames and Palm Springs desert pavilions using clean-room SVGs — starbursts, boomerang arcs, tapered legs, and atomic orbits — with zero copyrighted film stills or furniture trademarks.
4. **Buoyant Optimistic Motion**: Transitions carry a subtle `1.15` optimistic jazz-swing curve (`--mca-ease-atomic`) that feels lively and tactile without ever descending into sluggish rubber bounce.

---

## 2. Color & Surface Hierarchy (Dual-Polarity Token Table)

Both **Sunlit Palm Springs Stucco (`:root`, default Light Mode)** and **Teak Walnut Hi-Fi Lounge (`.dark`)** preserve warm midcentury tonal unity while calibrating every text, badge, and fill token to exceed **WCAG 2.1 AA (`>= 4.5:1`)**.

| Token                  | `:root` (Sunlit Palm Springs Stucco) | `.dark` (Teak Walnut Hi-Fi Lounge) | Architectural & Semantic Role                                |
| :--------------------- | :----------------------------------- | :--------------------------------- | :----------------------------------------------------------- |
| `--mca-bg`             | `#f6efe2` (Palm Springs Stucco)      | `#1a1410` (Walnut Espresso)        | Primary desert stucco / hi-fi lounge canvas (`.mca-root`)    |
| `--mca-bg-surface`     | `#ebe0cb` (Linen Breeze)             | `#241c16` (Smoked Teak)            | Secondary trays, filter bars, and liner-note rails           |
| `--mca-bg-elevated`    | `#fcf8f0` (Sunlit Card)              | `#2e241c` (Louvered Panel)         | Cut-paper cards, form containers, and sleeve inspectors      |
| `--mca-bg-well`        | `#dfd1b8` (Sandstone Well)           | `#130e0b` (Deep Vinyl Well)        | Switch tracks and recessed slot containers                   |
| `--mca-ink`            | `#2b1d14` (Warm Teak Walnut)         | `#f6efe2` (Stucco Cream)           | Display headlines, card titles, and primary numerals         |
| `--mca-ink-secondary`  | `#4a372a` (Oiled Walnut)             | `#d8cbb8` (Sand Linen)             | Editorial copy, furniture descriptions, and table cells      |
| `--mca-ink-muted`      | `#624e3e` (Aged Driftwood)           | `#b3a28c` (Toasted Sand)           | Pressing codes, catalog dates, and dimensional specs         |
| `--mca-on-ink`         | `#f6efe2`                            | `#1a1410`                          | Foreground ink inside solid `--mca-ink` headers              |
| `--mca-border`         | `#3c2619`                            | `#d4bfa2`                          | `2px` (`--mca-border-width`) walnut/sand frame stroke        |
| `--mca-border-subtle`  | `#cbb99e`                            | `#4c3d30`                          | Interior hairline dividers inside specification tables       |
| `--mca-tangerine`      | `#d4521e` (Burnt Tangerine)          | `#f27a4b` (Coral Tangerine)        | Decorative starburst tips, cutouts, and validation borders   |
| `--mca-tangerine-fill` | `#b84214`                            | `#e66a38`                          | AA-calibrated primary CTA button & badge fill                |
| `--mca-tangerine-text` | `#9e360e`                            | `#ff956b`                          | AA-calibrated tangerine eyebrows & validation errors         |
| `--mca-on-tangerine`   | `#fcf8f0`                            | `#1a1410`                          | Foreground ink strictly paired with `--mca-tangerine-fill`   |
| `--mca-tangerine-soft` | `rgba(212, 82, 30, 0.13)`            | `rgba(242, 122, 75, 0.2)`          | Soft tangerine wash for highlighted cards & notices          |
| `--mca-avocado`        | `#5c7328` (Avocado Olive)            | `#9cc24c` (Bright Avocado)         | Midcentury botanical & upholstery decorative tone            |
| `--mca-avocado-fill`   | `#465c19`                            | `#92b545`                          | AA-calibrated avocado button & status fill                   |
| `--mca-avocado-text`   | `#3f5316`                            | `#b3d665`                          | AA-calibrated avocado metadata tags & positive labels        |
| `--mca-on-avocado`     | `#fcf8f0`                            | `#1a1410`                          | Foreground ink paired with `--mca-avocado-fill`              |
| `--mca-turquoise`      | `#16838c` (Atomic Turquoise)         | `#3fc3cf` (Poolside Cyan)          | Signature Palm Springs boomerang accent & focus ring         |
| `--mca-turquoise-fill` | `#0f6a73`                            | `#3ab8c4`                          | AA-calibrated turquoise CTA & active switch fill             |
| `--mca-turquoise-text` | `#0d5e66`                            | `#5fd6e0`                          | AA-calibrated turquoise links, kickers, and badges           |
| `--mca-on-turquoise`   | `#fcf8f0`                            | `#141c1d`                          | Foreground ink paired with `--mca-turquoise-fill`            |
| `--mca-mustard`        | `#e3a829` (Sunburst Mustard)         | `#e3a829` (Sunburst Mustard)       | Starburst clock rays and warm highlight cutouts              |
| `--mca-mustard-fill`   | `#e3a829`                            | `#e3a829`                          | High-contrast mustard stamp fill paired with dark ink        |
| `--mca-mustard-text`   | `#734e00`                            | `#f5c758`                          | AA-calibrated mustard metadata on light/dark surfaces        |
| `--mca-on-mustard`     | `#241810`                            | `#1a1410`                          | Mandatory dark walnut ink inside `--mca-mustard-fill`        |
| `--mca-walnut-fill`    | `#3c2619`                            | `#f6efe2`                          | High-contrast lounge anchor button (`--mca-on-walnut`)       |
| `--mca-shadow-cut`     | `4px 4px 0 #3c2619`                  | `4px 4px 0 #0d0907`                | Warm cut-paper zero-blur offset shadow (`.mca-cutout-frame`) |

---

## 3. Typography & CJK Discipline

Midcentury graphic design celebrated expressive, slightly playful geometric letterforms — think 1958 movie title cards and Blue Note jazz sleeves — paired with calm, ultra-legible technical liner notes. Simplified Chinese resolves cleanly into modern geometric sans (`PingFang SC` / `Noto Sans SC`) so bilingual screens stay fresh and airy.

| Role                    | Token / Class                         | Scale & Leading           | Weight & Tracking                  | Usage                                                   |
| :---------------------- | :------------------------------------ | :------------------------ | :--------------------------------- | :------------------------------------------------------ |
| **Atomic Display**      | `--mca-font-display` (`.mca-display`) | `30px–50px` / `1.02–1.08` | `700–800`, `-0.02em`               | Hero titles, film title-card mastheads, lounge headings |
| **Wide Flare Accent**   | `--mca-font-flare` (`.mca-flare`)     | `16px–24px` / `1.15`      | `700–800`, `0.02em`, `UPPERCASE`   | Starburst badges, LP sleeve headers, section markers    |
| **Midcentury UI Sans**  | `--mca-font-ui`                       | `13px–15px` / `1.58–1.65` | `400–600`, `0`                     | Bilingual studio descriptions, forms, catalog details   |
| **Catalog & Spec Mono** | `--mca-font-mono` (`.mca-mono`)       | `10px–13px` / `1.4`       | `400–600`, `0.1em`, `tabular-nums` | Pressing IDs (`SP59-LP04`), dimensions, years           |

### Exact Font Stacks (`tokens.css`)

- `--mca-font-display`: `"Bricolage Grotesque", "Syne", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--mca-font-flare`: `"Syne", "Bricolage Grotesque", "PingFang SC", "Noto Sans SC", sans-serif`
- `--mca-font-ui`: `"Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--mca-font-mono`: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace`
- All web fonts load via Google Fonts (`display=swap`) listed in `brand.json`, with zero CSS `@import` statements and zero binary font assets.

---

## 4. Layout Rhythm, Geometry & 390px Mobile Safety

1. **Organic-Geometric Corner Triad**:
   - Cut-paper cards, form inputs, and liner panels use `--mca-radius-cut` (`6px`).
   - Accent badges, kidney callout pills, and switch channels use `--mca-radius-kidney` (`18px`) or `--mca-radius-pill` (`9999px`).
   - Never mix rigid `0px` brutalist slabs across the whole screen — that crisp `6px` + `9999px` pairing is what gives Midcentury Atomic its warm, handcrafted charm.
2. **Architectural Breeze-Block Rhythm (`.mca-breeze-grid`)**: A subtle `32px × 32px` 45° diamond lattice echoes iconic Palm Springs concrete screen walls without competing with body text contrast.
3. **Asymmetric Lounge Compositions**: Structure hero and workspace views around `7 / 5` splits pairing expressive title typography on the left with a sculptural SVG motif stage (`McaAtomicMotif`) on the right.
4. **390px & 540px Mobile Safety**:
   - Root wrappers always enforce `<div className="mca-root min-h-full w-full overflow-x-hidden">`.
   - Every grid/flex child carries `min-w-0`, and multi-column archive tables wrap inside `overflow-x-auto` containers (`min-w-[540px]`) so narrow phones scroll cleanly within the table frame.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **`McaCutoutCard`**: Framed `2px` `--mca-border` card with `6px` corners (`--mca-radius-cut`), `--mca-shadow-cut` offset edge, and an optional color-coded midcentury header bar (`tangerine`, `avocado`, `turquoise`, `mustard`, or `walnut`).
- **`McaButton`**: Sculpted `6px` or pill-shaped action button across `tangerine`, `turquoise`, `avocado`, `mustard`, `walnut`, and `surface` variants with snappy `--mca-shadow-pop` press detent.
- **`McaInput`**: `2px` walnut-framed input switching to `--mca-turquoise` on focus and `--mca-tangerine` on error with accessible `aria-invalid` and `role="alert"`.
- **`McaBadge`**: Kidney-pill tag (`--mca-radius-pill`) with four-dot starburst indicator and AA-verified color pairs.
- **`McaTabs` & `McaSwitch`**: Rounded-pill tab tracks and kidney-bean toggle switches with warm turquoise/mustard thumb travel.
- **`McaLoader`**: Pill-shaped atomic orbit bar (`.mca-orbit-pulse`) that shuts off motion cleanly under `prefers-reduced-motion`.
- **`McaIcon` & `McaAtomicMotif`**: Warm `1.85px` (`--mca-icon-stroke`) `lucide-react` icons paired with six clean-room Midcentury SVG plates (`starburst-clock`, `boomerang-lounge`, `breeze-block`, `atomic-orbit`, `bass-cutout`, `desert-pavilion`).

### Seven-State Interaction Matrix

| Component       | Default                                          | Hover                      | Active / Focus-Visible                                                      | Disabled / Loading / Error                                                     |
| :-------------- | :----------------------------------------------- | :------------------------- | :-------------------------------------------------------------------------- | :----------------------------------------------------------------------------- |
| **`McaButton`** | `2px` `--mca-border`, `--mca-shadow-cut`         | Gentle `-1px` buoyant lift | Snaps to `--mca-shadow-pop`; `2px` `--mca-turquoise` outline (`2px` offset) | `disabled`: `opacity: 0.45`; `loading`: `aria-busy="true"` + inline atomic orb |
| **`McaInput`**  | `--mca-bg-elevated`, `2px` `--mca-border`        | Border warms               | Focus ring `2px solid var(--mca-turquoise)`                                 | `error`: `--mca-tangerine` border + `role="alert"` in `--mca-tangerine-text`   |
| **`McaSwitch`** | `--mca-bg-well` pill track, `2px` `--mca-border` | Track highlights           | Active fill `--mca-turquoise-fill`, sunlit thumb glides right               | `disabled`: `opacity: 0.45`                                                    |
| **`McaTabs`**   | `--mca-bg-surface` tray, `2px` `--mca-border`    | Subtle tint                | Active pill fills `--mca-walnut-fill` or `--mca-turquoise-fill`             | Focus outline `2px solid var(--mca-turquoise)`                                 |

### Buoyant Atomic Motion (`--mca-ease-atomic`)

| Token              | Value                                            | Purpose                                                     |
| :----------------- | :----------------------------------------------- | :---------------------------------------------------------- |
| `--mca-dur-pop`    | `150ms` with `cubic-bezier(0.22, 1.15, 0.36, 1)` | Button detent pop and badge state shift (`.mca-transition`) |
| `--mca-dur-glide`  | `260ms` with `cubic-bezier(0.22, 1.15, 0.36, 1)` | Switch thumb travel and palette card swaps                  |
| `--mca-dur-reveal` | `420ms` with `cubic-bezier(0.22, 1.15, 0.36, 1)` | Cutout panel entrance (`.mca-cutout-pop`)                   |

All animations and transitions collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every readable foreground/background pairing in both **Sunlit Palm Springs Stucco (`:root`)** and **Teak Walnut Hi-Fi Lounge (`.dark`)** exceeds **WCAG 2.1 AA (`>= 4.5:1`)** across all surface tiers:

- **Teak Walnut & Cream Ink**:
  - Light (`:root`): `--mca-ink` (`#2b1d14`) on `--mca-bg` (`#f6efe2`) = **`14.12:1`** (AAA); `--mca-ink-muted` (`#624e3e`) on `--mca-bg-surface` (`#ebe0cb`) = **`5.82:1`** (AA+).
  - Dark (`.dark`): `--mca-ink` (`#f6efe2`) on `--mca-bg` (`#1a1410`) = **`15.95:1`** (AAA); `--mca-ink-muted` (`#b3a28c`) on `--mca-bg-elevated` (`#2e241c`) = **`6.11:1`** (AA+).
- **Five-Hue CTA & Label Verification**:
  - Burnt Tangerine: `--mca-on-tangerine` on `--mca-tangerine-fill` = **`5.18:1`** Light / **`5.63:1`** Dark; `--mca-tangerine-text` = **`5.37:1`** on Light surface / **`6.90:1`** on Dark elevated.
  - Avocado Olive: `--mca-on-avocado` on `--mca-avocado-fill` = **`7.07:1`** Light / **`7.74:1`** Dark; `--mca-avocado-text` = **`6.73:1`** Light / **`9.21:1`** Dark.
  - Atomic Turquoise: `--mca-on-turquoise` on `--mca-turquoise-fill` = **`5.95:1`** Light / **`7.28:1`** Dark; `--mca-turquoise-text` = **`6.03:1`** Light / **`8.79:1`** Dark.
  - Sunburst Mustard: `--mca-on-mustard` on `--mca-mustard-fill` = **`8.16:1`** Light / **`8.60:1`** Dark; `--mca-mustard-text` = **`5.50:1`** Light / **`9.48:1`** Dark.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** confuse Midcentury Atomic with 1980s Memphis Pop — ban electric neon pink, hot cyan glows, confetti squiggles, and stark white-and-black plastic terrazzo.
2. **DO NOT** confuse Midcentury Atomic with 1920s Art Deco — ban metallic gold gradients, glossy black mirror chrome, and rigid symmetrical ziggurat corners.
3. **DO NOT** apply raw sunburst mustard (`#e3a829`) or bright tangerine (`#d4521e`) as small Light-mode text on cream stucco; always select `--mca-mustard-text` (`#734e00`) and `--mca-tangerine-text` (`#9e360e`).
4. **DO NOT** use heavy blurred shadows (`shadow-xl`) or frosted glassmorphism (`backdrop-blur`) — all cut-paper cards stay crisp and matte with `--mca-shadow-cut`.
5. **DO NOT** hardcode raw hex color literals inside interactive TSX scenes; route every surface, border, and pigment through `--mca-*` tokens.
6. **DO NOT** omit `min-w-0` on grid columns or `overflow-x-auto` on archive specification tables; `390px` viewports must remain completely overflow-free.
7. **DO NOT** reproduce copyrighted Saul Bass movie posters or trademarked furniture brands — build all visuals cleanly under the fictional _Solstice Palm Studio 59_.
