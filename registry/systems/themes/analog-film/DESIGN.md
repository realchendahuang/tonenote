# DESIGN.md — 35mm Analog Film & Darkroom Contact Sheet (`analog-film`)

> Clean-room darkroom & film photography design system rooted in **35mm celluloid filmstrips, silver-gelatin contact sheets marked with red china markers, quartz camera-back amber date-stamps, and OC-1A red-amber darkroom safelight benches** — engineered for bilingual (`zh` / `en`) photography archives, proofing lightboxes, and darkroom chemical timers.

---

## 1. Philosophy & Visual Thesis: Tactile Celluloid & Optical Precision

35mm Analog Film treats every viewport as a physical **enlarger baseboard or backlit archival lightbox**. Information earns quiet permanence through mechanical camera craft rather than consumer gloss: **pure-CSS 35mm sprocket perforation rails**, **frame-edge rebate numbering (`24A · 25A · 26A · ISO 400`)**, **quartz LCD amber date-stamps (`#ff6b2b`)**, and **red grease-pencil select circles**.

### Non-Negotiable Darkroom Laws

1. **Pure-CSS 35mm Film Sprocket Perforation Strips (`.flm-sprocket-rail`)**: Every filmstrip and contact-sheet row is bordered top and bottom by pure-CSS `18px` sprocket holes (`--flm-bg-strip`, `--flm-sprocket-hole`, `--flm-sprocket-edge`) paired with tabular rebate codes (`▶ 24A · SILVER-400 · 25A ▶ · ISO 400`). Zero external raster textures — perforation geometry holds cleanly from `390px` mobile screens to widescreen lightboxes.
2. **Tri-State Optical Environments (Darkroom, Lightbox & `.flm-safelight`)**: Photographers inspect prints on backlit white tables, enlarge negatives in matte-black darkrooms, and time paper trays under OC-1A red-amber safelights. Toggling `.flm-safelight` transforms both `:root` and `.dark` into an authentic crimson-amber bench (`#170707` / `#240b0a` / `#ffd4c2` / `#ff9468`) while preserving **`>= 6.2:1` WCAG AA+ contrast**.
3. **Quartz LCD Amber Date-Stamp (`.flm-datestamp`)**: Exposure frames carry an authentic 1990s quartz data-back imprint (`'26 11 22`) set in tabular `IBM Plex Mono` (`letter-spacing: 0.14em`, `--flm-amber` with subtle `--flm-amber-glow` on dark celluloid strips), while Lightbox badges step down to deep burnt amber (`--flm-amber-text: #a33505`).
4. **Red Grease-Pencil Proofing & Optical EXIF**: Clicking contact-sheet frames lets editors circle hero selects with a hand-drawn china-marker oval (`--flm-grease`) and inspect tabular exposure metadata (`35mm · f/2.0 · 1/250s · +1 EV`).

---

## 2. Color & Surface Hierarchy: Tri-State Token Table

