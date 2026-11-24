# DESIGN.md — Classic Skeuomorphism / Physical Material Craft (`skeuomorphism`)

> Clean-room open-source study honoring **authentic physical-material skeuomorphism** — bringing together hand-stitched saddle leather, brushed anodized stainless steel, warm ruled cotton stationery, and recessed glossy hardware into a cohesive modern craftsman's workbench.

---

## 1. Aesthetic Philosophy: Real-World Material Craft (Not Soft Clay, Not Matte Flatware)

Classic Skeuomorphism earns trust through **recognizable physical affordances** borrowed from enduring real-world objects — leather-bound field journals, brushed studio audio decks, archival ruled stationery, and precision brass hardware.

To avoid visual drift, distinguish Classic Skeuomorphism sharply from two sibling movements:

- **Unlike Neumorphism (`neumorphism`)**: Skeuomorphism is **never** a single monochromatic clay/silicone sheet where everything shares one uniform pastel background. Instead, it celebrates **contrasting real-world materials** assembled with realistic joinery (leather stitched over steel, brass binder clips holding cotton paper, smoked glass recessed inside machined aluminum bezels).
- **Unlike Tactile Industrial (`tactile-industrial`)**: Rather than strict matte Braun functionalism and flat bone/charcoal keycaps, Classic Skeuomorphism embraces **warm organic richness**, specular glossy curvature, cream dashed saddle-stitching, ruled linen stationery with multi-layer page edges, crimson wax/ink seals, and directional brushed metallic reflections.

---

## 2. The Four Signature Physical Materials (100% Pure CSS + Inline SVG)

Zero external raster texture files are used. Every material is synthesized procedurally in `tokens.css` with paired Light (Daylight Atelier Desk) and Dark (Nighttime Mastering Desk) polarity:

### Material I — Stitched Saddle Leather (`.skm-leather`, `.skm-leather-stitch`)

- **Light Mode (Burnished Chestnut)**: Vertical leather gradient (`#784d2d` → `#6a4326` → `#4a2c17`) layered over dual micro-pebble radial dots, crowned with a warm upper sheen (`rgba(255, 229, 194, 0.34)`) and framed by an inset **cream dashed thread seam** (`1px dashed rgba(245, 224, 190, 0.52)`) with a sunken underside drop shadow (`0 1px 0 rgba(26, 12, 4, 0.52)`).
- **Dark Mode (Espresso Hide)**: Deepened oiled hide (`#462a16` → `#3d2413` → `#26150a`) with subtle warm cream stitching (`rgba(235, 208, 168, 0.42)`).
- **Text Treatment**: Warm gold-cream foil/debossed ink (`#fbf0dc` / `#f6e9d2`) with `-1px` top shadow (`0 -1px 0 rgba(18, 8, 2, 0.85)`) achieving `> 9.5:1` contrast.

### Material II — Brushed Anodized Stainless Steel (`.skm-steel`, `.skm-letterpress`)

- **Light Mode (Satin Anodized Steel)**: Directional metallic sweep (`#eef0f3` → `#cfd4da` → `#e2e5e9` → `#bcc3cc`) paired with ultra-fine `2px` horizontal hairline brushing, crisp white top chamfer (`rgba(255,255,255,0.92)`), and bottom machined lip.
- **Dark Mode (Machined Gunmetal)**: Satin dark steel (`#3c424b` → `#2c3138` → `#343940` → `#22262b`) with fine specular top bevel (`rgba(255,255,255,0.14)`).
- **Letterpress / Embossed Text**: Etched dark charcoal `#20252c` with crisp bottom catchlight (`0 1px 0 rgba(255,255,255,0.82)`) on light steel; bright silver `#edf1f6` with deep inset top shadow (`0 -1px 0 rgba(0,0,0,0.85)`) on dark gunmetal. Corner assemblies use miniature slotted inline SVG screws (`SkmScrewHead`).

