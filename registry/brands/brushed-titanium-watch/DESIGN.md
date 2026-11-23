# DESIGN.md — Brushed Titanium Watch (`brushed-titanium-watch`)

> Clean-room Swiss mechanical horology and machined metallurgy visual movement inspired by **Val-de-Travers chronometer craftsmanship, directional brushed Grade-5 titanium (`Ti-6Al-4V`), double-sided anti-reflective sapphire bezels, recessed engine-turned chronograph subdials, and Super-LumiNova Grade X1 photoluminescent instrument dials** — engineered across **Smoked Brushed Grade-5 Titanium Dark (`.dark`, default: `#0f1317` / `#181e24` / `#222a32` with `#4ef2c8` Super-LumiNova teal)** and **Daylight Bead-Blasted Silver Titanium Light (`:root`: `#eceff2` / `#f8fafb` / `#e0e5ea` with `#0b6b58` mineral teal)** inside the fictional Swiss observatory **Calibre Val-de-Travers / 瓦尔精密时计工坊 (`ATELIER CALIBRE-V`)**.

---

## 1. Philosophy & Visual Thesis: Machined Grade-5 Titanium Horology, Distinct from Matte Polymer Synths & Liquid Chrome

Fine Swiss tool watchmaking occupies a singular territory in industrial design: every surface exists to reconcile physical permanence with split-second legibility under extreme lighting. When a watchmaker mills a case from Grade-5 titanium (`Ti-6Al-4V`), the alloy naturally carries a darker, warmer slate-gray tone than stainless steel while weighing 43% less and hardening to `349 HV`. Finishing that case with directional satin brushing produces micro-scale horizontal hairlines that scatter harsh specular glare into a quiet linear sheen, while hand-polished `1px` diamond-cut chamfers (_anglage_) catch light along crisp edges to separate bezel, mid-case, and recessed chronograph subdials.

**Brushed Titanium Watch** translates those exact optical and mechanical principles into a disciplined `tactile-optical` interface language built for precision chronometers, engineering telemetry instruments, aerospace & horological inspection benches, and high-trust control consoles. It stands cleanly apart from neighboring tactile and material movements:

- **Distinct from Tactile Industrial (`tactile-industrial`)**: Braun and Teenage Engineering–inspired hardware interfaces rely on matte warm-stone injection-molded polymer (`#ecebe6`), chunky rounded tactile keycaps, and bright international-orange rotary encoders. Brushed Titanium Watch is **cold CNC-milled titanium metallurgy, not consumer electronics plastic** — replacing matte ABS flatness and orange accents with directional satin hairline grain (`--ttn-brush-grain`), chamfered titanium bezels (`--ttn-chamfer-light`), recessed engine-turned subdial wells (`--ttn-shadow-recessed`), and scientific Super-LumiNova Grade X1 teal (`#4ef2c8` dark / `#0b6b58` light).
- **Distinct from Y2K Chrome (`y2k-chrome`)**: Late-1990s cyber-chrome pushes mirror-polished molten mercury gradients, exaggerated 3D bevel embossing, iridescent acid-pink/electric-blue highlights, and playful inflated capsules. Brushed Titanium Watch enforces **low-glare horological restraint**: double-sided anti-reflective sapphire coatings strip away blinding reflections (`--ttn-sapphire-glint`), hairline brushing diffuses light softly behind text, and every bevel stays tightly disciplined to `1px` machined chamfers.
- **Distinct from Skeuomorphism (`skeuomorphism`)**: Classic desktop skeuomorphism simulates warm stitched calfskin leather, green felt baize, brushed aluminum rivets, and heavy multi-stop glossy gel buttons. Brushed Titanium Watch avoids photographic textures and glossy glass bubbles altogether — achieving authentic tactile depth through **mathematical SVG engraving geometry** (60-tick chapter rings, concentric snailing grooves, knurled crown flutes) and crisp dual-polarity CSS surface steps.
- **Distinct from Spatial Vision Glass (`spatial-vision-glass`) & Aurora Glass (`aurora-glass`)**: Translucent glass movements float blurred `24px` frosted panels over ambient rooms or colorful mesh gradients. Brushed Titanium Watch is **solid, dense, and optically opaque** — a machined metallic watch plate (`#181e24` dark / `#f8fafb` light) guarantees unwavering contrast for tabular beat rates (`28,800 vph`), daily rate deviations (`-1.1 s/d`), and six-position COSC curves without backdrop blur drift.
- **Distinct from Béton Brut Architecture (`beton-brut-architecture`) & Neumorphism (`neumorphism`)**: Brutalist concrete embraces raw porous mineral aggregate and austere architectural voids, while soft neumorphism blurs low-contrast embossed pills that struggle with WCAG boundary clarity. Brushed Titanium Watch pairs unmistakable `1px` mechanical seam borders (`--ttn-border`, `--ttn-border-strong`) with luminous Super-LumiNova indicators so every interactive bezel, pusher, and recessed dial remains immediately discernible.

### Five Non-Negotiable Atelier Calibre-V Horological Laws

