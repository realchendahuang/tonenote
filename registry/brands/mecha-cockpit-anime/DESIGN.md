# DESIGN.md — Mecha Cockpit Anime (`mecha-cockpit-anime`)

> Clean-room 1990s Japanese mecha tactical cockpit and supercomputer HUD visual movement honoring **classical cel-era mecha command bridges, JIS hazard warning signage, honeycomb containment walls, and dual-channel harmonic neural oscilloscopes** — engineered on stark cockpit black (`.dark` default: `#0c0b0a` / `#161412` / `#211d1a` armed with live-switchable Signal Amber `#ffb020` and Emergency Vermilion `#ff4d3d`), condensed heavy bilingual Japanese/Chinese/English telemetry banners (`<MchBanner>`), interactive hexagonal honeycomb status alerts (`<MchHexAlertGrid>`), synchronized dual-curve waveform monitors (`<MchWaveMonitor>`), and a daylight **Technical-Manual Paper Light Mode** (`:root`: `#f6f2ea` / `#fffdf9` inked in Deep Amber `#a34700` and Alert Vermilion `#b81d13`) inside the fictional **AIGIS-07 / 機甲統合管制室**（Tri-Core Consensus Supercomputer: `KAGURA-01` / `TSUKIMI-02` / `HIKARI-03`）platform.

---

## 1. Philosophy & Visual Thesis: 1990s Japanese Supercomputer & Mecha Cockpit Authority, Distinct from Western Tactical HUDs & Street Cyberpunk

During the golden era of 1990s Japanese mecha animation, graphic designers forged an unforgettable interface language out of necessity and graphic bravado: razor-stark obsidian black screens cut by blazing amber (`#ffb020`) and emergency vermilion (`#ff4d3d`) hexagonal barriers, diagonal industrial caution stripes, ultra-condensed uppercase Latin headers slammed directly against heavy high-contrast Mincho/Songti Kanji and Hanzi (`警戒` / `起動準備` / `同步率`), and dancing dual-sine oscilloscope traces tracking pilot neural harmonics.

**Mecha Cockpit Anime** distills that unmistakable 1990s technical-editorial cockpit language into an interactive, WCAG 2.1 AA verified bilingual system — sharply separated from every neighboring movement in `gaming-scifi`:

- **Distinct from Tactical HUD (`tactical-hud`) & Arwes Sci-Fi Frame (`arwes-scifi-frame`)**: Western fighter-jet and aerospace tactical HUDs favor cool slate-cyan gunmetal reticles, radar azimuth compasses, and uniform sans-serif instrumentation. **Mecha Cockpit Anime** is driven by **warm-stark graphic drama**: jet obsidian (`#0c0b0a`), high-voltage Signal Amber (`#ffb020`), Emergency Vermilion (`#ff4d3d`), JIS diagonal chevron hazard rails (`.mch-chevron-bar`), tessellated honeycomb barrier cells (`<MchHexAlertGrid>`), and the iconic pairing of condensed uppercase `Oswald` with high-weight `Noto Serif SC` editorial placards.
- **Distinct from Pip-Boy Phosphor CRT (`pipboy-phosphor-crt`) & Retro Terminal (`retro-terminal`)**: Monochrome phosphor wrist terminals rely on single-color green raster scanlines, round Geiger needles, and chunky block progress bars. **Mecha Cockpit Anime** runs clean vector-sharp `2px`/`4px` industrial frames, **tri-color semantic telemetry** (amber nominal, vermilion emergency, harmonic emerald sync, auxiliary cyan bus), dual-channel Lissajous/sine wave oscilloscopes, and three-node supercomputer consensus matrices.
- **Distinct from Cyberpunk 2077 (`cyberpunk-2077`) & Manga Pop (`manga-pop`)**: Cyberpunk trades in urban street grime, magenta neon, and glitch distortion; Manga Pop celebrates bright halftone comic panels and expressive speech bubbles. **Mecha Cockpit Anime** maintains **ice-cold institutional control-room discipline** — zero speech bubbles, zero comic halftones, zero chromatic glitch artifacts; tension comes purely from severe typographic compression, stark contrast, and geometric honeycomb precision.
- **Authentic Daylight Technical-Manual Paper Light Mode**: Switching out of the darkened command bridge into `:root` Light Mode transforms the HUD into a **printed Japanese mecha hangar maintenance manual** (`#f6f2ea` archival technical stock, `#fffdf9` calibration card, `#a34700` stamped deep amber, `#b81d13` vermilion caution ink) — honoring the printed engineering binders strapped inside hangar bays while sustaining `>= 5.15:1` AA legibility.

