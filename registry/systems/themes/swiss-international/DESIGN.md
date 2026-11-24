# DESIGN.md — Swiss International Typographic Style & Bauhaus Grid (`swiss-international`)

> Clean-room architectural design system interpreting **International Typographic Style (Swiss Style)** — pioneered by Josef Müller-Brockmann, Armin Hofmann, Emil Ruder, and the Bauhaus Dessau constructivist tradition — engineered for modern bilingual (`zh` / `en`) web interfaces.

---

## 1. Aesthetic Doctrine: Pure Mathematical Objectivity

Swiss International design rejects ornament, nostalgic texture, simulated depth, and decorative chrome. Every pixel on the viewport earns its place through **mathematical proportion**, **asymmetrical balance**, and **typographic hierarchy**.

### Non-Negotiable Structural Laws

1. **Zero Border Radius (`0px`) Everywhere**: Buttons, inputs, cards, badges, toggles, callouts, progress strips, and avatars are strictly sharp `90°` rectangles (except intentional Bauhaus pure geometric circles used solely as graphic structural anchors).
2. **Zero Drop Shadows & Zero Gradients**: Never simulate elevation with `box-shadow`, glassmorphism, or linear color washes. Hierarchy is established exclusively through **exposed `1px` and `2px` architectural hairlines**, typographic scale jumps, and stark figure-ground polarity inversion.
3. **Exposed 12-Column Asymmetrical Grid**: Grids are not hidden implementation details—they are the visible architectural skeleton. Prefer dynamic asymmetrical ratios (`5:7`, `3:9`, `4:8`, `3:6:3`) over timid centered symmetry.
4. **Typography IS the Interface**: Oversized tight-tracked Neo-Grotesque headlines, flush-left rag-right body columns, strict sequential indexing (`01 / 02 / 03`), and tabular monospace metadata rails replace decorative illustrations and bulky chrome.

---

## 2. Archival Color System & 90 / 8 / 2 Restraint Ratio

Color in Swiss International design operates as a high-contrast printing press register: **90% Archival Paper + Pure Ink**, **8% Neutral Structural Surface**, and **2% International Signal Red** (with Bauhaus Cobalt & Ochre reserved strictly for geometric classification anchors or diagrammatic markers).

| Token                 | Light Mode (Archival Print)          | Dark Mode (Exhibition Charcoal) | Structural Role                                    |
| :-------------------- | :----------------------------------- | :------------------------------ | :------------------------------------------------- |
| `--sws-bg`            | `#f5f4ef` (Archival Museum Paper)    | `#0e0e0e` (Exhibition Charcoal) | Primary exhibition canvas                          |
| `--sws-bg-surface`    | `#eceae2`                            | `#171716`                       | Recessed drafting sheet / secondary column         |
| `--sws-bg-elevated`   | `#fbfaf7`                            | `#20201e`                       | Specimen plate / active table cell                 |
| `--sws-ink`           | `#0d0d0d` (Pure Ink)                 | `#f2f0ea` (Archival Bone)       | Primary typography & active inverted surfaces      |
| `--sws-ink-secondary` | `#3b3a36`                            | `#cbc8be`                       | Long-form monograph body prose (> 9:1 contrast)    |
| `--sws-ink-muted`     | `#595852`                            | `#9f9c92`                       | Captions, coordinates, metadata rails (> 5.8:1)    |
| `--sws-rule`          | `#0d0d0d`                            | `#f2f0ea`                       | Exposed `1px` / `2px` architectural grid hairlines |
| `--sws-rule-subtle`   | `#c8c5ba`                            | `#383733`                       | Internal sub-column dividers & matrix baselines    |
| `--sws-red`           | `#e10600` (International Signal Red) | `#ff2a22`                       | Primary action, active rule, live grid overlay     |
| `--sws-red-ink`       | `#ffffff`                            | `#0e0e0e`                       | Calibrated AA+ foreground over Signal Red          |
| `--sws-cobalt`        | `#0047ab` (Bauhaus Cobalt)           | `#4f8ff7`                       | Structural geometric accent / secondary class      |
| `--sws-ochre`         | `#eab308` (Bauhaus Ochre)            | `#facc15`                       | Structural geometric accent / caution specimen     |