1. **Isolated Directional Brushed Metal Grain (Never Obscuring Foreground Ink)**: Every directional brushed hairline overlay (`.ttn-case::before`, `.ttn-brushed-plate::before`), anti-reflective sapphire glint (`.ttn-sapphire-ring::after`), and knurled crown flute texture (`.ttn-knurled::before`) MUST reside inside a container with `position: relative; isolation: isolate; overflow: hidden;` and declare `z-index: -1; pointer-events: none;`. Micro-metallic texture enriches the substrate beneath typography without ever washing out letter contrast or blocking pointer interaction.
2. **Machined Elevation via 1px Diamond Chamfers & Recessed Subdial Wells**: Rather than floating cards on thick drop shadows, Brushed Titanium Watch articulates physical depth the way a watch case does — lifting plates with top-left `1px` chamfer highlights (`--ttn-chamfer-light`), carving chronograph subdials, inputs, and acoustic logs downward into recessed wells (`.ttn-subdial-well` using `--ttn-bg-deep` and `--ttn-shadow-recessed`), and engraving structural borders with `--ttn-border` and `--ttn-border-strong`.
3. **Dual-Polarity Super-LumiNova Grade X1 Discipline**: Real strontium aluminate watch lume glows vividly in nocturnal workshops (`#4ef2c8`) yet appears as calm mineral-tinted inlay in bright daylight. Never paste neon `#4ef2c8` text onto light silver dials where contrast collapses below `1.5:1`. In `:root` Daylight Bead-Blasted Silver mode, all luminous markers, active fills, and badges shift cleanly to Mineral Teal (`--ttn-lume: #0b6b58`, `--ttn-lume-text: #085949`), preserving both horological authenticity and `>= 5.37:1` WCAG 2.1 AA contrast even over active table rows.
4. **Functional Mechanical Instrumentation Over Static Ornament**: Horological visuals must act as genuine working gauges. The recessed chronograph subdial (`<TtnChronoSubdial>`) dynamically rotates its luminous indicator hand across **Beat Rate (`21,600–36,000 vph`)**, **Power Reserve (`0–72 h`)**, and **Tachymeter (`60–400 u/h`)** scales; the machined knurled crown (`<TtnKnurledDial>`) physically steps torque and bezel benchmarks; and COSC six-position charts (`DU / DD / CU / CD / CL / CR`) visualize true ISO 3159 `-4 / +6 s/d` tolerance corridors.
5. **Strict Tabular Precision & Full-Opacity Typography**: Watch dials never dim numerals with muddy `opacity-80` or `opacity-90` filters. Every beat rate (`28,800 vph`), amplitude (`304°`), beat error (`0.1 ms`), power reserve (`72 h`), and bench credential (`CHR-28800-TI5`) renders at `100%` opacity in calibrated ink tokens (`--ttn-ink`, `--ttn-ink-sub`, `--ttn-ink-muted`) with `font-variant-numeric: tabular-nums` so readings lock cleanly in vertical alignment.

---

## 2. Color & Surface Hierarchy: Smoked Grade-5 Titanium Dark (`.dark`) & Daylight Bead-Blasted Silver Light (`:root`)

All visual tokens live exclusively under the `--ttn-*` namespace inside `tokens.css`, declaring explicit `color-scheme: light;` on `:root` and `color-scheme: dark;` on `.dark` (the default chronometer darkroom polarity). Every surface tier, foreground engraving ink, filled pusher, hover state, active ledger row, and alpha-composited soft badge has been mathematically audited across all five surface elevations (`--ttn-bg-deep`, `--ttn-bg`, `--ttn-bg-card`, `--ttn-bg-surface`, and `--ttn-bg-active`).

