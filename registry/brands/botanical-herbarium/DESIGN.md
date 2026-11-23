# DESIGN.md — Botanical Herbarium (`botanical-herbarium`)

> Clean-room historical botanical design system rooted in **18th-century pressed herbarium specimen plates, Royal Botanic Gardens Kew archival mounting standards, Biodiversity Heritage Library copperplate monographs, and Curtis's Botanical Magazine (est. 1787)** — engineered for bilingual (`zh` / `en`) natural history collections, taxonomy archives, ethnobotanical field journals, scholarly monographs, and serene calm-organic interfaces.

---

## 1. Philosophy & Visual Thesis: Pressed Herbarium Stillness, Copperplate Precision & Archival Longevity

In the eighteenth century, naturalists and botanical illustrators — working across the herbaria of Uppsala, Kew, Leiden, and Paris — faced a remarkable craft problem: how to preserve fragile, fleeting plant life for centuries so future scholars could inspect leaf venation, spore geometry, floral dissection, and collection provenance at a single glance. Their answer was the **mounted herbarium folio sheet** paired with the **copperplate botanical engraving**. A dried fern frond or rosehip sprig was centered onto heavyweight, acid-free cotton-rag vellum (`#f6f1e3`), secured across its woody stem by narrow strips of gummed archival linen tape (`#e7dec6`), bordered by fine double-ruled accession lines, and accompanied by a rectangular museum label in the lower-right corner recording the italic Latin binomial (_Polypodium vulgare_ L.), family name, collector, locality, elevation, and accession date.

**Botanical Herbarium (`botanical-herbarium`)** brings that exact tactile quietude and scientific rigor into digital product design. Unlike contemporary eco-tech dashboards that lean on electric lime gradients, glossy leaf icons, and bouncy wellness animations, this movement honors the discipline of paper conservation and botanical taxonomy. Surfaces step softly through aged cotton vellum (`#f6f1e3`), folio backing rag (`#ece4d1`), bright unaged mounting sheets (`#fbf8ee`), and shallow wooden drawer recesses (`#e4dac3`). Ink is never synthetic `#000000` — it is warm iron-gall copperplate ink (`#1d231b`) softened by centuries of oxidation. Chromatic emphasis is earned sparingly from authentic botanical pigments: **pressed botanical moss (`#345934`)**, **dried rosehip ochre (`#9c4326`)**, **botanical woad indigo (`#2b4c6f`)**, and **gum-arabic amber (`#78501a`)**.

When study continues after dusk inside the specimen room, the system shifts seamlessly into **Cabinet-Drawer Dark Conservatory Mode (`.dark`)** on deep cedar-moss shadows (`#141914` / `#1c231b` / `#232c22`), where warm archival ivory typography (`#eee9d8`) and luminous sage-moss (`#8bc086`) preserve calm eye comfort while maintaining full WCAG 2.1 AA legibility across every control and taxonomy tag.

### Botanical Herbarium vs. Generic Eco-Tech & Wellness Templates (Mandatory Distinction)

| Dimension              | Botanical Herbarium (`botanical-herbarium`)                                                                                                                                             | Generic Green SaaS / Eco-Startup UI (Forbidden Here)                                                         |
| :--------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------- |
| **Emotional Register** | **18th-century museum calm, scholarly taxonomy rigor, tactile paper longevity**                                                                                                         | Hyper-cheerful wellness app, bright startup carbon-tracker, synthetic jungle aesthetic                       |
| **Color Palette**      | **Aged archival vellum (`#f6f1e3` / `#ece4d1`)**, iron-gall ink (`#1d231b`), pressed moss (`#345934`), dried rosehip ochre (`#9c4326`), dark conservatory (`#141914` / `#1c231b`)       | Stark pure `#ffffff` paired with neon `#22c55e` lime gradients, mint glassmorphism, and cool blue-gray cards |
| **Structural Framing** | **Double-ruled museum accession borders (`.hrb-folio`)**, corner linen mounting strips (`.hrb-linen-strip`), centimeter ruler ticks (`.hrb-scale-ticks`), and `2px` trimmed rag corners | Pillowy `rounded-3xl` floating bubbles, heavy drop shadows, and frosted `backdrop-blur` overlays             |
| **Illustration Craft** | **Pure-SVG copperplate botanical plates (`HrbSpecimenPlate`)** rendered with fine `1.1px–1.5px` vein hatching, delicate specimen washes, and natural stem asymmetry                     | Cartoon flat vector monstera clip-art or generic stock leaf photography                                      |
| **Typographic Voice**  | **Old-style monograph serif (`EB Garamond`)** with italic Latin binomials (_Rosa canina_ L.) paired with tabular monospace accession codes (`ARH-1784-042`)                             | Uniform geometric rounded sans-serif with oversized marketing metrics                                        |

