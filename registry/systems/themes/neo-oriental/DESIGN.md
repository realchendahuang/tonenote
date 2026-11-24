# DESIGN.md — Neo-Oriental Zen / Song Dynasty Minimalism & Wabi-Sabi (`neo-oriental`)

> Clean-room East-Asian editorial design system grounded in **Song Dynasty ceramic restraint (Ru & Guan ware)**, classical scroll & woodblock composition, traditional stone chop-seal carving, and **wabi-sabi** quietude.

---

## 1. Aesthetic Philosophy: Stillness, Breath & Material Honesty

Neo-Oriental Zen treats the digital canvas as a sheet of hand-laid **Xuan Paper (`#f4f1ea`)** or dark carved **Inkstone (`#131412`)** rather than a glossy dashboard. Meaning emerges from negative space (_liubai_ / 留白), hairline architectural structure, and rare drops of natural mineral pigment:

1. **Contemplative Paper & Ink Polarity**:
   - **Light Mode (月白宣纸 · Xuan Paper)**: Warm unbleached Xuan Paper (`#f4f1ea`) layered with Silk (`#ece7dc`) and Fine Paper cards (`#f8f5ef`), inscribed in dense Pine Ink (`#1e1e1c`) and softened Ink Wash (`#67655e`).
   - **Dark Mode (玄墨黛瓦 · Inkstone & Night Slate)**: Deep quiet Inkstone (`#131412`) paired with Night Slate (`#1d1f1c`), illuminated by Bone White (`#ebe6db`) typography and warm crimson Cinnabar (`#d45042`). Never harsh pure `#000000` with neon edges.
2. **Traditional Mineral Pigment Discipline**:
   - **Celadon (`#63827a` / ink `#3e5b53`)**: Inspired by Ru-ware Song glaze. Used calmly for seasonal washes, quote rules, tasting meters, and secondary metadata accents.
   - **Cinnabar Seal (`#b5382a` light / `#d45042` dark)**: Reserved exclusively for authentic square chop seals (`ZenCinnabarSeal`), provenance verification stamps, and rare primary ceremonial actions. A single small cinnabar seal anchors an entire page — never flood the screen with red banners.
   - **Muted Gold (`#b29152` / ink `#7b5f2b`)**: Inspired by _kintsugi_ lacquer and gilded sutra borders. Used sparingly for hairline indices, kiln-grade annotations, and active border highlights.
3. **Architectural & Epigraphic Signatures**:
   - **Square Cinnabar Chop Seals (朱红方印)**: Rendered in two authentic carving traditions — **Yang Relief (阳文/朱文)** with crisp cinnabar borders and ink-red characters on paper, or **Yin Intaglio (阴文/白文)** with carved paper-white characters inside a solid cinnabar square.
   - **Window-Lattice Hairline Frames (`.zen-lattice-frame`)**: `1px` architectural borders enclosing a `5px` inset secondary hairline rule, evoking Song wooden window mullions (_chuangling_) and framed silk scrolls.
   - **Responsive Vertical Index Rails (`.zen-vertical-rail`)**: Uses `writing-mode: vertical-rl` and `text-orientation: upright` exclusively on desktop (`min-width: 768px`) to anchor chapter markers (`壹 · 贰 · 叁`), collapsing gracefully into a ruled horizontal index bar on narrow viewports so mobile maintains `0px` horizontal overflow.
   - **Subtle Paper Fiber Texture (`.zen-paper`)**: Imperceptible tonal paper grain layered at `3%–4.5%` opacity—never loud grunge noise.

---

## 2. Exact Color Token Architecture

| Semantic Role        | Light Mode (Xuan Paper)              | Dark Mode (Inkstone)     | Editorial Purpose                                          |
| :------------------- | :----------------------------------- | :----------------------- | :--------------------------------------------------------- |
| **Canvas Base**      | `#f4f1ea` (`--zen-bg`)               | `#131412`                | Xuan Paper / Inkstone primary viewport                     |
| **Silk Surface**     | `#ece7dc` (`--zen-bg-silk`)          | `#1d1f1c`                | Secondary rails, tasting wells, ink-wash quotes            |
| **Card / Frame**     | `#f8f5ef` (`--zen-bg-card`)          | `#171916`                | Framed exhibition cards and provenance sheets              |
| **Primary Ink**      | `#1e1e1c` (`--zen-ink`)              | `#ebe6db`                | Headlines, monograph copy, vessel titles                   |
| **Ink Wash**         | `#67655e` (`--zen-ink-wash`)         | `#9e998c`                | Captions, kiln dates, provenance metadata                  |
| **Celadon Glaze**    | `#63827a` (`--zen-celadon`)          | `#7ea399`                | Seasonal swatches, quote left-rule, active washes          |
| **Cinnabar Seal**    | `#b5382a` (`--zen-seal`)             | `#d45042`                | Square chop seals, authentication stamps, primary seal CTA |
| **Muted Gold**       | `#b29152` (`--zen-gold`)             | `#c9a767`                | Hairline gilding, edition markers, active indices          |
| **Lattice Hairline** | `rgba(30,30,28,0.14)` (`--zen-rule`) | `rgba(235,230,219,0.13)` | Window-lattice frames, catalog rows, margin dividers       |

