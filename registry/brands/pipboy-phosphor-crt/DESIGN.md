# DESIGN.md — Pip-Boy Phosphor CRT (`pipboy-phosphor-crt`)

> Clean-room retro-futuristic wrist-mounted survival terminal and field dosimetry movement honoring **JEDEC P31 green-phosphor cathode-ray oscilloscopes, mid-century ionizing radiation Geiger counters, and olive-drab field maintenance manuals** — engineered on monochrome green-phosphor CRT Dark (`.dark` default: `#071409` / `#0c1e0f` / `#132b17` lit by `#42ff75` P31 beam traces and live-switchable `#ffb84d` P3 amber filtering), chunky segmented vitality & radiation bar gauges (`<PpbSegmentedBar>`), mechanical rotary bezel tab headers (`<PpbRotaryTabs>`), interactive 5-zone wireframe bio-diagnostics (`<PpbBioScanWireframe>`), and a daylight **Field-Manual Olive Paper Light Mode** (`:root`: `#eff4e7` / `#f9fcf5` inked in `#174d24` deep forest stencil green) inside the fictional **VAULTFIELD MARK-IV**（地堡野外四型 · `VFM-04` Wrist Survival Terminal & Dosimeter OS）system.

---

## 1. Philosophy & Visual Thesis: Wrist-Mounted Monochrome Survival Instrumentation, Distinct from Generic CLI Terminals & Neon Sci-Fi

Between 1955 and 1984, field-portable oscilloscopes, radiation monitors, and subterranean telemetry terminals relied almost exclusively on **JEDEC P1 and P31 zinc-orthosilicate green phosphor** cathode-ray tubes. Human photopic vision peaks near `555 nm` (yellow-green), allowing a monochrome P31 phosphor beam (~`525–535 nm`) to remain effortlessly readable in dim underground shelters without chromatic aberration, multi-gun convergence drift, or eye strain. Paired with recessed anti-glare bezels, mechanical rotary channel selectors, and chunky segmented bar-graph LEDs, these instruments projected indestructible utilitarian clarity.

**Pip-Boy Phosphor CRT** distills that mid-century retro-futuristic wrist survival computer paradigm into a disciplined, WCAG-verified bilingual UI architecture — unmistakably distinct from every sibling movement in the `gaming-scifi` and `retro-computing` lineages:

- **Distinct from Retro Terminal (`retro-terminal`) & MS-DOS Pascal (`msdos-pascal`)**: Classic text-user-interface terminals rely on 80×25 character-cell ANSI box drawing, blinking block cursors, and pure keyboard CLI panes over neutral `#000000` or IBM VGA blue (`#0000aa`). **Pip-Boy Phosphor CRT** is a **hardware-bezel biometric & field-dosimetry wrist instrument**: it introduces chunky discrete segmented vitality/radiation bar gauges (`<PpbSegmentedBar>`), notched rotary hardware tab rails (`STAT / INV / DATA / MAP / RADIO`), radial analog-digital Geiger dosimeter dials (`<PpbGeigerGauge>`), and an interactive 5-zone anatomical diagnostic wireframe (`<PpbBioScanWireframe>`) seated inside a warm P31 dark-emerald cathode glass cavity (`#071409` → `#0c1e0f` → `#132b17`).
- **Distinct from Cyber Wireframe Vector (`cyber-wireframe-vector`) & Tactical HUD (`tactical-hud`)**: Vector CAD terminals chase razor-thin `1px` cyan line plots on jet black (`#05080c`), while military cockpit HUDs deploy angular gunmetal chrome and ballistic crosshairs. **Pip-Boy Phosphor CRT** anchors around **monochrome phosphor warmth** (`#42ff75` P31 green or `#ffb84d` P3 amber), thick readable segmented bar blocks (`--ppb-radius-seg: 2px`), sturdy `6px` recessed CRT bezel corners (`--ppb-radius-panel`), and friendly utilitarian field-survival hierarchy.
- **Distinct from Cassette Futurism (`cassette-futurism`) & Cyberpunk 2077 (`cyberpunk-2077`)**: Cassette futurism celebrates multi-color 1970s plastic switchboards (orange/teal/beige toggles), and cyberpunk leans into chaotic acid-yellow glitch overlays. **Pip-Boy Phosphor CRT** exercises strict **monochromatic spectral discipline** — a single dominant phosphor emission color carries 90% of structural hierarchy, reserving radiation yellow (`--ppb-rad-text`) and critical trauma coral-red (`--ppb-danger-text`) strictly for hazardous dosimeter thresholds and validation alerts.
- **Authentic Daylight Olive Field-Manual Light Mode**: Rather than inverting green neon onto blinding white paper (which destroys legibility and heritage), switching to `:root` Light Mode transforms the screen into a **printed military-surplus olive field manual** (`#eff4e7` olive-tinted rag paper, `#f9fcf5` field calibration card, `#174d24` deep forest stencil green ink) — honoring the physical paper survival binder worn beside the wrist unit in bright desert daylight.

