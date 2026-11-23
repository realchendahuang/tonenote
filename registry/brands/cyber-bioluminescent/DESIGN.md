# DESIGN.md — Cyber Bioluminescent (`cyber-bioluminescent`)

> Clean-room bathypelagic deep-sea bioluminescence and oceanic telemetry visual movement honoring **MBARI deep-ocean ROV surveys, cold luciferin-luciferase photophore emission (418–490 nm), and oceanographic acoustic bathymetry** — engineered on abyssal trench indigo (`.dark` default: `#040c17` / `#091728` / `#10243d`), switchable luminous Jellyfish Cyan (`#2cf6df`) and Pelagic Violet (`#b185ff`) photophores, organic undulating contour-membrane SVG glows (`<BlmContourBackdrop>`), live deep-ocean sonar & hydrostatic pressure gauges (`<BlmSonarGauge>`), and a sunlit **Coastal-Reef Pelagic Light Mode** (`:root`: `#f2f8fa` / `#ffffff` with deep marine teal `#086963` and ocean indigo `#3d2f9e`) inside the fictional **PELAGOS-IV**（深渊浮光四号 · Bathypelagic Telemetry & Bioluminescence Observatory）platform.

---

## 1. Philosophy & Visual Thesis: Bathypelagic Cold-Light Telemetry, Distinct from Neon Cyberpunk & Chamfered Military HUDs

Below 1,000 meters in the ocean's midnight (bathypelagic) zone, solar radiation vanishes entirely, water temperatures settle near `1.5–4.0 °C`, and hydrostatic pressure climbs past `10–40 MPa`. Yet scientific surveys by the Monterey Bay Aquarium Research Institute (MBARI) reveal that over **76% of midwater deep-sea organisms** generate their own light — chemical cold light produced by luciferin oxidation peaking cleanly between **418 nm (pelagic violet)** and **486 nm (jellyfish cyan-emerald)** because blue-green wavelengths transmit furthest through clear abyssal seawater.

**Cyber Bioluminescent** translates that living oceanic physics into a disciplined sci-fi telemetry aesthetic that feels fluid, scientific, and softly self-luminous — sharply differentiated from neighboring `gaming-scifi` visual movements:

- **Distinct from Cyber Wireframe Vector (`cyber-wireframe-vector`) & Retro CRT**: Calligraphic 1982 vector terminals lock onto pitch cathode black (`#05080c`), rigid `2px` orthogonal corners, zero fills, and angular `Orbitron` plotters. Cyber Bioluminescent embraces **layered abyssal trench indigo depth** (`#040c17` → `#091728` → `#10243d`), smooth `14px` organic membrane contours (`--blm-radius-panel`), undulating topographic SVG wave curves, and soft radial photophore diffusion (`--blm-membrane-wash`) reminiscent of translucent medusa bells suspended in water.
- **Distinct from Cyberpunk 2077 (`cyberpunk-2077`) & Synthwave Outrun (`synthwave-outrun`)**: Street-neon cyberpunk relies on acid yellow (`#fcee0a`), aggressive glitch typography, hazard stripes, and urban chaos; Outrun leans into sunset magenta and chrome grids. Cyber Bioluminescent contains **zero urban grit, zero chromatic glitch distortion, and zero hot pink sunset gradients** — every pixel of luminescence obeys marine optics (cyan `#2cf6df`, violet `#b185ff`, plankton green `#4df5a9`) calibrated for sustained oceanographic instrument legibility.
- **Distinct from Tactical HUD (`tactical-hud`) & Arwes Sci-Fi Frame (`arwes-scifi-frame`)**: Military HUDs deploy 45-degree beveled steel brackets, amber weapon reticles, and rigid cockpit armor. Cyber Bioluminescent replaces hard ballistic geometry with **hydrodynamic circular sonar pressure gauges (`<BlmSonarGauge>`)**, smooth `1.6px` fluid telemetry strokes (`--blm-icon-stroke`), and organic contour membranes that breathe slowly without distracting operators reading depth or wavelength tables.
- **Distinct from Aurora Glass (`aurora-glass`)**: Ambient glassmorphism floats heavily blurred pastel blobs behind translucent white sheets. Cyber Bioluminescent keeps every data container solid and high-contrast (`#091728` in dark abyss, `#ffffff` in sunlit coastal reef) so spectral curves, taxonomic names, and MPa pressure figures maintain crisp `>= 6.22:1` reading clarity without frosted blur muddiness.

