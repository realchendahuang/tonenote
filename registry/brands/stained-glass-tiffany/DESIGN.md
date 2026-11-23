# DESIGN.md — Stained Glass Tiffany (`stained-glass-tiffany`)

> Clean-room architectural leaded stained glass and backlit clerestory light visual movement honoring **Gothic cathedral rose windows, Chartres cobalt and gold-ruby glazing, Art Nouveau Tiffany Favrile glassmaking, and H-profile lead came joinery** — engineered around four mathematically calibrated jewel pigments (**Chartres Sapphire**, **Favrile Emerald**, **Tiffany Honey Amber**, and **Clerestory Ruby**) framed inside crisp dark `#16161a` lead came mullions (`--stg-came`), stacking-isolated gallery backlight glows (`isolation: isolate; z-index: -1; pointer-events: none`), pure-SVG geometric rosette dividers (`<StgRosetteDivider>`), and authentic dual-polarity lighting spanning **Cathedral Gallery Backlit Dark (`.dark` default: `#111116` / `#1c1d26`)** and **Sunlit Clerestory Limestone Light (`:root`: `#f4f1ea` / `#fcfbf8`)** inside the fictional **Atelier Verrière Lumière**（琉璃彩窗工坊 · `VRR-1895-CAME`）architectural glass restoration studio.

---

## 1. Philosophy & Visual Thesis: Architectural Leaded Stained Glass, Distinct from Frosted Glassmorphism & Rainbow Aurora

For eight centuries, architectural stained glass has solved one of visual design's hardest optical problems: how to present saturated jewel color — cobalt blue, ferrous emerald, silver-stained honey amber, and colloidal gold ruby — inside a calm, architectural composition without visual chaos or muddy chromatic bleed. The secret of master glaziers from twelfth-century Chartres to late-nineteenth-century Tiffany Studios was never color alone; it was **structural darkness**. Thick, matte `#16161a` H-profile lead cames and soldered copper-foil seams physically quarantine each luminous glass pane, giving the human eye crisp geometric anchors while heightening the perceived brilliance of transmitted light.

**Stained Glass Tiffany** translates that authentic architectural craft into a tactile-optical interface system that stands clearly apart from every neighboring glass and chromatic movement:

- **Distinct from Spatial Vision Glass (`spatial-vision-glass`)**: Spatial computing glass depends on neutral monochrome `24px` frosted translucency, floating borderless `28px` squircle windows, and whisper-thin `1px` specular white rims. Stained Glass Tiffany rejects hazy neutral translucency in favor of **crisp opaque-backed jewel panes separated by solid `2px` architectural `#16161a` lead came mullions (`--stg-came`)**, calibrated `10px` mitered architectural pane radii (`--stg-radius-pane`), and explicit metallic-oxide jewel color roles (sapphire, emerald, amber, ruby) with engraved Roman serif headings (`Cinzel` + `Noto Serif SC`).
- **Distinct from Aurora Glassmorphism (`aurora-glass`)**: Ambient aurora templates blur giant neon violet, cyan, and magenta blobs seamlessly behind semi-transparent white cards, allowing colors to bleed into one another and eroding caption contrast whenever gradients shift behind text. Stained Glass Tiffany **never lets jewel hues bleed unchecked across adjacent panes**. Every color compartment is boxed cleanly by `--stg-came` (`#16161a`), every interior backlight pseudo-element (`.stg-pane::before`) is locked behind content via `isolation: isolate`, `z-index: -1`, and `pointer-events: none`, and every single jewel surface — whether solid filled or soft-tinted — clears strict WCAG 2.1 AA (`>= 5.11:1`).
- **Distinct from Cyber Bioluminescent (`cyber-bioluminescent`) & Neon Cyberpunk**: Sci-fi bioluminescent interfaces rely on electric neon cyan (`#2cf6df`) and glowing sonar instrumentation over deep oceanic blue-black. Stained Glass Tiffany is rooted in **cathedral stonework, hand-blown mineral oxides, warm backlit ivory (`#f7f4ec`), and sunlit limestone (`#f4f1ea`)**. Its glow behaves like daylight passing through annealed glass in a museum gallery rather than digital plasma or LED tubes.
- **Distinct from Neo-Brutalist Comic Panels**: While both systems employ crisp dark structural outlines, neo-brutalist layouts use harsh `4px` offset drop shadows, flat acid primary fills, and aggressive raw grotesque type. Stained Glass Tiffany uses **refined `2px` architectural lead cames (`--stg-came-width: 2px`)**, delicate interior glass bevel highlights (`--stg-came-highlight`), serene clerestory gallery depth shadows (`--stg-shadow-pane`), geometric rose-window tracery dividers, and monumental serif proportions.

### Five Non-Negotiable Atelier Verrière Architectural Laws

