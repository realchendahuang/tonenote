# DESIGN.md — Holographic Iridescent (`holographic-iridescent`)

> Clean-room Bicentennial `#200` spectral prism and holographic foil visual movement honoring **thin-film optical interference coatings, micro-etched diffraction gratings, dispersive crown-glass prisms, and embossed security authentication holograms** — engineered on deep obsidian optical glass (`.dark` default: `#0b0d16` / `#121626` / `#1a2036`) and pearl alabaster light (`:root`: `#f7f8fc` / `#ffffff`), subtle `1.5px` prismatic refractive gradient borders (`--hlg-active-border-grad`), strict **`isolation: isolate` + `z-index: -1` behind-ink shimmer architecture**, pure-SVG micro-guilloché optical authentication seals (`<HlgAuthSeal>`), and thin-film Bragg dispersion visualizers (`<HlgDispersionBar>`) inside the fictional **SPECTRA-200**（光谱棱镜认证局 · `SPC-200` Optical Authentication & Thin-Film Archive）platform.

---

## 1. Philosophy & Visual Thesis: Precision Thin-Film Optical Iridescence, Distinct from Rainbow Slop & Y2K Chrome

True physical iridescence — the luminous spectral shift across an optical coating, mother-of-pearl nacre, bismuth crystal, or bank-grade security hologram — never shouts across an entire surface. Because thin-film interference (`2nd cos(theta) = m * lambda`) concentrates constructive reflection along razor-thin beveled facets and grazing edges, real holographic craftsmanship looks **quiet, jewel-like, and razor-sharp**: dark obsidian optical glass (`#0b0d16`) or serene pearl alabaster (`#f7f8fc`) carries 92% of the viewport, while a calibrated `1.5px` refractive perimeter (`#47dcff` → `#b78fff` → `#ff7ed2` → `#42ebb0`) and embossed micro-guilloché seal signal cryptographic authenticity.

**Holographic Iridescent** codifies this optical restraint into a production-ready, mathematically audited dual-polarity design system — sharply distinguished from every neighboring movement across `gaming-scifi` and `tactile-optical`:

- **Distinct from Y2K Chrome (`y2k-chrome`) & Frutiger Aero (`frutiger-aero`)**: Y2K Chrome celebrates bulbous liquid-mercury 3D blobs, metallic bevels, and loud early-2000s metallic typography; Frutiger Aero fills viewports with glossy water droplets and sky gradients. **Holographic Iridescent** is **flat-planed, razor-edged optical metrology**: zero liquid-metal bevel bubbles, zero skeuomorphic water droplets, zero glossy plastic highlights — only precision `1.5px` refractive hairlines, thin-film Bragg spectrum scales, and museum-grade dark obsidian / pearl alabaster surfaces.
- **Distinct from Aurora Glass (`aurora-glass`) & Spatial Vision Glass (`spatial-vision-glass`)**: Ambient glassmorphism floats heavily blurred pastel blobs behind semi-transparent frosted cards, often sacrificing contrast whenever bright blobs drift beneath white text. **Holographic Iridescent** enforces **opaque, mathematically guaranteed WCAG ink plates** (`--hlg-bg-card`: `#121626` dark / `#ffffff` light) paired with `isolation: isolate` + `z-index: -1` shimmer confinement so text contrast never fluctuates even by `0.1:1`.
- **Distinct from Cyber Bioluminescent (`cyber-bioluminescent`) & Synthwave Outrun (`synthwave-outrun`)**: Cyber Bioluminescent is anchored in organic deep-sea medusa membranes and monochrome cyan/violet sonar; Synthwave leans on retro-1980s sunset grids and neon magenta wireframe mountains. **Holographic Iridescent** belongs to **clean futuristic photonics & optical authentication**: crisp `Space Grotesk` display geometry, silver-obsidian and pearl-alabaster restraint, verifiable embossed foil seals (`<HlgAuthSeal>`), and full-spectrum thin-film interference physics (`380–700 nm`).

### Five Non-Negotiable SPECTRA-200 Optical Laws

