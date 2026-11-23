# DESIGN.md — Astronomical Star Atlas (`astronomical-star-atlas`)

> Clean-room historical scientific-print design system rooted in **17th-Century Copperplate Celestial Star Atlases (Johann Bayer's _Uranometria_ 1603, Johannes Hevelius's _Firmamentum Sobiescianum_ 1690, and Brass Astrolabe Ecliptic Projections)** — engineered for bilingual (`zh` / `en`) astronomy workspaces, museum collections, scientific catalogs, literary dark-mode editions, and disciplined print-editorial interfaces.

---

## 1. Philosophy & Visual Thesis: Midnight Star-Field Depth, Brass Astrolabe Geometry & Graded Magnitude Clarity

Seventeenth-century celestial atlases stand among the most sublime intersections of scientific precision and printmaking artistry in human history. Long before photography or digital planetariums, astronomers such as **Johann Bayer** and **Johannes Hevelius** engraved entire hemispheres of the night sky onto large copperplates — plotting thousands of stars by **Right Ascension (`RA`)** and **Declination (`DEC`)**, ranking naked-eye brilliance from **First Magnitude (`Mag I`)** to **Sixth Magnitude (`Mag VI`)** through graded star icons, and lacing the firmament with hairline **ecliptic and equatorial coordinate rings** echoing precision-machined **brass astrolabes**.

**Astronomical Star Atlas (`astronomical-star-atlas`)** brings this golden-age uranography into modern digital systems with a deliberate **Dark-default polarity**. The canonical night-observatory canvas rests in deep **midnight indigo star-field (`#0B1224`)** layered into structured dome chambers (`#111C36`) and astrolabe folios (`#182647`), illuminated by warm **starlight vellum ivory (`#F4EEDB`)** and luminous **brass astrolabe gold (`#F0C75E`)**. Unlike flashy neon space-gamer UIs flooded with purple nebula blur, every line is razor-fine copperplate geometry. When scholars inspect star catalogues under daylight library lamps, **Aged Celestial Vellum Mode (`:root`, Light)** transforms every plate onto warm archival vellum (`#F5EEDB` / `#EBE1C8`), inverting brass gold cleanly to deep antique astrolabe ochre (`#8A6200`) and indigo-gall ink (`#161C2C`) with zero contrast loss.

### Astronomical Star Atlas vs. Neon Sci-Fi Space HUDs (Mandatory Distinction)

| Dimension              | Astronomical Star Atlas (`astronomical-star-atlas`)                                                                                                                         | Neon Sci-Fi Space HUD / Galaxy Slop (Forbidden Here)                                              |
| :--------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------ |
| **Emotional Register** | **17th-century observatory solemnity, copperplate scientific wonder, brass-instrument rigor**                                                                               | Gaming sci-fi cockpit, hyper-saturated purple nebula wallpaper, flashy holographic gimmicks       |
| **Color Hierarchy**    | **Midnight indigo star-field (`#0b1224`)** + **brass astrolabe gold (`#f0c75e`)**, inverting to **aged celestial vellum (`#f5eedb`)** + **antique brass (`#8a6200`)**       | Pitch-black `#000000` drenched in `#a855f7` purple glow, electric magenta clouds, or cyan bloom   |
| **Line & Plate Craft** | **Fine ecliptic SVG coordinate rings (`CelAstrolabeDial`)**, **6-tier Bayer magnitude plates (`CelStarPlate`)**, **1.45px burin icons**, and **brass double fillets**       | Fuzzy `backdrop-blur-xl` translucent cards, lens flares, or randomly animated particle snowstorms |
| **Typographic Voice**  | **Inscribed cartouche capitals (`Cinzel`)** + **baroque treatise serif (`Cormorant Garamond`)** + **tabular RA/Dec monospace (`JetBrains Mono`)** + CJK Song/Ming fallbacks | Futurist wide sci-fi display fonts with poor Chinese pairing or misaligned coordinate columns     |
| **Spatial Framing**    | **Engraved folio borders (`.cel-folio`)** with `2px` copperplate corners (`--cel-radius-folio`), epoch badges (`J1687`), and aligned meridian headers                       | Pillowy `rounded-3xl` floating bubbles with heavy drop shadows and unanchored banners             |

