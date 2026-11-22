# DESIGN.md — Google Material 3 & M3 Expressive (Full-Spec)

> Unofficial clean-room design study grounded in live inspection of **`m3.material.io`** and **Material 3 Expressive** specifications: HCT Tonal Surface Elevation, Dynamic Seed Color theming, 35-shape Organic Morphing geometry, and damped-harmonic Spring Motion Physics.

---

## 1. Design Philosophy: Personal, Expressive, Tonal Depth

Material Design 3 replaces flat white cards and heavy drop shadows with **HCT (Hue–Chroma–Tone) Tonal Surface Elevation** and **M3 Expressive** emotional craft:

1. **Color Derives Structure (Not Heavy Shadows)**: Surfaces step cleanly across five tinted neutral container roles (`lowest` → `low` → `default` → `high` → `highest`). Even neutral backgrounds carry subtle chroma from the user's dynamic seed color, so every screen feels cohesively tinted instead of sterile gray.
2. **Expressive Organic Geometry**: M3 Expressive expands beyond rounded rectangles to **35 expressive shapes** — scalloped cookies, 4-leaf clovers, 12-petal flowers, pills, and soft squircles — and **morphs corner radii in response to interaction** (for example, a full pill button softly squares off to `12px` on active press, or a segmented button flattens inner joints while rounding outer ends).
3. **Physics-Driven Spring Motion**: Legacy fixed easing curves are replaced by real spring mechanics (`dampingRatio` + `stiffness`) separated into **Spatial springs** (movement, scale, shape morphing — allowed to overshoot playfully in the Expressive scheme) and **Effects springs** (color, opacity — critically damped at `ζ = 1.0`, zero overshoot).

---

## 2. HCT Tonal Surface Ladder & 4-Seed Dynamic Color

All surface roles shift together whenever a seed color changes (`data-m3-seed="indigo | sage | terracotta | rose"`), maintaining guaranteed WCAG AA/AAA ink contrast across both Light and Dark modes:

| Role Token | Baseline Light (`#6750a4`) | Baseline Dark | Structural Usage |
| :--- | :--- | :--- | :--- |
| `--m3-surface` | `#fef7ff` | `#141218` | Base page canvas |
| `--m3-surface-container-lowest` | `#ffffff` | `#0f0d13` | Recessed canvas / crisp inset inputs & cards |
| `--m3-surface-container-low` | `#f7f2fa` | `#1d1b20` | Elevated content cards, Navigation Rail, list sheets |
| `--m3-surface-container` | `#f3edf7` | `#211f26` | Default grouped containers, navigation bars |
| `--m3-surface-container-high` | `#ece6f0` | `#2b2930` | Search pills, floating toolbars, active panels, dialogs |
| `--m3-surface-container-highest` | `#e6e0e9` | `#36343b` | Filled input fields, badges, switch tracks (off) |
| `--m3-primary` / `--m3-on-primary` | `#6750a4` / `#ffffff` | `#d0bcff` / `#381e72` | High-emphasis Filled buttons, active switch tracks, FAB |
| `--m3-primary-container` / `on` | `#eaddff` / `#21005d` | `#4f378b` / `#eaddff` | Vibrant Floating Toolbars, user chat bubbles, primary FABs |
| `--m3-secondary-container` / `on` | `#e8def8` / `#1d192b` | `#4a4458` / `#e8def8` | Active Navigation Rail pill (`56×32px`), tonal buttons, selected chips |
| `--m3-tertiary-container` / `on` | `#ffd8e4` / `#31111d` | `#633b48` / `#ffd8e4` | Complementary playful accent badges, organic artwork medallions |
| `--m3-outline-variant` | `#cac4d0` | `#49454f` | Quiet `1px` dividers and outlined card edges |

### Dynamic Seed Presets (Light & Dark Calibrated)
- **Indigo / Lavender (Baseline)**: `#6750a4` light / `#d0bcff` dark
- **Sage Teal**: `#006a60` light / `#82d5c8` dark (`#f4fbf8` → `#dde4e1` light ladder; `#0e1513` → `#303735` dark ladder)
- **Terracotta Clay**: `#9a4522` light / `#ffb59a` dark (`#fff8f6` → `#ebe0db` light ladder; `#1a110e` → `#3d322e` dark ladder)
- **Sunset Rose**: `#984061` light / `#ffb1c8` dark (`#fff8f8` → `#ebdfe1` light ladder; `#191113` → `#3c3235` dark ladder)

---

## 3. Typography & CJK Mixed-Script Discipline