### Five Non-Negotiable AIGIS-07 Cockpit Laws

1. **Stark Warm-Obsidian Elevation (Never Cold Blue-Gray Dark)**: Dark mode (`.dark`, default) roots every module in warm carbon-black strata — `--mch-bg-deep` (`#060505`) for oscilloscope wells, `--mch-bg` (`#0c0b0a`) for the cockpit bridge canvas, `--mch-bg-card` (`#161412`) for framed HUD units, `--mch-bg-surface` (`#211d1a`) for consensus trays, and `--mch-bg-active` (`#2c2621`) for selected subsystem rows — so amber and vermilion signals burn with maximum graphic clarity.
2. **Live Condition Amber ↔ Condition Vermilion Tactical Switching**: Every cockpit view mounts `.mch-alert-amber` (Nominal Tactical Amber, default) or `.mch-alert-vermilion` (Emergency Condition Red) via `<MchAlertSwitcher>`, instantly pivoting active panel borders, primary triggers, warning banners, and honeycomb highlights while retaining verified WCAG 2.1 AA contrast.
3. **Condensed Multilingual Banner Grammar**: Major headers pair sharp uppercase Latin telemetry codes (`ALERT // SYNC`, `KAGURA-01`) in condensed `Oswald` alongside bold `Noto Serif SC` Kanji/Hanzi (`機甲統合管制` / `警戒態勢` / `神経同期`) flanked by subtle `.mch-chevron-bar` diagonal hazard trim.
4. **Honeycomb Barrier Geometry & Dual-Curve Oscilloscopes**: Structural containment and shield integrity always appear as tessellated hexagons (`<MchHexAlertGrid>`), while neural link health renders as live dual-channel harmonic waveforms (`<MchWaveMonitor>`) rather than generic donut charts.
5. **Zero-Drift Tabular Telemetry**: Synchronization percentages (`94.6%`), phase offsets (`+1.8 deg`), reactor outputs (`418.4 MW`), and tri-core vote codes (`APPROVE` / `HOLD` / `DENY`) lock rigidly onto `--mch-font-mono` (`tabular-nums`) so scrubbing controls never jitter adjacent columns.

---

## 2. Color & Surface Hierarchy: Cockpit Void Black (`.dark`) & Daylight Technical-Manual Light (`:root`)

All tokens live strictly under the `--mch-*` namespace in `tokens.css`, declaring explicit `color-scheme: light;` on `:root` and `color-scheme: dark;` on `.dark` (default). Every surface, ink, CTA fill, hover state, and alpha-composited warning badge has been mathematically verified across all five elevation steps (`--mch-bg-deep`, `--mch-bg`, `--mch-bg-card`, `--mch-bg-surface`, and `--mch-bg-active`).