1. **Strict `isolation: isolate` + `z-index: -1` Ink-Shield Architecture**: Every prismatic card (`.hlg-prism-card`, `.hlg-prism-card-active`) creates a dedicated CSS stacking context via `isolation: isolate`. All specular foil sheen (`.hlg-prism-shimmer`) sits strictly at `z-index: -1` with whisper-thin opacity (`<= 5%`), while every foreground heading, serial hash, and metric renders crisp above an opaque optical plate (`--hlg-bg-card`).
2. **Hairline Refractive Borders, Never Rainbow Card Fills**: Prismatic gradients (`--hlg-foil-border-grad`, `--hlg-foil-opal-grad`) live exclusively on `1.5px` active card rims (`background: linear-gradient(var(--hlg-bg-card), var(--hlg-bg-card)) padding-box, var(--hlg-active-border-grad) border-box`), optical seal rings, and Bragg wavelength bars — never filling full-card backgrounds underneath body copy.
3. **Live Dual Incidence Angle Switching (`45° Prism` ↔ `135° Opal`)**: Mounting `.hlg-angle-prism` (default) or `.hlg-angle-opal` via `<HlgAngleSwitcher>` tilts the active refractive border gradient and shifts interactive accents smoothly between Spectral Prism Cyan (`#47dcff` / `#0b6382`) and Iridescent Opal Rose (`#ff7ed2` / `#962468`) while maintaining `>= 5.53:1` AA across all rendered tokens.
4. **Embossed Micro-Guilloché Authentication Seals**: Authenticity is communicated visually through precision SVG concentric wave seals (`<HlgAuthSeal>`) carrying tabular `SPC-200` hashes, refractive index readouts (`n = 1.54`), and subtle reduced-motion-safe outer orbit ticks.
5. **Obsidian Dark & Pearl Alabaster Dual-Polarity Harmony**: Dark mode (`.dark`, default) evokes a darkroom optical spectrometer bench (`#0b0d16` obsidian void, `#121626` glass plate), while Light mode (`:root`) transforms cleanly into a sunlit pearl alabaster certificate archive (`#f7f8fc` pearl canvas, `#ffffff` pure optical card, `#0b6382` deep optical teal and `#5434b3` deep iris inks).

---

## 2. Color & Surface Hierarchy: Deep Obsidian Optical Glass (`.dark`) & Pearl Alabaster Light (`:root`)

All tokens live strictly inside the `--hlg-*` namespace in `tokens.css`, declaring explicit `color-scheme: light;` on `:root` and `color-scheme: dark;` on `.dark` (default). Every foreground ink, filled CTA, hover fill, and alpha-composited soft badge has been mathematically audited across all five surface tiers (`--hlg-bg-deep`, `--hlg-bg`, `--hlg-bg-card`, `--hlg-bg-surface`, and `--hlg-bg-active`).