### Five Non-Negotiable VAULTFIELD MARK-IV Phosphor Laws

1. **Monochrome Phosphor Cavity Elevation (Never Flat `#000000`)**: Dark mode (`.dark`, default) layers phosphor glass across five calibrated green-black depths: `--ppb-bg-deep` (`#040c05`) for recessed Geiger wells and terminal logs, `--ppb-bg` (`#071409`) for the primary CRT tube viewport, `--ppb-bg-card` (`#0c1e0f`) for framed instrumentation panels, `--ppb-bg-surface` (`#132b17`) for rotary rails and metric decks, and `--ppb-bg-active` (`#1a381f`) for selected inventory rows and focused body zones.
2. **Live P31 Green ↔ P3 Amber Phosphor Filter Switching**: Operators can toggle between classic **P31 Green Phosphor** (`.ppb-tube-p31`, `#42ff75` dark / `#174d24` light) and **P3 Amber Phosphor** (`.ppb-tube-p3`, `#ffb84d` dark / `#7a4400` light) via `<PpbTubeSwitcher>` without reloading or losing WCAG 2.1 AA compliance across any surface or badge.
3. **Chunky Segmented Gauges Over Smooth Progress Sliders**: Every quantitative survival metric — health (`HP`), action reserve (`AP`), carry weight (`KG`), radiation absorption (`RAD`), and individual limb condition — must display as discrete illuminated blocks (`<PpbSegmentedBar>`) that snap cleanly on quantized step boundaries like real bar-graph LEDs and CRT raster masks.
4. **Rotary Detent Navigation (`STAT · INV · DATA · MAP · RADIO`)**: Top-level wrist navigation renders through `<PpbRotaryTabs>` with notched hardware bracket rails, crisp `100ms` detent transitions (`--ppb-dur-click`), and uppercase monospace telemetry codes so users feel the physical click of a gloved thumb wheel.
5. **Subtle Non-Destructive CRT Scanlines**: Scanline film (`.ppb-scanlines`) stays strictly decorative (`pointer-events: none`, `3px` vertical pitch at `<= 4.5%` opacity via `--ppb-scanline-tint`) and never reduces foreground typography contrast, blurs tabular numerals, or wraps input fields in murky bloom.

---

## 2. Color & Surface Hierarchy: P31 Green-Phosphor CRT (`.dark`) & Olive Field-Manual Light (`:root`)

All design tokens live strictly within the `--ppb-*` namespace in `tokens.css`, declaring explicit `color-scheme: light;` on `:root` and `color-scheme: dark;` on `.dark` (default). Every surface, ink, button fill, hover fill, and alpha-composited soft badge has been mathematically audited across all five elevation steps (`--ppb-bg-deep`, `--ppb-bg`, `--ppb-bg-card`, `--ppb-bg-surface`, and `--ppb-bg-active`).

