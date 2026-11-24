# DESIGN.md — Islamic Geometric & Alhambra Zellige (`islamic-geometric`)

> Clean-room architectural tilework and mathematical ornament design system rooted in **Alhambra zellige ceramic mosaics, 8-point Khatam and 10-point Girih star tessellations, carved alabaster courtyard plaster, and illuminated celestial lapis book arts** — engineered for bilingual (`zh` / `en`) design studios, pattern archives, and interactive symmetry workbenches.

---

## 1. Aesthetic Doctrine: Compass Geometry & Glazed Light

Islamic Geometric design achieves majesty through **mathematical proportion rather than representational imagery**. Every surface originates from the unscaled compass and straightedge: a circle divided cleanly into 6, 8, 10, or 12 radii generates interlocking stars, strapwork bands, and pointed architectural arches that hold effortless visual rhythm across every viewport scale.

### Non-Negotiable Architectural Principles

1. **Sunlit Carved Alabaster × Deep Celestial Lapis**: Light mode (default) bathes screens in warm limestone plaster (`--geo-bg`: `#faf6ee`, `--geo-bg-surface`: `#f0e9da`), while Dark mode descends into a lantern-lit celestial lapis vault (`#0c1726` / `#132338`) where cobalt, turquoise, and burnished brass glazes glow without harsh neon saturation.
2. **Authentic Glazed Ceramic Triad**: Royal Cobalt Lapis (`--geo-cobalt`), Glazed Turquoise (`--geo-turquoise`), and Burnished Brass Gold (`--geo-gold`) act as structural glazes and hairline moldings. Text-bearing variants (`--geo-cobalt-text`, `--geo-turquoise-text`, `--geo-gold-text`) are independently calibrated to sustain **>= 4.8:1 WCAG AA contrast** in both daylight alabaster and nocturnal lapis.
3. **8-Point Khatam Star Friezes & Pointed Arch Framing**: Clean-room SVG Khatam star borders (`<GeoKhatamBorder>`) anchor section transitions, while horseshoe and ogee architectural arch cards (`<GeoArchCard>`) elevate hero specimens, courtyard commissions, and guild credentials with sculptural silhouette instead of generic rounded-rectangle cards.
4. **Live Rotational Symmetry Construction**: Rather than pasting static decorative vectors, `<GeoTessellationCanvas>` computes exact polar star vertices, interlocking strapwork polygons, and optional brass compass construction circles for 6-fold, 8-fold, 10-fold, and 12-fold rotational families.

---

## 2. Dual-Mode Ceramic & Stone Color Architecture

Every foreground token is audited against both `--geo-bg` and `--geo-bg-surface` to exceed WCAG AA (`>= 4.5:1`).

| Token                  | Light Mode (Default — Carved Alabaster) | Dark Mode (Celestial Lapis)      | Architectural Role                              |
| :--------------------- | :-------------------------------------- | :------------------------------- | :---------------------------------------------- |
| `--geo-bg`             | `#faf6ee` (Warm Alabaster)              | `#0c1726` (Deep Celestial Lapis) | Primary courtyard / vault ground                |
| `--geo-bg-surface`     | `#f0e9da` (Limestone Plaster)           | `#132338` (Nocturne Vault)       | Secondary panels, archive tiles, filter strips  |
| `--geo-bg-elevated`    | `#fffdf9` (Sunlit Marble)               | `#1a2f4a` (Lantern Alcove)       | Pointed arch cards, drawers, form inputs        |
| `--geo-bg-tile`        | `#e6dcc8` (Tessera Mortar)              | `#1f3754` (Glazed Clay Bed)      | Recessed specimen beds & badge surfaces         |
| `--geo-ink`            | `#162233` (Deep Lapis Ink)              | `#f5efe2` (Ivory Alabaster)      | Primary monumental headings (> 14:1)            |
| `--geo-ink-secondary`  | `#354357` (Carved Slate)                | `#cad4e3` (Moonlit Limestone)    | Body copy & studio treatise notes (> 8.5:1)     |
| `--geo-ink-muted`      | `#4e5b6e` (Weathered Mortar)            | `#96aac4` (Celestial Slate)      | Symmetry coordinates & kiln readouts (> 5.0:1)  |
| `--geo-cobalt`         | `#1a4b8c` (Royal Cobalt Lapis)          | `#7cb3ff` (Starlight Cobalt)     | Primary architectural accent & focus ring       |
| `--geo-cobalt-text`    | `#153e75` (Deep Lapis)                  | `#8dc0ff` (Celestial Cobalt)     | AA+ links, tabs & active labels (> 7.5:1)       |
| `--geo-turquoise`      | `#0e7c7b` (Glazed Turquoise)            | `#38d9c0` (Luminous Turquoise)   | Secondary glaze infill & courtyard water accent |
| `--geo-turquoise-text` | `#0a6362` (Deep Turquoise)              | `#4ce3cc` (Bright Turquoise)     | AA+ glaze spec tags & kiln statuses (> 5.9:1)   |
| `--geo-gold`           | `#b08328` (Burnished Brass Gold)        | `#e6b85c` (Gilded Brass)         | Arch borders, star filigree & compass arcs      |
| `--geo-gold-text`      | `#7d5a12` (Antique Brass Ink)           | `#f0c975` (Lantern Gold)         | AA+ brass eyebrow labels & seals (> 5.3:1)      |
| `--geo-terracotta`     | `#a9372a` (Alhambra Clay)               | `#f07167` (Kiln Ember)           | Validation borders & warning strokes            |
| `--geo-plate-bg`       | `#102036` (Inset Lapis Tile)            | `#08111d` (Obsidian Lapis)       | High-contrast dark tile medallion plate         |