| Token (`tokens.css`)       | `.dark` Obsidian Glass (Default)        | `:root` Pearl Alabaster Light            | Optical Metrology & Foil Role                                        |
| :------------------------- | :-------------------------------------- | :--------------------------------------- | :------------------------------------------------------------------- |
| `--hlg-bg`                 | `#0b0d16` (Obsidian Optical Void)       | `#f7f8fc` (Pearl Alabaster Field)        | Root viewport backdrop with subtle optical wash (`.hlg-root`)        |
| `--hlg-bg-deep`            | `#070910` (Darkroom Spectrometer Well)  | `#eaedf7` (Recessed Alabaster Tray)      | Recessed inputs, optical chambers & JSON manifests (`.hlg-chamber`)  |
| `--hlg-bg-card`            | `#121626` (Obsidian Glass Plate)        | `#ffffff` (Pure Optical Glass Card)      | Opaque WCAG-safe ink plane inside `.hlg-prism-card`                  |
| `--hlg-bg-surface`         | `#1a2036` (Elevated Optic Deck)         | `#eef1fa` (Pearl Instrument Deck)        | Metric trays, tab rails & toggle tracks (`.hlg-deck`)                |
| `--hlg-bg-active`          | `#232b47` (Selected Refractive Stratum) | `#e1e6f5` (Selected Certificate Row)     | Active table row & focused specimen card                             |
| `--hlg-ink`                | `#f3f6ff` (Pure Spectral White)         | `#101426` (Obsidian Optical Ink)         | Primary headings, serial numbers & key optical metrics               |
| `--hlg-ink-sub`            | `#cad4f0` (Cool Alabaster Mist)         | `#2a3252` (Refractive Slate Ink)         | Technical documentation & ledger table values                        |
| `--hlg-ink-muted`          | `#a4b3db` (AA Spectrometer Slate)       | `#465075` (AA Optical Caption Ink)       | Wavelength ticks, helper notes & subtitles (`>= 6.13:1`)             |
| `--hlg-border`             | `#283152` (Optical Plate Seam)          | `#ced5eb` (Alabaster Hairline Rule)      | Standard passive card rims & table grid dividers                     |
| `--hlg-border-strong`      | `#435282` (Beveled Vernier Rim)         | `#8793bd` (Emphasized Optical Border)    | Inputs, outlined triggers & switch tracks                            |
| `--hlg-border-faint`       | `#1c223b` (Delicate Grating Rule)       | `#e2e6f5` (Subtle Spec Rule)             | Internal card dividers & subtle ledger separators                    |
| `--hlg-prism`              | `#47dcff` (Prism Cyan 485 nm)           | `#0b6382` (Optical Deep Teal)            | 45-deg incidence border stroke, focus ring & primary CTA fill        |
| `--hlg-prism-text`         | `#5ce6ff` (AA Spectral Cyan Ink)        | `#095773` (AA Deep Optical Teal Ink)     | Readable cyan labels, active tags & links (`>= 6.47:1`)              |
| `--hlg-prism-fill`         | `#47dcff` (w/ `#0b0d16` ink)            | `#0b6382` (w/ `#ffffff` ink)             | Primary 45-deg CTA fill paired with `--hlg-on-prism`                 |
| `--hlg-prism-hover`        | `#78ebff` (Bright Spectral Hover)       | `#084c63` (Deepened Teal Hover)          | Hover state for prism buttons (`>= 9.21:1`)                          |
| `--hlg-on-prism`           | `#0b0d16` (Obsidian Void Ink)           | `#ffffff` (Pure Pearl White)             | Guaranteed AA/AAA foreground ink on `--hlg-prism-fill`               |
| `--hlg-prism-soft`         | `rgba(71, 220, 255, 0.12)`              | `rgba(11, 99, 130, 0.09)`                | Translucent prism tint inside badges & active pills                  |
| `--hlg-iris`               | `#b78fff` (Diffractive Iris 430 nm)     | `#5434b3` (Deep Optical Iris)            | Secondary violet diffraction stroke & spectral midpoint              |
| `--hlg-iris-text`          | `#c8a8ff` (AA Soft Iris Ink)            | `#492d9c` (AA Deep Iris Ink)             | Readable iris violet labels & badges (`>= 5.56:1`)                   |
| `--hlg-iris-fill`          | `#b78fff` (w/ `#0b0d16` ink)            | `#5434b3` (w/ `#ffffff` ink)             | Iris secondary fill paired with `--hlg-on-iris`                      |
| `--hlg-opal`               | `#ff7ed2` (Iridescent Opal Rose 620 nm) | `#962468` (Deep Opal Magenta)            | 135-deg incidence border stroke & opal CTA fill                      |
| `--hlg-opal-text`          | `#ff99db` (AA Opal Rose Ink)            | `#851e5b` (AA Deep Magenta Ink)          | Readable opal labels & 135-deg badges (`>= 6.17:1`)                  |
| `--hlg-opal-fill`          | `#ff7ed2` (w/ `#0b0d16` ink)            | `#962468` (w/ `#ffffff` ink)             | 135-deg primary fill paired with `--hlg-on-opal`                     |
| `--hlg-on-opal`            | `#0b0d16` (Obsidian Void Ink)           | `#ffffff` (Pure Pearl White)             | High-contrast ink on `--hlg-opal-fill`                               |
| `--hlg-mint`               | `#42ebb0` (Diffractive Mint 510 nm)     | `#0e6b4c` (Verified Emerald Foil)        | Verified seal ring & authenticated indicator stroke                  |
| `--hlg-mint-text`          | `#5ef2be` (AA Verified Mint Ink)        | `#0b5e42` (AA Deep Emerald Ink)          | Authenticated hologram badges & status confirmations (`>= 5.53:1`)   |
| `--hlg-warn`               | `#ffc447` (Calibration Amber 585 nm)    | `#824b00` (Optical Ochre Ink)            | Refracting/pending state border & advisory marker                    |
| `--hlg-warn-text`          | `#ffd26e` (AA Optical Amber Ink)        | `#754300` (AA Deep Ochre Ink)            | Pending calibration badges & optical advisories (`>= 6.28:1`)        |
| `--hlg-danger`             | `#ff7590` (Quarantine Ruby 650 nm)      | `#ad1d3b` (Deep Ruby Alert)              | Quarantined seal outline & invalid vault passkey border              |
| `--hlg-danger-text`        | `#ff94a8` (AA Ruby Alert Ink)           | `#9c1934` (AA Crimson Alert Ink)         | Accessible `role="alert"` validation & quarantine badges (`>=5.7:1`) |
| `--hlg-accent`             | `var(--hlg-prism-fill)`                 | `var(--hlg-prism-fill)`                  | Canonical primary accent export bridge (`--hlg-on-accent`)           |
| `--hlg-angle`              | `var(--hlg-prism)`                      | `var(--hlg-prism)`                       | Live-switchable incidence stroke & focus outline                     |
| `--hlg-angle-text`         | `var(--hlg-prism-text)`                 | `var(--hlg-prism-text)`                  | Live-switchable AA incidence label ink                               |
| `--hlg-angle-fill`         | `var(--hlg-prism-fill)`                 | `var(--hlg-prism-fill)`                  | Live-switchable CTA fill paired with `--hlg-on-angle`                |
| `--hlg-active-border-grad` | `130deg` cyan→iris→opal→mint spectrum   | `130deg` teal→iris→magenta→mint spectrum | Active `1.5px` prismatic border gradient (rotates with incidence)    |
| `--hlg-shimmer-grad`       | `<= 5%` alpha behind-ink spectral sheen | `<= 4%` alpha behind-ink pearl sheen     | Mounted strictly on `.hlg-prism-shimmer` at `z-index: -1`            |

