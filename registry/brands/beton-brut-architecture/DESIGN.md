# DESIGN.md — Béton Brut Architecture (`beton-brut-architecture`)

> Clean-room architectural design system rooted in **postwar Béton Brut concrete modernism (1950s–1970s): Le Corbusier's board-formed _Unité d'Habitation_, Tadao Ando's serene concrete-and-daylight sanctuaries, and London's Barbican Estate** — engineered for bilingual (`zh` / `en`) architecture museums, structural monographs, daylight simulation studios, and austere editorial workspaces.

---

## 1. Philosophy & Visual Thesis: Raw Concrete, Carvings of Light & Museum Restraint

The French phrase _béton brut_ ("raw concrete") gave Brutalist architecture its name — not from cruelty, but from **honesty of poured material**. Left bare after timber formwork is stripped away, every concrete plane preserves the quiet horizontal rhythm of pine boards, recessed circular tie-rod cones, and razor-sharp cast seams. Rather than decorating surfaces with bright paint, Béton Brut turns **natural sunlight and deep shadow coffers** into its primary architectural ornament.

### Architectural Béton Brut vs. Web Pop Neo-Brutalism (Mandatory Contrast)

| Dimension              | Béton Brut Architecture (`beton-brut-architecture`)                                                                                                                                                                                      | Pop Neo-Brutalism (`neo-brutalism`, Forbidden Here)                    |
| :--------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------- |
| **Emotional Register** | **Museum-grade silence, sculptural gravity, monastic calm**                                                                                                                                                                              | Loud internet pop-art, playful comic sarcasm                           |
| **Color Philosophy**   | **Monolithic mineral strata**: poured limestone (`#e5e3dd`), formwork concrete (`#d7d4cc`), twilight basalt (`#141514`), accented sparingly by daylight ochre (`#d19a41`), Corbusier umber (`#873523`), and weathering steel (`#2f4a61`) | Acid neon yellow, bubblegum pink, bright cyan, pure `#ffffff`          |
| **Depth & Elevation**  | **Carved architectural recesses (`--btn-shadow-recess`)**, overhanging soffit shadows (`--btn-shadow-soffit`), and diagonal daylight shafts (`.btn-sun-shaft`)                                                                           | Hard flat `6px 6px 0 #000000` sticker drop shadows                     |
| **Stroke Hierarchy**   | Quiet `1px` cast-joint seams (`--btn-seam`) crowned by a single monumental `4px` structural cornice lintel (`--btn-lintel`)                                                                                                              | Heavy `3px–4px` black cartoon outlines wrapping every pill and sticker |

### Non-Negotiable Architectural Laws

1. **Tonal Concrete Stratification Over Color Noise**: Construct hierarchy primarily through four mineral concrete tiers — recessed well (`--btn-bg-recess`), raw wall (`--btn-bg`), formwork bay (`--btn-bg-surface`), and sunlit plinth (`--btn-bg-elevated`). Polychromy (ochre, burnt umber, weathering steel) occupies less than 15% of any screen.
2. **Board-Formed Grain & Tie-Rod Discipline (`.btn-board-formed`)**: Concrete walls display subtle horizontal pine-board shuttering seams and evenly spaced circular tie-rod cones (`--btn-tie-hole`) purely in CSS — understated enough that body copy remains effortless to read.
3. **Sculptural Daylight Shafts (`.btn-sun-shaft`)**: Dramatic diagonal shafts of warm sunlight slice across shadow surfaces, giving monolithic slabs spatial depth without neon glow or glassmorphism blur.
4. **Monumental Proportions & Negative Space**: Generous architectural margins, metric elevation callouts (`EL. +12.40M`, `MODULOR 2260MM`), and `0px` cast edges (`--btn-radius-cast`) evoke carved museum monographs.

---

## 2. Color & Surface Hierarchy (Dual-Polarity Token Table)

Both **Daylit Poured Limestone Concrete (`:root`, default Light Mode)** and **Monolithic Twilight Basalt Vault (`.dark`)** sustain calm mineral authority while keeping every text, metadata, and CTA pairing strictly above **WCAG 2.1 AA (`>= 4.5:1`)**.

