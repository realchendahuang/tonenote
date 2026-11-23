# DESIGN.md — Pop Art Ben-Day (`pop-art-benday`)

> Clean-room historical visual movement design system celebrating **1960s Roy Lichtenstein & Andy Warhol New York gallery screenprints, the mechanical Ben-Day halftone dot process, and bold primary-color serigraph editions** — engineered for bilingual (`zh` / `en`) contemporary art galleries, silkscreen edition archives, printmaking separation studios, exhibition landing pages, and unapologetically graphic editorial interfaces.

---

## 1. Philosophy & Visual Thesis: Magnified Ben-Day Halftone Screens, 3px India Ink Keyplates & 1960s Gallery Serigraphy

In the early 1960s, New York Pop Art radically inverted the hierarchy between fine art and commercial mechanical printing. **Roy Lichtenstein** took the industrial **Ben-Day dot screen** — small evenly spaced mechanical dots originally invented by Benjamin Henry Day Jr. in 1879 to shade cheap newspaper pulp with fewer ink plates — and magnified it onto six-foot museum canvases, turning invisible commercial print grain into monumental graphic architecture. Simultaneously, **Andy Warhol** turned **multi-pass silkscreen printing** into serialized gallery editions, pulling identical high-contrast keyplates across shifting colorways of primary cobalt, pop vermilion, canary yellow, and vibrant magenta on stark white museum walls.

**Pop Art Ben-Day (`pop-art-benday`)** distills that exact 1960s New York gallery printmaking syntax into a disciplined, modern UI movement. Every surface behaves like a hand-pulled museum serigraph mounted on stark gallery white (`#ffffff`) or archival rag proof stock (`#f5f3ec`): zero soft blurry shadows, zero delicate pastel gradients, and zero rounded pill bubbles. Panels lock inside crisp **`3px` India ink keyplate borders (`--bdy-border-strong`)** at razor-sharp `0px` corners, elevated by hard offset shadows (`--bdy-shadow-frame`) or layered Ben-Day halftone shadow plates (`.bdy-halftone-plate`). Shading never relies on airbrushed CSS gradients — instead, pure-CSS **staggered 45° radial Ben-Day dot screens** (`.bdy-benday-cobalt`, `.bdy-benday-vermilion`, `.bdy-benday-canary`, `.bdy-benday-ink`, `.bdy-benday-coarse`) modulate density and chromatic energy just like real screenprinting films.

When an exhibition transitions to evening gallery openings, **Midnight Exhibition Room Mode (`.dark`)** shifts the room onto deep charcoal-navy slate (`#111318` / `#191d26` / `#222733`), inverting the `3px` keyplate borders into stark gallery chalk (`#f7f5ee`), lighting offset shadows in luminous canary (`#f6c90e`) and cobalt (`#72a8ff`), and holding every single text, button, and badge strictly above WCAG 2.1 AA contrast.

### Pop Art Ben-Day vs. Manga Halftone Pop & 1980s Memphis Pop (Mandatory Distinction)

Because Pop Art shares cultural adjacency with neighboring `art-pop` movements, strict visual boundaries keep `pop-art-benday` unmistakably 1960s New York gallery serigraphy:

