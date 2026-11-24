# DESIGN.md — Bauhaus Primary & Constructivist Poster (`bauhaus`)

> Clean-room modernist visual system rooted in the **Dessau Bauhaus Workshop (1919–1933), Wassily Kandinsky's form-color correspondence, Herbert Bayer's geometric typography, and Constructivist exhibition posters** — engineered for bilingual (`zh` / `en`) design archives, geometric studios, and high-impact editorial workspaces.

---

## 1. Aesthetic Doctrine: Structural Grid, Primary Triad & Zero Ornament

Bauhaus Primary treats every interface screen as a **printed Constructivist exhibition poster**. Hierarchy never relies on soft drop shadows, pastel gradients, or rounded SaaS cards. Authority comes from **structural `2.5px` pure-ink grid lines (`--bhs-rule`)**, **bold asymmetric modular blocks**, and **pure primary color fields (crimson, cadmium yellow, Bauhaus cobalt)** balanced against generous warm poster bone paper.

### Non-Negotiable Bauhaus Laws

1. **Strict `0px` vs `9999px` Geometric Polarity**: Every container, button, input, tab bar, and exhibition frame strictly uses `--bhs-radius-zero` (`0px`). The ONLY curved corner permitted anywhere in the system is `--bhs-radius-circle` (`9999px`), reserved exclusively for pure geometric circles: Kandinsky circle motifs, dot badges, and circular switch thumbs. Never use `6px`, `12px`, or `16px` intermediate border-radii.
2. **`2.5px` Structural Rule Partitioning**: Layout blocks meet cleanly along `--bhs-rule-width` (`2.5px`) solid `--bhs-rule` rules (`#111111` in Light Mode; `#ebe5d5` in Dark Mode). Interactive cards and buttons reinforce physical block construction with hard zero-blur offset shadows (`--bhs-shadow-block`).
3. **Kandinsky Primary Form-Color Discipline**: The three primary hues carry deliberate architectural roles:
   - **Cadmium Yellow (`--bhs-yellow`)**: Radiant triangle energy, key highlights, and primary action callouts — ALWAYS paired with jet black ink (`--bhs-on-yellow: #111111`) on fills and deep ochre (`--bhs-yellow-text: #7a5800`) when set as light-mode text.
   - **Bauhaus Crimson (`--bhs-red`)**: Square structural anchor, exhibition accents, and accessible validation alerts (`--bhs-red-text`).
   - **Bauhaus Cobalt (`--bhs-blue`)**: Pure circle equilibrium, technical inspection controls, and keyboard `focus-visible` outlines.
4. **Asymmetric Modular Balance**: Avoid generic symmetrical 3-column SaaS card grids. Pair a commanding 7-column poster block with a 5-column primary color stack or diagonal Constructivist stripe bar (`.bhs-diagonal-stripe`) to create unmistakable museum-poster tension.

---

## 2. Dual-Register Color Architecture (WCAG AA >= 4.5:1 Verified)

Both Exhibition Poster Bone (`:root`, default Light Mode) and Nocturne Exhibition Slate (`.dark`) enforce **>= 4.5:1 WCAG AA contrast** across body text, secondary metadata, primary button fills, and colored labels.

