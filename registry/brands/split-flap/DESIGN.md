# DESIGN.md — Split-Flap Departure Board (`split-flap`)

> Clean-room electro-mechanical concourse design system inspired by **mid-century Solari airport & railway split-flap departure boards, matte anodized timetable cabinets, and brushed aluminum concourse walls** — built for bilingual (`zh` / `en`) live flapping message boards, flight/gate dispatch workspaces, and operator terminals.

---

## 1. Aesthetic Doctrine: Electro-Mechanical Precision & Concourse Legibility

Split-Flap Departure Board turns digital schedules and live notices into **physical 40-blade split-flap cassettes mounted inside an anodized charcoal housing**. Every letter occupies a dedicated dark tile bisected by a **`1px` horizontal mechanical hinge seam** and anchored by **metallic left/right side pins**, giving unmistakable industrial rhythm without raster assets.

### Non-Negotiable Concourse Laws

1. **Pure-CSS Split-Flap Character Cells (`.flp-tile`)**: Each tile pairs an upper shaded face (`--flp-tile-top`), a slightly deeper lower face (`--flp-tile-bottom`), a crisp `1px` center axle seam (`--flp-tile-seam`), and metallic hinge pins (`--flp-tile-pin`). Because real terminal boards mount dark flap drums inside both night concourses and sunlit aluminum halls, `<FlapCabinet>` stays dark hardware in both themes.
2. **Staggered Hinge Cascade (`@keyframes flp-hinge`)**: When a flight gate updates or a user pushes a composed message, cells execute a `190ms` gravity-drop rotation (`rotateX(-86deg -> 10deg -> 0deg)`) staggered left-to-right across the word strip, creating an authentic mechanical ripple without distracting idle loops.
3. **Dual Concourse Lighting (Anodized Charcoal & Brushed Aluminum)**: Dark mode (default) renders a **Matte Anodized Charcoal Cabinet** (`#121316` / `#1b1d22` / `#24272e`); Light mode renders a **Brushed Aluminum Terminal Hall** (`#e7e9ec` / `#f3f4f6` / `#ffffff`) framing recessed dark flap bays.
4. **High-Contrast Concourse Signal Chromatics**: Glowing **Departure Yellow** (`#f5c518` on dark tiles and charcoal panels, calibrated to `#9a6f00` via `--flp-yellow-text` on brushed aluminum), **Signal Emerald** (`#22c55e` / `--flp-emerald-text`), and **Delay Coral** (`#ef4444` / `--flp-coral-text`) guarantee >= 4.5:1 WCAG AA readability across every mode.

---

## 2. Dual-Mode Color Architecture (Charcoal Cabinet & Aluminum Hall)

All surface-to-ink ratios are verified for **>= 4.5:1 WCAG AA contrast** across dark anodized panels, dark flap tiles, and brushed aluminum concourses.

| Token                 | Dark Mode (Default — Charcoal Cabinet) | Light Mode (Brushed Aluminum Hall) | Concourse Role                           |
| :-------------------- | :------------------------------------- | :--------------------------------- | :--------------------------------------- |
| `--flp-bg`            | `#121316` (Anodized Charcoal)          | `#e7e9ec` (Brushed Aluminum)       | Primary terminal wall & canvas           |
| `--flp-bg-surface`    | `#1b1d22` (Recessed Chassis)           | `#f3f4f6` (Milled Panel)           | Secondary decks, lists & filter bars     |
| `--flp-bg-elevated`   | `#24272e` (Control Console)            | `#ffffff` (Ticket Counter)         | Inspector panels & operator forms        |
| `--flp-cabinet-bezel` | `#0b0c0e` (Deep Bay Housing)           | `#181a1f` (Dark Cassette Bay)      | Recessed housing around split-flap cells |
| `--flp-tile-top`      | `#181a20` (Upper Dark Flap)            | `#1d2026` (Upper Dark Flap)        | Top half of split-flap character tile    |
| `--flp-tile-bottom`   | `#111317` (Lower Dark Flap)            | `#14161b` (Lower Dark Flap)        | Lower shaded half of character tile      |
| `--flp-ink`           | `#f1f3f7` (Terminal White)             | `#121418` (Anodized Ink)           | Headlines & primary labels (> 15:1)      |
| `--flp-ink-muted`     | `#969daa` (Concourse Gray)             | `#555c69` (Machined Slate)         | Timestamps, bay IDs & metadata (> 5.4:1) |
| `--flp-yellow-text`   | `#f5c518` (Glowing Yellow)             | `#9a6f00` (AA Ochre Ink)           | Departure highlights & active indicators |
| `--flp-emerald-text`  | `#4ade80` (Boarding Green)             | `#15803d` (Deep Signal Green)      | On-time & boarding confirmations         |
| `--flp-coral-text`    | `#ff7b7b` (Alert Coral)                | `#b91c1c` (Concourse Red)          | Delay alerts & form validation errors    |

---

## 3. Typography Stack: Condensed Bulkhead × Fixed-Pitch Flap Mono

- **Condensed Display (`--flp-font-display`)**: `"Oswald", "Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — tall, high-density concourse headings inspired by mid-century European departure halls.
- **Control Desk UI (`--flp-font-ui`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — clean bilingual scannability for flight remarks and PA logs.
- **Split-Flap Character Mono (`--flp-font-mono`)**: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace` with `tabular-nums` — ensures every character cell aligns on an exact vertical mechanical grid (`SL-402`, `09:45`, `GATE B14`).

---

## 4. `1.6px` Concourse Iconography & Mechanical Flap Modules

- **Icon Calibration (`FlapIcon`)**: `lucide-react` weighted at `1.6px` (`1.7px` at `14px`, `1.6px` at `16px–18px`, `1.5px` at `22px`) to echo backlit terminal signage and industrial toggle switches.
- **Mechanical Modules (`SplitFlapCell`, `SplitFlapWord`, `FlapCabinet`)**: Composable fixed-pitch flap rows that support uppercase ASCII characters, numeric clocks, and color-coded status tiles (`white`, `yellow`, `emerald`, `coral`) with individual cascade animation delays.

---

## 5. Mechanical Hinge Motion & Anti-Slop Redlines

| Token               | Value                                   | Purpose                                                |
| :------------------ | :-------------------------------------- | :----------------------------------------------------- |
| `--flp-dur-lamp`    | `140ms cubic-bezier(0.2, 0.85, 0.3, 1)` | Status lamp transitions, switch toggles, button states |
| `--flp-dur-flap`    | `190ms cubic-bezier(0.2, 0.85, 0.3, 1)` | Single character tile gravity-drop hinge flip          |
| `--flp-dur-cascade` | `320ms cubic-bezier(0.2, 0.85, 0.3, 1)` | Multi-row concourse wave refresh & mode shift          |

- **Anti-Slop Redlines**: Never place glowing `#f5c518` text directly onto light `#e7e9ec` aluminum backgrounds (always pair dark flap tiles or use `--flp-yellow-text`); never animate idle timetable rows in infinite loops; never omit `min-w-0` on grid/flex containers so `390px` viewports stay strictly free of horizontal overflow.