### Non-Negotiable Herbarium Laws

1. **Archival Paper Warmth First**: Every light surface lives inside the warm cotton-rag parchment family (`--hrb-bg`, `--hrb-bg-surface`, `--hrb-bg-elevated`, `--hrb-bg-recess`), while every dark surface lives inside deep pressed-cabinet green-charcoal (`#141914` to `#232c22`). Never leak cold `#f8fafc` Tailwind grays or sterile `#000000` black.
2. **Binomial Typography Hierarchy**: Whenever a botanical specimen, collection record, or plate study is introduced, pair its common title with its **italic Latin binomial** (`_Genus species_ Author`) set in `--hrb-font-serif` (`italic`), anchored by an uppercase family tag (`POLYPODIACEAE`) and tabular monospace accession number (`ARH-1784-042`).
3. **Pigment Semantics Over Decoration**: Pressed botanical moss (`--hrb-moss`) owns primary actions, focus indicators, and verified conservation status; dried rosehip ochre (`--hrb-rosehip`) owns specimen seals, pressed floral highlights, and accessible form error alerts; botanical woad (`--hrb-woad`) owns aquatic/coastal provenance and archival references; gum ochre (`--hrb-ochre`) owns aging warnings and catalog notes.
4. **Linen Mounting & Scale Discipline**: Major plates declare real physical context via fine linen mounting strips (`.hrb-linen-strip`), double-ruled accession borders, and centimeter scale bars (`0–5 cm`), reminding the viewer that every digital frame echoes a physical mounted specimen folio.
5. **Restrained Copperplate Motion**: Herbarium specimens are pressed flat under wooden weights for weeks before mounting. Interface transitions (`--hrb-ease-press`) settle calmly without spring overshoot, wobble, or flashy parallax.

---

## 2. Color & Surface Hierarchy (Dual-Polarity Token Table)

Both **Archival Cotton Vellum Plate (`:root`, default Light Mode)** and **Cabinet-Drawer Dark Conservatory (`.dark`)** expose a synchronized semantic token vocabulary under the strict `--hrb-*` namespace. Every single token below matches `tokens.css` one-to-one with zero drift:

| Token                 | `:root` (Archival Cotton Vellum)                                             | `.dark` (Dark Conservatory Cabinet)                                    | Botanical Material & UI Role                                        |
| :-------------------- | :--------------------------------------------------------------------------- | :--------------------------------------------------------------------- | :------------------------------------------------------------------ |
| `--hrb-bg`            | `#f6f1e3` (Archival Cotton Vellum)                                           | `#141914` (Conservatory Cabinet Floor)                                 | Primary page canvas (`.hrb-root`)                                   |
| `--hrb-bg-surface`    | `#ece4d1` (Folio Backing Rag)                                                | `#1c231b` (Cedar Specimen Tray)                                        | Secondary header bands, filter trays, and table headers             |
| `--hrb-bg-elevated`   | `#fbf8ee` (Unaged Rag Mounting Sheet)                                        | `#232c22` (Lifted Herbarium Drawer)                                    | Elevated specimen folios, taxonomy cards, and input fields          |
| `--hrb-bg-recess`     | `#e4dac3` (Pressed Specimen Well)                                            | `#0e120e` (Deep Cabinet Recess)                                        | Recessed empty drawers, loader tracks, and switch wells             |
| `--hrb-bg-moss`       | `#e6ede1` (Pressed Lichen Tint)                                              | `#192619` (Shaded Fern Alcove)                                         | Soft organic highlight wash for featured botanical bands            |
| `--hrb-ink`           | `#1d231b` (Iron-Gall Copperplate Ink)                                        | `#eee9d8` (Warm Archival Ivory)                                        | Primary display headings, binomials, and specimen titles            |
| `--hrb-ink-secondary` | `#333c2f` (Faded Field-Note Ink)                                             | `#cbc5b2` (Soft Vellum Chalk)                                          | Curatorial commentary, locality notes, and body paragraphs          |
| `--hrb-ink-muted`     | `#4e5848` (Graphite Herbarium Pencil)                                        | `#a4a191` (Muted Conservatory Ash)                                     | Accession timestamps, scale labels, and field metadata              |
| `--hrb-on-ink`        | `#fbf8ee`                                                                    | `#141914`                                                              | High-contrast foreground strictly inside `--hrb-ink` buttons        |
| `--hrb-border`        | `#cbc0a6` (Inner Accession Hairline)                                         | `#323f30` (Cabinet Drawer Seam)                                        | Internal row dividers, inner double-rule strokes, and card seams    |
| `--hrb-border-strong` | `#706854` (Outer Folio Border)                                               | `#5a6a55` (Outer Conservatory Rule)                                    | Outer `.hrb-folio` frames, ruler ticks, and input borders           |
| `--hrb-linen-tape`    | `#e7dec6` (Gummed Linen Strip)                                               | `#2c3529` (Darkened Archival Linen)                                    | Decorative specimen mounting tape strips (`.hrb-linen-strip`)       |
| `--hrb-grid-line`     | `rgba(52, 89, 52, 0.08)`                                                     | `rgba(139, 192, 134, 0.08)`                                            | Faint laid-paper ledger lines (`.hrb-vellum-grain`)                 |
| `--hrb-accent`        | `#345934` (Pressed Botanical Moss)                                           | `#8bc086` (Conservatory Sage-Moss)                                     | Canonical primary brand accent token for system exports             |
| `--hrb-on-accent`     | `#fbf8ee`                                                                    | `#0e120e`                                                              | High-contrast ink strictly paired with `--hrb-accent`               |
| `--hrb-moss`          | `#345934` (Pressed Botanical Moss)                                           | `#8bc086` (Conservatory Sage-Moss)                                     | Primary CTA fill, active switch tracks, and keyboard focus rings    |
| `--hrb-moss-hover`    | `#274527` (Deep Forest Moss Hover)                                           | `#a2d19d` (Bright Sage Hover)                                          | Hover and active press state for primary moss actions               |
| `--hrb-moss-text`     | `#2a4a2a` (AA Botanical Moss Ink)                                            | `#9ad095` (AA Conservatory Sage Ink)                                   | AA-verified moss links, active tab labels, and verified badges      |
| `--hrb-on-moss`       | `#fbf8ee`                                                                    | `#0e120e`                                                              | Foreground ink strictly paired with `--hrb-moss` fills              |
| `--hrb-moss-soft`     | `rgba(52, 89, 52, 0.12)`                                                     | `rgba(139, 192, 134, 0.16)`                                            | Translucent wash for verified specimen and family badges            |
| `--hrb-rosehip`       | `#9c4326` (Dried Rosehip Ochre)                                              | `#ee9472` (Warm Pressed Coral)                                         | Secondary museum wax-stamp CTA fill and error field borders         |
| `--hrb-rosehip-hover` | `#7e341c` (Roasted Rosehip Hover)                                            | `#f5a98c` (Soft Coral Hover)                                           | Hover/active state for rosehip actions                              |
| `--hrb-rosehip-text`  | `#8c391e` (AA Rosehip Ink)                                                   | `#f4a182` (AA Conservatory Coral)                                      | AA-verified floral metadata, endangered flags, and `role="alert"`   |
| `--hrb-on-rosehip`    | `#fbf8ee`                                                                    | `#141914`                                                              | Foreground ink strictly paired with `--hrb-rosehip` fills           |
| `--hrb-rosehip-soft`  | `rgba(156, 67, 38, 0.11)`                                                    | `rgba(238, 148, 114, 0.16)`                                            | Soft pressed-petal tint for fragile or type-specimen stamps         |
| `--hrb-woad`          | `#2b4c6f` (Botanical Woad Indigo)                                            | `#89b7e6` (Night Woad Mist)                                            | Archival reference action fill and coastal habitat badges           |
| `--hrb-woad-hover`    | `#203a56`                                                                    | `#a1c8f0`                                                              | Hover/active state for woad archival controls                       |
| `--hrb-woad-text`     | `#254363` (AA Woad Ink)                                                      | `#9bc4ee` (AA Night Woad Ink)                                          | AA-verified monograph cross-references and habitat notes            |
| `--hrb-on-woad`       | `#fbf8ee`                                                                    | `#0e120e`                                                              | Foreground ink strictly paired with `--hrb-woad` fills              |
| `--hrb-woad-soft`     | `rgba(43, 76, 111, 0.11)`                                                    | `rgba(137, 183, 230, 0.16)`                                            | Delicate watercolor woad tint for archival tags                     |
| `--hrb-ochre`         | `#78501a` (Herbarium Gum Ochre)                                              | `#ddb468` (Conservatory Amber Seal)                                    | Mounting wax accent, vintage collection highlight, and amber stamps |
| `--hrb-ochre-hover`   | `#5f3e13`                                                                    | `#e8c480`                                                              | Hover/active state for ochre seal buttons                           |
| `--hrb-ochre-text`    | `#6b4615` (AA Ochre Ink)                                                     | `#e6c078` (AA Amber Seal Ink)                                          | AA-verified collector dates, drying notes, and caution badges       |
| `--hrb-on-ochre`      | `#fbf8ee`                                                                    | `#141914`                                                              | Foreground ink strictly paired with `--hrb-ochre` fills             |
| `--hrb-ochre-soft`    | `rgba(120, 80, 26, 0.12)`                                                    | `rgba(221, 180, 104, 0.16)`                                            | Subtle aged-gum tint for archival cabinet callouts                  |
| `--hrb-shadow-folio`  | `0 12px 26px -18px rgba(29, 35, 27, 0.26), 0 1px 3px rgba(29, 35, 27, 0.08)` | `0 16px 34px -18px rgba(0, 0, 0, 0.72), 0 2px 6px rgba(0, 0, 0, 0.44)` | Subtle rag-folio elevation over the herbarium table                 |
| `--hrb-shadow-recess` | `inset 0 2px 6px rgba(29, 35, 27, 0.08)`                                     | `inset 0 2px 8px rgba(0, 0, 0, 0.56)`                                  | Shallow cabinet tray shadow inside `.hrb-recess` wells              |

