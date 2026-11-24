# DESIGN.md — Holographic Iridescent (`holographic-iridescent`)

> Futuristic spectral prism and holographic foil visual system honoring **thin-film optical interference coatings, micro-etched diffraction gratings, embossed holographic vinyl sleeves, and spatial audio mastering instrumentation** — engineered on deep obsidian optical glass (`.dark` default: `#0b0d16` / `#121626` / `#1a2036`) and pearl alabaster light (`:root`: `#f7f8fc` / `#ffffff`), restrained `1.5px` prismatic refractive gradient borders (`--hlg-active-border-grad`), isolated behind-surface foil sheen (`isolation: isolate` + `z-index: -1`), angle-responsive holographic foil cards (`<HlgFoilTiltCard>`), pure-SVG iridescent vinyl discs (`<HlgVinylDisc>`), embossed micro-guilloché collector seals (`<HlgAuthSeal>`), and live spatial harmonic spectrum meters (`<HlgSpectrumMeter>`) inside the fictional **PRISMA PRESS**（棱镜黑胶典藏馆）collector vinyl & spatial audio studio.

---

## 1. Philosophy & Visual Thesis: Restrained Thin-Film Iridescence for Collector Craft

True physical iridescence — the luminous spectral shift across an embossed holographic LP sleeve, mother-of-pearl nacre, bismuth crystal, or optical grating — never shouts across an entire surface. Because thin-film interference (`2nd cos(theta) = m * lambda`) concentrates constructive reflection along razor-thin beveled rims and grazing angles, refined holographic craftsmanship looks **quiet, tactile, and razor-sharp**: deep obsidian glass (`#0b0d16`) or serene pearl alabaster (`#f7f8fc`) carries over 90% of the viewport, while a calibrated `1.5px` refractive perimeter (`#47dcff` → `#b78fff` → `#ff7ed2` → `#42ebb0`), angle-responsive foil reflection, and embossed foil seal signal limited-edition authenticity.

**Holographic Iridescent** distills that physical foil restraint into a dark-first and light-capable design system — sharply distinct from neighboring aesthetic movements:

- **Distinct from Y2K Chrome (`y2k-chrome`) & Frutiger Aero (`frutiger-aero`)**: Y2K Chrome celebrates bulbous liquid-mercury 3D blobs and glossy metallic bevels; Frutiger Aero fills viewports with water droplets and sky washes. **Holographic Iridescent** is **flat-planed, razor-edged optical craft**: zero liquid-metal bevel bubbles, zero skeuomorphic plastic gloss — only precision `1.5px` prismatic borders, angle-shifting specular foil tracks, and gallery-grade dark obsidian / pearl alabaster surfaces.
- **Distinct from Aurora Glass (`aurora-glass`) & Spatial Vision Glass (`spatial-vision-glass`)**: Ambient glassmorphism floats heavily blurred pastel blobs behind translucent frosted cards, causing text contrast to drift whenever bright washes move behind copy. **Holographic Iridescent** enforces **opaque, high-contrast ink plates** (`--hlg-bg-card`: `#121626` dark / `#ffffff` light) paired with `isolation: isolate` + `z-index: -1` shimmer confinement so typography contrast stays rock-solid across every angle.
- **Distinct from Cyber Bioluminescent (`cyber-bioluminescent`) & Synthwave Outrun (`synthwave-outrun`)**: Cyber Bioluminescent leans on deep-sea organic bioluminescence; Synthwave leans on 1980s neon sunset grids. **Holographic Iridescent** belongs to **collector photonics & boutique audio pressing**: faceted `Space Grotesk` headlines, obsidian and pearl restraint, live tilt-responsive foil cards (`<HlgFoilTiltCard>`), and full-spectrum harmonic dispersion (`380–700 nm`).

### Five Core PRISMA PRESS Design Principles

