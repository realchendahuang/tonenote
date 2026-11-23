# DESIGN.md — Soviet Space Mosaic (`soviet-space-mosaic`)

> Clean-room historical architectural visual movement celebrating **mid-century Cosmonaut monumental smalt glass tile mosaics (1957–1975) — Cosmic Cobalt tilework, Cosmonaut Vermilion rocket plumes, Sputnik Brass-Gold orbital inlays, angular elliptical trajectories, and monumental geometric slab typography** — engineered for bilingual (`zh` / `en`) aerospace museums, astronomical archives, architectural monograph showcases, engineering telemetry workbenches, and monumental editorial interfaces.

---

## 1. Philosophy & Visual Thesis: Glazed Smalt Glass Tilework, Angular Orbital Vectors & Stone Pavilion Monumentality

Between 1957 and 1975, public science institutes, planetariums, and exhibition pavilions from Moscow's VDNKh to Kyiv and Baikonur commissioned soaring exterior and atrium **smalt glass mosaics** celebrating humanity's first leap into orbit. Unlike printed paper posters, these monumental murals were built from tens of thousands of hand-cut vitreous **smalt tesserae** set into pale travertine limestone and dark basalt stone — glowing with deep **Cosmic Cobalt (`#14428a`)**, heroic **Cosmonaut Vermilion (`#b82218`)**, and hammered **Sputnik Brass-Gold (`#d9a426` / `#8a5a00`)** swept by razor-crisp elliptical satellite trajectories and radiating eight-point star compasses.

**Soviet Space Mosaic (`soviet-space-mosaic`)** distills that unmistakable architectural materiality into a disciplined dual-polarity UI movement:

1. **Architectural Travertine & Smalt Daylight (`:root`, Default Light)**: Warm quarried limestone and travertine grout surfaces (`#f5f1e6` / `#ebe4d4` / `#fdfbf5` / `#dfd6c2`) anchored by deep basalt stone ink (`#141924`, **`15.58:1` AAA**), **Cosmic Cobalt tilework (`#14428a`)**, **Cosmonaut Vermilion (`#b82218`)**, **Sputnik Brass-Gold (`#8a5a00` action / `#d9a426` metallic tile inlay)**, and **Telemetry Pine (`#126152`)**.
2. **Deep Orbital Basalt Dome (`.dark`, Official Dark)**: Planetarium basalt night sky (`#101521` / `#171f30` / `#202b42` / `#090c14`) lined with luminous **Sputnik Brass borders (`#f2c554`)**, warm travertine starlight ink (`#f4f0e4`, **`16.01:1` AAA**), electric **Nocturnal Cosmic Cobalt (`#7ab6ff`)**, and **Nocturnal Cosmonaut Vermilion (`#ff7b70`)**.

Every panel feels inlaid rather than floating: sharp `2px` architectural slab corners (`--svm-radius-monument`), `2px` carved perimeter borders (`--svm-border-strong`), pure-CSS `18px` smalt tessera grout grids (`.svm-tessera-grid`), and zero-blur cobalt/vermilion monumental shadows (`--svm-shadow-monument`).

### Soviet Space Mosaic vs. Constructivist Agitprop & Midcentury Atomic (Mandatory Distinction)

To preserve distinct historical craft across neighboring movements, `soviet-space-mosaic` enforces unambiguous boundaries against both 1920s paper Constructivism and 1950s American Googie styling:

| Dimension            | Soviet Space Mosaic (`soviet-space-mosaic`)                                                                                                             | Constructivist Agitprop (`constructivist-agitprop`)                            | Midcentury Atomic (`midcentury-atomic`)                                     |
| :------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------ | :----------------------------------------------------------------------------- | :-------------------------------------------------------------------------- |
| **Era & Medium**     | **1957–1975 Architectural Smalt Glass Mosaics** set in travertine stone & planetarium basalt                                                            | 1920s Rodchenko/El Lissitzky newsprint photomontage & letterpress posters      | 1950s American Googie diner Formica, chrome starburst clocks & kidney pools |
| **Chromatic Triad**  | **Cosmic Cobalt (`#14428a` / `#7ab6ff`), Cosmonaut Vermilion (`#b82218` / `#ff7b70`), Sputnik Brass-Gold (`#8a5a00` / `#f2c554`)** on travertine/basalt | Stark red, black, and raw aged newsprint paper — virtually zero blue or brass  | Pastel turquoise, coral salmon, mustard boomerang accents on cream          |
| **Surface Texture**  | **Square `18px` smalt tessera grout grids (`.svm-tessera-grid`)**, cast-brass orbital friezes, and mosaic mural plates                                  | Halftone newspaper grain, diagonal `45°` red wedges, and woodblock print slabs | Atomic starburst sparkles, boomerang curves, and glossy chrome bevels       |
| **Typography Voice** | **Monumental angular geometric slab (`Chakra Petch`)** + technical `IBM Plex Sans` + orbital telemetry `IBM Plex Mono`                                  | Condensed heavy Cyrillic/grotesque agitprop display banners                    | Playful slanted retro script & mid-century humanist sans                    |
| **Geometry**         | **Architectural `2px` bevel slabs, swept elliptical orbital arcs**, and square mosaic tile inlays                                                       | Aggressive tilted diagonal compositions and stark exclamation blocks           | Rounded asymmetric boomerangs, kidney ovals, and tapered furniture legs     |

### Non-Negotiable Soviet Space Mosaic Laws

1. **Stone & Smalt Material Honesty**: Never render bare clinical `#ffffff` hospital backgrounds or translucent frosted glass. Ground light surfaces in warm architectural travertine (`#f5f1e6` / `#fdfbf5`) and dark surfaces in planetarium basalt (`#101521` / `#202b42`), accented by subtle `18px` pure-CSS tessera grout grids (`.svm-tessera-grid`).
2. **Cosmic Cobalt + Cosmonaut Vermilion + Sputnik Brass Triad**: Preserve exact chromatic roles — Cosmic Cobalt (`--svm-cobalt`) leads primary navigation and space-field headers, Cosmonaut Vermilion (`--svm-vermilion`) signals launch focal calls and accessible validation alerts, and Sputnik Brass-Gold (`--svm-brass` / `--svm-brass-tile`) binds borders, trajectory inlays, and commemorative plaques.
3. **Metallic Gold Tile Strictly Locked to Deep Basalt Ink**: Whenever luminous metallic brass tile (`--svm-brass-tile`: `#d9a426` L / `#f2c554` D) renders as a badge or plaque surface, pair it strictly with `--svm-on-brass-tile` (`#141924` L / `#090c14` D) so contrast remains **`>= 7.80:1` (AAA)** — NEVER place white text on `#d9a426` or `#f2c554`.
4. **Angular Orbital Trajectories Over Decorative Clutter**: Frame every mural showcase and section divider with clean swept elliptical orbital arcs, four-point compass stars, and tabular orbital telemetry (`APOGEE 327 KM · INC 64.9° · 18,400 TESSERAE`) set in `--svm-font-mono`.
5. **Architectural Weight & Zero Airy Bounce**: Keep interactions heavy, grounded, and decisive — `130ms` detent snaps (`--svm-dur-detent`), `2px` architectural corners, and zero mushy spring wobble.

---

## 2. Color & Surface Hierarchy (Dual-Polarity Token Table)

Both **Architectural Travertine & Smalt Daylight (`:root`, default Light Mode)** and **Deep Orbital Basalt Dome (`.dark`)** maintain complete semantic parity under the strict `--svm-*` prefix. Every token row below matches `tokens.css` verbatim with zero drift:

| Token                    | `:root` (Travertine Daylight)                                                                    | `.dark` (Orbital Basalt Dome)        | Architectural Material & UI Role                              |
| :----------------------- | :----------------------------------------------------------------------------------------------- | :----------------------------------- | :------------------------------------------------------------ |
| `--svm-bg`               | `#f5f1e6` (Quarried Travertine)                                                                  | `#101521` (Orbital Basalt)           | Primary page canvas (`.svm-root`)                             |
| `--svm-bg-surface`       | `#ebe4d4` (Limestone Ledge)                                                                      | `#171f30` (Observatory Deck)         | Secondary filter panels, table heads, and control strips      |
| `--svm-bg-elevated`      | `#fdfbf5` (Honed Marble Slab)                                                                    | `#202b42` (Illuminated Basalt Panel) | Framed `.svm-monument-frame` cards, plaques, and inputs       |
| `--svm-bg-recess`        | `#dfd6c2` (Recessed Mortar Bed)                                                                  | `#090c14` (Deep Space Void)          | Empty vault bays, switch wells, and orbital loader tracks     |
| `--svm-bg-band`          | `#e5ecf7` (Cobalt Glaze Wash)                                                                    | `#1a2844` (Nocturnal Cobalt Band)    | Tinted header band for featured pavilion frames               |
| `--svm-ink`              | `#141924` (Deep Basalt Ink)                                                                      | `#f4f0e4` (Travertine Starlight)     | Primary headlines, monument inscriptions, and strong fills    |
| `--svm-ink-secondary`    | `#283142` (Pavilion Catalog Ink)                                                                 | `#d4d8e4` (Secondary Starlight)      | Curatorial notes, mission essays, and ledger prose            |
| `--svm-ink-muted`        | `#4b5466` (Engraved Slate Ink)                                                                   | `#a4adc0` (Muted Orbital Chalk)      | Apogee telemetry, tile counts, and secondary captions         |
| `--svm-on-ink`           | `#fdfbf5`                                                                                        | `#101521`                            | Inverse foreground strictly inside solid `--svm-ink` slabs    |
| `--svm-border`           | `#c2b8a3` (Limestone Grout Seam)                                                                 | `#3a4866` (Basalt Mortar Seam)       | Internal ledger row rules and secondary dividers              |
| `--svm-border-strong`    | `#141924` (2px Basalt Border)                                                                    | `#f2c554` (2px Cast-Brass Rim)       | Outer `.svm-monument-frame` perimeters and control boxes      |
| `--svm-grout-line`       | `rgba(20, 25, 36, 0.1)`                                                                          | `rgba(244, 240, 228, 0.09)`          | `18px` tessera grout grid channel (`.svm-tessera-grid`)       |
| `--svm-tile-cobalt`      | `rgba(20, 66, 138, 0.12)`                                                                        | `rgba(122, 182, 255, 0.14)`          | Cobalt smalt grid line channel (`.svm-cobalt-mosaic`)         |
| `--svm-tile-brass`       | `rgba(138, 90, 0, 0.12)`                                                                         | `rgba(242, 197, 84, 0.14)`           | Diagonal brass tile facet tint (`.svm-cobalt-mosaic`)         |
| `--svm-accent`           | `#14428a` (Cosmic Cobalt)                                                                        | `#7ab6ff` (Nocturnal Cobalt)         | Canonical primary brand accent alias for system exports       |
| `--svm-on-accent`        | `#fdfbf5`                                                                                        | `#090c14`                            | High-contrast ink strictly paired with `--svm-accent`         |
| `--svm-cobalt`           | `#14428a` (Cosmic Cobalt Tile)                                                                   | `#7ab6ff` (Luminous Cobalt)          | Primary CTA fill, active switch track, and focus outline      |
| `--svm-cobalt-hover`     | `#0e336e` (Deep Cobalt Hover)                                                                    | `#99c8ff` (Bright Cobalt Hover)      | Hover/active press fill for cosmic cobalt controls            |
| `--svm-cobalt-text`      | `#14428a` (AAA Cobalt Ink)                                                                       | `#94c4ff` (AAA Night Cobalt)         | Verified cobalt mission codes, links, and active tags         |
| `--svm-on-cobalt`        | `#fdfbf5`                                                                                        | `#090c14`                            | Foreground ink strictly paired with `--svm-cobalt` fills      |
| `--svm-cobalt-soft`      | `rgba(20, 66, 138, 0.11)`                                                                        | `rgba(122, 182, 255, 0.16)`          | Translucent cobalt glaze wash for orbital sector chips        |
| `--svm-vermilion`        | `#b82218` (Cosmonaut Vermilion)                                                                  | `#ff7b70` (Nocturnal Vermilion)      | Heroic launch CTA fill and form validation error borders      |
| `--svm-vermilion-hover`  | `#941a12` (Deep Vermilion)                                                                       | `#ff978f` (Bright Vermilion)         | Hover/active press fill for vermilion controls                |
| `--svm-vermilion-text`   | `#a61e14` (AA Vermilion Ink)                                                                     | `#ff948b` (AA Night Vermilion)       | Verified vermilion alerts (`role="alert"`) and mission seals  |
| `--svm-on-vermilion`     | `#fdfbf5`                                                                                        | `#090c14`                            | Foreground ink strictly paired with `--svm-vermilion` fills   |
| `--svm-vermilion-soft`   | `rgba(184, 34, 24, 0.11)`                                                                        | `rgba(255, 123, 112, 0.16)`          | Translucent vermilion wash for critical trajectory tags       |
| `--svm-brass`            | `#8a5a00` (Engraved Bronze Brass)                                                                | `#f2c554` (Sputnik Brass Gold)       | Brass-gold CTA action fill (`5.73:1` L / `12.00:1` D)         |
| `--svm-brass-hover`      | `#6e4700` (Deep Bronze Hover)                                                                    | `#f7d479` (Bright Brass Hover)       | Hover/active fill for brass-gold buttons                      |
| `--svm-brass-text`       | `#7a4f00` (AA Brass Ink)                                                                         | `#f5cf6e` (AAA Luminous Brass)       | Verified brass telemetry metrics and inscribed labels         |
| `--svm-on-brass`         | `#fdfbf5`                                                                                        | `#090c14`                            | Foreground ink strictly paired with `--svm-brass` fills       |
| `--svm-brass-soft`       | `rgba(138, 90, 0, 0.12)`                                                                         | `rgba(242, 197, 84, 0.16)`           | Soft brass tint for commemorative mural badges                |
| `--svm-brass-tile`       | `#d9a426` (Gilded Smalt Tile)                                                                    | `#f2c554` (Luminous Brass Tile)      | Metallic gold tile slab strictly paired with dark basalt ink  |
| `--svm-on-brass-tile`    | `#141924`                                                                                        | `#090c14`                            | Mandatory dark basalt ink on `--svm-brass-tile` (`>= 7.80:1`) |
| `--svm-pine`             | `#126152` (Telemetry Pine)                                                                       | `#58dcb8` (Nocturnal Pine)           | Verified telemetry clearance fill and restoration badge       |
| `--svm-pine-hover`       | `#0d4c40` (Deep Pine Hover)                                                                      | `#7de6ca` (Bright Pine Hover)        | Hover/active fill for telemetry confirmation buttons          |
| `--svm-pine-text`        | `#0f5648` (AAA Pine Ink)                                                                         | `#72e3c5` (AAA Night Pine)           | Verified restoration-complete notices and telemetry labels    |
| `--svm-on-pine`          | `#fdfbf5`                                                                                        | `#090c14`                            | Foreground ink strictly paired with `--svm-pine` fills        |
| `--svm-pine-soft`        | `rgba(18, 97, 82, 0.11)`                                                                         | `rgba(88, 220, 184, 0.16)`           | Translucent pine wash for verified status chips               |
| `--svm-shadow-monument`  | `5px 5px 0 #14428a`                                                                              | `5px 5px 0 #7ab6ff`                  | Zero-blur cobalt offset shadow for `.svm-monument-frame`      |
| `--svm-shadow-control`   | `3px 3px 0 #141924`                                                                              | `3px 3px 0 #f2c554`                  | Solid architectural detent shadow for buttons and plaques     |
| `--svm-shadow-vermilion` | `5px 5px 0 #b82218`                                                                              | `5px 5px 0 #ff7b70`                  | Heroic vermilion offset shadow for featured murals            |
| `--svm-font-display`     | `"Chakra Petch", "IBM Plex Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` | Same                                 | Monumental chamfered geometric pavilion headlines             |
| `--svm-font-sans`        | `"IBM Plex Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`                 | Same                                 | Crisp bilingual curatorial copy and form labels               |
| `--svm-font-mono`        | `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace`                                     | Same                                 | Tabular apogee coordinates, tessera counts, and mission IDs   |
| `--svm-radius-monument`  | `2px`                                                                                            | `2px`                                | Carved architectural masonry frame corner                     |
| `--svm-radius-control`   | `2px`                                                                                            | `2px`                                | Chamfered stone-slab control corner                           |
| `--svm-border-width`     | `2px`                                                                                            | `2px`                                | Uniform monumental perimeter stroke                           |
| `--svm-icon-stroke`      | `2`                                                                                              | `2`                                  | Firm architectural `lucide-react` stroke weight               |
| `--svm-dur-detent`       | `130ms`                                                                                          | `130ms`                              | Tactile tile detent press duration                            |
| `--svm-dur-orbit`        | `260ms`                                                                                          | `260ms`                              | Trajectory layer toggle and filter transition                 |
| `--svm-dur-mural`        | `380ms`                                                                                          | `380ms`                              | Calm vertical mural settle (`.svm-mural-settle`)              |
| `--svm-ease-orbit`       | `cubic-bezier(0.2, 0.85, 0.3, 1)`                                                                | `cubic-bezier(0.2, 0.85, 0.3, 1)`    | Decisive zero-wobble orbital vector curve                     |

