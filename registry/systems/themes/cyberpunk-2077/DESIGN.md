# DESIGN.md — Cyberpunk 2077 Acid (`cyberpunk-2077`)

> High-voltage netrunner cyberdeck HUD and industrial hazard-poster aesthetic rooted in **Night City Kiroshi Optics HUDs**, **`propjockey/augmented-ui`**, and **`alddesign/cyberpunk-css`** — engineered for bilingual (`zh` / `en`) breach terminals, quickhack consoles, encrypted shard dossier readers, ripperdoc cyberware diagnostics, and neural port authentication under the fictional interface identity **NIGHTNET // KIRA** (夜网接入终端).

---

## 1. Aesthetic Doctrine: 45° Chamfer Brutalism & Kiroshi Optical Precision

**Cyberpunk 2077 Acid** rejects smooth consumer curves, glassmorphic blur pillows, and muted corporate grays in favor of laser-cut 45-degree chamfered steel frames, electric optical warning signals, and tabular hexadecimal telemetry. Every panel feels fabricated from beveled matte polycarbonate and backlit retinal HUD glass.

### Core Visual Signatures

1. **Pure-CSS 45° Notched Chamfer Geometry (`.cpk-chamfer-lg`, `.cpk-chamfer`, `.cpk-chamfer-sm`)**:
   Primary frames, cards, tabs, badges, and triggers clip top-right and bottom-left corners at an exact 45-degree angle (`--cpk-cut-lg: 20px`, `--cpk-cut-md: 14px`, `--cpk-cut-sm: 9px`) via pure CSS `clip-path: polygon(...)`. Because standard CSS `border` gets clipped on diagonal vertices, `<CyberChamferCard>` constructs a dual-layer chamfer sandwich: an outer 1.5px clipped shell filled with the signal tone (`--cpk-yellow-fill`, `--cpk-crimson`, `--cpk-cyan`, or `--cpk-rule-strong`) surrounding an inner clipped surface (`--cpk-bg-surface`).
2. **Nocturne Asphalt Night Deck (`.dark`, Default) × High-Voltage Hazard Poster (`:root`)**:
   - **Dark Mode (Default)**: Pitch urban night surfaces (`#09090e` asphalt void, `#13131d` cyberdeck obsidian, `#1b1b29` elevated deck) set Electric Cyber Yellow (`#fcee0a`), Netrunner Cyan (`#00f0ff`), Neon Crimson (`#ff003c`), and Cyberware Emerald (`#22e58a`) ablaze like optical implants in acid rain.
   - **Light Mode (Hazard Poster)**: Flips authentically into an industrial safety-stencil poster — blazing `#fcee0a` canvas, warm `#fffdf0` ivory content slabs, razor-sharp `#0a0a0f` jet stencil typography, and deepened accessible crimson (`#a80026`), cyber teal (`#005566`), and emerald (`#06603b`) telemetry inks.
3. **Kiroshi Optics Reticle & Coordinate Grid (`.cpk-reticle-grid`, `.cpk-scanlines`)**:
   Optical scanning surfaces layer subtle horizontal CRT scanlines (`--cpk-scanline-alpha`) and fine 28px coordinate hairlines (`--cpk-grid-line`) behind pure-SVG concentric targeting rings (`<CyberKiroshiReticle>`), zoom multipliers (`1.0×` / `3.2×` / `8.0×`), and target weakpoint readouts.
4. **Glitch-Offset Mechanical Shears & Industrial Barcodes**:
   Elevated panels project a crisp 3px crimson offset shadow (`--cpk-glitch-shadow`), interactive triggers execute a brief `90ms` mechanical shear (`cpk-glitch-slice`) without spring bounce, and header bars anchor procedural serial barcodes (`<CyberBarcodeTag>`) alongside diagonal hazard stripes (`.cpk-hazard-bar`).
5. **Interactive Breach Protocol Matrix & Shard Decryption**:
   Netrunner interfaces center on tactical hexadecimal solving. `<CyberBreachMatrix>` implements a multi-node playable 4×4 alternating row/column code grid (`BD`, `1C`, `E9`, `55`, `7A`, `FF`), dynamic buffer slots, optional optic-hint path highlighting, and live daemon completion hooks that unlock classified Shard Dossiers.

