# DESIGN.md — Organic Biophilic / Botanical Earth (`biophilic`)

> Clean-room aesthetic movement specification for **Organic Biophilic & Botanical Wellness UI** — pairing warm unbleached linen paper, asymmetric river-pebble & leaf container radii, earth-derived Sage & Terracotta pigments, delicate topographic contour rings, and unhurried 4-7-8 breathing cadence.

---

## 1. Aesthetic Philosophy: Calm, Sustainable, Living Interfaces

Biophilic design translates the restorative quiet of botanical conservatories, raw stoneware, and sunlit linen into digital tools. Instead of loud gamification, glassy reflections, or sterile white grids, every surface honors **organic imperfection, tactile warmth, and physiological calm**:

1. **Asymmetric Pebble & Leaf Geometry**:
   - Nature rarely draws uniform 8px rectangles. Primary sanctuary containers use signature asymmetric radii:
     - **Pebble (`--bio-radius-pebble`)**: `28px 18px 28px 18px` — balanced diagonally opposite curves resembling water-worn river stones.
     - **Leaf (`--bio-radius-leaf`)**: `32px 12px 32px 12px` — directional botanical elegance for editorial callouts, apothecary notes, and hero frames.
     - **River Stone (`--bio-radius-stone`)**: `24px 28px 20px 26px` — subtle organic irregularity for ritual cards and tactile swatches.
2. **Woven Warm Linen & Forest Dusk Polarity**:
   - **Light Mode (Daylight Apothecary)**: Warm unbleached linen (`#f6f2ea`) layered with subtle horizontal fiber texture, Ivory Paper cards (`#fcfaf5`), and Oat Clay (`#ebe4d6`) recessed trays. Anchored by **Sage Leaf (`#3f6249`)** and **Terracotta Earth (`#b85a3a`)** with **Deep Moss Ink (`#1d2e22`)**.
   - **Dark Mode (Forest Dusk)**: Restorative twilight woodland (`#121a14`) with **Moss Bark (`#1c2820`)** surfaces, Deep Fern trays (`#243329`), **Soft Sage (`#88b895`)**, sunbaked clay accents (`#df886a`), and **Warm Sand (`#ece6da`)** ink.
3. **Delicate Botanical Contour Rings & Herbarium Sprigs**:
   - Thin concentric SVG contour rings (`--bio-contour`) evoke tree growth rings and hillside topography without cluttering body text.
   - Six clean-room minimalist botanical SVG sprigs (`eucalyptus`, `fern`, `olive`, `seed`, `droplet`, `sun`) serve as calm spot emblems.
4. **Physiological 4-7-8 Breathing Cadence**:
   - Interactive breathing pacing (`4s inhale → 7s hold → 8s exhale`) demonstrates how motion in biophilic software supports nervous-system calm rather than competing for frantic clicks.

---

## 2. Exact Color Token Architecture (WCAG AA+ Verified)

| Semantic Role           | Light Mode (Warm Linen)         | Dark Mode (Forest Dusk)  | Contrast & Usage                                       |
| :---------------------- | :------------------------------ | :----------------------- | :----------------------------------------------------- |
| **Canvas Backdrop**     | `#f6f2ea` (`--bio-bg`)          | `#121a14`                | Unbleached linen paper / twilight canopy floor         |
| **Elevated Surface**    | `#fcfaf5` (`--bio-surface`)     | `#1c2820` (Moss Bark)    | Primary pebble cards, journal spreads, breathing stage |
| **Oat Clay / Alt Tray** | `#ebe4d6` (`--bio-surface-alt`) | `#243329` (Deep Fern)    | Recessed schedule trays, input troughs, metric strips  |
| **Primary Ink**         | `#1d2e22` (Deep Moss)           | `#ece6da` (Warm Sand)    | >12.8:1 AAA contrast on canvas and cards               |
| **Secondary Ink**       | `#3e5044` (Woodland)            | `#c6bfb0` (Dried Oat)    | >7.7:1 editorial body prose and descriptions           |
| **Muted Ink**           | `#4a5c50` (Lichen)              | `#a3aea1` (Lichen Mist)  | >5.6:1 metadata, timestamps, botanical coordinates     |
| **Sage Leaf Accent**    | `#3f6249` / on `#ffffff`        | `#88b895` / on `#121a14` | 6.87:1 (L) / 7.89:1 (D) primary CTAs, active rituals   |
| **Terracotta Earth**    | `#b85a3a` / on `#ffffff`        | `#df886a` / on `#121a14` | 4.60:1 (L) / 6.65:1 (D) warm accent CTAs, harvest tags |
| **Ochre & Dew Tints**   | `#f3ead2` / `#dcece9`           | `#362e1c` / `#1d3331`    | Soft botanical pills paired with calibrated `*-ink`    |

