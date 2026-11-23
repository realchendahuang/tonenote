# DESIGN.md — Terracotta Mediterranean (`terracotta-mediterranean`)

> Clean-room architectural and ceramic design system rooted in **Mediterranean vernacular limewash dwellings, Cycladic vaulted arches, Tuscan & Andalusian hand-thrown kiln terracotta, Aegean cobalt shutters, and sun-cured olive groves** — engineered for bilingual (`zh` / `en`) slow-living hospitality portals, ceramic craft ateliers, architectural monographs, culinary journals, and tactile editorial workspaces.

---

## 1. Philosophy & Visual Thesis: Sun-Warmed Limewash, Hand-Thrown Earthenware & Slow-Living Calm

Mediterranean vernacular architecture never fights its climate — it absorbs noon sunlight into thick, breathable **slaked-lime plaster (`calce`)** and **travertine limestone (`#f6efe6` / `#efe5d8`)**, curves doorways into deep **barrel-vaulted arches** that hold cool shadow alcoves (`#e5d8c7`), and grounds human touch in **kiln-fired red earthenware clay (`#b34022`)**. Every surface carries slight mineral warmth and tactile imperfection rather than cold industrial uniformity. Even color arrives through elemental material provenance: iron-rich kiln clay, sun-faded Aegean cobalt painted onto timber shutters (`#1d549b`), and silvery green olive groves cured under dry coastal wind (`#3f5c36`).

Translated into digital interface craft, **Terracotta Mediterranean** stands as an antidote to sterile corporate gray-blue SaaS grids and frantic hyper-saturated apps. Surfaces feel lime-troweled and sun-lit in **Daylight Travertine Limewash (`:root`, default)** and transition gracefully into **Twilight Olive-Umber Courtyard (`.dark`, `#1c1814` / `#27221c`)** — evoking candlelit stone terraces after sunset, where warm glowing terracotta (`#f07c5b`), softened Aegean twilight blue (`#7eb2f0`), and moonlit olive leaf (`#99be87`) sustain serene reading comfort without harsh glare.

### Terracotta Mediterranean vs. Generic Minimalist Beige / Cold SaaS (Mandatory Contrast)

| Dimension                  | Terracotta Mediterranean (`terracotta-mediterranean`)                                                                                                                         | Generic Flat Beige / Cold Corporate SaaS (Forbidden Here)                                |
| :------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------- |
| **Emotional Register**     | **Tactile slow-living hospitality, sunlit courtyard serenity, hand-thrown craft gravity**                                                                                     | Lifeless greige minimalism, rushed fintech urgency, sterile clinical UI                  |
| **Surface Materiality**    | **Mineral travertine limewash (`#f6efe6` / `#efe5d8`)** with subtle hand-troweled plaster clouding (`.trc-limewash-bg`) and **twilight olive-umber (`#1c1814` / `#27221c`)**  | Flat `#ffffff` or cold blue-gray `#0f172a` panels coated in synthetic glassmorphism blur |
| **Chromatic Triad**        | **Elemental Mediterranean pigments**: kiln-fired terracotta (`#b34022` / `#f07c5b`), Aegean cobalt (`#1d549b` / `#7eb2f0`), and sun-cured olive grove (`#3f5c36` / `#99be87`) | Generic electric indigo `#6366f1`, neon purple gradients, or muddy low-contrast pastels  |
| **Architectural Geometry** | **Rounded Romanesque & Cycladic arches (`.trc-arch-top`)**, `12px` tactile stoneware curves (`--trc-radius-card`), and recessed shadow alcoves (`.trc-alcove`)                | Razor-brutal `0px` spreadsheets or bloated `rounded-full` bubblegum cards                |
| **Typographic Voice**      | **Warm optical serif (`Fraunces`)** echoing turned pottery rims, paired with airy humanist sans (`DM Sans`) and calm `IBM Plex Mono` kiln batch markers                       | Cold Neo-Grotesque Helvetica clones or razor-sharp sci-fi monospace everywhere           |

