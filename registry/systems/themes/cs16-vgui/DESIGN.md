# DESIGN.md — Retro VGUI Tactical / LAN-OPS 1.6 (`cs16-vgui`)

> Clean-room retro gaming UI movement rooted in **classic early-2000s PC tactical LAN lobbies, olive-khaki VGUI metal dialogs, 1px raised/sunken bevel geometry, server-browser ping tables, and buy-menu loadout consoles** — engineered for bilingual (`zh` / `en`) gaming tools, tournament lobbies, and utility dashboards under the clean-room identity **LAN-OPS 1.6**.

---

## 1. Aesthetic Doctrine: Stamped Olive Metal & 1px Bevel Honesty

Retro VGUI rejects rounded consumer softness and modern glassmorphism in favor of **stamped military-utility precision**. Every dialog window, button, tab strip, and server list communicates elevation purely through **strict `0px` corners**, **olive-khaki surfaces (`#4a5942` / `#3e4637`)**, **deep sunken `#2b3126` data wells**, **razor-sharp `1px` dual-tone bevels (`#889180` top-left highlight vs `#21261c` bottom-right shadow)**, and **warm brass-gold (`#c4b550`) selected headers**.

### Non-Negotiable VGUI Laws

1. **Strict `0px` Corners & Crisp `1px` Bevels**: Every dialog, tab, checkbox, button, and table well enforces `--vgu-radius: 0px`. Raised controls (`.vgu-bevel-raised`) catch light on the top and left (`#889180`) and cast a 1px shadow on the right and bottom (`#21261c`). Recessed inputs, console logs, and server list wells (`.vgu-bevel-sunken`) invert those exact edge colors.
2. **Olive Metal (`#4a5942`) × Sunken List Well (`#2b3126`)**: Dialog chrome lives on `#4a5942` and `#3e4637`, while dense tabular content (server latency rows, weapon stats, developer console output) drops cleanly into sunken `#2b3126` / `#21261c` wells.
3. **Warm Brass-Gold Active Signifiers (`#c4b550` / `#6e6210`)**: Selected tabs, active loadout categories, round budgets (`$16,000`), and connected server tags glow in warm brass-gold without neon bloom. In Light Mode, brass shifts to calibrated olive-ochre `#6e6210` to hold WCAG AA readability on khaki paper.
4. **Authentic Light Mode — Field Manual Khaki Paper**: Light Mode (`:root`) translates olive-khaki metal into printed military field-manual stock (`#e6e8de` / `#d5d9cb`) with crisp white-and-olive `1px` bevels and `#f4f5ef` sunken log sheets.

---

## 2. Dual-Mode Color Architecture (Olive VGUI Metal × Field Manual Paper)

Both modes are calibrated to enforce **>= 4.5:1 WCAG AA contrast** across primary labels, muted IP metadata, brass-gold headers, latency pills, and RCON alerts.

| Token               | `.dark` (Olive VGUI — Default) | `:root` (Field Manual Paper)   | Tactical Role                           |
| :------------------ | :----------------------------- | :----------------------------- | :-------------------------------------- |
| `--vgu-bg`          | `#2b3126` (Deep Tactical Base) | `#d5d9cb` (Clipboard Khaki)    | Outer lobby desktop canvas              |
| `--vgu-surface`     | `#4a5942` (Olive Metal Panel)  | `#e6e8de` (Field Manual Sheet) | Primary raised VGUI dialog frame        |
| `--vgu-surface-alt` | `#3e4637` (Khaki Slate)        | `#d5d9cb` (Recessed Stock)     | Inactive dialog tabs & sub-boxes        |
| `--vgu-well`        | `#2b3126` (Sunken Server Well) | `#f4f5ef` (Crisp Log Sheet)    | Server ping table, inputs & gear list   |
| `--vgu-well-deep`   | `#21261c` (Console Abyss)      | `#ecefe5` (Spec Sheet Well)    | Developer console (`~`) & meters        |
| `--vgu-bevel-light` | `#889180` (1px Top-Left Edge)  | `#ffffff` (1px Paper Edge)     | Raised top/left & sunken bottom/right   |
| `--vgu-bevel-dark`  | `#21261c` (1px Shadow Edge)    | `#7a8370` (1px Khaki Shadow)   | Raised bottom/right & sunken top/left   |
| `--vgu-ink`         | `#eef2e6` (Bone White)         | `#1d2319` (Field Charcoal)     | Headings, server names, menu labels     |
| `--vgu-ink-muted`   | `#c9d1be` (Muted Olive Mist)   | `#4b5743` (Muted Field Ink)    | Secondary map/slot/IP metadata          |
| `--vgu-gold`        | `#c4b550` (Warm Brass-Gold)    | `#6e6210` (AA Brass Ink)       | Indicators, borders, well accents       |
| `--vgu-gold-ink`    | `#e5d877` (Luminous Brass)     | `#6e6210` (AA Brass Ink)       | Small brass labels on `#4a5942` panels  |
| `--vgu-green`       | `#95e070` (Low-Ping Green)     | `#245c18` (Field Signal Green) | `< 25 ms` LAN latency & verified shield |
| `--vgu-danger`      | `#ff9485` (Alert Coral)        | `#9e231a` (Stamped Red)        | High-ping warning & RCON error copy     |

---

## 3. Compact 2000s Utility Typography

- **Dialog UI Sans (`--vgu-font-ui`)**: `"IBM Plex Sans", "Tahoma", "Verdana", "PingFang SC", "Noto Sans SC", sans-serif` — captures the unmistakable crispness of early-2000s PC game option dialogs while keeping bilingual Simplified Chinese sharp.
- **Latency & Console Mono (`--vgu-font-mono`)**: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace` with `tabular-nums` — locks ping latency (`12 ms`), player counts (`14/16`), round cash (`$16,000`), and console cvars (`cl_updaterate 101`) onto rigid vertical columns.

---

## 4. `1.75px` Tactical Iconography & Clean-Room Specimen Plates

- **Icon Calibration (`VguiIcon`)**: `lucide-react` calibrated at `1.75px` stroke width (`14px` table status flags, `16px` toolbar controls, `18px` loadout slots) to sit comfortably beside `1px` bevel borders.
- **Loadout & Crosshair Vectors**: Clean-room geometric reticle (`VguiEmblemMark`), live customizable crosshair preview well, and minimalist vector loadout silhouettes paired with chunky segmented stat bars (`Damage`, `Accuracy`, `Fire Rate`, `Mobility`).

---

## 5. Tactile Bevel Motion & Anti-Slop Redlines

| Token             | Value                  | Purpose                                         |
| :---------------- | :--------------------- | :---------------------------------------------- |
| `--vgu-dur-snap`  | `80ms linear`          | Server row highlight & dialog tab switch        |
| `--vgu-dur-pulse` | `720ms steps(2, end)`  | Chunky 3-block segmented VGUI loading indicator |
| `--vgu-dur-radar` | `1400ms steps(6, end)` | Stepped LAN subnet server-discovery sweep       |

- **Anti-Slop Redlines**: Never apply `rounded-*` corners (> `0px`), never blur surfaces with `backdrop-blur`, never render `#c4b550` directly as tiny text on light `#e6e8de` paper (always resolve through `--vgu-gold-ink`), and always constrain server browser tables inside `overflow-x-auto` sunken wells so `390px` screens remain zero-overflow.
