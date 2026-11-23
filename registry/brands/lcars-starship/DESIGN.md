# DESIGN.md — LCARS Starship Console (`lcars-starship`)

> Clean-room retro-futurist bridge interface system rooted in **pitch-black optical consoles (`#000000`), asymmetric L-shaped swept rounded corner elbows (`36px` outer sweep with concave inner cutout fillets), vivid Peach / Amber / Lavender / Sky segmented pill rails, condensed all-caps display typography, and high-density tabular starship telemetry** — engineered for bilingual (`zh` / `en`) command dashboards, subsystem directories, and sensor consoles aboard the fictional clean-room vessel _USS Meridian NCC-407_.

---

## 1. Aesthetic Doctrine: Asymmetric Structural Framing & Zero-Glare Telemetry

LCARS Starship Console rejects generic glassmorphic cards and soft drop shadows. Every view is architecturally bracketed by **flat solid-color structural rails** that curve around a recessed viewport through an **asymmetric swept L-elbow**. Color is structural, not decorative: vivid Peach (`#ff9966`), Amber (`#ffaa00`), Lavender (`#cc99cc`), and Sky (`#99ccff`) bars organize bridge command surfaces while pitch black (`#000000`) provides zero-glare optical separation.

### Non-Negotiable Bridge Console Laws

1. **Asymmetric Swept L-Elbow Frames**: Every primary console panel opens with a top-left swept elbow (`.lcr-elbow-tl`, `border-radius: 36px 0 0 0` on desktop, `26px` on compact mobile) and closes with a mirrored bottom-left swept elbow (`.lcr-elbow-bl`, `border-radius: 0 0 0 36px`). Inside each junction sits a pure-CSS **concave inverse fillet cutout** (`.lcr-fillet-tl` / `.lcr-fillet-bl`) masked in `--lcr-bg-cutout` (`#000000` dark / `#f4efe6` light) so the inner curve carves cleanly into the canvas with zero raster images or SVG misalignment.
2. **Segmented Pill Rails & Half-Cap Terminals**: Horizontal command strips divide into unequal blocks separated by crisp gaps of `--lcr-bg-cutout`, terminating in rounded half-caps (`.lcr-cap-left`, `.lcr-cap-right`) or full capacitive pills (`.lcr-pill`). Pill labels align right-bottom inside vertical spine blocks and keep stark black (`--lcr-on-pill`) or pure white (`--lcr-on-crimson`) lettering.
3. **Live Shipboard Condition Choreography**: Bridge operations shift across three authentic states — **Normal Cruise**, **Yellow Alert** (`.lcr-yellow-alert`), and **Red Alert** (`.lcr-red-alert`). Switching conditions remaps `--lcr-elbow-primary`, `--lcr-elbow-secondary`, `--lcr-elbow-accent`, `--lcr-elbow-sky`, and `--lcr-elbow-ink` across the entire console frame while preserving strict WCAG AA contrast.
4. **High-Density Tabular Telemetry**: Numerical columns (`047-912`, `98.4%`, `STARDATE 40782.4`, `DECK 18`) render exclusively in tabular monospace (`--lcr-font-mono`) so dynamic sweeps and power allocation shifts never cause horizontal layout jitter.

---

## 2. Dual-Mode WCAG AA Color Architecture (Dark Void & Daylight Bridge Chart)

Both `.dark` (**Pitch Black Bridge Console**, default) and `:root` (**Daylight Bridge Chart**, `#f4efe6`) enforce **>= 4.5:1 WCAG AA contrast** across primary headings, muted telemetry labels, vivid structural pills, and alert banners. On light parchment surfaces, raw pastel peach or sky copy fails contrast — always pair light-surface copy with the calibrated `*-text` tokens.

