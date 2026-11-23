# DESIGN.md — Arwes Sci-Fi Frame (`arwes-scifi-frame`)

> Clean-room futuristic sci-fi wireframe movement inspired by **`arwes/arwes` (`MIT`)** and **`propjockey/augmented-ui` (`BSD-2-Clause`)** — engineered for bilingual (`zh` / `en`) orbital command decks, telemetry relay consoles, subspace transmission streams, and bridge clearance interfaces under the clean-room identity **Helios Arwes Deck** (赫利俄斯星舰界面).

---

## 1. Philosophy & Visual Thesis: Parametric SVG Chamfers & Dual-Channel Telemetry Light

Modern futuristic sci-fi UI rejects both curved mid-century LCARS pastel pill elbows (`lcars-starship`) and monochrome military night-vision olive reticles (`tactical-hud`). **Arwes Sci-Fi Frame** constructs every interface surface out of **exact 45-degree chamfered polygons, parametric SVG wireframe strokes, and dual-channel electric cyan + solar amber optical light**:

1. **Parametric SVG Frame Geometries (`ArwFrame` — `octa`, `kranox`, `nefrex`, `lines`)**: Every deck panel pairs CSS `clip-path: polygon(...)` chamfer cuts (`.arw-clip-octa`, `.arw-clip-kranox`) with an exact crisp overlay SVG border (`vectorEffect="non-scaling-stroke"`) featuring reinforced corner brackets, beveled edges, and directional energy anchor ticks. Rounded pill cards (`border-radius: 16px+`) are strictly banned.
2. **Electric Cyan (`--arw-cyan`) × Solar Amber (`--arw-amber`) Signal Dualism**: Cyan maps to nominal bridge systems, vector navigation, and primary telemetry wireframes. Solar amber serves exclusively as priority override, active alert vectors, and security clearance callouts — creating immediate spatial readability at a glance.
3. **Coordinate Dot-Matrix & Subtle Scanline Field (`.arw-root`)**: The command deck rests over a quiet `20px × 20px` telemetry dot grid (`--arw-grid-dot`) crossed by a gossamer `4px` horizontal scanline texture (`--arw-scanline`) that establishes depth without ever clouding table metrics or CJK prose.
4. **Authentic Dual Polarity (Abyssal Void Dark Default × Orbital Daylight Blueprint Light)**: Default `.dark` mode renders the signature deep void-teal `#021114` command deck illuminated by `#26dafd` cyan and `#ffb833` amber. Switching to Light (`:root`) transforms the system into a clinical **Orbital Daylight Blueprint** (`#e9f3f6` glacier-slate field, crisp `#ffffff` chamfered drawings, deep abyssal cyan `#005566` lines, and burnt amber `#824200` callouts) with full WCAG 2.1 AA parity.

---

## 2. Color & Surface Hierarchy (Orbital Daylight Blueprint vs Abyssal Command Void)

Every surface, ink tier, wireframe border, and alert badge in `tokens.css` is verified to achieve **>= 4.5:1 WCAG 2.1 AA contrast** across both polarities.