### Five Non-Negotiable PELAGOS-IV Bathypelagic Laws

1. **Three-Step Abyssal Trench Elevation (Never Flat Pitch Black)**: Dark mode (`.dark`, default) always separates the deep trench void (`--blm-bg: #040c17`), submerged hull instrumentation cards (`--blm-bg-card: #091728`), and secondary telemetry decks (`--blm-bg-surface: #10243d`), with recessed acoustic chambers stepping down to `#020811` (`--blm-bg-deep`) and active table rows lifting to `#16304f` (`--blm-bg-active`).
2. **Dual-Photophore Live Spectral Channeling (472 nm Cyan ↔ 418 nm Violet)**: Every observatory scene mounts `.blm-channel-cyan` (Medusa Cyan, default) or `.blm-channel-violet` (Pelagic Violet) via `<BlmChannelSwitcher>`, allowing operators to shift active borders, sonar progress rings, and primary triggers across marine bioluminescence bands while preserving mathematically verified WCAG 2.1 AA contrast.
3. **Organic Undulating Contour-Membrane SVG Language**: Atmospheric depth comes from subtle inline SVG bathymetric wave paths (`<BlmContourBackdrop>`) and concentric acoustic sonar scales (`<BlmSonarGauge>`) rendered with low-opacity contour tokens (`--blm-contour-line`, `--blm-contour-secondary`, `--blm-sonar-ring`) rather than heavy bitmaps, drop-shadow soup, or noisy particle canvases.
4. **Precision Scientific Readouts in Tabular Monospace**: Depths (`3,840 m`), hydrostatic pressures (`38.9 MPa`), emission wavelengths (`472 nm`), water temperatures (`1.6 °C`), and dive codes (`PLG-401`) always render in `--blm-font-mono` with `font-variant-numeric: tabular-nums` so numbers never jitter horizontally as sliders or sonar pings update.
5. **Authentic Sunlit Coastal-Reef Pelagic Light Polarity**: Switching out of abyssal dark into `:root` daylight transforms the interface into an above-deck research vessel & sunlit coral-reef laboratory (`#f2f8fa` mist canvas, `#ffffff` pure ceramic-glass lab cards, `#086963` deep marine teal primary ink/fill, `#3d2f9e` ocean indigo secondary accent) — preserving the exact oceanic identity while eliminating unreadable pastel neon text on white surfaces.

---

## 2. Color & Surface Hierarchy: Abyssal Trench Indigo (`.dark`) & Sunlit Coastal-Reef Light (`:root`)

All tokens live strictly under the `--blm-*` namespace in `tokens.css`, declaring explicit `color-scheme: light;` on `:root` and `color-scheme: dark;` on `.dark` (default). Every foreground ink, filled CTA, hover state, and alpha-composited soft badge has been mathematically audited across all five surface levels (`--blm-bg-deep`, `--blm-bg`, `--blm-bg-card`, `--blm-bg-surface`, and `--blm-bg-active`).