---

## 3. Typography & Cross-Script Guardrails

- **Editorial Display (`--zen-font-display`)**: `"Cormorant Garamond", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`.
  - **Why no legacy Songti?** Traditional system Songti renders brittle horizontal strokes and uneven weights on digital UI screens. Pairing classical `Cormorant Garamond` (for Latin headlines, Roman numerals, and exhibition dates) with light/regular modern CJK sans (`PingFang SC` / `Noto Sans SC`) achieves museum-grade contemporary East-Asian serenity.
- **Monograph & UI Body (`--zen-font-sans`)**: `"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif` with generous `1.75–1.95` reading line-height and `0.02em` character breathing room on Chinese titles.
- **Archival Index Monospace (`--zen-font-mono`)**: `"JetBrains Mono", ui-monospace, monospace` with `tabular-nums` for accession IDs (`SONG-042`), firing temperatures (`1280°C`), and paper weight specifications (`120 GSM`).

---

## 4. Brush-Thin Iconography (`1.25px` Spec)

- **Base Library**: `lucide-react` wrapped by `ZenIcon` enforcing delicate `1.25px` hairline strokes (`1.35px` at `13px`, `1.25px` at `15–18px`, `1.15px` at `22px`).
- **Active State**: Avoid heavy neon glows or saturated pill fills. Signal selection through Pine Ink contrast, a hairline underline/border, a subtle celadon wash, or an adjacent `ZenCinnabarSeal`.
- **Clean-Room Craft Specimens (`ZenSpecimenGlyph`)**: Six minimalist line drawings (Ru-ware celadon vase, tea bowl, coiled incense, window lattice, bamboo leaf, inkstone moon) built purely in vector SVG with `1.25px` strokes.

---

## 5. Ink-Breath Motion Choreography

| Token              | Value                                  | Contemplative Behavior                                                 |
| :----------------- | :------------------------------------- | :--------------------------------------------------------------------- |
| `--zen-dur-hover`  | `240ms cubic-bezier(0.22, 1, 0.36, 1)` | Quiet hairline border darkening and silk wash tint                     |
| `--zen-dur-seal`   | `360ms cubic-bezier(0.22, 1, 0.36, 1)` | Deliberate chop-seal press & gentle settle (`zen-seal-imprint`)        |
| `--zen-dur-breath` | `560ms cubic-bezier(0.22, 1, 0.36, 1)` | Unhurried ink-breath reveal (`translateY(8px) -> 0`, opacity `0 -> 1`) |
| `--zen-dur-season` | `720ms cubic-bezier(0.22, 1, 0.36, 1)` | Slow seasonal glaze crossfade (Celadon / Ochre / Ink)                  |

- **Zero Spring Bounce**: Bouncy elastic curves shatter contemplative serenity. Every transition decelerates smoothly to rest and collapses cleanly under `prefers-reduced-motion: reduce`.

---

## 6. Anti-Slop Redlines (Strictly Forbidden)

- **DO NOT** clutter Neo-Oriental layouts with generic "oriental kitsch" (bright festival red gradients, golden dragon borders, cloud clip-art, or pseudo-calligraphy brush fonts).
- **DO NOT** apply stiff legacy system Songti (`SimSun` / `STSong`) to CJK UI chrome or dense interactive tables.
- **DO NOT** fill cards with heavy drop shadows, neon glows, or rounded `24px` bubble pills — stay faithful to sharp `0px–4px` paper corners and `1px` window-lattice frames.
- **DO NOT** force vertical `writing-mode: vertical-rl` onto narrow mobile screens without collapsing to horizontal flow; preserve `0px` horizontal overflow at `390px`.
