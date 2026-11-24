# DESIGN.md — Hand-Drawn Sketch & Paper Notebook (`hand-drawn`)

> Clean-room tactile illustration and stationery UI system inspired by **Excalidraw virtual whiteboards, dot-grid bullet journals, and hand-annotated study notebooks** — engineered for joyful, approachable bilingual (`zh` / `en`) creative workspaces.

---

## 1. Aesthetic Doctrine: Joyful Human Imperfection

Hand-Drawn Sketch intentionally trades corporate sterility for **warm paper, organic hand-drawn contours, highlighter markers, and taped sticky notes**. Every element feels sketched with a 0.7mm fineliner on real notebook paper rather than stamped out of cold chrome.

### Non-Negotiable Organic Craft Laws

1. **Wobbly Hand-Drawn Borders**: Replace rigid uniform `rounded-lg` boxes with asymmetric organic border radii (`border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px`) and sturdy `2px` ink outlines (`--skt-stroke`) paired with crisp `2px`–`3px` hard ink offset shadows (zero blurry soft glows).
2. **Toggleable Real Paper & Chalkboard Grounds**: Light Mode lives on warm cream notebook paper (`#fcfaf2`) supporting live **Dot-Grid** (`.skt-paper-dots`), **Graph-Paper** (`.skt-paper-grid`), and **Plain** (`.skt-paper-plain`) textures. Dark Mode transforms seamlessly into a **Slate Chalkboard** (`#1c1e24`) drawn in crisp chalk ink (`#f4f2ea`).
3. **Highlighter Marker Swatches**: Color enters through four calibrated translucent highlighter tones — **Butter Yellow**, **Mint**, **Coral**, and **Sky** — which shift automatically to deep rich chalk-washes with luminous pastel ink in Dark Mode so contrast stays effortlessly readable (`> 8.5:1`).
4. **Masking-Tape Sticky Notes & Margin Doodles**: Brainstorm cards and key reminders sit on tilted (`-1.5deg` / `+1.5deg`) sticky notes held down by translucent washi masking tape, accented by clean-room SVG sketchy underlines, curved arrows, and margin doodles.

---

## 2. Paper & Chalkboard Color System

| Token                 | Light Mode (Cream Notebook)  | Dark Mode (Slate Chalkboard)    | Tactile Role                                |
| :-------------------- | :--------------------------- | :------------------------------ | :------------------------------------------ |
| `--skt-bg`            | `#fcfaf2` (Warm Cream Paper) | `#1c1e24` (Slate Chalkboard)    | Primary notebook / whiteboard sheet         |
| `--skt-bg-surface`    | `#f5f0e1` (Kraft Stock)      | `#252831` (Chalkboard Tray)     | Recessed toolbar / secondary slip           |
| `--skt-bg-elevated`   | `#fffef9` (Fresh Index Slip) | `#2c303b` (Pinned Note Surface) | Active cards, modal slips, inputs           |
| `--skt-ink`           | `#1f2328` (Graphite Ink)     | `#f4f2ea` (Chalk Ink)           | Primary hand-lettering & strokes (> 14.5:1) |
| `--skt-ink-secondary` | `#434952` (Pencil Graphite)  | `#d5d2c8` (Soft Chalk)          | Study notes & prose (> 8.8:1)               |
| `--skt-ink-muted`     | `#5b626d` (Faint Pencil)     | `#a4a8b3` (Chalk Dust)          | Margin captions & timestamps (> 5.5:1)      |
| `--skt-hl-yellow`     | `#fff07c` (Butter Fill)      | `#4b4218` (Night Yellow Fill)   | Butter Yellow highlighter fill              |
| `--skt-hl-yellow-ink` | `#1f2328` (Graphite Ink)     | `#fef08a` (Chalk Yellow Ink)    | Foreground ink on Yellow highlighter        |
| `--skt-hl-mint`       | `#b7f4d8` (Mint Fill)        | `#163f31` (Night Mint Fill)     | Mint marker fill                            |
| `--skt-hl-mint-ink`   | `#143326` (Deep Pine Ink)    | `#a7f3d0` (Soft Mint Ink)       | Foreground ink on Mint marker               |
| `--skt-hl-coral`      | `#ffc2d1` (Coral Fill)       | `#4c202d` (Night Coral Fill)    | Coral warning highlighter fill              |
| `--skt-hl-coral-ink`  | `#3c1421` (Deep Wine Ink)    | `#fecdd3` (Soft Coral Ink)      | Foreground ink on Coral warning             |
| `--skt-hl-sky`        | `#bae6fd` (Sky Fill)         | `#17374c` (Night Sky Fill)      | Sky diagram highlighter fill                |
| `--skt-hl-sky-ink`    | `#102a43` (Deep Navy Ink)    | `#bae6fd` (Chalk Sky Ink)       | Foreground ink on Sky note                  |