| Token                 | `.dark` (Bridge Console — Default) | `:root` (Daylight Bridge Chart)  | Contrast & Role                                                 |
| :-------------------- | :--------------------------------- | :------------------------------- | :-------------------------------------------------------------- |
| `--lcr-bg`            | `#000000` (Bridge Void Black)      | `#f4efe6` (Daylight Chart Ivory) | Primary console canvas & cutout void                            |
| `--lcr-bg-surface`    | `#0e0e13` (Deck Recessed Slate)    | `#e9e2d4` (Drafting Chart Tan)   | Subsystem bays, calibration panels                              |
| `--lcr-bg-elevated`   | `#181822` (Active Diagnostic Bay)  | `#fbf8f2` (Backlit PADD Sheet)   | Elevated cards & form containers                                |
| `--lcr-bg-cutout`     | `#000000`                          | `#f4efe6`                        | Inverse fillet cutout mask matching canvas                      |
| `--lcr-ink`           | `#f8e9d6` (Warm Console Ivory)     | `#141218` (Carbon Bridge Ink)    | Primary headings (> 14.3:1 AAA)                                 |
| `--lcr-ink-secondary` | `#d7c6b3` (Soft Console Sand)      | `#35303d` (Deep Slate Ink)       | Body readouts & deck logs (> 10.0:1 AAA)                        |
| `--lcr-ink-muted`     | `#a8998a` (Telemetry Stone)        | `#595264` (Muted Chart Plum)     | Secondary labels & timestamps (> 5.8:1 AA+)                     |
| `--lcr-peach`         | `#ff9966` (LCARS Peach)            | `#ff9966` (LCARS Peach)          | Primary elbow & CTA fill (`--lcr-on-pill` >= 8.7:1)             |
| `--lcr-amber`         | `#ffaa00` (Telemetry Amber)        | `#ffaa00` (Telemetry Amber)      | Secondary rail & Yellow Alert fill (`--lcr-on-pill` >= 9.4:1)   |
| `--lcr-lavender`      | `#cc99cc` (Subspace Lavender)      | `#cc99cc` (Subspace Lavender)    | Lower elbow & science pills (`--lcr-on-pill` >= 7.7:1)          |
| `--lcr-sky`           | `#99ccff` (Sensor Sky)             | `#99ccff` (Sensor Sky)           | Astrometrics & nav accents (`--lcr-on-pill` >= 11.1:1)          |
| `--lcr-crimson`       | `#cc4444` (Red Alert Crimson)      | `#b82929` (Deep Alert Crimson)   | Red Alert bars & errors (`--lcr-on-crimson` `#ffffff` >= 5.4:1) |
| `--lcr-peach-text`    | `#ff9966` (8.2:1 on dark)          | `#9e3f0f` (5.9:1 on light)       | AA-calibrated peach copy on surface                             |
| `--lcr-amber-text`    | `#ffaa00` (8.9:1 on dark)          | `#7d4b00` (5.6:1 on light)       | AA-calibrated amber copy on surface                             |
| `--lcr-lavender-text` | `#d8a8d8` (8.3:1 on dark)          | `#6f3b78` (6.5:1 on light)       | AA-calibrated lavender copy on surface                          |
| `--lcr-sky-text`      | `#99ccff` (10.5:1 on dark)         | `#1a558c` (5.8:1 on light)       | AA-calibrated sky copy on surface                               |
| `--lcr-crimson-text`  | `#ff7a70` (6.3:1 on dark)          | `#a32222` (6.1:1 on light)       | AA-calibrated Red Alert & error text                            |

For dark optical viewports inside Daylight Bridge Chart mode (such as the Subspace Sector Starchart or Officer PADD credential plate), use the dedicated `--lcr-screen-bg`, `--lcr-screen-surface`, `--lcr-screen-ink`, `--lcr-screen-muted`, and `--lcr-screen-rule` tokens so sensor vectors keep high contrast regardless of page theme.

---

## 3. Swept L-Elbow Geometry & Mobile-Safe Scaling

Classic LCARS layouts collapse gracefully onto narrow `390px` viewports when structural dimensions scale through CSS tokens instead of fixed pixel tracks:

- **Responsive Rail Width (`--lcr-rail-w`)**: `58px` on `< 640px` mobile screens, expanding to `124px` on `>= 640px` bridge consoles.
- **Outer Sweep Radius (`--lcr-elbow-outer`)**: `26px` on mobile, `36px` on desktop (`border-radius: 36px 0 0 0` for `.lcr-elbow-tl` and `0 0 0 36px` for `.lcr-elbow-bl`).
- **Inner Concave Fillet (`--lcr-elbow-inner`)**: `14px` on mobile, `20px` on desktop. The `.lcr-fillet-tl` and `.lcr-fillet-bl` helpers render a solid corner square matching the elbow color, overlaid by a `::after` pseudo-element filled with `--lcr-bg-cutout` and a matching corner radius.
- **Horizontal Bar Height (`--lcr-bar-h`)**: `22px` on mobile, `26px` on desktop — tall enough for crisp condensed all-caps system IDs (`LCARS 407 · BRIDGE`) without crowding viewport content.

---

## 4. Typography Stack: Condensed Bridge Headers × Tabular Monospace

- **Condensed Display (`--lcr-font-display`)**: `"Antonio", "Oswald", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — tall, compressed, uppercase letterforms (`.lcr-display`, `letter-spacing: 0.04em`) anchoring console headers, elbow rail codes, and subsystem status titles.
- **Bilingual Console UI (`--lcr-font-ui`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — keeps multi-sentence ship logs, diagnostic alerts, and bilingual instructions crisp at `12px–15px`.
- **Tabular Telemetry Mono (`--lcr-font-mono`)**: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace` with `font-variant-numeric: tabular-nums` (`.lcr-mono`) — powers numeric telemetry matrices, stardates, warp factor readouts, EPS conduit percentages, and clearance codes.

---

## 5. Iconography, Optical Motion & Anti-Slop Redlines

- **Icon Calibration (`LcarsIcon`)**: `lucide-react` calibrated to `--lcr-icon-stroke` (`1.75px` default; `1.85px` at `14px`, `1.75px` at `16px–18px`, `1.65px` at `22px`). Vessel insignia uses a clean-room geometric meridian-compass mark (`LcarsEmblemMark`) with zero proprietary franchise chevrons.
- **Solid-State Isolinear Motion**:

| Token             | Value                        | Purpose                                                          |
| :---------------- | :--------------------------- | :--------------------------------------------------------------- |
| `--lcr-dur-snap`  | `90ms` (`--lcr-ease-lcars`)  | Capacitive LCARS pill button press, toggle latch, tab selection  |
| `--lcr-dur-sweep` | `220ms` (`--lcr-ease-lcars`) | Segmented telemetry bar width transitions & panel boot reveal    |
| `--lcr-dur-alert` | `340ms` (`--lcr-ease-lcars`) | Bridge condition color transitions (`Normal` / `Yellow` / `Red`) |
| `--lcr-dur-scan`  | `1800ms` linear              | Continuous subspace scanner bar sweep (`.lcr-bar-scan`)          |

All animations collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

### Anti-Slop Redlines

- **Never** render raw `#ff9966` peach, `#ffaa00` amber, or `#99ccff` sky text directly on `#f4efe6` light surfaces — always use `--lcr-peach-text`, `--lcr-amber-text`, `--lcr-lavender-text`, `--lcr-sky-text`, and `--lcr-crimson-text`.
- **Never** add blurry SaaS drop shadows, frosted glass blurs, or bouncy spring curves to LCARS pill bars — surfaces remain flat, chromatic, and razor-edged.
- **Never** embed proprietary franchise names, copyrighted delta logos, or unlicensed font binaries — keep all shipboard lore rooted in _USS Meridian NCC-407_.
- **Always** place `min-w-0` on flex/grid children and `overflow-x-hidden` on `.lcr-root` so elbow frames stay completely free of horizontal overflow at `390px`.