1. **Crisp `#16161a` Lead Came Mullions Partition Every Major Plane**: Every primary panel (`<StgLeadedPane>`), jewel mosaic grid (`.stg-came-grid`), filled jewel button, and rosette medallion is bounded by `--stg-came` (`#16161a`). In Cathedral Gallery Backlit Dark mode (`.dark`), `--stg-shadow-pane` pairs that `#16161a` border with a subtle outer tin-lead seam (`0 0 0 1px var(--stg-border)`) and an interior `1px` beveled glass glint (`inset 0 1px 0 var(--stg-came-highlight)`) so the lead armature reads crisply against the `#111116` nave canvas. In Sunlit Clerestory Limestone Light mode (`:root`), the same `#16161a` lead mullion cuts a razor-sharp architectural silhouette across warm `#fcfbf8` glass panes and `#f4f1ea` limestone walls.
2. **Stacking-Isolated Gallery Backlight (`isolation: isolate` + `z-index: -1` + `pointer-events: none`)**: Decorative backlight gradients inside `.stg-pane` and `.stg-pane-active` must NEVER render in front of copy, darken inputs, or steal pointer events. By declaring `position: relative; isolation: isolate; overflow: hidden;` on the pane container and placing `.stg-pane::before` at `z-index: -1` with `pointer-events: none` and controlled translucent alpha (`0.08`–`0.13`), the gallery light illuminates strictly between the solid card base (`--stg-bg-card`) and foreground typography.
3. **Four Authentic Metallic-Oxide Jewel Panes — All Verified >= 5.11:1 WCAG 2.1 AA**: Each of the four cathedral glass pigments carries dedicated stroke, text, solid fill, hover, foreground-on-fill, soft wash, and backlight tokens:
   - **Chartres Sapphire** (`CoO` Cobalt Oxide): authoritative primary craft action, active vault controls, and archival indices.
   - **Favrile Emerald** (`FeO + CuO` Iron-Copper): verified conservation locks, calibrated transmittance status, and cloister harmony.
   - **Tiffany Honey Amber** (`AgNO₃` Silver Stain): luminous golden warmth paired with deep dark lead ink (`#111116` dark / `#16161a` light) on solid fills so amber glows like real sunlit honey glass instead of muddy brown, while `--stg-amber-text` (`#ffd170` dark / `#733a00` light) guarantees crisp reading on card interiors.
   - **Clerestory Ruby** (`AuCl₃ + Cu₂O` Gold-Copper Ruby): ceremonial focal emphasis, fracture conservation markers, and accessible `role="alert"` validation errors.
4. **Pure-SVG Geometric Rose-Window Tracery Over Heavy Bitmaps**: Visual ornament comes exclusively from crisp inline vector geometry — `<StgRosetteMark>` emblems, `<StgRosetteDivider>` horizontal tracery rules, H-came joinery cross-sections, and interactive twelve-petal rose windows — bound strictly to `--stg-*` CSS tokens so every graphic adapts seamlessly between dark gallery, sunlit limestone, and live jewel spotlights.
5. **Zero Opacity Attenuation on Readable Text**: Never dim labels, table counts, secondary notes, or active jewel text using CSS `opacity` utilities. Contrast hierarchy is governed exclusively by calibrated opaque ink tokens (`--stg-ink`, `--stg-ink-sub`, `--stg-ink-muted`, `--stg-on-sapphire`, `--stg-on-emerald`, `--stg-on-amber`, `--stg-on-ruby`, and the four `-text` jewel inks).

---

## 2. Color & Surface Hierarchy: Cathedral Gallery Backlit Dark (`.dark`) & Sunlit Clerestory Limestone Light (`:root`)

All design tokens reside exclusively inside the `--stg-*` namespace in `tokens.css`, declaring explicit `color-scheme: light;` on `:root` and `color-scheme: dark;` on `.dark` (the default cathedral gallery mode). Notice how the structural lead came (`--stg-came: #16161a`) acts as a constant architectural anchor across both polarities while the surrounding stonework, glass interiors, inks, and jewel backlights recalibrate completely for optimal reading ergonomics.