| Token (`tokens.css`)    | `.dark` Smoked Grade-5 Titanium (Default)  | `:root` Daylight Bead-Blasted Silver         | Horological Surface & Instrument Role                                      |
| :---------------------- | :----------------------------------------- | :------------------------------------------- | :------------------------------------------------------------------------- |
| `--ttn-bg`              | `#0f1317` (Smoked Grade-5 Titanium Void)   | `#eceff2` (Bead-Blasted Silver Canvas)       | Root observatory bench backdrop (`.ttn-root`)                              |
| `--ttn-bg-deep`         | `#090c0f` (Recessed Chronograph Pit)       | `#e0e5ea` (Recessed Silver Subdial Well)     | Sunken subdials, text inputs & acoustic log trays (`.ttn-subdial-well`)    |
| `--ttn-bg-card`         | `#181e24` (Machined Titanium Dial Plate)   | `#f8fafb` (Daylight Brushed Dial Plate)      | Primary machined watch-case frame (`.ttn-case`)                            |
| `--ttn-bg-surface`      | `#222a32` (Brushed Titanium Bezel Deck)    | `#e6ebef` (Silver Brushed Bridge Deck)       | Secondary metric decks, tab rails & knurled barrels (`.ttn-brushed-plate`) |
| `--ttn-bg-active`       | `#2a343e` (Selected Bench Row)             | `#d6dde4` (Selected Silver Row)              | Focused movement row & engaged regulation channel                          |
| `--ttn-ink`             | `#f2f5f8` (Polished Rhodium White)         | `#10161c` (Deep Gunmetal Engraving)          | Primary display titles, dial figures & active headings                     |
| `--ttn-ink-sub`         | `#ccd4dc` (Brushed Silver Legible Ink)     | `#2a3540` (Machined Slate Engraving)         | Technical descriptions, calibre notes & table body copy                    |
| `--ttn-ink-muted`       | `#aeb9c5` (AA Etched Titanium Label)       | `#42505d` (AA Bead-Blasted Slate)            | Helper captions, axis indices & metadata (`>= 6.04:1`)                     |
| `--ttn-border`          | `#2c3640` (Machined Case Seam)             | `#c1cbd4` (Brushed Silver Seam)              | Standard watch-case perimeter & table dividers                             |
| `--ttn-border-strong`   | `#475666` (Milled Bezel Flank)             | `#7b8a99` (Engraved Bezel Frame)             | Input wells, outlined pushers & knurled crown borders                      |
| `--ttn-border-faint`    | `#1f2730` (Hairline Bridge Rule)           | `#d8e0e6` (Subtle Dial Partition)            | Internal case dividers & subtle ledger row seams                           |
| `--ttn-chamfer-light`   | `rgba(236, 242, 248, 0.22)`                | `rgba(255, 255, 255, 0.92)`                  | Top-left `1px` diamond-cut anglage chamfer highlight                       |
| `--ttn-chamfer-dark`    | `rgba(0, 0, 0, 0.54)`                      | `rgba(16, 22, 28, 0.16)`                     | Bottom-right recessed shadow bevel reference                               |
| `--ttn-lume`            | `#4ef2c8` (Super-LumiNova Grade X1 Teal)   | `#0b6b58` (Daylight Mineral Teal)            | Luminous subdial hands, active case border & focus-visible outline         |
| `--ttn-lume-text`       | `#4ef2c8` (AA Night Lume Ink)              | `#085949` (AA Mineral Teal Ink)              | Readable lume callouts, CLI commands & soft badges (`>= 5.37:1`)           |
| `--ttn-lume-fill`       | `#4ef2c8` (paired w/ `#091012`)            | `#0b6b58` (paired w/ `#ffffff`)              | Primary pusher & active tab fill (`--ttn-on-lume`)                         |
| `--ttn-lume-hover`      | `#75f7d5` (Bright Lume Hover)              | `#085445` (Deepened Mineral Hover)           | Interactive hover state for primary luminous pushers (`>= 8.88:1`)         |
| `--ttn-on-lume`         | `#091012` (Abyssal Dial Ink)               | `#ffffff` (Crisp Ceramic White)              | Guaranteed high-contrast foreground on `--ttn-lume-fill`                   |
| `--ttn-lume-soft`       | `rgba(78, 242, 200, 0.11)`                 | `rgba(11, 107, 88, 0.09)`                    | Translucent lume wash behind soft hallmark badges & crown track            |
| `--ttn-lume-halo`       | `0 0 24px -8px rgba(78, 242, 200, 0.34)`   | `0 12px 26px -14px rgba(11, 107, 88, 0.34)`  | Bounded outer bezel luminescence on `.ttn-case-active`                     |
| `--ttn-sapphire`        | `#7cbcff` (AR Sapphire Coating Blue)       | `#1b568a` (Thermal-Blued Steel)              | Anti-reflective sapphire crystal arc & secondary stroke                    |
| `--ttn-sapphire-text`   | `#94c9ff` (AA Sapphire Glint Ink)          | `#154875` (AA Blued-Steel Ink)               | Readable drift figures, sapphire labels & soft badges (`>= 5.83:1`)        |
| `--ttn-sapphire-fill`   | `#7cbcff` (paired w/ `#0a1017`)            | `#1b568a` (paired w/ `#ffffff`)              | Secondary sapphire action pusher (`--ttn-on-sapphire`)                     |
| `--ttn-sapphire-hover`  | `#9dceff` (Elevated AR Blue Hover)         | `#14436d` (Deep Blued-Steel Hover)           | Interactive hover state on sapphire pushers (`>= 10.23:1`)                 |
| `--ttn-on-sapphire`     | `#0a1017` (Deep Case Ink)                  | `#ffffff` (Crisp Ceramic White)              | High-contrast ink on `--ttn-sapphire-fill`                                 |
| `--ttn-sapphire-soft`   | `rgba(124, 188, 255, 0.11)`                | `rgba(27, 86, 138, 0.09)`                    | Translucent sapphire badge interior tint                                   |
| `--ttn-gold`            | `#f0be67` (Glucydur Balance Wheel Brass)   | `#824c0c` (Horological Bronze Ochre)         | COSC `+6 s/d` upper tolerance guide & caution border                       |
| `--ttn-gold-text`       | `#f5cb80` (AA Balance Gold Ink)            | `#734208` (AA Bronze Ink)                    | Regulation advisory copy & beat-error badge text (`>= 5.40:1`)             |
| `--ttn-gold-fill`       | `#f0be67` (paired w/ `#120e07`)            | `#824c0c` (paired w/ `#ffffff`)              | Balance-gold emphasis fill (`--ttn-on-gold`)                               |
| `--ttn-on-gold`         | `#120e07` (Dark Escapement Ink)            | `#ffffff` (Crisp Ceramic White)              | High-contrast ink on `--ttn-gold-fill`                                     |
| `--ttn-gold-soft`       | `rgba(240, 190, 103, 0.11)`                | `rgba(130, 76, 12, 0.09)`                    | Soft brass caution wash                                                    |
| `--ttn-ruby`            | `#ff7d8d` (Synthetic Corundum Ruby)        | `#a81f33` (Deep Jewel Bearing Crimson)       | Center pinion ruby cap, `-4 s/d` COSC floor & invalid input border         |
| `--ttn-ruby-text`       | `#ff99a6` (AA Ruby Bearing Ink)            | `#94182a` (AA Deep Ruby Ink)                 | `role="alert"` validation messages & out-of-spec drift (`>= 5.27:1`)       |
| `--ttn-ruby-fill`       | `#ff8090` (paired w/ `#14080a`)            | `#a81f33` (paired w/ `#ffffff`)              | Critical hold / ruby alert fill (`--ttn-on-ruby`)                          |
| `--ttn-on-ruby`         | `#14080a` (Deep Ruby Shadow Ink)           | `#ffffff` (Crisp Ceramic White)              | High-contrast ink on `--ttn-ruby-fill`                                     |
| `--ttn-ruby-soft`       | `rgba(255, 125, 141, 0.11)`                | `rgba(168, 31, 51, 0.09)`                    | Translucent ruby tolerance alert wash                                      |
| `--ttn-accent`          | `var(--ttn-lume-fill)`                     | `var(--ttn-lume-fill)`                       | Canonical primary accent bridge paired with `--ttn-on-accent`              |
| `--ttn-on-accent`       | `var(--ttn-on-lume)`                       | `var(--ttn-on-lume)`                         | Canonical foreground ink paired with `--ttn-accent`                        |
| `--ttn-brush-grain`     | Horizontal `1px–2.5px` satin micro-grain   | Subtle light bead-blasted hairline grain     | Isolated `::before` directional titanium surface texture                   |
| `--ttn-knurl-pattern`   | Vertical `2px–4px` milled flute ribbing    | Silver-etched `2px–4px` crown ribbing        | Isolated `::before` tactile knurled crown texture (`.ttn-knurled`)         |
| `--ttn-ambient-bench`   | Cool AR sapphire + subtle lume radial cast | Soft zenith studio light + sapphire hint     | Background ambient light gradient on `.ttn-root`                           |
| `--ttn-sapphire-glint`  | `132deg` diagonal AR blue specular sheen   | Crisp daylight sapphire anti-glare sweep     | Isolated `::after` crystal reflection on `.ttn-sapphire-ring`              |
| `--ttn-shadow-case`     | Deep case drop + `1px` inset chamfer pair  | Clean studio case shadow + white top chamfer | Structural machined case elevation shadow                                  |
| `--ttn-shadow-recessed` | Deep inner pit bevel shadow                | Crisp engraved dial recess inner shadow      | Inset recessed depth for `.ttn-subdial-well`                               |