| Token (`tokens.css`)   | `.dark` P31 Green CRT (Default)       | `:root` Olive Field Manual Light       | Wrist-Terminal Hardware Role                                         |
| :--------------------- | :------------------------------------ | :------------------------------------- | :------------------------------------------------------------------- |
| `--ppb-bg`             | `#071409` (CRT Tube Green-Black)      | `#eff4e7` (Field Manual Olive Paper)   | Root viewport canvas with subtle radial vignette (`.ppb-root`)       |
| `--ppb-bg-deep`        | `#040c05` (Recessed Cathode Well)     | `#e3ebd7` (Pressed Manual Inset)       | Recessed Geiger dial wells, inputs & log chambers (`.ppb-chamber`)   |
| `--ppb-bg-card`        | `#0c1e0f` (Phosphor Screen Card)      | `#f9fcf5` (Calibration Sheet Card)     | Primary framed CRT instrumentation module (`.ppb-panel`)             |
| `--ppb-bg-surface`     | `#132b17` (Sub-Bezel Telemetry Deck)  | `#e5eed8` (Olive Deck Strip)           | Rotary rails, metric trays & toggle tracks (`.ppb-deck`)             |
| `--ppb-bg-active`      | `#1a381f` (Selected Phosphor Row)     | `#d6e3c5` (Highlighted Manual Row)     | Focused supply table row & active diagnostic card                    |
| `--ppb-ink`            | `#d6ffe0` (Bright P31 Phosphor White) | `#102815` (Deep Bunker Stencil Ink)    | Primary display headings, dosimeter readouts & active titles         |
| `--ppb-ink-sub`        | `#9ef0b2` (Soft Phosphor Trace)       | `#204026` (Field Manual Body Ink)      | Equipment descriptions, diagnostic reports & table values            |
| `--ppb-ink-muted`      | `#75d48d` (AA Dim Phosphor Label)     | `#36563b` (AA Olive Technical Slate)   | Helper text, grid captions & coordinate units (`>= 6.18:1`)          |
| `--ppb-border`         | `#1f4d28` (CRT Graticule Divider)     | `#a9bf98` (Ruled Manual Border)        | Standard bezel edges, table rules & unlit gauge frames               |
| `--ppb-border-strong`  | `#368046` (Emphasized Bezel Rim)      | `#5c7d4d` (Stamped Manual Frame)       | Input frames, outlined buttons & rotary bracket caps                 |
| `--ppb-border-faint`   | `#14331a` (Hairline Raster Rule)      | `#cbd9bc` (Faint Checklist Rule)       | Secondary table row separators & internal metric dividers            |
| `--ppb-phosphor`       | `#42ff75` (JEDEC P31 Green Beam)      | `#174d24` (Forest Stencil Green)       | Primary phosphor border, focus outline & SVG wireframe strokes       |
| `--ppb-phosphor-text`  | `#42ff75` (AA P31 Green Label)        | `#144720` (AA Forest Stencil Text)     | Readable green telemetry badges, active headers & links (`>= 6.2:1`) |
| `--ppb-phosphor-fill`  | `#42ff75` (w/ `#071409` ink)          | `#174d24` (w/ `#f9fcf5` ink)           | Primary action button & lit bar segment fill (`--ppb-on-phosphor`)   |
| `--ppb-phosphor-hover` | `#6bff93` (High-Beam Phosphor Hover)  | `#113d1c` (Deepened Stencil Hover)     | Interactive hover state for phosphor triggers (`>= 10.7:1`)          |
| `--ppb-on-phosphor`    | `#071409` (CRT Tube Green-Black)      | `#f9fcf5` (Calibration Sheet White)    | High-contrast foreground text on `--ppb-phosphor-fill`               |
| `--ppb-phosphor-soft`  | `rgba(66, 255, 117, 0.12)`            | `rgba(23, 77, 36, 0.1)`                | Translucent phosphor wash behind soft badges & active pills          |
| `--ppb-phosphor-glow`  | `0 0 22px -6px rgba(66,255,117,0.36)` | `0 8px 20px -14px rgba(23,77,36,0.28)` | Subtle outer CRT screen bloom strictly on `.ppb-panel-active`        |
| `--ppb-amber`          | `#ffb84d` (JEDEC P3 Amber Beam)       | `#7a4400` (Field Ochre Stamp)          | Switchable P3 amber tube border, focus ring & meter strokes          |
| `--ppb-amber-text`     | `#ffc461` (AA P3 Amber Label)         | `#6e3d00` (AA Deep Ochre Ink)          | Readable P3 amber labels, cautions & badge copy (`>= 6.18:1`)        |
| `--ppb-amber-fill`     | `#ffb84d` (w/ `#071409` ink)          | `#7a4400` (w/ `#f9fcf5` ink)           | P3 amber CTA & active segment fill paired with `--ppb-on-amber`      |
| `--ppb-amber-hover`    | `#ffcb78` (Bright Amber Hover)        | `#613600` (Deepened Ochre Hover)       | Hover state for amber buttons (`>= 8.95:1`)                          |
| `--ppb-on-amber`       | `#071409` (CRT Tube Green-Black)      | `#f9fcf5` (Calibration Sheet White)    | Guaranteed AA/AAA foreground ink on `--ppb-amber-fill`               |
| `--ppb-amber-soft`     | `rgba(255, 184, 77, 0.12)`            | `rgba(122, 68, 0, 0.09)`               | Translucent amber filter wash for badge interiors                    |
| `--ppb-amber-glow`     | `0 0 22px -6px rgba(255,184,77,0.36)` | `0 8px 20px -14px rgba(122,68,0,0.28)` | Subtle outer bloom when P3 amber tube mode is active                 |
| `--ppb-rad`            | `#ffd83b` (Dosimeter Hazard Yellow)   | `#695500` (Field Brass Ochre)          | Radiation segmented bar fill & Geiger warning arc stroke             |
| `--ppb-rad-text`       | `#ffe45e` (AA Dosimeter Yellow Text)  | `#5c4a00` (AA Dark Brass Ink)          | Readable radiation exposure tags & mSv/h warnings (`>= 5.62:1`)      |
| `--ppb-danger`         | `#ff7266` (Critical Trauma Red)       | `#9e2020` (Emergency Stamp Crimson)    | Invalid clearance border, crippled limb outline & alert fill         |
| `--ppb-danger-text`    | `#ff8c82` (AA Trauma Coral Text)      | `#911c1c` (AA Crimson Alert Ink)       | Accessible `role="alert"` errors & critical rad badges (`>= 4.93:1`) |
| `--ppb-accent`         | `var(--ppb-phosphor-fill)`            | `var(--ppb-phosphor-fill)`             | Canonical primary accent export bridge (`--ppb-on-accent`)           |
| `--ppb-tube`           | `var(--ppb-phosphor)`                 | `var(--ppb-phosphor)`                  | Live-switchable phosphor stroke (P31 Green or P3 Amber)              |
| `--ppb-tube-text`      | `var(--ppb-phosphor-text)`            | `var(--ppb-phosphor-text)`             | Live-switchable AA phosphor foreground ink                           |
| `--ppb-tube-fill`      | `var(--ppb-phosphor-fill)`            | `var(--ppb-phosphor-fill)`             | Live-switchable primary fill paired with `--ppb-on-tube`             |
| `--ppb-scanline-tint`  | `rgba(66, 255, 117, 0.045)`           | `rgba(23, 77, 36, 0.035)`              | Non-intrusive horizontal raster film line tint (`.ppb-scanlines`)    |
| `--ppb-graticule-line` | `rgba(66, 255, 117, 0.18)`            | `rgba(23, 77, 36, 0.14)`               | Decorative oscilloscope & Geiger dial graticule ticks                |