### Non-Negotiable Uranographic Laws

1. **Midnight Indigo Over Void Black**: Never drop dark surfaces to sterile `#000000`. Deep astronomical indigo (`--cel-bg: #0b1224`, `--cel-bg-surface: #111c36`, `--cel-bg-elevated: #182647`) preserves warm tonal resonance with brass gold (`#f0c75e`) and starlight vellum (`#f4eedb`).
2. **Brass Gold Leads Hierarchy, Indigo & Verdigris Support Semantics**: Brass astrolabe gold (`--cel-gold`) anchors primary observatory actions, ecliptic circles, and keyboard focus outlines; Hevelius indigo (`--cel-indigo`) highlights stellar spectral/planisphere metadata; transit crimson (`--cel-crimson`) marks perihelion alerts and form errors; comet verdigris (`--cel-verdigris`) marks verified observations.
3. **Graded Visual Magnitude Encoding**: Every constellation plate (`CelStarPlate`) scales star radii strictly by Bayer apparent magnitude (`Mag 1` through `Mag 6`) and preserves readable Greek star designations (`α`, `β`, `γ`, `δ`), refusing arbitrary undifferentiated dots.
4. **Coordinate & Epoch Honesty**: Every folio declares its plate number (`TABULA XXIV`), coordinate epoch (`EPOCH J1687`), Right Ascension (`05h 55m 10s`), and Declination (`+07° 24' 25"`) in aligned tabular monospace (`.cel-mono`).
5. **Dual-Polarity Observatory & Archival Vellum Parity**: Dark Mode (`.dark`, default) immerses readers in a candle-lit midnight observatory dome; Light Mode (`:root`) faithfully reproduces printed copperplate vellum folios (`#F5EEDB`) with every single pair verified `>= 4.82:1` WCAG 2.1 AA.

---

## 2. Color & Surface Hierarchy (Dual-Polarity Token Table)

Both **Aged Celestial Vellum Folio (`:root`, Light Mode)** and **Deep Midnight Indigo Star-Field (`.dark`, default Dark Mode)** define a complete semantic token scale matching `tokens.css` verbatim, mathematically verified across all surfaces, recessed ephemeris wells, button hover fills, and alpha-composited badges.