### Surface Pairing & Metallic Layer Isolation Rules

- **Case-to-Well Depth Ladder**: Mount primary watch-case modules via `.ttn-case` (`--ttn-bg-card`) directly atop `.ttn-root` (`--ttn-bg` + `--ttn-ambient-bench`). Place secondary metric tiles, knurled steppers, and tab tracks onto `.ttn-brushed-plate` (`--ttn-bg-surface`). Carve chronograph subdials, input boxes, CLI bench commands, acoustic traces, and JSON profiles downward into `.ttn-subdial-well` (`--ttn-bg-deep` + `--ttn-shadow-recessed`).
- **Strict Pseudo-Element Isolation**: Because brushed titanium grain (`.ttn-case::before`, `.ttn-brushed-plate::before`), knurled ribs (`.ttn-knurled::before`), and sapphire crystal sheen (`.ttn-sapphire-ring::after`) rely on layered CSS gradients, every host container declares `position: relative; isolation: isolate; overflow: hidden;` while every decorative pseudo-element declares `z-index: -1; pointer-events: none;`. This guarantees metallic texture sits strictly beneath text and interactive controls.
- **Restrained Lume Halo Allocation**: Apply `.ttn-case-active` (which activates `--ttn-lume` perimeter rim and `--ttn-lume-halo`) to at most one or two focal bench modules per viewport — such as the flagship hero watch case, active subdial panel, or unlocked watchmaker auth bench — leaving surrounding analytical panels calm on `--ttn-border` and `--ttn-chamfer-light`.
- **Stroke vs. Readable Text Separation**: Always paint legible text labels and badge copy using `-text` tokens (`--ttn-lume-text`, `--ttn-sapphire-text`, `--ttn-gold-text`, `--ttn-ruby-text`). Reserve base tokens (`--ttn-lume`, `--ttn-sapphire`, `--ttn-gold`, `--ttn-ruby`) for SVG hands, tick strokes, tolerance lines, focus outlines, and borders, and pair `-fill` tokens strictly with their dedicated `--ttn-on-*` foreground ink.

---

## 3. Typography & CJK Discipline: Space Grotesk × Inter × JetBrains Mono

Mechanical watch dials combine architectural geometric numerals on the bezel, neutral Swiss grotesk clarity across technical engravings, and unwavering monospaced registration inside digital timegraphers. Brushed Titanium Watch encodes that exact three-tier hierarchy via Google Fonts declared in `brand.json` (`fontImportUrls`, zero CSS `@import` inside `tokens.css`) paired with explicit Simplified Chinese fallbacks (`"PingFang SC", "Noto Sans SC", "Hiragino Sans GB"`):