---

## 3. Typography & CJK Discipline

Eighteenth-century botanical plates achieve their quiet majesty through a strict three-voice typographic canon: **old-style book serif** for species plates and italic Latin binomials, **restrained scholarly sans-serif** for modern curatorial prose and bilingual cabinet descriptions, and **tabular monospace** for accession numbers, centimeter scales, and historical collection dates.

| Role                           | Token / Utility                   | Scale & Leading           | Weight & Tracking                          | Herbarium Usage                                                                       |
| :----------------------------- | :-------------------------------- | :------------------------ | :----------------------------------------- | :------------------------------------------------------------------------------------ |
| **Monograph & Binomial Serif** | `--hrb-font-serif` (`.hrb-serif`) | `24px–48px` / `1.08–1.24` | `500–700`, italic `400–600`, `-0.01em`     | Plate titles, italic Latin binomials (_Polypodium vulgare_ L.), exhibition headings   |
| **Curatorial Field-Note Sans** | `--hrb-font-sans`                 | `13px–15px` / `1.62–1.72` | `400–600`, `0`                             | Locality provenance, habitat essays, cabinet filters, form labels                     |
| **Accession & Scale Mono**     | `--hrb-font-mono` (`.hrb-mono`)   | `10px–13px` / `1.42`      | `400–600`, `0.08em–0.14em`, `tabular-nums` | Accession codes (`ARH-1784-042`), elevation (`380 m`), dates (`14 JUN 1792`), cm bars |