1. **Isolated Opaque Surface Plates (`isolation: isolate` + `z-index: -1`)**: Every prismatic container (`.hlg-prism-card`, `.hlg-prism-card-active`, `<HlgFoilTiltCard>`) creates an isolated stacking context. Specular foil sheen (`.hlg-prism-shimmer`, `.hlg-foil-sheen`) stays strictly behind foreground copy at whisper-thin alpha (`<= 5%`), while titles, catalog serials, and mixer readouts sit on solid `--hlg-bg-card`.
2. **Hairline Refractive Borders, Never Rainbow Card Fills**: Spectral gradients (`--hlg-foil-border-grad`, `--hlg-foil-opal-grad`) live strictly on `1.5px` active borders, dispersion bars, and foil vinyl groove highlights — never flooding full card backgrounds behind paragraphs.
3. **Live Incidence Angle Shifting (`45° Prism` ↔ `135° Opal` & Continuous `15°–165°` Tilt)**: Switching `.hlg-angle-prism` and `.hlg-angle-opal` via `<HlgAngleSwitcher>`, or hovering/scrubbing `<HlgFoilTiltCard>`, smoothly shifts active accents between Prism Cyan (`#47dcff` / `#0b6382`) and Opal Rose (`#ff7ed2` / `#962468`) while preserving strong contrast in both themes.
4. **Tactile Collector Artifacts**: Pure-SVG iridescent vinyl discs (`<HlgVinylDisc>`), concentric micro-guilloché edition seals (`<HlgAuthSeal>`), and 5-band spatial spectrum visualizers (`<HlgSpectrumMeter>`) bring tangible physical pressing craft without external bitmap assets.
5. **Obsidian Dark & Pearl Alabaster Light Harmony**: Dark mode (`.dark`, default) evokes a midnight mastering room (`#0b0d16` obsidian void, `#121626` sleeve plate), while Light mode (`:root`) transforms cleanly into a sunlit gallery archive (`#f7f8fc` pearl paper, `#ffffff` pure card, `#0b6382` deep optical teal and `#5434b3` deep iris inks).

---

## 2. Color & Surface Hierarchy: Deep Obsidian Glass (`.dark`) & Pearl Alabaster Light (`:root`)

All tokens live strictly inside the `--hlg-*` namespace in `tokens.css`, declaring explicit `color-scheme: light;` on `:root` and `color-scheme: dark;` on `.dark` (default). Every foreground ink, filled CTA, hover fill, and alpha-composited soft badge has been verified across all five surface tiers (`--hlg-bg-deep`, `--hlg-bg`, `--hlg-bg-card`, `--hlg-bg-surface`, and `--hlg-bg-active`).