---

## 3. Typography Stack: Carved Frieze Capitals × Geometric Clarity

- **Monumental Display (`--geo-font-display`)**: `"Cinzel", "Cormorant Garamond", "PingFang SC", "Noto Sans SC", Georgia, serif` — commands architectural authority for courtyard exhibition headers, arch banners, and studio titles.
- **Editorial Folio (`--geo-font-editorial`)**: `"Cormorant Garamond", "PingFang SC", "Noto Sans SC", Georgia, serif` — lends lyrical warmth to historical treatise notes and pattern provenance subtitles.
- **Studio UI Sans (`--geo-font-ui`)**: `"Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — delivers clean geometric symmetry across bilingual forms, filter pills, and specifications.
- **Compass Telemetry Mono (`--geo-font-mono`)**: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace` with `tabular-nums` — locks angular divisions (`45.0°`, `36.0°`, `30.0°`), tessera cut tallies, grout tolerances (`1.5mm`), and kiln firing curves (`1040°C`).

---

## 4. `1.5px` Compass-Drafted Iconography & Procedural Tessellations

- **Icon Calibration (`GeoIcon`)**: `lucide-react` tuned to a `1.5px` stroke (`1.6px` at `14px`, `1.5px` at `16px–18px`, `1.4px` at `22px`) mirroring brass drafting dividers scoring geometry onto plaster panels.
- **Procedural Vector Craft**:
  - `<GeoKhatamMark>` draws a true 8-point Khatam star formed by two interlocking squares rotated `45°` around a gilded brass octagon core.
  - `<GeoKhatamBorder>` tiles continuous repeating 8-point star friezes cleanly at any viewport width with zero horizontal bleed.
  - `<GeoArchCard>` frames editorial and showcase units inside crisp pointed horseshoe, ogee, or pointed architectural arch crowns backed by subtle brass double-rules.
  - `<GeoTessellationCanvas>` renders mathematically exact 6-, 8-, 10-, and 12-fold rotational rosettes in selectable single or tiled grids (`1×1`, `2×2`, `3×3`) with toggleable compass construction circles.

---

## 5. Compass-Measured Motion & Anti-Slop Redlines

| Token            | Value                                  | Purpose                                        |
| :--------------- | :------------------------------------- | :--------------------------------------------- |
| `--geo-dur-snap` | `140ms cubic-bezier(0.22, 1, 0.36, 1)` | Button presses, glaze switches, tab selections |
| `--geo-dur-fold` | `280ms cubic-bezier(0.22, 1, 0.36, 1)` | Symmetry order transitions, arch hover framing |
| `--geo-dur-kiln` | `460ms cubic-bezier(0.22, 1, 0.36, 1)` | Medallion emergence (`translateY(6px → 0)`)    |

- **Anti-Slop Redlines**: Never place decorative `#b08328` brass text directly on pale `#faf6ee` backgrounds (always use `--geo-gold-text`), never stack heavy blurred SaaS shadows behind flat zellige tiles, never animate entire tile walls with distracting bounce springs, and always place `min-w-0` on grid/flex children so every arch frame and symmetry workbench stays rock-solid at `390px`.