| Dimension                    | Pop Art Ben-Day (`pop-art-benday`)                                                                                                                                        | Manga Halftone Pop (`manga-pop` — Separate)                                       | Memphis Pop (`memphis-pop` — Separate)                                      |
| :--------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :-------------------------------------------------------------------------------- | :-------------------------------------------------------------------------- |
| **Historical Lineage**       | **1960s New York Pop Art galleries**: Lichtenstein Ben-Day canvases & Warhol silkscreen editions                                                                          | Japanese weekly manga anthologies, G-pen inking, 60 LPI gray screentones          | 1980s Milan postmodern laminates (Ettore Sottsass, Nathalie Du Pasquier)    |
| **Chromatic Grammar**        | **CMYK-inspired gallery primaries**: Primary Cobalt (`#144bb8`), Pop Vermilion (`#c81d1d`), Canary Yellow (`#f6c90e`), Screenprint Magenta (`#ad1457`) on stark `#ffffff` | Monochrome ink & off-white comic paper punctuated by scarlet SFX shouts           | Pastel-bright coral, mint teal, butter cream, and playful terrazzo confetti |
| **Graphic Pattern Language** | **Staggered 45° chromatic Ben-Day dot screens**, CMYK registration crosshairs, 2×2 serialized colorway grids                                                              | Radial action speedlines, skewed `-3deg` action ribbons, jagged speech starbursts | Wavy squiggles, diagonal zebra stripes, confetti triangles, and polka dots  |
| **Typography Voice**         | **Bold 1960s commercial display (`Archivo Black`)** + mid-century catalog neo-grotesque (`Work Sans`) + tabular edition mono (`IBM Plex Mono`)                            | Hand-lettered comic cover display (`Bangers`) + dynamic SFX onomatopoeia          | Quirky postmodern grotesque (`Bricolage Grotesque`)                         |
| **Framing Geometry**         | **Thick `3px` India ink gallery frames (`0px` corners)** with solid offset shadows & halftone shadow plates                                                               | Asymmetric comic koma panel gutters (`2.5px`) & RTL page rhythm                   | Rounded playful stickers, arched totems, and `2px` bouncy spring cards      |

### Non-Negotiable Pop Art Ben-Day Laws

1. **Stark Gallery White & Deep Midnight Polarity**: Never muddy light canvases with muddy vintage beige or beige newspaper pulp; 1960s gallery serigraphs sit crisp against `#ffffff` museum walls and `#f5f3ec` cotton rag proof sheets, inverting cleanly to `#111318` midnight gallery rooms in Dark Mode.
2. **Canary Yellow Strictly Locked to `#111111` India Ink**: Canary Yellow (`#f6c90e`) is a pillar of Pop Art energy, yet pairing white text on yellow destroys readability. Always pair `--bdy-canary` exclusively with `--bdy-on-canary` (`#111111`), delivering a rock-solid **`11.94:1` (AAA)** contrast ratio in BOTH Light and Dark modes.
3. **Pure-CSS Ben-Day Dots Over Gradients & Raster Noise**: Express depth, background modulation, and shadow relief through staggered 45° radial Ben-Day dot screens (`.bdy-benday-*`) and hard offset shadows (`--bdy-shadow-frame`), never smooth blurred SaaS box shadows or frosted glass.
4. **3px Uniform India Ink Keyplates (`0px` Corners)**: Every card, button, input, and silkscreen plate asserts an unambiguous `3px` (`--bdy-border-width`) or `2px` uniform ink outline at sharp `0px` corners (`--bdy-radius-frame`), mirroring physical serigraph keyplate outlines.
5. **Color-Separation & Edition Honesty**: Printmaking metadata — edition fraction (`ED. 14/50`), screen pass count (`4-SCREEN`), Ben-Day pitch (`45° · 12PX`), and CMYK registration crosshairs (`BdyRegistrationBar`) — anchors every screen in authentic 1960s print-studio craft.

---

## 2. Color & Surface Hierarchy (Dual-Polarity Token Table)

Both **Stark 1960s Gallery White (`:root`, default Light Mode)** and **Midnight Exhibition Room (`.dark`)** maintain complete semantic parity under the strict `--bdy-*` prefix. Every token row below matches `tokens.css` verbatim with zero drift:

| Token                   | `:root` (Gallery Print White)       | `.dark` (Midnight Gallery)            | Silkscreen Material & UI Role                                         |
| :---------------------- | :---------------------------------- | :------------------------------------ | :-------------------------------------------------------------------- |
| `--bdy-bg`              | `#ffffff` (Gallery Stark White)     | `#111318` (Midnight Exhibition Slate) | Primary page canvas (`.bdy-root`)                                     |
| `--bdy-bg-surface`      | `#f5f3ec` (Rag Proofing Stock)      | `#191d26` (Dark Gallery Pedestal)     | Secondary filter trays, catalog headers, and table heads              |
| `--bdy-bg-elevated`     | `#ffffff` (Mounted Serigraph Sheet) | `#222733` (Illuminated Frame Panel)   | Framed `.bdy-frame` cards, wall plaques, and inputs                   |
| `--bdy-bg-recess`       | `#eae6da` (Recessed Ink Well)       | `#0a0c10` (Deep Printmaking Pit)      | Recessed switch channels, empty vaults, and loader tracks             |
| `--bdy-bg-canary`       | `#fff4bd` (Canary Proof Wash)       | `#2e2812` (Nocturnal Ochre Glow)      | Tinted canary highlight strip for gallery headers                     |
| `--bdy-ink`             | `#111111` (India Ink Keyplate)      | `#f7f5ee` (Gallery Chalk White)       | Primary headlines, frame titles, and keyplate strokes                 |
| `--bdy-ink-secondary`   | `#2a2a2e` (Catalog Body Ink)        | `#d2d0c8` (Secondary Gallery Chalk)   | Curatorial prose, print descriptions, and ledger values               |
| `--bdy-ink-muted`       | `#4d4d54` (Registration Pencil)     | `#a3a6b2` (Muted Exhibition Slate)    | Edition numbers, LPI readouts, and helper hints                       |
| `--bdy-on-ink`          | `#ffffff`                           | `#111318`                             | Inverse foreground strictly inside `--bdy-ink` slabs                  |
| `--bdy-border`          | `#c9c4b6` (Rag Divider Rule)        | `#3a4152` (Inner Seam Rule)           | Internal ledger row separators and plaque dividers                    |
| `--bdy-border-strong`   | `#111111` (3px India Ink Rule)      | `#f7f5ee` (3px Luminous Keyplate)     | Outer `.bdy-frame` borders, button frames, and input boxes            |
| `--bdy-dot-ink`         | `rgba(17, 17, 17, 0.14)`            | `rgba(247, 245, 238, 0.12)`           | Neutral Ben-Day dot screen channel (`.bdy-benday-ink`)                |
| `--bdy-dot-cobalt`      | `rgba(20, 75, 184, 0.24)`           | `rgba(114, 168, 255, 0.22)`           | Cobalt Ben-Day dot screen channel (`.bdy-benday-cobalt`)              |
| `--bdy-dot-vermilion`   | `rgba(200, 29, 29, 0.22)`           | `rgba(255, 122, 117, 0.22)`           | Vermilion Ben-Day dot screen channel (`.bdy-benday-vermilion`)        |
| `--bdy-dot-canary`      | `rgba(246, 201, 14, 0.48)`          | `rgba(246, 201, 14, 0.24)`            | Canary Ben-Day dot screen channel (`.bdy-benday-canary`)              |
| `--bdy-accent`          | `#144bb8` (Primary Cobalt)          | `#72a8ff` (Luminous Cobalt)           | Canonical primary brand accent alias for system exports               |
| `--bdy-on-accent`       | `#ffffff`                           | `#0a0c10`                             | High-contrast ink strictly paired with `--bdy-accent`                 |
| `--bdy-cobalt`          | `#144bb8` (Primary Cobalt)          | `#72a8ff` (Gallery Electric Cobalt)   | Primary CTA fill, active switch tracks, and focus rings               |
| `--bdy-cobalt-hover`    | `#0f3a91` (Deep Cobalt Hover)       | `#91bcff` (Bright Cobalt Hover)       | Hover/active press fill for cobalt actions                            |
| `--bdy-cobalt-text`     | `#1242a3` (AA Cobalt Text Ink)      | `#8cb9ff` (AA Midnight Cobalt Ink)    | AA-verified cobalt links, edition codes, and active badges            |
| `--bdy-on-cobalt`       | `#ffffff`                           | `#0a0c10`                             | Foreground ink strictly paired with `--bdy-cobalt` fills              |
| `--bdy-cobalt-soft`     | `rgba(20, 75, 184, 0.11)`           | `rgba(114, 168, 255, 0.16)`           | Soft cobalt tint for primary colorway edition tags                    |
| `--bdy-vermilion`       | `#c81d1d` (Pop Vermilion)           | `#ff7a75` (Midnight Pop Coral)        | Secondary bold Pop CTA fill and form validation error borders         |
| `--bdy-vermilion-hover` | `#a31616`                           | `#ff9691`                             | Hover/active fill for vermilion screenprint buttons                   |
| `--bdy-vermilion-text`  | `#b31919` (AA Vermilion Ink)        | `#ff948f` (AA Midnight Coral Ink)     | AA-verified vermilion alerts (`role="alert"`) and proof marks         |
| `--bdy-on-vermilion`    | `#ffffff`                           | `#0a0c10`                             | Foreground ink strictly paired with `--bdy-vermilion` fills           |
| `--bdy-vermilion-soft`  | `rgba(200, 29, 29, 0.11)`           | `rgba(255, 122, 117, 0.16)`           | Translucent red screen wash for sold-out and alert stamps             |
| `--bdy-canary`          | `#f6c90e` (Canary Yellow)           | `#f6c90e` (Canary Yellow)             | Iconic Pop Art headline slab & CTA block (`11.94:1` AAA w/ `#111111`) |
| `--bdy-canary-hover`    | `#e5b800`                           | `#ffda3d`                             | Hover/active state for canary callout buttons                         |
| `--bdy-canary-text`     | `#7a5b00` (AA Amber-Canary Ink)     | `#f6c90e` (AA Luminous Canary)        | AA-verified canary-family text on white or dark surfaces              |
| `--bdy-on-canary`       | `#111111`                           | `#111111`                             | Mandatory India-ink foreground strictly paired with `--bdy-canary`    |
| `--bdy-canary-soft`     | `rgba(246, 201, 14, 0.24)`          | `rgba(246, 201, 14, 0.16)`            | Warm canary tint for artist-proof tags                                |
| `--bdy-magenta`         | `#ad1457` (Screenprint Magenta)     | `#ff82ba` (Luminous Magenta)          | Warhol-inspired silkscreen magenta colorway action fill               |
| `--bdy-magenta-hover`   | `#8c0f46`                           | `#ffa1cb`                             | Hover/active fill for magenta controls                                |
| `--bdy-magenta-text`    | `#9b114d` (AA Magenta Ink)          | `#ff98c6` (AA Night Magenta Ink)      | AA-verified magenta exhibition tags and screen channel labels         |
| `--bdy-on-magenta`      | `#ffffff`                           | `#0a0c10`                             | Foreground ink strictly paired with `--bdy-magenta` fills             |
| `--bdy-magenta-soft`    | `rgba(173, 20, 87, 0.11)`           | `rgba(255, 130, 186, 0.16)`           | Translucent magenta tint for secondary print editions                 |
| `--bdy-kelly`           | `#0f6a5e` (Registration Kelly)      | `#56dec8` (Luminous Kelly-Cyan)       | Verified registration fill and archival confirmation CTA              |
| `--bdy-kelly-hover`     | `#0b5249`                           | `#7ae8d6`                             | Hover/active fill for kelly confirmation controls                     |
| `--bdy-kelly-text`      | `#0d5d52` (AA Kelly Ink)            | `#6ee5d2` (AA Night Kelly Ink)        | AA-verified proof-approved notices and registration status            |
| `--bdy-on-kelly`        | `#ffffff`                           | `#0a0c10`                             | Foreground ink strictly paired with `--bdy-kelly` fills               |
| `--bdy-kelly-soft`      | `rgba(15, 106, 94, 0.11)`           | `rgba(86, 222, 200, 0.16)`            | Soft cyan-kelly tint for edition-verified badges                      |
| `--bdy-shadow-frame`    | `5px 5px 0 #111111`                 | `5px 5px 0 #f6c90e`                   | Zero-blur graphic offset shadow for `.bdy-frame` gallery cards        |
| `--bdy-shadow-control`  | `3px 3px 0 #111111`                 | `3px 3px 0 #72a8ff`                   | Crisp tactile press shadow for buttons and badges                     |
| `--bdy-shadow-cobalt`   | `5px 5px 0 #144bb8`                 | `5px 5px 0 #72a8ff`                   | Primary cobalt offset shadow for hero silkscreen plates               |

