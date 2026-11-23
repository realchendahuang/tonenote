# DESIGN.md — Volvo Nordic Sanctuary (Skandia Haven Mobility Spec)

> Unofficial 100% clean-room design language study inspired by **Scandinavian safety-first calm editorial mobility and quiet-luxury cabin HMI principles** (`volvocars.com`). Rooted in serene Nordic frost-white (`#fafafa` / `#ffffff` / `#f2f4f6`) and low-glare midnight fjord-slate (`#10151b` / `#182029` / `#212c38`), anchored by signature Volvo Nordic Blue (`#1c5ba8` Light AA / `#70b0ff` Dark) and warm tactile Nordic Birch & Oatmeal accents (`#f5f1ea` / `#705330` Light; `#24211c` / `#d8c3a3` Dark), generous breathable editorial margins, gentle `4px / 8px / 12px` corners, and glance-legible safety telemetry designed for eyes in motion. All vehicles (`Skandia Haven Mobility` / 斯堪迪亚护航出行 — `SH-90 Sanctuary`, `SH-60 Nordic`, `SH-40 Urban`), sensor modules (`SafeSpace Pilot 4.2`), and owner profiles are clean-room fictional domains with zero Volvo trademarks, iron-marks, or proprietary font binaries.

---

## 1. Philosophy & Visual Thesis: Scandinavian Calm Safety & Quiet Luxury

Automotive digital design is often polarized between two stressful extremes: motorsport aggressiveness drenched in crimson gauges and carbon-fiber textures, or ultra-austere gallery minimalism that strips away human warmth. The **Volvo Nordic Sanctuary** language charts a distinctly Scandinavian third path—treating both editorial web storytelling and in-cabin driver interfaces like a bright, tranquil Swedish living room engineered around human protection:

1. **Frost-White Daylight & Midnight Fjord-Slate Calm (`#fafafa` / `#f2f4f6` ↔ `#10151b` / `#182029`)**: In Light Mode (`:root`, default), pages breathe across soft Nordic frost-white (`--vlv-bg: #fafafa`), crisp sanctuary planes (`--vlv-surface: #ffffff`), and cool architectural mist (`--vlv-surface-elevated: #f2f4f6`). Rather than inverting into pitch-black abyssal glare at night, Dark Mode (`.dark`) settles into low-fatigue midnight fjord-slate (`--vlv-bg: #10151b`), serene cabin slate (`--vlv-surface: #182029`), and elevated instrument fjord (`--vlv-surface-elevated: #212c38`) so dark-adapted driver eyes remain relaxed on winter highways.
2. **Signature Volvo Nordic Blue & Warm Nordic Birch Harmony**: Primary actions, active driver-assist toggles, and keyboard focus halos speak in trustworthy **Volvo Nordic Blue**—calibrated to `#1c5ba8` (`6.75:1` with white) in Light Mode and luminous fjord sky `#70b0ff` (`8.02:1` with `#081729`) in Dark Mode. To preserve authentic Scandinavian warmth, editorial callouts and tactile material cards introduce **Nordic Birch & Oatmeal** surfaces (`--vlv-surface-birch: #f5f1ea` Light / `#24211c` Dark) paired with warm driftwood ink (`--vlv-birch-ink: #664a28` Light / `#e0cca8` Dark). This cool-blue + warm-birch dialogue immediately distinguishes `volvo-nordic` from Polestar's stark `0px` monochrome-plus-gold minimalism and Porsche's racing-red track ergonomics.
3. **Safety-First Telemetry Designed for "Eyes in Motion"**: Every cabin readout prioritizes immediate comprehension at a fraction-of-a-second glance. Active safety status (LiDAR `250 m` range, Driver Understanding monitoring, CleanZone `PM2.5` air quality, and Pilot Assist `2.5 s` headway) presents calm, unambiguous numbers with explicit text labels and semantic icons—never relying on blinking alarm rings or cluttered gauge needles. Critical danger red (`--vlv-danger`) is reserved exclusively for genuine safety interventions and form validation failures, keeping its signal unmistakable.
4. **Generous Breathable Editorial Margins & Gentle Organic Geometry**: Where aggressive hardware UIs crowd dense data grids against sharp `0px` edges, Nordic sanctuary layouts grant generous vertical pacing, calm `4px / 8px / 12px` softly machined radii (`--vlv-radius-sm`, `--vlv-radius-md`, `--vlv-radius-lg`), subtle atmospheric card lift (`--vlv-shadow-card`), and unhurried `200ms–340ms` glide transitions (`--vlv-ease-calm`) with zero jarring spring overshoot.

