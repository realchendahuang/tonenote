# DESIGN.md — Arwes Sci-Fi Frame (`arwes-scifi-frame`)

> Clean-room futuristic sci-fi wireframe movement inspired by **`arwes/arwes` (`MIT`)** and **`propjockey/augmented-ui` (`BSD-2-Clause`)** — engineered for bilingual (`zh` / `en`) orbital command decks, telemetry relay consoles, deep-space mission dossiers, and bridge clearance interfaces under **Helios Arwes Deck** (赫利俄斯星舰界面).

---

## 1. Philosophy & Visual Thesis: Illuminated Parametric SVG Chamfers & Dual-Channel Optics

Modern futuristic sci-fi UI rejects both curved mid-century LCARS pastel elbows (`lcars-starship`) and monochrome night-vision olive reticles (`tactical-hud`). **Arwes Sci-Fi Frame** builds every surface out of **exact 45-degree chamfered polygons, illuminated parametric SVG strokes with corner anchor nodes, and Electric Cyan × Solar Amber optical dualism**:

1. **Five Illuminated SVG Frame Geometries (`ArwFrame` — `octa`, `kranox`, `nefrex`, `lines`, `underline`)**: Every deck container pairs CSS `clip-path: polygon(...)` chamfer cuts (`.arw-clip-octa`, `.arw-clip-kranox`, `.arw-clip-underline`) with a razor-crisp overlay SVG border (`vectorEffect="non-scaling-stroke"`), double-weight corner wings, and glowing anchor squares. Soft consumer pills (`rounded-2xl`) are strictly forbidden.
2. **Electric Cyan (`--arw-cyan`) × Solar Amber (`--arw-amber`) × Bio-Emerald (`--arw-nominal`)**: Electric Cyan (`#26dafd`) anchors nominal navigation and vector instruments; Solar Amber (`#ffb833`) isolates priority overrides and security clearances; Bio-Emerald (`#2ee6a6`) signals verified links and steady orbits.
3. **Telemetry Coordinate Dot-Matrix, Scanlines & Orbital Radar (`ArwRadarDisplay`)**: The command deck rests over a `20px × 20px` coordinate dot-matrix (`--arw-grid-dot`) crossed by a subtle `4px` horizontal scanline texture (`--arw-scanline`), pairing smoothly with rotating SVG radar displays and sequenced Animator stagger reveals.
4. **Authentic Dual Polarity (Abyssal Void Dark Default × Orbital Daylight Blueprint Light)**: Default `.dark` renders deep cyan-black `#021114` / `#061c22` illuminated by `#26dafd` cyan and `#ffb833` amber. Light mode (`:root`) shifts to **Orbital Daylight Blueprint** (`#edf6f8` field, `#ffffff` chamfered drawings, `#00657a` cyan wireframe, `#8f5600` amber priority) with full WCAG 2.1 AA parity.

---

## 2. Color & Surface Hierarchy (Orbital Daylight Blueprint vs Abyssal Command Void)

Every surface, ink tier, wireframe border, and alert badge in `tokens.css` exceeds **>= 4.5:1 WCAG 2.1 AA contrast** across both polarities.