---

## 3. Typography & CJK Discipline

1960s American Pop Art exhibition posters speak through heavyweight commercial grotesque display typography paired with disciplined museum wall-caption sans-serifs and razor-aligned tabular edition numbering.

| Role                          | Token / Utility                       | Scale & Leading           | Weight & Tracking                          | Gallery & Printmaking Usage                                                        |
| :---------------------------- | :------------------------------------ | :------------------------ | :----------------------------------------- | :--------------------------------------------------------------------------------- |
| **Silkscreen Poster Display** | `--bdy-font-display` (`.bdy-display`) | `26px–52px` / `0.98–1.12` | `800–900`, `-0.015em`                      | Exhibition banners, wall titles, gallery edition headlines                         |
| **Exhibition Catalog Sans**   | `--bdy-font-sans`                     | `13px–15px` / `1.56–1.66` | `500–700`, `0`                             | Curatorial essays, edition notes, filter labels, form copy                         |
| **Edition & Screen Mono**     | `--bdy-font-mono` (`.bdy-mono`)       | `10px–13px` / `1.40`      | `500–700`, `0.08em–0.14em`, `tabular-nums` | Edition fractions (`ED. 14/50`), screen pitch (`45° · 4-SCREEN`), gallery pass IDs |

### Exact Font Stacks (`tokens.css`)