| Token (`tokens.css`)    | `.dark` Cockpit Void Black (Default)    | `:root` Technical-Manual Light           | Cockpit & Supercomputer Role                                          |
| :---------------------- | :-------------------------------------- | :--------------------------------------- | :-------------------------------------------------------------------- |
| `--mch-bg`              | `#0c0b0a` (Cockpit Void Black)          | `#f6f2ea` (Archival Technical Paper)     | Root bridge viewport backdrop (`.mch-root`)                           |
| `--mch-bg-deep`         | `#060505` (Recessed Scope Chamber)      | `#eae3d5` (Pressed Binder Well)          | Oscilloscope cavity, inputs & tactical log wells (`.mch-chamber`)     |
| `--mch-bg-card`         | `#161412` (Armored HUD Panel)           | `#fffdf9` (Calibration Sheet Card)       | Primary framed command module (`.mch-panel`)                          |
| `--mch-bg-surface`      | `#211d1a` (Consensus Sub-Deck)          | `#eee7da` (Manual Spec Deck)             | Tab rails, metric blocks & switch tracks (`.mch-deck`)                |
| `--mch-bg-active`       | `#2c2621` (Selected Subsystem Row)      | `#e3d9c8` (Highlighted Spec Row)         | Selected table entry & active honeycomb telemetry cell                |
| `--mch-ink`             | `#faf3e6` (Warm Cockpit Phosphor White) | `#171411` (Carbon Blueprint Ink)         | Primary condensed banners, metrics & active headings                  |
| `--mch-ink-sub`         | `#ded0bc` (Archival Warm Gray)          | `#362f28` (Manual Body Ink)              | Technical briefing copy & table body cells                            |
| `--mch-ink-muted`       | `#bfb09b` (AA Telemetry Scale Gray)     | `#52483f` (AA Technical Caption Ink)     | Graticule coordinates, axis labels & helpers (`>= 6.33:1`)            |
| `--mch-border`          | `#3d332a` (Cockpit Frame Seam)          | `#cbbda6` (Technical Rule Line)          | Standard HUD frames & ledger grid dividers                            |
| `--mch-border-strong`   | `#6b5847` (Reinforced Bulkhead Rim)     | `#80705c` (Heavy Spec Border)            | Inputs, outlined triggers & active bracket rails                      |
| `--mch-border-faint`    | `#29221d` (Subtle Grid Hairline)        | `#dfd5c4` (Fine Spec Rule)               | Internal table rows & metric strip dividers                           |
| `--mch-amber`           | `#ffb020` (Signal Tactical Amber)       | `#a34700` (Manual Deep Amber)            | Primary amber border, focus ring, hex stroke & primary fill           |
| `--mch-amber-text`      | `#ffb833` (AA Signal Amber Ink)         | `#7d3600` (AA Deep Ochre Amber Ink)      | Readable amber status tags, banners & labels (`>= 5.83:1`)            |
| `--mch-amber-fill`      | `#ffb020` (w/ `#0c0b0a` ink)            | `#a34700` (w/ `#fffdf9` ink)             | Primary amber trigger fill paired with `--mch-on-amber`               |
| `--mch-amber-hover`     | `#ffc44d` (High-Beam Amber Hover)       | `#853900` (Deepened Amber Hover)         | Interactive hover fill for amber CTAs (`>= 7.51:1`)                   |
| `--mch-on-amber`        | `#0c0b0a` (Cockpit Void Black)          | `#fffdf9` (Calibration Sheet White)      | Guaranteed AA/AAA ink atop `--mch-amber-fill`                         |
| `--mch-amber-soft`      | `rgba(255, 176, 32, 0.13)`              | `rgba(163, 71, 0, 0.09)`                 | Translucent amber warning cell & badge interior tint                  |
| `--mch-amber-halo`      | `0 0 24px -6px rgba(255,176,32,0.36)`   | `0 10px 24px -16px rgba(163,71,0,0.3)`   | Bounded perimeter glow on active Condition Amber HUD panels           |
| `--mch-vermilion`       | `#ff4d3d` (Emergency Vermilion)         | `#b81d13` (Manual Alert Vermilion)       | Emergency condition border, warning hexagon & critical CTA fill       |
| `--mch-vermilion-text`  | `#ff867a` (AA Vermilion Coral Text)     | `#9c170f` (AA Crimson Alert Ink)         | Accessible `role="alert"` errors & Condition Red badges (`>= 5.15:1`) |
| `--mch-vermilion-fill`  | `#ff4d3d` (w/ `#0c0b0a` ink)            | `#b81d13` (w/ `#fffdf9` ink)             | Emergency action fill paired with `--mch-on-vermilion`                |
| `--mch-vermilion-hover` | `#ff6e61` (Bright Vermilion Hover)      | `#94160e` (Deepened Crimson Hover)       | Hover state for emergency triggers (`>= 7.45:1`)                      |
| `--mch-on-vermilion`    | `#0c0b0a` (Cockpit Void Black)          | `#fffdf9` (Calibration Sheet White)      | Guaranteed high-contrast foreground on `--mch-vermilion-fill`         |
| `--mch-vermilion-soft`  | `rgba(255, 77, 61, 0.13)`               | `rgba(184, 29, 19, 0.09)`                | Translucent emergency alert badge & hex wash                          |
| `--mch-vermilion-halo`  | `0 0 24px -6px rgba(255,77,61,0.42)`    | `0 10px 24px -16px rgba(184,29,19,0.34)` | Bounded emergency glow when Condition Red is engaged                  |
| `--mch-sync`            | `#3de89a` (Harmonic Lock Emerald)       | `#106642` (Manual Verified Green)        | Neural phase-lock curve & approved consensus stroke                   |
| `--mch-sync-text`       | `#54f0a8` (AA Sync Emerald Ink)         | `#0d5939` (AA Deep Emerald Ink)          | Verified lock badges & consensus approve labels (`>= 5.80:1`)         |
| `--mch-cyan`            | `#4ad8fa` (Auxiliary Bus Cyan)          | `#0e5e7d` (Manual Blueprint Teal)        | Secondary harmonic channel curve & diagnostic trace stroke            |
| `--mch-cyan-text`       | `#6de4ff` (AA Aux Cyan Ink)             | `#0c526e` (AA Deep Blueprint Ink)        | Secondary telemetry labels & auxiliary bus badges (`>= 6.18:1`)       |
| `--mch-accent`          | `var(--mch-amber-fill)`                 | `var(--mch-amber-fill)`                  | Canonical primary accent export bridge (`--mch-on-accent`)            |
| `--mch-alert`           | `var(--mch-amber)`                      | `var(--mch-amber)`                       | Live-switchable condition stroke & focus ring (Amber or Vermilion)    |
| `--mch-alert-text`      | `var(--mch-amber-text)`                 | `var(--mch-amber-text)`                  | Live-switchable AA condition label ink                                |
| `--mch-alert-fill`      | `var(--mch-amber-fill)`                 | `var(--mch-amber-fill)`                  | Live-switchable primary CTA fill (`--mch-on-alert`)                   |
| `--mch-hex-stroke`      | `rgba(255, 176, 32, 0.26)`              | `rgba(163, 71, 0, 0.24)`                 | Decorative background honeycomb containment outline                   |
| `--mch-chevron-stripe`  | `-45deg` amber diagonal stripes (`24%`) | `-45deg` deep amber stripes (`22%`)      | JIS tactical caution rail texture (`.mch-chevron-bar`)                |