| Token (`tokens.css`)  | Light Mode (`:root` — Orbital Blueprint) | Dark Mode (`.dark` — Default Command Void) | Sci-Fi Deck & Telemetry Role                         |
| :-------------------- | :--------------------------------------- | :----------------------------------------- | :--------------------------------------------------- |
| `--arw-bg`            | `#edf6f8`                                | `#021114`                                  | Primary deck canvas with dot-matrix & scanline layer |
| `--arw-bg-surface`    | `#f5fafb`                                | `#061c22`                                  | Standard `ArwFrame` deck module interior             |
| `--arw-bg-elevated`   | `#ffffff`                                | `#092730`                                  | Priority inspection drawers, elevated cards, modals  |
| `--arw-bg-sunken`     | `#e1eff3`                                | `#03151a`                                  | Recessed inputs, radar chambers, meter tracks, logs  |
| `--arw-grid-dot`      | `rgba(0, 101, 122, 0.14)`                | `rgba(38, 218, 253, 0.16)`                 | 20px coordinate dot-matrix backdrop markers          |
| `--arw-scanline`      | `rgba(0, 101, 122, 0.04)`                | `rgba(38, 218, 253, 0.045)`                | Subtle 4px optical scanline depth texture            |
| `--arw-ink`           | `#072229`                                | `#e4fbff`                                  | Primary headings, active node IDs, critical values   |
| `--arw-ink-secondary` | `#1b434d`                                | `#a8e4f0`                                  | Body descriptions, briefing prose, table rows        |
| `--arw-ink-muted`     | `#375f69`                                | `#7bc0d1`                                  | Coordinate labels, timestamps, auxiliary specs       |
| `--arw-cyan`          | `#00657a`                                | `#26dafd`                                  | Primary SVG wireframe stroke & hover trigger fill    |
| `--arw-cyan-bright`   | `#00829b`                                | `#6ce9ff`                                  | Specular corner brackets & hover emphasis            |
| `--arw-cyan-text`     | `#005466`                                | `#5ee6ff`                                  | AA-calibrated cyan text, badges, active tabs         |
| `--arw-cyan-soft`     | `#d7eff5`                                | `#0a333e`                                  | Chamfer button rest fill & selected row highlight    |
| `--arw-cyan-glow`     | `rgba(0, 101, 122, 0.24)`                | `rgba(38, 218, 253, 0.34)`                 | Active cyan frame & button perimeter glow            |
| `--arw-on-cyan`       | `#ffffff`                                | `#021418`                                  | High-contrast ink on solid `--arw-cyan` buttons      |
| `--arw-amber`         | `#8f5600`                                | `#ffb833`                                  | Priority override frames, warning ticks, alert focus |
| `--arw-amber-text`    | `#7a4800`                                | `#ffc966`                                  | AA-calibrated amber labels & override statuses       |
| `--arw-amber-soft`    | `#faecd4`                                | `#2e2008`                                  | Priority badge surface & amber button rest well      |
| `--arw-amber-glow`    | `rgba(143, 86, 0, 0.24)`                 | `rgba(255, 184, 51, 0.32)`                 | Active amber override frame perimeter glow           |
| `--arw-on-amber`      | `#ffffff`                                | `#1c1202`                                  | High-contrast ink on solid `--arw-amber` controls    |
| `--arw-nominal`       | `#076e4b`                                | `#2ee6a6`                                  | Bio-Emerald nominal gauges & verified link beacons   |
| `--arw-nominal-text`  | `#055c3e`                                | `#6ef0c2`                                  | AA-calibrated nominal status copy & badges           |
| `--arw-nominal-soft`  | `#d7f3e8`                                | `#093026`                                  | Nominal status chip background                       |
| `--arw-alert`         | `#b51f3b`                                | `#ff5c77`                                  | Breach warnings & invalid cipher field borders       |
| `--arw-alert-text`    | `#96162e`                                | `#ff94a6`                                  | Accessible error alerts (`role="alert"`)             |
| `--arw-alert-soft`    | `#fce3e8`                                | `#361019`                                  | Critical alert callout panel wash                    |
| `--arw-border`        | `#00657a`                                | `#26dafd`                                  | Primary SVG polygonal wireframe stroke               |
| `--arw-border-subtle` | `#9ec5cf`                                | `#154e5e`                                  | Internal hairline dividers & table borders           |
| `--arw-border-accent` | `#8f5600`                                | `#ffb833`                                  | Secondary amber frame highlight stroke               |
| `--arw-focus`         | `#005466`                                | `#6ce9ff`                                  | High-visibility keyboard `focus-visible` ring        |

---

## 3. Typography & CJK Discipline

- **Faceted Display & UI Sans (`--arw-font-display`, `--arw-font-ui`)**: `"Titillium Web", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — squared humanist geometry echoes spacecraft HUD interfaces while keeping Simplified Chinese mission dossiers crisp and legible.
- **Telemetry & Vector Mono (`--arw-font-mono`)**: `"Share Tech Mono", "JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` with `tabular-nums` — formats orbital coordinates (`SEC-04 // 14.82°`), `ARW-*` ciphers, SNR dB readouts, and packet latency cleanly.

---

## 4. Component Primitives, 5 SVG Topologies & Motion Scale

### Canonical Primitives (`primitives.tsx`)

- **Core Exports**: `ArwDeckEmblem`, `ArwIcon`, `ArwFrame`, `ArwRadarDisplay`, `ArwButton`, `ArwInput`, `ArwBadge`, `ArwGauge`, `ArwTabs`, `ArwToggle`.
- **Five Illuminated SVG Frame Topologies (`ArwFrame`)**:
  - `octa`: All four corners clipped at 45° (`--arw-chamfer-md: 14px`) with dual anchor squares.
  - `kranox`: Heavy diagonal top-left & bottom-right `20px` aerospace wings (`--arw-chamfer-lg`) with double-weight brackets.
  - `nefrex`: Four-corner bracketed telemetry frame leaving flanks open for dense tables & inspectors.
  - `lines`: Horizontal top/bottom luminous energy rails with vertical tick endcaps.
  - `underline`: Illuminated bottom structural baseline with a 45° trailing diagonal fin (`.arw-clip-underline`).