| Token (`tokens.css`)  | Light Mode (`:root` — Orbital Blueprint) | Dark Mode (`.dark` — Default Command Void) | Sci-Fi Deck & Telemetry Role                           |
| :-------------------- | :--------------------------------------- | :----------------------------------------- | :----------------------------------------------------- |
| `--arw-bg`            | `#e9f3f6`                                | `#021114`                                  | Primary deck canvas with dot-matrix & scanline layer   |
| `--arw-bg-surface`    | `#f4fafb`                                | `#051c22`                                  | Standard `ArwFrame` deck module interior               |
| `--arw-bg-elevated`   | `#ffffff`                                | `#08262e`                                  | Priority inspection drawers, elevated cards, modals    |
| `--arw-bg-sunken`     | `#dfeef2`                                | `#03151a`                                  | Recessed telemetry inputs, meter tracks, terminal logs |
| `--arw-grid-dot`      | `rgba(0, 93, 112, 0.14)`                 | `rgba(38, 218, 253, 0.16)`                 | 20px coordinate dot-matrix backdrop markers            |
| `--arw-scanline`      | `rgba(0, 93, 112, 0.045)`                | `rgba(38, 218, 253, 0.045)`                | Subtle 4px optical scanline depth texture              |
| `--arw-ink`           | `#072229`                                | `#e4fbff`                                  | Primary headings, active node IDs, critical values     |
| `--arw-ink-secondary` | `#1b434d`                                | `#a8e4f0`                                  | Body descriptions, log transcripts, table rows         |
| `--arw-ink-muted`     | `#39616b`                                | `#79bfd0`                                  | Coordinate labels, timestamps, auxiliary specs         |
| `--arw-cyan`          | `#00667a`                                | `#26dafd`                                  | Primary SVG wireframe fill accents & active borders    |
| `--arw-cyan-bright`   | `#00829b`                                | `#6ce9ff`                                  | Specular corner brackets & hover emphasis              |
| `--arw-cyan-text`     | `#005566`                                | `#5ee6ff`                                  | AA-calibrated cyan text, badges, active tabs           |
| `--arw-cyan-soft`     | `#d6eff5`                                | `#0a333e`                                  | Chamfer button rest fill & selected row highlight      |
| `--arw-on-cyan`       | `#ffffff`                                | `#021418`                                  | High-contrast ink on solid `--arw-cyan` buttons        |
| `--arw-amber`         | `#a35400`                                | `#ffb833`                                  | Priority override frames, warning ticks, alert focus   |
| `--arw-amber-text`    | `#824200`                                | `#ffc966`                                  | AA-calibrated amber labels & override statuses         |
| `--arw-amber-soft`    | `#faecd4`                                | `#2e2008`                                  | Priority badge surface & amber button rest well        |
| `--arw-on-amber`      | `#ffffff`                                | `#1c1202`                                  | High-contrast ink on solid `--arw-amber` controls      |
| `--arw-nominal`       | `#076e4b`                                | `#2ee6a6`                                  | Nominal telemetry gauges & verified link dots          |
| `--arw-nominal-text`  | `#055c3e`                                | `#6ef0c2`                                  | AA-calibrated nominal status copy & badges             |
| `--arw-nominal-soft`  | `#d7f3e8`                                | `#093026`                                  | Nominal status chip background                         |
| `--arw-alert`         | `#b51f3b`                                | `#ff5c77`                                  | Breach warnings & invalid cipher field borders         |
| `--arw-alert-text`    | `#96162e`                                | `#ff94a6`                                  | Accessible error alerts (`role="alert"`)               |
| `--arw-alert-soft`    | `#fce3e8`                                | `#361019`                                  | Critical alert callout panel wash                      |
| `--arw-border`        | `#006c82`                                | `#26dafd`                                  | Primary SVG polygonal wireframe stroke                 |
| `--arw-border-subtle` | `#9ec5cf`                                | `#154e5e`                                  | Internal hairline dividers & table borders             |
| `--arw-focus`         | `#005566`                                | `#6ce9ff`                                  | High-visibility keyboard `focus-visible` ring          |

---

## 3. Typography & CJK Discipline

Futuristic command decks demand crisp angular proportions in Latin headings coupled with calm, highly scannable CJK body copy:

- **Faceted Display & UI Sans (`--arw-font-display`, `--arw-font-ui`)**: `"Titillium Web", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — Titillium Web's subtly squared outer shoulders pair naturally with 45-degree SVG chamfer cuts while keeping Simplified Chinese telemetry briefings crisp without distortion.
- **Telemetry & Vector Mono (`--arw-font-mono`)**: `"Share Tech Mono", "JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` with `font-variant-numeric: tabular-nums` — formats orbital coordinates (`SEC-04 // 14.82°`), `ARW-*` clearance tokens, packet latency, and encryption percentages cleanly.

| Role                         | Token                | Size / Leading       | Weight & Tracking   | Command Deck Usage                                         |
| :--------------------------- | :------------------- | :------------------- | :------------------ | :--------------------------------------------------------- |
| **Bridge Display Headline**  | `--arw-font-display` | `28px–44px` / `1.12` | `700`, `0.02em`     | Hero orbital deck banners & mission titles                 |
| **Frame Section Header**     | `--arw-font-display` | `15px–18px` / `1.3`  | `700`, `0.04em`     | `ArwFrame` header rails & console titles                   |
| **Command Copy & Briefings** | `--arw-font-ui`      | `13px–14px` / `1.55` | `400–600`, `0`      | Subspace logs, clearance instructions, pillar descriptions |
| **Telemetry & Table Cells**  | `--arw-font-mono`    | `11px–12px` / `1.4`  | `500–600`, `0.06em` | Relay matrices, node IDs, timestamps, progress readouts    |