### Surface Layering & Warning Restraint Rules

- **Strict Four-Tier Cockpit Depth**: Place `.mch-panel` (`--mch-bg-card`) atop `.mch-root` (`--mch-bg`). Seat consensus vote badges and quick KPI strips on `.mch-deck` (`--mch-bg-surface`). Sink waveform scopes, inputs, and JSON cockpit logs into `.mch-chamber` (`--mch-bg-deep`) so illuminated amber/cyan curves read cleanly against deep black or pressed parchment.
- **Controlled Hazard Framing**: Use `.mch-chevron-bar` strictly as narrow `6px`–`8px` top/bottom structural trims on hero command banners and emergency frames — never behind paragraphs, buttons, or data tables.
- **Stroke vs. Ink Separation**: Always render readable warning copy via `--mch-amber-text`, `--mch-vermilion-text`, `--mch-sync-text`, `--mch-cyan-text`, or `--mch-alert-text`. Reserve `--mch-amber` (`#ffb020` dark / `#a34700` light) and `--mch-vermilion` (`#ff4d3d` dark / `#b81d13` light) for solid button fills (paired with `--mch-on-*`), SVG hexagon outlines, and oscilloscope traces.

---

## 3. Typography & CJK Discipline: Oswald Condensed × Noto Serif SC Editorial Authority × IBM Plex Sans × JetBrains Mono

The unmistakable soul of 1990s mecha HUD graphic design is typographic tension: tall, compressed Latin uppercase banners colliding directly with high-contrast heavy Songti/Mincho kanji & Hanzi, anchored below by crisp technical sans and monospace telemetry. All fonts load via `brand.json` (`fontImportUrls`) with explicit CJK fallbacks (`"Noto Serif SC", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB"`):