| Token                 | `:root` (Daylit Limestone Concrete)                                            | `.dark` (Twilight Basalt Vault)                                          | Architectural Material & Role                                 |
| :-------------------- | :----------------------------------------------------------------------------- | :----------------------------------------------------------------------- | :------------------------------------------------------------ |
| `--btn-bg`            | `#e5e3dd` (Poured Limestone)                                                   | `#141514` (Twilight Basalt)                                              | Primary poured concrete wall canvas (`.btn-root`)             |
| `--btn-bg-surface`    | `#d7d4cc` (Cast Formwork)                                                      | `#1d1f1d` (Dark Formwork)                                                | Secondary gallery bays, filter bars, and spec trays           |
| `--btn-bg-elevated`   | `#f0eee9` (Sunlit Plinth)                                                      | `#262926` (Coffer Plinth)                                                | Elevated architectural slabs, cards, and active drawers       |
| `--btn-bg-recess`     | `#c9c5bc` (Shadow Coffer)                                                      | `#0d0e0d` (Deep Void Recess)                                             | Recessed concrete wells, switch channels, empty states        |
| `--btn-ink`           | `#1a1b19` (Graphite Ink)                                                       | `#eae8e2` (Limestone Chalk)                                              | Monumental elevation headings and primary typography          |
| `--btn-ink-secondary` | `#333531` (Cast Slate)                                                         | `#cbc8c0` (Muted Chalk)                                                  | Architectural essays, monograph notes, and table rows         |
| `--btn-ink-muted`     | `#51534d` (Weathered Ash)                                                      | `#a2a097` (Dry Mortar)                                                   | Metric elevations (`EL. +12.4M`), dates, and concrete mixes   |
| `--btn-on-ink`        | `#f0eee9`                                                                      | `#141514`                                                                | Inverse ink inside monolithic `--btn-ink` action slabs        |
| `--btn-seam`          | `#a9a499`                                                                      | `#383b38`                                                                | Quiet `1px` cast-formwork joint hairline                      |
| `--btn-seam-strong`   | `#575852`                                                                      | `#686b65`                                                                | Input outlines, datum dividers, and focused seams             |
| `--btn-lintel`        | `#1a1b19`                                                                      | `#eae8e2`                                                                | Heavy `4px` (`--btn-lintel-width`) structural top cornice bar |
| `--btn-ochre`         | `#d19a41` (Daylight Ochre)                                                     | `#d9a44c` (Warm Amber)                                                   | Architectural sunlight indicators and top lintel accent       |
| `--btn-ochre-fill`    | `#d19a41`                                                                      | `#d9a44c`                                                                | AA-verified warm daylight CTA & datum block fill              |
| `--btn-ochre-text`    | `#6b470c`                                                                      | `#e5b766`                                                                | AA-verified ochre elevation tags on concrete surfaces         |
| `--btn-on-ochre`      | `#1a1b19`                                                                      | `#141514`                                                                | Dark graphite ink strictly paired with `--btn-ochre-fill`     |
| `--btn-ochre-soft`    | `rgba(209, 154, 65, 0.18)`                                                     | `rgba(217, 164, 76, 0.18)`                                               | Subtle sunlit highlight wash for active study tiles           |
| `--btn-umber`         | `#873523` (Corbusier Umber)                                                    | `#d97a64` (Kiln Terracotta)                                              | Brick/terracotta architectural accent and error strokes       |
| `--btn-umber-fill`    | `#873523`                                                                      | `#d97a64`                                                                | AA-verified burnt umber primary button & seal fill            |
| `--btn-umber-text`    | `#7a2e1d`                                                                      | `#eb947f`                                                                | AA-verified burnt umber warnings and form validation text     |
| `--btn-on-umber`      | `#f5f2ec`                                                                      | `#141514`                                                                | Foreground ink paired strictly with `--btn-umber-fill`        |
| `--btn-steel`         | `#2f4a61` (Weathering Steel)                                                   | `#7ea9cf` (Oxidized Slate)                                               | Technical structural steel accent & `focus-visible` outline   |
| `--btn-steel-fill`    | `#2f4a61`                                                                      | `#7ea9cf`                                                                | AA-verified steel blue CTA and active switch fill             |
| `--btn-steel-text`    | `#2c465c`                                                                      | `#92b9db`                                                                | AA-verified technical indices and architectural links         |
| `--btn-on-steel`      | `#f2f4f5`                                                                      | `#141514`                                                                | Foreground ink strictly paired with `--btn-steel-fill`        |
| `--btn-shadow-soffit` | `0 12px 28px -16px rgba(26, 27, 25, 0.38), 0 2px 4px rgba(26, 27, 25, 0.12)`   | `0 16px 34px -14px rgba(0, 0, 0, 0.72), 0 2px 6px rgba(0, 0, 0, 0.45)`   | Architectural cantilever soffit depth                         |
| `--btn-shadow-recess` | `inset 0 3px 8px rgba(26, 27, 25, 0.16), inset 0 1px 0 rgba(26, 27, 25, 0.12)` | `inset 0 3px 10px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(0, 0, 0, 0.4)` | Deep cast-concrete coffer recess (`.btn-recess`)              |

---

## 3. Typography & CJK Discipline

Béton Brut typography draws from Barbican Estate cast-aluminum wayfinding and Swiss postwar architectural monographs. Condensed uppercase `Antonio` lends monumental vertical stature to building names and section markers, while `IBM Plex Sans` and `IBM Plex Mono` deliver cool, authoritative clarity alongside modern CJK sans-serifs (`PingFang SC` / `Noto Sans SC`).