### Surface Layering & Phosphor Containment Rules

- **Three-Tier Bezel Nesting**: Mount primary modules in `.ppb-panel` (`--ppb-bg-card`) over `.ppb-root` (`--ppb-bg` + subtle radial `--ppb-crt-vignette`). Place rotary button trays and stat strips on `.ppb-deck` (`--ppb-bg-surface`). Sink inputs, Geiger chambers, command snippets, and JSON firmware dumps into `.ppb-chamber` (`--ppb-bg-deep`) so interactive areas look physically recessed behind armored glass.
- **Single Hero Bloom Discipline**: Only 1–2 live focus modules per screen use `.ppb-panel-active` (carrying `--ppb-tube-glow`). Secondary ledger and setting panels stay quiet with crisp `1px solid var(--ppb-border)` borders so the CRT viewport remains scannable without neon fatigue.
- **Strict Separation of Signal vs. Text Tokens**: Always pair readable text and soft badges with `--ppb-phosphor-text`, `--ppb-amber-text`, `--ppb-rad-text`, `--ppb-danger-text`, or `--ppb-tube-text`. Reserve `--ppb-phosphor`, `--ppb-amber`, `--ppb-rad`, and `--ppb-danger` for SVG strokes, active gauge cells, borders, and solid CTA fills paired with `--ppb-on-*`.

---

## 3. Typography & CJK Discipline: Chakra Petch Bezel Display × IBM Plex Sans × JetBrains / Share Tech Mono

Retro-futuristic field hardware merges stamped aluminum bezel lettering with crisp technical manual copy and uncompromising monospaced instrument readouts. All web fonts load via `brand.json` (`fontImportUrls`) with explicit Simplified Chinese system and web fallbacks (`"PingFang SC", "Noto Sans SC", "Hiragino Sans GB"`):