| Token (`tokens.css`)      | `.dark` Abyssal Trench (Default)      | `:root` Coastal-Reef Light               | Pelagic Observatory Role                                            |
| :------------------------ | :------------------------------------ | :--------------------------------------- | :------------------------------------------------------------------ |
| `--blm-bg`                | `#040c17` (Abyssal Trench Indigo)     | `#f2f8fa` (Coastal Pelagic Mist)         | Root viewport backdrop (`.blm-root`)                                |
| `--blm-bg-deep`           | `#020811` (Hadal Sonar Pit)           | `#e5f1f5` (Reef Tide Pool)               | Recessed sonar gauge well, inputs & log chambers (`.blm-chamber`)   |
| `--blm-bg-card`           | `#091728` (Bathypelagic Hull Card)    | `#ffffff` (Sunlit Lab Card)              | Primary organic membrane container (`.blm-panel`)                   |
| `--blm-bg-surface`        | `#10243d` (Telemetry Deck Layer)      | `#e8f3f7` (Shallow Reef Deck)            | Secondary metric cards, tab rails & switch tracks (`.blm-deck`)     |
| `--blm-bg-active`         | `#16304f` (Active Depth Stratum)      | `#d9ecf2` (Selected Reef Row)            | Focused specimen row & selected ledger entry                        |
| `--blm-ink`               | `#eaf9ff` (Cold Bioluminescent White) | `#061b26` (Deep Abyssal Ink)             | Primary display headings, meters & active titles                    |
| `--blm-ink-sub`           | `#bddfeb` (Pelagic Mist Text)         | `#1c3b4c` (Marine Slate Ink)             | Technical explanations, species notes & table values                |
| `--blm-ink-muted`         | `#94bfd6` (AA Bathymetry Label)       | `#385869` (AA Coastal Slate)             | Helper captions, coordinates & axis ticks (`>= 6.22:1`)             |
| `--blm-border`            | `#1b3857` (Trench Hull Seam)          | `#b4d2dc` (Reef Contour Line)            | Standard card perimeter & table dividers                            |
| `--blm-border-strong`     | `#2d5c86` (Pressurized Rim)           | `#6899aa` (Marine Frame Border)          | Input borders, outlined buttons & switch tracks                     |
| `--blm-border-faint`      | `#112640` (Subtle Depth Rule)         | `#d5e8ef` (Delicate Tide Rule)           | Internal metric dividers & subtle table row lines                   |
| `--blm-cyan`              | `#2cf6df` (Jellyfish Cyan 472 nm)     | `#086963` (Deep Marine Teal)             | Primary cyan photophore stroke, sonar ring & focus outline          |
| `--blm-cyan-text`         | `#2cf6df` (AA Jellyfish Cyan)         | `#065953` (AA Deep Teal Ink)             | Readable cyan labels, active links & cyan badges (`>= 5.86:1`)      |
| `--blm-cyan-fill`         | `#2cf6df` (w/ `#040c17` ink)          | `#086963` (w/ `#ffffff` ink)             | Primary action trigger fill paired with `--blm-on-cyan`             |
| `--blm-cyan-hover`        | `#5ef9e7` (Bright Photophore Hover)   | `#06544f` (Deepened Reef Hover)          | Interactive hover state for cyan fills (`>= 8.79:1`)                |
| `--blm-on-cyan`           | `#040c17` (Abyssal Void Ink)          | `#ffffff` (Pure Sunlit White)            | Guaranteed high-contrast foreground on `--blm-cyan-fill`            |
| `--blm-cyan-soft`         | `rgba(44, 246, 223, 0.11)`            | `rgba(8, 105, 99, 0.1)`                  | Translucent cyan membrane tint behind badges & selected controls    |
| `--blm-cyan-halo`         | `0 0 24px -6px rgba(44,246,223,0.36)` | `0 10px 26px -14px rgba(8,105,99,0.34)`  | Non-text luminous perimeter glow on active cyan panels              |
| `--blm-violet`            | `#b185ff` (Pelagic Violet 418 nm)     | `#3d2f9e` (Ocean Indigo)                 | Secondary violet photophore border & spectral marker                |
| `--blm-violet-text`       | `#c5a3ff` (AA Soft Pelagic Violet)    | `#3d2f9e` (AA Ocean Indigo Ink)          | Readable violet labels, wavelength tags & soft badges (`>= 5.25:1`) |
| `--blm-violet-fill`       | `#b185ff` (w/ `#040c17` ink)          | `#3d2f9e` (w/ `#ffffff` ink)             | Secondary violet action button paired with `--blm-on-violet`        |
| `--blm-violet-hover`      | `#c5a3ff` (Bright Violet Hover)       | `#312582` (Deep Indigo Hover)            | Interactive hover state for violet fills (`>= 9.40:1`)              |
| `--blm-on-violet`         | `#040c17` (Abyssal Void Ink)          | `#ffffff` (Pure Sunlit White)            | Guaranteed high-contrast foreground on `--blm-violet-fill`          |
| `--blm-violet-soft`       | `rgba(177, 133, 255, 0.13)`           | `rgba(61, 47, 158, 0.09)`                | Translucent violet membrane wash for badge interiors                |
| `--blm-violet-halo`       | `0 0 24px -6px rgba(177,133,255,0.4)` | `0 10px 26px -14px rgba(61,47,158,0.34)` | Non-text luminous perimeter glow on active violet panels            |
| `--blm-plankton`          | `#4df5a9` (Plankton Emerald 486 nm)   | `#0d613b` (Kelp Forest Green)            | Nominal sonar lock border & living specimen dot                     |
| `--blm-plankton-text`     | `#59f5ae` (AA Plankton Emerald)       | `#0d613b` (AA Kelp Ink)                  | Calibrated status badges & verified helm banners                    |
| `--blm-plankton-fill`     | `#4df5a9` (w/ `#040c17` ink)          | `#0d613b` (w/ `#ffffff` ink)             | Positive verification fill paired with `--blm-on-plankton`          |
| `--blm-amber`             | `#ffc857` (Hydrothermal Vent Amber)   | `#7a4500` (Deep Amber Ochre)             | Pressure advisory stroke & caution boundary                         |
| `--blm-amber-text`        | `#ffd066` (AA Vent Amber)             | `#7a4500` (AA Ochre Ink)                 | Hydrostatic load advisory text & warning badges                     |
| `--blm-coral`             | `#ff7a8a` (Abyssal Alarm Coral)       | `#a11b2d` (Deep Reef Crimson)            | Error input border & critical pressure alert rim                    |
| `--blm-coral-text`        | `#ff94a1` (AA Coral Alert)            | `#a11b2d` (AA Crimson Ink)               | Accessible `role="alert"` validation messages & critical tags       |
| `--blm-accent`            | `var(--blm-cyan-fill)`                | `var(--blm-cyan-fill)`                   | Canonical primary accent export bridge (`--blm-on-accent`)          |
| `--blm-channel`           | `var(--blm-cyan)`                     | `var(--blm-cyan)`                        | Live-switchable photophore channel stroke (Cyan or Violet)          |
| `--blm-channel-text`      | `var(--blm-cyan-text)`                | `var(--blm-cyan-text)`                   | Live-switchable AA photophore label ink                             |
| `--blm-channel-fill`      | `var(--blm-cyan-fill)`                | `var(--blm-cyan-fill)`                   | Live-switchable primary CTA fill (`--blm-on-channel`)               |
| `--blm-contour-line`      | `rgba(44, 246, 223, 0.24)`            | `rgba(8, 105, 99, 0.22)`                 | Primary undulating contour-membrane SVG wave stroke                 |
| `--blm-contour-secondary` | `rgba(177, 133, 255, 0.24)`           | `rgba(61, 47, 158, 0.18)`                | Secondary bathymetric contour SVG wave stroke                       |
| `--blm-sonar-ring`        | `rgba(44, 246, 223, 0.28)`            | `rgba(8, 105, 99, 0.26)`                 | Concentric sonar graticule ring stroke (non-text)                   |