### Non-Negotiable Material & Architectural Laws

1. **Zero Pure Black, Zero Sterile White, Zero Cool Slate**: Even the lightest limestone highlight (`--trc-bg-elevated: #fbf7f1`) retains a breath of sun-warmed cream, and the deepest twilight alcove (`--trc-bg-recess: #14110e`) retains olive-umber warmth. Cold blue-grays (`#64748b`, `#e2e8f0`) are strictly forbidden.
2. **Tactile Travertine Stratification**: Organize visual hierarchy across four gentle mineral planes — recessed shaded alcove (`--trc-bg-recess`), troweled courtyard plaster (`--trc-bg-surface`), sunlit limewash wall (`--trc-bg`), and elevated limestone plinth (`--trc-bg-elevated`).
3. **Disciplined Mediterranean Triad**: Reserve **kiln-fired terracotta (`--trc-accent`)** for primary actions, craft seals, and validation alerts; **Aegean cobalt (`--trc-cobalt`)** for secondary maritime actions, links, and keyboard focus rings; and **sun-cured olive grove (`--trc-olive`)** for botanical tags, curing milestones, and verified confirmation states.
4. **Architectural Arch Framing (`.trc-arch-top`)**: Frame featured villa illustrations, ceramic plates, and sanctuary portraits with gentle rounded-top arch geometry (`--trc-radius-arch: 9999px 9999px 12px 12px`), keeping structural data cards and input fields grounded at `12px` / `8px` so forms remain crisp and readable.
5. **Unhurried Slow-Living Rhythm**: Generous interior whitespace (`20px–28px`), relaxed editorial line-heights (`1.62–1.72`), and calm potter's-wheel deceleration (`--trc-ease-clay`) invite lingering reading rather than hurried clicking.

---

## 2. Color & Surface Hierarchy (Dual-Polarity Token Table)

Both **Sun-Warmed Travertine Limewash (`:root`, default Light Mode)** and **Twilight Olive-Umber Courtyard (`.dark`)** sustain tactile mineral harmony while passing **WCAG 2.1 AA (`>= 4.5:1`)** across every rendered foreground, background, button, hover, badge, and muted pairing.

