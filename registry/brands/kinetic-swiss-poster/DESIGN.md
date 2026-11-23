# DESIGN.md — Kinetic Swiss Poster (`kinetic-swiss-poster`)

> Clean-room historical graphic design system rooted in **1955–1968 Zurich & Basel kinetic concert posters — Josef Müller-Brockmann's mathematical Musica Viva & Beethoven acoustic posters, Armin Hofmann's high-tension Basel stage graphics, Kunsthalle Basel exhibition posters, and Museum für Gestaltung Zürich archive holdings** — engineered for bilingual (`zh` / `en`) music festivals, experimental audio archives, dynamic exhibition microsites, and high-voltage art-pop typographic interfaces.

---

## 1. Philosophy & Visual Thesis: Acoustic Mathematics, Edge-Cropped Monumentality & Kinetic Tension

Between 1955 and 1968, Swiss graphic design split into two distinct currents. One current pursued serene architectural quietude for technical manuals and corporate identity grids. The second current — erupting on the concert kiosks of Zurich and the theater pillars of Basel — transformed mathematical discipline into **raw, kinetic, percussive visual music**. When Josef Müller-Brockmann composed his _Musica Viva_ and _Beethoven_ concert posters, or when Armin Hofmann carved stark black-and-white contrast across _Giselle_ and _Kunsthalle Basel_ sheets, typography stopped behaving as passive body copy and became **an acoustic instrument vibrating in two dimensions**:

1. **Monumental Cropped Oversized Grotesk Numerals (`KntCroppedNumeral`)**: Instead of timid 12px card indices, concert years (`64`), opus indices (`01`, `19`, `88`), and movement counts swell to massive `72px–140px` neo-grotesque letterforms (`--knt-font-numeral`) deliberately sliced by the razor-sharp `overflow-hidden` edge of the poster frame. The eye completes the severed counter psychologically, creating immediate architectural momentum even inside a compact mobile viewport.
2. **Mathematically-Stepped Diagonal & Vertical Typographic Bars (`KntKineticBars` & `KntPosterStage`)**: Acoustic rhythm is translated directly into geometric progressions — `1 : 1.414 : 2 : 2.828` (DIN √2 scale), Fibonacci intervals (`1 : 2 : 3 : 5 : 8`), and harmonic octaves (`1 : 2 : 4 : 8`). Rotated onto charged `30°` or `45°` concert axes or marched vertically across a stark chalk sheet, these stepped bars create unmistakable visual crescendo, staccato, and counterpoint without a single bitmap photograph or decorative gradient.
3. **Stark Chalk White (`#f8f8f6`) vs. Stage Obsidian (`#0d0d0d`) Polarity**: Poster ink demands theatrical voltage. Light Mode prints onto crisp chalk-white uncoated poster stock (`#f8f8f6`) sliced by `2px` stage-obsidian cut rules (`#0d0d0d`) and graphic offset slabs (`--knt-shadow-poster`), yielding an extreme `18.28:1` contrast baseline. Dark Mode steps directly onto the concert hall stage (`#0d0d0d`), igniting nocturnal electric concert cobalt (`#6ea8ff`), signal vermilion (`#ff766b`), and chalk white (`#f8f8f6`) with surgical legibility.
4. **Electric Concert Cobalt (`#0d47a1` / `#6ea8ff`) & Signal Vermilion (`#c81d11` / `#ff766b`)**: Rather than spreading a rainbow across every button, the movement concentrates chromatic electricity into two iconic silkscreen concert inks: **Electric Concert Cobalt** commands primary interaction, keyboard focus, and harmonic lead bars; **Signal Vermilion** strikes like brass percussion on solo highlights, active diagonal markers, and urgent `role="alert"` form errors. Supporting **Acoustic Ochre (`#824c00` / `#f2b749`)** and **Kinetic Teal (`#0b6355` / `#5fd6be`)** remain strictly secondary and mathematically AA-locked.

### Kinetic Swiss Poster vs. Calm `swiss-international` Grids (Mandatory Distinction)