| Token                   | `:root` (Aged Vellum Light)                                                  | `.dark` (Midnight Star-Field — Default)                               | Uranographic Material & Role                                                |
| :---------------------- | :--------------------------------------------------------------------------- | :-------------------------------------------------------------------- | :-------------------------------------------------------------------------- |
| `--cel-bg`              | `#f5eedb` (Aged Celestial Vellum)                                            | `#0b1224` (Deep Midnight Indigo Star-Field)                           | Primary star-atlas canvas applied to `.cel-root`                            |
| `--cel-bg-surface`      | `#ebe1c8` (Copperplate Margin Vellum)                                        | `#111c36` (Planisphere Dome Chamber)                                  | Secondary folio margins, filter rails, and catalog headers                  |
| `--cel-bg-elevated`     | `#fbf7ec` (Illuminated Star Plate)                                           | `#182647` (Brass Astrolabe Plate)                                     | Elevated folio cards (`.cel-folio`), drawers, and inspection sheets         |
| `--cel-bg-ecliptic`     | `#e5ebf2` (Celestial Equator Wash)                                           | `#142342` (Zodiacal Ecliptic Band)                                    | Highlighted ecliptic telemetry bands and active observatory strips          |
| `--cel-bg-recess`       | `#e1d6ba` (Recessed Ephemeris Well)                                          | `#070c19` (Zenith Deep Void)                                          | Recessed star-chart wells, empty states, and switch tracks (`.cel-recess`)  |
| `--cel-ink`             | `#161c2c` (Indigo-Gall Copperplate Ink)                                      | `#f4eedb` (Starlight Vellum Ivory)                                    | Primary constellation headings, Bayer star names, and ledger cells          |
| `--cel-ink-secondary`   | `#2f384e` (Astronomer Gloss Ink)                                             | `#ced7ea` (Constellation Note Silver)                                 | Historical treatise prose, plate commentary, and form descriptions          |
| `--cel-ink-muted`       | `#495267` (RA/Dec Coordinate Ink)                                            | `#9db0d4` (Graticule Coordinate Silver)                               | Right Ascension/Declination ticks and epoch labels (`>= 5.41:1` / `6.82:1`) |
| `--cel-on-ink`          | `#fbf7ec`                                                                    | `#0b1224`                                                             | Inverse foreground strictly paired with `--cel-ink` CTA slabs               |
| `--cel-border`          | `#c7bba0` (Celestial Graticule Hairline)                                     | `#263961` (Star-Field Meridian Seam)                                  | Internal star-catalog row dividers and subtle plate rules                   |
| `--cel-border-strong`   | `#6b624d` (Engraved Plate Border)                                            | `#4b6594` (Planisphere Frame Rule)                                    | Outer `.cel-folio` borders, brass-rule anchors, and input edges             |
| `--cel-ecliptic`        | `rgba(138, 98, 0, 0.16)`                                                     | `rgba(240, 199, 94, 0.14)`                                            | Delicate celestial meridian & ecliptic graticule mesh (`.cel-graticule-bg`) |
| `--cel-accent`          | `#8a6200` (Brass Astrolabe Gold)                                             | `#f0c75e` (Luminous Astrolabe Gold)                                   | Canonical primary brand accent alias for system exporters                   |
| `--cel-on-accent`       | `#fbf7ec`                                                                    | `#0b1224`                                                             | High-contrast foreground strictly paired with `--cel-accent`                |
| `--cel-gold`            | `#8a6200` (Antique Brass Astrolabe)                                          | `#f0c75e` (Brass Astrolabe Gold)                                      | Primary CTA fill, ecliptic coordinate rings, active toggles, focus rings    |
| `--cel-gold-hover`      | `#6e4e00` (Deep Engraved Brass)                                              | `#f5d580` (Bright Astrolabe Gold)                                     | Hover/active fill for primary brass actions (`7.13:1` L / `13.06:1` D)      |
| `--cel-gold-text`       | `#6b4b00` (AA Antique Brass Ink)                                             | `#f3cf72` (AA Starlight Brass Ink)                                    | AA-verified brass links, Bayer designations, and soft gold badges           |
| `--cel-on-gold`         | `#fbf7ec`                                                                    | `#0b1224`                                                             | Foreground ink strictly paired with `--cel-gold` button fills               |
| `--cel-gold-soft`       | `rgba(138, 98, 0, 0.12)`                                                     | `rgba(240, 199, 94, 0.15)`                                            | Warm brass wash for ecliptic tags and active star rows                      |
| `--cel-indigo`          | `#1e376d` (Hevelius Planisphere Indigo)                                      | `#88b8fa` (Starlight Magnitude Blue)                                  | Secondary celestial action fill and spectral-class star badges              |
| `--cel-indigo-hover`    | `#152852`                                                                    | `#a4cafe`                                                             | Hover/active tone for planisphere indigo controls                           |
| `--cel-indigo-text`     | `#1b3366` (AA Planisphere Ink)                                               | `#9dc5fc` (AA Magnitude Blue Ink)                                     | AA-verified spectral labels and soft indigo badges                          |
| `--cel-on-indigo`       | `#fbf7ec`                                                                    | `#0b1224`                                                             | Foreground ink strictly paired with `--cel-indigo` fills                    |
| `--cel-indigo-soft`     | `rgba(30, 55, 109, 0.11)`                                                    | `rgba(136, 184, 250, 0.16)`                                           | Cool starlight wash for hemisphere and spectral tags                        |
| `--cel-crimson`         | `#9c2824` (Ecliptic Transit Vermilion)                                       | `#ff847c` (Perihelion Mars Vermilion)                                 | Transit anomaly highlights and validation error borders                     |
| `--cel-crimson-hover`   | `#7d1e1b`                                                                    | `#ff9e98`                                                             | Hover/active tone for transit crimson controls                              |
| `--cel-crimson-text`    | `#87211d` (AA Transit Vermilion Ink)                                         | `#ff9c96` (AA Mars Vermilion Ink)                                     | AA-verified `role="alert"` validation copy and red-giant tags               |
| `--cel-on-crimson`      | `#fbf7ec`                                                                    | `#0b1224`                                                             | Foreground ink strictly paired with `--cel-crimson` fills                   |
| `--cel-crimson-soft`    | `rgba(156, 40, 36, 0.11)`                                                    | `rgba(255, 132, 124, 0.16)`                                           | Subtle vermilion wash for transit warnings and error banners                |
| `--cel-verdigris`       | `#1f5c52` (Comet Ephemeris Verdigris)                                        | `#6dd4bf` (Nebula Opal Verdigris)                                     | Verified ephemeris status fill and calibration confirmations                |
| `--cel-verdigris-hover` | `#16473f`                                                                    | `#8be0cf`                                                             | Hover/active tone for ephemeris verdigris controls                          |
| `--cel-verdigris-text`  | `#1a4f46` (AA Comet Verdigris Ink)                                           | `#82ddcb` (AA Nebula Opal Ink)                                        | AA-verified observation-confirmed badges and notices                        |
| `--cel-on-verdigris`    | `#fbf7ec`                                                                    | `#0b1224`                                                             | Foreground ink strictly paired with `--cel-verdigris` fills                 |
| `--cel-verdigris-soft`  | `rgba(31, 92, 82, 0.11)`                                                     | `rgba(109, 212, 191, 0.16)`                                           | Soft verdigris tint for verified star-catalog entries                       |
| `--cel-shadow-folio`    | `0 10px 24px -16px rgba(22, 28, 44, 0.25), 0 1px 3px rgba(22, 28, 44, 0.09)` | `0 16px 34px -16px rgba(0, 0, 0, 0.78), 0 2px 6px rgba(0, 0, 0, 0.5)` | Dignified engraved copperplate folio elevation                              |
| `--cel-shadow-recess`   | `inset 0 2px 6px rgba(22, 28, 44, 0.1)`                                      | `inset 0 2px 8px rgba(0, 0, 0, 0.62)`                                 | Deep recessed observatory well (`.cel-recess`)                              |

