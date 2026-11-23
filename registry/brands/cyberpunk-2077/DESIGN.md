# DESIGN.md — Cyberpunk 2077 Acid (`cyberpunk-2077`)

> Clean-room netrunner cyberdeck & industrial hazard poster design movement rooted in **Cyberpunk 2077 Netrunner HUDs**, **`JLTDigital/cybr-ui`**, **`alddesign/cyberpunk-css`**, and **`propjockey/augmented-ui`** — engineered for bilingual (`zh` / `en`) breach terminals, quickhack consoles, encrypted holocalls, and neural shard portals under the clean-room identity **NIGHTNET // KIRA** (夜网接入终端).

---

## 1. Aesthetic Doctrine: 45° Chamfer Brutalism & High-Voltage Acid Signal

**Cyberpunk 2077 Acid** rejects smooth consumer curves in favor of cut-steel mechanical angles, stark optical warnings, and raw hexadecimal telemetry. Every container feels fabricated from laser-beveled polycarbonate and glowing optical HUD glass.

### Non-Negotiable Netrunner Laws

1. **Pure-CSS 45° Notched Chamfer Corners (`.cpk-chamfer`)**: Primary panels, cards, and action buttons clip top-right and bottom-left corners at an exact 45-degree notch (`--cpk-cut-md: 14px`, `--cpk-cut-sm: 9px`) via pure CSS `clip-path: polygon(...)`. To preserve razor-crisp colored borders along diagonal cuts without raster masks, `<CyberChamferCard>` renders a nested 1px outer chamfer frame filled with the tone color (`--cpk-yellow`, `--cpk-crimson`, or `--cpk-cyan`) around an inner clipped surface.
2. **Electric Acid Triad in Night Mode × Hazard Poster Yellow in Light Mode**: Dark mode (`.dark`, default) sets Electric Cyber Yellow (`#fcee0a`), Neon Crimson (`#ff003c`), and Netrunner Cyan (`#00f0ff`) ablaze against pitch urban night (`#09090e` / `#13131d`). Light mode (`:root`) flips into the iconic **high-voltage hazard poster** — blazing `#fcee0a` canvas, warm ivory `#fffdf0` content slabs, jet-black `#0a0a0f` typography, and darkened AA crimson (`#a80026`) / cyber teal (`#005566`) telemetry inks.
3. **Glitch-Offset Mechanical Borders & Serial Barcodes**: Action buttons carry miniature circuit indices (`_01`, `R25`), glitch-offset chromatic shears (`.cpk-glitch-hover`), and procedural industrial barcode tags (`V-2077 // BREACH`) with diagonal hazard stripe bars (`.cpk-hazard-bar`).
4. **Interactive Breach Protocol Matrix**: Netrunner workspaces are defined by tactical hex solving. `<CyberBreachMatrix>` implements an authentic playable alternating Row/Column hexadecimal lock grid (`1C`, `55`, `BD`, `E9`, `7A`), live buffer bar, and daemon sequence matcher.

---

## 2. Dual-Voltage Color Architecture (Urban Night × Hazard Poster)

Every ink, telemetry label, warning tag, and button pairing guarantees **>= 4.5:1 WCAG AA contrast** in both Dark and Light modes.