---

## 2. Color & Surface Hierarchy (`:root` Nordic Frost + `.dark` Midnight Fjord-Slate)

Every frost plane, fjord slate cabin layer, Nordic Blue action token, warm birchwash surface, safety telemetry state, border, and double-offset focus ring is paired symmetrically across Light Mode (`:root`, default) and Dark Mode (`.dark`). All 31 semantic token groups below map 1:1 to `tokens.css`:

| CSS Token (`tokens.css`)                      | Light Mode (`:root`, Default)          | Dark Mode (`.dark`)                     | Scandinavian Editorial & Cabin HMI Role                                                       |
| :-------------------------------------------- | :------------------------------------- | :-------------------------------------- | :-------------------------------------------------------------------------------------------- |
| `--vlv-bg`                                    | `#fafafa`                              | `#10151b`                               | Serene Nordic frost-white canvas (Light) / low-glare midnight fjord-slate cabin (Dark)        |
| `--vlv-surface`                               | `#ffffff`                              | `#182029`                               | Primary sanctuary cards, editorial showcases, SafeSpace HMI modules, settings panels          |
| `--vlv-surface-elevated`                      | `#f2f4f6`                              | `#212c38`                               | Cool Nordic mist telemetry tiles, segmented headway tracks, table headers, skeletons          |
| `--vlv-surface-hover`                         | `#e7ebf0`                              | `#2a3746`                               | Gentle hover state on secondary buttons, unselected cabin modes, and diagnostic rows          |
| `--vlv-surface-birch`                         | `#f5f1ea`                              | `#24211c`                               | Warm Nordic Birch & Oatmeal tactile surface for material stories and hospitality callouts     |
| `--vlv-surface-wool`                          | `#eceae4`                              | `#202429`                               | Tailored Scandinavian wool-blend secondary swatch surface for interior atmosphere demos       |
| `--vlv-surface-fjord` / `--vlv-ink-on-fjord`  | `#182029` / `#f2f5f8`                  | `#131a22` / `#f2f5f8`                   | Deep fjord contrast band for cabin silhouette schematics and night-mode material previews     |
| `--vlv-ink`                                   | `#141a21`                              | `#f2f5f8`                               | Primary editorial & HMI ink for serif display headlines, LiDAR readouts, and active labels    |
| `--vlv-ink-secondary`                         | `#374350`                              | `#c6d0db`                               | Calm narrative copy, safety heritage prose, material provenance notes, and setting guides     |
| `--vlv-ink-muted`                             | `#515e6d`                              | `#9aa8b8`                               | Monospace eyebrows, unit denominators (`µg/m³`, `km/h`), timestamps, and helper captions      |
| `--vlv-primary`                               | `#1c5ba8`                              | `#70b0ff`                               | Signature Volvo Nordic Blue CTA fill, active Care Key speed cap, and primary control tint     |
| `--vlv-primary-hover`                         | `#154887`                              | `#8dc1ff`                               | Unhurried hover shift for Nordic Blue primary controls (`9.10:1` Light / `9.62:1` Dark)       |
| `--vlv-primary-soft`                          | `rgba(28, 91, 168, 0.1)`               | `rgba(112, 176, 255, 0.16)`             | Soft Nordic Blue badge wash, active filter pill backdrop, and Pilot Assist highlight          |
| `--vlv-primary-ink`                           | `#164c8e`                              | `#85bdff`                               | High-contrast Nordic Blue inline links, active tab labels, and telemetry accent numbers       |
| `--vlv-primary-border`                        | `rgba(28, 91, 168, 0.32)`              | `rgba(112, 176, 255, 0.4)`              | Soft Nordic Blue border for active material selectors and soft informational badges           |
| `--vlv-ink-on-primary`                        | `#ffffff`                              | `#081729`                               | Button & pill foreground paired with `--vlv-primary` (`6.75:1` Light / `8.02:1` Dark)         |
| `--vlv-birch` / `--vlv-birch-hover`           | `#705330` / `#5b4224`                  | `#d8c3a3` / `#e5d4b9`                   | Warm Nordic Birch secondary action fill for bespoke interior & hospitality workflows          |
| `--vlv-birch-soft` / `--vlv-birch-ink`        | `rgba(150, 118, 78, 0.14)` / `#664a28` | `rgba(216, 195, 163, 0.16)` / `#e0cca8` | Soft oatmeal badge wash and warm driftwood text inside birch sanctuary cards                  |
| `--vlv-birch-border` / `--vlv-ink-on-birch`   | `#d7cab8` / `#ffffff`                  | `#4d4437` / `#1f1911`                   | Tactile birch card outline and high-contrast foreground on `--vlv-birch` (`7.07:1`/`10.17:1`) |
| `--vlv-safe` / `--vlv-safe-hover`             | `#186f4c` / `#12593c`                  | `#4cd99c` / `#6ee3b0`                   | Verified SafeSpace active shield, CleanZone clean air confirmation, circularity pass CTA      |
| `--vlv-safe-soft` / `--vlv-safe-ink`          | `rgba(24, 111, 76, 0.11)` / `#145e40`  | `rgba(76, 217, 156, 0.16)` / `#72e6b4`  | Calm forest-green active safety pills (`LiDAR Ready`, `PM2.5 Optimal`, `Belt Verified`)       |
| `--vlv-safe-border` / `--vlv-ink-on-safe`     | `rgba(24, 111, 76, 0.3)` / `#ffffff`   | `rgba(76, 217, 156, 0.38)` / `#062115`  | Subtle perimeter ring for healthy safety sensors and high-contrast button ink                 |
| `--vlv-warn` / `--vlv-warn-hover`             | `#965800` / `#7a4700`                  | `#f0b954` / `#f5c976`                   | Calm amber driver advisory fill (e.g., icy road sensor notice, Care Key speed advisory)       |
| `--vlv-warn-soft` / `--vlv-warn-ink`          | `rgba(150, 88, 0, 0.11)` / `#7f4a00`   | `rgba(240, 185, 84, 0.16)` / `#f7cd7c`  | Non-alarmist amber advisory banners and attention-monitoring badge copy                       |
| `--vlv-warn-border` / `--vlv-ink-on-warn`     | `rgba(150, 88, 0, 0.32)` / `#ffffff`   | `rgba(240, 185, 84, 0.4)` / `#241602`   | Advisory border and readable foreground inside `--vlv-warn` controls                          |
| `--vlv-danger` / `--vlv-danger-hover`         | `#ba2634` / `#991d29`                  | `#ff7a85` / `#ff99a1`                   | Reserved strictly for critical collision intervention, child-lock alerts, and form errors     |
| `--vlv-danger-soft` / `--vlv-danger-ink`      | `rgba(186, 38, 52, 0.1)` / `#a01e2b`   | `rgba(255, 122, 133, 0.16)` / `#ffa1a8` | Validation `role="alert"` diagnostic copy and critical sensor fault banner backdrop           |
| `--vlv-danger-border` / `--vlv-ink-on-danger` | `rgba(186, 38, 52, 0.34)` / `#ffffff`  | `rgba(255, 122, 133, 0.44)` / `#290609` | Error callout border and high-contrast label foreground inside `--vlv-danger` actions         |
| `--vlv-border` / `--vlv-border-strong`        | `#dde3ea` / `#b9c5d3`                  | `#283544` / `#3d4f64`                   | Subtle frost/fjord panel framing vs tactile interactive input and secondary button strokes    |
| `--vlv-border-focus` / `--vlv-divider`        | `#1c5ba8` / `rgba(20, 26, 33, 0.09)`   | `#70b0ff` / `rgba(242, 245, 248, 0.1)`  | Nordic Blue keyboard focus outline and serene horizontal row dividers                         |
| `--vlv-shadow-card` / `--vlv-shadow-focus`    | Whisper lift + `4px` `#1c5ba8` halo    | Soft cabin depth + `4px` `#70b0ff` halo | Quiet physical layering paired with unmistakable double-offset keyboard focus visibility      |