| Token (`tokens.css`)   | `.dark` Cathedral Gallery (Default)         | `:root` Sunlit Clerestory Light             | Architectural Stained-Glass Role                                          |
| :--------------------- | :------------------------------------------ | :------------------------------------------ | :------------------------------------------------------------------------ |
| `--stg-bg`             | `#111116` (Cathedral Gallery Nave)          | `#f4f1ea` (Sunlit Clerestory Limestone)     | Root viewport gallery backdrop (`.stg-root`)                              |
| `--stg-bg-deep`        | `#0b0b0f` (Lead Foundry Recess)             | `#e9e4d9` (Carved Limestone Well)           | Recessed SVG preview bays, inputs, CLI bars & JSON wells (`.stg-well`)    |
| `--stg-bg-card`        | `#1c1d26` (Backlit Leaded Panel Interior)   | `#fcfbf8` (Sunlit Translucent Glass Pane)   | Primary leaded stained-glass container surface (`.stg-pane`)              |
| `--stg-bg-surface`     | `#232531` (Secondary Clerestory Tray)       | `#efebe1` (Limestone Sill Tray)             | Metric tiles, filter tracks, toggle off-tracks & note boxes (`.stg-tray`) |
| `--stg-bg-active`      | `#2a2d3d` (Selected Backlit Ledger Row)     | `#e3ddd0` (Selected Limestone Ledger Row)   | Active selected restoration table row & high-emphasis tray                |
| `--stg-came`           | `#16161a` (Architectural Lead Came)         | `#16161a` (Architectural Lead Came)         | Constant `2px` lead came mullion border framing every glass pane          |
| `--stg-came-highlight` | `rgba(255, 250, 238, 0.14)`                 | `rgba(255, 255, 255, 0.82)`                 | Subtle `1px` specular bevel along interior glass edge inside lead came    |
| `--stg-ink`            | `#f7f4ec` (Warm Backlit Cathedral Ivory)    | `#16161a` (Deep Lead Mullion Ink)           | Primary monumental headings, active titles & primary metric values        |
| `--stg-ink-sub`        | `#d9d4c7` (Lead-Framed Parchment Light)     | `#2f2e36` (Weathered Slate Ink)             | Editorial conservation notes, table body copy & control labels            |
| `--stg-ink-muted`      | `#b8b2a6` (AA Warm Pewter Caption)          | `#4b4952` (AA Limestone Charcoal Caption)   | Archive metadata, oxide formulas, units & helper text (`>= 6.46:1`)       |
| `--stg-border`         | `#34374a` (Secondary Tin-Lead Seam)         | `#cbc3b2` (Limestone Mortar Hairline)       | Subtle tray borders, outer dark lead bezel & rosette divider rules        |
| `--stg-border-strong`  | `#535874` (Highlighted Solder Joint)        | `#6c665c` (Darkened Lead Frame Edge)        | Interactive input frames, outlined buttons & off-state switch rims        |
| `--stg-border-faint`   | `#252736` (Delicate Caming Divider)         | `#dfd8c9` (Delicate Sill Seam)              | Table row rules and quiet interior card separators                        |
| `--stg-sapphire`       | `#5ea8ff` (Backlit Cobalt Highlight)        | `#184799` (Chartres Cobalt Rim)             | Sapphire focus ring, badge border & SVG medallion highlight               |
| `--stg-sapphire-text`  | `#9acbff` (AA Luminous Sapphire Ink)        | `#143d85` (AA Deep Chartres Sapphire Ink)   | Readable sapphire labels, serial codes & soft sapphire badges             |
| `--stg-sapphire-fill`  | `#1d4ea8` (w/ `#fcfaf5` ink)                | `#184799` (w/ `#fcfbf8` ink)                | Solid filled sapphire jewel pane & primary CTA (`--stg-on-sapphire`)      |
| `--stg-sapphire-hover` | `#245dc2` (Lifted Backlit Sapphire)         | `#133a7d` (Deepened Clerestory Sapphire)    | Hover fill for solid sapphire jewel controls (`>= 5.89:1`)                |
| `--stg-on-sapphire`    | `#fcfaf5` (Pure Backlit Ivory)              | `#fcfbf8` (Sunlit Alabaster White)          | Guaranteed high-contrast foreground text on filled sapphire panes         |
| `--stg-sapphire-soft`  | `rgba(56, 132, 245, 0.16)`                  | `rgba(24, 71, 153, 0.11)`                   | Translucent soft-tinted sapphire glass wash for badges & soft panes       |
| `--stg-sapphire-glow`  | `radial-gradient(... rgba(56,132,245,.13))` | `radial-gradient(... rgba(24,71,153,.08))`  | Stacking-isolated sapphire backlight inside `.stg-pane::before`           |
| `--stg-emerald`        | `#38d9a9` (Backlit Favrile Rim)             | `#0a5e43` (Cloister Emerald Rim)            | Emerald focus border, badge perimeter & verified icon stroke              |
| `--stg-emerald-text`   | `#6ef0be` (AA Luminous Emerald Ink)         | `#085038` (AA Deep Cloister Emerald Ink)    | Readable emerald status badges, transmittance stats & success banners     |
| `--stg-emerald-fill`   | `#0c694b` (w/ `#fcfaf5` ink)                | `#0a5e43` (w/ `#fcfbf8` ink)                | Solid filled emerald jewel pane & CTA (`--stg-on-emerald`)                |
| `--stg-emerald-hover`  | `#0f7a57` (Lifted Favrile Emerald)          | `#084c36` (Deepened Cloister Emerald)       | Hover fill for solid emerald jewel controls (`>= 5.11:1`)                 |
| `--stg-on-emerald`     | `#fcfaf5` (Pure Backlit Ivory)              | `#fcfbf8` (Sunlit Alabaster White)          | Guaranteed high-contrast foreground text on filled emerald panes          |
| `--stg-emerald-soft`   | `rgba(24, 189, 134, 0.15)`                  | `rgba(10, 94, 67, 0.11)`                    | Translucent soft-tinted emerald wash for verified banners & badges        |
| `--stg-emerald-glow`   | `radial-gradient(... rgba(24,189,134,.12))` | `radial-gradient(... rgba(10,94,67,.08))`   | Stacking-isolated emerald backlight inside `.stg-pane::before`            |
| `--stg-amber`          | `#f2be5c` (Backlit Honey Gold Rim)          | `#854500` (Burnished Silver-Stain Rim)      | Amber border, solar elevation indicator & badge perimeter                 |
| `--stg-amber-text`     | `#ffd170` (AA Luminous Honey Amber)         | `#733a00` (AA Deep Burnished Amber Ink)     | Readable amber headings, soft amber badges & solar photometry tags        |
| `--stg-amber-fill`     | `#eab042` (w/ `#111116` lead ink)           | `#e5a32b` (w/ `#16161a` lead ink)           | Solid luminous Tiffany honey-amber glass pane (`--stg-on-amber`)          |
| `--stg-amber-hover`    | `#f2be5c` (Brightened Backlit Amber)        | `#d4921c` (Warmed Sunlit Amber)             | Hover fill for solid honey-amber controls (`>= 6.81:1`)                   |
| `--stg-on-amber`       | `#111116` (Cathedral Lead Dark Ink)         | `#16161a` (Architectural Lead Ink)          | High-contrast dark lead ink specifically calibrated for luminous amber    |
| `--stg-amber-soft`     | `rgba(234, 176, 66, 0.15)`                  | `rgba(133, 69, 0, 0.11)`                    | Translucent soft-tinted amber wash behind badges & sunlit callouts        |
| `--stg-amber-glow`     | `radial-gradient(... rgba(234,176,66,.11))` | `radial-gradient(... rgba(180,112,16,.09))` | Stacking-isolated honey-amber backlight inside `.stg-pane::before`        |
| `--stg-ruby`           | `#ff6b8b` (Backlit Rose Ruby Rim)           | `#9e1632` (Cathedral Ruby Rim)              | Ruby alert input border, fracture badge rim & rose window accent          |
| `--stg-ruby-text`      | `#ffa3b3` (AA Luminous Ruby Rose Ink)       | `#8f132c` (AA Deep Flashed Ruby Ink)        | Readable ruby `role="alert"` validation copy & ruby glass labels          |
| `--stg-ruby-fill`      | `#a31b37` (w/ `#fcfaf5` ink)                | `#9e1632` (w/ `#fcfbf8` ink)                | Solid filled cathedral ruby jewel pane & CTA (`--stg-on-ruby`)            |
| `--stg-ruby-hover`     | `#b82040` (Lifted Backlit Ruby)             | `#821028` (Deepened Flashed Ruby)           | Hover fill for solid ruby jewel controls (`>= 6.07:1`)                    |
| `--stg-on-ruby`        | `#fcfaf5` (Pure Backlit Ivory)              | `#fcfbf8` (Sunlit Alabaster White)          | Guaranteed high-contrast foreground text on filled ruby panes             |
| `--stg-ruby-soft`      | `rgba(235, 68, 102, 0.16)`                  | `rgba(158, 22, 50, 0.11)`                   | Translucent soft-tinted ruby wash for alert callouts & badges             |
| `--stg-ruby-glow`      | `radial-gradient(... rgba(235,68,102,.13))` | `radial-gradient(... rgba(158,22,50,.08))`  | Stacking-isolated ruby backlight inside `.stg-pane::before`               |
| `--stg-accent`         | `var(--stg-sapphire-fill)`                  | `var(--stg-sapphire-fill)`                  | Canonical primary accent bridge paired with `--stg-on-accent`             |
| `--stg-jewel`          | `var(--stg-sapphire)` (default channel)     | `var(--stg-sapphire)` (default channel)     | Live-switchable spotlight border, focus outline & rosette centerpiece     |
| `--stg-jewel-text`     | `var(--stg-sapphire-text)`                  | `var(--stg-sapphire-text)`                  | Live-switchable AA spotlight ink across `.stg-jewel-*` scopes             |
| `--stg-jewel-fill`     | `var(--stg-sapphire-fill)`                  | `var(--stg-sapphire-fill)`                  | Live-switchable active jewel fill paired with `--stg-on-jewel`            |
| `--stg-jewel-hover`    | `var(--stg-sapphire-hover)`                 | `var(--stg-sapphire-hover)`                 | Live-switchable active jewel hover fill                                   |
| `--stg-jewel-soft`     | `var(--stg-sapphire-soft)`                  | `var(--stg-sapphire-soft)`                  | Live-switchable soft translucent jewel background wash                    |
| `--stg-jewel-glow`     | `var(--stg-sapphire-glow)`                  | `var(--stg-sapphire-glow)`                  | Live-switchable gallery backlight gradient inside `.stg-pane::before`     |
| `--stg-gallery-wash`   | Multi-jewel subtle nave ambient light       | Warm sunlit clerestory refraction wash      | Root canvas architectural light field on `.stg-root` (non-text)           |
| `--stg-shadow-pane`    | Deep shadow + `1px` bezel + inner glint     | Soft limestone shadow + interior bevel      | Structural depth framing around every leaded glass panel                  |
| `--stg-shadow-halo`    | `0 0 28px -8px rgba(94, 168, 255, 0.24)`    | `0 14px 30px -14px rgba(22, 22, 26, 0.28)`  | Focused gallery illumination aura reserved for `.stg-pane-active`         |
| `--stg-rosette-line`   | `rgba(217, 212, 199, 0.34)`                 | `rgba(22, 22, 26, 0.42)`                    | Delicate geometric stone-tracery stroke inside `<StgRosetteDivider>`      |