- **Machined Horological Display (`--ttn-font-display`)**: `"Space Grotesk", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` (`.ttn-display`). Space Grotesk's crisp ink-trapped geometric terminals and slightly squared bowls recall CNC-milled bezel engravings and applied baton dial indices without slipping into novelty sci-fi stencils.
- **Precision Bench UI Sans (`--ttn-font-ui`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`. High x-height and open counters guarantee effortless scannability across bilingual movement descriptions, regulation advisories, and settings toggles on both dark smoked titanium and bright bead-blasted silver.
- **Chronometer Telemetry & Calibre Monospace (`--ttn-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` (`.ttn-mono`, `font-variant-numeric: tabular-nums`). Anchors beat frequencies (`28,800 vph`, `36,000 vph`), daily rate deviations (`-1.1 s/d`, `+0.8 s/d`), balance amplitudes (`304°`), jewel counts (`27 Ruby`), bench keys (`CHR-28800-TI5`), and JSON snapshots in rigid vertical alignment.

| Typographic Role                  | Font Variable        | Size / Leading              | Weight    | Bilingual CJK & Horological Guidance                                             |
| :-------------------------------- | :------------------- | :-------------------------- | :-------- | :------------------------------------------------------------------------------- |
| **Observatory Hero H1**           | `--ttn-font-display` | `28px–38px` / `1.12`        | `700`     | `-0.02em` Latin tracking via `.ttn-display`; keep Chinese headings clean (`0`)   |
| **Case Section Title H2**         | `--ttn-font-display` | `17px–26px` / `1.22`        | `700`     | Pair beneath engraved uppercase `--ttn-font-mono` calibre header strips          |
| **Inspector Calibre Name H3**     | `--ttn-font-display` | `16px–19px` / `1.28`        | `700`     | Keep movement titles concise (`<= 2` lines) inside `min-w-0` inspector columns   |
| **Technical Bench Copy & Notes**  | `--ttn-font-ui`      | `13px–14.5px` / `1.65–1.68` | `400–500` | Constrain hero prose to `54ch`; never dim text with `opacity-80` or `opacity-90` |
| **Chronometer Readouts & Tables** | `--ttn-font-mono`    | `12px–14px` / `1.4`         | `600–700` | Always enable `tabular-nums`; wrap multi-column matrices in `overflow-x-auto`    |
| **Timegrapher Log & Live JSON**   | `--ttn-font-mono`    | `11.5px–12px` / `1.65–1.7`  | `400–500` | Mount exclusively inside `.ttn-subdial-well overflow-x-auto` recessed pits       |
| **Hallmark & COSC Badges**        | `--ttn-font-mono`    | `10.5px–11px` / `1.2`       | `600`     | Pill capsule (`--ttn-radius-pill`), uppercase Latin spec or concise Chinese      |

### Bilingual Horological & CJK Guardrails

1. **Zero Opacity Attenuation on Readable Text**: Never apply `opacity-80`, `opacity-85`, or `opacity-90` to text labels, tab counts, or helper captions. Opacity dimming destroys mathematically verified contrast ratios across dual polarities. Step down visual hierarchy solely through `--ttn-ink` (`>= 11.57:1`), `--ttn-ink-sub` (`>= 8.45:1`), and `--ttn-ink-muted` (`>= 6.04:1`).
2. **Scoped Engraving Tracking**: Reserve wide tracking (`tracking-[0.12em]` to `tracking-[0.14em]`) strictly for short uppercase Latin caseback and bezel inscriptions (`ATELIER CALIBRE-V`, `ISO 3159`, `SUPER-LUMINOVA X1`). Keep Simplified Chinese titles and prose (`瓦尔精密时计工坊`, `五级拉丝钛金属`, `六方位走时检校`) at natural `0` letter-spacing for balanced Hanzi density.
3. **Authentic Swiss Horology Units & Nomenclature**: Retain standard international horological units (`vph`, `Hz`, `s/d`, `HV`, `°`, `ms`, `h`, `u/h`), testing position codes (`DU`, `DD`, `CU`, `CD`, `CL`, `CR`), alloy designations (`Ti-6Al-4V`), and calibre reference numbers (`CV-01-TI5`, `CHR-28800-TI5`) verbatim alongside fluent Simplified Chinese descriptions.

---

## 4. Layout Rhythm, Machined Case Geometry & `390px` Mobile Safety

Every Atelier Calibre-V screen is composed like a master watchmaker's bench mat: brushed metallic case assemblies arranged with tight mechanical tolerances, recessed circular chronographs balancing asymmetric desktop grids, and faultless single-column collapse down to `390px` mobile viewports.

1. **Centered Watchmaker Bench Shell (`max-w-[1160px]`)**: Every scene mounts `.ttn-root min-h-full w-full overflow-x-hidden` framing `mx-auto max-w-[1160px] px-4 py-6 sm:px-8 sm:py-9` with disciplined vertical spacing (`space-y-5` or `space-y-6`).
2. **Asymmetric 12-Column Horological Splits**:
   - Flagship showcase (`examples/landing.tsx`) & Regulation Lab (`examples/content-or-chat.tsx`): `lg:grid-cols-12 gap-6` pairing a 7-column editorial/control assembly with a 5-column recessed `<TtnChronoSubdial>` instrument tower.
   - COSC Bench Ledger (`examples/workspace.tsx`): `lg:grid-cols-12 gap-6` pairing an 8-column searchable rate matrix with a 4-column six-position tolerance corridor inspector.
   - Watchmaker Access & Calibration (`examples/auth-and-settings.tsx`): balanced `lg:grid-cols-12 gap-6` splitting `6:6` between the `CHR-*` authentication bench and live optics toggles + JSON export.
3. **Concentric Machined Radius Hierarchy**:
   - Primary watch-case containers (`.ttn-case`, `<TtnWatchCase>`): `--ttn-radius-case` (`18px`)
   - Recessed chronograph subdial wells (`.ttn-subdial-well`): `--ttn-radius-bezel` (`14px`)
   - Brushed metric decks, knurled crown controls, inputs, and buttons: `--ttn-radius-ctrl` (`10px`)
   - COSC hallmark badges, status indicators, and toggle tracks: `--ttn-radius-pill` (`999px`)
   - Never mix raw `0px` brutalist slabs or squishy `32px` toy bubbles into the same metallic instrument plate.
4. **Engraved Calibre Header Plate & Bezel Screws**: `<TtnWatchCase>` caps every major panel with a `2px` chamfer rule transitioning from `--ttn-lume` into `--ttn-sapphire` (active) or `--ttn-chamfer-light` into `--ttn-border-strong` (passive), plus an optional engraved monospace header strip (`calibreCode`) and twin machined bezel-screw pins (`showScrews`).
5. **`390px` & `540px` Mobile Zero-Overflow Checklist**:
   - Every root wrapper enforces `min-h-full w-full overflow-x-hidden`.
   - Every grid item and flex wrapper carries `min-w-0` so long calibre descriptions, bench CLI commands, and JSON configuration keys never force viewport expansion.
   - Multi-column bench tables (`examples/workspace.tsx`) wrap `<table className="w-full min-w-[560px] ...">` inside an explicit `<div className="overflow-x-auto">`.
   - CLI inspection strings (`examples/landing.tsx`), acoustic timegrapher traces (`examples/content-or-chat.tsx`), and live JSON profiles (`examples/auth-and-settings.tsx`) scroll smoothly inside `.ttn-subdial-well` via `overflow-x-auto`.
   - Tab rails (`<TtnTabs>`), calibre preset rows, and button clusters always use `flex-wrap` with balanced `gap-2` or `gap-2.5` so controls stack cleanly on `390px` viewports without overlap.

---

## 5. Component Rules, 7-State Boundaries & Mechanical Escapement Motion

### Canonical Horology Primitives (`primitives.tsx`)

- `<TtnCalibreMark>`: Clean-room SVG horological emblem built strictly on `--ttn-bg-surface`, `--ttn-bg-deep`, `--ttn-border-strong`, `--ttn-ink`, `--ttn-ink-sub`, and `--ttn-lume` — adapting instantaneously across Smoked Titanium Dark and Bead-Blasted Silver Light.
- `<TtnWatchCase>`: Signature machined Grade-5 titanium watch-case frame (`.ttn-case`, optional `.ttn-case-active`) featuring isolated directional brushed grain (`::before` with `z-index: -1`), top-left `1px` chamfer light rim (`--ttn-chamfer-light`), `2px` crown highlight bar, optional engraved `calibreCode` strip, and machined bezel screw accents.
- `<TtnChronoSubdial>`: Interactive recessed SVG chronograph instrument housed inside `.ttn-subdial-well.ttn-sapphire-ring`. Renders 60 radial chapter-ring ticks with luminous Super-LumiNova cardinal markers, concentric engine-turned snailing grooves, an anti-reflective sapphire arc glint, a 270-degree luminous scale progress track, a dynamically angled Super-LumiNova indicator hand, an optional continuous sweep needle (`.ttn-sweep-tick`), a synthetic ruby center jewel pinion (`--ttn-ruby`), and a recessed 6-o'clock tabular monospace readout supporting live switching across `beat-rate`, `power-reserve`, and `tachymeter`.
- `<TtnKnurledDial>`: Interactive machined titanium knurled crown rotary stepper featuring decrement/increment detent buttons, a vertical flute-milled `.ttn-knurled` barrel drum with luminous progress fill and mechanical position marker, and tabular unit readout.
- `<TtnButton>`, `<TtnBadge>`, `<TtnInput>`, `<TtnToggle>`, `<TtnTabs>`, `<TtnIcon>`, `<TtnSpinner>`: Complete accessible horological control toolkit supporting 7 interactive states, full ARIA roles (`aria-busy`, `aria-invalid`, `role="alert"`, `role="switch"`, `role="tablist"`, `role="tab"`, `aria-pressed`), and `1.55px` precision icon scaling (`--ttn-icon-stroke`).

### Strict 7-State Interactive Matrix

| Control State        | Visual & Accessibility Contract                                                                                                                                                                                                                                                |
| :------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Default**          | Primary pushers fill with `--ttn-lume-fill` + `--ttn-on-lume`; sapphire pushers use `--ttn-sapphire-fill` + `--ttn-on-sapphire`; outlined controls sit on `--ttn-bg-card` + `--ttn-border-strong`.                                                                             |
| **Hover**            | Crisp `120ms` (`--ttn-dur-detent`) escapement transition shifting primary/sapphire fills to `--ttn-lume-hover` / `--ttn-sapphire-hover`, lifting outlined rims to `--ttn-lume`, and stepping passive table rows to `--ttn-bg-surface`.                                         |
| **Focus-Visible**    | Mandatory high-contrast `2px` Super-LumiNova keyboard outline (`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ttn-lume)]`) on every button, tab, toggle, crown stepper, and input.                                                       |
| **Active / Pressed** | Tactile mechanical chronograph pusher detent (`active:scale-[0.98]`, or `active:scale-[0.96]` on compact knurled crown buttons) modeling firm column-wheel actuation with zero rubbery spring bounce.                                                                          |
| **Selected**         | Active tabs invert into `--ttn-lume-fill` + `--ttn-on-lume` with recessed count pills (`--ttn-bg-deep` + `--ttn-lume-text`); selected outline presets highlight in `--ttn-lume-soft` + `--ttn-lume-text` + `--ttn-lume` border; active table rows lock onto `--ttn-bg-active`. |
| **Loading**          | `<TtnButton loading />` sets `disabled` and `aria-busy="true"`, rendering `<TtnSpinner>` (`.ttn-balance-spin` balance-wheel rotor) cleanly beside label text.                                                                                                                  |
| **Disabled & Error** | Disabled elements drop to `opacity-45` with `cursor-not-allowed`; invalid `<TtnInput error="..." />` frames its recessed well in `--ttn-ruby`, sets `aria-invalid="true"`, and announces an inline `role="alert"` diagnostic in `--ttn-ruby-text`.                             |

### Mechanical Escapement Motion Doctrine

| Token / Keyframe        | Value / Duration                  | Horological Physical Meaning                                                            |
| :---------------------- | :-------------------------------- | :-------------------------------------------------------------------------------------- |
| `--ttn-dur-detent`      | `120ms`                           | Instant mechanical pusher click, crown detent step, and hover border lock               |
| `--ttn-dur-bezel`       | `220ms`                           | Theme polarity cross-fade, bezel halo elevation, and surface tier transitions           |
| `--ttn-dur-sweep`       | `320ms`                           | Damped chronograph subdial indicator hand rotation across beat-rate / reserve / tachy   |
| `--ttn-dur-lume`        | `4.2s`                            | Calm Super-LumiNova Grade X1 live bench status breath (`.ttn-lume-breath`)              |
| `--ttn-ease-escapement` | `cubic-bezier(0.2, 0.9, 0.25, 1)` | Crisp Swiss escapement deceleration — immediate mechanical arrest with zero spring slop |
| `--ttn-icon-stroke`     | `1.55`                            | Uniform precision engraving stroke width across `lucide-react` horology instruments     |
| `ttn-lume-breath`       | `4.2s ease-in-out infinite`       | Subtle opacity cadence (`1` → `0.48`) confined exclusively to `6px` live status beacons |
| `ttn-balance-spin`      | `0.85s linear infinite`           | Continuous balance-wheel orbital loader inside loading pushers                          |
| `ttn-sweep-tick`        | `12s linear infinite`             | Smooth small-seconds chronograph needle rotation inside `<TtnChronoSubdial>`            |

**Reduced-Motion Mandate**: Inside `@media (prefers-reduced-motion: reduce)`, `.ttn-root`, `.ttn-transition`, and all three prefixed keyframes (`.ttn-lume-breath`, `.ttn-balance-spin`, `.ttn-sweep-tick`) collapse immediately to `0.01ms` and `animation-iteration-count: 1`, ensuring zero motion discomfort while retaining full mechanical precision.

---

## 6. WCAG 2.1 AA Contrast Matrix & Dual-Polarity Verification

Both polarities — **Smoked Brushed Grade-5 Titanium Dark (`.dark`, default)** and **Daylight Bead-Blasted Silver Titanium Light (`:root`)** — have been mathematically verified against WCAG 2.1 AA (`>= 4.5:1` for normal copy, tabular numerals, buttons, and badges). Even on the most challenging elevated/active backgrounds (`#2a343e` in Dark, `#d6dde4` in Light) and alpha-composited translucent soft badges over those active rows, **every single foreground/background pairing achieves `>= 5.27:1`**:

| Foreground / Surface Pairing                                                  | `.dark` Smoked Grade-5 Titanium Ratio          | `:root` Bead-Blasted Silver Light Ratio       | Grade      |
| :---------------------------------------------------------------------------- | :--------------------------------------------- | :-------------------------------------------- | :--------- |
| Primary Ink (`--ttn-ink`) on Canvas (`--ttn-bg`)                              | `#f2f5f8` on `#0f1317` → **17.05:1**           | `#10161c` on `#eceff2` → **15.77:1**          | Pass (AAA) |
| Primary Ink (`--ttn-ink`) on Dial Plate (`--ttn-bg-card`)                     | `#f2f5f8` on `#181e24` → **15.35:1**           | `#10161c` on `#f8fafb` → **17.39:1**          | Pass (AAA) |
| Primary Ink (`--ttn-ink`) on Recessed Well (`--ttn-bg-deep`)                  | `#f2f5f8` on `#090c0f` → **17.92:1**           | `#10161c` on `#e0e5ea` → **14.36:1**          | Pass (AAA) |
| Primary Ink (`--ttn-ink`) on Active Row (`--ttn-bg-active`)                   | `#f2f5f8` on `#2a343e` → **11.57:1**           | `#10161c` on `#d6dde4` → **13.28:1**          | Pass (AAA) |
| Secondary Ink (`--ttn-ink-sub`) on Active Row (`--ttn-bg-active`)             | `#ccd4dc` on `#2a343e` → **8.45:1**            | `#2a3540` on `#d6dde4` → **9.11:1**           | Pass (AAA) |
| Muted Ink (`--ttn-ink-muted`) on Canvas (`--ttn-bg`)                          | `#aeb9c5` on `#0f1317` → **9.37:1**            | `#42505d` on `#eceff2` → **7.17:1**           | Pass (AAA) |
| Muted Ink (`--ttn-ink-muted`) on Active Row (`--ttn-bg-active`)               | `#aeb9c5` on `#2a343e` → **6.36:1**            | `#42505d` on `#d6dde4` → **6.04:1**           | Pass (AA+) |
| Lume Primary Pusher (`--ttn-on-lume` on `--ttn-lume-fill`)                    | `#091012` on `#4ef2c8` → **13.58:1**           | `#ffffff` on `#0b6b58` → **6.45:1**           | Pass (AA+) |
| Lume Hover Pusher (`--ttn-on-lume` on `--ttn-lume-hover`)                     | `#091012` on `#75f7d5` → **14.64:1**           | `#ffffff` on `#085445` → **8.88:1**           | Pass (AAA) |
| Sapphire Pusher (`--ttn-on-sapphire` on `--ttn-sapphire-fill`)                | `#0a1017` on `#7cbcff` → **9.55:1**            | `#ffffff` on `#1b568a` → **7.65:1**           | Pass (AAA) |
| Sapphire Hover Pusher (`--ttn-on-sapphire` on `--ttn-sapphire-hover`)         | `#0a1017` on `#9dceff` → **11.56:1**           | `#ffffff` on `#14436d` → **10.23:1**          | Pass (AAA) |
| Gold Emphasis (`--ttn-on-gold` on `--ttn-gold-fill`)                          | `#120e07` on `#f0be67` → **11.24:1**           | `#ffffff` on `#824c0c` → **7.03:1**           | Pass (AAA) |
| Ruby Alert Fill (`--ttn-on-ruby` on `--ttn-ruby-fill`)                        | `#14080a` on `#ff8090` → **8.18:1**            | `#ffffff` on `#a81f33` → **7.22:1**           | Pass (AAA) |
| Lume Soft Badge (`--ttn-lume-text` on `--ttn-lume-soft` / active)             | `#4ef2c8` on `11%` over `#2a343e` → **6.83:1** | `#085949` on `9%` over `#d6dde4` → **5.37:1** | Pass (AA+) |
| Sapphire Soft Badge (`--ttn-sapphire-text` on `--ttn-sapphire-soft` / active) | `#94c9ff` on `11%` over `#2a343e` → **5.83:1** | `#154875` on `9%` over `#d6dde4` → **6.10:1** | Pass (AA+) |
| Gold Soft Badge (`--ttn-gold-text` on `--ttn-gold-soft` / active)             | `#f5cb80` on `11%` over `#2a343e` → **6.53:1** | `#734208` on `9%` over `#d6dde4` → **5.40:1** | Pass (AA+) |
| Ruby Alert Badge (`--ttn-ruby-text` on `--ttn-ruby-soft` / active)            | `#ff99a6` on `11%` over `#2a343e` → **5.27:1** | `#94182a` on `9%` over `#d6dde4` → **5.49:1** | Pass (AA+) |