---

## 2. Dual-Voltage Color Architecture & WCAG AA Contrast Matrix

Every foreground, secondary narrative, muted timestamp, semantic ink, and button pairing is calibrated to pass **WCAG 2.1 AA contrast (`>= 4.5:1` for normal copy and `>= 3.0:1` for UI controls)** across both Urban Night (`.dark`) and High-Voltage Hazard Poster (`:root`).

### Surface & Ink Hierarchy

| Token                 | `.dark` (Urban Night — Default) | `:root` (Hazard Poster Light) | Measured Contrast vs Base | Role                                        |
| :-------------------- | :------------------------------ | :---------------------------- | :------------------------ | :------------------------------------------ |
| `--cpk-bg`            | `#09090e` (Nocturne Asphalt)    | `#fcee0a` (Cyber Yellow)      | Baseline                  | Viewport canvas & hazard poster field       |
| `--cpk-bg-surface`    | `#13131d` (Cyberdeck Obsidian)  | `#fffdf0` (Poster Ivory)      | Elevated slab             | Chamfered cards, consoles, mission tables   |
| `--cpk-bg-elevated`   | `#1b1b29` (Active Optic Deck)   | `#ffffff` (Crisp Spec Plate)  | Interactive layer         | Inputs, hex matrix cells, secondary buttons |
| `--cpk-bg-recessed`   | `#050508` (Deep Optical Well)   | `#f3e400` (Recessed Hazard)   | Inset trough              | RAM meters, holocall logs, optic reticles   |
| `--cpk-ink`           | `#f4f5f9` (Optical White)       | `#0a0a0f` (Stencil Jet)       | `18.2:1` / `16.3:1` (AAA) | Display headlines, values, primary labels   |
| `--cpk-ink-secondary` | `#c9cde0` (Telemetry Silver)    | `#22222c` (Carbon Stencil)    | `12.6:1` / `12.9:1` (AAA) | Briefings, shard dossiers, holocall copy    |
| `--cpk-ink-muted`     | `#9399b4` (Cold Steel)          | `#464656` (Slate Stencil)     | `7.05:1` / `7.65:1` (AAA) | Timestamps, sector codes, input hints       |

### Acid Triad, Cyberware Vitals & Border Tokens