| Dimension               | Kinetic Swiss Poster (`kinetic-swiss-poster`)                                                                                                                | Calm Swiss International (`swiss-international`)                                    |
| :---------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------- |
| **Emotional Register**  | **Explosive 1960s concert-hall electricity, percussive visual music, art-pop poster drama**                                                                  | Serene architectural museum objectivity, calm typographic editorial stillness       |
| **Cluster & Role**      | **`art-pop` — poster-first dynamic composition where typography & geometry perform on stage**                                                                | `print-editorial` — restrained archival monograph & 12-column institutional clarity |
| **Primary Visual Hook** | **Edge-cropped oversized display numerals (`64`, `01`, `88`), rotated `30°/45°` stepped √2 acoustic bars, and stark `.knt-stage-band` concert ribbons**      | Horizontal hairline tables, upright numbered headings, and quiet flat paper planes  |
| **Chromatic Lead**      | **Electric Concert Cobalt (`#0d47a1` / `#6ea8ff`) + Signal Vermilion (`#c81d11` / `#ff766b`) on Stark Chalk White (`#f8f8f6`) & Stage Obsidian (`#0d0d0d`)** | International Signal Red (`#e10600`) anchored on warm archival paper (`#f5f4ef`)    |
| **Elevation & Frame**   | **Crisp `2px` `--knt-border-strong` cut lines with hard `6px 6px 0` graphic offset slabs (`.knt-poster-sheet`) and `0px` corners**                           | Zero shadow, `1px` exposed hairlines, flat archival stillness                       |
| **Motion Cadence**      | **Metronomic staccato (`--knt-ease-tempo`, `90ms–320ms`), stepped bar entrance (`.knt-bar-step`), and interactive tempo/angle modulation**                   | Architectural linear slide, minimal motion                                          |

### Five Non-Negotiable Kinetic Poster Laws

1. **Zero Radius, Zero Soft Blur, Zero Timid Whitespace**: Every poster sheet, button, tab, input, and badge enforces strict `0px` knife-cut corners (`--knt-radius-poster`, `--knt-radius-control`). Depth is communicated exclusively by hard `2px` rules and graphic solid offsets (`--knt-shadow-poster`, `--knt-shadow-chip`), never Gaussian blur drop shadows or frosted glass.
2. **Crop Oversized Numerals Inside `overflow-hidden` Chambers**: Monumental numerals (`64`, `01`, `19`, `88`) belong flush against poster seams with negative optical margins (`-mr-2 -mb-3`), ALWAYS bounded by an `overflow-hidden` container so cropped monumentality creates kinetic tension without ever leaking horizontal scrollbars on `390px` viewports.
3. **Stepped Ratios Over Random Decoration**: Whenever drawing visual bars, acoustic arcs, or graphic dividers (`KntKineticBars`, `KntPosterStage`), follow explicit mathematical progressions (`1 : 1.414 : 2 : 2.828` or `1 : 2 : 3 : 5 : 8`) so the rhythm reads as composed music rather than arbitrary stripes.
4. **Stage-Band Polarity Discipline**: High-impact header ribbons and footer bands (`.knt-stage-band`) invert decisively onto `--knt-bg-stage` (`#0d0d0d` light / `#141414` dark) with guaranteed `--knt-on-stage` (`#f8f8f6`) chalk-white typography, anchoring every screen with concert-poster authority.
5. **Tight Negative Tracking on Display, Open Clarity on CJK Body**: Apply bold negative tracking (`-0.04em` to `-0.06em`) and tight leading (`0.84–0.96`) exclusively to Latin grotesk display headlines and oversized numerals; keep Chinese headlines (`Noto Sans SC` 900) at composed `-0.01em` tracking with `1.12–1.24` leading so multi-stroke characters stay razor-legible.

---

## 2. Color & Surface Hierarchy (Dual-Polarity Token Table)

Both **Stark Chalk White Poster Stock (`:root`, default Light Mode)** and **Stage Obsidian Concert Hall (`.dark`)** expose a synchronized 48-token design vocabulary strictly under the `--knt-*` prefix. Every single variable below matches `tokens.css` one-to-one with zero drift:

| Token                                                       | `:root` (Stark Chalk White)                                                                 | `.dark` (Stage Obsidian)        | Poster Material & UI Role                                                  |
| :---------------------------------------------------------- | :------------------------------------------------------------------------------------------ | :------------------------------ | :------------------------------------------------------------------------- |
| `--knt-bg`                                                  | `#f8f8f6` (Stark Chalk White)                                                               | `#0d0d0d` (Stage Obsidian)      | Primary page canvas (`.knt-root`)                                          |
| `--knt-bg-surface`                                          | `#eeeeea` (Poster Rag Backing)                                                              | `#171717` (Stage Wing Matte)    | Secondary filter shelves, table headers, and index rails                   |
| `--knt-bg-elevated`                                         | `#ffffff` (Bright Silkscreen Stock)                                                         | `#212121` (Lit Stage Slab)      | Elevated `.knt-poster-sheet` cards, composer frames, and inputs            |
| `--knt-bg-recess`                                           | `#e2e2dc` (Recessed Cut Tray)                                                               | `#060606` (Deep Orchestra Pit)  | Recessed empty states, loader rails, and switch wells                      |
| `--knt-bg-stage`                                            | `#0d0d0d` (Obsidian Stage Band)                                                             | `#141414` (Stage Ribbon Dark)   | High-tension inverted concert ribbon surface (`.knt-stage-band`)           |
| `--knt-ink`                                                 | `#0d0d0d` (Stage Obsidian Ink)                                                              | `#f8f8f6` (Stark Chalk White)   | Primary monumental headings, cropped numerals, and titles                  |
| `--knt-ink-secondary`                                       | `#2c2c2a` (Dense Litho Ink)                                                                 | `#d4d4ce` (Soft Chalk Copy)     | Concert program prose, composer bios, and form descriptions                |
| `--knt-ink-muted`                                           | `#52524e` (Graphite Measure Ink)                                                            | `#a6a69e` (Muted Stage Silver)  | Dates, BPM/Hz indices, axis degrees, and table captions                    |
| `--knt-on-ink`                                              | `#f8f8f6`                                                                                   | `#0d0d0d`                       | High-contrast inverse ink strictly inside `--knt-ink` blocks               |
| `--knt-on-stage`                                            | `#f8f8f6`                                                                                   | `#f8f8f6`                       | Guaranteed chalk-white ink strictly inside `.knt-stage-band`               |
| `--knt-border`                                              | `#c9c9c2` (Internal Rule Line)                                                              | `#333330` (Stage Grid Seam)     | Internal schedule row dividers and secondary hairlines                     |
| `--knt-border-strong`                                       | `#0d0d0d` (2px Poster Cut Rule)                                                             | `#f8f8f6` (2px Chalk Cut Rule)  | Outer `.knt-poster-sheet` frames, inputs, and tab borders                  |
| `--knt-grid-line`                                           | `rgba(13, 13, 13, 0.08)`                                                                    | `rgba(248, 248, 246, 0.08)`     | Mathematical `32px` orthogonal + `-45°` diagonal grid (`.knt-poster-grid`) |
| `--knt-accent`                                              | `#0d47a1` (Electric Concert Cobalt)                                                         | `#6ea8ff` (Nocturnal Cobalt)    | Canonical primary brand accent token for system exports                    |
| `--knt-on-accent`                                           | `#f8f8f6`                                                                                   | `#060606`                       | High-contrast ink strictly paired with `--knt-accent`                      |
| `--knt-cobalt`                                              | `#0d47a1` (Electric Concert Cobalt)                                                         | `#6ea8ff` (Nocturnal Cobalt)    | Primary CTA fill, active switch tracks, and focus outlines                 |
| `--knt-cobalt-hover`                                        | `#083276` (Deep Concert Cobalt)                                                             | `#91beff` (Bright Cobalt Hover) | Hover and active press state for primary cobalt actions                    |
| `--knt-cobalt-text`                                         | `#0b3d8c` (AA Cobalt Ink)                                                                   | `#85b7ff` (AA Nocturnal Cobalt) | AA-verified cobalt links, active tabs, and acoustic readouts               |
| `--knt-on-cobalt`                                           | `#f8f8f6`                                                                                   | `#060606`                       | Foreground ink strictly paired with `--knt-cobalt` fills                   |
| `--knt-cobalt-soft`                                         | `rgba(13, 71, 161, 0.11)`                                                                   | `rgba(110, 168, 255, 0.16)`     | Translucent cobalt badge tint for concert series tags                      |
| `--knt-vermilion`                                           | `#c81d11` (Signal Vermilion)                                                                | `#ff766b` (Stage Signal Coral)  | Secondary percussive CTA fill, solo bars, and error borders                |
| `--knt-vermilion-hover`                                     | `#9e150b` (Deep Vermilion Hover)                                                            | `#ff968e` (Bright Stage Coral)  | Hover/active state for signal vermilion actions                            |
| `--knt-vermilion-text`                                      | `#a8170d` (AA Vermilion Ink)                                                                | `#ff9087` (AA Stage Vermilion)  | AA-verified concert solo markers, sold-out flags, and `role="alert"`       |
| `--knt-on-vermilion`                                        | `#f8f8f6`                                                                                   | `#0d0d0d`                       | Foreground ink strictly paired with `--knt-vermilion` fills                |
| `--knt-vermilion-soft`                                      | `rgba(200, 29, 17, 0.11)`                                                                   | `rgba(255, 112, 102, 0.16)`     | High-voltage vermilion tint for solo & premiere tags                       |
| `--knt-ochre`                                               | `#824c00` (Acoustic Ochre)                                                                  | `#f2b749` (Brass Stage Gold)    | Tertiary brass/ensemble accent CTA fill and ochre bars                     |
| `--knt-ochre-hover`                                         | `#663b00`                                                                                   | `#f7c96e`                       | Hover/active state for acoustic ochre controls                             |
| `--knt-ochre-text`                                          | `#6e4000` (AA Ochre Ink)                                                                    | `#f5c15d` (AA Brass Gold Ink)   | AA-verified chamber series dates and acoustic ratio readouts               |
| `--knt-on-ochre`                                            | `#f8f8f6`                                                                                   | `#0d0d0d`                       | Foreground ink strictly paired with `--knt-ochre` fills                    |
| `--knt-ochre-soft`                                          | `rgba(130, 76, 0, 0.11)`                                                                    | `rgba(242, 183, 73, 0.16)`      | Warm brass tint for chamber ensemble badges                                |
| `--knt-teal`                                                | `#0b6355` (Kinetic Teal)                                                                    | `#5fd6be` (Stage Acoustic Mint) | Verified seating availability fill and acoustic phase bars                 |
| `--knt-teal-hover`                                          | `#074c41`                                                                                   | `#82e3cf`                       | Hover/active state for kinetic teal controls                               |
| `--knt-teal-text`                                           | `#095448` (AA Teal Ink)                                                                     | `#72ddc7` (AA Stage Teal Ink)   | AA-verified available seat indicators and live broadcast flags             |
| `--knt-on-teal`                                             | `#f8f8f6`                                                                                   | `#060606`                       | Foreground ink strictly paired with `--knt-teal` fills                     |
| `--knt-teal-soft`                                           | `rgba(11, 99, 85, 0.11)`                                                                    | `rgba(95, 214, 190, 0.16)`      | Clean teal wash for open-ticket and rehearsal badges                       |
| `--knt-shadow-poster`                                       | `6px 6px 0 0 #0d0d0d`                                                                       | `6px 6px 0 0 #6ea8ff`           | Graphic offset poster slab shadow (zero blur)                              |
| `--knt-shadow-chip`                                         | `3px 3px 0 0 #0d0d0d`                                                                       | `3px 3px 0 0 #6ea8ff`           | Crisp secondary offset for interactive buttons and chips                   |
| `--knt-font-display`                                        | `"Archivo", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`                  | Same across modes               | Weight-900 neo-grotesque concert poster headlines                          |
| `--knt-font-numeral`                                        | `"Space Grotesk", "Archivo", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` | Same across modes               | Oversized cropped display numerals (`64`, `01`, `19`, `88`)                |
| `--knt-font-sans`                                           | `"Archivo", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`                  | Same across modes               | Clean Swiss program copy, labels, and concert metadata                     |
| `--knt-font-mono`                                           | `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace`                                | Same across modes               | Tabular BPM tempos, Hz frequencies, opus IDs, and angles                   |
| `--knt-radius-poster`                                       | `0px`                                                                                       | `0px`                           | Razor-trimmed Swiss poster border corner                                   |
| `--knt-radius-control`                                      | `0px`                                                                                       | `0px`                           | Crisp zero-radius button, input, and badge corner                          |
| `--knt-icon-stroke`                                         | `1.75`                                                                                      | `1.75`                          | Bold geometric poster icon stroke weight                                   |
| `--knt-dur-snap` / `--knt-dur-step` / `--knt-dur-crescendo` | `90ms` / `180ms` / `320ms`                                                                  | `90ms` / `180ms` / `320ms`      | Three-tier metronomic poster motion timing                                 |
| `--knt-ease-tempo`                                          | `cubic-bezier(0.16, 1, 0.3, 1)`                                                             | `cubic-bezier(0.16, 1, 0.3, 1)` | Percussion-taut zero-bounce deceleration curve                             |

