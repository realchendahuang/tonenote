# DESIGN.md — Leica Kamera Wetzlar Optical & Gallery System (Clean-Room Specification)

> Unofficial 100% clean-room industrial and gallery design specification inspired by **Wetzlar optical instrument craftsmanship (`Leica M-System`, `SL-System`, `Q-System`) and `Leica Galleries` archival monographs** (`leica-camera.com`). Captures the austere visual stillness of German rangefinder engineering and fine-art photographic publishing: matte black-paint brass (`#101010` / `#1A1A1A` / `#242423` / `#0A0A0A`) as the signature Dark chamber inverting gracefully into museum archival rag paper (`#F7F5F0` / `#FFFFFF` / `#ECE8DF`) in Light, disciplined WCAG-calibrated Optical Crimson accents (`#C40F2A` Light AA+ / `#F03E52` Dark AA with `#0F0204` ink), engraved lens-barrel scales (`f/1.4 · 1/1000s · ISO 400 · 0.7 m`), contact-sheet loupe workflows, and an invariant dark rangefinder brightline HUD. All interactive demonstrations use the fictional clean-room optical workshop and archive **Optikon Wetzlar (韦茨拉尔光学画廊)** with zero Leica trademarks or red-dot script marks.

---

## 1. Philosophy & Visual Thesis: Reduction to the Optical Essential

A classic mechanical rangefinder removes everything that stands between eye, light, and decisive moment: three manual controls (aperture ring, shutter dial, focusing tab), an unobstructed optical window etched with brightline frame borders, and a black-paint brass shell designed to disappear in the photographer's hands. Likewise, a fine-art photographic gallery relies on generous cotton-rag margins, razor-sharp hairlines, and muted archival ink so silver-gelatin prints carry all emotional weight. Four unyielding principles anchor this system:

1. **Matte Black-Paint Brass (Dark Default) & Archival Museum Rag Paper (Light)**:
   - **Dark (`.dark`, Default Polarity)** evokes the black-paint brass top plate of a Wetzlar rangefinder and the quiet absorption of a silver-gelatin darkroom: `--lca-bg` (`#101010`) anchors the obsidian-brass floor, `--lca-surface` (`#1a1a1a`) frames milled control panels and contact-sheet mats, `--lca-elevated` (`#242423`) raises loupe overlays and modal inspectors, and `--lca-recessed` (`#0a0a0a`) recesses film trays, table heads, and viewfinder chambers.
   - **Light (`:root`)** translates the same discipline onto museum cotton-rag book paper: `--lca-bg` (`#f7f5f0`) carries the warm unbleached archival ground, `--lca-surface` (`#ffffff`) and `--lca-elevated` (`#ffffff`) present exhibition plates and registration forms with crisp tonal separation, and `--lca-recessed` (`#ece8df`) creates gentle recessed trays for filter bars and EXIF headers. Both polarities are first-class and toggle cleanly without ad-hoc conditional color classes.
2. **Optical Crimson as Punctuation, Never Decoration**:
   - Color in Wetzlar optical design is deliberately scarce—over 90% of any interface remains strictly monochrome (silver, carbon, rag white, matte brass black). Optical crimson appears exclusively as a pinpoint focal signal: shutter release confirmation, active focal-length brightline marker, selected keeper badge, or calibration lock.
   - Because bright crimson can easily fail text contrast on either white paper or charcoal brass, this specification calibrates both modes mathematically:
     - **Light (`:root`)**: `--lca-primary` (`#c40f2a`) pairs with pure `--lca-on-primary` (`#ffffff`, **`6.09:1`** AA+), stepping cleanly to hover `#a30c23` (**`7.97:1`**) and active `#85091c` (**`10.23:1`**). Inline links and badges use `--lca-primary-ink` (`#b30d26`, **`6.99:1`** on `#ffffff`, **`6.42:1`** on `#f7f5f0`, **`6.30:1`** on `#fdf0f2`).
     - **Dark (`.dark`)**: `--lca-primary` illuminates to vibrant viewfinder crimson `#f03e52` paired strictly with obsidian `--lca-on-primary` (`#0f0204`, **`5.35:1`** AA; hover `#ff5c6e` = **`6.80:1`**; active `#e8384c` = **`4.95:1`**), while inline crimson labels lift to `--lca-primary-ink` (`#ff7080`, **`7.14:1`** on `#101010`, **`6.53:1`** on `#1a1a1a`, **`5.83:1`** on `#242423`).
