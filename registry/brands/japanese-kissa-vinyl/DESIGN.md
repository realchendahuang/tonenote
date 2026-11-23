# DESIGN.md — Japanese Kissa Vinyl (`japanese-kissa-vinyl`)

> Clean-room Showa-era Tokyo Jazz Kissa listening-bar and Japanese vinyl Obi-strip visual movement honoring **post-war Japanese jazz kissaten, vertical LP belly-band print typography (`帯`), direct-drive `33⅓ / 45 RPM` turntables, glowing `300B / KT88` vacuum-tube amplifiers, and damped twin-needle analog VU meters** — engineered on warm roasted-walnut dark (`.dark` default: `#1c1511` / `#261d17` / `#33271f`) and cream liner-note rag-paper light (`:root`: `#f6efe2` / `#ece1ce`), illuminated by vacuum-tube amber (`#f59e42` Dark / `#b34f0b` Light) and deep aizome indigo Obi bands (`#203b66` Light / `#8db4e8` Dark) inside the fictional **KISSA HIBIKI**（喫茶 響 · 昭和黑胶爵士聆听室 / KSA-74）listening salon.

---

## 1. Philosophy & Visual Thesis: Showa Tokyo Listening-Room Warmth & Vertical Obi Craft, Distinct from Neo-Oriental & Terracotta Slow Living

Step down a narrow staircase off Tokyo's Jinbocho book district in 1974 and the street disappears. Inside a traditional **Jazz Kissa (ジャズ喫茶)**, cedar and roasted-walnut acoustics absorb every careless sound. A towering pair of horn loudspeakers anchors the front wall; two glass triode vacuum tubes cast a steady tungsten-amber glow over a brushed turntable plinth; and floor-to-ceiling record shelves brim with Japanese first pressings wrapped in crisp vertical **Obi strips (`帯`)** printed in deep aizome indigo, vermilion seal red, and letterpress Mincho type.

**Japanese Kissa Vinyl** distills that quiet ritual of attentive analog listening into a tactile digital design language — clearly distinct from neighboring `calm-organic` visual movements:

- **Distinct from Neo-Oriental (`neo-oriental`)**: Traditional Song-dynasty ink-wash minimalism relies on expansive rice-paper voids (`#f7f4ee`), bamboo celadon greens, cinnabar square seals, and meditative calligraphy. Japanese Kissa Vinyl inhabits **mid-century Showa Tokyo hi-fi woodcraft and print publishing**: deep roasted-walnut interiors (`#1c1511` / `#261d17` / `#33271f`), illuminated amber VU needles (`#f59e42`), spinning `33⅓ / 45 RPM` vinyl grooves, and authentic Japanese LP vertical paper belly-bands (`<KsaObiStrip>`) combining Japanese, Chinese, and Latin catalog typography.
- **Distinct from Terracotta Mediterranean (`terracotta-mediterranean`)**: Mediterranean limewash celebrates sun-baked travertine plaster, arched stone doorways, kiln earthenware clay, and olive-grove courtyards. Japanese Kissa Vinyl replaces sunlit masonry with **intimate indoor nocturnal wood resonance and Japanese cotton rag-paper liner notes (`#f6efe2` / `#ece1ce`)** accented by indigo dye (`#203b66`) and warm filament amber (`#b34f0b` / `#f59e42`).
- **Distinct from Dark Academia (`dark-academia`) & Analog Film (`analog-film`)**: Dark Academia centers on European Gothic libraries, parchment gold leaf, and scholarly bookplates; Analog Film leans into 35 mm sprocket holes and Kodak contact sheets. Japanese Kissa Vinyl builds specifically around **audio-listening materiality**: direct-drive strobe bevels, S-shaped tonearms, mechanical `300 ms` VU meter ballistics, and vertical Obi-strip pressing metadata (`KSA-7401 · 初回藍染帯 · ¥2,300`).
- **Distinct from Winamp Hi-Fi (`winamp-hi-fi`) & Tactile Industrial (`tactile-industrial`)**: Early 2000s digital audio skins and industrial synthesizers rely on metallic gunmetal bevels, stark LED green bars, and dense button grids. Japanese Kissa Vinyl honors **restraint and hospitality**: generous sleeve margins, warm serif prose (`Shippori Mincho`), and calm, unhurried analog dials that invite reading a full album liner note without visual fatigue.

### Five Non-Negotiable KISSA HIBIKI Analog Laws