> **Contrast Rule**: Notice that in Dark Mode (`#ff2a22`), foreground text switches to deep charcoal (`--sws-red-ink: #0e0e0e`) to preserve `> 5.1:1` WCAG AA legibility, whereas Light Mode (`#e10600`) pairs with pure white (`#ffffff`, `4.9:1`).

---

## 3. Typography & Asymmetric Hierarchy

- **Display Stack (`--sws-font-display`)**: `"Helvetica Neue", "Inter", "PingFang SC", "Noto Sans SC", Arial, sans-serif`
  - Monumental poster display: `clamp(2.5rem, 8.5vw, 5.75rem)`, weight `800–900`, tracking `-0.04em`, leading `0.94` (for Latin) / `1.04` (for CJK display so glyphs stay dense yet uncollided).
- **Editorial Body Stack (`--sws-font-sans`)**: Flush-left, rag-right (`text-left`), `15px–16px`, line-height `1.65` (`1.72` for Chinese prose), max measure `58–66ch`.
- **Archival Index Mono (`--sws-font-mono`)**: `"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace`
  - Used for sequential index markers (`01`, `02`, `03`), coordinates (`47°22'N 8°32'E`), DIN formats (`DIN A1 · 594×841mm`), timestamps, and column headers with `font-variant-numeric: tabular-nums`.
- **Strict Alignment**: Never center-align long paragraphs or multi-column hero headers. Anchor every text block hard against its left column hairline.

---

## 4. Architectural Drafting Iconography & Bauhaus Geometry

- **Lineweight (`SwissIcon`)**: `lucide-react` calibrated to `1.5px` stroke (`1.6px` at `14px`, `1.4px` at `22px`) with `.sws-icon-square` enforcing `stroke-linecap: square; stroke-linejoin: miter;`.
- **Active State Treatment**: No soft hover backgrounds or pill glows. Active icons flip cleanly into **polarity inversion** (solid ink square with paper icon) or pair with a solid `6×6px` International Signal Red indicator square.
- **Bauhaus Structural Anchors (`SwissGeometricAnchor`)**: Six pure clean-room geometric plates (`quarter-arc`, `split-circle`, `diagonal-truss`, `grid-matrix`, `signal-target`, `offset-bars`) act as spatial counterweights inside asymmetrical poster and monograph layouts.

---

## 5. Motion Signature: Drafting-Rule Linearity (Zero Bounce)

| Token               | Value                              | Purpose                                                                               |
| :------------------ | :--------------------------------- | :------------------------------------------------------------------------------------ |
| `--sws-dur-instant` | `0ms`                              | Stark figure-ground polarity inversion on index switches & active grid cells          |
| `--sws-dur-snap`    | `90ms linear`                      | Button polarity fill, hairline rule color transitions, mechanical `[0/1]` switch flip |
| `--sws-dur-slide`   | `140ms cubic-bezier(0.2, 0, 0, 1)` | Tab indicator slide rule, disclosure grid expansion (`0fr → 1fr`), index shift        |
| `--sws-dur-reveal`  | `200ms cubic-bezier(0.2, 0, 0, 1)` | Architectural horizontal hairline draw (`scaleX(0 → 1)`)                              |

- All motion honors `prefers-reduced-motion: reduce` by collapsing durations to `0.01ms`.
- **Zero Spring Policy**: Elastic bounce, rubber-band overshoot, floating hover elevation, and blurry fade-ins violate the mathematical restraint of Swiss modernism and are strictly forbidden.

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** introduce rounded corners (`rounded-md`, `rounded-lg`, `rounded-full`) on buttons, cards, inputs, tabs, or toggles — keep every interactive surface at strict `0px`.
- **DO NOT** use `box-shadow`, `backdrop-filter` blur glass, or background gradients to separate panels — separate every region with exposed `1px` or `2px` hairline borders.
- **DO NOT** overuse Signal Red, Cobalt, and Ochre together across body prose — reserve red for decisive structural punctuation and Bauhaus primaries strictly for geometric anchor plates and compact classification squares.
- **DO NOT** center-align everything into a generic SaaS landing stack — commit to asymmetrical `12`-column proportions, exposed column rules, and rigorous flush-left typographic alignment.