### Surface Pairing & Elevation Discipline

- **Gallery Nave → Leaded Pane → Tray → Recessed Well**: Every view begins on `.stg-root` (`--stg-bg` layered softly with `--stg-gallery-wash`). Primary glass sections sit inside `<StgLeadedPane>` (`.stg-pane` / `.stg-pane-active` backed by `--stg-bg-card` and framed by `2px solid var(--stg-came)`). Secondary sub-cards, filter tracks, and metric tiles step onto `.stg-tray` (`--stg-bg-surface` with `--stg-border`). Interactive SVG rose windows, text inputs, terminal archive commands, and live calibration JSON previews sink cleanly into `.stg-well` (`--stg-bg-deep`).
- **Live Four-Jewel Spotlight Modifiers**: Wrapping a viewport or an individual `<StgLeadedPane>` in `.stg-jewel-sapphire`, `.stg-jewel-emerald`, `.stg-jewel-amber`, or `.stg-jewel-ruby` seamlessly retargets `--stg-jewel`, `--stg-jewel-text`, `--stg-jewel-fill`, `--stg-jewel-hover`, `--stg-on-jewel`, `--stg-jewel-soft`, and `--stg-jewel-glow` without altering contrast guarantees or forcing inline hex overrides.
- **Filled Jewel Panes vs. Soft-Tinted Panes**: When rendering a rich **filled jewel pane** (such as a mosaic grid cell in `.stg-came-grid`, an active jewel button, or an inspector title banner), ALWAYS pair `--stg-sapphire-fill` with `--stg-on-sapphire`, `--stg-emerald-fill` with `--stg-on-emerald`, `--stg-amber-fill` with `--stg-on-amber` (dark lead ink!), and `--stg-ruby-fill` with `--stg-on-ruby`. When rendering a **soft-tinted pane or badge** over `--stg-bg-card` or `--stg-bg-active`, ALWAYS pair `--stg-sapphire-soft` with `--stg-sapphire-text`, `--stg-emerald-soft` with `--stg-emerald-text`, `--stg-amber-soft` with `--stg-amber-text`, and `--stg-ruby-soft` with `--stg-ruby-text`.

