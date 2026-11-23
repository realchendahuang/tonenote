# DESIGN.md — Paper Origami & Architectural Relief Craft (`paper-origami`)

> Clean-room tactile paper craft design system rooted in **Japanese origami paper folding, Yoshizawa-Randlett crease diagrams, architectural relief maquettes, and layered cut-cardstock stationery** — crafted for bilingual (`zh` / `en`) origami studios, interactive crease workbenches, and layered paper notebooks.

---

## 1. Aesthetic Doctrine: Layered Cardstock & Geometric Creases

Paper Origami treats every interface surface as a **cut sheet of heavy cotton or sumi kraft cardstock resting on an architectural cutting mat**. Depth comes from physical paper mechanics rather than glossy blur: **pure-CSS folded dog-ear corners**, **triangular diagonal crease highlights**, **cast paper relief shadows**, and **Yoshizawa-Randlett mountain and valley fold lines**.

### Non-Negotiable Paper Craft Laws

1. **Pure-CSS Folded Dog-Ear Corners (`.org-dogear` & `.org-dogear-sm`)**: Cards and featured plates clip their upper-right corner (`clip-path: polygon(...)`) and expose a turned-back underside triangle (`--org-fold-face` + `--org-fold-edge`) casting a directional shadow (`--org-fold-shadow`). Wrapping inside `.org-dogear-shell` preserves the outer relief silhouette without clipping cast shadows.
2. **Yoshizawa-Randlett Crease Grammar**: Structural dividers and diagram overlays distinguish **Mountain Folds** (`.org-crease-mountain`, vermilion dash-dot lines `--org-vermilion`) from **Valley Folds** (`.org-crease-valley`, aizome indigo dashed lines `--org-indigo`), giving technical meaning to every rule.
3. **Dual Tactile Paper Stocks**: Light mode renders **Chalk Cotton Cardstock** (`#f7f5f0` mat / `#ede9e0` secondary sheet / `#ffffff` raised Bristol), while Dark mode shifts to **Indigo Sumi Kraft Cardstock** (`#161920` mat / `#1f242e` kraft layer / `#272d3a` relief plate) — both maintaining **>= 4.5:1 WCAG AA contrast** across all ink and stamp roles.
4. **Hanko Vermilion & Aizome Indigo Stamps**: Status badges, active tabs, and primary actions evoke hand-pressed Japanese vermilion (`#cc3d2e` / `#ff6b5b` dark) and indigo (`#24477a` / `#78a9ff` dark) stationery stamps with sharp `2px`–`3px` blade-cut corners (`--org-radius-cut` / `--org-radius-stamp`).

---

## 2. Dual-Surface Color Architecture (Chalk Cotton & Indigo Sumi Kraft)

Every foreground/background pairing across light and dark cardstock is audited for **>= 4.5:1 WCAG AA contrast** (and >= 5.1:1 for muted technical specs).

