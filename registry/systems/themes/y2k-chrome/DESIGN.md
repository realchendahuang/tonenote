# DESIGN.md — Y2K Chrome & Acid (`y2k-chrome`)

> Clean-room aesthetic movement system capturing **1998–2003 Millennium Metallic Avant-Garde & Acid Graphics** — multi-stop **Liquid Silver Chrome gradients**, **Iridescent Holographic Foil**, high-voltage **Acid Lime (`#ccff00`)** and **Hyper Pink (`#ff2e97` / `#c8156e`)**, sharp geometric **SVG Starburst / Orbital-Ring / Barcode** emblems, and crisp **180ms metallic shimmer** motion across both **Obsidian Dark (`#0a0b0f`)** and **Brushed-Silver Light (`#eceef3`)** modes.

---

## 1. Millennium Metallic & Acid Graphics Philosophy

Y2K Chrome & Acid rejects timid flat pastels in favor of **industrial-futurist reflectivity, rave-era zine typography, and hyper-tactile disc/hardware surfaces**:

1. **Multi-Stop Liquid Silver Chrome (`--y2k-chrome-grad`)**:
   - Authentic chrome never looks like a flat gray gradient. It requires a sharp **horizon reflection dip** simulating mirrored metal:
     `linear-gradient(135deg, #ffffff 0%, #b4c0d0 28%, #2e3746 52%, #e2e8f0 78%, #ffffff 100%)`.
   - Use this dramatic horizon gradient on outer metallic bezels (`.y2k-frame-chrome`), spinning discs, orbital badges, and chrome specimen plaques. For interactive chrome pill buttons containing text (`.y2k-btn-chrome`), raise the mid-stop to bright brushed silver (`#ffffff → #e4eaf3 → #b8c4d4 → #eef2f8`) paired strictly with `#0b0c10` obsidian ink (**10.5:1 AAA**).
2. **Iridescent Holographic Foil (`--y2k-holo-grad`)**:
   - Multi-band prismatic sheen (`#e9d5ff → #bae6fd → #a5f3fc → #d9f99d → #fbcfe8`) inspired by limited-edition CD-R sleeves, holographic security seals, and millennium apparel tags. Always pair holographic foil backgrounds with `#0b0c10` obsidian ink (**> 11.5:1 AAA**).
3. **Sharp Geometric Vector Emblems**:
   - Every key surface is punctuated by clean-room vector geometry: **8-point Y2K Starbursts**, **tilted Orbital Rings**, deterministic **Serial Barcodes**, and **beveled Chrome Pills**. Never substitute raster clipart or copyrighted Y2K brand marks.
4. **Live Chrome vs Holo Material Toggle**:
   - Users can switch surfaces live between **Liquid Silver Chrome**, **Holographic Foil**, and **Acid Edition** trims without breaking layout rhythm or text contrast.

---

## 2. Obsidian Dark vs Brushed-Silver Light & WCAG AA Contrast Discipline

Acid Lime and Hyper Pink are notorious for accessibility failures when misused. `y2k-chrome` enforces strict, mathematically verified pairings (`>= 4.5:1` AA minimum, targeting `AAA` on primary CTAs):