### Exact Font Stacks (`tokens.css`)

- `--hrb-font-serif`: `"EB Garamond", "Noto Serif SC", "PingFang SC", "Hiragino Sans GB", Georgia, serif`
- `--hrb-font-sans`: `"IBM Plex Sans", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif`
- `--hrb-font-mono`: `"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace`
- All web fonts load dynamically via `brand.json` Google Fonts URLs with `display=swap`. Zero `@import url(...)` rules appear in `tokens.css`, and zero proprietary binary font files are bundled.

### Bilingual (`zh` / `en`) Typesetting Rules

1. **Latin Binomial & Chinese Common Name Pairing**: Never italicize Chinese characters (`Noto Serif SC` / `PingFang SC`), as synthetic slant degrades Ming/Song stroke endings. Instead, set the Chinese species name upright in `.hrb-serif` (`font-semibold leading-[1.26]`) and display the companion Latin binomial in true italic `EB Garamond` directly underneath (e.g., `欧亚多足蕨` / _Polypodium vulgare_ L.).
2. **Tabular Ledger Alignment**: Every accession code (`ARH-1784-042`), year (`1792`), herbarium cabinet drawer (`CAB-04`), and elevation (`1,140 m`) MUST carry `.hrb-mono` (`font-variant-numeric: tabular-nums`) so vertical columns stay razor-aligned across bilingual data tables.
3. **Tracking Calibration**: Apply `uppercase` with `tracking-[0.12em]` to Latin botanical family stamps (`POLYPODIACEAE`, `ROSACEAE`, `GINKGOACEAE`); keep Chinese family tags (`水龙骨科`, `蔷薇科`) at gentle `tracking-[0.04em]` without uppercase transforms.

---

## 4. Layout Rhythm, Geometry & 390px Mobile Safety

1. **Museum Accession Framing (`.hrb-folio`)**: Primary specimen sheets and cards use crisp `1px` `--hrb-border-strong` outer rules, `2px` trimmed rag corners (`--hrb-radius-folio` at `2px`), and an inner inset hairline (`--hrb-border`), optionally accented by angled `.hrb-linen-strip` mounting tape bars across the corners or specimen stems.
2. **Laid Cotton Paper Grid (`.hrb-vellum-grain`)**: Root exhibition shells may overlay an ultra-faint `40px × 40px` `--hrb-grid-line` cotton-laid mesh over `--hrb-bg`, evoking folio drafting rules while remaining imperceptible behind body prose.
3. **Asymmetric Folio Proportions**: Exhibition hero and specimen study workbenches compose on `7 / 5` or `8 / 4` desktop grids (`lg:grid-cols-12`) with `20px–24px` (`gap-5` / `gap-6`) gutters: the mounted botanical illustration plate breathes generously on one side while the rectangular taxonomy accession card sits cleanly on the other, mirroring real Kew herbarium layout conventions.
4. **Centimeter Scale Anchors (`.hrb-scale-ticks` & `HrbScaleBar`)**: Specimen inspection chambers carry calibrated centimeter/millimeter margin bars along their lower rule, reinforcing physical museum scale without decorative clutter.
5. **390px & 540px Mobile Safety**:
   - Every scene root renders `<div className="hrb-root min-h-full w-full overflow-x-hidden">`.
   - Every flex and grid child explicitly declares `min-w-0` so long Latin binomials (_Adiantum capillus-veneris_ L.) and bilingual descriptions wrap cleanly without horizontal page expansion.
   - Multi-column accession ledger tables wrap inside `<div className="overflow-x-auto">` with an explicit inner minimum table width (`min-w-[600px]`) so narrow phones pan the ledger smoothly inside its double-ruled frame.
   - Interactive button rows and filter pills use `flex-wrap` with `>= 36px–44px` vertical tap heights so controls remain effortless on 390px screens.