| Token                  | Light Mode (Default — Chalk Cotton) | Dark Mode (Indigo Sumi Kraft)    | Paper Craft Role                                 |
| :--------------------- | :---------------------------------- | :------------------------------- | :----------------------------------------------- |
| `--org-bg`             | `#f7f5f0` (Chalk Cotton)            | `#161920` (Indigo Sumi Kraft)    | Primary atelier mat & page canvas                |
| `--org-bg-surface`     | `#ede9e0` (Cut-Cardstock Layer)     | `#1f242e` (Charcoal Kraft)       | Secondary panels, trays & archive cards          |
| `--org-bg-elevated`    | `#ffffff` (Museum Bristol)          | `#272d3a` (Raised Relief Card)   | Active sheets, forms & diagram plates            |
| `--org-bg-recess`      | `#e3ded3` (Scoring Recess)          | `#11141a` (Cutting Mat Trench)   | Input wells & layered notebook backing           |
| `--org-ink`            | `#1c1a17` (Sumi Ink)                | `#f3efe6` (Unbleached Washi)     | Headlines, fold titles (> 14:1)                  |
| `--org-ink-secondary`  | `#433e36` (Graphite Lead)           | `#cfc9bc` (Chalk Pencil)         | Descriptions & atelier notes (> 9:1)             |
| `--org-ink-muted`      | `#635c51` (Crease Gray)             | `#9c9689` (Kraft Spec Gray)      | GSM specs, angles & timestamps (> 5.1:1)         |
| `--org-vermilion`      | `#cc3d2e` (Hanko Vermilion)         | `#ff6b5b` (Luminous Vermilion)   | Mountain-fold lines, focus rings & error borders |
| `--org-vermilion-text` | `#a82c1f` (Deep Hanko Ink)          | `#ff8476` (Bright Vermilion Ink) | AA-verified stamp text & error messages          |
| `--org-indigo`         | `#24477a` (Aizome Indigo)           | `#78a9ff` (Moonlit Indigo)       | Valley-fold rules & secondary stamps             |
| `--org-indigo-text`    | `#1f3e6b` (Deep Indigo Ink)         | `#92bbff` (Pale Indigo Ink)      | AA-verified indigo labels & controls             |
| `--org-sage-text`      | `#22543d` (Washi Moss Ink)          | `#72d6a4` (Washi Jade Ink)       | Verified fold-lock & saved confirmations         |
| `--org-fold-face`      | `#ded8cb` (Turned-Back Underside)   | `#323a4b` (Kraft Underside)      | Pure-CSS triangular dog-ear flap surface         |

---

## 3. Typography Stack: Geometric Facets × Tabular Fold Specs

- **Display Sans (`--org-font-display`)**: `"Space Grotesk", "DM Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — angular geometric shoulders resonate with diagonal origami planes and bilingual museum stationery.
- **Editorial UI Sans (`--org-font-ui`)**: `"DM Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` — calm reading rhythm for step instructions and layered paper notebooks.
- **Monospace Spec (`--org-font-mono`)**: `"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace` with `tabular-nums` — aligns paper weight (`240gsm`), fold angles (`45° / 135° / 180°`), ratio codes (`1:1 · 210mm`), and pass IDs (`ORU-4082`).

---

## 4. `1.5px` Bone-Folder Iconography & Interactive Crease Plates

- **Icon Calibration (`OrigamiIcon`)**: `lucide-react` calibrated to `1.5px` (`1.6px` at `14px`, `1.5px` at `16px–18px`, `1.4px` at `22px`) to match scored fold creases without heavy visual ink bleed.
- **Crease-Diagram Plates (`OrigamiCreaseDiagram`)**: Four interactive clean-room SVG geometries (_Crane Relief / 纸鹤浮雕_, _Miura-Ori / 三浦折叠_, _Facet Pavilion / 折面亭阁_, _Star Lotus / 八瓣星棱_) supporting independent toggling of Mountain creases, Valley creases, and shaded relief planes across five sequential fold steps.

---

## 5. Tactile Fold Motion & Anti-Slop Redlines

| Token              | Value                                  | Purpose                                                |
| :----------------- | :------------------------------------- | :----------------------------------------------------- |
| `--org-dur-crease` | `140ms cubic-bezier(0.22, 1, 0.36, 1)` | Stamp button presses, crease toggles, tab switches     |
| `--org-dur-fold`   | `240ms cubic-bezier(0.22, 1, 0.36, 1)` | Cardstock lift on hover & light/dark paper transitions |
| `--org-dur-unfold` | `420ms cubic-bezier(0.22, 1, 0.36, 1)` | Perspective sheet unfold (`rotateX(-7deg -> 0deg)`)    |

- **Anti-Slop Redlines**: Never apply frosted glassmorphism or bouncy consumer springs to cardstock sheets; never allow top-right text to collide with the `22px` dog-ear flap; never render raw light red on chalk cotton paper (always use `--org-vermilion-text`); always enforce `min-w-0` on grid/flex children so `390px` mobile views remain completely free of horizontal overflow.