### Surface Pairing & Elevation Rules

- **Canvas-to-Chamber Depth Gradient**: Place `.blm-panel` (`--blm-bg-card`) directly atop `.blm-root` (`--blm-bg` overlaid with subtle radial `--blm-membrane-wash`). Place inset metric chips, tab tracks, and compact summaries on `.blm-deck` (`--blm-bg-surface`). Carve acoustic sonar wells, text inputs, terminal commands, and JSON configuration blocks downward into `.blm-chamber` (`--blm-bg-deep`).
- **Strictly Bounded Bioluminescent Halo**: Reserve `--blm-channel-halo` (`--blm-cyan-halo` / `--blm-violet-halo`) for at most **one or two active hero/inspector cards per viewport** (`.blm-panel-active`). Surrounding analytical cards stay calm on `--blm-border` and `--blm-shadow-panel` so the user's eye flows immediately to live telemetry.
- **Separation of Stroke vs. Text Tokens**: Always render readable text and badges using `--blm-cyan-text`, `--blm-violet-text`, `--blm-plankton-text`, `--blm-amber-text`, `--blm-coral-text`, or `--blm-channel-text`. Reserve `--blm-violet` (`#b185ff`) and `--blm-cyan` (`#086963` light / `#2cf6df` dark) for borders, SVG paths, icons, and solid filled buttons paired with `--blm-on-violet` / `--blm-on-cyan`.

---

## 3. Typography & CJK Discipline: Syne Organic Display × Plus Jakarta Sans × JetBrains Mono

Bathypelagic organisms combine sinuous organic membranes with razor-sharp bio-optical regularity. Cyber Bioluminescent mirrors that duality across three open-source font families bundled cleanly via `brand.json` (`fontImportUrls`) with explicit Simplified Chinese system and web fallbacks (`"PingFang SC", "Noto Sans SC", "Hiragino Sans GB"`):

