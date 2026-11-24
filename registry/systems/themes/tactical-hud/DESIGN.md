# DESIGN.md — Sci-Fi Tactical HUD / Cyberpunk FUI (`tactical-hud`)

> Clean-room precision cockpit design system grounded in **aerospace Head-Up Displays (HUDs), orbital telemetry ground consoles, and sharp Fantasy User Interface (FUI) geometry**.

---

## 1. Aesthetic Philosophy: High-Precision Tactical Instrument

Sci-Fi Tactical HUD treats every viewport as a **mission-critical avionics display** where geometry, threat state, and numeric precision immediately govern pilot comprehension:

1. **Dual-Polarity Avionics Calibration**:
   - **Dark Mode — Tactical Void (Default)**: Deep vacuum slate (`#05090e`) layered with cockpit panels (`#0a121c`) and elevated telemetry modules (`#101d2c`), grounded by a subtle cyan coordinate matrix (`rgba(0, 240, 255, 0.055)`).
   - **Light Mode — Daylight Avionics**: Crisp high-visibility flight deck canvas (`#ebf0f5`) with pure white instrument cards (`#ffffff`) and deep avionics navy ink (`#0c1b2a`). Notice the deliberate signal calibration: raw neon `#00f0ff` and `#fcee0a` wash out on white paper, so Daylight Avionics recalibrates signals down to deep `#0077b6` Cyan-Blue, `#b45309` Ochre Amber, and `#dc2626` Threat Red so WCAG AA/AAA contrast holds under bright cockpit sunlight.
2. **Signature 45° Chamfered FUI Geometry**:
   - Every major cockpit panel and primary trigger uses **45° chamfered corners** via CSS `clip-path`:
     `polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)`.
   - To prevent standard CSS `border` properties from being cut off along diagonal bevels, `HudChamferPanel` nests a `1px` padded chamfered border shell (`.hud-frame-shell`) around a matching chamfered inner panel (`.hud-frame-inner`), yielding sharp 1px glowing diagonal seams at every corner.
3. **Corner L-Bracket Reticles & Rotating Radar Telemetry**:
   - Active or locked panels mount **precision corner L-bracket reticles** (`HudCornerBrackets`) that frame critical modules without obscuring content.
   - Live vector telemetry belongs inside recessed scopes (`#03060a` dark / `#dfe8f0` light) featuring concentric range rings, 12-azimuth degree ticks, clickable contact blips, and a continuous linear SVG radar sweep (`HudRadarScope`).

---

## 2. Exact Color Token Architecture

| Semantic Role       | Dark Mode (Tactical Void)       | Light Mode (Daylight Avionics) | Mission Purpose                                       |
| :------------------ | :------------------------------ | :----------------------------- | :---------------------------------------------------- |
| **Void Canvas**     | `#05090e` (`--hud-bg`)          | `#ebf0f5`                      | Coordinate-grid cockpit field                         |
| **Module Panel**    | `#0a121c` (`--hud-bg-panel`)    | `#ffffff`                      | Chamfered telemetry enclosures                        |
| **Elevated Bay**    | `#101d2c` (`--hud-bg-elevated`) | `#f3f7fa`                      | Active command bays and channel cards                 |
| **Scope Inset**     | `#03060a` (`--hud-bg-inset`)    | `#dfe8f0`                      | Radar scopes and hex packet inspectors                |
| **Primary Readout** | `#e5f5fc` (`--hud-ink`)         | `#0c1b2a`                      | Mission titles, callsigns, live metrics               |
| **Muted Telemetry** | `#7093a8` (`--hud-ink-muted`)   | `#4f6982`                      | Coordinates, timestamps, degree ticks                 |
| **Nominal Cyan**    | `#00f0ff` (`--hud-cyan`)        | `#0077b6`                      | Primary lock state, active vector path, nominal links |
| **Warning Amber**   | `#fcee0a` (`--hud-amber`)       | `#b45309`                      | Caution posture, thermal load, advisory banners       |
| **Threat Crimson**  | `#ff2a55` (`--hud-crimson`)     | `#dc2626`                      | Alert posture, perimeter breach, critical override    |
| **Verified Green**  | `#00e676` (`--hud-green`)       | `#047857`                      | Biometric clearance granted, nominal subsystem lock   |