### Material III — Warm Ruled Linen / Ivory Paper (`.skm-paper`, `.skm-paper-ruled`)

- **Light Mode (Cotton Stationery)**: Warm ivory sheet (`#fdfbf3` → `#f7f1e1`) with `32px` repeating blue-slate horizontal ruling lines (`rgba(105, 146, 186, 0.28)`), classic double crimson left margin rules (`rgba(196, 72, 66, 0.38)`), and a 4-tier **stacked page-edge shadow** (`#ede6d3`, `#d8ccb2`, `#f1ead9`, `#cabca0`) that gives journals and ledgers tangible thickness.
- **Dark Mode (Aged Parchment-Slate)**: Warm charcoal-parchment (`#262420` → `#211f1b`) with low-glare ruled lines (`rgba(168, 188, 208, 0.13)`), oxidized terracotta margin rules, dark layered page edges, and high-contrast ivory ink (`#f2ece1`, `> 12.5:1`).
- **Binding Hardware**: Paired with twin-wire metallic brass binder rings (`SkmBinderRings`), top brass spring clips, and woven silk bookmark ribbons.

### Material IV — Recessed Glossy Glass & Mechanical Hardware (`.skm-glass-well`, `.skm-btn-gloss`, `.skm-chrome-thumb`, `.skm-knob-brass`)

- **Recessed Smoked Glass Wells**: Deep obsidian cavity (`#1c2026` → `#0e1014`) anchored by strong interior shadow (`inset 0 2px 6px rgba(0,0,0,0.72)`), bottom bezel rim catchlight, and a split specular upper glass reflection (`::after` at `44%` height).
- **Jewel Status LEDs (`SkmJewelLed`)**: Bezel-ringed glowing amber (`#f5a623`), emerald (`#26b864`), and ruby (`#d6403a`) domes with bright upper specular hotspots.
- **Chrome Flip Switches (`SkmChromeToggle`)**: Recessed glowing status trough paired with a radial-gradient specular spherical chrome thumb that snaps smoothly across on a weighted mechanical spring.
- **Knurled Brass & Steel Rotary Knobs (`SkmRotaryKnob`)**: Conic-gradient brushed metallic reflection cap inside a radial tick ring with discrete detent rotation and illuminated index notch.

---

## 3. Exact Color Token Architecture

| Semantic Role        | Light Mode (Daylight Desk)   | Dark Mode (Night Studio)    | Physical Craft Role                             |
| :------------------- | :--------------------------- | :-------------------------- | :---------------------------------------------- |
| **Workbench Mat**    | `#dfd7c8` (`--skm-desk-bg`)  | `#171513`                   | Warm linen / dark walnut background plane       |
| **Saddle Leather**   | `#6a4326` → `#4a2c17`        | `#3d2413` → `#26150a`       | Top nav bars, journal covers, rack side trim    |
| **Stitch Thread**    | `rgba(245, 224, 190, 0.52)`  | `rgba(235, 208, 168, 0.42)` | Inset cream saddle-stitch perimeter seam        |
| **Brushed Steel**    | `#eef0f3` → `#cfd4da`        | `#3c424b` → `#22262b`       | Instrument decks, toolbars, vault faceplates    |
| **Ivory Paper**      | `#fdfbf3` (`--skm-paper-bg`) | `#262420`                   | Ledgers, field journals, ruled notes, forms     |
| **Smoked Glass**     | `#1c2026` → `#0e1014`        | `#15181d` → `#090b0e`       | Recessed VU meters, reel counters, lock wells   |
| **Antique Brass**    | `#f1d38a` → `#8d631e`        | `#e9c674` → `#755015`       | Primary CTA domes, rotary knobs, binder rings   |
| **Amber Jewel**      | `#f5a623` (`--skm-amber`)    | `#ffba42`                   | Warm tube power, analog peak glow, active focus |
| **Emerald Jewel**    | `#26b864` (`--skm-emerald`)  | `#3cd67e`                   | Vault unlocked, synced tape, verified stamp     |
| **Ruby Jewel / Wax** | `#d6403a` (`--skm-ruby`)     | `#f05a54`                   | Record arm, wax completion seals, margin alerts |