| Token (`tokens.css`)                          | Darkroom (`.dark` Default)  | Lightbox (`:root`)         | Safelight (`.flm-safelight`) | Darkroom & Optical Role                                  |
| :-------------------------------------------- | :-------------------------- | :------------------------- | :--------------------------- | :------------------------------------------------------- |
| `--flm-bg`                                    | `#10100f` (Matte Black)     | `#f5f3ee` (Lightbox White) | `#170707` (Safelight Void)   | Primary enlarger baseboard / backlit proofing table      |
| `--flm-bg-surface`                            | `#1a1917` (Enlarger Slate)  | `#eae6dc` (Loupe Linen)    | `#240b0a` (Red Lamp Tray)    | Secondary panels, toolbars, film stock cards             |
| `--flm-bg-elevated`                           | `#23221f` (Film Tray Matte) | `#ffffff` (Backlit Glass)  | `#30100e` (Safelight Bench)  | Focused EXIF loupe drawer & chemical timer cards         |
| `--flm-bg-strip` / `--flm-on-strip`           | `#0a0a09` / `#f0ede6`       | `#151413` / `#edeae2`      | `#110404` / `#ffd4c2`        | Permanently dark 35mm acetate strip & rebate text        |
| `--flm-ink`                                   | `#f0ede6` (Silver Paper)    | `#141413` (Silver Halide)  | `#ffd4c2` (Warm Lamp Paper)  | Primary headlines, exposure readouts, active labels      |
| `--flm-ink-secondary`                         | `#cdc8be`                   | `#373530`                  | `#f3a68e`                    | Film stock notes, lab processing instructions            |
| `--flm-ink-muted`                             | `#a19b90` (Dry-Down Gray)   | `#59564e` (Loupe Gray)     | `#d97c66` (Safelight Label)  | EXIF captions, roll timestamps, bench slots              |
| `--flm-rule` / `--flm-rule-strong`            | `#32302b` / `#534f47`       | `#d4cec2` / `#9e9789`      | `#521c18` / `#7d2c25`        | `1px` contact-sheet dividers & resting control borders   |
| `--flm-rule-faint`                            | `#252420`                   | `#e2ddd2`                  | `#3a120f`                    | Hairline table rows inside lab processing logs           |
| `--flm-amber`                                 | `#ff6b2b`                   | `#ff6b2b`                  | `#ff6b2b`                    | Quartz LCD `.flm-datestamp` & dark-strip LED indicator   |
| `--flm-amber-text`                            | `#ff844b`                   | `#a33505`                  | `#ff9468`                    | AA+ technical badges, push-process readouts, timer ticks |
| `--flm-amber-fill` / `--flm-on-amber`         | `#ff6b2b` / `#10100f`       | `#c4440d` / `#ffffff`      | `#ff7a45` / `#170707`        | Solid primary shutter CTAs & foreground ink pairing      |
| `--flm-amber-soft`                            | `rgba(255, 107, 43, 0.14)`  | `rgba(196, 68, 13, 0.11)`  | `rgba(255, 107, 43, 0.2)`    | Soft quartz highlight wash for active ISO / bath tabs    |
| `--flm-grease` / `--flm-grease-text`          | `#ef4444` / `#ff7b72`       | `#c82323` / `#a81818`      | `#ff5547` / `#ff8f80`        | Contact-sheet china-marker ovals & AA rubric labels      |
| `--flm-grease-fill` / `--flm-on-grease`       | `#c82323` / `#ffffff`       | `#c82323` / `#ffffff`      | `#ff5547` / `#170707`        | Selected proof tags & validation alert pills             |
| `--flm-sprocket-hole` / `--flm-sprocket-edge` | `#1b1a18` / `#3a3833`       | `#f5f3ee` / `#2f2d29`      | `#2b0d0b` / `#6e241e`        | Pure-CSS `.flm-sprocket-rail` perforations & rims        |
| `--flm-rebate-ink`                            | `#ff7f45`                   | `#ff8e52`                  | `#ff9468`                    | Edge rebate lettering (`24A · SILVER-400 · ISO 400`)     |
| `--flm-plate-bg` / `--flm-plate-ink`          | `#0c0c0b` / `#f0ede6`       | `#0c0c0b` / `#f0ede6`      | `#0e0303` / `#ffd4c2`        | Dark exposure frame wells & DX canister code plates      |

---

## 3. Typography & Optical Precision Hierarchy