| Token (`tokens.css`)       | `.dark` Obsidian Glass (Default)        | `:root` Pearl Alabaster Light            | Studio & Foil Surface Role                                        |
| :------------------------- | :-------------------------------------- | :--------------------------------------- | :---------------------------------------------------------------- |
| `--hlg-bg`                 | `#0b0d16` (Obsidian Optical Void)       | `#f7f8fc` (Pearl Alabaster Field)        | Root viewport backdrop with subtle foil wash (`.hlg-root`)        |
| `--hlg-bg-deep`            | `#070910` (Midnight Turntable Well)     | `#eaedf7` (Recessed Alabaster Tray)      | Recessed inputs, spectrum wells & disc stages (`.hlg-chamber`)    |
| `--hlg-bg-card`            | `#121626` (Obsidian Sleeve Plate)       | `#ffffff` (Pure Optical Glass Card)      | Opaque foreground ink plate inside `.hlg-prism-card`              |
| `--hlg-bg-surface`         | `#1a2036` (Elevated Mixer Deck)         | `#eef1fa` (Pearl Instrument Deck)        | Metric trays, tab rails & toggle tracks (`.hlg-deck`)             |
| `--hlg-bg-active`          | `#232b47` (Selected Edition Row)        | `#e1e6f5` (Selected Pressing Row)        | Active ledger row & focused frequency band                        |
| `--hlg-ink`                | `#f3f6ff` (Pure Spectral White)         | `#101426` (Obsidian Optical Ink)         | Primary headlines, catalog serials & key readouts                 |
| `--hlg-ink-sub`            | `#cad4f0` (Cool Alabaster Mist)         | `#2a3252` (Refractive Slate Ink)         | Liner notes, edition details & ledger values                      |
| `--hlg-ink-muted`          | `#a4b3db` (Muted Spectrometer Slate)    | `#465075` (Alabaster Caption Ink)        | Wavelength ticks, helper copy & captions (`>= 6.13:1`)            |
| `--hlg-border`             | `#283152` (Sleeve Seam Hairline)        | `#ced5eb` (Alabaster Hairline Rule)      | Standard passive card rims & ledger dividers                      |
| `--hlg-border-strong`      | `#435282` (Beveled Hardware Rim)        | `#8793bd` (Emphasized Optical Border)    | Inputs, outlined triggers & switch tracks                         |
| `--hlg-border-faint`       | `#1c223b` (Delicate Groove Rule)        | `#e2e6f5` (Subtle Spec Rule)             | Internal card dividers & subtle ledger separators                 |
| `--hlg-prism`              | `#47dcff` (Prism Cyan 485 nm)           | `#0b6382` (Optical Deep Teal)            | 45-deg incidence border stroke, focus ring & primary CTA fill     |
| `--hlg-prism-text`         | `#5ce6ff` (Spectral Cyan Ink)           | `#095773` (Deep Optical Teal Ink)        | Readable cyan labels, active tags & links (`>= 6.47:1`)           |
| `--hlg-prism-fill`         | `#47dcff` (w/ `#0b0d16` ink)            | `#0b6382` (w/ `#ffffff` ink)             | Primary 45-deg CTA fill paired with `--hlg-on-prism`              |
| `--hlg-prism-hover`        | `#78ebff` (Bright Spectral Hover)       | `#084c63` (Deepened Teal Hover)          | Hover state for prism buttons (`>= 9.21:1`)                       |
| `--hlg-on-prism`           | `#0b0d16` (Obsidian Void Ink)           | `#ffffff` (Pure Pearl White)             | High-contrast foreground ink on `--hlg-prism-fill`                |
| `--hlg-prism-soft`         | `rgba(71, 220, 255, 0.12)`              | `rgba(11, 99, 130, 0.09)`                | Translucent prism tint inside badges & foil sheen                 |
| `--hlg-iris`               | `#b78fff` (Diffractive Iris 430 nm)     | `#5434b3` (Deep Optical Iris)            | Secondary violet diffraction stroke & spectral midpoint           |
| `--hlg-iris-text`          | `#c8a8ff` (Soft Iris Ink)               | `#492d9c` (Deep Iris Ink)                | Readable iris violet labels & badges (`>= 5.56:1`)                |
| `--hlg-iris-fill`          | `#b78fff` (w/ `#0b0d16` ink)            | `#5434b3` (w/ `#ffffff` ink)             | Iris secondary fill paired with `--hlg-on-iris`                   |
| `--hlg-opal`               | `#ff7ed2` (Iridescent Opal Rose 620 nm) | `#962468` (Deep Opal Magenta)            | 135-deg incidence border stroke & opal CTA fill                   |
| `--hlg-opal-text`          | `#ff99db` (Opal Rose Ink)               | `#851e5b` (Deep Magenta Ink)             | Readable opal labels & 135-deg badges (`>= 6.17:1`)               |
| `--hlg-opal-fill`          | `#ff7ed2` (w/ `#0b0d16` ink)            | `#962468` (w/ `#ffffff` ink)             | 135-deg primary fill paired with `--hlg-on-opal`                  |
| `--hlg-on-opal`            | `#0b0d16` (Obsidian Void Ink)           | `#ffffff` (Pure Pearl White)             | High-contrast ink on `--hlg-opal-fill`                            |
| `--hlg-mint`               | `#42ebb0` (Diffractive Mint 510 nm)     | `#0e6b4c` (Verified Emerald Foil)        | Minted edition seal ring & verified confirmation stroke           |
| `--hlg-mint-text`          | `#5ef2be` (Verified Mint Ink)           | `#0b5e42` (Deep Emerald Ink)             | Authenticated edition badges & status confirmations (`>= 5.53:1`) |
| `--hlg-warn`               | `#ffc447` (Pressing Amber 585 nm)       | `#824b00` (Optical Ochre Ink)            | Pressing/in-progress border & advisory marker                     |
| `--hlg-warn-text`          | `#ffd26e` (Optical Amber Ink)           | `#754300` (Deep Ochre Ink)               | Pressing badges & calibration advisories (`>= 6.28:1`)            |
| `--hlg-danger`             | `#ff7590` (Vault Ruby 650 nm)           | `#ad1d3b` (Deep Ruby Alert)              | Vaulted edition ring & invalid passkey outline                    |
| `--hlg-danger-text`        | `#ff94a8` (Ruby Alert Ink)              | `#9c1934` (Crimson Alert Ink)            | Validation error copy & vaulted status badges (`>= 5.74:1`)       |
| `--hlg-accent`             | `var(--hlg-prism-fill)`                 | `var(--hlg-prism-fill)`                  | Canonical primary accent export bridge (`--hlg-on-accent`)        |
| `--hlg-angle`              | `var(--hlg-prism)`                      | `var(--hlg-prism)`                       | Live-switchable incidence stroke & focus outline                  |
| `--hlg-angle-text`         | `var(--hlg-prism-text)`                 | `var(--hlg-prism-text)`                  | Live-switchable high-contrast incidence label ink                 |
| `--hlg-angle-fill`         | `var(--hlg-prism-fill)`                 | `var(--hlg-prism-fill)`                  | Live-switchable CTA fill paired with `--hlg-on-angle`             |
| `--hlg-active-border-grad` | `130deg` cyan→iris→opal→mint spectrum   | `130deg` teal→iris→magenta→mint spectrum | Active `1.5px` prismatic border gradient (rotates with incidence) |
| `--hlg-shimmer-grad`       | `<= 5%` alpha behind-ink spectral sheen | `<= 4%` alpha behind-ink pearl sheen     | Mounted strictly on `.hlg-prism-shimmer` at `z-index: -1`         |