---

## 3. Typography & CJK Discipline

Seventeenth-century uranographies unite four calibrated editorial voices: **inscribed Latin capitals (`Cinzel`)** for grand constellation plate cartouches (`ORIONIS`, `URSA MAJOR`), **baroque engraving serif (`Cormorant Garamond`)** for classical astronomical treatises and italicized stellar commentary, **clean scientific UI sans (`IBM Plex Sans`)** for dense observatory tables and bilingual notes, and **tabular monospace (`JetBrains Mono`)** for Right Ascension, Declination, and visual magnitude figures.

| Role                        | Token / Class                         | Scale & Leading           | Weight & Tracking                          | Uranographic Usage                                                 |
| :-------------------------- | :------------------------------------ | :------------------------ | :----------------------------------------- | :----------------------------------------------------------------- |
| **Cartouche Capitals**      | `--cel-font-display` (`.cel-display`) | `22px–42px` / `1.08–1.20` | `600–800`, `0.03em–0.06em`                 | Constellation plate headers (`ORIONIS`), observatory crests        |
| **Treatise Book Serif**     | `--cel-font-serif` (`.cel-serif`)     | `17px–28px` / `1.28–1.48` | `500–700`, italic supported                | Classical star commentary, Latin designations, plate subheadings   |
| **Observatory UI Sans**     | `--cel-font-sans`                     | `13px–15px` / `1.60–1.68` | `400–600`, `0`                             | Ephemeris remarks, filter tabs, validation copy, form explanations |
| **RA/Dec & Magnitude Mono** | `--cel-font-mono` (`.cel-mono`)       | `10px–13px` / `1.40`      | `400–700`, `0.08em–0.14em`, `tabular-nums` | Right Ascension (`05h 55m`), Declination (`+07° 24'`), `mV 0.42`   |

### Exact Font Stacks (`tokens.css`)