- **Optical Display Sans (`--flm-font-display`)**: `"Space Grotesk", "Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` (`.flm-display`, `letter-spacing: -0.02em`) — echoes engraved European rangefinder top plates and enlarger dials, paired cleanly with modern CJK sans-serif (**zero legacy Songti**).
- **Darkroom UI Sans (`--flm-font-ui`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — keeps chemical processing tables, bench booking forms, and bilingual notes legible even under crimson Safelight.
- **Film Rebate & Quartz LCD Mono (`--flm-font-mono`)**: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace` (`.flm-mono`, `tabular-nums`) — drives rebate numbering (`24A · 25A · 26A`), EXIF shutter/aperture telemetry (`35mm · f/2.0 · 1/250s`), chemical bath countdowns (`06:30`), and quartz date-stamps (`'26 11 22`).

| Role                         | Token / Utility                       | Size / Leading       | Weight & Tracking         | Usage                                                  |
| :--------------------------- | :------------------------------------ | :------------------- | :------------------------ | :----------------------------------------------------- |
| **Lab / Proofing Headline**  | `--flm-font-display` (`.flm-display`) | `28px–48px` / `1.12` | `600–700`, `-0.02em`      | Film Lab hero titles, roll dossier headings            |
| **Bench & Section Title**    | `--flm-font-display`                  | `18px–22px` / `1.28` | `600`, `-0.015em`         | Contact sheet headers, chemical timer stage titles     |
| **Darkroom Body & Notes**    | `--flm-font-ui`                       | `13px–15px` / `1.55` | `400–500`, `0`            | Roll notes, agitation guidance, lab sign-in forms      |
| **EXIF & Chemical Timer**    | `--flm-font-mono` (`.flm-mono`)       | `12px–28px` / `1.2`  | `500–700`, `tabular-nums` | Bath countdown clocks, push-process tables, lens specs |
| **Edge Rebate & Date-Stamp** | `--flm-font-mono` (`.flm-datestamp`)  | `10px–12px` / `1.2`  | `600`, `0.14em`           | `▶ 24A · SILVER-400`, `'26 11 22` corner imprints      |

---

## 4. Layout Rhythm, Filmstrip Framing & Mechanical Geometry

1. **Contact Sheet & Loupe Split**: Present `8-frame` 35mm contact sheets inside `FilmSprocketStrip` rows (`2 → 4` responsive grid) paired with a `320px–360px` right-hand EXIF Loupe & Print Queue inspector (`minmax(0, 1fr) 340px`), stacking vertically below `lg` (`1024px`).
2. **Sharp Mechanical Radii (`2px`–`3px`)**:
   - `--flm-radius-sharp` (`2px`): buttons, ISO dial tabs, inputs, badges, chemical stage chips.
   - `--flm-radius-frame` (`3px`): contact-sheet cards, darkroom timer modules, exposure frame mats.
3. **Subtle Grain & Clean Mobile Widths**: Apply `.flm-grain-overlay` sparingly over exposure mats at low opacity without obscuring text. Always place `min-w-0` on every grid child and `overflow-x-auto` on push-processing tables so `390px` viewports hold `0px` horizontal overflow while `.flm-sprocket-rail` tiles smoothly across any width.

---

## 5. Component Rules, Interactive States & Mechanical Shutter Motion

### Canonical Primitives & `1.6px` Optical Barrel Iconography

- **Primitives**: `FilmApertureMark`, `FilmIcon`, `FilmSprocketStrip`, `FilmExposureFrame`, `FilmDateStamp`, `FilmSafelightSwitch`, `FilmDialTabs`, `FilmButton`, `FilmBadge`, `FilmInput`, `FilmToggle`, and `FilmLoader`.
- **Optical Barrel Icons (`1.6px`)**: `FilmIcon` (`lucide-react`) locks to `--flm-icon-stroke: 1.6` (`1.7px` at `14px` EXIF metadata, `1.6px` at `16px–18px` toolbars, `1.5px` at `22px` reticles) mirroring etched aperture markings.
- **Clean-Room Exposure Plates (`FilmExposureFrame`)**: Eight bespoke compositional SVGs (_Rain Street_, _Night Diner_, _Coastal Fog_, _Subway Platform_, _Rooftop Dusk_, _Botanical Shadow_, _Tungsten Studio_, _Mist Bridge_) using clean-room stock codenames (`SILVER-400`, `AMBER-200`, `TUNGSTEN-800`, `CHROME-100`), optional `FilmDateStamp`, and clickable Red Grease-Pencil select rings.

### Component State Matrix

| Component                        | Default                                                              | Hover                                                | Active / Focus-Visible                                                                      | Disabled / Loading / Error                                                                      |
| :------------------------------- | :------------------------------------------------------------------- | :--------------------------------------------------- | :------------------------------------------------------------------------------------------ | :---------------------------------------------------------------------------------------------- |
| **`FilmButton` (Primary Amber)** | `--flm-amber-fill` bg, `--flm-on-amber` ink, `2px` radius            | Subtle border/tone lift (`110ms`, `.flm-transition`) | `2px` `--flm-amber-text` focus outline (`2px` offset)                                       | `disabled`: `opacity: 0.45`; `loading`: `aria-busy="true"` + `<FilmLoader>` (`.flm-spool-spin`) |
| **`FilmDialTabs`**               | `--flm-bg-surface`, `1px` `--flm-rule`, monospace ISO/stage ticks    | Border shifts to `--flm-rule-strong`                 | Active detent snaps into `--flm-amber-soft` + `--flm-amber-text` underline (`110ms`)        | Keyboard navigable with crisp focus ring                                                        |
| **`FilmSafelightSwitch`**        | `--flm-bg-elevated`, `1px` `--flm-rule-strong`, safelight status LED | Border shifts to `--flm-amber`                       | Activates `.flm-safelight` (`360ms` transition on `.flm-root`) + `.flm-safelight-pulse` LED | `role="switch"`, `aria-checked`, accessible in all 3 modes                                      |
| **`FilmInput`**                  | `--flm-bg-elevated`, `1px` `--flm-rule-strong`, `2px` radius         | Border lifts to `--flm-amber-text`                   | Focus ring in `--flm-amber-text`                                                            | `aria-invalid="true"`, `--flm-grease-text` border & inline `role="alert"` copy                  |

### Mechanical Shutter Motion Ladder (`--flm-ease-shutter`)

| Token                 | Duration & Curve                          | Darkroom Role                                                                |
| :-------------------- | :---------------------------------------- | :--------------------------------------------------------------------------- |
| `--flm-dur-shutter`   | `110ms` (`cubic-bezier(0.16, 1, 0.3, 1)`) | Shutter buttons, grease-pencil select toggles, ISO dial snaps                |
| `--flm-dur-advance`   | `220ms` (`cubic-bezier(0.16, 1, 0.3, 1)`) | Filmstrip frame focus shift & EXIF loupe inspector updates                   |
| `--flm-dur-safelight` | `360ms` (`cubic-bezier(0.16, 1, 0.3, 1)`) | OC-1A Safelight lamp illumination fade on `.flm-root`                        |
| `--flm-dur-develop`   | `420ms` (`cubic-bezier(0.16, 1, 0.3, 1)`) | Silver-halide print emergence (`.flm-develop-reveal`: `translateY(6px → 0)`) |

All transitions and keyframes (`.flm-develop-reveal`, `.flm-safelight-pulse`, `.flm-spool-spin`) drop to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Tri-State Polarity Rules

All three optical environments — **Darkroom Matte Black**, **Archival Lightbox White**, and **OC-1A Safelight Crimson** — are verified mathematically to surpass **WCAG 2.1 AA (`>= 5.0:1` everywhere)**:

- **Darkroom Matte Black (`.dark` Default)**:
  - `--flm-ink` (`#f0ede6`) on `#10100f` = **`16.28:1`**; `--flm-ink-secondary` (`#cdc8be`) on `#23221f` = **`9.55:1`**; `--flm-ink-muted` (`#a19b90`) on `#23221f` = **`5.76:1`**.
  - Accents: `--flm-amber-text` (`#ff844b`) on `#23221f` = **`6.56:1`**; `--flm-on-amber` (`#10100f`) on `--flm-amber-fill` (`#ff6b2b`) = **`6.70:1`**; `--flm-grease-text` (`#ff7b72`) on `#23221f` = **`6.31:1`**.
- **Archival Lightbox White (`:root`)**:
  - `--flm-ink` (`#141413`) on `#f5f3ee` = **`16.62:1`**; `--flm-ink-secondary` (`#373530`) = **`11.05:1`**; `--flm-ink-muted` (`#59564e`) on `#f5f3ee` = **`6.61:1`** and on `#eae6dc` = **`5.88:1`**.
  - Accents (NEVER use raw `#ff6b2b` on white!): `--flm-amber-text` (`#a33505`) on `#f5f3ee` = **`6.17:1`**; `--flm-on-amber` (`#ffffff`) on `--flm-amber-fill` (`#c4440d`) = **`5.02:1`**; `--flm-grease-text` (`#a81818`) on `#f5f3ee` = **`6.74:1`**; `--flm-on-grease` (`#ffffff`) on `--flm-grease-fill` (`#c82323`) = **`5.64:1`**.
- **Darkroom Safelight Mode (`.flm-safelight`)**:
  - `--flm-ink` (`#ffd4c2`) on `#170707` = **`14.44:1`**; `--flm-ink-secondary` (`#f3a68e`) on `#30100e` = **`8.83:1`**; `--flm-ink-muted` (`#d97c66`) on `#240b0a` = **`6.23:1`**; `--flm-amber-text` (`#ff9468`) on `#30100e` = **`8.03:1`**; `--flm-on-amber` (`#170707`) on `--flm-amber-fill` (`#ff7a45`) = **`7.59:1`**.
- **Permanently Dark Filmstrip Plate Rule**: Film exposure frames sit on `--flm-bg-strip` (`#0a0a09` / `#151413` / `#110404`) and consume `--flm-plate-*` / `--flm-rebate-ink` tokens so exposure strips never turn pale in Light Mode.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** place raw `--flm-amber` (`#ff6b2b`) text on Lightbox White (`#f5f3ee` / `#ffffff`) surfaces — always use `--flm-amber-text` (`#a33505`, `6.17:1`) for Lightbox text and `--flm-amber-fill` (`#c4440d`) for white-label buttons.
2. **DO NOT** let `.flm-safelight` collapse into illegible dark-red-on-black — maintain the calibrated `#ffd4c2` / `#f3a68e` / `#d97c66` / `#ff9468` ink ramp (`>= 6.2:1`).
3. **DO NOT** fake 35mm sprocket holes with broken external PNGs or rigid pixel strips that overflow mobile widths — use pure-CSS `.flm-sprocket-rail` and put `min-w-0` on every grid child for `0px` overflow at `390px`.
4. **DO NOT** inflate corner radii (`rounded-xl`, `rounded-full` cards) or attach bouncy elastic springs to shutter controls — preserve `2px–3px` machined geometry and crisp `110ms` mechanical detents.
5. **DO NOT** render EXIF aperture/shutter specs or darkroom chemical countdown timers without `--flm-font-mono` (`tabular-nums`), and never fall back Chinese headings to legacy Songti.
6. **DO NOT** embed trademarked camera or film brand logos (Kodak, Leica, Fujifilm, Ilford) — keep all stocks and icons clean-room (`SILVER-400`, `AMBER-200`, `TUNGSTEN-800`, `CHROME-100`, `FilmApertureMark`).