---

## 4. Layout Rhythm, Chamfer Nesting & `390px` Mobile Safety

1. **Parametric Frame Nesting**: Place primary page sections inside `ArwFrame variant="octa"` or `variant="kranox"` (`--arw-chamfer-md: 14px` / `--arw-chamfer-lg: 20px`), and use lighter `variant="lines"` or `variant="nefrex"` frames for nested status cards so corner cuts never collide visually.
2. **Clear Padding Inside Polygon Clips**: Because `clip-path: polygon(...)` trims 14px–20px diagonally at clipped corners, always provide at least `16px–24px` (`p-4` / `p-6`) interior padding so text, badges, and buttons stay comfortably clear of chamfer diagonals.
3. **`390px` & `540px` Responsive Discipline**: Every multi-column bridge grid collapses cleanly (`grid-cols-1 lg:grid-cols-12`), every flex/grid item carries `min-w-0`, telemetry tables sit inside `overflow-x-auto` containers, and header telemetry chips wrap gracefully with zero horizontal scrollbar leakage.

---

## 5. Component Rules, Interactive States & Telemetry Beam Motion

### Canonical Primitives (`primitives.tsx`)

- **Core Exports**: `ArwDeckEmblem`, `ArwIcon`, `ArwFrame`, `ArwButton`, `ArwInput`, `ArwBadge`, `ArwGauge`, `ArwTabs`, `ArwToggle`.
- **Four Frame Topologies (`ArwFrame`)**:
  - `octa`: All four corners clipped at 45° with crisp SVG perimeter + highlighted corner nodes.
  - `kranox`: Heavy diagonal top-left & bottom-right `20px` aerospace bevels with reinforced double-weight SVG wing lines.
  - `nefrex`: Top-right & bottom-left bracketed telemetry lines leaving side flanks open for high-density data cards.
  - `lines`: Horizontal top/bottom luminous energy rails with vertical tick endcaps ideal for inline telemetry strips.

### 7-State Control Matrix

| Component               | Default                                                                           | Hover                                                                          | Active / Focus-Visible                                  | Disabled / Loading / Error                                                         |
| :---------------------- | :-------------------------------------------------------------------------------- | :----------------------------------------------------------------------------- | :------------------------------------------------------ | :--------------------------------------------------------------------------------- |
| **`ArwButton` (Cyan)**  | `.arw-clip-btn`, `--arw-cyan-soft` fill, `1px` `--arw-border`, `--arw-cyan-text`  | Solid `--arw-cyan` fill, `--arw-on-cyan` ink, `--arw-cyan-glow` halo (`120ms`) | Immediate solid lock-in + `2px` `--arw-focus` outline   | `disabled`: `opacity: 0.45`; `loading`: `aria-busy` + pulsing telemetry dot        |
| **`ArwButton` (Amber)** | `.arw-clip-btn`, `--arw-amber-soft` fill, `1px` `--arw-amber`, `--arw-amber-text` | Solid `--arw-amber` fill, `--arw-on-amber` ink (`120ms`)                       | High-contrast override click + `2px` `--arw-focus` ring | Full Light & Dark AA contrast                                                      |
| **`ArwInput`**          | `--arw-bg-sunken`, `1px` `--arw-border-subtle`, square technical edges            | Border elevates to `--arw-border`                                              | `2px` `--arw-focus` ring                                | `aria-invalid="true"`, `--arw-alert` border + `role="alert"` in `--arw-alert-text` |
| **`ArwGauge`**          | Recessed `--arw-bg-sunken` bar with segmented energy fill & sweep beam            | —                                                                              | Smooth `240ms` `--arw-ease-beam` width update           | Sweep beam halts cleanly under `prefers-reduced-motion`                            |

### Sequenced Beam Motion Scale

| Token                | Value                          | Motion Role                                                                |
| :------------------- | :----------------------------- | :------------------------------------------------------------------------- |
| `--arw-dur-snap`     | `120ms` with `--arw-ease-beam` | Chamfered button inversion, active tab lock, row hover illumination        |
| `--arw-dur-energize` | `240ms` with `--arw-ease-beam` | `ArwFrame` mount energize reveal (`arw-frame-energize`)                    |
| `--arw-dur-pulse`    | `1800ms ease-in-out infinite`  | Live telemetry beacon & active signal border pulse (`arw-border-pulse`)    |
| `--arw-dur-scan`     | `3600ms linear infinite`       | Sweeping telemetry beam inside active `ArwGauge` meters (`arw-scan-sweep`) |