---

## 4. Typography & Zero-Songti CJK Discipline

- **UI Display & Hardware Plates (`--skm-font-display`)**: `"Plus Jakarta Sans", "Inter", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif` — clean geometric forms that hold crisp embossed letterpress shadows on steel and leather.
- **Ruled Paper Stationery Titles (`--skm-font-paper-title`)**: `"Georgia", "Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif` — renders bookish classic `Georgia` serif exclusively for Latin journal/folio titles while Chinese glyphs cleanly resolve to `PingFang SC` / `Noto Sans SC`. **Legacy Songti (`SimSun` / `Songti SC`) is strictly prohibited on CJK UI.**
- **Body & Notes (`--skm-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif` — legible fountain-pen clarity at `13px–15px` aligned gently with ruled stationery rhythm.
- **Instrument Readouts (`--skm-font-mono`)**: `"JetBrains Mono", ui-monospace, monospace` with `tabular-nums` inside every glass VU scale, tape counter, combination tumbler, and CSS readout.

---

## 5. Embossed Hardware Iconography (`1.75px` Spec)

- Powered by `lucide-react` wrapped inside `SkmIcon`: calibrated to `1.75px` stroke width at `16px–18px` (`1.85px` at `14px`, `1.65px` at `22px`) with directional letterpress drop shadows (`embossed` on light steel, `debossed` on dark leather/glass).
- Never drop unstyled flat wireframe icons directly onto glossy bevel buttons; always give icons subtle etched depth or pair them with an illuminated jewel status pip (`SkmJewelLed`).

---

## 6. Weighted Mechanical Spring Motion Choreography

| Token               | Value                                     | Tactile Physical Behavior                                          |
| :------------------ | :---------------------------------------- | :----------------------------------------------------------------- |
| `--skm-dur-press`   | `85ms cubic-bezier(0.24, 0.9, 0.32, 1)`   | Glossy bevel & brass push-button compression (`translateY(1.5px)`) |
| `--skm-dur-detent`  | `150ms cubic-bezier(0.22, 1.18, 0.36, 1)` | Knurled rotary knob step with subtle mechanical detent catch       |
| `--skm-dur-switch`  | `210ms cubic-bezier(0.22, 1.18, 0.36, 1)` | Chrome toggle flip with weighted ~4% spring settle                 |
| `--skm-dur-reveal`  | `280ms cubic-bezier(0.22, 1.18, 0.36, 1)` | Silk bookmark switch, wax stamp impression, vault latch unlock     |
| `skm-jewel-breathe` | `2400ms ease-in-out infinite`             | Subtle incandescent filament warmth on armed amber/emerald jewels  |

Honor `prefers-reduced-motion: reduce` by collapsing transitions and disabling continuous reel/filament loops.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** flatten surfaces into single-color soft-clay Neumorphism or flat wireframe Tailwind cards — every container must commit to a concrete physical material (Leather, Brushed Steel, Ruled Paper, or Smoked Glass).
- **DO NOT** import external raster texture `.png`/`.jpg` URLs or proprietary Apple/Braun/Moleskine trademarks — synthesize all textures, screws, stitching, and rings cleanly in pure CSS and inline SVG.
- **DO NOT** set CJK Chinese UI headings in Songti — pair Georgia strictly for Latin paper titles with PingFang SC / Noto Sans SC fallback.
- **DO NOT** sacrifice contrast for nostalgia — never put muddy brown text on dark chestnut leather or pale gray text on brushed steel; maintain crisp `>= 4.5:1` (target `>= 7:1`) contrast in both Light and Dark modes.
- **DO NOT** let horizontal hardware bays overflow `390px` viewports — enforce `min-w-0` on every grid child and wrap/stack physical controls cleanly on narrow screens.