### Sequenced Beam Motion Scale

| Token                | Value                          | Motion Role                                                          |
| :------------------- | :----------------------------- | :------------------------------------------------------------------- |
| `--arw-dur-snap`     | `120ms` with `--arw-ease-beam` | Chamfered button inversion, active tab lock, row hover illumination  |
| `--arw-dur-energize` | `240ms` with `--arw-ease-beam` | `ArwFrame` mount energize reveal (`arw-frame-energize`)              |
| `--arw-dur-pulse`    | `1800ms ease-in-out infinite`  | Active telemetry beacon & override border pulse (`arw-border-pulse`) |
| `--arw-dur-scan`     | `3600ms linear infinite`       | Sweeping telemetry beam inside active `ArwGauge` (`arw-scan-sweep`)  |

All continuous keyframes (`arw-frame-energize`, `arw-border-pulse`, `arw-scan-sweep`, `arw-radar-sweep`) halt gracefully under `@media (prefers-reduced-motion: reduce)`.

---

## 5. WCAG 2.1 AA Contrast & Dual-Polarity Verification

All foreground/background pairs surpass **>= 4.5:1 WCAG 2.1 AA** in both Abyssal Command Void (`.dark`, default) and Orbital Daylight Blueprint (`:root`):

- **Dark Mode (`.dark` — Abyssal Void)**:
  - `--arw-ink` (`#e4fbff`) on `--arw-bg` (`#021114`) = **`18.08:1`** (AAA); on `--arw-bg-surface` (`#061c22`) = **`15.96:1`** (AAA); on `--arw-bg-elevated` (`#092730`) = **`13.78:1`**.
  - `--arw-ink-muted` (`#7bc0d1`) on `--arw-bg` (`#021114`) = **`9.68:1`**; on `#092730` = **`7.38:1`**.
  - Solid buttons: `--arw-on-cyan` (`#021418`) on `--arw-cyan` (`#26dafd`) = **`11.88:1`**; `--arw-on-amber` (`#1c1202`) on `--arw-amber` (`#ffb833`) = **`10.67:1`**.
- **Light Mode (`:root` — Orbital Daylight Blueprint)**:
  - `--arw-ink` (`#072229`) on `--arw-bg` (`#edf6f8`) = **`14.87:1`** (AAA); on `--arw-bg-elevated` (`#ffffff`) = **`16.11:1`** (AAA).
  - `--arw-ink-muted` (`#375f69`) on `--arw-bg` (`#edf6f8`) = **`6.29:1`** (AA); on `#f5fafb` = **`6.58:1`**.
  - Solid buttons: `--arw-on-cyan` (`#ffffff`) on `--arw-cyan` (`#00657a`) = **`6.58:1`**; `--arw-on-amber` (`#ffffff`) on `--arw-amber` (`#8f5600`) = **`5.64:1`**.

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** use rounded consumer pills (`rounded-xl`, `rounded-full`) on containers or buttons — authentic Arwes UI lives strictly in **45-degree chamfered polygons** and illuminated parametric SVG frames.
2. **DO NOT** confuse Arwes Sci-Fi Frame with `lcars-starship` or `tactical-hud` — preserve the canonical **Electric Cyan `#26dafd` + Solar Amber `#ffb833` + Bio-Emerald `#2ee6a6`** optical triad.
3. **DO NOT** drown content in heavy neon box-shadow bloom or opaque scanlines that blur text; keep `.arw-root` scanlines at subtle `0.04–0.045` opacity.
4. **DO NOT** clip headings or controls against diagonal polygon cuts — preserve `>= 16px` interior padding and `min-w-0` on flex/grid children.
5. **DO NOT** hardcode raw dark-mode neon `#26dafd` or `#ffb833` text onto Light Blueprint backgrounds — always route text through `--arw-cyan-text`, `--arw-amber-text`, and `--arw-ink-*`.
6. **DO NOT** embed copyrighted sci-fi franchise marks or binary font files — build all scenes under **Helios Arwes Deck**.