- **Organic Pelagic Display (`--blm-font-display`)**: `"Syne", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` (`.blm-display`). Syne's subtly widened apertures and liquid curved diagonals recall drifting medusa canopies and curved sonar arcs without resorting to cliché sci-fi stencil cuts.
- **Oceanic Telemetry UI Sans (`--blm-font-ui`)**: `"Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`. Open geometric-humanist counters and soft stroke endings keep bilingual species profiles, dive advisories, and toggle descriptions effortless to scan in dim submersible cabins and sunlit research labs alike.
- **Bathymetric Coordinate & Spectral Monospace (`--blm-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` (`.blm-mono`, `font-variant-numeric: tabular-nums`). Anchors every depth figure (`4,280 m`), hydrostatic pressure (`43.2 MPa`), wavelength (`472 nm`), coordinate (`11°21'N 142°12'E`), and ROV CLI command in strict vertical alignment.

| Typographic Role             | Font Variable        | Size / Leading              | Weight    | Bilingual CJK & Telemetry Guidance                                               |
| :--------------------------- | :------------------- | :-------------------------- | :-------- | :------------------------------------------------------------------------------- |
| **Observatory Hero H1**      | `--blm-font-display` | `28px–38px` / `1.12`        | `700–800` | Tight `-0.015em` Latin tracking; natural `0` tracking for Chinese headings       |
| **Section Header H2**        | `--blm-font-display` | `17px–24px` / `1.24`        | `700`     | Pair above with uppercase `--blm-font-mono` station eyebrow (`PELAGOS-IV`)       |
| **Specimen / Card Title H3** | `--blm-font-display` | `16px–19px` / `1.3`         | `700`     | Pair vernacular Chinese name with italic Latin taxonomy (`Atolla wyvillei`)      |
| **Technical Prose & Notes**  | `--blm-font-ui`      | `13px–14.5px` / `1.65–1.68` | `400–500` | Cap long prose at `54ch`; always place `min-w-0` on parent flex/grid nodes       |
| **Sonar & Depth Metrics**    | `--blm-font-mono`    | `12px–19px` / `1.35`        | `600–700` | Strict `tabular-nums`; never apply soft outer text blur over numerals            |
| **Telemetry Stream / JSON**  | `--blm-font-mono`    | `11.5px–12px` / `1.65–1.7`  | `400–500` | Always mount inside `.blm-chamber overflow-x-auto` to prevent viewport stretch   |
| **Photophore Badges**        | `--blm-font-mono`    | `11px` / `1.2`              | `600`     | Full capsule pill (`--blm-radius-pill`), uppercase Latin tags or concise Chinese |

### Bilingual Marine Taxonomy & CJK Guardrails

1. **Zero Tracking Distortion on Hanzi**: Apply wide letter-spacing (`tracking-[0.12em]` to `tracking-[0.14em]`) exclusively to short uppercase Latin telemetry eyebrows (`PELAGOS-IV`, `SONAR & HYDROSTATIC`, `LIVE JSON`). Leave Simplified Chinese titles and prose at normal tracking so high-density marine characters (e.g., `深渊生物荧光遥测`, `冠水母`, `静水压强`) remain cohesive and balanced.
2. **Preserve Scientific Nomenclature & Units**: Keep Latin binomials (`Atolla wyvillei`, `Praya dubia`, `Vampyroteuthis infernalis`), SI units (`m`, `MPa`, `nm`, `Hz`, `°C`, `mL/L`), and ROV station codes (`PLG-04`, `PLG04-*`) in authentic international scientific notation alongside natural Simplified Chinese explanatory labels.
3. **Zero Text-Shadow Bloom on Body Text**: Never apply glowing CSS `text-shadow` to body prose, table cells, or Chinese characters under `24px`. Halos belong on panel borders (`--blm-channel-halo`) and decorative SVG sonar vectors, never bleeding behind small text strokes.

---

## 4. Layout Rhythm, Organic Bathymetric Grid & `390px` Mobile Safety

PELAGOS-IV layouts emulate the calm spatial discipline of an oceanographic vessel's acoustic bridge: generous dark-water margins around luminous instrument membranes, asymmetric 12-column desktop splits that balance narrative depth with circular telemetry gauges, and rock-solid vertical stacking down to `390px`.

1. **Centered Observatory Shell (`max-w-[1160px]`)**: Every scene mounts `.blm-root min-h-full w-full overflow-x-hidden` wrapping `mx-auto max-w-[1160px] px-4 py-6 sm:px-8 sm:py-9` with vertical rhythm `space-y-5` or `space-y-6`.
2. **Asymmetric 12-Column Telemetry Splits**: Desktop breakpoints (`lg:grid-cols-12 gap-6`) pair 7-column or 8-column primary mission stages, filterable specimen matrices, and spectral controls alongside 5-column or 4-column circular `<BlmSonarGauge>` panels and photophore curve inspectors. Below `1024px`, all columns collapse cleanly into single-column cards without losing hierarchy.
3. **Organic Membrane Radius Scale**:
   - Outer hero shells: `--blm-radius-shell` (`18px`)
   - Primary telemetry panels (`.blm-panel`, `.blm-panel-active`): `--blm-radius-panel` (`14px`)
   - Controls, inputs, recessed chambers, and metric decks: `--blm-radius-ctrl` (`10px`)
   - Badges, toggle tracks, and live status dots: `--blm-radius-pill` (`999px`)
   - Never mix sharp `0px` brutalist slabs or hyper-inflated `32px` toy bubbles into the same instrument screen.
4. **Hairline Photophore Top Filament**: `<BlmMembraneCard>` crowns every panel with a `2px` gradient filament transitioning from `--blm-channel` through `--blm-violet` to `transparent` (when active) or `--blm-border-strong` to `transparent` (when calm), giving containers an unmistakable luminous edge without thick neon borders.
5. **`390px` & `540px` Mobile Zero-Overflow Checklist**:
   - Every root wrapper enforces `min-h-full w-full overflow-x-hidden`.
   - Every flex and grid column includes `min-w-0` so long scientific taxon strings, ROV CLI commands, and calibration JSON keys never blow out mobile width.
   - Multi-column tables (`examples/workspace.tsx`) wrap `<table className="w-full min-w-[540px] ...">` inside an explicit `<div className="overflow-x-auto">`.
   - Command lines (`examples/landing.tsx`), telemetry logs (`examples/content-or-chat.tsx`), and JSON exports (`examples/auth-and-settings.tsx`) always scroll horizontally inside `.blm-chamber` via `overflow-x-auto`.
   - `<BlmChannelSwitcher>`, `<BlmTabs>`, and action button groups all use `flex-wrap` with `gap-1.5` or `gap-2.5` so controls reflow cleanly on narrow phones.

---

## 5. Component Rules, 7-State Boundaries & Hydrodynamic Motion

### Canonical Pelagic Primitives (`primitives.tsx`)

- `<BlmMedusaMark>`: Clean-room SVG medusa photophore emblem built strictly on `--blm-channel`, `--blm-channel-soft`, and `--blm-violet` so it adapts instantaneously between Dark Abyss, Sunlit Coastal Reef, Cyan 472 nm, and Violet 418 nm.
- `<BlmContourBackdrop>`: Undulating multi-wave bathymetric contour SVG rendered with `--blm-contour-line` and `--blm-contour-secondary`, optionally driven by `.blm-membrane-drift`.
- `<BlmSonarGauge>`: Live circular deep-ocean sonar & hydrostatic pressure instrument calculating `MPa` (`depth * 0.01008 + 0.1`), bathymetric zone (`Mesopelagic` / `Bathypelagic` / `Abyssopelagic`), ambient temperature, and animated concentric ping wave (`.blm-sonar-ping`).
- `<BlmChannelSwitcher>`: Live toggle group switching `.blm-channel-cyan` (`472 nm`) and `.blm-channel-violet` (`418 nm`) with explicit `aria-pressed` semantics.
- `<BlmMembraneCard>`: Primary surface frame (`.blm-panel` / `.blm-panel-active`) with top photophore filament rule and responsive `p-4 sm:p-5` internal spacing.
- `<BlmButton>`, `<BlmBadge>`, `<BlmInput>`, `<BlmToggle>`, `<BlmTabs>`, `<BlmIcon>`, `<BlmSpinner>`: Complete interactive suite enforcing accessible focus rings, `aria-busy`, `aria-invalid`, `role="alert"`, `role="switch"`, and `role="tablist"`.

### Strict 7-State Interactive Contract

| Control State        | Visual & Accessibility Implementation                                                                                                                                                                                                  |
| :------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Default**          | Primary buttons fill with `--blm-channel-fill` + `--blm-on-channel`; outlined buttons sit on `--blm-bg-card` + `--blm-border-strong`.                                                                                                  |
| **Hover**            | Smooth `140ms` (`--blm-dur-fast`) hydrodynamic glide (`--blm-ease-pelagic`) shifting brightness subtly or warming table rows to `--blm-bg-surface`.                                                                                    |
| **Focus-Visible**    | Mandatory high-visibility `2px` solid ring (`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blm-channel)]`).                                                                                      |
| **Active / Pressed** | Tactile micro-compression (`active:scale-[0.985]`) simulating water resistance without bouncy overshoot.                                                                                                                               |
| **Selected**         | Active tabs and channel buttons invert to `--blm-channel-fill` + `--blm-on-channel`; selected outlined pills lift into `--blm-channel-soft` + `--blm-channel-text` + `--blm-channel` rim; selected ledger rows hold `--blm-bg-active`. |
| **Loading**          | `<BlmButton loading />` sets `disabled` and `aria-busy="true"`, mounting the rotating `<BlmSpinner>` (`.blm-spinner-orbit`) inline with label copy.                                                                                    |
| **Disabled & Error** | Disabled elements attenuate cleanly to `opacity-45` with `cursor-not-allowed`; invalid `<BlmInput>` frames its border in `--blm-coral`, sets `aria-invalid="true"`, and renders a `role="alert"` diagnostic in `--blm-coral-text`.     |

### Hydrodynamic Pelagic Motion Doctrine

- **Easing Curve**: `cubic-bezier(0.22, 1, 0.36, 1)` (`--blm-ease-pelagic`) models fluid drag deceleration — rapid initial response followed by weightless settling underwater.
- **Prefixed Keyframes**:
  - `blm-membrane-drift` (`--blm-dur-drift: 7.2s`): gentle `5px` vertical buoyancy on decorative contour waves.
  - `blm-sonar-ping` (`--blm-dur-sonar: 3.4s`): expanding concentric acoustic echo ring fading smoothly from `0.72` to `0`.
  - `blm-pulse-beacon` (`2.4s`): calm photophore status heartbeat for live telemetry dots.
  - `blm-spinner-orbit` (`0.9s`): crisp orbital loader during ROV sync actions.
- **Reduced-Motion Compliance**: `@media (prefers-reduced-motion: reduce)` immediately collapses `.blm-root`, `.blm-transition`, and all four `blm-*` animations to `0.01ms` and single iteration so motion-sensitive users experience an effortlessly still interface.

---

## 6. WCAG 2.1 AA Contrast Matrix & Dual-Polarity Verification

Both polarities — **Abyssal Trench Dark (`.dark`, default)** and **Sunlit Coastal-Reef Light (`:root`)** — have been mathematically verified against WCAG 2.1 AA (`>= 4.5:1` for normal body/badge/button text across EVERY elevation step, including worst-case active rows and alpha-composited translucent soft washes):

| Pairing                                                                       | `.dark` Abyssal Trench Ratio                   | `:root` Coastal-Reef Light Ratio               | Status     |
| :---------------------------------------------------------------------------- | :--------------------------------------------- | :--------------------------------------------- | :--------- |
| Primary Ink (`--blm-ink`) on Canvas (`--blm-bg`)                              | `#eaf9ff` on `#040c17` → **18.22:1**           | `#061b26` on `#f2f8fa` → **16.42:1**           | Pass (AAA) |
| Primary Ink (`--blm-ink`) on Active Row (`--blm-bg-active`)                   | `#eaf9ff` on `#16304f` → **12.42:1**           | `#061b26` on `#d9ecf2` → **14.45:1**           | Pass (AAA) |
| Secondary Ink (`--blm-ink-sub`) on Active Row (`--blm-bg-active`)             | `#bddfeb` on `#16304f` → **9.50:1**            | `#1c3b4c` on `#d9ecf2` → **9.68:1**            | Pass (AAA) |
| Muted Ink (`--blm-ink-muted`) on Active Row (`--blm-bg-active`)               | `#94bfd6` on `#16304f` → **6.81:1**            | `#385869` on `#d9ecf2` → **6.22:1**            | Pass (AA+) |
| Cyan Primary CTA (`--blm-on-cyan` on `--blm-cyan-fill`)                       | `#040c17` on `#2cf6df` → **14.35:1**           | `#ffffff` on `#086963` → **6.54:1**            | Pass (AA+) |
| Cyan Hover CTA (`--blm-on-cyan` on `--blm-cyan-hover`)                        | `#040c17` on `#5ef9e7` → **15.12:1**           | `#ffffff` on `#06544f` → **8.79:1**            | Pass (AAA) |
| Violet CTA (`--blm-on-violet` on `--blm-violet-fill`)                         | `#040c17` on `#b185ff` → **7.17:1**            | `#ffffff` on `#3d2f9e` → **10.01:1**           | Pass (AAA) |
| Cyan Soft Badge (`--blm-cyan-text` on `--blm-cyan-soft` / active)             | `#2cf6df` on `11%` over `#16304f` → **7.40:1** | `#065953` on `10%` over `#d9ecf2` → **5.86:1** | Pass (AA+) |
| Violet Soft Badge (`--blm-violet-text` on `--blm-violet-soft` / active)       | `#c5a3ff` on `13%` over `#16304f` → **5.25:1** | `#3d2f9e` on `9%` over `#d9ecf2` → **7.08:1**  | Pass (AA+) |
| Plankton Soft Badge (`--blm-plankton-text` on `--blm-plankton-soft` / active) | `#59f5ae` on `11%` over `#16304f` → **7.32:1** | `#0d613b` on `9%` over `#d9ecf2` → **5.42:1**  | Pass (AA+) |
| Coral Error Alert (`--blm-coral-text` on `--blm-coral-soft` / active)         | `#ff94a1` on `12%` over `#16304f` → **5.40:1** | `#a11b2d` on `9%` over `#d9ecf2` → **5.47:1**  | Pass (AA+) |

### Polarity Separation Guarantee

- Dark canvas luminance (`#040c17`, `L = 0.004`) vs. Light canvas luminance (`#f2f8fa`, `L = 0.929`) establishes a `0.925` luminance separation — ensuring instantaneous visual clarity when operators toggle between abyssal night watch and sunlit deck inspection.
- No TSX scene file hardcodes raw `#040c17`, `#ffffff`, `#2cf6df`, or `#086963` literals inside component markup; all polarity adaptation happens strictly through `--blm-*` custom properties.

---

## 7. Anti-Slop Redlines & Deep-Sea Authenticity Guardrails

Avoid these seven failure modes that dilute **Cyber Bioluminescent** into generic "dark AI SaaS" or cliché neon gaming templates:

1. **NO Raw Neon Cyan Text on Light Reef Surfaces**: Never render `#2cf6df` or `#b185ff` text over `#f2f8fa` or `#ffffff` — `#2cf6df` drops below `1.4:1` on white. Always bind text to `--blm-cyan-text` (`#065953` in light) and `--blm-violet-text` (`#3d2f9e` in light).
2. **NO Generic Purple-Blue AI Marketing Gradients**: Do not paint full-width magenta-to-indigo SaaS hero banners or glowing 3D orb stock illustrations. Bioluminescence in the abyss is sparse, delicate, and concentrated along organic contour membranes (`--blm-contour-line`) and focused instrument readouts.
3. **NO Heavy Frosted-Glass Blur Soup**: Never stack `backdrop-blur-2xl` translucent cards over noisy bright wave graphics; frosted haze destroys subtle dark-water depth hierarchy and reduces legibility of small monospace coordinates. Keep cards solid on `--blm-bg-card`.
4. **NO Hard-Cornered Ballistic/Military Framing**: Do not bolt 45-degree chamfered corner clips, crosshair warning stripes, or gunmetal rivets onto PELAGOS-IV panels. Organic `14px` radii (`--blm-radius-panel`) and smooth `1.6px` rounded strokes are what distinguish marine bioluminescence from tactical combat HUDs.
5. **NO Unbounded Glow on Every Card**: Applying intense neon drop shadows to every metric box creates visual fatigue and hides active selections. Only `.blm-panel-active` receives `--blm-channel-halo`; passive panels rely on quiet `--blm-border` contours.
6. **NO Unwrapped Data Tables or Overflowing Telemetry Streams**: Every specimen table, CLI dispatch string, and JSON calibration snapshot must stay inside `min-w-0` + `overflow-x-auto` so `390px` mobile viewports never clip or scroll horizontally at the document level.
7. **NO Unprefixed CSS Keyframes or Redundant `@import` Rules**: Keep every custom property under `--blm-*`, every class under `.blm-*`, every keyframe under `blm-*`, and load web fonts strictly via `brand.json` (`fontImportUrls`) rather than CSS `@import url(...)`.