| Semantic Token        | Obsidian Dark (`.dark` · Default) | Brushed-Silver Light (`:root`) | Contrast Guarantee                                                          |
| :-------------------- | :-------------------------------- | :----------------------------- | :-------------------------------------------------------------------------- |
| `--y2k-bg`            | `#0a0b0f`                         | `#eceef3`                      | Base obsidian / brushed aluminum grid                                       |
| `--y2k-surface`       | `#12151e`                         | `#f7f8fb`                      | Framed metallic panel interior                                              |
| `--y2k-ink`           | `#f4f7fb`                         | `#0b0c10`                      | Primary headlines & body (`> 16:1` AAA)                                     |
| `--y2k-ink-secondary` | `#cad4e4`                         | `#272f3f`                      | Secondary descriptions (`> 10:1` AAA)                                       |
| `--y2k-ink-muted`     | `#98a6bc`                         | `#475266`                      | Technical captions & labels (`> 6.1:1` AA+)                                 |
| `--y2k-acid`          | `#ccff00`                         | `#ccff00`                      | High-voltage acid lime surface fill (`17.4:1 AAA` with `--y2k-ink-on-acid`) |
| `--y2k-ink-on-acid`   | `#0b0c10`                         | `#0b0c10`                      | Mandatory obsidian black ink on acid fills — NEVER white ink                |
| `--y2k-acid-ink`      | `#ccff00` (on dark)               | `#3c5900` (on light)           | **15.5:1 Dark / 7.1:1 Light** AA+                                           |
| `--y2k-pink-deep`     | `#c8156e`                         | `#c8156e`                      | **5.54:1 AA** solid filled pink button background                           |
| `--y2k-ink-on-pink`   | `#ffffff`                         | `#ffffff`                      | Pure white foreground ink on `--y2k-pink-deep` buttons                      |
| `--y2k-pink-ink`      | `#ff77be` (on dark)               | `#b01060` (on light)           | **7.1:1 Dark / 6.4:1 Light** AA+                                            |

> **Non-Negotiable Acid Rule**: Pair every `--y2k-acid` surface strictly with `--y2k-ink-on-acid`. On Brushed-Silver Light surfaces, never set raw neon lime as body or label text — always use `--y2k-acid-ink` (`#3c5900`).

---

## 3. Wide Geometric Typography & Vector Iconography

- **Display (`--y2k-font-display`)**: `"Syne", "Space Grotesk", "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif` — wide architectural uppercase headlines and metallic drop titles across Latin and Simplified Chinese (**zero Songti fallback**).
- **UI Sans (`--y2k-font-ui`)**: `"Space Grotesk", "Noto Sans SC", system-ui, sans-serif` — geometric precision with clean legibility for inventory specs, zine prose, and settings labels.
- **Technical Mono (`--y2k-font-mono`)**: `"JetBrains Mono", ui-monospace, monospace` with `tabular-nums` for barcode serials, catalog numbers (`TN-043`), BPM readouts, and foil angles (`135°`).
- **Iconography**: `2px` crisp geometric `lucide-react` strokes paired with bespoke SVG Starburst, Orbital Ring, Barcode, and Holographic Disc components. Every icon+text button or badge strictly uses `inline-flex items-center gap-1.5`.

---

## 4. 180ms Metallic Shimmer & Industrial Snap Motion

| Token               | Value                                  | Role                                                                             |
| :------------------ | :------------------------------------- | :------------------------------------------------------------------------------- |
| `--y2k-dur-snap`    | `140ms cubic-bezier(0.16, 1, 0.3, 1)`  | Tactile button lift (`-1px`) and press (`+1px`) with zero soft bounce            |
| `--y2k-dur-shimmer` | `180ms cubic-bezier(0.2, 0.9, 0.3, 1)` | High-speed diagonal specular flash (`y2k-shimmer-sweep`) across chrome surfaces  |
| `--y2k-dur-swap`    | `280ms cubic-bezier(0.2, 0.9, 0.3, 1)` | Live Chrome vs Holographic Foil material mode transition                         |
| `--y2k-dur-disc`    | `9000ms linear infinite`               | Steady turntable/CD platter spin (pauses via toggle or `prefers-reduced-motion`) |

---

## 5. Anti-Slop Redlines & Mobile `390px` Discipline

- **DO NOT** place `#ffffff` white ink on `#ccff00` Acid Lime or bright silver chrome pills.
- **DO NOT** approximate chrome with flat muted gray (`#9ca3af`); always show specular horizon contrast (`#ffffff → #b4c0d0 → #2e3746 → #e2e8f0`) on metallic borders and hardware emblems.
- **DO NOT** let ticker tracks, wide display titles, or `<pre>` code blocks push mobile viewports past `390px` — put `min-w-0` on every grid child, `overflow-hidden` on tickers/shells, and `whitespace-pre-wrap break-words` on spec readouts so Dark Mode never spawns bright horizontal scrollbars.
- **DO NOT** include copyrighted fashion house marks, console logos, or binary font files.
