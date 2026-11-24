# DESIGN.md — Claymorphism / Tactile Soft-3D Skeuomorphism (`claymorphism`)

> Clean-room aesthetic movement specification for **Claymorphism & Modern Soft-3D Skeuomorphism** — crafting joyful, inflated matte-polymer and ceramic-like surfaces with triple-layer volumetric shadows, generous pillow geometry, and elastic squishy physics.

---

## 1. Aesthetic Philosophy: Warm, Touchable 3D Matte Clay

Claymorphism brings physical warmth and sculptural playfulness back to digital products without falling into dated glossy gradients or flat lifeless boxes. Every surface feels molded from **soft matte polymer clay or satin-glazed ceramic**:

1. **The Triple-Layer Volumetric Shadow Formula** (Heart of Authentic Claymorphism):
   A flat drop shadow never looks like clay. True inflated 3D clay requires **three calibrated shadow layers stacked together**:
   - **Layer 1 — Top-Left Inner Specular Highlight**: `inset 4px 4px 10px rgba(255, 255, 255, 0.92)` (light) / `rgba(255, 255, 255, 0.09)` (dark velvet rim) catches overhead warm studio light along the upper-left pillow curve.
   - **Layer 2 — Bottom-Right Tinted Inner Depth Shadow**: `inset -6px -6px 14px rgba(<tinted-hue>, 0.24–0.36)` carves sculptural thickness along the lower-right curve — **always tinted with the clay's own deeper pigment**, never muddy neutral black.
   - **Layer 3 — Colored Ambient Float Shadow**: `0 16px 32px -8px rgba(<hue>, 0.16–0.44)` lifts the inflated block softly above the cloud-cream or deep indigo-slate canvas.
2. **Generous Pillow Geometry (`20px–32px`)**:
   - Clay blocks never have sharp `2px–4px` corners. Cards use `24px–32px` radii, buttons and streak tiles use `20px–24px` (or `9999px` capsules), and recessed trays nest smoothly inside using soft concentric inset shadows (`--cly-shadow-tray`).
3. **Editorial Pastel-Clay Discipline (Never Garish)**:
   - **Light Mode**: Warm cloud-cream canvas (`#f6f3ff` blending into `#faf7f2`) anchors plush **Lavender (`#8b7cf6`)**, **Peach Coral (`#ff8a70`)**, **Sky Mint (`#4cc9b0`)**, **Butter Yellow (`#ffd166`)**, and **Berry Rose (`#f472b6`)** clay blocks.
   - **Dark Mode**: Deep plush indigo-slate (`#1a1829`) with elevated velvet-lit clay surfaces (`#25223a`) where muted top-left rim highlights and saturated pastel glows keep contrast effortless and cozy.

---

## 2. Exact Color Token Architecture

| Semantic Role          | Light Mode (Cloud Cream)          | Dark Mode (Velvet Indigo)  | Usage                                                    |
| :--------------------- | :-------------------------------- | :------------------------- | :------------------------------------------------------- |
| **Canvas Backdrop**    | `#f6f3ff` → `#faf7f2`             | `#1a1829` → `#201d33`      | Warm ambient background behind floating clay cards       |
| **Ceramic Surface**    | `#ffffff` (`--cly-surface`)       | `#25223a`                  | Primary inflated clay cards, flashcards, settings panels |
| **Recessed Clay Tray** | `#efeafd` (`--cly-surface-soft`)  | `#1e1b30`                  | Inset input troughs, weekly rhythm bars, toggle tracks   |
| **Primary Ink**        | `#26213d` (`--cly-ink`)           | `#f5f2ff`                  | Warm plum-slate ink (>12:1 contrast on light surface)    |
| **Secondary Ink**      | `#514a70` (`--cly-ink-secondary`) | `#cac3e6`                  | Lesson copy, habit descriptions, card subtitles          |
| **Plush Lavender**     | `#8b7cf6` / deep `#6b5ae0`        | `#8b7cf6` / soft `#312b54` | Primary CTAs, focus quests, brand orb                    |
| **Peach Coral**        | `#ff8a70` / deep `#e36246`        | `#ff8a70` / soft `#4a2d31` | Streak flames, warm nudges, gentle retry cues            |
| **Sky Mint**           | `#4cc9b0` / deep `#2ea890`        | `#4cc9b0` / soft `#204244` | Completion checks, correct flashcard answers, rings      |
| **Butter Yellow**      | `#ffd166` / ink `#7a5300`         | `#ffd166` / soft `#483d24` | XP badges, level trophies, warm highlights               |
| **Berry Rose**         | `#f472b6` / deep `#d14c93`        | `#f472b6` / soft `#4b2844` | Mindfulness tiles, avatar glazes, celebration accents    |