| Token                  | `.dark` (Urban Night)               | `:root` (Hazard Poster)                  | Role                                                           |
| :--------------------- | :---------------------------------- | :--------------------------------------- | :------------------------------------------------------------- |
| `--cpk-yellow`         | `#fcee0a`                           | `#fcee0a`                                | Signature Electric Cyber Yellow                                |
| `--cpk-yellow-fill`    | `#fcee0a`                           | `#0a0a0f`                                | Primary CTA & active tab fill (paired with `--cpk-on-yellow`)  |
| `--cpk-on-yellow`      | `#09090e`                           | `#fcee0a`                                | High-contrast ink over `--cpk-yellow-fill` (`16.4:1` AAA)      |
| `--cpk-yellow-text`    | `#fcee0a`                           | `#0a0a0f`                                | Readable primary accent text in both modes                     |
| `--cpk-yellow-soft`    | `rgba(252, 238, 10, 0.13)`          | `rgba(10, 10, 15, 0.08)`                 | Selected row tint & active badge background                    |
| `--cpk-crimson`        | `#ff003c`                           | `#d90033`                                | ICE threat alert, error border, thermal overdrive              |
| `--cpk-crimson-fill`   | `#ff003c`                           | `#c7002e`                                | Destructive/Overheat CTA fill (paired with `--cpk-on-crimson`) |
| `--cpk-on-crimson`     | `#09090e`                           | `#fffdf0`                                | High-contrast ink over `--cpk-crimson-fill`                    |
| `--cpk-crimson-text`   | `#ff5c82`                           | `#a80026`                                | Accessible error alert & hostile threat copy (`>= 5.8:1`)      |
| `--cpk-crimson-soft`   | `rgba(255, 0, 60, 0.16)`            | `rgba(217, 0, 51, 0.11)`                 | Locked matrix cell & threat badge soft backing                 |
| `--cpk-cyan`           | `#00f0ff`                           | `#007d8c`                                | Focus rings, active breach row/col borders, RAM segments       |
| `--cpk-cyan-fill`      | `#00f0ff`                           | `#005f73`                                | Secondary optic CTA fill (paired with `--cpk-on-cyan`)         |
| `--cpk-on-cyan`        | `#09090e`                           | `#fffdf0`                                | High-contrast ink over `--cpk-cyan-fill`                       |
| `--cpk-cyan-text`      | `#4cf4ff`                           | `#005566`                                | Accessible telemetry readouts & serial numbers (`>= 6.8:1`)    |
| `--cpk-cyan-soft`      | `rgba(0, 240, 255, 0.13)`           | `rgba(0, 95, 115, 0.12)`                 | Selectable matrix cell & uploaded daemon highlight             |
| `--cpk-emerald`        | `#22e58a`                           | `#0a7a4b`                                | Nominal cyberware vitals, decrypted shard indicator            |
| `--cpk-emerald-text`   | `#5cf2ab`                           | `#06603b`                                | Accessible diagnostic pass & decrypted status text             |
| `--cpk-emerald-soft`   | `rgba(34, 229, 138, 0.14)`          | `rgba(10, 122, 75, 0.12)`                | Sync confirmation banner & verified badge backing              |
| `--cpk-rule`           | `rgba(252, 238, 10, 0.22)`          | `rgba(10, 10, 15, 0.24)`                 | Hairline structural dividers & inactive matrix borders         |
| `--cpk-rule-strong`    | `rgba(252, 238, 10, 0.65)`          | `#0a0a0f`                                | Heavy mechanical borders & input perimeters                    |
| `--cpk-glitch-shadow`  | `3px 0 0 #ff003c, -3px 0 0 #00f0ff` | `3px 3px 0 #d90033, -2px -2px 0 #007d8c` | Chromatic shear offset shadow token                            |
| `--cpk-scanline-alpha` | `rgba(0, 240, 255, 0.04)`           | `rgba(10, 10, 15, 0.045)`                | Horizontal retinal scanline overlay opacity                    |
| `--cpk-grid-line`      | `rgba(0, 240, 255, 0.055)`          | `rgba(10, 10, 15, 0.07)`                 | Kiroshi optical coordinate backdrop grid                       |

---

## 3. Typography Stack: Squared Cyber Display × Tabular Hex Mono

| Token                | Font Family Stack                                                                            | Optical Role                                                                           |
| :------------------- | :------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------- |
| `--cpk-font-display` | `"Rajdhani", "Space Grotesk", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` | Uppercase HUD headers, gig titles, cyberware model designations (`0.02em`–`0.08em`)    |
| `--cpk-font-ui`      | `"Space Grotesk", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`             | Mission dossiers, shard narratives, clinic diagnostics, holocall copy                  |
| `--cpk-font-mono`    | `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace`                                | `tabular-nums` hex matrices (`BD · E9 · 55`), RAM slots, thermal readouts, serial tags |

### Typographic Rhythm Rules

- **Display Scale**: Pair large condensed uppercase display headings (`clamp(1.9rem, 4.2vw, 3.15rem)`, `leading-[0.98]`) with `10px–11px` uppercase monospace micro-eyebrows (`tracking-[0.14em]`) in `--cpk-cyan-text`.
- **Tabular Precision**: Apply `.cpk-mono` (`font-variant-numeric: tabular-nums`) to every hex code, bounty figure (`€$ 19,200`), latency badge (`11ms`), optical zoom (`3.2×`), and temperature readout (`44.2°C`) so numbers lock vertically without jitter.
- **Bilingual CJK Pairing**: `Noto Sans SC` and `PingFang SC` match `Space Grotesk` stroke thickness cleanly; avoid heavy condensed letter-spacing on CJK body paragraphs.

---

## 4. Geometry, Iconography & Surface Layering