| Token                    | `:root` (Travertine Limewash)                                                | `.dark` (Twilight Olive-Umber)                                         | Architectural Material & Role                                      |
| :----------------------- | :--------------------------------------------------------------------------- | :--------------------------------------------------------------------- | :----------------------------------------------------------------- |
| `--trc-bg`               | `#f6efe6` (Sun-Warmed Travertine)                                            | `#1c1814` (Twilight Olive-Umber)                                       | Primary breathable limewash canvas (`.trc-root`)                   |
| `--trc-bg-surface`       | `#efe5d8` (Hand-Troweled Plaster)                                            | `#27221c` (Lantern Plaster Wall)                                       | Secondary courtyard bays, filter strips, and studio trays          |
| `--trc-bg-elevated`      | `#fbf7f1` (Sunlit Limestone Plinth)                                          | `#322b23` (Warm Clay Plinth)                                           | Elevated editorial cards, arched frames, and active drawers        |
| `--trc-bg-recess`        | `#e5d8c7` (Shaded Archway Alcove)                                            | `#14110e` (Deep Evening Recess)                                        | Recessed telemetry alcoves, switch channels, and empty niches      |
| `--trc-ink`              | `#261d16` (Charred Olive-Wood)                                               | `#f3eadf` (Candlelit Lime Chalk)                                       | Primary editorial headings, vessel titles, and ledger cells        |
| `--trc-ink-secondary`    | `#473a2f` (Warm Umber Ink)                                                   | `#d5c8b8` (Warm Parchment Ink)                                         | Long-form essays, residency descriptions, and craft specs          |
| `--trc-ink-muted`        | `#5c4d40` (Sun-Bleached Mortar)                                              | `#b5a592` (Dusk Limestone Ink)                                         | Kiln temperatures, dates, and batch captions (`>= 5.78:1`)         |
| `--trc-on-ink`           | `#fbf7f1`                                                                    | `#1c1814`                                                              | Inverse chalk ink paired strictly with `--trc-ink` fills           |
| `--trc-border`           | `#d7c8b6` (Limewash Hairline)                                                | `#443b31` (Evening Mortar Seam)                                        | Soft `1px` stone seams separating cards and ledger rows            |
| `--trc-border-strong`    | `#9b8772` (Kiln Grout Line)                                                  | `#706253` (Warm Umber Rule)                                            | Input outlines, active container rims, and switch borders          |
| `--trc-plaster-grain`    | `rgba(71, 58, 47, 0.045)`                                                    | `rgba(243, 234, 223, 0.035)`                                           | Subtle diagonal hand-troweled limewash texture strokes             |
| `--trc-sun-wash`         | `rgba(255, 245, 224, 0.65)`                                                  | `rgba(240, 124, 91, 0.14)`                                             | Ambient Mediterranean sun/lantern glow inside `.trc-limewash-bg`   |
| `--trc-accent`           | `#b34022` (Kiln-Fired Terracotta)                                            | `#f07c5b` (Ember Terracotta)                                           | Primary kiln terracotta CTA fill, active trim, and error border    |
| `--trc-accent-hover`     | `#943219` (Deep Kiln Ember)                                                  | `#f59478` (Warm Glow Hover)                                            | Hover/active state for terracotta primary buttons                  |
| `--trc-accent-text`      | `#912e14` (AA Terracotta Ink)                                                | `#f89b80` (AA Ember Ink)                                               | AA-verified terracotta editorial labels, links, and `role="alert"` |
| `--trc-on-accent`        | `#fbf7f1`                                                                    | `#1c1814`                                                              | High-contrast ink paired strictly with `--trc-accent` fills        |
| `--trc-accent-soft`      | `rgba(179, 64, 34, 0.11)`                                                    | `rgba(240, 124, 91, 0.16)`                                             | Soft terracotta clay wash for ceramic badges and active rows       |
| `--trc-cobalt`           | `#1d549b` (Aegean Cobalt)                                                    | `#7eb2f0` (Twilight Aegean Blue)                                       | Secondary maritime shutter CTA fill and `focus-visible` outline    |
| `--trc-cobalt-hover`     | `#15417a` (Deep Aegean Hover)                                                | `#99c4f5` (Bright Sky Hover)                                           | Hover/active state for Aegean cobalt controls                      |
| `--trc-cobalt-text`      | `#1a4d8e` (AA Aegean Ink)                                                    | `#92bff4` (AA Twilight Blue Ink)                                       | AA-verified coastal glaze tags, links, and studio indices          |
| `--trc-on-cobalt`        | `#fbf7f1`                                                                    | `#14110e`                                                              | High-contrast ink paired strictly with `--trc-cobalt` fills        |
| `--trc-cobalt-soft`      | `rgba(29, 84, 155, 0.11)`                                                    | `rgba(126, 178, 240, 0.16)`                                            | Tinted Aegean glaze wash for maritime badges                       |
| `--trc-olive`            | `#3f5c36` (Sun-Cured Olive Grove)                                            | `#99be87` (Moonlit Olive Leaf)                                         | Botanical CTA fill, verified kiln status, and active toggles       |
| `--trc-olive-hover`      | `#304829` (Deep Grove Hover)                                                 | `#afd09f` (Soft Leaf Hover)                                            | Hover/active state for olive grove controls                        |
| `--trc-olive-text`       | `#37522f` (AA Olive Ink)                                                     | `#a8ca98` (AA Moonlit Olive Ink)                                       | AA-verified residency confirmation notices and grove metadata      |
| `--trc-on-olive`         | `#fbf7f1`                                                                    | `#14110e`                                                              | High-contrast ink paired strictly with `--trc-olive` fills         |
| `--trc-olive-soft`       | `rgba(63, 92, 54, 0.12)`                                                     | `rgba(153, 190, 135, 0.16)`                                            | Botanical olive wash for verified tags and courtyard badges        |
| `--trc-ochre`            | `#855612` (Sun-Baked Sandstone)                                              | `#e0b05e` (Candlelight Honey)                                          | Warm sandstone fill for seasonal harvest & kiln-heat stamps        |
| `--trc-ochre-text`       | `#72490d` (AA Ochre Ink)                                                     | `#e7be77` (AA Honey Ink)                                               | AA-verified sandstone metadata and solar-hour telemetry text       |
| `--trc-on-ochre`         | `#fbf7f1`                                                                    | `#1c1814`                                                              | Foreground ink paired strictly with `--trc-ochre` fills            |
| `--trc-ochre-soft`       | `rgba(181, 130, 48, 0.15)`                                                   | `rgba(224, 176, 94, 0.16)`                                             | Warm golden plaster wash for afternoon sun badges                  |
| `--trc-shadow-courtyard` | `0 16px 32px -20px rgba(38, 29, 22, 0.24), 0 2px 6px rgba(38, 29, 22, 0.06)` | `0 18px 36px -18px rgba(0, 0, 0, 0.72), 0 2px 6px rgba(0, 0, 0, 0.42)` | Diffuse sunlit Mediterranean courtyard card shadow                 |
| `--trc-shadow-alcove`    | `inset 0 2px 8px rgba(38, 29, 22, 0.09)`                                     | `inset 0 2px 10px rgba(0, 0, 0, 0.52)`                                 | Cool recessed plaster niche shadow (`.trc-alcove`)                 |