### Surface Polarity & Poster Contrast Strategy

- **Level 0 — Recessed Cut Tray (`--knt-bg-recess`)**: Anchors empty states, tempo loader tracks, and switch wells so inactive mechanical mechanisms recede unmistakably beneath the chalk stock or dark stage.
- **Level 1 — Poster Stock / Stage Floor (`--knt-bg`)**: The main poster wall (`#f8f8f6` / `#0d0d0d`), optionally overlaid with `.knt-poster-grid` uniting a `32px` orthogonal layout mesh with `-45°` acoustic construction diagonals (`--knt-grid-line`).
- **Level 2 — Filter & Schedule Backing (`--knt-bg-surface`)**: Sits gently stepped from the main canvas (`#eeeeea` / `#171717`) to separate control shelves and table headers cleanly from bright poster chambers.
- **Level 3 — Silkscreen Poster Sheet (`--knt-bg-elevated`)**: Maximum reflectance (`#ffffff` / `#212121`) enclosed inside a `2px` `--knt-border-strong` border with `--knt-shadow-poster` solid offset (`6px 6px 0`), projecting each interactive module like a freshly pasted Swiss concert placard.

---

## 3. Typography & CJK Discipline

Mid-century Zurich and Basel concert posters drew their visceral power from **extreme scale jumps** within a single disciplined sans-serif family — pitting a `10px` monospace tempo readout right beside a `120px` edge-cropped numeral and a `44px` black-weight composer title.