---

## 3. Typography & CJK Discipline

Inspired by the evolution from Volvo Novum and editorial Antikva serifs toward modern glance-legible cabin typography, this system weaves three open-source type voices into a serene bilingual hierarchy:

- **Glance-Legible Humanist Sans (`--vlv-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif`. Serves all navigation chrome, SafeSpace HMI controls, Care Key speed selectors, body paragraphs, and button labels—prioritizing wide counters and instant optical distinction between numerals and characters for eyes in motion.
- **Quiet-Luxury Editorial Serif (`--vlv-font-serif`)**: `"Newsreader", "Noto Serif SC", "PingFang SC", "Hiragino Sans GB", Georgia, serif`. Used sparingly and intentionally for flagship hero philosophies (`"Calm safety, designed around people."` / `"以人为本的北欧静谧护航"`), safety heritage milestones (`1959 · Three-Point Restraint`), and sanctuary material chapter titles, adding unmistakable Scandinavian literary poise that separates Volvo Nordic from industrial-stark EV brands.
- **Safety Telemetry & Cabin Metrics Mono (`--vlv-font-mono`)**: `"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`. Anchors uppercase section eyebrows (`SAFESPACE · LIDAR`, `CLEANZONE · PM2.5`), exact distance/air-quality figures (`250 m`, `4 µg/m³`, `2.5 s`, `130 km/h`), circularity percentages (`25% Recycled Steel`), and owner profile codes.
- **Bilingual CJK Breathing Room & Tabular Discipline (`.vlv-tabular`)**: Simplified Chinese editorial copy breathes generously at `13.5px–15px` with `line-height: 1.68` so safety narratives feel calm rather than cramped. Every telemetry figure, headway interval, speed cap, and circularity percentage MUST carry `.vlv-tabular` (`font-variant-numeric: tabular-nums`) to eliminate micro-jitter during live HMI adjustments.

| Type Role                           | Font Token         | Size / Line-Height     | Weight    | Scandinavian Mobility & Cabin HMI Application                                     |
| :---------------------------------- | :----------------- | :--------------------- | :-------- | :-------------------------------------------------------------------------------- |
| **Editorial Sanctuary Headline**    | `--vlv-font-serif` | `28px–42px` / `1.12`   | `500–600` | Flagship hero statements, safety heritage chapters, interior philosophy quotes    |
| **Glanceable HMI Telemetry Figure** | `--vlv-font-mono`  | `22px–30px` / `1.12`   | `500–600` | LiDAR perimeter (`250 m`), CleanZone (`4 µg/m³`), Care Key cap (`130 km/h`)       |
| **Section & Module Heading**        | `--vlv-font-sans`  | `16px–19px` / `1.32`   | `600`     | SafeSpace workbench cards, sustainable material profiles, owner settings sections |
| **Narrative Prose & Safety Copy**   | `--vlv-font-sans`  | `13.5px–15px` / `1.68` | `400–500` | Safety heritage explanations, wool/birch provenance, Care Key family policy text  |
| **Calm Eyebrow & Sensor Tag**       | `--vlv-font-mono`  | `10.5px–11px` / `1.4`  | `500–600` | `LIDAR · ROOF MOUNT`, `DRIVER UNDERSTANDING`, `RECYCLED WOOL 30%`, `CARE KEY`     |

---

## 4. Layout Rhythm, Density & 390px Safety

1. **Generous Breathable Editorial Margins**: Scandinavian design treats open space as calm air rather than wasted real estate. Sections separate with generous `space-y-6 sm:space-y-8` rhythm, cards maintain `p-5 sm:p-6` interior padding, and hero headlines sit above calm single-column prose capped around `62ch` for effortless reading.
2. **Organic Corner Scale & Comfortable Cabin Touch Targets**: Every structural card adopts `--vlv-radius-lg` (`12px`), buttons/inputs/segmented headway selectors use `--vlv-radius-md` (`8px`), compact tags use `--vlv-radius-sm` (`4px`), and calm status pills use `--vlv-radius-pill` (`9999px`). Control heights remain generous for calm, accurate interaction (`--vlv-control-h-sm: 34px`, `--vlv-control-h: 42px`, `--vlv-control-h-lg: 48px`).
3. **Warm-and-Cool Tonal Alternation**: Balance pristine frost-white (`--vlv-surface`) technical modules alongside occasional warm Nordic Birch (`--vlv-surface-birch`) editorial highlight blocks so long pages feel inviting and tactile without decorative clutter.
4. **390px & 540px Mobile Overflow Safety**:
   - Every scene wrapper locks `overflow-x-hidden` while all responsive grids and flex rows declare `min-w-0` so serif headlines, Chinese material titles, and monospace telemetry badges wrap cleanly at `390px`.
   - All sensor diagnostic tables and circularity compliance ledgers sit inside `overflow-x-auto` containers with crisp `--vlv-border` framing, `min-w-[520px]` inner tables, and `whitespace-nowrap` tabular numeric cells.
   - Multi-column headway selectors (`1.5 s / 2.0 s / 2.5 s / 3.0 s`) and Care Key speed-cap strips flow gracefully across `grid-cols-2 sm:grid-cols-4` on small screens without cramping labels.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **Clean-Room Emblem & Calm Icons**: `HavenCompassMark` (serene concentric Scandinavian horizon circle with subtle Nordic Blue meridian and birch inner ring — zero Volvo iron-mark or diagonal grille badge), `SanctuaryCabinSchematic` (clean minimalist touring SUV silhouette with roof LiDAR dome and SafeSpace calm detection arc), and `VlvIcon` wrapping `lucide-react` at calm `1.6px` rounded strokes (`xs:14px`, `sm:16px`, `md:18px`, `lg:22px`).
- **Scandinavian Controls & Safety Primitives**:
  - `VlvButton`: Supports `primary` (Volvo Nordic Blue solid), `birch` (warm tactile Nordic Birch CTA), `secondary` (frost/slate bordered surface), `ghost` (borderless quiet ink action), and `danger` (critical safety/cancel action) across `sm (34px)`, `md (42px)`, and `lg (48px)` with `--vlv-radius-md`, `.vlv-glide`, `.vlv-focus`, and `VlvSpinner`.
  - `VlvPanel`: Supports `surface="default" | "elevated" | "birch"` with `--vlv-radius-lg`, generous padding, optional monospace eyebrow, and calm `VlvBadge` action slot.
  - `VlvSafetyTile`: Glanceable telemetry readout tile (`LiDAR 250 m`, `PM2.5 4 µg/m³`, `Pilot Assist 2.5 s`) with subtle status pill, large `.vlv-tabular` monospace figure, and plain-language reassurance copy.
  - `VlvBadge`: Serene `--vlv-radius-pill` status chip (`primary`, `birch`, `safe`, `warn`, `danger`, `neutral`) with optional breathing status dot.
  - `VlvSegmented`: Calm mutually exclusive pill-framed selector (`aria-pressed`) for Pilot Assist following headway, Care Key speed caps, and cabin atmosphere presets.
  - `VlvSwitch`: Soft rounded Scandinavian toggle (`role="switch"`, `aria-checked`) transitioning smoothly to `--vlv-primary` or `--vlv-safe` with explicit textual status (`ACTIVE` / `STANDBY`).
  - `VlvInput`, `VlvAlert`, and `VlvSkeleton`: Accessible `42px` validated form fields (`aria-invalid` + `role="alert"`), serene bordered banners, and calm shimmer placeholders.

### 7-State Interactive Boundary Matrix

| Component                   | Default                                                             | Hover                              | Focus-Visible                                               | Active / Selected                                        | Disabled / Loading / Error                                                    |
| :-------------------------- | :------------------------------------------------------------------ | :--------------------------------- | :---------------------------------------------------------- | :------------------------------------------------------- | :---------------------------------------------------------------------------- |
| **`VlvButton` Primary**     | `--vlv-primary` + `--vlv-ink-on-primary` (`6.75:1` L / `8.02:1` D)  | `--vlv-primary-hover` (`200ms`)    | `.vlv-focus`: `--vlv-border-focus` + `--vlv-shadow-focus`   | Calm tonal settle, zero jarring bounce                   | `opacity-45 cursor-not-allowed`; `loading` renders `VlvSpinner` + `aria-busy` |
| **`VlvButton` Birch**       | `--vlv-birch` + `--vlv-ink-on-birch` (`7.07:1` L / `10.17:1` D)     | `--vlv-birch-hover` (`200ms`)      | Double-offset Nordic Blue focus halo (`--vlv-shadow-focus`) | Warm tactile contrast confirmation                       | Reserved for hospitality, interior material, and sanctuary workflows          |
| **`VlvButton` Secondary**   | `--vlv-surface` + `1px` `--vlv-border-strong` + `--vlv-ink`         | `--vlv-surface-hover` (`200ms`)    | `--vlv-shadow-focus` double-offset ring                     | Smooth fill lift to `--vlv-primary-soft` when active     | Exact `34px / 42px / 48px` height stability                                   |
| **`VlvSwitch` Calm Toggle** | `--vlv-surface-elevated` track + `--vlv-border-strong` + soft thumb | `--vlv-border-focus` rim highlight | `.vlv-focus` double-offset Nordic Blue ring                 | Track glides smoothly to `--vlv-primary` or `--vlv-safe` | `aria-checked`, explicit localized state pill (never color-only)              |
| **`VlvSegmented` Option**   | `--vlv-surface-elevated` tray (`--vlv-ink-secondary`)               | `--vlv-surface-hover` (`200ms`)    | `.vlv-focus` ring inside selector tray                      | Solid `--vlv-primary` pill + `--vlv-ink-on-primary`      | `aria-pressed="true"`, fixed tabular widths prevent text jitter               |
| **`VlvInput`**              | `--vlv-surface` + `1px` `--vlv-border-strong` (`42px` H, `8px` R)   | `--vlv-border-focus`               | `.vlv-focus:focus-within` calm Nordic Blue double halo      | Caret active in `--vlv-ink`                              | `.vlv-input-error` (`--vlv-danger` + `--vlv-shadow-danger`) + `role="alert"`  |

### Unhurried Scandinavian Motion Choreography

| Token                 | Value                              | Choreography Role                                                                                |
| :-------------------- | :--------------------------------- | :----------------------------------------------------------------------------------------------- |
| `--vlv-dur-fast`      | `200ms`                            | Button hover tonal transitions, switch glides, headway & Care Key pill selections (`.vlv-glide`) |
| `--vlv-dur-editorial` | `340ms`                            | Calm editorial section reveals and cabin atmosphere crossfades (`.vlv-calm-reveal`)              |
| `--vlv-ease-calm`     | `cubic-bezier(0.25, 0.1, 0.25, 1)` | Gentle, natural Scandinavian ease with zero snappy overshoot or stressful acceleration spikes    |

All transitions and prefixed keyframes (`vlv-calm-reveal`, `vlv-perimeter-breath`, `vlv-spin`, `vlv-shimmer`) collapse to `0.01ms` and `1` iteration under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Eyes-in-motion safety requires every frost-white daylight module and midnight fjord-slate night cabin display to exceed **WCAG 2.1 AA (`>= 4.5:1`)** with wide optical margins—including muted captions over mist/birch surfaces and alpha-composited safety pills:

- **Light Mode (`:root`, Default Nordic Frost-White) Surface & Ink Contrast**:
  - `--vlv-ink` (`#141a21`) on `--vlv-surface` (`#ffffff`) = **`17.51:1`** (AAA); on `--vlv-bg` (`#fafafa`) = **`16.77:1`**; on `--vlv-surface-elevated` (`#f2f4f6`) = **`15.88:1`**; on `--vlv-surface-birch` (`#f5f1ea`) = **`15.55:1`**; on `--vlv-surface-hover` (`#e7ebf0`) = **`14.62:1`**.
  - `--vlv-ink-secondary` (`#374350`) on `--vlv-bg` (`#fafafa`) = **`9.67:1`**; on `--vlv-surface-birch` (`#f5f1ea`) = **`8.96:1`**.
  - `--vlv-ink-muted` (`#515e6d`) on `--vlv-surface` (`#ffffff`) = **`6.62:1`**; on `--vlv-bg` (`#fafafa`) = **`6.34:1`**; on `--vlv-surface-elevated` (`#f2f4f6`) = **`6.00:1`**; on `--vlv-surface-birch` (`#f5f1ea`) = **`5.88:1`**; on `--vlv-surface-hover` (`#e7ebf0`) = **`5.53:1`**.
- **Dark Mode (`.dark`, Midnight Fjord-Slate Cabin) Surface & Ink Contrast**:
  - `--vlv-ink` (`#f2f5f8`) on `--vlv-bg` (`#10151b`) = **`16.76:1`** (AAA); on `--vlv-surface` (`#182029`) = **`15.02:1`**; on `--vlv-surface-elevated` (`#212c38`) = **`12.95:1`**; on `--vlv-surface-birch` (`#24211c`) = **`14.66:1`**.
  - `--vlv-ink-secondary` (`#c6d0db`) on `--vlv-surface-elevated` (`#212c38`) = **`9.07:1`**.
  - `--vlv-ink-muted` (`#9aa8b8`) on `--vlv-bg` (`#10151b`) = **`7.57:1`**; on `--vlv-surface` (`#182029`) = **`6.78:1`**; on `--vlv-surface-elevated` (`#212c38`) = **`5.85:1`**; on `--vlv-surface-hover` (`#2a3746`) = **`5.00:1`**; on `--vlv-surface-birch` (`#24211c`) = **`6.62:1`**.
- **Volvo Nordic Blue, Warm Birch & Safety CTAs (Both Polarities)**:
  - Light Nordic Blue: `--vlv-ink-on-primary` (`#ffffff`) on `--vlv-primary` (`#1c5ba8`) = **`6.75:1`** (hover `#154887` = **`9.10:1`**).
  - Dark Nordic Blue: `--vlv-ink-on-primary` (`#081729`) on `--vlv-primary` (`#70b0ff`) = **`8.02:1`** (hover `#8dc1ff` = **`9.62:1`**).
  - Light Nordic Birch: `--vlv-ink-on-birch` (`#ffffff`) on `--vlv-birch` (`#705330`) = **`7.07:1`** (hover `#5b4224` = **`9.34:1`**).
  - Dark Nordic Birch: `--vlv-ink-on-birch` (`#1f1911`) on `--vlv-birch` (`#d8c3a3`) = **`10.17:1`** (hover `#e5d4b9` = **`11.99:1`**).
  - Safety Telemetry Buttons: Light `--vlv-safe` (`6.15:1`), `--vlv-warn` (`5.69:1`), `--vlv-danger` (`6.15:1`); Dark `--vlv-safe` (`9.48:1`), `--vlv-warn` (`9.89:1`), `--vlv-danger` (`7.45:1`).
- **Alpha-Composited Safety Pills & Banners (Worst-Case Elevated & Birch Surfaces)**:
  - Light mode composited over worst-case `--vlv-surface-birch` (`#f5f1ea`): `--vlv-primary-ink` (`6.56:1`), `--vlv-birch-ink` (`6.22:1`), `--vlv-safe-ink` (`5.92:1`), `--vlv-warn-ink` (`5.59:1`), `--vlv-danger-ink` (`5.88:1`).
  - Dark mode composited over worst-case `--vlv-surface-elevated` (`#212c38`): `--vlv-primary-ink` (`5.32:1`), `--vlv-birch-ink` (`6.27:1`), `--vlv-safe-ink` (`6.51:1`), `--vlv-warn-ink` (`6.68:1`), `--vlv-danger-ink` (`5.72:1`).
- **Light/Dark Polarity Luminance Separation**: Frost-White `#fafafa` (`L=0.956`) vs Midnight Fjord-Slate `#10151b` (`L=0.007`) yields a `0.949` relative luminance separation with calm, authentic night-cabin inversion.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **NEVER** copy Polestar's uncompromising `0px` square-corner architectural starkness or Swedish Gold caliper accents — `volvo-nordic` is defined by warm human hospitality, calm `4px / 8px / 12px` corners, Volvo Nordic Blue (`--vlv-primary`), and warm Nordic Birch (`--vlv-surface-birch`).
2. **NEVER** adopt Porsche motorsport aggression, racing-red lap timers, carbon-fiber checkered patterns, or high-adrenaline countdown gauges — every cabin panel must feel serene, unhurried, and engineered to lower driver stress.
3. **NEVER** pair white text with luminous dark-mode Nordic Blue (`#70b0ff` + `#ffffff` fails WCAG AA at `2.30:1`) — always use `--vlv-primary` paired with `--vlv-ink-on-primary` (`#ffffff` Light / `#081729` Dark) so both polarities exceed `6.75:1`.
4. **NEVER** trigger pulsing neon glows, bouncing elastic animations, or loud alarmist popups for routine driver-assist statuses — keep motion on `--vlv-ease-calm` (`200ms–340ms`) and reserve `--vlv-danger` strictly for critical interventions and validation errors.
5. **NEVER** hardcode `#fafafa`, `#10151b`, or `#1c5ba8` directly inside interactive TSX scenes — route every surface, cabin swatch, border, and ink through `--vlv-*` CSS tokens for flawless frost/fjord polarity switching.
6. **NEVER** omit `overflow-x-auto` around sensor diagnostic sheets or circularity audit tables, and never omit `.vlv-tabular` on LiDAR meters, PM2.5 readings, headway seconds, or Care Key speed limits.
7. **NEVER** include Volvo iron-marks, diagonal grille slashes, proprietary Volvo Novum/Centum font files, or real press photography — always render the clean-room `HavenCompassMark` emblem and fictional **Skandia Haven Mobility** models (`SH-90 Sanctuary`, `SH-60 Nordic`, `SH-40 Urban`).