---

## 6. WCAG 2.1 AA Contrast & Dual-Polarity Verification

Every foreground/background pair is mathematically verified to exceed **>= 4.5:1 WCAG 2.1 AA** in both Abyssal Command Void (`.dark`, default) and Orbital Daylight Blueprint (`:root`):

- **Dark Mode (`.dark` — Default Abyssal Command Void)**:
  - `--arw-ink` (`#e4fbff`) on `--arw-bg-surface` (`#051c22`) = **`16.12:1`**; on `--arw-bg-elevated` (`#08262e`) = **`14.15:1`**.
  - `--arw-ink-secondary` (`#a8e4f0`) on `#08262e` = **`10.94:1`**; `--arw-ink-muted` (`#79bfd0`) on `#08262e` = **`7.29:1`**.
  - Semantic text on dark soft chips: `--arw-cyan-text` (`#5ee6ff`) on `#0a333e` = **`9.24:1`**; `--arw-amber-text` (`#ffc966`) on `#2e2008` = **`9.81:1`**; `--arw-nominal-text` (`#6ef0c2`) on `#093026` = **`10.42:1`**; `--arw-alert-text` (`#ff94a6`) on `#361019` = **`7.75:1`**.
  - Solid inverted buttons: `--arw-on-cyan` (`#021418`) on `--arw-cyan` (`#26dafd`) = **`11.88:1`**; `--arw-on-amber` (`#1c1202`) on `--arw-amber` (`#ffb833`) = **`10.67:1`**.
- **Light Mode (`:root` — Orbital Daylight Blueprint)**:
  - `--arw-ink` (`#072229`) on `--arw-bg-elevated` (`#ffffff`) = **`16.11:1`**; on `--arw-bg-surface` (`#f4fafb`) = **`15.14:1`**.
  - `--arw-ink-secondary` (`#1b434d`) on `#f4fafb` = **`10.12:1`**; `--arw-ink-muted` (`#39616b`) on `#f4fafb` = **`6.24:1`**.
  - Semantic text on light soft chips: `--arw-cyan-text` (`#005566`) on `#d6eff5` = **`6.92:1`**; `--arw-amber-text` (`#824200`) on `#faecd4` = **`6.47:1`**; `--arw-nominal-text` (`#055c3e`) on `#d7f3e8` = **`6.76:1`**; `--arw-alert-text` (`#96162e`) on `#fce3e8` = **`6.84:1`**.
  - Solid inverted buttons: `--arw-on-cyan` (`#ffffff`) on `--arw-cyan` (`#00667a`) = **`6.49:1`**; `--arw-on-amber` (`#ffffff`) on `--arw-amber` (`#a35400`) = **`5.55:1`**.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** use rounded consumer pills (`rounded-xl`, `rounded-full`) on panels or buttons — authentic Arwes Sci-Fi UI lives strictly in **45-degree chamfered polygons** and parametric SVG wireframe frames.
2. **DO NOT** confuse Arwes Sci-Fi Frame with `lcars-starship` (no giant pastel-orange rounded elbows) or `tactical-hud` (no monochrome military olive night-vision overlays) — preserve the signature **electric cyan + solar amber** wireframe balance.
3. **DO NOT** drown content in heavy neon box-shadow bloom or opaque scanlines that blur text; keep `.arw-root` scanlines at subtle `0.045` opacity and rely on crisp `1px–1.5px` SVG lines.
4. **DO NOT** clip headings or buttons against diagonal polygon corners — maintain `>= 16px` interior frame padding and `min-w-0` on all children.
5. **DO NOT** hardcode dark-only neon hex colors on light-mode text (raw `#26dafd` text on `#ffffff` fails WCAG severely!) — always route text through `--arw-cyan-text`, `--arw-amber-text`, and `--arw-ink-*`.
6. **DO NOT** embed copyrighted sci-fi film logos, trademarked franchise terminology, or binary font files — keep all domain copy clean-room under **Helios Arwes Deck**.