| Token                 | Light Default (`:root`)                 | Dark Mode (`.dark`)           | Contrast & Structural Role                |
| :-------------------- | :-------------------------------------- | :---------------------------- | :---------------------------------------- |
| `--bhs-bg`            | `#f5f1e6` (Exhibition Bone)             | `#121210` (Nocturne Obsidian) | Primary exhibition poster canvas          |
| `--bhs-bg-surface`    | `#ece6d6` (Drafting Karton)             | `#1b1b18` (Chalkboard Slate)  | Secondary modular bays & toolbars         |
| `--bhs-bg-elevated`   | `#fbf9f2` (Gallery Litho)               | `#242420` (Gallery Plinth)    | Active inspector panels & form blocks     |
| `--bhs-ink`           | `#111111` (Pure Jet Black)              | `#f5f1e6` (Poster Bone)       | Display titles & primary text (> 16:1)    |
| `--bhs-ink-secondary` | `#2e2d29` (Charcoal Rule)               | `#d6d1c4` (Chalk Bone)        | Workshop descriptions (> 12:1)            |
| `--bhs-ink-muted`     | `#57544c` (Graphite Note)               | `#a8a293` (Pewter Rule)       | Metadata & catalog specs (> 6.0:1)        |
| `--bhs-rule`          | `#111111`                               | `#ebe5d5`                     | `2.5px` structural poster rules           |
| `--bhs-red-fill`      | `#c92222` (`--bhs-on-red` `#ffffff`)    | `#c92222` (`#ffffff`)         | Crimson CTA fill (~5.45:1 AA+)            |
| `--bhs-red-text`      | `#a81b1b`                               | `#ff7a76`                     | Crimson labels & form alerts (> 6.4:1)    |
| `--bhs-yellow-fill`   | `#f2be22` (`--bhs-on-yellow` `#111111`) | `#f2be22` (`#111111`)         | Cadmium CTA & accent block (~11.1:1 AAA)  |
| `--bhs-yellow-text`   | `#7a5800` (Deep Ochre)                  | `#f5cb4c` (Bright Cadmium)    | AA-calibrated yellow metadata (> 5.8:1)   |
| `--bhs-blue-fill`     | `#1d4ed8` (`--bhs-on-blue` `#ffffff`)   | `#1d4ed8` (`#ffffff`)         | Cobalt CTA & active tab fill (~6.7:1 AA+) |
| `--bhs-blue-text`     | `#173fb3`                               | `#85b3ff`                     | Cobalt technical tags & links (> 7.5:1)   |

---

## 3. Typography Stack: Compass-Drawn Geometric Sans × Bilingual Clarity

- **Display Geometric Sans (`--bhs-font-display`)**: `"Jost", "Space Grotesk", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — engineered around compass-true circular bowls (`O`, `C`, `G`) and sharp triangular vertices (`A`, `M`, `V`) in the direct lineage of 1920s German geometric sans, paired cleanly with crisp modern CJK sans-serif.
- **UI Body Sans (`--bhs-font-ui`)**: `"Space Grotesk", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — maintains geometric character while holding compact line height in dense exhibition catalogs and 390px mobile panels.
- **Monospace Grid Spec (`--bhs-font-mono`)**: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace` with `tabular-nums` — locks catalog numbers (`WF19-04`), dimensional ratios (`3:5:8`), and millimeter specs into vertical architectural alignment.

---

## 4. `2px` Geometric Iconography & Constructivist SVG Plates

- **Drafting-Pen Icon Calibration (`BhsIcon`)**: Wraps `lucide-react` at `--bhs-icon-stroke: 2` (`2.1px` at `14px`, `2px` at `16px–18px`, `1.9px` at `22px`). Uniform `2px` geometric weight complements `2.5px` structural rules without feeling dainty or heavy.
- **Pure Geometric Compositions (`BhsGeometricMotif`)**: Six clean-room Constructivist SVG artworks (_Kandinsky Triad_, _Dessau Stair_, _Diagonal Axis_, _Primary Balance_, _Circle Grid_, _Signal Tower_) built strictly from circles, right-angle bars, squares, and triangles — zero proprietary school seals or raster imagery.

---

## 5. T-Square Motion Choreography & Anti-Slop Redlines

| Token                 | Value                                  | Purpose                                                        |
| :-------------------- | :------------------------------------- | :------------------------------------------------------------- |
| `--bhs-dur-snap`      | `110ms cubic-bezier(0.2, 0.9, 0.2, 1)` | Button shadow press collapse (`--bhs-shadow-press`) & tab lock |
| `--bhs-dur-shift`     | `220ms cubic-bezier(0.2, 0.9, 0.2, 1)` | Circular switch travel & filter badge state updates            |
| `--bhs-dur-construct` | `380ms cubic-bezier(0.2, 0.9, 0.2, 1)` | Modular poster block emergence (`bhs-block-enter`)             |

- **Anti-Slop Redlines**:
  1. Never apply soft blurred box-shadows (`shadow-md`, `shadow-xl`) or glassmorphism blurs (`backdrop-blur`) — all depth is flat Constructivist offset ink (`--bhs-shadow-block`).
  2. Never put intermediate rounded corners (`rounded-md`, `rounded-xl`) on buttons, inputs, or cards — enforce strict `0px` / `9999px` polarity.
  3. Never place raw cadmium yellow (`#f2be22`) text on warm bone (`#f5f1e6`); always use `--bhs-yellow-text` for text and `--bhs-on-yellow` on yellow fills.
  4. Never use bouncy elastic overshoot springs; Bauhaus motion settles like a steel T-square against a drafting edge and respects `prefers-reduced-motion`.
