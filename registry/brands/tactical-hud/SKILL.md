# Sci-Fi Tactical HUD / Cyberpunk FUI — AI Coding Skill (`tactical-hud`)

Use this skill when building high-precision futuristic command cockpits, orbital telemetry consoles, and avionics FUI interfaces featuring **45° chamfered polygon frames, corner L-bracket reticles, rotating SVG radar scopes, tabular telemetry readouts, and dual Tactical Void / Daylight Avionics polarity**.

---

## Step 1: Read the Design Foundation First (Mandatory)

1. `DESIGN.md` — Tactical Void (`#05090e`) vs Daylight Avionics (`#ebf0f5`) calibration, 45° chamfered `clip-path` bordered panel construction, tri-signal threat encoding (Cyan / Amber / Crimson), tabular typography, and Anti-Slop redlines.
2. `tokens.css` — All `--hud-*` variables across `:root` (Daylight Avionics) and `.dark` (Tactical Void), `.hud-cockpit` coordinate grid, `.hud-chamfer` / `.hud-frame-shell`, `90ms` lock-on snap transitions, and `hud-radar-sweep` / `hud-scan-line` keyframes.

---

## Step 2: Progressive Few-Shot Lookup

| When building... | Read this file first | Key visual & interactive patterns |
| :--- | :--- | :--- |
| Chamfered frames, corner reticles, rotating SVG radar, segmented bars, 1.5px icons, lock-on motion lab | `primitives.tsx` | `<HudChamferPanel>`, `<HudCornerBrackets>`, `<HudRadarScope>`, `<HudButton>`, `<HudTelemetryBar>`, `<HudBadge>`, `<HudIcon>`, 6 `<HudTacticalSpecimen>` graphics |
| Drone / orbital telemetry hero, interactive radar sweep, threat posture switcher | `examples/landing.tsx` | Top orbital clock & GPS bar, live `NOMINAL / CAUTION / ALERT` threat posture switcher, chamfered hero briefing, rotating SVG radar with clickable target blips, and 3 FUI architecture modules |
| Tactical operations cockpit, vector sector map, power allocation, sensor locks | `examples/workspace.tsx` | 3-zone operations grid with 100%-budget subsystem power allocation bars, sensor lock toggles (`LIDAR`/`SAR`/`IR`/`IFF`), interactive SVG sector map with live bearing vectors, and live event ticker |
| Mission comms, encrypted log stream, packet inspector, dispatch terminal | `examples/content-or-chat.tsx` | Live channel filter (`CMD-01`, `UAV-04`, `SEC-09`, `SAT-LINK`), encrypted telemetry log with expandable raw hex packets, SNR readouts, and authenticated command composer |
| Biometric clearance auth, HUD calibration console, live reticle preview | `examples/auth-and-settings.tsx` | Interactive clearance-tier retina/fingerprint scan simulation with session hash, plus live HUD calibration controls (reticle density, scan sweep, alert audio, coordinate grid) driving a real-time preview |

---

## Step 3: Non-Negotiable Execution Rules

1. **True Edged 45° Chamfers**: Always pair `.hud-frame-shell` (`1px` border fill) with `.hud-frame-inner` inside matching `clip-path: polygon(...)` bevels via `<HudChamferPanel>` so diagonal corners retain crisp 1px borders.
2. **Calibrated Dual Polarity**: Never use raw `#00f0ff` or `#fcee0a` text on white Daylight Avionics cards; rely on `--hud-cyan-ink`, `--hud-amber-ink`, and `--hud-crimson-ink` so Light and Dark modes both pass WCAG contrast cleanly.
3. **Disciplined Threat Palette**: Reserve Cyan for nominal/locked telemetry, Amber for caution/load warnings, and Crimson strictly for threats/breaches — never spray decorative purple/pink neon gradients.
4. **Rock-Steady Tabular Numerals**: Apply `font-mono tabular-nums` on every coordinate, bearing, altitude, velocity, and percentage meter.
5. **Strict 390px Mobile Safety**: Put `min-w-0` on every grid child and scale SVG radar scopes responsively so mobile viewports keep strictly `0px` horizontal overflow.
