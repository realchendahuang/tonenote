# DESIGN.md — 35mm Analog Film & Darkroom Contact Sheet (`analog-film`)

> Clean-room darkroom & film photography design system rooted in **35mm celluloid filmstrips, silver-gelatin contact sheets marked with red china markers, quartz camera-back amber date-stamps, and OC-1A red-amber darkroom safelight benches** — engineered for bilingual (`zh` / `en`) photography archives, proofing lightboxes, and darkroom timers.

---

## 1. Aesthetic Doctrine: Tactile Celluloid & Optical Precision

35mm Analog Film treats every screen as a physical **enlarger baseboard or backlit archival lightbox**. Information earns authority through mechanical instrument discipline: **pure-CSS 35mm sprocket perforation rails**, **frame-edge rebate numbering (`24A · 25A · 26A · ISO 400`)**, **quartz LCD amber date-stamps (`#ff6b2b`)**, and **red grease-pencil select circles**.

### Non-Negotiable Darkroom Laws
1. **Pure-CSS 35mm Film Sprocket Perforation Strips**: Every filmstrip and contact-sheet row is framed top and bottom by crisp pure-CSS sprocket holes (`.flm-sprocket-rail`) paired with tabular edge-rebate markers (`▶ 24A · SILVER-400 · 25A ▶ · ISO 400`). Zero external raster textures or broken SVGs — the perforation rhythm holds cleanly from `390px` mobile to widescreen lightboxes.
2. **Toggleable Darkroom Safelight Mode (`.flm-safelight`)**: Photographers work under orthochromatic red-amber safelights when handling paper and timers. A live Safelight switch transforms both Dark and Light canvases into a moody crimson-amber darkroom wash (`#170707` / `#240b0a` / `#ffd4c2` / `#ff9468`) while preserving **>= 5.0:1 WCAG AA contrast** on every label and timer readout.
3. **Quartz LCD Amber Date-Stamp (`#ff6b2b`)**: Exposure frames carry an authentic 90s quartz camera-back imprint (`'26 11 22`) in tabular `IBM Plex Mono` amber with controlled phosphor glow on dark surfaces and burnt amber (`#a33505`) on Lightbox White.
4. **Red Grease-Pencil Proofing & EXIF Precision**: Clicking frames on a contact sheet lets editors circle hero selects with a hand-drawn china-marker oval and inspect exact optical metadata (`35mm · f/2.0 · 1/250s · +1 EV`).

---

## 2. Tri-State Color Architecture (Darkroom, Lightbox & Safelight)

All three optical environments enforce **>= 4.5:1 WCAG AA contrast** across primary ink, muted labels, amber imprints, and grease-pencil accents.

| Token | Dark Mode (Default — Matte Black) | Light Mode (Archival Lightbox) | Safelight Mode (`.flm-safelight`) | Darkroom Role |
| :--- | :--- | :--- | :--- | :--- |
| `--flm-bg` | `#10100f` (Darkroom Matte Black) | `#f5f3ee` (Archival Lightbox White) | `#170707` (Safelight Void) | Primary baseboard / lightbox table |
| `--flm-bg-surface` | `#1a1917` (Enlarger Slate) | `#eae6dc` (Loupe Linen) | `#240b0a` (Red Lamp Tray) | Secondary panels, toolbars, stock cards |
| `--flm-bg-elevated` | `#23221f` (Film Tray Matte) | `#ffffff` (Backlit Glass) | `#30100e` (Safelight Bench) | Focused loupe drawer & chemical timer cards |
| `--flm-bg-strip` | `#0a0a09` (Acetate Base) | `#151413` (Acetate Base) | `#110404` (Safelight Base) | Physical 35mm celluloid filmstrip frame |
| `--flm-ink` | `#f0ede6` (Silver Paper White) | `#141413` (Silver Halide Black) | `#ffd4c2` (Warm Lamp Paper) | Headlines, exposure readouts (> 11.7:1) |
| `--flm-ink-muted` | `#a19b90` (Dry-Down Gray) | `#59564e` (Loupe Gray) | `#d97c66` (Safelight Label) | Secondary specs, EXIF metadata (> 5.05:1) |
| `--flm-amber` | `#ff6b2b` (Quartz LCD Amber) | `#ff6b2b` (On dark film base) | `#ff6b2b` (Safelight LED) | Date-stamp imprint & active film LED |
| `--flm-amber-text` | `#ff844b` (Bright Quartz) | `#a33505` (Burnt Amber) | `#ff9468` (Amber Lamp Ink) | AA+ technical badges & timer ticks (> 5.4:1) |
| `--flm-grease` | `#ef4444` (China Marker Red) | `#c82323` (China Marker Red) | `#ff5547` (Safelight Marker) | Contact-sheet hero select rings & tags |

---

## 3. Typography Stack: Optical Precision × Modern CJK

- **Display Sans (`--flm-font-display`)**: `"Space Grotesk", "Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — inspired by engraved European rangefinder top plates and enlarger dials, paired cleanly with modern CJK sans-serif (**zero legacy CJK serif**).
- **Monospace Telemetry (`--flm-font-mono`)**: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace` with `font-variant-numeric: tabular-nums` — drives film rebate codes (`24A · 25A · 26A · ISO 400`), EXIF shutter/aperture readouts (`35mm · f/2.0 · 1/250s`), chemical bath countdown timers, and quartz date-stamps.

---

## 4. `1.6px` Optical Barrel Iconography & Clean-Room Photographic Plates

- **Icon Calibration (`FilmIcon`)**: `lucide-react` tuned to `1.6px` stroke width (`1.7px` at `14px`, `1.6px` at `16px–18px`, `1.5px` at `22px`) to match etched lens barrels and mechanical viewfinder brackets.
- **Photographic Exposure Plates (`FilmExposureFrame`)**: Eight clean-room compositional SVG scenes (*Rain Street*, *Night Diner*, *Coastal Fog*, *Subway Platform*, *Rooftop Dusk*, *Botanical Shadow*, *Tungsten Studio*, *Mist Bridge*) with tonal emulsion curves (B&W silver gelatin, warm daylight negative, cinema tungsten halation, archival slide), optional Quartz LCD Date-Stamp, and interactive Red Grease-Pencil select rings.

---

## 5. Mechanical Shutter Motion & Anti-Slop Redlines

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--flm-dur-shutter` | `110ms cubic-bezier(0.16, 1, 0.3, 1)` | Shutter release buttons, grease-pencil toggles, ISO dial snaps |
| `--flm-dur-advance` | `220ms cubic-bezier(0.16, 1, 0.3, 1)` | Filmstrip frame focus shift & loupe inspector updates |
| `--flm-dur-safelight` | `360ms cubic-bezier(0.16, 1, 0.3, 1)` | Darkroom Safelight lamp illumination transition |
| `--flm-dur-develop` | `420ms cubic-bezier(0.16, 1, 0.3, 1)` | Silver-halide print emergence (`translateY(6px → 0)`) |

- **Anti-Slop Redlines**: Never place low-contrast raw orange text on white lightboxes (always use `--flm-amber-text`), never include proprietary camera/film brand logos, never use bouncy elastic UI springs, and always place `min-w-0` on every grid child so `390px` viewports hold zero horizontal overflow.