---

## 3. Typography & CJK Discipline

Terracotta Mediterranean pairs the sculpted organic curves of **`Fraunces`** (an expressive soft-serif typeface whose bowls mirror hand-turned ceramic rims and Mediterranean arched vaults) with the breathable humanist clarity of **`DM Sans`** and quiet **`IBM Plex Mono`** catalog markings for kiln temperatures (`1,020°C`), clay batches (`CS08-14`), and solar hours (`16:30`).

| Role                          | Token / Class                         | Scale & Leading               | Weight & Tracking                          | Editorial & Craft Usage                                             |
| :---------------------------- | :------------------------------------ | :---------------------------- | :----------------------------------------- | :------------------------------------------------------------------ |
| **Ceramic Display Serif**     | `--trc-font-display` (`.trc-display`) | `26px–46px` / `1.06–1.18`     | `500–700`, `-0.015em`                      | Courtyard hero titles, collection monographs, italic pull quotes    |
| **Slow-Living Humanist Sans** | `--trc-font-ui`                       | `13.5px–15.5px` / `1.65–1.72` | `400–600`, `0`                             | Hospitality narratives, plaster craft specs, accessible form labels |
| **Kiln & Batch Monospace**    | `--trc-font-mono` (`.trc-mono`)       | `10px–12.5px` / `1.45`        | `400–600`, `0.08em–0.14em`, `tabular-nums` | Firing temperatures (`1,020°C`), batch IDs (`CS08-14`), sun angles  |

### Exact Font Stacks (`tokens.css`)