### Surface Layering & Foil Containment Rules

- **Opaque Ink Planes Always Win**: `.hlg-prism-card`, `.hlg-prism-card-active`, and `<HlgFoilTiltCard>` always lay down a crisp solid `--hlg-bg-card` foundation before any `z-index: -1` sheen. Metric chips sit on `.hlg-deck` (`--hlg-bg-surface`); inputs, spectrum meters, and turntable wells recede cleanly into `.hlg-chamber` (`--hlg-bg-deep`).
- **One-to-Two Prismatic Rims Per Viewport**: Reserve `.hlg-prism-card-active` and `<HlgFoilTiltCard>` for hero vinyl sleeves, live inspector panels, and membership passes. Companion cards stay serene on hairline `--hlg-border` so prismatic highlights feel rare and collectible.
- **Separation of Stroke vs. Ink Tokens**: Render readable labels and soft badge text using `--hlg-prism-text`, `--hlg-iris-text`, `--hlg-opal-text`, `--hlg-mint-text`, `--hlg-warn-text`, `--hlg-danger-text`, or `--hlg-angle-text`.

---

## 3. Typography & CJK Discipline: Space Grotesk × Plus Jakarta Sans × JetBrains Mono

All web fonts load dynamically via `pack.json` (`fontImportUrls`) with explicit Simplified Chinese fallbacks (`"PingFang SC", "Noto Sans SC", "Hiragino Sans GB"`):