| Token               | Value  | Usage                                                      |
| :------------------ | :----- | :--------------------------------------------------------- |
| `--cpk-cut-lg`      | `20px` | Large hero optical frames (`.cpk-chamfer-lg`)              |
| `--cpk-cut-md`      | `14px` | Primary cards & cyberdeck consoles (`.cpk-chamfer`)        |
| `--cpk-cut-sm`      | `9px`  | Buttons, tabs, badges, barcode plates (`.cpk-chamfer-sm`)  |
| `--cpk-icon-stroke` | `1.75` | Baseline hardware-etched `lucide-react` stroke calibration |

- **Icon Calibration (`<CyberIcon>`)**: Uses calibrated optical reticle stroke weights (`1.85px` at `14px` xs, `1.75px` at `16px–18px` sm/md, `1.6px` at `22px` lg) so glyphs stay sharp beside 1.5px chamfered frames and dense hex grids.
- **Signature Domain Components**:
  - `<CyberKiroshiReticle>`: Pure-SVG concentric targeting reticle with broken scan rings, corner optical brackets, zoom/distance telemetry, and weakpoint callout.
  - `<CyberRamMeter>`: Segmented live memory allocation bar that shifts segments from `--cpk-cyan` to `--cpk-crimson` past 75% load.
  - `<CyberVitalsBar>`: Ripperdoc cyberware integrity and thermal core gauge (`--cpk-emerald`, `--cpk-cyan`, `--cpk-yellow-fill`, `--cpk-crimson`).
  - `<CyberBreachMatrix>`: Multi-node 4×4 playable hex grid (`KABUKI RELAY`, `DRONE HUB`, `CORPO SUB-ICE`) with alternating row/column lock rules, optic-hint solver highlight, and daemon upload callbacks.

---

## 5. Glitch Shear Motion Architecture

| Token               | Value                           | Purpose                                                          |
| :------------------ | :------------------------------ | :--------------------------------------------------------------- |
| `--cpk-dur-shear`   | `90ms`                          | Mechanical button glitch shear & toggle breaker snap             |
| `--cpk-dur-lock`    | `160ms`                         | Breach matrix hex cell selection & target reticle state change   |
| `--cpk-dur-reveal`  | `280ms`                         | Vitals bar width update & cyberdeck panel state transitions      |
| `--cpk-ease-glitch` | `cubic-bezier(0.16, 1, 0.3, 1)` | Fast-out mechanical deceleration with zero elastic rubber bounce |

- **Keyframes**: `cpk-glitch-slice` (`220ms steps(2, end)` micro-shear on trigger hover), `cpk-scan-sweep` (`1.8s linear infinite` inside `<CyberLoader>`), and `cpk-cursor-blink` (`1.1s steps(2, end)` optical lock pulse). All collapse cleanly under `@media (prefers-reduced-motion: reduce)`.

---

## 6. Anti-Slop Redlines

1. **Zero Generic Rounded SaaS Pills**: Never replace 45° chamfered corners (`.cpk-chamfer` / `.cpk-chamfer-sm`) with `rounded-2xl` cards or pill buttons.
2. **Never Put Raw `#fcee0a` Text on Light Surfaces**: On `:root` hazard poster mode (`#fffdf0` / `#fcee0a`), raw yellow text collapses legibility. Always bind accent text to `--cpk-yellow-text` (`#0a0a0f` in light, `#fcee0a` in dark), `--cpk-crimson-text`, `--cpk-cyan-text`, and `--cpk-emerald-text`.
3. **Keep Tactical Grids Still While Reading**: Never animate breach hex grids, dossier paragraphs, or credential inputs continuously. Confine glitch shear strictly to interactive hover snaps and status indicators.
4. **Prevent Narrow-Viewport Clipping**: Always apply `min-w-0` on grid/flex children inside `<CyberChamferCard>` and `overflow-x-hidden` on `.cpk-root` so dense cyberdeck consoles reflow cleanly on mobile widths.
5. **No Meta-Copy in Product Screens**: Keep live interfaces 100% immersive in-world (Night City Kiroshi Optics, Ripperdoc diagnostics, Shard dossiers, Fixer holocalls) without injecting self-referential spec jargon or contrast numbers into UI screens.
