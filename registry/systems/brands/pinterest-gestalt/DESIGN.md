# DESIGN.md — Pinterest Gestalt Visual Masonry Design System

> Unofficial clean-room study inspired by the open-source **Pinterest Gestalt** design system (`pinterest/gestalt` and `gestalt.pinterest.systems`). All examples feature the fictional clean-room curation studio **PinBoard Loom (织板灵感墙)**, original pure-SVG art plates, and open-source Google Fonts with zero Pinterest trademarks or P-logos.

---

## 1. Visual Philosophy: Quiet Chrome, Loud Inspiration

Visual discovery products succeed when the interface recedes so photography, illustration, and color palettes command 90% of the viewport. Pinterest Gestalt establishes unmistakable brand recognition with minimal visual friction:

1. **Neutral Pill Chrome That Never Competes**: Light mode pairs pure `#ffffff` (`--pnt-bg-canvas`) with soft `#f1f1f1` (`--pnt-bg-pill`) and `#e9e9e9` (`--pnt-bg-pill-hover`) capsule surfaces. Dark mode transitions to `#111111` canvases, `#1e1e1e` (`--pnt-bg-card`) containers, and `#2b2b2b` pill buttons. Borders remain whisper-quiet (`--pnt-border`) so organic card silhouettes and spacing create separation.
2. **One Unmistakable Red Signal (`#e60023`)**: Gestalt Red (`--pnt-red`) is rationed deliberately for the full-pill **Save** action, primary creation trigger, and active highlights. In dark mode, small inline red text switches to `#ff4d67` (`--pnt-red-text`) to guarantee WCAG AA legibility over `#111111` and `#1e1e1e`.
3. **Generous Organic Geometry (`16px–24px` + `9999px`)**: Masonry pins carry `16px` (`--pnt-radius-md`) corners; board collages and closeup lightboxes expand to `20px–24px` (`--pnt-radius-lg` / `--pnt-radius-xl`); every search bar, action pill, and topic chip resolves to a tactile `9999px` capsule (`--pnt-radius-pill`).
4. **Zero-Friction Curation Loops**: Hovering or focusing a pin reveals a translucent scrim (`--pnt-scrim`) with a board selector and a one-tap Save pill that snaps into a confirmed dark pill (`Saved`, `--pnt-dark-pill`), alongside Share and Explore-Similar quick icons.

---

## 2. Complete Color & Surface Token Architecture

### 2.1 Surfaces, Pills & Ink (`:root` vs `.dark`)

| Semantic Role             | CSS Variable                                | Light (`:root`)                | Dark (`.dark`)              | Usage                                          |
| :------------------------ | :------------------------------------------ | :----------------------------- | :-------------------------- | :--------------------------------------------- |
| **Gallery Canvas**        | `--pnt-bg` / `--pnt-bg-canvas`              | `#ffffff`                      | `#111111`                   | Full-page visual discovery backdrop            |
| **Card & Elevated Frame** | `--pnt-bg-card` / `--pnt-bg-elevated`       | `#ffffff`                      | `#1e1e1e`                   | Closeup viewer, board cards, settings panels   |
| **Subtle & Wash Wells**   | `--pnt-bg-subtle` / `--pnt-bg-wash`         | `#f6f6f6` / `#efefef`          | `#181818` / `#242424`       | Quiet inset wells & board collage empty slots  |
| **Pill Neutral & Hover**  | `--pnt-bg-pill` / `--pnt-bg-pill-hover`     | `#f1f1f1` / `#e9e9e9`          | `#2b2b2b` / `#3a3a3a`       | Search inputs, topic tabs, secondary pill CTAs |
| **Hover Scrims**          | `--pnt-scrim` / `--pnt-scrim-strong`        | `rgba(17,17,17,0.52)` / `0.78` | `rgba(0,0,0,0.62)` / `0.84` | Pin hover overlays & floating board badges     |
| **Primary Ink**           | `--pnt-ink`                                 | `#111111`                      | `#f5f5f5`                   | Headings, pin titles, primary labels           |
| **Secondary & Muted Ink** | `--pnt-ink-secondary` / `--pnt-ink-muted`   | `#5f5f5f` / `#767676`          | `#c7c7c7` / `#9a9a9a`       | Creator names, save counts, helper copy        |
| **Inverse Ink**           | `--pnt-ink-inverse`                         | `#ffffff`                      | `#111111`                   | Inverse badges and dark-pill captions          |
| **Borders**               | `--pnt-border` / `--pnt-border-strong`      | `#e2e2e2` / `#cdcdcd`          | `#2e2e2e` / `#474747`       | Input strokes & closeup section dividers       |
| **Accessible Focus**      | `--pnt-border-focus` / `--pnt-shadow-focus` | `#0074e8` / `4px blue halo`    | `#68b0ff` / `4px sky halo`  | Keyboard `:focus-visible` indicator            |