### Surface Layering & Foil Containment Rules

- **Opaque Ink Planes Always Win**: `.hlg-prism-card` and `.hlg-prism-card-active` always lay down a crisp solid `--hlg-bg-card` foundation before any `z-index: -1` decorative shimmer. Secondary metric chips sit on `.hlg-deck` (`--hlg-bg-surface`); inputs, hashes, and JSON shader dumps recede cleanly into `.hlg-chamber` (`--hlg-bg-deep`).
- **One-to-Two Prismatic Rims Per Viewport**: Reserve `.hlg-prism-card-active` (carrying `--hlg-active-border-grad` and `--hlg-angle-halo`) for hero stages, featured authentication seals, and live inspector panels. Companion cards stay serene on hairline `--hlg-border` so prismatic highlights feel rare and prized like physical security foil.
- **Separation of Stroke vs. Ink Tokens**: Render all readable text and soft badge labels using `--hlg-prism-text`, `--hlg-iris-text`, `--hlg-opal-text`, `--hlg-mint-text`, `--hlg-warn-text`, `--hlg-danger-text`, or `--hlg-angle-text`.

---

## 3. Typography & CJK Discipline: Space Grotesk Faceted Display × Plus Jakarta Sans × JetBrains Mono

Optical precision instruments require razor-clean geometric proportions paired with unshakeable numeric clarity. All web fonts load dynamically via `brand.json` (`fontImportUrls`) with explicit Simplified Chinese fallbacks (`"PingFang SC", "Noto Sans SC", "Hiragino Sans GB"`):