---

## 3. Typography & CJK Discipline: Cinzel × Noto Serif SC × Plus Jakarta Sans × IBM Plex Mono

Architectural stained glass balances monumental carved inscriptions on cathedral stone with the precise technical tables of modern conservation laboratories. Stained Glass Tiffany expresses that pairing through five open-source Google Font families injected dynamically via `brand.json` (`fontImportUrls`, zero CSS `@import`) with complete Simplified Chinese fallbacks declared directly inside `tokens.css`:

- **Monumental Cathedral Display Serif (`--stg-font-display`)**: `"Cinzel", "Noto Serif SC", "Songti SC", "STSong", Georgia, serif` (`.stg-display`). Cinzel captures classical chiseled Roman proportions reminiscent of cathedral lancet cartouches and Art Nouveau exhibition plaques, while `Noto Serif SC` provides crisp, high-dignity Song-dynasty serif strokes for Simplified Chinese titles (`琉璃彩窗工坊`, `玫瑰花窗采光与金属氧化物工坊`).
- **Atelier Editorial UI Sans (`--stg-font-ui`)**: `"Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`. Open humanist geometry ensures conservation descriptions, switch helpers, and multi-column table descriptions remain effortlessly legible at `12.5px–14.5px` inside dark backlit bays and sunlit limestone frames alike.
- **Glazier Archive & Oxide Monospace (`--stg-font-mono`)**: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace` (`.stg-mono`, `font-variant-numeric: tabular-nums`). Aligns archive serial numbers (`VRR-1895-CAME`, `VRR-1215-01`), lead H-came dimensions (`6.0 mm H-Came`), kiln firing temperatures (`1,180 °C`), solar angles (`48°`), and daylight transmittance percentages (`79%`) cleanly without horizontal jitter.

| Typographic Role                   | Font Variable        | Size / Leading             | Weight    | Bilingual CJK & Architectural Guidance                                            |
| :--------------------------------- | :------------------- | :------------------------- | :-------- | :-------------------------------------------------------------------------------- |
| **Gallery Pavilion Hero H1**       | `--stg-font-display` | `28px–36px` / `1.15`       | `700`     | Slight `0.015em` Latin tracking for Cinzel poise; natural `0` tracking for Hanzi  |
| **Section & Panel Title H2**       | `--stg-font-display` | `16px–24px` / `1.25`       | `700`     | Anchor beneath uppercase `--stg-font-mono` archive eyebrow (`ATELIER VERRIÈRE`)   |
| **Plate & Inspector Heading H3**   | `--stg-font-display` | `15.5px–18px` / `1.3`      | `700`     | Inside filled jewel banners, inherit `--stg-on-sapphire` / `--stg-on-amber` ink   |
| **Conservation Body Prose**        | `--stg-font-ui`      | `13px–14.5px` / `1.68–1.7` | `400–500` | Constrain editorial paragraphs to `56ch`; ensure `min-w-0` on flex/grid wrappers  |
| **Ledger Values & Oxide Formulas** | `--stg-font-mono`    | `11.5px–15px` / `1.5`      | `500–700` | Strict `tabular-nums`; keep chemical formulas (`CoO`, `AgNO₃`, `AuCl₃`) verbatim  |
| **Archive CLI & Calibration JSON** | `--stg-font-mono`    | `11.5px–12px` / `1.65–1.7` | `400–500` | Always enclose inside `.stg-well overflow-x-auto` so narrow screens never stretch |
| **Jewel Badges & Rosette Labels**  | `--stg-font-mono`    | `10.5px–11px` / `1.2`      | `600`     | Use `uppercase` + `tracking-[0.12em]` only on Latin tags; keep CJK unspaced       |

### Bilingual CJK & Glazier Notation Guardrails

1. **Harmonize Cinzel with Noto Serif SC**: Because `Cinzel` is an all-caps classical Roman display face in Latin while `Noto Serif SC` renders square Hanzi glyphs at full height, pair them at `font-weight: 600–700` with `line-height: 1.15–1.25` so mixed headings (`琉璃彩窗工坊 · Atelier Verrière`) sit visually balanced along a shared optical baseline.
2. **Never Track Out Simplified Chinese**: Wide uppercase tracking (`tracking-[0.12em]` to `tracking-[0.14em]`) belongs strictly on compact Latin archive headers (`ATELIER VERRIÈRE LUMIÈRE`, `FOUR-JEWEL LEADED MATRIX`, `LIVE JSON`). Chinese headings, filter chips, and conservation notes must keep default letter spacing so dense characters (`沙特尔北翼钴蓝高窗`, `银染蜂蜜琥珀蔓藤长窗`) stay cohesive.
3. **Preserve Historical Oxide & Glazier Terminology**: Render metallic oxide formulas (`CoO`, `FeO + CuO`, `AgNO₃`, `AuCl₃`), lead profile standards (`6.0 mm H-Came`, `4.5 mm Copper Foil`), SI photometric units (`lx`, `°C`, `K`, `mm`), and restoration vault codes (`VRR-1895-CAME`) in authentic technical monospace alongside clear Simplified Chinese craft annotations.

---

## 4. Layout Rhythm, Lead Came Architectural Grid & `390px` Mobile Safety

A real cathedral stained-glass window is an engineered load-bearing composition: major iron saddle bars and thick `2px` lead cames establish rhythm, geometric rose medallions punctuate transitions between bays, and smaller panes snap neatly into regular structural modules. Stained Glass Tiffany carries that exact architectural discipline from widescreen `1160px` museum stages down to `390px` mobile screens.

1. **Centered Gallery Pavilion (`max-w-[1160px]`)**: Mount `.stg-root` paired with the active jewel spotlight modifier (`.stg-jewel-sapphire`, `.stg-jewel-emerald`, `.stg-jewel-amber`, or `.stg-jewel-ruby`) plus `min-h-full w-full overflow-x-hidden`. Inside, center content within `mx-auto max-w-[1160px] px-4 py-6 sm:px-8 sm:py-9` using balanced `space-y-5` or `space-y-6` vertical cadence.
2. **Architectural Lead Came Mosaic Grid (`.stg-came-grid`)**: When displaying adjacent filled jewel panes (such as the four-jewel AA matrix in `primitives.tsx` or the 2×2 clickable pigment grid in `examples/landing.tsx`), apply `.stg-came-grid` (`background-color: var(--stg-came); border: var(--stg-came-width) solid var(--stg-came); border-radius: var(--stg-radius-arch)`) combined with CSS Grid `gap-[2px]`. The container background itself renders razor-sharp `2px` `#16161a` interior mullions between every colored glass pane — mimicking authentic soldered lead joints with zero double-border thickness errors.
3. **Mitered Architectural Corner Scale**:
   - Outer leaded mosaic frames (`.stg-came-grid`): `--stg-radius-arch` (`14px`)
   - Primary leaded glass panels (`<StgLeadedPane>`): `--stg-radius-pane` (`10px`)
   - Controls, inputs, recessed wells, and trays (`.stg-tray`, `.stg-well`): `--stg-radius-ctrl` (`8px`)
   - Status badges and switch tracks: `--stg-radius-pill` (`999px`)
   - Lead mullion structural thickness: `--stg-came-width` (`2px`)