| Token                 | Dark Mode (Default — Urban Night) | Light Mode (Hazard Poster Yellow) | Netrunner Role                                 |
| :-------------------- | :-------------------------------- | :-------------------------------- | :--------------------------------------------- |
| `--cpk-bg`            | `#09090e` (Urban Night Void)      | `#fcee0a` (High-Voltage Yellow)   | Primary viewport / poster backdrop             |
| `--cpk-bg-surface`    | `#13131d` (Cyberdeck Obsidian)    | `#fffdf0` (Poster Ivory Slab)     | Console panels, mission registries             |
| `--cpk-bg-elevated`   | `#1b1b29` (Active Optical Deck)   | `#ffffff` (Crisp Spec Plate)      | Hex matrix cells, inputs, popups               |
| `--cpk-ink`           | `#f4f5f9` (Optical White)         | `#0a0a0f` (Stencil Jet Black)     | Display headlines & active metrics (> 14:1)    |
| `--cpk-ink-secondary` | `#c9cde0` (Telemetry Silver)      | `#22222c` (Carbon Stencil)        | Briefings, holocall logs, descriptions         |
| `--cpk-ink-muted`     | `#9399b4` (Cold Steel)            | `#464656` (Slate Stencil)         | Timestamps, serial notes (> 5.8:1)             |
| `--cpk-yellow-fill`   | `#fcee0a` (Electric Cyber Yellow) | `#0a0a0f` (Hazard Black Fill)     | Primary CTA fill paired with `--cpk-on-yellow` |
| `--cpk-yellow-text`   | `#fcee0a` (Electric Cyber Yellow) | `#0a0a0f` (Stencil Jet Ink)       | AA primary highlight label ink                 |
| `--cpk-crimson`       | `#ff003c` (Neon Crimson ICE)      | `#d90033` (Warning Crimson)       | Threat alerts, ICE shields, error borders      |
| `--cpk-crimson-text`  | `#ff5c82` (Bright Crimson Text)   | `#a80026` (Deep Hazard Red)       | AA alert & form validation text                |
| `--cpk-cyan`          | `#00f0ff` (Netrunner Cyan)        | `#007d8c` (Industrial Cyan)       | Active matrix rows, focus outlines, telemetry  |
| `--cpk-cyan-text`     | `#4cf4ff` (Luminous Cyan Text)    | `#005566` (Deep Cyber Teal)       | AA telemetry readouts & daemon paths           |

---

## 3. Typography Stack: Squared Cyber Display × Tabular Hex Mono

- **Cyber Display Sans (`--cpk-font-display`)**: `"Rajdhani", "Space Grotesk", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — geometric squared counters echo 45° cut corners at large hero and panel header scales while rendering CJK display headlines cleanly.
- **Deck UI Sans (`--cpk-font-ui`)**: `"Space Grotesk", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — keeps mission dossiers, settings toggles, and holocall transcripts sharp under both night and hazard-yellow lighting.
- **Hex & Serial Monospace (`--cpk-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` with `tabular-nums` — drives Breach Protocol matrices (`BD · E9 · 55 · 1C`), RAM meters, IP nodes, and `V-2077 // BREACH` serial stamps.

---

## 4. `1.75px` Hardware-Etched Iconography & Clean-Room Netrunner Graphics

- **Icon Calibration (`CyberIcon`)**: `lucide-react` calibrated to `1.75px` stroke width (`1.85px` at `14px`, `1.75px` at `16px–18px`, `1.6px` at `22px`) to match industrial optical reticle line weights.
- **Clean-Room Visual Motifs**: `<CyberMark>` renders a chamfered double-hex node emblem for _NIGHTNET // KIRA_; `<CyberBarcodeTag>` renders an authentic binary barcode strip paired with serial telemetry (`V-2077 // BREACH`).

---

## 5. Glitch Shear Motion & Anti-Slop Redlines

| Token              | Value                                 | Purpose                                                              |
| :----------------- | :------------------------------------ | :------------------------------------------------------------------- |
| `--cpk-dur-shear`  | `90ms cubic-bezier(0.16, 1, 0.3, 1)`  | Button glitch-slice shear (`cpk-glitch-slice`) & active border flash |
| `--cpk-dur-lock`   | `160ms cubic-bezier(0.16, 1, 0.3, 1)` | Breach matrix hex cell lock & row/column highlight transition        |
| `--cpk-dur-reveal` | `280ms cubic-bezier(0.16, 1, 0.3, 1)` | Cyberdeck panel & daemon console state settle                        |

- **Anti-Slop Redlines**: Never replace 45° chamfer notches with generic `rounded-2xl` SaaS pills, never render raw `#fcee0a` yellow text on light `#fffdf0` surfaces (always use `--cpk-yellow-text`), never embed copyrighted game titles or trademarks, and enforce `min-w-0` + `overflow-x-hidden` on every container so `390px` mobile screens never clip or scroll horizontally.