1. **Roasted-Walnut Dark Default × Cream Liner-Note Rag Paper Light**: Dark mode (`.dark`, default) immerses the interface in candlelit cedar-walnut strata (`#1c1511` canvas → `#261d17` sleeve cabinet → `#33271f` turntable plinth, with `#140f0c` recessed deck wells and `#3d2f25` focused rows). Light mode (`:root`) transforms every view into the tactile cream rag-paper lyric booklet tucked inside a Japanese LP (`#f6efe2` paper → `#fcf8f0` crisp sleeve card → `#ece1ce` recessed liner tray).
2. **Authentic Vertical Bilingual Obi-Strip Spine (`<KsaObiStrip>`)**: Hero sleeves, active vinyl inspectors, and member passes feature an unmistakable left-hand vertical Obi paper band (`writing-mode: vertical-rl`, `letter-spacing: 0.14em`) rendered in solid `--ksa-indigo-fill` (`#203b66` Light / `#8db4e8` Dark) or `--ksa-amber-fill` (`#b34f0b` Light / `#f59e42` Dark) carrying Japanese/Chinese/Latin edition notes and catalog codes.
3. **Vacuum-Tube Amber & Deep Aizome Indigo Live Switching**: Users switch live between **Tube Amber** (`.ksa-obi-amber`, invoking glowing `300B` filaments) and **Aizome Indigo** (`.ksa-obi-indigo`, invoking traditional Japanese indigo-dyed record sleeves) via `<KsaObiSwitcher>` without ever violating WCAG 2.1 AA contrast on any surface.
4. **Honest Analog Instrumentation (`<KsaTurntableDeck>` & `<KsaVuMeter>`)**: Rotary `33⅓ / 45 RPM` platters and dual-needle VU meters serve as functional interactive instruments — scrubbing preamp drive gain swings both damped mechanical needles realistically across `-20 dB` to `+3 dB`, and switching RPM visibly alters platter rotational cadence (`1.8s` vs `1.33s`) while honoring `prefers-reduced-motion`.
5. **Zero Cold Gray or Harsh Synthetic Chrome**: Every neutral gray, border, divider, shadow, and muted caption carries roasted-walnut warmth in dark mode (`#4a392d`, `#c4b099`) and aged cotton-paper warmth in light mode (`#cfbfa6`, `#58473a`). Never drop sterile blue-gray `#64748b` or pure `#000000` / `#ffffff` slabs onto a KISSA HIBIKI screen.

---

## 2. Color & Surface Hierarchy: Roasted-Walnut Dark (`.dark`) & Cream Rag-Paper Light (`:root`)

All tokens live strictly under the `--ksa-*` namespace inside `tokens.css`, declaring explicit `color-scheme: light;` on `:root` and `color-scheme: dark;` on `.dark` (default). Every surface, foreground ink, button fill, hover state, vertical Obi strip, and alpha-composited soft badge has been mathematically verified to achieve `>= 4.80:1` WCAG 2.1 AA across all five elevation steps.