3. **Engraved Lens-Barrel Scales & Brightline Viewfinder HUD**:
   - Optical instruments communicate through calibrated linear scales—engraved white and lacquered brass numerals etched into matte metal (`f/1.4 · f/2 · f/2.8 · f/4 · f/5.6 · f/8 · f/11`, `1/1000 · 1/500 · 1/250 · 1/60`, `0.7 m · 1.2 m · 3 m · ∞`).
   - Every exposure readout, focus distance, and EXIF ledger uses `--lca-font-mono` with `.lca-tabular` and `.lca-engraved` tracking inside precision `1px` rules. Meanwhile, `<LcaViewfinderFrame>` stays anchored on `--lca-hud` (`#101010` / `#0a0a0a`) across both themes so brightline corner brackets (`28mm`, `35mm`, `50mm`, `90mm`), the central rangefinder patch, and `--lca-hud-crimson` / `--lca-hud-brass` metering LEDs remain authentically luminous.
4. **Photographic Hierarchy Over Interface Ornament**:
   - Corners stay crisp (`2px`–`6px`), icons stay whisper-thin (`1.4px` stroke), shadows remain restrained (`--lca-shadow-print`), and motion mirrors the critically damped snap of a mechanical cloth focal-plane shutter (`120ms`). Nothing competes with the frame.

---

## 2. Color & Surface Hierarchy (`tokens.css` Canonical Map)

Every surface layer, optical crimson step, engraved brass ink, hairline border, and viewfinder HUD variable declared in `tokens.css` is authored 100% clean-room and verified to exceed WCAG 2.1 AA (`>= 4.5:1`) in both `:root` (Light) and `.dark` (Dark).

