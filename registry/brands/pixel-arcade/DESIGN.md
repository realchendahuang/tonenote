# DESIGN.md — 8-Bit Pixel Arcade / JRPG (`pixel-arcade`)

> Clean-room aesthetic movement system paying homage to **NES.css**, **8-bit Famicom/NES arcade cabinets**, **1989 DMG-01 Game Boy 4-shade olive displays**, and **golden-era JRPG menu interfaces** — engineered with pure CSS stepped pixel-notch borders, live cartridge palette switching, crisp-edge SVG sprites, and full WCAG AA bilingual (`zh` / `en`) contrast.

---

## 1. Integer Pixel Philosophy & Stepped Corner Craft

Authentic 8-bit interfaces are sculpted on an **integer pixel raster**. Rounded corners, soft Gaussian drop shadows, and smooth spring interpolation break the illusion instantly. Structure is built from four disciplined rules:

1. **Strict `0px` Border Radius Everywhere**: Every panel, button, heart container, inventory slot, dialogue box, and badge stays strictly `border-radius: 0px`.
2. **Pure CSS Stepped Pixel Corner Borders (`.pxl-frame`, `.pxl-dialog`, `.pxl-btn`)**: Instead of raster PNG nine-slices, four orthogonal `4px` `box-shadow` edges (`0 -4px`, `0 4px`, `-4px 0`, `4px 0`) naturally notch out the four `4x4px` outer corners into authentic stair-stepped pixel frames, paired with `inset 4px 4px` highlight and `inset -4px -4px` shade bevels. A matching `4px` margin keeps every frame 100% inside `min-w-0` grid tracks with **0px horizontal overflow at 390px**.
3. **Tactile Bevel Press Feedback**: Pressing a `.pxl-btn` shifts `translateY(2px)` in `0ms` (`steps(1)`) and flips its bottom-right shadow bevel to an inset top-left press shadow, mimicking a physical arcade microswitch.
4. **Crisp-Edge Vector Pixel Sprites (`shape-rendering="crispEdges"`)**: All hearts, coins, weapons, cartridges, and RPG portraits are rendered on integer SVG pixel grids (`12x12` / `16x16`) so edges stay razor-sharp on Retina and standard screens alike.

---

## 2. Live Three-Cartridge Palette System (WCAG AA+ Verified)

Rather than locking developers into a single dark skin, `pixel-arcade` adapts natively to system polarity (`AUTO`) while offering an instant **Live Cartridge Palette Switcher**:

| Token Role | NES Arcade (`.dark` / `.pxl-cart-nes`) | DMG Game Boy 4-Shade (`.pxl-cart-dmg`) | Light Pixel Manual (`:root` / `.pxl-cart-manual`) |
| :--- | :--- | :--- | :--- |
| `--pxl-bg` | `#14121d` (CRT Cabinet) | `#9bbc0f` (DMG Lightest Olive) | `#f8f5e4` (Instruction Paper) |
| `--pxl-surface` | `#1e1b2c` (Window Panel) | `#8bac0f` (DMG Mid-Light Olive) | `#efe9d2` (Manual Card) |
| `--pxl-ink` | `#f8f5e4` (`15.36:1` AAA) | `#0f380f` (`5.03:1`–`6.02:1` AA+) | `#181622` (`14.67:1`–`16.29:1` AAA) |
| `--pxl-border` | `#f8f5e4` | `#0f380f` | `#181622` |
| `--pxl-bevel-shadow` | `#0d0b14` | `#306230` (DMG Mid-Dark Shade) | `#cfc6a6` |
| `--pxl-red` / `-text` | `#e52521` (`#ffffff` ink) / `#ff5e5a` | `#0f380f` (`#9bbc0f` ink) / `#0f380f` | `#e52521` (`#ffffff` ink) / `#b51814` |
| `--pxl-gold` / `-text` | `#fbd000` (`#14121d` ink) / `#fbd000` | `#0f380f` (`#9bbc0f` ink) / `#0f380f` | `#fbd000` (`#14121d` ink) / `#7c5600` |
| `--pxl-green` / `-text` | `#43b047` (`#14121d` ink) / `#56d35a` | `#0f380f` (`#9bbc0f` ink) / `#0f380f` | `#43b047` (`#14121d` ink) / `#1a6b1f` |
| `--pxl-blue` / `-text` | `#049cd8` (`#14121d` ink) / `#4cc3ff` | `#0f380f` (`#9bbc0f` ink) / `#0f380f` | `#049cd8` (`#14121d` ink) / `#005a84` |