- **Faceted Optical Display (`--hlg-font-display`)**: `"Space Grotesk", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` (`.hlg-display`). Crisp geometric facets and subtle ink-trap cuts mirror precision-ground optical prisms and engraved authentication plates.
- **Alabaster & Obsidian UI Sans (`--hlg-font-ui`)**: `"Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`. Open counters and calm stroke balance keep certificate details, interference physics notes, and settings legible across extended review.
- **Optical Hash & Wavelength Monospace (`--hlg-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` (`.hlg-mono`, `font-variant-numeric: tabular-nums`). Aligns Bragg peak wavelengths (`485 nm`), film thickness (`360 nm`), refractive indices (`n = 1.54`), incidence angles (`45°`), and `SPC-200` serial hashes effortlessly.

| Typographic Role            | Font Variable        | Size / Leading              | Weight    | Bilingual CJK & Optical Instrument Guidance                                |
| :-------------------------- | :------------------- | :-------------------------- | :-------- | :------------------------------------------------------------------------- |
| **Prism Showcase H1**       | `--hlg-font-display` | `26px–36px` / `1.12`        | `700`     | Tight `-0.02em` Latin tracking; natural `0` tracking for Chinese headlines |
| **Module Title H2**         | `--hlg-font-display` | `17px–22px` / `1.24`        | `700`     | Paired under uppercase `--hlg-font-mono` specimen eyebrow (`SPECTRA-200`)  |
| **Certificate / Seal H3**   | `--hlg-font-display` | `15px–18px` / `1.3`         | `700`     | Pair Chinese specimen title with tabular `SPC-200-*` serial stamp          |
| **Technical Notes & Copy**  | `--hlg-font-ui`      | `13px–14.5px` / `1.64–1.68` | `400–500` | Constrain prose width to `56ch`; enforce `min-w-0` on every flex/grid item |
| **Wavelength & Index Data** | `--hlg-font-mono`    | `12px–20px` / `1.3`         | `600–700` | Strict `tabular-nums`; zero text-fill rainbow gradients on small copy      |
| **Optical Stream & JSON**   | `--hlg-font-mono`    | `11.5px–12px` / `1.65`      | `400–500` | Always mount inside `.hlg-chamber overflow-x-auto` for `390px` safety      |
| **Verification Badges**     | `--hlg-font-mono`    | `11px` / `1.2`              | `600`     | Full pill capsule (`--hlg-radius-pill`) with `1px` crisp spectral rim      |

### Bilingual Optical Archive & CJK Guardrails

1. **Zero Gradient-Clipped Hanzi Below `32px`**: Never apply `background-clip: text; color: transparent;` rainbow fills to small Chinese characters (`光谱棱镜`, `薄膜干涉`, `光学防伪`), which shred legibility and break WCAG contrast. Keep every character solid in `--hlg-ink`, `--hlg-ink-sub`, or an AA `*-text` token.
2. **Authentic Photonics Nomenclature**: Preserve SI optical units (`nm`, `deg`, `n = 1.54`, `m = 2`), substrate codes (`BK7`, `SiO2`, `Bi2O3`), and certificate identifiers (`SPC-200-*`) in clean international notation alongside natural Simplified Chinese explanatory labels.
3. **Preserve Hanzi Cohesion**: Restrict wide uppercase tracking (`tracking-[0.12em]`–`tracking-[0.14em]`) strictly to short Latin specimen eyebrows (`SPECTRA-200`, `THIN-FILM LAB`, `OPTICAL SEAL`).

---

## 4. Layout Rhythm, Optical Bench Grid & `390px` Mobile Safety

SPECTRA-200 balances serene obsidian/alabaster whitespace with surgical instrument density, placing one prismatic centerpiece alongside calibrated authentication seals and collapsing seamlessly down to `390px`.

1. **Optical Bench Container (`max-w-[1160px]`)**: Every scene mounts `.hlg-root min-h-full w-full overflow-x-hidden` wrapping `mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-8`.
2. **Asymmetric 12-Column Optical Layout**: Desktop breakpoints (`lg:grid-cols-12 gap-5`) pair 7-column or 8-column prism decks, certificate ledgers, and thin-film controls alongside 5-column or 4-column `<HlgAuthSeal>` verification medallions, `<HlgDispersionBar>` spectrometers, and live JSON shader manifests.
3. **Faceted Optical Radius Scale**:
   - Primary prism cards (`.hlg-prism-card`, `.hlg-prism-card-active`): `--hlg-radius-panel` (`14px`)
   - Interactive controls, decks, chambers, and inputs: `--hlg-radius-ctrl` (`9px`)
   - Verification pills, status dots, and toggle tracks: `--hlg-radius-pill` (`999px`)
   - Never combine harsh `0px` raw rectangles or mushy `32px` gelatin bubbles in the same optical view.
4. **Isolation Boundary Verification**: Every `<HlgPrismCard>` wraps its foreground slot inside `<div className="relative z-10 min-w-0">` while keeping `.hlg-prism-shimmer` strictly at `z-index: -1` inside the card's `isolation: isolate` root.
5. **`390px` Mobile Zero-Overflow Checklist**:
   - Root container enforces `min-h-full w-full overflow-x-hidden`.
   - Every flex and grid column includes `min-w-0` so long serial hashes, verification CLI commands, and JSON shader objects never widen the page.
   - Multi-column certificate tables (`examples/workspace.tsx`) place `<table className="w-full min-w-[540px] ...">` inside `<div className="overflow-x-auto">`.
   - CLI verify strings (`examples/landing.tsx`), Bragg calculation streams (`examples/content-or-chat.tsx`), and JSON shader manifests (`examples/auth-and-settings.tsx`) always scroll safely inside `.hlg-chamber overflow-x-auto`.
   - `<HlgAngleSwitcher>`, `<HlgTabs>`, and preset selector bars wrap cleanly via `flex-wrap gap-1.5` or `gap-2`.

---

## 5. Component Rules, 7-State Boundaries & Optical Bench Motion

### Canonical Holographic Primitives (`primitives.tsx`)

- `<HlgPrismMark>`: Clean-room SVG dispersive prism emblem splitting an incident beam into cyan (`--hlg-prism`), iris (`--hlg-iris`), and opal (`--hlg-opal`) refractive vectors.
- `<HlgPrismCard>`: Signature spectral prism container implementing `isolation: isolate`, hairline `1.5px` refractive gradient border (`.hlg-prism-card-active`), optional behind-ink `.hlg-prism-shimmer` at `z-index: -1`, and opaque `--hlg-bg-card` typography plane.
- `<HlgAuthSeal>`: Pure-SVG **Optical Authentication Foil Seal** featuring concentric micro-guilloché interference rings, subtle rotating calibration ticks (`.hlg-seal-orbit`), serial hash (`SPC-200-01`), Bragg peak readout, and verified/refracting/quarantined state ring.
- `<HlgDispersionBar>`: Live visible-spectrum (`380–700 nm`) thin-film Bragg interference visualizer plotting the calculated dominant reflected wavelength marker along the spectrum strip.
- `<HlgAngleSwitcher>`: Live `45° Prism` ↔ `135° Opal` incidence refraction switch with explicit `aria-pressed` semantics.
- `<HlgButton>`, `<HlgBadge>`, `<HlgInput>`, `<HlgToggle>`, `<HlgTabs>`, `<HlgIcon>`, `<HlgSpinner>`: Full 7-state accessible control suite.

### Strict 7-State Interactive Contract

| Control State        | Visual & Accessibility Implementation                                                                                                                                                                                   |
| :------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Default**          | Primary buttons fill with `--hlg-angle-fill` + `--hlg-on-angle`; outlined buttons rest cleanly on `--hlg-bg-card` + `--hlg-border-strong`.                                                                              |
| **Hover**            | Smooth `150ms` (`--hlg-dur-fast`) optical glide (`--hlg-ease-optic`) brightening fills to `--hlg-angle-hover` or lifting certificate rows to `--hlg-bg-surface`.                                                        |
| **Focus-Visible**    | Mandatory `2px` high-visibility ring (`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hlg-angle)]`).                                                                               |
| **Active / Pressed** | Subtle precision depression (`active:scale-[0.985]`) without noisy bounce.                                                                                                                                              |
| **Selected**         | Active tabs and incidence switchers invert to `--hlg-angle-fill` + `--hlg-on-angle`; selected pills hold `--hlg-angle-soft` + `--hlg-angle-text` + `--hlg-angle` rim; selected ledger rows lift to `--hlg-bg-active`.   |
| **Loading**          | `<HlgButton loading />` applies `disabled` + `aria-busy="true"` and mounts `<HlgSpinner>` (`.hlg-spinner-spin`) beside button text.                                                                                     |
| **Disabled & Error** | Disabled elements attenuate cleanly to `opacity-45 cursor-not-allowed`; invalid `<HlgInput>` outlines in `--hlg-danger`, sets `aria-invalid="true"`, and renders `role="alert"` diagnostic copy in `--hlg-danger-text`. |

### Optical Bench & Diffractive Motion Doctrine

- **Easing Curve**: `cubic-bezier(0.22, 1, 0.36, 1)` (`--hlg-ease-optic`) provides smooth precision-bearing deceleration matching calibrated optical stages.
- **Prefixed Keyframes**:
  - `hlg-foil-pan` (`--hlg-dur-foil: 9.5s`): slow specular pan strictly inside `z-index: -1` `.hlg-prism-shimmer` layers.
  - `hlg-seal-orbit` (`--hlg-dur-orbit: 18s`): tranquil rotation of outer micro-guilloché ticks inside `<HlgAuthSeal>`.
  - `hlg-spinner-spin` (`0.85s`): clean optical verification loader.
- **Reduced-Motion Compliance**: `@media (prefers-reduced-motion: reduce)` immediately collapses `.hlg-root`, `.hlg-transition`, and all three `hlg-*` animations to `0.01ms` and single iteration.

---

## 6. WCAG 2.1 AA Contrast Matrix & Dual-Polarity Verification

Both polarities — **Deep Obsidian Optical Glass Dark (`.dark`, default)** and **Pearl Alabaster Light (`:root`)** — have been mathematically audited against WCAG 2.1 AA (`>= 4.5:1` across EVERY surface tier, including worst-case active rows and alpha-composited soft washes):

| Pairing                                                                     | `.dark` Obsidian Optical Glass Ratio           | `:root` Pearl Alabaster Light Ratio           | Status     |
| :-------------------------------------------------------------------------- | :--------------------------------------------- | :-------------------------------------------- | :--------- |
| Primary Ink (`--hlg-ink`) on Canvas (`--hlg-bg`)                            | `#f3f6ff` on `#0b0d16` → **18.08:1**           | `#101426` on `#f7f8fc` → **17.45:1**          | Pass (AAA) |
| Primary Ink (`--hlg-ink`) on Active Row (`--hlg-bg-active`)                 | `#f3f6ff` on `#232b47` → **12.56:1**           | `#101426` on `#e1e6f5` → **14.66:1**          | Pass (AAA) |
| Secondary Ink (`--hlg-ink-sub`) on Active Row (`--hlg-bg-active`)           | `#cad4f0` on `#232b47` → **9.03:1**            | `#2a3252` on `#e1e6f5` → **10.17:1**          | Pass (AAA) |
| Muted Ink (`--hlg-ink-muted`) on Active Row (`--hlg-bg-active`)             | `#a4b3db` on `#232b47` → **6.30:1**            | `#465075` on `#e1e6f5` → **6.13:1**           | Pass (AA+) |
| Prism Primary CTA (`--hlg-on-prism` on `--hlg-prism-fill`)                  | `#0b0d16` on `#47dcff` → **12.63:1**           | `#ffffff` on `#0b6382` → **6.78:1**           | Pass (AA+) |
| Prism Hover CTA (`--hlg-on-prism` on `--hlg-prism-hover`)                   | `#0b0d16` on `#78ebff` → **14.70:1**           | `#ffffff` on `#084c63` → **9.21:1**           | Pass (AAA) |
| Opal CTA (`--hlg-on-opal` on `--hlg-opal-fill`)                             | `#0b0d16` on `#ff7ed2` → **8.55:1**            | `#ffffff` on `#962468` → **7.32:1**           | Pass (AAA) |
| Prism Soft Badge (`--hlg-prism-text` on `--hlg-prism-soft` / active)        | `#5ce6ff` on `12%` over `#232b47` → **7.61:1** | `#095773` on `9%` over `#e1e6f5` → **6.47:1** | Pass (AA+) |
| Iris Soft Badge (`--hlg-iris-text` on `--hlg-iris-soft` / active)           | `#c8a8ff` on `13%` over `#232b47` → **5.56:1** | `#492d9c` on `9%` over `#e1e6f5` → **7.51:1** | Pass (AA+) |
| Opal Soft Badge (`--hlg-opal-text` on `--hlg-opal-soft` / active)           | `#ff99db` on `12%` over `#232b47` → **6.28:1** | `#851e5b` on `9%` over `#e1e6f5` → **6.17:1** | Pass (AA+) |
| Verified Mint Badge (`--hlg-mint-text` on `--hlg-mint-soft` / active)       | `#5ef2be` on `11%` over `#232b47` → **8.55:1** | `#0b5e42` on `9%` over `#e1e6f5` → **5.53:1** | Pass (AA+) |
| Quarantine Ruby Alert (`--hlg-danger-text` on `--hlg-danger-soft` / active) | `#ff94a8` on `12%` over `#232b47` → **5.74:1** | `#9c1934` on `9%` over `#e1e6f5` → **5.86:1** | Pass (AA+) |

### Polarity Separation Guarantee

- Deep Obsidian Optical Glass luminance (`#0b0d16`, `L = 0.004`) vs. Pearl Alabaster Light luminance (`#f7f8fc`, `L = 0.939`) produces an ultra-crisp **`0.935` luminance separation**, giving darkroom precision and archival alabaster elegance equal authority.
- Zero TSX scene files hardcode raw polarity hexes (`#0b0d16`, `#f7f8fc`, `#47dcff`, `#0b6382`); every prism border, seal vector, and text plane resolves exclusively via `--hlg-*` tokens.

---

## 7. Anti-Slop Redlines & Holographic Optical Authenticity Guardrails

Reject these seven failure modes that turn **Holographic Iridescent** into garish "NFT rainbow foil" slop or illegible glassmorphism:

1. **NO Saturated Rainbow Foil Backgrounds Behind Body Text**: Painting full-bleed cyan-violet-pink foil directly behind white or black paragraphs destroys WCAG contrast and cheapens optical luxury. Confine full spectral gradients strictly to `1.5px` active borders (`--hlg-active-border-grad`), dispersion meters, and subtle `<= 5%` alpha `z-index: -1` sheens.
2. **NO Missing `isolation: isolate` Around `z-index: -1` Shimmers**: Placing a negative-`z-index` shimmer layer inside a card without `isolation: isolate` lets the foil drop behind the parent viewport background or bleed unpredictably across siblings. Always enforce `position: relative; isolation: isolate;` on every iridescent container.
3. **NO Raw `#47dcff` or `#ff7ed2` Ink on Pearl Alabaster Light Surfaces**: Luminous obsidian accents collapse below `2.1:1` on `#ffffff` and `#f7f8fc`. Always bind readable labels to `--hlg-prism-text` (`#095773` in light) and `--hlg-opal-text` (`#851e5b` in light).
4. **NO Rainbow Gradient Text Fill on Small Copy or Hanzi**: Never apply transparent-fill spectral gradients to table text, labels, or Chinese characters under `32px`. Crisp solid optical ink is what makes thin-film rim refraction stand out.
5. **NO Heavy Blur Soup Over Noisy Holograms**: Stacking `backdrop-blur-2xl` over saturated animated gradients washes out typography and spikes GPU frame times. Keep ink plates solid (`--hlg-bg-card`) and shimmering motion minimal.
6. **NO Unwrapped Serial Tables or Horizontal Viewport Overflow**: Always contain certificate ledgers, optical verification CLI strings, and JSON shader manifests inside `min-w-0` + `overflow-x-auto` for zero horizontal leak at `390px`.
7. **NO Unprefixed CSS Keyframes or Redundant `@import` Rules**: Keep every custom property under `--hlg-*`, every class under `.hlg-*`, every keyframe under `hlg-*`, and load all fonts cleanly via `brand.json` (`fontImportUrls`).