| Role                      | Token / Class                         | Scale & Leading           | Weight & Tracking                   | Usage                                                          |
| :------------------------ | :------------------------------------ | :------------------------ | :---------------------------------- | :------------------------------------------------------------- |
| **Monumental Signage**    | `--btn-font-display` (`.btn-display`) | `30px–52px` / `0.98–1.06` | `600–700`, `0.03em`, `UPPERCASE`    | Gallery titles, elevation banners, building monographs         |
| **Architectural UI Sans** | `--btn-font-ui`                       | `13px–15px` / `1.6–1.7`   | `400–600`, `0`                      | Curatorial texts, material descriptions, researcher forms      |
| **Datum & Spec Mono**     | `--btn-font-mono` (`.btn-mono`)       | `10px–13px` / `1.4`       | `400–600`, `0.12em`, `tabular-nums` | Elevation markers (`EL. +12.40M`), Modulor grids, solar angles |

### Exact Font Stacks (`tokens.css`)

- `--btn-font-display`: `"Antonio", "IBM Plex Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--btn-font-ui`: `"IBM Plex Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--btn-font-mono`: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace`
- All web fonts load via `brand.json` Google Fonts URLs (`display=swap`); zero `@import` directives inside `tokens.css` and zero local binary font assets.

---

## 4. Layout Rhythm, Geometry & 390px Mobile Safety

1. **Monolithic Slab Architecture (`.btn-monolith-slab`)**: Major panels pair quiet `1px` `--btn-seam` side/bottom joints with a single bold `4px` `--btn-lintel` cornice bar along the top edge and zero border-radius (`--btn-radius-cast: 0px`).
2. **Deep Recessed Coffer Hierarchy (`.btn-recess`)**: Toggle channels, metric readouts, empty-state vaults, and solar study chambers sink _into_ the concrete plane via `--btn-shadow-recess`, contrasting physically against sunlit elevated plinths.
3. **Asymmetric Spatial Proportions**: Compose pages around `7 / 5` or `8 / 4` architectural proportions with generous interior breathing room (`20px–28px`), letting raw board-formed surfaces breathe around high-value elevation drawings (`BtnConcretePlate`).
4. **390px & 540px Mobile Safety**:
   - Every view wraps inside `<div className="btn-root min-h-full w-full overflow-x-hidden">`.
   - Every grid and flex item declares `min-w-0` so monumental uppercase titles and metric elevation tags wrap cleanly without clipping.
   - Structural specification ledgers wrap inside `overflow-x-auto` containers (`min-w-[540px]`) so narrow devices scroll the ledger smoothly inside its frame.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **`BtnMonolithSlab`**: Cast architectural card with `1px` `--btn-seam` borders, `4px` top cornice lintel (`monolith`, `ochre`, `umber`, `steel`, or `none`), optional `.btn-sun-shaft` daylight wash, and elevation tag (`EL. +12.40M`).
- **`BtnButton`**: Sharp `0px` architectural action block in `monolith`, `umber`, `steel`, `ochre`, and `concrete` variants with quiet `180ms` seam focus and zero cartoonish bounce.
- **`BtnInput`**: Recessed concrete-well input field (`--btn-shadow-recess` subtle top lip) switching border to `--btn-steel` on focus and `--btn-umber` on error with `aria-invalid="true"` and `role="alert"`.
- **`BtnBadge`**: Sharp `0px` museum wayfinding tag in muted mineral tints (`concrete`, `ochre`, `umber`, `steel`, `monolith`).
- **`BtnTabs` & `BtnSwitch`**: Understated cast-concrete tab beams with `3px` active lintel bars and recessed coffer toggle latches.
- **`BtnLoader`**: Slow `1800ms` diagonal daylight beam sweeping through a recessed concrete slot (`.btn-light-sweep`).
- **`BtnIcon` & `BtnConcretePlate`**: Precise `1.55px` (`--btn-icon-stroke`) architectural drafting icons paired with six clean-room concrete-and-daylight SVG studies (`light-cross-wall`, `board-form-facade`, `cantilever-tower`, `coffer-vault`, `sun-shaft-atrium`, `modulor-section`).

### Seven-State Interaction Matrix

| Component       | Default                                                             | Hover                       | Active / Focus-Visible                                                 | Disabled / Loading / Error                                                      |
| :-------------- | :------------------------------------------------------------------ | :-------------------------- | :--------------------------------------------------------------------- | :------------------------------------------------------------------------------ |
| **`BtnButton`** | `1px` `--btn-seam-strong`, `0px` cast edge                          | Quiet tonal shift (`180ms`) | Subtle inset press; `2px` `--btn-steel` outline (`2px` offset)         | `disabled`: `opacity: 0.45`; `loading`: `aria-busy="true"` + inline light sweep |
| **`BtnInput`**  | `--btn-bg-elevated`, `1px` `--btn-seam-strong`, subtle inset shadow | Seam darkens                | Focus outline `2px solid var(--btn-steel)`                             | `error`: `--btn-umber` border + `role="alert"` in `--btn-umber-text`            |
| **`BtnSwitch`** | `.btn-recess` coffer channel, `1px` `--btn-seam-strong`             | Seam crisp                  | Active channel `--btn-steel-fill`, stone thumb slides calmly (`320ms`) | `disabled`: `opacity: 0.45`, `cursor-not-allowed`                               |
| **`BtnTabs`**   | `--btn-bg-surface`, `1px` cast seam                                 | Surface warms to elevated   | Active tab crowns with `3px` top lintel & `--btn-bg-elevated` plinth   | Focus outline `2px solid var(--btn-steel)`                                      |

### Monolithic Stone & Daylight Motion (`--btn-ease-monolith`)

| Token            | Value                                           | Purpose                                                        |
| :--------------- | :---------------------------------------------- | :------------------------------------------------------------- |
| `--btn-dur-seam` | `180ms` with `cubic-bezier(0.25, 0.1, 0.25, 1)` | Seam border and button tonal transitions (`.btn-transition`)   |
| `--btn-dur-slab` | `320ms` with `cubic-bezier(0.25, 0.1, 0.25, 1)` | Recessed switch slide and elevation tab transition             |
| `--btn-dur-sun`  | `540ms` with `cubic-bezier(0.25, 0.1, 0.25, 1)` | Calm slab emergence (`.btn-slab-emerge`) & solar azimuth shift |

All animations and transitions reduce to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background pairing in both **Daylit Poured Limestone Concrete (`:root`)** and **Monolithic Twilight Basalt Vault (`.dark`)** exceeds **WCAG 2.1 AA (`>= 4.5:1`)** across every concrete stratum:

- **Limestone & Basalt Mineral Ink**:
  - Light (`:root`): `--btn-ink` (`#1a1b19`) on `--btn-bg` (`#e5e3dd`) = **`13.56:1`** (AAA); `--btn-ink-muted` (`#51534d`) on `--btn-bg-surface` (`#d7d4cc`) = **`5.26:1`** (AA+).
  - Dark (`.dark`): `--btn-ink` (`#eae8e2`) on `--btn-bg` (`#141514`) = **`14.94:1`** (AAA); `--btn-ink-muted` (`#a2a097`) on `--btn-bg-elevated` (`#262926`) = **`5.61:1`** (AA+).