| Voice                          | Token / Utility                       | Scale & Line-Height        | Weight & Tracking                              | Concert Poster Usage                                                                 |
| :----------------------------- | :------------------------------------ | :------------------------- | :--------------------------------------------- | :----------------------------------------------------------------------------------- |
| **Monumental Cropped Numeral** | `--knt-font-numeral` (`.knt-numeral`) | `64px–136px` / `0.78–0.86` | `700–900`, `-0.06em`, `tabular-nums`           | Edge-cropped season numbers (`64`, `01`, `19`, `88`) inside `overflow-hidden` frames |
| **Kinetic Grotesk Display**    | `--knt-font-display` (`.knt-display`) | `24px–52px` / `0.88–1.06`  | `800–900`, `-0.04em` (Latin) / `-0.01em` (CJK) | Concert titles, composer names (`WEBERN / BARTOK`), section headers                  |
| **Program Note Sans**          | `--knt-font-sans`                     | `13px–15px` / `1.54–1.66`  | `400–600`, `0`                                 | Concert synopses, ensemble rosters, interactive controls, and form labels            |
| **Acoustic & Tempo Mono**      | `--knt-font-mono` (`.knt-mono`)       | `10px–12.5px` / `1.4`      | `500–700`, `0.08em–0.14em`, `tabular-nums`     | Catalog codes (`KHL-64-01`), BPM (`132 BPM`), pitch (`440 HZ`), axis angles (`-30°`) |

### Exact Font Loading & CJK Parity

- All web fonts (`Archivo`, `Space Grotesk`, `IBM Plex Mono`, `Noto Sans SC`) load cleanly from `brand.json` via Google Fonts with `display=swap`. Zero `@import url(...)` statements appear inside `tokens.css`, and zero proprietary binary font files are bundled.
- Every sans and display font stack embeds `"PingFang SC", "Noto Sans SC", "Hiragino Sans GB"` so Chinese concert headlines (`利马特声响厅 · 1964 动态海报季`) match the heavy, punchy weight-900 presence of Latin `Archivo` without collapsing into thin fallback glyphs.

### Bilingual (`zh` / `en`) Poster Typesetting Rules

1. **Preserve CJK Line-Height & Structural Air**: While uppercase Latin concert display (`MUSICA VIVA`) thrives at tight `0.88` leading and `-0.04em` tracking, Chinese heavy titles (`新音乐动态海报季`) MUST breathe at `leading-[1.12]` to `leading-[1.2]` and neutral tracking (`-0.01em` to `0.02em`) so dense character strokes never collide vertically.
2. **Oversized Numerals Bridge Both Languages**: Edge-cropped Arabic numerals (`64`, `01`, `04`, `88`) are universally legible across Chinese and English audiences and carry the visual thunder of the poster while bilingual titles anchor exact concert semantics.
3. **Tabular Precision for Musical Metadata**: Lock every catalog number (`KHL-64-01`), tempo (`132 BPM`), concert date (`14 NOV 1964`), hall seat (`ROW A · 14`), and mathematical ratio (`1 : 1.414 : 2`) inside `.knt-mono` so tables align vertically like an orchestral score.

---

## 4. Layout Rhythm, Geometry & 390px Mobile Safety

### Dynamic Poster Framing & Spatial Cadence

1. **Offset Poster Sheets (`.knt-poster-sheet`)**: Major chambers use `2px solid var(--knt-border-strong)`, strict `0px` corners, and `6px 6px 0` graphic offset depth (`--knt-shadow-poster`), evoking crisp letterpress & silkscreen placards stacked at a Zurich exhibition.
2. **Stage-Obsidian Concert Ribbons (`.knt-stage-band`)**: Top mastheads and program announcements may deploy a stark inverted `.knt-stage-band` bar (`--knt-bg-stage` + `--knt-on-stage`), cutting sharply across the chalk-white canvas like a conductor's baton strike.
3. **Asymmetric Kinetic Proportions (`lg:grid-cols-12`)**:
   - **Season Poster Landing**: `7 / 5` asymmetric stage (`lg:col-span-7` cropped numeral + heavy stacked headline + stepped horizontal ratio bars; `lg:col-span-5` live interactive SVG concert poster stage with diagonal angle & composition switchers).
   - **Kinetic Poster Composer (`content-or-chat`)**: `7 / 5` studio (`lg:col-span-7` large live interactive 1960s concert poster canvas with real-time angle rotation, √2 bar cadence, oversized cropped numeral, and live edited title; `lg:col-span-5` tactile Swiss control deck).
   - **Concert Season Workspace**: Full-width rhythmic filter bar above an `8 / 4` schedule table + live poster stage inspector.