- **Faceted Studio Display (`--hlg-font-display`)**: `"Space Grotesk", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` (`.hlg-display`). Crisp geometric facets mirror embossed LP jackets and engraved studio hardware legends.
- **Obsidian & Alabaster UI Sans (`--hlg-font-ui`)**: `"Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`. Open counters keep liner notes, edition specs, and listening room settings legible at length.
- **Catalog & Telemetry Monospace (`--hlg-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` (`.hlg-mono`, `font-variant-numeric: tabular-nums`). Aligns catalog codes (`PRSM-042`), wavelengths (`485 nm`), RPM specs (`45 RPM`), and dB/LUFS readouts cleanly.

| Typographic Role             | Font Variable        | Size / Leading              | Weight    | Bilingual CJK & Studio Guidance                                            |
| :--------------------------- | :------------------- | :-------------------------- | :-------- | :------------------------------------------------------------------------- |
| **Release Hero H1**          | `--hlg-font-display` | `26px–36px` / `1.12`        | `700`     | Tight `-0.02em` Latin tracking; natural `0` tracking for Chinese headlines |
| **Section Title H2**         | `--hlg-font-display` | `17px–22px` / `1.24`        | `700`     | Paired under uppercase `--hlg-font-mono` studio eyebrow (`PRISMA PRESS`)   |
| **Edition / Drop H3**        | `--hlg-font-display` | `15px–18px` / `1.3`         | `700`     | Pair Chinese release title with tabular `PRSM-*` catalog code              |
| **Liner Notes & Copy**       | `--hlg-font-ui`      | `13px–14.5px` / `1.64–1.68` | `400–500` | Constrain prose width to `56ch`; enforce `min-w-0` on every flex/grid item |
| **Catalog & Audio Readouts** | `--hlg-font-mono`    | `12px–20px` / `1.3`         | `600–700` | Strict `tabular-nums`; zero text-fill rainbow gradients on small copy      |
| **Status & Foil Badges**     | `--hlg-font-mono`    | `11px` / `1.2`              | `600`     | Full pill capsule (`--hlg-radius-pill`) with `1px` crisp spectral rim      |

### Bilingual CJK Guardrails

1. **Zero Gradient-Clipped Hanzi Below `32px`**: Never apply `background-clip: text; color: transparent;` rainbow fills to small Chinese characters, which degrade legibility and break WCAG contrast. Keep text solid in `--hlg-ink`, `--hlg-ink-sub`, or an audited `*-text` token.
2. **Authentic Pressing & Audio Notation**: Keep SI units (`nm`, `Hz`, `kHz`, `dB`, `LUFS`), pressing formats (`180g`, `45 RPM`, `DMM`), and catalog serials (`PRSM-042`) in crisp tabular monospace alongside natural Simplified Chinese labels.
3. **Preserve Hanzi Cohesion**: Restrict wide uppercase tracking (`tracking-[0.12em]`–`tracking-[0.14em]`) strictly to short Latin eyebrows (`PRISMA PRESS`, `EDITION VAULT`, `SPATIAL MIX`).

---

## 4. Layout Rhythm, Studio Grid & Responsive Safety

PRISMA PRESS balances serene obsidian/alabaster negative space with tactile instrument density, pairing one interactive foil centerpiece alongside studio ledgers, mixers, or inspector panels and collapsing cleanly on narrow viewports.

1. **Studio Container (`max-w-[1160px]`)**: Every scene mounts `.hlg-root min-h-full w-full overflow-x-hidden` wrapping `mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-8`.
2. **Asymmetric 12-Column Grid**: Desktop layouts (`lg:grid-cols-12 gap-5`) pair 7-column or 8-column release decks, pressing ledgers, and 5-band spectrum mixers alongside 5-column or 4-column `<HlgFoilTiltCard>` sleeve stages, `<HlgAuthSeal>` inspectors, and mastering session logs.
3. **Faceted Optical Radius Scale**:
   - Primary cards (`.hlg-prism-card`, `.hlg-prism-card-active`, `<HlgFoilTiltCard>`): `--hlg-radius-panel` (`14px`)
   - Controls, decks, chambers, and inputs: `--hlg-radius-ctrl` (`9px`)
   - Badges, pills, and toggle tracks: `--hlg-radius-pill` (`999px`)
4. **Overflow Protection**:
   - Every flex and grid column includes `min-w-0` so long catalog titles and matrix etchings never widen the container.
   - Multi-column pressing ledgers wrap `<table className="w-full min-w-[640px] ...">` inside `<div className="overflow-x-auto">`.
   - Navigation rails, angle presets, and filter chip bars wrap cleanly via `flex-wrap`.

---

## 5. Component Rules, 7-State Boundaries & Studio Motion

### Canonical Holographic Primitives (`primitives.tsx`)

- `<HlgPrismMark>`: Pure-SVG dispersive prism studio emblem splitting an incident beam into cyan (`--hlg-prism`), iris (`--hlg-iris`), and opal (`--hlg-opal`) vectors.
- `<HlgPrismCard>`: Spectral prism surface enforcing `isolation: isolate`, hairline `1.5px` refractive gradient border (`.hlg-prism-card-active`), optional behind-surface `.hlg-prism-shimmer` at `z-index: -1`, and opaque `--hlg-bg-card` foreground plane.
- `<HlgFoilTiltCard>`: Interactive **angle-responsive foil reflection card** where pointer hover or controlled `angleDeg` (`15°–165°`) rotates the prismatic border gradient and glides the specular `.hlg-foil-sheen` behind the opaque sleeve plate.
- `<HlgVinylDisc>`: Pure-SVG **iridescent 180g vinyl record** with concentric grooves, angle-shifted specular bow-tie reflections, central foil spindle label, and pauseable `.hlg-vinyl-spin` rotation.
- `<HlgSpectrumMeter>`: Interactive **iridescent spatial audio spectrum meter** plotting a smooth SVG harmonic waveform, vertical frequency pillars, LUFS/field telemetry, and selectable frequency band readouts.
- `<HlgAuthSeal>`: Pure-SVG **Embossed Edition Foil Seal** with concentric micro-guilloché rings, calm outer rotation (`.hlg-seal-orbit`), catalog serial, peak wavelength readout, and minted/pressing/vaulted ring states.
- `<HlgDispersionBar>`: Visible-spectrum (`380–700 nm`) thin-film foil dispersion strip with live peak marker.
- `<HlgAngleSwitcher>`: Live `45° Prism` ↔ `135° Opal` incidence refraction switch with explicit `aria-pressed` semantics.
- `<HlgButton>`, `<HlgBadge>`, `<HlgInput>`, `<HlgToggle>`, `<HlgTabs>`, `<HlgIcon>`, `<HlgSpinner>`: Full 7-state accessible control suite.

### Strict 7-State Interactive Contract

| Control State        | Visual & Accessibility Implementation                                                                                                                                                                        |
| :------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Default**          | Primary buttons fill with `--hlg-angle-fill` + `--hlg-on-angle`; outlined buttons rest cleanly on `--hlg-bg-card` + `--hlg-border-strong`.                                                                   |
| **Hover**            | Smooth `150ms` (`--hlg-dur-fast`) glide (`--hlg-ease-optic`) brightening fills to `--hlg-angle-hover` or lifting ledger rows to `--hlg-bg-surface`.                                                          |
| **Focus-Visible**    | Mandatory `2px` high-visibility ring (`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hlg-angle)]`).                                                                    |
| **Active / Pressed** | Crisp tactile depression (`active:scale-[0.985]`) with zero noisy bounce.                                                                                                                                    |
| **Selected**         | Active tabs and incidence switchers invert to `--hlg-angle-fill` + `--hlg-on-angle`; selected pills hold `--hlg-angle-soft` + `--hlg-angle-text` + `--hlg-angle` rim; selected rows use `--hlg-bg-active`.   |
| **Loading**          | `<HlgButton loading />` sets `disabled` + `aria-busy="true"` and mounts `<HlgSpinner>` (`.hlg-spinner-spin`) beside button text.                                                                             |
| **Disabled & Error** | Disabled elements attenuate cleanly to `opacity-45 cursor-not-allowed`; invalid `<HlgInput>` outlines in `--hlg-danger`, sets `aria-invalid="true"`, and renders `role="alert"` copy in `--hlg-danger-text`. |

### Studio & Diffractive Motion Doctrine

- **Easing Curve**: `cubic-bezier(0.22, 1, 0.36, 1)` (`--hlg-ease-optic`) delivers calm precision deceleration.
- **Prefixed Keyframes**:
  - `hlg-foil-pan` (`--hlg-dur-foil: 9.5s`): slow specular pan strictly inside `z-index: -1` `.hlg-prism-shimmer` layers.
  - `hlg-vinyl-spin` (`--hlg-dur-vinyl: 11s`): steady 45 RPM collector platter spin inside `<HlgVinylDisc>` (pauseable via `.hlg-vinyl-paused`).
  - `hlg-seal-orbit` (`--hlg-dur-orbit: 18s`): tranquil rotation of outer micro-guilloché ticks inside `<HlgAuthSeal>`.
  - `hlg-spinner-spin` (`0.85s`): crisp verification loader.
- **Reduced-Motion Compliance**: `@media (prefers-reduced-motion: reduce)` immediately collapses `.hlg-root`, `.hlg-transition`, and all four `hlg-*` animations to `0.01ms` and single iteration.

---

## 6. WCAG 2.1 AA Contrast Matrix & Light/Dark Verification

Both themes — **Deep Obsidian Optical Glass Dark (`.dark`, default)** and **Pearl Alabaster Light (`:root`)** — have been mathematically audited against WCAG 2.1 AA (`>= 4.5:1` across every surface tier, including active rows and alpha-composited soft badges):

| Pairing                                                              | `.dark` Obsidian Glass Ratio                   | `:root` Pearl Alabaster Light Ratio           | Status     |
| :------------------------------------------------------------------- | :--------------------------------------------- | :-------------------------------------------- | :--------- |
| Primary Ink (`--hlg-ink`) on Canvas (`--hlg-bg`)                     | `#f3f6ff` on `#0b0d16` → **18.08:1**           | `#101426` on `#f7f8fc` → **17.45:1**          | Pass (AAA) |
| Primary Ink (`--hlg-ink`) on Active Row (`--hlg-bg-active`)          | `#f3f6ff` on `#232b47` → **12.56:1**           | `#101426` on `#e1e6f5` → **14.66:1**          | Pass (AAA) |
| Secondary Ink (`--hlg-ink-sub`) on Active Row (`--hlg-bg-active`)    | `#cad4f0` on `#232b47` → **9.03:1**            | `#2a3252` on `#e1e6f5` → **10.17:1**          | Pass (AAA) |
| Muted Ink (`--hlg-ink-muted`) on Active Row (`--hlg-bg-active`)      | `#a4b3db` on `#232b47` → **6.30:1**            | `#465075` on `#e1e6f5` → **6.13:1**           | Pass (AA+) |
| Prism Primary CTA (`--hlg-on-prism` on `--hlg-prism-fill`)           | `#0b0d16` on `#47dcff` → **12.63:1**           | `#ffffff` on `#0b6382` → **6.78:1**           | Pass (AA+) |
| Prism Hover CTA (`--hlg-on-prism` on `--hlg-prism-hover`)            | `#0b0d16` on `#78ebff` → **14.70:1**           | `#ffffff` on `#084c63` → **9.21:1**           | Pass (AAA) |
| Opal CTA (`--hlg-on-opal` on `--hlg-opal-fill`)                      | `#0b0d16` on `#ff7ed2` → **8.55:1**            | `#ffffff` on `#962468` → **7.32:1**           | Pass (AAA) |
| Prism Soft Badge (`--hlg-prism-text` on `--hlg-prism-soft` / active) | `#5ce6ff` on `12%` over `#232b47` → **7.61:1** | `#095773` on `9%` over `#e1e6f5` → **6.47:1** | Pass (AA+) |
| Iris Soft Badge (`--hlg-iris-text` on `--hlg-iris-soft` / active)    | `#c8a8ff` on `13%` over `#232b47` → **5.56:1** | `#492d9c` on `9%` over `#e1e6f5` → **7.51:1** | Pass (AA+) |
| Opal Soft Badge (`--hlg-opal-text` on `--hlg-opal-soft` / active)    | `#ff99db` on `12%` over `#232b47` → **6.28:1** | `#851e5b` on `9%` over `#e1e6f5` → **6.17:1** | Pass (AA+) |
| Minted Badge (`--hlg-mint-text` on `--hlg-mint-soft` / active)       | `#5ef2be` on `11%` over `#232b47` → **8.55:1** | `#0b5e42` on `9%` over `#e1e6f5` → **5.53:1** | Pass (AA+) |
| Ruby Alert (`--hlg-danger-text` on `--hlg-danger-soft` / active)     | `#ff94a8` on `12%` over `#232b47` → **5.74:1** | `#9c1934` on `9%` over `#e1e6f5` → **5.86:1** | Pass (AA+) |

### Light / Dark Luminance Separation

- Deep Obsidian Optical Glass luminance (`#0b0d16`, `L = 0.004`) vs. Pearl Alabaster Light luminance (`#f7f8fc`, `L = 0.939`) delivers a crisp **`0.935` luminance separation**, giving midnight mastering rooms and sunlit gallery archives equal visual authority.
- Scene TSX files avoid hardcoded light/dark polarity hexes; every prism border, vinyl disc gradient, spectrum wave, and text layer resolves exclusively through `--hlg-*` CSS tokens.

---

## 7. Anti-Slop Redlines & Holographic Authenticity Guardrails

Reject these seven failure modes that turn **Holographic Iridescent** into garish rainbow slop or illegible glassmorphism:

1. **NO Saturated Rainbow Foil Backgrounds Behind Body Text**: Painting full-bleed cyan-violet-pink gradients directly behind paragraphs destroys WCAG contrast and cheapens collector luxury. Confine full spectral gradients strictly to `1.5px` active borders (`--hlg-active-border-grad`), dispersion meters, vinyl reflections, and subtle `<= 5%` alpha `z-index: -1` sheens.
2. **NO Missing `isolation: isolate` Around `z-index: -1` Shimmers**: Placing a negative-`z-index` sheen layer inside a card without `isolation: isolate` lets the foil drop behind the viewport backdrop or bleed across siblings. Always enforce `position: relative; isolation: isolate;` on iridescent containers.
3. **NO Raw `#47dcff` or `#ff7ed2` Ink on Pearl Alabaster Light Surfaces**: Luminous obsidian accents collapse below `2.1:1` on `#ffffff` and `#f7f8fc`. Always bind readable labels to `--hlg-prism-text` (`#095773` in light) and `--hlg-opal-text` (`#851e5b` in light).
4. **NO Rainbow Gradient Text Fill on Small Copy or Hanzi**: Never apply transparent-fill spectral gradients to table text, labels, or Chinese characters under `32px`. Solid high-contrast ink is what lets thin-film rim refraction stand out.
5. **NO Heavy Blur Soup Over Noisy Holograms**: Stacking heavy blurs over animated gradients washes out typography and spikes GPU cost. Keep foreground sleeve plates solid (`--hlg-bg-card`) and motion calm.
6. **NO Unwrapped Pressing Tables or Horizontal Viewport Overflow**: Always contain multi-column edition ledgers inside `min-w-0` + `overflow-x-auto` so narrow mobile viewports never scroll horizontally.
7. **NO Unprefixed CSS Keyframes or Redundant `@import` Rules**: Keep every custom property under `--hlg-*`, every class under `.hlg-*`, every keyframe under `hlg-*`, and load fonts cleanly via `pack.json` (`fontImportUrls`).