- **Button Ink Contrast Rule**: Solid Lavender, Peach, and Rose clay buttons shift gently toward their richer deep glaze (`--cly-*-deep`) to pair cleanly with bold white text; Butter Yellow (`#ffd166`) and Sky Mint (`#4cc9b0`) clay pills pair with deep plum ink (`#26213d`) for crisp, effortless legibility.

---

## 3. Rounded Typography & Chunky `2.25px` Iconography

- **Display Font**: `"Nunito", "Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif` — soft rounded terminals harmonize with `20px–32px` clay curves. Zero Songti on CJK.
- **UI & Lesson Prose**: `"Plus Jakarta Sans", "Nunito", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif`.
- **Metrics & Shadow Inspector**: `"JetBrains Mono", ui-monospace, monospace` with `tabular-nums`.
- **Chunky Iconography (`ClayIcon`, `2.25px` stroke)**: Thin `1px–1.5px` strokes look frail on inflated clay blocks. Wrapping `lucide-react` at `2.25px` stroke width (`2.35px` at `15px`, `2.1px` at `26px`) with rounded caps matches the friendly plumpness of matte clay.
- **Sculpted 3D Clay Spot Badges (`ClaySpotToken`)**: Six clean-room procedural SVG tokens (`flame`, `sprout`, `trophy`, `spark`, `cloud`, `heart`) modeled with warm radial top-left specular dots and tinted lower-right shading.

---

## 4. Playful Elastic Squish Motion Choreography

| Token              | Value                                           | Tactile Feel                                                 |
| :----------------- | :---------------------------------------------- | :----------------------------------------------------------- |
| `--cly-dur-press`  | `120ms` (`scale(0.955, 0.925) translateY(2px)`) | Tactile polymer squish under thumb or pointer                |
| `--cly-dur-lift`   | `260ms cubic-bezier(0.22, 1, 0.36, 1)`          | Soft pillow hover buoyancy (`translateY(-2px) scale(1.015)`) |
| `--cly-dur-spring` | `380ms cubic-bezier(0.34, 1.56, 0.64, 1)`       | Playful elastic spring rebound on release & state toggle     |
| `cly-pop`          | `420ms var(--cly-ease-squish)`                  | Celebratory pop-in for unlocked trophies and correct answers |
| `cly-float`        | `4400ms ease-in-out infinite`                   | Gentle ambient levitation on hero metric badges only         |

- Honor `prefers-reduced-motion: reduce` by collapsing floats, pops, and elastic bounce to calm immediate transitions.

---

## 5. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** use muddy gray or pure black `rgba(0,0,0,0.35)` drop shadows on Light Mode pastel clay — always tint inner depth and ambient shadows with the hue's own deep pigment!
- **DO NOT** omit the top-left inner specular highlight — without both inner layers, a rounded card collapses into ordinary flat Material Design instead of Claymorphism.
- **DO NOT** crank colors into neon candy RGB (`#ff00ff` / `#00ff88`) — stay strictly within warm editorial cloud-cream and satin matte pastels.
- **DO NOT** put low-contrast white text onto Butter Yellow (`#ffd166`) or pale mint surfaces — always pair light pastel fills with deep plum ink (`#26213d`).