- `--bdy-font-display`: `"Archivo Black", "Work Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--bdy-font-sans`: `"Work Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--bdy-font-mono`: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace`
- All Google Fonts load through `brand.json` with `display=swap`; zero `@import url(...)` rules appear in `tokens.css`, and zero proprietary binary font files are bundled.

### Bilingual (`zh` / `en`) Typesetting Rules

1. **Bold Modern CJK Sans — Zero Songti**: Chinese Pop Art display headlines (`默瑟丝网波普画廊`, `四色本戴套印工坊`) resolve through `Noto Sans SC` `900` / `PingFang SC` heavy sans with `leading-[1.18]`, preserving muscular screenprint silhouette without colliding strokes.
2. **Tabular Edition Telemetry**: Lock edition numbers (`ED. 14/50`), registration pass counts (`4-PASS`), paper weight (`310 GSM`), and gallery catalog IDs (`MSG-64-08`) into `.bdy-mono` (`font-variant-numeric: tabular-nums`) so multi-column edition tables align vertically across both languages.
3. **Uppercase Discipline**: Apply `uppercase` with `tracking-[0.1em]` to Latin silkscreen caption stamps (`EDITION 14/50 · NEW YORK 1964`); keep Chinese badges natural weight without awkward letter-spacing inflation.

---

## 4. Layout Rhythm, Geometry & 390px Mobile Safety

1. **Bold 3px Keyplate Framing (`.bdy-frame`)**: Every major exhibition block, studio panel, and caption plaque locks into `3px` `--bdy-border-strong` outlines (`--bdy-border-width`), `0px` sharp corners (`--bdy-radius-frame`), and solid offset shadows (`--bdy-shadow-frame`), creating unmistakable graphic silhouette on both white and midnight gallery walls.
2. **Offset Halftone Shadow Plates (`.bdy-halftone-plate`)**: Hero artworks and signature callouts may sit atop an `8px × 8px` offset cobalt Ben-Day halftone plate, elevating key prints physically off the gallery wall without soft blur.
3. **Serialized 2×2 Warhol Colorway Grid**: In studio and retrospective views, compose clean `grid-cols-2` quad-print variations with tight `3px` India ink gutters so identical keyplates shift dramatically across Cobalt, Vermilion, Canary, and Magenta screens.
4. **CMYK Color-Separation Strip (`BdyRegistrationBar`)**: Top and bottom gallery rules pair Primary Cobalt, Pop Vermilion, Canary Yellow, and India Ink registration chips with crosshair targets, grounding the screen in real silkscreen press calibration.
5. **390px & 540px Mobile Safety**:
   - Every scene root renders `<div className="bdy-root min-h-full w-full overflow-x-hidden">`, preventing `5px` or `8px` offset shadows from ever causing horizontal document overflow!
   - Every flex and grid child explicitly declares `min-w-0` so bold uppercase headings and edition titles wrap cleanly inside `390px` viewports.
   - Multi-column silkscreen edition ledgers wrap inside `<div className="overflow-x-auto">` with an explicit inner table minimum width (`min-w-[600px]`).
   - Action toolbars use `flex-wrap` and `>= 36px–44px` tap targets with clear `gap-2` breathing space so offset shadows never collide on small screens.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **`BdyGalleryMark`**: Clean-room Mercer Screenprint Gallery (`MSG-64`) geometric registration emblem uniting a 4-quadrant primary color block with a bold India ink crosshair.
- **`BdyIcon`**: Standardized `lucide-react` wrapper enforcing bold `2.25px` (`--bdy-icon-stroke`) silkscreen keyplate weight across `xs` (`14px`), `sm` (`16px`), `md` (`18px`), and `lg` (`22px`) sizes.
- **`BdyRegistrationBar`**: 4-channel silkscreen proof strip displaying Primary Cobalt, Pop Vermilion, Canary Yellow, and Magenta color swatches beside tabular press pass registration crosshairs.
- **`BdyCaptionPlaque`**: Museum gallery wall plaque framed in `2px` `--bdy-border-strong` showing edition serial, title, year, medium (`Screenprint & Ben-Day on 310gsm Rag`), and print dimensions.
- **`BdyPrintPlate`**: Six clean-room 1960s Pop Art pure-SVG silkscreen artworks (`brushstroke-ribbon`, `soup-vessel-pop`, `telephone-burst`, `sunglasses-reflection`, `cmyk-quad-grid`, `gallery-star-callout`) supporting independent Cobalt / Vermilion / Canary / India-Ink screen channel toggles and adjustable SVG Ben-Day dot pitch (`coarse` / `medium` / `fine`).
- **`BdyGalleryFrame`**: Signature `3px`-bordered gallery card with header band tone (`white`, `canary`, `cobalt`, `vermilion`, `surface`), optional pure-CSS Ben-Day screen header wash, and hard offset shadow (`--bdy-shadow-frame`).
- **`BdyButton`**: Zero-radius (`--bdy-radius-control`) `2px` bordered press-snap button in seven variants (`cobalt`, `vermilion`, `canary`, `magenta`, `kelly`, `ink`, `gallery`), three sizes (`sm`, `md`, `lg`), tactile `translate(2px, 2px)` active press snap, and `loading` state (`aria-busy="true"`).
- **`BdyInput`, `BdyBadge`, `BdyTabs`, `BdySwitch` & `BdyLoader`**: Thick-bordered collector inputs with accessible `role="alert"` vermilion validation banners, sharp-cornered color-channel badges, active Canary/Cobalt keyplate tabs, chunky gallery switches, and a crisp `1300ms` silkscreen squeegee loader (`.bdy-squeegee-pass`).

### Seven-State Interaction Matrix

| Component       | Default                                                           | Hover                                | Active / Focus-Visible                                                              | Disabled / Loading / Error                                                                      |
| :-------------- | :---------------------------------------------------------------- | :----------------------------------- | :---------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------- |
| **`BdyButton`** | `2px` `--bdy-border-strong`, `0px` corner, `--bdy-shadow-control` | Shifts to `-hover` pigment (`110ms`) | Snaps `translate(2px, 2px)` eliminating offset shadow; `2px` `--bdy-cobalt` outline | `disabled`: `opacity: 0.45`, `cursor-not-allowed`; `loading`: `aria-busy="true"` + bold spinner |
| **`BdyInput`**  | `--bdy-bg-elevated`, `2px` `--bdy-border-strong`, `0px` corner    | Crisp keyplate edge                  | `2px solid var(--bdy-cobalt)` focus outline (`2px` offset)                          | `error`: `--bdy-vermilion` border + `role="alert"` message in `--bdy-vermilion-text`            |
| **`BdySwitch`** | `.bdy-recess` track, `2px` `--bdy-border-strong`                  | Border shifts to `--bdy-cobalt`      | Active track fills `--bdy-cobalt`; crisp square ink thumb slides (`110ms`)          | `disabled`: `opacity: 0.45`, `cursor-not-allowed`                                               |
| **`BdyTabs`**   | `--bdy-bg-surface`, `2px` `--bdy-border-strong`                   | Label snaps to `--bdy-ink`           | Active tab punches into `--bdy-canary` with `#111111` India ink (`11.94:1` AAA)     | `focus-visible`: `2px` `--bdy-cobalt` outline                                                   |