| Token (`tokens.css`)   | `.dark` Roasted Walnut (Default)       | `:root` Cream Rag Paper Light            | Listening-Salon Role                                              |
| :--------------------- | :------------------------------------- | :--------------------------------------- | :---------------------------------------------------------------- |
| `--ksa-bg`             | `#1c1511` (Roasted Walnut Room)        | `#f6efe2` (Liner-Note Rag Paper)         | Root viewport backdrop with warm ambient wash (`.ksa-root`)       |
| `--ksa-bg-deep`        | `#140f0c` (Recessed Turntable Well)    | `#ece1ce` (Pressed Liner Stock)          | Recessed deck chambers, inputs & liner excerpts (`.ksa-recess`)   |
| `--ksa-bg-card`        | `#261d17` (Walnut Record Cabinet)      | `#fcf8f0` (Ivory Sleeve Card)            | Primary vinyl jacket & salon card container (`.ksa-sleeve`)       |
| `--ksa-bg-surface`     | `#33271f` (Turntable Plinth Wood)      | `#efe5d4` (Folded Paper Flap)            | Tab rails, metric blocks & toggle tracks (`.ksa-plinth`)          |
| `--ksa-bg-active`      | `#3d2f25` (Selected Shelf Row)         | `#e5d7c0` (Highlighted Catalog Row)      | Active pressing row & selected listening entry                    |
| `--ksa-ink`            | `#f6efe2` (Cream Label Ink)            | `#1c1511` (Deep Sumi Walnut Ink)         | Primary Mincho headings, LP titles & VU meter needles             |
| `--ksa-ink-sub`        | `#e2d3bf` (Aged Linen Text)            | `#3c2f25` (Espresso Wood Ink)            | Liner-note prose, track annotations & table body copy             |
| `--ksa-ink-muted`      | `#c4b099` (AA Warm Brass Mute)         | `#58473a` (AA Sepia Rag Mute)            | Catalog labels, helper copy & dB tick scales (`>= 6.14:1`)        |
| `--ksa-border`         | `#4a392d` (Walnut Cabinet Seam)        | `#cfbfa6` (Paper Crease Rule)            | Standard sleeve perimeters & table dividers                       |
| `--ksa-border-strong`  | `#6d5543` (Brushed Wood Rim)           | `#9c8669` (Bookbinding Rule)             | Emphasized input frames, outlined buttons & VU bezels             |
| `--ksa-border-faint`   | `#362920` (Subtle Grain Divider)       | `#e3d6c1` (Delicate Liner Line)          | Subtle row separators & internal card rules                       |
| `--ksa-amber`          | `#f59e42` (Vacuum-Tube Amber)          | `#b34f0b` (Kiln Filament Amber)          | Primary tube accent stroke, focus outline & strobe glow           |
| `--ksa-amber-text`     | `#f59e42` (AA Tube Filament)           | `#853805` (AA Deep Amber Ink)            | Readable amber labels, artist credits & soft badges (`>= 4.80:1`) |
| `--ksa-amber-fill`     | `#f59e42` (w/ `#1c1511` ink)           | `#b34f0b` (w/ `#fcf8f0` ink)             | Primary amber CTA & amber Obi fill paired with `--ksa-on-amber`   |
| `--ksa-amber-hover`    | `#f8b367` (Warm Filament Hover)        | `#954007` (Deepened Amber Hover)         | Interactive hover state for amber fills (`>= 6.58:1`)             |
| `--ksa-on-amber`       | `#1c1511` (Roasted Walnut Ink)         | `#fcf8f0` (Warm Ivory Paper)             | Guaranteed AA foreground atop `--ksa-amber-fill`                  |
| `--ksa-amber-soft`     | `rgba(245, 158, 66, 0.12)`             | `rgba(179, 79, 11, 0.1)`                 | Subtle tungsten wash inside amber badges & active pills           |
| `--ksa-amber-glow`     | `0 0 24px -8px rgba(245,158,66,0.36)`  | `0 12px 26px -16px rgba(179,79,11,0.34)` | Non-text filament perimeter warmth on active cards                |
| `--ksa-indigo`         | `#8db4e8` (Luminous Aizome)            | `#203b66` (Deep Aizome Indigo)           | Secondary indigo Obi border & pressing accent stroke              |
| `--ksa-indigo-text`    | `#8db4e8` (AA Moonlit Aizome)          | `#203b66` (AA Deep Indigo Ink)           | Readable RPM badges, indigo headings & soft badges (`>= 4.81:1`)  |
| `--ksa-indigo-fill`    | `#8db4e8` (w/ `#140f0c` ink)           | `#203b66` (w/ `#fcf8f0` ink)             | Vertical indigo Obi strip & secondary button (`--ksa-on-indigo`)  |
| `--ksa-indigo-hover`   | `#a6c6f0` (Bright Indigo Hover)        | `#172c4d` (Deep Dye Hover)               | Interactive hover state for indigo fills (`>= 10.84:1`)           |
| `--ksa-on-indigo`      | `#140f0c` (Deep Espresso Ink)          | `#fcf8f0` (Warm Ivory Paper)             | Guaranteed AA foreground atop `--ksa-indigo-fill`                 |
| `--ksa-indigo-soft`    | `rgba(141, 180, 232, 0.12)`            | `rgba(32, 59, 102, 0.1)`                 | Soft aizome dye wash behind catalog pills                         |
| `--ksa-indigo-glow`    | `0 0 24px -8px rgba(141,180,232,0.34)` | `0 12px 26px -16px rgba(32,59,102,0.34)` | Non-text indigo perimeter shadow on active sleeves                |
| `--ksa-moss`           | `#8ec98a` (Strobe Moss Green)          | `#2b5733` (Deep Tatami Moss)             | Turntable speed-lock rim & healthy tube status border             |
| `--ksa-moss-text`      | `#96d492` (AA Strobe Moss)             | `#2b5733` (AA Tatami Moss)               | Verified listener seating & warmup-complete alerts                |
| `--ksa-vermilion`      | `#f58a7e` (Peak VU Coral Red)          | `#9a231b` (Hanko Seal Vermilion)         | `+3 dB` VU peak arc & validation error border                     |
| `--ksa-vermilion-text` | `#ff9c91` (AA Soft Vermilion)          | `#9a231b` (AA Hanko Vermilion)           | Accessible `role="alert"` pass errors & peak readouts             |
| `--ksa-accent`         | `var(--ksa-amber-fill)`                | `var(--ksa-amber-fill)`                  | Canonical primary accent export bridge (`--ksa-on-accent`)        |
| `--ksa-obi`            | `var(--ksa-amber)`                     | `var(--ksa-amber)`                       | Live-switchable Obi stroke & focus-visible outline                |
| `--ksa-obi-text`       | `var(--ksa-amber-text)`                | `var(--ksa-amber-text)`                  | Live-switchable AA Obi text foreground                            |
| `--ksa-obi-fill`       | `var(--ksa-amber-fill)`                | `var(--ksa-amber-fill)`                  | Live-switchable primary CTA fill (`--ksa-on-obi`)                 |
| `--ksa-vinyl-disc`     | `#120d0a` (Deep Virgin Vinyl)          | `#1f1916` (Matte Pressed Vinyl)          | Decorative vinyl LP platter disc fill                             |
| `--ksa-vinyl-groove`   | `rgba(246, 239, 226, 0.13)`            | `rgba(246, 239, 226, 0.14)`              | Concentric specular LP microgroove rings                          |
| `--ksa-vu-dial`        | `#2d2117` (Lit Amber Dial Face)        | `#f3e6cc` (Warm Cream Meter Face)        | Illuminated analog VU meter backdrop                              |