- `--trc-font-display`: `"Fraunces", "Noto Serif SC", "PingFang SC", "Hiragino Sans GB", Georgia, serif`
- `--trc-font-ui`: `"DM Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--trc-font-mono`: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace`
- All web fonts load through `brand.json` Google Fonts URLs with `display=swap`; zero `@import` directives inside `tokens.css`, and zero bundled local binary font files.

### Bilingual (`zh` / `en`) Typesetting Rules

1. **Warm CJK Serif Harmony**: When rendering Chinese architectural and craft titles (e.g., `洞石石灰拱廊与手作赤陶窑房`) in `.trc-display`, `Noto Serif SC` inherits the same poised editorial grace as `Fraunces`; keep line-height relaxed (`1.22–1.30`) so dense strokes never crowd.
2. **Generous Paragraph Cadence**: Set body copy in `--trc-ink-secondary` at `14px–15px` with `leading-relaxed` (`1.65`) and moderate measure (`max-w-prose`), avoiding dense wall-of-text SaaS tooltips.
3. **Quiet Metadata Stamping**: Format kiln codes (`CS08-14`), firing temperatures (`1,020°C`), and glaze ratios in `.trc-mono` (`tabular-nums`) so numeric tables align peacefully across both Chinese and English modes.

---

## 4. Layout Rhythm, Geometry & 390px Mobile Safety

1. **Courtyard Plinths & Rounded Arch Niches (`.trc-courtyard-card` / `.trc-arch-top`)**: Content cards rest on warm `12px` ceramic corners (`--trc-radius-card: 12px`) framed by gentle `1px` `--trc-border` stone seams and diffuse `--trc-shadow-courtyard` depth. Featured architectural plates and ceramic showcases may crown with `.trc-arch-top` (`--trc-radius-arch: 9999px 9999px 12px 12px`), evoking Cycladic vaulted doorways.
2. **Shaded Archway Alcoves (`.trc-alcove`)**: Telemetry readouts, pigment mixing wells, empty states, and switch tracks recess gently into `--trc-bg-recess` with `--trc-shadow-alcove`, echoing cool interior shadow pockets carved into thick whitewashed masonry.
3. **Hand-Troweled Limewash Atmosphere (`.trc-limewash-bg`)**: Page shells gently layer sun-washed radial warmth (`--trc-sun-wash`) and diagonal plaster grain (`--trc-plaster-grain`) purely in CSS, maintaining crisp text legibility without heavy bitmap textures.
4. **Editorial Courtyard Proportions**: Compose landing and workbench layouts on balanced `7 / 5` or `6 / 6` desktop grids (`lg:grid-cols-12`) with generous `24px` (`gap-6`) breathing room so every vessel and arch study feels museum-curated.
5. **390px & 540px Mobile Safety**:
   - Every view root wraps inside `<div className="trc-root min-h-full w-full overflow-x-hidden">`.
   - Every flex and grid child specifies `min-w-0` so expressive serif headings and kiln batch stamps wrap smoothly without causing horizontal overflow.
   - Ceramic firing and plaster ledger tables wrap inside `<div className="overflow-x-auto">` with an explicit `min-w-[560px]` inner table so narrow viewports scroll tables cleanly inside their travertine cards.
   - All buttons, switches, and studio tabs satisfy `>= 36px–44px` tap targets with responsive `flex-wrap` wrapping.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **`TrcArchMark`**: Clean-room Casa Solis studio seal uniting a rounded Mediterranean archway, warm kiln terracotta amphora silhouette, and Aegean horizon arc.
- **`TrcIcon`**: Tactile `1.6px` (`--trc-icon-stroke`) `lucide-react` wrapper calibrated across `xs` (`14px`), `sm` (`16px`), `md` (`18px`), and `lg` (`22px`) craft sizes.
- **`TrcVillaPlate`**: Six clean-room architectural & ceramic pure-SVG studies (`aegean-archway`, `terracotta-amphora`, `olive-courtyard`, `limewash-loggia`, `kiln-glaze-vessels`, `twilight-lantern-niche`) responding dynamically to coastal sun hour (`7–19`) and active ceramic glaze tint (`terracotta` / `cobalt` / `olive`).
- **`TrcArchCard`**: Tactile travertine plinth card with optional ceramic top trim (`terracotta`, `cobalt`, `olive`, `ochre`, or `none`), arched artwork well, mono eyebrow, and Fraunces serif title.
- **`TrcButton`**: Tactile `8px` (`--trc-radius-control`) stoneware button in five variants (`terracotta`, `cobalt`, `olive`, `espresso`, `limewash`), three sizes (`sm`, `md`, `lg`), and accessible `loading` state (`aria-busy="true"`).
- **`TrcInput`**: Sunlit travertine input field switching focus ring to `--trc-cobalt` and validation error state to `--trc-accent` with `aria-invalid="true"` and `role="alert"` in `--trc-accent-text`.
- **`TrcBadge`**: Soft pill/ceramic kiln stamp in five tones (`terracotta`, `cobalt`, `olive`, `ochre`, `limewash`).
- **`TrcTabs`, `TrcSwitch` & `TrcLoader`**: Tactile plaster tab strip with terracotta active plinth, recessed `.trc-alcove` clay switch track, and unhurried `2000ms` sunlit courtyard loader (`.trc-sun-drift`).

### Seven-State Interaction Matrix

| Component       | Default                                                   | Hover                                       | Active / Focus-Visible                                                    | Disabled / Loading / Error                                                                 |
| :-------------- | :-------------------------------------------------------- | :------------------------------------------ | :------------------------------------------------------------------------ | :----------------------------------------------------------------------------------------- |
| **`TrcButton`** | `1px` seam, `8px` tactile clay corner                     | Deepens smoothly to `-hover` tone (`220ms`) | Gentle press settle; `2px` `--trc-cobalt` focus ring (`2px` offset)       | `disabled`: `opacity: 0.45`, `cursor-not-allowed`; `loading`: `aria-busy="true"` + spinner |
| **`TrcInput`**  | `--trc-bg-elevated`, `1px` `--trc-border-strong`          | Rim warms                                   | Focus outline `2px solid var(--trc-cobalt)`                               | `error`: `--trc-accent` border + `role="alert"` in `--trc-accent-text`                     |
| **`TrcSwitch`** | `.trc-alcove` recessed track, `1px` `--trc-border-strong` | Border deepens                              | Active track fills `--trc-olive`; clay pebble thumb glides (`340ms`)      | `disabled`: `opacity: 0.45`, `cursor-not-allowed`                                          |
| **`TrcTabs`**   | `--trc-bg-surface` plaster tray                           | Text warms to `--trc-ink`                   | Active tab lifts onto `--trc-bg-elevated` with `--trc-accent-text` & seam | `focus-visible`: `2px` `--trc-cobalt` outline                                              |

### Unhurried Mediterranean Motion (`--trc-ease-clay`)

| Token             | Value                                               | Tactile Craft Behavior                                                       |
| :---------------- | :-------------------------------------------------- | :--------------------------------------------------------------------------- |
| `--trc-dur-touch` | `220ms` with `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Button warmth, border focus, and badge hover transitions (`.trc-transition`) |
| `--trc-dur-panel` | `340ms` with `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Courtyard collection switch, switch glide, and glaze palette crossfade       |
| `--trc-dur-sun`   | `520ms` with `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Gentle arched card bloom (`.trc-arch-bloom`) and coastal sun-hour sweep      |