---

## 3. Typography & CJK Discipline

Mid-century cosmonaut pavilions marry squared-off architectural slab lettering with rational engineering sans-serifs and strict orbital telemetry tables.

| Role                          | Token / Utility                       | Scale & Leading           | Weight & Tracking                          | Aerospace Pavilion Usage                                                               |
| :---------------------------- | :------------------------------------ | :------------------------ | :----------------------------------------- | :------------------------------------------------------------------------------------- |
| **Monumental Geometric Slab** | `--svm-font-display` (`.svm-display`) | `24px–48px` / `1.04–1.16` | `600–700`, `0.015em`                       | Pavilion friezes, mural titles, and monumental exhibition banners                      |
| **Pavilion Technical Sans**   | `--svm-font-sans`                     | `13px–15px` / `1.58–1.68` | `400–700`, `0`                             | Curatorial plaques, restoration reports, and form instructions                         |
| **Orbital Telemetry Mono**    | `--svm-font-mono` (`.svm-mono`)       | `10px–13px` / `1.42`      | `500–700`, `0.08em–0.14em`, `tabular-nums` | Apogee specs (`APOGEE 327 KM`), inclination (`64.9°`), tessera counts (`18,400 TILES`) |

### Exact Font Stacks (`tokens.css`)

- `--svm-font-display`: `"Chakra Petch", "IBM Plex Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--svm-font-sans`: `"IBM Plex Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--svm-font-mono`: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace`
- All Google Fonts load through `brand.json` with `display=swap`; zero `@import url(...)` statements exist in `tokens.css`, and zero binary font files are shipped.

### Bilingual (`zh` / `en`) Typesetting Rules

1. **Monumental Bold CJK Gothic**: Chinese space pavilion inscriptions (`星辰轨道镶嵌纪念馆`, `伴星椭圆轨道釉面壁画`) resolve through `Noto Sans SC` `700`–`900` / `PingFang SC` at `leading-[1.22]`, mirroring `Chakra Petch`'s sturdy squared-off architecture without decorative calligraphic strokes.
2. **Tabular Orbital Engineering Columns**: Always render mission codes (`ZOP-61-01`), apogee/perigee readings (`327 KM / 181 KM`), inclination angles (`INC 64.9°`), and mosaic tile area (`42.5 SQ.M`) inside `.svm-mono` (`tabular-nums`) so multi-column catalog tables lock cleanly in both Chinese and English.
3. **Engraved Plaque Case Discipline**: Apply `uppercase` with `tracking-[0.12em]` to short Latin architectural headers (`ZVEZDA ORBITAL PAVILION · 1961`); keep Chinese plaques compact and crisp at natural tracking.

---

## 4. Layout Rhythm, Geometry & 390px Mobile Safety

1. **Monumental 12-Column Masonry Framing**: Compose pages with generous `24px` architectural corridors (`gap-6`) between solid `.svm-monument-frame` blocks (`2px` borders, `2px` chamfered corners, `--svm-shadow-monument`).
2. **Engraved Brass Trajectory Friezes**: Separate major content sections or anchor hero cards with `<SvmBrassFrieze />` — combining smalt color-tile strips (Cobalt, Vermilion, Gilded Brass, Pine) with angular orbital SVG coordinates.
3. **Tessera Grout Backdrops Outside Prose**: Deploy `.svm-tessera-grid`, `.svm-cobalt-mosaic`, and `.svm-orbital-grid` exclusively on outer pavilion walls or bounded mural viewports; keep all readable essays, inputs, and ledger cells mounted on solid `--svm-bg-elevated` or `--svm-bg-surface`.
4. **390px & 540px Mobile Safety**:
   - Every scene root renders `<div className="svm-root min-h-full w-full overflow-x-hidden">` so `5px` offset shadows never trigger horizontal document scroll.
   - Every flex/grid column declares `min-w-0` so wide uppercase `Chakra Petch` titles and telemetry readouts wrap smoothly inside `390px` viewports.
   - Multi-column architectural mural ledgers sit inside `<div className="overflow-x-auto">` with an explicit inner table width (`min-w-[620px]`).
   - Action toolbars use `flex-wrap` with `gap-2` and `min-h-9`–`min-h-11` hit targets so solid offset shadows never collide on touch devices.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **`SvmPavilionMark`**: Clean-room Zvezda Orbital Pavilion (`ZOP-61`) inlaid smalt emblem combining a Cosmic Cobalt tile square, Cosmonaut Vermilion rocket-compass ray, and Sputnik Brass elliptical orbital arc.
- **`SvmIcon`**: Standardized `lucide-react` wrapper calibrated at `2.0px` (`--svm-icon-stroke`) across `xs` (`14px`), `sm` (`16px`), `md` (`18px`), and `lg` (`22px`).
- **`SvmBrassFrieze`**: Horizontal smalt-and-brass architectural frieze displaying 4 glazed tile swatches alongside tabular orbital telemetry (`APOGEE 327 KM · INC 64.9°`) and a vector trajectory rule.
- **`SvmMissionPlaque`**: Cast-stone exhibition plaque framed in `2px` `--svm-border-strong` with `--svm-shadow-control` displaying mural code, title, orbital specification, tessera count, and architectural dimensions.
- **`SvmMosaicMural`**: Six clean-room mid-century cosmonaut pure-SVG smalt mosaic murals (`sputnik-orbit-arc`, `cosmonaut-visor-ray`, `vostok-launch-plume`, `lunar-telemetry-dish`, `orbital-station-dock`, `star-compass-frieze`) supporting independent toggles for the smalt tessera grout grid, elliptical orbital vectors, and Sputnik Brass-Gold inlays.
- **`SvmMonumentFrame`**: Signature `2px`-bordered monumental architectural card with header band tone (`stone`, `surface`, `band`, `cobalt`, `vermilion`), code, orbital readout, and `--svm-shadow-monument`.
- **`SvmButton`**: Sturdy `2px`-cornered `2px`-bordered slab button across seven variants (`cobalt`, `vermilion`, `brass`, `brassTile`, `pine`, `stone`, `ghost`), three sizes (`sm`, `md`, `lg`), tactile `translate(2px, 2px)` detent collapse, and `loading` state (`aria-busy="true"`).
- **`SvmInput`, `SvmBadge`, `SvmTabs`, `SvmSwitch` & `SvmLoader`**: Limestone-framed telemetry inputs with accessible `role="alert"` Cosmonaut Vermilion validation copy, chamfered tile badges, Cobalt/Brass active tab bars, mechanical architectural switches, and a `1350ms` orbital vector loader (`.svm-orbit-sweep`).

### Seven-State Interaction Matrix

| Component       | Default                                                           | Hover                                     | Active / Focus-Visible                                                      | Disabled / Loading / Error                                                                  |
| :-------------- | :---------------------------------------------------------------- | :---------------------------------------- | :-------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------ |
| **`SvmButton`** | `2px` `--svm-border-strong`, `2px` corner, `--svm-shadow-control` | Shifts smoothly (`130ms`) to deeper glaze | Locks `translate(2px, 2px)` collapsing shadow; `2px` `--svm-cobalt` outline | `disabled`: `opacity: 0.45`, `cursor-not-allowed`; `loading`: `aria-busy="true"` + spinner  |
| **`SvmInput`**  | `--svm-bg-elevated`, `2px` `--svm-border-strong`, `2px` corner    | Crisp masonry edge                        | `2px solid var(--svm-cobalt)` focus outline (`2px` offset)                  | `error`: `aria-invalid`, `--svm-vermilion` border, `role="alert"` in `--svm-vermilion-text` |
| **`SvmSwitch`** | `.svm-recess` track, `2px` `--svm-border-strong`                  | Border shifts to `--svm-cobalt`           | Active track fills `--svm-cobalt`; square tile thumb shifts (`130ms`)       | `disabled`: `opacity: 0.45`, `cursor-not-allowed`                                           |
| **`SvmTabs`**   | `--svm-bg-surface`, `2px` `--svm-border-strong`                   | Label snaps to `--svm-ink`                | Active tab locks into `--svm-cobalt` w/ `--svm-on-cobalt` (`>= 9.27:1` AAA) | `focus-visible`: `2px` `--svm-cobalt` outline                                               |

### Angular Orbital Detent Motion (`--svm-ease-orbit`)

| Token              | Value                                          | Architectural Behavior                                                    |
| :----------------- | :--------------------------------------------- | :------------------------------------------------------------------------ |
| `--svm-dur-detent` | `130ms` with `cubic-bezier(0.2, 0.85, 0.3, 1)` | Crisp detent press collapse and tile switch actuation (`.svm-transition`) |
| `--svm-dur-orbit`  | `260ms` with `cubic-bezier(0.2, 0.85, 0.3, 1)` | Trajectory overlay switches, glaze filters, and tab updates               |
| `--svm-dur-mural`  | `380ms` with `cubic-bezier(0.2, 0.85, 0.3, 1)` | Steady architectural mural unveil (`.svm-mural-settle`)                   |

All animations and transitions collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background pair across quarried travertine, limestone ledges, recessed mortar beds, glazed smalt badges, and orbital basalt darkrooms is mathematically audited via the W3C relative luminance formula at or above **WCAG 2.1 AA (`>= 4.5:1`)**:

- **Architectural Travertine & Smalt Daylight (`:root`, Light Mode)**:
  - Deep basalt ink `--svm-ink` (`#141924`) on `--svm-bg` (`#f5f1e6`) = **`15.58:1`** (AAA); `--svm-on-ink` (`#fdfbf5`) on `--svm-ink` = **`16.99:1`** (AAA).
  - Muted engraved slate `--svm-ink-muted` (`#4b5466`) on `--svm-bg` (`#f5f1e6`) = **`6.74:1`** (AA+), on `--svm-bg-elevated` (`#fdfbf5`) = **`7.36:1`** (AAA), and even on the darkest light recess `--svm-bg-recess` (`#dfd6c2`) = **`5.27:1`** (AA).
  - **Cosmic Cobalt (`#14428a`)**: `--svm-on-cobalt` (`#fdfbf5`) on `--svm-cobalt` = **`9.33:1`** (AAA; **`11.82:1`** hover); `--svm-cobalt-text` on `--svm-bg` = **`8.55:1`** (AAA), and inside `--svm-cobalt-soft` badge over `--svm-bg-surface` = **`6.38:1`** (AA+).
  - **Cosmonaut Vermilion (`#b82218`)**: `--svm-on-vermilion` (`#fdfbf5`) on `--svm-vermilion` = **`6.19:1`** (AA+; **`8.40:1`** hover); `--svm-vermilion-text` (`#a61e14`) on `--svm-bg` = **`6.60:1`**, and inside `--svm-vermilion-soft` over surface = **`4.97:1`** (AA).
  - **Sputnik Brass-Gold & Telemetry Pine**: `--svm-on-brass` on `--svm-brass` (`#8a5a00`) = **`5.73:1`** (**`7.91:1`** hover; **`4.83:1`** inside soft badge); `--svm-on-brass-tile` (`#141924`) on `--svm-brass-tile` (`#d9a426`) = **`7.80:1`** (AAA); `--svm-on-pine` on `--svm-pine` (`#126152`) = **`7.10:1`** (AAA; **`5.79:1`** inside soft badge).