### 2.2 Gestalt Red & Semantic Status Palette

| Role                    | CSS Variables                                                                                                                           | Light (`:root`)                               | Dark (`.dark`)                                | Notes                                     |
| :---------------------- | :-------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------- | :-------------------------------------------- | :---------------------------------------- |
| **Gestalt Red CTA**     | `--pnt-red` / `--pnt-red-hover` / `--pnt-red-active` / `--pnt-ink-on-red`                                                               | `#e60023` / `#ad081b` / `#8e0616` / `#ffffff` | `#e60023` / `#ff2a4b` / `#c4001e` / `#ffffff` | Full-pill Save & Create actions           |
| **Red Text & Tint**     | `--pnt-red-text` / `--pnt-red-soft`                                                                                                     | `#cc0000` / `#ffe0e5`                         | `#ff4d67` / `rgba(230,0,35,0.2)`              | Accessible red links, badges & soft tints |
| **Confirmed Dark Pill** | `--pnt-dark-pill` / `--pnt-dark-pill-hover` / `--pnt-ink-on-dark-pill`                                                                  | `#111111` / `#2b2b2b` / `#ffffff`             | `#f5f5f5` / `#e0e0e0` / `#111111`             | Selected tabs & post-save confirmation    |
| **Positive**            | `--pnt-positive` / `--pnt-positive-soft` / `--pnt-positive-ink`                                                                         | `#005f3e` / `#d8f5ea` / `#005f3e`             | `#4ad69d` / `16%` / `#6fe3b4`                 | Claimed domains, verified boards          |
| **Warning**             | `--pnt-warning` / `--pnt-warning-soft` / `--pnt-warning-ink`                                                                            | `#bd5b00` / `#fff0d6` / `#8c4100`             | `#ffbe55` / `16%` / `#ffd080`                 | Board capacity & privacy advisories       |
| **Danger & Info**       | `--pnt-danger` / `--pnt-danger-soft` / `--pnt-danger-ink` / `--pnt-border-danger` / `--pnt-info` / `--pnt-info-soft` / `--pnt-info-ink` | `#cc0000` & `#0074e8`                         | `#ff4d67` & `#68b0ff`                         | Validation errors & curation notices      |

### 2.3 WCAG 2.1 AA Contrast Matrix

| Pair                                          | Light Contrast | Dark Contrast | Grade    |
| :-------------------------------------------- | :------------- | :------------ | :------- |
| `--pnt-ink` on `--pnt-bg-canvas`              | `18.8:1`       | `17.3:1`      | AAA      |
| `--pnt-ink` on `--pnt-bg-card`                | `18.8:1`       | `15.2:1`      | AAA      |
| `--pnt-ink-muted` on `--pnt-bg-canvas`        | `4.54:1`       | `6.7:1`       | AA / AAA |
| `--pnt-ink-on-red` on `--pnt-red`             | `4.68:1`       | `4.68:1`      | AA       |
| `--pnt-ink-on-dark-pill` on `--pnt-dark-pill` | `18.8:1`       | `17.3:1`      | AAA      |

---

## 3. Typography & Visual Hierarchy