- **Automatic Polarity Ink Lock**: Primary Sage and Terracotta buttons bind to `--bio-on-sage` (`#ffffff` in Light → `#121a14` in Dark) and `--bio-on-terracotta` (`#ffffff` in Light → `#121a14` in Dark), guaranteeing crisp readability across both modes without muddy mid-tone text.

---

## 3. Typography & Calm `1.65px` Botanical Iconography

- **Display Font**: `"Fraunces", "Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif` — artisanal organic softness for English titles paired with crisp modern gothic CJK glyphs (**zero Songti on CJK**).
- **UI & Essay Prose**: `"Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif` with generous `1.65`–`1.8` line-height in journal views.
- **Telemetry & Cadence Monospace**: `"JetBrains Mono", ui-monospace, monospace` with `tabular-nums` for breathing countdowns, soil hydration gauges, and circadian schedules.
- **Icon Strategy (`BioIcon`, `1.65px` stroke)**: Wraps `lucide-react` at a serene `1.65px` rounded stroke (`1.75px` at `14px` badges, `1.55px` at `24px` sanctuary badges) paired with `inline-flex items-center gap-1.5` alignment.

---

## 4. Breathing & Canopy Motion Choreography

| Token                | Value                                     | Sensory Feel                                         |
| :------------------- | :---------------------------------------- | :--------------------------------------------------- |
| `--bio-dur-press`    | `180ms` (`scale(0.985)`)                  | Soft stone press without snapping bounce             |
| `--bio-dur-settle`   | `340ms cubic-bezier(0.22, 1, 0.36, 1)`    | Unhurried leaf-settle hover elevation (`-2px`)       |
| `--bio-ease-breathe` | `cubic-bezier(0.37, 0, 0.23, 1)`          | Natural lung expansion & slow restorative exhale     |
| `bio-breathe-idle`   | `7200ms var(--bio-ease-breathe) infinite` | Subtle living pulse on resting breath orb            |
| `bio-sway`           | `6400ms var(--bio-ease-breathe) infinite` | Barely perceptible stem sway on hero botanical sprig |

- Always honor `prefers-reduced-motion: reduce`, collapsing breathing ripples and sway into serene static cadence indicators.

---

## 5. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** drop harsh pure-black borders (`#000000`), cyber neon greens (`#00ff66`), or plastic chrome gradients onto linen surfaces — every hue must feel earth-pigmented and daylight-diffused.
- **DO NOT** default all containers to generic uniform `8px` cards — embrace asymmetric pebble (`28px 18px 28px 18px`) and leaf (`32px 12px 32px 12px`) silhouettes.
- **DO NOT** use jittery elastic bounce or urgent pulsing red badges — biophilic interfaces invite unhurried attention and circadian calm.
- **DO NOT** sacrifice contrast for "aesthetic pale beige" — muted text must always stay >= 4.5:1 (`#4a5c50` on `#ebe4d6` Light; `#a3aea1` on `#243329` Dark).