| Semantic Role                     | Token (`tokens.css`)                                                          | Light (`:root`)                               | Dark (`.dark`)                                | Wetzlar Optical & Gallery Platform Usage                                           |
| :-------------------------------- | :---------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- | :--------------------------------------------------------------------------------- |
| **Primary Floor / Brass Body**    | `--lca-bg`                                                                    | `#f7f5f0`                                     | `#101010`                                     | Archival museum cotton-rag floor (Light) / matte black-paint brass chassis (Dark)  |
| **Milled Panel / Exhibition Mat** | `--lca-surface`                                                               | `#ffffff`                                     | `#1a1a1a`                                     | Gallery print cards, contact-sheet workspaces, calibration panels, top bar         |
| **Elevated Loupe Overlay**        | `--lca-elevated`                                                              | `#ffffff`                                     | `#242423`                                     | Darkroom loupe sheets, dial selector overlays, active detail inspectors            |
| **Recessed Film / Header Tray**   | `--lca-recessed`                                                              | `#ece8df`                                     | `#0a0a0a`                                     | EXIF table `<thead>` bars, segmented profile trays, skeleton loading placeholders  |
| **Interactive Hover Surface**     | `--lca-hover`                                                                 | `#e3dfd4`                                     | `#2e2e2c`                                     | Subtle pointer feedback on monochrome buttons, dial ticks, and table rows          |
| **Viewfinder Chamber & Reticle**  | `--lca-hud` / `--lca-hud-grid`                                                | `#101010` / `#2a2a28`                         | `#0a0a0a` / `#242423`                         | Invariant dark optical rangefinder chamber & subtle inner frame ruling             |
| **Signature Optical Crimson**     | `--lca-crimson`                                                               | `#c40f2a`                                     | `#f03e52`                                     | Focal calibration indicator pip, active rangefinder reticle dot, shutter track     |
| **Primary Action Fill**           | `--lca-primary`                                                               | `#c40f2a`                                     | `#f03e52`                                     | Solid shutter/register CTA buttons, active camera switches, keeper selections      |
| **Primary Hover / Active**        | `--lca-primary-hover` / `--lca-primary-active`                                | `#a30c23` / `#85091c`                         | `#ff5c6e` / `#e8384c`                         | Tactile hover and pressed detent states on optical crimson controls                |
| **Ink on Primary Fill**           | `--lca-on-primary`                                                            | `#ffffff`                                     | `#0f0204`                                     | Guaranteed WCAG AA/AA+ contrast foreground paired with `--lca-primary`             |
| **Inline Crimson Action Ink**     | `--lca-primary-ink`                                                           | `#b30d26`                                     | `#ff7080`                                     | Active focal-length tabs, inline monograph links, optical crimson badges           |
| **Crimson Soft Fill & Border**    | `--lca-primary-soft` / `--lca-primary-border`                                 | `#fdf0f2` / `#f0b0ba`                         | `#2e1015` / `#6e222e`                         | Active frame highlights, selected user profiles, critical exposure badges          |
| **Primary Carbon / Silver Ink**   | `--lca-ink`                                                                   | `#121211`                                     | `#f5f3ee`                                     | Exhibition headlines, active EXIF readings, primary dial numerals                  |
| **Secondary Editorial Ink**       | `--lca-ink-secondary`                                                         | `#3f3e3a`                                     | `#c9c6be`                                     | Monograph essay body prose, secondary button text, lens optical descriptions       |
| **Muted Metadata Ink**            | `--lca-ink-muted`                                                             | `#595751`                                     | `#a19e95`                                     | Engraved scale units, table column labels, plate dates, input helper hints         |
| **Disabled Chrome Ink**           | `--lca-ink-disabled`                                                          | `#8f8c83`                                     | `#66645e`                                     | Strictly reserved for non-interactive disabled controls and muted placeholders     |
| **1px Optical Hairline**          | `--lca-hairline`                                                              | `#dfd9cd`                                     | `#292927`                                     | Gallery frame borders, horizontal EXIF dividers, monograph rules                   |
| **Interactive Control Line**      | `--lca-line` / `--lca-line-strong`                                            | `#c7c1b4` / `#9e988a`                         | `#3c3c39` / `#575651`                         | Input/button outlines (`line`) deepening crisply on hover (`line-strong`)          |
| **Focus Border & Dual Ring**      | `--lca-border-focus` / `--lca-shadow-focus`                                   | `#c40f2a` / `2px+4px`                         | `#ff7080` / `2px+4px`                         | High-contrast keyboard focus halo around all controls, dials, and contact frames   |
| **Optical Profile Info State**    | `--lca-info-ink` / `--lca-info-soft` / `--lca-info-border`                    | `#155280` / `#edf5fb` / `#a3cce8`             | `#78c2ff` / `#102333` / `#234c6e`             | Chrome color profiles, 6-bit lens detection notices, informational darkroom notes  |
| **C2PA / Sync Verified Success**  | `--lca-success-ink` / `--lca-success-soft` / `--lca-success-border`           | `#166343` / `#ecf7f1` / `#9bd6ba`             | `#5ed69f` / `#0e261b` / `#1e543b`             | Signed Content Credentials (C2PA), verified DNG checksums, calibrated body status  |
| **Engraved Brass Warning State**  | `--lca-warning-ink` / `--lca-warning-soft` / `--lca-warning-border`           | `#7d4e08` / `#fcf5e6` / `#e6c67e`             | `#f0c259` / `#29200b` / `#5e4816`             | Highlight clipping advisories, manual lens fallback notes, brass focal markers     |
| **Destructive & Format Danger**   | `--lca-danger` / `--lca-danger-hover` / `--lca-on-danger`                     | `#b81428` / `#991020` / `#ffffff`             | `#c41b30` / `#d9273d` / `#ffffff`             | Card format confirmations, destructive plate deletion buttons                      |
| **Danger Soft Telemetry Pair**    | `--lca-danger-ink` / `--lca-danger-soft` / `--lca-danger-border`              | `#a81124` / `#fdf0f2` / `#f0a8b2`             | `#ff7a89` / `#301116` / `#6e232e`             | Invalid serial registration alerts (`--lca-shadow-danger`), rejected frame banners |
| **Viewfinder HUD Invariant Inks** | `--lca-hud-ink` / `--lca-hud-muted` / `--lca-hud-crimson` / `--lca-hud-brass` | `#f5f3ee` / `#a8a59d` / `#ff6678` / `#e6c373` | `#f5f3ee` / `#a8a59d` / `#ff6678` / `#e6c373` | Luminous rangefinder brightlines, shutter LEDs, and brass distance markings in HUD |