---

## 3. Friendly Handwritten & Crisp CJK Typography

- **Display Hand-Lettering (`--skt-font-display`)**: `"Architects Daughter", "Patrick Hand", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
  - Expressive hand-printed Latin titles, whiteboard headers, and sticky-note headings paired cleanly with crisp modern CJK sans-serif (`Noto Sans SC` / `PingFang SC`) — completely free of stiff legacy serif fonts.
- **Notebook Body (`--skt-font-body` / `--skt-font-hand`)**: Latin labels carry conversational `Patrick Hand` charm while dense Chinese study notes remain effortlessly scannable at `14px–16px` with relaxed `1.75` line-height.
- **Drafting Mono (`--skt-font-mono`)**: `"JetBrains Mono", ui-monospace, monospace` for roughness ratios, border-radius readouts, and checklist counts.

---

## 4. `2px` Sketchy Rounded Iconography & SVG Doodles

- **Marker Calibration (`SketchIcon`)**: `lucide-react` calibrated to `strokeWidth: 2` with `.skt-icon-round` enforcing `stroke-linecap: round; stroke-linejoin: round;` so every icon feels drawn with the same felt-tip pen as the wobbly borders.
- **Custom Clean-Room Sketch Primitives**:
  - `SketchUnderline`: Hand-drawn double-pass wavy SVG underline beneath key headline words.
  - `SketchArrow`: Imperfect curved/horizontal hand-drawn arrows connecting whiteboard flow nodes.
  - `SketchDoodle`: Six margin doodles (`star`, `lightbulb`, `spiral`, `bookmark`, `sparkle`, `check-loop`) usable as interactive clickable study pins.
  - `SketchTape`: Translucent slightly angled washi masking tape strip pinning sticky notes to the canvas.

---

## 5. Motion Signature: Pencil-Bounce Spring

| Token              | Value                                     | Purpose                                                             |
| :----------------- | :---------------------------------------- | :------------------------------------------------------------------ |
| `--skt-dur-jot`    | `140ms cubic-bezier(0.22, 1, 0.36, 1)`    | Button press offset shift (`translate(2px, 2px)`), highlighter swap |
| `--skt-dur-slip`   | `280ms cubic-bezier(0.22, 1, 0.36, 1)`    | Paper-mode background switch & note panel transitions               |
| `--skt-dur-bounce` | `340ms cubic-bezier(0.34, 1.56, 0.64, 1)` | Sticky-note pop-in, checkbox tick spring, toggle thumb bounce       |
| `--skt-dur-draw`   | `460ms cubic-bezier(0.34, 1.56, 0.64, 1)` | Sketchy SVG underline stroke-draw & playful sticky wiggle           |

- All motion honors `prefers-reduced-motion: reduce`.
- **Tactile Feedback**: Interactive buttons depress physically into their `3px` hard ink shadow (`active:translate-x-[2px] active:translate-y-[2px]`), giving tactile analog snap.

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** use blurry soft drop shadows (`shadow-lg`, `shadow-xl`) or glassmorphic backdrop blur — stick strictly to flat paper tones, `2px` ink outlines, and crisp hard offset ink shadows.
- **DO NOT** leave Light-Mode neon yellow (`#fff07c`) with white text in Dark Mode — always pair `--skt-hl-yellow` / `--skt-hl-mint` / `--skt-hl-coral` / `--skt-hl-sky` with their corresponding `-ink` tokens (`--skt-hl-yellow-ink`, `--skt-hl-mint-ink`, `--skt-hl-coral-ink`, `--skt-hl-sky-ink`) so Dark Chalkboard sticky notes and highlights maintain AAA contrast.
- **DO NOT** over-rotate cards beyond `±2deg` or let tilted sticky notes trigger horizontal overflow on `390px` mobile viewports — keep tilts subtle (`-1.5deg` / `+1.5deg`) inside padded containers with `overflow-x-hidden`.
- **DO NOT** use stiff legacy CJK serif fonts — keep Chinese lettering clean and modern with `PingFang SC` / `Noto Sans SC`.
