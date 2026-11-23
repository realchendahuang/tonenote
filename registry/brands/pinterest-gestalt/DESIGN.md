# DESIGN.md — Pinterest Gestalt Visual Masonry Design System

> Unofficial clean-room study inspired by the open-source **Pinterest Gestalt** design system (`pinterest/gestalt` and `gestalt.pinterest.systems`). All examples feature the fictional clean-room curation studio **PinBoard Loom (织板灵感墙)**, original pure-SVG art plates, and open-source Google Fonts with zero Pinterest trademarks or P-logos.

---

## 1. Philosophy: Quiet Chrome, Loud Inspiration

Visual discovery products live or die by one simple restraint rule: **the interface must step backward so the artwork steps forward**. Pinterest Gestalt achieves effortless calm and immediate recognition through four architectural pillars:

1. **Neutral Pill Chrome That Never Competes**: Light mode pairs pure `#ffffff` (`--pnt-bg-canvas`) with soft `#f1f1f1` (`--pnt-bg-pill`) and `#e9e9e9` (`--pnt-bg-pill-hover`) capsule surfaces. Dark mode shifts to deep `#111111` canvases, `#1e1e1e` (`--pnt-bg-card`) containers, and `#2b2b2b` pill buttons. Borders remain subtle (`--pnt-border`) because cards separate naturally via generous whitespace and rounded silhouettes.
2. **One Unmistakable Red Signal (`#e60023`)**: Gestalt Red (`--pnt-red`) is rationed like studio vermilion. It appears on the full-pill **Save** action, primary creation button, and active brand accents—never splashed indiscriminately across secondary toolbars. In dark mode, small inline red text steps up to `#ff4d67` (`--pnt-red-text`) to guarantee WCAG AA contrast on `#111111` and `#1e1e1e`.
3. **Generous Organic Geometry (`16px–24px` + `9999px`)**: Masonry pins carry `16px` (`--pnt-radius-md`) corners; three-tile board collages and closeup lightboxes scale up to `20px–24px` (`--pnt-radius-lg` / `--pnt-radius-xl`); every action button, filter chip, and search field resolves to a tactile `9999px` capsule (`--pnt-radius-pill`).
4. **Zero-Friction Curation Loops**: Hovering or focusing a pin surfaces a translucent scrim (`--pnt-scrim`) with a board selector and a one-tap Save pill that snaps into a confirmed dark pill (`Saved`), letting creators collect dozens of visual references without breaking flow.

---

## 2. Color Architecture (`:root` + `.dark`)

| Semantic Token                                          | Light Mode (`:root`)              | Dark Mode (`.dark`)                 | Role & Contrast Guidance                                  |
| :------------------------------------------------------ | :-------------------------------- | :---------------------------------- | :-------------------------------------------------------- |
| `--pnt-bg-canvas` / `--pnt-bg`                          | `#ffffff`                         | `#111111`                           | Primary gallery screen backdrop                           |
| `--pnt-bg-card` / `--pnt-bg-elevated`                   | `#ffffff`                         | `#1e1e1e`                           | Closeup frames, board drawers, settings panels            |
| `--pnt-bg-pill` / `--pnt-bg-pill-hover`                 | `#f1f1f1` / `#e9e9e9`             | `#2b2b2b` / `#3a3a3a`               | Search bar, secondary pill buttons, filter chips          |
| `--pnt-bg-subtle` / `--pnt-bg-wash`                     | `#f6f6f6` / `#efefef`             | `#181818` / `#242424`               | Quiet card wells, board collage empty tiles               |
| `--pnt-red` / `--pnt-red-hover`                         | `#e60023` / `#ad081b`             | `#e60023` / `#ff2a4b`               | Iconic Gestalt Red Save & primary pill CTAs               |
| `--pnt-ink-on-red`                                      | `#ffffff`                         | `#ffffff`                           | Crisp white label strictly on `--pnt-red` (`4.7:1+`)      |
| `--pnt-red-text` / `--pnt-red-soft`                     | `#cc0000` / `#ffe0e5`             | `#ff4d67` / `rgba(230, 0, 35, 0.2)` | Accessible red links, badges, and soft error tints        |
| `--pnt-dark-pill` / `--pnt-ink-on-dark-pill`            | `#111111` / `#ffffff`             | `#f5f5f5` / `#111111`               | Selected topic pills & post-save confirmation badges      |
| `--pnt-ink` / `--pnt-ink-secondary` / `--pnt-ink-muted` | `#111111` / `#5f5f5f` / `#767676` | `#f5f5f5` / `#c7c7c7` / `#9a9a9a`   | Headlines, pin metadata, timestamps                       |
| `--pnt-border` / `--pnt-border-strong`                  | `#e2e2e2` / `#cdcdcd`             | `#2e2e2e` / `#474747`               | Subtle input strokes and closeup dividers                 |
| `--pnt-border-focus`                                    | `#0074e8`                         | `#68b0ff`                           | Gestalt accessible blue focus halo (`--pnt-shadow-focus`) |
| `--pnt-positive` / `--pnt-warning` / `--pnt-danger`     | `#005f3e` / `#bd5b00` / `#cc0000` | `#4ad69d` / `#ffbe55` / `#ff4d67`   | Verification checks, board limits, form validation        |