### Silkscreen Press-Snap Motion (`--bdy-ease-press`)

| Token              | Value                                         | Printmaking Behavior                                                                  |
| :----------------- | :-------------------------------------------- | :------------------------------------------------------------------------------------ |
| `--bdy-dur-snap`   | `110ms` with `cubic-bezier(0.2, 0.9, 0.3, 1)` | Tactile button offset-shadow press collapse and switch thumb snap (`.bdy-transition`) |
| `--bdy-dur-screen` | `220ms` with `cubic-bezier(0.2, 0.9, 0.3, 1)` | Silkscreen color-channel toggles, colorway filters, and tab switches                  |
| `--bdy-dur-plate`  | `340ms` with `cubic-bezier(0.2, 0.9, 0.3, 1)` | Crisp print-registration plate settle (`.bdy-plate-pop`) when swapping artworks       |

All animations and transitions collapse immediately to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background pair across stark gallery white, rag proof stock, recessed wells, canary yellow slabs, Ben-Day tinted badges, and midnight exhibition rooms is mathematically verified via the W3C relative luminance formula at or above **WCAG 2.1 AA (`>= 4.5:1`)**:

- **Stark 1960s Gallery White (`:root`, Light Mode)**:
  - Primary India ink `--bdy-ink` (`#111111`) on `--bdy-bg` (`#ffffff`) = **`18.88:1`** (AAA); `--bdy-on-ink` (`#ffffff`) on `--bdy-ink` = **`18.88:1`** (AAA).
  - Muted pencil `--bdy-ink-muted` (`#4d4d54`) even on the darkest light recess `--bdy-bg-recess` (`#eae6da`) = **`6.72:1`** (AA+).
  - **Canary Yellow AAA Guarantee**: `--bdy-on-canary` (`#111111`) on `--bdy-canary` (`#f6c90e`) = **`11.94:1`** (AAA; **`10.06:1`** on `--bdy-canary-hover`); `--bdy-canary-text` (`#7a5b00`) on `#ffffff` = **`6.32:1`**, on `--bdy-bg-surface` (`#f5f3ec`) = **`5.69:1`**, and inside `--bdy-canary-soft` badge over `--bdy-bg-surface` = **`5.18:1`** (AA+).
  - Primary Cobalt: `--bdy-on-cobalt` (`#ffffff`) on `--bdy-cobalt` (`#144bb8`) = **`7.70:1`** (AAA; **`10.32:1`** hover); `--bdy-cobalt-text` (`#1242a3`) on `#ffffff` = **`9.00:1`** (AAA), on `--bdy-bg-surface` = **`8.10:1`**, and inside `--bdy-cobalt-soft` badge over surface = **`6.82:1`** (AA+).
  - Pop Vermilion, Magenta & Kelly: `--bdy-on-vermilion` (`#ffffff`) on `--bdy-vermilion` (`#c81d1d`) = **`5.75:1`** (**`7.83:1`** hover; **`5.16:1`** inside `--bdy-vermilion-soft`); `--bdy-on-magenta` on `--bdy-magenta` (`#ad1457`) = **`6.97:1`** (**`6.09:1`** inside soft badge); `--bdy-on-kelly` on `--bdy-kelly` (`#0f6a5e`) = **`6.47:1`** (**`5.98:1`** inside soft badge).