---

## 5. Component Rules, Interactive States & Motion Choreography

### Canonical Primitives (`primitives.tsx`)

- **`HrbCrestMark`**: Clean-room Alderney Royal Herbarium Archive (`ARH-1784`) double-ruled seal uniting a pressed botanical frond silhouette and museum compass frame.
- **`HrbIcon`**: Standardized `lucide-react` wrapper enforcing fine `1.4px` (`--hrb-icon-stroke`) copperplate burin stroke across `xs` (`14px`), `sm` (`16px`), `md` (`18px`), and `lg` (`22px`) tiers.
- **`HrbAccessionStamp`**: Oval or rectangular museum archival stamp displaying institution code (`ARH-1784`), accession serial, and verification status in tabular monospace.
- **`HrbScaleBar`**: Alternating iron-gall ink and cotton-vellum centimeter specimen bar (`0`, `1 cm`, `2 cm`, `3 cm`, `5 cm`) with millimeter subdivisions.
- **`HrbSpecimenPlate`**: Six clean-room pure-SVG 18th-century copperplate pressed botanical studies (`fern-frond`, `ginkgo-biloba`, `rosehip-sprig`, `oak-acorn`, `maidenhair-fern`, `botanical-seed-pod`) supporting optional linen mounting strips, engraving hatch details, and loupe magnification scaling (`1.0×` / `1.4×` / `1.8×`).
- **`HrbFolioFrame`**: Signature double-ruled museum specimen card displaying accession code, botanical family header, optional `.hrb-scale-ticks` rule, and surface tone (`elevated`, `surface`, `moss`).
- **`HrbTaxonomyCard`**: Classic bottom-right museum herbarium label presenting uppercase family header, upright common name, italic Latin binomial + authority, collector, locality, and date.
- **`HrbButton`**: Trimmed `2px` (`--hrb-radius-control`) archival action button in six semantic variants (`moss`, `ink`, `rosehip`, `woad`, `ochre`, `vellum`), three sizes (`sm`, `md`, `lg`), and accessible `loading` state (`aria-busy="true"`).
- **`HrbInput`**: Archival ledger input with optional monospace prefix, `focus-visible` pressed-moss outline, and accessible validation banner (`aria-invalid="true"` + `role="alert"` in `--hrb-rosehip-text`).
- **`HrbBadge`, `HrbTabs`, `HrbSwitch` & `HrbLoader`**: Crisp `2px` taxonomy tags (`moss`, `rosehip`, `woad`, `ochre`, `vellum`), folio tabs with `2px` moss ink underlines, recessed specimen cabinet switches, and a calm `1800ms` archival indexing sweep (`.hrb-catalog-sweep`).

### Seven-State Interaction Matrix