- **Bezel & Rotary Display (`--ppb-font-display`)**: `"Chakra Petch", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` (`.ppb-display`). Its subtly beveled hexagonal terminals mirror stamped metal faceplates and mid-century industrial stencils while balancing clean CJK strokes.
- **Field Manual Technical UI (`--ppb-font-ui`)**: `"IBM Plex Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`. Open counters and engineered stroke contrast ensure long supply descriptions, dosage caveats, and toggle notes remain calm on glowing CRT dark glass and olive manual paper alike.
- **Oscilloscope & Dosimeter Monospace (`--ppb-font-mono`)**: `"JetBrains Mono", "Share Tech Mono", ui-monospace, "SF Mono", Menlo, monospace` (`.ppb-mono`, `font-variant-numeric: tabular-nums`). Locks every radiation dose (`1.42 mSv/h`), carry weight (`46.5 / 80.0 KG`), limb integrity (`94%`), and bunker passcode (`VFM04-SECTOR-7`) onto an unshakeable vertical grid.

| Typographic Role             | Font Variable        | Size / Leading              | Weight    | Bilingual CJK & Wrist-Terminal Guidance                                          |
| :--------------------------- | :------------------- | :-------------------------- | :-------- | :------------------------------------------------------------------------------- |
| **Terminal Hero H1**         | `--ppb-font-display` | `26px–34px` / `1.14`        | `700`     | Slight `0.02em` Latin stencil tracking; natural `0` tracking for Chinese titles  |
| **Rotary Tab Legend**        | `--ppb-font-display` | `12px–13.5px` / `1.2`       | `700`     | Short uppercase mode codes (`STAT`, `INV`, `DATA`) paired with concise CJK tags  |
| **Section Header H2**        | `--ppb-font-display` | `17px–21px` / `1.26`        | `700`     | Crowned by uppercase `--ppb-font-mono` module eyebrow (`VFM-04 · DIAGNOSTICS`)   |
| **Field Manual Prose**       | `--ppb-font-ui`      | `13px–14.5px` / `1.62–1.68` | `400–500` | Constrain prose width to `56ch`; always enforce `min-w-0` inside flex/grid items |
| **Dosimeter & Stat Figures** | `--ppb-font-mono`    | `12px–22px` / `1.3`         | `600–700` | Strict `tabular-nums`; zero CSS blur or outer text-shadow halo on small numerals |
| **CRT Log & JSON Firmware**  | `--ppb-font-mono`    | `11.5px–12px` / `1.65`      | `400–500` | Always contained inside `.ppb-chamber overflow-x-auto` for zero horizontal leak  |
| **Hardware Status Badges**   | `--ppb-font-mono`    | `11px` / `1.2`              | `600`     | Crisp `4px` radius (`--ppb-radius-ctrl`), uppercase codes or 2–4 char Hanzi      |

### Bilingual Survival Manual & CJK Typography Guardrails

1. **Preserve Hanzi Cohesion**: Restrict wide uppercase letter-spacing (`tracking-[0.12em]`–`tracking-[0.14em]`) strictly to Latin system headers (`VAULTFIELD MARK-IV`, `GEIGER DOSIMETER`, `FIRMWARE MANIFEST`). Never stretch Simplified Chinese characters (`地堡野外四型`, `辐射剂量`, `体征诊断`) with artificial tracking.
2. **Authentic Instrumentation Notation**: Keep standard SI units (`mSv/h`, `CPM`, `KG`, `kPa`, `MHz`, `°C`), rotary codes (`STAT`, `INV`, `DATA`, `MAP`, `RADIO`), and clearance keys (`VFM04-*`) in crisp international notation paired with natural Simplified Chinese survival terminology.
3. **Zero Blurry Phosphor Text Bloom**: Do not apply CSS `text-shadow: 0 0 10px #42ff75` to paragraphs, tables, or Hanzi below `24px`. Glowing CRT aura belongs exclusively to `--ppb-tube-glow` panel halos and SVG oscilloscope vector traces.

---

## 4. Layout Rhythm, Rotary Bezel Grid & `390px` Mobile Safety

A wrist-mounted survival terminal prioritizes immediate visual triage: vital signs first, rotary mode selection along the top bezel, chunky segmented gauges aligned in clear columns, and zero accidental scrolling at compact mobile widths.