- **Midnight Exhibition Room (`.dark`, Dark Mode)**:
  - Gallery chalk `--bdy-ink` (`#f7f5ee`) on `--bdy-bg` (`#111318`) = **`17.03:1`** (AAA); muted slate `--bdy-ink-muted` (`#a3a6b2`) on the lightest dark elevation `--bdy-bg-elevated` (`#222733`) = **`6.16:1`** (AA+).
  - Dark Accents: `--bdy-on-canary` (`#111111`) on `--bdy-canary` (`#f6c90e`) remains **`11.94:1`** (AAA; **`13.80:1`** hover; **`6.52:1`** inside `--bdy-canary-soft`); `--bdy-on-cobalt` (`#0a0c10`) on `--bdy-cobalt` (`#72a8ff`) = **`8.16:1`** (AAA; **`5.57:1`** inside soft badge); `--bdy-on-vermilion` on `--bdy-vermilion` (`#ff7a75`) = **`7.73:1`** (AAA; **`5.43:1`** inside soft badge); `--bdy-on-magenta` on `--bdy-magenta` (`#ff82ba`) = **`8.53:1`** (AAA; **`5.65:1`** inside soft badge); `--bdy-on-kelly` on `--bdy-kelly` (`#56dec8`) = **`11.82:1`** (AAA; **`6.78:1`** inside soft badge).