### Material Pairing & Polarity Discipline

- **Wood & Paper Ladder**: Seat `.ksa-sleeve` (`--ksa-bg-card`) on `.ksa-root` (`--ksa-bg` + `--ksa-paper-wash`), lift interactive tab bars and secondary stats onto `.ksa-plinth` (`--ksa-bg-surface`), and recess spinning platters, text inputs, request slips, and liner-note quotes into `.ksa-recess` (`--ksa-bg-deep`).
- **Light-Mode Amber Separation**: In `:root` Cream Rag Paper Light, `#b34f0b` (`--ksa-amber-fill`) achieves `4.91:1` with ivory text (`--ksa-on-amber: #fcf8f0`) on buttons and Obi strips, while readable amber text on tinted surfaces (`--ksa-bg-active: #e5d7c0` + `10%` amber wash) steps deeper to `#853805` (`--ksa-amber-text`) so text contrast never dips below `5.13:1`.
- **Intentional Obi Contrast**: When a hero or inspector card mounts a vertical `<KsaObiStrip>`, alternate its tone (`indigo` vs. `amber`) relative to adjacent buttons so the vertical paper belly-band reads like an authentic wraparound print strip rather than a monotonous border.

---

## 3. Typography & CJK Discipline: Shippori Mincho × DM Sans × IBM Plex Mono

Mid-century Japanese jazz LP jackets and Obi strips pioneered a celebrated typographic interplay between classical Japanese Mincho serif lead type, clean geometric Western liner-note sans-serif, and crisp monospaced pressing matrices (`KSA-7401 · MONO · 33⅓ RPM`). **Japanese Kissa Vinyl** codifies that tri-script harmony with native CJK web and system fallbacks (`"Noto Serif SC", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB"`):

