# DESIGN.md — Vaporwave & 80s Synthwave / Outrun (`vaporwave`)

> Clean-room open-source aesthetic movement study uniting **1980s Synthwave / Outrun nocturnal neon**, **VHS home-video OSD typography**, and **Mallsoft pastel lavender daylight** — engineered with strict WCAG AA (`>= 4.5:1`) contrast across both Dark and Light modes for bilingual (`zh` / `en`) interfaces.

---

## 1. Aesthetic Doctrine: Dual-Polarity 80s Retro-Futurism

Vaporwave & Synthwave interfaces balance unmistakable nostalgic atmosphere with razor-sharp contemporary usability. Rather than dumping unreadable neon-on-neon glow everywhere, ToneNote's `vaporwave` system anchors every screen with three architectural pillars:

1. **Midnight Plum Dark (`#0d0221`) + Mallsoft Lavender-Cream Light (`#faf2fb`)**:
   - **Dark Mode (Default)** embodies midnight coastal highways, glowing CRT monitors, and analog synthesizer hardware panels (`#0d0221` void, `#170736` deck, `#220b4d` elevated chrome bay).
   - **Light Mode (Mallsoft)** transforms the palette into a sunlit 1980s atrium plaza: pastel lavender-cream (`#faf2fb`) with crisp white surfaces (`#ffffff`) and ultra-legible Deep Plum ink (`#240842`, `16:1` contrast).
2. **Pure CSS 3D Perspective Laser Grid & Segmented Outrun Sun**:
   - The signature horizon backdrop renders entirely in lightweight CSS (`perspective: 320px` + `perspective-origin: 50% 0%` + `rotateX(60deg)` animated grid plane) beneath a horizontal-stripe masked **Outrun Sunset Disc** (`#ffbe0b` → `#ff8826` → `#ff2a85`) and wireframe synth mountains.
   - Users can interactively adjust cruise speed (`Cruise / Turbo / Paused`), toggle subtle CRT scanlines, or switch FM neon accents without heavy WebGL overhead.
3. **VHS On-Screen Display (`PLAY ▶ 1987-11-22`) & Chrome Deck Framing**:
   - Tabular monospace VHS stamps, chrome specular top edges (`inset 0 1px 0`), cassette spools, and illuminated hardware detent switches evoke physical 1980s tape decks and arcade cabinets.

---

## 2. WCAG AA Calibrated Neon Color System

Neon aesthetics frequently fail legibility tests when bright cyan or magenta is carelessly placed behind white text. Every semantic pair in `tokens.css` is mathematically calibrated to exceed **4.5:1 WCAG AA** in both polarities:

| Token                | Dark Mode (Midnight Plum) | Light Mode (Mallsoft Cream) | Verified Pairing & Role                                                |
| :------------------- | :------------------------ | :-------------------------- | :--------------------------------------------------------------------- |
| `--vap-bg`           | `#0d0221`                 | `#faf2fb`                   | Primary canvas backdrop                                                |
| `--vap-surface`      | `#170736`                 | `#ffffff`                   | Main chrome deck / card surface                                        |
| `--vap-elevated`     | `#220b4d`                 | `#f3e6f7`                   | Elevated control bay / sequencer cell                                  |
| `--vap-ink`          | `#f8f0ff`                 | `#240842`                   | Primary copy (`> 14:1` contrast)                                       |
| `--vap-ink-muted`    | `#b59fde`                 | `#5d3685`                   | Secondary telemetry & labels (`> 6.2:1`)                               |
| `--vap-magenta-fill` | `#c81766`                 | `#b8115c`                   | Solid primary button fill (`5.57:1` / `6.2:1` with `--vap-on-magenta`) |
| `--vap-on-magenta`   | `#ffffff`                 | `#ffffff`                   | Foreground ink paired on `--vap-magenta-fill`                          |
| `--vap-magenta-text` | `#ff6eb4`                 | `#a60c52`                   | Inline magenta accents & active labels (`> 5.8:1`)                     |
| `--vap-cyan-fill`    | `#00f0ff`                 | `#00f0ff`                   | High-energy cyan trigger (`13.8:1` with `--vap-on-cyan`)               |
| `--vap-on-cyan`      | `#0d0221`                 | `#0d0221`                   | Deep Midnight Plum ink paired on `--vap-cyan-fill`                     |
| `--vap-cyan-text`    | `#3cf5ff`                 | `#005a6b`                   | Inline cyan telemetry & borders (`> 5.8:1`)                            |
| `--vap-gold-fill`    | `#ffbe0b`                 | `#ffbe0b`                   | Sunset Gold trophy/badge (`12.0:1` with `--vap-on-gold`)               |
| `--vap-on-gold`      | `#0d0221`                 | `#0d0221`                   | Deep Midnight Plum ink paired on `--vap-gold-fill`                     |
| `--vap-gold-text`    | `#ffd24d`                 | `#7a4800`                   | Inline sunset highlights (`> 5.6:1`)                                   |