| Component       | Default                                                             | Hover                                 | Active / Focus-Visible                                                      | Disabled / Loading / Error                                                                        |
| :-------------- | :------------------------------------------------------------------ | :------------------------------------ | :-------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------ |
| **`HrbButton`** | `1px` `--hrb-border-strong`, `2px` trimmed sheet corner             | Deepens to `-hover` pigment (`180ms`) | Subtle settle; `2px` `--hrb-moss` outline (`2px` offset)                    | `disabled`: `opacity: 0.45`, `cursor-not-allowed`; `loading`: `aria-busy="true"` + inline spinner |
| **`HrbInput`**  | `--hrb-bg-elevated`, `1px` `--hrb-border-strong`, soft inner recess | Border crispens to `--hrb-ink`        | `2px solid var(--hrb-moss)` focus outline                                   | `error`: `--hrb-rosehip` border + `role="alert"` message in `--hrb-rosehip-text`                  |
| **`HrbSwitch`** | `.hrb-recess` track, `1px` `--hrb-border-strong`                    | Border shifts to `--hrb-moss`         | Active track fills `--hrb-moss`; rag-ivory toggle glides (`300ms`)          | `disabled`: `opacity: 0.45`, `cursor-not-allowed`                                                 |
| **`HrbTabs`**   | `--hrb-bg-surface`, `1px` `--hrb-border`                            | Label deepens to `--hrb-ink`          | Active tab lifts to `--hrb-bg-elevated` with `2px` `--hrb-moss` bottom rule | `focus-visible`: `2px` `--hrb-moss` outline                                                       |

### Botanical Press Motion Rhythm (`--hrb-ease-press`)

| Token             | Value                                               | Archival Behavior                                                                   |
| :---------------- | :-------------------------------------------------- | :---------------------------------------------------------------------------------- |
| `--hrb-dur-ink`   | `180ms` with `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Quiet ink, focus border, and button pigment transitions (`.hrb-transition`)         |
| `--hrb-dur-folio` | `300ms` with `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Folio tab switching, loupe zoom scaling, and cabinet switch glides                  |
| `--hrb-dur-plate` | `480ms` with `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Gentle specimen plate settle (`.hrb-folio-settle`) when opening a new mounted sheet |

All animations and transitions collapse immediately to `0.01ms` under `@media (prefers-reduced-motion: reduce)`.

---

## 6. WCAG 2.1 AA Contrast & Polarity Rules

Every foreground/background pairing across cotton vellum plates, backing rag, recessed specimen wells, translucent botanical badges, and dark conservatory drawers has been mathematically verified via the W3C relative luminance formula at or above **WCAG 2.1 AA (`>= 4.5:1`)**:

- **Archival Cotton Vellum (`:root`, Light Mode)**:
  - Primary iron-gall ink `--hrb-ink` (`#1d231b`) on `--hrb-bg` (`#f6f1e3`) = **`14.22:1`** (AAA); `--hrb-on-ink` (`#fbf8ee`) on `--hrb-ink` (`#1d231b`) = **`15.10:1`** (AAA).
  - Muted pencil ink `--hrb-ink-muted` (`#4e5848`) stays comfortably AA even on the darkest light recess `--hrb-bg-recess` (`#e4dac3`) = **`5.37:1`** (AA+), and reaches **`6.38:1`** on `--hrb-bg` (`#f6f1e3`).
  - Pressed Botanical Moss: `--hrb-on-moss` (`#fbf8ee`) on `--hrb-moss` (`#345934`) = **`7.53:1`** (AAA; **`10.05:1`** on `--hrb-moss-hover`); `--hrb-moss-text` (`#2a4a2a`) on `--hrb-bg` = **`8.81:1`** (AAA), on `--hrb-bg-surface` (`#ece4d1`) = **`7.85:1`** (AAA), and inside `--hrb-moss-soft` badge over `--hrb-bg-surface` = **`6.61:1`** (AA+).
  - Dried Rosehip Ochre: `--hrb-on-rosehip` (`#fbf8ee`) on `--hrb-rosehip` (`#9c4326`) = **`6.09:1`** (AA+; **`8.25:1`** hover); `--hrb-rosehip-text` (`#8c391e`) on `--hrb-bg` = **`6.84:1`**, on `--hrb-bg-surface` = **`6.10:1`**, and inside `--hrb-rosehip-soft` badge over `--hrb-bg-surface` = **`5.25:1`** (AA+).
  - Botanical Woad & Gum Ochre: `--hrb-on-woad` on `--hrb-woad` (`#2b4c6f`) = **`8.35:1`** (AAA; **`7.60:1`** inside `--hrb-woad-soft`); `--hrb-on-ochre` on `--hrb-ochre` (`#78501a`) = **`6.67:1`** (AA+; **`6.24:1`** inside `--hrb-ochre-soft`).