4. **Rosette Section Punctuation (`<StgRosetteDivider>`)**: Separate major architectural bands (hero stage → archive plates, filter bar → restoration table, vault header → dual auth/calibration columns) with `<StgRosetteDivider>` rather than plain gray horizontal lines. The centered pure-SVG four-jewel rosette anchors page rhythm without consuming excessive vertical height.
5. **`390px` & `540px` Mobile Zero-Overflow Checklist**:
   - Every scene root enforces `min-h-full w-full overflow-x-hidden`.
   - Every CSS Grid column (`lg:col-span-7`, `lg:col-span-5`, `lg:col-span-8`, `lg:col-span-4`, `lg:col-span-6`) and flex header wrapper includes `min-w-0` so long archive serials, bilingual titles, and CLI strings never push past `390px`.
   - Multi-column conservation ledgers (`examples/workspace.tsx`) place `<table className="w-full min-w-[560px]">` strictly inside `<div className="overflow-x-auto">`.
   - Archive CLI strings (`examples/landing.tsx`), live photometry logs (`examples/content-or-chat.tsx`), and live JSON configuration snapshots (`examples/auth-and-settings.tsx`) always scroll cleanly inside `.stg-well overflow-x-auto`.
   - `<StgJewelFilterBar>`, `<StgTabs>`, and action button groups all declare `flex-wrap` with `gap-1.5` or `gap-2.5` so controls wrap comfortably on narrow viewports.

---

## 5. Component Rules, 7-State Boundaries & Clerestory Light Motion

### Canonical Stained-Glass Primitives (`primitives.tsx`)

- **`<StgLeadedPane>`**: Primary architectural stained-glass container rendering `.stg-pane` or `.stg-pane-active` (stacking-isolated backlight glow via `isolation: isolate; z-index: -1; pointer-events: none`), topped by a `6px` four-jewel lead-came transom strip (`showTransom`). Also supports `filled` + `jewel` mode for rich solid-colored jewel glass panes with guaranteed `--stg-on-sapphire` / `--stg-on-emerald` / `--stg-on-amber` / `--stg-on-ruby` contrast.
- **`<StgRosetteMark>`**: Pure-SVG four-petal architectural rose-window emblem framed in `--stg-came` (`#16161a`), shifting its center cabochon dynamically to `--stg-jewel`.
- **`<StgRosetteDivider>`**: Pure-SVG horizontal geometric tracery separator uniting sapphire, ruby, amber, and emerald diamond lozenges around a central lead-framed rosette with an optional monospace archive label.
- **`<StgJewelFilterBar>`**: Interactive 4-jewel spotlight and pigment filter bar (`sapphire`, `emerald`, `amber`, `ruby`, plus optional `includeAll` mode and item counters) rendered with explicit `aria-pressed` states and zero text opacity dimming.
- **`<StgButton>`**, **`<StgBadge>`**, **`<StgInput>`**, **`<StgToggle>`**, **`<StgTabs>`**, **`<StgIcon>`**, **`<StgSpinner>`**: Complete 7-state accessible control suite bound strictly to `--stg-*` variables and calibrated `1.65px` leaded-tracery icon stroke (`--stg-icon-stroke: 1.65`).

### Strict 7-State Interactive Matrix