- `--cel-font-display`: `"Cinzel", "Noto Serif SC", "PingFang SC", "Hiragino Sans GB", Georgia, serif`
- `--cel-font-serif`: `"Cormorant Garamond", "Noto Serif SC", "PingFang SC", "Hiragino Sans GB", Georgia, serif`
- `--cel-font-sans`: `"IBM Plex Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--cel-font-mono`: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace`
- All web fonts load via `brand.json` Google Fonts URLs with `display=swap`; zero `@import` directives exist in `tokens.css` and zero local binary font assets are included.

### Bilingual (`zh` / `en`) Typesetting Rules

1. **CJK Constellation Titles**: When displaying Chinese star names and treatises (e.g., `参宿四 · 猎户座铜版全图`) inside `.cel-display` or `.cel-serif`, keep `leading-[1.24]` and balanced letter-spacing (`0.02em–0.05em`) so `Noto Serif SC` carries the same gravitas as `Cinzel` Latin capitals.
2. **Tabular Ephemeris Columns**: Lock every sexagesimal celestial coordinate (`05h 55m 10s`, `+07° 24' 25"`), visual magnitude (`mV +0.42`), and sidereal time (`LST 06h 00m`) in `.cel-mono` (`font-variant-numeric: tabular-nums`) so rows never shift horizontally during live filtering.
3. **Bayer Greek Legibility**: Pair Greek letters (`α Ori`, `β Ori`, `γ Cyg`) cleanly with `.cel-mono` or `.cel-serif` at `>= 12px` so both light vellum and dark star-field views stay crisp across all DPI densities.

---

## 4. Layout Rhythm, Geometry & 390px Mobile Safety

1. **Engraved Copperplate Folio Framing (`.cel-folio`)**: Major observatory panels use crisp `1px` `--cel-border-strong` boundaries, `2px` trimmed corners (`--cel-radius-folio: 2px`), `.cel-brass-rule` astrolabe double fillets, and Right Ascension / Declination corner headers.
2. **Celestial Graticule Backdrop (`.cel-graticule-bg`)**: Page roots layer a faint `56px × 56px` `--cel-ecliptic` meridian mesh and a soft zenith brass tint over `--cel-bg`, suggesting an open celestial sphere without dimming typography contrast.
3. **Observatory Spread Proportions**: Landing and planisphere workbench layouts organize on `7 / 5` desktop grids (`lg:grid-cols-12`) with `20px–24px` (`gap-5` / `gap-6`) gutters, showcasing wide SVG constellation plates beside calibrated brass astrolabe dials and Bayer magnitude keys.
4. **390px & 540px Mobile Safety Guarantees**:
   - Every view root declares `<div className="cel-root min-h-full w-full overflow-x-hidden">`.
   - Every flex and grid child specifies `min-w-0` so long RA/Dec coordinates and bilingual constellation titles wrap cleanly without widening the viewport.
   - Multi-column Bayer star catalogues wrap inside `<div className="overflow-x-auto">` with an explicit inner minimum table width (`min-w-[560px]`), confining horizontal scroll strictly inside the folio frame.
   - Toolbar rows, constellation switches, and tabs wrap cleanly (`flex-wrap`) with `>= 34px–44px` tap targets.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **`CelAstrolabeSeal`**: Clean-room Uranographia Meridian Observatory emblem uniting concentric brass armillary rings, tilted ecliptic arc, and four-point polar star.