- **Condensed Tactical Display (`--mch-font-display`)**: `"Oswald", "Noto Serif SC", "PingFang SC", "Noto Sans SC", sans-serif` (`.mch-display`). High-aspect-ratio uppercase Latin impact paired with bold serif CJK strokes echoes iconic mecha title cards and bridge bulkhead displays.
- **Heavy Editorial Kanji / Hanzi (`--mch-font-serif`)**: `"Noto Serif SC", "PingFang SC", "Hiragino Sans GB", serif` (`.mch-serif`). Used specifically for bilingual command banner proclamations (`警戒態勢`, `起動準備`, `三重演算合議`) where sharp serif terminals project institutional gravity.
- **Technical Manual UI Sans (`--mch-font-ui`)**: `"IBM Plex Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`. Keeps subsystem notes, form labels, and toggle summaries clean and fatigue-free.
- **Avionics & Waveform Monospace (`--mch-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` (`.mch-mono`, `font-variant-numeric: tabular-nums`). Locks neural sync percentages (`94.6%`), phase angles (`+2.4°`), reactor megawatts (`418.4 MW`), and plug keys (`AGS07-*`) into exact grid columns.

| Typographic Role              | Font Variable        | Size / Leading              | Weight    | Bilingual CJK & Cockpit HUD Guidance                                             |
| :---------------------------- | :------------------- | :-------------------------- | :-------- | :------------------------------------------------------------------------------- |
| **Bridge Warning H1**         | `--mch-font-display` | `26px–36px` / `1.10`        | `700`     | Condensed uppercase Latin (`0.03em`) paired beside bold Hanzi/Kanji without gap  |
| **Multilingual Banner Stamp** | `--mch-font-serif`   | `15px–20px` / `1.2`         | `700–900` | High-authority CJK warning titles (`警戒`, `神経同期`, `合議承認`)               |
| **Module Header H2**          | `--mch-font-display` | `17px–22px` / `1.22`        | `700`     | Crowned by `--mch-font-mono` unit code (`AIGIS-07 // SECTOR B`)                  |
| **Technical Briefing Prose**  | `--mch-font-ui`      | `13px–14.5px` / `1.62–1.68` | `400–500` | Cap line length around `56ch`; enforce `min-w-0` on every flex/grid container    |
| **Harmonic & Consensus Data** | `--mch-font-mono`    | `12px–20px` / `1.3`         | `600–700` | Strict `tabular-nums`; zero text blur or neon bloom on numeric columns           |
| **Command Stream / JSON**     | `--mch-font-mono`    | `11.5px–12px` / `1.65`      | `400–500` | Always mount inside `.mch-chamber overflow-x-auto` to prevent horizontal stretch |
| **Condition Status Badges**   | `--mch-font-mono`    | `11px` / `1.2`              | `700`     | Razor-crisp `2px` radius (`--mch-radius-ctrl`), uppercase codes or short Hanzi   |

### Multilingual Cockpit Banner & CJK Guardrails

1. **Zero Over-Spaced Hanzi**: Apply `tracking-[0.12em]`–`tracking-[0.16em]` strictly to uppercase Latin telemetry labels (`CONDITION AMBER`, `TRI-CORE CONSENSUS`, `HARMONIC SCOPE`). Keep Chinese/Japanese proclamations at tight natural tracking so heavy `Noto Serif SC` characters feel dense and monumental like authentic 1990s anime placards.
2. **Authentic Engineering Units**: Keep SI and avionics units (`MW`, `Hz`, `deg`, `ms`, `%`), supercomputer node identifiers (`KAGURA-01`, `TSUKIMI-02`, `HIKARI-03`), and clearance prefixes (`AGS07-*`) in strict uppercase international notation.
3. **Zero Decorative Diagonal Stripes Behind Copy**: Never float small body text directly on top of `.mch-chevron-bar` stripes; reserve stripes strictly as solid `6px` framing borders above or below clean opaque banner surfaces.

---

## 4. Layout Rhythm, Honeycomb Matrix Grid & `390px` Mobile Safety

A mecha command bridge presents dense tactical data without chaos by locking every unit inside crisp modular compartments, anchoring eye flow with one bold multilingual banner, and collapsing gracefully down to `390px` handheld displays.

1. **Command Bridge Container (`max-w-[1160px]`)**: Every scene renders `.mch-root min-h-full w-full overflow-x-hidden` wrapping `mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-8 sm:py-8`.
2. **12-Column Tactical Deck Split**: Desktop breakpoints (`lg:grid-cols-12 gap-5`) pair 7-column or 8-column banner heroes, subsystem consensus tables, and waveform controls alongside 5-column or 4-column `<MchWaveMonitor>` scopes, `<MchHexAlertGrid>` honeycomb shields, and live JSON cockpit manifests.
3. **Sharp Avionics Geometry Scale**:
   - Framed HUD panels (`.mch-panel`, `.mch-panel-active`): `--mch-radius-panel` (`4px`)
   - Controls, buttons, inputs, tabs, badges, and recessed chambers: `--mch-radius-ctrl` (`2px`)
   - Never inject rounded `18px+` soft lifestyle bubbles or pastel glass cards into an armored mecha cockpit.
4. **Hazard Header Trim**: `<MchFrame hazard>` mounts a crisp `6px` `.mch-chevron-bar` warning bar along its upper rim plus `2px` top-left/bottom-right corner L-brackets in `--mch-alert`, delivering unmistakable anime command-room geometry without hurting text readability.
5. **`390px` Mobile Zero-Overflow Checklist**:
   - Every root wrapper enforces `min-h-full w-full overflow-x-hidden`.
   - Every grid and flex item uses `min-w-0` so long subsystem identifiers, multilingual banners, and command lines wrap cleanly.
   - Multi-column subsystem tables (`examples/workspace.tsx`) place `<table className="w-full min-w-[540px] ...">` inside `<div className="overflow-x-auto">`.
   - Launch CLI commands (`examples/landing.tsx`), live tactical command logs (`examples/content-or-chat.tsx`), and JSON cockpit manifests (`examples/auth-and-settings.tsx`) always scroll safely inside `.mch-chamber overflow-x-auto`.
   - `<MchAlertSwitcher>`, `<MchTabs>`, and preset control groups use `flex-wrap gap-1.5` or `gap-2`.

---

## 5. Component Rules, 7-State Boundaries & Avionics Snap Motion

### Canonical Mecha HUD Primitives (`primitives.tsx`)

- `<MchHexEmblem>`: Clean-room SVG interlocking hexagonal tri-core emblem dynamically tinted by `--mch-alert`, `--mch-alert-soft`, and `--mch-vermilion`.
- `<MchBanner>`: Signature condensed bilingual Japanese/Chinese/English cockpit telemetry strip pairing heavy `Noto Serif SC` proclamations with compressed `Oswald` warning codes and live condition badges.
- `<MchHexAlertGrid>`: Interactive 7-cell honeycomb containment barrier matrix rendered as crisp clickable SVG hexagons + accessible keyboard buttons displaying individual shield sector status (`NOMINAL` / `STRAIN` / `BREACH`).
- `<MchWaveMonitor>`: Live dual-channel harmonic neural oscilloscope SVG plotting Pilot Alpha (`--mch-alert`) and Core Reference (`--mch-cyan`) sine waveforms across a calibrated graticule, dynamically computing harmonic lock percentage from `syncGain` and `phaseOffset`.
- `<MchAlertSwitcher>`: Live Condition Amber ↔ Condition Red/Vermilion tactical state switcher with explicit `aria-pressed` semantics.
- `<MchFrame>`: Armored HUD panel (`.mch-panel` / `.mch-panel-active`) with optional top `.mch-chevron-bar` hazard strip and corner registration brackets.
- `<MchButton>`, `<MchBadge>`, `<MchInput>`, `<MchToggle>`, `<MchTabs>`, `<MchIcon>`, `<MchSpinner>`: Full 7-state accessible control library.

### Strict 7-State Interactive Contract

| Control State        | Visual & Accessibility Implementation                                                                                                                                                                                            |
| :------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Default**          | Primary tactical triggers fill with `--mch-alert-fill` + `--mch-on-alert`; outlined triggers sit on `--mch-bg-card` + `--mch-border-strong`.                                                                                     |
| **Hover**            | Decisive `90ms` (`--mch-dur-snap`) avionics latch (`--mch-ease-snap`) lifting primary fills to `--mch-alert-hover` or highlighting ledger rows to `--mch-bg-surface`.                                                            |
| **Focus-Visible**    | High-contrast `2px` solid tactical outline (`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mch-alert)]`).                                                                                  |
| **Active / Pressed** | Immediate micro-step latch (`active:translate-y-px`) mimicking armored cockpit toggle guards.                                                                                                                                    |
| **Selected**         | Active tabs and condition switchers invert to `--mch-alert-fill` + `--mch-on-alert`; active filter pills hold `--mch-alert-soft` + `--mch-alert-text` + `--mch-alert` border; selected subsystem rows lift to `--mch-bg-active`. |
| **Loading**          | `<MchButton loading />` applies `disabled` + `aria-busy="true"` and renders `<MchSpinner>` (`.mch-spinner-rot`) inline beside action text.                                                                                       |
| **Disabled & Error** | Disabled controls drop cleanly to `opacity-45 cursor-not-allowed`; invalid `<MchInput>` borders in `--mch-vermilion`, sets `aria-invalid="true"`, and displays `role="alert"` diagnostic copy in `--mch-vermilion-text`.         |

### Avionics Snap & Harmonic Motion Doctrine

- **Easing Curve**: `cubic-bezier(0.16, 1, 0.3, 1)` (`--mch-ease-snap`) snaps panels and switches into locked alignment with zero squishy rebound.
- **Prefixed Keyframes**:
  - `mch-beacon-flash` (`--mch-dur-beacon: 1.8s`): disciplined warning indicator beacon pulse for live condition dots.
  - `mch-wave-drift` (`--mch-dur-wave: 4.6s`): smooth dashed harmonic phase trace travel along oscilloscope reference curves.
  - `mch-spinner-rot` (`0.85s`): brisk linear orbital spinner for consensus verification checks.
- **Reduced-Motion Compliance**: `@media (prefers-reduced-motion: reduce)` immediately pins `.mch-root`, `.mch-transition`, and all three `mch-*` keyframes to `0.01ms` and single iteration.

---

## 6. WCAG 2.1 AA Contrast Matrix & Dual-Polarity Verification

Both polarities — **Cockpit Void Black Dark (`.dark`, default)** and **Daylight Technical-Manual Paper Light (`:root`)** — have been mathematically audited against WCAG 2.1 AA (`>= 4.5:1` for normal body, badge, and CTA text across EVERY surface tier, including worst-case active rows and alpha-composited soft washes):

| Pairing                                                                          | `.dark` Cockpit Void Black Ratio               | `:root` Technical-Manual Light Ratio          | Status     |
| :------------------------------------------------------------------------------- | :--------------------------------------------- | :-------------------------------------------- | :--------- |
| Primary Ink (`--mch-ink`) on Canvas (`--mch-bg`)                                 | `#faf3e6` on `#0c0b0a` → **17.91:1**           | `#171411` on `#f6f2ea` → **16.43:1**          | Pass (AAA) |
| Primary Ink (`--mch-ink`) on Active Row (`--mch-bg-active`)                      | `#faf3e6` on `#2c2621` → **13.09:1**           | `#171411` on `#e3d9c8` → **13.18:1**          | Pass (AAA) |
| Secondary Ink (`--mch-ink-sub`) on Active Row (`--mch-bg-active`)                | `#ded0bc` on `#2c2621` → **9.61:1**            | `#362f28` on `#e3d9c8` → **9.34:1**           | Pass (AAA) |
| Muted Ink (`--mch-ink-muted`) on Active Row (`--mch-bg-active`)                  | `#bfb09b` on `#2c2621` → **6.72:1**            | `#52483f` on `#e3d9c8` → **6.33:1**           | Pass (AA+) |
| Signal Amber CTA (`--mch-on-amber` on `--mch-amber-fill`)                        | `#0c0b0a` on `#ffb020` → **10.77:1**           | `#fffdf9` on `#a34700` → **5.98:1**           | Pass (AA+) |
| Signal Amber Hover CTA (`--mch-on-amber` on `--mch-amber-hover`)                 | `#0c0b0a` on `#ffc44d` → **12.56:1**           | `#fffdf9` on `#853900` → **7.51:1**           | Pass (AAA) |
| Emergency Vermilion CTA (`--mch-on-vermilion` on `--mch-vermilion-fill`)         | `#0c0b0a` on `#ff4d3d` → **5.98:1**            | `#fffdf9` on `#b81d13` → **6.41:1**           | Pass (AA+) |
| Amber Soft Badge (`--mch-amber-text` on `--mch-amber-soft` / active)             | `#ffb833` on `13%` over `#2c2621` → **6.82:1** | `#7d3600` on `9%` over `#e3d9c8` → **5.83:1** | Pass (AA+) |
| Vermilion Soft Badge (`--mch-vermilion-text` on `--mch-vermilion-soft` / active) | `#ff867a` on `13%` over `#2c2621` → **5.45:1** | `#9c170f` on `9%` over `#e3d9c8` → **5.15:1** | Pass (AA+) |
| Sync Emerald Soft Badge (`--mch-sync-text` on `--mch-sync-soft` / active)        | `#54f0a8` on `11%` over `#2c2621` → **8.70:1** | `#0d5939` on `9%` over `#e3d9c8` → **5.80:1** | Pass (AA+) |
| Auxiliary Cyan Soft Badge (`--mch-cyan-text` on `--mch-cyan-soft` / active)      | `#6de4ff` on `11%` over `#2c2621` → **8.88:1** | `#0c526e` on `9%` over `#e3d9c8` → **6.18:1** | Pass (AA+) |

### Polarity Separation Guarantee

- Dark cockpit luminance (`#0c0b0a`, `L = 0.004`) vs. Daylight technical-manual luminance (`#f6f2ea`, `L = 0.891`) establishes a crisp **`0.887` luminance separation**, ensuring unambiguous shift between subterranean command bridge and sunlit hangar documentation.
- Zero TSX scene files hardcode polarity hex literals (`#0c0b0a`, `#f6f2ea`, `#ffb020`, `#ff4d3d`); every SVG curve, hexagon fill, and banner binds exclusively to `--mch-*` tokens.

---

## 7. Anti-Slop Redlines & Mecha Cockpit Authenticity Guardrails

Reject these seven pitfalls that degrade **Mecha Cockpit Anime** into generic dark dashboard templates or unreadable anime parody:

1. **NO Raw `#ffb020` Amber Text on Daylight `#f6f2ea` Manual Paper**: Bright cockpit amber drops below `1.9:1` on warm paper. Always render readable text and soft badges through `--mch-amber-text` (`#7d3600` in light mode) and `--mch-vermilion-text` (`#9c170f` in light mode).
2. **NO Flashing Full-Screen Red Sirens or Seizure Strobes**: Real tactical dashboards maintain constant readability under crisis. Keep Condition Red strictly bounded to panel edges (`--mch-vermilion`), quiet `1.8s` indicator dots (`.mch-beacon-flash`), and high-contrast solid banners — never strobe full backgrounds.
3. **NO Generic Soft Blue-Purple SaaS Gradients or Rounded `20px` Cards**: Soft indigo glass blobs obliterate 1990s cel-era mecha tension. Stick strictly to sharp `4px` panels (`--mch-radius-panel`), `2px` controls (`--mch-radius-ctrl`), warm obsidian black (`#0c0b0a`), amber (`#ffb020`), and vermilion (`#ff4d3d`).
4. **NO Hazard Chevron Stripes Behind Paragraphs or Table Rows**: Diagonal stripes (`.mch-chevron-bar`) belong solely on narrow `6px`–`8px` structural trim edges, never as noisy wallpaper behind copy or numeric metrics.
5. **NO Soft Donut Charts in Place of Waveforms & Honeycombs**: Neural synchronization belongs on a calibrated dual-curve oscilloscope (`<MchWaveMonitor>`), and shield containment belongs on hexagonal tessellation (`<MchHexAlertGrid>`).
6. **NO Unwrapped Consensus Tables or Horizontal Viewport Overflow**: Always wrap subsystem ledgers, launch CLI strings, and JSON cockpit configs in `min-w-0` + `overflow-x-auto` so `390px` mobile layouts never clip.
7. **NO Unprefixed CSS Keyframes or Redundant `@import` Rules**: Keep every custom property under `--mch-*`, every utility class under `.mch-*`, every animation under `mch-*`, and declare all Google Fonts solely inside `brand.json` (`fontImportUrls`).