### Polarity Luminance Separation & Cover Contrast Verification

- **Wide Dual-Polarity Luminance Separation**: Daylight Bead-Blasted Silver canvas (`#eceff2`, relative luminance `L = 0.860`) versus Smoked Grade-5 Titanium canvas (`#0f1317`, relative luminance `L = 0.006`) establishes an **`0.853` luminance delta** — delivering an unmistakable optical transition between nocturnal workshop inspection and daylight studio viewing.
- **Zero Hardcoded Polarity Literals in Interactive Scenes**: Neither `primitives.tsx` nor any `examples/*.tsx` scene embeds hardcoded dark-only or light-only hex values or utility overrides (`bg-white`, `text-black`, `bg-black`, `text-white`). Every surface, SVG hand, bezel border, and ink resolves dynamically through `--ttn-*` custom properties.
- **Standalone Cover Artwork Verification (`cover.tsx`)**: Because cover cards render outside scoped brand roots, `cover.tsx` uses direct hex and `rgba` values with zero CSS custom properties. Every cover text element achieves AAA contrast: `#f2f5f8` title on `#181e24` (`15.35:1`), `#4ef2c8` Super-LumiNova callouts on `#181e24` (`11.20:1`), `#aeb9c5` metadata on `#0f1317` (`9.37:1`), and `#aeb9c5` beat cadence on `#181e24` (`8.44:1`).