---

## 3. Typography & CJK Discipline

Wetzlar optical publications balance three distinct typographic voices: austere German modernist sans-serif for camera menus and bilingual UI controls, classical book-grade serif strictly for Latin exhibition monograph titles, and precision tabular monospace mirroring laser-engraved lens-barrel markings.

- **Archival Exhibition Serif (`--lca-font-serif`)**: `"Newsreader", Georgia, "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", serif` — brings museum-catalogue gravitas to Latin exhibition plate titles (`Plate 04 · Wetzlar Morning Light`) while falling back directly to clean modern Simplified Chinese Hei/Sans strokes (never thin archaic Songti) for crisp CJK rendering.
- **Instrument & Gallery Sans (`--lca-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif` — drives camera settings menus, contact-sheet filters, curatorial descriptions, and bilingual navigation with disciplined neutrality.
- **Engraved Optical Scale Monospace (`--lca-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace` — always combined with `.lca-tabular` (`font-variant-numeric: tabular-nums`) for aperture stops (`f/1.4`), shutter fractions (`1/1000s`), ISO ratings (`ISO 400`), focus scales (`0.7 m`), exposure compensation (`+0.3 EV`), and 6-bit lens codes (`0x1A4`).

| Typographic Role                | Font Stack         | Size / Weight           | Line-Height | Wetzlar Optical & Gallery Role                                                 |
| :------------------------------ | :----------------- | :---------------------- | :---------- | :----------------------------------------------------------------------------- |
| **Exhibition Plate Title**      | `--lca-font-serif` | `24px–34px` / `500–600` | `1.15`      | Hero monograph headings and gallery plate titles (`-0.02em` tracking)          |
| **Camera Panel & Deck Header**  | `--lca-font-sans`  | `15px–17px` / `600`     | `1.35`      | Contact-sheet deck headers, calibration sections, loupe inspectors             |
| **Curatorial Prose & Forms**    | `--lca-font-sans`  | `13px–14px` / `400–500` | `1.6`       | Exhibition essays, camera setting descriptions, form inputs (`1.72` CJK prose) |
| **Engraved Optical Micro-Tag**  | `--lca-font-mono`  | `10px–11px` / `600`     | `1.35`      | Uppercase barrel engravings (`.lca-engraved`, `0.14em` tracking, e.g. `ASPH`)  |
| **EXIF & Viewfinder Telemetry** | `--lca-font-mono`  | `11.5px–13px` / `500`   | `1.45`      | Aperture, shutter speed, ISO, EV scales, and body serials (`.lca-tabular`)     |

### Bilingual CJK & Optical Scale Alignment Rules

1. **Modern CJK Sans Parity**: Even inside `--lca-font-serif` headlines, Simplified Chinese characters resolve cleanly via `"PingFang SC"` / `"Noto Sans SC"` so bilingual titles never suffer hairline-stroke breakdown on high-DPI displays or dark matte brass surfaces.
2. **Generous Gallery Margin & Calm Rhythm**: Give curatorial commentary and exhibition notes generous vertical rhythm (`leading-relaxed`, `space-y-4`), keeping dense technical numbers neatly segregated in bordered engraved strips below or beside the frame.
3. **Zero Line-Break Splitting on Exposure Fractions**: Always attach `whitespace-nowrap shrink-0` and `.lca-tabular` to exposure tuples (`f/2.0 · 1/500s · ISO 400`) and badge statuses (`KEEPER`, `C2PA`, `6-BIT`) so narrow screens never tear shutter fractions across two lines.

---

## 4. Layout Rhythm, Geometry & 390px Safety

Like a finely matted silver-gelatin print or a precision brass top deck, every screen is governed by quiet proportion, crisp orthogonal boundaries, and zero visual clutter.

1. **Austere Optical Geometry Scale**:
   - `--lca-radius-xs` (`2px`): Contact-sheet frame mats, EXIF badges, dial tick selectors, skeleton bars.
   - `--lca-radius-sm` (`4px`): Action buttons, calibration inputs, viewfinder frame chamber, alert banners.
   - `--lca-radius-md` (`6px`): Standard `<LcaPanel>` containers, loupe inspectors, monograph cards.
   - `--lca-radius-lg` (`8px`): Hero gallery showcase shells and flagship rangefinder cards.
   - `--lca-radius-pill` (`9999px`): Optical toggle switches (`<LcaSwitch>`), calibration indicator pips, and aperture iris marks.
2. **Restrained Print & Loupe Elevation**:
   - Default panels sit flat inside `1px solid` `--lca-hairline` borders with subtle `--lca-shadow-print`, reserving `--lca-shadow-loupe` strictly for floating darkroom loupe overlays and elevated modal cards.
   - Never introduce glassmorphic frosted blur, colored ambient drop shadows, or heavy rounded pill buttons that undermine optical seriousness.
3. **390px & 540px Narrow-Viewport Safety**:
   - Every scene root declares `overflow-x-hidden` and every flex/grid column declares `min-w-0` so long focal formulas, EXIF strings, or monograph titles never trigger horizontal page scroll at `390px`.
   - All multi-column EXIF exposure tables wrap inside `overflow-x-auto` containers (`min-w-[580px]`), allowing effortless horizontal scanning on mobile while preserving strict desktop tabular alignment.
   - Contact-sheet frame grids adapt cleanly (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`), engraved dial strips wrap or scroll gracefully, and split-pane loupe inspectors stack cleanly below `lg` (`1024px`).

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- `OptikonMark`: Clean-room geometric concentric aperture-iris emblem driven by `--lca-ink`, `--lca-bg`, and `--lca-crimson` (zero Leica wordmarks or red-dot script trademarks).
- `LcaButton`: Five austere optical variants — `primary` (WCAG-calibrated Optical Crimson), `secondary` (recessed brass/rag key with crisp `1px` border), `outline` (flat `--lca-surface` with `--lca-line` outline), `ghost` (borderless utility trigger), and `danger` (high-contrast format/delete crimson) — covering `sm | md | lg`, `loading` (`<LcaSpinner>`), `disabled`, and `.lca-focus`.
- `LcaBadge`: Engraved-style status badges (`crimson`, `info`, `success`, `brass`, `danger`, `neutral`) with optional calibration dot and monospace `.lca-tabular` lock.
- `LcaPanel`: Hairline-framed optical container (`surface` | `elevated` | `recessed`) with optional engraved micro-label rail and right-aligned EXIF metadata slot.
- `LcaDialScale`: Interactive engraved optical dial strip (`f/1.4 · f/2 · f/2.8 · f/4 · f/5.6 · f/8 · f/11` or shutter speeds `1/2000`–`1/30`) featuring precision graduation ticks and instant mechanical detent selection.
- `LcaViewfinderFrame`: Reusable invariant dark `--lca-hud` rangefinder optical chamber rendering live proportional brightline framelines (`28mm`, `35mm`, `50mm`, `90mm`), center split-image focusing patch, and luminous LED exposure scale.
- `LcaInput`, `LcaSwitch`, `LcaBanner`, `LcaSpinner`, and `LcaSkeleton`: Full interactive state coverage with accessible `aria-invalid`, `role="alert"`, and dual-ring `.lca-focus`.

### Component State Matrix

| Component                   | Default                                                       | Hover                                                                     | Active / Focus-Visible                                                                | Disabled / Loading / Error                                                                         |
| :-------------------------- | :------------------------------------------------------------ | :------------------------------------------------------------------------ | :------------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------------------- |
| **`LcaButton` (`primary`)** | `--lca-primary` bg, `--lca-on-primary` ink, `4px` radius      | Shifts to `--lca-primary-hover` (`120ms`, `.lca-ctrl`)                    | Shifts to `--lca-primary-active`; `.lca-focus` renders dual ring `--lca-shadow-focus` | `disabled`: `opacity: 0.52` + `cursor-not-allowed`; `loading`: `aria-busy="true"` + `<LcaSpinner>` |
| **`LcaButton` (`outline`)** | `--lca-surface` bg, `1px` `--lca-line`, `--lca-ink` ink       | Background shifts to `--lca-hover`, border deepens to `--lca-line-strong` | Border locks to `--lca-border-focus` + `--lca-shadow-focus`                           | Preserves razor-crisp `1px` optical outline while disabled                                         |
| **`LcaDialScale`**          | Engraved `--lca-font-mono` stops along `1px` tick ruler       | Inactive stops highlight cleanly in `--lca-hover` (`120ms`)               | Selected stop locks to `--lca-primary` + `--lca-on-primary` with crimson index tick   | Tabular alignment prevents dial ruler jitter at any aperture/shutter value                         |
| **`LcaInput`**              | `--lca-surface` bg, `1px` `--lca-line`, `4px` radius          | Border deepens to `--lca-line-strong` (`120ms`)                           | Border snaps to `--lca-border-focus` + dual-ring `--lca-shadow-focus`                 | `.lca-input-error` applies `--lca-danger` border + `--lca-shadow-danger` + `role="alert"`          |
| **`LcaSwitch`**             | `--lca-line-strong` off / `--lca-primary` on, pill track      | Smooth `120ms` track transition                                           | `.lca-focus` dual halo around pill track                                              | `disabled`: muted opacity + locked thumb                                                           |
| **`LcaBadge`**              | Semantic `*-soft` bg, `1px` `*-border`, `*-ink`, `2px` radius | Stationary archival stamp unless clickable filter                         | Clickable filter badges expose `.lca-focus`                                           | Guaranteed `>= 6.30:1` contrast in Light and `>= 6.56:1` in Dark                                   |

### Critically Damped Optical Shutter Motion

Wetzlar optical instrumentation moves with silent mechanical poise—zero playful bounce or sluggish fade:

| Token / Animation                  | Timing & Easing                                                    | Role                                                                                      |
| :--------------------------------- | :----------------------------------------------------------------- | :---------------------------------------------------------------------------------------- |
| `--lca-dur-shutter`                | `120ms` `--lca-ease-shutter` (`cubic-bezier(0.22, 0.08, 0.12, 1)`) | Aperture/shutter dial clicks, button feedback, keeper star toggles, switch slides         |
| `--lca-dur-plate` + `lca-plate-in` | `200ms` `--lca-ease-shutter`                                       | Brightline focal-frame resize, darkroom loupe plate transitions, curatorial panel reveals |
| `lca-meter-pulse`                  | `2000ms` ease-in-out infinite                                      | Calm optical exposure lock indicator inside active viewfinder or C2PA telemetry           |
| `lca-spin` / `lca-shimmer`         | `720ms` linear / `1400ms` shutter-ease                             | DNG export spinner (`<LcaSpinner>`) and archival plate loading bars (`<LcaSkeleton>`)     |

All motion automatically reduces to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background pair across archival rag paper Light (`:root`), matte black-paint brass Dark (`.dark`), and the invariant rangefinder viewfinder chamber (`--lca-hud`)—including muted EXIF labels, crimson CTAs, hover/active states, and semantic alerts—is mathematically verified to exceed WCAG 2.1 AA (`>= 4.5:1`):

- **Archival Museum Rag Paper Neutrals (Light `:root`)**:
  - `--lca-ink` (`#121211`) on `--lca-surface` / `--lca-elevated` (`#FFFFFF`) = **`18.74:1`** (AAA), on `--lca-bg` (`#F7F5F0`) = **`17.24:1`** (AAA), on `--lca-recessed` (`#ECE8DF`) = **`15.33:1`** (AAA), on `--lca-hover` (`#E3DFD4`) = **`14.08:1`** (AAA).
  - `--lca-ink-secondary` (`#3F3E3A`) on `#FFFFFF` = **`10.71:1`** (AAA), on `#F7F5F0` = **`9.85:1`** (AAA), on `#ECE8DF` = **`8.76:1`** (AAA), on `#E3DFD4` = **`8.04:1`** (AAA).
  - `--lca-ink-muted` (`#595751`) on `#FFFFFF` = **`7.22:1`** (AAA), on `#F7F5F0` = **`6.64:1`** (AA+), on `#ECE8DF` = **`5.91:1`** (AA+), on `#E3DFD4` = **`5.43:1`** (AA).
- **Matte Black-Paint Brass Neutrals (Dark `.dark`)**:
  - `--lca-ink` (`#F5F3EE`) on `--lca-recessed` (`#0A0A0A`) = **`17.85:1`** (AAA), on `--lca-bg` (`#101010`) = **`17.16:1`** (AAA), on `--lca-surface` (`#1A1A1A`) = **`15.69:1`** (AAA), on `--lca-elevated` (`#242423`) = **`14.01:1`** (AAA), on `--lca-hover` (`#2E2E2C`) = **`12.27:1`** (AAA).
  - `--lca-ink-secondary` (`#C9C6BE`) on `#101010` = **`11.15:1`** (AAA), on `#1A1A1A` = **`10.20:1`** (AAA), on `#242423` = **`9.10:1`** (AAA), on `#2E2E2C` = **`7.97:1`** (AAA).
  - `--lca-ink-muted` (`#A19E95`) on `#101010` = **`7.10:1`** (AAA), on `#1A1A1A` = **`6.50:1`** (AA+), on `#242423` = **`5.80:1`** (AA+), on `#2E2E2C` = **`5.08:1`** (AA).
- **Optical Crimson Dual-Polarity Calibration**:
  - **Light**: `--lca-on-primary` (`#FFFFFF`) on `--lca-primary` (`#C40F2A`) = **`6.09:1`** (AA+), on hover `#A30C23` = **`7.97:1`** (AAA), on active `#85091C` = **`10.23:1`** (AAA). Inline `--lca-primary-ink` (`#B30D26`) on `#FFFFFF` = **`6.99:1`**, on `#F7F5F0` = **`6.42:1`**, on `#ECE8DF` = **`5.72:1`**, on `--lca-primary-soft` (`#FDF0F2`) = **`6.30:1`**.
  - **Dark**: `--lca-on-primary` (`#0F0204`) on `--lca-primary` (`#F03E52`) = **`5.35:1`** (AA), on hover `#FF5C6E` = **`6.80:1`** (AA+), on active `#E8384C` = **`4.95:1`** (AA). Inline `--lca-primary-ink` (`#FF7080`) on `#101010` = **`7.14:1`**, on `#1A1A1A` = **`6.53:1`**, on `#242423` = **`5.83:1`**, on `--lca-primary-soft` (`#2E1015`) = **`6.56:1`**.
- **Metering, C2PA & Archival Semantic Pairs**:
  - **Info (Optical Profile)**: Light `--lca-info-ink` (`#155280`) on `--lca-info-soft` (`#EDF5FB`) = **`7.47:1`**; Dark `#78C2FF` on `#102333` = **`8.36:1`**.
  - **Success (C2PA Verified)**: Light `--lca-success-ink` (`#166343`) on `--lca-success-soft` (`#ECF7F1`) = **`6.60:1`**; Dark `#5ED69F` on `#0E261B` = **`8.84:1`**.
  - **Warning / Brass (Manual Clip)**: Light `--lca-warning-ink` (`#7D4E08`) on `--lca-warning-soft` (`#FCF5E6`) = **`6.52:1`**; Dark `#F0C259` on `#29200B` = **`9.62:1`**.
  - **Danger (Format / Invalid Serial)**: Light `#FFFFFF` on `--lca-danger` (`#B81428`) = **`6.63:1`** (`--lca-danger-ink` `#A81124` on `#FDF0F2` = **`6.83:1`**); Dark `#FFFFFF` on `#C41B30` = **`5.92:1`** (hover `#D9273D` = **`4.87:1`**), `--lca-danger-ink` (`#FF7A89`) on `#301116` = **`6.90:1`**.
- **Invariant Rangefinder Viewfinder Chamber (`#101010` / `#0A0A0A`)**:
  - `--lca-hud-ink` (`#F5F3EE`) = **`17.16:1`–`17.85:1`** (AAA), `--lca-hud-muted` (`#A8A59D`) = **`7.73:1`–`8.05:1`** (AAA), `--lca-hud-crimson` (`#FF6678`) = **`6.73:1`–`7.00:1`** (AA+), `--lca-hud-brass` (`#E6C373`) = **`11.25:1`–`11.71:1`** (AAA).

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER render white text (`#FFFFFF`) over luminous Dark optical crimson (`#F03E52`)**: `#FFFFFF` on `#F03E52` measures `3.82:1` and fails WCAG 2.1 AA. Always pair Light `--lca-primary` (`#C40F2A`) with `#FFFFFF` (`6.09:1`) and Dark `--lca-primary` (`#F03E52`) with `--lca-on-primary` (`#0F0204`, `5.35:1`).
2. **NEVER flood a camera or gallery interface with red backgrounds, neon red glows, or decorative gradients**: Wetzlar visual authority depends on > 90% silent monochrome brass or archival cotton rag paper—Optical Crimson is strictly a surgical focal mark.
3. **NEVER mix cold consumer blue-gray Tailwind slabs into black-paint brass or cotton-rag surfaces**: Every background, mat, and border must derive strictly from `--lca-bg`, `--lca-surface`, `--lca-elevated`, `--lca-recessed`, and `--lca-hairline`.
4. **NEVER render Chinese headings in thin hairline Songti or mix proportional sans numerals into engraved optical scales**: Always pair `--lca-font-mono` + `.lca-tabular` on `f/1.4`, `1/1000s`, `ISO 400`, and `EV` readouts, and rely on modern CJK sans fallbacks.
5. **NEVER use `--lca-ink-disabled` (`#8F8C83` / `#66645E`) for readable EXIF timestamps, plate captions, or column headers**: All legible archival metadata must map to `--lca-ink-muted` (`>= 5.08:1` AA).
6. **NEVER let EXIF exposure tables or contact-sheet strips overflow `390px` mobile screens**: Always enclose EXIF tables inside `overflow-x-auto`, lock scene roots to `overflow-x-hidden`, and apply `min-w-0` on all flex/grid columns.
7. **NEVER embed Leica Camera AG wordmarks, trademarked script logos, or red-dot brand badges**: Anchor all clean-room optical surfaces strictly to `<OptikonMark>` or the host photography studio's own emblem.