1. **Armored Terminal Shell (`max-w-[1160px]`)**: Every scene mounts `.ppb-root min-h-full w-full overflow-x-hidden` wrapping `mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-8 sm:py-8`.
2. **12-Column Asymmetric Field Layout**: Desktop breakpoints (`lg:grid-cols-12 gap-5`) pair 7- or 8-column diagnostic stages, inventory ledgers, and clearance forms alongside 5- or 4-column `<PpbGeigerGauge>` dials, `<PpbBioScanWireframe>` scanners, and live firmware previews. On narrow viewports, panels stack cleanly into single-column cards while preserving top-to-bottom priority.
3. **Hardware Bezel Radius Scale**:
   - Outer wrist bezel enclosures: `--ppb-radius-bezel` (`10px`)
   - Framed screen cards (`.ppb-panel`, `.ppb-panel-active`): `--ppb-radius-panel` (`6px`)
   - Rotary tabs, inputs, buttons, badges, and recessed chambers: `--ppb-radius-ctrl` (`4px`)
   - Individual segmented bar gauge cells: `--ppb-radius-seg` (`2px`)
   - Never inject pillowy `24px` consumer pills or translucent glass orbs into rugged field instrumentation.
4. **Corner Reticle Brackets**: `<PpbCrtFrame>` places crisp `8px × 8px` phosphor corner brackets at all four corners of active CRT panels, anchoring the viewport visually like an oscilloscope hood without clipping internal text or creating horizontal overflow.
5. **`390px` Mobile Zero-Overflow Checklist**:
   - Root container strictly enforces `min-h-full w-full overflow-x-hidden`.
   - Every flex and grid child sets `min-w-0` so long equipment identifiers, CLI diagnostic strings, and JSON keys wrap or scroll safely inside their own boxes.
   - Multi-column inventory tables (`examples/workspace.tsx`) wrap `<table className="w-full min-w-[540px] ...">` inside `<div className="overflow-x-auto">`.
   - Diagnostic CLI commands (`examples/landing.tsx`), live CRT logs (`examples/content-or-chat.tsx`), and JSON firmware manifests (`examples/auth-and-settings.tsx`) always mount inside `.ppb-chamber overflow-x-auto`.
   - `<PpbRotaryTabs>`, `<PpbTubeSwitcher>`, and action toolbars wrap cleanly via `flex-wrap gap-1.5` or `gap-2`.

---

## 5. Component Rules, 7-State Boundaries & Mechanical Motion

### Canonical Wrist-Terminal Primitives (`primitives.tsx`)

- `<PpbVaultMark>`: Clean-room SVG oscilloscope wrist-emblem adapting automatically across P31 Green, P3 Amber, CRT Dark, and Olive Field Manual Light via `--ppb-tube` and `--ppb-tube-soft`.
- `<PpbRotaryTabs>`: Signature wrist-computer top rail (`STAT / INV / DATA / MAP / RADIO`) implementing `role="tablist"`, `aria-selected`, bottom phosphor detent bar, and sharp `100ms` tactile state switching.
- `<PpbSegmentedBar>`: Chunky quantized LED/CRT segmented progress bar (`8`–`16` discrete `2px`-radius cells) supporting `tube`, `rad`, `amber`, and `danger` semantic fills plus accessible `role="progressbar"` attributes.
- `<PpbGeigerGauge>`: Circular ionizing radiation dosimeter dial translating `mSv/h` (`0.05`–`8.50`) into live needle deflection angle, CPM count (`mSv * 185`), and risk state (`SAFE` / `ELEVATED` / `CRITICAL`).
- `<PpbBioScanWireframe>`: Interactive 5-zone anatomical diagnostic SVG (Head / Torso / Left Arm / Right Arm / Legs) where each limb is clickable (`<button>` controls + SVG highlights) to inspect exact integrity percentages and apply field treatment.
- `<PpbTubeSwitcher>`: Live P31 Green (`528 nm`) ↔ P3 Amber (`590 nm`) phosphor tube filter toggle with `aria-pressed` semantics.
- `<PpbCrtFrame>`: Framed CRT screen container (`.ppb-panel` / `.ppb-panel-active`) with optional non-intrusive `.ppb-scanlines` overlay and subtle phosphor corner ticks.
- `<PpbButton>`, `<PpbBadge>`, `<PpbInput>`, `<PpbToggle>`, `<PpbIcon>`, `<PpbSpinner>`: Complete accessible control suite covering all 7 states cleanly.

### Strict 7-State Interactive Contract