---

## 7. Anti-Slop Redlines & Horological Material Authenticity

Strictly reject these eight failure modes that erode **Brushed Titanium Watch** into generic dark dashboard templates or garish luxury-watch clichés:

1. **NO Un-Isolated Metallic Grain Overlays**: Never layer a brushed hairline texture or diagonal sapphire reflection pseudo-element over content without `isolation: isolate` on the parent and `z-index: -1; pointer-events: none;` on the `::before` / `::after` layer. Floating texture masks over typography degrades legibility and hijacks clicks.
2. **NO Nocturnal `#4ef2c8` Lume Text on Daylight Silver Surfaces**: Raw `#4ef2c8` collapses below `1.5:1` on `#f8fafb` and `#eceff2`. Always bind readable luminous labels and badges to `--ttn-lume-text` (`#085949` in light mode) and primary fills to `--ttn-lume-fill` (`#0b6b58` in light mode) paired with `--ttn-on-lume` (`#ffffff`).
3. **NO `opacity-80` / `opacity-90` Dimming on Typography**: Never lower text opacity on tab counts, subtitles, or table footnotes to simulate hierarchy. Use explicit `--ttn-ink-sub` and `--ttn-ink-muted` tokens so contrast stays mathematically locked above `6.04:1`.
4. **NO Garish Mirror-Chrome Bling or Gold-Plated Luxury Clichés**: Brushed Grade-5 titanium is understated tool horology — avoid bright metallic yellow gold gradients, sparkling lens-flare starbursts, diamond-encrusted bevels, or Y2K liquid-mercury typography. Keep `--ttn-gold` strictly for Glucydur balance accents and COSC advisory markers.
5. **NO Static Decorative Watch JPEGs or Non-Interactive Dials**: Never drop an unlabelled stock watch photo into a hero column. Horological instruments (`<TtnChronoSubdial>`, `<TtnKnurledDial>`, six-position COSC corridor SVG) must respond directly to live user state and scale selection.
6. **NO Bouncy Elastic Spring Physics**: Mechanical escapements lock with crisp damped detents (`cubic-bezier(0.2, 0.9, 0.25, 1)`), never jelly-like overshoot or wobbling card hovers. Keep data tables, COSC charts, and input forms completely steady during reading.
7. **NO Horizontal Overflow at `390px` Mobile Width**: Every bench scene must enforce `overflow-x-hidden` on `.ttn-root`, `min-w-0` on grid/flex columns, `flex-wrap` on tab bars and preset chips, and `overflow-x-auto` around rate matrices, CLI lines, acoustic logs, and JSON blocks.
8. **NO Unprefixed Keyframes or Redundant CSS `@import` Rules**: Keep every token under `--ttn-*`, every utility class under `.ttn-*`, every animation keyframe under `ttn-*`, and load Google Fonts exclusively through `brand.json` (`fontImportUrls`) rather than `@import url(...)` inside `tokens.css`.