4. **Diagonal Construction Grid (`.knt-poster-grid`)**: Background sheets layer subtle `32px` squares intersected by `-45°` acoustic construction diagonals (`--knt-grid-line`), making Josef Müller-Brockmann's underlying mathematical armature visible without competing against foreground ink.

### 390px & 540px Mobile Safety Guarantees

- **Strict Outer & Inner Overflow Clipping**: Every scene root declares `<div className="knt-root min-h-full w-full overflow-x-hidden">`, and every cropped numeral or rotated diagonal graphic sits inside an explicit `overflow-hidden` poster chamber so rotated geometry NEVER stretches mobile width.
- **Flex & Grid `min-w-0` Discipline**: Every flex and grid child explicitly declares `min-w-0`, guaranteeing that bold uppercase headlines (`KINETIC SWISS POSTER`) and long German/Chinese program names wrap gracefully on `390px` screens.
- **Responsive Schedule Tables**: Multi-column concert program schedules always sit inside `<div className="overflow-x-auto">` with an explicit inner table width (`min-w-[640px]`), keeping horizontal panning tightly bounded inside the `2px` poster frame.
- **Tap-Safe Rhythmic Controls**: All angle buttons (`0°`, `15°`, `30°`, `45°`), filter buttons, tabs, and CTAs maintain `>= 36px–44px` minimum height with `flex-wrap gap-2`.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Kinetic Poster Primitives (`primitives.tsx`)

- **`KntHallMark`**: Clean-room Klanghalle Limmat (`KHL · 1964`) square kinetic emblem uniting stepped cobalt/vermilion diagonal bars and an acoustic arc in a crisp `2px` frame.
- **`KntIcon`**: Standardized `lucide-react` wrapper enforcing decisive `1.75px` (`--knt-icon-stroke`) geometric stroke across `xs` (`14px`), `sm` (`16px`), `md` (`18px`), and `lg` (`22px`) sizes.
- **`KntCroppedNumeral`**: Monumental edge-cropped grotesk display numeral (`value`, `tone`: `ink` | `cobalt` | `vermilion` | `ochre`, `size`: `md` | `lg` | `xl`) engineered to slice cleanly against `overflow-hidden` poster corners.
- **`KntKineticBars`**: Mathematically-stepped horizontal or vertical typographic cadence bars (`ratio`: `sqrt2` | `fibonacci` | `harmonic`, `orientation`: `horizontal` | `vertical`, `accent`: `cobalt` | `vermilion` | `ochre` | `teal`) visually encoding real acoustic progressions (`1 : 1.414 : 2 : 2.828` etc.).
- **`KntPosterStage`**: Six museum-grade pure-SVG 1960s Swiss kinetic concert poster compositions (`acoustic-arcs`, `diagonal-crescendo`, `staccato-bars`, `polyphonic-spiral`, `phase-shift`, `counterpoint-blocks`) supporting live `angle` rotation (`0` | `15` | `30` | `45`), toggleable mathematical grid hairlines, and `numeral` watermark overlay — built 100% on `--knt-*` tokens.
- **`KntPosterCard`**: Razor-cut `.knt-poster-sheet` card with tabular `index`, uppercase `tag`, optional background cropped numeral (`bleedNumeral`), and heavy display header.
- **`KntButton`**: Zero-radius (`--knt-radius-control: 0px`) Swiss concert button in six high-voltage variants (`cobalt`, `vermilion`, `ochre`, `teal`, `ink`, `chalk`), three sizes (`sm`, `md`, `lg`), crisp `3px` hover offset shift, and accessible `loading` state (`aria-busy="true"`).
- **`KntInput`**: Bold `2px`-framed poster field with optional monospace prefix (`KHL`), `focus-visible` cobalt outline, and accessible vermilion error announcement (`aria-invalid="true"` + `role="alert"` in `--knt-vermilion-text`).
- **`KntBadge`, `KntTabs`, `KntSwitch` & `KntLoader`**: Sharp `0px` concert tags (`cobalt`, `vermilion`, `ochre`, `teal`, `chalk`), stage-cut tabs with bold cobalt active bar, high-contrast mechanical switches, and a crisp `1200ms` metronomic tempo sweep (`.knt-tempo-sweep`).

### Seven-State Interaction Matrix