> **Golden Rule**: NEVER place white text on Electric Cyan or Sunset Gold surfaces, and NEVER place raw neon `#ff2a85` behind small white body labels — always pair `--vap-cyan-fill` with `--vap-on-cyan`, `--vap-gold-fill` with `--vap-on-gold`, and `--vap-magenta-fill` with `--vap-on-magenta`.

---

## 3. Retro-Futurist Typography & VHS OSD Stack

- **Display (`--vap-font-display`)**: `"Orbitron", "Space Grotesk", "PingFang SC", "Noto Sans SC", sans-serif`
  - Squared geometric display letterforms for poster titles, arcade scores, and radio station IDs (`letter-spacing: 0.04em`).
- **Interface & Prose (`--vap-font-sans`)**: `"Space Grotesk", "Inter", "PingFang SC", "Noto Sans SC", sans-serif`
  - Sharp technical clarity for dashboards, tracklists, and auth forms — strictly zero Songti on CJK UI.
- **VHS OSD & Telemetry (`--vap-font-mono`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`
  - Tabular numerals (`font-variant-numeric: tabular-nums`) for `PLAY ▶ 1987-11-22`, `118 BPM`, `SIDE A · 04:12`, and `HIGH SCORE 984,200`.

---

## 4. Chrome Framing, Iconography & Motion Signature

- **Chrome Specular Rim (`.vap-chrome-panel`)**: Combines a crisp `1.5px` neon/plum border with a `1px` top inner metallic highlight (`inset 0 1px 0 var(--vap-chrome-edge)`) and disciplined directional neon edge glow in Dark Mode.
- **Iconography (`VaporIcon`, `1.75px` stroke)**: Every icon+text button, badge, and VHS indicator strictly enforces `inline-flex items-center gap-1.5` so glyphs align horizontally without wrapping or clipping.
- **Motion Discipline**:
  - `80ms cubic-bezier(0.22, 1, 0.36, 1)` for arcade step buttons and deck toggles.
  - Continuous `linear` loops reserved strictly for the 3D perspective horizon grid (`3.6s` cruise / `1.3s` turbo) and active cassette tape reels (`4.2s`), automatically halted under `@media (prefers-reduced-motion: reduce)`.

---

## 5. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** sacrifice text contrast for neon haze — keep CRT scanline opacity `<= 0.065` and never overlay text directly across the brightest sunset disc without an opaque/contrasted backing plate.
- **DO NOT** put white text on `#00f0ff` Cyan or `#ffbe0b` Gold buttons/badges — always switch foreground ink to `#0d0221`.
- **DO NOT** leave Light Mode washed out with unreadable neon pastel text — use calibrated `#240842`, `#a60c52`, `#005a6b`, and `#7a4800` ink tokens on `#faf2fb` Mallsoft surfaces.
- **DO NOT** allow perspective grids or sequencer rows to cause horizontal page overflow at `390px` mobile — wrap horizon stages in `overflow-hidden` and put `min-w-0` on every grid child.