| Control State        | Visual & Accessibility Implementation                                                                                                                                                                                             |
| :------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Default**          | Primary hardware buttons fill with `--ppb-tube-fill` + `--ppb-on-tube`; outlined triggers rest on `--ppb-bg-card` + `--ppb-border-strong`.                                                                                        |
| **Hover**            | Rapid `100ms` (`--ppb-dur-click`) detent response (`--ppb-ease-detent`) shifting primary fills to `--ppb-tube-hover` or illuminating ledger rows to `--ppb-bg-surface`.                                                           |
| **Focus-Visible**    | Unmistakable `2px` phosphor focus frame (`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ppb-tube)]`).                                                                                       |
| **Active / Pressed** | Crisp tactile key depression (`active:translate-y-px`) mirroring a stiff mechanical wrist bezel microswitch.                                                                                                                      |
| **Selected**         | Active rotary tabs and tube filter toggles invert to `--ppb-tube-fill` + `--ppb-on-tube`; active filter pills lift into `--ppb-tube-soft` + `--ppb-tube-text` + `--ppb-tube` rim; selected supply rows rest on `--ppb-bg-active`. |
| **Loading**          | `<PpbButton loading />` applies `disabled` + `aria-busy="true"` and renders a stepped 12-tick `<PpbSpinner>` (`.ppb-spinner-tick`) beside label text.                                                                             |
| **Disabled & Error** | Disabled controls step down cleanly to `opacity-45 cursor-not-allowed`; invalid `<PpbInput>` outlines in `--ppb-danger`, sets `aria-invalid="true"`, and renders `role="alert"` diagnostic copy in `--ppb-danger-text`.           |

### Mechanical Detent & Phosphor Motion Doctrine

- **Easing Curve**: `cubic-bezier(0.2, 0.85, 0.25, 1)` (`--ppb-ease-detent`) delivers crisp mechanical snap into position with zero elastic overshoot.
- **Prefixed Keyframes**:
  - `ppb-raster-sweep` (`--ppb-dur-scan: 6.4s`): ultra-subtle translucent phosphor scan beam gliding downward inside decorative screen backdrops.
  - `ppb-cursor-blink` (`--ppb-dur-pulse: 2.2s`): stepped 2-frame CRT terminal cursor & live status beacon blink.
  - `ppb-spinner-tick` (`0.9s`): discrete 12-step mechanical watch/oscilloscope spinner tick.
- **Reduced-Motion Compliance**: `@media (prefers-reduced-motion: reduce)` immediately collapses `.ppb-root`, `.ppb-transition`, and all three `ppb-*` keyframes to `0.01ms` and single iteration.

---

## 6. WCAG 2.1 AA Contrast Matrix & Dual-Polarity Verification

Both polarities — **P31 Green-Phosphor CRT Dark (`.dark`, default)** and **Daylight Field-Manual Olive Paper Light (`:root`)** — have been mathematically audited against WCAG 2.1 AA (`>= 4.5:1` for normal body, badge, and button text across EVERY surface tier, including worst-case active rows and alpha-composited soft badge washes):

| Pairing                                                                  | `.dark` P31 Green CRT Ratio                    | `:root` Olive Field Manual Ratio               | Status     |
| :----------------------------------------------------------------------- | :--------------------------------------------- | :--------------------------------------------- | :--------- |
| Primary Ink (`--ppb-ink`) on Canvas (`--ppb-bg`)                         | `#d6ffe0` on `#071409` → **17.45:1**           | `#102815` on `#eff4e7` → **14.37:1**           | Pass (AAA) |
| Primary Ink (`--ppb-ink`) on Active Row (`--ppb-bg-active`)              | `#d6ffe0` on `#1a381f` → **12.23:1**           | `#102815` on `#d6e3c5` → **11.96:1**           | Pass (AAA) |
| Secondary Ink (`--ppb-ink-sub`) on Active Row (`--ppb-bg-active`)        | `#9ef0b2` on `#1a381f` → **9.53:1**            | `#204026` on `#d6e3c5` → **8.71:1**            | Pass (AAA) |
| Muted Ink (`--ppb-ink-muted`) on Active Row (`--ppb-bg-active`)          | `#75d48d` on `#1a381f` → **6.89:1**            | `#36563b` on `#d6e3c5` → **6.18:1**            | Pass (AA+) |
| P31 Primary CTA (`--ppb-on-phosphor` on `--ppb-phosphor-fill`)           | `#071409` on `#42ff75` → **14.01:1**           | `#f9fcf5` on `#174d24` → **9.50:1**            | Pass (AAA) |
| P31 Hover CTA (`--ppb-on-phosphor` on `--ppb-phosphor-hover`)            | `#071409` on `#6bff93` → **14.84:1**           | `#f9fcf5` on `#113d1c` → **11.88:1**           | Pass (AAA) |
| P3 Amber CTA (`--ppb-on-amber` on `--ppb-amber-fill`)                    | `#071409` on `#ffb84d` → **10.97:1**           | `#f9fcf5` on `#7a4400` → **6.97:1**            | Pass (AA+) |
| P31 Soft Badge (`--ppb-phosphor-text` on `--ppb-phosphor-soft` / active) | `#42ff75` on `12%` over `#1a381f` → **7.32:1** | `#144720` on `10%` over `#d6e3c5` → **7.02:1** | Pass (AAA) |
| P3 Amber Soft Badge (`--ppb-amber-text` on `--ppb-amber-soft` / active)  | `#ffc461` on `12%` over `#1a381f` → **6.81:1** | `#6e3d00` on `9%` over `#d6e3c5` → **6.18:1**  | Pass (AA+) |
| Rad Advisory Badge (`--ppb-rad-text` on `--ppb-rad-soft` / active)       | `#ffe45e` on `12%` over `#1a381f` → **8.49:1** | `#5c4a00` on `10%` over `#d6e3c5` → **5.62:1** | Pass (AA+) |
| Trauma Alert Badge (`--ppb-danger-text` on `--ppb-danger-soft` / active) | `#ff8c82` on `12%` over `#1a381f` → **4.93:1** | `#911c1c` on `9%` over `#d6e3c5` → **5.74:1**  | Pass (AA)  |