| Control State        | Visual & Accessibility Implementation                                                                                                                                                                                                                                  |
| :------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Default**          | Filled jewel buttons pair `2px` `--stg-came` borders with `--stg-jewel-fill` / `--stg-sapphire-fill` / `--stg-emerald-fill` / `--stg-amber-fill` / `--stg-ruby-fill` and calibrated `--stg-on-*` ink; outline buttons rest on `--stg-bg-card` + `--stg-border-strong`. |
| **Hover**            | Smooth `150ms` (`--stg-dur-fast`) illumination glide (`--stg-ease-cathedral`) transitioning solid jewel fills to `--stg-jewel-hover` (verified `>= 5.11:1`), and ledger rows gently to `--stg-bg-surface`.                                                             |
| **Focus-Visible**    | Mandatory high-contrast `2px` keyboard ring (`focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stg-jewel)]`), or inset `--stg-ink` outline inside edge-to-edge `.stg-came-grid` mosaic tiles.                                       |
| **Active / Pressed** | Measured architectural press settle (`active:scale-[0.985]`) conveying physical leaded-glass mass without springy overshoot.                                                                                                                                           |
| **Selected**         | Active `<StgTabs>` and `<StgJewelFilterBar>` options fill solidly with their jewel pigment + `--stg-came` border; selected outline buttons step into `--stg-jewel-soft` + `--stg-jewel-text`; selected table rows highlight in `--stg-bg-active`.                      |
| **Loading**          | `<StgButton loading />` applies `disabled` + `aria-busy="true"` and renders `<StgSpinner>` (`.stg-rosette-spin`) inline alongside button copy.                                                                                                                         |
| **Disabled & Error** | Disabled controls attenuate cleanly to `opacity-45` with `cursor-not-allowed`; invalid `<StgInput>` switches border to `--stg-ruby`, declares `aria-invalid="true"`, and announces a `role="alert"` diagnostic in `--stg-ruby-text`.                                   |

### Clerestory Light & Rosette Motion Tokens

| Token                  | Value                            | Architectural Motion Role                                                             |
| :--------------------- | :------------------------------- | :------------------------------------------------------------------------------------ |
| `--stg-dur-fast`       | `150ms`                          | Jewel button hover, switch toggle glide & ledger row selection                        |
| `--stg-dur-base`       | `260ms`                          | Gallery spotlight cross-fade, `.stg-pane::before` backlight lift & `.stg-pane-reveal` |
| `--stg-dur-glow`       | `4.6s`                           | Calm passing-cloud clerestory backlight breath (`.stg-backlight-breath`)              |
| `--stg-ease-cathedral` | `cubic-bezier(0.22, 1, 0.36, 1)` | Weighted architectural glass deceleration with zero cartoon bounce                    |
| `--stg-came-width`     | `2px`                            | Crisp `#16161a` structural lead came mullion stroke width                             |
| `--stg-icon-stroke`    | `1.65`                           | Calibrated `lucide-react` glazier line weight across all icon sizes                   |

All prefixed keyframes (`stg-backlight-breath`, `stg-rosette-spin`, `stg-pane-reveal`) and transitions collapse immediately to `0.01ms` and single iteration inside `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast Matrix & Dual-Polarity Verification

Stained glass interfaces frequently fail accessibility audits in two predictable places: amber glass painted with white text (`< 2.1:1`), and translucent soft jewel badges placed atop highlighted table rows or glowing radial backlights. Every single surface, ink tier, solid jewel pane, hover fill, soft-tinted jewel pane, and worst-case backlit composite across **Cathedral Gallery Backlit Dark (`.dark`)** and **Sunlit Clerestory Limestone Light (`:root`)** has been mathematically audited to clear WCAG 2.1 AA by a wide margin (**minimum `5.11:1` in dark mode, `5.64:1` in light mode**, and **`0.875` canvas luminance separation**):

| Rendered Pair (`tokens.css`)                                                     | `.dark` Cathedral Gallery Ratio                   | `:root` Sunlit Clerestory Light Ratio             | Grade      |
| :------------------------------------------------------------------------------- | :------------------------------------------------ | :------------------------------------------------ | :--------- |
| Primary Ink (`--stg-ink`) on Canvas (`--stg-bg`)                                 | `#f7f4ec` on `#111116` → **17.13:1**              | `#16161a` on `#f4f1ea` → **16.00:1**              | Pass (AAA) |
| Primary Ink (`--stg-ink`) on Leaded Pane (`--stg-bg-card`)                       | `#f7f4ec` on `#1c1d26` → **15.25:1**              | `#16161a` on `#fcfbf8` → **17.44:1**              | Pass (AAA) |
| Primary Ink (`--stg-ink`) on Active Row (`--stg-bg-active`)                      | `#f7f4ec` on `#2a2d3d` → **12.40:1**              | `#16161a` on `#e3ddd0` → **13.34:1**              | Pass (AAA) |
| Secondary Ink (`--stg-ink-sub`) on Active Row (`--stg-bg-active`)                | `#d9d4c7` on `#2a2d3d` → **9.21:1**               | `#2f2e36` on `#e3ddd0` → **9.92:1**               | Pass (AAA) |
| Muted Ink (`--stg-ink-muted`) on Active Row (`--stg-bg-active`)                  | `#b8b2a6` on `#2a2d3d` → **6.46:1**               | `#4b4952` on `#e3ddd0` → **6.54:1**               | Pass (AA+) |
| Muted Ink (`--stg-ink-muted`) over Backlit Amber Glow (`11%` on `--stg-bg-card`) | `#b8b2a6` on composited card → **6.34:1**         | `#4b4952` on `9%` composited card → **7.62:1**    | Pass (AA+) |
| **Sapphire Filled Pane** (`--stg-on-sapphire` on `--stg-sapphire-fill`)          | `#fcfaf5` on `#1d4ea8` → **7.44:1** (hover 5.89)  | `#fcfbf8` on `#184799` → **8.46:1** (hover 10.52) | Pass (AAA) |
| **Sapphire Soft Pane** (`--stg-sapphire-text` on `--stg-sapphire-soft`/active)   | `#9acbff` on `16%` over `#2a2d3d` → **6.57:1**    | `#143d85` on `11%` over `#e3ddd0` → **6.45:1**    | Pass (AA+) |
| **Emerald Filled Pane** (`--stg-on-emerald` on `--stg-emerald-fill`)             | `#fcfaf5` on `#0c694b` → **6.42:1** (hover 5.11)  | `#fcfbf8` on `#0a5e43` → **7.53:1** (hover 9.68)  | Pass (AA+) |
| **Emerald Soft Pane** (`--stg-emerald-text` on `--stg-emerald-soft`/active)      | `#6ef0be` on `15%` over `#2a2d3d` → **7.53:1**    | `#085038` on `11%` over `#e3ddd0` → **5.98:1**    | Pass (AA+) |
| **Amber Filled Pane** (`--stg-on-amber` on `--stg-amber-fill`)                   | `#111116` on `#eab042` → **9.67:1** (hover 11.02) | `#16161a` on `#e5a32b` → **8.25:1** (hover 6.81)  | Pass (AAA) |
| **Amber Soft Pane** (`--stg-amber-text` on `--stg-amber-soft`/active)            | `#ffd170` on `15%` over `#2a2d3d` → **7.01:1**    | `#733a00` on `11%` over `#e3ddd0` → **5.70:1**    | Pass (AA+) |
| **Ruby Filled Pane** (`--stg-on-ruby` on `--stg-ruby-fill`)                      | `#fcfaf5` on `#a31b37` → **7.27:1** (hover 6.07)  | `#fcfbf8` on `#9e1632` → **7.76:1** (hover 9.88)  | Pass (AAA) |
| **Ruby Soft Pane** (`--stg-ruby-text` on `--stg-ruby-soft`/active)               | `#ffa3b3` on `16%` over `#2a2d3d` → **6.19:1**    | `#8f132c` on `11%` over `#e3ddd0` → **5.64:1**    | Pass (AA+) |