- **Showa Editorial Mincho Display (`--ksa-font-display`)**: `"Shippori Mincho", "Noto Serif SC", "PingFang SC", "Hiragino Sans GB", Georgia, serif` (`.ksa-display`). Shippori Mincho is modeled directly on classic mid-20th-century Tokyo metal type, lending quiet gravitas to Chinese/Japanese salon titles (`喫茶 響`, `神保町深夜四重奏`), vertical Obi-strip bands, and italicized liner-note epigraphs.
- **Listening-Room Humanist Sans (`--ksa-font-ui`)**: `"DM Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`. Soft geometric clarity keeps album summaries, tube voicing descriptions, and switch helpers airy and effortlessly readable across both dim walnut dark and daylight rag paper.
- **Pressing Matrix & Analog dB Monospace (`--ksa-font-mono`)**: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace` (`.ksa-mono`, `font-variant-numeric: tabular-nums`). Anchors catalog codes (`KSA-7401`), decibel arcs (`-20`, `-3`, `+3 dB`), bias currents (`42 mA`), rotational speeds (`33.3 RPM`), and JSON exports in strict tabular precision.

| Typographic Role              | Font Variable        | Size / Leading             | Weight    | Bilingual CJK & Obi-Strip Guidance                                             |
| :---------------------------- | :------------------- | :------------------------- | :-------- | :----------------------------------------------------------------------------- |
| **Salon Hero H1**             | `--ksa-font-display` | `28px–36px` / `1.16`       | `700`     | Gentle `0.01em` tracking; generous `1.16` leading for dense Mincho kanji/hanzi |
| **Sleeve Section H2**         | `--ksa-font-display` | `17px–24px` / `1.24`       | `700`     | Pair under uppercase `--ksa-font-mono` catalog eyebrow (`KISSA HIBIKI`)        |
| **Vertical Obi Strip (`帯`)** | `--ksa-font-display` | `11px` / `1.3`             | `600`     | `.ksa-vertical-obi` (`writing-mode: vertical-rl`, `0.14em` rhythm) + mono code |
| **Liner-Note Excerpt**        | `--ksa-font-display` | `14px` / `1.75`            | `500–600` | Set inside `.ksa-recess` quote trays for tactile booklet warmth                |
| **Editorial Body & Notes**    | `--ksa-font-ui`      | `13px–14.5px` / `1.68–1.7` | `400–500` | Cap prose lines at `52ch`; set `min-w-0` on all flex/grid wrappers             |
| **Pressing Code & dB Scale**  | `--ksa-font-mono`    | `10.5px–12.5px` / `1.5`    | `500–600` | Strict `tabular-nums`; reserve wide tracking (`0.12em–0.14em`) for short Latin |
| **Pressing Grade Badges**     | `--ksa-font-mono`    | `11px` / `1.2`             | `600`     | Crisp `4px` paper-stamp corners (`NM / OBI`, `300B`, `45 RPM`)                 |

### Tri-Script (Chinese / Japanese / Latin) Vertical & Horizontal Rules

1. **Vertical Obi-Strip Rhythm**: Use `.ksa-vertical-obi` (`writing-mode: vertical-rl; text-orientation: mixed; letter-spacing: 0.14em`) exclusively on narrow spine bands (`px-2 py-3`, `<KsaObiStrip>`), keeping copy concise (`6–14` CJK/Japanese characters or short uppercase Latin like `SHOWA 49 · FIRST PRESS`) so vertical bands never inflate card height awkwardly.
2. **Preserve Authentic Audio Terminology**: Keep classic vinyl & tube identifiers (`33⅓ RPM`, `45 RPM`, `300B`, `KT88`, `EL34`, `RIAA`, `MONO`, `STEREO`, `VU`, `NM / OBI`, `KSA-7401`) in crisp `--ksa-font-mono` alongside warm Simplified Chinese prose (`深槽单声道`, `直热三极管`, `法兰绒深焙手冲`).
3. **Zero Synthetic Uppercase Stretching on Hanzi**: Never apply wide `tracking-[0.14em]` to horizontal Chinese paragraphs or table titles; reserve wide horizontal tracking strictly for short English metadata eyebrows (`DIRECT-DRIVE TURNTABLE`, `LIVE JSON`).

---

## 4. Layout Rhythm, Record-Sleeve Proportions & `390px` Mobile Safety

KISSA HIBIKI layouts mirror the physical geometry of a `12-inch` LP jacket resting beside a wooden turntable plinth: calm outer margins, disciplined bookbound proportions (`10px` sleeve corners, `6px` control keys), crisp spine-attached Obi strips, and clean vertical reflow on `390px` mobile screens.

1. **Centered Listening-Room Shell (`max-w-[1160px]`)**: Every scene mounts `.ksa-root min-h-full w-full overflow-x-hidden` wrapping `mx-auto max-w-[1160px] px-4 py-6 sm:px-8 sm:py-9` with vertical rhythm `space-y-5` or `space-y-6`.
2. **Asymmetric 12-Column Salon Splits**: Desktop layouts (`lg:grid-cols-12 gap-6`) pair 7-column or 8-column Obi-wrapped hero sleeves, filterable pressing catalogs, and tube-voicing liner studios alongside 5-column or 4-column `<KsaTurntableDeck>` platters, twin `<KsaVuMeter>` dials, and vertical-Obi sleeve inspectors. Below `1024px`, panels stack cleanly into full-width cards.
3. **Bookbound Sleeve & Faceplate Geometry**:
   - Record sleeve containers (`.ksa-sleeve`, `.ksa-sleeve-active`): `--ksa-radius-sleeve` (`10px`)
   - Faceplate buttons, recessed inputs, VU meter casings, and plinth trays: `--ksa-radius-ctrl` (`6px`)
   - Pressing stamps (`<KsaBadge>`): crisp `4px` printed label corners
   - Switch tracks & live status lamps: `--ksa-radius-pill` (`999px`)
   - Never apply hyper-rounded `24px–32px` glossy bubbles that break the tactile stillness of folded cardboard sleeves and milled walnut cabinets.
4. **Vertical Obi-Strip Width Budget at `390px`**: Because `<KsaObiStrip>` uses `px-2 py-3` (~`30px` total width) inside a `flex` row where the adjacent content pane enforces `min-w-0 flex-1`, cards with vertical Obi bands preserve `> 290px` of clean horizontal reading width even on a `390px` phone screen without clipping or overlap.
5. **`390px` & `540px` Mobile Zero-Overflow Checklist**:
   - Every scene root enforces `min-h-full w-full overflow-x-hidden`.
   - Every grid column and flex item declares `min-w-0` so long catalog codes, paper request slips, and JSON acoustic snapshots never widen the viewport.
   - Multi-column pressing catalogs (`examples/workspace.tsx`) mount `<table className="w-full min-w-[540px] ...">` inside an explicit `<div className="overflow-x-auto">`.
   - Paper request slips (`examples/landing.tsx`) and JSON profiles (`examples/auth-and-settings.tsx`) always scroll cleanly inside `.ksa-recess overflow-x-auto`.
   - `<KsaObiSwitcher>`, `<KsaTabs>`, and turntable RPM button rows use `flex-wrap` with `gap-1.5` or `gap-2` for effortless single-hand mobile tapping.

---

## 5. Component Rules, 7-State Boundaries & Analog Ballistics Motion

### Canonical Kissa Primitives (`primitives.tsx`)

- `<KsaVinylMark>`: Clean-room SVG vinyl LP disc & warm label medallion driven strictly by `--ksa-vinyl-disc`, `--ksa-vinyl-groove`, `--ksa-obi`, `--ksa-obi-fill`, and `--ksa-on-obi`.
- `<KsaObiStrip>`: Vertical bilingual paper belly-band (`.ksa-vertical-obi`) pairing Mincho vertical edition copy with monospaced catalog numbers (`KSA-7401`) on AA-verified `--ksa-indigo-fill` or `--ksa-amber-fill`.
- `<KsaTurntableDeck>`: Interactive direct-drive vinyl platter SVG featuring concentric grooves, stroboscopic speed dots, animated S-shaped tonearm pivoting onto the vinyl when spinning, live `33⅓ / 45 RPM` speed switches, and `Drop Needle` / `Lift Arm` play control.
- `<KsaVuMeter>`: Illuminated analog needle VU dial (`--ksa-vu-dial`) with safe amber arc (`-20` to `0 dB`), vermilion peak zone (`0` to `+3 dB`), and damped `320ms` CSS needle rotation (`--ksa-dur-vu`).
- `<KsaSleeveCard>`: Primary record sleeve frame (`.ksa-sleeve` / `.ksa-sleeve-active`) supporting an optional integrated left `<KsaObiStrip>`.
- `<KsaObiSwitcher>`, `<KsaButton>`, `<KsaBadge>`, `<KsaInput>`, `<KsaToggle>`, `<KsaTabs>`, `<KsaIcon>`: Complete 7-state control suite with `aria-pressed`, `aria-busy`, `aria-invalid`, `role="alert"`, `role="switch"`, and `role="tablist"`.

### Strict 7-State Analog Control Contract

| Control State        | Visual & Accessibility Implementation                                                                                                                                                                                                   |
| :------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Default**          | Primary faceplate triggers fill with `--ksa-obi-fill` + `--ksa-on-obi`; outlined controls sit on `--ksa-bg-card` + `--ksa-border-strong`.                                                                                               |
| **Hover**            | Calm `180ms` (`--ksa-dur-press`) analog settle (`--ksa-ease-analog`), gently illuminating button surfaces or highlighting catalog rows to `--ksa-bg-surface`.                                                                           |
| **Focus-Visible**    | Mandatory crisp `2px` outline (`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ksa-obi)]`).                                                                                                        |
| **Active / Pressed** | Subtle mechanical key detent (`active:translate-y-[0.5px]`) evoking a solid aluminum amplifier push-button.                                                                                                                             |
| **Selected**         | Active tabs and Obi switchers invert to `--ksa-obi-fill` + `--ksa-on-obi`; selected outlined toggles enter `--ksa-obi-soft` + `--ksa-obi-text` + `--ksa-obi` rim; selected catalog rows rest on `--ksa-bg-active`.                      |
| **Loading**          | `<KsaButton loading />` sets `disabled` and `aria-busy="true"`, rotating a miniature `Disc3` emblem (`.ksa-spin-45`) beside warmup copy.                                                                                                |
| **Disabled & Error** | Disabled controls settle cleanly to `opacity-45` with `cursor-not-allowed`; invalid `<KsaInput>` strokes its bezel in `--ksa-vermilion`, sets `aria-invalid="true"`, and renders a `role="alert"` diagnostic in `--ksa-vermilion-text`. |

### Analog Mechanical Motion Doctrine

- **Easing Curve**: `cubic-bezier(0.25, 0.46, 0.45, 0.94)` (`--ksa-ease-analog`) mirrors physical damping in VU meter springs and tonearm hydraulic cueing levers — zero elastic bounce.
- **Prefixed Keyframes**:
  - `ksa-vinyl-spin`: linear `360deg` turntable platter rotation driven at `--ksa-dur-rpm-33` (`1.8s`, `.ksa-spin-33`) or `--ksa-dur-rpm-45` (`1.33s`, `.ksa-spin-45`) whenever the needle is dropped.
  - `ksa-tube-breathe` (`--ksa-dur-tube: 3.6s`): subtle vacuum-tube filament luminescence breath (`1` ↔ `0.62` opacity) reserved strictly for tiny status pilot lamps.
- **Reduced-Motion Compliance**: `@media (prefers-reduced-motion: reduce)` instantaneously suspends `.ksa-root`, `.ksa-transition`, `.ksa-spin-33`, `.ksa-spin-45`, and `.ksa-tube-breathe` to `0.01ms` and single iteration so motion-sensitive listeners enjoy serene print stillness.

---

## 6. WCAG 2.1 AA Contrast Matrix & Dual-Polarity Verification

Both polarities — **Warm Roasted-Walnut Dark (`.dark`, default)** and **Cream Liner-Note Rag Paper Light (`:root`)** — have been mathematically audited against WCAG 2.1 AA (`>= 4.5:1` for normal copy, buttons, vertical Obi strips, and alpha-composited soft badges across EVERY surface step including worst-case active catalog rows):

| Pairing                                                                     | `.dark` Roasted Walnut Ratio                   | `:root` Cream Rag Paper Ratio                  | Status     |
| :-------------------------------------------------------------------------- | :--------------------------------------------- | :--------------------------------------------- | :--------- |
| Primary Ink (`--ksa-ink`) on Canvas (`--ksa-bg`)                            | `#f6efe2` on `#1c1511` → **15.77:1**           | `#1c1511` on `#f6efe2` → **15.77:1**           | Pass (AAA) |
| Primary Ink (`--ksa-ink`) on Active Row (`--ksa-bg-active`)                 | `#f6efe2` on `#3d2f25` → **11.25:1**           | `#1c1511` on `#e5d7c0` → **12.72:1**           | Pass (AAA) |
| Secondary Ink (`--ksa-ink-sub`) on Active Row (`--ksa-bg-active`)           | `#e2d3bf` on `#3d2f25` → **8.77:1**            | `#3c2f25` on `#e5d7c0` → **9.11:1**            | Pass (AAA) |
| Muted Ink (`--ksa-ink-muted`) on Active Row (`--ksa-bg-active`)             | `#c4b099` on `#3d2f25` → **6.14:1**            | `#58473a` on `#e5d7c0` → **6.23:1**            | Pass (AA+) |
| Amber Primary CTA (`--ksa-on-amber` on `--ksa-amber-fill`)                  | `#1c1511` on `#f59e42` → **8.46:1**            | `#fcf8f0` on `#b34f0b` → **4.91:1**            | Pass (AA+) |
| Amber Hover CTA (`--ksa-on-amber` on `--ksa-amber-hover`)                   | `#1c1511` on `#f8b367` → **9.99:1**            | `#fcf8f0` on `#954007` → **6.58:1**            | Pass (AA+) |
| Indigo Obi & CTA (`--ksa-on-indigo` on `--ksa-indigo-fill`)                 | `#140f0c` on `#8db4e8` → **8.91:1**            | `#fcf8f0` on `#203b66` → **10.55:1**           | Pass (AAA) |
| Amber Soft Badge (`--ksa-amber-text` on `--ksa-amber-soft` / active)        | `#f59e42` on `12%` over `#3d2f25` → **4.80:1** | `#853805` on `10%` over `#e5d7c0` → **5.13:1** | Pass (AA)  |
| Indigo Soft Badge (`--ksa-indigo-text` on `--ksa-indigo-soft` / active)     | `#8db4e8` on `12%` over `#3d2f25` → **4.81:1** | `#203b66` on `10%` over `#e5d7c0` → **6.71:1** | Pass (AA+) |
| Moss Soft Badge (`--ksa-moss-text` on `--ksa-moss-soft` / active)           | `#96d492` on `12%` over `#3d2f25` → **5.84:1** | `#2b5733` on `10%` over `#e5d7c0` → **5.12:1** | Pass (AA+) |
| Vermilion Alert (`--ksa-vermilion-text` on `--ksa-vermilion-soft` / active) | `#ff9c91` on `13%` over `#3d2f25` → **5.08:1** | `#9a231b` on `10%` over `#e5d7c0` → **4.83:1** | Pass (AA)  |