- **Restrained Architectural Polychromy**:
  - Daylight Ochre: `--btn-on-ochre` on `--btn-ochre-fill` = **`6.92:1`** Light / **`8.16:1`** Dark; `--btn-ochre-text` = **`5.55:1`** on Light surface / **`7.79:1`** on Dark elevated.
  - Corbusier Burnt Umber: `--btn-on-umber` on `--btn-umber-fill` = **`7.33:1`** Light / **`6.03:1`** Dark; `--btn-umber-text` = **`6.20:1`** Light / **`6.38:1`** Dark.
  - Weathering Steel: `--btn-on-steel` on `--btn-steel-fill` = **`8.37:1`** Light / **`7.38:1`** Dark; `--btn-steel-text` = **`6.53:1`** Light / **`7.35:1`** Dark.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** confuse Architectural Béton Brut with web pop `neo-brutalism` — strictly forbid acid neon yellow/pink backgrounds, thick `4px` comic outlines around every element, and playful flat `8px 8px 0 #000` sticker shadows.
2. **DO NOT** use pillowy SaaS corner radii (`rounded-xl`, `rounded-full` cards) or frosted translucent glassmorphism blurs (`backdrop-blur`) — concrete is opaque, heavy, and cast with razor-sharp `0px` formwork edges.
3. **DO NOT** add bouncy spring overshoot or floating hover cards (`hover:-translate-y-2`) — stone and cast concrete settle with calm, unhurried architectural weight (`--btn-ease-monolith`).
4. **DO NOT** set raw daylight ochre (`#d19a41`) as small Light-mode body text on limestone concrete; always use `--btn-ochre-text` (`#6b470c`).
5. **DO NOT** hardcode raw hex literals in TSX scenes (`primitives.tsx` or `examples/*.tsx`); route all concrete strata and shadow shafts through `--btn-*` variables.
6. **DO NOT** omit `min-w-0` on elevation columns or `overflow-x-auto` on structural ledgers; `390px` viewports must remain completely horizontal-scroll free.
7. **DO NOT** embed copyrighted architectural photography or institutional marks — compose all architectural studies cleanly with `BtnConcretePlate` under the fictional _Fondation Brut · Atelier Modulor 54_.