- **Display Stack (`--pnt-font-display`)**: `"Plus Jakarta Sans", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Warm circular bowls echo Pinterest Sans across `22px–36px` board headings and closeup titles while keeping Simplified Chinese geometric and modern.
- **Body Stack (`--pnt-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Compact `12px–14px` pin captions and creator counts let visual plates dominate vertical rhythm.
- **Palette & Handle Stack (`--pnt-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Used for extracted hex color swatches, aspect tags, and `@handle` strings.
- **Tabular Counters (`.pnt-tabular`)**: Pin counts and board totals lock numeric width so toggling Save never jitters neighboring elements.

---

## 4. Masonry Geometry, Elevation & Layout Grammar

- **Radius Ladder**:
  - `--pnt-radius-sm` (`12px`): Secondary chips, hotspot popovers, mini collage badges.
  - `--pnt-radius-md` (`16px`): Masonry pin cards, form fields, three-tile collage cells.
  - `--pnt-radius-lg` (`20px`): Board organizer panels and utility containers.
  - `--pnt-radius-xl` (`24px`): Signature Pin closeup viewer and modal shells.
  - `--pnt-radius-pill` (`9999px`): Search bars, filter pills, icon circles, and all primary/secondary buttons.
- **Elevation Restraint**: Grid pins stay borderless and shadow-free at rest so artwork flows seamlessly; `--pnt-shadow-card` elevates board cards and `--pnt-shadow-popover` lifts closeup viewers and floating overlays.
- **Masonry Rhythm**: Variable-height columns (`tall`, `portrait`, `square`, `wide`) prevent artificial row alignment and maximize visual serendipity across desktop (`4` cols), tablet (`2–3` cols), and mobile (`1–2` cols).

---

## 5. Tactile Motion Choreography

| Token               | Value                      | Role                                                            |
| :------------------ | :------------------------- | :-------------------------------------------------------------- |
| `--pnt-dur-tap`     | `120ms` (`--pnt-ease-tap`) | Pill button active press (`scale(0.965)`) & neutral hover fill  |
| `--pnt-dur-overlay` | `180ms` (`--pnt-ease-tap`) | Pin hover scrim (`--pnt-scrim`) & Save pill reveal              |
| `--pnt-dur-card`    | `240ms` (`--pnt-ease-pop`) | Gentle `8px` vertical rise (`.pnt-card-rise`) on filter updates |
| `--pnt-dur-pop`     | `320ms` (`--pnt-ease-pop`) | Tactile `.pnt-save-pop` confirmation bounce on save             |

All transitions and animations honor `@media (prefers-reduced-motion: reduce)`.

---

## 6. Clean-Room Iconography, Art Plates & 7-State Boundaries

- **Rounded `2px` Icons (`PntIcon`)**: Friendly `lucide-react` strokes seated inside circular `#f1f1f1` / `#2b2b2b` wells.
- **Original Vector Art Plates (`PntArtPlate`)**: Eight crafted SVG compositions (ceramics, concrete arches, botanical herbarium, mid-century lamp, indigo weave, courtyard light, Swiss poster, tea ritual) across varied aspect ratios with zero external image hotlinks.
- **Seven-State Coverage**: `PntButton` covers default, hover, active press, keyboard focus, `loading` (`PntSpinner`), and disabled; `PntTextField` covers focus ring (`.pnt-input-ring`), error validation (`.pnt-input-error` + `aria-invalid="true"` + `role="alert"` + `--pnt-shadow-danger`), helper text, and disabled states.

---

## 7. Anti-Slop Redlines

- **NEVER** replace Gestalt's `9999px` capsule buttons and search bars with sharp `2px–4px` corporate boxes.
- **NEVER** trap all pins inside an identical `1:1` square grid — authentic masonry relies on staggered vertical proportions.
- **NEVER** wash whole pages in red backgrounds — reserve `#e60023` strictly for Save, Create, and crisp semantic emphasis.
- **NEVER** render `#e60023` small inline text on `#111111` dark backgrounds — switch to `#ff4d67` (`--pnt-red-text`).
- **NEVER** leave overlay Share / More buttons unwired or include Pinterest P-logos and trademarked assets.