### Dual-Polarity Luminance Integrity

- Roasted-walnut dark canvas luminance (`#1c1511`, `L = 0.008`) vs. Cream rag-paper light canvas luminance (`#f6efe2`, `L = 0.868`) delivers a `0.860` luminance delta — guaranteeing dramatic atmospheric shift from candlelit listening room to sunlit liner-note paper while keeping brand warmth completely intact.
- Zero TSX scenes hardcode polarity-breaking hex values (`#1c1511`, `#f6efe2`, `#f59e42`, `#203b66`); every sleeve, needle, vinyl groove, and Obi band adapts seamlessly through `--ksa-*` tokens.

---

## 7. Anti-Slop Redlines & Showa Listening-Salon Authenticity Guardrails

Avoid these seven failure modes that erode **Japanese Kissa Vinyl** into generic dark-mode music apps or faux-Japanese clichés:

1. **NO Bright Tube Amber `#f59e42` Text on Cream Paper Light**: Never render dark-mode `#f59e42` over `#f6efe2` or `#fcf8f0` (fails contrast at `~1.9:1`). Always use `--ksa-amber-text` (`#853805` in light) for readable amber ink and `--ksa-amber-fill` (`#b34f0b` with `#fcf8f0` text) for solid fills.
2. **NO Cold Slate Grays or Pure Pitch-Black Streaming-App Clones**: Do not swap `#1c1511` roasted walnut for `#09090b` cold zinc or `#111827` Tailwind slate, and do not substitute electric Spotify-style neon greens. Every neutral surface must carry warm wood or cotton rag-paper undertone.
3. **NO Novelty Anime/Ramen Brush-Font Caricatures**: Reject exaggerated faux-brush display fonts, cheesy cherry-blossom particle overlays, or stereotypical neon izakaya lanterns. Real Tokyo Jazz Kissas are defined by disciplined Showa Mincho book typography (`Shippori Mincho`), indigo paper Obi strips, and honest analog hi-fi engineering.
4. **NO Unreadable Vertical Text Walls**: Never set long paragraphs or interactive button labels in `writing-mode: vertical-rl`. Reserve `.ksa-vertical-obi` exclusively for concise record-sleeve Obi-strip titles and catalog numbers inside `<KsaObiStrip>`.
5. **NO Static Fake VU Graphics or Uncontrollable Auto-Spin**: Interactive analog gauges and turntables should respond smoothly to real controls (gain slider, `33⅓ / 45 RPM` switch, `Lift Arm` pause) and respect `prefers-reduced-motion` rather than looping frantic fake equalizer bars.
6. **NO Clipped Tables or Blown-Out Mobile Layouts at `390px`**: Wrap every pressing matrix table, request slip, and acoustic JSON export in `overflow-x-auto` inside `min-w-0` wrappers so narrow mobile screens remain spotless.
7. **NO Unprefixed CSS Keyframes or Redundant `@import` Rules**: Keep all tokens under `--ksa-*`, all classes under `.ksa-*`, all keyframes under `ksa-*`, and declare web fonts exclusively in `brand.json` (`fontImportUrls`).