### Why DMG-01 Passes Strict WCAG AA
Authentic Game Boy LCD hardware only has four olive values (`#0f380f`, `#306230`, `#8bac0f`, `#9bbc0f`). Mid-dark `#306230` fails text contrast against both `#0f380f` and `#9bbc0f`, so `.pxl-cart-dmg` strictly reserves `#306230` for structural pixel bevels and borders while keeping every readable character in `#0f380f` on `#9bbc0f`/`#8bac0f` (`6.02:1` / `5.03:1`) or inverted `#9bbc0f` on `#0f380f` HUD bars (`6.02:1`).

---

## 3. Pixel Typography & Bilingual CJK Discipline

- **Display Headers (`--pxl-font-display`)**: `"Press Start 2P", "Silkscreen", "PingFang SC", "Noto Sans SC", monospace`. Because `Press Start 2P` glyphs are square and wide, keep sizes disciplined (`12px`–`20px`) with generous `line-height: 1.45` and `break-words` so mobile headers never overflow `390px`.
- **UI Labels & Controls (`--pxl-font-ui`)**: `"Silkscreen", "JetBrains Mono", "PingFang SC", "Noto Sans SC", monospace`. Crisp pixel letterforms suited for buttons, HUD counters (`1UP 048200`), and badges.
- **Dialogue & Body Prose (`--pxl-font-body`)**: `"JetBrains Mono", "PingFang SC", "Noto Sans SC", monospace`. Keeps RPG narratives, item stats, and Chinese text razor-sharp with **zero legacy Songti** fonts.

---

## 4. Signature JRPG & Arcade Primitives

1. **Chunky Pixel Hearts & Segmented Meters (`<PxlHeartRow>`, `<PxlSegmentBar>`)**: Render integer full/half/empty hearts and 8–12 discrete block segments (`MP`, `XP`, audio channels) rather than smooth linear gradients.
2. **Blinking `▶` Menu Cursor (`.pxl-blink`)**: Active menu items, save slots, and dialogue branches announce selection with a crisp `▶` triangle blinking on `steps(1, end)`.
3. **Interactive RPG Dialogue Typewriter**: Double-bordered `.pxl-dialog` housing a pixel portrait, character-by-character stepped text reveal, blinking `▼` prompt, and clickable branching choices.
4. **8-Bit Quest Inventory Grid & SRAM Save Slots**: Square `.pxl-slot` tiles with crisp SVG item sprites, instant click-to-inspect details, and 3-slot cartridge save/load state.

---

## 5. Discrete `steps()` Motion & Anti-Slop Redlines

- **Permitted Motion**: `steps(1, end)` cursor blink (`1000ms`), `steps(2, end)` 4px sprite bob (`880ms`), `steps(12, end)` meter/text reveal, and `0ms` tactile button press. Every keyframe collapses cleanly under `prefers-reduced-motion: reduce`.
- **Anti-Slop Redlines**:
  - **DO NOT** mix `border-radius > 0px`, frosted glass blur, or soft drop shadows into pixel layouts.
  - **DO NOT** put white text on `#049cd8` blue (`3.11:1` fail!) or raw `#fbd000` gold text on `#f8f5e4` Light Manual paper — always pair `#14121d` dark ink on `#049cd8`/`#fbd000`/`#43b047` fills and use `--pxl-*-text` tokens for colored labels.
  - **DO NOT** set oversized `Press Start 2P` unbroken strings that blow past `390px` mobile screens.