### Dual-Polarity Architectural Verification

- **Luminance Separation**: Cathedral Gallery Dark canvas (`#111116`, `L = 0.005`) versus Sunlit Clerestory Limestone Light canvas (`#f4f1ea`, `L = 0.880`) delivers an unmistakable **`0.875` luminance delta**, preserving full architectural identity whether viewed in a darkened museum exhibition hall or a sun-drenched restoration loft.
- **Zero Polarity Hardcoding in Scenes**: Every React primitive and interactive scene resolves surfaces, borders, SVG fills, and text exclusively through `var(--stg-*)` CSS custom properties, while the standalone cover card renders self-contained direct hex literals verified between `6.42:1` and `15.25:1`.

---

## 7. Anti-Slop Redlines & Stained-Glass Authenticity Guardrails

Avoid these seven failure modes that collapse **Stained Glass Tiffany** into muddy rainbow gradients or illegible novelty themes:

1. **NO White Text on Filled Honey Amber Panes**: White text over `#eab042` or `#e5a32b` collapses to `~2.0:1` and fails accessibility immediately. Every filled amber pane and button MUST pair `--stg-amber-fill` with dark lead ink `--stg-on-amber` (`#111116` dark / `#16161a` light) for `8.25:1–9.67:1` crispness.
2. **NO Unisolated Backlight Pseudo-Elements**: Never place translucent glow overlays on top of pane text or without `pointer-events: none`. Always wrap backlit panels with `isolation: isolate` and push `.stg-pane::before` strictly behind foreground content at `z-index: -1` + `pointer-events: none`.
3. **NO Opacity Dimming on Readable Text**: Never attach `opacity-70`, `opacity-80`, or translucent alpha text classes to badges, tab counters, or muted captions. Use calibrated opaque tokens (`--stg-ink-sub`, `--stg-ink-muted`, `--stg-sapphire-text`, `--stg-emerald-text`, `--stg-amber-text`, `--stg-ruby-text`) so contrast never slips under `4.5:1`.
4. **NO Borderless Blended Rainbow Mesh Blobs**: Stained glass is defined by **partitioned jewel panes framed in crisp dark `#16161a` lead came mullions (`--stg-came`)**. Mixing sapphire, emerald, amber, and ruby into a soft continuous gradient destroys the architectural craft and turns the aesthetic into generic aurora glassmorphism.
5. **NO Dark-Mode Neon Pastel Text on Sunlit Limestone Light**: Never paint `#9acbff`, `#6ef0be`, `#ffd170`, or `#ffa3b3` onto `#f4f1ea` or `#fcfbf8` surfaces. Always bind readable color accents to `--stg-sapphire-text`, `--stg-emerald-text`, `--stg-amber-text`, `--stg-ruby-text`, or `--stg-jewel-text` so light polarity resolves cleanly to deep Chartres mineral inks (`#143d85`, `#085038`, `#733a00`, `#8f132c`).
6. **NO Heavy Frosted Blur Soup Over Busy Glass Artwork**: Avoid stacking `backdrop-blur-2xl` semi-transparent modals on top of intricate multi-colored rose window vectors. Keep interactive data panels opaque (`--stg-bg-card`) behind lead mullions so serif headings and tabular conservation figures stay razor-sharp.
7. **NO Unprefixed CSS Identifiers, Redundant `@import`, or `390px` Overflow**: Keep every token under `--stg-*`, every utility under `.stg-*`, every animation under `stg-*`, load Google Fonts strictly via `brand.json` (`fontImportUrls`), and wrap all restoration tables, archive CLI bars, photometry logs, and calibration JSON previews in `overflow-x-auto` inside `min-w-0` containers.