---

## 3. Typography & Telemetry Tabular Discipline

- **Display Callsigns (`--hud-font-display`)**: `"Orbitron", "Chakra Petch", "PingFang SC", "Noto Sans SC", sans-serif` — machined sci-fi geometry for system callsigns, threat posture banners, and major numeric telemetry.
- **Technical UI (`--hud-font-ui`)**: `"Chakra Petch", "PingFang SC", "Noto Sans SC", sans-serif` — angular, squared-off sans-serif maintaining sharp readability across bilingual tactical copy (zero Songti on CJK).
- **Telemetry Monospace (`--hud-font-mono`)**: `"JetBrains Mono", ui-monospace, monospace` with strict `font-variant-numeric: tabular-nums` on every altitude (`418.4 KM`), velocity (`7.66 KM/S`), bearing (`242°`), SNR ratio, and UTC clock so live values never jitter laterally.

---

## 4. Angular Technical Iconography (`1.5px` Spec)

- **Base Library**: `lucide-react` wrapped by `HudIcon` (`1.7px` at `12px`, `1.5px` at `15–18px`, `1.4px` at `22px`) to match the hairline precision of avionics symbology.
- **Threat-Aware Activation**: Icons change stroke color dynamically according to active threat posture (`NOMINAL` Cyan -> `CAUTION` Amber -> `ALERT` Crimson) rather than relying on decorative rainbow palettes.
- **Clean-Room FUI Specimens (`HudTacticalSpecimen`)**: Six procedural geometric vector glyphs (chamfered frame, corner reticle, radar sweep, altitude pitch ladder, vector lock diamond, uplink waveform).

---

## 5. Tactical Lock-On Motion Choreography

| Token              | Value                                 | Cockpit Behavior                                         |
| :----------------- | :------------------------------------ | :------------------------------------------------------- |
| `--hud-dur-lock`   | `90ms cubic-bezier(0.16, 1, 0.3, 1)`  | Instant target lock-on snap, sensor toggle, button press |
| `--hud-dur-deploy` | `180ms cubic-bezier(0.16, 1, 0.3, 1)` | Chamfered telemetry module reveal (`hud-lock-in`)        |
| `--hud-dur-radar`  | `3600ms linear infinite`              | Steady 360° SVG radar sweep (`hud-radar-sweep`)          |
| `hud-scan-line`    | `1800ms linear infinite`              | Biometric scanner horizontal sweep bar                   |
| `hud-beacon`       | `950ms ease-in-out infinite`          | Active alert & telemetry uplink beacon pulse             |

- **Zero Rubbery Bounce**: Avionics hardware locks crisply onto coordinates; rubbery spring overshoot undermines precision. All animations collapse cleanly under `prefers-reduced-motion: reduce`.

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** use pillowy `24px` rounded cards or soft pastel glassmorphism inside a Tactical HUD — stick rigorously to `45°` chamfered polygons and sharp `0px–2px` internal controls.
- **DO NOT** drown the screen in unreadable raw neon yellow `#fcee0a` text on Light Mode white panels — always use the calibrated `--hud-*-ink` tokens (`#005b8f`, `#8f3f05`, `#b31919` in Light Mode).
- **DO NOT** apply multi-hue purple/pink cyberpunk rainbow clutter — adhere strictly to the disciplined tri-signal threat system (Cyan / Amber / Crimson).
- **DO NOT** allow coordinate tables or radar grids to overflow horizontally on `390px` mobile viewports (`min-w-0` on every grid child).