All animations and transitions reduce cleanly to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background pair — across sunlit travertine limewash (`#f6efe6`), hand-troweled plaster (`#efe5d8`), shaded alcoves (`#e5d8c7`), twilight olive-umber (`#1c1814` / `#27221c`), tinted badges, and solid buttons — exceeds **WCAG 2.1 AA (`>= 4.5:1`)**:

- **Sun-Warmed Travertine Limewash (`:root`, Light Mode)**:
  - Primary ink `--trc-ink` (`#261d16`) on `--trc-bg` (`#f6efe6`) = **`14.50:1`** (AAA); on `--trc-bg-surface` (`#efe5d8`) = **`13.29:1`** (AAA); on `--trc-bg-recess` (`#e5d8c7`) = **`11.80:1`** (AAA).
  - Secondary ink `--trc-ink-secondary` (`#473a2f`) on `--trc-bg` = **`9.62:1`** (AAA).
  - Muted ink `--trc-ink-muted` (`#5c4d40`) on `--trc-bg` = **`7.11:1`** (AAA); on `--trc-bg-surface` = **`6.51:1`**; even on shaded `--trc-bg-recess` (`#e5d8c7`) = **`5.78:1`** (AA+).
  - Kiln-Fired Terracotta: `--trc-on-accent` (`#fbf7f1`) on `--trc-accent` (`#b34022`) = **`5.36:1`** (`7.21:1` on `--trc-accent-hover`); `--trc-accent-text` (`#912e14`) = **`7.07:1`** on limewash and **`5.00:1`** even inside `--trc-accent-soft` over shaded alcove `--trc-bg-recess`.
  - Aegean Cobalt & Olive Grove: `--trc-on-cobalt` on `--trc-cobalt` (`#1d549b`) = **`7.04:1`** (`9.51:1` hover); `--trc-on-olive` on `--trc-olive` (`#3f5c36`) = **`7.04:1`** (`9.44:1` hover); `--trc-cobalt-text` (`#1a4d8e`) = **`6.00:1`** on recess; `--trc-olive-text` (`#37522f`) = **`6.21:1`** on recess; `--trc-ochre-text` (`#72490d`) = **`5.60:1`** on recess.