### Polarity Separation Guarantee

- Dark CRT tube luminance (`#071409`, `L = 0.005`) vs. Daylight Olive Field-Manual luminance (`#eff4e7`, `L = 0.888`) provides a dramatic **`0.883` luminance separation**, ensuring effortless daylight outdoor reading without washing out the retro-survival aesthetic.
- Zero TSX scene files hardcode raw polarity hex literals (`#071409`, `#42ff75`, `#eff4e7`, `#174d24`); all surfaces, icons, SVG strokes, and segmented gauge cells bind strictly to `--ppb-*` tokens.

---

## 7. Anti-Slop Redlines & Phosphor CRT Authenticity Guardrails

Reject these seven visual traps that turn **Pip-Boy Phosphor CRT** into generic "Matrix hacker green" slop or unreadable retro gimmicks:

1. **NO Raw `#42ff75` Phosphor Ink on Light Olive Paper**: Bright P31 green drops to `~1.3:1` against `#eff4e7` and `#f9fcf5`. Always bind labels and active badges to `--ppb-phosphor-text` (`#144720` in light mode) and `--ppb-tube-text`.
2. **NO Heavy Scanline Fog or Chromatic Glitch Jitter**: Thick black 40%-opacity scanline bars, flickering text opacity, and CSS RGB chromatic aberration wreck legibility on small Hanzi and monospace numbers. Keep `.ppb-scanlines` whisper-thin (`--ppb-scanline-tint <= 0.045`) and keep all text completely rock-steady.
3. **NO Smooth Consumer Gradient Sliders for Survival Bars**: Replacing `<PpbSegmentedBar>` with sleek rounded iOS blue/green progress tracks erases the signature chunky hardware CRT wrist-terminal identity. Always render HP, AP, RAD, and carry-weight meters as discrete segmented cells (`--ppb-radius-seg: 2px`).
4. **NO Multi-Color Rainbow SaaS Badges**: This is a **monochrome phosphor instrument**. Never splatter purple, pink, sky-blue, and teal tags across the same panel; stick strictly to the active phosphor tube channel (`--ppb-tube-text`) plus reserved dosimeter yellow (`--ppb-rad-text`) and critical trauma red (`--ppb-danger-text`).
5. **NO Soft Pillowy `24px` Cards or Glassmorphism Blur**: Frosted blur cards and oversized `border-radius` pillows contradict armored mid-century wrist instrumentation. Hold firmly to `--ppb-radius-panel` (`6px`) and `--ppb-radius-ctrl` (`4px`).
6. **NO Unwrapped Supply Tables or Overflowing Telemetry Streams**: Every inventory table, diagnostic CLI string, and JSON firmware dump must stay inside `min-w-0` + `overflow-x-auto` so `390px` mobile screens never stretch horizontally.
7. **NO Unprefixed CSS Keyframes or Redundant `@import` Rules**: Keep every CSS custom property under `--ppb-*`, every helper class under `.ppb-*`, every animation under `ppb-*`, and load web fonts strictly via `brand.json` (`fontImportUrls`).