- **Light/Dark Polarity Luminance Separation**: Stark gallery white `#ffffff` (`L = 1.000`) vs. midnight exhibition dark `#111318` (`L = 0.007`) achieves an unmistakable **`0.993`** luminance separation.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** place white text (`#ffffff`) on Canary Yellow (`#f6c90e`) — yellow surfaces MUST strictly pair with `#111111` (`--bdy-on-canary`) to preserve **`11.94:1` AAA** legibility.
2. **DO NOT** conflate 1960s New York Pop Art Ben-Day with Japanese manga or 1980s Memphis — strictly forbid manga speedlines, `Bangers` SFX bursts, RTL manga koma layouts, 1980s squiggles, or terrazzo pastel confetti.
3. **DO NOT** soften gallery frames with pillowy `rounded-2xl` / `rounded-3xl` corners, `backdrop-blur` glassmorphism, or diffuse gray box shadows — enforce sharp `0px` corners (`--bdy-radius-frame`), bold `3px` India ink borders, and crisp zero-blur offset shadows.
4. **DO NOT** rely on raster `.png` halftone textures or external stock art — render every dot field using pure-CSS staggered radial gradients (`.bdy-benday-*`) and every gallery plate via clean-room SVG (`BdyPrintPlate`).
5. **DO NOT** paint unmuted neon `#ff0000` or `#ffff00` directly under long body copy — confine dense Ben-Day dot fields and saturated primaries to headers, frames, plates, and CTA blocks while keeping reading surfaces crisp (`--bdy-bg` / `--bdy-bg-surface` / `--bdy-bg-elevated`).
6. **DO NOT** hardcode raw polarity-breaking hex values inside interactive TSX scenes (`primitives.tsx` or `examples/*.tsx`); route every border, Ben-Day screen, button, and plaque through `--bdy-*` tokens so Gallery White and Midnight Gallery invert seamlessly.
7. **DO NOT** omit `overflow-x-hidden` on scene roots, `min-w-0` on grid/flex children, or `overflow-x-auto` on edition ledger tables — offset shadows must never push a `390px` mobile viewport into horizontal page scroll.