- **Deep Orbital Basalt Dome (`.dark`, Dark Mode)**:
  - Travertine starlight `--svm-ink` (`#f4f0e4`) on `--svm-bg` (`#101521`) = **`16.01:1`** (AAA); muted chalk `--svm-ink-muted` (`#a4adc0`) on lightest dark panel `--svm-bg-elevated` (`#202b42`) = **`6.27:1`** (AA+).
  - **Nocturnal Smalt Glazes**: `--svm-on-cobalt` (`#090c14`) on `--svm-cobalt` (`#7ab6ff`) = **`9.27:1`** (AAA; **`6.61:1`** inside soft badge); `--svm-on-vermilion` on `--svm-vermilion` (`#ff7b70`) = **`7.74:1`** (AAA; **`6.01:1`** inside soft badge); `--svm-on-brass` on `--svm-brass` (`#f2c554`) = **`12.00:1`** (AAA; **`7.67:1`** inside soft badge); `--svm-on-pine` on `--svm-pine` (`#58dcb8`) = **`11.49:1`** (AAA; **`7.40:1`** inside soft badge).
- **Light/Dark Polarity Luminance Separation**: Architectural Travertine `#f5f1e6` (`L = 0.880`) vs. Orbital Basalt `#101521` (`L = 0.008`) yields an unmistakable **`0.873`** luminance separation.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** place white text on luminous metallic brass tiles (`--svm-brass-tile`: `#d9a426` / `#f2c554`) — always pair metallic gold slabs strictly with dark basalt ink (`--svm-on-brass-tile`) to preserve `>= 7.80:1` AAA contrast.
2. **DO NOT** reduce `soviet-space-mosaic` to generic red-and-black propaganda paper (`constructivist-agitprop`) or 1950s pastel diner shapes (`midcentury-atomic`) — anchor every surface in travertine/basalt stone, `18px` smalt tessera grout grids, Cosmic Cobalt tilework, Cosmonaut Vermilion, and Sputnik Brass-Gold orbital vectors.
3. **DO NOT** soften architectural masonry slabs with pillowy `rounded-2xl` / `rounded-3xl` cards, `backdrop-blur` glassmorphism, or diffuse gray box shadows — maintain crisp `2px` architectural corners and zero-blur offset shadows.
4. **DO NOT** include real political party insignia, state emblems, or copyrighted space-agency logos — compose strictly clean-room geometric satellites, swept ellipses, star compasses, and the fictional Zvezda Orbital Pavilion (`ZOP-61`).
5. **DO NOT** hardcode raw light/dark polarity hex colors inside interactive TSX scenes (`primitives.tsx` or `examples/*.tsx`); route every grout line, smalt glaze, orbital vector, and plaque fill strictly through `--svm-*` custom properties.
6. **DO NOT** dim active metadata text with `opacity-75` / `opacity-80` classes — always rely on calibrated `--svm-ink-secondary` and `--svm-ink-muted` tokens (`>= 5.27:1`).
7. **DO NOT** omit `overflow-x-hidden` on scene roots, `min-w-0` on grid/flex children, or `overflow-x-auto` on mission catalog tables — monumental offset shadows must never push `390px` viewports into horizontal page scroll.