---

## 3. Typography & Visual Hierarchy

- **Display Stack (`--pnt-font-display`)**: `"Plus Jakarta Sans", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Friendly geometric proportions with open circular bowls that echo Pinterest Sans across `24px–40px` board headers and closeup titles.
- **UI & Metadata Stack (`--pnt-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif`. Tight, unobtrusive caption labels (`12px–14px`) under pins so images own vertical attention.
- **Palette & Handle Stack (`--pnt-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`. Used strictly for extracted hex color chips, aspect ratio tags, and `@handle` strings.
- **Tabular Counters (`.pnt-tabular`)**: Pin totals, board follower counts, and color percentages use `tabular-nums` so interactive save increments never jitter adjacent pills.

---

## 4. Radii, Masonry Rhythm & Elevation

- **`--pnt-radius-sm` (`12px`)**: Compact secondary badges, hotspot popovers, and mini swatch chips.
- **`--pnt-radius-md` (`16px`)**: Standard masonry pin cards, form inputs, and three-tile collage grid corners.
- **`--pnt-radius-lg` (`20px`)**: Board organizer cards and sidebar utility panels.
- **`--pnt-radius-xl` (`24px`)**: Signature Pin closeup container and featured hero collage shell.
- **`--pnt-radius-pill` (`9999px`)**: Search inputs, category tabs, icon circles, and every primary/secondary CTA.
- **Elevation Restraint**: Grid pins carry zero heavy box-shadow at rest (`--pnt-shadow-card` only on elevated panels; `--pnt-shadow-popover` on closeup cards and floating board selectors). Depth comes from staggered vertical heights (`tall`, `portrait`, `square`, `wide`) rather than heavy drop shadows.

---

## 5. Tactile Motion Choreography

| Token               | Value                      | Role                                                                       |
| :------------------ | :------------------------- | :------------------------------------------------------------------------- |
| `--pnt-dur-tap`     | `120ms` (`--pnt-ease-tap`) | Full-pill button active press (`scale(0.965)`) & neutral fill shift        |
| `--pnt-dur-overlay` | `180ms` (`--pnt-ease-tap`) | Smooth masonry hover scrim (`--pnt-scrim`) & Save pill reveal              |
| `--pnt-dur-card`    | `240ms` (`--pnt-ease-pop`) | Gentle `8px` vertical entrance (`pnt-card-rise`) when filtering categories |
| `--pnt-dur-pop`     | `320ms` (`--pnt-ease-pop`) | Tactile `pnt-save-pop` confirmation bounce when a pin lands in a board     |

All transitions collapse immediately to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. Clean-Room Iconography, Art Plates & 7-State Boundaries

- **Rounded `2px` Utility Icons (`PntIcon`)**: Crisp `lucide-react` strokes inside circular `#f1f1f1` / `#2b2b2b` action buttons.
- **Original Pure-SVG Art Plates (`PntArtPlate`)**: Eight hand-crafted vector compositions (terracotta vessels, sunlit concrete arch, botanical herbarium, mid-century lamp, indigo woven textile, courtyard shadow, Swiss grid poster, matcha tea ritual) rendered across varied aspect ratios so every masonry column feels like a curated art gallery with zero external image dependencies.
- **Interactive Boundary Coverage**: Every form field (`PntTextField`) supports focus rings, disabled state, helper text, and accessible inline validation (`aria-invalid="true"` + `role="alert"`). Every primary action (`PntButton`) supports `loading` with an embedded spinner (`PntSpinner`) and disabled states.

---

## 7. Anti-Slop Redlines

- **NEVER** use sharp `0px–4px` rectangles for primary buttons or search inputs — Gestalt actions are full `9999px` capsules.
- **NEVER** force every pin into an identical `1:1` square grid — authentic masonry depends on staggered heights.
- **NEVER** drown the canvas in decorative red banners — Gestalt Red (`#e60023`) belongs to Save, Create, and crisp semantic highlights.
- **NEVER** render unreadable `#e60023` small body text on `#111111` dark surfaces — always switch small red labels to `#ff4d67` (`--pnt-red-text`).
- **NEVER** include Pinterest trademarks, P-logos, or scraped copyrighted photography.