- **Cabinet-Drawer Dark Conservatory (`.dark`, Dark Mode)**:
  - Warm archival ivory `--hrb-ink` (`#eee9d8`) on `--hrb-bg` (`#141914`) = **`14.66:1`** (AAA); `--hrb-on-ink` (`#141914`) on `--hrb-ink` = **`14.66:1`** (AAA).
  - Muted conservatory ash `--hrb-ink-muted` (`#a4a191`) on the lightest dark elevation `--hrb-bg-elevated` (`#232c22`) = **`5.56:1`** (AA+).
  - Dark Conservatory Accents: `--hrb-on-moss` (`#0e120e`) on `--hrb-moss` (`#8bc086`) = **`8.98:1`** (AAA; **`10.92:1`** hover; **`5.89:1`** for `--hrb-moss-text` inside `--hrb-moss-soft` on elevated); `--hrb-on-rosehip` on `--hrb-rosehip` (`#ee9472`) = **`7.73:1`** (AAA; **`5.29:1`** inside `--hrb-rosehip-soft`); `--hrb-on-woad` on `--hrb-woad` (`#89b7e6`) = **`8.98:1`** (AAA; **`5.75:1`** inside `--hrb-woad-soft`); `--hrb-on-ochre` on `--hrb-ochre` (`#ddb468`) = **`9.16:1`** (AAA; **`5.98:1`** inside `--hrb-ochre-soft`).
- **Light/Dark Polarity Luminance Separation**: Light cotton vellum `#f6f1e3` (`L = 0.880`) vs. dark conservatory cabinet `#141914` (`L = 0.009`) achieves a decisive **`0.872`** luminance separation.

---

## 7. Anti-Slop Redlines (Strictly Forbidden)

1. **DO NOT** dilute 18th-century archival calm with neon eco-startup lime greens, glossy leaf gradients, or bouncy spring animations (`cubic-bezier(0.34, 1.56, 0.64, 1)`) — every accent must remain within muted botanical pigments (`--hrb-moss`, `--hrb-rosehip`, `--hrb-woad`, `--hrb-ochre`) with calm press-damped motion.
2. **DO NOT** wrap specimen folios in pillowy `rounded-2xl` / `rounded-3xl` cards or frosted `backdrop-blur` glass — herbarium sheets are opaque, precision-trimmed rag paper (`--hrb-radius-folio: 2px`) bounded by crisp `1px` double-ruled accession borders.
3. **DO NOT** italicize CJK species titles or omit Latin binomials from specimen studies — always render Chinese names upright in `.hrb-serif` alongside true italic `EB Garamond` Latin binomials and tabular `.hrb-mono` accession codes.
4. **DO NOT** place light border or linen-tape hues (`--hrb-border`, `--hrb-linen-tape`) as text colors — use `--hrb-ink`, `--hrb-ink-secondary`, `--hrb-ink-muted`, or dedicated AA `-text` pigment tokens (`--hrb-moss-text`, `--hrb-rosehip-text`, `--hrb-woad-text`, `--hrb-ochre-text`) exclusively.
5. **DO NOT** hardcode raw polarity-breaking hex values inside interactive TSX scenes (`primitives.tsx` or `examples/*.tsx`); route every fill, border, SVG botanical stroke, and badge through `--hrb-*` tokens so Archival Vellum Light and Dark Conservatory swap cleanly.
6. **DO NOT** omit `min-w-0` on grid/flex columns or `overflow-x-auto` around accession ledger tables, ensuring 390px and 540px mobile viewports remain completely free of page-level horizontal scroll.
7. **DO NOT** copy real botanical museum seals, copyrighted herbarium specimen photographs, or proprietary font files — render all pressed botanical studies clean-room via `HrbSpecimenPlate` under the fictional _Alderney Royal Herbarium Archive (ARH-1784)_.