| Component       | Default                                              | Hover                                                               | Active / Focus-Visible                                                   | Disabled / Loading / Error                                                                           |
| :-------------- | :--------------------------------------------------- | :------------------------------------------------------------------ | :----------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------- |
| **`KntButton`** | `2px` `--knt-border-strong`, `0px` cut corner        | Shifts `-1px/-1px` with `--knt-shadow-chip` & `-hover` ink (`90ms`) | Snaps flush (`0,0`); `2px` `--knt-cobalt` outline (`2px` offset)         | `disabled`: `opacity: 0.45`, `cursor-not-allowed`; `loading`: `aria-busy="true"` + geometric spinner |
| **`KntInput`**  | `--knt-bg-elevated`, `2px` `--knt-border-strong`     | Border locks high-contrast `--knt-cobalt`                           | `2px solid var(--knt-cobalt)` focus ring                                 | `error`: `--knt-vermilion` border + `role="alert"` in `--knt-vermilion-text`                         |
| **`KntSwitch`** | `--knt-bg-recess` track, `2px` `--knt-border-strong` | Border shifts to `--knt-cobalt`                                     | Active track flips to `--knt-cobalt`; square block slides (`180ms`)      | `disabled`: `opacity: 0.45`, `cursor-not-allowed`                                                    |
| **`KntTabs`**   | `--knt-bg-surface`, `2px` `--knt-border-strong`      | Label snaps to `--knt-ink` (`90ms`)                                 | Active tab inverts to `--knt-ink` / `--knt-on-ink` or `--knt-cobalt` bar | `focus-visible`: `2px` `--knt-cobalt` outline                                                        |

### Metronomic Kinetic Rhythm (`--knt-ease-tempo`)

| Token                 | Value                                        | Poster Choreography                                                            |
| :-------------------- | :------------------------------------------- | :----------------------------------------------------------------------------- |
| `--knt-dur-snap`      | `90ms` with `cubic-bezier(0.16, 1, 0.3, 1)`  | Instantaneous polarity flips, hover pigment snaps, and tab focus               |
| `--knt-dur-step`      | `180ms` with `cubic-bezier(0.16, 1, 0.3, 1)` | Graphic offset shift, mechanical switch slides, and diagonal angle turns       |
| `--knt-dur-crescendo` | `320ms` with `cubic-bezier(0.16, 1, 0.3, 1)` | Stepped kinetic bar reveal (`.knt-bar-step`) when loading a new concert poster |

All animations and transitions collapse cleanly to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every rendered foreground/background pair across stark chalk poster stock, silkscreen elevated sheets, recessed cut trays, translucent concert badges (alpha-composited over every surface), inverted stage bands, solid buttons, and hover states is mathematically verified via the W3C relative luminance formula at or above **WCAG 2.1 AA (`>= 4.5:1`)**:

- **Stark Chalk White (`:root`, Light Mode — `L = 0.937`)**:
  - **Primary & Secondary Ink**: `--knt-ink` (`#0d0d0d`) on `--knt-bg` (`#f8f8f6`) = **`18.28:1`** (AAA); `--knt-ink-secondary` (`#2c2c2a`) on `--knt-bg` = **`13.16:1`** (AAA); `--knt-on-ink` (`#f8f8f6`) on `--knt-ink` = **`18.28:1`** (AAA).
  - **Muted Graphite Measure**: `--knt-ink-muted` (`#52524e`) achieves **`7.38:1`** on `--knt-bg`, **`6.75:1`** on `--knt-bg-surface` (`#eeeeea`), **`7.85:1`** on `--knt-bg-elevated` (`#ffffff`), and stays **`6.03:1`** (AA+) on the darkest light recess `--knt-bg-recess` (`#e2e2dc`).
  - **Electric Concert Cobalt (`#0d47a1`)**: `--knt-on-cobalt` (`#f8f8f6`) on `--knt-cobalt` = **`8.12:1`** (AAA; **`11.43:1`** on `--knt-cobalt-hover` `#083276`); `--knt-cobalt-text` (`#0b3d8c`) delivers **`9.58:1`** on `--knt-bg`, **`8.76:1`** on `--knt-bg-surface`, and **`7.34:1`** inside `--knt-cobalt-soft` over `--knt-bg-surface`.
  - **Signal Vermilion (`#c81d11`)**: `--knt-on-vermilion` (`#f8f8f6`) on `--knt-vermilion` = **`5.43:1`** (AA+; **`7.70:1`** on `--knt-vermilion-hover` `#9e150b`); `--knt-vermilion-text` (`#a8170d`) delivers **`7.07:1`** on `--knt-bg`, **`6.46:1`** on `--knt-bg-surface`, and **`5.42:1`** inside `--knt-vermilion-soft` over `--knt-bg-surface`.
  - **Acoustic Ochre & Kinetic Teal**: `--knt-on-ochre` on `--knt-ochre` (`#824c00`) = **`6.62:1`** (**`9.02:1`** hover; `--knt-ochre-text` `#6e4000` = **`6.43:1`** inside `--knt-ochre-soft` on surface); `--knt-on-teal` on `--knt-teal` (`#0b6355`) = **`6.74:1`** (**`9.32:1`** hover; `--knt-teal-text` `#095448` = **`6.47:1`** inside `--knt-teal-soft` on surface).