Grounded in live `m3.material.io` `--mio-theme-v2-*` type tokens:
- **Display Font (`--m3-font-display`)**: `"Plus Jakarta Sans", "Roboto Flex", "PingFang SC", "Noto Sans SC", sans-serif` — captures Google Sans's open circular counters and warm geometric terminals.
- **Body & UI Font (`--m3-font-body`)**: `"Roboto Flex", "Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", sans-serif` — Google's open-source variable font with optical size scaling (`opsz 8–144`).
- **Monospace (`--m3-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` with `tabular-nums` for hex readouts and spring equations.
- **Type Scale (Live `m3.material.io`)**:
  - Hero / Display XL: `57px–72px / 1.04`, weight `500–600`, tracking `-0.025em`
  - Headline L / M / S: `32px / 28px / 24px`, line-height `1.2`, weight `500`
  - Title L / M / S: `22px (400)` / `16px (500)` / `14px (500)`
  - Body L / M: `16px / 1.55` & `14px / 1.5`
  - Label L / M: `14px (500)` & `12px (500)`
- **CJK Rule**: Never degrade Chinese headings or body text to Songti (`SimSun`). Always fall back directly to `"PingFang SC", "Noto Sans SC", "Microsoft YaHei"` with `1.65`–`1.72` body line-height and `1.25` heading line-height.

---

## 4. Organic Shape System & Interactive Morphing

| Shape Token | Radius / Form | Typical Use |
| :--- | :--- | :--- |
| `--m3-radius-xs` | `4px` | Inner grouped-list seams, tooltips, compact tags |
| `--m3-radius-sm` | `8px` | Assist & Filter chips, small badges |
| `--m3-radius-md` | `12px` | Pressed pill morph target, text fields, small cards |
| `--m3-radius-lg` | `16px` | Standard FAB (`56×56px`), nested cards, menu popovers |
| `--m3-radius-xl` | `28px` | Expressive Bento cards, dialogs, bottom sheets, large FABs |
| `--m3-radius-full` | `9999px` | Filled/Tonal buttons, Floating Toolbars, Search bars, Nav Rail active pills |
| **Organic SVG Shapes** | `clover-4`, `cookie-8`, `flower-12`, `squircle`, `pill` | Hero spotlights, avatars, loading morphs, audio album artwork, interactive badges |

---

## 5. Spring Motion Physics (Live `m3.material.io/styles/motion/overview/specs`)

| Token | Physics (`ζ`, `k`) | CSS Web Equivalent | Role |
| :--- | :--- | :--- | :--- |
| `--m3-spring-expressive-fast` | `ζ = 0.6, k = 800` | `380ms linear(...)` / `350ms cubic-bezier(0.42, 1.67, 0.21, 0.90)` | Button corner morph, switch thumb pop, FAB menu bloom (~9.5% bounce) |
| `--m3-spring-expressive-default` | `ζ = 0.8, k = 380` | `500ms linear(...)` / `500ms cubic-bezier(0.38, 1.21, 0.22, 1.00)` | Shape morphing containers, floating toolbar reveal, sheet expansion |
| `--m3-spring-standard-fast` | `ζ = 0.9, k = 1400` | `320ms linear(...)` / `350ms cubic-bezier(0.27, 1.06, 0.18, 1.00)` | Dense utilitarian workflows where minimal overshoot is preferred |
| `--m3-spring-effects-fast` | `ζ = 1.0, k = 3800` | `150ms linear(...)` / `150ms cubic-bezier(0.31, 0.94, 0.34, 1.00)` | Color washes, hover state layers, opacity fades (strictly 0% overshoot) |

- Always honor `@media (prefers-reduced-motion: reduce)` by collapsing spatial spring transforms and disabling continuous ambient rotations.

---

## 6. Iconography & Expressive Component Anatomy

- **Material Symbols Rounded Calibration (`M3Icon`)**: `1.75px` default stroke at `20px` (1.85px at `16px`, 1.65px at `24px`) with round caps and joins.
- **Navigation Rail Active Indicator**: `56×32px` `rounded-full` pill tinted in `--m3-secondary-container` (never a raw sidebar left border bar).
- **Split Button (`M3SplitButton`)**: Two coupled buttons separated by a `2px` gap — the leading pill triggers the default action; the trailing rounded cap rotates its chevron `180°` and morphs into a circle when opening the menu.
- **M3 Switch (`M3Switch`)**: Authentic `52×32px` pill track (`outline` border when off, `primary` fill when on); thumb physically grows from `16px` (off) to `24px` (on with check icon) using `--m3-spring-expressive-fast`.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** use pure `#000000` dark backgrounds or flat un-tinted `#f5f5f5` cards — always step through the 5 HCT tinted surface-container tokens so elevation reads via hue-consistent tone.
- **DO NOT** stack heavy blurred Material 2 drop shadows (`0 12px 32px rgba(0,0,0,0.3)`) onto cards; M3 elevation is tonal first and shadow second.
- **DO NOT** apply bouncy Expressive Spatial springs (`ζ = 0.6`) to background color or opacity transitions — color/alpha changes MUST use zero-overshoot Effects tokens (`ζ = 1.0`).
- **DO NOT** ship generic iOS-style switches (`20px` fixed circle) or flat square tabs; use M3's growing-thumb `52×32px` switch, `56×32px` active rail pills, and pill-to-`12px` expressive press morphs.
- **DO NOT** include proprietary Google logos, Android mascots, or Songti CJK font fallbacks.