- **Twilight Olive-Umber Courtyard (`.dark`, Dark Mode)**:
  - Chalk ink `--trc-ink` (`#f3eadf`) on `--trc-bg` (`#1c1814`) = **`14.83:1`** (AAA); on `--trc-bg-surface` (`#27221c`) = **`13.25:1`** (AAA); on `--trc-bg-elevated` (`#322b23`) = **`11.72:1`** (AAA).
  - Muted ink `--trc-ink-muted` (`#b5a592`) on `--trc-bg` = **`7.36:1`** (AAA); on `--trc-bg-surface` = **`6.58:1`**; on `--trc-bg-elevated` (`#322b23`) = **`5.82:1`** (AA+).
  - Dark Mediterranean Triad: `--trc-on-accent` (`#1c1814`) on `--trc-accent` (`#f07c5b`) = **`6.50:1`** (`7.89:1` hover); `--trc-accent-text` (`#f89b80`) = **`6.64:1`** on elevated (`5.13:1` inside `--trc-accent-soft` badge); `--trc-on-cobalt` on `--trc-cobalt` (`#7eb2f0`) = **`8.52:1`**; `--trc-on-olive` on `--trc-olive` (`#99be87`) = **`9.02:1`**; `--trc-ochre-text` (`#e7be77`) = **`7.99:1`** on elevated.
- **Light/Dark Luminance Separation**: Travertine limewash `#f6efe6` (`L = 0.878`) vs. twilight olive-umber `#1c1814` (`L = 0.011`) establishes a clean `0.867` luminance gulf.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** introduce sterile cool slate grays (`#0f172a`, `#f8fafc`, `#64748b`), clinical pure white `#ffffff`, or jet black `#000000` — every neutral must breathe with travertine sand or twilight olive-umber warmth.
2. **DO NOT** apply frosted glassmorphism (`backdrop-blur`), neon cyan/purple shadows, or high-gloss plastic gradients — Mediterranean limewash and kiln clay are mineral, matte, and sun-absorptive.
3. **DO NOT** set pale terracotta (`#f07c5b`) or ochre honey (`#e0b05e`) as small text on Light-mode travertine surfaces; always route small text and validation messages through `--trc-accent-text` (`#912e14` Light / `#f89b80` Dark) and `--trc-ochre-text` (`#72490d` / `#e7be77`).
4. **DO NOT** distort form inputs or dense ledger tables into tall semi-circular arches — reserve `.trc-arch-top` (`--trc-radius-arch`) intentionally for architectural plates, vessel showcases, and sanctuary headers while keeping controls at `--trc-radius-control` (`8px`).
5. **DO NOT** add bouncy spring overshoot, pulsing alerts, or frantic hover lifts — motion must remain serene and unhurried (`--trc-ease-clay`).
6. **DO NOT** hardcode raw hex values in interactive TSX scenes (`primitives.tsx` or `examples/*.tsx`); route every fill, seam, and glaze token through `--trc-*` variables so Light and Dark polarities swap cleanly.
7. **DO NOT** omit `min-w-0` on grid/flex columns or `overflow-x-auto` on kiln ledger tables, and **DO NOT** embed copyrighted hotel photography or third-party artisan marks — illustrate every scene clean-room via `TrcVillaPlate` under the fictional _Casa Solis · Atelier Calce & Argilla (CS-08)_.