- **Stage Obsidian (`.dark`, Dark Mode — `L = 0.004`)**:
  - **Primary & Secondary Ink**: `--knt-ink` (`#f8f8f6`) on `--knt-bg` (`#0d0d0d`) = **`18.28:1`** (AAA); `--knt-ink-secondary` (`#d4d4ce`) on `--knt-bg` = **`13.06:1`** (AAA); `--knt-on-ink` (`#0d0d0d`) on `--knt-ink` = **`18.28:1`** (AAA).
  - **Muted Stage Silver**: `--knt-ink-muted` (`#a6a69e`) achieves **`7.93:1`** on `--knt-bg`, **`7.32:1`** on `--knt-bg-surface` (`#171717`), and stays **`6.57:1`** (AA+) on the lightest dark elevation `--knt-bg-elevated` (`#212121`).
  - **Nocturnal Electric Cobalt (`#6ea8ff`)**: `--knt-on-cobalt` (`#060606`) on `--knt-cobalt` = **`8.40:1`** (AAA; **`10.63:1`** on `--knt-cobalt-hover` `#91beff`); `--knt-cobalt-text` (`#85b7ff`) reaches **`9.45:1`** on `--knt-bg`, **`7.83:1`** on `--knt-bg-elevated`, and **`5.88:1`** inside `--knt-cobalt-soft` over `--knt-bg-elevated`.
  - **Nocturnal Signal Vermilion (`#ff766b`)**: `--knt-on-vermilion` (`#0d0d0d`) on `--knt-vermilion` = **`7.46:1`** (AAA; **`9.26:1`** on `--knt-vermilion-hover` `#ff968e`); `--knt-vermilion-text` (`#ff9087`) reaches **`8.88:1`** on `--knt-bg`, **`7.35:1`** on `--knt-bg-elevated`, and **`5.68:1`** inside `--knt-vermilion-soft` over `--knt-bg-elevated`.
  - **Brass Ochre & Stage Teal**: `--knt-on-ochre` on `--knt-ochre` (`#f2b749`) = **`10.78:1`** (**`12.53:1`** hover; `--knt-ochre-text` `#f5c15d` = **`6.85:1`** inside `--knt-ochre-soft` on elevated); `--knt-on-teal` on `--knt-teal` (`#5fd6be`) = **`11.43:1`** (**`13.35:1`** hover; `--knt-teal-text` `#72ddc7` = **`6.96:1`** inside `--knt-teal-soft` on elevated).
- **Light/Dark Polarity Luminance Separation**: Stark chalk white `#f8f8f6` (`L = 0.937`) vs. stage obsidian `#0d0d0d` (`L = 0.004`) delivers a monumental **`0.933`** luminance separation.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** tame this movement back into polite, sleepy corporate minimalism — every primary canvas must carry real 1960s concert-poster voltage via monumental edge-cropped numerals, stepped mathematical bars, bold `2px` rules, and decisive cobalt/vermilion focal hierarchy.
2. **DO NOT** introduce rounded pill buttons (`rounded-full`, `rounded-2xl`), soft ambient blur shadows, pastel rainbow gradients, or frosted `backdrop-blur` overlays — Swiss concert posters are knife-cut `0px` planes printed in opaque silkscreen inks.
3. **DO NOT** let cropped display numerals or rotated SVG bars escape their parent container on mobile viewports — ALWAYS enclose cropped typography and diagonal compositions inside `overflow-hidden` frames so `390px` screens maintain zero horizontal page overflow.
4. **DO NOT** use `--knt-border` (`#c9c9c2`) for text or place light chalk ink over light cobalt without dark polarity switching — pair `--knt-cobalt` exclusively with `--knt-on-cobalt`, `--knt-vermilion` with `--knt-on-vermilion`, and use dedicated `-text` tokens (`--knt-cobalt-text`, `--knt-vermilion-text`, `--knt-ochre-text`, `--knt-teal-text`) for prose links and badges.
5. **DO NOT** hardcode raw polarity-breaking hex values inside interactive TSX scenes (`primitives.tsx` or `examples/*.tsx`); route every fill, cut border, SVG acoustic arc, and stepped bar strictly through `--knt-*` CSS tokens so Stark Chalk White and Stage Obsidian invert cleanly with zero contrast regressions.