- **`CelIcon`**: Standardized `lucide-react` wrapper enforcing `--cel-icon-stroke` (`1.45px`) copperplate burin stroke across `xs` (`14px`), `sm` (`16px`), `md` (`18px`), and `lg` (`22px`) tiers.
- **`CelAstrolabeDial`**: Pure-SVG brass astrolabe coordinate dial featuring graduated `0h–24h` sidereal hours, tilted `23.5°` ecliptic ring, and smooth rotation driven by live Local Sidereal Time.
- **`CelMagnitudeScale`**: Authentic six-tier Bayer apparent visual magnitude key (`Mag I` through `Mag VI`) illustrating exact engraved star diameters from first-magnitude giants down to faint naked-eye stars.
- **`CelStarPlate`**: Six clean-room pure-SVG 17th-century copperplate star-magnitude plates (`orion-folio`, `ursa-major-borealis`, `cygnus-milky-way`, `cassiopeia-zenith`, `zodiac-ecliptic-ring`, `southern-hemisphere`) supporting live limiting magnitude filtering (`1.0–6.0`), ecliptic coordinate ring toggle, asterism line toggle, and sidereal rotation offset.
- **`CelAtlasFrame`**: Signature copperplate atlas folio displaying plate number (`TABULA XXIV`), RA/Dec coordinate string, `.cel-brass-rule` divider, and tinted header band (`midnight`, `ecliptic`, or `surface`).
- **`CelButton`**: Trimmed `2px` (`--cel-radius-control`) observatory control in six semantic variants (`gold`, `indigo`, `crimson`, `verdigris`, `ink`, `folio`), three sizes (`sm`, `md`, `lg`), and accessible `loading` state (`aria-busy="true"`).
- **`CelInput`**: Precision ephemeris/charter input with optional monospace prefix badge, `focus-visible` brass gold outline, and `aria-invalid="true"` + `role="alert"` crimson validation feedback.
- **`CelBadge`**: Crisp `2px` celestial catalogue stamp in six semantic tones (`gold`, `indigo`, `crimson`, `verdigris`, `ink`, `folio`).
- **`CelTabs`, `CelSwitch` & `CelLoader`**: Tabbed sky-region selectors with `2px` bottom brass rules, recessed `.cel-recess` toggle switches, and an `1800ms` meridian sweep bar (`.cel-meridian-sweep`).

### Seven-State Interaction Matrix

| Component       | Default                                                         | Hover                                 | Active / Focus-Visible                                                      | Disabled / Loading / Error                                                                        |
| :-------------- | :-------------------------------------------------------------- | :------------------------------------ | :-------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------ |
| **`CelButton`** | `1px` `--cel-border-strong`, `2px` copperplate corner           | Shifts smoothly to `-hover` (`180ms`) | Subtle downward click; `2px` `--cel-gold` outline (`2px` offset)            | `disabled`: `opacity: 0.45`, `cursor-not-allowed`; `loading`: `aria-busy="true"` + inline spinner |
| **`CelInput`**  | `--cel-bg-elevated`, `1px` `--cel-border-strong`, recessed well | Border strengthens                    | `2px solid var(--cel-gold)` focus outline                                   | `error`: `--cel-crimson` border + `role="alert"` message in `--cel-crimson-text`                  |
| **`CelSwitch`** | `.cel-recess` zenith track, `1px` `--cel-border-strong`         | Border shifts to `--cel-gold`         | Active track fills `--cel-gold`; starlight thumb glides smoothly (`340ms`)  | `disabled`: `opacity: 0.45`, `cursor-not-allowed`                                                 |
| **`CelTabs`**   | `--cel-bg-surface`, `1px` `--cel-border`                        | Label sharpens to `--cel-ink`         | Active tab lifts to `--cel-bg-elevated` with `2px` `--cel-gold` bottom rule | `focus-visible`: `2px` `--cel-gold` outline                                                       |

### Brass Astrolabe Gear Motion (`--cel-ease-celestial`)

| Token             | Value                                            | Astronomical Behavior                                                                |
| :---------------- | :----------------------------------------------- | :----------------------------------------------------------------------------------- |
| `--cel-dur-tick`  | `180ms` with `cubic-bezier(0.22, 0.62, 0.36, 1)` | Crisp degree-tick focus, button state shifts, and border updates (`.cel-transition`) |
| `--cel-dur-orbit` | `340ms` with `cubic-bezier(0.22, 0.62, 0.36, 1)` | Geared astrolabe ring rotation, sidereal dial turns, and switch glides               |
| `--cel-dur-plate` | `500ms` with `cubic-bezier(0.22, 0.62, 0.36, 1)` | Ceremonial constellation plate emerge reveal (`.cel-plate-emerge`)                   |

Under `@media (prefers-reduced-motion: reduce)`, all transitions and keyframes (`.cel-transition`, `.cel-plate-emerge`, `.cel-meridian-sweep`) drop to `0.01ms` immediately.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background pair across midnight indigo star-fields, elevated brass plates, aged celestial vellum, recessed ephemeris wells, and alpha-composited badge washes is mathematically verified at or above **WCAG 2.1 AA (`>= 4.82:1`)**:

- **Deep Midnight Indigo Star-Field (`.dark`, Default Dark Mode)**:
  - Starlight vellum ivory `--cel-ink` (`#f4eedb`) on `--cel-bg` (`#0b1224`) = **`16.07:1`** (AAA).
  - Muted coordinate silver `--cel-ink-muted` (`#9db0d4`) on `--cel-bg` (`#0b1224`) = **`8.52:1`** (AAA) and on `--cel-bg-elevated` (`#182647`) = **`6.82:1`** (AA+).
  - Brass Astrolabe Gold: `--cel-on-gold` (`#0b1224`) on `--cel-gold` (`#f0c75e`) = **`11.57:1`** (`13.06:1` on `--cel-gold-hover`); `--cel-gold-text` (`#f3cf72`) exceeds **`9.0:1`** across all dark star-field plates.
  - Supporting Star-Field Accents: `--cel-on-indigo` on `--cel-indigo` (`#88b8fa`) = **`9.13:1`**; `--cel-on-crimson` on `--cel-crimson` (`#ff847c`) = **`7.85:1`** (`5.74:1` inside `--cel-crimson-soft` over elevated); `--cel-on-verdigris` on `--cel-verdigris` (`#6dd4bf`) = **`10.50:1`**.
- **Aged Celestial Vellum Folio (`:root`, Light Mode)**:
  - Primary indigo-gall ink `--cel-ink` (`#161c2c`) on `--cel-bg` (`#f5eedb`) = **`14.67:1`** (AAA); secondary ink `--cel-ink-secondary` (`#2f384e`) on `--cel-bg` = **`10.09:1`** (AAA).
  - Muted RA/Dec ink `--cel-ink-muted` (`#495267`) on `--cel-bg` (`#f5eedb`) = **`6.75:1`** (AA+) and on recessed ephemeris well `--cel-bg-recess` (`#e1d6ba`) = **`5.41:1`** (AA+).
  - Antique Brass Astrolabe & Accents: `--cel-on-gold` (`#fbf7ec`) on `--cel-gold` (`#8a6200`) = **`5.13:1`** (`7.13:1` on `--cel-gold-hover`); `--cel-gold-text` (`#6b4b00`) on `--cel-bg` = **`6.89:1`** and **`4.82:1`** even when composited inside `--cel-gold-soft` over recessed vellum; `--cel-on-indigo` on `--cel-indigo` = **`10.76:1`**; `--cel-on-crimson` on `--cel-crimson` = **`7.15:1`**; `--cel-on-verdigris` on `--cel-verdigris` = **`7.24:1`**.
- **Light/Dark Luminance Separation**: Aged vellum `#f5eedb` (`L = 0.857`) vs. midnight indigo star-field `#0b1224` (`L = 0.006`) achieves an unambiguous **`0.850`** polarity separation.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** turn Astronomical Star Atlas into a neon purple sci-fi galaxy dashboard — strictly prohibit `#000000` voids, glowing `#a855f7` nebula blurs, lens flares, or blinking arcade particle fields.
2. **DO NOT** use pillowy `rounded-2xl` / `rounded-3xl` floating cards or translucent `backdrop-blur` glass sheets — copperplate folios use `2px` trimmed edges (`--cel-radius-folio`) and crisp `1px` engraved frames (`.cel-folio`).
3. **DO NOT** scatter undifferentiated dots of equal size across star plates — always grade stellar radii across Bayer's `Mag I–VI` visual magnitude hierarchy with readable Greek designations.
4. **DO NOT** render Right Ascension, Declination, sidereal hours, or magnitude decimals in proportional sans-serif — always enforce `.cel-mono` (`tabular-nums`) for rock-solid ephemeris alignment.
5. **DO NOT** hardcode raw polarity-breaking hex values in interactive TSX scenes (`primitives.tsx` or `examples/*.tsx`); route every star-field, brass fillet, and star-magnitude fill strictly through `--cel-*` tokens so Dark default and Vellum Light swap cleanly.
6. **DO NOT** omit `min-w-0` on folio grid columns or `overflow-x-auto` on Bayer star tables — every scene must remain completely free of horizontal page scroll at `390px`.
7. **DO NOT** embed copyrighted rare-book museum scans or third-party planetarium tiles — compose every celestial plate clean-room via `CelStarPlate` under the fictional _Uranographia Meridian Observatory (UMO-1687)_.
